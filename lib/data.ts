export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
  trend?: string;
}

export interface FeatureDomain {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  skills: string[];
  gradient: string;
  popularFor: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  metric: string;
  metricLabel: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
  impactMetric: string;
  category: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Curriculum' | 'ROI & Analytics' | 'Security';
}

export interface LeadFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  teamSize?: string;
  interestDomain?: string;
}

// Navigation items
export const NAV_ITEMS: NavItem[] = [
  { label: 'Solutions', href: '#features' },
  { label: 'Why Accredian', href: '#why-accredian' },
  { label: 'Our Process', href: '#process' },
  { label: 'Case Studies', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

// Trust Logos
export const TRUSTED_COMPANIES = [
  { name: 'TechCorp', label: 'TechCorp Global' },
  { name: 'InnovateX', label: 'InnovateX Labs' },
  { name: 'DataScale', label: 'DataScale Systems' },
  { name: 'FinVertex', label: 'FinVertex Financial' },
  { name: 'CloudMatrix', label: 'CloudMatrix Enterprise' },
  { name: 'AIPulsar', label: 'AIPulsar Intelligence' },
];

// Key Enterprise Stats
export const STATS_DATA: StatItem[] = [
  {
    id: 'upskilled',
    value: '50,000+',
    label: 'Enterprise Talent Upskilled',
    description: 'Engineers, Product Managers, and Leaders trained across Fortune 500 & high-growth firms.',
    trend: '+40% YoY Growth',
  },
  {
    id: 'completion',
    value: '95.4%',
    label: 'Program Completion Rate',
    description: 'Industry-leading retention powered by live mentorship & real-world capstones.',
    trend: 'vs. 15% Industry Avg',
  },
  {
    id: 'roi',
    value: '3.8x',
    label: 'Measurable Business ROI',
    description: 'Calculated average return on learning investment within 6 months of rollout.',
    trend: 'Verified by Enterprise Dashboards',
  },
  {
    id: 'clients',
    value: '200+',
    label: 'Global Enterprise Partners',
    description: 'Trusted by L&D, HR, and CTO organizations worldwide for strategic workforce transformation.',
    trend: '98% Client Renewal',
  },
];

// Strategic Learning Domains / Features
export const FEATURE_DOMAINS: FeatureDomain[] = [
  {
    id: 'gen-ai',
    title: 'Generative AI & Machine Learning',
    tagline: 'Empower teams to build production-grade LLM applications & AI workflows.',
    description:
      'Deep dive into Prompt Engineering, RAG architectures, Fine-tuning, PyTorch, and Enterprise AI Ethics to drive internal automation.',
    iconName: 'Cpu',
    skills: ['LLM Orchestration', 'LangChain & LlamaIndex', 'RAG Pipelines', 'Vector Databases', 'AI Risk & Compliance'],
    gradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    popularFor: 'Software Engineering & AI R&D Teams',
  },
  {
    id: 'data-science',
    title: 'Advanced Data Science & Business Analytics',
    tagline: 'Transform raw data into high-velocity strategic insights.',
    description:
      'Master SQL, Python, Predictive Modeling, PowerBI, and Data Governance tailored to enterprise data lakes and cloud warehouses.',
    iconName: 'BarChart3',
    skills: ['Predictive Analytics', 'Big Data Architecture', 'Executive Dashboards', 'Statistical Modeling', 'Snowflake & Databricks'],
    gradient: 'from-cyan-600 via-teal-600 to-emerald-500',
    popularFor: 'Analytics, Strategy & Operations Units',
  },
  {
    id: 'product-innovation',
    title: 'AI-First Product Management',
    tagline: 'Modernize product discovery, metrics, and roadmap execution.',
    description:
      'Train product managers to leverage Gen-AI for discovery, telemetry, user research, agile execution, and market expansion.',
    iconName: 'Rocket',
    skills: ['Product Discovery', 'AI Product Roadmaps', 'Growth Telemetry', 'User Centric UX', 'Agile Leadership'],
    gradient: 'from-indigo-600 via-purple-600 to-pink-500',
    popularFor: 'Product Managers & Business Unit Leaders',
  },
  {
    id: 'tech-leadership',
    title: 'Executive Tech Leadership & Digital Transformation',
    tagline: 'Bridge business vision with modern technological execution.',
    description:
      'Equip engineering directors and VP-level leaders with strategic tech architecture, cloud strategy, and high-performance talent management.',
    iconName: 'ShieldCheck',
    skills: ['Engineering Management', 'Cloud Cost Optimization', 'Cyber Resilience', 'Change Management', 'Strategic Tech Hiring'],
    gradient: 'from-slate-800 via-indigo-900 to-blue-900',
    popularFor: 'Directors, VPs & CXOs',
  },
];

// Why Accredian Advantages
export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'institutions',
    title: 'Co-Branded Certifications with Premier Institutes',
    description:
      'Partnered with top academic hubs (IITs, IIMs) to issue industry-backed credentials that retain and attract top talent.',
    icon: 'GraduationCap',
    metric: '100%',
    metricLabel: 'Recognized Credentials',
  },
  {
    id: 'skill-audit',
    title: 'Precision Skill-Gap Diagnostics',
    description:
      'Pre-program diagnostic assessments map organizational capabilities to identify targeted intervention areas for max efficiency.',
    icon: 'Target',
    metric: '4x',
    metricLabel: 'Faster Onboarding',
  },
  {
    id: 'real-projects',
    title: 'Hands-On Enterprise Sandbox & Capstones',
    description:
      'Learners build directly inside simulated enterprise environments using proprietary datasets and real business challenges.',
    icon: 'Code2',
    metric: '100+',
    metricLabel: 'Live Case Studies',
  },
  {
    id: 'dashboard',
    title: 'Real-Time Executive ROI Analytics Dashboard',
    description:
      'HR & L&D sponsors track attendance, assignment benchmarks, skill progression metrics, and engagement in real-time.',
    icon: 'LineChart',
    metric: '24/7',
    metricLabel: 'Live ROI Telemetry',
  },
];

// 4-Step Process
export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Skill Gap Audit & Needs Analysis',
    description: 'We evaluate your workforce capabilities against target business goals through custom diagnostic tests.',
    highlights: ['Skill Inventory Mapping', 'Role Benchmark Matrix', 'Customized Capability Blueprint'],
  },
  {
    step: '02',
    title: 'Customized Curriculum Architecture',
    description: 'Our academic council tailors learning modules specifically around your tech stack, tools, and domain requirements.',
    highlights: ['Proprietary Dataset Integration', 'Flexible Cohort Schedules', 'Industry Expert Instructors'],
  },
  {
    step: '03',
    title: 'Cohort Execution & Live Mentorship',
    description: 'Live interactive masterclasses, hands-on labs, 1-on-1 mentor check-ins, and continuous progress milestones.',
    highlights: ['Weekend / Evening Options', 'Hands-On Cloud Labs', 'Dedicated Success Managers'],
  },
  {
    step: '04',
    title: 'Capstone Assessment & ROI Reporting',
    description: 'Employees present practical solutions for internal problems. Leadership receives full competency metrics.',
    highlights: ['Executive ROI Presentation', 'Institutional Certification', 'Post-Training Support'],
  },
];

// Testimonials & Case Studies
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'Accredian transformed our engineering team of 300+ developers into Gen-AI proficient builders within 8 weeks. The hands-on project model delivered immediate value to our product roadmap.',
    author: 'Rajesh Subramanian',
    role: 'Chief Technology Officer',
    company: 'FinEdge Technologies',
    impactMetric: '300+ Engineers Trained in Gen-AI',
    category: 'Engineering Upskilling',
  },
  {
    id: '2',
    quote:
      'The executive ROI dashboard was a game changer for our L&D governance. We could track learner velocity and skill acquisition metrics week by week with total clarity.',
    author: 'Ananya Sharma',
    role: 'Global Head of L&D',
    company: 'CloudMatrix Global',
    impactMetric: '96% Completion Rate Across 4 Cohorts',
    category: 'Enterprise ROI',
  },
  {
    id: '3',
    quote:
      'Partnering with Accredian allowed us to upskill our Product Managers into AI-first strategists. The co-branded certification added immense morale and pride across teams.',
    author: 'David Vance',
    role: 'VP of Product Management',
    company: 'Nexus SaaS Solutions',
    impactMetric: '4.2x Faster Product Delivery',
    category: 'Product Innovation',
  },
];

// Frequently Asked Questions
export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How are Accredian Enterprise programs customized for our company?',
    answer:
      'Before launching any cohort, our team conducts a thorough Skill Audit to assess your team’s baseline capabilities. We then customize case studies, project sandbox environments, and curriculum topics to match your exact technology stack and business goals.',
    category: 'Curriculum',
  },
  {
    id: 'faq-2',
    question: 'What size teams can Accredian accommodate?',
    answer:
      'We support both targeted cohort groups (15-30 high-potential leaders/engineers) as well as enterprise-wide upskilling initiatives for 1,000+ employees delivered through synchronized multi-cohort schedules.',
    category: 'General',
  },
  {
    id: 'faq-3',
    question: 'How do leadership teams track employee progress and ROI?',
    answer:
      'Enterprise sponsors receive access to an Executive ROI Dashboard providing live telemetry on attendance, assignment submission scores, capstone benchmarks, and skill progression analytics.',
    category: 'ROI & Analytics',
  },
  {
    id: 'faq-4',
    question: 'Are the certifications co-branded with academic partners?',
    answer:
      'Yes! Depending on the chosen track, successfully graduating employees receive co-branded certificates issued in collaboration with top premier institutions (e.g. IITs/IIMs), boosting employee retention and satisfaction.',
    category: 'General',
  },
  {
    id: 'faq-5',
    question: 'Does Accredian offer Single Sign-On (SSO) and Enterprise Security compliance?',
    answer:
      'Absolue. Our learning management portal supports SAML 2.0 / OAuth SSO integrations, role-based access control, SOC2 compliance standards, and custom domain access for enterprise clients.',
    category: 'Security',
  },
  {
    id: 'faq-6',
    question: 'What is the typical duration of an enterprise upskilling cohort?',
    answer:
      'Cohort durations range from intensive 4-week accelerators to comprehensive 16-week executive programs, with flexible schedules designed to fit without disrupting daily business operations.',
    category: 'Curriculum',
  },
];
