import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { KestrelBrandMark, ShowroomBagIcon } from './ShowroomIcons';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function Header({ bagCount, onOpenBag }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#090A0D]/90 backdrop-blur-md border-b border-[#20242E]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Custom Mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
        >
          <KestrelBrandMark className="w-5 h-5 text-white" />
          <span>KESTREL</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#9BA3B0]"
        >
          <a
            href="#systems"
            className="hover:text-white hover:underline underline-offset-4 decoration-[#3B82F6] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Systems
          </a>
          <a
            href="#custom-lab"
            className="hover:text-white hover:underline underline-offset-4 decoration-[#3B82F6] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Custom Lab
          </a>
          <a
            href="#showrooms"
            className="hover:text-white hover:underline underline-offset-4 decoration-[#3B82F6] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Showrooms
          </a>
          <a
            href="#support"
            className="hover:text-white hover:underline underline-offset-4 decoration-[#3B82F6] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Support
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#090A0D] bg-white hover:bg-[#3B82F6] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090A0D]"
            aria-label={`Open shopping bag with ${bagCount} items`}
          >
            <ShowroomBagIcon className="w-4 h-4" />
            <span>Bag</span>
            <span className="font-mono text-xs tabular-nums opacity-85">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#232732] bg-[#111318] text-white hover:bg-[#1B1F29] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#20242E] bg-[#111318] px-6 py-4 flex flex-col gap-1"
        >
          <a
            href="#systems"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 text-sm font-medium text-[#E5E7EB] hover:text-[#3B82F6]"
          >
            Systems
          </a>
          <a
            href="#custom-lab"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 text-sm font-medium text-[#E5E7EB] hover:text-[#3B82F6]"
          >
            Custom Lab
          </a>
          <a
            href="#showrooms"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 text-sm font-medium text-[#E5E7EB] hover:text-[#3B82F6]"
          >
            Showrooms
          </a>
          <a
            href="#support"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 text-sm font-medium text-[#E5E7EB] hover:text-[#3B82F6]"
          >
            Support
          </a>
        </nav>
      )}
    </header>
  );
}
