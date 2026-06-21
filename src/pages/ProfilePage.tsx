import { useTodayMission } from "../features/mission/useTodayMission";

export function ProfilePage() {
  const { progress, loading } = useTodayMission();
  if (loading || !progress) return <div className="content">불러오는 중...</div>;

  return (
    <>
      <section className="header">
        <h1>내 정보</h1>
        <p>로컬 MVP 상태입니다.</p>
      </section>
      <section className="content">
        <div className="card">
          <h2>진행 상황</h2>
          <p>현재 streak: {progress.currentStreak}일</p>
          <p>최장 streak: {progress.longestStreak}일</p>
          <p>XP: {progress.xp}</p>
          <p>레벨: {progress.level}</p>
          <p>회복권: {progress.shields}개</p>
        </div>
        <div className="card">
          <h2>설치 안내</h2>
          <p className="muted">Android Chrome에서 메뉴를 열고 “홈 화면에 추가”를 선택하면 앱처럼 사용할 수 있습니다.</p>
        </div>
      </section>
    </>
  );
}
