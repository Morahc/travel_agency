import { Link } from 'react-router';
import { PageIntro } from '@/components/PageIntro';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { STUDIO } from '@/data/studio';

const FAQ_GROUPS = [
  {
    title: 'Planning',
    items: [
      {
        question: 'What do you arrange?',
        answer:
          'Everything from the first idea to the flight home: routes, hotels and villas, flights, private guides and drivers, restaurant bookings, and the visa and entry paperwork. If you’ve planned most of a trip yourself, you can book a one-hour consultation instead.',
      },
      {
        question: 'Can every trip be tailored?',
        answer:
          'Every trip is. We don’t sell packages; the itineraries on our destination pages are first drafts to start a conversation, and each journey is written for the people taking it.',
      },
      {
        question: 'How far ahead should I get in touch?',
        answer:
          'Three to six months is comfortable for most trips. Allow nine to twelve for safaris in migration season, Japan in cherry-blossom season, or anything over school holidays. We can often move faster: tell us your dates and we’ll be honest about what’s possible.',
      },
      {
        question: 'Can I change my plans once they’re booked?',
        answer:
          'Yes. Your travel designer stays with your trip until you’re home, so any change before or during the journey goes through the person who planned it.',
      },
    ],
  },
  {
    title: 'Visas and documents',
    items: [
      {
        question: 'Can you help with visa applications?',
        answer:
          'Yes; it’s how we started. We check the entry rules for every passport in your party, prepare and file the applications, book any embassy appointments and track them until they’re approved. The final decision always rests with the issuing country, but 99% of the applications we file are approved first time.',
      },
      {
        question: 'Which documents will I need?',
        answer:
          'That depends on your passport and your route. Once we know both, we send a checklist of what we need from you and by when.',
      },
    ],
  },
  {
    title: 'Booking and payment',
    items: [
      {
        question: 'How do I book?',
        answer:
          'Send us an enquiry or call the studio. A travel designer will arrange a first conversation and then send a written proposal. Nothing is booked until you approve it.',
      },
      {
        question: 'How do you charge?',
        answer:
          'The first conversation is free. If you go ahead, we charge a planning fee that’s credited against your booking. Every proposal shows the full cost before you commit.',
      },
      {
        question: 'Which payment methods do you accept?',
        answer:
          'Bank transfer and all major credit and debit cards. The payment schedule for your trip is set out in your proposal.',
      },
    ],
  },
  {
    title: 'While you’re away',
    items: [
      {
        question: 'How do I reach you while I’m travelling?',
        answer:
          'Your travel book includes a direct number for the whole trip, answered at any hour by someone who knows your itinerary.',
      },
    ],
  },
];

export const Faqs = () => {
  return (
    <>
      <title>FAQs · Odyssey Outings</title>
      <PageIntro
        label='FAQs'
        title={
          <>
            Questions we’re <em>often asked</em>
          </>
        }
      />

      <div className='page-gutter grid gap-16 pb-28 lg:grid-cols-12 lg:pb-36'>
        <div className='space-y-16 lg:col-span-8'>
          {FAQ_GROUPS.map(({ title, items }, index) => (
            <section key={title} aria-labelledby={`faq-group-${index}`}>
              <h2 id={`faq-group-${index}`} className='type-label text-ink-soft'>
                {title}
              </h2>
              <Accordion type='multiple' className='mt-4 border-t border-ink'>
                {items.map(({ question, answer }) => (
                  <AccordionItem key={question} value={question} className='border-b border-hairline'>
                    <AccordionTrigger className='items-center gap-6 rounded-none py-5 hover:no-underline hover:text-stamp **:data-[slot=accordion-trigger-icon]:size-5'>
                      <span className='type-display-s'>{question}</span>
                    </AccordionTrigger>
                    <AccordionContent className='max-w-2xl pb-6 text-base text-ink-soft'>{answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>

        <aside aria-labelledby='still-title' className='lg:col-span-4'>
          <div className='rounded-lg bg-ink p-8 text-paper lg:sticky lg:top-28'>
            <h2 id='still-title' className='type-display-m'>
              Still have <em>a question?</em>
            </h2>
            <p className='mt-4 text-paper/75'>Call the studio or send us a note. Lines are open {STUDIO.hours}.</p>
            <a href={STUDIO.phoneHref} className='mt-6 block font-display text-[1.75rem] [font-stretch:85%] hover:text-stamp-soft'>
              {STUDIO.phone}
            </a>
            <Button asChild variant='paper' className='mt-8 w-full'>
              <Link to='/enquire'>Send an enquiry</Link>
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
};
