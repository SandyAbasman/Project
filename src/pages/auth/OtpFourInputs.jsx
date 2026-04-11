import { flushSync } from "react-dom";

const INPUT_CLASS =
  "h-[3.75rem] w-[3.75rem] rounded-[0.5rem] border border-neutral-50 text-center text-Regular-Headline-Small focus:border-primary-40 focus:outline-none";

function focusOtpInput(idPrefix, index) {
  if (index < 0 || index > 3) return;
  const id = `${idPrefix}-${index}`;
  const run = () => {
    const el = document.getElementById(id);
    if (!el || el.disabled) return;
    el.focus({ preventScroll: true });
    try {
      const len = el.value.length;
      el.setSelectionRange(len, len);
    } catch {
      /* ignore */
    }
  };
  run();
  /* Some browsers apply focus more reliably on the next macrotask after commit. */
  setTimeout(run, 0);
}

/**
 * Four single-digit OTP boxes with auto-advance, backspace, and paste.
 */
export default function OtpFourInputs({
  value,
  onChange,
  disabled,
  idPrefix = "otp",
}) {
  const setDigitAt = (index, raw) => {
    const digitsOnly = String(raw).replace(/\D/g, "");
    if (digitsOnly.length === 0) {
      const next = [...value];
      next[index] = "";
      flushSync(() => onChange(next));
      return;
    }
    if (index === 0 && digitsOnly.length >= 4) {
      const four = digitsOnly.slice(0, 4);
      flushSync(() => onChange(four.split("")));
      focusOtpInput(idPrefix, 3);
      return;
    }
    const ch = digitsOnly.slice(-1);
    const next = [...value];
    next[index] = ch;
    flushSync(() => onChange(next));
    if (ch && index < value.length - 1) {
      focusOtpInput(idPrefix, index + 1);
    }
  };

  const handlePasteFirst = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);
    if (pasted.length !== 4) return;
    flushSync(() => onChange(pasted.split("")));
    focusOtpInput(idPrefix, 3);
  };

  const handleKeyDown = (index, e) => {
    if (e.key !== "Backspace") return;
    if (value[index]) return;
    if (index === 0) return;
    e.preventDefault();
    const next = [...value];
    next[index - 1] = "";
    flushSync(() => onChange(next));
    focusOtpInput(idPrefix, index - 1);
  };

  return (
    <div className="flex gap-[1rem]">
      {value.map((digit, index) => (
        <input
          key={index}
          id={`${idPrefix}-${index}`}
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={1}
          value={digit}
          aria-label={`Digit ${index + 1} of ${value.length}`}
          onChange={(e) => setDigitAt(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={index === 0 ? handlePasteFirst : undefined}
          disabled={disabled}
          className={INPUT_CLASS}
          autoFocus={index === 0}
        />
      ))}
    </div>
  );
}
