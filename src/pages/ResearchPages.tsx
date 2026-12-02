import { useState } from 'react';
import { Download, Search } from 'lucide-react';
import {
  FLD_DATA,
  FLD_DESCRIPTION,
  IMPLEMENTS_INVENTORY,
  INFRA_PHOTOS,
  INFRASTRUCTURE_ITEMS,
  INSTRUCTIONAL_FARM,
  OFT_DATA,
  OFT_DESCRIPTION,
} from '../data/research';
import type { GalleryPhoto } from '../data/outreach';
import type { PagePath } from '../routes';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface ResearchPageProps {
  onNavigate: (path: PagePath) => void;
  onOpenLightbox?: (photos: GalleryPhoto[], index: number) => void;
}

export function OftPage({ onNavigate }: ResearchPageProps) {
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [query, setQuery] = useState('');

  const years = ['All', ...OFT_DATA.map((y) => y.year)];

  const filteredYears = OFT_DATA.filter((yr) => selectedYear === 'All' || yr.year === selectedYear)
    .map((yr) => ({
      ...yr,
      trials: yr.trials.filter(
        (t) =>
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          t.thematicArea.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((yr) => yr.trials.length > 0);

  return (
    <div>
      <PageHeader
        eyebrow="On-Farm Testing (OFT)"
        title="On-Farm Testing Research Trials (2012–2019)"
        subtitle={OFT_DESCRIPTION}
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2]">
            {years.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setSelectedYear(y)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  selectedYear === y
                    ? 'bg-[#143B27] text-white'
                    : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
                }`}
              >
                {y === 'All' ? 'All Years' : y}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search crop, technology, or theme..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D6CEBE] bg-white text-sm focus:outline-none focus:border-[#2E7D4F]"
            />
          </div>
        </div>

        <div className="text-xs text-[#57534E]">
          <span>T1 = Farmers’ Existing Practice</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>T2 = Assessed KVK Technology Intervention</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Yield in q/ha unless specified</span>
        </div>

        {filteredYears.length === 0 ? (
          <div className="bg-white border border-[#E6DFD2] rounded-xl p-10 text-center text-sm text-[#57534E]">
            No OFT trials matched “{query}”.
          </div>
        ) : (
          <div className="space-y-10">
            {filteredYears.map((yr) => (
              <div key={yr.year} className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                <div className="px-5 py-4 bg-[#143B27] text-white flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold tabular-nums">
                    OFT Conducted During {yr.year}
                  </h2>
                  <span className="text-xs text-[#EAB334] font-medium tabular-nums">
                    {yr.trials.length} Trials Documented
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                        <th className="py-3 px-4 w-12">S.No.</th>
                        <th className="py-3 px-4 min-w-[260px]">Title</th>
                        <th className="py-3 px-4 min-w-[160px]">Thematic Area</th>
                        <th className="py-3 px-4 text-right">Trials</th>
                        <th className="py-3 px-4 text-right">Yield T1</th>
                        <th className="py-3 px-4 text-right">Yield T2</th>
                        <th className="py-3 px-4 text-right">Net Return T1</th>
                        <th className="py-3 px-4 text-right">Net Return T2</th>
                        <th className="py-3 px-4 text-right">B:C T1</th>
                        <th className="py-3 px-4 text-right">B:C T2</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDE8DE]">
                      {yr.trials.map((t) => (
                        <tr key={t.sno} className="hover:bg-[#FBF9F5]">
                          <td className="py-3.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">{t.sno}</td>
                          <td className="py-3.5 px-4 font-medium text-[#1C1917]">{t.title}</td>
                          <td className="py-3.5 px-4 text-[#44403C]">{t.thematicArea}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums">{t.trials}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums text-[#57534E]">{t.yieldT1}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-[#143B27]">{t.yieldT2}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums text-[#57534E]">{t.netReturnT1}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-[#143B27]">{t.netReturnT2}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums text-[#57534E]">{t.bcT1}</td>
                          <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-[#2E7D4F]">{t.bcT2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function FldPage({ onNavigate }: ResearchPageProps) {
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [query, setQuery] = useState('');

  const years = ['All', ...FLD_DATA.map((y) => y.year)];

  const filteredYears = FLD_DATA.filter((yr) => selectedYear === 'All' || yr.year === selectedYear)
    .map((yr) => ({
      ...yr,
      trials: yr.trials.filter(
        (t) =>
          t.crop.toLowerCase().includes(query.toLowerCase()) ||
          t.technology.toLowerCase().includes(query.toLowerCase()) ||
          t.thematicArea.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((yr) => yr.trials.length > 0);

  return (
    <div>
      <PageHeader
        eyebrow="Frontline Demonstrations (FLD)"
        title="Frontline Demonstrations on Farmers’ Fields (2011–2019)"
        subtitle={FLD_DESCRIPTION}
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-12 space-y-8">
        <div className="bg-[#F4F0E8] border border-[#E6DFD2] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[#292524]">
            <span className="font-semibold text-[#143B27]">FLD &amp; OFT Result Compendium (2011–12):</span>{' '}
            Official consolidated results document available for download.
          </div>
          <a
            href="http://kvkdurgcg.org/action_plan_12-13/FLD_OFT_Result11-12.doc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download 2011–12 Results (.DOC)</span>
          </a>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2]">
            {years.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setSelectedYear(y)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  selectedYear === y
                    ? 'bg-[#143B27] text-white'
                    : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
                }`}
              >
                {y === 'All' ? 'All Years' : y}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search crop, technology, or theme..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D6CEBE] bg-white text-sm focus:outline-none focus:border-[#2E7D4F]"
            />
          </div>
        </div>

        <div className="space-y-8">
          {filteredYears.map((yr) => (
            <div key={yr.year} className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="px-5 py-4 bg-[#143B27] text-white flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-semibold tabular-nums">
                  FLD Conducted During {yr.year}
                </h2>
                <span className="text-xs text-[#EAB334] font-medium tabular-nums">
                  {yr.trials.length} Demonstrations
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                      <th className="py-3 px-4 w-12">S.No.</th>
                      <th className="py-3 px-4">Crop / Enterprise</th>
                      <th className="py-3 px-4">Demonstrated Technology</th>
                      <th className="py-3 px-4">Thematic Area</th>
                      <th className="py-3 px-4 text-right">Area (Ha.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {yr.trials.map((t) => (
                      <tr key={t.sno} className="hover:bg-[#FBF9F5]">
                        <td className="py-3.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">{t.sno}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#143B27]">{t.crop}</td>
                        <td className="py-3.5 px-4 text-[#1C1917]">{t.technology}</td>
                        <td className="py-3.5 px-4 text-[#44403C]">{t.thematicArea}</td>
                        <td className="py-3.5 px-4 text-right font-semibold tabular-nums text-[#143B27]">
                          {t.areaHa}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function FarmPage({ onNavigate, onOpenLightbox }: ResearchPageProps) {
  const galleryItems: GalleryPhoto[] = INSTRUCTIONAL_FARM.photos.map((p) => ({
    src: p.src,
    caption: p.caption,
    category: 'Farm & Campus',
  }));

  return (
    <div>
      <PageHeader
        eyebrow="Instructional Farm"
        title="Instructional Farm — 20.00 Hectares at Anjora"
        subtitle="Developed and maintained on scientific lines to demonstrate crop technologies, agroforestry, and water resource management."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#143B27] text-white">
              <h2 className="font-display text-xl font-semibold">Current Farm Status</h2>
            </div>
            <dl className="divide-y divide-[#EDE8DE] text-sm">
              <div className="px-6 py-4 flex justify-between gap-4">
                <dt className="text-[#57534E]">Total Land</dt>
                <dd className="font-semibold text-[#143B27] tabular-nums">{INSTRUCTIONAL_FARM.totalLand}</dd>
              </div>
              <div className="px-6 py-4 flex justify-between gap-4">
                <dt className="text-[#57534E]">Land Under Infrastructure &amp; Road</dt>
                <dd className="font-semibold text-[#1C1917] tabular-nums">{INSTRUCTIONAL_FARM.infraAndRoad}</dd>
              </div>
              <div className="px-6 py-4 flex justify-between gap-4">
                <dt className="text-[#57534E]">Agroforestry &amp; Pond</dt>
                <dd className="font-semibold text-[#1C1917] tabular-nums">{INSTRUCTIONAL_FARM.agroforestryAndPond}</dd>
              </div>
              <div className="px-6 py-4 flex justify-between gap-4 bg-[#F4F0E8]">
                <dt className="font-semibold text-[#143B27]">Net Cultivated Land</dt>
                <dd className="font-bold text-[#143B27] tabular-nums">{INSTRUCTIONAL_FARM.netCultivatedLand}</dd>
              </div>
              <div className="px-6 py-4 flex justify-between gap-4">
                <dt className="text-[#57534E]">Type of Soil</dt>
                <dd className="font-semibold text-[#8C3F23]">{INSTRUCTIONAL_FARM.soilType}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {INSTRUCTIONAL_FARM.photos.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenLightbox?.(galleryItems, idx)}
                className="group text-left bg-white border border-[#E6DFD2] rounded-xl overflow-hidden hover:border-[#2E7D4F] transition-colors cursor-pointer"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.caption}
                  aspectClass="aspect-[4/3]"
                  className="group-hover:scale-105"
                />
                <div className="p-3.5 text-xs sm:text-sm font-medium text-[#1C1917]">{photo.caption}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function InfrastructurePage({ onNavigate, onOpenLightbox }: ResearchPageProps) {
  const galleryItems: GalleryPhoto[] = INFRA_PHOTOS.map((p) => ({
    src: p.src,
    caption: p.caption,
    category: 'Farm & Campus',
  }));

  return (
    <div>
      <PageHeader
        eyebrow="Infrastructure"
        title="Campus Infrastructure, Demonstration Units & Implements"
        subtitle="Institutional buildings, conference hall, mushroom and vermi-compost units, fish pond, and farm machinery inventory at KVK Anjora."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14 space-y-14">
        {/* Photo strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INFRA_PHOTOS.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpenLightbox?.(galleryItems, idx)}
              className="group text-left bg-white border border-[#E6DFD2] rounded-xl overflow-hidden hover:border-[#2E7D4F] transition-colors cursor-pointer"
            >
              <SafeImage
                src={photo.src}
                alt={photo.caption}
                aspectClass="aspect-[4/3]"
                className="group-hover:scale-105"
              />
              <div className="p-3.5 text-xs font-medium text-[#1C1917]">{photo.caption}</div>
            </button>
          ))}
        </div>

        {/* Infrastructure Details Table */}
        <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-[#143B27] text-white">
            <h2 className="font-display text-xl font-semibold">Infrastructure Details</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                  <th className="py-3.5 px-4">S.No.</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Particulars</th>
                  <th className="py-3.5 px-4">Year of Establishment</th>
                  <th className="py-3.5 px-4">Area / Dimensions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE8DE]">
                {INFRASTRUCTURE_ITEMS.map((item) => (
                  <tr key={item.sno} className="hover:bg-[#FBF9F5]">
                    <td className="py-3.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">{item.sno}</td>
                    <td className="py-3.5 px-4 text-[#2E7D4F] font-medium whitespace-nowrap">{item.category}</td>
                    <td className="py-3.5 px-4 font-medium text-[#1C1917]">{item.particulars}</td>
                    <td className="py-3.5 px-4 text-[#44403C] tabular-nums">{item.yearEstablished}</td>
                    <td className="py-3.5 px-4 text-[#44403C] tabular-nums">{item.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Implements Table */}
        <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-[#143B27] text-white">
            <h2 className="font-display text-xl font-semibold">Agricultural Implements Inventory</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                  <th className="py-3.5 px-4">S.No.</th>
                  <th className="py-3.5 px-4">Particulars</th>
                  <th className="py-3.5 px-4 text-right">Quantity</th>
                  <th className="py-3.5 px-4 text-right">Year of Purchase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE8DE]">
                {IMPLEMENTS_INVENTORY.map((imp) => (
                  <tr key={imp.sno} className="hover:bg-[#FBF9F5]">
                    <td className="py-3.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">{imp.sno}</td>
                    <td className="py-3.5 px-4 font-medium text-[#1C1917]">{imp.particulars}</td>
                    <td className="py-3.5 px-4 text-right font-semibold text-[#143B27] tabular-nums">{imp.quantity}</td>
                    <td className="py-3.5 px-4 text-right text-[#44403C] tabular-nums">{imp.yearOfPurchase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
