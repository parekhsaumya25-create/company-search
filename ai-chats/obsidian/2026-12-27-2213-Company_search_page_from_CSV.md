---
title: "Company search page from CSV"
date: 2026-12-27
createdAt: "2026-12-27 12:51:32"
updatedAt: "2026-12-27 22:11:57"
exportedAt: "2026-12-27 22:13:07"
messageCount: 54
projectName: ""
model: "claude-sonnet-5-6"
sourceId: "f88fdc46-7049-3a2c-be99-bea561cd316a"
tags:
  - "Claude"
  - "Obsidian"
url: "https://claude.ai/chat/f88fdc46-7049-3a2c-be99-bea561cd316a"
---

## You

`id:261227-1251` ^261227-125132

![Screenshot 2026-12-27 at 12.51.17 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-12.51.17PM.webp)

Attachment: [companies.csv](attachments/Company-search-page-from-CSV/companies.csv) `attachments/Company-search-page-from-CSV/companies.csv`

---

## Claude

`id:261227-1254` ^261227-125447

I'll build the search page from your list, so first I'm checking the data and what makes it tricky.

I built your company search page from the screenshot and the 600-row CSV: https://claude.ai/artifact/TwGLGsRkQBLonDPb8t2Lda

It covers the four requirements visible in the screenshot:

- **Search:** it works on name, former name or company number, and tolerates typos.
- **Telling companies apart:** each result shows state, incorporation date, paid-up capital, status and number, and warns when names are near-identical.
- **Filters:** you can filter by state and status.
- **No matches:** it says what to try next, offers close names, and flags when your filters are hiding results.

I tested the search logic, counting a pass if the right name or number appeared in the top 10:

| Test | Passed |
|---|---|
| Exact name, two letters swapped, or one letter dropped | 600/600 each |
| Former name, exact or with letters swapped | 90/90 each |
| Exact company number | 600/600 |

These are simple, machine-made typos, and I didn't test mistyped numbers or the page in a browser. Before sending it, try a few messy searches yourself, both filters and a nonsense query, on your laptop and phone. They say they're judging how you check the AI's work, so note what you find.

**The deadline is tonight, 27 December, at 11:59 pm India time.** Your screenshot cuts off below the four bullets, so send me the rest of the brief and the "Send your work" tab. They may ask for a particular format, a write-up or your prompts. The page is private until you share it, and I can also give you the HTML file to upload.

### Company search

> Source file: [Company search](https://claude.ai/artifact/TwGLGsRkQBLonDPb8t2Lda)

### Company search

> Source file: [Company search](https://claude.ai/artifact/TwGLGsRkQBLonDPb8t2Lda)

---

## You

`id:261227-1301` ^261227-130116

![Screenshot 2026-12-27 at 1.01.05 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-1.01.05PM.webp)

---

## Claude

`id:261227-1304` ^261227-130405

The brief also asks for handling very long or wrong input, so I'm fixing that and packaging the code as a repository you can push.

You have everything for the code in `company-search-repo.zip`. I also capped very long input, added a message for input like "!!!" or "Pvt Ltd", and updated the page at the same link. The search tests still pass.

**For the live link, use GitHub Pages rather than the claude.ai link**, since they require it to open without signing in.

1. Unzip, create a **public** GitHub repository, and run this inside the folder, with your repository's address:

```
git init && git add . && git commit -m "Company search"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. In the repository, go to Settings → Pages → Deploy from a branch → `main`, `/ (root)`. Open the resulting link in a private window and on your phone.

3. **Export this chat yourself** with a chat-export extension, after your last message here. Put the `.md` file in `ai-chats/`, check your messages appear in full, then push again. Include any other AI chats you used for this task. Also make the share link, and check what your screenshots reveal (the second shows your desktop and bookmarks).

4. **Record the video**, about 5 minutes:
   - The problem: people don't type registered names exactly.
   - Demo: a misspelling, a former name, a number, two same-named companies, both filters, no match.
   - How it works: names are cleaned up (dropping "Pvt Ltd"), then compared allowing a few letter mistakes.
   - How you checked it, including anything you found yourself.
   - Limits: all 600 records load in the browser, so millions of companies would need server-side search.

Be straight about who did what: I wrote the code and the automated tests. Read `src/template.html` before recording so you can explain it, and try changing something you don't like in the design. They'll see these chats, and your own checks and decisions are what show how you work.

Send me any part of the brief you haven't shown yet, especially the video instructions and the full list of what they judge.

Attachment: [company-search-repo.zip](attachments/Company-search-page-from-CSV/company-search-repo.zip) `attachments/Company-search-page-from-CSV/company-search-repo.zip`

---

## You

`id:261227-1512` ^261227-151207

give me steps again because i dont have a technical background

---

## Claude

`id:261227-1512` ^261227-151215

Here it is with no commands. You only need your browser, and **Chrome** is best. The deadline is **11:59 pm tonight**.

**Part 1: Put your code on GitHub**
1. Download `company-search-repo.zip` from this chat and double-click it in Downloads. You'll get a folder (if Safari already unzipped it, just open the folder).
2. Go to github.com and sign in, or create a free account.
3. Click **+** at the top right, then **New repository**. Name it `company-search`, choose **Public**, and click **Create repository**.
4. Click the link **uploading an existing file**.
5. Open your folder, press **Command + A**, and drag everything onto the GitHub page. Wait for the files to appear, then click **Commit changes**.

**Part 2: Get your live link**

6. In your repository, click **Settings**, then **Pages** on the left.
7. Under **Branch**, choose **main**, then click **Save**.
8. Wait a few minutes and refresh. Your link appears at the top. Open it in a private window and on your phone, and try some searches.

**Part 3: Record your video**

9. Read the video instructions on the task page first.
10. Press **Shift + Command + 5**, choose to record the screen, turn on your microphone under **Options**, and click **Record**.
11. Show your page and explain it in your own words, using the outline in my last message.
12. Upload the video to Google Drive and set sharing to **Anyone with the link**, unless their instructions say otherwise.

**Part 4: Add your AI chat (do this last, so it's complete)**

13. In Chrome, install a chat-export extension (search the Chrome Web Store for "Claude export Markdown").
14. Open this chat and save it as **Markdown (.md)**. Open the file and check your messages are all there.
15. Move it into the `ai-chats` folder on your Mac.
16. In your repository, click **Add file**, then **Upload files**, drag in the whole `ai-chats` folder, and click **Commit changes**.
17. Click **Share** in this chat and copy the link.

**Part 5: Send**

18. Click **Send my project** and give them your live link, repository link, chat link and video.

If anything looks different from these steps, send me a screenshot. Do that before Part 4, so the exported chat includes it.

---

## You

`id:261227-1518` ^261227-151845

after

![Screenshot 2026-12-27 at 3.19.01 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.19.01PM.webp)

---

## Claude

`id:261227-1518` ^261227-151849

Almost there, but **don't click Commit changes yet**. Three files have come out of their folders, so fix that first:

1. Click the **×** next to `companies.csv`, `template.html` and `search.test.js`.
2. In Finder, open your unzipped folder. Select the two folders **`src`** and **`test`** themselves (hold **Command** and click each), without opening them.
3. Drag both onto the GitHub upload box.
4. Check the list now shows these names:
   - `build.py`
   - `index.html`
   - `README.md`
   - `src/companies.csv`
   - `src/template.html`
   - `test/search.test.js`
5. Click the green **Commit changes** button.

If the names still don't show `src/` and `test/`, open github.com in **Chrome** (it's in your Dock) and do the upload there.

You don't need to upload `ai-chats` yet. That comes after you export this chat.

Next is your live link: **Settings → Pages → Branch: main → Save**. Send me a screenshot once you're there.

---

## You

`id:261227-1521` ^261227-152103

![Screenshot 2026-12-27 at 3.21.19 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.21.19PM.webp)

---

## Claude

`id:261227-1521` ^261227-152106

That's correct, all six files are in the right places. The `/` in front of `src` and `test` is fine.

1. **Scroll down** a little and click the green **Commit changes** button (it's hidden behind your Dock).
2. When the page reloads, click **Settings** in the row of tabs near the top of your repository. If you don't see it, it's under the **⋯** button.
3. Click **Pages** in the left menu.
4. Under **Branch**, change **None** to **main**, leave the folder as **/ (root)**, and click **Save**.
5. Wait 2 or 3 minutes, then refresh. A box saying your site is live will appear with the link.

Send me a screenshot when you see the link, or if you get stuck.

---

## You

`id:261227-1521` ^261227-152159

its blank

---

## Claude

`id:261227-1522` ^261227-152201

Could you send me a screenshot of what you're seeing, including the address bar? Until then, this depends on where it's blank.

**If it's the Settings → Pages screen with no link:** that's usually just the wait. Check that Branch shows **main** and **/ (root)** and that you clicked **Save**. Then wait 3 minutes and reload with **Command + R**.

**If you opened your live link and the page is white or empty:**
1. Wait 2 minutes and press **Command + R**.
2. Check the address looks like `https://yourname.github.io/company-search/`, not `github.com/...`.
3. Go back to your repository and check that `index.html` is in the main list, not inside another folder.

When it works, you'll see **Company search**, a search box, two filters and a list of companies.

---

## You

`id:261227-1522` ^261227-152222

![Screenshot 2026-12-27 at 3.22.32 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.22.32PM.webp)

---

## Claude

`id:261227-1522` ^261227-152224

This is GitHub's own page failing to load, not your search page. It happened on github.com, most likely while it was saving your files.

1. Press **Command + R** to reload, and wait 10 seconds.
2. If it's still white, open **Chrome** from your Dock, go to **github.com** and sign in.
3. Click your profile picture (top right), then **Repositories**, then **company-search**.

Now check what's in the list:

- **You see `src`, `test`, `build.py`, `index.html` and `README.md`:** the upload worked. Go to **Settings → Pages**, set Branch to **main**, and click **Save**.
- **The repository is empty:** click **uploading an existing file**, then drag in `build.py`, `index.html`, `README.md` and the `src` and `test` folders, and click **Commit changes**.

Send me a screenshot of the repository page once it loads.

---

## You

`id:261227-1525` ^261227-152529

![Screenshot 2026-12-27 at 3.25.48 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.25.48PM.webp)

---

## Claude

`id:261227-1525` ^261227-152532

Your repository is ready but **still empty**, so the upload didn't save. You're in Chrome now, which should work better.

1. In the blue box, click **uploading an existing file**.
2. In Finder, open your unzipped `company-search-repo` folder.
3. Hold **Command** and click these five so they're all highlighted:
   - `src` (folder)
   - `test` (folder)
   - `build.py`
   - `index.html`
   - `README.md`
4. Drag them together onto the GitHub page. If you can't see both windows, drag the files onto the Chrome icon in the Dock, wait for the window to open, then drop them on the upload box.
5. Wait until all six files are listed.
6. Scroll down, click the green **Commit changes** button, and **wait** until the page changes by itself. Don't close or go back.

You should then see your files listed. Next click **More** (top right of the tabs) or widen the window to find **Settings**, then **Pages → Branch: main → Save**.

Send me a screenshot after step 6.

---

## You

`id:261227-1527` ^261227-152703

![Screenshot 2026-12-27 at 3.27.19 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.27.19PM.webp)

---

## Claude

`id:261227-1527` ^261227-152706

**That worked, your code is on GitHub.** This is your repository link for the submission: `https://github.com/parekhsaumya25-create/company-search`

Now turn on the live page:

1. Click **Settings** (top row, far right).
2. In the left menu, click **Pages**.
3. Under **Branch**, click **None** and choose **main**.
4. Leave the box beside it as **/ (root)** and click **Save**.
5. Wait 2 to 3 minutes.

Then open this link, which should be your live page:

`https://parekhsaumya25-create.github.io/company-search/`

If it says **404**, wait a few more minutes and reload. Once you see the search box, try a misspelt name and also open the link on your phone, then send me a screenshot.

---

## You

`id:261227-1529` ^261227-152904

![Screenshot 2026-12-27 at 3.29.16 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.29.16PM.webp)

---

## Claude

`id:261227-1529` ^261227-152907

**That's done correctly.** GitHub is now building your live page, which takes a few minutes.

1. Wait 2 to 3 minutes.
2. Press **Command + T** to open a new tab.
3. Paste this and press Return:

`https://parekhsaumya25-create.github.io/company-search/`

4. If you see **404**, wait two more minutes and press **Command + R**.

Once the search box appears, try these:

- `blue peak infra`: you should see similar Bluepeak companies.
- `chandika textile pvt ltd`: you should see companies with the same name, told apart by their details.
- `zzqxv`: you should see "No companies match".
- Pick a state and a status, then click **Clear all**.

Then open the same link on your phone.

Send me a screenshot of the page from your laptop, and one from your phone. Note anything that looks off to you; you can mention it and the fix in your video.

---

## You

`id:261227-1531` ^261227-153142

![Screenshot 2026-12-27 at 3.32.01 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.32.01PM.webp)

---

## Claude

`id:261227-1531` ^261227-153146

**Your page is live and showing all 600 companies.** You now have two of the four items:

- **Live page:** `https://parekhsaumya25-create.github.io/company-search/`
- **Code:** `https://github.com/parekhsaumya25-create/company-search`

**Check these now**

1. Type `blue peak infra`, then `chandika textile pvt ltd`, then `zzqxv`.
2. Pick a state and a status, then click **Clear all**.
3. Open the live link on your phone and try one search.

**One thing to decide:** "Active" and "Strike Off" are both grey, so they're easy to confuse at a glance. Making Active green and Strike Off red would help people tell similar companies apart. Do you want that change? If so, it's a quick edit and one file to upload again.

**After that**

- **Video:** read their video instructions, then record with **Shift + Command + 5**. Send me a screenshot of those instructions and I'll help you with an outline to speak from.
- **AI chat:** export it last, after we've finished talking, and upload it in the `ai-chats` folder.

---

## You

`id:261227-1532` ^261227-153245

make the changes and make the frontend more elegant

---

## Claude

`id:261227-1537` ^261227-153717

I'll give statuses clear colours and tidy up the layout, then check how it looks on laptop and phone.

The new design is ready. Active is now green, Strike Off is red and any other status is amber. Each result is a card with state, date and capital in neat columns, and it works in light and dark mode. The search tests still pass, and I checked screenshots at laptop and phone widths.

Your live page won't change until you upload the two new files:

1. Download `index.html` and `template.html` from this chat. If your Mac renames one to something like `index (1).html`, rename it back.
2. Open `https://github.com/parekhsaumya25-create/company-search`
3. Click **Add file → Upload files**, drag in **only `index.html`**, and click **Commit changes**.
4. Go back to the main page and click the **`src`** folder.
5. Click **Add file → Upload files**, drag in **only `template.html`**, and click **Commit changes**.
6. Wait 2 to 3 minutes, open your live link and press **Command + Shift + R**.

Uploading a file with the same name replaces the old one, so there's nothing to delete.

In your video, you can say that you saw the statuses looked alike and asked for colours, and that you asked for a cleaner design. Both are your own checks and decisions.

Send me a screenshot once the new design is live, then we'll do the video.

Attachment: [index.html](attachments/Company-search-page-from-CSV/index.html) `attachments/Company-search-page-from-CSV/index.html`

Attachment: [template.html](attachments/Company-search-page-from-CSV/template.html) `attachments/Company-search-page-from-CSV/template.html`

---

## You

`id:261227-1546` ^261227-154616

![Screenshot 2026-12-27 at 3.46.35 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.46.35PM.webp)

---

## Claude

`id:261227-1546` ^261227-154619

**Nothing is broken.** You've opened `template.html`, which is meant to look like this. It's the blank design without the 600 companies, so it shows that error when opened by itself. `index.html` is the finished page with the companies in it, and it loaded without errors when I checked it.

Make sure each file goes to the right place on GitHub:

| File | Where to upload it |
|---|---|
| `index.html` | the main page of your repository |
| `template.html` | inside the `src` folder |

**Don't rename `template.html` to `index.html`.**

After uploading both, wait 2 to 3 minutes, then open your live link and press **Command + Shift + R**:

`https://parekhsaumya25-create.github.io/company-search/`

You should see "600 companies" and the result cards. Send me a screenshot of that page, especially if this error appears there.

---

## You

`id:261227-1546` ^261227-154631

can you add some images too

---

## Claude

`id:261227-1548` ^261227-154852

I'll add two simple drawings that match the colours: one in the header and one for when nothing matches.

I've added two drawings: buildings with a magnifying glass at the top of the page, and a magnifying glass with a cross when nothing matches. They're drawn in code, so there are no extra image files and no copyright worries.

**Use these newest `index.html` and `template.html` files** instead of the last pair:

1. Delete the older copies from Downloads, then download both again, so the names don't get a `(1)`.
2. Upload `index.html` to the **main page** of your repository and click **Commit changes**.
3. Open the **`src`** folder, upload `template.html` there and click **Commit changes**.
4. Wait 2 to 3 minutes, open your live link and press **Command + Shift + R**.

Open only the live link to check it, because `template.html` on its own will look empty.

The header drawing pushes the results down a bit, especially on a phone. If it feels too big after you've seen it, I can shrink it.

It's a good time to stop changing the design after this and record the video, so you have plenty of time before 11:59 pm.

Attachment: [index.html](attachments/Company-search-page-from-CSV/index-01a2b700-d39.html) `attachments/Company-search-page-from-CSV/index-01a2b700-d39.html`

Attachment: [template.html](attachments/Company-search-page-from-CSV/template-01a2b700-d39.html) `attachments/Company-search-page-from-CSV/template-01a2b700-d39.html`

---

## You

`id:261227-1555` ^261227-155532

okay done

---

## Claude

`id:261227-1555` ^261227-155537

Good. First, open your live link on your laptop and phone: you should see the building drawing, "600 companies" and coloured statuses.

**Next is the video.** Read their instructions under "What to send" first, and if they differ from this outline, follow theirs. Aim for about 5 minutes, in your own words:

| Time | Show | Say |
|---|---|---|
| 0:30 | The page | Who you are, and that people rarely type a company's exact registered name |
| 2:00 | `blue peak infra`, `chandika textile pvt ltd`, an old name, a company number | How it copes with mistakes, and how you tell similar companies apart |
| 1:00 | Both filters, then `zzqxv` | What happens when nothing matches |
| 1:00 | Your GitHub page | You used Claude to write the code and tests; you asked for clearer status colours, a cleaner design and drawings |
| 0:30 | The page | What you'd improve: a real company list is far too big to load in the browser |

For the old name example, type `Everline Foods`. It should find Quillon Agro India.

**To record**
1. Open your live page and close your other tabs and apps.
2. Press **Shift + Command + 5** and choose **Record Entire Screen**.
3. Under **Options**, select your microphone, then click **Record**.
4. When finished, click the **Stop** button in the top menu bar.
5. Upload the video to Google Drive and set it to **Anyone with the link**, unless they ask for something else.

Do a 20-second test first to check your voice records.

**When the video is done**, come back and tell me. Then export this chat into `ai-chats`, upload it to GitHub and send your project.

---

## You

`id:261227-1555` ^261227-155559

![Screenshot 2026-12-27 at 3.56.16 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-3.56.16PM.webp)

---

## Claude

`id:261227-1556` ^261227-155602

**Your page looks right.** The new design is live, with the drawing, the coloured statuses and all 600 companies.

The drawing is quite large, so only about one and a half results fit on your laptop screen. I'd recommend making it smaller. Reply **"shrink it"** if you want that, or leave it as it is.

Otherwise, go on to the video:

1. In Chrome, press **Command + minus** twice before recording, so more results fit on screen.
2. Press **Shift + Command + 5**, choose **Record Entire Screen**, pick your microphone under **Options**, and click **Record**.
3. Follow the outline in my last message: the problem, searches with mistakes, filters and no match, how you used AI, and what you'd improve.

Do a 20-second test first to check that your voice is recorded. Tell me when the video is uploaded, and we'll do the chat export and sending.

---

## You

`id:261227-1556` ^261227-155640

write me what all should i speak

---

## Claude

`id:261227-1556` ^261227-155647

Here is a script for about 5 minutes. **[Brackets]** are what to do, not say. Put it in your own words where you can, and add your name.

**1. Introduction**
"Hi, I'm [name]. This is my company search project. People rarely type a company's name exactly as it's registered, so I wanted a page that finds the right one anyway. It searches 600 made-up companies."

**2. Spelling and spacing**
**[Type `blue peak infra`]**
"I've put a space in Bluepeak and left out 'Private Limited'. It still finds them."

**[Type `chandika textile pvt ltd`]**
"Here I've written Textile instead of Textiles. Several companies have almost the same name, so each card shows the state, incorporation date, paid-up capital, status and company number. The page also warns you to check these."

**3. Old name and company number**
**[Type `Everline Foods`]**
"This is an old name. It finds Quillon Agro India and shows the former name."

**[Type `U63241UP2023PTC100000`]**
"I can also search by company number."

**4. Filters and no match**
**[Click Clear all, pick a state and a status]**
"I can narrow the list by state and status. Active is green and Strike Off is red."

**[Click Clear all, type `zzqxv`]**
"When nothing matches, it says so and suggests what to try next."

**5. How it works**
"It ignores words like Private and Limited, and allows for a few wrong, missing or swapped letters. Everything runs in the browser."

**6. How I used AI**
**[Show your GitHub page]**
"I don't have a technical background. I used Claude, which wrote the code and the tests, and I followed its steps to put it on GitHub. After seeing the first version live, I asked for a more elegant design, clearer status colours and some images. The automated tests use simple typos on names, old names and numbers, so they don't cover every mistake a real person might make."

**7. What I'd improve**
"With millions of real companies, the search would need to run on a server instead of in the browser. I'd also test it with real users to see which mistakes they make."

One correction to what I said earlier: I suggested the status colours and you agreed, so don't say you spotted that yourself. The script is worded to match.

Try each search once before recording. If you notice something yourself, such as the large drawing, mention it in part 7.

---

## You

`id:261227-1612` ^261227-161221

can you add more images or designs and make it look a little more lively ,i dont want the dark theme

---

## Claude

`id:261227-1614` ^261227-161453

I'll switch it to a permanently light theme with more colour, then check it on laptop and phone.

The page is now always light, with a purple-to-coral banner, a soft coloured background, a coloured initial for each company, small icons and purple buttons. The building drawing is smaller, sits inside the banner and is hidden on phones to save space. The search tests still pass.

To put it live:

1. Delete the old `index.html` and `template.html` from Downloads, then download these new ones.
2. Upload `index.html` to the **main page** of your repository and click **Commit changes**.
3. Upload `template.html` inside the **`src`** folder and click **Commit changes**.
4. Wait 2 to 3 minutes, open your live link and press **Command + Shift + R**.

Your script still works. In part 6, change the last request to: "I asked for a more elegant design, clearer status colours, some images, and then a livelier light theme."

**Please make this the last design change**, so you can record with plenty of time before 11:59 pm.

Attachment: [index.html](attachments/Company-search-page-from-CSV/index-01a2b718-7c2.html) `attachments/Company-search-page-from-CSV/index-01a2b718-7c2.html`

Attachment: [template.html](attachments/Company-search-page-from-CSV/template-01a2b718-7c2.html) `attachments/Company-search-page-from-CSV/template-01a2b718-7c2.html`

---

## You

`id:261227-1614` ^261227-161454

also what other features can we add

---

## Claude

`id:261227-1614` ^261227-161457

These would be the most useful, best first:

| Feature | What it does | Why it helps |
|---|---|---|
| **Copy number button** | Copies a company number with one click | Saves retyping 21 characters |
| **Sort** | Order by incorporation date, capital or name | Makes similar companies easier to compare |
| **Shareable search** | The link remembers your search and filters | You can send someone exactly what you found |
| **Example searches** | Clickable examples under the search box | Shows visitors that typos and old names work |
| **Company details view** | Click a card to see it on its own | Keeps the list shorter |
| **Compare** | Put two companies side by side | Useful for near-identical names |

My advice is to **add at most one, or none**. The page already covers the four things in the task, and every change means uploading, checking and possibly re-recording.

If you want one, I'd pick **example searches**. It's small and makes the typo handling obvious as soon as someone opens the page.

Otherwise, upload the latest design, check it on your phone, and record. You can mention one or two of these under "what I'd improve" in your video.

---

## You

`id:261227-1616` ^261227-161637

add compare and sort thats it also i dont like this color,change the font type and color should not be so pinkish make it a blue type shade

---

## Claude

`id:261227-1621` ^261227-162127

I'll add sorting and a two-company compare, and switch to a blue theme with a new font.

I've added **Sort** and **Compare**, changed the colours to blue and switched the font to Plus Jakarta Sans.

- **Sort:** best match, name A to Z, newest, oldest or highest capital.
- **Compare:** click **Compare** on two cards, then **Compare** in the blue bar at the bottom. Rows that differ are highlighted in yellow.

I tried both at laptop and phone widths with no errors, and the search tests still pass. My screenshots couldn't load the new font, so check that on your live page.

**To put it live**
1. Delete the old `index.html` and `template.html` from Downloads, then download these new ones.
2. Upload `index.html` to the **main page** of your repository and click **Commit changes**.
3. Upload `template.html` inside the **`src`** folder and click **Commit changes**.
4. Wait 2 to 3 minutes, open your live link and press **Command + Shift + R**.

**Add this to your script, after part 4**
> "I can sort the results, for example by newest or highest capital. I can also pick two companies and compare them, and the differences are highlighted."

In part 6, say: "I asked for a more elegant design, clearer status colours, some images, a light theme, a blue colour scheme with a new font, and sorting and compare."

You asked for just these two, so this is a good point to stop changing things and record.

Attachment: [index.html](attachments/Company-search-page-from-CSV/index-01a2b71c-63c.html) `attachments/Company-search-page-from-CSV/index-01a2b71c-63c.html`

Attachment: [template.html](attachments/Company-search-page-from-CSV/template-01a2b71c-63c.html) `attachments/Company-search-page-from-CSV/template-01a2b71c-63c.html`

---

## You

`id:261227-1827` ^261227-182717

done

---

## Claude

`id:261227-1827` ^261227-182722

Great. Here is what's left before **11:59 pm tonight**.

**1. Quick check (live link)**
- The page is blue and shows 600 companies.
- **Sort → Newest first** changes the order.
- **Compare** on two cards, then **Compare** in the bottom bar, opens the table.
- It works on your phone too.

**2. Record the video**
Use the script with the two sort and compare additions. Press **Shift + Command + 5**, turn on your microphone under **Options**, and record. Upload it to Google Drive and set it to **Anyone with the link**.

**3. Add your AI chat (after we finish talking)**
- In Chrome, open this chat and save it as **Markdown (.md)** with a chat-export extension.
- Open the file and check that your own messages are all there.
- In Finder, put the file in the `ai-chats` folder.
- On your repository's main page, click **Add file → Upload files**, drag in the **whole `ai-chats` folder**, and click **Commit changes**.
- Click **Share** in this chat and copy the link. Include any other AI chats you used for this project.

**4. Send**
Click **Send my project** and give them:
- **Live page:** `https://parekhsaumya25-create.github.io/company-search/`
- **Code:** `https://github.com/parekhsaumya25-create/company-search`
- **Chat link**
- **Video link**

Open all four links in a **private window** before sending. The task says that without the AI chats and video, the project isn't reviewed.

Good luck, Saumya!

---

## You

`id:261227-1828` ^261227-182843

tell me stepwise for the AI chat

---

## Claude

`id:261227-1828` ^261227-182847

Do this **after your last message here**, so the whole chat is saved.

**Save the chat**
1. Open **Chrome**, go to **claude.ai** and sign in with the same account.
2. Open this chat from the list on the left.
3. In a new tab, go to the **Chrome Web Store** and search for **Claude export Markdown**.
4. Choose one with good reviews, check what access it asks for, and click **Add to Chrome**.
5. Go back to this chat and press **Command + R**.
6. Click the **puzzle-piece icon** at the top right, open the extension and choose **Markdown (.md)**. The file goes to Downloads.

**Check it**

7. Open the file (right-click → **Open With → TextEdit**). Check your first upload and messages such as "make the frontend more elegant" and "add compare and sort" are there. Don't edit anything.

**Upload it**

8. In Finder, drag the file into the `ai-chats` folder inside `company-search-repo`.
9. Open `https://github.com/parekhsaumya25-create/company-search`
10. Click **Add file → Upload files**.
11. Drag the **whole `ai-chats` folder** onto the page and click **Commit changes**.
12. Check that `ai-chats` now appears in your file list, with your chat inside.

**Get the share link**

13. Back in this chat, click **Share** (top right), create the link and copy it.
14. Open it in a private window to check it works.

Your screenshots show your desktop and bookmarks, and they may be visible through the share link. The task asks for the chat unedited, so don't remove messages; just be aware of it. Your repository is public, so also check the exported file for anything private.

If you used any other AI chat for this task, save and upload that one the same way.

---

## You

`id:261227-1831` ^261227-183154

![Screenshot 2026-12-27 at 6.32.05 PM](images/Company-search-page-from-CSV/Screenshot-2026-12-27-at-6.32.05PM.webp)

---

## Claude

`id:261227-1831` ^261227-183159

Choose the first one, **Claude to Obsidian & Markdown Export**. It has the best rating of the three shown (4.6) and a publisher badge. I haven't used or checked it myself, and an export extension can read your chats.

1. Click it, then **Add to Chrome → Add extension**. You don't need Obsidian. If it asks you to pay or connect another account, stop and send me a screenshot.
2. Go to your **Company search** chat tab (the one with the orange Claude icon) and press **Command + R**.
3. Click the **puzzle-piece icon** at the top right and select the extension.
4. Export **only this chat** as **Markdown**, not all your chats.
5. Open the downloaded file and check your own messages are there, from the first to the latest.

Then drag the file into the `ai-chats` folder and upload that folder to GitHub.

Once you've uploaded it, you can remove the extension: right-click its icon and choose **Remove from Chrome**.

---

## You

`id:261227-2116` ^261227-211601

i have to show my face as well how do i share screen and show face

---

## Claude

`id:261227-2116` ^261227-211607

You can do this with the apps already on your Mac.

**Show your face**
1. Press **Command + Space**, type **QuickTime Player** and press Return.
2. In the top menu, click **File → New Movie Recording**. Your camera opens, showing your face. Allow camera access if asked. **Don't press its red record button.**
3. Click **View → Float on Top**, so your face stays visible over other windows.
4. Drag the camera window to make it small, and move it to the **bottom right corner**.

**Record the screen**

5. Open your live page in Chrome. Close your email and other private tabs.
6. Press **Shift + Command + 5** and choose **Record Entire Screen**.
7. Under **Options**, select your microphone.
8. Click **Record**, then click on your Chrome window and start speaking.

**Finish**

9. Click the **Stop** button in the top menu bar. The video is usually saved to your Desktop.
10. Close QuickTime.

**Record a 20-second test first.** Check that your face and voice come through, and that the camera window stays on top and doesn't cover the page. If Chrome is in full screen, exit it with **Control + Command + F**, or the camera window may be hidden.

---

## You

`id:261227-2141` ^261227-214157

give me the speech

---

## Claude

`id:261227-2142` ^261227-214203

Here is your script, about 5 minutes. **[Brackets]** are what to do, not say.

**Introduction**
"Hi, I'm Saumya, and this is my company search project. People rarely type a company's name exactly as it's registered, so this page is built to find the right one anyway. It searches 600 made-up companies."

**Spelling mistakes**
**[Type `blue peak infra`]**
"I've added a space in Bluepeak and left out 'Private Limited', and it still finds them."

**[Type `chandika textile pvt ltd`]**
"Here I've written Textile instead of Textiles. Some companies have almost the same name, so each card shows the state, incorporation date, paid-up capital, status and company number, to tell them apart."

**Compare**
**[Click Compare on two cards, then Compare in the bottom bar]**
"I can put two companies side by side. The rows that are different are highlighted."

**Old name and company number**
**[Close the table, click Clear all, type `Everline Foods`]**
"This is an old name. It finds Quillon Agro India and shows the former name."

**[Type `U63241UP2023PTC100000`]**
"I can also search by company number."

**Filters and sort**
**[Click Clear all, pick a state and a status, then Sort: Newest first]**
"I can filter by state and status, and sort by name, date or capital."

**No match**
**[Click Clear all, type `zzqxv`]**
"When nothing matches, the page says so and suggests what to try next."

**How it works**
"It ignores words like Private and Limited, and allows for a few wrong, missing or swapped letters. Everything runs in the browser."

**How I used AI**
**[Show your GitHub page]**
"I don't have a technical background. Claude wrote the code and the tests, and I followed its steps to put it on GitHub. I asked for changes to the design: a light blue theme, a new font, clearer status colours and some images. I also asked for sort and compare. The automated tests cover simple typos, not every mistake a real person might make, and they don't test sort or compare."

**What I'd improve**
"For millions of real companies, the search would need to run on a server. I'd also test it with real users to see which mistakes they make. Thank you."

Practise the searches once before recording, and use your own words where it feels more natural.

---

## You

`id:261227-2211` ^261227-221104

send me the link of the live page

---

## Claude

`id:261227-2211` ^261227-221105

Here is your live page:

https://parekhsaumya25-create.github.io/company-search/

Open it once in a private window before you send it, to check it loads without signing in.

---

## You

`id:261227-2211` ^261227-221154

how do do the ai chats part

---

## Claude

`id:261227-2211` ^261227-221157

Do this after the video, so it's your last step.

**Save the chat**
1. In Chrome, open the **Claude to Obsidian & Markdown Export** page in the Web Store and click **Add to Chrome → Add extension**.
2. Go to your **Company search** chat tab and press **Command + R**.
3. Click the **puzzle-piece icon** (top right) and choose the extension.
4. Export **only this chat** as **Markdown**.

**Check it**

5. Open the file from Downloads with **TextEdit**. Check your own messages are there, from the first to the latest. Don't edit anything.

**Upload it**

6. Drag the file into the `ai-chats` folder inside `company-search-repo`.
7. Open https://github.com/parekhsaumya25-create/company-search
8. Click **Add file → Upload files**.
9. Drag the **whole `ai-chats` folder** onto the page and click **Commit changes**.
10. Check that `ai-chats` appears in the list, with your file inside.

**Get the share link**

11. In this chat, click **Share**, create the link and copy it.

If you used another AI chat for this project, do the same for it. If the extension asks for payment or doesn't work, send me a screenshot.