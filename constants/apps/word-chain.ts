import type { AppEntry } from "@/types/apps";

const DIR = "/projects/word-chain";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Word Chain artwork: two interlocked chain links, one white and one amber, beside the drawn Word Chain lettering and the tagline 'Last letter starts the next word' on an indigo field, with two phone screens showing a solo chain of eight words and a pass-and-play win",
};

const shots = [
  {
    src: `${DIR}/gameplay.jpg`,
    alt: "Three Word Chain screens: the home screen with the example chain garden, night, tiger and the mode list; a solo game eight words long with the timer ring on the letter E and 237 points; and a game against the medium computer where it has just played 'direct'",
    caption: "Home, a solo chain in progress, and a game against the computer",
  },
  {
    src: `${DIR}/modes.jpg`,
    alt: "Three Word Chain screens: the pass-and-play hand-over card telling Sam the next word starts with H; the Categories setup with Animals (260 words), Countries (195) and Food (277) and the time-per-word choices; and the daily challenge nine words in, starting from 'porch'",
    caption: "Pass and play hand-over, the category picker, and the daily challenge",
  },
  {
    src: `${DIR}/results.jpg`,
    alt: "Three Word Chain screens: a pass-and-play result with a gold trophy and 'Maya wins!' above the player list; the daily challenge page after the scored attempt, showing 272 points, a chain of 9 and a one-day streak with a Share result button; and the Statistics screen with totals and a best score per mode",
    caption: "A pass-and-play win, today's daily result with its streak, and the statistics screen",
  },
];

export const wordChain: AppEntry = {
  slug: "word-chain",
  name: "Word Chain",
  kind: "game",
  applicationCategory: "GameApplication",
  color: "yellow",
  pageTitle: "Word Chain: a Free Last Letter Word Game",
  tagline:
    "Every new word starts with the last letter of the one before, and every turn is timed. A free word game for Android, coming to Google Play.",
  description:
    "Word Chain is a free last letter word game for Android: solo, versus computer, pass and play, categories and a daily challenge. It plays offline, with no account.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "Five ways to play",
      text: "Solo against the clock, versus the computer at three levels, pass and play for 2 to 6 people on one phone, category rounds and a daily challenge.",
    },
    {
      title: "A daily challenge",
      text: "One start word a day, the same for everyone on that date, with one scored attempt. Playing on consecutive days builds a streak, and the result can be shared without the words.",
    },
    {
      title: "Every turn is timed",
      text: "Choose 10, 15, 20 or 30 seconds per word. Longer words and faster answers score more, and every fifth word of a chain pays a bonus.",
    },
    {
      title: "Free with ads",
      text: "The game shows ads, never on the screen where you play. One optional video ad can restart a chain that ran out of time. No purchases, no account, and it plays offline.",
    },
  ],
  how: {
    heading: "How it plays",
    text: "The game gives you a start word. Type a word that begins with its last letter, then another that begins with the last letter of yours: GARDEN, NIGHT, TIGER. Words need at least three letters, must be in the game's dictionary, and cannot be used twice in one game. A refused word does not stop the clock, so you can try again while time remains. A three-letter word is worth 10 points and each extra letter adds 5, up to twelve letters. Answering quickly adds up to half the word's points again, and every fifth word of the chain pays a bonus of 25. When the clock runs out, the game is over.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What the Word Chain word game stores on your device, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the Word Chain mobile game. In short: the game keeps your scores and settings on your own device and sends nothing to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Word Chain is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Word Chain has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location. The words you type are checked on your device against a word list inside the app and are never sent anywhere, and the game does not send us your scores or any analytics.",
          "The word list, the computer opponent, the category lists and the daily start words are all inside the app. The game makes no network requests of its own; the only part that uses the internet is the advertising described below.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The game saves its own data in the app's private storage on your phone so your records are there the next time you play:",
        ],
        points: [
          "Your statistics: games played, words played, the longest word you have played, your best score and longest chain in each mode, and your wins and losses against the computer at each level",
          "Your daily challenge record: the date you last played it, your current and best streak, and the score, chain length and longest word length for each of the last 60 days",
          "Your settings: the theme (system, light or dark), vibration on or off, and the computer level you last chose",
          "The player names you last typed for pass and play, so the setup screen can fill them in next time. They stay on the device like everything else",
          "A count of how many times the game has been opened, used only to keep full-screen ads out of the first time you open it",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Word Chain is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow. The game asks Google only for ads rated for general audiences.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the game shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the game's Settings with the Change ad privacy choices button (shown where consent applies).",
          "Word Chain shows three kinds of ads. A banner can appear at the bottom of the home screen, the setup screens for Solo, Versus computer and Categories, and the Statistics screen. A full-screen ad can appear only when you leave a result screen with Play again or Home, never after the daily challenge and never the first time you open the game, and only once you have finished two games and spent 90 seconds in that session, with at least four minutes between one and the next. No ad is ever shown on the screen where you play. The third kind is a video ad you choose to watch: when the clock runs out in Solo or Categories and an ad is ready, the game offers to restart your chain with a full clock in return for watching it, once per game. You can always say no and go to your result.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "Word Chain never shows a permission prompt. It does not ask for access to your location, camera, microphone, contacts or photos, it has no sound or recording feature, and it sends no notifications. It uses only standard Android permissions that are granted when the app is installed:",
        ],
        points: [
          "Internet access and network state, used only by Google's ad service to load ads. The game itself needs no connection",
          "The advertising ID permission, added by Google's ads library and used as described above",
          "Vibration, for the feedback you can switch off in Settings",
          "Keeping the device awake, used by the ad service while a video ad plays",
        ],
      },
      {
        heading: "Permissions the game does not use",
        body: [
          "The toolkit the game is built with can also list two older Android permissions in the app's details: access to shared storage on Android 12 and earlier, and drawing over other apps. Word Chain has no feature that uses either. It never asks you for them, so Android never grants them, and the game keeps its data only in its own private storage.",
        ],
      },
      {
        heading: "Sharing a result",
        body: [
          "After the daily challenge you can tap Share result. This opens your device's own share sheet with a short text: the game's name, the date, your chain length, your score, the length of your longest word and, if it is more than one day, your streak. It contains none of the words. The text goes only to the app you choose, and nothing is sent to us.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Word Chain has no in-app purchases and no paid version. The game never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later with Change ad privacy choices in the game's Settings",
          "Decline the video ad whenever it is offered; it is never needed to play",
          "Play offline: every mode works without a connection, and no ads are loaded",
          "Turn vibration off in the game's Settings",
          "Erase your scores and streak with Reset statistics in the game's Settings, or remove everything by clearing the app's storage or uninstalling the game",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your game data exists only on your device, deleting it is in your hands. Reset statistics in Settings erases your scores, bests, daily results and streak. It keeps your settings and the saved pass and play names; to remove those as well, clear the app's storage or uninstall the game. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Word Chain is a general-audience word game and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the game, contact us and we will help.",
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
      "The terms for playing Word Chain: your licence to use the game, how scores, streaks and the daily challenge work, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or play Word Chain. By playing, you agree to them. If you do not agree, please do not use the game.",
    sections: [
      {
        heading: "Using the game",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and play Word Chain on devices you own or control, for your own entertainment. The game is free to download and free to play.",
          "Word Chain is a general-audience game and is not directed at children under 13. If you are under the age of majority where you live, play with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "Scores, streaks and the daily challenge",
        body: [
          "Scores, chains, streaks and statistics are part of the game and have no value outside it. They cannot be bought, sold, exchanged for money or transferred between players or devices. There are no prizes.",
          "Your records are stored on your device. If you reset your statistics, clear the app's storage, uninstall the game or change device, they are lost and cannot be restored. The daily challenge and its streak follow your device's calendar date, and each day allows one scored attempt, which is used when the game starts. We may adjust word lists, scoring, timers and limits inside the game.",
        ],
      },
      {
        heading: "Words in the game",
        body: [
          "The game checks the words you type against a standard English word list of 3 to 12 letter words, so it may accept words you do not know or would not use, and may not recognise some words you expect. The computer opponent, the daily start words and the category lists use smaller lists written for this game. A word being accepted or refused in the game is not a statement about its meaning or correctness anywhere else.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "The game shows ads supplied by Google AdMob, and offers one optional video ad per game in Solo and Categories in return for carrying on a chain after the clock has run out. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. Our Privacy Policy explains what the ad service collects.",
        ],
      },
      {
        heading: "What you agree not to do",
        points: [
          "Copy, modify, reverse engineer or redistribute the game, except where the law allows it regardless of these terms",
          "Use cheats, automation or modified versions to change your scores or results",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the game in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Word Chain, including its code, artwork, name styling and logo, and the word lists written for it, belongs to HerdoyDev and is protected by copyright and other laws. Third-party components remain under their own terms. These terms give you a licence to play; they do not transfer any ownership.",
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
          "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the game, including the loss of scores or streaks. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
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
      "Help with Word Chain: the rules, scoring, the game modes, the daily challenge and streak, why a word was refused, and how to reach us.",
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
          "Every new word must start with the last letter of the word before it: GARDEN, NIGHT, TIGER. The letter you need is shown large inside the timer ring. Type a word and send it before the clock runs out. Each accepted word restarts the clock. Pick the time per word on the setup screen: 10, 15, 20 or 30 seconds. The pause button, the back button and leaving the app all pause the game and hide the chain.",
        ],
      },
      {
        heading: "Why was my word refused?",
        body: [
          "The game tells you the reason under the chain. A refused word does not end your turn or stop the clock, so you can try another. The reasons are:",
        ],
        points: [
          "It has fewer than three letters, or contains something other than letters",
          "It does not start with the required letter",
          "It has already been played in this game, by anyone. The start word counts",
          "It is not in the game's dictionary of 3 to 12 letter words",
          "In a category round, it is a real word but not in the chosen category",
        ],
      },
      {
        heading: "How does scoring work?",
        body: [
          "A three-letter word is worth 10 points and each extra letter adds 5, up to twelve letters. A fast answer adds a speed bonus of up to half the word's points, depending on how much of the clock is left. Every fifth word of the chain pays a bonus of 25; the five links beside the timer show how close the next one is. Pass and play has no score. Against the computer, only your own words score.",
        ],
      },
      {
        heading: "How do the modes differ?",
        points: [
          "Solo: you and the clock, 15 seconds a word by default. The game ends when time runs out",
          "Versus computer: you take turns on one chain. If you run out of time the computer wins; if it gets stuck or cannot think of a word, you win. Easy knows everyday words, thinks slowly and leaves you easy letters. Hard knows its whole list, answers fast and aims for awkward letters. Quitting counts as a loss",
          "Pass and play: 2 to 6 players on one phone. Your clock starts only when you tap I'm ready. Run out of time and you are out; the last player left wins",
          "Categories: only animals, only countries or only food. Names of two words count as one, so New Zealand ends in D. Countries go by their common English names",
          "Daily challenge: see the next question",
        ],
      },
      {
        heading: "How do the daily challenge and its streak work?",
        body: [
          "Each calendar day has one start word, chosen from the date on your device, so everyone gets the same word on the same date. A new one arrives at midnight. It plays by solo rules with 15 seconds a word. You get one scored attempt, and it is used as soon as the game starts, so leaving or closing the game counts with whatever you had played. After that you can practise the same word again, unscored. Playing on consecutive days builds your streak; missing a day sets it back to zero. Share result sends a short text with your numbers and none of the words.",
        ],
      },
      {
        heading: "What is the offer to watch an ad when I run out of time?",
        body: [
          "In Solo and Categories, when the clock runs out and a video ad is ready, the game offers to keep your chain alive: watch the ad to the end and you carry on from the same letter with the same score and a full clock. It is offered once per game, never in the daily challenge or against other players, and you can choose No thanks to see your results. If no ad is ready, for example when you are offline, the offer does not appear and the game simply ends.",
        ],
      },
      {
        heading: "What happens if there is no word left for a letter?",
        body: [
          "Nobody is penalised. The game says there are no words left for that letter, picks a new letter and play goes on. This mostly happens in category rounds, where the lists are short.",
        ],
      },
      {
        heading: "Does it work offline?",
        body: [
          "Yes. Every mode, including the computer opponent and the daily challenge, works with no connection, because the word lists are inside the app. Only the ads need the internet.",
        ],
      },
      {
        heading: "I lost my statistics, or want to clear them",
        body: [
          "Scores and streaks are saved on your device only; there is no account or cloud save. They are erased if you uninstall the game, clear its storage, use Reset statistics in Settings, or move to a new device, and we are unable to restore them because we never receive a copy. Reset statistics clears your scores, bests and daily streak but keeps your settings. Vibration and the light or dark theme are also changed in Settings. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: "word-chain",
    title: "Word Chain",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free last letter word game for Android: each new word starts with the last letter of the one before, against a clock. Five modes, including pass and play and a daily challenge, all offline. Free with ads, and nothing to buy.",
    description:
      "The traditional word chain game built with Expo and React Native. The rules, the timer and the computer opponent are a pure, tested state machine, the dictionary is searched without any work at startup, and everything plays with no connection and no account.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: "https://herdoydev.com/word-chain",
    featured: false,
    overview:
      "Word Chain is the game many people know as Last Letter or Shiritori: each new word must start with the last letter of the word before it, no word may be used twice, and every turn is timed. The rule fits in one sentence, so the work went into the ways to play it and into keeping the clock honest. There are five modes: solo against the clock, versus a computer opponent at three levels, pass and play for 2 to 6 people on one phone, category rounds limited to animals, countries or food, and a daily challenge with the same start word for everyone on a given date. Typed words are checked against a standard English word list of 152,309 words, while the computer plays only from a smaller list written for the game. Letter tiles have thickness and flip in as a word is accepted, and amber always marks the linking letter. Everything runs offline; the only network use is advertising. There are no accounts and no purchases, ads never appear on the game screen, and the one rewarded ad is an optional way to carry on a chain after the clock runs out.",
    features: [
      "Five modes: solo, versus computer, pass and play, categories and a daily challenge, with 10, 15, 20 or 30 seconds per word",
      "A computer opponent at three levels that differ in vocabulary, thinking time and strategy: easy leaves the player letters with many replies, hard aims for letters with few",
      "Pass and play for 2 to 6 named players, with a hand-over screen so each clock starts only when that player is ready",
      "Category rounds for animals (260 entries), countries (195) and food (277), where an off-topic word gets its own message",
      "A daily challenge chosen from the date alone, with one scored attempt, a streak and a share text that gives away none of the words",
      "Scoring by word length and speed, with a bonus on every fifth word and a five-link meter that counts towards it",
      "A stated reason whenever a word is refused, without stopping the clock, and a word you could have played shown after a timeout",
      "Statistics for each mode, light and dark themes, haptic feedback, and support for the system's reduce-motion setting",
      "A brand mark that states the rule: two interlocked chain links shaped like the game's letter tiles, a white one for the word just played and an amber one for the next word hooked through it",
    ],
    challenges: [
      "A timed word game is only fair if the clock is exact. Nothing in the game counts down: each turn stores a deadline taken from a monotonic clock, and the ring, the seconds label and the timeout are all worked out from the time left to that deadline on each animation frame. Pausing stores the time remaining and resuming sets a new deadline, leaving the app pauses the game, a word sent after the deadline counts as a timeout, and a stale timeout that arrives early is ignored. All of this is a pure reducer with the time passed in, so the tests drive it without waiting for a real clock.",
      "The dictionary has 152,309 words and has to answer two questions quickly: is this a word, and which unused words start with this letter. Building a set of that size when the app opens would delay the first screen, so the list ships as one string per word length, with the words sorted and joined with no separators, and a lookup is a binary search inside that string. The words for a letter are only pulled out the first time that letter is needed. Nothing is built at startup. Tests check that every block is sorted and free of duplicates, since the search depends on it. The first lookup for a letter has not yet been timed on a phone.",
      "A daily challenge that is the same for everyone normally needs a server. Here the start word is picked by hashing the device's calendar date into a list of 463 hand-picked words, so it works offline with no account. If the chain reaches a letter with no words left, the replacement letter is drawn from a generator seeded by the date and the chain length, so every player gets the same one. A test pins the list's length and hash, because any edit would change which word falls on which date. The scored attempt is used up when the game starts, not when it ends, so closing the app is not a way to retry.",
      "The computer must be beatable and must never show a word that does not belong in a family game. It never plays from the full dictionary: it has its own list of 3,831 words in three tiers of familiarity, written for the game and filtered by a blocklist. Easy draws from the first quarter of each letter's words, pauses longer and sometimes goes blank; hard uses the whole list and ranks its options by how few replies they leave. Tests confirm that it can answer every letter at every level and that the easy level stays out of the least familiar tier for every letter except X. When no word is left for a letter, in any mode, the game rolls a new letter and nobody is penalised.",
    ],
    results: [
      { label: "Game modes", value: "5" },
      { label: "Dictionary words", value: "152,309" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand lock-up from the store graphic, with a solo game and a pass-and-play result",
      },
      ...shots,
    ],
  },
};
