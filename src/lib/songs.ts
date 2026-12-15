export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const
export type Level = (typeof LEVELS)[number]

export type Song = {
  id: string
  title: string
  by: string
  level: Level
  meter: string
  beats: number // counted beats per bar
  sub: number // ticks per beat; note lengths below are in ticks
  bpm: number // suggested tempo, in counted beats
  root: number // pitch class of the key
  scale: string // id in SCALES
  pos: number // hand position: fret the index finger sits at, 0 = open position
  // Bars split by |. A token is a sounding note (C4 = middle C, F#3, Bb3) or r for a rest, with *n for n ticks (default 1).
  notes: string
  note?: string
}

export const SONGS: Song[] = [
  { id: 'mary', title: 'Mary Had a Little Lamb', by: 'Traditional', level: 'Beginner', meter: '4/4', beats: 4, sub: 1, bpm: 100, root: 0, scale: 'major', pos: 0,
    notes: 'E4 D4 C4 D4 | E4 E4 E4*2 | D4 D4 D4*2 | E4 G4 G4*2 | E4 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4*4',
    note: 'Three notes on the top two strings. Every note is a down pick.' },
  { id: 'twinkle', title: 'Twinkle, Twinkle, Little Star', by: 'Traditional', level: 'Beginner', meter: '4/4', beats: 4, sub: 1, bpm: 90, root: 7, scale: 'major', pos: 0,
    notes: 'G3 G3 D4 D4 | E4 E4 D4*2 | C4 C4 B3 B3 | A3 A3 G3*2 | D4 D4 C4 C4 | B3 B3 A3*2 | D4 D4 C4 C4 | B3 B3 A3*2 | G3 G3 D4 D4 | E4 E4 D4*2 | C4 C4 B3 B3 | A3 A3 G3*2' },
  { id: 'ode', title: 'Ode to Joy', by: 'Beethoven', level: 'Beginner', meter: '4/4', beats: 4, sub: 2, bpm: 100, root: 0, scale: 'major', pos: 0,
    notes: 'E4*2 E4*2 F4*2 G4*2 | G4*2 F4*2 E4*2 D4*2 | C4*2 C4*2 D4*2 E4*2 | E4*3 D4 D4*4 | E4*2 E4*2 F4*2 G4*2 | G4*2 F4*2 E4*2 D4*2 | C4*2 C4*2 D4*2 E4*2 | D4*3 C4 C4*4',
    note: 'Watch the dotted rhythm in bars 4 and 8: the short note is an up pick.' },
  { id: 'canon', title: 'Canon in D (theme)', by: 'Pachelbel', level: 'Beginner', meter: '4/4', beats: 4, sub: 2, bpm: 60, root: 2, scale: 'major', pos: 0,
    notes: 'F#4*2 E4*2 D4*2 C#4*2 | B3*2 A3*2 B3*2 C#4*2 | D4*2 C#4*2 B3*2 A3*2 | G3*2 F#3*2 G3*2 E3*2 | D3 F#3 A3 G3 F#3 D3 F#3 E3 | D3 B2 D3 A3 G3 B3 A3 G3',
    note: 'The first violin line: a slow walk down in quarter notes, then the eighth-note variation. Let each note ring into the next.' },
  { id: 'frere', title: 'Frère Jacques', by: 'Traditional', level: 'Beginner', meter: '4/4', beats: 4, sub: 2, bpm: 100, root: 7, scale: 'major', pos: 0,
    notes: 'G3*2 A3*2 B3*2 G3*2 | G3*2 A3*2 B3*2 G3*2 | B3*2 C4*2 D4*4 | B3*2 C4*2 D4*4 | D4 E4 D4 C4 B3*2 G3*2 | D4 E4 D4 C4 B3*2 G3*2 | G3*2 D3*2 G3*4 | G3*2 D3*2 G3*4',
    note: 'Your first eighth notes: down on the beat, up on the "and".' },
  { id: 'jingle', title: 'Jingle Bells (chorus)', by: 'James Lord Pierpont', level: 'Beginner', meter: '4/4', beats: 4, sub: 2, bpm: 120, root: 0, scale: 'major', pos: 0,
    notes: 'E4*2 E4*2 E4*4 | E4*2 E4*2 E4*4 | E4*2 G4*2 C4*3 D4 | E4*8 | F4*2 F4*2 F4*3 F4 | F4*2 E4*2 E4*2 E4 E4 | E4*2 D4*2 D4*2 E4*2 | D4*4 G4*4 | E4*2 E4*2 E4*4 | E4*2 E4*2 E4*4 | E4*2 G4*2 C4*3 D4 | E4*8 | F4*2 F4*2 F4*3 F4 | F4*2 E4*2 E4*2 E4 E4 | G4*2 G4*2 F4*2 D4*2 | C4*8' },
  { id: 'amazing-grace', title: 'Amazing Grace', by: 'Traditional', level: 'Intermediate', meter: '3/4', beats: 3, sub: 2, bpm: 80, root: 7, scale: 'tizita-major', pos: 0,
    notes: 'D3*2 | G3*4 B3 G3 | B3*4 A3*2 | G3*4 E3*2 | D3*4 D3*2 | G3*4 B3 G3 | B3*4 A3*2 | D4*4 B3*2 | D4*3 B3 D4 B3 | G3*4 D3*2 | E3*3 G3 G3 E3 | D3*4 D3*2 | G3*4 B3 G3 | B3*4 A3*2 | G3*6',
    note: 'Built only from the five notes of tizita major, the same as the major pentatonic.' },
  { id: 'greensleeves', title: 'Greensleeves', by: 'Traditional', level: 'Intermediate', meter: '3/4', beats: 3, sub: 2, bpm: 90, root: 9, scale: 'minor', pos: 0,
    notes: 'A3*2 | C4*4 D4*2 | E4*3 F4 E4*2 | D4*4 B3*2 | G3*3 A3 B3*2 | C4*4 A3*2 | A3*3 G#3 A3*2 | B3*4 G#3*2 | E3*4 A3*2 | C4*4 D4*2 | E4*3 F4 E4*2 | D4*4 B3*2 | G3*3 A3 B3*2 | C4*3 B3 A3*2 | G#3*3 F#3 G#3*2 | A3*6 | A3*6 | G4*6 | G4*3 F#4 E4*2 | D4*4 B3*2 | G3*3 A3 B3*2 | C4*4 A3*2 | A3*3 G#3 A3*2 | B3*4 G#3*2 | E3*6 | G4*6 | G4*3 F#4 E4*2 | D4*4 B3*2 | G3*3 A3 B3*2 | C4*3 B3 A3*2 | G#3*3 F#3 G#3*2 | A3*6 | A3*6',
    note: 'The G♯ and F♯ are borrowed from harmonic and melodic minor; they give it the old-English sound.' },
  { id: 'minuet', title: 'Minuet in G', by: 'Christian Petzold (once credited to Bach)', level: 'Intermediate', meter: '3/4', beats: 3, sub: 2, bpm: 100, root: 7, scale: 'major', pos: 0,
    notes: 'D4*2 G3 A3 B3 C4 | D4*2 G3*2 G3*2 | E4*2 C4 D4 E4 F#4 | G4*2 G3*2 G3*2 | C4*2 D4 C4 B3 A3 | B3*2 C4 B3 A3 G3 | F#3*2 G3 A3 B3 G3 | A3*6 | D4*2 G3 A3 B3 C4 | D4*2 G3*2 G3*2 | E4*2 C4 D4 E4 F#4 | G4*2 G3*2 G3*2 | C4*2 D4 C4 B3 A3 | B3*2 C4 B3 A3 G3 | A3*2 B3 A3 G3 F#3 | G3*6',
    note: 'Played an octave below the keyboard original so it sits in open position.' },
  { id: 'tizita-study', title: 'Tizita study', by: 'Original study', level: 'Intermediate', meter: '6/8', beats: 2, sub: 3, bpm: 50, root: 0, scale: 'tizita-major', pos: 0,
    notes: 'E4*2 D4 C4*3 | D4*2 C4 A3*3 | G3*2 A3 C4*2 D4 | E4*6 | G4*2 E4 D4*3 | E4*2 D4 C4*3 | A3*2 C4 D4*2 C4 | C4*6',
    note: 'A slow, rolling 6/8 melody in tizita major. Pair it with the Tizita ballad strum.' },
  { id: 'bati-riff', title: 'Bati minor riff', by: 'Original study', level: 'Intermediate', meter: '4/4', beats: 4, sub: 2, bpm: 90, root: 9, scale: 'bati-minor', pos: 5,
    notes: 'A3 C4 D4*2 E4 D4 C4*2 | A3 C4 A3 G3 A3*4 | E4 G4 A4*2 G4 E4 D4*2 | C4 D4 C4 A3 G3*2 A3*2 | A3 C4 D4*2 E4 D4 C4*2 | A3 C4 D4 E4 G4*2 E4*2 | A4 G4 E4 D4 C4 D4 C4 A3 | G3*2 E3*2 A3*4',
    note: 'Fifth position: index finger on fret 5 the whole way. Bati minor has the same notes as the minor pentatonic.' },
  { id: 'fur-elise', title: 'Für Elise (opening)', by: 'Beethoven', level: 'Advanced', meter: '3/8', beats: 3, sub: 2, bpm: 100, root: 9, scale: 'minor', pos: 0,
    notes: 'E4 D#4 | E4 D#4 E4 B3 D4 C4 | A3*2 r C3 E3 A3 | B3*2 r E3 G#3 B3 | C4*2 r E3 E4 D#4 | E4 D#4 E4 B3 D4 C4 | A3*2 r C3 E3 A3 | B3*2 r E3 C4 B3 | A3*6',
    note: 'Sixteenth notes with strict alternate picking. The D♯ and G♯ lean back into E and A.' },
  { id: 'phrygian-run', title: 'Phrygian run', by: 'Original study', level: 'Advanced', meter: '4/4', beats: 4, sub: 4, bpm: 80, root: 4, scale: 'phrygian', pos: 0,
    notes: 'E4 F4 E4 D4 C4 D4 C4 B3 A3 B3 A3 G3 F3*2 E3*2 | G3 A3 B3 C4 D4 C4 B3 A3 B3 C4 B3 A3 G3*2 F3*2 | E3 F3 G3 A3 B3 C4 D4 E4 F4 E4 D4 C4 B3 C4 B3 A3 | G3 F3 E3 F3 G3*2 F3*2 E3*8',
    note: 'Flamenco-flavoured sixteenths. Keep the pick moving down-up even across strings.' },
  { id: 'ambassel-study', title: 'Ambassel study', by: 'Original study', level: 'Advanced', meter: '4/4', beats: 4, sub: 4, bpm: 70, root: 4, scale: 'ambassel', pos: 5,
    notes: 'A3 B3 C4 E4 F4 E4 C4 B3 A3 B3 C4 B3 A3*2 r*2 | F4 E4 C4 B3 C4 B3 A3 F3 E3*2 F3*2 A3*4 | A4 C5 B4 A4 F4 A4 F4 E4 C4 E4 C4 B3 A3*4 | B3 C4 B3 A3 F3 A3 F3 E3 A3*8',
    note: 'Sixteenths in fifth position on the ambassel qenet. The half steps (E–F, B–C) are its colour.' },
]

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

/** 'C4' → 60, 'F#3' → 54, 'Bb3' → 58. */
export function noteMidi(n: string) {
  const m = /^([A-G])([#b]?)(\d)$/.exec(n)
  if (!m) throw new Error(`Bad note: ${n}`)
  return (+m[3] + 1) * 12 + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0)
}

/** Where to fret a note within a hand position (frets pos..pos+4): the highest string that reaches it, so the lowest fret. */
export function fingering(tuning: number[], midi: number, pos: number) {
  for (let s = tuning.length - 1; s >= 0; s--) {
    const fret = midi - tuning[s]
    if (fret >= pos && fret <= pos + 4) return { string: s, fret }
  }
  return null
}

export type SongNote = { name: string; midi: number | null; at: number; dur: number; spot: { string: number; fret: number } | null; pick: 'D' | 'U' }

/**
 * Bars of notes with start ticks. Bar 0 is a one-bar count-in: a pickup sits at its end, otherwise the song starts after it.
 * Picking is strict alternate on the tick grid: down on even ticks of the beat, up on odd.
 */
export function songBars(song: Song, tuning: number[]): SongNote[][] {
  const full = song.beats * song.sub
  const bars = song.notes.split('|').map((b) =>
    b.trim().split(/\s+/).map((t) => {
      const [name, d = '1'] = t.split('*')
      return { name, dur: +d }
    }),
  )
  const first = bars[0].reduce((a, x) => a + x.dur, 0)
  let at = full - (first < full ? first : 0)
  return bars.map((b) =>
    b.map(({ name, dur }) => {
      const midi = name === 'r' ? null : noteMidi(name)
      const note: SongNote = { name, midi, at, dur, spot: midi == null ? null : fingering(tuning, midi, song.pos), pick: (at % song.sub) % 2 ? 'U' : 'D' }
      at += dur
      return note
    }),
  )
}

export type SongMark = 'hit' | 'off' | 'miss'

/**
 * Timed grading, per note (audio-clock times, s): the right pitch class heard while it should sound, plus a pluck within tol
 * of its start → hit; right note plucked late or early within the note → off the beat; otherwise a miss. Any octave.
 * A pluck is required: the same note still ringing from before, or the next note plucked early, doesn't count as playing it.
 */
export const gradeNotes = (notes: { pc: number; t: number; len: number }[], onsets: number[], heard: { t: number; pc: number }[], tol: number): SongMark[] =>
  notes.map(({ pc, t, len }) => {
    if (!heard.some((h) => h.pc === pc && h.t >= t - tol && h.t <= t + len + tol)) return 'miss'
    if (onsets.some((o) => Math.abs(o - t) <= tol)) return 'hit'
    return onsets.some((o) => o >= t - tol && o < t + len - tol) ? 'off' : 'miss' // a pluck near the end belongs to the next note
  })
