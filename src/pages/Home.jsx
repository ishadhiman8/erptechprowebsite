import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe2,
  Layers,
  PenTool,
  Quote,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import SEO from '../components/SEO';
import TechIcon from '../components/TechIcon';
import {
  AnimatedCounter,
  AuroraBackdrop,
  BlogAnimatedVisual,
  HeroLaptopOrbit,
  LiveCodeShowcase,
  MagneticButton,
  PortfolioBrowserCard,
  Reveal,
  SectionHeader,
  ServiceIcon,
  SpinBadge,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from '../components/MotionPrimitives';
import ProjectMockup from '../components/ProjectMockup';
import {
  BLOG_POSTS,
  CORE_TECH_GRID,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  STATS,
  TESTIMONIALS,
  TRUSTED_BRANDS,
} from '../data/siteData';

const PROCESS_STEP_ICONS = [Search, PenTool, Code2, Zap, Rocket, RefreshCw];

const HOME_FULLPAGE_PRIORITY_IDS = new Set([
  'srlmic-school-website',
  'tallysre-business-web',
  'elitecode-academy-portal',
  'brightstar-academy-site',
  'vidyainfocom-portfolio',
  'ncbe-institute-website',
  'rciup-coaching-website',
]);

export default function Home({ onOpenQuote }) {
  const heroRef = useRef(null);
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const processCardRefs = useRef([]);

  useEffect(() => {
    let rafId = null;
    const updateActiveStep = () => {
      rafId = null;
      const refs = processCardRefs.current;
      if (!refs.length) return;
      const focalY = window.innerHeight * 0.42;
      let closestIdx = 0;
      let minDist = Infinity;

      refs.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveProcessIdx((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveStep);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActiveStep();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleHeroMouseMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--hx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--hy', `${e.clientY - rect.top}px`);
  };
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  const totalTestimonials = TESTIMONIALS.length;
  const activeSlide = testimonialIdx % totalTestimonials;

  useEffect(() => {
    if (sliderPaused) return;
    const timer = setTimeout(() => {
      setTestimonialIdx((prev) => (prev + 1) % totalTestimonials);
    }, 3600);
    return () => clearTimeout(timer);
  }, [sliderPaused, activeSlide, totalTestimonials]);

  const handlePrevSlide = () => {
    setTestimonialIdx((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  };

  const handleNextSlide = () => {
    setTestimonialIdx((prev) => (prev + 1) % totalTestimonials);
  };

  const featuredProjects =
    projectFilter === 'All'
      ? PROJECTS.filter((p) => HOME_FULLPAGE_PRIORITY_IDS.has(p.id)).slice(0, 6)
      : PROJECTS.filter((p) => p.category === projectFilter).slice(0, 6);

  return (
    <>
      <SEO
        title="Website Design, Software Development & SEO in Roorkee"
        description="ERP Tech Pro — Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667. Website Design, Software Development, Website SEO, and Application Development."
        keywords={[
          'Best Website Design Company in Roorkee',
          'Software Development Company Roorkee',
          'Website SEO Services in Roorkee',
          'Mobile Application Development Roorkee Uttarakhand',
        ]}
        image="/images/service-web-design.jpg"
        schema={{
          '@type': 'WebSite',
          name: 'ERP Tech Pro — Roorkee',
          url: 'https://www.gurudesi.com/',
          publisher: { '@id': 'https://www.gurudesi.com/#localbusiness' },
        }}
      />

      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-mesh-light"
      >
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(560px circle at var(--hx, 68%) var(--hy, 42%), rgba(114, 179, 37, 0.14), transparent 60%)',
          }}
        />
        <AuroraBackdrop />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative z-20 text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-emerald-200/80 shadow-sm text-xs font-semibold text-emerald-800"
              >
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                Software, Web &amp; App Studio
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.3rem] font-extrabold text-[#142029] leading-[1.1] tracking-tight"
              >
                Where Imagination Meets{' '}
                <span className="text-gradient-emerald block sm:inline">Innovation</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-base sm:text-lg text-[#3b5461] leading-relaxed max-w-2xl"
              >
                Specializing exclusively in Website Design, Software Development, Website SEO, and
                Application Development—<strong className="font-semibold text-[#142029]">ERP Tech Pro</strong>{' '}
                empowers businesses and institutions with reliable, scalable technology.
              </motion.p>

              {/* Two Required CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="flex flex-nowrap items-center gap-2.5 sm:gap-4 pt-1"
              >
                <MagneticButton className="flex-1 sm:flex-none min-w-0">
                  <button
                    onClick={() => onOpenQuote()}
                    className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-7 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-base shadow-xl shadow-emerald-600/25 transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-200 shrink-0" />
                    Get a Free Quote
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  </button>
                </MagneticButton>

                <Link
                  to="/projects"
                  className="flex-1 sm:flex-none min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-7 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-white/95 hover:bg-emerald-50 border border-emerald-200 text-[#142029] font-bold text-xs sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Explore Our Work
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                </Link>
              </motion.div>

              {/* Hero Trust Badges + Client Avatar Bar */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="pt-2 space-y-4"
              >
                <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs font-semibold text-[#426053]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Website Design &amp; SEO
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Software &amp; App Development
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe2 className="w-4 h-4 text-emerald-600" />
                    Roorkee &amp; Saharanpur Offices
                  </span>
                </div>


              </motion.div>
            </div>

            {/* Right Interactive Orbit & Laptop Live Preview Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 min-w-0 flex items-center justify-center relative mt-4 lg:mt-0"
            >
              <HeroLaptopOrbit />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2.5 KINETIC SERVICE MARQUEE STRIP */}
      <div className="py-2 bg-white border-y border-emerald-100 overflow-hidden select-none">
        <div className="vtext-marquee items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-4 pr-6 font-display font-extrabold uppercase tracking-tight text-xl sm:text-1xl lg:text-2xl text-[#142029]"
            >
              <span>Website Design</span>
              <span className="text-emerald-500 text-sm">✦</span>
              <span className="text-stroke-emerald">Software Development</span>
              <span className="text-emerald-500 text-sm">✦</span>
              <span>Website SEO</span>
              <span className="text-emerald-500 text-sm">✦</span>
              <span className="text-stroke-emerald">Application Development</span>
              <span className="text-emerald-500 text-sm">✦</span>
              <span className="text-gradient-emerald">ERP Tech Pro</span>
              <span className="text-emerald-500 text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>


      {/* 2. COMPANY STATISTICS */}
      <section className="py-6 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <TiltCard className="group card-shine h-full rounded-3xl bg-white border border-emerald-100 p-6 sm:p-8 text-center hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/8">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142029] font-display">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <h3 className="mt-1 text-sm sm:text-base sm:whitespace-nowrap font-bold text-[#142029]">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm sm:whitespace-nowrap text-[#557365]">
                    {stat.sublabel}
                  </p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>



      {/* 3. SERVICES SECTION (4 CORE SERVICES) */}
      <section className="py-5 lg:py-10 bg-[#F6FBF8] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="4 Core Services"
            title="Focused Digital"
            highlight="Engineering Services"
            description="Website Design, Software Development, Website SEO, and Application Development built for measurable growth."
          />

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
            {SERVICES.map((service, idx) => (
              <StaggerItem key={service.id}>
                <Link to={`/services/${service.id}`} className="block h-full">
                  <TiltCard className="group card-shine relative h-full min-h-[300px] rounded-3xl bg-white border border-emerald-100 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-emerald-950/20 hover:border-emerald-500/40">
                    {/* Hover Full-Card Background Image + Deep Emerald Overlay */}
                    {service.image && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
                      >
                        <img
                          src={service.image}
                          alt=""
                          className="w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-[#142029]/92 via-[#1d3423]/86 to-[#142029]/95 transition-opacity duration-500" />
                      </div>
                    )}

                    <div className="relative z-10 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-emerald-400 group-hover:to-emerald-600 group-hover:border-transparent group-hover:text-white group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-emerald-500/30 transition-all duration-400">
                          <ServiceIcon name={service.icon} className="w-6 h-6" />
                        </div>
                        <span
                          aria-hidden="true"
                          className="sg-num-stroke pointer-events-none select-none font-display font-extrabold text-5xl leading-none"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="text-lg lg:text-[15.5px] xl:text-[18px] whitespace-nowrap font-extrabold tracking-[-0.03em] text-[#142029] group-hover:text-white transition-colors duration-300">
                        {service.title}
                      </h3>

                      <div className="relative mt-3 flex-1 min-h-[84px]">
                        <p className="text-sm text-[#426053] leading-relaxed transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2">
                          {service.shortDesc}
                        </p>
                        <ul className="absolute inset-0 space-y-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75">
                          {service.deliverables.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-emerald-50 font-medium leading-snug"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative z-10 mt-3  flex items-center gap-3">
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

      {/* 4. FEATURED PROJECT PORTFOLIOS */}
      <section className="py-10 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Portfolio Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142029] leading-[1.15]">
                Recent Work With <span className="text-gradient-emerald">Verified Outcomes.</span>
              </h2>
            </div>


          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {featuredProjects.map((project, idx) => (
                <motion.div
                  layout
                  key={project.id}
                  className="min-w-0"
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PortfolioBrowserCard
                    project={project}
                    footerLinkTo={`/projects?highlight=${project.id}`}
                    fallbackMockup={<ProjectMockup type={project.mockupType} />}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <Reveal className="mt-10 text-center">
            <Link
              to="/projects"
              className="btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#142029] hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5"
            >
              View All {PROJECTS.length} Projects
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </Link>
          </Reveal>
        </div>
      </section>


      {/* 5. TECHNOLOGY STACKS (DEEP EMERALD SHOWCASE) */}
      <section className="py-10 lg:py-18 bg-mesh-emerald text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald-dark opacity-45 pointer-events-none" />
        <AuroraBackdrop dark />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            dark
            eyebrow="Modern Tech Ecosystem"
            title="Battle-Tested"
            highlight="Technology Stacks"
            description="We select proven, future-ready frameworks and cloud infrastructure tailored to your velocity, compliance, and long-term scale."
          />



          {/* Clean 5-Column Tech Cards (Icon + Name + Type Only) */}
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CORE_TECH_GRID.map((tech) => (
              <StaggerItem key={tech.name}>
                <TiltCard
                  dark
                  className="group card-shine h-full rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-emerald-300/18 hover:border-emerald-400/60 p-6 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-0.5 group-hover:scale-115 group-hover:-rotate-6 transition-transform duration-300">
                    <TechIcon name={tech.name} className="w-10 h-10" dark />
                  </div>
                  <h3 className="font-extrabold text-white text-sm sm:text-base">{tech.name}</h3>
                  <p className="mt-1 text-xs font-medium text-emerald-200/75">{tech.role}</p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 text-center">
            <Link
              to="/technologies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-dark hover:bg-white/15 text-xs sm:text-sm font-bold text-emerald-300 hover:text-white transition-colors"
            >
              Explore All 20 Technologies
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5.5 BUILT BY DEVELOPERS — LIVE CODE SHOWCASE */}
      <section className="py-10 lg:py-16 bg-[#F6FBF8] border-b border-emerald-900/6 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal dir="left" className="lg:col-span-5 min-w-0 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Built By In-House Engineers
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142029] leading-[1.15]">
              Clean Code.{' '}
              <span className="text-gradient-emerald">Live Results.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#426053] leading-relaxed">
              Every project is built cleanly from the ground up for Website Design, Software
              Development, Website SEO, and Application Development across our Roorkee &amp;
              Saharanpur offices.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="min-w-0 rounded-xl bg-white border border-emerald-100 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#142029]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="truncate">{svc.title}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal dir="right" delay={0.1} className="lg:col-span-7 min-w-0">
            <LiveCodeShowcase />
          </Reveal>
        </div>
      </section>

      {/* 6. OUR PROCESS PREVIEW — STICKY TRACKER + SCROLL-SYNCED STEPS */}
      <section className="py-10 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Column: Heading + Live Dark Step Tracker */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
              <div className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#8CC63F] to-[#599318]" />
                Predictable Delivery
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-display tracking-tight text-[#142029] leading-[1.12]">
                How We Deliver Web,{' '}
                <span className="text-gradient-emerald">Software, SEO &amp; Apps</span>
              </h2>

              <p className="mt-4 text-base text-[#426053] leading-relaxed">
                Structured delivery across Website Design, Software Development, Website SEO, and Application Development.
              </p>

              {/* Dark Active Step Progress Tracker Box */}
              <div className="mt-7 rounded-2xl bg-[#142029] text-white p-6 shadow-[0_20px_50px_-15px_rgba(20,32,41,0.38)] border border-emerald-900/40">
                <div className="flex items-center gap-5">
                  <div className="w-16 shrink-0">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={PROCESS_STEPS[activeProcessIdx].step}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="block text-5xl font-extrabold font-display text-gradient-emerald leading-none tabular-nums"
                      >
                        {PROCESS_STEPS[activeProcessIdx].step}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-slate-400">
                      Step {activeProcessIdx + 1} of {PROCESS_STEPS.length}
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={PROCESS_STEPS[activeProcessIdx].title}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.22 }}
                        className="mt-0.5 text-base sm:text-lg font-bold text-white truncate"
                      >
                        {PROCESS_STEPS[activeProcessIdx].title}
                      </motion.div>
                    </AnimatePresence>
                    <div className="mt-3 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#8CC63F] via-[#72B325] to-[#599318]"
                        initial={false}
                        animate={{
                          width: `${((activeProcessIdx + 1) / PROCESS_STEPS.length) * 100}%`,
                        }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
                >
                  Inspect Our Detailed Agile Blueprint &amp; QA Gates
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Scrolling Right Column: 6 Vertical Step Cards */}
            <div className="lg:col-span-7 space-y-5">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeProcessIdx;
                const StepIcon = PROCESS_STEP_ICONS[idx % PROCESS_STEP_ICONS.length];

                return (
                  <motion.div
                    key={item.step}
                    ref={(el) => {
                      processCardRefs.current[idx] = el;
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: idx * 0.04 }}
                    onClick={() => {
                      setActiveProcessIdx(idx);
                      processCardRefs.current[idx]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className={`group relative overflow-hidden rounded-3xl bg-white p-6 sm:p-7 cursor-pointer transition-all duration-400 ${isActive
                      ? 'border border-emerald-300 shadow-[0_20px_48px_-14px_rgba(89,147,24,0.20)]'
                      : 'border border-emerald-100/90 shadow-sm opacity-90 hover:opacity-100 hover:border-emerald-200 hover:shadow-md'
                      }`}
                  >
                    {/* Left Green Gradient Highlight Bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#8CC63F] via-[#72B325] to-[#599318] transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                        }`}
                    />

                    <div className="flex items-start gap-4 sm:gap-5">
                      {/* Tilted Icon Tile */}
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${isActive
                          ? 'bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white shadow-lg shadow-emerald-600/25 -rotate-6 scale-105'
                          : 'bg-[#F3FAEB] text-[#599318] border border-emerald-200/70 group-hover:-rotate-3'
                          }`}
                      >
                        <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-lg sm:text-xl font-extrabold font-display text-[#142029] sm:whitespace-nowrap">
                            {item.title}
                          </h3>
                          <span
                            className={`text-3xl sm:text-4xl font-extrabold font-display leading-none select-none transition-colors duration-300 shrink-0 ${isActive ? 'text-emerald-600/22' : 'text-emerald-600/10'
                              }`}
                          >
                            {item.step}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-[#426053] leading-relaxed">
                          {item.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap md:flex-nowrap items-center gap-1.5 xl:gap-2">
                          {item.deliverables.map((d) => (
                            <span
                              key={d}
                              className={`inline-flex items-center gap-1 px-2 py-1 xl:px-2.5 rounded-full text-[10.5px] xl:text-xs font-semibold whitespace-nowrap transition-colors duration-300 ${isActive
                                ? 'bg-[#E7F6D5] text-[#375B14] border border-emerald-300/70'
                                : 'bg-[#F5FBEE] text-[#447313] border border-emerald-200/60'
                                }`}
                            >
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS ANIMATED DECK */}
      <section className="py-10 lg:py-16 bg-[#F6FBF8] border-y border-emerald-900/6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald opacity-45 pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Client Outcomes"
            title="What Our Clients Say"
            highlight="About Our Solutions"
            description="Trusted by school administrators, college directors, and business owners across Roorkee & Saharanpur."
          />

          <div
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            onMouseEnter={() => setSliderPaused(true)}
            onMouseLeave={() => setSliderPaused(false)}
          >
            {/* Left Column: Rating Summary, Animated Bars & Avatar Selector */}
            <Reveal dir="left" className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-4">
                <strong className="font-display text-5xl sm:text-6xl font-extrabold leading-none text-gradient-emerald">
                  5.0
                </strong>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-emerald-500 text-emerald-500"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#426053]">
                    99% Client Satisfaction • 50+ Projects Delivered
                  </p>
                </div>
              </div>

              {/* Animated Star Distribution Bars */}
              <div className="space-y-2 max-w-sm">
                {[
                  [5, 100],
                  [4, 0],
                  [3, 0],
                  [2, 0],
                  [1, 0],
                ].map(([stars, pct], idx) => (
                  <div
                    key={stars}
                    className="grid grid-cols-[34px_1fr_38px] items-center gap-2.5 text-xs font-semibold text-[#426053]"
                  >
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                      {stars}
                      <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                    </span>
                    <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15 + idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                      />
                    </div>
                    <span className="text-right font-mono text-[11px]">{pct}%</span>
                  </div>
                ))}
              </div>

              {/* Clickable Overlapping Client Avatar Switcher */}
              <div className="flex items-center pt-1">
                {TESTIMONIALS.map((item, idx) => {
                  const initials = item.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('');
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={item.author}
                      type="button"
                      onClick={() => setTestimonialIdx(idx)}
                      aria-label={`Show review by ${item.author}`}
                      title={`${item.author} — ${item.role}`}
                      className={`relative w-11 h-11 -ml-2.5 first:ml-0 rounded-full border-2 border-[#F6FBF8] bg-gradient-to-br from-emerald-600 to-emerald-800 text-white font-bold text-xs flex items-center justify-center transition-all duration-300 cursor-pointer ${isActive
                        ? 'z-10 opacity-100 -translate-y-1.5 ring-2 ring-emerald-500 shadow-lg shadow-emerald-600/25 scale-105'
                        : 'opacity-65 hover:opacity-100 hover:-translate-y-0.5'
                        }`}
                    >
                      {initials}
                    </button>
                  );
                })}
              </div>

              {/* Navigation Arrows + Progress Bar */}
              <div className="relative flex items-center gap-3 pb-3.5 max-w-xs">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full bg-white border border-emerald-200 hover:bg-emerald-600 hover:border-emerald-600 text-[#142029] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full bg-white border border-emerald-200 hover:bg-emerald-600 hover:border-emerald-600 text-[#142029] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="ml-1 font-display text-xs font-bold text-[#557365]">
                  <strong className="text-base text-[#142029]">
                    {String(activeSlide + 1).padStart(2, '0')}
                  </strong>{' '}
                  / {String(totalTestimonials).padStart(2, '0')}
                </span>

                <div className="absolute left-0 bottom-0 w-44 h-1 rounded-full bg-emerald-100 overflow-hidden">
                  {!sliderPaused && (
                    <div
                      key={activeSlide}
                      className="h-full w-full bg-gradient-to-r from-emerald-600 to-emerald-400 animate-deck-progress"
                    />
                  )}
                </div>
              </div>
            </Reveal>

            {/* Right Column: Stacked 3D Testimonial Card Deck */}
            <div className="lg:col-span-7 relative h-[290px] sm:h-[265px]">
              <AnimatePresence mode="popLayout" initial={false}>
                {TESTIMONIALS.map((item, idx) => {
                  const offset = (idx - activeSlide + totalTestimonials) % totalTestimonials;
                  if (offset > 2) return null;
                  const initials = item.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('');
                  const isFront = offset === 0;

                  return (
                    <motion.div
                      key={item.author}
                      style={{
                        zIndex: totalTestimonials - offset,
                        originX: 0.5,
                        originY: 0.5,
                      }}
                      initial={{ opacity: 0, x: 48, scale: 0.94, rotate: 2 }}
                      animate={{
                        opacity: isFront ? 1 : offset === 1 ? 0.78 : 0.45,
                        x: offset * 18,
                        y: offset * 12,
                        scale: 1 - offset * 0.045,
                        rotate: offset * 1.5,
                      }}
                      exit={{ opacity: 0, x: -60, scale: 0.92, rotate: -2 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      onClick={() => !isFront && handleNextSlide()}
                      className={`absolute inset-0 ${!isFront ? 'cursor-pointer' : ''}`}
                    >
                      <TiltCard
                        tiltStrength={isFront ? 4 : 0}
                        className="card-shine h-full rounded-3xl bg-white border border-emerald-100 p-6 sm:p-7 shadow-xl shadow-emerald-900/6 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-4 h-4 fill-emerald-500 text-emerald-500"
                                />
                              ))}
                            </div>
                            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                              {item.metric}
                            </span>
                          </div>
                          <Quote className="w-6 h-6 text-emerald-200 mb-2" />
                          <p className="text-sm sm:text-[15px] text-[#1e3a2e] leading-relaxed line-clamp-4">
                            “{item.quote}”
                          </p>
                        </div>

                        <div className="mt-3 pt-3 border-t border-emerald-50 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-800 text-white font-bold text-xs flex items-center justify-center shrink-0">
                              {initials}
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-[#142029]">{item.author}</h4>
                              <p className="text-xs text-[#557365]">
                                {item.role} • {item.location}
                              </p>
                            </div>
                          </div>
                          <span className="hidden sm:inline-flex text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                            Verified Client
                          </span>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>



      {/* 8. TRUSTED CLIENTELE MARQUEE & INSIGHTS PREVIEW */}
      <section className="py-10 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Trusted Across Schools, Institutes &amp; Businesses
          </span>
        </div>

        <div className="animate-marquee items-center py-2">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-4 pr-4">
              {TRUSTED_BRANDS.map((brand) => (
                <div
                  key={`${dup}-${brand}`}
                  className="px-5 py-3 rounded-2xl bg-[#F8FCF9] border border-emerald-100 hover:border-emerald-300 text-xs sm:text-sm font-bold text-[#142029] whitespace-nowrap shadow-xs transition-colors"
                >
                  {brand}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Latest Blog Insights (3 Concept-Matched Image Cards) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <SectionHeader
            eyebrow="Insights & Articles"
            title="Practical Guides on"
            highlight="Web, Software & SEO"
            description="Insights from our Roorkee & Saharanpur teams on Website Design, Software Development, Website SEO, and Application Development."
          />

          <StaggerGrid className="grid md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <StaggerItem key={post.id}>
                <TiltCard className="group card-shine h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 overflow-hidden hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/6 flex flex-col justify-between">
                  <div>
                    <BlogAnimatedVisual post={post} />
                    <div className="p-5">
                      <h3 className="text-base sm:text-lg font-bold text-[#142029] group-hover:text-emerald-700 transition-colors leading-snug">
                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#426053] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-emerald-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#557365]">{post.author}</span>
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900"
                    >
                      Read More
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. FINAL CONVERSION CTA BANNER */}
      <section className="pb-8 lg:pb-10 px-4 sm:px-6 lg:px-8 bg-white">
        <Reveal className="max-w-7xl mx-auto rounded-[2rem] bg-mesh-emerald p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-grid-emerald-dark opacity-40 pointer-events-none" />
          <AuroraBackdrop dark />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            <div className="flex-1 min-w-0 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-4">
                <Layers className="w-3.5 h-3.5" />
                Ready to Launch?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold leading-tight">
                Architect Your Next{' '}
                <span className="text-emerald-400">Category-Leading</span> Product.
              </h2>
              <p className="mt-3 text-emerald-100/80 text-sm sm:text-base leading-relaxed">
                Book a free discovery call for a tailored architecture roadmap and timeline within
                24 hours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-row items-stretch sm:items-center gap-5 shrink-0">
              <div className="flex flex-nowrap items-center gap-2.5 sm:gap-3.5">
                <MagneticButton className="flex-1 sm:flex-none min-w-0">
                  <button
                    onClick={() => onOpenQuote()}
                    className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-7 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-[#142029] font-extrabold text-xs sm:text-base shadow-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    Get a Free Quote
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  </button>
                </MagneticButton>
                <Link
                  to="/contact"
                  className="flex-1 sm:flex-none min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-7 py-3 sm:py-4 rounded-xl sm:rounded-2xl glass-dark hover:bg-white/15 text-white font-bold text-xs sm:text-base transition-all whitespace-nowrap"
                >
                  Talk to an Architect
                </Link>
              </div>
              <div className="hidden xl:block">
                <SpinBadge onClick={() => onOpenQuote()} />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
