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
  },
  {
    "tag": "v1.4.282",
    "date": "2026-11-29",
    "dateLabel": "2026年11月29日",
    "title": "Native Windows on Arm, a new Activity inbox & mo…",
    "highlights": [
      "Orca now runs natively 在 Windows 上 on Arm. On desktop, the new Activity inbox puts agent and bot updates in one place. On your phone, you can work with project files and manage more of a paired computer without heading back to your desk.",
      "🪟 **Native Windows on Arm.** This release includes a dedicated Arm64 installer and automatic updates for the Arm64 build.",
      "📱 **Do more from your phone.** Search and edit workspace files, upload or share them, and add, clone or create projects on a paired computer. You can also open **Edit computer** on your phone to update Orca and agent command-line tools on supported computers."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.282",
    "href": "/docs/changelog#v1-4-282"
  },
  {
    "tag": "v1.4.281",
    "date": "2026-11-28",
    "dateLabel": "2026年11月28日",
    "title": "Even better agy support, app rail polish & Phone…",
    "highlights": [
      "🚀 **Even better agy support.** Chats and terminals use the agy account you picked, even if an older version restores a previous sign-in.",
      "🧭 **UI polish across the app rail.** Artifacts, Automations, Skills, Tasks and Plugins share a consistent page style. Turn on the app rail in **Settings → Experimental → App Rail**.",
      "📱 **Phone app improvements.** Session tabs move into a sidebar, the browser gets a bottom bar, and pairing takes one tap. Terminal keys fit on one row. Search a workspace, comment on diff lines, or continue a Pi terminal 在聊天中."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.281",
    "href": "/docs/changelog#v1-4-281"
  },
  {
    "tag": "v1.4.280",
    "date": "2026-11-27",
    "dateLabel": "2026年11月27日",
    "title": "Rename bot threads, answer 在聊天中 & grab browser a…",
    "highlights": [
      "🧠 **Using Antigravity (agy)? Update to v1.4.280.** Use Antigravity only through the `agy` CLI or in Orca chat. To align with Antigravity’s guidance on supported integrations, this release removes support for using `agy` to check quota in the standalone usage meter, generate bot avatars, or write source control text such as 提交信息.",
      "🤖 **Make bot spaces your own.** Rename group rooms and threads right from their tabs. A pinned amber gauge makes it easier to see when a bot has paused at its usage limit.",
      "💬 **Better bot follow-ups in Slack.** Bots can follow up in the thread or DM where you asked them to start background work. Orca also does less work to send everyday replies."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.280",
    "href": "/docs/changelog#v1-4-280"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
