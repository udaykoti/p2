import { PredictionResult } from "./types";

const HISTORY_KEY = "hdi-history";
const CURRENT_KEY = "hdi-current";

export interface HistoryEntry extends PredictionResult {
  id: string;
  timestamp: number;
}

export function saveCurrent(result: PredictionResult): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENT_KEY, JSON.stringify(result));
}

export function getCurrent(): PredictionResult | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(CURRENT_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function saveToHistory(result: PredictionResult): void {
  if (typeof window === "undefined") return;
  const entry: HistoryEntry = {
    ...result,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
  };
  const history = getHistory();
  history.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function getHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(HISTORY_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
}

export function removeFromHistory(id: string): void {
  if (typeof window === "undefined") return;
  const history = getHistory().filter((entry) => entry.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}
