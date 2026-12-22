import { FounderLetter } from '@/components/FounderLetter';
import { PageIntro } from '@/components/PageIntro';
import { SectionLabel } from '@/components/SectionLabel';
import { ArrowLink } from '@/components/ArrowLink';
import { STUDIO } from '@/data/studio';

const LEDGER = [
  { value: '28', label: 'years arranging travel' },
  { value: '89', label: 'countries we’ve planned journeys to' },
  { value: '99%', label: 'of visa applications approved first time' },
];

const BELIEFS = [
  {
    title: 'Slow is a luxury',
    body: 'We plan fewer stops and longer stays. The best moments of a trip rarely fit a tight schedule.',
  },
  {
    title: 'Paperwork is part of the trip',
    body: 'A refused visa is a lost holiday. We take entry rules as seriously as we take hotel rooms.',
  },
  {
    title: 'One person, start to finish',
    body: 'You’ll always know who is looking after you, and they’ll always know your trip.',
  },
];

export const About = () => {
  return (
    <>
      <title>About · Odyssey Outings</title>
      <PageIntro
        label='About'
        title={
          <>
            A small London studio with <em>a long memory.</em>
          </>
        }
      />

      <section aria-label='Our story' className='page-gutter grid gap-16 pb-24 lg:grid-cols-12 lg:pb-32'>
        <div className='space-y-6 type-lede lg:col-span-6'>
          <p>
            Odyssey Outings began twenty-eight years ago as a visa and travel desk in London. Clients came to us
            for the paperwork, then asked us to plan the trip as well. We’ve done both ever since.
          </p>
          <p className='text-ink-soft'>
            Today our travel designers plan journeys in 89 countries. Each trip has one designer from the first
            conversation to the flight home, and every designer has travelled the places they plan. We don’t sell
            packages; every itinerary is written for the people taking it.
          </p>
        </div>
        <ul className='grid content-start lg:col-span-5 lg:col-start-8'>
          {LEDGER.map(({ value, label }) => (
            <li key={label} className='flex items-baseline gap-6 border-t border-ink py-5 last:border-b'>
              <span className='w-32 shrink-0 font-display text-[3.25rem] leading-none font-light [font-stretch:75%]'>
                {value}
              </span>
              <span className='text-ink-soft'>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby='beliefs-title' className='border-t border-hairline py-24 lg:py-32'>
        <div className='page-gutter'>
          <SectionLabel as='h2' id='beliefs-title'>
            What we believe
          </SectionLabel>
          <div className='mt-12 grid gap-12 md:grid-cols-3 md:gap-10'>
            {BELIEFS.map(({ title, body }) => (
              <div key={title}>
                <h3 className='type-display-m'>{title}</h3>
                <p className='mt-4 text-ink-soft'>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FounderLetter variant='full' />

      <section aria-labelledby='visit-title' className='page-gutter grid gap-10 py-24 lg:grid-cols-12 lg:py-32'>
        <h2 id='visit-title' className='type-display-l lg:col-span-6'>
          Visit <em>the studio</em>
        </h2>
        <div className='space-y-2 lg:col-span-5 lg:col-start-8'>
          <p className='type-lede'>{STUDIO.location}</p>
          <p className='text-ink-soft'>
            {STUDIO.visits}. {STUDIO.hours}.
          </p>
          <p>
            <a href={STUDIO.phoneHref} className='underline decoration-ink/30 underline-offset-4 hover:decoration-ink'>
              {STUDIO.phone}
            </a>
          </p>
          <ArrowLink to='/enquire' className='!mt-8'>
            Arrange a visit
          </ArrowLink>
        </div>
      </section>
    </>
  );
};
