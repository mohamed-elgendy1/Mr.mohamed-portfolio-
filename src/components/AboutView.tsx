import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pencil, RotateCcw } from 'lucide-react';
import { CHARACTER_ARTWORK_PATH } from '../data/seedData';
import { translations } from '../data/translations';
import { pickText } from '../utils/portfolioLogic';
import type { Language, PortfolioProfile } from '../types/portfolio';

interface AboutViewProps {
  lang: Language;
  profile: PortfolioProfile;
  onUpdateProfile: (nextProfile: PortfolioProfile) => void;
  onResetAll: () => void;
  onBackToWorld?: () => void;
}

export function AboutView({
  lang,
  profile,
  onUpdateProfile,
  onResetAll,
  onBackToWorld,
}: AboutViewProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!onBackToWorld || isEditing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBackToWorld();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBackToWorld, isEditing]);
  const [name, setName] = useState(profile.ownerName[lang]);
  const [role, setRole] = useState(profile.roleLine[lang]);
  const [bio, setBio] = useState(profile.biography[lang]);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const openEditor = () => {
    setName(profile.ownerName[lang]);
    setRole(profile.roleLine[lang]);
    setBio(profile.biography[lang]);
    setSavedNotice(false);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      ownerName: {
        ...profile.ownerName,
        [lang]: name.trim() || profile.ownerName[lang],
      },
      roleLine: {
        ...profile.roleLine,
        [lang]: role.trim() || profile.roleLine[lang],
      },
      biography: {
        ...profile.biography,
        [lang]: bio.trim() || profile.biography[lang],
      },
    });
    setIsEditing(false);
    setSavedNotice(true);
  };

  const pillars = [
    { title: t.about.pillarMathTitle, body: t.about.pillarMathBody },
    { title: t.about.pillarStemTitle, body: t.about.pillarStemBody },
    { title: t.about.pillarEdtechTitle, body: t.about.pillarEdtechBody },
    { title: t.about.pillarDesignTitle, body: t.about.pillarDesignBody },
  ];

  return (
    <main className="mx-auto w-full max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
      {onBackToWorld && (
        <div className="mb-6">
          <button
            type="button"
            onClick={onBackToWorld}
            data-testid="about-back-to-studio"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-forest)] shadow-sm transition-colors hover:border-[var(--color-amber)] hover:bg-[var(--color-paper-warm)]"
          >
            {isRtl ? (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{lang === 'ar' ? 'العودة إلى الاستوديو' : 'Back to Studio'}</span>
          </button>
        </div>
      )}

      <div className="grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Faithful atelier portrait framed on the cutting-mat board */}
        <figure className="cutting-mat-board flex flex-col overflow-hidden rounded-2xl border border-[var(--color-paper-edge)] p-3 shadow-[0_24px_56px_-24px_rgba(14,26,22,0.25)]">
          <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-lg bg-[#121920] shadow-[0_8px_24px_rgba(0,0,0,0.24)]">
            <img
              src={CHARACTER_ARTWORK_PATH}
              alt="Mohamed Alaa — refined editorial atelier portrait overlooking travertine archways and garden library"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-2 rounded-md bg-[var(--color-surface)] px-4 py-2.5 text-xs text-[var(--color-ink-muted)]">
            <span>{t.about.portraitCaption}</span>
            <span className="font-sketch text-base leading-none text-[var(--color-forest)] highlighter-swipe">
              {lang === 'ar' ? 'محمد علاء' : 'Mohamed Alaa'}
            </span>
          </figcaption>
        </figure>

        {/* Editable biography column */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--color-paper-edge)] bg-[var(--color-surface)] p-6 sm:p-10">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-forest)] sm:text-4xl">
                  {t.about.title}
                </h1>
                <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                  {t.about.subtitle}
                </p>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={openEditor}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-3.5 py-2 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)]/40 hover:bg-[var(--color-surface)]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.about.editBiography}</span>
                </button>
              )}
            </div>

            {savedNotice && (
              <p
                role="status"
                className="mt-4 rounded-lg border border-[var(--color-sage-soft)] bg-[var(--color-sage-mist)] px-3.5 py-2 text-xs font-medium text-[var(--color-forest)]"
              >
                {t.about.savedNotice}
              </p>
            )}

            {isEditing ? (
              <form onSubmit={handleSave} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="about-name"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.about.nameLabel}
                  </label>
                  <input
                    id="about-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="about-role"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.about.roleLabel}
                  </label>
                  <input
                    id="about-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="about-bio"
                    className="block text-xs font-semibold text-[var(--color-forest)]"
                  >
                    {t.about.bioLabel}
                  </label>
                  <textarea
                    id="about-bio"
                    rows={5}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper)] px-3 py-2 text-sm leading-relaxed text-[var(--color-ink)]"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg border border-[var(--color-paper-edge)] px-4 py-2 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  >
                    {t.about.cancel}
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--color-forest)] px-5 py-2 text-xs font-semibold text-[var(--color-paper)] hover:bg-[var(--color-forest-deep)]"
                  >
                    {t.about.saveBiography}
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-6 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                    {pickText(profile.ownerName, lang)}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[var(--color-amber)]">
                    {pickText(profile.roleLine, lang)}
                  </p>
                </div>

                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
                  {pickText(profile.biography, lang)}
                </p>

                <div className="border-t border-[var(--color-paper-edge)] pt-4">
                  <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                    {pickText(profile.stemFocus, lang)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-paper-edge)] pt-5">
            <p className="text-xs text-[var(--color-ink-muted)]">
              {t.sections.storageNote}
            </p>
            <button
              type="button"
              onClick={() => {
                if (confirmReset) {
                  onResetAll();
                  setConfirmReset(false);
                } else {
                  setConfirmReset(true);
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[#8b2c2c]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {confirmReset ? t.about.resetConfirm : t.about.resetData}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Core Interests & Focus Pillars */}
      <section className="mt-12 border-t border-[var(--color-paper-edge)] pt-10">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-forest)]">
          {t.about.pillarsTitle}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {(lang === 'ar'
            ? [
                'تعليم الرياضيات',
                'تعليم STEM',
                'التعلم الإبداعي',
                'تكنولوجيا التعليم',
                'الذكاء الاصطناعي والتقنية',
              ]
            : [
                'Mathematics Education',
                'STEM Education',
                'Creative Learning',
                'Educational Technology',
                'AI & Technology',
              ]
          ).map((interest) => (
            <span
              key={interest}
              className="rounded-lg border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)] px-3 py-1.5 text-xs font-medium text-[var(--color-forest)]"
            >
              {interest}
            </span>
          ))}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-[var(--color-paper-edge)] bg-[var(--color-paper-warm)]/65 p-5"
            >
              <p className="font-display text-sm font-semibold text-[var(--color-amber)] tabular-nums ltr-inline">
                0{idx + 1}.
              </p>
              <h3 className="font-display mt-2 text-lg font-semibold text-[var(--color-forest)]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
