import React, { useState } from 'react';
import { BookOpen, Search, ExternalLink, CheckCircle2, FileText, Globe2, AlertCircle } from 'lucide-react';
import { LEGAL_SOURCES } from '../data/projectData';

export default function LegalVault({ corpusStatus }) {
  const [filter, setFilter] = useState('all');
  const [searchDocId, setSearchDocId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [searching, setSearching] = useState(false);

  const filteredLaws = LEGAL_SOURCES.filter((law) => {
    if (filter === 'mvp') return law.isMvpDownloaded;
    if (filter === 'india') return law.category === 'Core Indian Law';
    if (filter === 'intl') return law.category === 'International Source';
    return true;
  });

  const handleCorpusSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }
    setSearching(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams({ q: searchTerm.trim(), limit: '8' });
      if (searchDocId) params.set('doc_id', searchDocId);
      const res = await fetch(`/api/search?${params.toString()}`);
      if (!res.ok) throw new Error('err');
      const data = await res.json();
      setSearchResults(data.results || []);
    } catch {
      const q = searchTerm.toLowerCase();
      const localMatches = [];
      LEGAL_SOURCES.forEach((law) => {
        if (searchDocId && law.id !== searchDocId) return;
        law.importantSections.forEach((sec) => {
          if (
            law.title.toLowerCase().includes(q) ||
            sec.code.toLowerCase().includes(q) ||
            sec.desc.toLowerCase().includes(q) ||
            law.farmerRelevance.toLowerCase().includes(q)
          ) {
            localMatches.push({
              title: law.title,
              section_hint: sec.code,
              text: sec.desc,
              url: law.url,
            });
          }
        });
      });
      setSearchResults(localMatches);
    } finally {
      setSearching(false);
    }
  };

  const statusMap = {};
  (corpusStatus || []).forEach((s) => {
    statusMap[s.doc_id] = s;
  });

  return (
    <section id="legal-vault" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-soil-200/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-soil-800">
              <BookOpen className="h-3.5 w-3.5" /> Statutory &amp; Treaty Knowledge Vault
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
              5 MVP Indexed Laws &amp; 9 Core Sources
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soil-700 sm:text-base">
              Built on official India Code / WIPO Lex PDFs and WTO TRIPS text — highlighting
              critical farmer &amp; Ayurveda sections like 3(p), 3(e), 3(j), GI 11 &amp; 21, and
              Biodiversity Act Benefit Sharing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All 9 Sources' },
              { id: 'mvp', label: '5 MVP Corpus' },
              { id: 'india', label: 'Core Indian Laws' },
              { id: 'intl', label: 'WIPO & TRIPS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? 'bg-paddy-700 text-white shadow-sm'
                    : 'border border-soil-200 bg-white text-soil-700 hover:bg-soil-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Corpus Search Bar */}
        <form
          onSubmit={handleCorpusSearch}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-soil-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-soil-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search statutory sections & treaties (e.g. '3(p)', 'benefit sharing', 'Section 11', 'Article 27')..."
              className="w-full rounded-xl bg-soil-50/70 py-2.5 pl-10 pr-4 text-sm text-soil-900 placeholder-soil-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-paddy-500/20"
            />
          </div>
          <select
            value={searchDocId}
            onChange={(e) => setSearchDocId(e.target.value)}
            className="rounded-xl border border-soil-200 bg-soil-50 px-3 py-2.5 text-xs font-semibold text-soil-800 focus:outline-none"
            aria-label="Filter by Statute"
          >
            <option value="">All Indexed Statutes</option>
            <option value="patents_act_1970">Patents Act, 1970</option>
            <option value="gi_act_1999">GI Act, 1999</option>
            <option value="biodiversity_act_2002">Biological Diversity Act, 2002</option>
            <option value="wipo_tk_overview">WIPO TK Portal</option>
            <option value="wto_trips_agreement">WTO TRIPS Agreement</option>
          </select>
          <button
            type="submit"
            className="rounded-xl bg-paddy-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-paddy-800"
          >
            {searching ? 'Searching...' : 'Search Legal Corpus'}
          </button>
        </form>

        {hasSearched && searchResults.length === 0 && !searching && (
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-terracotta-200 bg-terracotta-50/70 p-4 text-xs text-terracotta-900">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>
                No matching statutory provisions found for <strong>“{searchTerm}”</strong>. Try
                keywords like <code>3(p)</code>, <code>benefit sharing</code>,{' '}
                <code>geographical indication</code>, <code>Article 27</code>, or{' '}
                <code>farmers</code>.
              </span>
            </div>
            <button
              onClick={() => {
                setHasSearched(false);
                setSearchTerm('');
              }}
              className="ml-3 shrink-0 font-bold underline"
            >
              Clear
            </button>
          </div>
        )}

        {searchResults.length > 0 && (
          <div className="mt-4 rounded-2xl border border-paddy-200 bg-paddy-50/50 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-paddy-900">
                BM25 Top Matching Statutory Excerpts ({searchResults.length})
              </p>
              <button
                onClick={() => {
                  setSearchResults([]);
                  setHasSearched(false);
                }}
                className="text-xs font-semibold text-soil-600 hover:text-soil-900"
              >
                Clear
              </button>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {searchResults.slice(0, 6).map((item, idx) => (
                <div key={idx} className="rounded-xl border border-soil-200 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-paddy-800">{item.title}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-turmeric-100 px-2 py-0.5 text-[11px] font-bold text-turmeric-900">
                        {item.section_hint}
                      </span>
                      {item.page && (
                        <span className="rounded bg-soil-100 px-2 py-0.5 text-[10px] font-semibold text-soil-700">
                          p.{item.page}
                        </span>
                      )}
                      {item.score && (
                        <span className="rounded bg-paddy-100 px-2 py-0.5 text-[10px] font-semibold text-paddy-800">
                          {item.score}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-soil-700">{item.text}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-paddy-700 hover:underline"
                    >
                      <span>Open Official Text</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredLaws.map((law) => {
            const liveDoc = statusMap[law.id];
            return (
              <div
                key={law.id}
                className="flex flex-col justify-between rounded-3xl border border-soil-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        law.category === 'Core Indian Law'
                          ? 'bg-terracotta-100 text-terracotta-800'
                          : 'bg-soil-100 text-soil-800'
                      }`}
                    >
                      {law.category === 'Core Indian Law' ? (
                        <FileText className="h-3 w-3" />
                      ) : (
                        <Globe2 className="h-3 w-3" />
                      )}
                      {law.jurisdiction}
                    </span>

                    {law.isMvpDownloaded ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-paddy-100 px-2.5 py-1 text-[11px] font-bold text-paddy-800">
                        <CheckCircle2 className="h-3 w-3" />
                        {liveDoc ? `MVP · ${liveDoc.chunks} chunks` : 'MVP Corpus'}
                      </span>
                    ) : (
                      <span className="rounded-full bg-turmeric-100 px-2.5 py-1 text-[11px] font-semibold text-turmeric-900">
                        Phase 2 Link
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-soil-900">
                    {law.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-soil-700">
                    <strong className="text-paddy-800">Farmer &amp; AYUSH Relevance:</strong>{' '}
                    {law.farmerRelevance}
                  </p>

                  <div className="mt-4 space-y-2">
                    {law.importantSections.slice(0, 3).map((sec) => (
                      <div
                        key={sec.code}
                        className="rounded-xl border border-soil-100 bg-soil-50/70 p-2.5"
                      >
                        <span className="text-xs font-bold text-soil-900">{sec.code}: </span>
                        <span className="text-xs text-soil-700">{sec.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-soil-100 pt-3">
                  <a
                    href={law.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-paddy-700 hover:text-paddy-900 hover:underline"
                  >
                    <span>Open Official Source Document</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
