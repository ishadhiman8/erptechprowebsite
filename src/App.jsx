import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import { FloatingWhatsApp, ScrollProgressBar } from './components/MotionPrimitives';
import { COMPANY } from './data/siteData';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const Technologies = lazy(() => import('./pages/Technologies'));
const Process = lazy(() => import('./pages/Process'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center pt-24">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-3 border-emerald-200 border-t-emerald-600 animate-spin" />
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
          Loading
        </span>
      </div>
    </div>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  const handleOpenQuote = (serviceTitle = '') => {
    setPreselectedService(serviceTitle);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#142029]">
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="flex-1 overflow-x-clip">
        <div key={pathname} className="page-enter">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home onOpenQuote={handleOpenQuote} />} />
              <Route path="/about" element={<About onOpenQuote={handleOpenQuote} />} />
              <Route path="/services" element={<Services onOpenQuote={handleOpenQuote} />} />
              <Route path="/services/:serviceId" element={<ServiceDetail onOpenQuote={handleOpenQuote} />} />
              <Route path="/projects" element={<Projects onOpenQuote={handleOpenQuote} />} />
              <Route path="/technologies" element={<Technologies onOpenQuote={handleOpenQuote} />} />
              <Route path="/process" element={<Process onOpenQuote={handleOpenQuote} />} />
              <Route path="/blog" element={<Blog onOpenQuote={handleOpenQuote} />} />
              <Route path="/blog/:slug" element={<BlogDetail onOpenQuote={handleOpenQuote} />} />
              <Route path="/faq" element={<Faq onOpenQuote={handleOpenQuote} />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </main>

      <Footer onOpenQuote={handleOpenQuote} />

      <FloatingWhatsApp href={COMPANY.whatsapp} />

      <QuoteModal
        key={preselectedService || 'default'}
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        preselectedService={preselectedService}
      />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
