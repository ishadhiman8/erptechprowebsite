import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import { AuroraBackdrop, MagneticButton, Reveal, TiltCard } from '../components/MotionPrimitives';
import { COMPANY, SERVICES } from '../data/siteData';

const OFFICE_MAPS = [
  {
    id: 'roorkee',
    label: 'Roorkee Head Office',
    address: 'Near Golden Future Library, Roorkee, Haridwar, Uttarakhand 247667',
    embedUrl:
      'https://maps.google.com/maps?q=Near%20Golden%20Future%20Library,%20Roorkee,%20Haridwar,%20Uttarakhand%20247667&t=&z=15&ie=UTF8&iwloc=&output=embed',
    externalUrl:
      'https://www.google.com/maps/search/?api=1&query=Near+Golden+Future+Library+Roorkee+Haridwar+Uttarakhand+247667',
  },
  {
    id: 'saharanpur',
    label: 'Saharanpur Corporate Office',
    address: 'Talwar Complex, Near Vijay Talkies, Saharanpur, Uttar Pradesh 247001',
    embedUrl:
      'https://maps.google.com/maps?q=Talwar%20Complex,%20Near%20Vijay%20Talkies,%20Saharanpur,%20Uttar%20Pradesh%20247001&t=&z=15&ie=UTF8&iwloc=&output=embed',
    externalUrl:
      'https://www.google.com/maps/search/?api=1&query=Talwar+Complex+Near+Vijay+Talkies+Saharanpur+Uttar+Pradesh+247001',
  },
];

const ENGAGEMENT_TYPES = [
  'Website Design',
  'Software Development',
  'Website SEO',
  'Application Development',
];

export default function Contact() {
  const [selectedServices, setSelectedServices] = useState(['Website Design']);
  const [engagementType, setEngagementType] = useState('Website Design');
  const [ndaRequired, setNdaRequired] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [activeMapId, setActiveMapId] = useState('roorkee');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    timeline: '1–3 Months',
    message: '',
  });

  const activeMap = OFFICE_MAPS.find((m) => m.id === activeMapId) || OFFICE_MAPS[0];

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Start a Website Design, Software Development, Website SEO, or Application Development project with ERP Tech Pro (www.gurudesi.com)."
      />

      {/* 1. Hero Header */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              Start a Conversation
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Let’s Build Something{' '}
              <span className="text-gradient-emerald">Extraordinary.</span>
            </h1>
            <p className="mt-4 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-[#426053] leading-relaxed">
              Share your goals below and our team will reply within 24 hours with technical
              insights and delivery timelines.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Inquiry Form & Direct Info Grid */}
      <section className="py-10 lg:py-14 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:items-stretch">
          {/* Left Column: Project Brief Form */}
          <div className="lg:col-span-7 flex min-w-0">
            <Reveal dir="left" className="w-full min-w-0 h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              {submitted ? (
                <div className="my-auto py-14 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-600/20">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142029]">
                    Thank You, {form.name}!
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#426053] max-w-md mx-auto leading-relaxed">
                    Your inquiry for{' '}
                    <span className="font-semibold text-emerald-700">
                      {selectedServices.join(', ') || 'Software Engineering'}
                    </span>{' '}
                    has been routed to our team. We will contact{' '}
                    <span className="font-semibold text-[#142029]">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        timeline: '1–3 Months',
                        message: '',
                      });
                    }}
                    className="mt-7 px-6 py-3 rounded-xl bg-[#142029] text-white text-sm font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="h-full flex flex-col justify-between gap-5">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#335043] mb-2.5">
                        1. Select Services Interested In
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {SERVICES.map((svc) => {
                          const active = selectedServices.includes(svc.title);
                          return (
                            <button
                              type="button"
                              key={svc.id}
                              onClick={() => toggleService(svc.title)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                active
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                  : 'bg-white text-[#294639] border-emerald-200/80 hover:border-emerald-400'
                              }`}
                            >
                              {svc.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#335043] mb-2.5">
                        2. Engagement Type
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {ENGAGEMENT_TYPES.map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            onClick={() => setEngagementType(tier)}
                            className={`py-2.5 px-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              engagementType === tier
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-500 ring-1 ring-emerald-500'
                                : 'bg-white text-[#426053] border-emerald-200/70 hover:border-emerald-400'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#294639] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your Full Name"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-emerald-200/80 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#294639] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@organization.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-emerald-200/80 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#294639] mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 75990 20021"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-emerald-200/80 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#294639] mb-1.5">
                          School / Organization
                        </label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Institute or Company"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-emerald-200/80 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#294639] mb-1.5">
                          Target Timeline
                        </label>
                        <select
                          value={form.timeline}
                          onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-emerald-200/80 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        >
                          <option>Immediate (&lt; 1 Month)</option>
                          <option>1–3 Months</option>
                          <option>3–6 Months</option>
                          <option>Ongoing Support</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#294639] mb-1.5">
                        Project Overview &amp; Requirements *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your Website Design, Software Development, Website SEO, or Application Development requirements..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200/80 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-emerald-100">
                    <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#294639] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ndaRequired}
                        onChange={(e) => setNdaRequired(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600 rounded"
                      />
                      Keep my project details 100% confidential
                    </label>

                    <MagneticButton>
                      <button
                        type="submit"
                        className="btn-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer shrink-0"
                      >
                        Send Message
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </Reveal>
          </div>

          {/* Right Column: Direct Channels + Office Addresses */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 min-w-0">
            <Reveal dir="right" delay={0.08} className="min-w-0">
              <TiltCard dark tiltStrength={3} className="card-shine rounded-3xl bg-mesh-emerald text-white p-6 sm:p-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-300">
                <Clock className="w-4 h-4" />
                Fast Response Guarantee
              </span>
              <h2 className="mt-2 text-2xl font-extrabold">Direct Channels</h2>
              <p className="mt-1.5 text-sm text-emerald-100/80">
                Prefer direct email, phone, or WhatsApp? Reach our team right away.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3.5 rounded-2xl glass-dark p-3.5 hover:bg-white/15 transition-colors"
                >
                  <Mail className="w-5 h-5 text-emerald-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-emerald-200/70">
                      Official Emails
                    </p>
                    <p className="text-sm font-bold truncate">
                      {COMPANY.email} • {COMPANY.supportEmail}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl glass-dark p-3.5 hover:bg-white/15 transition-colors"
                >
                  <Phone className="w-5 h-5 text-emerald-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-emerald-200/70">
                      Call / WhatsApp Us
                    </p>
                    <p className="text-sm font-bold">
                      {COMPANY.phone} • {COMPANY.phoneSecondary}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl glass-dark p-3.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-emerald-200/70">
                      Post-Launch Care
                    </p>
                    <p className="text-sm font-bold">Staff Training &amp; Dedicated Support</p>
                  </div>
                </div>
              </div>
              </TiltCard>
            </Reveal>

            <Reveal
              dir="right"
              delay={0.14}
              className="card-shine flex-1 rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-7 flex flex-col justify-between hover:border-emerald-300 transition-colors"
            >
              <div>
                <h3 className="text-lg font-extrabold text-[#142029] flex items-center gap-2 mb-4">
                  <Globe2 className="w-5 h-5 text-emerald-600" />
                  Head &amp; Corporate Offices
                </h3>
                <div className="space-y-3.5">
                  {COMPANY.offices.map((office) => (
                    <div
                      key={office.city}
                      className="pb-3 border-b border-emerald-100 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-[#142029]">
                          {office.city} — {office.role}
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                          {office.timezone}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#557365] flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{office.address}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Interactive Office Location Map */}
      <section className="pt-2 pb-14 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
                  <MapPin className="w-3.5 h-3.5" />
                  Visit Our Offices
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#142029]">
                  Find ERP Tech Pro on the Map
                </h2>
                <p className="mt-1 text-sm text-[#426053]">{activeMap.address}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {OFFICE_MAPS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveMapId(loc.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeMapId === loc.id
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                        : 'bg-white text-[#294639] border border-emerald-200 hover:border-emerald-400'
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
                <a
                  href={activeMap.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#142029] hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                >
                  Open in Maps
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-emerald-200/80 bg-white shadow-inner">
              <iframe
                key={activeMap.id}
                title={`ERP Tech Pro ${activeMap.label} Location Map`}
                src={activeMap.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[340px] sm:h-[420px] border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
