# Prep — free meal planner website

Recipes, a weekly meal plan with a Sunday prep day, a grocery list that writes itself, macros per serving, and a shared recipe book for you and your friends.

Everything runs on free plans:

| Piece | Service | What it does |
|---|---|---|
| Website | **GitHub Pages** | Hosts the app at `https://YOUR-NAME.github.io/prep/` |
| Accounts, data, photos | **Supabase** (free plan) | Sign-in by email code, everyone's recipes/plans, photo storage |
| Smart import + macros | **Google Gemini API** (free tier) | Reads pasted recipes/screenshots/links, estimates macros |

Setup takes about 20–30 minutes. **Do it on a computer**: it's much easier than on a phone. You only do this once; after that, everyone just opens the website.

---

## Step 1 — Create a GitHub account and upload the files

1. Go to **github.com** → **Sign up** and create a free account. Your username becomes part of the web address (`USERNAME.github.io`).
2. Click **+** (top right) → **New repository**.
   - Repository name: `prep`
   - Choose **Public** (free GitHub Pages needs a public repository; your *data* is not in it, it lives in Supabase).
   - Click **Create repository**.
3. On the new repository page click **uploading an existing file**.
4. Unzip `prep-site.zip` on your computer. Open the unzipped folder, select **everything inside it** and drag it onto the GitHub page. Click **Commit changes**.
5. **The hidden `.github` folder:** on a Mac, folders starting with a dot are hidden and often don't get dragged. Check the repository: if you don't see a `.github` folder, click **Add file → Create new file**, type the name `.github/workflows/keepalive.yml`, paste in the contents of that file from the zip (open it with TextEdit/Notepad), and click **Commit changes**. (This file keeps the free database from going to sleep. See Step 8.)

## Step 2 — Create the Supabase project (database)

1. Go to **supabase.com** → **Start your project** → sign in with your GitHub account.
2. **New project**:
   - Name: `prep`
   - Database password: click **Generate a password** (you won't need it day to day, but save it somewhere).
   - Region: **East US** (closest to Indiana).
   - Click **Create new project** and wait a minute or two.
3. In the left menu open **SQL Editor** → **New query**. Open `supabase/schema.sql` from the zip, copy **all** of it, paste it in, and click **Run**. You should see "Success. No rows returned".

## Step 3 — Connect the website to the database

1. In Supabase, click **Connect** at the top of the project (or go to **Project Settings → API Keys**). Copy two things:
   - the **Project URL** (looks like `https://abcdefghij.supabase.co`)
   - the **anon / publishable** key (a long string). *Never* use the `service_role` / secret key here.
2. In GitHub, open your `prep` repository → click **config.js** → the **pencil ✏️** icon to edit.
3. Paste the values between the quotes:
   ```js
   supabaseUrl: 'https://abcdefghij.supabase.co',
   supabaseAnonKey: 'eyJhbGciOi…',
   ```
   Click **Commit changes**. (The anon key is designed to be public; the database rules from Step 2 are what keep each person's data private.)

## Step 4 — Turn on the website

1. In the GitHub repository go to **Settings → Pages**.
2. Under **Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, folder **/ (root)** → **Save**.
3. After a minute, the page shows your site address: `https://USERNAME.github.io/prep/`. Keep it handy.

## Step 5 — Set up sign-in emails

1. In Supabase go to **Authentication → URL Configuration**:
   - **Site URL**: your site address from Step 4 (e.g. `https://USERNAME.github.io/prep/`)
   - **Redirect URLs** → **Add URL**: the same address. Save.
2. Go to **Authentication → Emails** (Templates). For **both** the **Confirm signup** and **Magic Link** templates, add this line to the message body and save:
   ```html
   <p>Your Prep code: <b>{{ .Token }}</b></p>
   ```
   This puts a code in the email, so people can sign in from the home-screen icon (where tapping an email link would open Safari instead).

## Step 6 — Turn on the AI (smart import + macros)

1. Go to **aistudio.google.com** → sign in with a Google account → **Get API key** → **Create API key**. Copy it.
2. In Supabase open **Edge Functions** → **Deploy a new function** → **Via Editor**.
   - Name it exactly `ai`.
   - Delete the sample code, paste **all** of `supabase/functions/ai/index.ts` from the zip, and click **Deploy**.
3. Still in **Edge Functions**, open **Secrets** → add a secret:
   - Name: `GEMINI_API_KEY` Value: the key from step 1 → **Save**.

That's it. Without this step the app still works; the AI buttons just say the AI isn't set up.

*Note:* on Google's free tier, Google may use the requests to improve its products, so don't paste anything private into the importer. The free tier also has daily limits. If you hit one, the app tells you to try again later.

## Step 7 — Sign in, make yourself the admin, and bring your recipes over

1. Open your site, type your email, and enter the code from the email. Pick your display name.
2. **Make yourself the admin** (lets you remove anything from the shared book): in Supabase → **SQL Editor** → New query, run this with your email:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
3. **Move your recipes from the Claude version:** open Prep in Claude → ⚙️ Settings → **Copy backup**. Then on the website → ⚙️ Settings → **Paste a backup** → paste → **Import**. Recipes, photos, macros and your meal plan come across.
4. **Add it to your iPhone home screen:** open the site in Safari → Share → **Add to Home Screen**.

## Step 8 — Invite friends

Send them the site address. They type their email, enter the code, and they're in. No Claude or any other account needed.

- Each person's recipes, plans and grocery lists are **private**. Only recipes someone taps **Share to book** on appear in the shared book.
- Anyone with the address can create an account. Once your friends have joined you can lock it: Supabase → **Authentication → Sign In / Providers** → turn off **Allow new users to sign up**.

---

## Good to know

- **Sleeping database:** free Supabase projects pause after 7 days with no use. The `keepalive.yml` file pings it twice a week automatically (GitHub → **Actions** tab shows the runs; if GitHub asks you to enable workflows, click the green button). GitHub turns scheduled jobs off after 60 days with no changes to the repository and emails you first; click the link in that email to keep it going. If the database ever does pause, open Supabase and click **Restore project**; nothing is lost.
- **Sign-in emails:** Supabase's built-in email sender only allows a few emails per hour, which is fine for a group of friends because people stay signed in. If it becomes a problem, Supabase lets you plug in a free email service (Authentication → Emails → SMTP Settings).
- **Free limits:** 500 MB database and 1 GB of photos (photos are shrunk to ~150 KB, so roughly 6,000 photos).
- **Updating the app later:** replace `index.html` / `app.js` in the GitHub repository (Add file → Upload files). Don't overwrite your filled-in `config.js`.

## What's in this folder

```
index.html            the app (page + styles)
app.js                the app logic
config.js             your Supabase address + key (Step 3)
manifest.webmanifest  + icons: makes it installable on the home screen
supabase/schema.sql   database tables + privacy rules (Step 2)
supabase/functions/ai/index.ts   the AI helper (Step 6)
.github/workflows/keepalive.yml  keeps the free database awake
```
