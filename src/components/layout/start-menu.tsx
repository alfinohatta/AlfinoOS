'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PinnedSection } from '@/components/start-menu/pinned-section';
import { RecommendedSection } from '@/components/start-menu/recommended-section';
import { SearchBar } from '@/components/start-menu/search-bar';
import { UserProfileFooter } from '@/components/start-menu/user-profile-footer';

interface StartMenuProps {
  isOpen: boolean;
  isBooting: boolean;
  onAppClick: (appId: string) => void;
  onMoreRecommended: () => void;
}

export default function StartMenu({ isOpen, isBooting, onAppClick, onMoreRecommended }: StartMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllApps, setShowAllApps] = useState(false);

  const handleShowAllApps = () => {
    setShowAllApps(true);
  };

  const handleBack = () => {
    setShowAllApps(false);
  };

  return (
    <div
      className={cn(
        'absolute bottom-[60px] left-1/2 w-[95vw] max-w-[640px] h-[700px] max-h-[80vh] glass-card shadow-2xl rounded-lg flex flex-col transition-all duration-300 ease-[cubic-bezier(0.1,0.9,0.2,1)]',
        isOpen
          ? 'opacity-100 visible -translate-x-1/2 translate-y-0 scale-100'
          : 'opacity-0 invisible -translate-x-1/2 translate-y-5 scale-95'
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex h-full flex-col p-6 pt-5">
        <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <PinnedSection 
          isBooting={isBooting} 
          onAppClick={onAppClick} 
          searchQuery={searchQuery}
          showAllApps={showAllApps}
          onShowAllApps={handleShowAllApps}
          onBack={handleBack}
        />
        <RecommendedSection onMoreClick={onMoreRecommended} />
      </div>
      <UserProfileFooter />
    </div>
  );
}
