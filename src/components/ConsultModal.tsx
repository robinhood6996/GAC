"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { FormOptions } from "@/lib/data";
import { LeadForm } from "./LeadForm";

/*
 * The consultation popup, mounted once in the root layout.
 * Any link or button with `data-consult` opens it (those links point at /#match, so they still
 * work without script). A floating button keeps the offer on every page. Native <dialog> gives
 * focus trapping, Escape to close and the backdrop; closing returns focus to the trigger.
 */
export function ConsultModal({ title, lead, options }: { title: string; lead: string; options: FormOptions }) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const [destination, setDestination] = useState<string | undefined>();
  const [round, setRound] = useState(0); // remount the form for a fresh start each time

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-consult]");
      if (!el || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      opener.current = el;
      setDestination(el.dataset.consult || undefined);
      setRound((r) => r + 1);
      ref.current?.showModal();
    };
    // Capture phase: runs before next/link handles the click, and Link skips prevented clicks.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = () => ref.current?.close();

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <button type="button" className="consult-fab" data-consult="">
        <Icon name="chat" size={20} />
        Free consultation
      </button>

      <dialog
        ref={ref}
        className="consult"
        aria-labelledby="consult-title"
        onClose={() => opener.current?.focus()}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className="consult__panel">
          <div className="consult__head">
            <div>
              <h2 id="consult-title">{title}</h2>
              <p>{lead}</p>
            </div>
            <button type="button" className="consult__close" onClick={close} aria-label="Close">
              <Icon name="close" size={20} />
            </button>
          </div>
          <LeadForm key={round} options={options} source={`popup:${pathname}`} initialDestinations={destination ? [destination] : undefined} />
        </div>
      </dialog>
    </>
  );
}
