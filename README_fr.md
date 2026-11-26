[English](README.md) | Français

# Steam Curator Enhanced — Altansar

Un plugin [Millennium](https://steambrew.app/) pour le client Steam. Sur la fiche d’un jeu, il affiche les critiques des curateurs Steam au-dessus de la zone d’achat : le statut, le texte, le lien du curateur et la date quand Steam les fournit. Il s’affiche uniquement pour le compte Altansar et laisse Steam gérer les pages ouvertes avec un lien `curator_clanid`.

Les libellés suivent les 29 langues de Hubcap. Le texte des critiques reste dans sa langue de publication.

## Installation

1. Installe [Millennium](https://steambrew.app/).
2. Sur la **[dernière version](../../releases/latest)**, télécharge `com.altansar.curators.star`.
3. Place-le dans `<Steam>\millennium\plugins\`.
4. Dans Steam : **Millennium → Plugins**, active **Steam Curator Enhanced — Altansar**, puis redémarre Steam.
5. Facultatif : dans ses réglages, coche **Masquer la section Steam d’origine** pour n’afficher que les nouvelles cartes. L’option est désactivée par défaut et s’applique aux fiches déjà ouvertes en quelques secondes.

**Si tu avais la version 1.0** (le dossier `altansar-curators`) : ferme Steam, supprime `<Steam>\millennium\plugins\altansar-curators`, puis installe le `.star`. Ton réglage est conservé.

## Compilation

Compilé avec [Starlight](https://www.npmjs.com/package/@steambrew/starlight) : `bun install`, puis `bun run build` (installe le `.star` dans ton Millennium local).

- `millennium.toml` : déclaration du plugin et réglages de compilation.
- `webview/preload.ts` : les cartes de critiques sur les fiches du magasin.
- `frontend/index.tsx` : le panneau de réglages.
- `backend/main.lua` : enregistre le réglage « masquer la section d’origine » dans `%APPDATA%\AltansarCurators`.
