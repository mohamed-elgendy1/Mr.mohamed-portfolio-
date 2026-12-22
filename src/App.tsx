import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ArtworkFrameModal } from './components/ArtworkFrameModal';
import { ComputerDesktopModal } from './components/ComputerDesktopModal';
import { ContactPanel } from './components/ContactPanel';
import { EngineeringToolsModal } from './components/EngineeringToolsModal';
import { InteractiveBookModal, type BookVariant } from './components/InteractiveBookModal';
import { InternalMenuDrawer } from './components/InternalMenuDrawer';
import { LampControlModal } from './components/LampControlModal';
import { NewspaperModal } from './components/NewspaperModal';
import { ObjectOverlay } from './components/ObjectOverlay';
import {
  ChalkboardModal,
  DocumentDrawerModal,
  GalleryViewerModal,
} from './components/ObjectExtrasModals';
import { PortfolioEntrance } from './components/PortfolioEntrance';
import { ProfileSectionView } from './components/ProfileSectionView';
import { ProjectDetailView } from './components/ProjectDetailView';
import { ProjectsView } from './components/ProjectsView';
import { ImmersiveWorldCanvas } from './components/ImmersiveWorldCanvas';
import { InteractiveCalendarModal } from './components/StudioTimepieces';
import { TopBar } from './components/TopBar';
import { PhoneLockscreenModal } from './components/PhoneLockscreenModal';
import { SketchpadModal } from './components/SketchpadModal';
import { WallClockModal } from './components/WallClockModal';
import { SCENE_OBJECTS } from './data/sceneObjects';
import { INITIAL_PORTFOLIO_DATA } from './data/seedData';
import { translations } from './data/translations';
import { portfolioRepository } from './services/portfolioRepository';
import { createDraftProject } from './utils/portfolioLogic';
import type { ArtworkSoundVariant } from './utils/studioAudio';
import type { PortfolioTopicAction } from './utils/searchIndex';
import {
  OBJECT_TO_ROOM,
  type RoomStation,
  type SimRoomId,
} from './utils/simulationLogic';
import type {
  AchievementItem,
  Language,
  PortfolioDataset,
  PortfolioProfile,
  ProjectCategoryId,
  ProjectItem,
  SceneObjectId,
  SceneObjectMeta,
  SectionView,
} from './types/portfolio';

const LANG_STORAGE_KEY = 'eduverse_lang_v1';
const THEME_STORAGE_KEY = 'eduverse_theme_v1';
const SOUND_STORAGE_KEY = 'eduverse_sound_muted_v1';
const LAMP_STORAGE_KEY = 'eduverse_tech_lamp_on_v1';
const HUB_LAMP_STORAGE_KEY = 'eduverse_hub_lamp_on_v1';

/**
 * Single discriminated-union modal state guarantees two interactive object windows
 * can never stack or collide, and closing cleanly restores the exact scene & camera.
 */
type ActiveModal =
  | { kind: 'none' }
  | { kind: 'menu' }
  | { kind: 'contact' }
  | { kind: 'clock' }
  | { kind: 'calendar' }
  | { kind: 'chalkboard' }
  | { kind: 'engineering' }
  | { kind: 'gallery' }
  | { kind: 'drawer' }
  | { kind: 'lamp' }
  | { kind: 'newspaper' }
  | { kind: 'artwork'; variant: ArtworkSoundVariant }
  | { kind: 'computer' }
  | { kind: 'book'; variant: BookVariant }
  | { kind: 'phone' }
  | { kind: 'sketchpad' }
  | { kind: 'overlay'; objectId: SceneObjectId };

function safeStorageGet(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = safeStorageGet(LANG_STORAGE_KEY);
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = safeStorageGet(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [dataset, setDataset] = useState<PortfolioDataset>(INITIAL_PORTFOLIO_DATA);
  const [activeView, setActiveView] = useState<SectionView>('world');
  const [activeModal, setActiveModal] = useState<ActiveModal>({ kind: 'none' });
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryId | 'all'>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [soundMuted, setSoundMuted] = useState<boolean>(() => {
    return safeStorageGet(SOUND_STORAGE_KEY) === '1';
  });
  const [techLampOn, setTechLampOn] = useState<boolean>(() => {
    const saved = safeStorageGet(LAMP_STORAGE_KEY);
    return saved === null ? true : saved === '1';
  });
  const [hubLampOn, setHubLampOn] = useState<boolean>(() => {
    const saved = safeStorageGet(HUB_LAMP_STORAGE_KEY);
    return saved === null ? true : saved === '1';
  });
  const [hasEnteredTour, setHasEnteredTour] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('tour') === '1' || params.get('autostart') === '1';
    } catch {
      return false;
    }
  });
  const [roomRequest, setRoomRequest] = useState<{ roomId: SimRoomId; token: number } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundMuted ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, [soundMuted]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LAMP_STORAGE_KEY, techLampOn ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, [techLampOn]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HUB_LAMP_STORAGE_KEY, hubLampOn ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, [hubLampOn]);

  // Sync HTML lang and RTL direction cleanly across external entrance and internal world
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Sync Day / Night theme (.dark class on <html>) consistently across both experiences
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Keep browser Back/Forward synchronized with Entrance vs. Virtual Tour state
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const inTour = params.get('tour') === '1' || params.get('autostart') === '1';
      setActiveModal({ kind: 'none' });
      setHasEnteredTour(inTour);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Load persisted data via repository (localStorage now, Firebase-ready)
  useEffect(() => {
    let active = true;
    portfolioRepository.load().then((loaded) => {
      if (active) {
        setDataset(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const persistDataset = (next: PortfolioDataset) => {
    setDataset(next);
    void portfolioRepository.save(next);
  };

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleEnterTour = () => {
    setActiveModal({ kind: 'none' });
    setActiveView('world');
    setHasEnteredTour(true);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tour', '1');
      window.history.pushState({ tour: true }, '', url.pathname + url.search);
    } catch {
      // Ignore history errors
    }
  };

  const handleReturnEntrance = () => {
    setActiveModal({ kind: 'none' });
    setActiveView('world');
    setHasEnteredTour(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('tour');
      url.searchParams.delete('autostart');
      window.history.pushState({ tour: false }, '', url.pathname + url.search);
    } catch {
      // Ignore history errors
    }
  };

  const handleSelectLandmark = (id: SceneObjectId) => {
    setActiveModal({ kind: 'overlay', objectId: id });
    setRoomRequest((prev) => ({
      roomId: OBJECT_TO_ROOM[id],
      token: (prev?.token ?? 0) + 1,
    }));
  };

  /**
   * Dispatches real painted objects inside the illustrated rooms to their bespoke
   * diegetic interfaces without disturbing the visitor's room or camera position.
   */
  const handleInteractStation = (station: RoomStation) => {
    switch (station.interaction) {
      case 'book-math':
        setActiveModal({ kind: 'book', variant: 'math-notebook' });
        break;
      case 'book-library':
        setActiveModal({ kind: 'book', variant: 'library-book' });
        break;
      case 'book-studio':
        setActiveModal({ kind: 'book', variant: 'studio-sketchbook' });
        break;
      case 'computer':
        setActiveModal({ kind: 'computer' });
        break;
      case 'clock':
        setActiveModal({ kind: 'clock' });
        break;
      case 'calendar':
        setActiveModal({ kind: 'calendar' });
        break;
      case 'chalkboard':
        setActiveModal({ kind: 'chalkboard' });
        break;
      case 'engineering':
        setActiveModal({ kind: 'engineering' });
        break;
      case 'gallery':
        setActiveModal({ kind: 'gallery' });
        break;
      case 'drawer':
        setActiveModal({ kind: 'drawer' });
        break;
      case 'lamp':
        setActiveModal({ kind: 'lamp' });
        break;
      case 'hub-lamp':
        setHubLampOn((prev) => !prev);
        break;
      case 'newspaper':
        setActiveModal({ kind: 'newspaper' });
        break;
      case 'entrance-door':
        handleReturnEntrance();
        break;
      case 'artwork-knowledge':
        setActiveModal({ kind: 'artwork', variant: 'knowledge' });
        break;
      case 'artwork-wings':
        setActiveModal({ kind: 'artwork', variant: 'wings' });
        break;
      case 'artwork-verse':
        setActiveModal({ kind: 'artwork', variant: 'verse' });
        break;
      case 'artwork-birds':
        setActiveModal({ kind: 'artwork', variant: 'birds' });
        break;
      case 'phone':
        setActiveModal({ kind: 'phone' });
        break;
      case 'sketchpad':
        setActiveModal({ kind: 'sketchpad' });
        break;
      case 'cat':
        // Handled inline on the world canvas with progressive wake stages & soft meow
        break;
      default:
        if (station.id === 'hub-about' || station.objectId === 'character') {
          setActiveModal({ kind: 'none' });
          setActiveView('about');
        } else {
          setActiveModal({ kind: 'overlay', objectId: station.objectId });
        }
        break;
    }
  };

  const handleNavigate = (view: SectionView) => {
    setActiveModal({ kind: 'none' });
    setActiveView(view);
    if (!hasEnteredTour) {
      setHasEnteredTour(true);
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('tour', '1');
        window.history.pushState({ tour: true }, '', url.pathname + url.search);
      } catch {
        // Ignore history errors
      }
    }
    if (view === 'world') {
      setRoomRequest((prev) => ({
        roomId: 'hub',
        token: (prev?.token ?? 0) + 1,
      }));
    }
    if (view === 'projects') {
      setSelectedCategory('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopicAction = (action: PortfolioTopicAction) => {
    if (action.type === 'contact') {
      setActiveModal({ kind: 'contact' });
    } else if (action.type === 'section') {
      handleNavigate(action.view);
    } else if (action.type === 'room') {
      handleNavigate('world');
      setRoomRequest((prev) => ({
        roomId: action.roomId,
        token: (prev?.token ?? 0) + 1,
      }));
    } else if (action.type === 'object') {
      handleNavigate('world');
      handleSelectLandmark(action.objectId);
    } else if (action.type === 'project') {
      if (!hasEnteredTour) handleEnterTour();
      handleSelectProject(action.projectId);
    }
  };

  const handleExploreFromOverlay = (object: SceneObjectMeta) => {
    setActiveModal({ kind: 'none' });
    if (object.destination === 'projects') {
      setSelectedCategory(object.defaultCategory ?? 'all');
    }
    setActiveView(object.destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseCategory = (category: ProjectCategoryId | 'all') => {
    setActiveModal({ kind: 'none' });
    setSelectedCategory(category);
    setActiveView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (projectId: string) => {
    setActiveModal({ kind: 'none' });
    setSelectedProjectId(projectId);
    setActiveView('project-detail');
    if (!hasEnteredTour) {
      setHasEnteredTour(true);
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('tour', '1');
        window.history.pushState({ tour: true }, '', url.pathname + url.search);
      } catch {
        // Ignore history errors
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddAchievement = (item: AchievementItem) => {
    persistDataset({
      ...dataset,
      achievements: [item, ...(dataset.achievements ?? [])],
    });
  };

  const handleDeleteAchievement = (id: string) => {
    persistDataset({
      ...dataset,
      achievements: (dataset.achievements ?? []).filter((a) => a.id !== id),
    });
  };

  const handleAddDraft = (
    category: ProjectCategoryId,
    titleEn: string,
    titleAr: string
  ) => {
    const newProject = createDraftProject(
      `draft-${Date.now()}`,
      category,
      titleEn,
      titleAr,
      new Date().toISOString().slice(0, 10)
    );
    persistDataset({
      ...dataset,
      projects: [newProject, ...dataset.projects],
    });
  };

  const handleUpdateProject = (updated: ProjectItem) => {
    persistDataset({
      ...dataset,
      projects: dataset.projects.map((p) => (p.id === updated.id ? updated : p)),
    });
  };

  const handleUpdateProfile = (nextProfile: PortfolioProfile) => {
    persistDataset({
      ...dataset,
      profile: nextProfile,
    });
  };

  const handleUpdateContactEmail = (nextEmail: string) => {
    persistDataset({
      ...dataset,
      profile: {
        ...dataset.profile,
        contactEmail: nextEmail,
      },
    });
  };

  const handleResetAll = async () => {
    const fresh = await portfolioRepository.reset();
    setDataset(fresh);
  };

  const t = translations[lang];
  const isDark = theme === 'dark';
  const activeOverlay =
    activeModal.kind === 'overlay'
      ? SCENE_OBJECTS.find((item) => item.id === activeModal.objectId) ?? null
      : null;
  const activeProject = selectedProjectId
    ? dataset.projects.find((item) => item.id === selectedProjectId) ?? null
    : null;
  const isInteractionLocked = activeModal.kind !== 'none';

  return (
    <>
      {!hasEnteredTour ? (
        <PortfolioEntrance
          lang={lang}
          theme={theme}
          profile={dataset.profile}
          projects={dataset.projects}
          resources={dataset.resources}
          achievements={dataset.achievements ?? []}
          onToggleLanguage={handleToggleLanguage}
          onToggleTheme={handleToggleTheme}
          onBeginJourney={handleEnterTour}
          onOpenContact={() => setActiveModal({ kind: 'contact' })}
          onSelectProject={handleSelectProject}
          onAddAchievement={handleAddAchievement}
          onDeleteAchievement={handleDeleteAchievement}
          onNavigateTopic={handleTopicAction}
        />
      ) : (
        <div
          className={`cutting-mat-bg flex flex-col text-[var(--color-ink)] transition-colors ${
            activeView === 'world' ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'
          }`}
        >
          <TopBar
            lang={lang}
            theme={theme}
            activeView={activeView}
            projects={dataset.projects}
            resources={dataset.resources}
            onNavigate={handleNavigate}
            onReturnEntrance={handleReturnEntrance}
            onOpenMenu={() => setActiveModal({ kind: 'menu' })}
            onSelectObject={handleSelectLandmark}
            onSelectProject={handleSelectProject}
            onToggleLanguage={handleToggleLanguage}
            onToggleTheme={handleToggleTheme}
          />

          {/* Keep interactive world mounted across views so returning preserves exact room & camera position */}
          <main
            aria-hidden={activeView !== 'world'}
            className={
              activeView === 'world'
                ? 'min-h-0 w-full flex-1 overflow-hidden'
                : 'pointer-events-none invisible fixed inset-0 -z-10 overflow-hidden'
            }
          >
            <ImmersiveWorldCanvas
              lang={lang}
              theme={theme}
              interactionLocked={isInteractionLocked || activeView !== 'world'}
              roomRequest={roomRequest}
              soundMuted={soundMuted}
              techLampOn={techLampOn}
              hubLampOn={hubLampOn}
              onToggleSound={() => setSoundMuted((prev) => !prev)}
              onToggleHubLamp={() => setHubLampOn((prev) => !prev)}
              onOpenLampModal={() => setActiveModal({ kind: 'lamp' })}
              onOpenNewspaper={() => setActiveModal({ kind: 'newspaper' })}
              onReturnEntrance={handleReturnEntrance}
              onOpenAboutMe={() => {
                setActiveModal({ kind: 'none' });
                setActiveView('about');
              }}
              onSelectObject={handleSelectLandmark}
              onInteractStation={handleInteractStation}
            />
          </main>

          {activeView === 'about' && (
            <div key="about" className="animate-room-arrive flex-1">
              <AboutView
                lang={lang}
                profile={dataset.profile}
                onUpdateProfile={handleUpdateProfile}
                onResetAll={handleResetAll}
                onBackToWorld={() => setActiveView('world')}
              />
            </div>
          )}

          {(activeView === 'mathematics' ||
            activeView === 'ai-technology' ||
            activeView === 'design-gallery' ||
            activeView === 'presentations' ||
            activeView === 'resources') && (
            <div key={activeView} className="animate-room-arrive flex-1">
              <ProfileSectionView
                lang={lang}
                view={activeView}
                profile={dataset.profile}
                resources={dataset.resources}
                onBrowseCategory={handleBrowseCategory}
              />
            </div>
          )}

          {activeView === 'projects' && (
            <div key={`projects-${selectedCategory}`} className="animate-room-arrive flex-1">
              <ProjectsView
                key={selectedCategory}
                lang={lang}
                projects={dataset.projects}
                initialCategory={selectedCategory}
                onSelectProject={handleSelectProject}
                onAddDraft={handleAddDraft}
              />
            </div>
          )}

          {activeView === 'project-detail' && activeProject && (
            <div key={`detail-${activeProject.id}`} className="animate-room-arrive flex-1">
              <ProjectDetailView
                key={`${activeProject.id}-${lang}`}
                lang={lang}
                project={activeProject}
                onBack={() => setActiveView('projects')}
                onUpdateProject={handleUpdateProject}
              />
            </div>
          )}

          {/* Quiet footer shown on editorial sub-pages; hidden on full-viewport world canvas */}
          {activeView !== 'world' && (
            <footer className="mt-auto border-t border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/70 transition-colors">
              <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs text-[var(--color-ink-muted)] sm:px-6">
                <p>{t.footer.copyright}</p>
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={handleReturnEntrance}
                    className="cursor-pointer hover:text-[var(--color-forest)]"
                  >
                    {lang === 'ar' ? 'صفحة الدخول' : 'Entrance'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('world')}
                    className="cursor-pointer hover:text-[var(--color-forest)]"
                  >
                    {t.footer.returnToWorld}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBrowseCategory('all')}
                    className="cursor-pointer hover:text-[var(--color-forest)]"
                  >
                    {t.footer.exploreProjects}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModal({ kind: 'contact' })}
                    className="cursor-pointer hover:text-[var(--color-forest)]"
                  >
                    {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
                  </button>
                </div>
              </div>
            </footer>
          )}
        </div>
      )}

      {/* Unified single-slot modal layer (prevents overlapping dialogs & preserves exact camera state) */}
      {activeModal.kind === 'menu' && (
        <InternalMenuDrawer
          lang={lang}
          theme={theme}
          projects={dataset.projects}
          resources={dataset.resources}
          onClose={() => setActiveModal({ kind: 'none' })}
          onReturnHome={handleReturnEntrance}
          onNavigateView={handleNavigate}
          onOpenContact={() => setActiveModal({ kind: 'contact' })}
          onToggleTheme={handleToggleTheme}
          onToggleLanguage={handleToggleLanguage}
          onSelectSearchAction={handleTopicAction}
        />
      )}

      {activeModal.kind === 'contact' && (
        <ContactPanel
          lang={lang}
          profile={dataset.profile}
          onUpdateContactEmail={handleUpdateContactEmail}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'clock' && (
        <WallClockModal
          lang={lang}
          isDark={isDark}
          onOpenCalendar={() => setActiveModal({ kind: 'calendar' })}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'phone' && (
        <PhoneLockscreenModal
          lang={lang}
          onOpenCamera={() => setActiveModal({ kind: 'gallery' })}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'calendar' && (
        <InteractiveCalendarModal
          lang={lang}
          isDark={isDark}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'book' && (
        <InteractiveBookModal
          variant={activeModal.variant}
          lang={lang}
          profile={dataset.profile}
          onClose={() => setActiveModal({ kind: 'none' })}
          onExploreSection={() => {
            const target: SectionView =
              activeModal.variant === 'math-notebook'
                ? 'mathematics'
                : activeModal.variant === 'library-book'
                  ? 'resources'
                  : 'design-gallery';
            handleNavigate(target);
          }}
        />
      )}

      {activeModal.kind === 'computer' && (
        <ComputerDesktopModal
          lang={lang}
          isDark={isDark}
          projects={dataset.projects}
          resources={dataset.resources}
          onClose={() => setActiveModal({ kind: 'none' })}
          onOpenProject={handleSelectProject}
          onOpenSection={(view) => handleNavigate(view)}
        />
      )}

      {activeModal.kind === 'chalkboard' && (
        <ChalkboardModal
          lang={lang}
          onClose={() => setActiveModal({ kind: 'none' })}
          onOpenMathSection={() => handleNavigate('mathematics')}
        />
      )}

      {activeModal.kind === 'engineering' && (
        <EngineeringToolsModal
          lang={lang}
          onClose={() => setActiveModal({ kind: 'none' })}
          onOpenMathSection={() => handleNavigate('mathematics')}
        />
      )}

      {activeModal.kind === 'gallery' && (
        <GalleryViewerModal
          lang={lang}
          soundMuted={soundMuted}
          onClose={() => setActiveModal({ kind: 'none' })}
          onOpenDesignGallery={() => handleNavigate('design-gallery')}
        />
      )}

      {activeModal.kind === 'drawer' && (
        <DocumentDrawerModal
          lang={lang}
          resources={dataset.resources}
          onClose={() => setActiveModal({ kind: 'none' })}
          onOpenLibrary={() => handleNavigate('resources')}
        />
      )}

      {activeModal.kind === 'lamp' && (
        <LampControlModal
          lang={lang}
          isDark={isDark}
          isLampOn={techLampOn}
          soundMuted={soundMuted}
          onToggleLamp={() => setTechLampOn((prev) => !prev)}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'artwork' && (
        <ArtworkFrameModal
          variant={activeModal.variant}
          lang={lang}
          isDark={isDark}
          soundMuted={soundMuted}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'newspaper' && (
        <NewspaperModal
          isDark={isDark}
          soundMuted={soundMuted}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeModal.kind === 'sketchpad' && (
        <SketchpadModal
          lang={lang}
          onClose={() => setActiveModal({ kind: 'none' })}
        />
      )}

      {activeOverlay && (
        <ObjectOverlay
          object={activeOverlay}
          lang={lang}
          theme={theme}
          onClose={() => setActiveModal({ kind: 'none' })}
          onExploreMore={handleExploreFromOverlay}
          onSelectObject={handleSelectLandmark}
        />
      )}
    </>
  );
}
