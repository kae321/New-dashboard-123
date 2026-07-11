import { useState } from "react";
import { Member } from "../../types";
import { AlertCircle, Instagram, Facebook, Linkedin, HelpCircle, Check, Eye, Heart, MessageCircle } from "lucide-react";

interface MarketingProps {
  activeMember: Member;
  selectedEntity: string;
}

export default function Marketing({ activeMember, selectedEntity }: MarketingProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Keep state for approval items to simulate real interactive reviews
  const [approvals, setApprovals] = useState([
    {
      id: "app1",
      thumb: "🖼",
      title: '"Admissions Open 2026-27" carousel — Slide 1/4',
      caption: "Applications for the 2026-27 batch are now open at Ggenwin Kidz! Limited seats across all age groups. Book your school tour today.",
      hashtags: "#admissionsopen2026 #preschoolthane #ggenwinkidz",
      meta: "Today, 6:00 PM · Instagram",
      status: "pending",
      platform: "Instagram"
    },
    {
      id: "app2",
      thumb: "🎬",
      title: 'Reel — "A day at Ggenwin Kidz"',
      caption: "From morning circle time to afternoon story hour — a glimpse into a real day at Ggenwin Kidz.",
      hashtags: "#adayinschool #preschoollife #ggenwinkidz",
      meta: "Tomorrow, 5:30 PM · Instagram Reels",
      status: "pending",
      platform: "Instagram"
    },
    {
      id: "app3",
      thumb: "💬",
      title: 'LinkedIn post — "What CAT prep taught me about focus"',
      caption: "Six months into CAT prep alongside running two businesses, the biggest lesson isn't about quant tricks — it's about protecting 90 minutes a day like it's a client meeting.",
      hashtags: "#catprep #personalbrand #entrepreneurship",
      meta: "Tomorrow, 9:00 AM · LinkedIn",
      status: "pending",
      platform: "LinkedIn"
    }
  ]);

  const handleApprove = (id: string, status: "approved" | "rejected") => {
    setApprovals(approvals.map(app => app.id === id ? { ...app, status } : app));
  };

  const pendingApprovals = approvals.filter(app => app.status === "pending");

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Marketing Command Center
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Omnichannel outreach, content approval workflow, and campaign performance dashboards.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-[#8A81E0]/10 text-[#8A81E0] font-bold px-2.5 py-1 rounded-full border border-[#8A81E0]/10">
            Admissions Season Open
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "overview", label: "Overview" },
          { id: "social", label: "Social Performance" },
          { id: "approval", label: "Content Approval" },
          { id: "ads", label: "Ads & Campaigns" },
          { id: "funnel", label: "Funnel & Traffic" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap cursor-pointer transition-all border-b-2 -mb-0.5 ${
              activeTab === tab.id
                ? "border-brand-ochre text-neutral-900 dark:text-neutral-100 font-bold"
                : "border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-350"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          {/* Top Row: AI daily briefing, circular metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-3">
                AI Marketing Insights
              </span>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Ggenwin Kidz Instagram reach has surged by <strong className="text-[#5FA98A] font-bold">31% this admissions season</strong>, with carousels maintaining their position as the highest-engagement format. Facebook Ads CPL has climbed by 18% as local preschool keyword competition intensifies, but remains highly efficient. We recommend shifting ₹8,000 from Google Search Ads into high-performing Facebook retargeting campaigns to capture high-intent site visitors.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
                Conversion Metrics
              </span>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-neutral-500">Facebook CPC</span>
                  <span className="font-mono text-neutral-850 dark:text-neutral-200">₹8.40</span>
                </div>
                <div className="flex justify-between text-xs font-semibold border-t border-neutral-100 dark:border-neutral-850 pt-2">
                  <span className="text-neutral-500">Blended Ad ROAS</span>
                  <span className="font-mono text-neutral-850 dark:text-neutral-200">3.4x</span>
                </div>
                <div className="flex justify-between text-xs font-semibold border-t border-neutral-100 dark:border-neutral-850 pt-2">
                  <span className="text-neutral-500">Admissions Target</span>
                  <span className="font-mono text-[#5FA98A]">168 booked of 200</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Platform Performance Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Instagram className="w-5 h-5 text-pink-500 shrink-0" />
                <span className="font-bold text-sm text-neutral-800 dark:text-neutral-250">Instagram</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Followers</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">18.2K</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Avg Engagement</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">7.1%</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Facebook className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="font-bold text-sm text-neutral-800 dark:text-neutral-250">Facebook</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Followers</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">14.6K</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Avg Engagement</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">3.8%</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Linkedin className="w-5 h-5 text-blue-700 shrink-0" />
                <span className="font-bold text-sm text-neutral-800 dark:text-neutral-250">LinkedIn</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Followers</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">4.1K</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Avg Engagement</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">6.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: CONTENT APPROVAL QUEUE */}
      {activeTab === "approval" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs space-y-4">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              Queued for Approval — GoHighLevel Automated Intake
            </span>

            {pendingApprovals.length > 0 ? (
              pendingApprovals.map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-xl border border-neutral-150 dark:border-neutral-800/80 bg-neutral-50/20 dark:bg-neutral-900 flex gap-4"
                >
                  <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-800 rounded-lg flex items-center justify-center shrink-0 border border-neutral-200/40 dark:border-neutral-800/40 font-serif text-xl">
                    {app.thumb}
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div>
                      <h4 className="font-sans font-bold text-xs text-neutral-900 dark:text-neutral-100 leading-snug">
                        {app.title}
                      </h4>
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block font-semibold mt-0.5">
                        {app.meta}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed bg-white/40 dark:bg-neutral-950/40 p-2.5 rounded-lg border border-neutral-200/10 dark:border-neutral-800/10">
                      {app.caption}
                    </p>
                    <span className="text-[10.5px] font-mono text-brand-ochre block">
                      {app.hashtags}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => handleApprove(app.id, "approved")}
                      className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-[#5FA98A] hover:bg-[#499471] text-neutral-950 transition-colors cursor-pointer text-center"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleApprove(app.id, "rejected")}
                      className="text-[11px] font-bold px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-850 hover:bg-neutral-200 dark:hover:bg-neutral-750 text-neutral-600 dark:text-neutral-400 transition-colors cursor-pointer text-center"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-neutral-500 font-medium">
                No pending content approvals in queue! All caught up.
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              AI Content Pipeline Map
            </span>
            <div className="space-y-4 text-xs font-sans">
              <div className="flex gap-2">
                <div className="w-5 h-5 rounded-full bg-[#5FA98A]/10 text-[#5FA98A] flex items-center justify-center font-bold text-[10px]">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-250">Creative Generation</h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block mt-0.5">
                    Multi-modal copy + assets drafted via AI model.
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-5 h-5 rounded-full bg-[#5FA98A]/10 text-[#5FA98A] flex items-center justify-center font-bold text-[10px]">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-250">GHL Webhook Dispatch</h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block mt-0.5">
                    Content pushed directly to GoHighLevel scheduling pool.
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-ochre/15 text-brand-ochre flex items-center justify-center font-bold text-[10px]">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-neutral-850 dark:text-neutral-100">Review &amp; Sign-off</h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block mt-0.5">
                    Hubcapsule displays approvals queue for manual context override.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: ADS & CAMPAIGNS */}
      {activeTab === "ads" && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl shadow-xs overflow-hidden">
            <div className="p-5 border-b border-neutral-100 dark:border-neutral-850">
              <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                Active Admissions Campaigns — Performance Table
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-neutral-50/50 dark:bg-neutral-900/50 border-b border-neutral-150 dark:border-neutral-800 text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-wider">
                    <th className="px-5 py-3">Campaign Name</th>
                    <th className="px-5 py-3">Platform</th>
                    <th className="px-5 py-3">Spend</th>
                    <th className="px-5 py-3">Leads</th>
                    <th className="px-5 py-3">Cost per Lead</th>
                    <th className="px-5 py-3">Ad ROAS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-150 dark:divide-neutral-800">
                  {[
                    { name: "Admissions Open 2026-27", plat: "Facebook Ads", spend: "₹48,000", leads: 338, cpl: "₹142", roas: "3.4x" },
                    { name: "Preschool Awareness Thane", plat: "Google Search", spend: "₹22,000", leads: 96, cpl: "₹229", roas: "2.6x" },
                    { name: "Retargeting Campaign", plat: "Facebook Ads", spend: "₹9,000", leads: 61, cpl: "₹148", roas: "3.4x" }
                  ].map((c, i) => (
                    <tr key={i} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-850/20 transition-colors">
                      <td className="px-5 py-3.5 font-bold text-neutral-800 dark:text-neutral-250">{c.name}</td>
                      <td className="px-5 py-3.5 text-neutral-500">{c.plat}</td>
                      <td className="px-5 py-3.5 font-mono text-neutral-500">{c.spend}</td>
                      <td className="px-5 py-3.5 font-mono text-neutral-500">{c.leads}</td>
                      <td className="px-5 py-3.5 font-mono font-bold text-neutral-800 dark:text-neutral-200">{c.cpl}</td>
                      <td className="px-5 py-3.5 font-mono text-[#5FA98A] font-bold">{c.roas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: FUNNEL & TRAFFIC */}
      {activeTab === "funnel" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Preschool Funnel Conversion Flow
            </span>
            <div className="space-y-3.5">
              {[
                { label: "Impressions", count: "84,200", percentage: 100 },
                { label: "Clicks", count: "1,770", percentage: 62 },
                { label: "Landing Page Visits", count: "1,540", percentage: 48 },
                { label: "Leads (Form Fills)", count: "495", percentage: 22 },
                { label: "Tours Booked", count: "168", percentage: 10 }
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="w-36 font-sans text-xs text-neutral-500 font-bold shrink-0">{step.label}</span>
                  <div className="flex-1 bg-neutral-100 dark:bg-neutral-800 h-9 rounded-xl overflow-hidden relative">
                    <div
                      className="h-full bg-linear-to-r from-brand-yellow to-brand-ochre rounded-xl flex items-center px-4 font-mono font-bold text-neutral-950 text-xs shadow-xs"
                      style={{ width: `${step.percentage}%` }}
                    >
                      {step.count}
                    </div>
                  </div>
                  <span className="w-12 text-right font-mono font-semibold text-neutral-400 text-xs shrink-0">{step.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Traffic Acquisition
            </span>
            <div className="space-y-3 font-sans">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-500">Paid Social Ads</span>
                <span className="font-mono text-neutral-800 dark:text-neutral-200">38%</span>
              </div>
              <div className="flex justify-between text-xs border-t border-neutral-100 dark:border-neutral-850 pt-2.5">
                <span className="text-neutral-500">Organic Social &amp; Reels</span>
                <span className="font-mono text-neutral-800 dark:text-neutral-200">26%</span>
              </div>
              <div className="flex justify-between text-xs border-t border-neutral-100 dark:border-neutral-850 pt-2.5">
                <span className="text-neutral-500">Direct &amp; Word-of-mouth</span>
                <span className="font-mono text-[#5FA98A] font-bold">20%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Marketing Command Center — GHL sandbox. Connect live API keys to activate tracking.
      </footer>
    </div>
  );
}
