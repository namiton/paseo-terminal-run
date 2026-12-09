import type { Translation } from "./translation";

export const PT_BR_MESSAGES: Translation = {
  action: {
    run: "Executar",
    runAgain: "Executar novamente",
    interrupt: "Interromper",
    openTerminal: "Abrir terminal",
    kill: "Encerrar terminal",
  },
  status: {
    hiddenCharacters: "Contém caracteres ocultos",
    tabCharacters: "Contém tabulações",
    exited: "{{- shell}} · encerrado",
  },
  terminal: {
    name: "Executar: {{- command}}",
    output: "Terminal",
    input: "Entrada do terminal",
  },
  settings: {
    section: "Saída",
    visibleLines: "Linhas visíveis",
    lines_one: "{{count}} linha",
    lines_other: "{{count}} linhas",
    readFailed: "Não foi possível carregar as configurações: {{- error}}",
    saveFailed: "Não foi possível salvar as configurações: {{- error}}",
  },
};
