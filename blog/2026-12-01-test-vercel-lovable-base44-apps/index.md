---
slug: test-vercel-lovable-base44-apps
title: "Testing Apps Built With Vercel, Lovable or Base44: Clear the 3 Walls First"
og_punchline: "Clear the 3 walls first"
title_meta: "Test Vercel, Lovable and Base44 Apps With AI"
description: "Preview protection, Google-only sign-in and test users stop most AI test runs on Vercel, Lovable and Base44 apps. Fix each wall in a few minutes, then test."
tags: [vibe-coding, vibe-testing, ai-testing, getting-started, e2e-testing]
image: ./hero.webp
authors: marcel
---

About a third of the people who signed up to Wopee.io this autumn pointed the agent at an app built with Vercel, Lovable, Base44, Netlify, Google AI Studio or GitHub Pages. These apps are quick to build. They are also the apps where the first test run most often never reaches the app.

It's rarely the agent and rarely the app. It's one of three walls in front of the app:

1. **The URL isn't public.** A preview link that needs your Vercel or Lovable login.
2. **The only way in is Google.** The agent can type a password. It can't click through your Google account.
3. **There is no test user.** Sign-up needs an e-mail code or a phone number, so the agent can't make its own account.

Each wall takes a few minutes to clear. Here is how, per platform.

<!--truncate-->

## Why these walls matter more than anything else

Between 19 October and 26 November we looked at what happened after each sign-up, and the order is clear:

- **A login wall stopped 30 of 104 people who created a project.** With no test account, the agent explores only the pages a visitor can see, and writes tests about the sign-in page.
- **About 16 of 110 projects never reached the app at all.** A Vercel login page, a password-protected preview, a `localhost` address or a bot check.
- **About 12 projects got green tests that only checked the login page.** Green, but they proved nothing about the app.

On the free plan, only your first analysis is free. A first analysis that only sees a Vercel login page still uses it up. So check the three walls before you paste the URL.

## The 60-second check

Open your app's URL in a private browser window, signed out of everything. What you see is what the agent sees:

| You see | The wall | Fix |
| --- | --- | --- |
| Your app | none | Go ahead |
| "Log in to Vercel", a Lovable sign-in or a password page | 1. The URL isn't public | [Use a URL anyone can open](#wall-1-the-url-isnt-public) |
| Your app's sign-in page with only "Continue with Google" | 2. Google-only sign-in | [Add a password login for testing](#wall-2-google-only-sign-in) |
| Your sign-in page, but you have no test account | 3. No test user | [Create one test user](#wall-3-no-test-user) |

If the private window can't open it, the agent can't either.

## Wall 1: the URL isn't public

### Vercel

Vercel's Deployment Protection covers **preview deployments by default**. The agent opens your preview link and lands on "Log in to Vercel". Commander's URL check may even pass, because the login page answers with a redirect.

Pick one:

- **Test the production domain** (`your-app.vercel.app` or your own domain), if it's not protected.
- **Turn off Vercel Authentication** for the project in **Settings** › **Deployment Protection**.
- **Keep the protection and use Protection Bypass for Automation.** The agent can't send headers, so put the secret into the project URL:

  ```text
  https://<your-preview>.vercel.app/?x-vercel-protection-bypass=<secret>&x-vercel-set-bypass-cookie=true
  ```

  `x-vercel-set-bypass-cookie=true` makes Vercel set a cookie, so every page after the first gets through too. The secret is part of the project URL, so everyone in the project can see it. Use a secret made for testing and revoke it when you're done.

Netlify works the same way: password protection and team login on Deploy Previews stop the agent. Turn them off for the deploy you test.

### Lovable

The preview URL from **Open in new tab** needs a Lovable login with access to your project. Shared preview links work without one, but on the Free and Pro plans they expire after 7 days, and a test that runs every morning needs a URL that stays.

Use the **published** URL instead, `your-app.lovable.app` or your own domain. Click **Publish** and check **Who can view your site?**: **Public** lets the agent in. **Invite only** and **Your workspace** keep it out, because the agent's browser has no Lovable account.

### Base44

Base44 sets who can open the app under **Dashboard** › **Overview** › **App Visibility**.

- **Public:** the agent can open it. If your app has its own login, see walls 2 and 3.
- **Private:** only invited people can sign in. Anyone else gets an error, even with a valid password. Invite the test user's e-mail address before you start (wall 3).

### Google AI Studio, GitHub Pages and the rest

The rule is the same everywhere: the agent runs a real browser in the cloud. It reaches what a stranger on the internet reaches, and nothing else. `localhost`, an address in your office network and a VPN-only host are out of reach. For those, use a deployed preview or a quick tunnel: [Can the agent reach your app?](https://docs.wopee.io/guides/test-localhost/)

## Wall 2: Google-only sign-in

Lovable and Base44 both make "Sign in with Google" easy to add, and some apps end up with nothing else. The agent signs in by typing a user name and password into your form. It can't sign in to Google for you: no Google account, no phone for the second factor.

Two ways out:

1. **Keep a password login next to Google.** Lovable sets up e-mail and password together with Google by default, so check you didn't remove it. In Base44, keep **Email and password authentication** on in the authentication settings. Your users still see the Google button. The test user signs in with a password.
2. **No password login at all?** Upload a saved browser session (`auth.json`) under **More** › **Settings** › **Authentication** in Wopee.io. The agent then starts already signed in. Sessions expire, so you will upload a fresh one from time to time. [How to capture it](https://docs.wopee.io/guides/browser-local-storage/).

The same applies to sign-in by SMS code, a magic link or an authenticator app. The agent can't read your phone or your mailbox. [What works and what doesn't](https://docs.wopee.io/first-green-test/test-behind-a-login/#sso-mfa).

## Wall 3: no test user

The agent can't finish a sign-up that sends a 6-digit code to an inbox, asks for a phone number or shows a CAPTCHA. Create the account yourself, once, and give it to the agent.

**Lovable.** In your project, open **More** › **Users** and click **Add user** › **Create new user**. Enter an e-mail address and a password. Users created this way are confirmed automatically, so no code is sent. If your app uses your own Supabase project instead, add the user under **Authentication** › **Users** › **Add user** in Supabase and tick **Auto Confirm User**.

**Base44.** Sign up once in your app with an e-mail address you can read, and type in the 6-digit code it sends. After that, the account signs in with the password alone. On a **Private** app, invite that address first. You can see the user under **Dashboard** › **App Users**.

**Anything else.** Use a real account made for testing: not your own, not an admin unless you test admin features, no MFA.

Then give the account to the agent. In Wopee.io, open the project and go to **More** › **Settings** › **Environment Variables**:

- `TESTING_USERNAME`: the e-mail address
- `TESTING_PASSWORD`: the password

The agent never sees the values. It writes `${TESTING_USERNAME}` in the tests, and the value is filled in when a run types it. Don't put the password into the test instructions: the test generator can copy it into the tests. [Test an app behind a login](https://docs.wopee.io/first-green-test/test-behind-a-login/).

**Already ran an analysis without the account?** Re-run the tests you have before you start a new analysis. Re-running a test costs only that test's steps. A new analysis explores the whole app again, and on the free plan that counts against your 50 steps.

## One more thing: your app is live

A vibe-coded app is often one URL: the one you test is the one your users use. The agent's tests click real buttons. A sign-up test creates a real account on every run. A checkout test can place a real order.

Before you test, tell the agent what it must never do:

```text
MUST NOT:
- Submit a payment or place an order.
- Send e-mails or messages to anyone but the test user.
- Change or delete records the test did not create.
```

The first analysis runs up to 4 tests on its own, so give the rules before it starts: in **NEW PROJECT**, open **Advanced settings** and turn off **Explore the app and generate tests**. Paste the rules into **More** › **Settings** › **General** › **Project context**, then start a **New analysis**. [Project context](https://docs.wopee.io/guides/project-context/). The full set of rules: [Testing on production without placing real orders](/blog/test-on-production-without-real-orders/).

## Checklist

Before you paste the URL:

- [ ] The URL opens in a private window, signed out (no Vercel, Lovable or Netlify login page).
- [ ] The app has a password login, even if it also offers Google.
- [ ] A test user exists, confirmed, with no SMS or MFA step.
- [ ] You know what the agent must never do on this app.

After you create the project:

- [ ] `TESTING_USERNAME` and `TESTING_PASSWORD` are set under **More** › **Settings** › **Environment Variables**.
- [ ] You re-ran the existing tests before starting a new analysis.

## FAQ

**Can Wopee.io test my Vercel preview deployment?**
Yes, if the agent can open it: turn off Vercel Authentication for the deployment, or add Vercel's Protection Bypass for Automation secret to the project URL as query parameters.

**Can the agent sign in with Google?**
No. Give the test user a password login, or upload a saved browser session (`auth.json`).

**My Lovable preview link works for me. Why not for the agent?**
The preview URL requires your Lovable login. Test the published `lovable.app` URL instead.

**Does the agent create its own test account?**
Not when sign-up needs an e-mail code, an SMS code or a CAPTCHA. Create one test user yourself, once.

Want to see an AI agent test a Lovable app end to end? [AI Agent vs a Vibe-Coded App: 5 of 5 Bugs](/blog/ai-agent-vs-vibe-coded-app/).

:::tip Get started

Cleared the walls? [Paste your URL at cmd.wopee.io](https://cmd.wopee.io/login). Stuck on one of them? [Book a free 15-minute setup call](https://wopee.io/marcel/) and we'll clear it with you.

:::

## Sources

1. Sign-up data: Wopee.io Commander sign-ups 19 Oct – 26 Nov 2026, counts only.
2. Vercel: [Deployment Protection](https://vercel.com/docs/deployment-protection) and [Protection Bypass for Automation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).
3. Lovable: [Preview](https://docs.lovable.dev/features/projects/preview), [Authentication](https://docs.lovable.dev/features/authentication), [Website access](https://docs.lovable.dev/features/website-access).
4. Base44: [Managing login and registration](https://docs.base44.com/Setting-up-your-app/Managing-login-and-registration).
5. Wopee.io docs: [Can the agent reach your app?](https://docs.wopee.io/guides/test-localhost/) and [Test an app behind a login](https://docs.wopee.io/first-green-test/test-behind-a-login/).
