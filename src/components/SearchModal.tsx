import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, FileText, FlaskConical, Search, Users, X } from 'lucide-react';
import { STAFF_DIRECTORY } from '../data/institution';
import { IDENTIFIED_PROBLEMS } from '../data/district';
import { FLD_DATA, OFT_DATA } from '../data/research';
import { DOWNLOAD_RESOURCES } from '../data/outreach';
import { ROUTES, type PagePath } from '../routes';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: PagePath) => void;
}

interface SearchHit {
  title: string;
  subtitle: string;
  kind: string;
  path?: PagePath;
  externalUrl?: string;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const corpus = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];

    Object.values(ROUTES)
      .filter((r) => r.path !== '/admin')
      .forEach((r) => {
        items.push({
          title: r.label,
          subtitle: r.description,
          kind: 'Page',
          path: r.path,
        });
      });

    STAFF_DIRECTORY.forEach((s) => {
      items.push({
        title: s.name,
        subtitle: `${s.designation} · ${s.specialization} (${s.qualification})`,
        kind: 'Scientist & Staff',
        path: '/staff',
      });
    });

    OFT_DATA.forEach((yr) => {
      yr.trials.forEach((t) => {
        items.push({
          title: t.title,
          subtitle: `OFT ${yr.year} · ${t.thematicArea} · Yield T1: ${t.yieldT1} → T2: ${t.yieldT2}`,
          kind: 'On-Farm Testing',
          path: '/oft',
        });
      });
    });

    FLD_DATA.forEach((yr) => {
      yr.trials.forEach((t) => {
        items.push({
          title: `${t.crop}: ${t.technology}`,
          subtitle: `FLD ${yr.year} · ${t.thematicArea} · ${t.areaHa} ha`,
          kind: 'Frontline Demo',
          path: '/fld',
        });
      });
    });

    IDENTIFIED_PROBLEMS.forEach((p) => {
      items.push({
        title: p.problem,
        subtitle: `${p.location} · ${p.method}`,
        kind: 'Field Problem',
        path: '/problems',
      });
    });

    DOWNLOAD_RESOURCES.forEach((d) => {
      items.push({
        title: d.title,
        subtitle: `${d.category} · ${d.format}`,
        kind: 'Publication',
        externalUrl: d.url,
      });
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return corpus.slice(0, 8);
    return corpus
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q),
      )
      .slice(0, 16);
  }, [corpus, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0C1912]/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search KVK Anjora records"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] border border-[#E6DFD2] rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E6DFD2] bg-white">
          <Search className="w-5 h-5 text-[#2E7D4F] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crops, OFT trials, FLD demonstrations, scientists, publications..."
            className="w-full bg-transparent text-sm sm:text-base text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#57534E] hover:bg-[#F4F0E8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#EDE8DE]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#57534E]">
              No matching records found for “{query}”. Try searching for paddy, chickpea, tomato, mushroom, or a staff name.
            </div>
          ) : (
            results.map((hit, idx) => (
              <button
                key={`${hit.kind}-${idx}`}
                type="button"
                onClick={() => {
                  if (hit.externalUrl) {
                    window.open(hit.externalUrl, '_blank', 'noopener,noreferrer');
                  } else if (hit.path) {
                    onNavigate(hit.path);
                  }
                  onClose();
                }}
                className="w-full text-left px-4 py-3.5 hover:bg-[#F2EDE2] transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#2E7D4F] font-medium mb-0.5">
                    {hit.kind === 'Scientist & Staff' ? (
                      <Users className="w-3.5 h-3.5" />
                    ) : hit.kind === 'Publication' ? (
                      <FileText className="w-3.5 h-3.5" />
                    ) : (
                      <FlaskConical className="w-3.5 h-3.5" />
                    )}
                    <span>{hit.kind}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#1C1917] truncate">{hit.title}</div>
                  <div className="text-xs text-[#57534E] truncate mt-0.5">{hit.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#78716C] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
