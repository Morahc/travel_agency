import { cn } from '@/lib/utils';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('font-display text-[1.6rem] leading-none tracking-[-0.01em] [font-stretch:82%]', className)}>
      Odyssey <em className='font-normal'>Outings</em>
    </span>
  );
}
