---
title: I tried six tiling window managers. What I wanted was Spaces.
description: What a tiling window manager has to give up to work on a Mac, why I kept switching between them, and the one small feature I kept rebuilding.
date: 2026-07-12
topic: mimi
draft: true
---

If you drive your Mac from the keyboard, you probably want what I wanted. Every app has a place, and one key takes you there. You don't click the Dock, and you don't swipe across five desktops looking for the window you left somewhere.

For two years I looked for that in tiling window managers. I went through six of them on this Mac, AeroSpace, yabai, rift, glide-wm, paneru and hyprspace, and came back to some more than once. My machine config lives in git, so every change of heart is on the record. Reading it back is a little embarrassing. It's also how I finally worked out what I was after.

## What macOS lets a window manager do

A tiling window manager arranges windows for you. Open a second app and the screen splits in two. Nothing overlaps, and everything moves from the keyboard. On Linux the window manager is part of the system, so it decides everything. On a Mac it's just another app.

That app gets one official tool, the Accessibility API. It's the interface screen readers use, and it lets a program find another app's windows, move them and resize them. It stops at Spaces, the Mac's own virtual desktops. There's no public way for a program to switch to a Space, or to send a window to one.

Every tiling manager on macOS has to answer that gap, and the two best known answer it in opposite ways. yabai loads a small piece of its own code into the Dock, the process that runs Spaces and Mission Control. macOS only allows that with part of System Integrity Protection turned off. AeroSpace leaves Spaces alone and builds workspaces of its own instead.

Both work, and both cost something. Turning off SIP on the machine I earn a living with is a real trade. AeroSpace's workspaces sit beside macOS rather than in it, so Mission Control and the trackpad swipe don't know they exist. The newer managers, rift, glide-wm and paneru, were young and moving fast, and each had rough edges of its own.

## One missing thing at a time

Looking back, every switch was over one thing. A manager would do nearly everything I wanted, then one gap would wear on me until I tried the next. The next would close that gap and open another.

In October 2025 I tried rift and paneru within a few days of each other, then went back and committed "revert back to use aerospace, the best by far". Six weeks later I was on rift. In January I went back to yabai with SIP left on, and listed in the commit what that cost me. One line was "no app rule (sad), manually move app to spaces". The next day I was trying glide-wm.

It took me far too long to see the pattern in that list.

## The patch I kept writing

Whatever the manager, the thing I kept fixing was never the tiling. When I tried plain macOS for about seven weeks around the turn of 2025, the first things I wrote were a script to put each app on the Space I wanted, and a key to move a window to another Space. A year later, back on yabai with SIP on, the first item in that commit was my own way of moving apps to Spaces, again. On glide-wm, the next commits were about the same script.

The feature was always the same. Each app lives on its own Space. One key jumps to a Space. Another sends the focused window there and follows it. Tiling was pleasant, but this is what I kept rebuilding.

That feature is small, and macOS already has most of it. Spaces exist, Mission Control shows them, and the trackpad moves between them. All I was missing was those keys on top.

## Spaces with a few keys

The first version was crude. By this spring I was using [Neru](/posts/why-i-built-neru) all day, my tool for clicking things without a mouse, and Neru can bind a key to a list of mouse actions. macOS already carries a window to another Space if you're holding it by the title bar when you switch. So my key grabbed the title bar, pressed the shortcut for the Space and let go. It took fourteen actions per key, and it worked without any help from the window manager I was still running.

Next I gave Neru proper actions for it, one to switch to a Space by number and one to move the focused window there, both with SIP left on. Switching works by pretending to be a trackpad swipe, and moving a window uses private macOS calls, so I wrote a warning above each one in the docs. The one on moving windows says why I built it, "reducing dependency on tiling window managers in favour of macOS-native space management".

They didn't stay in Neru for long. Neru is for clicking things without a mouse, and it had started managing windows. I had a small project called [mimi](https://github.com/y3owk1n/mimi) that ran shell commands when things happened on the Mac, so I moved the Space and window actions there, and mimi became a tool for exactly this. Earlier this month I deleted the configs for rift, glide-wm, AeroSpace and yabai from my machine.

## What I use now

Plain Spaces. Hyper and a number jumps to that Space. Alt, Shift and a number sends the focused window there and follows it. Alt with H, J, K or L moves focus to the window in that direction, the same keys I use in my editor. Hyper and a letter opens the apps I use most. A few more keys snap a window to half the screen or centre it. Everything else stays where I put it.

What I like most is how little there is. Mission Control, the trackpad swipe and full-screen apps all behave as they always did, because nothing replaced them. The keys sit on top.

## Who it suits

This suits someone who likes native Spaces and doesn't mind placing windows by hand. If you want every window laid out the moment it opens, a tiling manager still does that, and nothing I run now does.

It also rests on things Apple never promised. The fake swipe and the private calls work on the macOS I have today. Any update may break either. I've accepted that for now, because the alternative was another manager with another catch.
