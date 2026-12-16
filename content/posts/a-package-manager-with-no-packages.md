---
title: A package manager with no packages
description: A package registry does quiet work you never see, like reviewing recipes and pulling bad versions. oku has no registry, so it had to pick up some of that work and refuse the rest out loud.
date: 2026-10-25
topic: oku
draft: true
---

When you type `brew install` or `npm install`, you're trusting more than the tool. You're trusting that the name points at the right project, that someone checked the recipe, and that if a bad version went out this morning, someone has already taken it down. I didn't think about any of that until I built a package manager without it.

[oku](https://github.com/y3owk1n/oku) is that package manager. It keeps no list of software and ships with no sources. Every package you install, you named the place it comes from.

## Why there's no list

After [leaving Nix](/posts/leaving-nix), the part I least wanted back was one shared package set that everything had to come from. When a tool wasn't in it, or was a few versions behind, my only options were to wait or to package it myself.

So oku starts from the other end. The first decision in its spec says oku only resolves refs that the user supplies, and gives the reason in one line. "A default source would become a registry."

Without a list, a package has to be something that already exists. Plenty of command line tools publish what a package manager needs on their GitHub release page, one file per platform, a checksum file, and file names that say which is which. When a repo has no manifest of its own, oku reads its newest release and guesses which file fits this machine.

The guess is a heuristic, and the spec calls it one. Some of its rules exist because of one repo. One project ships a desktop app beside its CLI, so oku skips names with `desktop` or `gui` in them. Another ships one checksum file per OS, so oku looks for the one that names the right platform. Because the guess could change between versions of oku, the lock stores the full manifest it guessed, and another machine installs from that, without guessing again.

## What a registry does that you don't see

Building oku made me list what a registry actually does, beyond hosting files.

It maps a name to a project. When you install `ripgrep` from Homebrew, someone already decided which ripgrep that is.

In curated registries like Homebrew and nixpkgs, people review the recipe. A change to how a package is built or installed goes through a pull request, and a maintainer reads it before it merges. npm and PyPI don't review what's published, but they do the next thing.

They pull bad versions. When someone steals a maintainer's account and publishes malware, the registry removes that version, usually within hours. On 8 September 2025, malicious versions of chalk and debug, two packages that a huge number of JavaScript projects depend on, went out that way. oku's spec notes they "were on npm for about two hours".

With no registry, nobody sits in those seats. So oku had to decide which of those jobs it would do itself, and which it would refuse.

## Borrowing other people's reviews

A lot of software, desktop apps especially, doesn't come as a tidy GitHub release. But someone has usually described it already, in a Homebrew cask, a Scoop manifest or a winget package, and that description has been reviewed by that project's maintainers.

oku reads those recipes and translates them. It takes the vendor's download URL and the recipe's rule for finding the next version, then downloads from the vendor itself. It never runs brew, scoop or winget. So oku has no registry of its own, but it does lean on other people's.

It reads them as text, though. A Homebrew cask is a Ruby file, and running it would mean running someone else's code on my machine. The spec says it for casks from other taps. "Running the Ruby would run code of the tap on the user's machine."

Installers get the same rule. oku unpacks them and never runs them, because an installer writes outside the store, needs root, and can't be rolled back. If a recipe's script only tidies up after the install, oku leaves it out and notes it in the manifest. If the script is what creates the app's files, oku refuses the recipe, because it can't know what the script would make.

## Doing the pulling itself

Every download is hashed and pinned in the lock, and checked against the project's own checksum when it publishes one, so the same bytes land on every machine. That covers a file changing after you installed it. It does nothing about a version that was bad from the start.

For that, oku waits. By default it won't take a version less than a day old. A registry pulls a hijacked version within hours, so a day lets it do that before oku ever sees it. Other package managers, like pnpm and uv, have the same kind of setting.

Some sources give no release time at all, which would let a version slip past the wait unchecked. In one real list, that was about a fifth of the packages. So for those, oku asks me before it takes a new version.

Since early October it also asks OSV, an open database of advisories. Before it takes a new version of an npm, PyPI, Go or crates.io package, it checks the OpenSSF list of known malicious packages and refuses a match, naming the advisory. It has limits. It covers those four kinds of package, and if oku can't reach OSV, it installs and says what it couldn't check.

## What's left over

Some of a registry's work oku can't do at all. Nobody reviews a manifest I write myself. When a project publishes no checksum, oku trusts the first download and says so, and from then on the lock holds it to those bytes. That's trust on first use, and it's exactly as good as the first download.

And some of the work lands on me. When a tool doesn't publish what oku needs, someone writes a manifest, and for my machines that's me. My config has 83 of them.

macOS apps are the roughest part. Finder and Spotlight don't treat a link as an installed app, so each app has to be a real copy in `~/Applications`. Then the app updates itself in place, outside the store. My WhatsApp manifest has a comment admitting it, and oku replaces that copy on the next update. Windows has no sandbox oku can use, so a build from source there can reach the network and read my files, and oku says so instead of pretending otherwise.

## Where I've landed

I wanted to cut out the middleman. What I learned is that the middleman was doing a job, and removing it didn't remove the job. Some of it oku now does, like waiting out a bad release or checking a list of known malware. Some of it is borrowed from Homebrew and Scoop. The part no tool can replace is a person reading a recipe before it ships, and for now that person is me.

I'm fine with that for my own machines. I'm less sure how it scales to people who won't read their manifests, and I haven't solved that yet.
