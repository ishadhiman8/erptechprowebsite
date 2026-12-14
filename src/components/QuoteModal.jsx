import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/siteData';

const TIMELINES = ['Urgent (< 1 Month)', '1–3 Months', '3–6 Months', 'Flexible / Ongoing'];

export default function QuoteModal({ isOpen, onClose, preselectedService = '' }) {
  const [selectedServices, setSelectedServices] = useState(
    preselectedService ? [preselectedService] : ['Website Design']
  );
  const [timeline, setTimeline] = useState('1–3 Months');
  const [form, setForm] = useState({ name: '', email: '', company: '', brief: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm({ name: '', email: '', company: '', brief: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-[#142029]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border border-emerald-100 shadow-2xl overflow-hidden my-auto"
          >
            {/* Header strip */}
            <div className="relative bg-mesh-emerald px-6 sm:px-8 py-6 text-white">
              <button
                onClick={handleResetAndClose}
                aria-label="Close quote modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/25 text-emerald-200 text-xs font-semibold mb-2.5">
                <Sparkles className="w-3.5 h-3.5" />
                Free Architecture &amp; Proposal Call
              </div>
              <h3 id="quote-modal-title" className="text-2xl font-bold tracking-tight">
                Get a Custom Project Quote
              </h3>
              <p className="text-emerald-100/80 text-sm mt-1">
                Receive an itemized scope, timeline, and engineering roadmap within 24 hours.
              </p>
            </div>

            <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#142029]">
                    Proposal Request Received
                  </h4>
                  <p className="text-[#426053] mt-2 max-w-md mx-auto text-sm leading-relaxed">
                    Thank you, <span className="font-semibold text-[#142029]">{form.name}</span>. A
                    principal solutions architect will review your brief for{' '}
                    <span className="font-semibold text-emerald-700">
                      {selectedServices.length > 0 ? selectedServices.join(', ') : 'Custom Software'}
                    </span>{' '}
                    and reach out to <span className="font-semibold">{form.email}</span> within 1
                    business day.
                  </p>
                  <button
                    onClick={handleResetAndClose}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Back to Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#335043] mb-2">
                      Services Needed
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((svc) => {
                        const active = selectedServices.includes(svc.title);
                        return (
                          <button
                            type="button"
                            key={svc.id}
                            onClick={() => toggleService(svc.title)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                : 'bg-emerald-50/50 text-[#294639] border-emerald-200/70 hover:border-emerald-400'
                            }`}
                          >
                            {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#335043] mb-2">
                      Target Timeline
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TIMELINES.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => setTimeline(item)}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            timeline === item
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-500 ring-1 ring-emerald-500'
                              : 'bg-white text-[#426053] border-emerald-100 hover:border-emerald-300'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#294639] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200/80 bg-[#F9FCFA] text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#294639] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200/80 bg-[#F9FCFA] text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#294639] mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Global Technologies"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200/80 bg-[#F9FCFA] text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#294639] mb-1.5">
                      Project Brief &amp; Goals *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.brief}
                      onChange={(e) => setForm({ ...form, brief: e.target.value })}
                      placeholder="Tell us about your product goals, target launch date, or key integrations..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200/80 bg-[#F9FCFA] text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#557365]">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      100% confidential &amp; NDA protected
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
                    >
                      Request Free Quote
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
