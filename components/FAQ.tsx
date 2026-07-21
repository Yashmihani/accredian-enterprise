'use client';

import React, { useState } from 'react';
import { Section } from './ui/Section';
import { FAQS } from '../lib/data';
import { Button } from './ui/Button';

interface FAQProps {
  onOpenLeadModal: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onOpenLeadModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const categories = ['All', 'General', 'Curriculum', 'ROI & Analytics', 'Security'];

  const filteredFaqs =
    selectedCategory === 'All'
      ? FAQS
      : FAQS.filter((faq) => faq.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <Section
      id="faq"
      dark={false}
      className="bg-slate-50 border-b border-slate-200"
      badge="Got Questions?"
      title="Frequently Asked Enterprise Questions"
      subtitle="Find detailed answers regarding customization, security, team sizing, and executive ROI reporting."
    >
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              selectedCategory === category
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Accordion Container */}
      <div className="max-w-3xl mx-auto space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-white border-blue-500/60 shadow-lg shadow-blue-600/5'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
              >
                <span className="text-base sm:text-lg font-bold text-slate-900">
                  {faq.question}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-fadeIn">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still Have Questions Box */}
      <div className="mt-12 text-center max-w-xl mx-auto p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <h4 className="text-base font-bold text-slate-900">Have a specific question about your tech stack?</h4>
        <p className="text-xs text-slate-600 mt-1 mb-4">
          Our Enterprise Solutions team can design a tailored roadmap for your team's specific requirements.
        </p>
        <Button variant="outline" size="sm" onClick={onOpenLeadModal}>
          Speak to an L&D Specialist
        </Button>
      </div>
    </Section>
  );
};
