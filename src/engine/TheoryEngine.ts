import { Scale, Chord, Interval } from '@tonaljs/tonal';

export type HarmonyBlockData = Record<string, unknown> & {
  id?: string;
  degreeIndex: number;
  romanNumeral: string;
  scaleDegree: string;
  name: string;
  notes: string[];
  quality: string;
  function: string;
  intervals: string[];
  playbackNotes: string[];
  
  // New Inspector Fields
  inversion: string;
  voicing: string;
  velocity: number;
  duration: string;
  octave: number;
  transpose: number;
  humanization: number;
  swing: number;
};

const INTERVAL_TO_ROMAN_BASE: Record<string, string> = {
  "1P": "I", "2m": "bII", "2M": "II", "3m": "bIII", "3M": "III",
  "4P": "IV", "4A": "#IV", "5d": "bV", "5P": "V", "6m": "bVI",
  "6M": "VI", "7m": "bVII", "7M": "VII"
};

const TONAL_SCALE_MAPPING: Record<string, string> = {
  "major": "major", "natural minor": "minor", "harmonic minor": "harmonic minor",
  "melodic minor": "melodic minor", "dorian": "dorian", "phrygian": "phrygian",
  "lydian": "lydian", "mixolydian": "mixolydian", "aeolian": "aeolian",
  "locrian": "locrian", "major pentatonic": "major pentatonic",
  "minor pentatonic": "minor pentatonic", "blues": "blues",
  "chromatic": "chromatic", "whole tone": "whole tone"
};

export const CHORD_QUALITY_MAPPING: Record<string, string> = {
  "Major": "M",
  "Minor": "m",
  "Diminished": "dim",
  "Augmented": "aug",
  "Power (5)": "5",
  "Sus2": "sus2",
  "Sus4": "sus4",
  "Major6": "6",
  "Minor6": "m6",
  "Major7": "maj7",
  "Minor7": "m7",
  "Dominant7": "7",
  "Half Diminished7": "m7b5",
  "Diminished7": "dim7",
  "Minor Major7": "mM7",
  "Add9": "add9",
  "Major9": "maj9",
  "Minor9": "m9",
  "Dominant9": "9",
  "11": "11",
  "Major11": "maj11",
  "Minor11": "m11",
  "13": "13",
  "Major13": "maj13",
  "Minor13": "m13",
  "Add11": "add11",
  "Add13": "add13",
  "Slash Chord": "M", // Fallback
  "Custom": "M"      // Fallback
};

export class TheoryEngine {
  static getTonalScaleName(scaleName: string): string {
    const lower = scaleName.toLowerCase();
    return TONAL_SCALE_MAPPING[lower] || lower;
  }

  static getRomanNumeral(intervalFromRoot: string, quality: string): string {
    const base = INTERVAL_TO_ROMAN_BASE[intervalFromRoot] || "I";
    const qLower = quality.toLowerCase();
    const isMinor = qLower.includes('minor') || qLower === 'm';
    const isDim = qLower.includes('diminished') || qLower === 'dim' || qLower === 'half diminished7';
    const isAug = qLower.includes('augmented') || qLower === 'aug';

    let formatted = base;
    if (isMinor || isDim) {
      formatted = formatted.replace(/[IV]+/, match => match.toLowerCase());
    }
    
    if (isDim && qLower.includes('half')) {
      formatted += 'ø';
    } else if (isDim) {
      formatted += '°';
    } else if (isAug) {
      formatted += '+';
    } else if (qLower.includes('7')) {
      formatted += '7';
    }
    
    return formatted;
  }

  static getChordFunction(degreeIndex: number, interval: string): string {
    const functions = ["Tonic", "Supertonic", "Mediant", "Subdominant", "Dominant", "Submediant", interval === '7m' ? "Subtonic" : "Leading Tone"];
    return functions[degreeIndex] || "Unknown";
  }

  static generateDiatonicChords(rootKey: string, scaleName: string): HarmonyBlockData[] {
    const mappedScaleName = this.getTonalScaleName(scaleName);
    const scale = Scale.get(`${rootKey} ${mappedScaleName}`);
    if (scale.empty) return [];

    const notes = scale.notes;
    const chords: HarmonyBlockData[] = [];

    for (let i = 0; i < notes.length; i++) {
      const root = notes[i];
      const third = notes[(i + 2) % notes.length];
      const fifth = notes[(i + 4) % notes.length];
      const triadNotes = [root, third, fifth];

      const detected = Chord.detect(triadNotes);
      let chordName = detected[0] || `${root}`;
      
      let quality = "Major";
      if (chordName.endsWith("m") && !chordName.endsWith("dim")) quality = "Minor";
      else if (chordName.endsWith("dim") || chordName.includes("o")) quality = "Diminished";
      else if (chordName.endsWith("aug") || chordName.includes("+")) quality = "Augmented";

      const int3 = Interval.distance(root, third);
      const int5 = Interval.distance(root, fifth);
      
      if (!detected.length) {
        if (int3 === '3M' && int5 === '5P') { quality = 'Major'; chordName = root; }
        else if (int3 === '3m' && int5 === '5P') { quality = 'Minor'; chordName = `${root}m`; }
        else if (int3 === '3m' && int5 === '5d') { quality = 'Diminished'; chordName = `${root}dim`; }
        else if (int3 === '3M' && int5 === '5A') { quality = 'Augmented'; chordName = `${root}aug`; }
      }

      const intervalFromTonic = Interval.distance(notes[0], root);
      const romanNumeral = this.getRomanNumeral(intervalFromTonic, quality);
      const chordFunction = this.getChordFunction(i, intervalFromTonic);

      const baseData: HarmonyBlockData = {
        degreeIndex: i,
        romanNumeral,
        scaleDegree: `${i + 1}`,
        name: chordName,
        notes: triadNotes,
        quality,
        function: chordFunction,
        intervals: ["1P", int3, int5],
        playbackNotes: [],
        
        // Defaults
        inversion: "Root Position",
        voicing: "Closed",
        velocity: 85,
        duration: "1 Bar",
        octave: 4,
        transpose: 0,
        humanization: 0,
        swing: 0
      };

      chords.push(baseData);
    }

    return chords;
  }

  static recalculateChord(existingData: HarmonyBlockData, newRootKey: string, newScale: string): HarmonyBlockData {
    const mappedScaleName = this.getTonalScaleName(newScale);
    const scale = Scale.get(`${newRootKey} ${mappedScaleName}`);
    if (scale.empty) return existingData;

    const notes = scale.notes;
    const i = existingData.degreeIndex % notes.length; 
    
    // We get the new scale root for this degree
    const newRoot = notes[i];
    
    // We preserve the user's overrides
    return {
      ...existingData,
      notes: [newRoot, ...existingData.notes.slice(1)]
    };
  }
}
