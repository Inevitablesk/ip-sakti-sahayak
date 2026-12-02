import React, { useState } from 'react';
import { Scale, AlertTriangle, CheckCircle2, Info, Sparkles } from 'lucide-react';

const PRESETS = [
  {
    label: 'Turmeric Wound-Healing Paste',
    title: 'Traditional Haldi & Ghee Topical Wound Formulation',
    description:
      'A topical paste prepared by mixing Curcuma longa (turmeric rhizome powder) with cow ghee for healing minor skin wounds and cuts.',
  },
  {
    label: 'Novel Ashwagandha Extraction Process',
    title: 'Low-Temperature Supercritical CO2 Extraction of Withanolides',
    description:
      'A 3-stage temperature-controlled supercritical CO2 extraction process isolating standardized 12% withanolide fractions from Withania somnifera roots with 35% higher bioavailability.',
  },
  {
    label: 'Neem Foliar Biopesticide Spray',
    title: 'Aqueous Neem Seed Kernel Extract for Crop Pest Control',
    description:
      'Crushed Azadirachta indica seeds soaked in water overnight and sprayed on paddy and cotton crops to repel aphids and caterpillars.',
  },
  {
    label: 'Regional Basmati / Saffron GI Collective',
    title: 'Erode / Uttarakhand Mountain Herb & Aromatic Rice Collective Mark',
    description:
      'Traditional aromatic rice variety cultivated exclusively in specific Himalayan foothills with unique soil aroma by a farmer producer organization.',
  },
];

export default function EligibilityScorer() {
  const [title, setTitle] = useState(PRESETS[1].title);
  const [description, setDescription] = useState(PRESETS[1].description);
  const [scoreData, setScoreData] = useState(null);
  const [loading, setLoading] = useState(false);

  const computeLocalEligibility = (t, d) => {
    const text = `${t} ${d}`.toLowerCase();
    const isGi = text.includes('geographical') || text.includes('region') || text.includes('collective') || text.includes('basmati') || text.includes('fpo') || text.includes('foothills');
    const isProcess = text.includes('process') || text.includes('supercritical') || text.includes('extraction') || text.includes('bioavailability') || text.includes('standardized') || text.includes('method');
    const isSeedOrPlant =
      (text.includes('seed') || text.includes('variety') || text.includes('landrace') || text.includes('hybrid') || text.includes('cultivar')) &&
      !isProcess;
    const isTraditionalOnly =
      (text.includes('turmeric') || text.includes('haldi') || text.includes('neem') || text.includes('ashwagandha') || text.includes('wound') || text.includes('soaked in water') || text.includes('ghee')) &&
      !isProcess;

    if (isGi) {
      return {
        score: 84,
        verdict: 'Strong GI / Farmers’ Rights Fit (Not a Patent)',
        risk_level: 'High GI Eligibility',
        color: 'paddy',
        recommended_route: 'Geographical Indications Act, 1999 (Section 11) + PPV&FR Act, 2001 (Section 39)',
        legal_flags: [
          'Patents Act Section 3(j) bars patenting plants/seeds themselves.',
          'GI Act Section 11 enables farmer collectives/FPOs to register origin-linked crops.',
          'PPV&FR Act protects farmers’ traditional seed-saving and community variety rights.',
        ],
      };
    }

    if (isSeedOrPlant) {
      return {
        score: 18,
        verdict: 'Excluded from Patents (Sec 3(j)) — Register Under PPV&FR Act Instead',
        risk_level: 'Not Patentable · Use Plant Variety Protection',
        color: 'terracotta',
        recommended_route: "PPV&FR Act, 2001 (Farmers' / Extant Variety Registration) instead of Patent",
        legal_flags: [
          'Patents Act Section 3(j): Plants, seeds, varieties, and essentially biological processes are excluded from patents.',
          'PPV&FR Act Section 39 & 41: Register farmer/extant varieties and protect seed-saving rights.',
          "TRIPS Article 27.3(b): Recognizes India's sui generis PPV&FR framework in place of plant patents.",
        ],
      };
    }

    if (isTraditionalOnly) {
      return {
        score: 20,
        verdict: 'Likely Prior Art — High Patent Rejection Risk',
        risk_level: 'High Prior-Art Risk',
        color: 'terracotta',
        recommended_route: 'Defensive Documentation / TKDL Alignment (Do NOT file product patent as-is)',
        legal_flags: [
          'Patents Act Section 3(p): Traditional knowledge & known herbal properties are non-patentable.',
          'Patents Act Section 3(e): Simple mixtures require proven synergistic efficacy beyond aggregation.',
          'Biological Diversity Act Section 6: NBA approval needed before any commercial IPR filing.',
        ],
      };
    }

    if (isProcess) {
      return {
        score: 76,
        verdict: 'Potentially Novel Process — Conditional Patentability',
        risk_level: 'Moderate-to-Low Risk',
        color: 'paddy',
        recommended_route: 'Process Patent (Patents Act Sec 13 & 48) + NBA Approval (Biodiversity Act Sec 6)',
        legal_flags: [
          'Novel technical extraction/purification steps avoid Section 3(p) traditional-knowledge bar.',
          'Must prove non-obvious technical advancement & synergistic data under Section 3(e).',
          'Mandatory Biological Diversity Act Section 6 clearance with Benefit Sharing (Section 21).',
        ],
      };
    }

    return {
      score: 50,
      verdict: 'Uncertain — Needs Prior-Art & Synergy Screening',
      risk_level: 'Moderate Risk',
      color: 'turmeric',
      recommended_route: 'Run full TKDL + Patents Act Section 13 prior-publication check before filing',
      legal_flags: [
        'Verify novelty against Patents Act Section 13 (prior publication/claim).',
        'Check Section 3(p) and Section 3(e) compliance for herbal formulations.',
        'Confirm NBA/SBB compliance under Biological Diversity Act Sections 6 & 7.',
      ],
    };
  };

  const handleEvaluate = async (e) => {
    e?.preventDefault();
    if (!description.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error('fallback');
      const data = await res.json();
      setScoreData(data);
    } catch {
      setScoreData(computeLocalEligibility(title, description));
    } finally {
      setLoading(false);
    }
  };

  const active = scoreData || computeLocalEligibility(title, description);
  const barColor =
    active.score >= 70
      ? 'bg-paddy-600'
      : active.score >= 45
      ? 'bg-turmeric-500'
      : 'bg-terracotta-600';

  return (
    <section id="eligibility" className="border-y border-soil-200 bg-soil-100/60 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-turmeric-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-turmeric-900">
            <Scale className="h-3.5 w-3.5" /> Proactive Pre-Filing Screening
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
            Patent &amp; GI Eligibility Scorer
          </h2>
          <p className="mt-2 text-sm text-soil-700 sm:text-base">
            Nearly 35–40% of Ayurvedic patent filings are rejected due to prior art. Screen your
            formulation, extraction process, or regional crop before spending ₹5,000–₹20,000 on
            formal legal fees.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-soil-200 bg-white p-6 shadow-md lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-wider text-soil-600">
              Load Quick Crop / Formulation Scenario:
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setTitle(p.title);
                    setDescription(p.description);
                    setScoreData(null);
                  }}
                  className="rounded-lg border border-soil-200 bg-soil-50 px-3 py-1.5 text-xs font-semibold text-soil-800 hover:border-paddy-500 hover:bg-paddy-50"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleEvaluate} className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-soil-600">
                  Innovation / Crop / Formulation Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-soil-300 bg-soil-50/40 px-4 py-2.5 text-sm font-medium text-soil-900 focus:border-paddy-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-soil-600">
                  Ingredients, Traditional Context &amp; Novel Technical Step
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-soil-300 bg-soil-50/40 p-4 text-sm text-soil-900 focus:border-paddy-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-700"
              >
                <Sparkles className="h-4 w-4" />
                <span>{loading ? 'Analyzing Statutes...' : 'Calculate IP Eligibility Score'}</span>
              </button>
            </form>
          </div>

          {/* Result Card */}
          <div className="rounded-3xl border border-soil-200 bg-white p-6 shadow-md lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-soil-600">
                Pre-Submission Assessment
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  active.score >= 70
                    ? 'bg-paddy-100 text-paddy-800'
                    : active.score >= 45
                    ? 'bg-turmeric-100 text-turmeric-900'
                    : 'bg-terracotta-100 text-terracotta-800'
                }`}
              >
                {active.risk_level}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold text-soil-900">{active.score}</span>
              <span className="text-sm font-semibold text-soil-500">/ 100 Eligibility Score</span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-soil-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${active.score}%` }}
              />
            </div>

            <div className="mt-4 rounded-2xl bg-soil-50 p-4">
              <div className="flex items-start gap-2.5">
                {active.score >= 70 ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-paddy-700" />
                ) : active.score >= 45 ? (
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-700" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-600" />
                )}
                <div>
                  <p className="text-sm font-bold text-soil-900">{active.verdict}</p>
                  <p className="mt-1 text-xs font-medium text-paddy-800">
                    Recommended Pathway: {active.recommended_route}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-soil-600">
                Statutory Checkpoints Applied:
              </p>
              <ul className="mt-2.5 space-y-2">
                {active.legal_flags.map((flag, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 rounded-xl border border-soil-100 bg-soil-50/50 p-2.5 text-xs text-soil-800"
                  >
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-paddy-600" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
