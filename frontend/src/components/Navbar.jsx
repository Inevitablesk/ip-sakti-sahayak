import React, { useState } from 'react';
import { Sprout, Menu, X, Wifi, WifiOff } from 'lucide-react';

export default function Navbar({ apiOnline }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#ask-sahayak', label: 'Ask Sahayak' },
    { href: '#eligibility', label: 'Eligibility Check' },
    { href: '#legal-vault', label: 'Legal Vault' },
    { href: '#biopiracy', label: 'Heritage & Impact' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#kiosk', label: 'Offline Kiosk' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-soil-200/80 bg-soil-50/90 backdrop-blur-md">
      <div className="h-1 w-full crop-border" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-paddy-600 to-paddy-800 text-turmeric-200 shadow-sm transition-transform group-hover:scale-105">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-soil-900">
                IP-SAKTI Sahayak
              </span>
              <span className="hidden rounded-full bg-turmeric-100 px-2 py-0.5 text-[11px] font-semibold text-turmeric-800 sm:inline-block">
                SIH26045
              </span>
            </div>
            <p className="text-[11px] font-medium text-soil-600">
              Swadeshi Agri & Ayurveda IP Shield
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-soil-700 transition-colors hover:text-paddy-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            title={
              apiOnline
                ? 'FastAPI Legal Corpus Backend Connected'
                : 'Offline Edge Fallback Mode Active'
            }
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold sm:flex ${
              apiOnline
                ? 'border-paddy-200 bg-paddy-50 text-paddy-800'
                : 'border-turmeric-200 bg-turmeric-50 text-turmeric-800'
            }`}
          >
            {apiOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
            <span>{apiOnline ? 'FastAPI Live' : 'Offline Edge Mode'}</span>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-soil-200 bg-white p-2 text-soil-800 lg:hidden"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-soil-200 bg-soil-50 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-soil-800 hover:bg-soil-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
