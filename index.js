#!/usr/bin/env node
const { spawn } = require('child_process');

const url = process.argv[2];

if (!url) {
  console.error("Usage: yarn start '<youtube-url>'  (quote the URL so zsh doesn't glob the ?)");
  process.exit(1);
}

const args = [
  '-f', 'bv*+ba/b',
  '--merge-output-format', 'mp4',
  '-o', '%(title)s.%(ext)s',
  url,
];

const proc = spawn('yt-dlp', args, { stdio: 'inherit' });

proc.on('error', (err) => {
  if (err.code === 'ENOENT') {
    console.error('yt-dlp not found. Install it: brew install yt-dlp');
  } else {
    console.error('Error:', err.message);
  }
  process.exit(1);
});

proc.on('exit', (code) => process.exit(code ?? 1));
