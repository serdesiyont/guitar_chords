import { Hand, Play, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { click, setVolume, startMetronome } from '@/lib/audio'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { chip, chipOff, chipOn } from './Library'

// beats per bar × ticks per beat; compound meters count dotted-quarter beats with soft eighth ticks between.
const METERS = [
  { id: '2/4', beats: 2, sub: 1 },
  { id: '3/4', beats: 3, sub: 1 },
  { id: '4/4', beats: 4, sub: 1 },
  { id: '5/4', beats: 5, sub: 1 },
  { id: '6/8', beats: 2, sub: 3 },
  { id: '12/8', beats: 4, sub: 3 },
]
const MIN = 30, MAX = 240
const MARKINGS: [number, string][] = [[200, 'Prestissimo'], [168, 'Presto'], [120, 'Allegro'], [108, 'Moderato'], [76, 'Andante'], [66, 'Adagio'], [60, 'Larghetto'], [0, 'Largo']]
const clamp = (v: number) => Math.min(MAX, Math.max(MIN, Math.round(v)))

export function Metronome() {
  const { settings } = useStore()
  const [bpm, setBpm] = useState(80)
  const [meterId, setMeterId] = useState('4/4')
  const [on, setOn] = useState(false)
  const [tick, setTick] = useState<number | null>(null)
  const taps = useRef<number[]>([])
  const m = METERS.find((x) => x.id === meterId)!
  const ticks = m.beats * m.sub

  // Restarts on any change, so tempo and meter can be moved while it plays.
  useEffect(() => {
    if (!on) return
    setVolume(settings.volume)
    return startMetronome(bpm * m.sub, ticks, (b) => setTick(b % ticks), false, (b, t) => click(t, b % ticks === 0, b % m.sub !== 0))
  }, [on, bpm, m, ticks, settings.volume])

  // Average of the last few taps; a pause over 2 s starts a fresh count.
  const tap = () => {
    const now = performance.now()
    const prev = taps.current
    const t = prev.length && now - prev[prev.length - 1] > 2000 ? [now] : [...prev, now].slice(-5)
    taps.current = t
    if (t.length > 1) setBpm(clamp((60000 * (t.length - 1)) / (t[t.length - 1] - t[0])))
  }

  const step = (d: number) => (
    <Button variant="outline" className="h-12 w-12 shrink-0 font-display text-lg font-semibold" aria-label={`${d > 0 ? 'Faster' : 'Slower'} by ${Math.abs(d)}`} onClick={() => setBpm(clamp(bpm + d))}>
      {d > 0 ? '+' : '−'}{Math.abs(d)}
    </Button>
  )

  return (
    <section aria-labelledby="metro-title">
      <h1 id="metro-title" className="font-display text-4xl font-bold sm:text-5xl">Metronome</h1>
      <p className="mt-1 text-ink-2">Keep time for anything you practise. Set the tempo by hand or tap it in.</p>

      <div className="mt-6 rounded-xl border border-rule bg-card p-4 shadow-envelope sm:p-6">
        <div className="text-center">
          <p className="font-display text-display leading-none font-bold sm:text-display-lg" aria-live="polite">
            {bpm}
            <span className="sr-only"> beats per minute</span>
          </p>
          <p className="mt-1 text-lg font-medium text-ink-2">bpm · {MARKINGS.find(([min]) => bpm >= min)![1]}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {step(-5)}
          {step(-1)}
          <Slider className="order-last mt-3 basis-full sm:order-none sm:mx-2 sm:mt-0 sm:basis-0 sm:grow" min={MIN} max={MAX} step={1} value={[bpm]} onValueChange={([v]) => setBpm(v)} aria-label="Tempo" />
          {step(1)}
          {step(5)}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-1.5" role="group" aria-label="Time signature">
          {METERS.map((x) => (
            <button key={x.id} className={cn(chip, 'min-w-14 font-display text-base font-semibold', meterId === x.id ? chipOn : chipOff)} aria-pressed={meterId === x.id} onClick={() => setMeterId(x.id)}>
              {x.id}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2" aria-hidden>
          {Array.from({ length: ticks }, (_, i) => (
            <span
              key={i}
              className={cn(
                'rounded-full border-2 border-ink transition-colors duration-75',
                i % m.sub === 0 ? 'size-7' : 'size-4 self-center',
                i > 0 && i % m.sub === 0 && m.sub > 1 && 'ml-3',
                on && tick === i ? 'bg-ink' : 'bg-transparent',
              )}
            />
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-2 border-t border-rule pt-4">
          <Button size="lg" variant="outline" className="h-12 text-base sm:px-8" onClick={tap}>
            <Hand /> Tap tempo
          </Button>
          <Button size="lg" className="h-12 text-base sm:px-8" onClick={() => setOn(!on)}>
            {on ? <><Square /> Stop</> : <><Play /> Start</>}
          </Button>
        </div>
      </div>
    </section>
  )
}
