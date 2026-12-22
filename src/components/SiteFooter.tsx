import { Link } from 'react-router';
import { NAV_LINKS, SOCIAL_LINKS, STUDIO } from '@/data/studio';
import { Seal } from './Seal';
import { Wordmark } from './Wordmark';
import { LocalTime } from './WorldClock';

const CURRENT_YEAR = new Date().getFullYear();

const headingClass = 'type-label text-paper/60';
const linkClass = 'text-paper/85 transition-colors hover:text-paper';

export function SiteFooter() {
  return (
    <footer className='relative overflow-hidden bg-ink text-paper'>
      <Seal className='absolute -right-24 -bottom-28 size-96 text-stamp-soft/15 lg:-right-16' />
      <div className='page-gutter relative pt-20 pb-10 lg:pt-28'>
        <div className='grid gap-14 lg:grid-cols-12'>
          <div className='lg:col-span-5'>
            <Link to='/' aria-label='Odyssey Outings, home'>
              <Wordmark className='text-[2.4rem]' />
            </Link>
            <p className='mt-4 max-w-sm text-paper/70'>
              Private journeys and visa concierge, arranged from a small studio in London.
            </p>
          </div>

          <div className='grid gap-10 sm:grid-cols-3 lg:col-span-7'>
            <div>
              <h2 className={headingClass}>Studio</h2>
              <ul className='mt-4 space-y-2 text-[0.9375rem]'>
                <li className='text-paper/85'>{STUDIO.location}</li>
                <li className='text-paper/85'>{STUDIO.visits}</li>
                <li>
                  <a href={STUDIO.phoneHref} className={linkClass}>
                    {STUDIO.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${STUDIO.email}`} className={linkClass}>
                    {STUDIO.email}
                  </a>
                </li>
                <li className='text-paper/60'>{STUDIO.hours}</li>
              </ul>
            </div>
            <nav aria-label='Footer'>
              <h2 className={headingClass}>Explore</h2>
              <ul className='mt-4 space-y-2 text-[0.9375rem]'>
                {NAV_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to='/enquire' className={linkClass}>
                    Begin a journey
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className={headingClass}>Follow</h2>
              <ul className='mt-4 space-y-2 text-[0.9375rem]'>
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className='mt-20 flex flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/60 sm:flex-row sm:justify-between'>
          <p>© {CURRENT_YEAR} Odyssey Outings. All rights reserved.</p>
          <p>
            It’s <LocalTime timeZone={STUDIO.timeZone} className='text-paper/85' /> at the studio in London.
          </p>
        </div>
      </div>
    </footer>
  );
}
