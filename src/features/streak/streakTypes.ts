import type { TodayStatus } from "../mission/missionTypes";

export type UserProgress = {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  shields: number;
  xp: number;
  level: number;
  todayStatus: TodayStatus;
  lastSuccessDate?: string;
  dangerDate?: string;
  updatedAt: string;
};
