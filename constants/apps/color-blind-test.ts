import type { AppEntry } from "@/types/apps";

const DIR = "/projects/color-blind-test";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Color Blind Test artwork: a dark disc of glossy beads in which cream and amber beads form a letter C among indigo beads, beside the name Color Blind Test and the lines Quick colour vision screening and Dot plates, Works offline, Not a diagnosis, on a night-indigo background",
};

const shots = [
  {
    src: `${DIR}/plate-test.jpg`,
    alt: "Three Color Blind Test screens: the set-up steps shown before a test (brightness up, colour filters off, even light, usual glasses), plate 10 of 17 with a cross of olive dots among grey dots above the answer pad with Cross selected, and a result reading No sign of a colour vision deficiency with a row of ticks for each of the three plate groups",
    caption: "Set up the screen, answer 17 plates one at a time, then read the result line by line",
  },
  {
    src: `${DIR}/modes.jpg`,
    alt: "Three Color Blind Test screens: the arrangement test with 9 of 15 colour caps placed in a row after a locked starting cap and six caps left in the tray, level 6 of the odd tile game with one orange-brown tile in a four by four grid of olive tiles, and the Game over screen showing 11 levels cleared and the note that the game is not part of the screening",
    caption: "The arrangement test, the odd tile game in play, and the end of a game",
  },
  {
    src: `${DIR}/results.jpg`,
    alt: "Three Color Blind Test screens: the home screen with the plate test card, the latest result and the two other modes, a result reading Possible red-green deficiency with 3 of 5 plates missed on each red-green line and none on the blue-yellow line, and the History list of four saved results with a delete button on each",
    caption: "Home, a result that suggests a possible red-green deficiency, and the history kept on the phone",
  },
];

const DISCLAIMER =
  "Color Blind Test is a screening aid, not a medical diagnosis and not a medical device. For a reliable answer about your colour vision, see an optometrist or another eye-care professional.";

export const colorBlindTest: AppEntry = {
  slug: "color-blind-test",
  name: "Color Blind Test",
  kind: "app",
  applicationCategory: "UtilitiesApplication",
  color: "pink",
  pageTitle: "Color Blind Test: a Free Colour Vision Screening App",
  tagline:
    "A quick colour vision check with dot plates that works offline. A screening aid, not a diagnosis. A free app for Android, coming to Google Play.",
  description:
    "Color Blind Test is a free Android app for a quick colour vision check: 17 dot plates, an arrangement test and a tile game. Works offline. A screening aid, not a diagnosis.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "17 dot plates",
      text: "Each plate hides a digit or a shape in a disc of dots. Five plates for each of three colour directions go from easy to hard, and two brightness plates check that the screen and the task are working.",
    },
    {
      title: "Three modes",
      text: "The plate test, an arrangement test where you put 15 colour caps in order, and an odd tile game that is only a game and never changes a screening result.",
    },
    {
      title: "A screening aid, not a diagnosis",
      text: "Phone screens are not calibrated, and brightness, night light and colour filters change what you see. Results say possible and may, and every one points you to an optometrist for a reliable answer.",
    },
    {
      title: "Free with ads",
      text: "No account, nothing to buy, and the tests work offline. The app shows ads, but never on a screen with a plate, tiles or caps. Results stay on your phone unless you choose to share one.",
    },
  ],
  how: {
    heading: "How it works",
    text: "Before a test the app asks you to turn the brightness up and switch off night light and colour filters. Then you see 17 plates one at a time and pick the digit or shape you see, or I see nothing. The app counts the plates you missed in each colour direction and tells you, in plain words, whether your answers show no sign of a colour vision deficiency, suggest a possible red-green or blue-yellow deficiency, or gave no clear result. It is a quick check on an uncalibrated screen, so it cannot confirm or rule out anything: an eye-care professional can.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What the Color Blind Test app stores on your phone, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the Color Blind Test mobile app. In short: your answers and results stay on your own device and are never sent to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Color Blind Test is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Color Blind Test has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location. The app's own code makes no network requests: your answers, your results and anything they may suggest about your colour vision are never sent to us or to anyone else by the app, and the app contains no analytics of ours.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The app saves its own data in the app's private storage on your phone so your results are there when you come back:",
        ],
        points: [
          "Your results, newest first, up to the last 100: for a plate test, the date, the outcome and how many plates were missed in each group; for an arrangement test, the date, the outcome and the order you placed the caps in; for the odd tile game, the date and the level you reached",
          "Your settings: the theme you chose (same as phone, light or dark) and whether vibration is on",
          "Your best level in the odd tile game",
          "A count of how many times the app has been opened, used only to hold back full-screen ads the first time you use the app",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "The app never asks you to grant a permission on screen. It does not use the camera, microphone, location, contacts, photos or files. Its Android manifest declares only these standard permissions, which Android grants at install:",
        ],
        points: [
          "Internet access and network state, used only by Google's ad service to load ads. The tests themselves work with no connection",
          "The advertising ID permission, which Google's ad service uses to read your device's advertising ID",
          "Prevent the phone from sleeping, used by Google's ad service while a full-screen ad is playing",
          "Vibration, for the short buzz when you tap a control. You can turn it off in Settings",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Color Blind Test is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow. Your test results are never part of this.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the app shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the app's Settings under Ad privacy choices (shown where consent applies).",
          "The app shows two kinds of ads: a banner at the bottom of the home, History, About and Settings screens, and an occasional full-screen ad when you leave a result or a finished game. Full-screen ads are not shown the first time you use the app, not in the first minute after opening it, and at most once every four minutes. No ad is ever shown on a screen with a plate, colour tiles or colour caps, or in the middle of a test.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Sharing a result",
        body: [
          "A result leaves your device only if you tap Share on it. The app then makes a picture of the result card, or a short text version if a picture cannot be shared, and hands it to your phone's own share sheet. Where it goes after that is up to you and the app you choose. The shared card always carries the line that it is a screening aid and not a medical diagnosis.",
        ],
      },
      {
        heading: "Not a medical record",
        body: [
          DISCLAIMER,
          "The results the app saves are your own notes from a quick check on an uncalibrated screen. We never see them, and they are not a health record held by us or by anyone else.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Color Blind Test has no in-app purchases and no paid version. The app never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the app's Settings",
          "Turn vibration off in the app's Settings",
          "Delete one result with the bin button beside it in History, or all of them with Delete all results in Settings",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your results exist only on your device, deleting them is in your hands. In History, tap the bin button beside a result to delete it. In Settings, Delete all results removes every saved result and Reset best game level clears your game score. To remove everything, including your settings, clear the app's storage or uninstall the app. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Color Blind Test is a general-audience app and is not directed at children under 13. A parent or guardian may use it together with a child. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will help.",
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
      "The terms for using Color Blind Test: your licence to use the app, why it is a screening aid and not a diagnosis, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or use Color Blind Test. By using the app, you agree to them. If you do not agree, please do not use the app.",
    sections: [
      {
        heading: "Using the app",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and use Color Blind Test on devices you own or control, for your own personal, non-commercial use. The app is free to download and free to use.",
          "Color Blind Test is a general-audience app and is not directed at children under 13. If you are under the age of majority where you live, use it with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "A screening aid, not a diagnosis",
        body: [
          DISCLAIMER,
          "The app gives general information only. It does not diagnose, treat, cure or prevent any condition, it does not detect eye disease, and it cannot measure how strong a colour vision deficiency is. It has not been clinically validated and has not been reviewed or approved by any medical regulator.",
          "A result that shows no sign of a deficiency does not rule one out, and a result that suggests a possible deficiency does not confirm one. When the app names a type, such as protan or deutan, treat it as a lean and not as a finding. The odd tile game is only a game and says nothing about your colour vision.",
        ],
      },
      {
        heading: "Your screen affects the result",
        body: [
          "The test is made of colours shown on your phone, and phone screens are not calibrated. Screen brightness, night light, blue-light and eye-comfort filters, colour correction settings, the age and type of the screen, tinted glasses and the light around you all change the colours you see, and so can change the result. The app asks you to use full brightness with colour filters off, but it cannot check that you have.",
        ],
      },
      {
        heading: "Do not rely on a result for decisions that matter",
        body: [
          "Do not use a result from this app to decide whether you or anyone else is fit for a job, a licence, a course, a medical or any task where colour vision matters for safety, and do not use it in place of the test an employer, school or authority asks for. If colours cause you trouble in daily life, if your colour vision seems to have changed, or if you have any concern about your eyes, see an optometrist or another eye-care professional. Never delay seeking professional advice because of something this app showed you.",
        ],
      },
      {
        heading: "Your results",
        body: [
          "Results are stored on your device only. If you delete them, clear the app's storage, uninstall the app or change device, they are lost and cannot be restored, because we never receive a copy. If you share a result, you are responsible for who you send it to.",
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
          "Present a result from the app as a medical diagnosis, a certificate or a clinical test result, or use the app to test other people as a paid or professional service",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the app in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Color Blind Test, including its code, the plates and colours it generates, its artwork, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to use the app; they do not transfer any ownership.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The app is provided as it is. We work to keep it running well, but we do not promise that its results are accurate, complete or suited to any purpose, that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the app at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any loss arising from your use of the app or from relying on a result it showed, including any indirect or consequential loss and the loss of saved results. Nothing in these terms limits any rights you have under consumer law that cannot be limited, or any liability that cannot be excluded by law.",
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
      "Help with Color Blind Test: setting up your screen, what the results mean and do not mean, the other modes, deleting your data, and how to reach us.",
    intro:
      "Answers to the questions people ask most, and how to reach us if yours is not here. We can help with the app; we cannot give medical advice or interpret a result for you.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "Is the result a diagnosis?",
        body: [
          "No. " + DISCLAIMER,
          "A phone screen cannot confirm a colour vision deficiency and cannot rule one out. If colours cause you trouble in daily life, or a result worries you, an optometrist can test your colour vision properly, usually as part of a normal eye examination.",
        ],
      },
      {
        heading: "How should I set up my phone before a test?",
        points: [
          "Turn screen brightness to full, or close to it, and switch off auto-dimming if it keeps changing",
          "Turn off night light, blue-light or eye-comfort filters, reading mode and any colour correction",
          "Sit somewhere evenly lit, away from glare and direct sunlight, and hold the phone at normal reading distance",
          "Keep your usual glasses or contacts on, and take off sunglasses and tinted lenses",
        ],
      },
      {
        heading: "How does the plate test work?",
        body: [
          "You see 17 plates, one at a time. Each is a disc of dots with a digit from 2 to 9, a circle, a triangle or a cross hidden in it. Pick what you see, then confirm. If you cannot make out anything, choose I see nothing: that is a valid answer. There is no time limit and you cannot go back to an earlier plate. The dot layout is new every time you take the test.",
          "Fifteen plates test three colour directions, five each, from easy to hard: two red-green lines (protan and deutan) and one blue-yellow line (tritan). Two more plates use plain brightness contrast that everyone can read; they check that the screen and the task are working.",
        ],
      },
      {
        heading: "What do the results mean?",
        body: [
          "The app counts the plates you missed on each line. One miss on a line is tolerated; two or more flag it. With no line flagged the result reads No sign of a colour vision deficiency. A flagged line gives a result that starts with Possible, and tells you how many plates you missed rather than how strong anything is.",
          "The two red-green lines lie close together, so most people who miss plates on one miss them on both. When the counts are close, the app says Possible red-green deficiency without naming a type. When it does name one, treat it as a lean.",
        ],
      },
      {
        heading: "Why did I get No clear result?",
        body: [
          "The app reports no clear result when a brightness plate was missed, or when both the red-green and the blue-yellow plates were missed. That pattern usually points to the screen or the viewing conditions rather than to your eyes. Turn the brightness up, switch off night light and colour filters, and take the test again. If the result stays unclear or you have concerns about your vision, see an optometrist.",
        ],
      },
      {
        heading: "My result changed when I took the test again",
        body: [
          "That can happen. The plates are drawn fresh each time, and brightness, night light, the light in the room and tiredness all change what you see on a phone screen. Night light in particular can make the blue-yellow plates hard for anyone. Take the test again with the screen set up as above. A result that keeps changing is a good reason to ask an optometrist for a proper test.",
        ],
      },
      {
        heading: "How do the arrangement test and the odd tile game work?",
        body: [
          "In the arrangement test the first cap is fixed. Tap a cap in the tray to put it in the next free slot, so that each cap is the closest match to the one before it. To change your order, tap a placed cap and then another slot to move or swap it, or tap it twice to send it back to the tray. When all 15 are placed, tap Finish. The app looks at where your order jumps across the colour circle.",
          "In the odd tile game one tile in the grid is a slightly different colour. You have 15 seconds per round and 3 lives, and each level the difference gets smaller and the grid grows. It is only a game: its score is kept separately and is not part of the screening.",
        ],
      },
      {
        heading: "I lost my results",
        body: [
          "Results are saved on your device only; there is no account or cloud save. The app keeps the last 100. They are erased if you delete them, clear the app's storage, uninstall the app or move to a new device. We are unable to restore them, because we never receive a copy.",
        ],
      },
      {
        heading: "How do I delete my data?",
        body: [
          "Open History and tap the bin button beside a result to delete it, or open Settings and choose Delete all results. Reset best game level in Settings clears your game score. To remove everything, including settings, clear the app's storage or uninstall the app. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: "color-blind-test",
    title: "Color Blind Test",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free colour vision screening app for Android: 17 dot plates drawn by the app's own colour maths, an arrangement test and a tile game. Works offline, and says plainly that it is not a diagnosis.",
    description:
      "A colour vision screening app built with Expo and React Native. Every plate is generated on the phone from a seed, the scoring is a small tested function, and the app keeps ads and decoration away from anything colour-critical.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "React Native SVG", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: "https://herdoydev.com/color-blind-test",
    featured: false,
    overview:
      "Color Blind Test is a quick self-check for colour vision. The user looks at discs of dots and says which digit or shape they see, and the app answers in plain language: no sign of a colour vision deficiency, a possible red-green or blue-yellow deficiency, or no clear result. Nothing in it is a scanned or copied test plate. Each plate is generated on the phone from a seed: dots are packed into a disc, a figure is cut out with a stroke mask, and the figure's colour is moved away from grey along one of three confusion lines in the CIE u'v' colour space, the directions that people with the three main types of colour vision deficiency find hard to separate. The same maths drives an arrangement test with 15 colour caps and an odd tile game. The app is careful about what it claims. A phone screen is not calibrated, so the result wording stays at possible and may, the user is asked to set up the screen before a test, and every result carries the line that this is a screening aid and not a medical diagnosis. The thresholds are starting values chosen from the colour maths, still to be tuned on real phones before release. There is no account and nothing to buy: results stay on the device, and the app is paid for by ads that never appear beside test content.",
    features: [
      "17 plates per test: five each on the protan, deutan and tritan lines, from easy to hard, plus two brightness plates that check the screen and the task",
      "Plates generated on the device from a seed, with a new dot layout every run, a digit from 2 to 9 or a circle, triangle or cross as the figure, and no bundled images",
      "Results in plain words, with a tick or a cross for every plate on each line and advice to see an optometrist",
      "An arrangement test that scores where a placed order jumps across the colour circle, and an odd tile game kept apart from the screening",
      "A history of the last 100 results on the device, with delete, and a share card that always carries the disclaimer",
      "Test content on one fixed dark surround in light and dark themes, with no ads, gradients or colour accents on those screens",
      "An identity built on the app's own subject: a bead plate whose light, warm beads form a C, carried by lightness and shape so it reads the same with any colour vision",
    ],
    challenges: [
      "A plate must be readable by colour and by nothing else. If the figure's dots are even slightly brighter than the background, anyone can read it and the plate tests nothing. Every dot, figure or ground, takes its brightness at random from the same six steps, and the figure differs only in chromaticity along one confusion line. Some of those colours do not exist on an sRGB screen at every brightness step, so the generator shortens the distance until all six fit rather than letting the screen clip them. Tests check the brightness balance of figure and ground on generated plates.",
      "Hundreds of dots have to pack quickly, read cleanly and draw cheaply. Dots are placed by dart throwing with a spatial grid, so each candidate is tested only against its neighbours. The first radii filled the disc at about 300 dots and left the figure's stroke too coarse to read, so the two largest sizes now stop early and a plate holds about 540 to 650 dots. Dots of one colour are then merged into a single SVG path, so a plate is at most 13 nodes instead of hundreds of circles.",
      "The scoring has to know when not to answer. One miss on a line is tolerated and two flag it. A missed brightness plate, or red-green and blue-yellow flagged together, gives no clear result, because that pattern points to the screen rather than the eyes. The protan and deutan lines lie close together near grey, so the app names one only when the miss counts differ by two or more and otherwise says red-green. The whole table is a pure function with unit tests, as is the arrangement scoring, which is tested with simulated orders.",
      "Ads and decoration must never touch the test. A coloured banner beside a plate would shift how its colours look and invite accidental taps. Plates, tiles and caps sit on one fixed surround that ignores the theme, the screens around them drop the colour wash and use grey-scale buttons, and banners exist only on browsing screens. The rule for the full-screen ad is a small tested function: never on first launch, not in the first minute, at most one every four minutes, and only when leaving a result.",
    ],
    results: [
      { label: "Plates per test", value: "17" },
      { label: "Modes", value: "3" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The store artwork: the app's own bead plate, with a C that reads by lightness and not by hue",
      },
      {
        src: shots[0].src,
        alt: shots[0].alt,
        caption: "Screen set-up, a plate being answered, and a result with a tick for every plate",
      },
      {
        src: shots[1].src,
        alt: shots[1].alt,
        caption: "The arrangement test, level 6 of the odd tile game, and the game-over screen",
      },
      {
        src: shots[2].src,
        alt: shots[2].alt,
        caption: "Home with the latest result, a result that suggests a possible red-green deficiency, and the history",
      },
    ],
  },
};
