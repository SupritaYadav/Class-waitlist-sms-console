import EmptyState from './EmptyState.jsx';

const KIND_DOT = {
  joined: 'log-dot log-dot--waiting',
  removed: 'log-dot log-dot--muted',
  seat_open: 'log-dot log-dot--sending',
  seat_open_idle: 'log-dot log-dot--muted',
  notified: 'log-dot log-dot--notified',
  failed: 'log-dot log-dot--failed',
};

function timeAgo(iso) {
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 5) return 'just now';
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  return `${hours}h ago`;
}

export default function ActivityLog({ entries }) {
  return (
    <aside className="activity-log" aria-label="Recent activity">
      <h3 className="activity-log__title">Activity</h3>

      {entries.length === 0 ? (
        <EmptyState
          title="Nothing's happened yet"
          description="Join a waitlist or open up a seat to see activity here."
        />
      ) : (
        <ul className="activity-log__list">
          {entries.map((item) => (
            <li key={item.id} className="activity-log__item">
              <span className={KIND_DOT[item.kind] ?? 'log-dot'} aria-hidden="true" />
              <div>
                <p className="activity-log__message">{item.message}</p>
                <p className="activity-log__time">{timeAgo(item.at)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
