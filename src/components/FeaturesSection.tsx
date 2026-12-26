import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CloudSun,
  Copy,
  Database,
  FileArchive,
  FileCode2,
  FileText,
  HardDrive,
  Lock,
  MapPin,
  Mic,
  Network,
  PenTool,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { Reveal } from './Reveal';

type SearchMode = 'keyword' | 'hybrid' | 'semantic';

const SEARCH_RESULTS: Record<
  SearchMode,
  Array<{ title: string; date: string; match: string; score: string }>
> = {
  keyword: [
    {
      title: 'Quiet walk along the canal before rain',
      date: 'Dec 26, 2026',
      match: 'FTS5 exact match: "airplane mode"',
      score: 'BM25 · 0.94',
    },
    {
      title: 'Notes on slow tools and durable files',
      date: 'Dec 24, 2026',
      match: 'FTS5 exact match: "Markdown and SQLite"',
      score: 'BM25 · 0.89',
    },
  ],
  hybrid: [
    {
      title: 'Quiet walk along the canal before rain',
      date: 'Dec 26, 2026',
      match: 'RRF fused: keyword + semantic proximity',
      score: 'RRF · 0.98',
    },
    {
      title: 'Evening rain & kitchen table sketch',
      date: 'Dec 19, 2026',
      match: 'RRF fused: reflective solitude & rain',
      score: 'RRF · 0.86',
    },
  ],
  semantic: [
    {
      title: 'Evening rain & kitchen table sketch',
      date: 'Dec 19, 2026',
      match: 'sqlite-vec cosine: calm indoor reflection',
      score: 'cos · 0.91',
    },
    {
      title: 'Quiet walk along the canal before rain',
      date: 'Dec 26, 2026',
      match: 'sqlite-vec cosine: unhurried morning walk',
      score: 'cos · 0.88',
    },
  ],
};

const MCP_SNIPPET = `{
  "mcpServers": {
    "daymark": {
      "url": "http://127.0.0.1:47821/mcp",
      "headers": {
        "Authorization": "Bearer <256-bit-token>"
      }
    }
  }
}`;

const HEATMAP_LEVELS = [
  0, 1, 2, 1, 0, 3, 2,
  1, 2, 3, 2, 1, 1, 0,
  2, 3, 4, 3, 2, 1, 2,
  1, 2, 2, 4, 3, 2, 3,
];

const EXPORT_FORMATS = [
  { name: 'PDF Book', detail: 'Day One-style typeset pages' },
  { name: 'Obsidian .zip', detail: 'YAML frontmatter + [[wikilinks]]' },
  { name: 'Lossless JSON', detail: 'Full restore archive + media' },
  { name: 'Long PNG', detail: 'Shareable entry cards' },
  { name: 'CSV & Text', detail: 'RFC 4180 spreadsheets' },
] as const;

export function FeaturesSection() {
  const [searchMode, setSearchMode] = useState<SearchMode>('hybrid');
  const [copiedMcp, setCopiedMcp] = useState(false);

  const handleCopyMcp = async () => {
    try {
      await navigator.clipboard.writeText(MCP_SNIPPET);
      setCopiedMcp(true);
      window.setTimeout(() => setCopiedMcp(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <section
      id="features"
      className="border-t border-[var(--dm-hairline)] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[var(--dm-accent-ink)] uppercase">
              Capabilities
            </p>
            <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--dm-ink)] sm:text-[44px]">
              Everything a journal needs.{' '}
              <span className="font-serif font-medium italic text-[var(--dm-ink-secondary)]">
                Nothing it doesn’t.
              </span>
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-[var(--dm-ink-secondary)]">
              Every feature below ships today on both Android and Linux desktop—built
              on open standards, local storage, and zero paid API dependencies.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-6">
          {/* Chapter 1: Writing, Multi-Page, Voice, Sketching & Knowledge Graph */}
          <Reveal>
            <div className="overflow-hidden rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-6 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--dm-accent-ink)] uppercase">
                    Writing &amp; Thinking
                  </p>
                  <h3 className="mt-2.5 text-[24px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--dm-ink)] sm:text-[28px]">
                    Rich WYSIWYG Markdown that stays plain text underneath.
                  </h3>
                  <p className="mt-3.5 text-[15.5px] leading-[1.62] text-[var(--dm-ink-secondary)]">
                    Write in a calm block-based editor backed by a fixed-point CommonMark/GFM
                    and HTML5 embed codec. Split long entries into reorderable pages, record
                    voice memos with optional BYOK transcription, sketch directly inline, and
                    connect ideas with <code className="font-mono text-[13.5px] text-[var(--dm-accent-ink)]">[[Backlinks]]</code> and
                    an interactive force-directed Knowledge Graph.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      'Multi-page entries',
                      'Voice + Waveform',
                      'Freehand sketching',
                      '7 YAML prompt packs',
                      '[[Backlinks]] graph',
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface-elevated)] px-3 py-1 text-[12px] font-medium text-[var(--dm-ink-secondary)]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-5 shadow-[var(--dm-card-shadow)]">
                    <div className="flex items-center justify-between border-b border-[var(--dm-hairline)] pb-3 text-[11.5px] text-[var(--dm-ink-tertiary)]">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <FileCode2 className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        entry-2026-12-26.md
                      </span>
                      <span>Fixed-point codec</span>
                    </div>

                    <pre className="mt-3.5 overflow-x-auto font-mono text-[12px] leading-[1.7] text-[var(--dm-ink-secondary)]">
                      <code>
                        <span className="text-[var(--dm-ink)] font-medium"># Morning Canal Walk</span>
                        {'\n'}
                        {'Left the phone on airplane mode.\n'}
                        {'Linked to '}
                        <span className="text-[var(--dm-accent-ink)]">[[Quiet Mornings]]</span>
                        {'\n\n'}
                        <span className="text-[var(--dm-accent-ink)]">{'<dm-album'}</span>
                        {' cols="2" ids="p1,p2" '}
                        <span className="text-[var(--dm-accent-ink)]">{'/>'}</span>
                        {'\n'}
                        <span className="text-[var(--dm-accent-ink)]">{'<audio'}</span>
                        {' src="media/memo.m4a" '}
                        <span className="text-[var(--dm-accent-ink)]">{'/>'}</span>
                        {'\n'}
                        <span className="text-[var(--dm-accent-ink)]">{'<figure'}</span>
                        {' data-type="drawing" '}
                        <span className="text-[var(--dm-accent-ink)]">{'/>'}</span>
                      </code>
                    </pre>

                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--dm-hairline)] pt-3.5 text-[11.5px] text-[var(--dm-ink-secondary)]">
                      <div className="flex items-center gap-1.5">
                        <Mic className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        <span>Voice Journal</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <PenTool className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        <span>PNG Sketch</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Network className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        <span>Backlinks</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Chapter 2: Automatic Context & Reflection (2-column bento) */}
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-6 sm:p-8">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--dm-accent-ink)] uppercase">
                    Automatic Context
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--dm-ink)]">
                    Weather, Footprint Map &amp; photo EXIF—zero API keys.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[var(--dm-ink-secondary)]">
                    Current and historical weather come from Open-Meteo, geocoding and
                    your Footprint Map run on OpenStreetMap / Nominatim, and imported
                    photos automatically extract EXIF GPS and capture dates.
                  </p>
                </div>

                {/* Minimalist Footprint Map Schematic */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-4">
                  <div className="relative h-36 overflow-hidden rounded-xl bg-[var(--dm-surface)]">
                    <svg
                      viewBox="0 0 360 150"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <path
                        d="M-10 38 Q 85 18, 175 56 T 370 42"
                        fill="none"
                        stroke="var(--dm-hairline-strong)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M-10 105 Q 110 80, 210 112 T 370 92"
                        fill="none"
                        stroke="var(--dm-hairline)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M92 -10 Q 112 72, 138 160"
                        fill="none"
                        stroke="var(--dm-hairline)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M250 -10 Q 238 70, 268 160"
                        fill="none"
                        stroke="var(--dm-hairline)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M96 58 C 145 48, 198 92, 256 64"
                        fill="none"
                        stroke="var(--dm-accent)"
                        strokeWidth="1.6"
                        strokeDasharray="3 4"
                        strokeOpacity="0.65"
                      />
                      {[
                        { cx: 96, cy: 58, r: 5 },
                        { cx: 184, cy: 84, r: 4.5 },
                        { cx: 256, cy: 64, r: 6 },
                      ].map((pin, idx) => (
                        <g key={idx}>
                          <circle
                            cx={pin.cx}
                            cy={pin.cy}
                            r={pin.r + 7}
                            fill="var(--dm-accent)"
                            fillOpacity="0.14"
                          />
                          <circle
                            cx={pin.cx}
                            cy={pin.cy}
                            r={pin.r}
                            fill="var(--dm-accent)"
                          />
                        </g>
                      ))}
                    </svg>

                    <div className="liquid-glass absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-xl px-3 py-1.5 text-[11.5px]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--dm-ink)]">
                        <MapPin className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        OpenStreetMap · EXIF GPS
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--dm-ink-secondary)]">
                        <CloudSun className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        14°C Open-Meteo
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="flex h-full flex-col justify-between rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-6 sm:p-8">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--dm-accent-ink)] uppercase">
                    Reflection &amp; Rhythm
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--dm-ink)]">
                    Dual mood tracking, streaks &amp; “On This Day”.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[var(--dm-ink-secondary)]">
                    Log a 1–5 mood score alongside 48 curated feelings, activities, weather,
                    and people tags. Revisit past years with On This Day throwbacks,
                    activity heatmaps, and mood trend charts.
                  </p>
                </div>

                {/* Activity Heatmap + On This Day Preview */}
                <div className="mt-6 space-y-3 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-4">
                  <div className="flex items-center justify-between text-[11.5px] text-[var(--dm-ink-tertiary)]">
                    <span className="font-medium text-[var(--dm-ink-secondary)]">
                      Writing Consistency
                    </span>
                    <span>Last 4 weeks</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
                    {HEATMAP_LEVELS.map((level, i) => {
                      const opacity =
                        level === 0
                          ? 0.08
                          : level === 1
                            ? 0.25
                            : level === 2
                              ? 0.48
                              : level === 3
                                ? 0.72
                                : 0.95;
                      return (
                        <div
                          key={i}
                          className="h-5 rounded-[6px]"
                          style={{
                            backgroundColor:
                              level === 0
                                ? 'var(--dm-ink-tertiary)'
                                : 'var(--dm-accent)',
                            opacity,
                          }}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-3 py-2 text-[12px]">
                    <span className="font-medium text-[var(--dm-ink)]">
                      On This Day · Dec 26
                    </span>
                    <span className="text-[var(--dm-accent-ink)]">
                      2024 · 2025
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Chapter 3: Offline Search, BYOK AI & Local HTTP MCP Server */}
          <Reveal>
            <div className="overflow-hidden rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-6 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--dm-accent-ink)] uppercase">
                      Search, BYOK AI &amp; Local MCP
                    </p>
                    <h3 className="mt-2.5 text-[24px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--dm-ink)] sm:text-[28px]">
                      Offline FTS5 + semantic search, optional BYOK AI, and a local MCP server.
                    </h3>
                    <p className="mt-3.5 text-[15.5px] leading-[1.62] text-[var(--dm-ink-secondary)]">
                      Combine instant SQLite FTS5 keyword search with local{' '}
                      <code className="font-mono text-[13.5px]">sqlite-vec</code> semantic
                      vectors and Reciprocal Rank Fusion. Bring your own API key—or local
                      Ollama—for multi-turn journal reflection with inline citations, or
                      connect external AI clients over localhost MCP.
                    </p>
                  </div>

                  {/* Interactive Search Mode Switcher */}
                  <div className="mt-6 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dm-hairline)] pb-3">
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--dm-ink)]">
                        <Search className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                        Offline Search Mode
                      </span>
                      <div className="inline-flex rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-0.5 text-[11.5px]">
                        {(
                          [
                            ['keyword', 'FTS5'],
                            ['hybrid', 'Hybrid RRF'],
                            ['semantic', 'Semantic'],
                          ] as const
                        ).map(([id, label]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setSearchMode(id)}
                            className={`rounded-full px-2.5 py-0.5 font-medium transition-colors cursor-pointer ${
                              searchMode === id
                                ? 'bg-[var(--dm-surface-elevated)] text-[var(--dm-ink)] shadow-xs'
                                : 'text-[var(--dm-ink-tertiary)] hover:text-[var(--dm-ink)]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      {SEARCH_RESULTS[searchMode].map((hit) => (
                        <div
                          key={hit.title}
                          className="flex items-start justify-between gap-3 rounded-xl bg-[var(--dm-surface)] px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-serif text-[14px] font-semibold text-[var(--dm-ink)]">
                              {hit.title}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-[var(--dm-ink-secondary)]">
                              {hit.match}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-[var(--dm-accent-ink)]">
                            {hit.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: BYOK AI Providers + Local MCP Server Card */}
                <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                  <div className="rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-5">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--dm-ink)]">
                      <Sparkles className="h-4 w-4 text-[var(--dm-accent-ink)]" />
                      <span>BYOK AI Journal Assistant</span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--dm-ink-secondary)]">
                      Persisted sessions, user memories, clickable entry citations, and
                      one-tap Weekly or Monthly reflections. Keys stay exclusively in{' '}
                      <code className="font-mono text-[12px]">flutter_secure_storage</code>.
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {['Gemini', 'OpenAI', 'Anthropic', 'Local Ollama'].map((provider) => (
                        <span
                          key={provider}
                          className="rounded-full border border-[var(--dm-accent-border)] bg-[var(--dm-accent-soft)] px-3 py-1 text-[12px] font-medium text-[var(--dm-accent-ink)]"
                        >
                          {provider}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--dm-ink)]">
                        <Terminal className="h-4 w-4 text-[var(--dm-accent-ink)]" />
                        <span>Local HTTP MCP Server</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyMcp}
                        className="tactile inline-flex items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--dm-ink-secondary)] hover:text-[var(--dm-ink)] cursor-pointer"
                      >
                        {copiedMcp ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--dm-accent-ink)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy config
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-[var(--dm-ink-tertiary)]">
                      JSON-RPC 2.0 on <code className="font-mono">127.0.0.1:47821</code> · 7 read tools + 2 write-gated tools · Live audit log
                    </p>
                    <pre className="mt-3 overflow-x-auto rounded-xl bg-[var(--dm-surface)] p-3 font-mono text-[11.5px] leading-relaxed text-[var(--dm-ink-secondary)]">
                      <code>{MCP_SNIPPET}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Chapter 4: Client-Side E2EE Sync & Import / Export */}
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-6 sm:p-8">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--dm-accent-ink)] uppercase">
                    End-to-End Encrypted Sync
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--dm-ink)]">
                    Bring your own cloud. Keep the keys.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[var(--dm-ink-secondary)]">
                    Entries and content-addressed media blobs are encrypted on-device with
                    Argon2id (64 MiB) and AES-256-GCM before upload. Incremental sync handles
                    tombstones and creates non-destructive Conflict Copy pages.
                  </p>
                </div>

                {/* Architectural E2EE Flow */}
                <div className="mt-6 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-4">
                  <div className="flex items-center justify-between gap-2 text-center text-[11.5px]">
                    <div className="flex-1 rounded-xl bg-[var(--dm-surface)] px-2.5 py-2.5">
                      <Database className="mx-auto h-4 w-4 text-[var(--dm-ink)]" />
                      <div className="mt-1.5 font-semibold text-[var(--dm-ink)]">SQLite</div>
                      <div className="text-[10.5px] text-[var(--dm-ink-tertiary)]">Local</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--dm-ink-tertiary)]" />
                    <div className="flex-1 rounded-xl border border-[var(--dm-accent-border)] bg-[var(--dm-accent-soft)] px-2.5 py-2.5">
                      <Lock className="mx-auto h-4 w-4 text-[var(--dm-accent-ink)]" />
                      <div className="mt-1.5 font-semibold text-[var(--dm-accent-ink)]">
                        AES-256-GCM
                      </div>
                      <div className="text-[10.5px] text-[var(--dm-accent-ink)] opacity-80">
                        Argon2id
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--dm-ink-tertiary)]" />
                    <div className="flex-1 rounded-xl bg-[var(--dm-surface)] px-2.5 py-2.5">
                      <HardDrive className="mx-auto h-4 w-4 text-[var(--dm-ink)]" />
                      <div className="mt-1.5 font-semibold text-[var(--dm-ink)]">Your Cloud</div>
                      <div className="text-[10.5px] text-[var(--dm-ink-tertiary)]">Ciphertext</div>
                    </div>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {['Google Drive (appDataFolder)', 'S3 / Cloudflare R2', 'WebDAV / Nextcloud'].map(
                      (cloud) => (
                        <span
                          key={cloud}
                          className="rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--dm-ink-secondary)]"
                        >
                          {cloud}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="flex h-full flex-col justify-between rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-6 sm:p-8">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--dm-accent-ink)] uppercase">
                    Import &amp; Export
                  </p>
                  <h3 className="mt-2.5 text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--dm-ink)]">
                    Switch from Day One in minutes. Leave anytime.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[var(--dm-ink-secondary)]">
                    Stream-import Day One <code className="font-mono text-[13px]">.zip</code>{' '}
                    JSON exports with full metadata, weather, locations, and media rewriting—and
                    export your journal whenever you want in five open formats.
                  </p>
                </div>

                <div className="mt-6 space-y-2 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-4">
                  <div className="flex items-center justify-between rounded-xl border border-[var(--dm-accent-border)] bg-[var(--dm-accent-soft)] px-3 py-2 text-[12.5px]">
                    <span className="inline-flex items-center gap-2 font-semibold text-[var(--dm-accent-ink)]">
                      <FileArchive className="h-3.5 w-3.5" />
                      Day One .zip Importer
                    </span>
                    <span className="text-[11px] font-medium text-[var(--dm-accent-ink)]">
                      Idempotent
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
                    {EXPORT_FORMATS.map((fmt) => (
                      <div
                        key={fmt.name}
                        className="flex items-start gap-2 rounded-xl bg-[var(--dm-surface)] px-3 py-2"
                      >
                        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--dm-ink-tertiary)]" />
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-semibold text-[var(--dm-ink)]">
                            {fmt.name}
                          </div>
                          <div className="truncate text-[11px] text-[var(--dm-ink-tertiary)]">
                            {fmt.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
