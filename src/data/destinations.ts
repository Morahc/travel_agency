export type DestinationKind = 'city' | 'coast' | 'wild';

export type Destination = {
  slug: string;
  name: string;
  country: string;
  kind: DestinationKind;
  timeZone: string;
  coordinates: string;
  tagline: string;
  intro: string;
  bestMonths: string;
  gettingThere: string;
  entry: string;
  itinerary: { title: string; detail: string }[];
  stays: string[];
  media: { poster: string; video: string; alt: string };
};

export const DESTINATION_KINDS: { value: DestinationKind; label: string }[] = [
  { value: 'city', label: 'Cities' },
  { value: 'coast', label: 'Coast & islands' },
  { value: 'wild', label: 'Wild places' },
];

const SCHENGEN_ENTRY =
  'Part of the Schengen area. We check the entry rules for every passport in your party and file any visa or travel authorisation you need.';

const media = (slug: string, alt: string) => ({
  poster: `/media/destinations/${slug}.jpg`,
  video: `/media/destinations/${slug}.mp4`,
  alt,
});

export const DESTINATIONS: Destination[] = [
  {
    slug: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    kind: 'city',
    timeZone: 'Asia/Tokyo',
    coordinates: '35.01° N, 135.77° E',
    tagline: 'Temple bells, moss gardens and dinner at a twelve-seat counter.',
    intro:
      'Kyoto rewards slow travellers. We plan around the quiet hours: Fushimi Inari before sunrise, a private tea ceremony in a sub-temple, Arashiyama after the day-trippers have gone. Evenings are kept for kaiseki and the lanes of Gion.',
    bestMonths: 'Late March to April, and November',
    gettingThere: 'About 15 hours to Osaka with one stop, then 75 minutes by private car',
    entry:
      'Many passports, British included, enter Japan visa-free for short stays. If yours needs a visa, we prepare the application with the embassy.',
    itinerary: [
      { title: 'Arrival', detail: 'Private car from Osaka to a ryokan in Higashiyama, with dinner served in your room.' },
      { title: 'First light', detail: 'Fushimi Inari before the crowds, then a tea ceremony in a Daitoku-ji sub-temple.' },
      { title: 'Arashiyama', detail: 'The bamboo groves early, lunch on the Hozu river, an evening walk through Gion.' },
      { title: 'Nara', detail: 'A day trip to the deer park and Todai-ji, back in time for kaiseki.' },
      { title: 'Onward', detail: 'Nishiki Market with a food writer, then the shinkansen to Tokyo.' },
    ],
    stays: [
      'A ryokan with a private cedar bath in Higashiyama',
      'A quiet hotel on the Kamo river',
      'A restored machiya townhouse, yours alone',
    ],
    media: media('kyoto', 'A five-storey pagoda above the rooftops of Kyoto, with mountains behind'),
  },
  {
    slug: 'milos',
    name: 'Milos',
    country: 'Greece',
    kind: 'coast',
    timeZone: 'Europe/Athens',
    coordinates: '36.73° N, 24.44° E',
    tagline: 'Volcanic coves, fishing villages and water clear enough to read through.',
    intro:
      'Milos is the Cyclades without the crowds. Volcanoes shaped its coastline, from the white pumice of Sarakiniko to the painted boathouses of Klima. The best of it can only be reached by water, so a private boat is usually at the centre of the trip.',
    bestMonths: 'June and September',
    gettingThere: 'About 4 hours to Athens, then a 40-minute flight',
    entry: SCHENGEN_ENTRY,
    itinerary: [
      { title: 'Arrival', detail: 'A short flight from Athens and a cliffside suite above Klima.' },
      { title: 'Kleftiko', detail: 'A day on a private caïque to the sea caves, with lunch cooked on board.' },
      { title: 'Sarakiniko', detail: 'An early swim among the white rocks, Plaka in the afternoon, sunset from the Kastro.' },
      { title: 'Kimolos', detail: 'A quieter neighbouring island, a short boat ride from Pollonia.' },
      { title: 'Onward', detail: 'A slow breakfast, then the flight or ferry back to Athens.' },
    ],
    stays: [
      'A cliffside suite with its own plunge pool',
      'A converted boathouse at the water’s edge',
      'A whitewashed villa above Pollonia',
    ],
    media: media('milos', 'Aerial view of a white fishing village and turquoise coves on Milos'),
  },
  {
    slug: 'paris',
    name: 'Paris',
    country: 'France',
    kind: 'city',
    timeZone: 'Europe/Paris',
    coordinates: '48.86° N, 2.35° E',
    tagline: 'Early access, late dinners and the city’s private side.',
    intro:
      'We know Paris the way regulars do: which galleries open early for small groups, which bistros keep a table back, which ateliers will let you watch the work. Trips here are often short, so we plan them tightly.',
    bestMonths: 'April to June, and September to October',
    gettingThere: '2 hours 16 minutes from London St Pancras by Eurostar',
    entry: SCHENGEN_ENTRY,
    itinerary: [
      { title: 'Arrival', detail: 'Eurostar in Business Premier, a Left Bank hotel, dinner in Saint-Germain.' },
      { title: 'The Louvre', detail: 'The galleries with a curator before opening, then an afternoon in the Marais.' },
      { title: 'Ateliers', detail: 'A couture workshop visit, the Musée d’Orsay, dinner on the river.' },
      { title: 'Home', detail: 'Breakfast at the Marché des Enfants Rouges and the train back.' },
    ],
    stays: [
      'A palace hotel on the Right Bank',
      'A townhouse hotel in Saint-Germain',
      'An apartment on the Île Saint-Louis',
    ],
    media: media('paris', 'The Eiffel Tower over the Paris skyline at dusk'),
  },
  {
    slug: 'masai-mara',
    name: 'Masai Mara',
    country: 'Kenya',
    kind: 'wild',
    timeZone: 'Africa/Nairobi',
    coordinates: '1.49° S, 35.14° E',
    tagline: 'The great migration, seen from a camp of twelve tents.',
    intro:
      'We plan safaris around the herds. From July to October the wildebeest cross into the Mara, and we place you in small camps on private conservancies, where game drives are uncrowded and you can walk with Maasai guides.',
    bestMonths: 'July to October',
    gettingThere: 'About 8½ hours direct to Nairobi, then 45 minutes by light aircraft',
    entry:
      'Most visitors to Kenya need an electronic travel authorisation (eTA). We file it before you fly, along with any health paperwork.',
    itinerary: [
      { title: 'Nairobi', detail: 'An overnight flight, then a day at rest in a garden hotel in Karen.' },
      { title: 'Into the Mara', detail: 'A light aircraft to the conservancy and an afternoon game drive.' },
      { title: 'The river', detail: 'Out at dawn to wait for the crossings on the Mara river.' },
      { title: 'On foot', detail: 'A walking safari with Maasai guides and dinner under the stars.' },
      { title: 'Balloon', detail: 'A hot-air balloon at sunrise and a slow afternoon at camp.' },
      { title: 'Home', detail: 'A flight back to Nairobi to connect home.' },
    ],
    stays: [
      'A twelve-tent camp on a private conservancy',
      'A riverside lodge above the crossings',
      'A garden hotel in Nairobi’s Karen suburb',
    ],
    media: media('kenya', 'Wildebeest grazing in tall golden grass on the Masai Mara'),
  },
  {
    slug: 'rome',
    name: 'Rome',
    country: 'Italy',
    kind: 'city',
    timeZone: 'Europe/Rome',
    coordinates: '41.90° N, 12.50° E',
    tagline: 'Two thousand years, seen before the crowds arrive.',
    intro:
      'Rome is easiest early and late. We book the Vatican Museums before public opening, the Colosseum’s underground with an archaeologist, and dinners where Romans go rather than where the tours stop.',
    bestMonths: 'April to May, and October',
    gettingThere: 'About 2 hours 30 minutes direct',
    entry: SCHENGEN_ENTRY,
    itinerary: [
      { title: 'Arrival', detail: 'A hotel near the Spanish Steps and an evening passeggiata.' },
      { title: 'The Vatican', detail: 'The museums and the Sistine Chapel before the doors open to the public.' },
      { title: 'Ancient Rome', detail: 'The Colosseum’s underground and the Forum with an archaeologist, then Trastevere.' },
      { title: 'Onward', detail: 'A morning at the Borghese Gallery, then a drive to Tuscany or the flight home.' },
    ],
    stays: [
      'A palazzo hotel by the Spanish Steps',
      'A rooftop suite overlooking the Pantheon',
      'A villa on the Appian Way',
    ],
    media: media('rome', 'Close view of the Colosseum’s arches in late sunlight'),
  },
  {
    slug: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    kind: 'coast',
    timeZone: 'Asia/Makassar',
    coordinates: '8.34° S, 115.09° E',
    tagline: 'Jungle valleys, sea cliffs and ceremonies most visitors never see.',
    intro:
      'We divide Bali between the green interior around Ubud and the cliffs of the south coast. Our guides can take you to temple ceremonies as guests rather than spectators, and a private boat puts the outer islands within a morning.',
    bestMonths: 'May to September',
    gettingThere: 'About 17 hours with one stop',
    entry:
      'Most visitors need an e-Visa on Arrival. We file it online before you fly, along with Bali’s tourist levy.',
    itinerary: [
      { title: 'Arrival', detail: 'From Denpasar to a valley villa outside Ubud.' },
      { title: 'Rice terraces', detail: 'Sunrise at Tegallalang, then a cooking class in a family compound.' },
      { title: 'Ceremony', detail: 'A temple ceremony with a local priest as your guide, dress provided.' },
      { title: 'The cliffs', detail: 'South to Uluwatu, with sunset at the clifftop temple.' },
      { title: 'Nusa Penida', detail: 'A private boat to the island for the day.' },
      { title: 'Home', detail: 'A spa morning and an evening flight.' },
    ],
    stays: [
      'A pool villa in the jungle above the Ayung river',
      'A clifftop suite at Uluwatu',
      'A staffed private estate, for families',
    ],
    media: media('bali', 'Aerial view of turquoise waves breaking against green sea cliffs in Bali'),
  },
  {
    slug: 'new-york',
    name: 'New York',
    country: 'United States',
    kind: 'city',
    timeZone: 'America/New_York',
    coordinates: '40.71° N, 74.01° W',
    tagline: 'The city at full speed, with someone else handling the logistics.',
    intro:
      'New York trips are about access and timing: the right table, the right seats, a car waiting when the show lets out. We plan the busy parts so the rest of the trip can be spontaneous.',
    bestMonths: 'May to June, and September to December',
    gettingThere: 'About 8 hours direct',
    entry:
      'Visa Waiver travellers need an ESTA; everyone else needs a visitor visa. We prepare either, and brief you before any interview.',
    itinerary: [
      { title: 'Arrival', detail: 'A car from JFK to a suite overlooking Central Park.' },
      { title: 'Uptown', detail: 'The Met with a curator, then Broadway and a late dinner.' },
      { title: 'Downtown', detail: 'The West Village and the High Line on foot, dinner in TriBeCa.' },
      { title: 'From above', detail: 'A helicopter over Manhattan, MoMA in the afternoon, jazz at night.' },
      { title: 'Home', detail: 'Brunch in Brooklyn and an evening flight.' },
    ],
    stays: ['A suite above Central Park', 'A loft hotel in TriBeCa', 'A townhouse in the West Village'],
    media: media('new-york', 'Aerial view of the Manhattan skyline at dusk'),
  },
  {
    slug: 'iceland',
    name: 'Iceland',
    country: 'Iceland',
    kind: 'wild',
    timeZone: 'Atlantic/Reykjavik',
    coordinates: '64.05° N, 16.18° W',
    tagline: 'Glacier lagoons, black beaches and the northern lights.',
    intro:
      'Iceland is about light and weather, so we keep plans flexible. Winter brings the northern lights and ice caves under Vatnajökull; summer brings the midnight sun. Either way, a private driver-guide adjusts each day to the conditions.',
    bestMonths: 'February to March for the aurora, June to August for the midnight sun',
    gettingThere: 'About 3 hours direct',
    entry: SCHENGEN_ENTRY,
    itinerary: [
      { title: 'Arrival', detail: 'From Keflavík to Reykjavík, by way of a geothermal lagoon.' },
      { title: 'Golden Circle', detail: 'Geysers and waterfalls with a driver-guide, then a snowmobile on Langjökull.' },
      { title: 'South coast', detail: 'Seljalandsfoss, Skógafoss and the black sand at Reynisfjara.' },
      { title: 'The ice', detail: 'An ice cave under Vatnajökull and Jökulsárlón lagoon at dusk.' },
      { title: 'Home', detail: 'A helicopter back to Reykjavík for the flight home.' },
    ],
    stays: [
      'A glass-roofed lodge for watching the aurora',
      'A design hotel in Reykjavík',
      'A remote farmhouse on the south coast',
    ],
    media: media('iceland', 'Icebergs drifting in a glacier lagoon below snow-covered mountains in Iceland'),
  },
];

export const FEATURED_SLUGS = ['kyoto', 'milos', 'paris', 'masai-mara'];

export function getDestination(slug: string | undefined) {
  return DESTINATIONS.find((destination) => destination.slug === slug);
}
