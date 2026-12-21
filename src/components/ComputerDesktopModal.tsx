import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Columns3,
  ExternalLink,
  FileText,
  Folder,
  HardDrive,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Plus,
  Presentation,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useLiveClock } from './StudioTimepieces';
import { getDigitalClockParts } from '../utils/timeCalendarMath';
import type {
  Language,
  ProjectItem,
  ResourceTemplate,
} from '../types/portfolio';

type FolderId = 'root' | 'documents' | 'presentations' | 'design' | 'projects';
type FinderViewMode = 'icons' | 'list' | 'columns';

export interface CustomDesktopFile {
  id: string;
  folder: Exclude<FolderId, 'root'>;
  name: string;
  kind: 'document' | 'presentation' | 'image' | 'link';
  note: string;
  url: string;
}

const DESKTOP_FILES_KEY = 'eduverse_desktop_files_v1';

interface ComputerDesktopModalProps {
  lang: Language;
  isDark: boolean;
  projects: ProjectItem[];
  resources: ResourceTemplate[];
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenSection: (
    view: 'ai-technology' | 'projects' | 'resources' | 'design-gallery' | 'presentations'
  ) => void;
}

/** Authentic rounded blue macOS Finder folder glyph */
function MacFolderIcon({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const cls =
    size === 'lg' ? 'h-16 w-20' : size === 'sm' ? 'h-4 w-5 shrink-0' : 'h-11 w-14';
  return (
    <svg viewBox="0 0 64 52" className={`${cls} drop-shadow-sm`} aria-hidden="true">
      <defs>
        <linearGradient id="macFolderTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72c1ff" />
          <stop offset="100%" stopColor="#3f99ea" />
        </linearGradient>
        <linearGradient id="macFolderFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ac7ff" />
          <stop offset="55%" stopColor="#48a3f0" />
          <stop offset="100%" stopColor="#2f84d6" />
        </linearGradient>
      </defs>
      <path
        d="M4 11C4 7.686 6.686 5 10 5h14.5c2.2 0 4.2 1.1 5.4 2.9L32 11h22c3.314 0 6 2.686 6 6v4H4V11z"
        fill="url(#macFolderTop)"
      />
      <rect x="3" y="13" width="58" height="35" rx="6" fill="url(#macFolderFront)" />
      <rect x="4" y="15" width="56" height="1.5" rx="0.75" fill="rgba(255,255,255,0.45)" />
    </svg>
  );
}

/** Crisp macOS-style document/deck/image icon tile */
function MacFileGlyph({
  icon,
  size = 'md',
}: {
  icon: 'doc' | 'deck' | 'img';
  size?: 'sm' | 'md' | 'lg';
}) {
  const boxCls =
    size === 'lg'
      ? 'h-20 w-16 rounded-lg'
      : size === 'sm'
        ? 'h-5 w-4 rounded-[3px]'
        : 'h-14 w-11 rounded-md';
  const Icon = icon === 'deck' ? Presentation : icon === 'img' ? ImageIcon : FileText;
  const accent =
    icon === 'deck'
      ? 'text-[#f97316]'
      : icon === 'img'
        ? 'text-[#0ea5e9]'
        : 'text-[#3b82f6]';
  const badge = icon === 'deck' ? 'KEY' : icon === 'img' ? 'IMG' : 'DOC';

  return (
    <div
      className={`relative flex shrink-0 flex-col items-center justify-center border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-[#23272e] ${boxCls}`}
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-2.5 w-2.5 rounded-bl-[3px] bg-black/8 dark:bg-white/12"
      />
      <Icon
        className={`${accent} ${size === 'lg' ? 'h-8 w-8' : size === 'sm' ? 'h-3 w-3' : 'h-6 w-6'}`}
        aria-hidden="true"
      />
      {size !== 'sm' && (
        <span className="mt-1 font-mono text-[8px] font-bold tracking-wider text-black/50 dark:text-white/50">
          {badge}
        </span>
      )}
    </div>
  );
}

export function ComputerDesktopModal({
  lang,
  isDark,
  projects,
  resources,
  onClose,
  onOpenProject,
  onOpenSection,
}: ComputerDesktopModalProps) {
  const isRtl = lang === 'ar';
  const now = useLiveClock(1000);
  const clock = getDigitalClockParts(now);

  const [history, setHistory] = useState<FolderId[]>(['root']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const folder = history[historyIndex] ?? 'root';

  const [viewMode, setViewMode] = useState<FinderViewMode>('icons');
  const [search, setSearch] = useState('');
  const [maximized, setMaximized] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [addingFile, setAddingFile] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftKind, setDraftKind] = useState<CustomDesktopFile['kind']>('document');
  const [draftUrl, setDraftUrl] = useState('');
  const [draftNote, setDraftNote] = useState('');

  const navigateFolder = (next: FolderId) => {
    setActiveTag(null);
    if (next === folder) return;
    const trimmed = history.slice(0, historyIndex + 1);
    trimmed.push(next);
    setHistory(trimmed);
    setHistoryIndex(trimmed.length - 1);
    setSelectedItemId(null);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex((i) => i - 1);
      setSelectedItemId(null);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((i) => i + 1);
      setSelectedItemId(null);
    }
  };

  const [customFiles, setCustomFiles] = useState<CustomDesktopFile[]>(() => {
    try {
      const raw = window.localStorage.getItem(DESKTOP_FILES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as CustomDesktopFile[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(DESKTOP_FILES_KEY, JSON.stringify(customFiles));
    } catch {
      // Ignore storage errors
    }
  }, [customFiles]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const folders: {
    id: Exclude<FolderId, 'root'>;
    label: string;
    tagColor: string;
    count: number;
  }[] = [
    {
      id: 'documents',
      label: lang === 'ar' ? 'المستندات و PDF' : 'Documents',
      tagColor: '#3b82f6',
      count: resources.length + customFiles.filter((f) => f.folder === 'documents').length,
    },
    {
      id: 'presentations',
      label: lang === 'ar' ? 'العروض التقديمية' : 'Presentations',
      tagColor: '#f97316',
      count:
        projects.filter((p) => p.category === 'presentations').length +
        customFiles.filter((f) => f.folder === 'presentations').length,
    },
    {
      id: 'design',
      label: lang === 'ar' ? 'التصميم والوسائط' : 'Design & Media',
      tagColor: '#a855f7',
      count:
        projects.filter((p) => p.category.startsWith('canva')).length +
        customFiles.filter((f) => f.folder === 'design').length,
    },
    {
      id: 'projects',
      label: lang === 'ar' ? 'المشاريع التعليمية' : 'Projects',
      tagColor: '#22c55e',
      count: projects.length + customFiles.filter((f) => f.folder === 'projects').length,
    },
  ];

  const entries = useMemo(() => {
    type Entry = {
      id: string;
      folder: Exclude<FolderId, 'root'>;
      title: string;
      subtitle: string;
      kindLabel: string;
      kind: 'project' | 'resource' | 'custom';
      icon: 'doc' | 'deck' | 'img';
      description: string;
      url: string;
      projectId?: string;
      customId?: string;
      isTemplate?: boolean;
      tag: 'blue' | 'orange' | 'purple' | 'green';
    };

    const list: Entry[] = [];

    for (const r of resources) {
      list.push({
        id: `res-${r.id}`,
        folder: 'documents',
        title: r.title[lang],
        subtitle: `${r.format} · ${r.category[lang]}`,
        kindLabel: r.format || (lang === 'ar' ? 'مستند' : 'Document'),
        kind: 'resource',
        icon: 'doc',
        description: r.description[lang],
        url: r.url,
        isTemplate: !r.url,
        tag: 'blue',
      });
    }

    for (const p of projects) {
      const targetFolder: Exclude<FolderId, 'root'> =
        p.category === 'presentations'
          ? 'presentations'
          : p.category.startsWith('canva')
            ? 'design'
            : 'projects';
      list.push({
        id: `proj-${p.id}`,
        folder: targetFolder,
        title: p.title[lang],
        subtitle: p.tools.join(' · ') || p.category,
        kindLabel:
          targetFolder === 'presentations'
            ? lang === 'ar'
              ? 'عرض تقديمي'
              : 'Presentation'
            : targetFolder === 'design'
              ? lang === 'ar'
                ? 'وسائط وتصميم'
                : 'Design Asset'
              : lang === 'ar'
                ? 'مشروع'
                : 'Project',
        kind: 'project',
        icon:
          targetFolder === 'presentations'
            ? 'deck'
            : targetFolder === 'design'
              ? 'img'
              : 'doc',
        description: p.summary[lang],
        url: p.externalLinks[0]?.url ?? '',
        projectId: p.id,
        isTemplate: p.status === 'template',
        tag:
          targetFolder === 'presentations'
            ? 'orange'
            : targetFolder === 'design'
              ? 'purple'
              : 'green',
      });
    }

    for (const f of customFiles) {
      list.push({
        id: `custom-${f.id}`,
        folder: f.folder,
        title: f.name,
        subtitle: lang === 'ar' ? 'سجل محلي' : 'Local record',
        kindLabel:
          f.kind === 'presentation'
            ? lang === 'ar'
              ? 'عرض'
              : 'Deck'
            : f.kind === 'image'
              ? lang === 'ar'
                ? 'صورة'
                : 'Image'
              : lang === 'ar'
                ? 'مستند'
                : 'Document',
        kind: 'custom',
        icon: f.kind === 'presentation' ? 'deck' : f.kind === 'image' ? 'img' : 'doc',
        description:
          f.note ||
          (lang === 'ar'
            ? 'سجل ملف قابل للتعديل.'
            : 'Editable file record saved in this browser.'),
        url: f.url,
        customId: f.id,
        isTemplate: !f.url,
        tag: f.folder === 'presentations' ? 'orange' : f.folder === 'design' ? 'purple' : f.folder === 'projects' ? 'green' : 'blue',
      });
    }

    const q = search.trim().toLowerCase();
    return list.filter((e) => {
      if (activeTag && e.tag !== activeTag) return false;
      if (!activeTag && folder !== 'root' && e.folder !== folder) return false;
      if (!q) return true;
      return `${e.title} ${e.subtitle} ${e.description}`.toLowerCase().includes(q);
    });
  }, [activeTag, customFiles, folder, lang, projects, resources, search]);

  const selectedEntry = entries.find((e) => e.id === selectedItemId) ?? entries[0] ?? null;
  const activeFolderLabel = activeTag
    ? lang === 'ar'
      ? `وسم: ${activeTag}`
      : `Tag: ${activeTag}`
    : folder === 'root'
      ? lang === 'ar'
        ? 'كل الملفات'
        : 'Recents & All Files'
      : folders.find((f) => f.id === folder)?.label ?? 'Finder';

  const handleAddCustomFile = () => {
    if (!draftName.trim()) return;
    const targetFolder: Exclude<FolderId, 'root'> = folder === 'root' ? 'documents' : folder;
    const next: CustomDesktopFile = {
      id: `file-${Date.now()}`,
      folder: targetFolder,
      name: draftName.trim(),
      kind: draftKind,
      note: draftNote.trim(),
      url: draftUrl.trim(),
    };
    setCustomFiles((prev) => [next, ...prev]);
    setSelectedItemId(`custom-${next.id}`);
    setDraftName('');
    setDraftNote('');
    setDraftUrl('');
    setAddingFile(false);
  };

  const handleDeleteCustom = (id: string) => {
    setCustomFiles((prev) => prev.filter((f) => f.id !== id));
    setSelectedItemId(null);
  };

  const dateShort = now.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const tags = [
    { id: 'blue', color: '#3b82f6', label: lang === 'ar' ? 'مستندات' : 'Documents' },
    { id: 'orange', color: '#f97316', label: lang === 'ar' ? 'عروض' : 'Presentations' },
    { id: 'purple', color: '#a855f7', label: lang === 'ar' ? 'تصميم' : 'Design' },
    { id: 'green', color: '#22c55e', label: lang === 'ar' ? 'مشاريع' : 'Projects' },
  ];

  const surface = isDark ? 'bg-[#1e1f22] text-[#f1f3f5]' : 'bg-[#f6f6f7] text-[#1d1d1f]';
  const sidebarBg = isDark
    ? 'bg-[#25272b]/88 border-white/10'
    : 'bg-[#e9eaee]/86 border-black/8';
  const toolbarBg = isDark
    ? 'bg-[#2c2e33]/92 border-white/10'
    : 'bg-[#f0f0f2]/92 border-black/8';
  const paneBg = isDark ? 'bg-[#1a1b1e]' : 'bg-white';
  const subtleText = isDark ? 'text-[#a1a6b0]' : 'text-[#6e6e73]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06090f]/78 p-1.5 sm:p-4 backdrop-blur-[3px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      {/* macOS Desktop Screen Frame */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'متصفح ملفات ماك — Finder' : 'macOS Finder File Browser'}
        data-testid="computer-desktop-modal"
        className={`animate-overlay-rise relative flex flex-col overflow-hidden rounded-2xl border shadow-[0_38px_120px_rgba(0,0,0,0.75)] transition-all duration-200 ${
          isDark ? 'border-white/15' : 'border-black/25'
        } ${
          maximized
            ? 'h-[95vh] w-[97vw]'
            : 'h-[85vh] max-h-[720px] w-full max-w-[1080px]'
        }`}
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(120% 90% at 18% 12%, #2c4a6e 0%, #1c243d 46%, #131624 100%)'
            : 'radial-gradient(120% 90% at 18% 12%, #9dc7e8 0%, #7da4c4 44%, #4f6f8a 100%)',
        }}
      >
        {/* Top macOS Menu Bar */}
        <header className="flex h-7 shrink-0 items-center justify-between border-b border-white/15 bg-black/28 px-3.5 text-[11px] font-medium text-white/95 backdrop-blur-md">
          <div className="flex items-center gap-3.5">
            <span className="font-semibold tracking-tight"></span>
            <span className="font-bold">Finder</span>
            <span className="hidden text-white/75 sm:inline">{lang === 'ar' ? 'ملف' : 'File'}</span>
            <span className="hidden text-white/75 sm:inline">{lang === 'ar' ? 'تحرير' : 'Edit'}</span>
            <span className="hidden text-white/75 sm:inline">{lang === 'ar' ? 'عرض' : 'View'}</span>
            <span className="hidden text-white/75 sm:inline">{lang === 'ar' ? 'انتقال' : 'Go'}</span>
          </div>
          <div className="flex items-center gap-3 tabular-nums" dir="ltr">
            <span className="hidden text-white/80 sm:inline">{dateShort}</span>
            <span className="font-semibold">
              {clock.hours12}:{clock.minutes} {clock.period}
            </span>
          </div>
        </header>

        {/* Desktop Canvas Area */}
        <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center p-2.5 sm:p-5">
          {minimized ? (
            /* Minimized Desktop Icons View */
            <div className="grid w-full max-w-2xl grid-cols-2 gap-6 p-4 sm:grid-cols-4">
              {folders.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    navigateFolder(f.id);
                    setMinimized(false);
                  }}
                  className="group flex cursor-pointer flex-col items-center gap-2 rounded-xl p-3 text-white transition-transform hover:scale-105 hover:bg-white/15"
                >
                  <MacFolderIcon size="lg" />
                  <span className="rounded bg-black/25 px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
                    {f.label}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            /* Authentic macOS Finder Window */
            <div
              className={`flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[14px] border shadow-[0_24px_70px_rgba(0,0,0,0.42)] backdrop-blur-xl ${
                isDark ? 'border-white/14' : 'border-black/14'
              } ${surface}`}
            >
              {/* Finder Main Body: Sidebar + Content Pane */}
              <div className="flex min-h-0 flex-1 flex-col md:flex-row">
                {/* Frosted macOS Sidebar */}
                <aside
                  className={`flex w-full shrink-0 flex-col border-b p-2.5 md:w-[205px] md:border-b-0 md:border-e ${sidebarBg}`}
                >
                  {/* Traffic Light Window Controls */}
                  <div className="mb-3 flex items-center gap-2 px-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label={lang === 'ar' ? 'إغلاق النافذة' : 'Close Finder'}
                      title={lang === 'ar' ? 'إغلاق' : 'Close'}
                      className="h-3 w-3 cursor-pointer rounded-full bg-[#ff5f57] ring-1 ring-black/15 transition-transform hover:scale-110"
                    />
                    <button
                      type="button"
                      onClick={() => setMinimized(true)}
                      aria-label={lang === 'ar' ? 'تصغير' : 'Minimize'}
                      title={lang === 'ar' ? 'تصغير' : 'Minimize'}
                      className="h-3 w-3 cursor-pointer rounded-full bg-[#febc2e] ring-1 ring-black/15 transition-transform hover:scale-110"
                    />
                    <button
                      type="button"
                      onClick={() => setMaximized((m) => !m)}
                      aria-label={lang === 'ar' ? 'تكبير أو استعادة' : 'Toggle fullscreen'}
                      title={lang === 'ar' ? 'تكبير' : 'Zoom'}
                      className="h-3 w-3 cursor-pointer rounded-full bg-[#28c840] ring-1 ring-black/15 transition-transform hover:scale-110"
                    />
                  </div>

                  <div className="flex gap-1 overflow-x-auto md:flex-1 md:flex-col md:overflow-y-auto">
                    <p className={`hidden px-2 pb-1 text-[10px] font-semibold tracking-wider uppercase md:block ${subtleText}`}>
                      {lang === 'ar' ? 'المفضلة' : 'Favorites'}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateFolder('root')}
                      className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[12px] font-medium transition-colors ${
                        !activeTag && folder === 'root'
                          ? isDark
                            ? 'bg-white/14 text-white'
                            : 'bg-black/10 text-black'
                          : isDark
                            ? 'text-[#d4d8df] hover:bg-white/8'
                            : 'text-[#3a3a3c] hover:bg-black/5'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5 text-[#3b82f6]" aria-hidden="true" />
                      <span className="truncate">{lang === 'ar' ? 'كل الملفات' : 'Recents'}</span>
                    </button>

                    {folders.map((f) => {
                      const active = !activeTag && folder === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => navigateFolder(f.id)}
                          className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[12px] font-medium transition-colors ${
                            active
                              ? isDark
                                ? 'bg-white/14 text-white'
                                : 'bg-black/10 text-black'
                              : isDark
                                ? 'text-[#d4d8df] hover:bg-white/8'
                                : 'text-[#3a3a3c] hover:bg-black/5'
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <MacFolderIcon size="sm" />
                            <span className="truncate">{f.label}</span>
                          </span>
                          <span className={`text-[10px] tabular-nums ${subtleText}`}>
                            {f.count}
                          </span>
                        </button>
                      );
                    })}

                    <div className="mt-3 hidden space-y-0.5 md:block">
                      <p className={`px-2 pb-1 text-[10px] font-semibold tracking-wider uppercase ${subtleText}`}>
                        {lang === 'ar' ? 'المواقع' : 'Locations'}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateFolder('root')}
                        className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[12px] font-medium ${
                          isDark ? 'text-[#d4d8df] hover:bg-white/8' : 'text-[#3a3a3c] hover:bg-black/5'
                        }`}
                      >
                        <HardDrive className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                        <span className="truncate">Macintosh HD</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenSection('ai-technology');
                        }}
                        className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[12px] font-medium ${
                          isDark ? 'text-[#d4d8df] hover:bg-white/8' : 'text-[#3a3a3c] hover:bg-black/5'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" aria-hidden="true" />
                        <span className="truncate">
                          {lang === 'ar' ? 'الذكاء الاصطناعي' : 'AI & Tech'}
                        </span>
                      </button>
                    </div>

                    <div className="mt-3 hidden space-y-0.5 md:block">
                      <p className={`px-2 pb-1 text-[10px] font-semibold tracking-wider uppercase ${subtleText}`}>
                        {lang === 'ar' ? 'الوسوم' : 'Tags'}
                      </p>
                      {tags.map((tg) => (
                        <button
                          key={tg.id}
                          type="button"
                          onClick={() => setActiveTag((cur) => (cur === tg.id ? null : tg.id))}
                          className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-[11.5px] font-medium ${
                            activeTag === tg.id
                              ? isDark
                                ? 'bg-white/14 text-white'
                                : 'bg-black/10 text-black'
                              : isDark
                                ? 'text-[#d4d8df] hover:bg-white/8'
                                : 'text-[#3a3a3c] hover:bg-black/5'
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: tg.color }}
                            aria-hidden="true"
                          />
                          <span>{tg.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </aside>

                {/* Right Pane: Toolbar + File Views + Inspector */}
                <div className="flex min-h-0 flex-1 flex-col">
                  {/* macOS Finder Unified Toolbar */}
                  <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 ${toolbarBg}`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={isRtl ? goForward : goBack}
                          disabled={isRtl ? historyIndex >= history.length - 1 : historyIndex <= 0}
                          aria-label={lang === 'ar' ? 'للخلف' : 'Back'}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-black/8 disabled:opacity-30 dark:hover:bg-white/10"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={isRtl ? goBack : goForward}
                          disabled={isRtl ? historyIndex <= 0 : historyIndex >= history.length - 1}
                          aria-label={lang === 'ar' ? 'للأمام' : 'Forward'}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-black/8 disabled:opacity-30 dark:hover:bg-white/10"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <h2 className="truncate text-[13px] font-semibold tracking-tight">
                        {activeFolderLabel}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Segmented View Switcher: Icons / List / Columns */}
                      <div
                        className={`inline-flex items-center rounded-md border p-0.5 ${
                          isDark ? 'border-white/12 bg-black/25' : 'border-black/10 bg-black/5'
                        }`}
                      >
                        {(
                          [
                            { id: 'icons', icon: LayoutGrid, label: 'Icons' },
                            { id: 'list', icon: List, label: 'List' },
                            { id: 'columns', icon: Columns3, label: 'Columns' },
                          ] as const
                        ).map((mode) => {
                          const Icon = mode.icon;
                          const active = viewMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setViewMode(mode.id)}
                              aria-label={mode.label}
                              title={mode.label}
                              className={`inline-flex h-6 w-7 cursor-pointer items-center justify-center rounded-[4px] transition-colors ${
                                active
                                  ? isDark
                                    ? 'bg-white/20 text-white shadow-sm'
                                    : 'bg-white text-black shadow-sm'
                                  : subtleText
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          );
                        })}
                      </div>

                      {/* Compact Search Input */}
                      <div className="relative">
                        <Search
                          className={`pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${subtleText} ${
                            isRtl ? 'right-2' : 'left-2'
                          }`}
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder={lang === 'ar' ? 'بحث' : 'Search'}
                          className={`w-32 sm:w-44 rounded-md border py-1 text-[11.5px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 ${
                            isDark
                              ? 'border-white/12 bg-black/25 text-white placeholder:text-white/40'
                              : 'border-black/12 bg-white text-black placeholder:text-black/40'
                          } ${isRtl ? 'pr-7 pl-2' : 'pl-7 pr-2'}`}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setAddingFile((v) => !v)}
                        className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md bg-[#0a84ff] px-2.5 text-[11px] font-semibold text-white shadow-sm hover:bg-[#0071e3]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">{lang === 'ar' ? 'جديد' : 'New'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Main File Browser + Quick Look Inspector */}
                  <div className={`grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1fr_260px] ${paneBg}`}>
                    <div className="min-h-0 overflow-y-auto p-3.5">
                      {/* Optional Inline Add File Record Drawer */}
                      {addingFile && (
                        <div
                          className={`mb-3.5 space-y-2 rounded-xl border p-3 ${
                            isDark ? 'border-[#0a84ff]/40 bg-white/5' : 'border-[#0a84ff]/35 bg-[#f0f6ff]'
                          }`}
                        >
                          <input
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            placeholder={lang === 'ar' ? 'اسم الملف أو المستند' : 'File name'}
                            className={`w-full rounded-md border px-2.5 py-1.5 text-xs focus:outline-none ${
                              isDark ? 'border-white/15 bg-black/30 text-white' : 'border-black/15 bg-white'
                            }`}
                          />
                          <div className="flex gap-2">
                            <select
                              value={draftKind}
                              onChange={(e) => setDraftKind(e.target.value as CustomDesktopFile['kind'])}
                              className={`rounded-md border px-2 py-1.5 text-xs ${
                                isDark ? 'border-white/15 bg-black/30 text-white' : 'border-black/15 bg-white'
                              }`}
                            >
                              <option value="document">{lang === 'ar' ? 'مستند' : 'Document'}</option>
                              <option value="presentation">{lang === 'ar' ? 'عرض' : 'Presentation'}</option>
                              <option value="image">{lang === 'ar' ? 'صورة' : 'Image'}</option>
                              <option value="link">{lang === 'ar' ? 'رابط' : 'Link'}</option>
                            </select>
                            <input
                              type="url"
                              dir="ltr"
                              value={draftUrl}
                              onChange={(e) => setDraftUrl(e.target.value)}
                              placeholder="https://... (optional)"
                              className={`min-w-0 flex-1 rounded-md border px-2.5 py-1.5 text-xs focus:outline-none ${
                                isDark ? 'border-white/15 bg-black/30 text-white' : 'border-black/15 bg-white'
                              }`}
                            />
                          </div>
                          <input
                            type="text"
                            value={draftNote}
                            onChange={(e) => setDraftNote(e.target.value)}
                            placeholder={lang === 'ar' ? 'وصف مختصر' : 'Short note'}
                            className={`w-full rounded-md border px-2.5 py-1.5 text-xs focus:outline-none ${
                              isDark ? 'border-white/15 bg-black/30 text-white' : 'border-black/15 bg-white'
                            }`}
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setAddingFile(false)}
                              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs ${subtleText}`}
                            >
                              {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                            </button>
                            <button
                              type="button"
                              onClick={handleAddCustomFile}
                              className="cursor-pointer rounded-md bg-[#0a84ff] px-3 py-1 text-xs font-semibold text-white"
                            >
                              {lang === 'ar' ? 'حفظ' : 'Save'}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Icon Grid View (classic Finder) */}
                      {viewMode === 'icons' && (
                        <div className="space-y-5">
                          {folder === 'root' && !activeTag && !search.trim() && (
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                              {folders.map((f) => (
                                <button
                                  key={f.id}
                                  type="button"
                                  onClick={() => navigateFolder(f.id)}
                                  className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-xl p-2.5 text-center transition-colors hover:bg-[#0a84ff]/10"
                                >
                                  <MacFolderIcon size="md" />
                                  <span className="max-w-full truncate text-[11.5px] font-medium">
                                    {f.label}
                                  </span>
                                  <span className={`text-[10px] tabular-nums ${subtleText}`}>
                                    {f.count} {lang === 'ar' ? 'عنصر' : 'items'}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}

                          {entries.length === 0 ? (
                            <p className={`py-10 text-center text-xs ${subtleText}`}>
                              {lang === 'ar' ? 'لا توجد ملفات مطابقة.' : 'No matching items.'}
                            </p>
                          ) : (
                            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                              {entries.map((item) => {
                                const active = selectedEntry?.id === item.id;
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setSelectedItemId(item.id)}
                                    onDoubleClick={() => {
                                      if (item.projectId) {
                                        onClose();
                                        onOpenProject(item.projectId);
                                      }
                                    }}
                                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl p-2.5 text-center transition-colors ${
                                      active
                                        ? 'bg-[#0a84ff]/16 ring-1 ring-[#0a84ff]/45'
                                        : 'hover:bg-black/5 dark:hover:bg-white/6'
                                    }`}
                                  >
                                    <MacFileGlyph icon={item.icon} size="md" />
                                    <span className="line-clamp-2 text-[11px] leading-tight font-medium">
                                      {item.title}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      {/* List View (classic Finder table) */}
                      {viewMode === 'list' && (
                        <div className="overflow-hidden rounded-lg border border-black/8 dark:border-white/10">
                          <div
                            className={`grid grid-cols-[1fr_110px_88px] gap-2 border-b px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide ${
                              isDark
                                ? 'border-white/10 bg-white/4 text-white/55'
                                : 'border-black/8 bg-black/[0.03] text-black/50'
                            }`}
                          >
                            <span>{lang === 'ar' ? 'الاسم' : 'Name'}</span>
                            <span>{lang === 'ar' ? 'النوع' : 'Kind'}</span>
                            <span>{lang === 'ar' ? 'المجلد' : 'Folder'}</span>
                          </div>
                          {entries.map((item, idx) => {
                            const active = selectedEntry?.id === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedItemId(item.id)}
                                onDoubleClick={() => {
                                  if (item.projectId) {
                                    onClose();
                                    onOpenProject(item.projectId);
                                  }
                                }}
                                className={`grid w-full cursor-pointer grid-cols-[1fr_110px_88px] items-center gap-2 px-3 py-1.5 text-start text-[12px] transition-colors ${
                                  active
                                    ? 'bg-[#0a84ff] text-white'
                                    : idx % 2 === 1
                                      ? isDark
                                        ? 'bg-white/[0.025] hover:bg-white/8'
                                        : 'bg-black/[0.02] hover:bg-black/5'
                                      : 'hover:bg-black/5 dark:hover:bg-white/8'
                                }`}
                              >
                                <span className="flex items-center gap-2 truncate">
                                  <MacFileGlyph icon={item.icon} size="sm" />
                                  <span className="truncate font-medium">{item.title}</span>
                                </span>
                                <span className={`truncate text-[11px] ${active ? 'text-white/85' : subtleText}`}>
                                  {item.kindLabel}
                                </span>
                                <span className={`truncate text-[11px] ${active ? 'text-white/85' : subtleText}`}>
                                  {item.folder}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Column View (classic macOS Miller Columns) */}
                      {viewMode === 'columns' && (
                        <div className="grid min-h-[280px] grid-cols-1 divide-y rounded-lg border border-black/8 sm:grid-cols-[165px_1fr] sm:divide-x sm:divide-y-0 dark:border-white/10 dark:divide-white/10">
                          <div className="space-y-0.5 p-1.5">
                            {folders.map((f) => {
                              const active = folder === f.id && !activeTag;
                              return (
                                <button
                                  key={f.id}
                                  type="button"
                                  onClick={() => navigateFolder(f.id)}
                                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[11.5px] font-medium ${
                                    active ? 'bg-[#0a84ff] text-white' : 'hover:bg-black/5 dark:hover:bg-white/8'
                                  }`}
                                >
                                  <span className="flex items-center gap-1.5 truncate">
                                    <MacFolderIcon size="sm" />
                                    <span className="truncate">{f.label}</span>
                                  </span>
                                  <ChevronRight className={`h-3 w-3 shrink-0 opacity-60 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                                </button>
                              );
                            })}
                          </div>
                          <div className="space-y-0.5 p-1.5">
                            {entries.map((item) => {
                              const active = selectedEntry?.id === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setSelectedItemId(item.id)}
                                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-start text-[11.5px] ${
                                    active ? 'bg-[#0a84ff] text-white' : 'hover:bg-black/5 dark:hover:bg-white/8'
                                  }`}
                                >
                                  <span className="flex items-center gap-2 truncate">
                                    <MacFileGlyph icon={item.icon} size="sm" />
                                    <span className="truncate font-medium">{item.title}</span>
                                  </span>
                                  <ChevronRight className={`h-3 w-3 shrink-0 opacity-50 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Quick Look Preview Inspector */}
                    <aside
                      className={`hidden min-h-0 flex-col justify-between overflow-y-auto border-s p-4 lg:flex ${
                        isDark ? 'border-white/10 bg-[#202226]' : 'border-black/8 bg-[#fafafa]'
                      }`}
                    >
                      {selectedEntry ? (
                        <div className="space-y-3.5">
                          <div className="flex flex-col items-center py-2">
                            <MacFileGlyph icon={selectedEntry.icon} size="lg" />
                          </div>
                          <div className="text-center">
                            <h3 className="text-[13px] font-semibold leading-snug">
                              {selectedEntry.title}
                            </h3>
                            <p className={`mt-0.5 text-[11px] ${subtleText}`}>
                              {selectedEntry.kindLabel} · {selectedEntry.folder}
                            </p>
                          </div>
                          <div className="border-t border-black/8 pt-3 text-[11.5px] leading-relaxed dark:border-white/10">
                            <p className={subtleText}>{selectedEntry.description}</p>
                          </div>
                          <div className="flex flex-col gap-2 pt-1">
                            {selectedEntry.url && (
                              <a
                                href={selectedEntry.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0a84ff] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0071e3]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === 'ar' ? 'فتح الرابط' : 'Open Link'}</span>
                              </a>
                            )}
                            {selectedEntry.projectId && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenProject(selectedEntry.projectId!);
                                }}
                                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                                  isDark
                                    ? 'border-white/15 bg-white/6 hover:bg-white/12'
                                    : 'border-black/12 bg-white hover:bg-black/5'
                                }`}
                              >
                                {lang === 'ar' ? 'فتح المشروع' : 'Open Project'}
                              </button>
                            )}
                            {selectedEntry.kind === 'resource' && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenSection('resources');
                                }}
                                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                                  isDark
                                    ? 'border-white/15 bg-white/6 hover:bg-white/12'
                                    : 'border-black/12 bg-white hover:bg-black/5'
                                }`}
                              >
                                {lang === 'ar' ? 'فتح المكتبة الرقمية' : 'Open Library'}
                              </button>
                            )}
                            {selectedEntry.customId && (
                              <button
                                type="button"
                                onClick={() => handleDeleteCustom(selectedEntry.customId!)}
                                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-red-500/35 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-500/10"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === 'ar' ? 'نقل للسلة' : 'Delete'}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ) : null}
                    </aside>
                  </div>

                  {/* macOS Finder Bottom Path & Status Bar */}
                  <div
                    className={`flex h-7 shrink-0 items-center justify-between gap-3 border-t px-3 text-[10.5px] ${toolbarBg} ${subtleText}`}
                  >
                    <div className="flex items-center gap-1 truncate" dir="ltr">
                      <span>Macintosh HD</span>
                      <span>▸</span>
                      <span>Mohamed Alaa</span>
                      {folder !== 'root' && (
                        <>
                          <span>▸</span>
                          <span className={isDark ? 'text-white/90' : 'text-black/85'}>
                            {folders.find((f) => f.id === folder)?.label}
                          </span>
                        </>
                      )}
                    </div>
                    <span className="shrink-0 tabular-nums">
                      {entries.length} {lang === 'ar' ? 'عنصر' : 'items'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Translucent macOS Dock */}
        <footer className="flex shrink-0 items-center justify-center pb-2.5 pt-1">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/18 px-3 py-1.5 shadow-xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => {
                setMinimized(false);
                navigateFolder('root');
              }}
              title="Finder"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[#6ec1ff] to-[#1e78e8] text-white shadow-md transition-transform hover:-translate-y-1 hover:scale-105"
            >
              <Folder className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMinimized(false);
                navigateFolder('documents');
              }}
              title={lang === 'ar' ? 'المستندات' : 'Documents'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[#ffffff] to-[#d8dce3] text-[#2563eb] shadow-md transition-transform hover:-translate-y-1 hover:scale-105"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMinimized(false);
                navigateFolder('presentations');
              }}
              title={lang === 'ar' ? 'العروض' : 'Presentations'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[#ffb454] to-[#f97316] text-white shadow-md transition-transform hover:-translate-y-1 hover:scale-105"
            >
              <Presentation className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMinimized(false);
                navigateFolder('design');
              }}
              title={lang === 'ar' ? 'التصميم' : 'Design'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[#c084fc] to-[#7e22ce] text-white shadow-md transition-transform hover:-translate-y-1 hover:scale-105"
            >
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="mx-0.5 h-7 w-px bg-white/30" aria-hidden="true" />
            <button
              type="button"
              onClick={onClose}
              title={lang === 'ar' ? 'العودة للغرفة' : 'Return to Room'}
              className="flex h-10 cursor-pointer items-center justify-center rounded-xl bg-black/35 px-3 text-[11px] font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-black/50"
            >
              {lang === 'ar' ? 'العودة للغرفة' : 'Exit'}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
