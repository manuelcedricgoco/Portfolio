# How-to videos

Each project's case study has a **How to use** section built from the files in this folder:

```
src/assets/videos/guides/
├── ipmats/
├── sems/
├── bms/
├── mtpms/
└── rbim/     ← add the mobile app walkthroughs here
    ├── 01-enumerator--sign-in.mp4
    ├── 01-enumerator--sign-in-poster.webp   (optional still shown before playing)
    └── 02-add-a-household.mp4
```

- **Order:** files are sorted by name, so number them `01-`, `02-` …
- **Title:** built from the file name; a double dash becomes a colon
  (`02-admin--verify-and-monitor-survival.mp4` → "Admin: verify and monitor survival").
- **Format:** H.264 MP4 without audio keeps files small, for example
  `ffmpeg -i in.mov -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an out.mp4`.
  Phone recordings (portrait) are fine; the player letterboxes them.
- **Privacy:** record with demo accounts and sample data only.

No code changes are needed: new files show up on the next build.
