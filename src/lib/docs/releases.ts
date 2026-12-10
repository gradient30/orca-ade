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
    "tag": "v1.4.302",
    "date": "2026-12-09",
    "dateLabel": "2026年12月9日",
    "title": "Switch agents mid-chat and keep terminals going …",
    "highlights": [
      "Change which agent you are talking to without leaving the chat, and let automatic account switching pick up Claude terminals and workers the moment they hit a usage limit. Plus quiet bot side chats that tidy themselves up, MCP sign-in on remote hosts, clearer WSL move prompts and a long list of fixes and speedups.",
      "🔀 **Switch agents in the middle of a chat:** The composer's agent picker lets you move a conversation to another installed agent. A switch you make while Agent is still replying waits its turn, queued cards show which agent they will go to, the chat keeps its approval setting across the switch, and agents a remote host is too old to run stay visible with an update hint.",
      "🔄 **Automatic account switching for terminals:** A Claude terminal or terminal worker that hits its usage limit now starts the switch 在数秒内 and picks up where it left off on the new account. Idle Claude and Antigravity terminals move over in place, busy ones move 一经 their turn ends, and Orca switches onward if the next account turns out to be signed out."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.302",
    "href": "/docs/changelog#v1-4-302"
  },
  {
    "tag": "v1.4.301",
    "date": "2026-12-09",
    "dateLabel": "2026年12月9日",
    "title": "Bots remember the chat you left open ✨",
    "highlights": [
      "This is a small update to [v1.4.300](https://github.com/stablyai/orca/releases/tag/v1.4.300). Switching between bots now brings you back to the chat you were reading, with the cursor ready in its message box, 而不是 jumping to Home Chat every time.",
      "🤖 **Bots keep your place:** Switch to another bot and back, and Orca reopens the side chat or thread you left open in that bot. This works the same from the Bots sidebar, sidebar search, Up Next badges, 悬停卡片, the Activity Inbox, collapsed bot avatars and Cmd+J.",
      "**[v1.4.300](https://github.com/stablyai/orca/releases/tag/v1.4.300)**"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.301",
    "href": "/docs/changelog#v1-4-301"
  },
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
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
