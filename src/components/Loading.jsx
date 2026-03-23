/**
 * Shared loading indicator — thin border spinner (same visual as App Suspense fallback).
 * Do not use inside primary button actions; those keep inline spinners / label changes.
 */
function Loading({ className = "" }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`inline-flex items-center justify-center ${className}`.trim()}
    >
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-neutral-900" />
    </div>
  );
}

export default Loading;
