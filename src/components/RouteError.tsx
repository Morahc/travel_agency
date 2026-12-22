import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Button } from '@/components/ui/button';
import { ArrowLink } from './ArrowLink';
import { SectionLabel } from './SectionLabel';

type ErrorMessageProps = { label: string; title: string; message: string };

const ErrorMessage = ({ label, title, message }: ErrorMessageProps) => (
  <section className='page-gutter py-24 lg:py-40'>
    <title>{`${title} · Odyssey Outings`}</title>
    <SectionLabel>{label}</SectionLabel>
    <h1 className='mt-6 max-w-3xl type-display-l'>{title}</h1>
    <p className='mt-6 max-w-xl type-lede text-ink-soft'>{message}</p>
    <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-4'>
      <Button asChild size='lg'>
        <Link to='/'>Back to home</Link>
      </Button>
      <ArrowLink to='/destinations'>See the destinations</ArrowLink>
    </div>
  </section>
);

export const NotFound = () => (
  <ErrorMessage
    label='Error 404'
    title='This page isn’t on the map.'
    message='The address may be mistyped, or the page may have moved. Everything we offer is a click away from the home page.'
  />
);

export const RouteError = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound />;
  }

  return (
    <ErrorMessage
      label='Something went wrong'
      title='This page didn’t load.'
      message='Refresh the page to try again. If it keeps happening, call the studio and we’ll help directly.'
    />
  );
};
