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
    "tag": "v1.4.330",
    "date": "2027-01-02",
    "dateLabel": "2027年1月2日",
    "title": "Welcome to 2027, and to our …",
    "highlights": [
      "Welcome to 2027, and to our first Orca release of the year. Thank you to everyone in our community for building with us. Your feedback, ideas, and contributions shape every release, and we can't wait to share what comes next. We wish you a wonderful year ahead!",
      "> 💡 **Tip:** Grab elements and annotate live pages in Orca's browser. Open your local app or any site in a browser tab and click **Annotate, grab or draw** to pick a page element, leave notes, or mark up a screenshot. Choose **Send** to pass it all straight to an existing or new agent.",
      "> <img src=\"https://github.com/stablyai/orca/releases/download/v1.4.330/browser-annotate-tip.png\" alt=\"Mockup of a note on a page button in Orca's browser, with the Annotate, Grab and Draw tools\" width=\"300\" />"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.330",
    "href": "/docs/changelog#v1-4-330"
  },
  {
    "tag": "v1.4.329",
    "date": "2026-12-31",
    "dateLabel": "2026年12月31日",
    "title": "Edit diffs 在聊天中, a new look 在移动端, Linux servers …",
    "highlights": [
      "Thank you to everyone in our community for supporting Orca in 2026. Every piece of feedback, every share, and every moment you spent with us kept us going. We wish you all a wonderful 2027!"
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
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
