'use client';

import React from 'react';
import { Section } from './ui/Section';
import { STATS_DATA } from '../lib/data';

export const Stats: React.FC = () => {
  return (
    <Section
      id="stats"
      dark={false}
      className="bg-white border-y border-slate-200"
      badge="Proven Business Impact"
      title="Quantifiable Results for Enterprise Talent Development"
      subtitle="Our outcome-based learning model drives measurable skills acquisition and business value across tech organizations."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {STATS_DATA.map((stat) => (
          <div
            key={stat.id}
            className="group relative p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:border-blue-500/50 hover:bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-600/10 flex flex-col justify-between"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent group-hover:via-blue-600 transition-all" />

            <div>
              {/* Trend Pill */}
              {stat.trend && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-bold mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {stat.trend}
                </div>
              )}

              {/* Big Metric Value */}
              <p className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-300">
                {stat.value}
              </p>

              {/* Stat Title */}
              <h3 className="mt-3 text-base sm:text-lg font-bold text-slate-900">
                {stat.label}
              </h3>
            </div>

            {/* Description */}
            <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-4">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};
