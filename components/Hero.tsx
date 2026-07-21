'use client';

import React from 'react';
import { Button } from './ui/Button';
import { TRUSTED_COMPANIES } from '../lib/data';

interface HeroProps {
  onOpenLeadModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenLeadModal }) => {
  return (
    <section className="relative pt-32 sm:pt-40 pb-20 md:pb-28 overflow-hidden bg-slate-50 text-slate-900">
      {/* Light Background Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[400px] bg-blue-200/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-100/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-indigo-100/40 rounded-full blur-[90px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern-light opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-800 text-xs sm:text-sm font-bold mb-6 shadow-sm animate-pulse-glow">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
              <span>Next-Gen Enterprise Upskilling Platform</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-900">
              Transform Your Workforce with{' '}
              <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                AI & Tech Mastery
              </span>
            </h1>

            {/* Subheading */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Empower engineering, product, and leadership teams with targeted capability programs co-developed with top academic institutes. Deliver measurable ROI through real-world capstones.
            </p>

            {/* Key Value Highlights */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-700 font-semibold">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Co-branded Premier Institute Certification
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                95.4% Completion Rate
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={onOpenLeadModal}
                className="w-full sm:w-auto shadow-xl shadow-blue-600/20"
                rightIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                }
              >
                Schedule Enterprise Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={onOpenLeadModal}
                className="w-full sm:w-auto border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
              >
                Download Prospectus
              </Button>
            </div>
          </div>

          {/* Right Column: Dynamic Interactive UI Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card Soft Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-400 to-cyan-300 opacity-40 blur-xl animate-float" />

              {/* Light Executive Mock Dashboard Window */}
              <div className="relative rounded-2xl bg-white border border-slate-200/90 p-6 shadow-2xl shadow-blue-900/10 backdrop-blur-xl">
                {/* Window Header Dots */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
                    dashboard.accredian.enterprise
                  </span>
                </div>

                {/* Dashboard Metric Widget 1 */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Gen-AI Mastery Progress</span>
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      +38% vs Q1
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden mb-2">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full w-[84%]" />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>280 Engineers Enrolled</span>
                    <span className="font-bold text-slate-900">84% Capstone Score</span>
                  </div>
                </div>

                {/* Dashboard Metric Widget 2 */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[11px] text-slate-500 font-medium">ROI Velocity</span>
                    <p className="text-2xl font-black text-slate-900 mt-1">3.8x</p>
                    <span className="text-[10px] text-blue-700 font-bold">Verified by HR</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[11px] text-slate-500 font-medium">Skill Gaps Closed</span>
                    <p className="text-2xl font-black text-blue-700 mt-1">92.6%</p>
                    <span className="text-[10px] text-emerald-700 font-bold">9 Enterprise Tracks</span>
                  </div>
                </div>

                {/* Floating Live Badge */}
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                      LIVE
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Active Enterprise Cohort</p>
                      <p className="text-[10px] text-slate-500">LLM RAG & Fine-Tuning Labs</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 px-2 py-0.5 rounded bg-emerald-100 border border-emerald-300">
                    In Session
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Client Logos Ticker */}
        <div className="mt-20 pt-10 border-t border-slate-200">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
            Trusted by L&D and Engineering Leaders at Global Enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {TRUSTED_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="flex items-center gap-2 text-slate-700 font-extrabold text-base sm:text-lg hover:text-blue-700 transition-colors cursor-pointer"
              >
                <div className="w-3 h-3 rounded-sm bg-blue-600" />
                {company.label}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
