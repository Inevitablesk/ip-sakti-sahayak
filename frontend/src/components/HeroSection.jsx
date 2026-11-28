import React from 'react';
import { ArrowRight, ShieldCheck, BookOpenCheck, Languages, Cpu } from 'lucide-react';
import { IMPACT_STATS, PROJECT_META } from '../data/projectData';

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-soil-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-paddy-200 bg-paddy-50/90 px-3.5 py-1.5 text-xs font-semibold text-paddy-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-paddy-600 animate-pulse" />
              <span>{PROJECT_META.sihId} · Ministry of AYUSH · LPU Capstone</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.12] tracking-tight text-soil-900 sm:text-5xl lg:text-[3.4rem]">
              Protecting India’s{' '}
              <span className="text-paddy-700 underline decoration-turmeric-400/80 decoration-4 underline-offset-4">
                Seeds, Soil &amp; Ayurveda
              </span>{' '}
              Through Cited AI
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-soil-700 sm:text-lg">
              {PROJECT_META.subtitle}. Built for rural farmers, traditional{' '}
              <span className="font-semibold text-soil-900">vaidyas</span>, FPOs, and AYUSH
              innovators — delivering instant, verifiable legal guidance in{' '}
              <span className="font-semibold text-paddy-800">6 Indian languages</span> with
              offline edge kiosk privacy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ask-sahayak"
                className="inline-flex items-center gap-2 rounded-xl bg-paddy-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-paddy-900/15 transition-all hover:-translate-y-0.5 hover:bg-paddy-800"
              >
                <span>Ask Sahayak Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#eligibility"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-terracotta-500/40 bg-white/90 px-6 py-3.5 text-sm font-semibold text-terracotta-800 transition-all hover:border-terracotta-600 hover:bg-terracotta-50"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Check Patent Eligibility</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-lg">
              <div className="rounded-xl border border-soil-200 bg-white/80 p-3 shadow-sm">
                <Languages className="h-4 w-4 text-paddy-700" />
                <p className="mt-1.5 text-xs font-bold text-soil-900">6 Languages</p>
                <p className="text-[11px] text-soil-600">Hindi, Sanskrit, Tamil &amp; more</p>
              </div>
              <div className="rounded-xl border border-soil-200 bg-white/80 p-3 shadow-sm">
                <BookOpenCheck className="h-4 w-4 text-turmeric-700" />
                <p className="mt-1.5 text-xs font-bold text-soil-900">Citation-First</p>
                <p className="text-[11px] text-soil-600">Indian Acts, WIPO &amp; TRIPS</p>
              </div>
              <div className="rounded-xl border border-soil-200 bg-white/80 p-3 shadow-sm">
                <Cpu className="h-4 w-4 text-terracotta-700" />
                <p className="mt-1.5 text-xs font-bold text-soil-900">Offline Edge</p>
                <p className="text-[11px] text-soil-600">Raspberry Pi Rural Kiosk</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-soil-200/90 bg-white p-2.5 shadow-xl shadow-soil-900/10">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/hero-farmland.jpg"
                  alt="Lush Indian terraced farmland with paddy, wheat, neem and turmeric crops"
                  className="h-[320px] w-full object-cover sm:h-[390px]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-soil-100/80 px-4 py-2.5 text-xs">
                <div>
                  <p className="font-bold text-soil-900">Bhumi &amp; Vaidya Raksha</p>
                  <p className="text-soil-600">
                    Defending Turmeric, Neem, Basmati &amp; 3.5L+ formulations
                  </p>
                </div>
                <span className="rounded-lg bg-paddy-700 px-2.5 py-1 font-semibold text-white">
                  DPDP Safe
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {IMPACT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-soil-200/90 bg-white/85 p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="font-display text-2xl font-bold text-paddy-700">{stat.value}</div>
              <div className="mt-1 text-xs font-bold text-soil-900">{stat.label}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-soil-600">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
