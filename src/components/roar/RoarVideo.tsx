"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { roarTestimonials } from "@/content/roar";

// A testimonial video: our own copy of its thumbnail with a green play button. Nothing is requested
// from Vimeo, which sets cookies, until the visitor presses Play. dnt=1 also turns off its tracking.
export default function RoarVideo({ video }: { video: (typeof roarTestimonials.videos)[number] }) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // The button has gone, so keyboard focus moves to the player.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
      {playing ? (
        <iframe
          ref={iframeRef}
          src={`https://player.vimeo.com/video/${video.id}?h=${video.hash}&dnt=1&autoplay=1`}
          title={video.title}
          allow="autoplay; fullscreen; picture-in-picture"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play video: ${video.title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-accent"
        >
          <Image src={video.thumbnail} alt="" fill loading="lazy" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <span className="absolute inset-0 bg-ink/20" aria-hidden="true" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink shadow-[0_4px_14px_rgba(22,33,61,0.25)] transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none md:h-20 md:w-20">
            <Play className="ml-1 h-7 w-7 fill-current md:h-8 md:w-8" strokeWidth={1.5} aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
