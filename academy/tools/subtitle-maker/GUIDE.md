# Build your own tool #1 — Subtitle Maker

**Why:** subtitles make your videos easier to follow, searchable, and usable in Kreyòl, French, Spanish and English. Paid apps do this. You'll build your own in about 3 sessions, and it runs offline in any browser.

**What it does:** you paste your script (one line per subtitle), play your clip, and press the space bar each time a line starts. The tool records the times and downloads a standard `.srt` file that YouTube, Kdenlive and DaVinci Resolve all accept.

## Session 1 — understand the format (30 min)

An `.srt` file is plain text. Each subtitle has a number, a time range and the text, then a blank line:

```
1
00:00:01,200 --> 00:00:03,900
Bonjou! Today we're making a kite.

2
00:00:04,000 --> 00:00:06,500
First, the bamboo needs to bend.
```

Times are `hours:minutes:seconds,milliseconds`.

**Task:** write by hand a 3-line `.srt` for any 10 seconds of your own speech. Open it in a text editor.

## Session 2 — the code (45 min)

Open `starter.html` in a text editor and a browser side by side. It already has the page layout. You will write three functions:

1. `toTimestamp(seconds)` → turns `75.3` into `"00:01:15,300"`.
   *Hint:* hours = `Math.floor(s / 3600)`; pad with `String(n).padStart(2, "0")`.
2. `markLine()` → when you press space, store `video.currentTime` as the start of the next line, and as the end of the previous one.
3. `buildSrt(lines, starts, ends)` → joins everything into the `.srt` text.

Check yourself: the page runs **self-tests** when you click "Run checks". All of them should be green.

## Session 3 — use it for real (30 min)

1. Load your own 30-second practice clip (it never leaves your computer).
2. Paste your script, press **Start**, tap space on each line.
3. Click **Download .srt** and import it into Kdenlive or DaVinci Resolve.
4. Put a screenshot in your portfolio, and write 3 sentences on what you would improve.

**Stretch:** add a "shift all times by ±0.5 s" button. Or read an `.srt` back in and show the lines as a table.

**Later (Phase 3):** Whisper can produce the times automatically; you'll write a converter from Whisper's output into your tool.
