import json
import math
import os
import re
from collections import Counter
from typing import Dict, List, Optional, Tuple
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="IP-SAKTI Sahayak API",
    description="BM25 + Statutory Citation RAG API for Ayurveda & Indian Agriculture IP Guidance",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CHUNKS_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "processed", "legal_chunks.json")

STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "been", "being", "but", "by",
    "can", "could", "did", "do", "does", "for", "from", "get", "had", "has",
    "have", "how", "i", "if", "in", "into", "is", "it", "its", "may", "me",
    "might", "my", "no", "not", "of", "on", "or", "our", "should", "so", "such",
    "tell", "than", "that", "the", "their", "them", "then", "there", "these",
    "they", "this", "to", "under", "us", "was", "we", "were", "what", "when",
    "where", "which", "who", "why", "will", "with", "would", "you", "your",
    "about", "explain", "give", "please", "want", "know", "need", "help",
}

# Authoritative statutory anchor chunks ensuring exact coverage of core highlighted sections
STATUTORY_ANCHORS = [
    {
        "chunk_id": "anchor_patents_3p",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 10,
        "section_hint": "Section 3(p)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 3(p) of The Patents Act, 1970 (inserted by the 2002 Amendment): An invention which, in effect, is traditional knowledge or which is an aggregation or duplication of known properties of traditionally known component or components is not an invention and cannot be patented (e.g., traditional Haldi/Turmeric wound healing or Neem fungicidal uses).",
        "guidance": "Traditional Ayurvedic uses already known in texts or village practice cannot be patented as a product. To qualify for patent protection, you must demonstrate a genuinely new technical process, purification, or unexpected synergistic efficacy.",
    },
    {
        "chunk_id": "anchor_patents_3e",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 10,
        "section_hint": "Section 3(e)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 3(e) of The Patents Act, 1970: A substance obtained by a mere admixture resulting only in the aggregation of the properties of the components thereof or a process for producing such substance is not an invention unless experimental data proves unexpected synergistic efficacy.",
        "guidance": "Simply mixing two or more herbs (e.g., Ashwagandha + Tulsi powder) is barred under Section 3(e) unless lab/clinical data proves the combined effect exceeds the sum of individual effects.",
    },
    {
        "chunk_id": "anchor_patents_3j",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 10,
        "section_hint": "Section 3(j)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 3(j) of The Patents Act, 1970: Plants and animals in whole or any part thereof other than micro-organisms, including seeds, varieties and species and essentially biological processes for production or propagation of plants and animals are excluded from patentability.",
        "guidance": "Seeds, whole medicinal plants, and traditional breeding methods cannot be patented under the Patents Act; protect new or farmer plant varieties under the PPV&FR Act, 2001 instead.",
    },
    {
        "chunk_id": "anchor_patents_13_25_48_59",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 18,
        "section_hint": "Sections 13, 25(2)(k), 48 & 59",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 13 mandates patent examiner search for anticipation by previous publication and prior claim. Section 25(2)(k) allows opposition if the claimed invention was anticipated by oral or written knowledge available within any local or indigenous community. Section 48 confers exclusive patent rights, and Section 59 governs specification amendments.",
        "guidance": "Documenting village/Ayurvedic knowledge helps challenge wrongful patents under Section 25(2)(k) and Section 13 prior-art searches.",
    },
    {
        "chunk_id": "anchor_gi_2_9_11",
        "doc_id": "gi_act_1999",
        "title": "Geographical Indications of Goods Act, 1999",
        "jurisdiction": "India",
        "page": 5,
        "section_hint": "Sections 2, 9 & 11",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf",
        "text": "Under the Geographical Indications of Goods (Registration and Protection) Act, 1999: Section 2 defines a Geographical Indication for agricultural, natural, or manufactured goods linked to a specific territory. Section 9 prohibits deceptive or generic indications. Section 11 enables any association of persons, producers, or farmer collectives (FPOs) to apply for GI registration.",
        "guidance": "Farmer Producer Organizations (FPOs) and regional grower collectives can apply under Section 11 to protect origin-linked crops like Basmati Rice, Kashmiri Saffron, Erode Turmeric, or Darjeeling Tea.",
    },
    {
        "chunk_id": "anchor_gi_21_22",
        "doc_id": "gi_act_1999",
        "title": "Geographical Indications of Goods Act, 1999",
        "jurisdiction": "India",
        "page": 14,
        "section_hint": "Sections 21 & 22",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf",
        "text": "Section 21 of the GI Act, 1999 grants registered proprietors and authorized users the exclusive right to use the Geographical Indication and obtain legal relief against infringement. Section 22 defines infringement and remedies against unauthorized commercial misuse or passing off.",
        "guidance": "Once registered, authorized local farmers gain exclusive marketing rights and legal remedies against outsiders selling counterfeit regional crops.",
    },
    {
        "chunk_id": "anchor_bda_3_4_6_7_21",
        "doc_id": "biodiversity_act_2002",
        "title": "The Biological Diversity Act, 2002",
        "jurisdiction": "India",
        "page": 4,
        "section_hint": "Sections 3, 4, 6, 7 & 21",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf",
        "text": "Under The Biological Diversity Act, 2002: Sections 3 and 4 require prior approval from the National Biodiversity Authority (NBA) for foreign persons/entities accessing Indian biological resources or associated knowledge. Section 6 makes NBA approval mandatory before applying for any IPR based on Indian biological resources. Section 7 requires prior intimation to the State Biodiversity Board (SBB) by Indian entities for commercial utilization, and Section 21 ensures equitable Access and Benefit Sharing (ABS) with local Biodiversity Management Committees.",
        "guidance": "Before filing any patent in India or abroad using Indian herbs or crop bio-resources, obtain NBA clearance under Section 6 and ensure fair Benefit Sharing (ABS) under Section 21.",
    },
    {
        "chunk_id": "anchor_ppvfr_39_41",
        "doc_id": "ppvfr_act_2001",
        "title": "Protection of Plant Varieties and Farmers' Rights Act, 2001",
        "jurisdiction": "India",
        "page": 22,
        "section_hint": "Sections 39 & 41",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1909/1/A2001-53.pdf",
        "text": "Section 39 of the PPV&FR Act, 2001 protects Farmers' Rights: a farmer is entitled to save, use, sow, resow, exchange, share, or sell farm produce including seed of a variety protected under the Act (provided it is not sold as branded seed). Section 41 recognizes community rights and compensation from the National Gene Fund for rural conservation of landraces and medicinal plants.",
        "guidance": "Indian farmers retain full legal rights to save, exchange, and sell non-branded seeds and register traditional landraces or medicinal plant varieties.",
    },
    {
        "chunk_id": "anchor_dpdp_2023",
        "doc_id": "dpdp_act_2023",
        "title": "Digital Personal Data Protection Act, 2023",
        "jurisdiction": "India",
        "page": 5,
        "section_hint": "Sections 4 & 6 (Consent & Privacy)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf",
        "text": "The Digital Personal Data Protection (DPDP) Act, 2023 requires lawful purpose, clear vernacular notice, and explicit informed consent before processing personal digital data. Offline edge inference ensures unpublished herbal formulations and farmer IP queries remain private on local kiosks without external cloud exposure.",
        "guidance": "Never upload unpublished rural formulations to unverified cloud chatbots; use offline/local systems to protect trade secrets and DPDP compliance.",
    },
    {
        "chunk_id": "anchor_trips_22_27_39",
        "doc_id": "wto_trips_agreement",
        "title": "WTO TRIPS Agreement",
        "jurisdiction": "International",
        "page": 1,
        "section_hint": "Articles 22, 23, 27 & 39",
        "url": "https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm",
        "text": "WTO TRIPS Agreement: Article 22 sets global standards for Geographical Indications protection against misleading public claims. Article 27.1 defines patentable inventions (novel, inventive step, industrial applicability), while Article 27.3(b) allows members to exclude plants and animals from patentability while providing effective sui generis plant variety protection. Article 39 protects undisclosed information (trade secrets).",
        "guidance": "India uses TRIPS Article 27.3(b) flexibility to exclude plant/seed patents (Patents Act Sec 3(j)) and protect farmers through the sui generis PPV&FR Act, 2001.",
    },
    {
        "chunk_id": "anchor_wipo_tk_gratk",
        "doc_id": "wipo_tk_overview",
        "title": "WIPO Traditional Knowledge & 2024 GRATK Treaty",
        "jurisdiction": "International",
        "page": 1,
        "section_hint": "WIPO TK & 2024 GRATK Treaty",
        "url": "https://www.wipo.int/en/web/traditional-knowledge/",
        "text": "WIPO's Traditional Knowledge framework provides defensive protection (using prior-art databases like India's TKDL with 3.5 lakh+ formulations) and positive protection. The 2024 WIPO Treaty on Intellectual Property, Genetic Resources and Associated Traditional Knowledge (GRATK) mandates that patent applicants disclose the country of origin or source of genetic resources and associated traditional knowledge.",
        "guidance": "International patent filings using Indian herbs or genetic resources must disclose their Indian origin and traditional knowledge source under the 2024 WIPO GRATK Treaty.",
    },
    {
        "chunk_id": "anchor_biopiracy_cases",
        "doc_id": "wipo_tk_overview",
        "title": "Historical Biopiracy Cases & TKDL Defense",
        "jurisdiction": "India / International",
        "page": 1,
        "section_hint": "Turmeric (1995), Neem (1994) & Basmati Disputes",
        "url": "https://www.wipo.int/en/web/traditional-knowledge/",
        "text": "Landmark biopiracy disputes include: (1) Turmeric Patent (1995) — USPTO Patent 5,401,504 for wound healing revoked after CSIR proved prior art from Sanskrit/Ayurvedic texts; (2) Neem Patent (1994) — EPO patent on fungicidal neem extract revoked after India's challenge; (3) Basmati Rice dispute against RiceTec Inc., where 16 of 20 claims were invalidated and led to stronger GI protection.",
        "guidance": "These cases led to India's Traditional Knowledge Digital Library (TKDL) and highlight why prior-art checking before filing is critical.",
    },
]

# Query expansion mappings (maps regional/Ayurvedic/crop terms to exact legal vocabulary)
CONCEPT_EXPANSIONS: Dict[str, List[str]] = {
    "haldi": ["turmeric", "3(p)", "traditional", "knowledge", "wound"],
    "हल्दी": ["turmeric", "haldi", "3(p)", "traditional", "knowledge", "patent", "wound"],
    "turmeric": ["haldi", "3(p)", "traditional", "knowledge", "wound", "biopiracy"],
    "neem": ["azadirachta", "3(p)", "traditional", "knowledge", "biodiversity", "fungicidal"],
    "नीम": ["neem", "3(p)", "traditional", "knowledge", "biodiversity"],
    "ashwagandha": ["withania", "3(p)", "3(e)", "extraction", "process", "biodiversity"],
    "अश्वगंधा": ["ashwagandha", "3(p)", "3(e)", "extraction", "process"],
    "basmati": ["geographical", "indication", "section 11", "section 21", "article 22", "rice"],
    "बासमती": ["basmati", "geographical", "indication", "section 11", "section 21"],
    "farmer": ["farmers", "seed", "variety", "ppv", "section 39", "benefit", "gi"],
    "farmers": ["farmer", "seed", "variety", "ppv", "section 39", "benefit", "gi"],
    "किसान": ["farmer", "farmers", "seed", "section 39", "ppv", "geographical"],
    "seed": ["seeds", "3(j)", "ppv", "section 39", "variety", "farmers"],
    "seeds": ["seed", "3(j)", "ppv", "section 39", "variety", "farmers"],
    "बीज": ["seed", "seeds", "3(j)", "section 39", "ppv"],
    "biodiversity": ["biological", "diversity", "nba", "benefit", "sharing", "section 6", "section 21"],
    "nba": ["biological", "diversity", "national", "biodiversity", "authority", "section 6"],
    "abs": ["benefit", "sharing", "biodiversity", "section 21"],
    "gi": ["geographical", "indication", "indications", "section 11", "section 21", "article 22"],
    "privacy": ["dpdp", "data", "protection", "offline", "consent"],
    "dpdp": ["data", "protection", "privacy", "consent", "offline"],
    "tkdl": ["traditional", "knowledge", "3(p)", "wipo", "turmeric", "neem"],
    "biopiracy": ["turmeric", "neem", "basmati", "3(p)", "tkdl", "wipo", "gratk"],
    "patent": ["patents", "3(p)", "3(e)", "3(j)", "section 13", "section 48", "article 27"],
    "पेटेंट": ["patent", "patents", "3(p)", "3(e)", "section 13", "traditional", "knowledge"],
    "औषधीनां": ["traditional", "knowledge", "3(p)", "ayurveda", "wipo", "patent"],
    "पுவியியல்": ["geographical", "indication", "section 11", "section 21"],
    "জৈববৈচিত্র্য": ["biological", "diversity", "nba", "section 6", "section 21"],
    "आयुर्वेद": ["ayurveda", "traditional", "knowledge", "3(p)", "biodiversity"],
    "ayurvedic": ["ayurveda", "traditional", "knowledge", "3(p)", "3(e)", "biodiversity"],
    "ayurveda": ["ayurvedic", "traditional", "knowledge", "3(p)", "3(e)", "biodiversity"],
}

LOCALIZED_HEADERS = {
    "hi": "हिन्दी सारांश (स्रोत-आधारित कानूनी मार्गदर्शन):",
    "sa": "संस्कृतम् सारांशः (प्रमाण-आधारितम्):",
    "ta": "தமிழ் சுருக்கம் (சட்ட ஆதாரங்களுடன்):",
    "ml": "മലയാളം സംഗ്രഹം (നിയമ ആധാരങ്ങളോടെ):",
    "bn": "বাংলা সারসংক্ষেপ (আইনগত তথ্যসূত্রসহ):",
}

LOCALIZED_NOTES = {
    "hi": "आयुर्वेद और कृषि से जुड़े पारंपरिक ज्ञान (जैसे हल्दी, नीम) पर सीधे उत्पाद पेटेंट धारा 3(p) के तहत नहीं मिल सकता। लेकिन नई तकनीकी निष्कर्षण प्रक्रिया (Section 3(e)), भौगोलिक संकेतक (GI Act धारा 11), और किसान बीज अधिकार (PPV&FR धारा 39) द्वारा संरक्षण संभव है। जैव विविधता अधिनियम की धारा 6 के तहत NBA की अनुमति आवश्यक है।",
    "sa": "पारम्परिक-आयुर्वेदिक-ज्ञाने (Section 3(p)) साक्षात् पेटण्ट्-अधिकारः न लभ्यते, किन्तु नवीना निष्कर्षण-प्रक्रिया, भौगोलिक-संकेतः (GI Act), तथा जैव-विविधता-अधिनियमस्य (Section 6) अनुमत्या संरक्षणं सम्भवति।",
    "ta": "பாரம்பரிய ஆயுர்வேத அறிவுக்கு (மஞ்சள், வேம்பு போன்றவை) Section 3(p) கீழ் நேரடி காப்புரிமை பெற முடியாது. ஆனால் புதிய பிரித்தெடுத்தல் செயல்முறை, புவியியல் குறியீடு (GI Act Section 11) மற்றும் விவசாயிகள் விதை உரிமை (PPV&FR Section 39) மூலம் பாதுகாப்பு பெறலாம்.",
    "ml": "പരമ്പരാഗത ആയുർവേദ അറിവുകൾക്ക് (മഞ്ഞൾ, വേപ്പ് തുടങ്ങിയവ) Section 3(p) പ്രകാരം നേരിട്ട് പേറ്റന്റ് ലഭിക്കില്ല. എന്നാൽ പുതിയ സാങ്കേതിക പ്രക്രിയകൾക്കും ഭൗമസൂചികാ പദവിക്കും (GI Act) ജൈവവൈവിധ്യ നിയമം Section 6 അനുമതിയോടും കൂടി സംരക്ഷണം നേടാം.",
    "bn": "হলুদ বা নিমের মতো প্রচলিত ঐতিহ্যবাহী জ্ঞানের ওপর ভারতীয় পেটেন্ট আইনের ধারা 3(p) অনুযায়ী সরাসরি পেটেন্ট পাওয়া যায় না। তবে নতুন প্রযুক্তিগত প্রক্রিয়া, ভৌগোলিক নির্দেশক (GI Act ধারা ১১) এবং জীববৈচিত্র্য আইন ২০০২ (ধারা ৬ ও ২১) অনুযায়ী NBA অনুমোদনের মাধ্যমে সুরক্ষা পাওয়া সম্ভব।",
}


DOMAIN_KEYWORDS = {
    "patent", "patents", "patentable", "patentability", "ip", "ipr", "intellectual", "trademark",
    "copyright", "gi", "geographical", "indication", "indications", "tkdl", "wipo", "trips",
    "gratk", "biodiversity", "biological", "diversity", "nba", "sbb", "abs", "benefit", "sharing",
    "ppv", "ppvfr", "dpdp", "privacy", "section", "article", "statute", "biopiracy", "prior",
    "ayurveda", "ayurvedic", "ayush", "vaidya", "herb", "herbal", "herbs", "medicinal", "medicine",
    "medical", "formulation", "formulations", "turmeric", "haldi", "curcuma", "neem", "azadirachta",
    "ashwagandha", "withania", "tulsi", "basmati", "saffron", "crop", "crops", "farmer", "farmers",
    "seed", "seeds", "plant", "plants", "variety", "varieties", "landrace", "extraction", "process",
    "synergy", "synergistic", "admixture", "unani", "siddha", "charaka", "sushruta", "invention",
    "invent", "infringement", "royalty", "license", "opposition", "revocation", "fpo", "kiosk",
    "3(p)", "3(e)", "3(j)", "25(2)(k)", "27.3(b)",
    # Indic terms
    "हल्दी", "नीम", "अश्वगंधा", "बासमती", "किसान", "बीज", "पेटेंट", "आयुर्वेद", "औषधीनां",
    "पेटण्ट्", "पுவியியல்", "பாரம்பரிய", "மூலிகை", "விவசாயி", "জৈববৈচিত্র্য", "পেটেন্ট", "ভেষজ",
    "ഔഷധ", "പേറ്റന്റ്", "ആയുർവേദ", "कृषि", "दवा", "औषधि",
}

SCOPE_REFUSAL_MESSAGE = (
    "I am designed to deal only with medical/Ayurvedic and patent/IP-related issues — nothing else."
)


def is_domain_query(query: str) -> bool:
    q_lower = query.lower()
    tokens = set(tokenize(q_lower))
    if tokens & DOMAIN_KEYWORDS:
        return True
    # Also allow explicit section/article numbers like "section 3", "sec 11", "article 27"
    if re.search(r"\b(?:sec(?:tion)?|art(?:icle)?)\s*\d+", q_lower):
        return True
    # Check multi-word domain phrases or Indic substrings
    return any(
        kw in q_lower
        for kw in [
            "traditional knowledge", "plant variety", "farmers right", "benefit sharing",
            "geographical indication", "prior art", "intellectual property",
            "हल्दी", "पेटेंट", "किसान", "आयुर्वेद", "औषध", "पுவியியல்", "பாரம்பரிய",
            "জৈববৈচিত্র্য", "পেটেন্ট", "ആയുർവേദ",
        ]
    )


def tokenize(text: str) -> List[str]:
    # Capture section codes like 3(p), 3(e), 25(2)(k), 27.3(b) intact, plus regular & Indic words
    raw = re.findall(
        r"\d+(?:\.\d+)?(?:\([a-z0-9]+\))+|[a-z0-9]+|[\u0900-\u097F\u0B80-\u0BFF\u0980-\u09FF\u0D00-\u0D7F]+",
        text.lower(),
    )
    return [t for t in raw if t not in STOPWORDS and len(t) >= 2]


def load_corpus():
    chunks = list(STATUTORY_ANCHORS)
    summary = []
    if os.path.exists(CHUNKS_PATH):
        try:
            with open(CHUNKS_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
                summary = data.get("summary", [])
                chunks.extend(data.get("chunks", []))
        except Exception as e:
            print(f"Warning loading chunks: {e}")
    return summary, chunks


CORPUS_SUMMARY, CORPUS_CHUNKS = load_corpus()


class BM25Index:
    def __init__(self, chunks: List[dict]):
        self.chunks = chunks
        self.doc_tokens: List[Counter] = []
        self.doc_lens: List[int] = []
        self.df: Counter = Counter()
        for ch in chunks:
            combined = f"{ch.get('title', '')} {ch.get('section_hint', '')} {ch.get('text', '')}"
            toks = tokenize(combined)
            counts = Counter(toks)
            self.doc_tokens.append(counts)
            self.doc_lens.append(len(toks))
            for term in counts.keys():
                self.df[term] += 1
        self.n_docs = max(1, len(chunks))
        self.avgdl = sum(self.doc_lens) / self.n_docs if self.doc_lens else 1.0

    def idf(self, term: str) -> float:
        freq = self.df.get(term, 0)
        return math.log(1.0 + (self.n_docs - freq + 0.5) / (freq + 0.5))

    def search(self, query: str, doc_id: Optional[str] = None, limit: int = 8) -> List[Tuple[float, dict]]:
        base_tokens = tokenize(query)
        if not base_tokens:
            return []

        expanded_weights: Dict[str, float] = {}
        for t in base_tokens:
            expanded_weights[t] = max(expanded_weights.get(t, 0.0), 1.0)
            if t in CONCEPT_EXPANSIONS:
                for exp in CONCEPT_EXPANSIONS[t]:
                    for sub in tokenize(exp):
                        expanded_weights[sub] = max(expanded_weights.get(sub, 0.0), 0.55)

        q_lower = query.lower()
        k1 = 1.5
        b = 0.75
        scored: List[Tuple[float, dict]] = []

        for idx, ch in enumerate(self.chunks):
            if doc_id and ch.get("doc_id") != doc_id:
                continue

            counts = self.doc_tokens[idx]
            dl = max(1, self.doc_lens[idx])
            bm25 = 0.0
            matched_base = 0

            for term, weight in expanded_weights.items():
                tf = counts.get(term, 0)
                if tf == 0:
                    continue
                if weight >= 1.0:
                    matched_base += 1
                idf = self.idf(term)
                denom = tf + k1 * (1.0 - b + b * dl / self.avgdl)
                bm25 += weight * idf * (tf * (k1 + 1.0)) / denom

            if bm25 <= 0.0:
                continue

            # Boost exact section / article hint matches (e.g. "3(p)", "Article 27", "Section 11")
            hint_lower = ch.get("section_hint", "").lower()
            text_lower = ch.get("text", "").lower()
            if hint_lower and any(t in hint_lower for t in base_tokens if len(t) >= 3 or "(" in t):
                bm25 *= 1.45

            # Boost multi-word exact phrase match and title match
            title_lower = ch.get("title", "").lower()
            clean_phrase = " ".join(base_tokens[:3])
            if len(base_tokens) >= 2 and clean_phrase in text_lower:
                bm25 *= 1.45
            if len(base_tokens) >= 2 and any(
                phrase in q_lower and phrase in (title_lower + " " + text_lower)
                for phrase in [
                    "geographical indication",
                    "traditional knowledge",
                    "benefit sharing",
                    "biological diversity",
                    "plant varieties",
                    "farmers rights",
                ]
            ):
                bm25 *= 1.35

            # Slight authoritative anchor boost so clean statutory summaries rank alongside raw pages
            if str(ch.get("chunk_id", "")).startswith("anchor_"):
                bm25 *= 1.25

            # Penalize single incidental word hits on multi-word queries
            if len(base_tokens) >= 2 and matched_base <= 1 and not any(t in CONCEPT_EXPANSIONS for t in base_tokens):
                bm25 *= 0.25

            scored.append((round(bm25, 3), ch))

        scored.sort(key=lambda x: x[0], reverse=True)
        return scored[:limit]


BM25 = BM25Index(CORPUS_CHUNKS)


def extract_best_sentences(text: str, query_tokens: List[str], max_sentences: int = 2) -> str:
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    if len(sentences) <= max_sentences:
        return text.strip()
    scored_sents = []
    for i, s in enumerate(sentences):
        s_toks = set(tokenize(s))
        overlap = sum(1 for t in query_tokens if t in s_toks)
        scored_sents.append((overlap, -i, s))
    scored_sents.sort(reverse=True)
    chosen = sorted([item for item in scored_sents[:max_sentences]], key=lambda x: -x[1])
    return " ".join(item[2] for item in chosen)


class AskRequest(BaseModel):
    query: str
    language: Optional[str] = "en"


class EligibilityRequest(BaseModel):
    title: str
    description: str


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "total_chunks": len(CORPUS_CHUNKS),
        "documents": CORPUS_SUMMARY,
    }


@app.get("/api/laws")
def list_laws():
    return {
        "summary": CORPUS_SUMMARY,
        "total_chunks": len(CORPUS_CHUNKS),
    }


@app.get("/api/search")
def search_corpus(
    q: str = Query(..., min_length=1),
    doc_id: Optional[str] = None,
    limit: int = 8,
):
    hits = BM25.search(q, doc_id=doc_id, limit=limit)
    results = []
    for score, ch in hits:
        item = dict(ch)
        item["score"] = score
        results.append(item)
    return {"query": q, "count": len(results), "results": results}


@app.post("/api/ask")
def ask_sahayak(payload: AskRequest):
    query = payload.query.strip()
    lang = (payload.language or "en").lower()

    if not is_domain_query(query):
        return {
            "answer": SCOPE_REFUSAL_MESSAGE,
            "guidance": None,
            "detected_language": lang,
            "citations": [],
            "grounded": False,
            "mode": "domain-scope-guard",
        }

    hits = BM25.search(query, limit=6)

    # Strict Grounding Threshold: avoid hallucinating answers for completely unrelated queries
    if not hits or hits[0][0] < 4.5:
        return {
            "answer": SCOPE_REFUSAL_MESSAGE,
            "guidance": None,
            "detected_language": lang,
            "citations": [],
            "grounded": False,
            "mode": "bm25-strict-grounded",
        }

    # Deduplicate by (doc_id, section_hint) so citations show distinct statutory sources
    selected: List[Tuple[float, dict]] = []
    seen_keys = set()
    for score, ch in hits:
        key = (ch["doc_id"], ch.get("section_hint", ""))
        if key in seen_keys:
            continue
        seen_keys.add(key)
        selected.append((score, ch))
        if len(selected) >= 3:
            break

    q_tokens = tokenize(query)
    for t in list(q_tokens):
        if t in CONCEPT_EXPANSIONS:
            q_tokens.extend(CONCEPT_EXPANSIONS[t])

    lead_score, lead = selected[0]
    lead_excerpt = extract_best_sentences(lead["text"], q_tokens, max_sentences=2)

    answer_blocks = [
        f"Under {lead['title']} ({lead.get('section_hint', 'Relevant Provision')}): {lead_excerpt}"
    ]

    if len(selected) > 1:
        _, sec = selected[1]
        sec_excerpt = extract_best_sentences(sec["text"], q_tokens, max_sentences=1)
        answer_blocks.append(
            f"Related Provision — {sec['title']} ({sec.get('section_hint', 'Provision')}): {sec_excerpt}"
        )

    if lang in LOCALIZED_NOTES:
        answer_blocks.insert(0, f"{LOCALIZED_HEADERS[lang]} {LOCALIZED_NOTES[lang]}")

    guidance = lead.get("guidance") or (
        "Verify prior art and obtain National Biodiversity Authority (NBA) clearance under Section 6 of the Biological Diversity Act before filing."
    )

    citations = [
        {
            "source": ch["title"],
            "section": ch.get("section_hint", f"Page {ch.get('page', 1)}"),
            "excerpt": ch["text"][:360] + ("..." if len(ch["text"]) > 360 else ""),
            "url": ch.get("url", ""),
            "score": score,
        }
        for score, ch in selected
    ]

    return {
        "answer": "\n\n".join(answer_blocks),
        "guidance": guidance,
        "detected_language": lang,
        "citations": citations,
        "grounded": True,
        "mode": "bm25-strict-grounded",
    }


@app.post("/api/eligibility")
def evaluate_eligibility(payload: EligibilityRequest):
    text = f"{payload.title} {payload.description}".lower()
    is_gi = any(
        k in text
        for k in ["geographical", "region", "collective", "basmati", "fpo", "foothills", "origin", "saffron", "erode", "darjeeling"]
    )
    is_seed_or_plant = any(
        k in text
        for k in ["seed", "variety", "landrace", "hybrid", "breed", "propagation", "whole plant", "cultivar"]
    ) and not any(k in text for k in ["extraction", "process", "supercritical", "nano", "standardized"])
    is_process = any(
        k in text
        for k in ["process", "supercritical", "extraction", "bioavailability", "standardized", "method", "purification", "nano", "synergistic"]
    )
    is_admixture = any(k in text for k in ["admixture", "mixture", "blend", "mixed with", "paste"]) and not is_process
    is_traditional_herb = any(
        k in text
        for k in ["turmeric", "haldi", "neem", "ashwagandha", "tulsi", "wound", "ghee", "soaked", "decoction", "ayurvedic"]
    )

    if is_gi:
        return {
            "score": 84,
            "verdict": "Strong GI / Farmers’ Rights Fit (Not a Patent)",
            "risk_level": "High GI Eligibility",
            "recommended_route": "Geographical Indications Act, 1999 (Section 11) + PPV&FR Act, 2001 (Section 39)",
            "legal_flags": [
                "Patents Act Section 3(j) bars patenting plants and seeds themselves.",
                "GI Act Section 11 enables farmer collectives and FPOs to register region-linked crops.",
                "PPV&FR Act Section 39 protects farmers' rights to save, exchange, and sell farm-saved seeds.",
            ],
        }

    if is_seed_or_plant:
        return {
            "score": 18,
            "verdict": "Excluded from Patents (Sec 3(j)) — Register Under PPV&FR Act Instead",
            "risk_level": "Not Patentable · Use Plant Variety Protection",
            "recommended_route": "PPV&FR Act, 2001 (Farmers' / Extant Variety Registration) instead of Patent",
            "legal_flags": [
                "Patents Act Section 3(j): Plants, seeds, varieties, and essentially biological processes are excluded from patents.",
                "PPV&FR Act Section 39 & 41: Register farmer/extant varieties and protect seed-saving rights.",
                "TRIPS Article 27.3(b): Recognizes India's sui generis PPV&FR framework in place of plant patents.",
            ],
        }

    if (is_traditional_herb or is_admixture) and not is_process:
        return {
            "score": 20,
            "verdict": "Likely Prior Art — High Patent Rejection Risk",
            "risk_level": "High Prior-Art Risk",
            "recommended_route": "Defensive Prior-Art Documentation / TKDL Alignment (Do NOT file product patent as-is)",
            "legal_flags": [
                "Patents Act Section 3(p): Traditional knowledge & known herbal properties are non-patentable.",
                "Patents Act Section 3(e): Simple mixtures/pastes require proven unexpected synergistic efficacy.",
                "Biological Diversity Act Section 6: Mandatory NBA approval before any IPR filing using Indian bio-resources.",
            ],
        }

    if is_process:
        return {
            "score": 76,
            "verdict": "Potentially Novel Process — Conditional Patentability",
            "risk_level": "Moderate-to-Low Risk",
            "recommended_route": "Process Patent (Patents Act Sec 13 & 48) + NBA Approval (Biodiversity Act Sec 6)",
            "legal_flags": [
                "Novel technical extraction/purification steps can avoid the Section 3(p) traditional-knowledge bar.",
                "Must substantiate unexpected technical advancement and synergy under Section 3(e).",
                "Obtain Biological Diversity Act Section 6 clearance and Benefit Sharing (Section 21) compliance.",
            ],
        }

    return {
        "score": 50,
        "verdict": "Uncertain — Needs Prior-Art & Synergy Screening",
        "risk_level": "Moderate Risk",
        "recommended_route": "Run full TKDL + Patents Act Section 13 prior-publication screening before filing",
        "legal_flags": [
            "Verify novelty against Patents Act Section 13 (anticipation by prior publication).",
            "Check Section 3(p) and Section 3(e) compliance for herbal formulations.",
            "Confirm NBA/SBB compliance under Biological Diversity Act Sections 6 & 7.",
        ],
    }
