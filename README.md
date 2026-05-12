# Site

This project is a Next.js application with several server-side `/api/*` routes. To make it reachable from outside your local machine, you need both:

1. The app to listen on `0.0.0.0` instead of only `localhost`
2. A public entry point such as Cloudflare Tunnel, Vercel, or a cloud server with a public IP

## Local Development

1. Install dependencies

```bash
npm install
```

2. Create your local environment file

```powershell
Copy-Item .env.example .env.local
```

Or on macOS/Linux:

```bash
cp .env.example .env.local
```

3. Fill in `DEEPSEEK_API_KEY` in `.env.local`

4. Start the app

```bash
npm run dev
```

The app will listen on `0.0.0.0:3000`, so other devices in the same LAN can reach it through your machine IP.

## Temporary Public Access

Use the built-in localhost.run tunnel when you want to share the local service to the public internet quickly without deploying a server.

```bash
npm run expose
```

What this does:

- starts the Next.js app on `http://0.0.0.0:3000`
- starts a temporary localhost.run public tunnel
- prints a `https://*.lhr.life` URL to the terminal
- saves the current public URL to `.runtime/localhostrun-current.txt`

If you already started the app yourself, you can start only the tunnel:

```bash
npm run tunnel:localhostrun
```

If your current network works better with Cloudflare Tunnel, you can also use:

```bash
npm run expose:cloudflare
```

## Formal Deployment

### Option A: Vercel

This repo is already linked to a Vercel project, so Vercel is the easiest formal deployment target for this Next.js app.

Typical steps:

```bash
npx vercel
npx vercel --prod
```

Before deploying, configure the environment variable in Vercel:

- `DEEPSEEK_API_KEY`

### Option B: Your Own Server

Use a Linux server with a public IP and run:

```bash
npm install
npm run build
npm run start
```

Recommended production setup:

- run behind Nginx or Caddy
- enable HTTPS
- keep the process alive with `pm2`, `systemd`, or Docker
- set `DEEPSEEK_API_KEY` in the server environment

## Security Notes

- Do not commit `.env.local`
- Public deployment means anyone who can reach your `/api/*` routes can trigger model calls, so add authentication or rate limiting before opening this to untrusted users
- Cloudflare Tunnel is great for demos, but it is not a substitute for a hardened production deployment
