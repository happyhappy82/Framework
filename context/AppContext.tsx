'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Project, Stage, SubStage } from '@/types';
import { defaultStages } from '@/data/defaultStages';
import { saveData, loadData, generateId } from '@/lib/storage';
import { calculateStageStatus, calculateSubStageStatus } from '@/lib/utils';

interface AppContextType {
  projects: Project[];
  currentProject: Project | null;
  selectedStageId: string | null;
  selectedSubStageId: string | null;
  isLoading: boolean;
  createProject: (name: string) => void;
  deleteProject: (id: string) => void;
  selectProject: (id: string) => void;
  selectStage: (id: string) => void;
  selectSubStage: (id: string) => void;
  toggleCheckItem: (stageId: string, subStageId: string, itemId: string) => void;
  updateMemo: (stageId: string, subStageId: string, memo: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const [selectedStageId, setSelectedStageId] = useState<string | null>(null);
  const [selectedSubStageId, setSelectedSubStageId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const currentProject = projects.find(p => p.id === currentProjectId) || null;

  // Load data from localStorage
  useEffect(() => {
    const data = loadData();
    if (data) {
      setProjects(data.projects);
      setCurrentProjectId(data.currentProjectId);
      if (data.projects.length > 0 && data.currentProjectId) {
        const project = data.projects.find(p => p.id === data.currentProjectId);
        if (project && project.stages.length > 0) {
          setSelectedStageId(project.stages[0].id);
        }
      }
    }
    setIsLoading(false);
  }, []);

  // Save data to localStorage
  useEffect(() => {
    if (!isLoading) {
      saveData({ projects, currentProjectId });
    }
  }, [projects, currentProjectId, isLoading]);

  const createProject = useCallback((name: string) => {
    const newProject: Project = {
      id: generateId(),
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stages: JSON.parse(JSON.stringify(defaultStages)),
    };
    setProjects(prev => [...prev, newProject]);
    setCurrentProjectId(newProject.id);
    setSelectedStageId(newProject.stages[0].id);
    setSelectedSubStageId(null);
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    if (currentProjectId === id) {
      setCurrentProjectId(null);
      setSelectedStageId(null);
      setSelectedSubStageId(null);
    }
  }, [currentProjectId]);

  const selectProject = useCallback((id: string) => {
    setCurrentProjectId(id);
    const project = projects.find(p => p.id === id);
    if (project && project.stages.length > 0) {
      setSelectedStageId(project.stages[0].id);
      setSelectedSubStageId(null);
    }
  }, [projects]);

  const selectStage = useCallback((id: string) => {
    setSelectedStageId(id);
    setSelectedSubStageId(null);
  }, []);

  const selectSubStage = useCallback((id: string) => {
    setSelectedSubStageId(id);
  }, []);

  const updateProjectStages = useCallback((updatedStages: Stage[]) => {
    setProjects(prev => prev.map(p => {
      if (p.id === currentProjectId) {
        return {
          ...p,
          updatedAt: new Date().toISOString(),
          stages: updatedStages,
        };
      }
      return p;
    }));
  }, [currentProjectId]);

  const toggleCheckItem = useCallback((stageId: string, subStageId: string, itemId: string) => {
    if (!currentProject) return;

    const updatedStages = currentProject.stages.map(stage => {
      if (stage.id !== stageId) return stage;

      const updatedSubStages = stage.subStages.map(subStage => {
        if (subStage.id !== subStageId) return subStage;

        const updatedChecklist = subStage.checklist.map(item => {
          if (item.id !== itemId) return item;
          return { ...item, completed: !item.completed };
        });

        const updatedSubStage: SubStage = {
          ...subStage,
          checklist: updatedChecklist,
          status: calculateSubStageStatus({ ...subStage, checklist: updatedChecklist }),
        };

        return updatedSubStage;
      });

      const updatedStage: Stage = {
        ...stage,
        subStages: updatedSubStages,
        status: calculateStageStatus({ ...stage, subStages: updatedSubStages }),
      };

      return updatedStage;
    });

    updateProjectStages(updatedStages);
  }, [currentProject, updateProjectStages]);

  const updateMemo = useCallback((stageId: string, subStageId: string, memo: string) => {
    if (!currentProject) return;

    const updatedStages = currentProject.stages.map(stage => {
      if (stage.id !== stageId) return stage;

      const updatedSubStages = stage.subStages.map(subStage => {
        if (subStage.id !== subStageId) return subStage;
        return { ...subStage, memo };
      });

      return { ...stage, subStages: updatedSubStages };
    });

    updateProjectStages(updatedStages);
  }, [currentProject, updateProjectStages]);

  return (
    <AppContext.Provider
      value={{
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
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
