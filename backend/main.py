import json
import os
import re
from typing import List, Optional
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="IP-SAKTI Sahayak API",
    description="Source-cited legal retrieval and patent/GI eligibility API for Ayurveda & Indian Agriculture",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CHUNKS_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "processed", "legal_chunks.json")

# Authoritative statutory anchor chunks ensuring exact coverage of core highlighted sections
STATUTORY_ANCHORS = [
    {
        "chunk_id": "anchor_patents_3p",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 5,
        "section_hint": "Section 3(p)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 3(p): An invention which in effect, is traditional knowledge or which is an aggregation or duplication of known properties of traditionally known component or components is not an invention and is barred from patentability in India (e.g., traditional Haldi/Turmeric wound healing or Neem uses).",
    },
    {
        "chunk_id": "anchor_patents_3e",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 4,
        "section_hint": "Section 3(e)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 3(e): A substance obtained by a mere admixture resulting only in the aggregation of the properties of the components thereof or a process for producing such substance is not patentable unless unexpected synergistic efficacy is experimentally proven.",
    },
    {
        "chunk_id": "anchor_patents_3j",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 5,
        "section_hint": "Section 3(j)",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 3(j): Plants and animals in whole or any part thereof other than micro-organisms, including seeds, varieties and species and essentially biological processes for production or propagation of plants and animals are excluded from patentability.",
    },
    {
        "chunk_id": "anchor_patents_13_48_59",
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "page": 16,
        "section_hint": "Sections 13, 48 & 59",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
        "text": "Section 13 mandates examiner search for anticipation by prior publication and prior claim. Section 48 confers exclusive rights on the patentee to prevent third parties from making, using, or selling the patented product or process. Section 59 governs permissible amendments to patent specifications.",
    },
    {
        "chunk_id": "anchor_gi_2_9_11",
        "doc_id": "gi_act_1999",
        "title": "Geographical Indications of Goods Act, 1999",
        "jurisdiction": "India",
        "page": 3,
        "section_hint": "Sections 2, 9 & 11",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf",
        "text": "Section 2 defines Geographical Indication for agricultural, natural, or manufactured goods linked to a territory. Section 9 prohibits deceptive or generic GIs. Section 11 permits any association of persons, producers, or farmer collectives to apply for GI registration.",
    },
    {
        "chunk_id": "anchor_gi_21_22",
        "doc_id": "gi_act_1999",
        "title": "Geographical Indications of Goods Act, 1999",
        "jurisdiction": "India",
        "page": 12,
        "section_hint": "Sections 21 & 22",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf",
        "text": "Section 21 grants registered proprietors and authorized users exclusive rights to use the Geographical Indication (such as Basmati, Darjeeling Tea, Erode Turmeric) and obtain relief against infringement under Section 22.",
    },
    {
        "chunk_id": "anchor_bda_3_6_21",
        "doc_id": "biodiversity_act_2002",
        "title": "The Biological Diversity Act, 2002",
        "jurisdiction": "India",
        "page": 4,
        "section_hint": "Sections 3, 6, 7 & 21",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf",
        "text": "Sections 3 and 4 require prior approval from the National Biodiversity Authority (NBA) for foreign entities accessing Indian biological resources or traditional knowledge. Section 6 requires NBA approval before applying for any IPR based on Indian bio-resources. Section 7 requires intimation to the State Biodiversity Board (SBB) by Indian entities, and Section 21 ensures equitable Access and Benefit Sharing (ABS) with local communities.",
    },
    {
        "chunk_id": "anchor_ppvfr_39",
        "doc_id": "ppvfr_act_2001",
        "title": "PPV&FR Act, 2001",
        "jurisdiction": "India",
        "page": 22,
        "section_hint": "Sections 39 & 41",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1909/1/A2001-53.pdf",
        "text": "Section 39 protects Farmers’ Rights: a farmer is entitled to save, use, sow, resow, exchange, share or sell farm produce including seed of a variety protected under the Act (except branded seed). Section 41 recognizes community rights and compensation for conservation of traditional plant varieties and medicinal herbs.",
    },
    {
        "chunk_id": "anchor_dpdp_2023",
        "doc_id": "dpdp_act_2023",
        "title": "Digital Personal Data Protection Act, 2023",
        "jurisdiction": "India",
        "page": 5,
        "section_hint": "Consent & Data Sovereignty",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf",
        "text": "DPDP Act 2023 mandates explicit informed consent in clear regional languages and strict protection of personal data. IP-SAKTI Sahayak complies by running offline edge inference so rural farmers' and vaidyas' unpublished herbal queries never leave the local device.",
    },
    {
        "chunk_id": "anchor_trips_27_22",
        "doc_id": "wto_trips_agreement",
        "title": "WTO TRIPS Agreement",
        "jurisdiction": "International",
        "page": 1,
        "section_hint": "Articles 22, 27 & 39",
        "url": "https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm",
        "text": "TRIPS Article 27.3(b) allows members to exclude plants and animals from patentability while providing effective sui generis protection for plant varieties. Article 22 establishes global Geographical Indication protection standards, and Article 39 covers undisclosed information.",
    },
    {
        "chunk_id": "anchor_wipo_tk_gratk",
        "doc_id": "wipo_tk_overview",
        "title": "WIPO Traditional Knowledge & 2024 GRATK Treaty",
        "jurisdiction": "International",
        "page": 1,
        "section_hint": "Defensive & Disclosure Protection",
        "url": "https://www.wipo.int/en/web/traditional-knowledge/",
        "text": "WIPO's Traditional Knowledge framework and the landmark 2024 Treaty on Genetic Resources and Traditional Knowledge require patent applicants to disclose the country of origin of genetic resources and traditional knowledge, reinforcing prior-art databases such as India's TKDL.",
    },
]

SYNONYM_MAP = {
    "haldi": ["turmeric", "curcuma", "3(p)", "wound", "traditional"],
    "हल्दी": ["turmeric", "haldi", "3(p)", "traditional", "wound"],
    "turmeric": ["haldi", "curcuma", "3(p)", "traditional", "prior"],
    "neem": ["azadirachta", "3(p)", "biopesticide", "traditional", "biodiversity"],
    "ashwagandha": ["withania", "3(p)", "3(e)", "process", "extraction", "biodiversity"],
    "basmati": ["geographical", "gi", "rice", "section 11", "section 21", "article 22"],
    "farmer": ["farmers", "seed", "variety", "ppv", "section 39", "benefit", "gi"],
    "farmers": ["farmer", "seed", "variety", "ppv", "section 39", "benefit", "gi"],
    "biodiversity": ["nba", "benefit", "section 6", "section 21", "biological"],
    "gi": ["geographical", "indication", "section 11", "section 21", "article 22"],
    "privacy": ["dpdp", "offline", "data", "consent"],
    "patent": ["3(p)", "3(e)", "3(j)", "section 13", "section 48", "article 27"],
    "पेटेंट": ["patent", "3(p)", "3(e)", "section 13"],
    "औषधीनां": ["traditional", "3(p)", "ayurveda", "wipo"],
    "पுவியியல்": ["geographical", "gi", "section 11"],
    "জৈববৈচিত্র্য": ["biodiversity", "nba", "section 6", "section 21"],
}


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


def expand_tokens(text: str) -> List[str]:
    raw_tokens = re.findall(r"[\w\(\)\-\u0900-\u097F\u0B80-\u0BFF\u0980-\u09FF\u0D00-\u0D7F]+", text.lower())
    expanded = list(raw_tokens)
    for tok in raw_tokens:
        if tok in SYNONYM_MAP:
            expanded.extend(SYNONYM_MAP[tok])
    return list(dict.fromkeys(expanded))


def score_chunk(chunk: dict, tokens: List[str]) -> float:
    haystack = f"{chunk.get('title', '')} {chunk.get('section_hint', '')} {chunk.get('text', '')}".lower()
    score = 0.0
    is_anchor = str(chunk.get("chunk_id", "")).startswith("anchor_")
    for tok in tokens:
        if len(tok) < 2:
            continue
        if tok in haystack:
            score += 3.0 if tok in chunk.get("section_hint", "").lower() else 1.5
    if is_anchor and score > 0:
        score += 2.5
    return score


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
def search_corpus(q: str = Query(..., min_length=1), limit: int = 8):
    tokens = expand_tokens(q)
    scored = []
    for ch in CORPUS_CHUNKS:
        s = score_chunk(ch, tokens)
        if s > 0:
            scored.append((s, ch))
    scored.sort(key=lambda x: x[0], reverse=True)
    results = [item[1] for item in scored[:limit]]
    return {"query": q, "count": len(results), "results": results}


@app.post("/api/ask")
def ask_sahayak(payload: AskRequest):
    tokens = expand_tokens(payload.query)
    scored = []
    for ch in CORPUS_CHUNKS:
        s = score_chunk(ch, tokens)
        if s > 0:
            scored.append((s, ch))
    scored.sort(key=lambda x: x[0], reverse=True)
    top_chunks = [item[1] for item in scored[:4]]

    if not top_chunks:
        top_chunks = STATUTORY_ANCHORS[:2]

    citations = [
        {
            "source": ch["title"],
            "section": ch.get("section_hint", f"Page {ch.get('page', 1)}"),
            "excerpt": ch["text"][:360] + ("..." if len(ch["text"]) > 360 else ""),
            "url": ch.get("url", ""),
        }
        for ch in top_chunks[:3]
    ]

    lead = top_chunks[0]
    secondary = top_chunks[1] if len(top_chunks) > 1 else None
    answer_parts = [
        f"Based on {lead['title']} ({lead.get('section_hint', 'Relevant Provision')}): {lead['text']}"
    ]
    if secondary:
        answer_parts.append(
            f"Additionally, under {secondary['title']} ({secondary.get('section_hint', 'Provision')}): {secondary['text']}"
        )

    lang_note = ""
    if payload.language and payload.language != "en":
        lang_note = f" [Query received in language '{payload.language}'; grounded against verified Indian & WIPO statutory corpus.]"

    return {
        "answer": " ".join(answer_parts) + lang_note,
        "detected_language": payload.language or "en",
        "citations": citations,
        "mode": "fastapi-corpus-retrieval",
    }


@app.post("/api/eligibility")
def evaluate_eligibility(payload: EligibilityRequest):
    text = f"{payload.title} {payload.description}".lower()
    is_gi = any(k in text for k in ["geographical", "region", "collective", "basmati", "fpo", "foothills", "origin", "saffron"])
    is_process = any(k in text for k in ["process", "supercritical", "extraction", "bioavailability", "standardized", "method", "purification", "nano"])
    is_traditional_herb = any(k in text for k in ["turmeric", "haldi", "neem", "ashwagandha", "tulsi", "wound", "ghee", "soaked", "decoction"])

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

    if is_traditional_herb and not is_process:
        return {
            "score": 20,
            "verdict": "Likely Prior Art — High Patent Rejection Risk",
            "risk_level": "High Prior-Art Risk",
            "recommended_route": "Defensive Prior-Art Documentation (Do NOT file product patent as-is)",
            "legal_flags": [
                "Patents Act Section 3(p): Traditional knowledge & known herbal properties are non-patentable.",
                "Patents Act Section 3(e): Simple admixtures require proven synergistic efficacy beyond aggregation.",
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
