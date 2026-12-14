import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled
        ? 'glass-nav border-b border-emerald-900/10 shadow-[0_8px_30px_rgba(29,43,54,0.07)] py-2.5'
        : 'bg-white/75 backdrop-blur-md border-b border-transparent py-3.5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label="ERP Tech Pro Home"
        >
          <img
            src="/logo.png"
            alt="ERP Tech Pro Logo"
            className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-400/50 shadow-md shadow-emerald-600/15 group-hover:scale-105 transition-transform bg-[#243442]"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-lg tracking-tight text-[#142029]">
              ERP Tech <span className="text-emerald-600">Pro</span>
            </span>

          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-emerald border border-emerald-600/15 px-2 py-1.5 rounded-full">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative px-2.5 xl:px-3 py-1.5 rounded-full text-[12.5px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${isActive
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
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1d2b36] hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#1d2b36]/15 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Get a Free Quote
            <ArrowUpRight className="w-4 h-4 text-emerald-300" />
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-xl border border-emerald-200 bg-white flex items-center justify-center text-[#142029] hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-emerald-100"
          >
            <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${isActive
                      ? 'bg-emerald-600 text-white'
                      : 'text-[#1d2b36] hover:bg-emerald-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-lg shadow-emerald-600/20 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                Get a Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
