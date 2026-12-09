"use client";

import { useEffect, type ReactNode } from "react";

export default function Modal({
  id,
  title,
  open,
  onClose,
  children,
}: {
  id: string;
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`modal${open ? " is-open" : ""}`} id={id} aria-hidden={!open}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`}>
        <button className="modal__close" onClick={onClose} aria-label={`Close ${title}`}>
          &times;
        </button>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="modal__date">Last updated: January 2025</p>
        {children}
      </div>
    </div>
  );
}
