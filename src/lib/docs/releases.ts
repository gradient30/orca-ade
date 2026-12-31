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
    "tag": "v1.4.329",
    "date": "2026-12-31",
    "dateLabel": "2026年12月31日",
    "title": "Edit diffs 在聊天中, a new look 在移动端, Linux servers …",
    "highlights": [
      "See exactly what Agent wants to change before you say yes, pick up a phone app that looks and moves like iOS 27, and let supervised Linux x64 servers keep themselves up to date 一次 nothing is running on them.",
      "> 💡 **Tip: Give a bot a clean slate from your chat app.** Send `!new` in a direct message, outside any thread or topic, to start fresh; the bot keeps its memory. With Claude, Codex, and most other agents, `!compact` sums up a long chat so you can keep going. Claude also lets you steer the summary: `!compact keep the login part`.",
      "**Bots do more in Telegram and Feishu / Lark.** Telegram bots can send files on their own, such as from a morning automation, and name private topics after your 第一条消息. Feishu / Lark bots can pin messages and notify the whole group."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.329",
    "href": "/docs/changelog#v1-4-329"
  },
  {
    "tag": "v1.4.328",
    "date": "2026-12-30",
    "dateLabel": "2026年12月30日",
    "title": "Custom agents, Workspaces tab 在移动端",
    "highlights": [
      "Install custom ACP and CLI agents in **Settings → Agents**, and open **Workspaces** straight from its own tab 在移动端 **Home**.",
      "> 💡 **Tip: Orchestrate parallel agents & cross-model reviews.** Ask your agent to fan out subtasks to Orca workers in isolated child worktrees, using models like Claude, Codex, or Antigravity for independent reviews, and report results back automatically.",
      "**Custom ACP and CLI agents.** Install agents from the Official ACP Registry or add custom ACP and CLI agents in **Settings → Agents** for chat, terminals, bots, and history. Custom ACP agents show subagents."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.328",
    "href": "/docs/changelog#v1-4-328"
  },
  {
    "tag": "v1.4.327",
    "date": "2026-12-29",
    "dateLabel": "2026年12月29日",
    "title": "New thread launcher, experimental Threads V2",
    "highlights": [
      "Chat with any agent or bot in one click, no project needed, then keep track of it in Threads V2, where you can snooze agents or mark them as done.",
      "> 💡 **Tip — Let your bot keep watch:** Ask your bot in plain words, like “remind me tomorrow at 9 AM”, “check this every morning”, or “tell me when someone posts in this Slack channel” (with Slack connected). It sets up the Orca automation for you.",
      "> 💡 **Tip — Reopen a closed chat or tab:** Press **⌘⇧T** (**Cmd+Shift+T**) on Mac or **Ctrl+Shift+T** 在 Windows 上 与 Linux to bring back the most recently closed chat or tab in its workspace."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.327",
    "href": "/docs/changelog#v1-4-327"
  },
  {
    "tag": "v1.4.326",
    "date": "2026-12-28",
    "dateLabel": "2026年12月28日",
    "title": "Start a chat anywhere, a cleaner sidebar, and mo…",
    "highlights": [
      "详见下方完整中文日志。"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.326",
    "href": "/docs/changelog#v1-4-326"
  },
  {
    "tag": "v1.4.324",
    "date": "2026-12-27",
    "dateLabel": "2026年12月27日",
    "title": "GitHub tasks to bots, more obvious agent-control…",
    "highlights": [
      "Kick off a bot to work on a GitHub issue or pull request straight from the **Tasks** page. You can also spot browser tabs Agent is driving at a glance and save workspace videos to your Android gallery.",
      "> 💡 **Tip — Speed up terminal typing on 远程服务器:** Open **Settings → Terminal → Terminal interaction** and set **Predict typing in remote terminals** to **Auto**.",
      "> 💡 **Tip — Let Agent use Orca's browser:** In **Settings → Browser → Agent browser use**, install the **Browser Use skill**. Then ask Agent to open your local app in Orca's browser and test a flow."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.324",
    "href": "/docs/changelog#v1-4-324"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
