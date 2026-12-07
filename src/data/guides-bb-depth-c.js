// Round-two depth additions (batch C), December 6, 2026. Maker figures are from the makers' own pages as recorded in the linked BikeTested reviews.
const code = 'SEBASTIANBASSOL';

export const depthC = {
  'lectric-xpress-2-alternatives': {
    sections: [
      {
        heading: 'Lectric XPress2 against the partner picks',
        paragraphs: ['Every figure below is the maker-listed value recorded in our reviews, so each row compares like with like. Range and speed figures are claims made under the maker\'s own conditions.'],
        table: {
          caption: 'Lectric XPress2 and four partner e-bikes, maker-listed figures',
          headers: ['Item', 'Lectric XPress2', 'Eunorau META275 2.0', 'Hiboy EX11', 'GEBIKE G02'],
          rows: [
            ['Motor', '750 W rear hub, 85 Nm', '500 W rear hub, 55 Nm', '750 W rated, 880 W peak, 90 N·m', '250 W nominal, 750 W peak'],
            ['Battery', '672 Wh, removable', '48 V 15 Ah, about 720 Wh', '48 V 18 Ah, 864 Wh', '36 V 13 Ah, lockable, removable'],
            ['Claimed range', 'Up to 60 miles', 'Up to 100 miles with dual batteries', 'Up to 100 miles pedal assist', 'Up to 90 km'],
            ['Brakes', 'Hydraulic disc, 180 mm', 'Hydraulic disc, 180 mm', 'Dual-piston hydraulic, 180 mm', 'Front and rear disc'],
            ['Drivetrain', '8-speed Shimano Altus', 'Shimano 7-speed shifter listed', 'Shimano 1 x 7', 'Shimano five-speed'],
            ['Weight', 'See Lectric', '68.4 lb', '99.2 lb', '52.6 lb'],
            ['Code', 'None', 'EUNORSEBASTIAN60, 2% off', code, code + ', EUR 10 off'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A commuter who likes the XPress2\'s hub-motor, rack-and-fenders approach but wants a code. The META275 2.0 is the closest match on paper: a torque sensor, hydraulic 180 mm discs, front suspension and a removable battery of about 720 Wh. Use EUNORSEBASTIAN60 for 2% off at eunorau-ebike.com. The review records a seven-day return window for unused bikes, so read that before you order.',
          'A rider who wants the biggest battery and the strongest motor. The EX11 lists 864 Wh and 90 N·m, with full suspension and 26 x 4.0 inch tires. At 99.2 lb it is far heavier than a commuter bike, and Hiboy\'s fit and range listings conflict in places, which our review flags.',
          'A rider who wants a lighter, lower-power bike for flat commuting. The GEBIKE G02 lists a 250 W nominal motor, a 25 km/h limit and 52.6 lb, and the review notes its range figures differ between the table and the FAQ. Use ' + code + ' for EUR 10 off at gebikeglobal.com.',
          'Someone who needs a compact bike for a small flat. The ANCHEER StreetRider lists 14 x 2.125 inch wheels, a folding step-through frame and 48.5 lb, though the review says its speed and range figures conflict on the product page. Use ' + code + ' for 5% off at Ancheer.',
        ],
      },
    ],
    faq: [
      ['Is there a discount code for the Lectric XPress2?', 'We do not list a Lectric code. Our partner picks with a code are the Eunorau META275 2.0, the Hiboy EX11, the GEBIKE G02 and the ANCHEER StreetRider.'],
      ['What should I compare first on a commuter e-bike?', 'Motor and battery size, brake type, gear count and weight. Then check how the bike ships and what the return window is.'],
      ['Are range figures reliable?', 'They are maker claims made under stated conditions, and several partner listings state no full test conditions. Use them to rank bikes from the same listing style, not to plan a trip.'],
    ],
    sources: [{ name: 'Eunorau META275 2.0 product page', url: 'https://eunorau-ebike.com/' }],
  },

  'what-you-need-to-ride-zwift': {
    sections: [
      {
        heading: 'The partner hardware, side by side',
        paragraphs: ['Each of the three CYCPLUS products connects over ANT+ and Bluetooth to training apps. Figures are the maker-listed values recorded in our reviews, and CYCPLUS states that its power accuracy figures were not independently measured by us.'],
        table: {
          caption: 'CYCPLUS R200, T2 and T7, maker-listed figures',
          headers: ['Item', 'R200', 'T2', 'T7 smart bike'],
          rows: [
            ['Type', 'Direct-drive, magnetic resistance', 'Direct-drive, BLDC motor, beltless', 'Complete smart bike'],
            ['Maximum power', 'Up to 2,200 W', '2,200 W', 'Sprint output up to 2,200 W'],
            ['Simulated grade', 'Up to 19%', 'Up to 20%', '-10% to +20%'],
            ['Maximum torque', '80 N·m', '85 N·m', '85 N·m motor peak'],
            ['Power accuracy', '±1% claimed', 'Within 1%', '±1% claimed'],
            ['Connectivity', 'ANT+ FE-C and BLE FTMS', 'ANT+ and Bluetooth', 'BLE 5.0, ANT+, ANT+ FE-C and FTMS'],
            ['Weight', '13.6 kg', '17.3 kg', '28 kg'],
            ['Price on our review', '$399 listed', 'See review', '$1,499 listed'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A rider with a road bike who wants the lowest entry price. The R200 lists a direct-drive design at $399, takes Shimano 8 to 12 speed cassettes, and can run self-powered while you pedal. Use ' + code + ' for 5% off at cycplus.com.',
          'A rider who wants a quieter, more refined ride feel. The T2 lists a beltless BLDC motor with virtual inertia simulation, an 11-28T cassette already fitted, and a self-powered mode for warm-ups. Its optional shifter and fan are extras.',
          'Someone with no bike to mount. The T7 is a complete smart bike with eight selectable crank lengths, a 149 mm Q-factor, fit ranges for stack and reach, and 24 virtual gear combinations. At 28 kg it needs a planned training spot.',
          'A rider who wants a screen on the handlebar. Any of these pairs with a phone, tablet or laptop, and a COOSPO computer such as the REALROAD CS600 can also pair with a smart trainer.',
        ],
      },
      {
        heading: 'Setup checklist before your first ride',
        steps: [
          'Confirm your rear axle standard. The R200 and T2 list 130/135 mm quick release and 142 or 148 mm thru-axle.',
          'Confirm your cassette. Shimano 8 to 12 speed and SRAM 8 to 11 speed fit; SRAM 12-speed needs an XDR driver sold separately.',
          'Place the trainer on a firm floor with space for the bike and a power outlet, or use the self-powered mode where listed.',
          'Pair the trainer in the app over ANT+ or Bluetooth, then ride an easy session before a hard one.',
        ],
      },
    ],
    faq: [
      ['Do I need a smart trainer for Zwift?', 'No, but a smart trainer lets the app control resistance and read power. You can also use a power meter or a basic trainer with sensors.'],
      ['Does the T2 need a plug?', 'It has a self-powered mode for warm-ups and runs from 110 to 240 V mains power otherwise.'],
      ['Can I use my bike computer with a trainer?', 'Often yes. Check the computer\'s sensor list; the COOSPO CS600 lists smart trainer support.'],
    ],
    sources: [{ name: 'CYCPLUS T2 review', url: 'https://www.cycplus.com/' }],
  },

  'aventon-pace-5-vs-ride1up-roadster-v3': {
    sections: [
      {
        heading: 'The two bikes against two partner alternatives',
        paragraphs: ['Figures are maker-listed values recorded in our reviews. Aventon and Ride1Up are not partners, so the table shows the brands we do have a code for next to them.'],
        table: {
          caption: 'Aventon Pace 5 REC, Ride1Up Roadster V3, Eunorau META275 2.0 and ENGWE P275 SE',
          headers: ['Item', 'Aventon Pace 5 REC', 'Ride1Up Roadster V3', 'Eunorau META275 2.0', 'ENGWE P275 SE'],
          rows: [
            ['Motor', '750 W hub', '500 W Mivice hub, 50 Nm', '500 W rear hub, 55 Nm', '250 W, 55 Nm'],
            ['Sensor', 'See Aventon', 'Intui-Drive torque sensor', 'Torque sensor', 'Torque sensor'],
            ['Battery', '733 Wh, removable', '360 Wh, removable', 'About 720 Wh, removable', '36 V 13 Ah, removable'],
            ['Claimed range', 'Up to 75 miles', '20 to 40 miles', 'Up to 100 miles, dual batteries', 'Up to 100 km'],
            ['Brakes', 'Hydraulic disc', 'Tektro hydraulic disc', 'Hydraulic disc, 180 mm', 'Hydraulic disc'],
            ['Drivetrain', 'See Aventon', '9-speed chain', 'Shimano 7-speed shifter listed', 'Shimano seven-speed'],
            ['Weight', '60.48 lb', 'See Ride1Up', '68.4 lb', '24 kg'],
            ['Code', 'None', 'None', 'EUNORSEBASTIAN60, 2% off', code + ', 10% off'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'Choosing the Pace 5 REC: you want an upright cruiser riding position, a large 733 Wh battery and a 75 mile claimed range. The review notes the listed 60.48 lb makes stair storage a consideration.',
          'Choosing the Roadster V3: you want a lighter-feeling commuter with a torque sensor and a 9-speed chain. Its 360 Wh battery and 20 to 40 mile claim are the smallest here, so check your daily distance.',
          'Wanting a code on a similar bike. The META275 2.0 pairs a torque sensor with a larger battery than the Roadster, and the P275 SE is the lighter alternative at 24 kg. Use EUNORSEBASTIAN60 for 2% off at eunorau-ebike.com or ' + code + ' for 10% off at engwe.com.',
        ],
      },
    ],
    faq: [
      ['Which has the bigger battery?', 'The Pace 5 REC lists 733 Wh against the Roadster V3\'s 360 Wh.'],
      ['Is a torque sensor worth having on a commuter?', 'It makes assist follow your pedaling effort, which many riders find more natural. Our torque versus cadence sensor guide explains the difference.'],
      ['Is there a code for Aventon or Ride1Up?', 'We do not list one. The partner alternatives with a code are the Eunorau META275 2.0 and the ENGWE P275 SE.'],
    ],
    sources: [{ name: 'ENGWE P275 SE review', url: 'https://www.engwe.com/' }],
  },

  'trek-or-specialized-worth-the-money': {
    sections: [
      {
        heading: 'What the money buys, and what a partner bike costs',
        paragraphs: [
          'A shop-bought Trek or Specialized comes with a local dealer who assembles the bike, fits it, services it and handles warranty claims in person. That support is the main thing you pay for, alongside frame engineering and the maker\'s brand. Check each maker\'s own site for current prices and warranty terms, because both change by model and year.',
          'An online partner bike replaces that service with a lower price and a bike you finish building yourself. Our reviews give the concrete trade: the Ecarpat Velostride lists 85% pre-assembly, a 1-year manufacturer warranty and a 90-day return window, and the review records its price at about $328.',
        ],
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A rider who wants a dealer relationship: fittings, tune-ups and a shop that knows your bike. A Trek or Specialized from a local shop is the straightforward answer.',
          'A rider on a tight budget who can assemble a bike. The Velostride lists a 21-speed Shimano drivetrain, disc brakes and 700x35C tires at 34 lb. Use ' + code + ' for 5% off at hyclinebike.com.',
          'A trail rider on a budget. The Ecarpat Corex 26 lists a front fork and a rear shock, and the Kiapalno III lists a 26 inch mountain frame.',
          'An e-bike shopper. The Touroll Urbano 3 lists a 250 W mid-drive, a torque sensor and 70 Nm, with 2% off using ' + code + ' at touroll.com.',
        ],
      },
    ],
    faq: [
      ['Do Trek and Specialized hold their value better?', 'Established brands often sell on the used market more easily, but prices vary by model and condition. Check current listings for the exact bike.'],
      ['Can I service an online bike myself?', 'Basic tasks like cleaning, lubing and checking tire pressure are straightforward. Our how to clean and lube a bike chain guide covers the first one.'],
      ['Is a cheaper bike unsafe?', 'Not by itself. Check that brakes, wheels and fasteners are set up correctly before riding, and ask a shop to inspect a bike you assembled.'],
    ],
    sources: [{ name: 'Ecarpat Velostride review', url: 'https://hyclinebike.com/' }],
  },

  'peloton-bike-alternatives': {
    sections: [
      {
        heading: 'Which CYCPLUS option fits which home',
        paragraphs: ['Peloton sells a bike with its own classes; these partner options are open hardware that pair with the training app you pick. Figures are the maker-listed values from our reviews.'],
        table: {
          caption: 'CYCPLUS T7, R200 and T2 at a glance',
          headers: ['Item', 'T7 smart bike', 'R200', 'T2'],
          rows: [
            ['Needs your own bike?', 'No', 'Yes', 'Yes'],
            ['Listed price', '$1,499', '$399', 'See review'],
            ['Weight', '28 kg', '13.6 kg', '17.3 kg'],
            ['Maximum rider weight', '120 kg', 'See review', 'See review'],
            ['Fit adjustment', 'Stack 485 to 680 mm, reach 365 to 480 mm', 'Uses your bike', 'Uses your bike'],
            ['Code', code + ', 5% off', code + ', 5% off', code + ', 5% off'],
          ],
        },
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'Sharing the equipment between riders. The T7 lists eight crank lengths from 150 to 175 mm and wide saddle and stack adjustment, which makes switching riders easier.',
          'Already a cyclist. The R200 or T2 lets you use the bike you own, and the T2 adds a beltless BLDC motor with up to 20% simulated grade.',
          'Tight on floor space. The T2 folds to 300 x 257 x 535 mm, and the R200 weighs 13.6 kg.',
          'Wanting to pick your own classes. Open hardware lets you choose any app that supports ANT+ FE-C or FTMS, though you pay for the app on its own.',
        ],
      },
    ],
    faq: [
      ['Is a smart bike better than a trainer?', 'A smart bike needs no setup of your own bike and suits shared use. A trainer is cheaper and uses the bike you already ride.'],
      ['How loud are these?', 'CYCPLUS lists 52 dB for the T7 at 200 W and 90 rpm under stated conditions, a figure we did not measure.'],
      ['Do I need a subscription?', 'The hardware does not. Any training app you choose has its own pricing.'],
    ],
    sources: [{ name: 'CYCPLUS T7 review', url: 'https://www.cycplus.com/products/t7-smart-bike?variant=45853562110110' }],
  },

  'trek-vs-specialized': {
    sections: [
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A rider choosing on dealer proximity. Both brands sell mostly through local shops, so the nearest good shop often decides the brand.',
          'A rider who wants to compare the fit. Use each maker\'s size chart for the exact model and test ride both, since the same size letter fits differently across models.',
          'An e-bike shopper. Trek\'s electric range page lists models such as the FX+ with 28 mph assist, 500 W and up to 50 miles, so check the exact motor and battery on the model you want.',
          'A rider who prefers to spend less. The Velostride, Zukka Blaze and Kiapalno III are lower-priced partner bikes from Hycline; use ' + code + ' for 5% off at hyclinebike.com.',
        ],
      },
      {
        heading: 'What to do before you buy either',
        steps: [
          'List the three things you want the bike for, such as commuting, weekend trail rides or fitness.',
          'Check each maker\'s current lineup and size chart for the models that fit those uses.',
          'Ask the shop about service, fit and what is included.',
          'Test ride at least two sizes if you are between them.',
        ],
      },
    ],
    faq: [
      ['Which brand has better e-bikes?', 'Compare the exact models. Check each maker\'s page for the motor, battery and range of the bike you are weighing.'],
      ['Is there a difference in warranty?', 'Warranty terms depend on the model and country. Check the maker\'s site.'],
    ],
    sources: [{ name: 'Trek electric bikes', url: 'https://www.trekbikes.com/us/en_US/' }],
  },

  'class-1-vs-class-2-vs-class-3-ebikes': {
    sections: [
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A trail rider: Class 1 has the widest trail access in many places, because it has no throttle and assists only while you pedal up to 20 mph.',
          'A rider with hills or heavy starts: Class 2 adds a throttle for starts, and the Eunorau META275 2.0 is listed as Class 2, speed-limited and unlockable with a 20 mph maximum.',
          'A commuter on roads with bike lanes: Class 3 assists to 28 mph, and the Hiboy EX11 lists pedal assist that can switch to 28 mph where permitted.',
          'Someone in the EU or UK: the assist limit is 25 km/h, which matches bikes like the Touroll Urbano 3 and ENGWE P275 SE.',
        ],
      },
      {
        heading: 'Why a class label alone is not enough',
        paragraphs: [
          'A seller\'s class label does not decide the legal status of a bike where you live. Rules differ by state, country and even path, and some pages list a class and a speed that do not agree, as our reviews note for the Eunorau URUS 2.0.',
          'Check three things on any bike: the top speed the motor assists to, whether it has a throttle, and whether the speed limit can be changed in settings. Then check your local rules.',
        ],
      },
    ],
    faq: [
      ['Which class is best for beginners?', 'Class 1 or Class 2 at 20 mph is the common starting point.'],
      ['Do class rules apply outside the US?', 'Many countries use different rules, such as the EU 25 km/h assist limit.'],
    ],
    sources: [{ name: 'Eunorau URUS 2.0 review', url: 'https://eunorau-ebike.com/' }],
  },

  'trek-powerfly-alternatives': {
    sections: [
      {
        heading: 'What Trek lists for the Powerfly+',
        paragraphs: ['Trek\'s Powerfly+ page lists a Bosch motor rated 85 to 120 Nm, batteries up to 800 Wh and 120 or 130 mm of suspension travel, depending on the model. Treat those as a model-range summary and check the exact bike.'],
      },
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A trail rider who wants a mid-drive. The Eunorau URUS 2.0 lists a 500 W Bafang M600 with up to 120 N·m, a 150 mm RockShox Psylo fork and four-piston hydraulic brakes. Use EUNORSEBASTIAN60 for 2% off at eunorau-ebike.com.',
          'A rider on a budget. The Touroll U2 Pro lists 29 x 2.35 inch tires and a Shimano eight-speed. Use ' + code + ' for 2% off at touroll.com.',
          'A rider who wants a heavy-duty off-road build on private land. The H2 Pro lists a seller-claimed 40 mph, which is above common legal limits.',
        ],
      },
    ],
    faq: [
      ['Do these have a Bosch motor?', 'No. The URUS 2.0 lists a Bafang M600.'],
      ['Are they suitable for trails?', 'Check local trail rules for class and speed.'],
    ],
    sources: [{ name: 'Trek Powerfly+', url: 'https://www.trekbikes.com/us/en_US/' }],
  },

  'specialized-turbo-alternatives': {
    sections: [
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A rider who wants a mid-drive: the Touroll Urbano 3. Use ' + code + ' for 2% off at touroll.com.',
          'A rider who wants a lighter torque-sensor bike: the ENGWE P275 SE at 24 kg. Use ' + code + ' for 10% off at engwe.com.',
          'A rider who wants a bigger battery: the META275 2.0 at about 720 Wh. Use EUNORSEBASTIAN60 for 2% off at eunorau-ebike.com.',
          'A rider who wants the most power for the money: the Hiboy EX11 lists 750 W rated, 90 N·m and an 864 Wh battery, though at 99.2 lb it is a very different bike from a road-style Turbo. The review lists the reader code ' + code + '.',
        ],
      },
      {
        heading: 'Four numbers to compare across these bikes',
        table: {
          caption: 'Torque, battery and weight as listed by each maker',
          headers: ['Bike', 'Torque', 'Battery', 'Weight', 'Sensor'],
          rows: [
            ['Touroll Urbano 3', 'Up to 70 Nm', '468 Wh', '25.6 kg', 'Torque, mid-drive'],
            ['ENGWE P275 SE', '55 Nm', '36 V 13 Ah', '24 kg', 'Torque'],
            ['Eunorau META275 2.0', 'Up to 55 Nm', 'About 720 Wh', '68.4 lb', 'Torque'],
            ['Hiboy EX11', '90 N·m', '864 Wh', '99.2 lb', 'Torque'],
          ],
        },
      },
    ],
    faq: [
      ['Are these mid-drive?', 'The Urbano 3 is. The P275 SE and META275 2.0 are hub motors with torque sensors.'],
      ['Which is the lightest of these?', 'The ENGWE P275 SE lists 24 kg and the Urbano 3 lists 25.6 kg. The META275 2.0 is 68.4 lb and the EX11 is 99.2 lb.'],
    ],
    sources: [{ name: 'Touroll Urbano 3 review', url: 'https://touroll.com/' }],
  },

  'rad-power-bikes-alternatives': {
    sections: [
      {
        heading: 'Pick this if you are...',
        paragraphs: [
          'A rider who wants a full-suspension fat-tire bike: the GhostCat F3X. Use BIKETESTED for $50 off at ghostcatbikes.com.',
          'A rider with limited storage: the Tomofree R700 or ANCHEER StreetRider.',
          'A commuter who wants a torque sensor: the Eunorau META275 2.0.',
        ],
      },
    ],
    faq: [
      ['Which is the lightest?', 'The ANCHEER StreetRider lists 48.5 lb.'],
    ],
    sources: [{ name: 'GhostCat', url: 'https://ghostcatbikes.com/' }],
  },
};
