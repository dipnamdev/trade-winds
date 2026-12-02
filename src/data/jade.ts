import type { Chapter } from './types';

/* ------------------------------------------------------------------
   Chapter 1 — The Maritime Jade Road.

   Every trade is a real, published exchange. The order of trades is a
   chain: some goods only come into stock once an earlier delivery lands
   (raw jade -> carved earrings, carnelian -> glass beads,
   Chinese mirror -> spices passing through Óc Eo).

   Wind: every route lines up with the monsoon that historically carried
   it — NE monsoon for southward/westward runs, SW monsoon for eastward.
   ------------------------------------------------------------------ */

export const JADE: Chapter = {
  id: 'jade',
  name: 'The Maritime Jade Road',
  region: 'Southeast Asia',
  era: 'c. 500 BCE – 500 CE',
  cover: 'art/chapter_jade.jpg',
  intro: [
    'Welcome aboard! I’m Dr. Tala, an archaeologist. Two thousand years ago these seas were busy highways.',
    'Communities across the islands are asking for goods. Read what they need, then drag the right cargo across the sea to them.',
    'Watch the monsoon — sail with the wind and your canoe flies.',
  ],
  outro:
    'You’ve rebuilt the Maritime Jade Road — a sea network that linked India, Southeast Asia and China long before anyone drew it on a map.',
  bounds: { lon: [68, 125], lat: [-11, 26] },

  sites: [
    { id: 'fengtian', name: 'Fengtian', modern: 'Hualien, Taiwan', sub: 'Taiwan · jade quarry', at: [121.4, 23.6], art: 'art/site_fengtian.png', tokenOffset: [0, 120] },
    { id: 'sahuynh', name: 'Sa Huỳnh', modern: 'Quảng Ngãi, Vietnam', sub: 'Central Vietnam · coastal villages', at: [109.0, 14.68], art: 'art/site_sahuynh.png', tokenOffset: [100, 62] },
    { id: 'tabon', name: 'Tabon Caves', modern: 'Palawan, Philippines', sub: 'Palawan · burial caves', at: [117.98, 9.27], art: 'art/site_tabon.png', tokenOffset: [90, 0] },
    { id: 'dongson', name: 'Đông Sơn', modern: 'Thanh Hóa, Vietnam', sub: 'Red River delta · bronze-casters', at: [105.76, 19.8], art: 'art/site_dongson.png', tokenOffset: [-98, 0], label: 'above' },
    { id: 'sangeang', name: 'Sangeang Island', modern: 'Bima, Indonesia', sub: 'Eastern Indonesia', at: [119.06, -8.2], art: 'art/site_sangeang.png', tokenOffset: [92, 0] },
    { id: 'khambhat', name: 'Khambhat', modern: 'Khambhat, India', sub: 'Gujarat, India · bead-makers’ port', at: [72.6, 22.3], art: 'art/site_khambhat.png', tokenOffset: [0, 120] },
    { id: 'ksk', name: 'Khao Sam Kaeo', modern: 'Chumphon, Thailand', sub: 'Thai peninsula · early port', at: [99.16, 10.53], art: 'art/site_khaosamkaeo.png', tokenOffset: [-98, 14], bubbleOffset: [-62, -84], labelShift: [-34, 0] },
    { id: 'panyu', name: 'Panyu', modern: 'Guangzhou, China', sub: 'Han China · today’s Guangzhou', at: [113.26, 23.13], art: 'art/site_panyu.png', tokenOffset: [62, 100], label: 'above' },
    { id: 'oceo', name: 'Óc Eo', modern: 'An Giang, Vietnam', sub: 'Mekong delta · port of Funan', at: [105.15, 10.25], art: 'art/site_oceo.png', tokenOffset: [0, 120], bubbleOffset: [100, 70], labelShift: [44, 0] },
  ],

  goods: [
    { id: 'nephrite', name: 'Green Nephrite Jade', art: 'art/good_nephrite.png', from: 'fengtian' },
    { id: 'lingling', name: 'Lingling-o Earring', art: 'art/good_lingling_o.png', from: 'sahuynh' },
    { id: 'drum', name: 'Bronze Drum', art: 'art/good_dongson_drum.png', from: 'dongson' },
    { id: 'carnelian', name: 'Carnelian Stones', art: 'art/good_carnelian_beads.png', from: 'khambhat' },
    { id: 'glass', name: 'Glass Beads', art: 'art/good_glass_beads.png', from: 'ksk' },
    { id: 'mirror', name: 'Bronze Mirror', art: 'art/good_han_mirror.png', from: 'panyu' },
    { id: 'cloves', name: 'Cloves', art: 'art/good_cloves.png', from: 'oceo' },
  ],

  trades: [
    {
      id: 't1',
      good: 'nephrite',
      to: 'sahuynh',
      clue: 'Our carvers need hard green stone to make earrings. Our hills have none — it comes from a mountain island far to the north-east.',
      nudge: 'Look north-east for an island quarry with green stone.',
      wrong: 'Not quite — Sa Huỳnh’s carvers want raw green stone from an island to the north-east.',
      via: [[121.0, 21.6], [118.5, 19.6], [113.5, 16.6], [110.2, 15.2]],
      date: 'c. 500 BCE – 100 CE',
      title: 'Jade from one mountain',
      short: 'Sa Huỳnh’s earrings were carved from jade that came from one quarry — Fengtian, in Taiwan, over 1,200 km away by sea.',
      more:
        'Scientists can read the chemical “fingerprint” of jade. The green nephrite in Sa Huỳnh ornaments matches a single source: Fengtian, in the mountains of eastern Taiwan. Raw jade crossed more than 1,200 km of open sea, and Sa Huỳnh craftworkers turned it into ear ornaments.',
      photo: {
        src: 'photos/photo_sahuynh_earrings.jpg',
        caption: 'Two-headed ear pendants of nephrite jade, Sa Huỳnh culture, 3rd c. BCE – 1st c. CE · Royal Museums of Art and History, Brussels',
        credit: 'Photo: Vassil, Wikimedia Commons',
        license: 'CC0',
        url: 'https://commons.wikimedia.org/wiki/File:Bruxelles_Vietnam_Parures_d%27oreilles_02_10_2011_2.jpg',
      },
    },
    {
      id: 't2',
      good: 'lingling',
      to: 'tabon',
      unlockedBy: 't1',
      clue: 'We honour our ancestors with green ear ornaments that have three little points.',
      nudge: 'The carvers who just received your jade make earrings with three points.',
      wrong: 'Tabon’s families are looking for a carved earring with three points.',
      via: [[110.6, 13.4], [114.0, 11.2], [117.0, 9.6]],
      date: 'c. 500 BCE – 500 CE',
      title: 'Earrings with three points',
      short: 'Jade “lingling-o” earrings, a Sa Huỳnh style, were buried with the dead in caves on Palawan in the Philippines.',
      more:
        'The lingling-o is a jade ring with three points around its edge. The style is found from Vietnam to the Philippines and Taiwan — so many island communities shared the same taste and the same jade. The Tabon caves on Palawan held jade ornaments in burial jars.',
      photo: {
        src: 'photos/photo_lingling_o.jpg',
        caption: 'Three-pointed jade lingling-o ear ornaments, Phú Hòa site, Đồng Nai · Museum of Vietnamese History',
        credit: 'Photo: HappyMidnight, Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        url: 'https://commons.wikimedia.org/wiki/File:Three_node_pendant_(Jade),_Artefacts_of_Phu_Hoa_site(Dong_Nai_province).JPG',
      },
    },
    {
      id: 't3',
      good: 'drum',
      to: 'sangeang',
      clue: 'Our chiefs want a great bronze drum — the kind cast by master smiths in a river delta far to the north-west.',
      nudge: 'Bronze-casters lived in a river delta in the far north-west of this sea.',
      wrong: 'Sangeang’s chiefs want something made of bronze that can be played at ceremonies.',
      via: [[107.0, 18.3], [108.8, 16.6], [110.0, 12.8], [108.6, 6.5], [107.2, 3.0], [108.4, -0.6], [109.5, -1.3], [109.4, -3.6], [112.5, -5.6], [116.5, -7.0]],
      date: 'c. 300 BCE – 100 CE',
      title: 'Drums that crossed the sea',
      short: 'Bronze drums cast in northern Vietnam travelled more than 3,000 km to the islands of Indonesia.',
      more:
        'Đông Sơn drums were beaten at ceremonies and buried with important people. The drums found on Sangeang Island, near Sumbawa, are decorated with figures in foreign dress — evidence of just how far these objects, and the ideas that came with them, moved.',
      photo: {
        src: 'photos/photo_dongson_drum.jpg',
        caption: 'Đông Sơn bronze drum · Museum of Vietnamese History, Ho Chi Minh City',
        credit: 'Photo: Gary Todd, Wikimedia Commons',
        license: 'CC0',
        url: 'https://commons.wikimedia.org/wiki/File:Dong_Son_Bronze_Drum_(9980591293).jpg',
      },
    },
    {
      id: 't4',
      good: 'carnelian',
      to: 'ksk',
      clue: 'Our bead workshops want orange-red stone from a port across the western sea.',
      nudge: 'Orange-red stone comes from a bead-makers’ port far to the west.',
      wrong: 'Khao Sam Kaeo’s workshops want orange-red stone for beads.',
      via: [[70.6, 18.6], [73.0, 12.5], [76.6, 6.8], [82.0, 5.4], [90.0, 7.6], [96.0, 9.0], [98.2, 9.6]],
      portage: [7, 8],
      date: 'c. 400–100 BCE',
      title: 'Across the Bay of Bengal',
      short: 'Indian carnelian reached Khao Sam Kaeo, one of the earliest ports in Southeast Asia, over 2,000 years ago.',
      more:
        'Khao Sam Kaeo’s workshops held Indian carnelian, agate and glass, and some beads were made there by craftworkers using Indian techniques. Ships often unloaded on the peninsula’s west coast and carried cargo over the narrow neck of land — a shortcut that saved a long voyage around the tip (shown dashed on your map).',
      photo: {
        src: 'photos/photo_carnelian.jpg',
        caption: 'Etched carnelian beads, South India, 1st millennium CE',
        credit: 'Photo: Anthony Huan, Wikimedia Commons',
        license: 'CC BY-SA 2.0',
        url: 'https://commons.wikimedia.org/wiki/File:Etched_carnelian_beads_(India).jpg',
      },
    },
    {
      id: 't5',
      good: 'glass',
      to: 'sahuynh',
      unlockedBy: 't4',
      clue: 'Our families want tiny bright beads of red, blue and yellow — made in the busy port on the narrow peninsula to the west.',
      nudge: 'The peninsula port that received your carnelian also makes glass beads.',
      wrong: 'Sa Huỳnh’s families want tiny, colourful beads this time.',
      via: [[101.2, 9.6], [104.6, 8.0], [107.4, 9.4], [109.6, 11.2], [109.9, 12.8]],
      date: 'c. 300 BCE – 300 CE',
      title: 'Beads from Africa to Korea',
      short: 'Small glass beads made in ports like Khao Sam Kaeo were traded so far that they are found from East Africa to Korea.',
      more:
        'Archaeologists call these small, single-coloured glass beads “Indo-Pacific beads”. They were made with techniques that came from India and were produced at Southeast Asian ports. Thousands have been found in Sa Huỳnh burials.',
      photo: {
        src: 'photos/photo_glass_beads.jpg',
        caption: 'String of glass beads from Korea, 400s CE — the far end of the bead trade · Cleveland Museum of Art',
        credit: 'Cleveland Museum of Art, Open Access',
        license: 'CC0',
        url: 'https://www.clevelandart.org/art/1917.1058',
      },
    },
    {
      id: 't6',
      good: 'mirror',
      to: 'oceo',
      clue: 'Our merchants prize round bronze mirrors from the great empire to the north-east.',
      nudge: 'Look for the port city of the great empire in the north-east.',
      wrong: 'Óc Eo’s merchants want something round, made of bronze, from a great empire.',
      via: [[113.2, 21.8], [111.8, 19.6], [110.4, 17.6], [109.8, 12.0], [107.0, 8.8], [104.9, 7.9], [104.2, 8.6], [104.4, 9.6]],
      date: 'c. 100–500 CE',
      title: 'Three worlds in one town',
      short: 'At Óc Eo, archaeologists found Chinese mirrors, Indian seals — and a gold medallion from Rome.',
      more:
        'Óc Eo was the great port of Funan, in the Mekong delta. Canals linked it to the sea. Finds there include Han Chinese bronze mirrors, Indian-style seals and jewellery, and a Roman gold medallion of the emperor Antoninus Pius — goods from three worlds meeting in one town.',
      photo: {
        src: 'photos/photo_han_mirror.jpg',
        caption: 'Bronze “TLV” mirror, Eastern Han dynasty, China, 1st – early 3rd c. CE · Cleveland Museum of Art',
        credit: 'Cleveland Museum of Art, Open Access',
        license: 'CC0',
        url: 'https://www.clevelandart.org/art/1995.296',
      },
    },
    {
      id: 't7',
      good: 'cloves',
      to: 'khambhat',
      unlockedBy: 't6',
      clue: 'Our cooks and healers want small dried flower buds with a strong scent. They pass through a great delta market far to the east.',
      nudge: 'The delta market that received your mirror also trades spices from the eastern islands.',
      wrong: 'Khambhat’s cooks and healers want something small, dried and strongly scented.',
      via: [[104.2, 9.6], [101.2, 10.0], [99.4, 10.4], [98.3, 9.7], [96.0, 9.0], [90.0, 7.6], [82.0, 5.4], [76.6, 6.8], [73.0, 12.5], [70.6, 18.6]],
      portage: [3, 4],
      date: 'c. 1st–5th c. CE',
      title: 'A spice from five islands',
      short: 'Cloves grew on only a few islands in eastern Indonesia, yet reached India — passed along from market to market.',
      more:
        'Until modern times, clove trees grew only on a handful of islands in north Maluku, in eastern Indonesia. The dried buds moved west through island and mainland markets like Óc Eo, and reached India, where they were prized in cooking and medicine. Like the carnelian, they were carried over the narrow Thai peninsula on the way (the dashed stretch).',
      photo: {
        src: 'photos/photo_cloves.jpg',
        caption: 'Dried clove buds — the same spice traders carried 2,000 years ago',
        credit: 'Photo: Jorge Barrios, Wikimedia Commons',
        license: 'Public domain',
        url: 'https://commons.wikimedia.org/wiki/File:Cloves.JPG',
      },
    },
  ],

  riddles: [
    {
      afterTrade: 't3',
      q: 'How did sailors manage such long voyages across open sea?',
      options: [
        'They timed their voyages to the seasonal monsoon winds',
        'They waited for strong tides to carry them across',
        'They only sailed at night, steering by the moon',
      ],
      explain:
        'The monsoon blows from the north-east in winter and the south-west in summer. Sailors waited for the season that would carry them where they wanted to go.',
    },
    {
      afterTrade: 't6',
      q: 'How do archaeologists know where a piece of jade came from?',
      options: [
        'Each source has its own chemical fingerprint they can test',
        'The quarry workers carved their names on every piece',
        'Jade from each island is a completely different colour',
      ],
      explain:
        'Jade from different sources contains different trace minerals. Testing them reveals the source — that’s how Sa Huỳnh jade was traced to Fengtian in Taiwan.',
    },
  ],

  bonus: {
    name: 'Sa Huỳnh Burial Jar',
    art: 'art/good_sahuynh_jar.png',
    text: 'Sa Huỳnh communities buried their dead in large clay jars, together with jade earrings, glass beads and iron tools — many of them goods that came by sea.',
    photo: {
      src: 'photos/photo_sahuynh_jar.jpg',
      caption: 'Burial jar, Sa Huỳnh culture, An Bang site, Quảng Nam, c. 2,500–2,000 years ago · National Museum of Vietnamese History, Hanoi',
      credit: 'Photo: Daderot, Wikimedia Commons',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Burial_jar,_Sa_Huynh_culture,_An_Bang_site,_Quang_Nam_province,_c._2500-2000_years_before_present_-_National_Museum_of_Vietnamese_History_-_Hanoi,_Vietnam_-_DSC05476.JPG',
    },
  },

  decor: [
    { i: 0, at: [86.5, 14.5], size: 92 },
    { i: 1, at: [111.5, 5.5], size: 84 },
    { i: 2, at: [88.0, -4.0], size: 96 },
    { i: 3, at: [114.4, 15.6], size: 70 },
    { i: 4, at: [80.0, -8.0], size: 84, flip: true },
    { i: 5, at: [95.0, -7.0], size: 100 },
    { i: 0, at: [123.0, 14.0], size: 80, flip: true },
  ],

  seaLabels: [
    { text: 'Arabian Sea', at: [71.6, 9.0], size: 22 },
    { text: 'Bay of Bengal', at: [88.4, 17.6] },
    { text: 'Indian Ocean', at: [77.0, -3.0], size: 34 },
    { text: 'South China Sea', at: [112.4, 8.9], size: 22 },
    { text: 'Java Sea', at: [111.6, -4.4], size: 20 },
  ],
};
