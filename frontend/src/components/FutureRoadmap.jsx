import React from 'react';
import { Compass, Sprout } from 'lucide-react';
import { PROJECT_META, ROADMAP_PHASES } from '../data/projectData';

export default function FutureRoadmap() {
  return (
    <>
      <section id="roadmap" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-turmeric-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-turmeric-900">
              <Compass className="h-3.5 w-3.5" /> Execution &amp; Future Scope
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
              From Software MVP to National AYUSH Shield
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_PHASES.map((p, idx) => (
              <div
                key={p.phase}
                className="flex flex-col justify-between rounded-3xl border border-soil-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-paddy-100 px-2.5 py-1 text-xs font-bold text-paddy-800">
                      {p.timeline}
                    </span>
                    <span className="font-display text-xl font-bold text-soil-300">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-terracotta-700">
                    {p.phase}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-soil-900">{p.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-soil-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-turmeric-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-soil-200 bg-soil-900 text-soil-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-paddy-600 text-turmeric-200">
                  <Sprout className="h-5 w-5" />
                </div>
                <span className="font-display text-xl font-bold text-white">
                  {PROJECT_META.title}
                </span>
              </div>
              <p className="mt-2 max-w-xl text-xs text-soil-300">{PROJECT_META.tagline}</p>
            </div>

            <div className="space-y-1 text-xs text-soil-300 md:text-right">
              <p className="font-semibold text-white">
                {PROJECT_META.institution} · {PROJECT_META.branch}
              </p>
              <p>
                {PROJECT_META.sihId} · {PROJECT_META.ministry} · Batch {PROJECT_META.academicYear}
              </p>
              <p className="text-soil-400">
                Aligned with SDGs 3, 10, 16 &amp; 17 · Built with React + FastAPI
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
