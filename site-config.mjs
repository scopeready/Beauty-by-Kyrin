// Single source of truth for every business fact on this website.
// Nothing that is not verified belongs in here: an empty string renders as
// "omitted", never as a placeholder. See docs/LAUNCH-INPUTS-NEEDED.md.

const env = key => (process.env[key] || '').trim();

export const site = {
  // --- Identity -----------------------------------------------------------
  name: 'Beauty by Kyrin',
  person: 'Kyrin Weidauer',
  jobTitle: 'Hair stylist',

  // --- Contact (confirmed by the owner — do not change) --------------------
  phone: '702-533-8176',
  telephone: '+17025338176',
  email: 'kyrinweidauer@gmail.com',
  // Confirmed the owner accepts SMS at the number above.
  textOk: true,

  // --- Location (confirmed by the owner, December 2026) --------------------
  // Kyrin moved from Venus Salon (8665 W Flamingo Rd, Suite 128) to her own
  // suite. `salonName` stays empty unless she confirms she works inside a named
  // salon at the new address — the site must not name a business it has not
  // been told about. Anything that says "Venus" is now wrong.
  location: 'Beauty by Kyrin',
  salonName: '',
  address: '4005 S El Capitan Way, Suite 4',
  streetAddress: '4005 S El Capitan Way',
  suite: 'Suite 4',
  locality: 'Las Vegas',
  region: 'NV',
  postalCode: '89147',
  // Only the street is certain. Add the nearest cross street once Kyrin
  // confirms it (and update the copy that says "on El Capitan Way").
  crossStreets: 'on El Capitan Way in the southwest valley',
  // TODO(launch): read the exact pin from the Google Business Profile and set
  // these. Left empty on purpose — `geo` is omitted from JSON-LD until then,
  // because an invented coordinate is worse than an absent one.
  latitude: '',
  longitude: '',
  maps: 'https://www.google.com/maps/search/?api=1&query=4005+S+El+Capitan+Way+Suite+4+Las+Vegas+NV+89147',

  // Areas genuinely reachable from the El Capitan Way suite. Used by the service
  // area page and by `areaServed`. Not a licence to build a page per suburb.
  areasServed: [
    'Las Vegas',
    'Spring Valley',
    'Summerlin',
    'Enterprise',
    'Paradise',
    'Henderson',
    'North Las Vegas',
  ],

  // --- Hours ----------------------------------------------------------------
  // The old hours were Venus Salon's general hours and left with the move.
  // Empty until Kyrin confirms her own: openingHoursSpecification is omitted
  // from the schema and the copy says "by appointment". Fill both together.
  hours: [],
  hoursNote: '',
  availability: 'By appointment. Contact Kyrin for availability.',
  // Confirmed by the owner: Kyrin is accepting new clients.
  acceptingNewClients: true,

  // --- Unverified: every one of these renders as "omitted" while empty ------
  // Filling any of them in is the whole of that feature's launch work.
  // A5 — confirmed: no booking platform. Guests request through the form,
  // a call or text, or an Instagram DM. CTAs stay "Request an Appointment".
  bookingUrl: env('NEXT_PUBLIC_BOOKING_URL'),
  depositRequired: '',                              // A5
  // A6 — confirmed by the owner: @BeautyByKyrin on both.
  instagram: 'https://www.instagram.com/beautybykyrin/',
  instagramHandle: '@BeautyByKyrin',
  tiktok: 'https://www.tiktok.com/@beautybykyrin',
  tiktokHandle: '@BeautyByKyrin',
  facebook: '',                                     // A6
  yelp: '',                                         // A6
  googleBusinessProfileUrl: '',                     // A9
  googleReviewUrl: env('NEXT_PUBLIC_GBP_REVIEW_URL'), // A9 — blank: review button hidden
  // A2 — still being collected from Kyrin. Blank: the licence line and the hasCredential schema are both omitted.
  // Never invent a licence number.
  license: { number: '', type: '', display: false },
  // A7 — blank: About is written from what is confirmed.
  yearsExperience: '',
  school: '',
  certifications: [],
  productLines: [],
  languages: [],
  // A few sentences in Kyrin's own words about why she does this. Blank: the
  // quote block on /about is omitted. Never written on her behalf.
  ownWords: '',

  // --- Build / deployment --------------------------------------------------
  origin: (env('SITE_URL') || 'https://www.beautybykyrin.com').replace(/\/$/, ''),
  indexable: env('INDEX_SITE') === 'true',
  analyticsId: env('NEXT_PUBLIC_GA_ID'),
  googleSiteVerification: env('GOOGLE_SITE_VERIFICATION'),
  bingSiteVerification: env('BING_SITE_VERIFICATION'),

  // The form posts to our own function, which then talks to Web3Forms with a
  // server-side key. The key is deliberately NOT here: see api/_lib/config.mjs.
  formEndpoint: '/api/book',

  portrait: {
    src: '/assets/kyrin-portrait-v3.webp',
    alt: 'Kyrin Weidauer, hair stylist at Beauty by Kyrin in Las Vegas',
    width: 1200,
    height: 1549,
  },
};

/** Real, attributable reviews only. Empty means the reviews section and
 *  AggregateRating are both omitted site-wide. Fabricating one of these
 *  violates FTC rules and can get a Google Business Profile suspended. */
export const testimonials = [
  // Supplied by Kyrin with permission to publish (A7). First names only.
  {name:'Jennifer',quote:'I get SO MANY compliments after Kyrin does my hair!! I have tried many stylists in the area but drive from Henderson to Summerlin to have her do it. She is magical!'},
  {name:'Ashley',quote:'I love this salon! Kyrin is a wonderful stylist and everyone is so friendly! The decor is so fabulous! 10/10 recommend✨'},
  {name:'Laurie',quote:'Kyrin has been doing my hair for almost 1 year now, she does a wonderful job!'},
];

/** Policies Kyrin has actually agreed to. An entry only appears on /policies
 *  once it is confirmed; nothing here is invented on her behalf. */
export const policies = {
  cancellation: '',
  late: '',
  redo: '',
  payment: '',
  extensionsConsult: '',
  kids: '',
};

export const generalFaqs = [
  {q:'Where is Beauty by Kyrin?', a:'Beauty by Kyrin is at 4005 S El Capitan Way, Suite 4, Las Vegas, NV 89147, in the southwest valley. Kyrin works there by appointment only. The Visit page has a directions link.'},
  {q:'How do I request an appointment?', a:'Use the request form on this website, call or text 702-533-8176, or send a DM on Instagram to @BeautyByKyrin. Include the service you have in mind, what your hair is like now and the days that suit you. Your appointment is confirmed only when Kyrin replies and you agree on a date and time.'},
  {q:'What if I do not know which service to choose?', a:'Choose “Help me choose” on the request form and describe the change you want in your own words. You do not need terms like balayage, foils or toner. Say what your hair is like now and how you style it, and Kyrin will suggest a service.'},
  {q:'How much will my appointment cost?', a:'Kyrin gives you a quote once she knows your hair; there is no published price list. The price depends on your starting color, hair history, length and density, the result you want and whether extension hair is needed. Ask what the upkeep will cost as well as the first appointment.'},
  {q:'What should I bring to a consultation?', a:'Bring two or three reference photos and be ready to say what you like in each. Also bring your hair history: salon color, box color, lightening, keratin or perms, and any extensions. That history decides what is achievable and how long it will take.'},
  {q:'Can a big color change happen in one appointment?', a:'Sometimes, but often not. A big lightening change may need more than one visit to keep your hair in good condition. Your starting color, past chemical services and the condition of your hair decide what is realistic.'},
  {q:'How long does a color appointment take?', a:'Plan for two to four hours for most color work, and longer for big lightening changes or extensions. A root touch-up is at the shorter end; full balayage with a toner (a color step that adjusts the shade) and a cut is at the longer end. Kyrin tells you how long to allow when she confirms your appointment.'},
  {q:'Are appointments available on weekends?', a:'Ask Kyrin. Her schedule is arranged directly with each guest, so list the days that work for you, weekends included, in your request.'},
  {q:'How do I change or cancel an appointment?', a:'Call or text Kyrin at 702-533-8176 as soon as your plans change, so the time can go to someone else. Rescheduling and cancellation terms are agreed with Kyrin when your appointment is set.'},
  {q:'Do you take walk-ins?', a:'No. Beauty by Kyrin is appointment-only, so there is time for a consultation before any color or cutting starts. Send a request through this website or text 702-533-8176, and Kyrin will reply about a time.'},
  {q:'Is Kyrin accepting new clients?', a:'Yes. Kyrin is accepting new clients for balayage, color and highlights, cuts and styling, extensions and treatments. Start with the request form, a call or text to 702-533-8176, or an Instagram DM to @BeautyByKyrin.'},
];

export const portfolio = [
  {id:'burgundy-color',title:'Burgundy, worn long.',label:'Burgundy color',category:'color',src:'/assets/color-burgundy.webp',width:1200,height:1600,alt:'Back view of long burgundy hair color styled in waves',service:'color-and-highlights',featured:true,note:'Deep burgundy on long hair, shown from the back. Use it to show how dark and how red you want to go.'},
  {id:'blonde-highlights-dimension',title:'Blonde with darker pieces between.',label:'Blonde highlights',category:'highlights',src:'/assets/highlights-blonde-dimension.webp',width:1200,height:1600,alt:'Rear view of shoulder-length blonde highlights with darker dimension',service:'color-and-highlights',featured:true,note:'Blonde highlights from the back, with darker hair left between them. Use it to show where you want brightness and how much depth to keep.'},
  {id:'blonde-extensions',title:'Long blonde extensions.',label:'Blonde extensions',category:'extensions',src:'/assets/extensions-blonde.webp',width:1200,height:1916,alt:'Long blonde hair extensions styled in loose waves',service:'hair-extensions',featured:true,note:'Extensions for length, styled in loose waves. Bring it to talk about length, fullness and the upkeep extensions need.'},
  {id:'brunette-bob-color',title:'Brunette on a layered bob.',label:'Brunette color',category:'color',src:'/assets/color-brunette-bob.webp',width:1200,height:1600,alt:'Brunette color on a softly layered bob with face-framing pieces',service:'color-and-highlights',note:'Brunette color on a shorter cut with face-framing pieces. Point out the depth you like.'},
  {id:'brunette-waves-color',title:'Brunette with lighter dimension.',label:'Brunette color',category:'color',src:'/assets/color-brunette-waves.webp',width:1179,height:1484,alt:'Side view of brunette hair color with lighter dimension and waves',service:'color-and-highlights',note:'Brunette color with some lighter pieces, styled in waves. Use it as a shade reference and tell Kyrin how you usually style your hair.'},
  {id:'blonde-extensions-highlights',title:'Extensions and highlights together.',label:'Extensions & highlights',category:'highlights extensions',src:'/assets/extensions-highlights-blonde.webp',width:1142,height:1370,alt:'Long blonde extensions and highlights shown from the back in soft waves',service:'hair-extensions',note:'Length and highlights done as one plan. If you want both, mention both in your request so they can be planned together.'},
  {id:'blonde-highlights-waves',title:'Brightness around the face.',label:'Blonde highlights',category:'highlights',src:'/assets/highlights-blonde-waves.webp',width:1200,height:1600,alt:'Smiling client with blonde highlights and face-framing waves',service:'color-and-highlights',note:'Blonde highlights seen from the front. Bring this photo if you want lighter pieces around your face.'},
  {id:'dimensional-blonde',title:'Blonde with a deeper root.',label:'Dimensional blonde',category:'color',src:'/assets/photo-02.webp',alt:'Long blonde hair with darker roots and softly blended highlights from Kyrin’s portfolio',width:900,height:1255,service:'balayage',note:'Soft blonde with a darker root. Bring this photo if you want brightness that still has depth.'},
  {id:'brunette-dimension',title:'Warm brunette, lighter at the face.',label:'Brunette dimension',category:'color',src:'/assets/photo-04.webp',alt:'Long brunette hair with warm face-framing highlights from Kyrin’s portfolio',width:900,height:1200,service:'color-and-highlights',note:'Warm lighter pieces around the face on a brunette base. Tell Kyrin how much contrast you want.'},
  {id:'brunette-balayage-waves',title:'Caramel balayage on brunette.',label:'Brunette balayage',category:'color highlights',src:'/assets/brunette-balayage-waves.webp',width:1200,height:1600,alt:'Side profile of long brunette hair with soft caramel balayage and loose waves, photographed in Kyrin’s salon',service:'balayage',note:'Caramel balayage with a soft, grown-out root. Bring this photo if you want brightness that blends as it grows.'},
  {id:'soft-layers',title:'Layered, shoulder length.',label:'Cut & color',category:'cuts',src:'/assets/photo-03.webp',alt:'Shoulder-length layered hair with highlights and a softly styled finish from Kyrin’s portfolio',width:900,height:1200,service:'haircuts-and-styling',note:'A shorter layered cut with highlights. Use it to talk about length, layers and how you style your hair day to day.'},
];
