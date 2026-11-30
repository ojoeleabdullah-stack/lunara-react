import type { FormatCode, Match, Team } from "./types";

const id = () => Math.random().toString(36).slice(2, 10);
const match = (round: number, homeId: string, awayId: string, index: number): Match => ({
  id: id(), round, homeId, awayId, status: "scheduled",
  kickoff: new Date(Date.now() + index * 86400000).toISOString()
});
export function generateFixtures(teams: Team[], format: FormatCode): Match[] {
  const ids = teams.map(t => t.id);
  if (format === "CUSTOM_MANUAL" || format === "FESTIVAL") return [];
  if (format === "LEAGUE_SINGLE" || format === "LEAGUE_DOUBLE" || format === "LEAGUE_SPLIT" || format === "LEAGUE_PLAYOFFS" || format === "MULTI_GROUP_LEAGUE") {
    const list = [...ids]; if (list.length % 2) list.push("BYE");
    const n = list.length, rounds: Match[] = []; let day = 0;
    for (let r = 0; r < n - 1; r++) {
      for (let i = 0; i < n / 2; i++) {
        const a = list[i], b = list[n - 1 - i];
        if (a !== "BYE" && b !== "BYE") rounds.push(match(r + 1, r % 2 ? b : a, r % 2 ? a : b, day++));
      }
      list.splice(1, 0, list.pop()!);
    }
    if (format === "LEAGUE_DOUBLE") return [...rounds, ...rounds.map(m => match(m.round + n - 1, m.awayId, m.homeId, day++))];
    return rounds;
  }
  if (format === "KNOCKOUT_SINGLE" || format === "KNOCKOUT_DOUBLE" || format === "KNOCKOUT_TWO_LEGGED") {
    const padded = [...ids]; let size = 1; while (size < padded.length) size *= 2;
    while (padded.length < size) padded.push("BYE");
    const result: Match[] = [];
    for (let i = 0; i < padded.length; i += 2) {
      const a = padded[i], b = padded[i + 1];
      if (a !== "BYE" && b !== "BYE") {
        result.push(match(1, a, b, i));
        if (format === "KNOCKOUT_TWO_LEGGED") result.push(match(2, b, a, i + 1));
      }
    }
    return result;
  }
  if (format === "GROUP_KO" || format === "GROUP_KO_TWO_LEGGED") {
    const groupCount = Math.max(2, Math.ceil(ids.length / 4));
    const groups = Array.from({ length: groupCount }, () => [] as string[]);
    ids.forEach((team, i) => groups[i % groupCount].push(team));
    const result: Match[] = []; let day = 0;
    groups.forEach(group => {
      for (let i = 0; i < group.length; i++) for (let j = i + 1; j < group.length; j++) result.push(match(1, group[i], group[j], day++));
    });
    return result;
  }
  if (format === "SWISS") {
    const result: Match[] = [];
    for (let i = 0; i + 1 < ids.length; i += 2) result.push(match(1, ids[i], ids[i + 1], i));
    return result;
  }
  return [];
}
