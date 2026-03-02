# Orbit Office OS Demo

Public demo edition of a business workspace app (CRM, agenda, invoicing, assistant UI) built for product navigation and client presentations.

## What this repository is

- Prospect-friendly demo version with generic branding.
- Frontend-first navigation experience with mock data.
- No real customer data, no required OAuth flow to browse the product.

## Quick start

```bash
git clone <your-public-repo-url>
cd Web-OS-Demo
npm install
npm run dev
```

Open the app at the Vite URL shown in your terminal.

## Demo mode

- Demo mode is enabled by default with `VITE_DEMO_MODE=true`.
- All write actions are simulated (no-op success).
- OAuth/email destructive actions are neutralized for demos.
- Use the in-app `Reset Demo Data` button before each client meeting.

## Recommended sales walkthrough (5-7 minutes)

1. Dashboard overview (pipeline, finances, priorities)
2. Agenda planning with color-coded categories
3. Assistant interaction and productivity flow

## Tech stack

- React + TypeScript + Vite
- Zustand + React Query
- Tailwind-based UI system
- Optional Python backend (not required for demo navigation)

## Security and publishing checklist

- Keep `.env` files out of git
- Never commit API keys or tokens
- Secret scan is enabled in CI via gitleaks

## License

MIT (see `LICENSE`)
