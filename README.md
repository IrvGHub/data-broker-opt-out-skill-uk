# UK data broker opt-out skill for Claude Desktop

A UK adaptation of [ghostayame's data-broker-opt-out-skill](https://github.com/ghostayame/data-broker-opt-out-skill), which was written with US residents in mind. This version asks for a UK location and writes requests under UK GDPR and the Data Protection Act 2018.

> **Early version.** The Chrome, email and CAPTCHA steps come from the original skill, unchanged. The UK list, the UK GDPR request wording and the UK routes are new, and haven't yet been tested against every site. Try it on one category first, and open an issue if a form, email step or link doesn't work. This is not legal advice.

A skill that finds the sites exposing your personal information, then gets it removed. Claude searches for you, writes a removal request for each site, and submits them through Chrome and email. You approve what gets sent.

There's nothing to code, and no terminal, Python or API key.

**Built on [data-brokers-list](https://github.com/cvs0/data-brokers-list) by [cvs0](https://github.com/cvs0) and its [contributors](https://github.com/cvs0/data-brokers-list/graphs/contributors).** Their open list tells this skill which brokers exist and where to opt out. If the skill helps you, please give their project a star.

## How it works

To begin, Claude asks for your **full name**, your **town or city and postcode area**, and which **category** to work through: People search, Background checks, Marketing, Credit and financial, Public records, or Other.

1. **Find.** Claude searches the web and the major people-search sites, and lists each one that shows your information: what it shows, and the exact opt-out link. It looks each site up across every category in the broker list to find that link, and checks the site itself if there's no entry. Sites that visibly have your data are marked **High priority**. Claude then ranks the category you picked: the biggest and most visible sites are **Medium**, and the rest are **Low**.
2. **Write.** You get a ready-to-send request for each site, in the format it needs: a form, an email, or a link to visit and confirm.
3. **Connect.** Claude helps you connect Chrome and your email, if they aren't connected yet.
4. **Submit.** Claude works from High to Medium to Low, and submits your request to each site. You approve the email text and the list of companies once, and Claude sends them for you. Then it finds each confirmation email, opens the link or enters the code, finishes any steps left, and keeps a tracker, so you can stop and carry on later.

The skill reads this repo's UK broker list first, then the wider [cvs0/data-brokers-list](https://github.com/cvs0/data-brokers-list/tree/main/brokers). Both are loaded fresh every time.

## What it can't do

- **Guarantee removal.** A company may decline, or ignore a request.
- **Keep you off for good.** Data can come back when a broker collects it again. Recheck every few months.
- **Do the human parts.** You complete CAPTCHAs, legal certifications and terms. Claude fills in everything else, gathers them so you can do several at once, and renames those tabs to start with **👉 YOU**, so you can see which ones need you.
- **Handle ID.** It won't enter National Insurance numbers, passport or driving licence numbers, ID documents, passwords or payment details.
- **Give legal advice.**

## What you need

| | Needed for | Notes |
| --- | --- | --- |
| [Claude Desktop](https://claude.com/download) | Everything | Skills work on every plan |
| "Code execution and file creation" turned on | Skills | In Settings > Capabilities. Claude needs this to load skills; you don't write or run any code |
| [Claude in Chrome](https://support.claude.com/en/articles/12012173) | Checking sites and filling in forms | Paid plans. Connect it before you start. Many people-search sites refuse Claude's built-in browser, so that's only a backup |
| An email [connector](https://claude.com/docs/connectors/getting-started) | Sending requests, reading replies and keeping them out of your inbox | Recommended. See "Email" below |

Without a browser or email connection, the skill searches the web and gives you the links and ready-to-paste requests to send yourself.

## Email

Many companies take opt-outs by email, and most confirm by email. With a connector, Claude can send the requests, read the replies and file them for you.

| Your mailbox | Connector | Good to know |
| --- | --- | --- |
| Gmail or Google Workspace | [Gmail](https://claude.com/docs/connectors/google/gmail) | On Team and Enterprise plans, an owner turns it on first |
| Outlook or Microsoft 365 | [Microsoft 365](https://claude.com/docs/connectors/microsoft/365) | Work and school accounts need an administrator's approval. Personal Outlook.com and Hotmail accounts may only be offered on individual plans |
| Another provider | Search the connector directory | Examples are Fastmail and Titan Email. What each can do varies |

**Your inbox stays clear.** Claude offers to keep everything in one label or folder called "Data Broker Opt-Outs". If your connector can create a filter or rule, new replies go there automatically. If not, Claude sorts them after each batch. It never deletes your mail.

**You stay in control.** Depending on your settings, Claude may ask you to approve each email in the app as well.

## Install it

1. Download `uk-data-broker-opt-out.skill` from this repo's Releases page. If there isn't one, download the repo as a ZIP, unzip it, and zip the inner `uk-data-broker-opt-out` folder, the one with `SKILL.md` directly inside.
2. In Claude Desktop, open **Plugins** in the sidebar.
3. Select **Add**, then **Upload plugin**, and choose the file.
4. Check that it's turned on under **Your plugins**.

If your sidebar says **Customize** instead, go to **Customize > Skills**, select **+**, then **Create skill**, then **Upload a skill**.

On Team and Enterprise plans, an owner may need to allow uploads. See [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) for current steps.

## Start

Open a new chat and say:

> Help me find and remove my personal information from data brokers.

You can also ask for one step at a time:

> Search the internet for everything you can find about me, and list every data broker and people-search site exposing my information.

> Write me the exact removal request to send to each of these sites.

> Now use Chrome to go to each site and submit my request. Send the emails from my connected account, and keep the replies out of my inbox.

Later, to carry on:

> Continue my data broker opt-outs. Here's my tracker.

Connect Chrome and your email before you start. Keep Chrome open while Claude works, and expect it to ask you to allow some sites. If Claude has a "Preferred browser" setting in your app, choose Claude in Chrome.

## Your privacy

- The skill contains no personal information and sends nothing to its authors.
- Your details go to Claude, and to each company you approve a request to. A company needs something to match your record, so the skill uses your name, email, town and postcode area, and asks before giving more.
- Your town and postcode area are used to pick out the right listings and match records.
- Searching for yourself puts your name and town into search engines and the sites being checked.
- The tracker stays in your own account unless you share it.
- Browsers and email carry risks when an AI uses them. Read Anthropic's [guide to using Claude in Chrome safely](https://support.claude.com/en/articles/12902428) first.
- Use it only for yourself, or for someone who has authorised you.

## Good to know

- **UK law.** Requests cite UK GDPR: erasure (Article 17) and objection to direct marketing (Article 21). Companies normally have one calendar month to respond, and the skill chases at that point. If a company ignores you, Claude can help you draft a complaint to the [ICO](https://ico.org.uk/) for you to submit.
- **UK broker list.** The repo has its own list at `uk-data-broker-opt-out/data/uk-brokers.csv`, built from companies' own pages and regulator reports. It has 32 entries, each with the opt-out route taken from the company's own page and the date it was checked. Some are marked `verified-link` where the page was only seen in a search result or stored copy. It's small and growing, and contributions are welcome: see CONTRIBUTING.
- **Mostly US wider list.** The wider list it also reads is mostly US companies. The skill sets US-only brokers aside unless you have a US connection, and adds UK routes such as the open electoral register opt-out, the Telephone Preference Service, the Mail Preference Service and 192.com. It checks each of these live rather than relying on stored links.
- **Credit and financial** opt-outs mostly cover marketing use of your data. They're separate from your credit file, corrections and disputes.

## Credits

**The original skill** is [ghostayame/data-broker-opt-out-skill](https://github.com/ghostayame/data-broker-opt-out-skill). This repo is a fork that adapts its workflow for the UK. Thank you to its author.

**The broker list** is the work of [cvs0](https://github.com/cvs0) and the [contributors](https://github.com/cvs0/data-brokers-list/graphs/contributors) to [data-brokers-list](https://github.com/cvs0/data-brokers-list). Thank you to everyone who collects, checks and updates it. This skill depends on that work to find opt-out pages.

- **Licence:** the project's own text and organisation are under the [MIT License](https://github.com/cvs0/data-brokers-list/blob/main/LICENSE), Copyright (c) 2026 cvs0.
- **Its sources:** the list credits other datasets, which keep their own terms. See its [NOTICE](https://github.com/cvs0/data-brokers-list/blob/main/NOTICE).
- **How it's used here:** the skill reads the list live. This repo doesn't include a copy.
- **To add or fix a broker:** contribute to that project, so everyone who uses the list benefits.

**The UK list** (`uk-data-broker-opt-out/data/uk-brokers.csv`) was built from companies' own pages, UK regulator and preference-service pages. Two B2B rows (Lusha and RocketReach) were found through [cvs0's list](https://github.com/cvs0/data-brokers-list) (MIT) and checked against the companies' own pages. A few rows were found through [Delistd](https://github.com/drumandbytes/delistd)'s broker list (MIT licence); each was checked against the company's own page, and the row says so. Nothing was copied from any list with non-commercial or share-alike terms.

This is an independent project. It isn't affiliated with or endorsed by Anthropic, data-brokers-list or any company on the list.

## Licence

[MIT](LICENSE)
