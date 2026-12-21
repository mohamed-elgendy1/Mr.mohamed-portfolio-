import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Presentation,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useLiveClock } from './StudioTimepieces';
import { getDigitalClockParts } from '../utils/timeCalendarMath';
import type {
  Language,
  ProjectItem,
  ResourceTemplate,
} from '../types/portfolio';

type FolderId = 'root' | 'documents' | 'presentations' | 'design' | 'projects';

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
  onOpenSection: (view: 'ai-technology' | 'projects' | 'resources' | 'design-gallery' | 'presentations') => void;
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

  const [folder, setFolder] = useState<FolderId>('root');
  const [search, setSearch] = useState('');
  const [maximized, setMaximized] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [addingFile, setAddingFile] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftKind, setDraftKind] = useState<CustomDesktopFile['kind']>('document');
  const [draftUrl, setDraftUrl] = useState('');
  const [draftNote, setDraftNote] = useState('');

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

  const folders: { id: Exclude<FolderId, 'root'>; label: string; count: number }[] = [
    {
      id: 'documents',
      label: lang === 'ar' ? 'المستندات و PDF' : 'Documents',
      count: resources.length + customFiles.filter((f) => f.folder === 'documents').length,
    },
    {
      id: 'presentations',
      label: lang === 'ar' ? 'العروض التقديمية' : 'Presentations',
      count:
        projects.filter((p) => p.category === 'presentations').length +
        customFiles.filter((f) => f.folder === 'presentations').length,
    },
    {
      id: 'design',
      label: lang === 'ar' ? 'التصميم والوسائط' : 'Design',
      count:
        projects.filter((p) => p.category.startsWith('canva')).length +
        customFiles.filter((f) => f.folder === 'design').length,
    },
    {
      id: 'projects',
      label: lang === 'ar' ? 'المشاريع التعليمية' : 'Projects',
      count: projects.length + customFiles.filter((f) => f.folder === 'projects').length,
    },
  ];

  const entries = useMemo(() => {
    type Entry = {
      id: string;
      folder: Exclude<FolderId, 'root'>;
      title: string;
      subtitle: string;
      kind: 'project' | 'resource' | 'custom';
      icon: 'doc' | 'deck' | 'img';
      description: string;
      url: string;
      projectId?: string;
      customId?: string;
      isTemplate?: boolean;
    };

    const list: Entry[] = [];

    for (const r of resources) {
      list.push({
        id: `res-${r.id}`,
        folder: 'documents',
        title: r.title[lang],
        subtitle: `${r.format} · ${r.category[lang]}`,
        kind: 'resource',
        icon: 'doc',
        description: r.description[lang],
        url: r.url,
        isTemplate: !r.url,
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
      });
    }

    for (const f of customFiles) {
      list.push({
        id: `custom-${f.id}`,
        folder: f.folder,
        title: f.name,
        subtitle: lang === 'ar' ? 'ملف مضاف محلياً' : 'Custom editable record',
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
      });
    }

    const q = search.trim().toLowerCase();
    return list.filter((e) => {
      if (folder !== 'root' && e.folder !== folder) return false;
      if (!q) return true;
      return `${e.title} ${e.subtitle} ${e.description}`.toLowerCase().includes(q);
    });
  }, [folder, lang, projects, resources, customFiles, search]);

  const selectedEntry = entries.find((e) => e.id === selectedItemId) ?? entries[0] ?? null;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a11]/82 p-2 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      {/* Miniature OS Desktop Screen Bezel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'حاسوب الاستوديو' : 'Studio Computer Workspace'}
        data-testid="computer-desktop-modal"
        className={`animate-overlay-rise relative flex flex-col overflow-hidden rounded-2xl border-[6px] border-[#2c2f34] bg-[#0f1722] shadow-[0_36px_110px_rgba(0,0,0,0.75)] transition-all duration-200 ${
          maximized
            ? 'h-[94vh] w-[96vw]'
            : 'h-[82vh] max-h-[680px] w-full max-w-[1040px]'
        }`}
      >
        {/* Desktop wallpaper area */}
        <div
          className={`relative flex min-h-0 flex-1 flex-col p-3 sm:p-5 ${
            isDark
              ? 'bg-gradient-to-br from-[#0e1a2d] via-[#132638] to-[#1a2232]'
              : 'bg-gradient-to-br from-[#2d4e47] via-[#3d655c] to-[#688479]'
          }`}
        >
          {/* Desktop icons when minimized */}
          {minimized ? (
            <div className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-4">
              {folders.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFolder(f.id);
                    setMinimized(false);
                  }}
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-xl p-3 text-white transition-colors hover:bg-white/15"
                >
                  <Folder className="h-11 w-11 text-[#f3cb77] drop-shadow" aria-hidden="true" />
                  <span className="text-xs font-medium">{f.label}</span>
                </button>
              ))}
            </div>
          ) : (
            /* Open File Explorer Window */
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/15 bg-[#f7f5f0] text-[#1d1f21] shadow-2xl dark:bg-[#131c27] dark:text-[#eef2f6]">
              {/* OS Window Title Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--color-paper-edge)] bg-[#ebe6db] px-3.5 py-2.5 dark:bg-[#1a2634]">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    disabled={folder === 'root'}
                    onClick={() => setFolder('root')}
                    aria-label={lang === 'ar' ? 'العودة للمجلد الرئيسي' : 'Back to root folder'}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[var(--color-paper-edge)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-amber)] disabled:opacity-40"
                  >
                    <ArrowLeft
                      className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <FolderOpen className="h-4 w-4 shrink-0 text-[#b07d2f]" aria-hidden="true" />
                  <span className="truncate text-xs font-semibold">
                    {folder === 'root'
                      ? lang === 'ar'
                        ? 'ملفات محمد علاء'
                        : 'Mohamed Alaa · Workspace'
                      : folders.find((f) => f.id === folder)?.label}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMinimized(true)}
                    aria-label={lang === 'ar' ? 'تصغير' : 'Minimize'}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaximized((m) => !m)}
                    aria-label={lang === 'ar' ? 'تكبير أو استعادة' : 'Toggle maximize'}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"
                  >
                    {maximized ? (
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={lang === 'ar' ? 'إغلاق الحاسوب' : 'Close computer'}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-[#c84b31] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Search + Add Record Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-3.5 py-2">
                <div className="relative min-w-[180px] flex-1 max-w-sm">
                  <Search
                    className={`pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-ink-muted)] ${
                      isRtl ? 'right-2.5' : 'left-2.5'
                    }`}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={lang === 'ar' ? 'ابحث في الملفات...' : 'Search files...'}
                    className={`w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] py-1.5 text-xs focus:border-[var(--color-amber)] focus:outline-none ${
                      isRtl ? 'pr-8 pl-3' : 'pl-8 pr-3'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setAddingFile((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-forest)] px-3 py-1.5 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'إضافة ملف' : 'Add File Record'}</span>
                </button>
              </div>

              {/* Explorer Body */}
              <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[190px_1fr_280px]">
                {/* Sidebar Folder Tree */}
                <aside className="flex gap-1 overflow-x-auto border-b border-[var(--color-paper-edge)] bg-[var(--color-paper)] p-2 md:flex-col md:border-b-0 md:border-e">
                  <button
                    type="button"
                    onClick={() => setFolder('root')}
                    className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      folder === 'root'
                        ? 'bg-[var(--color-sage-mist)] font-semibold text-[var(--color-forest)]'
                        : 'hover:bg-[var(--color-paper-warm)]'
                    }`}
                  >
                    <span>{lang === 'ar' ? 'الكل' : 'All Files'}</span>
                  </button>
                  {folders.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFolder(f.id)}
                      className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        folder === f.id
                          ? 'bg-[var(--color-sage-mist)] font-semibold text-[var(--color-forest)]'
                          : 'hover:bg-[var(--color-paper-warm)]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 whitespace-nowrap">
                        <Folder className="h-3.5 w-3.5 text-[#b07d2f]" aria-hidden="true" />
                        {f.label}
                      </span>
                      <span className="text-[10px] opacity-60 tabular-nums">{f.count}</span>
                    </button>
                  ))}
                </aside>

                {/* File List */}
                <div className="min-h-0 overflow-y-auto p-3">
                  {addingFile && (
                    <div className="mb-3 rounded-xl border border-[var(--color-amber)]/50 bg-[var(--color-paper-warm)] p-3 space-y-2">
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        placeholder={lang === 'ar' ? 'اسم الملف أو المستند' : 'File or record name'}
                        className="w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <select
                          value={draftKind}
                          onChange={(e) =>
                            setDraftKind(e.target.value as CustomDesktopFile['kind'])
                          }
                          className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-2 py-1.5 text-xs"
                        >
                          <option value="document">{lang === 'ar' ? 'مستند' : 'Document'}</option>
                          <option value="presentation">
                            {lang === 'ar' ? 'عرض' : 'Presentation'}
                          </option>
                          <option value="image">{lang === 'ar' ? 'صورة' : 'Image'}</option>
                          <option value="link">{lang === 'ar' ? 'رابط' : 'Link'}</option>
                        </select>
                        <input
                          type="url"
                          dir="ltr"
                          value={draftUrl}
                          onChange={(e) => setDraftUrl(e.target.value)}
                          placeholder="https://... (optional)"
                          className="min-w-0 flex-1 rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs focus:outline-none"
                        />
                      </div>
                      <input
                        type="text"
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder={lang === 'ar' ? 'وصف مختصر' : 'Short description'}
                        className="w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setAddingFile(false)}
                          className="cursor-pointer rounded-lg px-2.5 py-1 text-xs text-[var(--color-ink-muted)]"
                        >
                          {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          type="button"
                          onClick={handleAddCustomFile}
                          className="cursor-pointer rounded-lg bg-[var(--color-forest)] px-3 py-1 text-xs font-semibold text-[var(--color-paper)]"
                        >
                          {lang === 'ar' ? 'حفظ' : 'Save'}
                        </button>
                      </div>
                    </div>
                  )}

                  {entries.length === 0 ? (
                    <p className="py-10 text-center text-xs text-[var(--color-ink-muted)]">
                      {lang === 'ar'
                        ? 'لا توجد ملفات مطابقة في هذا المجلد.'
                        : 'No matching file records in this folder.'}
                    </p>
                  ) : (
                    <ul className="space-y-1">
                      {entries.map((item) => {
                        const active = selectedEntry?.id === item.id;
                        const Icon =
                          item.icon === 'deck'
                            ? Presentation
                            : item.icon === 'img'
                              ? ImageIcon
                              : FileText;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedItemId(item.id)}
                              className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-start transition-colors ${
                                active
                                  ? 'bg-[var(--color-sage-mist)] text-[var(--color-forest)]'
                                  : 'hover:bg-[var(--color-paper-warm)]'
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0 text-[var(--color-amber)]" aria-hidden="true" />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold">{item.title}</p>
                                <p className="truncate text-[10px] text-[var(--color-ink-muted)]">
                                  {item.subtitle}
                                </p>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Preview Pane */}
                <aside className="hidden min-h-0 flex-col justify-between overflow-y-auto border-s border-[var(--color-paper-edge)] bg-[var(--color-paper)] p-4 md:flex">
                  {selectedEntry ? (
                    <div className="space-y-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-amber)]">
                        {lang === 'ar' ? 'معاينة الملف' : 'File Preview'}
                      </p>
                      <h4 className="font-display text-base font-bold text-[var(--color-forest)]">
                        {selectedEntry.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                        {selectedEntry.description}
                      </p>

                      {selectedEntry.isTemplate && !selectedEntry.url && (
                        <div className="rounded-lg border border-dashed border-[var(--color-paper-edge)] bg-[var(--color-surface)] p-3 text-[11px] leading-relaxed text-[var(--color-ink-muted)]">
                          {lang === 'ar'
                            ? 'لا يوجد ملف حقيقي مرفق بهذا السجل بعد (قالب قابل للتعديل). يمكنك ربط الملف الفعلي لاحقاً.'
                            : 'No uploaded file attached to this record yet (editable placeholder). Attach a real URL or open its section to edit.'}
                        </div>
                      )}

                      <div className="flex flex-col gap-2 pt-2">
                        {selectedEntry.url && (
                          <a
                            href={selectedEntry.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--color-forest)] px-3 py-2 text-xs font-semibold text-[var(--color-paper)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'فتح الرابط' : 'Open File Link'}</span>
                          </a>
                        )}
                        {selectedEntry.projectId && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenProject(selectedEntry.projectId!);
                            }}
                            className="cursor-pointer rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-xs font-semibold text-[var(--color-forest)] hover:border-[var(--color-amber)]"
                          >
                            {lang === 'ar' ? 'فتح تفاصيل المشروع' : 'Open Project Record'}
                          </button>
                        )}
                        {selectedEntry.kind === 'resource' && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenSection('resources');
                            }}
                            className="cursor-pointer rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-3 py-2 text-xs font-semibold text-[var(--color-forest)] hover:border-[var(--color-amber)]"
                          >
                            {lang === 'ar' ? 'فتح المكتبة الرقمية' : 'Open Digital Library'}
                          </button>
                        )}
                        {selectedEntry.customId && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustom(selectedEntry.customId!)}
                            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-red-300/60 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/30"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'حذف السجل' : 'Remove Record'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenSection('ai-technology');
                    }}
                    className="mt-4 cursor-pointer rounded-lg border border-[var(--color-paper-edge)] px-3 py-2 text-[11px] font-medium text-[var(--color-ink-muted)] hover:border-[var(--color-amber)] hover:text-[var(--color-forest)]"
                  >
                    {lang === 'ar' ? 'ملف الذكاء الاصطناعي والتكنولوجيا' : 'Open AI & Tech Profile'}
                  </button>
                </aside>
              </div>
            </div>
          )}
        </div>

        {/* Miniature OS Taskbar with live local clock */}
        <div className="flex h-10 shrink-0 items-center justify-between border-t border-white/10 bg-[#141a24] px-3 text-xs text-[#e6e9ef]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMinimized(false)}
              className="cursor-pointer rounded-md bg-white/12 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/20"
            >
              {lang === 'ar' ? 'مستكشف الملفات' : 'Files Explorer'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md px-2 py-1 text-[11px] text-[#aeb7c6] hover:bg-white/10 hover:text-white"
            >
              {lang === 'ar' ? 'العودة للغرفة' : 'Return to Room'}
            </button>
          </div>
          <div dir="ltr" className="font-mono text-[11px] tabular-nums text-[#f2cb79]">
            {clock.hours12}:{clock.minutes} {clock.period}
          </div>
        </div>
      </div>
    </div>
  );
}
