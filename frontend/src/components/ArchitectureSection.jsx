import React from 'react';
import { Layers, Database, Cpu, ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../data/projectData';

export default function ArchitectureSection() {
  const stack = [
    { area: 'Backend & API', value: 'Python · FastAPI · SQLite · Docker' },
    { area: 'NLP & Translation', value: 'Indic-BERT · IndicTrans2 (AI4Bharat) · fastText' },
    { area: 'Retrieval & Reranking', value: 'ChromaDB · LangChain · Cross-Encoder MiniLM' },
    { area: 'Local LLM Runtime', value: 'Qwen-2.5-Instruct via Ollama / llama.cpp (4-bit)' },
    { area: 'Voice & OCR', value: 'Whisper.cpp · pyttsx3 / Coqui TTS · PaddleOCR' },
    { area: 'Frontend UI', value: 'React.js (Production) · Tailwind CSS · Streamlit MVP' },
  ];

  return (
    <section id="architecture" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-paddy-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-paddy-800">
            <Layers className="h-3.5 w-3.5" /> 6-Layer System Blueprint
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
            Technical Architecture &amp; Stack
          </h2>
          <p className="mt-2 text-sm text-soil-700 sm:text-base">
            Designed with a clean separation between today’s FastAPI + React MVP corpus retrieval
            and the full multilingual semantic RAG + quantized edge inference pipeline.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ARCHITECTURE_LAYERS.map((item) => (
            <div
              key={item.layer}
              className="relative rounded-3xl border border-soil-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-turmeric-600">
                  Layer {item.layer}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-paddy-600" />
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-soil-900">{item.name}</h3>
              <p className="mt-1.5 inline-block rounded-lg bg-soil-100 px-2.5 py-1 text-[11px] font-semibold text-soil-800">
                {item.tech}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-soil-700">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Tech Stack Matrix */}
        <div className="mt-10 rounded-3xl border border-soil-200 bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-soil-200 pb-4">
            <div className="flex items-center gap-2.5">
              <Database className="h-5 w-5 text-paddy-700" />
              <h3 className="font-display text-xl font-bold text-soil-900">
                Complete Technology Stack &amp; Rationale
              </h3>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold text-soil-700">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-paddy-700" /> Zero Cloud Lock-in
              </span>
              <span className="inline-flex items-center gap-1">
                <Cpu className="h-4 w-4 text-terracotta-700" /> Edge Ready
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map((s) => (
              <div
                key={s.area}
                className="rounded-2xl border border-soil-100 bg-soil-50/70 p-4"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-paddy-800">
                  {s.area}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-soil-900">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
