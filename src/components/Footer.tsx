import React from 'react';
import { Language } from '../types';
import { LANGUAGES } from './NavBar';

interface FooterProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  id?: string;
}

export const FOOTER_TRANSLATIONS: Record<Language, {
  about: string;
  contact: string;
  disclaimer: string;
  copyright: string;
}> = {
  en: {
    about: "About the Platform",
    contact: "Contact Support",
    disclaimer: "Disclaimer: Siyaphambili is an independent opportunity facilitation platform. Outcomes vary by individual profile, qualifications, and external employer decision-making. Success stories are individual paths and do not represent a guarantee of success.",
    copyright: "© 2026 Siyaphambili Opportunity Platform. Empowering South Africans."
  },
  zu: {
    about: "Mayelana nathi",
    contact: "Xhumana nathi",
    disclaimer: "Isexwayiso: I-Siyaphambili iyinkundla ezimele. Imiphumela ihlukahluka kuye ngomlando womuntu ngamunye, iziqu, nezinqumo zabaqashi. Izindaba zokuphumelela ziyizindlela zomuntu ngamunye futhi azisho isiqinisekiso sokuphumelela.",
    copyright: "© 2026 Siyaphambili Opportunity Platform. Ukuhlonyiswa kwama-South Africans."
  },
  xh: {
    about: "Malunga nathi",
    contact: "Qhagamshelana nathi",
    disclaimer: "Ikhabhethi: I-Siyaphambili liqonga elizimeleyo. Iziphumo zahlukile ngokweprofayile yomntu ngamnye, amaphepha emfundo, nezigqibo zabaqeshi. Amabali empumelelo ziindlela zomntu ngamnye kwaye azibonisi siqinisekiso sempumelelo.",
    copyright: "© 2026 Siyaphambili Opportunity Platform. Ukuxhotyiswa kwama-South African."
  },
  af: {
    about: "Oor die Platform",
    contact: "Kontak Ondersteuning",
    disclaimer: "Vrywaring: Siyaphambili is 'n onafhanklike fasiliteringsplatform. Uitkomste wissel na gelang van individuele profiel, kwalifikasies, en eksterne werkgewerbesluite. Suksesverhale is individuele paaie en verteenwoordig nie 'n waarborg van sukses nie.",
    copyright: "© 2026 Siyaphambili Opportunity Platform. Bemagtiging van Suid-Afrikaners."
  },
  st: {
    about: "Mabapi le Rona",
    contact: "Ikopanye le Rona",
    disclaimer: "Tlhokomediso: Siyaphambili ke sethala se ikemetseng. Liphetho li fapana ho latela boemo ba motho ka mong, mangolo, le liqeto tsa bahiri. Lipale tsa katleho ke litsela tsa motho ka mong mme ha li emele tiisetso ea katleho.",
    copyright: "© 2026 Siyaphambili Opportunity Platform. Ho matlafatsa Ma-Afrika Boroa."
  }
};

export default function Footer({
  currentLanguage,
  onLanguageChange,
  id
}: FooterProps) {
  const trans = FOOTER_TRANSLATIONS[currentLanguage] || FOOTER_TRANSLATIONS.en;

  return (
    <footer
      id={id || "app-footer"}
      className="bg-neutral-900 text-neutral-400 py-12 mt-auto border-t border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & About Column */}
          <div className="space-y-3">
            <span className="font-extrabold text-lg text-white flex items-center gap-1.5">
              <span className="bg-amber-500 text-white p-1 rounded-lg text-xs font-black">ZA</span>
              Siyaphambili
            </span>
            <p className="text-sm text-neutral-400 max-w-sm">
              Helping South Africans find real economic pathways by pairing them with local success stories showing a real route.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              {currentLanguage === 'en' ? 'Quick Links' : 'Izixhumanisi Ezisheshayo'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  {trans.about}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">
                  {trans.contact}
                </a>
              </li>
              <li>
                <span className="text-neutral-500">
                  {currentLanguage === 'en' ? 'Helpline: 0800 111 502' : 'Inombolo yosizo: 0800 111 502'}
                </span>
              </li>
            </ul>
          </div>

          {/* Footer Language Selector Column */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              {currentLanguage === 'en' ? 'Select Language' : 'Khetha Ulimi'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    currentLanguage === lang.code
                      ? 'bg-amber-500 text-neutral-900 border-amber-500 font-bold'
                      : 'bg-neutral-800 text-neutral-400 border-neutral-700 hover:bg-neutral-700 hover:text-white'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 border-t border-neutral-800 space-y-4">
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            {trans.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 text-xs text-neutral-500">
            <p>{trans.copyright}</p>
            <p className="flex gap-4">
              <a href="#privacy" className="hover:underline">Privacy Policy</a>
              <a href="#terms" className="hover:underline">Terms of Use</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
