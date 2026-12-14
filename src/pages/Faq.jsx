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
import { Reveal } from '../components/MotionPrimitives';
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
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'border-emerald-400 bg-[#F7FCF9] shadow-sm'
                        : 'border-emerald-100 bg-white hover:border-emerald-200'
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
                        className={`w-5 h-5 text-emerald-600 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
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
                  </div>
                );
              })}
            </div>
          )}


        </div>
      </section>
    </>
  );
}
