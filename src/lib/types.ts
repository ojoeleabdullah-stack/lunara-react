export type Role = "organizer" | "fan" | "scout" | "admin";
export type TournamentStatus = "draft" | "active" | "completed" | "archived";
export type FormatCode =
  | "LEAGUE_SINGLE" | "LEAGUE_DOUBLE" | "LEAGUE_SPLIT" | "LEAGUE_PLAYOFFS"
  | "KNOCKOUT_SINGLE" | "KNOCKOUT_DOUBLE" | "KNOCKOUT_TWO_LEGGED"
  | "GROUP_KO" | "GROUP_KO_TWO_LEGGED" | "SWISS" | "MULTI_GROUP_LEAGUE"
  | "CUSTOM_MANUAL" | "FESTIVAL";
export interface Team { id: string; name: string; shortName: string; manager: string; paid: boolean; }
export interface Player { id: string; name: string; teamId: string; position: string; ageBand: string; goals: number; assists: number; appearances: number; visibility: "private" | "public"; guardianConsent: boolean; }
export interface Match { id: string; round: number; homeId: string; awayId: string; homeScore?: number; awayScore?: number; status: "scheduled" | "live" | "completed" | "postponed"; kickoff: string; }
export interface Tournament {
  id: string; name: string; slug: string; format: FormatCode; status: TournamentStatus; venue: string;
  startDate: string; endDate: string; entryFee: number; predictionEnabled: boolean; sponsor: string;
  teams: Team[]; matches: Match[]; points: { win: number; draw: number; loss: number };
}
export interface Prediction { id: string; name: string; phone: string; matchId: string; home: number; away: number; points: number; }
