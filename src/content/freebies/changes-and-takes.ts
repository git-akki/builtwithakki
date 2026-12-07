import type { Guide } from "./types";

/* Format C: "just changed". Facts checked against vendor pages on 2026-12-07. */
export const changes: Guide[] = [
  {
    slug: "chatgpt",
    keyword: "CHATGPT",
    title: "Claim your business in ChatGPT",
    summary:
      "ChatGPT now shows businesses in its answers, and owners can claim their listing for free in Business Hub.",
    category: "changed",
    time: "10 minutes",
    cost: "Free (no Ads account needed)",
    youNeed: [
      "Your business name as customers know it",
      "Your business website",
      "Access to the business phone, the business email, or your website's DNS settings",
    ],
    steps: [
      {
        title: "Know what changed",
        body: "OpenAI launched Businesses in ChatGPT on 10 November 2026. On 19 November 2026 it expanded outside the US. ChatGPT can now show businesses when people ask for help choosing one.\n\nOwners can claim a business, edit its details, connect a product feed, and see mentions and website clicks. Eligible online shops and online service businesses with a website can also publish a Business Agent that answers customer questions.",
      },
      {
        title: "Open Business Hub and search for your business",
        body: "Go to the page below and search for your business name. If you find it, start the claim.\n\nIf you do not find it, you may not be able to add it yet. OpenAI says adding new local listings is generally unavailable.",
        code: "chatgpt.com/business-hub",
      },
      {
        title: "Choose a way to verify",
        body: "OpenAI lists these ways to verify: phone, business email, a DNS record on your website domain, or Shopify. You will see only the methods offered for your business and country.\n\nPick the one you can finish today. The business email is usually the fastest if it uses your own domain.",
      },
      {
        title: "Fix your details",
        body: "After you claim the business, check what ChatGPT says about you. Update what you sell, your opening hours and your website address.\n\nIf you have a product list, connect the product feed so the details are correct.",
      },
      {
        title: "Check your numbers each week",
        body: "Business Hub shows mentions and website clicks. Look at them once a week for the first month.\n\nIf a detail is wrong, fix it in Business Hub.",
      },
      {
        title: "Decide on a Business Agent later",
        body: "A Business Agent answers customer questions for you. Creating one needs identity verification with a service called Persona, and your business must be an eligible online shop or online service.\n\nYou do not need this to claim your listing. Do the claim first.",
      },
    ],
    watchOut: [
      "This is a beta. Who can claim, and in which country, can change.",
      "Eligibility depends on your country and business type. Outside the US, local listings can only be claimed when a verification method is offered for them.",
      "Menu names and verification options may differ from what is written here. Follow what the screen shows.",
    ],
    sources: [
      {
        label: "OpenAI Help: Setting up your business on ChatGPT",
        url: "https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt",
      },
      {
        label: "OpenAI: Introducing businesses in ChatGPT",
        url: "https://openai.com/index/introducing-businesses-chatgpt/",
      },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "shopify",
    keyword: "SHOPIFY",
    title: "Shopify agentic checkout for ChatGPT: check your setting",
    summary:
      "Since 23 November 2026, ChatGPT can check out from many Shopify stores by default. Here is where to see it and turn it off.",
    category: "changed",
    time: "10 minutes",
    cost: "Free",
    youNeed: ["Shopify admin access (owner or staff with settings access)"],
    steps: [
      {
        title: "Know what changed",
        body: "On 23 November 2026, Shopify renamed direct checkout to agentic checkout and extended it to ChatGPT. A shopper can ask ChatGPT for a product and buy it. The order then appears in your Shopify admin like any other order.\n\nFor eligible stores it is on by default when \"Manage for me\" or \"Automatically enable new channels\" is on. If you turned it off before, it stays off.",
      },
      {
        title: "Open the agentic settings",
        body: "Log in to your Shopify admin and open the agentic page. Then open the ChatGPT settings.\n\nThe path comes from Shopify's documentation. Menu names can move, so follow what your screen shows.",
        code: "admin.shopify.com/agentic",
      },
      {
        title: "Decide: keep it on or turn it off",
        body: "Here you can see whether agentic checkout is on for ChatGPT. You can turn it off if you do not want it.\n\nThis should be your decision, not a default. Pick one on purpose.",
      },
      {
        title: "If you keep it on, check your product details",
        body: "ChatGPT reads your product details for the shopper. Open your main products and check the description, price, shipping details and return policy.\n\nFix anything that is old or unclear.",
      },
      {
        title: "Watch the first orders",
        body: "AI orders show in your admin like normal orders. Check the first few and make sure shipping and tax look right.",
      },
    ],
    watchOut: [
      "Shopify says the default applies to eligible stores. Your store may not be eligible, so you may not see the setting.",
      "The toggle or its page could move. Check the Shopify changelog entry for the current wording.",
      "On 25 November 2026 Shopify also added more chargeback evidence for agentic orders and a setting to choose which staff get chargeback notifications. We did not open those entries in detail.",
    ],
    sources: [
      {
        label: "Shopify Changelog: Manage whether AI agents can buy your products through ChatGPT",
        url: "https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt",
      },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "project",
    keyword: "PROJECT",
    title: "Your custom GPT is gone: rebuild it as a Project",
    summary:
      "OpenAI retired custom GPTs on 11 December 2026. Move your instructions and files into a ChatGPT Project in about two minutes.",
    category: "changed",
    time: "10 minutes",
    cost: "Free to rebuild",
    youNeed: [
      "Your old GPT's instructions, copied to a document",
      "The files your GPT used, such as a price list, FAQ or SOP",
      "A list of any actions or outside apps your GPT used",
    ],
    steps: [
      {
        title: "Know what changed",
        body: "OpenAI retired custom GPTs on 11 December 2026. Enterprise and FedRAMP accounts are deferred to 28 February 2027. GPTs and their pages are no longer available. Your old chats stay in your history.\n\nIf you have not saved your instructions yet, check whether your GPT is still reachable on your account. If it is, copy them now.",
      },
      {
        title: "Try Migrate to plugin first, if you see it",
        body: "OpenAI's FAQ describes a Migrate to plugin option on the My GPTs page. It turns the GPT instructions into a skill and copies the knowledge files.\n\nThis option may not be shown on every account. If you do not see it, use the Project steps below.",
      },
      {
        title: "Create a new Project",
        body: "In the ChatGPT sidebar, choose New project. Give it the same name as your old GPT, so your team finds it easily.",
      },
      {
        title: "Paste your instructions",
        body: "Open the Project settings. Paste your old GPT instructions into the instructions field.\n\nRead them once. Remove any line that talks about actions or outside apps, because those will not work here.",
      },
      {
        title: "Upload the same files",
        body: "Upload the files your GPT used: your price list, your FAQ, your SOP, and similar files.\n\nThen ask the Project three questions your customers or team really ask. Compare the answers with the old GPT.",
      },
      {
        title: "Plan a rebuild for actions",
        body: "Custom actions do not transfer. If your GPT called other apps, for example to look up an order or save a lead, that part must be built again.\n\nWrite down what each action did. Then decide if you want it rebuilt, or if a person can do that step for now.",
      },
    ],
    watchOut: [
      "The date of 11 December 2026 comes from OpenAI's FAQ, which said the retirement was scheduled. Open the FAQ to confirm what happened on your account.",
      "Migrate to plugin is not shown on every account. OpenAI's page says availability differs.",
      "Actions do not transfer in any route. Test every answer that depended on an action.",
      "Enterprise and FedRAMP accounts have a later date, 28 February 2027.",
    ],
    sources: [
      {
        label: "OpenAI Help: Custom GPT retirement and migration FAQ",
        url: "https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq",
      },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "profile",
    keyword: "PROFILE",
    title: "Facebook is deleting additional profiles: save your business first",
    summary:
      "If you run business work from a second Facebook profile, export your data, move group admin to your main profile, and use a Page.",
    category: "changed",
    time: "20 minutes",
    cost: "Free",
    youNeed: [
      "Login to the additional profile",
      "Your main Facebook profile",
      "A list of groups the additional profile runs",
    ],
    steps: [
      {
        title: "Know what changed",
        body: "Meta is permanently deleting additional Facebook profiles. Your main profile is not affected. Pages are not affected.\n\nMeta's help page says after 15 January 2027. Read the watch-out below about the date.",
      },
      {
        title: "Export your information",
        body: "Switch into the additional profile. Then follow this path, as written on Meta's help page:",
        code: "Settings & privacy > Settings > Export your information > Create export",
      },
      {
        title: "Move group admin to your main profile",
        body: "If the additional profile runs a group, invite your main profile as an admin of that group. Then reassign the admin role to your main profile.\n\nDo this before the deletion date, so the group does not lose its admin.",
      },
      {
        title: "Use a Page for business work",
        body: "If the additional profile is your business identity, create a Page or use an existing one. Pages are not deleted.\n\nMove your business posts, links and contact details to the Page.",
      },
      {
        title: "Tell your customers where to find you",
        body: "Post from the Page about your new home. Update the Facebook link on your website and in your bio.",
      },
    ],
    watchOut: [
      "Meta's page shows two dates. The page body says after 15 January 2027. A footer on the same page, and many posts online, still say 14 December 2026. Open the help page and check the date it shows now.",
      "If you are not sure, finish all steps before 14 December 2026. That is safe for both dates.",
      "Menu names can change. Follow what your screen shows.",
    ],
    sources: [
      {
        label: "Meta Help: Additional Facebook profiles",
        url: "https://www.facebook.com/help/2053558612102773",
      },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "gmail",
    keyword: "GMAIL",
    title: "Gemini in Gmail is on for Workspace: use it well or switch it off",
    summary:
      "Gmail thread summaries and Help me write are on by default for Google Workspace users aged 18 and over. Admins can turn them off.",
    category: "changed",
    time: "10 minutes",
    cost: "Included in Workspace",
    youNeed: [
      "A Google Workspace account (not a personal Gmail account)",
      "A long email thread to try it on. Use a dummy thread if it has private details.",
    ],
    steps: [
      {
        title: "Know what changed",
        body: "On 10 November 2026, Google extended Gemini in Gmail to all Google Workspace users aged 18 and over. This covers AI Overview summaries of email threads and Help me write, the version that is not personalized.\n\nIt is on by default. Admins can turn it off.",
      },
      {
        title: "Open a long thread and read the summary",
        body: "Open a long email thread. If the feature is on for your account, a summary appears at the top. It shows who said what and what is still open.\n\nUse it to find your place. Still open the key emails yourself before you decide something important.",
      },
      {
        title: "Try Help me write",
        body: "Start a reply and use Help me write. Type one short line about what you want to say. For example:",
        code: "reply: we can deliver Friday",
      },
      {
        title: "Read every draft before you send",
        body: "Check names, dates, prices and promises. AI can get details wrong.\n\nEdit the draft so it sounds like you. Then send it.",
      },
      {
        title: "If you are the admin, decide for your team",
        body: "Decide whether your team should have this on. Google's post links to a Help Center page on managing Gemini access. Use that page to turn it off for your team if you want.\n\nTell your team what you decided and why.",
      },
    ],
    watchOut: [
      "The rollout is gradual, so you may not see it yet. It depends on your domain's release setting (Rapid or Scheduled Release).",
      "We did not verify the exact admin menu path. Use the Help Center page linked in Google's post.",
      "Do not paste a summary into a client message without reading the original emails for anything that matters.",
    ],
    sources: [
      {
        label: "Google Workspace Updates: Expanding Gemini in Gmail to more Google Workspace users",
        url: "https://workspaceupdates.googleblog.com/2026/11/expanding-gemini-in-gmail-to-more-Google-Workspace-users.html",
      },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "voice",
    keyword: "VOICE",
    title: "Teach Google Workspace your brand voice once",
    summary:
      "Skills in Google Workspace let you save reusable instructions for Gemini. Here is a brand voice skill you can paste and fill in.",
    category: "changed",
    time: "20 minutes",
    cost: "Edition not confirmed",
    youNeed: [
      "A Google Workspace account where Skills is available",
      "Three or four real emails you like, to use as examples",
      "A list of words you use and words you never use",
    ],
    steps: [
      {
        title: "Know what changed",
        body: "On 10 November 2026, Google announced Skills in Google Workspace and Workspace Studio. A skill is a set of reusable instructions that guide Gemini.\n\nYou can use skills in Gmail, Docs, Slides, Drive and Chat. Gemini can pick a skill by itself, or you can call it with an @ mention.",
      },
      {
        title: "Check that you have it",
        body: "Open this page with your Workspace account. If it does not load, your account may not have Skills yet.",
        code: "studio.workspace.google.com/skills",
      },
      {
        title: "Create a skill from the template below",
        body: "Create a new skill. You can start from one of the templates on the screen.\n\nPaste the text below and replace every part in square brackets with your own words. Keep it short and clear.",
        code: "Name: Brand voice\n\nWhen to use: Use this skill when writing or editing emails, proposals and messages for customers.\n\nTone:\n- [Example: friendly, clear and calm]\n- [Example: short sentences, plain words]\n\nWords to use:\n- [Example: \"happy to help\", \"next step\", \"by Friday\"]\n\nWords to avoid:\n- [Example: \"synergy\", \"ASAP\", \"per my last email\"]\n- Do not use exclamation marks more than once per message.\n\nSign-off:\n[Example: Thanks, and have a good day.\\n[Your first name], [Business name]]\n\nExample of a good reply:\n[Paste one real reply that sounds like your business.]\n\nRules:\n- Answer the question in the first sentence.\n- Do not make promises about price or dates. Leave those for a person to add.\n- If you are not sure about a fact, write [CHECK] so a person can fix it.",
      },
      {
        title: "Test it on a real draft",
        body: "Open a Gmail draft. Type @ and pick your skill. Ask Gemini to write or rewrite a reply.\n\nCompare the result with your own writing. If a word sounds wrong, add it to Words to avoid and test again.",
      },
      {
        title: "Share the rules with your team",
        body: "Tell your team that the skill exists and when to use it. Review it once a month. Add new words and new examples as your business changes.",
      },
    ],
    watchOut: [
      "Google says Skills is rolling out. Not every account has it yet.",
      "We could not verify which Workspace editions include Skills. Check Google's post and your admin before you plan around it.",
      "Always read what Gemini writes before you send it.",
      "Do not put private customer details or passwords in a skill. Treat it as shared text.",
    ],
    sources: [
      {
        label: "Google Workspace Updates: Skills in Workspace",
        url: "https://workspaceupdates.googleblog.com/2026/11/skills-in-workspace.html",
      },
    ],
    checked: "2026-12-07",
  },
];

/* Format D: stance pieces. Proof comes from our own client work, with no names. */
export const takes: Guide[] = [
  {
    slug: "start",
    keyword: "START",
    title: "Find your first automation in 10 minutes",
    summary:
      "You may not need an AI agent yet. Start with the task you repeat every day, and automate that first.",
    category: "take",
    time: "10 minutes, plus one week of notes",
    cost: "Free",
    youNeed: [
      "A notes app or a sheet of paper",
      "One week to write down your repeated tasks",
      "A timer or a clock",
    ],
    steps: [
      {
        title: "List the repeated tasks for one week",
        body: "For one week, write down every task you do again and again. Write one line each time you do it.\n\nExamples: copying an order into a message, sending a tracking link, moving a form answer into a sheet, typing the same reply.",
      },
      {
        title: "Score each task",
        body: "Give each task two scores from 1 to 5.\n\nTime: how many minutes it takes, and how often. Copy and paste: how much of it is only moving the same information from one place to another.\n\nMultiply the two scores. A high number means a good first candidate.",
      },
      {
        title: "Pick one that saves about an hour a day",
        body: "From the top of your list, pick one task that could save about an hour a day. Choose a task with clear steps that are the same every time.\n\nSkip any task that needs a lot of judgment. Those are harder to automate.",
      },
      {
        title: "Write the steps in plain words",
        body: "Write the task as a list: what starts it, what information moves, and where it must end up.\n\nIf the list is clear, a plain automation can do it, often with no AI at all.",
        code: "Starts when: [what happens first]\nInformation needed: [what moves]\nMoves from: [tool A]\nMoves to: [tool B]\nDone when: [what the person sees]",
      },
      {
        title: "Build it, then pick the next one",
        body: "Build the automation for that one task. Use it for a week and fix what breaks.\n\nThen go back to your list and take the next task. Only think about AI agents after your plain automations work.",
      },
    ],
    watchOut: [
      "Saving about an hour a day is a good target, not a promise. Your result depends on how often the task happens.",
      "Do not automate a messy process. Make the steps clear first.",
      "Plain automation is not always better than an agent. It is a good place to start.",
    ],
    proof:
      "One client had an order process that took 8 minutes per order, with about 50 orders a day. That is more than 6 hours of copying between a dashboard, Slack and email, every day. We built a plain automation in 3 days. It has no AI step. The order goes to the supplier in Slack, and when the supplier types the tracking number, the customer gets the tracking email. Another client runs many AI agents. That system worked, but it took weeks of fixes before it was reliable.",
    sources: [
      {
        label: "Our own client work (no public link)",
        url: "https://buildwithakash.in",
      },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "agents",
    keyword: "AGENTS",
    title: "Set up many AI agents so they stop failing",
    summary:
      "Most multi-agent problems come from the setup, not the model. Use one coordinator, split instruction files and a fixed handoff format.",
    category: "take",
    time: "1 to 2 hours",
    cost: "Free, plus AI model costs",
    youNeed: [
      "At least two AI agents that already work alone",
      "A place to keep text files, one folder per agent",
      "A list of what each agent is for",
    ],
    steps: [
      {
        title: "Use one coordinator agent",
        body: "In a bad setup, every agent talks to every agent. It becomes a mess, and mistakes multiply. Use a hub and spoke layout instead.\n\nPick one coordinator agent. All other agents talk only to the coordinator, and never to each other. The coordinator sends work out and collects the results.",
      },
      {
        title: "Split the instructions into files",
        body: "One giant instruction file can make an agent forget who it is. Split it into five short files in each agent's folder:\n\nIdentity: who the agent is and how it speaks.\n\nOperations: what work it does and the rules for that work.\n\nTools: which tools it can use and how to use them.\n\nChecks: what it checks on a schedule, and what it reports.\n\nMemory: the facts it should keep for a long time.",
        code: "agent-name/\n  identity.md\n  operations.md\n  tools.md\n  checks.md\n  memory.md",
      },
      {
        title: "Use one fixed handoff format",
        body: "Agents that pass work like a loose chat message lose details. Give every handoff the same four lines.\n\nPut this format in every agent's operations file, and tell them to use it every time.",
        code: "Status: [new / in progress / blocked / done]\nContext: [what the next agent must know]\nAction: [the one thing to do next]\nDeadline: [date and time, or none]",
      },
      {
        title: "Bonus: trim the instructions",
        body: "Long instructions can make replies slow. In one setup, replies took 25 to 30 seconds or more. We cut the system prompt from 22.5K to 10.7K tokens. We also lowered the thinking level and turned on streaming, all in the same round of fixes.\n\nRead your own instructions. Remove repeated lines and anything the agent does not need.",
      },
      {
        title: "Test with one real job",
        body: "Give the coordinator one real job that needs two agents. Read the handoff messages.\n\nIf a handoff is missing a field, fix the instruction and test again before you add more agents.",
      },
    ],
    watchOut: [
      "File names and settings differ between tools. Use these as a layout idea, and follow your tool's own documentation for where files go.",
      "The prompt size and speed numbers come from one setup. Your numbers will differ.",
      "More agents means more to maintain. Add one at a time.",
    ],
    proof:
      "We run many AI agents for one client, and it took weeks of fixes. Three problems broke it: every agent talked to every agent, one giant instruction file made agents forget who they were, and handoffs were loose messages. One coordinator, split instruction files and a four-line handoff format fixed them. The AI model stayed the same. Only the setup changed.",
    sources: [
      {
        label: "Our own client work (no public link)",
        url: "https://buildwithakash.in",
      },
    ],
    checked: "2026-12-07",
  },
];
