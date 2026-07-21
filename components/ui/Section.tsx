import React from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  className = '',
  containerClassName = '',
  badge,
  title,
  subtitle,
  centered = true,
  dark = false,
  children,
}) => {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 relative overflow-hidden ${
        dark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
      } ${className}`}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${containerClassName}`}>
        {(badge || title || subtitle) && (
          <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
            {badge && (
              <span
                className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-4 ${
                  dark
                    ? 'bg-blue-900/60 text-blue-300 border border-blue-700/60'
                    : 'bg-blue-50 text-blue-700 border border-blue-200/80 shadow-sm'
                }`}
              >
                {badge}
              </span>
            )}

            {title && (
              <h2
                className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                  dark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {title}
              </h2>
            )}

            {subtitle && (
              <p
                className={`mt-4 text-base sm:text-lg leading-relaxed ${
                  dark ? 'text-slate-300' : 'text-slate-600 font-normal'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
};
