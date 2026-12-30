import type { Paper1MatchingItem, Paper1Passage } from './paper1Types';
import { PAPER1_PASSAGES_A } from './paper1PassagesA';
import {
  PAPER1_SC21_SHAT_GAMBUJ,
  PAPER1_SC24_BAIKAL,
  PAPER1_SC25_FLORAL,
} from './paper1U8WorldHeritage';
import { PAPER1_SC29_MERCHANT } from './paper1U11Merchant';
import { PAPER1_SC30_MY_ROOTS } from './paper1U12Roots30B';
import { PAPER1_SC31_MAINUL } from './paper1U12Roots31B';
import { PAPER1_SC32_MADHUSUDAN, PAPER1_SC33_LONELINESS } from './paper1U12Roots32C';
import { PAPER1_SC36_RENEWABLE1 } from './paper1U14Energy36C';
import { PAPER1_SC37_RENEWABLE2 } from './paper1U14Energy37';
import { PAPER1_SC38_SOCIAL, PAPER1_SC39_GRAFFITI } from './paper1U15SocialPart2';
import { PAPER1_MATCHING_A } from './paper1MatchingA';
import { PAPER1_MATCHING_B } from './paper1MatchingB';

export const PAPER1_PASSAGES_B: Paper1Passage[] = [
  PAPER1_SC24_BAIKAL,
  PAPER1_SC21_SHAT_GAMBUJ,
  PAPER1_SC25_FLORAL,
  PAPER1_SC29_MERCHANT,
  PAPER1_SC30_MY_ROOTS,
  PAPER1_SC31_MAINUL,
  PAPER1_SC32_MADHUSUDAN,
  PAPER1_SC33_LONELINESS,
  PAPER1_SC36_RENEWABLE1,
  PAPER1_SC37_RENEWABLE2,
  PAPER1_SC38_SOCIAL,
  PAPER1_SC39_GRAFFITI,
];

export const PAPER1_PASSAGES: Paper1Passage[] = [...PAPER1_PASSAGES_A, ...PAPER1_PASSAGES_B];

export const PAPER1_MATCHING_ALL: Paper1MatchingItem[] = [
  ...PAPER1_MATCHING_A,
  ...PAPER1_MATCHING_B,
];

export function getPassagesByUnit(unitNumber: number): Paper1Passage[] {
  return PAPER1_PASSAGES.filter((p) => p.unitNumber === unitNumber);
}
