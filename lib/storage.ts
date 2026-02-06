import { Project } from '@/types';

const STORAGE_KEY = 'business-framework-data';

interface StorageData {
  projects: Project[];
  currentProjectId: string | null;
}

export function saveData(data: StorageData): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}

export function loadData(): StorageData | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }
  return null;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
