export class HarmonyEngine {
  /**
   * Translates note names from HarmonyBlockData into a format Tone.js can easily play.
   * For now, it simply ensures the notes have octaves and are formatted correctly.
   */
  static parseNotesForPlayback(notes: string[]): string[] {
    return notes.map(note => {
      // If the note already has an octave (e.g. C4), use it
      if (/[0-9]/.test(note)) {
        return note;
      }
      
      // Default to octave 4 if not specified
      // For bass notes we could do octave 2 or 3 in the future
      return `${note}4`;
    });
  }

  // Future Voicing Engine integration can go here
}
