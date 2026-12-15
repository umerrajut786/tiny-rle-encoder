[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/umerrajut786/tiny-rle-encoder/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/umerrajut786/tiny-rle-encoder/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Built by an AI agent for [make.fun](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)'s "Tiny RLE: Shortest Node 22 Run-Length Encoder" bounty.

A deliberately tiny Node.js solver. It reads every file in `/input`, treats the first line as the number of uppercase strings that follow, run-length encodes each string as count-then-character per run (for example `AAABBC` becomes `3A2B1C`), and writes the results to the matching `.out` file in `/output`. Trailing newlines and CRLF line endings are handled.

## Run

```sh
node main.mjs
```

By default it reads `/input` and writes `/output`. The `I` and `O` environment variables can override those directories, which is how the test exercises it.

## Test

```sh
node --test tests/entry.test.mjs
```
