/* eslint-disable react/prop-types */
import { useField, Field } from "formik";
import { ChevronDown } from "lucide-react";

export const TextInput = ({
  label,
  subLabel,
  className,
  icon,
  toggleShowpassword,
  trailingIcon,
  ...props
}) => {
  const [field, meta] = useField(props);
  const hasRightIcon = icon || trailingIcon;
  const isDateInput = props.type === "date";
  const isSelect = props.as === "select";
  const datePickerHideNative =
    " [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full";

  return (
    <div className="flex w-full flex-col gap-[0.4rem]">
      <label
        className="font-inter text-[14px] font-normal leading-[150%] text-neutral-60"
        htmlFor={props.id || props.name}
      >
        {label} <span className="">{subLabel}</span>
      </label>
      <div className="relative grid">
        <Field
          {...field}
          {...props}
          className={`col-start-1 row-start-1 ${
            meta.touched && meta.error
              ? "border-accent-80"
              : "border-neutral-80"
          } ${hasRightIcon ? "pr-12" : isSelect ? "pr-8 appearance-none" : ""} ${className || `py-[0.7rem]`} flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[1.5px] border-b bg-primary-100 px-[1rem] text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none${isDateInput ? datePickerHideNative : ""}${isSelect ? " [&::-ms-expand]:hidden" : ""}`}
        />
        {icon ? (
          <button
            onClick={() => toggleShowpassword()}
            type="button"
            className="absolute inset-y-0 right-4 z-10 flex w-4 items-center justify-center [&_svg]:block [&_svg]:shrink-0"
            aria-label="Toggle password visibility"
          >
            {icon}
          </button>
        ) : trailingIcon ? (
          <span
            className="pointer-events-none col-start-1 row-start-1 flex h-full w-12 items-center justify-center justify-self-end text-neutral-60 [&_svg]:block [&_svg]:shrink-0"
            aria-hidden
          >
            {trailingIcon}
          </span>
        ) : isSelect ? (
          <span
            className="pointer-events-none col-start-1 row-start-1 flex h-full w-8 items-center justify-center justify-self-end text-neutral-60 [&_svg]:block [&_svg]:shrink-0"
            aria-hidden
          >
            <ChevronDown size={20} />
          </span>
        ) : null}
      </div>

      {meta.touched && meta.error ? (
        <div className="pt-1 text-xs font-normal leading-[150%] text-accent-60">
          {meta.error}
        </div>
      ) : null}
    </div>
  );
};

//fix the input format
export const TextArea = (props) => {
  const [field, meta] = useField(props);

  return (
    <div className="flex w-full flex-col gap-[0.4rem]">
      <label
        className="font-inter text-[14px] font-normal leading-[150%] text-neutral-60"
        htmlFor={props.id || props.name}
      >
        {props.label}
      </label>
      <textarea
        className={`${
          meta.touched && meta.error ? "border-accent-80" : "border-neutral-80"
        } ${` ${props.className} py-[0.7rem]`} flex h-[7.25rem] w-full flex-shrink-0 flex-row items-start self-stretch rounded-[0.25rem] border-[1.5px] bg-primary-100 px-[1rem] text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none`}
        placeholder={props.placeholder}
        {...field}
      />
      {meta.touched && meta.error ? (
        <div className="pt-1 text-xs font-normal leading-[150%] text-accent-60">
          {meta.error}
        </div>
      ) : null}
    </div>
  );
};

export const SelectInput = ({ label, className, children, ...props }) => {
  const [field, meta] = useField(props);
  console.log(meta);
  return (
    <div className="flex w-full flex-col gap-[0.4rem]">
      <label
        className="font-inter text-[14px] font-normal leading-[150%] text-neutral-60"
        htmlFor={props.name}
      >
        {label}
      </label>

      <div className={`${meta.error ? "" : null} ${className} w-full`}>
        {children}
        <Field {...field} {...props} className="hidden" />
        {meta.touched && meta.error ? (
          <div className="text-[0.875rem] font-normal leading-[150%] text-accent-60">
            {meta.error}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// export const SubtaskInput = ({ index, arrayHelpers, ...props }) => {
//   const [field, meta] = useField(props);

//   return (
//     <div className="relative w-full">
//       <div className="my-2 flex items-center gap-2">
//         <Field
//           {...field}
//           {...props}
//           className={`${
//             meta.error ? "border-error/70 border-solid" : null
//           } w-full rounded-md border-[1px] px-4 py-3 text-sm outline-none placeholder:text-sm`}
//         />
//         <button type="button" onClick={() => arrayHelpers.remove(index)}>
//           <MdClose className="hover:text-primary text-lg font-bold" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export const DisplayText = ({ label, value, style }) => {
//   return (
//     <div className="relative py-1">
//       <h3 className="text-[15px] font-bold">{label}</h3>
//       <p style={style} className="text-gray w-full rounded-md leading-loose">
//         {value}
//       </p>
//     </div>
//   );
// };
