export type CategoryId =
  | 'fitness'
  | 'home'
  | 'mindset'
  | 'travel'
  | 'social';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  accent: string;
  softBg: string;
}

export interface Idea {
  id: string;
  category: CategoryId;
  title: string;
  description: string;
  duration: string;
}

export type IdeaStatus = 'now' | 'later' | 'done' | 'rejected';

export interface SavedIdeaEntry {
  ideaId: string;
  status: IdeaStatus;
  updatedAt: number;
  completedAt?: number;
}

export interface PersistedState {
  currentBatch: string[]; // up to 3 idea IDs currently shown on Generiraj
  entries: Record<string, SavedIdeaEntry>;
  selectedCategories: CategoryId[]; // empty array = "Sve"
  totalGenerated: number;
}

export type TabId = 'generate' | 'now' | 'later';
