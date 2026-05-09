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

export const JOBS: Job[] = [];

export const CATEGORIES: { name: string; count: number; icon: string }[] = [];

export const APPLICANTS: {
  id: string; name: string; skill: string; trust: number; match: number; rating: number; jobs: number;
}[] = [];

export const NOTIFICATIONS: {
  id: string; text: string; time: string; type: "success" | "ai" | "info";
}[] = [];

export const HIRING_TREND: { day: string; hires: number; applications: number }[] = [];

export const CATEGORY_DIST: { name: string; value: number }[] = [];
