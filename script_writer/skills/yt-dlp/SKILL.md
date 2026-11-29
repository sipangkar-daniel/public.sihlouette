---
name: yt-dlp
description: >-
  Extract video metadata, transcripts, subtitles, comments, and download media from
  YouTube, TikTok, Instagram Reels, and 1000+ platforms using yt-dlp. Use when
  researching video topics, analyzing viral short-form scripts, extracting captions/subtitles
  for scriptwriting research, or downloading reference audio/video.
metadata:
  homepage: "https://github.com/yt-dlp/yt-dlp"
---

# yt-dlp (Video Research, Transcript & Media Extraction)

`yt-dlp` is a feature-rich command-line audio/video downloader and metadata extractor supporting thousands of sites (YouTube, TikTok, Instagram, X/Twitter, etc.). In this project, it is primarily used for **topic research**, **extracting transcripts/subtitles** from documentaries or interviews, and **analyzing viral short-form video hooks**.

## Environment & Binary Path

Always prefer the workspace virtual environment binary if installed:
- **Windows (PowerShell)**: `.\.venv\Scripts\yt-dlp.exe` (or `yt-dlp` if on PATH)

If not yet installed in `.venv`:
```powershell
python -m venv .venv
.\.venv\Scripts\pip install -U "yt-dlp[default]"
.\.venv\Scripts\pip freeze > requirements.txt
```

## Core Research Workflows (No Video Download Required)

When researching a historical figure, event, or viral topic for a motion video script, avoid downloading heavy video files unless explicitly requested. Extract metadata and subtitles/transcripts instead:

### 1. Search YouTube & Dump Metadata (JSON / Flat List)
Find relevant documentaries, interviews, or shorts on a topic:
```powershell
.\.venv\Scripts\yt-dlp.exe "ytsearch5:<topic or figure>" --dump-json --flat-playlist --no-warnings
```
Or inspect a single URL's title, description, view count, and available subtitles:
```powershell
.\.venv\Scripts\yt-dlp.exe --dump-single-json --skip-download "<URL>"
```

### 2. Extract Subtitles / Auto-Captions (For Script Research)
Download human subtitles or auto-generated captions (Indonesian `id` or English `en`) without downloading the video:
```powershell
# List available subtitles first
.\.venv\Scripts\yt-dlp.exe --list-subs "<URL>"

# Download auto-captions or manual subtitles in VTT/SRT format
.\.venv\Scripts\yt-dlp.exe --write-subs --write-auto-subs --sub-langs "id.*,en.*" --sub-format "vtt/srt/best" --skip-download -o "research/%(title)s.%(ext)s" "<URL>"
```

### 3. Extract Chapters & Description Facts
Many long-form biographical videos have detailed timestamps and descriptions:
```powershell
.\.venv\Scripts\yt-dlp.exe --print "%(title)s`n%(description)s`n%(chapters)s" --skip-download "<URL>"
```

## Media Download Recipes (When Reference Video/Audio is Needed)

### 1. Download Reference Short / Reel / TikTok (Best MP4)
```powershell
.\.venv\Scripts\yt-dlp.exe -f "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4] / bv*+ba/b" -o "references/%(extractor)s_%(id)s.%(ext)s" "<URL>"
```

### 2. Extract Audio Only (For Whisper Transcription or Voiceover Reference)
```powershell
.\.venv\Scripts\yt-dlp.exe -x --audio-format mp3 --audio-quality 0 -o "references/%(title)s.%(ext)s" "<URL>"
```

### 3. Download Specific Timestamp Section
Download only the climax or specific segment of a long video:
```powershell
.\.venv\Scripts\yt-dlp.exe --download-sections "*00:01:15-00:02:30" -o "references/%(title)s_clip.%(ext)s" "<URL>"
```

## Best Practices
1. **Use `--skip-download` for text research**: Save bandwidth and time by pulling `.vtt`/`.srt` subtitles and `--dump-single-json` metadata first.
2. **Clean up VTT tags**: When reading `.vtt` files for research, strip duplicate timestamp lines so the transcript reads cleanly.
3. **Respect rate limits**: Use `--sleep-requests 1` when querying playlists or multiple videos.
