// Round-two depth additions (batch B), December 6, 2026. Maker figures were read from the makers' own pages on that date; partner figures are from the linked BikeTested reviews.
const code = 'SEBASTIANBASSOL';

export const depthB = {
  'shimano-vs-sram': {
    sections: [
      {
        heading: 'How to compare two groupsets at the same price',
        paragraphs: [
          'Groupset names are a poor guide on their own, because each maker renames tiers when it launches a new generation. A better method is to write down four things for each bike you are considering and compare those: the number of rear gears, the brake type, whether shifting is mechanical or electronic, and which tier of the ladder the shifters and rear derailleur sit on. Two bikes with the same frame and price but different groupset tiers are usually not equal, and the groupset line on the spec sheet is where that shows.',
          'Check that the whole drivetrain comes from one maker. Complete bikes sometimes mix a name-brand rear derailleur with unbranded shifters or cranks, and the product page may list only the part that sounds best. Our reviews note this when the store does, for example where Eunorau lists a Shimano seven-speed shifter next to a nine-speed freewheel and asks buyers to confirm what is delivered.',
        ],
      },
      {
        heading: 'Shimano parts on the partner bikes we review',
        paragraphs: ['All three bikes below list Shimano drivetrain parts. The figures are the maker-listed values recorded in each review.'],
        table: {
          caption: 'Partner bikes with Shimano drivetrain parts, maker-listed figures',
          headers: ['Bike', 'Drivetrain as listed', 'Brakes', 'Weight', 'Code'],
          rows: [
            ['Ecarpat Velostride 700x35C', 'Shimano 21-speed', 'Disc', '34 lb', code + ', 5% off at hyclinebike.com'],
            ['Hiboy EX11', 'Shimano 1 x 7', 'Dual-piston hydraulic disc, 180 mm rotors', '99.2 lb', code],
            ['Eunorau META275 2.0', 'Shimano 7-speed shifter, 9-speed freewheel listed', 'Hydraulic disc, 180 mm rotors', '68.4 lb', 'EUNORSEBASTIAN60, 2% off at eunorau-ebike.com'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'Buying a first road or hybrid bike and unsure which brand to prefer. Pick the bike that fits and suits your budget first, then check that its groupset is a current tier from either maker. At entry level the brand matters far less than the fit of the frame.',
          'Upgrading a bike you already own. Match your existing parts: shifters, rear derailleur, cassette and chain need to come from the same family and the same number of gears. Our plan-your-bike-upgrades guide covers what to change first.',
          'Planning to train indoors. A direct-drive trainer needs a cassette that matches your bike. The CYCPLUS R200 lists Shimano 8 to 12 speed and SRAM 8 to 11 speed, with SRAM 12-speed needing an XDR hub sold separately, so SRAM 12-speed owners should confirm that detail before they order.',
          'Choosing on budget. The Velostride lists a Shimano 21-speed drivetrain with disc brakes at 34 lb, and the review records its price at about $328, which is the kind of build that lets you spend on fit and tires instead of a prestige groupset name.',
        ],
      },
    ],
    faq: [
      ['Does the groupset matter more than the frame?', 'For most riders the frame fit and tire choice change the ride more than the groupset brand. The groupset tier decides how smooth the shifting is and how much the parts weigh, so compare tiers, not brand names.'],
      ['Do I need electronic shifting?', 'No. Both makers offer mechanical options, and electronic shifting mainly adds cost and a battery to charge. Choose it if you want shifting that needs very little finger effort.'],
      ['Which brand is easier to get serviced?', 'Ask the shop or store. Both Shimano and SRAM parts are widely sold, but availability of a specific part depends on the generation of your groupset.'],
    ],
    sources: [{ name: 'CYCPLUS R200 review', url: 'https://www.cycplus.com/products/r200-smart-trainer?variant=45979103527070' }],
  },

  'bosch-vs-shimano-ebike-motors': {
    sections: [
      {
        heading: 'Three mid-drive e-bikes with maker-listed figures',
        paragraphs: ['The two big motor makers sell through other brands, so the bike page decides what you get. These three partner bikes list mid-drive or torque-sensing systems, with figures from the makers\' pages as recorded in our reviews.'],
        table: {
          caption: 'Mid-drive and torque-sensor e-bikes with a code',
          headers: ['Item', 'Touroll Urbano 3', 'Eunorau URUS 2.0', 'ENGWE P275 SE'],
          rows: [
            ['Motor', '250 W / 36 V mid-drive', '500 W Bafang M600 mid-drive, 48 V', '250 W, torque sensor'],
            ['Torque', 'Up to 70 Nm', 'Up to 120 N·m', '55 Nm'],
            ['Battery', '36 V 13 Ah, 468 Wh, removable', '48 V 17.5 Ah, removable', '36 V 13 Ah, removable'],
            ['Assist ceiling', '25 km/h', '20 mph listed', '25 km/h'],
            ['Brakes', 'Hydraulic disc, 160 mm rotors', 'Four-piston hydraulic, 180/203 mm rotors', 'Hydraulic disc'],
            ['Weight', '25.6 kg', 'About 61.7 lb / 28 kg', '24 kg'],
            ['Code', code + ', 2% off at touroll.com', 'EUNORSEBASTIAN60, 2% off at eunorau-ebike.com', code + ', 10% off'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A commuter or hilly-route rider who wants a torque sensor. The Urbano 3 lists a 250 W mid-drive with a torque sensor and five assist levels capped at 25 km/h, a combination that suits city riding and tends to feel natural because assist follows how hard you pedal.',
          'A trail rider who wants a serious mountain bike. The URUS 2.0 lists a 120 N·m Bafang M600, a 150 mm RockShox Psylo fork, a rear RockShox shock, SRAM NX 1 x 11 gearing and four-piston hydraulic brakes. At about 61.7 lb it is a bike you plan storage around, and the review flags that the page gives conflicting class wording.',
          'A rider who wants a lighter, simpler torque-sensor bike. The P275 SE lists 55 Nm and 24 kg with a Shimano seven-speed drivetrain and 27.5 x 1.95 inch tires, and the review treats its 100 km range as a manufacturer ceiling.',
          'Someone who already knows they want Bosch or Shimano specifically. Look at the bike brand\'s own page for the exact motor model and the dealer who will service it, because the support network is the real difference between systems.',
        ],
      },
      {
        heading: 'Why the service question matters more than a torque number',
        paragraphs: [
          'A motor is only as good as the support behind it. Before you buy any e-bike, ask who services the motor, how a warranty claim works and how long a replacement battery or controller takes to arrive. For a branded mid-drive on a bike from a local dealer, the answer is usually a nearby shop. For a direct-to-consumer bike, it is the store\'s support team and shipping times.',
          'Torque figures are not directly comparable across makers either. Some sellers list peak torque and some list continuous torque, and a few pages, including the Eunorau and Hiboy listings in our reviews, do not state complete test conditions for range. Use the numbers to rank bikes only when they come from the same kind of listing.',
        ],
      },
    ],
    faq: [
      ['Is more torque always better?', 'Not always. More torque helps on steep climbs and with loads, but it also means a heavier motor and a hungrier battery. A 55 to 70 Nm motor is plenty for city commuting.'],
      ['Mid-drive or hub motor for a hilly commute?', 'A mid-drive works through the bike\'s gears, which helps on long steady climbs. A hub motor is simpler. Our mid-drive versus hub motor guide goes through the trade-offs.'],
      ['Can I add a Bosch or Shimano motor to my own bike?', 'These systems are sold as complete systems on bikes built around them. Check each maker\'s site for what is offered for retrofits, as ranges change by generation.'],
    ],
  },

  'wahoo-vs-garmin-bike-computers': {
    sections: [
      {
        heading: 'Wahoo ELEMNT range at a glance',
        paragraphs: ['Wahoo lists three current ELEMNT bike computers. These figures come from Wahoo\'s product pages on December 6, 2026 and are list prices.'],
        table: {
          caption: 'Wahoo ELEMNT range, maker-listed figures',
          headers: ['Model', 'List price', 'Screen', 'Battery life listed', 'Weight listed'],
          rows: [
            ['ELEMNT ACE', '$499.99', '3.8 in', '30 hours', '7.4 oz'],
            ['ELEMNT ROAM 3', '$464.99', '2.8 in', '25 hours', '3.8 oz'],
            ['ELEMNT BOLT 3', '$349.99', '2.3 in', '20 hours', '3.0 oz'],
          ],
        },
      },
      {
        heading: 'Wahoo ELEMNT against the COOSPO CS600',
        paragraphs: ['The COOSPO REALROAD CS600 is the budget option on our site. Its figures come from COOSPO\'s page as recorded in our review.'],
        table: {
          caption: 'Screen, battery and navigation compared',
          headers: ['Item', 'Wahoo ELEMNT ROAM 3', 'COOSPO REALROAD CS600'],
          rows: [
            ['Screen', '2.8 in', '2.4 in color touchscreen'],
            ['Battery life listed', '25 hours', '36 hours (GPS, manufacturer claim)'],
            ['Weight listed', '3.8 oz', '69 g'],
            ['Navigation', 'See Wahoo for map details', 'Offline maps, GPX file needed for routes'],
            ['Price', '$464.99 list', 'See review; code ' + code + ' for 10% off at coospo.com'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A rider who wants a bigger screen for navigation. The ELEMNT ACE lists a 3.8 inch screen and 30 hours of battery, at $499.99, the most expensive of the three. The ROAM 3 at 2.8 inches is the middle choice.',
          'A weight-conscious road rider. The BOLT 3 lists 3.0 oz and a 2.3 inch screen at $349.99, with 20 hours of battery, enough for most single-day rides and many multi-day events if you recharge nightly.',
          'A rider on a budget who still wants maps. The CS600 lists a 2.4 inch color touchscreen, offline maps, five satellite systems and 8 GB of storage, and the review notes the 36 hour GPS figure is a manufacturer claim. Use ' + code + ' for 10% off at coospo.com.',
          'A rider who only needs to record rides. The COOSPO BC107 handles ride recording with GPS and BeiDou and ANT+ sensors, with a listed battery of 28 hours.',
          'An indoor rider using a trainer. A computer is optional on a smart trainer such as the CYCPLUS T2, since training apps read power and cadence directly over ANT+ and Bluetooth.',
        ],
      },
    ],
    faq: [
      ['How long does a bike computer battery last?', 'Makers list battery life under stated conditions. Wahoo lists 20 to 30 hours across its three models, and COOSPO lists 36 hours for the CS600. Real use with the backlight on and navigation running is shorter.'],
      ['Do I need a GPX file for COOSPO navigation?', 'Yes. The CS600 lists offline maps but requires a GPX file for route navigation, so plan how you will create and transfer routes.'],
      ['Can a bike computer read my trainer?', 'Most can pair with a smart trainer over ANT+ or Bluetooth. Check the model\'s sensor list, as the CS600 lists support for smart trainers.'],
    ],
    sources: [{ name: 'Wahoo ELEMNT range', url: 'https://www.wahoofitness.com/' }],
    sourceNote: 'Wahoo figures are list prices and listed specifications from wahoofitness.com, read on December 6, 2026. Garmin is not in the tables; see garmin.com for its current lineup.',
  },

  'what-size-bike-do-i-need': {
    sections: [
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'Between 5 ft 7 in and 6 ft 2 in and shopping for a hybrid. The Ecarpat Velostride lists a 22 inch frame for that range, and no other frame size, so riders outside it should look at other bikes instead of stretching the fit.',
          'Tall and buying an electric bike. The Touroll Urbano 3 lists a 160 to 195 cm recommended rider height on a 17.5 inch frame, and the Eunorau URUS 2.0 lists 17 and 19 inch frames for riders 5 ft 3 in to 6 ft 4 in.',
          'Shorter than average. Check each bike\'s listed minimum. The ANCHEER StreetRider lists 4 ft 7 in to 5 ft 11 in on a folding, step-through design with 14 inch wheels, which is a different fit approach from a full-size frame.',
          'In between sizes on a mountain bike. Choose by reach and standover, test the saddle and bar height, and ask the store about stem swaps. Wide listed ranges, like the Hiboy EX11\'s, can mean a conflicting fit chart, so ask before ordering.',
        ],
      },
      {
        heading: 'Why listed rider heights disagree',
        paragraphs: [
          'The same bike can show two height ranges on one page. In our reviews, Hiboy lists 5 ft 3 in to 6 ft 3 in in one place and 5 ft 3 in to 6 ft 5 in in a geometry chart, and GEBIKE\'s size chart lists 160 to 190 cm while its printed feet-and-inches guidance conflicts. When that happens, trust the measurements (frame size, reach, standover) over the headline range and ask the store which one is right.',
          'Frame size labels are not standard across brands. A 22 inch frame on a hybrid, a 19 inch frame on a mountain e-bike and a medium road frame can all suit the same person. Use the maker\'s chart for the exact model, and measure your inseam and reach so you can compare numbers rather than letters.',
        ],
      },
      {
        heading: 'What to do when the bike arrives',
        steps: [
          'Set the saddle so your leg is almost straight at the bottom of the pedal stroke.',
          'Check that you can stand over the top tube with a gap, in the shoes you will ride in.',
          'Sit with your hands on the bars and elbows slightly bent. If you feel stretched, try a shorter stem or move the saddle forward a little.',
          'Ride a short loop and adjust one thing at a time, so you know which change helped.',
        ],
      },
    ],
    faq: [
      ['Should I size up or down?', 'Choose by reach and standover, not by a wish for a bigger or smaller bike. If you are between sizes, test ride both or ask the store to check the geometry.'],
      ['Does wheel size change what size I need?', 'Wheel size and frame size are separate. A 26 or 27.5 inch wheel can sit on several frame sizes, so use the frame size and the listed rider height.'],
      ['How do I measure my inseam?', 'Stand against a wall in socks with a book between your legs, snug against your crotch, and measure from the book\'s top edge to the floor.'],
    ],
    sources: [{ name: 'ANCHEER StreetRider review', url: 'https://www.ancheer.shop/products/ancheer-streetrider-ebike?variant=48857041338610' }],
  },
};
