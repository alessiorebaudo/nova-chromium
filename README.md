# Nova

A browser for macOS, built on Chromium, for people who miss Arc: a sidebar with spaces, pinned tabs and favorites, a Cmd+T bar at the center of everything, link previews and split view.

[**Website**](https://alessiorebaudo.github.io/nova-chromium/) · [**Download**](https://github.com/alessiorebaudo/nova-chromium/releases/latest) · [**Guide**](https://alessiorebaudo.github.io/nova-chromium/guide.html) · [**Italiano**](#italiano)

> **Beta.** Nova is under active development. Versions are numbered 0.9.x and may have bugs. Don't rely on it yet as your only browser for banking or sensitive sites.

[![Nova in action: spaces, the command bar, a link preview and split view](docs/img/nova.gif)](https://alessiorebaudo.github.io/nova-chromium/)

## What it is

Nova is a Mac browser built with Electron and Chromium. It started as a personal project to get an Arc-like experience after Arc stopped being developed, and it also runs on Intel Macs.

Nova is an independent project, not affiliated with other products or projects of the same name, nor with Google, The Browser Company or Arc.

## Features

- **Sidebar with spaces**: several spaces (say Work and Personal), each with its own tabs and favorites; swipe with two fingers on the sidebar to switch.
- **Pinned tabs and favorites**, with folders.
- **Rename** tabs, pinned tabs and favorites with a right click.
- **Cmd+T bar**: search tabs, history and actions from one place; history stays fast even with tens of thousands of entries.
- **Search inside sites**: type a site's name, press Tab and search within it.
- **Peek** at links: they open over the page and become a tab with Cmd+O.
- **Little window** to open a link without leaving the current tab.
- **Split view** with pages side by side, also by dragging a file or a link.
- **Tab switcher** with Ctrl+Tab.
- **Light and atmosphere**: the interface can take its colors from the site or the space.
- **Private browsing.**
- **Ad and tracker blocking** (on by default, can be turned off in Settings).
- Built-in **PDF viewer** and printing.
- Built-in **diagnostic report** for reporting bugs.
- **English and Italian.**
- Builds for **Apple silicon** and **Intel**.

## Requirements

- macOS 13 or later.
- A Mac with Apple silicon (M1 or later) or an Intel processor.
- 8 GB of memory or more recommended.

## Install

1. Go to [Releases](../../releases) and download the right `.dmg`:
   - `arm64`: Macs with Apple silicon (M1 or later);
   - `intel`: Macs with an Intel processor.
2. Open the file and drag **Nova** into **Applications**.
3. **First launch.** The app isn't signed or notarized by Apple yet, so macOS blocks it the first time:
   - go to **System Settings, Privacy & Security**, scroll down and click **Open Anyway**;
   - on macOS 13 and 14 you can also right-click Nova and choose **Open**.

Nova opens in Italian. To switch: **Impostazioni (Settings), Generale (General), Lingua di Nova (Language)**.

## Updates

Nova checks for new versions and tells you: installing is up to you, from the [Releases](../../releases) page. Chromium gets security fixes often, so it's worth keeping up to date.

## Settings

Open the Settings window, or type the name of a setting in the Cmd+T bar. Sections: General, Appearance, Sidebar, Tabs, ⌘T bar, Pages, Tools, AI, Passwords, Privacy, History, Memory and diagnostics.

## Privacy

- Nova has no telemetry or usage statistics.
- History, tabs, favorites and settings stay on your Mac.
- Some features talk to outside services: search engines, translation, weather, the phishing list, update checks and, only if you turn it on, AI.
- The **diagnostic report** is a file you create and choose whether to share. It contains no history addresses, passwords or cookies.

## Known issues

- Chrome extensions are not supported.
- Sites with protected content (DRM), such as some streaming services, may not play it.
- Some graphics cards may show visual flicker (halos, shadows) after a while: restarting the app fixes it.

## Report a bug

1. Open **Settings, Memory and diagnostics** and click **Create report**: the file is saved to Downloads.
2. Open an [issue](../../issues/new) and say what you were doing, what you expected, what happened, and your Nova and macOS versions.
3. Attach the report. Issues are public, so look at it before sharing.

## Contact and contributing

Ideas, suggestions and bugs: [open an issue](../../issues/new), in English or Italian. I'm also looking for people who want to develop Nova with me: write to me there.

## Credits

Nova is built with [Electron](https://www.electronjs.org/) and [Chromium](https://www.chromium.org/). Chromium is a trademark of Google. Nova is not endorsed or supported by Google.

A project by @alessiorebaudo.

---

## Italiano

**Arc si è spento. Accendi Nova.** Un browser per macOS basato su Chromium, per chi rimpiange Arc: schede di lato con spazi, una barra Cmd+T che fa tutto, anteprima dei link e vista divisa. È in **beta**: non usarlo ancora come unico browser per banche e siti sensibili.

[Sito in italiano](https://alessiorebaudo.github.io/nova-chromium/it.html) · [Guida](https://alessiorebaudo.github.io/nova-chromium/guida.html) · [Scarica](https://github.com/alessiorebaudo/nova-chromium/releases/latest)

**Installazione** (macOS 13 o successivo): scarica il `.dmg` (`arm64` per chip Apple, `intel` per Intel) e trascina Nova in Applicazioni. La prima volta macOS la blocca: vai in **Impostazioni di Sistema, Privacy e sicurezza** e premi **Apri comunque**.

**Idee, errori o vuoi aiutarmi?** [Apri una segnalazione](../../issues/new).
