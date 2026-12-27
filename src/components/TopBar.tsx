import {Menu, X} from 'lucide-react';
import {useState} from 'react';

interface TopBarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function TopBar({currentPath, onNavigate}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (path: string, hash?: string) => {
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-black/[0.08]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="flex items-center gap-2.5 text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5AE8] rounded-sm"
        >
          <img
            src="/assets/aistudio/MapAppIcon_1b4bb514.png"
            alt="Mail Assistant Pro icon"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-md object-contain shrink-0"
          />
          <span className="font-serif text-lg font-semibold tracking-tight whitespace-nowrap shrink-0">
            Mail Assistant Pro
          </span>
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5A55]"
        >
          <a
            href="/#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', '#how-it-works');
            }}
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How it works
          </a>
          <a
            href="/#filtering"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', '#filtering');
            }}
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Filtering
          </a>
          <a
            href="/#compatibility"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', '#compatibility');
            }}
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Compatibility
          </a>
          <a
            href="/downloads"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/downloads');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${
              currentPath === '/downloads'
                ? 'text-[#141413] font-semibold underline'
                : 'hover:text-[#141413]'
            }`}
          >
            Downloads
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/downloads')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1B5AE8] hover:bg-[#1448C4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5AE8]"
          >
            Get Mail Assistant Pro
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#141413] hover:bg-black/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.08] bg-[#FAF8F4] px-6 py-4 flex flex-col gap-3">
          <a
            href="/#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', '#how-it-works');
            }}
            className="py-2 text-sm font-medium text-[#141413]"
          >
            How it works
          </a>
          <a
            href="/#filtering"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', '#filtering');
            }}
            className="py-2 text-sm font-medium text-[#141413]"
          >
            Filtering
          </a>
          <a
            href="/#compatibility"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', '#compatibility');
            }}
            className="py-2 text-sm font-medium text-[#141413]"
          >
            Compatibility
          </a>
          <a
            href="/downloads"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/downloads');
            }}
            className="py-2 text-sm font-medium text-[#141413]"
          >
            Downloads
          </a>
          <button
            type="button"
            onClick={() => handleLink('/downloads')}
            className="mt-1 w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1B5AE8] hover:bg-[#1448C4] rounded-lg transition-colors cursor-pointer"
          >
            Get Mail Assistant Pro
          </button>
        </div>
      )}
    </header>
  );
}
