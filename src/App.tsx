import {useCallback, useEffect, useState} from 'react';
import {CompatibilitySection} from './components/CompatibilitySection';
import {DownloadsPage} from './components/DownloadsPage';
import {FilteringSection} from './components/FilteringSection';
import {FinaleAndContact} from './components/FinaleAndContact';
import {HeroSection} from './components/HeroSection';
import {TopBar} from './components/TopBar';
import {WorkflowSection} from './components/WorkflowSection';

function normalizePath(pathname: string): string {
  if (pathname === '/downloads' || pathname === '/downloads/') {
    return '/downloads';
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((targetPath: string, hash?: string) => {
    const normalized = normalizePath(targetPath);
    const nextUrl = hash ? `${normalized}${hash}` : normalized;

    if (window.location.pathname !== normalized || hash) {
      window.history.pushState({}, '', nextUrl);
    }

    setCurrentPath(normalized);

    if (hash) {
      const id = hash.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141413]">
      <TopBar currentPath={currentPath} onNavigate={navigate} />

      {currentPath === '/downloads' ? (
        <div className="flex-1 flex flex-col justify-between">
          <DownloadsPage onNavigateHome={() => navigate('/')} />
          <FinaleAndContact onNavigate={navigate} showFinaleBand={false} />
        </div>
      ) : (
        <main className="flex-1">
          <HeroSection onNavigateDownloads={() => navigate('/downloads')} />
          <WorkflowSection />
          <FilteringSection />
          <CompatibilitySection />
          <FinaleAndContact onNavigate={navigate} showFinaleBand />
        </main>
      )}
    </div>
  );
}
