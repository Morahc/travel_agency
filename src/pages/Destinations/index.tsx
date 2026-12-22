import { useSearchParams } from 'react-router';
import { DestinationCard } from '@/components/DestinationCard';
import { PageIntro } from '@/components/PageIntro';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { DESTINATION_KINDS, DESTINATIONS, type DestinationKind } from '@/data/destinations';
import { ArrowLink } from '@/components/ArrowLink';

const FILTERS = [{ value: 'all', label: 'All' }, ...DESTINATION_KINDS];

function isKind(value: string | null): value is DestinationKind {
  return DESTINATION_KINDS.some((kind) => kind.value === value);
}

export const Destinations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const kindParam = searchParams.get('kind');
  const kind = isKind(kindParam) ? kindParam : 'all';
  const shown = kind === 'all' ? DESTINATIONS : DESTINATIONS.filter((d) => d.kind === kind);

  const selectKind = (value: string) => {
    // Clicking the active filter again would clear it; keep one selected instead.
    if (!value) return;
    setSearchParams(value === 'all' ? {} : { kind: value }, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <title>Destinations · Odyssey Outings</title>
      <PageIntro
        label='Destinations'
        title={
          <>
            Eight places we know <em>by heart.</em>
          </>
        }
      >
        <p>
          Each one can be a whole journey or a single stop on a longer route. We plan trips in 89 countries,
          so if the place you have in mind isn’t here, ask us about it.
        </p>
      </PageIntro>

      <section aria-label='All destinations' className='page-gutter pb-28 lg:pb-36'>
        <div className='flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4'>
          <ToggleGroup
            type='single'
            value={kind}
            onValueChange={selectKind}
            aria-label='Filter destinations'
            className='flex-wrap'
          >
            {FILTERS.map(({ value, label }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className='h-9 rounded-full px-4 text-[0.9375rem] font-normal text-ink-soft hover:bg-transparent hover:text-ink data-[state=on]:bg-ink data-[state=on]:text-paper'
              >
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <p className='type-data text-ink-soft' aria-live='polite'>
            {shown.length} of {DESTINATIONS.length}
          </p>
        </div>

        <ul className='mt-12 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3'>
          {shown.map((destination) => (
            <li key={destination.slug}>
              <DestinationCard destination={destination} showTagline />
            </li>
          ))}
        </ul>

        <div className='mt-24 flex flex-col items-start gap-6 border-t border-ink pt-8 md:flex-row md:items-baseline md:justify-between'>
          <p className='max-w-2xl type-display-s'>Somewhere else in mind? We plan journeys to 89 countries.</p>
          <ArrowLink to='/enquire'>Tell us where</ArrowLink>
        </div>
      </section>
    </>
  );
};
