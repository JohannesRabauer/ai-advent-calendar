# Agent instructions

A tiny Java app in `src/dock`: the loading dock packs tonight's gifts into one
sack, heaviest first (first in goes to the bottom), and prints the total.
Weights are in grams. No build tool. Run it with:

```bash
javac -d out -sourcepath src src/dock/LoadingDock.java
java -cp out dock.LoadingDock
```

A ramble file (`RAMBLE.md`, `sample-ramble.md` or one the user names) is a
dictated transcript: spoken, unedited, with filler words, self-corrections and
misheard words. Treat it as the user's own words about a feature.

- Do not change `src/` or the ramble file unless the user asks for code.
- Write specs to `SPEC.md` unless the user names another file.
