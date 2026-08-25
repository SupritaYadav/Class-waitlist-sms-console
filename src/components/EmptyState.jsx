export default function EmptyState({ title, description }) {
  return (
    <div className="empty-state">
      <div className="empty-state__mark" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 19c0-3.31 3.58-6 8-6s8 2.69 8 6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
      <p className="empty-state__title">{title}</p>
      {description && <p className="empty-state__desc">{description}</p>}
    </div>
  );
}
