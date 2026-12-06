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
  },
  {
    "tag": "v1.4.290",
    "date": "2026-12-04",
    "dateLabel": "2026年12月4日",
    "title": "GitHub Copilot in Native Chat, Bots & connector …",
    "highlights": [
      "This release brings GitHub Copilot into Native Chat, lets you send a whole message queue at 一次, adds DeepSeek balance tracking and Reasonix, and polishes bots, phones and pull request matching across forges.",
      "🧠 **GitHub Copilot in Native Chat:** Continue a Copilot CLI terminal session 在聊天中, switch between Build and Plan modes, and pick Approve for me. Copilot AI credits show in the 状态栏 and Accounts.",
      "💬 **Send all for 排队消息:** Send every queued message together on desktop and paired phones. Right after Send, the spinner shows which agent you're waiting on, and sent questions and handoffs appear in agent chats."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.290",
    "href": "/docs/changelog#v1-4-290"
  },
  {
    "tag": "v1.4.288",
    "date": "2026-12-04",
    "dateLabel": "2026年12月4日",
    "title": "A new minimal worktree card, Antigravity and Dee…",
    "highlights": [
      "This release brings a new minimal worktree card, richer Antigravity and DeepSeek chats, a smarter Activity inbox, easier standalone servers, and a long list of mobile and browser improvements.",
      "🗂️ **A new minimal worktree card:** Workspace cards get a fresh minimal design alongside the PR focused style. Switch anytime with Card style, next to the Projects header. Deleting several workspaces is faster, and finished dedicated bot worktrees clean themselves up 默认.",
      "🌈 **Antigravity and DeepSeek in Native Chat:** Antigravity chats now show subagents, swarm workers and background commands 以卡片形式, offer Approve for me, support /new and steering while a turn runs, and track usage 默认 with a Usage menu switcher. Native DeepSeek Harness support arrives too."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.288",
    "href": "/docs/changelog#v1-4-288"
  },
  {
    "tag": "v1.4.287",
    "date": "2026-12-02",
    "dateLabel": "2026年12月2日",
    "title": "Restored opt-in Antigravity usage meter, faster …",
    "highlights": [
      "This release builds on [v1.4.286](https://github.com/stablyai/orca/releases/tag/v1.4.286) with the restored opt-in Antigravity usage meter, faster cold startup 在 Windows 上, more reliable Native Chat rewinds and session reopens, upgraded mobile screens, and smarter Orca Bots across your workspaces.",
      "📊 **Opt-in Antigravity usage meter:** Restored the Antigravity usage meter behind an explicit toggle (off 默认). Turn it on anytime from the usage popover or Settings → Accounts → Antigravity, and turn it off in one click. Antigravity account switching and auto account switching are coming next.",
      "⚡ **Faster startup and large workspace performance:** Eliminated post-paint module loading stalls 在 Windows 上, trimmed 聊天历史 loading overhead, and kept probes and background sync light across large workspaces."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.287",
    "href": "/docs/changelog#v1-4-287"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
