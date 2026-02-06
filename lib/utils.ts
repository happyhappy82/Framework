import { Stage, SubStage } from '@/types';

export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function calculateStageStatus(stage: Stage): 'completed' | 'in_progress' | 'pending' {
  const allCompleted = stage.subStages.every(sub => sub.status === 'completed');
  const someInProgress = stage.subStages.some(sub => sub.status === 'in_progress' || sub.status === 'completed');

  if (allCompleted && stage.subStages.length > 0) return 'completed';
  if (someInProgress) return 'in_progress';
  return 'pending';
}

export function calculateSubStageStatus(subStage: SubStage): 'completed' | 'in_progress' | 'pending' {
  const allCompleted = subStage.checklist.every(item => item.completed);
  const someCompleted = subStage.checklist.some(item => item.completed);

  if (allCompleted && subStage.checklist.length > 0) return 'completed';
  if (someCompleted) return 'in_progress';
  return 'pending';
}

export function calculateProgress(stages: Stage[]): number {
  const totalSubStages = stages.reduce((acc, stage) => acc + stage.subStages.length, 0);
  const completedSubStages = stages.reduce((acc, stage) =>
    acc + stage.subStages.filter(sub => sub.status === 'completed').length, 0
  );

  if (totalSubStages === 0) return 0;
  return Math.round((completedSubStages / totalSubStages) * 100);
}
