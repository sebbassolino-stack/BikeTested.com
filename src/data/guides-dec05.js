// Demand guide, December 5, 2026. Every figure is the maker-listed specification and dated price recorded in the linked BikeTested review.
const on = '2026-12-05';
const eng = 'Use SEBASTIANBASSOL for 10% off at engwe-bikes-eu.com.';

export const guidesDec05 = [
  {
    slug: 'best-folding-ebikes-for-apartments',
    title: 'Best Folding E-Bikes for Apartments (2026)',
    description: 'Folding e-bikes for flats compared by carry weight, folded size, removable battery and store region, with listed prices and reader codes.',
    image: '/images/products/engwe-zip-folding-electric-bike.webp',
    category: 'Buying guide',
    topics: ['electric-bikes'],
    publishedOn: on,
    updatedOn: on,
    answer: 'If you carry the bike up stairs in Europe, choose the ENGWE Zip: 19.4 kg with its battery and 16.9 kg without, listed at €999 on November 28, 2026, or €899.10 with SEBASTIANBASSOL. If you have a lift or ground-floor storage in the US and want the lowest price, the Tomofree T1MAX folds to about 33 × 16 × 24 inches, listed at $499 on October 23, 2026, about $469.06 with SEBASTIANBASSOL.',
    sections: [
      {
        heading: 'Weight, folded size and battery',
        paragraphs: ['Maker-listed figures from our reviews. "Not published" means the product page we reviewed gives no folded size.'],
        table: {
          caption: 'Folding e-bikes reviewed by BikeTested, by store region',
          headers: ['Model and region', 'Listed weight', 'Folded size', 'Battery', 'Listed price', 'With the code'],
          rows: [
            ['ENGWE Zip, EU', '19.4 kg with battery', 'Triple fold, size not listed here', '36V 10Ah, USB-C charging', '€999 (Nov 28)', '€899.10'],
            ['Gebike G01, EU', '23.7 kg', 'Not published', '36V 13.5Ah, removable', '€349.99 (Oct 24)', '€339.99'],
            ['Vakole VT4, EU', '25.7 kg', '87 × 44 × 72 cm', '36V 13Ah, removable, 3.5 kg', '€799 (Dec 2)', '€775.03'],
            ['ENGWE O20 Boost, EU', '26.5 kg', 'Compact fold, size not listed here', '48V 15Ah, internal', '€1,199 (Nov 28)', '€1,079.10'],
            ['Touroll S3, EU', '28.1 kg', '90 × 53 × 71 cm', '36V 13Ah, removable', '€689 (Oct 28)', '€675.22'],
            ['Mooncool POP, US', '67 lb', 'About 34.7 in long', '48V 13.6Ah, removable', '$1,199.99 (Oct 24)', '$1,139.99'],
            ['Tomofree T1MAX, US', '68 to 70 lb', '33.1 × 15.75 × 24.41 in', '20Ah or 22.5Ah, removable', '$499 (Oct 23)', '$469.06'],
          ],
        },
      },
      { heading: 'Carrying upstairs: ENGWE Zip', paragraphs: ['The Zip is the lightest ENGWE EU e-bike we review, with a triple-folding steel frame, 16-inch wheels, hydraulic discs and a 120 kg maximum load. Taking the battery off brings the listed weight to 16.9 kg. ' + eng] },
      { heading: 'Low price with a removable battery: Gebike G01 and Vakole VT4', paragraphs: ['The G01 pairs 14-inch wheels with a removable 13.5Ah battery you can charge indoors. Gebike does not publish folded dimensions, so ask before buying for a tight cupboard. Use SEBASTIANBASSOL for €10 off at gebikeglobal.com.', 'The VT4 publishes both sizes: 87 × 44 × 72 cm folded and 170 × 60 × 102 cm unfolded. Its lockable battery weighs 3.5 kg. Buybestgear sells and ships it in the EU; use BBGBIKETEST3 for 3% off at buybestgear.com.'] },
      { heading: 'Ground-floor storage: O20 Boost, Touroll S3, Mooncool POP and Tomofree T1MAX', paragraphs: ['These fold to save floor space and are heavy to lift. The O20 Boost adds a 75 Nm boost function and a 150 kg load limit. The Touroll S3 lists folded dimensions of 900 × 530 × 710 mm; use SEBASTIANBASSOL for 2% off at Touroll. In the US, use SEBASTIANBASSOL for 5% off at Mooncool and for 6% off at Tomofree.'] },
      { heading: 'Measure before you order', paragraphs: ['Measure the lift car, the hallway turn and the storage spot against the folded size. Add the lift from the street to your door at the listed weight. A removable battery lets the bike stay in a store room while you charge indoors; follow the maker charging instructions and your building rules.'] },
      { heading: 'Pick the right country version', paragraphs: ['EU listings here are sold with EU motor and speed figures, and the US listings are different configurations with higher speeds. Order from the store that ships to your country and check which classes your local rules allow.'] },
    ],
    faq: [
      ['Which folding e-bike here is lightest?', 'The ENGWE Zip, at a listed 19.4 kg with battery and 16.9 kg without.'],
      ['Which have a removable battery?', 'The Gebike G01, Vakole VT4, Touroll S3, Mooncool POP and Tomofree T1MAX list a removable battery. The ENGWE O20 Boost battery is built into the frame.'],
      ['Is there an Engwe discount code?', eng],
    ],
    sources: [
      { name: 'ENGWE Zip, EU store', url: 'https://engwe-bikes-eu.com/products/engwe-zip' },
      { name: 'Vakole VT4 at Buybestgear', url: 'https://www.buybestgear.com/products/vakole-vt4-250w-20-foldable-electric-bike-13ah-step-through-e-bike' },
    ],
    related: ['folding-vs-full-size-ebike', 'best-engwe-folding-ebike-eu'],
    products: ['engwe-zip-folding-electric-bike', 'gebike-g01-compact-folding-electric-bike', 'vakole-vt4-folding-electric-bike', 'engwe-o20-boost-electric-bike', 'touroll-s3-folding-fat-tire-electric-bike', 'mooncool-pop-folding-electric-bike', 'tomofree-t1max-folding-ebike'],
  },
];
