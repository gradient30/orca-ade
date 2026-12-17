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
  },
  {
    "tag": "v1.4.310",
    "date": "2026-12-14",
    "dateLabel": "2026年12月14日",
    "title": "Multi-window is here 🪟! Plus Antigravity's new …",
    "highlights": [
      "Orca now runs in multiple windows, so you can spread your work across your screens. Also in this release:",
      "Plus one tidy list for AI provider accounts, instant video previews on your phone, and hundreds of fixes.",
      "> Windows ARM64 stays on version 1.4.308 in this release."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.310",
    "href": "/docs/changelog#v1-4-310"
  },
  {
    "tag": "v1.4.309",
    "date": "2026-12-13",
    "dateLabel": "2026年12月13日",
    "title": "Bigger, easier-to-read phone chat, plus code nav…",
    "highlights": [
      "Antigravity now recognizes agy 1.5 sign-ins and shows when chats bill a Gemini API key 而不是 your Google plan. Phone chat is decluttered and better organized, with larger text and a long-press menu for your own messages. Update Orca on your desktop and reopen 手机 app to get it; a few Home screen touches come with the next App Store / Google Play update. The editor now has Go to Definition, Find References and hover info with no setup, plus an optional Vim mode. Orca also starts faster and runs lighter.",
      "> **Discord connector beta:** we're looking for beta testers. Tag us in the #beta-features channel to join.",
      "> Don't see GPT-6.3 Astra in Orca's chat? Run `codex update` in your terminal."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.309",
    "href": "/docs/changelog#v1-4-309"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
