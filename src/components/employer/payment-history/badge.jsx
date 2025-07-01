
export function Badge({ children, variant = "paid", className = "" }) {
    const variants = {
        paid: "bg-green-100 text-green-800",
        pending: "bg-orange-100 text-orange-800",
    }

    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
        >
            {children}
        </span>
    )
}
