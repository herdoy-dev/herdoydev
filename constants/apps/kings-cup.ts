import type { AppEntry } from "@/types/apps";

const DIR = "/projects/kings-cup";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Kings Cup artwork: a gold crown shaped like a cup on a crimson playing card, the name Kings Cup and the line The party card game. No deck needed. on a dark table, beside two screens of the game: the ring of face-down cards and a drawn King with the round counter at three of four",
};

const shots = [
  {
    src: `${DIR}/table.jpg`,
    alt: "Three Kings Cup screens: the Before you play screen asking players to confirm they are 18 or over with the Play responsibly notice, the New game screen with four players and the Sips and Points modes side by side, and the table with a ring of 52 face-down cards waiting for Maya to draw",
    caption: "The age check and responsible-play notice, setting up the table, and the ring of cards",
  },
  {
    src: `${DIR}/cards.jpg`,
    alt: "Three Kings Cup screens during a round: the Jack of diamonds with the Make a Rule card and the rule No first names tracked for the round, the Active rules sheet listing Mate, Question Master and Thumb Master with who holds each, and the King of diamonds with King 3 of 4 and the cup three quarters full",
    caption: "A drawn card with its rule, the list of rules and roles in play, and the third King",
  },
  {
    src: `${DIR}/points.jpg`,
    alt: "Three Kings Cup screens: the Three Words card in Points mode with the Who took a point buttons for five players, the round summary with 44 cards drawn and Lukas winning on the fewest points, and the editor for a custom rule set called House rules with its sip tokens",
    caption: "Points mode on a card, the round summary with the tally, and writing your own rule set",
  },
];

export const kingsCup: AppEntry = {
  slug: "kings-cup",
  name: "Kings Cup",
  kind: "game",
  applicationCategory: "GameApplication",
  color: "orange",
  pageTitle: "Kings Cup: a Free Party Card Game for Adults",
  tagline:
    "The party card game, with no deck needed. One phone, a ring of cards, four Kings. For adults aged 18 or over; play responsibly. Free for Android, coming to Google Play.",
  description:
    "Kings Cup is a free party card game for adults on Android: pass one phone, draw from a ring of 52 cards and follow the rule. Three rule sets, your own rules, and a Points mode.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "One phone, 52 cards",
      text: "The app is the deck. Add 2 to 12 players, pass the phone, and tap the ring to draw. Each card shows its rule in large type and names who is next. The fourth King ends the round.",
    },
    {
      title: "Three rule sets, or your own",
      text: "Classic, Quick Fire and Table Talk are built in. Duplicate any of them and rewrite the title and text of every card, then save it as your own named set.",
    },
    {
      title: "Sips or Points",
      text: "Choose a mode when you set up. Points mode needs no drinks at all: every rule gives points instead, the app keeps the tally, and the fewest points wins.",
    },
    {
      title: "Free, offline, adults only",
      text: "For people aged 18 or over and of legal drinking age where they live. No account and nothing to buy. The game works offline and shows ads, but never on the game table.",
    },
  ],
  how: {
    heading: "How it plays",
    text: "Kings Cup is the traditional card game also known as Ring of Fire, played on one phone instead of with a deck. Players take turns drawing from a shuffled ring of 52 cards, and every rank has a rule: a quick game, a question, a role to hold or a rule to invent. The app keeps track of whose turn it is, which rules and roles are in play, and how many Kings have come up. The fourth King ends the round. The built-in rules never ask for more than a sip, nobody has to drink, and Points mode plays the whole game with no drinks.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What the Kings Cup card game stores on your device, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the Kings Cup mobile game. In short: the game keeps player names, rule sets and the game in progress on your own device and sends nothing to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Kings Cup is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "An app for adults",
        body: [
          "Kings Cup is a party card game that can involve alcohol. It is only for people aged 18 or over who are of legal drinking age where they live. The first screen asks you to confirm this, and the game stays locked if you do not.",
          "We do not ask for your date of birth or any proof of age. The app only remembers, on your device, that you confirmed and when.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Kings Cup has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location, and the game does not send us the names you type, your rule sets or any analytics. The game itself works with no internet connection.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The game saves its own data in the app's private storage on your phone so you can carry on where you left off:",
        ],
        points: [
          "That you confirmed your age, and the date and time you did so",
          "Your settings: the theme (system, light or dark) and whether haptics are on",
          "The player names, play mode and rule set you used last, so the next game is quicker to set up",
          "The custom rule sets you have written",
          "The game in progress: the players, the order of the deck, the cards drawn, the points tally and the rules and roles in play",
          "A count of how many times the app has been opened, used only to keep full-screen ads away from your first visit",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "Kings Cup does not ask you to grant any permission while you use it. It does not use your camera, microphone, contacts, files or location. The Android permissions listed for the app are the ordinary ones that are granted when it is installed:",
        ],
        points: [
          "Internet access and network state, used only by Google's ad software to load ads",
          "Advertising ID, used by Google's ad software as described below",
          "Vibration, for the short tick when a card is drawn (you can switch it off in Settings)",
          "Prevent the phone from sleeping, which Google's ad software declares for itself. The game also keeps the screen on while the game table is open, so the phone does not lock between turns",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Kings Cup is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
          "No ad software is started until you have confirmed your age. Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the game then shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the game's Settings under Ad privacy choices (shown where consent applies).",
          "Kings Cup shows two kinds of ads: a banner at the bottom of the New game, Rule sets and Settings screens, and a full-screen ad between some rounds, when you leave the round summary. Full-screen ads are never shown the first time you open the app, are at least four minutes apart, and are limited to six in one session. There are no ads on the age check, the home screen, the game table or the rule editor. Because the app is for adults, ad requests are not marked as child-directed and may include ads rated for mature audiences.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Kings Cup has no in-app purchases and no paid version. The game never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the game's Settings",
          "Turn haptics off and choose the theme in the game's Settings",
          "Delete a custom rule set from the Rule sets screen, or remove everything with Erase all data in the game's Settings",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your game data exists only on your device, deleting it is in your hands. Open Settings and choose Erase all data to remove your custom rule sets, saved game, player names and settings; you will be asked to confirm your age again afterwards. Clearing the app's storage or uninstalling the game does the same. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Kings Cup is not for children or for anyone under 18. It is not directed at them, and we do not knowingly collect personal information from them. If you believe a child has provided personal information through the game, contact us and we will help.",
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
      "The terms for playing Kings Cup: the age requirement, playing responsibly, your own rule sets, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or play Kings Cup. By playing, you agree to them. If you do not agree, or you do not meet the age requirement below, please do not use the game.",
    sections: [
      {
        heading: "Who may play",
        body: [
          "Kings Cup is a party card game for adults that can involve alcohol. You may use it only if you are 18 or over and of legal drinking age in the place where you are playing. Where the legal drinking age is higher than 18, the higher age applies.",
          "The game asks you to confirm this the first time you open it. By confirming, you state that it is true. Do not hand the game to, or play it with, anyone who does not meet the age requirement.",
        ],
      },
      {
        heading: "Play responsibly",
        body: [
          "The game is meant as light entertainment among friends. Drinking is never required to play it, and how you play is your own decision and your own responsibility.",
        ],
        points: [
          "Know your limits: go at your own pace, keep water nearby and stop whenever you like",
          "Never drink and drive. If you have had a drink, do not drive, and plan your way home before you play",
          "Nobody has to drink. Anyone can skip a sip or sit a turn out, and no player should be pressured",
          "Points mode needs no drinks: choose Points when you set up a game and every rule is played for points instead",
          "Do not play with alcohol if you are pregnant, taking medication that does not mix with it, or have been advised not to drink",
        ],
      },
      {
        heading: "Using the game",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and play Kings Cup on devices you own or control, for your own entertainment. The game is free to download and free to play, and has nothing to buy.",
          "Kings Cup is a traditional card game. The card artwork, rule wording and design in this app are original.",
        ],
      },
      {
        heading: "Your own rule sets",
        body: [
          "You can write your own rule sets and add your own rules during a round. That text is yours and stays on your device; we never see it and do not check it. You are responsible for the rules you write and for how your group plays them. Please keep them safe, legal and within everyone's limits.",
          "Rule sets, player names and the game in progress are stored on your device only. If you erase your data, clear the app's storage, uninstall the game or change device, they are lost and cannot be restored.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "The game shows ads supplied by Google AdMob. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. Our Privacy Policy explains what the ad service collects.",
        ],
      },
      {
        heading: "What you agree not to do",
        points: [
          "Let anyone under the age requirement use the game",
          "Use the game to pressure anyone to drink, or in any way that puts a player at risk",
          "Copy, modify, reverse engineer or redistribute the game, except where the law allows it regardless of these terms",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the game in any way that breaks the law where you are",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Kings Cup, including its code, artwork, rule wording, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to play; they do not transfer any ownership.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The game is provided as it is. We work to keep it running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the game at any time.",
          "Nothing in the game is health, medical or legal advice.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "You play at your own risk. To the extent the law allows, HerdoyDev is not liable for any loss, injury or damage arising from how you or your group choose to play, including anything connected with alcohol, or for any indirect or consequential loss arising from your use of the game, including the loss of saved games or rule sets. Nothing in these terms limits any liability or any rights you have under consumer law that cannot be limited.",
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
      "Help with Kings Cup: how a round works, Points mode, writing your own rule sets, saved games and how to reach us.",
    intro: "Answers to the questions players ask most, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How does a round work?",
        body: [
          "Tap New game, add 2 to 12 players in the order you are sitting, choose Sips or Points and a rule set, then start. Whoever's name is on screen taps the table (or the Draw a card button) to draw. The card flips over with its rule; when the group has played it, tap Next and pass the phone to the player named. The counter at the top shows how many Kings have been drawn. The fourth King ends the round and opens the summary, where Play again deals a fresh deck to the same players.",
        ],
      },
      {
        heading: "Do we have to drink to play?",
        body: [
          "No. Choose Points when you set up a game and every rule is played for points instead of sips. After each card, tap the name of anyone who took a point; the Players button at the top lets you correct the tally. At the end of the round the player with the fewest points wins. In Sips mode the built-in rules never ask for more than a sip, and anyone can skip one or sit a turn out.",
        ],
      },
      {
        heading: "Why does the app ask my age?",
        body: [
          "Kings Cup is only for people aged 18 or over and of legal drinking age where they live. The first screen asks you to confirm that, once. It does not ask for your date of birth; it only remembers that you confirmed. If you tap I am not, the game stays locked until the app is closed and opened again.",
        ],
      },
      {
        heading: "How do I change the rules?",
        body: [
          "Open Rule sets from the home screen. The three built-in sets (Classic, Quick Fire and Table Talk) cannot be changed, but you can duplicate any of them, or tap New rule set, and then edit the title and text of every card. Write {sip} or {sips} where a rule mentions sips and the game shows points instead in Points mode. Save the set and pick it when you set up a game.",
        ],
      },
      {
        heading: "What are active rules and roles?",
        body: [
          "Some cards create something that lasts: a Jack lets the drawer invent a rule for the rest of the round, and cards such as Question Master, Thumb Master or Mate give the drawer a role. Type the rule or keep the role's label and add it, and it appears in the list behind the scroll button at the top right, with who holds it. Remove an entry there when it no longer applies.",
        ],
      },
      {
        heading: "Someone has to leave in the middle of a round",
        body: [
          "Tap the Players button at the top of the table and remove them. The turn order carries on without them, and any rules or roles they held are removed. A player cannot be removed while their own card is on screen, and a round needs at least two players left.",
        ],
      },
      {
        heading: "Is my game saved if I close the app?",
        body: [
          "Yes. The game in progress is saved on your device after every move, so Resume game on the home screen returns you to the same card and player. It is saved on your device only; there is no account or cloud save, and we are unable to restore anything, because we never receive a copy.",
        ],
      },
      {
        heading: "Where do ads appear, and can I remove them?",
        body: [
          "There is a banner at the bottom of the New game, Rule sets and Settings screens, and sometimes a full-screen ad between rounds, after the round summary. There are no ads on the game table. The app is free and has nothing to buy, so there is no paid way to remove them. The game itself works with no internet connection.",
        ],
      },
      {
        heading: "How do I delete my data?",
        body: [
          "Open Settings and choose Erase all data. This removes your custom rule sets, saved game, player names and settings from the device, and you will be asked to confirm your age again. Clearing the app's storage or uninstalling the game does the same. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: "kings-cup",
    title: "Kings Cup",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free pass-the-phone party card game for adults on Android: a ring of 52 cards, three built-in rule sets, a custom rule editor and a Points mode that needs no drinks. Free with ads, and nothing to buy.",
    description:
      "The traditional Kings Cup card game built with Expo and React Native. The app replaces the deck, tracks turns, Kings and standing rules, and treats its adult subject with care: an age check before anything else, sips only, and a first-class mode with no drinks.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: "https://herdoydev.com/kings-cup",
    featured: false,
    overview:
      "Kings Cup is the card game also known as Ring of Fire: players draw in turn from a ring of cards, each rank has a rule, and the fourth King ends the round. The app is the deck. Between 2 and 12 players enter their names and pass one phone around; a tap draws from a tilted table of 52 face-down cards, the card flips over, and its rule appears in type large enough to read at arm's length, with the name of the next player on the button. The game logic is a small pure state machine, kept apart from the interface and covered by tests, so shuffling, turn order, the King counter and saved games behave the same every time. Because the game can involve alcohol, the app is for adults only and is written to match: an age check comes before every other screen, a responsible-play notice is always one tap away, the built-in rules never ask for more than a sip, and Points mode plays every rule with no drinks at all. It works offline, has no account and nothing to buy, and keeps ads off the game table.",
    features: [
      "A tilted table with a ring of 52 cards that can be dragged to spin, a shuffle-and-deal intro and a 3D card flip, all drawn in code",
      "Three built-in rule sets (Classic, Quick Fire and Table Talk), 13 cards each, with original wording",
      "A custom rule editor: duplicate any set, rewrite every card, and choose whether a card creates a standing rule or a role",
      "Sips and Points modes offered side by side; in Points mode the app keeps a per-player tally and the fewest points wins",
      "A King counter, a cup that fills a quarter with each King, and a round summary when the fourth is drawn",
      "An active-rules list of the rules players invent and the roles they hold, and a players sheet for leaving mid-round",
      "An age check on first launch and a responsible-play notice on that screen and in Settings",
      "The game in progress is saved after every move and restored on the same card and player",
      "An identity built on one idea, the crown is the cup: a gold crown whose band is the bowl of a cup, on the app's own crimson card back",
    ],
    challenges: [
      "One rule text has to read correctly with and without drinks. Rules are written with {sip} and {sips} tokens that render as sips or points depending on the mode, and a rule that mentions a glass or the cup can carry separate wording for Points mode. A test reads all 39 built-in rules in both modes and fails on a leftover token, on any drink wording in Points mode, or on a list of words the app's own copy must never use.",
      "The age check had to be structural, not a screen that can be skipped. The router only registers the game's routes once the age has been confirmed, so until then nothing but the age check exists to navigate to, and the ad software is not started before that point either. Stored settings are validated on load, and anything unreadable falls back to the defaults, which shows the age check again.",
      "A saved game must never restore into an impossible state. Before a stored game is used it is checked: 52 unique cards across the deck and the drawn pile, a King count that matches the cards drawn, and a phase that fits the rest. Rules that point at players who no longer exist are dropped. Tests push every phase of a real game through a save and load, and feed the parser missing and corrupt data.",
      "Players leave parties early, so a player can be removed mid-round without disturbing the turn order. The reducer keeps the turn with the same person wherever the leaver sat, passes it on if the leaver was about to draw, takes their rules and roles with them, and refuses to remove the player whose card is on screen or to go below two players. Each case has its own test, alongside one that plays 200 seeded shuffles to the end and checks that every game finishes on the fourth King.",
    ],
    results: [
      { label: "Rule sets", value: "3" },
      { label: "Players", value: "2 to 12" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The identity: a crown that is also a cup, on the game's own card back",
      },
      ...shots,
    ],
  },
};
