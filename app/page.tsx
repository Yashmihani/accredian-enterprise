'use client';

import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Features } from '../components/Features';
import { WhyAccredian } from '../components/WhyAccredian';
import { Process } from '../components/Process';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { CTA } from '../components/CTA';
import { Footer } from '../components/Footer';
import { LeadModal } from '../components/LeadModal';

export default function EnterpriseLandingPage() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<string>(
    'Generative AI & Machine Learning'
  );

  const handleOpenLeadModal = (domain?: string) => {
    if (domain) {
      setSelectedDomain(domain);
    }
    setIsLeadModalOpen(true);
  };

  const handleCloseLeadModal = () => {
    setIsLeadModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Sticky Header Navigation */}
      <Navbar onOpenLeadModal={() => handleOpenLeadModal()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenLeadModal={() => handleOpenLeadModal()} />

        {/* Quantifiable Impact Metrics */}
        <Stats />

        {/* Specialized Capability Learning Tracks */}
        <Features onOpenLeadModal={handleOpenLeadModal} />

        {/* Strategic Advantages & ROI Analytics */}
        <WhyAccredian onOpenLeadModal={() => handleOpenLeadModal()} />

        {/* 4-Step Rollout Process */}
        <Process />

        {/* Client Testimonials & Case Studies */}
        <Testimonials />

        {/* Frequently Asked Questions Accordion */}
        <FAQ onOpenLeadModal={() => handleOpenLeadModal()} />

        {/* Final Conversion CTA Banner */}
        <CTA onOpenLeadModal={() => handleOpenLeadModal()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lead Capture Modal (Bonus Feature) */}
      <LeadModal
        isOpen={isLeadModalOpen}
        onClose={handleCloseLeadModal}
        defaultDomain={selectedDomain}
      />
    </div>
  );
}
