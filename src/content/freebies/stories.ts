import type { Guide } from "./types";

export const stories: Guide[] = [
  {
    slug: "recover",
    keyword: "RECOVER",
    title: "Recover failed subscription payments with one email flow",
    summary:
      "When a card fails, most customers leave without a word. A short email flow tells them why and asks them to fix it.",
    category: "story",
    time: "About 1 week for the full build",
    youNeed: ["Stripe", "WooCommerce with a subscriptions plugin", "MailerLite"],
    steps: [
      {
        title: "Find the leak first",
        body: "Open your Stripe failed payments list and your subscriptions that are on hold. Count them. This number tells you if the flow is worth building.",
      },
      {
        title: "Send the failure from Stripe to your email tool",
        body: "Stripe can send an event to another tool when a payment fails. This is called a webhook. Use it to tell MailerLite which customer failed and why.",
      },
      {
        title: "Tag the customer in MailerLite",
        body: "Add a tag such as payment-failed. The tag starts the email automation. When the payment later works, remove the tag.",
      },
      {
        title: "Write one email with the exact reason",
        body: "Say what happened in plain words: card expired, not enough balance, or another reason Stripe gives. Show progress if the plan has a fixed number of payments. Add one clear button to update the card.",
        code: "Subject: Your payment did not go through\n\nHi {first name},\n\nYour payment of {amount} on {date} failed.\nReason: {decline reason, for example: card expired}\n\nYou have paid {paid} of {total} payments so far.\nPlease update your card here: {update card link}\n\nIf you need help, reply to this email.",
      },
      {
        title: "Send a thank you when it works",
        body: "When the retry succeeds, send a short confirmation email. Remove the failed tag at the same time, so the customer does not get more reminders.",
      },
    ],
    watchOut: [
      "Stripe retries failed payments on a schedule that you can change in your Billing settings. The number of retries depends on your account. Check your own settings before you promise anything to customers.",
      "Send the reminder emails from your own tool, and keep them short and polite. The goal is to help the customer, not to chase them.",
      "Do not put full card details or private data in the email. Only the reason and a link.",
      "Built-in integrations between these tools change over time. Check what each one passes today before you build.",
    ],
    proof:
      "For an online course business, 60 subscriptions were on hold after failed payments and nobody had been emailed. After this flow, more than 30% of those customers came back. The build took about 1 week.",
    sources: [
      { label: "Stripe: Smart Retries", url: "https://docs.stripe.com/billing/revenue-recovery/smart-retries" },
      { label: "Stripe: Webhooks", url: "https://docs.stripe.com/webhooks" },
      { label: "WooCommerce: Subscriptions documentation", url: "https://woocommerce.com/document/subscriptions/" },
      { label: "MailerLite: Help center", url: "https://www.mailerlite.com/help" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "orders",
    keyword: "ORDERS",
    title: "Send new orders to your supplier in Slack and email the tracking number automatically",
    summary:
      "Stop copying orders between your website, Slack and email. One n8n flow does all three steps.",
    category: "story",
    time: "3 days",
    youNeed: ["Slack", "n8n", "Your supplier's API or a supplier who uses Slack", "A way to send email"],
    steps: [
      {
        title: "Write down the manual steps",
        body: "List every step one order takes today. In our case: copy the order from the website, paste it into Slack for the supplier, wait for tracking, then email the customer. Each step becomes one part of the flow.",
      },
      {
        title: "Start the flow when an order arrives",
        body: "In n8n, make a trigger that fires when your website gets a new order. Pass the order details to the next step.",
      },
      {
        title: "Post the order in a Slack channel",
        body: "Create a channel where your supplier works. n8n posts each order there with the items, the address and the order number.",
      },
      {
        title: "Let the supplier reply with the tracking number",
        body: "The supplier ships the order and types the tracking number and carrier in Slack. Agree on one fixed format so n8n can read it.",
        code: "Order #1234\nCarrier: DHL\nTracking: 1234567890",
      },
      {
        title: "Email the customer",
        body: "n8n reads the reply, builds the tracking link and sends the customer an email. Nobody touches the order from start to finish.",
      },
    ],
    watchOut: [
      "Test with a fake order first. Do not use real customer data while you build.",
      "If the supplier writes the tracking number in a different format, the flow cannot read it. Pin the format message in the channel.",
      "Add an alert for failed runs, so a stuck order does not wait unseen.",
    ],
    proof:
      "Each order took 8 minutes by hand, and the business had 50 orders a day. That is more than 6 hours of copy and paste every day. We built the flow in 3 days. After that, nobody had to be hired for this work.",
    sources: [
      { label: "n8n: Documentation", url: "https://docs.n8n.io/" },
      { label: "n8n: Slack node", url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/" },
      { label: "Slack: Developer docs", url: "https://docs.slack.dev/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "pdf",
    keyword: "PDF",
    title: "Draft 100 emails in about 30 minutes and send the client one PDF per automation",
    summary:
      "Connect Claude to your email tool, let it learn the brand tone, and review the drafts as simple PDFs.",
    category: "story",
    time: "About 30 minutes",
    youNeed: ["MailerLite account with your automations", "Claude connected to MailerLite", "The client's website copy for tone"],
    steps: [
      {
        title: "Connect Claude to MailerLite",
        body: "Use a connector (an MCP server) that lets Claude read your MailerLite account. Keep the access key private and never paste it into a document or a screenshot.",
      },
      {
        title: "Let Claude read the tone first",
        body: "Ask Claude to read the client's website and the existing emails before it writes. This keeps the new emails close to how the brand already sounds.",
      },
      {
        title: "Ask for one automation at a time",
        body: "Give the goal of each automation, the number of emails and the next action you want from the reader. Smaller requests give cleaner drafts.",
        code: "Read the website and my existing emails to learn the tone.\nThen write the emails for the automation called \"{automation name}\".\n- Number of emails: {number}\n- Goal of the sequence: {goal}\n- For each email: subject, preview text, body, one button\nKeep the tone plain and warm. Do not invent facts.",
      },
      {
        title: "Make one PDF per automation",
        body: "Ask Claude to put all emails of one automation into a single PDF. The client reads one file, writes comments and sends it back.",
      },
      {
        title: "Check and edit every email",
        body: "AI writes the first draft. You read each email, fix facts and change anything that does not sound right. Then load the final text into MailerLite.",
      },
    ],
    watchOut: [
      "Review is required. AI can write wrong details, so a person must check every email.",
      "Blur or remove client names and subscriber data before you show PDFs to anyone.",
      "Connectors change. Check which MailerLite connector you use and what it can do today.",
    ],
    proof:
      "For a client with many automations, Claude wrote 100+ emails and compiled one PDF for each automation. The supervised work took about 30 minutes. By hand, this is normally about 2 weeks.",
    sources: [
      { label: "MailerLite: Help center", url: "https://www.mailerlite.com/help" },
      { label: "MailerLite: Developer docs", url: "https://developers.mailerlite.com/docs/" },
      { label: "Claude: Connect tools with MCP", url: "https://docs.claude.com/en/docs/claude-code/mcp" },
      { label: "Model Context Protocol", url: "https://modelcontextprotocol.io/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "engine",
    keyword: "ENGINE",
    title: "Turn your course videos into a week of posts with one prompt",
    summary:
      "Put your own material into NotebookLM, connect it to Claude, and ask for the best moments as slides, hooks and captions.",
    category: "story",
    time: "About 1 week to build",
    youNeed: ["NotebookLM", "Claude Code", "Transcripts or notes of your own courses", "A connector between NotebookLM and Claude (an MCP server)"],
    steps: [
      {
        title: "Collect your source material",
        body: "Gather transcripts or notes from your courses, talks or calls. This is your own content, so the posts will use your own words.",
      },
      {
        title: "Load it into NotebookLM",
        body: "Create one notebook per course or topic and add the sources. NotebookLM reads everything you add and answers from it.",
      },
      {
        title: "Connect NotebookLM to Claude Code",
        body: "We used a custom MCP server for this. It is a small program that lets Claude Code ask NotebookLM questions. It is not a one-click feature, so plan some build time or ask a developer.",
      },
      {
        title: "Ask for the best moments",
        body: "Use one clear prompt. Ask for the parts of a course that would make a person stop and read.",
        code: "Find the 5 best moments from the course \"{course name}\".\nFor each moment give me:\n1. A hook of one line\n2. 6 carousel slides in simple words\n3. A caption of 3 short paragraphs\nUse only what is in the course. Quote the lesson it comes from.",
      },
      {
        title: "Edit and post",
        body: "Read the output, fix anything unclear and post. Keep a list of used moments so you do not repeat them.",
      },
    ],
    watchOut: [
      "The link between NotebookLM and Claude Code is a custom build. Do not expect to switch it on in a menu.",
      "Only upload material you own or have the right to use.",
      "Check the output against your source. Ask the tool to name the lesson each idea came from.",
    ],
    proof:
      "A client had more than 80 courses and no time to post about them. After we built this, one prompt gave slides, hooks and captions from the client's own material. It saves 10+ hours a week and the client is posting from it now.",
    sources: [
      { label: "NotebookLM Help", url: "https://support.google.com/notebooklm" },
      { label: "Claude Code: Connect tools with MCP", url: "https://docs.claude.com/en/docs/claude-code/mcp" },
      { label: "Model Context Protocol", url: "https://modelcontextprotocol.io/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "plugin",
    keyword: "PLUGIN",
    title: "Track payments for a fixed-length payment plan inside WooCommerce",
    summary:
      "If customers pay in 12 instalments, you need to see how many they paid and how many are left. Here is what to track.",
    category: "story",
    youNeed: ["WordPress with WooCommerce", "A subscriptions plugin for WooCommerce", "Your list of past payments as a CSV file", "A developer, if you want to build the plugin"],
    steps: [
      {
        title: "Write down your plan rules",
        body: "How many payments does a customer commit to? How much is each payment? These rules decide what the tracker must count.",
      },
      {
        title: "Choose what to store per customer",
        body: "Keep the same small set of values for every customer. Store them on the order so your team sees them in one place.",
        code: "Payments committed: 12\nPayments completed: 4\nPayments remaining: 8\nAmount per payment: {amount}\nStatus: active\nFirst payment date: {date}\nLast payment date: {date}",
      },
      {
        title: "Update the count on every renewal",
        body: "When a renewal payment succeeds, add 1 to payments completed. WooCommerce Subscriptions gives plugins a hook for this event, so the counter can change by itself.",
      },
      {
        title: "Import the old payments",
        body: "Customers paid before your tracker existed. Import those payments from a CSV file so every counter starts with the right number.",
      },
      {
        title: "Show it on the order screen",
        body: "Add a small box on each order in the admin. Your team reads paid, remaining and last payment without a spreadsheet.",
      },
    ],
    watchOut: [
      "WooCommerce Subscriptions can set a fixed length. Check first if that already covers you. In our case, it did not show per-customer payment progress or handle the old imported payments.",
      "Test the CSV import on a copy of your site first. Wrong data in the counter is worse than no counter.",
      "A custom plugin needs updates. Check it again after major WooCommerce or WordPress updates.",
    ],
    proof:
      "For an online course business, customers paid for a course in 12 payments. We built a small plugin that tracks paid, remaining and last payment for each customer. It imports old payments from CSV and updates the counter by itself on each renewal.",
    sources: [
      { label: "WooCommerce: Subscriptions documentation", url: "https://woocommerce.com/document/subscriptions/" },
      { label: "WooCommerce Subscriptions", url: "https://woocommerce.com/products/woocommerce-subscriptions/" },
      { label: "Stripe: Webhooks", url: "https://docs.stripe.com/webhooks" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "formula",
    keyword: "FORMULA",
    title: "Write a 7-slide Instagram carousel that gets comments",
    summary:
      "Each slide has one job, and the last slide asks for one word in the comments. Fill in this template.",
    category: "story",
    youNeed: ["An Instagram account", "A topic you know well", "A carousel design tool you already use", "A freebie to send (a PDF, a checklist or a template)"],
    steps: [
      {
        title: "Pick one basic skill",
        body: "Choose something simple that your customers do or want. The carousel explains it in a fresh way.",
      },
      {
        title: "Fill in the 7 slides",
        body: "Give each slide one job. Keep each slide to a few words.",
        code: "Slide 1: Explain a simple thing like science. \"The [physics / chemistry / psychology / economics] of [basic skill]\"\nSlide 2: What goes wrong. \"Get it wrong = [visible problem]\"\nSlide 3: Say the opposite of what most people believe. \"[X] is not [Y]. It is [Z].\"\nSlide 4: A rule of three. \"3 [things] = 3 [results]\"\nSlide 5: Exactly 3 types\nSlide 6: Common mistakes\nSlide 7: \"Comment [WORD] and get [freebie]\"",
      },
      {
        title: "Make slide 7 ask clearly",
        body: "Tell people exactly what to do and what they get. One word, one freebie.",
      },
      {
        title: "Send the freebie",
        body: "Have a way to reply to every comment with the freebie, by hand or with a tool like ManyChat. Make the freebie match the topic of the carousel.",
      },
    ],
    watchOut: [
      "Numbers like views can mean different things on Instagram (views, reach). Check your own insights and read the label.",
      "Do not copy the exact words of someone else's carousel. Use the structure and write your own content.",
      "Ask a client before you show their account or insights. If you do not have permission, show only the numbers.",
    ],
    proof:
      "One carousel for a client got 36,000 views, 1,175 comments, 533 saves and 59 follows. It was not an ad. It used these 7 slides and ended with a one-word comment request for a freebie.",
    sources: [
      { label: "Instagram Help Center", url: "https://help.instagram.com/" },
      { label: "ManyChat: Help center", url: "https://help.manychat.com/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "leads",
    keyword: "LEADS",
    title: "Send Instagram leads into MailerLite with the keyword, interest and freebie tags",
    summary:
      "ManyChat can pass a name and an email. A direct call to MailerLite can pass much more, so each lead gets the right email from day one.",
    category: "story",
    cost: "Paid ManyChat plan needed",
    youNeed: ["ManyChat", "MailerLite", "A MailerLite API key (keep it private)", "One freebie per post"],
    steps: [
      {
        title: "Give every post its own flow",
        body: "Each post gets its own ManyChat automation. When a person comments the keyword, ManyChat sends the DM and asks for their email.",
      },
      {
        title: "Give every post its own MailerLite group",
        body: "Create one group per post, named after the post. Then you know which post each lead came from.",
      },
      {
        title: "Create the custom fields in MailerLite",
        body: "Add these fields once. The names below are examples. Use names that make sense to you.",
        code: "lead_post_keyword\nlead_interest\nfreebie_delivered\nlead_date",
      },
      {
        title: "Call MailerLite from ManyChat",
        body: "Add an external request step in ManyChat after you get the email. It sends the email, the group and the field values to MailerLite in one call. If the subscriber already exists, MailerLite updates them.",
        code: "POST https://connect.mailerlite.com/api/subscribers\nAuthorization: Bearer {your MailerLite API key}\nContent-Type: application/json\n\n{\n  \"email\": \"{email}\",\n  \"groups\": [\"{group id}\"],\n  \"fields\": {\n    \"lead_post_keyword\": \"{keyword}\",\n    \"lead_interest\": \"{interest}\",\n    \"freebie_delivered\": \"yes\",\n    \"lead_date\": \"{date}\"\n  }\n}",
      },
      {
        title: "Start the right email sequence",
        body: "Set each group to start its own automation. A good order is value, value, value, then your offer for that topic.",
      },
    ],
    watchOut: [
      "When we built this, the built-in ManyChat to MailerLite link passed only name and email. Check the current integration page, because it may now pass more.",
      "Never share your API key in a screenshot, a video or a document. Blur subscriber emails too.",
      "A new group and a new flow for every post is more work. It pays off when you sell different things to different leads.",
      "We used ManyChat Pro at EUR 15 a month for two Instagram accounts. Check current prices.",
    ],
    proof:
      "For one client, every post had its own ManyChat automation and its own MailerLite group. An API call added the keyword, the interest, whether the freebie was sent and the date to each lead. Every lead then got the right emails from the first day.",
    sources: [
      { label: "MailerLite API: Subscribers", url: "https://developers.mailerlite.com/api/subscribers" },
      { label: "MailerLite: Developer docs", url: "https://developers.mailerlite.com/docs/" },
      { label: "ManyChat: Help center", url: "https://help.manychat.com/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "google",
    keyword: "GOOGLE",
    title: "Get a new website found: Search Console, Bing and Clarity checklist",
    summary:
      "A website that goes live is not yet known to Google. Three free tools fix that and show you what visitors do.",
    category: "story",
    cost: "Free",
    youNeed: ["Your website", "Your sitemap link (usually yourdomain.com/sitemap.xml)", "A Google account and a Microsoft account"],
    steps: [
      {
        title: "Add your site to Google Search Console",
        body: "Add your website as a property and prove you own it. The setup asks you to add a DNS record or a tag.",
        code: "https://search.google.com/search-console",
      },
      {
        title: "Send your sitemap",
        body: "In Search Console, open Sitemaps and enter the sitemap link. Then check the Pages report to see how many pages Google has indexed.",
        code: "https://yourdomain.com/sitemap.xml",
      },
      {
        title: "Import your site into Bing Webmaster Tools",
        body: "Bing can import your site from Google Search Console. It copies your settings and sitemaps, so you do not repeat the work.",
      },
      {
        title: "Install Microsoft Clarity",
        body: "Add the Clarity tracking code to your website. It is free. It shows heatmaps and recordings, so you see where people click and where they leave.",
      },
      {
        title: "Search for your own name",
        body: "After some time, search for your brand name on Google and Bing. Check that your site appears and that the indexed page count looks right.",
      },
    ],
    watchOut: [
      "Search rankings move. Check the current result, not an old screenshot.",
      "It takes time before pages appear. Do the setup in one session, then check back later.",
      "Clarity records visitor behaviour. Add it to your privacy notice, and follow the cookie rules that apply to your visitors.",
      "Ask your client before you show their name or site in public.",
    ],
    proof:
      "For an author's website, all 62 of 62 pages are indexed on Google. The site is number 1 on Google and number 2 on Bing for her name. We added Search Console with the sitemap, imported the site into Bing Webmaster Tools, and installed Clarity.",
    sources: [
      { label: "Google Search Console Help", url: "https://support.google.com/webmasters" },
      { label: "Bing Webmaster Tools Help", url: "https://www.bing.com/webmasters/help" },
      { label: "Microsoft Clarity documentation", url: "https://learn.microsoft.com/en-us/clarity/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "fast",
    keyword: "FAST",
    title: "Make a slow AI bot faster with 4 fixes",
    summary:
      "If your team waits too long for the AI bot, the cause is often a long instruction, not the AI. Trim it first.",
    category: "story",
    youNeed: ["Access to your bot's system prompt (its standing instructions)", "The bot's settings", "Slack, or the place where your team uses the bot"],
    steps: [
      {
        title: "Measure the wait",
        body: "Ask the bot a normal question and note the time to the full answer. Do it a few times. This is your starting number.",
      },
      {
        title: "Cut the system prompt",
        body: "The bot reads its full instructions on every reply. Remove anything that is not needed for the job. Move rarely used rules out of the main prompt.",
      },
      {
        title: "Lower the thinking",
        body: "If your setup has a thinking or reasoning level, set it lower for simple work. The bot spends less time before it answers.",
      },
      {
        title: "Turn on streaming",
        body: "Streaming shows the answer as it is written, instead of after it is done. The wait feels shorter and people keep using the bot.",
      },
      {
        title: "Use a cheaper model for small jobs",
        body: "Keep the strongest model for the coordinator, the agent that plans the work. Use a cheaper model for the other agents.",
      },
    ],
    watchOut: [
      "Measure again after each change. Change one thing at a time, so you know what helped.",
      "A shorter prompt can lose a rule you needed. Test with real questions after you cut.",
      "Not every setup has all four settings. Check what your tool supports.",
      "We do not give a cost saving number. Check your own bill before and after.",
    ],
    proof:
      "A client's AI bot took 25 to 30 seconds or more to reply, and people stopped using it. We cut the system prompt from 22.5K tokens to 10.7K tokens, lowered the thinking, turned streaming on and used a cheaper model for every agent except the coordinator.",
    sources: [
      { label: "Claude API: Streaming messages", url: "https://docs.claude.com/en/api/messages-streaming" },
      { label: "Claude API: Extended thinking", url: "https://docs.claude.com/en/docs/build-with-claude/extended-thinking" },
      { label: "Slack: Developer docs", url: "https://docs.slack.dev/" },
    ],
    checked: "2026-12-07",
  },
];
