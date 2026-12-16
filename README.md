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

The book file is never copied into this folder. Only the finished episodes are, as `js/added-*.js`.

Progress is saved in each browser, so your phone and computer keep separate streaks.
