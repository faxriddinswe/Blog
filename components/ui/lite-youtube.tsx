"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function LiteYouTube({
  id,
  title,
  playLabel,
  placeholder,
}: {
  id: string;
  title: string;
  playLabel: string;
  placeholder?: boolean;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className="border-line bg-card relative aspect-video overflow-hidden rounded-[20px] border">
      {active ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => !placeholder && setActive(true)}
          aria-label={playLabel}
          aria-disabled={placeholder || undefined}
          className="group absolute inset-0 flex items-center justify-center"
        >
          {placeholder ? (
            <span
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, var(--card), color-mix(in srgb, var(--r) 25%, var(--card)))",
              }}
            />
          ) : (
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 84vw"
              className="object-cover"
            />
          )}
          <span
            aria-hidden
            className="bg-r relative inline-flex size-[72px] items-center justify-center rounded-full text-white shadow-[0_0_48px_8px_color-mix(in_srgb,var(--r)_55%,transparent)] transition-transform group-hover:scale-110"
          >
            <Play size={30} fill="currentColor" className="ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
