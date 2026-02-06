'use client';

import { SubStage } from '@/types';
import SubStageCard from './SubStageCard';

interface SubStagesProps {
  subStages: SubStage[];
  selectedSubStageId: string | null;
  onSelectSubStage: (subStageId: string) => void;
}

export default function SubStages({ subStages, selectedSubStageId, onSelectSubStage }: SubStagesProps) {
  return (
    <div className="w-full">
      <h3 className="text-xs font-medium text-gray-400 mb-4 tracking-wide uppercase">세부 단계</h3>
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {subStages.map((subStage, index) => (
          <div key={subStage.id} className="flex items-center gap-3">
            <SubStageCard
              subStage={subStage}
              isSelected={subStage.id === selectedSubStageId}
              onClick={() => onSelectSubStage(subStage.id)}
            />
            {index < subStages.length - 1 && (
              <div className="w-6 h-px bg-gray-200" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
