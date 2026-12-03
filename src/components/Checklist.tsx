"use client";

import { useEffect, useRef, useState } from "react";

/**
 * <Checklist id="pantry-reset" title="Weekend Pantry Checklist" items={["Empty every shelf", "..."]} />
 * Ticks are saved in the reader's browser (localStorage).
 */
export default function Checklist({
  id,
  title = "Checklist",
  items,
}: {
  id: string;
  title?: string;
  items: string[];
}) {
  const storageKey = `tbh-checklist-${id}`;
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const boxRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(saved)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setChecked(items.map((_, i) => Boolean(saved[i])));
      }
    } catch {
      /* ignore broken storage */
    }
  }, [storageKey, items]);

  function toggle(i: number) {
    setChecked((prev) => {
      const next = prev.map((v, j) => (j === i ? !v : v));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* storage full or blocked */
      }
      return next;
    });
  }

  function printChecklist() {
    const box = boxRef.current;
    document.body.dataset.printChecklist = "true";
    box?.classList.add("print-target");
    window.addEventListener(
      "afterprint",
      () => {
        delete document.body.dataset.printChecklist;
        box?.classList.remove("print-target");
      },
      { once: true },
    );
    window.print();
  }

  const done = checked.filter(Boolean).length;

  return (
    <aside ref={boxRef} className="checklist not-prose my-10 border border-ink px-6 py-6 sm:px-8">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
        <p className="font-display text-2xl text-ink">{title}</p>
        <span className="kicker text-muted">
          {done} of {items.length} done
        </span>
      </div>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-3 py-1.5">
              <input
                type="checkbox"
                checked={checked[i] ?? false}
                onChange={() => toggle(i)}
                className="mt-1 h-[18px] w-[18px] shrink-0 accent-accent"
              />
              <span className={`text-[17px] leading-relaxed ${checked[i] ? "text-muted line-through" : ""}`}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={printChecklist}
        className="no-print kicker mt-5 border-b border-ink pb-0.5 text-ink hover:border-accent hover:text-accent"
      >
        Print this checklist
      </button>
    </aside>
  );
}
