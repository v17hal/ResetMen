'use client';

import { useRef, useState } from 'react';

import { PlayIcon } from './icons';

/**
 * One customer's video: the still frame with the design's round play button, then the video
 * itself, playing in place with the usual controls.
 *
 * Nothing is downloaded until it is pressed (`preload="none"`) — three videos on the
 * homepage would otherwise cost a phone several megabytes before anyone asked for them.
 */
export function TestimonialVideo({
  video,
  poster,
  label,
}: {
  video: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void ref.current?.play().catch(() => {
      // Refused (a power-saving mode, say): the controls are showing now, so a second tap on
      // the video's own play button works.
    });
  };

  return (
    <div className="relative overflow-hidden rounded-lg bg-black shadow-[0_6px_18px_rgba(16,48,56,0.18)] lg:rounded-[calc(8*var(--d))]">
      <video
        ref={ref}
        src={video}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={label}
        className="block aspect-[9/16] w-full object-cover"
      />
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={`Play ${label}`}
          className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/0"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/90 bg-black/30 text-white backdrop-blur-[2px] lg:h-[calc(46*var(--d))] lg:w-[calc(46*var(--d))]">
            <PlayIcon className="ml-1 h-8 w-8 lg:h-[calc(24*var(--d))] lg:w-[calc(24*var(--d))]" />
          </span>
        </button>
      )}
    </div>
  );
}
