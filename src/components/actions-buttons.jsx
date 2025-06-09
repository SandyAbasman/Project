export function ActionButtons({ status, onApprove, onReject }) {
  if (status !== "pending") {
    return null
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={onApprove}
        className="w-8 h-8 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center transition-colors"
        title="Approve"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <polyline points="20,6 9,17 4,12" />
        </svg>
      </button>
      <button
        onClick={onReject}
        className="w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center transition-colors"
        title="Reject"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  )
}
