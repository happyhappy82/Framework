'use client';

import { Stage } from '@/types';
import { cn } from '@/lib/utils';

interface StageCardProps {
  stage: Stage;
  isSelected: boolean;
  onClick: () => void;
}

const statusConfig = {
  completed: {
    icon: '✓',
    bgColor: 'bg-green-50/30',
    borderColor: 'border-green-200',
    textColor: 'text-green-800',
    iconColor: 'text-green-600',
  },
  in_progress: {
    icon: '→',
    bgColor: 'bg-blue-50/30',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-800',
    iconColor: 'text-blue-600',
  },
  pending: {
    icon: '○',
    bgColor: 'bg-gray-50/30',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-600',
    iconColor: 'text-gray-400',
  },
};

export default function StageCard({ stage, isSelected, onClick }: StageCardProps) {
  const config = statusConfig[stage.status];
  const completedCount = stage.subStages.filter(s => s.status === 'completed').length;
  const totalCount = stage.subStages.length;

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center',
        'min-w-[120px] h-[100px] px-5 py-4 rounded-lg',
        'border transition-all duration-200',
        'hover:border-gray-300',
        config.bgColor,
        config.borderColor,
        isSelected && 'border-blue-400 bg-blue-50/50'
      )}
    >
      <div className="mb-3">
        {config.icon && (
          <span className={cn('text-2xl font-light', config.iconColor)}>{config.icon}</span>
        )}
      </div>
      <span className={cn('text-sm font-medium text-center leading-tight', config.textColor)}>
        {stage.name}
      </span>
      <span className="text-xs text-gray-400 mt-2 font-light">
        {completedCount}/{totalCount}
      </span>
    </button>
  );
}
