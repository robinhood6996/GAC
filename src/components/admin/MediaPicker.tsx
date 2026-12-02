"use client";

import { useState } from "react";

export type MediaItem = { id: string; url: string; alt: string };

/*
 * Pick a cover image: keep the current one, choose from the media library, or upload a new file.
 * Posts `${name}Src` (the chosen URL) and `${name}File` (a new upload, if any).
 */
export function MediaPicker({ name, value, library }: { name: string; value: string; library: MediaItem[] }) {
  const [src, setSrc] = useState(value);
  const [preview, setPreview] = useState(value);
  const [showLib, setShowLib] = useState(false);

  return (
    <div className="adm-media adm-span-all">
      <div className="adm-media__preview">
        {/* eslint-disable-next-line @next/next/no-img-element -- preview of an arbitrary local or uploaded image */}
        {preview ? <img src={preview} alt="" /> : <span className="adm-media__empty">No image</span>}
      </div>
      <div className="adm-form" style={{ gap: "var(--space-sm)" }}>
        <input type="hidden" name={`${name}Src`} value={src} />
        <label className="adm-field">
          <span>Upload a new image</span>
          <input
            className="adm-input"
            type="file"
            name={`${name}File`}
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
          />
          <small>JPG, PNG, WebP or AVIF, up to 4 MB. Landscape photos at least 1600px wide look best.</small>
        </label>
        <div>
          <button type="button" className="adm-btn adm-btn--sm" aria-expanded={showLib} onClick={() => setShowLib((v) => !v)}>
            {showLib ? "Hide library" : "Choose from library"}
          </button>
        </div>
        {showLib && (
          library.length ? (
            <div className="adm-media__lib" role="group" aria-label="Media library">
              {library.map((m) => (
                <button key={m.id} type="button" aria-pressed={src === m.url} aria-label={m.alt || "Image"} onClick={() => { setSrc(m.url); setPreview(m.url); }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- library thumbnails */}
                  <img src={m.url} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          ) : (
            <p className="adm-alert">The library is empty. Upload images in Media, or upload one here.</p>
          )
        )}
      </div>
    </div>
  );
}
