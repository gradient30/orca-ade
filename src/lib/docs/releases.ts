export type ReleaseNote = {
  tag: string;
  date: string;
  dateLabel: string;
  title: string;
  highlights: string[];
  url: string;
  href: string;
};

/** Latest 5 desktop releases. Refreshed by scripts/sync-releases.ts from GitHub. */
export const RELEASES: ReleaseNote[] = [
  {
    "tag": "v1.4.323",
    "date": "2026-12-25",
    "dateLabel": "2026年12月25日",
    "title": "Pinned bots, clearer “Needs You” badges, Claude …",
    "highlights": [
      "Pin your favorite bots, see which ones need you and track Claude subagents in ultramode. Codex chats with large images scroll more smoothly, and remote terminals open faster 当 server is busy.",
      "> 💡 **Tip** — Press **⌘⇧T** on Mac or **Ctrl+Shift+T** 在 Windows 上 与 Linux to reopen a closed chat.",
      "> **Missing Claude Opus 5.6?** Run `claude update` in a terminal."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.323",
    "href": "/docs/changelog#v1-4-323"
  },
  {
    "tag": "v1.4.322",
    "date": "2026-12-24",
    "dateLabel": "2026年12月24日",
    "title": "Cross-window dragging, reopen closed chats and M…",
    "highlights": [
      "详见下方完整中文日志。"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.322",
    "href": "/docs/changelog#v1-4-322"
  },
  {
    "tag": "v1.4.321",
    "date": "2026-12-23",
    "dateLabel": "2026年12月23日",
    "title": "Customizable sidebar sections, draggable termina…",
    "highlights": [
      "This patch includes everything from [v1.4.320](https://github.com/stablyai/orca/releases/tag/v1.4.320), including the option to show or hide sidebar sections and drag terminal panes between tabs without losing your session.",
      "> 💡 **Not seeing Claude Opus 5.6?** Run `claude update` in a terminal.",
      "> 🪟 **Windows ARM64** stays on version 1.4.317 in this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.321",
    "href": "/docs/changelog#v1-4-321"
  },
  {
    "tag": "v1.4.320",
    "date": "2026-12-23",
    "dateLabel": "2026年12月23日",
    "title": "Customizable sidebar sections, draggable termina…",
    "highlights": [
      "Choose which sections your left sidebar shows, and drag terminal panes between tabs without losing your session.",
      "> 💡 **Not seeing Claude Opus 5.6?** Run `claude update` in a terminal.",
      "> 🪟 **Windows ARM64** stays on version 1.4.317 in this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.320",
    "href": "/docs/changelog#v1-4-320"
  },
  {
    "tag": "v1.4.319",
    "date": "2026-12-22",
    "dateLabel": "2026年12月22日",
    "title": "Agent auto updates, experimental threads",
    "highlights": [
      "> 💡 **Not seeing Claude Opus 5.6?** Run `claude update` in a terminal to get the latest model.",
      "Orca now keeps Claude Code up to date for you where it can, and reminds you when other agents have updates, so you get new models sooner. Threads, still experimental, give you quick agent conversations right from the left sidebar, with no project or bot to set up.",
      "🔑 **DeepSeek Harness (DSH) permission fix:** saved DSH chats set to **完全访问** open and keep working, including chats switched between Ask and 完全访问."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.319",
    "href": "/docs/changelog#v1-4-319"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
