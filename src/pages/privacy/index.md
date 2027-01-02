---
title: Privacy Notice
description: What personal data wopee labs s.r.o. processes in Wopee.io, in AI assistant connections and on wopee.io, why, who receives it and how long it is kept.
custom_edit_url: null
wrapperClassName: legal-page mdx-wrapper
---

import Head from '@docusaurus/Head';
import TOCCollapsible from '@theme/TOCCollapsible';

<Head>
  <meta name="robots" content="noindex, follow" />
</Head>

# Privacy notice

This notice covers the Wopee.io cloud service (Commander at cmd.wopee.io), connections from AI assistants such as Claude and ChatGPT, the websites wopee.io and docs.wopee.io, and the [free tutorials](/learn/).

The controller is wopee labs s.r.o., Pujmanové 883/23, Podolí, 140 00 Praha 4, Czech Republic, ID No. 179 97 224. Write to [help@wopee.io](mailto:help@wopee.io) about anything on this page.

When your company uses Wopee.io to test its app, your company decides which personal data the tests touch. For that data your company is the controller and we are its processor, under our [Data Processing Agreement](/gdpr/).

_Last updated: 2 January 2027_

<TOCCollapsible toc={toc} className="legal-toc-mobile" />

## The Wopee.io service

### What we collect

- **Account.** You sign in with Google, GitHub or GitLab. We receive your name, email address and profile picture, and your username if you use GitHub. If a colleague invites you, we get your email address from them. We also keep your answer if you tell us where you heard about Wopee.io, and your Slack or Teams account if you link it.
- **Project content.** The address of the app you test, instructions, variables such as a test account, uploaded files, user flows, test cases and settings.
- **Run results.** The testing agent works in a real browser and records what it sees: screenshots, video, traces, logs and reports. If your app shows personal data during a run, the results can contain it. Use test data and a test account.
- **Billing.** If you pay by card, Stripe processes the payment. We keep your plan and subscription status.
- **Usage and support.** What you do in the service, such as creating a project or starting a run, and the messages and files you send to us or to the Assistant in Commander.
- **Technical data.** Data your browser or client sends with each request, such as your IP address.

We need your account data to give you access. Without it you cannot use Commander.

### Why we use it

- To run the service: sign you in, analyze your app, run tests and show you the results.
- To bill you.
- To help you, and to send you emails about your account, your tests and Wopee.io. When you create an account, we add you to our contact lists in HubSpot and Brevo.
- To keep the service secure, for example by limiting the number of requests from one address.
- To understand how Wopee.io is used, improve it and measure our marketing.

We never train AI models on your code, test data or screenshots.

## Connections from Claude, ChatGPT and other AI assistants

You can connect an AI assistant to one Wopee.io project. You sign in to Wopee.io, choose the project, and choose **Read only** or **Read and write**.

### What we process

- **The connection.** Which assistant is connected, your account, the project, the access level, and when the connection was created and last used.
- **The requests the assistant sends us.** For example which test to run, a search in our documentation, or the text of a test case. We don't receive the rest of your conversation, only what the assistant puts in a request.
- **Data of the connected project.** Test cases, run results, reports, links to screenshots and settings, when a request needs them. The value of a variable is masked when its name shows that it is a secret, such as `TESTING_PASSWORD`. Other variable values are not masked.

### Why, and who receives it

We use this data to do what you ask the assistant for and to keep the connection secure.

Our answers go to the assistant you connected. Its provider, for example Anthropic for Claude or OpenAI for ChatGPT, handles them under its own terms and privacy policy. Some answers contain links to screenshots. Anyone who has such a link can open the screenshot without signing in, for about one hour.

Do not type passwords or other secrets in the chat. Set them in Commander, under **More** › **Settings** › **Environment Variables**.

### How to disconnect

Open **More** › **Settings** › **MCP Connections** in Commander and disconnect the assistant. Its access ends with its next request. A connection that nobody uses for 90 days expires.

If you connected with an API key instead, delete the key under **More** › **Settings** › **API Keys**.

## Forms on wopee.io

When you subscribe to news, ask us to check your website or book a demo, we receive what you enter, such as your name, email address and website, and the page or campaign you came from. We use it to answer you, hold the meeting or send the news you asked for. HubSpot and Brevo process it for us.

## Cookies, analytics and session recording

- **On wopee.io**, Cloudflare counts visits without cookies. Google Tag Manager loads on every page to manage the other tools. It sets no cookies, but Google receives your IP address. Google Analytics, Google Ads, Meta (Facebook) Pixel, Microsoft Clarity, Smartlook and Leadfeeder load only after you allow them in the cookie banner. HubSpot loads after you allow it, or when you open our booking calendar or a HubSpot form. Leadfeeder can show us which company a visit comes from. The newsletter page loads a form from Brevo, and pages with videos load images and videos from YouTube (Google). These can receive your IP address and set cookies. The banner is run by Cookiebot, which stores your choice.
- **On docs.wopee.io**, Google Analytics loads when you open a page and sets cookies. Pages with videos load images from YouTube, and the video when you play it.
- **In Commander**, we load Google Analytics, Google Ads, Meta (Facebook) Pixel, Microsoft Clarity, Smartlook and HubSpot only after you have ticked the box on the log in or sign up page and signed in. You need to tick it to sign in. Without the tick, none of them loads, with one exception: if you open the chat with our team from the Help menu, HubSpot's chat loads and sets its own cookies. These tools set cookies or receive data such as your IP address, your browser and the pages you open. HubSpot also receives your email address, so it can link the pages you open to you. Microsoft Clarity and Smartlook are session recording tools: they can record how you use a page, including clicks, scrolling and text on the page or typed into it. Smartlook is set not to record form input, numbers, email addresses or IP addresses.

To change your choice on wopee.io, open the cookie button at the bottom left of the page and choose **Change your consent** or **Withdraw your consent**. You can also block cookies in your browser. Commander needs its own sign-in cookies to work.

## Who receives your data

We share personal data only with the companies that help us run, measure and market Wopee.io, with the services you connect yourself, and with authorities when the law requires it.

| Recipient | What for |
| --- | --- |
| Microsoft (Azure) | Hosting |
| AI model providers, including Microsoft (Azure OpenAI) | Analyzing your app, creating and running tests, the assistant in Commander |
| GitHub | The private repository of each project, and the runs and logs in it. Hosting docs.wopee.io |
| Google, GitHub, GitLab | Sign-in |
| Stripe | Payments |
| HubSpot | Contact records, forms, chat and support |
| Brevo | Sending email |
| Google (Workspace) | Internal records of sign-ups and of what happens in the service |
| Cloudflare | Hosting wopee.io and counting visits |
| Cookiebot | The cookie banner on wopee.io |
| YouTube (Google) | Videos on wopee.io, docs.wopee.io and in Commander |
| Google, Meta, Microsoft Clarity, Smartlook, Leadfeeder | Analytics, marketing and session recording, see [above](#cookies-analytics-and-session-recording) |
| Services you connect, such as Slack or an AI assistant | What you set up the connection for |

If your company uses its own AI model account with Wopee.io, model requests go to that account instead.

## Where your data is

Commander, run results, reports and variables are stored in the EU by default. Some recipients process data outside the EU. Project repositories and run logs are on GitHub, and requests to AI models can be processed outside the EU. For more, see [Security and data handling](https://docs.wopee.io/security/data-handling/).

## How long we keep it

| Data | How long |
| --- | --- |
| Account and project data | While you use Wopee.io. After your engagement ends, we delete it within 30 days, unless agreed otherwise in writing. |
| Playwright traces of runs | 3 days |
| Assistant connections | The connection works until you disconnect it, or until nobody has used it for 90 days. Its record is part of your account data. |
| Contact details for news | Until you unsubscribe or ask us to delete them |
| Billing records | As long as tax and accounting law requires |
| Server logs and backups | As long as we need them to run, secure and restore the service |

Our [Terms and Conditions](/terms-and-conditions/) set the limits for contracts under them: deletion within 180 days after the contract ends, and our right to keep using anonymized data.

A project admin can remove a project in Commander, under **More** › **Settings** › **Danger Zone**. This does not delete all of its stored data or its GitHub repository. To have them deleted, write to [help@wopee.io](mailto:help@wopee.io).

## Free tutorials

This part covers [wopee.io/learn](/learn/).

### What we collect, and why

- **Email address**, to tell you when a tutorial opens and, if you agree, to send you Wopee.io news.
- **Name and GitHub username**, to issue your certificate and its verify link.
- **Team details**: team size and what your team wants to learn, to plan the team material.

### Who processes it

HubSpot (forms and contact records) and Brevo (sending email).

### How long we keep it

Emails: until you unsubscribe or ask us to delete your data. Certificates: as long as the verify link exists, or until you ask us to delete them.

### The lab

The lab check sends nothing to us unless you opt in with `LEARN_SHARE=1`.

## Legal grounds

- **Contract**: running the service, billing and support.
- **Legitimate interests**: keeping the service secure, improving it, and contacting business customers.
- **Consent**: news by email where you signed up for it, and optional cookies on wopee.io. You can withdraw consent at any time.
- **Legal duty**: tax and accounting records.

## Your rights

You can ask us to show, correct, delete or transfer your personal data, or to limit how we use it. To delete your account, or to use any of these rights, write to [help@wopee.io](mailto:help@wopee.io).

If the data belongs to a company that uses Wopee.io, we may pass your request to that company.

### Your right to object

**You can object at any time to our use of your data for direct marketing, and we will stop.** You can also object when we rely on legitimate interests. Write to [help@wopee.io](mailto:help@wopee.io).

### Complaints

If you are not happy with how we handle your data, write to [help@wopee.io](mailto:help@wopee.io) and we will resolve it with you.
