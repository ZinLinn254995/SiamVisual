import type { RefObject } from 'react';
import {
  BarChart3,
  Bookmark,
  CheckCircle2,
  Clock,
  Compass,
  KeyRound,
  Loader2,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { KalodataLimitSettings, KalodataStatus, Language, Theme } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

export type ActiveTab = 'discover' | 'rank_board' | 'search_history' | 'studio' | 'history';

interface TopBarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: 'discover' | 'rank_board' | 'search_history' | 'history') => void;
  onOpenNewSearch?: () => void;
  isSearching?: boolean;
  language?: Language;
  onToggleLanguage?: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  searchHistoryCount: number;
  savedCount: number;
  kalodataStatus: KalodataStatus;
  kalodataLimits: KalodataLimitSettings;
  isKalodataPanelOpen: boolean;
  onToggleKalodataPanel: () => void;
  headerRef?: RefObject<HTMLElement | null>;
  isHidden?: boolean;
  isBottomNavHidden?: boolean;
  onRevealHeader?: () => void;
  studioReturnTab?: 'discover' | 'rank_board' | 'history';
  t: Translations;
}

function formatCompactCredits(n: number): string {
  return Number.isInteger(n)
    ? n.toLocaleString()
    : n.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 2 });
}

function formatNavCount(n: number): string {
  return n > 99 ? '99+' : String(n);
}

export function TopBar({
  activeTab,
  onNavigate,
  onOpenNewSearch,
  isSearching = false,
  language = 'my',
  theme,
  onToggleTheme,
  searchHistoryCount,
  savedCount,
  kalodataStatus,
  kalodataLimits,
  isKalodataPanelOpen,
  onToggleKalodataPanel,
  headerRef,
  isHidden = false,
  isBottomNavHidden,
  onRevealHeader,
  studioReturnTab = 'discover',
  t,
}: TopBarProps) {
  const hideBottomNav = isBottomNavHidden ?? isHidden;
  const isDiscoverActive =
    activeTab === 'discover' || (activeTab === 'studio' && studioReturnTab === 'discover');
  const isRankBoardActive =
    activeTab === 'rank_board' || (activeTab === 'studio' && studioReturnTab === 'rank_board');
  const isSearchHistoryActive = activeTab === 'search_history';
  const isHistoryActive =
    activeTab === 'history' || (activeTab === 'studio' && studioReturnTab === 'history');
  const hasLimit =
    kalodataLimits.maxSpendCredits !== null || kalodataLimits.minBalanceReserve !== null;

  const navItemClass = (active: boolean, hasCountBadge = false) =>
    `relative h-12 sm:h-14 min-w-[44px] sm:px-2 rounded-xl flex items-center justify-center ${
      hasCountBadge ? 'sm:gap-3' : 'sm:gap-2'
    } transition-colors duration-150 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
      active
        ? 'text-teal-600 dark:text-teal-400'
        : 'text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
    }`;

  const activeIndicatorClass =
    'absolute bottom-1 sm:bottom-0 w-5 sm:w-auto sm:inset-x-3 lg:inset-x-4 h-[2.5px] sm:h-[3px] rounded-full bg-teal-600 dark:bg-teal-400';

  const navLabelClass = (active: boolean) =>
    `hidden sm:inline text-[13px] leading-none tracking-tight whitespace-nowrap truncate ${
      active ? 'font-semibold' : 'font-medium'
    }`;

  return (
    <>
      <header
        ref={headerRef}
        onFocusCapture={() => {
          if (isHidden) onRevealHeader?.();
        }}
        className={`sticky top-0 z-30 pt-[env(safe-area-inset-top)] border-b border-slate-200/80 dark:border-slate-800/90 bg-[#F8FAFC]/95 dark:bg-[#0B1117]/95 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-15 mobile-landscape-header-row flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            aria-label={`SiamVisual — ${t.nav.discover}`}
            className="font-display text-[15px] sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-md px-1 -ml-1 cursor-pointer"
          >
            SiamVisual
          </button>

          {/* Utility Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleKalodataPanel}
              aria-expanded={isKalodataPanelOpen}
              className={`relative h-9 px-2 sm:px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1 sm:gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 before:content-[""] before:absolute before:-inset-1 sm:before:hidden ${
                isKalodataPanelOpen
                  ? 'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200'
                  : kalodataStatus.connected
                    ? 'border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#131B24] text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600'
                    : 'border-amber-300 dark:border-amber-700/70 bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 hover:border-amber-400'
              }`}
            >
              {kalodataStatus.connected ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="font-mono-num font-semibold max-w-[72px] sm:max-w-none truncate">
                    {kalodataStatus.balance?.available !== null &&
                    kalodataStatus.balance?.available !== undefined
                      ? `${formatCompactCredits(kalodataStatus.balance.available)} ${t.nav.creditsShort}`
                      : 'OK'}
                  </span>
                  {hasLimit && (
                    <span className="hidden xl:inline text-[11px] text-teal-700 dark:text-teal-400 font-medium">
                      · Limit
                    </span>
                  )}
                </>
              ) : (
                <>
                  <KeyRound className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{t.nav.connectApiShort}</span>
                  <span className="sm:hidden">API</span>
                </>
              )}
            </button>

            <PWAInstallButton language={language} />

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
              title={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
              className='relative h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#131B24] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors duration-150 active:scale-95 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 before:content-[""] before:absolute before:-inset-1 sm:before:hidden'
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Unified Bottom Navigation Bar: Icon-only on Mobile, Inline Icon + Page Name on Tablet & Desktop */}
      <nav
        aria-label="Main navigation"
        aria-hidden={hideBottomNav}
        onFocusCapture={() => {
          if (hideBottomNav) onRevealHeader?.();
        }}
        className={`fixed bottom-0 inset-x-0 z-40 overflow-visible border-t border-slate-200/85 dark:border-slate-800/90 bg-[#F8FAFC]/95 dark:bg-[#0B1117]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.14)] dark:shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.55)] lg:bottom-4 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:w-[680px] lg:max-w-[calc(100vw-2rem)] lg:rounded-2xl lg:border lg:border-slate-200/90 lg:dark:border-slate-800 lg:pb-0 lg:shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] lg:dark:shadow-[0_14px_34px_-8px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          hideBottomNav
            ? 'translate-y-[calc(100%+1.75rem)] pointer-events-none lg:translate-y-0 lg:pointer-events-auto'
            : 'translate-y-0'
        }`}
      >
        <div className="max-w-lg sm:max-w-3xl mx-auto grid grid-cols-5 sm:grid-cols-[1fr_1fr_auto_1fr_1fr] items-center h-14 px-2 sm:px-4 mobile-landscape-bottom-nav-row">
          {/* 1. Discover */}
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            aria-label={t.nav.discover}
            title={t.nav.discover}
            aria-current={isDiscoverActive ? 'page' : undefined}
            className={navItemClass(isDiscoverActive)}
          >
            <Compass
              className="w-[22px] h-[22px] sm:w-5 sm:h-5 shrink-0"
              strokeWidth={isDiscoverActive ? 2.25 : 1.8}
            />
            <span className={navLabelClass(isDiscoverActive)}>{t.nav.discover}</span>
            {isDiscoverActive && <span aria-hidden="true" className={activeIndicatorClass} />}
          </button>

          {/* 2. Rank Board */}
          <button
            type="button"
            onClick={() => onNavigate('rank_board')}
            aria-label={t.nav.rankBoard}
            title={t.nav.rankBoard}
            aria-current={isRankBoardActive ? 'page' : undefined}
            className={navItemClass(isRankBoardActive)}
          >
            <BarChart3
              className="w-[22px] h-[22px] sm:w-5 sm:h-5 shrink-0"
              strokeWidth={isRankBoardActive ? 2.25 : 1.8}
            />
            <span className={navLabelClass(isRankBoardActive)}>{t.nav.rankBoard}</span>
            {isRankBoardActive && <span aria-hidden="true" className={activeIndicatorClass} />}
          </button>

          {/* 3. Center Raised Circular Search FAB */}
          <div className="flex items-center justify-center sm:px-3">
            <button
              type="button"
              disabled={isSearching}
              onClick={() => {
                if (onOpenNewSearch) {
                  onOpenNewSearch();
                } else {
                  onNavigate('discover');
                }
              }}
              aria-label={t.search.openSearchBoxBtn}
              title={t.search.openSearchBoxBtn}
              className="relative -mt-6 w-14 h-14 rounded-full bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 ring-[4px] ring-[#F8FAFC] dark:ring-[#0B1117] shadow-lg shadow-teal-600/30 dark:shadow-teal-500/25 inline-flex items-center justify-center transition-all duration-150 hover:scale-[1.04] active:scale-95 disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-500"
            >
              {isSearching ? (
                <Loader2 className="w-6 h-6 animate-spin shrink-0" strokeWidth={2.25} />
              ) : (
                <Search className="w-6 h-6 shrink-0" strokeWidth={2.25} />
              )}
            </button>
          </div>

          {/* 4. Search History */}
          <button
            type="button"
            onClick={() => onNavigate('search_history')}
            aria-label={
              searchHistoryCount > 0
                ? `${t.nav.searchHistory} (${searchHistoryCount})`
                : t.nav.searchHistory
            }
            title={
              searchHistoryCount > 0
                ? `${t.nav.searchHistory} (${searchHistoryCount})`
                : t.nav.searchHistory
            }
            aria-current={isSearchHistoryActive ? 'page' : undefined}
            className={navItemClass(isSearchHistoryActive, searchHistoryCount > 0)}
          >
            <span className="relative inline-flex items-center justify-center shrink-0">
              <Clock
                className="w-[22px] h-[22px] sm:w-5 sm:h-5 shrink-0"
                strokeWidth={isSearchHistoryActive ? 2.25 : 1.8}
              />
              {searchHistoryCount > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full inline-flex items-center justify-center font-mono-num tabular-nums text-[10px] font-bold leading-none ring-2 ring-[#F8FAFC] dark:ring-[#0B1117] transition-colors ${
                    isSearchHistoryActive
                      ? 'bg-teal-600 dark:bg-teal-400 text-white dark:text-slate-950'
                      : 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-950'
                  }`}
                >
                  {formatNavCount(searchHistoryCount)}
                </span>
              )}
            </span>
            <span className={navLabelClass(isSearchHistoryActive)}>{t.nav.searchHistory}</span>
            {isSearchHistoryActive && <span aria-hidden="true" className={activeIndicatorClass} />}
          </button>

          {/* 5. Saved Products */}
          <button
            type="button"
            onClick={() => onNavigate('history')}
            aria-label={savedCount > 0 ? `${t.nav.history} (${savedCount})` : t.nav.history}
            title={savedCount > 0 ? `${t.nav.history} (${savedCount})` : t.nav.history}
            aria-current={isHistoryActive ? 'page' : undefined}
            className={navItemClass(isHistoryActive, savedCount > 0)}
          >
            <span className="relative inline-flex items-center justify-center shrink-0">
              <Bookmark
                className="w-[22px] h-[22px] sm:w-5 sm:h-5 shrink-0"
                strokeWidth={isHistoryActive ? 2.25 : 1.8}
              />
              {savedCount > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full inline-flex items-center justify-center font-mono-num tabular-nums text-[10px] font-bold leading-none ring-2 ring-[#F8FAFC] dark:ring-[#0B1117] transition-colors ${
                    isHistoryActive
                      ? 'bg-teal-600 dark:bg-teal-400 text-white dark:text-slate-950'
                      : 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-950'
                  }`}
                >
                  {formatNavCount(savedCount)}
                </span>
              )}
            </span>
            <span className={navLabelClass(isHistoryActive)}>{t.nav.history}</span>
            {isHistoryActive && <span aria-hidden="true" className={activeIndicatorClass} />}
          </button>
        </div>
      </nav>
    </>
  );
}
