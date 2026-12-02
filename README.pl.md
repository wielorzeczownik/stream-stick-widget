<h1 align="center">Stream Stick Widget</h1>

<p align="center">
  <a href="https://github.com/wielorzeczownik/stream-stick-widget/actions/workflows/release.yml"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/github/actions/workflow/status/wielorzeczownik/stream-stick-widget/release.yml?branch=main&style=flat-square&labelColor=2d333b&color=3fb950"/><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/github/actions/workflow/status/wielorzeczownik/stream-stick-widget/release.yml?branch=main&style=flat-square&color=2ea043"/><img src="https://img.shields.io/github/actions/workflow/status/wielorzeczownik/stream-stick-widget/release.yml?branch=main&style=flat-square&labelColor=2d333b&color=3fb950" alt="Release"/></picture></a> <a href="https://github.com/wielorzeczownik/stream-stick-widget/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/github/v/release/wielorzeczownik/stream-stick-widget?style=flat-square&labelColor=2d333b&color=3fb950"/><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/github/v/release/wielorzeczownik/stream-stick-widget?style=flat-square&color=2ea043"/><img src="https://img.shields.io/github/v/release/wielorzeczownik/stream-stick-widget?style=flat-square&labelColor=2d333b&color=3fb950" alt="Najnowsze wydanie"/></picture></a> <a href="https://github.com/wielorzeczownik/stream-stick-widget/blob/main/LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/License-MIT-3fb950?style=flat-square&labelColor=2d333b"/><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/badge/License-MIT-2ea043?style=flat-square"/><img src="https://img.shields.io/badge/License-MIT-3fb950?style=flat-square&labelColor=2d333b" alt="Licencja: MIT"/></picture></a>
  <br/>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/></a>
  <a href="https://github.com/sigma-cw/widget-io"><img src="https://img.shields.io/badge/widget.io-compatible-3fb950?style=flat-square&labelColor=2d333b" alt="widget.io compatible"/></a>
  <a href="https://streamelements.com"><img src="https://img.shields.io/badge/StreamElements-FEB800?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyIDJMMiA3bDEwIDUgMTAtNXoiLz48L3N2Zz4=&logoColor=white" alt="StreamElements"/></a>
  <a href="https://www.twitch.tv"><img src="https://img.shields.io/badge/Twitch-9146FF?style=flat-square&logo=twitch&logoColor=white" alt="Twitch"/></a>
  <a href="https://www.youtube.com"><img src="https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white" alt="YouTube"/></a>
  <a href="https://kick.com"><img src="https://img.shields.io/badge/Kick-53FC18?style=flat-square&logo=kick&logoColor=black" alt="Kick"/></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/wielorzeczownik/stream-stick-widget/main/assets/demo.webp" alt="Demo Stream Stick Widget: patyk wysuwa się, a skórki i cenzura zmieniają się coraz szybciej, aż wyskakuje drewniany patyk" width="420"/>
</p>

<p align="center">🇬🇧 <a href="README.md">English</a> | 🇵🇱 Polski</p>

Patyk na Twoim streamie. Widz wpisuje `!pull` albo odbiera nagrodę za punkty kanału, a z dołu ekranu, trzęsąc się, wysuwa się patyk z wokseli 3D, wyskakuje z dźwiękiem i po chwili znika. Do wyboru drewniany patyk, patyk albo kilof z Minecrafta albo Twój własny pixel art.

Działa ze StreamElements na Twitchu, YouTube i Kicku.

## Instalacja

Pobierz zip pod swoje narzędzie z [Releases](https://github.com/wielorzeczownik/stream-stick-widget/releases/latest) albo z [itch.io](https://wielorzeczownik.itch.io/stream-stick-widget):

| Plik                                                                                                                     | Do czego                                           |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [stick-widgetio.zip](https://github.com/wielorzeczownik/stream-stick-widget/releases/latest/download/stick-widgetio.zip) | [widget.io](https://github.com/sigma-cw/widget-io) |
| [stick.zip](https://github.com/wielorzeczownik/stream-stick-widget/releases/latest/download/stick.zip)                   | własny widget StreamElements, wklejany ręcznie     |

W widget.io kliknij **Import** i wybierz zip.

W StreamElements rozpakuj zip, wejdź w **My Overlays**, **New Overlay**, **Add Widget**, **Custom Widget** i kliknij **Open Editor**. Wklej pliki do zakładek (`HTML.html`, `CSS.css`, `SCRIPT.js`, `FIELDS.json`), kliknij **Done** i zapisz.

Przycisk **Test animation** w edytorze pokaże animację bez pisania na czacie.

## Wyzwalacze

| Wyzwalacz                | Domyślnie        | Platforma             |
| ------------------------ | ---------------- | --------------------- |
| `!pull`                  | wł.              | Twitch, YouTube, Kick |
| Nagroda za punkty kanału | wł., `Stick out` | Twitch                |

Nazwa nagrody musi dokładnie zgadzać się z tą na Twitchu. Nazwę komendy zmienisz w polach. Kilka wyciągnięć naraz ustawia się w kolejce i leci po kolei.

## Skórki

Drewniany patyk bierze dowolny kolor z **Stick color**. Żeby mieć własną skórkę, wgraj PNG z przezroczystością w **Custom skin** i wybierz `Custom (below)`. Pixel art do 64 px zamienia się w woksele piksel w piksel, większe obrazki są zmniejszane do 16 px. Sprite'y narysowane po skosie, jak przedmioty z Minecrafta, same stają prosto.

## Konfiguracja

Wszystko ustawiasz w polach widgetu w edytorze StreamElements. Liczby spoza zakresu są przycinane, więc widget zawsze się uruchomi.

<details>
<summary>Wszystkie pola</summary>

| Pole                                                      | Domyślnie            | Znaczenie                                                  |
| --------------------------------------------------------- | -------------------- | ---------------------------------------------------------- |
| **Chat command name**                                     | `pull`               | bez `!`                                                    |
| **Enable chat command**                                   | wł.                  |                                                            |
| **Enable Channel Points (Twitch only)**                   | wł.                  |                                                            |
| **Channel Points reward name (exact)**                    | `Stick out`          | dokładna nazwa z Twitcha, z wielkością liter               |
| **Sound (mp3/ogg)**                                       | losowy wbudowany pop |                                                            |
| **Sound volume (%)**                                      | `80`                 | `0` do `100`                                               |
| **Pull duration (seconds)**                               | `3`                  | co najmniej `1`                                            |
| **Hold duration after pull (seconds)**                    | `1.2`                |                                                            |
| **Stick length (px)**                                     | `300`                | co najmniej `100`                                          |
| **Stick color (wood skin only)**                          | `#8B4513`            |                                                            |
| **Stick angle (degrees, 0 = up, -90 = left, 90 = right)** | `0`                  | `-90` do `90`                                              |
| **Stick skin**                                            | Wood                 | drewno, patyk z Minecrafta, kilof z Minecrafta albo własna |
| **Custom skin (PNG with transparency)**                   | _(puste)_            | używane przy skórce Custom                                 |
| **Censorship**                                            | None                 | `Pixelate` zakrywa patyk mozaiką                           |

</details>

## Budowanie ze źródeł

```bash
git clone https://github.com/wielorzeczownik/stream-stick-widget.git
cd stream-stick-widget
npm install
npm run build
```

`npm run dev` otwiera lokalny podgląd z panelem do zmiany kąta, skórki i cenzury oraz wyciągania patyka ręcznie, z czatu albo punktami kanału.
