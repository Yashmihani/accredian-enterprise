import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Accredian Enterprise | AI, Data & Product Workforce Upskilling',
  description:
    'Transform your workforce with AI-driven enterprise upskilling programs. Partnered with IITs & IIMs to deliver high-impact training in Gen-AI, Data Science, Product, and Leadership.',
  keywords: [
    'Accredian Enterprise',
    'Workforce Upskilling',
    'Corporate AI Training',
    'Gen-AI Upskilling',
    'Data Science Corporate Training',
    'Product Management Enterprise',
    'Executive Leadership',
    'L&D Programs',
  ],
  authors: [{ name: 'Accredian Enterprise' }],
  openGraph: {
    title: 'Accredian Enterprise | Workforce Upskilling Platform',
    description:
      'Empower your tech & business teams with co-branded certifications, real-time ROI tracking, and custom enterprise learning paths.',
    url: 'https://enterprise.accredian.com',
    siteName: 'Accredian Enterprise',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Accredian Enterprise | AI & Data Workforce Upskilling',
    description:
      'Transform your enterprise talent with AI-driven learning tracks, IIT/IIM certifications, and measurable ROI analytics.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-blue-600 selection:text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
