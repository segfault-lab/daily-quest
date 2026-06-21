import { Outlet } from "react-router-dom";
import { BottomNav } from "./BottomNav";

export function AppLayout() {
  return (
    <main className="app-shell">
      <Outlet />
      <BottomNav />
    </main>
  );
}
