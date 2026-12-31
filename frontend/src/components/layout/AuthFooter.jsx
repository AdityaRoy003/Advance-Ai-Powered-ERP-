import React from 'react';
import { FaShieldAlt, FaFileContract, FaCookieBite, FaBug, FaLock } from 'react-icons/fa';
import { useCookieConsent } from '../../context/CookieConsentContext';
import { useSupportModals } from '../../context/SupportModalContext';
import EduVerseEmblem from '../common/EduVerseEmblem';

export default function AuthFooter() {
  const currentYear = new Date().getFullYear();
  const { openPreferences, openPolicyDrawer } = useCookieConsent();
  const { openReportIssueModal, openTermsModal } = useSupportModals();

  return (
    <footer
      className="w-full mt-auto select-none z-20 transition-colors md:border-t md:border-slate-200/80 md:dark:border-slate-800/80 md:bg-white/75 md:dark:bg-[#070c18]/90 md:backdrop-blur-md py-4 md:py-3.5 px-4 sm:px-8"
      role="contentinfo"
      aria-label="Authentication Page Footer"
    >
      {/* ─── Mobile: Ultra-minimal, borderless auth footer (Stripe / Linear style) ─── */}
      <div className="md:hidden flex flex-col items-center gap-1.5 text-center">
        <nav
          aria-label="Legal and support links"
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400"
        >
          <button
            type="button"
            onClick={openPolicyDrawer}
            className="hover:text-indigo-500 dark:hover:text-slate-200 transition cursor-pointer whitespace-nowrap py-0.5"
          >
            Privacy
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={openTermsModal}
            className="hover:text-indigo-500 dark:hover:text-slate-200 transition cursor-pointer whitespace-nowrap py-0.5"
          >
            Terms
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={openPreferences}
            className="hover:text-indigo-500 dark:hover:text-slate-200 transition cursor-pointer whitespace-nowrap py-0.5"
          >
            Cookies
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={openReportIssueModal}
            className="hover:text-rose-500 dark:hover:text-rose-400 transition cursor-pointer whitespace-nowrap py-0.5"
          >
            Report Issue
          </button>
        </nav>

        <span className="text-[10px] text-slate-400 dark:text-slate-500 whitespace-nowrap">
          © {currentYear} EduVerse AI
        </span>
      </div>

      {/* ─── Desktop: Full structured footer bar ─── */}
      <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between gap-4">
        {/* Left: Brand Emblem & Status */}
        <div className="flex items-center gap-2.5 shrink-0">
          <EduVerseEmblem size={22} />
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xs tracking-tight text-slate-800 dark:text-white whitespace-nowrap">
                EduVerse AI ERP
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[9px] font-mono font-bold whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Operational
              </span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">
              Autonomous Higher Education Governance
            </span>
          </div>
        </div>

        {/* Center: Structured Navigation Pill Group */}
        <nav
          aria-label="Legal and support links"
          className="flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-xs"
        >
          <button
            type="button"
            onClick={openPolicyDrawer}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaShieldAlt className="text-emerald-500 text-[11px] shrink-0" />
            <span>Privacy Policy</span>
          </button>

          <button
            type="button"
            onClick={openTermsModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaFileContract className="text-indigo-500 text-[11px] shrink-0" />
            <span>Terms of Service</span>
          </button>

          <button
            type="button"
            onClick={openPreferences}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaCookieBite className="text-amber-500 text-[11px] shrink-0" />
            <span>Cookie Preferences</span>
          </button>

          <button
            type="button"
            onClick={openReportIssueModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaBug className="text-rose-400 text-[11px] shrink-0" />
            <span>Report Issue</span>
          </button>
        </nav>

        {/* Right: Security Status & Copyright */}
        <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-400 font-medium whitespace-nowrap">
            <FaLock className="text-indigo-500 dark:text-indigo-400 text-[9px] shrink-0" />
            256-Bit SSL Encrypted
          </span>
          <span className="font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
            © {currentYear} EduVerse AI
          </span>
        </div>
      </div>
    </footer>
  );
}
