import type { Translation } from "./translation";

export const JA_MESSAGES: Translation = {
  action: {
    run: "実行",
    runAgain: "再実行",
    interrupt: "中断",
    openTerminal: "ターミナルを開く",
    kill: "終了",
  },
  status: {
    hiddenCharacters: "表示されない文字を含みます",
    tabCharacters: "タブ文字を含みます",
    exited: "{{- shell}} · 終了済み",
  },
  terminal: {
    name: "実行: {{- command}}",
    output: "ターミナル",
    input: "ターミナルへの入力",
  },
  settings: {
    section: "出力",
    visibleLines: "表示行数",
    lines_other: "{{count}} 行",
    readFailed: "設定を読み込めません: {{- error}}",
    saveFailed: "設定を保存できません: {{- error}}",
  },
};
