import { useState } from "react";
import { Member } from "../../types";
import { DOCUMENTS } from "../../data";
import { Search, ShieldAlert, Sparkles, Folder, Download, ExternalLink, Calendar } from "lucide-react";

interface VaultProps {
  activeMember: Member;
  selectedEntity: string;
}

export default function Vault({ activeMember, selectedEntity }: VaultProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "identity", "insurance", "property", "education", "medical", "business"];

  // 1. Filter documents based on active member visibility & selected companyId
  const memberDocs = DOCUMENTS.filter((doc) => {
    // If Admin Krishna, see everything that is allowed.
    // If not Admin (Biju/Sharmila), see only owned docs or where company access is allowed
    if (activeMember.isAdmin) {
      return true;
    }
    // Check if document belongs to a company that is accessible by the member
    if (doc.companyId) {
      return activeMember.accessibleCompanies.includes(doc.companyId);
    }
    // Else check personal document ownership
    return doc.ownerMemberId === activeMember.id;
  });

  const filteredDocs = memberDocs.filter((doc) => {
    // Tab filters
    if (activeTab === "expiry" && !doc.expiryDays) return false;
    if (activeTab === "business" && !doc.companyId) return false;

    // Selected Entity Filters
    if (selectedEntity !== "all") {
      if (doc.companyId !== selectedEntity) return false;
    }

    // Category chips filters
    if (selectedCategory !== "all" && doc.category !== selectedCategory) return false;

    // Search query filter
    if (search) {
      return doc.name.toLowerCase().includes(search.toLowerCase()) || doc.category.toLowerCase().includes(search.toLowerCase());
    }

    return true;
  });

  const getExpiryBadgeClass = (status?: "ok" | "warn" | "danger" | "none") => {
    if (status === "danger") return "bg-brand-red/10 text-brand-red-light";
    if (status === "warn") return "bg-amber-500/10 text-[#C79A5B]";
    return "bg-[#5FA98A]/10 text-[#5FA98A]";
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Personal Vault
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Secure personal and business repository synced automatically with Google Drive.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold px-2.5 py-1 rounded-full border border-neutral-200/20 dark:border-neutral-850/20">
            {memberDocs.length} Total Documents
          </span>
        </div>
      </div>

      {/* Expiry alerts */}
      <div className="flex gap-3 overflow-x-auto pb-1.5">
        {memberDocs.some(doc => doc.expiryStatus === "danger") && (
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Krishna&apos;s driving licence expires in 18 days</span>
            <button className="underline font-bold ml-2 cursor-pointer">Renew →</button>
          </div>
        )}
        {memberDocs.some(doc => doc.expiryStatus === "warn") && (
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-amber-500/10 text-xs font-semibold bg-amber-500/5 text-[#C79A5B] dark:text-[#E3C48C] whitespace-nowrap">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Health insurance policy family floater plan renews in 41 days</span>
            <button className="underline font-bold ml-2 cursor-pointer">Review →</button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {[
          { id: "all", label: "All Documents" },
          { id: "expiry", label: "Expiry Tracker" },
          { id: "business", label: "Business Documents" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSelectedCategory("all");
            }}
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

      {/* Search and Category Filters */}
      <div className="space-y-4">
        {/* Search with OCR badge */}
        <div className="flex items-center gap-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 shadow-xs">
          <Search className="w-4.5 h-4.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
          <input
            type="text"
            placeholder="Search documents by name, content tags, or scanned OCR text..."
            className="w-full bg-transparent border-none outline-none font-sans text-xs text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 dark:placeholder-neutral-500 py-0.5"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="hidden sm:flex items-center gap-1.5 bg-[#5FA98A]/10 text-[#5FA98A] border border-[#5FA98A]/15 px-2.5 py-1 rounded-full text-[10px] font-bold">
            <Sparkles className="w-3 h-3" />
            <span>OCR Search Active</span>
          </div>
        </div>

        {/* Categories chips */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-brand-ochre text-neutral-950 font-bold"
                  : "bg-neutral-100 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200/50 dark:hover:bg-neutral-800 border border-neutral-200/20 dark:border-neutral-800/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredDocs.length > 0 ? (
          filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between group hover:border-neutral-300 dark:hover:border-neutral-700 transition-all cursor-pointer"
            >
              <div>
                {/* Header Icon & Exp */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/40 dark:border-neutral-800/40 flex items-center justify-center font-serif text-lg">
                    {doc.icon}
                  </div>
                  {doc.expiryDays !== undefined && (
                    <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold font-mono ${getExpiryBadgeClass(doc.expiryStatus)}`}>
                      {doc.expiryDays} Days
                    </span>
                  )}
                </div>

                {/* Name / Category */}
                <h3 className="font-sans font-bold text-xs text-neutral-850 dark:text-neutral-100 truncate group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
                  {doc.name}
                </h3>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-semibold block mt-1">
                  {doc.meta}
                </span>
              </div>

              {/* Bottom Actions */}
              <div className="border-t border-neutral-100 dark:border-neutral-850 pt-3.5 mt-4 flex items-center justify-between">
                <a
                  href={doc.driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold text-neutral-400 hover:text-brand-ochre dark:text-neutral-500 dark:hover:text-[#E3C48C] transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Open in Drive</span>
                </a>
                <button className="text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300 transition-colors p-1 cursor-pointer">
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-xs text-neutral-500 font-medium">
            No matching files found in your context or filters.
          </div>
        )}
      </div>

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Vault — Google Drive secure OCR sandbox. Connected &amp; fully synced.
      </footer>
    </div>
  );
}
