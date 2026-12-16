# Shelf scroll

A feed of short, tap-through stories from books, made to replace doomscrolling.

Scroll up for the next story. Tap or swipe sideways to go deeper.

## Run it

```
npm run dev
```

Then open http://localhost:5173. Nothing to install except [Node](https://nodejs.org).

## Add a book

Open the feed picker and choose **Add a book** (PDF, EPUB or text), or run:

```
npm run add -- book.epub --title "Title" --author "Author" --count 12
npm run add -- --remove book-id
```

This needs [Claude Code](https://code.claude.com), signed in with `claude auth login`. It picks the best stories, writes an episode for each, checks them against the book's text, and throws out the ones that don't hold up. It only works on your own computer. The hosted copy is read-only.

A finished book is sent to the hosted copy automatically, and that copy is public. Untick **Send it to my phone**, or add `--here`, to keep one on this computer. If sending failed, or after removing a book:

```
npm run live
```

## The voice

The speaker button plays recordings from `voice/`, made on this computer with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (free, no account). New books are recorded when you add them. After editing an episode by hand:

```
npm run record
```

The voice itself lives in `.voice/`, which isn't on GitHub. To set it up again:

```
python3 -m venv .voice/boot && .voice/boot/bin/pip install uv
.voice/boot/bin/uv venv --python 3.12 .voice/env
.voice/boot/bin/uv pip install --python .voice/env/bin/python kokoro==0.9.4 soundfile https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
```

It fetches the voice (330 MB) the first time it runs. To pick another one, change `VOICE` in `record.js`.

The book file is never copied into this folder. Only the finished episodes are, as `js/added-*.js`.

Progress is saved in each browser, so your phone and computer keep separate streaks.
