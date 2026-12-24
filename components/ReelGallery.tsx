"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Reel } from "@/lib/reels";
import { Icon } from "./Icon";

const number = (index: number) => String(index + 1).padStart(2, "0");

export function ReelGallery({ reels }: { reels: Reel[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [notice, setNotice] = useState<number | null>(null);
  const current = open === null ? null : reels[open];

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <ol className="reel-grid">
        {reels.map((reel, index) => (
          <li key={reel.id} className="reel">
            <button
              type="button"
              className="reel-cover"
              aria-label={`Play ${reel.title} reel`}
              onClick={() => (reel.href ? setOpen(index) : setNotice(index))}
            >
              {reel.cover ? (
                <Image src={reel.cover} alt="" fill sizes="(max-width: 640px) 80vw, 416px" />
              ) : (
                <span
                  className="reel-waveform"
                  style={{ "--waveform": `url(${reel.waveform})` } as React.CSSProperties}
                />
              )}
              <span className="reel-play">
                <Icon name="play-dark" />
              </span>
            </button>
            <p className="reel-slate">
              <span>{`Reel ${number(index)}`}</span>
              {reel.href ? (
                <a href={reel.href} target="_blank" rel="noopener noreferrer">
                  Instagram
                  <Icon name="arrow-up-right-light" size={16} />
                </a>
              ) : (
                <span className="reel-soon">Coming soon</span>
              )}
            </p>
            <h3>{reel.title}</h3>
            <p className="reel-description" aria-live="polite">
              {notice === index ? "This reel is coming soon." : reel.description}
            </p>
          </li>
        ))}
      </ol>
      <p className="reel-privacy">Videos load from Instagram when you press play</p>

      <dialog
        ref={dialog}
        className="reel-dialog"
        aria-label={current ? `${current.title} reel` : undefined}
        onClose={() => setOpen(null)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        {current?.href && open !== null && (
          <div className="reel-player">
            <div className="reel-bar">
              <span>{`${number(open)} / ${current.title}`}</span>
              <button type="button" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </div>
            <iframe
              src={`${current.href}embed/`}
              title={`${current.title} reel on Instagram`}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
            <a
              className="reel-bar"
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open on Instagram
              <Icon name="arrow-up-right-light" />
            </a>
          </div>
        )}
      </dialog>
    </>
  );
}
