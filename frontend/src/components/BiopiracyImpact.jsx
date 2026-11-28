import React from 'react';
import { ShieldAlert, Sprout, Users, Languages, TrendingUp, Lock } from 'lucide-react';
import { BIOPIRACY_CASES } from '../data/projectData';

export default function BiopiracyImpact() {
  const pillars = [
    {
      icon: ShieldAlert,
      title: 'Defense Against Biopiracy',
      desc: 'Empowers vaidyas & agri-researchers to detect prior art before foreign entities claim patents on India’s 5,000-year heritage.',
    },
    {
      icon: Users,
      title: 'Democratizing Legal Access',
      desc: 'Eliminates ₹5,000–₹20,000 per-query IP legal consultation barriers for rural practitioners, FPOs, and MSME startups.',
    },
    {
      icon: Languages,
      title: 'Bridging the 70% Language Gap',
      desc: 'Over 70% of rural practitioners prefer Hindi, Sanskrit, Tamil, or regional languages over English-only legal portals.',
    },
    {
      icon: Sprout,
      title: 'Cutting 40% Patent Rejections',
      desc: 'Indian Patent Office data shows 35–40% Ayurvedic filings fail due to TKDL prior art — pre-screening saves time and money.',
    },
    {
      icon: TrendingUp,
      title: 'Fueling $150B AYUSH Growth',
      desc: 'Creates a trusted IP ecosystem to propel India’s $18B AYUSH sector toward its projected $150B milestone by 2030.',
    },
    {
      icon: Lock,
      title: 'DPDP 2023 Data Sovereignty',
      desc: 'Zero cloud leakage — sensitive indigenous crop and herbal formulations stay inside local village kiosks.',
    },
  ];

  return (
    <section id="biopiracy" className="border-y border-soil-200 bg-soil-100/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-soil-200 bg-white p-2.5 shadow-lg">
              <img
                src="/images/herbs-crops.jpg"
                alt="Turmeric roots, neem leaves, ashwagandha, basmati rice and ancient Ayurvedic manuscript"
                className="h-[340px] w-full rounded-2xl object-cover"
              />
              <div className="mt-3 px-3 pb-1 text-xs text-soil-700">
                <strong className="text-soil-900">Living Heritage:</strong> Curcuma longa (Haldi),
                Azadirachta indica (Neem), Withania somnifera (Ashwagandha), and Oryza sativa
                (Basmati).
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full bg-terracotta-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta-800">
              01 · Why This Matters to Farmers &amp; Vaidyas
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
              Lessons from Turmeric, Neem &amp; Basmati
            </h2>
            <p className="mt-2 text-sm text-soil-700 sm:text-base">
              India fought costly international legal battles to reclaim its own agricultural and
              medicinal wisdom. IP-SAKTI Sahayak turns reactive litigation into proactive grassroots
              protection.
            </p>

            <div className="mt-6 space-y-4">
              {BIOPIRACY_CASES.map((c) => (
                <div
                  key={c.crop}
                  className="rounded-2xl border border-soil-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-display text-lg font-bold text-soil-900">
                        {c.crop}
                      </span>{' '}
                      <span className="text-xs italic text-soil-500">({c.botanical})</span>
                    </div>
                    <span className="rounded-full bg-turmeric-100 px-3 py-0.5 text-xs font-bold text-turmeric-900">
                      {c.year}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-soil-700">
                    <strong>Dispute:</strong> {c.dispute}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-paddy-800">
                    <strong>Outcome &amp; Lesson:</strong> {c.outcome} {c.lesson}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Impact Pillars */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-soil-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-paddy-100 text-paddy-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-soil-900">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-soil-700">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
