import type { Prediction, Tournament } from "./types";
import { generateFixtures } from "./fixtures";
const KEY = "lunara-react-state-v1";
const demo: Tournament[] = [{
  id: "t1", name: "Lagos Community Champions Cup", slug: "lagos-community-champions-cup",
  format: "LEAGUE_SINGLE", status: "active", venue: "Agege Stadium, Lagos",
  startDate: "2026-12-05", endDate: "2027-01-18", entryFee: 15000, predictionEnabled: true,
  sponsor: "Community Sports Initiative", points: { win: 3, draw: 1, loss: 0 },
  teams: [
    { id: "a", name: "Agege United", shortName: "AGU", manager: "Tunde Balogun", paid: true },
    { id: "b", name: "Ikeja Stars", shortName: "IKS", manager: "Musa Bello", paid: true },
    { id: "c", name: "Surulere FC", shortName: "SUR", manager: "Emeka Obi", paid: false },
    { id: "d", name: "Mainland Rovers", shortName: "MLR", manager: "Kola James", paid: true }
  ],
  matches: [
    { id: "m1", round: 1, homeId: "a", awayId: "b", homeScore: 2, awayScore: 1, status: "completed", kickoff: "2026-11-28T15:00:00Z" },
    { id: "m2", round: 1, homeId: "c", awayId: "d", status: "scheduled", kickoff: "2026-12-05T15:00:00Z" },
    { id: "m3", round: 2, homeId: "a", awayId: "c", status: "scheduled", kickoff: "2026-12-12T15:00:00Z" }
  ]
}];
export interface AppState { tournaments: Tournament[]; predictions: Prediction[]; }
export function loadState(): AppState {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw) as AppState; } catch {}
  return { tournaments: demo, predictions: [] };
}
export function saveState(state: AppState) { localStorage.setItem(KEY, JSON.stringify(state)); }
export function createTournament(input: Omit<Tournament, "id" | "slug" | "teams" | "matches">): Tournament {
  const id = crypto.randomUUID();
  return { ...input, id, slug: input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), teams: [], matches: [] };
}
export { generateFixtures };
