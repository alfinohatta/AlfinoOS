'use client';

import { useState, useEffect } from 'react';
import StartMenu from '@/components/layout/start-menu';
import Taskbar from '@/components/layout/taskbar';
import FileExplorer from '@/components/windows/file-explorer';
import TimesioWindow from '@/components/windows/timesio-window';
import NewslettersWindow from '@/components/windows/newsletters-window';
import TechStackWindow from '@/components/windows/tech-stack-window';
import CalendarWindow from '@/components/windows/calendar-window';
import SettingsWindow from '@/components/windows/settings-window';
import PhotosWindow from '@/components/windows/photos-window';
import SpotifyWindow from '@/components/windows/spotify-window';
import TerminalWindow from '@/components/windows/terminal-window';
import BrowserWindow from '@/components/windows/browser-window';
import NotionWindow from '@/components/windows/notion-window';
import TradingViewWindow from '@/components/windows/tradingview-window';
import MapsWindow from '@/components/windows/maps-window';
import NotepadWindow from '@/components/windows/notepad-window';
import CalculatorWindow from '@/components/windows/calculator-window';
import GitHubWindow from '@/components/windows/github-window';
import { pinnedApps, otherApps } from '@/lib/data';
import FigmaWindow from '@/components/windows/figma-window';

export default function Home() {
  const [isStartMenuOpen, setStartMenuOpen] = useState(false);
  const [isFileExplorerOpen, setFileExplorerOpen] = useState(false);
  const [isTimesioOpen, setIsTimesioOpen] = useState(false);
  const [isNewslettersOpen, setIsNewslettersOpen] = useState(false);
  const [isTechStackOpen, setIsTechStackOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPhotosOpen, setIsPhotosOpen] = useState(false);
  const [isSpotifyOpen, setIsSpotifyOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isBrowserOpen, setIsBrowserOpen] = useState(false);
  const [isNotionOpen, setIsNotionOpen] = useState(false);
  const [isTradingViewOpen, setIsTradingViewOpen] = useState(false);
  const [isMapsOpen, setIsMapsOpen] = useState(false);
  const [isNotepadOpen, setIsNotepadOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isGitHubOpen, setIsGitHubOpen] = useState(false);
  const [isFigmaOpen, setIsFigmaOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBooting(false);
      setStartMenuOpen(true);
    }, 500); // Initial boot delay
    return () => clearTimeout(timer);
  }, []);

  const toggleStartMenu = () => {
    if (!isBooting) {
      setStartMenuOpen((prev) => !prev);
    }
  };

  const toggleFileExplorer = () => {
    setFileExplorerOpen((prev) => !prev);
  };
  
  const toggleTimesio = () => {
    setIsTimesioOpen((prev) => !prev);
  }

  const toggleNewsletters = () => {
    setIsNewslettersOpen((prev) => !prev);
  }

  const toggleTechStack = () => {
    setIsTechStackOpen((prev) => !prev);
  }

  const toggleCalendar = () => {
    setIsCalendarOpen((prev) => !prev);
  }

  const toggleSettings = () => {
    setIsSettingsOpen((prev) => !prev);
  }

  const togglePhotos = () => {
    setIsPhotosOpen((prev) => !prev);
  }

  const toggleSpotify = () => {
    setIsSpotifyOpen((prev) => !prev);
  }

  const toggleTerminal = () => {
    setIsTerminalOpen((prev) => !prev);
  }
  
  const toggleBrowser = () => {
    setIsBrowserOpen((prev) => !prev);
  }
  
  const toggleNotion = () => {
    setIsNotionOpen((prev) => !prev);
  }

  const toggleTradingView = () => {
    setIsTradingViewOpen((prev) => !prev);
  };
  
  const toggleMaps = () => {
    setIsMapsOpen((prev) => !prev);
  }
  
  const toggleNotepad = () => {
    setIsNotepadOpen((prev) => !prev);
  }

  const toggleCalculator = () => {
    setIsCalculatorOpen((prev) => !prev);
  }
  
  const toggleGitHub = () => {
    setIsGitHubOpen((prev) => !prev);
  }

  const toggleFigma = () => {
    setIsFigmaOpen((prev) => !prev);
  }

  const openApp = (appId: string) => {
    const allApps = [...pinnedApps, ...otherApps];
    const app = allApps.find(p => p.id === appId);
    
    setStartMenuOpen(false);

    if (app && app.url && !['notion', 'github'].includes(app.id)) { // Keep some apps in-app
      window.open(app.url, '_blank');
      return;
    }
    
    if (appId === 'browser') {
      toggleBrowser();
    }
    if (appId === 'timesio') {
      toggleTimesio();
    }
    if (appId === 'newsletters') {
      toggleNewsletters();
    }
    if (appId === 'techstack') {
      toggleTechStack();
    }
    if (appId === 'calendar') {
      toggleCalendar();
    }
    if (appId === 'settings') {
      toggleSettings();
    }
    if (appId === 'photos') {
      togglePhotos();
    }
    if (appId === 'spotify') {
      toggleSpotify();
    }
    if (appId === 'terminal') {
      toggleTerminal();
    }
    if (appId === 'notion') {
      toggleNotion();
    }
    if (appId === 'tradingview') {
      toggleTradingView();
    }
    if (appId === 'maps') {
      toggleMaps();
    }
    if (appId === 'notepad') {
      toggleNotepad();
    }
    if (appId === 'calculator') {
      toggleCalculator();
    }
    if (appId === 'github') {
      toggleGitHub();
    }
    if (appId === 'figma') {
      toggleFigma();
    }
    // Add other apps here
  };

  const closeStartMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setStartMenuOpen(false);
    }
  };

  return (
    <main
      className="relative h-screen w-screen overflow-hidden pb-12"
      onClick={closeStartMenu}
    >
      <div id="desktop" className="h-full w-full">
        <StartMenu 
          isOpen={isStartMenuOpen} 
          isBooting={isBooting} 
          onAppClick={openApp} 
          onMoreRecommended={toggleFileExplorer}
        />
        {isFileExplorerOpen && <FileExplorer onClose={toggleFileExplorer} />}
        {isTimesioOpen && <TimesioWindow onClose={toggleTimesio} />}
        {isNewslettersOpen && <NewslettersWindow onClose={toggleNewsletters} />}
        {isTechStackOpen && <TechStackWindow onClose={toggleTechStack} />}
        {isCalendarOpen && <CalendarWindow onClose={toggleCalendar} />}
        {isSettingsOpen && <SettingsWindow onClose={toggleSettings} />}
        {isPhotosOpen && <PhotosWindow onClose={togglePhotos} />}
        {isSpotifyOpen && <SpotifyWindow onClose={toggleSpotify} />}
        {isTerminalOpen && <TerminalWindow onClose={toggleTerminal} />}
        {isBrowserOpen && <BrowserWindow onClose={toggleBrowser} />}
        {isNotionOpen && <NotionWindow onClose={toggleNotion} />}
        {isTradingViewOpen && <TradingViewWindow onClose={toggleTradingView} />}
        {isMapsOpen && <MapsWindow onClose={toggleMaps} />}
        {isNotepadOpen && <NotepadWindow onClose={toggleNotepad} />}
        {isCalculatorOpen && <CalculatorWindow onClose={toggleCalculator} />}
        {isGitHubOpen && <GitHubWindow onClose={toggleGitHub} />}
        {isFigmaOpen && <FigmaWindow onClose={toggleFigma} />}
      </div>
      <Taskbar
        onStartClick={toggleStartMenu}
        isStartMenuOpen={isStartMenuOpen}
        onFileExplorerClick={toggleFileExplorer}
        isFileExplorerOpen={isFileExplorerOpen}
        onTimesioClick={toggleTimesio}
        isTimesioOpen={isTimesioOpen}
        onNewslettersClick={toggleNewsletters}
        isNewslettersOpen={isNewslettersOpen}
        onTechStackClick={toggleTechStack}
        isTechStackOpen={isTechStackOpen}
        onCalendarClick={toggleCalendar}
        isCalendarOpen={isCalendarOpen}
        onSettingsClick={toggleSettings}
        isSettingsOpen={isSettingsOpen}
        onPhotosClick={togglePhotos}
        isPhotosOpen={isPhotosOpen}
        onSpotifyClick={toggleSpotify}
        isSpotifyOpen={isSpotifyOpen}
        onTerminalClick={toggleTerminal}
        isTerminalOpen={isTerminalOpen}
        onBrowserClick={toggleBrowser}
        isBrowserOpen={isBrowserOpen}
        onNotionClick={toggleNotion}
        isNotionOpen={isNotionOpen}
        onTradingViewClick={toggleTradingView}
        isTradingViewOpen={isTradingViewOpen}
        onMapsClick={toggleMaps}
        isMapsOpen={isMapsOpen}
        onNotepadClick={toggleNotepad}
        isNotepadOpen={isNotepadOpen}
        onCalculatorClick={toggleCalculator}
        isCalculatorOpen={isCalculatorOpen}
        onGitHubClick={toggleGitHub}
        isGitHubOpen={isGitHubOpen}
        onFigmaClick={toggleFigma}
        isFigmaOpen={isFigmaOpen}
      />
    </main>
  );
}
