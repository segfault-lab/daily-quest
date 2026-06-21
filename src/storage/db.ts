import Dexie, { type Table } from "dexie";
import type { DailyMission } from "../features/mission/missionTypes";
import type { UserProgress } from "../features/streak/streakTypes";
import { createDefaultProgress, DEFAULT_USER_ID } from "../features/streak/streakRules";

class QtQuestDb extends Dexie {
  dailyMissions!: Table<DailyMission, string>;
  progress!: Table<UserProgress, string>;

  constructor() {
    super("qtQuestDb");
    this.version(1).stores({
      dailyMissions: "date",
      progress: "userId",
    });
  }
}

export const db = new QtQuestDb();

export async function getProgress(): Promise<UserProgress> {
  const existing = await db.progress.get(DEFAULT_USER_ID);
  if (existing) return existing;
  const initial = createDefaultProgress();
  await db.progress.put(initial);
  return initial;
}
