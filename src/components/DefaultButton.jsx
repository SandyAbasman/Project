/* eslint-disable react/prop-types */


function DefaultButton({ children, className, ...rest }) {
return (
    <button

    
    {...rest}
    className={` ${className} || "text-0.75rem items-center justify-center gap-[0.625rem] rounded-[6.25rem]  px-[1.5rem] py-[0.625rem] font-medium text-primary-40`}
>
    {children}
    </button>
)
}

export default DefaultButton