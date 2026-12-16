/* Smile / Breathe / Thrive icons: 9 candidates each, drawn like the Flossery logo (a few open strokes, round ends, no fill).
   Each candidate has a label (S1…S9, B1…B9, T1…T9) so Rumail and the client can name the ones to keep.
   window.PILLAR_ICONS.pick = the ones in use; the viewer's icon sheet can try others live (sent to the mockup by postMessage).
   Every icon is a 32×32 viewBox of SVG path data, drawn with stroke = currentColor. */
window.PILLAR_ICONS = {
  pick: { smile: 'S9', breathe: 'B5', thrive: 'T9', mint: 'M2', bubblegum: 'G2' },   // defaults (Rumail, 2026-11-24); the viewer's shared pick overrides them
  names: { smile: 'Smile', breathe: 'Breathe', thrive: 'Thrive', mint: 'Mint (adult membership)', bubblegum: 'Bubblegum (children’s membership)' },
  sets: {
    smile: {
      S1: { name: 'Smile arc', d: ['M6 13.5Q16 26 26 13.5'] },
      S2: { name: 'Tooth, two strokes (like the logo)', d: ['M15 7.5C12 5 7.5 5.5 7.5 10.5C7.5 15 9.5 18.5 10.5 26', 'M17 7.5C20 5 24.5 5.5 24.5 10.5C24.5 15 22.5 18.5 21.5 26'] },
      S3: { name: 'Lips', d: ['M5 16C9 12 12 12 16 14C20 12 23 12 27 16', 'M5 16C9 22.5 23 22.5 27 16'] },
      S4: { name: 'Open smile', d: ['M7 12.5Q16 27 25 12.5', 'M9.5 15.5H22.5'] },
      S5: { name: 'Tooth outline', d: ['M10.5 6C7.5 6 6 8.5 6.5 12C7 16 8.5 19 9.5 24C10 27 12.5 27 13 24L14 19.5C14.5 17.8 17.5 17.8 18 19.5L19 24C19.5 27 22 27 22.5 24C23.5 19 25 16 25.5 12C26 8.5 24.5 6 21.5 6C19.5 6 18 7 16 7C14 7 12.5 6 10.5 6Z'] },
      S6: { name: 'Smile and sparkle', d: ['M6.5 16.5Q15 25.5 23.5 16.5', 'M24 4.5V10.5', 'M21 7.5H27'] },
      S7: { name: 'Two arcs', d: ['M6 12Q16 20.5 26 12', 'M9.5 17.5Q16 23.5 22.5 17.5'] },
      S8: { name: 'Tooth with roots', d: ['M16 8.5C13 5 8 5.5 8 10.5C8 15 10 18 11 26', 'M16 8.5C19 5 24 5.5 24 10.5C24 15 22 18 21 26', 'M14 21.5Q16 18.5 18 21.5'] },
      S9: { name: 'Face', d: ['M16 4.5A11.5 11.5 0 1 0 16.01 4.5', 'M11 18.5Q16 23.5 21 18.5'] },
    },
    breathe: {
      B1: { name: 'Breeze', d: ['M4 12H18.5C22 12 23 7.5 20 7', 'M4 17H23.5C27.5 17 28 22 24.5 22.5', 'M4 22H13'] },
      B2: { name: 'Leaf', d: ['M7 25C7 13 14 7 25 7C25 18 19 25 7 25Z', 'M7 25L17.5 14.5'] },
      B3: { name: 'Lungs', d: ['M16 4V14', 'M16 14L13 17M16 14L19 17', 'M13 9C8 10 6 16 6 22C6 26 9 27 12 25C13 24 13.5 22 13.5 19', 'M19 9C24 10 26 16 26 22C26 26 23 27 20 25C19 24 18.5 22 18.5 19'] },
      B4: { name: 'Nose and air', d: ['M13 5C13 11 10 15.5 8 18.5C7 20.5 9 22 11.5 21.5', 'M16 17C20 17 20.5 13 25 13', 'M16 22C21 22 22 18 27 18'] },
      B5: { name: 'Waves', d: ['M4 12C8 8 12 16 16 12C20 8 24 16 28 12', 'M4 20C8 16 12 24 16 20C20 16 24 24 28 20'] },
      B6: { name: 'Breath in, breath out', d: ['M24.5 10.5A10 10 0 1 0 26 16', 'M26.5 6.5L24.5 10.5L20.5 9'] },
      B7: { name: 'Swirl', d: ['M16 16C16 14 19 14 19 16.5C19 20 13.5 20.5 13 16C12.5 11 20 10 22 15C24 21 16 26 10.5 22'] },
      B8: { name: 'Moon (sleep)', d: ['M19 6.5A10.5 10.5 0 1 0 25.5 21A8 8 0 1 1 19 6.5Z', 'M22.5 4H26.5L22.5 8.5H26.5'] },
      B9: { name: 'Rising air', d: ['M10 22A2 2 0 1 0 10.01 22', 'M15.5 14A3 3 0 1 0 15.51 14', 'M22.5 4.5A4 4 0 1 0 22.51 4.5'] },
    },
    thrive: {
      T1: { name: 'Sprout', d: ['M16 27V14', 'M16 17C16 11 11.5 8.5 7 8.5C7 13.5 11 17 16 17Z', 'M16 14C16 8 20.5 5.5 25 5.5C25 10.5 21 14 16 14Z'] },
      T2: { name: 'Sun', d: ['M16 11A5 5 0 1 0 16.01 11', 'M16 4V7M16 25V28M4 16H7M25 16H28M7.5 7.5L9.6 9.6M22.4 22.4L24.5 24.5M24.5 7.5L22.4 9.6M9.6 22.4L7.5 24.5'] },
      T3: { name: 'Rising line', d: ['M5 24C10 23 12 14 17 15C21 16 22 9 27 7', 'M22.5 6L27 7L26 11.5'] },
      T4: { name: 'Arms up', d: ['M16 4.5A2.6 2.6 0 1 0 16.01 4.5', 'M9 8L16 13.5L23 8', 'M16 13.5V20', 'M16 20L12 27M16 20L20 27'] },
      T5: { name: 'Heart', d: ['M16 26C9 21 5 17 5 12C5 8.5 7.5 6 10.5 6C13 6 15 7.5 16 10C17 7.5 19 6 21.5 6C24.5 6 27 8.5 27 12C27 17 23 21 16 26Z'] },
      T6: { name: 'Peak', d: ['M4 25L12 13L16 18L20 11L28 25', 'M24 4.5A2.5 2.5 0 1 0 24.01 4.5'] },
      T7: { name: 'Tree', d: ['M16 5A7 7 0 1 0 16.01 5', 'M16 19V27', 'M16 22.5L19 19.5'] },
      T8: { name: 'Whole (open circle)', d: ['M16 4A12 12 0 1 1 6.5 9', 'M16 14A2 2 0 1 0 16.01 14'] },
      T9: { name: 'Lotus', d: ['M16 8C19.5 12 19.5 18 16 22C12.5 18 12.5 12 16 8Z', 'M16 22C11 22 7 19 5 14C10 14 13 17 16 22', 'M16 22C21 22 25 19 27 14C22 14 19 17 16 22', 'M8 25.5H24'] },
    },
    mint: {
      M1: { name: 'Mint sprig', d: ['M16 28V12', 'M16 18C10.5 18 7 14.5 7 9.5C12 9.5 16 12.5 16 18Z', 'M16 14C21.5 14 25 10.5 25 5.5C20 5.5 16 8.5 16 14Z'] },
      M2: { name: 'Mint leaf', d: ['M16 4C24 9 24 22 16 28C8 22 8 9 16 4Z', 'M16 9V24', 'M16 15L12.5 12.5M16 19.5L19.5 17'] },
      M3: { name: 'Toothbrush', d: ['M5 27L20 12', 'M18.5 13.5L23.5 8.5L27 12', 'M21 6L24.5 9.5M23.5 3.5L27 7'] },
      M4: { name: 'Fresh sparkle', d: ['M16 4C16 12 20 16 28 16C20 16 16 20 16 28C16 20 12 16 4 16C12 16 16 12 16 4Z'] },
      M5: { name: 'Mint candy', d: ['M16 6A10 10 0 1 0 16.01 6', 'M10.5 9.5Q16 16 10.5 22.5', 'M21.5 9.5Q16 16 21.5 22.5'] },
      M6: { name: 'Leaf in a circle', d: ['M16 4A12 12 0 1 0 16.01 4', 'M11 21C11 14 15 10.5 21.5 10.5C21.5 17 17.5 21 11 21Z'] },
      M7: { name: 'Cool (snowflake)', d: ['M16 5V27', 'M6.5 10.5L25.5 21.5', 'M25.5 10.5L6.5 21.5'] },
      M8: { name: 'Shield and leaf (care plan)', d: ['M16 4L26 8V15C26 21 21.5 25.5 16 28C10.5 25.5 6 21 6 15V8Z', 'M16 21C12.5 18 12.5 13 16 10C19.5 13 19.5 18 16 21Z'] },
      M9: { name: 'Two leaves', d: ['M8 24C8 15 13 10 22 10C22 19 17 24 8 24Z', 'M8 24L15 17', 'M19 10C19 6.5 21.5 4 25 4C25 7.5 22.5 10 19 10'] },
    },
    bubblegum: {
      G1: { name: 'Bubble', d: ['M16 5A11 11 0 1 0 16.01 5', 'M10.5 12Q12.5 9 16 8.6'] },
      G2: { name: 'Bubbles', d: ['M13 9A7 7 0 1 0 13.01 9', 'M23.5 6A3.5 3.5 0 1 0 23.51 6', 'M24 20A2.5 2.5 0 1 0 24.01 20'] },
      G3: { name: 'Gumball machine', d: ['M16 4A8 8 0 1 0 16.01 4', 'M10.5 19.5H21.5L23 27H9Z', 'M16 23V24.5'] },
      G4: { name: 'Balloon', d: ['M16 4C21 4 24 8 24 12.5C24 18 19.5 21 16 22C12.5 21 8 18 8 12.5C8 8 11 4 16 4Z', 'M14.8 22.2L16 24L17.2 22.2', 'M16 24C14 26 18 27 16 29'] },
      G5: { name: 'Bubble wand', d: ['M12 6A6 6 0 1 0 12.01 6', 'M16.3 16.3L26 26', 'M24 6.5A2 2 0 1 0 24.01 6.5'] },
      G6: { name: 'Happy bubble', d: ['M15 6A10 10 0 1 0 15.01 6', 'M10.5 18Q15 22 19.5 18', 'M25.5 4.5A2 2 0 1 0 25.51 4.5'] },
      G7: { name: 'Star', d: ['M16 4.5L19.3 11.5L27 12.3L21.2 17.4L22.9 25L16 21L9.1 25L10.8 17.4L5 12.3L12.7 11.5Z'] },
      G8: { name: 'Little tooth and bubble', d: ['M14 10.5C11.5 8 7.5 8.5 7.5 12.5C7.5 16 9 18.5 10 25', 'M14 10.5C16.5 8 20.5 8.5 20.5 12.5C20.5 16 19 18.5 18 25', 'M25 6A2.5 2.5 0 1 0 25.01 6'] },
      G9: { name: 'Pop', d: ['M16 10A6 6 0 1 0 16.01 10', 'M16 4V6.5M16 25.5V28M4 16H6.5M25.5 16H28M8 8L9.8 9.8M22.2 22.2L24 24M24 8L22.2 9.8M9.8 22.2L8 24'] },
    },
  },
};
window.PILLAR_ICONS.svg = (pillar, id, attrs) => {
  const I = window.PILLAR_ICONS, set = I.sets[pillar]; if (!set) return '';
  const ic = set[id || I.pick[pillar]] || set[Object.keys(set)[0]];
  return `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${attrs || 'aria-hidden="true"'}>${ic.d.map(d => `<path d="${d}"/>`).join('')}</svg>`;
};
