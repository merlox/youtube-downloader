# youtube-downloader

Minimal Node.js CLI that downloads a YouTube video to the current directory.

## Prerequisites

- Node.js
- Yarn
- [`yt-dlp`](https://github.com/yt-dlp/yt-dlp) on your `PATH`
- `ffmpeg` (used by `yt-dlp` to merge video + audio)

Install the binaries on macOS:

```sh
brew install yt-dlp ffmpeg
```

## Usage

```sh
yarn start "<youtube-url>"
```

Example:

```sh
yarn start "https://www.youtube.com/watch?v=IhuHfebMOJ4"
```

The video is saved to the current working directory as `<video title>.mp4`.

> Always quote the URL. zsh treats `?` as a glob and will fail with `no matches found` otherwise.

## How it works

`index.js` is a thin wrapper around `yt-dlp`. It spawns:

```
yt-dlp -f 'bv*+ba/b' --merge-output-format mp4 -o '%(title)s.%(ext)s' <url>
```

- `bv*+ba/b` — best video stream plus best audio stream, falling back to the best single-file format if a split isn't available.
- `--merge-output-format mp4` — `ffmpeg` muxes the two streams into one `.mp4`.
- `-o '%(title)s.%(ext)s'` — file name is the video title.

Output is piped straight to the terminal so you see `yt-dlp`'s live progress. The child process's exit code is forwarded, so failures bubble up to the shell.

There are **zero npm dependencies**: the earlier pure-JS approach (`@distube/ytdl-core`) broke on YouTube's signature cipher changes. `yt-dlp` is actively maintained and handles them.
