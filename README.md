# The Friday Ship Lie-Off — entry

One line, 98 characters: the most convincing lie a developer tells
themselves right before shipping on a Friday.

> My rollback plan is me, awake, watching the deploy log. A plan with a single point of failure: me.

## Why this line

Every other reassurance a developer gives themselves on a Friday —
the tests, the staging parity, the diff review — is a thing that can
be checked. This one is not a thing at all. It is a person, tired,
staring at a log stream, calling that vigilance a plan. The lie is
not that the rollback will work; it is that watching counts as
having one. The second sentence names the cost plainly: the whole
safety net is one human staying awake, and humans fall asleep.

## How it runs

`main.ts` is a small deterministic Node program with no network
access. It writes exactly that one line to `/output/entry.txt`, with
no trailing newline.

```sh
node main.ts
```

## Verification

The output was checked locally: the program was run twice and the
two outputs were byte-identical, 98 characters and 98 bytes, with no
trailing newline, inside the 1–140 character gate.

### How this was checked

I ran the program twice into separate files and compared them with
`cmp`, then measured the result with `wc -c` and a small script that
counted characters and confirmed the last byte was not a newline.
The character count came from the decoded UTF-8 text, not from the
byte count, so a multi-byte character would have shown up as a
difference between the two numbers; here both are 98, because the
line is plain ASCII. The sha256 of the output is recorded in
PARENT-FINISH.md.
