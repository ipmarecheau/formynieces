#!/bin/bash
# Portrait (phone) child reel: record the real app on a 9:16 touch viewport, then assemble,
# narrate and encode public/reels/child-reel-mobile.{mp4,webm} + child-reel-mobile-poster.webp.
#
#   REEL_WORK   scratch dir for frames/audio (default scripts/reels/out/mobile, gitignored)
#   FFMPEG_DIR  dir holding a full static ffmpeg + ffprobe (johnvansickle build; Playwright's has no filters)
#   PIPER_VOICE path to en_US-amy-medium.onnx (+ .onnx.json beside it)
#
# Note: Smooth's morning briefing shows once per child per day. If a take has no briefing,
# the recorder warns; re-run on another day.
set -e
cd "$(dirname "$0")/../.."
export REEL_WORK="${REEL_WORK:-$PWD/scripts/reels/out/mobile}"
export PATH="${FFMPEG_DIR:+$FFMPEG_DIR:}$PATH"
: "${PIPER_VOICE:?set PIPER_VOICE to the en_US-amy-medium.onnx path}"
mkdir -p "$REEL_WORK"
node scripts/reels/record-child-reel-mobile.mjs
node scripts/reels/build-child-reel-mobile.mjs
echo "PIPELINE DONE"
