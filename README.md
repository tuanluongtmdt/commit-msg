# The Monday Morning Commit Message

Entry for `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`.

## The line

> Revert Friday's 'quick fix': it looked fine all weekend only because nobody used production until Monday's first customer at 6:03am

## Why this line

- **Commit-message voice:** it opens with the imperative `Revert ...`, the way a real
  fix commit is written, and names the offending change (Friday's "quick fix").
- **The joke is a reversal:** the fix did not survive the weekend because it was good;
  it only *looked* fine because nobody used production at all until Monday's first
  customer at 6:03am. The break is discovered by the most ordinary event possible —
  the first customer of the week.
- **Plausible:** a Friday deploy that goes unexercised over a quiet weekend and is
  exposed on Monday morning is something an engineer would actually type.
- **Quick and fresh:** one sentence, one clause after the colon, with a specific time
  (6:03am) instead of the oldest excuses in the book.

## How to run

```sh
node main.ts
```

Writes one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when
the variable is unset). Node 22, no dependencies, deterministic: two runs produce
byte-identical output.
