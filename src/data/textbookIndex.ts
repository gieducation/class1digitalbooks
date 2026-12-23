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
import {enU3_1NumbersTb} from './english/u3_1_numbers.tb';
import {enU3_2ColoursTb} from './english/u3_2_colours.tb';
import {enU4_1FruitsTb} from './english/u4_1_fruits.tb';
import {enU4_2VegetablesTb} from './english/u4_2_vegetables.tb';
import {enU5_1AnimalsTb} from './english/u5_1_animals.tb';
import {enU5_2BirdsTb} from './english/u5_2_birds.tb';
import {enU6_1DaysTb} from './english/u6_1_days.tb';
import {enU6_2SeasonsTb} from './english/u6_2_seasons.tb';
import {maU4Numbers10_20Tb} from './maths/u4_numbers10_20.tb';
import {maU5Numbers21_100Tb} from './maths/u5_numbers21_100.tb';
import {maU6MoneyTb} from './maths/u6_money.tb';
import {maU7MeasureTb} from './maths/u7_measure.tb';
import {maU8TimeTb} from './maths/u8_time.tb';
import {maU9ShapesTb} from './maths/u9_shapes.tb';

/**
 * Central registry linking each Workbook lesson ID to its interactive Textbook module.
 * As new parts (Part 10 – Part 15: Maths Magic) are added, simply import and register them here.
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
  [enU3_1NumbersTb.id]: enU3_1NumbersTb,
  [enU3_2ColoursTb.id]: enU3_2ColoursTb,
  [enU4_1FruitsTb.id]: enU4_1FruitsTb,
  [enU4_2VegetablesTb.id]: enU4_2VegetablesTb,
  [enU5_1AnimalsTb.id]: enU5_1AnimalsTb,
  [enU5_2BirdsTb.id]: enU5_2BirdsTb,
  [enU6_1DaysTb.id]: enU6_1DaysTb,
  [enU6_2SeasonsTb.id]: enU6_2SeasonsTb,
  [maU4Numbers10_20Tb.id]: maU4Numbers10_20Tb,
  [maU5Numbers21_100Tb.id]: maU5Numbers21_100Tb,
  [maU6MoneyTb.id]: maU6MoneyTb,
  [maU7MeasureTb.id]: maU7MeasureTb,
  [maU8TimeTb.id]: maU8TimeTb,
  [maU9ShapesTb.id]: maU9ShapesTb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}
