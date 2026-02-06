'use client';

import { useState, useEffect } from 'react';
import { SubStage } from '@/types';
import { cn } from '@/lib/utils';

interface DetailPanelProps {
  subStage: SubStage;
  stageId: string;
  onToggleCheckItem: (stageId: string, subStageId: string, itemId: string) => void;
  onUpdateMemo: (stageId: string, subStageId: string, memo: string) => void;
}

export default function DetailPanel({
  subStage,
  stageId,
  onToggleCheckItem,
  onUpdateMemo,
}: DetailPanelProps) {
  const [memo, setMemo] = useState(subStage.memo);

  useEffect(() => {
    setMemo(subStage.memo);
  }, [subStage.memo, subStage.id]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (memo !== subStage.memo) {
        onUpdateMemo(stageId, subStage.id, memo);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [memo, stageId, subStage.id, subStage.memo, onUpdateMemo]);

  const completedCount = subStage.checklist.filter(item => item.completed).length;
  const totalCount = subStage.checklist.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-medium text-gray-900">
          {subStage.name}
        </h3>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gray-900 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 font-mono">{completedCount}/{totalCount}</span>
        </div>
      </div>

      <div className="space-y-1 mb-8">
        {subStage.checklist.map((item) => (
          <button
            key={item.id}
            onClick={() => onToggleCheckItem(stageId, subStage.id, item.id)}
            className={cn(
              'w-full flex items-center gap-3 py-2 px-1 transition-colors duration-150',
              'hover:bg-gray-50 text-left group'
            )}
          >
            <div className={cn(
              'w-4 h-4 rounded-sm border flex items-center justify-center flex-shrink-0 transition-colors',
              item.completed
                ? 'bg-gray-900 border-gray-900'
                : 'border-gray-300 group-hover:border-gray-400'
            )}>
              {item.completed && (
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className={cn(
              'text-sm leading-relaxed',
              item.completed ? 'text-gray-400 line-through' : 'text-gray-700'
            )}>
              {item.text}
            </span>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
          메모
        </label>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="메모를 입력하세요"
          className="w-full h-28 px-3 py-2 border border-gray-200 rounded text-sm
                     focus:outline-none focus:border-gray-400
                     placeholder:text-gray-300 resize-none"
        />
      </div>
    </div>
  );
}
