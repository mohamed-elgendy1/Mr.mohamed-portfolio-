import { INITIAL_PORTFOLIO_DATA } from '../data/seedData';
import type { PortfolioDataset, PortfolioRepository } from '../types/portfolio';

const STORAGE_KEY = 'eduverse_portfolio_v1';

function cloneSeed(): PortfolioDataset {
  return JSON.parse(JSON.stringify(INITIAL_PORTFOLIO_DATA)) as PortfolioDataset;
}

/**
 * LocalStorage adapter for the working prototype.
 * Swap this implementation with a Firestore-backed adapter later without
 * changing any React component or state flow.
 */
export class LocalPortfolioRepository implements PortfolioRepository {
  readonly mode = 'local' as const;

  async load(): Promise<PortfolioDataset> {
    if (typeof window === 'undefined' || !window.localStorage) {
      return cloneSeed();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return cloneSeed();
      }
      const parsed = JSON.parse(raw) as Partial<PortfolioDataset>;
      if (!parsed.profile || !Array.isArray(parsed.projects)) {
        return cloneSeed();
      }
      const freshSeed = cloneSeed();
      const loadedVersion = parsed.version ?? 1;
      let projects = parsed.projects;
      let resources = Array.isArray(parsed.resources)
        ? parsed.resources
        : freshSeed.resources;
      let achievements = Array.isArray(parsed.achievements)
        ? parsed.achievements
        : freshSeed.achievements;

      // Upgrade cached v1/v2/v3 datasets in place so all real published work always appears
      if (loadedVersion < freshSeed.version) {
        const mergeProjectIfEmpty = (projectId: string) => {
          const freshProj = freshSeed.projects.find((p) => p.id === projectId);
          if (!freshProj) return;
          const idx = projects.findIndex((p) => p.id === projectId);
          if (idx === -1) {
            projects = [...projects, freshProj];
          } else if (projects[idx].externalLinks.length === 0) {
            projects = projects.map((p, i) => (i === idx ? freshProj : p));
          }
        };

        mergeProjectIfEmpty('tpl-notebooklm');
        mergeProjectIfEmpty('tpl-canvas-lms');
        mergeProjectIfEmpty('tpl-google-ai-studio');

        for (const resId of ['res-notebooklm-comic', 'res-mathspace-platform']) {
          const freshRes = freshSeed.resources.find((r) => r.id === resId);
          if (freshRes && !resources.some((r) => r.id === resId)) {
            resources = [...resources, freshRes];
          }
        }

        const freshNbAch = freshSeed.achievements.find((a) => a.id === 'ach-notebooklm-showcase');
        if (freshNbAch && !achievements.some((a) => a.id === 'ach-notebooklm-showcase')) {
          achievements = [
            ...achievements.filter((a) => a.id !== 'ach-slot-highlight'),
            freshNbAch,
          ];
        }
        for (const achId of ['ach-gemini-canvas', 'ach-pyrokinematics-3d', 'ach-mathspace-k9']) {
          const freshAch = freshSeed.achievements.find((a) => a.id === achId);
          if (freshAch && !achievements.some((a) => a.id === achId)) {
            achievements = [...achievements, freshAch];
          }
        }
      }

      return {
        version: freshSeed.version,
        profile: {
          ...freshSeed.profile,
          ...parsed.profile,
        },
        projects,
        resources,
        achievements,
      };
    } catch {
      return cloneSeed();
    }
  }

  async save(dataset: PortfolioDataset): Promise<void> {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dataset));
    } catch {
      // Gracefully ignore storage quota issues in private browsing modes.
    }
  }

  async reset(): Promise<PortfolioDataset> {
    const fresh = cloneSeed();
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    return fresh;
  }
}

export const portfolioRepository: PortfolioRepository = new LocalPortfolioRepository();
