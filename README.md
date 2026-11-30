# Pure n Beyond website

The Pure n Beyond website with its own admin panel.

- Website: the home page `/`
- Admin panel: `/admin`
- Enquiry inbox: `/admin/enquiries`

---

## Put it live on Vercel (about 15 minutes)

You need a GitHub account and a Vercel account.

### 1. Put the code on GitHub
1. Unzip `pure-n-beyond-site.zip` on your computer.
2. Go to github.com, click **New** to create a repository. Name it `pure-n-beyond-site`, choose **Private**, click **Create repository**.
3. On the next page click **uploading an existing file**.
4. Open the unzipped `pure-n-beyond-site` folder, select everything inside it (not the folder itself) and drag it into the browser. Wait for the upload to finish, then click **Commit changes**.

### 2. Create the project on Vercel
1. Go to vercel.com and sign in with GitHub.
2. Click **Add New… → Project**, find `pure-n-beyond-site`, click **Import**.
3. Open **Environment Variables** and add:
   - `ADMIN_PASSWORD` = a strong password for the admin panel
   - `ADMIN_SECRET` = any long random text (30+ characters)
4. Click **Deploy** and wait for it to finish.

### 3. Connect storage (needed to save edits and receive enquiries)
1. In the project, open the **Storage** tab.
2. Click **Create Database → Blob**, name it `pure-n-beyond-site`, click **Create**, then **Connect** it to this project (all environments).
3. Go to **Deployments**, click the three dots on the latest one, click **Redeploy**.

### 4. Check it
- Open `https://<your-project>.vercel.app` to see the site.
- Open `https://<your-project>.vercel.app/admin` and sign in with your `ADMIN_PASSWORD`.

### 5. Connect the domain
In Vercel, open **Settings → Domains**, add the domain (for example the brand's `.ae` domain and its `www` version). Vercel shows the DNS records to add at the domain registrar. Once they are added the site opens on that domain.

---

## Using the admin panel

**Edit the site:** `/admin` → **Edit site**. The editor is on the left, a live preview on the right (switch Desktop / Mobile at the top). Nothing goes live until you click **Publish**.

**Sections tab:** show or hide (●), move up or down (↑ ↓), duplicate (⧉), delete (✕) any section. Click a section to edit its layout, text, images, products and list items. **Section style and menu** sets background, spacing, alignment and the top-menu label. **+ Add section** adds a hero, key facts, categories, product range, two lists, text block, product code table, enquiry form or call to action.

**Brand and theme tab:** brand name, logo, logo size, Amazon store link, colours, font, heading weight, corner radius, button shape, content width, WhatsApp number, email and delivery line.

**Menu, footer, SEO tab:** menu on or off, sticky menu, menu button text, Amazon link, footer line, Google title and description, share image.

**History tab:** last 30 published versions; open one and Publish to roll back. "Load original launch version" restores the first version.

**Images:** **Upload image** next to any image field (JPG, PNG or WebP under 4 MB).

**Enquiries:** every form submission is saved at `/admin/enquiries` (download CSV, delete) and also opens WhatsApp for the buyer with their details filled in.

---

## Technical notes (for the developer)

- Next.js 14 (App Router). Content, uploads and enquiries are stored in Vercel Blob; each publish writes `sites/pure-n-beyond/<timestamp>.json` and the newest file is live.
- Launch content: `content/seed/pure-n-beyond.json`; launch images: `public/brands/pure-n-beyond/`.
- Section types and editable fields: `lib/schema.js`. Rendering: `components/Site.jsx`. Styles: `app/site.css`.
- Local run: `npm install`, copy `.env.example` to `.env.local`, `npm run dev`, open http://localhost:3000.
