# Accredian Enterprise - Landing Page & Lead Capture Platform

A modern, highly responsive, scalable, and beautifully engineered partial clone of the **Accredian Enterprise** landing page built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS**, and **TypeScript**.

Reference Website: [https://enterprise.accredian.com/](https://enterprise.accredian.com/)

---

## 🎯 Assignment Checklist & Feature Matrix

| Assignment Requirement | Status | Implementation Details |
| :--- | :---: | :--- |
| **Landing Page (All Sections)** | ✅ Completed | Built Hero, Stats, Features, Why Accredian, Process, Testimonials, FAQ, CTA & Footer |
| **Navigation & Footer** | ✅ Completed | Sticky Navbar with mobile drawer & multi-column enterprise footer |
| **Next.js 15 App Router** | ✅ Completed | App router architecture (`app/layout.tsx`, `app/page.tsx`, `app/api/lead/route.ts`) |
| **Functional Components + Hooks** | ✅ Completed | Fully typed functional components with `useState`, `useEffect` hooks |
| **Tailwind CSS Styling** | ✅ Completed | Utility classes, responsive breakpoints & custom CSS variables |
| **API Integration** | ✅ Completed | `POST /api/lead` route for processing form submissions |
| **Vercel Ready** | ✅ Completed | Zero build warnings, standard Next.js 15 build configuration |
| **⭐ Bonus: Lead Capture Form** | ✅ Completed | Interactive modal with Name, Email, Company, Phone & Domain selection |
| **⭐ Bonus: API Data Storage** | ✅ Completed | Server-side validation and in-memory lead data persistence |

---

## 🧠 Approach Taken

1. **Modular Architecture & Component Separation**:
   - Instead of monolithic code, every section was engineered as an isolated, reusable React component inside `components/`.
   - Utility components (`Button.tsx`, `Section.tsx`) standardize spacing, typography, variants, loading states, and containers.

2. **Data-Driven & Scalable Design**:
   - Centralized all content arrays and TypeScript interfaces inside `lib/data.ts`.
   - Enables instant content updates, multi-language expansion, or dynamic CMS integration without altering component JSX.

3. **User Experience & Accessibility**:
   - Responsive breakpoints covering Mobile (`375px`), Tablet (`768px`), Laptop (`1024px`), and Desktop (`1440px`).
   - Smooth anchor scrolling (`#features`, `#why-accredian`, `#process`, `#testimonials`, `#faq`).
   - Keyboard accessible modals (Escape key listener) and focus states.

---

## 🤖 AI Usage Explanation

As requested in the assignment guidelines, AI tools (**Antigravity**) were actively utilized during development to accelerate production quality.

### 1. Where AI Helped:
- **Scaffolding & Architecture**: Initial project directory structuring and component hierarchy setup following Next.js 15 App Router best practices.
- **Copywriting & Domain Alignment**: Crafting accurate enterprise upskilling content (Gen-AI LLM orchestration, RAG pipelines, precision skill gap diagnostics, and executive ROI dashboards).
- **TypeScript Interface Definitions**: Auto-generating robust TypeScript interfaces for `NavItem`, `FeatureDomain`, `StatItem`, `Testimonial`, `FAQItem`, and `LeadFormData`.

### 2. What Was Modified & Improved Manually:
- **Design System Polish**: Configured custom Light Executive color tokens (`#0F172A` Slate, `#2563EB` Royal Blue, `#F8FAFC` Soft Slate) with custom radial grid utilities in `app/globals.css`.
- **API & Form Integration**: Built custom validation logic in `app/api/lead/route.ts` checking required fields (`name`, `email`, `company`, `phone`) and format checking.
- **Mobile Menu & Drawer Physics**: Engineered state transitions and z-index backdrop blur handling in `components/Navbar.tsx` and `components/LeadModal.tsx`.

---

## 🛠️ Tech Requirements & Stack

- **Framework**: Next.js 15.1.0 (App Router)
- **Library**: React 19.0.0
- **Language**: TypeScript 5.3.3
- **Styling**: Tailwind CSS v3.4.1 & PostCSS
- **Font**: Inter (via `next/font/google`)
- **API Handler**: Next.js Route Handlers (`app/api/lead/route.ts`)

---

## 📁 Project Folder Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── lead/
│   │       └── route.ts         # POST API handler for Lead Form submission
│   ├── globals.css              # Custom Tailwind directives & grid pattern utilities
│   ├── layout.tsx               # Root layout, Google Inter font, and SEO metadata
│   └── page.tsx                 # Main landing page assembling modular sections
├── components/
│   ├── Navbar.tsx               # Sticky header navigation with mobile drawer
│   ├── Hero.tsx                 # Hero section with headline, CTAs, trust logos & UI mockup
│   ├── Stats.tsx                # Enterprise impact statistics & metrics counter cards
│   ├── Features.tsx             # Capability domain tabs (Gen-AI, Data, Product, Leadership)
│   ├── WhyAccredian.tsx         # Strategic advantage cards & executive ROI dashboard showcase
│   ├── Process.tsx              # 4-step upskilling implementation methodology
│   ├── Testimonials.tsx         # Executive case studies & client quotes
│   ├── FAQ.tsx                  # Interactive accordion for categorized enterprise FAQs
│   ├── LeadModal.tsx            # Lead Capture Modal with form validation and success view
│   ├── CTA.tsx                  # High-converting conversion banner
│   ├── Footer.tsx               # Multi-column footer with platform navigation & legal info
│   └── ui/
│       ├── Button.tsx           # Reusable button with 5 variants, 3 sizes & loading state
│       └── Section.tsx          # Reusable Section wrapper with standard container & headers
├── lib/
│   └── data.ts                  # Typed data models, constants, navigation, FAQs & feature arrays
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
└── README.md                    # Project documentation
```

---

## ⚙️ Setup & Local Running Instructions

### 1. Clone Repository & Install Dependencies
```bash
git clone <your-github-repo-url>
cd accredian-enterprise
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

### 3. Verify Production Build
```bash
npm run build
npm run start
```

---

## 💡 Improvements To Make With More Time

1. **Database Integration**: Connect `app/api/lead/route.ts` to Prisma with PostgreSQL or MongoDB Atlas for persistent database storage.
2. **Salesforce / HubSpot CRM Integration**: Automatically dispatch newly captured leads into corporate CRM pipelines.
3. **Interactive ROI Calculator Widget**: Build an interactive sliders widget allowing HR heads to input team size and calculate estimated hours saved & ROI multiplier.
4. **Unit & E2E Testing**: Add Playwright / Cypress integration tests for form submission and navigation links.

---

## 🌐 Deployment

This project is Vercel-ready:
1. Push codebase to GitHub.
2. Import project on [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js 15. Click **Deploy**.
