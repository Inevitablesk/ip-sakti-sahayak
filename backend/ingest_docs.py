import json
import os
import re
from bs4 import BeautifulSoup
from pypdf import PdfReader

DOCS_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "mvp_docs")
OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "processed", "legal_chunks.json")

DOC_CANDIDATES = [
    {
        "filenames": ["patents_act_1970.pdf"],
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
        "filenames": ["biological_diversity_act_2002.pdf"],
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
        "filenames": ["wto_trips_agreement.html", "wto_trips_part2c.html"],
        "merge_all": True,
        "doc_id": "wto_trips_agreement",
        "title": "WTO TRIPS Agreement",
        "jurisdiction": "International",
        "url": "https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm",
    },
]


def clean_pdf_text(text: str) -> str:
    # Fix line-break hyphenations like "re -arrangement" or "biologi-\ncal"
    text = re.sub(r"(\w)\s*-\s*\n\s*(\w)", r"\1\2", text)
    text = re.sub(r"(\w)\s+-\s*(\w)", r"\1-\2", text)
    # Remove standalone page number at start/end and Gazette running headers
    text = re.sub(r"^\s*\d+\s+", "", text)
    text = re.sub(r"THE GAZETTE OF INDIA EXTRAORDINARY.*?(?:PART II[^\n]*)", " ", text, flags=re.IGNORECASE)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def is_toc_page(text: str) -> bool:
    upper = text.upper()
    if "ARRANGEMENT OF SECTIONS" in upper:
        return True
    # Heuristic: heavy concentration of section listing lines like "12. ... 13. ... 14. ..."
    dots_count = len(re.findall(r"\b\d+[A-Z]?\.\s+[A-Z][a-z]+", text))
    if dots_count >= 10 and "Provided that" not in text and "means" not in text and "shall" not in text:
        return True
    return False


def extract_section_hint(text: str, doc_id: str, fallback: str) -> str:
    # Look for explicit subsection clauses like (p), (e), (j) in Patents Act Section 3
    if doc_id == "patents_act_1970":
        if "traditional knowledge" in text.lower() and "aggregation or duplication" in text.lower():
            return "Section 3(p)"
        if "mere admixture" in text.lower() and "aggregation of the properties" in text.lower():
            return "Section 3(e)"
        if "plants and animals in whole or any part" in text.lower():
            return "Section 3(j)"

    m_art = re.search(r"\bArticle\s+(\d+(?:\.\d+)?(?:\([a-z0-9]+\))?)", text, re.IGNORECASE)
    if m_art:
        return f"Article {m_art.group(1)}"

    m_sec = re.search(r"\bSection\s+(\d+[A-Z]?(?:\([a-z0-9]+\))?)", text, re.IGNORECASE)
    if m_sec:
        return f"Section {m_sec.group(1)}"

    m_num = re.search(r"(?:^|\s)(\d+[A-Z]?)\.\s+(?:\(\d+\)|[A-Z][a-z]+)", text)
    if m_num:
        digits = int(re.match(r"\d+", m_num.group(1)).group(0))
        if 1 <= digits <= 250:
            return f"Section {m_num.group(1)}"

    return fallback


def chunk_text(text: str, words_per_chunk: int = 160, overlap_words: int = 30):
    words = text.split()
    chunks = []
    start = 0
    while start < len(words):
        end = min(len(words), start + words_per_chunk)
        chunk = " ".join(words[start:end])
        if len(chunk) > 80:
            chunks.append(chunk)
        if end >= len(words):
            break
        start = max(start + 1, end - overlap_words)
    return chunks


def process_pdf(filepath: str, meta: dict):
    chunks = []
    reader = PdfReader(filepath)
    for page_idx, page in enumerate(reader.pages, start=1):
        raw = page.extract_text() or ""
        cleaned = clean_pdf_text(raw)
        if len(cleaned) < 60:
            continue
        if is_toc_page(cleaned):
            continue
        for idx, ch in enumerate(chunk_text(cleaned)):
            hint = extract_section_hint(ch, meta["doc_id"], f"Page {page_idx}")
            chunks.append({
                "chunk_id": f"{meta['doc_id']}_p{page_idx}_{idx}",
                "doc_id": meta["doc_id"],
                "title": meta["title"],
                "jurisdiction": meta["jurisdiction"],
                "page": page_idx,
                "section_hint": hint,
                "url": meta["url"],
                "text": ch,
            })
    return chunks


def extract_clean_html_text(filepath: str, doc_id: str) -> str:
    with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
        soup = BeautifulSoup(f.read(), "html.parser")

    for tag in soup(["script", "style", "nav", "header", "footer", "noscript", "wipo-navbar", "wipo-footer"]):
        tag.decompose()
    for bad_id in ["wipo-seo-links", "breadcrumbsDiv", "banner", "navtxt", "lightbox", "footer", "page-loader"]:
        el = soup.find(id=bad_id)
        if el:
            el.decompose()
    for el in soup.select(".ws-data, .mw-editsection, .seo-only-link, .noprint"):
        el.decompose()

    target = None
    if doc_id == "wipo_tk_overview":
        target = soup.find(id="main-content") or soup.find("section", id="content")
    elif doc_id == "wto_trips_agreement":
        target = soup.find(id="mainContainer")
    elif doc_id == "gi_act_1999":
        target = soup.find(id="mwCg")

    root = target or soup.body or soup
    text = re.sub(r"\s+", " ", root.get_text(" ")).strip()
    return text


def process_html_files(filepaths: list, meta: dict):
    chunks = []
    for fidx, filepath in enumerate(filepaths):
        cleaned = extract_clean_html_text(filepath, meta["doc_id"])
        if len(cleaned) < 80:
            continue
        for idx, ch in enumerate(chunk_text(cleaned)):
            hint = extract_section_hint(ch, meta["doc_id"], f"Part {idx + 1}")
            chunks.append({
                "chunk_id": f"{meta['doc_id']}_h{fidx}_{idx}",
                "doc_id": meta["doc_id"],
                "title": meta["title"],
                "jurisdiction": meta["jurisdiction"],
                "page": idx + 1,
                "section_hint": hint,
                "url": meta["url"],
                "text": ch,
            })
    return chunks


def main():
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    all_chunks = []
    summary = []
    for meta in DOC_CANDIDATES:
        if meta.get("merge_all"):
            existing = [
                (fn, os.path.join(DOCS_DIR, fn))
                for fn in meta["filenames"]
                if os.path.exists(os.path.join(DOCS_DIR, fn)) and os.path.getsize(os.path.join(DOCS_DIR, fn)) > 1024
            ]
            if not existing:
                print(f"[SKIP] Missing {meta['title']}")
                continue
            c = process_html_files([p for _, p in existing], meta)
            total_kb = round(sum(os.path.getsize(p) for _, p in existing) / 1024, 1)
            fname_label = " + ".join(fn for fn, _ in existing)
        else:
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
            c = process_pdf(fpath, meta) if fname.endswith(".pdf") else process_html_files([fpath], meta)
            total_kb = round(os.path.getsize(fpath) / 1024, 1)
            fname_label = fname

        print(f"[OK] {meta['title']} ({fname_label}): {len(c)} chunks")
        all_chunks.extend(c)
        summary.append({
            "doc_id": meta["doc_id"],
            "title": meta["title"],
            "filename": fname_label,
            "chunks": len(c),
            "size_kb": total_kb,
        })

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump({"summary": summary, "chunks": all_chunks}, f, ensure_ascii=False, indent=2)
    print(f"Total indexed chunks saved: {len(all_chunks)} -> {OUT_PATH}")


if __name__ == "__main__":
    main()
