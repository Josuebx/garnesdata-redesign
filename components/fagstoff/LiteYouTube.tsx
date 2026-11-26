"use client";
import { useState } from "react";
import { Play } from "@/components/ui/icons";

/** Laster YouTube-iframe først ved klikk – raskere side og ingen sporing før brukeren velger å se. */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[22px] bg-ink">
      {on ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group/play absolute inset-0 grid place-items-center" aria-label={`Spill av: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" loading="lazy" />
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-brand text-ink shadow-xl transition-transform duration-500 [transition-timing-function:var(--ease-spring)] group-hover/play:scale-110">
            <Play size={28} />
          </span>
        </button>
      )}
    </div>
  );
}
