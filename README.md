# Awesome File Managers [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of awesome file managers for the terminal, desktop, web, and mobile.

File managers are among the most frequently used tools on any computer. Every entry here is actively maintained and offers a distinct workflow, from minimal terminal navigators and Finder/Explorer replacements to dual-pane commanders, self-hosted web explorers, and mobile apps.

[![A file manager window browsing this list in Miller columns](docs/banner.svg)](https://cgougui.github.io/awesome-file-managers)

| Interactive Finder                                                                                                             | Decision Guide                                                                         | Comparison Matrix                                                                          |
| :----------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| [Filter 60 tools](https://cgougui.github.io/awesome-file-managers/#finder) by OS, layout, and license, or take the 3-step quiz | [How to Choose](GUIDE.md) by workflow, with an ecosystem map and shortcut translations | [Side-by-side matrix](COMPARISON.md) of layouts, terminals, remote protocols, and licenses |

## Contents

- [Terminal](#terminal)
- [Desktop](#desktop)
  - [Linux](#linux)
  - [Windows](#windows)
  - [macOS](#macos)
  - [Cross-platform](#cross-platform)
- [Web-based](#web-based)
- [Mobile](#mobile)

## Terminal

*Keyboard-driven TUI and CLI navigators built for speed over local shells and SSH.*

- [broot](https://github.com/Canop/broot) - Directory tree navigator with fuzzy search and compact tree overviews (Open Source).
- [clifm](https://github.com/leo-arch/clifm) - Command-line file manager designed to work like a shell rather than a full-screen TUI (Open Source).
- [Far Manager](https://www.farmanager.com) - Dual-pane console file manager for Windows with a plugin ecosystem (Open Source).
- [far2l](https://github.com/elfmz/far2l) - Dual-pane port of Far Manager for Linux and macOS with plugins and remote connections (Open Source).
- [Joshuto](https://github.com/kamiyaa/joshuto) - Ranger-inspired terminal file manager written in Rust (Open Source).
- [lf](https://github.com/gokcehan/lf) - Terminal file manager written in Go and configured via shell commands (Open Source).
- [Midnight Commander](https://midnight-commander.org) - Classic dual-pane text-mode file manager in the Norton Commander tradition (Open Source).
- [nnn](https://github.com/jarun/nnn) - Minimal, extensible terminal file manager with a plugin system (Open Source).
- [ranger](https://github.com/ranger/ranger) - Vim-inspired console file manager with Miller columns and file previews, written in Python (Open Source).
- [superfile](https://github.com/yorukot/superfile) - Multi-panel terminal file manager written in Go (Open Source).
- [vifm](https://github.com/vifm/vifm) - Dual-pane terminal file manager with Vim keybindings and command-line mode (Open Source).
- [xplr](https://github.com/sayanarijit/xplr) - Hackable, minimal TUI file explorer configured and extended in Lua (Open Source).
- [Yazi](https://github.com/sxyazi/yazi) - Async terminal file manager written in Rust with image previews and Lua plugins (Open Source).

## Desktop

*Graphical file managers ranging from lightweight OS defaults to dual-pane power tools.*

### Linux

- [Caja](https://github.com/mate-desktop/caja) - Default file manager for the MATE desktop, continuing the GNOME 2 Nautilus lineage (Open Source).
- [COSMIC Files](https://github.com/pop-os/cosmic-files) - Default file manager for the COSMIC desktop, written in Rust with tabs and network drive support (Open Source).
- [Dolphin](https://apps.kde.org/dolphin) - KDE file manager featuring split views, tabs, and an integrated terminal (Open Source).
- [elementary Files](https://github.com/elementary/files) - Default file manager for elementary OS with grid, list, and Miller column views (Open Source).
- [Files (Nautilus)](https://apps.gnome.org/Nautilus) - Default file manager for the GNOME desktop environment (Open Source).
- [Krusader](https://krusader.org) - Twin-panel file manager for KDE with archive handling and directory synchronization tools (Open Source).
- [Nemo](https://github.com/linuxmint/nemo) - Cinnamon's file manager, forked from Nautilus with additional configuration options (Open Source).
- [PCManFM-Qt](https://github.com/lxqt/pcmanfm-qt) - Lightweight Qt file manager for the LXQt desktop (Open Source).
- [Thunar](https://docs.xfce.org/xfce/thunar/start) - Lightweight file manager for the Xfce desktop environment (Open Source).

### Windows

- [Arke](https://github.com/Koimsurai/Arke) - GPU-accelerated Windows file explorer alternative built in Rust with GPUI (Open Source).
- [Directory Opus](https://www.gpsoft.com.au) - Configurable Explorer replacement with dual-pane layouts and scripting support (Commercial).
- [Explorer++](https://explorerplusplus.com) - Lightweight, tabbed Windows Explorer alternative (Open Source).
- [File Pilot](https://filepilot.tech) - Native, hardware-accelerated Windows file explorer alternative focused on speed and keyboard workflows (Commercial).
- [Files](https://files.community) - Tabbed Windows file manager with dual panes and file tags (Open Source).
- [FreeCommander](https://freecommander.com) - Dual-pane Windows file manager with tabs and built-in viewers (Freemium).
- [Multi Commander](https://multicommander.com) - Dual-pane Windows file manager with tabs, scripting, and built-in file viewers (Freeware).
- [OneCommander](https://onecommander.com) - Windows file manager supporting Miller columns and dual-pane layouts (Freemium).
- [Total Commander](https://www.ghisler.com) - Dual-pane file manager with an extensive plugin ecosystem (Commercial).
- [WinSCP](https://winscp.net) - File manager and transfer client for SFTP, FTP, S3, and WebDAV with scripting and directory synchronization (Open Source).
- [XYplorer](https://www.xyplorer.com) - Tabbed, portable file manager for Windows with scripting support (Commercial).

### macOS

- [Bloom](https://bloomapp.club) - Native macOS file manager with multi-tab browsing, dual-pane views, and keyboard navigation (Commercial).
- [Commander One](https://commander-one.com) - Dual-pane macOS file manager with archive and cloud storage support (Freemium).
- [ForkLift](https://binarynights.com) - Dual-pane file manager with built-in remote connections including SFTP and S3 (Commercial).
- [Marta](https://marta.sh) - Native, extensible dual-pane file manager configured in Lua (Freeware).
- [Nimble Commander](https://github.com/mikekazakov/nimble-commander) - Native dual-pane file manager for macOS (Open Source).
- [Path Finder](https://cocoatech.io) - Finder alternative with dual-pane browsing, a built-in terminal, and folder synchronization (Commercial).
- [QSpace](https://qspace.awehunt.com) - Multi-pane macOS file manager supporting customizable split workspaces and remote servers (Freemium).

### Cross-platform

- [Double Commander](https://doublecmd.sourceforge.io) - Dual-pane file manager inspired by Total Commander, written in Object Pascal (Open Source).
- [muCommander](https://www.mucommander.com) - Java-based dual-pane file manager with support for multiple remote protocols (Open Source).
- [RustyFiles](https://github.com/gelenmedya/rustyfiles) - Dual-pane file manager for Windows and macOS built in Rust for non-blocking I/O (Open Source).
- [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager) - Modern cross-platform file manager with smart search, tabs, and customizable workspaces (Open Source).
- [Spacedrive](https://github.com/spacedriveapp/spacedrive) - Cross-device file explorer indexing local and cloud files into one library, written in Rust (Open Source).

## Web-based

*Self-hosted browser file managers and lightweight file servers with WebDAV support.*

- [Cloud Commander](https://github.com/coderaiser/cloudcmd) - Dual-pane web file manager with a console and editor, built on Node.js (Open Source).
- [Copyparty](https://github.com/9001/copyparty) - Portable file server with a web file manager, resumable uploads, and WebDAV support, written in Python (Open Source).
- [Dufs](https://github.com/sigoden/dufs) - Lightweight file server with a web interface for browsing, uploading, searching, and WebDAV, written in Rust (Open Source).
- [elFinder](https://github.com/Studio-42/elFinder) - JavaScript file manager for the web with a desktop-style interface (Open Source).
- [FileBrowser Quantum](https://github.com/gtsteffaniak/filebrowser) - Self-hosted web file manager forked from FileBrowser with indexed search, access control, and link sharing (Open Source).
- [Filestash](https://github.com/mickael-kerjean/filestash) - Web file manager for existing storage such as SFTP, S3, SMB, and WebDAV, extended through plugins (Open Source).
- [Tiny File Manager](https://github.com/prasathmani/tinyfilemanager) - Single-file PHP web file manager (Open Source).

## Mobile

*Ad-free open-source explorers and power-user file managers for Android and iOS.*

- [Amaze File Manager](https://github.com/TeamAmaze/AmazeFileManager) - Material Design Android file manager with root explorer, cloud plugins, and an app manager (Open Source).
- [Documents](https://readdle.com/documents) - Feature-rich iOS and iPadOS file manager, media player, archive handler, and cloud hub (Freemium).
- [Fossify File Manager](https://github.com/FossifyOrg/File-Manager) - Privacy-focused, ad-free Android file manager forked from Simple File Manager (Open Source).
- [Material Files](https://github.com/zhanghai/MaterialFiles) - Lightweight, Material Design Android file manager supporting root access, SMB, SFTP, and FTP (Open Source).
- [MiXplorer](https://mixplorer.com) - Fast, customizable dual-pane Android file manager with archive tools and cloud storage support (Freeware).
- [Owlfiles](https://www.skyjos.com/owlfiles) - Network-focused file manager for iOS and Android supporting SMB, NFS, FTP/SFTP, WebDAV, and cloud drives (Freemium).
- [Solid Explorer](https://neatbytes.com/solidexplorer) - Dual-pane Android file manager with AES encryption, archive support, and cloud/remote connections (Freemium).
- [X-plore](https://www.lonelycatgames.com/apps/xplore) - Dual-pane Android file manager with tree view, root access, disk map, and network and cloud connections (Freemium).

## Related Lists

- [awesome-macOS](https://github.com/iCHAIT/awesome-macOS) - Curated list of macOS software.
- [awesome-windows](https://github.com/0PandaDEV/awesome-windows) - Curated list of Windows software.

## Contributing

Contributions welcome! Read the [contribution guidelines](CONTRIBUTING.md) first, or [suggest a file manager](https://github.com/cgougui/awesome-file-managers/issues/new?template=suggest-app.md) using the issue form.
