import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  AuroraBackdrop,
  Reveal,
  SectionHeader,
  ServiceIcon,
  TiltCard,
} from '../components/MotionPrimitives';
import { BLOG_POSTS, COMPANY, SERVICES } from '../data/siteData';

export default function BlogDetail({ onOpenQuote }) {
  const { slug } = useParams();
  const postIndex = BLOG_POSTS.findIndex((p) => (p.slug || p.id) === slug);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : null;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const prevPost = BLOG_POSTS[(postIndex - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const nextPost = BLOG_POSTS[(postIndex + 1) % BLOG_POSTS.length];

  const matchingService =
    SERVICES.find((svc) => svc.title.toLowerCase() === post.category.toLowerCase()) || SERVICES[0];

  const relatedPosts = [
    ...BLOG_POSTS.filter((p) => p.id !== post.id && p.category === post.category),
    ...BLOG_POSTS.filter((p) => p.id !== post.id && p.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      <SEO
        title={post.title}
        description={`${post.excerpt} Insights by ERP Tech Pro, Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667.`}
        keywords={[post.title, post.category, `${post.category} in Roorkee`, 'ERP Tech Pro Roorkee']}
        image={post.image || '/logo.png'}
        type="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.id}` },
        ]}
        schema={{
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.image ? `https://www.gurudesi.com${post.image}` : 'https://www.gurudesi.com/logo.png',
          articleSection: post.category,
          author: {
            '@type': 'Person',
            name: post.author,
            jobTitle: post.authorRole,
          },
          publisher: { '@id': 'https://www.gurudesi.com/#localbusiness' },
        }}
      />

      {/* 1. Article Hero Banner with Breadcrumb */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden border-b border-emerald-100">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal dir="left" className="max-w-4xl">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#557365] mb-4"
            >
              <Link to="/" className="hover:text-emerald-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <Link to="/blog" className="hover:text-emerald-700 transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span className="text-emerald-700 font-bold truncate max-w-[240px] sm:max-w-md">
                {post.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-emerald-200 text-[#142029]">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                Roorkee &amp; Saharanpur
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-display text-[#142029] leading-[1.14] tracking-tight">
              {post.title}
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#426053] leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>

            <div className="mt-5 inline-flex items-center gap-3 rounded-2xl bg-white/95 border border-emerald-100 px-4 py-2.5 shadow-xs">
              <span className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs sm:text-sm font-extrabold text-[#142029]">{post.author}</p>
                <p className="text-[11px] font-medium text-[#557365]">{post.authorRole}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Article Body + Sticky Sidebar */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Main Article (lg:col-span-8) */}
            <article className="lg:col-span-8 min-w-0 space-y-8">
              {post.image && (
                <Reveal dir="up">
                  <div className="group relative rounded-3xl overflow-hidden border border-emerald-200/80 bg-[#142029] shadow-xl shadow-emerald-950/10 aspect-video">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142029]/45 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute left-4 bottom-4 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-extrabold text-[#142029] shadow-md">
                      {post.category}
                    </span>
                  </div>
                </Reveal>
              )}

              {/* Article Narrative Content */}
              <div className="rounded-3xl bg-white border border-emerald-100 p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <BookOpen className="w-4 h-4" />
                  In-Depth Overview
                </div>
                <div className="space-y-4 text-sm sm:text-base text-[#334f42] leading-relaxed">
                  {post.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Key Takeaways Box */}
              <div className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-8">
                <h2 className="text-lg sm:text-xl font-extrabold font-display text-[#142029] flex items-center gap-2.5 mb-4">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {post.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-white border border-emerald-100 p-4 text-xs sm:text-sm font-semibold text-[#1e3a2e]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Service Action Strip */}
              <div className="rounded-3xl bg-[#F5FBEE] border border-emerald-200/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white flex items-center justify-center shrink-0 shadow-md">
                    <ServiceIcon name={matchingService.icon} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#142029]">
                      Explore Our {matchingService.title} Service
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#426053] leading-relaxed">
                      {matchingService.shortDesc}
                    </p>
                  </div>
                </div>
                <Link
                  to={`/services/${matchingService.id}`}
                  className="btn-shine inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white text-xs font-extrabold shadow-md shrink-0 whitespace-nowrap"
                >
                  View Service
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Previous / Next Slug Navigation */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <Link
                  to={`/blog/${prevPost.id}`}
                  className="group min-w-0 rounded-2xl bg-[#F8FCF9] hover:bg-white border border-emerald-100 hover:border-emerald-300 p-4 flex items-center gap-3 transition-all"
                >
                  <span className="w-9 h-9 rounded-xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Previous Article
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-[#142029] truncate group-hover:text-emerald-700">
                      {prevPost.title}
                    </p>
                  </div>
                </Link>

                <Link
                  to={`/blog/${nextPost.id}`}
                  className="group min-w-0 rounded-2xl bg-[#F8FCF9] hover:bg-white border border-emerald-100 hover:border-emerald-300 p-4 flex items-center justify-between gap-3 text-right transition-all"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Next Article
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-[#142029] truncate group-hover:text-emerald-700">
                      {nextPost.title}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </article>

            {/* Right Sticky Sidebar (lg:col-span-4) */}
            <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-28 space-y-6">
              {/* Browse All Articles Box */}
              <div className="rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-3.5 px-1">
                  <h3 className="text-sm font-extrabold text-[#142029]">All Articles</h3>
                  <Link
                    to="/blog"
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1"
                  >
                    Back to Blog
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="space-y-1.5">
                  {BLOG_POSTS.map((item) => {
                    const isCurrent = item.id === post.id;
                    return (
                      <Link
                        key={item.id}
                        to={`/blog/${item.id}`}
                        className={`block px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                          isCurrent
                            ? 'bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white shadow-md shadow-emerald-600/20'
                            : 'bg-white border border-emerald-100 text-[#142029] hover:border-emerald-300 hover:text-emerald-700'
                        }`}
                      >
                        <span className="line-clamp-2 leading-snug">{item.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Dark Consultation CTA Card */}
              <div className="rounded-3xl bg-[#142029] text-white p-6 shadow-xl border border-emerald-900/50 space-y-4">
                <h3 className="text-lg font-extrabold leading-snug">
                  Need help with {post.category}?
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
                  Connect with our Roorkee or Saharanpur team for a free consultation and tailored
                  project estimate.
                </p>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(matchingService.title)}
                    className="btn-shine w-full py-3 rounded-full bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-emerald-600/25 hover:shadow-xl transition-all cursor-pointer"
                  >
                    Get Free Consultation
                  </button>

                  <a
                    href={COMPANY.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </a>
                </div>

                <div className="pt-2 flex items-center justify-center gap-2 text-xs font-mono font-bold text-emerald-200">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{COMPANY.phone}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Related Blog Posts */}
      <section className="py-12 lg:py-16 bg-[#F6FBF8] border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Keep Reading"
            title="Related"
            highlight="Insights"
            description="Explore more practical guides across Website Design, Software Development, Website SEO, and Application Development."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel, idx) => (
              <motion.article
                key={rel.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="min-w-0 h-full"
              >
                <TiltCard className="group card-shine h-full rounded-3xl bg-white border border-emerald-100 overflow-hidden flex flex-col justify-between hover:border-emerald-300 hover:shadow-xl">
                  <div>
                    <Link
                      to={`/blog/${rel.id}`}
                      className="block relative aspect-video overflow-hidden bg-[#142029]"
                    >
                      <img
                        src={rel.image}
                        alt={rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-600/95 text-white text-[10px] font-bold">
                        {rel.category}
                      </span>
                    </Link>

                    <div className="p-5 pb-0">
                      <h3 className="text-base font-extrabold text-[#142029] group-hover:text-emerald-700 transition-colors leading-snug">
                        <Link to={`/blog/${rel.id}`}>{rel.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs text-[#426053] line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-4 mt-3 border-t border-emerald-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#557365] truncate">
                      {rel.author}
                    </span>
                    <Link
                      to={`/blog/${rel.id}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 hover:text-emerald-900 shrink-0"
                    >
                      Read More
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
