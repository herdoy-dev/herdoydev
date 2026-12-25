import type { AppEntry } from "@/types/apps";

const SLUG = "peptide-calculator";
const DIR = `/projects/${SLUG}`;

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Peptide Calculator artwork: the measured drop mark with an amber level line beside the app name and the line Reconstitution arithmetic, done precisely, on a teal gradient, with one result screen showing 20 units on a drawn syringe",
};

const shots = [
  {
    src: `${DIR}/calculator.jpg`,
    alt: "Three calculator screens with example numbers typed in: a vial amount of 10 mg with 2 mL of diluent and a dose of 1 mg, the result panel reading 20 units and 0.2 mL on a drawn 1 mL syringe, and the rest of the result with the disclaimer line and the Log this, Save vial and Share buttons",
    caption:
      "Numbers typed in to show the arithmetic (they are examples, not suggestions), the result on the drawn syringe, and the actions under it",
  },
  {
    src: `${DIR}/checks.jpg`,
    alt: "The first-launch screen headed Before you start with the notice Not medical advice, a result of 12.5 units with a warning that the amount falls between marks on the syringe, and an error saying the dose is larger than the whole vial",
    caption:
      "The notice every user must acknowledge first, a warning beside a result, and an error that withholds the result",
  },
  {
    src: `${DIR}/records.jpg`,
    alt: "The Saved vials list with two entries named Vial A and Vial B, the Dose log with three dated entries, and the Settings screen explaining that data is stored only on the device, with an Erase all data button and the ads explanation",
    caption: "Saved vials, the dose log, and the Settings page on data and ads",
  },
];

export const peptideCalculator: AppEntry = {
  slug: SLUG,
  name: "Peptide Calculator",
  kind: "app",
  applicationCategory: "UtilitiesApplication",
  color: "teal",
  pageTitle: "Peptide Calculator: Reconstitution Maths for Android",
  tagline:
    "Reconstitution arithmetic, done precisely. A free calculator for Android that turns the numbers you enter into mL and U-100 syringe units, coming to Google Play. It is not medical advice.",
  description:
    "Peptide Calculator does reconstitution arithmetic: enter your vial amount, diluent and dose to see mL and U-100 syringe units. Free with ads. Not medical advice.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "Arithmetic only",
      text: "You type the vial amount, the diluent volume, the dose and its unit, and pick your syringe. The app divides and multiplies. It holds no list of substances and suggests no dose, schedule or volume.",
    },
    {
      title: "Not medical advice",
      text: "A notice must be acknowledged before the calculator opens, and the line \"Not medical advice. Follow your prescriber and pharmacist.\" sits beside every result. Confirm every number with a professional.",
    },
    {
      title: "Stays on your device",
      text: "Saved vials and the dose log are kept in the app's private storage on your phone. There is no account and no server of ours, and the calculator works offline.",
    },
    {
      title: "Free, with ads kept away from results",
      text: "Paid for by Google AdMob ads, with nothing to buy. Ads appear only on the Saved vials and Dose log screens, never on the calculator, beside a result or on the notice.",
    },
  ],
  how: {
    heading: "How it works",
    text: "Enter four things from your own prescription and vial label: the vial amount in mg, the volume of diluent added in mL, the dose in mcg or mg, and the size of your U-100 insulin syringe (0.3, 0.5 or 1 mL). The app shows the concentration, the volume to draw in mL and in syringe units, and up to how many whole doses the vial holds, with the fill mark drawn on a syringe. Nothing is filled in for you, and results are never rounded to a syringe mark: if the exact amount cannot be measured on your syringe, the app says so. The numbers in these screenshots were typed in only to show the screens. This is a calculator, not medical advice; always follow your prescriber and pharmacist.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What Peptide Calculator stores and exactly where, what Google's ad service collects when ads are shown, and how to erase your saved vials and dose log.",
    intro:
      "This policy covers the Peptide Calculator mobile app. In short: the numbers you enter, your saved vials and your dose log are kept in the app's own storage on your device and are never sent to us, and the only data the app sends anywhere is what Google's advertising service collects in order to show ads. The app is a calculator and is not medical advice.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Peptide Calculator is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Peptide Calculator has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location. The app has no analytics of its own, and it never uploads the numbers, names or notes you type. We cannot see them and hold no copy.",
        ],
      },
      {
        heading: "What is stored on your device, and where",
        body: [
          "Saved vials and dose log entries can say something about your health, so here is exactly what is kept. The app writes three items to its own private storage area on your phone or tablet, which other apps cannot read:",
        ],
        points: [
          "Saved vials: for each one, the name you typed, the vial amount, the diluent volume, the dose and its unit, the syringe size, and the date and time you saved it",
          "Dose log: for each entry, the date and time you logged it, the label and note you typed (both optional), the dose in mcg, the amount drawn in mL and in syringe units, and the syringe size",
          "The date and time you acknowledged the first-launch notice",
        ],
      },
      {
        heading: "What is not stored",
        body: [
          "The calculator itself is not saved. The numbers you type into it are held in memory only while the app is open, and the app always opens with an empty calculator. Nothing is added to Saved vials or to the Dose log unless you press Save vial or Log this.",
        ],
      },
      {
        heading: "Device backup",
        body: [
          "The app has no cloud sync or backup feature of its own. Android has a device backup feature that, if you have switched it on, can copy app data to your own Google account so that it can be restored on a new phone. That backup is run by Android and Google under your account, not by us, and we cannot read it. You can turn it off in your device's settings (Settings, Google, Backup; the wording varies by phone).",
        ],
      },
      {
        heading: "Sharing a result or your log",
        body: [
          "Share this result and Share log open your device's share sheet with a plain-text copy of the result or the log. The text goes only to the app you choose, such as a messaging or email app, and only when you send it. Nothing is shared unless you press one of those buttons.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Peptide Calculator is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, diagnostics, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud.",
          "The app asks Google for non-personalised ads only on every request, and limits ads to a general-audience content rating. It never gives Google the numbers, names or notes you enter.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the app shows Google's consent form before any ads are loaded. It appears only after you have acknowledged the first-launch notice. Where consent applies, you can change your choice at any time in Settings under Ad privacy choices.",
          "There are two kinds of ads: a banner at the bottom of the Saved vials and Dose log screens (only when that list has entries), and an occasional full-screen ad when you arrive on one of those two screens. There are never ads on the calculator, beside a result, in a dialog or on the notice. A full-screen ad is never shown in the session in which you first acknowledged the notice, in the first two minutes after opening the app, or while the calculator holds a half-entered calculation, and at most three are shown per session. There are no reward videos.",
          "Ads need an internet connection. Without one the app works the same, with no ads.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "The app does not ask you for any permission while you use it. It does not use your camera, microphone, location, contacts, photos or files, and it sends no notifications. The following are granted by Android at install, without a prompt:",
        ],
        points: [
          "Internet access and network state, used only by Google's ad software to load ads",
          "The advertising ID permission, declared by Google's ad software",
          "Preventing the device from sleeping, declared by Google's ad software for use while an ad is shown",
          "Vibration, for the short touch feedback when you press a control",
        ],
      },
      {
        heading: "Motion sensor",
        body: [
          "The drawn syringe tilts slightly as you tilt your phone. To do this the app reads the device's gravity sensor while a result is on screen. The reading is used for the drawing only; it is not stored and not sent anywhere. The effect is off when your device is set to reduce motion.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Peptide Calculator has no in-app purchases and no paid version. The app never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Delete a single saved vial or log entry with its Delete button, or empty the log with Clear all",
          "Remove all saved vials and the whole dose log with Erase all data in Settings",
          "Refuse consent in Google's form where it is shown, or change your choice later under Ad privacy choices in Settings",
          "Reset or delete your advertising ID in your device settings (on Android: Settings, Google, Ads)",
          "Turn off Android's device backup if you do not want app data included in it",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your saved vials and dose log exist in the app's storage on your device, deleting them is in your hands. Erase all data in Settings removes every saved vial and every log entry at once and cannot be undone. Clearing the app's storage in Android settings, or uninstalling the app, removes everything, including the record that you acknowledged the notice. We hold no copy and so have nothing further to delete. If Android's device backup holds a copy, manage it in your Google account. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Not medical advice",
        body: [
          "Peptide Calculator is a calculator. It does the arithmetic for the numbers you enter and nothing else. It does not recommend doses, schedules or substances, and it cannot check that your numbers are right for you. Always use the dose and instructions given by your prescriber and pharmacist.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Peptide Calculator is intended for adults and is not directed at children. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will help.",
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
      "The terms for using Peptide Calculator: it is an arithmetic tool and not medical advice, how your saved data works, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or use Peptide Calculator. By using the app, you agree to them. If you do not agree, please do not use the app. The most important term is the first one: the app does arithmetic and is not medical advice.",
    sections: [
      {
        heading: "Not medical advice",
        body: [
          "Peptide Calculator is a calculator. It does the arithmetic for the numbers you enter and nothing else. It does not recommend doses, schedules or substances, and it cannot check that your numbers are right for you. Always use the dose and instructions given by your prescriber and pharmacist, and ask them if a result looks different from what you were told.",
          "The app is not a medical device and is not a substitute for a doctor, pharmacist or other qualified professional. It does not diagnose, treat or prevent anything, and nothing in the app, on this website or in these screenshots is a recommendation to use any substance or any dose.",
        ],
      },
      {
        heading: "Your responsibilities",
        points: [
          "Every number you enter must come from your own prescription and vial label. The app cannot know whether a number is right for you",
          "Check each result against what your prescriber or pharmacist told you before acting on it. If they differ, stop and ask them",
          "Read the warnings and errors the app shows. They catch typing slips and unit mix-ups; they are not clinical limits, and the absence of a warning does not mean a number is appropriate",
          "The app works for U-100 insulin syringes of 0.3, 0.5 and 1 mL only. Units in the app are marks on such a syringe (100 units is 1 mL). They measure volume and are not IU",
          "The doses-per-vial figure is arithmetic only. It ignores liquid left in the vial and needle, so you may get fewer",
        ],
      },
      {
        heading: "Using the app",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and use Peptide Calculator on devices you own or control. The app is free to download and free to use, with no purchases.",
          "The app is intended for adults. It is not directed at children.",
        ],
      },
      {
        heading: "Saved vials and the dose log",
        body: [
          "Saved vials and log entries are stored on your device only. There is no account and we never receive a copy. If you use Erase all data, clear the app's storage, uninstall the app or change device, they are lost and we cannot restore them.",
          "The dose log is a record of results you chose to log. It is a personal note, not a medical record, and it does not confirm that anything was taken or taken correctly.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "The app shows ads supplied by Google AdMob on the Saved vials and Dose log screens. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. An ad in the app is never a recommendation from us. Our Privacy Policy explains what the ad service collects.",
        ],
      },
      {
        heading: "What you agree not to do",
        points: [
          "Rely on the app in place of the instructions of your prescriber or pharmacist",
          "Copy, modify, reverse engineer or redistribute the app, except where the law allows it regardless of these terms",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the app in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Peptide Calculator, including its code, artwork, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to use the app; they do not transfer any ownership.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The app is provided as it is. We test the arithmetic and work to keep the app running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. A result is only as good as the numbers typed in, and the app cannot detect a number that is wrong but plausible. We may update, change or withdraw the app at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any loss or harm arising from your use of the app or from decisions made using its results, including the loss of saved vials or log entries. You remain responsible for confirming every figure with your prescriber or pharmacist. Nothing in these terms limits any liability that cannot be limited by law, or any rights you have under consumer law that cannot be limited.",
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
      "Help with Peptide Calculator: what the numbers mean, why a result is missing, where your saved vials and log are kept, and how to reach us.",
    intro:
      "Answers to the questions users ask most, and how to reach us if yours is not here. We can help with how the app works. We cannot give medical advice or tell you what numbers to enter: those questions are for your prescriber or pharmacist.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days. Please do not send us health questions; we are not able to answer them.",
        ],
      },
      {
        heading: "What does the app actually calculate?",
        body: [
          "Four things, from the numbers you enter. Concentration is the vial amount divided by the diluent volume. The volume to draw is the dose divided by the concentration. Syringe units are that volume in mL multiplied by 100, because a U-100 syringe is marked 100 units per mL. Doses in the vial is the vial amount divided by the dose, rounded down to whole doses. The same explanation is in the app under Settings, How the maths works.",
        ],
      },
      {
        heading: "What numbers should I enter?",
        body: [
          "Only the ones on your own prescription and vial label. The app does not suggest any number, holds no list of substances and starts with every field empty, including the dose unit and the syringe size. If you are not sure of a number, ask your prescriber or pharmacist. We cannot tell you.",
        ],
      },
      {
        heading: "What are units? Are they IU?",
        body: [
          "No. Units in the app are the marks on a U-100 insulin syringe: 100 units is 1 mL. They measure volume and say nothing about the substance. The app supports U-100 syringes of 0.3 mL (30 units), 0.5 mL (50 units) and 1 mL (100 units) only.",
        ],
      },
      {
        heading: "Why is there no result?",
        points: [
          "Something is still missing. The Result card lists what is still needed, including the dose unit and the syringe size, which you must choose yourself",
          "A number has an error, shown in red under its field: not a number, zero or less, a vial amount over 1000 mg, or a diluent volume over 30 mL",
          "The dose is larger than the whole vial. This usually means mcg and mg were mixed up",
          "The amount to draw is more than the chosen syringe holds",
        ],
      },
      {
        heading: "What does a Check warning mean?",
        body: [
          "The result is shown, with something to look at: the amount falls between marks on your syringe, it is below the smallest mark, or the diluent volume is over 10 mL. The app never rounds a result to the nearest mark; it shows the exact figure and tells you when it cannot be measured exactly. These checks catch typing slips and unit mix-ups. They are not clinical limits, so ask your pharmacist what to do.",
        ],
      },
      {
        heading: "Why does a number say \"about\"?",
        body: [
          "The app calculates at full precision and rounds only what it displays: units to one decimal place, mL and amounts to three. When the figure on screen is not exactly the calculated value, it is marked \"about\", and a very small amount reads \"less than\" instead of zero.",
        ],
      },
      {
        heading: "How do saved vials and the dose log work?",
        body: [
          "When a result is on screen, Save vial keeps the numbers you entered under a name you type, and Use in calculator on the Vials tab loads them back. Log this keeps a dated copy of the result in the Dose log, with an optional label and note. You can rename a saved vial and edit a log entry's label and note, but the logged numbers and time cannot be changed. Share log and Share this result send a text copy through your phone's share sheet.",
        ],
      },
      {
        heading: "I lost my saved vials or log",
        body: [
          "They are saved on your device only; there is no account or cloud save of ours. They are erased if you uninstall the app, clear its storage, use Erase all data in Settings, or move to a new device. We are unable to restore them, because we never receive a copy.",
        ],
      },
      {
        heading: "Where do ads appear, and can I remove them?",
        body: [
          "A banner can appear at the bottom of the Saved vials and Dose log screens when they have entries, and now and then a full-screen ad when you open one of those screens. There are never ads on the calculator, beside a result or on the notice. The app is free and has nothing to buy, so there is no paid way to remove ads. Without an internet connection the app works the same, with no ads.",
        ],
      },
      {
        heading: "How do I delete my data?",
        body: [
          "Open Settings and choose Erase all data. This removes every saved vial and every log entry from your device and cannot be undone. To remove everything, including the record that you acknowledged the notice, clear the app's storage or uninstall the app. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: SLUG,
    title: "Peptide Calculator",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free reconstitution calculator for Android that turns a vial amount, a diluent volume and a dose into mL and U-100 syringe units. Arithmetic only: it suggests nothing and is not medical advice.",
    description:
      "A unit-conversion calculator built with Expo and React Native. The user supplies every number, the result is exact and never rounded to a syringe mark, and saved vials and a dose log stay in the app's storage on the device.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "Reanimated", "NativeWind", "Google AdMob"],
    liveUrl: `https://herdoydev.com/${SLUG}`,
    featured: false,
    overview:
      "Peptide Calculator does one piece of arithmetic: given a vial amount in mg, a volume of diluent in mL and a dose in mcg or mg, it shows the concentration, the volume to draw in mL and in U-100 syringe units, and up to how many whole doses the vial holds, with the fill mark drawn on a syringe. The work was mostly in what it refuses to do. It has no list of substances and no suggested numbers, every field starts empty including the dose unit and the syringe size, and a notice that it is not medical advice must be acknowledged before the calculator opens and is repeated beside every result. All the arithmetic lives in a small pure-TypeScript library with 75 unit tests; the screens only format what it returns. Saved vials and a dose log are kept in the app's own storage on the device, with no account and no server. The app is free with Google AdMob ads, which are kept off the calculator entirely, and is coming to Google Play. It has been checked by tests and in a browser preview, not yet on a physical device.",
    features: [
      "Four inputs supplied by the user: vial amount, diluent volume, dose in mcg or mg, and a U-100 syringe of 0.3, 0.5 or 1 mL, with nothing prefilled",
      "A result in syringe units and mL, with concentration and whole doses per vial, and the exact fill mark drawn on a syringe",
      "Six errors that withhold the result and three warnings that sit beside it, written as typo and unit mix-up guards, never as clinical limits",
      "A first-launch notice that must be acknowledged, and the same disclaimer line beside every result and at the end of every shared text",
      "Saved vials under names the user types, and a dose log of dated snapshots, stored on the device with a one-tap erase",
      "Ads only on the two list screens, non-personalised, behind Google's consent form, with a tested policy for when a full-screen ad may appear",
      "An identity built on one idea, the measured drop: a drop drawn as a measuring vessel with graduations and one amber level mark, the same mark the in-app syringe uses",
    ],
    challenges: [
      "A calculator like this can do harm by looking as if it knows something. So the rules were made structural rather than left to copy: there is no substance list anywhere in the code, input placeholders are phrases such as \"From your vial label\" and never numbers, and the dose unit and syringe size start unchosen, so the first result on screen is always the product of five deliberate entries. The validation bounds are named as typo guards in the code and no message uses the words safe, normal or recommended.",
      "Floating-point arithmetic and display rounding can each put a slightly wrong figure in front of someone. The library calculates at full precision and strips binary noise only at nine decimal places (1.1 times 1000 is 1100.0000000000002 in JavaScript). Rounding happens only for display and is never silent: a figure that differs from the exact value is printed with \"about\", a tiny positive value reads \"less than 0.1\" instead of 0, and a vial that holds exactly N doses can never show N minus 1.",
      "Animation and exact numbers pull in opposite directions. A count-up from one result to the next would flash wrong dose figures on the way, so changing numbers slide in as whole, exact text and never interpolate. On the syringe, the fill mark is static and placed at the exact fraction rather than on the nearest graduation; only the plunger and liquid move, on a timed ease that cannot overshoot, and warnings appear without waiting for any of it.",
      "An ad beside a dose figure would be a safety problem as well as a policy one. Ads are therefore absent from the calculator, the dialogs and the notice, banners appear only on lists that have entries, and whether a full-screen ad may show is decided by a pure function with its own tests: never in the session in which the notice was first acknowledged, not in the first two minutes, at least four minutes apart, at most three per session, and never while a calculation is half entered. Nothing ad-related starts until the notice has been acknowledged.",
    ],
    results: [
      { label: "Unit tests", value: "75" },
      { label: "Suggested doses", value: "0" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The identity: the measured drop, with the brand's own lettering and tagline, beside a real result screen",
      },
      {
        src: shots[0].src,
        alt: shots[0].alt,
        caption: "Example numbers typed in, the result on the drawn syringe, and the actions under it",
      },
      {
        src: shots[1].src,
        alt: shots[1].alt,
        caption: "The first-launch notice, a between-marks warning, and a dose-larger-than-vial error",
      },
      {
        src: shots[2].src,
        alt: shots[2].alt,
        caption: "Saved vials, the dose log, and the data and ads notes in Settings",
      },
    ],
  },
};
