import { useState } from "react";
import { Member } from "../../types";
import CustomChart from "../CustomChart";
import { AlertCircle, Wallet, ArrowUpRight, ArrowDownRight, TrendingUp, BarChart2, ShieldCheck, HelpCircle } from "lucide-react";

interface FinanceProps {
  activeMember: Member;
  selectedEntity: string;
}

export default function Finance({ activeMember, selectedEntity }: FinanceProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "cashflow", label: "Cash Flow" },
    { id: "investments", label: "Investments" },
    { id: "liabilities", label: "Liabilities & EMIs" },
    { id: "business", label: "Business Financials" },
    { id: "tax", label: "Tax & Planning" }
  ];

  // Helper filter based on selectedEntity
  const showSection = (entityType: string) => {
    if (selectedEntity === "all") return true;
    return selectedEntity === entityType;
  };

  // Mock trend data
  const netWorthTrend = [
    { label: "Aug 25", value: 11800000 },
    { label: "Sep 25", value: 12000000 },
    { label: "Oct 25", value: 12100000 },
    { label: "Nov 25", value: 12300000 },
    { label: "Dec 25", value: 12600000 },
    { label: "Jan 26", value: 12900000 },
    { label: "Feb 26", value: 13200000 },
    { label: "Mar 26", value: 13400000 },
    { label: "Apr 26", value: 13600000 },
    { label: "May 26", value: 13800000 },
    { label: "Jun 26", value: 14000000 },
    { label: "Jul 26", value: 14200000 }
  ];

  const cashFlowTrend = [
    { label: "Feb 26", value: 840000, value2: 600000 },
    { label: "Mar 26", value: 890000, value2: 630000 },
    { label: "Apr 26", value: 910000, value2: 640000 },
    { label: "May 26", value: 940000, value2: 650000 },
    { label: "Jun 26", value: 960000, value2: 660000 },
    { label: "Jul 26", value: 980000, value2: 670000 }
  ];

  const bizRevTrend = [
    { label: "Feb 26", value: 680000, value2: 240000 },
    { label: "Mar 26", value: 720000, value2: 250000 },
    { label: "Apr 26", value: 760000, value2: 250000 },
    { label: "May 26", value: 800000, value2: 260000 },
    { label: "Jun 26", value: 820000, value2: 260000 },
    { label: "Jul 26", value: 840000, value2: 260000 }
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-5">
        <div>
          <h2 className="font-serif font-bold text-3xl text-neutral-850 dark:text-neutral-50 tracking-tight">
            Finance Command Center
          </h2>
          <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 mt-1">
            Consolidated family-office portfolio, liabilities, and business cash-flow overview.
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] bg-[#5FA98A]/10 text-[#5FA98A] font-bold px-2.5 py-1 rounded-full border border-[#5FA98A]/10">
            FY2026-27 · Q1
          </span>
          <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono block mt-1.5">
            Last synced 6 minutes ago
          </span>
        </div>
      </div>

      {/* Warning/Alert Strips */}
      <div className="flex gap-3 overflow-x-auto pb-1.5">
        {showSection("ggenwin_kidz") && (
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-brand-red/10 text-xs font-semibold bg-brand-red/5 text-brand-red-light whitespace-nowrap">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Ggenwin Kidz vehicle loan EMI ₹42,000 due in 2 days</span>
            <button className="underline font-bold ml-2 cursor-pointer">Pay now →</button>
          </div>
        )}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-amber-500/10 text-xs font-semibold bg-amber-500/5 text-[#C79A5B] dark:text-[#E3C48C] whitespace-nowrap">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Advance tax installment due on 15 September</span>
          <button className="underline font-bold ml-2 cursor-pointer">Plan →</button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 overflow-x-auto pb-0.5">
        {tabs.map((tab) => (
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

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          {/* Top Row: Net Worth Trend and Asset Allocation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                  Consolidated Net Worth Trend — 12 Months
                </span>
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 font-semibold">
                  Blended XIRR: 13.8%
                </span>
              </div>
              <CustomChart data={netWorthTrend} height={160} type="area" label1="Net Worth" yUnit="₹" />

              <div className="border-t border-neutral-100 dark:border-neutral-850 pt-4 mt-5 space-y-2">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  <strong className="text-neutral-900 dark:text-neutral-100 font-semibold bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-[10px] uppercase font-mono mr-1.5">
                    AI INSIGHT
                  </strong>
                  Growth is driven by market appreciation on mutual funds (+₹2.8L) — new contributions this month were only ₹40K, well below your average. We recommend setting up an auto-sweep of ₹25K/month from Ggenwin Kidz surplus index fund SIP to close the gap.
                </p>
                <button className="text-[11px] font-bold bg-[#C79A5B] hover:bg-[#B38D48] text-neutral-950 px-3 py-1.5 rounded-lg transition-colors cursor-pointer mt-1">
                  Set Up Auto-Sweep
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
                  Asset Allocation
                </span>
                <div className="flex items-center gap-6 py-2">
                  <div className="relative w-28 h-28 shrink-0">
                    {/* Compact minimal asset allocations ring */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="56" cy="32" r="30" fill="transparent" stroke="#5FA98A" strokeWidth="12" strokeDasharray="64 124" strokeDashoffset="0" />
                      <circle cx="56" cy="32" r="30" fill="transparent" stroke="#8A81E0" strokeWidth="12" strokeDasharray="41 147" strokeDashoffset="-64" />
                      <circle cx="56" cy="32" r="30" fill="transparent" stroke="#C79A5B" strokeWidth="12" strokeDasharray="34 154" strokeDashoffset="-105" />
                      <circle cx="56" cy="32" r="30" fill="transparent" stroke="#D3808C" strokeWidth="12" strokeDasharray="26 162" strokeDashoffset="-139" />
                      <circle cx="56" cy="32" r="30" fill="transparent" stroke="#94A3B8" strokeWidth="12" strokeDasharray="23 165" strokeDashoffset="-165" />
                    </svg>
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between text-[11px] font-medium">
                      <span className="flex items-center gap-1.5 text-neutral-500"><span className="w-2 h-2 rounded bg-[#5FA98A]" />Equities</span>
                      <span className="font-mono text-neutral-800 dark:text-neutral-200">34%</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-medium">
                      <span className="flex items-center gap-1.5 text-neutral-500"><span className="w-2 h-2 rounded bg-[#8A81E0]" />Real Estate</span>
                      <span className="font-mono text-neutral-800 dark:text-neutral-200">22%</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-medium">
                      <span className="flex items-center gap-1.5 text-neutral-500"><span className="w-2 h-2 rounded bg-[#C79A5B]" />Gold</span>
                      <span className="font-mono text-neutral-800 dark:text-neutral-200">18%</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-medium">
                      <span className="flex items-center gap-1.5 text-neutral-500"><span className="w-2 h-2 rounded bg-[#D3808C]" />Bonds</span>
                      <span className="font-mono text-neutral-800 dark:text-neutral-200">14%</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-[10.5px] font-sans text-neutral-400 dark:text-neutral-500 leading-relaxed border-t border-neutral-100 dark:border-neutral-850 pt-3">
                Gold is 8% over standard policy target. Consider rolling SGB gains into global equity funds.
              </p>
            </div>
          </div>

          {/* Bottom Row: Business P&L cards & liabilities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
                Business Financials — P&amp;L Snapshot
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeMember.accessibleCompanies.includes("ggenwin_kidz") && (
                  <div className="p-4 rounded-xl bg-neutral-50/50 dark:bg-neutral-850/50 border border-neutral-200/40 dark:border-neutral-800/40">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C79A5B] block mb-2">
                      Ggenwin Kidz
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-500">Revenue</span>
                        <span className="font-mono font-bold text-neutral-850 dark:text-neutral-200">₹8.4L</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-500">Expenses</span>
                        <span className="font-mono font-bold text-neutral-850 dark:text-neutral-200">₹5.1L</span>
                      </div>
                      <div className="flex justify-between text-xs pt-1 border-t border-neutral-200/40 dark:border-neutral-800/40 font-bold">
                        <span>Net Margin</span>
                        <span className="font-mono text-[#5FA98A]">39%</span>
                      </div>
                    </div>
                  </div>
                )}
                {activeMember.accessibleCompanies.includes("irisello") && (
                  <div className="p-4 rounded-xl bg-neutral-50/50 dark:bg-neutral-850/50 border border-neutral-200/40 dark:border-neutral-800/40">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A81E0] block mb-2">
                      Irisello
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-500">Revenue</span>
                        <span className="font-mono font-bold text-neutral-850 dark:text-neutral-200">₹3.2L</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-500">Expenses</span>
                        <span className="font-mono font-bold text-neutral-850 dark:text-neutral-200">₹2.6L</span>
                      </div>
                      <div className="flex justify-between text-xs pt-1 border-t border-neutral-200/40 dark:border-neutral-800/40 font-bold">
                        <span>Net Margin</span>
                        <span className="font-mono text-[#C79A5B]">19%</span>
                      </div>
                    </div>
                  </div>
                )}
                {activeMember.accessibleCompanies.includes("client_work") && (
                  <div className="p-4 rounded-xl bg-neutral-50/50 dark:bg-neutral-850/50 border border-neutral-200/40 dark:border-neutral-800/40">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D3808C] block mb-2">
                      Client Work
                    </span>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-500">Revenue</span>
                        <span className="font-mono font-bold text-neutral-850 dark:text-neutral-200">₹1.6L</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-neutral-500">Expenses</span>
                        <span className="font-mono font-bold text-neutral-850 dark:text-neutral-200">₹0.2L</span>
                      </div>
                      <div className="flex justify-between text-xs pt-1 border-t border-neutral-200/40 dark:border-neutral-800/40 font-bold">
                        <span>Net Margin</span>
                        <span className="font-mono text-[#5FA98A]">88%</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-3">
                  Prepayment Simulator
                </span>
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Prepay ₹1L on vehicle loan</span>
                    <strong className="text-[#5FA98A] font-bold">Save ₹14,200</strong>
                  </div>
                  <div className="flex justify-between text-xs border-t border-neutral-100 dark:border-neutral-850 pt-2">
                    <span className="text-neutral-500">Closes loan</span>
                    <span className="text-neutral-800 dark:text-neutral-200 font-mono font-bold">4 months early</span>
                  </div>
                </div>
              </div>
              <button className="w-full text-center text-xs font-bold text-brand-ochre hover:text-[#B38D48] transition-colors pt-3 border-t border-neutral-100 dark:border-neutral-850 mt-4 cursor-pointer">
                Simulate Custom Prepayments
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: CASH FLOW */}
      {activeTab === "cashflow" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Consolidated Cash Flow Trend — 6 Months
            </span>
            <CustomChart
              data={cashFlowTrend}
              height={180}
              type="compare"
              color1="#5FA98A"
              color2="#D3808C"
              label1="Income"
              label2="Expenses"
              yUnit="₹"
            />
          </div>

          <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Consolidated Expenses
            </span>
            <div className="space-y-3.5">
              {[
                { title: "Staff Salaries", value: "₹2.1L", percentage: 31, color: "bg-[#8A81E0]" },
                { title: "Loan EMIs", value: "₹0.8L", percentage: 12, color: "bg-[#C79A5B]" },
                { title: "Marketing Spend", value: "₹1.0L", percentage: 15, color: "bg-[#C79A5B]" },
                { title: "Utilities", value: "₹1.1L", percentage: 16, color: "bg-[#94A3B8]" },
                { title: "Cloud & SaaS", value: "₹0.9L", percentage: 13, color: "bg-brand-red" }
              ].map((exp, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-sans font-semibold">
                    <span className="text-neutral-500">{exp.title}</span>
                    <span className="font-mono text-neutral-800 dark:text-neutral-200">{exp.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className={`h-full ${exp.color} rounded-full`} style={{ width: `${exp.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: INVESTMENTS */}
      {activeTab === "investments" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-12 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl shadow-xs overflow-hidden">
              <div className="p-5 border-b border-neutral-100 dark:border-neutral-850">
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                  Consolidated Holdings
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-neutral-50/50 dark:bg-neutral-900/50 border-b border-neutral-150 dark:border-neutral-800 text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-wider">
                      <th className="px-5 py-3">Instrument</th>
                      <th className="px-5 py-3">Asset Class</th>
                      <th className="px-5 py-3">Invested</th>
                      <th className="px-5 py-3">Current</th>
                      <th className="px-5 py-3">XIRR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-150 dark:divide-neutral-800">
                    {[
                      { name: "Nifty 50 Index Fund", class: "Equity MF", inv: "₹8.2L", cur: "₹11.4L", xirr: "16.2%", pos: "up" },
                      { name: "Parag Parikh Flexi Cap", class: "Equity MF", inv: "₹5.1L", cur: "₹7.0L", xirr: "15.4%", pos: "up" },
                      { name: "Direct Stocks (6 positions)", class: "Direct Equity", inv: "₹6.8L", cur: "₹8.2L", xirr: "8.9%", pos: "warn" },
                      { name: "Thane 2BHK Rental Flat", class: "Real Estate", inv: "₹11.0L", cur: "₹12.9L", xirr: "9.1%", pos: "up" },
                      { name: "Sovereign Gold Bonds", class: "Gold", inv: "₹7.5L", cur: "₹10.6L", xirr: "12.3%", pos: "up" }
                    ].map((h, i) => (
                      <tr key={i} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-850/20 transition-colors">
                        <td className="px-5 py-3.5 font-bold text-neutral-800 dark:text-neutral-250">{h.name}</td>
                        <td className="px-5 py-3.5 text-neutral-500">{h.class}</td>
                        <td className="px-5 py-3.5 font-mono text-neutral-500">{h.inv}</td>
                        <td className="px-5 py-3.5 font-mono font-bold text-neutral-800 dark:text-neutral-200">{h.cur}</td>
                        <td className={`px-5 py-3.5 font-mono font-bold ${h.pos === 'up' ? 'text-[#5FA98A]' : 'text-[#C79A5B]'}`}>{h.xirr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: LIABILITIES */}
      {activeTab === "liabilities" && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl shadow-xs overflow-hidden">
            <div className="p-5 border-b border-neutral-100 dark:border-neutral-850">
              <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                Amortization &amp; EMI Schedule
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-neutral-50/50 dark:bg-neutral-900/50 border-b border-neutral-150 dark:border-neutral-800 text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-wider">
                    <th className="px-5 py-3">Loan Facility</th>
                    <th className="px-5 py-3">Outstanding</th>
                    <th className="px-5 py-3">Interest Rate</th>
                    <th className="px-5 py-3">Next EMI Date</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-150 dark:divide-neutral-800">
                  {[
                    { name: "Ggenwin Kidz Vehicle Loan", bal: "₹4.1L", rate: "10.5%", date: "11 Jul 2026", status: "Due", state: "danger" },
                    { name: "Thane Property Home Loan (Joint)", bal: "₹24.8L", rate: "8.6%", date: "05 Aug 2026", status: "Upcoming", state: "warn" },
                    { name: "Irisello Equipment Loan", bal: "₹2.3L", rate: "11.2%", date: "09 Aug 2026", status: "Upcoming", state: "warn" }
                  ].map((l, i) => (
                    <tr key={i} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-850/20 transition-colors">
                      <td className="px-5 py-3.5 font-bold text-neutral-800 dark:text-neutral-250">{l.name}</td>
                      <td className="px-5 py-3.5 font-mono font-bold text-neutral-800 dark:text-neutral-200">{l.bal}</td>
                      <td className="px-5 py-3.5 font-mono text-neutral-500">{l.rate}</td>
                      <td className="px-5 py-3.5 font-mono text-neutral-500">{l.date}</td>
                      <td className="px-5 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          l.state === "danger" 
                            ? "bg-brand-red/10 text-brand-red-light" 
                            : "bg-amber-500/10 text-[#C79A5B]"
                        }`}>
                          {l.status}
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

      {/* TAB CONTENT: BUSINESS FINANCIALS */}
      {activeTab === "business" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500">
                  Consolidated Business Revenue Trend — 6 Months
                </span>
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 font-semibold">
                  Sequoia Model Tracked
                </span>
              </div>
              <CustomChart
                data={bizRevTrend}
                height={160}
                type="compare"
                color1="#C79A5B"
                color2="#8A81E0"
                label1="Ggenwin Kidz"
                label2="Irisello"
                yUnit="₹"
              />
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-3">
                  Irisello Infra Review
                </span>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
                  Irisello&apos;s cloud infrastructure costs rose by 35% this month due to developer staging machines running 24/7. Right-sizing these resources could save ₹22,000/month.
                </p>
              </div>
              <button className="w-full text-center text-xs font-bold text-brand-ochre hover:text-[#B38D48] transition-colors pt-3 border-t border-neutral-100 dark:border-neutral-850 cursor-pointer">
                Configure Auto-Shutdown
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TAX & PLANNING */}
      {activeTab === "tax" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in">
          <div className="lg:col-span-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              Advance Tax &amp; GST Compliance
            </span>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-200">Ggenwin Kidz Q1 Advance Tax</h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500">FY2026-27 Period</span>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#5FA98A]/10 text-[#5FA98A] font-bold text-[10.5px]">
                  ✓ Filed &amp; Cleared
                </span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-neutral-100 dark:border-neutral-850 pt-3">
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-200">Irisello GSTR-3B</h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500">June Period filing due in 11 days</span>
                </div>
                <span className="px-2.5 py-1 rounded bg-brand-red/10 text-brand-red-light font-bold text-[10.5px]">
                  Pending
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-2xl p-5 shadow-xs">
            <span className="text-xs uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block mb-4">
              80C &amp; NPS Optimization
            </span>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">Section 80C limit (ELSS + PPF)</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200">₹1.4L / ₹1.5L</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#5FA98A] rounded-full" style={{ width: "93%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500">NPS 80CCD(1B) additional limit</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200">₹18K / ₹50K</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#C79A5B] rounded-full" style={{ width: "36%" }} />
                </div>
              </div>
            </div>
            <p className="text-[10.5px] text-neutral-400 dark:text-neutral-500 mt-4 pt-3 border-t border-neutral-150 dark:border-neutral-800">
              Investing an additional ₹32K into NPS before March 31 would save roughly ₹9,600 in tax.
            </p>
          </div>
        </div>
      )}

      <footer className="text-center font-mono text-[10.5px] text-neutral-400 dark:text-neutral-500 pt-8 pb-4">
        Finance Command Center — secure private data feeds. Connect institutional credentials above.
      </footer>
    </div>
  );
}
