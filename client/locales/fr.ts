import type { Translation } from "./translation";

export const FR_MESSAGES: Translation = {
  action: {
    run: "Exécuter",
    runAgain: "Réexécuter",
    interrupt: "Interrompre",
    openTerminal: "Ouvrir le terminal",
    kill: "Arrêter le terminal",
  },
  status: {
    hiddenCharacters: "Contient des caractères masqués",
    tabCharacters: "Contient des tabulations",
    exited: "{{- shell}} · terminé",
  },
  terminal: {
    name: "Exécuter : {{- command}}",
    output: "Terminal",
    input: "Saisie du terminal",
  },
  settings: {
    section: "Sortie",
    visibleLines: "Lignes affichées",
    lines_one: "{{count}} ligne",
    lines_other: "{{count}} lignes",
    readFailed: "Impossible de charger les réglages : {{- error}}",
    saveFailed: "Impossible d’enregistrer les réglages : {{- error}}",
  },
};
