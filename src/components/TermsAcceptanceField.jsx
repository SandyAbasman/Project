import { Field, useFormikContext } from "formik";
import { Link } from "react-router";

export default function TermsAcceptanceField({
  name = "agree_terms",
  className = "",
}) {
  const { values, touched, errors } = useFormikContext();
  const checked = values[name];
  const showError = touched[name] && errors[name];

  return (
    <div
      className={`flex w-full flex-col items-start gap-2 rounded-lg border border-secondary-95 bg-secondary-98 p-3 md:p-4 ${className}`}
    >
      <label className="flex cursor-pointer items-start gap-2 py-0.5">
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <Field
            type="checkbox"
            name={name}
            className="peer sr-only"
            aria-label="I accept the Terms and Conditions"
          />
          {checked ? (
            <img
              src="/images/CheckSquare.svg"
              alt=""
              className="h-5 w-5 min-h-5 min-w-5 object-contain object-center"
              width={20}
              height={20}
              aria-hidden
            />
          ) : (
            <span
              className="box-border h-[18px] w-[18px] min-h-[18px] min-w-[18px] rounded border border-neutral-80 bg-primary-100"
              aria-hidden
            />
          )}
        </span>
        <span className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
          I accept the{" "}
          <Link
            to="/terms-and-conditions"
            className="text-primary-40 underline hover:text-primary-50"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            Terms and Conditions
          </Link>
        </span>
      </label>
      {showError ? (
        <div className="pt-1 font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-accent-60">
          {errors[name]}
        </div>
      ) : null}
    </div>
  );
}
