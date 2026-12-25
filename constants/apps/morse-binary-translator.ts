import type { AppEntry } from "@/types/apps";

const DIR = "/projects/morse-binary-translator";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Morse & Binary Translator artwork: an amber Morse dot and dash above a pale binary 1 and 0, the app's name and the line Text to Morse code and binary, both ways on a dark instrument-panel ground, beside two real screens: a Morse message partway through being sent, and Hello, world translated to binary",
};

const shots = [
  {
    src: `${DIR}/translators.jpg`,
    alt: "Three screens in the light theme: the Morse code translator turning SOS, meet at the north gate into dots and dashes, the Binary translator showing Hello, world as twelve 8-bit groups, and binary being decoded with a message that 2 is not valid here and the bad digit marked in red",
    caption: "Text to Morse, text to binary, and a mistyped digit reported under the input box",
  },
  {
    src: `${DIR}/morse-tools.jpg`,
    alt: "Three screens in the dark theme: the Send as Morse panel partway through a message, at character 4 of 22 on the character tape, the tap key screen where the keyed dots have decoded to HI above the amber Hold to key button, and the Morse chart of letters A to R",
    caption: "A message being sent, the one-button tap key, and the reference chart",
  },
  {
    src: `${DIR}/learn-history.jpg`,
    alt: "Three screens in the light theme: a Recognise practice question answered correctly with B on question 6 of 10, the Learn tab with a streak of 6, 90% accuracy and 8 of 26 characters tried, and the History list of saved Base64, hexadecimal, binary and Morse translations",
    caption: "A practice question, the progress it builds, and the history kept on the phone",
  },
];

export const morseBinaryTranslator: AppEntry = {
  slug: "morse-binary-translator",
  name: "Morse & Binary Translator",
  kind: "app",
  applicationCategory: "UtilitiesApplication",
  color: "orange",
  pageTitle: "Morse & Binary Translator: a Free Morse Code App",
  tagline:
    "Text to Morse code and binary, both ways, as you type. Hear, flash or vibrate your message, tap Morse in with one key, and learn the code. A free app for Android, coming to Google Play.",
  description:
    "Morse & Binary Translator is a free Android app that turns text into Morse code, binary, hex, decimal or Base64 and back, and plays Morse as sound, light or vibration.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "Five codes, both ways",
      text: "Morse code, binary, hexadecimal, decimal byte codes and Base64. Each one translates as you type, and a swap button turns it round to decode. Accents and emoji survive the trip through the four byte codes.",
    },
    {
      title: "Send it as Morse",
      text: "Play a message as beeps at 5 to 40 words per minute and 400 to 1000 Hz, flash it with the phone's torch, or feel it as vibration. All three follow one clock, so they stay in step.",
    },
    {
      title: "Key it in and learn it",
      text: "Tap Morse in with one big key and watch it decode. A chart lists all 55 characters and 9 procedural signals, and ten-question practice sessions bring back the characters you miss.",
    },
    {
      title: "Free with ads",
      text: "No account, nothing to buy, and every feature works offline. The app shows ads, but never on the tap key, practice or Learn screens. What you translate stays on your phone.",
    },
  ],
  how: {
    heading: "How it works",
    text: "Open the app and type. The translation appears underneath as you go, with the code for the last character shown on its own. Press the swap button to go the other way. If something cannot be translated, a line under the box says what and where, and the rest is still translated. On the Morse tab, Play sends the message. Anything you copy, share, play or star is kept in History on your phone, where you can open it again.",
  },
  shots,
  effective: "25 December 2026",
  privacy: {
    description:
      "What the Morse & Binary Translator app stores on your device, which permissions it uses and why, and what Google's ad service collects when ads are shown.",
    intro:
      "This policy covers the Morse & Binary Translator mobile app. In short: translation happens on your own device, the text you type is never sent to us or to anyone else, and the only data that leaves your device without you sending it is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Morse & Binary Translator is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. The app has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location, and the app does not send us your translations, your history or any analytics.",
          "Every translation is worked out on your device. The app makes no network request to translate, which is why it works without a connection.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The app saves its own data in its private storage on your phone so it is there the next time you open it:",
        ],
        points: [
          "Your history: translations you copied, shared, played or starred, or left on screen when you moved to another screen, each with its code, direction, input, result and time. Up to 200 are kept, plus every favourite",
          "Your practice progress: your current and best streak, your totals, and how often you got each character right",
          "Your settings: Morse speed and pitch, which outputs are on (sound, vibration, flash), key speed, theme and touch feedback",
          "A count of how many times the app has been opened and the time of the last full-screen ad, used only to space ads out",
          "A short sound file of the Morse message being played, written to the app's temporary cache",
        ],
      },
      {
        heading: "Camera permission: the torch only",
        body: [
          "On a phone, the torch is part of the camera, so Android only lets an app switch it on and off through the camera permission. The app asks for this permission the first time you turn Flash on, and at no other time.",
          "The app uses the camera only to blink the torch while a Morse message is being sent. It takes no photos and records no video, nothing from the camera is shown, saved or sent anywhere, and the camera is released as soon as the message stops.",
          "Flash is off by default and you can refuse the permission. If you do, the app flashes the screen instead and everything else works as before.",
        ],
      },
      {
        heading: "Other permissions",
        body: [
          "The app does not use your microphone, contacts or location, and cannot record audio: the recording permission is removed from the app when it is built. It makes sound through the phone's speaker only. The remaining Android permissions are ordinary ones granted when the app is installed, without a prompt:",
        ],
        points: [
          "Vibration, to send a message as timed vibration and for the light tap you feel on buttons (both can be switched off in Settings)",
          "Internet access and network state, used only by Google's ad software to load ads",
          "Advertising ID, used by Google's ad software as described below",
          "Audio settings, used by the sound player to play the Morse tone",
          "Prevent the phone from sleeping, which Google's ad software declares for itself",
        ],
      },
      {
        heading: "Storage on older Android versions",
        body: [
          "On Android 12 and older, the list of permissions also shows access to shared storage. It is declared by a file library the app includes. The app never asks you to grant it and does not read or write your photos or files. The sound file mentioned above is kept in the app's own private cache.",
        ],
      },
      {
        heading: "Clipboard and sharing",
        body: [
          "The app reads your clipboard only at the moment you press Paste, and writes to it only when you press Copy. A translation leaves the app only when you press Share: the app hands the text to Android's share sheet and you pick where it goes. What happens to it after that is covered by the app you send it to.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Morse & Binary Translator is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow. The text you translate is never part of what is sent.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the app shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the app's Settings under Ad privacy choices (shown where consent applies).",
          "The app shows two kinds of ads: a banner at the bottom of the two translator screens, the chart, History and Settings, and an occasional full-screen ad at a natural break, either after you copy a result or when you leave a finished practice session. There are no ads on the tap key, practice or Learn screens, no full-screen ad while a message is playing, and no reward videos. Without a connection the app simply shows no ads.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "The app has no in-app purchases and no paid version. It never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Refuse the camera permission, or withdraw it later in your device settings (Settings, Apps, Morse & Binary Translator, Permissions). The app then flashes the screen instead of the torch",
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the app's Settings",
          "Turn sound, vibration, flash and touch feedback off in the app's Settings",
          "Delete single translations in History, or use Clear history and Reset practice progress in the app's Settings",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your data exists only on your device, deleting it is in your hands. In History, the bin beside a translation deletes it. In Settings, Clear history removes everything except your favourites, Reset practice progress erases your streaks and accuracy, and Restore default settings puts the settings back. To remove everything at once, including favourites, clear the app's storage or uninstall the app. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Morse & Binary Translator is a general-audience app and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will help.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "If the app changes in a way that affects your privacy, this page will be updated and the effective date above will change. The current version is always at this address.",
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
      "The terms for using Morse & Binary Translator: your licence to use the app, what its translations are and are not for, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or use Morse & Binary Translator. By using the app, you agree to them. If you do not agree, please do not use the app.",
    sections: [
      {
        heading: "Using the app",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and use Morse & Binary Translator on devices you own or control. The app is free to download and free to use.",
          "The app is for a general audience and is not directed at children under 13. If you are under the age of majority where you live, use it with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "What the translations are",
        body: [
          "The app translates text to and from International Morse code, and to and from binary, hexadecimal, decimal byte codes and Base64. These are public ways of writing text. They are not encryption: anyone who knows the code can read the message. Do not rely on the app to keep anything secret.",
          "The app is a tool for learning, hobbies and puzzles. It has not been tested for safety-critical use.",
        ],
      },
      {
        heading: "Not for emergencies",
        body: [
          "The app can sound, flash and vibrate a message such as SOS, but it is not an emergency or distress device. How loud the tone is, how bright the torch is and how accurately it keeps time depend on your phone. In an emergency, call your local emergency number.",
        ],
      },
      {
        heading: "Take care with the flashing light",
        body: [
          "Sending Morse with Flash on makes the torch or the screen blink quickly. Leave Flash off if you or anyone nearby is sensitive to flashing lights, and do not point the torch at anyone's eyes or use it where it could distract a driver.",
        ],
      },
      {
        heading: "Your history",
        body: [
          "Your history, favourites, practice progress and settings are stored on your device. If you clear the app's storage, uninstall the app or change device, they are lost and cannot be restored, because we never receive a copy.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "The app shows ads supplied by Google AdMob. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. Our Privacy Policy explains what the ad service collects.",
        ],
      },
      {
        heading: "What you agree not to do",
        points: [
          "Copy, modify, reverse engineer or redistribute the app, except where the law allows it regardless of these terms",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the app's sound, light or vibration to harass or endanger anyone",
          "Use the app in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Morse & Binary Translator, including its code, artwork, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to use the app; they do not transfer any ownership. Morse code and the other codes themselves are public standards and belong to no one. The text you translate remains yours.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The app is provided as it is. We work to keep its translations correct and the app running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. Check anything important for yourself. We may update, change or withdraw the app at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the app, including loss caused by a wrong or misread translation or the loss of your history. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "We may update these terms as the app changes. The current version is always at this address, with its effective date at the top. Continuing to use the app after a change means you accept the updated terms.",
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
      "Help with Morse & Binary Translator: decoding, sound, the torch and camera permission, the tap key, history, and how to reach us.",
    intro: "Answers to the questions people ask most, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. If a translation looks wrong, send the text you typed. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How do I decode Morse or binary back into text?",
        body: [
          "Press the round swap button between From and To, then type or paste the code. For Morse, use a full stop for a dot and a hyphen for a dash, one space between letters and a slash between words. For binary, type the 0s and 1s in groups of eight. The Binary tab also has Hex, Decimal and Base64 at the top.",
        ],
      },
      {
        heading: "Why does the app say a character is not valid?",
        body: [
          "The line under the input box names the first thing the app could not translate, and Show selects it in your text. Morse has no code for emoji or for symbols such as #, so those are marked and the rest is still translated. When decoding, binary accepts only 0 and 1, decimal accepts values from 0 to 255, and a group of dots and dashes has to be a real Morse character.",
        ],
      },
      {
        heading: "Why does the app ask for the camera when I turn on Flash?",
        body: [
          "A phone's torch belongs to its camera, so Android requires the camera permission to switch it on and off. The app asks the first time you turn Flash on and uses the permission only to blink the light. It takes no photos or video. If you refuse, the screen flashes instead.",
        ],
      },
      {
        heading: "The torch does not flash",
        points: [
          "Check that Flash shows On in the Send as Morse panel, then press Play",
          "If you refused the camera permission, allow it in your device settings: Settings, Apps, Morse & Binary Translator, Permissions",
          "Some devices have no torch, or another app is holding the camera. The app then flashes the screen instead",
          "At high speeds some torches cannot keep up. Lower the speed with the minus button",
        ],
      },
      {
        heading: "I cannot hear the Morse",
        points: [
          "Check that Sound shows On in the Send as Morse panel",
          "Turn up your phone's media volume. The tone plays as media, not as a ringtone",
          "Try a different pitch: small speakers are quiet at some frequencies",
          "Playback stops when you leave the screen or the app goes to the background",
        ],
      },
      {
        heading: "How do I change the speed or the pitch?",
        body: [
          "Use the plus and minus buttons under the playback panel, or in Settings. Speed runs from 5 to 40 words per minute and pitch from 400 to 1000 Hz. Hold a button down to keep stepping.",
        ],
      },
      {
        heading: "How does the tap key work?",
        body: [
          "Open Tap key from the Morse tab or from Learn. A short press is a dot and a longer press is a dash. Pause to finish a letter, and pause longer to finish a word. If your letters run together or break apart, lower the key speed: the screen shows the exact timings for the speed you have chosen. Use in translator sends what you keyed to the Morse tab.",
        ],
      },
      {
        heading: "Where are my translations kept, and how do I delete them?",
        body: [
          "On your phone only, in the History tab. A translation is saved when you copy, share, play or star it. Tap one to open it again, and use the bin beside it to delete it. In Settings, Clear history removes everything except your favourites, and Reset practice progress erases your streaks. History does not move to a new phone, and it is erased if you uninstall the app or clear its storage. We cannot restore it, because we never receive a copy.",
        ],
      },
      {
        heading: "Does the app work offline?",
        body: [
          "Yes. Translation, playback, the tap key, the chart, practice and history all work with no connection. The only thing that needs the internet is the ads, and without a connection the app simply shows none.",
        ],
      },
    ],
  },
  project: {
    slug: "morse-binary-translator",
    title: "Morse & Binary Translator",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free Android app that translates text to Morse code, binary, hex, decimal and Base64 and back as you type, and sends Morse as sound, torch light or vibration. Free with ads, and nothing to buy.",
    description:
      "A two-way code translator built with Expo and React Native. Five codecs written as pure, tested TypeScript report every bad character instead of failing, and one timing schedule drives the tone, the torch and the vibration.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: "https://herdoydev.com/morse-binary-translator",
    featured: false,
    overview:
      "Most people who open a Morse or binary translator want one answer quickly, so the app opens on the translator and translates as you type, with no setup. It covers five codes in both directions: International Morse, and binary, hexadecimal, decimal byte codes and Base64, which all work on the UTF-8 bytes of the text. Around the translator are the things that make Morse more than a lookup: a message can be played as beeps at 5 to 40 words per minute, flashed with the phone's torch or sent as vibration, keyed in by hand on a single large button, looked up on a chart of 55 characters and 9 procedural signals, and practised in ten-question sessions that bring back the characters you miss. The translators are plain TypeScript with no React in them, covered by 61 unit tests, and they never throw on bad input: every character they cannot handle is reported with its position while the rest is still translated. History, favourites and practice progress stay on the phone, everything works offline, and there are no accounts and no purchases. The look is an instrument panel in amber and deep navy, in light and dark, and the icon packs both codes into one square: a Morse dot and dash over a binary 1 and 0, all drawn at one stroke weight. The app has been run in a browser preview and has not yet been tested on a phone.",
    features: [
      "Five codes in both directions: Morse, binary, hexadecimal, decimal and Base64, translated live with a swap button to decode",
      "Morse to the international standard (ITU-R M.1677-1): 55 characters and 9 procedural signals such as SOS, typed as <SOS>",
      "Playback as sound, torch light and vibration from one schedule, at 5 to 40 words per minute and 400 to 1000 Hz, with a lamp, a character tape and a waveform that follow the signal",
      "A one-button tap key that turns short and long presses into dots and dashes and pauses into letter and word gaps",
      "Inline error reporting: the first problem is named under the input, Show selects it in the text, and the best-effort result stays on screen",
      "Practice in two modes, Recognise and Send, over three levels, weighted towards unseen and often-missed characters",
      "History of the last 200 translations plus unlimited favourites, stored on the device",
      "Light and dark themes, and an identity of an amber Morse dot and dash over a pale binary 1 and 0, with its own drawn lettering",
      "Works fully offline; ads are simply absent without a connection",
    ],
    challenges: [
      "Morse timing cannot be held by switching a tone on and off from JavaScript: a dot at 40 words per minute lasts 30 milliseconds, and a late timer is audible. The whole message is instead rendered to a single 16 kHz sound file in memory, with each tone ramped in and out over 5 milliseconds so it does not click, and played in one go, which makes the tone accurate to the sample. The torch, the vibration pattern and the on-screen lamp are all driven from the same schedule of on and off times, and the display's timer is aligned to the position the audio player reports, so sound and light stay in step.",
      "A translator is mostly fed imperfect input: pasted text with curly quotes, emoji, Morse typed with the wrong dash, binary with a digit missing. No codec ever throws. Each returns its best result together with a list of issues that carry the exact position in the input, so the app can name the problem and select it. Morse encoding folds curly quotes and long dashes and strips accents the code lacks, and decoding accepts look-alike dots and dashes. UTF-8 is written by hand rather than left to the platform, so it behaves the same on every engine and can point at the byte that broke a sequence. Truncated, overlong and surrogate forms each become one replacement character with a report.",
      "Translating on every keystroke has to stay quick when someone pastes a whole page. All five codecs round-trip 100,000 characters in well under a tenth of a second in tests. In the app, input up to 2,000 characters is translated on each keystroke and longer input 220 milliseconds after typing pauses, and a result longer than 6,000 characters is drawn as a virtualised list of chunks, so it scrolls rather than being cut short. Nothing is animated per character of the user's text.",
      "Android offers no torch switch of its own: the light belongs to the camera. The app mounts a hidden two-pixel camera view only while a message is being flashed and removes it, light off, the moment playback stops. The camera permission is requested only when the user first turns Flash on, the microphone and recording permissions are stripped from the build, and if the permission is refused or the camera cannot start, the same schedule flashes the screen instead. Flash is off by default and carries a warning for people sensitive to flashing lights.",
    ],
    results: [
      { label: "Codes, both ways", value: "5" },
      { label: "Unit tests", value: "61" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand artwork with two real screens: a message being sent, and text turned into binary",
      },
      {
        src: shots[0].src,
        alt: shots[0].alt,
        caption: "The two translators, and how a mistyped binary digit is reported",
      },
      {
        src: shots[1].src,
        alt: shots[1].alt,
        caption: "Morse beyond translation: live playback, the tap key and the chart, in the dark theme",
      },
      {
        src: shots[2].src,
        alt: shots[2].alt,
        caption: "Practice, the progress it records, and the history kept on the device",
      },
    ],
  },
};
