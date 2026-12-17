import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import { AuroraBackdrop, BlogAnimatedVisual, TiltCard } from '../components/MotionPrimitives';
import { BLOG_POSTS, SERVICES } from '../data/siteData';

const BLOG_CATEGORIES = ['All', ...SERVICES.map((svc) => svc.title)];

export default function Blog({ onOpenQuote }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = BLOG_POSTS.filter((post) =>
    activeCategory === 'All' ? true : post.category === activeCategory
  );

  return (
    <>
      <SEO
        title="Blog"
        description="Read practical insights from ERP Tech Pro (www.gurudesi.com) on Website Design, Software Development, Website SEO, and Application Development."
      />

      {/* Hero Header */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              Insights &amp; Articles
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Practical Insights on Web, Software &amp;{' '}
              <span className="text-gradient-emerald">SEO Growth.</span>
            </h1>
            <p className="mt-5 max-w-full text-base sm:text-lg xl:whitespace-nowrap text-[#426053] leading-relaxed">
              Practical guides from our Roorkee &amp; Saharanpur teams on Website Design,
              Software Development, Website SEO, and Application Development.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {BLOG_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#294639] border border-emerald-200/80 hover:border-emerald-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-cat-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-emerald-600 shadow-md shadow-emerald-600/20"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 Blog Posts Grid */}
      <section className="py-10 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, idx) => (
                <motion.article
                  layout
                  key={post.id}
                  initial={{ opacity: 0, y: 22, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <TiltCard className="group card-shine h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 overflow-hidden flex flex-col justify-between hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/6">
                  <div>
                    {/* Content-Matched Animated Cover Illustration */}
                    <BlogAnimatedVisual post={post} />

                    <div className="p-6 pb-0">
                      <h2 className="text-lg sm:text-xl font-bold text-[#142029] group-hover:text-emerald-700 transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#426053] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-4 mt-4 border-t border-emerald-100 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#142029] truncate">{post.author}</p>
                      <p className="text-[11px] text-[#557365] truncate">{post.authorRole}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="btn-shine inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#142029] hover:bg-emerald-600 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer"
                    >
                      Read More
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                  </TiltCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-[#142029]/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border border-emerald-100 shadow-2xl overflow-hidden my-auto"
            >
              <div className="bg-mesh-emerald px-6 sm:px-8 py-6 text-white relative">
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close article"
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-200 mb-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-400/20 text-emerald-300 font-bold">
                    {selectedPost.category}
                  </span>
                </div>
                <h3 id="blog-modal-title" className="text-xl sm:text-2xl font-extrabold pr-8">
                  {selectedPost.title}
                </h3>
                <p className="mt-2 text-xs text-emerald-100/80 inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  By {selectedPost.author} — {selectedPost.authorRole}
                </p>
              </div>

              <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-5">
                {selectedPost.image && (
                  <div className="rounded-2xl overflow-hidden border border-emerald-100 aspect-video bg-[#142029]">
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="space-y-4 text-sm sm:text-base text-[#334f42] leading-relaxed">
                  {selectedPost.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#F8FCF9] border border-emerald-100 p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    Key Takeaways
                  </h4>
                  <ul className="space-y-2">
                    {selectedPost.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#1e3a2e]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-emerald-100 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPost(null);
                      onOpenQuote();
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
                  >
                    Get Free Consultation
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
