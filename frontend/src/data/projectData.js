export const PROJECT_META = {
  title: 'IP-SAKTI Sahayak',
  subtitle: 'A Multilingual, Source-Cited AI Assistant for Intellectual Property & Regulatory Guidance in Ayurveda',
  sihId: 'SIH26045',
  ministry: 'Ministry of AYUSH · WIPO · TKDL',
  institution: 'Lovely Professional University, Phagwara, Punjab',
  academicYear: '2023–27',
  branch: 'B.Tech CSE (Data Science)',
  tagline: 'Protecting India’s 5,000-Year Agricultural & Ayurvedic Heritage — One Query at a Time',
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', speechCode: 'en-IN' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', speechCode: 'hi-IN' },
  { code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', speechCode: 'hi-IN' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', speechCode: 'ta-IN' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', speechCode: 'ml-IN' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', speechCode: 'bn-IN' },
];

export const SAMPLE_QUERIES = [
  {
    lang: 'hi',
    label: 'हिन्दी · Haldi / Turmeric Patent',
    query: 'क्या हल्दी के पारंपरिक घाव भरने वाले उपयोग पर नया पेटेंट मिल सकता है?',
  },
  {
    lang: 'en',
    label: 'English · Section 3(p) & Extraction',
    query: 'Can I patent a novel cold-press extraction process for Ashwagandha under Patents Act Section 3(p)?',
  },
  {
    lang: 'en',
    label: 'English · Farmers & Plant Varieties',
    query: 'What rights do Indian farmers have over medicinal plants and traditional crop seeds under PPV&FR and Biodiversity Act?',
  },
  {
    lang: 'sa',
    label: 'संस्कृतम् · Prior Art Protection',
    query: 'चरकसंहितायां वर्णितानां औषधीनां पेटण्ट्-संरक्षणं कथं भवति?',
  },
  {
    lang: 'ta',
    label: 'தமிழ் · GI Tag for Herbs & Crops',
    query: 'பாரம்பரிய பயிர்கள் மற்றும் மூலிகைகளுக்கு புவியியல் குறியீடு (GI) எவ்வாறு பெறுவது?',
  },
  {
    lang: 'bn',
    label: 'বাংলা · Biopiracy & NBA Approval',
    query: 'জৈববৈচিত্র্য আইন ২০০২ অনুযায়ী ঐতিহ্যবাহী জ্ঞান ব্যবহারের নিয়ম কী?',
  },
];

export const LEGAL_SOURCES = [
  {
    id: 'patents_act_1970',
    category: 'Core Indian Law',
    isMvpDownloaded: true,
    title: 'The Patents Act, 1970',
    shortName: 'Patents Act, 1970',
    jurisdiction: 'India · India Code',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf',
    importantSections: [
      { code: 'Section 3(p)', desc: 'Excludes inventions which in effect are traditional knowledge or aggregation/duplication of known properties of traditionally known components.' },
      { code: 'Section 3(e)', desc: 'Excludes mere admixtures resulting only in the aggregation of properties of components unless synergistic efficacy is proven.' },
      { code: 'Section 3(j)', desc: 'Excludes plants and animals in whole or any part thereof other than micro-organisms, including seeds, varieties, and essentially biological processes.' },
      { code: 'Section 13', desc: 'Search for anticipation by previous publication and by prior claim during patent examination.' },
      { code: 'Section 48', desc: 'Exclusive rights conferred upon the patentee for product and process patents.' },
      { code: 'Section 59', desc: 'Supplementary provisions as to amendment of application or specification.' },
    ],
    farmerRelevance: 'Prevents foreign or corporate monopolization of traditional herbs like Haldi, Neem, and Ashwagandha while guiding genuine novel extraction methods.',
  },
  {
    id: 'gi_act_1999',
    category: 'Core Indian Law',
    isMvpDownloaded: true,
    title: 'Geographical Indications of Goods (Registration & Protection) Act, 1999',
    shortName: 'GI Act, 1999',
    jurisdiction: 'India · India Code',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf',
    importantSections: [
      { code: 'Section 2', desc: 'Definitions of geographical indication, agricultural goods, natural goods, and producer associations.' },
      { code: 'Section 9', desc: 'Prohibition of registration of certain GIs (deceptive, contrary to law, generic names).' },
      { code: 'Section 11', desc: 'Application for registration by associations of persons, producers, or farmer collectives.' },
      { code: 'Section 21', desc: 'Rights conferred by registration — exclusive right to use GI and obtain relief against infringement.' },
      { code: 'Section 22', desc: 'Infringement of registered geographical indications and unfair competition remedies.' },
    ],
    farmerRelevance: 'Empowers farming communities & regional growers (e.g., Basmati, Darjeeling Tea, Kashmiri Saffron, Erode Turmeric) to protect origin-linked crops.',
  },
  {
    id: 'biodiversity_act_2002',
    category: 'Core Indian Law',
    isMvpDownloaded: true,
    title: 'The Biological Diversity Act, 2002',
    shortName: 'Biological Diversity Act, 2002',
    jurisdiction: 'India · India Code',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf',
    importantSections: [
      { code: 'Section 3 & 4', desc: 'Prior approval of National Biodiversity Authority (NBA) required for foreign entities accessing Indian bio-resources or research results.' },
      { code: 'Section 6', desc: 'Mandatory NBA approval before applying for any IPR based on biological resources obtained from India.' },
      { code: 'Section 7', desc: 'Prior intimation to State Biodiversity Board (SBB) by Indian citizens/entities for commercial utilization.' },
      { code: 'Section 21', desc: 'Determination of Equitable Benefit Sharing (ABS) with local biodiversity management committees and communities.' },
    ],
    farmerRelevance: 'Guarantees fair monetary and non-monetary benefit sharing to rural communities, local vaidyas, and Biodiversity Management Committees.',
  },
  {
    id: 'wipo_tk_overview',
    category: 'International Source',
    isMvpDownloaded: true,
    title: 'WIPO Traditional Knowledge Portal',
    shortName: 'WIPO TK Portal',
    jurisdiction: 'International · WIPO',
    url: 'https://www.wipo.int/en/web/traditional-knowledge/',
    importantSections: [
      { code: 'TK & TCEs', desc: 'Global policy frameworks for safeguarding Traditional Knowledge (TK), Genetic Resources (GRs), and Traditional Cultural Expressions.' },
      { code: 'Defensive Protection', desc: 'Ensuring patent examiners worldwide have access to prior-art databases like India’s TKDL to reject erroneous patents.' },
    ],
    farmerRelevance: 'Connects village-level knowledge to global patent examination standards to stop cross-border biopiracy.',
  },
  {
    id: 'wto_trips_agreement',
    category: 'International Source',
    isMvpDownloaded: true,
    title: 'WTO TRIPS Agreement (Official Text)',
    shortName: 'WTO TRIPS Agreement',
    jurisdiction: 'International · WTO',
    url: 'https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm',
    importantSections: [
      { code: 'Article 22 & 23', desc: 'Global minimum standards for protection of Geographical Indications.' },
      { code: 'Article 27.1 & 27.3(b)', desc: 'Patentable subject matter and exclusions for plants, animals, and sui generis plant variety protection.' },
      { code: 'Article 39', desc: 'Protection of undisclosed information and trade secrets.' },
    ],
    farmerRelevance: 'Defines how India balances international trade obligations with sui generis protection for farmers’ varieties and medicinal crops.',
  },
  {
    id: 'ppvfr_act_2001',
    category: 'Core Indian Law',
    isMvpDownloaded: false,
    title: 'Protection of Plant Varieties and Farmers’ Rights Act, 2001',
    shortName: 'PPV&FR Act, 2001',
    jurisdiction: 'India · India Code',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/1909/1/A2001-53.pdf',
    importantSections: [
      { code: 'Section 39', desc: 'Farmers’ Rights — right to save, use, sow, resow, exchange, share, or sell farm produce including seed of protected varieties.' },
      { code: 'Section 41', desc: 'Rights of communities and compensation for contribution in evolution of any variety.' },
      { code: 'Gene Fund', desc: 'National Gene Fund supporting conservation of agro-biodiversity and medicinal plant landraces.' },
    ],
    farmerRelevance: 'Crown jewel of Indian agricultural law — protects farmers’ right to save & share seeds and register traditional landraces.',
  },
  {
    id: 'dpdp_act_2023',
    category: 'Core Indian Law',
    isMvpDownloaded: false,
    title: 'Digital Personal Data Protection Act, 2023',
    shortName: 'DPDP Act, 2023',
    jurisdiction: 'India · India Code',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf',
    importantSections: [
      { code: 'Section 4 & 6', desc: 'Lawful purpose and explicit, informed consent in clear vernacular language before processing digital personal data.' },
      { code: 'Data Sovereignty', desc: 'Ensures sensitive farmer & vaidya formulation queries stay local on edge kiosks with zero unauthorized cloud transfer.' },
    ],
    farmerRelevance: 'Drives IP-SAKTI’s offline-first kiosk architecture so unpublished herbal innovations never leak to external cloud APIs.',
  },
  {
    id: 'wipo_gratk_2024',
    category: 'International Source',
    isMvpDownloaded: false,
    title: 'WIPO 2024 Treaty on Genetic Resources & Traditional Knowledge',
    shortName: 'WIPO 2024 GRATK Treaty',
    jurisdiction: 'International · WIPO',
    url: 'https://www.wipo.int/en/web/treaties/ip/gratk/index',
    importantSections: [
      { code: 'Article 3', desc: 'Mandatory disclosure of country of origin / source of genetic resources and associated traditional knowledge in patent applications.' },
      { code: 'Information Systems', desc: 'Supports national databases like TKDL in international patent examination.' },
    ],
    farmerRelevance: 'Historic 2024 milestone requiring patent applicants globally to disclose when an invention uses Indian crops or tribal/Ayurvedic knowledge.',
  },
  {
    id: 'wipo_india_profile',
    category: 'International Source',
    isMvpDownloaded: false,
    title: 'WIPO India IP-Law Profile (WIPO Lex)',
    shortName: 'WIPO India Profile',
    jurisdiction: 'International · WIPO Lex',
    url: 'https://www.wipo.int/wipolex/en/treaties/members/profile/IN',
    importantSections: [
      { code: 'Treaty Membership', desc: 'Tracks India’s accessions to Paris Convention, PCT, Madrid Protocol, and CBD/Nagoya obligations.' },
    ],
    farmerRelevance: 'Gives startups and FPOs a single reference map of international treaties India participates in.',
  },
];

export const BIOPIRACY_CASES = [
  {
    year: '1995',
    crop: 'Haldi (Turmeric)',
    botanical: 'Curcuma longa',
    dispute: 'USPTO Patent No. 5,401,504 granted to University of Mississippi Medical Center for using turmeric to heal wounds.',
    outcome: 'CSIR challenged using ancient Sanskrit texts & Ayurvedic treatises as prior art. USPTO revoked all claims in 1997 — after heavy legal expense.',
    lesson: 'Proved that undocumented or unindexed oral & vernacular knowledge is vulnerable unless searchable prior-art systems protect it proactively.',
    color: 'turmeric',
  },
  {
    year: '1994',
    crop: 'Neem (Azadirachtin)',
    botanical: 'Azadirachta indica',
    dispute: 'European Patent Office (EPO Patent 0436257) granted to W.R. Grace & USDA for fungicidal neem oil extraction.',
    outcome: 'Revoked by EPO in 2000 (and upheld in 2005) after years of evidence showing Indian farmers had used neem extracts for centuries.',
    lesson: 'Inspired creation of the Traditional Knowledge Digital Library (TKDL) — now needing accessible multilingual AI for grassroots farmers & vaidyas.',
    color: 'paddy',
  },
  {
    year: '1997–2001',
    crop: 'Basmati Rice',
    botanical: 'Oryza sativa',
    dispute: 'RiceTec Inc. (Texas) obtained US patent on "Basmati" rice lines & grains, threatening Indian and Indo-Gangetic farmers’ export livelihoods.',
    outcome: '16 of 20 claims struck down/withdrawn after Indian challenge; highlighted urgency of Geographical Indication (GI) protection.',
    lesson: 'Showed why GI Act (1999) + PPV&FR Act (2001) + prior-art checks are vital shields for Indian agricultural heritage.',
    color: 'terracotta',
  },
];

export const IMPACT_STATS = [
  { value: '3.5L+', label: 'TKDL Formulations', sub: 'Traditional knowledge prior art corpus' },
  { value: '6', label: 'Indian Languages', sub: 'Hindi, Sanskrit, English, Tamil, Malayalam, Bengali' },
  { value: '40%', label: 'Target Rejection Drop', sub: 'Pre-submission patent eligibility screening' },
  { value: '₹5K–20K', label: 'Consult Cost Saved', sub: 'Free grassroots IP guidance per query' },
  { value: '$150B', label: 'AYUSH 2030 Vision', sub: 'Growing from $18B with stronger IP ecosystem' },
  { value: '100%', label: 'Offline Privacy', sub: 'Aligned with DPDP Act 2023 on edge kiosks' },
];

export const ARCHITECTURE_LAYERS = [
  {
    layer: '01',
    name: 'User Interface Layer',
    tech: 'React.js · Streamlit MVP · Whisper.cpp · Web Speech',
    role: 'Accepts voice, vernacular text, or formulation descriptions from rural farmers, vaidyas, and startups.',
  },
  {
    layer: '02',
    name: 'Multilingual Processing Layer',
    tech: 'fastText · IndicTrans2 (AI4Bharat)',
    role: 'Detects Hindi, Sanskrit, Tamil, Malayalam, Bengali, or English and maps domain terms accurately without losing Ayurvedic meaning.',
  },
  {
    layer: '03',
    name: 'Retrieval & Indexing Layer',
    tech: 'Indic-BERT · ChromaDB · Cross-Encoder Reranker',
    role: 'Embeds queries into 384-dim vectors, retrieves top legal/TKDL chunks, and reranks top 3–5 statutes (Section 3(p), GI, NBA, TRIPS).',
  },
  {
    layer: '04',
    name: 'Constrained Generation Layer',
    tech: 'Qwen-2.5 (3B/7B/14B quantized via Ollama / llama.cpp)',
    role: 'Strict citation-enforced prompt ensures zero hallucination — answers only from verified retrieved legal and textual chunks.',
  },
  {
    layer: '05',
    name: 'Citation & Eligibility Engine',
    tech: 'Python · FastAPI · Cosine Similarity Classifier',
    role: 'Validates inline statutory citations and computes Proactive Patent Eligibility Score (Prior Art vs Uncertain vs Potentially Novel).',
  },
  {
    layer: '06',
    name: 'Edge Kiosk & Output Layer',
    tech: 'Raspberry Pi 4/5 (8GB) · 7" Touch · Offline SQLite',
    role: 'Delivers cited vernacular text + spoken audio offline with zero data leaving the rural clinic or FPO center.',
  },
];

export const HARDWARE_BOM = [
  { item: 'Raspberry Pi 4 / 5 (8GB RAM)', role: 'Local edge compute for quantized LLM + vector store', cost: '₹6,500' },
  { item: '7-inch IPS Touchscreen Display', role: 'Vernacular touch interface for farmers & vaidyas', cost: '₹3,500' },
  { item: 'USB Plug-and-Play Microphone', role: 'Regional voice query capture (Whisper.cpp)', cost: '₹500' },
  { item: 'Speaker (USB / 3.5mm)', role: 'Spoken audio guidance in local languages', cost: '₹800' },
  { item: '64GB SanDisk Ultra MicroSD', role: 'Stores OS, quantized weights & 25GB legal/TK corpus', cost: '₹600' },
  { item: '5V 3A Official Power Supply', role: 'Stable low-power (7.5W avg) operation / solar-UPS ready', cost: '₹500' },
  { item: 'Wooden / Acrylic Kiosk Enclosure', role: 'Dust-resistant village clinic & FPO desk housing', cost: '₹1,500' },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 1 · MVP (Current)',
    timeline: 'Weeks 1–6',
    title: 'Legal Corpus + FastAPI + Farmer-First Web Portal',
    items: [
      'Download & index 5 core MVP legal sources (Patents Act, GI Act, Biodiversity Act, WIPO TK, TRIPS)',
      'Section-cited Search & Ask Sahayak Q&A endpoint in FastAPI',
      'Proactive Patent Eligibility & Section 3(p) Prior-Art Scorer',
    ],
  },
  {
    phase: 'Phase 2 · Multilingual & RAG',
    timeline: 'Weeks 7–14',
    title: 'Semantic Embeddings + IndicTrans2 + TKDL Integration',
    items: [
      'Indic-BERT vector indexing in ChromaDB + cross-encoder reranking',
      '6-language query & response translation verified on 500+ Q&A pairs',
      'AYUSH e-Granthalaya & TKDL prior-art connector (subject to institutional access)',
    ],
  },
  {
    phase: 'Phase 3 · Edge Hardware Kiosk',
    timeline: 'Weeks 15–20',
    title: 'Offline Raspberry Pi Kiosk + Voice Interface',
    items: [
      '4-bit Q4_K_M quantization via llama.cpp (3B/7B tuned for 8GB Pi RAM)',
      'Whisper.cpp offline speech-to-text + Coqui/pyttsx3 voice output',
      'Zero-cloud DPDP 2023 compliant deployment in Punjab pilot clinics',
    ],
  },
  {
    phase: 'Phase 4 · National Scale',
    timeline: '1–5 Years Vision',
    title: 'Manuscript Vision, Blockchain Registry & Global AYUSH',
    items: [
      'Image queries for palm-leaf manuscripts & herbs using Vision-Language Models',
      'Blockchain timestamped Prior-Art Registry for rural innovators & FPOs',
      'Extension to Unani, Siddha, Yoga & Homeopathy with IPO/WIPO portal sync',
    ],
  },
];
