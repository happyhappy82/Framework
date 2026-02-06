'use client';

import { Stage } from '@/types';
import { calculateProgress } from '@/lib/utils';

interface ProgressBarProps {
  stages: Stage[];
}

export default function ProgressBar({ stages }: ProgressBarProps) {
  const progress = calculateProgress(stages);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">전체 진행률</span>
        <span className="text-xs font-mono text-gray-900">{progress}%</span>
      </div>
      <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-900 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
