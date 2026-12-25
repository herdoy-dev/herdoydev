import type { AppEntry } from "@/types/apps";

const DIR = "/projects/cps-test";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "CPS Test artwork: a gold lightning bolt striking a raised violet tap pad, the name CPS TEST and the line Tap speed, Reaction, Accuracy on a night-violet field, beside the tap pad mid-run at 24 taps and a result of 8.80 CPS with the Cheetah rank",
};

const shots = [
  {
    src: `${DIR}/tap-test.jpg`,
    alt: "Three CPS Test screens in the dark theme: the home screen with the four modes, five durations and a best of 8.80 CPS, the tap pad during a 5 second run showing 24 taps and a live 9.9 CPS, and the result card with 8.80 CPS, the Cheetah rank and the rank ladder",
    caption: "Pick a test and a duration, tap the pad, then see your taps per second and rank",
  },
  {
    src: `${DIR}/reaction-accuracy.jpg`,
    alt: "Three CPS Test screens in the light theme: the green TAP! signal of the reaction test, a reaction result averaging 231 ms over five rounds with each round listed, and the accuracy test with one target on screen at 9 hits and 1 miss",
    caption: "The reaction test's green signal, its five-round result, and the accuracy test in play",
  },
  {
    src: `${DIR}/history.jpg`,
    alt: "The History screen with a trend chart of the last three 5 second runs and personal bests for each test and duration, the list of recent runs, and the Settings screen with haptic feedback, Clear history, Reset personal bests and Privacy",
    caption: "Personal bests for every test and duration, the run list, and the settings",
  },
];

export const cpsTest: AppEntry = {
  slug: "cps-test",
  name: "CPS Test",
  kind: "app",
  applicationCategory: "GameApplication",
  color: "pink",
  pageTitle: "CPS Test: a Free Tap Speed and Reaction Time App",
  tagline:
    "How fast are your fingers? Measure your taps per second, your reaction time and your accuracy. A free app for Android, coming to Google Play.",
  description:
    "CPS Test is a free Android app that measures your taps per second over 1 to 60 seconds, your reaction time and your tapping accuracy. It works offline, with no account.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "Four tests",
      text: "Tap speed on one pad, a multi-finger test where every finger that lands counts, a five-round reaction test, and an accuracy test with targets that move around the screen.",
    },
    {
      title: "1 to 60 seconds",
      text: "The tap, multi-finger and accuracy tests run for 1, 5, 10, 30 or 60 seconds. The clock starts with your first tap, and the score is your taps divided by the full duration.",
    },
    {
      title: "Ranks and personal bests",
      text: "Tap speed earns one of six ranks, from Snail to Lightning at 12 taps per second. The app keeps a personal best for every test and duration, and a history of your last 200 runs.",
    },
    {
      title: "Free with ads",
      text: "No account, nothing to buy, and every test works offline. The app shows ads, but never on a test screen. Scores stay on your phone unless you choose to share one.",
    },
  ],
  how: {
    heading: "How it works",
    text: "Choose a test and a duration on the home screen and press Start. In the tap tests the timer begins with your first tap and the pad shows your count and live speed. When time is up you get your taps per second, your rank, how far the next rank is and how the run compares with your best. Try again starts the same test straight away.",
  },
  shots,
  effective: "25 December 2026",
  privacy: {
    description:
      "What the CPS Test app stores on your device, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the CPS Test mobile app. In short: the app keeps your scores on your own device and sends nothing to us, and the only data that leaves your device without you sending it is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "CPS Test is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. CPS Test has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location, and the app does not send us your scores or any analytics.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: [
          "The app saves its own data in its private storage on your phone so your records are there the next time you open it:",
        ],
        points: [
          "Your history: up to 200 of your most recent runs, each with its test, duration, score and the time it was taken",
          "Your personal bests, one for each test and duration",
          "Your settings: whether haptic feedback is on, and the test and duration you chose last",
          "A count of how many times the app has been opened, used only to keep full-screen ads out of the first session",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "CPS Test does not ask you to grant any permission while you use it. It does not use your camera, microphone, contacts, files or location. The Android permissions listed for the app are the ordinary ones that are granted when it is installed:",
        ],
        points: [
          "Internet access and network state, used only by Google's ad software to load ads",
          "Advertising ID, used by Google's ad software as described below",
          "Vibration, for the light tick you feel on each counted tap (you can switch it off in Settings)",
          "Prevent the phone from sleeping, which Google's ad software declares for itself",
        ],
      },
      {
        heading: "Motion sensor",
        body: [
          "The cards on the home and result screens lean slightly as you tilt your phone. To do this the app reads the phone's gravity sensor while those screens are open. The readings are used at that moment to draw the screen. They are not stored and never leave your device.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "CPS Test is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the app shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the app's Settings under Ad privacy choices (shown where consent applies).",
          "CPS Test shows two kinds of ads: banners on the home, result, history, settings and privacy screens, and an occasional full-screen ad when you leave a result to go back to the home screen. There are no ads on the test screens, and no reward videos. Without a connection the app simply shows no ads.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Sharing a result",
        body: [
          "A result leaves the app only when you press Share. The app then hands a picture of your result card, or the same result as a line of text, to Android's share sheet, and you pick where it goes. What happens to it after that is covered by the app you send it to.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "CPS Test has no in-app purchases and no paid version. The app never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the app's Settings",
          "Turn haptic feedback off in the app's Settings",
          "Remove your run list with Clear history, or your bests and run list together with Reset personal bests, both in the app's Settings",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your scores exist only on your device, deleting them is in your hands. In Settings, Clear history removes the list of past runs and keeps your personal bests, and Reset personal bests removes both. To remove everything, including settings, clear the app's storage or uninstall the app. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "CPS Test is a general-audience app and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will help.",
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
      "The terms for using CPS Test: your licence to use the app, what its scores and ranks mean, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or use CPS Test. By using the app, you agree to them. If you do not agree, please do not use the app.",
    sections: [
      {
        heading: "Using the app",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and use CPS Test on devices you own or control, for your own entertainment. The app is free to download and free to use.",
          "CPS Test is a general-audience app and is not directed at children under 13. If you are under the age of majority where you live, use it with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "Scores and ranks",
        body: [
          "CPS Test is for fun and practice. Its results depend on your phone, its screen and its touch hardware, so the same person can score differently on different devices. Reaction times include a small delay from the display and are not laboratory measurements. Do not rely on any result for medical, professional or competitive purposes.",
          "Ranks such as Snail, Cheetah and Lightning are set by the app at fixed taps-per-second thresholds. They have no value outside the app, and we may adjust the thresholds in a later version.",
          "Scores, personal bests and history are stored on your device only. If you reset them, clear the app's storage, uninstall the app or change device, they are lost and cannot be restored.",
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
          "Present a score made with an auto-clicker, a modified version or any other automation as your own result",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the app in any way that breaks the law",
        ],
      },
      {
        heading: "Take care",
        body: [
          "Fast, repeated tapping can strain your fingers, hands and wrists. Take breaks, stop if you feel pain or discomfort, and do not tap hard enough to damage your screen. You use the app at your own risk.",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "CPS Test, including its code, artwork, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to use the app; they do not transfer any ownership.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The app is provided as it is. We work to keep it running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the app at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the app, including the loss of scores or history. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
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
      "Help with CPS Test: how taps are counted, how ranks and personal bests work, clearing your history, and how to reach us.",
    intro: "Answers to the questions people ask most, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How is my CPS worked out?",
        body: [
          "CPS is taps per second: the number of taps you made divided by the full length of the test, shown to two decimal places. The timer starts on your first tap, which counts as tap one. A tap that lands after the time is up is not counted. In a 5 second test, 44 taps is 8.80 CPS.",
        ],
      },
      {
        heading: "What is the difference between Tap speed and Multi-finger?",
        body: [
          "Tap speed is the classic test and the only one with ranks. You can use one finger or alternate two; each touch counts as one tap. In Multi-finger every finger that lands counts, so four fingers landing together are four taps. Its result also shows the most fingers you had down at once. The two tests keep separate personal bests.",
        ],
      },
      {
        heading: "What are the ranks?",
        body: [
          "Tap speed results earn a rank by taps per second: Snail from 0, Turtle from 3, Rabbit from 5, Cheetah from 7, Falcon from 9 and Lightning from 12. The result screen shows how much faster you need to be for the next one.",
        ],
      },
      {
        heading: "How does the reaction test work?",
        body: [
          "There are five rounds. The panel turns red and says Wait, then after a random pause of 1.5 to 4 seconds it turns green and says TAP. Your score is the average of the five rounds, and the result also shows your best round. Tapping while the panel is red, or within 80 milliseconds of it turning green, counts as a false start and the round is played again.",
        ],
      },
      {
        heading: "How does the accuracy test work?",
        body: [
          "One target appears at a time. Tapping it is a hit and brings up the next one somewhere else; a tap anywhere outside it is a miss. The timer starts on your first tap. Your best is the run with the most hits, and accuracy decides a tie.",
        ],
      },
      {
        heading: "My test was cancelled",
        body: [
          "If you press back or the app goes to the background during a test (a call, a notification you open, the app switcher), the run is thrown away and not saved, so an interrupted run cannot count against you. Start the test again when you are ready.",
        ],
      },
      {
        heading: "How do I turn off the vibration?",
        body: [
          "Open Settings from the cog on the home screen and switch off Haptic feedback. If you feel nothing with it switched on, check that touch vibration is enabled in your phone's own settings.",
        ],
      },
      {
        heading: "I lost my scores",
        body: [
          "Scores are saved on your device only; there is no account or cloud save. They are erased if you uninstall the app, clear its storage, use Reset personal bests in Settings, or move to a new device. We are unable to restore them, because we never receive a copy. The history list holds your latest 200 runs; older runs drop off the list, but your personal bests are kept.",
        ],
      },
      {
        heading: "How do I delete my data?",
        body: [
          "Open Settings. Clear history removes the list of past runs and keeps your personal bests. Reset personal bests removes the bests and the list together. To remove everything, including settings, clear the app's storage or uninstall the app. Everything the app stores lives on your device. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },
  project: {
    slug: "cps-test",
    title: "CPS Test",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free tap speed test for Android: taps per second over 1 to 60 seconds, plus multi-finger, reaction time and accuracy tests, with ranks and personal bests. Free with ads, and nothing to buy.",
    description:
      "A click-speed test built with Expo and React Native. Every tap is counted on touch down against a single clock, the scoring is pure tested TypeScript, and ads are kept off every test screen.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: "https://herdoydev.com/cps-test",
    featured: false,
    overview:
      "CPS Test answers one question: how fast can you tap? The player picks a test and a duration, taps a large pad, and gets taps per second, a total and a rank from Snail to Lightning. Around that core are three more tests: a multi-finger test where every finger that lands counts, a five-round reaction test, and an accuracy test with a target that jumps around the screen. Runs last seconds, so the app opens straight onto the test picker and Try again restarts the same test at once. The interesting work is in the counting. Taps are registered on touch down, timed against one clock per run, and scored by small pure functions with no React in them, covered by 67 unit tests. Personal bests are kept for every test and duration, with a history of the last 200 runs, all on the device. The look is a violet and gold design system of raised controls that sink when pressed, in light and dark, and the icon is a still from the app itself: a gold bolt landing on the same raised violet pad that sits on the home screen. There are no accounts and no purchases. The app is paid for by ads, which never appear on a test screen.",
    features: [
      "Four tests: tap speed, multi-finger, reaction time over five rounds, and accuracy against moving targets",
      "Durations of 1, 5, 10, 30 and 60 seconds, with the clock starting on the first tap",
      "Six ranks for tap speed, from Snail to Lightning at 12 taps per second, with the gap to the next rank shown on a ladder",
      "A personal best for every test and duration, a trend chart of recent runs and a history of the last 200",
      "A result card that can be shared as an image through the Android share sheet, or as text",
      "A raised 3D pad with ripples, a live speed read-out and a haptic tick per tap, with a calmer version when the phone asks for reduced motion",
      "Light and dark themes, and an identity built on the app's own tap pad: a gold bolt striking a raised violet pad, with drawn lettering",
      "Works fully offline; ads are simply absent without a connection",
    ],
    challenges: [
      "A tap counter has to count the tap, not the button press. An ordinary button reports a press when the finger lifts and lets only one finger hold it, which drops fast or overlapping touches, and two-finger alternation is exactly how people reach high speeds. The pad is a plain view that counts on touch down and reads how many fingers landed in each event. Whether a tap falls inside the test window is decided by the touch's own timestamp, not by when the code got round to handling it, and each run locks on to one clock so two time sources are never mixed. When the countdown reaches zero the pad waits a moment for queued touches to arrive, and the reducer decides which of them were in time.",
      "Showing a number that changes fifteen times a second must not slow the thing being measured. The run's state lives outside React, the visible count is a single small component subscribed to its own value, and the pad's travel, the ripples and the countdown bar are animated off the JavaScript thread. The screen itself re-renders only when a run starts or ends. The haptic tick is never waited for and is limited to one every 35 milliseconds so it cannot queue up behind fast tapping.",
      "A reaction test is easy to make unfair. The green signal is a flat colour that is never animated in, and its time is taken when the change is actually committed to the screen rather than when its timer fired. A tap inside 80 milliseconds of the signal counts as a false start, because that finger was already moving. After each round, touches are ignored for 450 milliseconds so a double tap cannot skip the result. If the app goes to the background mid-test, the run is discarded instead of being saved with a long pause in it.",
      "Ads pay for the app but must never touch a test. Every test screen holds a lock, and Google's consent form and the full-screen ad both wait for it, so nothing can open over a run. The full-screen ad is offered at one moment only, when the player leaves a result for the home screen, and a pure, unit-tested rule limits it: never in the first session, not in the first minute, and only after three finished tests and three minutes since the last one. Banners take up no space until an ad has loaded and sit below every control, so nothing moves under a finger.",
    ],
    results: [
      { label: "Tests", value: "4" },
      { label: "Durations", value: "5" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand artwork with two real screens: a run in progress and its result",
      },
      {
        src: shots[0].src,
        alt: shots[0].alt,
        caption: "Home, the tap pad mid-run, and the result with its rank ladder",
      },
      {
        src: shots[1].src,
        alt: shots[1].alt,
        caption: "Reaction time and accuracy: the two tests that are not about speed alone",
      },
      {
        src: shots[2].src,
        alt: shots[2].alt,
        caption: "Records kept on the device: bests per test and duration, the run list, and the controls to clear them",
      },
    ],
  },
};
