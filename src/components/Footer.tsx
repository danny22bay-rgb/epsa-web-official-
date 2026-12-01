import { EPSA_CONTACT, EPSA_MAGAZINE } from '../data/epsaData';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={EPSA_CONTACT.logoPath}
                alt="EPSA Official Crest"
                className="w-10 h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  {EPSA_CONTACT.name}
                </p>
                <p className="text-xs text-slate-400">{EPSA_CONTACT.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md pt-1">
              Uniting 4,500+ pharmacy students across 25 regional university Chapter Offices to advance education quality, research, public health, and global IPSF representation.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-white uppercase tracking-wider">
              Navigation
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Aims &amp; Governance
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors">
                  Programs &amp; Advocacy
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-white transition-colors">
                  News Updates
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-white transition-colors">
                  Member Registration
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-white uppercase tracking-wider">
              National Secretariat
            </p>
            <p className="text-slate-400">{EPSA_CONTACT.address}</p>
            <p>
              <a
                href={`mailto:${EPSA_CONTACT.email}`}
                className="text-slate-300 hover:text-white underline underline-offset-2"
              >
                {EPSA_CONTACT.email}
              </a>
            </p>
            <p>
              <a
                href={EPSA_CONTACT.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 hover:text-white underline underline-offset-2"
              >
                {EPSA_CONTACT.telegram}
              </a>
            </p>
            <p>
              <a
                href={EPSA_CONTACT.newsTelegramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 hover:text-white underline underline-offset-2"
              >
                {EPSA_CONTACT.newsTelegram} (EPSA News)
              </a>
            </p>
            <p className="pt-1">
              <a
                href={EPSA_MAGAZINE.readUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-300 hover:text-blue-200 underline underline-offset-2"
              >
                ABOL — EPSA National Magazine (First Edition)
              </a>
            </p>
            <p>
              <a
                href={EPSA_CONTACT.documentPath}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-300 hover:text-blue-200 underline underline-offset-2"
              >
                EPSA Aims, Objectives &amp; Activities (Revised 2026 PDF)
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {EPSA_CONTACT.name}. All rights reserved.
          </p>
          <p>Established 2004 E.C. · Addis Ababa, Ethiopia</p>
        </div>
      </div>
    </footer>
  );
}
