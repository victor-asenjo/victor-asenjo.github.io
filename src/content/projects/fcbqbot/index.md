---
name: FCBQbot
kind: platform
tagline: A Telegram bot and web platform for Catalan basketball referees.
description: FCBQbot reads a referee's designation PDF on Telegram and adds every game to Google Calendar. Python, FastAPI and PostgreSQL, in production with paid plans.
order: 4
featured: true
tone: "#d9622b"
runsOn: [Telegram, Web]
stack: [Python, FastAPI, PostgreSQL, Docker, CI/CD, Telegram]
category: SportsApplication
links:
  app: https://t.me/FCBQbot
  site: https://celia-life.com
---

Basketball referees in Catalonia receive their games as a PDF of designations. Send that PDF to the bot and it reads every game (teams, colours, venue and refereeing team), then adds them all to Google Calendar.

I was a referee with the FCBQ myself until August 2025.

It runs in production with paid plans, a user site and an admin site.

## The bot

- A layout-aware PDF parser reads the designations.
- Calendar sync comes with undo, reminders and a WhatsApp group for each refereeing team.
- A season Wrapped, as images in three styles.

## The web

- A user site with history, statistics and a map of the venues each referee visits most.
- An admin site with usage, parsing quality and audited database tools.
- Public pages in Catalan and Spanish.

## Engineering

- Python, FastAPI, SQLAlchemy and Alembic migrations on PostgreSQL.
- pytest with a coverage gate of 85 percent, plus browser tests and axe accessibility checks.
- CI on GitHub Actions with a self-hosted runner and forced-command deploys.
