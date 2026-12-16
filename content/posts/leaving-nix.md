---
title: Nix got three things right, and I still left
description: What Nix actually gives you, the store, the lock and rollback, what it costs on a Mac, and why I kept wanting the first three after I'd had enough of the rest.
date: 2026-10-04
topic: oku
draft: true
---

Most people set up a new laptop from memory. You install the tools you remember, copy a few dotfiles, and spend the next month finding out what you forgot. Then the two machines you own drift apart a little more each week.

Nix promises to end that. You describe the whole machine in files, and Nix builds it the same way every time. For two years, from August 2024, one Nix repo described my MacBook, a Fedora VM and for a while a few NixOS VMs. Every tool, every dotfile and every macOS setting came from it.

I've now left it. I still think Nix gets three things more right than anything else I've used, and they're worth understanding even if you never touch it.

## The store

On a normal system, installing a new version of a tool overwrites the old one. If something goes wrong halfway, you're left with a mix of both.

Nix never overwrites anything. Every package lives in its own folder under `/nix/store`, and the folder's name starts with a hash of everything that went into building it, the source, the dependencies and the build settings. Change any of them and you get a different folder. Two versions of the same tool sit side by side without knowing about each other, and a folder never changes once it's written.

That sounds like bookkeeping, but it's what makes the other two work.

## The lock

Nix packages come from nixpkgs, one huge repo of build recipes. Each recipe names the exact hash of the source it downloads.

My setup had a `flake.lock` file, which pins the exact commit of nixpkgs I was on, plus a hash of its contents. Since that one commit fixes every recipe, and every recipe fixes its download, the lock pins the whole set of software. Copy the repo to a new machine and you get the same versions, not whatever happened to be newest that day.

## Rollback

Each time you apply a change, Nix builds a new generation. A generation is a complete description of the system, and the active one is a link that points at it. Applying a change moves the link. Rolling back moves it back to the previous generation, which is still sitting in the store, untouched.

So a bad update costs you one command. Once you've had that, it's hard to give up.

## What it costs on a Mac

The price is that Nix sits underneath the operating system. It lives on its own volume at `/nix`, and nix-darwin, the part that manages macOS, applies every change with `sudo`. On Linux that's natural. On a Mac it means Nix is the thing that breaks when Apple changes something underneath, and macOS updates came often enough that I started mornings repairing the tool that was meant to repair my machine.

My notes file has the evidence. One section fixes SSL certificates by deleting a system file and linking it into `/nix` instead. Another tries to convince Spotlight to find apps that live in the store, and ends with a note to come back to it later.

The second cost is nixpkgs itself. It's huge, and when a package is in it, it just works. When a tool was missing, broken or a few versions behind, I had three choices, wait, override the recipe, or write my own. I did all three. By the end I had eight packages of my own and an override that switched off one package's tests. I kept switching between the stable channel and the newest one, and one fix from November 2025 is called "stable stable stable! revert to 25.05 and have peace of mind". Two months later I moved the whole system to the newest branch. Desktop apps went back and forth between Nix and Homebrew in the same way, until I took Homebrew out of the Nix config altogether and installed the browsers with it directly.

The third cost is the Nix language. To describe a laptop, you first learn a functional language that exists for this one tool. I did, and I don't regret it, but it's a lot to ask of anyone else who reads your config.

## The machine Nix couldn't reach

The reason that finally decided it wasn't Nix doing anything wrong.

By then I was building [Neru](/posts/why-i-built-neru) for macOS, Linux and Windows, and testing on all three. Nix doesn't run natively on Windows, so one of my machines would always be set up by hand. I wanted one description for every machine I touch, and the tool I had could never cover all of them.

## Keeping the good parts

I didn't want to give up the store, the lock or rollback. So I wrote them down as the spec for a new tool, [oku](https://github.com/y3owk1n/oku), in one sentence that's still in it.

"From nix oku takes the immutable store, the lock that pins everything, and rollback. It leaves behind the language, the central package set, and the requirement to take over the system."

oku keeps its store in my home folder and needs no root by default. A package comes from wherever its author already publishes it, not from one central set. That choice has costs of its own, and they deserve a separate post.

Moving my config over taught me which of the hard parts came from Nix and which came with the store. The settings that truly need root, like the hostname, the firewall and the time zone, went into a small script I run once by hand, since oku stays out of the system on purpose. Touch ID for `sudo` inside tmux, and `sudo` with my Apple Watch, both came from Nix packages, and they didn't make the move yet.

And one problem came straight across. macOS ties some permissions to the path of a program, so when Neru or mimi updates into a new store folder, macOS asks for Accessibility permission again. My migration notes say it in one line. "The same happened with Nix." Any tool that never overwrites a program will hit this on a Mac. It's a cost of the store, and I chose to keep paying it.

## Where I am

oku is alpha, and I use it on my own machines every day. It asks for root in two places, for Tailscale and for a keyboard driver, because those really do live in the system.

If you're on NixOS, or you're happy with the language and only use Mac and Linux, I'd stay. Nix is mature and oku isn't. For me the store, the lock and rollback were what made two years of repairs worth it. I wanted to keep those, and stop maintaining everything else just to have them.
