"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface YouTubeVideoProps {
  id: string;
  title: string;
  // Our own copy of the thumbnail (in public/images), never one served by YouTube.
  thumbnail: string;
  // The thumbnail's next/image sizes.
  sizes: string;
  // The frame: shape, maximum width and corners.
  className: string;
}

// A YouTube video: its thumbnail with a green play button. Nothing is requested from YouTube or Google
// until the visitor presses Play, and then only from the privacy-enhanced domain.
export default function YouTubeVideo({ id, title, thumbnail, sizes, className }: YouTubeVideoProps) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // The button has gone, so keyboard focus moves to the player.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div className={`relative w-full overflow-hidden bg-ink ${className}`}>
      {playing ? (
        <iframe
          ref={iframeRef}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&modestbranding=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-accent"
        >
          <Image src={thumbnail} alt="" fill loading="lazy" sizes={sizes} className="object-cover" />
          <span className="absolute inset-0 bg-ink/20" aria-hidden="true" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink shadow-[0_4px_14px_rgba(22,33,61,0.25)] transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none md:h-20 md:w-20">
            <Play className="ml-1 h-7 w-7 fill-current md:h-8 md:w-8" strokeWidth={1.5} aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
