import { ArrowRight } from 'lucide-react';
import { Link, type LinkProps } from 'react-router';
import { cn } from '@/lib/utils';

export function ArrowLink({ className, children, ...props }: LinkProps) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center gap-2 text-[0.9375rem] font-medium underline decoration-current/30 underline-offset-[6px] transition-colors hover:decoration-current',
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight aria-hidden='true' className='size-4 transition-transform motion-safe:group-hover:translate-x-0.5' />
    </Link>
  );
}
