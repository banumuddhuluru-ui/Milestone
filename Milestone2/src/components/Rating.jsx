export default function Rating({ rate = 0, count = 0 }) {
  const full = Math.round(rate);
  return (
    <p className="rating" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span className="rating__stars" aria-hidden="true">
        {"★".repeat(full)}
        {"☆".repeat(5 - full)}
      </span>
      <span className="rating__text">
        {rate} ({count})
      </span>
    </p>
  );
}
