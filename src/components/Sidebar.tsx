import { useState } from "react";
import { Member, MemberId, EntityType } from "../types";
import { MEMBERS } from "../data";
import { 
  Compass, 
  Wallet, 
  Megaphone, 
  Archive, 
  FolderGit, 
  Calendar, 
  Flame, 
  Award, 
  GraduationCap, 
  ChevronDown, 
  ShieldAlert,
  User,
  Users,
  Settings
} from "lucide-react";

interface SidebarProps {
  activeMember: Member;
  onChangeMember: (memberId: MemberId) => void;
  activePage: string;
  onChangePage: (page: string) => void;
  selectedEntity: EntityType;
  onChangeEntity: (entity: EntityType) => void;
}

export default function Sidebar({
  activeMember,
  onChangeMember,
  activePage,
  onChangePage,
  selectedEntity,
  onChangeEntity
}: SidebarProps) {
  const [memberMenuOpen, setMemberMenuOpen] = useState(false);
  const [entityMenuOpen, setEntityMenuOpen] = useState(false);

  // Entities accessible by active member
  const allEntityOptions: { id: EntityType; label: string; color: string }[] = [
    { id: "all", label: "All Entities", color: "bg-emerald-500" },
    { id: "personal", label: "Personal", color: "bg-blue-400" },
    { id: "ggenwin_kidz", label: "Ggenwin Kidz", color: "bg-[#C79A5B]" },
    { id: "irisello", label: "Irisello", color: "bg-[#8A81E0]" },
    { id: "client_work", label: "Client Work", color: "bg-[#D3808C]" }
  ];

  // Filter based on member's accessible companies
  const entityOptions = allEntityOptions.filter(
    (opt) => opt.id === "all" || activeMember.accessibleCompanies.includes(opt.id)
  );

  // Define navigation categories
  const navGroups = [
    {
      label: "Overview",
      items: [
        { id: "overview", label: "Executive Overview", icon: Compass }
      ]
    },
    {
      label: "Command Centers",
      items: [
        { id: "finance", label: "Finance", icon: Wallet, company: "personal" },
        { id: "marketing", label: "Marketing", icon: Megaphone, company: "ggenwin_kidz" }
      ]
    },
    {
      label: "Operate",
      items: [
        { id: "vault", label: "Vault", icon: Archive, company: "personal" },
        { id: "projects", label: "Projects", icon: FolderGit, company: "personal" },
        { id: "calendar", label: "Calendar", icon: Calendar, company: "personal" }
      ]
    },
    {
      label: "Grow",
      items: [
        { id: "habits", label: "Habits", icon: Flame, company: "personal" },
        { id: "career", label: "Career", icon: Award, company: "personal" },
        { id: "courses", label: "Courses", icon: GraduationCap, company: "personal" }
      ]
    }
  ];

  // Filter pages based on active member's company permissions
  const isPageVisible = (pageId: string) => {
    if (pageId === "overview") return true;
    if (pageId === "finance") return true; // always show finance, data inside filters automatically
    if (pageId === "marketing") {
      return activeMember.accessibleCompanies.includes("ggenwin_kidz") || activeMember.accessibleCompanies.includes("client_work");
    }
    if (pageId === "career" || pageId === "courses" || pageId === "habits") {
      // Only Krishna is preparing for CAT/Pivot, but other members can see placeholder or their own stats
      return activeMember.id === "krishna"; // Private to Krishna
    }
    return true;
  };

  const getEntityLabel = (id: EntityType) => {
    return allEntityOptions.find((opt) => opt.id === id)?.label || "All Entities";
  };

  const getEntityColorClass = (id: EntityType) => {
    return allEntityOptions.find((opt) => opt.id === id)?.color || "bg-emerald-500";
  };

  return (
    <aside className="w-64 shrink-0 bg-neutral-50/80 dark:bg-neutral-900/80 border-r border-neutral-200/60 dark:border-neutral-800/60 backdrop-blur-md flex flex-col p-5 sticky top-0 h-screen z-20">
      {/* Brand */}
      <div className="flex items-center gap-3 pb-6 border-b border-neutral-200/50 dark:border-neutral-850/50 mb-5">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-brand-yellow via-brand-ochre to-brand-red text-neutral-900 flex items-center justify-center font-serif font-semibold text-lg shadow-sm">
          H
        </div>
        <div>
          <h1 className="font-serif font-bold text-[16px] text-neutral-850 dark:text-neutral-100 tracking-wide">
            HUBCAPSULE
          </h1>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-neutral-400 dark:text-neutral-500 block -mt-0.5">
            Family Office OS
          </span>
        </div>
      </div>

      {/* Member Switcher Context Selector */}
      <div className="relative mb-4">
        <label className="text-[9.5px] uppercase tracking-widest font-bold text-neutral-400 dark:text-neutral-500 block mb-1.5 ml-1">
          Active Context
        </label>
        <button
          onClick={() => {
            setMemberMenuOpen(!memberMenuOpen);
            setEntityMenuOpen(false);
          }}
          className="w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-neutral-100/60 dark:bg-neutral-800/40 border border-neutral-200/40 dark:border-neutral-800/40 text-left transition-all hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className={`w-7 h-7 rounded-lg ${activeMember.avatarColor} text-neutral-900 font-bold text-xs flex items-center justify-center shadow-xs`}>
              {activeMember.avatarInit}
            </div>
            <div className="min-w-0">
              <span className="font-sans font-bold text-[13px] text-neutral-800 dark:text-neutral-200 block truncate leading-tight">
                {activeMember.name}
              </span>
              <span className="font-sans text-[10px] text-neutral-400 dark:text-neutral-500 block truncate">
                {activeMember.role}
              </span>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-neutral-400 dark:text-neutral-500 shrink-0 transition-transform ${memberMenuOpen ? "rotate-180" : ""}`} />
        </button>

        {memberMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 rounded-xl shadow-lg py-1.5 z-40 animate-scale-in">
            {MEMBERS.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  onChangeMember(m.id);
                  setMemberMenuOpen(false);
                  // Default to "all" entity when changing context
                  onChangeEntity("all");
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-left hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors ${m.id === activeMember.id ? "bg-neutral-50 dark:bg-neutral-900" : ""}`}
              >
                <div className={`w-6 h-6 rounded-md ${m.avatarColor} text-neutral-900 font-bold text-[10.5px] flex items-center justify-center`}>
                  {m.avatarInit}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-sans font-semibold text-xs text-neutral-800 dark:text-neutral-200 block truncate">
                    {m.name} {m.isAdmin && <span className="text-[8.5px] bg-brand-red/10 text-brand-red px-1 rounded font-bold ml-1">ADMIN</span>}
                  </span>
                  <span className="font-sans text-[9px] text-neutral-400 dark:text-neutral-500 block truncate">
                    {m.role}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Entity Selector filter */}
      <div className="relative mb-5">
        <button
          onClick={() => {
            setEntityMenuOpen(!entityMenuOpen);
            setMemberMenuOpen(false);
          }}
          className="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-neutral-100/30 dark:bg-neutral-800/10 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/30 border border-neutral-200/20 dark:border-neutral-800/20 text-left transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${getEntityColorClass(selectedEntity)}`} />
            <span className="font-sans font-semibold text-xs text-neutral-600 dark:text-neutral-300">
              {getEntityLabel(selectedEntity)}
            </span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
        </button>

        {entityMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 rounded-xl shadow-lg py-1.5 z-40 animate-scale-in">
            {entityOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  onChangeEntity(opt.id);
                  setEntityMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 text-left text-xs hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors ${selectedEntity === opt.id ? "font-bold text-neutral-900 dark:text-neutral-100" : "text-neutral-600 dark:text-neutral-400"}`}
              >
                <span className={`w-2 h-2 rounded-full ${opt.color}`} />
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Pages Navigation */}
      <nav className="flex-1 overflow-y-auto space-y-4">
        {navGroups.map((group, groupIdx) => {
          const visibleItems = group.items.filter((item) => isPageVisible(item.id));
          if (visibleItems.length === 0) return null;

          return (
            <div key={groupIdx} className="space-y-1">
              <span className="text-[9.5px] uppercase tracking-widest font-bold text-neutral-400 dark:text-neutral-500 block mb-1.5 ml-2.5">
                {group.label}
              </span>
              <ul className="space-y-0.5">
                {visibleItems.map((item) => {
                  const isActive = activePage === item.id;
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => onChangePage(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-all group cursor-pointer ${
                          isActive
                            ? "bg-neutral-150 dark:bg-neutral-800/80 text-neutral-900 dark:text-neutral-100 font-semibold border-l-2 border-brand-ochre pl-2.5"
                            : "text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100/50 dark:hover:bg-neutral-800/20 hover:text-neutral-800 dark:hover:text-neutral-200"
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${isActive ? "text-brand-ochre" : "text-neutral-400 dark:text-neutral-500"}`} />
                        <span className="text-xs tracking-wide">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Footer / Version */}
      <div className="pt-4 border-t border-neutral-200/50 dark:border-neutral-850/50 mt-4 flex items-center justify-between text-[10px] text-neutral-400 dark:text-neutral-500 font-mono">
        <span>HUBCAPSULE v2.0</span>
        {activeMember.isAdmin && (
          <span className="flex items-center gap-1 text-[#5FA98A] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5FA98A] animate-pulse" />
            ADMIN LOCK
          </span>
        )}
      </div>
    </aside>
  );
}
