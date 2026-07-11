import { useState, useEffect, useRef } from "react";
import { Member, MemberId } from "../types";
import { MEMBERS } from "../data";
import { Search, Compass, Wallet, Megaphone, Archive, FolderGit, Calendar, Flame, Award, GraduationCap, RefreshCw, X } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  activeMember: Member;
  onChangeMember: (memberId: MemberId) => void;
  onChangePage: (page: string) => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  activeMember,
  onChangeMember,
  onChangePage
}: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setSearch("");
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const baseCommands = [
    { label: "Navigate to Executive Overview", action: () => onChangePage("overview"), icon: Compass, category: "Navigation" },
    { label: "Open Finance Command Center", action: () => onChangePage("finance"), icon: Wallet, category: "Navigation" },
    { label: "Open Marketing Command Center", action: () => onChangePage("marketing"), icon: Megaphone, category: "Navigation" },
    { label: "Open Personal Vault", action: () => onChangePage("vault"), icon: Archive, category: "Navigation" },
    { label: "Open Project Management", action: () => onChangePage("projects"), icon: FolderGit, category: "Navigation" },
    { label: "Open Family Calendar", action: () => onChangePage("calendar"), icon: Calendar, category: "Navigation" },
    { label: "Open Habit Tracker", action: () => onChangePage("habits"), icon: Flame, category: "Navigation" },
    { label: "Open Career Development", action: () => onChangePage("career"), icon: Award, category: "Navigation" },
    { label: "Open Course Progress", action: () => onChangePage("courses"), icon: GraduationCap, category: "Navigation" }
  ];

  // Add switching context commands
  MEMBERS.forEach((m) => {
    if (m.id !== activeMember.id) {
      baseCommands.push({
        label: `Switch active context to ${m.name} (${m.role})`,
        action: () => onChangeMember(m.id),
        icon: RefreshCw,
        category: "Context Switching"
      });
    }
  });

  // Filter based on search query
  const filteredCommands = baseCommands.filter((cmd) => {
    // Filter by member access logic: if Biju is active, don't show Marketing (if it requires Ggenwin Kidz/Irisello, actually Biju has Ggenwin Kidz so he can see Marketing, but Biju cannot see Irisello so any Irisello references are filtered out!)
    if (activeMember.id === "biju" && cmd.label.toLowerCase().includes("irisello")) return false;
    if (activeMember.id === "sharmila" && cmd.label.toLowerCase().includes("client")) return false;

    // Filter by search text
    return cmd.label.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div
      className="fixed inset-0 bg-neutral-950/70 backdrop-blur-md flex items-start justify-center pt-[15vh] z-50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden animate-scale-in text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input block */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-800">
          <Search className="w-5 h-5 text-brand-red-light shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search context..."
            className="w-full bg-transparent border-none outline-none font-sans text-sm placeholder-neutral-500 text-neutral-100 py-1"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg hover:bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neutral-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[320px] overflow-y-auto p-2">
          {filteredCommands.length > 0 ? (
            <div className="space-y-4 py-2">
              {/* Group by category */}
              {Array.from(new Set(filteredCommands.map((c) => cmdGroupMapper(c.category)))).map((catName) => {
                const groupCmds = filteredCommands.filter((c) => cmdGroupMapper(c.category) === catName);
                return (
                  <div key={catName} className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 block px-3 mb-1">
                      {catName}
                    </span>
                    {groupCmds.map((cmd, i) => {
                      const Icon = cmd.icon;
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            cmd.action();
                            onClose();
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-neutral-800/80 hover:text-white transition-colors cursor-pointer group"
                        >
                          <div className="w-6 h-6 rounded-lg bg-neutral-800 group-hover:bg-brand-red/10 border border-neutral-700/60 group-hover:border-brand-red/20 flex items-center justify-center transition-colors">
                            <Icon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-brand-red-light transition-colors" />
                          </div>
                          <span className="text-xs font-medium text-neutral-300 group-hover:text-white flex-1 truncate">
                            {cmd.label}
                          </span>
                          <span className="font-mono text-[9px] text-neutral-600 group-hover:text-neutral-400 transition-colors">
                            ENTER
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center text-neutral-500 text-xs">
              No matching commands or search results found.
            </div>
          )}
        </div>

        {/* Command Palette Footnotes - inspired by Dark Red Portfolio */}
        <div className="bg-neutral-950 px-4 py-3 border-t border-neutral-850 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ to select</span>
            <span>↵ to run</span>
            <span>esc to close</span>
          </div>
          <span className="text-brand-red-light font-semibold">HUBCAPSULE RED OVERLAY</span>
        </div>
      </div>
    </div>
  );
}

function cmdGroupMapper(cat: string) {
  return cat;
}
