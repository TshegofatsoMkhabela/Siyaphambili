import React from 'react';
import { Language } from '../types';
import { Globe, ArrowRight } from 'lucide-react';

interface NavBarProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  onGetStarted: () => void;
  showGetStarted: boolean; // Only visible on pre-login pages
  id?: string;
}

export const LANGUAGES: { code: Language; name: string; label: string }[] = [
  { code: 'en', name: 'English', label: 'English' },
  { code: 'zu', name: 'isiZulu', label: 'isiZulu' },
  { code: 'xh', name: 'isiXhosa', label: 'isiXhosa' },
  { code: 'af', name: 'Afrikaans', label: 'Afrikaans' },
  { code: 'st', name: 'Sesotho', label: 'Sesotho' },
];

export const NAV_TRANSLATIONS: Record<Language, { logo: string; getStarted: string; langLabel: string }> = {
  en: { logo: "OpportunityMatch", getStarted: "Get Started Now", langLabel: "Language" },
  zu: { logo: "OpportunityMatch", getStarted: "Qala Manje", langLabel: "Ulimi" },
  xh: { logo: "OpportunityMatch", getStarted: "Qala Ngoku", langLabel: "Ulwimi" },
  af: { logo: "OpportunityMatch", getStarted: "Begin Nou", langLabel: "Taal" },
  st: { logo: "OpportunityMatch", getStarted: "Qala Hona Joale", langLabel: "Puo" }
};

export default function NavBar({
  currentLanguage,
  onLanguageChange,
  onGetStarted,
  showGetStarted,
  id
}: NavBarProps) {
  const trans = NAV_TRANSLATIONS[currentLanguage] || NAV_TRANSLATIONS.en;

  return (
    <nav
      id={id || "app-navbar"}
      className="sticky top-0 z-40 bg-[#FAF9F6] border-b-4 border-black shadow-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Wordmark */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={onGetStarted}>
            <span className="font-black text-xl tracking-tight text-black flex items-center gap-1.5 uppercase">
              <span className="bg-[#FFE500] text-black border-2 border-black p-1 rounded-md text-sm shrink-0 font-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">ZA</span>
              Siyaphambili
            </span>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Selector */}
            <div className="relative group">
              <button
                id="language-select-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-black rounded-md text-xs font-black uppercase text-black hover:bg-neutral-100 transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <Globe className="w-4 h-4 text-black stroke-[2.5px]" />
                <span className="hidden sm:inline">
                  {LANGUAGES.find((l) => l.code === currentLanguage)?.name}
                </span>
                <span className="inline sm:hidden">
                  {currentLanguage.toUpperCase()}
                </span>
              </button>
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-40 bg-white border-3 border-black rounded-md shadow-[4px_4px_0px_rgba(0,0,0,1)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                <div className="py-1">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => onLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-xs font-bold uppercase transition-colors hover:bg-[#FFE500] ${
                        currentLanguage === lang.code
                          ? 'font-black bg-[#FFE500] text-black border-b border-black'
                          : 'text-black'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Get Started Button */}
            {showGetStarted && (
              <button
                id="navbar-cta-get-started"
                onClick={onGetStarted}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#00E575] text-black border-2 border-black rounded-md text-xs font-black uppercase hover:bg-emerald-400 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              >
                {trans.getStarted}
                <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
