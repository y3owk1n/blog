---
title: Vim's keys are a grammar, so I could take them with me
description: How Vim's operators, motions, counts and text objects combine into a small language, why that language needs almost nothing from the editor around it, and what happened when I pulled it out so Neru could edit text read off the screen.
date: 2026-12-14
topic: fude
draft: true
---

Once Vim's keys are in your hands, you stop thinking about them. `ciw` changes a word, `dap` deletes a paragraph, `.` does it again. Then you click into a text box anywhere else, and they're gone, and your fingers type them anyway.

[Neru](/posts/why-i-built-neru), my tool for driving the computer without a mouse, was getting a vim mode. It would read the text on screen, put a cursor on it, and let you move and edit with Vim's keys, in apps that have never heard of Vim. So I needed Vim's keys without Vim, which meant working out what they really are.

## The keys are a language

Most shortcuts are a list you memorize. Knowing what one does tells you nothing about the next. Vim's normal mode is closer to a small language, with words that combine.

Operators are the verbs. `d` deletes, `c` changes, `y` copies, which Vim calls a yank. On their own they do nothing. They wait for something to act on.

Motions are places the cursor can go. `w` is the start of the next word, `$` is the end of the line, `}` is the next blank line. Typed alone, a motion moves the cursor. Typed after an operator, it marks out what the operator acts on, from the cursor to wherever the motion lands. So `dw` deletes up to the next word, and `c$` changes everything to the end of the line.

Text objects are things rather than places. `iw` is the word under the cursor, `ap` is the paragraph around it, and `i"` is whatever sits inside the quotes. They follow an operator, and they don't care where inside the word or paragraph the cursor is.

Counts go in front. `3w` moves three words and `d3w` deletes three. Put a count on both the verb and the motion and they multiply, so `2d3w` deletes six words. fude does the same.

Then `.` repeats the last change, verb, object and count together, wherever the cursor is now.

The point is that you learn pieces, and the pieces combine. Every new motion works with every operator you already know, and every new operator works with every motion. fude leans on this. A program that embeds it can add its own operator or text object, and it works with everything already there.

## What the grammar needs from an editor

Once you see it as a language, ask what it needs to run. Take `ciw`. You need the text, where the cursor is, a rule for what counts as a word, and a way to say "replace these bytes with this". Files, windows, colours and plugins never come into it.

So the grammar is library-shaped. It's rarely built as one. Before this I'd written Neovim plugins in Lua, and none of them had to know what `dw` means, because Neovim already did. The rules live inside the editor, mixed in with everything else it does, and there's no clean way to borrow them.

That's what I built fude around. fude (筆) is a writing brush, and it's a modal editor I started in October, partly for Neru and partly because I wanted to see if I could write an editor. From the first day the spec kept the grammar apart from the editor. One of its decisions says the grammar "reads text through a `Text` interface and acts through a `Host` interface", so that "a program with its own text storage can embed fude's editing model".

The `Text` side is five questions. How long is the text, what's between these two bytes, how many lines are there, where does this line start, and which line is this byte on. The host owns the text, the cursor, marks and undo, and it gets edits back as plain values, a start, an end and the new text. The grammar starts no goroutines, does no I/O and reads no clock. The README shows the idea with a one-line text field as the host:

```go
f := &field{text: "hello big world", marks: map[rune]int{}}
m := vim.New(f)
for _, k := range vim.Keys("wdw") {
	if err := m.Feed(k); err != nil {
		return err
	}
}
// f.text is "hello world"
```

The grammar never learns whose text it is reading. fude's own buffer is one host and a text field is another. [Friendly's CLI](https://git.getfriend.ly/ai/cli/about/) uses fude's `core` and `vim` modules in its TUI.

## Text read off a screen

Neru's host is the strange one. Its text is whatever OCR read off a window, laid out the way the screen shows it. When the grammar asks for an edit, there's no buffer to write to, because the text belongs to some other app. So Neru does what a person would. As the pull request put it, vim mode "clicks the caret into place, selects with Shift+Right and types, then reads the screen again."

The grammar knows none of this. It asked for some bytes to be replaced, and the host found a way. Vim mode went into Neru in November.

It's also the most fragile host. An edit whose text has a character Neru can't type, such as a letter outside ASCII, is refused. And everything depends on the screen being read correctly.

## When a host asks for more

Neru soon asked the grammar for two things fude the editor never needed.

The first was search in other scripts. Neru reads Chinese, Cyrillic, Thai and Arabic off the screen, but its keys came from a US layout, so `/` could never type 深圳 or Борис. Neru's own jump already matched typed letters against a romanized spelling, so 深圳 is `ShenZhen`. Search needed the same trick, and it couldn't be faked in the host. Hand the grammar the romanized text and `y` copies `ShenZhen` instead of 深圳, and edits land on the wrong characters. So fude's patterns learned to match a spelling the host supplies, while every position still points at the real characters.

The second was fonts. fude counts columns, which is right in a terminal. Text on a screen is often set in a proportional font, where an `i` is narrower than an `m`, so the same column on two lines can be in different places. Now a host can measure a line in its own units, and `j` and `k` keep that measure, so in Neru they go straight down the screen.

Neither change does anything for fude the editor. It still counts columns and searches the text as it is. They exist because the grammar has callers that aren't the editor, and the interfaces from the first day gave those changes somewhere to go.

## Where it is

fude is alpha, and while it's 0.x a release can still break the vim module's API. It's my `EDITOR` now, though Neovim is still the reference, and where fude's spec says nothing, a key does what it does in Neovim.

The part I'm least sure of is Neru's side. Since vim mode shipped, fude's grammar has only gained the two changes above, while Neru's fixes have gone into reading the screen, sizing the overlay and typing the right keys. A screen is a much less reliable kind of text than a file, and I don't think Neru is done learning how to read it.
