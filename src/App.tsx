import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CommandPalette from "./components/CommandPalette";
import { MemberId, EntityType } from "./types";
import { MEMBERS } from "./data";

// Lazy-loaded or modularly imported page views
import Overview from "./components/Views/Overview";
import Finance from "./components/Views/Finance";
import Marketing from "./components/Views/Marketing";
import Vault from "./components/Views/Vault";
import Projects from "./components/Views/Projects";
import Calendar from "./components/Views/Calendar";
import Habits from "./components/Views/Habits";
import Career from "./components/Views/Career";
import Courses from "./components/Views/Courses";

export default function App() {
  const [activeMemberId, setActiveMemberId] = useState<MemberId>("krishna");
  const [activePage, setActivePage] = useState<string>("overview");
  const [selectedEntity, setSelectedEntity] = useState<EntityType>("all");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const activeMember = MEMBERS.find((m) => m.id === activeMemberId) || MEMBERS[0];

  // Set initial theme or load theme and page from state
  useEffect(() => {
    // Add/remove dark class on HTML element for Tailwind dark mode
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Bind key shortcut (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleToggleTheme = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
  };

  // Switch context safely, filtering unauthorized pages
  const handleChangeMember = (id: MemberId) => {
    setActiveMemberId(id);
    const member = MEMBERS.find((m) => m.id === id) || MEMBERS[0];

    // Check if the current active page is visible for the new member, else default to overview
    if (
      (activePage === "career" || activePage === "courses" || activePage === "habits") &&
      id !== "krishna"
    ) {
      setActivePage("overview");
    } else if (activePage === "marketing") {
      const canAccessMarketing =
        member.accessibleCompanies.includes("ggenwin_kidz") ||
        member.accessibleCompanies.includes("client_work");
      if (!canAccessMarketing) {
        setActivePage("overview");
      }
    }
  };

  const renderActiveView = () => {
    switch (activePage) {
      case "overview":
        return <Overview activeMember={activeMember} selectedEntity={selectedEntity} />;
      case "finance":
        return <Finance activeMember={activeMember} selectedEntity={selectedEntity} />;
      case "marketing":
        return <Marketing activeMember={activeMember} selectedEntity={selectedEntity} />;
      case "vault":
        return <Vault activeMember={activeMember} selectedEntity={selectedEntity} />;
      case "projects":
        return <Projects activeMember={activeMember} selectedEntity={selectedEntity} />;
      case "calendar":
        return <Calendar activeMember={activeMember} selectedEntity={selectedEntity} />;
      case "habits":
        return <Habits activeMember={activeMember} />;
      case "career":
        return <Career activeMember={activeMember} />;
      case "courses":
        return <Courses activeMember={activeMember} />;
      default:
        return <Overview activeMember={activeMember} selectedEntity={selectedEntity} />;
    }
  };

  return (
    <div className="flex bg-neutral-100 dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 min-h-screen transition-colors duration-300 font-sans antialiased overflow-x-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        activeMember={activeMember}
        onChangeMember={handleChangeMember}
        activePage={activePage}
        onChangePage={setActivePage}
        selectedEntity={selectedEntity}
        onChangeEntity={setSelectedEntity}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          activeMember={activeMember}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          notificationCount={5}
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Red Overlay Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        activeMember={activeMember}
        onChangeMember={handleChangeMember}
        onChangePage={setActivePage}
      />
    </div>
  );
}
