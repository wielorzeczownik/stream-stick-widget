<h1 align="center">Stream Stick Widget</h1>

<p align="center">
  <a href="https://github.com/wielorzeczownik/stream-stick-widget/actions/workflows/release.yml"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/github/actions/workflow/status/wielorzeczownik/stream-stick-widget/release.yml?branch=main&style=flat-square&labelColor=2d333b&color=3fb950"/><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/github/actions/workflow/status/wielorzeczownik/stream-stick-widget/release.yml?branch=main&style=flat-square&color=2ea043"/><img src="https://img.shields.io/github/actions/workflow/status/wielorzeczownik/stream-stick-widget/release.yml?branch=main&style=flat-square&labelColor=2d333b&color=3fb950" alt="Release"/></picture></a> <a href="https://github.com/wielorzeczownik/stream-stick-widget/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/github/v/release/wielorzeczownik/stream-stick-widget?style=flat-square&labelColor=2d333b&color=3fb950"/><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/github/v/release/wielorzeczownik/stream-stick-widget?style=flat-square&color=2ea043"/><img src="https://img.shields.io/github/v/release/wielorzeczownik/stream-stick-widget?style=flat-square&labelColor=2d333b&color=3fb950" alt="Latest Release"/></picture></a> <a href="https://github.com/wielorzeczownik/stream-stick-widget/blob/main/LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/License-MIT-3fb950?style=flat-square&labelColor=2d333b"/><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/badge/License-MIT-2ea043?style=flat-square"/><img src="https://img.shields.io/badge/License-MIT-3fb950?style=flat-square&labelColor=2d333b" alt="License: MIT"/></picture></a>
  <br/>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/></a>
  <a href="https://github.com/sigma-cw/widget-io"><img src="https://img.shields.io/badge/widget.io-compatible-3fb950?style=flat-square&labelColor=2d333b" alt="widget.io compatible"/></a>
  <a href="https://streamelements.com"><img src="https://img.shields.io/badge/StreamElements-FEB800?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyIDJMMiA3bDEwIDUgMTAtNXoiLz48L3N2Zz4=&logoColor=white" alt="StreamElements"/></a>
  <a href="https://www.twitch.tv"><img src="https://img.shields.io/badge/Twitch-9146FF?style=flat-square&logo=twitch&logoColor=white" alt="Twitch"/></a>
  <a href="https://www.youtube.com"><img src="https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white" alt="YouTube"/></a>
  <a href="https://kick.com"><img src="https://img.shields.io/badge/Kick-53FC18?style=flat-square&logo=kick&logoColor=black" alt="Kick"/></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/wielorzeczownik/stream-stick-widget/main/assets/demo.webp" alt="Stream Stick Widget demo: the stick shakes up while the skins and censorship swap faster and faster, then the wooden stick pops out" width="420"/>
</p>

<p align="center">🇬🇧 English | 🇵🇱 <a href="README.pl.md">Polski</a></p>

A stick for your stream. Viewers type `!pull` or redeem a Channel Points reward, and a 3D voxel stick shakes its way up from the bottom of the screen, pops out with a sound and fades away a moment later. Pick a wooden stick, a Minecraft stick or pickaxe, or your own pixel art.

Works with StreamElements on Twitch, YouTube and Kick.

## Installation

Download the zip for where you're putting it from [Releases](https://github.com/wielorzeczownik/stream-stick-widget/releases/latest) or [itch.io](https://wielorzeczownik.itch.io/stream-stick-widget):

| File                                                                                                                     | For                                                |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [stick-widgetio.zip](https://github.com/wielorzeczownik/stream-stick-widget/releases/latest/download/stick-widgetio.zip) | [widget.io](https://github.com/sigma-cw/widget-io) |
| [stick.zip](https://github.com/wielorzeczownik/stream-stick-widget/releases/latest/download/stick.zip)                   | a StreamElements custom widget, pasted in by hand  |

For widget.io, click **Import** and pick the zip.

For StreamElements, extract the zip, then go to **My Overlays**, **New Overlay**, **Add Widget**, **Custom Widget** and click **Open Editor**. Paste each file into its tab (`HTML.html`, `CSS.css`, `SCRIPT.js`, `FIELDS.json`), click **Done** and save.

Hit **Test animation** in the editor to see it without going to chat.

## Triggers

| Trigger               | Default         | Platform              |
| --------------------- | --------------- | --------------------- |
| `!pull`               | on              | Twitch, YouTube, Kick |
| Channel Points reward | on, `Stick out` | Twitch                |

The reward name has to match the one on Twitch exactly. The command name can be changed in the fields. Pulls that come in at once queue up and play one after another.

## Skins

The wooden stick takes any colour from **Stick color**. For your own skin, upload a PNG with transparency in **Custom skin** and pick `Custom (below)`. Pixel art up to 64 px is turned into voxels pixel for pixel, bigger images are scaled down to 16 px. Sprites drawn diagonally, like Minecraft items, are stood up straight on their own.

## Configuration

Everything is set in the widget's fields in the StreamElements editor. Numbers outside the allowed range are clamped, so the widget always starts.

<details>
<summary>All fields</summary>

| Field                                                     | Default             | Meaning                                            |
| --------------------------------------------------------- | ------------------- | -------------------------------------------------- |
| **Chat command name**                                     | `pull`              | without the `!`                                    |
| **Enable chat command**                                   | on                  |                                                    |
| **Enable Channel Points (Twitch only)**                   | on                  |                                                    |
| **Channel Points reward name (exact)**                    | `Stick out`         | exact Twitch name, capitals included               |
| **Sound (mp3/ogg)**                                       | random built-in pop |                                                    |
| **Sound volume (%)**                                      | `80`                | `0` to `100`                                       |
| **Pull duration (seconds)**                               | `3`                 | at least `1`                                       |
| **Hold duration after pull (seconds)**                    | `1.2`               |                                                    |
| **Stick length (px)**                                     | `300`               | at least `100`                                     |
| **Stick color (wood skin only)**                          | `#8B4513`           |                                                    |
| **Stick angle (degrees, 0 = up, -90 = left, 90 = right)** | `0`                 | `-90` to `90`                                      |
| **Stick skin**                                            | Wood                | Wood, Minecraft stick, Minecraft pickaxe or Custom |
| **Custom skin (PNG with transparency)**                   | _(empty)_           | used with the Custom skin                          |
| **Censorship**                                            | None                | `Pixelate` covers the stick with a mosaic          |

</details>

## Building from source

```bash
git clone https://github.com/wielorzeczownik/stream-stick-widget.git
cd stream-stick-widget
npm install
npm run build
```

`npm run dev` opens a local preview with a panel for changing the angle, skin and censorship and pulling the stick by hand, from chat or with Channel Points.
