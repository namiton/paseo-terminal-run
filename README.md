# paseo-terminal-run

A [Paseo](https://paseo.sh) plugin that adds a Run action under the shell code blocks of an agent's messages. Run types the block into a Paseo terminal in the agent's workspace and shows the terminal's output under the block (15 lines by default, adjustable in settings; scrollable, selectable). Press the output to type into the terminal there.

See [OVERVIEW.md](OVERVIEW.md) for the supported languages and limits.

## Install

Requires Paseo 0.19.3 or later, with plugins enabled on the daemon.

```sh
paseo plugin install github:namiton/paseo-terminal-run
```

## License

MIT
