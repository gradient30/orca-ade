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
    "tag": "v1.4.298",
    "date": "2026-12-08",
    "dateLabel": "2026年12月8日",
    "title": "Cleaner left sidebar & right side panel and phon…",
    "highlights": [
      "This is a small update to [v1.4.297](https://github.com/stablyai/orca/releases/tag/v1.4.297) with a cleaner left sidebar and right side panel, a tidier agent picker and a fix for a phone app feed loading issue affecting some users.",
      "🗂️ **Group by Host fixes:** We fixed issues with 侧栏's Group by Host view.",
      "🔔 **Calmer sidebar header:** Moving the pointer near the activity bell no longer reveals the other header icons."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.298",
    "href": "/docs/changelog#v1-4-298"
  },
  {
    "tag": "v1.4.297",
    "date": "2026-12-08",
    "dateLabel": "2026年12月8日",
    "title": "Smarter account switching, browser extension, hi…",
    "highlights": [
      "Automatic account switching now keeps 用量限制ed chats going, Orca's browser can import your Chrome extensions, browsing history and cookies, the activity bell sits beside the new workspace button 当你 don't use the app rail, and files upload to a 已配对主机 在后台 while you keep chatting. Plus a choice of browser for sign-in, finished bot replies in group rooms, steadier Workspace Cleanup and a round of WSL fixes.",
      "**In case you missed it:** [v1.4.296](https://github.com/stablyai/orca/releases/tag/v1.4.296) brought a cleaner left side panel, Pi chats that survive restarts, trackpad swipe navigation and bots linked to projects.",
      "🔄 **Smarter automatic account switching:** Turning on automatic account switching now also continues chats when a limit resets, the 用量限制 notice lets you pick between switching and waiting, Orca never switches to a signed-out Claude or Codex account, and a stopped chat says why it couldn't switch."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.297",
    "href": "/docs/changelog#v1-4-297"
  },
  {
    "tag": "v1.4.296",
    "date": "2026-12-07",
    "dateLabel": "2026年12月7日",
    "title": "Cleaner left side panel, Pi chats that survive r…",
    "highlights": [
      "A cleaner left side panel that shows its controls only 当你 hover, Pi chats that keep going across restarts and updates, and swipe back and forward on a Mac trackpad. Plus bots linked to projects, Skills over MCP in Claude chats, phone chat upgrades, the Rust 终端宿主 默认开启 and a big round of performance work.",
      "**In case you missed it:** [v1.4.295](https://github.com/stablyai/orca/releases/tag/v1.4.295) brought isolated Antigravity chats, a calmer sidebar, Claude usage resets and faster cold starts 在 Windows 上 与 Linux.",
      "🧹 **Cleaner left side panel:** Section header controls like options, fold and collapse-all stay hidden until you hover near them, so the panel stays uncluttered. New and bot search stay visible."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.296",
    "href": "/docs/changelog#v1-4-296"
  },
  {
    "tag": "v1.4.295",
    "date": "2026-12-07",
    "dateLabel": "2026年12月7日",
    "title": "Isolated Antigravity chats, a cleaner sidebar an…",
    "highlights": [
      "Antigravity chats now run on the latest Antigravity ACP, so each one is isolated and leaner. Plus a tidier sidebar and tabs, bots that keep you in the loop in Slack, Claude usage resets in Orca, faster cold starts 在 Windows 上 与 Linux, and fixes across chat, files, the browser and 手机 app.",
      "**In case you missed it:** [v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292), [v1.4.293](https://github.com/stablyai/orca/releases/tag/v1.4.293) and [v1.4.294](https://github.com/stablyai/orca/releases/tag/v1.4.294) added a multi repo source control view, WSL 默认开启, rounded tabs, image annotation 在聊天中, fork and rewind for any agent, auto account switching and much faster worktree 移除.",
      "🛰️ **Isolated Antigravity chats:** Orca's ACP integration already matches Antigravity's latest design: each chat runs isolated on its own server, carries less context and stays fast as you open more. Existing chats move over automatically, and forks or copies leave the original untouched."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.295",
    "href": "/docs/changelog#v1-4-295"
  },
  {
    "tag": "v1.4.294",
    "date": "2026-12-07",
    "dateLabel": "2026年12月7日",
    "title": "Fixes and polish on top of today's two big relea…",
    "highlights": [
      "This is our third release today. Earlier today we shipped [v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292) and [v1.4.293](https://github.com/stablyai/orca/releases/tag/v1.4.293), which brought most of the new features below. This release adds a few fixes and small improvements on top.",
      "🗂️ **Multi repo source control view:** Add a plain folder that holds several repositories as one project, with a worktree for every repository, one 源码管理 view across all of them and a combined pull request and CI badge.",
      "🪟 **WSL 2.0:** WSL 宿主 are out of Experimental and 默认开启 for everyone 在 Windows 上."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.294",
    "href": "/docs/changelog#v1-4-294"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
