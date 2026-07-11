import { useState } from "react";
import { Member } from "../../types";
import { AlertCircle, Flame, Heart, Smile, Sparkles, Trophy, Calendar } from "lucide-react";

interface HabitsProps {
  activeMember: Member;
}

export default function Habits({ activeMember }: HabitsProps) {
  const [activeTab, setActiveTab] = useState("today");
  
  // React-state list of habits to make checking off items interactive!
  const [habits, setHabits] = useState([
    { id: "h1", name: "Gym — push day", time: "06:30 AM · 60 min", streak: 34, done: true },
    { id: "h2", name: "Guitar practice", time: "20:30 · 30 min", streak: 3, done: true },
    { id: "h3", name: "Half-marathon training run", time: "06:00 AM · 8K", streak: 11, done: true },
    { id: "h4", name: "Morning journaling", time: "07:15 AM · 10 min", streak: 21, done: true },
    { id: "h5", name: "Hindi culture reading", time: "Completed this morning", streak: 8, done: true },
    { id: "h6", name: "Gita study session", time: "Usually 19:00", streak: 0, done: false },
    { id: "h7", name: "CAT — Quant/VARC block", time: "Usually 21:00", streak: 0, done: false }
  ]);

  const handleToggleHabit = (id: string) => {
    setHabits(habits.map(h => {
      if (h.id === id) {
        const nextDone = !h.done;
        return { 
          ...h, 
          done: nextDone, 
          streak: nextDone ? h.streak + 1 : Math.max(0, h.streak - 1) 
        };
      }
      return h;
    }));
  };

  const completedToday = habits.filter(h => h.done).length;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Habit Tracker
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Consistency architectures, daily routines, fitness progress, and mental clarity logs.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold px-2.5 py-1 rounded-full border border-neutral-200/20 dark:border-neutral-850/20">
            {habits.length} Tracked Habits
          </span>
        </div>
      </div>

      {/* Warning/Alert Strips */}
      <div className="flex gap-3 overflow-x-auto pb-1.5">
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>CAT prep streak broke yesterday after 12 days</span>
          <button className="underline font-bold ml-2 cursor-pointer">Restart tonight →</button>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-amber-500/10 text-xs font-semibold bg-amber-500/5 text-[#C79A5B] dark:text-[#E3C48C] whitespace-nowrap">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Guitar practice consistency dropped to 40% this month</span>
          <button className="underline font-bold ml-2 cursor-pointer">Review →</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "today", label: "Today & Streaks" },
          { id: "mood", label: "Mood & Health" },
          { id: "goals", label: "Goals & Analytics" }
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

      {/* TAB CONTENT: TODAY & STREAKS */}
      {activeTab === "today" && (
        <div className="space-y-6 animate-fade-in">
          {/* Streak Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] tracking-wider uppercase font-bold text-neutral-400 dark:text-neutral-500">
                Longest Active Streak
              </span>
              <h3 className="font-serif text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-3 mb-1">
                34 <span className="text-xs text-neutral-400 font-sans">days</span>
              </h3>
              <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block font-semibold">
                Gym — push/pull/legs split
              </span>
            </div>

            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] tracking-wider uppercase font-bold text-neutral-400 dark:text-neutral-500">
                Overall Consistency
              </span>
              <h3 className="font-serif text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-3 mb-1">
                78% <span className="text-xs text-brand-red-light font-sans font-bold">▼4pp</span>
              </h3>
              <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block font-semibold">
                Across 7 tracked habits
              </span>
            </div>

            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] tracking-wider uppercase font-bold text-neutral-400 dark:text-neutral-500">
                Completed Today
              </span>
              <h3 className="font-serif text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-3 mb-1">
                {completedToday} <span className="text-xs text-neutral-400 font-sans">/ 7</span>
              </h3>
              <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block font-semibold">
                Gita study &amp; CAT block remaining
              </span>
            </div>

            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] tracking-wider uppercase font-bold text-neutral-400 dark:text-neutral-500">
                Avg. Mood (7d)
              </span>
              <h3 className="font-serif text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-3 mb-1">
                7.2 <span className="text-xs text-[#5FA98A] font-sans font-bold">▲0.4</span>
              </h3>
              <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block font-semibold">
                Trending up this week
              </span>
            </div>
          </div>

          {/* Today's Habits List with interactive state */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Today&apos;s Habits
            </span>
            <div className="space-y-1">
              {habits.map((h) => (
                <div
                  key={h.id}
                  onClick={() => handleToggleHabit(h.id)}
                  className="flex items-center justify-between py-3 px-2 border-b border-neutral-100 dark:border-neutral-850 last:border-b-0 hover:bg-neutral-50/50 dark:hover:bg-neutral-850/10 rounded-xl transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5.5 h-5.5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      h.done
                        ? "bg-[#5FA98A] border-[#5FA98A] text-neutral-950 font-bold text-xs"
                        : "border-neutral-300 dark:border-neutral-700 group-hover:border-neutral-400"
                    }`}>
                      {h.done && "✓"}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold ${h.done ? "line-through text-neutral-400 dark:text-neutral-500" : "text-neutral-800 dark:text-neutral-250"}`}>
                        {h.name}
                      </h4>
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block">
                        {h.time}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-brand-ochre font-mono shrink-0">
                    <Flame className="w-3.5 h-3.5 fill-current shrink-0" />
                    <span>{h.streak}d</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: MOOD & HEALTH */}
      {activeTab === "mood" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Mood Scale — Last 7 Days
            </span>
            <div className="flex justify-between items-center py-4">
              {[
                { day: "Fri", emoji: "🙂", color: "bg-[#5FA98A]/30 text-[#5FA98A]" },
                { day: "Sat", emoji: "😐", color: "bg-[#C79A5B]/30 text-[#C79A5B]" },
                { day: "Sun", emoji: "🙂", color: "bg-[#5FA98A]/40 text-[#5FA98A]" },
                { day: "Mon", emoji: "😄", color: "bg-[#5FA98A]/70 text-neutral-900" },
                { day: "Tue", emoji: "😕", color: "bg-brand-red/20 text-brand-red-light" },
                { day: "Wed", emoji: "🙂", color: "bg-[#5FA98A]/30 text-[#5FA98A]" },
                { day: "Today", emoji: "😄", color: "bg-[#5FA98A]/70 text-neutral-900", active: true }
              ].map((m, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div className={`w-9 h-9 rounded-full ${m.color} flex items-center justify-center text-sm shadow-xs border ${
                    m.active ? "border-brand-ochre ring-1 ring-brand-ochre" : "border-transparent"
                  }`}>
                    {m.emoji}
                  </div>
                  <span className={`text-[10px] font-bold ${m.active ? "text-brand-ochre" : "text-neutral-400 dark:text-neutral-500"}`}>
                    {m.day}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-850 pt-4 mt-2">
              <strong className="text-neutral-850 dark:text-neutral-100 font-semibold bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-[9.5px] uppercase font-mono mr-1.5">
                AI INSIGHT
              </strong>
              Tuesday&apos;s mood dip was highly correlated with the broken CAT streak and compressed sleep (sub-6 hours). Protecting your gym and study windows has historically stabilized week-end moods by 12%.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Health Logs
            </span>
            <div className="space-y-3.5">
              {[
                { title: "Sleep duration (7d avg)", value: "6h 42m", percentage: 78, color: "bg-[#8A81E0]" },
                { title: "Steps (7d avg)", value: "8,240 steps", percentage: 82, color: "bg-[#5FA98A]" },
                { title: "Resting Heart Rate", value: "64 bpm", percentage: 70, color: "bg-[#C79A5B]" }
              ].map((log, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">{log.title}</span>
                    <span className="font-mono text-neutral-850 dark:text-neutral-200">{log.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className={`h-full ${log.color} rounded-full`} style={{ width: `${log.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: GOALS & ANALYTICS */}
      {activeTab === "goals" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                    Half-Marathon — October Goal
                  </span>
                  <span className="text-[10px] text-[#5FA98A] font-bold">On pace</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">Training plan progress</span>
                    <span className="font-mono text-neutral-850 dark:text-neutral-200">58%</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-ochre rounded-full" style={{ width: "58%" }} />
                  </div>
                </div>
              </div>
              <span className="text-[10.5px] text-neutral-400 dark:text-neutral-500 block mt-4 border-t border-neutral-100 dark:border-neutral-850 pt-3">
                Current long run: 12K · Target: 21.1K by Oct 18 · Weekly volume: 28K
              </span>
            </div>

            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                    Guitar — Barre Chord Fluency
                  </span>
                  <span className="text-[10px] text-[#C79A5B] font-bold">Behind pace</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">Skill progress</span>
                    <span className="font-mono text-neutral-850 dark:text-neutral-200">55%</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-ochre rounded-full" style={{ width: "55%" }} />
                  </div>
                </div>
              </div>
              <span className="text-[10.5px] text-neutral-400 dark:text-neutral-500 block mt-4 border-t border-neutral-100 dark:border-neutral-850 pt-3">
                Practice consistency: 40% this month · Target: Fluent by September
              </span>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Habits — secure connection to local health devices. Synergized cleanly.
      </footer>
    </div>
  );
}
