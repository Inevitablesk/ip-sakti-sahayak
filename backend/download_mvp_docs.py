import html
import os
import re
import subprocess

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "mvp_docs")
os.makedirs(OUT_DIR, exist_ok=True)


def fetch_url(url: str, dest: str) -> bool:
    cmd = [
        "curl.exe",
        "-sSL",
        "-w", "%{http_code}",
        "--connect-timeout", "12",
        "--max-time", "45",
        "-A", "IP-SAKTI-Sahayak-Capstone/1.0",
        "-o", dest,
        url,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    return res.returncode == 0 and res.stdout.strip() == "200" and os.path.exists(dest) and os.path.getsize(dest) > 2000


def fetch_wipolex_pdf(details_id: str, dest_pdf: str, label: str) -> bool:
    if os.path.exists(dest_pdf) and os.path.getsize(dest_pdf) > 50000:
        with open(dest_pdf, "rb") as f:
            if f.read(5) == b"%PDF-":
                print(f"  [CACHED] {os.path.basename(dest_pdf)} ({os.path.getsize(dest_pdf)/1024:.1f} KB)", flush=True)
                return True

    tmp_html = os.path.join(OUT_DIR, f"_tmp_{details_id}.html")
    details_url = f"https://www.wipo.int/wipolex/en/legislation/details/{details_id}"
    print(f"Fetching {label} via WIPO Lex ({details_id})...", flush=True)
    if not fetch_url(details_url, tmp_html):
        print(f"  [ERR] Failed details page {details_url}", flush=True)
        return False

    raw = open(tmp_html, "r", encoding="utf-8", errors="ignore").read()
    os.remove(tmp_html)
    match = re.search(r'src="(https://wipolex-res\.wipo\.int/edocs/lexdocs/laws/en/in/[^"]+)"', raw)
    if not match:
        print(f"  [ERR] Signed English PDF URL not found for {label}", flush=True)
        return False

    pdf_url = html.unescape(match.group(1))
    if fetch_url(pdf_url, dest_pdf):
        with open(dest_pdf, "rb") as f:
            if f.read(5) == b"%PDF-":
                print(f"  [OK] {os.path.basename(dest_pdf)} ({os.path.getsize(dest_pdf)/1024:.1f} KB)", flush=True)
                return True
    if os.path.exists(dest_pdf):
        os.remove(dest_pdf)
    print(f"  [ERR] PDF download failed for {label}", flush=True)
    return False


def download_all():
    # Clean temporary lookup files if present
    for tmp in ("wipo_22960.html", "wipo_in_profile.html"):
        p = os.path.join(OUT_DIR, tmp)
        if os.path.exists(p):
            os.remove(p)

    # 1. Consolidated Patents Act, 1970 (amended up to 2023)
    fetch_wipolex_pdf("22960", os.path.join(OUT_DIR, "patents_act_1970.pdf"), "The Patents Act, 1970 (Amended)")

    # 2. GI Act, 1999 (already have Wikisource HTML; also fetch WIPO Lex PDF if possible)
    fetch_wipolex_pdf("22959", os.path.join(OUT_DIR, "gi_act_1999.pdf"), "Geographical Indications Act, 1999 (Amended)")

    # 3. Biological Diversity Act, 2002
    bda_pdf = os.path.join(OUT_DIR, "biological_diversity_act_2002.pdf")
    if os.path.exists(bda_pdf) and os.path.getsize(bda_pdf) > 50000:
        print(f"  [CACHED] biological_diversity_act_2002.pdf ({os.path.getsize(bda_pdf)/1024:.1f} KB)", flush=True)
    else:
        fetch_url("https://faolex.fao.org/docs/pdf/ind40698.pdf", bda_pdf)

    # 4. WIPO Traditional Knowledge Portal
    tk_html = os.path.join(OUT_DIR, "wipo_traditional_knowledge.html")
    if not (os.path.exists(tk_html) and os.path.getsize(tk_html) > 20000):
        fetch_url("https://www.wipo.int/en/web/traditional-knowledge/", tk_html)
    else:
        print(f"  [CACHED] wipo_traditional_knowledge.html ({os.path.getsize(tk_html)/1024:.1f} KB)", flush=True)

    # 5. WTO TRIPS Part II (Sections 1-4 and 5-8)
    trips_b = os.path.join(OUT_DIR, "wto_trips_agreement.html")
    trips_c = os.path.join(OUT_DIR, "wto_trips_part2c.html")
    if not os.path.exists(trips_b) or os.path.getsize(trips_b) < 20000:
        fetch_url("https://www.wto.org/english/docs_e/legal_e/27-trips_04b_e.htm", trips_b)
    else:
        print(f"  [CACHED] wto_trips_agreement.html ({os.path.getsize(trips_b)/1024:.1f} KB)", flush=True)
    if not os.path.exists(trips_c) or os.path.getsize(trips_c) < 20000:
        fetch_url("https://www.wto.org/english/docs_e/legal_e/27-trips_04c_e.htm", trips_c)
    else:
        print(f"  [CACHED] wto_trips_part2c.html ({os.path.getsize(trips_c)/1024:.1f} KB)", flush=True)


if __name__ == "__main__":
    download_all()
