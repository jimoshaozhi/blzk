/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const runtimeDir = path.join(projectRoot, '.runtime');
const urlFile = path.join(runtimeDir, 'cloudflare-current.txt');
const port = process.env.PORT || '3000';
const targetUrl = process.env.TUNNEL_TARGET_URL || `http://127.0.0.1:${port}`;

const cloudflaredCandidates = [
  process.env.CLOUDFLARED_BIN,
  path.join(projectRoot, 'cloudflared.exe'),
  path.join(projectRoot, 'node_modules', '.bin', 'cloudflared.cmd'),
  path.join(projectRoot, 'node_modules', '.bin', 'cloudflared'),
  'cloudflared',
].filter(Boolean);

let currentUrl = null;

function resolveCloudflared() {
  return (
    cloudflaredCandidates.find((candidate) => {
      if (candidate === 'cloudflared') {
        return true;
      }

      return fs.existsSync(candidate);
    }) || 'cloudflared'
  );
}

function persistUrl(url) {
  fs.mkdirSync(runtimeDir, { recursive: true });
  fs.writeFileSync(urlFile, `${url}\n`, 'utf8');
}

function startTunnel() {
  const cloudflared = resolveCloudflared();
  console.log(`[${new Date().toISOString()}] Starting Cloudflare Tunnel with ${cloudflared}`);
  console.log(`[${new Date().toISOString()}] Forwarding public traffic to ${targetUrl}`);

  const child = spawn(
    cloudflared,
    ['tunnel', '--url', targetUrl, '--protocol', 'http2', '--no-autoupdate'],
    { cwd: projectRoot, stdio: ['ignore', 'pipe', 'pipe'] }
  );

  const handleOutput = (data) => {
    const text = data.toString();
    process.stdout.write(text);

    const matches = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/gi);
    if (!matches) {
      return;
    }

    const latestUrl = matches[matches.length - 1];
    if (latestUrl !== currentUrl) {
      currentUrl = latestUrl;
      persistUrl(latestUrl);
      console.log(`\n>>> Public URL: ${latestUrl}`);
      console.log(`>>> Saved to: ${urlFile}\n`);
    }
  };

  child.stdout.on('data', handleOutput);
  child.stderr.on('data', handleOutput);

  child.on('close', (code) => {
    currentUrl = null;
    console.log(`[${new Date().toISOString()}] Tunnel closed (${code}). Reconnecting in 5s...`);
    setTimeout(startTunnel, 5000);
  });

  const shutdown = () => {
    child.kill('SIGTERM');
    process.exit(0);
  };

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

startTunnel();
