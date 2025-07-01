import { useState, useRef, useEffect } from "react"



export function Dropdown({ trigger, children, className = "" }) {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef < HTMLDivElement > (null)

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
            <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>

            {isOpen && (
                <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">{children}</div>
                </div>
            )}
        </div>
    )
}


export function DropdownItem({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
        >
            {children}
        </button>
    )
}
