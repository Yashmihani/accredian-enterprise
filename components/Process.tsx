'use client';

import React from 'react';
import { Section } from './ui/Section';
import { PROCESS_STEPS } from '../lib/data';

export const Process: React.FC = () => {
  return (
    <Section
      id="process"
      dark={false}
      className="bg-slate-50 border-b border-slate-200"
      badge="Seamless Rollout"
      title="Our 4-Step Upskilling Methodology"
      subtitle="From initial capability diagnostic to live capstone presentation, we handle end-to-end program delivery with zero operational friction."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
        {PROCESS_STEPS.map((item, idx) => (
          <div
            key={item.step}
            className="group relative p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Step Number Tag */}
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white font-black text-lg flex items-center justify-center mb-6 shadow-md shadow-blue-600/20 group-hover:scale-110 transition-transform">
                {item.step}
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors">
                {item.title}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Highlights List */}
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-2">
              {item.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-2 text-xs text-slate-700 font-semibold">
                  <svg className="w-3.5 h-3.5 text-blue-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </Section>
  );
};
