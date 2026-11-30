import { ArrowUpRight, CalendarDays, CircleDollarSign, Flag, Plus, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeading, Stat, Tag } from "../components/UI";
import type { Tournament } from "../lib/types";
export default function Dashboard({tournaments}:{tournaments:Tournament[]}) {
 const active=tournaments.filter(t=>t.status==="active");
 const teams=tournaments.reduce((n,t)=>n+t.teams.length,0);
 const matches=tournaments.reduce((n,t)=>n+t.matches.length,0);
 return <><PageHeading eyebrow="MONDAY, 30 NOVEMBER 2026" title="Good morning, Abdullah" description="Here’s what’s happening across your football operations." action={<Link className="btn primary" to="/tournaments/new"><Plus size={17}/> Create tournament</Link>}/>
 <div className="stats-grid"><Stat label="Active tournaments" value={String(active.length).padStart(2,"0")} change="Across your workspace" icon={<Flag/>}/><Stat label="Registered teams" value={String(teams).padStart(2,"0")} change="Across all tournaments" icon={<Users/>}/><Stat label="Fixtures created" value={String(matches).padStart(2,"0")} change="Scheduled and completed" icon={<CalendarDays/>}/><Stat label="Entry fees tracked" value="₦45,000" change="Demo data · 3 paid teams" icon={<CircleDollarSign/>}/></div>
 <div className="content-grid"><section className="panel"><div className="panel-head"><div><h2>Your tournaments</h2><p>Monitor your competitions at a glance</p></div><Link to="/tournaments" className="text-link">View all <ArrowUpRight size={15}/></Link></div>
 {tournaments.map(t=><Link className="tournament-row" to={`/tournaments/${t.id}`} key={t.id}><div className="trophy">🏆</div><div className="row-main"><b>{t.name}</b><small>{t.venue} · {t.teams.length} teams</small></div><Tag tone={t.status==="active"?"green":"grey"}>{t.status}</Tag><span className="row-arrow">↗</span></Link>)}
 {tournaments.length===0 && <p className="muted">No tournaments yet. Create your first competition.</p>}</section>
 <section className="panel"><div className="panel-head"><div><h2>Quick actions</h2><p>Common organizer tasks</p></div></div><div className="quick-actions"><Link to="/tournaments/new"><span className="quick-icon blue-bg"><Plus/></span><span><b>Create tournament</b><small>Set up a new competition</small></span><ArrowUpRight/></Link><Link to="/teams"><span className="quick-icon purple-bg"><Users/></span><span><b>Register a team</b><small>Add teams and player squads</small></span><ArrowUpRight/></Link><Link to="/matchday"><span className="quick-icon orange-bg"><CalendarDays/></span><span><b>Record a result</b><small>Open the match day console</small></span><ArrowUpRight/></Link><Link to="/pages"><span className="quick-icon green-bg"><Flag/></span><span><b>View public pages</b><small>Share fixtures and results</small></span><ArrowUpRight/></Link></div></section></div>
 <div className="notice"><div className="notice-icon">✦</div><div><b>Built for the touchline.</b><p>Match Day Console saves score entries locally when your connection drops and queues them for synchronization when you're back online. This starter demonstrates local queue behaviour; production sync still needs a secured backend.</p></div></div>
 </>;
}
