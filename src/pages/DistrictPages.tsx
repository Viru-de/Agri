import { useState } from 'react';
import {
  AGRO_SCENARIO,
  DISTRICT_AT_A_GLANCE,
  DISTRICT_PROFILE,
  IDENTIFIED_PROBLEMS,
  OUTREACH_COVERAGE,
  SAC_MEETINGS,
  THRUST_AREAS,
} from '../data/district';
import type { PagePath } from '../routes';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface DistrictPageProps {
  onNavigate: (path: PagePath) => void;
}

export function DistrictPage({ onNavigate }: DistrictPageProps) {
  const [tab, setTab] = useState<'overview' | 'scenario' | 'outreach' | 'maps'>('overview');

  return (
    <div>
      <PageHeader
        eyebrow="District Scenario"
        title="Durg District Agricultural Scenario & Overview"
        subtitle="Agro-climatic profile, seasonal rainfall, soil distribution, river basins, land-use statistics, and KVK village outreach across Durg district."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-12 space-y-10">
        {/* Filter / Section Tabs */}
        <div className="flex flex-wrap gap-2 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2] w-fit">
          {[
            { id: 'overview', label: 'District Overview & At a Glance' },
            { id: 'scenario', label: 'Agro-Climatic, Rainfall & Soils' },
            { id: 'outreach', label: 'Outreach & Coverage Area' },
            { id: 'maps', label: 'Official District Maps' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                tab === t.id
                  ? 'bg-[#143B27] text-white'
                  : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-5 text-[#44403C] leading-relaxed">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
                  Geography, Climate &amp; Rivers of Durg
                </h2>
                <p>{DISTRICT_PROFILE.intro}</p>
                <p>{DISTRICT_PROFILE.demographics}</p>
                <p>{DISTRICT_PROFILE.agroClimaticContext}</p>

                <div className="pt-4 space-y-4">
                  <h3 className="font-display text-xl font-semibold text-[#143B27]">Major River Systems</h3>
                  {DISTRICT_PROFILE.rivers.map((r) => (
                    <div key={r.name} className="bg-white border border-[#E6DFD2] rounded-xl p-5 space-y-1.5">
                      <div className="font-semibold text-[#143B27]">{r.name}</div>
                      <p className="text-sm text-[#44403C] leading-relaxed">{r.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#F4F0E8] border border-[#E6DFD2] rounded-xl p-5 space-y-3">
                  <div>
                    <div className="font-semibold text-[#143B27]">Mineral Resources</div>
                    <p className="text-sm text-[#44403C] mt-1 leading-relaxed">{DISTRICT_PROFILE.minerals}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E6DFD2]">
                    <div className="font-semibold text-[#143B27]">Climate</div>
                    <p className="text-sm text-[#44403C] mt-1 leading-relaxed">{DISTRICT_PROFILE.climate}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                  <div className="bg-[#143B27] text-white px-5 py-4">
                    <h3 className="font-display text-xl font-semibold">District at a Glance</h3>
                    <p className="text-xs text-[#C7D7CC] mt-0.5">Official KVK Durg Statistical Profile</p>
                  </div>
                  <dl className="divide-y divide-[#EDE8DE] text-sm">
                    {DISTRICT_AT_A_GLANCE.map((row) => (
                      <div key={row.label} className="px-5 py-3 flex justify-between gap-4">
                        <dt className="text-[#57534E]">{row.label}</dt>
                        <dd className="font-semibold text-[#1C1917] text-right tabular-nums">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'scenario' && (
          <div className="space-y-12">
            {/* Agro-Ecological Classification */}
            <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2]">
                <h2 className="font-display text-xl font-semibold text-[#143B27]">
                  1.1 Agro-Climatic &amp; Ecological Classification
                </h2>
              </div>
              <dl className="divide-y divide-[#EDE8DE] text-sm">
                {AGRO_SCENARIO.classification.map((row) => (
                  <div key={row.parameter} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                    <dt className="md:col-span-4 font-semibold text-[#143B27]">{row.parameter}</dt>
                    <dd className="md:col-span-8 text-[#44403C] leading-relaxed">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Rainfall */}
            <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2]">
                <h2 className="font-display text-xl font-semibold text-[#143B27]">
                  1.2 Seasonal Rainfall Pattern
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6DFD2] text-xs font-semibold text-[#57534E] bg-[#FBF9F5]">
                      <th className="py-3 px-5">Season</th>
                      <th className="py-3 px-5 text-right">Normal Rainfall (mm)</th>
                      <th className="py-3 px-5">Normal Onset</th>
                      <th className="py-3 px-5">Normal Cessation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {AGRO_SCENARIO.rainfall.map((r) => (
                      <tr key={r.season} className={r.season === 'Annual Total' ? 'bg-[#F4F0E8] font-semibold' : ''}>
                        <td className="py-3.5 px-5 text-[#1C1917]">{r.season}</td>
                        <td className="py-3.5 px-5 text-right tabular-nums text-[#143B27]">{r.normalMm}</td>
                        <td className="py-3.5 px-5 text-[#44403C]">{r.onset}</td>
                        <td className="py-3.5 px-5 text-[#44403C]">{r.cessation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Land Use & Major Soils */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2]">
                  <h2 className="font-display text-xl font-semibold text-[#143B27]">
                    1.3 Land Use Pattern (‘000 ha)
                  </h2>
                  <p className="text-xs text-[#57534E] mt-0.5">{AGRO_SCENARIO.landUseSource}</p>
                </div>
                <table className="w-full text-left border-collapse text-sm">
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {AGRO_SCENARIO.landUse.map((row) => (
                      <tr key={row.category}>
                        <td className="py-3 px-5 text-[#1C1917]">{row.category}</td>
                        <td className="py-3 px-5 text-right font-semibold text-[#143B27] tabular-nums">
                          {row.areaThousandHa}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden h-fit">
                <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2]">
                  <h2 className="font-display text-xl font-semibold text-[#143B27]">
                    1.4 Major Soils of the District
                  </h2>
                  <p className="text-xs text-[#57534E] mt-0.5">{AGRO_SCENARIO.soilsSource}</p>
                </div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6DFD2] text-xs font-semibold text-[#57534E] bg-[#FBF9F5]">
                      <th className="py-3 px-5">Soil Type</th>
                      <th className="py-3 px-5 text-right">Area (‘000 ha)</th>
                      <th className="py-3 px-5 text-right">Share (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {AGRO_SCENARIO.soils.map((soil) => (
                      <tr key={soil.type}>
                        <td className="py-3.5 px-5 font-medium text-[#1C1917]">{soil.type}</td>
                        <td className="py-3.5 px-5 text-right tabular-nums text-[#44403C]">{soil.areaThousandHa}</td>
                        <td className="py-3.5 px-5 text-right tabular-nums font-semibold text-[#2E7D4F]">{soil.percent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'outreach' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
                Outreach of KVK Durg Since Inception
              </h2>
              <p className="text-[#44403C] leading-relaxed">
                Through sustained field demonstrations and the Krishak Sangwari network across 12 blocks, KVK
                Anjora expanded direct outreach from 254 villages (57%) to 345 out of 447 villages (77.18%).
              </p>

              <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                      <th className="py-3.5 px-4">Phase</th>
                      <th className="py-3.5 px-4 text-right">Blocks</th>
                      <th className="py-3.5 px-4 text-right">Villages Reached</th>
                      <th className="py-3.5 px-4 text-right">Coverage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {OUTREACH_COVERAGE.rows.map((r) => (
                      <tr key={r.period}>
                        <td className="py-3.5 px-4 font-medium text-[#1C1917]">{r.period}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.blocks}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">
                          {r.coveredVillages} / {r.totalVillages}
                        </td>
                        <td className="py-3.5 px-4 text-right font-semibold text-[#2E7D4F] tabular-nums">
                          {r.percentage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#E6DFD2] rounded-xl p-4">
              <SafeImage
                src={OUTREACH_COVERAGE.chartImage}
                alt="Outreach of KVK Durg Since Inception visual map"
                aspectClass="aspect-[4/3]"
                className="rounded-lg object-contain bg-white"
              />
            </div>
          </div>
        )}

        {tab === 'maps' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DISTRICT_PROFILE.maps.map((m) => (
              <div key={m.title} className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                <SafeImage
                  src={m.src}
                  alt={m.title}
                  aspectClass="aspect-[4/3]"
                  className="object-contain bg-white"
                />
                <div className="p-4 border-t border-[#EDE8DE] font-display text-lg font-semibold text-[#143B27]">
                  {m.title}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function ProblemsPage({ onNavigate }: DistrictPageProps) {
  const [search, setSearch] = useState('');
  const filteredProblems = IDENTIFIED_PROBLEMS.filter(
    (p) =>
      p.problem.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Field Diagnostics"
        title="Identified Agricultural Problems, Thrust Areas & SAC Recommendations"
        subtitle="Production constraints documented through field visits and farmer discussions, approved thrust areas, and Scientific Advisory Committee (SAC) guidance."
        breadcrumbParent={{ label: 'District Overview', path: '/district' }}
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-16">
        {/* Thrust Areas */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
            Approved Thrust Areas (KVK Anjora, Durg)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {THRUST_AREAS.map((area, idx) => (
              <div
                key={area}
                className="bg-white border border-[#E6DFD2] rounded-xl px-4 py-3.5 flex items-center gap-3"
              >
                <span className="font-mono text-xs font-semibold text-[#2E7D4F] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-[#1C1917]">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Identified Problems */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
                Field-Identified Problems by Village &amp; Block
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                Approved by competent authority in meetings and workshops.
              </p>
            </div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by village, block, or crop issue..."
              className="px-4 py-2.5 rounded-lg border border-[#D6CEBE] bg-white text-sm w-full sm:w-72 focus:outline-none focus:border-[#2E7D4F]"
            />
          </div>

          <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                    <th className="py-3.5 px-4 w-12">S.No.</th>
                    <th className="py-3.5 px-4">Problem Identified</th>
                    <th className="py-3.5 px-4">Method of Identification</th>
                    <th className="py-3.5 px-4">Village &amp; Block</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE8DE]">
                  {filteredProblems.map((p, idx) => (
                    <tr key={idx} className="hover:bg-[#FBF9F5]">
                      <td className="py-3.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#1C1917]">{p.problem}</td>
                      <td className="py-3.5 px-4 text-[#57534E] whitespace-nowrap">{p.method}</td>
                      <td className="py-3.5 px-4 text-[#143B27] font-medium">{p.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SAC Meeting Recommendations */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
            Scientific Advisory Committee (SAC) Meetings &amp; Recommendations
          </h2>
          <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                    <th className="py-3.5 px-4">S.No.</th>
                    <th className="py-3.5 px-4">Date of SAC Meeting</th>
                    <th className="py-3.5 px-4 text-right">Members Attended</th>
                    <th className="py-3.5 px-4">Major Recommendations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE8DE]">
                  {SAC_MEETINGS.map((m) => (
                    <tr key={m.sno} className="align-top">
                      <td className="py-4 px-4 font-mono text-xs text-[#78716C] tabular-nums">{m.sno}</td>
                      <td className="py-4 px-4 font-mono text-xs font-medium text-[#1C1917] tabular-nums whitespace-nowrap">
                        {m.date}
                      </td>
                      <td className="py-4 px-4 text-right font-semibold text-[#143B27] tabular-nums">
                        {m.membersAttended}
                      </td>
                      <td className="py-4 px-4 text-[#44403C]">
                        <ul className="space-y-1">
                          {m.recommendations.map((rec, i) => (
                            <li key={i}>{rec}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
