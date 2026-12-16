---
title: My Linux support table was green. One setting did nothing.
description: Neru's table of what works on Linux was green for scrolling, and it was right. A two-line setting in your config still did nothing at all. So I changed what the table counts.
date: 2026-08-23
topic: Neru
draft: true
---

Put these two lines in a Neru config on Linux, and until recently nothing would complain.

```toml
[smooth_scroll]
enabled = true
```

The file loaded. The validator checked the values. The daemon started. Then you scrolled, and the page jumped exactly as it did with the setting off. On macOS those two lines make a scroll glide. On Linux they were read, checked and ignored, and nothing told you.

For a config file, I think that's the worst kind of bug. A typo gets an error. A setting that quietly does nothing leaves you wondering whether the syntax is wrong or the app is.

## A table can be right in every cell

[Neru](/posts/why-i-built-neru) puts labels on what's on your screen so you can click by typing. It started on macOS, and Linux support came in April, on X11 and Wayland. Linux is labelled Beta, which the docs describe as good for daily driving. I don't use Linux day to day, so most of what I know about how it's doing comes from the table behind that label.

That table is the capability matrix in `CROSS_PLATFORM.md`. One row per capability, one column per platform, a mark in each cell. The scrolling row was green on X11, on wlroots compositors and on KDE, and it was true. Neru could send a scroll on all three. The matrix asked whether the scroll subsystem worked, and it did. Whether the scroll glided was a different question, and nothing in the table asked it.

Next to the matrix sat a list of Known Gaps, the things still missing on each platform. Checked against the code, it was wrong both ways. Two of its seven Linux entries weren't gaps, and eight real gaps weren't on it. `neru docs` refused to run on Linux, though another file in the same repo already opened links with `xdg-open`. The function for notifications had an empty body. It didn't even refuse, the way its neighbour for alerts did.

The list was kept at the same level as the matrix, so it asked the same question and missed the same things.

## Count what people can write

A week ago I'd written about [docs that lie to new contributors](/posts/docs-lying-to-new-contributors). On 11 August I wrote another decision record, and its title is the whole idea. "Parity is measured in words, not subsystems."

A word is anything a person can write, so every config option, mode flag, action and command. Parity means each of them does on Linux what it does on macOS. A subsystem is something I built, and it can work while a word that leans on it does nothing.

The promise is made for one Linux setup, wlroots Wayland, which covers sway, Hyprland, niri, River and Wayfire. X11 is more widely used and would have been the obvious pick. But some of its gaps belong to the X server itself. On X11, a program that wants to capture your typing while a mode is open has to take the whole keyboard, so Neru can't let one held modifier through to the app underneath while it keeps the rest. Promising parity there would make the goal unreachable from the start.

Three capabilities are exempt because they only exist on macOS, and that list is closed. Anything else that does nothing is a gap, whatever the matrix says. The record is blunt about the old habit of making each Linux cell match macOS. "A measure that cannot detect its own most recent failure is not a measure."

## Warn, don't refuse

Every option, flag and action now carries a platform column, written down even when the answer is all three. A test fails the build if a word has none, so a new option can't arrive the way smooth scroll did. The docs table is generated from those columns, and so is a warning the daemon prints when it loads.

That warning is what the two lines at the top never got. Refusing to start was the other choice, but one config file is meant to work on every machine you own. If Neru rejected a macOS-only setting on Linux, you'd need two configs, and a silent lie would become a config that won't travel. So the file loads, the daemon runs, and one warning names the settings that mean nothing here.

The other half was seeing Linux at all. Tests that needed a display used to be skipped in CI, because the runner has no screen. A job now runs them against sway in headless mode, a real compositor drawing to nowhere. Then the gaps closed one word at a time, and smooth scroll arrived on every backend.

## On X11 a scroll is a button

Smooth scroll is where counting words earned its keep, because it can't come out the same everywhere.

On wlroots, Neru scrolls through the compositor's virtual pointer, and the amount it sends is continuous. It can send a fraction of a notch and the page moves a little, which is what an animation needs. On X11, a scroll wheel is a set of buttons. Each notch is one press of button 4 or 5, or 6 and 7 for sideways, and there's no such thing as half a press.

So on X11 the animation spreads its curve over whole notches. The default scroll step is exactly one notch, which means a plain scroll on X11 still goes out as a single click, unanimated. Bigger scrolls do glide. A footnote under the matrix says where it stops, and the record admits the X11 part was reasoned from the protocol rather than measured.

## Done, and still Beta

The record had set a rule for leaving Beta. Linux would move to Stable when Known Gaps had no Linux entries for that setup and the sway job had to pass before anything merged. Both came true, and I didn't flip the label.

Stable had been defined as fully featured, which is parity said another way. So the label would have flipped the moment the checklist ran out, with nothing to show Linux held up in real use. Every fix had been proven by a CI job, and none by someone living with it. Stable now means "fully featured *and* proven in use", and the bar is six releases in a row with no Linux-only bug filed. The weak spot is written down too. If few people run Neru on Linux, nobody files bugs, and it could graduate on silence.

## Where it stands

Version 1.51.0 shipped all of this on 14 August. Linux still has words that do nothing. The generated table lists 33, from the Dock and Mission Control options to rectangle detection in the vision strategy. Each has a reason beside it, and the daemon names any you've written.

I'm more comfortable with 33 named gaps than I was with the old green table. The old table was never wrong, and that's why it took so long to notice what it missed. What I still can't see from here is how Linux holds up for someone who uses it all day, and the six-release count only works if those people tell me when it doesn't.
