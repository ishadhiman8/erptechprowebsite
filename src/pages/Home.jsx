import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Layers,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import SEO from '../components/SEO';
import TechIcon from '../components/TechIcon';
import {
  AnimatedCounter,
  Reveal,
  SectionHeader,
  ServiceIcon,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import ProjectMockup from '../components/ProjectMockup';
import {
  CORE_TECH_GRID,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  STATS,
  TESTIMONIALS,
  TRUSTED_BRANDS,
} from '../data/siteData';

export default function Home({ onOpenQuote }) {
  const [projectFilter, setProjectFilter] = useState('All');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [sliderPaused, setSliderPaused] = useState(false);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) setCardsPerView(3);
      else if (window.innerWidth >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxSlideIndex = Math.max(0, TESTIMONIALS.length - cardsPerView);
  const activeSlide = Math.min(testimonialIdx, maxSlideIndex);

  useEffect(() => {
    if (sliderPaused) return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev >= maxSlideIndex ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [sliderPaused, maxSlideIndex, activeSlide]);

  const handlePrevSlide = () => {
    setTestimonialIdx((prev) => (prev <= 0 ? maxSlideIndex : prev - 1));
  };

  const handleNextSlide = () => {
    setTestimonialIdx((prev) => (prev >= maxSlideIndex ? 0 : prev + 1));
  };

  const featuredProjects = PROJECTS.filter((p) =>
    projectFilter === 'All' ? p.featured : p.category === projectFilter
  ).slice(0, 4);

  return (
    <>
      <SEO
        title="Home"
        description="ERP Tech Pro (www.gurudesi.com) — Where Imagination Meets Innovation. Website Design, Software Development, Website SEO, and Application Development."
      />

      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-white">
        {/* Background Image + Left-Side Readability Scrim */}
        <img
          src="/images/hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/45 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-left space-y-7">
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
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.35rem] lg:whitespace-nowrap font-extrabold text-[#142029] leading-[1.1] tracking-tight"
            >
              Where Imagination Meets{' '}
              <span className="text-gradient-emerald">Innovation</span>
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
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm sm:text-base shadow-xl shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-white/95 hover:bg-emerald-50 border border-emerald-200 text-[#142029] font-bold text-sm sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Our Work
                <ArrowUpRight className="w-4 h-4 text-emerald-600" />
              </Link>
            </motion.div>

            {/* Hero Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-4 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-semibold text-[#426053]"
            >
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
            </motion.div>
          </div>
        </div>
      </section>



      {/* 2. COMPANY STATISTICS */}
      <section className="py-6 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="h-full rounded-3xl bg-gradient-to-b from-[#F5FBF7] to-white border border-emerald-100 p-6 sm:p-7 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/5 transition-all">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gradient-emerald font-display">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <h3 className="mt-2.5 text-sm sm:text-base sm:whitespace-nowrap font-bold text-[#142029]">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm sm:whitespace-nowrap text-[#557365]">
                    {stat.sublabel}
                  </p>
                </div>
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

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id}>
                <div className="group h-full rounded-3xl bg-white/90 backdrop-blur-md border border-emerald-100 p-5 flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-emerald-900/8 hover:border-emerald-400/70 hover:-translate-y-1.5 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                        <ServiceIcon name={service.icon} className="w-6 h-6" />
                      </div>
                      <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#142029] group-hover:text-emerald-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#426053] leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-2 border-t border-emerald-50 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700">
                      {service.metric}
                    </span>
                    <Link
                      to={`/services#${service.id}`}
                      aria-label={`Learn more about ${service.title}`}
                      className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>


        </div>
      </section>

      {/* 4. FEATURED PROJECT PORTFOLIOS */}


      {/* 5. TECHNOLOGY STACKS (DEEP EMERALD SHOWCASE) */}
      <section className="py-10 lg:py-18 bg-mesh-emerald text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald-dark opacity-45 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            dark
            eyebrow="Modern Tech Ecosystem"
            title="Battle-Tested"
            highlight="Technology Stacks"
            description="We select proven, future-ready frameworks and cloud infrastructure tailored to your velocity, compliance, and long-term scale."
          />



          {/* Clean 5-Column Tech Cards (Icon + Name + Type Only) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CORE_TECH_GRID.map((tech) => (
              <div
                key={tech.name}
                className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-emerald-300/18 hover:border-emerald-400/60 p-6 flex flex-col items-center justify-center text-center transition-all duration-200 hover:-translate-y-1"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-3.5 group-hover:scale-110 transition-transform duration-200">
                  <TechIcon name={tech.name} className="w-10 h-10" dark />
                </div>
                <h3 className="font-extrabold text-white text-sm sm:text-base">{tech.name}</h3>
                <p className="mt-1 text-xs font-medium text-emerald-200/75">{tech.role}</p>
              </div>
            ))}
          </div>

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

      {/* 6. OUR PROCESS PREVIEW */}
      <section className="py-6 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Predictable Delivery"
            title="How We Deliver Web,"
            highlight="Software, SEO & Apps"
            description="Structured delivery across Website Design, Software Development, Website SEO, and Application Development."
          />

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-7 hover:border-emerald-300 hover:bg-white hover:shadow-lg transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold font-display text-emerald-600/25">
                      {item.step}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#142029]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#426053] leading-relaxed">{item.summary}</p>
                  <ul className="mt-4 pt-4 border-t border-emerald-100 space-y-1.5">
                    {item.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 text-xs font-medium text-[#294639]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-12 text-center">
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900"
            >
              Inspect Our Detailed Agile Blueprint &amp; QA Gates
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS SLIDER */}
      <section className="py-6 lg:py-12 bg-[#F6FBF8] border-y border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Client Outcomes"
            title="What Our Clients Say"
            highlight="About Our Solutions"
            description="Trusted by school administrators, college directors, and business owners across Roorkee & Saharanpur."
          />

          <div className="relative">
            <div
              className="overflow-hidden py-2"
              onMouseEnter={() => setSliderPaused(true)}
              onMouseLeave={() => setSliderPaused(false)}
            >
              <div
                className="flex -mx-3.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translate3d(-${activeSlide * (100 / cardsPerView)}%, 0, 0)` }}
              >
                {TESTIMONIALS.map((item) => (
                  <div
                    key={item.author}
                    className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3.5"
                  >
                    <div className="h-full rounded-3xl bg-white border border-emerald-100 p-7 shadow-sm hover:shadow-xl hover:shadow-emerald-900/6 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 fill-emerald-500 text-emerald-500"
                              />
                            ))}
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                            {item.metric}
                          </span>
                        </div>
                        <Quote className="w-8 h-8 text-emerald-200 mb-3" />
                        <p className="text-sm sm:text-base text-[#1e3a2e] leading-relaxed">
                          “{item.quote}”
                        </p>
                      </div>

                      <div className="mt-4 border-t border-emerald-50 flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-800 text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {item.author
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#142029]">{item.author}</h4>
                          <p className="text-xs text-[#557365]">
                            {item.role} • {item.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous testimonials"
                className="w-10 h-10 rounded-full bg-white border border-emerald-200 hover:bg-emerald-600 hover:border-emerald-600 text-[#142029] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: maxSlideIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTestimonialIdx(idx)}
                    aria-label={`Go to testimonial slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${activeSlide === idx
                        ? 'w-7 bg-emerald-600'
                        : 'w-2.5 bg-emerald-200 hover:bg-emerald-400'
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next testimonials"
                className="w-10 h-10 rounded-full bg-white border border-emerald-200 hover:bg-emerald-600 hover:border-emerald-600 text-[#142029] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>



      {/* 9. FINAL CONVERSION CTA BANNER */}
      <section className="pb-8 lg:pb-10 px-4 sm:px-6 lg:px-8 bg-white">
        <Reveal className="max-w-7xl mx-auto rounded-[2rem] bg-mesh-emerald p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-grid-emerald-dark opacity-40 pointer-events-none" />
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

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <button
                onClick={() => onOpenQuote()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-[#142029] font-extrabold text-sm sm:text-base shadow-xl transition-all cursor-pointer whitespace-nowrap"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl glass-dark hover:bg-white/15 text-white font-bold text-sm sm:text-base transition-all whitespace-nowrap"
              >
                Talk to an Architect
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
