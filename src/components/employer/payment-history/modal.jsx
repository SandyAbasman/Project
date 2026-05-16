import { useEffect } from "react"
import { createPortal } from "react-dom"

const sizeClasses = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  "2xl": "sm:max-w-2xl",
  "3xl": "sm:max-w-3xl",
  "4xl": "sm:max-w-4xl",
  "5xl": "sm:max-w-5xl",
  "6xl": "sm:max-w-6xl",
  full: "sm:max-w-full"
}

export function Modal({
    isOpen,
    onClose,
    children,
    title,
    size = "lg",
    panelClassName = "",
    contentClassName = "",
    headerClassName,
    /** When true, panel is vertically centered on small screens (default: bottom sheet). */
    centerOnMobile = false,
    /** Portal root z-index; above sidebar (z-40) / collapse (z-[120]). Invoice uses higher stacking. */
    zIndexClass = "z-[130]",
}) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }

        return () => {
            document.body.style.overflow = "unset"
        }
    }, [isOpen])

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape") {
                onClose()
            }
        }

        if (isOpen) {
            document.addEventListener("keydown", handleEscape)
        }

        return () => document.removeEventListener("keydown", handleEscape)
    }, [isOpen, onClose])

    if (!isOpen) return null

    /** Portal — escapes main column stacking context (DashboardLayout md:z-10). */
    const modal = (
        <div className={`fixed inset-0 ${zIndexClass} overflow-y-auto`}>
            <div
                className={
                    centerOnMobile
                        ? "flex min-h-full items-center justify-center px-2 py-4 text-center sm:p-0"
                        : "flex min-h-full items-end justify-center px-2 py-4 text-center sm:items-center sm:p-0"
                }
            >
                <div
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                    onClick={onClose}
                ></div>

                <div
                    className={`relative transform overflow-hidden rounded-lg text-left shadow-xl transition-all sm:my-8 sm:w-full ${sizeClasses[size]} ${panelClassName || "bg-white"}`}
                >
                    <div className={contentClassName ? contentClassName : "px-4 pb-4 pt-5 sm:p-6 sm:pb-4 bg-white"}>
                        {title && (
                            <>
                                {/* Mobile: close row first, title below left */}
                                <div className="mb-6 flex flex-col gap-6 border-b border-neutral-90 pb-4 md:hidden">
                                    <div className="flex w-full justify-end">
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="rounded-md bg-white text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        >
                                            <span className="sr-only">Close</span>
                                            <svg
                                                className="h-6 w-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M6 18L18 6M6 6l12 12"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                    <h3 className="text-left text-Semi-bold-Headline-Small leading-8 text-neutral-10">
                                        {title}
                                    </h3>
                                </div>
                                <div
                                    className={`hidden md:flex ${headerClassName ?? "mb-6 items-center justify-between border-b border-neutral-90 pb-4"}`}
                                >
                                    <h3 className="text-Semi-bold-Headline-Small leading-8 text-neutral-10">
                                        {title}
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="rounded-md bg-white text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    >
                                        <span className="sr-only">Close</span>
                                        <svg
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </>
                        )}
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )

    if (typeof document === "undefined") {
        return modal
    }

    return createPortal(modal, document.body)
}
