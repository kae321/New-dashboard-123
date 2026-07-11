import { useState } from "react";
import { Member } from "../../types";
import { SCHEDULE_EVENTS } from "../../data";
import { ShieldAlert, Sparkles, Clock, CalendarDays, AlertTriangle, CheckCircle, HelpCircle } from "lucide-react";

interface CalendarProps {
  activeMember: Member;
  selectedEntity: string;
}

export default function Calendar({ activeMember, selectedEntity }: CalendarProps) {
  const [activeTab, setActiveTab] = useState("week");

  // 1. Filter events based on active member & selected entity
  const memberEvents = SCHEDULE_EVENTS.filter((e) => e.ownerMemberId === activeMember.id);
  const filteredEvents = selectedEntity === "all"
    ? memberEvents
    : memberEvents.filter((e) => e.entityId === selectedEntity);

  // Group events by day of week for week-grid rendering
  const daysOfWeek = [
    { name: "Mon", num: 6, today: false, events: filteredEvents.filter(e => e.time !== "06:00" && e.time !== "10:00" && e.time !== "14:00" && e.time !== "18:00" && e.time !== "17:00" && e.time !== "08:00" && e.time !== "20:30") },
    { name: "Tue", num: 7, today: false, events: filteredEvents.filter(e => e.time === "06:00" || e.time === "10:00") },
    { name: "Wed", num: 8, today: false, events: filteredEvents.filter(e => e.time === "09:00" && e.entityId === "client_work") },
    { name: "Thu", num: 9, today: true, events: filteredEvents.filter(e => e.time === "09:00" || e.time === "11:30" || e.time === "14:00" || e.time === "19:30" || e.time === "21:00") },
    { name: "Fri", num: 10, today: false, events: filteredEvents.filter(e => e.time === "10:00" && e.entityId === "ggenwin_kidz") },
    { name: "Sat", num: 11, today: false, events: filteredEvents.filter(e => e.time === "07:00" || e.time === "11:00") },
    { name: "Sun", num: 12, today: false, events: filteredEvents.filter(e => e.time === "08:00" || e.time === "17:00") }
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Family Calendar
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Google Calendar bi-directional sync, scheduling buffers, and conflict detection.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-[#5FA98A]/10 text-[#5FA98A] font-bold px-2.5 py-1 rounded-full border border-[#5FA98A]/10">
            Week of 6–12 July
          </span>
        </div>
      </div>

      {/* Warning/Alert Strips */}
      <div className="flex gap-3 overflow-x-auto pb-1.5">
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Conflict detected — Thu 2:00 PM has 2 overlapping events</span>
          <button className="underline font-bold ml-2 cursor-pointer">Resolve →</button>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-amber-500/10 text-xs font-semibold bg-amber-500/5 text-[#C79A5B] dark:text-[#E3C48C] whitespace-nowrap">
          <Clock className="w-4 h-4 shrink-0" />
          <span>Only 3.5 hrs of deep-work blocked this week (Target: 8 hrs)</span>
          <button className="underline font-bold ml-2 cursor-pointer">Auto-block →</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "week", label: "Week View" },
          { id: "blocking", label: "Time Blocking" },
          { id: "meetings", label: "Meetings & AI Scheduling" }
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

      {/* TAB CONTENT: WEEK VIEW */}
      {activeTab === "week" && (
        <div className="space-y-6 animate-fade-in">
          {/* Week Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-3">
            {daysOfWeek.map((day, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-2xl border min-h-[220px] transition-all flex flex-col ${
                  day.today
                    ? "bg-neutral-150/40 dark:bg-neutral-900/60 border-brand-ochre/60 shadow-xs"
                    : "bg-white dark:bg-neutral-900 border-neutral-200/40 dark:border-neutral-800/40"
                }`}
              >
                <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-850 mb-3">
                  <span className={`text-[10px] uppercase tracking-wider font-extrabold ${
                    day.today ? "text-brand-ochre" : "text-neutral-400"
                  }`}>
                    {day.name}
                  </span>
                  <span className={`font-mono text-sm font-black ${
                    day.today ? "text-brand-ochre" : "text-neutral-700 dark:text-neutral-350"
                  }`}>
                    {day.num}
                  </span>
                </div>

                <div className="space-y-2 flex-1">
                  {day.events.length > 0 ? (
                    day.events.map((ev) => (
                      <div
                        key={ev.id}
                        className={`p-2.5 rounded-xl text-left border-l-2 text-[10.5px] leading-tight ${
                          ev.tagClass === "gk"
                            ? "bg-[#C79A5B]/10 border-[#C79A5B] text-neutral-800 dark:text-neutral-250"
                            : ev.tagClass === "ir"
                            ? "bg-[#8A81E0]/10 border-[#8A81E0] text-neutral-800 dark:text-neutral-250"
                            : ev.tagClass === "cl"
                            ? "bg-[#D3808C]/10 border-[#D3808C] text-neutral-800 dark:text-neutral-250"
                            : "bg-[#5FA98A]/10 border-[#5FA98A] text-neutral-800 dark:text-neutral-250"
                        }`}
                      >
                        <div className="font-mono text-[9px] text-neutral-400 dark:text-neutral-500 font-semibold mb-1">
                          {ev.time}
                        </div>
                        <h4 className="font-sans font-bold text-neutral-800 dark:text-neutral-150 truncate leading-snug">
                          {ev.title}
                        </h4>
                      </div>
                    ))
                  ) : (
                    <div className="h-full flex items-center justify-center text-[10px] text-neutral-400 dark:text-neutral-500 font-medium font-sans">
                      Clear day
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* AI scheduling assist */}
          <div className="bg-[#E3C48C]/5 border border-[#E3C48C]/10 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-ochre shrink-0" />
              <span className="text-xs uppercase tracking-wider font-bold text-brand-ochre">
                AI Smart Scheduling suggestions
              </span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
              Your Friday CAT mock is scheduled right after a full Ggenwin Kidz workday — historically your mock scores are 8% lower on days like this. Saturday morning, fresh, tends to score higher.
            </p>
            <div className="flex flex-wrap gap-2">
              <button className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-brand-ochre hover:bg-[#B38D48] text-neutral-950 transition-all cursor-pointer">
                Move Mock to Saturday Morning
              </button>
              <button className="text-[11px] font-bold px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-850 text-neutral-600 dark:text-neutral-400 transition-all cursor-pointer">
                Nudge Conflict Wednesday
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TIME BLOCKING */}
      {activeTab === "blocking" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Weekly Allocation Breakdown
            </span>
            <div className="space-y-4">
              {[
                { title: "Ggenwin Kidz (Direct ops)", value: "10 hrs", percentage: 24, color: "bg-[#C79A5B]" },
                { title: "Irisello (SaaS reviews)", value: "7 hrs", percentage: 17, color: "bg-[#8A81E0]" },
                { title: "Client Retainers", value: "3 hrs", percentage: 7, color: "bg-[#D3808C]" },
                { title: "CAT 2026 Prep blocks", value: "8 hrs", percentage: 19, color: "bg-[#5FA98A]" },
                { title: "Fitness (Gym/Runs)", value: "5 hrs", percentage: 12, color: "bg-[#94A3B8]" }
              ].map((b, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-sans font-semibold">
                    <span className="text-neutral-500">{b.title}</span>
                    <span className="font-mono text-neutral-850 dark:text-neutral-200">{b.value}</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className={`h-full ${b.color} rounded-full`} style={{ width: `${b.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Recurring Guardrails
            </span>
            <div className="space-y-3 text-xs font-sans font-semibold">
              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-neutral-850 text-neutral-600 dark:text-neutral-300">
                <span>Gym Sessions</span>
                <span className="font-mono">Mon/Wed/Fri/Sat · 60m</span>
              </div>
              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-neutral-850 text-neutral-600 dark:text-neutral-300">
                <span>Gita Study</span>
                <span className="font-mono">Tue evenings · 45m</span>
              </div>
              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-neutral-850 text-neutral-600 dark:text-neutral-300">
                <span>Guitar Practice</span>
                <span className="font-mono">Mon &amp; Sat · 30m</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: MEETINGS */}
      {activeTab === "meetings" && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl shadow-xs overflow-hidden">
            <div className="p-5 border-b border-neutral-100 dark:border-neutral-850">
              <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                Upcoming Meetings &amp; Briefing Status
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-neutral-50/50 dark:bg-neutral-900/50 border-b border-neutral-150 dark:border-neutral-800 text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-wider">
                    <th className="px-5 py-3">Time / Date</th>
                    <th className="px-5 py-3">Meeting Title</th>
                    <th className="px-5 py-3">Briefing Notes</th>
                    <th className="px-5 py-3">Prep State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-150 dark:divide-neutral-800">
                  {[
                    { time: "09:00 Thu", title: "Admissions review call", notes: "Last time: agreed to push FB ad spend for 2 more weeks. Follow up on walk-ins.", state: "Prepped", color: "bg-[#5FA98A]/10 text-[#5FA98A]" },
                    { time: "14:00 Thu", title: "Sherille walkthrough", notes: "Bring final logo files and confirm footer timeline.", state: "Needs Prep", color: "bg-brand-red/10 text-brand-red-light" },
                    { time: "14:00 Wed", title: "Irisello billing review", notes: "Review progress against beta release. Churn bug fix delegation decision.", state: "Partial", color: "bg-amber-500/10 text-[#C79A5B]" }
                  ].map((m, i) => (
                    <tr key={i} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-850/20 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-neutral-500">{m.time}</td>
                      <td className="px-5 py-3.5 font-bold text-neutral-800 dark:text-neutral-250">{m.title}</td>
                      <td className="px-5 py-3.5 text-neutral-500 max-w-sm truncate">{m.notes}</td>
                      <td className="px-5 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m.color}`}>
                          {m.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Calendar — synced with Google Calendar. Live updates active.
      </footer>
    </div>
  );
}
