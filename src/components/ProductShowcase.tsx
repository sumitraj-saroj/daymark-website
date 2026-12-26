import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  CloudSun,
  Compass,
  FileText,
  Hash,
  Image as ImageIcon,
  Link2,
  MapPin,
  Mic,
  Network,
  Pause,
  PenTool,
  Play,
  Plus,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';

type ShowcaseMode = 'stream' | 'editor' | 'graph';

interface SampleEntry {
  id: string;
  day: string;
  weekday: string;
  title: string;
  snippet: string;
  journal: string;
  journalDot: string;
  weather: string;
  place: string;
  mood: string;
  tag: string;
  starred?: boolean;
  body: string[];
  backlink: string;
}

const SAMPLE_ENTRIES: SampleEntry[] = [
  {
    id: 'quiet-morning',
    day: '26',
    weekday: 'SAT',
    title: 'Quiet walk along the canal before rain',
    snippet:
      'Left the phone on airplane mode for an hour. The cedar trees smelled sharp after the fog lifted.',
    journal: 'Personal',
    journalDot: '#2B6A58',
    weather: '14°C Overcast',
    place: 'Shimogyo Ward',
    mood: 'Calm',
    tag: 'mornings',
    starred: true,
    body: [
      'Left the phone on airplane mode for an hour and walked south along the stone embankment. The cedar trees smelled sharp after the morning fog lifted.',
      'Noticed how much clearer weekly reflection feels when the writing surface stays out of the way. Tied today’s notes back to ',
    ],
    backlink: 'Quiet Mornings',
  },
  {
    id: 'book-notes',
    day: '24',
    weekday: 'THU',
    title: 'Notes on slow tools and durable files',
    snippet:
      'Anything worth keeping for twenty years should live in plain Markdown and SQLite—never behind a subscription.',
    journal: 'Field Notes',
    journalDot: '#3B6EA5',
    weather: '17°C Clear',
    place: 'Home Study',
    mood: 'Focused',
    tag: 'craft',
    body: [
      'Anything worth keeping for twenty years should live in plain Markdown and SQLite—never trapped behind a subscription or a proprietary cloud format.',
      'Exported an archive to Obsidian Markdown and a typeset PDF book to verify every photo and wikilink round-trips cleanly. Linked from ',
    ],
    backlink: 'Reading List',
  },
  {
    id: 'sunday-sketch',
    day: '19',
    weekday: 'SAT',
    title: 'Evening rain & kitchen table sketch',
    snippet:
      'Recorded a two-minute voice note while the kettle boiled, then sketched the window shadows.',
    journal: 'Personal',
    journalDot: '#2B6A58',
    weather: '12°C Light Rain',
    place: 'Home',
    mood: 'Grateful',
    tag: 'reflections',
    body: [
      'Recorded a two-minute voice note while the kettle boiled, then sketched the window shadows directly inside the entry.',
      'Looking back at On This Day from two years ago made the whole season click into place. Connected to ',
    ],
    backlink: 'Weekly Review',
  },
];

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  entries: number;
  excerpt: string;
  connectedTo: string[];
}

const GRAPH_NODES: GraphNode[] = [
  {
    id: 'quiet-mornings',
    label: 'Quiet Mornings',
    x: 260,
    y: 130,
    entries: 14,
    excerpt: 'Recurring notes on early walks, offline hours, and unhurried starts.',
    connectedTo: ['canal-walk', 'weekly-review', 'reading-list'],
  },
  {
    id: 'canal-walk',
    label: 'Canal Walk',
    x: 112,
    y: 86,
    entries: 5,
    excerpt: 'Dec 26 · 14°C Overcast · Tagged #mornings with 3 photos.',
    connectedTo: ['quiet-mornings', 'field-sketches'],
  },
  {
    id: 'reading-list',
    label: 'Reading List',
    x: 422,
    y: 84,
    entries: 19,
    excerpt: 'Books, marginalia, and durable software notes across 2025–2026.',
    connectedTo: ['quiet-mornings', 'weekly-review'],
  },
  {
    id: 'weekly-review',
    label: 'Weekly Review',
    x: 378,
    y: 214,
    entries: 32,
    excerpt: 'Sunday prompts, mood trend check-ins, and carry-over intentions.',
    connectedTo: ['quiet-mornings', 'reading-list', 'field-sketches'],
  },
  {
    id: 'field-sketches',
    label: 'Field Sketches',
    x: 138,
    y: 216,
    entries: 9,
    excerpt: 'Freehand drawings and voice memos captured on the move.',
    connectedTo: ['canal-walk', 'weekly-review'],
  },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ['quiet-mornings', 'canal-walk'],
  ['quiet-mornings', 'reading-list'],
  ['quiet-mornings', 'weekly-review'],
  ['canal-walk', 'field-sketches'],
  ['weekly-review', 'field-sketches'],
  ['reading-list', 'weekly-review'],
];

const MODES: Array<{ id: ShowcaseMode; label: string; icon: typeof BookOpen }> = [
  { id: 'stream', label: 'Journal Stream', icon: BookOpen },
  { id: 'editor', label: 'Block Editor', icon: FileText },
  { id: 'graph', label: 'Knowledge Graph', icon: Network },
];

const WAVEFORM_BARS = [
  28, 46, 72, 54, 88, 64, 40, 76, 94, 58, 42, 68, 84, 48, 36, 62, 78, 52, 34, 44,
  70, 56, 38, 26,
];

export function ProductShowcase() {
  const [mode, setMode] = useState<ShowcaseMode>('stream');
  const [selectedEntryId, setSelectedEntryId] = useState<string>(SAMPLE_ENTRIES[0].id);
  const [activePage, setActivePage] = useState<0 | 1>(0);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: false,
  });
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string>('quiet-mornings');

  const selectedEntry =
    SAMPLE_ENTRIES.find((entry) => entry.id === selectedEntryId) ?? SAMPLE_ENTRIES[0];
  const activeNode =
    GRAPH_NODES.find((node) => node.id === activeNodeId) ?? GRAPH_NODES[0];

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="mx-auto mt-14 max-w-5xl sm:mt-16">
      {/* Segmented View Switcher */}
      <div className="mb-7 flex justify-center">
        <div
          role="tablist"
          aria-label="Preview Daymark views"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-1"
        >
          {MODES.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`tactile inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] cursor-pointer ${
                  active
                    ? 'bg-[var(--dm-surface-elevated)] text-[var(--dm-ink)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]'
                    : 'text-[var(--dm-ink-secondary)] hover:text-[var(--dm-ink)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Showcase Stage: Linux Desktop Window + Side-by-Side Android Phone Companion */}
      <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-[minmax(0,1fr)_224px]">
        {/* Desktop Window Frame */}
        <div className="overflow-hidden rounded-[26px] border border-[var(--dm-hairline-strong)] bg-[var(--dm-surface)] shadow-[var(--dm-card-shadow)]">
          {/* Subtle Desktop Titlebar */}
          <div className="flex h-11 items-center justify-between border-b border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--dm-hairline-strong)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--dm-hairline-strong)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--dm-hairline-strong)]" />
              <span className="ml-2 text-[12px] font-medium text-[var(--dm-ink-tertiary)]">
                Daymark — Linux Desktop
              </span>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--dm-ink-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--dm-accent)]" />
                Local SQLite · E2EE Synced
              </span>
              <span className="font-mono text-[11px] text-[var(--dm-ink-tertiary)]">
                Ctrl+K
              </span>
            </div>
          </div>

          {/* Window Body */}
          <div className="min-h-[430px] bg-[var(--dm-canvas)] text-left sm:min-h-[460px]">
            {mode === 'stream' && (
              <div className="grid min-h-[430px] grid-cols-1 md:grid-cols-12 sm:min-h-[460px]">
                {/* Floating Inset Sidebar */}
                <aside className="hidden border-r border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-3 md:col-span-3 md:flex md:flex-col md:justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-xl bg-[var(--dm-surface-elevated)] px-3 py-2 text-[12px] text-[var(--dm-ink-tertiary)] border border-[var(--dm-hairline)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Search className="h-3.5 w-3.5" />
                        Search journal…
                      </span>
                      <span className="font-mono text-[10px]">⌘K</span>
                    </div>

                    <div className="space-y-0.5">
                      {[
                        { label: 'Journal', icon: BookOpen, active: true, count: '148' },
                        { label: 'Calendar', icon: Calendar, active: false },
                        { label: 'Explore', icon: Compass, active: false },
                        { label: 'Insights', icon: Sparkles, active: false },
                      ].map((nav) => {
                        const Icon = nav.icon;
                        return (
                          <div
                            key={nav.label}
                            className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-[13px] font-medium ${
                              nav.active
                                ? 'bg-[var(--dm-accent-soft)] text-[var(--dm-accent-ink)]'
                                : 'text-[var(--dm-ink-secondary)]'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                              {nav.label}
                            </span>
                            {nav.count && (
                              <span className="tabular-nums text-[11px] opacity-75">
                                {nav.count}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2">
                      <p className="px-2.5 text-[11px] font-semibold tracking-[0.04em] text-[var(--dm-ink-tertiary)] uppercase">
                        Journals
                      </p>
                      <div className="mt-1.5 space-y-1">
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-1 text-[12.5px] text-[var(--dm-ink-secondary)]">
                          <span className="h-2 w-2 rounded-full bg-[#2B6A58]" />
                          Personal
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-1 text-[12.5px] text-[var(--dm-ink-secondary)]">
                          <span className="h-2 w-2 rounded-full bg-[#3B6EA5]" />
                          Field Notes
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--dm-hairline)] bg-[var(--dm-surface-elevated)] p-2.5">
                    <p className="text-[11px] font-semibold text-[var(--dm-accent-ink)]">
                      On This Day
                    </p>
                    <p className="mt-0.5 text-[12px] text-[var(--dm-ink-secondary)]">
                      2 entries from Dec 26 in earlier years
                    </p>
                  </div>
                </aside>

                {/* Open Editorial Stream List */}
                <div className="border-b border-[var(--dm-hairline)] p-4 md:col-span-4 md:border-b-0 md:border-r">
                  <div className="mb-3 flex items-baseline justify-between border-b border-[var(--dm-hairline)] pb-2.5">
                    <h3 className="text-[17px] font-bold tracking-[-0.02em] text-[var(--dm-ink)]">
                      December 2026
                    </h3>
                    <span className="tabular-nums text-[12px] text-[var(--dm-ink-tertiary)]">
                      3 entries
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--dm-hairline)]">
                    {SAMPLE_ENTRIES.map((entry) => {
                      const isSelected = entry.id === selectedEntry.id;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => setSelectedEntryId(entry.id)}
                          className={`tactile flex w-full gap-3 rounded-xl px-2 py-3 text-left cursor-pointer ${
                            isSelected
                              ? 'bg-[var(--dm-accent-soft)]'
                              : 'hover:bg-[var(--dm-surface)]'
                          }`}
                        >
                          <div className="w-10 shrink-0 text-center">
                            <div className="tabular-nums text-[20px] font-bold leading-none text-[var(--dm-ink)]">
                              {entry.day}
                            </div>
                            <div
                              className={`mt-1 text-[10px] font-semibold tracking-[0.04em] ${
                                entry.day === '26'
                                  ? 'text-[var(--dm-accent-ink)]'
                                  : 'text-[var(--dm-ink-tertiary)]'
                              }`}
                            >
                              {entry.weekday}
                            </div>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-serif text-[15px] font-semibold leading-snug text-[var(--dm-ink)]">
                                {entry.title}
                              </p>
                              {entry.starred && (
                                <Star className="mt-0.5 h-3 w-3 shrink-0 fill-[var(--dm-accent)] text-[var(--dm-accent)]" />
                              )}
                            </div>
                            <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--dm-ink-secondary)]">
                              {entry.snippet}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--dm-ink-tertiary)]">
                              <span className="inline-flex items-center gap-1">
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: entry.journalDot }}
                                />
                                {entry.journal}
                              </span>
                              <span>{entry.weather}</span>
                              <span>#{entry.tag}</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Reading / Detail Pane */}
                <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-5">
                  <div>
                    <div className="flex items-center justify-between text-[12px] text-[var(--dm-ink-tertiary)]">
                      <span className="tabular-nums">
                        Saturday, Dec {selectedEntry.day}, 2026
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--dm-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--dm-ink-secondary)]">
                        {selectedEntry.mood}
                      </span>
                    </div>

                    <h4 className="mt-4 font-serif text-[23px] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--dm-ink)]">
                      {selectedEntry.title}
                    </h4>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--dm-ink-secondary)]">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-2.5 py-0.5">
                        <CloudSun className="h-3 w-3 text-[var(--dm-accent-ink)]" />
                        {selectedEntry.weather}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-2.5 py-0.5">
                        <MapPin className="h-3 w-3 text-[var(--dm-accent-ink)]" />
                        {selectedEntry.place}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-2.5 py-0.5">
                        <Hash className="h-3 w-3 text-[var(--dm-ink-tertiary)]" />
                        {selectedEntry.tag}
                      </span>
                    </div>

                    <div className="mt-5 space-y-3.5 font-serif text-[15.5px] leading-[1.68] text-[var(--dm-ink-secondary)]">
                      <p>{selectedEntry.body[0]}</p>
                      <p>
                        {selectedEntry.body[1]}
                        <button
                          type="button"
                          onClick={() => setMode('graph')}
                          className="tactile inline-flex items-center gap-1 rounded-md border border-[var(--dm-accent-border)] bg-[var(--dm-accent-soft)] px-1.5 py-0.5 font-sans text-[12.5px] font-medium text-[var(--dm-accent-ink)] cursor-pointer"
                        >
                          <Link2 className="h-3 w-3" />
                          {selectedEntry.backlink}
                        </button>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--dm-hairline)] pt-3.5 text-[11.5px] text-[var(--dm-ink-tertiary)]">
                    <span>Markdown + HTML5 embeds · 100% local</span>
                    <button
                      type="button"
                      onClick={() => setMode('editor')}
                      className="shrink-0 whitespace-nowrap font-medium text-[var(--dm-accent-ink)] hover:underline cursor-pointer"
                    >
                      Open in Editor →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {mode === 'editor' && (
              <div className="relative flex min-h-[430px] flex-col justify-between p-5 sm:min-h-[460px] sm:p-8">
                {/* Floating Liquid Glass Top Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium text-[var(--dm-ink-secondary)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--dm-accent)]" />
                      Saved locally
                    </span>
                    <div className="inline-flex rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-0.5 text-[12px]">
                      {(['Page 1 · Morning', 'Page 2 · Field Notes'] as const).map(
                        (label, idx) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setActivePage(idx as 0 | 1)}
                            className={`rounded-full px-2.5 py-0.5 font-medium transition-colors cursor-pointer ${
                              activePage === idx
                                ? 'bg-[var(--dm-surface-elevated)] text-[var(--dm-ink)] shadow-xs'
                                : 'text-[var(--dm-ink-tertiary)] hover:text-[var(--dm-ink)]'
                            }`}
                          >
                            {label}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  <span className="tabular-nums text-[12px] text-[var(--dm-ink-tertiary)]">
                    {activePage === 0 ? '142 words' : '86 words'}
                  </span>
                </div>

                {/* Editorial Writing Canvas */}
                <div className="mx-auto my-6 w-full max-w-2xl">
                  <p className="text-[12px] font-medium text-[var(--dm-ink-tertiary)]">
                    Saturday, December 26, 2026 · 7:42 AM
                  </p>

                  {activePage === 0 ? (
                    <>
                      <h4 className="mt-2 font-serif text-[26px] font-semibold tracking-[-0.025em] text-[var(--dm-ink)] sm:text-[30px]">
                        Quiet walk along the canal
                      </h4>
                      <p className="mt-3 font-serif text-[16px] leading-[1.68] text-[var(--dm-ink-secondary)]">
                        Blocks stay crisp and readable while storing clean CommonMark under the hood. Try toggling a checklist item or playing the inline voice memo below.
                      </p>

                      {/* Interactive Apple Checkboxes */}
                      <div className="mt-5 space-y-2">
                        {[
                          'Import previous five years from Day One .zip',
                          'Attach morning weather via Open-Meteo (zero API keys)',
                          'Link reflection to [[Quiet Mornings]]',
                        ].map((item, idx) => {
                          const checked = Boolean(checkedItems[idx]);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleCheck(idx)}
                              className="tactile flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left hover:bg-[var(--dm-surface)] cursor-pointer"
                            >
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  checked
                                    ? 'border-[var(--dm-accent)] bg-[var(--dm-accent)] text-white'
                                    : 'border-[var(--dm-hairline-strong)] bg-transparent'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" strokeWidth={2.8} />}
                              </span>
                              <span
                                className={`text-[14px] ${
                                  checked
                                    ? 'text-[var(--dm-ink-tertiary)] line-through'
                                    : 'text-[var(--dm-ink)]'
                                }`}
                              >
                                {item}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Inline Voice Journal Waveform Card */}
                      <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setIsPlayingVoice((p) => !p)}
                          aria-label={isPlayingVoice ? 'Pause voice memo' : 'Play voice memo'}
                          className="tactile flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--dm-accent)] text-white hover:bg-[var(--dm-accent-hover)] cursor-pointer"
                        >
                          {isPlayingVoice ? (
                            <Pause className="h-3.5 w-3.5" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5" />
                          )}
                        </button>
                        <div className="flex flex-1 items-center gap-[3px] h-7" aria-hidden="true">
                          {WAVEFORM_BARS.map((height, i) => (
                            <span
                              key={i}
                              className="w-1 rounded-full transition-all duration-300"
                              style={{
                                height: `${Math.max(18, isPlayingVoice ? ((height + i * 11) % 88) + 12 : height)}%`,
                                backgroundColor:
                                  i < (isPlayingVoice ? 14 : 9)
                                    ? 'var(--dm-accent)'
                                    : 'var(--dm-hairline-strong)',
                              }}
                            />
                          ))}
                        </div>
                        <span className="tabular-nums font-mono text-[11.5px] text-[var(--dm-ink-tertiary)]">
                          01:48
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <h4 className="mt-2 font-serif text-[26px] font-semibold tracking-[-0.025em] text-[var(--dm-ink)]">
                        Field Notes · Multi-Page Entry
                      </h4>
                      <p className="mt-3 font-serif text-[16px] leading-[1.68] text-[var(--dm-ink-secondary)]">
                        Long reflections can split into reorderable pages without fragmenting your timeline. Every page shares the entry’s date, weather, place, and tags.
                      </p>
                      <div className="mt-5 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-4 font-mono text-[12px] leading-relaxed text-[var(--dm-ink-secondary)]">
                        <div className="text-[var(--dm-ink-tertiary)]">
                          {'<!-- Stored as fixed-point CommonMark + HTML5 embeds -->'}
                        </div>
                        <div className="mt-1">
                          <span className="text-[var(--dm-accent-ink)]">{'<audio'}</span>{' '}
                          src=&quot;media/voice-0742.m4a&quot; data-transcript=&quot;true&quot;
                          <span className="text-[var(--dm-accent-ink)]">{' />'}</span>
                        </div>
                        <div>
                          Linked: <span className="text-[var(--dm-accent-ink)]">[[Quiet Mornings]]</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Floating Liquid Glass Formatting Bar */}
                <div className="flex justify-center">
                  <div className="liquid-glass inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] text-[var(--dm-ink-secondary)]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--dm-accent)] text-white">
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                    <span className="mx-1 h-4 w-px bg-[var(--dm-hairline)]" />
                    <span className="px-2 font-semibold text-[var(--dm-ink)]">H1</span>
                    <span className="px-2 font-bold">B</span>
                    <span className="px-2 italic font-serif">I</span>
                    <span className="mx-1 h-4 w-px bg-[var(--dm-hairline)]" />
                    <span className="inline-flex h-7 w-7 items-center justify-center">
                      <Link2 className="h-3.5 w-3.5" />
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center">
                      <ImageIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center">
                      <Mic className="h-3.5 w-3.5" />
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center">
                      <PenTool className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {mode === 'graph' && (
              <div className="flex min-h-[430px] flex-col justify-between p-5 sm:min-h-[460px] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--dm-ink)]">
                      [[Backlinks]] Knowledge Graph
                    </h4>
                    <p className="text-[12.5px] text-[var(--dm-ink-tertiary)]">
                      Select a node to inspect connected memories across journals.
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-3 py-1 text-[11.5px] font-medium text-[var(--dm-ink-secondary)]">
                    Filter: All Journals
                  </span>
                </div>

                <div className="my-2 flex flex-1 items-center justify-center">
                  <svg
                    viewBox="0 0 540 280"
                    className="h-[250px] w-full max-w-[540px] select-none"
                    role="img"
                    aria-label="Interactive Daymark backlinks knowledge graph"
                  >
                    {GRAPH_EDGES.map(([fromId, toId]) => {
                      const from = GRAPH_NODES.find((n) => n.id === fromId)!;
                      const to = GRAPH_NODES.find((n) => n.id === toId)!;
                      const highlighted =
                        fromId === activeNodeId || toId === activeNodeId;
                      return (
                        <line
                          key={`${fromId}-${toId}`}
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke={
                            highlighted
                              ? 'var(--dm-accent)'
                              : 'var(--dm-hairline-strong)'
                          }
                          strokeWidth={highlighted ? 1.8 : 1.1}
                          strokeOpacity={highlighted ? 0.85 : 0.6}
                          className="transition-all duration-200"
                        />
                      );
                    })}

                    {GRAPH_NODES.map((node) => {
                      const isSelected = node.id === activeNodeId;
                      const isConnected = activeNode.connectedTo.includes(node.id);
                      const r = isSelected ? 10 : isConnected ? 7.5 : 6;
                      return (
                        <g
                          key={node.id}
                          onClick={() => setActiveNodeId(node.id)}
                          className="cursor-pointer"
                        >
                          {isSelected && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={19}
                              fill="var(--dm-accent)"
                              fillOpacity={0.14}
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={r}
                            fill={
                              isSelected || isConnected
                                ? 'var(--dm-accent)'
                                : 'var(--dm-ink-tertiary)'
                            }
                            className="transition-all duration-200"
                          />
                          <text
                            x={node.x}
                            y={node.y + 26}
                            textAnchor="middle"
                            fill={
                              isSelected
                                ? 'var(--dm-ink)'
                                : 'var(--dm-ink-secondary)'
                            }
                            fontSize={isSelected ? '12.5' : '11.5'}
                            fontWeight={isSelected ? '600' : '500'}
                            fontFamily="var(--font-sans)"
                          >
                            {node.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Node Detail Bar */}
                <div className="flex flex-col gap-1.5 rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[12.5px] font-medium text-[var(--dm-accent-ink)]">
                        [[{activeNode.label}]]
                      </span>
                      <span className="tabular-nums text-[11.5px] text-[var(--dm-ink-tertiary)]">
                        {activeNode.entries} linked entries
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-[var(--dm-ink-secondary)]">
                      {activeNode.excerpt}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11.5px] font-medium text-[var(--dm-ink-tertiary)]">
                    {activeNode.connectedTo.length} connections
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Android Phone Companion Card (Desktop lg+, side-by-side with zero overlap) */}
        <div
          aria-hidden="true"
          className="hidden lg:block"
        >
          <div className="overflow-hidden rounded-[30px] border border-[var(--dm-hairline-strong)] bg-[var(--dm-canvas)] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between px-1.5 pb-2.5 text-[11px] font-semibold text-[var(--dm-ink)]">
              <span>Daymark</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--dm-accent)] text-white">
                <Plus className="h-3 w-3" />
              </span>
            </div>

            <div className="space-y-2.5 px-1">
              <div className="border-b border-[var(--dm-hairline)] pb-2">
                <div className="flex gap-2">
                  <div className="w-6 text-center">
                    <div className="tabular-nums text-[13px] font-bold leading-none text-[var(--dm-ink)]">
                      26
                    </div>
                    <div className="mt-0.5 text-[8px] font-semibold text-[var(--dm-accent-ink)]">
                      SAT
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[11.5px] font-semibold text-[var(--dm-ink)]">
                      Quiet walk along the canal
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-[var(--dm-ink-tertiary)]">
                      Left the phone on airplane mode for an hour…
                    </p>
                  </div>
                </div>
              </div>

              <div className="pb-1">
                <div className="flex gap-2">
                  <div className="w-6 text-center">
                    <div className="tabular-nums text-[13px] font-bold leading-none text-[var(--dm-ink)]">
                      24
                    </div>
                    <div className="mt-0.5 text-[8px] font-semibold text-[var(--dm-ink-tertiary)]">
                      THU
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[11.5px] font-semibold text-[var(--dm-ink)]">
                      Slow tools &amp; durable files
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-[var(--dm-ink-tertiary)]">
                      Plain Markdown and SQLite—never behind a paywall.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Android iOS-26-style Liquid Glass Floating Dock + Search Pill */}
            <div className="mt-3 flex items-center gap-1.5">
              <div className="liquid-glass flex flex-1 items-center justify-around rounded-full px-2 py-1.5">
                <span className="flex h-6 w-7 items-center justify-center rounded-full bg-[var(--dm-accent-soft)] text-[var(--dm-accent-ink)]">
                  <BookOpen className="h-3 w-3" />
                </span>
                <Calendar className="h-3 w-3 text-[var(--dm-ink-tertiary)]" />
                <Compass className="h-3 w-3 text-[var(--dm-ink-tertiary)]" />
                <Sparkles className="h-3 w-3 text-[var(--dm-ink-tertiary)]" />
              </div>
              <div className="liquid-glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--dm-ink-secondary)]">
                <Search className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
