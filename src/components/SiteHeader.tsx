import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { NAV_LINKS, STUDIO } from '@/data/studio';
import { cn } from '@/lib/utils';
import { Wordmark } from './Wordmark';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative py-2 text-[0.9375rem] transition-colors hover:text-ink',
    isActive
      ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-stamp'
      : 'text-ink-soft',
  );

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='sticky top-0 z-40 border-b border-hairline/80 bg-paper/90 backdrop-blur-md'>
      <div className='page-gutter flex h-16 items-center justify-between gap-6 lg:h-20'>
        <Link to='/' aria-label='Odyssey Outings, home' className='-my-2 py-2'>
          <Wordmark />
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-9 md:flex'>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          <Button asChild className='hidden sm:inline-flex'>
            <Link to='/enquire'>Begin a journey</Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant='ghost' size='icon' className='md:hidden' aria-label='Open menu'>
                <Menu className='size-5' />
              </Button>
            </SheetTrigger>
            <SheetContent side='right' className='w-full gap-0 border-hairline bg-paper p-0 sm:max-w-sm'>
              <div className='flex h-16 items-center px-4'>
                <SheetTitle asChild>
                  <span>
                    <Wordmark />
                  </span>
                </SheetTitle>
                <SheetDescription className='sr-only'>Site navigation</SheetDescription>
              </div>
              <nav aria-label='Main' className='flex flex-col border-t border-hairline px-4 py-6'>
                {[{ to: '/', label: 'Home' }, ...NAV_LINKS].map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn('py-2 type-display-m', isActive ? 'text-ink' : 'text-ink-soft hover:text-ink')
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </nav>
              <div className='mt-auto space-y-6 border-t border-hairline px-4 py-6'>
                <Button asChild size='lg' className='w-full'>
                  <Link to='/enquire' onClick={() => setMenuOpen(false)}>
                    Begin a journey
                  </Link>
                </Button>
                <dl className='space-y-1 text-sm text-ink-soft'>
                  <dt className='sr-only'>Phone</dt>
                  <dd>
                    <a href={STUDIO.phoneHref} className='hover:text-ink'>
                      {STUDIO.phone}
                    </a>
                  </dd>
                  <dt className='sr-only'>Email</dt>
                  <dd>
                    <a href={`mailto:${STUDIO.email}`} className='hover:text-ink'>
                      {STUDIO.email}
                    </a>
                  </dd>
                </dl>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
