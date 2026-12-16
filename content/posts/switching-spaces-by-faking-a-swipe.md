---
title: macOS won't let apps switch Spaces, so mimi fakes a swipe
description: How Spaces work on a Mac, why no app can switch them, how mimi gets around it by pretending to be a trackpad, and what happened when the macOS 27 beta stopped believing it.
date: 2026-08-30
topic: mimi
draft: true
---

You can swipe to the next desktop on a Mac, and you can turn on a shortcut that does the same. What you can't do is write a program that says "go to Space 3". macOS has no public function for it. If you want a key that jumps straight to a Space, you have to get there some other way.

This is the way [mimi](https://github.com/y3owk1n/mimi) gets there, why it works, and what happened when a macOS beta quietly stopped believing it.

## What a Space is

A Space is one of the Mac's virtual desktops. Each display can have its own row of them, which you see across the top of Mission Control. You move between them with a sideways swipe on the trackpad, or with the keyboard shortcuts you can turn on in System Settings. Either way you sit through the slide.

Under that, the window server gives every Space an ID, and the Dock does the switching. The Dock is more than the bar of icons. It also runs Mission Control and Spaces, and when you swipe between Spaces, the Dock is the process that handles the gesture.

A program can read the list of Spaces through SkyLight, the private framework apps use to talk to the window server. It gets back each display with its Spaces in Mission Control order, and that's how mimi turns "Space 3" into an ID. It counts along the displays until it reaches the third. The public API will tell you that the Space changed, after it changes. Nothing public lets you change it.

## Two ways around it

One way is to go inside the Dock, as yabai does, which means turning part of System Integrity Protection off. I wrote about [why I wanted plain Spaces](/posts/six-tiling-window-managers), and keeping SIP on was part of it. The other way is to send the Dock something it already understands. So mimi pretends to be a trackpad.

## Pretending to be a trackpad

Every key press, click and swipe reaches macOS as an event, and a program with the Accessibility permission can make its own events and post them into the same stream. That's how automation tools type and click for you.

A swipe between Spaces is one of those events, marked as a Dock control event. It carries gesture fields that say it's horizontal, which way it's going, how far along it is and how fast. Apple never documented those fields. Other people found their numbers by reverse-engineering, and mimi's code credits the technique to BetterTouchTool, with InstantSpaceSwitcher and a Wacom driver fix as prior art.

mimi fills in the fields, posts the start of a swipe and then its end, and sets the speed to 9,999. To the Dock that's the fastest flick anyone has ever made, fast enough that it skips the slide and lands on the next Space. Each swipe moves one Space, so to go from Space 2 to Space 5 mimi swipes three times, 30 milliseconds apart. A swipe only moves the display under the pointer, so for a Space on another screen, mimi moves the pointer there first.

Moving a window to another Space has no gesture to fake. For that, mimi calls private functions in SkyLight, and the one it tries first has to be looked up by name while mimi runs. All of this works with SIP on, and none of it is documented. mimi's architecture notes say so, that these paths "may break on macOS updates".

## When the Dock stopped listening

This month someone reported that switching Spaces had stopped working after they moved to the next macOS 27 public beta. It had worked in the beta before. Their report included the detail that made it hard, "The logs also don't show any errors."

I couldn't reproduce it. This Mac is my only main machine, and I wasn't going to put a beta on it. I had read that macOS 27 changed something about how swipe gestures reach the Dock, and other projects that fake swipes had already run into it.

On macOS 27 the Dock no longer rebuilds a swipe from those gesture fields. It reads a serialized payload carried inside the event, in the record format of IOHIDFamily, the layer real trackpads report through. mimi's events had the fields and no payload. The Dock accepted each one and dropped it. Nothing had failed on mimi's side, so there was nothing to log.

The fix builds that payload and attaches it to the event. The records are packed byte for byte, because the Dock reads them by position. A record one byte off would be misread rather than rejected, so mimi checks their sizes when it compiles, and a wrong size fails the build. On macOS 27 each swipe also needs a middle phase, a reversed sign and a few extra fields. Two of those values have no explanation in the code beyond "empirically required", because I don't have one.

mimi chooses the encoding by the macOS version that's running, not the one it was built against. One build works on both sides of the change, and older versions run exactly the code they ran before.

## Testing on an OS I didn't have

Without macOS 27, I checked the layout against three projects that agree on it. InstantSpaceSwitcher had a macos-27 branch, joshuarli/iss had a byte-identical layout in a separate codebase, and BetterTouchTool had shipped the same fix.

Then I ran the payload builder against the real system libraries on macOS 26. The most useful result was a small one. When CoreGraphics re-serialized my event, it moved the field I'd appended. It had parsed my bytes as one of its own fields, not as junk stuck on the end.

That still wasn't proof, so I asked the reporter to build the branch and try it. It worked on their Mac, and the fix went out in version 0.10.0.

## What's still open

That fix is two weeks old, and I don't expect it to be the last. Space switching rests on field numbers from reverse-engineering and a payload layout rebuilt from Apple's input code. Moving windows rests on a private function found by name. Any of them can change in an update, and Apple owes me no warning.

The part that bothers me is the silence. A swipe the Dock throws away still looks like success from mimi's side, and I can't change that. What I could do was make the failures I can see loud. If the payload can't be built, mimi drops the swipe and logs why, instead of posting half of one. The troubleshooting guide names the macOS 27 change and has an environment variable to force either encoding. That's what I'd want the next person with clean logs to find.
