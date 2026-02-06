'use client';

import { useApp } from '@/context/AppContext';
import Header from './Header';
import ProgressBar from './ProgressBar';
import MainStages from './MainStages';
import SubStages from './SubStages';
import DetailPanel from './DetailPanel';

export default function Dashboard() {
  const {
    projects,
    currentProject,
    selectedStageId,
    selectedSubStageId,
    isLoading,
    createProject,
    deleteProject,
    selectProject,
    selectStage,
    selectSubStage,
    toggleCheckItem,
    updateMemo,
  } = useApp();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-neutral-400 text-sm">로딩 중...</div>
      </div>
    );
  }

  const selectedStage = currentProject?.stages.find(s => s.id === selectedStageId);
  const selectedSubStage = selectedStage?.subStages.find(s => s.id === selectedSubStageId);

  return (
    <div className="min-h-screen bg-white">
      <Header
        projects={projects}
        currentProjectId={currentProject?.id || null}
        onSelectProject={selectProject}
        onCreateProject={createProject}
        onDeleteProject={deleteProject}
      />

      <main className="px-4 py-8 max-w-6xl mx-auto">
        {!currentProject ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
            <div className="text-5xl mb-6 opacity-40">◯</div>
            <h2 className="text-xl font-semibold text-neutral-900 mb-2 tracking-tight">
              새 사업을 시작하세요
            </h2>
            <p className="text-sm text-neutral-500 mb-8 max-w-md">
              프로젝트를 생성하고 단계별로 진행하세요
            </p>
            <button
              onClick={() => {
                const name = prompt('프로젝트 이름을 입력하세요:');
                if (name) createProject(name);
              }}
              className="px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-md
                         hover:bg-neutral-800 transition-colors"
            >
              새 프로젝트 만들기
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="bg-white rounded-lg border border-neutral-100 p-5">
              <ProgressBar stages={currentProject.stages} />
            </div>

            {/* Main Stages */}
            <div className="bg-white rounded-lg border border-neutral-100 p-5">
              <MainStages
                stages={currentProject.stages}
                selectedStageId={selectedStageId}
                onSelectStage={selectStage}
              />
            </div>

            {/* Sub Stages */}
            {selectedStage && (
              <SubStages
                subStages={selectedStage.subStages}
                selectedSubStageId={selectedSubStageId}
                onSelectSubStage={selectSubStage}
              />
            )}

            {/* Detail Panel */}
            {selectedStage && selectedSubStage && (
              <DetailPanel
                subStage={selectedSubStage}
                stageId={selectedStage.id}
                onToggleCheckItem={toggleCheckItem}
                onUpdateMemo={updateMemo}
              />
            )}

            {selectedStage && !selectedSubStage && (
              <div className="bg-white rounded-lg border border-neutral-100 p-12 text-center">
                <p className="text-sm text-neutral-400">
                  세부 단계를 선택하세요
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
