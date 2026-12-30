# Feature Comparison Matrix

An objective side-by-side comparison of file managers listed in [Awesome File Managers](README.md) to help compare platforms, layout styles, remote support, and licensing.

> **Note:** Features listed as *Plugin* or *KIO/GVFS* rely on built-in desktop virtual filesystem layers or official extensions rather than standalone protocol implementations. Spot something outdated? Open a PR or [suggest an edit](https://github.com/cgougui/awesome-file-managers/issues/new?template=suggest-app.md).

## Terminal

| Name | Platforms | Layout Style | Embedded / Shell Access | Extensibility | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [broot](https://github.com/Canop/broot) | Linux, macOS, Windows | Tree + Fuzzy (optional multi-panel) | Shell verbs / subshell | Config + verbs | Open Source |
| [clifm](https://github.com/leo-arch/clifm) | Linux, macOS, BSD | Shell prompt (non-TUI) | Native shell | Plugins | Open Source |
| [Far Manager](https://www.farmanager.com) | Windows | Dual-pane | Built-in console | Plugins / Lua macros | Open Source |
| [far2l](https://github.com/elfmz/far2l) | Linux, macOS, BSD | Dual-pane | Built-in terminal | Plugins / Python | Open Source |
| [Joshuto](https://github.com/kamiyaa/joshuto) | Linux, macOS | Miller columns | Shell commands | TOML config | Open Source |
| [lf](https://github.com/gokcehan/lf) | Linux, macOS, Windows, BSD | Miller columns | Shell commands | Shell scripts | Open Source |
| [Midnight Commander](https://midnight-commander.org) | Linux, macOS, Windows, BSD | Dual-pane | Built-in subshell | ExtFS / scripts | Open Source |
| [nnn](https://github.com/jarun/nnn) | Linux, macOS, BSD | Single-pane (4 contexts) | Shell spawn | Shell plugins | Open Source |
| [ranger](https://github.com/ranger/ranger) | Linux, macOS, BSD | Miller columns | Shell commands | Python plugins | Open Source |
| [superfile](https://github.com/yorukot/superfile) | Linux, macOS, Windows | Multi-panel | Shell commands | TOML config | Open Source |
| [vifm](https://github.com/vifm/vifm) | Linux, macOS, Windows, BSD | Dual-pane | Command-line / shell | Vimscript-like / Lua | Open Source |
| [xplr](https://github.com/sayanarijit/xplr) | Linux, macOS, BSD | Single-pane + layouts | Shell spawn | Lua | Open Source |
| [Yazi](https://github.com/sxyazi/yazi) | Linux, macOS, Windows, BSD | Miller columns | Shell spawn | Lua plugins | Open Source |

## Desktop

### Cross-platform

| Name | Platforms | Layout Style | Embedded Terminal | Remote Protocols | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Double Commander](https://doublecmd.sourceforge.io) | Linux, macOS, Windows | Dual-pane + Tabs | Terminal launch | FTP / SFTP (Plugin) | Open Source |
| [muCommander](https://www.mucommander.com) | Linux, macOS, Windows | Dual-pane + Tabs | No | FTP, SFTP, SMB, NFS, S3, WebDAV | Open Source |
| [RustyFiles](https://github.com/gelenmedya/rustyfiles) | macOS, Windows | Dual-pane | Terminal launch | Network shares | Open Source |
| [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager) | Linux, macOS, Windows | Single / Split + Tabs | No | Network shares | Open Source |
| [Spacedrive](https://github.com/spacedriveapp/spacedrive) | Linux, macOS, Windows | Library / Multi-view | No | Cross-device P2P / Cloud | Open Source |

### Linux

| Name | Platforms | Layout Style | Embedded Terminal | Remote Protocols | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Caja](https://github.com/mate-desktop/caja) | Linux (MATE) | Single / Split + Tabs | Extension | GVFS (SFTP, SMB, FTP) | Open Source |
| [COSMIC Files](https://github.com/pop-os/cosmic-files) | Linux (COSMIC) | Single-pane + Tabs | Open terminal action | GVFS (SFTP, SMB, FTP, WebDAV) | Open Source |
| [Dolphin](https://apps.kde.org/dolphin) | Linux (KDE) | Split view + Tabs | Yes (Konsole) | KIO (SFTP, SMB, FTP, WebDAV) | Open Source |
| [elementary Files](https://github.com/elementary/files) | Linux (Pantheon) | Single-pane / Miller columns + Tabs | Open terminal action | GVFS (SFTP, SMB, FTP, WebDAV, AFP) | Open Source |
| [Files (Nautilus)](https://apps.gnome.org/Nautilus) | Linux (GNOME) | Single-pane + Tabs | Extension | GVFS (SFTP, SMB, FTP, WebDAV) | Open Source |
| [Krusader](https://krusader.org) | Linux (KDE) | Dual-pane + Tabs | Yes (Konsole) | KIO (SFTP, SMB, FTP) | Open Source |
| [Nemo](https://github.com/linuxmint/nemo) | Linux (Cinnamon) | Split view + Tabs | Extension | GVFS (SFTP, SMB, FTP) | Open Source |
| [PCManFM-Qt](https://github.com/lxqt/pcmanfm-qt) | Linux (LXQt) | Split view + Tabs | Open terminal action | GVFS / GIO | Open Source |
| [Thunar](https://docs.xfce.org/xfce/thunar/start) | Linux (Xfce) | Split view + Tabs | Custom actions | GVFS (SFTP, SMB, FTP) | Open Source |

### Windows

| Name | Platforms | Layout Style | Embedded Terminal | Remote Protocols | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Arke](https://github.com/Koimsurai/Arke) | Windows | Single-pane + Tabs | No | Network shares | Open Source |
| [Directory Opus](https://www.gpsoft.com.au) | Windows | Dual-pane + Tabs | CLI / Scripting | FTP, SFTP (Pro) | Commercial |
| [Explorer++](https://explorerplusplus.com) | Windows | Single-pane + Tabs | No | Windows shares | Open Source |
| [File Pilot](https://filepilot.tech) | Windows | Multi-pane + Tabs | Terminal launch | Windows shares | Commercial |
| [Files](https://files.community) | Windows | Dual-pane + Tabs | Open terminal action | Windows shares / Cloud drives | Open Source |
| [FreeCommander](https://freecommander.com) | Windows | Dual-pane + Tabs | DOS prompt bar | FTP / SFTP (Donor) | Freemium |
| [Multi Commander](https://multicommander.com) | Windows | Dual-pane + Tabs | Command line | FTP / SFTP | Freeware |
| [OneCommander](https://onecommander.com) | Windows | Dual-pane / Miller columns + Tabs | Open terminal action | Windows shares | Freemium |
| [Total Commander](https://www.ghisler.com) | Windows | Dual-pane + Tabs | Command line | FTP / SFTP (Plugin) | Commercial |
| [WinSCP](https://winscp.net) | Windows | Dual-pane or Explorer-style + Tabs | CLI / Scripting | SFTP, SCP, FTP, S3, WebDAV | Open Source |
| [XYplorer](https://www.xyplorer.com) | Windows | Dual-pane + Tabs | Command line | Windows shares | Commercial |

### macOS

| Name | Platforms | Layout Style | Embedded Terminal | Remote Protocols | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Bloom](https://bloomapp.club) | macOS | Dual-pane + Tabs | Open terminal action | Mounted shares | Commercial |
| [Commander One](https://commander-one.com) | macOS | Dual-pane + Tabs | Built-in emulator | FTP, SFTP, S3, WebDAV (Pro) | Freemium |
| [ForkLift](https://binarynights.com) | macOS | Dual-pane + Tabs | Open terminal action | SFTP, FTP, S3, SMB, WebDAV | Commercial |
| [Marta](https://marta.sh) | macOS | Dual-pane + Tabs | Action / terminal | No | Freeware |
| [Nimble Commander](https://github.com/mikekazakov/nimble-commander) | macOS | Dual-pane + Tabs | Yes | SFTP, FTP, WebDAV | Open Source |
| [Path Finder](https://cocoatech.io) | macOS | Dual-pane + Tabs | Yes | Upload only (SFTP, FTP, S3, cloud) | Commercial |
| [QSpace](https://qspace.awehunt.com) | macOS | Multi-pane (up to 4) + Tabs | Open terminal action | SFTP, FTP, S3, SMB, WebDAV | Freemium |

## Web-based

| Name | Stack | Layout Style | Built-in Console / Editor | Remote / Protocols | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Cloud Commander](https://github.com/coderaiser/cloudcmd) | Node.js | Dual-pane | Web console + editor | HTTP / Web | Open Source |
| [Copyparty](https://github.com/9001/copyparty) | Python | Single-pane web UI | Media/text viewer | HTTP, WebDAV | Open Source |
| [Dufs](https://github.com/sigoden/dufs) | Rust | Single-pane web UI | Text viewer/editor | HTTP, WebDAV | Open Source |
| [elFinder](https://github.com/Studio-42/elFinder) | JS / PHP | Desktop-style web UI | File editor | HTTP / Connectors | Open Source |
| [FileBrowser Quantum](https://github.com/gtsteffaniak/filebrowser) | Go | Single-pane web UI | Text editor | HTTP, WebDAV | Open Source |
| [Filestash](https://github.com/mickael-kerjean/filestash) | Go | Single-pane web UI | File viewers + editor | SFTP, S3, SMB, WebDAV, FTP, NFS | Open Source |
| [Tiny File Manager](https://github.com/prasathmani/tinyfilemanager) | PHP | Single-pane web UI | Code editor | HTTP | Open Source |

## Mobile

| Name | Platforms | Layout Style | Remote Protocols | Root / System Access | License |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Amaze File Manager](https://github.com/TeamAmaze/AmazeFileManager) | Android | Single / Dual-pane | FTP, SFTP, SMB, Cloud (Plugin) | Root explorer | Open Source |
| [Documents](https://readdle.com/documents) | iOS, iPadOS | Single-pane + Tabs | WebDAV, SMB, FTP, SFTP, Cloud | Files app integration | Freemium |
| [Fossify File Manager](https://github.com/FossifyOrg/File-Manager) | Android | Single-pane | Local only (no internet permission) | Storage Access Framework | Open Source |
| [Material Files](https://github.com/zhanghai/MaterialFiles) | Android | Single-pane | SMB, SFTP, FTP, WebDAV | Root explorer | Open Source |
| [MiXplorer](https://mixplorer.com) | Android | Dual-pane + Tabs | SMB, SFTP, FTP, WebDAV, Cloud | Root explorer | Freeware |
| [Owlfiles](https://www.skyjos.com/owlfiles) | iOS, Android | Dual-pane + Tabs | SMB, NFS, SFTP, FTP, WebDAV, Cloud | Files app / SAF | Freemium |
| [Solid Explorer](https://neatbytes.com/solidexplorer) | Android | Dual-pane | SMB, SFTP, FTP, WebDAV, Cloud | Root explorer | Freemium |
| [X-plore](https://www.lonelycatgames.com/apps/xplore) | Android | Dual-pane + Tree | SMB, SFTP, FTP, WebDAV, Cloud | Root explorer | Freemium |

---

Need help narrowing these down? Start with the [How to Choose Guide](GUIDE.md).
