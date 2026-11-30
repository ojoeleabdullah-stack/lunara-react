import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Activity, CalendarDays, ChartNoAxesCombined, CircleUserRound, ClipboardList, Compass, Flag, LayoutDashboard, Menu, ShieldCheck, Users, X } from "lucide-react";
import { useState } from "react";
const links = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/tournaments", label: "Tournaments", icon: Flag },
  { to: "/teams", label: "Teams & players", icon: Users },
  { to: "/matchday", label: "Match day console", icon: Activity },
  { to: "/pages", label: "Public pages", icon: CalendarDays },
  { to: "/fans", label: "Fans & predictions", icon: ChartNoAxesCombined },
  { to: "/scouts", label: "Player records", icon: Compass },
  { to: "/admin", label: "Admin & trust", icon: ShieldCheck }
];
export default function Shell() {
  const [open, setOpen] = useState(false); const loc = useLocation();
  const title = links.find(x => x.to === loc.pathname)?.label ?? "LUNARA";
  return <div className="app-shell">
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-mark">L</div><div><b>LUNARA</b><small>GRASSROOTS FOOTBALL</small></div><button className="icon-btn mobile-close" onClick={() => setOpen(false)}><X size={18}/></button></div>
      <div className="workspace"><span className="workspace-dot"/> Organizer workspace <span className="chevron">⌄</span></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><b>Need a hand?</b><span>Visit the organizer guide</span></div><div className="user-mini"><div className="avatar">AO</div><div><b>Abdullah O.</b><small>Platform owner</small></div><span className="more">•••</span></div></div>
    </aside>
    {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu"/>}
    <main className="main-area"><header className="topbar"><button className="icon-btn mobile-menu" onClick={() => setOpen(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{title}</b></div><div className="top-actions"><span className="status-pill"><i/> Pilot workspace</span><button className="icon-btn"><CircleUserRound size={20}/></button></div></header><div className="page-wrap"><Outlet/></div></main>
  </div>;
}
