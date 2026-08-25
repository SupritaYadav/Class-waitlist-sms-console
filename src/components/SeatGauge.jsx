export default function SeatGauge({ capacity, enrolled }) {
  const filled = Math.min(enrolled, capacity);
  const open = Math.max(capacity - enrolled, 0);
  const seats = Array.from({ length: capacity }, (_, i) => i < filled);

  return (
    <div className="seat-gauge">
      <div
        className="seat-gauge__seats"
        role="img"
        aria-label={`${filled} of ${capacity} seats filled, ${open} open`}
      >
        {seats.map((isFilled, i) => (
          <span
            key={i}
            className={isFilled ? 'seat-gauge__seat seat-gauge__seat--filled' : 'seat-gauge__seat'}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="seat-gauge__label">
        {open > 0 ? (
          <>
            <strong>{open}</strong> open of {capacity}
          </>
        ) : (
          <>Full · {capacity} seats</>
        )}
      </span>
    </div>
  );
}
