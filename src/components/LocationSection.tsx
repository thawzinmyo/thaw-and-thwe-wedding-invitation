"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/wedding";

const photos = wedding.photos.venueArrival;
const zoomSteps = [1, 1.5, 2, 2.5, 3];

export function LocationSection() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(0);

  useEffect(() => {
    if (!open) return;
    const pager = document.querySelector<HTMLElement>(".invite-pager");
    const previous = pager?.style.overflow ?? "";
    if (pager) pager.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      if (pager) pager.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function show(next: number) {
    setIndex(next);
    setZoom(0);
  }

  const photo = photos[index];
  const scale = zoomSteps[zoom];

  return (
    <section id="location" className="flex h-full flex-col items-center justify-center overflow-hidden bg-paper px-7 text-center">
      <h2 className="font-serif text-5xl">Location</h2>
      <p className="mt-1 font-script text-[2.35rem] leading-[1.05] whitespace-pre-line text-plum">
        {wedding.venueName.replace(" The ", "\nThe ")}
      </p>
      <p className="mt-3 text-[0.68rem] tracking-[0.32em] text-muted uppercase">{wedding.city}</p>
      <p className="mx-auto mt-3 max-w-[18.5rem] font-serif text-[0.92rem] leading-snug text-ink/80">{wedding.locationLead}</p>
      <p className="mx-auto mt-2 max-w-[18.5rem] font-serif text-[0.92rem] leading-snug text-ink/80">{wedding.locationNote}</p>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          setZoom(0);
          setOpen(true);
        }}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-plum/40 bg-pearl px-5 py-2.5 text-[0.72rem] tracking-[0.16em] text-plum uppercase"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="1.5" />
          <circle cx="9" cy="10" r="1.4" />
          <path d="M4 16.5 9 12l3 2.5 3-3 5 4.5" />
        </svg>
        View venue images
      </button>
      <a
        href={wedding.mapUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-[0.72rem] tracking-[0.16em] text-pearl uppercase shadow-[0_6px_16px_rgba(109,63,72,0.18)]"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
        Get directions
      </a>
      <p className="mx-auto mt-3 max-w-[18rem] font-serif text-[0.78rem] leading-snug text-ink/75">{wedding.address}</p>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3c2428]/55 p-3" role="presentation" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Venue images"
            className="flex h-[min(92dvh,44rem)] w-full max-w-md flex-col overflow-hidden rounded-[1.4rem] bg-paper text-ink shadow-[0_24px_60px_rgba(60,36,40,0.28)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <p className="font-serif text-lg">As you arrive</p>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full px-3 py-1 text-[0.72rem] tracking-[0.14em] text-plum uppercase">
                Close
              </button>
            </div>
            <p className="px-4 pb-2 text-left font-serif text-sm leading-snug text-muted">{photo.alt}</p>
            <div className="min-h-0 flex-1 overflow-auto bg-[#efe2d2]">
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ width: `${scale * 100}%`, maxWidth: "none" }}
                className="h-auto"
              />
            </div>
            <div className="flex flex-col items-center gap-2 px-3 py-3">
              <div className="flex gap-2">
                {["The sign", "The gate"].map((label, itemIndex) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => show(itemIndex)}
                    aria-pressed={itemIndex === index}
                    className={`rounded-full px-3 py-1.5 text-[0.68rem] tracking-[0.12em] uppercase ${itemIndex === index ? "bg-plum text-pearl" : "border border-plum/30 text-plum"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((value) => Math.max(0, value - 1))}
                  disabled={zoom === 0}
                  className="rounded-full border border-plum/30 px-3 py-1.5 text-[0.68rem] tracking-[0.12em] text-plum uppercase disabled:opacity-40"
                >
                  Zoom out
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((value) => Math.min(zoomSteps.length - 1, value + 1))}
                  disabled={zoom === zoomSteps.length - 1}
                  className="rounded-full border border-plum/30 px-3 py-1.5 text-[0.68rem] tracking-[0.12em] text-plum uppercase disabled:opacity-40"
                >
                  Zoom in
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
