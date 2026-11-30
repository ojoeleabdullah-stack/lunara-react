import { Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Shell from "./components/Shell";
import Dashboard from "./pages/Dashboard";
import { NewTournament, TournamentDetail, TournamentList } from "./pages/Tournaments";
import Teams from "./pages/Teams";
import MatchDay from "./pages/MatchDay";
import PublicPages from "./pages/PublicPages";
import Fans from "./pages/Fans";
import Scouts from "./pages/Scouts";
import Admin from "./pages/Admin";
import { loadState, saveState } from "./lib/store";
import type { AppState, Prediction, Tournament } from "./lib/types";
export default function App() {
 const [state,setState]=useState<AppState>(()=>loadState());
 useEffect(()=>{saveState(state);},[state]);
 const update=(t:Tournament)=>setState(s=>({...s,tournaments:s.tournaments.map(x=>x.id===t.id?t:x)}));
 const create=(t:Tournament)=>setState(s=>({...s,tournaments:[t,...s.tournaments]}));
 const predict=(p:Prediction)=>setState(s=>({...s,predictions:[p,...s.predictions]}));
 return <Routes><Route element={<Shell/>}>
  <Route index element={<Dashboard tournaments={state.tournaments}/>}/>
  <Route path="tournaments" element={<TournamentList tournaments={state.tournaments}/>}/>
  <Route path="tournaments/new" element={<NewTournament onCreate={create}/>}/>
  <Route path="tournaments/:id" element={<TournamentDetail tournaments={state.tournaments} onUpdate={update}/>}/>
  <Route path="teams" element={<Teams tournaments={state.tournaments} onUpdate={update}/>}/>
  <Route path="matchday" element={<MatchDay tournaments={state.tournaments} onUpdate={update}/>}/>
  <Route path="pages" element={<PublicPages tournaments={state.tournaments}/>}/>
  <Route path="public/:slug" element={<PublicPages tournaments={state.tournaments}/>}/>
  <Route path="fans" element={<Fans tournaments={state.tournaments} predictions={state.predictions} onPredict={predict}/>}/>
  <Route path="scouts" element={<Scouts/>}/>
  <Route path="admin" element={<Admin/>}/>
 </Route><Route path="*" element={<div className="not-found"><h1>Page not found</h1><a href="/">Return to LUNARA</a></div>}/></Routes>;
}
