// Country-store, high-power and accessory guides, December 4, 2026.
// Every figure is the maker-listed specification and dated price recorded in the linked BikeTested review.
const on = '2026-12-04';
const eng = 'Use SEBASTIANBASSOL for 10% off at the Engwe store for your country.';

export const guidesDec04b = [
  {
    slug: 'engwe-ebikes-europe-by-country',
    title: 'ENGWE E-Bikes by Country Store: 7 Picks',
    description: 'ENGWE models from the German, Dutch, Swedish, Danish, Spanish, Italian and French stores, with motors, batteries, prices and the reader code.',
    image: '/images/products/engwe-e26-3-0-pro-de.webp',
    category: 'Buying guide',
    topics: ['electric-bikes'],
    publishedOn: on,
    updatedOn: on,
    answer: 'Order from the ENGWE store that serves your country. In Germany we feature the mid-drive E26 3.0 Pro (€1,899), in the Netherlands the E26 (€1,499), in Sweden the Engine X (14,039 SEK), in Denmark the EP-2 3.0 Boost (9,699 DKK), in Spain the EP-2 Boost (€1,049), in Italy the mid-drive L20 3.0 Pro (€1,699) and in France the compact P20 (€999). ' + eng,
    sections: [
      {
        heading: 'Seven country-store picks',
        paragraphs: ['Maker-listed figures from our reviews; prices were checked December 2, 2026 and several were sale prices.'],
        table: {
          caption: 'ENGWE models reviewed by BikeTested by country store',
          headers: ['Store', 'Model', 'Battery', 'Weight', 'Listed price'],
          rows: [
            ['Germany', 'E26 3.0 Pro', '48V 15Ah, 720Wh', '34 kg', '€1,899'],
            ['Netherlands', 'E26', '48V 16Ah, about 768Wh', '33.5 to 34.5 kg', '€1,499'],
            ['Sweden', 'Engine X', '48V 13Ah, about 624Wh', '31.7 kg', '14,039 SEK'],
            ['Denmark', 'EP-2 3.0 Boost', '48V 13.5Ah, 648Wh', '32.3 kg', '9,699 DKK'],
            ['Spain', 'EP-2 Boost', '48V 13Ah, 624Wh', '30 kg', '€1,049'],
            ['Italy', 'L20 3.0 Pro', '48V 15Ah, 720Wh', '32.8 kg', '€1,699'],
            ['France', 'P20', '36V 9.6Ah, about 346Wh', '18.5 kg', '€999'],
          ],
        },
      },
      { heading: 'Mid-drive or hub motor', paragraphs: ['The German E26 3.0 Pro lists a 250W mid-drive with 500W peak, and the Italian L20 3.0 Pro lists a 250W Mivice mid-drive. The other picks use hub motors. See our mid-drive versus hub motor guide for what that changes.'] },
      { heading: 'Weight and storage', paragraphs: ['The French P20 is the one to carry, at 18.5 kg with a 120 kg maximum load. Most of the other picks weigh about 30 to 35 kg, so plan ground-level storage or a lift.'] },
      { heading: 'Range figures', paragraphs: ['ENGWE lists up to 100 to 140 km at the lowest assist level, depending on model. Rider weight, wind, hills and temperature all shorten range, so size the battery with a margin.'] },
      { heading: 'Engwe discount code', paragraphs: [eng + ' On the €999 P20 that saves €99.90.'] },
    ],
    faq: [
      ['Which ENGWE is lightest here?', 'The French P20, at a listed 18.5 kg.'],
      ['Which picks have a mid-drive motor?', 'The E26 3.0 Pro on the German store and the L20 3.0 Pro on the Italian store.'],
      ['Is there an Engwe discount code?', eng],
    ],
    sources: [
      { name: 'ENGWE E26 3.0 Pro, German store', url: 'https://de.engwe.com/products/e26-3-0-pro' },
      { name: 'ENGWE P20, French store', url: 'https://fr.engwe.com/products/engwe-p20' },
    ],
    related: ['engwe-eu-review', 'mid-drive-vs-hub-motor'],
    products: ['engwe-e26-3-0-pro-de', 'engwe-e26-nl', 'engwe-engine-x-se', 'engwe-ep-2-3-0-boost-dk', 'engwe-ep-2-boost-es', 'engwe-l20-3-0-pro-it', 'engwe-p20-fr'],
  },
  {
    slug: 'best-high-power-ebikes-and-electric-motorcycles',
    title: 'Best High-Power E-Bikes: Amyet, HX, Eahora',
    description: 'Amyet V9-G60, HX Q5 Shark and Eahora M1PS compared by motor, battery, weight and price, plus the 250W Vakole VT4 for EU riders.',
    image: '/images/products/hx-q5-shark-electric-bike.webp',
    category: 'Buying guide',
    topics: ['electric-bikes'],
    publishedOn: on,
    updatedOn: on,
    answer: 'For a hardtail with a torque sensor, choose the HX Q5 Shark ($1,399, 750W rated, 960Wh). For a long-saddle fat-tire bike at a low price, the Amyet V9-G60 ($689; use SEBASTIANBASSOL for $25 off). For a motorcycle-class machine, the Eahora M1PS ($5,180; use SEBASTIANBASSOL for $400 off). Riders in the EU who need a 250W folder can look at the Vakole VT4 (€799; use BBGBIKETEST3 for 3% off at Buybestgear). Use BIKE at HX.',
    sections: [
      {
        heading: 'Side by side',
        paragraphs: ['Maker-listed figures and dated listings from our reviews.'],
        table: {
          caption: 'High-power machines and an EU folder reviewed by BikeTested',
          headers: ['Model', 'Motor', 'Battery', 'Weight', 'Listed price'],
          rows: [
            ['Amyet V9-G60', '1,000W, 1,500W peak', '48V 20Ah', 'Not listed', '$689'],
            ['HX Q5 Shark', '750W rated, 1,500W peak', '48V 20Ah, 960Wh', '57 lb (description says about 70 lb)', '$1,399'],
            ['Eahora M1PS', '4,000W', '72V 40Ah, 2,880Wh', '238.1 lb', '$5,180'],
            ['Vakole VT4', '250W', '36V 13Ah, 468Wh', '25.7 kg', '€799'],
          ],
        },
      },
      { heading: 'Know the legal class first', paragraphs: ['HX says the Q5 Shark ships in Class 1 mode with assistance to 20 mph and has adjustable settings up to a listed 37 mph, which sits outside the US three-class e-bike system. Eahora says the M1PS is typically treated as an electric motorcycle in most US states. Check licensing, registration and route rules where you ride before ordering.'] },
      { heading: 'Questions for the Amyet', paragraphs: ['Amyet lists 30 to 65 miles of range without test conditions and a 48V 20Ah pack, which calculates to 960Wh while another detail says 1,000Wh. Ask the maker for the battery label before comparing packs.'] },
      { heading: 'Storage and handling', paragraphs: ['The M1PS is 80.7 inches long and 37.4 inches wide. Measure doorways and the loading route. The VT4 folds to 87 × 44 × 72 cm.'] },
    ],
    faq: [
      ['Which is the most powerful?', 'The Eahora M1PS, with a listed 4,000W motor.'],
      ['Is there an Eahora discount code?', 'Use SEBASTIANBASSOL for $400 off at Eahora.'],
      ['Is there an Amyet discount code?', 'Use SEBASTIANBASSOL for $25 off at Amyet.'],
    ],
    sources: [
      { name: 'HX Q5 Shark product page', url: 'https://hxebike.com/products/shark-mako' },
      { name: 'Eahora M1PS product page', url: 'https://eahoraescooter.com/products/2026-eahora-m1ps-ironbone-horse' },
    ],
    related: ['best-electric-dirt-bikes', 'choose-your-first-ebike'],
    products: ['hx-q5-shark-electric-bike', 'amyet-v9-g60-electric-bike-black', 'eahora-m1ps-ironbone-horse', 'vakole-vt4-folding-electric-bike'],
  },
  {
    slug: 'night-ride-and-cockpit-upgrades',
    title: 'Night Ride and Cockpit Upgrades for Bikes',
    description: 'A 3,000-lumen Gaciron light, a CYCPLUS A8 electric pump and a Dispatch headset cap, with listed prices and reader codes.',
    image: '/images/products/gaciron-raptor-3000-bike-front-light.webp',
    category: 'Buying guide',
    topics: ['cycling-technology'],
    publishedOn: on,
    updatedOn: on,
    answer: 'Start with light: the Gaciron RAPTOR-3000 ($119.99) lists up to 3,000 lumens with a cut-off low beam for town; use BIKE at Gaciron. Add the CYCPLUS A8 electric pump ($39.99, up to 150 PSI; use SEBASTIANBASSOL for 5% off at CYCPLUS). For a finishing detail, the Dispatch headset cap ($23.98; use SEBASTIANBASSOL for 10% off).',
    sections: [
      {
        heading: 'Three small upgrades',
        paragraphs: ['Maker-listed figures and dated listings from our reviews.'],
        table: {
          caption: 'Upgrades reviewed by BikeTested',
          headers: ['Upgrade', 'Key listed figures', 'Listed price', 'Code'],
          rows: [
            ['Gaciron RAPTOR-3000 light', '3,000 lm max, 10,000 mAh, IPX6, 290 g', '$119.99', 'BIKE'],
            ['CYCPLUS A8 pump', 'Up to 150 PSI, auto shutoff, 461 g', '$39.99', 'SEBASTIANBASSOL, 5% off'],
            ['Dispatch headset cap', '1 1/8 in steerer, 6061 aluminum', '$23.98', 'SEBASTIANBASSOL, 10% off'],
          ],
        },
      },
      { heading: 'Light output and runtime', paragraphs: ['Gaciron lists a 55-hour maximum runtime without naming the mode, so expect much less at full output. Use the cut-off low beam around other road users and pedestrians.'] },
      { heading: 'Check fit', paragraphs: ['The Dispatch cap is for 1 1/8-inch steerer tubes. Its title says Carbon Fiber while the specification says 6061 aluminum. The A8 pump lists a hose and valve converter; confirm your valve type.'] },
      { heading: 'Gifting', paragraphs: ['Any of these makes a practical present for a rider. Confirm what they already own, and see our cyclist gift list for more.'] },
    ],
    faq: [
      ['How bright is the Gaciron RAPTOR-3000?', 'Gaciron lists up to 3,000 lumens.'],
      ['What pressure does the CYCPLUS A8 reach?', 'CYCPLUS lists up to 150 PSI.'],
      ['Are there reader codes?', 'Use BIKE at Gaciron, SEBASTIANBASSOL for 5% off at CYCPLUS and SEBASTIANBASSOL for 10% off at Dispatch.'],
    ],
    sources: [
      { name: 'Gaciron RAPTOR-3000 product page', url: 'https://www.gaciron-shop.com/products/gaciron-raptor-3000-ultra-high-lumen-bike-front-light' },
      { name: 'Dispatch headset cap product page', url: 'https://checkout.dispatch.bike/products/carbon-fiber-bicycle-headset-cap' },
    ],
    related: ['lights-signals-horn-and-alarm-for-scooters-and-e-bikes', 'commuter-gear-checklist'],
    products: ['gaciron-raptor-3000-bike-front-light', 'cycplus-a8-electric-air-pump', 'dispatch-carbon-fiber-bicycle-headset-cap'],
  },
];
