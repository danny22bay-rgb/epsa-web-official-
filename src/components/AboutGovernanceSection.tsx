import { useState } from 'react';
import {
  EPSA_AIMS,
  EPSA_CHAPTERS,
  EPSA_CORE_VALUES,
  EPSA_GOVERNANCE,
  EPSA_OBJECTIVES_GROUPS,
} from '../data/epsaData';

type AboutTab = 'aims' | 'objectives' | 'values' | 'governance';

export function AboutGovernanceSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('aims');

  const tabs: { id: AboutTab; label: string }[] = [
    { id: 'aims', label: 'Aims (6)' },
    { id: 'objectives', label: 'Objectives' },
    { id: 'values', label: 'Core Values (9)' },
    { id: 'governance', label: 'Governance & 25 Chapters' },
  ];

  return (
    <section id="about" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 tracking-wide">
              Association Mandate · Revised 2026
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2"
              style={{ textWrap: 'balance' }}
            >
              Clear aims, enduring values, and a federated chapter structure
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From national policy dialogue to university-level taskforces, EPSA organizes pharmacy students around unified standards, scientific inquiry, and community responsibility.
            </p>
          </div>

          {/* Interactive Segmented Control */}
          <div
            role="tablist"
            aria-label="EPSA Mandate Sections"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels */}
        <div className="mt-10" role="tabpanel">
          {activeTab === 'aims' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {EPSA_AIMS.map((aim, idx) => (
                <article
                  key={aim}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                      Aim 0{idx + 1}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-slate-800 leading-relaxed">
                      {aim}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'objectives' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EPSA_OBJECTIVES_GROUPS.map((group) => (
                <article
                  key={group.index}
                  className="bg-white border border-slate-200 rounded-xl p-7"
                >
                  <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    {group.index}. Strategic Pillar
                  </p>
                  <h3 className="font-display text-xl font-semibold text-slate-900 mt-1.5">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="text-sm text-slate-600 leading-relaxed flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="text-blue-700 font-semibold mt-0.5 select-none"
                        >
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'values' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {EPSA_CORE_VALUES.map((val, idx) => (
                <div
                  key={val.name}
                  className="bg-white border border-slate-200 rounded-xl p-6"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {val.name}
                    </h3>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {val.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'governance' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-7">
                  <p className="text-xs font-medium text-blue-700">
                    National Level · General Assembly
                  </p>
                  <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                    National Executive Committee
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {EPSA_GOVERNANCE.national.summary}
                  </p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-slate-100">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-900 mb-2">
                        Executive & Oversight Officers
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {EPSA_GOVERNANCE.national.executiveRoles.map((role) => (
                          <li key={role}>· {role}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-900 mb-2">
                        Subcommittees & Organizing Bodies
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {EPSA_GOVERNANCE.national.subcommittees.map((sub) => (
                          <li key={sub}>· {sub}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-7">
                  <p className="text-xs font-medium text-blue-700">
                    Regional Level · 25 University Chapters
                  </p>
                  <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                    Chapter Office Management
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {EPSA_GOVERNANCE.chapter.summary}
                  </p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-slate-100">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-900 mb-2">
                        5 Chapter Executive Positions
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {EPSA_GOVERNANCE.chapter.executiveRoles.map((role) => (
                          <li key={role}>· {role}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-900 mb-2">
                        Chapter Subcommittees & Taskforces
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {EPSA_GOVERNANCE.chapter.subcommittees.map((sub) => (
                          <li key={sub}>· {sub}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100">
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    25 Regional Chapter Offices Network
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    4,500+ Pharmacy Student Members
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-2.5 text-xs text-slate-700">
                  {EPSA_CHAPTERS.map((chapter, index) => (
                    <div key={chapter} className="truncate" title={chapter}>
                      <span className="font-mono text-slate-400 mr-1.5 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {chapter}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
