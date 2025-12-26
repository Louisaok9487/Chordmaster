
import { ChordVoicing } from '../types';

export const chordLibrary: Record<string, ChordVoicing> = {
  // LOVE / BRIGHT
  'Emaj9_open': { name: 'Emaj9', frets: [0, 7, 6, 8, 7, 0], baseFret: 1 },
  'Asus2_high': { name: 'Asus2', frets: [5, 7, 7, 6, 0, 0], baseFret: 5 },
  'C#m9_open': { name: 'C#m9', frets: ['x', 4, 2, 4, 4, 0], baseFret: 1 },
  'Badd11': { name: 'Badd11', frets: [7, 9, 9, 8, 0, 0], baseFret: 7 },
  'Gmaj7_high': { name: 'Gmaj7', frets: ['x', 10, 12, 11, 12, 0], baseFret: 10 },
  
  // SAD / DARK
  'F#m11_open': { name: 'F#m11', frets: ['x', 9, 7, 9, 10, 0], baseFret: 7 },
  'Am9_fancy': { name: 'Am9', frets: [5, 'x', 5, 5, 0, 0], baseFret: 5 },
  'Em9_lush': { name: 'Em9', frets: [0, 10, 9, 11, 0, 0], baseFret: 9 },
  'Bm7b5_dark': { name: 'Bm7b5', frets: [7, 'x', 7, 7, 6, 0], baseFret: 6 },
  'Cm9_high': { name: 'Cm9', frets: [8, 10, 8, 8, 8, 10], baseFret: 8 },

  // NEW AGE
  'Esus2_maj7': { name: 'Esus2', frets: [0, 7, 9, 8, 7, 0], baseFret: 7 },
  'Fmaj7#11': { name: 'Fmaj7#11', frets: [1, 3, 3, 2, 0, 0], baseFret: 1 },
  'Amaj7#11': { name: 'Amaj7#11', frets: ['x', 0, 6, 6, 4, 0], baseFret: 1 },

  // EROTIC / SULTRY
  'G13_erotic': { name: 'G13', frets: [3, 'x', 3, 4, 5, 0], baseFret: 1 },
  'A13_soul': { name: 'A13', frets: [5, 'x', 5, 6, 7, 0], baseFret: 5 },
  'E7#9_purple': { name: 'E7#9', frets: [0, 7, 6, 7, 8, 'x'], baseFret: 6 },

  // JAZZ / DARK
  'Gm9_jazz': { name: 'Gm9', frets: [3, 'x', 3, 3, 3, 5], baseFret: 3 },
  'C13b9': { name: 'C13(b9)', frets: [8, 'x', 8, 9, 10, 9], baseFret: 8 },
  'Fmaj13': { name: 'Fmaj13', frets: [1, 'x', 2, 2, 3, 0], baseFret: 1 },
  'Am7b5_jazz': { name: 'Am7b5', frets: [5, 'x', 5, 5, 4, 'x'], baseFret: 4 },

  // BOSSA NOVA
  'Dm9_bossa': { name: 'Dm9', frets: ['x', 5, 3, 5, 5, 'x'], baseFret: 3 },
  'G7_13': { name: 'G7(13)', frets: [3, 'x', 3, 4, 5, 'x'], baseFret: 3 },
  'Cmaj9_bossa': { name: 'Cmaj9', frets: ['x', 3, 2, 4, 3, 'x'], baseFret: 2 },
  'Bb13_bossa': { name: 'Bb13', frets: [6, 'x', 6, 7, 8, 'x'], baseFret: 6 },

  // FOLK / INDIE
  'Cadd9_folk': { name: 'Cadd9', frets: ['x', 3, 2, 0, 3, 3], baseFret: 1 },
  'G_Dsus4': { name: 'G(add4)', frets: [3, 2, 0, 0, 3, 3], baseFret: 1 },
  'Em7_folk': { name: 'Em7', frets: [0, 2, 2, 0, 3, 3], baseFret: 1 },
  'Dsus4_folk': { name: 'Dsus4', frets: ['x', 'x', 0, 2, 3, 3], baseFret: 1 },

  // CINEMATIC
  'Am_add9': { name: 'Am(add9)', frets: [5, 7, 7, 5, 5, 7], baseFret: 5 },
  'Fmaj7_cin': { name: 'Fmaj7', frets: ['x', 8, 10, 9, 10, 8], baseFret: 8 },
  'Gsus2_cin': { name: 'Gsus2', frets: [3, 5, 5, 2, 3, 3], baseFret: 2 },
  'Esus4_cin': { name: 'Esus4', frets: [0, 2, 2, 2, 0, 0], baseFret: 1 },

  // FUNK
  'E9_funk': { name: 'E9', frets: ['x', 7, 6, 7, 7, 7], baseFret: 6 },
  'A13_funk': { name: 'A13', frets: [5, 'x', 5, 6, 7, 7], baseFret: 5 },
  'D9_funk': { name: 'D9', frets: ['x', 5, 4, 5, 5, 5], baseFret: 4 },

  // NEO-NOIR
  'Abm_maj7': { name: 'Abm(maj7)', frets: [4, 6, 5, 4, 4, 4], baseFret: 4 },
  'Db9_noir': { name: 'Db9', frets: ['x', 4, 3, 4, 4, 4], baseFret: 3 },
  'Gb13_noir': { name: 'Gb13', frets: [2, 'x', 2, 3, 4, 'x'], baseFret: 2 }
};
