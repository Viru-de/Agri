import { ChevronRight } from 'lucide-react';
import type { PagePath } from '../routes';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  onNavigate: (path: PagePath) => void;
  breadcrumbParent?: { label: string; path: PagePath };
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  onNavigate,
  breadcrumbParent,
}: PageHeaderProps) {
  return (
    <section className="relative bg-[#143B27] text-white overflow-hidden border-b border-[#1E5237]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#3A965F_0%,transparent_55%)]"
      />
      <div className="relative max-w-[1200px] mx-auto px-6 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#C7D7CC] mb-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          {breadcrumbParent && (
            <>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <button
                type="button"
                onClick={() => onNavigate(breadcrumbParent.path)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {breadcrumbParent.label}
              </button>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#EAB334] font-medium">{eyebrow}</span>
        </nav>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.15] text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#DCE6DF] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
