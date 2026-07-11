import { Search, Sparkles, Bell, Sun, Moon } from "lucide-react";
import { Member } from "../types";

interface TopbarProps {
  activeMember: Member;
  theme: "light" | "dark";
  onToggleTheme: (theme: "light" | "dark") => void;
  onOpenCommandPalette: () => void;
  notificationCount: number;
}

export default function Topbar({
  activeMember,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  notificationCount
}: TopbarProps) {
  return (
    <header className="sticky top-0 bg-neutral-100/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200/50 dark:border-neutral-900/50 px-8 py-3.5 flex items-center justify-between z-10">
      {/* Search Input trigger */}
      <button
        onClick={onOpenCommandPalette}
        className="flex items-center gap-3 bg-neutral-200/40 dark:bg-neutral-900/40 hover:bg-neutral-200/70 dark:hover:bg-neutral-900/70 border border-neutral-200/40 dark:border-neutral-800/40 rounded-xl px-4 py-2 w-96 max-w-lg text-left text-neutral-400 dark:text-neutral-500 text-xs transition-all shadow-xs cursor-pointer group"
      >
        <Search className="w-4 h-4 text-neutral-400 dark:text-neutral-500 transition-colors group-hover:text-neutral-600 dark:group-hover:text-neutral-300" />
        <span className="flex-1 font-sans">Search or run command...</span>
        <kbd className="font-mono text-[9px] bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 px-1.5 py-0.5 rounded-md text-neutral-400 dark:text-neutral-500 shadow-xs">
          ⌘K
        </kbd>
      </button>

      {/* Right Side Options */}
      <div className="flex items-center gap-3.5">
        {/* Connection status/AI Info - restrained, elegant */}
        <div className="hidden sm:flex items-center gap-2 border border-neutral-200/50 dark:border-neutral-850/50 rounded-xl px-3 py-1.5 bg-neutral-100/20 dark:bg-neutral-900/10">
          <Sparkles className="w-3.5 h-3.5 text-brand-ochre animate-pulse" />
          <span className="font-sans text-[10.5px] font-bold text-neutral-500 dark:text-neutral-400 tracking-wide">
            HUBCAPSULE SECURE
          </span>
        </div>

        {/* Notifications Icon with Badge */}
        <button className="relative w-9 h-9 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40 hover:bg-neutral-200/30 dark:hover:bg-neutral-900/30 flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer transition-all">
          <Bell className="w-4.5 h-4.5" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[9px] font-bold w-4 h-4 rounded-full border border-neutral-100 dark:border-neutral-950 flex items-center justify-center animate-pulse">
              {notificationCount}
            </span>
          )}
        </button>

        {/* Theme Toggler */}
        <div className="flex items-center bg-neutral-200/40 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-800/50 rounded-xl p-0.5 shrink-0">
          <button
            onClick={() => onToggleTheme("light")}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              theme === "light"
                ? "bg-white text-neutral-800 shadow-xs"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
            title="Light Theme"
          >
            <Sun className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onToggleTheme("dark")}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              theme === "dark"
                ? "bg-neutral-950 text-neutral-100 shadow-xs"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
            title="Dark Theme"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
