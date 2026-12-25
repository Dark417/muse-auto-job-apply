[中文](README.md) | **English**

# Muse Auto Job Apply

## Index (start here)

1. [What this is](#1-what-this-is) — what this project does, **read this first**
2. [Setup](#2-setup-follow-along) — follow the numbered steps, **key section**
3. [Job sourcing](#3-job-sourcing--the-most-important-step) — the step that decides everything, **key section**
4. [Recent strategy updates](#4-recent-strategy-updates-december-2026) — field-tested lessons, read when you have time
5. [Problems?](#5-problems)
6. [Optional extras](#6-optional-extras)

| Total applications | OAs | Interviews |
|---:|---:|---:|
| 4,992 | 18 | 14 |

![Daily applications](docs/daily-applications.svg)

*Stats as of December 24, 2026. Chart: applications per day, October 22 – December 24, 2026.*

---

## 1. What this is

Let **Muse** (the AI assistant at https://muse.ai) apply to jobs for you, 24 hours a day, following your rules.

**Any profession can use it**, not just programmers: you tell Muse which titles to look for, which levels, and which keywords to filter out.

**What we're doing, in the simplest terms:**

1. **Set Muse up once**: fill in the instruction file, upload your resume. After that, Muse finds roles and applies on its own, following your rules.

2. **Work inside your own Chrome**: the Muse for Chrome extension lets Muse search in background tabs of your signed-in Chrome; the Muse Auto Allow plugin auto-clicks upload/approval Allow buttons. Keep the computer on; you never have to babysit it.

3. **Sourcing and applying run separately**: three lanes only find and save roles; another 3–5 lanes only take roles from the queue and apply. Neither blocks the other (see section 3).

---

---

## 2. Setup (follow along)

**Prepare:**

- **Resume** PDF.

- **Cover letter** PDF (optional).

- A **job-search-only Gmail**. Best to create a new one, so job mail never mixes with personal mail.

**Step 1: get the instruction file**

1. Open the instruction file: **[muse-prompt.md](muse-prompt.md)**.

2. Download it: click the **download button** (down arrow ⬇) at the top right of the file.

**Step 2: fill in the two boxes (the most important step)**

3. Open the downloaded file:

   - **Windows:** right-click → **Open with** → **Notepad**.

   - **Mac:** right-click → **Open with** → **TextEdit**.

4. Under **✏️ STEP 1: FILL IN YOUR INFORMATION HERE** at the top there are two boxes. Replace every **`____`** with your own information. Only these two boxes need editing; leave the rest of the file alone:

   - **Box A: about you.** Name, email, phone, education, years of experience, visa situation, and so on.

   - **Box B: what to apply to.** All the keywords live here:

     - `[TARGET_TITLES]`: titles you want, several of them, comma-separated. Companies name the same role differently, for example:

       ```

       [TARGET_TITLES]  = Data Analyst, Business Analyst, BI Analyst

       ```

     - `[BACKUP_TITLES]`: backup titles, used after the main ones run dry, for example `Reporting Analyst, Operations Analyst`.

     - `[TARGET_LEVELS]`: levels, for example `junior, mid-level` or `mid-level, senior`.

     - `[SKIP_KEYWORDS]`: filter words. Any title containing these is skipped. For example:

       ```

       [SKIP_KEYWORDS]  = senior, staff, principal, manager, intern, internship

       ```

       - A few years of experience? Filter out `principal, staff, director, intern, internship, new grad, graduate, lead`.

       - Student or new grad? Filter out `senior, staff, principal, lead, manager`.

     - `[MAX_YEARS_REQUIRED]`: skip roles asking for more years than this. You can set it a bit above your real years (3 years of experience, write 5).

     - `[MUST_HAVE_KEYWORDS]`: words good roles usually mention, for example `Python, SQL`; write `none` if there are none.

     - `[TARGET_LOCATIONS]`: where you want to work, for example `anywhere in the US`, `remote only`, `Bay Area, Seattle`.

     - `[YOUR_COMP_FLOOR]`: minimum salary, for example `$130k`; write `any` if unsure. Set it too high and there will be nothing to apply to.

     - `[YOUR_DO_NOT_APPLY_LIST]`: companies to never apply to; write `none` if there are none.

     Below Box B there are **ready-made examples**: software engineer, new grad, data analyst, marketing, mechanical engineering, internships. Pick the closest one, copy it, and adjust.

**Step 3: hand the file to Muse**

5. **Save** the file.

6. Open **https://muse.ai**, log in, and start a **new chat**.

7. Upload **3 files**: the filled-in `muse-prompt.md`, your resume PDF, and your cover letter PDF.

8. Copy this message and **paste it into the chat** for Muse:

   > Read muse-prompt.md. These are your rules for applying to jobs for me. My resume and cover letter are attached. Set up the scheduled job-application tasks
described in Part 1, then walk me through the setup checklist in Part 6.9.

9. Muse will ask you to **connect your job-search Gmail** and **save logins for job sites**. Follow its prompts.

> 🔒 Never type a password into chat. When a password is needed, Muse shows a secure entry box.

**Step 4: install the Chrome extension, keep the computer on**

- Install the Chrome extension from this repo (`muse-auto-allow-chrome/`).

- Keep the computer powered on. The extension auto-clicks **Allow once** / **Allow** on resume uploads, so you don't have to sit there clicking.


**How the Chrome extension works with Needs approval:**

- Keep the extension on while Muse applies in the background.
- If **Needs approval** appears on the web page, click **Review**.
- A panel then opens on the right side.
- Click the second small icon in that panel — the **shield**.
- Just stay on that shield tab. Nothing else to click.
- New approvals show up there, the extension allows them automatically, and applying never stalls waiting for you.

![Needs approval right-side panel, staying on the shield tab](docs/needs-approval-panel.jpg)

**Step 5: let it run**

- Muse keeps finding roles and applying on a short cycle. You don't need to watch it.

- Only a few things need you: clicking verification links, making judgment calls Muse is unsure about, answering its questions. Otherwise, leave it alone.

- Stop any time: pause its scheduled tasks in Muse.

---

---

## 3. Job sourcing — the most important step

Whether auto-apply works at all is decided by **sourcing** — how you find the roles.

**Filter, target, and find the target roles** is the most important part of the whole system.

Submitting is just filling in forms, and Muse fills forms fast.

What decides the outcome is which roles you point it at: on-target, fresh, never applied to before, at companies that will actually consider someone like you.

There are three common ways to source roles:

### Way 1: search on LinkedIn

- Search LinkedIn by title, location, and posting date.
- LinkedIn is only for **discovering** roles. Once you find one, apply on the company's own site — no "Easy Apply".
- Pros: broad coverage, new roles show up fast.
- Cons: the same role gets reposted everywhere, so dedupe matters.

#### Update: search LinkedIn in your own Chrome (Mac desktop, recommended)

You no longer need Muse to "raw-search" LinkedIn from a background cloud browser.

On your Mac, open the Chrome you already use, install the **Muse for Chrome** extension (https://muse.ai/chrome-extension), open it, and turn on **Use this browser**. Muse then reads the pages you are already signed in to, working in **background tabs** of your own Chrome:

- It never takes your mouse, keyboard, or window focus. You keep working.
- At most **3 tabs**, reused over and over: when one slice finishes, the same tab moves to the next slice instead of opening new tabs.
- Set the keywords once: group target titles into Boolean "buckets" joined with OR (for example, an AI bucket and a backend/full-stack/platform/data bucket), plus location, posting date (sweep the past month first, then only the last 22–24 hours daily), seniority, and full-time filters.
- Muse reads the results page by page, opens each posting, and **saves the external apply link to its own log** for roles that pass the filter. That means saved to the log — never clicking LinkedIn's Save button, never Easy Apply.
- Progress is recorded per bucket × location, so every run resumes where the last one stopped and never re-searches finished pages.
- On any security check, CAPTCHA, rate limit, or sign-in loss, that lane stops immediately and waits for you. No forcing through.

Why this is safer: it uses your real signed-in session, your real browser, and a human-like paging pace, instead of script-style raw searching from the background. The risk of a temporary restriction or an account ban drops a lot. No automation is risk-free, so keep the pace slow, the filters strict, and stop on the first warning sign.

### Architecture update: sourcing and applying fully decoupled

The system now runs in two layers that never block each other:

**Layer 1: three sourcing lanes that only find and save.**

1. **Lane A · LinkedIn**: the 3 background tabs above, sweeping in parallel by keyword bucket × location, saving external apply links.
2. **Lane B · Top-company lists**: industry Top 100/300/500 lists, swept company by company on official careers pages.
3. **Lane C · Everything else**: Greenhouse and similar ATS boards, plus any role without a clear source.

Everything the three lanes find goes into one **candidate queue** and passes a gate before anyone applies: dedupe (never the same req ID twice), blacklists (companies that explicitly refuse sponsorship or have shown a CAPTCHA are out), per-company caps, and freshness (within 30 days).

**Layer 2: another 3–5 applying lanes that only apply.**

- Applying lanes never search. They take pre-screened roles from the queue and submit on the company's own site.
- One window works one company, and every role is claimed in the log before its window opens, so two lanes can never submit the same role.
- All applying lanes share one pace cap: one at a time, human-like pauses, a hard hourly ceiling, never bursts.

Why decouple: sourcing speed no longer gates applying, and a stuck application (a sign-in wall, a CAPTCHA) never stops new roles from being found. If one lane breaks, only that lane stops; the rest keep running.

### Way 2: look directly at Greenhouse (and similar ATS boards)

- Many companies run their careers pages on Greenhouse, Lever, Ashby, Workday, and similar systems.
- Read those boards directly, or use Greenhouse's own in-site search to sweep many companies at once.
- Pros: the most accurate information — posting date, refresh date, salary range, and location all come from the official page.
- Mind the pace: Greenhouse is a good channel. Apply slowly, one at a time, and don't burn it with bursts that trigger rate limits.

### Way 3: research first — build a Top-company list per industry

- Research before applying: list the best companies in your target industry. Top 100, Top 300, Top 500 — any size works.
- One list per industry, for example tech, fintech, quant, healthcare.
- Put the list in a file, save it to GitHub, and tell Muse: "Work through this list, one company at a time."
- Or flip it around: ask Muse to search for the top few hundred companies in an industry and generate the list itself. You review it once, then start applying.
- With a list, applying gets an order: top-ranked companies first, then sweep downward. Every so often (say, twice a week) rescan the whole list and apply only to roles that are new since the last scan.

This repo ships with two ready-made lists. Use them as-is or adapt them:

- [Top 100 Tech Companies](company-lists/Top%20100%20Tech%20Companies.md)
- [Top 100 Quant And Fintech Firms](company-lists/Top%20100%20Quant%20And%20Fintech%20Firms.md)

Mix the three ways: the list gives coverage, Greenhouse gives accuracy, LinkedIn fills the gaps.

---

---

## 4. Recent strategy updates (December 2026)

Full detail lives in [muse-prompt.md](muse-prompt.md). These are the lessons from the last few months of running this for real:

- **Freshness counts from the refresh date.** Many postings get periodically refreshed back to the top of the board. Judge how "new" a role is by the board's refresh/updated date, not only the first-published date. Our current limit is 30 days, counted from the refresh date.

- **Source first, then apply.** Find the candidate roles, filter them, and queue them up first. Then apply one by one, slowly. Don't apply the second you find something, and never fire everything at once — bursts trigger site defenses.

- **Pace like a human.** One application at a time, pause a few seconds before Submit, rest a few minutes every 8–10 submissions. Slower keeps the channel alive longer.

- **Dedupe at the requisition level.** Never apply to the same role twice (company + title + req ID). Check the records before applying, and recognize the same role even when the company name is spelled differently, the link changed, or it arrived via a redirect board.

- **Cap every company.** Limit how many applications go to one company per day, and how many can be active at once, so you don't flood a company and get auto-rejected by its system.

- **Read the sponsorship wording literally.** Skip a role only when the job description explicitly says no sponsorship or citizens/green-card holders only. Tags and guesses don't count. "We don't sponsor new work visas" and "we don't do visa transfers" are different statements — if you need a transfer, only an explicit no-transfer statement excludes you. Once a company states it plainly, blacklist the whole company and stop applying there entirely.

- **Log every CAPTCHA sighting.** When a site shows a CAPTCHA, put that company on a captcha list and stop auto-applying there. Don't try to force through.

- **Sign-ins run the full workflow.** One email and one password for every site: try single sign-on first, check for an existing account, create one if needed, and reset to your standard password when it doesn't match. If a sign-in is not resolved within two minutes, close the tab, skip the role, and save it to a separate sign-in queue for manual batch handling — never let one login stall a whole lane, and never pop up cards all day.

- **Reports are one small table.** Every two hours: for each of the three lanes (A LinkedIn / B Top companies / C Other), how many roles were saved and applied today, yesterday, and in total, plus the backlog. Nothing else. All work runs in the background, with no pop-ups.

- **Count on the confirmation page.** Seeing the "application received" page after Submit is what counts as applied, and that's when it's recorded. No waiting for a confirmation email, and reports never need to sweep the inbox.

- **Never invent, never guess.** Form answers come only from the profile you provided. If a required question has no truthful answer in your profile, stop and ask, or skip the role.

---

---

## 5. Problems?

| What you see | What to do |
|---|---|
| Muse says it can't find the verification code | Make sure Muse is connected to your **job-search** Gmail. If the site sends SMS codes, see "Forward SMS codes to Gmail" below. |
| No new applications all day | Fresh roles are probably exhausted. Ask Muse to widen the freshness window, or rescan back a month or two — source first, then apply one by one, slowly. You can also expand the list: have Muse research a Top 300. |

**Stop everything:** pause its scheduled tasks in Muse.

---

---

## 6. Optional extras

Not needed at the start. Add them later if you want.

<details>

<summary><b>Auto-open "verify your email" links (Claude)</b></summary>

Some job sites send an email with a link, like "click to verify your account". Muse can't open those links; the Claude desktop app can open them hourly.

1. Open [claude-job-email-verifier.md](claude-job-email-verifier.md), replace `<YOUR_JOB_APP_GMAIL>` with your job-search Gmail and `<YOUR_AGENT_NAME>` with `Muse`.

2. In the **Claude** desktop app: Settings → **Connectors** → **Gmail** → connect your job-search Gmail.

3. In Claude chat, type: _"create a scheduled task that runs every hour with this prompt"_, then paste in section 2 of that file.

4. Turn on **Automatically approve** and **Require this computer** for that task.

5. Run it once manually, and click **Allow** when it wants to open a job site.

Verified emails get an `ats-verified` label in Gmail.

</details>

<details>

<summary><b>Forward SMS codes to Gmail (iPhone)</b></summary>

Some sites send verification codes by SMS. Muse can only read email, so have your iPhone forward those texts as email.

1. iPhone → **Shortcuts** app → **Automation** → **+** → **Message**.

2. **Message contains**: `code` → choose **Run Immediately** → **Next**.

3. Add the **Send Email** action:

   - Recipient: your job-search Gmail.

   - Subject: `SMS code`.

   - Body: tap → choose **Shortcut Input → Content**.

   - Tap the small arrow on the action and turn **off** "Show Compose Sheet".

4. Repeat for other keywords (for example `verification`).

5. Test it: have a site text you a code and check that the email arrives.

</details>
