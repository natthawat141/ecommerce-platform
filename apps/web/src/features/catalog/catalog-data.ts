import type { CollectionSummary, Product } from '@vmi/contracts';

export const COLLECTIONS: CollectionSummary[] = [
  {
    slug: 'signature-reserve',
    name: { en: 'Signature Reserve', th: 'ซิกเนเจอร์ รีเสิร์ฟ' },
    tagline: { en: 'Cellular Longevity & Imperial Infusions', th: 'สารสกัดระดับเซลล์และสูตรเข้มข้นพิเศษ' },
    description: {
      en: 'Our flagship cellular formulations uniting 4°C cryo-extracted wild Panax ginseng, NAD+ botanical precursors, and saffron stigmas.',
      th: 'สูตรเรือธงระดับเซลล์ที่ผสานโสมป่าสกัดเย็น 4°C สารตั้งต้น NAD+ และเกสรหญ้าฝรั่นบริสุทธิ์',
    },
    bannerImage: '/images/feature-master.jpg',
  },
  {
    slug: 'daily-vitality',
    name: { en: 'Daily Vitality', th: 'พลังชีวิตประจำวัน' },
    tagline: { en: 'Cognitive Focus & High-Altitude Endurance', th: 'สมาธิ พลังงาน และความทนทานตลอดวัน' },
    description: {
      en: 'Precision botanical tonics crafted with wild Himalayan cordyceps, first-harvest Kyoto tencha, and Nordic marine collagen peptides.',
      th: 'เครื่องดื่มบำรุงเพื่อความกระปรี้กระเปร่าจากถั่งเช่าหิมาลัย ชาเขียวมัทฉะอูจิ และคอลลาเจนเปปไทด์จากทะเลเหนือ',
    },
    bannerImage: '/images/feature-spirit.jpg',
  },
  {
    slug: 'skin-radiance',
    name: { en: 'Skin Radiance', th: 'ผิวพรรณกระจ่างใส' },
    tagline: { en: 'Phyto-Ceramide & Antioxidant Luminosity', th: 'ไฟโตเซราไมด์และสารต้านอนุมูลอิสระ' },
    description: {
      en: 'Opalescent beauty-from-within formulas enriched with natural astaxanthin, damask rose hydrosol, and rice-derived phyto-ceramides.',
      th: 'สูตรบำรุงความกระจ่างใสจากภายใน อุดมด้วยแอสตาแซนธินธรรมชาติ น้ำดอกกุหลาบดามัสก์ และไฟโตเซราไมด์',
    },
    bannerImage: '/images/editorial-radiance.jpg',
  },
  {
    slug: 'cellar-classics',
    name: { en: 'Cellar Classics', th: 'สูตรคลาสสิกบ่มพิเศษ' },
    tagline: { en: 'Slow-Fermented & Collector Carafes', th: 'สูตรหมักบ่มระยะยาวและขวดสะสม' },
    description: {
      en: 'Small-batch heritage infusions matured slowly in oak and ceramic vessels for restorative evening nourishment.',
      th: 'สูตรสกัดและหมักบ่มอย่างพิถีพิถันในถังโอ๊คและภาชนะเซรามิก เพื่อการฟื้นฟูร่างกายยามค่ำคืน',
    },
    bannerImage: '/images/banner-maison.jpg',
  },
  {
    slug: 'gift-sets',
    name: { en: 'Gift Sets', th: 'ชุดของขวัญพิเศษ' },
    tagline: { en: 'Curated 3-Bottle Ritual Coffrets', th: 'ชุดกล่องของขวัญสำหรับโอกาสสำคัญ' },
    description: {
      en: 'Rigid midnight-navy collector chests housing full-size VMI bottles for executive gifting and private milestones.',
      th: 'กล่องของขวัญสีกรมท่าหรูหราพร้อมขวดขนาดจริงครบชุด เหมาะสำหรับมอบให้บุคคลสำคัญและผู้บริหาร',
    },
    bannerImage: '/images/bottle-coffret-set.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'vmi-sr-01',
    slug: 'signature-reserve-no-01-cellular-elixir',
    refCode: 'V1.500.1.01',
    collectionSlug: 'signature-reserve',
    collectionName: { en: 'Signature Reserve', th: 'ซิกเนเจอร์ รีเสิร์ฟ' },
    name: {
      en: 'VMI Cellular Reserve No. 01',
      th: 'วีเอ็มไอ เซลลูลาร์ รีเสิร์ฟ หมายเลข 01',
    },
    subtitle: {
      en: '500 ml · 12-Year Wild Panax & White Truffle',
      th: '500 มล. · โสมป่า 12 ปี และเห็ดทรัฟเฟิลขาว',
    },
    description: {
      en: 'Our flagship cellular longevity elixir. Cryo-extracted 12-year wild mountain Panax ginseng is blended with NAD+ botanical precursors and white truffle polyphenols in alkaline spring water.',
      th: 'สูตรเรือธงเพื่อการฟื้นฟูระดับเซลล์ สกัดเย็นโสมป่าอายุ 12 ปีร่วมกับสารตั้งต้น NAD+ และโพลีฟีนอลจากเห็ดทรัฟเฟิลขาวในน้ำแร่ธรรมชาติ',
    },
    badge: { en: 'New', th: 'ใหม่' },
    ritual: 'cellular-longevity',
    origin: 'swiss-alps',
    featuredImage: '/images/bottle-master-gold.jpg',
    detailImage: '/images/detail-master-gold.jpg',
    galleryImages: ['/images/bottle-master-gold.jpg', '/images/detail-master-gold.jpg', '/images/feature-master.jpg'],
    extractionMethod: {
      en: '4°C Cryo-Ultrasonic Percolation (72-Hour Steep)',
      th: 'สกัดเย็นด้วยคลื่นอัลตราโซนิกที่อุณหภูมิ 4°C นาน 72 ชั่วโมง',
    },
    activeCompounds: {
      en: '12-Year Wild Panax Ginseng (420 mg/serving), NAD+ Botanical Precursor Complex, White Truffle Polyphenols, Bio-Chelated Zinc',
      th: 'สารสกัดโสมป่า 12 ปี (420 มก./แก้ว), สารตั้งต้น NAD+, โพลีฟีนอลทรัฟเฟิลขาว และซิงก์คีเลต',
    },
    terroir: {
      en: 'Alpine Spring Aquifer & Changbai Mountain Reserve',
      th: 'น้ำแร่ธรรมชาติจากเทือกเขาแอลป์ และแหล่งโสมป่าภูเขาฉางไป๋',
    },
    dosageRitual: {
      en: 'Serve 30 ml chilled each morning on a clean palate, neat or over hand-cut ice.',
      th: 'ดื่มวันละ 30 มล. แช่เย็นจัดในตอนเช้าก่อนมื้ออาหาร',
    },
    shelfLife: {
      en: '24 Months Sealed · Refrigerate 30 Days After Opening',
      th: 'เก็บได้ 24 เดือนก่อนเปิด · แช่เย็นและดื่มให้หมดภายใน 30 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-sr-01-500',
        sku: 'VMI-SR01-500',
        volumeLabel: { en: '500 ml Crystal Bottle', th: 'ขวดคริสตัล 500 มล.' },
        servings: 16,
        priceThb: 5800,
        inStock: true,
      },
      {
        id: 'vmi-sr-01-750',
        sku: 'VMI-SR01-750',
        volumeLabel: { en: '750 ml Collector Carafe', th: 'ขวดสะสม 750 มล.' },
        servings: 25,
        priceThb: 8200,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-sr-04',
    slug: 'nocturne-chronobiology-no-04',
    refCode: 'V1.500.4.04',
    collectionSlug: 'signature-reserve',
    collectionName: { en: 'Signature Reserve', th: 'ซิกเนเจอร์ รีเสิร์ฟ' },
    name: {
      en: 'VMI Nocturne Restorative No. 04',
      th: 'วีเอ็มไอ น็อคเทิร์น เพื่อการพักผ่อน หมายเลข 04',
    },
    subtitle: {
      en: '500 ml · Saffron Pistil, L-Theanine & Reishi Spore',
      th: '500 มล. · หญ้าฝรั่น แอล-ธีอะนีน และสปอร์เห็ดหลินจือ',
    },
    description: {
      en: 'Formulated to support deep evening relaxation and overnight cellular repair. Combines cracked-shell Reishi spores, Kashmiri saffron crocin, and pure Suntheanine L-Theanine.',
      th: 'ออกแบบมาเพื่อช่วยให้ร่างกายผ่อนคลายลึกและฟื้นฟูยามค่ำคืน ผสานสปอร์เห็ดหลินจือกะเทาะเปลือก หญ้าฝรั่นเกรดพรีเมียม และแอล-ธีอะนีนบริสุทธิ์',
    },
    badge: { en: 'Best Seller', th: 'ขายดี' },
    ritual: 'evening-restoration',
    origin: 'swiss-alps',
    featuredImage: '/images/bottle-heritage-obsidian.jpg',
    detailImage: '/images/detail-heritage-obsidian.jpg',
    galleryImages: ['/images/bottle-heritage-obsidian.jpg', '/images/detail-heritage-obsidian.jpg', '/images/hero-home.jpg'],
    extractionMethod: {
      en: 'Vacuum Cold-Maceration Under Nitrogen Seal',
      th: 'สกัดเย็นระบบสุญญากาศภายใต้บรรยากาศไนโตรเจน',
    },
    activeCompounds: {
      en: 'Cracked-Shell Reishi Spore Oil, Saffron Stigmas (35 mg), L-Theanine (200 mg), Montmorency Tart Cherry Complex',
      th: 'น้ำมันสปอร์เห็ดหลินจือ, เกสรหญ้าฝรั่น (35 มก.), แอล-ธีอะนีน (200 มก.) และสารสกัดเชอร์รี่ทาร์ต',
    },
    terroir: {
      en: 'High-Altitude Alpine Sanctuary & Khorasan Saffron',
      th: 'แหล่งเพาะเลี้ยงบนที่ราบสูงแอลป์ และหญ้าฝรั่นโคราซาน',
    },
    dosageRitual: {
      en: 'Enjoy 30 ml forty-five minutes before sleep, lightly chilled at 10°C.',
      th: 'ดื่ม 30 มล. ก่อนเข้านอน 45 นาที ที่อุณหภูมิประมาณ 10°C',
    },
    shelfLife: {
      en: '24 Months Sealed · Refrigerate After Opening',
      th: 'เก็บได้ 24 เดือนก่อนเปิด · แช่เย็นหลังเปิดขวด',
    },
    variants: [
      {
        id: 'vmi-sr-04-500',
        sku: 'VMI-SR04-500',
        volumeLabel: { en: '500 ml Smoked Crystal', th: 'ขวดคริสตัลรมควัน 500 มล.' },
        servings: 16,
        priceThb: 6400,
        inStock: true,
      },
      {
        id: 'vmi-sr-04-750',
        sku: 'VMI-SR04-750',
        volumeLabel: { en: '750 ml Reserve Carafe', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 9100,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-sr-90',
    slug: 'imperial-gold-swiftlet-reserve',
    refCode: 'V1.750.9.00',
    collectionSlug: 'signature-reserve',
    collectionName: { en: 'Signature Reserve', th: 'ซิกเนเจอร์ รีเสิร์ฟ' },
    name: {
      en: 'VMI Imperial Swiftlet & 24K Gold',
      th: 'วีเอ็มไอ รังนกถ้ำแท้และทองคำ 24K',
    },
    subtitle: {
      en: '750 ml · Pure Cave Swiftlet Extract & 24K Colloidal Gold',
      th: '750 มล. · สารสกัดรังนกถ้ำแท้และทองคำบริสุทธิ์ 24K',
    },
    description: {
      en: 'Numbered annual batch limited to 600 decanters. High-sialic cave swiftlet glycoprotein folded gently with edible 24-karat colloidal gold and raw mountain honeydew.',
      th: 'รุ่นผลิตจำกัดปีละ 600 ขวด ผสานไกลโคโปรตีนเข้มข้นจากรังนกถ้ำธรรมชาติ กรดไซอะลิกสูง กับทองคำบริสุทธิ์ 24K และน้ำผึ้งป่าหายาก',
    },
    badge: { en: 'Limited Edition', th: 'จำนวนจำกัด' },
    ritual: 'cellular-longevity',
    origin: 'swiss-alps',
    featuredImage: '/images/bottle-master-gold.jpg',
    detailImage: '/images/detail-master-gold.jpg',
    galleryImages: ['/images/bottle-master-gold.jpg', '/images/feature-master.jpg', '/images/detail-master-gold.jpg'],
    extractionMethod: {
      en: 'Double-Boiler Porcelain Infusion (38°C Controlled)',
      th: 'ตุ๋นสกัดช้าในภาชนะพอร์ซเลนควบคุมอุณหภูมิ 38°C',
    },
    activeCompounds: {
      en: 'Bio-Active Sialic Acid Complex (1,200 mg), 24K Colloidal Gold, Raw Mountain Honeydew, Hydrolyzed Elastin',
      th: 'กรดไซอะลิกเข้มข้น (1,200 มก.), ทองคำ 24K, น้ำผึ้งป่าธรรมชาติ และอิลาสตินเปปไทด์',
    },
    terroir: {
      en: 'Andaman Limestone Caves & Pure Alpine Water',
      th: 'ถ้ำหินปูนอันดามัน และน้ำบริสุทธิ์จากเทือกเขาแอลป์',
    },
    dosageRitual: {
      en: 'Pour 40 ml into tulip stemware chilled to 12°C.',
      th: 'ริน 40 มล. แช่เย็นที่ 12°C เพื่อรสชาติและเนื้อสัมผัสที่ดีที่สุด',
    },
    shelfLife: {
      en: '18 Months Numbered Batch · Refrigerate Upon Opening',
      th: 'เก็บได้ 18 เดือน · แช่เย็นทันทีหลังเปิดขวด',
    },
    variants: [
      {
        id: 'vmi-sr-90-750',
        sku: 'VMI-GC90-750',
        volumeLabel: { en: '750 ml Imperial Carafe', th: 'ขวดคริสตัลอิมพีเรียล 750 มล.' },
        servings: 18,
        priceThb: 12800,
        inStock: true,
      },
      {
        id: 'vmi-sr-90-duo',
        sku: 'VMI-GC90-DUO',
        volumeLabel: { en: '2 × 750 ml Collector Duo', th: 'ชุดคู่สะสม 2 × 750 มล.' },
        servings: 36,
        priceThb: 24000,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-dv-01',
    slug: 'daybreak-alpine-cordyceps',
    refCode: 'V2.500.2.01',
    collectionSlug: 'daily-vitality',
    collectionName: { en: 'Daily Vitality', th: 'พลังชีวิตประจำวัน' },
    name: {
      en: 'VMI Daybreak — Himalayan Cordyceps',
      th: 'วีเอ็มไอ เดย์เบรก — ถั่งเช่าหิมาลัย',
    },
    subtitle: {
      en: '500 ml · Wild Himalayan Cordyceps & Sea Buckthorn',
      th: '500 มล. · ถั่งเช่าป่าหิมาลัยและซีบัคธอร์น',
    },
    description: {
      en: 'Precision morning performance tonic engineered for steady oxygen uptake, sharp executive focus, and sustained energy without caffeine crash.',
      th: 'สูตรเสริมพลังงานและสมาธิสำหรับผู้บริหาร ช่วยเพิ่มการนำส่งออกซิเจนและความทนทานตลอดวันโดยไม่พึ่งคาเฟอีน',
    },
    badge: { en: 'Best Seller', th: 'ขายดี' },
    ritual: 'morning-vitality',
    origin: 'himalayan-ridge',
    featuredImage: '/images/bottle-conquest-navy.jpg',
    detailImage: '/images/detail-conquest-navy.jpg',
    galleryImages: ['/images/bottle-conquest-navy.jpg', '/images/detail-conquest-navy.jpg', '/images/feature-spirit.jpg'],
    extractionMethod: {
      en: 'Sub-Zero Cellular Rupture & Micro-Filtration',
      th: 'สกัดเย็นความดันสูงพร้อมระบบกรองระดับไมครอน',
    },
    activeCompounds: {
      en: 'Wild Cordyceps Sinensis (850 mg), Organic Sea Buckthorn Omega-7, Siberian Eleuthero, B-Vitamin Matrix',
      th: 'ถั่งเช่าสายพันธุ์แท้ (850 มก.), โอเมก้า-7 จากซีบัคธอร์น, โสมไซบีเรีย และวิตามินบีรวมธรรมชาติ',
    },
    terroir: {
      en: 'Himalayan Ridge (4,200 m) & Alpine Orchards',
      th: 'เทือกเขาหิมาลัยความสูง 4,200 เมตร และสวนซีบัคธอร์นออร์แกนิก',
    },
    dosageRitual: {
      en: 'Take 30 ml prior to morning training or deep focus work; shake gently before pouring.',
      th: 'ดื่ม 30 มล. ก่อนออกกำลังกายหรือเริ่มงานสำคัญในตอนเช้า',
    },
    shelfLife: {
      en: '24 Months Unopened · 30 Days Refrigerated',
      th: 'เก็บได้ 24 เดือน · แช่เย็น 30 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-dv-01-500',
        sku: 'VMI-DV01-500',
        volumeLabel: { en: '500 ml Cobalt Bottle', th: 'ขวดแก้วโคบอลต์ 500 มล.' },
        servings: 16,
        priceThb: 3850,
        inStock: true,
      },
      {
        id: 'vmi-dv-01-750',
        sku: 'VMI-DV01-750',
        volumeLabel: { en: '750 ml Reserve Bottle', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 5400,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-dv-02',
    slug: 'peak-uji-tencha-rhodiola',
    refCode: 'V2.500.2.02',
    collectionSlug: 'daily-vitality',
    collectionName: { en: 'Daily Vitality', th: 'พลังชีวิตประจำวัน' },
    name: {
      en: 'VMI Peak — Uji Tencha & Rhodiola',
      th: 'วีเอ็มไอ พีค — มัทฉะอูจิและโรดิโอลา',
    },
    subtitle: {
      en: '500 ml · First-Harvest Kyoto Tencha & Arctic Root',
      th: '500 มล. · ชาเขียวเท็นฉะเกียวโตเก็บเกี่ยวแรกและรากโรดิโอลา',
    },
    description: {
      en: 'Vibrant botanical distillate blending shade-grown Kyoto ceremonial tencha catechins with standardized Arctic Rhodiola rosea and Lion’s Mane extract.',
      th: 'สูตรผสานคาเทชินจากชาเขียวเท็นฉะเมืองอูจิ เกียวโต กับสารสกัดรากโรดิโอลาและเห็ดยามาบูชิตาเกะเพื่อความเฉียบคมทางความคิด',
    },
    badge: { en: 'New', th: 'ใหม่' },
    ritual: 'morning-vitality',
    origin: 'kyoto-uji',
    featuredImage: '/images/bottle-spirit-emerald.jpg',
    detailImage: '/images/detail-spirit-emerald.jpg',
    galleryImages: ['/images/bottle-spirit-emerald.jpg', '/images/detail-spirit-emerald.jpg', '/images/world-laboratory.jpg'],
    extractionMethod: {
      en: 'Cold Spring Stone-Milled Botanical Percolation',
      th: 'บดหินและสกัดด้วยน้ำแร่เย็นธรรมชาติ',
    },
    activeCompounds: {
      en: 'Uji First-Flush EGCG Polyphenols, Standardized Rhodiola Rosavins (3%), Lion’s Mane Fruiting Body, Mint Hydrosol',
      th: 'โพลีฟีนอล EGCG จากชาอูจิ, โรดิโอลาโรซาวิน 3%, สารสกัดเห็ดยามาบูชิตาเกะ และมินต์ไฮโดรซอล',
    },
    terroir: {
      en: 'Uji Valley, Kyoto & Northern Arctic Tundra',
      th: 'หุบเขาอูจิ เกียวโต และเขตทุนดราตอนเหนือ',
    },
    dosageRitual: {
      en: 'Pour 30 ml over ice with sparkling mineral water at mid-morning.',
      th: 'ริน 30 มล. ผสมน้ำแร่เย็นหรือดื่มเพียวช่วงสาย',
    },
    shelfLife: {
      en: '18 Months Unopened · 28 Days Refrigerated',
      th: 'เก็บได้ 18 เดือน · แช่เย็น 28 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-dv-02-500',
        sku: 'VMI-DV02-500',
        volumeLabel: { en: '500 ml Emerald Bottle', th: 'ขวดแก้วมรกต 500 มล.' },
        servings: 16,
        priceThb: 3450,
        inStock: true,
      },
      {
        id: 'vmi-dv-02-750',
        sku: 'VMI-DV02-750',
        volumeLabel: { en: '750 ml Reserve Bottle', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 4950,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-dv-08',
    slug: 'marine-nordic-collagen-tonic',
    refCode: 'V2.500.2.08',
    collectionSlug: 'daily-vitality',
    collectionName: { en: 'Daily Vitality', th: 'พลังชีวิตประจำวัน' },
    name: {
      en: 'VMI Marine — Nordic Collagen Tonic',
      th: 'วีเอ็มไอ มารีน — คอลลาเจนไตรเปปไทด์นอร์ดิก',
    },
    subtitle: {
      en: '500 ml · 500 Da Marine Tripeptides & Kochi Yuzu',
      th: '500 มล. · คอลลาเจนโมเลกุลเล็ก 500 ดาลตัน และส้มยูซุโคจิ',
    },
    description: {
      en: 'Ultra-low-Dalton wild North Atlantic marine tripeptides paired with aromatic Kochi yuzu zest and botanical hyaluronic ferment for structural resilience.',
      th: 'คอลลาเจนไตรเปปไทด์ขนาดเล็กพิเศษจากทะเลแอตแลนติกเหนือ ผสานกลิ่นหอมสดชื่นจากส้มยูซุโคจิและไฮยาลูโรนิกจากพืช',
    },
    ritual: 'cellular-longevity',
    origin: 'nordic-marine',
    featuredImage: '/images/bottle-conquest-navy.jpg',
    detailImage: '/images/detail-conquest-navy.jpg',
    galleryImages: ['/images/bottle-conquest-navy.jpg', '/images/detail-conquest-navy.jpg'],
    extractionMethod: {
      en: 'Enzymatic Cold Hydrolysis & Ceramic Micro-Filtration',
      th: 'ไฮโดรไลซิสด้วยเอนไซม์ที่อุณหภูมิต่ำและกรองเซรามิก',
    },
    activeCompounds: {
      en: '500 Da Marine Collagen Tripeptides (8,000 mg/serving), Botanical Hyaluronic Acid, Kochi Yuzu Bioflavonoids',
      th: 'คอลลาเจนไตรเปปไทด์ 8,000 มก./แก้ว, ไฮยาลูโรนิกจากพืช และไบโอฟลาโวนอยด์จากส้มยูซุ',
    },
    terroir: {
      en: 'Norwegian Fjord Waters & Kochi Citrus Groves',
      th: 'น่านน้ำฟยอร์ดนอร์เวย์ และสวนส้มยูซุเมืองโคจิ',
    },
    dosageRitual: {
      en: 'Enjoy 30 ml daily, chilled neat or folded into cold sparkling spring water.',
      th: 'ดื่มวันละ 30 มล. แช่เย็นเป็นประจำทุกวัน',
    },
    shelfLife: {
      en: '24 Months Sealed · 30 Days Refrigerated',
      th: 'เก็บได้ 24 เดือน · แช่เย็น 30 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-dv-08-500',
        sku: 'VMI-DV08-500',
        volumeLabel: { en: '500 ml Cobalt Bottle', th: 'ขวดแก้วโคบอลต์ 500 มล.' },
        servings: 16,
        priceThb: 4200,
        inStock: true,
      },
      {
        id: 'vmi-dv-08-750',
        sku: 'VMI-DV08-750',
        volumeLabel: { en: '750 ml Reserve Bottle', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 5900,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-dv-12',
    slug: 'alpine-oxygenation-elixir',
    refCode: 'V2.500.2.12',
    collectionSlug: 'daily-vitality',
    collectionName: { en: 'Daily Vitality', th: 'พลังชีวิตประจำวัน' },
    name: {
      en: 'VMI Altitude — Edelweiss & Electrolytes',
      th: 'วีเอ็มไอ อัลติจูด — ดอกเอเดลไวส์และแร่ธาตุบริสุทธิ์',
    },
    subtitle: {
      en: '500 ml · Alpine Edelweiss, Schisandra & Trace Minerals',
      th: '500 มล. · ดอกเอเดลไวส์แอลป์ โกฐสอ และเกลือแร่ธรรมชาติ 72 ชนิด',
    },
    description: {
      en: 'Crafted for frequent travelers and high-demand days. Supports cellular hydration and circadian recovery with alpine edelweiss antioxidants and glacier trace minerals.',
      th: 'สูตรฟื้นฟูความชุ่มชื้นระดับเซลล์สำหรับนักเดินทางและผู้ทำงานหนัก ด้วยสารต้านอนุมูลอิสระจากดอกเอเดลไวส์และแร่ธาตุธรรมชาติ',
    },
    badge: { en: 'New', th: 'ใหม่' },
    ritual: 'morning-vitality',
    origin: 'swiss-alps',
    featuredImage: '/images/bottle-spirit-emerald.jpg',
    detailImage: '/images/detail-spirit-emerald.jpg',
    galleryImages: ['/images/bottle-spirit-emerald.jpg', '/images/feature-spirit.jpg', '/images/detail-spirit-emerald.jpg'],
    extractionMethod: {
      en: 'High-Altitude Vacuum Hydro-Distillation',
      th: 'กลั่นสกัดด้วยไอน้ำสุญญากาศอุณหภูมิต่ำ',
    },
    activeCompounds: {
      en: 'Edelweiss Extract, Five-Flavor Schisandra Berry, 72 Ionic Trace Minerals',
      th: 'สารสกัดดอกเอเดลไวส์, ชิแซนดราเบอร์รี และแร่ธาตุไอออนิก 72 ชนิด',
    },
    terroir: {
      en: 'High Alpine Glacial Reserve',
      th: 'เขตสงวนพันธุ์พืชเทือกเขาแอลป์',
    },
    dosageRitual: {
      en: 'Take 30 ml before flights or during afternoon recovery.',
      th: 'ดื่ม 30 มล. ก่อนเดินทางหรือช่วงบ่ายเพื่อคืนความสดชื่น',
    },
    shelfLife: {
      en: '24 Months Sealed · 30 Days Refrigerated',
      th: 'เก็บได้ 24 เดือน · แช่เย็น 30 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-dv-12-500',
        sku: 'VMI-DV12-500',
        volumeLabel: { en: '500 ml Emerald Bottle', th: 'ขวดแก้วมรกต 500 มล.' },
        servings: 16,
        priceThb: 3950,
        inStock: true,
      },
      {
        id: 'vmi-dv-12-750',
        sku: 'VMI-DV12-750',
        volumeLabel: { en: '750 ml Reserve Bottle', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 5600,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-sr-rad01',
    slug: 'pearl-damask-rose-astaxanthin',
    refCode: 'V3.500.3.01',
    collectionSlug: 'skin-radiance',
    collectionName: { en: 'Skin Radiance', th: 'ผิวพรรณกระจ่างใส' },
    name: {
      en: 'VMI Pearl — Damask Rose & Astaxanthin',
      th: 'วีเอ็มไอ เพิร์ล — กุหลาบดามัสก์และแอสตาแซนธิน',
    },
    subtitle: {
      en: '500 ml · Liposomal Astaxanthin & White Peony',
      th: '500 มล. · แอสตาแซนธินไลโปโซมและโบตั๋นขาว',
    },
    description: {
      en: 'Luminous beauty-from-within elixir uniting Icelandic Haematococcus astaxanthin with dawn-harvested Damask rose hydrosol and fermented white peony.',
      th: 'สูตรบำรุงผิวกระจ่างใสจากภายใน ผสานแอสตาแซนธินจากไอซ์แลนด์กับน้ำสกัดกลีบกุหลาบดามัสก์ยามเช้าและโบตั๋นขาวหมักบ่ม',
    },
    badge: { en: 'New', th: 'ใหม่' },
    ritual: 'skin-radiance',
    origin: 'nordic-marine',
    featuredImage: '/images/bottle-primaluna-pearl.jpg',
    detailImage: '/images/detail-primaluna-pearl.jpg',
    galleryImages: ['/images/bottle-primaluna-pearl.jpg', '/images/detail-primaluna-pearl.jpg', '/images/editorial-radiance.jpg'],
    extractionMethod: {
      en: 'Cold Liposomal Encapsulation & Hydro-Distillation',
      th: 'ห่อหุ้มสารสำคัญด้วยเทคโนโลยีไลโปโซมเย็น',
    },
    activeCompounds: {
      en: 'Liposomal Natural Astaxanthin (12 mg), Rosa Damascena Hydrosol, White Peony Paeoniflorin, Glutathione Precursors',
      th: 'แอสตาแซนธินธรรมชาติ (12 มก.), ไฮโดรซอลกุหลาบดามัสก์, สารสกัดโบตั๋นขาว และสารตั้งต้นกลูตาไธโอน',
    },
    terroir: {
      en: 'Icelandic Bio-Domes & Kazanlak Rose Valley',
      th: 'ฟาร์มชีวภาพไอซ์แลนด์ และหุบเขากุหลาบคาซานลัค',
    },
    dosageRitual: {
      en: 'Sip 30 ml chilled in the late afternoon as a daily skin-radiance ritual.',
      th: 'จิบวันละ 30 มล. แบบแช่เย็นในช่วงบ่าย',
    },
    shelfLife: {
      en: '18 Months Sealed · Refrigerate After Opening',
      th: 'เก็บได้ 18 เดือน · แช่เย็นหลังเปิดขวด',
    },
    variants: [
      {
        id: 'vmi-rad-01-500',
        sku: 'VMI-RD01-500',
        volumeLabel: { en: '500 ml Pearl Bottle', th: 'ขวดมุกด้าน 500 มล.' },
        servings: 16,
        priceThb: 4900,
        inStock: true,
      },
      {
        id: 'vmi-rad-01-750',
        sku: 'VMI-RD01-750',
        volumeLabel: { en: '750 ml Reserve Bottle', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 6900,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-sr-rad06',
    slug: 'radiance-white-mulberry-ceramide',
    refCode: 'V3.500.3.06',
    collectionSlug: 'skin-radiance',
    collectionName: { en: 'Skin Radiance', th: 'ผิวพรรณกระจ่างใส' },
    name: {
      en: 'VMI Silk — White Mulberry & Ceramide',
      th: 'วีเอ็มไอ ซิลค์ — มัลเบอร์รีขาวและไฟโตเซราไมด์',
    },
    subtitle: {
      en: '500 ml · Japanese Phyto-Ceramides & Glacier Water',
      th: '500 มล. · ไฟโตเซราไมด์จากข้าวญี่ปุ่นและน้ำแร่บริสุทธิ์',
    },
    description: {
      en: 'Delicate opalescent elixir balanced for skin barrier hydration and tone clarity, anchored by rice-derived glucosylceramides and Japanese white mulberry leaf.',
      th: 'สูตรเสริมเกราะความชุ่มชื้นผิวและความเรียบเนียน ด้วยกลูโคซิลเซราไมด์จากข้าวญี่ปุ่นและใบมัลเบอร์รีขาว',
    },
    badge: { en: 'Best Seller', th: 'ขายดี' },
    ritual: 'skin-radiance',
    origin: 'kyoto-uji',
    featuredImage: '/images/bottle-primaluna-pearl.jpg',
    detailImage: '/images/detail-primaluna-pearl.jpg',
    galleryImages: ['/images/bottle-primaluna-pearl.jpg', '/images/detail-primaluna-pearl.jpg', '/images/editorial-radiance.jpg'],
    extractionMethod: {
      en: 'Iso-Osmotic Cold Liposomal Dispersion',
      th: 'การกระจายตัวอนุภาคไลโปโซมแบบไอโซออสโมติกอุณหภูมิต่ำ',
    },
    activeCompounds: {
      en: 'Japanese Rice Phyto-Ceramides, White Mulberry Polyphenols, Acerola Vitamin C',
      th: 'ไฟโตเซราไมด์จากข้าวญี่ปุ่น, โพลีฟีนอลมัลเบอร์รีขาว และวิตามินซีจากอะเซโรลาเชอร์รี่',
    },
    terroir: {
      en: 'Niigata Rice Harvest & Alpine Spring Water',
      th: 'แหล่งปลูกข้าวนีงาตะ ญี่ปุ่น และน้ำแร่เทือกเขาแอลป์',
    },
    dosageRitual: {
      en: 'Take 30 ml chilled before breakfast or before evening skincare.',
      th: 'ดื่ม 30 มล. แช่เย็นก่อนอาหารเช้าหรือก่อนนอน',
    },
    shelfLife: {
      en: '24 Months Sealed · 30 Days Refrigerated',
      th: 'เก็บได้ 24 เดือน · แช่เย็น 30 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-rad-06-500',
        sku: 'VMI-RD06-500',
        volumeLabel: { en: '500 ml Pearl Bottle', th: 'ขวดมุกด้าน 500 มล.' },
        servings: 16,
        priceThb: 5200,
        inStock: true,
      },
      {
        id: 'vmi-rad-06-750',
        sku: 'VMI-RD06-750',
        volumeLabel: { en: '750 ml Reserve Bottle', th: 'ขวดรีเสิร์ฟ 750 มล.' },
        servings: 25,
        priceThb: 7400,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-cc-01',
    slug: 'cellar-1924-aged-black-garlic',
    refCode: 'V4.750.4.01',
    collectionSlug: 'cellar-classics',
    collectionName: { en: 'Cellar Classics', th: 'สูตรคลาสสิกบ่มพิเศษ' },
    name: {
      en: 'VMI Cellar — Oak-Aged Black Botanical',
      th: 'วีเอ็มไอ เซลลาร์ — สูตรหมักบ่มถังโอ๊ค 90 วัน',
    },
    subtitle: {
      en: '750 ml · Aged S-Allyl-Cysteine Ferment & Wild Honey',
      th: '750 มล. · สารหมักบ่มเข้มข้นและน้ำผึ้งป่าธรรมชาติ',
    },
    description: {
      en: 'Ninety-day slow-fermented S-allyl-cysteine black botanical extract matured in toasted oak casks with wild schisandra berries and raw chestnut honey.',
      th: 'สารสกัดหมักบ่มช้านาน 90 วันในถังไม้โอ๊คเพื่อสร้าง S-allyl-cysteine ที่ดูดซึมง่าย ผสานผลชิแซนดราเบอร์รีและน้ำผึ้งป่า',
    },
    badge: { en: 'Limited Edition', th: 'จำนวนจำกัด' },
    ritual: 'evening-restoration',
    origin: 'swiss-alps',
    featuredImage: '/images/bottle-heritage-obsidian.jpg',
    detailImage: '/images/detail-heritage-obsidian.jpg',
    galleryImages: ['/images/bottle-heritage-obsidian.jpg', '/images/detail-heritage-obsidian.jpg', '/images/world-concierge.jpg'],
    extractionMethod: {
      en: '90-Day Controlled Fermentation & Oak Cask Aging',
      th: 'หมักบ่มควบคุมอุณหภูมินาน 90 วันในถังไม้โอ๊ค',
    },
    activeCompounds: {
      en: 'S-Allyl-Cysteine (SAC) Concentrate, Schisandra Lignans, Raw Chestnut Honey Enzymes, Resveratrol',
      th: 'สาร SAC เข้มข้น, ลิกแนนจากชิแซนดรา, เอนไซม์น้ำผึ้งป่า และเรสเวอราทรอล',
    },
    terroir: {
      en: 'Toasted European Oak Cellars',
      th: 'โรงบ่มถังโอ๊คยุโรปควบคุมความชื้น',
    },
    dosageRitual: {
      en: 'Decant 25 ml at 14°C as a post-dinner longevity tonic.',
      th: 'รินดื่ม 25 มล. หลังมื้อเย็นที่อุณหภูมิ 14°C',
    },
    shelfLife: {
      en: '36 Months Cellar Condition · 45 Days After Opening',
      th: 'เก็บได้ 36 เดือน · ดื่มให้หมดภายใน 45 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-cc-01-750',
        sku: 'VMI-CC01-750',
        volumeLabel: { en: '750 ml Obsidian Carafe', th: 'ขวดออบซิเดียน 750 มล.' },
        servings: 30,
        priceThb: 7900,
        inStock: true,
      },
      {
        id: 'vmi-cc-01-1000',
        sku: 'VMI-CC01-1000',
        volumeLabel: { en: '1000 ml Atelier Magnum', th: 'ขวดใหญ่แม็กนัม 1,000 มล.' },
        servings: 40,
        priceThb: 10200,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-cc-08',
    slug: 'grand-classic-silver-needle-pearl',
    refCode: 'V4.750.4.08',
    collectionSlug: 'cellar-classics',
    collectionName: { en: 'Cellar Classics', th: 'สูตรคลาสสิกบ่มพิเศษ' },
    name: {
      en: 'VMI Classic — Silver Needle & Nano-Pearl',
      th: 'วีเอ็มไอ คลาสสิก — ชาขาวเข็มเงินและผงไข่มุกนาโน',
    },
    subtitle: {
      en: '750 ml · Imperial White Tea Infusion & Nano-Pearl',
      th: '750 มล. · ชาขาวเข็มเงินสกัดเย็นและแร่ธาตุไข่มุกน้ำจืด',
    },
    description: {
      en: 'Timeless elegance bottled in cut crystal. First-bud Silver Needle white tea slow-steeped 48 hours at 5°C with levigated pearl calcium and elderflower.',
      th: 'ชาขาวเข็มเงินยอดแรกสกัดเย็น 48 ชั่วโมงที่อุณหภูมิ 5°C ผสานแคลเซียมจากไข่มุกบดละเอียดระดับนาโนและดอกเอลเดอร์ฟลาวเวอร์',
    },
    badge: { en: 'Best Seller', th: 'ขายดี' },
    ritual: 'skin-radiance',
    origin: 'kyoto-uji',
    featuredImage: '/images/bottle-master-gold.jpg',
    detailImage: '/images/detail-master-gold.jpg',
    galleryImages: ['/images/bottle-master-gold.jpg', '/images/detail-master-gold.jpg', '/images/banner-maison.jpg'],
    extractionMethod: {
      en: '48-Hour Alpine Cold Brew & Ultrasonic Dispersion',
      th: 'สกัดเย็น 48 ชั่วโมงและกระจายอนุภาคด้วยอัลตราโซนิก',
    },
    activeCompounds: {
      en: 'Silver Needle White Tea Polyphenols, Micronized Pearl Conchiolin, Wild Elderflower, L-Theanine',
      th: 'โพลีฟีนอลชาขาวเข็มเงิน, คอนคิโอลินจากไข่มุก, ดอกเอลเดอร์ฟลาวเวอร์ และแอล-ธีอะนีน',
    },
    terroir: {
      en: 'Highland Mist Tea Gardens & Alpine Spring',
      th: 'ไร่ชาขาวบนยอดเขาสูงและน้ำแร่บริสุทธิ์',
    },
    dosageRitual: {
      en: 'Serve chilled at 8°C in tall fluted crystal stemware.',
      th: 'เสิร์ฟเย็นที่ 8°C ในแก้วคริสตัลทรงสูง',
    },
    shelfLife: {
      en: '18 Months Sealed · 30 Days Refrigerated',
      th: 'เก็บได้ 18 เดือน · แช่เย็น 30 วันหลังเปิด',
    },
    variants: [
      {
        id: 'vmi-cc-08-750',
        sku: 'VMI-CC08-750',
        volumeLabel: { en: '750 ml Crystal Carafe', th: 'ขวดคริสตัล 750 มล.' },
        servings: 25,
        priceThb: 8600,
        inStock: true,
      },
    ],
  },
  {
    id: 'vmi-gs-01',
    slug: 'sovereign-ritual-3-bottle-coffret',
    refCode: 'V5.150.5.00',
    collectionSlug: 'gift-sets',
    collectionName: { en: 'Gift Sets', th: 'ชุดของขวัญพิเศษ' },
    name: {
      en: 'VMI Sovereign 3-Bottle Ritual Set',
      th: 'วีเอ็มไอ ซอฟเวอเรน ชุดของขวัญ 3 ขวดครบวงจร',
    },
    subtitle: {
      en: '1,500 ml Total · 24-Hour Morning, Skin & Night Trilogy',
      th: 'รวม 1,500 มล. · ชุดบำรุงครบเช้า กลางวัน และก่อนนอน',
    },
    description: {
      en: 'Presented inside our midnight-navy suede collector box. Houses full-size bottles of Cellular Reserve No. 01, Daybreak Cordyceps, and Pearl Astaxanthin.',
      th: 'บรรจุในกล่องสะสมบุกำมะหยี่สีกรมท่า ประกอบด้วยขวดขนาดจริง 3 สูตร เพื่อการดูแลสุขภาพและผิวพรรณครบ 24 ชั่วโมง',
    },
    badge: { en: 'Gift Set', th: 'ชุดของขวัญ' },
    ritual: 'cellular-longevity',
    origin: 'swiss-alps',
    featuredImage: '/images/bottle-coffret-set.jpg',
    detailImage: '/images/detail-coffret-set.jpg',
    galleryImages: ['/images/bottle-coffret-set.jpg', '/images/detail-coffret-set.jpg', '/images/hero-home.jpg'],
    extractionMethod: {
      en: 'Full-Spectrum Tri-Phase Cold Botanical Extraction',
      th: 'สกัดเย็นครบทั้ง 3 ช่วงเวลาทางชีวภาพของร่างกาย',
    },
    activeCompounds: {
      en: 'Complete Trio: NAD+ Panax Complex + Wild Cordyceps + Liposomal Astaxanthin & Damask Rose',
      th: 'ครบ 3 พลัง: โสมป่า NAD+ + ถั่งเช่าหิมาลัย + แอสตาแซนธินและกุหลาบดามัสก์',
    },
    terroir: {
      en: 'Swiss Alps · Himalayas · Nordic Bio-Reserves',
      th: 'เทือกเขาแอลป์ · หิมาลัย · แหล่งชีวภาพนอร์ดิก',
    },
    dosageRitual: {
      en: 'Morning: Daybreak (30 ml) · Afternoon: Pearl (30 ml) · Reserve: Cellular No. 01 (30 ml).',
      th: 'เช้า: เดย์เบรก (30 มล.) · บ่าย: เพิร์ล (30 มล.) · เย็น: เซลลูลาร์ 01 (30 มล.)',
    },
    shelfLife: {
      en: '24 Months Sealed · Includes Numbered Tasting Guide',
      th: 'เก็บได้ 24 เดือน · มาพร้อมคู่มือแนะนำการดื่มเฉพาะบุคคล',
    },
    variants: [
      {
        id: 'vmi-gs-01-1500',
        sku: 'VMI-GS-1500',
        volumeLabel: { en: '3 × 500 ml Gift Box', th: 'ชุดกล่องของขวัญ 3 × 500 มล.' },
        servings: 48,
        priceThb: 14500,
        inStock: true,
      },
      {
        id: 'vmi-gs-01-2250',
        sku: 'VMI-GS-2250',
        volumeLabel: { en: '3 × 750 ml Grand Chest', th: 'ชุดหีบสะสมใหญ่ 3 × 750 มล.' },
        servings: 75,
        priceThb: 19800,
        inStock: true,
      },
    ],
  },
];

export function formatThb(amountThb: number, currency: 'THB' | 'USD' = 'THB'): string {
  if (currency === 'USD') {
    const usd = amountThb / 34.5;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(usd);
  }
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountThb);
}
