import type { SearchScoreGrade } from './searchScoreEngine';

export function formatCompactThb(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) return '—';
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) return `฿${(amount / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `฿${(amount / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `฿${(amount / 1_000).toFixed(1)}K`;
  return `฿${Math.round(amount).toLocaleString()}`;
}

export function formatCompactCount(count: number | null | undefined): string {
  if (count === null || count === undefined || !Number.isFinite(count)) return '—';
  const abs = Math.abs(count);
  if (abs >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (abs >= 10_000) return `${(count / 1_000).toFixed(1)}K`;
  return Math.round(count).toLocaleString();
}

export function getSafeHttpUrl(raw?: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatShortTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function searchGradeSymbol(grade: SearchScoreGrade): string {
  switch (grade) {
    case 'TOP':
      return '★';
    case 'STRONG':
      return '◆';
    case 'MODERATE':
      return '●';
    case 'WEAK':
      return '▾';
    case 'NOT_MONETIZABLE':
      return '✕';
    case 'INSUFFICIENT':
    default:
      return '◌';
  }
}
