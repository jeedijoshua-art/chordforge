import { Scale } from '@tonaljs/tonal';

console.log("major pentatonic:", Scale.get("C major pentatonic").empty);
console.log("minor pentatonic:", Scale.get("C minor pentatonic").empty);
console.log("blues:", Scale.get("C blues").empty);
console.log("chromatic:", Scale.get("C chromatic").empty);
console.log("whole tone:", Scale.get("C whole tone").empty);
