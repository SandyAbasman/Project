/* eslint-disable react/prop-types */
import { useField, Field } from "formik";

export const TextInput = ({
  label,
  subLabel,
  className,
  icon,
  toggleShowpassword,
  ...props
}) => {
  const [field, meta] = useField(props);

  return (
    <div className="flex w-full flex-col gap-[0.4rem]">
      <label
        className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
        htmlFor={props.id || props.name}
      >
        {label} <span className="">{subLabel}</span>
      </label>
      <div className="relative">
        <Field
          {...field}
          {...props}
          className={`${
            meta.touched && meta.error
              ? "border-accent-80"
              : "border-neutral-80"
          } ${className || `py-[0.7rem]`} flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[1.5px] bg-primary-100 px-[1rem] text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none`}
        />
        {icon ? (
          <button
            onClick={() => toggleShowpassword()}
            type="button"
            className="absolute right-4 top-3 w-4"
          >
            {icon}
          </button>
        ) : null}

        {meta.touched && meta.error ? (
          <div className="pt-1 text-xs font-normal leading-[150%] text-accent-60">
            {meta.error}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const TextArea = (props) => {
  const [field, meta] = useField(props);

  return (
    <div className="flex w-full flex-col gap-[0.4rem]">
      <label
        className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
        htmlFor={props.id || props.name}
      >
        {props.label}
      </label>
      <textarea
        className={`${
          meta.touched && meta.error ? "border-accent-80" : "border-neutral-80"
        } ${` ${props.className} py-[0.7rem]`} flex h-[7.25rem] flex-shrink-0 flex-row items-start self-stretch rounded-[0.25rem] border-[1.5px] bg-primary-100 px-[1rem] text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none`}
        placeholder={props.placeholder}
        {...field}
      />
      {meta.touched || meta.error ? (
        <div className="pt-1 text-xs font-normal leading-[150%] text-accent-60">
          {meta.error}
        </div>
      ) : null}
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

// export const SelectInput = ({label, subLabel, className})=>(
//   const [field, meta] = useField(props);

//   <div className="flex w-full flex-col gap-[0.5rem]">
//   <label
//     className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
//     htmlFor={props.id || props.name}
//   >
//     {label} <span className="">{subLabel}</span>
//   </label>
//   <div className="relative">
//     <Field
//       {...field}
//       {...props}

//       className={`${
//         meta.error ? "border border-accent-80" : null
//       } ${className || `py-[0.81rem]`} flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border border-neutral-80 bg-primary-100 px-[1rem] outline-none placeholder:text-[0.875rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-60`}
//     />
//     {icon ? (
//       <div className="absolute right-4 top-4">
//         <img src={icon} alt="icon" />
//       </div>
//     ) : null}

//     {meta.error ? (
//       <div className="text-[0.875rem] font-normal leading-[150%] text-accent-60">
//         {meta.error}
//       </div>
//     ) : null}
//   </div>
// </div>

// )
