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
  },
  {
    "tag": "v1.4.286",
    "date": "2026-12-01",
    "dateLabel": "2026年12月1日",
    "title": "Fixed workspace sidebar shifting on hover, smart…",
    "highlights": [
      "This release builds on [v1.4.285](https://github.com/stablyai/orca/releases/tag/v1.4.285) with a fix for the workspace sidebar shifting on hover, clearer group chat bot controls, smoother mobile messaging, and localization fixes across connectors and agent tools.",
      "🗂️ **Fixed workspace sidebar shifting on hover:** Kept the worktree sidebar scrollbar visible when 溢出 with a thin rounded thumb, stopping rows from shifting when hovering over 侧栏.",
      "🤖 **Better bot routing & group chats:** Open bot item chips directly in the group's Items panel, enforce room boundaries for group requests, accept lowercase RRULE schedule keywords, and keep CJK ask reasons cleanly formatted."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.286",
    "href": "/docs/changelog#v1-4-286"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
