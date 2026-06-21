import { useEffect, useMemo, useState } from "react";
import { db, getProgress } from "../../storage/db";
import { todayKey } from "../../shared/lib/date";
import { calculateXp, isMissionSuccess } from "./missionRules";
import type { DailyMission, MissionInput } from "./missionTypes";
import type { UserProgress } from "../streak/streakTypes";
import { applyMissionToProgress, isRecoveryDay } from "../streak/streakRules";

const emptyInput: MissionInput = {
  qt: false,
  prayer: false,
  bible: false,
  recoveryDone: false,
};

export function useTodayMission() {
  const [date] = useState(todayKey());
  const [input, setInput] = useState<MissionInput>(emptyInput);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [savedMission, setSavedMission] = useState<DailyMission | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    async function load() {
      const [loadedProgress, mission] = await Promise.all([
        getProgress(),
        db.dailyMissions.get(date),
      ]);
      if (!alive) return;
      if (mission) {
        setInput({ qt: mission.qt, prayer: mission.prayer, bible: mission.bible, recoveryDone: mission.recoveryDone });
        setSavedMission(mission);
      }
      setProgress(loadedProgress);
      setLoading(false);
    }
    load();
    return () => { alive = false; };
  }, [date]);

  const success = useMemo(() => isMissionSuccess(input), [input]);
  const recoveryDay = progress ? isRecoveryDay(progress, date) : false;
  const xpPreview = useMemo(
    () => calculateXp({ ...input, success, isRecoveryDay: recoveryDay }),
    [input, success, recoveryDay]
  );

  function toggle(key: keyof MissionInput) {
    setInput((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  async function save() {
    if (!progress) return;
    const mission: DailyMission = {
      date,
      ...input,
      success,
      xpEarned: xpPreview,
      updatedAt: new Date().toISOString(),
    };
    const updatedProgress = applyMissionToProgress({
      progress,
      mission,
      previousMission: savedMission,
    });
    await db.transaction("rw", db.dailyMissions, db.progress, async () => {
      await db.dailyMissions.put(mission);
      await db.progress.put(updatedProgress);
    });
    setSavedMission(mission);
    setProgress(updatedProgress);
  }

  return {
    date,
    input,
    progress,
    loading,
    success,
    recoveryDay,
    xpPreview,
    savedMission,
    toggle,
    save,
  };
}
