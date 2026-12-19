# Student usage tracking: setup guide

This takes about 15 minutes. You need your Google account and your GitHub account.

There are two parts:

| Part | What it counts | Student names? |
|---|---|---|
| **A. GoatCounter** (anonymous counter) | Visits and visitors for every page, including students who never sign in | No |
| **B. Google Sheet** (class sign-in) | Each student who signs in: class, teacher, days active, assessment scores, weeks and library units | Yes |

Each part works on its own. Until you fill in the settings below, nothing is collected and the site looks the same as before.

---

## Part A: GoatCounter (5 minutes)

1. Go to <https://www.goatcounter.com/signup>. It is free for non-commercial sites.
2. Choose a code, for example `englishsteps`. Your stats page will be `https://englishsteps.goatcounter.com`.
3. In the repository, open **`es-tracker.js`**, find the settings block at the top and set:
   ```js
   goatcounter: 'englishsteps',
   ```
4. Do the same in **`teacher-dashboard.html`** (`const GOATCOUNTER = 'englishsteps';`) so the dashboard has a link to it.

---

## Part B: Google Sheet + teacher dashboard (10 minutes)

### 1. Create the Sheet and the script
1. Go to <https://sheets.new> and name the sheet, for example **English Steps · Students**.
2. Open **Extensions → Apps Script**.
3. Delete what is there, then paste in the whole of [`google-sheet/Code.gs`](Code.gs). Click **Save**.
4. In the function menu at the top, choose **`setup`** and click **Run**. Google will ask for permission: choose your account, then **Advanced → Go to (project) → Allow**. This creates the *Students* and *Activity* tabs.

### 2. Choose your teacher key (password for the dashboard)
1. In Apps Script, click **⚙ Project Settings** (left side).
2. Under **Script Properties**, click **Add script property**.
   - Property: `TEACHER_KEY`
   - Value: a password of your choice. Share it only with teachers who should see student data.
3. Click **Save script properties**.

### 3. Publish the script as a web app
1. Click **Deploy → New deployment**, and choose type **Web app** (gear icon).
2. Set **Execute as: Me** and **Who has access: Anyone**.
3. Click **Deploy** and copy the **Web app URL**. It ends with `/exec`.

> "Anyone" lets students' browsers *send* progress. Reading the data needs the teacher key.

### 4. Connect the website
Paste the URL in two places:
- **`es-tracker.js`** → `sheetUrl: 'https://script.google.com/macros/s/…/exec',`
- **`teacher-dashboard.html`** → `const SHEET_URL = 'https://script.google.com/macros/s/…/exec';`

Once that is published, students see a small **Join my class** box the first time they open the site. They can choose **Not now** and use the site as before; a **Join my class** button stays in the bottom-left corner.

### 5. Open the dashboard
Go to `https://ranaenglishhub.github.io/English-Steps-to-Success/teacher-dashboard.html` and enter your teacher key.

---

## Good to know
- **What students enter when they join:** their name, grade and stream (one of the five curriculum groups: Grade 9 General · Grade 9 Advanced / 10 General · Grade 10 Advanced / 11 General · Grade 11 Advanced / 12 General · Grade 12 Advanced), class/section, and teacher.
- **What is sent:** name, grade and stream, class, teacher, school, which page was opened (once a day), assessment objective scores, number of programme weeks and library units. **Students' writing is never sent.**
- **Before collecting names,** check that this fits your school's policy on student data. Students can use first name + initial.
- **If you change Code.gs later:** Deploy → Manage deployments → ✏ Edit → Version: *New version* → Deploy. The URL stays the same.
- **Terms:** the dashboard has a **Term** filter. Check the term dates in `TERMS` near the top of `teacher-dashboard.html` against the school calendar.
- **Term 2 units:** any unit page that saves under a key starting with `es_t2_` is counted automatically. To show a friendly name, add it to `UNIT_NAMES` in `teacher-dashboard.html`. Term 2 pages in the `term2/` folder load the tracker with `<script src="../es-tracker.js" defer></script>`.
- **Adding a new page:** put `<script src="es-tracker.js" defer></script>` before `</body>`.
- **Adding a new library level:** add one line to `LIBRARIES` in `es-tracker.js`, for example `['C1', 'english-steps-c1-progress-v1'],`.
- The dashboard page is not linked from the site and is hidden from search engines, but anyone can open the page itself. Student data stays protected by the teacher key.
