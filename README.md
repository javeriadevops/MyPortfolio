# Javeria Saeed — Portfolio

A single-page personal portfolio built with React + Vite.

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL that appears in the terminal (usually http://localhost:5173).

## Change your content

Everything you need to edit is at the top of `src/Portfolio.jsx`, inside these
objects:

| Object       | What it controls                                  |
| ------------ | ------------------------------------------------- |
| `PROFILE`    | Name, tagline, email, phone, GitHub, LinkedIn      |
| `STATS`      | The three counters in the About section            |
| `SKILLS`     | Skill groups and the percentage on each bar        |
| `PROJECTS`   | Project cards                                      |
| `EXPERIENCE` | Work and internship entries                        |
| `EDUCATION`  | Degree, university, coursework tags                |

Nothing below the `-----` line needs to be touched unless you want to change
the design itself.

## Replace the photo or resume

Both live in the `public` folder:

- `public/me.png` — the hero photo
- `public/Javeria-Saeed-Resume.pdf` — the file the Resume button downloads

Keep the same filenames and the site picks them up automatically. If you use a
different name, update `photo` and `resume` in `PROFILE`.

## Put it online (Vercel — free)

1. Push this folder to a new GitHub repository.
2. Go to vercel.com, sign in with GitHub, click **Add New → Project**.
3. Pick the repository. Vercel detects Vite on its own — leave the defaults.
4. Click **Deploy**. You get a live link like `javeria.vercel.app` in about a
   minute. Every push to `main` redeploys automatically.

## Build for any other host

```bash
npm run build
```

The finished site lands in `dist/` — upload that folder to Netlify, GitHub
Pages, or an S3 bucket.
