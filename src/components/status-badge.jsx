
  
  export function StatusBadge({ status }) {
    const getStatusStyles = () => {
      switch (status) {
        case "approved":
          return "text-green-700 bg-green-50"
        case "rejected":
          return "text-red-700 bg-red-50"
        case "pending":
          return "text-yellow-700 bg-yellow-50"
        default:
          return "text-gray-700 bg-gray-50"
      }
    }
  
    const getStatusText = () => {
      switch (status) {
        case "approved":
          return "Approved"
        case "rejected":
          return "Rejected"
        case "pending":
          return "Pending"
        default:
          return status
      }
    }
  
    return <span className={`px-2 py-1 rounded-full text-sm font-medium ${getStatusStyles()}`}>{getStatusText()}</span>
  }
  