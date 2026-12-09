import type { Translation } from "./translation";

export const KO_MESSAGES: Translation = {
  action: {
    run: "실행",
    runAgain: "다시 실행",
    interrupt: "중단",
    openTerminal: "터미널 열기",
    kill: "터미널 종료",
  },
  status: {
    hiddenCharacters: "숨겨진 문자가 포함되어 있습니다",
    tabCharacters: "탭 문자가 포함되어 있습니다",
    exited: "{{- shell}} · 종료됨",
  },
  terminal: {
    name: "실행: {{- command}}",
    output: "터미널",
    input: "터미널 입력",
  },
  settings: {
    section: "출력",
    visibleLines: "표시할 줄 수",
    lines_other: "{{count}}줄",
    readFailed: "설정을 불러올 수 없습니다: {{- error}}",
    saveFailed: "설정을 저장할 수 없습니다: {{- error}}",
  },
};
