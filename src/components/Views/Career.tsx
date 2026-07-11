import { useState } from "react";
import { Member } from "../../types";
import { JOB_MATCHES, INTERVIEW_PREP_QS } from "../../data";
import { Award, Briefcase, Code, CheckCircle, ChevronRight, HelpCircle, AlertCircle } from "lucide-react";

interface CareerProps {
  activeMember: Member;
}

export default function Career({ activeMember }: CareerProps) {
  const [activeTab, setActiveTab] = useState("resume");

  const getFitScoreColor = (score: number) => {
    if (score >= 80) return "stroke-[#5FA98A] text-[#5FA98A]";
    if (score >= 60) return "stroke-[#C79A5B] text-[#C79A5B]";
    return "stroke-[#D3808C] text-[#D3808C]";
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Career Pivot
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Tracking your transition into AI Vibe Coding &amp; Automation Engineering.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold px-2.5 py-1 rounded-full border border-neutral-200/20 dark:border-neutral-850/20">
            Month 6 of 18
          </span>
        </div>
      </div>

      {/* Warnings */}
      <div className="flex gap-3 overflow-x-auto pb-1.5">
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-amber-500/10 text-xs font-semibold bg-amber-500/5 text-[#C79A5B] dark:text-[#E3C48C] whitespace-nowrap">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Resume hasn&apos;t been updated since last skill certification</span>
          <button className="underline font-bold ml-2 cursor-pointer">Refresh →</button>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>LangChain Academy certificate expires in 20 days</span>
          <button className="underline font-bold ml-2 cursor-pointer">Resume course →</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "resume", label: "Resume & ATS" },
          { id: "jobs", label: "Job Matches" },
          { id: "skills", label: "Skill Gap & Learning" },
          { id: "interview", label: "Interview Prep" }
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

      {/* TAB CONTENT: RESUME & ATS */}
      {activeTab === "resume" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex items-center gap-6">
            <div className="relative w-24 h-28 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="56" r="38" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-neutral-100 dark:text-neutral-800" />
                <circle cx="48" cy="56" r="38" fill="transparent" stroke="#5FA98A" strokeWidth="6" strokeDasharray="238" strokeDashoffset="57" strokeLinecap="round" />
              </svg>
              <span className="absolute font-sans font-extrabold text-xl text-neutral-850 dark:text-neutral-100">
                76%
              </span>
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-neutral-200">
                ATS Resume Compatibility Score
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                Solid core, but currently underselling your hands-on build work. The Family Office OS dashboard and Irisello SaaS modules aren&apos;t fully reflected yet. Adding these projects will boost your profile.
              </p>
              <button className="text-[11px] font-bold bg-brand-ochre hover:bg-[#B38D48] text-neutral-950 px-3 py-1.5 rounded-lg transition-colors cursor-pointer mt-3">
                Improve My Resume
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              LinkedIn Profile Checklist
            </span>
            <div className="space-y-3">
              {[
                { label: "Headline clarity — keyword optimization", checked: false },
                { label: "About section — rich background summary", checked: true },
                { label: "Featured projects showcase (Family OS/Irisello)", checked: false },
                { label: "Endorsements for AI/automation skills", checked: true }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-neutral-600 dark:text-neutral-300 font-sans font-semibold">
                  <span className={`w-4 h-4 rounded border flex items-center justify-center ${
                    item.checked ? "bg-[#5FA98A] border-[#5FA98A] text-neutral-950 font-bold" : "border-neutral-300 dark:border-neutral-700"
                  }`}>
                    {item.checked && "✓"}
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: JOB MATCHES */}
      {activeTab === "jobs" && (
        <div className="space-y-4 animate-fade-in">
          {JOB_MATCHES.map((job) => (
            <div
              key={job.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row justify-between gap-4 md:items-center hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
            >
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-sm text-neutral-850 dark:text-neutral-100">
                    {job.title}
                  </h3>
                  <div className="md:hidden flex items-center gap-1">
                    <span className="text-xs font-mono font-bold text-neutral-500">{job.fitScore}% Match</span>
                  </div>
                </div>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-semibold block">
                  {job.company} · {job.location}
                </span>

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {job.tags.map((t, idx) => (
                    <span key={idx} className="text-[9px] font-bold px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 bg-neutral-100/30 dark:bg-neutral-800/10 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 text-[10px] font-mono font-semibold text-neutral-400 dark:text-neutral-500 mt-2">
                  <span>{job.salary}</span>
                  <span>{job.postedText}</span>
                  <span>via {job.source}</span>
                </div>
              </div>

              <div className="hidden md:flex flex-col items-center justify-center shrink-0 w-24">
                <svg className="w-14 h-14 transform -rotate-90">
                  <circle cx="28" cy="28" r="22" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-neutral-100 dark:text-neutral-800" />
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="transparent"
                    strokeWidth="4"
                    strokeDasharray="138"
                    strokeDashoffset={138 - (job.fitScore / 100) * 138}
                    strokeLinecap="round"
                    className={getFitScoreColor(job.fitScore).split(' ')[0]}
                  />
                </svg>
                <span className={`text-xs font-mono font-extrabold mt-1 ${getFitScoreColor(job.fitScore).split(' ')[1]}`}>
                  {job.fitScore}% Fit
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: SKILLS GAP */}
      {activeTab === "skills" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-12 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              AI Vibe Coding Skill Gap Analysis
            </span>
            <div className="space-y-4">
              {[
                { title: "N8N & Workflow Automation", value: "64/75", percentage: 85, color: "bg-[#5FA98A]" },
                { title: "Python Scripting & APIs", value: "70/70", percentage: 100, color: "bg-[#5FA98A]" },
                { title: "LLM App Development & Prompting", value: "35/80", percentage: 44, color: "bg-[#D3808C]" },
                { title: "Figma & Design Systems", value: "58/80", percentage: 72, color: "bg-[#C79A5B]" }
              ].map((s, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">{s.title}</span>
                    <span className="font-mono text-neutral-850 dark:text-neutral-200">{s.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: INTERVIEW PREP */}
      {activeTab === "interview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-12 space-y-4">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">
              ATS Standard Question Prep Responses
            </span>
            {INTERVIEW_PREP_QS.map((q) => (
              <div
                key={q.id}
                className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs"
              >
                <div className="flex items-center gap-2 mb-2">
                  <HelpCircle className="w-4 h-4 text-brand-ochre shrink-0" />
                  <h4 className="font-serif font-bold text-xs text-neutral-900 dark:text-neutral-100">
                    {q.question}
                  </h4>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans bg-neutral-50/50 dark:bg-neutral-900 p-3 rounded-xl border border-neutral-200/10 dark:border-neutral-800/10">
                  {q.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Career Transition Dashboard — secure mock-ATS scanner active.
      </footer>
    </div>
  );
}
