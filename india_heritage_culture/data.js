// Structured cultural & heritage dataset for Bhārata

const MONUMENTS = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    category: "indo-islamic",
    era: "1632–1653 CE · Mughal Era",
    unesco: "UNESCO World Heritage (1983)",
    summary:
      "An ivory-white Makrana marble mausoleum harmonizing Persian, Islamic, and Indian architectural symmetry along the Yamuna River.",
    details:
      "Commissioned by Emperor Shah Jahan and designed under Ustad Ahmad Lahori, the Taj Mahal showcases pietra dura (parchin kari) floral inlays of jasper, jade, and lapis lazuli, optical calligraphy scaling, and a charbagh paradise garden.",
    highlights: "Pietra dura stonework · Symmetrical charbagh gardens · Acoustic dome"
  },
  {
    id: "ajanta-ellora",
    name: "Ajanta & Ellora Caves",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    category: "ancient",
    era: "2nd Century BCE – 10th Century CE",
    unesco: "UNESCO World Heritage (1983)",
    summary:
      "Monumental rock-cut sanctuaries carved into basalt cliffs, preserving Buddhist murals and the monolithic Kailasa Temple.",
    details:
      "Ajanta's 30 caves preserve luminous Jataka frescoes painted in natural mineral pigments, while Ellora's 34 caves unite Buddhist, Hindu, and Jain shrines side by side—culminating in Cave 16 (Kailasa), carved top-down from a single mountain ridge.",
    highlights: "Monolithic top-down carving · Mineral frescoes · Three-faith harmony"
  },
  {
    id: "konark-sun",
    name: "Konark Sun Temple",
    location: "Konark, Odisha",
    category: "temple",
    era: "c. 1250 CE · Eastern Ganga Dynasty",
    unesco: "UNESCO World Heritage (1984)",
    summary:
      "A colossal stone chariot of Surya, the Sun God, drawn by seven spirited horses on twelve pairs of intricately carved sundial wheels.",
    details:
      "Built in khondalite stone by King Narasimhadeva I, the temple's 24 monumental wheels function as precision solar timekeepers, measuring time to the minute through shadow angles cast on carved spokes.",
    highlights: "Kalinga Rekha Deul style · Functional stone sundials · Celestial sculptures"
  },
  {
    id: "hampi",
    name: "Group of Monuments at Hampi",
    location: "Vijayanagara, Karnataka",
    category: "temple",
    era: "14th–16th Century CE · Vijayanagara Empire",
    unesco: "UNESCO World Heritage (1986)",
    summary:
      "A boulder-strewn sacred capital featuring the Vittala Stone Chariot, musical granite pillars, and grand royal enclosures.",
    details:
      "Once one of the richest cities in the medieval world, Hampi merges Dravidian gopurams, Indo-Islamic Lotus Mahal arches, and acoustic SaReGaMa pillars that resonate with musical notes when tapped.",
    highlights: "Acoustic musical pillars · Vittala Stone Chariot · Tungabhadra river basin"
  },
  {
    id: "brihadeeswarar",
    name: "Brihadeeswarar Temple",
    location: "Thanjavur, Tamil Nadu",
    category: "temple",
    era: "1010 CE · Chola Dynasty",
    unesco: "UNESCO World Heritage (1987)",
    summary:
      "Towering 66-meter granite vimana engineered without mortar under Emperor Rajaraja Chola I.",
    details:
      "Part of the Great Living Chola Temples, its interlocking granite masonry is crowned by an 80-ton capstone and houses Chola bronze sculptures, temple inscriptions, and 108 Bharatanatyam karana reliefs.",
    highlights: "Mortar-free interlocking granite · Chola bronzes · 1,000+ years of living worship"
  },
  {
    id: "rani-ki-vav",
    name: "Rani ki Vav",
    location: "Patan, Gujarat",
    category: "forts",
    era: "11th Century CE · Chaulukya Dynasty",
    unesco: "UNESCO World Heritage (2014)",
    summary:
      "An inverted seven-story subterranean temple honoring the sanctity of water through 500+ principal sculptures.",
    details:
      "Commissioned by Queen Udayamati, this Maru-Gurjara stepwell descends coolly into the earth through pillared pavilions carved with Dashavatara panels and geometric floral friezes.",
    highlights: "Seven stepped levels · Maru-Gurjara sculpture · Traditional water conservation"
  },
  {
    id: "amber-jaipur",
    name: "Amber Fort & Pink City",
    location: "Jaipur, Rajasthan",
    category: "forts",
    era: "1592–1727 CE · Kachwaha Rajputs",
    unesco: "UNESCO World Heritage (2013 & 2019)",
    summary:
      "Hilltop sandstone bastions housing the mirror-inlaid Sheesh Mahal, paired with Jaipur's Vastu-planned walled city and Jantar Mantar.",
    details:
      "Blending Rajput defense engineering with Mughal courtyard elegance, Amber Fort overlooks Maota Lake while nearby Jantar Mantar houses the world's largest stone sundial, accurate to two seconds.",
    highlights: "Sheesh Mahal mirror mosaic · Vastu urban grid · Jantar Mantar astronomical instruments"
  },
  {
    id: "dholavira",
    name: "Dholavira: Harappan City",
    location: "Kutch, Gujarat",
    category: "ancient",
    era: "c. 3000–1500 BCE · Indus Valley Civilization",
    unesco: "UNESCO World Heritage (2021)",
    summary:
      "One of the best-preserved Bronze Age metropolises, renowned for cascading stone reservoirs, citadel planning, and the world's oldest signboard.",
    details:
      "Thriving for 1,500 years in an arid island of the Rann of Kutch, Dholavira engineered storm-water channels, stepped reservoirs, and standardized brick ratios alongside undeciphered Indus script inscriptions.",
    highlights: "Bronze Age urban grid · Cascading water reservoirs · Indus script signboard"
  }
];

const ARTS_TABS = {
  dances: [
    {
      name: "Bharatanatyam",
      origin: "Tamil Nadu",
      desc: "Sculptural geometry, intricate footwork (nritta), and expressive storytelling rooted in the Natya Shastra and temple traditions."
    },
    {
      name: "Kathak",
      origin: "Northern India",
      desc: "Derived from 'katha' (storytellers), celebrated for swift pirouettes (chakkars), rhythmic ghungroo dialogues, and Mughal-era courtly grace."
    },
    {
      name: "Kathakali",
      origin: "Kerala",
      desc: "Monumental dance-drama featuring elaborate natural-pigment facial makeup, towering crowns, and silent mudra storytelling."
    },
    {
      name: "Odissi",
      origin: "Odisha",
      desc: "Characterized by the lyrical 'tribhangi' (three-bend) posture inspired by Konark and Bhubaneswar temple reliefs."
    },
    {
      name: "Kuchipudi",
      origin: "Andhra Pradesh",
      desc: "Dramatic classical form blending brisk rhythmic footwork—including dancing on the rim of a brass plate—with spoken dialogue."
    },
    {
      name: "Manipuri",
      origin: "Manipur",
      desc: "Fluid, devotional circular movements set to pung drums and kartal cymbals, evoking Raslila and indigenous Lai Haraoba traditions."
    },
    {
      name: "Mohiniyattam",
      origin: "Kerala",
      desc: "Gentle, swaying lasya style in ivory-and-gold kasavu sarees, mirroring coconut palms and backwater ripples."
    },
    {
      name: "Sattriya",
      origin: "Assam",
      desc: "Preserved in 15th-century Vaishnava monasteries (Sattras) founded by saint-scholar Srimanta Sankardev."
    }
  ],
  music: [
    {
      name: "Hindustani Classical",
      origin: "North & Central India",
      desc: "Rich gharana lineages built around slow, meditative alaap explorations on sitar, sarod, bansuri, tabla, and khayal/dhrupad vocals."
    },
    {
      name: "Carnatic Classical",
      origin: "South India",
      desc: "Composition-rich kriti tradition anchored in the Trinity (Tyagaraja, Muthuswami Dikshitar, Syama Sastri) with mridangam and veena."
    },
    {
      name: "Rāga & Tāla System",
      origin: "Pan-Indian Theory",
      desc: "Hundreds of melodic frameworks mapped to times of day and seasons, paired with mathematical rhythmic cycles up to 108 beats."
    },
    {
      name: "Folk & Sufi Traditions",
      origin: "Regional Heritage",
      desc: "Baul minstrels of Bengal, Manganiyar ballads of Rajasthan, Lavani of Maharashtra, and Qawwali devotionals uniting communities."
    }
  ],
  literature: [
    {
      name: "Vedas, Upanishads & Epics",
      origin: "Sanskrit Tradition",
      desc: "Philosophical dialogues of the Upanishads alongside the Mahābhārata and Rāmāyaṇa—world literature's grandest ethical epics."
    },
    {
      name: "Sangam Poetry",
      origin: "Classical Tamil (300 BCE–300 CE)",
      desc: "Intimate anthologies classifying human emotion across five ecological landscapes (tinai)—mountain, forest, farmland, coast, and desert."
    },
    {
      name: "Bhakti & Sufi Verse",
      origin: "Medieval Vernacular Renaissance",
      desc: "Poet-saints Kabir, Mirabai, Tukaram, Akka Mahadevi, and Amir Khusrau composed egalitarian songs in everyday regional languages."
    },
    {
      name: "Treatises on Science & State",
      origin: "Classical Scholarship",
      desc: "Panini's Ashtadhyayi (formal grammar), Aryabhata's astronomy and zero-place-value math, Sushruta's surgery, and Kautilya's Arthashastra."
    }
  ]
};

const FESTIVALS = [
  {
    name: "Diwali",
    season: "autumn",
    seasonLabel: "Autumn · Kartika",
    region: "Pan-India & Global Diaspora",
    desc: "The Festival of Lights illuminates homes with clay diyas, marigold rangolis, and sweet exchanges—celebrating light over darkness and wisdom over ignorance."
  },
  {
    name: "Holi",
    season: "spring",
    seasonLabel: "Spring · Phalguna",
    region: "North, West & Central India",
    desc: "Vibrant spring celebration of natural gulal colors, folk songs, and renewal, heralding the arrival of warmer harvests."
  },
  {
    name: "Durga Puja",
    season: "autumn",
    seasonLabel: "Autumn · Sharad",
    region: "West Bengal, Assam, Odisha & Tripura",
    desc: "A UNESCO Intangible Cultural Heritage festival transforming neighborhoods into open-air art galleries with sculpted clay idols, dhak drums, and community feasts."
  },
  {
    name: "Pongal & Makar Sankranti",
    season: "winter",
    seasonLabel: "Winter · January Solstice",
    region: "Tamil Nadu, Gujarat, Punjab & Across India",
    desc: "Thanksgiving to the sun and harvest—marked by boiling spiced rice in clay pots, colorful kolam art, and sky-filling kite festivals."
  },
  {
    name: "Onam",
    season: "autumn",
    seasonLabel: "Late Monsoon · Chingam",
    region: "Kerala",
    desc: "Ten-day harvest festival featuring intricate floral Pookkalam carpets, Vallam Kali snake-boat races, and the 26-course Sadya feast on banana leaves."
  },
  {
    name: "Hornbill Festival",
    season: "winter",
    seasonLabel: "Winter · December",
    region: "Kisama, Nagaland",
    desc: "Known as the 'Festival of Festivals', uniting Nagaland's tribes through warrior dances, bamboo crafts, folk ballads, and traditional cuisine."
  },
  {
    name: "Baisakhi & Bohag Bihu",
    season: "spring",
    seasonLabel: "Spring · Mid-April",
    region: "Punjab & Assam",
    desc: "Joyous solar New Year and spring harvest celebrations driven by energetic Bhangra and Bihu drumbeats."
  },
  {
    name: "Eid, Navroz & Losar",
    season: "spring",
    seasonLabel: "Plural Calendar",
    region: "Pan-India, Gujarat & Himalayan Valleys",
    desc: "Living testimony to India's pluralism—celebrating Eid feasts, Parsi Navroz spring tables, and Tibetan-Ladakhi Losar masked dances."
  }
];

const REGIONS = [
  {
    id: "north",
    title: "North India",
    tagline: "Himalayan passes, Indo-Gangetic plains & Rajputana",
    overview:
      "Stretching from Kashmiri saffron valleys to the ghats of Varanasi and the desert forts of Rajasthan, North India blends Vedic antiquity, Sufi poetry, and Rajput-Mughal courtly splendor.",
    crafts: "Banarasi zari brocade, Kashmiri Pashmina & papier-mâché, Jaipur blue pottery, Lucknow Chikankari embroidery.",
    cuisine: "Tandoori breads, Kashmiri Wazwan, Awadhi dum biryani, Rajasthani dal baati churma, and saffron kahwa.",
    languages: "Hindi, Kashmiri, Punjabi, Urdu, Garhwali, Dogri, Bhojpuri, and Rajasthani dialects."
  },
  {
    id: "south",
    title: "South India",
    tagline: "Deccan plateaus, temple corridors & spice coastlines",
    overview:
      "Home to ancient Sangam literature, granite Chola temples, Vijayanagara ruins, and Kerala's maritime spice trade routes—South India preserves uninterrupted classical lineages.",
    crafts: "Kanjeevaram temple silk, Thanjavur gold-foil paintings, Channapatna lacquerware, and Bidriware silver-inlay.",
    cuisine: "Fermented dosa & idli, Chettinad pepper curries, Malabar appam, filter coffee, and banana-leaf Sadya.",
    languages: "Tamil (classical), Telugu, Kannada, Malayalam, Tulu, and Kodava."
  },
  {
    id: "east",
    title: "East India",
    tagline: "Sacred rivers, terracotta shrines & literary Bengal",
    overview:
      "From the ancient learning centers of Nalanda and Kalinga's temple coast to Kolkata's artistic renaissance, East India is steeped in philosophy, folk painting, and music.",
    crafts: "Madhubani Mithila painting, Odisha Patachitra, Baluchari silk, Dokra lost-wax bronze, and Terracotta Bankura horses.",
    cuisine: "Mustard-infused Machher Jhol, Odia temple Dalma, Litti Chokha, and iconic milk sweets like Rasgulla & Sandesh.",
    languages: "Bengali, Odia, Maithili, Santali, and Magahi."
  },
  {
    id: "west",
    title: "West India",
    tagline: "Maritime guilds, stepwells & desert textiles",
    overview:
      "Shaped by Harappan ports, Ajanta caves, Maratha hill forts, and centuries of Indian Ocean commerce, West India excels in entrepreneurial craft and vibrant folk dance.",
    crafts: "Patan Patola double-ikat silk, Kutch mirror embroidery, Bandhani tie-dye, Warli tribal murals, and Paithani silk.",
    cuisine: "Gujarati farsan & undhiyu, Maharashtrian puran poli, Konkani coastal curries, and Goan vindaloo.",
    languages: "Marathi, Gujarati, Konkani, Sindhi, and Kutchi."
  },
  {
    id: "northeast",
    title: "Northeast India",
    tagline: "Living root bridges, bamboo craft & Himalayan biodiversity",
    overview:
      "India's Seven Sisters and Sikkim weave indigenous Tibeto-Burman and Tai-Ahom traditions with lush cloud forests, terraced hills, and matrilineal Khasi heritage.",
    crafts: "Assamese Muga golden silk, Naga handloom shawls, cane & bamboo weaving, and Arunachal woodcarving.",
    cuisine: "Fermented bamboo shoots, Assamese Khar & Masor Tenga, Sikkim momos, and smoked hill delicacies.",
    languages: "Assamese, Meitei (Manipuri), Bodo, Khasi, Mizo, Nagamese, and Nepali."
  },
  {
    id: "central",
    title: "Central India",
    tagline: "Heartland forests, stupas & Gond visual storytelling",
    overview:
      "Crossing the Vindhya ranges and Narmada river basin, Central India preserves prehistoric Bhimbetka rock shelters, Sanchi Buddhist stupas, and Khajuraho sculptures.",
    crafts: "Chanderi & Maheshwari handlooms, Gond tribal dot-and-line painting, and Bastar wrought-iron craft.",
    cuisine: "Indori poha-jalebi, Bagheli dal bafla, mahua delicacies, and spiced millet rotis.",
    languages: "Hindi, Bundeli, Gondi, Bagheli, and Chhattisgarhi."
  }
];

const TIMELINE = [
  {
    era: "c. 3300 – 1300 BCE",
    title: "Indus Valley Civilization",
    desc: "Planned grid cities of Mohenjo-daro, Harappa, Lothal, and Dholavira with covered drainage, dockyards, standardized weights, and steatite seals."
  },
  {
    era: "c. 1500 – 500 BCE",
    title: "Vedic, Upanishadic & Epic Age",
    desc: "Composition of the Vedas, Upanishads, and foundational concepts of dharma, yoga, Sanskrit grammar, and the great epics."
  },
  {
    era: "322 – 185 BCE",
    title: "Mauryan Empire & Ashokan Edicts",
    desc: "First subcontinental empire; Emperor Ashoka championed rock-carved ethics, Buddhist patronage, and Sarnath's Lion Capital."
  },
  {
    era: "320 – 550 CE",
    title: "Gupta Classical Golden Age",
    desc: "Breakthroughs by Aryabhata and Varahamihira in astronomy and zero, Kalidasa's Sanskrit drama, and Ajanta cave painting."
  },
  {
    era: "9th – 16th Century CE",
    title: "Chola, Hoysala & Vijayanagara Eras",
    desc: "Monumental temple architecture in Thanjavur, Khajuraho, Konark, and Hampi alongside maritime trade and bronze artistry."
  },
  {
    era: "16th – 19th Century CE",
    title: "Mughal, Rajput & Maratha Synthesis",
    desc: "Fusion of Persian-Indian architecture, miniature painting schools, Hindustani music gharanas, and hill-fort engineering."
  },
  {
    era: "19th Century – Present",
    title: "Renaissance & Modern Living Heritage",
    desc: "Rabindranath Tagore, classical art revivals, constitutional pluralism, and 43 UNESCO sites anchoring modern India."
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "Which sensory scene draws you in first?",
    options: [
      { label: "Sunrise shadows across carved stone temple wheels", trail: "temple" },
      { label: "Marble arches reflected in a twilight lotus garden", trail: "royal" },
      { label: "Echoing sitar notes and rhythmic ghungroo footsteps", trail: "arts" },
      { label: "Handloom silk looms and mountain bamboo craft markets", trail: "crafts" }
    ]
  },
  {
    question: "Pick a preferred pace of cultural travel:",
    options: [
      { label: "Tracing ancient dynasties and archaeological ruins", trail: "temple" },
      { label: "Exploring grand hilltop forts and astronomical observatories", trail: "royal" },
      { label: "Attending evening classical concerts and river aartis", trail: "arts" },
      { label: "Meeting artisan guilds and tasting regional street dishes", trail: "crafts" }
    ]
  },
  {
    question: "What keepsake would you bring home?",
    options: [
      { label: "A miniature stone carving or temple bronze figurine", trail: "temple" },
      { label: "Hand-painted miniature art or Jaipur blue pottery", trail: "royal" },
      { label: "A collection of classical raga recordings and poetry", trail: "arts" },
      { label: "A handwoven Banarasi, Kanjeevaram, or Muga silk stole", trail: "crafts" }
    ]
  },
  {
    question: "Which Indian festival atmosphere excites you most?",
    options: [
      { label: "Temple chariot processions and coastal Pongal feasts", trail: "temple" },
      { label: "Diwali lanterns lighting up heritage palace courtyards", trail: "royal" },
      { label: "Margazhi music season or Durga Puja cultural pandals", trail: "arts" },
      { label: "Hornbill tribal dances or Surajkund craft melas", trail: "crafts" }
    ]
  }
];

const QUIZ_RESULTS = {
  temple: {
    title: "The Sacred Stone & Dravidian Trail",
    route: "Hampi → Thanjavur → Mahabalipuram → Konark",
    summary:
      "You are drawn to monumental craftsmanship and millennia-old sacred geometry. Walk among Chola granite vimanas, Vijayanagara musical pillars, and the sun-calibrated wheels of Konark."
  },
  royal: {
    title: "The Imperial Courtyards & Stepwells Trail",
    route: "Agra → Jaipur → Patan (Rani ki Vav) → Udaipur",
    summary:
      "You gravitate toward symmetry, astronomical ingenuity, and Indo-Islamic-Rajput synthesis—from Makrana marble inlay to seven-story subterranean stepwells."
  },
  arts: {
    title: "The Rāga, Nāṭya & Literary Trail",
    route: "Varanasi → Kolkata → Chennai → Thrissur",
    summary:
      "India's living performing arts move you most. Experience dawn sitar recitals by the Ganga, classical dance festivals in Chennai, and Kathakali lamp-lit theater in Kerala."
  },
  crafts: {
    title: "The Living Looms & Himalayan Diversity Trail",
    route: "Varanasi → Kutch → Shillong → Kohima",
    summary:
      "You connect deeply with human hands and regional traditions—exploring Patola and Banarasi weavers, Kutch embroiderers, and the bamboo craftspeople of the Northeast."
  }
};
