export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <h2>We couldn't load this</h2>
      <p>{message || "Please check your connection and try again."}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
