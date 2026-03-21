/* eslint-disable react/prop-types */
import { Check, X } from "lucide-react";
import { Icons, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/toastify-uwa.css";

function UwaToastIcon({ type }) {
  if (type === "success") {
    return (
      <span
        className="uwa-toast__icon-wrap uwa-toast__icon-wrap--success"
        aria-hidden
      >
        <Check className="uwa-toast__icon-svg" strokeWidth={2.5} />
      </span>
    );
  }
  if (type === "error") {
    return (
      <span
        className="uwa-toast__icon-wrap uwa-toast__icon-wrap--error"
        aria-hidden
      >
        <X className="uwa-toast__icon-svg" strokeWidth={2} />
      </span>
    );
  }
  if (type === "warning") {
    return <Icons.warning />;
  }
  return <Icons.info />;
}

export default function AppToastContainer() {
  return (
    <ToastContainer
      className="UwaToastifyHost"
      position="top-center"
      autoClose={5000}
      hideProgressBar
      newestOnTop
      closeOnClick={false}
      closeButton
      pauseOnFocusLoss
      draggable
      pauseOnHover
      limit={5}
      theme="light"
      icon={UwaToastIcon}
      toastClassName={({ defaultClassName, type }) => {
        const parts = [defaultClassName];
        if (type === "success") {
          parts.push("uwa-toast", "uwa-toast--success");
        }
        if (type === "error") {
          parts.push("uwa-toast", "uwa-toast--error");
        }
        return parts.filter(Boolean).join(" ");
      }}
    />
  );
}
