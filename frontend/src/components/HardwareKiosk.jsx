import React from 'react';
import { HardDrive, Shield, Volume2, WifiOff } from 'lucide-react';
import { HARDWARE_BOM } from '../data/projectData';

export default function HardwareKiosk() {
  return (
    <section id="kiosk" className="border-y border-soil-200 bg-soil-100/60 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta-800">
              <WifiOff className="h-3.5 w-3.5" /> Hardware Phase · Rural Village Kiosk
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-soil-900 sm:text-4xl">
              Offline Edge Knowledge Kiosk
            </h2>
            <p className="mt-2 text-sm text-soil-700 sm:text-base">
              Built for Panchayats, Krishi Vigyan Kendras, and rural Ayurvedic clinics with
              unreliable internet. Running a 4-bit quantized local LLM via <code>llama.cpp</code> on
              Raspberry Pi (8GB RAM), no query ever leaves the village.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-soil-200 bg-white p-3.5 shadow-sm">
                <HardDrive className="h-4 w-4 text-paddy-700" />
                <p className="mt-1.5 text-sm font-bold text-soil-900">₹13.9K</p>
                <p className="text-[11px] text-soil-600">Complete Kiosk BOM</p>
              </div>
              <div className="rounded-2xl border border-soil-200 bg-white p-3.5 shadow-sm">
                <Volume2 className="h-4 w-4 text-turmeric-700" />
                <p className="mt-1.5 text-sm font-bold text-soil-900">Voice-First</p>
                <p className="text-[11px] text-soil-600">Mic + Regional TTS</p>
              </div>
              <div className="rounded-2xl border border-soil-200 bg-white p-3.5 shadow-sm">
                <Shield className="h-4 w-4 text-terracotta-700" />
                <p className="mt-1.5 text-sm font-bold text-soil-900">0% Cloud</p>
                <p className="text-[11px] text-soil-600">DPDP 2023 Compliant</p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-soil-200 bg-white shadow-sm">
              <div className="border-b border-soil-200 bg-soil-50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-soil-700">
                Hardware Bill of Materials (Edge Prototype)
              </div>
              <div className="divide-y divide-soil-100">
                {HARDWARE_BOM.map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-soil-900">{row.item}</p>
                      <p className="text-soil-600">{row.role}</p>
                    </div>
                    <span className="shrink-0 font-bold text-paddy-800">{row.cost}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-soil-200 bg-white p-3 shadow-xl">
              <img
                src="/images/rural-kiosk.jpg"
                alt="Offline rural knowledge kiosk in an Indian village overlooking green crops"
                className="h-[340px] w-full rounded-2xl object-cover sm:h-[400px]"
              />
              <div className="mt-4 rounded-2xl bg-soil-50 p-4">
                <h3 className="font-display text-base font-bold text-soil-900">
                  Practical Quantization Note (8GB Edge Fit)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-soil-700">
                  Full FP16 weights (28GB) cannot run on 8GB edge hardware. Quantizing to 4-bit{' '}
                  <code>Q4_K_M</code> reduces footprint by ~71%. For snappy real-time kiosk
                  latency on 8GB Raspberry Pi 4/5, compact <strong>Qwen-2.5-3B / 7B</strong>{' '}
                  quantized builds are prioritized, while 14B targets mini-PC / Jetson nodes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
