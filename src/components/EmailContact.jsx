import { useEffect, useRef, useState } from "react";

const email = "muhammadumaid6@gmail.com";

const EmailContact = ({ className = "", linkClassName = "" }) => {
  const [copyStatus, setCopyStatus] = useState("idle");
  const resetRef = useRef(null);

  useEffect(() => () => clearTimeout(resetRef.current), []);

  const copyEmail = async () => {
    clearTimeout(resetRef.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    resetRef.current = setTimeout(() => setCopyStatus("idle"), 4000);
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-x-5 gap-y-3 normal-case ${className}`}
    >
      <a
        href={`mailto:${email}`}
        className={`hover:text-gold focus-visible:outline-gold min-w-0 break-all underline decoration-current/40 underline-offset-4 transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 ${linkClassName}`}
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copyEmail}
        className="focus-visible:outline-gold inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-current/40 px-4 text-sm leading-normal transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {copyStatus === "copied" ? "Copied!" : "Copy email"}
      </button>
      <span
        role="status"
        className={
          copyStatus === "error" ? "w-full text-sm leading-normal" : "sr-only"
        }
      >
        {copyStatus === "copied" && "Email address copied to clipboard."}
        {copyStatus === "error" &&
          "Couldn’t copy automatically. Select the email address to copy it."}
      </span>
    </div>
  );
};

export default EmailContact;
