"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { type Photo, photoInfo, src, srcSet } from "@/content/odyssey";
import type { Locale } from "@/lib/i18n";
import { Arrow, Close } from "./Icons";

/**
 * Full-screen viewer for the journal. The photos on the page are plain links to
 * the large file, marked with data-photo; this takes over when JavaScript runs.
 */
export function PhotoViewer({ photos, locale, t }: { photos: Photo[]; locale: Locale; t: Dictionary["viewer"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const move = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-photo]");
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      setIndex(Number(link.dataset.photo));
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const photo = index === null ? null : photos[index];

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={t.label}
      onClose={() => {
        // Come back to the photo you ended on, not the one you started from.
        document.querySelector<HTMLElement>(`a[data-photo="${index}"]`)?.focus();
        setIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => {
        // Two fingers, or a page already zoomed in: the person is looking closer, not turning the page.
        const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
        touch.current = e.touches.length > 1 || zoomed ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
      }}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
    >
      {photo && (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={photo.id}
            src={src(photo)}
            srcSet={srcSet(photo)}
            sizes={`min(100vw, calc((100vh - 96px) * ${(photoInfo(photo).w / photoInfo(photo).h).toFixed(3)}))`}
            width={photoInfo(photo).w}
            height={photoInfo(photo).h}
            alt=""
          />
          <figcaption aria-live="polite">{photo.caption[locale]}</figcaption>
        </figure>
      )}
      <div className="viewer__tools">
        <button type="button" onClick={() => move(-1)} aria-label={t.previous}>
          <Arrow dir="left" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={t.next}>
          <Arrow />
        </button>
        <button type="button" onClick={() => dialog.current?.close()} aria-label={t.close}>
          <Close />
        </button>
      </div>
    </dialog>
  );
}
