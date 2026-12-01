import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Mission', href: '#mission' },
  { label: 'Departments', href: '#departments' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full bg-white border-b border-slate-200">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8"
      >
        {/* Zone 1: Brand Logo + Single-Line Title */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072BC] rounded-md"
        >
          <img
            src="/assets/aistudio/logo_84166b92.webp"
            alt="Innovation and Technology of Amhara Bureau logo"
            className="h-8 sm:h-10 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-xs sm:text-sm lg:text-base font-bold tracking-tight text-slate-900 truncate whitespace-nowrap">
            Amhara Innovation &amp; Technology
          </span>
        </a>

        {/* Zone 2: Horizontal Desktop & Tablet Navigation Links */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-600 shrink-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0072BC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072BC]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0072BC] rounded-lg hover:bg-[#005A9C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072BC]"
          >
            Contact Bureau
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072BC]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Responsive Vertical Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-1 max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="min-h-[44px] flex items-center px-3 py-2.5 text-base font-medium text-slate-700 hover:text-[#0072BC] hover:bg-slate-50 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#0072BC] rounded-lg hover:bg-[#005A9C] transition-colors"
            >
              Contact Bureau
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
