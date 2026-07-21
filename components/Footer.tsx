'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md">
                A
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                Accredian
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  ENTERPRISE
                </span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Accredian Enterprise is the leading workforce transformation platform, empowering organizations with AI, Data Science, Product, and Leadership capabilities co-branded with premier academic institutions.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400 font-mono">
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300">
                🔒 SOC2 Type II Certified
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300">
                🛡️ SAML 2.0 / SSO
              </span>
            </div>
          </div>

          {/* Column 1: Learning Domains */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Capability Tracks
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#features" className="hover:text-white transition-colors">Generative AI & LLMs</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">Data Science & Analytics</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">AI Product Management</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">Executive Tech Leadership</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">Digital Transformation</a>
              </li>
            </ul>
          </div>

          {/* Column 2: Platform & Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Enterprise Platform
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#why-accredian" className="hover:text-white transition-colors">Skill Gap Audit Engine</a>
              </li>
              <li>
                <a href="#why-accredian" className="hover:text-white transition-colors">Executive ROI Dashboard</a>
              </li>
              <li>
                <a href="#why-accredian" className="hover:text-white transition-colors">Co-Branded Institute Certs</a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">4-Step Rollout Process</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Client Case Studies</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate & Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Company & Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">About Accredian</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Enterprise Careers</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Security & Compliance</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Accredian Inc. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter / X</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
            <a href="#" className="hover:text-white transition-colors">Contact Sales</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
