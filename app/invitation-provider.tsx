"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { event } from "@/app/event-content";
import { InvitationForm } from "@/app/invitation-form";
import { CloseIcon } from "@/app/ui-icons";

type InvitationContextValue = {
  open: () => void;
  close: () => void;
};

const InvitationContext = createContext<InvitationContextValue | null>(null);

export function useInvitation() {
  const context = useContext(InvitationContext);

  if (!context) {
    throw new Error("useInvitation must be used inside <InvitationProvider>");
  }

  return context;
}

export function InvitationProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    if (typeof document !== "undefined") {
      triggerRef.current = document.activeElement as HTMLElement | null;
    }
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLInputElement>("input")?.focus();

    const handleNativeClose = () => setIsOpen(false);

    dialog.addEventListener("close", handleNativeClose);

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus?.();
    };
  }, [isOpen]);

  return (
    <InvitationContext.Provider value={{ open, close }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="invitation-dialog-title"
        aria-describedby="invitation-dialog-description"
        className="m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-0"
      >
        {isOpen ? (
          <div
            onClick={(clickEvent) => {
              if (clickEvent.target === clickEvent.currentTarget) setIsOpen(false);
            }}
            className="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6"
          >
          <div className="relative w-full max-w-lg rounded-2xl border border-mist bg-paper shadow-[0_40px_120px_-40px_rgba(23,4,48,0.65)]">
            <div className="flex items-start justify-between gap-4 border-b border-mist px-6 py-5 sm:px-8">
              <div>
                <p className="text-[0.62rem] font-medium tracking-[0.2em] text-accent uppercase">
                  Request your invitation
                </p>
                <h2
                  id="invitation-dialog-title"
                  className="mt-2 text-2xl leading-tight font-extralight text-midnight"
                >
                  {event.name}
                </h2>
                <p
                  id="invitation-dialog-description"
                  className="mt-1.5 text-sm text-muted"
                >
                  {event.date} · {event.time} · {event.location}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                className="-mr-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-mist hover:text-midnight"
              >
                <CloseIcon className="size-4" />
                <span className="sr-only">Close invitation form</span>
              </button>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-7">
              <InvitationForm />
            </div>
          </div>
          </div>
        ) : null}
      </dialog>
    </InvitationContext.Provider>
  );
}
