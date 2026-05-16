# Recording Hera Demo Videos

Use short, polished recordings from the actual Hera prototype embedded at `website/public/prototype/index.html`.

## Recommended Clips

- Mood check-in: `website/public/demo/mood-checkin.mp4`
- EPDS-style wellbeing screening: `website/public/demo/epds-screening.mp4`
- Community support: `website/public/demo/community-support.mp4`
- Mentor matching: `website/public/demo/mentor-matching.mp4`
- Nearby support: `website/public/demo/nearby-support.mp4`

## Suggested Process

1. Run the website locally with `npm run dev`.
2. Open `/product` and use the live Hera app demo iframe.
3. Record 10-20 seconds for one flow at a time.
4. Keep the flow focused: one action, one confirmation, no private data.
5. Export as MP4.
6. Use a 9:16 phone recording for product cards, or a clean 16:9 crop for wider website demos.
7. Compress the file before committing. Aim for under 5 MB per clip when possible.

## Compression

Example with ffmpeg:

```bash
ffmpeg -i input.mov -vf "scale=900:-2" -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 96k website/public/demo/mood-checkin.mp4
```

## Website Behavior

No demo MP4 files are currently present. The Product page uses compact animated cards plus the live prototype iframe until real clips are recorded and saved with the filenames above.
