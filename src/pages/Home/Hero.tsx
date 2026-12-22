import { Link } from 'react-router';
import { ArrowLink } from '@/components/ArrowLink';
import { Seal } from '@/components/Seal';
import { WorldClock } from '@/components/WorldClock';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section aria-labelledby='hero-title' className='page-gutter pt-12 lg:pt-20'>
      <div className='grid items-end gap-x-10 gap-y-16 lg:grid-cols-12'>
        <div className='lg:col-span-7 lg:pb-12'>
          <p className='type-label text-ink-soft motion-safe:animate-rise'>Private travel and visa concierge, London</p>
          <h1 id='hero-title' className='mt-6 type-display-xl motion-safe:animate-rise [animation-delay:90ms]'>
            The world,
            <br />
            <em className='text-stamp'>arranged.</em>
          </h1>
          <p className='mt-8 max-w-xl type-lede text-ink-soft motion-safe:animate-rise [animation-delay:180ms]'>
            We plan journeys from the first idea to the flight home: the route, the rooms, the guides, and the
            visa paperwork in between.
          </p>
          <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:animate-rise [animation-delay:270ms]'>
            <Button asChild size='lg'>
              <Link to='/enquire'>Begin a journey</Link>
            </Button>
            <ArrowLink to='/destinations'>See the destinations</ArrowLink>
          </div>
        </div>

        {/* A passport-page composition: the photograph, with the seal struck across its corner. */}
        <div className='relative mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none'>
          <img
            src='/images/hero.jpg'
            alt='A quiet resort pool with rolled towels on the loungers and palm trees beyond'
            width={2999}
            height={1563}
            fetchPriority='high'
            className='aspect-[4/5] w-full rounded-lg object-cover object-[64%_50%]'
          />
          <Seal
            turning
            className='absolute -bottom-[13%] -left-[3%] w-[48%] text-stamp mix-blend-multiply sm:-left-[16%]'
          />
        </div>
      </div>

      <WorldClock className='mt-24 border-t border-hairline pt-6 pb-2 lg:mt-20' />
    </section>
  );
}
