import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface HeroFeatureBadgeItem {
  text: string;
  icon?: React.ReactNode;
}

interface HeroFeatureBadgesProps {
  items: HeroFeatureBadgeItem[];
  className?: string;
}

export default function HeroFeatureBadges({
  items,
  className = 'mb-6 sm:mb-8',
}: HeroFeatureBadgesProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-3 w-full ${className}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="inline-flex items-center gap-2 w-fit max-w-full whitespace-nowrap rounded-lg px-3 sm:px-4 py-2.5 bg-white/10 backdrop-blur-sm border border-white/15"
        >
          {item.icon ? (
            <span className="shrink-0 flex items-center justify-center">
              {item.icon}
            </span>
          ) : (
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-electric shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-bold text-white font-heading truncate">
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );
}
