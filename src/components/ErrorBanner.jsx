export default function ErrorBanner({ error, onRetry }) {
  if (!error) return null;
  return (
    <div className="error-banner">
      <span>⚠ {error}</span>
      <button onClick={onRetry}>Retry</button>
    </div>
  );
}
