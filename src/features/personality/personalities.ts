// Daily biographies for the Home personality feature. Original child-friendly summaries.
export interface Personality {
  nameEn: string; nameTe: string; filename: string;
  storyTe: string; storyEn: string; lessonTe: string; lessonEn: string;
}
const entries: [string,string,string,string,string,string,string][] = [
  [
    'Swami Vivekananda', 'స్వామి వివేకానందుడు', 'swami-vivekananda',
    'చిన్నప్పుడు నరేంద్రుడు ఎంతో చురుకైన బాలుడు. అతనికి కొత్త విషయాలు తెలుసుకోవడం అంటే ఇష్టం.\n\nఒకరోజు అతని స్నేహితులు ఒక చెట్టు మీద దెయ్యం ఉందని భయపడ్డారు. నరేంద్రుడు ఆ మాటలను వెంటనే నమ్మలేదు. నిజమేమిటో తెలుసుకోవాలని ఆలోచించాడు.\n\nఆ చిన్న బాలుడే తరువాత స్వామి వివేకానందుడిగా ప్రపంచానికి స్ఫూర్తినిచ్చాడు.',
    'Young Narendra was a curious boy who loved learning.\n\nOne day, his friends were frightened by a story about a ghost in a tree. Narendra wanted to think for himself and find out the truth.\n\nThat little boy later became Swami Vivekananda, inspiring people around the world.',
    'భయపడకు. ఆలోచించు. నిన్ను నువ్వు నమ్ము.',
    'Be brave, think clearly and believe in yourself.'
  ]
];
export const PERSONALITIES: Personality[] = entries.map(([nameEn,nameTe,slug,storyTe,storyEn,lessonTe,lessonEn], i) => ({
  nameEn, nameTe, filename: `${String(i+1).padStart(2,'0')}-${slug}.webp`, storyTe, storyEn, lessonTe, lessonEn,
}));
