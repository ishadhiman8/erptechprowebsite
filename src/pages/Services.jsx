import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Users,
  Briefcase,
  Repeat,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  AuroraBackdrop,
  Reveal,
  SectionHeader,
  ServiceIcon,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from '../components/MotionPrimitives';
import { SERVICES } from '../data/siteData';

const ENGAGEMENT_MODELS = [
  {
    icon: Briefcase,
    title: 'Fixed-Scope Milestone Delivery',
    ideal: 'Ideal for Website Design & defined Software builds',
    desc: 'Clear upfront scope, locked deliverables, and weekly sprint demos with predictable milestones.',
  },
  {
    icon: Users,
    title: 'Dedicated Engineering Pod',
    ideal: 'Ideal for Software Development & Application Development',
    desc: 'Collaborate directly with our in-house web, software, and mobile app developers.',
  },
  {
    icon: Repeat,
    title: 'Ongoing SEO & Support Retainer',
    ideal: 'Ideal for Website SEO & ongoing digital support',
    desc: 'Continuous search ranking improvements, updates, backups, and priority technical support.',
  },
];

export default function Services({ onOpenQuote }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }, [hash]);

  return (
    <>
      <SEO
        title="Services"
        description="Explore ERP Tech Pro's 4 core services at www.gurudesi.com: Website Design, Software Development, Website SEO, and Application Development."
      />

      {/* Hero */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              4 Core Services
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.65rem] lg:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Focused Digital Services for{' '}
              <span className="text-gradient-emerald">Institutions &amp; Businesses.</span>
            </h1>
            <p className="mt-5 max-w-full text-base sm:text-lg lg:whitespace-nowrap text-[#426053] leading-relaxed">
              ERP Tech Pro specializes in Website Design, Software Development, Website SEO, and
              Application Development.
            </p>



            {/* Quick Service Section Switcher */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {SERVICES.map((svc, i) => (
                <a
                  key={svc.id}
                  href={`#${svc.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-200/80 hover:border-emerald-500 hover:bg-emerald-50 text-xs sm:text-sm font-bold text-[#142029] hover:text-emerald-800 shadow-xs transition-all"
                >
                  <span className="text-[11px] font-mono font-extrabold text-emerald-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{svc.title}</span>
                </a>
              ))}
            </div>
          </div>



        </div>
      </section>

      {/* Detailed 4 Services */}
      <section className="py-6 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} dir={index % 2 === 0 ? 'left' : 'right'}>
              <TiltCard
                id={service.id}
                tiltStrength={3}
                className="group card-shine scroll-mt-28 rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-9 lg:p-10 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5"
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white flex items-center justify-center shadow-md shadow-emerald-600/20 group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300">
                          <ServiceIcon name={service.icon} className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full">
                          {String(index + 1).padStart(2, '0')} • {service.badge}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142029]">
                        {service.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#426053] leading-relaxed">
                        {service.fullDesc}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.tech.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-lg bg-white border border-emerald-200/70 text-xs font-mono font-semibold text-[#1b3a2d]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-emerald-100 p-5 sm:p-6">
                      <div className="pb-2.5 mb-3.5 border-b border-emerald-50">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#557365]">
                          Key Deliverables
                        </span>
                      </div>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#1e3a2e]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                    {service.image && (
                      <Link
                        to={`/services/${service.id}`}
                        className="relative flex-1 min-h-[260px] sm:min-h-[320px] rounded-3xl overflow-hidden border border-emerald-200/80 bg-[#142029] shadow-lg block group/img"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          className="animate-hero-pan w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142029]/75 via-[#142029]/15 to-transparent" />

                        {/* Floating Animated Studio Metric Pill */}
                        <div className="pointer-events-none absolute left-4 right-4 bottom-4 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md text-xs font-extrabold text-[#142029] shadow-lg">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                            {service.metric}
                          </span>
                          <span className="px-3 py-1.5 rounded-full bg-[#142029]/80 backdrop-blur-md text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
                            {service.badge}
                          </span>
                        </div>
                      </Link>
                    )}

                    {/* Single Primary Button Navigating Directly to This Service */}
                    <Link
                      to={`/services/${service.id}`}
                      className="btn-shine w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#8CC63F] via-[#72B325] to-[#599318] hover:shadow-xl hover:shadow-emerald-600/25 text-white text-sm font-extrabold transition-all hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      Explore {service.title}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-10 bg-[#F6FBF8] border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <SectionHeader
            eyebrow="Flexible Collaboration"
            title="Engagement Models Tailored"
            highlight="to Your Roadmap"
            description="Choose the partnership structure that aligns with your stage, internal team, and speed requirements."
          />

          <StaggerGrid className="grid lg:grid-cols-3 gap-7">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.title}>
                <TiltCard className="group card-shine h-full rounded-3xl bg-white border border-emerald-100 p-7 shadow-sm hover:border-emerald-300 hover:shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white group-hover:-rotate-6 group-hover:scale-110 transition-all duration-300">
                        <model.icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#142029] leading-snug">
                        {model.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-bold text-emerald-700">{model.ideal}</p>
                    <p className="mt-3 text-sm text-[#426053] leading-relaxed">{model.desc}</p>
                  </div>
                  <button
                    onClick={() => onOpenQuote()}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                  >
                    Discuss This Model
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
