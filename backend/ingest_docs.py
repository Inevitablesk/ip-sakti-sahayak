import json
import os
import re
from bs4 import BeautifulSoup
from pypdf import PdfReader

DOCS_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "mvp_docs")
OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "processed", "legal_chunks.json")

DOC_CANDIDATES = [
    {
        "filenames": ["patents_act_1970.pdf", "patents_act_1970.html"],
        "doc_id": "patents_act_1970",
        "title": "The Patents Act, 1970",
        "jurisdiction": "India",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf",
    },
    {
        "filenames": ["gi_act_1999.pdf", "gi_act_1999.html"],
        "doc_id": "gi_act_1999",
        "title": "Geographical Indications of Goods Act, 1999",
        "jurisdiction": "India",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf",
    },
    {
        "filenames": ["biological_diversity_act_2002.pdf", "biological_diversity_act_2002.html"],
        "doc_id": "biodiversity_act_2002",
        "title": "The Biological Diversity Act, 2002",
        "jurisdiction": "India",
        "url": "https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf",
    },
    {
        "filenames": ["wipo_traditional_knowledge.html"],
        "doc_id": "wipo_tk_overview",
        "title": "WIPO Traditional Knowledge Portal",
        "jurisdiction": "International",
        "url": "https://www.wipo.int/en/web/traditional-knowledge/",
    },
    {
        "filenames": ["wto_trips_agreement.pdf", "wto_trips_agreement.html"],
        "doc_id": "wto_trips_agreement",
        "title": "WTO TRIPS Agreement",
        "jurisdiction": "International",
        "url": "https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm",
    },
]


def clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def extract_section_hint(text: str) -> str:
    m = re.search(r"\b(?:Section|Article|Rule|CHAPTER)\s+([0-9]+[A-Za-z\(\)]*)", text, re.IGNORECASE)
    return m.group(0) if m else ""


def chunk_text(text: str, words_per_chunk: int = 140, overlap_words: int = 20):
    words = text.split()
    chunks = []
    start = 0
    while start < len(words):
        end = min(len(words), start + words_per_chunk)
        chunk = " ".join(words[start:end])
        if len(chunk) > 60:
            chunks.append(chunk)
        if end >= len(words):
            break
        start = max(start + 1, end - overlap_words)
    return chunks


def process_pdf(filepath: str, meta: dict):
    chunks = []
    try:
        reader = PdfReader(filepath)
        for page_idx, page in enumerate(reader.pages, start=1):
            cleaned = clean_text(page.extract_text() or "")
            if len(cleaned) < 40:
                continue
            for idx, ch in enumerate(chunk_text(cleaned)):
                chunks.append({
                    "chunk_id": f"{meta['doc_id']}_p{page_idx}_{idx}",
                    "doc_id": meta["doc_id"],
                    "title": meta["title"],
                    "jurisdiction": meta["jurisdiction"],
                    "page": page_idx,
                    "section_hint": extract_section_hint(ch) or f"Page {page_idx}",
                    "url": meta["url"],
                    "text": ch,
                })
    except Exception as e:
        print(f"Error reading PDF {filepath}: {e}")
    return chunks


def process_html(filepath: str, meta: dict):
    chunks = []
    try:
        with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
            soup = BeautifulSoup(f.read(), "html.parser")
        for tag in soup(["script", "style", "nav", "header", "footer"]):
            tag.decompose()
        cleaned = clean_text(soup.get_text(" "))
        for idx, ch in enumerate(chunk_text(cleaned)):
            chunks.append({
                "chunk_id": f"{meta['doc_id']}_h{idx}",
                "doc_id": meta["doc_id"],
                "title": meta["title"],
                "jurisdiction": meta["jurisdiction"],
                "page": idx + 1,
                "section_hint": extract_section_hint(ch) or f"Part {idx + 1}",
                "url": meta["url"],
                "text": ch,
            })
    except Exception as e:
        print(f"Error reading HTML {filepath}: {e}")
    return chunks


def main():
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    all_chunks = []
    summary = []
    for meta in DOC_CANDIDATES:
        chosen = None
        for fname in meta["filenames"]:
            fpath = os.path.join(DOCS_DIR, fname)
            if os.path.exists(fpath) and os.path.getsize(fpath) > 1024:
                chosen = (fname, fpath)
                break
        if not chosen:
            print(f"[SKIP] Missing {meta['title']}")
            continue
        fname, fpath = chosen
        c = process_pdf(fpath, meta) if fname.endswith(".pdf") else process_html(fpath, meta)
        print(f"[OK] {meta['title']} ({fname}): {len(c)} chunks")
        all_chunks.extend(c)
        summary.append({
            "doc_id": meta["doc_id"],
            "title": meta["title"],
            "filename": fname,
            "chunks": len(c),
            "size_kb": round(os.path.getsize(fpath) / 1024, 1),
        })

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump({"summary": summary, "chunks": all_chunks}, f, ensure_ascii=False, indent=2)
    print(f"Total indexed chunks saved: {len(all_chunks)} -> {OUT_PATH}")


if __name__ == "__main__":
    main()
