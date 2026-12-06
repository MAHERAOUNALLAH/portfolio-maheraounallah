"""
Turns the avatar "turntable" video (one full 360° turn) into the frames used by the
3D avatar of the hero: background removed, packed into WebP sprite sheets.

Usage (from the repo root):
    pip install rembg pillow numpy
    python scripts/build-avatar-360.py scripts/source/avatar-loop.mp4 [--front 15]

--front N: number of the video frame (1 = first) where the avatar faces the camera.
           It becomes the first image, the one shown at rest. Default: 15 (avatar-loop.mp4).

Needs ffmpeg on the PATH. Writes public/avatar/sheet-0..3.webp and poster.webp, then
prints the frame size to copy into `avatar360` in src/constants/profile.ts.

The video must be one exact turn that loops (last frame + 1 = first frame), with the
camera still and the avatar turning on itself.
"""
import argparse
import os
import subprocess
import tempfile
import warnings

import numpy as np
from PIL import Image

FRAMES = 100        # images kept for 360° (3.6° apart)
COLS, ROWS = 5, 5   # images per sheet -> FRAMES / (COLS*ROWS) sheets
BOTTOM_FADE = 0.16  # share of the bust height that fades out at the bottom
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "avatar")


def extract_frames(video, tmp, front):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, f"{tmp}/f%04d.png"], check=True)
    files = sorted(f for f in os.listdir(tmp) if f.endswith(".png"))
    # keep FRAMES frames evenly spread over the whole turn, starting from the front view
    n = len(files)
    picks = [files[(front - 1 + round(i * n / FRAMES)) % n] for i in range(FRAMES)]
    return [Image.open(f"{tmp}/{f}").convert("RGB") for f in picks]


def cut_out(frames):
    from rembg import new_session, remove

    session = new_session("isnet-general-use")
    out = []
    for i, img in enumerate(frames):
        mask = remove(img, session=session, only_mask=True)
        rgba = np.dstack([np.asarray(img), np.asarray(mask)])
        out.append(rgba)
        print(f"  cut-out {i + 1}/{len(frames)}", end="\r", flush=True)
    print()
    return np.stack(out)  # (N, H, W, 4) uint8


def clean(stack):
    rgb = stack[..., :3].astype(np.float32)
    a = stack[..., 3].astype(np.float32) / 255.0

    # 1. Background plate: the camera does not move, so each pixel's background colour
    #    is the median of that pixel over the frames where it is not covered.
    bg_mask = a < 0.04
    masked = np.where(bg_mask[..., None], rgb, np.nan)
    with warnings.catch_warnings():
        warnings.simplefilter("ignore", RuntimeWarning)  # pixels never uncovered
        plate = np.nanmedian(masked, axis=0)
    plate = np.where(np.isnan(plate), np.nanmean(plate, axis=(0, 1)), plate)

    # 2. Remove the grey background colour that bleeds into soft edges (hair, shoulders).
    a_safe = np.maximum(a, 0.15)[..., None]
    rgb = np.clip(plate[None] + (rgb - plate[None]) / a_safe, 0, 255)

    # 3. Drop faint specks (shadow left-overs).
    a[a < 0.06] = 0

    # 4. Fade the cut at the bottom of the bust so it melts into the glowing base.
    #    The bottom of the bust = lowest solid pixel of the central column (median over frames).
    w = a.shape[2]
    centre = a[:, :, w // 2 - 40 : w // 2 + 40] > 0.5
    bottoms = [np.where(c.any(axis=1))[0].max() for c in centre if c.any()]
    bottom = int(np.median(bottoms))
    top = int(np.where(a.max(axis=(0, 2)) > 0.5)[0].min())
    fade = (bottom - top) * BOTTOM_FADE
    y = np.arange(a.shape[1], dtype=np.float32)
    t = np.clip((bottom - y) / fade, 0, 1)
    a *= (t * t * (3 - 2 * t))[None, :, None]

    # 5. Crop to the area the avatar uses in any frame.
    used = a.max(axis=0) > 0.03
    ys, xs = np.where(used)
    pad = 6
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad, a.shape[1])
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad, a.shape[2])
    out = np.concatenate([rgb, (a * 255)[..., None]], axis=-1).round().astype(np.uint8)
    return out[:, y0:y1, x0:x1]


def pack(stack):
    os.makedirs(OUT_DIR, exist_ok=True)
    n, h, w, _ = stack.shape
    per_sheet = COLS * ROWS
    for s in range(0, n, per_sheet):
        sheet = Image.new("RGBA", (w * COLS, h * ROWS), (0, 0, 0, 0))
        for k, frame in enumerate(stack[s : s + per_sheet]):
            sheet.paste(Image.fromarray(frame, "RGBA"), ((k % COLS) * w, (k // COLS) * h))
        path = os.path.join(OUT_DIR, f"sheet-{s // per_sheet}.webp")
        sheet.save(path, "WEBP", quality=76, alpha_quality=80, method=6)
        print(f"  {path}  {os.path.getsize(path) // 1024} KB")
    poster = os.path.join(OUT_DIR, "poster.webp")
    Image.fromarray(stack[0], "RGBA").save(poster, "WEBP", quality=85, alpha_quality=90, method=6)
    print(f"  {poster}  {os.path.getsize(poster) // 1024} KB")
    return w, h


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("video")
    parser.add_argument("--front", type=int, default=15)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        print("Extracting frames…")
        frames = extract_frames(args.video, tmp, args.front)
    print("Removing the background…")
    stack = clean(cut_out(frames))
    print("Packing sprite sheets…")
    w, h = pack(stack)
    print(f"\nDone. In src/constants/profile.ts set: frames: {FRAMES}, cols: {COLS}, rows: {ROWS}, "
          f"frameWidth: {w}, frameHeight: {h}")
