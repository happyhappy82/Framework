// 체크리스트 항목
export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

// 세부 단계
export interface SubStage {
  id: string;
  name: string;
  order: number;
  status: 'completed' | 'in_progress' | 'pending';
  checklist: ChecklistItem[];
  memo: string;
}

// 메인 단계
export interface Stage {
  id: string;
  name: string;
  order: number;
  status: 'completed' | 'in_progress' | 'pending';
  subStages: SubStage[];
}

// 프로젝트
export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  stages: Stage[];
}

// 앱 상태
export interface AppState {
  projects: Project[];
  currentProjectId: string | null;
  selectedStageId: string | null;
  selectedSubStageId: string | null;
}
