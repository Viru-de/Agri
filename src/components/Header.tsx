import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import type { PagePath } from '../routes';

interface HeaderProps {
  currentPath: PagePath;
  onNavigate: (path: PagePath) => void;
  onOpenSearch: () => void;
}

interface NavGroup {
  id: string;
  label: string;
  defaultPath: PagePath;
  items: { label: string; path: PagePath }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'about',
    label: 'About',
    defaultPath: '/about',
    items: [
      { label: 'About KVK & Mandates', path: '/about' },
      { label: 'Establishment & History', path: '/establishment' },
      { label: 'Scientists & Staff', path: '/staff' },
      { label: 'Projects & Collaborations', path: '/projects' },
    ],
  },
  {
    id: 'district',
    label: 'District',
    defaultPath: '/district',
    items: [
      { label: 'District Overview & Scenario', path: '/district' },
      { label: 'Problems & Thrust Areas', path: '/problems' },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    defaultPath: '/oft',
    items: [
      { label: 'On-Farm Testing (OFT)', path: '/oft' },
      { label: 'Frontline Demonstrations (FLD)', path: '/fld' },
      { label: 'Instructional Farm', path: '/farm' },
      { label: 'Infrastructure & Implements', path: '/infrastructure' },
    ],
  },
  {
    id: 'farmers',
    label: 'Farmers',
    defaultPath: '/farmer-registration',
    items: [
      { label: 'Farmer Registration Portal', path: '/farmer-registration' },
      { label: 'Training & Extension', path: '/training' },
      { label: 'Kisan Mobile Advisory', path: '/training' },
      { label: 'Contact & Location', path: '/contact' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    defaultPath: '/gallery',
    items: [
      { label: 'Photo Galleries', path: '/gallery' },
      { label: 'Instructional Videos', path: '/videos' },
      { label: 'Publications & Downloads', path: '/downloads' },
    ],
  },
];

export function Header({ currentPath, onNavigate, onOpenSearch }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNav = (path: PagePath) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-colors duration-200 border-b print:hidden ${
        scrolled
          ? 'bg-[#FBF9F5]/95 backdrop-blur-md border-[#E6DFD2] shadow-xs'
          : 'bg-[#FBF9F5] border-[#E6DFD2]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, no descriptor tags) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#143B27] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D4F]"
        >
          Krishi Vigyan Kendra, Durg
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_GROUPS.map((group) => {
            const isActive = group.items.some((item) => item.path === currentPath);
            const isOpen = openDropdown === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#143B27] underline decoration-[#2E7D4F] decoration-2 underline-offset-6'
                      : 'text-[#44403C] hover:text-[#143B27]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1 w-64 z-50">
                    <div className="bg-white border border-[#E6DFD2] rounded-xl shadow-lg py-2">
                      {group.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.path}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav(item.path);
                          }}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            currentPath === item.path
                              ? 'bg-[#F4F0E8] text-[#143B27] font-semibold'
                              : 'text-[#292524] hover:bg-[#FBF9F5] hover:text-[#143B27]'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Search trigger & primary action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search research, staff, and publications"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#44403C] hover:text-[#143B27] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <a
            href="/farmer-registration"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/farmer-registration');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            Farmer Registration
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#143B27] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E6DFD2] bg-[#FBF9F5] max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-5">
            <a
              href="/farmer-registration"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/farmer-registration');
              }}
              className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#143B27] text-white text-sm font-semibold flex items-center justify-center"
            >
              Farmer Registration
            </a>

            {NAV_GROUPS.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2E7D4F] px-2">
                  {group.label}
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {group.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className={`px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] flex items-center ${
                        currentPath === item.path
                          ? 'bg-[#143B27] text-white'
                          : 'text-[#292524] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
