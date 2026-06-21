import type { MissionInput } from "./missionTypes";

export function completedMissionCount(input: Pick<MissionInput, "qt" | "prayer" | "bible">): number {
  return [input.qt, input.prayer, input.bible].filter(Boolean).length;
}

export function isMissionSuccess(input: Pick<MissionInput, "qt" | "prayer" | "bible">): boolean {
  return completedMissionCount(input) >= 2;
}

export function calculateXp(input: MissionInput & { success: boolean; isRecoveryDay: boolean }): number {
  let xp = 0;
  if (input.qt) xp += 10;
  if (input.prayer) xp += 10;
  if (input.bible) xp += 10;
  if (input.success) xp += 20;
  if (input.isRecoveryDay && input.recoveryDone && input.success) xp += 30;
  return xp;
}
