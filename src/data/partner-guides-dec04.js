// Partner placements, December 4, 2026. Specs and dated prices come from the BikeTested reviews linked below.
export function addPartnerPlacements(guides) {
  const guide = guides.find((entry) => entry.slug === 'fat-tire-vs-regular-tire-ebikes');
  if (!guide) throw new Error('Missing fat tire guide');
  guide.sections = [
    ...guide.sections,
    {
      heading: 'Two fat-tire e-bikes from partner stores',
      paragraphs: [
        'The Ridstar MN26 is the full-size choice: 26 × 4 in tires, a 1,500W motor as listed by Ridstar, a removable 48V 20Ah battery and 81.6 lb, for riders 5 ft 7 in to 6 ft 7 in. The US listing was $1,439 on sale on December 2, 2026.',
        'The VICTRIP R6 is the compact moped-style choice: 16 × 4.0 in tires, a 750W rear hub motor with 1,000W peak, a 720Wh battery and 72 lb, for riders 4 ft 9 in to 5 ft 11 in. The US listing was $799 on sale on December 2, 2026.',
        'Both stores are partner links with no code needed. Both bikes list a 28 mph top speed with no e-bike class, so check the rules where you ride.',
      ],
    },
  ];
  guide.products = [...new Set([...(guide.products || []), 'ridstar-mn26-fat-tire-electric-bike', 'victrip-r6-off-road-fat-tire-electric-bike'])];
  guide.updatedOn = '2026-12-04';
}
