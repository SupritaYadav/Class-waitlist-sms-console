import Spinner from './Spinner.jsx';

const STATUS_COPY = {
  waiting: { label: 'Waiting', className: 'status-chip status-chip--waiting' },
  sending: { label: 'Texting…', className: 'status-chip status-chip--sending' },
  notified: { label: 'Notified', className: 'status-chip status-chip--notified' },
  failed: { label: 'Send failed', className: 'status-chip status-chip--failed' },
};

function formatWhen(iso) {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function WaitlistRow({ entry, position, onRemove, onRetry }) {
  const status = STATUS_COPY[entry.status] ?? STATUS_COPY.waiting;
  const isBusy = entry.status === 'sending';

  return (
    <li className="wl-row">
      <span className="wl-row__position" aria-hidden="true">
        {position}
      </span>

      <div className="wl-row__body">
        <div className="wl-row__top">
          <span className="wl-row__name">{entry.name}</span>
          <span className={status.className}>
            {isBusy && <Spinner label="Sending text message" />}
            {status.label}
          </span>
        </div>
        <div className="wl-row__meta">
          <span className="wl-row__phone">{entry.phone}</span>
          <span className="wl-row__dot" aria-hidden="true">·</span>
          <span>Joined {formatWhen(entry.joinedAt)}</span>
        </div>
        {entry.status === 'failed' && entry.lastError && (
          <p className="wl-row__error" role="alert">
            {entry.lastError}
          </p>
        )}
      </div>

      <div className="wl-row__actions">
        {entry.status === 'failed' && (
          <button
            type="button"
            className="btn btn--ghost btn--small"
            onClick={() => onRetry(entry.id)}
          >
            Retry
          </button>
        )}
        {entry.status !== 'sending' && entry.status !== 'notified' && (
          <button
            type="button"
            className="btn btn--ghost btn--small btn--danger"
            onClick={() => onRemove(entry.id, entry.name)}
            aria-label={`Remove ${entry.name} from the waitlist`}
          >
            Remove
          </button>
        )}
      </div>
    </li>
  );
}
