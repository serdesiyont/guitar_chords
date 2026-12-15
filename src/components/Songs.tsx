import { Check, Clock, Music, Play, Square, Target, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { click, playNotes, setVolume, startMetronome } from '@/lib/audio'
import { TUNING } from '@/lib/chords'
import { NOTE_NAMES } from '@/lib/detect'
import { go } from '@/lib/hooks'
import { SCALES } from '@/lib/scales'
import { LEVELS, SONGS, songBars, type Song, type SongMark, type SongNote } from '@/lib/songs'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { chip, chipOff, chipOn } from './Library'

const sharp = (s: string) => s.replace('#', '♯').replace(/b$/, '♭')

export function Songs({ id }: { id?: string }) {
  const song = SONGS.find((s) => s.id === id) ?? SONGS[0]
  return (
    <section aria-labelledby="songs-title">
      <h1 id="songs-title" className="font-display text-4xl font-bold sm:text-5xl">Songs</h1>
      <p className="mt-1 text-ink-2">Melodies to pick note by note. The tab shows string and fret, the arrows show pick direction, and each one names the scale it lives in.</p>

      <div className="mt-5 space-y-3">
        {LEVELS.map((l) => (
          <div key={l} className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4" role="group" aria-label={`${l} songs`}>
            <span className="w-24 shrink-0 text-sm font-medium text-ink-2">{l}</span>
            {SONGS.filter((s) => s.level === l).map((s) => (
              <button key={s.id} className={cn(chip, song.id === s.id ? chipOn : chipOff)} aria-pressed={song.id === s.id} onClick={() => go('songs', s.id)}>
                {s.title}
              </button>
            ))}
          </div>
        ))}
      </div>

      <SongPlayer key={song.id} song={song} />
    </section>
  )
}

function SongPlayer({ song }: { song: Song }) {
  const { settings } = useStore()
  const bars = useMemo(() => songBars(song, TUNING), [song])
  const notes = bars.flat()
  const [bpm, setBpm] = useState(song.bpm)
  const [clickOn, setClickOn] = useState(true)
  const [tick, setTick] = useState<number | null>(null)
  const stopRef = useRef<(() => void) | null>(null)
  const activeBar = useRef<HTMLDivElement>(null)
  const full = song.beats * song.sub
  const end = notes[notes.length - 1].at + notes[notes.length - 1].dur
  const running = tick !== null

  const scale = SCALES.find((s) => s.id === song.scale)!
  const names = scale.steps.map((x) => NOTE_NAMES[(song.root + x) % 12])
  const borrowed = [...new Set(notes.filter((n) => n.midi != null && !scale.steps.includes((n.midi - song.root + 12) % 12)).map((n) => sharp(n.name.slice(0, -1))))]
  const on = (n: SongNote) => tick != null && n.midi != null && tick >= n.at && tick < n.at + n.dur
  const barNow = tick == null ? -1 : bars.findIndex((b) => b.some(on))

  const stop = () => {
    stopRef.current?.()
    stopRef.current = null
    setTick(null)
  }
  useEffect(() => () => stopRef.current?.(), [])

  // Keep the note being played on screen during long songs.
  useEffect(() => {
    activeBar.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [barNow])

  const start = () => {
    setVolume(settings.volume)
    const byTick = new Map(notes.filter((n) => n.midi != null).map((n) => [n.at, n]))
    const sec = 60 / bpm / song.sub
    setTick(0)
    // One metronome tick per grid tick. Bar 0 is a clicked count-in; notes are damped at their written length.
    stopRef.current = startMetronome(bpm * song.sub, full, (k) => (k >= end ? stop() : setTick(k)), false, (k, t) => {
      if (k % song.sub === 0 && k < end && (clickOn || k < full)) click(t, k % full === 0)
      const n = byTick.get(k)
      if (n) playNotes([n.midi!], 'strum', t, n.dur * sec + 0.05)
    })
  }

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-rule bg-card shadow-envelope">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-5">
        <div>
          <h2 className="font-display text-3xl font-bold">{song.title}</h2>
          <p className="mt-0.5 text-sm font-medium text-ink-2">
            {song.by} · {song.level} · {song.meter} · {song.pos ? `Position ${song.pos}` : 'Open position'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="lg" variant="outline" className="h-12 text-base" onClick={() => go('scales', scale.id, NOTE_NAMES[song.root])}>
            <Music /> Scale
          </Button>
          <Button size="lg" variant="outline" className="h-12 text-base" onClick={() => go('practice', 'song', song.id)}>
            <Target /> Practice
          </Button>
          <Button size="lg" className="h-12 text-base" onClick={running ? stop : start}>
            {running ? <><Square /> Stop</> : <><Play /> Play</>}
          </Button>
        </div>
      </div>
      <p className="px-4 pt-2 font-display text-base font-semibold tracking-[0.08em] sm:px-5">
        {NOTE_NAMES[song.root]} {scale.name} <span className="ml-2 font-medium text-ink-2">{names.join('  ')}</span>
        {borrowed.length > 0 && <span className="ml-2 font-medium text-ink-2">plus {borrowed.join(' ')}</span>}
      </p>
      {song.note && <p className="px-4 pt-1 text-sm text-ink-2 sm:px-5">{song.note}</p>}
      <div className="perf tear mt-3" />

      <p className="px-4 pt-4 text-sm font-medium text-ink-2 sm:px-5" aria-live="polite">
        {!running ? 'Top line is the thin high E string. Numbers are frets; ↓ down pick, ↑ up pick.' : tick! < full ? `Count-in · ${Math.floor(tick! / song.sub) + 1}` : `Bar ${Math.floor(tick! / full)} of ${bars.length - (bars[0].reduce((a, n) => a + n.dur, 0) < full ? 1 : 0)}`}
      </p>
      <div className="flex flex-wrap px-3 py-4 sm:px-4">
        {bars.map((b, i) => (
          <div key={i} ref={i === barNow ? activeBar : undefined} className="-mr-px max-w-full scroll-my-24">
            <TabBar bar={b} sub={song.sub} index={i} on={on} />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 border-t border-rule px-4 py-4 sm:px-5">
        <Label htmlFor="song-bpm" className="w-20 shrink-0 font-display text-lg font-bold">{bpm} bpm</Label>
        <Slider id="song-bpm" min={30} max={200} step={2} value={[bpm]} onValueChange={([v]) => setBpm(v)} disabled={running} aria-label="Tempo" />
        <Label className="shrink-0 gap-2 text-sm font-medium">
          <Switch checked={clickOn} onCheckedChange={setClickOn} disabled={running} /> Click
        </Label>
      </div>
    </div>
  )
}

const PAD = 8, Y0 = 28, DY = 12
const MARK_ICON = { hit: Check, off: Clock, miss: X }
const MARK_CLASS = { hit: 'text-hit', off: 'text-ink-2', miss: 'text-miss' }
const MARK_SAY = { hit: 'clean', off: 'right note, off the beat', miss: 'missed or wrong note' }

/** One bar of tab: high E on top, notes spaced by length, pick direction above (or a graded mark) and note name below. */
export function TabBar({ bar, sub, index, on, mark }: { bar: SongNote[]; sub: number; index: number; on: (n: SongNote) => boolean; mark?: (n: SongNote) => SongMark | null | undefined }) {
  const tw = sub === 1 ? 44 : 24
  const len = bar.reduce((a, n) => a + n.dur, 0)
  const W = PAD * 2 + len * tw
  const H = Y0 + 5 * DY + 26
  const start = bar[0].at
  const say = (n: SongNote) => (n.spot ? `${n.name}, string ${6 - n.spot.string}, ${n.spot.fret ? `fret ${n.spot.fret}` : 'open'}, ${n.pick === 'D' ? 'down' : 'up'}${mark?.(n) ? `, ${MARK_SAY[mark(n)!]}` : ''}` : 'rest')
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bar ${index + 1}: ${bar.map(say).join('; ')}`} className="block h-auto max-w-full select-none">
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} x2={W} y1={Y0 + i * DY} y2={Y0 + i * DY} className="stroke-rule" strokeWidth={1} />)}
      {[0.5, W - 0.5].map((x) => <line key={x} x1={x} x2={x} y1={Y0} y2={Y0 + 5 * DY} className="stroke-ink-2" strokeWidth={1} />)}
      {bar.map((n) => {
        const x = PAD + (n.at - start) * tw + tw / 2
        if (!n.spot) return <text key={n.at} x={x} y={H - 6} textAnchor="middle" className="fill-ink-2 font-display text-[12px]">rest</text>
        const y = Y0 + (5 - n.spot.string) * DY
        const lit = on(n)
        const m = mark?.(n)
        const Icon = m && MARK_ICON[m]
        return (
          <g key={n.at}>
            {Icon ? (
              <Icon x={x - 7} y={2} width={14} height={14} strokeWidth={3} className={MARK_CLASS[m]} />
            ) : (
              <text x={x} y={14} textAnchor="middle" className={cn('font-display text-[14px] font-bold', lit ? 'fill-ink' : 'fill-ink-2')}>{n.pick === 'D' ? '↓' : '↑'}</text>
            )}
            <rect x={x - 9} y={y - 7} width={18} height={14} rx={3} className={lit ? 'fill-ink' : 'fill-card'} />
            <text x={x} y={y + 4.5} textAnchor="middle" className={cn('font-display text-[12px] font-bold', lit ? 'fill-paper' : 'fill-ink')}>{n.spot.fret}</text>
            <text x={x} y={H - 6} textAnchor="middle" className={cn('font-display text-[12px] font-semibold', lit ? 'fill-ink' : 'fill-ink-2')}>{sharp(n.name.slice(0, -1))}</text>
          </g>
        )
      })}
    </svg>
  )
}
