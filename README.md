# Frontier Fittings (EVE Frontier)

Frontier Fittings is a ship fitting and theory-crafting tool for EVE Frontier with Discord-authenticated fit storage, live catalog ingestion, and a ring-based fit visualizer.

## What You Can Do

- Build fits across High, Mid, Low, and Engine slots
- See fit telemetry in real time (CPU, Powergrid, Capacitor, DPS, Volley, EHP, warnings)
- Visualize fitted modules around the active hull in the fitting ring
- Import and export fits for sharing
- Sign in with Discord and save fits server-side per user

## How It Works

1. **Catalog ingest (server-side)**
   - Server fetches ships/modules from primary Frontier upstream JSON sources.
   - If unavailable, server falls back to World API type data and normalizes it.

2. **Asset resolution (client-side)**
   - Fuel icons use World API fuel metadata.
   - Ship/module icons first use API-provided URLs when available.
   - Missing icons/images fall back to Frontier artifact CDN and local cached assets.

3. **Fit engine (client-side)**
   - Rack and size compatibility is enforced for all slot classes.
   - Module fitted state and module active state are tracked separately.

4. **Realtime recompute loop**
   - Any fit change recomputes resources, derived stats, warnings, and jump/fuel outputs.

5. **Persistence and auth**
   - Discord OAuth2 provides identity.
   - Fits are stored as user-scoped JSON in `data/users/<discord_id>/fits.json`.

## Runtime Endpoints

- `GET /api/health` - service and catalog-cache status
- `GET /api/catalog` - normalized ship/module catalog
- `GET /api/catalog/meta` - catalog source metadata
- `GET /auth/session` - current auth state
- `GET /api/fits` - list current user fits (auth required)
- `POST /api/fits` - create/update fit (auth required)
- `DELETE /api/fits/:id` - delete fit (auth required)

## Configuration

Copy `.env.example` to `.env` and set values.

| Variable | Required | Default | Notes |
|---|---:|---|---|
| `PORT` | No | `8080` | HTTP listener port |
| `REQUEST_TIMEOUT_MS` | No | `15000` | Upstream fetch timeout |
| `CATALOG_TTL_MS` | No | `600000` | Fresh cache duration |
| `CATALOG_STALE_MS` | No | `21600000` | Stale cache serve window |
| `WORLD_TYPES_PAGE_LIMIT` | No | `1000` | World API page size |
| `WORLD_TYPES_MAX_PAGES` | No | `50` | World API max pages |
| `SHIPS_UPSTREAM` | No | DaOpa ships URL | Primary ships source |
| `MODULES_UPSTREAM` | No | DaOpa modules URL | Primary modules source |
| `WORLD_UPSTREAM` | No | World API base URL | Fallback API base |
| `SESSION_SECRET` | **Yes (prod)** | `frontier-dev-session-secret` | Session signing key |
| `SESSION_TTL_MS` | No | `2592000000` | Session max age (ms) |
| `SESSION_COOKIE_SECURE` | **Yes (HTTPS prod)** | `false` | Set `true` behind HTTPS |
| `MAX_USER_FITS` | No | `200` | Max fits per user |
| `DISCORD_CLIENT_ID` | **Yes (Discord auth)** | empty | Discord OAuth app client ID |
| `DISCORD_CLIENT_SECRET` | **Yes (Discord auth)** | empty | Discord OAuth app secret |
| `DISCORD_REDIRECT_URI` | **Yes (Discord auth)** | `http://localhost:8080/auth/discord/callback` | Must match Discord app config |

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:8080`.

## Production Deployment Checklist

- Use a real domain and HTTPS
- Set `SESSION_SECRET` to a strong random value
- Set `SESSION_COOKIE_SECURE=true` for HTTPS deployments
- Configure Discord OAuth redirect URI to your production callback URL
- Confirm `GET /api/health` returns `status: ok`
- Back up `data/users/` regularly

---

## Windows Server 2019 Install and Deployment

### 1) Prerequisites

- Windows Server 2019 with admin access
- Node.js LTS (18+; 20.x recommended)
- Optional: Git (if deploying from repository)
- Optional but recommended: NSSM (Non-Sucking Service Manager) for Windows service hosting

### 2) Install Node.js

Install Node.js LTS from the official installer, then verify in PowerShell:

```powershell
node -v
npm -v
```

### 3) Deploy project files

Example target path:

```powershell
New-Item -ItemType Directory -Force C:\FrontierTools\fitting | Out-Null
```

Copy project files into `C:\FrontierTools\fitting`.

### 4) Configure environment

```powershell
cd C:\FrontierTools\fitting
Copy-Item .env.example .env
notepad .env
```

Set at minimum for production:

- `SESSION_SECRET` (strong random secret)
- `SESSION_COOKIE_SECURE=true` (if HTTPS)
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI=https://YOUR_DOMAIN/auth/discord/callback`

### 5) Install dependencies

```powershell
cd C:\FrontierTools\fitting
npm ci --omit=dev
```

### 6) Smoke test

```powershell
cd C:\FrontierTools\fitting
npm start
```

In another PowerShell:

```powershell
Invoke-RestMethod http://127.0.0.1:8080/api/health
```

Stop the app with `Ctrl+C` after verification.

### 7) Run as a Windows service (NSSM)

1. Download NSSM and extract, e.g. to `C:\Tools\nssm\`.
2. Create folders for logs:

```powershell
New-Item -ItemType Directory -Force C:\FrontierTools\fitting\logs | Out-Null
```

3. Install service (PowerShell example):

```powershell
$node = (Get-Command node).Source
$nssm = "C:\Tools\nssm\win64\nssm.exe"

& $nssm install FrontierFittings $node "server.js"
& $nssm set FrontierFittings AppDirectory "C:\FrontierTools\fitting"
& $nssm set FrontierFittings AppStdout "C:\FrontierTools\fitting\logs\stdout.log"
& $nssm set FrontierFittings AppStderr "C:\FrontierTools\fitting\logs\stderr.log"
& $nssm set FrontierFittings Start SERVICE_AUTO_START
& $nssm start FrontierFittings
```

4. Verify service:

```powershell
Get-Service FrontierFittings
Invoke-RestMethod http://127.0.0.1:8080/api/health
```

### 8) Networking and HTTPS

Recommended: place Frontier Fittings behind HTTPS reverse proxy (IIS/ARR, Nginx, Caddy, or Cloudflare tunnel).

If exposing port `8080` directly (not recommended), open firewall:

```powershell
New-NetFirewallRule -DisplayName "FrontierFittings 8080" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 8080
```

### 9) Discord OAuth production setup

In the Discord Developer Portal for your app:

- Add redirect URI: `https://YOUR_DOMAIN/auth/discord/callback`
- Ensure `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, and `DISCORD_REDIRECT_URI` exactly match `.env`

### 10) Update procedure

```powershell
Stop-Service FrontierFittings
cd C:\FrontierTools\fitting

# Optional backup of user fits before update
$stamp = Get-Date -Format yyyyMMdd-HHmmss
Copy-Item .\data\users "C:\FrontierTools\backups\users-$stamp" -Recurse -Force

# Update code (example with git)
git pull
npm ci --omit=dev

Start-Service FrontierFittings
Invoke-RestMethod http://127.0.0.1:8080/api/health
```

## Data Notes

- User fit data is stored locally in `data/users/`.
- Add this directory to your backup plan.
- Keep `.env` and Discord secrets out of source control.
