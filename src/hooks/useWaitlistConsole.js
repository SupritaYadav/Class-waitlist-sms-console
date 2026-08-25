import { useCallback, useReducer, useState } from 'react';
import { seedClasses } from '../data/seedClasses.js';
import { sendMockSms, buildSeatOpenedMessage } from '../utils/mockTwilio.js';
import { logInteraction } from '../utils/telemetry.js';

const ACTIONS = {
  JOIN: 'join',
  REMOVE: 'remove',
  VACATE_SEAT: 'vacate_seat',
  MARK_SENDING: 'mark_sending',
  MARK_SENT: 'mark_sent',
  MARK_FAILED: 'mark_failed',
  LOG: 'log',
};

function findClass(state, classId) {
  return state.find((c) => c.id === classId);
}

function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.JOIN: {
      const { classId, entry } = action;
      return state.map((cls) =>
        cls.id === classId ? { ...cls, waitlist: [...cls.waitlist, entry] } : cls,
      );
    }

    case ACTIONS.REMOVE: {
      const { classId, entryId } = action;
      return state.map((cls) =>
        cls.id === classId
          ? { ...cls, waitlist: cls.waitlist.filter((w) => w.id !== entryId) }
          : cls,
      );
    }

    case ACTIONS.VACATE_SEAT: {
      const { classId } = action;
      return state.map((cls) =>
        cls.id === classId ? { ...cls, enrolled: Math.max(0, cls.enrolled - 1) } : cls,
      );
    }

    case ACTIONS.MARK_SENDING: {
      const { classId, entryId } = action;
      return state.map((cls) => {
        if (cls.id !== classId) return cls;
        return {
          ...cls,
          waitlist: cls.waitlist.map((w) =>
            w.id === entryId ? { ...w, status: 'sending', lastError: undefined } : w,
          ),
        };
      });
    }

    case ACTIONS.MARK_SENT: {
      const { classId, entryId, sms } = action;
      return state.map((cls) => {
        if (cls.id !== classId) return cls;
        return {
          ...cls,
          enrolled: cls.enrolled + 1,
          waitlist: cls.waitlist.map((w) =>
            w.id === entryId ? { ...w, status: 'notified', notifiedAt: sms.sentAt, sms } : w,
          ),
        };
      });
    }

    case ACTIONS.MARK_FAILED: {
      const { classId, entryId, message } = action;
      return state.map((cls) => {
        if (cls.id !== classId) return cls;
        return {
          ...cls,
          waitlist: cls.waitlist.map((w) =>
            w.id === entryId ? { ...w, status: 'failed', lastError: message } : w,
          ),
        };
      });
    }

    default:
      return state;
  }
}

let nextEntrySeq = 9000;
function makeEntryId() {
  nextEntrySeq += 1;
  return `wl-${nextEntrySeq}`;
}

export function useWaitlistConsole() {
  const [classes, dispatch] = useReducer(reducer, seedClasses);
  const [activityLog, setActivityLog] = useState([]);

  const pushActivity = useCallback((entry) => {
    const item = {
      id: `log-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      at: new Date().toISOString(),
      ...entry,
    };
    setActivityLog((log) => [item, ...log].slice(0, 50));
  }, []);

  const joinWaitlist = useCallback(
    (classId, { name, phone }) => {
      const entry = {
        id: makeEntryId(),
        name,
        phone,
        joinedAt: new Date().toISOString(),
        status: 'waiting',
      };
      dispatch({ type: ACTIONS.JOIN, classId, entry });
      logInteraction('join_waitlist', { classId, entryId: entry.id });
      pushActivity({ kind: 'joined', classId, message: `${name} joined the waitlist.` });
    },
    [pushActivity],
  );

  const removeEntry = useCallback(
    (classId, entryId, name) => {
      dispatch({ type: ACTIONS.REMOVE, classId, entryId });
      logInteraction('remove_from_waitlist', { classId, entryId });
      pushActivity({ kind: 'removed', classId, message: `${name} was removed from the waitlist.` });
    },
    [pushActivity],
  );

  const runNotification = useCallback(
    async (classId, entry) => {
      const cls = findClass(classes, classId);
      dispatch({ type: ACTIONS.MARK_SENDING, classId, entryId: entry.id });

      const body = buildSeatOpenedMessage({
        studentName: entry.name,
        className: cls ? cls.name : 'your class',
      });

      try {
        const sms = await sendMockSms({ to: entry.phone, body });
        dispatch({ type: ACTIONS.MARK_SENT, classId, entryId: entry.id, sms });
        logInteraction('sms_sent', { classId, entryId: entry.id, sid: sms.sid });
        pushActivity({
          kind: 'notified',
          classId,
          message: `Texted ${entry.name} about the open seat — delivered.`,
        });
      } catch (err) {
        dispatch({ type: ACTIONS.MARK_FAILED, classId, entryId: entry.id, message: err.message });
        logInteraction('sms_failed', { classId, entryId: entry.id, error: err.message });
        pushActivity({
          kind: 'failed',
          classId,
          message: `Couldn't reach ${entry.name} — ${err.message}`,
        });
      }
    },
    [classes, pushActivity],
  );

  const vacateSeat = useCallback(
    (classId) => {
      dispatch({ type: ACTIONS.VACATE_SEAT, classId });
      logInteraction('seat_vacated', { classId });

      const cls = findClass(classes, classId);
      const nextInLine = cls?.waitlist.find((w) => w.status === 'waiting' || w.status === 'failed');

      if (nextInLine) {
        pushActivity({ kind: 'seat_open', classId, message: 'A seat opened up — notifying the next person in line.' });
        runNotification(classId, nextInLine);
      } else {
        pushActivity({ kind: 'seat_open_idle', classId, message: 'A seat opened up. Nobody is waiting for this class right now.' });
      }
    },
    [classes, pushActivity, runNotification],
  );

  const retryNotification = useCallback(
    (classId, entryId) => {
      const cls = findClass(classes, classId);
      const entry = cls?.waitlist.find((w) => w.id === entryId);
      if (!entry) return;
      runNotification(classId, entry);
    },
    [classes, runNotification],
  );

  return {
    classes,
    activityLog,
    joinWaitlist,
    removeEntry,
    vacateSeat,
    retryNotification,
  };
}
