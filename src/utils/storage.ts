import type { CategoryId, Idea, PersistedState } from '../types';
import { IDEAS } from '../data/ideas';

const STORAGE_KEY = '3dea_state_v1';

export const DEFAULT_STATE: PersistedState = {
  currentBatch: [],
  entries: {},
  selectedCategories: [],
  totalGenerated: 0
};

export function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      currentBatch: Array.isArray(parsed.currentBatch) ? parsed.currentBatch : [],
      entries: parsed.entries && typeof parsed.entries === 'object' ? parsed.entries : {},
      selectedCategories: Array.isArray(parsed.selectedCategories)
        ? parsed.selectedCategories
        : [],
      totalGenerated: typeof parsed.totalGenerated === 'number' ? parsed.totalGenerated : 0
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/storage errors gracefully
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Picks 3 ideas preferring 3 distinct categories when available.
 * Excludes saved ('now', 'later', 'done'), rejected, and currently displayed ideas first;
 * if the pool runs low, allows rejected ideas again; if still low, allows any un-saved idea.
 */
export function generateThreeIdeas(state: PersistedState): Idea[] {
  const allowedSet =
    state.selectedCategories.length > 0 ? new Set<CategoryId>(state.selectedCategories) : null;

  const basePool = IDEAS.filter((idea) => !allowedSet || allowedSet.has(idea.category));

  const savedOrDone = new Set<string>();
  const rejected = new Set<string>();
  for (const [id, entry] of Object.entries(state.entries)) {
    if (entry.status === 'now' || entry.status === 'later' || entry.status === 'done') {
      savedOrDone.add(id);
    } else if (entry.status === 'rejected') {
      rejected.add(id);
    }
  }
  const currentSet = new Set(state.currentBatch);

  // Tier 1: fresh ideas (not saved, not done, not rejected, not currently visible)
  let pool = basePool.filter(
    (i) => !savedOrDone.has(i.id) && !rejected.has(i.id) && !currentSet.has(i.id)
  );

  // Tier 2: allow rejected ideas if fresh pool has fewer than 3
  if (pool.length < 3) {
    const tier2 = basePool.filter((i) => !savedOrDone.has(i.id) && !currentSet.has(i.id));
    pool = tier2;
  }

  // Tier 3: allow currently visible if still fewer than 3
  if (pool.length < 3) {
    pool = basePool.filter((i) => !savedOrDone.has(i.id));
  }

  // Tier 4: absolute fallback if user saved literally every idea
  if (pool.length < 3) {
    pool = basePool;
  }

  const shuffled = shuffle(pool);
  const picked: Idea[] = [];
  const usedCategories = new Set<CategoryId>();

  // Pass 1: maximize category diversity
  for (const idea of shuffled) {
    if (picked.length === 3) break;
    if (!usedCategories.has(idea.category)) {
      picked.push(idea);
      usedCategories.add(idea.category);
    }
  }

  // Pass 2: fill remaining slots if fewer than 3 distinct categories exist
  if (picked.length < 3) {
    const pickedIds = new Set(picked.map((p) => p.id));
    for (const idea of shuffled) {
      if (picked.length === 3) break;
      if (!pickedIds.has(idea.id)) {
        picked.push(idea);
        pickedIds.add(idea.id);
      }
    }
  }

  return picked;
}
