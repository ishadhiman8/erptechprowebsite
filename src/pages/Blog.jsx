import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { AuroraBackdrop, TiltCard } from '../components/MotionPrimitives';
import { BLOG_POSTS } from '../data/siteData';

export default function Blog() {

  return (
    <>
      <SEO
        title="Blog"
        description="Practical articles from ERP Tech Pro (Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667) on Website Design, Custom Software, Website SEO & Mobile Apps."
        keywords={['Web Design Blog Roorkee', 'SEO Tips Roorkee Uttarakhand']}
        image="/images/service-website-seo.jpg"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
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
        </div>
      </section>

      {/* 9 Blog Posts Grid */}
      <section className="py-10 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BLOG_POSTS.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="h-full min-w-0"
              >
                  <TiltCard className="group card-shine h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 overflow-hidden flex flex-col justify-between hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/6">
                    <div>
                      {/* Content-Matched Real Studio Photography */}
                      <Link
                        to={`/blog/${post.id}`}
                        className="block relative aspect-video overflow-hidden bg-[#142029]"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className="animate-hero-pan w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142029]/65 via-transparent to-transparent" />
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-emerald-600/95 backdrop-blur-sm text-white text-[11px] font-bold shadow-sm">
                          {post.category}
                        </span>
                      </Link>

                      <div className="p-6 pb-0">
                        <h2 className="text-lg sm:text-xl font-bold text-[#142029] group-hover:text-emerald-700 transition-colors leading-snug">
                          <Link to={`/blog/${post.id}`}>{post.title}</Link>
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
                      <Link
                        to={`/blog/${post.id}`}
                        className="btn-shine inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#142029] hover:bg-emerald-600 text-white text-xs font-bold transition-colors shrink-0"
                      >
                        Read More
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </TiltCard>
                </motion.article>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
