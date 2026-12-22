import { useState } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { useSearchParams } from 'react-router';
import { ArrowLink } from '@/components/ArrowLink';
import { Seal } from '@/components/Seal';
import { SectionLabel } from '@/components/SectionLabel';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DESTINATIONS, getDestination } from '@/data/destinations';
import { STUDIO } from '@/data/studio';

type EnquiryValues = {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelWindow: string;
  travellers: string;
  callDate: string;
  notes: string;
};

const NOT_SURE = 'not-sure';
const TRAVELLER_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', 'More than 8'];

const NEXT_STEPS = [
  'A travel designer calls you on the day you choose.',
  'Within five working days, you receive a written first draft of your journey.',
  'Nothing is booked until you approve it.',
];

function toDateInputValue(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function formatCallDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(
    new Date(`${value}T12:00:00`),
  );
}

export const Enquire = () => {
  const [searchParams] = useSearchParams();
  const [sent, setSent] = useState<EnquiryValues | null>(null);
  const today = toDateInputValue(new Date());

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    defaultValues: {
      destination: getDestination(searchParams.get('destination') ?? undefined)?.slug ?? '',
      travellers: '2',
    },
  });

  const onSubmit: SubmitHandler<EnquiryValues> = (values) => {
    // TODO: send the enquiry to a backend or CRM; nothing is stored or emailed yet.
    setSent(values);
    window.scrollTo({ top: 0 });
  };

  const startAgain = () => {
    reset();
    setSent(null);
  };

  return (
    <>
      <title>Begin a journey · Odyssey Outings</title>
      <div className='page-gutter grid gap-16 pt-14 pb-28 lg:grid-cols-12 lg:pt-24 lg:pb-36'>
        <div className='lg:col-span-5'>
          <SectionLabel className='motion-safe:animate-rise'>Enquire</SectionLabel>
          <h1 className='mt-6 type-display-l motion-safe:animate-rise [animation-delay:80ms]'>
            Begin <em>a journey.</em>
          </h1>
          <p className='mt-7 max-w-md type-lede text-ink-soft motion-safe:animate-rise [animation-delay:160ms]'>
            Tell us a little about the trip you have in mind. A travel designer will reply within one working
            day, and the first conversation is free.
          </p>

          <h2 className='mt-14 text-sm font-medium'>What happens next</h2>
          <ol className='mt-4 max-w-md'>
            {NEXT_STEPS.map((step, index) => (
              <li key={step} className='grid grid-cols-[2.5rem_1fr] border-t border-hairline py-4 last:border-b'>
                <span className='type-data pt-1 text-stamp'>{String(index + 1).padStart(2, '0')}</span>
                <span className='text-ink-soft'>{step}</span>
              </li>
            ))}
          </ol>

          <p className='mt-10 text-ink-soft'>
            Prefer to talk now? Call{' '}
            <a href={STUDIO.phoneHref} className='text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink'>
              {STUDIO.phone}
            </a>
            .
          </p>
        </div>

        <div className='lg:col-span-6 lg:col-start-7'>
          {sent ? (
            <div role='status' className='relative overflow-hidden rounded-lg border border-hairline bg-paper-raised p-8 sm:p-12'>
              <Seal className='size-28 text-stamp' />
              <h2 className='mt-8 type-display-m'>Enquiry sent</h2>
              <p className='mt-4 type-lede text-ink-soft'>
                Thank you, {sent.name.trim().split(/\s+/)[0]}. A travel designer will call you on{' '}
                {formatCallDate(sent.callDate)}
                {sent.destination && sent.destination !== NOT_SURE
                  ? ` to talk about ${getDestination(sent.destination)?.name}.`
                  : '.'}
              </p>
              <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-4'>
                <Button onClick={startAgain} variant='outline'>
                  Send another enquiry
                </Button>
                <ArrowLink to='/destinations'>Keep exploring</ArrowLink>
              </div>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              aria-label='Enquiry'
              className='rounded-lg border border-hairline bg-paper-raised p-6 sm:p-10'
            >
              <FieldGroup className='gap-6'>
                <Field data-invalid={!!errors.name}>
                  <FieldLabel htmlFor='name'>Full name</FieldLabel>
                  <Input
                    id='name'
                    autoComplete='name'
                    aria-invalid={!!errors.name}
                    className='bg-paper-raised'
                    {...register('name', { required: 'Enter your name' })}
                  />
                  <FieldError errors={[errors.name]} />
                </Field>

                <div className='grid gap-6 sm:grid-cols-2'>
                  <Field data-invalid={!!errors.email}>
                    <FieldLabel htmlFor='email'>Email</FieldLabel>
                    <Input
                      id='email'
                      type='email'
                      autoComplete='email'
                      aria-invalid={!!errors.email}
                      className='bg-paper-raised'
                      {...register('email', {
                        required: 'Enter your email address',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter an email address like name@example.com' },
                      })}
                    />
                    <FieldError errors={[errors.email]} />
                  </Field>
                  <Field data-invalid={!!errors.phone}>
                    <FieldLabel htmlFor='phone'>Phone</FieldLabel>
                    <Input
                      id='phone'
                      type='tel'
                      autoComplete='tel'
                      aria-invalid={!!errors.phone}
                      className='bg-paper-raised'
                      {...register('phone', { required: 'Enter a phone number we can call' })}
                    />
                    <FieldError errors={[errors.phone]} />
                  </Field>
                </div>

                <div className='grid gap-6 sm:grid-cols-[1fr_9rem]'>
                  <Field>
                    <FieldLabel htmlFor='destination'>Where would you like to go?</FieldLabel>
                    <Controller
                      control={control}
                      name='destination'
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange} name={field.name}>
                          <SelectTrigger id='destination' ref={field.ref} className='w-full bg-paper-raised'>
                            <SelectValue placeholder='Choose a destination' />
                          </SelectTrigger>
                          <SelectContent>
                            {DESTINATIONS.map(({ slug, name, country }) => (
                              <SelectItem key={slug} value={slug}>
                                {name === country ? name : `${name}, ${country}`}
                              </SelectItem>
                            ))}
                            <SelectItem value={NOT_SURE}>Somewhere else, or not sure yet</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor='travellers'>Travellers</FieldLabel>
                    <Controller
                      control={control}
                      name='travellers'
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange} name={field.name}>
                          <SelectTrigger id='travellers' ref={field.ref} className='w-full bg-paper-raised'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {TRAVELLER_OPTIONS.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>
                </div>

                <div className='grid gap-6 sm:grid-cols-2'>
                  <Field>
                    <FieldLabel htmlFor='travelWindow'>When would you like to travel?</FieldLabel>
                    <Input
                      id='travelWindow'
                      placeholder='For example, late April for ten nights'
                      className='bg-paper-raised'
                      {...register('travelWindow')}
                    />
                  </Field>
                  <Field data-invalid={!!errors.callDate}>
                    <FieldLabel htmlFor='callDate'>Best day for a call</FieldLabel>
                    <Input
                      id='callDate'
                      type='date'
                      min={today}
                      aria-invalid={!!errors.callDate}
                      className='bg-paper-raised'
                      {...register('callDate', {
                        required: 'Choose a day for your call',
                        validate: (value) => value >= today || 'Choose today or a later date',
                      })}
                    />
                    <FieldError errors={[errors.callDate]} />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor='notes'>Anything else we should know?</FieldLabel>
                  <Textarea
                    id='notes'
                    rows={4}
                    placeholder='An occasion, a hotel you loved, a pace you prefer'
                    className='min-h-28 bg-paper-raised'
                    {...register('notes')}
                  />
                </Field>

                <div className='flex flex-col gap-5 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between'>
                  <p className='max-w-xs text-sm text-ink-soft'>
                    We use your details only to plan your trip and never share them with third parties.
                  </p>
                  <Button type='submit' size='lg' disabled={isSubmitting}>
                    Send enquiry
                  </Button>
                </div>
              </FieldGroup>
            </form>
          )}
        </div>
      </div>
    </>
  );
};
