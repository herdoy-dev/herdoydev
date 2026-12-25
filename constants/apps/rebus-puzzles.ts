import type { AppEntry } from "@/types/apps";

const DIR = "/projects/rebus-puzzles";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Rebus Puzzles artwork: a gold letter R rising out of a white box, the name Rebus Puzzles and the line Read between the lines on a violet field, beside the game's home screen and a puzzle showing the word JACK inside a box in the dark theme",
};

const shots = [
  {
    src: `${DIR}/gameplay.jpg`,
    alt: "Three Rebus Puzzles screens: the home screen with an example puzzle, 9 of 120 puzzles solved, the daily puzzle and the daily gift; a puzzle showing READING between two small grey copies of the word LINE with the three hint keys and the answer field; and the Correct! card for Apple of my eye with a 15 coin reward",
    caption: "Home, a puzzle waiting for its answer, and the card shown after a correct one",
  },
  {
    src: `${DIR}/packs.jpg`,
    alt: "The Packs list with Warm-Up and Highs & Lows open and four packs still locked, the Warm-Up grid of 20 puzzles with nine solved, and a puzzle showing I'M over MOON where hints have revealed the first three letters of the answer as blanks",
    caption: "Six packs that unlock as you solve, a pack's grid, and a puzzle with letter hints bought",
  },
  {
    src: `${DIR}/daily.jpg`,
    alt: "The daily puzzle for Friday, December 25 showing the word PAY written backwards, the How to play screen with four example puzzles on cards, and the Settings screen with stats, haptics, sound, the privacy text and Reset progress",
    caption: "The daily puzzle, the How to play examples, and the settings",
  },
];

export const rebusPuzzles: AppEntry = {
  slug: "rebus-puzzles",
  name: "Rebus Puzzles",
  kind: "game",
  applicationCategory: "GameApplication",
  color: "yellow",
  pageTitle: "Rebus Puzzles: a Free Word-Picture Brain Teaser Game",
  tagline:
    "Say what you see. Each puzzle is a common phrase drawn with words, and you type the phrase. A free word game for Android, coming to Google Play.",
  description:
    "Rebus Puzzles is a free word game for Android: 120 word-picture brain teasers in six packs, plus a new daily puzzle. It works offline, with no account and nothing to buy.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "120 puzzles in six packs",
      text: "From Warm-Up to Twists & Turns, 20 puzzles each. New packs open as you solve, and every puzzle in an open pack can be played in any order.",
    },
    {
      title: "A new puzzle every day",
      text: "The daily puzzle comes from its own pool of 56, so it never spoils a pack. Solving it on consecutive days builds a streak that pays more coins.",
    },
    {
      title: "Forgiving answers",
      text: "Capitals, spaces, hyphens and the words a, an and the do not matter, and one typo is let through on longer phrases. A wrong guess costs nothing.",
    },
    {
      title: "Free with ads",
      text: "Hints cost coins, and coins come from playing. The game shows ads, with an optional video for 30 extra coins. There are no purchases and it plays offline.",
    },
  ],
  how: {
    heading: "How it plays",
    text: "A rebus is a phrase drawn with words: their position, size, colour and direction are the clue. HEAD written above HEELS is head over heels. Type the phrase you think it is. If you are stuck, spend coins to see how many words the answer has, to reveal its next letter, or to skip the puzzle and see the answer. Each first solve earns 10 coins, and 5 more if you used no hint.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What the Rebus Puzzles game stores, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the Rebus Puzzles mobile game. In short: the game keeps your progress on your own device and sends nothing to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Rebus Puzzles is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Rebus Puzzles has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location. The answers you type are checked on your device and are never sent anywhere, and the game does not send us your progress or any analytics.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The game saves its own data in the app's private storage on your phone or tablet so you can carry on where you left off:",
        ],
        points: [
          "Your progress: which puzzles you have solved or skipped, and the hints you have bought for each",
          "Your coin balance",
          "Your daily puzzle streak, your best streak, the date you last solved the daily puzzle and the hints bought for today's",
          "The date you last claimed the daily gift",
          "Your settings: haptics and sound",
          "A count of how many times the game has been opened, used only to keep full-screen ads out of your first session",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Rebus Puzzles is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the game shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the game's Settings under Ad privacy choices (shown where consent applies).",
          "Rebus Puzzles shows three kinds of ads. A banner can appear at the bottom of the pack list, a pack's puzzle grid, How to play and Settings; never on the home screen and never on the screen where you solve a puzzle. A full-screen ad can appear only when you tap Next puzzle after finishing one, never in your first session, and at most once every four solved puzzles and four minutes. Video ads are always optional: you choose to watch one, from the Free coins card on the home screen or when you cannot afford a hint, to earn 30 coins. The game works without them.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "The game never shows a permission prompt. Its Android build declares a small set of permissions that Android grants without asking:",
        ],
        points: [
          "Internet access and network state, used only by Google's ad service to load ads. The puzzles themselves need no connection",
          "Advertising ID, used by Google's ad service as described above",
          "Vibration, for the haptic feedback you can switch off in Settings",
          "Audio settings, for the game's three sound effects",
          "Keeping the device awake, used by the ad service while a video ad plays",
        ],
      },
      {
        heading: "Microphone",
        body: [
          "The sound library the game is built with also lists the record audio (microphone) permission in the app's Android manifest. Rebus Puzzles has no recording feature: it never asks you for microphone access, so Android never grants it, and the game cannot record or listen to anything.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Rebus Puzzles has no in-app purchases. Coins are earned by solving puzzles, from the daily puzzle and the daily gift, and by choosing to watch a video ad. The game never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the game's Settings",
          "Play offline: the whole game works without a connection, and no ads are loaded",
          "Turn haptics and sound off in the game's Settings",
          "Erase your progress with Reset progress in the game's Settings, or remove everything by clearing the app's storage or uninstalling the game",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your game data exists only on your device, deleting it is in your hands: use Reset progress in Settings to erase your solved puzzles, coins and streak, or clear the app's storage or uninstall the game to remove everything including settings. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Rebus Puzzles is a general-audience word game with family-friendly content, and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the game, contact us and we will help.",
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
      "The terms for playing Rebus Puzzles: your licence to play, how coins and hints work, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or play Rebus Puzzles. By playing, you agree to them. If you do not agree, please do not use the game.",
    sections: [
      {
        heading: "Using the game",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and play Rebus Puzzles on devices you own or control, for your own entertainment. The game is free to download and free to play.",
          "Rebus Puzzles is a general-audience game and is not directed at children under 13. If you are under the age of majority where you live, play with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "Coins and hints",
        body: [
          "Coins and hints are part of the game and have no value outside it. Coins are earned by solving puzzles, from the daily puzzle and the daily gift, and by choosing to watch a video ad. They cannot be bought, sold, exchanged for money or transferred between players or devices.",
          "Your coins and progress are stored on your device. If you reset your progress, clear the app's storage, uninstall the game or change device, they are lost and cannot be restored. We may adjust prices and rewards inside the game to keep it balanced.",
        ],
      },
      {
        heading: "Puzzles and answers",
        body: [
          "Each puzzle has one main answer and, for some, a few accepted alternative wordings. The game decides whether an answer is accepted. If you think a correct answer was refused, or that a puzzle is wrong or unclear, tell us at contact@herdoydev.com and we will look at it.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "The game shows ads supplied by Google AdMob, and offers optional video ads that pay coins. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. Our Privacy Policy explains what the ad service collects.",
        ],
      },
      {
        heading: "What you agree not to do",
        points: [
          "Copy, modify, reverse engineer or redistribute the game or its puzzles, except where the law allows it regardless of these terms",
          "Use cheats, automation or modified versions to change your balance or progress",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the game in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Rebus Puzzles, including its code, puzzle set, artwork, sounds, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to play; they do not transfer any ownership.",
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
          "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the game, including the loss of game progress or coins. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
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
      "Help for Rebus Puzzles: how to play, how answers are checked, hints and coins, the daily puzzle, lost progress, and how to contact us.",
    intro:
      "Answers to the questions players are most likely to ask, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. If it is about a puzzle, tell us the pack and the puzzle number. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How do I play?",
        body: [
          "Each puzzle is a common phrase drawn with words. Look at where the words sit, their size, colour and direction, and say what you see: HEAD above HEELS is head over heels, and a word written backwards may be something back. Type the phrase and tap the arrow. How to play, on the home screen and in Settings, has example puzzles you can turn over to see their answers.",
        ],
      },
      {
        heading: "My answer was right but was not accepted",
        body: [
          "The game ignores capitals, spaces, hyphens, punctuation and the words a, an and the, and it accepts one typing mistake on longer phrases. If it says So close, you are within a letter or two: check the wording and the spelling. Some puzzles accept more than one wording, but not every possible one. If you think a fair answer was refused, email us the pack, the puzzle number and what you typed.",
        ],
      },
      {
        heading: "How do the hints work?",
        points: [
          "Words (10 coins) shows the answer as blanks, grouped by word",
          "Letter (15 coins) reveals the next letter of the answer, from left to right. You can buy it again until one letter is left",
          "Skip (60 coins) shows the answer and its explanation and marks the puzzle as skipped. You can come back and solve it yourself later for 10 coins",
          "The daily puzzle has Words and Letter but cannot be skipped",
        ],
      },
      {
        heading: "How do I earn coins?",
        body: [
          "You start with 100. The first time you solve a puzzle you earn 10 coins, and 5 more if you used no hint. The daily puzzle pays 25 coins plus 5 for each extra day of your streak, up to 75. The daily gift on the home screen gives 20 coins once a day. When a video ad is available, a Free coins card on the home screen offers 30 coins for watching it. Wrong guesses never cost coins, and coins cannot be bought with money.",
        ],
      },
      {
        heading: "How do I unlock more packs?",
        body: [
          "Packs open by the total number of puzzles you have solved, in any pack: Highs & Lows at 8, Inside Job at 20, Picture This at 35, Say It Out Loud at 50 and Twists & Turns at 65. Skipped puzzles do not count. Every puzzle in an open pack can be played in any order, so you can leave a hard one for later.",
        ],
      },
      {
        heading: "How do the daily puzzle and the streak work?",
        body: [
          "There is one daily puzzle for each calendar day on your device, and it changes at midnight. Solving it on consecutive days builds your streak; miss a day and the streak starts again from 1. Only solving counts, not opening the puzzle.",
        ],
      },
      {
        heading: "The Free coins video is missing or will not load",
        points: [
          "The Free coins card appears on the home screen only while a video is ready, so it comes and goes",
          "Check that you are online; videos need a connection",
          "You must watch a video to the end to receive the coins",
          "You never need a video to keep playing: the daily gift and the daily puzzle pay coins every day",
        ],
      },
      {
        heading: "I lost my progress",
        body: [
          "Progress is saved on your device only; there is no account or cloud save. It is erased if you uninstall the game, clear its storage, use Reset progress in Settings, or move to a new device. We are unable to restore it, because we never receive a copy.",
        ],
      },
      {
        heading: "How do I delete my data, or turn off sound and vibration?",
        body: [
          "Open Settings from the cog on the home screen. Haptics and Sound each have a switch. Reset progress erases your solved puzzles, coins and streak and keeps your settings. To remove everything, clear the app's storage or uninstall the game. Everything the game stores lives on your device. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: "rebus-puzzles",
    title: "Rebus Puzzles",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free word-picture puzzle game for Android: 120 rebus puzzles in six packs and a daily puzzle, all drawn from data with text and emoji. Offline, free with ads, and nothing to buy.",
    description:
      "A rebus game built with Expo and React Native. Every puzzle is a small tree of text nodes that one recursive component draws, so the game ships no puzzle images, and its answer checker forgives spacing, articles and a typo without letting a wrong phrase through.",
    image: cover.src,
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "NativeWind",
      "Reanimated",
      "Google AdMob",
    ],
    liveUrl: "https://herdoydev.com/rebus-puzzles",
    featured: false,
    overview:
      "A rebus is a phrase drawn with words: HEAD written above HEELS is head over heels. Rebus Puzzles shows one at a time and asks the player to type the phrase. The interesting work is underneath that simple loop. The puzzles are not pictures. Each is a small tree of four node types (text, row, column and box) with options for size, colour, direction, rotation, mirroring and letter spacing, and one recursive component draws all 120 pack puzzles, the 56 daily puzzles and the examples. That keeps the content checkable: a test validates every puzzle, confirms no two share an answer, estimates that each stays readable on a small phone and makes sure the screen-reader description never gives the answer away. Typed answers are matched generously but not loosely, and the coin economy that pays for hints is written so a player with no coins and no ads can always earn again. The game is free with ads from Google AdMob, has no account and no purchases, and everything except the ads works offline. It has been type-checked, tested and run as a web preview, and is coming to Google Play once it has been through testing on devices.",
    features: [
      "120 puzzles in six packs of 20 that unlock by total puzzles solved, with every puzzle in an open pack playable in any order",
      "A daily puzzle chosen from the date alone, from a separate pool of 56, with a streak that raises the reward from 25 to as much as 75 coins",
      "Puzzles described as data: text, rows, columns and boxes with size, colour, direction, rotation and mirroring, drawn by one recursive component with no image files",
      "Answer matching that ignores case, spacing, punctuation and articles, accepts one typo on longer phrases and says So close on a near miss",
      "Three hints paid with earned coins: the word count, the next letter, or a skip that can be solved properly later",
      "A soft 3D interface in light and dark themes, with keycap buttons, a card that tilts in and a confetti and coin animation on each solve",
      "An identity that is itself a rebus: a gold R rising out of the game's own box, for thinking outside the box, with lettering drawn for the brand",
      "Ads kept away from play: banners only on browsing screens, a capped full-screen ad only after Next puzzle, and an optional video for 30 coins",
    ],
    challenges: [
      "A typed answer has to be judged fairly. Players write touch-down, touchdown or Touch Down, drop the word the, and mistype on a phone keyboard. Every guess is normalised first (accents and apostrophes removed, & read as and, punctuation and the words a, an and the dropped, spaces removed), then compared by edit distance, where swapping two neighbouring letters counts as one mistake. One mistake is forgiven only when the answer is at least eight letters long, so a slip passes but bicycle is never accepted for tricycle, and a test holds that line. A guess within two edits gets So close and keeps the text; a wrong guess never costs anything.",
      "The puzzles are data, and data has to fit every screen. A rebus that wraps onto a second line is a different puzzle, so the card lays the tree out on a canvas far wider than the phone, measures its natural size, and then scales the whole thing down to fit, never up. Text set sideways is measured once and given a box with its width and height swapped. Characters are split by a small grapheme routine because the phone's JavaScript engine has no Intl.Segmenter and would otherwise cut an emoji in half. A content test estimates the size of every puzzle and fails if one would shrink below 60% on a small phone.",
      "Hints are sold for coins, and ads are one way to earn coins, which could leave an offline player stuck. The rules live in one pure reducer rather than in the screens: an action that is not allowed returns the same state, so coins cannot go negative and a hint cannot be charged twice. The economy is then shaped so there is no dead end: wrong guesses are free, every puzzle of an open pack is playable, each pack opens while about a third of the earlier puzzles are still unsolved, and the daily gift and daily puzzle pay every day. Tests cover each of those, including a player with no coins and no ads earning again.",
      "A puzzle made of positioned text is a picture to a screen reader, and reading out the text of its nodes could hand over the answer. Each puzzle card is exposed as a single image with a generated description of what is visible, such as HEAD above HEELS, separated by a line, and it names colours where the colour is the clue. A test runs that description for every puzzle in the game and checks that it never matches an accepted answer.",
    ],
    results: [
      { label: "Pack puzzles", value: "120" },
      { label: "Daily puzzles", value: "56" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand artwork beside the home screen and a puzzle in the dark theme",
      },
      ...shots,
    ],
  },
};
