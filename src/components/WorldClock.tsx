import { DESTINATIONS } from '@/data/destinations';
import { STUDIO } from '@/data/studio';
import { formatLocalTime, useNow } from '@/lib/time';
import { cn } from '@/lib/utils';

const PLACES = [
  { name: 'London', timeZone: STUDIO.timeZone },
  ...DESTINATIONS.map(({ name, timeZone }) => ({ name, timeZone })),
];

/** The hotel-lobby row of clocks: the studio's time, then every destination's. */
export function WorldClock({ className }: { className?: string }) {
  const now = useNow();

  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-8 gap-y-3', className)}>
      <p className='type-label text-ink-soft'>Local time</p>
      <dl className='flex flex-wrap gap-x-7 gap-y-2'>
        {PLACES.map(({ name, timeZone }) => (
          <div key={name} className='flex items-baseline gap-2'>
            <dt className='text-sm text-ink-soft'>{name}</dt>
            <dd className='type-data text-ink'>
              <time>{formatLocalTime(timeZone, now)}</time>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function LocalTime({ timeZone, className }: { timeZone: string; className?: string }) {
  const now = useNow();
  return <time className={cn('type-data', className)}>{formatLocalTime(timeZone, now)}</time>;
}
