# Typing Dots, Then Nothing: The One-Liner Contest

[![make.fun](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/lljjyy26/makefun-typing-dots/rank.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/lljjyy26/makefun-typing-dots/reward.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme)

Entry for the make.fun bounty: https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3

## Entry line

> Her dots stopped at 11:47, so I reheated my tea twice, texted Mom 'never mind,' and now she's at my door with soup.

115 characters, one line, within the 140-character cap. The believable
personal detail is the twice-reheated tea; the turn is Mom arriving
with soup after the stray "never mind" text.

## Run

```sh
node main.ts
# or write somewhere else:
OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

The program writes the entry line to `/output/entry.txt` by default, or
to `$OUTPUT_DIR/entry.txt` when `OUTPUT_DIR` is set. Node 22 standard
library only, no dependencies.

## License

MIT — see [LICENSE](LICENSE).
