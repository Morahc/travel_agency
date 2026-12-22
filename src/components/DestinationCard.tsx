import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import type { Destination } from '@/data/destinations';
import { cn } from '@/lib/utils';
import { LocalTime } from './WorldClock';

// Previews loop the opening seconds of each clip rather than the whole film.
const PREVIEW_SECONDS = 6;

function previewsAllowed() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !saveData && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Plays a short, muted preview of the card's clip: while hovered or focused on
 * devices with a pointer, and once when the card scrolls into view on touch screens.
 */
function useVideoPreview() {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const loopRef = useRef(true);
  const [playing, setPlaying] = useState(false);

  const start = useCallback((loop: boolean) => {
    const video = videoRef.current;
    if (!video || !previewsAllowed()) return;
    loopRef.current = loop;
    if (video.currentTime >= PREVIEW_SECONDS) video.currentTime = 0;
    video.play().catch(() => {
      // Interrupted by a quick pointer-leave, or blocked by the browser: keep the poster.
    });
  }, []);

  const stop = useCallback(() => {
    videoRef.current?.pause();
    setPlaying(false);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !window.matchMedia('(hover: none)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => (entry.intersectionRatio >= 0.75 ? start(false) : stop()),
      { threshold: [0, 0.75] },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [start, stop]);

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || video.currentTime < PREVIEW_SECONDS) return;
    if (loopRef.current) {
      video.currentTime = 0;
    } else {
      stop();
      video.currentTime = 0;
    }
  };

  return {
    cardRef,
    videoRef,
    playing,
    cardHandlers: {
      onPointerEnter: (event: React.PointerEvent) => event.pointerType === 'mouse' && start(true),
      onPointerLeave: (event: React.PointerEvent) => event.pointerType === 'mouse' && stop(),
      onFocus: () => start(true),
      onBlur: stop,
    },
    videoHandlers: {
      onPlaying: () => setPlaying(true),
      onTimeUpdate,
    },
  };
}

type DestinationCardProps = {
  destination: Destination;
  showTagline?: boolean;
  className?: string;
};

export function DestinationCard({ destination, showTagline = false, className }: DestinationCardProps) {
  const { slug, name, country, timeZone, tagline, media } = destination;
  const { cardRef, videoRef, playing, cardHandlers, videoHandlers } = useVideoPreview();

  return (
    <Link ref={cardRef} to={`/destinations/${slug}`} className={cn('group block', className)} {...cardHandlers}>
      <div className='relative aspect-[4/5] overflow-hidden rounded-lg bg-ink'>
        <img
          src={media.poster}
          alt=''
          loading='lazy'
          decoding='async'
          className='absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out motion-safe:group-hover:scale-[1.04]'
        />
        <video
          ref={videoRef}
          src={media.video}
          muted
          playsInline
          preload='none'
          aria-hidden='true'
          tabIndex={-1}
          data-playing={playing}
          className='absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 data-[playing=true]:opacity-100'
          {...videoHandlers}
        />
      </div>
      <div className='mt-4 flex items-baseline justify-between gap-4'>
        <h3 className='type-display-s decoration-1 underline-offset-[6px] group-hover:underline'>{name}</h3>
        <LocalTime timeZone={timeZone} className='text-ink-soft' />
      </div>
      <p className='mt-1 text-sm text-ink-soft'>{country}</p>
      {showTagline && <p className='mt-3 max-w-sm text-[0.9375rem] text-ink-soft'>{tagline}</p>}
    </Link>
  );
}
