import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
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
import { SERVICES, SUB_SERVICE_GROUPS, SUB_SERVICES } from '../data/siteData';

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
  const validGroupIds = SUB_SERVICE_GROUPS.map((g) => g.id);
  const cleanHash = hash ? hash.replace('#', '') : '';
  const hashGroup = validGroupIds.includes(cleanHash) ? cleanHash : null;
  const [filterOverride, setFilterOverride] = useState({ hash, value: null });
  const activeGroupFilter =
    filterOverride.hash === hash && filterOverride.value
      ? filterOverride.value
      : hashGroup || 'all';
  const setActiveGroupFilter = (val) => setFilterOverride({ hash, value: val });

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const target = document.getElementById(targetId);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }, [hash]);

  const visibleGroups =
    activeGroupFilter === 'all'
      ? SUB_SERVICE_GROUPS
      : SUB_SERVICE_GROUPS.filter((g) => g.id === activeGroupFilter);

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
            <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.65rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Focused Digital Services for{' '}
              <span className="text-gradient-emerald">Institutions &amp; Businesses.</span>
            </h1>
            <p className="mt-5 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-[#426053] leading-relaxed">
              ERP Tech Pro specializes in Website Design, Software Development, Website SEO, and
              Application Development.
            </p>




          </div>



        </div>
      </section>

      {/* Detailed 4 Services */}
      <section className="py-6 lg:py-10 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} dir={index % 2 === 0 ? 'left' : 'right'}>
              <TiltCard
                id={service.id}
                tiltStrength={3}
                className="group card-shine scroll-mt-28 rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-9 lg:p-10 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5"
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-6">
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

                  <div className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-5">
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

                    {/* Included Sub-Pages Quick Links */}
                    <div className="rounded-2xl bg-white border border-emerald-100 p-4">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#557365]">
                          Included Sub-Services
                        </span>
                        <span className="text-[11px] font-bold text-emerald-700">
                          {SUB_SERVICES.filter((s) => s.parentServiceId === service.id).length} Sub-Pages
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {SUB_SERVICES.filter((s) => s.parentServiceId === service.id).map((sub) => (
                          <Link
                            key={sub.id}
                            to={`/services/${sub.id}`}
                            className="px-2.5 py-1 rounded-lg bg-[#F6FBF8] hover:bg-emerald-600 hover:text-white border border-emerald-200/70 text-[11px] font-semibold text-[#1b3a2d] transition-colors"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Single Primary Button Navigating Directly to This Service */}
                    <Link
                      to={`/services/${service.id}`}
                      className="btn-shine w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#8CC63F] via-[#72B325] to-[#599318] hover:shadow-xl hover:shadow-emerald-600/25 text-white text-sm font-extrabold text-center transition-all hover:-translate-y-0.5 sm:whitespace-nowrap"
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

      {/* Specialized Sub-Services Catalog Across All 4 Core Pillars */}
      <section
        id="specialized-services"
        className="py-12 lg:py-16 bg-white border-t border-emerald-900/6 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Specialized Service Pages"
            title="Web Designing, Development,"
            highlight="SEO & App Sub-Services"
            description={`Browse all ${SUB_SERVICES.length} specialized sub-services across Website Design, Software Development, Website SEO, and Application Development—each with its own dedicated sub-page.`}
          />

          {/* Responsive Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
            {[
              { id: 'all', label: `All Sub-Services (${SUB_SERVICES.length})` },
              ...SUB_SERVICE_GROUPS.map((g) => ({
                id: g.id,
                label: `${g.title} (${SUB_SERVICES.filter((s) => s.group === g.id).length})`,
              })),
            ].map((tab) => {
              const active = activeGroupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGroupFilter(tab.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white shadow-md shadow-emerald-600/20'
                      : 'bg-[#F6FBF8] text-[#1d2b36] border border-emerald-200 hover:border-emerald-400 hover:text-emerald-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-12">
            {visibleGroups.map((group) => {
              const items = SUB_SERVICES.filter((s) => s.group === group.id);
              return (
                <div key={group.id} id={group.id} className="scroll-mt-28 space-y-6">
                  <div className="rounded-2xl sm:rounded-3xl bg-[#F6FBF8] border border-emerald-100 p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-[11px] font-extrabold uppercase tracking-wider">
                        <Layers className="w-3.5 h-3.5" />
                        {group.badge}
                      </span>
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#142029]">
                        {group.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#426053] max-w-2xl leading-relaxed">
                        {group.description}
                      </p>
                    </div>
                    <Link
                      to={`/services/${group.parentServiceId}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 text-xs font-extrabold text-emerald-700 hover:text-emerald-900 shadow-xs transition-all shrink-0 self-start md:self-center"
                    >
                      Overview Page
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {items.map((sub, idx) => (
                      <TiltCard
                        key={sub.id}
                        tiltStrength={3}
                        className="group card-shine min-w-0 h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-4 sm:p-5 hover:bg-white hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 flex flex-col justify-between transition-all duration-300"
                      >
                        <div>
                          {sub.image && (
                            <Link
                              to={`/services/${sub.id}`}
                              className="relative block h-44 sm:h-48 w-full rounded-2xl overflow-hidden border border-emerald-100 bg-[#142029] mb-4 group/img"
                            >
                              <img
                                src={sub.image}
                                alt={sub.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142029]/65 via-transparent to-transparent" />
                              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-extrabold text-[#142029] shadow-sm">
                                  <ServiceIcon name={sub.icon} className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  {sub.badge}
                                </span>
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#142029]/80 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono font-bold">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                              </div>
                            </Link>
                          )}

                          <h3 className="text-lg font-extrabold text-[#142029] group-hover:text-emerald-700 transition-colors">
                            <Link to={`/services/${sub.id}`} className="focus:outline-none">
                              {sub.title}
                            </Link>
                          </h3>

                          <p className="mt-2 text-xs sm:text-sm text-[#426053] leading-relaxed">
                            {sub.shortDesc}
                          </p>

                          <ul className="mt-4 space-y-1.5 border-t border-emerald-100/80 pt-3.5">
                            {sub.deliverables.slice(0, 2).map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-[#1e3a2e]"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 pt-4 border-t border-emerald-100 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#557365]">
                            <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            {sub.timeline}
                          </span>
                          <Link
                            to={`/services/${sub.id}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm shadow-emerald-600/20 transition-all"
                          >
                            View Page
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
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
