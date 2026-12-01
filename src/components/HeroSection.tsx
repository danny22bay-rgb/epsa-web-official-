import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { assetPath, EPSA_CONTACT, EPSA_INTRO, EPSA_STATS } from '../data/epsaData';

export function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-white border-b border-slate-200 pt-10 pb-14 lg:pt-14 lg:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={EPSA_CONTACT.logoPath}
                  alt="EPSA Official Emblem"
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs sm:text-sm text-slate-500 leading-snug">
                  <p className="font-semibold text-slate-800">
                    {EPSA_CONTACT.name}
                  </p>
                  <p className="mt-0.5">
                    Established {EPSA_CONTACT.established} · Full Member, IPSF AfRO
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-slate-900 leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                  textWrap: 'balance',
                }}
              >
                Empowering minds, shaping the future of pharmacy in Ethiopia.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {EPSA_INTRO}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5">
              <a
                href="#register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Register Chapter Membership</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#news"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                <span>Read News Updates</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <figure className="relative w-full min-h-[300px] lg:min-h-[440px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!heroImgError ? (
                <img
                  src={assetPath('assets/doc/pharmacists_day_banner.jpg')}
                  alt="Ethiopian Pharmaceutical Students' Association members gathered outside the School of Pharmacy for Ethiopian Pharmacists' Day"
                  className="w-full h-full lg:h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-blue-50">
                  <BookOpen className="w-10 h-10 text-blue-700 mb-3" />
                  <p className="font-display text-lg font-medium text-slate-800">
                    Ethiopian Pharmaceutical Students&apos; Association
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    25 Regional University Chapters · 4,500+ Members
                  </p>
                </div>
              )}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent px-6 py-5 text-white">
                <p className="text-xs font-mono tracking-wide text-blue-200">
                  Addis Ababa · National Headquarters
                </p>
                <p className="text-sm font-medium mt-1">
                  Uniting pharmacy undergraduates across 25 regional university chapters through research, advocacy, and public health service.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Proof & Scale Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {EPSA_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-slate-800">{stat.label}</p>
              <p className="text-xs text-slate-500">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
