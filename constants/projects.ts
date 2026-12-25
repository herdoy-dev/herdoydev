import type { Project, ProjectCategory } from "@/types";
import { apps } from "@/constants/apps";

export const projectCategories: (ProjectCategory | "All")[] = [
  "All",
  "Web Apps",
  "Mobile Apps",
  "AI",
  "SaaS",
  "E-commerce",
];

export const projects: Project[] = [
  {
    slug: "velements",
    title: "Velements",
    client: "Velements",
    category: "Web Apps",
    year: "2026",
    summary:
      "A free motion graphics editor and library that runs in a browser tab: 1,635 editable animations, exported as MP4, transparent WebM or PNG sequences up to 8K.",
    description:
      "An editor and library of original motion graphics for video editors and stock footage sellers. Pick a preset, change the text, colours, fonts and timing, and render the clip on your own machine with no account and no watermark.",
    image: "/projects/velements/cover.jpg",
    technologies: [
      "Next.js",
      "React",
      "Canvas",
      "WebCodecs",
      "MP4",
      "WebM (alpha)",
      "Nginx",
    ],
    liveUrl: "https://velements.store/",
    featured: true,
    overview:
      "Most video editors need a lower third, a logo reveal or an animated chart far more often than they need a motion design tool. Velements is a library of 1,635 original animations across 70 categories, each one opened in an editor that runs entirely in the browser. You retype the text, pick a font, set colours and background, change duration and easing, choose one of four aspect ratios, and export an MP4, a WebM with a real alpha channel or a PNG sequence at up to 8K. The decision the whole product rests on is that every animation is written as code and drawn live on a canvas, and that preview and export both happen on the visitor's own machine through WebCodecs. Nothing the user types or uploads is sent to a server, there is no account, and the clips come with a free, perpetual commercial licence that allows client work and resale on stock marketplaces.",
    features: [
      "1,635 editable animations in 70 categories, grouped into eight families from text and titles to data charts and transitions",
      "An in-browser editor with live preview: text, font, weight, size, colours, background, duration and easing",
      "Export as MP4, transparent WebM or PNG sequence at 720p, 1080p, 4K or 8K, with no watermark",
      "Four aspect ratios for every preset: 16:9, 9:16, 1:1 and 4:5",
      "A timeline with text and logo, background and audio tracks for building a clip around a preset",
      "Collections for YouTube, social media, finance and business, e-commerce, podcasts and streaming",
      "A free, perpetual commercial licence that covers client work and selling the rendered clip",
    ],
    challenges: [
      "Rendering had to happen on the visitor's machine. Preview and export both run in the browser through WebCodecs, so text, logos and images are never uploaded. That choice is what makes the product free to run at any volume: a render costs the server nothing, so there is no quota to meter and no reason to ask for an account.",
      "A library this size could not be a pile of video files. Every preset is written as code and drawn on a canvas, which is why one animation can be retyped, recoloured, retimed and reframed for four aspect ratios instead of shipping as a fixed clip per variation. It also keeps the catalogue original: no template packs and no third-party logos.",
      "The licence had to be simple enough to trust. Stock sellers need to know they can upload what they export, so the terms are stated plainly: worldwide, perpetual and royalty-free, client work and stock marketplaces allowed, and the only things held back are reselling the presets or the editor themselves and claiming exclusive rights over a clip.",
      "Free still has to be paid for. Some pages carry Google AdSense to cover hosting, and the site says so on its About page. There is no tracking pixel and no analytics script of its own, only anonymous counts of visits per country and downloads per day.",
    ],
    results: [
      { label: "Editable animations", value: "1,635" },
      { label: "Categories", value: "70" },
      { label: "Max export", value: "8K" },
    ],
    screenshots: [
      {
        src: "/projects/velements/cover.jpg",
        alt: "Velements landing hero reading 'Editable motion graphics. Right in your browser.' with Start Free and Browse the library buttons",
        caption: "The whole offer in the hero: free, no sign-up, up to 8K, no watermark",
      },
      {
        src: "/projects/velements/editor.jpg",
        alt: "Velements editor with a Word Slide Up text animation in the preview, a customise panel for text, font and colours on the left, and a timeline below",
        caption: "The editor: controls on the left, live preview in the middle, timeline underneath",
      },
      {
        src: "/projects/velements/library.jpg",
        alt: "Velements library page headed '1635 editable animations' with collection chips, a search field and category filters",
        caption: "The library, searchable across 70 categories and six collections",
      },
      {
        src: "/projects/velements/how-it-works.jpg",
        alt: "Landing page steps showing Customize it and Export cards with format, aspect ratio and resolution options",
        caption: "Choose, customise, export: the three steps the product is built around",
      },
      {
        src: "/projects/velements/controls.jpg",
        alt: "Editor illustration with colour sliders, an aspect ratio panel, export format and resolution controls and an easing curve",
        caption: "Colour, aspect ratio, format, resolution and easing, all editable per clip",
      },
      {
        src: "/projects/velements/about.jpg",
        alt: "Velements About page headed 'An animation studio that fits in a browser tab'",
        caption: "The About page explains how the library is made and how the site is paid for",
      },
    ],
  },
  {
    slug: "toolsgun",
    title: "toolsgun",
    client: "toolsgun",
    category: "Web Apps",
    year: "2026",
    summary:
      "376 free online tools in 20 categories, from PDF and image editing to calculators and developer utilities, that run in the browser with no account.",
    description:
      "A collection of small, single-purpose tools for everyday jobs: compress a PDF, resize an image, count words, work out a percentage. Almost every tool processes files on the visitor's own device, so nothing is uploaded.",
    image: "/projects/toolsgun/cover.jpg",
    technologies: ["Next.js", "React", "Cloudflare", "Web APIs", "AI features"],
    liveUrl: "https://toolsgun.com/",
    featured: true,
    overview:
      "Small jobs should not need an account. toolsgun is a collection of 376 free tools across 20 categories: images, PDF, text, developer utilities, calculators, science, medical, business, security, media and more. You open a tool, give it a file or some text, and the result appears on the same page, ready to copy or save. The rule the site is built on is that almost every tool works on your own device, inside the browser, so files and text are not uploaded. The few features that do need a server, such as the AI tools, live prices and DNS lookup, are listed on the privacy page and carry a daily limit. There is no paid plan, no sign-up, no watermark and no adverts, and the tools work on a phone, a tablet or a computer.",
    features: [
      "376 tools in 20 categories, with one search box and a keyboard shortcut across all of them",
      "On-device processing: files and text stay in the browser for almost every tool",
      "A 14-tool PDF suite covering merge, split, organise, crop, compress, unlock, edit and conversion",
      "28 image tools including resize, convert, compress, background removal and an AI upscaler",
      "66 calculators with worked examples and published formulas, plus 12 clinical calculators",
      "26 developer tools such as a JWT decoder, regex tester, diff checker and SQL formatter",
      "AI-backed writing and image tools with a daily limit instead of a paywall",
    ],
    challenges: [
      "The privacy claim had to be true for the heavy tools, not only the easy ones. Compress PDF takes a file of up to 100 MB and re-encodes its images in the browser, with Light, Balanced and Strong presets or a custom setting from 50 to 300 ppi and quality 10 to 95. Doing that on the device is what lets the page say that files stay there and nothing is uploaded.",
      "A calculator is only useful if the number is right. Calculators cite the published formula they use and show a worked example, and automated tests check those figures each time the site is built, so a change to one tool cannot quietly break another's arithmetic.",
      "Honesty about the exceptions. A few features cannot run on the device: AI tools, live prices and DNS lookup need a server. Rather than blur the line, the site names them on its privacy page and gives them a daily limit, and the medical calculators carry their own disclaimer.",
      "Hundreds of tools still have to be findable. Every tool has its own page under one URL pattern, every category has an index, and a tool can sit in more than one category, which is why the per-category counts add up to more than the 376 unique tools.",
    ],
    results: [
      { label: "Tools", value: "376" },
      { label: "Categories", value: "20" },
      { label: "Accounts needed", value: "0" },
    ],
    screenshots: [
      {
        src: "/projects/toolsgun/cover.jpg",
        alt: "toolsgun homepage reading 'Free online tools, no account needed' with a search box, a stats row showing 376 tools and 20 categories, and a category grid",
        caption: "The homepage: search first, then the numbers, then every category",
      },
      {
        src: "/projects/toolsgun/pdf-category.jpg",
        alt: "toolsgun PDF tools page listing Merge PDF, Organize PDF, Split PDF, Compress PDF, PDF Editor, PDF to Word and other tools",
        caption: "A category index: the 14 PDF tools, each with a one-line description",
      },
      {
        src: "/projects/toolsgun/compress-pdf.jpg",
        alt: "Compress PDF tool with a drop zone, a Choose file button and a note that files stay on your device",
        caption: "Compress PDF: one drop zone, and the privacy note right under the button",
      },
      {
        src: "/projects/toolsgun/word-counter.jpg",
        alt: "Word Counter tool with a text area and live counts for words, characters, sentences, paragraphs, reading time and speaking time",
        caption: "Word Counter: the text on the left, every count live on the right",
      },
      {
        src: "/projects/toolsgun/all-tools.jpg",
        alt: "toolsgun full tool index showing the Images, PDF and Data sections with tool names in four columns",
        caption: "The full index, so any tool is one scroll or one search away",
      },
      {
        src: "/projects/toolsgun/about.jpg",
        alt: "About toolsgun page stating that Md Herdoy Almamun builds and runs the site, with a table of contents",
        caption: "The About page: who builds it, how tools are made and how it is paid for",
      },
    ],
  },
  {
    slug: "hue-sort",
    title: "Hue Sort",
    client: "HerdoyDev",
    category: "Mobile Apps",
    year: "2026",
    summary:
      "A free colour-sorting puzzle game for Android with 300 levels, 30 ball themes and 30 animated backgrounds, drawn entirely in code. Free with ads, and nothing to buy.",
    description:
      "A ball-sort puzzle built with Expo and React Native. Every ball, background, icon and sound is generated by code, so the game ships without a single image asset for its themes, and its two currencies are earned, never sold.",
    image: "/projects/hue-sort/cover.jpg",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "Reanimated",
      "Google AdMob",
      "EAS Build",
    ],
    liveUrl: "https://herdoydev.com/hue-sort",
    featured: true,
    overview:
      "Hue Sort is a ball-sort puzzle: mixed balls in glass tubes, one tap to lift and one to drop, solved when every tube holds one colour. The genre is crowded, so the work went into how it looks, feels and treats the player. The whole game is drawn in code. Thirty ball themes, from jelly and cut gems to ghosts and fruit sealed in glass, are built from layered gradients on one fixed nine-colour palette, so two colours can never be mistaken for each other whatever the theme does to them. Thirty animated backgrounds, such as a lamplit cabin in the snow or a ringed planet with orbiting moons, are data files rendered by a small scene engine on a single shared clock. The interface comes in a Day and a Night version of the same teal cartoon style, with inked outlines, hard drop shadows and jelly buttons. There are no in-app purchases: coins are earned by playing and gems only by choosing to watch a reward video, with a daily limit.",
    features: [
      "300 levels (150 campaign, 150 Adventure) chosen from a bank of generated boards, each verified by a solver and ordered so every level is harder than the last",
      "30 ball themes drawn as lit 3D spheres, all on one palette of nine colours chosen to stay distinct",
      "30 animated backgrounds described as data and rendered by a scene engine, with no image files",
      "Glass tubes with a rolled lip, cylinder shading and reflections drawn over the balls",
      "A two-currency economy with no purchases: coins from play, gems from optional reward videos, capped at eight a day",
      "Day and Night versions of one cartoon interface, following the phone or set by the player",
      "Daily puzzle, missions, a lucky spin, achievements and a 30-tier season track",
    ],
    challenges: [
      "Thirty scenic backgrounds must never make the puzzle harder to read. The first versions put a cabin, a planet or a sun directly behind the tubes. The fix was structural rather than per theme: the renderer squeezes anything that stands on the ground into the strip between the board and the bottom buttons, sky objects are kept to the band above the board, and every tube gets a frosted backing and a firm rim. All 31 backgrounds were then checked under a full two-row board.",
      "Colour is the whole game, so themes cannot be allowed to blur it. Early pastel themes had neighbouring balls that looked alike. Every theme now uses the same nine colours, separated in brightness as well as hue (lime against dark teal, sky blue against deep violet, hot pink against pure red, plus white), and a test confirms that no theme has two slots that match.",
      "An economy with nothing for sale still has to be fair and hard to break. The rules live in one module and are enforced in the game's reducer, not the interface: a purchase cannot overdraw, charge twice or grant ownership for free, and the daily gem limit holds however many times the grant is called. A test run plays real levels to earn coins, buys themes with them, throws 20,000 random shop actions at the state and loads deliberately damaged saves.",
      "What works in a browser preview can fail on a phone. The win screen's medal and stars first used true 3D rotation, which iOS draws half hidden behind neighbouring views, and the confetti sat under the dimming layer. The flips were rebuilt as flat coin spins, where the width follows the cosine of the turn, and the confetti moved above the dim.",
    ],
    results: [
      { label: "Levels", value: "300" },
      { label: "Themes", value: "60" },
      { label: "Purchases", value: "0" },
    ],
    screenshots: [
      {
        src: "/projects/hue-sort/cover.jpg",
        alt: "Hue Sort artwork: the rainbow jelly logo beside three glass tubes of coloured balls on a teal sky with green hills",
        caption: "The store artwork, drawn by a script in the same style as the game",
      },
      {
        src: "/projects/hue-sort/gameplay.jpg",
        alt: "Three Hue Sort screens: the home screen with the jelly logo and Play button, a level with eight glass tubes, and the Level Clear screen with a gold medal and three stars",
        caption: "Home, a level in play, and the win screen",
      },
      {
        src: "/projects/hue-sort/scenes.jpg",
        alt: "Three levels on different backgrounds: a ringed planet with gem balls, a sunset over the sea with fruit balls, and a pink cloud sea with smiling jelly balls",
        caption: "One puzzle, three backgrounds and three ball themes",
      },
      {
        src: "/projects/hue-sort/themes.jpg",
        alt: "The Ball Themes list with coin prices, the Backgrounds grid with live previews, and a level played over a snowy cabin scene with ghost balls",
        caption: "Theme shop: each background previews live with the player's own balls on it",
      },
    ],
  },
  {
    slug: "logitatlas",
    title: "LogitAtlas",
    client: "LogitAtlas",
    category: "SaaS",
    year: "2026",
    summary:
      "A B2B data marketplace where companies license the operational data they already hold to AI teams, negotiate in the app and get paid through Stripe escrow.",
    description:
      "A two-sided marketplace for company data: sellers list corpora and agent environments, buyers bid and negotiate, and every order is paid into escrow and released on delivery.",
    image: "/projects/logitatlas/cover.jpg",
    technologies: [
      "Next.js",
      "React",
      "Stripe",
      "Stripe Connect",
      "DigitalOcean",
      "R2 file storage",
      "Resend",
      "AES-256-GCM",
    ],
    liveUrl: "https://logitatlas.com/",
    featured: true,
    overview:
      "Companies sit on support conversations, transaction history, documents and telemetry that AI teams want to license, and neither side has a safe way to do the deal. LogitAtlas is a B2B data marketplace built around that gap. A seller lists a dataset and its licence terms for free, a buyer messages them and places a bid, and once a price is agreed the buyer pays by card into Stripe escrow. The data is then delivered in one of three ways, and the money is released when the buyer confirms or when the 72-hour review window closes. The platform takes a 10% commission from the seller on completed orders and adds no fee for the buyer. Listings come in two kinds: corpora, and environments such as agent gyms, graded task sets and held-out benchmarks. Sellers keep ownership of their data throughout, and the platform never resells it or trains on it. LogitAtlas was founded by Abhishek Dodda; I worked on the engineering.",
    features: [
      "Marketplace search by sector, source systems, team size, country and keyword",
      "Two listing types: corpora and agent environments, plus a request-data board for buyers",
      "In-app negotiation: message the seller, place a bid, counter or accept",
      "Stripe escrow on every order, released on buyer confirmation or after a 72-hour review window",
      "Three delivery modes: secure file transfer with signed expiring URLs and checksums, a seller-hosted link revealed after payment, or scoped API credentials",
      "Payouts to the seller's Stripe Connect account, with a payout calculator on the pricing page",
      "Company workspaces with owner, admin and member roles, and an audit log of bids, orders and payouts",
    ],
    challenges: [
      "Neither side will go first. A buyer will not pay before seeing the data, and a seller will not hand it over before being paid. Escrow resolves it: the buyer's payment is held in Stripe until delivery, then released when the buyer confirms or automatically once the 72-hour review window passes. If the buyer disputes the delivery, a person reviews it.",
      "Delivery is not one thing. Some sellers can upload files, some host the data themselves, and some can only grant API access. So an order supports three modes: files in object storage served through signed, expiring URLs with checksums; an external link that is revealed only after payment; and API credentials that are encrypted at rest with AES-256-GCM and can be rotated or revoked.",
      "Card data must never touch the application. Card details are entered into Stripe's own fields, every webhook is checked against Stripe's signature before it changes an order, and payouts go only to a Stripe Connect account that has passed Stripe's verification.",
      "A marketplace for private data has to be explicit about personal data. Each listing states a personal-data level and the de-identification method used, sellers are responsible for removing or de-identifying personal data before listing, and sample listings are clearly labelled as samples so a browsing buyer is never misled.",
    ],
    results: [
      { label: "Listing fee", value: "$0" },
      { label: "Seller commission", value: "10%" },
      { label: "Escrow review window", value: "72h" },
    ],
    screenshots: [
      {
        src: "/projects/logitatlas/cover.jpg",
        alt: "LogitAtlas homepage hero reading 'Monetize the data you already have' above four steps: List, Negotiate, Escrow, Get paid",
        caption: "The homepage: the pitch, then the four steps of a deal",
      },
      {
        src: "/projects/logitatlas/marketplace.jpg",
        alt: "LogitAtlas marketplace page headed 'Company data, ready to license' with sector, stack, team size and keyword search and a row of daily picks",
        caption: "The marketplace: search by sector, source stack and team size",
      },
      {
        src: "/projects/logitatlas/listing.jpg",
        alt: "A sample listing for fleet telemetry snapshots showing volume, time span, company profile, availability and the seller's estimate",
        caption: "A listing page, with sample listings labelled as samples",
      },
      {
        src: "/projects/logitatlas/how-it-works.jpg",
        alt: "How it works page headed 'From first listing to final payout' with the first of five steps",
        caption: "How it works: five steps from discovery to payout, in one thread",
      },
      {
        src: "/projects/logitatlas/pricing.jpg",
        alt: "Pricing page headed 'Free to list. One commission when a deal completes.'",
        caption: "Pricing: free to list, 10% from the seller when an order completes",
      },
      {
        src: "/projects/logitatlas/security.jpg",
        alt: "Security page headed 'How payments, data and accounts are protected' with cards for escrow, encrypted credentials and role-based access",
        caption: "Security: escrow, encrypted credentials and role-based access",
      },
    ],
  },
  {
    slug: "chatapp",
    title: "ChatApp",
    client: "ChatApp",
    category: "AI",
    year: "2026",
    summary:
      "A messaging platform where the people you talk to and the AI you talk to share one inbox \u2014 across a web app, a React Native app and one real-time backend.",
    description:
      "Direct and group messaging, four AI assistants, eleven character bots, WebRTC calls, LiveKit meetings and a personal AI drive, served to web and mobile from a single Bun API.",
    image: "/projects/chatapp/cover.jpg",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Zustand",
      "TanStack Query",
      "Bun",
      "Prisma",
      "PostgreSQL",
      "WebSockets",
      "WebRTC",
      "LiveKit",
      "Expo",
      "React Native",
      "OpenAI",
      "Gemini",
      "OpenRouter",
    ],
    liveUrl: "https://chat.herdoydev.com/",
    featured: true,
    overview:
      "Most chat products treat AI as a bolt-on: a separate tab, a separate app, a separate mental model. ChatApp puts a conversation with a person and a conversation with a model in the same list, opened the same way, backed by the same message table. Five conversation types \u2014 direct, group, assistant, character and multi-bot \u2014 flow through one schema, so read receipts, typing indicators, replies, mentions and media behave identically whether the other side is a friend or GPT-4o-mini. Around that sit voice and video calls over WebRTC, LiveKit-backed meetings with waiting rooms and breakout rooms, and a personal AI drive that saves any answer worth keeping. The backend is plain Bun.serve \u2014 no Express \u2014 with a strict handlers \u2192 services \u2192 repositories layering over Prisma, and it serves the Next.js web client and an Expo React Native client from the same contract.",
    features: [
      "Direct, group, assistant, character and multi-bot conversations in one inbox",
      "Four AI assistants (OpenAI, Gemini, DeepSeek, Grok) and eleven character bots with their own personalities",
      "One WebSocket carries messages, presence, typing, call signalling and meeting events",
      "WebRTC voice and video calls, with call history written back into the thread",
      "LiveKit meetings with invite codes, waiting rooms, breakout rooms and hand raise",
      "AI drive that saves any model response as a durable, searchable record",
      "Message enhancement \u2014 rewrite a draft as professional, casual, funny or grammar-fixed before sending",
      "Seven colour themes, in light and dark, shared by the marketing site and the app",
    ],
    challenges: [
      "Three clients had to agree on one contract. The web app and the React Native app both mirror the server\u2019s response shapes by hand, so a change to a payload is a change in three repositories \u2014 the discipline that keeps it honest is that the server owns one shared Prisma field list, and every endpoint that exposes a user selects from it rather than hand-picking columns.",
      "AI providers do not agree on anything. A single dispatch keyed on the conversation\u2019s provider slug routes to OpenAI, Gemini or OpenRouter, and the eleven characters reuse the OpenAI path with a personality prompt instead of getting a code path each \u2014 an unknown slug falls through to the character branch rather than erroring, so adding a character is a data change, not a deployment.",
      "A chat pane is a fixed shell wrapped around exactly one scrolling region, and the browser is happy to break that. The message list, the composer and the header live in a grid whose column is explicitly minmax(0, 1fr): left implicit, the column tracks the header\u2019s nowrap width and quietly pushes the send button off a phone screen while everything still measures fine on a desktop.",
      "Real-time state is easy to fragment into a socket per feature. Everything \u2014 new messages, presence, typing, incoming calls, participants joining a meeting \u2014 travels over one authenticated WebSocket with a typed event union, so a client subscribes once and the reconnect story is written once.",
    ],
    results: [
      { label: "AI personas", value: "15" },
      { label: "API routes", value: "93" },
      { label: "Data models", value: "24" },
    ],
    screenshots: [
      {
        src: "/projects/chatapp/cover.jpg",
        alt: "ChatApp landing hero reading 'One app for every conversation'",
        caption: "The pitch: people, AI, calls and storage in one app",
      },
      {
        src: "/projects/chatapp/discovery.jpg",
        alt: "Signed-in app showing the chat list beside a discovery pane listing four AI assistants and eleven characters",
        caption: "An empty pane offers assistants and characters, not a placeholder",
      },
      {
        src: "/projects/chatapp/character-chat.jpg",
        alt: "Conversation with the Isaac Newton character bot answering a question about gravity in character",
        caption: "Character bots \u2014 one provider path, eleven personalities",
      },
      {
        src: "/projects/chatapp/assistant-chat.jpg",
        alt: "Conversation with ChatGPT showing an OpenAI provider badge in the chat header",
        caption: "Assistants carry a provider badge; characters deliberately do not",
      },
      {
        src: "/projects/chatapp/ai-bots.jpg",
        alt: "Landing page grid describing AI assistants, character bots, multi-bot conversations, group bot integration, message enhancement and in-call AI chat",
        caption: "The AI surface, feature by feature",
      },
      {
        src: "/projects/chatapp/meetings.jpg",
        alt: "Landing page meetings section listing voice and video calls, invite codes, waiting rooms, breakout rooms and call history",
        caption: "Calls over WebRTC, meetings over LiveKit",
      },
      {
        src: "/projects/chatapp/platform-parity.jpg",
        alt: "Feature parity table comparing which features are available on web and on mobile",
        caption: "Parity published honestly \u2014 web-only features marked as such",
      },
      {
        src: "/projects/chatapp/themes.jpg",
        alt: "Appearance settings with light, dark and system modes and seven theme colours",
        caption: "One theme system reskins the app and the marketing site together",
      },
    ],
  },
  {
    slug: "stockseo-studio",
    title: "StockSEO Studio",
    client: "StockSEO Studio",
    category: "SaaS",
    year: "2026",
    summary:
      "Nineteen browser-side tools that carry a microstock contributor from keyword research to a marketplace-ready upload, with every AI call on their own API key.",
    description:
      "A tool suite for stock photographers and illustrators: research, generate, check, keyword, package and track, with every model call made from the browser against the user's own key.",
    image: "/projects/stockseo-studio/cover.jpg",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Firebase Auth",
      "Firestore",
      "IndexedDB",
      "Gemini",
      "OpenAI",
      "Claude",
      "OpenRouter",
    ],
    liveUrl: "https://seo.herdoydev.com/",
    featured: true,
    overview:
      "Microstock contributors lose their day to metadata: a folder of images has to become titles, ranked keywords, descriptions and categories in whatever CSV shape each marketplace accepts. StockSEO Studio is nineteen tools covering that whole loop in five stages. Research: Keyword Research, Gap Finder and Season Planner decide what to shoot. Create: Prompt Studio, the Image Generator, Image to Prompt and Pipelines make it. Prepare: Upscaler, Background Remover, Vectorizer, Reject Check, File Prep, Metadata Embedder, Image Converter and Image Compressor get the files ready. Describe: Image SEO and the Blog SEO Checker write the metadata. Submit: Submissions and Earnings show what it earned. The local tools are free, and a subscription unlocks the paid AI tools. The architectural decision the whole product rests on is that nothing runs on our server. Images and API keys stay in the browser, every model call goes straight from the user's tab to Gemini, OpenAI, Claude or OpenRouter with their own key, and the subscription unlocks tools rather than reselling inference. Firebase holds only auth, subscription state and the durable records — submissions, earnings and the asset library.",
    features: [
      "Nineteen tools in five stages, driven by a single registry; local tools free, paid AI tools behind one subscription",
      "Bring-your-own-key across four AI providers — nothing routes through us",
      "Batch a whole folder into titles, ranked keywords, descriptions and categories",
      "CSV and JSON export shaped for Adobe Stock, Shutterstock, Freepik, Dreamstime, 123RF and Vecteezy",
      "Tools hand work to each other over an IndexedDB asset tray and prompt queue",
      "Pipelines runs the entire chain unattended on a folder and returns one ZIP",
      "Earnings pairs a sales report back to the keywords each file went out with",
    ],
    challenges: [
      "The tools had to be a pipeline, not a menu. Two client-side carriers do it: an IndexedDB asset tray that moves generated images between tools with their metadata attached, and a one-shot prompt queue from Prompt Studio into the Image Generator. Pipelines then owns no logic of its own — it imports the other tools' libraries and calls them in order, so a pipeline run and a manual run can never disagree about what a good title looks like.",
      "Nobody publishes what image buyers actually search for. Rather than invent a number, every research signal names its source and carries a direct-vs-proxy flag, and proxies are rendered with the caveat attached. Two findings came out of measuring rather than assuming: Openverse clamps result counts to 240 for anonymous callers, so every term looks identically crowded, and Commons queries must be phrase-quoted — unquoted, “remote work” reports four million hits where the quoted form reports 254.",
      "Nineteen tools would normally mean nineteen places to update. A single registry file is the source of truth: the landing grid, /tools/[slug], the footer, the dashboard nav and hub, and the admin free-run settings all read from it, so shipping a tool means a folder, a registry entry and a page.",
      "Access control runs in the browser, which means it is a UX gate and not a security boundary. Firestore rules are what actually protect data, and metering is deliberately bypassable — generation runs on the user's own key, so gating it harder would cost us nothing to enforce and everything in friction.",
    ],
    results: [
      { label: "Tools", value: "19" },
      { label: "AI providers", value: "4" },
      { label: "Marketplace formats", value: "6" },
    ],
    screenshots: [
      {
        src: "/projects/stockseo-studio/cover.jpg",
        alt: "StockSEO Studio landing hero reading 'Make the work. Skip the busywork.' with an Open your studio button",
        caption: "The landing hero: the promise in two lines",
      },
      {
        src: "/projects/stockseo-studio/toolkit.jpg",
        alt: "Tools page with cards for Keyword Research, Gap Finder, Season Planner, Image SEO, Blog SEO Checker and Image Generator",
        caption: "The tools index: one registry renders every card",
      },
      {
        src: "/projects/stockseo-studio/image-seo.jpg",
        alt: "Image SEO tool page describing batch titles, ranked keywords, marketplace-ready CSV and JSON export, and an API key that never leaves the browser",
        caption: "Image SEO: a whole folder in one pass, on your own key",
      },
      {
        src: "/projects/stockseo-studio/keyword-research.jpg",
        alt: "Keyword Research tool page explaining that open sources are proxies and are labelled as such",
        caption: "Research: every source named, proxies labelled as proxies",
      },
      {
        src: "/projects/stockseo-studio/pipelines.jpg",
        alt: "Pipelines tool page describing generate, check, keyword and prepare chained on a whole batch",
        caption: "Pipelines: the whole loop, unattended, on a folder",
      },
      {
        src: "/projects/stockseo-studio/pricing.jpg",
        alt: "Pricing page headed 'One price, every tool' with a free plan and an all-access subscription",
        caption: "Pricing: no per-image fee, because the model runs on your key",
      },
    ],
  },
  {
    slug: "mystic-arcana",
    title: "Mystic Arcana",
    client: "Mystic Arcana",
    category: "SaaS",
    year: "2025",
    summary:
      "A tarot platform pairing a free daily draw with AI-guided premium spreads, live reader consultations, and a storefront.",
    description:
      "A four-surface tarot product — free readings, paid AI spreads, live one-to-one consultations, and an e-commerce emporium — under a single midnight-sky design system.",
    image: "/projects/mystic-arcana/cover.jpg",
    technologies: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "shadcn/ui",
      "TanStack Query",
      "Node.js",
      "REST API",
    ],
    liveUrl: "https://peaceful-salamander-36b338.netlify.app/",
    featured: true,
    overview:
      "Mystic Arcana turns a 78-card Rider–Waite deck into a full product. A visitor can pull a free card with no account at all, step up to an AI-interpreted three-card or Celtic Cross spread, book a live chat consultation billed by the minute, or buy decks and ritual tools from the emporium. I built the App Router frontend and wired it to a separate Node REST API — auth, readings, readers, cart, and orders — and designed the whole occult-luxe visual language: midnight gradients, drifting starfield, gold leaf accents, and a serif display face that makes the interface feel like an object rather than a dashboard.",
    features: [
      "Free single-card draw with no sign-up required",
      "AI-guided three-card and Celtic Cross spreads ($4.99 / $14.99)",
      "Live one-to-one reader consultations, billed by the minute",
      "Tarot emporium with cart and order history",
      "Authenticated dashboard for readings, consultations, and orders",
      "Animated starfield hero with layered, parallaxed tarot cards",
    ],
    challenges: [
      "Four very different surfaces — free draw, paid spreads, live chat, storefront — had to feel like one product. A single token layer (Tailwind v4 + oklch) and a shared card/section vocabulary keep the ritual tone intact from the hero all the way to checkout.",
      "The free draw is the top of the funnel, so it cannot be gated. Readings are anonymous until a visitor chooses to sign in, and the premium spreads swap their CTA to a sign-in prompt instead of hiding behind a wall.",
      "Client-side data comes from a separate Node API on another origin. TanStack Query handles caching, loading skeletons, and retries, and every list renders a designed empty state so the page still reads well when the API is cold.",
    ],
    results: [
      { label: "Card deck", value: "78" },
      { label: "Reading modes", value: "3" },
      { label: "Product surfaces", value: "4" },
    ],
    screenshots: [
      {
        src: "/projects/mystic-arcana/cover.jpg",
        alt: "Mystic Arcana homepage hero with floating tarot cards over a starfield",
        caption: "Hero — layered tarot cards over an animated starfield",
      },
      {
        src: "/projects/mystic-arcana/free-draw.jpg",
        alt: "Free single-card draw screen with an optional question field",
        caption: "Free draw — no account, one question, one card",
      },
      {
        src: "/projects/mystic-arcana/spreads.jpg",
        alt: "Spread selection screen showing Single Card, Three Card and Celtic Cross tiers",
        caption: "Spread picker — free tier beside two premium spreads",
      },
      {
        src: "/projects/mystic-arcana/pricing.jpg",
        alt: "Pricing cards for the single card, three card and Celtic Cross readings",
        caption: "Pricing — depth as the upgrade axis, not features",
      },
      {
        src: "/projects/mystic-arcana/features.jpg",
        alt: "Feature grid describing the free draw, AI spreads, live consultations and store",
        caption: "The four surfaces of the product, in one grid",
      },
      {
        src: "/projects/mystic-arcana/testimonials.jpg",
        alt: "Testimonial cards and a closing call to action offering a free card",
        caption: "Social proof into the free-card CTA",
      },
    ],
  },
  {
    slug: "complyremit",
    title: "ComplyRemit",
    client: "ComplyRemit",
    category: "AI",
    year: "2026",
    summary:
      "A US-to-India remittance platform with an AI support agent that reads the customer's own account and hands off to a human mid-conversation.",
    description:
      "A regulated US-outbound payments platform — customer app, operator console, marketing site and mobile app over one Express API — with a tool-calling AI assistant on both sides of the support desk.",
    image: "/projects/complyremit/cover.jpg",
    technologies: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "OpenAI",
      "TanStack Query",
      "Tailwind v4",
      "React Native",
      "Plaid",
      "Stripe",
      "DigitalOcean",
    ],
    liveUrl: "https://complyremit.com/",
    featured: true,
    overview:
      "ComplyRemit, formerly DattaRemit, moves USD out of a US checking account and lands rupees in India, on a UPI ID or in a bank account. India is the live corridor today, and the platform already models four more: the Philippines, Vietnam, Indonesia and Nigeria. Almost every screen sits on top of KYC, an approval gate, or a payment rail. I built it as a single npm workspace: an Express 5 API on Node 24 with Prisma over PostgreSQL, three Next.js front ends (customer app, operator console, marketing site), a Stripe storefront, and an Expo mobile app covering the same customer journey. Thirteen API domains share that one server — auth, onboarding, recipients, bank accounts, KYC, payments, support, admin and webhooks. The regulated half is partner-run: Plaid for bank linking, Persona and Cybrid for identity, Cybrid for custody, FX and settlement. The piece I'm proudest of is the support layer: an AI assistant that can actually see the caller's own transfers, and that knows when to stop talking and fetch a person.",
    features: [
      "AI support assistant with scoped, read-only tool calling over the caller's own account",
      "Live human handoff — the bot goes silent the moment a conversation is queued",
      "Operator console with a multi-conversation support dock, approval queue and compliance 360",
      "Separate identity systems: hosted auth for customers, first-party JWT for operators",
      "US to India live today, paid out to a UPI ID or an Indian bank account, with PHP, VND, IDR and NGN corridors modelled for later",
      "Plaid-tokenised bank funding, partner-run KYC, and mid-market quotes with no fee mark-up",
      "Step-up authorisation on every send: emailed 6-digit code on web, biometrics on mobile",
      "Expo/React Native app covering the same journey as the web client",
      "Per-field AES-256 encryption for personal data, including support transcripts",
    ],
    challenges: [
      "An assistant that can read account data is an IDOR waiting to happen — a customer can talk a model into looking up someone else. So no tool takes a subject at all: every lookup closes over the authenticated session, and a test asserts that no tool parameter is ever named for a user. Prompt wording alone was never going to hold that line.",
      "Two voices answering one customer is what makes people distrust a support widget. The assistant answers only while the conversation is in its bot state and stops completely once a human is queued — and because transcripts are persisted rather than held in React state, the agent who picks it up inherits the whole conversation instead of asking the customer to repeat themselves.",
      "The first cut of live chat polled hard enough to trip production rate limits. Reworking it — one round trip per tick instead of three, and an interval that backs off 2s → 15s as polls come back empty — took an agent with three panels open from roughly 204 requests a minute to about 12 at rest, without adding sockets to a two-instance deployment.",
      "The assistant's prompt is a product claim, and it drifted: an earlier version offered corridors that were never built and described a login flow that had been replaced. Nothing errored — every answer just read fluently and wrong. The supported set is now exactly five — INR, PHP, VND, IDR, NGN — and the prompt is asserted in tests against the same source of truth the API validates against, so adding a corridor is one edit rather than four.",
      "Money movement has to survive a dropped connection and a double tap. Every financial request carries an idempotency key, so a retry with identical details returns the original transfer and a retry with different details is rejected outright rather than quietly sending twice. The weekly aggregate limit is checked inside a Serializable transaction — two simultaneous sends can't each read the old total and both pass.",
    ],
    results: [
      { label: "Support poll load", value: "−94%" },
      { label: "Currencies modelled", value: "5" },
      { label: "API domains", value: "13" },
    ],
    screenshots: [
      {
        src: "/projects/complyremit/cover.jpg",
        alt: "ComplyRemit homepage hero reading 'Send money at the mid-market rate to India' with personal and business tabs",
        caption: "Marketing site: the rate claim is the headline",
      },
      {
        src: "/projects/complyremit/how-it-works.jpg",
        alt: "How ComplyRemit works page headed 'From sign-up to delivery' describing verification, Plaid bank linking and sending",
        caption: "From sign-up to delivery, each step a regulated gate",
      },
      {
        src: "/projects/complyremit/pricing.jpg",
        alt: "Pricing page headed 'Rates and fees shown before you send'",
        caption: "Pricing: a mid-market reference rate with no margin hidden in it",
      },
      {
        src: "/projects/complyremit/upi.jpg",
        alt: "Send money to a UPI ID from the USA page explaining payout to a recipient's UPI ID",
        caption: "UPI payout: a UPI ID instead of an account number and IFSC code",
      },
      {
        src: "/projects/complyremit/accounts.jpg",
        alt: "Homepage section 'Sending for yourself, or for a business?' with personal and business account cards",
        caption: "Two account types with different checks: personal and business",
      },
      {
        src: "/projects/complyremit/compare.jpg",
        alt: "Compare page headed 'Compare honestly' explaining how to compare any two providers",
        caption: "A compare page that teaches the method before it shows numbers",
      },
      {
        src: "/projects/complyremit/security.jpg",
        alt: "Security page headed 'The controls behind every transfer', written in plain English",
        caption: "A security page that reads like documentation, not marketing",
      },
    ],
  },
  // Mobile apps with their own pages: each case study lives in constants/apps.
  ...apps.map((app) => app.project),
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
