# Terminal run

Adds actions under the shell code blocks of an agent's messages, so a command the agent suggests runs in a Paseo terminal without copying it.

## How it works

When an agent message finishes and contains a fenced code block in a shell language, the plugin draws the message itself: the Markdown as Paseo draws it, and under each shell block a Run action. Run creates a terminal in the agent's workspace and working directory, types the block into it, and shows the terminal's output under the block. The output area shows 15 lines by default and scrolls; its text can be selected and copied.

## Settings

Settings > Plugins > Terminal run sets the output's height, from 5 to 50 lines. The value is kept on each device, so a phone and a desktop can use different heights.

After a run, the block also offers Run again (types the block into the same terminal), Interrupt (Ctrl+C), Open terminal (opens the terminal's tab), and End (stops the terminal).

While the terminal runs, a press on the output lets you type into the terminal there: keys go to the terminal as you press them, including Enter, Backspace, Tab, Escape, the arrow keys and Ctrl combinations, and pasted text. Text from an input method is sent once it is committed. On iOS and Android, typed text is sent with the Return key. The output shows no cursor position, and typed characters appear once the terminal echoes them, after about 0.1 seconds. Full-screen programs work better in the terminal's tab.

## Display languages

The plugin's text follows the Paseo app's language: Arabic, Chinese (Simplified), English, French, Japanese, Korean, Portuguese (Brazil), Russian and Spanish.

## Code block languages

- `powershell`, `pwsh`, `ps1`, `ps`: run in `pwsh`. PowerShell 7 must be on the daemon's PATH.
- `cmd`, `bat`, `batch`: run in the default shell on Windows hosts only.
- `bash`, `sh`, `shell`, `zsh`: run in the default shell on macOS and Linux hosts only.

Blocks without a language, and messages that are still streaming, keep Paseo's own rendering.

## Limits

- Commands run only when the user presses Run. Nothing runs automatically.
- The output is read from the terminal about every 0.6 seconds while it is on screen. It is shown as plain text in the theme's colors; the colors a program prints are not shown, because the plugin API returns terminal output without them.
- The link between a block and its terminal is kept in the app's memory; after the app restarts, the block offers Run again and the earlier terminal stays open in its tab.
- The plugin reads no files and sends no data outside the Paseo host.
