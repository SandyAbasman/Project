
export function Button({
    children,
    onClick,
    variant = "primary",
    size = "md",
    className = "",
    disabled = false,
    type = "button",
}) {
    const baseClasses =
        "inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary-40 text-white hover:bg-primary-20 focus:ring-primary-40",
        secondary: "bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500",
        ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500",
        outline:
            "border border-neutral-90 bg-white text-neutral-40 hover:border-primary-40 hover:bg-primary-98 hover:text-primary-10 active:bg-primary-90 focus:ring-primary-40",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </button>
    );
}
