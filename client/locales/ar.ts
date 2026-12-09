import type { Translation } from "./translation";

export const AR_MESSAGES: Translation = {
  action: {
    run: "تشغيل",
    runAgain: "إعادة التشغيل",
    interrupt: "مقاطعة",
    openTerminal: "فتح الطرفية",
    kill: "إنهاء الطرفية",
  },
  status: {
    hiddenCharacters: "يحتوي على أحرف مخفية",
    tabCharacters: "يحتوي على أحرف جدولة",
    exited: "{{- shell}} · انتهى",
  },
  terminal: {
    name: "تشغيل: {{- command}}",
    output: "الطرفية",
    input: "إدخال الطرفية",
  },
  settings: {
    section: "المخرجات",
    visibleLines: "عدد الأسطر المعروضة",
    lines_zero: "{{count}} سطر",
    lines_one: "{{count}} سطر",
    lines_two: "{{count}} سطر",
    lines_few: "{{count}} أسطر",
    lines_many: "{{count}} سطرًا",
    lines_other: "{{count}} سطر",
    readFailed: "تعذّر تحميل الإعدادات: {{- error}}",
    saveFailed: "تعذّر حفظ الإعدادات: {{- error}}",
  },
};
