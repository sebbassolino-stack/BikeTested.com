import { addPartnerPlacements } from './partner-guides-dec04.js';
import { guidesNov27 } from './guides-nov27.js';
import { guidesNov28 } from './guides-nov28.js';
import { guidesDec04 } from './guides-dec04.js';
import { guidesDec04b } from './guides-dec04b.js';
import { guidesDec05 } from './guides-dec05.js';
import { guidesBb1 } from './guides-bb-1.js';
import { guidesBb2 } from './guides-bb-2.js';
import { guidesBb3 } from './guides-bb-3.js';
import { guidesBb4 } from './guides-bb-4.js';
import { depthA } from './guides-bb-depth-a.js';
import { depthB } from './guides-bb-depth-b.js';
import { depthC } from './guides-bb-depth-c.js';
// Canonical guide content. Dates are editorial dates, never build timestamps.
export const guides = [
  {
    "slug": "choose-your-first-ebike",
    "title": "How to choose your first electric bike",
    "description": "Start with your route, storage, and riding position. The right motor comes after.",
    "image": "/images/lifestyle.webp",
    "category": "Buying guide",
    "answer": "Choose an electric bike around your regular route, a frame that fits, and a storage plan you can manage. Compare battery capacity, service support, and the complete cost before looking at peak motor power.",
    "sections": [
      [
        "Start with the ride you actually do",
        "Write down your usual distance, the steepest part of the route, and where you will park at each end. Include the trip home. A short errand loop and a long daily commute create very different priorities. Buy for the routine you expect to repeat, then leave room for the occasional longer outing."
      ],
      [
        "Decide how you want to sit",
        "An upright cruiser suits a relaxed pace and a clear view of the road. A more forward position may appeal if you already enjoy a sportier bicycle. Test the reach to the bars, the saddle adjustment, and how confidently you can mount and stop. Frame height recommendations are a starting point, not a complete fit assessment."
      ],
      [
        "Make storage part of the decision",
        "Measure the doorway, lift, hallway, and available floor space. If you will carry the bike, check the actual model weight, not a stripped-down figure. A removable battery can make charging more convenient, but it does not make a large bike compact."
      ],
      [
        "Read the battery specification before the range claim",
        "Watt-hours describe stored energy; a range claim describes a result under particular conditions. Terrain, assistance level, rider load, weather, and speed change the outcome. Plan charging around your own route and leave margin rather than shopping for the largest advertised distance."
      ],
      [
        "Compare the whole ownership cost",
        "Include assembly, a suitable lock, lights, luggage, delivery, and service. Ask who can work on the electronics and how replacement batteries are supplied. A useful local service arrangement can matter more than a small difference in the sticker price."
      ]
    ],
    "publishedOn": "2026-10-19",
    "updatedOn": "2026-11-15",
    "topics": [
      "electric-bikes"
    ],
    "products": ["mooncool-tk2-folding-electric-trike", "mooncool-ft1-fat-tire-electric-trike", "mooncool-pop-folding-electric-bike", "mooncool-tk-pro-electric-trike", "finbike-eb8-electric-bike", "hiknight-h2-pro-off-road-ebike", "ancheer-hummer-electric-bike", "burchda-u8-step-thru-electric-bike", "eunorau-meta275-2-electric-bike", "actbest-cozy-wide-tire-step-through-electric-bike", "lankeleisi-mg740plus-dual-motor-electric-bike", "gebike-g01-compact-folding-electric-bike", "hiboy-ex11-full-suspension-electric-bike", "young-electric-e-scout-pro-electric-bike", "eunorau-urus-2-electric-mountain-bike", "gebike-gt20-fat-tire-electric-bike", "gebike-g02-hybrid-electric-bike", "ancheer-streetrider-electric-bike", "actbest-summit-plus-full-suspension-fat-tire-electric-bike", "happyrun-g100-pro-6000w-electric-bike", "lankeleisi-x3000-max-dual-motor-electric-bike", "eunorau-new-trike-2-electric-trike", "touroll-urbano-3-mid-drive-electric-bike", "ghostcat-f3x-class-2"],
    "related": [
      "torque-sensor-vs-cadence-sensor",
      "mid-drive-vs-hub-motor",
      "ebike-range-explained",
      "best-commuter-electric-bikes"
    ]
  },
  {
    "slug": "road-gravel-or-hybrid",
    "title": "Road, gravel, or hybrid: find your kind of bike",
    "description": "Choose the riding position and terrain that fit your everyday miles.",
    "image": "/images/roadster-v3.webp",
    "category": "Bike basics",
    "answer": "Choose a road bike for a pavement-focused sporting ride, a gravel bike for a mix of surfaces, or a hybrid for a more upright everyday setup. Fit, gearing, and tire clearance matter more than the category name alone.",
    "sections": [
      [
        "Follow your regular route",
        "Start with the surfaces you actually ride. Smooth roads, broken pavement, towpaths, and loose gravel ask different things from tires and riding position. You do not need to buy for the most extreme route you might try once."
      ],
      [
        "Road bikes: a focused riding position",
        "A road bike makes sense when you enjoy purposeful pavement miles and a position that can be more forward. Compare geometry carefully: an endurance model and a race-oriented model can feel quite different even with the same label."
      ],
      [
        "Gravel bikes: room to explore",
        "A gravel setup is worth considering when your routes mix pavement with suitable unpaved stretches. Confirm tire clearance, gearing, and luggage mounts on the actual model. A gravel name does not make every trail appropriate for that bike."
      ],
      [
        "Hybrids: everyday practicality",
        "Flat bars and a more upright layout can suit errands and recreational rides. Consider full-length mudguards, rack compatibility, and serviceable components. Try the controls before buying, especially if you are returning to cycling."
      ],
      [
        "Spend time on fit",
        "Check reach, saddle adjustment, and comfortable control access. Compare sizes by geometry rather than assuming a medium in one brand equals a medium in another. A short test ride can resolve a choice that specification tables cannot."
      ]
    ],
    "publishedOn": "2026-10-19",
    "updatedOn": "2026-10-19",
    "topics": [
      "traditional-bikes"
    ],
    "related": [
      "bike-tire-pressure",
      "belt-drive-vs-chain-drive",
      "step-through-vs-step-over"
    ],
    "products": ["ecarpat-velostride-700x35c-hybrid-bike"]
  },
  {
    "slug": "bike-or-electric-scooter",
    "title": "Electric bike or scooter for your commute?",
    "description": "Storage, surface quality, and luggage decide more than headline speed.",
    "image": "/images/hero.webp",
    "category": "Electric mobility",
    "answer": "Start with the route and storage: an electric bike suits riders who want to pedal and carry cycling luggage, while a scooter may suit a compact last-mile routine. Check the exact model, local access rules, and transport policy before choosing.",
    "sections": [
      [
        "Map the entire door-to-door journey",
        "Include stairs, train platforms, rough surfaces, and the place where the vehicle stays during the day. A compact footprint only helps if you can comfortably carry or roll the actual model."
      ],
      [
        "Think about what you carry",
        "A work bag, groceries, or a change of clothes may make bike rack compatibility useful. Check the approved carrying options and payload on either vehicle rather than improvising a load on the controls."
      ],
      [
        "Inspect the route surface",
        "Small wheels and a standing position create a different experience from a bicycle. Avoid deciding from a smooth showroom floor alone. Look at the pavement you use, and compare tire type, wheel size, and service options."
      ],
      [
        "Confirm access before buying",
        "Local rules and operator policies vary. Check your municipality, workplace, building, and transit provider for the exact vehicle and battery. A high-output electric dirt bike is a separate vehicle-class and access decision from an everyday commuter; a seller's general street-legal statement does not establish permission on your local roads or trails. Keep those requirements alongside the product specification when making a shortlist."
      ],
      ["A seated scooter is its own shortlist", "The Gyroor C2 Max adds a seat and front-and-rear baskets to the scooter decision. We like that layout for riders who want a seated errand setup. Compare its storage footprint and approved carrying limits with a standing scooter or a bike rack: a seat and baskets change daily usefulness, but they do not make the vehicle as compact as every folding last-mile option."]
    ],
    "publishedOn": "2026-10-19",
    "updatedOn": "2026-10-31",
    "topics": [
      "electric-mobility"
    ],
    "products": ["gyroor-c2-max-electric-scooter-with-seat-and-baskets","ausom-gosoul-2-electric-scooter","ekx-x21-max-electric-dirt-bike","leoout-t85-electric-scooter","voltrover-m5-electric-dirt-bike","gyroor-c5-electric-trike","zwheel-d3-d-electric-scooter","actbest-striker-max-awd-moped-ebike","ausom-l2-max-dual-electric-scooter","ausom-k20-pro-dual-motor-electric-scooter","hiboy-s2-pro-electric-scooter","happyrun-g100-pro-6000w-electric-bike","finbike-w3-commuter-electric-scooter","joyor-c10e-electric-scooter"],
    "related": [
      "folding-vs-full-size-ebike",
      "panniers-vs-backpack",
      "ebike-range-explained"
    ]
  },
  {
    "slug": "commuter-gear-checklist",
    "title": "The everyday commuter gear checklist",
    "description": "A considered setup for your bag, your bike, and the journey home.",
    "image": "/images/xpress2.webp",
    "category": "Gear guide",
    "answer": "Build your commuter setup around a properly fitted helmet, useful lights, a suitable lock, weather protection, and a reliable way to carry your bag. Check compatibility with your bike before adding accessories.",
    "sections": [
      [
        "Choose the essentials around your routine",
        "Set out your normal work bag and the equipment you need for a puncture or a change in weather. A repeatable setup is easier to live with than a collection of accessories you rarely use."
      ],
      [
        "Helmet and visibility",
        "Choose a helmet intended for your riding and follow its fitting instructions. Check light mounting points and charging arrangements. Integrated lights still need a routine check; carry a backup if an unlit ride home would leave you stranded."
      ],
      [
        "Make parking practical",
        "Select a lock that suits the location and any insurance requirements. Plan where it attaches to the bike without interfering with cables or wheels. A connected tracking feature is useful information, but physical parking security still matters."
      ],
      [
        "Carry the bag on purpose",
        "A compatible rack and pannier can move weight off your back. Check mounting standards, heel clearance, and the rack load limit. Confirm whether the bag needs its own rain cover."
      ],
      [
        "Weather and roadside basics",
        "Match tools, tubes, and inflation equipment to your wheels and valves. Learn the wheel-removal procedure for your bike, especially around a hub motor. For repairs beyond your comfort level, keep a service contact accessible."
      ]
    ],
    "publishedOn": "2026-10-19",
    "updatedOn": "2026-10-31",
    "topics": [
      "gear-and-tech"
    ],
    "related": [
      "panniers-vs-backpack",
      "presta-vs-schrader",
      "how-to-clean-lube-bike-chain"
    ],
    "products": ["mooncool-tk2-folding-electric-trike", "gyroor-folding-scooter-lock", "gyroor-electric-scooter-handlebar-bag", "the-beam-corky-x-sunglasses-mirror"]
  },
  {
    "slug": "plan-your-bike-upgrades",
    "title": "Plan a better bike upgrade",
    "description": "Start with the problem, check compatibility, and spend where it changes the ride.",
    "image": "/images/roadster-v3.webp",
    "category": "Workshop",
    "answer": "Upgrade the part that solves a specific problem, and verify compatibility before ordering. Tires, contact points, and luggage can change daily usability; batteries, chargers, and braking systems require exact manufacturer-approved compatibility.",
    "sections": [
      [
        "Name the problem first",
        "Write down what you want to change: grip, comfort, carrying capacity, or a worn component. A specific goal is easier to solve than a shopping list based on appearance."
      ],
      [
        "Check dimensions and standards",
        "Record the current part number and the relevant interface. For tires, check wheel diameter, clearance, and the rim requirements. For racks, inspect mounting points and weight limits. Ask the manufacturer when the documentation is unclear."
      ],
      [
        "Keep electrical parts model-specific",
        "Use a battery and charger that the bike manufacturer identifies as compatible with your exact system. A matching plug or voltage label alone does not establish compatibility. Consult the manual and support team before ordering."
      ],
      [
        "Consider service before replacement",
        "A proper adjustment can solve some problems without an upgrade. Budget for installation and setup where needed, and retain the original specification in your maintenance notes."
      ],
      ["Make indoor riding the upgrade", "An indoor trainer can make riding possible when weather or daylight is the barrier. The CYCPLUS T2 and R200 are both direct-drive options for a compatible wheel-off setup, but their buying details differ. The T2 listing for the 11-speed cassette option is $499 and includes an 11–28 cassette; CYCPLUS lists 20% grade simulation, 85 N·m and 17.3 kg. The $399 R200 HG listing is 13.6 kg and lists 19% and 80 N·m, a useful trade if moving or storing the trainer matters more than a little extra maximum grade and torque. Prices were checked October 28, 2026; CYCPLUS specification listings were last checked October 25 for T2 and October 24 for R200, and are not Bike Tested measurements. Both list 130/135 mm quick-release and 142/148 mm thru-axle compatibility, Shimano 8–12 speed and SRAM 8–11 speed; SRAM 12 speed requires a separately sold XDR driver. Confirm your actual axle, cassette speed and included parts before ordering; ask whether the R200 package includes the cassette you need. R200 downhill simulation needs plug-in power. CYCPLUS code acceptance is recorded only for two exact pump variants."]
    ],
    "publishedOn": "2026-10-19",
    "updatedOn": "2026-10-28",
    "topics": [
      "components"
    ],
    "related": [
      "bike-tire-pressure",
      "belt-drive-vs-chain-drive",
      "how-to-clean-lube-bike-chain"
    ],
    "productsIntro": "Compare these trainer reviews for drivetrain fit, cassette requirements and setup tradeoffs.",
    "productsCta": false,
    "sourceNote": "CYCPLUS T2 specifications checked October 25, 2026; R200 specifications checked October 24, 2026. Exact selected variants and listed prices were checked October 28, 2026.",
    "products": ["cycplus-t2-bldc-direct-drive-smart-trainer", "cycplus-r200-smart-trainer"],
    "sources": [
      {
        "name": "CYCPLUS T2 Smart Trainer",
        "url": "https://www.cycplus.com/products/cycplus-t2-bldc-motor-drive-smart-trainer?variant=43398676086942"
      },
      {
        "name": "CYCPLUS R200 Smart Trainer",
        "url": "https://www.cycplus.com/products/r200-smart-trainer?variant=45979103527070"
      }
    ]
  },
  {
    "slug": "choose-a-cycling-computer",
    "title": "Do you need a cycling computer?",
    "description": "Navigation, ride data, and the case for keeping your cockpit simple.",
    "image": "/images/lifestyle.webp",
    "category": "Cycling technology",
    "answer": "A cycling computer makes sense if you regularly need dedicated navigation, sensor data, or long-ride recording. For occasional familiar rides, your existing bike display or phone may already cover what you need.",
    "sections": [
      [
        "Choose the job before the device",
        "Decide whether you need turn-by-turn navigation, training data, route recording, or simply a visible clock. The answer should determine the features you pay for."
      ],
      [
        "Check the ecosystem",
        "Confirm compatibility with the sensors and services you already use. Look for the actual connection protocols, route import options, and data export format, rather than assuming every device works together."
      ],
      [
        "Think about the cockpit",
        "Check mount compatibility, screen readability, and whether you can operate the controls in your riding gloves. Consider charging and how the unit fits around your lights, phone, and bell."
      ],
      [
        "Keep a workable backup",
        "Know how you will navigate if a battery runs out or a route fails to load. Save essential directions and a way to get home. Useful technology should make the ride easier to manage."
      ]
    ],
    "publishedOn": "2026-10-19",
    "updatedOn": "2026-10-19",
    "topics": [
      "cycling-technology"
    ],
    "products": ["cycplus-t7-smart-bike", "coospo-realroad-cs600-gps-bike-computer"],
    "related": [
      "ebike-range-explained",
      "commuter-gear-checklist",
      "choose-your-first-ebike"
    ]
  },
  {
    "slug": "torque-sensor-vs-cadence-sensor",
    "title": "Torque sensor vs cadence sensor: which e-bike suits you?",
    "description": "Compare torque and cadence sensors by pedal effort, assistance response, and riding style. Use our test-ride checklist before choosing an e-bike.",
    "category": "E-bike comparisons",
    "topics": [
      "electric-bikes",
      "cycling-technology"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-22",
    "answer": "A torque sensor responds to how hard you pedal; a cadence sensor detects pedal rotation and helps trigger assistance according to the bike’s programming. We would start with torque sensing for a connected pedaling feel, and try cadence sensing if low-effort cruising is the priority. The controller matters as much as the sensor label.",
    "sections": [
      {
        "heading": "The difference is what the bike measures",
        "paragraphs": [
          "Torque describes turning force at the pedals. Cadence describes the rate of rotation. A torque-sensing system can respond to extra pressure from your legs, while a cadence-based system recognizes that the cranks are turning. Both still depend on the selected assistance level and the manufacturer’s control software.",
          "That distinction is useful when shopping, but it is not a quality score. Two bikes with torque sensors can respond differently at low speed. Likewise, a well-tuned cadence system should not be judged by the least refined example you have tried."
        ]
      },
      {
        "heading": "Torque or cadence: a practical comparison",
        "paragraphs": [],
        "table": {
          "caption": "How sensor choices relate to riding priorities",
          "headers": [
            "Priority",
            "Torque sensing",
            "Cadence sensing"
          ],
          "rows": [
            [
              "Pedal input",
              "Measures pedal force",
              "Detects crank rotation"
            ],
            [
              "Changing effort",
              "Can scale assistance with pedal pressure",
              "Response follows the selected mode and controller"
            ],
            [
              "What to try",
              "Gentle starts and changes in pedal pressure",
              "Assistance onset and low-speed control"
            ],
            [
              "Useful question",
              "Does the response match your legs?",
              "Does the assistance feel predictable?"
            ]
          ]
        }
      },
      {
        "heading": "Choose around the effort you want to make",
        "paragraphs": [
          "We would put torque-sensing bikes on the first shortlist for riders returning from a conventional bicycle who want assistance to follow their pedaling. For someone who wants to keep the pedals turning with less emphasis on pushing hard, a cadence option is worth a proper test ride.",
          "Avoid treating this as a fitness or accessibility guarantee. Fit, gearing, motor tuning, and the assistance modes all affect the effort a rider needs. Describe your actual needs to the dealer and try the bike rather than relying on a feature name."
        ]
      },
      {
        "heading": "Use the same short test ride on both bikes",
        "paragraphs": [
          "Start in a clear, permitted area at the lowest useful assistance setting. Compare these actions on each candidate:"
        ],
        "steps": [
          "Set the saddle and controls to a comfortable position, then start gently from a stop.",
          "At a steady speed, change how firmly you press the pedals and notice how assistance responds.",
          "Slow for a turn and check whether the bike is easy to manage without surging.",
          "Stop, restart, and repeat in another assistance mode before deciding."
        ]
      },
      {
        "heading": "Do not confuse sensors, motors, and throttles",
        "paragraphs": [
          "A hub motor can use a torque sensor; a mid-drive can combine several measurements. Motor location does not tell you the sensor type. A throttle is a separate control feature and is not automatically included with either sensor.",
          "For an initial comparison, read the Roadster V3 and XPress2 evaluations, then verify the exact configuration on the manufacturer’s page. We would choose the more comfortable, predictable complete bike over an attractive sensor specification on a poor-fitting frame."
        ]
      }
    ],
    "faq": [
      [
        "Does a torque sensor mean a mid-drive motor?",
        "No. Torque sensors can be used with hub motors as well as mid-drives. Check the motor location and sensor specification separately."
      ],
      [
        "Will torque sensing always give more range?",
        "No. Range also depends on the controller, assistance level, route, load, speed, and battery. A sensor label does not establish a measured efficiency advantage."
      ],
      [
        "Can an e-bike offer both sensor modes?",
        "Some bikes let the rider choose between torque-based and cadence-based response. Confirm the feature and its operation for the exact model."
      ]
    ],
    "sources": [
      {
        "name": "Aventon: torque and cadence sensors",
        "url": "https://www.aventon.com/blogs/aventon_bikes/torque-sensor-vs-cadence-sensor"
      }
    ],
    "related": [
      "mid-drive-vs-hub-motor",
      "ebike-range-explained",
      "choose-your-first-ebike"
    ],
    "products": ["ride1up-roadster-v3", "lectric-xpress2", "finbike-eb8-electric-bike", "eunorau-meta275-2-electric-bike", "lankeleisi-mg740plus-dual-motor-electric-bike", "mooncool-tk-pro-electric-trike", "eunorau-new-trike-2-electric-trike", "touroll-urbano-3-mid-drive-electric-bike"]
  },
  {
    "slug": "mid-drive-vs-hub-motor",
    "title": "Mid-drive vs hub motor e-bikes: how to choose",
    "description": "Understand hub and mid-drive motors, gearing, maintenance, and hill-riding priorities before you choose an electric bike.",
    "category": "E-bike comparisons",
    "topics": [
      "electric-bikes",
      "cycling-technology"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-24",
    "answer": "A hub motor drives a wheel; a mid-drive sends power through the bike’s drivetrain. We would compare mid-drives closely for sustained climbing and changing loads, and include hub-drive bikes for straightforward everyday riding. Choose using the complete bike, local service, and your route rather than motor wattage alone.",
    "sections": [
      {
        "heading": "Where the power enters the bike",
        "paragraphs": [
          "With a hub-drive bike, the motor is located in a wheel. The rider still uses the bicycle’s gears, but those gears do not change the hub motor’s own gearing. With a conventional mid-drive layout, the motor adds power near the cranks and passes it through the drivetrain.",
          "A mid-drive therefore makes gear choice part of managing motor assistance. This is a reason to compare the systems on the route you expect to ride, rather than assuming that a bigger advertised watt figure tells the whole story.",
          "The HiKNiGHT GTX2 is a separate high-output electric dirt-bike example: its seller lists a 5,000W peak mid-drive and a 45 mph maximum. It is not a like-for-like commuter comparison; check rider requirements and permitted off-road access before weighing it against an ordinary e-bike."
        ]
      },
      {
        "heading": "Compare the ownership decisions",
        "paragraphs": [],
        "table": {
          "caption": "Hub and mid-drive shopping considerations",
          "headers": [
            "Question",
            "Hub drive",
            "Mid-drive"
          ],
          "rows": [
            [
              "Where is the motor?",
              "Front or rear wheel hub",
              "Near the cranks"
            ],
            [
              "Does assistance use the bike’s gears?",
              "Not the external rider-selected gears",
              "Generally through the drivetrain"
            ],
            [
              "What should you ask about service?",
              "Motor-wheel removal and electrical connections",
              "Motor-system support and drivetrain care"
            ],
            [
              "What decides the purchase?",
              "Fit, response, route and support",
              "Fit, response, route and support"
            ]
          ]
        }
      },
      {
        "heading": "Hills make gearing worth understanding",
        "paragraphs": [
          "For repeated climbs, ask the dealer to demonstrate suitable gears and assistance settings. With a mid-drive, shifting appropriately can help keep the system working in its intended operating range. Learn the manufacturer’s shifting guidance and ease pedal load as instructed instead of forcing changes under heavy drive.",
          "That does not make every mid-drive the right purchase or every hub bike unsuitable for a hill. Climb length, load, available gears, motor design, and cooling all matter. Ask about the specific hill and intended cargo rather than asking for the “most powerful” bike."
        ]
      },
      {
        "heading": "Think through a puncture and a service visit",
        "paragraphs": [
          "Imagine getting a rear-wheel puncture on the way to work. A rear hub motor adds model-specific electrical and axle details to wheel removal. A mid-drive leaves the motor out of the wheel, but still requires you to understand the bike’s axle and brake setup. Neither is a substitute for learning the actual procedure.",
          "Ask who can diagnose the electronics, whether the shop supports that drive system, and how replacement parts are supplied. A good service plan is more useful than choosing a system that nobody convenient can maintain."
        ]
      },
      {
        "heading": "Our shopping order",
        "paragraphs": [
          "We recommend comparing fit and route needs first, assistance behavior second, and ownership support third. Only then compare the equipment and complete delivered price. If one bike is awkward to park or carry, its motor advantage may not improve your daily routine.",
          "The electric bikes in our current review directory provide a starting point for hub-drive shopping. Use the motor distinction to ask better questions, then compare the actual frames, brakes, batteries, and assistance settings."
        ]
      }
    ],
    "faq": [
      [
        "Is a 250W mid-drive weaker than a 750W hub motor?",
        "The labels alone cannot answer that. Rated and peak power, gearing, torque, controller behavior, and the intended use differ. Compare like-for-like specifications and the actual ride."
      ],
      [
        "Does a mid-drive require shifting?",
        "Most geared mid-drive bikes benefit from appropriate gear selection. Some systems add automatic shifting, but compatibility and behavior are model-specific."
      ],
      [
        "Which type is better for commuting?",
        "Either can work. Choose around your route, fit, service access, storage, and the assistance response you prefer."
      ]
    ],
    "sources": [
      {
        "name": "Bosch eBike Systems: drive units",
        "url": "https://www.bosch-ebike.com/ca/products/drive-units/"
      },
      {
        "name": "Bosch eBike Systems: integrated gear shifting",
        "url": "https://www.bosch-ebike.com/en/products/eshift"
      }
    ],
    "related": [
      "torque-sensor-vs-cadence-sensor",
      "ebike-range-explained",
      "choose-your-first-ebike"
    ],
    "products": ["ride1up-roadster-v3", "lectric-xpress2", "hiknight-h2-pro-off-road-ebike", "lankeleisi-mg740plus-dual-motor-electric-bike", "lankeleisi-x3000-max-dual-motor-electric-bike", "mooncool-tk-pro-electric-trike", "hiknight-gtx2-electric-dirt-bike", "touroll-urbano-3-mid-drive-electric-bike"]
  },
  {
    "slug": "belt-drive-vs-chain-drive",
    "title": "Belt drive vs chain drive bikes: which should you buy?",
    "description": "Compare bicycle belt and chain drives by cleaning, gearing, service, and everyday practicality. Know what a belt conversion actually involves.",
    "category": "Bike comparisons",
    "topics": [
      "traditional-bikes",
      "electric-bikes",
      "components"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-21",
    "answer": "A belt drive suits riders who value a clean drivetrain without routine chain lubrication. A chain drive suits shoppers who want familiar servicing and a broad choice of derailleur gearing. We would buy the drivetrain as part of a compatible complete bike, rather than assuming a belt is a simple replacement for a chain.",
    "sections": [
      {
        "heading": "Start with the routine you will keep",
        "paragraphs": [
          "Think about where you park and how often you want to work on the bike. A commuter who stores a bicycle next to office clothes may value a drivetrain without chain oil. A rider who already cleans and checks a chain may prefer familiar tools and parts.",
          "Neither option removes the need to care for the rest of the bicycle. Tires, brakes, wheels, and bearings still need attention, and the drivetrain itself still needs inspection. Low maintenance is a useful goal; no maintenance is a poor buying assumption."
        ]
      },
      {
        "heading": "Compare the complete systems",
        "paragraphs": [],
        "table": {
          "caption": "Belt and chain drive ownership priorities",
          "headers": [
            "Decision",
            "Belt drive",
            "Chain drive"
          ],
          "rows": [
            [
              "Routine lubrication",
              "Bicycle belts such as Gates do not need chain lube",
              "Requires suitable lubrication and cleaning"
            ],
            [
              "Gearing to check",
              "Often single-speed, hub gears or a gearbox",
              "Single-speed, derailleur or hub-gear options"
            ],
            [
              "Replacement planning",
              "Exact belt length, sprockets and system matter",
              "Correct speed/system compatibility still matters"
            ],
            [
              "Conversion question",
              "Frame and tensioning compatibility required",
              "Do not assume a belt-compatible frame"
            ]
          ]
        }
      },
      {
        "heading": "A belt is not a universal chain replacement",
        "paragraphs": [
          "A conventional endless bicycle belt needs a way to fit into a compatible frame, plus the correct alignment and tension arrangement. A standard chain-drive frame is not automatically suitable. Check the bicycle and drivetrain manufacturer’s documentation before considering a conversion.",
          "We would generally choose a purpose-designed belt bike if that is the ownership experience you want. It gives you a clearer starting point for supported parts and setup than building a shopping list of components around a frame with no published compatibility evidence."
        ]
      },
      {
        "heading": "Check the gearing before deciding",
        "paragraphs": [
          "A clean drivetrain is only useful if its gearing suits your ride. Ask how the lowest gear feels on your regular hill and whether the top gear suits your preferred cruising pace. Internal gear hubs, gearboxes, and single-speed setups are different propositions even when all use a belt.",
          "For chain bikes, compare the intended gear range and the system’s service requirements. Do not assume a large number of gears guarantees the right low gear or a better everyday ride."
        ]
      },
      {
        "heading": "Our buying advice",
        "paragraphs": [
          "Choose a belt when avoiding routine chain lubrication solves a real problem in your week, and the complete bike fits your route and service options. Choose a chain when familiar servicing, component choice, and the available gearing make the ownership plan easier.",
          "Before ordering, ask for the exact drivetrain identification and replacement procedure. Keep a record of the fitted components. That small step is useful years later when a part needs replacing and the original sales page has changed."
        ]
      }
    ],
    "faq": [
      [
        "Do you lubricate a bicycle belt drive?",
        "Gates bicycle belts do not require chain lubricant. Follow the belt manufacturer’s cleaning and handling guidance instead."
      ],
      [
        "Can a belt-drive bike have gears?",
        "Yes. A belt can be paired with compatible internal gearing or a gearbox. Check the complete system and gear range."
      ],
      [
        "Can I put a belt on any bike?",
        "No. Frame access, alignment, tensioning, sprockets and gearing compatibility must all be established. A chain-to-belt swap is not a universal bolt-on upgrade."
      ]
    ],
    "sources": [
      {
        "name": "Gates: bicycle belt drive systems and care",
        "url": "https://www.gates.com/us/en/innovations-and-solutions/urban-mobility-and-powersports-solutions/belt-drive-systems-for-bicycles.html"
      }
    ],
    "related": [
      "how-to-clean-lube-bike-chain",
      "plan-your-bike-upgrades",
      "road-gravel-or-hybrid"
    ],
    "products": []
  },
  {
    "slug": "step-through-vs-step-over",
    "title": "Step-through vs step-over bikes: choose the right frame",
    "description": "Compare step-through and step-over bicycles by mounting, fit, luggage, and storage. Pick the frame that works for your daily riding.",
    "category": "Bike comparisons",
    "topics": [
      "electric-bikes",
      "traditional-bikes"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-12-01",
    "answer": "A step-through frame reduces the height you need to step over when mounting; a step-over frame has a higher top tube. We recommend choosing by comfortable mounting, fit, and the actual bike’s load and rack compatibility. Frame style alone does not determine quality, rider gender, or riding position.",
    "sections": [
      {
        "heading": "The useful distinction is access",
        "paragraphs": [
          "A lower opening can make repeated stops and everyday mounting easier to manage. That can be valuable when carrying a bag or when swinging a leg behind the saddle is inconvenient. A higher top tube may be entirely comfortable for another rider.",
          "Try the movement with the shoes and clothing you actually use. A frame that looks accessible in a studio photograph may still feel awkward if the bike is difficult to hold upright, the bars are too far away, or the saddle cannot be adjusted appropriately."
        ]
      },
      {
        "heading": "A step-through for comfort-first errands",
        "paragraphs": [
          "Consider the Actbest Cozy if you want a low frame opening, an upright riding position and a rear rack for errands. Actbest lists a 17.32-inch step-through height and a bike weight of 72.2 lb. If your commute involves carrying the bike up stairs, start with a lighter option. The Actbest Cozy review below covers the exact U.S. variant, including its fit range and the manufacturer’s speed and class claims."
        ]
      },
      {
        "heading": "Compare the decisions that matter",
        "paragraphs": [],
        "table": {
          "caption": "Practical frame-style comparison",
          "headers": [
            "Check",
            "Step-through",
            "Step-over"
          ],
          "rows": [
            [
              "Mounting movement",
              "Lower frame opening",
              "Higher top tube to clear"
            ],
            [
              "Sizing",
              "Check reach, saddle range and control access",
              "Check reach, saddle range and standover"
            ],
            [
              "Carrying a bag",
              "Try mounting with the intended luggage",
              "Try leg clearance around rear luggage"
            ],
            [
              "Bike carrier",
              "Check frame and rack compatibility",
              "Check frame and rack compatibility"
            ]
          ]
        }
      },
      {
        "heading": "A frame label does not replace a fit check",
        "paragraphs": [
          "Do not assume all step-through bikes are upright or all step-over bikes are sporty. Handlebar height, stem, reach, and saddle position establish the riding position. Likewise, a size name is not a universal measurement across brands.",
          "We would compare the geometry charts and then sit on the likely sizes. Check that you can reach the brakes comfortably, steer without crowding your knees, and start and stop without struggling to manage the bike."
        ]
      },
      {
        "heading": "Luggage changes the mounting question",
        "paragraphs": [
          "A bag or basket behind the saddle can interfere with the way you normally swing a leg over a bike. Test the movement before buying the luggage or choosing a frame. You may find a step-through more convenient, but still need a compatible rack and sensible loading arrangement.",
          "For child seats or other passenger equipment, use only the combinations and load limits specifically supported by the bike and accessory makers. An easy-to-mount frame is not evidence that a passenger setup is approved."
        ]
      },
      {
        "heading": "Storage and transport deserve a test too",
        "paragraphs": [
          "Measure your parking area and check how the bike will be secured on a vehicle carrier. Some carriers require a suitable frame adapter or a different supporting arrangement. Check weight capacity with an e-bike, including the carrier’s per-bike limit.",
          "Our recommendation is simple: pick the frame you can comfortably use on an ordinary day, then compare equipment within that shortlist. The right mounting arrangement earns its value every time you stop, load up, and head out again."
        ]
      }
    ],
    "faq": [
      [
        "Are step-through bikes only for women?",
        "No. The low frame opening is a practical design choice for any rider who prefers it. Choose by fit and comfortable mounting."
      ],
      [
        "Are step-through bikes always heavier?",
        "No universal rule applies. Compare the manufacturer’s listed weight for the exact size and configuration."
      ],
      [
        "Can a step-through bike carry panniers?",
        "Some can. Check rack mounts, rack compatibility, heel clearance, and the supported load on the exact bike."
      ]
    ],
    "sources": [
      {
        "name": "Aventon: step-through and step-over frame designs",
        "url": "https://www.aventon.com/blogs/aventon_bikes/stepthrough-vs-stepover-bikes"
      }
    ],
    "related": [
      "panniers-vs-backpack",
      "folding-vs-full-size-ebike",
      "choose-your-first-ebike"
    ],
    "products": ["aventon-pace-5-rec","mooncool-tk2-folding-electric-trike","hiknight-h2-pro-off-road-ebike","gebike-g03-city-commuter-ebike","burchda-u8-step-thru-electric-bike","actbest-cozy-wide-tire-step-through-electric-bike","ancheer-streetrider-electric-bike","eleglide-t1-step-thru-trekking-electric-bike"]
  },
  {
    "slug": "fat-tire-vs-regular-tire-ebikes",
    "title": "Fat tire vs regular tire e-bikes: what fits your route?",
    "description": "Compare fat-tire and narrower-tire electric bikes for paved commuting, loose surfaces, storage, racks, and replacement tires.",
    "category": "E-bike comparisons",
    "topics": [
      "electric-bikes",
      "components"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-23",
    "answer": "Fat tires offer more air volume and can suit soft surfaces; a narrower commuter tire may be the simpler choice for a mostly paved routine. We would buy for the route, storage, and full bike weight first. Tire width alone does not establish grip, comfort, range, or off-road capability.",
    "sections": [
      {
        "heading": "What “fat tire” actually tells you",
        "paragraphs": [
          "The phrase describes a very wide tire, not a complete bicycle category or a test result. Two fat-tire e-bikes can have different wheels, tread, construction, geometry, and intended uses. The same is true of two bikes described as commuters.",
          "A wider tire gives the design more air volume to work with. Pressure, construction, load, and surface determine how that volume is used. Do not treat a dramatic photograph or a large tire number as a guarantee that a bike will suit a particular trail."
        ]
      },
      {
        "heading": "Compare the route, then the equipment",
        "paragraphs": [],
        "table": {
          "caption": "Shopping priorities by intended use",
          "headers": [
            "Your priority",
            "What to compare",
            "What not to assume"
          ],
          "rows": [
            [
              "Mostly paved commuting",
              "Tread, ride position, full bike weight",
              "The widest tire is always the most comfortable"
            ],
            [
              "Sand or soft ground",
              "Intended use, tire volume and appropriate pressure",
              "Every fat-tire e-bike is approved for every trail"
            ],
            [
              "Carrying and parking",
              "Weight, width and wheel-tray fit",
              "A folding frame makes a wide bike easy to lift"
            ],
            [
              "Replacement parts",
              "Exact tire size and local supply",
              "A similar-looking tire will fit"
            ]
          ]
        }
      },
      {
        "heading": "For pavement, start with the whole ride",
        "paragraphs": [
          "If your regular journey is smooth streets and bike paths, we would compare a conventional commuter setup before choosing very wide tires. Check the saddle, bars, fork, and permitted tire pressures as a package. Those are all part of comfort.",
          "Ask to maneuver the bike through a doorway and around a parking space. A machine that feels manageable while riding can still be inconvenient when you have to move it by hand. Include that part of the routine in the buying decision."
        ]
      },
      {
        "heading": "For loose surfaces, check the intended use",
        "paragraphs": [
          "REI identifies fat tires as an option for snow and sand, but the exact bike still needs to be suitable for where you ride. Check the frame’s intended use and the component makers’ guidance. Access permissions are a separate local question.",
          "Do not assume tread depth alone predicts grip, or that a fat tire is a substitute for suspension. The surface, tire construction, pressure, and the rider’s speed all change the problem. For challenging terrain, get advice tied to the exact bike and route."
        ]
      },
      {
        "heading": "Price the practical extras",
        "paragraphs": [
          "Before choosing, check your pump and gauge, spare tubes or tubeless supplies, lock arrangement, fenders, and any vehicle carrier. Wheel trays and tire straps have their own fit limits. Confirm the model rather than improvising after delivery.",
          "We would choose the narrower or wider setup that makes the whole ownership plan work. If both suit the route, compare fit, service support, and replacement tire availability rather than buying on appearance alone."
        ]
      }
    ],
    "faq": [
      [
        "Do fat tires always make an e-bike more comfortable?",
        "No. Pressure, tire construction, riding position, suspension, and the road surface all matter. Compare the full bike."
      ],
      [
        "Can I fit fat tires to a normal commuter bike?",
        "Usually not without confirming wheel, rim, frame and fork compatibility. A wider tire must fit the complete system, not just share a familiar diameter label."
      ],
      [
        "Do fat-tire e-bikes always have less range?",
        "There is no reliable universal percentage. Compare the actual bike, tires, pressure, battery, assistance settings, and route."
      ]
    ],
    "sources": [
      {
        "name": "REI: how to choose bicycle tires",
        "url": "https://www.rei.com/learn/expert-advice/bike-tires.html"
      },
      {
        "name": "SRAM / Zipp: how to calculate tire pressure",
        "url": "https://www.sram.com/en/zipp/learn/how-to-calculate-tire-pressure"
      }
    ],
    "related": [
      "bike-tire-pressure",
      "folding-vs-full-size-ebike",
      "ebike-range-explained"
    ],
    "products": ["finbike-eb8-electric-bike", "hiknight-h2-pro-off-road-ebike", "young-electric-tire-press-2-ebike-rack", "burchda-u8-step-thru-electric-bike", "hycline-code-bones-fat-tire-set", "actbest-cozy-wide-tire-step-through-electric-bike", "lankeleisi-mg740plus-dual-motor-electric-bike", "hiboy-ex11-full-suspension-electric-bike", "gebike-gt20-fat-tire-electric-bike", "actbest-summit-plus-full-suspension-fat-tire-electric-bike", "happyrun-g100-pro-6000w-electric-bike", "lankeleisi-x3000-max-dual-motor-electric-bike", "eunorau-new-trike-2-electric-trike", "touroll-s3-folding-fat-tire-electric-bike"]
  },
  {
    "slug": "folding-vs-full-size-ebike",
    "title": "Folding vs full-size e-bikes: choose for your whole commute",
    "description": "Decide whether a folding electric bike solves your storage and transport needs. Compare folded dimensions, lifting, fit, and everyday setup.",
    "category": "E-bike comparisons",
    "topics": [
      "electric-bikes",
      "electric-mobility"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-24",
    "answer": "Choose a folding e-bike when its actual folded dimensions and handling solve a storage or transport problem. Choose a full-size bike when you have convenient parking and prefer a simpler daily setup. A folding frame reduces size; it does not automatically make a bike light or easy to carry.",
    "sections": [
      {
        "heading": "Write down the space you need it to fit",
        "paragraphs": [
          "Measure the car opening, closet doorway, elevator, or other tight point in the journey. Include the route into that space, not just the empty floor area. A bike can fit inside a trunk and still be awkward to lift through its opening.",
          "Folded width, height, and length are all relevant. Check whether the published dimensions and weight include racks, fenders, and other equipment. Tern’s specification notes illustrate why the fine print belongs alongside the headline numbers."
        ]
      },
      {
        "heading": "Compare the daily routine",
        "paragraphs": [],
        "table": {
          "caption": "Folding versus full-size bike decisions",
          "headers": [
            "Daily task",
            "Folding bike",
            "Full-size bike"
          ],
          "rows": [
            [
              "Store in a small space",
              "Check the actual folded package",
              "Check upright parking and total footprint"
            ],
            [
              "Carry on stairs",
              "Test lifting the complete bike",
              "Test lifting the complete bike"
            ],
            [
              "Start the ride",
              "Follow the fold and latch checks",
              "No folding joints to reset"
            ],
            [
              "Carry luggage",
              "Verify compatible bags and folded clearance",
              "Verify rack and bag compatibility"
            ]
          ]
        }
      },
      {
        "heading": "Test lifting separately from folding",
        "paragraphs": [
          "Ask to fold the bike, secure it as instructed, and lift it using the manufacturer’s handling points. Try setting it down again. The folded package can be awkward even when the weight looks acceptable on paper.",
          "If the battery is removable, check how removal changes your own carrying routine, and where the battery will travel. Do not infer that an electric folder will handle like a lightweight non-electric folding bike."
        ]
      },
      {
        "heading": "Check the ride you will repeat",
        "paragraphs": [
          "A compact bike still needs an appropriate riding position, usable gears, and controls you can reach. Small wheels, a tall handlepost, and adjustable contact points are design choices to evaluate on the actual bike. They are not enough to predict comfort by themselves.",
          "On a test ride, include a start, a slow turn, and the sort of surface you encounter regularly. If the bike solves your storage problem but makes the daily ride unpleasant, it is worth looking at another folding design or a different storage solution."
        ]
      },
      {
        "heading": "Make a repeatable folding checklist",
        "paragraphs": [
          "Practice the manufacturer’s sequence until it is familiar. Before riding, check the relevant latches, safety catches, seatpost position, and controls. Stop if something will not lock correctly; do not ride on an uncertain hinge.",
          "Confirm current transit or workplace rules for the exact vehicle and battery. A bike that folds is not automatically accepted everywhere. We would choose a folder when it removes a real obstacle, not because it might occasionally be useful to make the bike smaller."
        ]
      }
    ],
    "faq": [
      [
        "Are folding e-bikes lighter than normal e-bikes?",
        "Not necessarily. Compare the exact complete-bike weights and try the folded package in person."
      ],
      [
        "Can every folding e-bike go on a train?",
        "No. Transit providers can have separate rules for folded bicycles, electric vehicles, batteries, time periods, and carriage locations. Check the current operator policy."
      ],
      [
        "Does a folding bike ride like a full-size bike?",
        "That depends on its geometry, wheels, tires, adjustment range, and your fit. Compare specific bikes rather than assuming all folders feel alike."
      ]
    ],
    "sources": [
      {
        "name": "Tern: Link A7 dimensions, weight and specification notes",
        "url": "https://www.ternbicycles.com/en/bikes/474/link-a7"
      },
      {
        "name": "Tern: BYB folding design and portability",
        "url": "https://www.ternbicycles.com/en/news/releases/2023/05/tern-launches-its-smallest-folding-bike-ever"
      }
    ],
    "related": [
      "step-through-vs-step-over",
      "panniers-vs-backpack",
      "bike-or-electric-scooter"
    ],
    "products": ["finbike-eb8-electric-bike", "hiboy-ex6f-foldable-electric-bike", "tomofree-t1max-folding-ebike", "tomofree-r700-electric-bike", "mooncool-pop-folding-electric-bike", "gebike-g01-compact-folding-electric-bike", "ancheer-streetrider-electric-bike", "actbest-summit-plus-full-suspension-fat-tire-electric-bike", "lankeleisi-x3000-max-dual-motor-electric-bike", "eunorau-new-trike-2-electric-trike", "touroll-s3-folding-fat-tire-electric-bike"]
  },
  {
    "slug": "bike-tire-pressure",
    "title": "Bike tire pressure: how to find the right PSI",
    "description": "Find a sensible starting tire pressure using your tire, rim, load, and riding conditions. Learn why maximum PSI is not a universal target.",
    "category": "Maintenance & how-to",
    "topics": [
      "traditional-bikes",
      "electric-bikes",
      "components"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-22",
    "answer": "The right bicycle tire pressure depends on the tire and rim combination, rider and luggage weight, tube or tubeless setup, and surface. Start with the manufacturers’ guidance or a compatible pressure calculator. Stay within all applicable limits; the maximum printed PSI is a limit, not a universal riding target.",
    "sections": [
      {
        "heading": "Gather the details before choosing a number",
        "paragraphs": [
          "Read the tire size and model from the sidewall, identify the wheel or rim, and establish whether the setup uses an inner tube or is tubeless. You also need the approximate load the bike will carry. A generic “road bike” or “e-bike” label leaves too much out.",
          "SRAM’s pressure guide asks about the rider, bike, tire, and rim because these inputs matter. We recommend recording them once in a phone note so the next pressure check begins with the right equipment details."
        ]
      },
      {
        "heading": "Read limits and recommendations differently",
        "paragraphs": [
          "A tire’s maximum marking is not a command to inflate every rider’s tire to that number. The rim can impose a lower maximum or other compatibility limits. Use the applicable guidance for the exact combination, and ask the manufacturers if their requirements are unclear or conflict.",
          "Hookless systems need particular attention to approved tires and pressure limits. Do not borrow a pressure from somebody else’s conventional wheel setup simply because both tires are marked with a similar width."
        ]
      },
      {
        "heading": "Set pressure in a repeatable way",
        "paragraphs": [],
        "steps": [
          "Inspect the tire and wheel for visible damage before inflating. Do not use pressure to compensate for a damaged tire.",
          "Use the manufacturer’s guidance or a calculator that supports your actual setup to choose a starting recommendation.",
          "Attach the correct pump head, inflate with a readable gauge, and check both wheels. Front and rear recommendations may differ.",
          "Remove the pump carefully, close the valve as appropriate, and note the pressure you used.",
          "On subsequent rides, make only suitable adjustments within the equipment guidance and record what changed."
        ]
      },
      {
        "heading": "Avoid a one-number pressure chart",
        "paragraphs": [],
        "table": {
          "caption": "Why two riders may need different pressures",
          "headers": [
            "Input",
            "Why to check it"
          ],
          "rows": [
            [
              "Tire size and casing",
              "Affects the supported setup and pressure recommendation"
            ],
            [
              "Rim and tire compatibility",
              "Establishes fit and applicable pressure limits"
            ],
            [
              "Rider and luggage load",
              "Changes what the tires need to support"
            ],
            [
              "Road or trail surface",
              "Changes the comfort and handling question"
            ],
            [
              "Tube or tubeless",
              "Changes the setup you enter into a calculator"
            ]
          ]
        }
      },
      {
        "heading": "Know when a pressure problem needs attention",
        "paragraphs": [
          "If a tire repeatedly loses pressure, inspect the valve and tire rather than making topping up your only response. Tubeless systems can also need sealant maintenance according to their instructions. A new cut, bulge, unseated bead, or unexplained handling change calls for inspection.",
          "A floor pump is useful at home; a portable pump or inflator is a separate roadside decision. We would prioritize an accurate, readable gauge for the pressures you actually use. A pump capable of a very high pressure is not automatically the best tool for a lower-pressure setup."
        ]
      }
    ],
    "faq": [
      [
        "Should I inflate bike tires to the maximum PSI?",
        "Not automatically. Maximum pressure is a limit, while a suitable riding recommendation depends on your tire, rim, load, and conditions. Respect every applicable limit."
      ],
      [
        "Do front and rear bike tires need the same pressure?",
        "Not always. Load distribution and the recommended setup can produce different front and rear suggestions. Use guidance for your actual combination."
      ],
      [
        "Can I check pressure by squeezing the tire?",
        "A squeeze can reveal an obviously soft tire, but it is not an accurate substitute for a suitable pressure gauge."
      ]
    ],
    "sources": [
      {
        "name": "SRAM / Zipp: how to calculate tire pressure",
        "url": "https://www.sram.com/en/zipp/learn/how-to-calculate-tire-pressure"
      },
      {
        "name": "Zipp road wheel manual: tire compatibility and pressure limits",
        "url": "https://docs.sram.com/en-US/publications/6s97VpCp9fBhUto8eMea31/UM%20-%20ZIPP%20-%20Road%20Wheels"
      }
    ],
    "related": [
      "presta-vs-schrader",
      "fat-tire-vs-regular-tire-ebikes",
      "plan-your-bike-upgrades",
      "best-cycplus-bike-pumps-2026"
    ],
    "products": [
      "cycplus-as2-pro-max-tiny-e-pump",
      "cycplus-as2-ultra-tiny-e-pump",
      "cycplus-a8-electric-air-pump",
      "cycplus-a4-mini-electric-air-pump",
      "hycline-code-bones-fat-tire-set"
    ]
  },
  {
    "slug": "presta-vs-schrader",
    "title": "Presta vs Schrader valves: identify and inflate yours",
    "description": "Identify Presta and Schrader bike valves, choose a compatible pump, and inflate without bending the valve or guessing the pressure.",
    "category": "Maintenance & how-to",
    "topics": [
      "traditional-bikes",
      "electric-bikes",
      "components"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-21",
    "answer": "A traditional Presta valve is narrow and has a small threaded nut at its tip; a Schrader valve is wider and resembles a car-tire valve. Use the matching pump head or a suitable adapter. Identify the valve before buying a tube, and get the tire pressure recommendation separately.",
    "sections": [
      {
        "heading": "Identify the valve before attaching a pump",
        "paragraphs": [],
        "table": {
          "caption": "Common bicycle valve identification",
          "headers": [
            "Feature",
            "Traditional Presta",
            "Schrader"
          ],
          "rows": [
            [
              "Shape",
              "Narrow stem",
              "Wider stem with recessed center pin"
            ],
            [
              "Opening for inflation",
              "Loosen the small tip nut",
              "No Presta-style tip nut to loosen"
            ],
            [
              "Pump connection",
              "Presta-compatible head or suitable adapter",
              "Schrader-compatible head"
            ],
            [
              "Replacement tube check",
              "Correct valve type and stem length",
              "Correct valve type and stem length"
            ]
          ]
        }
      },
      {
        "heading": "The valve does not choose the pressure",
        "paragraphs": [
          "Valve type tells you how to connect the pump. It does not establish how much air belongs in the tire. Check the tire, rim, setup, and intended load before selecting a pressure. The same valve type can appear on very different bicycles.",
          "A pump can also require its own setup. Some heads have separate holes, some use an internal insert, and others adapt automatically. Read the pump instructions rather than forcing a connection because a head appears to fit."
        ]
      },
      {
        "heading": "Inflate a traditional Presta valve",
        "paragraphs": [],
        "steps": [
          "Remove the dust cap if fitted and gently unscrew the small nut at the valve tip. It stays on the stem.",
          "Briefly press the tip to confirm it is free, keeping your hands clear of the wheel’s moving parts.",
          "Attach a compatible pump head straight onto the valve and secure it as the pump instructions specify.",
          "Inflate to the appropriate recommendation while watching the gauge.",
          "Release the pump connection carefully, remove it straight, and gently close the tip nut. Refit the dust cap if used."
        ]
      },
      {
        "heading": "Inflate a Schrader valve",
        "paragraphs": [
          "Remove the dust cap, attach the Schrader-compatible pump head, and secure the connection as instructed. Inflate to the pressure appropriate for the tire and wheel, then release and remove the head. Refit the cap.",
          "If air escapes around the head, stop and reset the connection rather than leaning on the stem. A short hose can make a portable pump easier to position. Avoid side loads that could damage the valve where it meets the tube or rim."
        ]
      },
      {
        "heading": "Fix the mismatch before buying parts",
        "paragraphs": [
          "A Presta-to-Schrader pump adapter can be useful, but it does not make every tube fit every rim. Tube size, rim valve-hole size, valve length, and the system’s requirements still matter. Do not drill a rim to make a replacement tube fit.",
          "We would choose a floor pump that clearly supports the valves you own and a portable option you have actually practiced using. A tool that works in your garage is more valuable than an unfamiliar inflator discovered for the first time beside the road."
        ]
      },
      {
        "heading": "If the pump shows pressure but the tire stays soft",
        "paragraphs": [
          "The valve may not be open, the pump head may be incorrectly configured, or the connection may be blocked. Stop pumping, remove the head, and recheck the instructions and valve. If the stem is damaged or the tire continues losing air, investigate the leak rather than repeatedly forcing the pump."
        ]
      }
    ],
    "faq": [
      [
        "Can one pump work with Presta and Schrader?",
        "Yes, if it has compatible settings, separate fittings, an automatic head, or an appropriate adapter. Confirm the pump’s instructions."
      ],
      [
        "Can I replace a Presta tube with a Schrader tube?",
        "Not without checking the rim, tube size, and valve-hole compatibility. Do not modify a rim to force a mismatch."
      ],
      [
        "Do all narrow bicycle valves open the same way?",
        "No. This guide describes traditional Presta valves. Some newer valve designs use different heads or opening procedures; follow their maker’s instructions."
      ]
    ],
    "sources": [
      {
        "name": "Park Tool: tire and tube removal and installation",
        "url": "https://www.parktool.com/en-us/blog/repair-help/tire-and-tube-removal-and-installation"
      },
      {
        "name": "REI: bike pump and valve compatibility",
        "url": "https://www.rei.com/learn/expert-advice/bike-pumps.html"
      }
    ],
    "related": [
      "bike-tire-pressure",
      "commuter-gear-checklist",
      "plan-your-bike-upgrades"
    ],
    "products": ["cycplus-as2-ultra-tiny-e-pump", "cycplus-a8-electric-air-pump", "cycplus-a4-mini-electric-air-pump"]
  },
  {
    "slug": "how-to-clean-lube-bike-chain",
    "title": "How to clean and lubricate a bike chain",
    "description": "Clean a conventional bicycle chain, apply suitable lubricant, and remove the excess. Includes tools, mistakes to avoid, and e-bike considerations.",
    "category": "Maintenance & how-to",
    "topics": [
      "traditional-bikes",
      "electric-bikes",
      "components"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-21",
    "answer": "For a conventional oiled chain, remove dirt with a suitable cleaner, dry the chain, apply bicycle chain lubricant to the moving links, and wipe away excess. Follow the cleaner and lubricant instructions. A waxed chain or belt needs its own care routine, so identify the drivetrain before starting.",
    "sections": [
      {
        "heading": "Check that this is the right routine",
        "paragraphs": [
          "This guide is for a conventional chain maintained with chain lubricant. Immersion-waxed chains and some drip-wax systems need different preparation and maintenance. A belt drive should not be treated like an oily chain.",
          "Inspect the drivetrain before cleaning. A damaged or worn-out chain will not be repaired by fresh lubricant. If the chain skips, a link is damaged, or you are unsure about wear, resolve that issue rather than expecting a cleaning session to make it safe to ignore."
        ]
      },
      {
        "heading": "Gather a small, practical cleaning kit",
        "paragraphs": [
          "Use bicycle-compatible cleaner, suitable chain lubricant, clean rags, and a brush or chain-cleaning tool. Protect the floor and follow product instructions for ventilation, rinsing, and disposal. Keep chemicals away from braking surfaces and use a controlled application rather than spraying everything around the drivetrain.",
          "Support the bike so it cannot fall. On an e-bike, turn the system off and follow its service guidance. Never use the motor to spin a chain during cleaning. Some drivetrains do not move the chain when you turn the pedals backward; do not force them or improvise around moving parts."
        ]
      },
      {
        "heading": "Clean, dry, lubricate, wipe",
        "paragraphs": [],
        "steps": [
          "Remove loose surface dirt with a rag, keeping fingers away from the places where the chain enters the sprockets.",
          "Apply a suitable cleaner with a brush or chain tool according to its instructions. Clean the drivetrain areas that would immediately transfer dirt back to the chain.",
          "Remove the cleaner or rinse only as directed, then dry the chain before lubrication.",
          "Apply the chosen chain lubricant as instructed, targeting the links rather than flooding the whole bike. Allow the specified penetration or curing time.",
          "Wipe excess lubricant from the outside of the chain. Check that the drivetrain operates correctly before riding."
        ]
      },
      {
        "heading": "Choose a lubricant you will maintain properly",
        "paragraphs": [
          "Match the product to your normal conditions and the routine you can keep. Follow its instructions rather than assuming two products with similar names use the same preparation. If you change between an oil-based system and a wax system, check the new system’s cleaning requirements first.",
          "The useful question is not which bottle promises the longest interval. It is whether you can keep the chain working cleanly through the weather and road conditions you actually encounter. Check it after dirty or wet rides instead of waiting for a fixed mileage rule."
        ]
      },
      {
        "heading": "Mistakes we would avoid",
        "paragraphs": [
          "Do not use chain lubricant as a treatment for a noisy brake, and do not get oil or degreaser on brake pads, rotors, or rim braking surfaces. If contamination occurs or braking changes, stop and follow the brake maker’s service instructions.",
          "More lubricant is not automatically better. A wet exterior collects dirt, while a clean-looking chain can still need attention inside the links. A modest, repeatable routine with the correct product is a better starting point than occasionally soaking the drivetrain and hoping for the best."
        ]
      }
    ],
    "faq": [
      [
        "How often should I clean my bike chain?",
        "It depends on the lubricant, weather, surface, and use. Inspect it regularly and after dirty or wet rides; follow the drivetrain and lubricant instructions."
      ],
      [
        "Do I need to take the chain off to clean it?",
        "Not for every conventional cleaning routine. Use a supported method suitable for your drivetrain and follow the cleaner’s instructions."
      ],
      [
        "Should I lubricate a belt drive like a chain?",
        "No. Gates bicycle belts do not require chain lubricant. Use the belt maker’s care guidance."
      ]
    ],
    "sources": [
      {
        "name": "Park Tool: how to clean and lubricate a chain",
        "url": "https://www.parktool.com/en-us/blog/repair-help/chain-cleaning-with-a-park-tool-chain-scrubber"
      },
      {
        "name": "Gates: bicycle belt drive systems and care",
        "url": "https://www.gates.com/us/en/innovations-and-solutions/urban-mobility-and-powersports-solutions/belt-drive-systems-for-bicycles.html"
      }
    ],
    "related": [
      "belt-drive-vs-chain-drive",
      "commuter-gear-checklist",
      "plan-your-bike-upgrades"
    ],
    "products": []
  },
  {
    "slug": "ebike-range-explained",
    "title": "E-bike range explained: battery size and realistic planning",
    "description": "Understand watt-hours, range claims, and the factors that change an e-bike’s distance. Build a charging plan around your actual route.",
    "category": "E-bike ownership",
    "topics": [
      "electric-bikes",
      "cycling-technology"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-24",
    "answer": "E-bike range has no single reliable miles-per-charge answer. Battery energy, assistance, rider and luggage load, terrain, speed, weather, and battery condition all matter. Compare watt-hours and the stated test conditions, then plan your own route with a reserve rather than treating an advertised maximum as a guarantee.",
    "sections": [
      {
        "heading": "Read watt-hours before comparing range claims",
        "paragraphs": [
          "Watt-hours, written Wh, describe battery energy. Where compatible specifications give voltage and amp-hours, their product gives nominal watt-hours: volts multiplied by amp-hours. A 48V, 10Ah example is 480Wh. This is an arithmetic illustration, not a measured riding result.",
          "A motor’s watt rating describes a different thing. A 500W motor label and a 500Wh battery label are not interchangeable, and neither alone tells you how far the complete bike will travel."
        ]
      },
      {
        "heading": "Why two similar batteries can deliver different trips",
        "paragraphs": [],
        "table": {
          "caption": "Inputs that affect an e-bike range estimate",
          "headers": [
            "Input",
            "What to record for your own route"
          ],
          "rows": [
            [
              "Assistance and effort",
              "Which modes you use and how you pedal"
            ],
            [
              "Total load",
              "Rider, bike and carried equipment"
            ],
            [
              "Route",
              "Distance, hills, stops and surface"
            ],
            [
              "Conditions",
              "Temperature and wind"
            ],
            [
              "Battery",
              "Capacity, age, condition and starting charge"
            ]
          ]
        }
      },
      {
        "heading": "Use a range assistant as a planning aid",
        "paragraphs": [
          "A model that accepts your route and setup can help reveal which inputs matter. Bosch’s range assistant explicitly describes its outputs as estimates, not guaranteed distances. Use the appropriate drive system and realistic settings instead of choosing the most favorable combination.",
          "We would compare a normal day and a less favorable day. Add luggage if you carry it, consider the journey home, and include a detour or charging gap. The purpose is a workable routine, not the largest number a calculator can produce."
        ]
      },
      {
        "heading": "Build your own route record",
        "paragraphs": [
          "Begin with a manageable ride and a practical way home. Record the route, starting and finishing battery indication, assistance settings, load, and conditions. Repeat before drawing conclusions. A display’s percentage is useful feedback, but it should not be treated as a laboratory energy measurement.",
          "Use those observations to refine how much reserve you want. A commute with dependable charging at both ends is a different decision from an outing where the next outlet is uncertain. Do not wait until the battery is nearly empty to learn how the bike behaves without assistance."
        ]
      },
      {
        "heading": "Shop for a charging arrangement, not just a big battery",
        "paragraphs": [
          "Check whether the battery can be removed, where it can be charged under the manufacturer’s guidance, and whether replacements are supported. A higher-capacity option may be attractive, but it also has to fit the bike and your storage plan.",
          "Read our current bike specifications as manufacturer claims, not a promise that one model will exceed another on your route. We would choose a bike with suitable fit, sufficient route margin, and an easy charging routine over one selected solely for its headline distance."
        ]
      }
    ],
    "faq": [
      [
        "Does a bigger battery always mean more range?",
        "On the same bike under similar conditions, more usable energy can support a longer ride. Across different bikes, efficiency, load, speed, tires, assistance and conditions can change the result."
      ],
      [
        "Can I calculate exact range from watt-hours?",
        "No. Watt-hours describe energy. You also need a realistic estimate of energy used per mile, which changes with the ride."
      ],
      [
        "Is a manufacturer’s “up to” range guaranteed?",
        "No. Read the test conditions and use the figure as context. Your route and riding conditions can produce a different result."
      ]
    ],
    "sources": [
      {
        "name": "Bosch eBike Systems: range assistant and its limitations",
        "url": "https://www.bosch-ebike.com/en/service/range-assistant"
      },
      {
        "name": "Bosch eBike Systems: battery guide",
        "url": "https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Akku_Guide/Akku_Guide_MY21/Bosch-eBike_Akku_Guide_MY21_US_CA.pdf"
      }
    ],
    "related": [
      "cost-to-charge-an-ebike",
      "torque-sensor-vs-cadence-sensor",
      "fat-tire-vs-regular-tire-ebikes"
    ],
    "products": ["aventon-pace-5-rec", "ride1up-roadster-v3", "lectric-xpress2", "finbike-eb8-electric-bike", "hiknight-h2-pro-off-road-ebike", "eunorau-meta275-2-electric-bike", "lankeleisi-mg740plus-dual-motor-electric-bike", "mooncool-tk-pro-electric-trike", "ancheer-streetrider-electric-bike", "actbest-summit-plus-full-suspension-fat-tire-electric-bike", "happyrun-g100-pro-6000w-electric-bike", "touroll-urbano-3-mid-drive-electric-bike"]
  },
  {
    "slug": "cost-to-charge-an-ebike",
    "title": "How much does it cost to charge an electric bike?",
    "description": "Calculate e-bike charging cost from battery watt-hours and your electricity rate. See an illustrative example and why wall energy differs from battery capacity.",
    "category": "E-bike ownership",
    "topics": [
      "electric-bikes",
      "cycling-technology"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-21",
    "answer": "To estimate e-bike charging cost, convert battery watt-hours to kilowatt-hours and multiply by your electricity rate. For example, 500Wh is 0.5kWh; at an assumed $0.20 per kWh, that energy costs $0.10 before charging losses. The electricity drawn from the wall and your actual tariff determine the real bill.",
    "sections": [
      {
        "heading": "Use your bill and your battery label",
        "paragraphs": [
          "Find the battery’s capacity in watt-hours and your electricity price per kilowatt-hour. Use the rate that applies when you charge. If your tariff has different time periods, taxes, or other usage-based charges, include the relevant ones when estimating an incremental cost.",
          "Do not assume a national average is your price. A home tariff, an apartment charging arrangement, and a paid public outlet can have different terms. Fixed monthly charges also do not necessarily increase because you charged a bicycle once."
        ]
      },
      {
        "heading": "Work through the calculation",
        "paragraphs": [],
        "table": {
          "caption": "Illustrative arithmetic, not a measured charging test",
          "headers": [
            "Step",
            "Assumed example"
          ],
          "rows": [
            [
              "Battery energy",
              "500Wh"
            ],
            [
              "Convert to kWh",
              "500 ÷ 1,000 = 0.5kWh"
            ],
            [
              "Assumed electricity rate",
              "$0.20 per kWh"
            ],
            [
              "Capacity-based energy cost",
              "0.5 × $0.20 = $0.10"
            ],
            [
              "Actual wall cost",
              "May be higher because charging is not lossless"
            ]
          ]
        }
      },
      {
        "heading": "A top-up is different from an empty-to-full charge",
        "paragraphs": [
          "If you only replenish part of a battery, you are replacing less energy than its full nominal capacity. However, the displayed charge percentage does not establish an exact wall-energy measurement. Treat a percentage-based calculation as an approximation.",
          "For a more direct answer, a properly rated and compatible plug-in energy meter can measure the charger’s electricity use. Follow the meter and charger instructions, avoid unsuitable extension arrangements, and record the complete charging session rather than reading instantaneous watts alone."
        ]
      },
      {
        "heading": "Estimate the month without pretending to measure it",
        "paragraphs": [
          "Suppose the illustrative 0.5kWh energy amount is replenished on 20 occasions at the same assumed rate. The capacity-only calculation is 10kWh and $2.00 before charging losses. These are worked example inputs, not a claim about a particular bike or household.",
          "Your useful monthly estimate comes from your actual ride pattern and tariff. If you already have measured wall energy, multiply that by the applicable rate rather than adding a guessed efficiency factor. Avoid mixing battery output, charger output, and wall input as if they were identical."
        ]
      },
      {
        "heading": "Keep cost savings separate from charger compatibility",
        "paragraphs": [
          "A cheap replacement charger is not a sensible way to reduce the electricity bill. Use the supplied charger or a replacement from the original manufacturer that is correct for the system. CPSC warns against universal chargers for micromobility batteries.",
          "The arithmetic here is about energy cost, not permission to change charging equipment or procedures. Follow the battery maker’s charging location, temperature, supervision, and storage instructions."
        ]
      },
      {
        "heading": "Remember the rest of ownership",
        "paragraphs": [
          "Electricity is only one part of the budget. Tires, brake service, drivetrain wear, accessories, and eventual battery replacement can affect the ownership decision. Ask about replacement battery support and service before buying, and compare those with your transport needs.",
          "We would use the charging calculation to understand the routine, then make the bike decision around fit, reliable support, and a route you can comfortably repeat."
        ]
      }
    ],
    "faq": [
      [
        "How do I convert battery Wh to kWh?",
        "Divide watt-hours by 1,000. A nominal 600Wh battery corresponds to 0.6kWh of battery energy, before allowing for charging losses at the wall."
      ],
      [
        "Does a 500W motor use 500 watts the whole ride?",
        "No. A motor rating is not a constant electricity-consumption measurement. Assistance and operating conditions vary."
      ],
      [
        "Can I use a universal charger to save money?",
        "Use the supplied charger or an original-manufacturer replacement appropriate for the battery. Do not choose a charger just because its plug fits."
      ]
    ],
    "sources": [
      {
        "name": "Bosch eBike Systems: battery guide",
        "url": "https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Akku_Guide/Akku_Guide_MY21/Bosch-eBike_Akku_Guide_MY21_US_CA.pdf"
      },
      {
        "name": "CPSC: use the supplied charger or an original-manufacturer replacement",
        "url": "https://www.cpsc.gov/About-CPSC/Commissioner/Richard-Trumka/Statement/Commissioner-Trumka-Urges-Consumers-Not-to-Use-%E2%80%9CUniversal%E2%80%9D-Chargers-for-E-bikes-Because-of-Fire-Hazard"
      }
    ],
    "related": [
      "ebike-range-explained",
      "choose-your-first-ebike",
      "plan-your-bike-upgrades"
    ],
    "products": []
  },
  {
    "slug": "panniers-vs-backpack",
    "title": "Panniers vs backpack for bike commuting: what works?",
    "description": "Choose between panniers, a backpack, or a convertible bag for your commute. Check rack fit, heel clearance, weather protection, and carrying off the bike.",
    "category": "Gear & commuting",
    "topics": [
      "gear-and-tech",
      "electric-bikes",
      "traditional-bikes"
    ],
    "image": "/images/lifestyle.webp",
    "publishedOn": "2026-10-21",
    "updatedOn": "2026-10-21",
    "answer": "Choose panniers when you want to carry the load on a compatible bike rack; choose a backpack when your load is modest and frequent off-bike carrying matters. We would start with the bag you already own, then move to panniers if the actual commute exposes a comfort or capacity problem.",
    "sections": [
      {
        "heading": "Pack a normal day before shopping",
        "paragraphs": [
          "Put your laptop, charger, clothes, lunch, lock, and other essentials in one place. Decide what you carry every day and what only appears occasionally. This makes the bag decision concrete and helps avoid paying for capacity you will rarely use.",
          "Consider the trip after the ride as well. A bag that is convenient on the bicycle may be awkward during a walk, a meeting, or a train transfer. The right choice should work from door to door."
        ]
      },
      {
        "heading": "Compare the two carrying routines",
        "paragraphs": [],
        "table": {
          "caption": "Panniers and backpacks for a daily commute",
          "headers": [
            "Question",
            "Panniers",
            "Backpack"
          ],
          "rows": [
            [
              "Where is the load?",
              "On a compatible bike rack",
              "On the rider"
            ],
            [
              "What must fit?",
              "Rack hardware, heel and wheel clearance",
              "Torso, straps, helmet and riding position"
            ],
            [
              "Off-bike use",
              "Check handles or shoulder-carry options",
              "Usually straightforward to carry on foot"
            ],
            [
              "Weather protection",
              "Check the exact bag and closure",
              "Check the exact bag and closure"
            ],
            [
              "Best starting test",
              "Load, attach and pedal slowly",
              "Load, adjust and ride your normal route"
            ]
          ]
        }
      },
      {
        "heading": "For panniers, fit comes before capacity",
        "paragraphs": [
          "Check the rack’s supported load and attachment system, then the bag’s hardware. Mount it as instructed, secure every strap, and make sure nothing can enter the wheel or drivetrain. Rotate the pedals and confirm your heel clears the bag.",
          "The bicycle, rack, and bag can impose different limits. Use the applicable limit for the complete arrangement rather than assuming that a large bag is permission to carry a large load. An e-bike motor does not remove loading or handling constraints."
        ]
      },
      {
        "heading": "For a backpack, check the riding position",
        "paragraphs": [
          "Try the fully packed bag in your normal riding position. Adjust it so it stays secure without restricting your movement or access to controls. Check that it does not interfere with the helmet when you look ahead or over your shoulder.",
          "A short trip with a light bag may work well without new equipment. If you dislike carrying the same load on longer rides, that is a concrete reason to compare panniers. We would make that decision from the routine rather than a bag category’s reputation."
        ]
      },
      {
        "heading": "Weather and laptop protection need separate checks",
        "paragraphs": [
          "Water-resistant fabric, a waterproof construction, and a removable rain cover are different claims. Read the exact bag’s instructions, including how the closure must be used. Keep vulnerable electronics in appropriate internal protection rather than treating any exterior bag as an unconditional guarantee.",
          "Think about the wet bag at the destination too. You may want a place to put it, removable contents, or a liner that makes unpacking simpler. These small details often decide whether the system stays convenient through the week."
        ]
      },
      {
        "heading": "A convertible bag can solve one problem and add another",
        "paragraphs": [
          "A pannier with backpack straps can be useful if the ride is only part of the trip. Test both configurations with your real load, and check how straps and mounting hardware are stowed. The feature only earns its place if switching is easy enough that you will actually do it.",
          "Our recommendation is to choose the least complicated setup that carries your real equipment comfortably and securely. Add a rack or a new bag when it resolves a specific daily problem."
        ]
      }
    ],
    "faq": [
      [
        "Can I ride with just one pannier?",
        "Many panniers are designed for single or paired use, but follow the bike, rack, and bag instructions. Load securely and check how the bike handles before riding in traffic."
      ],
      [
        "Do I need a rack for panniers?",
        "Conventional panniers usually attach to a compatible rack. Other luggage systems exist, so verify the exact bag’s mounting requirements."
      ],
      [
        "Are panniers always waterproof?",
        "No. Weather protection depends on the specific construction, closures, installation, and manufacturer’s rating."
      ]
    ],
    "sources": [
      {
        "name": "REI: how to choose bike racks and bags",
        "url": "https://www.rei.com/learn/expert-advice/bike-bags-racks.html"
      }
    ],
    "related": [
      "commuter-gear-checklist",
      "folding-vs-full-size-ebike",
      "step-through-vs-step-over"
    ],
    "products": []
  },
  {
    "slug": "how-to-choose-a-budget-bike",
    "title": "How to choose a budget bike: hybrid, mountain, fat-tire or folding",
    "description": "Match a lower-cost bike to your route, your height and the care it will need, then check the fit, brakes and assembly before you ride.",
    "image": "/images/hero.webp",
    "category": "Bike basics",
    "answer": "Choose a budget bike by the surface you ride most, then check frame size against your height, the brake type and how much assembly you can do yourself. A hybrid suits pavement and paths, a mountain bike suits dirt and gravel, a fat-tire bike suits sand and snow, and a folding bike suits tight storage and transit.",
    "sections": [
      {
        "heading": "Start with the surface",
        "paragraphs": [
          "Most budget bikes fall into four groups. A hybrid has wider tires than a road bike and an upright position for pavement, bike paths and light gravel. A mountain bike has a suspension fork and knobby tires for dirt and rough ground. A fat-tire bike uses 4 inch tires for sand and snow. A folding bike trades ride quality for storage."
        ]
      },
      {
        "heading": "Check the fit before the price",
        "paragraphs": [
          "Frame size and the listed rider height matter more than the brand. Compare the standover height and reach in the dimensions table with a bike you already ride. A bike that is too big or too small is uncomfortable and harder to control, whatever it costs."
        ]
      },
      {
        "heading": "Look at brakes and gears",
        "paragraphs": [
          "Disc brakes give consistent stopping in wet and dry conditions and are common even on low-cost bikes. A 7-speed or 21-speed drivetrain gives enough range for hills, and a suspension fork adds comfort on rough ground. Treat budget suspension as a comfort feature."
        ]
      },
      {
        "heading": "Plan for assembly",
        "paragraphs": [
          "Many bikes arrive about 85% assembled. You will fit the front wheel, handlebars, saddle and pedals, then check brake alignment, cable tension, bolts and tire pressure. If you are not sure, a local bike shop can inspect the finished bike."
        ]
      },
      {
        "heading": "Compare the examples",
        "paragraphs": [
          "Our reviews cover a hybrid with 700×35C tires, three mountain bikes at different frame sizes, a 24×4 inch fat-tire bike and a 20 inch folding bike. Each lists its wheel size, frame size, rider height, weight and warranty so you can compare like with like."
        ]
      }
    ],
    "publishedOn": "2026-10-27",
    "updatedOn": "2026-10-27",
    "topics": [
      "traditional-bikes"
    ],
    "related": [
      "road-gravel-or-hybrid",
      "bike-tire-pressure",
      "folding-vs-full-size-ebike"
    ],
    "products": [
      "ecarpat-velostride-700x35c-hybrid-bike",
      "zukka-blaze-27-5-mountain-bike",
      "kiapalno-iii-26-mountain-bike",
      "ecarpat-corex-26-full-suspension-mountain-bike",
      "ecarpat-elecony-24x4-fat-tire-bike",
      "zukka-crossroll-20-folding-bike",
      "ecarpat-xr1-26-mountain-bike",
      "ecarpat-cirle-wind-20-kids-bike",
      "ecarpat-arena-20x4-kids-fat-tire-bike",
      "ecarpat-rock-rod-26-youth-mountain-bike"
    ]
  },
  {
    "slug": "scooter-and-bike-accessories-essentials",
    "title": "Lock, cover, mirrors, bag and glasses: scooter and e-bike essentials",
    "description": "The accessories that protect your scooter or e-bike, help you see behind you and keep your essentials close.",
    "image": "/images/lifestyle.webp",
    "category": "Gear guide",
    "answer": "Start with a lock that suits where you park, then add mirrors for seeing behind you, a cover if you store outdoors, a small handlebar bag for essentials and glasses for changing light. Check the fit and mounting standard of each item against your own scooter or e-bike.",
    "sections": [
      {
        "heading": "Lock first",
        "paragraphs": [
          "A lock is the most important accessory for a vehicle you park in public. Choose one that fits where you park, lock the frame to something fixed and keep the keyhole away from the ground. No lock is theft-proof, and your insurer may have its own requirements."
        ]
      },
      {
        "heading": "See behind you",
        "paragraphs": [
          "Mirrors let you judge traffic before a turn. Check that your handlebar has a standard mirror mount and the thread size, adjust the mirrors while stationary and keep looking over your shoulder for blind spots."
        ]
      },
      {
        "heading": "Protect it from weather",
        "paragraphs": [
          "If you store outdoors, a waterproof, UV-coated cover protects against rain, snow, dust and sun. Check that the cover dimensions fit your vehicle, let it dry before covering and use a lock through the cover if it has a lock hole."
        ]
      },
      {
        "heading": "Carry the small things",
        "paragraphs": [
          "A small handlebar bag keeps a phone, wallet and keys within reach. Keep the load light so steering is not affected, and make sure the bag does not block the display, brake levers or lights."
        ]
      },
      {
        "heading": "Protect your eyes",
        "paragraphs": [
          "Glasses with swappable lenses cover sun, overcast and low light. Check which lenses are polarized and whether they suit a helmet and your face."
        ]
      }
    ],
    "publishedOn": "2026-10-27",
    "updatedOn": "2026-10-27",
    "topics": [
      "gear-and-tech",
      "electric-mobility"
    ],
    "related": [
      "commuter-gear-checklist",
      "bike-or-electric-scooter",
      "panniers-vs-backpack"
    ],
    "products": [
      "gyroor-folding-scooter-lock",
      "gyroor-round-rearview-mirrors-e-bike-scooter",
      "gyroor-waterproof-e-bike-scooter-cover",
      "gyroor-electric-scooter-handlebar-bag",
      "gyroor-cycling-sunglasses-5-lens-set",
      "gyroor-combination-bike-chain-lock-2-6-ft",
      "gyroor-waterproof-handlebar-bag-2-4l"
    ]
  },
  {
    "slug": "lights-signals-horn-and-alarm-for-scooters-and-e-bikes",
    "title": "Lights, turn signals, horn and alarm: be seen and be safe on a scooter or e-bike",
    "description": "How to add lights, turn signals, a horn and an alarm to a scooter or e-bike, and what each one does and does not do.",
    "image": "/images/lifestyle.webp",
    "category": "Gear guide",
    "answer": "Start with a front and rear light you can charge easily, add small clip-on lights to be seen from the side, then consider turn signals and a horn if you share roads with traffic. Add an alarm and a chain lock for parking. Check local rules for lights, horns and signals before you buy.",
    "sections": [
      {
        "heading": "A front and rear light first",
        "paragraphs": [
          "A rechargeable headlight and taillight set is the baseline for any ride after dusk. Check how each light mounts to your handlebar and frame, how many modes it has and how you charge it. A listing that states only a battery size, and no brightness figure, calls for a night test before you rely on it."
        ]
      },
      {
        "heading": "Add small lights to be seen",
        "paragraphs": [
          "Small clip-on lights add visibility from the side and back when you attach them to a helmet, bag or frame. They do not light the road, so use them alongside a proper headlight and rear light, and keep spare coin-cell batteries."
        ]
      },
      {
        "heading": "Turn signals and a horn",
        "paragraphs": [
          "A rear light with left and right signals makes a turn clearer to drivers behind you, and a horn gives a stronger warning than a bell. Use hand signals where they are required, check local rules on horns and signals, and sound a horn sparingly."
        ]
      },
      {
        "heading": "Park with an alarm and a lock",
        "paragraphs": [
          "A motion alarm deters a casual theft but does not secure the vehicle, so pair it with a chain or folding lock. Tune the alarm sensitivity so wind or a passing bump does not trigger it, and reset the default code on any combination lock."
        ]
      }
    ],
    "publishedOn": "2026-10-27",
    "updatedOn": "2026-10-27",
    "topics": [
      "gear-and-tech",
      "electric-mobility"
    ],
    "related": [
      "scooter-and-bike-accessories-essentials",
      "commuter-gear-checklist",
      "bike-or-electric-scooter"
    ],
    "products": [
      "gyroor-usb-rechargeable-headlight-and-taillight-set",
      "gyroor-led-safety-light-2-pack-red",
      "gyroor-turn-signals-for-e-bike-scooter",
      "gyroor-electronic-scooter-horn-black",
      "gyroor-anti-theft-alarm-for-scooters-and-e-bikes",
      "gyroor-combination-bike-chain-lock-2-6-ft"
    ]
  },
  {
    "slug": "helmet-and-gloves-for-scooter-and-e-bike-riding",
    "title": "Helmet and gloves for scooter and e-bike riding: how to choose and fit",
    "description": "How to choose and fit an adult or youth helmet and a pair of riding gloves, with standards, sizing and ventilation checks.",
    "image": "/images/lifestyle.webp",
    "category": "Gear guide",
    "answer": "Choose a helmet by measuring your head, matching the size range and checking for a safety label such as CPSC. Add gloves that cushion the palm and knuckles, and check the size chart. Replace a helmet after a crash.",
    "sections": [
      {
        "heading": "Measure first",
        "paragraphs": [
          "Measure around the widest part of the head, just above the eyebrows, and compare it with the size ranges. A helmet should sit level, snug and low on the forehead, with the chin strap fastened so that only a finger fits under it."
        ]
      },
      {
        "heading": "Check the label",
        "paragraphs": [
          "Look for a safety standard on the helmet label, such as the U.S. CPSC bicycle helmet standard. Some listings name a standard and others do not, so confirm the label on the helmet you receive."
        ]
      },
      {
        "heading": "Ventilation and padding",
        "paragraphs": [
          "Vents keep the head cooler on warm commutes, and removable pads are easy to wash. A helmet that you find comfortable is a helmet you will wear."
        ]
      },
      {
        "heading": "Gloves",
        "paragraphs": [
          "Padded gloves protect the hands from scrapes and reduce vibration. Look for a grippy palm, ventilation and, if you use a phone on the bars, touchscreen fingertips. Check the size chart before ordering."
        ]
      }
    ],
    "publishedOn": "2026-10-27",
    "updatedOn": "2026-10-27",
    "topics": [
      "gear-and-tech",
      "electric-mobility"
    ],
    "related": [
      "scooter-and-bike-accessories-essentials",
      "commuter-gear-checklist",
      "bike-or-electric-scooter"
    ],
    "products": [
      "gyroor-adult-e-bike-scooter-helmet-black-medium",
      "gyroor-youth-helmet-black-52-56cm",
      "gyroor-touchscreen-gloves-for-ebike-escooter-large"
    ]
  },
  {
    "slug": "tools-mounts-and-carry-gear-for-scooter-and-e-bike-commuting",
    "title": "Tools, mounts and carry gear for scooter and e-bike commuting",
    "description": "A phone mount, a repair tool, a cargo net, a cup holder and side lights: the small accessories that make a scooter or e-bike commute work.",
    "image": "/images/lifestyle.webp",
    "category": "Gear guide",
    "answer": "Add a phone mount for navigation, a compact repair tool for roadside adjustments, a cargo net for light loads, a cup holder for drinks and lights for side visibility. Check handlebar and tube diameters before buying any mount.",
    "sections": [
      {
        "heading": "Navigation on the bars",
        "paragraphs": [
          "A phone mount should fit your handlebar diameter and your phone size, including its case. Set your route before you ride and use voice prompts so your eyes stay on the road."
        ]
      },
      {
        "heading": "A small repair kit",
        "paragraphs": [
          "A folding multi-tool with Allen keys, wrenches and tire levers covers most roadside adjustments. Check the sizes against your own fasteners, and carry a pump and patches for flats."
        ]
      },
      {
        "heading": "Carry a light load",
        "paragraphs": [
          "An elastic cargo net holds a helmet, bag or small box. Keep loads light and clear of lights, brakes and the folding mechanism, and use a rack or basket for heavier items."
        ]
      },
      {
        "heading": "Drinks and visibility",
        "paragraphs": [
          "A swivel cup holder keeps a bottle within reach, and adhesive LED strips add side visibility. They do not replace a headlight and rear light."
        ]
      }
    ],
    "publishedOn": "2026-10-27",
    "updatedOn": "2026-10-27",
    "topics": [
      "gear-and-tech",
      "electric-mobility"
    ],
    "related": [
      "scooter-and-bike-accessories-essentials",
      "lights-signals-horn-and-alarm-for-scooters-and-e-bikes",
      "commuter-gear-checklist"
    ],
    "products": [
      "gyroor-phone-mount-holder-1s-lock-release",
      "gyroor-repair-tool-kit-for-e-scooters-and-e-bikes",
      "gyroor-cargo-net-for-electric-scooter",
      "gyroor-360-rotation-cup-holder-for-e-bike-scooter",
      "gyroor-led-light-strips-for-scooter-green"
    ]
  },
  {
    "slug": "best-commuter-electric-bikes",
    "title": "Best Commuter E-Bikes of 2026",
    "description": "Compare four BikeTested e-bike reviews by riding position, commute style, and maker-listed price.",
    "image": "/images/lifestyle.webp",
    "category": "Buying guide",
    "answer": "Choose a commuter e-bike around your usual route, the riding position that fits you, and where you will store it. This BikeTested shortlist includes an upright cruiser, a low-profile city bike, a commuter with front suspension, and a folding low-step model.",
    "sections": [
      {
        "heading": "Compare four reviewed commuter bikes",
        "paragraphs": [
          "These picks come from BikeTested reviews in the electric-bikes category. Prices are the maker-listed U.S. amounts checked on November 22, 2026."
        ],
        "table": {
          "caption": "Four commuter e-bikes reviewed by BikeTested",
          "headers": ["Reviewed model", "Best fit in our review", "Maker-listed price"],
          "rows": [
            ["Aventon Pace 5 REC", "Relaxed, upright everyday rides", "$1,599"],
            ["Ride1Up Roadster V3", "A pared-back city commute", "$1,295"],
            ["Lectric XPress2 Commuter", "A daily commute with front suspension", "$1,399"],
            ["Hiboy EX6F Low-Step Foldable", "A folding bike for commuting", "$949.99"]
          ]
        }
      },
      {
        "heading": "Choose the riding position first",
        "paragraphs": [
          "The Pace 5 REC review focuses on an upright cruiser setup. BikeTested describes the Roadster V3 as a conventional-looking city commuter, while the Lectric XPress2 review highlights its front suspension and adjustable assistance settings. The Hiboy EX6F review covers a low-step folding model. Start with the shape and fit you can manage on your daily route, then compare equipment."
        ]
      },
      {
        "heading": "Compare the exact model and configuration",
        "paragraphs": [
          "The manufacturer pages list different equipment across this group. Aventon lists a 733Wh removable battery for the Pace 5 REC; Ride1Up lists a 360Wh removable battery for the Roadster V3; Lectric lists a 672Wh removable battery for the XPress2 Commuter; and Hiboy lists a 48V 14.5Ah battery for the EX6F. Use each model's own review and maker page when comparing range, dimensions, frame choices, and charging."
        ]
      },
      {
        "heading": "Plan for carrying and storage",
        "paragraphs": [
          "Measure the space where the bike will live and include any stairs, doorways, elevators, or vehicle racks on the route. A folding frame may help with storage, but check the complete bike's listed weight and folded dimensions before relying on that advantage. Our first e-bike guide covers the wider fit and ownership decision."
        ]
      }
    ],
    "publishedOn": "2026-11-22",
    "updatedOn": "2026-11-22",
    "topics": ["electric-bikes"],
    "related": [
      "choose-your-first-ebike",
      "folding-vs-full-size-ebike",
      "commuter-gear-checklist"
    ],
    "products": [
      "aventon-pace-5-rec",
      "ride1up-roadster-v3",
      "lectric-xpress2",
      "hiboy-ex6f-foldable-electric-bike"
    ],
    "sources": [
      {"name": "Aventon Pace 5 REC product page", "url": "https://www.aventon.com/products/pace-5-rec-step-through-ebike"},
      {"name": "Ride1Up Roadster V3 product page", "url": "https://ride1up.com/product/roadster-v3/"},
      {"name": "Lectric XPress2 Commuter product page", "url": "https://lectricebikes.com/products/xpress-750-high-step-black-ebike"},
      {"name": "Hiboy EX6F product page", "url": "https://www.hiboy.com/products/hiboy-ex6f-foldable-low-step-electric-bike?variant=46519631053049"}
    ],
    "faq": [
      ["Which commuter e-bike should I compare first?", "Start with the riding position and storage plan that match your route. The Pace 5 REC is the upright cruiser in this shortlist; the Roadster V3 is the more conventional city setup; the XPress2 review highlights front suspension; and the EX6F folds for compact storage."],
      ["Are the prices current?", "The table records the U.S. maker-listed prices checked on November 22, 2026. Each manufacturer's listing can change its model price or configuration."],
      ["Should I choose by advertised range?", "Use range as one comparison point. The reviewed models have different batteries, configurations, and manufacturer range conditions, so compare the exact model specification and the route you expect to ride."],
      ["Do e-bike classes work the same everywhere?", "Local definitions and access rules vary. Check the exact bike's class and speed settings against the rules for the roads and paths you plan to use."]
    ]
  },
  {
    "slug": "best-cycplus-bike-pumps-2026",
    "title": "Best CYCPLUS Bike Pumps of 2026",
    "description": "Compare four BikeTested CYCPLUS pump reviews by carry weight, pressure ceiling, controls, and dated U.S. listing price.",
    "image": "/images/products/cycplus-as2-ultra-tiny-e-pump.webp",
    "category": "Buying guide",
    "answer": "Use SEBASTIANBASSOL for 5% off at CYCPLUS on any of these pumps. Choose around how you carry and use the pump. The AS2 Ultra is the lightest reviewed option at a maker-listed 87 g; the AS2 Pro Max has a larger 205 g body and manufacturer-listed fill references; the A8 is a fuller-featured 461 g pump with a 150 PSI ceiling; and the A4 Mini has an integrated rotating hose. Prices below are dated U.S. variant listings checked October 22 or 24, 2026.",
    "sections": [
      {
        "heading": "Compare four reviewed CYCPLUS pumps",
        "paragraphs": ["These picks are based on the BikeTested reviews and the manufacturer details cited there. Price rows are dated selected-variant listings, not current-price promises."],
        "table": {
          "caption": "Four BikeTested CYCPLUS bike pumps and dated U.S. listing prices",
          "headers": ["Reviewed model", "Best fit in the review", "Listed price and date"],
          "rows": [
            ["CYCPLUS AS2 Ultra", "Light pocket carry; 87 g and a 120 PSI ceiling", "$94.99 · October 24, 2026"],
            ["CYCPLUS AS2 Pro Max", "Roadside use with an integrated display and 205 g body", "$89.99 · October 22, 2026"],
            ["CYCPLUS A8", "A fuller-featured kit pump; 461 g and up to 150 PSI", "$39.99 · October 24, 2026"],
            ["CYCPLUS A4 Mini", "Compact carry with a built-in 180° rotating hose", "$59.99 · October 24, 2026"]
          ]
        }
      },
      {
        "heading": "Choose by where it will ride",
        "paragraphs": ["The AS2 Ultra is the lightest of these reviewed pumps and has the smallest listed body. The AS2 Pro Max is larger but its review records more manufacturer-referenced high-pressure fills on a full charge. The A8 weighs more than either pocket model and is better suited to a pannier, backpack, or home shelf. The A4 Mini keeps its hose attached to the pump, which changes what you need to pack separately."]
      },
      {
        "heading": "Read the pressure and battery details together",
        "paragraphs": ["The A8 review lists a 150 PSI ceiling and four preset modes. The AS2 Ultra, AS2 Pro Max, and A4 Mini reviews list 120 PSI ceilings. A maximum-pressure label is not a target for every tire. Follow the tire and rim limits, and check the manual for hose, valve, charging, and full-charge reference details."]
      },
      {
        "heading": "Compare the two closest pairs",
        "paragraphs": ["BikeTested compares the AS2 Pro Max with the AS2 Ultra and the A8 with the A4 Mini. Read those model comparisons for the differences in carry weight, battery, hose design, and intended kit size."]
      }
    ],
    "publishedOn": "2026-11-21",
    "updatedOn": "2026-12-05",
    "topics": ["gear-and-tech", "cycling-technology"],
    "related": ["commuter-gear-checklist", "presta-vs-schrader", "bike-tire-pressure"],
    "products": ["cycplus-as2-ultra-tiny-e-pump", "cycplus-as2-pro-max-tiny-e-pump", "cycplus-a8-electric-air-pump", "cycplus-a4-mini-electric-air-pump"],
    "productsIntro": "Open each review for the exact model specifications, pressure guidance, and manufacturer sources.",
    "comparisonLinks": [
      {"slug": "cycplus-as2-pro-max-vs-as2-ultra", "title": "CYCPLUS AS2 Pro Max vs AS2 Ultra"},
      {"slug": "cycplus-a8-vs-a4-mini", "title": "CYCPLUS A8 vs A4 Mini: Which Pump?"}
    ],
    "sources": [
      {"name": "CYCPLUS AS2 Ultra product listing", "url": "https://www.cycplus.com/products/as2ultra?variant=45372870623390"},
      {"name": "CYCPLUS AS2 Pro Max product listing", "url": "https://www.cycplus.com/products/tiny-pump-as2-pro-max"},
      {"name": "CYCPLUS A8 product listing", "url": "https://www.cycplus.com/products/cycplus-a8-electric-air-pump?variant=39714726215838"},
      {"name": "CYCPLUS A4 Mini product listing", "url": "https://www.cycplus.com/products/a4-mini-electric-tire-pump?variant=67561506898078"}
    ],
    "sourceNote": "Selected U.S. variant listings checked October 22 or 24, 2026. Manufacturer specifications and fill references are quoted in the individual BikeTested reviews; they are not BikeTested measurements.",
    "faq": [
      ["Which reviewed CYCPLUS pump is lightest?", "The AS2 Ultra review lists 87 g. The AS2 Pro Max is listed at 205 g and the A8 at 461 g; the A4 Mini is listed at 0.46 lb."],
      ["Which pump has the highest listed pressure ceiling?", "The A8 review lists up to 150 PSI. The AS2 Ultra, AS2 Pro Max, and A4 Mini list ceilings of 120 PSI. Use the pressure limit for your exact tire and rim."],
      ["Are the prices current?", "No. The table records selected U.S. variant listings checked October 22 or 24, 2026. The maker can change the listing, price, and package."],
      ["Do the listed fill counts guarantee a result?", "No. The AS2 Ultra and AS2 Pro Max manuals call their full-charge inflation figures experimental reference data. Actual results can vary with tire, starting pressure, charge, and conditions."]
    ]
  }
];
guides.push(...guidesNov27);
guides.push(...guidesNov28);
guides.push(...guidesDec04);
guides.push(...guidesDec04b);
guides.push(...guidesDec05);
guides.push(...guidesBb1);
guides.push(...guidesBb2);
guides.push(...guidesBb3);
guides.push(...guidesBb4);
const bigBrandBacklinks = {
  'choose-a-cycling-computer': 'garmin-edge-alternatives',
  'best-indoor-bike-trainers': 'peloton-bike-alternatives',
  'best-commuter-electric-bikes': 'lectric-xpress-2-alternatives',
  'mid-drive-vs-hub-motor': 'specialized-turbo-alternatives',
  'fat-tire-vs-regular-tire-ebikes': 'rad-power-bikes-alternatives',
  'plan-your-bike-upgrades': 'shimano-vs-sram',
  'bike-tire-pressure': 'tubeless-vs-tubed-bike-tires',
  'choose-your-first-ebike': 'class-1-vs-class-2-vs-class-3-ebikes',
  'how-to-choose-a-budget-bike': 'trek-vs-specialized',
  'road-gravel-or-hybrid': 'what-size-bike-do-i-need',
  'best-electric-dirt-bikes': 'trek-powerfly-alternatives',
  'best-kids-bikes': 'specialized-rockhopper-alternatives',
  'torque-sensor-vs-cadence-sensor': 'aventon-pace-5-vs-ride1up-roadster-v3',
};
const bigBrandBacklinks2 = {
  'plan-your-bike-upgrades': ['shimano-groupsets-explained', 'shimano-105-vs-ultegra'],
  'choose-a-cycling-computer': ['wahoo-vs-garmin-bike-computers'],
  'mid-drive-vs-hub-motor': ['bosch-vs-shimano-ebike-motors'],
  'best-indoor-bike-trainers': ['what-you-need-to-ride-zwift'],
  'how-to-choose-a-budget-bike': ['trek-or-specialized-worth-the-money', 'trek-fx-alternatives-hybrid-bikes-under-500'],
};
for (const [slug, target] of Object.entries(bigBrandBacklinks)) {
  const g = guides.find((entry) => entry.slug === slug);
  if (g) g.related = [target, ...(g.related || []).filter((x) => x !== target)];
}
for (const [slug, targets] of Object.entries(bigBrandBacklinks2)) {
  const g = guides.find((entry) => entry.slug === slug);
  if (g) g.related = [...new Set([...(g.related || []), ...targets])];
}
for (const depth of [depthA, depthB, depthC]) {
  for (const [slug, extra] of Object.entries(depth)) {
    const g = guides.find((entry) => entry.slug === slug);
    if (!g) throw new Error('Missing depth target ' + slug);
    g.sections = [...g.sections, ...(extra.sections || [])];
    g.faq = [...(g.faq || []), ...(extra.faq || [])];
    g.sources = [...(g.sources || []), ...(extra.sources || [])];
    if (extra.sourceNote) g.sourceNote = extra.sourceNote;
  }
}
addPartnerPlacements(guides);
