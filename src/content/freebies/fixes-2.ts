import type { Guide } from "./types";

export const fixes2: Guide[] = [
  {
    slug: "inbox",
    keyword: "INBOX",
    title: "Unsubscribe from all your newsletters in one place in Gmail",
    summary: "Use Gmail's Manage subscriptions page to see every sender and unsubscribe in a few clicks.",
    category: "fix",
    time: "2 minutes",
    cost: "Free (part of Gmail)",
    youNeed: ["A Gmail account on a computer", "The Manage subscriptions option in your Gmail menu"],
    steps: [
      {
        title: "Open Gmail on a computer",
        body: "Look at the menu on the left side. Click More to show the full list.",
      },
      {
        title: "Click Manage subscriptions",
        body: "You will see a list of senders who email you often. The list shows who sends you the most emails.",
      },
      {
        title: "Unsubscribe from what you do not need",
        body: "Click Unsubscribe next to each sender you no longer want. Then go to the next row.",
      },
      {
        title: "Finish the ones that open a website",
        body: "Some senders send you to their own website to unsubscribe. Open it and click once more.",
      },
      {
        title: "On Android",
        body: "Open the Gmail menu and choose Manage subscriptions.",
      },
    ],
    watchOut: [
      "Manage subscriptions is being rolled out slowly, in select countries. If you do not see it, your account may not have it yet.",
      "Some senders need you to finish on their website. Gmail cannot do that step for you.",
      "Menu labels can change. If a name is different on your screen, look for the closest one.",
    ],
    sources: [
      { label: "Gmail Help: Manage subscriptions", url: "https://support.google.com/mail/answer/15621070" },
      { label: "Google blog: Manage subscriptions", url: "https://blog.google/products-and-platforms/products/gmail/new-manage-subscriptions-unsubscribe/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "notes",
    keyword: "NOTES",
    title: "Get free notes from your client calls with Fathom",
    summary: "Connect Fathom to your calendar so it records your calls and writes a summary with action items.",
    category: "fix",
    time: "10 minutes",
    cost: "Free (Fathom Free plan)",
    youNeed: ["A free Fathom account", "Your calendar (the one you use for client calls)", "A video call app that Fathom supports"],
    steps: [
      {
        title: "Check the free plan",
        body: "Open fathom.ai/pricing. The Free plan says unlimited recordings and transcriptions, with instant AI summaries.",
      },
      {
        title: "Create your account and connect your calendar",
        body: "Sign up for Fathom Free. Connect the calendar where your client calls are listed.",
      },
      {
        title: "Check your meeting app",
        body: "Look on Fathom's site to confirm it supports the app you use for calls, such as Google Meet or Zoom.",
      },
      {
        title: "Tell your client before the call",
        body: "Say that the call is being recorded. Do this at the start, every time.",
      },
      {
        title: "Read the summary after the call",
        body: "When the call ends, Fathom gives you a summary. It also shows the action items, so you know what to do next.",
      },
    ],
    watchOut: [
      "Fathom Free has unlimited recordings, but the AI chat feature (Ask Fathom) is limited use.",
      "Always tell people you are recording. Rules about recording calls are different in each country.",
      "Google Meet's own note taking (Take notes for me) is not free. It needs a paid Google plan, so do not use it for this guide.",
      "Plans and limits can change. Check the pricing page before you rely on it.",
    ],
    sources: [
      { label: "Fathom pricing", url: "https://www.fathom.ai/pricing" },
      { label: "Google Meet Help: Take notes for me", url: "https://support.google.com/meet/answer/14754931" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "invoice",
    keyword: "INVOICE",
    title: "Put every invoice in one Gmail label",
    summary: "Make one Gmail filter that labels invoice, receipt and bill emails, so month end is one folder.",
    category: "fix",
    time: "5 minutes",
    cost: "Free (built into Gmail)",
    youNeed: ["Gmail open on a computer", "The search words below"],
    steps: [
      {
        title: "Test the search first",
        body: "Paste this into the Gmail search box and press Enter. Check that the results are invoices, receipts and bills.",
        code: "{invoice receipt bill} has:attachment",
      },
      {
        title: "Open the search options",
        body: "Click the Show search options icon inside the search box. Enter the same words as your search.",
      },
      {
        title: "Create the filter",
        body: "Click Search to check the results. Then click Create filter.",
      },
      {
        title: "Apply a label",
        body: "Choose the option to apply a label. Make a new label called Invoices.",
      },
      {
        title: "Include your old emails",
        body: "Tick the option to also apply the filter to matching conversations. Then click Create filter. Your old invoices get the label too.",
      },
      {
        title: "Use it at month end",
        body: "Open the Invoices label. Forward what your accountant needs.",
      },
    ],
    watchOut: [
      "This only puts your invoices under one label. It does not save them to Google Drive or Google Sheets.",
      "Read the results before you trust them. Some invoices come as links and not attachments, so they will not match has:attachment.",
      "If the filter box does not accept has:attachment, take it out and check the results again.",
      "Menu labels can change. Look for the closest name on your screen.",
    ],
    sources: [
      { label: "Gmail Help: Create rules to filter your emails", url: "https://support.google.com/mail/answer/6579" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "index",
    keyword: "INDEX",
    title: "Check if your website pages are on Google",
    summary: "Use Google Search Console to see which pages are on Google, which are not, and why.",
    category: "fix",
    time: "15 minutes",
    cost: "No price listed by Google",
    youNeed: ["A Google account", "Your website address", "A way to prove you own the site (Search Console will ask)"],
    steps: [
      {
        title: "Open Google Search Console",
        body: "Sign in and add your website if you have not added it yet. Search Console will ask you to confirm that you own it.",
      },
      {
        title: "Open the page indexing report",
        body: "Look for Pages in the menu. The report may be called Page indexing on your screen.",
      },
      {
        title: "Read the graph",
        body: "The graph shows how many pages are indexed (on Google) and how many are not.",
      },
      {
        title: "Read the reasons",
        body: "Find the table called Why pages aren't indexed. Click a reason to see the pages with that problem.",
      },
      {
        title: "Check one important page",
        body: "To check a single page, use URL inspection at the top. Paste the page address. If the page is not on Google, click Request indexing.",
      },
      {
        title: "After you fix a problem",
        body: "Click Validate fix. Google says this check can take about two weeks.",
      },
    ],
    watchOut: [
      "Not indexed is not always bad. Some pages should not be on Google.",
      "Google says a site with fewer than about 500 pages may not need the Pages report. For a small site, URL inspection on your key pages is often enough.",
      "The list of example pages is limited to 1,000 items.",
      "Menu names can change. Look for the closest name on your screen.",
    ],
    proof: "On one client website, all 62 of 62 pages are now on Google.",
    sources: [
      { label: "Search Console Help: Page indexing report", url: "https://support.google.com/webmasters/answer/7440203" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "clarity",
    keyword: "CLARITY",
    title: "See where visitors leave your website with Microsoft Clarity",
    summary: "Add Microsoft Clarity to your site to see heatmaps and recordings of real visits.",
    category: "fix",
    time: "15 minutes",
    cost: "Free, with no traffic limit",
    youNeed: ["A Microsoft Clarity account", "Access to your website (to add one code, or install a plugin)"],
    steps: [
      {
        title: "Sign up for Clarity",
        body: "Go to clarity.microsoft.com and create your account.",
      },
      {
        title: "Add your website as a project",
        body: "Create a new project and enter your website address. Use one project for each domain.",
      },
      {
        title: "Install the tracking code",
        body: "Paste the code that Clarity gives you into your website. If you use WordPress, you can install the plugin instead.",
      },
      {
        title: "Wait for visitors",
        body: "Clarity needs real visits before it can show you data. Come back after some people have visited.",
      },
      {
        title: "Look at the heatmaps",
        body: "A heatmap shows where people click and where they stop scrolling.",
      },
      {
        title: "Watch some recordings",
        body: "A recording replays one real visit, like a video. Look for places where people get stuck. Fix what you see.",
      },
    ],
    watchOut: [
      "Clarity keeps your data for 30 days. Save what you need before then.",
      "If you have visitors from the EEA, the UK or Switzerland, you need to ask for their consent. Without consent, some features do not work fully, such as full session replays.",
      "Do not claim to know why people leave from one recording. Watch several before you change your page.",
    ],
    proof: "We installed Clarity for one client website.",
    sources: [
      { label: "Microsoft Clarity FAQ", url: "https://learn.microsoft.com/en-us/clarity/faq" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "down",
    keyword: "DOWN",
    title: "Get an alert when your website goes down",
    summary: "Set up a free UptimeRobot monitor so you hear about downtime before your clients do.",
    category: "fix",
    time: "10 minutes",
    cost: "Free (UptimeRobot Free plan)",
    youNeed: ["A free UptimeRobot account", "Your website address", "An email address for alerts"],
    steps: [
      {
        title: "Create your account",
        body: "Go to uptimerobot.com and sign up for the free plan. No credit card is needed.",
      },
      {
        title: "Add a new monitor",
        body: "Click to add a new monitor. Choose the HTTP(s) type.",
      },
      {
        title: "Paste your website address",
        body: "Enter the full address of your site, for example https://yourdomain.com.",
        code: "https://yourdomain.com",
      },
      {
        title: "Check the interval",
        body: "On the free plan, UptimeRobot checks every 5 minutes.",
      },
      {
        title: "Choose where the alert goes",
        body: "Pick an alert contact, such as your email. Check on screen which alert types are on.",
      },
      {
        title: "Add your other sites",
        body: "The free plan has 50 monitors. Add your other sites, or your clients' sites, the same way.",
      },
    ],
    watchOut: [
      "The free plan does not send SMS or voice call alerts.",
      "Do not count on SSL certificate alerts on the free plan. UptimeRobot's pricing page is not clear about this.",
      "UptimeRobot says the free plan can be used for business and commercial sites, under its Fair Use Policy.",
      "With 5-minute checks, a very short problem may not be seen.",
    ],
    sources: [
      { label: "UptimeRobot pricing", url: "https://uptimerobot.com/pricing/" },
      { label: "UptimeRobot: who should use the free plan", url: "https://help.uptimerobot.com/en/articles/11604710-who-should-use-uptimerobot-s-free-plan" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "chat",
    keyword: "CHAT",
    title: "Make your Contact button open WhatsApp",
    summary: "Build a WhatsApp link with a ready message and paste it on your website button.",
    category: "fix",
    time: "5 minutes",
    cost: "Free link",
    youNeed: ["Your WhatsApp number with country code", "Access to edit the button on your website", "A phone to test the link"],
    steps: [
      {
        title: "Write your number in full",
        body: "Use your country code and then your number. Do not use a plus sign, spaces or dashes. Leave out zeros and brackets.",
      },
      {
        title: "Build the basic link",
        body: "Put your number after wa.me/. This example uses a sample number. Use your own.",
        code: "https://wa.me/919876543210",
      },
      {
        title: "Add a ready message",
        body: "Add ?text= and then your message. The message must be URL-encoded. A space becomes %20 and a comma becomes %2C.",
        code: "https://wa.me/919876543210?text=Hi%2C%20I%20want%20a%20quote",
      },
      {
        title: "Put the link on your button",
        body: "Open the button settings in your website editor. Paste the link as the button address.",
      },
      {
        title: "Test it on your phone",
        body: "Tap the button. WhatsApp should open with your message already typed.",
      },
    ],
    watchOut: [
      "Use your own number. 919876543210 is only a sample.",
      "Some site builders need spaces written as %20 in the text part. Test on a phone before you publish.",
      "WhatsApp's page about the link does not state a price. We rely on the app listing for the free part.",
      "The QR code and short link are features of the WhatsApp Business app, not the regular WhatsApp app.",
    ],
    sources: [
      { label: "WhatsApp Help: Click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
      { label: "WhatsApp Help: QR code for WhatsApp Business", url: "https://faq.whatsapp.com/888878128766436" },
      { label: "WhatsApp Business on the App Store", url: "https://apps.apple.com/us/app/whatsapp-business/id1386412985" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "form",
    keyword: "FORM",
    title: "Get an email when someone fills your Google Form",
    summary: "Turn on email notifications so new enquiries do not sit unseen in the Responses tab.",
    category: "fix",
    time: "1 minute",
    cost: "No extra cost listed",
    youNeed: ["A Google Form you own", "The email address on your Google account"],
    steps: [
      {
        title: "Open your form",
        body: "Open the form that collects your enquiries.",
      },
      {
        title: "Go to Responses",
        body: "Click Responses at the top of the form.",
      },
      {
        title: "Open the More menu",
        body: "Click More (the three dots).",
      },
      {
        title: "Turn on the notification",
        body: "Choose Get email notifications for new responses.",
      },
      {
        title: "Test it",
        body: "Fill in your own form once. Check that an email arrives in your inbox.",
      },
    ],
    watchOut: [
      "Check this setting on each form. Do not assume it is already on.",
      "Google's help page mentions new Forms limits from September 2026 for storage and responses. Read them before you collect many responses.",
      "Google's page says the Form notifications add-on gives more options, if you need them.",
      "Menu labels can change. Look for the closest name on your screen.",
    ],
    sources: [
      { label: "Google Docs Help: View and manage form responses", url: "https://support.google.com/docs/answer/139706" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "listing",
    keyword: "LISTING",
    title: "Add your business to Apple Maps and Bing",
    summary: "Claim your free listing on Apple Business and Bing Places so more people can find you.",
    category: "fix",
    time: "An afternoon, plus verification",
    cost: "Free",
    youNeed: ["Your business name, address, phone number and hours", "An Apple account for Apple Business", "A Microsoft account for Bing Places", "The same details you use on Google"],
    steps: [
      {
        title: "Sign up for Apple Business",
        body: "Go to business.apple.com/signup and sign in. Apple Business was called Apple Business Connect before.",
        code: "https://business.apple.com/signup",
      },
      {
        title: "Add your location",
        body: "In your browser, go to Brands, then Locations. Select your location, then Info. Add your details and photos.",
      },
      {
        title: "Verify your business",
        body: "Follow the steps on screen to verify. This can take days, so start early.",
      },
      {
        title: "Open Bing Places",
        body: "Sign in to Bing Places for Business. Search to see if your business is already listed.",
      },
      {
        title: "Claim or create the listing",
        body: "Claim the listing if it exists. If not, choose Create a new business. Check if the option to import from Google is offered.",
      },
      {
        title: "Verify with Bing",
        body: "Bing offers a PIN by phone, mail, email or text. Some options are not offered to everyone.",
      },
      {
        title: "Keep your details the same",
        body: "Use the same name, address and phone number on Apple, Bing and Google.",
      },
    ],
    watchOut: [
      "Apple Business is free in the US and in 200+ countries and regions. What is offered can vary by country.",
      "Apple's 2026 guide did not describe the verification method. Follow what the screen asks.",
      "Bing verification is not instant. A postcard can take 5 to 6 business days within the US, and longer for other countries. Wait at least 12 days before you contact support.",
      "Apple checks your photos before it shows them.",
    ],
    sources: [
      { label: "Apple Newsroom: Introducing Apple Business", url: "https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/" },
      { label: "Apple Business Connect guide", url: "https://support.apple.com/guide/apple-business-connect/welcome/web" },
      { label: "Bing Places for Business", url: "https://www.bing.com/forbusiness" },
      { label: "Bing Places: manage your listings", url: "https://www.bing.com/forbusiness/help/manageYourListings" },
    ],
    checked: "2026-12-07",
  },
];
