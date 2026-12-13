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
    "tag": "v1.4.308",
    "date": "2026-12-12",
    "dateLabel": "2026年12月12日",
    "title": "A cleaner phone chat, MCP Apps 在聊天中 and a better…",
    "highlights": [
      "This release brings everything from [v1.4.307](https://github.com/stablyai/orca/releases/tag/v1.4.307), which shipped earlier today, plus a Windows title bar fix. The phone app's chat now reads at one comfortable text size with a tidier layout, and it reaches your phone as an over-the-air update, so just reopen the app. MCP Apps open right inside Claude and Codex chats, Orca's browser can bring over a single site's login from another browser, and Orca feels more at home 在 Linux 上 with a system tray and an unread badge on the dock. Plus `/plan` with a prompt, today's spend for API-key logins and easier disk cleanup.",
      "📱 **A cleaner phone chat:** Chat text reads at one comfortable size with icons lined up in one column, routine background updates group into one summary, and questions and activity rows line up neatly. Each Needs you item sits on its own card with the question and a picture, answered questions and older activity fold away, and the item title stays at the top as you scroll. Home also lists agents on relayed 已配对服务器, and you can pair a phone from Orca in a browser on a headless server. These arrive as an over-the-air update to 手机 app, so there is nothing to install from the store: reopen the app to get them. (#63875, #64926, #63782, #63178, #63176, #63788, #64952, #63211, #63445)",
      "🐧 **A better Linux desktop:** Turn on Minimize to Tray on Close in Settings > Appearance to keep Orca running in the system tray. The dock shows your unread count on Ubuntu Dock and KDE Plasma. AppImage updates keep your desktop launchers working, Orca no longer registers itself as the default app for Markdown and other documents, copy works through the focused Wayland window, and `--disable-gpu` and `ORCA_DISABLE_GPU=1` are honored. (#64641, #64642, #64048, #64013, #64639, #64026)"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.308",
    "href": "/docs/changelog#v1-4-308"
  },
  {
    "tag": "v1.4.307",
    "date": "2026-12-12",
    "dateLabel": "2026年12月12日",
    "title": "A cleaner, easier-to-read phone chat, plus Orca …",
    "highlights": [
      "The phone app's chat now reads at one comfortable text size with a tidier layout, and it reaches your phone as an over-the-air update, so just reopen the app. On the desktop, Orca feels more at home 在 Linux 上, with a system tray, an unread badge on the dock and window buttons that follow your desktop's layout. MCP Apps now open right inside Claude and Codex chats, and Orca's browser can bring over a single site's login from another browser 当你 reach its sign-in page. Plus `/plan` with a prompt, today's spend for API-key logins, easier disk cleanup, and many fixes across terminals, chat, bots, Windows and WSL.",
      "📱 **A cleaner phone chat:** Chat text reads at one comfortable size with icons lined up in one column, routine background updates group into one summary, and questions and activity rows line up neatly. Each Needs you item sits on its own card with the question and a picture, answered questions and older activity fold away, and the item title stays at the top as you scroll. Home also lists agents on relayed 已配对服务器, and you can pair a phone from Orca in a browser on a headless server. These arrive as an over-the-air update to 手机 app, so there is nothing to install from the store: reopen the app to get them. (#63875, #64926, #63782, #63178, #63176, #63788, #64952, #63211, #63445)",
      "🐧 **A better Linux desktop:** Turn on Minimize to Tray on Close in Settings > Appearance to keep Orca running in the system tray. The dock shows your unread count on Ubuntu Dock and KDE Plasma, and the window buttons follow the side and layout your desktop uses. AppImage updates keep your desktop launchers working, Orca no longer registers itself as the default app for Markdown and other documents, copy works through the focused Wayland window, and `--disable-gpu` and `ORCA_DISABLE_GPU=1` are honored. (#64641, #64642, #64648, #64048, #64013, #64639, #64026)"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.307",
    "href": "/docs/changelog#v1-4-307"
  },
  {
    "tag": "v1.4.306",
    "date": "2026-12-11",
    "dateLabel": "2026年12月11日",
    "title": "New Codex models show up on their own 🔄",
    "highlights": [
      "A quick fix on top of [v1.4.305](https://github.com/stablyai/orca/releases/tag/v1.4.305). Orca used to take up to 6 hours to show a new model like 6.3-Astra. This version refreshes the model catalog more often, so newly released Codex and OpenCode models appear in the model picker within minutes.",
      "You don't need this release to use 6.3-Astra. On any version, open Codex in a terminal and pick the model in its model picker; that also refreshes the model list in the chat UI.",
      "🔄 **New Codex models appear in the model picker:** Orca used to take up to 6 hours to pick up a new model like 6.3-Astra. It now refreshes the Codex model list every 15 minutes 当你 open the picker, so a newly released model shows up without running codex in a terminal or pressing Refresh. (#64564)"
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.306",
    "href": "/docs/changelog#v1-4-306"
  },
  {
    "tag": "v1.4.305",
    "date": "2026-12-11",
    "dateLabel": "2026年12月11日",
    "title": "app, predictive typing for remote terminals, and…",
    "highlights": [
      "Orca is faster across chat lists, history and large workspaces, typing in a remote terminal on a slow link can now show up 立即, and 聊天回复 with video take notes on the exact frame you mean. The phone app also gains GitLab merge requests. Plus agents that can run in WSL 在…时 project stays on C:\\, Antigravity upgrades, and many fixes across WSL, bots and the Explorer.",
      "⌨️ **Predictive typing for remote terminals:** Turn on Remote predictive local echo in Settings > Terminal (Auto or Always) to see what you type 立即 on slow SSH and remote hosts. Set it for every remote host or just the slow ones, and pick how predicted text looks (Underline, Dim or None). It stays off until you turn it on.",
      "🎬 **Notes on video frames:** Open a video linked in a chat reply, pause on the moment you mean, drop a numbered pin or drag a box, and write what is wrong. Each noted moment goes to Agent as its own picture of that frame, named with its time."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.305",
    "href": "/docs/changelog#v1-4-305"
  },
  {
    "tag": "v1.4.304",
    "date": "2026-12-10",
    "dateLabel": "2026年12月10日",
    "title": "Automatic account switching for Codex and Antigr…",
    "highlights": [
      "🔀 **Big one from [v1.4.302](https://github.com/stablyai/orca/releases/tag/v1.4.302), earlier today: switch agents in the middle of a chat.** Move a conversation from Claude to Codex, Antigravity or any installed agent and keep going.",
      "New here: automatic account switching for Codex and Antigravity terminals, a model and effort for every bot, and a default host for 新 worktrees.",
      "🔄 **Automatic account switching now covers Codex and Antigravity terminals:** Claude terminals already switched accounts on a usage limit since v1.4.302. Now Codex and Antigravity terminals and terminal workers that hit their limit start the switch on their own too: idle ones move to the next account 立即, busy ones move 当ir turn ends, and each picks up where it left off."
    ],
    "url": "https://github.com/stablyai/orca/releases/tag/v1.4.304",
    "href": "/docs/changelog#v1-4-304"
  }
];

export const RELEASES_INDEX_URL = "https://github.com/stablyai/orca/releases";

export const LATEST_RELEASE = RELEASES[0]!;

export const CHANGELOG_HREF = "/docs/changelog";
