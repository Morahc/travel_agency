import { ArrowLink } from './ArrowLink';
import { Seal } from './Seal';
import { SectionLabel } from './SectionLabel';

// Placeholder founder and letter: replace the name, portrait and words with the real ones.
const FOUNDER = { name: 'Sophia Carter', role: 'Founder & Chief Executive', portrait: '/images/founder.jpg' };

const OPENING = [
  'Most of a great trip happens before you leave: the right room on the right night, a guide who knows when the crowds thin out, and papers that are in order long before the airport. Few people ever see that work. It’s the part we care about most.',
  'I started Odyssey Outings twenty-eight years ago with one desk, one telephone and a stack of visa forms. We still read every form twice. We still stay in the hotels before we send you to them. And when you call us from the other side of the world, someone who knows your trip still answers.',
];

const CLOSING = [
  'What has changed is our reach. Our travel designers have now planned journeys in 89 countries, from a long weekend in Paris to three months across Asia. The approach hasn’t changed: one person looks after your trip from the first conversation to the flight home.',
  'If somewhere has been on your mind, tell us about it. Even if it’s only a feeling about a place, it’s a good place to start.',
];

type FounderLetterProps = { variant?: 'excerpt' | 'full' };

export function FounderLetter({ variant = 'full' }: FounderLetterProps) {
  const paragraphs = variant === 'full' ? [...OPENING, ...CLOSING] : OPENING;

  return (
    <section id='letter' aria-labelledby='letter-title' className='scroll-mt-24 border-y border-hairline bg-paper-deep/70'>
      <div className='page-gutter grid gap-12 py-24 lg:grid-cols-12 lg:py-32'>
        <div className='lg:col-span-4'>
          <SectionLabel>A message from our CEO</SectionLabel>
          <img
            src={FOUNDER.portrait}
            alt={`Portrait of ${FOUNDER.name}`}
            width={193}
            height={290}
            loading='lazy'
            className='mt-10 aspect-[2/3] w-36 rounded-md object-cover mix-blend-multiply grayscale lg:w-44'
          />
        </div>

        <article className='relative lg:col-span-7 lg:col-start-6'>
          <Seal className='absolute -top-16 -right-6 hidden size-56 text-stamp/10 sm:block' />
          <h2 id='letter-title' className='relative max-w-2xl type-display-m'>
            “We still read every form <em>twice.</em>”
          </h2>
          <div className='relative mt-10 max-w-2xl space-y-6 font-display text-[1.1875rem] leading-[1.7] [font-stretch:96%]'>
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <footer className='mt-10'>
            <p aria-hidden='true' className='font-signature text-[3.25rem] leading-none text-ink'>
              {FOUNDER.name}
            </p>
            <p className='mt-4 font-medium'>{FOUNDER.name}</p>
            <p className='text-sm text-ink-soft'>{FOUNDER.role}</p>
          </footer>
          {variant === 'excerpt' && (
            <ArrowLink to='/about-us#letter' className='mt-10'>
              Read the full letter
            </ArrowLink>
          )}
        </article>
      </div>
    </section>
  );
}
