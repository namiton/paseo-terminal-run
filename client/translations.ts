// The plugin's UI text in each language the Paseo app offers. A language or key that is
// missing here shows in English.

import { defineTranslations } from "@getpaseo/plugin/client";

import { AR_MESSAGES } from "./locales/ar";
import { EN_MESSAGES } from "./locales/en";
import { ES_MESSAGES } from "./locales/es";
import { FR_MESSAGES } from "./locales/fr";
import { JA_MESSAGES } from "./locales/ja";
import { KO_MESSAGES } from "./locales/ko";
import { PT_BR_MESSAGES } from "./locales/pt-BR";
import { RU_MESSAGES } from "./locales/ru";
import { ZH_CN_MESSAGES } from "./locales/zh-CN";

export const messages = defineTranslations({
  resources: {
    en: EN_MESSAGES,
    ar: AR_MESSAGES,
    es: ES_MESSAGES,
    fr: FR_MESSAGES,
    ja: JA_MESSAGES,
    ko: KO_MESSAGES,
    "pt-BR": PT_BR_MESSAGES,
    ru: RU_MESSAGES,
    "zh-CN": ZH_CN_MESSAGES,
  },
});
