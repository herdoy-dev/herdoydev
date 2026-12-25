import type { AppEntry } from "@/types/apps";

const SLUG = "square-footage-calculator";
const DIR = `/projects/${SLUG}`;

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Square Footage Calculator artwork: the carpenter's square and floor tile icon with the app name on deep emerald, beside two screens showing a 177.63 sq ft room and a project total",
};

const shots = [
  {
    src: `${DIR}/calculator.jpg`,
    alt: "Three calculator screens: a rectangle of 14 ft 6 in by 12 ft 3 in giving 177.63 sq ft, an L-shape with a cut-out giving 219 sq ft, and a trapezoid in the dark theme giving 94.92 sq ft",
    caption: "The calculator: a rectangle, an L-shaped room, and a trapezoid in the dark theme",
  },
  {
    src: `${DIR}/projects.jpg`,
    alt: "The Add to a project sheet saving a kitchen, the Projects list with two projects, and the Ground floor project with three rooms totalling 660.63 sq ft",
    caption: "Saving a room, the list of projects, and one project with its rooms and total",
  },
  {
    src: `${DIR}/estimates.jpg`,
    alt: "A wall paint estimate of 10 gallons, a material cost estimate of $2,536.14 including 10% waste, and the area converter turning 1,250 sq ft into square yards, square metres and acres",
    caption: "Paint and cost estimates for a project, and the area converter",
  },
];

export const squareFootageCalculator: AppEntry = {
  slug: SLUG,
  name: "Square Footage Calculator",
  kind: "app",
  applicationCategory: "UtilitiesApplication",
  color: "lime",
  pageTitle: "Square Footage Calculator: Free Sq Ft App for Android",
  tagline:
    "Measure rooms, total projects, estimate materials. A free, offline square footage calculator for Android, coming to Google Play.",
  description:
    "Square Footage Calculator works out the area of rooms in five shapes, adds them into projects and estimates flooring, tile, paint and cost. Free with ads, offline, no account.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "Five shapes",
      text: "Rectangle, L-shape, triangle, circle and trapezoid, each with a labelled diagram that shows which side is which.",
    },
    {
      title: "Rooms into projects",
      text: "Save each room to a named project, set a quantity for identical rooms, and get one running total to share or copy.",
    },
    {
      title: "Four material estimates",
      text: "Flooring with waste and box count, tile count, wall paint in gallons, and cost from a price per square foot. All labelled as estimates.",
    },
    {
      title: "Free and offline",
      text: "Every calculation works without a connection. No account and nothing to buy; the app shows ads from Google AdMob.",
    },
  ],
  how: {
    heading: "How it works",
    text: "Pick a shape, choose how you measure (feet and inches, feet, inches, yards or metres) and type the sides. The area appears as you type, in square feet with square yards, square metres and acres beside it. Save the room to a project to add rooms together, then open the estimates for flooring, tile, paint or cost.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What Square Footage Calculator stores on your device, what Google's ad service collects when ads are shown, and the choices you have.",
    intro:
      "This policy covers the Square Footage Calculator mobile app. In short: your measurements, projects and settings stay on your own device and are never sent to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Square Footage Calculator is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. The app has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location, and the app does not send us your measurements, your projects or any analytics. Every calculation is done on your device and works offline.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: ["The app saves its own data in its private storage on your phone or tablet so it is there next time:"],
        points: [
          "Your projects: their names, the rooms in them, each room's shape, measurements and quantity, and the dates a project was created and last changed",
          "Your settings: the default measuring unit, the unit results are shown in, the currency for cost estimates, and your material defaults (waste allowance, ceiling height, paint coats and paint coverage)",
          "A count of how many times the app has been opened, used only to decide when a full-screen ad may be shown",
          "Your answer to Google's consent form, where one is shown, kept by Google's ad software on the device",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "The app does not ask for any permission while you use it. It has no access to your camera, microphone, location, contacts, photos or files.",
          "It declares only the standard install-time permissions that its features need: internet access and network state, used by the advertising service alone; the Android advertising ID permission, also for advertising; and vibration, for the short tap feedback on buttons.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Square Footage Calculator is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the app shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the app's Settings under Ad privacy choices (shown where consent applies).",
          "The app shows two kinds of ads. A banner can appear along the bottom edge of the Projects list, a project, the Materials screen and the Convert screen. A full-screen ad can appear after you save a room from the room editor, never during your first use of the app, never in the first two minutes of a session and at most once every four minutes. There are no ads on the Calculate screen or in the room editor, and no reward videos.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Sharing and copying a project",
        body: [
          "A project has Share summary and Copy summary buttons. They create a plain-text list of the project's rooms and totals. Share summary hands that text to the app you pick in Android's share sheet, and Copy summary puts it on your clipboard. Nothing is shared unless you press one of these buttons, and the text goes only where you send it.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "The app has no in-app purchases and no paid version. It never asks for or handles payment details. The prices you type into a cost estimate stay on the screen and are not sent anywhere.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the app's Settings",
          "Use the app offline: every feature works, and no ads are requested",
          "Delete a room or a project from the project's own screen, or all projects at once in Settings",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your data exists only on your device, deleting it is in your hands. Open Settings and choose Delete all projects to remove every project and room, or delete a single project from its own screen. To remove everything, including settings, clear the app's storage or uninstall the app. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Square Footage Calculator is a general-audience tool and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will help.",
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
      "The terms for using Square Footage Calculator: your licence to use the app, the limits of its estimates, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or use Square Footage Calculator. By using the app, you agree to them. If you do not agree, please do not use the app.",
    sections: [
      {
        heading: "Using the app",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and use Square Footage Calculator on devices you own or control. The app is free to download and free to use, with no account and nothing to buy. You may use it for your own home projects or in the course of your work.",
          "The app is a general-audience tool and is not directed at children under 13. If you are under the age of majority where you live, use it with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "Areas and estimates are a guide",
        body: [
          "The app works out areas from the measurements you type, so a result is only as accurate as those measurements. It does not measure anything itself.",
          "The flooring, tile, paint and cost figures are estimates based on rules of thumb: a waste allowance of 10%, a ceiling height of 8 feet, two coats of paint, 350 square feet of coverage per US gallon, 21 square feet taken off for each door and 15 for each window. You can change all of these, and you should set them to match your own products. Paint estimates cover walls only, not ceilings, trim or primer. Tile counts go by area and do not allow for grout lines or pattern layouts. Cost estimates cover the material price you enter and nothing else, such as tax, delivery, underlay or labour.",
          "Check product labels and measure again before you buy or cut anything. The app is not a substitute for a professional survey, quotation or advice.",
        ],
      },
      {
        heading: "Your projects",
        body: [
          "Projects and settings are stored on your device only. There is no cloud backup. If you delete a project, clear the app's storage, uninstall the app or change device, they are lost and cannot be restored by us.",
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
          "Use the app in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Square Footage Calculator, including its code, artwork, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to use the app; they do not transfer any ownership. The measurements and projects you enter remain yours.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The app is provided as it is. We work to keep it accurate and running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the app at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the app, including materials bought in the wrong quantity, wasted materials, project costs or the loss of saved projects. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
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
      "Help with Square Footage Calculator: measuring an L-shaped room, changing units, how the flooring and paint estimates work, and how to reach us.",
    intro: "Answers to the questions people ask most, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How do I measure an L-shaped room?",
        body: [
          "Choose L-shape. Enter the full length (A) and full width (B) as if the room were a complete rectangle, then the length (C) and width (D) of the missing corner. The app takes the corner away from the rectangle. The diagram labels each side with the same letter as its box. If the cut-out is larger than the room, the app asks you to check the cut-out size instead of showing a result.",
        ],
      },
      {
        heading: "How do I change the units?",
        body: [
          "Under the diagram, choose feet and inches, feet, inches, yards or metres. If you have already typed measurements, they are converted to the new unit, not read again as different numbers. To change the unit the calculator starts in, or the unit the result is shown in, open Settings. Results always list square feet, square yards, square metres and acres together.",
        ],
      },
      {
        heading: "How do I add several rooms together?",
        body: [
          "Enter a room on the Calculate tab and press Add to project, then give the room a name and pick a project or start a new one. You can also open a project and press Add room. For identical rooms, open the room and raise its quantity. The project shows the total for all its rooms.",
        ],
      },
      {
        heading: "How are flooring and tile worked out?",
        body: [
          "The app adds a waste allowance to the measured area (10% unless you change it) to give the area to buy. For flooring, enter the coverage of one box from the product label and the app rounds up to whole boxes. For tile, enter the tile size in inches and the app rounds up to whole tiles. Tile counts go by area and do not allow for grout lines or pattern layouts.",
        ],
      },
      {
        heading: "Why does the paint estimate ask for the total wall length?",
        body: [
          "Paint is worked out from the walls: total wall length times ceiling height, less 21 square feet for each door and 15 for each window, times the number of coats, divided by the coverage per gallon. For rectangles, L-shapes and circles the app fills in the wall length from the floor shape. For triangles and trapezoids it cannot know the sloping sides, so it asks you to add up the walls yourself. You can always change the figure, for example if some walls are not being painted. The result is in US gallons and covers walls only.",
        ],
      },
      {
        heading: "How do I change the currency or the default values?",
        body: [
          "Open Settings. Currency sets how cost estimates are written; prices are never converted between currencies. Material defaults sets the starting waste allowance, ceiling height, paint coats and paint coverage for new estimates, and Reset to standard values puts them back.",
        ],
      },
      {
        heading: "How do I send a project to someone?",
        body: [
          "Open the project and press Share summary to send a plain-text list of its rooms and totals through any app on your phone, or Copy summary to paste it somewhere yourself.",
        ],
      },
      {
        heading: "I lost my projects",
        body: [
          "Projects are saved on your device only; there is no account or cloud backup. They are erased if you uninstall the app, clear its storage, delete them, or move to a new device. We are unable to restore them, because we never receive a copy.",
        ],
      },
      {
        heading: "How do I delete my data?",
        body: [
          "Open Settings and choose Delete all projects, or open a single project and choose Delete project. To remove everything, including settings, clear the app's storage or uninstall the app. Everything the app stores lives on your device. See the Privacy Policy for the data Google's ad service handles.",
        ],
      },
    ],
  },

  project: {
    slug: SLUG,
    title: "Square Footage Calculator",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free, offline Android app that works out the area of rooms in five shapes, totals them into projects and estimates flooring, tile, paint and cost. Free with ads, and nothing to buy.",
    description:
      "An area calculator built with Expo and React Native for someone standing in a room with a tape measure. All of the maths lives in pure, unit-tested TypeScript, and projects are saved on the device with no account and no server.",
    image: cover.src,
    technologies: ["Expo", "React Native", "TypeScript", "NativeWind", "Reanimated", "Google AdMob"],
    liveUrl: `https://herdoydev.com/${SLUG}`,
    featured: false,
    overview:
      "Square Footage Calculator is for the moment before buying flooring, paint or tile: one hand on the tape measure, one on the phone. The Calculate screen keeps the result pinned at the top and updates it on every keystroke, in square feet with square yards, square metres and acres beside it. Five shapes cover most rooms (rectangle, L-shape, triangle, circle and trapezoid), and each has a labelled diagram drawn as a slab that tilts when dragged, so it is clear which side goes in which box. Lengths can be typed in feet and inches, feet, inches, yards or metres. Rooms are saved into named projects with quantities and a running total, and a project can be shared or copied as plain text. From any room or project, the Materials screen estimates flooring with waste and a box count, tile count, wall paint in gallons and cost, with every default editable and every result labelled as an estimate. There is a standalone area converter, a light and a dark theme that follow the phone, and nothing that needs a connection. The app is free and coming to Google Play, with ads kept away from the screens where measurements are typed.",
    features: [
      "Area for five shapes, each with a labelled diagram that updates with the measurements as they are typed",
      "Entry in feet and inches, feet, inches, yards or metres; switching unit converts what was typed",
      "Results in square feet, square yards, square metres and acres at once, plus the perimeter where the shape gives it",
      "Projects of named rooms with quantities, a running total, duplicate, rename and delete, and a plain-text summary to share or copy",
      "Estimates for flooring (waste and boxes), tile count, wall paint and cost in 12 currencies, with editable defaults",
      "Saved on the device and fully offline, in light and dark themes",
      "An identity built on a carpenter's square hugging a floor tile split into four units: a square, measured",
    ],
    challenges: [
      "Switching units must not change the room. If someone types 10 in the feet box and then taps metres, reading the 10 again as metres would silently make the room three times longer. Every length is stored and calculated in decimal feet, the unit only controls how it is shown, and changing unit re-expresses what was typed (10 ft becomes 3.048 m). Values are rounded for display only, never before they feed further maths.",
      "Counts of things to buy have to round up, and floating-point arithmetic makes that risky: 100 times 1.1 is 110.00000000000001 to a computer, which a plain round-up turns into six boxes of 22 sq ft when five are enough. Box, tile and gallon counts trim that noise before rounding up, and tests pin the cases down.",
      "Saved projects should survive bad data and future versions. Loading never throws: each room and project is validated on its own, so one unreadable room is dropped without losing the rest, and older saves are migrated to the current schema. Data written by a newer version of the app is copied to a backup key before anything overwrites it, and the user is warned. The storage code takes its key-value store as an argument, so all of this is tested against an in-memory fake.",
      "Ads had to pay for the app without getting between a person and a measurement. There are none on the Calculate screen or in the room editor. The banner sits outside the scrolling content and takes no space until an ad has loaded. The rule for the full-screen ad is a pure function with its own tests: only after a room is saved from the room editor, never on the first launch, not in the first two minutes of a session, at most once every four minutes, and only if one is already loaded.",
    ],
    results: [
      { label: "Shapes", value: "5" },
      { label: "Estimates", value: "4" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand artwork with two screens from the app",
      },
      ...shots,
    ],
  },
};
