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
      const savedVersion = parsed.version ?? 1;
      if (savedVersion < INITIAL_PORTFOLIO_DATA.version) {
        const fresh = cloneSeed();
        const upgraded: PortfolioDataset = {
          ...fresh,
          profile: {
            ...fresh.profile,
            contactEmail: parsed.profile.contactEmail ?? fresh.profile.contactEmail,
          },
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(upgraded));
        } catch {
          // Ignore storage quota issues
        }
        return upgraded;
      }
      return {
        version: savedVersion,
        profile: {
          ...INITIAL_PORTFOLIO_DATA.profile,
          ...parsed.profile,
        },
        projects: parsed.projects,
        resources: Array.isArray(parsed.resources)
          ? parsed.resources
          : cloneSeed().resources,
        achievements: Array.isArray(parsed.achievements)
          ? parsed.achievements
          : cloneSeed().achievements,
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
