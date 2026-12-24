// Daily biographies for the Home personality feature. Original child-friendly summaries.
export interface Personality {
  nameEn: string; nameTe: string; filename: string;
  storyTe: string; storyEn: string; lessonTe: string; lessonEn: string;
}
const entries: [string,string,string,string,string,string,string][] = undefined;
export const PERSONALITIES: Personality[] = entries.map(([nameEn,nameTe,slug,storyTe,storyEn,lessonTe,lessonEn], i) => ({
  nameEn, nameTe, filename: `${String(i+1).padStart(2,'0')}-${slug}.webp`, storyTe, storyEn, lessonTe, lessonEn,
}));
