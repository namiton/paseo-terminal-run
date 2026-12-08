import type { PluginClientContext } from "@getpaseo/plugin/client";

import { RunnableMessage } from "./client/runnable-message";
import { clearRuns } from "./client/runs";
import { TerminalRunSettingsScreen } from "./client/settings-screen";
import { hasShellBlock, MESSAGE_KIND, MESSAGE_VERSION, messageSchema } from "./shared/blocks";

/**
 * Adds actions under the shell code blocks of an agent's finished messages: run the block in
 * a Paseo terminal of the agent's workspace, and show that terminal's output under the block.
 * A message that is still streaming, or holds no shell block, keeps Paseo's own rendering.
 */
export default function contribute(client: PluginClientContext) {
  const removeTransformer = client.addTimelineTransformer({
    id: "runnable-message",
    query: { itemType: "assistant_message" },
    transform({ item, phase }) {
      if (phase !== "complete" || !hasShellBlock(item.text)) {
        return undefined;
      }
      return {
        items: [
          {
            type: "plugin",
            id: "message",
            kind: MESSAGE_KIND,
            version: MESSAGE_VERSION,
            data: { text: item.text, messageId: item.messageId ?? null },
          },
        ],
      };
    },
  });

  const removeRenderer = client.addTimelineRenderer({
    kind: MESSAGE_KIND,
    version: MESSAGE_VERSION,
    schema: messageSchema,
    Component: RunnableMessage,
  });

  const removeSettings = client.addSettingsScreen({
    id: "terminal-run",
    title: "Terminal run",
    icon: "SquareTerminal",
    Component: TerminalRunSettingsScreen,
  });

  return () => {
    void removeSettings();
    void removeTransformer();
    void removeRenderer();
    clearRuns();
  };
}
