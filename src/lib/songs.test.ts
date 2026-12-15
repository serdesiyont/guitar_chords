// Self-check: `node src/lib/songs.test.ts`
import assert from 'node:assert/strict'
import { SCALES } from './scales.ts'
import { SONGS, fingering, gradeNotes, noteMidi, songBars } from './songs.ts'

const TUNING = [40, 45, 50, 55, 59, 64]

assert.equal(noteMidi('C4'), 60)
assert.equal(noteMidi('F#3'), 54)
assert.equal(noteMidi('Bb3'), 58)
assert.deepEqual(fingering(TUNING, 64, 0), { string: 5, fret: 0 }) // E4: open high E
assert.deepEqual(fingering(TUNING, 64, 5), { string: 4, fret: 5 }) // E4 in fifth position: B string
assert.equal(fingering(TUNING, 76, 0), null)

assert.equal(new Set(SONGS.map((s) => s.id)).size, SONGS.length)
for (const s of SONGS) {
  const full = s.beats * s.sub
  const bars = songBars(s, TUNING)
  const lens = bars.map((b) => b.reduce((a, n) => a + n.dur, 0))
  // Only a pickup (first) or final bar may be short; nothing may overflow.
  lens.forEach((l, i) => assert.ok(i === 0 || i === lens.length - 1 ? l <= full : l === full, `${s.id} bar ${i}: ${l}/${full}`))
  const scale = SCALES.find((x) => x.id === s.scale)
  assert.ok(scale, s.id)
  for (const n of bars.flat()) {
    if (n.midi == null) continue
    assert.ok(n.spot, `${s.id}: ${n.name} unreachable in position ${s.pos}`)
    // Original studies stay inside their scale; songs may borrow notes.
    if (s.by === 'Original study') assert.ok(scale.steps.includes((n.midi - s.root + 12) % 12), `${s.id}: ${n.name}`)
  }
  // First full bar starts right after the count-in bar.
  assert.equal(bars[lens[0] < full ? 1 : 0][0].at, full, s.id)
}

// Ode to Joy bar 4, E4*3 D4 D4*4: the eighth after a dotted quarter is an up pick.
assert.deepEqual(songBars(SONGS.find((s) => s.id === 'ode')!, TUNING)[3].map((n) => n.pick), ['D', 'U', 'D'])
// Pickup sits at the end of the count-in bar.
assert.equal(songBars(SONGS.find((s) => s.id === 'fur-elise')!, TUNING)[0][0].at, 4)
// Timed grading: on time and in tune, right note but late, wrong note, nothing, a skipped note while the last E still rings (and the next note comes a touch early).
const notes = [0, 1, 2, 3, 4].map((i) => ({ pc: 4, t: i, len: 0.5 }))
const heard = [{ t: 0.1, pc: 4 }, { t: 1.2, pc: 4 }, { t: 2.1, pc: 5 }, { t: 3.9, pc: 4 }, { t: 4.1, pc: 4 }]
assert.deepEqual(gradeNotes(notes, [0.03, 1.2, 2.0, 3.6, 4.49], heard, 0.08), ['hit', 'off', 'miss', 'miss', 'miss'])
console.log('songs ok')
