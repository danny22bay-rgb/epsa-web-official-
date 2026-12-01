import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Globe,
  Library,
  Microscope,
  Stethoscope,
} from 'lucide-react';
import {
  assetPath,
  EPSA_ADVOCACIES,
  EPSA_DIGITAL_LIBRARY,
  EPSA_MAGAZINE,
} from '../data/epsaData';

interface PhotoCardProps {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  description: string;
  fallbackIcon: 'microscope' | 'stethoscope' | 'award';
}

function ProgramPhotoCard({
  src,
  alt,
  kicker,
  title,
  description,
  fallbackIcon,
}: PhotoCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-blue-50">
            {fallbackIcon === 'microscope' && (
              <Microscope className="w-8 h-8 text-blue-700 mb-2" />
            )}
            {fallbackIcon === 'stethoscope' && (
              <Stethoscope className="w-8 h-8 text-blue-700 mb-2" />
            )}
            {fallbackIcon === 'award' && (
              <Award className="w-8 h-8 text-blue-700 mb-2" />
            )}
            <p className="text-sm font-semibold text-slate-800">{title}</p>
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs font-medium text-blue-700">{kicker}</p>
        <h3 className="font-display text-xl font-semibold text-slate-900 mt-1.5">
          {title}
        </h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
          {description}
        </p>
      </div>
    </article>
  );
}

export function ProgramsSection() {
  return (
    <section id="programs" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-700 tracking-wide">
            Programs &amp; Future Vision
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2"
            style={{ textWrap: 'balance' }}
          >
            From scientific research and paid internships to global IPSF representation
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            EPSA pairs hands-on chapter activities with national policy advocacy to prepare ethical, clinically capable pharmacists.
          </p>
        </div>

        {/* Asymmetric 3-Photo + Typographic Bento */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ProgramPhotoCard
            src={assetPath('assets/doc/directed_studies_award_1.jpg')}
            alt="EPSA Directed Studies Competition award recipients holding medals and certificates at the EPA Annual Conference"
            kicker="Research · Since 2015 E.C."
            title="EPSA Directed Studies Competition"
            description="An annual national research competition held in collaboration with EPA and ZAF Pharmaceuticals, giving graduating pharmacy students a platform to defend discoveries before an expert panel."
            fallbackIcon="microscope"
          />

          <ProgramPhotoCard
            src={assetPath('assets/doc/paid_internship_1.jpg')}
            alt="Graduating female pharmacy students at the January 1, 2026 EPSA First Paid Internship launching ceremony"
            kicker="Workforce Equity · Launched January 1, 2026"
            title="First Paid Internship Program"
            description="Launched with EPA for 14 female graduating pharmacy students from Jimma, Addis Ababa, Mekelle, and Menellik Health Science College, inaugurated with the Ministry of Health."
            fallbackIcon="award"
          />

          <ProgramPhotoCard
            src={assetPath('assets/doc/amr_day_2.jpg')}
            alt="EPSA Haramaya Branch pharmacy students marching with the Antimicrobial Resistance Day banner"
            kicker="Public Health · 15 Universities"
            title="AMR Awareness & Community Charity"
            description="Campus-wide Antimicrobial Resistance campaigns, environmental cleanups, Red Cross blood donation drives, hospital patient visits, and Ethiopian Pharmacists Day celebrations."
            fallbackIcon="stethoscope"
          />
        </div>

        {/* Secondary Institutional Programs Strip */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-blue-700">
                  International Standing · IPSF AfRO Full Member
                </p>
                <Globe className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-slate-900 mt-2">
                Full Member of IPSF African Regional Office (AfRO)
              </h3>
              <div className="mt-4 rounded-lg overflow-hidden border border-slate-200 bg-teal-950 flex items-center justify-center">
                <img
                  src={assetPath('assets/aistudio/image_93f52527.png')}
                  alt="Official IPSF African Regional Office announcement welcoming EPSA Ethiopia as a Full Member"
                  className="w-full max-h-72 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <img
                  src={assetPath('assets/aistudio/image_e1a52381.png')}
                  alt="EPSA strategic dinner dialogue with IPSF-AfRO Regional Committee delegates Kevin, Tiffany, and Israel"
                  className="w-full aspect-[4/3] object-cover rounded-lg border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <img
                  src={assetPath('assets/aistudio/image_4bbadbcb.png')}
                  alt="EPSA members standing alongside IPSF-AfRO delegates Kevin, Tiffany, and Israel"
                  className="w-full aspect-[4/3] object-cover rounded-lg border border-slate-200"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                EPSA has officially been welcomed as a Full Member of the International Pharmaceutical Students&apos; Federation (IPSF) African Regional Office (AfRO). Hosting IPSF-AfRO Regional Committee delegates Kevin, Tiffany, and Israel strengthened dialogue on EPSA&apos;s bold visibility in IPSF, full membership benefits, and collective momentum across Africa.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Accredited Projects · Student Exchange · AfRO Network</span>
              <span className="font-mono text-slate-700">IPSF AfRO 2026</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  EPSA&apos;s Future · Student Beneficiary Advocacies
                </p>
                <h3 className="font-display text-2xl font-semibold text-slate-900 mt-1">
                  Six Structural Reforms for Pharmacy Education
                </h3>
              </div>
              <span className="text-xs text-slate-500">
                Plus Pharma Cup &amp; Career Webinar Series
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {EPSA_ADVOCACIES.map((item, idx) => (
                <div key={item.title}>
                  <p className="text-sm font-semibold text-slate-900">
                    <span className="font-mono text-xs text-blue-700 mr-2 tabular-nums">
                      0{idx + 1}.
                    </span>
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inaugural National Publication Showcase: ABOL Magazine */}
        <div className="mt-8 bg-slate-950 text-white border border-slate-800 rounded-xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[280px] rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
                <img
                  src={EPSA_MAGAZINE.coverPath}
                  alt="ABOL EPSA National Magazine First Edition May 2026 Cover"
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Inaugural Publication · {EPSA_MAGAZINE.edition}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {EPSA_MAGAZINE.title} — First Edition in EPSA History
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {EPSA_MAGAZINE.summary}
              </p>

              <ul className="space-y-2 pt-2 text-sm text-slate-300">
                {EPSA_MAGAZINE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-blue-400 font-semibold">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <a
                  href={EPSA_MAGAZINE.readUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-blue-700 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors min-h-[44px] whitespace-nowrap shrink-0"
                >
                  <span>Read ABOL First Edition</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Flagship Academic Initiative: EPSA Mega Digital Library (Phase I) */}
        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <img
                  src={EPSA_DIGITAL_LIBRARY.bannerPath}
                  alt="Welcome to EPSA Digital Library Phase I Inauguration Ceremony"
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {EPSA_DIGITAL_LIBRARY.ceremonyLeadership.map((item) => (
                  <div
                    key={item.role}
                    className="bg-white border border-slate-200 rounded-lg p-3"
                  >
                    <p className="text-slate-500">{item.role}</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {item.person}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-700">
                <Library className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{EPSA_DIGITAL_LIBRARY.phase}</span>
                <span aria-hidden="true">·</span>
                <span>{EPSA_DIGITAL_LIBRARY.connectedBranches}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                {EPSA_DIGITAL_LIBRARY.title} — Unified National Learning Hub
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {EPSA_DIGITAL_LIBRARY.summary}
              </p>

              <ul className="space-y-2 pt-1 text-sm text-slate-700">
                {EPSA_DIGITAL_LIBRARY.resources.map((resource) => (
                  <li key={resource} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-blue-700 font-semibold">
                      —
                    </span>
                    <span>{resource}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-blue-700 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors min-h-[44px] whitespace-nowrap shrink-0"
                >
                  <span>Join EPSA for Library Access</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="text-xs text-slate-500">
                  Phase I connects 12 university branch libraries nationwide
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
