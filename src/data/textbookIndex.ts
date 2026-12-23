import type {TextbookLesson} from '../types/textbook';
import {lesson09Tb} from './telugu/lesson09.tb';
import {lesson10Tb} from './telugu/lesson10.tb';
import {lesson11Tb} from './telugu/lesson11.tb';
import {lesson12Tb} from './telugu/lesson12.tb';
import {lesson13Tb} from './telugu/lesson13.tb';
import {lesson14Tb} from './telugu/lesson14.tb';
import {lesson15Tb} from './telugu/lesson15.tb';
import {lesson16Tb} from './telugu/lesson16.tb';
import {lesson17Tb} from './telugu/lesson17.tb';
import {lesson18Tb} from './telugu/lesson18.tb';

/**
 * Central registry linking each Workbook lesson ID to its interactive Textbook module.
 * As new parts (Part 4 – Part 15) are added, simply import and register them here.
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [lesson09Tb.id]: lesson09Tb,
  [lesson10Tb.id]: lesson10Tb,
  [lesson11Tb.id]: lesson11Tb,
  [lesson12Tb.id]: lesson12Tb,
  [lesson13Tb.id]: lesson13Tb,
  [lesson14Tb.id]: lesson14Tb,
  [lesson15Tb.id]: lesson15Tb,
  [lesson16Tb.id]: lesson16Tb,
  [lesson17Tb.id]: lesson17Tb,
  [lesson18Tb.id]: lesson18Tb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}
