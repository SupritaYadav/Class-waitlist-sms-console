import { useState } from 'react';
import { useWaitlistConsole } from './hooks/useWaitlistConsole.js';
import ClassTabs from './components/ClassTabs.jsx';
import WaitlistPanel from './components/WaitlistPanel.jsx';
import ActivityLog from './components/ActivityLog.jsx';
import './App.css';

export default function App() {
  const { classes, activityLog, joinWaitlist, removeEntry, vacateSeat, retryNotification } =
    useWaitlistConsole();
  const [selectedId, setSelectedId] = useState(classes[0]?.id);

  const selectedClass = classes.find((c) => c.id === selectedId) ?? classes[0];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__mark" aria-hidden="true">CA</span>
          <div>
            <p className="app-header__eyebrow">XYZ Coding Academy · Admissions</p>
            <h1>Class Waitlist SMS console</h1>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="app-main__primary">
          <ClassTabs classes={classes} selectedId={selectedClass?.id} onSelect={setSelectedId} />

          {selectedClass ? (
            <WaitlistPanel
              cls={selectedClass}
              onJoin={joinWaitlist}
              onRemove={removeEntry}
              onRetry={retryNotification}
              onVacateSeat={vacateSeat}
            />
          ) : (
            <p>No classes configured.</p>
          )}
        </div>

        <ActivityLog entries={activityLog} />
      </main>

      <footer className="app-footer">
        <p>
          SMS delivery is mocked for this build — no messages leave the browser. Swap
          <code> src/utils/mockTwilio.js</code> for a real Twilio call when the client's
          account credentials are ready.
        </p>
      </footer>
    </div>
  );
}
