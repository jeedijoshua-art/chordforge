import { Scale, Chord, Interval, RomanNumeral } from '@tonaljs/tonal';

console.log("Scale:", Scale.get("C dorian"));
console.log("Detect:", Chord.detect(["C", "Eb", "G"]));
console.log("Interval:", Interval.distance("C", "Eb"));
