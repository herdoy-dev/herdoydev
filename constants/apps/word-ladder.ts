import type { AppEntry } from "@/types/apps";

const DIR = "/projects/word-ladder";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Word Ladder artwork: a wooden ladder with three white rungs and one letter tile stepping right on each rung, the name Word Ladder and the line Change one letter at a time on a teal field, beside a level part solved from LEAP towards LOVE and a finished daily ladder with three stars",
};

const shots = [
  {
    src: `${DIR}/gameplay.jpg`,
    alt: "Three Word Ladder screens: the home screen with the daily ladder card, a one-day streak and 9 of 203 levels solved; the daily ladder part solved, from CROAK through CROOK, BROOK and BROOM towards GLOOM, above the game's own keyboard; and the Perfect ladder result with three stars, 5 steps against a best possible 5, and a Share result button",
    caption: "Home, the daily ladder part solved, and a perfect result",
  },
  {
    src: `${DIR}/levels.jpg`,
    alt: "The Level packs list with progress bars and star counts for the 3-letter and 4-letter packs, the grid of 24 levels in the 4 letters Easy pack with five solved and level 6 marked Next, and level 1 of a Medium pack in play with LEAP, LEAD and LOAD on the ladder and LOVE as the target",
    caption: "Nine packs by word length and difficulty, a pack's level grid, and a level in play",
  },
  {
    src: `${DIR}/modes.jpg`,
    alt: "The Endless screen with word length set to 4 letters and difficulty set to Easy, the Statistics screen showing 11 puzzles played, 10 solved, 9 perfect ladders and 26 of 609 stars, and the How to play screen with four rules and the example COLD, CORD, CARD, WARD, WARM",
    caption: "Endless mode, statistics, and the rules with a worked example",
  },
];

export const wordLadder: AppEntry = {
  slug: "word-ladder",
  name: "Word Ladder",
  kind: "game",
  applicationCategory: "GameApplication",
  color: "lime",
  pageTitle: "Word Ladder: a Free Daily Word Puzzle Game",
  tagline:
    "Change one letter at a time to climb from one word to another. A free word puzzle game for Android, coming to Google Play.",
  description:
    "Word Ladder is a free word puzzle game for Android: a daily ladder with streaks, 203 levels in nine packs and an endless mode. It plays offline, with no account and nothing to buy.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "A daily ladder",
      text: "One new puzzle every day, the same for everyone on that date. Solving on consecutive days builds a streak, and the result can be shared without giving the words away.",
    },
    {
      title: "203 levels in nine packs",
      text: "Words of 3, 4 and 5 letters, each in Easy, Medium and Hard. Every level in a pack is open from the start, and each one keeps your best stars.",
    },
    {
      title: "Endless mode",
      text: "Pick a word length and a difficulty and the game builds a fresh ladder on your phone, as many times as you like. It needs no connection.",
    },
    {
      title: "Free with ads",
      text: "Three free hints a day, then a hint for watching an optional short ad. The game shows ads, has no purchases and no account, and plays offline.",
    },
  ],
  how: {
    heading: "How it plays",
    text: "You are given a start word and a target word of the same length. Type a word that changes exactly one letter of the word above it, and keep going until you reach the target: COLD, CORD, CARD, WARD, WARM. Every step must be a real word and no word can be used twice. The game knows the shortest possible ladder for every puzzle, so matching it earns three stars, one or two extra steps earn two, and any finished ladder earns one.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What the Word Ladder puzzle game stores on your device, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the Word Ladder mobile game. In short: the game keeps your progress on your own device and sends nothing to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Word Ladder is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Word Ladder has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location, and the game does not send us your progress, the words you type or any analytics.",
          "The puzzles, the word list and the daily ladder are all inside the app. The game makes no network requests of its own; the only part that uses the internet is the advertising described below.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The game saves its own data in the app's private storage on your phone or tablet so you can carry on where you left off:",
        ],
        points: [
          "Your statistics: puzzles played and solved, perfect ladders, your current and best daily streak, and the date you last solved the daily ladder",
          "Your best result for each level and for today's daily ladder: the steps, the stars, the hints used and the words of your ladder",
          "Unfinished ladders for pack levels and the daily ladder, so they can be resumed",
          "Your settings (haptics on or off), how many free hints you have used today, and a count of how many times the game has been opened, used to keep full-screen ads out of the first session",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Word Ladder is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the game shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the game's Settings under Ad privacy choices (shown where consent applies).",
          "Word Ladder shows three kinds of ads. A banner sits at the bottom of the home screen, the pack list, the level grid and the statistics screen. A full-screen ad can appear after you leave a result screen, at most once every three solved puzzles and three minutes, and never in the first session after installing. Neither appears on the screen where you play. The third kind is a rewarded ad: you get three free hints a day, and after that the game asks whether you want to watch a short ad for another hint. It is always your choice, and if no ad is available the hint is given anyway.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "Word Ladder does not ask for access to your location, camera, microphone, contacts, photos or files, and it sends no notifications. It uses only standard Android permissions that are granted when the app is installed:",
        ],
        points: [
          "Internet access and network state, used only by the advertising service",
          "The advertising ID permission, added by Google's ads library",
          "Vibration, for the haptic feedback you can turn off in Settings",
        ],
      },
      {
        heading: "Sharing a result",
        body: [
          "After solving the daily ladder you can tap Share result. This opens your device's own share sheet with a short text: the puzzle number, your steps against the best possible, your stars and the hints used. It contains none of the words. The text goes only to the app you choose, and nothing is sent to us.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Word Ladder has no in-app purchases and no paid version. The game never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the game's Settings",
          "Decline a rewarded ad whenever one is offered; free hints come back the next day",
          "Turn haptics off in the game's Settings",
          "Erase your progress with Reset progress in the game's Settings, or remove everything by clearing the app's storage or uninstalling the game",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your game data exists only on your device, deleting it is in your hands: use Reset progress in Settings to erase your statistics, streak, stars and unfinished ladders, or clear the app's storage or uninstall the game to remove everything including settings. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Word Ladder is a general-audience puzzle game and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the game, contact us and we will help.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "If the game changes in a way that affects your privacy, this page will be updated and the effective date above will change. The current version is always at this address.",
        ],
      },
      {
        heading: "Contact",
        body: ["HerdoyDev, contact@herdoydev.com."],
      },
    ],
  },

  terms: {
    description:
      "The terms for playing Word Ladder: your licence to use the game, how hints, stars and streaks work, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or play Word Ladder. By playing, you agree to them. If you do not agree, please do not use the game.",
    sections: [
      {
        heading: "Using the game",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and play Word Ladder on devices you own or control, for your own entertainment. The game is free to download and free to play.",
          "Word Ladder is a general-audience game and is not directed at children under 13. If you are under the age of majority where you live, play with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "Hints, stars and streaks",
        body: [
          "Hints, stars, streaks and statistics are part of the game and have no value outside it. You get three free hints each day, and further hints by choosing to watch a rewarded ad. None of these can be bought, sold, exchanged for money or transferred between players or devices.",
          "Your progress is stored on your device. If you reset your progress, clear the app's storage, uninstall the game or change device, it is lost and cannot be restored. The daily streak follows your device's calendar date. We may adjust puzzles, hint allowances and limits inside the game.",
        ],
      },
      {
        heading: "Words in the game",
        body: [
          "The game accepts words from a standard English word list, so it may accept words you do not know or would not use, and may not recognise some words you expect. Puzzle starts, targets and hints are drawn from a smaller list of everyday words. A word being accepted or refused in the game is not a statement about its meaning or correctness anywhere else.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "The game shows ads supplied by Google AdMob, and offers optional rewarded ads in return for hints. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. Our Privacy Policy explains what the ad service collects.",
        ],
      },
      {
        heading: "What you agree not to do",
        points: [
          "Copy, modify, reverse engineer or redistribute the game, except where the law allows it regardless of these terms",
          "Use cheats, automation or modified versions to change your progress or results",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the game in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Word Ladder, including its code, artwork, puzzles, name styling and logo, belongs to HerdoyDev and is protected by copyright and other laws. Third-party components remain under their own licences, which are listed in the game's Settings. These terms give you a licence to play; they do not transfer any ownership.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The game is provided as it is. We work to keep it running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the game at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the game, including the loss of game progress or streaks. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "We may update these terms as the game changes. The current version is always at this address, with its effective date at the top. Continuing to play after a change means you accept the updated terms.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about these terms: contact@herdoydev.com."],
      },
    ],
  },

  support: {
    description:
      "Help with Word Ladder: the rules, how hints, stars and the daily streak work, why a word was refused, and how to reach us.",
    intro: "Answers to the questions players ask most, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How do I play?",
        body: [
          "Each puzzle gives you a start word and a target word of the same length. Type a new word that changes exactly one letter of the word above it and press Enter. Keep going until you reach the target. Every step must be a real word, and you cannot use the same word twice in one ladder. Undo removes your last word and Restart clears the ladder.",
        ],
      },
      {
        heading: "Why was my word not accepted?",
        body: ["The game tells you the reason under the ladder. There are four:"],
        points: [
          "You have not typed all the letters yet",
          "The word is not in the game's word list",
          "The word differs from the one above by more or fewer than one letter",
          "You have already used that word in this ladder",
        ],
      },
      {
        heading: "How do stars work?",
        body: [
          "The game knows the shortest possible ladder for every puzzle and shows it as Best possible. Matching it earns three stars, one or two extra steps earn two stars, and any finished ladder earns one. Using a hint does not cost stars; the result just notes how many hints you used. You can replay a level to improve it, and the game keeps your best result.",
        ],
      },
      {
        heading: "How do hints work?",
        body: [
          "A hint plays the next word on a shortest route from wherever you are now, so it still helps after a detour. You have three free hints a day, counted across all modes, and they come back at midnight on your device. After that the Hint button shows Ad: the game asks first, and gives the hint once you have watched the ad to the end. If no ad can be loaded, for example when you are offline, the hint is given anyway.",
        ],
      },
      {
        heading: "How does the daily ladder and its streak work?",
        body: [
          "There is one daily ladder per calendar day, chosen by the date on your device, so everyone gets the same puzzle on the same date. A new one arrives at midnight. Solving the daily on consecutive days builds your streak; missing a day sets it back to zero. An unfinished daily ladder is kept until the day ends. Share result sends a short text with your steps and stars and none of the words.",
        ],
      },
      {
        heading: "Does it work offline?",
        body: [
          "Yes. The daily ladder, all 203 levels, endless mode and hints work with no connection, because the puzzles and the word list are inside the app. Only the ads need the internet.",
        ],
      },
      {
        heading: "I lost my progress",
        body: [
          "Progress is saved on your device only; there is no account or cloud save. It is erased if you uninstall the game, clear its storage, use Reset progress in Settings, or move to a new device. We are unable to restore it, because we never receive a copy.",
        ],
      },
      {
        heading: "How do I turn off vibration or delete my data?",
        body: [
          "Open Settings from the cog on the home screen. Switch Haptics off to stop the vibration. Reset progress erases your statistics, streak, stars and unfinished ladders. To remove everything, including settings, clear the app's storage or uninstall the game. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: "word-ladder",
    title: "Word Ladder",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free word puzzle game for Android: change one letter at a time to turn one word into another. A daily ladder, 203 levels and an endless mode, all offline. Free with ads, and nothing to buy.",
    description:
      "The classic word ladder puzzle built with Expo and React Native. Every puzzle is generated and graded by the project's own scripts, checked against the shortest possible solution, and playable with no connection and no account.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: "https://herdoydev.com/word-ladder",
    featured: false,
    overview:
      "Word Ladder is the puzzle many people know from school worksheets: turn a start word into a target word by changing one letter at a time, where every step is a real word, as in COLD, CORD, CARD, WARD, WARM. The rule is simple, so the work went into making every puzzle fair and the play screen pleasant to use. The game ships a daily ladder that is the same for everyone on a given date, 203 levels in nine packs of 3, 4 and 5 letter words, and an endless mode that builds new ladders on the phone. Each puzzle is scored against the shortest possible ladder, which the game works out with a breadth-first search over a graph of every word of that length. The play field is drawn as a ladder, with two wooden rails and a rung behind each word, and letter tiles that flip in as a word is accepted. Everything runs offline; the only network use is advertising. There are no accounts and no purchases: three hints a day are free, and further hints come from optional rewarded ads.",
    features: [
      "A daily ladder chosen from the date alone, with a streak and a share text that gives away none of the words",
      "203 levels in nine packs (3, 4 and 5 letters, each in Easy, Medium and Hard), sorted by length of the shortest solution, with stars and resume for unfinished levels",
      "An endless mode that generates a ladder of the chosen length and difficulty on the device",
      "Scoring against the shortest possible ladder: three stars for matching it, two for one or two extra steps, one for any solve",
      "Hints that play the next word on a shortest route from the player's current word, so they still work after a detour",
      "The game's own on-screen keyboard, with a stated reason whenever a word is refused",
      "Light and dark themes that follow the phone, haptic feedback, and support for the system's reduce-motion setting",
      "A brand mark that states the rule: a ladder with three rungs, where one letter tile sits one place further right on each rung and the top tile turns from amber to green",
    ],
    challenges: [
      "A puzzle is only fair if its best score can be reached with ordinary words. The game accepts any word in its full dictionary as a guess, but a puzzle is shipped only when the shortest ladder through the whole dictionary is exactly as long as the shortest ladder through a hand-written list of everyday words. So nobody can beat the best possible score with an obscure word, and nobody needs one to match it. A test recomputes this for all 203 levels and all 420 daily puzzles with a second, independent search.",
      "Shortest-path searches have to be quick enough to run while someone is playing, for hints and for generating endless puzzles. Words of one length are bucketed by the pattern left when one letter is blanked, which finds every one-letter neighbour without comparing all pairs, and the result is stored as an adjacency list in typed arrays. On the development Mac the 5-letter graph builds in about 4 ms and a full search takes well under a millisecond; the first build still runs behind a loading state so it never blocks a frame. It has not yet been timed on a phone.",
      "A daily puzzle that is the same for everyone normally needs a server. Here the puzzle is picked by counting days from a fixed start date in the device's own calendar, so it works offline and needs no account. The list of daily puzzles is append-only, because an entry's position decides its date, and the streak logic and the date arithmetic across months, years and leap days are covered by tests. Saved data is checked field by field when it is read back, so a damaged or outdated save falls back to defaults instead of crashing.",
      "Ads must never get between the player and the puzzle. No ad appears on a play screen. Full-screen ads are limited by rules in one module: only when leaving a result screen, at least three solved puzzles and three minutes apart, and never in the first session. For rewarded hints, the game asks before showing an ad, and if no ad is loaded (offline, no consent, nothing to show) the hint is granted anyway, so the game never depends on an ad arriving.",
    ],
    results: [
      { label: "Levels", value: "203" },
      { label: "Daily puzzles", value: "420" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand artwork with two screens from the game: a level in play and a solved daily ladder",
      },
      ...shots,
    ],
  },
};
