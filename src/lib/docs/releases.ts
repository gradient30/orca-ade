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
    "tag": "v1.4.315",
    "date": "2026-12-19",
    "dateLabel": "2026年12月19日",
    "title": "Meet Bot Folders 📁! Plus video notes you can se…",
    "highlights": [
      "Sort your bots and group chats into folders to keep a busy sidebar tidy. Also in this release:",
      "Plus: a smoother start 在 Windows 上, My Workspace for new profiles, compact folders in the Explorer and many fixes.",
      "📁 **Bot Folders:** Organize your bots and group chats into folders. How to use them:"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.315",
    "href": "/docs/changelog#v1-4-315"
  },
  {
    "tag": "v1.4.314",
    "date": "2026-12-18",
    "dateLabel": "2026年12月18日",
    "title": "Spin up workspaces up to 22x faster ⚡! Plus back…",
    "highlights": [
      "New workspaces in large projects are ready in a flash and take far less disk space. Also in this release:",
      "Plus: sign-in links you can open in any 浏览器配置, a Keep the screen on switch, Feishu/Lark notifications for final answers and many fixes.",
      "⚡ **Faster workspaces:** New workspaces in large projects are ready up to 22x faster and use about 95% less disk space on Mac and 在 Linux 上 Btrfs or XFS. Switching between workspaces feels quicker too."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.314",
    "href": "/docs/changelog#v1-4-314"
  },
  {
    "tag": "v1.4.313",
    "date": "2026-12-17",
    "dateLabel": "2026年12月17日",
    "title": "Files from your bots, right in Telegram, Feishu/…",
    "highlights": [
      "Your bots can now send workspace images and files straight into your Telegram, Feishu/Lark and iMessage chats. Also in this release:",
      "Plus: update any agent CLI from Orca, Telegram topics, Feishu/Lark groups, hardware SSH keys and many fixes.",
      "> Windows ARM64 stays on version 1.4.308 for this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.313",
    "href": "/docs/changelog#v1-4-313"
  },
  {
    "tag": "v1.4.312",
    "date": "2026-12-16",
    "dateLabel": "2026年12月16日",
    "title": "Meet the App rail and Activity Center 🧭! Plus /…",
    "highlights": [
      "If you haven't enabled the App rail and Activity Center, try them out in your own workspace before you decide to keep them. Also in this release:",
      "Plus Linear due dates, easier Antigravity sign-in, chats that keep going on your other saved accounts, a faster start, and many fixes.",
      "> Windows ARM64 stays on version 1.4.308 in this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.312",
    "href": "/docs/changelog#v1-4-312"
  },
  {
    "tag": "v1.4.311",
    "date": "2026-12-15",
    "dateLabel": "2026年12月15日",
    "title": "Drag tabs and workspaces into their own windows …",
    "highlights": [
      "You can now drag almost anything in Orca out into its own window. Also in this release:",
      "Plus bots that take your follow-ups 立即, faster chats and app startup, a bots introduction for new users, and hundreds of fixes.",
      "> Windows ARM64 stays on version 1.4.308 in this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.311",
    "href": "/docs/changelog#v1-4-311"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
