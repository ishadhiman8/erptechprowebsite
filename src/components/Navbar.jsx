import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react';
import { LogoEmblem, MagneticButton, ServiceIcon } from './MotionPrimitives';
import { COMPANY, SERVICES, SUB_SERVICES } from '../data/siteData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Our Projects' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/process', label: 'Our Process' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQs' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar({ onOpenQuote }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileExpandedService, setMobileExpandedService] = useState('website-design');
  const [servicesOpen, setServicesOpen] = useState(false);
  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 bg-white transition-all duration-300 ${scrolled
        ? 'border-b border-emerald-900/10 shadow-[0_8px_30px_rgba(29,43,54,0.07)] py-2.5'
        : 'border-b border-emerald-100 py-3.5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 xl:gap-4 relative">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 xl:gap-3.5 group shrink-0"
          aria-label="ERP Tech Pro Home"
        >
          <LogoEmblem size="sm" alt="ERP Tech Pro Logo" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-base xl:text-lg tracking-tight text-[#142029] whitespace-nowrap">
              ERP Tech <span className="text-emerald-600">Pro</span>
            </span>

          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="relative isolate hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#F6FBF8] border border-emerald-200 px-1.5 xl:px-2 py-1 xl:py-1.5 rounded-full">
          {NAV_LINKS.map((link) => {
            if (link.to === '/services') {
              return (
                <div
                  key={link.to}
                  className="static"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to="/services"
                    onClick={() => setServicesOpen(false)}
                    className={() =>
                      `relative inline-flex items-center gap-1 px-1.5 xl:px-3 py-1.5 rounded-full text-[11px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                        isServicesActive
                          ? 'text-white'
                          : 'text-[#1d2b36] hover:text-emerald-700'
                      }`
                    }
                  >
                    {isServicesActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-sm shadow-emerald-600/25 -z-10"
                      />
                    )}
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </NavLink>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-[calc(100%-4px)] pt-3 w-[min(940px,calc(100vw-2rem))] z-50"
                      >
                        <div className="rounded-3xl bg-white border border-emerald-100 shadow-[0_24px_60px_-15px_rgba(20,32,41,0.22)] p-4 max-h-[80vh] overflow-y-auto">
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            {SERVICES.map((svc) => {
                              const subItems = SUB_SERVICES.filter(
                                (s) => s.parentServiceId === svc.id
                              );
                              return (
                                <div
                                  key={svc.id}
                                  className="rounded-2xl bg-[#F8FCF9] border border-emerald-100/90 p-3 flex flex-col min-w-0"
                                >
                                  <Link
                                    to={`/services/${svc.id}`}
                                    onClick={() => setServicesOpen(false)}
                                    className="group/item flex items-center gap-2.5 pb-2.5 mb-2 border-b border-emerald-100 min-w-0"
                                  >
                                    <span className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0 group-hover/item:bg-gradient-to-br group-hover/item:from-[#8CC63F] group-hover/item:to-[#599318] group-hover/item:border-transparent group-hover/item:text-white transition-all duration-200">
                                      <ServiceIcon name={svc.icon} className="w-4 h-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-xs font-extrabold text-[#142029] group-hover/item:text-emerald-700 transition-colors truncate">
                                        {svc.title}
                                      </div>
                                      <div className="text-[10px] font-semibold text-emerald-700">
                                        {subItems.length} Sub-Pages
                                      </div>
                                    </div>
                                  </Link>

                                  <div className="space-y-0.5 flex-1">
                                    {subItems.map((sub) => (
                                      <Link
                                        key={sub.id}
                                        to={`/services/${sub.id}`}
                                        onClick={() => setServicesOpen(false)}
                                        className="block px-2 py-1 rounded-lg text-[11px] font-semibold text-[#426053] hover:bg-white hover:text-emerald-700 transition-colors truncate"
                                        title={sub.title}
                                      >
                                        {sub.title}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="mt-3 pt-3 border-t border-emerald-100 flex items-center justify-between px-1">
                            <span className="text-[11px] font-semibold text-[#557365]">
                              4 Core Services &bull; {SUB_SERVICES.length} Dedicated Sub-Pages
                            </span>
                            <Link
                              to="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 hover:text-emerald-900"
                            >
                              View All Services
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-1.5 xl:px-3 py-1.5 rounded-full text-[11px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-[#1d2b36] hover:text-emerald-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-sm shadow-emerald-600/25 -z-10"
                      />
                    )}
                    {link.label}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:inline-block">
            <MagneticButton>
              <button
                onClick={() => onOpenQuote()}
                className="btn-shine inline-flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2 xl:py-2.5 rounded-xl bg-[#1d2b36] hover:bg-emerald-600 text-white text-[11.5px] xl:text-sm font-semibold shadow-md shadow-[#1d2b36]/15 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Get a Free Quote
                <ArrowUpRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-300 shrink-0" />
              </button>
            </MagneticButton>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-xl border border-emerald-200 bg-white flex items-center justify-center text-[#142029] hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Over Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation sidebar">
            {/* Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#142029]/60 backdrop-blur-sm"
            />

            {/* Right Slide-Over Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[min(320px,86%)] bg-white border-l border-emerald-100 shadow-2xl flex flex-col justify-between"
            >
              {/* Sidebar Top Bar: Brand Logo + Circular X Close Button */}
              <div className="px-5 py-4 border-b border-emerald-100 flex items-center justify-between gap-3 shrink-0">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 min-w-0"
                >
                  <LogoEmblem size="sm" alt="ERP Tech Pro Logo" />
                  <span className="font-display font-extrabold text-base tracking-tight text-[#142029] truncate">
                    ERP Tech <span className="text-emerald-600">Pro</span>
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full border border-emerald-200 bg-[#F8FCF9] hover:bg-emerald-50 text-[#142029] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Navigation Links */}
              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                {NAV_LINKS.map((link) => {
                  if (link.to === '/services') {
                    return (
                      <div key={link.to} className="space-y-1">
                        <div
                          className={`flex items-center justify-between gap-2 rounded-xl transition-colors ${
                            isServicesActive
                              ? 'bg-emerald-600 text-white'
                              : 'text-[#142029] hover:bg-emerald-50'
                          }`}
                        >
                          <NavLink
                            to={link.to}
                            onClick={() => setMobileOpen(false)}
                            className="flex-1 px-3.5 py-2.5 text-sm font-bold"
                          >
                            {link.label}
                          </NavLink>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            aria-label="Toggle Services sub-menu"
                            className={`mr-2 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                              isServicesActive
                                ? 'text-white hover:bg-white/15'
                                : 'text-[#426053] hover:bg-emerald-100/70'
                            }`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                mobileServicesOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-1 mb-2 ml-2 pl-2.5 space-y-1.5 border-l-2 border-emerald-200">
                                {SERVICES.map((svc) => {
                                  const isExpanded = mobileExpandedService === svc.id;
                                  const subItems = SUB_SERVICES.filter(
                                    (s) => s.parentServiceId === svc.id
                                  );
                                  return (
                                    <div
                                      key={svc.id}
                                      className="rounded-xl border border-emerald-100 bg-[#F8FCF9] overflow-hidden"
                                    >
                                      <div className="flex items-center justify-between gap-2 px-2.5 py-2 min-w-0">
                                        <Link
                                          to={`/services/${svc.id}`}
                                          onClick={() => setMobileOpen(false)}
                                          className="flex items-center gap-2 min-w-0 flex-1 text-xs font-extrabold text-[#142029] hover:text-emerald-700"
                                        >
                                          <ServiceIcon
                                            name={svc.icon}
                                            className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                                          />
                                          <span className="truncate">{svc.title}</span>
                                        </Link>
                                        {subItems.length > 0 && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setMobileExpandedService(isExpanded ? '' : svc.id)
                                            }
                                            aria-label={`Toggle ${svc.title} sub-services`}
                                            className="w-6 h-6 rounded-md bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 flex items-center justify-center shrink-0 cursor-pointer"
                                          >
                                            {isExpanded ? (
                                              <Minus className="w-3 h-3" />
                                            ) : (
                                              <Plus className="w-3 h-3" />
                                            )}
                                          </button>
                                        )}
                                      </div>

                                      {isExpanded && subItems.length > 0 && (
                                        <div className="px-2 pb-2 pt-1 space-y-0.5 bg-white border-t border-emerald-100">
                                          {subItems.map((sub) => (
                                            <Link
                                              key={sub.id}
                                              to={`/services/${sub.id}`}
                                              onClick={() => setMobileOpen(false)}
                                              className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#426053] hover:bg-emerald-50 hover:text-emerald-700 transition-colors truncate"
                                            >
                                              {sub.title}
                                            </Link>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-emerald-600 text-white'
                            : 'text-[#142029] hover:bg-emerald-50 hover:text-emerald-700'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  );
                })}
              </nav>

              {/* Sidebar Pinned Footer Actions: WhatsApp Pill + Primary CTA Pill */}
              <div className="p-5 border-t border-emerald-100 bg-[#F8FCF9] space-y-2.5 shrink-0">
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 rounded-full border border-emerald-200 bg-white hover:bg-emerald-50 text-[#142029] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="btn-shine w-full py-3 rounded-full bg-gradient-to-r from-[#8CC63F] via-[#72B325] to-[#599318] hover:shadow-lg text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25 cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4 text-emerald-100" />
                  Get a Free Quote
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
