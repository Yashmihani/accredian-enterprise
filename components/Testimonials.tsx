'use client';

import React from 'react';
import { Section } from './ui/Section';
import { TESTIMONIALS } from '../lib/data';

export const Testimonials: React.FC = () => {
  return (
    <Section
      id="testimonials"
      dark={false}
      className="bg-white border-b border-slate-200"
      badge="Enterprise Case Studies"
      title="What CTOs & L&D Leaders Say"
      subtitle="Discover how top organizations accelerate technology adoption, improve employee retention, and achieve measurable ROI."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="group relative p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:border-blue-500/50 hover:bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-900/5 flex flex-col justify-between"
          >
            <div>
              {/* Star Rating & Category */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {item.category}
                </span>
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                "{item.quote}"
              </p>
            </div>

            {/* Impact Metric & Author */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                {item.impactMetric}
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-md">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.author}</h4>
                  <p className="text-xs text-slate-500">{item.role}, <span className="text-slate-800 font-bold">{item.company}</span></p>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </Section>
  );
};
