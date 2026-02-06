'use client';

import ProjectSelector from '@/components/project/ProjectSelector';
import { Project } from '@/types';

interface HeaderProps {
  projects: Project[];
  currentProjectId: string | null;
  onSelectProject: (id: string) => void;
  onCreateProject: (name: string) => void;
  onDeleteProject: (id: string) => void;
}

export default function Header({
  projects,
  currentProjectId,
  onSelectProject,
  onCreateProject,
  onDeleteProject,
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100 px-8 py-6">
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-light tracking-tight text-gray-900">
            사업 프레임워크
          </h1>
          <ProjectSelector
            projects={projects}
            currentProjectId={currentProjectId}
            onSelectProject={onSelectProject}
            onCreateProject={onCreateProject}
            onDeleteProject={onDeleteProject}
          />
        </div>
        <div className="text-sm font-light text-gray-400">
          왼쪽에서 오른쪽으로
        </div>
      </div>
    </header>
  );
}
