import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  MessageCircle,
  PenTool,
  Phone,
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
import { COMPANY, PROCESS_STEPS, PROJECTS, SERVICES, TECH_STACKS } from '../data/siteData';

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
  const serviceIndex = SERVICES.findIndex((s) => s.id === serviceId);
  const service = serviceIndex >= 0 ? SERVICES[serviceIndex] : null;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const stackGroup = TECH_STACKS.find((g) => g.id === service.id);
  const serviceTechs = Array.from(
    new Set([
      ...(stackGroup ? stackGroup.items.map((item) => item.name) : []),
      ...service.tech.map((t) => (t === 'React' ? 'React.js' : t)),
      ...(EXTRA_SERVICE_TECHS[service.id] || []),
    ])
  );

  const fullPageProjects = PROJECTS.filter((p) => FULLPAGE_PROJECT_IDS.has(p.id));
  const matchingFullPage = fullPageProjects.filter((p) =>
    p.tech.some((t) => t.toLowerCase().includes(service.title.toLowerCase()))
  );
  const deliveredProjects =
    matchingFullPage.length >= 3
      ? matchingFullPage.slice(0, 3)
      : [
          ...matchingFullPage,
          ...fullPageProjects.filter((p) => !matchingFullPage.some((m) => m.id === p.id)),
        ].slice(0, 3);

  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      <SEO title={service.title} description={service.fullDesc} />

      {/* 1. COMPACT SERVICE HERO WITH BREADCRUMB */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden border-b border-emerald-100">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal dir="left" className="max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#557365] mb-4"
            >
              <Link to="/" className="hover:text-emerald-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
              <Link to="/services" className="hover:text-emerald-700 transition-colors">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-700 font-bold">{service.title}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[#142029] leading-[1.1] tracking-tight">
              {service.title}{' '}
              <span className="text-gradient-emerald">Solutions</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#426053] leading-relaxed">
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
            <div className="lg:col-span-8 space-y-8">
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
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              {/* All Services Navigation Box */}
              <div className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-5 shadow-sm">
                <h3 className="text-sm font-extrabold text-[#142029] mb-3.5 px-1">
                  All Services
                </h3>
                <div className="space-y-2">
                  {SERVICES.map((svc) => {
                    const isCurrent = svc.id === service.id;
                    return (
                      <Link
                        key={svc.id}
                        to={`/services/${svc.id}`}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                          isCurrent
                            ? 'bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white shadow-md shadow-emerald-600/20'
                            : 'bg-white border border-emerald-100 text-[#142029] hover:border-emerald-300 hover:text-emerald-700'
                        }`}
                      >
                        <ServiceIcon
                          name={svc.icon}
                          className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-white' : 'text-emerald-600'}`}
                        />
                        <span className="truncate">{svc.title}</span>
                      </Link>
                    );
                  })}
                </div>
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
            title="Other"
            highlight="Services"
            description="Complete digital capabilities across Website Design, Software Development, Website SEO, and Application Development."
          />

          <StaggerGrid className="grid md:grid-cols-3 gap-6">
            {otherServices.map((other, idx) => (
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
