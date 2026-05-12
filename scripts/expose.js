/* eslint-disable @typescript-eslint/no-require-imports */
const { spawn } = require('child_process');

const port = process.env.PORT || '3000';
const isWindows = process.platform === 'win32';
const npmCommand = 'npm';
const tunnelScript = process.argv[2] || 'tunnel:localhostrun';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, attempts = 60) {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      if (response.ok || response.status < 500) {
        return;
      }
    } catch {}

    await wait(1000);
  }

  throw new Error(`Timed out waiting for ${url}`);
}

function spawnProcess(command, args, label) {
  const child = isWindows
    ? spawn('cmd.exe', ['/d', '/s', '/c', `${command} ${args.join(' ')}`], {
        cwd: process.cwd(),
        stdio: ['ignore', 'pipe', 'pipe'],
        env: process.env,
      })
    : spawn(command, args, {
        cwd: process.cwd(),
        stdio: ['ignore', 'pipe', 'pipe'],
        env: process.env,
      });

  child.stdout.on('data', (data) => {
    process.stdout.write(data);
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(data);
  });

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${label}] exited with code ${code}`);
    }
  });

  return child;
}

async function main() {
  const serverUrl = `http://127.0.0.1:${port}`;
  console.log(`[expose] Starting Next.js server on ${serverUrl}`);
  const app = spawnProcess(npmCommand, ['run', 'dev'], 'app');

  try {
    await waitForServer(serverUrl);
  } catch (error) {
    app.kill('SIGTERM');
    throw error;
  }

  console.log(`[expose] App is up. Starting tunnel via "${tunnelScript}"...`);
  const tunnel = spawnProcess(npmCommand, ['run', tunnelScript], 'tunnel');

  const shutdown = () => {
    tunnel.kill('SIGTERM');
    app.kill('SIGTERM');
    process.exit(0);
  };

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

main().catch((error) => {
  console.error(`[expose] ${error.message}`);
  process.exit(1);
});
