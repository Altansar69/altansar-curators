English | [Français](README_fr.md)

# Steam Curator Enhanced — Altansar

A [Millennium](https://steambrew.app/) plugin for the Steam client. On a game's store page, it shows Steam Curator reviews above the purchase area: the recommendation, the review text, a link to the curator and the date when Steam provides them. It only shows for the Altansar account, and leaves pages opened from a `curator_clanid` link to Steam.

Labels follow the same 29 languages as Hubcap; review texts stay in the language they were written in.

## Installation

1. Install [Millennium](https://steambrew.app/).
2. From the **[latest release](../../releases/latest)**, download `com.altansar.curators.star`.
3. Put it in `<Steam>\millennium\plugins\`.
4. In Steam: **Millennium → Plugins**, enable **Steam Curator Enhanced — Altansar**, then restart Steam.
5. Optional: in its settings, tick **Hide the original Steam section** to only keep the new cards. It is off by default and applies to open pages within a few seconds.

**Coming from 1.0** (the `altansar-curators` folder): close Steam, delete `<Steam>\millennium\plugins\altansar-curators`, then install the `.star`. Your setting is kept.

## Building

Built with [Starlight](https://www.npmjs.com/package/@steambrew/starlight): `bun install`, then `bun run build` (installs the `.star` into your local Millennium).

- `millennium.toml`: plugin declaration and build settings.
- `webview/preload.ts`: the review cards on store pages.
- `frontend/index.tsx`: the settings panel.
- `backend/main.lua`: saves the "hide the original section" setting in `%APPDATA%\AltansarCurators`.
