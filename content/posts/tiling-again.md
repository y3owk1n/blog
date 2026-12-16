---
title: I quit tiling window managers. Now a Python file tiles my Mac.
description: I missed having my windows laid out for me, but not someone else's idea of where they go. So mimi runs the layout and I own it, as a short program in my dotfiles.
date: 2026-12-06
topic: mimi
draft: true
---

Every tiling window manager has opinions about where your windows go. When yours differ in one small way, you have two choices. Live with it, or find a manager whose opinions are closer. I took the second choice for two years, and [wrote about it](/posts/six-tiling-window-managers) when I finally stopped and settled on plain Spaces with a few keys from mimi.

That lasted about two months. What I missed was the auto layout. With plain Spaces every new window was mine to place by hand, and after a while that got old. What I didn't want back was someone else's layout, and the next round of switching that would come with it.

## Splitting the job in two

A tiling manager does two jobs. One is talking to macOS. It notices when a window opens, closes or gains focus, works out which Space and display it's on, and moves it. The other is deciding where each window goes. The first job is hard and full of macOS quirks. The second is, underneath, a function from a list of windows to a list of rectangles.

So when tiling came to [mimi](https://github.com/y3owk1n/mimi) in September, it took only the first job. The guide opens by saying so: "mimi does not tile. It runs a program you own whenever the desktop changes". When a window opens, closes or gains focus, mimi runs your program and hands it every window on the display as JSON. The program prints a frame for each window, and mimi moves the windows there. Whatever the program prints as state comes back on its next run, so a layout can remember a tree or a column width without keeping a file. Any language works, as long as it reads stdin and writes stdout.

In July mimi's README promised no tiling paradigm to learn. When tiling landed, I changed it to no tiling paradigm imposed. Tiling is off unless you turn it on, and the space keys work the same either way.

Six layouts ship as starting points, all Python with only the standard library. There's a Hyprland-style split, a niri-style scrolling strip, a yabai-style stack and three simpler ones. mimi doesn't load any of them. You copy one into your config, point mimi at the copy, and from then on it's yours.

## The one I use

I started with the Hyprland one, and a little over an hour later I moved to strip.py. It works like niri. Windows sit in columns on a strip wider than the screen, focusing a window scrolls it into view, and its neighbours peek in at the edges.

My copy differs from the shipped one in a few lines. Columns cycle through quarters of the screen instead of thirds. A list near the top gives my main apps fixed places on the strip, browsers first, then terminals, Notes, chat and mail. Each of those changes was a line or two in a file I own. With a manager, each would have been a feature request, or a reason to switch again.

A week later mimi's rules learned to open an app's windows on a chosen Space, the feature I kept rebuilding in one manager after another. My browsers, terminals and Notes open on Space 1, chat and mail on Space 2.

## What macOS still throws at it

The layout turned out to be the easy half. The work is in the half mimi keeps.

Some apps refuse sizes. Ask for a frame smaller than they like and they keep their own, so mimi watches what they refused and tells the layout each window's minimum. A native tab is a window of its own, so switching tabs looks like one window closing and another opening, and mimi tells the layout which new window took which old one's place. Dragging is expensive. With the drop zone on, mimi shows where a dragged window would land by running the layout while you drag, up to 25 times a second. A Python program started fresh each time pays its startup cost on every run, so mimi can keep the layout running and feed it one line per pass. My config does that.

Animation was a trade too. The first version moved pictures of the windows, which was smooth but needed the Screen Recording permission and more memory. I replaced it with one that steps the real windows through Accessibility, the permission tiling already has. The daemon uses less than half the memory, and apps spend about twice the CPU, because they redraw at every step. I took that trade to stop asking for Screen Recording.

This morning someone reported a tiled window that shrank and grew back when focus changed with Mission Control open. While Mission Control is up, Accessibility reports each window's thumbnail instead of its real frame. mimi took the thumbnail for the window's current frame and animated from there. The report said it plainly, "The layout output is correct throughout." The bug was in the half that talks to macOS, so that's where the fix went. mimi now waits for Mission Control to close before it tiles, and no layout had to change.

## The cost of owning it

Owning the layout has a price, and I wrote it down in the feedback thread the week tiling shipped. Users are more involved, and each user "has to manually look through our example changes if they want to keep it updated".

That includes me. When the shipped strip.py improves, I copy the change into mine by hand. Two months ago that meant teaching my copy about native tabs, so a tab group keeps its place on the strip. It's a small chore, and I'd rather have it than wait on someone else's release.

A user wrote in the same thread that they'd rebuilt the bsp and stacked layouts they wanted on top of mimi. That was the reason I made it. Nobody should have to move to a whole new tool because the one they have is missing one thing.

What's still open is the macOS half. It keeps turning up cases like this morning's, where macOS reports something that isn't quite true and mimi has to learn to tell the difference. The layout itself has been strip.py since that first evening in September, and I haven't wanted to switch.
