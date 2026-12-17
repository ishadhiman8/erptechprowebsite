import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, Globe2 } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';
import { LogoEmblem, MagneticButton } from './MotionPrimitives';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Our Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQs' },
];

const EXTRA_CAPABILITIES = [
  { to: '/services#website-seo', label: 'Website Ranking' },
  { to: '/services#website-seo', label: 'Page Ranking' },
];

export default function Footer({ onOpenQuote }) {
  return (
    <footer className="relative bg-[#17242d] text-white overflow-hidden border-t border-emerald-400/20">
      <div className="absolute inset-0 bg-grid-emerald-dark opacity-35 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* 4-Part Unified Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-white/10">
          {/* Part 1: ERP Tech Pro Brand & Logo */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <LogoEmblem size="md" alt="ERP Tech Pro Logo" />
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight text-white">
                  ERP Tech <span className="text-emerald-400">Pro</span>
                </span>
                <p className="text-[11px] uppercase tracking-[0.14em] text-emerald-300/90 font-semibold">
                  {COMPANY.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm mt-2 text-emerald-100/80 leading-relaxed max-w-sm">
              We partner with businesses, schools, and growing organizations to deliver high-impact
              Website Design, Software Development, Website SEO, and Application Development.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="btn-shine inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#142029] font-bold text-xs transition-colors cursor-pointer"
                >
                  Start a Project
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </MagneticButton>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-dark text-xs font-semibold text-emerald-100 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                {COMPANY.email}
              </a>
            </div>
          </div>

          {/* Part 2: Company Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
              Company Pages
            </h4>
            <ul className="space-y-3 leading-snug">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block text-sm text-emerald-100/80 hover:text-emerald-300 hover:translate-x-1 transition-all whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Part 3: Core Capabilities */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
              Core Capabilities
            </h4>
            <ul className="space-y-3 leading-snug">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.id}`}
                    className="inline-block text-sm text-emerald-100/80 hover:text-emerald-300 hover:translate-x-1 transition-all whitespace-nowrap"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              {EXTRA_CAPABILITIES.map((cap) => (
                <li key={cap.label}>
                  <Link
                    to={cap.to}
                    className="inline-block text-sm text-emerald-100/80 hover:text-emerald-300 hover:translate-x-1 transition-all whitespace-nowrap"
                  >
                    {cap.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Part 4: Contact & Offices */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4">
              Contact &amp; Offices
            </h4>
            <div className="space-y-4 text-sm text-emerald-100/80 leading-snug">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Roorkee:</strong> Near Golden Future
                  Library, 247667
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Saharanpur:</strong> Talwar Complex,
                  Near Vijay Talkies, 247001
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {COMPANY.phone} / {COMPANY.phoneSecondary}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={COMPANY.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300 transition-colors"
                >
                  {COMPANY.domain}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5 mt-5">
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl glass-dark flex items-center justify-center text-emerald-200 hover:text-white hover:border-emerald-400/50 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl glass-dark flex items-center justify-center text-emerald-200 hover:text-white hover:border-emerald-400/50 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl glass-dark flex items-center justify-center text-emerald-200 hover:text-white hover:border-emerald-400/50 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/60">
          <p>
            © {CURRENT_YEAR} {COMPANY.fullName} . All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span className="text-emerald-100/60">
              Design by{' '}
              <a
                href="https://erptechpro.com/"
                target="_blank"
                rel="noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
              >
                ERP Tech Pro
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
