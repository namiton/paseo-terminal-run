import type { Translation } from "./translation";

export const ES_MESSAGES: Translation = {
  action: {
    run: "Ejecutar",
    runAgain: "Volver a ejecutar",
    interrupt: "Interrumpir",
    openTerminal: "Abrir terminal",
    kill: "Terminar terminal",
  },
  status: {
    hiddenCharacters: "Contiene caracteres ocultos",
    tabCharacters: "Contiene tabulaciones",
    exited: "{{- shell}} · finalizado",
  },
  terminal: {
    name: "Ejecutar: {{- command}}",
    output: "Terminal",
    input: "Entrada de terminal",
  },
  settings: {
    section: "Salida",
    visibleLines: "Líneas visibles",
    lines_one: "{{count}} línea",
    lines_other: "{{count}} líneas",
    readFailed: "No se pudo cargar la configuración: {{- error}}",
    saveFailed: "No se pudo guardar la configuración: {{- error}}",
  },
};
