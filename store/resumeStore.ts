import { create } from 'zustand';
import { Resume, ResumeData, TemplateId, defaultResumeData } from '@/types/resume';

interface ResumeStore {
  currentResume: Resume | null;
  isDirty: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  unlockedTemplates: string[];
  setCurrentResume: (resume: Resume) => void;
  updateTitle: (title: string) => void;
  updateResumeData: (data: Partial<ResumeData>) => void;
  updateTemplate: (templateId: TemplateId) => void;
  setSaveStatus: (status: ResumeStore['saveStatus']) => void;
  setUnlockedTemplates: (templates: string[]) => void;
  resetStore: () => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  currentResume: null,
  isDirty: false,
  saveStatus: 'idle',
  unlockedTemplates: ['classic', 'modern'],
  setCurrentResume: (resume) => set({ currentResume: resume, isDirty: false }),
  updateTitle: (title) =>
    set((state) => {
      if (!state.currentResume) return state;
      return {
        currentResume: {
          ...state.currentResume,
          title,
        },
        isDirty: true,
      };
    }),
  updateResumeData: (data) =>
    set((state) => {
      if (!state.currentResume) return state;
      return {
        currentResume: {
          ...state.currentResume,
          data: {
            ...defaultResumeData,
            ...state.currentResume.data,
            ...data,
          },
        },
        isDirty: true,
      };
    }),
  updateTemplate: (templateId) =>
    set((state) => {
      if (!state.currentResume) return state;
      return {
        currentResume: {
          ...state.currentResume,
          template_id: templateId,
        },
        isDirty: true,
      };
    }),
  setSaveStatus: (status) => set({ saveStatus: status }),
  setUnlockedTemplates: (templates) => set({ unlockedTemplates: templates }),
  resetStore: () =>
    set({
      currentResume: null,
      isDirty: false,
      saveStatus: 'idle',
      unlockedTemplates: ['classic', 'modern'],
    }),
}));
