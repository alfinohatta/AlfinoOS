'use client';
import { pinnedApps, otherApps } from '@/lib/data';
import TiltCard from '@/components/ui/tilt-card';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

interface PinnedSectionProps {
  isBooting: boolean;
  onAppClick: (appId: string) => void;
  searchQuery: string;
  showAllApps: boolean;
  onShowAllApps: () => void;
  onBack: () => void;
}

export function PinnedSection({ isBooting, onAppClick, searchQuery, showAllApps, onShowAllApps, onBack }: PinnedSectionProps) {
  
  const allApps = [...pinnedApps, ...otherApps];
  
  let appsToShow = showAllApps || searchQuery ? allApps : pinnedApps;

  if (searchQuery) {
    appsToShow = allApps.filter((app) =>
      app.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const title = showAllApps ? "All apps" : (searchQuery ? "Search Results" : "Pinned");

  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          {title}
        </h2>
        {!searchQuery && (
          <>
            {showAllApps ? (
              <button onClick={onBack} className="flex items-center gap-1 rounded-md bg-white/60 px-3 py-1 text-xs font-medium transition hover:bg-white/80">
                <ArrowLeft className="h-3 w-3" /> Back
              </button>
            ) : (
              <button onClick={onShowAllApps} className="flex items-center gap-1 rounded-md bg-white/60 px-3 py-1 text-xs font-medium transition hover:bg-white/80">
                All apps <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5">
        {appsToShow.map((app, index) => (
          <TiltCard key={app.id}>
            <div
              onClick={() => app.id && onAppClick(app.id)}
              className={cn(
                'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md p-2.5 transition-colors hover:bg-white/40 active:bg-white/60',
                isBooting && !searchQuery ? 'opacity-0 animate-fade-in' : 'opacity-100'
              )}
              style={{ animationDelay: isBooting && !searchQuery ? `${index * 50}ms` : '0ms' }}
            >
              <div className="flex h-12 w-12 items-center justify-center text-3xl drop-shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:-translate-y-1 group-hover:scale-110">
                {app.icon}
              </div>
              <span className="text-center text-xs font-medium text-foreground">
                {app.name}
              </span>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
