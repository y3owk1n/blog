---
title: One fake keypress sent Hyprland through every workspace
description: In September I picked a key for Neru to tap on Wayland because it meant nothing. On Hyprland, a key that means nothing can look exactly like a scroll wheel.
date: 2026-12-16
topic: Neru
draft: true
---

Hold Super on Hyprland with Omarchy's defaults, open a Neru mode, and watch the workspaces go by. One, two, three, about a tenth of a second each, all the way to the last. The mode opens there, nowhere near where you were.

A screen recording on a pull request showed exactly that. The cause was a key I'd picked because it meant nothing.

## The stand-in key

In September I wrote about [how Neru holds the keyboard on Wayland](/posts/wayland-hotkey-delay). Neru grabs every keyboard while it runs, re-sends each key through a virtual keyboard of its own, and keeps back the keys a mode wants. Keeping back the `;` of `Super+;` left the compositor seeing Super go down and up with nothing between, which KDE and GNOME read as a request for the launcher. So whenever Neru keeps a key back under a held modifier, it taps a stand-in key in its place, and the compositor sees a chord.

The stand-in had one job, to be pressed and mean nothing. I picked `KEY_UNKNOWN`, code 240, because it has no symbol in any keyboard layout. That post ended on the part I couldn't check, which was what Hyprland makes of it. Nobody answered on that pull request. This month a different one did.

## Every key has two names

To see what went wrong, you need the two names every key has on Linux.

The first is the key code, the number the kernel sends. It names a position on the keyboard and nothing more. `KEY_A` is 30 whether your layout puts an A there or a Q. The second is the key symbol, or keysym, which is what the key means under your layout. The compositor works it out with a library called xkbcommon. Code 30 becomes `a`, or `q` on a French layout. Code 185, which is F15, becomes `XF86Launch6`. Code 240 becomes nothing, a keysym called `NoSymbol`, whose value is zero.

Shortcuts are mostly written as symbols. When you bind `SUPER, D` in Hyprland, it checks each press for the keysym `d` with Super held. Apps care about symbols too. That's why a key with none felt safe. No app can type it, and nobody can bind it by name.

## Where Hyprland uses zero

Hyprland also lets you bind the scroll wheel, written as `mouse_down` and `mouse_up`. A wheel has no key code and no keysym. So when it turns, Hyprland's bind code builds a key press named `mouse_down` and leaves its keysym at zero. A comment a little further in says it outright. "Scroll events have keysym=0".

So in Hyprland, zero already meant something. It's how the bind code tells a press came from a wheel. The pull request found that a key with no symbol, coming from a virtual keyboard like Neru's, can't be told apart from a turn of the wheel there. The same code 240 sent from a physical keyboard never set it off. That surprised me, because I'd assumed a compositor can't tell the two apart, and the pull request doesn't say why Hyprland does.

Omarchy, a ready-made Arch setup built around Hyprland, ships a default bind, `SUPER + mouse_down`, that moves to the next workspace. Every time Neru kept a key back under Super and tapped its stand-in, Hyprland saw Super and a scroll down, and kept moving until there were no workspaces left.

## Taking Neru out of it

The pull request came from DarellYuhu, on Hyprland 0.56.2 with Omarchy's stock config, and the part I valued most is that it took Neru out of the question. It describes a throwaway virtual keyboard of about twenty lines that sends Super down, a tap of 240, then Super up. That walked the workspaces every time, wherever the cursor was, in any layout. Swap 240 for F15 and it never walked. With Neru back in, the old build walked on every try, the patched one never did, and real Super chords opened their modes cleanly.

It also lists what it turned down. Moving the chords off Super works, but throws away the muscle memory. Making the stand-in a setting adds config for one compositor's quirk. Rebinding Omarchy's scroll binds misses the point, because those binds are legitimate, and anyone with a scroll bind under a modifier would hit the same thing.

## Why F15

The new stand-in has the old one's job with a different trade. F15 has a real keysym, so Hyprland reads it as a key. It's the first key past F12 that no desktop binds by default. Function keys never type characters, so apps still ignore it. And Neru's virtual keyboard already declared every key code, so nothing else had to change.

It's a weaker promise than 240 made. Nothing binds F15 by default, but something could. The decision record writes the cost down. A bind on Super plus F15 would fire once per activation, and a tool that ignores modifiers would see a short F15 tap.

Neru could have kept 240 everywhere except Hyprland. The record says why it doesn't. If Neru ever failed to detect Hyprland, the workspace walking would come back with nothing to say why.

Before merging I pushed a few changes onto the branch. Neru also taps the stand-in before modifier releases it sends through libei, the input library it uses on KDE, and the pull request had left that path on 240. I moved it to F15 so there's one stand-in everywhere. A real key also brings a catch that 240 never had. You might be holding it, and a tap would release it early. So Neru tries F15, then F14, then F16, and with all three held it taps nothing.

My comment on the pull request was less sure than the record. "Not sure if F15 will cause any problem, but i think we can do F15 for now and if anybody reports any issue, maybe we could switch it to maybe F24". DarellYuhu tried the extra changes and wrote back, "Everything still works as expected on my side."

## Where it stands

The F15 tap is on main and in no release yet. The pull request calls the root cause a Hyprland bug and says it'll be reported upstream, but there's no link to a report yet. F15 is a bet that nobody binds it. If someone does, F24 is the next guess.

In September I checked that 240 meant nothing to apps, to KWin and to Mutter. I never asked whether something already used nothing as a signal, and on Hyprland something did. I couldn't run Hyprland's check back then, so I wasn't going to find that myself. It took someone who uses it every day, with a recording and twenty lines of test code.
