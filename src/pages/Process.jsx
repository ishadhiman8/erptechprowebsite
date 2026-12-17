import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  GitBranch,
  MessageSquareCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  AuroraBackdrop,
  MagneticButton,
  Reveal,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from '../components/MotionPrimitives';
import { PROCESS_STEPS } from '../data/siteData';

const SERVICE_WORKFLOWS = [
  {
    id: 'all',
    label: 'Complete Blueprint',
    steps: PROCESS_STEPS,
  },
  {
    id: 'website-design',
    label: 'Website Design',
    steps: [
      {
        step: '01',
        title: 'Brand & Content Discovery',
        duration: 'Day 1–2',
        summary:
          'We gather your brand identity, service structure, target audience, and goals to map every page of your website.',
        deliverables: ['Sitemap & Page Plan', 'Brand Color & Typography', 'Content Checklist'],
      },
      {
        step: '02',
        title: 'Responsive UI/UX Layout',
        duration: 'Day 3–4',
        summary:
          'Our designers craft clean, modern, mobile-first layouts focused on clear messaging and high enquiry conversions.',
        deliverables: ['Mobile & Desktop Layout', 'Conversion CTA Flow', 'Visual Review'],
      },
      {
        step: '03',
        title: 'Frontend Build & Speed Tuning',
        duration: 'Day 5–7',
        summary:
          'We build fast-loading, semantic pages using React and Tailwind CSS with enquiry forms and WhatsApp links.',
        deliverables: ['Responsive Codebase', 'Enquiry & Contact Forms', 'Fast Asset Loading'],
      },
      {
        step: '04',
        title: 'QA Testing & Live Launch',
        duration: 'Day 8–10',
        summary:
          'Every page is tested across mobile, tablet, and desktop browsers, followed by SSL setup, domain launch, and training.',
        deliverables: ['Cross-Device QA', 'SSL & Domain Cutover', 'Post-Launch Support'],
      },
    ],
  },
  {
    id: 'software-development',
    label: 'Software Development',
    steps: [
      {
        step: '01',
        title: 'Workflow & Requirement Mapping',
        duration: 'Week 1',
        summary:
          'We study your daily operations, user roles, records, and reporting needs to design a clear software specification.',
        deliverables: ['Workflow Blueprint', 'User Role Matrix', 'Milestone Schedule'],
      },
      {
        step: '02',
        title: 'Database & API Architecture',
        duration: 'Week 2',
        summary:
          'Our senior engineers design structured MySQL/PostgreSQL schemas and secure REST APIs engineered for daily reliability.',
        deliverables: ['Database Schema', 'API Architecture', 'Security & Backup Plan'],
      },
      {
        step: '03',
        title: 'Module Build & Dashboards',
        duration: 'Weeks 3–8',
        summary:
          'We develop clean admin dashboards, automated workflows, billing/record modules, and exportable reports in weekly demos.',
        deliverables: ['Core Software Modules', 'Admin & Staff Portals', 'Automated Reports'],
      },
      {
        step: '04',
        title: 'Testing, Training & Support',
        duration: 'Launch & Ongoing',
        summary:
          'Full system QA, secure cloud deployment, hands-on staff training, and ongoing updates and technical support.',
        deliverables: ['End-to-End QA Audit', 'Hands-On Staff Training', 'Ongoing SLA Support'],
      },
    ],
  },
  {
    id: 'website-seo',
    label: 'Website SEO',
    steps: [
      {
        step: '01',
        title: 'Technical Audit & Keywords',
        duration: 'Week 1',
        summary:
          'We audit crawlability, page speed, headings, and competitor rankings to target high-intent search keywords.',
        deliverables: ['Full Site SEO Audit', 'Regional Keyword Map', 'Competitor Benchmark'],
      },
      {
        step: '02',
        title: 'On-Page & Schema Optimization',
        duration: 'Week 2',
        summary:
          'We optimize meta titles, semantic headings, internal linking, Core Web Vitals, and structured JSON-LD schema.',
        deliverables: ['Meta & Heading Fixes', 'JSON-LD Schema', 'Core Web Vitals Boost'],
      },
      {
        step: '03',
        title: 'Local SEO & Content Growth',
        duration: 'Weeks 3–4',
        summary:
          'We optimize your Google Business Profile and publish structured service and blog pages to capture local buyers.',
        deliverables: ['Google Business Setup', 'Service Landing Pages', 'SEO Content Articles'],
      },
      {
        step: '04',
        title: 'Tracking & Monthly Scaling',
        duration: 'Monthly',
        summary:
          'Continuous Search Console and analytics monitoring to refine rankings and multiply organic customer enquiries.',
        deliverables: ['Ranking Telemetry', 'Traffic & Lead Reports', 'Ongoing SEO Tuning'],
      },
    ],
  },
  {
    id: 'application-development',
    label: 'Application Development',
    steps: [
      {
        step: '01',
        title: 'App Flow & Screen Prototyping',
        duration: 'Weeks 1–2',
        summary:
          'We map every user journey across web, Android, and iOS screens to ensure fast, intuitive navigation.',
        deliverables: ['User Journey Map', 'Interactive Screen Flow', 'UI Component Kit'],
      },
      {
        step: '02',
        title: 'Cloud Backend & Auth Setup',
        duration: 'Weeks 3–4',
        summary:
          'We engineer secure authentication, cloud APIs, real-time data sync, and push notification services.',
        deliverables: ['Cloud REST APIs', 'Secure User Auth', 'Push Notification Setup'],
      },
      {
        step: '03',
        title: 'Web, Android & iOS Build',
        duration: 'Weeks 5–8',
        summary:
          'Using React.js, React Native, and Flutter, we build responsive web portals and smooth 60fps mobile apps.',
        deliverables: ['Cross-Platform App Build', 'Offline & Live Sync', 'Weekly Test Builds'],
      },
      {
        step: '04',
        title: 'Store Release & Maintenance',
        duration: 'Launch & Ongoing',
        summary:
          'Device testing, Google Play & Apple App Store publishing support, and continuous feature upgrades.',
        deliverables: ['Device QA Testing', 'Play & App Store Launch', 'Version Maintenance'],
      },
    ],
  },
];

const RITUALS = [
  {
    icon: CalendarCheck,
    title: 'Weekly Live Staging Demos',
    desc: 'Every sprint ends with a live preview link so you can inspect your website, software, or app progress firsthand.',
  },
  {
    icon: GitBranch,
    title: 'Clean Git & Version Control',
    desc: 'Every update is tracked cleanly via Git and GitHub with structured testing before going live.',
  },
  {
    icon: MessageSquareCode,
    title: 'Direct Team Communication',
    desc: 'Stay connected directly via phone, WhatsApp, and email with our Roorkee & Saharanpur delivery teams.',
  },
  {
    icon: ShieldCheck,
    title: 'Speed, Security & Training',
    desc: 'Every project undergoes mobile QA, SEO readiness checks, and complete staff training at handover.',
  },
];

export default function Process({ onOpenQuote }) {
  const [selectedService, setSelectedService] = useState('all');

  const activeWorkflow =
    SERVICE_WORKFLOWS.find((w) => w.id === selectedService) || SERVICE_WORKFLOWS[0];

  return (
    <>
      <SEO
        title="Our Process"
        description="Discover ERP Tech Pro's delivery workflow for Website Design, Software Development, Website SEO, and Application Development at www.gurudesi.com."
      />

      {/* Hero */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              Service Delivery Process
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Predictable Execution From{' '}
              <span className="text-gradient-emerald">Discovery to Scale.</span>
            </h1>
            <p className="mt-4 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-[#426053] leading-relaxed">
              Explore our step-by-step workflow for Website Design, Software Development, Website
              SEO, and Application Development.
            </p>
          </div>

          {/* Interactive 4-Service Workflow Filter Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SERVICE_WORKFLOWS.map((wf) => {
              const active = selectedService === wf.id;
              return (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => setSelectedService(wf.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#294639] border border-emerald-200/80 hover:border-emerald-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="process-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-emerald-600 shadow-md shadow-emerald-600/20"
                    />
                  )}
                  <span className="relative z-10">{wf.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Blueprint Steps */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkflow.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="relative space-y-6 before:hidden sm:before:block before:absolute before:left-[3.25rem] before:top-10 before:bottom-10 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-emerald-300 before:to-emerald-500/20"
            >
              {activeWorkflow.steps.map((phase, idx) => (
                <motion.div
                  key={`${activeWorkflow.id}-${phase.step}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard
                    tiltStrength={3}
                    className="group card-shine rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-8 hover:border-emerald-300 hover:shadow-lg"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-emerald-100">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white font-display font-extrabold text-xl flex items-center justify-center shrink-0 group-hover:-rotate-6 group-hover:scale-105 transition-transform duration-300">
                          {phase.step}
                        </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          {activeWorkflow.id === 'all' ? 'Phase' : activeWorkflow.label} {phase.step}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#142029]">
                          {phase.title}
                        </h2>
                      </div>
                    </div>
                    <span className="self-start md:self-auto px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {phase.duration}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#426053] leading-relaxed">
                    {phase.summary}
                  </p>

                  <div className="mt-5 grid sm:grid-cols-3 gap-3">
                    {phase.deliverables.map((item) => (
                      <div
                        key={item}
                        className="rounded-xl bg-white border border-emerald-100 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#1b3a2d]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Delivery Standards */}
      <section className="py-10 lg:py-14 bg-[#F6FBF8] border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Quality & Communication"
            title="Standards Across Every"
            highlight="Service"
            description="Consistent communication, clean code, and thorough testing across Website Design, Software, SEO, and Apps."
          />

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RITUALS.map((r) => (
              <StaggerItem key={r.title}>
                <TiltCard className="group card-shine h-full rounded-3xl bg-white border border-emerald-100 p-6 shadow-sm hover:border-emerald-300 hover:shadow-lg">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white group-hover:-rotate-6 group-hover:scale-110 transition-all duration-300">
                    <r.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#142029]">{r.title}</h3>
                  <p className="mt-2 text-sm text-[#426053] leading-relaxed">{r.desc}</p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-14 text-center">
            <MagneticButton>
              <button
                type="button"
                onClick={() =>
                  onOpenQuote(
                    activeWorkflow.id === 'all' ? 'Website Design' : activeWorkflow.label
                  )
                }
                className="btn-shine inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                Start Your {activeWorkflow.id === 'all' ? 'Project' : activeWorkflow.label} Journey
                <ArrowRight className="w-4 h-4" />
              </button>
            </MagneticButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
