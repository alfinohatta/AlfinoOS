'use client';
import { recommendedItems } from '@/lib/data.tsx';
import TiltCard from '@/components/ui/tilt-card';
import { ArrowRight } from 'lucide-react';

interface RecommendedSectionProps {
  onMoreClick: () => void;
}

export function RecommendedSection({ onMoreClick }: RecommendedSectionProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Recommended</h2>
        <button onClick={onMoreClick} className="flex items-center gap-1 rounded-md bg-white/60 px-3 py-1 text-xs font-medium transition hover:bg-white/80">
          More <ArrowRight className="h-3 w-3" />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {recommendedItems.map((item) => (
            <TiltCard key={item.title}>
              <div className="flex cursor-pointer items-center gap-4 rounded-md p-2.5 transition-colors hover:bg-white/40 active:bg-white/60">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white text-2xl shadow-md">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-semibold text-foreground">
                    {item.title}
                  </h4>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
}
