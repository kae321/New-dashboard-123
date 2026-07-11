import { useState } from "react";
import { Member } from "../../types";
import { KANBAN_TASKS, PROJECT_CARDS, TEAM_MEMBERS } from "../../data";
import { ChevronRight, ShieldAlert, Sparkles, Folder, CheckSquare, Plus, Clock, Users } from "lucide-react";

interface ProjectsProps {
  activeMember: Member;
  selectedEntity: string;
}

export default function Projects({ activeMember, selectedEntity }: ProjectsProps) {
  const [activeTab, setActiveTab] = useState("kanban");
  const [tasks, setTasks] = useState(KANBAN_TASKS);

  // Filter tasks based on member visibility & selected companyId
  const memberTasks = tasks.filter((t) => {
    if (activeMember.isAdmin) return true;
    return activeMember.accessibleCompanies.includes(t.companyId);
  });

  const filteredTasks = selectedEntity === "all"
    ? memberTasks
    : memberTasks.filter(t => t.companyId === selectedEntity);

  const columns = [
    { id: "backlog", label: "Backlog" },
    { id: "todo", label: "To Do" },
    { id: "progress", label: "In Progress" },
    { id: "review", label: "Review" },
    { id: "done", label: "Done" }
  ];

  // 1. Move tasks on double click for demo
  const handleTaskDoubleClick = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextCols: Record<string, "backlog" | "todo" | "progress" | "review" | "done"> = {
          "backlog": "todo",
          "todo": "progress",
          "progress": "review",
          "review": "done",
          "done": "backlog"
        };
        return { ...t, column: nextCols[t.column] };
      }
      return t;
    }));
  };

  const getRiskBadgeClass = (risk: "low" | "medium" | "high") => {
    if (risk === "high") return "bg-brand-red/10 text-brand-red-light";
    if (risk === "medium") return "bg-amber-500/10 text-[#C79A5B]";
    return "bg-[#5FA98A]/10 text-[#5FA98A]";
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Project Management
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Initiatives, backlogs, team resourcing, and Gantt timelines tracked across your assets.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold px-2.5 py-1 rounded-full border border-neutral-200/20 dark:border-neutral-850/20">
            {PROJECT_CARDS.length} Active Projects
          </span>
        </div>
      </div>

      {/* Overdue alerts */}
      {filteredTasks.some(t => t.isOverdue) && (
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap overflow-x-auto pb-1.5">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>Sherille site footer redesign is 3 days overdue</span>
          <button className="underline font-bold ml-2 cursor-pointer">Open task →</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "kanban", label: "Kanban Board" },
          { id: "timeline", label: "Timeline" },
          { id: "portfolio", label: "Portfolio & Risks" },
          { id: "team", label: "Team & Resources" }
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

      {/* TAB CONTENT: KANBAN BOARD */}
      {activeTab === "kanban" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {columns.map((col) => {
              const colTasks = filteredTasks.filter(t => t.column === col.id);
              return (
                <div
                  key={col.id}
                  className="bg-neutral-50/50 dark:bg-neutral-900/40 border border-neutral-200/30 dark:border-neutral-850/30 rounded-2xl p-4.5 min-h-[400px] flex flex-col"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-200/40 dark:border-neutral-800/40 mb-4">
                    <span className="text-[11.5px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                      {col.label}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full font-bold">
                      {colTasks.length}
                    </span>
                  </div>

                  <div className="space-y-3 flex-1 overflow-y-auto">
                    {colTasks.map((t) => (
                      <div
                        key={t.id}
                        onDoubleClick={() => handleTaskDoubleClick(t.id)}
                        className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-xl p-3.5 shadow-xs transition-all hover:border-neutral-350 dark:hover:border-neutral-700 cursor-pointer select-none"
                        title="Double click to move to next stage"
                      >
                        <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded border inline-block mb-2 ${t.tagColor}`}>
                          {t.companyTag}
                        </span>
                        <h4 className="font-sans font-semibold text-xs text-neutral-850 dark:text-neutral-150 leading-snug">
                          {t.title}
                        </h4>
                        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-neutral-100 dark:border-neutral-850">
                          <span className={`text-[10px] font-mono ${t.isOverdue ? "text-brand-red-light font-bold" : "text-neutral-400 dark:text-neutral-500"}`}>
                            {t.dueText}
                          </span>
                          <div className={`w-5.5 h-5.5 rounded-full ${t.assigneeColor} text-neutral-950 font-bold text-[9px] flex items-center justify-center border border-neutral-150 dark:border-neutral-800`}>
                            {t.assignee[0]}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-neutral-50/20 dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-xl p-4 flex items-center justify-between text-xs text-neutral-500 font-sans">
            <span>Tip: Double click any card to transition it to the next column stage.</span>
            <button className="flex items-center gap-1.5 font-bold text-brand-ochre hover:text-[#B38D48] transition-colors cursor-pointer">
              <Plus className="w-4 h-4" />
              <span>Create New Task</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TIMELINE */}
      {activeTab === "timeline" && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Consolidated Gantt Roadmap — Next 8 Weeks
            </span>
            <div className="space-y-4">
              {[
                { label: "Family Office OS Build", span: "Weeks 1–6", offset: 0, width: 70, color: "bg-brand-ochre" },
                { label: "Ggenwin Kidz Admissions", span: "Weeks 1–5", offset: 5, width: 55, color: "bg-[#5FA98A]" },
                { label: "Irisello Billing module", span: "Weeks 3–7", offset: 25, width: 50, color: "bg-[#8A81E0]" },
                { label: "Sherille Site Refresh", span: "Weeks 1–2", offset: 0, width: 25, color: "bg-brand-red" }
              ].map((proj, idx) => (
                <div key={idx} className="flex items-center gap-4 text-xs">
                  <span className="w-48 font-sans font-bold text-neutral-500 shrink-0">{proj.label}</span>
                  <div className="flex-1 bg-neutral-100 dark:bg-neutral-800 h-7 rounded-lg relative overflow-hidden">
                    <div
                      className={`h-full ${proj.color} text-neutral-950 font-mono font-bold text-[10px] flex items-center px-3 rounded-lg shadow-xs absolute`}
                      style={{ left: `${proj.offset}%`, width: `${proj.width}%` }}
                    >
                      {proj.span}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: PORTFOLIO & RISKS */}
      {activeTab === "portfolio" && (
        <div className="space-y-4 animate-fade-in">
          {PROJECT_CARDS.map((proj) => (
            <div
              key={proj.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif font-bold text-base text-neutral-900 dark:text-neutral-50">
                    {proj.name}
                  </h3>
                  <span className="text-[10px] font-mono text-neutral-400 block mt-0.5">
                    Deadline: {proj.deadline} · Budget: {proj.budget}
                  </span>
                </div>
                <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${getRiskBadgeClass(proj.risk)}`}>
                  {proj.risk} Risk
                </span>
              </div>
              <div className="space-y-1 mt-4">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-neutral-500">Progress</span>
                  <span className="font-mono text-neutral-800 dark:text-neutral-200">{proj.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-ochre rounded-full" style={{ width: `${proj.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: TEAM & RESOURCES */}
      {activeTab === "team" && (
        <div className="space-y-4 animate-fade-in">
          {TEAM_MEMBERS.map((tm) => (
            <div
              key={tm.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex items-center justify-between gap-5 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${tm.avatarColor} text-neutral-950 font-serif font-bold text-lg flex items-center justify-center shrink-0`}>
                  {tm.name[0]}
                </div>
                <div>
                  <h3 className="font-sans font-bold text-xs text-neutral-850 dark:text-neutral-100">
                    {tm.name}
                  </h3>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-semibold block mt-0.5">
                    {tm.role}
                  </span>
                </div>
              </div>

              <div className="w-48 space-y-1">
                <div className="flex justify-between text-[11px] font-sans font-semibold">
                  <span className="text-neutral-500">Capacity Load</span>
                  <span className="font-mono text-neutral-800 dark:text-neutral-200">{tm.loadPercentage}%</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className={`h-full ${tm.loadPercentage > 85 ? "bg-brand-red" : "bg-[#5FA98A]"} rounded-full`} style={{ width: `${tm.loadPercentage}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Project Management — sandbox. Connect live ClickUp or Notion exports to sync.
      </footer>
    </div>
  );
}
