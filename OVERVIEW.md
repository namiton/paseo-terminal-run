# Terminal run

Adds a Run action under the shell code blocks of an agent's messages, so a command the agent suggests runs in a Paseo terminal without copying it, and shows the terminal's output under the block.

## How it works

When an agent message finishes and contains a fenced code block in a shell language, the plugin draws the message itself: the Markdown as Paseo draws it, and under each shell block a Run action. Run creates a terminal in the agent's workspace and working directory, types the block into it, and shows the terminal's output under the block. The output scrolls, and its text can be selected and copied.

After a run, the block also offers Run again (types the block into the same terminal), Interrupt (Ctrl+C), Open terminal (opens the terminal's tab), and Kill terminal.

While the terminal runs, a press on the output lets you type into the terminal there: keys go to the terminal as you press them, including Enter, Backspace, Tab, Escape, the arrow keys, Ctrl combinations and pasted text. Text from an input method is sent once it is committed. On iOS and Android, typed text is sent with the Return key.

Blocks without a language, and messages that are still streaming, keep Paseo's own rendering.

## Setup

- Paseo 0.19.3 or later, with plugins enabled on the daemon.
- `powershell`, `pwsh`, `ps1` and `ps` blocks run in `pwsh`, so PowerShell 7 must be on the daemon's PATH.
- `cmd`, `bat` and `batch` blocks run in `cmd.exe`, on Windows hosts only.
- `bash`, `sh` and `zsh` blocks run in the shell they name, and `shell` blocks in the default shell, on macOS and Linux hosts only.
- Each block starts the shell it names, not the host's default shell, so the shell that reads the block is the one the block was written for.

## Settings

Settings > Plugins > Terminal run sets the output's height, from 5 to 50 lines (15 by default). The value is kept on each device, so a phone and a desktop can use different heights.

The plugin's text follows the Paseo app's language: Arabic, Chinese (Simplified), English, French, Japanese, Korean, Portuguese (Brazil), Russian and Spanish.

## Execution and data

- A command runs only when the user presses Run or Run again. Nothing runs automatically.
- What runs is what the block shows. A block that holds characters a code block does not show (control characters other than tab and line feed, zero-width and bidirectional format characters, the BOM, and line or paragraph separators) has its Run action turned off, and the block says why. So does a block that holds a tab character, because a shell treats a typed tab as completion.
- Pasted text that contains a line break waits in the output until Enter, so no pasted line runs before it is seen; Escape discards it. Hidden characters are removed from pasted text.
- Commands run in a Paseo terminal on the daemon host, with the permissions of the user who runs the daemon, exactly as if they were typed into that terminal.
- The plugin reads terminal output through the Paseo API and keeps it only on screen. It reads no files and sends no data outside the Paseo host.

## Limits

- The output is read about every 0.6 seconds while the block is shown in the timeline and the app is active. It is shown as plain text in the theme's colors; the colors a program prints are not shown, because the plugin API returns terminal output without them.
- The plugin API does not report the terminal's cursor, so the cursor shown in the output is worked out from the keys sent: typing, the arrow keys, Home, End, Backspace, Delete and the common Ctrl shortcuts. After history recall or Tab completion it returns to the end of the line, and it can be off when a program moves the cursor itself.
- Typed characters appear once the terminal echoes them, after about 0.1 seconds. Full-screen programs work better in the terminal's tab.
- Run again first clears text that was typed on the shell's input line and not entered (with Ctrl+C), so the block does not run joined to it. Typing into the output is off while a block is being typed in.
- Run again types the block into its terminal as it is. If the first run left a program waiting for input there, such as a REPL, the block goes to that program, not to the shell.
- The link between a block and its terminal is kept in the app's memory. After the app restarts, the block offers Run, which starts a new terminal; the earlier terminal stays open in its tab.
