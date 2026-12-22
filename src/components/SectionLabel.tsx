import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionLabelProps = { children: ReactNode; className?: string; as?: 'p' | 'h2'; id?: string };

export function SectionLabel({ children, className, as: Tag = 'p', id }: SectionLabelProps) {
  return (
    <Tag id={id} className={cn('flex items-center gap-3 type-label text-ink-soft', className)}>
      <span aria-hidden='true' className='h-px w-8 bg-current opacity-60' />
      {children}
    </Tag>
  );
}
