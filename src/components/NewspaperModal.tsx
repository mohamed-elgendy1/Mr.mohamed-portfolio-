import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { playPaperRustleSound } from '../utils/studioAudio';

interface NewspaperModalProps {
  isDark: boolean;
  soundMuted?: boolean;
  onClose: () => void;
}

type BroadsheetPage = 1 | 2 | 3 | 4 | 5;

interface BroadsheetArticle {
  id: string;
  page: BroadsheetPage;
  kicker: string;
  headline: string;
  deck: string;
  byline: string;
  dateline: string;
  readTime: string;
  caption: string;
  pullQuote: string;
  paragraphs: string[];
  plateKind: 'world' | 'economy' | 'business' | 'tech' | 'math';
}

const ARTICLES: Record<string, BroadsheetArticle> = {
  'world-stem-labs': {
    id: 'world-stem-labs',
    page: 2,
    kicker: 'WORLD & GLOBAL EDUCATION',
    headline: 'Public Schools Expand Visual Mathematics Studios to Spark Everyday Discovery',
    deck: 'Educators across Europe, Asia, and the Middle East pair hands-on modeling labs with clear geometric storytelling to deepen conceptual mastery.',
    byline: 'By Nadia Mansour, Education Desk',
    dateline: 'CAIRO',
    readTime: '4 min read',
    caption: 'Fig. 1 — Architectural classroom study pairing open drafting boards with daylight geometry stations.',
    pullQuote: '“When students can sketch, bend, and test an equation on the table, mathematics stops feeling like memorization.”',
    plateKind: 'world',
    paragraphs: [
      'A growing wave of secondary schools is redesigning traditional lecture rooms into tactile mathematics and science studios where visual intuition comes before symbolic drill. Early district evaluations show stronger retention in algebra, spatial geometry, and multi-step modeling when learners alternate between paper proofs and interactive simulations.',
      'Teachers leading the shift emphasize that clear visual structure lowers anxiety for newcomers while still challenging advanced learners to construct original justifications. Rather than rushing through isolated formulas, cohorts spend dedicated sessions translating real architectural arches, sound waves, and orbital paths into clean algebraic models.',
      'Publishers and open-source curriculum teams have responded with bilingual resource banks, printable folding diagrams, and low-bandwidth classroom applets designed to run smoothly on modest school tablets. Administrators note that sharing annotated teacher guides cuts preparation hours significantly across busy departments.',
      'Educational researchers caution that physical tools still require thoughtful facilitation: the strongest gains appear when instructors pause to ask why a curve bends rather than simply confirming a final numeric answer.',
    ],
  },
  'economy-global-outlook': {
    id: 'economy-global-outlook',
    page: 5,
    kicker: 'ECONOMY NEWS & MARKETS',
    headline: 'Steady Real Rates Restore Long-Horizon Planning in Research & Infrastructure',
    deck: 'Sovereign bond yields hold within a narrow autumn band as manufacturing indices and trade freight routes normalize steadily.',
    byline: 'By Claire Aldridge, Economics Correspondent',
    dateline: 'LONDON',
    readTime: '4 min read',
    caption: 'Fig. 2 — Quarterly sovereign yield curves and industrial output momentum across major economies.',
    pullQuote: '“Predictability in financing costs is quietly encouraging multi-year investment in clean energy grids and university labs.”',
    plateKind: 'economy',
    paragraphs: [
      'Government bond markets opened the week in measured trading after central banks reaffirmed a patient, data-dependent posture on benchmark rates. Ten-year sovereign yields held inside a tight corridor, reinforcing market expectations that disinflationary progress remains durable.',
      'Logistics benchmarks eased slightly on major maritime routes as port turnaround times returned toward long-run averages, softening input cost pressure for hardware makers and laboratory equipment suppliers. Industrial automation firms and regional utilities led modest equity gains.',
      'Chief financial officers surveyed across mid-sized technology and engineering enterprises reported healthier balance-sheet visibility, enabling deferred capital projects in testing facilities, fiber infrastructure, and vocational training academies to move back onto quarterly schedules.',
      'Energy desks noted balanced seasonal inventories alongside rising grid-scale storage additions, reducing abrupt price swings heading into the winter quarter.',
    ],
  },
  'business-gold-edtech': {
    id: 'business-gold-edtech',
    page: 3,
    kicker: 'WORLD BUSINESS & COMMODITIES',
    headline: 'Reserve Demand Anchors Gold While Digital Learning Platforms Show Profitable Growth',
    deck: 'Central bank accumulation underpins bullion pricing as independent educational software studios prioritize focused, distraction-free tools.',
    byline: 'By David Haddad, Business Editor',
    dateline: 'ZURICH',
    readTime: '3 min read',
    caption: 'Fig. 3 — Rolling twelve-month reserve accumulation paired with quarterly index volatility.',
    pullQuote: '“Quiet, durable software built around real classroom workflows is outperforming ad-driven platforms.”',
    plateKind: 'business',
    paragraphs: [
      'Spot gold consolidated near elevated ground this week as steady sovereign reserve purchases offset mild institutional profit-taking. Refineries in Zurich and Singapore recorded brisk demand for allocated vault holdings while jewelry fabricators shifted toward refined lightweight designs.',
      'Across the global business landscape, educational technology companies entered a more disciplined phase of growth. Rather than chasing viral sign-up spikes, leading studios focused on teacher-friendly authoring tools, clean accessibility, and reliable offline classroom support.',
      'Annual institutional renewal rates climbed sharpest among tools combining interactive whiteboard sketching, visual lesson decks, and structured PDF study packs without cluttered subscription tiers.',
      'Analysts expect both tangible safe-haven assets and profitable utility-first software providers to attract resilient capital through the next reporting cycle.',
    ],
  },
  'tech-optical-compute': {
    id: 'tech-optical-compute',
    page: 4,
    kicker: 'TECHNOLOGY NEWS',
    headline: 'Optical Interconnects Bring Cooler, Faster Compute to Mainstream Research Racks',
    deck: 'Silicon-photonics waveguides replace short-reach copper trunks, sharply cutting energy lost to moving data between processors.',
    byline: 'By Martin Lindholm, Technology Correspondent',
    dateline: 'GENEVA',
    readTime: '4 min read',
    caption: 'Fig. 4 — Cross-section schematic of a silicon waveguide routing modulated light pulses between tiles.',
    pullQuote: '“Moving photons instead of electrons across server backplanes breaks a thermal bottleneck copper can no longer outrun.”',
    plateKind: 'tech',
    paragraphs: [
      'Engineers building next-generation scientific clusters are moving silicon-photonics interconnects from optical test benches into standardized rack blades. By carrying modulated infrared light pulses through etched microscopic channels, researchers reached sustained terabit throughput with far less waste heat.',
      'Inside modern simulation centers, moving data between memory pools now consumes more electricity than performing raw arithmetic. Optical signaling eases resistive losses over meter-scale distances, enabling denser climate, molecular, and astronomical computing nodes.',
      'Because these transceivers leverage adapted CMOS lithography, packaging teams anticipate steady manufacturing yields and lower integration costs over the coming three years.',
      'Copper lanes will remain practical inside tiny individual chips, yet co-packaged optics marks a lasting shift across high-performance computing architecture.',
    ],
  },
  'math-sphere-culture': {
    id: 'math-sphere-culture',
    page: 5,
    kicker: 'CULTURE & MATHEMATICS',
    headline: 'Tighter Sphere-Packing Bounds Renew Appreciation for Geometric Elegance',
    deck: 'Harmonic analysis meets lattice symmetry in a new preprint simplifying one of pure mathematics’ most celebrated spatial questions.',
    byline: 'By Dr. Hannah Okafor, Science Desk',
    dateline: 'CAMBRIDGE',
    readTime: '5 min read',
    caption: 'Fig. 5 — Planar projection of dense lattice packing spheres with radial symmetry contours.',
    pullQuote: '“What begins as a playful question about stacking oranges becomes the foundation of error-free space communication.”',
    plateKind: 'math',
    paragraphs: [
      'A collaborative team of geometers has shared a preprint narrowing long-standing upper bounds on how densely identical spheres can fill higher-dimensional spaces. Rather than brute-force search, their proof pairs modular symmetry with crisp auxiliary functions.',
      'Pure mathematicians praised the work for its conceptual clarity—echoing classical geometric reasoning while opening fresh pathways in discrete geometry and spectral graph theory.',
      'Beyond theory, sphere-packing inequalities directly guide modern error-correcting codes inside satellite telemetry, optical storage, and resilient wireless links, turning abstract symmetry into reliable everyday engineering.',
      'Weekly university seminars in Cambridge, Paris, and Cairo have already begun testing the new framework on related optimization puzzles.',
    ],
  },
};

const MARKET_BOARD = [
  { label: 'Spot Gold (oz)', value: '2,742.60', change: '+0.84%' },
  { label: 'Brent Crude', value: '74.18', change: '-0.31%' },
  { label: 'EUR / USD', value: '1.0842', change: '+0.12%' },
  { label: 'US 10Y Yield', value: '4.11%', change: '-0.03%' },
];

const TOP_INVENTIONS = [
  '01. Silicon-photonics optical racks for low-heat research.',
  '02. Tactile bilingual math notebooks with interactive graphs.',
  '03. Solid-state sodium cells for long-life campus storage.',
  '04. Low-latency stylus ink engines on classroom tablets.',
  '05. Open satellite datasets for student climate labs.',
  '06. Solar desalination membranes for arid coastal towns.',
  '07. Acoustic geometry tools mapping concert-hall echoes.',
  '08. Modular robotics kits built around recycled aluminum.',
  '09. Printable origami solar arrays for nanosatellites.',
  '10. Offline-first classroom archives for rural schools.',
];

function formatDateBadge(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const weekday = d.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  return `${dd}/${mm}/${yyyy} ${weekday}`;
}

function formatMonthName(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'long' });
}

function BroadsheetPlate({
  kind,
  className = 'h-32',
}: {
  kind: BroadsheetArticle['plateKind'];
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-[#2b2d30]/35 bg-[#e3e1da] ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, rgba(25,25,25,0.03) 0px, rgba(25,25,25,0.03) 1px, transparent 1px, transparent 3px)',
      }}
    >
      {kind === 'world' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#d9d8d2" />
          <g stroke="#2b2d30" strokeOpacity="0.28" fill="none">
            <circle cx="180" cy="78" r="56" strokeWidth="1.8" />
            <ellipse cx="180" cy="78" rx="28" ry="56" strokeWidth="1.2" />
            <ellipse cx="180" cy="78" rx="56" ry="20" strokeWidth="1.2" />
            <line x1="124" y1="78" x2="236" y2="78" strokeWidth="1.2" />
            <line x1="180" y1="22" x2="180" y2="134" strokeWidth="1.2" />
          </g>
          <path d="M22 126 Q90 88 180 112 T338 96 L338 150 L22 150 Z" fill="#2b2d30" fillOpacity="0.16" />
          <circle cx="145" cy="64" r="4" fill="#b6302a" />
          <circle cx="212" cy="86" r="4" fill="#b6302a" />
          <line x1="145" y1="64" x2="212" y2="86" stroke="#b6302a" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      )}
      {kind === 'economy' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#dedbd1" />
          {[32, 62, 92, 122].map((y) => (
            <line key={y} x1="24" y1={y} x2="336" y2={y} stroke="#2b2d30" strokeOpacity="0.18" strokeDasharray="3 4" />
          ))}
          {[42, 66, 90, 114, 138, 162, 186, 210, 234, 258, 282, 306].map((x, idx) => {
            const h = 18 + ((idx * 19) % 42);
            return <rect key={x} x={x} y={122 - h} width="12" height={h} fill="#c89f2e" fillOpacity="0.45" />;
          })}
          <polyline
            fill="none"
            stroke="#2b2d30"
            strokeWidth="2.4"
            points="32,108 68,94 102,99 138,76 174,80 210,56 246,62 282,42 326,30"
          />
          <circle cx="326" cy="30" r="4" fill="#b6302a" />
        </svg>
      )}
      {kind === 'business' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#dcdad4" />
          <g fill="#2b2d30" fillOpacity="0.72">
            <rect x="44" y="54" width="38" height="80" />
            <rect x="92" y="34" width="44" height="100" fillOpacity="0.88" />
            <rect x="148" y="68" width="34" height="66" fillOpacity="0.58" />
            <rect x="192" y="24" width="48" height="110" fillOpacity="0.92" />
            <rect x="252" y="48" width="42" height="86" fillOpacity="0.68" />
            <rect x="304" y="74" width="28" height="60" fillOpacity="0.5" />
          </g>
          <rect x="20" y="132" width="320" height="3" fill="#b6302a" />
        </svg>
      )}
      {kind === 'tech' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#2e3136" />
          <g stroke="#d4d4d8" strokeOpacity="0.45" strokeWidth="1.3" fill="none">
            <rect x="128" y="42" width="104" height="66" rx="4" fill="#1e2024" stroke="#c89f2e" strokeOpacity="0.8" />
            <polyline points="20,56 96,56 128,62" />
            <polyline points="20,76 128,76" />
            <polyline points="20,96 96,96 128,90" />
            <polyline points="232,62 268,62 340,54" />
            <polyline points="232,76 340,76" />
            <polyline points="232,90 268,90 340,98" />
          </g>
          <circle cx="152" cy="75" r="7" fill="#b6302a" />
          <circle cx="180" cy="75" r="7" fill="#c89f2e" />
          <circle cx="208" cy="75" r="7" fill="#f8f7f3" />
        </svg>
      )}
      {kind === 'math' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#e2dfd7" />
          <g stroke="#2b2d30" strokeOpacity="0.65" fill="#f8f7f3" fillOpacity="0.6" strokeWidth="1.4">
            <circle cx="120" cy="75" r="32" />
            <circle cx="168" cy="75" r="32" />
            <circle cx="216" cy="75" r="32" />
            <circle cx="144" cy="40" r="26" fill="none" strokeDasharray="3 3" />
            <circle cx="192" cy="110" r="26" fill="none" strokeDasharray="3 3" />
          </g>
          <line x1="24" y1="75" x2="336" y2="75" stroke="#b6302a" strokeOpacity="0.7" strokeDasharray="4 4" />
          <circle cx="168" cy="75" r="3.5" fill="#b6302a" />
        </svg>
      )}
    </div>
  );
}

function BarcodeStrip() {
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2];
  return (
    <div className="flex items-end gap-[2px] h-7" aria-hidden="true">
      {widths.map((w, idx) => (
        <span
          key={idx}
          className="inline-block h-full bg-[#2b2d30]"
          style={{ width: `${w}px`, opacity: idx % 3 === 0 ? 0.92 : 0.72 }}
        />
      ))}
    </div>
  );
}

export function NewspaperModal({ soundMuted = false, onClose }: NewspaperModalProps) {
  const [activePage, setActivePage] = useState<BroadsheetPage>(1);
  const [readingArticleId, setReadingArticleId] = useState<string | null>(null);
  const today = new Date();
  const readingArticle = readingArticleId ? ARTICLES[readingArticleId] ?? null : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (readingArticleId) {
          setReadingArticleId(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, readingArticleId]);

  const turnToPage = (page: BroadsheetPage) => {
    setReadingArticleId(null);
    setActivePage(page);
    playPaperRustleSound(soundMuted);
  };

  const openArticle = (id: string) => {
    setReadingArticleId(id);
    playPaperRustleSound(soundMuted);
  };

  const navItems: Array<{ label: string; page: BroadsheetPage }> = [
    { label: 'ECONOMY', page: 5 },
    { label: 'BUSINESS', page: 3 },
    { label: 'TECHNOLOGY', page: 4 },
    { label: 'CULTURE', page: 2 },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/84 p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Broadsheet Newspaper"
        data-testid="newspaper-modal"
        dir="ltr"
        className="animate-overlay-rise relative flex max-h-[94dvh] w-full max-w-[920px] flex-col overflow-hidden rounded-lg border border-[#2b2d30]/40 bg-[#f8f7f3] text-[#171717] shadow-2xl"
      >
        {/* Subtle floating close control */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close newspaper"
          data-testid="newspaper-close-button"
          className="absolute right-2.5 top-2.5 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#2b2d30]/25 bg-[#f8f7f3]/95 text-[#171717] transition-colors hover:bg-[#b6302a] hover:text-white hover:border-[#b6302a]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Scrollable authentic broadsheet print sheet */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-7 sm:py-6">
          {/* ==================== FULL ARTICLE READER ==================== */}
          {readingArticle ? (
            <article className="mx-auto max-w-2xl">
              <div className="mb-4 flex items-center justify-between border-b-2 border-[#2b2d30] pb-2 pr-10">
                <button
                  type="button"
                  onClick={() => setReadingArticleId(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-[#b6302a] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>BACK TO PAGE {readingArticle.page}</span>
                </button>
                <span className="text-[11px] font-semibold tracking-widest text-[#2b2d30]/70">
                  {readingArticle.kicker}
                </span>
              </div>

              <h1 className="font-serif text-2xl font-bold leading-tight text-[#171717] sm:text-4xl [text-wrap:balance]">
                {readingArticle.headline}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2b2d30]/80 sm:text-base">
                {readingArticle.deck}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-y border-[#2b2d30]/20 py-2 text-[11px] font-medium text-[#2b2d30]/75 tabular-nums">
                <span>{readingArticle.byline}</span>
                <span aria-hidden="true">·</span>
                <span>{readingArticle.dateline}</span>
                <span aria-hidden="true">·</span>
                <span>{readingArticle.readTime}</span>
              </div>

              <div className="mt-4">
                <BroadsheetPlate kind={readingArticle.plateKind} className="h-44 sm:h-52" />
                <p className="mt-1.5 font-serif text-[11px] italic text-[#2b2d30]/65">
                  {readingArticle.caption}
                </p>
              </div>

              <blockquote className="my-5 border-y border-[#b6302a]/35 py-3 text-center font-serif text-base italic text-[#b6302a] sm:text-lg">
                {readingArticle.pullQuote}
              </blockquote>

              <div className="space-y-3.5 font-serif text-[14.5px] leading-[1.75] text-[#1f1f1f] sm:columns-2 sm:gap-6">
                {readingArticle.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'break-inside-avoid-column first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-4xl first-letter:font-bold first-letter:leading-none first-letter:text-[#b6302a]'
                        : 'break-inside-avoid-column'
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ) : activePage === 1 ? (
            /* ==================== PAGE 1 — REFERENCE FRONT PAGE ==================== */
            <div>
              {/* Masthead matching reference template */}
              <div className="flex items-center gap-3 pr-8">
                <span className="h-[2px] flex-1 bg-[#2b2d30]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-wider text-[#2b2d30]/80">
                  {formatMonthName(today)}
                </span>
              </div>

              <div className="mt-1.5 flex items-stretch gap-3 sm:gap-4">
                <div className="w-6 shrink-0 bg-[#4b4c4f] sm:w-8" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => turnToPage(1)}
                    className="block w-full cursor-pointer text-left"
                  >
                    <h1
                      className="font-serif text-[clamp(2.6rem,7.2vw,5.25rem)] font-black leading-[0.88] tracking-[-0.025em] text-[#3a3c3f]"
                    >
                      NEWSPAPER
                    </h1>
                  </button>
                </div>
              </div>

              {/* Date · Domain · Issue bar */}
              <div className="mt-2.5 flex flex-wrap items-center gap-3 border-b-2 border-[#2b2d30] pb-1.5 text-[11px] font-bold tracking-wide text-[#2b2d30] tabular-nums">
                <span className="bg-[#4b4c4f] px-2.5 py-0.5 text-white">
                  {formatDateBadge(today)}
                </span>
                <span className="font-semibold text-[#2b2d30]/80">www.eduverse.folio</span>
                <span className="ml-auto font-mono text-[11px] font-semibold text-[#2b2d30]/75">
                  №1864648
                </span>
              </div>

              {/* Reference Red-dot Section Navigation */}
              <nav
                aria-label="Newspaper sections"
                className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[#2b2d30] py-1.5"
              >
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => turnToPage(item.page)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-extrabold tracking-[0.1em] text-[#2b2d30] transition-colors hover:text-[#b6302a] sm:text-xs"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#b6302a]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>

              {/* Row 1 — Exact 3-block top spread */}
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
                {/* Left: Page 2 framed plate */}
                <button
                  type="button"
                  onClick={() => turnToPage(2)}
                  className="group relative cursor-pointer overflow-hidden border border-[#2b2d30]/35 text-left md:col-span-4"
                >
                  <BroadsheetPlate kind="world" className="h-44 md:h-full md:min-h-[210px]" />
                  <span className="absolute left-2 top-2 bg-[#4b4c4f]/95 px-2.5 py-0.5 font-serif text-xs font-semibold text-white">
                    Page 2
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717]/88 via-[#171717]/55 to-transparent p-2.5">
                    <p className="font-serif text-xs font-bold leading-snug text-white group-hover:underline">
                      Visual Math Studios Expand Globally
                    </p>
                  </div>
                </button>

                {/* Center: Dark charcoal italic quote block */}
                <button
                  type="button"
                  onClick={() => openArticle('world-stem-labs')}
                  className="flex cursor-pointer flex-col justify-between bg-[#57595d] p-4 text-left text-white transition-colors hover:bg-[#4b4d51] md:col-span-3"
                >
                  <p className="font-serif text-[13px] font-medium italic leading-[1.55]">
                    “When students can sketch, bend, and test an equation on the table, mathematics stops feeling like memorization.”
                  </p>
                  <span className="mt-3 text-[10px] font-bold tracking-widest text-white/75">
                    EDUCATION DESK →
                  </span>
                </button>

                {/* Right: Bold Red WORLD banner over Dark Charcoal Headline */}
                <button
                  type="button"
                  onClick={() => openArticle('world-stem-labs')}
                  className="group flex cursor-pointer flex-col overflow-hidden text-left md:col-span-5"
                >
                  <div className="bg-[#b6302a] px-3.5 py-2 text-white">
                    <span className="block font-sans text-4xl font-black leading-none tracking-tight sm:text-5xl">
                      WORLD
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-center bg-[#3b3c3f] px-3.5 py-3 text-white transition-colors group-hover:bg-[#313235]">
                    <p className="font-sans text-sm font-extrabold uppercase leading-[1.22] tracking-wide sm:text-base">
                      Public Schools Expand Visual Mathematics Studios to Spark Everyday Discovery
                    </p>
                    <p className="mt-2 font-serif text-[11px] text-white/75">
                      Cairo · Nadia Mansour · 4 min read
                    </p>
                  </div>
                </button>
              </div>

              {/* Row 2 — Gold ECONOMY block + Red BUSINESS headline */}
              <div className="mt-3 grid grid-cols-1 gap-3 border-t-2 border-[#2b2d30]/25 pt-3 md:grid-cols-12">
                <button
                  type="button"
                  onClick={() => turnToPage(5)}
                  className="group flex cursor-pointer flex-col overflow-hidden text-left md:col-span-5"
                >
                  <div className="bg-[#c89f2e] px-3.5 py-2">
                    <span className="block font-sans text-3xl font-black leading-none tracking-tight text-[#2b2d30] sm:text-4xl">
                      ECONOMY
                    </span>
                  </div>
                  <div className="relative flex-1 bg-[#4b4c4f] px-3.5 py-3 text-white transition-colors group-hover:bg-[#3f4043]">
                    <p className="pr-14 font-serif text-xs leading-relaxed text-white/92 sm:text-[13px]">
                      Steady sovereign bond yields restore long-horizon capital planning across university laboratories, publishing, and clean infrastructure.
                    </p>
                    <span className="absolute bottom-2.5 right-3 font-serif text-xs font-semibold text-white/90 group-hover:underline">
                      Page 5
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openArticle('business-gold-edtech')}
                  className="group flex cursor-pointer flex-col justify-center px-1 text-left md:col-span-7"
                >
                  <span className="block font-sans text-4xl font-black leading-[0.95] tracking-tight text-[#b6302a] group-hover:underline sm:text-[52px]">
                    BUSINESS:
                  </span>
                  <p className="mt-2 font-sans text-[13px] font-bold leading-snug text-[#2b2d30] sm:text-sm">
                    “Reserve demand anchors gold near elevated highs while focused, distraction-free educational software studios outperform ad-driven platforms worldwide.”
                  </p>
                  <span className="mt-1.5 text-[11px] font-semibold text-[#b6302a]">
                    Read full market report · Page 3 →
                  </span>
                </button>
              </div>

              {/* Row 3 — TECHNOLOGY column + Page 4 plate & quote */}
              <div className="mt-3 grid grid-cols-1 gap-3 border-t-2 border-[#2b2d30]/25 pt-3 md:grid-cols-12">
                <button
                  type="button"
                  onClick={() => turnToPage(4)}
                  className="group cursor-pointer text-left md:col-span-5"
                >
                  <h2 className="border-b-2 border-[#2b2d30] pb-1 font-sans text-3xl font-black leading-none tracking-tight text-[#3b3c3f] group-hover:text-[#b6302a]">
                    TECHNOLOGY
                  </h2>
                  <p className="mt-2 font-serif text-[12px] leading-relaxed text-[#2b2d30]/85 sm:columns-2 sm:gap-4">
                    Silicon-photonics waveguides replace short-reach copper trunks across research racks, sharply cutting heat generated by moving data while supporting terabit throughput. Adapted CMOS lithography opens reliable paths to mainstream supercomputing clusters.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => openArticle('tech-optical-compute')}
                  className="group relative flex cursor-pointer flex-col overflow-hidden border border-[#2b2d30]/35 text-left md:col-span-7"
                >
                  <div className="relative flex-1">
                    <BroadsheetPlate kind="tech" className="h-32 sm:h-36" />
                    <span className="absolute right-2.5 top-2 bg-[#4b4c4f]/95 px-2.5 py-0.5 font-serif text-xs font-semibold text-white">
                      Page 4
                    </span>
                  </div>
                  <div className="bg-[#57595d] px-3.5 py-2.5 text-white transition-colors group-hover:bg-[#494b4f]">
                    <p className="font-serif text-xs italic leading-snug">
                      “Moving photons instead of electrons across the backplane breaks a thermal bottleneck that copper wiring can no longer outrun.”
                    </p>
                  </div>
                </button>
              </div>

              {/* Bottom hairline strip with mustard accent kicker & barcode */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#2b2d30] pt-2.5">
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => openArticle('math-sphere-culture')}
                    className="cursor-pointer text-left"
                  >
                    <span className="block text-[11px] font-extrabold tracking-widest text-[#c89f2e]">
                      FEATURED MATHEMATICS
                    </span>
                    <span className="font-serif text-xs font-bold text-[#2b2d30] hover:underline">
                      Tighter higher-dimensional sphere-packing bounds renew interest in lattice symmetry.
                    </span>
                  </button>
                </div>
                <BarcodeStrip />
              </div>
            </div>
          ) : activePage === 2 ? (
            /* ==================== PAGE 2 — WORLD & CULTURE ==================== */
            <div>
              <div className="flex items-center justify-between border-b border-[#2b2d30]/30 pb-1.5 pr-10 text-[10px] font-semibold tracking-wider text-[#2b2d30]/70 tabular-nums">
                <span>{formatDateBadge(today)}</span>
                <span>{formatMonthName(today)}</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h2 className="border-b-2 border-[#b6302a] pb-1 font-sans text-4xl font-black text-[#b6302a]">
                    WORLD
                  </h2>
                  <button
                    type="button"
                    onClick={() => openArticle('world-stem-labs')}
                    className="mt-2.5 block cursor-pointer text-left"
                  >
                    <p className="font-sans text-sm font-bold leading-snug text-[#c89f2e] hover:underline">
                      Visual mathematics studios link chalk proofs, sketches, and live simulations across public schools.
                    </p>
                  </button>
                  <p className="mt-2.5 font-serif text-[12.5px] leading-relaxed text-[#2b2d30]/85 sm:columns-2 sm:gap-5">
                    {ARTICLES['world-stem-labs'].paragraphs.slice(0, 2).join(' ')}
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:col-span-5">
                  <div className="bg-[#57595d] p-3.5 text-white">
                    <p className="font-serif text-xs italic leading-relaxed">
                      {ARTICLES['world-stem-labs'].pullQuote}
                    </p>
                  </div>
                  <BroadsheetPlate kind="world" className="h-36" />
                </div>
              </div>
              <div className="mt-4 border-t-2 border-[#b6302a] pt-3">
                <h3 className="font-sans text-xl font-black text-[#b6302a]">
                  NEW WORLD CULTURE &amp; GEOMETRY…
                </h3>
                <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ARTICLES['math-sphere-culture'].paragraphs.slice(0, 3).map((p, i) => (
                    <p key={i} className="font-serif text-[12px] leading-relaxed text-[#2b2d30]/85">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ) : activePage === 3 ? (
            /* ==================== PAGE 3 — WORLD BUSINESS ==================== */
            <div>
              <div className="flex items-center justify-between border-b border-[#2b2d30]/30 pb-1.5 pr-10 text-[10px] font-semibold tracking-wider text-[#2b2d30]/70 tabular-nums">
                <span>{formatDateBadge(today)}</span>
                <span>WORLD BUSINESS</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="flex flex-col gap-3 md:col-span-5">
                  <div className="bg-[#57595d] p-3.5 text-white">
                    <p className="font-serif text-xs italic leading-relaxed">
                      {ARTICLES['business-gold-edtech'].pullQuote}
                    </p>
                  </div>
                  <BroadsheetPlate kind="business" className="h-44" />
                </div>
                <div className="md:col-span-7">
                  <h2 className="font-sans text-4xl font-black leading-[0.95] text-[#b6302a]">
                    WORLD<br />BUSINESS:
                  </h2>
                  <button
                    type="button"
                    onClick={() => openArticle('business-gold-edtech')}
                    className="mt-2.5 block cursor-pointer text-left font-sans text-sm font-bold text-[#2b2d30] hover:text-[#b6302a]"
                  >
                    {ARTICLES['business-gold-edtech'].headline}
                  </button>
                  <p className="mt-2.5 font-serif text-[12.5px] leading-relaxed text-[#2b2d30]/85">
                    {ARTICLES['business-gold-edtech'].paragraphs.slice(0, 3).join(' ')}
                  </p>
                  <div className="mt-4 bg-[#e8cf72] p-3 text-[#2b2d30]">
                    <p className="font-serif text-xs font-bold leading-snug">
                      Institutional desks favored distraction-free authoring platforms and tangible reserve assets over high-churn ad platforms throughout the quarter.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : activePage === 4 ? (
            /* ==================== PAGE 4 — TECHNOLOGY & TOP 10 ==================== */
            <div>
              <div className="flex items-center justify-between border-b border-[#2b2d30]/30 pb-1.5 pr-10 text-[10px] font-semibold tracking-wider text-[#2b2d30]/70 tabular-nums">
                <span>{formatDateBadge(today)}</span>
                <span>TECHNOLOGY</span>
              </div>
              <h2 className="mt-2 border-b-2 border-[#b6302a] pb-1 font-sans text-3xl font-black text-[#b6302a] sm:text-4xl">
                TECHNOLOGY NEWS
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-7">
                  <button
                    type="button"
                    onClick={() => openArticle('tech-optical-compute')}
                    className="cursor-pointer text-left font-serif text-lg font-bold leading-snug text-[#171717] hover:text-[#b6302a]"
                  >
                    {ARTICLES['tech-optical-compute'].headline}
                  </button>
                  <p className="mt-2 font-serif text-[12.5px] leading-relaxed text-[#2b2d30]/85 sm:columns-2 sm:gap-4">
                    {ARTICLES['tech-optical-compute'].paragraphs.slice(0, 3).join(' ')}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <BroadsheetPlate kind="tech" className="h-44" />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 border-t-2 border-[#c89f2e] pt-3 md:grid-cols-12">
                <div className="md:col-span-4">
                  <span className="block font-sans text-4xl font-black leading-none text-[#c89f2e]">
                    TOP 10
                  </span>
                  <span className="block font-sans text-xl font-black tracking-wide text-[#2b2d30]">
                    INVENTIONS
                  </span>
                  <p className="mt-2 font-serif text-xs text-[#2b2d30]/75">
                    Annual editorial selection of breakthroughs shaping modern labs and classrooms.
                  </p>
                </div>
                <ul className="grid grid-cols-1 gap-1.5 font-serif text-xs text-[#2b2d30]/90 sm:grid-cols-2 md:col-span-8">
                  {TOP_INVENTIONS.map((line) => (
                    <li key={line} className="border-b border-[#2b2d30]/15 pb-1 tabular-nums">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            /* ==================== PAGE 5 — ECONOMY NEWS & CULTURE ==================== */
            <div>
              <div className="flex items-center justify-between border-b border-[#2b2d30]/30 pb-1.5 pr-10 text-[10px] font-semibold tracking-wider text-[#2b2d30]/70 tabular-nums">
                <span>{formatDateBadge(today)}</span>
                <span>ECONOMY &amp; CULTURE</span>
              </div>
              <div className="mt-3 overflow-hidden border border-[#2b2d30]/30">
                <BroadsheetPlate kind="economy" className="h-36" />
                <div className="bg-[#e8cf72] px-4 py-2">
                  <h2 className="font-sans text-3xl font-black tracking-tight text-[#2b2d30]">
                    ECONOMY NEWS
                  </h2>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="md:col-span-7">
                  <button
                    type="button"
                    onClick={() => openArticle('economy-global-outlook')}
                    className="cursor-pointer text-left font-serif text-base font-bold text-[#171717] hover:text-[#b6302a]"
                  >
                    {ARTICLES['economy-global-outlook'].headline}
                  </button>
                  <p className="mt-2 font-serif text-[12.5px] leading-relaxed text-[#2b2d30]/85">
                    {ARTICLES['economy-global-outlook'].paragraphs.slice(0, 2).join(' ')}
                  </p>
                </div>
                <div className="border border-[#2b2d30]/25 bg-[#f0eee6] p-3 md:col-span-5">
                  <h3 className="border-b border-[#2b2d30]/25 pb-1 font-sans text-xs font-extrabold tracking-widest text-[#2b2d30]">
                    MARKET SNAPSHOT
                  </h3>
                  <dl className="mt-2 space-y-1.5 text-xs tabular-nums">
                    {MARKET_BOARD.map((row) => (
                      <div key={row.label} className="flex items-center justify-between border-b border-[#2b2d30]/12 pb-1">
                        <dt className="font-medium text-[#2b2d30]/80">{row.label}</dt>
                        <dd className="flex items-center gap-2 font-mono font-bold text-[#171717]">
                          <span>{row.value}</span>
                          <span className={row.change.startsWith('+') ? 'text-emerald-700' : 'text-[#b6302a]'}>
                            {row.change}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-4 border-t-2 border-[#2b2d30] pt-3">
                <button
                  type="button"
                  onClick={() => openArticle('math-sphere-culture')}
                  className="group cursor-pointer text-left"
                >
                  <h3 className="font-sans text-2xl font-black tracking-tight text-[#2b2d30] group-hover:text-[#b6302a]">
                    CULTURE &amp; MATHEMATICS
                  </h3>
                  <p className="mt-1 font-serif text-[12.5px] leading-relaxed text-[#2b2d30]/85">
                    {ARTICLES['math-sphere-culture'].deck}
                  </p>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom broadsheet pager */}
        <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#2b2d30]/30 bg-[#efede6] px-4 py-2 text-[11px] font-bold text-[#2b2d30] sm:px-7 tabular-nums">
          <button
            type="button"
            disabled={activePage <= 1 || Boolean(readingArticle)}
            onClick={() => turnToPage(Math.max(1, activePage - 1) as BroadsheetPage)}
            className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 hover:bg-[#2b2d30]/10 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {([1, 2, 3, 4, 5] as BroadsheetPage[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => turnToPage(p)}
                data-testid={`newspaper-page-${p}`}
                className={`h-7 min-w-[28px] cursor-pointer rounded px-2 font-mono text-[11px] font-bold transition-colors ${
                  !readingArticle && activePage === p
                    ? 'bg-[#b6302a] text-white'
                    : 'text-[#2b2d30] hover:bg-[#2b2d30]/12'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={activePage >= 5 || Boolean(readingArticle)}
            onClick={() => turnToPage(Math.min(5, activePage + 1) as BroadsheetPage)}
            className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 hover:bg-[#2b2d30]/10 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>
  );
}
