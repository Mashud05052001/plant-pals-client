# 🌿 Plant Pals — Client (Website)

**Plant Pals** is a social platform for gardeners. Share posts and photos, swap care tips, follow other growers, vote and comment, and unlock premium guides by getting verified.

| | |
|---|---|
| **Website (live)** | https://plant-pals-client.vercel.app |
| **API (live)** | https://plant-pals-server.vercel.app |
| **Server repository** | https://github.com/Mashud05052001/plant-pals-server |

---

## Table of contents

1. [Features](#features)
2. [Pages](#pages)
3. [Roles and access](#roles-and-access)
4. [Tech stack](#tech-stack)
5. [Getting started](#getting-started)
6. [Environment variables](#environment-variables)
7. [Scripts](#scripts)
8. [Project structure](#project-structure)
9. [How it works](#how-it-works)
10. [Deployment (Vercel)](#deployment-vercel)
11. [Versions](#versions)

---

## Features

### 🌱 For everyone (no account needed)
- **News feed** with infinite scroll: posts load automatically as you scroll.
- **Search** posts by words in the title or text (multi-word searches work), and **filter by category**. Search links can be shared (`/?searchTerm=monstera`).
- **Grid / list view switch** for the feed. Grid shows two posts side by side; the switch only appears when there's room and is remembered on your device.
- **Fast loading:** headings appear at once, and green skeleton placeholders show only where data is still loading.
- **Read posts** with rich text (headings, lists, links, emoji) and photos. **Full-screen photo viewer**: Esc closes, ← / → switch photos.
- **Comments** visible on every post.
- **Public profiles** of other members (`/users/:id`) with their posts, follower counts and verified badge.
- **Gallery** of every photo shared in the community.
- **About** page: community story, development timeline and team.
- **Contact** form (sent to the site's inbox; max 5 messages per hour) plus a location map.
- **Share** a post by copying its link.
- **Light / dark mode**.
- Fully **responsive**, from phones to wide screens.

### 👤 For members (logged in)
- **Register / log in** with email and password, or **with Google or GitHub** in one click. After logging in you return to the page you were on.
  - Signing in with Google/GitHub using an email that already has an account links the two.
  - Google/GitHub accounts can **set a password** from their profile to also log in with email.
- **Forgot password:** a 6-digit code is emailed to you; enter it to set a new password.
- **Create posts** with a title, category, rich-text description and 1–4 photos (PNG/JPG, max 3 MB each).
- **Edit / delete your posts.**
- **Upvote / downvote.** One final vote per post, and not on your own posts.
- **Comment**, and edit or delete your own comments.
- **Follow / unfollow** other members. The button shows *Following* and turns into *Unfollow* on hover.
- **Favourites:** save posts to read later.
- **My profile** (`/profile`):
  - cover banner, avatar and bio
  - stats for posts, followers, following and upvotes
  - tabs for **My posts**, **Favourites** and **Create post**
  - edit name and bio, change profile picture, change or set password
- **User dashboard** (`/user/dashboard`): overview cards, plus tables of **my posts**, **followers** and **followings**.
- **Get verified:** pay **$5 for one month** through **aamarPay** (Bangladeshi phone number required). Verified members get:
  - a ✅ badge
  - access to the **Premium feed** (`/premium-news-feed`)
  - the ability to publish **premium posts**

  Paying again before your month ends adds another month to it.

### 🛡️ For admins
- **Admin dashboard** (`/admin/dashboard`) with **monthly charts** for new users, new posts, payment count and money collected, for any year.
- **Manage users:** search by name or email, paginated (10 per page), promote or demote between USER and ADMIN, delete accounts. The super-admin can't be changed or deleted.
- **Manage posts:** view and delete any post.
- **Manage categories:** add, rename and delete. A category still used by posts can't be deleted.
- **Payments:** every verification payment (paid or not, newest first). Payments of deleted accounts show as "Deleted user".
- Admins can open every premium post. The premium feed page and the premium switch need the admin account to be verified; the seeded super-admin is.

---

## Pages

| Route | Page | Who can open it |
|---|---|---|
| `/` | News feed (hero, search, filter, grid/list, tips sidebar) | Everyone |
| `/premium-news-feed` | Premium posts | Verified members (including verified admins) |
| `/posts/:id` | Single post with comments | Everyone (premium posts: verified, author or admin) |
| `/posts/update-post/:id` | Edit a post | The post's author |
| `/users/:id` | Someone's public profile | Everyone |
| `/gallery` | Community photo gallery | Everyone |
| `/about-us` | About Plant Pals | Everyone |
| `/contact-us` | Contact form and map | Everyone |
| `/login`, `/register` | Log in / create account | Logged-out visitors |
| `/profile` | My profile | Members |
| `/user/dashboard` | User dashboard overview | Users |
| `/user/dashboard/posts` | My posts table | Users |
| `/user/dashboard/followers` | My followers | Users |
| `/user/dashboard/followings` | People I follow | Users |
| `/admin/dashboard` | Admin overview and charts | Admins |
| `/admin/dashboard/manage-users` | Manage users | Admins |
| `/admin/dashboard/manage-posts` | Manage posts | Admins |
| `/admin/dashboard/manage-category` | Manage categories | Admins |
| `/admin/dashboard/payments` | Payments list | Admins |

Pages the visitor isn't allowed to open redirect to `/login?redirect=<page>` (visitors) or to `/` (wrong role or not verified).

---

## Roles and access

| | Visitor | User | Verified user | Admin |
|---|:-:|:-:|:-:|:-:|
| Read normal posts, comments, profiles, gallery | ✔ | ✔ | ✔ | ✔ |
| Post, vote, comment, follow, favourites | | ✔ | ✔ | ✔ |
| Open premium posts | | | ✔ | ✔ |
| Premium feed page, publish premium posts | | | ✔ | ✔ if verified |
| User dashboard | | ✔ | ✔ | |
| Admin dashboard | | | | ✔ |

---

## Tech stack

| Area | Tools |
|---|---|
| Framework | **Next.js 14** (App Router, Server Components, Server Actions, streaming) |
| Language | TypeScript, React 18 |
| UI | **NextUI**, **Tailwind CSS** (custom "Fresh Botanical" green theme), react-icons, lucide-react, framer-motion |
| Data | **TanStack Query** (client cache), Next.js fetch cache with tags, `nexios-http` (server) and `axios` (browser) |
| Forms | react-hook-form + Zod |
| Rich text | react-quill (editor) and DOMPurify (safe HTML rendering) |
| Charts | Recharts |
| Maps | Leaflet / react-leaflet |
| Gallery | react-photo-album + custom lightbox |
| Other | next-themes (dark mode), sonner (toasts), jwt-decode, moment, react-intersection-observer (infinite scroll) |

---

## Getting started

### Prerequisites

- **Node.js 24** (pinned in `package.json → engines`)
- **pnpm** (recommended — Vercel installs with pnpm 9) or npm
- The **Plant Pals server** running locally or deployed (see the server README)

### Install and run

```bash
git clone https://github.com/Mashud05052001/plant-pals-client.git
cd plant-pals-client
pnpm install          # or: npm install
# create .env (see the next section)
pnpm dev              # http://localhost:3000
```

Start the server first (default `http://localhost:5000`), then open http://localhost:3000.

---

## Environment variables

Create a `.env` file in the project root. Every value here is public (it's sent to the browser), so never put secrets in it.

```env
# API base URL — must end with /api/v1
NEXT_PUBLIC_BASE_API=http://localhost:5000/api/v1
# This website's own URL (used for "copy link" and payment return links)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
# The super-admin's email (the role/delete controls are hidden for this account)
NEXT_PUBLIC_SUPER_ADMIN_EMAIL=admin@example.com
# Fallback avatar shown when a user has no profile picture
NEXT_PUBLIC_NO_PROFILE_PICTURE=https://.../no-profile.jpg
# Site inbox (optional — the server decides where contact messages go)
NEXT_PUBLIC_CONTACT_US_EMAIL=support@example.com
```

| Variable | Required | Notes |
|---|:-:|---|
| `NEXT_PUBLIC_BASE_API` | ✔ | Server URL **including `/api/v1`** |
| `NEXT_PUBLIC_BASE_URL` | ✔ | Website URL, no trailing slash |
| `NEXT_PUBLIC_SUPER_ADMIN_EMAIL` | ✔ | Same as the server's `ADMIN_EMAIL` |
| `NEXT_PUBLIC_NO_PROFILE_PICTURE` | – | A bundled image is used if empty |
| `NEXT_PUBLIC_CONTACT_US_EMAIL` | – | Informational; messages go to the server's `CONTACT_US_EMAIL` |

> `NEXT_PUBLIC_*` values are baked in at **build time**. After changing them on Vercel, redeploy.

---

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Development server with Turbopack (http://localhost:3000) |
| `pnpm build` | Production build (also runs type-check and lint) |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint with auto-fix |

---

## Project structure

```
src/
├── app/
│   ├── (CommonLayout)/          # pages with navbar + footer
│   │   ├── (newsFeed)/          # "/" and "/premium-news-feed" (+ loading skeletons)
│   │   ├── posts/               # single post, edit post
│   │   ├── users/[id]/          # public profile
│   │   ├── profile/             # my profile
│   │   ├── user/dashboard/      # user dashboard pages
│   │   ├── admin/dashboard/     # admin dashboard pages
│   │   ├── gallery/  about-us/  contact-us/
│   ├── (LoginRegisterLayout)/   # login, register
│   ├── layout.tsx  providers.tsx  error.tsx  not-found.tsx
├── components/
│   ├── modules/                 # feature components (newsFeed, profile, post, adminDashboard…)
│   ├── modal/                   # edit profile, change password, get verified, comments…
│   ├── shared/                  # navbar, footer, empty states, loading
│   ├── shekeleton/              # loading skeletons
│   └── UI/                      # form inputs, buttons, PhotoLightbox, SafeHtml
├── services/                    # server actions & fetchers (talk to the API)
├── hooks/                       # TanStack Query hooks
├── context/user.provider.tsx    # current user
├── middleware.ts                # route protection by role / verification
├── schemas/                     # Zod form schemas
├── config/                      # site config, env, fonts
├── styles/globals.css           # theme, utilities (leaf-card, eyebrow, skeleton…)
└── types/  utils/  lib/         # shared types, helpers, HTTP clients
```

---

## How it works

**Login and tokens**
- Logging in calls the API through a **Server Action**.
- The `accessToken` and `refreshToken` are stored in **cookies**, then the page redirects to where you came from.
- Server-side requests send `Authorization: Bearer <accessToken>`, read from the cookie.

**Google / GitHub login**
- The buttons link to `/api/auth/oauth/<provider>`. That route saves a random `state` and the return page in a short-lived HttpOnly cookie, then sends you to the provider.
- The provider returns you to `/api/auth/oauth/<provider>/callback`. That route checks the `state`, asks the API to verify the code, stores the tokens like a normal login, and redirects you back.
- No OAuth keys are needed in the website. They live on the server, and the buttons only appear for providers configured there.
- Errors (cancelled, expired, unverified email) show as a message on the login page.

**Route protection**
- `src/middleware.ts` checks the token's role:
  - `/profile` → members
  - `/user/*` → users
  - `/admin/*` → admins
  - `/premium-news-feed` → verified members
- Anyone without access is redirected.

**Data loading**
- Pages fetch on the server with Next.js caching and tags, so data refreshes after changes.
- Each data section streams in behind its own skeleton.
- Mutations use TanStack Query and invalidate the right lists.
- In production, Next.js hides error messages thrown by Server Actions. Here, actions return errors as values instead, and a small hook (`useActionMutation`) turns them into readable toasts.

**Premium content**
- The API never sends premium posts to visitors or unverified users.
- Opening a premium post without access shows a "Get verified" lock screen.

**Payments**
1. "Get verified" asks for a phone number and sends you to the aamarPay checkout.
2. After paying, cancelling or a failed payment, the API shows a result page with a link back to your profile.

**Safe HTML**
- Post descriptions are rich text and are cleaned with DOMPurify before rendering.

---

## Deployment (Vercel)

1. Import the GitHub repository in Vercel. Every push to `main` deploys automatically.
2. Add the environment variables above, using the live URLs:
   - `NEXT_PUBLIC_BASE_API=https://<your-api>.vercel.app/api/v1`
   - `NEXT_PUBLIC_BASE_URL=https://<your-site>.vercel.app`
3. `vercel.json` installs dependencies with pnpm 9 (`npx --yes pnpm@9.13.2 install`). The Node.js version comes from `engines` (`24.x`).
4. Make sure the server's `FRONTEND_URL` includes your website URL (CORS).

---

## Versions

Releases are marked with Git tags:

| Tag | What it is |
|---|---|
| `v1.0.0` | Original design |
| `v2.0.0` | "Fresh Botanical" green redesign |

Download a version from **GitHub → Releases / Tags**, or check one out:

```bash
git checkout v1.0.0
```

---

Made with 🌿 for plant lovers everywhere.
