import { useEffect, useRef, useState } from 'react';
import { data, Link, useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { ArrowLeft, Pause, Play } from 'lucide-react';
import { ArrowLink } from '@/components/ArrowLink';
import { DestinationCard } from '@/components/DestinationCard';
import { SectionLabel } from '@/components/SectionLabel';
import { LocalTime } from '@/components/WorldClock';
import { Button } from '@/components/ui/button';
import { DESTINATIONS, getDestination, type Destination as DestinationData } from '@/data/destinations';
import { differenceFromLondon, useNow } from '@/lib/time';

export function loader({ params }: LoaderFunctionArgs) {
  const destination = getDestination(params.slug);
  if (!destination) throw data(null, { status: 404 });
  return destination;
}

function FilmStill({ destination }: { destination: DestinationData }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);

  // Autoplay unless the visitor prefers reduced motion; they can still press play.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.play().catch(() => setPaused(true));
  }, [destination.slug]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setPaused(true));
    else video.pause();
  };

  return (
    <figure className='relative overflow-hidden rounded-lg bg-ink'>
      <video
        ref={videoRef}
        key={destination.slug}
        src={destination.media.video}
        poster={destination.media.poster}
        muted
        loop
        playsInline
        preload='metadata'
        aria-label={destination.media.alt}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className='aspect-video w-full object-cover'
      />
      <Button
        type='button'
        variant='paper'
        size='sm'
        onClick={toggle}
        className='absolute right-4 bottom-4 bg-paper/85 backdrop-blur-sm'
      >
        {paused ? <Play aria-hidden='true' /> : <Pause aria-hidden='true' />}
        {paused ? 'Play film' : 'Pause film'}
      </Button>
    </figure>
  );
}

export const Destination = () => {
  const destination = useLoaderData<typeof loader>();
  const now = useNow();
  const { name, country, coordinates, timeZone, tagline, intro, itinerary, stays } = destination;
  const elsewhere = DESTINATIONS.filter((d) => d.slug !== destination.slug && d.kind !== destination.kind).slice(0, 3);

  const facts = [
    { term: 'Best months', detail: destination.bestMonths },
    { term: 'Getting there from London', detail: destination.gettingThere },
    { term: 'Time difference', detail: differenceFromLondon(timeZone, now) },
    { term: 'Entry and visas', detail: destination.entry },
  ];

  return (
    <>
      <title>{`${name}, ${country} · Odyssey Outings`}</title>

      <section aria-labelledby='destination-title' className='page-gutter pt-10 lg:pt-14'>
        <Link
          to='/destinations'
          className='inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink'
        >
          <ArrowLeft aria-hidden='true' className='size-4' />
          All destinations
        </Link>
        <p className='mt-12 flex flex-wrap gap-x-5 gap-y-1 type-data text-ink-soft motion-safe:animate-rise'>
          <span>{country}</span>
          <span>{coordinates}</span>
          <span>
            Local time <LocalTime timeZone={timeZone} className='text-ink' />
          </span>
        </p>
        <h1 id='destination-title' className='mt-4 type-display-xl motion-safe:animate-rise [animation-delay:80ms]'>
          {name}
        </h1>
        <p className='mt-6 max-w-2xl type-display-s text-ink-soft italic motion-safe:animate-rise [animation-delay:160ms]'>
          {tagline}
        </p>
        <div className='mt-12 motion-safe:animate-rise [animation-delay:240ms] lg:mt-16'>
          <FilmStill destination={destination} />
        </div>
      </section>

      <section aria-label={`About ${name}`} className='page-gutter grid gap-14 py-20 lg:grid-cols-12 lg:py-28'>
        <p className='type-display-s lg:col-span-6'>{intro}</p>
        <dl className='divide-y divide-hairline border-y border-hairline lg:col-span-5 lg:col-start-8'>
          {facts.map(({ term, detail }) => (
            <div key={term} className='grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6'>
              <dt className='text-sm font-medium'>{term}</dt>
              <dd className='text-[0.9375rem] text-ink-soft'>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby='draft-title' className='bg-night-raised py-24 text-paper lg:py-32'>
        <div className='page-gutter grid gap-14 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <p className='type-label text-paper/60'>A first draft</p>
            <h2 id='draft-title' className='mt-5 type-display-m'>
              {itinerary.length} days in {name}
            </h2>
            <p className='mt-5 max-w-sm text-paper/70'>
              Every journey we plan is written from scratch. This is where a conversation about {name} might
              begin.
            </p>
          </div>
          <ol className='lg:col-span-7 lg:col-start-6'>
            {itinerary.map(({ title, detail }, index) => (
              <li
                key={title}
                className='grid grid-cols-[4.5rem_1fr] gap-4 border-t border-paper/15 py-6 last:border-b sm:grid-cols-[6rem_12rem_1fr]'
              >
                <span className='type-data pt-1.5 text-stamp-soft'>Day {String(index + 1).padStart(2, '0')}</span>
                <h3 className='type-display-s'>{title}</h3>
                <p className='col-start-2 text-paper/75 sm:col-start-3'>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby='stays-title' className='page-gutter py-24 lg:py-32'>
        <SectionLabel as='h2' id='stays-title'>
          Where we might have you stay
        </SectionLabel>
        <ul className='mt-10 grid gap-8 md:grid-cols-3'>
          {stays.map((stay) => (
            <li key={stay} className='border-t border-ink pt-5 type-display-s'>
              {stay}
            </li>
          ))}
        </ul>
        <div className='mt-20 flex flex-col items-start gap-6 rounded-lg bg-paper-deep px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between'>
          <p className='max-w-xl type-display-m'>
            Plan {name} <em>with us.</em>
          </p>
          <Button asChild size='lg'>
            <Link to={`/enquire?destination=${destination.slug}`}>Begin a journey to {name}</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby='elsewhere-title' className='border-t border-hairline py-24 lg:py-28'>
        <div className='page-gutter'>
          <div className='flex flex-wrap items-end justify-between gap-6'>
            <h2 id='elsewhere-title' className='type-display-m'>
              Or somewhere <em>else entirely</em>
            </h2>
            <ArrowLink to='/destinations'>All destinations</ArrowLink>
          </div>
          <ul className='mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'>
            {elsewhere.map((other) => (
              <li key={other.slug}>
                <DestinationCard destination={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
