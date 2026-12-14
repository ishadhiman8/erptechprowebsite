import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  Lock,
  MonitorCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export default function ProjectMockup({ type }) {
  if (type === 'fintech') {
    return (
      <div className="relative w-full h-56 rounded-2xl bg-gradient-to-br from-[#1b2b36] via-[#243442] to-[#142029] p-4 text-white overflow-hidden border border-emerald-400/20">
        <div className="flex items-center justify-between text-[11px] text-emerald-200/80 mb-3">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            BUSINESS WEB &amp; ENQUIRY PORTAL
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 font-semibold">
            SEO READY
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3">
          <div className="rounded-xl bg-white/8 border border-white/10 p-2.5">
            <p className="text-[10px] text-emerald-200/70">Mobile Score</p>
            <p className="text-sm font-bold mt-0.5">Responsive</p>
            <span className="text-[10px] text-emerald-400">All Devices</span>
          </div>
          <div className="rounded-xl bg-white/8 border border-white/10 p-2.5">
            <p className="text-[10px] text-emerald-200/70">Lead Capture</p>
            <p className="text-sm font-bold mt-0.5">WhatsApp</p>
            <span className="text-[10px] text-emerald-300">Instant Sync</span>
          </div>
          <div className="rounded-xl bg-white/8 border border-white/10 p-2.5">
            <p className="text-[10px] text-emerald-200/70">Visibility</p>
            <p className="text-sm font-bold mt-0.5">Google SEO</p>
            <span className="text-[10px] text-emerald-400">Indexed</span>
          </div>
        </div>

        {/* SVG Sparkline bars */}
        <div className="rounded-xl bg-white/6 border border-white/10 p-3 flex items-end justify-between gap-1.5 h-20">
          {[38, 52, 46, 68, 60, 82, 74, 92, 86, 100].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-500/40 to-emerald-300"
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'ecommerce') {
    return (
      <div className="relative w-full h-56 rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-emerald-100/70 p-4 overflow-hidden border border-emerald-200/80">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-[#142029]">DIGITAL SHOWROOM UI</span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-semibold">
            <TrendingUp className="w-3 h-3" /> Fast Load
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3 h-36">
          <div className="col-span-7 rounded-xl bg-white border border-emerald-100 p-3 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-emerald-700 font-bold">
                Service Showcase
              </span>
              <h5 className="text-sm font-bold text-[#142029] mt-0.5">
                Responsive Catalog &amp; Leads
              </h5>
              <p className="text-[11px] text-[#557365] mt-0.5">Direct WhatsApp • Enquiry Form</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-emerald-50">
              <span className="text-xs font-extrabold text-emerald-700">Brand Trust UI</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#142029] text-white text-[10px] font-semibold">
                Enquire Now
              </span>
            </div>
          </div>

          <div className="col-span-5 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-3 text-white flex flex-col justify-between">
            <Sparkles className="w-5 h-5 text-emerald-200" />
            <div>
              <p className="text-[10px] text-emerald-100/80">Local SEO Reach</p>
              <p className="text-lg font-extrabold">Page 1 Ready</p>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-4/5 bg-emerald-300 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mobile') {
    return (
      <div className="relative w-full h-56 rounded-2xl bg-gradient-to-br from-[#ecf9f2] via-white to-[#d7f5e6] p-4 overflow-hidden border border-emerald-200/80 flex items-center justify-center gap-4">
        {/* Phone Frame */}
        <div className="w-40 h-48 rounded-2xl bg-[#142029] p-2 shadow-xl border border-emerald-900/20 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[9px] text-emerald-300 px-1">
            <span>SCHOOL PORTAL</span>
            <span className="inline-flex items-center gap-1">
              <Lock className="w-2.5 h-2.5" /> SSL
            </span>
          </div>
          <div className="rounded-xl bg-emerald-900/60 border border-emerald-500/30 p-2">
            <div className="flex items-center gap-1.5 mb-1">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-bold">Admissions Open</span>
            </div>
            <p className="text-[9px] text-emerald-100/75">Notice Board &amp; Circulars</p>
          </div>
          <div className="rounded-xl bg-white/10 p-2 flex items-center justify-between">
            <div>
              <p className="text-[9px] text-emerald-200/70">Parent Access</p>
              <p className="text-xs font-bold">Mobile Ready</p>
            </div>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        <div className="hidden sm:flex flex-col gap-2.5 max-w-[155px]">
          <div className="rounded-xl bg-white p-2.5 border border-emerald-100 shadow-sm">
            <p className="text-[10px] text-[#557365] font-medium">Campus Modules</p>
            <p className="text-sm font-extrabold text-emerald-700">Notices &amp; Fees</p>
          </div>
          <div className="rounded-xl bg-white p-2.5 border border-emerald-100 shadow-sm">
            <p className="text-[10px] text-[#557365] font-medium">Compatibility</p>
            <p className="text-sm font-extrabold text-[#142029]">Mobile &amp; Desktop</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'erp') {
    return (
      <div className="relative w-full h-56 rounded-2xl bg-gradient-to-br from-[#1c2c38] to-[#24392c] p-4 text-white overflow-hidden border border-emerald-400/20">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
            <MonitorCheck className="w-4 h-4" /> ERP &amp; BUSINESS SYSTEMS
          </span>
          <span className="text-[10px] font-mono text-emerald-200/80">CLOUD SYNC</span>
        </div>
        <div className="space-y-2">
          {[
            { route: 'Admissions & Records', status: 'Automated', pct: '100%' },
            { route: 'Attendance & Tally Sync', status: 'Real-Time', pct: 'Live' },
            { route: 'WhatsApp & SMS Alerts', status: 'DLT Ready', pct: 'Active' },
          ].map((row) => (
            <div
              key={row.route}
              className="rounded-xl bg-white/8 border border-white/10 px-3 py-2 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold">{row.route}</p>
                <p className="text-[10px] text-emerald-300">{row.status}</p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-300">{row.pct}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Education / Institute / Landing fallback UI preview
  return (
    <div className="relative w-full h-56 rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-emerald-100/60 p-4 overflow-hidden border border-emerald-200/80 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
          {type === 'design' ? 'Education & SEO Portal' : 'Institute Web Platform'}
        </span>
        <ArrowUpRight className="w-4 h-4 text-emerald-700" />
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-2">
        <div className="rounded-xl bg-white border border-emerald-100 p-3 shadow-sm">
          <p className="text-[10px] text-[#557365]">
            {type === 'design' ? 'Course & Batch UI' : 'Student Portal'}
          </p>
          <p className="text-base font-extrabold text-[#142029]">
            {type === 'design' ? 'Lead Capture' : 'Admissions'}
          </p>
        </div>
        <div className="rounded-xl bg-emerald-600 text-white p-3 shadow-sm">
          <p className="text-[10px] text-emerald-100">
            {type === 'design' ? 'Google Ranking' : 'Online Presence'}
          </p>
          <p className="text-base font-extrabold">{type === 'design' ? 'Local SEO' : 'Responsive'}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold">
        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        Mobile-Friendly • SEO-Ready • Fast Loading
      </div>
    </div>
  );
}
