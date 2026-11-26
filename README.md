# Funniest Cat Voicemail Greeting

Entry for the make.fun competition
[u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443](https://make.fun/c/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443):
one line, at most 120 characters — the funniest voicemail greeting a cat
would record.

## The entry

> Hi, it’s Miso. Leave a message after the beep — I’m busy knocking your phone off the table. Again.

98 characters. Miso is a deadpan cat recording his own voicemail mid-crime:
the joke is cat-specific (knocking things off tables), the voice is the cat's
own first-person attitude, and the punch lands in the final word.

## How it works

`main.ts` (Node 22+, no dependencies) writes the greeting to
`/output/entry.txt` after checking it against the gate: 1–120 characters,
not only white space.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
