import React, { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Award, BarChart3, Gauge, History, LogOut, Trophy } from "lucide-react";
import { copy } from "../lib/copy";
import { cn } from "../lib/cn";
import { useInsforgeAuth } from "../contexts/InsforgeAuthContext.jsx";
import "./mobile-shell.css";

/**
 * TokenTracker mobile shell.
 *
 * Keeps only the "General" group of the full dashboard: usage, sessions,
 * limits, leaderboard and achievements. The shell is a fixed-height flex
 * column with its own scroll area so the bottom tab bar and the iOS safe
 * areas stay pinned, mirroring the full AppLayout contract.
 */
export const MOBILE_TABS = [
  { id: "usage", to: "/m", icon: BarChart3, labelKey: "nav.usage" },
  { id: "sessions", to: "/m/sessions", icon: History, labelKey: "nav.sessions" },
  { id: "limits", to: "/m/limits", icon: Gauge, labelKey: "nav.limits" },
  { id: "leaderboard", to: "/m/leaderboard", icon: Trophy, labelKey: "nav.leaderboard" },
  { id: "achievements", to: "/m/achievements", icon: Award, labelKey: "nav.achievements" },
];

const BASE_URL = import.meta.env.BASE_URL || "/";

export function MobileShell({ children }) {
  const auth = useInsforgeAuth();
  const location = useLocation();
  const scrollRef = useRef(null);
  const signedIn = Boolean(auth?.signedIn);
  const displayName = auth?.displayName || "";

  // Each tab starts at the top; without this the shared scroll container
  // would keep the previous tab's offset.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [location.pathname]);

  return (
    <div className="tt-mobile-shell bg-oai-gray-50 dark:bg-oai-gray-950 text-oai-black dark:text-oai-white font-sans antialiased">
      <header className="tt-mobile-header border-b border-oai-gray-200 dark:border-oai-gray-800 bg-oai-white dark:bg-oai-gray-900">
        <div className="tt-mobile-header-inner">
          <Link
            to="/m"
            className="flex min-w-0 items-center gap-2 no-underline hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oai-brand-500 rounded-md"
            aria-label={copy("shared.app_name")}
          >
            <img
              src={`${BASE_URL}app-icon.png`}
              alt=""
              width={26}
              height={26}
              className="h-[26px] w-[26px] shrink-0 rounded-lg"
            />
            <span className="truncate text-[15px] font-semibold tracking-tight text-oai-black dark:text-oai-white">
              {copy("shared.app_name")}
            </span>
          </Link>
          {signedIn ? (
            <div className="flex min-w-0 items-center gap-1">
              {displayName ? (
                <span className="max-w-[34vw] truncate text-xs text-oai-gray-500 dark:text-oai-gray-400">
                  {displayName}
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => void auth.signOut()}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-oai-gray-500 hover:bg-oai-gray-100 hover:text-oai-gray-900 dark:text-oai-gray-400 dark:hover:bg-oai-gray-800 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oai-brand-500"
                aria-label={copy("settings.account.signOut")}
                title={copy("settings.account.signOut")}
              >
                <LogOut className="h-[18px] w-[18px]" aria-hidden />
              </button>
            </div>
          ) : null}
        </div>
      </header>

      <div ref={scrollRef} id="app-main-content" tabIndex={-1} className="tt-mobile-scroll flex flex-col">
        {children}
      </div>

      <nav
        className="tt-mobile-tabs border-t border-oai-gray-200 dark:border-oai-gray-800 bg-oai-white/95 dark:bg-oai-gray-900/95"
        aria-label={copy("nav.aside_label")}
      >
        {MOBILE_TABS.map(({ id, to, icon: Icon, labelKey }) => (
          <NavLink
            key={id}
            to={to}
            end={id === "usage"}
            className={({ isActive }) =>
              cn(
                "tt-mobile-tab",
                isActive
                  ? "text-oai-black dark:text-oai-white"
                  : "text-oai-gray-500 dark:text-oai-gray-400",
              )
            }
          >
            <Icon className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden />
            <span className="tt-mobile-tab-label">{copy(labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default MobileShell;
