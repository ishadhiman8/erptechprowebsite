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


        </div>
      </section>

      {/* Main Showcase */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Featured Spotlight Banner */}
          {spotlightProject && (
            <div className="rounded-[2rem] bg-mesh-emerald text-white p-6 sm:p-9 lg:p-10 relative overflow-hidden shadow-xl border border-emerald-400/20">
              <div className="absolute inset-0 bg-grid-emerald-dark opacity-40 pointer-events-none" />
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
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#142029] font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      Inspect Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    {spotlightProject.liveUrl && (
                      <a
                        href={spotlightProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-dark hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition-colors"
                      >
                        <Globe className="w-4 h-4 text-emerald-300" />
                        {spotlightProject.client}
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-300" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl glass-dark p-3">
                    {spotlightProject.image ? (
                      <img
                        src={spotlightProject.image}
                        alt={spotlightProject.title}
                        className="w-full h-auto rounded-xl object-cover object-top shadow-lg border border-white/10"
                      />
                    ) : (
                      <ProjectMockup type={spotlightProject.mockupType} />
                    )}
                  </div>
                </div>
              </div>
            </div>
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
            /* 2-Column Edge-to-Edge Browser-Framed Portfolio Grid */
            <div className="grid md:grid-cols-2 gap-7">
              <AnimatePresence mode="popLayout">
                {gridProjects.map((project, idx) => (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="group rounded-3xl bg-[#F8FCF9] border border-emerald-100 overflow-hidden hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-900/6 transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Mini Browser Chrome Bar */}
                      <div className="px-4 py-2.5 bg-white border-b border-emerald-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-100" />
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-mono font-extrabold">
                            #{project.number || String(idx + 2).padStart(2, '0')}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[#557365] truncate">
                          https://{project.client}
                        </span>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.title} live website`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-500 transition-colors shrink-0"
                          >
                            Live
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      {/* Full-Width Website Preview Image */}
                      {project.image ? (
                        <div className="relative aspect-[16/8.5] w-full overflow-hidden border-b border-emerald-100 bg-[#142029]">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="p-5 pb-0">
                          <ProjectMockup type={project.mockupType} />
                        </div>
                      )}

                      <div className="p-6 pb-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-[11px] font-bold">
                            {project.category}
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-[#557365]">
                            {project.year}
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-lg sm:text-xl font-extrabold text-[#142029] group-hover:text-emerald-700 transition-colors leading-snug">
                          {project.title}
                        </h2>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#426053] leading-relaxed line-clamp-2">
                          {project.summary}
                        </p>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-md bg-white border border-emerald-100 text-[11px] font-mono font-semibold text-[#294639]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-5 pt-3.5 border-t border-emerald-100 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-emerald-700 truncate">
                          {project.headlineMetric}
                        </p>
                        <p className="text-[11px] text-[#557365] truncate">
                          {project.secondaryMetric}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#142029] hover:bg-emerald-600 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer"
                      >
                        Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
