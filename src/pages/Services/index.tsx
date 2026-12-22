import { Link } from 'react-router';
import { PageIntro } from '@/components/PageIntro';
import { Seal } from '@/components/Seal';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/ui/button';

type Service = { id: string; title: string; summary: string; includes: string[] };

const SERVICES: Service[] = [
  {
    id: 'journeys',
    title: 'Private journeys',
    summary:
      'Itineraries written from scratch for you, from a long weekend to a three-month sabbatical. One travel designer plans the whole trip and stays with it until you’re home.',
    includes: [
      'Route and pacing',
      'Hotels, villas and camps',
      'Flights in any cabin',
      'Private guides and drivers',
      'Restaurant and event bookings',
      'A printed travel book',
    ],
  },
  {
    id: 'celebrations',
    title: 'Honeymoons and milestones',
    summary:
      'Honeymoons, anniversaries, significant birthdays and proposals, planned down to the table and the timing. Quietly, if it’s meant to be a surprise.',
    includes: ['Proposal and celebration planning', 'Private dinners and venues', 'Photographers', 'Gifts on arrival'],
  },
  {
    id: 'consultations',
    title: 'Travel consultations',
    summary:
      'Already planning your own trip? Book an hour with a travel designer to test the route, sort out the logistics and fill the gaps, then carry on yourself.',
    includes: ['One-hour video call or studio visit', 'Written notes afterwards', 'Visa and entry check for your route'],
  },
];

const VISA_INCLUDES = [
  'Entry checks for every passport in your party',
  'Tourist and business visas',
  'ESTAs, eTAs and e-Visas',
  'Embassy and biometrics appointments',
  'Passport validity and transit checks',
  'Tracking until the visa is in your hand',
];

const PROCESS = [
  { title: 'A first conversation', detail: 'A call or a visit to the studio. We ask how you like to travel, not only where.' },
  { title: 'A written proposal', detail: 'Within five working days: a day-by-day draft with rooms, timings and the full cost.' },
  { title: 'Papers', detail: 'Once you approve the plan, we file visas and travel authorisations and keep you posted until they’re granted.' },
  { title: 'Departure', detail: 'Your documents and printed travel book arrive two weeks before you leave.' },
  { title: 'While you’re away', detail: 'One number for the whole trip, answered at any hour by someone who knows your itinerary.' },
];

function ServiceRow({ service }: { service: Service }) {
  return (
    <article
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className='grid scroll-mt-24 gap-8 border-t border-ink py-12 lg:grid-cols-12 lg:py-16'
    >
      <h2 id={`${service.id}-title`} className='type-display-m lg:col-span-4'>
        {service.title}
      </h2>
      <div className='lg:col-span-7 lg:col-start-6'>
        <p className='type-lede'>{service.summary}</p>
        <h3 className='mt-8 text-sm font-medium'>Includes</h3>
        <ul className='mt-3 grid gap-x-8 sm:grid-cols-2'>
          {service.includes.map((item) => (
            <li key={item} className='border-b border-hairline py-2.5 text-[0.9375rem] text-ink-soft'>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export const Services = () => {
  const [journeys, ...others] = SERVICES;

  return (
    <>
      <title>Services · Odyssey Outings</title>
      <PageIntro
        label='Services'
        title={
          <>
            Everything between the idea and <em>the arrival hall.</em>
          </>
        }
      >
        <p>
          We plan journeys end to end, file the visa paperwork that goes with them, and stay on call until
          you’re home. You can also ask for any one of those on its own.
        </p>
      </PageIntro>

      <div className='page-gutter'>
        <ServiceRow service={journeys} />
      </div>

      <section
        id='visas'
        aria-labelledby='visas-title'
        className='relative scroll-mt-24 overflow-hidden bg-paper-deep py-20 lg:py-28'
      >
        <div className='page-gutter grid gap-12 lg:grid-cols-12 lg:items-center'>
          <div className='relative lg:col-span-5'>
            <img
              src='/images/visa-desk.jpg'
              alt='Two passports and boarding passes being handed across a desk'
              width={1894}
              height={906}
              loading='lazy'
              className='aspect-[4/3] w-full rounded-lg object-cover object-[55%_50%]'
            />
            <Seal className='absolute -right-8 -bottom-10 w-40 text-stamp mix-blend-multiply sm:w-48' />
          </div>
          <div className='lg:col-span-6 lg:col-start-7'>
            <SectionLabel>The part most agencies leave to you</SectionLabel>
            <h2 id='visas-title' className='mt-5 type-display-l'>
              Visas and <em>documents</em>
            </h2>
            <p className='mt-6 type-lede'>
              We began as a visa desk, and it’s still the work we’re proudest of. We check the entry rules for
              every passport in your party, prepare and file the applications, book the appointments and track
              each one until it’s approved. The final decision always rests with the issuing country, but{' '}
              <strong className='font-medium text-stamp'>99% of the applications we file are approved first time.</strong>
            </p>
            <ul className='mt-8 grid gap-x-8 sm:grid-cols-2'>
              {VISA_INCLUDES.map((item) => (
                <li key={item} className='border-b border-ink/15 py-2.5 text-[0.9375rem] text-ink-soft'>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className='page-gutter pb-8'>
        {others.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>

      <section aria-labelledby='process-title' className='bg-night-raised py-24 text-paper lg:py-32'>
        <div className='page-gutter'>
          <p className='type-label text-paper/60'>How we work</p>
          <h2 id='process-title' className='mt-5 max-w-3xl type-display-l'>
            How a journey <em>comes together</em>
          </h2>
          <ol className='mt-16 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5'>
            {PROCESS.map(({ title, detail }, index) => (
              <li key={title} className='border-t border-paper/25 pt-5'>
                <span className='type-data text-stamp-soft'>{String(index + 1).padStart(2, '0')}</span>
                <h3 className='mt-3 type-display-s'>{title}</h3>
                <p className='mt-3 text-[0.9375rem] text-paper/70'>{detail}</p>
              </li>
            ))}
          </ol>
          <div className='mt-20 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-paper/15 pt-10'>
            <Button asChild variant='paper' size='lg'>
              <Link to='/enquire'>Begin a journey</Link>
            </Button>
            <p className='text-paper/70'>The first conversation is free, and nothing is booked until you approve it.</p>
          </div>
        </div>
      </section>
    </>
  );
};
