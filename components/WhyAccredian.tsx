'use client';

import React from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { ADVANTAGES } from '../lib/data';

interface WhyAccredianProps {
  onOpenLeadModal: () => void;
}

export const WhyAccredian: React.FC<WhyAccredianProps> = ({ onOpenLeadModal }) => {
  return (
    <Section
      id="why-accredian"
      dark={false}
      className="bg-white border-b border-slate-200"
      badge="The Accredian Advantage"
      title="Why Leading Enterprises Partner with Accredian"
      subtitle="Unlike passive self-paced video libraries, Accredian delivers high-engagement, cohort-based capability transformation tailored to your business."
    >
      {/* 4 Advantage Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {ADVANTAGES.map((item, idx) => (
          <div
            key={item.id}
            className="group relative p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:border-blue-500/50 hover:bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5"
          >
            {/* Number Pill */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-bold font-mono px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                ADVANTAGE 0{idx + 1}
              </span>
              <div className="text-right">
                <span className="text-2xl font-black text-blue-700">
                  {item.metric}
                </span>
                <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  {item.metricLabel}
                </span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
              {item.title}
            </h3>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* ROI & Dashboard Highlight Callout Card */}
      <div className="mt-16 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-800 p-8 md:p-12 relative overflow-hidden text-white shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-400/30">
              Executive Telemetry & ROI Dashboard
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Full Visibility Into Learner Progress, Skill Metrics & ROI
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Eliminate guesswork. Our live enterprise dashboard equips HR and business leaders with real-time analytics on employee engagement, capstone scores, skill acquisition, and operational business impact.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <Button
              variant="accent"
              size="lg"
              onClick={onOpenLeadModal}
              rightIcon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              }
            >
              Request Live Dashboard Demo
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};
