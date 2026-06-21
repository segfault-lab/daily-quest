import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "홈" },
  { to: "/today", label: "오늘" },
  { to: "/together", label: "함께" },
  { to: "/profile", label: "내 정보" },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === "/"}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
