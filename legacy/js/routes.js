/* ------------------------------------------------------------------
   routes.js — the game's content layer.

   Each route is a level. Each leg is one drag-and-drop puzzle:
   the player takes a good (which names its origin) and drops it on
   the destination site where archaeologists actually found it.

   Coordinates are real. Dates are given per leg because these
   networks span very different centuries.
   ------------------------------------------------------------------ */

const ROUTES = [
  /* =============================================================== */
  {
    id: 'india',
    name: 'The Roads of Ancient India',
    region: 'South Asia',
    era: 'c. 2600 BCE – 500 CE',
    difficulty: 'Easy — start here',
    blurb:
      'Everything on this route was quarried, dived for or carved within the ' +
      'subcontinent — from the lapis mines of Badakhshan to the conch beds off ' +
      'the far south — and travelled to another part of it.',
    seconds: 195,
    legs: [
      {
        good: 'Lapis Lazuli',
        icon: 'lapis',
        origin: { name: 'Sar-i Sang, Badakhshan (Afghanistan)', lon: 70.81, lat: 36.18 },
        dest: { name: 'Mohenjo-daro', lon: 68.14, lat: 27.33, label: 'Mohenjo-daro' },
        date: 'c. 2600–1900 BCE',
        fact:
          'For thousands of years the mines at Sar-i Sang, high in the Badakhshan mountains, ' +
          'were the ancient world’s only significant source of lapis lazuli. Its deep blue ' +
          'reached the Indus cities, Mesopotamia and Egypt — and the Indus people planted an ' +
          'outpost at Shortugai on the Oxus, close to the route.',
        quiz: {
          q: 'Why is lapis lazuli such a useful tracer of ancient trade?',
          options: [
            'For millennia virtually all of it came from one region — Badakhshan',
            'It can be dated directly by radiocarbon',
            'It survives only in very dry soils',
            'It was mined on every continent',
          ],
          answer: 0,
        },
      },
      {
        good: 'Carnelian Beads',
        icon: 'carnelian',
        origin: { name: 'Rajpipla hills, Gujarat', lon: 73.54, lat: 21.87 },
        dest: { name: 'Harappa', lon: 72.86, lat: 30.63, label: 'Harappa' },
        date: 'c. 2600–1900 BCE',
        fact:
          'Agate and carnelian pebbles from the Gujarat hills fed the Harappan bead industry. ' +
          'Craftworkers drilled beads up to 13 cm long with tapered drills of an exceptionally ' +
          'hard stone — days of work each — then bleached white patterns into the surface with ' +
          'an alkaline paste and heat.',
        quiz: {
          q: 'What made long Harappan carnelian beads so extraordinary?',
          options: [
            'Each took days to drill, and the white patterns needed a specialist etching technique',
            'They were cast from molten glass',
            'They were naturally hollow and needed no drilling',
            'They could only be made in Mesopotamia',
          ],
          answer: 0,
        },
      },
      {
        good: 'Chunar Sandstone Pillar',
        icon: 'pillar',
        origin: { name: 'Chunar quarries, near Varanasi', lon: 82.88, lat: 25.13 },
        dest: { name: 'Lumbini (Nepal)', lon: 83.28, lat: 27.47, label: 'Lumbini' },
        date: '249 BCE',
        fact:
          'Ashoka’s pillars were cut as single monoliths from the sandstone beds at Chunar, ' +
          'polished to a glassy sheen, and hauled hundreds of kilometres to be raised across ' +
          'his empire. The one at Lumbini carries an inscription recording his visit in the ' +
          'twentieth year of his reign, marking the spot as the Buddha’s birthplace.',
        quiz: {
          q: 'What is remarkable about Ashoka’s pillars?',
          options: [
            'Single monoliths quarried in one place, mirror-polished, then moved hundreds of kilometres',
            'Each was carved in place from local rock',
            'They were cast in solid bronze',
            'They were built up from small blocks and mortar',
          ],
          answer: 0,
        },
      },
      {
        good: 'Ivory Carvings',
        icon: 'ivory',
        origin: { name: 'Mathura workshops', lon: 77.67, lat: 27.50 },
        dest: { name: 'Begram (Afghanistan)', lon: 69.30, lat: 34.99, label: 'Begram' },
        date: '1st–2nd c. CE',
        fact:
          'Two rooms at Begram, a Kushan city north of Kabul, were found sealed with Roman ' +
          'glass, Chinese lacquer and hundreds of Indian ivory and bone panels — furniture ' +
          'inlays showing women beneath ornate gateways, carved in a wholly Indian idiom that ' +
          'ties them to workshops between Mathura and the Deccan.',
        quiz: {
          q: 'What was sealed in the same rooms as the Indian ivories at Begram?',
          options: [
            'Roman glass and Chinese lacquer',
            'Only local Afghan cooking pots',
            'Egyptian mummies',
            'Nothing else — the rooms held ivory alone',
          ],
          answer: 0,
        },
      },
      {
        good: 'Sacred Conch Shell',
        icon: 'conch',
        origin: { name: 'Gulf of Mannar', lon: 79.20, lat: 9.00 },
        dest: { name: 'Mahasthangarh, Bengal', lon: 89.34, lat: 24.96, label: 'Mahasthangarh' },
        date: 'c. 300 BCE – 500 CE',
        fact:
          'The sacred conch, Turbinella pyrum, lives only in the warm shallows off south India ' +
          'and Sri Lanka. Bengal’s bangle-makers have cut and turned it for more than two ' +
          'thousand years — so the shells travel almost the length of the subcontinent to reach ' +
          'the workshops, as they still do today.',
        quiz: {
          q: 'Why did conch shell travel from the far south all the way to Bengal?',
          options: [
            'The shell lives only in southern waters, but Bengal’s workshops turned it into bangles',
            'Bengal had no shells of any kind',
            'The shells were carried north as ships’ ballast',
            'Carving was banned in the south',
          ],
          answer: 0,
        },
      },
    ],
  },

  /* =============================================================== */
  {
    id: 'amber',
    name: 'The Amber Road',
    region: 'Europe',
    era: 'c. 1600 BCE – 400 CE',
    difficulty: 'Challenging',
    blurb:
      'For three thousand years, fossil resin from the Baltic shore travelled south ' +
      'to the Mediterranean along river valleys and Alpine passes — and Roman bronze, ' +
      'glass and coin travelled back north.',
    seconds: 165,
    legs: [
      {
        good: 'Baltic Amber',
        icon: 'amber',
        origin: { name: 'Sambian Peninsula', lon: 20.5, lat: 54.9 },
        dest: { name: 'Aquileia', lon: 13.37, lat: 45.77, label: 'Aquileia' },
        date: '1st c. CE',
        fact:
          'Over 90% of the world’s amber comes from the Sambian shore. Aquileia, at the head ' +
          'of the Adriatic, was where the overland route met Mediterranean shipping — its ' +
          'workshops carved raw resin into figurines, vessels and jewellery.',
        quiz: {
          q: 'What made Aquileia the centre of the Roman amber trade?',
          options: [
            'It stood where the overland route from the Baltic met Adriatic shipping',
            'Amber washed up naturally on its beaches',
            'It was the capital of the Roman Empire',
            'It held the only amber mine in Italy',
          ],
          answer: 0,
        },
      },
      {
        good: 'Amber Beads',
        icon: 'beads',
        origin: { name: 'Jutland, Baltic coast', lon: 9.5, lat: 56.5 },
        dest: { name: 'Mycenae', lon: 22.76, lat: 37.73, label: 'Mycenae' },
        date: 'c. 1600 BCE',
        fact:
          'Spacer-plate beads of Baltic amber were buried in the shaft graves at Mycenae. ' +
          'Infrared spectroscopy matched the resin to the Baltic — proof that exchange ' +
          'already linked northern Europe to the Aegean in the Bronze Age.',
        quiz: {
          q: 'Why are Baltic amber beads in Mycenaean shaft graves so significant?',
          options: [
            'They show Bronze Age exchange already reached from the Baltic to the Aegean',
            'They prove Mycenaeans sailed to the Arctic',
            'They were the earliest known coins',
            'They show amber was mined in Greece',
          ],
          answer: 0,
        },
      },
      {
        good: 'Roman Bronze Vessels',
        icon: 'vessel',
        origin: { name: 'Capua, Campania', lon: 14.25, lat: 41.10 },
        dest: { name: 'Sambian Peninsula', lon: 20.5, lat: 54.9, label: 'Sambia' },
        date: '1st–2nd c. CE',
        fact:
          'Trade ran both ways. Bronze jugs and pans from Campanian workshops, along with ' +
          'Roman glass and silver coin, turn up in rich graves along the Baltic amber coast ' +
          'far beyond the imperial frontier.',
        quiz: {
          q: 'What did Baltic communities receive in exchange for their amber?',
          options: [
            'Roman bronze vessels, glass and silver coin',
            'Iron ore and timber',
            'Nothing — amber was taken as tribute',
            'Egyptian papyrus',
          ],
          answer: 0,
        },
      },
      {
        good: 'Amber for the Games',
        icon: 'amberlump',
        origin: { name: 'Baltic amber coast', lon: 19.5, lat: 55.5 },
        dest: { name: 'Carnuntum', lon: 16.86, lat: 48.11, label: 'Carnuntum' },
        date: 'c. 60 CE',
        fact:
          'Pliny the Elder records that a Roman knight was sent from Carnuntum, on the Danube, ' +
          'to the amber coast — a round trip he puts at some 600 Roman miles. He came back with ' +
          'enough amber to stud the nets and weapons of Nero’s gladiatorial games.',
        quiz: {
          q: 'According to Pliny the Elder, why did a Roman knight travel from Carnuntum to the Baltic?',
          options: [
            'To collect amber to decorate Nero’s gladiatorial games',
            'To negotiate a peace treaty',
            'To map the northern coastline',
            'To recruit auxiliary cavalry',
          ],
          answer: 0,
        },
      },
      {
        good: 'Alpine Rock Salt',
        icon: 'saltcrystal',
        origin: { name: 'Hallstatt, Salzkammergut', lon: 13.65, lat: 47.56 },
        dest: { name: 'Este (Ateste)', lon: 11.66, lat: 45.23, label: 'Este' },
        date: 'c. 800–400 BCE',
        fact:
          'The Hallstatt mines were worked with bronze picks from the Early Iron Age. Salt made ' +
          'meat and fish storable, and the wealth it bought filled the cemetery above the mine ' +
          'with imported goods from the Po plain and beyond.',
        quiz: {
          q: 'Why was Hallstatt salt worth carrying over the Alps?',
          options: [
            'It preserved meat and fish, turning surplus food into storable wealth',
            'It was the only known cure for disease',
            'It could be smelted into iron',
            'It was used as a building stone',
          ],
          answer: 0,
        },
      },
    ],
  },

  /* =============================================================== */
  {
    id: 'jade',
    name: 'The Maritime Jade Road',
    region: 'Southeast Asia',
    era: 'c. 2000 BCE – 500 CE',
    difficulty: 'Moderate',
    blurb:
      'One quarry in eastern Taiwan supplied jade ornaments to island and mainland ' +
      'Southeast Asia for three millennia — one of the longest-lived sea trading ' +
      'networks anywhere in the ancient world.',
    seconds: 165,
    legs: [
      {
        good: 'Fengtian Nephrite',
        icon: 'jade',
        origin: { name: 'Fengtian, Hualien (Taiwan)', lon: 121.4, lat: 23.6 },
        dest: { name: 'Sa Huỳnh sites', lon: 109.0, lat: 14.68, label: 'Sa Huỳnh' },
        date: 'c. 500 BCE – 100 CE',
        fact:
          'The three-pointed lingling-o ear ornaments of the Sa Huỳnh culture in central ' +
          'Vietnam were carved from nephrite whose chemistry matches a single source: ' +
          'Fengtian in eastern Taiwan, more than 1,200 km across open sea.',
        quiz: {
          q: 'Geochemical sourcing traced the nephrite in Sa Huỳnh lingling-o earrings to where?',
          options: [
            'Fengtian, in eastern Taiwan',
            'Khotan, in Central Asia',
            'The Irrawaddy valley, Myanmar',
            'Local riverbeds in Vietnam',
          ],
          answer: 0,
        },
      },
      {
        good: 'Jade Ear Ornaments',
        icon: 'linglingo',
        origin: { name: 'Fengtian, Hualien (Taiwan)', lon: 121.4, lat: 23.6 },
        dest: { name: 'Tabon Caves, Palawan', lon: 117.98, lat: 9.27, label: 'Tabon Caves' },
        date: 'c. 500 BCE – 500 CE',
        fact:
          'Taiwanese jade also reached Palawan in the Philippines, where the Tabon caves ' +
          'yielded worked nephrite. The same raw material appears from Taiwan to Borneo and ' +
          'Thailand — a shared network sustained by Austronesian seafarers.',
        quiz: {
          q: 'What does jade from one Taiwanese quarry, found across the South China Sea, tell us?',
          options: [
            'Austronesian seafarers sustained a shared exchange network for millennia',
            'Taiwan conquered the surrounding islands',
            'The jade drifted there on ocean currents',
            'Each island had its own hidden jade source',
          ],
          answer: 0,
        },
      },
      {
        good: 'Dong Son Bronze Drum',
        icon: 'drum',
        origin: { name: 'Đông Sơn, Red River delta', lon: 105.76, lat: 19.8 },
        dest: { name: 'Sangeang Island', lon: 119.06, lat: -8.2, label: 'Sangeang I.' },
        date: 'c. 300 BCE – 100 CE',
        fact:
          'Great bronze drums cast in northern Vietnam were carried deep into island ' +
          'Southeast Asia. The Sangeang drums, found near Sumbawa, carry cast figures in ' +
          'foreign dress — evidence of just how far these objects and ideas moved.',
        quiz: {
          q: 'What were Dong Son bronze drums principally used for?',
          options: [
            'Ritual and ceremony — they marked status and were sounded at rites',
            'Storing grain',
            'Boiling seawater for salt',
            'As anchors for trading vessels',
          ],
          answer: 0,
        },
      },
      {
        good: 'Carnelian & Agate Beads',
        icon: 'carnelian',
        origin: { name: 'Gujarat (Khambhat)', lon: 72.6, lat: 22.3 },
        dest: { name: 'Khao Sam Kaeo', lon: 99.16, lat: 10.53, label: 'Khao Sam Kaeo' },
        date: 'c. 400–100 BCE',
        fact:
          'Khao Sam Kaeo, on the Thai-Malay peninsula, is one of the earliest known ports ' +
          'of the region. Its workshops held Indian etched carnelian, glass and stone beads ' +
          '— the Bay of Bengal was already a working highway.',
        quiz: {
          q: 'What does Indian carnelian at Khao Sam Kaeo demonstrate?',
          options: [
            'The Bay of Bengal linked South and Southeast Asia centuries before local written records',
            'India had colonised the Thai peninsula',
            'Carnelian occurs naturally in southern Thailand',
            'The beads were made by Roman traders',
          ],
          answer: 0,
        },
      },
      {
        good: 'Han Bronze Mirror',
        icon: 'mirror',
        origin: { name: 'Panyu (Guangzhou)', lon: 113.26, lat: 23.13 },
        dest: { name: 'Óc Eo', lon: 105.15, lat: 10.25, label: 'Óc Eo' },
        date: 'c. 100–500 CE',
        fact:
          'Óc Eo, the great port of the Funan polity in the Mekong delta, produced Han ' +
          'Chinese bronze mirrors, Indian seals and — most strikingly — a Roman gold ' +
          'medallion of Antoninus Pius. Three worlds meeting in one delta town.',
        quiz: {
          q: 'Óc Eo yielded Han Chinese mirrors alongside which other far-travelled find?',
          options: [
            'A Roman gold medallion of Antoninus Pius',
            'A Viking silver hoard',
            'An Egyptian sarcophagus',
            'Aztec turquoise mosaic',
          ],
          answer: 0,
        },
      },
    ],
  },

  /* =============================================================== */
  {
    id: 'hopewell',
    name: 'The Hopewell Interaction Sphere',
    region: 'North America',
    era: 'c. 200 BCE – 500 CE',
    difficulty: 'Easy',
    blurb:
      'No empire, no cities, no coinage — yet raw materials converged on the Ohio ' +
      'valley from the Rockies, the Great Lakes, the Appalachians and the Gulf, to be ' +
      'worked into ceremonial objects and buried in vast earthworks.',
    /* This network runs the other way: every find comes from the same
       small corner of Ohio, so the puzzle is sourcing the raw material
       rather than locating the destination — which is exactly the
       question the archaeology asks. */
    direction: 'to-origin',
    seconds: 165,
    legs: [
      {
        good: 'Obsidian',
        icon: 'obsidian',
        origin: { name: 'Obsidian Cliff, Yellowstone', lon: -110.73, lat: 44.75, label: 'Obsidian Cliff' },
        dest: { name: 'Hopewell Mound Group', lon: -83.08, lat: 39.37, label: 'Hopewell Mds.' },
        date: 'c. 1–400 CE',
        fact:
          'Hundreds of kilograms of volcanic glass from a single Wyoming outcrop were carried ' +
          'roughly 2,400 km east and knapped into oversized ceremonial blades — far too large ' +
          'and thin for practical use.',
        quiz: {
          q: 'Roughly how far did Yellowstone obsidian travel to reach the Ohio earthworks?',
          options: ['About 2,400 km (1,500 miles)', 'About 300 km', 'About 800 km', 'About 6,000 km'],
          answer: 0,
        },
      },
      {
        good: 'Native Copper',
        icon: 'copper',
        origin: { name: 'Keweenaw Peninsula, Lake Superior', lon: -88.3, lat: 47.3, label: 'Keweenaw Pen.' },
        dest: { name: 'Mound City', lon: -83.00, lat: 39.38, label: 'Mound City' },
        date: 'c. 1–400 CE',
        fact:
          'Lake Superior yields copper pure enough to work straight from the ground. Hopewell ' +
          'artisans hammered and annealed it cold into ear spools, breastplates and panpipes ' +
          '— they never smelted it.',
        quiz: {
          q: 'How did Hopewell artisans work Lake Superior copper?',
          options: [
            'Hammered and annealed cold — it was pure enough to need no smelting',
            'Smelted it in clay furnaces',
            'Cast it in stone moulds',
            'Dissolved it to make pigment',
          ],
          answer: 0,
        },
      },
      {
        good: 'Marine Whelk Shell',
        icon: 'conch',
        origin: { name: 'Gulf Coast of Florida', lon: -82.6, lat: 27.5, label: 'Gulf Coast' },
        dest: { name: 'Newark Earthworks', lon: -82.44, lat: 40.05, label: 'Newark' },
        date: 'c. 1–400 CE',
        fact:
          'Large lightning whelk shells from the Gulf were cut into ceremonial cups and ' +
          'containers and placed with the dead. The Newark complex covers some four square ' +
          'miles of geometric earthwork.',
        quiz: {
          q: 'What were Gulf Coast whelk shells turned into at Hopewell sites?',
          options: [
            'Ceremonial cups and containers placed in burials',
            'Roof tiles',
            'Fishing weights',
            'Grinding stones for maize',
          ],
          answer: 0,
        },
      },
      {
        good: 'Sheet Mica',
        icon: 'mica',
        origin: { name: 'Southern Appalachians, N. Carolina', lon: -82.06, lat: 35.9, label: 'S. Appalachians' },
        dest: { name: 'Turner Earthworks', lon: -84.33, lat: 39.13, label: 'Turner' },
        date: 'c. 1–400 CE',
        fact:
          'Mica splits into sheets thin enough to see through. Hopewell craftworkers cut it ' +
          'into silhouettes — a human hand, a raptor talon, a headless torso — objects that ' +
          'seem made for display and burial rather than daily life.',
        quiz: {
          q: 'What did Hopewell artisans make from Appalachian mica?',
          options: [
            'Cut silhouettes — hands, talons, birds — placed in mounds',
            'Window panes for houses',
            'Cooking vessels',
            'Arrowheads',
          ],
          answer: 0,
        },
      },
      {
        good: 'Galena',
        icon: 'galena',
        origin: { name: 'Upper Mississippi Valley', lon: -90.43, lat: 42.42, label: 'Upper Mississippi' },
        dest: { name: 'Seip Earthworks', lon: -83.36, lat: 39.29, label: 'Seip' },
        date: 'c. 1–400 CE',
        fact:
          'Galena — lead sulphide — breaks into bright metallic cubes. Ground to powder it ' +
          'makes a glittering pigment, and lumps of it were traded hundreds of kilometres ' +
          'into the Ohio ceremonial centres.',
        quiz: {
          q: 'What was galena valued for at Hopewell sites?',
          options: [
            'Ground into a glittering powder used as pigment',
            'Smelted into lead pipes',
            'Carved into blades',
            'Burned as fuel',
          ],
          answer: 0,
        },
      },
    ],
  },

  /* =============================================================== */
  {
    id: 'indianocean',
    name: 'Africa & the Indian Ocean World',
    region: 'Africa · Indian Ocean',
    era: 'c. 700 – 1500 CE',
    difficulty: 'Moderate',
    blurb:
      'Camel caravans crossed the Sahara carrying salt south and gold north, while ' +
      'monsoon-driven dhows tied the Swahili coast to Arabia, India and China. Two ' +
      'systems, meeting across a continent.',
    seconds: 180,
    legs: [
      {
        good: 'Cowrie Shells',
        icon: 'cowrie',
        origin: { name: 'Maldive Islands', lon: 73.2, lat: 4.2 },
        dest: { name: 'Ife, Yorubaland', lon: 4.56, lat: 7.47, label: 'Ife' },
        date: 'c. 1300–1500 CE',
        fact:
          'Cowries were harvested in the Maldives, shipped to Arabia or India, and carried ' +
          'across the Sahara into the West African forest kingdoms. Ibn Battuta found them ' +
          'serving as everyday money in Mali in the 1350s; among the Yoruba they became the ' +
          'standard currency, counted out in strings and bags.',
        quiz: {
          q: 'Why did Maldivian cowrie shells work so well as currency in West Africa?',
          options: [
            'Durable, near-impossible to counterfeit, and their supply was limited by distance',
            'They could be melted down into metal',
            'They were edible in famine years',
            'Each one was stamped by the king',
          ],
          answer: 0,
        },
      },
      {
        good: 'Slab Rock Salt',
        icon: 'saltslab',
        origin: { name: 'Taghaza, central Sahara', lon: -4.9, lat: 23.6 },
        dest: { name: 'Timbuktu', lon: -3.01, lat: 16.77, label: 'Timbuktu' },
        date: 'c. 1100–1500 CE',
        fact:
          'At Taghaza the salt lies in sheets near the surface. Ibn Battuta reported that the ' +
          'village’s houses and mosque were built of salt slabs roofed with camel skin — ' +
          'and that nothing grew there at all.',
        quiz: {
          q: 'What did Ibn Battuta report the houses at Taghaza were built from?',
          options: ['Slabs of rock salt', 'Sun-dried mud brick', 'Palm trunks', 'Stacked camel hides'],
          answer: 0,
        },
      },
      {
        good: 'Gold Dust',
        icon: 'gold',
        origin: { name: 'Bambuk & Bure goldfields', lon: -11.5, lat: 13.0 },
        dest: { name: 'Sijilmasa', lon: -4.28, lat: 31.28, label: 'Sijilmasa' },
        date: 'c. 800–1400 CE',
        fact:
          'Gold from the upper Senegal and Niger fed the mints of North Africa and, through ' +
          'them, Mediterranean Europe. The miners kept their sources secret; Arab geographers ' +
          'described a wordless exchange in which goods and gold were left in turn.',
        quiz: {
          q: 'How did Arab geographers describe the exchange at the West African goldfields?',
          options: [
            'A “silent trade” — each side left goods in turn without meeting',
            'A royal auction held each spring',
            'Payment in cowries only',
            'Barter conducted entirely in writing',
          ],
          answer: 0,
        },
      },
      {
        good: 'Indian Glass Beads',
        icon: 'celadon',
        origin: { name: 'Khambhat & Chaul, western India', lon: 72.9, lat: 22.3 },
        dest: { name: 'Great Zimbabwe', lon: 30.93, lat: -20.27, label: 'Great Zimbabwe' },
        date: 'c. 1200–1450 CE',
        fact:
          'Tens of thousands of tiny drawn-glass beads, made in South Asia and shipped through ' +
          'Indian Ocean ports, were excavated inside the stone enclosures of Great Zimbabwe — ' +
          'along with Chinese celadon and Persian glazed ware. All of it came up from the coast ' +
          'in exchange for gold and ivory.',
        quiz: {
          q: 'What do Indian glass beads and Chinese celadon at Great Zimbabwe reveal?',
          options: [
            'Its rulers were plugged into Indian Ocean trade via Swahili coast ports',
            'Chinese fleets sailed up the Limpopo River',
            'The site was founded by foreign merchants',
            'Celadon was manufactured locally',
          ],
          answer: 0,
        },
      },
      {
        good: 'Gold & Ivory',
        icon: 'ivory',
        origin: { name: 'Sofala', lon: 34.73, lat: -20.17 },
        dest: { name: 'Kilwa Kisiwani', lon: 39.51, lat: -8.96, label: 'Kilwa' },
        date: 'c. 1200–1500 CE',
        fact:
          'Kilwa, on an island off Tanzania, grew rich by controlling the gold shipped north ' +
          'from Sofala. It struck its own copper coinage and built the Great Mosque and ' +
          'Husuni Kubwa palace from coral stone.',
        quiz: {
          q: 'What was the basis of Kilwa’s wealth?',
          options: [
            'Controlling the gold trade shipped north from Sofala',
            'Salt mining on the island',
            'Building ocean-going ships for India',
            'A monopoly on Maldivian cowries',
          ],
          answer: 0,
        },
      },
    ],
  },

  /* =============================================================== */
  {
    id: 'americas',
    name: 'Exchange in the Ancient Americas',
    region: 'The Americas',
    era: 'c. 900 BCE – 1500 CE',
    difficulty: 'Moderate',
    blurb:
      'Without wheeled transport or pack animals over most of the hemisphere, shell, ' +
      'obsidian, feathers and turquoise still crossed thousands of kilometres — carried ' +
      'on human backs and coastal rafts.',
    seconds: 180,
    legs: [
      {
        good: 'Spondylus Shell',
        icon: 'spondylus',
        origin: { name: 'Gulf of Guayaquil', lon: -80.3, lat: -2.9 },
        dest: { name: 'Chavín de Huántar', lon: -77.18, lat: -9.59, label: 'Chavín' },
        date: 'c. 900–200 BCE',
        fact:
          'The spiny orange oyster grows only in warm Pacific water off Ecuador. Divers ' +
          'brought it up and it travelled south into the Andean highlands, where it was ' +
          'offered at Chavín de Huántar and carved into trumpets and inlay.',
        quiz: {
          q: 'Why was Spondylus shell so prized in the Andes?',
          options: [
            'It was associated with water and fertility, and offered in rites for rain',
            'It was ground up as a medicine',
            'It was the hardest material available for tools',
            'It could be traded for silver at fixed rates',
          ],
          answer: 0,
        },
      },
      {
        good: 'Green Obsidian',
        icon: 'greenobsidian',
        origin: { name: 'Sierra de las Navajas, Pachuca', lon: -98.55, lat: 20.19 },
        dest: { name: 'Kaminaljuyú', lon: -90.55, lat: 14.62, label: 'Kaminaljuyú' },
        date: 'c. 300–550 CE',
        fact:
          'The Pachuca source produces obsidian with a distinctive golden-green sheen, so ' +
          'recognisable it needs no lab to identify. Teotihuacan controlled it — and at ' +
          'Kaminaljuyú, in the Guatemalan highlands, green blades turn up beside tombs and ' +
          'talud-tablero architecture built in unmistakably Teotihuacan style.',
        quiz: {
          q: 'Green Pachuca obsidian at Kaminaljuyú is a signature of what?',
          options: [
            'Contact with Teotihuacan, which controlled that source',
            'A local Maya volcanic quarry',
            'Spanish colonial trade',
            'Meteorite impact glass',
          ],
          answer: 0,
        },
      },
      {
        good: 'Cacao',
        icon: 'cacao',
        origin: { name: 'Soconusco, Chiapas coast', lon: -92.4, lat: 14.9 },
        dest: { name: 'Tenochtitlan', lon: -99.13, lat: 19.44, label: 'Tenochtitlan' },
        date: 'c. 1430–1520 CE',
        fact:
          'The hot Pacific piedmont of Soconusco grew the empire’s best cacao, and sent it ' +
          'north as tribute. In the Aztec world the beans were both a luxury drink for the ' +
          'elite and a working currency — a turkey hen cost roughly 100.',
        quiz: {
          q: 'How were cacao beans used in the Aztec world?',
          options: [
            'Both as an elite drink and as everyday currency',
            'Only as a medicine',
            'Only for religious sacrifice',
            'Planted as a boundary marker between fields',
          ],
          answer: 0,
        },
      },
      {
        good: 'Scarlet Macaws',
        icon: 'macaw',
        origin: { name: 'Tropical lowlands, eastern Mexico', lon: -96.3, lat: 19.0 },
        dest: { name: 'Chaco Canyon', lon: -107.96, lat: 36.06, label: 'Chaco Canyon' },
        date: 'c. 900–1150 CE',
        fact:
          'Scarlet macaws live no closer than 1,500 km south, yet their skeletons were found ' +
          'in the great houses of Chaco Canyon — some so young they must have been carried ' +
          'north alive and raised in the desert.',
        quiz: {
          q: 'What do scarlet macaw remains at Chaco Canyon demonstrate?',
          options: [
            'Long-distance ties between the Ancestral Puebloan world and Mesoamerica',
            'That macaws once lived wild in New Mexico',
            'That the birds migrated seasonally',
            'Spanish traders reached Chaco early',
          ],
          answer: 0,
        },
      },
      {
        good: 'Turquoise',
        icon: 'turquoise',
        origin: { name: 'Cerrillos Hills, New Mexico', lon: -106.13, lat: 35.44 },
        dest: { name: 'Chichén Itzá', lon: -88.57, lat: 20.68, label: 'Chichén Itzá' },
        date: 'c. 900–1200 CE',
        fact:
          'Turquoise mosaic recovered from the Sacred Cenote at Chichén Itzá has been ' +
          'chemically sourced to mines in the American Southwest — the return leg of the same ' +
          'corridor that carried macaws north.',
        quiz: {
          q: 'Where has turquoise from Chichén Itzá’s Sacred Cenote been sourced to?',
          options: [
            'Mines in the American Southwest, some 2,500 km away',
            'The Yucatán peninsula itself',
            'The Andes of Peru',
            'Deposits in Cuba',
          ],
          answer: 0,
        },
      },
    ],
  },
];
