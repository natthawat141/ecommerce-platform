import fs from 'node:fs';
import path from 'node:path';
import { getPayload } from 'payload';
import config from '../payload.config';

// Load local .env if run directly via tsx without pre-exported variables
const envPath = path.resolve(process.cwd(), '.env');
if (!process.env.PAYLOAD_DATABASE_URL && fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (!process.env[k]) {
        process.env[k] = v;
      }
    }
  }
}

const PRODUCT_STORIES = [
  {
    commerceHandle: 'signature-reserve-no-01-cellular-elixir',
    commerceProductSku: 'VMI-SR01-500',
    titleEn: 'VMI Cellular Reserve No. 01 — The Cryo-Extraction Narrative',
    titleTh: 'VMI เซลลูลาร์ รีเสิร์ฟ หมายเลข 01 — เรื่องราวการสกัดเย็นระดับเซลล์',
    extractionStoryEn:
      '4°C Cryo-Ultrasonic Percolation (72-Hour Steep) preserving heat-sensitive ginsenosides and white truffle polyphenols inside alpine spring water.',
    extractionStoryTh:
      'สกัดเย็นด้วยคลื่นอัลตราโซนิกที่อุณหภูมิ 4°C นาน 72 ชั่วโมง เพื่อคงคุณค่าจินเซนโนไซด์จากโสมป่า 12 ปีและโพลีฟีนอลทรัฟเฟิลขาวอย่างสมบูรณ์',
    originNarrativeEn: 'Alpine Spring Aquifer & Changbai Mountain Reserve',
    originNarrativeTh: 'น้ำแร่ธรรมชาติจากเทือกเขาแอลป์ และแหล่งโสมป่าภูเขาฉางไป๋',
  },
  {
    commerceHandle: 'nocturne-chronobiology-no-04',
    commerceProductSku: 'VMI-SR04-500',
    titleEn: 'VMI Nocturne Restorative No. 04 — Evening Chronobiology',
    titleTh: 'VMI น็อคเทิร์น หมายเลข 04 — ศาสตร์แห่งการฟื้นฟูยามค่ำคืน',
    extractionStoryEn:
      'Vacuum Cold-Maceration Under Nitrogen Seal uniting cracked-shell Reishi spores, Kashmiri saffron stigmas, and pure Suntheanine L-Theanine.',
    extractionStoryTh:
      'สกัดเย็นระบบสุญญากาศภายใต้บรรยากาศไนโตรเจน ผสานสปอร์เห็ดหลินจือกะเทาะเปลือก หญ้าฝรั่นโคราซาน และแอล-ธีอะนีนบริสุทธิ์',
    originNarrativeEn: 'High-Altitude Alpine Sanctuary & Khorasan Saffron',
    originNarrativeTh: 'แหล่งเพาะเลี้ยงบนที่ราบสูงแอลป์ และหญ้าฝรั่นโคราซาน',
  },
  {
    commerceHandle: 'imperial-gold-swiftlet-reserve',
    commerceProductSku: 'VMI-GC90-750',
    titleEn: 'VMI Imperial Swiftlet & 24K Gold — Annual Limited Decanter',
    titleTh: 'VMI รังนกถ้ำแท้และทองคำ 24K — รุ่นผลิตจำกัดประจำปี',
    extractionStoryEn:
      'Double-Boiler Porcelain Infusion (38°C Controlled) uniting high-sialic cave swiftlet glycoproteins with 24-karat colloidal gold and mountain honeydew.',
    extractionStoryTh:
      'ตุ๋นสกัดช้าในภาชนะพอร์ซเลนควบคุมอุณหภูมิ 38°C ผสานไกลโคโปรตีนกรดไซอะลิกสูงจากรังนกถ้ำธรรมชาติกับทองคำบริสุทธิ์ 24K',
    originNarrativeEn: 'Andaman Limestone Caves & Pure Alpine Water',
    originNarrativeTh: 'ถ้ำหินปูนอันดามัน และน้ำบริสุทธิ์จากเทือกเขาแอลป์',
  },
  {
    commerceHandle: 'daybreak-alpine-cordyceps',
    commerceProductSku: 'VMI-DV01-500',
    titleEn: 'VMI Daybreak — High-Altitude Oxygenation Ritual',
    titleTh: 'วีเอ็มไอ เดย์เบรก — พลังออกซิเจนจากถั่งเช่าหิมาลัย',
    extractionStoryEn:
      'Sub-Zero Cellular Rupture & Micro-Filtration delivering wild Himalayan cordyceps and organic sea buckthorn omega-7 without caffeine.',
    extractionStoryTh:
      'สกัดเย็นความดันสูงพร้อมระบบกรองระดับไมครอน เพื่อส่งมอบถั่งเช่าป่าหิมาลัยและโอเมก้า-7 จากซีบัคธอร์นโดยปราศจากคาเฟอีน',
    originNarrativeEn: 'Himalayan Ridge (4,200 m) & Alpine Orchards',
    originNarrativeTh: 'เทือกเขาหิมาลัยความสูง 4,200 เมตร และสวนซีบัคธอร์นออร์แกนิก',
  },
  {
    commerceHandle: 'peak-uji-tencha-rhodiola',
    commerceProductSku: 'VMI-DV02-500',
    titleEn: 'VMI Peak — Kyoto First-Flush & Arctic Adaptogen',
    titleTh: 'วีเอ็มไอ พีค — มัทฉะอูจิเก็บเกี่ยวแรกและรากโรดิโอลา',
    extractionStoryEn:
      'Cold Spring Stone-Milled Botanical Percolation marrying first-harvest Uji tencha catechins with standardized Arctic Rhodiola rosea.',
    extractionStoryTh:
      'บดหินและสกัดด้วยน้ำแร่เย็นธรรมชาติ ผสานคาเทชินจากชาเขียวเท็นฉะเมืองอูจิกับสารสกัดรากโรดิโอลาและเห็ดยามาบูชิตาเกะ',
    originNarrativeEn: 'Uji Valley, Kyoto & Northern Arctic Tundra',
    originNarrativeTh: 'หุบเขาอูจิ เกียวโต และเขตทุนดราตอนเหนือ',
  },
  {
    commerceHandle: 'marine-nordic-collagen-tonic',
    commerceProductSku: 'VMI-DV08-500',
    titleEn: 'VMI Marine — 500 Da Nordic Peptide Architecture',
    titleTh: 'วีเอ็มไอ มารีน — คอลลาเจนไตรเปปไทด์นอร์ดิก 500 ดาลตัน',
    extractionStoryEn:
      'Enzymatic Cold Hydrolysis & Ceramic Micro-Filtration isolating 500-Dalton wild North Atlantic marine tripeptides brightened with Kochi yuzu.',
    extractionStoryTh:
      'ไฮโดรไลซิสด้วยเอนไซม์ที่อุณหภูมิต่ำและกรองเซรามิก คัดเฉพาะไตรเปปไทด์ขนาดเล็กพิเศษจากทะเลแอตแลนติกเหนือผสานส้มยูซุโคจิ',
    originNarrativeEn: 'Norwegian Fjord Waters & Kochi Citrus Groves',
    originNarrativeTh: 'น่านน้ำฟยอร์ดนอร์เวย์ และสวนส้มยูซุเมืองโคจิ',
  },
  {
    commerceHandle: 'alpine-oxygenation-elixir',
    commerceProductSku: 'VMI-DV12-500',
    titleEn: 'VMI Altitude — Glacial Electrolytes & Edelweiss',
    titleTh: 'วีเอ็มไอ อัลติจูด — ดอกเอเดลไวส์แอลป์และแร่ธาตุ 72 ชนิด',
    extractionStoryEn:
      'High-Altitude Vacuum Hydro-Distillation preserving alpine edelweiss antioxidants alongside 72 ionic glacial trace minerals.',
    extractionStoryTh:
      'กลั่นสกัดด้วยไอน้ำสุญญากาศอุณหภูมิต่ำ คงสารต้านอนุมูลอิสระจากดอกเอเดลไวส์และแร่ธาตุไอออนิก 72 ชนิดจากธารน้ำแข็ง',
    originNarrativeEn: 'High Alpine Glacial Reserve',
    originNarrativeTh: 'เขตสงวนพันธุ์พืชเทือกเขาแอลป์',
  },
  {
    commerceHandle: 'pearl-damask-rose-astaxanthin',
    commerceProductSku: 'VMI-RD01-500',
    titleEn: 'VMI Pearl — Liposomal Luminosity Dossier',
    titleTh: 'วีเอ็มไอ เพิร์ล — ความกระจ่างใสระดับไลโปโซม',
    extractionStoryEn:
      'Cold Liposomal Encapsulation & Hydro-Distillation suspending Icelandic Haematococcus astaxanthin in dawn-harvested Damask rose hydrosol.',
    extractionStoryTh:
      'ห่อหุ้มสารสำคัญด้วยเทคโนโลยีไลโปโซมเย็น ผสานแอสตาแซนธินจากไอซ์แลนด์และน้ำสกัดกลีบกุหลาบดามัสก์ยามเช้า',
    originNarrativeEn: 'Icelandic Bio-Domes & Kazanlak Rose Valley',
    originNarrativeTh: 'ฟาร์มชีวภาพไอซ์แลนด์ และหุบเขากุหลาบคาซานลัค',
  },
  {
    commerceHandle: 'radiance-white-mulberry-ceramide',
    commerceProductSku: 'VMI-RD06-500',
    titleEn: 'VMI Silk — Phyto-Ceramide Barrier Craft',
    titleTh: 'วีเอ็มไอ ซิลค์ — มัลเบอร์รีขาวและไฟโตเซราไมด์ญี่ปุ่น',
    extractionStoryEn:
      'Iso-Osmotic Cold Liposomal Dispersion pairing Niigata rice-derived glucosylceramides with Japanese white mulberry leaf polyphenols.',
    extractionStoryTh:
      'การกระจายตัวอนุภาคไลโปโซมแบบไอโซออสโมติกอุณหภูมิต่ำ ผสานกลูโคซิลเซราไมด์จากข้าวญี่ปุ่นและใบมัลเบอร์รีขาว',
    originNarrativeEn: 'Niigata Rice Harvest & Alpine Spring Water',
    originNarrativeTh: 'แหล่งปลูกข้าวนีงาตะ ญี่ปุ่น และน้ำแร่เทือกเขาแอลป์',
  },
  {
    commerceHandle: 'cellar-1924-aged-black-garlic',
    commerceProductSku: 'VMI-CC01-750',
    titleEn: 'VMI Cellar — Ninety-Day Oak Cask Maturation',
    titleTh: 'วีเอ็มไอ เซลลาร์ — สูตรหมักบ่มถังโอ๊ค 90 วัน',
    extractionStoryEn:
      '90-Day Controlled Fermentation & Oak Cask Aging yielding bio-available S-allyl-cysteine softened with wild chestnut honey.',
    extractionStoryTh:
      'หมักบ่มควบคุมอุณหภูมินาน 90 วันในถังไม้โอ๊คยุโรป เพื่อสร้างสาร S-allyl-cysteine ที่ดูดซึมง่ายพร้อมน้ำผึ้งป่าธรรมชาติ',
    originNarrativeEn: 'Toasted European Oak Cellars',
    originNarrativeTh: 'โรงบ่มถังโอ๊คยุโรปควบคุมความชื้น',
  },
  {
    commerceHandle: 'grand-classic-silver-needle-pearl',
    commerceProductSku: 'VMI-CC08-750',
    titleEn: 'VMI Classic — 48-Hour Silver Needle Cold Brew',
    titleTh: 'วีเอ็มไอ คลาสสิก — ชาขาวเข็มเงินสกัดเย็น 48 ชั่วโมง',
    extractionStoryEn:
      '48-Hour Alpine Cold Brew & Ultrasonic Dispersion harmonizing first-bud Silver Needle white tea with micronized pearl conchiolin.',
    extractionStoryTh:
      'สกัดเย็น 48 ชั่วโมงที่อุณหภูมิ 5°C ผสานชาขาวเข็มเงินยอดแรกกับแร่ธาตุไข่มุกบดละเอียดระดับนาโนและดอกเอลเดอร์ฟลาวเวอร์',
    originNarrativeEn: 'Highland Mist Tea Gardens & Alpine Spring',
    originNarrativeTh: 'ไร่ชาขาวบนยอดเขาสูงและน้ำแร่บริสุทธิ์',
  },
  {
    commerceHandle: 'sovereign-ritual-3-bottle-coffret',
    commerceProductSku: 'VMI-GS-1500',
    titleEn: 'VMI Sovereign Coffret — 24-Hour Circadian Trilogy',
    titleTh: 'วีเอ็มไอ ซอฟเวอเรน — ชุดของขวัญครบวงจร 24 ชั่วโมง',
    extractionStoryEn:
      'Full-Spectrum Tri-Phase Cold Botanical Extraction pairing Daybreak Cordyceps, Pearl Astaxanthin, and Cellular Reserve No. 01.',
    extractionStoryTh:
      'สกัดเย็นครบทั้ง 3 ช่วงเวลาทางชีวภาพ รวมสูตรเดย์เบรก เพิร์ล และเซลลูลาร์ รีเสิร์ฟ หมายเลข 01 ในกล่องสะสมบุกำมะหยี่สีกรมท่า',
    originNarrativeEn: 'Swiss Alps · Himalayas · Nordic Bio-Reserves',
    originNarrativeTh: 'เทือกเขาแอลป์ · หิมาลัย · แหล่งชีวภาพนอร์ดิก',
  },
];

const LOUNGES = [
  {
    slug: 'bangkok-gaysorn-village',
    nameEn: 'VMI Flagship Atelier — Gaysorn Village',
    nameTh: 'VMI แฟลกชิป อาเตอลิเยร์ — เกษรวิลเลจ กรุงเทพฯ',
    city: 'Bangkok',
    addressEn: 'Level 2, Gaysorn Tower, 999 Ploenchit Road, Lumphini, Pathum Wan, Bangkok 10330',
    addressTh: 'ชั้น 2 เกษรทาวเวอร์ 999 ถนนเพลินจิต แขวงลุมพินี เขตปทุมวัน กรุงเทพฯ 10330',
    hoursEn: 'Daily 10:00 – 20:00 (Private Tasting by Appointment)',
    hoursTh: 'เปิดบริการทุกวัน 10:00 – 20:00 น. (นัดหมายชิมสูตรเฉพาะบุคคล)',
    conciergePhone: '+66 2 656 1888',
    appointmentUrl: '/lounges?atelier=bangkok-gaysorn-village',
  },
  {
    slug: 'singapore-marina-bay',
    nameEn: 'VMI Sanctuary — Marina Bay Sands',
    nameTh: 'VMI แซงชัวรี — มารีน่า เบย์ แซนด์ส สิงคโปร์',
    city: 'Singapore',
    addressEn: 'B1-48 The Shoppes at Marina Bay Sands, 2 Bayfront Avenue, Singapore 018972',
    addressTh: 'B1-48 เดอะชอปส์ แอท มารีน่า เบย์ แซนด์ส 2 เบย์ฟรอนต์ อเวนิว สิงคโปร์ 018972',
    hoursEn: 'Daily 10:30 – 22:00',
    hoursTh: 'เปิดบริการทุกวัน 10:30 – 22:00 น.',
    conciergePhone: '+65 6688 9120',
    appointmentUrl: '/lounges?atelier=singapore-marina-bay',
  },
  {
    slug: 'zurich-bahnhofstrasse',
    nameEn: 'VMI Formulation Salon — Bahnhofstrasse',
    nameTh: 'VMI ฟอร์มูเลชัน ซาลอน — บาห์นฮอฟสตราสเซอ ซูริก',
    city: 'Zurich',
    addressEn: 'Bahnhofstrasse 42, 8001 Zürich, Switzerland',
    addressTh: 'Bahnhofstrasse 42, 8001 ซูริก ประเทศสวิตเซอร์แลนด์',
    hoursEn: 'Mon–Sat 09:30 – 18:30',
    hoursTh: 'จันทร์–เสาร์ 09:30 – 18:30 น.',
    conciergePhone: '+41 44 580 2410',
    appointmentUrl: '/lounges?atelier=zurich-bahnhofstrasse',
  },
];

const ARTICLES = [
  {
    slug: 'why-4c-cryo-extraction-preserves-bioactives',
    titleEn: 'Why 4°C Cryo-Ultrasonic Extraction Preserves Delicate Botanicals',
    titleTh: 'ทำไมการสกัดเย็น 4°C ด้วยคลื่นอัลตราโซนิกจึงคงคุณค่าสารสำคัญได้เหนือกว่า',
    category: 'Formulation Science',
    publishedAt: '2026-11-15T08:00:00.000Z',
    excerptEn:
      'Thermal pasteurization degrades fragile ginsenosides and polyphenols. Inside our 72-hour sub-ambient cold percolation protocol.',
    excerptTh:
      'ความร้อนสูงทำลายจินเซนโนไซด์และโพลีฟีนอลที่บอบบาง เจาะลึกกระบวนการสกัดเย็น 72 ชั่วโมงที่อุณหภูมิ 4°C ของ VMI',
    bodyEn:
      'Conventional tonic manufacturing relies on high-temperature decoction, sacrificing volatile aromatics and cellular cofactors. At VMI, botanical matrices are immersed in alkaline alpine spring water at precisely 4°C and subjected to controlled ultrasonic cavitation across 72 hours, preserving native bioactivity without synthetic preservatives.',
    bodyTh:
      'การต้มสกัดแบบดั้งเดิมด้วยความร้อนสูงทำให้สารพฤกษเคมีและกลิ่นหอมระเหยสูญเสียคุณภาพ ที่ VMI เราแช่สกัดวัตถุดิบในน้ำแร่อัลคาไลน์จากเทือกเขาแอลป์ที่อุณหภูมิ 4°C ต่อเนื่อง 72 ชั่วโมง ควบคู่คลื่นอัลตราโซนิกความถี่เฉพาะ เพื่อรักษาสารออกฤทธิ์ตามธรรมชาติโดยไม่ต้องพึ่งสารกันเสียสังเคราะห์',
  },
  {
    slug: 'circadian-botanical-rituals-morning-to-nocturne',
    titleEn: 'Circadian Botanical Rituals: From Alpine Daybreak to Nocturne',
    titleTh: 'ศาสตร์แห่งจังหวะชีวภาพ: จากพลังงานยามเช้าสู่การฟื้นฟูยามค่ำคืน',
    category: 'Longevity Journal',
    publishedAt: '2026-11-22T08:00:00.000Z',
    excerptEn:
      'Aligning Himalayan cordyceps, liposomal astaxanthin, and saffron-reishi infusions with the body’s 24-hour metabolic rhythm.',
    excerptTh:
      'การจัดสมดุลถั่งเช่าหิมาลัย แอสตาแซนธินไลโปโซม และหญ้าฝรั่น-หลินจือ ให้สอดคล้องกับนาฬิกาชีวภาพ 24 ชั่วโมงของร่างกาย',
    bodyEn:
      'True cellular longevity respects circadian timing. Morning formulations emphasize mitochondrial oxygenation and calm focus without jitter, afternoon rituals shield skin lipids from oxidative stress, and evening nocturne blends support restorative deep-sleep architecture.',
    bodyTh:
      'การดูแลสุขภาพระดับเซลล์อย่างยั่งยืนต้องสอดคล้องกับนาฬิกาชีวภาพ สูตรยามเช้าช่วยเพิ่มการนำส่งออกซิเจนและสมาธิโดยไม่พึ่งคาเฟอีน สูตรยามบ่ายช่วยปกป้องเซลล์ผิวจากความเครียดออกซิเดชัน และสูตรยามค่ำคืนช่วยส่งเสริมการนอนหลับลึกเพื่อการซ่อมแซมเซลล์',
  },
];

async function runSeed() {
  const payload = await getPayload({ config });

  const adminEmail = process.env.PAYLOAD_ADMIN_EMAIL?.trim();
  const adminPassword = process.env.PAYLOAD_ADMIN_PASSWORD;
  const adminFirstName = process.env.PAYLOAD_ADMIN_FIRST_NAME?.trim() || 'Admin';
  const adminLastName = process.env.PAYLOAD_ADMIN_LAST_NAME?.trim() || 'User';

  if (adminEmail && adminPassword) {
    const existingUsers = await payload.find({
      collection: 'users',
      where: { email: { equals: adminEmail } },
      limit: 1,
      overrideAccess: true,
    });

    if (existingUsers.docs.length === 0) {
      await payload.create({
        collection: 'users',
        data: {
          email: adminEmail,
          password: adminPassword,
          firstName: adminFirstName,
          lastName: adminLastName,
          role: 'super_admin',
        },
        overrideAccess: true,
      });
      console.log(`Created Payload super_admin: ${adminEmail}`);
    } else {
      console.log(`Payload super_admin already exists: ${adminEmail}`);
    }
  } else {
    console.log(
      'Skipping Payload super_admin seed (set PAYLOAD_ADMIN_EMAIL and PAYLOAD_ADMIN_PASSWORD to create one).',
    );
  }

  for (const story of PRODUCT_STORIES) {
    const found = await payload.find({
      collection: 'product-stories',
      where: { commerceHandle: { equals: story.commerceHandle } },
      limit: 1,
      overrideAccess: true,
    });
    if (found.docs.length === 0) {
      await payload.create({
        collection: 'product-stories',
        data: story,
        overrideAccess: true,
      });
    }
  }
  console.log(`Synced ${PRODUCT_STORIES.length} ProductStories in Payload CMS.`);

  for (const lounge of LOUNGES) {
    const found = await payload.find({
      collection: 'lounges',
      where: { slug: { equals: lounge.slug } },
      limit: 1,
      overrideAccess: true,
    });
    if (found.docs.length === 0) {
      await payload.create({
        collection: 'lounges',
        data: lounge,
        overrideAccess: true,
      });
    }
  }
  console.log(`Synced ${LOUNGES.length} Lounges in Payload CMS.`);

  for (const article of ARTICLES) {
    const found = await payload.find({
      collection: 'articles',
      where: { slug: { equals: article.slug } },
      limit: 1,
      overrideAccess: true,
    });
    if (found.docs.length === 0) {
      await payload.create({
        collection: 'articles',
        data: article,
        overrideAccess: true,
      });
    }
  }
  console.log(`Synced ${ARTICLES.length} Articles in Payload CMS.`);

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      brandMottoEn: 'Longevity, elevated.',
      brandMottoTh: 'ศาสตร์แห่งการฟื้นฟูระดับเซลล์',
      heroHeadlineEn: 'VMI Cellular Reserve No. 01',
      heroHeadlineTh: 'VMI เซลลูลาร์ รีเสิร์ฟ No. 01',
      conciergeEmail: 'concierge@vmi-wellness.com',
      conciergeLineId: '@VMIWellness',
      announcementEnabled: false,
    },
    overrideAccess: true,
  });
  console.log('Updated SiteSettings global in Payload CMS.');
}

runSeed()
  .then(() => {
    console.log('SEED_PAYLOAD_OK');
    process.exit(0);
  })
  .catch((err) => {
    console.error('SEED_PAYLOAD_FAILED:', err);
    process.exit(1);
  });
