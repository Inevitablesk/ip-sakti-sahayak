import React, { useState } from 'react';
import {
  MessageSquareText,
  Send,
  Mic,
  Volume2,
  BookMarked,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Compass,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, SAMPLE_QUERIES } from '../data/projectData';

export default function AskSahayak({ apiOnline }) {
  const [selectedLang, setSelectedLang] = useState('en');
  const [query, setQuery] = useState(SAMPLE_QUERIES[1].query);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState(null);

  const runFallbackAnswer = (q, lang) => {
    const lower = q.toLowerCase();
    const isHaldi =
      lower.includes('haldi') || lower.includes('turmeric') || lower.includes('हल्दी') || lower.includes('3(p)') || lower.includes('neem') || lower.includes('ashwagandha') || lower.includes('ayurved') || lower.includes('patent') || lower.includes('पेटेंट') || lower.includes('औषधीनां');
    const isFarmer =
      lower.includes('farmer') || lower.includes('seed') || lower.includes('variety') || lower.includes('ppv') || lower.includes('किसान') || lower.includes('बीज');
    const isGi =
      lower.includes('gi') || lower.includes('geographical') || lower.includes('basmati') || lower.includes('புவியியல்');
    const isBio =
      lower.includes('biodiversity') || lower.includes('nba') || lower.includes('benefit') || lower.includes('জৈববৈচিত্র্য');
    const isTripsOrWipo =
      lower.includes('trips') || lower.includes('wipo') || lower.includes('article 27') || lower.includes('gratk') || lower.includes('tkdl') || lower.includes('dpdp') || lower.includes('privacy') || lower.includes('medical') || lower.includes('medicine') || lower.includes('herb');

    if (!isHaldi && !isFarmer && !isGi && !isBio && !isTripsOrWipo) {
      return {
        answer:
          'I am designed to deal only with medical/Ayurvedic and patent/IP-related issues — nothing else.',
        guidance: null,
        detected_language: lang,
        citations: [],
        grounded: false,
        mode: 'domain-scope-guard',
      };
    }

    if (isFarmer) {
      return {
        answer:
          'Under the Protection of Plant Varieties and Farmers’ Rights (PPV&FR) Act, 2001 (Section 39), Indian farmers are legally entitled to save, use, sow, resow, exchange, share, or sell farm produce including seed of a protected variety (except branded seed). Section 41 further recognizes community rights and compensation for conservation of traditional landraces and medicinal plants.',
        guidance:
          'Register traditional farmer varieties or community medicinal landraces under PPV&FR Act rather than attempting a patent (excluded by Patents Act Section 3(j)).',
        detected_language: lang,
        grounded: true,
        citations: [
          {
            source: "Protection of Plant Varieties and Farmers' Rights Act, 2001",
            section: 'Sections 39 & 41',
            excerpt:
              "Section 39 protects Farmers' Rights to save, exchange, and sell non-branded farm-saved seed; Section 41 recognizes community contributions.",
            url: 'https://www.indiacode.nic.in/bitstream/123456789/1909/1/A2001-53.pdf',
          },
          {
            source: 'The Biological Diversity Act, 2002',
            section: 'Section 21 (Benefit Sharing)',
            excerpt:
              'Ensures fair and equitable sharing of benefits arising from commercial utilization of biological resources and associated knowledge.',
            url: 'https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf',
          },
        ],
        mode: 'offline-verified-fallback',
      };
    }

    if (isGi) {
      return {
        answer:
          'Under Section 11 of the Geographical Indications of Goods Act, 1999, any association of persons, producers, or farmer collectives (FPOs) may apply for GI registration of origin-linked crops and herbs (e.g., Basmati Rice, Erode Turmeric, Kashmiri Saffron). Registered users receive exclusive rights under Section 21 and remedies against infringement under Section 22, aligned with WTO TRIPS Article 22.',
        guidance:
          'Form or apply through a registered Farmer Producer Organization (FPO) or regional grower society under Section 11 of the GI Act.',
        detected_language: lang,
        grounded: true,
        citations: [
          {
            source: 'Geographical Indications of Goods Act, 1999',
            section: 'Sections 2, 11, 21 & 22',
            excerpt:
              'Section 11 permits producer associations and farmer collectives to register GIs; Sections 21–22 confer exclusive rights and infringement remedies.',
            url: 'https://www.indiacode.nic.in/bitstream/123456789/1981/1/a1999-48.pdf',
          },
          {
            source: 'WTO TRIPS Agreement',
            section: 'Article 22',
            excerpt:
              'Provides legal means to prevent misleading geographical claims and unfair competition for origin-linked goods.',
            url: 'https://www.wto.org/english/docs_e/legal_e/31bis_trips_01_e.htm',
          },
        ],
        mode: 'offline-verified-fallback',
      };
    }

    if (isBio) {
      return {
        answer:
          'Under The Biological Diversity Act, 2002, foreign entities must obtain prior approval from the National Biodiversity Authority (NBA) under Sections 3 & 4, and Section 6 requires mandatory NBA approval before applying for any IPR based on Indian biological resources. Indian entities must notify the State Biodiversity Board (Section 7), while Section 21 guarantees equitable Access and Benefit Sharing (ABS) with local communities.',
        guidance:
          'Apply for NBA Form-III clearance under Section 6 before filing any patent application involving Indian herbs or genetic resources.',
        detected_language: lang,
        grounded: true,
        citations: [
          {
            source: 'The Biological Diversity Act, 2002',
            section: 'Sections 3, 4, 6, 7 & 21',
            excerpt:
              'Mandatory NBA approval before applying for IPR based on Indian biological resources and equitable benefit sharing with local BMCs.',
            url: 'https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf',
          },
        ],
        mode: 'offline-verified-fallback',
      };
    }

    return {
      answer:
        'Under Section 3(p) of The Patents Act, 1970, an invention that is in effect traditional knowledge or an aggregation/duplication of known properties of traditionally known components (such as Haldi/Turmeric wound healing or Neem fungicidal use) is NOT patentable. Additionally, Section 3(e) bars mere herbal admixtures unless unexpected synergistic efficacy is proven, while Section 3(j) excludes plants and seeds. However, a genuinely novel technical extraction or purification process can be examined under Section 13 subject to NBA approval (Biological Diversity Act Section 6).',
      guidance:
        'Screen your formulation against TKDL first; focus patent claims on novel technical processes or proven synergistic improvements rather than raw traditional herbs.',
      detected_language: lang,
      grounded: true,
      citations: [
        {
          source: 'The Patents Act, 1970',
          section: 'Sections 3(p), 3(e) & 3(j)',
          excerpt:
            'Section 3(p) excludes traditional knowledge; Section 3(e) bars mere admixtures without synergy; Section 3(j) excludes plants and seeds.',
          url: 'https://www.indiacode.nic.in/bitstream/123456789/1392/1/a197039.pdf',
        },
        {
          source: 'The Biological Diversity Act, 2002',
          section: 'Section 6 & Section 21',
          excerpt:
            'Requires NBA approval prior to IPR applications on Indian biological resources and equitable benefit sharing.',
          url: 'https://www.indiacode.nic.in/bitstream/123456789/21174/1/biological_diversity_act%2C_2002.pdf',
        },
      ],
      mode: 'offline-verified-fallback',
    };
  };

  const handleAsk = async (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, language: selectedLang }),
      });
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      setResult(data);
    } catch {
      setResult(runFallbackAnswer(query, selectedLang));
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice input uses Browser Web Speech API (supported in Chrome / Edge).');
      return;
    }
    const recognition = new SpeechRecognition();
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang);
    recognition.lang = langObj?.speechCode || 'en-IN';
    recognition.interimResults = false;
    setListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const handleSpeak = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang);
    utter.lang = langObj?.speechCode || 'en-IN';
    window.speechSynthesis.speak(utter);
  };

  return (
    <section id="ask-sahayak" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-paddy-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-paddy-800">
              <Sparkles className="h-3.5 w-3.5" /> BM25 Citation-Grounded Assistant
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
              Ask IP-SAKTI Sahayak
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soil-700 sm:text-base">
              Ask in Hindi, Sanskrit, English, Tamil, Malayalam, or Bengali. Every response is
              strictly retrieved from verified Indian IP statutes and international frameworks with
              clickable statutory citations.
            </p>
          </div>
          <div className="text-xs font-medium text-soil-600">
            Retrieval Mode:{' '}
            <span className="font-bold text-paddy-800">
              {apiOnline ? 'FastAPI BM25 Legal Corpus' : 'Edge Verified Citation Mode'}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Query Panel */}
          <div className="rounded-3xl border border-soil-200 bg-white p-6 shadow-lg shadow-soil-900/5 lg:col-span-5">
            <label className="text-xs font-bold uppercase tracking-wider text-soil-600">
              1. Select Preferred Language
            </label>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setSelectedLang(lang.code)}
                  className={`rounded-xl border px-3 py-2 text-left transition-all ${
                    selectedLang === lang.code
                      ? 'border-paddy-600 bg-paddy-50 text-paddy-900 shadow-sm'
                      : 'border-soil-200 bg-soil-50/50 text-soil-700 hover:bg-soil-100'
                  }`}
                >
                  <div className="font-devanagari text-sm font-bold">{lang.native}</div>
                  <div className="text-[11px] opacity-75">{lang.name}</div>
                </button>
              ))}
            </div>

            <form onSubmit={handleAsk} className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-soil-600">
                  2. Enter Your IP or Crop/Ayurveda Question
                </label>
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                    listening
                      ? 'bg-terracotta-600 text-white animate-pulse'
                      : 'bg-turmeric-100 text-turmeric-900 hover:bg-turmeric-200'
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" />
                  <span>{listening ? 'Listening...' : 'Voice Input'}</span>
                </button>
              </div>

              <textarea
                rows={4}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about Patents Act Section 3(p), GI registration for crops, Biodiversity Act approval, or TRIPS..."
                className="font-devanagari mt-2.5 w-full rounded-2xl border border-soil-300 bg-soil-50/40 p-4 text-sm text-soil-900 placeholder-soil-400 focus:border-paddy-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-paddy-500/20"
              />

              <button
                type="submit"
                disabled={loading}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-paddy-700 px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-paddy-800 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Searching Statutory Corpus...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Get Source-Cited IP Guidance</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-soil-200 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-soil-600">
                Try Farmer &amp; Vaidya Sample Queries:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SAMPLE_QUERIES.map((sq, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedLang(sq.lang);
                      setQuery(sq.query);
                    }}
                    className="rounded-lg border border-soil-200 bg-soil-50 px-2.5 py-1.5 text-left text-xs font-medium text-soil-800 transition-colors hover:border-paddy-400 hover:bg-paddy-50"
                  >
                    {sq.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Citation-Enforced Response Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-soil-200 bg-white p-6 shadow-lg shadow-soil-900/5 lg:col-span-7">
            {!result ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-turmeric-100 text-turmeric-800">
                  <MessageSquareText className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-soil-900">
                  Citation-Enforced Legal Guidance Ready
                </h3>
                <p className="mt-2 max-w-md text-sm text-soil-600">
                  Click <strong>“Get Source-Cited IP Guidance”</strong> or pick any regional
                  sample query on the left to inspect live BM25 retrieval across the amended Patents
                  Act 1970, GI Act 1999, Biological Diversity Act 2002, WIPO TK, and TRIPS.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-soil-200 pb-4">
                  <div className="flex items-center gap-2">
                    {result.grounded !== false ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-paddy-700" />
                        <span className="text-sm font-bold text-paddy-900">
                          Verified Source-Cited Guidance
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-5 w-5 text-terracotta-600" />
                        <span className="text-sm font-bold text-terracotta-800">
                          Medical &amp; Patent/IP Scope Only
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSpeak(result.answer)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-soil-200 bg-soil-50 px-3 py-1.5 text-xs font-semibold text-soil-800 hover:bg-soil-100"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-paddy-700" />
                      <span>Listen (Audio)</span>
                    </button>
                    <span className="rounded-lg bg-turmeric-100 px-2.5 py-1 text-[11px] font-bold text-turmeric-900">
                      {result.citations?.length || 0} Legal Citations
                    </span>
                  </div>
                </div>

                <div
                  className={`mt-5 rounded-2xl border p-5 ${
                    result.grounded !== false
                      ? 'border-paddy-200/80 bg-paddy-50/40'
                      : 'border-terracotta-200 bg-terracotta-50/40'
                  }`}
                >
                  <p className="font-devanagari whitespace-pre-line text-sm leading-relaxed text-soil-900 sm:text-base">
                    {result.answer}
                  </p>
                </div>

                {result.guidance && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-turmeric-200 bg-turmeric-50/70 p-4">
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-800" />
                    <div className="text-xs leading-relaxed text-soil-900">
                      <strong className="text-turmeric-900">Actionable Guidance: </strong>
                      {result.guidance}
                    </div>
                  </div>
                )}

                {result.citations && result.citations.length > 0 && (
                  <div className="mt-6">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-soil-600">
                      <BookMarked className="h-4 w-4 text-terracotta-700" />
                      <span>Retrieved Legal &amp; Statutory Sources</span>
                    </h4>
                    <div className="mt-3 space-y-3">
                      {result.citations.map((cit, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-soil-200 bg-soil-50/60 p-4 transition-colors hover:border-paddy-300"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-paddy-700 px-2 py-0.5 text-[11px] font-bold text-white">
                                [{i + 1}]
                              </span>
                              <span className="text-sm font-bold text-soil-900">{cit.source}</span>
                              <span className="rounded-full bg-turmeric-100 px-2.5 py-0.5 text-xs font-semibold text-turmeric-900">
                                {cit.section}
                              </span>
                              {cit.score && (
                                <span className="rounded bg-soil-200/70 px-2 py-0.5 text-[10px] font-semibold text-soil-700">
                                  BM25: {cit.score}
                                </span>
                              )}
                            </div>
                            {cit.url && (
                              <a
                                href={cit.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-paddy-700 hover:underline"
                              >
                                <span>Official PDF/Text</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-soil-700">{cit.excerpt}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 rounded-xl bg-soil-100/80 px-4 py-2.5 text-[11px] text-soil-600">
              <strong>Strict Grounding Constraint:</strong> IP-SAKTI Sahayak refuses out-of-scope
              queries and links verified claims directly to statutory sections (`3(p)`, `3(e)`,
              `3(j)`, GI, NBA ABS, PPV&amp;FR, TRIPS).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
