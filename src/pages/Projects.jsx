import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Globe,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import ProjectMockup from '../components/ProjectMockup';
import {
  AuroraBackdrop,
  PortfolioBrowserCard,
  Reveal,
  TiltCard,
} from '../components/MotionPrimitives';
import { PROJECTS } from '../data/siteData';

const CATEGORIES = ['All', 'School Websites', 'Business Websites', 'Education Portals'];

export default function Projects({ onOpenQuote }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState(() => {
    const highlightId = searchParams.get('highlight');
    return highlightId ? PROJECTS.find((p) => p.id === highlightId) || null : null;
  });

  const closeModal = () => {
    setSelectedProject(null);
    if (searchParams.has('highlight')) {
      searchParams.delete('highlight');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const q = search.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchCat = filter === 'All' ? true : p.category === filter;
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const spotlightProject = filter === 'All' && !q ? filtered[0] : null;
  const gridProjects = spotlightProject ? filtered.slice(1) : filtered;

  return (
    <>
      <SEO
        title="Our Projects"
        description="Explore ERP Tech Pro's portfolio at www.gurudesi.com featuring Website Design, Software Development, Website SEO, and Application Development projects."
      />

      {/* Hero Header */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              Live Portfolio &amp; Case Studies
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Flagship Products With{' '}
              <span className="text-gradient-emerald">Verified Outcomes.</span>
            </h1>
            <p className="mt-4 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-[#426053] leading-relaxed">
              Explore {PROJECTS.length} live websites, portals, and applications engineered by ERP
              Tech Pro.
            </p>
          </div>

          {/* Search & Category Filter Bar with Spring Active Pill */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'bg-white text-[#294639] border border-emerald-200/80 hover:border-emerald-400'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-cat-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-emerald-600 shadow-md shadow-emerald-600/20"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                    <span
                      className={`relative z-10 px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                        active ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by domain, school, or tech..."
                aria-label="Search portfolio projects"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/95 border border-emerald-200/80 text-xs sm:text-sm text-[#142029] placeholder:text-[#557365]/75 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Showcase */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Featured Spotlight Banner */}
          {spotlightProject && (
            <Reveal>
              <TiltCard
                dark
                tiltStrength={3}
                className="card-shine rounded-[2rem] bg-mesh-emerald text-white p-6 sm:p-9 lg:p-10 relative overflow-hidden shadow-xl border border-emerald-400/20"
              >
                <div className="absolute inset-0 bg-grid-emerald-dark opacity-40 pointer-events-none" />
                <AuroraBackdrop dark />
                <div className="relative grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-emerald-400 text-[#142029] text-xs font-extrabold uppercase tracking-wider">
                      #{spotlightProject.number || '01'} • Featured Launch
                    </span>
                    <span className="px-3 py-1 rounded-full glass-dark text-emerald-200 text-xs font-semibold">
                      {spotlightProject.category} • {spotlightProject.year}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                    {spotlightProject.title}
                  </h2>
                  <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
                    {spotlightProject.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {spotlightProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg glass-dark text-xs font-mono font-semibold text-emerald-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(spotlightProject)}
                      className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#142029] font-extrabold text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      Inspect Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    {spotlightProject.liveUrl && (
                      <a
                        href={spotlightProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-dark hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <Globe className="w-4 h-4 text-emerald-300" />
                        {spotlightProject.client}
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-300" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl glass-dark p-3 group/spot animate-seal-float">
                    {spotlightProject.image ? (
                      <a
                        href={spotlightProject.liveUrl || '#'}
                        target={spotlightProject.liveUrl ? '_blank' : undefined}
                        rel={spotlightProject.liveUrl ? 'noreferrer' : undefined}
                        className="pf-fullpage-track pf-fullpage-track--lg block rounded-xl border border-white/10"
                      >
                        <img
                          src={spotlightProject.image}
                          alt={spotlightProject.title}
                          className="pf-fullpage-img"
                        />
                        <span className="pointer-events-none absolute right-3 bottom-3 px-3 py-1 rounded-full bg-[#142029]/85 text-white text-[11px] font-semibold">
                          Hover to scroll full page
                        </span>
                      </a>
                    ) : (
                      <ProjectMockup type={spotlightProject.mockupType} />
                    )}
                  </div>
                </div>
              </div>
              </TiltCard>
            </Reveal>
          )}

          {/* Empty State */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-12 text-center">
              <FolderGit2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h2 className="text-xl font-bold text-[#142029]">No matching projects found</h2>
              <p className="text-sm text-[#426053] mt-1">
                Try another search term or reset filters to view all {PROJECTS.length} live
                projects.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('All');
                  setSearch('');
                }}
                className="mt-5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            /* 3-Column Browser-Framed Full-Page Hover-Scroll Portfolio Grid */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              <AnimatePresence mode="popLayout">
                {gridProjects.map((project, idx) => (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.08 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, delay: (idx % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <PortfolioBrowserCard
                      project={project}
                      showIndexChip
                      indexNumber={project.number || String(idx + 2).padStart(2, '0')}
                      showExtendedBody
                      onDetailsClick={() => setSelectedProject(project)}
                      fallbackMockup={<ProjectMockup type={project.mockupType} />}
                    />
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-[#142029]/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border border-emerald-100 shadow-2xl overflow-hidden my-auto"
            >
              <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      {selectedProject.category} • {selectedProject.year}
                    </span>
                    <h3 className="mt-2 text-2xl font-extrabold text-[#142029]">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs font-mono text-[#557365] mt-0.5">
                      {selectedProject.client}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close case study"
                    className="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 flex items-center justify-center text-[#142029] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {selectedProject.image ? (
                  <div className="rounded-2xl overflow-hidden border border-emerald-100 bg-white">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                ) : (
                  <ProjectMockup type={selectedProject.mockupType} />
                )}

                <div className="grid grid-cols-2 gap-3 my-6">
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                    <p className="text-[11px] uppercase tracking-wider font-bold text-emerald-800">
                      Primary Outcome
                    </p>
                    <p className="text-lg font-extrabold text-[#142029] mt-0.5">
                      {selectedProject.headlineMetric}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F8FCF9] border border-emerald-100 p-4">
                    <p className="text-[11px] uppercase tracking-wider font-bold text-[#557365]">
                      Key Highlight
                    </p>
                    <p className="text-lg font-extrabold text-[#142029] mt-0.5">
                      {selectedProject.secondaryMetric}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-[#334f42] leading-relaxed">
                  <div>
                    <h4 className="font-bold text-[#142029] mb-1">The Challenge</h4>
                    <p>{selectedProject.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#142029] mb-1">ERP Tech Pro Solution</h4>
                    <p>{selectedProject.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#142029] mb-2">Services &amp; Capabilities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-mono font-semibold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-emerald-100 flex flex-wrap items-center justify-end gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 text-sm font-bold transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      onOpenQuote();
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
                  >
                    Build Something Similar
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
