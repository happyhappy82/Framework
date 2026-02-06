'use client';

import { SubStage } from '@/types';
import { cn } from '@/lib/utils';

interface SubStageCardProps {
  subStage: SubStage;
  isSelected: boolean;
  onClick: () => void;
}

const statusConfig = {
  completed: {
    icon: '✓',
    bgColor: 'bg-white',
    borderColor: 'border-emerald-200',
    textColor: 'text-gray-700',
    iconColor: 'text-emerald-500',
    hoverBg: 'hover:bg-emerald-50/50',
  },
  in_progress: {
    icon: '●',
    bgColor: 'bg-white',
    borderColor: 'border-blue-200',
    textColor: 'text-gray-700',
    iconColor: 'text-blue-500',
    hoverBg: 'hover:bg-blue-50/50',
  },
  pending: {
    icon: '○',
    bgColor: 'bg-white',
    borderColor: 'border-gray-100',
    textColor: 'text-gray-400',
    iconColor: 'text-gray-300',
    hoverBg: 'hover:bg-gray-50',
  },
};

export default function SubStageCard({ subStage, isSelected, onClick }: SubStageCardProps) {
  const config = statusConfig[subStage.status];
  const completedCount = subStage.checklist.filter(item => item.completed).length;
  const totalCount = subStage.checklist.length;

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center gap-1.5',
        'min-w-[100px] h-[80px] px-4 py-3',
        'border rounded-lg',
        'transition-all duration-200',
        config.bgColor,
        config.borderColor,
        config.hoverBg,
        isSelected ? 'border-gray-800 bg-gray-50' : 'hover:border-gray-300'
      )}
    >
      <span className={cn('text-base', config.iconColor)}>
        {config.icon}
      </span>
      <span className={cn('text-xs font-medium text-center leading-tight', config.textColor)}>
        {subStage.name}
      </span>
      <span className="text-[10px] text-gray-400 font-light">
        {completedCount}/{totalCount}
      </span>
    </button>
  );
}
