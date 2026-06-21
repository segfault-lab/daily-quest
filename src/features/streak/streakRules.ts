import type { DailyMission, TodayStatus } from "../mission/missionTypes";
import type { UserProgress } from "./streakTypes";
import { todayKey, yesterdayKey } from "../../shared/lib/date";

export const DEFAULT_USER_ID = "local-user";

export function createDefaultProgress(): UserProgress {
  return {
    userId: DEFAULT_USER_ID,
    currentStreak: 0,
    longestStreak: 0,
    shields: 0,
    xp: 0,
    level: 1,
    todayStatus: "incomplete",
    updatedAt: new Date().toISOString(),
  };
}

export function isRecoveryDay(progress: UserProgress, date = todayKey()): boolean {
  return progress.todayStatus === "danger" && progress.dangerDate === date;
}

export function deriveCurrentStatus(progress: UserProgress, date = todayKey()): TodayStatus {
  if (!progress.lastSuccessDate) return "incomplete";
  if (progress.lastSuccessDate === date) return progress.todayStatus === "recovered" ? "recovered" : "safe";
  if (progress.lastSuccessDate === yesterdayKey(new Date(`${date}T00:00:00`))) return "incomplete";
  return progress.shields > 0 ? "incomplete" : "danger";
}

export function applyMissionToProgress(input: {
  progress: UserProgress;
  mission: DailyMission;
  previousMission?: DailyMission;
}): UserProgress {
  const { progress, mission, previousMission } = input;
  const alreadyCounted = previousMission?.success === true;
  const recoveryDay = isRecoveryDay(progress, mission.date) || progress.todayStatus === "danger";
  const recoverySuccess = recoveryDay ? mission.success && mission.recoveryDone : false;
  const finalSuccess = recoveryDay ? recoverySuccess : mission.success;

  let currentStreak = progress.currentStreak;
  let shields = progress.shields;
  let todayStatus: TodayStatus = finalSuccess ? "safe" : "incomplete";
  let lastSuccessDate = progress.lastSuccessDate;
  let dangerDate = progress.dangerDate;

  if (finalSuccess && !alreadyCounted) {
    const yesterday = yesterdayKey(new Date(`${mission.date}T00:00:00`));
    currentStreak = lastSuccessDate === yesterday ? currentStreak + 1 : Math.max(1, currentStreak || 1);
    lastSuccessDate = mission.date;
    todayStatus = recoveryDay ? "recovered" : "safe";
    dangerDate = undefined;
    if (currentStreak > 0 && currentStreak % 7 === 0 && shields < 2) {
      shields += 1;
    }
  }

  const longestStreak = Math.max(progress.longestStreak, currentStreak);
  const xp = alreadyCounted ? progress.xp : progress.xp + mission.xpEarned;
  const level = Math.max(1, Math.floor(xp / 300) + 1);

  return {
    ...progress,
    currentStreak,
    longestStreak,
    shields,
    xp,
    level,
    todayStatus,
    lastSuccessDate,
    dangerDate,
    updatedAt: new Date().toISOString(),
  };
}
