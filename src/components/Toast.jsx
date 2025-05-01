/* eslint-disable react/prop-types */
import { Check, CircleX } from "lucide-react";
const Toast = ({ status, message }) => {
  return (
    <div className="m-[0.4rem] flex h-auto w-full flex-row items-center justify-start gap-[0.5rem] rounded-[0.25rem] border border-error-98 bg-accent-98 p-[1rem] text-error-70">
      {status === "error" ? (
        <span className="h-[1.5rem] w-[1.5rem] text-error-70">
          <CircleX />
        </span>
      ) : (
        <span className="h-[1.5rem] w-[1.5rem] text-success-30">
          <Check />
        </span>
      )}
      <p className="text-[0.875rem] font-medium leading-[1.25rem] text-error-70">
        {message}
      </p>
    </div>
  );
};

export default Toast;
