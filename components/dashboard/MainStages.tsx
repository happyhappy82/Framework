'use client';

import { Stage } from '@/types';
import StageCard from './StageCard';

interface MainStagesProps {
  stages: Stage[];
  selectedStageId: string | null;
  onSelectStage: (stageId: string) => void;
}

export default function MainStages({ stages, selectedStageId, onSelectStage }: MainStagesProps) {
  return (
    <div className="w-full">
      <h2 className="text-xs font-medium text-gray-400 mb-6 tracking-wide uppercase">메인 단계</h2>
      <div className="flex items-center gap-4 overflow-x-auto pb-6 scrollbar-thin">
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex items-center">
            <StageCard
              stage={stage}
              isSelected={stage.id === selectedStageId}
              onClick={() => onSelectStage(stage.id)}
            />
            {index < stages.length - 1 && (
              <div className="flex items-center mx-2">
                <div className="w-8 h-px bg-gray-200" />
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 4L8 0.5V7.5L0 4Z" fill="#E5E7EB"/>
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
