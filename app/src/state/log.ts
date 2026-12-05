import { create } from 'zustand';
import type { ServerLogEntry } from '@/platform/types';

const MAX_LOG_ENTRIES = 2000;

let nextLogEntryId = 0;

export type LogLevel = 'error' | 'warning' | 'info';

export interface LogEntry extends ServerLogEntry {
  id: number;
  timestamp: number;
  level: LogLevel;
}

// Python logging writes every level to stderr, so the stream alone doesn't
// say whether a line is a problem: read the level from the line itself.
function logLevel(line: string): LogLevel {
  if (/\b(ERROR|CRITICAL|FATAL)\b|^Traceback|^\w+(Error|Exception)\b/.test(line)) return 'error';
  if (/\bWARN(ING)?\b/.test(line)) return 'warning';
  return 'info';
}

interface LogStore {
  entries: LogEntry[];
  addEntry: (entry: ServerLogEntry) => void;
  clear: () => void;
}

export const useLogStore = create<LogStore>((set) => ({
  entries: [],
  addEntry: (entry) =>
    set((state) => {
      const newEntry: LogEntry = {
        ...entry,
        id: nextLogEntryId++,
        timestamp: Date.now(),
        level: logLevel(entry.line),
      };
      const entries = [...state.entries, newEntry];
      if (entries.length > MAX_LOG_ENTRIES) {
        return { entries: entries.slice(entries.length - MAX_LOG_ENTRIES) };
      }
      return { entries };
    }),
  clear: () => set({ entries: [] }),
}));
