"use client";

import { Modal } from "@/components/Modal";
import { ShareButton } from "@/components/ShareButton";

/** After saving, offers to share it straight away, showing what will be sent. */
export function SharePrompt({
  title,
  message,
  path,
  picture,
  onClose,
  children,
}: {
  title: string;
  message: string;
  path: string;
  picture?: string;
  onClose: () => void;
  /** Above the message, such as a field that changes it. */
  children?: React.ReactNode;
}) {
  return (
    <Modal title="Share it now?" onClose={onClose}>
      {children}
      <p className="mt-4 text-sm font-semibold text-forest-900">The message</p>
      <p className="mt-1 whitespace-pre-wrap break-words rounded-lg border border-cream-200 bg-white p-4 text-sm leading-relaxed text-ink/85">
        {message}
        {"\n"}
        <span className="text-gold-600">{`${location.origin}${path}`}</span>
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <ShareButton big title={title} message={message} path={path} picture={picture} />
        <button
          type="button"
          onClick={onClose}
          className="btn-line border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-white"
        >
          Not now
        </button>
      </div>
    </Modal>
  );
}
