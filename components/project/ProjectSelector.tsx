'use client';

import { useState } from 'react';
import { Project } from '@/types';
import { cn } from '@/lib/utils';

interface ProjectSelectorProps {
  projects: Project[];
  currentProjectId: string | null;
  onSelectProject: (id: string) => void;
  onCreateProject: (name: string) => void;
  onDeleteProject: (id: string) => void;
}

export default function ProjectSelector({
  projects,
  currentProjectId,
  onSelectProject,
  onCreateProject,
  onDeleteProject,
}: ProjectSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const currentProject = projects.find(p => p.id === currentProjectId);

  const handleCreate = () => {
    if (newProjectName.trim()) {
      onCreateProject(newProjectName.trim());
      setNewProjectName('');
      setIsCreating(false);
      setIsOpen(false);
    }
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('정말 삭제하시겠습니까?')) {
      onDeleteProject(id);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-5 py-2.5 bg-white border border-gray-200
                   hover:border-gray-300 transition-all min-w-[220px] rounded"
      >
        <span className="text-sm font-light text-gray-900 truncate">
          {currentProject ? currentProject.name : '프로젝트 선택'}
        </span>
        <svg
          className={cn('w-3.5 h-3.5 text-gray-400 transition-transform ml-auto', isOpen && 'rotate-180')}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded shadow-sm z-50">
          <div className="p-4 border-b border-gray-100">
            {isCreating ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="프로젝트명 입력"
                  className="flex-1 px-4 py-2.5 text-sm font-light border border-gray-200 rounded
                             focus:outline-none focus:border-gray-900 transition-colors"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                />
                <button
                  onClick={handleCreate}
                  className="px-4 py-2.5 bg-gray-900 text-white text-sm font-light rounded
                             hover:bg-gray-800 transition-colors"
                >
                  생성
                </button>
                <button
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2.5 text-gray-400 text-sm font-light hover:text-gray-600 transition-colors"
                >
                  취소
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsCreating(true)}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-light text-gray-900
                           hover:bg-gray-50 rounded transition-colors"
              >
                <span className="text-lg font-light">+</span>
                <span>새 프로젝트</span>
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {projects.length === 0 ? (
              <div className="p-8 text-center text-sm font-light text-gray-400">
                프로젝트가 없습니다
              </div>
            ) : (
              projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => {
                    onSelectProject(project.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'flex items-center justify-between px-5 py-4 cursor-pointer',
                    'hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0',
                    project.id === currentProjectId && 'bg-gray-50'
                  )}
                >
                  <div className="flex-1 min-w-0 mr-4">
                    <p className="text-sm font-light text-gray-900 truncate mb-1">
                      {project.name}
                    </p>
                    <p className="text-xs font-light text-gray-400">
                      {new Date(project.updatedAt).toLocaleDateString('ko-KR')}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDelete(e, project.id)}
                    className="p-2 text-gray-300 hover:text-gray-900 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
