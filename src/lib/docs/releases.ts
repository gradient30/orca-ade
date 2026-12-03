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
  },
  {
    "tag": "v1.4.285",
    "date": "2026-12-01",
    "dateLabel": "2026年12月1日",
    "title": "Native file watcher, MCP support & bot workflow …",
    "highlights": [
      "This release builds on [v1.4.284](https://github.com/stablyai/orca/releases/tag/v1.4.284) with a native Rust file watcher turned 默认开启, MCP server support across Orca, faster chat switching, and improvements across bots, browser tabs, and mobile.",
      "⚡ **Native Rust file watcher 默认:** Orca now uses the native `orca-sidecar` file watcher across platforms for lower overhead and smoother watch recovery.",
      "🧠 **MCP servers & shared Codex persistence:** Add MCP servers directly in Orca, keep shared Codex servers across restarts, and view agent tools immediately while slow connections recover."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.285",
    "href": "/docs/changelog#v1-4-285"
  },
  {
    "tag": "v1.4.284",
    "date": "2026-11-30",
    "dateLabel": "2026年11月30日",
    "title": "Mobile project setup, unified status-bar pill & …",
    "highlights": [
      "This is our second release today. See [v1.4.283](https://github.com/stablyai/orca/releases/tag/v1.4.283) for earlier updates, including lower desktop memory and background work, improved mobile terminal input, a cleaner pull request review view, and steadier bot chats.",
      "📱 **创建项目s from your phone.** Add, clone, or create projects and folder workspaces from New workspace.",
      "🧾 **One status-bar pill for resumes and updates.** Agents 准备恢复 and pending updates share one compact pill."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.284",
    "href": "/docs/changelog#v1-4-284"
  },
  {
    "tag": "v1.4.283",
    "date": "2026-11-30",
    "dateLabel": "2026年11月30日",
    "title": "Orca, a clearer pull request view and steadier b…",
    "highlights": [
      "**Note about the recent release.** We removed Antigravity usage checking based on the Antigravity team’s guidance.",
      "⚡ **Reduce background work on desktop.** Orca loads more components when needed and uses less memory for terminal scrollback, caches and inactive worktrees.",
      "⌨️ **Improved terminal input 在移动端.** Update your paired computer to Orca v1.4.283 to receive the improvement on your phone through an over-the-air update."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.283",
    "href": "/docs/changelog#v1-4-283"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
