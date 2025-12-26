
import { Genre, Progression } from '../types';
import { chordLibrary as c } from './chords';

const seeds: Record<Genre, Partial<Progression>[]> = {
  [Genre.LOVE]: [
    { title: 'Heartstrings', chords: [c.Emaj9_open, c.Asus2_high, c['C#m9_open'], c.Badd11], vibe: 'Tender' },
    { title: 'Morning Dew', chords: [c.Gmaj7_high, c['C#m9_open'], c.Asus2_high, c.Emaj9_open], vibe: 'Hopeful' }
  ],
  [Genre.SAD]: [
    { title: 'Empty Room', chords: [c.Am9_fancy, c['F#m11_open'], c.Em9_lush, c.Bm7b5_dark], vibe: 'Melancholic' },
    { title: 'Long Winter', chords: [c.Cm9_high, c.Bm7b5_dark, c.Am9_fancy, c.Em9_lush], vibe: 'Gloomy' }
  ],
  [Genre.NEW_AGE]: [
    { title: 'Crystal Sky', chords: [c.Esus2_maj7, c['Amaj7#11'], c['Fmaj7#11'], c.Esus2_maj7], vibe: 'Ethereal' },
    { title: 'Zen Path', chords: [c['Amaj7#11'], c.Esus2_maj7, c['Fmaj7#11'], c.Emaj9_open], vibe: 'Meditative' }
  ],
  [Genre.EROTIC]: [
    { title: 'Satin Sheets', chords: [c.A13_soul, c.G13_erotic, c['E7#9_purple'], c.A13_soul], vibe: 'Sultry' },
    { title: 'Late Night Noir', chords: [c['E7#9_purple'], c.G13_erotic, c.A13_soul, c.G13_erotic], vibe: 'Electric' }
  ],
  [Genre.JAZZ]: [
    { title: 'Blue Note', chords: [c.Gm9_jazz, c.C13b9, c.Fmaj13, c.Am7b5_jazz], vibe: 'Sophisticated' },
    { title: 'Dim Lights', chords: [c.Am7b5_jazz, c.C13b9, c.Gm9_jazz, c.Fmaj13], vibe: 'Dark' }
  ],
  [Genre.BOSSA]: [
    { title: 'Ipanema Ghost', chords: [c.Dm9_bossa, c.G7_13, c.Cmaj9_bossa, c.Bb13_bossa], vibe: 'Rhythmic' },
    { title: 'Warm Breeze', chords: [c.Cmaj9_bossa, c.Bb13_bossa, c.Dm9_bossa, c.G7_13], vibe: 'Flowing' }
  ],
  [Genre.FOLK]: [
    { title: 'Canyon Road', chords: [c.G_Dsus4, c.Cadd9_folk, c.Em7_folk, c.Dsus4_folk], vibe: 'Organic' },
    { title: 'Old Pine', chords: [c.Em7_folk, c.Cadd9_folk, c.G_Dsus4, c.Dsus4_folk], vibe: 'Rustic' }
  ],
  [Genre.CINEMATIC]: [
    { title: 'The Descent', chords: [c.Am_add9, c.Fmaj7_cin, c.Gsus2_cin, c.Esus4_cin], vibe: 'Dramatic' },
    { title: 'Echoes of Time', chords: [c.Esus4_cin, c.Am_add9, c.Fmaj7_cin, c.Gsus2_cin], vibe: 'Grand' }
  ],
  [Genre.FUNK]: [
    { title: 'Street Strut', chords: [c.E9_funk, c.A13_funk, c.D9_funk, c.E9_funk], vibe: 'Groovy' },
    { title: 'Neon Soul', chords: [c.A13_funk, c.E9_funk, c.A13_funk, c.D9_funk], vibe: 'Tight' }
  ],
  [Genre.NEO_NOIR]: [
    { title: 'Rainy Alley', chords: [c.Abm_maj7, c.Db9_noir, c.Gb13_noir, c.Abm_maj7], vibe: 'Mysterious' },
    { title: 'Shadow Walk', chords: [c.Gb13_noir, c.Abm_maj7, c.Db9_noir, c.Gb13_noir], vibe: 'Suspenseful' }
  ]
};

export const progressions: Progression[] = [];

// Generate 200 total (20 sets per genre)
Object.entries(seeds).forEach(([genreKey, genreSeeds]) => {
  const genre = genreKey as Genre;
  for (let i = 0; i < 20; i++) {
    const seed = genreSeeds[i % genreSeeds.length];
    const isVariation = i >= genreSeeds.length;
    
    // Create subtle order variations for variety
    const chordList = [...seed.chords!];
    if (isVariation) {
      // Simple rotation/shuffle for variations
      const shift = i % chordList.length;
      for(let s=0; s<shift; s++) chordList.push(chordList.shift()!);
    }

    progressions.push({
      id: `${genre.toLowerCase().replace(' ', '-')}-${i}`,
      genre: genre,
      title: isVariation ? `${seed.title} (Var. ${i})` : seed.title!,
      description: `Professional grade ${genre} movement optimized for guitar resonance.`,
      chords: chordList,
      vibe: seed.vibe || 'Unique',
      playingTip: 'Focus on the voice leading between the middle strings.',
      rhythm: isVariation ? 'Vary your dynamics' : 'Standard Strum'
    });
  }
});
