import React, { useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { cn } from "@/lib/utils";

type VideoBlockProps = {
  /** YouTube video id. Empty = poster (or branded placeholder) and `comingLabel`. */
  videoId: string;
  title: string;
  poster?: string;
  /** Shown while there is no video yet. */
  comingLabel?: string;
  /** Set by chapter links: plays from this second. */
  start?: number | null;
  className?: string;
};

// Click-to-load YouTube embed: only the cookie-free preview image loads up front. The
// player, which stores cookies, loads on play, from youtube-nocookie.com.
export default function VideoBlock({
  videoId,
  title,
  poster,
  comingLabel = "",
  start = null,
  className,
}: VideoBlockProps) {
  const [playing, setPlaying] = useState(false);
  const showPlayer = playing || start !== null;
  const posterUrl = useBaseUrl(poster || "");
  const thumb = videoId
    ? poster
      ? posterUrl
      : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : poster
      ? posterUrl
      : "";

  return (
    <div
      className={cn(
        "relative w-full aspect-video overflow-hidden rounded-2xl border border-solid border-white/10 shadow-2xl shadow-black/40 bg-[#0d0d0d]",
        className,
      )}
    >
      {videoId && showPlayer ? (
        <iframe
          className="absolute inset-0 h-full w-full border-0"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0${start ? `&start=${start}` : ""}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          {thumb ? (
            <img
              src={thumb}
              alt={title}
              loading="lazy"
              className="absolute inset-0 !m-0 !h-full !max-h-none !w-full !rounded-none !object-cover"
            />
          ) : (
            <Placeholder />
          )}
          {videoId ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play: ${title}`}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/10 border-0 cursor-pointer transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary-wopee"
            >
              <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-primary-wopee shadow-xl">
                <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-secondary-wopee" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-xs font-medium text-white">
                Play loads YouTube
              </span>
            </button>
          ) : (
            <div className="absolute inset-x-0 bottom-0 flex justify-center p-4 sm:p-6">
              <span className="rounded-full bg-black/60 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                {comingLabel}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

const Placeholder = () => (
  <div
    className="absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-6 bg-[#0d0d0d] px-6 text-center"
    role="img"
    aria-label="Lead the Agents: Hands-on AI for testers, video poster"
  >
    <span
      style={{ fontFamily: 'Bungee, "Arial Black", sans-serif' }}
      className="text-3xl sm:text-5xl uppercase leading-none text-primary-wopee"
    >
      Lead the Agents
    </span>
    <span className="text-base sm:text-xl font-semibold text-white">Hands-on AI for testers</span>
  </div>
);
