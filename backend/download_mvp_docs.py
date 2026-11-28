import os
import subprocess

DOCS = [
    {
        "id": "patents_act_1970",
        "filename": "patents_act_1970.pdf",
        "fallback_filename": "patents_act_1970.html",
        "title": "The Patents Act, 1970",
        "urls": [
            ("https://www.wipo.int/wipolex/en/text/128091", "html"),
            ("https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf", "pdf"),
        ],
    },
    {
        "id": "gi_act_1999",
        "filename": "gi_act_1999.pdf",
        "fallback_filename": "gi_act_1999.html",
        "title": "Geographical Indications Act, 1999",
        "urls": [
            ("https://en.wikisource.org/api/rest_v1/page/html/Geographical_Indications_of_Goods_(Registration_and_Protection)_Act,_1999", "html"),
            ("https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf", "pdf"),
        ],
    },
    {
        "id": "biodiversity_act_2002",
        "filename": "biological_diversity_act_2002.pdf",
        "fallback_filename": "biological_diversity_act_2002.html",
        "title": "The Biological Diversity Act, 2002",
        "urls": [
            ("https://faolex.fao.org/docs/pdf/ind40698.pdf", "pdf"),
            ("https://en.wikisource.org/api/rest_v1/page/html/Biological_Diversity_Act,_2002", "html"),
            ("https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf", "pdf"),
        ],
    },
    {
        "id": "wipo_tk_overview",
        "filename": "wipo_traditional_knowledge.html",
        "fallback_filename": "wipo_traditional_knowledge.html",
        "title": "WIPO Traditional Knowledge Portal",
        "urls": [
            ("https://www.wipo.int/en/web/traditional-knowledge/", "html"),
        ],
    },
    {
        "id": "wto_trips_agreement",
        "filename": "wto_trips_agreement.pdf",
        "fallback_filename": "wto_trips_agreement.html",
        "title": "WTO TRIPS Agreement",
        "urls": [
            ("https://www.wto.org/english/docs_e/legal_e/27-trips_04b_e.htm", "html"),
            ("https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm", "html"),
        ],
    },
]

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "mvp_docs")
os.makedirs(OUT_DIR, exist_ok=True)


def is_valid_file(path: str, kind: str) -> bool:
    if not os.path.exists(path) or os.path.getsize(path) < 3000:
        return False
    if kind == "pdf":
        with open(path, "rb") as f:
            return f.read(8).startswith(b"%PDF")
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        head = f.read(1500).lower()
        if "<title>page not found" in head or "error 404" in head:
            return False
    return True


def download_all():
    for doc in DOCS:
        print(f"Fetching {doc['title']}...", flush=True)
        saved = False
        for url, kind in doc["urls"]:
            dest_name = doc["filename"] if kind == "pdf" else doc["fallback_filename"]
            dest = os.path.join(OUT_DIR, dest_name)
            if is_valid_file(dest, kind) and not (doc["id"] == "wto_trips_agreement" and os.path.getsize(dest) < 15000):
                print(f"  [CACHED] {dest_name} ({os.path.getsize(dest)/1024:.1f} KB)", flush=True)
                saved = True
                break
            cmd = [
                "curl.exe",
                "-sSL",
                "-w", "%{http_code}",
                "--connect-timeout", "10",
                "--max-time", "25",
                "-A", "IP-SAKTI-Sahayak-Capstone/1.0 (https://github.com/capstone-project)",
                "-o", dest,
                url,
            ]
            res = subprocess.run(cmd, capture_output=True, text=True)
            http_code = res.stdout.strip()
            if res.returncode == 0 and http_code == "200" and is_valid_file(dest, kind):
                size_kb = os.path.getsize(dest) / 1024
                print(f"  [OK] {dest_name} from {url} ({size_kb:.1f} KB)", flush=True)
                saved = True
                break
            else:
                if os.path.exists(dest):
                    os.remove(dest)
                print(f"  [RETRY] {url} returned HTTP {http_code} rc={res.returncode}", flush=True)
        if not saved:
            print(f"  [WARN] Could not download {doc['title']} right now.", flush=True)


if __name__ == "__main__":
    download_all()
