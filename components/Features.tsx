'use client';

import React, { useState } from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { FEATURE_DOMAINS } from '../lib/data';

interface FeaturesProps {
  onOpenLeadModal: (domain?: string) => void;
}

export const Features: React.FC<FeaturesProps> = ({ onOpenLeadModal }) => {
  const [activeTab, setActiveTab] = useState(FEATURE_DOMAINS[0].id);

  const currentDomain =
    FEATURE_DOMAINS.find((d) => d.id === activeTab) || FEATURE_DOMAINS[0];

  return (
    <Section
      id="features"
      dark={false}
      className="bg-slate-50 border-b border-slate-200"
      badge="Specialized Capability Tracks"
      title="Industry-Tailored Upskilling Programs"
      subtitle="Modular, enterprise-grade learning paths designed to solve real business challenges and elevate workforce expertise."
    >
      {/* Domain Navigation Tabs */}
      <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
        {FEATURE_DOMAINS.map((domain) => {
          const isActive = domain.id === activeTab;
          return (
            <button
              key={domain.id}
              onClick={() => setActiveTab(domain.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2.5 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-[1.02]'
                  : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
              }`}
            >
              <span>{domain.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Domain Showcase Card */}
      <div className="relative rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xl overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Details */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-blue-700 text-xs font-bold mb-4">
              <span>Target Role:</span>
              <span className="text-slate-900">{currentDomain.popularFor}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {currentDomain.title}
            </h3>

            <p className="mt-2 text-sm sm:text-base font-bold text-blue-600">
              {currentDomain.tagline}
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {currentDomain.description}
            </p>

            {/* Skills Badges */}
            <div className="mt-6 pt-6 border-t border-slate-100">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Key Competencies & Technologies Mastered:
              </span>
              <div className="flex flex-wrap gap-2">
                {currentDomain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold hover:border-blue-500 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenLeadModal(currentDomain.title)}
                rightIcon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                }
              >
                Request Domain Syllabus
              </Button>

              <Button
                variant="ghost"
                size="md"
                onClick={() => onOpenLeadModal(currentDomain.title)}
                className="text-slate-700 hover:text-blue-700"
              >
                View Sample Projects & Capstones →
              </Button>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-md">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                <span className="text-xs font-bold text-slate-900">Cohort Highlights</span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-300">
                  Enrolling Q3/Q4
                </span>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
                    01
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Live Industry Masterclasses</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">Taught by AI architects and VP-level practitioners.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-sm shrink-0">
                    02
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Proprietary Enterprise Labs</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">Practice on secure cloud sandboxes with company datasets.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm shrink-0">
                    03
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Institutional Credentials</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5">Co-branded certificates backed by premier academic hubs.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </Section>
  );
};
