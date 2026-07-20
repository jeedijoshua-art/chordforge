import { Chord, Note, Interval } from '@tonaljs/tonal';
import { HarmonyBlockData, CHORD_QUALITY_MAPPING } from './TheoryEngine';

export class VoicingEngine {
  /**
   * Generates the final array of notes for playback by applying all Inspector modifiers.
   */
  static generatePlaybackNotes(data: HarmonyBlockData): string[] {
    const rootNote = Note.pitchClass(data.notes[0] || "C");
    const qualityAlias = CHORD_QUALITY_MAPPING[data.quality] || CHORD_QUALITY_MAPPING["Major"];
    
    // Generate chord based on octave
    const baseChord = Chord.getChord(qualityAlias, `${rootNote}${data.octave || 4}`);
    if (baseChord.empty) {
      // Fallback if tonal can't parse it
      return data.notes.map(n => `${Note.pitchClass(n)}${data.octave || 4}`);
    }

    let playbackNotes = [...baseChord.notes];

    // Inversions
    if (data.inversion === "1st Inversion" && playbackNotes.length > 1) {
      const bass = playbackNotes.shift()!;
      playbackNotes.push(Note.transpose(bass, "8P"));
    } else if (data.inversion === "2nd Inversion" && playbackNotes.length > 2) {
      const b1 = playbackNotes.shift()!;
      const b2 = playbackNotes.shift()!;
      playbackNotes.push(Note.transpose(b1, "8P"));
      playbackNotes.push(Note.transpose(b2, "8P"));
    } else if (data.inversion === "3rd Inversion" && playbackNotes.length > 3) {
      const b1 = playbackNotes.shift()!;
      const b2 = playbackNotes.shift()!;
      const b3 = playbackNotes.shift()!;
      playbackNotes.push(Note.transpose(b1, "8P"));
      playbackNotes.push(Note.transpose(b2, "8P"));
      playbackNotes.push(Note.transpose(b3, "8P"));
    }

    // Voicing (Drop 2, Drop 3, Open)
    if (data.voicing === "Drop 2" && playbackNotes.length >= 4) {
      const dropIndex = playbackNotes.length - 2;
      const dropped = Note.transpose(playbackNotes.splice(dropIndex, 1)[0], "-8P");
      playbackNotes.unshift(dropped);
    } else if (data.voicing === "Drop 3" && playbackNotes.length >= 4) {
      const dropIndex = playbackNotes.length - 3;
      const dropped = Note.transpose(playbackNotes.splice(dropIndex, 1)[0], "-8P");
      playbackNotes.unshift(dropped);
    } else if (data.voicing === "Open" && playbackNotes.length >= 3) {
      // Drop middle note an octave
      const dropIndex = Math.floor(playbackNotes.length / 2);
      const dropped = Note.transpose(playbackNotes.splice(dropIndex, 1)[0], "-8P");
      playbackNotes.unshift(dropped);
    }

    // Transpose
    if (data.transpose !== 0 && data.transpose !== undefined) {
      playbackNotes = playbackNotes.map(n => Note.transpose(n, Interval.fromSemitones(data.transpose)));
    }

    return playbackNotes;
  }
}
