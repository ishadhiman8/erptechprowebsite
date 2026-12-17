import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  MessageCircleQuestion,
  Search,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import { AuroraBackdrop, MagneticButton, Reveal } from '../components/MotionPrimitives';
import { FAQS } from '../data/siteData';

export default function Faq({ onOpenQuote }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = FAQS.filter(
    (item) =>
      !normalizedQuery ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery)
  );

  return (
    <>
      <SEO
        title="FAQs"
        description="Frequently asked questions about ERP Tech Pro (www.gurudesi.com)—Website Design, Software Development, Website SEO, and Application Development."
      />

      {/* Hero */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              Frequently Asked Questions
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Common Questions About Our{' '}
              <span className="text-gradient-emerald">Services.</span>
            </h1>
            <p className="mt-4 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-[#426053] leading-relaxed">
              Clear answers on Website Design, Software Development, Website SEO, and Application
              Development.
            </p>
          </div>

          <div className="mt-7 relative max-w-md">
            <Search className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search answers (Website Design, Software, SEO, Apps)..."
              aria-label="Search frequently asked questions"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/95 border border-emerald-200/80 text-xs sm:text-sm text-[#142029] placeholder:text-[#557365]/75 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-xs"
            />
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="py-10 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-10 text-center">
              <HelpCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-[#142029]">No matching questions found</h2>
              <p className="text-sm text-[#426053] mt-1">
                Try another keyword or clear your search filter to view all {FAQS.length} FAQs.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Show All Questions
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25), ease: [0.22, 1, 0.36, 1] }}
                    className={`card-shine rounded-2xl border transition-all ${isOpen
                        ? 'border-emerald-400 bg-[#F7FCF9] shadow-sm'
                        : 'border-emerald-100 bg-white hover:border-emerald-300 hover:shadow-md'
                      }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3 text-base font-bold text-[#142029]">
                        <span className="text-xs font-mono font-extrabold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-lg shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-emerald-600 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 pl-[4.25rem] text-sm sm:text-base text-[#426053] leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Still Have Questions CTA */}
          <Reveal className="mt-12 rounded-3xl bg-mesh-emerald text-white p-7 sm:p-9 relative overflow-hidden shadow-xl">
            <AuroraBackdrop dark />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <MessageCircleQuestion className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    Still have questions about your project?
                  </h2>
                  <p className="mt-1 text-sm text-emerald-100/80">
                    Connect with our Roorkee &amp; Saharanpur team for a free consultation.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => onOpenQuote()}
                    className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#142029] font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    Get a Free Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </MagneticButton>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-dark hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
