// The plugin's tab under Settings > Plugins: the output's height in lines.

import { type PluginSurfaceProps, useSettings } from "@getpaseo/plugin/client";
import { Loading, ScrollView, SettingsSection, SettingsSelect } from "@getpaseo/plugin/client/ui";
import type { ReactElement } from "react";
import { Text, View } from "react-native";

import { DEFAULT_VISIBLE_LINES, VISIBLE_LINE_CHOICES, displaySettings } from "../shared/settings";

export function TerminalRunSettingsScreen({ theme, layout }: PluginSurfaceProps): ReactElement {
  const settings = useSettings(displaySettings);

  let body: ReactElement;
  if (settings.status === "loading") {
    body = <Loading />;
  } else if (settings.status === "error") {
    body = (
      <Text style={{ color: theme.colors.statusDanger, fontSize: 13 }}>
        設定を読み込めません: {settings.error}
      </Text>
    );
  } else {
    const revision = settings.revision;
    const current = settings.status === "ready" ? settings.values.visibleLines : DEFAULT_VISIBLE_LINES;
    const choices: number[] = [...VISIBLE_LINE_CHOICES];
    if (!choices.includes(current)) {
      choices.push(current);
      choices.sort((left, right) => left - right);
    }
    body = (
      <SettingsSection title="出力">
        <SettingsSelect<string>
          label="表示行数"
          error={
            settings.status === "invalid"
              ? `設定を読み込めません: ${settings.error}`
              : settings.saveError === null
                ? null
                : `保存できませんでした: ${settings.saveError}`
          }
          value={String(current)}
          options={choices.map((lines) => ({ label: `${lines} 行`, value: String(lines) }))}
          disabled={settings.saving}
          onValueChange={(value) => {
            void settings.save({ visibleLines: Number(value) }, revision);
          }}
        />
      </SettingsSection>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.surface0 }}>
      <View style={{ padding: layout.compact ? 16 : 24, gap: 16 }}>{body}</View>
    </ScrollView>
  );
}
