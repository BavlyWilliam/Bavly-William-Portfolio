/*
  ============================================================
  THIS IS THE ONLY FILE YOU EDIT TO UPDATE THE PORTFOLIO.
  ============================================================
  Same idea as clients.json in your WhatsApp logger: the content lives
  here, and the code that draws the pages (render.js) never changes.

  To add a project: copy one block inside `projects`, change the text,
  put its image in assets/img/, save, then run
      node tools/prerender.js
  and commit and push everything it changed.
  Give it a `caseStudy` block and it automatically gets its own page
  at case-<id>.html (and case.html?p=<id> keeps working).

  Honesty rules:
  - `status` must be something you can defend in an interview:
      "live"      people use it today
      "working"   runs end to end, not in daily use
      "prototype" proves the idea, rough edges
      "progress"  being built now
  - `draft: true` hides a project from the site until you remove it.
    Use it for anything whose facts you haven't confirmed yet.
  - Every number must match your CV.
  - Internal work tools (`confidential: true`) never show internal
    data, screenshots, system names or customer names.

  Empty strings ("") hide that link, button or item automatically.
*/

window.PORTFOLIO = {
  updated: "December 2026",

  person: {
    name: "Bavly William",
    role: "AI implementation and automation",
    location: "Cairo, Egypt",
    email: "bavlywilliamwork@gmail.com",
    // WhatsApp number, digits only with the country code (no + or spaces). "" hides the WhatsApp buttons.
    whatsapp: "201271136118",
    // Put your CV at assets/cv/Bavly-William-CV.pdf, then set this to that path:
    cvPdf: "",
    availability:
      "Open to remote AI automation roles, relocation to the UAE or Qatar, and freelance builds for small businesses."
  },

  // Freelance brand. Shown in the contact section on every page. Set logo to "" to hide it.
  brand: {
    name: "BAV Automations",
    logo: "assets/img/bav-automations-logo.svg",
    note: "Freelance builds run under my studio name, BAV Automations."
  },

  links: {
    github: "https://github.com/BavlyWilliam",
    linkedin: "https://www.linkedin.com/in/bavly-william-b5a27822a",
    behance: "https://www.behance.net/bavlywilliam",
    // Your YouTube channel. Check the handle matches the one you claimed, then keep it here.
    youtube: "https://www.youtube.com/@BavlyWilliamAI",
    // Set this only after the Notion page has no draft notes or private case studies under it:
    notion: ""
  },

  // The Work section shows these groups in this order.
  projectGroups: [
    {
      id: "work",
      title: "At work",
      note:
        "Tools I built for my own team at Concentrix on the Microsoft account, where I resolve Microsoft partner requests and escalations. Described without internal data, screenshots or system names."
    },
    {
      id: "independent",
      title: "Independent projects",
      note:
        "Built hands-on with AI coding agents (Claude Code). Public code is on GitHub; private repositories are available on request."
    }
  ],

  projects: [
    /* ---------------- At work (Concentrix, Microsoft account) ---------------- */
    {
      id: "ai-taxonomy",
      group: "work",
      confidential: true,
      title: "AI case taxonomy agent",
      context: "Copilot Studio",
      status: "live",
      summary:
        "Categorises incoming cases against a written rule set, so every case lands in the same category no matter who handles it.",
      how:
        "An AI agent built in Copilot Studio. The rules live in an Excel sheet, so they can be updated without rebuilding the agent.",
      stack: ["Copilot Studio", "Excel"]
    },
    {
      id: "copilot-agent",
      group: "work",
      confidential: true,
      title: "Team knowledge agent",
      context: "Microsoft Copilot",
      status: "live",
      summary:
        "Answers partner-management questions from the team's own knowledge, removing an estimated 20% of recurring manual work.",
      how: "Internal Microsoft Copilot agent built on team guidance, with standardised workflows for repeat requests.",
      stack: ["Microsoft Copilot"]
    },
    {
      id: "case-assignment",
      group: "work",
      confidential: true,
      title: "Fair case assignment",
      context: "Excel VBA",
      status: "live",
      summary:
        "Assigns every incoming case fairly across the team, matching each case to the right language, severity and line of business.",
      how:
        "Rule-based VBA. The assignment rules are fixed, so I kept AI out of it: the result is predictable, easy to audit, and costs nothing per case.",
      stack: ["Excel", "VBA"]
    },
    {
      id: "call-intake",
      group: "work",
      confidential: true,
      title: "Standard call-intake form",
      context: "HTML form",
      status: "live",
      summary:
        "Gives every call the same note structure, so details aren't skipped and manual-entry errors are avoided.",
      how:
        "An HTML form with fixed fields that turns each call into standardised notes, instead of free text.",
      stack: ["HTML", "JavaScript"]
    },
    {
      id: "reporting-model",
      group: "work",
      confidential: true,
      title: "Team reporting data model",
      context: "Power Query and Power BI, for team leadership",
      status: "live",
      summary:
        "A refreshable KPI view for team leadership, replacing reports that had to be consolidated by hand.",
      how: "Power Query data model feeding a Power BI dashboard.",
      stack: ["Power Query", "Power BI"]
    },
    {
      id: "report-export",
      group: "work",
      confidential: true,
      title: "Legacy report export",
      context: "JavaScript",
      status: "live",
      summary: "Cut a recurring report from about 2 hours to under 10 minutes.",
      how: "A JavaScript workaround that added data export and date filtering to a legacy internal system.",
      stack: ["JavaScript"]
    },
    {
      id: "request-flows",
      group: "work",
      confidential: true,
      title: "Request routing and follow-ups",
      context: "Power Automate",
      status: "live",
      summary:
        "Routes incoming requests, sends follow-up reminders and produces status reports, so none of it depends on someone remembering.",
      how: "Power Automate flows.",
      stack: ["Power Automate"]
    },

    /* ---------------- Independent projects ---------------- */
    {
      id: "whatsapp",
      group: "independent",
      title: "WhatsApp purchase logger",
      context: "Freelance client, small business",
      status: "working",
      summary:
        "Selenium drives WhatsApp Web directly in Firefox, classifies every message in the client's purchase group and writes each purchase to Google Sheets, where an analysis tab shows the top spender against budget, the top vendor and the top-spending project.",
      how:
        "A rule-based parser reads the standard template. Messages it can't read go to Gemini, and the answer passes the same validator before anything is written. Each client has its own sheet, token and log.",
      stack: ["Python", "Selenium", "Google Sheets API", "OAuth", "Gemini API"],
      image: "",
      imageAlt: "",
      links: {
        code: "https://github.com/BavlyWilliam/Whatsapp-accounting-automation",
        live: "",
        notion: "",
        video: "whatsapp-explainer"
      },
      caseStudy: {
        problem:
          "Staff at a small business report purchases in a dedicated WhatsApp group. The owner needed every purchase in a spreadsheet, by person, to compare spending against budget.",
        constraints: [
          "Free or close to free to run.",
          "Staff keep using WhatsApp. No new app, no new habit.",
          "Messages are typed by people: typos, missing fields, Arabic and English.",
          "Runs on a Windows PC."
        ],
        flow: [
          "WhatsApp group",
          "Selenium driving WhatsApp Web in Firefox",
          "Classify the message",
          "Template parser",
          "Validator",
          "AI fallback (Gemini), then the validator again",
          "Google Sheet",
          "Analysis in the sheet: top spender against budget, top vendor, top-spending project"
        ],
        decisions: [
          {
            choice: "Drive WhatsApp Web directly with Selenium in Firefox",
            why: "No paid WhatsApp API and no third-party service: it reads the group the client already uses. Firefox proved more reliable than Chrome for this in an earlier WhatsApp project."
          },
          {
            choice: "Rules first, AI second",
            why: "A regex parser reads well-formed messages for free and the same way every time. Only messages it can't read go to Gemini, which keeps cost and surprises down."
          },
          {
            choice: "Never trust the model's answer",
            why: "Whatever Gemini returns passes the same validator as a typed template, so a model mistake can't write a bad row. AI rows are marked 'ai' in the sheet for spot checks."
          },
          {
            choice: "Take buyer and date from WhatsApp, not from the message",
            why: "The sender's contact name is the buyer and the message timestamp is the date, so staff type less and can't get those two wrong."
          },
          {
            choice: "No keyword required",
            why: "The group exists only for purchases, so any message with item, quantity and amount counts. One less thing for staff to remember."
          },
          {
            choice: "One config block per client",
            why: "Each client has its own group, sheet, token and log in clients.json, so a new client is configuration, not new code."
          }
        ],
        broke: [
          {
            issue: "Restarting the script skipped messages sent while it was off.",
            fix: "At start-up it rebuilds the list of logged messages from the sheet itself, so a restart skips what is already there and picks up what is new."
          },
          {
            issue: "After a restart, the duplicate check read the wrong sheet column, so messages already logged could be written again.",
            fix: "Writing and reading now share one column layout, and a pytest test writes a row and checks that a restart recognises it."
          },
          {
            issue: "Google access expired every 7 days.",
            fix: "Published the OAuth app, which removes the 7-day token expiry that applies to apps in testing."
          },
          {
            issue: "The listener silently read the wrong chat.",
            fix: "It now checks the chat header after opening the group and on every polling cycle, and stops loudly on a mismatch instead of logging someone else's messages."
          }
          // Uncomment after you purge the old state file from the git history:
          // ,{
          //   issue: "An early test state file with real contacts had been committed to the public repository.",
          //   fix: "Purged it from the git history and blocked state files in .gitignore so it can't happen again."
          // }
        ],
        results: [
          "Runs end to end: message in, validated row in the client's sheet.",
          "The logged data answers the owner's real questions: who spends most against their budget, which vendor gets the most money, and which project costs the most.",
          "Handles typos in field names through the AI fallback, with every AI row validated and labelled.",
          "A pytest suite covers the parser, the validator, the AI fallback's handling and restart de-duplication, with no network calls."
        ],
        limits: [
          "WhatsApp's terms restrict unofficial automation, so this suits a business's own groups, not mass use.",
          "It reads only messages loaded on screen.",
          "Identical messages from one sender in the same minute count as one.",
          "It runs while the PC is on. There is no server yet."
        ],
        next: [
          "Move message history to SQLite, with a retry queue for failed sheet writes.",
          "Run it as a Windows background task so it survives restarts."
        ]
      }
    },
    {
      id: "audio-companion",
      group: "independent",
      title: "Parla Italiano audio companion",
      context: "For a printed Italian course book",
      status: "live",
      summary:
        "Book owners scan a QR code printed in the book and get every unit's audio on their phone. No app, no account, no download.",
      how:
        "Static site on GitHub Pages with audio streamed from Cloudflare R2. Each unit has its own link, so a QR code can open a specific lesson. A small Cloudflare Worker counts each scan before opening the page.",
      stack: ["HTML", "JavaScript", "GitHub Pages", "Cloudflare R2", "Cloudflare Workers", "Cloudflare D1", "Python"],
      image: "assets/img/cover-a2.webp",
      imageAlt: "Cover of the Parla Italiano A2 course book",
      links: {
        code: "https://github.com/BavlyWilliam/Audio-Books-website",
        live: "https://bavlywilliam.github.io/Audio-Books-website/",
        notion: "",
        video: "parla-case-study"
      },
      caseStudy: {
        problem:
          "Students of a printed Italian course book needed the audio for every unit on their phones. Apps, accounts and large downloads all lose people before they press play.",
        constraints: [
          "Must play on cheap Android phones and on iPhones.",
          "QR codes are printed, so a link can never change once a book is sold.",
          "Hosting cost close to zero."
        ],
        flow: [
          "QR code in the book",
          "Cloudflare Worker counts the scan (D1)",
          "Static page on GitHub Pages",
          "Unit link (#unit-07)",
          "Audio streamed from Cloudflare R2",
          "Student's phone"
        ],
        decisions: [
          {
            choice: "Static pages, plus one tiny Worker",
            why: "The pages have no backend to maintain, and GitHub Pages hosts them for free. The only server code is a Cloudflare Worker that counts a scan and redirects, on the free plan."
          },
          {
            choice: "Audio on Cloudflare R2, not in the repository",
            why: "Keeps large files out of git and streams them to the browser."
          },
          {
            choice: "MP3 at 64 kbps mono",
            why: "Plays on both iPhone and Android and loads quickly on mobile data. Speech doesn't need more."
          },
          {
            choice: "Never break a printed link",
            why: "When I added the new A1 and A2 pages, the original A1 page stayed at the same address, so QR codes already printed in books still work."
          },
          {
            choice: "First-party counts, no third-party trackers",
            why: "The Worker and the pages record scans, visits and which units are played in my own D1 database: time, QR code, city and device type. No IP address, name or phone number is stored, no analytics company sees the data, and the privacy page says so."
          }
        ],
        broke: [],
        results: [
          "Live and used by people who own the printed book.",
          "A1 (10 units) and A2 (12 units) audio pages, each unit reachable from its own QR code.",
          "Narration produced with my voice-clone kit from the teacher's own recording, with his permission.",
          "A scan funnel per QR code: scanned, page opened, unit played, Messenger tapped."
        ],
        limits: ["QR codes printed before 24 October 2026 open the page directly, so they count as visits without scan details."],
        next: ["Use the scan funnel to see which units and which printed placements students actually use."]
      }
    },
    {
      id: "parla-system",
      group: "independent",
      title: "Parla Italiano marketing, creative and AI sales assistant",
      context: "Live language-course business I co-run. I own everything except the teaching.",
      status: "live",
      summary:
        "I run the marketing: the content strategy and calendar, the creative assets and videos, the social pages and the Meta ads. I also audited more than 100 sales chats and built an AI sales assistant for Messenger.",
      how:
        "Scripted answers handle the predictable questions without calling a model, and more than 330 automated tests check those rules and conversation paths. Only what the scripts don't cover goes to Gemini 3.1, with Groq as a backup. Keeping that AI fallback small was the point: it keeps token use, and cost, down. Every chat now gets an answer in seconds instead of hours, without hiring someone to reply by hand.",
      stack: ["Content strategy", "Meta Ads", "Creative production", "Python", "FastAPI", "Messenger Platform", "Gemini API", "Groq API", "pytest"],
      image: "assets/img/cover-a1.webp",
      imageAlt: "Cover of the Parla Italiano A1 course book",
      links: {
        code: "",
        live: "",
        notion: "",
        video: "sales-assistant"
      },
      caseStudy: {
        problem:
          "An Italian course business needed a full growth system around the teaching: a brand, content people want to watch, paid ads that bring the right students, and sales chats that actually close.",
        constraints: [
          "Small ad budget.",
          "Sales happen in chat, mostly on WhatsApp and Messenger, where tracking is weak.",
          "Prices and promises must be exactly right in every reply."
        ],
        flow: [
          "Content strategy and publishing calendar",
          "Creative assets and videos",
          "Rebranded Facebook page, new Instagram page",
          "Meta ads",
          "Sales chats",
          "Sales assistant: scripted answers first, Gemini 3.1 fallback (Groq as backup), human handoff",
          "A1 and A2 books"
        ],
        decisions: [
          {
            choice: "Own the whole funnel, not just the ads",
            why: "Ads only work if the content, the page they land on and the reply in the chat all hold up, so I planned and produced all of it."
          },
          {
            choice: "Audit the chats before automating them",
            why: "Reading more than 100 sales chats showed slow first replies and prices that were never sent. A bot that answers badly faster would not fix that, so a reply playbook and a lead tracker came first."
          },
          {
            choice: "Scripted answers first, AI second",
            why: "Predictable questions are answered by scripted rules, with more than 330 automated tests checking them. Only questions they don't cover go to Gemini 3.1 (Groq if Gemini is unavailable), which keeps token use down and the common answers exactly right."
          },
          {
            choice: "Price guardrails and a human handoff",
            why: "The assistant must never invent a price or a promise. Anything outside what it is allowed to say goes to a person."
          }
        ],
        broke: [
          {
            issue: "Production hosting failed after Meta approved the app.",
            fix: "Fixed. The assistant is hosted and answers customers on Messenger."
          }
        ],
        results: [
          "Content strategy, creative assets, videos, rebranded social pages and Meta campaigns, all planned and produced by me.",
          "Redesigned A1 and A2 books, with a QR-linked audio companion.",
          "More than 100 sales chats audited. In a detailed sample of 31, the median first reply was 2 hours 20 minutes and 15 of 26 ad-driven chats never received a price.",
          "A 25-scenario reply playbook and a lead tracker (New, Qualified, Paid, Lost with reason).",
          "In the audited ad period, WhatsApp-button ads cost about 2.50 EGP per chat against 9.63 EGP on Messenger.",
          "The sales assistant now answers every chat immediately: first reply in seconds instead of hours, so leads aren't lost while they wait, and no extra person is hired to answer chats by hand."
        ],
        limits: [
          "Campaign figures describe the audited period. They are diagnostic and claim no sales lift.",
          "Questions outside the tested scenarios and the AI fallback's limits still go to a person."
        ],
        next: [
          "Measure price-sent rate and conversions against the audit baseline."
        ]
      }
    },
    {
      id: "orchestrator",
      group: "independent",
      title: "AI model orchestrator",
      context: "Personal project",
      status: "prototype",
      summary:
        "Takes a request, asks follow-up questions when something important is missing, and recommends an AI model with its reasons, using live benchmark data.",
      how:
        "Python command-line tool using Gemini structured outputs (Pydantic), benchmark data from the Artificial Analysis API, and a SQLite history of every run.",
      stack: ["Python", "Gemini API", "Pydantic", "SQLite"],
      image: "assets/img/orchestrator-architecture.webp",
      imageAlt: "Architecture diagram of the AI model orchestrator",
      links: {
        code: "https://github.com/BavlyWilliam/AI-Orchestrator",
        live: "",
        notion: "",
        video: ""
      },
      caseStudy: {
        problem:
          "Picking an AI model for a task usually means guessing, or using one model for everything regardless of cost, speed or quality.",
        constraints: [
          "Recommendations must come with reasons, not just a name.",
          "Benchmarks change, so the data has to be live.",
          "Every decision should be traceable afterwards."
        ],
        flow: [
          "User request",
          "Clarify missing information",
          "Analyse requirements",
          "Score and optionally improve the prompt",
          "Score models with benchmark data and constraints",
          "Recommend with reasons",
          "Log to SQLite"
        ],
        decisions: [
          {
            choice: "Structured outputs with Pydantic",
            why: "Gemini's answers are parsed into typed objects and rejected if they don't fit, instead of scraping free text."
          },
          {
            choice: "Ask before guessing",
            why: "If something that changes the answer is missing, the tool asks a clarifying question first."
          },
          {
            choice: "SQLite with foreign keys and parameterised queries",
            why: "Requests, analyses and recommendations are linked and queryable, and parameters keep user text out of the SQL itself."
          }
        ],
        broke: [],
        results: [
          "Working command-line prototype with live benchmark data and a full history of runs."
        ],
        limits: ["Recommendations depend on what the benchmark data covers."],
        next: ["Evaluate recommendations against a labelled set of tasks."]
      }
    },
    {
      id: "voice-kit",
      group: "independent",
      title: "Voice clone kit",
      context: "Personal project, used to produce the course audio",
      status: "working",
      summary:
        "Clones a voice from a 1 to 2 minute recording and reads any text in 23 languages. Runs on your own PC, and nothing is uploaded.",
      how:
        "Local Gradio app on the open-source Chatterbox models, with a consent step and an automatic quality check on every result.",
      stack: ["Python", "Gradio", "PyTorch"],
      image: "",
      imageAlt: "",
      links: {
        code: "https://github.com/BavlyWilliam/voice-clone-kit",
        live: "",
        notion: "",
        video: "parla-case-study"
      },
      caseStudy: {
        problem:
          "The course needed narration for 22 units in the teacher's voice, without hours of studio recording or uploading his voice to a paid service.",
        constraints: [
          "Runs on a Windows PC, free.",
          "Nothing leaves the machine.",
          "The speaker must agree to having their voice cloned."
        ],
        flow: [
          "1 to 2 minute recording",
          "Pick the best 10-second clip",
          "Create the voice",
          "Type text, choose tone and language",
          "Quality check",
          ".wav or .mp3"
        ],
        decisions: [
          {
            choice: "Local and open source",
            why: "Built on Chatterbox (MIT licence), so there's no subscription and no recording is uploaded anywhere."
          },
          {
            choice: "Consent built in",
            why: "A voice can't be created until the consent box is ticked."
          },
          {
            choice: "Check every output",
            why: "Each result is scored for how close it sounds to the voice and whether every word was actually spoken, so bad takes are caught before anyone hears them."
          },
          {
            choice: "A short install path on Windows",
            why: "PyTorch's files break Windows' 260-character path limit in deep folders, so the setup script installs to a short path."
          }
        ],
        broke: [],
        results: ["Used to produce the A1 and A2 course audio, with the teacher's permission."],
        limits: ["Windows only. Real time with an NVIDIA GPU, several times slower on CPU."],
        next: []
      }
    }
  ],

  /*
    Videos: upload to YouTube (Public or Unlisted) and paste the ID:
      youtube.com/watch?v=AbC123xYz  ->  "AbC123xYz"
      youtube.com/shorts/AbC123xYz   ->  "AbC123xYz"
    Or put a short .mp4 (under 50 MB) in assets/video/ and set `file`.
    Videos with neither are hidden, and the whole section stays hidden
    until one has a source.
    `vertical: true` for Shorts and other 9:16 videos.
    `poster` is the image shown before play (your own thumbnail, ~960 px,
    .webp). Without it, YouTube's thumbnail is used.
    The order here is the order on the page: lead with your best one.
  */
  videos: [
    {
      id: "parla-case-study",
      title: "Parla Italiano case study: one request, a whole system",
      youtubeId: "yesqCWwKWEQ",
      poster: "assets/img/video-parla-case-study.webp",
      file: ""
    },
    {
      id: "sales-assistant",
      title: "How I built an AI sales assistant for a Facebook page",
      youtubeId: "8Q2z6JJwGhY",
      // Export its thumbnail as assets/img/video-sales-assistant.webp and put the path here:
      poster: "",
      file: ""
    },
    {
      id: "excel-vba",
      title: "Why I replaced AI with Excel VBA",
      youtubeId: "cfmzEwAdbXY",
      vertical: true,
      // Export its thumbnail as assets/img/video-excel-vba.webp and put the path here:
      poster: "",
      file: ""
    },
    {
      id: "whatsapp-explainer",
      title: "How the WhatsApp purchase logger works, in 49 seconds",
      youtubeId: "1Zm951PmB_0",
      vertical: true,
      poster: "assets/img/video-whatsapp-explainer.webp",
      file: ""
    },
    {
      id: "brand-video",
      title: "Who I am and what I fix, in 38 seconds",
      youtubeId: "DMXJ6AwHf7s",
      vertical: true,
      poster: "assets/img/video-brand-video.webp",
      file: ""
    },
    {
      id: "parla-a2-ad",
      title: "Parla Italiano A2: a video ad in Egyptian Arabic",
      youtubeId: "sgzUw8TQIVU",
      vertical: true,
      poster: "assets/img/video-parla-a2-ad.webp",
      file: ""
    }
  ],

  /*
    Creative work: one set per Behance project, in the order shown on the site.
    Every image in a set links to `link`, the set's Behance project page.
    Export images 720px wide as .webp into assets/img/creative/ and put
    their pixel width and height in `size`, so the grid keeps their shape.
    An item with a different shape from the rest of its set gets its own `size`.
    `caption` is optional text under an image; `alt` describes it for
    screen readers (leave it "" when the caption already says it).
  */
  creative: [
    {
      id: "parla-italiano",
      title: "Parla Italiano: book cover and ad",
      note: "The enhanced A2 course book cover, and an ad in Egyptian Arabic that offers a free 20-minute level test over Messenger. Part of the Parla Italiano work above.",
      link: "https://www.behance.net/gallery/257580207/Parla-Italiano-Brand-Ads-Sales-Automation",
      size: [720, 1018],
      items: [
        { image: "assets/img/cover-a2.webp", caption: "A2 book cover", alt: "" },
        {
          image: "assets/img/creative/parla-level-test-ad.webp", size: [720, 900], caption: "Level-test ad",
          alt: "Parla Italiano ad: a large \"A?\" over the question \"Your Italian level, A1 or A2?\", offering a free 20-minute online level test on Messenger."
        }
      ]
    },
    {
      id: "souk-el-grana",
      title: "Souk el Grana: launch posts for a handmade bag brand",
      note: "A brand guide and 10 launch posts for a handmade bag brand in Egypt, each in feed and story sizes, with captions and Meta ad copy in English and Egyptian Arabic. Five of the ten posts are below. Product photos by the brand; made with the help of Claude.",
      link: "https://www.behance.net/gallery/258875611/Souk-el-Grana-Social-Media-Posts-Meta-Ads",
      size: [720, 900],
      items: [
        { image: "assets/img/creative/souk-01-blue-fringe-bag.webp", alt: "Souk el Grana post: a blue and cream crochet bag with long fringe. Headline: Fringe benefits." },
        { image: "assets/img/creative/souk-02-all-in-one-bag.webp", alt: "Souk el Grana post: the All in One crochet bag with stripes, colour blocks and a heart mirror charm. Headline: Colour, charm, all in one." },
        { image: "assets/img/creative/souk-03-all-in-one-custom-name.webp", alt: "Souk el Grana post: close-up of the All in One bag's charm with beaded initials. Headline: Signed, your name." },
        { image: "assets/img/creative/souk-04-beaded-bag-colourful.webp", alt: "Souk el Grana post: a beaded bag in amber, red and blue squares, open for preorder. Headline: Six squares of sunshine." },
        { image: "assets/img/creative/souk-05-beaded-strap.webp", alt: "Souk el Grana post: the beaded bag next to its matching beaded strap. Headline: Strap on, or off?" }
      ]
    }
  ],

  // Kept identical to the CV. `where` is optional and shows after the company name.
  experience: [
    {
      when: "Jul 2025 – Present",
      role: "Relationship Manager, Microsoft account",
      org: "Concentrix Egypt",
      where: "Remote",
      points: [
        "Resolve Microsoft partner requests and escalations with internal teams.",
        "Built an internal AI agent with Microsoft Copilot that answers partner-management questions from team knowledge, removing an estimated 20% of recurring manual work and reducing manual-entry errors.",
        "Built a Power BI dashboard on a Power Query data model, giving team leadership a refreshable KPI view instead of manually consolidated reports.",
        "Cut a recurring report from about 2 hours to under 10 minutes with a JavaScript workaround that added export and date filtering to a legacy system.",
        "Automated request routing, follow-up reminders and status reporting with Power Automate flows.",
        "Built a rule-based VBA automation that auto-assigns incoming cases across the team, kept deterministic instead of AI-driven so routine routing runs at zero LLM token cost."
      ]
    },
    {
      when: "Dec 2025 – Jul 2026",
      role: "Account Manager – AI-Enabled Operations",
      org: "Klover",
      where: "Remote, contract (concurrent with Concentrix role)",
      points: [
        "Coordinated delivery between creative, operations and client-facing teams for agency clients and documented repeatable processes.",
        "Used AI tools to turn Arabic localisation of layered social-media templates for a UAE client brand into a repeatable workflow, cutting repetitive manual work for the design team."
      ]
    },
    {
      when: "Mar 2025 – Jul 2025",
      role: "Team Leader",
      org: "Radisson Hotel Group",
      points: [
        "Led and coached a team of 20 on quality standards, customer handling and performance reporting.",
        "Built a quality assurance framework from scratch (scorecards, evaluation criteria, coaching method, SOPs) that remained in use after handover.",
        "Rebuilt daily reporting in Power Query, replacing about one hour of manual work per day with a one-click refresh, and made individual performance visible for recognition."
      ]
    },
    {
      when: "Mar 2022 – Mar 2025",
      role: "Pre-Sales Cloud Specialist, Microsoft account",
      org: "Concentrix Egypt",
      points: [
        "Advised SMB customers on Microsoft cloud and AI solutions (Azure, Microsoft 365), running discovery and translating technical capabilities into business outcomes for decision-makers.",
        "Qualified opportunities and supported the sales pipeline across a multi-account portfolio."
      ]
    }
  ],

  skills: {
    using: [
      "Python, Selenium, Google Sheets API",
      "LLM APIs (Claude, Gemini) with structured outputs and validation",
      "Guardrails and human handoff for chatbots",
      "SQLite: schema design, parameterised queries",
      "REST APIs, webhooks, JSON",
      "Excel, VBA, Power Query, Power BI, Power Automate",
      "Microsoft Copilot and Copilot Studio agents",
      "HTML, JavaScript, GitHub Pages, Cloudflare R2"
    ],
    learning: ["Automated testing", "Deployment and hosting", "Cloud beyond the fundamentals"]
  },

  credentials: [
    "Microsoft 365 Fundamentals (MS-900)",
    "Anthropic Academy: AI Fluency, Claude 101",
    "Bachelor of Commerce, Ain Shams University",
    "Italian Diploma in Electrical Engineering, Don Bosco Institute, Cairo",
    "Arabic (native), English (fluent), Italian (fluent)"
  ]
};
