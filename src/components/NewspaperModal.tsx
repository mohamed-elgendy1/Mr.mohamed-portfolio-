import { useEffect, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { playPaperRustleSound } from '../utils/studioAudio';

interface NewspaperModalProps {
  isDark: boolean;
  soundMuted?: boolean;
  onClose: () => void;
}

type ArticleSection = 'markets' | 'gold' | 'mathematics' | 'technology';

interface BroadsheetArticle {
  id: string;
  section: ArticleSection;
  kicker: string;
  headline: string;
  deck: string;
  byline: string;
  dateline: string;
  readTime: string;
  caption: string;
  pullQuote: string;
  paragraphs: string[];
  plateKind: 'markets' | 'gold' | 'math' | 'tech';
  briefNote: string;
}

const ARTICLES: BroadsheetArticle[] = [
  {
    id: 'markets-treasury-shift',
    section: 'markets',
    kicker: 'ECONOMICS & FINANCIAL MARKETS',
    headline: 'Global Bond Yields Steady as Central Banks Signal Patient Autumn Policy',
    deck: 'Institutional desks rebalance toward intermediate maturities while European and Asian manufacturing indices point to gradual recovery.',
    byline: 'By Claire Aldridge, Economics Correspondent',
    dateline: 'LONDON',
    readTime: '4 min read',
    caption: 'Fig. 1 — Sovereign ten-year yield curves and quarterly industrial output trend lines across G7 economies.',
    pullQuote: '“Predictability in real rates is quietly restoring long-horizon capital planning across infrastructure and industrial sectors.”',
    plateKind: 'markets',
    briefNote: 'Shipping freight benchmarks eased 2.1% on Atlantic routes as port turnaround times returned to pre-disruption averages.',
    paragraphs: [
      'Government bond markets opened the week in measured trading after policymakers in Frankfurt, London, and Washington reaffirmed a data-dependent stance on benchmark borrowing costs. Ten-year sovereign yields held within a narrow six-basis-point corridor, reflecting growing consensus that disinflationary momentum remains broadly intact despite resilient services employment.',
      'Equity benchmarks across major financial centers traded modestly higher, led by industrial automation firms, regional utilities, and logistics operators benefiting from lower energy input volatility. Analysts noted that corporate balance sheets entered the quarter with higher average debt maturities than in prior tightening cycles, softening refinancing pressure on mid-cap issuers.',
      'Foreign-exchange desks reported calm volumes in the euro and yen against the dollar, with sovereign treasury auctions drawing healthy bid-to-cover ratios from pension funds and overseas reserve managers. Economists surveyed by the Financial Review expect global trade growth to edge upward as inventory restocking resumes across semiconductor and precision-machinery supply chains.',
      'In energy markets, benchmark crude futures settled slightly lower following updated seasonal demand projections and steady maritime exports. Market strategists emphasized that steady borrowing expectations, paired with moderated commodity transport costs, are giving CFOs firmer visibility heading into annual capital expenditure budgets.',
    ],
  },
  {
    id: 'gold-bullion-reserves',
    section: 'gold',
    kicker: 'GOLD PRICES & BUSINESS NEWS',
    headline: 'Spot Gold Holds Near Record Territory on Steady Sovereign Reserve Demand',
    deck: 'Central bank accumulation and jewelry consumption offset mild profit-taking as bullion desks track real interest rate spreads.',
    byline: 'By David Haddad, Commodities Editor',
    dateline: 'ZURICH',
    readTime: '3 min read',
    caption: 'Fig. 2 — Refined bullion bars logged in Zurich vaults alongside rolling twelve-month central bank reserve acquisitions.',
    pullQuote: '“Physical demand from emerging-market central banks has placed a remarkably durable floor beneath spot bullion pricing.”',
    plateKind: 'gold',
    briefNote: 'Major Swiss refineries reported brisk turnover in cast kilobars destined for Asian institutional vaults during the second quarter.',
    paragraphs: [
      'Gold prices consolidated near historic highs on Tuesday as sustained central bank purchases balanced modest institutional profit-taking following last week’s rally. Spot bullion traded firmly above key technical support in early European dealings, aided by steady physical inflows into allocated vault storage in Zurich and Singapore.',
      'Trade figures released by precious-metals clearing houses show reserve managers across fourteen countries added net tonnage to their holdings over the past three months, continuing a multi-year effort to diversify foreign-exchange reserves. Industry analysts observe that sovereign buyers have remained relatively price-insensitive, accumulating on short-lived pullbacks.',
      'Commercial jewelry fabricators in Mumbai and Istanbul reported firmer wholesale orders ahead of seasonal gifting periods, though retail buyers increasingly favored lighter-weight designs to manage per-piece costs. Meanwhile, mining executives gathering at the annual commodities forum highlighted disciplined capital allocation and higher exploration budgets focused on brownfield expansions.',
      'Corporate earnings across diversified producers showed healthy free-cash-flow margins as operational power expenses moderated and average realized prices stayed well above all-in sustaining costs. Analysts expect bullion volatility to remain closely tethered to upcoming inflation readings and sovereign bond auction demand.',
    ],
  },
  {
    id: 'math-geometry-proof',
    section: 'mathematics',
    kicker: 'MATHEMATICS & SCIENTIFIC DISCOVERIES',
    headline: 'Mathematicians Uncover Tighter Bounds for Higher-Dimensional Sphere Packing',
    deck: 'A collaborative analytical framework blends harmonic analysis with lattice symmetries to narrow a century-old geometric gap.',
    byline: 'By Dr. Hannah Okafor, Science Desk',
    dateline: 'CAMBRIDGE',
    readTime: '5 min read',
    caption: 'Fig. 3 — Planar projection of dense lattice packing geometry alongside auxiliary radial symmetry contours.',
    pullQuote: '“What begins as an elegant question about arranging oranges becomes the backbone of error-free deep-space communication.”',
    plateKind: 'math',
    briefNote: 'Open lecture notes accompanying the preprint have drawn wide praise from graduate seminars for their clear geometric exposition.',
    paragraphs: [
      'An international team of number theorists and geometers has circulated a preprint establishing sharper asymptotic upper bounds on how densely identical spheres can be packed inside higher-dimensional Euclidean spaces. While exact optimal packings are known only in a handful of dimensions, the new derivation trims a stubborn constant that stood largely unchanged for nearly two decades.',
      'Rather than relying on brute-force computation, the authors construct a family of auxiliary functions inspired by modular forms and Fourier duality. When applied across symmetric lattice projections, these functions rule out large classes of dense non-periodic arrangements with remarkable clarity, echoing classic analytical methods while introducing a nimble inductive step.',
      'Pure mathematicians welcomed the result for its conceptual economy as much as its numerical improvement. Beyond theoretical curiosity, sphere-packing bounds govern the design of error-correcting codes used across satellite telemetry, optical storage, and low-noise wireless transmissions—where maximizing distance between signal points directly reduces data corruption.',
      'Independent reviewers caution that full peer verification will take several months, as is standard for dense analytical proofs. Nonetheless, early seminars in Cambridge, Paris, and Cairo have already begun testing whether the new auxiliary framework can sharpen related inequalities in discrete geometry and spectral graph theory.',
    ],
  },
  {
    id: 'tech-photonic-compute',
    section: 'technology',
    kicker: 'TECHNOLOGY & MAJOR SCIENTIFIC DEVELOPMENTS',
    headline: 'Optical Interconnects Move Closer to Mainstream Supercomputing Racks',
    deck: 'Laboratory silicon-photonics arrays cut data-center heat dissipation dramatically while maintaining terabit rack-to-rack throughput.',
    byline: 'By Martin Lindholm, Technology Correspondent',
    dateline: 'GENEVA',
    readTime: '4 min read',
    caption: 'Fig. 4 — Cross-section schematic of a silicon waveguide routing modulated light pulses between processor tiles.',
    pullQuote: '“Moving photons instead of electrons across the backplane solves a thermodynamic bottleneck that copper wiring can no longer ignore.”',
    plateKind: 'tech',
    briefNote: 'Several national research clusters announced pilot upgrades replacing short-reach copper trunks with optical waveguides next year.',
    paragraphs: [
      'Engineers building next-generation scientific computing clusters are clearing a major physical hurdle as silicon-photonics interconnects transition from isolated optical benches into standardized server blades. By routing bursts of infrared light directly through microscopic etched waveguides, researchers achieved sustained multi-terabit transfer speeds at a fraction of the thermal cost of conventional copper lanes.',
      'Rising energy density inside modern research facilities has turned data movement—not raw arithmetic—into the dominant source of power draw and cooling demand. Optical signaling sharply lowers resistive heating over meter-scale distances between cabinets, allowing architects to pack memory pools more tightly without straining water-cooling manifolds.',
      'Crucially, the new transceiver modules are fabricated using adapted CMOS lithography rather than exotic compound substrates, raising prospects for reliable mass packaging. Teams running climate simulations, molecular folding models, and astronomical radio-array correlations stand among the earliest beneficiaries of lower inter-node latency.',
      'Industry observers stress that copper will remain economical inside individual silicon dies for years to come. Still, the rapid maturation of co-packaged optics marks a decisive shift in large-scale systems engineering—one that ties together condensed-matter physics, precision optics, and resilient software scheduling.',
    ],
  },
];

const MARKET_BOARD = [
  { label: 'Spot Gold (oz)', value: '2,742.60', change: '+0.84%' },
  { label: 'Brent Crude', value: '74.18', change: '-0.31%' },
  { label: 'EUR / USD', value: '1.0842', change: '+0.12%' },
  { label: 'US 10Y Yield', value: '4.11%', change: '-0.03%' },
];

function formatMastheadDate(d: Date): string {
  return d
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    .toUpperCase();
}

function EditorialPlate({ kind, compact = false }: { kind: BroadsheetArticle['plateKind']; compact?: boolean }) {
  const heightClass = compact ? 'h-24 sm:h-28' : 'h-48 sm:h-56';

  return (
    <div
      className={`relative w-full overflow-hidden border border-[#2c251d]/40 bg-[#e6dfd1] ${heightClass}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, rgba(44,37,29,0.04) 0px, rgba(44,37,29,0.04) 1px, transparent 1px, transparent 3px)',
      }}
    >
      {kind === 'markets' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#e5ddd0" />
          {[30, 60, 90, 120].map((y) => (
            <line key={y} x1="28" y1={y} x2="340" y2={y} stroke="#4a4035" strokeOpacity="0.22" strokeDasharray="3 4" />
          ))}
          {[70, 130, 190, 250, 310].map((x) => (
            <line key={x} x1={x} y1="18" x2={x} y2="128" stroke="#4a4035" strokeOpacity="0.16" />
          ))}
          {/* Engraved vertical volume bars */}
          {[42, 62, 82, 102, 122, 142, 162, 182, 202, 222, 242, 262, 282, 302, 322].map((x, idx) => {
            const h = 16 + ((idx * 17) % 34);
            return <rect key={x} x={x} y={128 - h} width="10" height={h} fill="#3a3228" fillOpacity="0.22" />;
          })}
          {/* Primary ink trend curve */}
          <polyline
            fill="none"
            stroke="#1f1914"
            strokeWidth="2.4"
            points="32,102 68,94 98,98 134,76 168,82 204,60 238,66 274,44 308,49 336,34"
          />
          <polyline
            fill="none"
            stroke="#5a4e40"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            points="32,114 78,108 128,96 178,86 228,74 282,66 336,56"
          />
          <circle cx="336" cy="34" r="3.5" fill="#1f1914" />
          <text x="34" y="24" fontFamily="Georgia, serif" fontSize="9" fill="#2c241c" letterSpacing="1.2">
            SOVEREIGN INDEX · Q4
          </text>
        </svg>
      )}

      {kind === 'gold' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#e2d9c8" />
          {/* Crosshatched engraving sky */}
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1={8 + i * 6}
              x2="360"
              y2={8 + i * 6}
              stroke="#2a2219"
              strokeOpacity="0.08"
            />
          ))}
          {/* Stylized stacked bullion ingots in perspective */}
          <g stroke="#221a12" strokeWidth="1.5">
            <polygon points="78,116 148,116 166,94 96,94" fill="#b89c6a" />
            <polygon points="96,94 166,94 156,78 106,78" fill="#dfd0ab" />
            <polygon points="154,116 224,116 242,94 172,94" fill="#9f8454" />
            <polygon points="172,94 242,94 232,78 182,78" fill="#d5c294" />
            <polygon points="230,116 292,116 308,94 248,94" fill="#b29663" />
            <polygon points="248,94 308,94 298,78 258,78" fill="#e5d7b4" />
            {/* Top ingot */}
            <polygon points="122,78 192,78 210,56 140,56" fill="#a88b58" />
            <polygon points="140,56 210,56 200,40 150,40" fill="#efe4c7" />
            <polygon points="196,78 262,78 278,56 214,56" fill="#8f7446" />
            <polygon points="214,56 278,56 268,40 224,40" fill="#dccaa0" />
          </g>
          <text x="155" y="51" fontFamily="Georgia, serif" fontSize="8" fill="#3a2f22" letterSpacing="1">
            999.9
          </text>
          <line x1="34" y1="122" x2="326" y2="122" stroke="#221a12" strokeWidth="1.2" />
          <text x="34" y="24" fontFamily="Georgia, serif" fontSize="9" fill="#2c241c" letterSpacing="1.2">
            BULLION VAULT · ZURICH
          </text>
        </svg>
      )}

      {kind === 'math' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#e8e1d3" />
          <g stroke="#28211a" strokeWidth="1.2" fill="none">
            {[0, 1, 2, 3, 4].map((col) =>
              [0, 1, 2].map((row) => {
                const cx = 112 + col * 38 + (row % 2) * 19;
                const cy = 44 + row * 33;
                return (
                  <g key={`${col}-${row}`}>
                    <circle cx={cx} cy={cy} r="19" fill="#d4cab5" fillOpacity="0.45" />
                    <circle cx={cx} cy={cy} r="12" strokeOpacity="0.35" strokeDasharray="2 3" />
                    <circle cx={cx} cy={cy} r="2" fill="#28211a" />
                  </g>
                );
              })
            )}
            {/* Tangent axes & compass arc */}
            <line x1="48" y1="77" x2="320" y2="77" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="188" cy="77" r="56" strokeWidth="1" strokeOpacity="0.5" />
          </g>
          <text x="26" y="24" fontFamily="Georgia, serif" fontSize="9" fill="#2c241c" letterSpacing="1.2">
            LATTICE DENSITY · ℝⁿ
          </text>
        </svg>
      )}

      {kind === 'tech' && (
        <svg viewBox="0 0 360 150" className="h-full w-full" aria-hidden="true">
          <rect width="360" height="150" fill="#e1dbd0" />
          <g stroke="#251f19" fill="none">
            {/* Etched silicon photonic wafer grid */}
            <rect x="34" y="34" width="76" height="82" strokeWidth="1.5" fill="#d5cec0" />
            <rect x="250" y="34" width="76" height="82" strokeWidth="1.5" fill="#d5cec0" />
            {[46, 58, 70, 82, 94, 106].map((y) => (
              <line key={y} x1="42" y1={y} x2="102" y2={y} strokeOpacity="0.32" />
            ))}
            {[46, 58, 70, 82, 94, 106].map((y) => (
              <line key={`r-${y}`} x1="258" y1={y} x2="318" y2={y} strokeOpacity="0.32" />
            ))}
            {/* Optical waveguide conduits */}
            <path d="M110,50 C150,50 155,70 180,70 C205,70 210,50 250,50" strokeWidth="1.6" />
            <path d="M110,74 L250,74" strokeWidth="2.1" />
            <path d="M110,98 C150,98 155,78 180,78 C205,78 210,98 250,98" strokeWidth="1.6" />
            {/* Central prism coupler */}
            <circle cx="180" cy="74" r="14" fill="#ebe4d6" strokeWidth="1.4" />
            <circle cx="180" cy="74" r="5" fill="#251f19" fillOpacity="0.7" />
          </g>
          <text x="34" y="23" fontFamily="Georgia, serif" fontSize="9" fill="#2c241c" letterSpacing="1.2">
            SILICON WAVEGUIDE COUPLER
          </text>
        </svg>
      )}
    </div>
  );
}

/**
 * Authentic printed international broadsheet newspaper ("The Morning Folio").
 * Always rendered in English with traditional editorial serif typography, subtle newsprint
 * grain, vertical column rules, fold crease, and full readable article views.
 */
export function NewspaperModal({ isDark, soundMuted = false, onClose }: NewspaperModalProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const todayLabel = formatMastheadDate(new Date());

  const selectArticle = (id: string | null) => {
    playPaperRustleSound(soundMuted);
    setSelectedArticleId(id);
  };

  const leadArticle = ARTICLES[0];
  const goldArticle = ARTICLES[1];
  const mathArticle = ARTICLES[2];
  const techArticle = ARTICLES[3];
  const activeArticle = selectedArticleId
    ? ARTICLES.find((a) => a.id === selectedArticleId) ?? null
    : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        if (selectedArticleId) {
          selectArticle(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, selectedArticleId, soundMuted]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Morning Folio — International Broadsheet Newspaper"
      data-testid="newspaper-modal"
      dir="ltr"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-6 ${
        isDark ? 'bg-[#090d14]/84' : 'bg-[#1f1a14]/70'
      } backdrop-blur-[2px]`}
    >
      {/* Physical broadsheet paper sheet with subtle grain, border ink & folded center crease */}
      <article
        className="animate-overlay-rise relative my-auto w-full max-w-[960px] overflow-hidden border border-[#2c251d]/45 text-[#1d1812] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.68),0_2px_0_#d7cdb9,0_4px_0_rgba(32,26,18,0.22)]"
        style={{
          backgroundColor: '#f3ede0',
          backgroundImage: `
            radial-gradient(rgba(52, 42, 30, 0.045) 0.7px, transparent 0.7px),
            linear-gradient(180deg, rgba(255,252,244,0.45) 0%, rgba(229,220,202,0.3) 49.5%, rgba(186,174,152,0.32) 50%, rgba(246,240,228,0.45) 50.6%, rgba(235,227,210,0.38) 100%)
          `,
          backgroundSize: '14px 14px, 100% 100%',
        }}
      >
        {/* Subtle horizontal printed fold crease line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px bg-[#2b2319]/10 shadow-[0_1px_4px_rgba(24,18,12,0.08)]"
        />

        {/* Top close button tucked cleanly in upper corner */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close newspaper"
          className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#2c251d]/35 bg-[#ede5d4] text-[#241d15] transition-colors hover:bg-[#1d1812] hover:text-[#f3ede0]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Scrollable inner sheet */}
        <div className="max-h-[88dvh] overflow-y-auto px-5 pt-5 pb-7 sm:px-9 sm:pt-6 sm:pb-9">
          {/* Traditional Broadsheet Masthead */}
          <header className="border-b-2 border-[#1d1812] pb-3 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1d1812]/40 pb-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#453a2e] uppercase">
              <span>Vol. CXVIII · No. 42</span>
              <span>{todayLabel}</span>
              <span className="pr-8 sm:pr-10">International Edition</span>
            </div>

            <h1
              className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-[#17130e] sm:text-5xl"
              style={{ fontFamily: '"Lora", Georgia, "Times New Roman", serif' }}
            >
              The Morning Folio
            </h1>

            <p className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#4f4335] uppercase">
              Markets · Bullion · Mathematics · Science &amp; Technology
            </p>
          </header>

          {!activeArticle ? (
            /* ================= FRONT PAGE BROADSHEET LAYOUT ================= */
            <div className="mt-4">
              {/* Thin printed financial tape strip */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 border-y border-[#1d1812]/35 bg-[#eae2d1]/70 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.06em] uppercase">
                {MARKET_BOARD.map((item) => (
                  <div key={item.label} className="flex items-center gap-2 font-mono">
                    <span className="font-sans text-[#4a3e31]">{item.label}</span>
                    <span className="text-[#17130e]">{item.value}</span>
                    <span className={item.change.startsWith('+') ? 'text-[#244734]' : 'text-[#7c2f25]'}>
                      {item.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Main 12-column editorial grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-0">
                {/* Left & Center Lead Story (8 cols) */}
                <section className="md:col-span-8 md:border-r md:border-[#1d1812]/30 md:pr-6">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#6d2e24] uppercase">
                    {leadArticle.kicker}
                  </p>
                  <button
                    type="button"
                    onClick={() => selectArticle(leadArticle.id)}
                    className="group mt-1.5 block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1812]"
                  >
                    <h2
                      className="text-2xl leading-[1.12] font-bold text-[#16120d] decoration-[#16120d] decoration-1 underline-offset-4 group-hover:underline sm:text-[32px]"
                      style={{ fontFamily: '"Lora", Georgia, serif' }}
                    >
                      {leadArticle.headline}
                    </h2>
                  </button>
                  <p
                    className="mt-2 text-[14.5px] leading-[1.45] italic text-[#3a3127]"
                    style={{ fontFamily: '"Lora", Georgia, serif' }}
                  >
                    {leadArticle.deck}
                  </p>
                  <p className="mt-1.5 text-[10.5px] font-semibold tracking-[0.06em] text-[#524638] uppercase">
                    {leadArticle.byline} · {leadArticle.readTime}
                  </p>

                  <div className="mt-3">
                    <EditorialPlate kind={leadArticle.plateKind} />
                    <p className="mt-1 text-[10.5px] leading-snug italic text-[#4d4236]">
                      {leadArticle.caption}
                    </p>
                  </div>

                  {/* Two-column printed body snippet */}
                  <div
                    className="mt-3 columns-1 gap-5 text-[13px] leading-[1.58] text-[#241e17] sm:columns-2 sm:[column-rule:1px_solid_rgba(29,24,18,0.22)]"
                    style={{ fontFamily: '"Lora", Georgia, serif' }}
                  >
                    <p className="mb-2">
                      <span className="font-sans text-[11px] font-bold tracking-[0.08em] uppercase">
                        {leadArticle.dateline} —{' '}
                      </span>
                      {leadArticle.paragraphs[0]}
                    </p>
                    <p>{leadArticle.paragraphs[1]}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectArticle(leadArticle.id)}
                    className="mt-3 inline-block cursor-pointer border-b border-[#1d1812] pb-0.5 text-[11px] font-bold tracking-[0.12em] text-[#1d1812] uppercase transition-opacity hover:opacity-70"
                  >
                    Continue reading — Page A1 →
                  </button>
                </section>

                {/* Right Column Secondary Headlines (4 cols) */}
                <aside className="flex flex-col divide-y divide-[#1d1812]/28 md:col-span-4 md:pl-6">
                  {[goldArticle, mathArticle].map((art) => (
                    <section key={art.id} className="py-4 first:pt-0 last:pb-0">
                      <p className="text-[9.5px] font-bold tracking-[0.16em] text-[#244032] uppercase">
                        {art.kicker}
                      </p>
                      <button
                        type="button"
                        onClick={() => selectArticle(art.id)}
                        className="group mt-1 block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1812]"
                      >
                        <h3
                          className="text-[18px] leading-[1.18] font-bold text-[#17130e] decoration-1 underline-offset-3 group-hover:underline"
                          style={{ fontFamily: '"Lora", Georgia, serif' }}
                        >
                          {art.headline}
                        </h3>
                      </button>
                      <div className="mt-2">
                        <EditorialPlate kind={art.plateKind} compact />
                      </div>
                      <p
                        className="mt-2 text-[12.5px] leading-[1.52] text-[#2d261d]"
                        style={{ fontFamily: '"Lora", Georgia, serif' }}
                      >
                        {art.paragraphs[0].slice(0, 175)}…
                      </p>
                      <button
                        type="button"
                        onClick={() => selectArticle(art.id)}
                        className="mt-2 inline-block cursor-pointer text-[10.5px] font-bold tracking-[0.1em] text-[#524536] uppercase hover:text-[#17130e]"
                      >
                        Read full dispatch →
                      </button>
                    </section>
                  ))}
                </aside>
              </div>

              {/* Lower Horizontal Technology & World Briefs Band */}
              <div className="mt-6 border-t-2 border-[#1d1812] pt-4">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-0">
                  <section className="md:col-span-7 md:border-r md:border-[#1d1812]/30 md:pr-6">
                    <p className="text-[9.5px] font-bold tracking-[0.16em] text-[#6d2e24] uppercase">
                      {techArticle.kicker}
                    </p>
                    <button
                      type="button"
                      onClick={() => selectArticle(techArticle.id)}
                      className="group mt-1 block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1812]"
                    >
                      <h3
                        className="text-[21px] leading-[1.18] font-bold text-[#17130e] decoration-1 underline-offset-3 group-hover:underline"
                        style={{ fontFamily: '"Lora", Georgia, serif' }}
                      >
                        {techArticle.headline}
                      </h3>
                    </button>
                    <p
                      className="mt-1.5 text-[13px] leading-[1.55] text-[#2d261d]"
                      style={{ fontFamily: '"Lora", Georgia, serif' }}
                    >
                      <span className="font-sans text-[10.5px] font-bold tracking-[0.08em] uppercase">
                        {techArticle.dateline} —{' '}
                      </span>
                      {techArticle.paragraphs[0]}
                    </p>
                    <button
                      type="button"
                      onClick={() => selectArticle(techArticle.id)}
                      className="mt-2 inline-block cursor-pointer border-b border-[#1d1812]/70 pb-0.5 text-[10.5px] font-bold tracking-[0.11em] text-[#1d1812] uppercase hover:opacity-70"
                    >
                      Read article →
                    </button>
                  </section>

                  <aside className="md:col-span-5 md:pl-6">
                    <p className="border-b border-[#1d1812]/35 pb-1 text-[10px] font-bold tracking-[0.18em] text-[#1d1812] uppercase">
                      Around the Desks
                    </p>
                    <ul className="mt-2.5 space-y-2.5 text-[12px] leading-[1.45]" style={{ fontFamily: '"Lora", Georgia, serif' }}>
                      {ARTICLES.map((art) => (
                        <li key={art.id} className="border-b border-[#1d1812]/15 pb-2 last:border-b-0 last:pb-0">
                          <button
                            type="button"
                            onClick={() => selectArticle(art.id)}
                            className="cursor-pointer text-left hover:underline"
                          >
                            <span className="font-sans text-[9.5px] font-bold tracking-[0.12em] text-[#524638] uppercase">
                              {art.dateline}:{' '}
                            </span>
                            {art.briefNote}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </aside>
                </div>
              </div>
            </div>
          ) : (
            /* ================= FULL ARTICLE READING VIEW ================= */
            <div className="mt-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1d1812]/30 pb-2.5">
                <button
                  type="button"
                  onClick={() => selectArticle(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#1d1812] uppercase hover:opacity-70"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Front Page</span>
                </button>
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#6d2e24] uppercase">
                  {activeArticle.kicker}
                </span>
              </div>

              <div className="mx-auto max-w-[760px]">
                <h2
                  className="text-3xl leading-[1.12] font-bold text-[#15110c] sm:text-4xl"
                  style={{ fontFamily: '"Lora", Georgia, serif' }}
                >
                  {activeArticle.headline}
                </h2>
                <p
                  className="mt-2.5 text-[16px] leading-[1.45] italic text-[#3a3127]"
                  style={{ fontFamily: '"Lora", Georgia, serif' }}
                >
                  {activeArticle.deck}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-y border-[#1d1812]/25 py-1.5 text-[10.5px] font-semibold tracking-[0.07em] text-[#4e4234] uppercase">
                  <span>{activeArticle.byline}</span>
                  <span>
                    {activeArticle.dateline} · {activeArticle.readTime}
                  </span>
                </div>

                <div className="mt-4">
                  <EditorialPlate kind={activeArticle.plateKind} />
                  <p className="mt-1.5 text-[11px] italic text-[#4c4034]">
                    {activeArticle.caption}
                  </p>
                </div>

                <blockquote
                  className="my-5 border-y-2 border-[#1d1812]/55 px-4 py-3 text-center text-[17px] leading-[1.45] italic text-[#231c15]"
                  style={{ fontFamily: '"Lora", Georgia, serif' }}
                >
                  {activeArticle.pullQuote}
                </blockquote>

                <div
                  className="columns-1 gap-7 text-[14.5px] leading-[1.68] text-[#221c15] sm:columns-2 sm:[column-rule:1px_solid_rgba(29,24,18,0.22)]"
                  style={{ fontFamily: '"Lora", Georgia, serif' }}
                >
                  {activeArticle.paragraphs.map((para, i) => (
                    <p key={i} className="mb-3.5">
                      {i === 0 ? (
                        <>
                          <span className="font-sans text-[11.5px] font-bold tracking-[0.1em] uppercase">
                            {activeArticle.dateline} —{' '}
                          </span>
                          {para}
                        </>
                      ) : (
                        para
                      )}
                    </p>
                  ))}
                </div>

                {/* Next story navigation inside the printed edition */}
                <div className="mt-6 border-t-2 border-[#1d1812] pt-3.5">
                  <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-[#4f4335] uppercase">
                    Also in Today’s Edition
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {ARTICLES.filter((a) => a.id !== activeArticle.id).map((other) => (
                      <button
                        key={other.id}
                        type="button"
                        onClick={() => selectArticle(other.id)}
                        className="cursor-pointer border border-[#1d1812]/25 bg-[#ebe3d3]/65 p-2.5 text-left transition-colors hover:border-[#1d1812]"
                      >
                        <p className="text-[8.5px] font-bold tracking-[0.14em] text-[#244032] uppercase">
                          {other.kicker.split('&')[0].trim()}
                        </p>
                        <p
                          className="mt-1 text-[13px] leading-[1.25] font-bold text-[#17130e]"
                          style={{ fontFamily: '"Lora", Georgia, serif' }}
                        >
                          {other.headline}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Traditional printed footer colophon */}
          <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#1d1812]/35 pt-2.5 text-[10px] tracking-[0.1em] text-[#574a3c] uppercase">
            <span>The Morning Folio · Printed Edition</span>
            <span>Economics · Gold · Mathematics · Technology</span>
          </footer>
        </div>
      </article>
    </div>
  );
}
