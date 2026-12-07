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
    "tag": "v1.4.295",
    "date": "2026-12-07",
    "dateLabel": "2026年12月7日",
    "title": "Isolated Antigravity chats, a cleaner sidebar an…",
    "highlights": [
      "Orca keeps pace with Antigravity's ACP for leaner, isolated chats, plus a tidier sidebar and tabs, and bots that keep you in the loop in Slack. Also: Claude usage resets in Orca, faster cold starts 在 Windows 上 与 Linux, and fixes across chat, files, the browser and 手机 app.",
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
  },
  {
    "tag": "v1.4.293",
    "date": "2026-12-06",
    "dateLabel": "2026年12月6日",
    "title": "worktree 移除, clearer WSL 宿主 status, and smoother…",
    "highlights": [
      "This release makes removing worktrees in 大仓库 much faster, shows clearly when a WSL 发行版 has stopped, and polishes chat, bots, source control, 手机 app and Windows support.",
      "**In case you missed it:** [v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292) was one of our biggest releases yet. It added a multi repo source control view, so a folder holding several repositories works as one project with one 源码管理 view and a combined pull request and CI badge. WSL 宿主 left Experimental and are 默认开启 for everyone 在 Windows 上. Tabs became rounded pills, the app rail can auto-hide like the macOS Dock, and you can annotate chat images with numbered pins, boxes and notes. It also brought back Gemini CLI for Gemini Code Assist Standard and Enterprise, Vertex AI and paid API key users, added MiniMax Code and Qoder CLI CN, moved automatic account switching to Beta, and made phone connections redial 一经 your phone is back online. [Read the full v1.4.292 release notes](https://github.com/stablyai/orca/releases/tag/v1.4.292).",
      "⌨️ **Phone terminal typing fixed:** On Android, text typed into a phone terminal arrives in the right order again and the delete key works. Once your computer is on this version, reconnect your phone to pick up the fix."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.293",
    "href": "/docs/changelog#v1-4-293"
  },
  {
    "tag": "v1.4.292",
    "date": "2026-12-06",
    "dateLabel": "2026年12月6日",
    "title": "Multi Repo 源码管理 View, WSL 2.0, and rounded tabs …",
    "highlights": [
      "This release brings a multi repo source control view, WSL 2.0 for everyone 在 Windows 上, rounded tabs, a collapsible app rail, and image annotation 在聊天中.",
      "🗂️ **Multi repo source control view:** Add a plain folder that holds several repositories as one project. Each workspace gets a worktree for every repository, one 源码管理 view across all of them, a combined pull request and CI badge, and project environment variables.",
      "🪟 **WSL 2.0:** WSL 宿主 are out of Experimental and 默认开启. WSL 发行版s connect 当 Orca starts, can be opened from 配对桌面s and phones, show distro names in any language, and have their own WSL 宿主 settings page. Existing Windows-drive projects keep using Windows Git."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.292",
    "href": "/docs/changelog#v1-4-292"
  },
  {
    "tag": "v1.4.291",
    "date": "2026-12-05",
    "dateLabel": "2026年12月5日",
    "title": "Better performance, replies to chat messages, an…",
    "highlights": [
      "This release improves performance across terminals, daemons and worktrees, adds replies to specific chat messages, redesigns Agent pickers, and gives bots item reassignment and quieter Home chats.",
      "💬 **Reply to a message and bigger chat text:** Reply to one specific message in a chat, set chat text up to 28 px with a configurable line height, and keep typing while a 新 worktree is still being created.",
      "✨ **Smarter agent pickers:** Agents sit in a left rail with one shared model row and search bar, effort is a slider with Fast on the same row, and 排队消息 keep Agent and options you picked for them."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.291",
    "href": "/docs/changelog#v1-4-291"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
