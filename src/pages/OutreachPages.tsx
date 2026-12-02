import { useState } from 'react';
import { Download, ExternalLink, Mail, MapPin, Phone, Play, Smartphone } from 'lucide-react';
import { INSTITUTION } from '../data/institution';
import {
  DOWNLOAD_RESOURCES,
  EXTENSION_YEARS,
  FOOTFALL_SUMMARY,
  GALLERY_PHOTOS,
  KMA_BLOCKS,
  KMA_HINDI_NOTICE,
  KMA_YEARLY_MESSAGES,
  OFFICIAL_VIDEOS,
  TRAINING_THEMES,
  TRAINING_YEARS,
  type DownloadResource,
  type GalleryPhoto,
} from '../data/outreach';
import type { PagePath } from '../routes';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface OutreachPageProps {
  onNavigate: (path: PagePath) => void;
  onOpenLightbox?: (photos: GalleryPhoto[], index: number) => void;
}

export function TrainingPage({ onNavigate }: OutreachPageProps) {
  const [section, setSection] = useState<'training' | 'extension' | 'kma' | 'footfall'>('training');
  const [trainYear, setTrainYear] = useState(TRAINING_YEARS[0].year);
  const [extYear, setExtYear] = useState(EXTENSION_YEARS[0].year);

  const activeTraining = TRAINING_YEARS.find((t) => t.year === trainYear) ?? TRAINING_YEARS[0];
  const activeExt = EXTENSION_YEARS.find((e) => e.year === extYear) ?? EXTENSION_YEARS[0];

  return (
    <div>
      <PageHeader
        eyebrow="Farmers & Extension"
        title="Farmer Training, Extension Programmes & Kisan Mobile Advisory"
        subtitle="Vocational skill building, extension outreach, visitor footfall records, and SMS advisory services reaching 43,800 farmers across Durg and neighbouring blocks."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-12 space-y-10">
        <div className="bg-white border border-[#E6DFD2] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#2E7D4F]">Digital Farmer Registration</div>
            <h2 className="font-display text-xl font-semibold text-[#143B27]">
              Register with Krishi Vigyan Kendra, Durg
            </h2>
            <p className="text-sm text-[#44403C]">
              Connect with KVK Durg for agricultural training, demonstrations, and research-based farming information.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/farmer-registration')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[44px]"
          >
            Farmer Registration
          </button>
        </div>

        <div className="flex flex-wrap gap-2 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2] w-fit">
          {[
            { id: 'training', label: 'Training Statistics (2012–19)' },
            { id: 'extension', label: 'Extension Activities (2011–15)' },
            { id: 'kma', label: 'Kisan Mobile Advisory (KMA)' },
            { id: 'footfall', label: 'Farmer Footfall & Progressive Farmers' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id as typeof section)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                section === tab.id
                  ? 'bg-[#143B27] text-white'
                  : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {section === 'training' && (
          <div className="space-y-10">
            <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-[#E6DFD2] w-fit">
              {TRAINING_YEARS.map((y) => (
                <button
                  key={y.year}
                  type="button"
                  onClick={() => setTrainYear(y.year)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer tabular-nums ${
                    trainYear === y.year ? 'bg-[#143B27] text-white' : 'text-[#44403C] hover:bg-[#F4F0E8]'
                  }`}
                >
                  {y.year}
                </button>
              ))}
            </div>

            <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#143B27] text-white">
                <h2 className="font-display text-xl font-semibold tabular-nums">
                  Training Programmes Summary — {activeTraining.year}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                      <th className="py-3 px-4">Target Group / Particulars</th>
                      <th className="py-3 px-4 text-right">Courses</th>
                      <th className="py-3 px-4 text-right">Days</th>
                      <th className="py-3 px-4 text-right">Male SC</th>
                      <th className="py-3 px-4 text-right">Male ST</th>
                      <th className="py-3 px-4 text-right">Male OTH</th>
                      <th className="py-3 px-4 text-right">Female SC</th>
                      <th className="py-3 px-4 text-right">Female ST</th>
                      <th className="py-3 px-4 text-right">Female OTH</th>
                      <th className="py-3 px-4 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {activeTraining.rows.map((r) => (
                      <tr
                        key={r.category}
                        className={r.category === 'Grand Total' ? 'bg-[#F4F0E8] font-semibold' : 'hover:bg-[#FBF9F5]'}
                      >
                        <td className="py-3.5 px-4 text-[#1C1917]">{r.category}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.courses}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.days}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.maleSc}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.maleSt}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.maleOth}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.femaleSc}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.femaleSt}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.femaleOth}</td>
                        <td className="py-3.5 px-4 text-right font-semibold text-[#143B27] tabular-nums">{r.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Discipline-wise Training Details 2012-15 */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#143B27]">
                Discipline-Wise Training Breakdown (2012–2015)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TRAINING_THEMES.map((t) => (
                  <div key={t.year} className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                    <div className="px-5 py-3.5 bg-[#F4F0E8] border-b border-[#E6DFD2] font-display text-lg font-semibold text-[#143B27] tabular-nums">
                      {t.year}
                    </div>
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#EDE8DE] text-xs text-[#78716C]">
                          <th className="py-2.5 px-4">Discipline</th>
                          <th className="py-2.5 px-4 text-right">Courses</th>
                          <th className="py-2.5 px-4 text-right">Participants</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EDE8DE]">
                        {t.themes.map((row) => (
                          <tr key={row.discipline}>
                            <td className="py-2.5 px-4 text-[#1C1917]">{row.discipline}</td>
                            <td className="py-2.5 px-4 text-right tabular-nums">{row.courses}</td>
                            <td className="py-2.5 px-4 text-right font-semibold text-[#143B27] tabular-nums">
                              {row.participants}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {section === 'extension' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-[#E6DFD2] w-fit">
              {EXTENSION_YEARS.map((y) => (
                <button
                  key={y.year}
                  type="button"
                  onClick={() => setExtYear(y.year)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer tabular-nums ${
                    extYear === y.year ? 'bg-[#143B27] text-white' : 'text-[#44403C] hover:bg-[#F4F0E8]'
                  }`}
                >
                  {y.year}
                </button>
              ))}
            </div>

            <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#143B27] text-white">
                <h2 className="font-display text-xl font-semibold tabular-nums">
                  Extension Programmes — {activeExt.year}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                      <th className="py-3 px-4 w-14">S.No.</th>
                      <th className="py-3 px-4">Extension Activity</th>
                      <th className="py-3 px-4 text-right">Achievement</th>
                      <th className="py-3 px-4 text-right">Beneficiaries</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {activeExt.rows.map((r) => (
                      <tr key={r.sno} className="hover:bg-[#FBF9F5]">
                        <td className="py-3.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">{r.sno}</td>
                        <td className="py-3.5 px-4 font-medium text-[#1C1917]">{r.activity}</td>
                        <td className="py-3.5 px-4 text-right tabular-nums">{r.achievement}</td>
                        <td className="py-3.5 px-4 text-right font-semibold text-[#143B27] tabular-nums">
                          {r.beneficiaries}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {section === 'kma' && (
          <div className="space-y-10">
            {/* Official Hindi Notice Card */}
            <div className="bg-[#143B27] text-white rounded-xl p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#EAB334]">
                <Smartphone className="w-4 h-4" />
                <span>Kisan Mobile Sandesh (KMA)</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {KMA_HINDI_NOTICE.heading}
              </h2>
              <p className="text-base text-[#E4ECE7] leading-relaxed">{KMA_HINDI_NOTICE.body}</p>
              <p className="text-sm text-[#C7D7CC]">{KMA_HINDI_NOTICE.officeAddress}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={KMA_HINDI_NOTICE.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D99B16] hover:bg-[#EAB334] text-[#0C2618] font-semibold text-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>प्रारूप डाउनलोड करें (KMA Form PDF)</span>
                </a>
                <a
                  href={KMA_HINDI_NOTICE.messagesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                >
                  <span>View KMA Message Archive (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2]">
                  <h3 className="font-display text-xl font-semibold text-[#143B27]">
                    Messages Sent &amp; Farmers Reached (2013–19)
                  </h3>
                </div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6DFD2] text-xs font-semibold text-[#57534E]">
                      <th className="py-3 px-5">Year</th>
                      <th className="py-3 px-5 text-right">Messages Sent</th>
                      <th className="py-3 px-5 text-right">Farmers Covered</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {KMA_YEARLY_MESSAGES.map((row) => (
                      <tr key={row.year}>
                        <td className="py-3.5 px-5 font-mono text-xs font-medium text-[#1C1917] tabular-nums">
                          {row.year}
                        </td>
                        <td className="py-3.5 px-5 text-right tabular-nums">{row.messages}</td>
                        <td className="py-3.5 px-5 text-right font-semibold text-[#143B27] tabular-nums">
                          {row.farmers}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2]">
                  <h3 className="font-display text-xl font-semibold text-[#143B27]">
                    Block-Wise Registered KMA Farmers
                  </h3>
                </div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6DFD2] text-xs font-semibold text-[#57534E]">
                      <th className="py-3 px-5">S.No.</th>
                      <th className="py-3 px-5">Block</th>
                      <th className="py-3 px-5 text-right">Registered Farmers</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {KMA_BLOCKS.map((b) => (
                      <tr key={b.sno}>
                        <td className="py-2.5 px-5 font-mono text-xs text-[#78716C] tabular-nums">{b.sno}</td>
                        <td className="py-2.5 px-5 font-medium text-[#1C1917]">{b.block}</td>
                        <td className="py-2.5 px-5 text-right font-semibold text-[#143B27] tabular-nums">
                          {b.farmers.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {section === 'footfall' && (
          <div className="space-y-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { label: 'Farmer Visitors', value: FOOTFALL_SUMMARY.totalFarmers },
                { label: 'Officials Visited', value: FOOTFALL_SUMMARY.totalOfficials },
                { label: 'Public Representatives / VIPs', value: FOOTFALL_SUMMARY.totalVips },
                { label: 'Total Footfall (2010–13)', value: FOOTFALL_SUMMARY.grandTotal },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-[#E6DFD2] rounded-xl p-5">
                  <div className="text-xs text-[#57534E]">{stat.label}</div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#143B27] mt-1 tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {[
                { src: '/official/images/footfall/lrg.JPG', caption: 'Farmers Visiting KVK Anjora' },
                { src: '/official/images/footfall/2lrg.JPG', caption: 'Farmer Consultation at KVK' },
                { src: '/official/images/footfall/3lrg.JPG', caption: 'Farmer Knowledge Exchange' },
                { src: '/official/innovative_farmer/Untitled1.jpg', caption: 'Progressive Farmer Recognition' },
              ].map((img) => (
                <div key={img.src} className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
                  <SafeImage src={img.src} alt={img.caption} aspectClass="aspect-[4/3]" />
                  <div className="p-3 text-xs font-medium text-[#1C1917]">{img.caption}</div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#143B27] text-white">
                <h3 className="font-display text-xl font-semibold">
                  Monthly Visitor Footfall Log ({FOOTFALL_SUMMARY.period})
                </h3>
              </div>
              <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="sticky top-0 bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                    <tr>
                      <th className="py-3 px-4">S.No.</th>
                      <th className="py-3 px-4">Month</th>
                      <th className="py-3 px-4 text-right">Farmer Visitors</th>
                      <th className="py-3 px-4 text-right">Officials</th>
                      <th className="py-3 px-4 text-right">VIPs / Representatives</th>
                      <th className="py-3 px-4 text-right">Total Visitors</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {FOOTFALL_SUMMARY.rows.map((r) => (
                      <tr key={r.sno} className="hover:bg-[#FBF9F5]">
                        <td className="py-2.5 px-4 font-mono text-xs text-[#78716C] tabular-nums">{r.sno}</td>
                        <td className="py-2.5 px-4 font-medium text-[#1C1917]">{r.month}</td>
                        <td className="py-2.5 px-4 text-right tabular-nums">{r.farmers}</td>
                        <td className="py-2.5 px-4 text-right tabular-nums">{r.officials}</td>
                        <td className="py-2.5 px-4 text-right tabular-nums">{r.vips}</td>
                        <td className="py-2.5 px-4 text-right font-semibold text-[#143B27] tabular-nums">{r.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export function GalleryPage({ onNavigate, onOpenLightbox }: OutreachPageProps) {
  const [category, setCategory] = useState<'All' | GalleryPhoto['category']>('All');

  const categories: ('All' | GalleryPhoto['category'])[] = [
    'All',
    '2025-26 Highlights',
    'OFT Field Trials',
    'FLD & CFLD',
    'Training & Farmers',
    'Visitors & Dignitaries',
    'Farm & Campus',
  ];

  const visiblePhotos =
    category === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === category);

  return (
    <div>
      <PageHeader
        eyebrow="Photo Galleries"
        title="Official Field, Research & Event Photographs"
        subtitle="Photographic documentation of KVK Anjora field demonstrations, On-Farm Testing trials, Cluster Frontline Demonstrations, farmer trainings, and official visits."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-12 space-y-8">
        <div className="flex flex-wrap gap-1.5 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2] w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#143B27] text-white'
                  : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpenLightbox?.(visiblePhotos, idx)}
              className="group text-left bg-white border border-[#E6DFD2] rounded-xl overflow-hidden hover:border-[#2E7D4F] transition-colors cursor-pointer"
            >
              <SafeImage
                src={photo.src}
                alt={photo.caption}
                aspectClass="aspect-[4/3]"
                cropBanner={photo.cropBanner}
                className="group-hover:scale-105"
              />
              <div className="p-4 space-y-1">
                <div className="text-xs font-medium text-[#2E7D4F]">{photo.category}</div>
                <p className="text-sm font-medium text-[#1C1917] leading-snug">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export function VideosPage({ onNavigate }: OutreachPageProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Videos"
        title="Promising Technology Instructional Videos"
        subtitle="Video demonstrations produced by Krishi Vigyan Kendra, Anjora, Durg for practical adoption by farmers and rural youth."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {OFFICIAL_VIDEOS.map((vid) => (
            <div key={vid.youtubeId} className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
              <div className="aspect-video bg-[#0C2618]">
                <iframe
                  src={vid.embedUrl}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E7D4F]">
                  <Play className="w-3.5 h-3.5" />
                  <span>KVK Anjora Instructional Video</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#143B27]">{vid.title}</h2>
                <p className="text-sm text-[#44403C] leading-relaxed">{vid.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function DownloadsPage({ onNavigate }: OutreachPageProps) {
  const [cat, setCat] = useState<'All' | DownloadResource['category']>('All');
  const categories: ('All' | DownloadResource['category'])[] = [
    'All',
    'Advisories & Forms',
    'Action Plans',
    'Annual Progress Reports',
    'Kisan Mitan Newsletters',
    'Technical Bulletins & Books',
    'Year Planners',
    'Monthly Progress Reports',
  ];

  const items = cat === 'All' ? DOWNLOAD_RESOURCES : DOWNLOAD_RESOURCES.filter((d) => d.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow="Publications & Reports"
        title="Official Publications, Action Plans & Downloads"
        subtitle="Complete archive of KVK Durg Annual Action Plans, Annual Progress Reports, Kisan Mitan newsletters, Technical Bulletins, Year Planners, and Monthly Reports."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-12 space-y-8">
        <div className="flex flex-wrap gap-1.5 bg-[#F4F0E8] p-1.5 rounded-xl border border-[#E6DFD2]">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cat === c
                  ? 'bg-[#143B27] text-white'
                  : 'text-[#44403C] hover:text-[#143B27] hover:bg-white/60'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E6DFD2] rounded-xl divide-y divide-[#EDE8DE]">
          {items.map((doc) => (
            <div
              key={doc.url}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FBF9F5] transition-colors"
            >
              <div className="space-y-1">
                <div className="text-xs font-medium text-[#2E7D4F]">
                  <span>{doc.category}</span>
                  {doc.year && (
                    <>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="tabular-nums">{doc.year}</span>
                    </>
                  )}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{doc.format}</span>
                </div>
                <div className="text-base font-semibold text-[#1C1917]">{doc.title}</div>
              </div>
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#143B27] text-[#143B27] hover:bg-[#143B27] hover:text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Open Document</span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ContactPage({ onNavigate }: OutreachPageProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Contact & Location"
        title="Contact Krishi Vigyan Kendra, Anjora — Durg"
        subtitle="Official office address, telephone numbers, email contacts, and campus location map for farmers, researchers, and visitors."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E6DFD2] rounded-xl p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-2xl font-semibold text-[#143B27]">
                Official Contact Details
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#2E7D4F] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-[#78716C]">Office Address</div>
                    <div className="font-semibold text-[#1C1917] mt-0.5 leading-relaxed">
                      {INSTITUTION.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#2E7D4F] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-[#78716C]">Telephone</div>
                    <div className="font-semibold text-[#1C1917] mt-0.5 tabular-nums space-y-1">
                      <div>
                        <a href="tel:+919424281260" className="hover:text-[#2E7D4F]">
                          {INSTITUTION.phonePrimary}
                        </a>{' '}
                        <span className="text-xs font-normal text-[#78716C]">(Head of KVK)</span>
                      </div>
                      <div>
                        <a href="tel:07883292046" className="hover:text-[#2E7D4F]">
                          {INSTITUTION.phoneOffice}
                        </a>{' '}
                        <span className="text-xs font-normal text-[#78716C]">(Office / KMA)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#2E7D4F] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-[#78716C]">Official Email</div>
                    <div className="font-semibold text-[#1C1917] mt-0.5 space-y-1">
                      <div>
                        <a href={`mailto:${INSTITUTION.emailPrimary}`} className="hover:text-[#2E7D4F]">
                          {INSTITUTION.emailPrimary}
                        </a>
                      </div>
                      <div>
                        <a href={`mailto:${INSTITUTION.emailAlt}`} className="hover:text-[#2E7D4F]">
                          {INSTITUTION.emailAlt}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EDE8DE] text-xs text-[#57534E] space-y-1">
                <div>Head of KVK: Dr. Vikas Khune (Senior Scientist &amp; Head)</div>
                <div>Administrative University: {INSTITUTION.university}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#143B27] text-white">
              <h2 className="font-display text-xl font-semibold">
                KVK Location in Durg District — Anjora
              </h2>
            </div>
            <div className="p-4">
              <SafeImage
                src="/official/images/kvkmap.png"
                alt="Official location map of Krishi Vigyan Kendra, Anjora in Durg District"
                aspectClass="aspect-[4/3]"
                className="object-contain bg-white rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
