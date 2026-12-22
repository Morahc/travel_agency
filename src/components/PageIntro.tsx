import type { ReactNode } from 'react';
import { SectionLabel } from './SectionLabel';

type PageIntroProps = { label: string; title: ReactNode; children?: ReactNode };

export function PageIntro({ label, title, children }: PageIntroProps) {
  return (
    <section className='page-gutter pt-14 pb-14 lg:pt-24 lg:pb-20'>
      <SectionLabel className='motion-safe:animate-rise'>{label}</SectionLabel>
      <h1 className='mt-6 max-w-5xl type-display-l motion-safe:animate-rise [animation-delay:80ms]'>{title}</h1>
      {children && (
        <div className='mt-7 max-w-2xl type-lede text-ink-soft motion-safe:animate-rise [animation-delay:160ms]'>
          {children}
        </div>
      )}
    </section>
  );
}
