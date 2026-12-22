import { Outlet, ScrollRestoration } from 'react-router';
import { SealSymbol } from './Seal';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export const Layout = () => {
  return (
    <>
      <SealSymbol />
      <a
        href='#main'
        className='sr-only z-50 rounded-md bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3'
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id='main' tabIndex={-1} className='outline-none'>
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </>
  );
};
