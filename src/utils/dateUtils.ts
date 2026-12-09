import { HistoricalEvent } from '../types/timeline';

export const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const MONTH_SHORT_MAP: Record<string, number> = {
  jan: 1,
  januari: 1,
  feb: 2,
  februari: 2,
  mar: 3,
  maret: 3,
  apr: 4,
  april: 4,
  mei: 5,
  may: 5,
  jun: 6,
  juni: 6,
  jul: 7,
  juli: 7,
  ags: 8,
  agu: 8,
  agust: 8,
  agustus: 8,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  okt: 10,
  oktober: 10,
  oct: 10,
  october: 10,
  nov: 11,
  nop: 11,
  november: 11,
  des: 12,
  desember: 12,
  dec: 12,
  december: 12,
};

export function formatDateIndo(date: Date): string {
  const d = date.getDate();
  const m = MONTH_NAMES_ID[date.getMonth()];
  const y = date.getFullYear();
  return `${d} ${m} ${y}`;
}

export function toInputDateFormat(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface ParsedDateResult {
  day?: number;
  month?: number; // 1-12
  year?: number;
  date?: Date;
  raw: string;
}

/**
 * Parses user input for dates, e.g.:
 * - "12 Agustus 1981"
 * - "12 Ags 1981"
 * - "12-08-1981" or "12/08/1981"
 * - "1981-08-12"
 * - "Agustus 1981"
 * - "1981"
 */
export function parseDateInput(query: string): ParsedDateResult | null {
  if (!query) return null;
  const clean = query.trim().toLowerCase();

  // Pattern 1: ISO YYYY-MM-DD
  const isoMatch = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    const y = parseInt(isoMatch[1], 10);
    const m = parseInt(isoMatch[2], 10);
    const d = parseInt(isoMatch[3], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return {
        year: y,
        month: m,
        day: d,
        date: new Date(y, m - 1, d),
        raw: query,
      };
    }
  }

  // Pattern 2: DD-MM-YYYY or DD/MM/YYYY
  const ddmmyyyyMatch = clean.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
  if (ddmmyyyyMatch) {
    const d = parseInt(ddmmyyyyMatch[1], 10);
    const m = parseInt(ddmmyyyyMatch[2], 10);
    const y = parseInt(ddmmyyyyMatch[3], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return {
        year: y,
        month: m,
        day: d,
        date: new Date(y, m - 1, d),
        raw: query,
      };
    }
  }

  // Pattern 3: Text like "12 Agustus 1981" or "12 ags 1981"
  const textMatch = clean.match(/^(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})$/);
  if (textMatch) {
    const d = parseInt(textMatch[1], 10);
    const monthKey = textMatch[2].toLowerCase();
    const y = parseInt(textMatch[3], 10);
    const m = MONTH_SHORT_MAP[monthKey];
    if (m && d >= 1 && d <= 31) {
      return {
        year: y,
        month: m,
        day: d,
        date: new Date(y, m - 1, d),
        raw: query,
      };
    }
  }

  // Pattern 4: Month and Year only, e.g. "Agustus 1981"
  const monthYearMatch = clean.match(/^([a-zA-Z]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const monthKey = monthYearMatch[1].toLowerCase();
    const y = parseInt(monthYearMatch[2], 10);
    const m = MONTH_SHORT_MAP[monthKey];
    if (m) {
      return {
        year: y,
        month: m,
        date: new Date(y, m - 1, 1),
        raw: query,
      };
    }
  }

  // Pattern 5: Year only, e.g. "1981"
  const yearMatch = clean.match(/^(\d{4})$/);
  if (yearMatch) {
    const y = parseInt(yearMatch[1], 10);
    if (y >= 1945 && y <= 2030) {
      return {
        year: y,
        date: new Date(y, 0, 1),
        raw: query,
      };
    }
  }

  return null;
}

/**
 * Finds the closest events to a target date
 */
export function findClosestEvents(
  targetDate: Date,
  events: HistoricalEvent[],
  limit = 3
): { event: HistoricalEvent; diffDays: number }[] {
  const targetMs = targetDate.getTime();

  return [...events]
    .map((event) => {
      const eventDate = new Date(event.tahun, event.bulan - 1, event.hari);
      const diffMs = Math.abs(eventDate.getTime() - targetMs);
      const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
      return { event, diffDays };
    })
    .sort((a, b) => a.diffDays - b.diffDays)
    .slice(0, limit);
}
