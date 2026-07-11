import { useState, useEffect } from "react";
import { Member, KPI, ScheduleEvent, ApprovalItem, HealthScore, ProgressMetric, Habit } from "../../types";
import { KPIS, SCHEDULE_EVENTS, APPROVAL_ITEMS, HEALTH_SCORES, PROGRESS_METRICS, HABITS } from "../../data";
import { Sparkles, Calendar, CheckSquare, Clock, MapPin, AlertCircle, Play, UserCheck, ShieldAlert, Award, FileText } from "lucide-react";

interface OverviewProps {
  activeMember: Member;
  selectedEntity: string;
}

export default function Overview({ activeMember, selectedEntity }: OverviewProps) {
  const [timeStr, setTimeStr] = useState("");
  const [tasks, setTasks] = useState([
    { id: "ot1", text: "Submit Ggenwin Kidz GST return", done: true, entity: "ggenwin_kidz" },
    { id: "ot2", text: "Export CAT mock #14 analysis", done: false, entity: "personal" },
    { id: "ot3", text: "Renew Sherille domain SSL", done: false, entity: "client_work" },
    { id: "ot4", text: "Half-marathon training — long run", done: false, entity: "personal" }
  ]);

  // Update dynamic clock in standard local timezone
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // 1. FILTERING DATA BASED ON MEMBER PERMISSIONS & SELECTED ENTITY
  // Filter KPIs
  const memberKPIs = KPIS.filter(k => k.ownerMemberId === activeMember.id);
  const filteredKPIs = selectedEntity === "all" 
    ? memberKPIs 
    : memberKPIs.filter(k => k.companyId === selectedEntity);

  // Filter Schedule
  const memberEvents = SCHEDULE_EVENTS.filter(e => e.ownerMemberId === activeMember.id);
  const filteredEvents = selectedEntity === "all"
    ? memberEvents
    : memberEvents.filter(e => e.entityId === selectedEntity);

  // Filter Approvals
  const memberApprovals = APPROVAL_ITEMS.filter(a => a.ownerMemberId === activeMember.id);
  const filteredApprovals = selectedEntity === "all"
    ? memberApprovals
    : memberApprovals.filter(a => a.companyId === selectedEntity);

  // Filter Health Scores
  const filteredHealth = HEALTH_SCORES.filter(h => h.ownerMemberId === activeMember.id);

  // Filter Progress Metrics
  const filteredProgress = PROGRESS_METRICS.filter(p => p.ownerMemberId === activeMember.id);

  // Filter Habits
  const filteredHabits = HABITS.filter(h => h.ownerMemberId === activeMember.id);

  // Filter Tasks
  const filteredTasks = selectedEntity === "all"
    ? tasks
    : tasks.filter(t => t.entity === selectedEntity);

  // 2. PERSONALIZED AI DAILY BRIEFINGS BY MEMBER
  const getBriefingText = () => {
    if (activeMember.id === "krishna") {
      return (
        <p className="font-sans text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
          Consolidated cash position across your 4 active entities is <strong className="text-neutral-900 dark:text-neutral-100 font-bold">healthy at ₹18.4L</strong> (up 4.2% MTD), but the Prolite payroll batch needs action before EOD to meet SLA. Ggenwin Kidz admission posts are outperforming last season by <strong className="text-brand-ochre font-bold">31% engagement</strong>—the carousel format continues to lead. Your CAT prep streak broke yesterday after 12 days; consider shifting study to early mornings to sustain momentum.
        </p>
      );
    } else if (activeMember.id === "biju") {
      return (
        <p className="font-sans text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
          Hi Biju, cash position for Ggenwin Kidz and your linked accounts remains <strong className="text-neutral-900 dark:text-neutral-100 font-bold">stable at ₹12.1L</strong>. The Prolite payroll batch is pending final verification before release. Ggenwin Kidz admissions are tracking <strong className="text-brand-ochre font-bold">8% above budget</strong> this week, with strong offline walk-ins. Your run streak is solid at 11 days—today&apos;s push day is on track.
        </p>
      );
    } else {
      // Sharmila
      return (
        <p className="font-sans text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
          Hi Sharmila, your shared Ggenwin Kidz and Irisello accounts show a total <strong className="text-neutral-900 dark:text-neutral-100 font-bold">surplus of ₹14.8L</strong>. Admission enquiries are outstanding, up 31% with high digital reach. Irisello subscription metrics are matching our baseline target, but staging environment cloud expenses are running <strong className="text-brand-red-light font-bold">12% over plan</strong>. Today&apos;s core Pilates class is blocked at 6:30 PM.
        </p>
      );
    }
  };

  // 3. MEMBER PERMISSION-AWARE ALERTS
  const getAlerts = () => {
    const list = [];
    if (activeMember.accessibleCompanies.includes("client_work")) {
      list.push({
        id: "a1",
        type: "danger",
        text: "Prolite Entertainment payroll batch is 2 days overdue",
        action: "Run now →"
      });
    }
    if (activeMember.accessibleCompanies.includes("personal")) {
      list.push({
        id: "a2",
        type: "warn",
        text: "Sherille Marquez site SSL certificate renews in 6 days",
        action: "Review →"
      });
    }
    if (activeMember.accessibleCompanies.includes("ggenwin_kidz")) {
      list.push({
        id: "a3",
        type: "info",
        text: "4 Ggenwin Kidz admission campaign posts awaiting your approval",
        action: "Open queue →"
      });
    }
    return list;
  };

  const activeAlerts = getAlerts();

  // Generate 26 weeks random heatmap cells
  const heatmapWeeks = 26;
  const heatmapDays = 7;
  const totalHeatCells = heatmapWeeks * heatmapDays;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Good evening, {activeMember.name}
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Operational dashboard across your permitted entities and assets.
          </p>
        </div>
        <div className="text-right font-sans md:self-end shrink-0">
          <div className="font-mono text-sm text-neutral-800 dark:text-neutral-100 font-bold flex items-center justify-end gap-1.5">
            <Clock className="w-3.5 h-3.5 text-brand-ochre shrink-0" />
            <span>{timeStr || "08:14 PM"}</span>
          </div>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500 block font-semibold mt-0.5">
            Thane West · 29°C, light rain
          </span>
        </div>
      </div>

      {/* Access Controlled Alerts Strip */}
      {activeAlerts.length > 0 && (
        <div className="flex gap-3.5 overflow-x-auto pb-1.5">
          {activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                alert.type === "danger"
                  ? "bg-brand-red/5 border-brand-red/20 text-brand-red-light"
                  : alert.type === "warn"
                  ? "bg-amber-500/5 border-amber-500/20 text-[#C79A5B] dark:text-[#E3C48C]"
                  : "bg-blue-500/5 border-blue-500/20 text-blue-500"
              }`}
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{alert.text}</span>
              <button className="underline hover:opacity-80 font-bold ml-2 cursor-pointer">
                {alert.action}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* KPI: 4 columns or dynamic rows */}
        <div className="xl:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredKPIs.map((kpi) => (
            <div
              key={kpi.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] tracking-wider uppercase font-bold text-neutral-400 dark:text-neutral-500">
                  {kpi.title}
                </span>
                <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full ${
                  kpi.delta.type === "up" 
                    ? "bg-[#5FA98A]/10 text-[#5FA98A]" 
                    : "bg-brand-red/10 text-brand-red-light"
                }`}>
                  {kpi.delta.text}
                </span>
              </div>
              <div className="mt-4 mb-2">
                {/* Sequoia Numeric Styling - Confidence and Scale */}
                <h3 className="font-serif text-3xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-none">
                  {kpi.value}
                </h3>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-semibold block mt-1">
                  {kpi.foot}
                </span>
              </div>
              {/* Custom Mini SVG Sparkline */}
              <div className="h-6 w-full mt-2">
                <svg viewBox="0 0 200 40" className="w-full h-full overflow-visible opacity-80 group-hover:opacity-100 transition-opacity">
                  <path
                    d={kpi.sparkline.reduce((acc, val, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${(i / (kpi.sparkline.length - 1)) * 200} ${val}`, '')}
                    fill="none"
                    stroke="#C79A5B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* AI daily briefing block */}
        <div className="xl:col-span-12 bg-linear-to-br from-[#E3C48C]/10 via-neutral-100/40 to-neutral-200/10 dark:from-[#E3C48C]/5 dark:via-neutral-900/40 dark:to-neutral-950/10 border border-[#E3C48C]/20 dark:border-[#E3C48C]/10 rounded-2xl p-6 shadow-xs relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-[#E3C48C]/15 border border-[#E3C48C]/30 flex items-center justify-center text-[#C79A5B] dark:text-[#E3C48C]">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-[10.5px] tracking-wider uppercase font-bold text-[#C79A5B] dark:text-[#E3C48C]">
              AI Daily Briefing
            </span>
          </div>
          {getBriefingText()}
          <div className="flex flex-wrap gap-2.5 mt-5">
            <button className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-[#C79A5B] hover:bg-[#B38D48] text-neutral-950 transition-colors shadow-xs cursor-pointer">
              Run Pending Payroll
            </button>
            <button className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-neutral-200/50 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700/80 text-neutral-750 dark:text-neutral-300 border border-neutral-300/30 dark:border-neutral-800/30 transition-colors cursor-pointer">
              See Financial Breakdown
            </button>
          </div>
        </div>

        {/* Schedule */}
        <div className="xl:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-3.5">
              <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
                Today&apos;s Schedule
              </span>
              <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                {filteredEvents.length} items
              </span>
            </div>
            <div className="space-y-3.5">
              {filteredEvents.map((ev) => (
                <div key={ev.id} className="flex gap-3 group">
                  <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 shrink-0 w-11 pt-0.5">
                    {ev.time}
                  </span>
                  <div className="w-1.5 rounded-full shrink-0 my-1 bg-brand-ochre" style={{ backgroundColor: ev.color }} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-sans font-bold text-xs text-neutral-800 dark:text-neutral-250 truncate group-hover:text-neutral-950 dark:group-hover:text-neutral-100 transition-colors">
                      {ev.title}
                    </h4>
                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block truncate">
                      {ev.duration}
                    </span>
                  </div>
                  <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded-md h-fit self-center border ${
                    ev.tagClass === "gk" 
                      ? "border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10" 
                      : ev.tagClass === "ir"
                      ? "border-[#8A81E0]/20 text-[#8A81E0] bg-[#8A81E0]/10"
                      : ev.tagClass === "cl"
                      ? "border-[#D3808C]/20 text-[#D3808C] bg-[#D3808C]/10"
                      : "border-[#5FA98A]/20 text-[#5FA98A] bg-[#5FA98A]/10"
                  }`}>
                    {ev.entityTag}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full text-center text-xs font-bold text-neutral-500 dark:text-neutral-400 hover:text-brand-ochre transition-colors pt-4 mt-4 border-t border-neutral-100 dark:border-neutral-850 cursor-pointer">
            Open Google Calendar View
          </button>
        </div>

        {/* Approvals */}
        <div className="xl:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-3.5">
            <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              Pending Approvals
            </span>
            <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
              {filteredApprovals.length} pending
            </span>
          </div>
          <div className="space-y-4">
            {filteredApprovals.map((app) => (
              <div key={app.id} className="flex gap-3 items-start justify-between">
                <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/30 dark:border-neutral-800/30 flex items-center justify-center shrink-0">
                  <span className="text-sm">{app.icon}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-sans font-bold text-xs text-neutral-800 dark:text-neutral-250 truncate">
                    {app.title}
                  </h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block truncate">
                    {app.meta}
                  </span>
                </div>
                <div className="flex gap-1 shrink-0 ml-1">
                  <button className="w-6 h-6 rounded-md border border-neutral-200/50 dark:border-neutral-800 bg-[#5FA98A]/10 text-[#5FA98A] flex items-center justify-center hover:bg-[#5FA98A]/20 transition-all font-bold text-[10.5px] cursor-pointer">
                    ✓
                  </button>
                  <button className="w-6 h-6 rounded-md border border-neutral-200/50 dark:border-neutral-800 bg-brand-red/10 text-brand-red-light flex items-center justify-center hover:bg-brand-red/20 transition-all font-bold text-[10.5px] cursor-pointer">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Conic Rings */}
        <div className="xl:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
          <div className="pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-4">
            <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              Health Scores
            </span>
          </div>
          <div className="flex justify-around items-center gap-2 py-2">
            {filteredHealth.map((h, i) => {
              const radius = 22;
              const circ = 2 * Math.PI * radius;
              const strokeOffset = circ - (h.score / h.maxScore) * circ;
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        className="text-neutral-100 dark:text-neutral-800"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="transparent"
                        strokeWidth="3.5"
                        strokeDasharray={circ}
                        strokeDashoffset={strokeOffset}
                        strokeLinecap="round"
                        className={h.color}
                      />
                    </svg>
                    <span className="absolute font-sans font-extrabold text-sm text-neutral-850 dark:text-neutral-100">
                      {h.score}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500">
                    {h.title}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-850 space-y-2">
            {filteredProgress.map((pm, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans">
                  <span className="text-neutral-500 dark:text-neutral-400">{pm.title}</span>
                  <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">{pm.value}</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-linear-to-r from-brand-yellow to-brand-ochre rounded-full" style={{ width: `${pm.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marketing Snapshot */}
        {activeMember.accessibleCompanies.includes("ggenwin_kidz") && (
          <div className="xl:col-span-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <div className="pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-4">
              <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
                Marketing Snapshot
              </span>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-neutral-500 dark:text-neutral-400">Instagram engagement (Ggenwin Kidz)</span>
                  <span className="font-bold text-[#5FA98A] font-sans">+31%</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#5FA98A] rounded-full" style={{ width: "78%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-neutral-500 dark:text-neutral-400">LinkedIn — personal brand reach</span>
                  <span className="font-bold text-[#5FA98A] font-sans">+18%</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#5FA98A] rounded-full" style={{ width: "60%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-neutral-500 dark:text-neutral-400">Facebook Ads ROAS — admissions campaign</span>
                  <span className="font-bold text-neutral-850 dark:text-neutral-100 font-sans">3.4x</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#8A81E0]" style={{ width: "68%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-neutral-500 dark:text-neutral-400">Sherille site — organic traffic</span>
                  <span className="font-bold text-[#5FA98A] font-sans">+9%</span>
                </div>
                <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#5FA98A] rounded-full" style={{ width: "44%" }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Habit consistency Heatmap */}
        <div className={`xl:col-span-${activeMember.accessibleCompanies.includes("ggenwin_kidz") ? "6" : "12"} bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs`}>
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-4">
            <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              Habit Consistency — Last 26 Weeks
            </span>
            <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
              Filtered by Context
            </span>
          </div>
          {/* Heatmap Grid */}
          <div className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto pb-2">
            {Array.from({ length: totalHeatCells }).map((_, i) => {
              const val = Math.random();
              let cellColor = "bg-neutral-100 dark:bg-neutral-800/60";
              if (val > 0.8) cellColor = "bg-[#5FA98A]";
              else if (val > 0.5) cellColor = "bg-[#5FA98A]/60";
              else if (val > 0.3) cellColor = "bg-[#5FA98A]/25";

              return (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-[2px] ${cellColor} transition-colors hover:scale-110 cursor-pointer`}
                  title={`Cell ${i}`}
                />
              );
            })}
          </div>
          <div className="flex justify-end items-center gap-1.5 mt-2.5 text-[9px] font-semibold text-neutral-400 dark:text-neutral-500 font-mono">
            <span>Less</span>
            <div className="w-2.5 h-2.5 bg-neutral-100 dark:bg-neutral-800/60 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-[#5FA98A]/25 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-[#5FA98A]/60 rounded-[1px]" />
            <div className="w-2.5 h-2.5 bg-[#5FA98A] rounded-[1px]" />
            <span>More</span>
          </div>
        </div>

        {/* Quick notes & Tasks */}
        <div className="xl:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-3.5">
              <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
                Quick Tasks
              </span>
              <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                {filteredTasks.filter((t) => !t.done).length} active
              </span>
            </div>
            {/* Quick Sticky Notes */}
            <div className="space-y-2 mb-4">
              <div className="bg-neutral-100/60 dark:bg-neutral-800/30 border border-neutral-200/30 dark:border-neutral-800/40 rounded-xl p-3 text-xs text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
                &ldquo;Ask Moris Media about Q3 renewal terms before the 15th&rdquo;
              </div>
            </div>
            {/* Task list with checkboxes */}
            <div className="space-y-2.5">
              {filteredTasks.map((t) => (
                <div
                  key={t.id}
                  onClick={() => handleToggleTask(t.id)}
                  className="flex items-center gap-2.5 cursor-pointer select-none group"
                >
                  <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    t.done 
                      ? "bg-[#5FA98A] border-[#5FA98A] text-neutral-950 font-bold text-xs" 
                      : "border-neutral-300 dark:border-neutral-700 group-hover:border-neutral-400"
                  }`}>
                    {t.done && "✓"}
                  </div>
                  <span className={`text-xs ${t.done ? "line-through text-neutral-400 dark:text-neutral-500" : "text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-950 dark:group-hover:text-neutral-150"}`}>
                    {t.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full text-center text-xs font-bold text-neutral-500 dark:text-neutral-400 hover:text-brand-ochre transition-colors pt-4 mt-4 border-t border-neutral-100 dark:border-neutral-850 cursor-pointer">
            Add note or task
          </button>
        </div>

        {/* Around You */}
        <div className="xl:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
          <div className="pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-3.5">
            <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              Around You
            </span>
          </div>
          <div className="space-y-3.5">
            <div className="flex gap-3 items-center">
              <span className="text-xl text-brand-ochre w-6 text-center">☂</span>
              <div>
                <h4 className="font-sans font-bold text-xs text-neutral-800 dark:text-neutral-250">
                  29°C · Light rain
                </h4>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block">
                  Thane West · carry an umbrella today
                </span>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-xl text-brand-ochre w-6 text-center">🎂</span>
              <div>
                <h4 className="font-sans font-bold text-xs text-neutral-800 dark:text-neutral-250">
                  2 birthdays this week
                </h4>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block">
                  Team lead (Wed), Aunt Rekha (Fri)
                </span>
              </div>
            </div>
            {activeMember.id === "krishna" && (
              <div className="flex gap-3 items-center">
                <span className="text-xl text-brand-ochre w-6 text-center">◇</span>
                <div>
                  <h4 className="font-sans font-bold text-xs text-neutral-800 dark:text-neutral-250">
                    3 new AI-vibe-coder roles matched
                  </h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block">
                    ₹18–24L band · 82%+ fit score
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Course Progress Snapshot */}
        {activeMember.id === "krishna" && (
          <div className="xl:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-850 mb-3.5">
              <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
                Learning Progress
              </span>
            </div>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-400">CAT 2026 — Quant</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200 font-mono">64%</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-ochre rounded-full" style={{ width: "64%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-400">CS Executive — Module 1</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200 font-mono">72%</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-ochre rounded-full" style={{ width: "72%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-400">LangChain Academy</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200 font-mono">61%</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-red rounded-full" style={{ width: "61%" }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Executive Overview — live connection. Connect active integrations above to update in real-time.
      </footer>
    </div>
  );
}
