import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { INSTITUTION } from '../data/institution';
import type { PagePath } from '../routes';

interface FooterProps {
  onNavigate: (path: PagePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClass =
    'text-sm text-[#DCE6DF] hover:text-[#EAB334] transition-colors cursor-pointer text-left';

  const nav = (path: PagePath) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0C2618] text-[#FBF9F5] border-t border-[#1E4A32] print:hidden">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Institutional Identity */}
          <div className="space-y-4">
            <div className="font-display text-xl font-semibold text-white">
              Krishi Vigyan Kendra, Anjora
            </div>
            <p className="text-sm text-[#C7D7CC] leading-relaxed">
              District Farm Science Centre operating under {INSTITUTION.university} and{' '}
              {INSTITUTION.icarsZone}. Established {INSTITUTION.established}.
            </p>
            <div className="space-y-2 pt-1 text-sm text-[#DCE6DF]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EAB334] shrink-0 mt-0.5" />
                <span>{INSTITUTION.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#EAB334] shrink-0" />
                <span className="tabular-nums">
                  {INSTITUTION.phonePrimary} · {INSTITUTION.phoneOffice}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#EAB334] shrink-0" />
                <span>{INSTITUTION.emailPrimary}</span>
              </div>
            </div>
          </div>

          {/* Institution & District */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#EAB334] mb-4">
              Institution &amp; District
            </h2>
            <ul className="space-y-2.5">
              <li><a href="/about" onClick={nav('/about')} className={linkClass}>About KVK &amp; Mandates</a></li>
              <li><a href="/establishment" onClick={nav('/establishment')} className={linkClass}>Establishment &amp; History</a></li>
              <li><a href="/staff" onClick={nav('/staff')} className={linkClass}>Scientists &amp; Staff</a></li>
              <li><a href="/district" onClick={nav('/district')} className={linkClass}>District Agricultural Scenario</a></li>
              <li><a href="/problems" onClick={nav('/problems')} className={linkClass}>Identified Problems &amp; Thrust Areas</a></li>
              <li><a href="/projects" onClick={nav('/projects')} className={linkClass}>Projects &amp; Collaborations</a></li>
            </ul>
          </div>

          {/* Research & Farm */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#EAB334] mb-4">
              Research &amp; Farmer Services
            </h2>
            <ul className="space-y-2.5">
              <li><a href="/oft" onClick={nav('/oft')} className={linkClass}>On-Farm Testing (OFT)</a></li>
              <li><a href="/fld" onClick={nav('/fld')} className={linkClass}>Frontline Demonstrations (FLD)</a></li>
              <li><a href="/farm" onClick={nav('/farm')} className={linkClass}>Instructional Farm (20.00 Ha)</a></li>
              <li><a href="/infrastructure" onClick={nav('/infrastructure')} className={linkClass}>Infrastructure &amp; Implements</a></li>
              <li><a href="/farmer-registration" onClick={nav('/farmer-registration')} className="text-sm font-semibold text-[#EAB334] hover:text-white transition-colors cursor-pointer text-left">Farmer Registration Portal</a></li>
              <li><a href="/training" onClick={nav('/training')} className={linkClass}>Farmer Training &amp; Extension</a></li>
              <li><a href="/training" onClick={nav('/training')} className={linkClass}>Kisan Mobile Advisory (KMA)</a></li>
            </ul>
          </div>

          {/* Resources & Official Links */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#EAB334] mb-4">
              Media &amp; Official Links
            </h2>
            <ul className="space-y-2.5">
              <li><a href="/gallery" onClick={nav('/gallery')} className={linkClass}>Photo Galleries</a></li>
              <li><a href="/videos" onClick={nav('/videos')} className={linkClass}>Instructional Videos</a></li>
              <li><a href="/downloads" onClick={nav('/downloads')} className={linkClass}>Publications &amp; Downloads</a></li>
              <li><a href="/contact" onClick={nav('/contact')} className={linkClass}>Contact &amp; Location</a></li>
              <li>
                <a
                  href="http://www.cgkv.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#DCE6DF] hover:text-[#EAB334] transition-colors"
                >
                  <span>CGKV Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="http://www.icar.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#DCE6DF] hover:text-[#EAB334] transition-colors"
                >
                  <span>ICAR New Delhi</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={INSTITUTION.weatherForecastUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#DCE6DF] hover:text-[#EAB334] transition-colors"
                >
                  <span>IMD District Weather (Durg)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3BCAE]">
          <p>
            Content &amp; Official Records: Krishi Vigyan Kendra, Anjora, Durg (Chhattisgarh) · Original source:{' '}
            <a
              href={INSTITUTION.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              kvkdurgcg.org
            </a>
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <span>
              Affiliated with Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya &amp; ICAR Zone-IX
            </span>
            <span aria-hidden="true">·</span>
            <a
              href="/admin"
              onClick={nav('/admin')}
              className="underline hover:text-white transition-colors"
            >
              Staff Admin Portal
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
