import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Users,
  Briefcase,
  Repeat,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  Reveal,
  SectionHeader,
  ServiceIcon,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SERVICES } from '../data/siteData';

const ENGAGEMENT_MODELS = [
  {
    icon: Briefcase,
    title: 'Fixed-Scope Milestone Delivery',
    ideal: 'Ideal for Website Design & defined Software builds',
    desc: 'Clear upfront scope, locked deliverables, and weekly sprint demos with predictable milestones.',
  },
  {
    icon: Users,
    title: 'Dedicated Engineering Pod',
    ideal: 'Ideal for Software Development & Application Development',
    desc: 'Collaborate directly with our in-house web, software, and mobile app developers.',
  },
  {
    icon: Repeat,
    title: 'Ongoing SEO & Support Retainer',
    ideal: 'Ideal for Website SEO & ongoing digital support',
    desc: 'Continuous search ranking improvements, updates, backups, and priority technical support.',
  },
];

export default function Services({ onOpenQuote }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }, [hash]);

  return (
    <>
      <SEO
        title="Services"
        description="Explore ERP Tech Pro's 4 core services at www.gurudesi.com: Website Design, Software Development, Website SEO, and Application Development."
      />

      {/* Hero */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-full">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              4 Core Services
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.65rem] lg:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
              Focused Digital Services for{' '}
              <span className="text-gradient-emerald">Institutions &amp; Businesses.</span>
            </h1>
            <p className="mt-5 max-w-full text-base sm:text-lg lg:whitespace-nowrap text-[#426053] leading-relaxed">
              ERP Tech Pro specializes in Website Design, Software Development, Website SEO, and
              Application Development.
            </p>
          </div>



        </div>
      </section>

      {/* Detailed 4 Services */}
      <section className="py-6 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-28 rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-6 sm:p-9 lg:p-10 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 transition-all"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                        <ServiceIcon name={service.icon} className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full">
                        {String(index + 1).padStart(2, '0')} • {service.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#557365]">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        Typical Timeline: {service.timeline}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142029]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#426053] leading-relaxed">
                      {service.fullDesc}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {service.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-lg bg-white border border-emerald-200/70 text-xs font-mono font-semibold text-[#1b3a2d]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-white border border-emerald-100 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-emerald-50">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#557365]">
                          Key Deliverables
                        </span>
                        <span className="text-xs font-extrabold text-emerald-700">
                          {service.metric}
                        </span>
                      </div>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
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

                    <button
                      onClick={() => onOpenQuote(service.title)}
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#142029] hover:bg-emerald-700 text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      Get Quote for {service.title.split(' ')[0]}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-10 bg-[#F6FBF8] border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <SectionHeader
            eyebrow="Flexible Collaboration"
            title="Engagement Models Tailored"
            highlight="to Your Roadmap"
            description="Choose the partnership structure that aligns with your stage, internal team, and speed requirements."
          />

          <StaggerGrid className="grid lg:grid-cols-3 gap-7">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.title}>
                <div className="h-full rounded-3xl bg-white border border-emerald-100 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <model.icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#142029] leading-snug">
                        {model.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-bold text-emerald-700">{model.ideal}</p>
                    <p className="mt-3 text-sm text-[#426053] leading-relaxed">{model.desc}</p>
                  </div>
                  <button
                    onClick={() => onOpenQuote()}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                  >
                    Discuss This Model
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
