import { useState } from "react";
import { PageHeading, Tag } from "../components/UI";
const sample = [
 {id:"p1",name:"David Okafor",team:"Agege United",position:"Striker",age:"18–21",goals:3,assists:1,apps:5,visibility:"public",verified:true},
 {id:"p2",name:"Samuel Adeyemi",team:"Ikeja Stars",position:"Midfielder",age:"18–21",goals:1,assists:4,apps:6,visibility:"public",verified:false},
 {id:"p3",name:"Ibrahim Musa",team:"Surulere FC",position:"Defender",age:"Under 18",goals:0,assists:0,apps:3,visibility:"private",verified:false}
];
export default function Scouts() {
 const [showPrivate,setShowPrivate]=useState(false);
 const [shortlist,setShortlist]=useState<string[]>([]);
 const players=sample.filter(p=>p.visibility==="public"||showPrivate);
 return <><PageHeading eyebrow="LUNARA SCOUTS · PHASE 1" title="Player records" description="Auto-generated player profiles from tournament registrations and recorded match events. Public scouting search is not enabled in v1."/><div className="notice"><div className="notice-icon">◈</div><div><b>Privacy by default</b><p>Only players with explicit player or guardian opt-in should appear on public scouting pages. This sample illustrates the profile view; production access must be enforced by database policies.</p></div></div><div className="toolbar"><span className="muted">{players.length} sample profiles</span><label className="checkbox-label"><input type="checkbox" checked={showPrivate} onChange={e=>setShowPrivate(e.target.checked)}/> Include private demo record (admin preview)</label></div><div className="player-grid">{players.map(p=><article className="player-card" key={p.id}><div className="player-head"><div className="player-avatar">{p.name.split(" ").map(x=>x[0]).join("")}</div><Tag tone={p.visibility==="public"?"green":"amber"}>{p.visibility}</Tag></div><h3>{p.name}</h3><p>{p.team} · {p.position}</p><div className="player-stats"><div><b>{p.goals}</b><small>Goals</small></div><div><b>{p.assists}</b><small>Assists</small></div><div><b>{p.apps}</b><small>Apps</small></div></div><div className="player-meta"><span>{p.age}</span><span>{p.verified?"Coach confirmed":"Organizer recorded"}</span></div><button className="btn secondary full small" onClick={()=>setShortlist(s=>s.includes(p.id)?s.filter(x=>x!==p.id):[...s,p.id])}>{shortlist.includes(p.id)?"Remove from shortlist":"Add to shortlist"}</button></article>)}</div><p className="muted">Shortlist is temporary in this prototype. Full scouting discovery, verified academy accounts and controlled contact requests are later roadmap work.</p></>;
}
