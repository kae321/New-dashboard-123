import { useState } from "react";
import { Member } from "../../types";
import { COURSES } from "../../data";
import { GraduationCap, Award, HelpCircle, AlertCircle, BookOpen } from "lucide-react";

interface CoursesProps {
  activeMember: Member;
}

export default function Courses({ activeMember }: CoursesProps) {
  const [activeTab, setActiveTab] = useState("courses");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "cat", "cs", "ca", "ai"];

  const filteredCourses = COURSES.filter((c) => {
    if (selectedCategory !== "all" && c.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Learning Progress
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            CAT 2026, CS Executive, CA Foundation &amp; free-first AI certifications roadmap.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold px-2.5 py-1 rounded-full border border-neutral-200/20 dark:border-neutral-850/20">
            {COURSES.length} Active Courses
          </span>
        </div>
      </div>

      {/* Warnings */}
      <div className="flex gap-3 overflow-x-auto pb-1.5">
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>CS Executive Module 2 — no progress in 9 days</span>
          <button className="underline font-bold ml-2 cursor-pointer">Resume →</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "courses", label: "My Courses" },
          { id: "progress", label: "Progress & Time Invested" },
          { id: "certs", label: "Certifications & Roadmap" }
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

      {/* TAB CONTENT: MY COURSES */}
      {activeTab === "courses" && (
        <div className="space-y-5 animate-fade-in">
          {/* Category Chips */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-brand-ochre text-neutral-950 border-brand-ochre font-bold"
                    : "bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200/50 dark:hover:bg-neutral-800 border-neutral-200/20 dark:border-neutral-800/20"
                }`}
              >
                {cat === "all" ? "All Tracks" : cat.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/30 dark:border-neutral-850/30 flex items-center justify-center text-neutral-400 dark:text-neutral-500 shrink-0">
                      <GraduationCap className="w-5 h-5 text-brand-ochre" />
                    </div>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded border border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10">
                      {c.category}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-xs text-neutral-850 dark:text-neutral-100 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors leading-snug">
                    {c.title}
                  </h3>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-semibold block mt-1">
                    {c.provider}
                  </span>
                </div>

                <div className="space-y-2 mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-850">
                  <div className="flex justify-between text-[11px] font-sans font-semibold">
                    <span className="text-neutral-500">Progress</span>
                    <span className="font-mono text-neutral-800 dark:text-neutral-250">{c.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-ochre rounded-full" style={{ width: `${c.progress}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] text-neutral-400 font-semibold pt-1">
                    <span>{c.hoursLogged} hrs logged</span>
                    <span className={c.statusColor}>{c.statusText}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: PROGRESS & TIME INVESTED */}
      {activeTab === "progress" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-12 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Monthly Learning Time Allocation
            </span>
            <div className="space-y-4">
              {[
                { label: "CAT preparation", value: "86 hrs YTD", percentage: 56, color: "bg-[#5FA98A]" },
                { label: "CS Executive", value: "46 hrs YTD", percentage: 72, color: "bg-[#C79A5B]" },
                { label: "CA Foundation", value: "6 hrs YTD", percentage: 18, color: "bg-[#8A81E0]" }
              ].map((t, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">{t.label}</span>
                    <span className="font-mono text-neutral-850 dark:text-neutral-200">{t.value}</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className={`h-full ${t.color} rounded-full`} style={{ width: `${t.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: CERTIFICATIONS */}
      {activeTab === "certs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-12 space-y-4">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              Skill Certifications Track
            </span>
            {[
              { title: "HubSpot Automation Certification", date: "Earned 2 months ago", icon: "✓" },
              { title: "Google Cloud Skills Boost — Gen AI Path", date: "In Progress", icon: "●" }
            ].map((cert, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-4.5 shadow-xs flex items-center gap-4 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/40 dark:border-neutral-800/40 flex items-center justify-center font-serif text-lg text-brand-ochre">
                  <Award className="w-5 h-5 text-brand-ochre" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-xs text-neutral-850 dark:text-neutral-100">
                    {cert.title}
                  </h3>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block mt-0.5">
                    {cert.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Courses Progress Tracker — secure connections synced cleanly.
      </footer>
    </div>
  );
}
