'use strict';

const { spawn } = require('child_process');
const path = require('path');

const ngBin = path.resolve(__dirname, '..', 'node_modules', '@angular', 'cli', 'bin', 'ng');
const compatPath = path.resolve(__dirname, 'node-compat.js');
const env = { ...process.env };

if (
  process.allowedNodeEnvironmentFlags &&
  process.allowedNodeEnvironmentFlags.has('--openssl-legacy-provider')
) {
  const currentOpts = env.NODE_OPTIONS ? env.NODE_OPTIONS.trim() : '';
  if (!currentOpts.includes('--openssl-legacy-provider')) {
    env.NODE_OPTIONS = currentOpts
      ? `${currentOpts} --openssl-legacy-provider`
      : '--openssl-legacy-provider';
  }
}

const child = spawn(process.execPath, ['-r', compatPath, ngBin, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code === null ? 1 : code);
});
