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
  },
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
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
