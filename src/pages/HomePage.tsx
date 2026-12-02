import { ArrowRight, ExternalLink, FileText, MapPin, Phone, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import heroBackdrop from '../assets/images/indian_pulses_mustard_research_plot_1796216847301.jpg';
import {
  HISTORY_PARAGRAPHS,
  INSTITUTION,
  KVK_CORE_ACTIVITIES,
  OFFICIAL_NOTICES,
} from '../data/institution';
import { OUTREACH_COVERAGE } from '../data/district';
import { INSTRUCTIONAL_FARM, OFT_DATA } from '../data/research';
import { GALLERY_PHOTOS, KMA_YEARLY_MESSAGES, type GalleryPhoto } from '../data/outreach';
import type { PagePath } from '../routes';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (path: PagePath) => void;
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

const FEATURED_TRIALS = [
  { ...OFT_DATA[1].trials[0], year: '2017–18', unit: 'q/ha' },
  { ...OFT_DATA[0].trials[5], year: '2018–19', unit: 'q/ha' },
  { ...OFT_DATA[0].trials[2], year: '2018–19', unit: 'q/ha' },
  { ...OFT_DATA[1].trials[1], year: '2017–18', unit: 'q/ha' },
  { ...OFT_DATA[0].trials[1], year: '2018–19', unit: 'q/ha' },
  { ...OFT_DATA[0].trials[4], year: '2018–19', unit: 'q/ha' },
];

export function HomePage({ onNavigate, onOpenLightbox }: HomePageProps) {
  const galleryPreview = GALLERY_PHOTOS.slice(0, 8);
  const latestKma = KMA_YEARLY_MESSAGES[KMA_YEARLY_MESSAGES.length - 1];

  return (
    <div>
      {/* 1. Immersive Agricultural Hero */}
      <section className="relative bg-[#0C2618] text-white overflow-hidden">
        <img
          src={heroBackdrop}
          alt="Flowering mustard, chickpea, and pigeon pea experimental agricultural fields in dark Vertisol soil"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C2618]/95 via-[#0C2618]/80 to-[#0C2618]/45"
        />

        <div className="relative max-w-[1200px] mx-auto px-6 py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="text-xs sm:text-sm font-medium text-[#EAB334] tracking-wide">
                <span>{INSTITUTION.university}</span>
                <span className="mx-2 text-white/40" aria-hidden="true">·</span>
                <span>{INSTITUTION.icarsZone}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight leading-[1.08] text-white">
                Krishi Vigyan Kendra, Anjora — Durg
              </h1>

              <p className="text-base sm:text-lg text-[#E4ECE7] leading-relaxed max-w-2xl">
                District Farm Science Centre established in October 1993 to evaluate, refine, and demonstrate
                location-specific agricultural technologies on farmers’ fields across Durg district,
                Chhattisgarh—guided by the principle of learning through work experience and by doing.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/farmer-registration')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D99B16] hover:bg-[#EAB334] text-[#0C2618] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Farmer Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/oft')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Research Trials</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/training')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Training &amp; KMA</span>
                </button>
              </div>
            </motion.div>

            {/* Right Authentic Institutional Feature Frame */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="bg-[#143B27]/90 border border-white/15 rounded-xl overflow-hidden shadow-2xl">
                <SafeImage
                  src="/official/images/2025-26/Slides/Picture8.jpg"
                  alt="KVK Anjora scientist and farmers inspecting mulched vegetable demonstration field"
                  aspectClass="aspect-[4/3]"
                  cropBanner
                  priority
                />
                <div className="p-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#EAB334] mb-1">
                      Field Demonstration · Anjora, Durg
                    </div>
                    <p className="text-sm text-[#E4ECE7] leading-snug">
                      Scientist-supervised crop demonstration and field evaluation with farmers in Durg district.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/gallery')}
                    aria-label="View photo gallery"
                    className="shrink-0 w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Verified Institutional Snapshot Ribbon */}
      <section className="bg-white border-b border-[#E6DFD2]">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534E]">Established</div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27] tabular-nums">
                Oct 1993
              </div>
              <div className="text-xs text-[#78716C]">Sanctioned 01 May 1992 · CGKV 2014</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534E]">Instructional Farm</div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27] tabular-nums">
                20.00 ha
              </div>
              <div className="text-xs text-[#78716C]">13.50 ha net cultivated · Vertisol soil</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534E]">District Outreach</div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27] tabular-nums">
                77.18%
              </div>
              <div className="text-xs text-[#78716C]">
                {OUTREACH_COVERAGE.rows[1].coveredVillages} of {OUTREACH_COVERAGE.rows[1].totalVillages} villages covered
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534E]">Kisan Mobile Advisory</div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27] tabular-nums">
                {latestKma.farmers}
              </div>
              <div className="text-xs text-[#78716C]">Farmers reached in {latestKma.year}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About & Institutional History Editorial Split */}
      <section className="py-16 md:py-24 bg-[#FBF9F5]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <div className="rounded-xl overflow-hidden border border-[#E6DFD2] bg-white flex-1 min-h-[320px]">
                <SafeImage
                  src={INSTITUTION.buildingPhoto2025}
                  alt="Krishi Vigyan Kendra, Anjora, Durg main institutional building"
                  aspectClass="h-full min-h-[320px]"
                  cropBanner
                />
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                Fig. 1 — Krishi Vigyan Kendra, Anjora, Durg campus building under Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="text-xs font-semibold tracking-wider text-[#2E7D4F]">
                Institutional Heritage &amp; Governance
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#143B27] leading-tight">
                Bridging Agricultural Science and Farmers’ Fields Since 1993
              </h2>
              <p className="text-[#44403C] leading-relaxed">
                {HISTORY_PARAGRAPHS[2]}
              </p>
              <p className="text-[#44403C] leading-relaxed">
                {HISTORY_PARAGRAPHS[3]}
              </p>

              <div className="pt-2 border-t border-[#E6DFD2] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-[#78716C]">Hon’ble Vice Chancellor (CGKV)</div>
                  <a
                    href={INSTITUTION.viceChancellorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#143B27] hover:text-[#2E7D4F] inline-flex items-center gap-1 mt-0.5"
                  >
                    <span>{INSTITUTION.viceChancellor}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div>
                  <div className="text-xs text-[#78716C]">Director of Extension Services</div>
                  <div className="font-semibold text-[#143B27] mt-0.5">
                    {INSTITUTION.directorExtension}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/establishment')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Establishment Timeline</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/staff')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D6CEBE] hover:bg-[#F4F0E8] text-[#143B27] text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Scientists &amp; Staff</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Mandates & Agricultural Activities */}
      <section className="py-16 md:py-24 bg-[#F4F0E8] border-y border-[#E6DFD2]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold tracking-wider text-[#2E7D4F]">
                Core Mandate &amp; Field Operations
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#143B27]">
                Research, Demonstration &amp; Capacity Building
              </h2>
              <p className="text-[#44403C] leading-relaxed">
                Operating as a district knowledge and resource centre supporting public, private, and voluntary
                agricultural initiatives across Durg district.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#143B27] hover:text-[#2E7D4F] transition-colors cursor-pointer shrink-0"
            >
              <span>View Full Mandate &amp; Objectives</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'On-Farm Testing (OFT)',
                kicker: 'Technology Assessment',
                description: KVK_CORE_ACTIVITIES[0],
                image: '/official/data7/images/assessment_of_integrated_disease_management_in_paddy.jpg',
                path: '/oft' as PagePath,
              },
              {
                title: 'Frontline Demonstrations',
                kicker: 'Production Potential',
                description: KVK_CORE_ACTIVITIES[1],
                image: '/official/data8/images/cfld_on_chick_pea_at_village_khapri.jpg',
                path: '/fld' as PagePath,
              },
              {
                title: 'Farmer & Youth Training',
                kicker: 'Skill Development',
                description: KVK_CORE_ACTIVITIES[2],
                image: '/official/data6/images/picture_083.jpg',
                path: '/training' as PagePath,
              },
              {
                title: 'Extension & Seed Support',
                kicker: 'District Outreach',
                description: KVK_CORE_ACTIVITIES[4],
                image: '/official/images/2025-26/Slides/Picture10.jpg',
                cropBanner: true,
                path: '/training' as PagePath,
              },
            ].map((card) => (
              <div
                key={card.title}
                onClick={() => onNavigate(card.path)}
                className="group bg-white border border-[#E6DFD2] rounded-xl overflow-hidden flex flex-col hover:border-[#2E7D4F] transition-colors cursor-pointer"
              >
                <SafeImage
                  src={card.image}
                  alt={card.title}
                  aspectClass="aspect-[4/3]"
                  cropBanner={card.cropBanner}
                  className="group-hover:scale-105"
                />
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#8C3F23]">{card.kicker}</div>
                    <h3 className="font-display text-xl font-semibold text-[#143B27] group-hover:text-[#2E7D4F] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#44403C] leading-relaxed line-clamp-4">
                      {card.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143B27]">
                    <span>Explore Programme</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Documented Research Highlights (OFT Selected Verified Trials) */}
      <section className="py-16 md:py-24 bg-[#FBF9F5]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold tracking-wider text-[#2E7D4F]">
                Verified Field Research · 2017–19
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#143B27]">
                Selected On-Farm Testing (OFT) Outcomes
              </h2>
              <p className="text-[#44403C] leading-relaxed">
                Documented yield, net return (Rs./ha), and benefit-cost (B:C) ratio comparisons between farmers’
                existing practice (T1) and KVK-assessed technology intervention (T2).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/oft')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-medium transition-colors cursor-pointer shrink-0"
            >
              <span>All OFT Trials (2012–2019)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                    <th className="py-3.5 px-4">Trial Title &amp; Year</th>
                    <th className="py-3.5 px-4">Thematic Area</th>
                    <th className="py-3.5 px-4 text-right">Yield T1 → T2 (q/ha)</th>
                    <th className="py-3.5 px-4 text-right">Net Return T1 → T2 (Rs.)</th>
                    <th className="py-3.5 px-4 text-right">B:C Ratio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE8DE] text-sm">
                  {FEATURED_TRIALS.map((trial, i) => (
                    <tr key={i} className="hover:bg-[#FBF9F5] transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-semibold text-[#1C1917]">{trial.title}</div>
                        <div className="text-xs text-[#78716C] mt-0.5 tabular-nums">
                          OFT {trial.year} · {trial.trials} farmer trials
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[#44403C] whitespace-nowrap">
                        {trial.thematicArea}
                      </td>
                      <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                        <span className="text-[#78716C]">{trial.yieldT1}</span>
                        <span className="mx-1.5 text-[#78716C]">→</span>
                        <span className="font-semibold text-[#143B27]">{trial.yieldT2}</span>
                      </td>
                      <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                        <span className="text-[#78716C]">{trial.netReturnT1}</span>
                        <span className="mx-1.5 text-[#78716C]">→</span>
                        <span className="font-semibold text-[#143B27]">{trial.netReturnT2}</span>
                      </td>
                      <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                        <span className="text-[#78716C]">{trial.bcT1}</span>
                        <span className="mx-1.5 text-[#78716C]">→</span>
                        <span className="font-semibold text-[#2E7D4F]">{trial.bcT2}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Instructional Farm & Infrastructure Showcase */}
      <section className="py-16 md:py-24 bg-[#143B27] text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-xs font-semibold tracking-wider text-[#EAB334]">
                Instructional Farm &amp; Units · Anjora
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                20.00 Hectare Scientific Farm &amp; Demonstration Units
              </h2>
              <p className="text-[#DCE6DF] leading-relaxed">
                Developed and maintained on scientific lines in Vertisol soil, the Instructional Farm supports
                crop demonstrations, agroforestry, a 1-hectare fish farming pond, vermi-composting, and oyster
                mushroom production.
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-2 border-t border-white/15">
                <div>
                  <dt className="text-xs text-[#C7D7CC]">Total Farm Area</dt>
                  <dd className="font-display text-2xl font-semibold text-white tabular-nums mt-0.5">
                    {INSTRUCTIONAL_FARM.totalLand}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C7D7CC]">Net Cultivated Land</dt>
                  <dd className="font-display text-2xl font-semibold text-[#EAB334] tabular-nums mt-0.5">
                    {INSTRUCTIONAL_FARM.netCultivatedLand}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C7D7CC]">Agroforestry &amp; Pond</dt>
                  <dd className="font-display text-xl font-semibold text-white tabular-nums mt-0.5">
                    {INSTRUCTIONAL_FARM.agroforestryAndPond}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#C7D7CC]">Predominant Soil</dt>
                  <dd className="font-display text-xl font-semibold text-white mt-0.5">
                    {INSTRUCTIONAL_FARM.soilType}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/farm')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D99B16] hover:bg-[#EAB334] text-[#0C2618] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Instructional Farm Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/infrastructure')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Infrastructure &amp; Implements</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#0C2618]">
                <SafeImage
                  src="/official/data3/images/dscn0070.jpg"
                  alt="Sponge Gourd NS-5441 crop demonstration unit at KVK Anjora Instructional Farm"
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-3.5 text-xs text-[#DCE6DF]">
                  Sponge Gourd (NS-5441) Crop Demonstration Unit — Instructional Farm
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#0C2618]">
                <SafeImage
                  src="/official/data2/images/dscn2658.jpg"
                  alt="Fish farming and water resource pond at KVK Anjora"
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-3.5 text-xs text-[#DCE6DF]">
                  1-Hectare Fish Farming &amp; Water Pond Unit (Est. 2012)
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#0C2618]">
                <SafeImage
                  src="/official/data2/images/dscn2335.jpg"
                  alt="Demonstration unit at KVK Anjora"
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-3.5 text-xs text-[#DCE6DF]">
                  Vermi-Compost &amp; Oyster Mushroom Demonstration Units
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#0C2618]">
                <SafeImage
                  src="/official/data3/images/dscn0073.jpg"
                  alt="Instructional Farm field cultivation plot at Anjora"
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-3.5 text-xs text-[#DCE6DF]">
                  Scientific Crop Cultivation Plots in Vertisol Soil
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Official Photo & Activity Gallery Preview */}
      <section className="py-16 md:py-24 bg-[#FBF9F5]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold tracking-wider text-[#2E7D4F]">
                Field Photography &amp; Institutional Archive
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#143B27]">
                Photo &amp; Activity Gallery
              </h2>
              <p className="text-[#44403C] leading-relaxed">
                Authentic field documentation from Kisan Diwas celebrations, On-Farm Testing trials, Cluster
                Frontline Demonstrations, student exposure visits, and farmer trainings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#143B27] text-[#143B27] hover:bg-[#143B27] hover:text-white text-sm font-medium transition-colors cursor-pointer shrink-0"
            >
              <span>Open Full Gallery ({GALLERY_PHOTOS.length} Photos)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryPreview.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenLightbox(galleryPreview, idx)}
                className="group text-left bg-white border border-[#E6DFD2] rounded-xl overflow-hidden hover:border-[#2E7D4F] transition-colors cursor-pointer"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.caption}
                  aspectClass="aspect-[4/3]"
                  cropBanner={photo.cropBanner}
                  className="group-hover:scale-105"
                />
                <div className="p-4">
                  <div className="text-xs font-medium text-[#2E7D4F] mb-1">{photo.category}</div>
                  <p className="text-sm font-medium text-[#1C1917] line-clamp-2 leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Official Notices, Advisories & Farmer Quick Access */}
      <section className="py-16 bg-[#F4F0E8] border-t border-[#E6DFD2]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#E6DFD2] rounded-xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-[#EDE8DE] pb-4">
                <div>
                  <div className="text-xs font-semibold text-[#8C3F23]">Official Bulletins &amp; Circulars</div>
                  <h2 className="font-display text-2xl font-semibold text-[#143B27] mt-1">
                    Notices &amp; Farmer Advisories
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/downloads')}
                  className="text-xs font-semibold text-[#143B27] hover:text-[#2E7D4F] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>All Downloads</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-[#EDE8DE]">
                {OFFICIAL_NOTICES.map((notice) => (
                  <a
                    key={notice.title}
                    href={notice.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4 group"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-[#2E7D4F]">{notice.category}</div>
                      <div className="text-sm font-medium text-[#1C1917] group-hover:text-[#143B27] leading-snug">
                        {notice.title}
                      </div>
                    </div>
                    <FileText className="w-4 h-4 text-[#78716C] group-hover:text-[#143B27] shrink-0 mt-1" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#143B27] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#EAB334]">
                  <Sprout className="w-4 h-4" />
                  <span>Direct Farmer Support</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Visit or Contact KVK Anjora
                </h3>
                <p className="text-sm text-[#DCE6DF] leading-relaxed">
                  Farmers, rural youths, and agricultural students can visit KVK Anjora for technical
                  guidance, diagnostic support, training registration, and Kisan Mobile Sandesh enrollment.
                </p>

                <div className="space-y-2.5 pt-2 text-sm text-[#E4ECE7]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#EAB334] shrink-0 mt-0.5" />
                    <span>{INSTITUTION.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-[#EAB334] shrink-0" />
                    <span>{INSTITUTION.phonePrimary} · {INSTITUTION.phoneOffice}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/farmer-registration')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D99B16] hover:bg-[#EAB334] text-[#0C2618] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Farmer Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Location &amp; Contact</span>
                </button>
                <a
                  href={INSTITUTION.weatherForecastUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                >
                  <span>IMD Durg Weather</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
