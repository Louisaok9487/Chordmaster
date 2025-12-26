
export enum Genre {
  LOVE = 'Love Song',
  SAD = 'Sad Song',
  NEW_AGE = 'New Age',
  EROTIC = 'Erotic',
  JAZZ = 'Dark Jazz',
  BOSSA = 'Bossa Nova',
  FOLK = 'Indie Folk',
  CINEMATIC = 'Cinematic',
  FUNK = 'Funk/Soul',
  NEO_NOIR = 'Neo-Noir'
}

export type MusicKey = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export interface ChordVoicing {
  name: string;
  frets: (number | 'x')[]; // [E, A, D, G, B, e]
  fingers?: (number | null)[];
  baseFret: number;
}

export interface Progression {
  id: string;
  genre: Genre;
  title: string;
  description: string;
  chords: ChordVoicing[];
  vibe: string;
  playingTip: string;
  rhythm?: string;
}

export interface GenreConfig {
  id: Genre;
  color: string;
  accent: string;
  icon: string;
  description: string;
  rhythmLabel: string;
}
