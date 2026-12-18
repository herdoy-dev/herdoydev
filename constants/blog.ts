import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    title: "Building Velements: Motion Graphics in the Browser",
    slug: "building-velements-motion-graphics-editor-in-the-browser",
    excerpt:
      "Velements is a free library of 1,635 editable motion graphics with an editor that previews and exports in the browser. Here is what it does, how it works and why it costs nothing.",
    tags: ["Velements", "Motion Graphics", "WebCodecs", "Case Study"],
    readingTime: 3,
    publishedAt: "2026-12-18",
    author: "Herdoy",
    project: "velements",
    content: `Velements is a free, browser-based editor and library of 1,635 original motion graphics across 70 categories. You pick an animation, change the text, colours, font and timing, and download it as an MP4, a transparent WebM or a PNG sequence at up to 8K. There is no account, no watermark and nothing to install. It lives at velements.store, and I build and run it.

## What is Velements for?

It is for the moment in an edit when you need a lower third, a logo reveal, an animated chart or a transition, and opening a motion design tool would take longer than the clip is worth. The library is grouped into eight families: text and titles, logos and branding, icons and elements, data and charts, social and creator, transitions and effects, backgrounds and loops, and industry and occasions. There are also collections for YouTube, social media, finance and business, e-commerce, podcasts and streaming.

Two groups of people use it most: video editors doing client work, and stock footage sellers who need original clips they are allowed to upload.

## How does the editor work?

Every animation is written as code and drawn live on a canvas. That is the decision everything else follows from. Because a preset is a program and not a video file, the same animation can be retyped, recoloured, retimed and reframed. Each one works in four aspect ratios: **16:9**, **9:16**, **1:1** and **4:5**.

The editor has three parts. Controls sit on the left: text, font, weight, size, colours, background, duration and easing. The live preview is in the middle. A timeline runs underneath with tracks for text and logos, a background image or video, and audio.

## Where does the rendering happen?

On your machine. Preview and export both run in the browser through WebCodecs, so the text you type and the logos and images you add are never uploaded. Export gives you three formats:

**MP4** for a finished clip, **WebM with a real alpha channel** for overlays that sit on top of your footage with no keying, and a **PNG sequence** for editors that prefer frames. Resolutions run from 720p to 8K.

The files drop straight into the editor you already use, including Premiere Pro, After Effects, DaVinci Resolve, Final Cut Pro and CapCut. Velements is not affiliated with any of them.

## Why is it free?

Rendering on the visitor's device means a render costs the server nothing. With no per-export cost there is nothing to meter, so there is no reason to ask for an account or sell credits. Some pages carry Google AdSense to cover hosting, and the About page says so plainly. The site runs no tracking pixel and no analytics script of its own, only anonymous counts of visits per country and downloads per day.

## Can you use the clips commercially?

Yes. Every clip you download comes with a worldwide, perpetual, royalty-free licence. Client work, ads, broadcast, social media and games are all covered, and so is selling the rendered clip itself on stock marketplaces. What you cannot do is resell the presets, templates or the editor, claim exclusive rights over a clip, or use one as a trademark. No attribution is required. Fonts are under open licences and no third-party logos are used.

## What I took from building it

Three things carried the project. Writing animations as code made a large library editable instead of fixed. Moving the render to the browser removed the cost that normally forces a paywall. And stating the licence in plain words turned out to matter as much as the features, because a stock seller cannot use a clip they are not sure they may upload.

The full case study, with screenshots of the editor and library, is in my portfolio under Velements.`,
  },
  {
    title: "Building toolsgun: 376 Free Online Tools With No Account",
    slug: "building-toolsgun-free-online-tools-no-account",
    excerpt:
      "toolsgun is a collection of 376 free browser tools in 20 categories, from PDF and image editing to calculators. Almost all of them run on your own device. Here is how it is put together.",
    tags: ["toolsgun", "Online Tools", "Privacy", "Case Study"],
    readingTime: 3,
    publishedAt: "2026-12-18",
    author: "Herdoy",
    project: "toolsgun",
    content: `toolsgun is a collection of 376 free online tools in 20 categories that run in your browser with no account, no sign-up and no paywall. You can compress a PDF, resize an image, count words or work out a percentage, and the result appears on the same page. It lives at toolsgun.com, and I build and run it.

## What can you do with toolsgun?

The tools cover everyday jobs that should take a minute. The largest groups are utilities (80 tools), calculators (66), text (34), images (28), kids' learning games (28) and developer tools (26). The rest of the 20 categories are PDF, data, design, files, science, medical, business, career, trading, social, security, media, stock and network.

A few examples: Merge PDF, Split PDF and PDF to Word; Image Resizer, Background Remover and an AI Image Upscaler; a JWT decoder, regex tester, diff checker and SQL formatter; clinical calculators such as eGFR and CHA2DS2-VASc. Some tools belong to more than one category, which is why the category counts add up to more than 376.

## Are your files uploaded?

Almost never. Nearly every tool works on your own device, inside the browser, so your files and text are not sent anywhere. Each tool page says so next to the upload button: files stay on your device and nothing is uploaded.

A small number of features cannot work that way. AI tools, live prices and DNS lookup need a server. The site names those on its privacy page instead of hiding them, and they have a daily limit.

## How does a heavy tool run in the browser?

Compress PDF is a good example. It accepts a file of up to **100 MB** and re-encodes the images inside it on your device. You choose Light, Balanced or Strong, or set your own values from **50 to 300 ppi** and quality **10 to 95**, with an optional greyscale conversion. The download is the same file name with \`-compressed\` added. It is free, with no watermark and no cap on how many files you compress.

Many tools are built on established open-source libraries, and each library is named in the tool's source along with its licence.

## How do you know a calculator is right?

A calculator that is slightly wrong is worse than none. Each one cites the published formula it uses and shows a worked example. Automated tests check those figures every time the site is built, so a change in one place cannot quietly break the arithmetic somewhere else. The medical calculators also carry a separate medical disclaimer.

## Is toolsgun really free?

Yes. There is no paid plan. I pay for the server and for the services some features use. There are no adverts on the site today and nothing is sold, including your data. The only limit is the daily cap on the features that cost money to run.

## What I took from building it

The hard part of a tool site is not any single tool. It is keeping hundreds of them consistent: one URL pattern for every tool, one index for every category, one search box across everything, and the same promise about privacy on every page. Once that frame exists, adding the next tool is mostly a matter of doing the one job well.

The full case study, with screenshots, is in my portfolio under toolsgun.`,
  },
  {
    title: "Building LogitAtlas: A B2B Data Marketplace",
    slug: "building-logitatlas-b2b-data-marketplace-escrow",
    excerpt:
      "LogitAtlas is a B2B data marketplace: companies list the data they already hold, AI teams negotiate a licence, and Stripe escrow holds the money until delivery. Here is how the deal flow is built.",
    tags: ["LogitAtlas", "Marketplace", "Stripe", "Case Study"],
    readingTime: 3,
    publishedAt: "2026-12-18",
    author: "Herdoy",
    project: "logitatlas",
    content: `LogitAtlas is a B2B data marketplace. Companies list operational data they already hold, such as support conversations, transaction history, documents and telemetry, and AI teams license it. The two sides negotiate inside the app, the buyer pays into Stripe escrow, and the seller is paid once the data is delivered. It lives at logitatlas.com. Abhishek Dodda founded it, and I worked on the engineering.

## What problem does LogitAtlas solve?

Public data has been scraped many times over, and each new pass returns less. The data that still improves a model sits inside companies: real tickets, real codebases, real transaction records. Those companies have no simple way to license it, and the AI labs, agent teams and enterprises that want it have no safe way to buy it. LogitAtlas gives both sides one place to find each other, agree terms and settle.

## How does a deal work?

A deal has five steps, and they all happen in one thread.

**Discover.** A buyer browses listings by sector, source systems, team size and country. **Negotiate.** They message the seller and place a bid, which the seller can accept or counter. **Pay into escrow.** Once a price is agreed, the buyer pays by card through Stripe. **Receive the data.** The seller delivers it. **Release and payout.** The buyer confirms, or the review window closes, and the money goes to the seller.

Listings come in two kinds. Corpora are bodies of company data. Environments are things an agent can be trained or tested in: agent gyms, graded task sets and held-out benchmarks.

## Why escrow?

Because neither side wants to go first. A buyer will not pay before seeing the data, and a seller will not hand it over before being paid. Escrow removes the standoff. The buyer's payment is held in Stripe until delivery, then released when the buyer confirms or automatically after a **72-hour** review window. If the buyer opens a dispute instead, a person reviews it.

Card details are entered into Stripe's own fields and never reach the application's servers. Every webhook is checked against Stripe's signature before it changes an order.

## How is the data delivered?

There are three delivery modes, because sellers hold data in different ways.

**Secure file transfer** stores the files and serves them through signed, expiring URLs with checksums. **A seller-hosted link** is revealed to the buyer only after payment. **Scoped API credentials** are encrypted at rest with AES-256-GCM, and the seller can rotate or revoke them.

## What does it cost?

Listing is free. There is no subscription and no setup charge. The seller pays a **10% commission** on completed orders, and the buyer pays the agreed price with no added fee. On a $10,000 order the platform keeps $1,000 and the seller receives $9,000. Payouts go to the seller's Stripe Connect account once it has passed Stripe's verification.

## Who owns the data?

The seller does, throughout. The platform never resells a seller's data and never trains on it. Each listing states a personal-data level and the de-identification method used, and sellers are responsible for removing or de-identifying personal data before they list. Company workspaces have owner, admin and member roles, and bids, orders and payouts are written to an audit log.

## What I took from building it

A marketplace is mostly a trust problem expressed as a state machine. Every order moves through a small set of states, and the important work is making sure money, data and permissions can only change together: no payout without delivery, no link revealed without payment, no webhook trusted without a signature. Getting those transitions right matters more than any single screen.

The full case study, with screenshots, is in my portfolio under LogitAtlas.`,
  },
  {
    title: "Building ComplyRemit: US to India Money Transfers",
    slug: "building-complyremit-us-to-india-money-transfer",
    excerpt:
      "ComplyRemit sends USD from a US bank account to a UPI ID or bank account in India at the mid-market rate with a $0 fee. Here is how the platform is built, including its AI support agent.",
    tags: ["ComplyRemit", "Fintech", "AI Agents", "Case Study"],
    readingTime: 4,
    publishedAt: "2026-12-18",
    author: "Herdoy",
    project: "complyremit",
    content: `ComplyRemit is a money transfer service that sends US dollars from a US bank account to India, paid out in rupees to a UPI ID or an Indian bank account. Transfers use the mid-market exchange rate with a $0 fee, and the rate and any fee are shown before you confirm. It was previously called DattaRemit, and it lives at complyremit.com. I built the platform.

## Where can you send money with ComplyRemit?

India is the live corridor today. The Philippines, Vietnam, Indonesia and Nigeria are planned, and the platform already models those currencies, but they are not live yet. You send in USD and the recipient receives INR, either on a UPI ID or in a bank account identified by account number and IFSC code.

## How does a transfer work?

There are four steps. You create an account and verify your identity with a photo ID and a selfie. You link your US bank account through Plaid. You add a recipient. Then you send and track the transfer.

Collecting the money from a US bank usually takes one to three business days because it moves over ACH. The payout in India usually lands within a few hours. Each new account is reviewed by a person once, after onboarding.

## What is the platform made of?

It is a single npm workspace. An Express 5 API on Node 24 with Prisma over PostgreSQL serves everything: thirteen API domains covering auth, onboarding, recipients, bank accounts, KYC, payments, support, admin and webhooks. On top of that sit three Next.js front ends (the customer app, the operator console and the marketing site) and an Expo mobile app that covers the same customer journey.

The regulated half is run by partners. ComplyRemit does not hold customer money. A regulated partner holds and settles every transfer under its own licences, Plaid handles bank linking, and Persona handles identity verification.

## How is a send protected?

Every send needs a second step. On the web you are emailed a six-digit code that expires after ten minutes. On mobile you confirm with Face ID or a fingerprint.

Money movement also has to survive a dropped connection and a double tap. Every financial request carries an idempotency key, so a retry with identical details returns the original transfer and a retry with different details is rejected. The weekly limit is checked inside a Serializable database transaction, so two simultaneous sends cannot both read the old total and both pass. Sensitive personal fields are encrypted one by one with AES-256.

## How does the AI support agent stay safe?

The support assistant can read the caller's own transfers, which is exactly what makes it useful and exactly what makes it risky. A customer could try to talk the model into looking up someone else's account.

So no tool takes a user as a parameter at all. Every lookup closes over the authenticated session, and a test asserts that no tool parameter is ever named for a user. The tools are read-only. Prompt wording alone was never going to hold that line.

The assistant also knows when to stop. It answers only while the conversation is in its bot state, and it goes silent the moment a human is queued. Transcripts are stored, so the person who picks up the conversation sees the whole thread and the customer does not have to repeat anything.

## What went wrong along the way?

The first version of live chat polled so often that it tripped production rate limits. Reworking it to one round trip per tick, with an interval that backs off from 2 seconds to 15 as polls come back empty, took an operator with three panels open from about 204 requests a minute to about 12 at rest. That is a 94% reduction without adding sockets.

The assistant's prompt also drifted. An earlier version described corridors and a login flow that no longer matched the product. Nothing errored; the answers were fluent and wrong. The prompt is now asserted in tests against the same source of truth the API validates against.

## What I took from building it

In a regulated product the interesting engineering is in the seams: who is allowed to see what, what happens on a retry, and what the software says about itself. Those are the places where a quiet mistake costs the most.

The full case study, with screenshots, is in my portfolio under ComplyRemit.`,
  },
  {
    title: "Building StockSEO Studio: AI Tools for Stock Contributors",
    slug: "building-stockseo-studio-ai-tools-for-stock-contributors",
    excerpt:
      "StockSEO Studio is a suite of nineteen browser-side tools that take a microstock contributor from keyword research to a marketplace-ready upload. Every AI call uses the contributor's own API key.",
    tags: ["StockSEO Studio", "SaaS", "AI", "Case Study"],
    readingTime: 4,
    publishedAt: "2026-12-18",
    author: "Herdoy",
    project: "stockseo-studio",
    content: `StockSEO Studio is a suite of nineteen tools for stock photographers and illustrators. It covers the whole working loop: research what to shoot, generate and check images, write titles and keywords, package the files for each marketplace and track what they earn. Every AI call is made from the browser with the contributor's own API key. It lives at seo.herdoydev.com, and I designed and built it.

## What problem does StockSEO Studio solve?

Microstock contributors lose their day to metadata. A folder of images has to become titles, ranked keywords, descriptions and categories, in whatever CSV shape each marketplace accepts. That work is repetitive, it decides whether a file is ever found, and it is different for every site.

## What are the nineteen tools?

They follow the order of a contributor's day, in five stages. **Research**: Keyword Research, Gap Finder and Season Planner help decide what to make. **Create**: Prompt Studio, the Image Generator and Image to Prompt make it, and Pipelines runs the whole chain unattended on a folder and returns one ZIP. **Prepare**: Upscaler, Background Remover, Vectorizer, Reject Check, File Prep, Metadata Embedder, Image Converter and Image Compressor get the files ready. **Describe**: Image SEO and the Blog SEO Checker write the metadata. **Submit**: Submissions and Earnings show what happened next.

The local tools are free. A subscription unlocks the paid AI tools.

Image SEO turns a batch of images into titles, ranked keywords, descriptions and categories, then exports CSV or JSON shaped for six marketplaces: Adobe Stock, Shutterstock, Freepik, Dreamstime, 123RF and Vecteezy.

## Why does it run on the user's own API key?

Because nothing needs to pass through my server. Images and API keys stay in the browser, and each model call goes straight from the user's tab to Gemini, OpenAI, Claude or OpenRouter. The subscription unlocks the tools; it does not resell inference.

That has three effects. A contributor's unpublished images are never uploaded to me. They pay their AI provider directly at cost. And the product has no inference bill that grows with usage. Firebase holds only sign-in, subscription state and the durable records: submissions, earnings and the asset library.

## How do nineteen tools work as one pipeline?

Two client-side carriers connect them. An IndexedDB asset tray moves generated images between tools with their metadata attached. A one-shot prompt queue passes prompts from Prompt Studio to the Image Generator.

Pipelines owns no logic of its own. It imports the other tools' libraries and calls them in order, so a pipeline run and a manual run can never disagree about what a good title looks like.

## How do you keep nineteen tools maintainable?

With one registry file. The landing page grid, each tool's page, the footer, the dashboard navigation and the admin settings all read from the same list. Shipping a new tool means a folder, a registry entry and a page, not nineteen places to update.

## How honest is the keyword research?

Nobody publishes what image buyers actually search for, so the tool does not pretend to know. Every research signal names its source and carries a flag saying whether it is a direct measure or a proxy, and proxies are shown with that caveat attached.

Two findings came from measuring instead of assuming. Openverse clamps result counts to 240 for anonymous callers, so every term looks equally crowded. And Wikimedia Commons queries must be phrase-quoted: unquoted, "remote work" reports four million hits where the quoted form reports 254.

## What I took from building it

Access control in this product runs in the browser, which makes it a convenience gate and not a security boundary. Firestore rules are what actually protect data. Being clear about which of those two things a check is doing kept the design honest: metering is deliberately light, because generation runs on the user's own key and locking it down harder would only add friction.

The full case study, with screenshots, is in my portfolio under StockSEO Studio.`,
  },
  {
    title: "Agentic Engineering: How Coding Agents Changed My Workflow",
    slug: "agentic-engineering-changed-my-workflow",
    excerpt:
      "Coding agents went from autocomplete to teammates in under a year. Here's how I actually delegate work to them without losing control of the codebase.",
    tags: ["AI", "Agents", "Workflow"],
    readingTime: 3,
    publishedAt: "2026-06-10",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `A year ago, AI in my editor meant smarter autocomplete. Today I hand an agent a ticket, a few constraints, and a test command — and it opens a pull request. That shift is real, and pretending it isn't is how you get left behind. But the engineers winning with agents are not the ones who trust them most. They're the ones who delegate most deliberately.

## Delegate the mechanical, own the architecture

Agents are extraordinary at the work that is tedious but well-defined: wiring a new endpoint to match an existing one, migrating a hundred call sites, writing the tests you already know you need. They are far weaker at the work that defines whether a system survives contact with scale — data modeling, boundaries, failure modes. So I keep a hard line: the agent writes the code, but I own the architecture. I decide the shape; it fills it in.

## The agent is only as good as its context

The single biggest predictor of a good agent result is not the model — it's what the model can see. Point it at the right files, the existing patterns, the test that defines "done," and quality jumps. Drop it into a vague prompt with no examples and you get plausible nonsense. I spend more time curating context than writing prompts now. That's the actual skill.

## Verify like you don't trust it

An agent that passes tests has not proven correctness — it has proven the tests pass. I read every diff. I run it. I look specifically at the seams the agent can't reason about: concurrency, auth, money, anything irreversible. The fastest way to lose the speed an agent gives you is to ship its mistake to production and spend a week unwinding it.

## What actually changed

I ship more, but my job didn't shrink — it moved up a level. Less typing, more reviewing, scoping, and deciding. The leverage is enormous, and so is the responsibility. An agent multiplies whatever judgment you bring to it. Bring none and it multiplies that too.

## What should you delegate to a coding agent?

Delegate work where the definition of done can be checked by a machine. Good candidates are a migration with a clear before and after, a new endpoint that mirrors an existing one, a test suite for behaviour that already exists, a dependency upgrade, or a refactor that the type checker can confirm. Poor candidates are anything where the hard part is deciding what to build: a data model, a permission scheme, a pricing rule.

A simple test helps. If I can write the acceptance check in one sentence, such as "the build passes and these three pages still render", the task is ready to hand over. If I cannot, the task is not ready for anyone, human or agent.

## How do you brief an agent well?

A good brief has four parts: the goal in one sentence, the files that show the existing pattern, the constraints that must not be broken, and the command that proves the work is done. I also say what is out of scope, because an agent that is not told where to stop will keep tidying things you did not ask it to touch.

On this site, the redesign and the content work ran as two separate agents with a written rule about which files each one owned. That one rule removed most of the risk of two workers overwriting each other.

## What does review look like afterwards?

I check three things in order. First the diff, looking at what changed that I did not ask for. Then the verification, running the build and tests myself instead of trusting a summary. Then the product, opening the pages and using them. An agent's report is a claim about the work, not the work.`,
  },
  {
    title: "Vibe Coding: What It Gets Right and Where It Bites",
    slug: "vibe-coding-what-it-gets-right",
    excerpt:
      "\"Vibe coding\" — building by describing what you want and accepting what the AI gives back — is incredible for prototypes and dangerous for production. Knowing the line is the whole skill.",
    tags: ["Vibe Coding", "AI", "Code Quality"],
    readingTime: 3,
    publishedAt: "2026-05-28",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `Vibe coding is the practice of building software by describing what you want in plain language and accepting what the model gives back — without necessarily reading or fully understanding every line. It's exhilarating, it's genuinely productive, and it's responsible for a wave of apps that would never have existed otherwise. It's also responsible for a wave of apps nobody can safely maintain.

## Where vibe coding shines

For prototypes, throwaway tools, and validating an idea before you commit, vibe coding is a superpower. You can go from "what if" to a clickable thing in an afternoon. When the cost of being wrong is low and the goal is to learn fast, not reading every line is a feature, not a bug. I vibe code internal scripts and demos constantly and feel zero guilt.

## Where it bites

The trouble starts when the prototype quietly becomes the product. Code you don't understand is code you can't debug at 2am, can't secure with confidence, and can't extend without breaking. Vibe-coded systems tend to accumulate invisible assumptions — an auth check that only mostly works, a query that's fine until you have 10,000 rows. The bill comes due exactly when the stakes are highest.

## The rule I follow

The moment something is going to be **maintained, secured, or scaled**, the vibe ends and engineering begins. That doesn't mean throwing the AI out — it means reading every line, writing real tests, and understanding the system well enough to defend it. Vibe to discover; engineer to ship. The skill isn't choosing one camp. It's knowing exactly which line you're standing on.

## How do you know a prototype has become a product?

There are four signals, and any one of them is enough. Real users depend on it. It stores data you cannot afford to lose. It handles money, identity or personal information. Or someone other than you will have to change it. When one of those becomes true, the prototype has become a product whether or not anyone announced it.

## What does the hand-over from vibe to engineering involve?

It is a short list, and it is mostly reading. Read every file once and delete what you cannot explain. Add types where data crosses a boundary. Write tests for the paths that would hurt most if they broke: sign-in, payment, anything that deletes. Move secrets out of the code. Check every query that takes user input. Then set up a build that fails when any of this regresses.

None of this requires throwing the prototype away. The interface and the flow that the quick version discovered are usually the valuable part. What changes is that a person now understands the code underneath it.

## Is vibe coding bad for beginners?

Not if they treat the output as something to study. Asking a model to build a thing and then asking it to explain each part is a fast way to learn. The risk is skipping the second step, which leaves you with a working app and no idea why it works.`,
  },
  {
    title: "The Good and the Bad of Letting AI Write Production Code",
    slug: "good-and-bad-ai-production-code",
    excerpt:
      "AI can write production code that's genuinely excellent — and production code that's confidently, dangerously wrong. An honest accounting of both, and how to keep the good.",
    tags: ["AI", "Code Quality", "Engineering"],
    readingTime: 3,
    publishedAt: "2026-05-15",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `Every team I work with asks some version of the same question: can we actually trust this stuff in production? The honest answer is "yes, with discipline" — and the discipline is the entire point. Here's the unvarnished version of what AI gives you and what it quietly costs.

## The good

AI is a phenomenal force multiplier on the work that's necessary but not novel. Boilerplate, glue code, tests, migrations, documentation, that fiddly regex you'd otherwise spend twenty minutes on — it produces all of it in seconds, and increasingly it matches your existing conventions. It's also a tireless pair for exploration: "show me three ways to model this" is a genuinely better way to think than staring at an empty file.

## The bad

The failure mode that hurts is not bad code that looks bad — it's bad code that looks great. AI produces output that is fluent, confident, and wrong in ways that pass a casual read. It invents API methods that don't exist. It writes a caching layer with a subtle invalidation bug. It "fixes" a test by deleting the assertion. None of these announce themselves. You find them in production, or you find them never.

## The ugly: security and silent assumptions

The riskiest territory is anything involving trust boundaries — auth, input validation, secrets, money. Models will happily generate code that works on the happy path and leaks on the unhappy one. They optimize for plausible, not safe. Treating AI output as a first draft from a fast, confident, slightly careless junior is the right mental model: useful, but never merged unreviewed.

## Keeping the good

The teams that win don't ban AI and don't rubber-stamp it. They make the human review the bottleneck on purpose, lean hard on tests and types as a safety net the machine can't talk its way past, and reserve human judgment for the seams. Used that way, AI makes good engineers faster. Used carelessly, it makes bad decisions faster. The technology is the same; the discipline is everything.

## Which tasks are safe to give to AI?

The safest tasks are the ones with a tight feedback loop. Code that a compiler, a type checker or an existing test suite will reject when it is wrong is low risk, because the mistake surfaces in seconds. Format conversions, data mapping, test scaffolding and repetitive interface work all fit.

The riskiest tasks are the ones where wrong code still runs. Authorisation checks, money calculations, concurrency, data migrations and anything that deletes are in this group. A bug here does not fail a build. It waits.

## What does a safe workflow look like?

Four habits cover most of it. Keep changes small enough to read in one sitting. Require a test that fails before the change and passes after it. Have a person read every line that touches a trust boundary. And never let the tool that wrote the code be the only thing that checked it.

On a remittance platform I built, the support assistant can read a customer's own transfers. The rule that keeps it safe is not in the prompt. No tool accepts a user as a parameter at all, and a test asserts that this stays true. That is the pattern in general: put the guarantee in code a model cannot talk its way around.

## Does AI make senior engineers less important?

No. It moves their work. Less time goes to typing and more goes to deciding what to build, judging whether a change is safe and noticing what is missing. Those were always the scarce skills. AI makes that scarcity more visible.`,
  },
  {
    title: "Context Engineering Is the New Prompt Engineering",
    slug: "context-engineering-new-prompt-engineering",
    excerpt:
      "Clever prompts were never the real lever. The engineers getting great results from AI are the ones who master what the model can see — not how they phrase the ask.",
    tags: ["AI", "LLMs", "Workflow"],
    readingTime: 3,
    publishedAt: "2026-04-22",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `"Prompt engineering" had a good run as the headline skill of the AI era. It's already being replaced by something more durable and more technical: **context engineering** — the practice of deciding what information a model gets to work with before it generates a single token.

## Prompts were never the bottleneck

A well-phrased request helps at the margins. But the difference between a useless answer and a brilliant one is almost never the wording — it's whether the model could see the relevant code, the existing patterns, the constraints, and the definition of done. Give a mediocre prompt rich context and you get gold. Give a beautiful prompt no context and you get confident fiction.

## What good context looks like

For coding work, good context is the surrounding module, the test that specifies the behavior, the types, and one or two examples of how your team does this kind of thing already. For agents, it extends to the right tools and the right files — and, crucially, *not* the wrong ones. Relevance beats volume every time.

## Curate, don't dump

The instinct to paste everything is the enemy. Models have finite attention, and noise actively degrades output — a giant blob of unrelated code makes the model *less* likely to follow the pattern that matters. The work is editorial: select the few things that matter, omit the rest, and structure it so the signal is obvious. That's a real engineering skill, and it's the one that's compounding in value.

## What belongs in the context for a coding task?

Five things, in rough order of value. The code being changed. One or two examples of the same kind of change done well in this codebase. The types or schema that constrain the data. The test or command that defines done. And the constraints that are not visible in the code, such as "this file is shared, do not edit it" or "the public URLs must not change".

## What should be left out?

Anything the model would have to ignore to do the job. Unrelated modules, old approaches that were abandoned, long logs where one line matters, and documentation for a different version of the library. Out-of-date documentation is especially harmful, because the model will follow it confidently.

## How do you keep context accurate over time?

Treat it like code. Keep project instructions in a file in the repository, review changes to it, and delete rules when the reason for them goes away. A stale instruction is worse than a missing one, because it is followed.

A practical example is a framework upgrade. When a project moves to a new major version, the single most useful piece of context is a pointer to the documentation that ships with the installed version, with a note that it differs from what the model learned. One sentence like that prevents a whole class of plausible, outdated code.

## Is prompt wording irrelevant, then?

No, but it matters less than people expect. Clear wording helps a model use good context. It cannot replace context that is missing.`,
  },
  {
    title: "Technical Debt in the Age of AI",
    slug: "technical-debt-in-the-age-of-ai",
    excerpt:
      "AI slashed the cost of writing code. It did nothing to lower the cost of owning it. That gap is where the next decade of technical debt is being quietly created.",
    tags: ["AI", "Tech Debt", "Architecture"],
    readingTime: 3,
    publishedAt: "2026-04-05",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `There's a seductive idea floating around: if AI can write code this fast, technical debt stops mattering — just regenerate it. It's wrong, and the reasoning behind why it's wrong is worth getting precise about.

## AI lowers the cost of writing, not of owning

The expensive part of software was never typing it out. It's understanding it, changing it safely, debugging it under pressure, and keeping it coherent as it grows. AI collapses the cost of *production* to nearly zero while leaving the cost of *comprehension* almost untouched. That asymmetry doesn't eliminate debt — it accelerates how fast you can create it.

## The debt you can't see

When code is generated faster than anyone reads it, you accumulate a specific and nasty kind of debt: code that works but that no human on the team actually understands. There's no comment thread, no design doc, no person who can explain why it's shaped that way. The system becomes a black box you're afraid to touch — and fear is the most expensive state a codebase can be in.

## Guardrails that scale

The answer isn't to slow down — it's to make understanding non-optional. Strong types and tests so the machine can't quietly break invariants. Architecture and boundaries a human defines, so generated code has a shape to fit into. And a simple rule: nothing merges that someone on the team can't explain. Generate fast, but own deliberately. The teams that ignore the second half will be the ones drowning in code they're too scared to change.

## What does AI-era technical debt look like in practice?

It has a recognisable shape. There are three slightly different helpers that do the same thing, because each was generated without knowledge of the others. There are layers nobody asked for: wrappers, options and configuration for cases that do not exist. Tests assert what the code does and not what it should do. And comments describe the change that was made instead of the code that is there.

None of it is dramatic. Each piece works. The cost appears later, when a change that should touch one place has to touch five.

## How do you measure it?

Three questions are enough for a first pass. How long does it take a new person to make a small, safe change? How many files does a typical change touch? And how often does a fix in one place break another? If those numbers are getting worse while output is going up, the team is borrowing.

## How do you pay it down?

Deleting is the most effective step, and AI is good at helping with it. Ask for duplicate helpers to be found and merged. Ask for unused exports and dead branches to be removed. Ask for a module to be explained, and rewrite whatever cannot be explained clearly.

The same tools that create this debt can reduce it, as long as a person sets the direction. The rule I use is that every generated change should leave the code it touched at least as easy to understand as it was before.`,
  },
  {
    title: "Code Review When the Author Is a Machine",
    slug: "code-review-when-author-is-a-machine",
    excerpt:
      "When AI writes most of the code, review stops being a formality and becomes the most important engineering activity you have. It also needs to change shape.",
    tags: ["AI", "Code Review", "Engineering"],
    readingTime: 3,
    publishedAt: "2026-03-18",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `Code review was designed around a human author: someone who understood the change, made deliberate trade-offs, and could answer "why did you do it this way?" When the author is a model, every one of those assumptions breaks — and review has to adapt.

## Review intent, not just syntax

AI-generated code is usually syntactically clean and stylistically consistent, which makes it *look* more trustworthy than it is. The old review reflexes — nitpicking naming, formatting, obvious bugs — matter less because the machine rarely fumbles those. What it fumbles is intent: does this actually solve the problem, handle the edge cases, and respect the constraints that weren't written down? Review has to move up the stack, from "is this correct syntax" to "is this the correct thing."

## The reviewer becomes the bottleneck

If one engineer can now generate five PRs in an afternoon, the team's throughput is no longer bound by writing — it's bound by reviewing. That's not a problem to engineer away; it's the new center of gravity. The highest-leverage person on an AI-accelerated team is whoever can read a diff and tell, quickly and correctly, whether it's safe. Protect that capacity.

## Make the machine review the machine

The scale problem has a partial answer: use AI to triage AI. A model can flag the obvious issues, surface the risky diffs, and let the human spend their limited, expensive attention on the seams that actually matter — security, concurrency, data integrity, irreversibility. The machine handles breadth; the human handles judgment. That division is what makes the whole thing sustainable.

## What should a reviewer check first in AI-written code?

Start with scope. Compare what was asked for with what changed, and question every file in the diff that the task did not need. Unrequested changes are the most common problem and the easiest to miss, because each one looks reasonable on its own.

Then check the tests. Look for assertions that were weakened or removed, tests that were skipped, and new tests that only confirm the code does what it does. A passing suite means little if the suite was edited to pass.

Then read the trust boundaries: authentication, authorisation, input handling, anything involving money or deletion. This is where a human reviewer adds the most.

## What questions replace "why did you do it this way?"

A model can produce a fluent answer to that question whether or not the answer is true, so ask the code instead. What happens with empty input? What happens on a retry? What happens when two requests arrive at once? What happens when the network call fails halfway? If the diff does not show an answer, the answer is that nobody decided.

## How do you keep review sustainable at higher volume?

Three things help. Keep changes small, because review quality falls quickly as a diff grows. Automate everything that can be automated, such as formatting, types, linting and tests, so that human attention is spent on judgment. And make the author, human or agent, state what was verified and how, so the reviewer checks a claim instead of starting from nothing.`,
  },
  {
    title: "Building AI Agents That Actually Ship",
    slug: "building-ai-agents-that-ship",
    excerpt:
      "Most AI agent demos never make it to production. Here's the architecture I use to build grounded, reliable agents that businesses trust.",
    tags: ["AI", "Agents", "Architecture"],
    readingTime: 3,
    publishedAt: "2025-05-12",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `The gap between an impressive AI demo and a production agent is enormous. A demo needs to work once; an agent needs to work ten thousand times, safely, on inputs nobody anticipated.

## Ground everything in retrieval

Hallucination is the number one reason agents fail in production. The fix is not a better prompt — it's grounding. Every claim the agent makes should trace back to a retrieved, citable source. If the retrieval returns nothing relevant, the agent should say it doesn't know and escalate.

## Design for human handoff from day one

The best agents know their limits. Build confidence scoring into every response and route low-confidence cases to a human with full conversation context attached. Users forgive an agent that hands off gracefully; they never forgive one that confidently lies.

## Instrument deflection and CSAT

You cannot improve what you do not measure. Track deflection rate, escalation rate, and customer satisfaction per intent. These numbers tell you exactly where the agent is strong and where it needs more grounding data.

## How do you stop an agent from reading the wrong user's data?

Do not rely on the prompt. Rely on the shape of the tools. In a support assistant I built for a remittance platform, the assistant can look up the caller's own transfers, and no tool takes a user identifier as a parameter. Every lookup is bound to the authenticated session, the tools are read-only, and a test asserts that no tool parameter is ever named for a user. A customer cannot talk the model into fetching someone else's account, because there is no parameter to put that request in.

## What should happen when a human takes over?

The agent should stop completely. Two voices answering one customer is what makes people distrust a support widget. In that system the assistant answers only while the conversation is in its bot state and goes silent the moment a person is queued. Transcripts are stored, so the person who picks up the conversation sees the whole thread and the customer does not have to repeat anything.

## How do you keep the agent's knowledge from drifting?

Treat the prompt as part of the product and test it. An earlier version of that assistant described features that had since changed. Nothing errored; the answers were fluent and wrong. The fix was to assert the prompt in tests against the same source of truth the API validates against, so the description and the product cannot quietly diverge.

## What should you build first?

Start with one narrow job that has a clear success measure, and make the hand-off to a person work before adding capability. An agent that does one thing reliably and escalates everything else earns more trust than one that attempts everything.

Ship small, ground hard, measure everything — and your agent will earn trust instead of eroding it.`,
  },
  {
    title: "The Performance Budget That Wins Clients",
    slug: "performance-budget-that-wins-clients",
    excerpt:
      "Speed is a feature. Here is what a performance budget is, where load time usually goes, and what I removed from this site to keep it fast.",
    tags: ["Performance", "Next.js", "Web Vitals"],
    readingTime: 3,
    publishedAt: "2025-04-02",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `Clients rarely ask for performance by name — but they always feel it. A fast site feels premium and trustworthy before a single word is read.

## Server components by default

In the Next.js App Router, ship JavaScript only where it earns its place. Keep marketing pages as server components and reserve client components for genuine interactivity, such as forms and menus.

## Animate transforms, never layout

Every animation in a high-performance site uses only \`transform\` and \`opacity\`. Animating width, height, or top triggers layout and tanks your frame rate. Respect \`prefers-reduced-motion\` and your site stays smooth for everyone.

## Reserve space for everything

Cumulative Layout Shift is the silent conversion killer. Declare image dimensions, reserve space for async content, and your pages will feel rock-solid as they load.

## What is a performance budget?

A performance budget is a set of limits a page must stay within, agreed before the work starts. Typical limits are the three Core Web Vitals: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint within 200 milliseconds and Cumulative Layout Shift below 0.1. Many teams add a cap on JavaScript per page. The point of writing the numbers down is that a new feature has to fit inside them or something else has to give.

## Where does the time usually go?

On most sites it goes to three things: images that are larger than the space they fill, JavaScript that runs before anything is visible, and fonts that block text. Each has a direct fix. Serve images at the size they are displayed, with explicit dimensions. Render content on the server so it does not wait for scripts. Load fonts so that text appears immediately in a fallback face.

## What did I change on this site?

This site used to be heavy on effects: a custom cursor, scroll-triggered reveals, animated counters and a moving background. All of that has been removed. Pages are now rendered as static HTML, the content is in the document without waiting for JavaScript, every screenshot sits in a frame with a fixed aspect ratio so nothing shifts as it loads, and the animation library is gone from the bundle. The site is simpler and it loads faster, and nothing of substance was lost.

## How do you keep a budget from eroding?

Measure on every change, on a mid-range phone profile and not only on a fast laptop. Treat a regression as a bug with an owner. The usual way a fast site becomes a slow one is twenty small additions that each seemed harmless.

Performance is not a trade-off against beauty — it's what makes beauty feel effortless.`,
  },
  {
    title: "Why I Build SaaS Multi-Tenant From the Start",
    slug: "multi-tenant-saas-from-the-start",
    excerpt:
      "Retrofitting multi-tenancy is painful. Here's how to model tenants, data isolation, and billing so your SaaS scales cleanly.",
    tags: ["SaaS", "Architecture", "PostgreSQL"],
    readingTime: 3,
    publishedAt: "2025-02-20",
    updatedAt: "2026-12-19",
    author: "Herdoy",
    content: `The decisions you make in week one of a SaaS define how painful year two will be. Multi-tenancy is the clearest example.

## Model the tenant as a first-class citizen

Every row that belongs to a customer should carry a tenant identifier, enforced at the database layer with row-level security. This makes data leaks structurally impossible rather than a matter of remembering a \`WHERE\` clause.

## Separate billing from identity

Tie billing to the tenant, not the user. Users come and go; the account persists. This small distinction saves enormous refactoring once teams, seats, and usage-based pricing enter the picture.

## Plan for the noisy neighbor

Shared infrastructure means one heavy tenant can degrade everyone. Rate-limit per tenant and monitor usage early so you can isolate or upsell before it becomes a fire.

## Which isolation model should you choose?

There are three common models. A shared schema puts every tenant in the same tables with a tenant identifier on each row; it is the cheapest to run and the simplest to migrate, and it suits most products. A schema per tenant gives stronger separation at the cost of running every migration many times. A database per tenant gives the strongest isolation and the most operational work, and is usually reserved for customers with strict compliance or residency requirements.

Most products should start with a shared schema and row-level security, and keep the option of moving a large customer to its own database later. Carrying the tenant identifier on every row from day one is what keeps that option open.

## How do you make isolation hard to get wrong?

Enforce it below the application. With PostgreSQL row-level security, the database itself filters rows by the current tenant, so a forgotten \`WHERE\` clause returns nothing instead of another customer's data. Set the tenant from the authenticated session at the start of each request, never from a value the client sends. Add a test that signs in as one tenant and tries to read another's records, and run it on every build.

## What else belongs to the tenant?

More than data. File storage paths, cache keys, background jobs, search indexes, rate limits and audit logs all need the tenant in them. The leak that reaches customers is rarely the main query. It is the export job, the cached response or the search result that was built without the filter.

## When is single-tenant the right call?

When you have a handful of large customers who each need their own deployment, or when contracts require physical separation. In that case, automate provisioning from the start, because the cost of single-tenant is paid in operations, not in code.

Get tenancy right at the start and scaling becomes a pricing decision, not an engineering crisis.`,
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export const allTags = Array.from(
  new Set(blogPosts.flatMap((p) => p.tags))
).sort();
