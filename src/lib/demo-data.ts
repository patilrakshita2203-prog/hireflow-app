export type Job = {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  distanceKm: number;
  wage: string;
  matchScore: number;
  postedAgo: string;
  urgent?: boolean;
};

export const JOBS: Job[] = [
  { id: "j1", title: "Electrician — Residential", company: "BrightHomes", category: "Electrical", location: "Indiranagar, Bengaluru", distanceKm: 2.4, wage: "₹950/day", matchScore: 96, postedAgo: "2h", urgent: true },
  { id: "j2", title: "Plumber for Kitchen Setup", company: "FlowPro Services", category: "Plumbing", location: "Koramangala", distanceKm: 4.1, wage: "₹1,100/day", matchScore: 92, postedAgo: "5h" },
  { id: "j3", title: "Carpenter — Furniture Assembly", company: "WoodCraft Co.", category: "Carpentry", location: "HSR Layout", distanceKm: 6.7, wage: "₹1,250/day", matchScore: 88, postedAgo: "1d" },
  { id: "j4", title: "AC Technician", company: "CoolBreeze", category: "HVAC", location: "Whitefield", distanceKm: 8.9, wage: "₹1,400/day", matchScore: 84, postedAgo: "1d", urgent: true },
  { id: "j5", title: "Painter — 2BHK Interior", company: "ColorWorks", category: "Painting", location: "Jayanagar", distanceKm: 5.2, wage: "₹900/day", matchScore: 79, postedAgo: "2d" },
  { id: "j6", title: "Mason — Concrete Work", company: "BuildRight", category: "Masonry", location: "Marathahalli", distanceKm: 9.3, wage: "₹1,050/day", matchScore: 74, postedAgo: "3d" },
];

export const CATEGORIES = [
  { name: "Electrical", count: 124, icon: "⚡" },
  { name: "Plumbing", count: 98, icon: "🔧" },
  { name: "Carpentry", count: 76, icon: "🪚" },
  { name: "Painting", count: 64, icon: "🎨" },
  { name: "HVAC", count: 41, icon: "❄️" },
  { name: "Masonry", count: 52, icon: "🧱" },
];

export const APPLICANTS = [
  { id: "a1", name: "Ravi Kumar", skill: "Electrician", trust: 94, match: 97, rating: 4.9, jobs: 142 },
  { id: "a2", name: "Sunita Devi", skill: "Painter", trust: 89, match: 91, rating: 4.7, jobs: 88 },
  { id: "a3", name: "Mohammed Iqbal", skill: "Plumber", trust: 92, match: 95, rating: 4.8, jobs: 167 },
  { id: "a4", name: "Anjali Sharma", skill: "Carpenter", trust: 87, match: 89, rating: 4.6, jobs: 73 },
];

export const NOTIFICATIONS = [
  { id: "n1", text: "BrightHomes shortlisted you for Electrician role", time: "12m ago", type: "success" as const },
  { id: "n2", text: "New AI-matched job: Plumber near you (95% match)", time: "1h ago", type: "ai" as const },
  { id: "n3", text: "Your trust score increased to 92", time: "Yesterday", type: "info" as const },
];

export const HIRING_TREND = [
  { day: "Mon", hires: 12, applications: 38 },
  { day: "Tue", hires: 18, applications: 52 },
  { day: "Wed", hires: 22, applications: 61 },
  { day: "Thu", hires: 16, applications: 49 },
  { day: "Fri", hires: 28, applications: 74 },
  { day: "Sat", hires: 31, applications: 82 },
  { day: "Sun", hires: 14, applications: 33 },
];

export const CATEGORY_DIST = [
  { name: "Electrical", value: 28 },
  { name: "Plumbing", value: 22 },
  { name: "Carpentry", value: 18 },
  { name: "Painting", value: 14 },
  { name: "HVAC", value: 10 },
  { name: "Masonry", value: 8 },
];
