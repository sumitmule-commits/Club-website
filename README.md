# MARS Website — React + Vite

Official website of MARS Club, PES's Modern College of Engineering, Pune.

## Tech Stack

- **Vite + React 18**
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — animations
- **React Router v6** — client-side routing
- **EmailJS** — contact form (no backend needed)

---

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/your-org/mars-website.git
cd mars-website

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        ← shared navbar (do not edit per-page)
│   ├── Footer.jsx        ← shared footer (do not edit per-page)
│   ├── ProjectPage.jsx   ← reusable project page layout
│   ├── TeamPage.jsx      ← reusable team page layout
│   └── ScrollToTop.jsx
├── data/
│   ├── achievements.js   ← add/edit achievements here
│   └── projects.js       ← add/edit project cards here
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── NotFound.jsx
│   ├── projects/         ← one file per project
│   └── team/             ← one file per department
└── App.jsx               ← all routes defined here
```

---

## How to Contribute

### Adding yourself to a team page

Open your department file in `src/pages/team/`, e.g. `TeamCS.jsx`.

Add yourself to the `members` array:

```js
const members = [
  {
    name: 'Your Full Name',
    role: 'Your Role',
    photo: '/img/member_photos/your-photo.jpg',   // optional
    linkedin: 'https://linkedin.com/in/your-profile', // optional
  },
]
```

Put your photo in `public/img/member_photos/`.

---

### Filling in a project page

Open your project file in `src/pages/projects/`, e.g. `KrishiSahayak.jsx`.

Fill in the props:

```jsx
<ProjectPage
  title="Krishi Sahayak"
  tagline="AI-powered agricultural assistant."
  tags={['AgriTech', 'AI']}
  image="/img/projects/krishi_sahayak.jpg"
  description="Full description of the project..."
  features={[
    { title: 'Feature Name', desc: 'What it does.' },
  ]}
  team={['Name 1', 'Name 2']}
  links={[
    { label: 'GitHub', href: 'https://github.com/...' },
    { label: 'Live Demo', href: 'https://...' },
  ]}
/>
```

Put project images in `public/img/projects/`.

---

### Adding a new achievement

Open `src/data/achievements.js` and add a line:

```js
{ event: 'Event Name', result: 'Result', person: 'Person Name' },
```

---

## EmailJS Setup (for Contact form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create a service + email template
3. Open `src/pages/Contact.jsx` and fill in:

```js
const EMAILJS_SERVICE_ID  = 'your_service_id'
const EMAILJS_TEMPLATE_ID = 'your_template_id'
const EMAILJS_PUBLIC_KEY  = 'your_public_key'
```

---

## Deployment (Vercel)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import repo
3. Framework: **Vite** — Vercel auto-detects it
4. Every push to `main` auto-deploys ✅

---

## Branch Workflow (for the team)

```
main          ← production, always working
dev           ← merge here before pushing to main
feature/xyz   ← your personal branch
```

1. `git checkout -b feature/your-name-task`
2. Make your changes
3. `git push origin feature/your-name-task`
4. Open a Pull Request → `dev`

**Never push directly to `main`.**
