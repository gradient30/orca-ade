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
  },
  {
    "tag": "v1.4.318",
    "date": "2026-12-22",
    "dateLabel": "2026年12月22日",
    "title": "Redesigned mobile chat 📱, queued bot messages o…",
    "highlights": [
      "Chats on your phone are easier to read: one clear type scale, fewer boxes, and a card at the end of each turn listing the files it changed. It arrives over the air, nothing to install. Also in this release:",
      "Plus: shared Codex servers 在 Windows 上, Shift+Enter in PowerShell, 新聊天 tools for Telegram and Feishu/Lark bots, and many fixes.",
      "> Windows ARM64 stays on version 1.4.317 in this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.318",
    "href": "/docs/changelog#v1-4-318"
  },
  {
    "tag": "v1.4.317",
    "date": "2026-12-21",
    "dateLabel": "2026年12月21日",
    "title": "Answer your bots right from Items 💬, plus Check…",
    "highlights": [
      "Hover a **Needs you** item in the Items panel to answer your bot right in its card, and press Cmd+F / Ctrl+F to search your items. Also in this release:",
      "Plus: Codex Sign in again, a Mistral Vibe budget meter, Feishu/Lark through your own gateway and many fixes.",
      "🤖 **Bots and Items:** Hover a **Needs you** item to answer right in its card, hover any other item to preview its description, and press Cmd+F / Ctrl+F to search the Items panel. Rename a bot's tool from its Connectors page, and press Backspace to remove a \"Replying to\" tag."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.317",
    "href": "/docs/changelog#v1-4-317"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
