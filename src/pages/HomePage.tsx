import { Link } from "react-router-dom";
import { useTodayMission } from "../features/mission/useTodayMission";

export function HomePage() {
  const { progress, loading, success, recoveryDay } = useTodayMission();

  if (loading || !progress) {
    return <div className="content">불러오는 중...</div>;
  }

  return (
    <>
      <section className="header">
        <h1>Daily Quest</h1>
        <p>오늘도 기록을 지키세요.</p>
      </section>
      <section className="content">
        <div className={`card ${recoveryDay ? "warning" : success ? "success" : ""}`}>
          <div className="row">
            <div>
              <div className="muted">현재 연속</div>
              <div className="stat">{progress.currentStreak}일</div>
            </div>
            <span className="badge">Lv.{progress.level}</span>
          </div>
          <p className="muted">
            최장 {progress.longestStreak}일 · XP {progress.xp} · 회복권 {progress.shields}개
          </p>
        </div>

        <div className="card">
          <h2>{recoveryDay ? "STREAK 위험" : "오늘의 미션"}</h2>
          <p className="muted">
            {recoveryDay
              ? "오늘 회복 미션까지 완료하지 않으면 연속기록이 종료됩니다."
              : "QT, 기도, 말씀읽기 중 2개 이상 완료하면 성공입니다."}
          </p>
          <Link to="/today"><button className="primary-button">오늘 미션 하러 가기</button></Link>
        </div>
      </section>
    </>
  );
}
