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
      className="w-full mt-auto border-t border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-[#070c18]/90 backdrop-blur-md py-4 sm:py-3.5 px-4 sm:px-8 select-none z-20 transition-colors"
      role="contentinfo"
      aria-label="Authentication Page Footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3.5 md:gap-4">
        {/* ─── Left: Brand Emblem & Status ─── */}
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
            <span className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:block">
              Autonomous Higher Education Governance
            </span>
          </div>
        </div>

        {/* ─── Center: Structured Navigation Pill Group (2x2 on mobile, inline on desktop) ─── */}
        <nav 
          aria-label="Legal and support links"
          className="w-full max-w-sm sm:max-w-none sm:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-1 sm:gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-xs"
        >
          <button
            type="button"
            onClick={openPolicyDrawer}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaShieldAlt className="text-emerald-500 text-[11px] shrink-0" />
            <span>Privacy Policy</span>
          </button>

          <button
            type="button"
            onClick={openTermsModal}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaFileContract className="text-indigo-500 text-[11px] shrink-0" />
            <span>Terms of Service</span>
          </button>

          <button
            type="button"
            onClick={openPreferences}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaCookieBite className="text-amber-500 text-[11px] shrink-0" />
            <span>Cookies</span>
          </button>

          <button
            type="button"
            onClick={openReportIssueModal}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-white dark:hover:bg-slate-800/90 transition cursor-pointer whitespace-nowrap"
          >
            <FaBug className="text-rose-400 text-[11px] shrink-0" />
            <span>Report Issue</span>
          </button>
        </nav>

        {/* ─── Right: Security Status & Copyright ─── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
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
