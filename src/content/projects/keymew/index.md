---
name: Keymew
kind: desktop
tagline: A little desktop cat that types when you do.
description: Keymew is a free, open-source desktop cat for Windows, macOS and Linux that types along with you. Built with Rust, Tauri and three.js, with no network code.
order: 5
featured: true
tone: "#c9793a"
runsOn: [Windows, macOS, Linux]
stack: [Rust, Tauri, TypeScript, three.js, CI/CD]
links:
  site: https://victor-asenjo.github.io/keymew/
  download: https://github.com/victor-asenjo/keymew/releases/latest
  repo: https://github.com/victor-asenjo/keymew
---

Press a key, and the paw a touch typist would use presses the same key on the cat's tiny keyboard. Use the mouse and it grabs its own. Leave it alone and it daydreams, then naps. Press its head and it purrs.

## It never sees what you write

Keymew sees key positions, never text, and keeps each key only while you hold it. It has no network code at all: a CI check inspects the crates compiled for every desktop target, and a network audit on Linux and a live test on Windows both found zero connections. Password fields hide key names.

## Under the hood

- Global input hooks for each system, written in Rust: low-level hooks on Windows, a listen-only event tap on macOS, XInput2 or evdev on Linux.
- A pure, tested hub between the hooks and the window handles auto-repeat, paw assignment and stuck keys.
- One three.js renderer draws both the app and the live web demo, with 15 coats, custom coats and several art styles.
- Tauri 2 installers for the three systems (x86-64 and ARM64), built by GitHub Actions.
