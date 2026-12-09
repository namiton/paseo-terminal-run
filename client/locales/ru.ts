import type { Translation } from "./translation";

export const RU_MESSAGES: Translation = {
  action: {
    run: "Выполнить",
    runAgain: "Выполнить снова",
    interrupt: "Прервать",
    openTerminal: "Открыть терминал",
    kill: "Завершить терминал",
  },
  status: {
    hiddenCharacters: "Содержит скрытые символы",
    tabCharacters: "Содержит символы табуляции",
    exited: "{{- shell}} · завершён",
  },
  terminal: {
    name: "Выполнить: {{- command}}",
    output: "Терминал",
    input: "Ввод в терминал",
  },
  settings: {
    section: "Вывод",
    visibleLines: "Видимые строки",
    lines_one: "{{count}} строка",
    lines_few: "{{count}} строки",
    lines_many: "{{count}} строк",
    lines_other: "{{count}} строки",
    readFailed: "Не удалось загрузить настройки: {{- error}}",
    saveFailed: "Не удалось сохранить настройки: {{- error}}",
  },
};
