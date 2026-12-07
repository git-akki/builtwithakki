import type { Guide } from "./types";

export const fixes1: Guide[] = [
  {
    slug: "visible",
    keyword: "VISIBLE",
    title: "Check that Cloudflare is not hiding your website from AI search",
    summary: "Open one Cloudflare setting and make sure AI search tools are allowed to read your site.",
    category: "fix",
    time: "About 2 minutes",
    cost: "Free on all Cloudflare plans",
    youNeed: [
      "A website that uses Cloudflare",
      "Your Cloudflare login",
      "Your domain name",
    ],
    steps: [
      {
        title: "Open the AI settings in Cloudflare",
        body: `Log in to Cloudflare and choose your site. Go to Security, then Settings.\n\nFilter by Bot traffic. Find the setting called "AI Crawler and Agent access policies".`,
      },
      {
        title: "Read the three rows",
        body: `You will see three behaviors: Search, Agent and Training. You choose an action for each one.\n\nCloudflare says the Search policy applies to crawlers that collect or index your content to answer questions about it later.`,
      },
      {
        title: "Allow Search. Choose Training yourself",
        body: `Set Search to allow, so AI tools can find you. Training is your choice. If you do not want AI companies to train on your pages, you can block it.\n\nSave your changes.`,
      },
      {
        title: "Optional: set one AI crawler by hand",
        body: `Cloudflare also has AI Crawl Control. Open its Security tab and look at the Crawlers table. Use the Actions column to Allow or Block one crawler.`,
      },
      {
        title: "Check your robots.txt file",
        body: `Open your own robots.txt in a browser. Look for AI bot names such as GPTBot or ClaudeBot followed by Disallow.\n\nIf you turned on the managed robots.txt, Cloudflare says it appears in seconds.`,
        code: `https://yourdomain.com/robots.txt`,
      },
    ],
    watchOut: [
      "Cloudflare does not block AI bots by default on new domains. This guide only matters if a block was switched on for your site.",
      "Cloudflare's managed robots.txt example names bots such as GPTBot, ClaudeBot and Google-Extended. It does not name OAI-SearchBot or PerplexityBot. So do not assume it blocks ChatGPT search. Check your own robots.txt.",
      "A Search policy set to Block can hide your site from AI search. Cloudflare's docs say this is possible but do not name the exact bots, so test it on your site.",
      "Obeying robots.txt is voluntary for bots. On the free plan, Cloudflare finds crawlers by their user agent name only.",
    ],
    proof:
      "On an author's website, Cloudflare's managed robots.txt had blocked the ChatGPT, Claude, Perplexity and Gemini crawlers. Nobody knew. We lifted it on 7 October.",
    sources: [
      { label: "Cloudflare: block AI bots and access policies", url: "https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/" },
      { label: "Cloudflare: manage AI crawlers", url: "https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/" },
      { label: "Cloudflare: AI Crawl Control overview", url: "https://developers.cloudflare.com/ai-crawl-control/" },
      { label: "Cloudflare: managed robots.txt", url: "https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "spam",
    keyword: "SPAM",
    title: "Stop your business emails going to spam (SPF, DKIM and DMARC)",
    summary: "Check your email security records in Gmail, fix them in your DNS, and test again.",
    category: "fix",
    time: "About 5 minutes",
    cost: "Free",
    youNeed: [
      "Access to your domain's DNS settings (for example in Cloudflare)",
      "Admin access to your mail provider (for example Zoho or Google)",
      "A Gmail address to test with",
    ],
    steps: [
      {
        title: "Check where you stand in Gmail",
        body: `Send a mail from your business address to a Gmail address. Open it in Gmail on a computer. Click More (next to Reply), then Show original.\n\nLook for SPF, DKIM and DMARC. Each one should say PASS.`,
      },
      {
        title: "Keep only one SPF record",
        body: `In your DNS, look at the TXT records that start with v=spf1. You must have only one. Two SPF records make SPF fail.\n\nIf you have two, merge the include parts into one record and delete the other. The values depend on your mail provider. This is only an example.`,
        code: `v=spf1 include:_spf.mx.cloudflare.net include:zoho.in ~all`,
      },
      {
        title: "Add the DKIM record",
        body: `Your mail provider (Zoho, Google and others) gives you one DKIM record. Copy it exactly. Add it in your DNS as a TXT record.`,
      },
      {
        title: "Add a DMARC record",
        body: `Add one more TXT record. The name (host) is _dmarc. Start with p=none. It only watches and does not block anything.\n\nUse a mailbox you really read in place of dmarc@yourdomain.com.`,
        code: `Name: _dmarc\nValue: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com`,
      },
      {
        title: "Test again",
        body: `Send yourself another mail. Open it, click Show original, and look for three PASS results.\n\nIf one still fails, check that you copied the record exactly.`,
      },
    ],
    watchOut: [
      "Gmail asks every sender for SPF or DKIM. Mail that is not authenticated can be marked as spam or rejected.",
      "DMARC is only mandatory for bulk senders (about 5,000 mails a day to Gmail). It is still recommended for everyone, so add it.",
      "p=none only watches. Do not move to a stricter policy until your mail passes SPF and DKIM.",
      "Menu names in Gmail, Cloudflare and Zoho can change. Follow what you see on your screen.",
    ],
    proof:
      "Our own domain had two SPF records and no DMARC record. We checked it with dig on 2026-12-05, then fixed it.",
    sources: [
      { label: "Gmail Help: email sender guidelines", url: "https://support.google.com/mail/answer/81126" },
      { label: "Gmail Help: view the full message (Show original)", url: "https://support.google.com/mail/answer/29436" },
      { label: "RFC 7208, section 4.5: more than one SPF record", url: "https://www.rfc-editor.org/rfc/rfc7208#section-4.5" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "maps",
    keyword: "MAPS",
    title: "Put your business on Google Maps for free",
    summary: "Create and verify a free Google Business Profile so people can find you when they search.",
    category: "fix",
    time: "About 10 minutes",
    cost: "Free",
    youNeed: [
      "A Google Account",
      "Your business name, category and area",
      "A phone or email that can receive a verification code",
    ],
    steps: [
      {
        title: "Check if you are already listed",
        body: `Search your business name and city on Google Maps. If a listing exists and nobody has claimed it, choose Claim this business, then Manage now.\n\nIf nothing shows, go to the next step.`,
      },
      {
        title: "Open the add page",
        body: `Go to this address and sign in with your Google Account.`,
        code: `business.google.com/add`,
      },
      {
        title: "Enter your details",
        body: `Type your business name. Choose your category. Add your area.`,
      },
      {
        title: "No shop? Choose service area",
        body: `If you visit customers and have no shop, choose the service area option. You do not need to show your address.`,
      },
      {
        title: "Verify",
        body: `Google shows the verification options it accepts for your business. Pick one and follow the steps.\n\nThe list can include a phone or SMS code, email, a live video call, a postcard or a video recording. You will only see the ones Google offers you.`,
      },
    ],
    watchOut: [
      "Google decides the verification methods. You cannot change them. A postcard or a live video call may not be offered to you.",
      "If you get a postcard, Google says the code usually arrives within 14 days and expires after 30 days.",
      "Video recording is only for eligible businesses, is done on a mobile phone and must be at least 30 seconds.",
      "Reviews of your profile can take up to 5 business days. Only businesses that meet Google's eligibility rules can have a profile.",
    ],
    proof:
      "We set up and verified a Business Profile for a coach (service area) and for a small shop. Both are live.",
    sources: [
      { label: "Google Business Profile Help: add or claim your business", url: "https://support.google.com/business/answer/2911778" },
      { label: "Google Business Profile Help: verify your business", url: "https://support.google.com/business/answer/7107242" },
      { label: "Google Business Profile Help: video verification", url: "https://support.google.com/business/answer/14271705" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "reviews",
    keyword: "REVIEWS",
    title: "Get a one-tap Google review link and QR code for your customers",
    summary: "Make a direct review link from your Business Profile and share it by WhatsApp or on a printed card.",
    category: "fix",
    time: "About 10 minutes",
    cost: "Free",
    youNeed: [
      "A verified Google Business Profile",
      "A computer (the QR code cannot be made on a phone)",
      "WhatsApp or a printer",
    ],
    steps: [
      {
        title: "Open your profile on a computer",
        body: `On a computer, go to business.google.com and sign in. Open your Business Profile.`,
      },
      {
        title: "Find Get more reviews",
        body: `Click Read reviews. Then click Get more reviews (the share icon).`,
      },
      {
        title: "Copy the link",
        body: `Copy the review link. It takes the customer straight to the review box.`,
      },
      {
        title: "Save the QR code",
        body: `Right-click the QR code and choose Save image as. Keep the file. You can print it.`,
      },
      {
        title: "Put them where customers are",
        body: `Send the link on WhatsApp after the job or sale. Put the QR code on a counter card. You can also print it on the bill.\n\nYou can use this message and paste your own link at the end.`,
        code: `Thank you for visiting us. If you were happy, please leave a short review here: PASTE-YOUR-LINK-HERE`,
      },
    ],
    watchOut: [
      "Do not give gifts or discounts in return for reviews. Google does not allow it.",
      "You can only make the QR code in a computer browser, not in the mobile app.",
      "Menu names can change. Follow what you see on your screen.",
    ],
    proof: "We set up a Google review link for a small shop.",
    sources: [
      { label: "Google Business Profile Help: get a link or QR code to ask for reviews", url: "https://support.google.com/business/answer/16816815" },
      { label: "Google Business Profile Help: review tips and rules", url: "https://support.google.com/business/answer/3474122" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "whatsapp",
    keyword: "WHATSAPP",
    title: "Reply to every WhatsApp lead with a greeting, an away message and quick replies",
    summary: "Turn on three settings in the WhatsApp Business app so no new message waits without an answer.",
    category: "fix",
    time: "About 5 minutes",
    cost: "Free app, optional paid extras",
    youNeed: [
      "The WhatsApp Business app (not the normal WhatsApp app)",
      "Your price list link",
      "Your business hours",
    ],
    steps: [
      {
        title: "Open the Tools tab",
        body: `Open the WhatsApp Business app and go to Tools. All three settings are there.`,
      },
      {
        title: "Set a greeting message",
        body: `Choose Greeting message. Turn on Send greeting message. Edit the text, choose Recipients, and Save.\n\nWhatsApp sends it to new customers, or to customers who come back after 14 days of no chat.`,
        code: `Hi, thank you for messaging [your business name]. We will reply soon. Our price list: [your link]`,
      },
      {
        title: "Set an away message",
        body: `Choose Away message. Turn it on and edit the text. Open Schedule and pick Always send, Custom schedule or Outside of business hours. The last one only works if you have set business hours.\n\nChoose Recipients and Save.`,
        code: `Thanks for your message. We are closed now. We will reply by [time] on [day].`,
      },
      {
        title: "Save a quick reply",
        body: `Choose Quick replies and tap the plus icon. Write the Message and a Shortcut, then Save.\n\nIn any chat, type / and your shortcut, for example /price. The full reply appears. You can save up to 50.`,
        code: `Shortcut: price\nMessage: Our prices start at [amount]. Full list: [your link]`,
      },
    ],
    watchOut: [
      "The greeting message switches off automatically if you connect Meta Business Agent.",
      "Media in quick replies is not supported on WhatsApp Web or Desktop.",
      "We checked the price on the App Store listing only: free to download, with optional paid extras such as Meta Verified. Check your own store listing.",
      "Menu names can change. Follow what you see on your screen.",
    ],
    sources: [
      { label: "WhatsApp Business Help: greeting message", url: "https://faq.whatsapp.com/501866148528310" },
      { label: "WhatsApp Business Help: away message", url: "https://faq.whatsapp.com/2565868990219715" },
      { label: "WhatsApp Business Help: quick replies", url: "https://faq.whatsapp.com/1791149784551042" },
      { label: "App Store: WhatsApp Business listing", url: "https://apps.apple.com/us/app/whatsapp-business/id1386412985" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "ping",
    keyword: "PING",
    title: "Get every website form lead as a Slack message on your phone",
    summary: "Build a form in Tally and connect it to Slack so each new lead pings you in seconds.",
    category: "fix",
    time: "About 10 minutes",
    cost: "Free (Tally + Slack)",
    youNeed: [
      "A free Tally account",
      "A Slack workspace and a channel for leads",
      "The Slack app on your phone",
    ],
    steps: [
      {
        title: "Build your form in Tally",
        body: `Go to tally.so and make a new form. Keep it short: name, phone, and what they need.`,
      },
      {
        title: "Connect Slack",
        body: `In the form, open Integrations. Choose Slack. Connect your workspace and pick the channel for your leads.`,
      },
      {
        title: "Send a test lead",
        body: `Fill in your own form. A message should appear in the Slack channel within seconds.`,
      },
      {
        title: "Turn on phone alerts",
        body: `Install Slack on your phone. Turn on notifications for the lead channel, so you see each lead when it arrives.`,
      },
      {
        title: "Put the form on your website",
        body: `Add the form link to your website. Reply while the person is still on your site.`,
      },
    ],
    watchOut: [
      "Tally says forms and submissions are unlimited on the free plan, within its fair use policy. The Slack integration is free for all Tally users.",
      "A form that sends leads to WhatsApp is not a free route. WhatsApp charges per message on its business platform (the API). Do not use this guide for that.",
      "We did not check the limits of your Slack plan. Look at them on Slack's own pricing page.",
      "Menu names can change. Follow what you see on your screen.",
    ],
    sources: [
      { label: "Tally Help: Slack integration", url: "https://tally.so/help/slack-integration" },
      { label: "Tally: pricing", url: "https://tally.so/pricing" },
      { label: "Meta: WhatsApp message pricing", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "calls",
    keyword: "CALLS",
    title: "Set up client call booking for free with Cal.com",
    summary: "Make a booking page that checks all your calendars, adds a Google Meet link, and can take payment.",
    category: "fix",
    time: "About 20 minutes",
    cost: "Free plan, Stripe fees apply",
    youNeed: [
      "A Cal.com account",
      "Your Google calendar (needed for the Google Meet link)",
      "A Stripe account, only if you want paid calls",
    ],
    steps: [
      {
        title: "Sign up",
        body: `Go to cal.com and sign up on the free plan.`,
      },
      {
        title: "Connect all your calendars",
        body: `Connect your work calendar and your personal calendar. Cal.com checks them, so people cannot book you when you are busy.`,
      },
      {
        title: "Make your event types",
        body: `Make one event type for each kind of call, for example 15 minutes, 30 minutes and a free audit call. The free plan gives you unlimited booking links.`,
      },
      {
        title: "Add Google Meet",
        body: `Open Apps, find Google Meet and click Install. Then open your event type and set Location to Google Meet.\n\nEvery booking now gets its own meeting link.`,
      },
      {
        title: "Optional: add a price",
        body: `Free calls often get no-shows. To charge a small fee, open Apps, find Stripe and click Install. Then set the price on the event type.\n\nTry this on a test event first, then delete it.`,
      },
      {
        title: "Share your link",
        body: `Copy your booking link. Put it on your website, in your bio and in your email signature.\n\nBook a test call from a second account, then cancel it.`,
        code: `cal.com/your-name/event-name`,
      },
    ],
    watchOut: [
      "Stripe takes its own fee on each payment. Check whether Cal.com shows any fee of its own on your screen before you charge.",
      "Cal.com's pricing page lists Stripe and PayPal payments on the free plan. Check the live page before you rely on it.",
      "Team features such as round-robin and removing Cal.com branding are paid. Teams is USD 12 per user a month, billed yearly.",
      "Calendly Free has one event type and one calendar connection. Its pricing table appeared to show no payments on Free, so confirm on its page.",
    ],
    proof:
      "The Book a call button on buildwithakash.in opens a Cal.com booking page. Both the site and the link returned 200 on 2026-12-05.",
    sources: [
      { label: "Cal.com: pricing", url: "https://cal.com/pricing" },
      { label: "Cal.com: Google Meet app", url: "https://cal.com/apps/google-meet" },
      { label: "Calendly: pricing", url: "https://calendly.com/pricing" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "hosting",
    keyword: "HOSTING",
    title: "Move your business website to hosting that allows business use",
    summary: "Read the rules of free hosts, then move a business site to a plan that fits.",
    category: "fix",
    time: "About 1 hour",
    cost: "Free options, with limits",
    youNeed: [
      "Your site files or project",
      "Login for your current host",
      "Access to your domain's DNS",
    ],
    steps: [
      {
        title: "Find out where your site is hosted",
        body: `Check which host and which plan your business website uses today. Look for the plan name in your host's account page.`,
      },
      {
        title: "Read the rules once",
        body: `Vercel's terms say a Hobby plan is only for your personal or non-commercial use. A business website is commercial.\n\nGitHub Pages says it is not for free hosting of an online business or an e-commerce site.`,
      },
      {
        title: "Choose a new home",
        body: `Netlify has a free plan with hard monthly limits that cannot be exceeded or cost you money. Cloudflare has free static asset requests with no limit.\n\nRead the terms of the one you pick, as the Watch out list explains.`,
      },
      {
        title: "Deploy and test",
        body: `Put the same site on the new host first. Open the temporary address the new host gives you and check every page.`,
      },
      {
        title: "Switch your domain",
        body: `When the new site works, point your domain's DNS to the new host. Keep the old site until you have checked your domain loads the new one.`,
      },
    ],
    watchOut: [
      "Vercel says a Hobby team can be paused for 30 days when it goes over limits. That is a separate rule from the non-commercial rule.",
      "GitHub Pages: a plain brochure site for a business is a grey area. Shops, payments and software services are clearly not allowed.",
      "Netlify says commercial projects are allowed on Free in a company blog post, not in its terms. Confirm on its pricing page before you move.",
      "Cloudflare: static asset requests are free and unlimited, but we did not check its commercial terms. Read them first.",
    ],
    sources: [
      { label: "Vercel: terms of service (section 4)", url: "https://vercel.com/legal/terms" },
      { label: "Vercel: Hobby plan", url: "https://vercel.com/docs/plans/hobby" },
      { label: "GitHub Pages: limits and usage rules", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits" },
      { label: "Netlify: pricing", url: "https://www.netlify.com/pricing/" },
      { label: "Netlify blog: the Free plan", url: "https://www.netlify.com/blog/introducing-netlify-free-plan/" },
      { label: "Cloudflare Workers: pricing", url: "https://developers.cloudflare.com/workers/platform/pricing/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "logo",
    keyword: "LOGO",
    title: "Show your logo in Gmail: the free part and the paid part",
    summary: "BIMI needs strict email security first, which is free, and then a paid certificate for your logo.",
    category: "fix",
    time: "Step 1: about 30 minutes",
    cost: "Step 1 free, step 2 about USD 1,400 a year",
    youNeed: [
      "Access to your domain's DNS",
      "Your logo as an SVG file",
      "A budget for the certificate, if you go on to step 2",
    ],
    steps: [
      {
        title: "Make your mail pass first",
        body: `Check SPF and DKIM. In Gmail, open a mail you sent, click More, then Show original. Both should say PASS.\n\nFix this before you change DMARC.`,
      },
      {
        title: "Start DMARC at p=none",
        body: `Add a DMARC record that only watches. Read the reports sent to your rua address and check that your real mail passes.`,
        code: `Name: _dmarc\nValue: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com`,
      },
      {
        title: "Move to quarantine or reject",
        body: `Only after your mail passes, change the policy to quarantine or reject. For BIMI, pct must be 100.\n\nThis is free and worth doing even if you never buy a logo.`,
        code: `v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@yourdomain.com`,
      },
      {
        title: "Get your logo as an SVG",
        body: `BIMI needs the logo as an SVG file. Ask your designer for one.`,
      },
      {
        title: "Decide on the certificate",
        body: `You need a VMC or a CMC from a certificate authority. A VMC needs a trademarked logo. A CMC is for a logo that is not trademarked.\n\nGoogle's Set up BIMI page gives the steps and the DNS record to publish at the end.`,
      },
    ],
    watchOut: [
      "BIMI is not free. The certificate is the paid part.",
      "A move to quarantine too early can send your own mail to spam if SPF or DKIM are not passing. Check your reports at p=none first.",
      "BIMI does not work with DMARC at p=none. A checkmark in Gmail only appears for senders with a VMC.",
      "One issuer (DigiCert) lists 12 months at USD 1,416, but its page is inconsistent. Treat it as roughly USD 1,400 a year and confirm. Google says a trademark can take 6 to 12 months. DigiCert says a CMC needs the logo in use for 12 months.",
    ],
    sources: [
      { label: "Google: set up BIMI", url: "https://knowledge.workspace.google.com/admin/security/set-up-bimi" },
      { label: "DigiCert: Verified Mark Certificates", url: "https://www.digicert.com/tls-ssl/verified-mark-certificates" },
      { label: "BIMI Group: FAQs for senders", url: "https://bimigroup.org/faqs-for-senders-esps/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "email",
    keyword: "EMAIL",
    title: "Set up a free business email before Gmail's January 2027 changes",
    summary: "Check if your Gmail setup uses features Google is ending, and try Zoho Mail's free plan for your own domain.",
    category: "fix",
    time: "About 30 minutes",
    cost: "Free (Zoho Forever Free)",
    youNeed: [
      "Your own domain and access to its DNS",
      "A Zoho account",
      "The Zoho Mail app or website",
    ],
    steps: [
      {
        title: "Check what your setup uses",
        body: `Google says that in January 2027 Gmail stops "Send as" for third-party accounts, Gmailify, and POP checking of other accounts. Open your Gmail settings and see if you use any of these.\n\nGoogle says Gmail-to-Gmail aliases and Google Workspace are not affected.`,
      },
      {
        title: "Sign up for Zoho Mail Forever Free",
        body: `Go to Zoho Mail's pricing page and choose the Forever Free plan. It covers one domain, up to 5 users and 5 GB each.\n\nCheck that the signup is offered in your region.`,
      },
      {
        title: "Add your domain",
        body: `Add your domain in Zoho. Zoho shows the DNS records it needs. Copy them exactly into your domain's DNS.\n\nKeep only one SPF record on the domain. If you already have one, merge Zoho's value into it.`,
      },
      {
        title: "Use the Zoho app or website",
        body: `Send and receive from your own address in Zoho's website or its app on your phone.`,
      },
      {
        title: "Optional: only forward in Cloudflare",
        body: `If you only need to receive, Cloudflare Email Routing forwards mail for your domain to an inbox you already have, such as Gmail. It needs Cloudflare DNS.\n\nPer Cloudflare's docs, open Email Service, then Email Routing, then Onboard Domain. Add a destination address and create a routing rule.`,
      },
    ],
    watchOut: [
      "Zoho Forever Free does not include IMAP or POP. You cannot connect it to other mail apps. You use Zoho's website or app.",
      "Zoho says the free plan is only in select data centers. We did not confirm that it is offered in India or any other region. Check the signup first.",
      "Google's pages do not say whether a custom-domain address using Send as through smtp.gmail.com is affected in January 2027. We could not confirm it either way. Read Google's page before you rely on it.",
      "Cloudflare's free sending only reaches addresses you have verified, so replies from your domain are not free there. Forwarding to Gmail works for receiving.",
    ],
    sources: [
      { label: "Gmail Help: changes to third-party account support", url: "https://support.google.com/mail/answer/17101213" },
      { label: "Gmail Help: send emails from a different address", url: "https://support.google.com/mail/answer/22370" },
      { label: "Zoho Mail: pricing", url: "https://www.zoho.com/mail/zohomail-pricing.html" },
      { label: "Zoho Mail: IMAP access", url: "https://www.zoho.com/mail/help/imap-access.html" },
      { label: "Cloudflare: Email Service pricing", url: "https://developers.cloudflare.com/email-service/platform/pricing/" },
      { label: "Cloudflare: enable Email Routing", url: "https://developers.cloudflare.com/email-routing/get-started/enable-email-routing/" },
    ],
    checked: "2026-12-07",
  },
  {
    slug: "sop",
    keyword: "SOP",
    title: "Make a free AI helper that answers your team's questions from your files",
    summary: "Create a Project in Claude or ChatGPT, give it one instruction, and upload your price list, policies and SOPs.",
    category: "fix",
    time: "About 15 minutes",
    cost: "Free plans, with limits",
    youNeed: [
      "A Claude or ChatGPT account",
      "Your price list, refund policy and SOP documents",
      "A list of questions your team asks most",
    ],
    steps: [
      {
        title: "Create a project",
        body: `In Claude or ChatGPT, open Projects and create a new project. Name it "Team help". Both have Projects on the free plan.`,
      },
      {
        title: "Paste one instruction",
        body: `Open the project's instructions and paste this. Change the words in brackets.`,
        code: `You are the help desk for our team at [business name]. Answer using only the files in this project. If the answer is not in the files, say: I do not know, please ask the founder. Use short, simple English. When the files give steps, list them in order.`,
      },
      {
        title: "Upload your files",
        body: `Add your price list, refund policy and SOP documents.`,
      },
      {
        title: "Test it",
        body: `Ask a question you know the answer to, for example "How do we refund a late order?". Compare the answer with your document. Fix the files or the instruction if it is wrong.`,
      },
      {
        title: "Share it with your team",
        body: `ChatGPT lists project sharing on the Free plan, with up to 5 collaborators. For Claude, open the sharing screen on your plan and check what it allows.\n\nIf sharing is not allowed on your plan, a paid plan may be needed.`,
      },
    ],
    watchOut: [
      "Claude free accounts can create up to 5 projects. ChatGPT Free allows 5 files per project, and 10 files at once. These numbers are from 2026-12-07 and can change.",
      "Free plans also have usage limits. Do not expect unlimited answers.",
      "The helper only knows what is in your files. Keep the files current, and check its answers on important topics.",
    ],
    sources: [
      { label: "Claude Help: create and manage projects", url: "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects" },
      { label: "OpenAI Help: using projects in ChatGPT", url: "https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt" },
    ],
    checked: "2026-12-07",
  },
];
