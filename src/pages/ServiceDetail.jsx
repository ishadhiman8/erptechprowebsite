import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  MessageCircle,
  Minus,
  PenTool,
  Phone,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import SEO from '../components/SEO';
import ProjectMockup from '../components/ProjectMockup';
import {
  AuroraBackdrop,
  PortfolioBrowserCard,
  Reveal,
  SectionHeader,
  ServiceIcon,
  StaggerGrid,
  StaggerItem,
  TechMarqueeStrip,
  TiltCard,
} from '../components/MotionPrimitives';
import {
  COMPANY,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  SUB_SERVICE_GROUPS,
  SUB_SERVICES,
  TECH_STACKS,
} from '../data/siteData';

const STEP_ICONS = [Search, PenTool, Code2, Zap, Rocket, RefreshCw];

const FULLPAGE_PROJECT_IDS = new Set([
  'srlmic-school-website',
  'tallysre-business-web',
  'elitecode-academy-portal',
  'brightstar-academy-site',
  'vidyainfocom-portfolio',
  'ncbe-institute-website',
  'rciup-coaching-website',
]);

const EXTRA_SERVICE_TECHS = {
  'website-design': ['Bootstrap'],
  'software-development': ['Git', 'GitHub'],
};

export default function ServiceDetail({ onOpenQuote }) {
  const { serviceId } = useParams();
  const coreService = SERVICES.find((s) => s.id === serviceId);
  const subService = SUB_SERVICES.find((s) => s.id === serviceId);
  const service = coreService || subService || null;

  const defaultGroup = subService
    ? subService.group
    : SUB_SERVICE_GROUPS.find((g) => g.parentServiceId === serviceId)?.id || 'website-designing';
  const [accordionState, setAccordionState] = useState({ serviceId, group: defaultGroup });
  const openGroup = accordionState.serviceId === serviceId ? accordionState.group : defaultGroup;
  const setOpenGroup = (group) => setAccordionState({ serviceId, group });

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const stackKey = subService ? subService.parentServiceId : service.id;
  const stackGroup = TECH_STACKS.find((g) => g.id === stackKey);
  const serviceTechs = Array.from(
    new Set([
      ...service.tech.map((t) => (t === 'React' ? 'React.js' : t)),
      ...(stackGroup ? stackGroup.items.map((item) => item.name) : []),
      ...(EXTRA_SERVICE_TECHS[stackKey] || []),
    ])
  );

  const parentCoreService = subService
    ? SERVICES.find((s) => s.id === subService.parentServiceId)
    : null;
  const matchKeyword = (parentCoreService || service).title.toLowerCase();

  const fullPageProjects = PROJECTS.filter((p) => FULLPAGE_PROJECT_IDS.has(p.id));
  const matchingFullPage = fullPageProjects.filter((p) =>
    p.tech.some((t) => t.toLowerCase().includes(matchKeyword))
  );
  const deliveredProjects =
    matchingFullPage.length >= 3
      ? matchingFullPage.slice(0, 3)
      : [
          ...matchingFullPage,
          ...fullPageProjects.filter((p) => !matchingFullPage.some((m) => m.id === p.id)),
        ].slice(0, 3);

  const coreChildSubServices = coreService
    ? SUB_SERVICES.filter((s) => s.parentServiceId === coreService.id)
    : [];
  const siblingSubServices = subService
    ? SUB_SERVICES.filter((s) => s.group === subService.group && s.id !== subService.id).slice(0, 3)
    : [];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      <SEO
        title={service.title}
        description={`${service.fullDesc} Delivered by ERP Tech Pro, Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667.`}
        keywords={[
          `${service.title} in Roorkee`,
          `${service.title} Uttarakhand`,
          service.title,
          ...(service.tech || []),
        ]}
        image={service.image || '/logo.png'}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          ...(subService
            ? [{ name: subService.groupTitle, path: `/services#${subService.group}` }]
            : []),
          { name: service.title, path: `/services/${service.id}` },
        ]}
        schema={{
          '@type': 'Service',
          name: service.title,
          serviceType: service.title,
          description: service.fullDesc,
          provider: { '@id': 'https://www.gurudesi.com/#localbusiness' },
          areaServed: ['Roorkee', 'Haridwar', 'Uttarakhand', 'India'],
        }}
      />

      {/* 1. COMPACT SERVICE HERO WITH BREADCRUMB */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden border-b border-emerald-100">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal dir="left" className="max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#557365] mb-4"
            >
              <Link to="/" className="hover:text-emerald-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <Link to="/services" className="hover:text-emerald-700 transition-colors">
                Services
              </Link>
              {subService && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <Link
                    to={`/services#${subService.group}`}
                    className="hover:text-emerald-700 transition-colors"
                  >
                    {subService.groupTitle}
                  </Link>
                </>
              )}
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span className="text-emerald-700 font-bold">{service.title}</span>
            </nav>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[#142029] leading-[1.1] tracking-tight">
              {service.title}{' '}
              <span className="text-gradient-emerald">Solutions</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#426053] leading-relaxed">
              {service.shortDesc}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. TWO-COLUMN MAIN CONTENT + STICKY RIGHT SIDEBAR (MATCHING DEMO) */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Main Content (lg:col-span-8) */}
            <div className="lg:col-span-8 min-w-0 space-y-8">
              {/* Large Rounded Hero Image */}
              <Reveal dir="up">
                <div className="group relative rounded-3xl overflow-hidden border border-emerald-200/80 bg-[#142029] shadow-xl shadow-emerald-950/10">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="animate-hero-pan w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142029]/45 via-transparent to-transparent" />
                  <span className="pointer-events-none absolute left-4 bottom-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-extrabold text-[#142029] shadow-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    {service.metric}
                  </span>
                </div>
              </Reveal>

              {/* "Fully customizable as per your requirement" Banner Strip */}
              <Reveal dir="up" delay={0.05}>
                <div className="rounded-2xl bg-[#F5FBEE] border border-emerald-200/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/20">
                      <SlidersHorizontal className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-extrabold text-[#142029]">
                        Fully customizable as per your requirement
                      </h2>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#426053] leading-relaxed">
                        Every {service.title} project is tailored to you—design, features,
                        integrations, and workflows built around how your organization operates.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenQuote(service.title)}
                    className="btn-shine inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    Discuss Your Needs
                  </button>
                </div>
              </Reveal>

              {/* Detailed Description */}
              <div className="space-y-3 text-sm sm:text-base text-[#426053] leading-relaxed">
                <p>{service.fullDesc}</p>
                <p>
                  Our engineering team across Roorkee &amp; Saharanpur follows a clear milestone
                  workflow—requirement discovery, UI architecture, clean build, and training—so
                  your platform launches cleanly and performs reliably.
                </p>
              </div>

              {/* What's Included (2x2 Grid Pills) */}
              <div>
                <h2 className="text-2xl font-extrabold font-display text-[#142029] mb-4">
                  What&rsquo;s included
                </h2>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {service.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-[#F8FCF9] border border-emerald-100 p-4 hover:border-emerald-300 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-semibold text-[#142029] leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How We Deliver (Connected Vertical Timeline) */}
              <div>
                <h2 className="text-2xl font-extrabold font-display text-[#142029] mb-5">
                  How we deliver
                </h2>
                <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[18px] before:top-3 before:bottom-3 before:w-[2px] before:bg-emerald-100">
                  {PROCESS_STEPS.map((step, idx) => {
                    const StepIcon = STEP_ICONS[idx % STEP_ICONS.length];
                    return (
                      <div key={step.step} className="relative flex items-start gap-4 group">
                        <span className="-ml-6 relative z-10 w-9 h-9 rounded-xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 shadow-xs group-hover:bg-gradient-to-br group-hover:from-[#8CC63F] group-hover:to-[#599318] group-hover:border-transparent group-hover:text-white transition-all">
                          <StepIcon className="w-4 h-4" />
                        </span>
                        <div className="pt-0.5">
                          <h3 className="text-sm sm:text-base font-extrabold text-[#142029]">
                            {step.step}. {step.title}
                          </h3>
                          <p className="mt-0.5 text-xs sm:text-sm text-[#426053] leading-relaxed">
                            {step.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar (lg:col-span-4) */}
            <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-28 space-y-6">
              {/* Unified Expandable Services & Sub-Pages Tree */}
              <div className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-5 shadow-sm space-y-2.5">
                <h3 className="text-sm font-extrabold text-[#142029] px-1">
                  Services &amp; Sub-Pages
                </h3>
                {SERVICES.map((svc) => {
                  const group = SUB_SERVICE_GROUPS.find((g) => g.parentServiceId === svc.id);
                  const groupId = group ? group.id : svc.id;
                  const childItems = SUB_SERVICES.filter((s) => s.parentServiceId === svc.id);
                  const isCurrentCore = svc.id === service.id;
                  const isExpanded = openGroup === groupId;

                  return (
                    <div
                      key={svc.id}
                      className="rounded-2xl border border-emerald-100 bg-white overflow-hidden"
                    >
                      <div
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 transition-colors ${
                          isCurrentCore
                            ? 'bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white'
                            : 'hover:bg-emerald-50/60 text-[#142029]'
                        }`}
                      >
                        <Link
                          to={`/services/${svc.id}`}
                          className="flex items-center gap-2.5 min-w-0 flex-1 text-xs sm:text-sm font-extrabold"
                        >
                          <ServiceIcon
                            name={svc.icon}
                            className={`w-4 h-4 shrink-0 ${
                              isCurrentCore ? 'text-white' : 'text-emerald-600'
                            }`}
                          />
                          <span className="truncate">{svc.title}</span>
                        </Link>
                        {childItems.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setOpenGroup(isExpanded ? '' : groupId)}
                            aria-label={`Toggle ${svc.title} sub-services`}
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border cursor-pointer transition-colors ${
                              isCurrentCore
                                ? 'bg-white/20 border-white/35 text-white hover:bg-white/30'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            {isExpanded ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </div>

                      {isExpanded && childItems.length > 0 && (
                        <div className="px-2.5 pb-2.5 pt-2 space-y-1 border-t border-emerald-100 bg-[#F8FCF9]/60">
                          {childItems.map((item) => {
                            const active = item.id === service.id;
                            return (
                              <Link
                                key={item.id}
                                to={`/services/${item.id}`}
                                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                                  active
                                    ? 'bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white shadow-xs'
                                    : 'text-[#426053] hover:bg-white hover:text-emerald-700'
                                }`}
                              >
                                <span className="truncate">{item.title}</span>
                                <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Dark Consultation CTA Card */}
              <div className="rounded-3xl bg-[#142029] text-white p-6 shadow-xl border border-emerald-900/50 space-y-4">
                <h3 className="text-lg font-extrabold leading-snug">
                  Need {service.title.toLowerCase()}?
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
                  Get a free consultation and tailored project roadmap within 24 hours.
                </p>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(service.title)}
                    className="btn-shine w-full py-3 rounded-full bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-600/25 hover:shadow-xl transition-all cursor-pointer"
                  >
                    Get a Free Quote
                  </button>

                  <a
                    href={COMPANY.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </a>
                </div>

                <div className="pt-2 flex items-center justify-center gap-2 text-xs font-mono font-bold text-emerald-200">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{COMPANY.phone}</span>
                </div>
              </div>
            </aside>
          </div>
          {/* Included Sub-Services on Parent Core Service Pages */}
          {coreChildSubServices.length > 0 && (
            <div className="mt-12 pt-10 border-t border-emerald-100">
              <SectionHeader
                eyebrow="Specialized Sub-Pages"
                title={`${service.title}`}
                highlight="Sub-Services"
                description="Select any specialized service below to explore its dedicated page, included deliverables, and live portfolio."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {coreChildSubServices.map((child) => (
                  <Link
                    key={child.id}
                    to={`/services/${child.id}`}
                    className="group min-w-0 rounded-2xl bg-[#F8FCF9] border border-emerald-100 hover:bg-white hover:border-emerald-300 hover:shadow-md overflow-hidden flex flex-col transition-all"
                  >
                    {child.image && (
                      <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#142029]">
                        <img
                          src={child.image}
                          alt={child.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142029]/60 via-transparent to-transparent" />
                        <span className="pointer-events-none absolute left-3 bottom-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-extrabold text-[#142029] shadow-xs">
                          <ServiceIcon name={child.icon} className="w-3 h-3 text-emerald-600 shrink-0" />
                          {child.badge}
                        </span>
                      </div>
                    )}
                    <div className="p-4 flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <h3 className="text-sm font-extrabold text-[#142029] group-hover:text-emerald-700 truncate">
                          {child.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#426053] line-clamp-2 leading-relaxed">
                          {child.shortDesc}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        Open Sub-Page
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. DARK EMERALD TECH MARQUEE STRIP */}
      <TechMarqueeStrip
        dark
        techs={serviceTechs}
        subtitle={`technologies for ${service.title}`}
      />

      {/* 4. PROJECTS WE HAVE DELIVERED */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portfolio"
            title="Projects We Have"
            highlight="Delivered"
            description="Hover any live website window to auto-scroll the full site or click Visit to inspect live."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {deliveredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                className="min-w-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <PortfolioBrowserCard
                  project={project}
                  footerLinkTo={`/projects?highlight=${project.id}`}
                  fallbackMockup={<ProjectMockup type={project.mockupType} />}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OTHER SERVICES */}
      <section className="py-12 lg:py-16 bg-[#F6FBF8] border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Explore More"
            title={subService ? `More in ${subService.groupTitle}` : 'Other'}
            highlight={subService ? 'Sub-Services' : 'Services'}
            description={
              subService
                ? `Explore related ${subService.groupTitle} capabilities or switch back to any core ERP Tech Pro service.`
                : 'Complete digital capabilities across Website Design, Software Development, Website SEO, and Application Development.'
            }
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(subService ? siblingSubServices : otherServices).map((other, idx) => (
              <StaggerItem key={other.id}>
                <Link to={`/services/${other.id}`} className="block h-full">
                  <TiltCard className="group card-shine relative h-full min-h-[290px] rounded-3xl bg-white border border-emerald-100 p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-emerald-950/20 hover:border-emerald-500/40">
                    {other.image && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
                      >
                        <img
                          src={other.image}
                          alt=""
                          className="w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-[#142029]/92 via-[#1d3423]/86 to-[#142029]/95 transition-opacity duration-500" />
                      </div>
                    )}

                    <div className="relative z-10 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-emerald-400 group-hover:to-emerald-600 group-hover:border-transparent group-hover:text-white group-hover:-rotate-6 group-hover:scale-110 transition-all duration-400">
                          <ServiceIcon name={other.icon} className="w-5 h-5" />
                        </div>
                        <span
                          aria-hidden="true"
                          className="sg-num-stroke pointer-events-none select-none font-display font-extrabold text-5xl leading-none"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#142029] group-hover:text-white transition-colors duration-300">
                        {other.title}
                      </h3>

                      <div className="relative mt-3 flex-1 min-h-[78px]">
                        <p className="text-sm text-[#426053] leading-relaxed transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2">
                          {other.shortDesc}
                        </p>
                        <ul className="absolute inset-0 space-y-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75">
                          {other.deliverables.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-emerald-50 font-medium leading-snug"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative z-10 mt-3 flex items-center gap-3">
                      <span className="text-sm font-bold text-emerald-700 group-hover:text-white transition-colors duration-300">
                        Explore
                      </span>
                      <span className="w-9 h-9 rounded-full border border-emerald-200 bg-white/80 text-emerald-700 flex items-center justify-center group-hover:bg-white group-hover:border-white group-hover:text-[#142029] group-hover:rotate-45 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </TiltCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
