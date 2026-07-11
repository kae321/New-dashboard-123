import { Member, KPI, ScheduleEvent, ApprovalItem, HealthScore, ProgressMetric, Habit, Document, KanbanTask, ProjectCard, TeamMember, Course, JobMatch, InterviewPrepQ } from "./types";

export const MEMBERS: Member[] = [
  {
    id: "krishna",
    name: "Krishna",
    role: "Founder · Owner",
    avatarInit: "K",
    avatarColor: "bg-linear-to-br from-[#E3C48C] to-[#B3ACF0]",
    isAdmin: true,
    accessibleCompanies: ["personal", "ggenwin_kidz", "irisello", "client_work"]
  },
  {
    id: "biju",
    name: "Biju",
    role: "Co-Owner",
    avatarInit: "B",
    avatarColor: "bg-linear-to-br from-[#5FA98A] to-[#8A81E0]",
    isAdmin: false,
    accessibleCompanies: ["personal", "ggenwin_kidz", "client_work"]
  },
  {
    id: "sharmila",
    name: "Sharmila",
    role: "Partner",
    avatarInit: "S",
    avatarColor: "bg-linear-to-br from-[#D3808C] to-[#E3C48C]",
    isAdmin: false,
    accessibleCompanies: ["personal", "ggenwin_kidz", "irisello"]
  }
];

export const KPIS: KPI[] = [
  // Net Worth
  {
    id: "nw_consolidated",
    title: "Net Worth",
    value: "₹1.42Cr",
    delta: { type: "up", text: "▲2.1%" },
    foot: "vs ₹1.39Cr last month",
    sparkline: [30, 28, 25, 26, 20, 18, 14, 10, 6], // descending pixel height = ascending chart
    ownerMemberId: "krishna"
  },
  {
    id: "nw_biju",
    title: "Net Worth (Biju)",
    value: "₹84.5L",
    delta: { type: "up", text: "▲1.8%" },
    foot: "vs ₹83.0L last month",
    sparkline: [25, 24, 22, 20, 18, 17, 15, 12, 10],
    ownerMemberId: "biju"
  },
  {
    id: "nw_sharmila",
    title: "Net Worth (Sharmila)",
    value: "₹91.2L",
    delta: { type: "up", text: "▲2.4%" },
    foot: "vs ₹89.0L last month",
    sparkline: [28, 26, 25, 23, 21, 19, 16, 13, 8],
    ownerMemberId: "sharmila"
  },

  // Cash Position
  {
    id: "cash_cons",
    title: "Cash Position",
    value: "₹18.4L",
    delta: { type: "up", text: "▲4.2%" },
    foot: "Across 4 linked accounts",
    sparkline: [20, 22, 18, 24, 16, 20, 12, 15, 9],
    ownerMemberId: "krishna"
  },
  {
    id: "cash_biju",
    title: "Cash Position (Biju)",
    value: "₹12.1L",
    delta: { type: "up", text: "▲3.1%" },
    foot: "Across 2 linked accounts",
    sparkline: [18, 19, 17, 21, 15, 16, 11, 13, 10],
    ownerMemberId: "biju"
  },
  {
    id: "cash_sharmila",
    title: "Cash Position (Sharmila)",
    value: "₹14.8L",
    delta: { type: "up", text: "▲4.6%" },
    foot: "Across 3 linked accounts",
    sparkline: [22, 23, 19, 25, 17, 18, 13, 14, 8],
    ownerMemberId: "sharmila"
  },

  // Business Health
  {
    id: "biz_health",
    title: "Business Health",
    value: "78/100",
    delta: { type: "up", text: "▲3" },
    foot: "Ggenwin Kidz 82 · Irisello 71",
    sparkline: [25, 24, 26, 20, 22, 15, 17, 12, 10],
    ownerMemberId: "krishna"
  },
  {
    id: "biz_health_biju",
    title: "Business Health (Biju)",
    value: "80/100",
    delta: { type: "up", text: "▲2" },
    foot: "Ggenwin Kidz 82 · Client Work 78",
    sparkline: [24, 23, 25, 19, 21, 14, 16, 11, 9],
    ownerMemberId: "biju"
  },
  {
    id: "biz_health_sharmila",
    title: "Business Health (Sharmila)",
    value: "76/100",
    delta: { type: "up", text: "▲4" },
    foot: "Ggenwin Kidz 82 · Irisello 71",
    sparkline: [26, 25, 27, 21, 23, 16, 18, 13, 11],
    ownerMemberId: "sharmila"
  },

  // Productivity Score
  {
    id: "prod_score",
    title: "Productivity Score",
    value: "86/100",
    delta: { type: "down", text: "▼4" },
    foot: "CAT streak broke yesterday",
    sparkline: [8, 10, 9, 14, 12, 18, 16, 22, 20],
    ownerMemberId: "krishna"
  },
  {
    id: "prod_score_biju",
    title: "Productivity Score (Biju)",
    value: "82/100",
    delta: { type: "up", text: "▲1" },
    foot: "Run streak at 11 days",
    sparkline: [12, 11, 13, 10, 11, 9, 10, 8, 7],
    ownerMemberId: "biju"
  },
  {
    id: "prod_score_sharmila",
    title: "Productivity Score (Sharmila)",
    value: "89/100",
    delta: { type: "up", text: "▲5" },
    foot: "Course completion on track",
    sparkline: [15, 14, 12, 11, 10, 8, 7, 5, 4],
    ownerMemberId: "sharmila"
  }
];

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  {
    id: "ev1",
    time: "09:00",
    title: "Admissions review call",
    duration: "Ggenwin Kidz · 30 min",
    entityId: "ggenwin_kidz",
    entityTag: "GK",
    tagClass: "gk",
    ownerMemberId: "krishna",
    color: "#E3C48C"
  },
  {
    id: "ev1_biju",
    time: "09:00",
    title: "Admissions review call",
    duration: "Ggenwin Kidz · 30 min",
    entityId: "ggenwin_kidz",
    entityTag: "GK",
    tagClass: "gk",
    ownerMemberId: "biju",
    color: "#E3C48C"
  },
  {
    id: "ev1_sharmila",
    time: "09:00",
    title: "Admissions review call",
    duration: "Ggenwin Kidz · 30 min",
    entityId: "ggenwin_kidz",
    entityTag: "GK",
    tagClass: "gk",
    ownerMemberId: "sharmila",
    color: "#E3C48C"
  },
  {
    id: "ev2",
    time: "11:30",
    title: "Irisello sprint sync",
    duration: "Irisello · 45 min",
    entityId: "irisello",
    entityTag: "IR",
    tagClass: "ir",
    ownerMemberId: "krishna",
    color: "#B3ACF0"
  },
  {
    id: "ev2_sharmila",
    time: "11:30",
    title: "Irisello sprint sync",
    duration: "Irisello · 45 min",
    entityId: "irisello",
    entityTag: "IR",
    tagClass: "ir",
    ownerMemberId: "sharmila",
    color: "#B3ACF0"
  },
  {
    id: "ev3",
    time: "14:00",
    title: "Sherille — site walkthrough",
    duration: "Client Work · 20 min",
    entityId: "client_work",
    entityTag: "CL",
    tagClass: "cl",
    ownerMemberId: "krishna",
    color: "#EFA0A8"
  },
  {
    id: "ev3_biju",
    time: "14:00",
    title: "Sherille — site walkthrough",
    duration: "Client Work · 20 min",
    entityId: "client_work",
    entityTag: "CL",
    tagClass: "cl",
    ownerMemberId: "biju",
    color: "#EFA0A8"
  },
  {
    id: "ev4",
    time: "19:30",
    title: "Gym — push day",
    duration: "Personal · 60 min",
    entityId: "personal",
    entityTag: "ME",
    tagClass: "pers",
    ownerMemberId: "krishna",
    color: "#8FD4B8"
  },
  {
    id: "ev4_biju",
    time: "19:30",
    title: "Gym — push day",
    duration: "Personal · 60 min",
    entityId: "personal",
    entityTag: "ME",
    tagClass: "pers",
    ownerMemberId: "biju",
    color: "#8FD4B8"
  },
  {
    id: "ev4_sharmila",
    time: "18:30",
    title: "Pilates — core work",
    duration: "Personal · 45 min",
    entityId: "personal",
    entityTag: "ME",
    tagClass: "pers",
    ownerMemberId: "sharmila",
    color: "#8FD4B8"
  },
  {
    id: "ev5",
    time: "21:00",
    title: "CAT mock review",
    duration: "Personal · 40 min",
    entityId: "personal",
    entityTag: "ME",
    tagClass: "pers",
    ownerMemberId: "krishna",
    color: "#8FD4B8"
  }
];

export const APPROVAL_ITEMS: ApprovalItem[] = [
  {
    id: "app1",
    icon: "🖼",
    title: '"Admissions Open 2026-27" carousel',
    meta: "Ggenwin Kidz · Instagram · scheduled 6:00 PM",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna",
    status: "pending",
    type: "carousel",
    scheduledTime: "Today, 6:00 PM"
  },
  {
    id: "app1_biju",
    icon: "🖼",
    title: '"Admissions Open 2026-27" carousel',
    meta: "Ggenwin Kidz · Instagram · scheduled 6:00 PM",
    companyId: "ggenwin_kidz",
    ownerMemberId: "biju",
    status: "pending",
    type: "carousel",
    scheduledTime: "Today, 6:00 PM"
  },
  {
    id: "app1_sharmila",
    icon: "🖼",
    title: '"Admissions Open 2026-27" carousel',
    meta: "Ggenwin Kidz · Instagram · scheduled 6:00 PM",
    companyId: "ggenwin_kidz",
    ownerMemberId: "sharmila",
    status: "pending",
    type: "carousel",
    scheduledTime: "Today, 6:00 PM"
  },
  {
    id: "app2",
    icon: "🎬",
    title: 'Reel — "A day at Ggenwin Kidz"',
    meta: "Ggenwin Kidz · Reels · scheduled tomorrow",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna",
    status: "pending",
    type: "reel",
    scheduledTime: "Tomorrow, 5:30 PM"
  },
  {
    id: "app2_sharmila",
    icon: "🎬",
    title: 'Reel — "A day at Ggenwin Kidz"',
    meta: "Ggenwin Kidz · Reels · scheduled tomorrow",
    companyId: "ggenwin_kidz",
    ownerMemberId: "sharmila",
    status: "pending",
    type: "reel",
    scheduledTime: "Tomorrow, 5:30 PM"
  },
  {
    id: "app3",
    icon: "📄",
    title: "Prolite payroll batch — July",
    meta: "Prolite Entertainment · 14 pay slips",
    companyId: "client_work",
    ownerMemberId: "krishna",
    status: "pending",
    type: "payroll",
    scheduledTime: "Friday, 11:00 AM"
  },
  {
    id: "app3_biju",
    icon: "📄",
    title: "Prolite payroll batch — July",
    meta: "Prolite Entertainment · 14 pay slips",
    companyId: "client_work",
    ownerMemberId: "biju",
    status: "pending",
    type: "payroll",
    scheduledTime: "Friday, 11:00 AM"
  },
  {
    id: "app4",
    icon: "💬",
    title: "LinkedIn post — CAT prep insight",
    meta: "Personal Brand · scheduled 9:00 AM",
    companyId: "personal",
    ownerMemberId: "krishna",
    status: "pending",
    type: "post",
    scheduledTime: "Tomorrow, 9:00 AM"
  }
];

export const HEALTH_SCORES: HealthScore[] = [
  { title: "Financial", score: 78, maxScore: 100, color: "stroke-[#5FA98A]", ownerMemberId: "krishna" },
  { title: "Business", score: 82, maxScore: 100, color: "stroke-[#8A81E0]", ownerMemberId: "krishna" },
  { title: "Personal", score: 65, maxScore: 100, color: "stroke-[#C79A5B]", ownerMemberId: "krishna" },

  { title: "Financial", score: 80, maxScore: 100, color: "stroke-[#5FA98A]", ownerMemberId: "biju" },
  { title: "Business", score: 78, maxScore: 100, color: "stroke-[#8A81E0]", ownerMemberId: "biju" },
  { title: "Personal", score: 74, maxScore: 100, color: "stroke-[#C79A5B]", ownerMemberId: "biju" },

  { title: "Financial", score: 75, maxScore: 100, color: "stroke-[#5FA98A]", ownerMemberId: "sharmila" },
  { title: "Business", score: 84, maxScore: 100, color: "stroke-[#8A81E0]", ownerMemberId: "sharmila" },
  { title: "Personal", score: 70, maxScore: 100, color: "stroke-[#C79A5B]", ownerMemberId: "sharmila" }
];

export const PROGRESS_METRICS: ProgressMetric[] = [
  { title: "Emergency fund coverage", value: "7.2 mo", percentage: 80, ownerMemberId: "krishna" },
  { title: "Debt-to-income ratio", value: "22%", percentage: 22, color: "bg-[#5FA98A]", ownerMemberId: "krishna" },
  { title: "Savings rate", value: "34%", percentage: 34, ownerMemberId: "krishna" },

  { title: "Emergency fund coverage", value: "6.5 mo", percentage: 72, ownerMemberId: "biju" },
  { title: "Debt-to-income ratio", value: "18%", percentage: 18, color: "bg-[#5FA98A]", ownerMemberId: "biju" },
  { title: "Savings rate", value: "39%", percentage: 39, ownerMemberId: "biju" },

  { title: "Emergency fund coverage", value: "8.1 mo", percentage: 90, ownerMemberId: "sharmila" },
  { title: "Debt-to-income ratio", value: "25%", percentage: 25, color: "bg-[#5FA98A]", ownerMemberId: "sharmila" },
  { title: "Savings rate", value: "31%", percentage: 31, ownerMemberId: "sharmila" }
];

export const HABITS: Habit[] = [
  {
    id: "hb1",
    name: "Gym — push/pull/legs",
    time: "06:30 AM · 60 min",
    streak: 34,
    consistency: 94,
    category: "fitness",
    history: [true, true, true, false, true, true, true, true, true, false, true, true, true, true],
    weeklyHistory: [80, 85, 90, 85, 100, 95, 90, 95, 100, 95, 95, 100, 94],
    ownerMemberId: "krishna"
  },
  {
    id: "hb1_biju",
    name: "Running — 5K daily",
    time: "06:00 AM · 30 min",
    streak: 11,
    consistency: 85,
    category: "fitness",
    history: [true, true, true, true, true, true, true, true, true, true, true, false, false, true],
    weeklyHistory: [75, 80, 85, 80, 90, 85, 90, 85, 90, 85, 85, 90, 85],
    ownerMemberId: "biju"
  },
  {
    id: "hb2",
    name: "Guitar practice",
    time: "20:30 · 30 min",
    streak: 3,
    consistency: 40,
    category: "guitar",
    history: [true, true, true, false, false, false, true, false, false, true, false, false, true, false],
    weeklyHistory: [50, 45, 40, 55, 60, 50, 40, 45, 35, 40, 42, 38, 40],
    ownerMemberId: "krishna"
  },
  {
    id: "hb3",
    name: "Half-marathon training run",
    time: "06:00 AM · 8K",
    streak: 11,
    consistency: 78,
    category: "fitness",
    history: [true, true, true, false, true, true, false, true, true, true, false, true, true, false],
    weeklyHistory: [70, 75, 72, 80, 85, 75, 80, 78, 82, 80, 85, 80, 78],
    ownerMemberId: "krishna"
  },
  {
    id: "hb4",
    name: "Morning journaling",
    time: "07:15 AM · 10 min",
    streak: 21,
    consistency: 88,
    category: "journal",
    history: [true, true, true, true, true, true, true, false, true, true, true, true, true, true],
    weeklyHistory: [85, 90, 88, 92, 90, 85, 88, 90, 92, 90, 95, 90, 88],
    ownerMemberId: "krishna"
  },
  {
    id: "hb5",
    name: "Hindi culture reading",
    time: "Completed this morning",
    streak: 8,
    consistency: 65,
    category: "reading",
    history: [true, true, true, true, true, true, true, true, false, false, true, false, true, false],
    weeklyHistory: [60, 65, 70, 62, 68, 65, 60, 65, 72, 64, 66, 68, 65],
    ownerMemberId: "krishna"
  },
  {
    id: "hb6",
    name: "Gita study session",
    time: "Usually 19:00",
    streak: 0,
    consistency: 50,
    category: "spiritual",
    history: [false, false, true, true, false, false, true, true, false, false, true, true, false, false],
    weeklyHistory: [50, 55, 50, 48, 52, 50, 45, 52, 55, 48, 50, 52, 50],
    ownerMemberId: "krishna"
  },
  {
    id: "hb7",
    name: "CAT — Quant/VARC block",
    time: "Usually 21:00",
    streak: 0,
    consistency: 62,
    category: "career",
    history: [false, true, true, true, true, true, true, true, true, true, true, true, true, false],
    weeklyHistory: [60, 58, 65, 62, 70, 68, 62, 65, 68, 60, 64, 65, 62],
    ownerMemberId: "krishna"
  }
];

export const DOCUMENTS: Document[] = [
  {
    id: "doc1",
    icon: "🛂",
    name: "Passport",
    category: "identity",
    meta: "Identity · PDF · 2.1 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 1460,
    expiryDate: "2030-07-09",
    expiryStatus: "ok",
    ownerMemberId: "krishna"
  },
  {
    id: "doc1_biju",
    icon: "🛂",
    name: "Passport (Biju)",
    category: "identity",
    meta: "Identity · PDF · 1.9 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 820,
    expiryDate: "2028-10-11",
    expiryStatus: "ok",
    ownerMemberId: "biju"
  },
  {
    id: "doc1_sharmila",
    icon: "🛂",
    name: "Passport (Sharmila)",
    category: "identity",
    meta: "Identity · PDF · 2.2 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 2100,
    expiryDate: "2032-04-15",
    expiryStatus: "ok",
    ownerMemberId: "sharmila"
  },
  {
    id: "doc2",
    icon: "🪪",
    name: "PAN Card",
    category: "identity",
    meta: "Identity · PDF · 0.4 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    ownerMemberId: "krishna"
  },
  {
    id: "doc3",
    icon: "🪪",
    name: "Aadhaar Card",
    category: "identity",
    meta: "Identity · PDF · 0.6 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    ownerMemberId: "krishna"
  },
  {
    id: "doc4",
    icon: "🚗",
    name: "Driving Licence",
    category: "identity",
    meta: "Identity · PDF · 1.2 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 18,
    expiryDate: "2026-07-29",
    expiryStatus: "danger",
    ownerMemberId: "krishna"
  },
  {
    id: "doc5",
    icon: "🛡",
    name: "Health Insurance — Family Floater",
    category: "insurance",
    meta: "Insurance · PDF · 3.4 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 41,
    expiryDate: "2026-08-20",
    expiryStatus: "warn",
    ownerMemberId: "krishna"
  },
  {
    id: "doc6",
    icon: "🛡",
    name: "Term Life Insurance",
    category: "insurance",
    meta: "Insurance · PDF · 1.8 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 312,
    expiryDate: "2027-05-18",
    expiryStatus: "ok",
    ownerMemberId: "krishna"
  },
  {
    id: "doc7",
    icon: "🏠",
    name: "Property Papers — Thane Flat",
    category: "property",
    meta: "Property · PDF · 8.9 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    ownerMemberId: "krishna"
  },
  {
    id: "doc8",
    icon: "🎓",
    name: "B.Com Degree Certificate",
    category: "education",
    meta: "Education · PDF · 1.1 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    ownerMemberId: "krishna"
  },
  {
    id: "doc9",
    icon: "📜",
    name: "CS Executive — Module 1 Certificate",
    category: "education",
    meta: "Education · PDF · 0.7 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    ownerMemberId: "krishna"
  },
  {
    id: "doc10",
    icon: "🩺",
    name: "Medical Records — Annual Checkup",
    category: "medical",
    meta: "Medical · PDF · 4.2 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "ok",
    ownerMemberId: "krishna"
  },
  {
    id: "doc11",
    icon: "📷",
    name: "Vaccination Records",
    category: "medical",
    meta: "Medical · PDF · 0.9 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    ownerMemberId: "krishna"
  },

  // Business Documents
  {
    id: "doc_biz1",
    icon: "🏢",
    name: "Ggenwin Kidz — Registration Certificate",
    category: "business",
    meta: "Ggenwin Kidz · PDF · 2.0 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz2",
    icon: "🔥",
    name: "Fire Safety Certificate",
    category: "business",
    meta: "Ggenwin Kidz · PDF · 1.4 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 76,
    expiryDate: "2026-09-24",
    expiryStatus: "warn",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz3",
    icon: "🚐",
    name: "School Van — RC & Insurance",
    category: "business",
    meta: "Ggenwin Kidz · PDF · 1.9 MB",
    driveLink: "https://drive.google.com",
    expiryDays: 125,
    expiryDate: "2026-11-12",
    expiryStatus: "ok",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz4",
    icon: "📋",
    name: "Staff Contracts — 14 employees",
    category: "business",
    meta: "Ggenwin Kidz · Folder · 14 files",
    driveLink: "https://drive.google.com",
    expiryStatus: "ok",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz5",
    icon: "🏢",
    name: "Irisello — Incorporation Documents",
    category: "business",
    meta: "Irisello · PDF · 3.1 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    companyId: "irisello",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz6",
    icon: "📄",
    name: "Irisello — GST Registration",
    category: "business",
    meta: "Irisello · PDF · 0.5 MB",
    driveLink: "https://drive.google.com",
    expiryStatus: "none",
    companyId: "irisello",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz7",
    icon: "🤝",
    name: "Client Contracts — Sherille Marquez",
    category: "business",
    meta: "Irisello / Client Work · Folder · 3 files",
    driveLink: "https://drive.google.com",
    expiryStatus: "ok",
    companyId: "irisello",
    ownerMemberId: "krishna"
  },
  {
    id: "doc_biz8",
    icon: "🧾",
    name: "Prolite Entertainment — Payroll Records",
    category: "business",
    meta: "Client Work · Folder · 12 files",
    driveLink: "https://drive.google.com",
    expiryStatus: "ok",
    companyId: "client_work",
    ownerMemberId: "krishna"
  }
];

export const KANBAN_TASKS: KanbanTask[] = [
  {
    id: "tsk1",
    title: "Design admissions FAQ landing page",
    column: "backlog",
    companyId: "ggenwin_kidz",
    companyTag: "Ggenwin Kidz",
    tagColor: "border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10",
    dueText: "No due date",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk2",
    title: "Spec out multi-tenant billing module",
    column: "backlog",
    companyId: "irisello",
    companyTag: "Irisello",
    tagColor: "border-[#8A81E0]/20 text-[#8A81E0] bg-[#8A81E0]/10",
    dueText: "No due date",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk3",
    title: "Build Calendar page",
    column: "backlog",
    companyId: "personal",
    companyTag: "Family OS",
    tagColor: "border-[#5FA98A]/20 text-[#5FA98A] bg-[#5FA98A]/10",
    dueText: "Next up",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk4",
    title: "Sherille — final logo files for footer",
    column: "todo",
    companyId: "client_work",
    companyTag: "Client Work",
    tagColor: "border-[#D3808C]/20 text-[#D3808C] bg-[#D3808C]/10",
    dueText: "3 days overdue",
    isOverdue: true,
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk5",
    title: "Right-size staging environment infra",
    column: "todo",
    companyId: "irisello",
    companyTag: "Irisello",
    tagColor: "border-[#8A81E0]/20 text-[#8A81E0] bg-[#8A81E0]/10",
    dueText: "Fri",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk6",
    title: "Finalize 3 reels for next week",
    column: "todo",
    companyId: "ggenwin_kidz",
    companyTag: "Ggenwin Kidz",
    tagColor: "border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10",
    dueText: "Thu",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk7",
    title: "Personal Vault page — in review",
    column: "progress",
    companyId: "personal",
    companyTag: "Family OS",
    tagColor: "border-[#5FA98A]/20 text-[#5FA98A] bg-[#5FA98A]/10",
    dueText: "Today",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk8",
    title: "Fix subscriber churn tracking bug",
    column: "progress",
    companyId: "irisello",
    companyTag: "Irisello",
    tagColor: "border-[#8A81E0]/20 text-[#8A81E0] bg-[#8A81E0]/10",
    dueText: "Tomorrow",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk9",
    title: "Admissions FB Ads — creative refresh",
    column: "progress",
    companyId: "ggenwin_kidz",
    companyTag: "Ggenwin Kidz",
    tagColor: "border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10",
    dueText: "Wed",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk10",
    title: "Sherille — newsletter popup CSS fix",
    column: "review",
    companyId: "client_work",
    companyTag: "Client Work",
    tagColor: "border-[#D3808C]/20 text-[#D3808C] bg-[#D3808C]/10",
    dueText: "Awaiting client sign-off",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk11",
    title: "July payroll batch — Prolite",
    column: "review",
    companyId: "ggenwin_kidz",
    companyTag: "Ggenwin Kidz",
    tagColor: "border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10",
    dueText: "Awaiting approval",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk12",
    title: "Marketing Command Center — shipped",
    column: "done",
    companyId: "personal",
    companyTag: "Family OS",
    tagColor: "border-[#5FA98A]/20 text-[#5FA98A] bg-[#5FA98A]/10",
    dueText: "Yesterday",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk13",
    title: "Finance Command Center — shipped",
    column: "done",
    companyId: "personal",
    companyTag: "Family OS",
    tagColor: "border-[#5FA98A]/20 text-[#5FA98A] bg-[#5FA98A]/10",
    dueText: "3 days ago",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  },
  {
    id: "tsk14",
    title: "GST return filed",
    column: "done",
    companyId: "ggenwin_kidz",
    companyTag: "Ggenwin Kidz",
    tagColor: "border-[#C79A5B]/20 text-[#C79A5B] bg-[#C79A5B]/10",
    dueText: "5 days ago",
    ownerMemberId: "krishna",
    assignee: "Krishna",
    assigneeColor: "bg-[#E3C48C]"
  }
];

export const PROJECT_CARDS: ProjectCard[] = [
  {
    id: "p1",
    name: "Family Office OS Build",
    progress: 44,
    risk: "low",
    budget: "Self-built, no external spend",
    deadline: "Rolling",
    companyId: "personal",
    ownerMemberId: "krishna"
  },
  {
    id: "p2",
    name: "Ggenwin Kidz — Admissions Season 2026-27",
    progress: 68,
    risk: "low",
    budget: "₹1.0L / ₹1.4L used",
    deadline: "15 Aug 2026",
    companyId: "ggenwin_kidz",
    ownerMemberId: "krishna"
  },
  {
    id: "p3",
    name: "Irisello — Multi-tenant Billing Module",
    progress: 31,
    risk: "medium",
    budget: "₹0.6L / ₹1.2L used",
    deadline: "31 Aug 2026",
    companyId: "irisello",
    ownerMemberId: "krishna"
  },
  {
    id: "p4",
    name: "Sherille Marquez — Site Refresh",
    progress: 78,
    risk: "high",
    budget: "Client retainer",
    deadline: "3 days overdue",
    companyId: "client_work",
    ownerMemberId: "krishna"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm1",
    name: "Krishna",
    role: "Founder — all entities",
    loadPercentage: 92,
    avatarColor: "bg-linear-to-br from-[#E3C48C] to-[#B3ACF0]",
    companyIds: ["ggenwin_kidz", "irisello", "client_work", "personal"]
  },
  {
    id: "tm2",
    name: "Ggenwin Kidz Staff (14)",
    role: "Admissions, teaching, operations",
    loadPercentage: 74,
    avatarColor: "bg-[#C79A5B]/25 text-[#C79A5B]",
    companyIds: ["ggenwin_kidz"]
  },
  {
    id: "tm3",
    name: "Irisello Contractors",
    role: "Dev + infra support",
    loadPercentage: 58,
    avatarColor: "bg-[#8A81E0]/25 text-[#8A81E0]",
    companyIds: ["irisello"]
  },
  {
    id: "tm4",
    name: "Sherille Marquez",
    role: "Client — site refresh",
    loadPercentage: 20,
    avatarColor: "bg-[#D3808C]/25 text-[#D3808C]",
    companyIds: ["client_work"]
  }
];

export const COURSES: Course[] = [
  {
    id: "c1",
    title: "CAT 2026 — Complete Quant & VARC",
    provider: "2GB Online / self-study",
    category: "cat",
    progress: 56,
    hoursLogged: 86,
    statusText: "Streak: 0 days",
    ownerMemberId: "krishna"
  },
  {
    id: "c2",
    title: "CS Executive — Module 1",
    provider: "ICSI self-paced",
    category: "cs",
    progress: 72,
    hoursLogged: 34,
    statusText: "Exam in 54 days",
    ownerMemberId: "krishna"
  },
  {
    id: "c3",
    title: "CS Executive — Module 2",
    provider: "ICSI self-paced",
    category: "cs",
    progress: 28,
    hoursLogged: 12,
    statusText: "Stalled 9 days",
    statusColor: "text-[#D3808C]",
    ownerMemberId: "krishna"
  },
  {
    id: "c4",
    title: "CA Foundation — Accounting Basics",
    provider: "ICAI self-paced",
    category: "ca",
    progress: 18,
    hoursLogged: 6,
    statusText: "Just started",
    ownerMemberId: "krishna"
  },
  {
    id: "c5",
    title: "LangChain Academy — Intro to LLM Apps",
    provider: "Free · LangChain",
    category: "ai",
    progress: 61,
    hoursLogged: 9,
    statusText: "Expires in 20 days",
    statusColor: "text-[#D3808C]",
    ownerMemberId: "krishna"
  },
  {
    id: "c6",
    title: "HubSpot Academy — Automation Certification",
    provider: "Free · HubSpot",
    category: "ai",
    progress: 100,
    hoursLogged: 18,
    statusText: "Certified ✓",
    ownerMemberId: "krishna"
  }
];

export const JOB_MATCHES: JobMatch[] = [
  {
    id: "j1",
    title: "AI Automation Engineer (Junior)",
    company: "Mid-size SaaS company",
    location: "Remote (India)",
    fitScore: 87,
    tags: ["N8N", "Python", "API integrations", "Remote"],
    salary: "₹14–19L",
    postedText: "Posted 2 days ago",
    source: "Indeed",
    ownerMemberId: "krishna"
  },
  {
    id: "j2",
    title: "Product-Minded AI Engineer",
    company: "Early-stage startup",
    location: "Bangalore (Hybrid)",
    fitScore: 82,
    tags: ["MCP", "LLM apps", "Figma", "Founder-track"],
    salary: "₹18–24L",
    postedText: "Posted 5 days ago",
    source: "Indeed",
    ownerMemberId: "krishna"
  },
  {
    id: "j3",
    title: "No-Code / Automation Consultant",
    company: "Digital agency",
    location: "Remote (India)",
    fitScore: 74,
    tags: ["N8N", "Client-facing", "SaaS"],
    salary: "₹12–16L",
    postedText: "Posted 1 week ago",
    source: "Indeed",
    ownerMemberId: "krishna"
  },
  {
    id: "j4",
    title: "Senior Data Analyst",
    company: "Fintech company",
    location: "Mumbai (Onsite)",
    fitScore: 38,
    tags: ["SQL", "Onsite", "Not remote-friendly"],
    salary: "₹16–20L",
    postedText: "Posted 3 days ago",
    source: "Indeed",
    ownerMemberId: "krishna"
  }
];

export const INTERVIEW_PREP_QS: InterviewPrepQ[] = [
  {
    id: "q1",
    question: "Walk me through a project where you built something end-to-end.",
    answer: "Lead with the Family Office OS — 9-page enterprise dashboard, discovery-to-build process, real design decisions. Shows product thinking, not just code output.",
    category: "behavioral"
  },
  {
    id: "q2",
    question: "You've run two businesses — why move to a technical role now?",
    answer: "Frame as expansion, not escape: operating Ggenwin Kidz and Irisello taught you what to automate; you're now building the tools you wished you'd had.",
    category: "behavioral"
  },
  {
    id: "q3",
    question: "How do you approach a problem you don't know how to solve yet?",
    answer: "Reference the CAT prep discipline and the skill-library work — structured audit-then-build habit transfers directly to unfamiliar technical problems.",
    category: "behavioral"
  },
  {
    id: "q4",
    question: "What's your experience with agentic workflows / MCP?",
    answer: "Be honest — LangChain Academy in progress, Irisello architecture uses adjacent concepts. Don't oversell; show the learning trajectory instead.",
    category: "technical"
  }
];
