import type { Translation } from "./translation";

export const ZH_CN_MESSAGES: Translation = {
  action: {
    run: "运行",
    runAgain: "重新运行",
    interrupt: "中断",
    openTerminal: "打开终端",
    kill: "终止终端",
  },
  status: {
    hiddenCharacters: "包含不可见字符",
    tabCharacters: "包含制表符",
    exited: "{{- shell}} · 已退出",
  },
  terminal: {
    name: "运行：{{- command}}",
    output: "终端",
    input: "终端输入",
  },
  settings: {
    section: "输出",
    visibleLines: "显示行数",
    lines_other: "{{count}} 行",
    readFailed: "无法加载设置：{{- error}}",
    saveFailed: "无法保存设置：{{- error}}",
  },
};
