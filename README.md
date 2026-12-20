# Mahesh Prajapat

**Senior Software Engineer · Generative AI & Backend Engineering**

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-mahesh.github.io-0f766e?style=for-the-badge&logo=github&logoColor=white)](https://mahesh.github.io/)

[View the live portfolio](https://mahesh.github.io/) &nbsp;·&nbsp; [Email me](mailto:maheshprajapat2711@gmail.com) &nbsp;·&nbsp; India · Open to remote and relocation opportunities

---

## Hello

I'm **Mahesh Prajapat**, a results-driven Software Engineer with **8+ years of experience** building scalable, production-grade systems for Aviation, FinTech, EdTech, Healthcare, and Investment Banking.

My work focuses on:

- **Generative AI products** — LLMs, RAG pipelines, prompt engineering, vector databases, and conversational AI
- **Backend engineering** — Python, FastAPI, Django, Flask, REST APIs, Celery, and microservices
- **Cloud-native platforms** — GCP, AWS, Docker, BigQuery, PostgreSQL, and serverless workflows

This repository contains the source for my portfolio site: a fast, dependency-free static site designed to be clear, accessible, and easy for recruiters and engineering teams to explore.

---

## What you'll find on the site

- **About** — background, engineering principles, and domain experience
- **Skills** — practical stack across GenAI, backend, and cloud/data
- **Experience** — a detailed career timeline with Product/Client context and company links
- **Highlights** — selected impact: LLM-powered HR assistant, healthcare data pipeline optimization, and a format-agnostic ingestion engine
- **Education** — B.Tech in Computer Science & Engineering, JECRC University
- **Contact** — a prefilled email draft so reaching out takes one click

Resume is available on request via email.

---

## Live site

The portfolio is published with **GitHub Pages** at:

**<https://mahesh.github.io/>**

If the link is not yet active, the repository can still be previewed locally or deployed to any static host without a build step.

---

## Contact

- **Email:** [maheshprajapat2711@gmail.com](mailto:maheshprajapat2711@gmail.com)
- **Location:** India
- **Open to:** Senior Software Engineer roles, GenAI product engineering, backend/platform work, and challenging distributed systems problems

For a faster intro, use the **Say hello** or **Email** action on the live site — it opens a prefilled Gmail compose window.

---

## Run locally

This is a zero-build static site. No npm install, bundler, or framework is required.

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

---

## Deploy with GitHub Pages

1. Push the site to the repository that serves GitHub Pages.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Click **Save**.
5. GitHub will publish the site at the account/repository URL configured for Pages.

> Note: A `username.github.io` URL is tied to the GitHub account name. If the account or custom domain changes, update the live-site link in this README.

---

## Repository structure

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic page content and structure |
| `styles.css` | Design system, responsive layout, and animations |
| `script.js` | Navigation, scroll reveals, counters, typed terminal, and hero canvas |
| `assets/fonts/` | Self-hosted variable fonts — no external font requests |
| `assets/favicon.svg` | Browser favicon |
| `assets/og-preview.svg` | Social/Open Graph preview image |

---

## Quality notes

- **No runtime dependencies or external JS libraries**
- **SEO metadata and Open Graph tags included**
- **Accessible**: skip link, keyboard-friendly navigation, ARIA labels, semantic landmarks, and reduced-motion support
- **Responsive** across desktop, tablet, and mobile
- **Fast**: plain HTML/CSS/JS with self-hosted fonts
