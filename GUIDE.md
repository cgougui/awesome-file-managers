# How to Choose a File Manager

With 60 active file managers across terminal, desktop, web, and mobile, picking the right one comes down to **where you work**, **how you navigate**, and **which features you actually need**. Use this guide—or the [Interactive Finder](https://cgougui.github.io/awesome-file-managers) with its 3-step quiz—to narrow down to 2–3 contenders in under two minutes.

## Ecosystem Landscape

![File Manager Ecosystem Landscape](docs/landscape.svg)

## Quick Decision Paths

### 1. "I live in the terminal (SSH, Vim keybindings, speed)"
- **Best overall modern TUI:** [Yazi](https://github.com/sxyazi/yazi) — Async Rust performance, built-in image previews, and Lua plugins.
- **Minimalist / scriptable in Go:** [lf](https://github.com/gokcehan/lf) — Fast startup, Miller columns, configured via shell scripts.
- **Classic Python / Vim standard:** [ranger](https://github.com/ranger/ranger) or [vifm](https://github.com/vifm/vifm) (if you prefer dual-pane over Miller columns).
- **Fuzzy tree search over panels:** [broot](https://github.com/Canop/broot) — Best when you jump across deep directory trees rather than browsing step-by-step.
- **Shell-first (no full-screen TUI):** [clifm](https://github.com/leo-arch/clifm) — File management directly in a command-line prompt.
- **Zero-dependency classic remote server tool:** [Midnight Commander](https://midnight-commander.org) — Pre-installed or packaged everywhere, familiar dual-pane F-key workflow.
- **Far Manager on Linux or macOS:** [far2l](https://github.com/elfmz/far2l) — Familiar Far panels and plugins, plus SFTP, SMB, S3, and WebDAV connections.

### 2. "I want a modern Finder replacement on macOS"
- **Fast native single/dual-pane with modern macOS polish:** [Bloom](https://bloomapp.club) — Clean tabs, dual-pane views, and keyboard navigation.
- **Multi-pane workspaces & server connections:** [QSpace](https://qspace.awehunt.com) — Up to four panes with flexible layouts and remote mounts.
- **Dual-pane + remote file transfers (SFTP, S3, WebDAV):** [ForkLift](https://binarynights.com) — Long-standing power-user choice for local + remote workflows.
- **Open-source native dual-pane commander:** [Nimble Commander](https://github.com/mikekazakov/nimble-commander) — Fast C++ commander with built-in terminal and remote support.
- **Lua-configurable freeware:** [Marta](https://marta.sh) — Lightweight native dual-pane manager for keyboard-driven workflows.
- **Feature-rich Finder alternative:** [Path Finder](https://cocoatech.io) — Dual panes, a built-in terminal, and folder sync, sold as a subscription or time-limited license.

### 3. "I want a better Windows Explorer replacement"
- **Open-source modern Explorer UI:** [Files](https://files.community) — Familiar Windows 11 aesthetic with tabs, dual panes, and tags.
- **GPU-accelerated Rust explorer:** [Arke](https://github.com/Koimsurai/Arke) — Built with GPUI to stay responsive on large folders and sleeping network drives.
- **Pure speed & hardware-accelerated responsiveness:** [File Pilot](https://filepilot.tech) — Built from the ground up for instant navigation and keyboard control.
- **Maximum customization & scripting:** [Directory Opus](https://www.gpsoft.com.au) — Deeply configurable layouts, metadata tools, and automation.
- **Classic dual-pane keyboard commander:** [Total Commander](https://www.ghisler.com), [Multi Commander](https://multicommander.com) (freeware), or [Double Commander](https://doublecmd.sourceforge.io) (open source).
- **Column-based navigation on Windows:** [OneCommander](https://onecommander.com) — Brings Finder-style Miller columns alongside dual-pane views.
- **Remote servers first:** [WinSCP](https://winscp.net) — Free and open source, with SFTP, FTP, S3, and WebDAV, scripting, and directory sync.

### 4. "I want a good Linux desktop file manager"
- **Power features out of the box:** [Dolphin](https://apps.kde.org/dolphin) — Split view, tabs, integrated Konsole terminal, and KIO remote protocols (`sftp://`, `smb://`).
- **Classic twin-panel Linux commander:** [Krusader](https://krusader.org) or [Double Commander](https://doublecmd.sourceforge.io).
- **Clean, minimal GTK defaults:** [Files (Nautilus)](https://apps.gnome.org/Nautilus) (GNOME), [Nemo](https://github.com/linuxmint/nemo) (Cinnamon, more configurable), or [Thunar](https://docs.xfce.org/xfce/thunar/start) (Xfce, lightweight).
- **Miller columns on the desktop:** [elementary Files](https://github.com/elementary/files) — Column view alongside grid and list, built for elementary OS.
- **Default for the COSMIC desktop:** [COSMIC Files](https://github.com/pop-os/cosmic-files) — Rust file manager with tabs and network drives.

### 5. "I switch between macOS, Linux, and Windows (or want one consistent workflow)"
- **Classic Total Commander feel across OSes:** [Double Commander](https://doublecmd.sourceforge.io) — Open-source twin-panel manager with familiar F-key shortcuts and plugin support.
- **Modern UI with smart search & workspaces:** [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager) — Open-source cross-platform explorer with customizable tabs and smart search.
- **Unified file index across multiple devices/clouds:** [Spacedrive](https://github.com/spacedriveapp/spacedrive) — Open-source Rust explorer treating multiple drives and devices as a single library.
- **Remote-protocol swiss army knife (JVM):** [muCommander](https://www.mucommander.com) — Open-source dual-pane manager supporting FTP, SFTP, SMB, NFS, S3, and WebDAV out of the box.
- **Non-blocking Rust dual-pane (Windows & macOS):** [RustyFiles](https://github.com/gelenmedya/rustyfiles) — Open-source dual-pane manager designed to avoid UI freezes during heavy I/O.
- **Terminal-everywhere consistency:** [Yazi](https://github.com/sxyazi/yazi) or [lf](https://github.com/gokcehan/lf) — Ideal if you already live inside a terminal emulator on every OS.

### 6. "I need web-based access to a NAS, VPS, or self-hosted server"
- **Multi-user portal with link sharing:** [FileBrowser Quantum](https://github.com/gtsteffaniak/filebrowser) — Actively maintained fork of the archived FileBrowser.
- **Single-binary file sharing, WebDAV, and resumable uploads:** [Copyparty](https://github.com/9001/copyparty) or [Dufs](https://github.com/sigoden/dufs) (ultra-lightweight).
- **Dual-pane web UI with built-in editor & console:** [Cloud Commander](https://github.com/coderaiser/cloudcmd).
- **Browser access to storage you already have (S3, SFTP, SMB):** [Filestash](https://github.com/mickael-kerjean/filestash) — Extended through plugins. The free self-hosted edition covers up to 3 users.
- **Single-file PHP drop-in:** [Tiny File Manager](https://github.com/prasathmani/tinyfilemanager).

### 7. "I want a clean, reliable mobile file manager (Android or iOS)"
- **Clean open-source Android explorer with SMB/SFTP:** [Material Files](https://github.com/zhanghai/MaterialFiles) — Lightweight Material Design without ads or trackers.
- **Zero-network privacy on Android:** [Fossify File Manager](https://github.com/FossifyOrg/File-Manager) — Open-source and requests no internet permission.
- **Power-user dual-pane on Android:** [MiXplorer](https://mixplorer.com) (freeware) or [Solid Explorer](https://neatbytes.com/solidexplorer) (freemium).
- **Network shares & NAS access on iOS/Android:** [Owlfiles](https://www.skyjos.com/owlfiles) — Strong SMB/NFS/SFTP/WebDAV support across devices.
- **All-in-one iOS/iPadOS file & media hub:** [Documents](https://readdle.com/documents).

---

## Navigation Styles Explained

| Style | How it works | Best for | Examples |
| :--- | :--- | :--- | :--- |
| **Single-pane + Tabs** | One folder view at a time with browser-style tabs | Casual browsing, visual previews, minimal clutter | Nautilus, Thunar, Files, Explorer++ |
| **Dual-pane (Commander)** | Two side-by-side panels with quick copy/move between them | Moving/organizing files, local-to-remote transfers, keyboard-only work | Total Commander, ForkLift, Krusader, Midnight Commander |
| **Miller Columns** | Cascading horizontal columns showing parent → current → child | Exploring deep hierarchies while keeping context | ranger, lf, Yazi, OneCommander |
| **Tree / Fuzzy** | Interactive tree expanded and filtered as you type | Jumping directly to buried files without clicking through folders | broot |

---

## Workflow & Shortcut Rosetta Stone

Switching file managers is mostly about muscle memory. Here is how core file-management actions translate across the main paradigms:

| Action | Orthodox / Commander *(Total Cmd, Double Cmd, Midnight Cmd)* | Vim-style TUI *(Yazi, ranger, lf, vifm)* | Modern Desktop *(Dolphin, Finder, Explorer)* |
| :--- | :--- | :--- | :--- |
| **Move between folders** | `Enter` / `Backspace`, `Tab` (switch pane) | `h / j / k / l` (back / down / up / open) | Click or Arrow keys + `Enter` / `Alt+Up` |
| **Copy / Move across panels** | `F5` (Copy), `F6` (Move) to opposite pane | `y` (yank) / `d` (cut) → `p` (paste) | `Ctrl/Cmd+C`, `X`, `V` or drag-and-drop |
| **Create directory** | `F7` | `:mkdir` or mapped key (`a` / `o`) | `Ctrl/Cmd+Shift+N` |
| **Quick filter / search** | Start typing or `Ctrl+S` | `/` (search) or `f` (filter) | `Ctrl/Cmd+F` or type-to-select |
| **Toggle terminal / shell** | `Ctrl+O` (Midnight Cmd subshell) / terminal action | `:` or `!` (shell command) / subshell | `F4` (Dolphin Konsole) / context menu |
| **Rename** | `Shift+F6` (or `F2`) | `r` / `cw` (bulk rename on selection) | `F2` (Windows/Linux) or `Enter` (macOS) |

---

## Next Steps

- Compare features side-by-side in the [Feature Comparison Matrix](COMPARISON.md).
- Browse the full alphabetical directory in the [README](README.md).
