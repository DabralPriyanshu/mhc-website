"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

/**
 * Vertical (reel-style) video in a phone frame.
 * Plays muted only while on screen, to save mobile data; the visitor can unmute or pause.
 */
export function VideoPlayer({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  function togglePlay() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  function toggleMute() {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[320px]">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-brand-teal/40 via-brand-blue/30 to-brand-orange/30 blur-3xl" />
      <div className="relative rounded-[2.6rem] bg-navy-950 p-2.5 shadow-2xl shadow-navy-950/50 ring-1 ring-white/15">
        <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-navy-950" />
        <div className="relative aspect-[478/850] overflow-hidden rounded-[2.1rem] bg-navy-900">
          <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={label}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
          />

          {paused && (
            <button
              onClick={togglePlay}
              aria-label="Play video"
              className="absolute inset-0 grid place-items-center bg-navy-950/25"
            >
              <span className="grid size-16 place-items-center rounded-full bg-white/90 text-navy-900 shadow-xl">
                <Play className="ml-1 size-7 fill-current" />
              </span>
            </button>
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
            <span className="flex items-center gap-2 text-xs font-semibold text-white">
              <span className="size-2 animate-pulse rounded-full bg-red-500" /> Real setup by MHC
            </span>
            <div className="flex gap-2">
              <button
                onClick={togglePlay}
                aria-label={paused ? "Play" : "Pause"}
                className="grid size-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30"
              >
                {paused ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
              </button>
              <button
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="grid size-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30"
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
