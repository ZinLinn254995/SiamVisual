import type { ReactNode } from 'react';
import {
  Bookmark,
  Clock,
  Coins,
  Compass,
  Moon,
  Sun,
  Trophy,
} from 'lucide-react';
import { UI_STRINGS } from '../i18n';
import type { KalodataStatus, Language, Theme } from '../types';
import { Chip } from './Chip';
import { IconButton } from './IconButton';

export type AppTab = 'discover' | 'rank' | 'history' | 'saved';

export interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  language: Language;
  onToggleLanguage: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  kalodataStatus: KalodataStatus;
  onOpenCredits: () => void;
  historyCount: number;
  savedCount: number;
  detailPanel?: ReactNode;
  hasOpenDetail?: boolean;
  children: ReactNode;
}

function formatBalanceChip(status: KalodataStatus, connectLabel: string, unit: string): string {
  if (!status.connected) return connectLabel;
  const avail = status.balance?.available;
  if (avail === null || avail === undefined || !Number.isFinite(avail)) {
    return `— ${unit}`;
  }
  const rounded = Math.round(avail * 100) / 100;
  const formatted = Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toFixed(2).replace(/0$/, '');
  return `${formatted} ${unit}`;
}

function BrandMark() {
  return (
    <div className="inline-flex items-center gap-2 shrink-0 select-none">
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-lg bg-[var(--accent)] text-[var(--accent-on)] inline-flex items-center justify-center font-semibold text-xs tracking-tight"
      >
        SV
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
        SiamVisual
      </span>
    </div>
  );
}

export function AppShell({
  activeTab,
  onSelectTab,
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
  kalodataStatus,
  onOpenCredits,
  historyCount,
  savedCount,
  detailPanel,
  hasOpenDetail = false,
  children,
}: AppShellProps) {
  const ui = UI_STRINGS[language];

  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: typeof Compass;
    badge?: number;
  }> = [
    { id: 'discover', label: ui.nav.discover, icon: Compass },
    { id: 'rank', label: ui.nav.rank, icon: Trophy },
    {
      id: 'history',
      label: ui.nav.history,
      icon: Clock,
      badge: historyCount > 0 ? historyCount : undefined,
    },
    {
      id: 'saved',
      label: ui.nav.saved,
      icon: Bookmark,
      badge: savedCount > 0 ? savedCount : undefined,
    },
  ];

  const creditLabel = formatBalanceChip(
    kalodataStatus,
    ui.topBar.connect,
    ui.topBar.creditsUnit
  );

  const themeLabel = theme === 'dark' ? ui.topBar.themeLight : ui.topBar.themeDark;

  const creditChip = (
    <Chip
      compact
      onClick={onOpenCredits}
      selected={kalodataStatus.connected}
      icon={<Coins className="w-3.5 h-3.5" />}
      className="font-mono-num tabular-nums"
    >
      {creditLabel}
    </Chip>
  );

  const themeButton = (
    <IconButton
      icon={theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      label={themeLabel}
      variant="ghost"
      onClick={onToggleTheme}
    />
  );

  const languageButton = (
    <button
      type="button"
      onClick={onToggleLanguage}
      aria-label={ui.topBar.switchLang}
      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-2.5 rounded-[var(--radius-control)] text-xs font-semibold tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
    >
      {language === 'my' ? 'MY' : 'EN'}
    </button>
  );

  return (
    <div className="min-h-dvh bg-[var(--surface-canvas)] text-[var(--text-primary)] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar (>=1024px) */}
      <aside className="hidden lg:flex lg:flex-col w-60 shrink-0 sticky top-0 h-dvh border-r border-[var(--border-subtle)] bg-[var(--surface-card)]">
        <div className="h-16 px-5 flex items-center border-b border-[var(--border-subtle)]">
          <BrandMark />
        </div>

        <nav aria-label="Primary" className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 min-h-[44px] px-3.5 rounded-[var(--radius-control)] text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate flex-1 text-left">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="font-mono-num tabular-nums text-xs text-[var(--text-muted)]">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between gap-1.5">
            {creditChip}
            <div className="flex items-center gap-0.5 shrink-0">
              {themeButton}
              {languageButton}
            </div>
          </div>
        </div>
      </aside>

      {/* Phone & Tablet Slim Top Bar (<1024px) */}
      <header className="lg:hidden sticky top-0 z-30 pt-safe bg-[var(--surface-overlay)] backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div className="h-14 px-3.5 sm:px-5 flex items-center justify-between gap-2">
          <BrandMark />
          <div className="flex items-center gap-1 shrink-0">
            {creditChip}
            {themeButton}
            {languageButton}
          </div>
        </div>
      </header>

      {/* Main Content + Desktop Side Detail Split */}
      <div className="flex-1 min-w-0 flex">
        <main
          className={`flex-1 min-w-0 pb-[calc(4.75rem+var(--safe-bottom))] lg:pb-8 ${
            hasOpenDetail ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            {children}
          </div>
        </main>

        {detailPanel}
      </div>

      {/* Phone & Tablet Fixed Bottom Nav (<1024px) */}
      <nav
        aria-label="Primary"
        className={`lg:hidden fixed bottom-0 inset-x-0 z-30 pb-safe bg-[var(--surface-overlay)] backdrop-blur-md border-t border-[var(--border-subtle)] ${
          hasOpenDetail ? 'hidden' : 'block'
        }`}
      >
        <div className="grid grid-cols-4 h-16 px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  active
                    ? 'text-[var(--accent-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="relative inline-flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.8} />
                  {item.badge !== undefined && (
                    <span className="absolute -top-1.5 -right-3 min-w-[16px] h-4 px-1 rounded-full bg-[var(--accent)] text-[var(--accent-on)] font-mono-num tabular-nums text-[10px] font-semibold inline-flex items-center justify-center leading-none">
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </span>
                <span className="text-[11px] font-medium leading-none truncate max-w-full px-1">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
