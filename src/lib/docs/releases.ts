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
    "tag": "v1.4.300",
    "date": "2026-12-09",
    "dateLabel": "2026年12月9日",
    "title": "One-step browser import, a friendlier Workspace …",
    "highlights": [
      "Bring your history, cookies, extensions and saved logins over from another browser in one dialog, review and tidy old workspaces with a cleaner Workspace Cleanup, and keep the Orca phone app connected 当你 switch apps and come back. Plus workers that keep your 已保存权限 setting on paired computers, lighter background workers and a long list of fixes for WSL, terminals, Git and the editor.",
      "🌐 **Import from your browser in one step:** One \"Import from your browser\" dialog replaces the old cookie-only menus. Pick a 浏览器配置, choose history, cookies, extensions and saved logins, and see a summary with a Retry option if anything fails.",
      "🧹 **A friendlier Workspace Cleanup:** Preview what a turned-off rule would remove before turning it on, get the same \"Pin and keep\" confirmation 当你 change a project's cleanup setting, and keep your scan and checked boxes 当你 close and reopen Review workspaces. The settings, review dialog and confirmation have a cleaner layout, and workspaces with unreadable activity now say \"Activity unknown\"."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.300",
    "href": "/docs/changelog#v1-4-300"
  },
  {
    "tag": "v1.4.299",
    "date": "2026-12-08",
    "dateLabel": "2026年12月8日",
    "title": "Account usage at a glance, WSL project moves and…",
    "highlights": [
      "Saved Claude and Codex accounts now show their usage right in Settings, Windows users can move WSL bridge projects onto their WSL 宿主 in a click, and messages you send to Antigravity mid-reply go through 立即. Plus bots that tidy up finished side chats, a 浮动工作区 with full tab rows and splits, Cmd+F search in the file explorer and lower memory use 在后台.",
      "📊 **Account usage in Settings:** Saved Claude and Codex account cards show a usage gauge, with a Refresh button when a reading is stale. Accounts can be renamed inline from a tidy `⋯` row menu, and \"Use reset\" works the same way across every agent and surface, showing up only when an account has hit a limit a reset can refill.",
      "🔄 **More reliable automatic account switching:** Orca checks that a saved login still works before switching to it, remembers a sign-out until that account signs in again, and the sign-in notice 在聊天中 names the account and the switch."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.299",
    "href": "/docs/changelog#v1-4-299"
  },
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
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
