import { useTodayMission } from "../features/mission/useTodayMission";

const items = [
  { key: "qt", label: "QT", desc: "오늘 말씀을 묵상했습니다." },
  { key: "prayer", label: "기도", desc: "오늘 기도 시간을 가졌습니다." },
  { key: "bible", label: "말씀읽기", desc: "오늘 성경을 읽었습니다." },
] as const;

export function TodayPage() {
  const { date, input, progress, loading, success, recoveryDay, xpPreview, savedMission, toggle, save } = useTodayMission();

  if (loading || !progress) return <div className="content">불러오는 중...</div>;

  return (
    <>
      <section className="header">
        <h1>오늘 미션</h1>
        <p>{date}</p>
      </section>
      <section className="content">
        {recoveryDay && (
          <div className="card warning">
            <h2>STREAK 위험</h2>
            <p>어제 미션을 놓쳤습니다. 오늘은 기본 미션과 회복 미션을 완료해야 기록을 지킬 수 있습니다.</p>
          </div>
        )}

        <div className="card">
          <h2>기본 미션</h2>
          <p className="muted">3개 중 2개 이상 완료</p>
          {items.map((item) => (
            <button
              key={item.key}
              className={`check-item ${input[item.key] ? "active" : ""}`}
              onClick={() => toggle(item.key)}
            >
              <span>
                <strong>{item.label}</strong><br />
                <span className="muted">{item.desc}</span>
              </span>
              <strong>{input[item.key] ? "완료" : "미완료"}</strong>
            </button>
          ))}
        </div>

        {recoveryDay && (
          <div className="card">
            <h2>회복 미션</h2>
            <button
              className={`check-item ${input.recoveryDone ? "active" : ""}`}
              onClick={() => toggle("recoveryDone")}
            >
              <span>
                <strong>추가 회복 미션</strong><br />
                <span className="muted">기도 5분, 말씀 1장, 또는 회복 묵상 한 줄</span>
              </span>
              <strong>{input.recoveryDone ? "완료" : "미완료"}</strong>
            </button>
          </div>
        )}

        <div className={`card ${success ? "success" : ""}`}>
          <h2>{success ? "성공 조건 달성" : "아직 부족합니다"}</h2>
          <p className="muted">저장 시 예상 XP: {xpPreview}</p>
          {savedMission && <p className="muted">마지막 저장: {new Date(savedMission.updatedAt).toLocaleTimeString()}</p>}
          <button className="primary-button" onClick={save}>저장하기</button>
        </div>
      </section>
    </>
  );
}
