// Original editorial content for Beauty by Kyrin.
// Service availability comes from the supplied website. Recommendations are
// consultation prompts, not promises of suitability, timing, price, or results.

export const services = [
  {
    slug: 'balayage',
    // Deliberate cross-links (docs/KEYWORD-MAP.md §4), not just the next three.
    related: ['color-and-highlights','hair-treatments','haircuts-and-styling'],
    name: 'Balayage',
    shortName: 'Balayage',
    title: 'Balayage in Las Vegas | Beauty by Kyrin',
    description: 'Explore balayage in Las Vegas with Beauty by Kyrin. Plan soft dimension, face-framing brightness and a maintenance routine around your hair and lifestyle.',
    kicker: 'Hand-painted brightness',
    headline: 'What decides your balayage result.',
    lede: 'Balayage is a highlighting technique where lightener is painted on by hand, so the brightness starts lower and blends into your root. At Beauty by Kyrin in Las Vegas, it can mean subtle dimension on brunette hair, lighter ends, brightness around your face or a bigger change. How much lift you get in one visit (lift means how many shades lighter the hair goes) depends on your starting color and past color more than on the inspiration photo. Because the root stays soft, balayage grows out without a hard line, but the tone still needs refreshing.',
    image: '/assets/photo-02.webp',
    alt: 'Long blonde hair with dimensional color and soft waves',
    bestFor: [
      'You like contrast between your natural-looking root area and lighter lengths, with placement that feels blended rather than uniform.',
      'You want to add brightness to brunette or blonde hair while keeping some depth and visual movement.',
      'You want to discuss a softer grow-out, while still making room for tone refreshes, trims and home care.'
    ],
    notFor: [
      'You need to cover gray consistently from the root — balayage deliberately leaves the root area alone, so a root-to-tip color or a root touch-up is the better fit.',
      'You want an exact match to a filtered photo. Balayage is hand-painted, so it varies slightly across a head of hair. That is the point of it, and it is also why it will not be identical to a reference.',
      'You want to go several shades lighter in one sitting from dark, previously-colored hair. That usually takes more than one appointment and needs a consultation first.',
    ],
    compare: {
          "heading": "Balayage or highlights?<br><em>They are not the same thing.</em>",
          "intro": "Both add brightness, but they are applied differently and grow out differently. Neither is better in general; the right one depends on the result you want.",
          "caption": "Balayage compared with traditional foil highlights",
          "columns": [
                "",
                "Balayage",
                "Foil highlights"
          ],
          "rows": [
                [
                      "How it is applied",
                      "Lightener painted on freehand, in sweeping sections",
                      "Sections woven and wrapped in foil"
                ],
                [
                      "Where the brightness starts",
                      "Lower down, leaving the root area softer",
                      "Can start right at the root"
                ],
                [
                      "The effect",
                      "Blended and graduated, more sun-lightened",
                      "More uniform and evenly distributed"
                ],
                [
                      "Lift achievable",
                      "Gentler and more gradual per session",
                      "Stronger, because foil holds heat"
                ],
                [
                      "Grow-out",
                      "Softer — there is no hard regrowth line",
                      "A visible line as the root grows"
                ],
                [
                      "Typical refresh",
                      "Longer between appointments",
                      "Sooner, especially on high contrast"
                ],
                [
                      "Grey coverage",
                      "Not designed for it",
                      "Better, but a root color is better still"
                ],
                [
                      "Good if you want",
                      "Low-maintenance dimension",
                      "Brightness at the root, or even coverage"
                ]
          ],
          "note": "Plenty of appointments use both — foils through the top for brightness where it shows, balayage through the lengths for blend. What suits you depends on your starting color and how often you want to come back."
    },
    approach: [
      {
        title: 'Start with the whole picture',
        body: 'Bring a current photo in natural light and two or three references. Point out the parts you like: the root depth, brightness near the face, warmth, coolness, or contrast at the ends. Share previous salon color, at-home color and other chemical services. That gives Kyrin a more useful starting point than a trend name alone, and helps clarify which parts of the look are realistic.'
      },
      {
        title: 'Choose your balance of light and depth',
        body: 'Balayage can read understated or bold depending on placement and contrast. Discuss how you part your hair, whether you wear it straight or waved, and how much brightness you want visible when it is tied back. The plan may include other color work to support the result. Kyrin settles the exact approach at the consultation.'
      },
      {
        title: 'Plan beyond the first appointment',
        body: 'A blended root does not make color maintenance disappear. Ask what may need refreshing, which changes could take more than one visit, and what care suits the finished color. Be open about the appointment frequency and budget you prefer. Pricing is quoted after consultation, with the scope of the service explained before you decide how to proceed.'
      }
    ],
    considerations: [
      'Previously colored hair can limit the lightness achievable in one appointment. Share your full color history, even when older color is no longer obvious.',
      'Inspiration is a direction, not an exact formula. Lighting, styling, hair density and the starting shade all affect how a result looks.',
      'Ask about both placement maintenance and tone maintenance. They may be different parts of the plan, depending on your color and preferences.'
    ],
    faq: [
      {
        q: 'Is balayage only for blonde hair?',
        a: 'No. Balayage adds subtle dimension to brunette hair as well as brightness to blonde hair. How much contrast you can get depends on your starting color and past color.'
      },
      {
        q: 'Is balayage the same as highlights?',
        a: 'Not quite. Balayage is a type of highlighting where lightener is painted on by hand; traditional highlights are woven sections wrapped in foil. Describe the result you want as well as the technique, since either can get there.'
      },
      {
        q: 'How often will my balayage need maintenance?',
        a: 'It depends on your root contrast, the tone you want and your hair history. A toner (a color step that adjusts the shade) usually needs refreshing sooner than the lightening itself. Ask Kyrin for a schedule that fits how often you want to come in.'
      },
      {
        q: 'How do I request a balayage appointment?',
        a: 'Send a request with your current color, the result you want and any past color. Say so if you are unsure between balayage and highlights. Kyrin will follow up about the plan and a quote.'
      }
    ]
  },
  {
    slug: 'color-and-highlights',
    // Deliberate cross-links (docs/KEYWORD-MAP.md §4), not just the next three.
    related: ['balayage','hair-treatments','haircuts-and-styling'],
    name: 'Color & highlights',
    shortName: 'Color',
    title: 'Hair Color & Highlights in Las Vegas | Beauty by Kyrin',
    description: 'Discover hair color and highlights in Las Vegas with Beauty by Kyrin. Explore tone, brightness and dimension with a consultation for your next color appointment.',
    kicker: 'All-over color, foils and root work',
    headline: 'All-over color, highlights or both.',
    lede: 'Beauty by Kyrin offers all-over hair color, foil highlights and root color in Las Vegas. Book it for a richer overall shade, lighter pieces or softer contrast than you have now. You do not need salon terms to book. Describe the change you want and bring photos that show it. Kyrin compares those with your current color and history before suggesting a plan.',
    image: '/assets/highlights-blonde-dimension.webp',
    alt: 'Rear view of shoulder-length blonde highlights with darker dimension',
    bestFor: [
      'You want to change or refresh your overall shade and understand what the transition could involve.',
      'You want selected brightness or dimension without assuming every section of hair needs the same treatment.',
      'You have a color reference you love but need help translating its tone, contrast and placement to your own hair.'
    ],
    notFor: [
      'You are hoping color will fix damage. Color can improve how hair looks, but it cannot rebuild it — if your ends are fragile, a treatment and a trim come before a color change.',
      'You want a dramatic change but cannot commit to the upkeep. High-contrast blonde needs regular refreshing; if that does not fit your life, say so and the plan changes.',
      'You need a same-day result with no consultation and no color history. Box dye and old lightener behave unpredictably, and pretending otherwise is how hair gets damaged.',
    ],
    approach: [
      {
        title: 'Define the change you want',
        body: 'Start with what is working and what is not. Is the color feeling too warm, too flat, too dark, or simply different from your current style? Separate the shade you want from the amount of brightness you want; treating them separately makes the plan more precise. A photo you dislike can also be useful when you can explain the specific detail you want to avoid.'
      },
      {
        title: 'Build from your starting point',
        body: 'Your natural color, previous lightening, at-home dye and other services all belong in the discussion. A noticeable change may require a different plan from a routine refresh. Tell Kyrin about any uneven areas or results you would like to change, and ask whether the goal is achievable in one visit. Some goals are better approached in stages rather than treated as a single appointment.'
      },
      {
        title: 'Make the upkeep part of the design',
        body: 'Plan the upkeep before the color. Discuss visible regrowth, tone and how often you want to come back. Share how you usually wash, dry and style your hair so the care advice fits. Request a quote after consultation, including which services form part of the proposed appointment and which may be separate.'
      }
    ],
    considerations: [
      'Bring references with a similar starting depth or hair texture when possible. They make the discussion useful without turning a photo into a promise.',
      'Tell Kyrin if you are planning a significant cut or considering extensions. Color, shape and added hair should be discussed together.',
      'If you have used at-home color, share what you used and when. Accurate history helps with planning; it is not a reason to feel embarrassed.'
    ],
    faq: [
      {
        q: 'Should I request all-over color or highlights?',
        a: 'Describe the change you want and let Kyrin suggest the service. All-over color changes your whole shade; highlights lighten selected sections. Some looks use both.'
      },
      {
        q: 'What is the difference between partial and full highlights?',
        a: 'Partial highlights cover part of the head, while full highlights go all over. The right one depends on where you want brightness and how you wear your hair. Ask what the quoted service includes rather than going by the name.'
      },
      {
        q: 'Can I make a big color change in one visit?',
        a: 'Sometimes. It depends on your starting shade, past color, the condition of your hair and the result you want. Bigger changes are often done in stages, and a photo alone cannot tell you how many visits it will take.'
      },
      {
        q: 'How much do color and highlights cost?',
        a: 'Kyrin quotes once she knows your hair; prices are not published. Include your current color, hair history and goal in your request. Ask what the upkeep will cost as well as the first visit.'
      }
    ]
  },
  {
    slug: 'haircuts-and-styling',
    // Deliberate cross-links (docs/KEYWORD-MAP.md §4), not just the next three.
    related: ['color-and-highlights','balayage','hair-extensions'],
    name: 'Haircuts & styling',
    shortName: 'Cuts & styling',
    title: 'Haircuts & Styling in Las Vegas | Beauty by Kyrin',
    description: 'Explore haircuts, styling and blowouts in Las Vegas with Beauty by Kyrin. Discuss shape, length and a finish that fits how you wear your hair every day.',
    kicker: 'Cuts, styling and blowouts',
    headline: 'A cut planned around how you style it.',
    lede: 'Beauty by Kyrin offers haircuts, styling and blowouts in Las Vegas. You can keep your length and change the shape, go shorter, or book a finished style for an occasion. Kyrin starts with your natural texture and how much time you spend styling. Bring reference photos and an honest description of your everyday routine.',
    image: '/assets/photo-03.webp',
    alt: 'Shoulder-length highlighted haircut styled with soft movement',
    bestFor: [
      'You want a clearer shape while discussing how much length you would like to keep and what you are willing to change.',
      'You are considering layers, a different perimeter or face-framing detail and want to understand the styling involved.',
      'You want a blowout or finished style and would like to talk through the look, occasion and other services you may need.'
    ],
    notFor: [
      'You want a cut copied exactly from a photo regardless of your hair type. Your density, texture and growth pattern decide how a shape falls — a good cut adapts the idea to your hair.',
      'You are booking a style for an event and expect it to last several days. Styling is finished on the day; ask about a cut and a routine instead if you want it to hold week to week.',
    ],
    approach: [
      {
        title: 'Talk about your everyday hair',
        body: 'Describe how your hair falls when you leave it alone, how you usually part it, and which pieces are difficult to style. Mention whether tying it back is important, whether you air-dry, and which tools you are comfortable using. These details shape the cut. The right question is not only how the cut looks styled, but how you expect to wear it afterward.'
      },
      {
        title: 'Agree on the shape and length',
        body: 'Words like trim, short and soft can mean different things to different people. Use a visual reference and point to the length you have in mind. Talk through the shortest layers, the hair around the face and the outline of the cut before proceeding. If you are growing your hair, explain the longer-term goal so you can agree on what to keep as well as what to cut.'
      },
      {
        title: 'Choose a finish you understand',
        body: 'A blowout and your everyday finish may look different. Ask how the cut can be styled with the amount of effort you prefer, and which parts of a reference depend on tools or technique. If you are booking for an occasion, share the date and the finish you want when making the request. Service scope and pricing are discussed after consultation.'
      }
    ],
    considerations: [
      'A reference with similar texture and density can make expectations clearer. The same cut may sit differently on different hair.',
      'If keeping a ponytail is essential, say so before the cut. Discuss the shortest pieces as well as the overall length.',
      'Bring up color or extensions you are planning. A haircut can be part of a wider hair plan, even if the services happen separately.'
    ],
    faq: [
      {
        q: 'Can I keep my length and still change my haircut?',
        a: 'Often, yes. The cut can change the outline, layers or pieces around the face while keeping most of the length. Say exactly how much length you want to keep at the consultation.'
      },
      {
        q: 'What should I bring to a haircut consultation?',
        a: 'Bring a few reference photos and be ready to say which details you like. Also describe your usual styling routine, any areas that are hard to style, and practical needs like tying your hair back for work or exercise.'
      },
      {
        q: 'Does Beauty by Kyrin offer blowouts?',
        a: 'Yes, blowouts are part of the styling services. Put your preferred finish and any event date in your request. Confirm what is included and the quote before you plan around the time.'
      },
      {
        q: 'How often should I book a haircut?',
        a: 'It depends on the shape and whether you are growing your hair out. Shorter cuts usually need trimming more often than longer styles. Ask Kyrin how often to come back for your cut.'
      }
    ]
  },
  {
    slug: 'hair-extensions',
    // Deliberate cross-links (docs/KEYWORD-MAP.md §4), not just the next three.
    related: ['color-and-highlights','haircuts-and-styling','hair-treatments'],
    name: 'Hair extensions',
    shortName: 'Extensions',
    title: 'Hair Extensions in Las Vegas | Beauty by Kyrin',
    description: 'Consider hair extensions in Las Vegas with Beauty by Kyrin. Discuss length, fullness, blending, care and the full commitment before choosing your extension plan.',
    kicker: 'Length, fullness or both',
    headline: 'Decide on the upkeep before the length.',
    lede: 'Beauty by Kyrin offers hair extensions in Las Vegas for added length, fullness or both. Every extension appointment starts with a consultation about your current hair and your daily routine. The first question is whether you can keep up with the care and the regular move-ups, when the extensions are moved back up toward the scalp as your hair grows. Ask about the method, the care and the full cost before you commit.',
    image: '/assets/extensions-blonde.webp',
    alt: 'Long blonde hair extensions styled in loose waves',
    bestFor: [
      'You want to explore added length and understand what is needed to blend it with the haircut you have now.',
      'You are interested in more fullness and would like to discuss whether extensions are suitable for your hair.',
      'You want a clear picture of care, appointments and cost before deciding whether extensions fit your lifestyle.'
    ],
    notFor: [
      'Your hair is currently fragile, shedding, or recovering from a chemical service. Extensions add weight and tension, and fitting them to compromised hair makes the problem worse rather than hiding it.',
      'You want extra length without the maintenance. Extensions are an ongoing commitment: move-ups, care and eventual replacement hair all continue after the first appointment.',
      'You are deciding on price alone. The cheapest option is rarely the right method for your hair type, and the wrong method costs more in the long run.',
    ],
    compare: {
          "heading": "Which extension method<br><em>suits your hair?</em>",
          "intro": "Method matters more than length. The right one depends on your own hair’s density and condition, how you wear it, and how much upkeep you genuinely want — not on which is most popular.",
          "caption": "Common professional extension methods compared",
          "columns": [
                "",
                "Hand-tied wefts",
                "Tape-in",
                "K-tip / keratin bonds"
          ],
          "rows": [
                [
                      "How it attaches",
                      "Wefts sewn onto a beaded row",
                      "Adhesive wefts sandwiching your hair",
                      "Individual keratin-bonded strands"
                ],
                [
                      "Best suited to",
                      "Medium to thick hair",
                      "Fine to medium hair",
                      "Most hair types, including finer"
                ],
                [
                      "Lies flattest",
                      "Good, in the right hands",
                      "Flattest of the three",
                      "Very natural, strand by strand"
                ],
                [
                      "Typical move-up",
                      "Every 7–10 weeks",
                      "Every 6–8 weeks",
                      "Every 3–4 months"
                ],
                [
                      "Fitting time",
                      "Longer",
                      "Shortest",
                      "Longest"
                ],
                [
                      "Reusable hair",
                      "Usually",
                      "Sometimes, retaped",
                      "Bonds are replaced"
                ],
                [
                      "Watch out for",
                      "Weight on finer hair",
                      "Adhesive and oil-based products",
                      "Careful removal matters"
                ]
          ],
          "note": "Some sources say one method is always best for fine hair. In practice, density, scalp condition and how you style your hair day to day all change the answer, so the method is chosen at the consultation."
    },
    approach: [
      {
        title: 'Name the result you want',
        body: 'Bring a photo of your current hair and references for your goal. Distinguish between a longer silhouette, more fullness through the ends and a dramatic amount of volume. Share how you wear your hair at work, during exercise and when you sleep. These are practical details, not small ones: the proposed plan needs to work with the ways you use your hair every day.'
      },
      {
        title: 'Discuss suitability and the blend',
        body: 'Your current length, density, color and condition are part of the consultation. Ask which options Kyrin offers, why a particular option may suit you and what its limits are. Discuss color matching and how the finished shape would connect your natural hair with the added hair.'
      },
      {
        title: 'Understand the complete commitment',
        body: 'Request a quote after consultation and ask what is included: the hair, application, blending and any other proposed service. Discuss ongoing appointments, eventual removal and when replacement hair may be needed. Ask for the care instructions that apply to the selected option. A worthwhile decision includes both the first appointment and the time and budget required to maintain the result.'
      }
    ],
    considerations: [
      'Do not choose an extension plan by length alone. Suitability, blending, maintenance and your everyday habits belong in the same decision.',
      'Share previous extension experience, including anything you found uncomfortable or difficult to maintain. Ask how the proposed plan addresses those concerns.',
      'Confirm the actual method, care instructions and maintenance schedule directly with Kyrin. They are specific to the option selected after consultation.'
    ],
    faq: [
      {
        q: 'Can extensions add fullness without a dramatic length change?',
        a: 'Yes, fullness can be the goal instead of length. Whether it works depends on your current hair. Bring photos that show the fullness you want, not only long styles.'
      },
      {
        q: 'Which extension method does Beauty by Kyrin use?',
        a: 'Ask Kyrin which methods she currently offers and which suits your hair. The consultation should cover why that method fits and what care it needs.'
      },
      {
        q: 'How much do hair extensions cost?',
        a: 'Extensions are quoted after a consultation. The amount of hair, the method and the result you want all affect the price. Ask about move-ups, removal and replacement hair as well as the first appointment.'
      },
      {
        q: 'What should I know before requesting an appointment?',
        a: 'Share your current length, color history, the result you want and any past extensions. Mention how often you exercise, swim and use heat. Ask for a consultation before booking the fitting.'
      }
    ]
  },
  {
    slug: 'hair-treatments',
    // Deliberate cross-links (docs/KEYWORD-MAP.md §4), not just the next three.
    related: ['balayage','color-and-highlights','hair-extensions'],
    name: 'Treatments & hair care',
    shortName: 'Treatments',
    title: 'Hair Treatments in Las Vegas | Beauty by Kyrin',
    description: 'Explore deep conditioning and scalp care treatments in Las Vegas with Beauty by Kyrin. Describe your hair concerns and agree on a treatment plan before booking.',
    kicker: 'Conditioning and scalp care',
    headline: 'Start with what has changed.',
    lede: 'Beauty by Kyrin offers deep conditioning and scalp care treatments in Las Vegas. Start by describing what has changed, such as dry lengths, frizz, or styling that takes longer than it used to. The two services do different jobs. Kyrin will ask about your recent color, your products and your routine before suggesting one, and whether it fits alongside a cut or color.',
    image: '/assets/photo-03.webp',
    alt: 'Shoulder-length hair with a smooth, softly waved finish',
    bestFor: [
      'You would like to discuss the feel and manageability of your hair and whether a conditioning service is appropriate.',
      'You want to know what a conditioning treatment can do for dry or color-treated hair before deciding.',
      'You want to ask about cosmetic scalp care and understand which salon services are available for your concerns.'
    ],
    notFor: [
      'You expect a single treatment to reverse serious damage. A treatment improves condition and buys time; hair that is genuinely broken needs to be cut off as it grows out.',
      'You want a permanent fix. Bonding and conditioning treatments are cumulative and temporary — they work as part of a routine, not as a one-off rescue.',
    ],
    approach: [
      {
        title: 'Describe the concern, not just the treatment',
        body: 'Tell Kyrin what you notice when washing, drying and styling your hair. Be specific about whether the issue is at the roots, through the lengths or mostly at the ends. Share recent color and chemical services, products you use regularly and changes to your routine. That tells Kyrin more than the name of a treatment would.'
      },
      {
        title: 'Understand the available options',
        body: 'Deep conditioning and scalp care do different jobs. Ask what the proposed service is meant to do, which product is used and what result is realistic for your hair. If you are asking about a smoothing service, check with Kyrin whether she offers it.'
      },
      {
        title: 'Connect salon care to your routine',
        body: 'Discuss what to do after the appointment, including any product or styling guidance specific to the selected service. Be honest about the routine you are willing to maintain. Ask whether the treatment can be included with another appointment or needs its own booking, and request the quote after consultation. A clear plan should tell you what is proposed and how you will care for the result.'
      }
    ],
    considerations: [
      'Share all relevant color and chemical-service history. Ask how a proposed treatment fits with any other services you are planning.',
      'A salon service is not a medical diagnosis or treatment. Raise any persistent or concerning scalp symptoms with an appropriate healthcare professional.',
      'Ask for the product and aftercare information before any treatment. Services with the same name can use different products.'
    ],
    faq: [
      {
        q: 'Which hair treatments does Beauty by Kyrin offer?',
        a: 'Deep conditioning and scalp care. Describe your concern in your request so Kyrin can suggest the right one. For anything else, such as a smoothing service, ask whether she offers it.'
      },
      {
        q: 'How do I know which treatment to request?',
        a: 'You do not need to pick one. Explain what you are noticing, your current routine and the result you want. Kyrin will suggest a service from there.'
      },
      {
        q: 'Can I combine a treatment with color or a haircut?',
        a: 'Often, but it depends on the treatment and the other services. List everything you are considering in your request. Kyrin will tell you the order, timing and price before the visit is confirmed.'
      },
      {
        q: 'Will a treatment permanently fix damaged hair?',
        a: 'No. A treatment can improve how hair feels and behaves, but it cannot permanently repair broken hair. Damaged ends need to be cut off as your hair grows. Ask what the treatment will and will not do.'
      }
    ]
  }
];

import { newGuides } from './content-guides-drafts.mjs';

// Guides from content-guides-drafts.mjs. The five in it were approved for
// publication in December 2026. A new guide added there stays out of the built
// site — no URL, no sitemap entry, no listing — while it carries `draft: true`;
// remove the flag once it is approved. PUBLISH_DRAFTS=true renders drafts on a
// preview deployment so they can be read in place.
const drafts = newGuides.map(guide => ({ ...guide, draft: guide.draft === true }));

export const guides = [
  {
    slug: 'balayage-vs-highlights',
    title: 'Balayage vs. Highlights: How to Choose Your Color',
    description: 'Compare balayage and highlights by placement, brightness, grow-out and upkeep. Use this practical guide to prepare for a color consultation in Las Vegas.',
    category: 'The color conversation',
    readTime: '5 minute read',
    // First live on beautybykyrin.com (git history, Pacific time).
    datePublished: '2026-09-17',
    dek: 'Decide on the effect before the technique. Balayage and foil highlights can both add dimension. Which one fits depends on your starting hair, how bright you want to go and how often you want to come back.',
    image: '/assets/highlights-blonde-waves.webp',
    alt: 'Smiling client with blonde highlights and face-framing waves',
    sections: [
      {
        heading: 'The useful difference is in the placement',
        paragraphs: [
          'Balayage usually means color painted on freehand, with brightness that builds gradually down the hair. Traditional highlights usually mean selected sections placed in foils. Both are ways of placing color, not a finished shade. Either can be part of a blonde or brunette look, and one inspiration photo may use both.',
          'So look at where the light sits in the photo: close to the root, around the face, through the lengths or mostly at the ends. That tells you more than trying to name every technique used.'
        ]
      },
      {
        heading: 'Decide where you want to see brightness',
        paragraphs: [
          'If you like a deeper root with brightness building through the lengths, say so. If you want lighter pieces visible close to the root, say that too. Your current color, how light you want to go and any previous color work all shape the approach.',
          'Look at the hairline and part in your photos, not only the ends. Think about how you wear your hair: down, tucked behind your ears or pulled back. The color has to work in those everyday styles.'
        ],
        list: [
          'Point to the root depth you prefer.',
          'Identify how bright you want the pieces near your face.',
          'Say whether you want soft contrast or a more noticeable difference.',
          'Bring a reference for the overall shade, not only the styling.'
        ]
      },
      {
        heading: 'Separate lightness from tone',
        paragraphs: [
          'Lightness is how light the color is. Tone is whether it reads warm, neutral or cool. Two colors at the same lightness can look very different because of tone. Instead of “more blonde,” say whether you like a golden, creamy, beige or cooler reference.',
          'Screens, lighting and editing change how color looks, so bring more than one photo and tell Kyrin which tones you like and dislike. What can be achieved still depends on the hair you bring in.'
        ]
      },
      {
        heading: 'Talk about grow-out and tone maintenance separately',
        paragraphs: [
          'A blended placement softens the line at the root. You may still want the tone refreshed before the root bothers you. Ask which parts of the look will need attention and how to tell when it’s time to come back.',
          'Give a clear limit. “I’d rather keep more depth and come in less often” is useful. So is “I want it very bright and I’m fine with the upkeep.” No single maintenance schedule fits every head of hair.'
        ]
      },
      {
        heading: 'Your starting point changes the plan',
        paragraphs: [
          'One head of hair can have previously colored lengths, older highlights and a natural root all at once. Mention at-home color as well as salon work, with any products and dates you remember, even if it was a long time ago.',
          'Ask whether your photo is realistic for a first visit or a direction to work toward. A big change may need more than one appointment. The consultation should make the scope, limits and price clear before you go ahead.'
        ]
      },
      {
        heading: 'Request the result, and let the consultation shape the service',
        paragraphs: [
          'A useful request: “I have medium-brown hair with older highlights. I’d like more brightness around my face, a soft root and a neutral finish, with upkeep I can manage.” That says more than picking balayage from a menu.',
          'Beauty by Kyrin offers balayage, color and highlights in Las Vegas. When you request a consultation, send a photo of your current hair, your inspiration and your preferences. Pricing is quoted after the plan is discussed, so ask about the first appointment and the upkeep the look will need.'
        ]
      }
    ],
    relatedServices: ['balayage', 'color-and-highlights'],
    faq: [
      {
        q: 'Is balayage always more subtle than highlights?',
        a: 'No. Placement, contrast and the amount of brightness shape the result. Balayage can look bold, and highlights can look soft. Use photos and specific preferences to describe the effect you want.'
      },
      {
        q: 'Do I need to know which technique to book?',
        a: 'No. When you request an appointment, describe your current hair, color history and the result you want. The consultation settles which service fits and what it includes before the booking is confirmed.'
      }
    ]
  },
  {
    slug: 'prepare-for-hair-color',
    title: 'How to Prepare for a Hair Color Consultation',
    description: 'Prepare for your hair color consultation with useful photos, an honest color history and questions about cost, upkeep and the result you want to achieve.',
    category: 'Before the appointment',
    readTime: '5 minute read',
    // First live on beautybykyrin.com (git history, Pacific time).
    datePublished: '2026-09-17',
    dek: 'You don’t need to arrive with the technical answer. Show where your hair is now, explain where you want it to go and share what has been done to it.',
    image: '/assets/color-burgundy.webp',
    alt: 'Back view of long burgundy hair color styled in waves',
    sections: [
      {
        heading: 'Start with a current picture of your hair',
        paragraphs: [
          'If you’re requesting by text or through the website, send a clear, current photo in natural, even light with no filter. Show the roots and the lengths, especially if they are different colors. An older photo can add context, but it doesn’t replace a current one.',
          'Photos help, but they don’t replace seeing your hair in person or guarantee a result. Mention anything that’s hard to see, such as a darker section underneath or a difference between the front and back.'
        ]
      },
      {
        heading: 'Choose a few references and annotate them in words',
        paragraphs: [
          'Two or three references are easier to work from than a whole camera roll. For each one, name the detail you like: the depth at the root, the brightness near the face, the warmth or the contrast through the ends. You might love the color in a photo and not want the haircut.',
          'If you can, include a reference with a length or texture similar to yours. If a photo shows something you don’t want, say which part. “I like the brightness but not that much contrast” is useful.'
        ]
      },
      {
        heading: 'Share your color and service history honestly',
        paragraphs: [
          'Share salon color, at-home dye, previous lightening and any other chemical services still on your hair. Approximate dates are fine. If you don’t know a product name, say so instead of guessing.',
          'There’s no need to play down an at-home experiment or leave out a result you disliked. Say what happened and what you want to change. If you have notes from a previous appointment, bring them.'
        ],
        list: [
          'Your most recent color or lightening service.',
          'At-home color and any product details you remember.',
          'Other chemical services or existing extensions.',
          'Areas that feel or look different from the rest of your hair.'
        ]
      },
      {
        heading: 'Make your routine part of the brief',
        paragraphs: [
          'Tell Kyrin whether you usually air-dry or heat-style, how you wear your hair and how much time you want to spend on it. Mention swimming or anything else the care plan should account for.',
          'Be direct about budget and how often you can come back. Ask what keeping up the color could involve and which services are separate from the first appointment. A dramatic photo is less useful if the upkeep hasn’t been discussed.'
        ]
      },
      {
        heading: 'Confirm the plan before the appointment is finalized',
        paragraphs: [
          'Ask what the service includes and whether your goal is realistic for a first visit or a longer-term direction. Confirm pricing after the consultation and ask how changes to the scope would be handled. If you have an event coming up, give the date early. A big change may not fit before it.',
          'Ask Kyrin how to prepare for your specific service, including how to arrive and whether anything needs doing in advance. General internet advice about washing or products may not fit the service being planned.'
        ]
      },
      {
        heading: 'Use a simple appointment request',
        paragraphs: [
          'Keep the first message short: “My hair is dark blonde with older highlights. I’d like a softer, brighter look around the face. I’ve used at-home color, and I can send photos. I’d like to talk about options and upkeep.” Add your contact details and general availability.',
          'Beauty by Kyrin offers color, highlights and balayage in Las Vegas. A request doesn’t confirm a time or a final price. The appointment exists once Kyrin confirms it, after the service, expectations and next steps are clear.'
        ]
      }
    ],
    relatedServices: ['color-and-highlights', 'balayage', 'hair-treatments'],
    faq: [
      {
        q: 'Should I wash my hair before my color appointment?',
        a: 'Ask Kyrin, because it depends on the service. Mention any products you use heavily and ask how you should arrive. A blanket rule from the internet may not fit your appointment.'
      },
      {
        q: 'What if I am unsure what color would suit me?',
        a: 'Bring a few examples of colors you like and say how much change you’re comfortable with. Start with how bright, how warm and how much upkeep you want. The consultation can narrow the direction before you choose a service.'
      }
    ]
  },
  {
    slug: 'hair-extensions-consultation',
    title: 'What to Ask at a Hair Extensions Consultation',
    description: 'Explore the questions to ask before hair extensions: suitability, blending, method, care, maintenance and the full cost of your proposed extension plan.',
    category: 'The extension decision',
    readTime: '5 minute read',
    // First live on beautybykyrin.com (git history, Pacific time).
    datePublished: '2026-09-17',
    dek: 'Finished length is only part of the decision. Use the consultation to find out whether extensions suit your hair, how they will blend, which option is proposed and what it costs in time and money after the first appointment.',
    image: '/assets/extensions-highlights-blonde.webp',
    alt: 'Long blonde extensions and highlights shown from the back in soft waves',
    sections: [
      {
        heading: 'Define whether you want length, fullness or both',
        paragraphs: [
          'Start with the change you want. More fullness through the ends is a different goal from a lot more length. Bring photos that show your actual priority. If a photo also has a different color or a heavily styled finish, say which parts are the extension goal.',
          'Show your current hair too. Ask what blend is possible from your present length and shape, and whether a cut or color work would be part of the plan. Picking a length doesn’t define the whole service.'
        ]
      },
      {
        heading: 'Ask about suitability before selecting an option',
        paragraphs: [
          'Ask whether the extension options available suit your current hair and previous services, and what limits apply. If you’ve worn extensions before, say what you liked, what felt uncomfortable and which parts of the routine were hard.',
          'You don’t need to arrive set on a method you’ve seen online. Ask which methods Kyrin currently offers and why a particular option might fit your hair and routine.'
        ]
      },
      {
        heading: 'Understand how the finished hair will blend',
        paragraphs: [
          'A convincing blend depends on how your own hair and the added hair match in color, length and shape. Ask how the result would look worn down and in the styles you wear most. Mention if you rely on a ponytail, wear your hair off your face or want to spend little time styling.',
          'Photos aren’t a guarantee. Density, texture, styling and lighting all change how a finished style looks. Ask what extra work is planned to blend the look, and whether it’s in the quote or booked separately.'
        ]
      },
      {
        heading: 'Request the full cost picture',
        paragraphs: [
          'The first appointment is only part of the cost. Ask what the quote includes and what is charged separately: the hair, application, any blending or color, maintenance appointments and removal. If replacement hair may be needed later, ask how that is decided.',
          'A lower starting price says nothing about the long-term cost, so compare whole plans. Pricing at Beauty by Kyrin is quoted after consultation, so you can check the full plan against your budget before committing.'
        ],
        list: [
          'What exactly is included in the first appointment?',
          'Which ongoing appointments does this option require?',
          'How are maintenance and removal priced?',
          'What might need to be replaced, and how is that assessed?'
        ]
      },
      {
        heading: 'Be realistic about daily care and future visits',
        paragraphs: [
          'Ask for care instructions for the specific option proposed: washing, drying, brushing, styling and sleeping, plus any products or tools you’ll need. Mention swimming, exercise and travel. Those details decide whether the routine will work for you.',
          'Don’t borrow a maintenance schedule from another extension method or another person. Ask when follow-up appointments are needed, what changes to contact Kyrin about and how removal works. Get clear answers before booking, especially if regular appointments are hard to fit in.'
        ]
      },
      {
        heading: 'Leave with a clear next step',
        paragraphs: [
          'Before going ahead, you should know the proposed option, a realistic goal, what the service covers, the quote and the ongoing care. It’s fine to take time to think it over. If a key question is still open, ask it again instead of guessing.',
          'To request an extension consultation with Beauty by Kyrin in Las Vegas, send your current length, the result you want and your hair history. Say whether length or fullness matters more, and mention any past extensions.'
        ]
      }
    ],
    relatedServices: ['hair-extensions', 'haircuts-and-styling', 'color-and-highlights'],
    faq: [
      {
        q: 'Can I choose extensions based on a photo alone?',
        a: 'No. A photo is good inspiration, but it can’t show whether extensions suit your hair, how much hair you’d need or which option is right. The plan also depends on your current hair, your habits and the care you’re willing to do.'
      },
      {
        q: 'Is extension maintenance included in the initial price?',
        a: 'Don’t assume it is. Ask what the first quote covers and which future services are separate. Confirm maintenance, removal and possible replacement costs at the consultation.'
      }
    ]
  }
];

guides.push(...drafts);
