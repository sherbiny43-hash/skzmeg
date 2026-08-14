"use client";

import { ReactNode, useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-void/85 backdrop-blur-sm animate-fadeUp"
      />
      <div className="relative w-full sm:max-w-lg max-h-[85vh] overflow-y-auto bg-panel border border-line sm:rounded-none p-6 sm:p-8 animate-fadeUp">
        <div className="flex items-center justify-between mb-6">
          {title && (
            <h3 className="font-display text-xl tracking-wide text-bone uppercase">
              {title}
            </h3>
          )}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="ml-auto text-bone/60 hover:text-bone text-2xl leading-none w-8 h-8 flex items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-bone"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
