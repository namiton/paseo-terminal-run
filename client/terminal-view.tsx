// The output of a block's terminal, read about every 0.6 seconds. While the terminal runs, a
// press on the output focuses a hidden input field, and the keys typed there go straight to
// the terminal.

import { useSettings, useTranslation, type PluginTimelineItemProps, type usePaseo } from "@getpaseo/plugin/client";
import { TextInput } from "@getpaseo/plugin/client/ui";
import { type ReactElement, useCallback, useEffect, useRef, useState } from "react";
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  Text,
  type TextInput as NativeTextInput,
  type TextInputKeyPressEventData,
  View,
} from "react-native";

import { type KeyPress, terminalBytesOf } from "../shared/keys";
import { DEFAULT_VISIBLE_LINES, displaySettings } from "../shared/settings";
import { messages } from "./translations";
import { hasTextSelection, watchComposition } from "./web";

type Colors = PluginTimelineItemProps["theme"]["colors"];
type Paseo = ReturnType<typeof usePaseo>;

const LINE_HEIGHT = 17;
const OUTPUT_PADDING = 8;

/** How often the output is read while it is on screen. */
const POLL_MS = 600;

/** Reads soon after a key press, so the echo shows without waiting for the next tick. */
const ECHO_READ_DELAYS_MS = [60, 200] as const;

/** The most output lines kept on screen. */
const MAX_LINES = 2000;

const IS_WEB = Platform.OS === "web";

function trimTrailingBlank(lines: readonly string[]): string[] {
  let end = lines.length;
  while (end > 0 && (lines[end - 1] ?? "").trim() === "") {
    end--;
  }
  return lines.slice(Math.max(0, end - MAX_LINES), end);
}

export function TerminalView({
  paseo,
  terminalId,
  live,
  colors,
  onEnded,
}: {
  paseo: Paseo;
  terminalId: string;
  live: boolean;
  colors: Colors;
  onEnded: (ended: boolean) => void;
}): ReactElement {
  const [lines, setLines] = useState<string[]>([]);
  const [focused, setFocused] = useState(false);
  const [pending, setPending] = useState("");
  const { t } = useTranslation(messages);
  const settings = useSettings(displaySettings);
  const visibleLines = settings.status === "ready" ? settings.values.visibleLines : DEFAULT_VISIBLE_LINES;

  const scrollRef = useRef<ScrollView>(null);
  const inputRef = useRef<NativeTextInput>(null);
  const stickToBottom = useRef(true);
  const readNow = useRef<() => void>(() => {});
  const pendingRef = useRef("");
  const composing = useRef(false);

  useEffect(() => {
    if (!live) {
      return undefined;
    }
    let alive = true;
    let previous = "";
    let emptyReads = 0;
    const handle = paseo.terminals.ref(terminalId);

    const read = async (): Promise<void> => {
      try {
        const capture = await handle.capture({ start: -MAX_LINES, stripAnsi: true });
        if (!alive) {
          return;
        }
        if (capture.lines.length === 0) {
          emptyReads++;
          if (emptyReads >= 3 && (await handle.refresh()) === null && alive) {
            onEnded(true);
          }
          return;
        }
        emptyReads = 0;
        const next = trimTrailingBlank(capture.lines);
        const joined = next.join("\n");
        if (joined !== previous) {
          previous = joined;
          setLines(next);
        }
      } catch {
        // A failed read is retried on the next tick.
      }
    };

    readNow.current = () => void read();
    void read();
    const timer = setInterval(() => void read(), POLL_MS);
    return () => {
      alive = false;
      readNow.current = () => {};
      clearInterval(timer);
    };
  }, [paseo, terminalId, onEnded, live]);

  useEffect(() => {
    if (!live) {
      inputRef.current?.blur();
    }
  }, [live]);

  const setPendingText = useCallback((text: string) => {
    pendingRef.current = text;
    setPending(text);
  }, []);

  const send = useCallback(
    (data: string) => {
      if (data === "") {
        return;
      }
      paseo.terminals.ref(terminalId).write(data);
      stickToBottom.current = true;
      for (const delay of ECHO_READ_DELAYS_MS) {
        setTimeout(() => readNow.current(), delay);
      }
    },
    [paseo, terminalId],
  );

  const flushPending = useCallback(
    (suffix: string) => {
      const text = pendingRef.current.replace(/\r?\n/g, "\r");
      setPendingText("");
      send(text + suffix);
    },
    [send, setPendingText],
  );

  // On the web, composed text (Japanese and other input methods) goes out once it is committed.
  const inputNode = useCallback(
    (node: NativeTextInput | null) => {
      inputRef.current = node;
    },
    [],
  );
  useEffect(() => {
    return watchComposition(inputRef.current, (isComposing) => {
      composing.current = isComposing;
      if (!isComposing) {
        setTimeout(() => flushPending(""), 0);
      }
    });
  }, [flushPending, live]);

  const onChangeText = useCallback(
    (text: string) => {
      pendingRef.current = text;
      if (IS_WEB && !composing.current) {
        flushPending("");
        return;
      }
      setPending(text);
    },
    [flushPending],
  );

  const onKeyPress = useCallback(
    (event: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
      const press = event.nativeEvent as TextInputKeyPressEventData & Partial<KeyPress> & { isComposing?: boolean };
      if (composing.current || press.isComposing === true) {
        return;
      }
      if (press.key === "Enter") {
        if (IS_WEB) {
          event.preventDefault();
          flushPending("\r");
        }
        return;
      }
      if (press.key === "Backspace" && pendingRef.current !== "") {
        return;
      }
      const bytes = terminalBytesOf(press);
      if (bytes !== null) {
        event.preventDefault();
        send(bytes);
      }
    },
    [flushPending, send],
  );

  const focusInput = useCallback(() => {
    if (live && !hasTextSelection()) {
      inputRef.current?.focus();
    }
  }, [live]);

  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    stickToBottom.current = contentOffset.y + layoutMeasurement.height >= contentSize.height - LINE_HEIGHT;
  }, []);

  const onContentSizeChange = useCallback(() => {
    if (stickToBottom.current) {
      scrollRef.current?.scrollToEnd({ animated: false });
    }
  }, []);

  const typing = live && focused;
  const head = lines.length > 1 ? `${lines.slice(0, -1).join("\n")}\n` : "";
  const last = lines[lines.length - 1] ?? "";

  return (
    <View>
      <Pressable
        accessibilityLabel={t("terminal.output")}
        disabled={!live}
        onPress={focusInput}
        style={{
          borderRadius: 6,
          borderWidth: 1,
          borderColor: typing ? colors.accent : colors.border,
          backgroundColor: colors.surface1,
        }}
      >
        <ScrollView
          ref={scrollRef}
          nestedScrollEnabled
          onScroll={onScroll}
          scrollEventThrottle={32}
          onContentSizeChange={onContentSizeChange}
          style={{ maxHeight: visibleLines * LINE_HEIGHT + OUTPUT_PADDING * 2 }}
          contentContainerStyle={{ padding: OUTPUT_PADDING }}
        >
          <Text
            selectable
            style={{ color: colors.foreground, fontFamily: "monospace", fontSize: 12, lineHeight: LINE_HEIGHT }}
          >
            {head}
            {last}
            {typing ? <Text style={{ color: colors.accent }}>{`${pending}▏`}</Text> : null}
          </Text>
        </ScrollView>
      </Pressable>
      {live ? (
        <TextInput
          ref={inputNode}
          value={pending}
          onChangeText={onChangeText}
          onKeyPress={onKeyPress}
          onSubmitEditing={IS_WEB ? undefined : () => flushPending("\r")}
          submitBehavior="submit"
          multiline={IS_WEB}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          caretHidden
          contextMenuHidden
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          spellCheck={false}
          accessibilityLabel={t("terminal.input")}
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: 1,
            height: 1,
            padding: 0,
            borderWidth: 0,
            opacity: 0,
          }}
        />
      ) : null}
    </View>
  );
}
