import { useState } from 'react';
import { ExternalLink, Mail, Phone, ArrowRight } from 'lucide-react';
import {
  COLLABORATIONS,
  ESTABLISHMENT_AIMS,
  ESTABLISHMENT_OPPORTUNITIES,
  HISTORY_PARAGRAPHS,
  INSTITUTION,
  INSTITUTIONAL_TIMELINE,
  KVK_CORE_ACTIVITIES,
  KVK_MANDATES,
  KVK_OBJECTIVES,
  OTHER_ACTIVITIES,
  STAFF_DIRECTORY,
  type StaffMember,
} from '../data/institution';
import type { PagePath } from '../routes';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface PageNavProps {
  onNavigate: (path: PagePath) => void;
}

export function AboutPage({ onNavigate }: PageNavProps) {
  return (
    <div>
      <PageHeader
        eyebrow="About KVK"
        title="Mandates, Core Activities & Institutional Objectives"
        subtitle="Krishi Vigyan Kendra, Anjora, Durg operates as a district-level Farm Science Centre under Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya and ICAR."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-16">
        {/* Leadership & Governance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
              Institutional Overview
            </h2>
            <div className="space-y-4 text-[#44403C] leading-relaxed max-w-prose">
              {HISTORY_PARAGRAPHS.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E6DFD2] rounded-xl p-6 space-y-5">
            <SafeImage
              src={INSTITUTION.buildingPhoto2025}
              alt="KVK Anjora Durg main institutional building"
              aspectClass="aspect-[16/10]"
              cropBanner
              className="rounded-lg"
            />
            <dl className="divide-y divide-[#EDE8DE] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Sanction Order</dt>
                <dd className="font-medium text-[#1C1917] text-right">3-2/E/KVK (01/05/1992)</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Established</dt>
                <dd className="font-medium text-[#1C1917] text-right">{INSTITUTION.established}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Transfer to CGKV</dt>
                <dd className="font-medium text-[#1C1917] text-right">{INSTITUTION.transferDate}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Hon’ble Vice Chancellor</dt>
                <dd className="font-medium text-[#143B27] text-right">{INSTITUTION.viceChancellor}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#78716C]">Director of Extension</dt>
                <dd className="font-medium text-[#143B27] text-right">{INSTITUTION.directorExtension}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* 5 Mandates */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
            Mandates of Krishi Vigyan Kendra
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {KVK_MANDATES.map((mandate, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E6DFD2] rounded-xl p-6 space-y-2.5"
              >
                <div className="font-mono text-xs font-medium text-[#2E7D4F] tabular-nums">
                  0{idx + 1}. Mandate
                </div>
                <p className="text-sm sm:text-base text-[#292524] leading-relaxed">{mandate}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Core Activities + 7 Objectives */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#F4F0E8] border border-[#E6DFD2] rounded-xl p-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#143B27]">
              Activities of KVKs
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#292524] leading-relaxed">
              {KVK_CORE_ACTIVITIES.map((act, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#2E7D4F] font-semibold mt-1 tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E6DFD2] rounded-xl p-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#143B27]">
              Operational Objectives
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#292524] leading-relaxed">
              {KVK_OBJECTIVES.map((obj, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#8C3F23] font-semibold mt-1 tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export function EstablishmentPage({ onNavigate }: PageNavProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Establishment"
        title="Establishment, Evolution & Institutional Aims"
        subtitle="Sanctioned in May 1992 and established in October 1993 at Anjora, Durg to transfer location-specific agricultural technology directly to farmers’ fields."
        breadcrumbParent={{ label: 'About KVK', path: '/about' }}
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-16">
        {/* Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
              Institutional Milestones
            </h2>
            <div className="divide-y divide-[#E6DFD2] border-y border-[#E6DFD2]">
              {INSTITUTIONAL_TIMELINE.map((m) => (
                <div key={m.period} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-4 font-mono text-sm font-medium text-[#2E7D4F] tabular-nums">
                    {m.period}
                  </div>
                  <div className="sm:col-span-8 space-y-1">
                    <h3 className="font-display text-lg font-semibold text-[#143B27]">{m.title}</h3>
                    <p className="text-sm text-[#44403C] leading-relaxed">{m.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <SafeImage
                src={INSTITUTION.buildingPhotoArchive}
                alt="Original KVK Anjora Durg building"
                aspectClass="aspect-[4/3]"
              />
              <div className="p-4 text-xs text-[#57534E]">
                Archival photograph of the Krishi Vigyan Kendra, Anjora, Durg office building.
              </div>
            </div>
          </div>
        </div>

        {/* Aims, Opportunities, Other Activities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E6DFD2] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#143B27]">
              Aims &amp; Objectives (1993)
            </h2>
            <ul className="space-y-2.5 text-sm text-[#44403C] leading-relaxed">
              {ESTABLISHMENT_AIMS.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-mono text-xs text-[#2E7D4F] mt-0.5 tabular-nums">0{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E6DFD2] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#143B27]">
              Opportunities
            </h2>
            <ul className="space-y-2.5 text-sm text-[#44403C] leading-relaxed">
              {ESTABLISHMENT_OPPORTUNITIES.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-mono text-xs text-[#8C3F23] mt-0.5 tabular-nums">0{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F4F0E8] border border-[#E6DFD2] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#143B27]">
              Other Key Activities &amp; Convergence
            </h2>
            <ul className="space-y-2.5 text-sm text-[#44403C] leading-relaxed">
              {OTHER_ACTIVITIES.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-mono text-xs text-[#143B27] mt-0.5 tabular-nums">0{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export function StaffPage({ onNavigate }: PageNavProps) {
  const [filter, setFilter] = useState<'All' | StaffMember['category']>('All');

  const categories: ('All' | StaffMember['category'])[] = [
    'All',
    'Head',
    'Subject Matter Specialist',
    'Technical Staff',
    'Office & Supporting Staff',
  ];

  const visibleStaff =
    filter === 'All' ? STAFF_DIRECTORY : STAFF_DIRECTORY.filter((s) => s.category === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Scientists & Staff"
        title="Expert Team & Institutional Staff"
        subtitle="Head of Krishi Vigyan Kendra, Subject Matter Specialists across crop and livestock disciplines, Technical Staff, and Office Support Personnel."
        breadcrumbParent={{ label: 'About KVK', path: '/about' }}
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-8">
        <div className="flex flex-wrap gap-2 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2] w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === cat
                  ? 'bg-[#143B27] text-white'
                  : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleStaff.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="flex items-start gap-4 p-5 border-b border-[#EDE8DE]">
                <div className="w-24 h-28 rounded-lg overflow-hidden border border-[#E6DFD2] shrink-0 bg-[#F4F0E8]">
                  <SafeImage
                    src={member.photo}
                    alt={`${member.name} — ${member.designation}`}
                    aspectClass="w-full h-full"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="text-xs font-medium text-[#2E7D4F]">{member.category}</div>
                  <h2 className="font-display text-xl font-semibold text-[#143B27] leading-snug">
                    {member.name}
                  </h2>
                  <div className="text-sm font-medium text-[#44403C]">{member.designation}</div>
                </div>
              </div>

              <dl className="p-5 space-y-2.5 text-sm flex-1">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#78716C]">Specialization</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{member.specialization}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#78716C]">Qualification</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{member.qualification}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#78716C]">Date of Joining</dt>
                  <dd className="font-mono text-xs text-[#1C1917] tabular-nums">{member.dateOfJoining}</dd>
                </div>
                {member.mobile !== '—' && (
                  <div className="pt-2 border-t border-[#EDE8DE] flex items-center justify-between gap-3">
                    <dt className="text-[#78716C] inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#2E7D4F]" />
                      <span>Mobile</span>
                    </dt>
                    <dd className="font-mono text-xs font-medium text-[#143B27] tabular-nums">
                      <a href={`tel:+91${member.mobile}`} className="hover:underline">
                        +91 {member.mobile}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ProjectsPage({ onNavigate }: PageNavProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Projects & Collaborations"
        title="Collaborating Agencies & Convergence Schemes"
        subtitle="Institutional partnerships and state/central agricultural programmes implemented at Krishi Vigyan Kendra, Anjora, Durg."
        breadcrumbParent={{ label: 'About KVK', path: '/about' }}
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-14">
        {/* Convergence Schemes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'ATMA — Agricultural Technology Management Agency',
              detail:
                'Convergence implementation with ATMA Durg for farmer–scientist interactions, exposure visits, and district agricultural extension.',
              link: 'http://www.agritalkindia.com/aatma-group.html',
            },
            {
              title: 'RKVY — Rashtriya Krishi Vikas Yojana',
              detail:
                'State and central government convergence programmes implemented by KVK Durg to strengthen infrastructure and farmer productivity.',
              link: 'http://en.wikipedia.org/wiki/Rashtriya_Krishi_Vikas_Yojana',
            },
            {
              title: 'NHM — National Horticulture Mission',
              detail:
                'Supporting hi-tech vegetable cultivation, nursery management, and horticultural diversification across Durg district.',
              link: undefined,
            },
          ].map((scheme) => (
            <div key={scheme.title} className="bg-white border border-[#E6DFD2] rounded-xl p-6 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#2E7D4F]">Convergence Programme</div>
                <h2 className="font-display text-xl font-semibold text-[#143B27]">{scheme.title}</h2>
                <p className="text-sm text-[#44403C] leading-relaxed">{scheme.detail}</p>
              </div>
              {scheme.link && (
                <a
                  href={scheme.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143B27] hover:text-[#2E7D4F] pt-2"
                >
                  <span>Reference Information</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Collaborating Institutions */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27]">
            Collaborating Organizations
          </h2>
          <div className="bg-white border border-[#E6DFD2] rounded-xl divide-y divide-[#EDE8DE]">
            {COLLABORATIONS.map((c, idx) => (
              <div key={c.name} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="text-xs font-mono text-[#78716C] tabular-nums">0{idx + 1}</div>
                  <div className="text-base font-semibold text-[#1C1917]">{c.name}</div>
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2E7D4F] hover:text-[#143B27] whitespace-nowrap shrink-0"
                >
                  <span>{c.websiteLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F4F0E8] border border-[#E6DFD2] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-semibold text-[#143B27]">
              Official Weather Advisory — IMD District Forecast (Durg)
            </h3>
            <p className="text-sm text-[#44403C]">
              Direct link to the India Meteorological Department (IMD) district weather forecast for Durg.
            </p>
          </div>
          <a
            href={INSTITUTION.weatherForecastUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-medium whitespace-nowrap shrink-0"
          >
            <span>Open IMD Durg Forecast</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
