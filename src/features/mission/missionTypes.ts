export type TodayStatus = "safe" | "incomplete" | "danger" | "recovered" | "broken";

export type DailyMission = {
  date: string;
  qt: boolean;
  prayer: boolean;
  bible: boolean;
  recoveryDone: boolean;
  success: boolean;
  xpEarned: number;
  updatedAt: string;
};

export type MissionInput = Pick<DailyMission, "qt" | "prayer" | "bible" | "recoveryDone">;
