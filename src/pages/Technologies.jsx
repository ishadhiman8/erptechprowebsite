import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Lock,
  Zap,
} from 'lucide-react';
import SEO from '../components/SEO';
import TechIcon from '../components/TechIcon';
import {
  AuroraBackdrop,
  MagneticButton,
  Reveal,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from '../components/MotionPrimitives';
import { TECH_STACKS } from '../data/siteData';

const ARCH_PILLARS = [
  {
    icon: Zap,
    title: 'Edge-First Speed',
    desc: 'Sub-second TTFB via edge caching, React code-splitting, and optimized media pipelines.',
  },
  {
    icon: Lock,
    title: 'Zero-Trust Security',
    desc: 'Parameterized queries, encrypted secrets, OAuth2/SAML SSO, and automated vulnerability scanning.',
  },
  {
    icon: Layers,
    title: 'Composable & API-First',
    desc: 'Clean OpenAPI & GraphQL contracts allowing web, mobile, and ERP clients to evolve independently.',
  },
  {
    icon: Database,
    title: 'Observable & Resilient',
    desc: 'Structured telemetry, Sentry error tracking, and multi-region failover backups built in.',
  },
];

export default function Technologies({ onOpenQuote }) {
  const [selectedCat, setSelectedCat] = useState('all');

  const visibleItems =
    selectedCat === 'all'
      ? TECH_STACKS.flatMap((cat) => cat.items)
      : TECH_STACKS.find((cat) => cat.id === selectedCat)?.items || [];

  return (
    <>
      <SEO
        title="Technologies"
        description="Explore ERP Tech Pro's technology stack for Website Design, Software Development, Website SEO, and Application Development at www.gurudesi.com."
      />

      {/* Hero */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-emerald text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald-dark opacity-45 pointer-events-none" />
        <AuroraBackdrop dark />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark text-xs font-semibold uppercase tracking-widest mb-5 text-emerald-300">
              <Cpu className="w-3.5 h-3.5" />
              Technology Matrix
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] xl:whitespace-nowrap font-extrabold leading-[1.12]">
              Modern Stacks Engineered for{' '}
              <span className="text-emerald-400">Speed &amp; Longevity.</span>
            </h1>
            <p className="mt-5 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-emerald-100/80 leading-relaxed">
              We pair proven frameworks across Website Design, Software Development, Website SEO, and
              Application Development.
            </p>
          </div>

          {/* Interactive 4-Service Technology Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                selectedCat === 'all' ? 'text-[#142029]' : 'glass-dark text-emerald-100 hover:bg-white/15'
              }`}
            >
              {selectedCat === 'all' && (
                <motion.span
                  layoutId="tech-cat-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-emerald-400 shadow-md shadow-emerald-400/20"
                />
              )}
              <span className="relative z-10">All 4 Services</span>
            </button>
            {TECH_STACKS.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active ? 'text-[#142029]' : 'glass-dark text-emerald-100 hover:bg-white/15'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-cat-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-emerald-400 shadow-md shadow-emerald-400/20"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Column Centered Technology Cards (Green & White) */}
      <section className="py-12 lg:py-16 bg-[#F8FCF9] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald opacity-70 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5"
            >
              {visibleItems.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.4, delay: (idx % 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard className="group card-shine h-full rounded-2xl bg-white/95 border border-emerald-200/80 p-6 flex flex-col items-center justify-center text-center shadow-xs hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-600/10">
                    <div className="w-12 h-12 flex items-center justify-center mb-3.5 group-hover:scale-115 group-hover:-rotate-6 transition-transform duration-300">
                      <TechIcon name={tech.name} className="w-10 h-10" />
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#142029]">
                      {tech.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#557365]">{tech.role}</p>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Architecture Pillars */}
      <section className="py-12 lg:py-16 bg-white border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Architecture Standards"
            title="Built Into Every Stack"
            highlight="By Default"
            description="Regardless of framework, every ERP Tech Pro deliverable satisfies four non-negotiable engineering benchmarks."
          />

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARCH_PILLARS.map((p) => (
              <StaggerItem key={p.title}>
                <TiltCard className="group card-shine h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 shadow-sm hover:border-emerald-300 hover:shadow-lg">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4 group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300">
                    <p.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#142029]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#426053] leading-relaxed">{p.desc}</p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-12 text-center">
            <MagneticButton>
              <button
                onClick={() => onOpenQuote()}
                className="btn-shine inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                Get Stack Recommendation for Your Product
                <ArrowRight className="w-4 h-4" />
              </button>
            </MagneticButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
