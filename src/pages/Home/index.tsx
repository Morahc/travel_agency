import { Link } from 'react-router';
import { ArrowLink } from '@/components/ArrowLink';
import { DestinationCard } from '@/components/DestinationCard';
import { FounderLetter } from '@/components/FounderLetter';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/ui/button';
import { DESTINATIONS, FEATURED_SLUGS } from '@/data/destinations';
import { Hero } from './Hero';

const FEATURED = FEATURED_SLUGS.flatMap((slug) => DESTINATIONS.filter((d) => d.slug === slug));

const PILLARS = [
  {
    title: 'Journeys',
    body: 'Routes drawn around how you like to travel: the pace, the privacy, the food, the hour you like to wake. Never copied from a brochure.',
  },
  {
    title: 'Stays',
    body: 'Rooms we have stayed in ourselves, booked with the details that matter: the quiet side, the early check-in, the car already waiting.',
  },
  {
    title: 'Papers',
    body: 'Visas, travel authorisations and entry rules, prepared and filed for every passport in your party.',
    figure: { value: '99%', label: 'of the visa applications we file are approved first time' },
  },
];

export const Home = () => {
  return (
    <>
      <title>Odyssey Outings · Private travel and visa concierge</title>
      <Hero />

      <section aria-labelledby='arrange-title' className='page-gutter py-24 lg:py-36'>
        <SectionLabel>What we arrange</SectionLabel>
        <h2 id='arrange-title' className='mt-6 max-w-4xl type-display-m'>
          One studio handles the whole journey, so nothing falls between a travel agent, a visa office and a
          hotel desk.
        </h2>
        <div className='mt-16 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12'>
          {PILLARS.map(({ title, body, figure }) => (
            <div key={title} className='border-t border-ink pt-6'>
              <h3 className='type-display-s'>{title}</h3>
              <p className='mt-3 text-ink-soft'>{body}</p>
              {figure && (
                <p className='mt-6 flex items-baseline gap-3'>
                  <span className='font-display text-[2.75rem] leading-none text-stamp [font-stretch:80%]'>
                    {figure.value}
                  </span>
                  <span className='max-w-[14rem] text-sm text-ink-soft'>{figure.label}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby='destinations-title' className='border-t border-hairline py-24 lg:py-32'>
        <div className='page-gutter'>
          <div className='flex flex-wrap items-end justify-between gap-6'>
            <div>
              <SectionLabel>Destinations</SectionLabel>
              <h2 id='destinations-title' className='mt-6 type-display-l'>
                Places we know <em>by heart.</em>
              </h2>
            </div>
            <ArrowLink to='/destinations'>All eight destinations</ArrowLink>
          </div>
          <ul className='mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4'>
            {FEATURED.map((destination) => (
              <li key={destination.slug}>
                <DestinationCard destination={destination} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FounderLetter variant='excerpt' />

      <section aria-labelledby='begin-title' className='page-gutter py-28 text-center lg:py-40'>
        <h2 id='begin-title' className='mx-auto max-w-4xl type-display-l'>
          Tell us where you’d like <em>to wake up.</em>
        </h2>
        <p className='mx-auto mt-7 max-w-xl type-lede text-ink-soft'>
          A travel designer will reply within one working day. The first conversation is free.
        </p>
        <div className='mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5'>
          <Button asChild size='lg'>
            <Link to='/enquire'>Begin a journey</Link>
          </Button>
          <ArrowLink to='/services'>How we work</ArrowLink>
        </div>
      </section>
    </>
  );
};
