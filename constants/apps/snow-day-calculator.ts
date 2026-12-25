import type { AppEntry } from "@/types/apps";

const DIR = "/projects/snow-day-calculator";

const cover = {
  src: `${DIR}/cover.jpg`,
  alt: "Snow Day Calculator artwork: the snowflake-in-a-dial logo and name on a night-blue sky, beside two result screens showing a 90% chance for Buffalo, NY and a 43% chance for Watertown, NY",
};

const shots = [
  {
    src: `${DIR}/estimate.jpg`,
    alt: "Three Snow Day Calculator screens: the home screen with ZIP code 14201 entered and Public school selected, the result for Buffalo, NY showing a 90% chance with a Lake Effect Snow Warning and a snow-by-hour chart, and the list of factors behind the number",
    caption: "Enter a ZIP code, get the chance for tomorrow, then see what the number is made of",
  },
  {
    src: `${DIR}/places.jpg`,
    alt: "The home screen with Recent places shortcuts for Meyers and Buffalo, a 43% Possible result for Watertown, NY, and the bottom of a result with the weekend notice, the school type switch and the disclaimer",
    caption: "Recent places, a result that could go either way, and the weekend notice with the school type switch",
  },
  {
    src: `${DIR}/method.jpg`,
    alt: "The About screen listing the formula's weights and the five chance bands, and the result and home screens in the dark theme",
    caption: "The whole formula is written out in the app, and every screen has a dark version",
  },
];

export const snowDayCalculator: AppEntry = {
  slug: "snow-day-calculator",
  name: "Snow Day Calculator",
  kind: "app",
  applicationCategory: "WeatherApplication",
  color: "teal",
  pageTitle: "Snow Day Calculator: School Closing Chance by ZIP",
  tagline:
    "The estimated chance that school is closed tomorrow and the day after, from the US National Weather Service forecast for your ZIP code. A free app for Android, coming to Google Play.",
  description:
    "Snow Day Calculator is a free Android app that turns the National Weather Service forecast for a US ZIP code into an estimated chance of a snow day, and shows its working.",
  icon: `${DIR}/icon.png`,
  cover,
  facts: [
    {
      title: "Tomorrow and the day after",
      text: "Enter a 5-digit US ZIP code and a school type. Each of the next two days gets a percentage from under 1% to 99%, in one of five bands from Very unlikely to Very likely. Saturdays and Sundays show No school.",
    },
    {
      title: "Shows its working",
      text: "Under each number is the list of what added or removed points: snowfall, timing, ice, temperature, wind chill, wind, region and school type, with an hour-by-hour snow chart. The full formula is on the About screen.",
    },
    {
      title: "Official forecast data",
      text: "Forecasts come from the US National Weather Service, and its winter warnings, watches and advisories are shown on the result. It is an estimate, not an official announcement: always check with your school or district.",
    },
    {
      title: "Free with ads",
      text: "No account, no sign-in and nothing to buy. A banner sits under the result and About screens, and a full-screen ad can appear when you leave a result, at most once every four minutes.",
    },
  ],
  how: {
    heading: "How it works",
    text: "Type the ZIP code of your school and pick public, private, rural or urban. The app looks up the area's coordinates in a table stored inside it, fetches the National Weather Service forecast for that point, and scores each school day from 6 PM the evening before to 3 PM that day. The result shows the percentage, any winter alert in effect, the snow expected hour by hour and the points each factor added. Your last five places are kept on the device, so a result can still open when the connection drops.",
  },
  shots,
  effective: "25 December 2026",

  privacy: {
    description:
      "What Snow Day Calculator stores on your device, what it sends to the US National Weather Service, what Google's ad service collects, and the choices you have.",
    intro:
      "This policy covers the Snow Day Calculator mobile app. In short: the app keeps your ZIP code, school type and recent forecasts on your own device and sends nothing to us. Two things leave your device: the approximate coordinates of the ZIP code area you ask about, which go to the US National Weather Service to fetch a forecast, and the data Google's advertising service collects in order to show ads.",
    sections: [
      {
        heading: "Who is responsible",
        body: [
          "Snow Day Calculator is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
        ],
      },
      {
        heading: "What we collect ourselves",
        body: [
          "Nothing. Snow Day Calculator has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts or photos, and the app does not send us your ZIP codes, your results or any analytics.",
        ],
      },
      {
        heading: "Permissions",
        body: [
          "The app does not ask for any permission that needs your approval. It does not use your device's location (GPS), camera, microphone, contacts, files or notifications. The place is taken only from the ZIP code you type.",
          "Like any app that goes online and shows ads, it uses internet access and, through Google's ad service, Android's advertising ID permission. Android grants these without a prompt.",
        ],
      },
      {
        heading: "What is stored on your device",
        body: ["The app saves its own data in its private storage on your phone or tablet:"],
        points: [
          "The last ZIP code and school type you used, so the app can reopen to your result",
          "The most recent forecast for up to five ZIP codes, with the place name and the time it was fetched, so results can be shown again quickly or when you are offline. These also appear as Recent places on the home screen",
          "Two counters used to limit full-screen ads: how many times the app has been opened and when the last full-screen ad was shown",
        ],
      },
      {
        heading: "Weather forecasts",
        body: [
          "The app turns your ZIP code into a location on your device, using a table of ZIP code areas from the US Census Bureau that is stored inside the app. No lookup service is contacted for this, and the ZIP code itself is not sent anywhere.",
          "To get the forecast, the app then contacts the US National Weather Service at api.weather.gov. It sends the latitude and longitude of the centre of that ZIP code area, rounded to two decimal places (roughly one kilometre), and then requests the forecast for the weather grid square the service names in reply. Each request carries a fixed app identifier (\"SnowDayCalculatorApp/1.0\") that is the same for every user. No account, device identifier, advertising ID or personal detail is included.",
          "As with any internet service, the National Weather Service can see the IP address the request comes from. It is a US government service with its own privacy policy at weather.gov/privacy. Snow Day Calculator is not affiliated with or endorsed by the National Weather Service.",
        ],
      },
      {
        heading: "Advertising",
        body: [
          "Snow Day Calculator is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
          "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the app shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time on the app's About screen under Ad privacy choices (shown where consent applies).",
          "The app shows two kinds of ads: a banner at the bottom of the result and About screens, and a full-screen ad that can appear when you leave a result. The full-screen ad never appears the first time the app is opened, in the first 45 seconds of a session or before you have seen a result, and is shown at most once every four minutes. There are no reward videos, and the home screen has no ads. The app asks Google for ads rated suitable for general audiences.",
          "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
        ],
      },
      {
        heading: "Sharing a result",
        body: [
          "The Share button on a result hands a short piece of text (the place and the estimated chances) to your device's share sheet. It goes only to the app you then choose, and nothing is sent to us.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Snow Day Calculator has no in-app purchases and no paid version. The app never asks for or handles payment details.",
        ],
      },
      {
        heading: "Your choices",
        points: [
          "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
          "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices on the app's About screen",
          "Use a nearby ZIP code instead of your own if you prefer: the estimate is for an area, not an address",
          "Remove everything the app has saved by clearing the app's storage or uninstalling it",
        ],
      },
      {
        heading: "Deleting your data",
        body: [
          "Because your data exists only on your device, deleting it is in your hands. The app has no reset button: to remove your saved ZIP code, school type, recent places and forecasts, clear the app's storage (on Android: Settings, Apps, Snow Day Calculator, Storage, Clear storage) or uninstall the app. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
        ],
      },
      {
        heading: "Children",
        body: [
          "Snow Day Calculator is a general-audience app and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will help.",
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
      "The terms for using Snow Day Calculator: your licence to use the app, what the estimate is and is not, advertising, and the limits of our responsibility.",
    intro:
      "These terms apply when you download or use Snow Day Calculator. By using the app, you agree to them. If you do not agree, please do not use the app.",
    sections: [
      {
        heading: "Using the app",
        body: [
          "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and use Snow Day Calculator on devices you own or control. The app is free to download and free to use.",
          "Snow Day Calculator is a general-audience app and is not directed at children under 13. If you are under the age of majority where you live, use it with the permission of a parent or guardian.",
        ],
      },
      {
        heading: "An estimate, not an announcement",
        body: [
          "The percentage the app shows is an estimate worked out from a public weather forecast. It is not an official announcement, and it is not a statement by any school, district or weather service. Always check with your school or district.",
          "The number comes from a simple, published formula with hand-picked weights. It is not a trained model and not a measure of accuracy. The app does not know your district's rules, past decisions, holidays, breaks, remaining snow days, road crews or remote-learning plans, and it does not predict delays or early dismissals. Forecasts change, so the estimate can change each time it is refreshed.",
          "Do not rely on the app for decisions about travel, safety, attendance, work or childcare. For weather hazards, follow the official warnings of the National Weather Service and your local authorities.",
        ],
      },
      {
        heading: "Weather data",
        body: [
          "Forecasts and winter alerts come from the US National Weather Service, and ZIP code locations from the US Census Bureau. The app covers US locations only. Snow Day Calculator is not affiliated with or endorsed by either agency. We do not control that data and cannot promise that it is complete, current or always available. Winter alerts are shown for information and may be incomplete: the official source is weather.gov.",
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
          "Present the app's estimate as an official closure announcement",
          "Use the app to send automated or excessive requests to the weather service",
          "Interfere with the ads or try to generate ad views or clicks artificially",
          "Use the app in any way that breaks the law",
        ],
      },
      {
        heading: "Ownership",
        body: [
          "Snow Day Calculator, including its code, design, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. Forecast data from the National Weather Service and ZIP code data from the Census Bureau are US government works and are not ours. These terms give you a licence to use the app; they do not transfer any ownership.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The app is provided as it is. We work to keep it running well, but we do not promise that its estimates will be right, that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the app at any time.",
        ],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, HerdoyDev is not liable for any loss arising from your use of the app or from relying on its estimates, including a missed school day, a wasted journey or any indirect or consequential loss. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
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
      "Help with Snow Day Calculator: how the estimate is worked out, why a ZIP code is not found, what the weekend notice means, and how to reach us.",
    intro: "Answers to the questions people ask most, and how to reach us if yours is not here.",
    sections: [
      {
        heading: "Contact us",
        body: [
          "Email contact@herdoydev.com. It helps if you include your device model, your Android version, the ZIP code you tried and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
        ],
      },
      {
        heading: "How do I get an estimate?",
        body: [
          "Type the 5-digit ZIP code of your school, choose public, private, rural or urban, and tap Calculate. You get a percentage for tomorrow and one for the day after. The app remembers your ZIP code and school type and reopens to your result next time, and your other recent ZIP codes appear as Recent places on the home screen.",
        ],
      },
      {
        heading: "How is the number worked out?",
        body: [
          "From the National Weather Service forecast for your area, between 6 PM the evening before and 3 PM on the school day. Points are added for expected snowfall, for snow that falls between midnight and 9 AM, for freezing rain or ice, for severe wind chill and for strong gusts with snow. Points are taken away when the morning is warm enough for melting. The total is then adjusted for how used to snow your region is and for the school type.",
          "Each result lists the points every factor added under What's behind the number, and the About screen (the i button) sets out every weight. The weights are hand-picked starting values, not a measure of accuracy.",
        ],
      },
      {
        heading: "Is this an official announcement?",
        body: [
          "No. It is an estimate from a public weather forecast. The app does not know your district's rules, holidays, remaining snow days or remote-learning plans, and it does not predict delays or early dismissals. Always check with your school or district.",
        ],
      },
      {
        heading: "Why does it say my ZIP code was not found?",
        body: [
          "The app uses the US Census Bureau's list of ZIP code areas, which covers the 50 states, Washington DC and Puerto Rico. ZIP codes used only for PO boxes or single buildings, and some military ZIP codes, are not in that list. Try a nearby ZIP code. If you see No forecast for this location, the National Weather Service does not publish a forecast for that point. The app works for US locations only.",
        ],
      },
      {
        heading: "Why does a day say No school (weekend)?",
        body: [
          "Saturdays and Sundays are not school days, so the app shows a notice instead of a percentage. Holidays and school breaks are not detected: on those days the app still shows a percentage as if school were open.",
        ],
      },
      {
        heading: "Why did the number change, or differ from another app?",
        body: [
          "Forecasts are updated through the day, and the estimate follows them. The app reuses a forecast for up to an hour: tap Refresh or pull down on the result to fetch a new one. It is worth checking in the evening and again early in the morning. Other apps use their own formulas and data, so their numbers will differ.",
        ],
      },
      {
        heading: "What is the alert box on my result?",
        body: [
          "It is an official National Weather Service winter warning, watch or advisory that is in effect for that day, such as a Winter Storm Warning. It is shown for information and is not part of the score. For the full text of an alert, see weather.gov.",
        ],
      },
      {
        heading: "It will not load, or says No connection",
        points: [
          "Check that you are online: a new forecast needs a connection",
          "Tap Try again. The National Weather Service is sometimes briefly unavailable",
          "If the app has a saved forecast that still covers the next two days, it shows that instead, with a note saying how old it is",
        ],
      },
      {
        heading: "How do I delete my data?",
        body: [
          "Everything the app stores lives on your device: your last ZIP code and school type, the forecasts for your five most recent ZIP codes, and two counters that limit ads. The app has no reset button. To remove it all, clear the app's storage (on Android: Settings, Apps, Snow Day Calculator, Storage, Clear storage) or uninstall the app. See the Privacy Policy for the data the weather service and Google's ad service handle.",
        ],
      },
    ],
  },

  project: {
    slug: "snow-day-calculator",
    title: "Snow Day Calculator",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free Android app that turns the US National Weather Service forecast for a ZIP code into an estimated chance of a snow day, and shows the points behind the number. Free with ads, and nothing to buy.",
    description:
      "A snow day predictor built with Expo and React Native. It has no backend: ZIP codes are resolved from a table bundled in the app, the forecast comes straight from the National Weather Service, and an open scoring formula turns it into a percentage for the next two school days.",
    image: cover.src,
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "NativeWind",
      "Reanimated",
      "National Weather Service API",
      "Google AdMob",
    ],
    liveUrl: "https://herdoydev.com/snow-day-calculator",
    featured: false,
    overview:
      "Snow Day Calculator answers one question for US students, parents and teachers: will school be closed tomorrow? The user enters a 5-digit ZIP code and a school type, and the app gives a percentage for tomorrow and the day after. The work went into making that number honest. It is a published formula, not a black box: each result lists the points added by snowfall, overnight timing, ice, temperature, wind chill, wind, region and school type, and the About screen prints every weight straight from the same object the scoring code uses, so the explanation cannot drift from the calculation. The app never shows 100%, calls itself an estimate on every screen and shows official National Weather Service winter alerts beside the number without folding them into it. There is no server. ZIP codes are resolved on the device from a bundled US Census table, the forecast comes directly from api.weather.gov, and the last five places are cached so a result still opens offline. The interface is a 'winter night glass' design in light and dark, with a glossy snow orb, a gauge that counts up and falling snow. The app has not yet been tested on a physical device and is coming to Google Play.",
    features: [
      "A percentage for tomorrow and the day after, from under 1% to 99%, in five named bands from Very unlikely to Very likely",
      "A factor list under each result showing the signed points from snowfall, timing, ice, temperature, wind chill, wind, region and school type",
      "An hour-by-hour snow chart for the scoring window, 6 PM to 3 PM",
      "Official National Weather Service winter warnings, watches and advisories shown on the result, kept out of the score",
      "ZIP lookup with no network call: 33,791 Census ZIP code areas bundled in the app",
      "Forecasts cached for the five most recent places, with recent-place shortcuts and a saved-forecast fallback when offline",
      "Four school types (public, private, rural, urban) that can be switched on the result without fetching again",
      "Light and dark themes, a reduced-motion mode and screen-reader labels on every control",
      "A brand identity built from the app's own objects: the snow orb from the home screen set inside the chance gauge from the result, filled to three quarters",
    ],
    challenges: [
      "The forecast endpoint most apps use has no snowfall amount or ice fields, and the score needs both. The app reads the National Weather Service's raw grid data instead, where every layer is a list of values with an ISO 8601 start and duration in its own unit. One function expands each value across the hours it covers, converts millimetres, degrees Celsius and kilometres per hour, and labels every hour in the place's local time. It is tested against a recorded response from the Buffalo forecast office.",
      "'Tomorrow' has to mean tomorrow at the school, not on the phone. A parent travelling in another time zone, or a phone with the wrong zone set, must still get the right day and the right overnight hours. The app takes the time zone the weather service reports for the place and works out local dates from a built-in table of US zones and daylight-saving rules, so nothing depends on the device's zone. The table is checked against the platform's own time zone data in tests, and the weekend check parses the date string directly.",
      "An estimate invites people to trust it more than they should. The scoring is a pure function whose weights live in one object, each step returns a factor whose points add up to the score, and the result is capped at 99 because nothing here is certain. The About screen renders its explanation from that same object. A worked example (six inches of overnight snow in Buffalo scores 75) is pinned in the tests along with the cap, the floor and the weekend rule.",
      "The National Weather Service gives no uptime promise and sometimes answers with a brief server error. Every request has a 12 second timeout and one retry, each failure maps to a typed error with its own message, and anything read from the network or from storage is treated as unknown until validated. If a fetch fails and a saved forecast still covers the next two days, the result is shown from it with its age; a damaged cache entry counts as missing.",
    ],
    results: [
      { label: "ZIP codes", value: "33,791" },
      { label: "Unit tests", value: "83" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: cover.src,
        alt: cover.alt,
        caption: "The brand artwork with two results captured from the live forecast on 24 December 2026",
      },
      {
        src: shots[0].src,
        alt: shots[0].alt,
        caption: "ZIP code in, a 90% chance for Buffalo out, and the points behind it",
      },
      {
        src: shots[1].src,
        alt: shots[1].alt,
        caption: "Recent places, a 43% result for Watertown, and the weekend notice with the school type switch",
      },
      {
        src: shots[2].src,
        alt: shots[2].alt,
        caption: "The formula written out on the About screen, and the dark theme",
      },
    ],
  },
};
