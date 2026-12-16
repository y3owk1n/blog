---
title: Why my Wayland hotkeys took 600 ms to start listening
description: On Wayland, Neru's modes appeared the moment you pressed the hotkey, then ignored you for up to 600 milliseconds. Why an app can't simply listen for a hotkey there, and what it took to remove the wait.
date: 2026-09-13
topic: Neru
draft: true
---

You press a hotkey, a [Neru](/posts/why-i-built-neru) mode appears, and you start typing a label. On Wayland, for a while, the mode was on screen at once but didn't start listening for somewhere between 100 and 600 milliseconds, and your first keys went to the app behind it.

The first rule in the guide at the root of Neru's repo is "Latency is the product." On Linux this was the biggest break of that rule, and I'd caused it myself, fixing a different bug. To see why, it helps to know how a key gets from your keyboard to an app on Wayland, because it works nothing like macOS.

## How a key reaches an app

Every keyboard on Linux shows up as a file under `/dev/input`, through a kernel interface called evdev. Reading it gives you small events, each saying which key went down, came up or is repeating. There are no letters and no layout in it, only key 39 down, key 39 up.

On Wayland, the program that reads those files is the compositor, the part of the desktop that draws windows, such as Hyprland, sway, KDE's KWin or GNOME's Mutter. It reads the keyboards through a library called libinput, turns key codes into characters with your layout, checks its own shortcuts, and hands what's left to the focused window. Only the focused window.

That's on purpose. On X11, the older display system, any app could listen to the whole keyboard, which made keyloggers easy. Wayland closed that. An app gets keys while it has focus and at no other time, and there's no protocol every compositor implements that would let an ordinary app register a global hotkey. The supported way is a binding in the compositor's own config that runs a command.

Neru goes underneath instead. With your user in the `input` group, it reads `/dev/input` itself, the same way the compositor does. A program that can read a keyboard can also grab it, with a call named `EVIOCGRAB`, and then nobody else gets its events, not even the compositor. So when a mode opened, Neru grabbed the keyboards, and when it closed, Neru let go.

## The key you're still holding

The trouble is that you're still holding the hotkey when the mode opens. Grab a keyboard while a key is down and that key's release goes only to you. libinput saw the press and never sees the release, so as far as it knows the key is still down. My pull request in July showed it with the `l` key. Hold `l`, open the grid, and the grid keeps repeating `l` on its own. Leave the mode and your next `l` gets eaten. With a hotkey like `Super+;`, it meant a Super key stuck down in whatever app you touched next.

The July fix was to wait. Before grabbing, Neru polled every keyboard until the held keys came up. Keys stopped sticking. But now Neru couldn't listen until you let go of the hotkey, and if the `;` came up after the Super, it waited up to half a second more.

## A wait you can't tune away

I could have made the wait shorter, but not removed it, because the wait is your own fingers coming off the keys, fifty to two hundred milliseconds every time. As long as Neru grabbed when the mode opened, there would always be something to wait for.

So on 5 September I stopped grabbing per mode. Neru now grabs every keyboard for as long as it runs, and re-sends everything it reads through a keyboard of its own.

That keyboard is virtual. Linux has a device, `/dev/uinput`, that lets a program create an input device in software. The kernel lists it under `/dev/input` like any other keyboard. Neru's is called `neru-keyboard-proxy`, and the compositor reads only that one. To the compositor, a key from it is as real as one from your desk. Key remappers like keyd and kanata send their output the same way.

Opening a mode is now a switch in the loop that already reads every key. The design rests on one rule. A release is re-sent exactly when its press was. A press goes to the compositor whenever no mode is listening and is kept back while one is, and its release follows it. So opening a mode under a held hotkey costs nothing. The hotkey's press went to the compositor, so its release does too, and the compositor's picture of the keyboard is never wrong. Everything I'd built in July to repair it got deleted.

## Holding every keyboard has edges

Key remappers grab your keyboards too, and my first version guessed wrong about them. The pull request after it says so plainly. "That was false for every kanata setup." Kanata could even grab Neru's own proxy, so each program held the other's output and keys circled between them. Now Neru lets go when that happens, and only its modes lose their capture.

Hyprland found another. With no Neru hotkeys set, the first version built the proxy only when a mode opened, so a mode launched from a Hyprland binding arrived with Super still held. Hyprland, which merges modifiers across every keyboard, never saw that Super come up, and every key after it carried Super. Now the proxy exists from the moment Neru starts, and it never grabs a keyboard with a key down.

## A shortcut made of nothing

Two people, one on KDE and one on Hyprland, had `Super+;` bound to a mode, and their desktop's launcher opened every time they used it. A modifier tapped on its own is a shortcut too. KWin and Mutter open the launcher on a lone Super, and Hyprland can fire a bind when Super is released. Each decides it was a lone tap by checking whether another key went down while Super was held. Before the proxy, the compositor saw the `;`. Now Neru kept it, so the compositor saw Super go down and up with nothing between.

So when Neru keeps a key back under a held modifier, it now taps a stand-in key in its place, and the compositor reads a chord. The stand-in has one job, to be pressed and mean nothing. I picked `KEY_UNKNOWN`, code 240, because no keyboard layout gives it a symbol, so no app can type it and nothing should be bound to it. That went out in 1.53.0.

I checked KWin and Mutter against their shortcut code. Hyprland's release check I couldn't run, so the pull request asked the Hyprland reporter to try a dev build before calling it done for them.

## Where it stands

Modes on Wayland now open and listen at the same moment. The cost is that every key on the system passes through Neru while it runs. If it crashes, the kernel hands your keyboards back. If it hangs, it keeps them. keyd's users already live with that risk.

The piece I can't confirm from here is the stand-in on Hyprland. Whether a tap of a key with no symbol passes Hyprland's release check is still a question on that pull request, and there's no answer on it yet.
