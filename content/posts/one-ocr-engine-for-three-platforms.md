---
title: Apple's OCR is great. Linux doesn't ship one.
description: Reading a screen so you can click it is a different job from reading a document. Why Neru needed one engine for that job on three platforms, why Apple's Vision is the bar it has to meet, and where it still falls short.
date: 2026-11-29
topic: yomi
draft: true
---

[Neru](/posts/why-i-built-neru) puts a label on anything you can click. When an app leaves its accessibility tree empty, Neru takes a picture of the window and reads the text.

On a Mac that was the easy part. Apple's Vision framework does OCR well and comes with the system. Linux ships no OCR at all, and Windows has one that needs a language pack per language. Trying to make all three behave the same taught me that reading a screen so you can click it is its own problem, and most OCR isn't built for it.

## A screen is not a page

Most OCR grew up on documents. A scanned page has large black text on white paper, and nobody minds waiting a second for it, as long as the words come out right and in order.

A screen is harder in almost every way. Interface text is small, often 11 to 30 pixels tall. It sits on coloured bars, gradients, dark backgrounds and the plain parts of pictures. An icon beside a word can look a lot like a letter. A display scaled to 125% or 150% draws text at fractional sizes and leaves a faint halo beside every stroke. And one window can mix English with Chinese or Arabic, with no language setting to say which is which.

What you need back is different too. For a click, the box matters as much as the word. A hint goes where the word sits, and in Neru's vim mode the cursor goes to a single character, so a box that's a few pixels off puts the cursor in the wrong place. A stray read on a smudge becomes a label on nothing. And all of it has to arrive between one keystroke and the next.

## Vision is the bar

Vision is very good at this, and the obvious thing to measure against. But it's a general reader with two modes.

Its accurate mode reads interface text well. It also takes from 85 ms to nearly two seconds a page on my test sets, and the first time it meets a new script it compiles its models for up to a minute. Its fast mode is quick enough for a keystroke, so that's what Neru's hints used. On my sets, fast mode reads Western interface text at 37% at 1x and 57% at 2x, and other scripts barely at all.

Vision is built to read everything, and a narrow job on a tight deadline forces a choice between its speed and its accuracy. I wanted a reader that didn't make me choose.

## Three engines behind one feature

Linux and Windows had it worse. On Linux, Neru read with tesseract, which made it a requirement whatever strategy you used. Each script needed its own language package, named differently on Fedora, Debian and Arch. On Windows, Windows.Media.Ocr wanted an OCR pack per language.

tesseract was also slow for this. On my benchmark pages it took 862 ms for an English page and 9 to 12.5 seconds for a Chinese, Japanese or Korean one. To be fair, tesseract ran with the host busy and my engine ran in an idle VM, so the real gap is smaller. Nine seconds is still a long time to wait for a label.

Worse, I had three engines behind one feature, each with its own bridge into Neru, its own packaging and its own way of being wrong. A fix to where one engine put its boxes did nothing for the other two.

## One engine, small enough to carry

So instead of a better engine for Linux, I wrote one engine for all three, [yomi](https://github.com/y3owk1n/yomi). Its scope fits in a few lines. Read interface text word for word, with a box for every word. Be faster than each platform's own OCR, on the CPU alone. Need nothing installed or downloaded. And the line that's the whole reason for it, "One code path everywhere, so a fix on one platform holds on the others."

yomi is pure Go, and its models are compiled into the program that uses it. There's one small network per family of scripts, and a router picks the family for each line, so nobody sets a language. All of them together come to 7.1 MB.

Before each family trained, I fixed its pass mark. Where Vision reads a script, the family had to read at least as well as Vision's accurate mode. Where Vision doesn't, it had to reach 85% or 90% on its own.

The single code path paid off quickly. That halo from fractional scaling moved yomi's idea of the background, and Arabic and Hebrew at those scales fell from 85% to 67% before I noticed, because every benchmark at the time read whole scales. I fixed it once, in yomi, and every platform got the fix.

## Where Vision is still better

On the Mac's own interface strings, yomi met the mark for Western and CJK text. Through Neru's own path, on 28 captures of real apps and web pages, Neru with yomi read the text of 44.7% of clickable elements, against 29.7% with Vision, and a vim read went from a median of 726 ms to about 40.

But Vision is still the better reader in places. Arabic trails it by 2.8 points at 2x, and by 6 to 10 on an open set of interface pages from Firefox's translations. Hindi trails by 1.4 to 1.9 points. Most of yomi's lead on those 28 captures comes from scripts Vision doesn't read, like Hebrew and Georgian. On the 23 captures in scripts Vision does read, Vision was slightly ahead, 84.3% to 83.7%. yomi also makes more stray reads away from text, 182 to Vision's 108. On websites, most of what Vision reads and yomi misses is text inside pictures, text dimmed behind a cookie or sign-in dialog, and text only a few pixels tall.

These are my own benchmarks, too. The open set is public, but the pages of the Mac's interface strings and the live captures aren't.

## Not merged

The change to Neru is [#2021](https://github.com/y3owk1n/neru/pull/2021), and it's still a draft. It swaps all three engines for yomi and deletes their bridges, so Linux no longer needs tesseract and Windows no longer needs an OCR pack. The models add about 7 MB to Neru's binary.

yomi is pinned to an untagged commit and needs a real release first. I also set a bar before yomi can replace any platform's OCR. It has to pass Neru's tests there, read every set at least as well as that platform's engine and make no more stray words. On 26 November it met that everywhere except Arabic at 2x, Hindi against Vision, and one Southeast Asian set at 2x, where it was 0.2 points short of tesseract. Until those close and the branch merges, Neru on `main` still reads with Vision, tesseract and Windows.Media.Ocr.

Vision showed me what good looks like on a Mac. The goal is to match it for what Neru needs, be just as fast on Linux and Windows, and stay small enough to ship inside Neru, so a fix I make once holds everywhere.
