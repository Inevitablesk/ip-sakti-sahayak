import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AskSahayak from './components/AskSahayak';
import EligibilityScorer from './components/EligibilityScorer';
import LegalVault from './components/LegalVault';
import BiopiracyImpact from './components/BiopiracyImpact';
import ArchitectureSection from './components/ArchitectureSection';
import HardwareKiosk from './components/HardwareKiosk';
import FutureRoadmap from './components/FutureRoadmap';

export default function App() {
  const [apiOnline, setApiOnline] = useState(false);
  const [corpusStatus, setCorpusStatus] = useState([]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setApiOnline(true);
        setCorpusStatus(data.documents || []);
      })
      .catch(() => {
        setApiOnline(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-parchment text-soil-900">
      <Navbar apiOnline={apiOnline} />
      <main>
        <HeroSection />
        <AskSahayak apiOnline={apiOnline} />
        <EligibilityScorer />
        <LegalVault corpusStatus={corpusStatus} />
        <BiopiracyImpact />
        <ArchitectureSection />
        <HardwareKiosk />
        <FutureRoadmap />
      </main>
    </div>
  );
}
