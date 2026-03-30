import { useEffect, useState } from "react";
import Button from "../../components/Button";

const STORAGE_KEY = "uwa_cookie_consent";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore quota / private mode */
    }
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[110] px-4 pb-4 pt-2 sm:px-6 sm:pb-6"
      role="region"
      aria-label="Cookie consent"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl border border-black/10 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
        <p className="text-pretty text-Regular-Body-Medium text-primary-10 sm:min-w-0 sm:flex-1">
          We use cookies to improve your experience and analyze traffic. You can
          accept all cookies or reject non-essential ones.
        </p>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:gap-3">
          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => dismiss("rejected")}
          >
            Reject
          </Button>
          <Button
            type="button"
            variant="primary"
            className="w-full sm:w-auto"
            onClick={() => dismiss("accepted")}
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
