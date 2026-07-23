# nyxeon.online — Personal Portfolio

A personal portfolio and project showcase built with Flask, deployed on a self-hosted VPS.

## Stack

- **Backend** — Python / Flask
- **Frontend** — Vanilla HTML/CSS/JS, no frameworks
- **Deployment** — Gunicorn + nginx, containerised with Docker, shipped via GitHub Actions CI/CD pipeline

## Features

- Animated starfield background with scroll-based parallax depth layers
- Per-project detail pages for RouteRunner, Heardle, the Imageboard platform, and Here to Slay
- Contact form with Discord bot notification
- Fully self-hosted — DNS, TLS (Let's Encrypt), reverse proxy, and container runtime all managed manually

## Running locally

```bash
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python src/app.py
```

## Structure

```
src/
├── app.py
├── templates/
└── static/
    ├── css/style.css
    └── js/starfield.js
```
