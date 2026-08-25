import WaitlistRow from './WaitlistRow.jsx';
import EmptyState from './EmptyState.jsx';
import JoinForm from './JoinForm.jsx';
import SeatGauge from './SeatGauge.jsx';

export default function WaitlistPanel({ cls, onJoin, onRemove, onRetry, onVacateSeat }) {
  const queued = cls.waitlist.filter((w) => w.status !== 'notified');
  const hasOpenSeat = cls.enrolled < cls.capacity;

  return (
    <section
      className="wl-panel"
      id={`panel-${cls.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${cls.id}`}
    >
      <header className="wl-panel__header">
        <div>
          <h2>{cls.name}</h2>
          <p className="wl-panel__subtitle">
            {cls.instructor} · {cls.room}
          </p>
        </div>
        <SeatGauge capacity={cls.capacity} enrolled={cls.enrolled} />
      </header>

      <div className="wl-panel__toolbar">
        <button
          type="button"
          className="btn btn--outline"
          onClick={() => onVacateSeat(cls.id)}
          disabled={!hasOpenSeat && queued.length === 0}
          title={hasOpenSeat ? undefined : 'Simulates a student dropping the class'}
        >
          Simulate a seat opening
        </button>
        {!hasOpenSeat && (
          <span className="wl-panel__toolbar-hint">
            This class is full — use this to test the notify flow.
          </span>
        )}
      </div>

      <div className="wl-panel__columns">
        <div className="wl-panel__list-wrap">
          <h3 className="wl-panel__list-title">
            Waitlist
            {queued.length > 0 && <span className="wl-panel__list-count">{queued.length}</span>}
          </h3>

          {queued.length === 0 ? (
            <EmptyState
              title="No one's waiting yet"
              description="Once someone joins this class's waitlist, they'll show up here in the order they signed up."
            />
          ) : (
            <ol className="wl-list">
              {queued.map((entry, i) => (
                <WaitlistRow
                  key={entry.id}
                  entry={entry}
                  position={i + 1}
                  onRemove={(id, name) => onRemove(cls.id, id, name)}
                  onRetry={(id) => onRetry(cls.id, id)}
                />
              ))}
            </ol>
          )}
        </div>

        <JoinForm className={cls.name} onSubmit={(data) => onJoin(cls.id, data)} />
      </div>
    </section>
  );
}
