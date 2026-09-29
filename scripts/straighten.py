"""Straighten and tidy source photos before scripts/build-media.mjs crops them.

Phone photos from site lean: the camera is tilted down or rolled, so walls and
cabinet edges converge. This finds the near-vertical edges in each photo,
estimates where they meet (the vertical vanishing point) and applies the
homography that makes them parallel again, the "upright" correction a
photographer would do in post. It also removes small stray objects (a carton on
the floor, a decoration on the ceiling) by filling from the wall around them,
and nothing else: the built work is never retouched.

Writes masters to Archive/Straightened/<name>.jpg, which media.config.mjs reads.

    python3 -m venv .venv && .venv/bin/pip install opencv-python-headless numpy
    .venv/bin/python scripts/straighten.py            # all jobs
    .venv/bin/python scripts/straighten.py lotus      # jobs whose name contains "lotus"
"""

import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "Archive" / "Straightened"
WA = "Archive/WhatsApp Image 2026-09-20 at "
BW = "Archive/InstaReels/BestWork"

# strength: share of the measured lean to correct (1 = fully parallel verticals).
# clean: boxes to fill, as fractions of the source (x, y, w, h).
# rotate: extra roll in degrees after the upright correction (positive = counter-clockwise).
JOBS = [
    {"name": "lotus-jaali", "src": f"{WA}19.22.43 (1).jpeg"},
    {"name": "arch-screens", "src": f"{WA}19.22.47.jpeg", "clean": [(0.354, 0.596, 0.097, 0.092)]},
    {"name": "wood-portal", "src": f"{WA}19.22.23 (2).jpeg"},
    {"name": "champagne-kitchen", "src": f"{WA}19.22.32.jpeg", "clean": [(0.64, 0.143, 0.055, 0.06)]},
    {"name": "champagne-wardrobe", "src": f"{WA}19.22.24.jpeg"},
    {"name": "backlit-pooja", "src": f"{WA}19.22.32 (3).jpeg"},
    {"name": "mint-kitchen", "src": f"{WA}19.22.21.jpeg", "clean": [(0.205, 0.555, 0.19, 0.06)]},
    {"name": "wall-mouldings", "src": f"{WA}19.22.52 (1).jpeg"},
    # Reel frames: full 720x1280 frames, so build-media's badge margin still applies.
    {"name": "wardrobe-wall", "src": f"{BW}/Video-21919.mp4", "t": 0.2},
    # A ceiling seen from below: rectify the medallion itself to a square
    # (corners TL, TR, BL, BR of its dark outer frame, in frame pixels).
    {"name": "ceiling-medallion", "src": f"{BW}/Video-58284.mp4", "t": 45,
     "rectify": {"quad": [(175, 83.5), (466.5, 86), (214, 294), (450, 298)], "size": 600, "margin": 0.1}},
]


def load(job):
    src = ROOT / job["src"]
    if "t" in job:
        png = subprocess.run(
            ["ffmpeg", "-v", "error", "-ss", str(job["t"]), "-i", str(src), "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"],
            check=True, capture_output=True,
        ).stdout
        return cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_COLOR)
    # IMREAD_COLOR applies the EXIF orientation.
    return cv2.imread(str(src), cv2.IMREAD_COLOR)


def near_vertical_segments(img):
    h, w = img.shape[:2]
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(cv2.GaussianBlur(gray, (5, 5), 0), 40, 120)
    # Probabilistic Hough samples edge points at random: seed it so a rerun
    # gives the same correction.
    cv2.setRNGSeed(7)
    segs = cv2.HoughLinesP(edges, 1, np.pi / 720, threshold=80, minLineLength=int(h * 0.08), maxLineGap=int(h * 0.01))
    out = []
    for x1, y1, x2, y2 in (segs.reshape(-1, 4) if segs is not None else []):
        if y2 < y1:
            x1, y1, x2, y2 = x2, y2, x1, y1
        dy, dx = y2 - y1, x2 - x1
        if dy == 0 or abs(dx / dy) > np.tan(np.radians(12)):
            continue
        # Skip the frame border and badges hugging the image edge.
        if min(x1, x2) < w * 0.01 or max(x1, x2) > w * 0.99:
            continue
        out.append((x1, y1, x2, y2, np.hypot(dx, dy)))
    return np.array(out, dtype=np.float64)


def vanishing_point(segs):
    """Least-squares point closest to every segment's line, weighted by length.
    Iterates twice, dropping the lines that disagree most (doors ajar, reflections)."""
    keep = np.ones(len(segs), bool)
    vp = None
    for _ in range(3):
        s = segs[keep]
        a = s[:, 3] - s[:, 1]
        b = s[:, 0] - s[:, 2]
        c = s[:, 2] * s[:, 1] - s[:, 0] * s[:, 3]
        n = np.hypot(a, b)
        a, b, c = a / n, b / n, c / n
        wgt = s[:, 4]
        A = np.stack([a, b], 1) * wgt[:, None]
        vp, *_ = np.linalg.lstsq(A, -c * wgt, rcond=None)
        # Residual as an angle: how far each line's direction is from pointing at vp.
        mid = np.stack([(s[:, 0] + s[:, 2]) / 2, (s[:, 1] + s[:, 3]) / 2], 1)
        to_vp = vp - mid
        ang_seg = np.arctan2(s[:, 2] - s[:, 0], s[:, 3] - s[:, 1])
        ang_vp = np.arctan2(to_vp[:, 0], to_vp[:, 1])
        err = np.abs(np.angle(np.exp(1j * 2 * (ang_seg - ang_vp)))) / 2
        idx = np.where(keep)[0]
        cut = np.percentile(err, 75)
        keep[idx[err > max(cut, np.radians(0.4))]] = False
    return vp


def upright(img, strength=1.0, detect=None):
    h, w = img.shape[:2]
    segs = near_vertical_segments(img if detect is None else detect)
    if len(segs) < 4:
        print("  too few vertical edges, left as is")
        return img, np.eye(3)
    vx, vy = vanishing_point(segs)
    # Two lines through the vanishing point, at a quarter and three quarters of
    # the width on the centre row, are sent to true verticals.
    yc, yt, yb = h / 2, h * 0.15, h * 0.85
    src, dst = [], []
    for xc in (w * 0.25, w * 0.75):
        for y in (yt, yb):
            x = xc + (vx - xc) * (y - yc) / (vy - yc)
            src.append((x, y))
            dst.append((xc + (x - xc) * (1 - strength), y))
    H = cv2.getPerspectiveTransform(np.float32(src), np.float32(dst))
    lean = np.degrees(np.arctan2(vx - w / 2, vy - h / 2))
    print(f"  {len(segs)} edges, vanishing point ({vx:.0f}, {vy:.0f}), lean {lean:+.2f} deg")
    return cv2.warpPerspective(img, H, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT), H


def valid_crop(img, H):
    """Largest centred axis-aligned box that holds no empty (warped-in) pixels."""
    h, w = img.shape[:2]
    mask = cv2.warpPerspective(np.full((h, w), 255, np.uint8), H, (w, h), flags=cv2.INTER_NEAREST)
    left, right, top, bottom = 0, w, 0, h
    for _ in range(400):
        box = mask[top:bottom, left:right]
        if box.min() == 255:
            break
        # Shrink the side with the most empty pixels.
        sides = {
            "l": (box[:, :2] == 0).sum(),
            "r": (box[:, -2:] == 0).sum(),
            "t": (box[:2, :] == 0).sum(),
            "b": (box[-2:, :] == 0).sum(),
        }
        side = max(sides, key=sides.get)
        step = max(2, int(min(w, h) * 0.004))
        if side == "l":
            left += step
        elif side == "r":
            right -= step
        elif side == "t":
            top += step
        else:
            bottom -= step
    return img[top:bottom, left:right]


def rectify(img, quad, size, margin):
    """Map a planar quad (a square in the room) to a square, with a margin of
    the surface around it."""
    m = size * margin
    dst = [(m, m), (m + size, m), (m, m + size), (m + size, m + size)]
    H = cv2.getPerspectiveTransform(np.float32(quad), np.float32(dst))
    side = int(size + 2 * m)
    return cv2.warpPerspective(img, H, (side, side), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)


def clean(img, boxes):
    """Fill each box row by row, interpolating between the pixels just left and
    right of it. Walls and floors vary mostly top to bottom, so skirting lines
    and floor edges stay straight where a generic inpaint would smear them."""
    img = img.copy()
    h, w = img.shape[:2]
    for x, y, bw, bh in boxes:
        x0, x1 = int(x * w), int((x + bw) * w)
        y0, y1 = int(y * h), int((y + bh) * h)
        left = img[y0:y1, max(0, x0 - 4):x0].astype(np.float32).mean(1)
        right = img[y0:y1, x1:min(w, x1 + 4)].astype(np.float32).mean(1)
        t = np.linspace(0, 1, x1 - x0, dtype=np.float32)[None, :, None]
        fill = left[:, None, :] * (1 - t) + right[:, None, :] * t
        # Keep a little of the sensor grain so the patch does not read as flat.
        noise = np.random.default_rng(0).normal(0, 1.6, fill.shape).astype(np.float32)
        img[y0:y1, x0:x1] = np.clip(fill + noise, 0, 255).astype(np.uint8)
        # Soften the seam.
        pad = 3
        ya, yb, xa, xb = max(0, y0 - pad), min(h, y1 + pad), max(0, x0 - pad), min(w, x1 + pad)
        img[ya:yb, xa:xb] = cv2.GaussianBlur(img[ya:yb, xa:xb], (5, 5), 0)
    return img


def main():
    pick = sys.argv[1] if len(sys.argv) > 1 else ""
    OUT.mkdir(parents=True, exist_ok=True)
    for job in JOBS:
        if pick not in job["name"]:
            continue
        print(job["name"])
        img = load(job)
        original = img
        if job.get("clean"):
            img = clean(img, job["clean"])
        if job.get("rectify"):
            img = rectify(img, **job["rectify"])
            cv2.imwrite(str(OUT / f"{job['name']}.jpg"), img, [cv2.IMWRITE_JPEG_QUALITY, 95])
            print(f"  rectified -> {img.shape[1]}x{img.shape[0]}")
            continue
        img, H = upright(img, job.get("strength", 1.0), detect=original)
        if job.get("rotate"):
            h, w = img.shape[:2]
            R = cv2.getRotationMatrix2D((w / 2, h / 2), job["rotate"], 1.0)
            img = cv2.warpAffine(img, R, (w, h), flags=cv2.INTER_CUBIC)
            H = np.vstack([R, [0, 0, 1]]) @ H
        img = valid_crop(img, H)
        cv2.imwrite(str(OUT / f"{job['name']}.jpg"), img, [cv2.IMWRITE_JPEG_QUALITY, 95])
        print(f"  -> {img.shape[1]}x{img.shape[0]}")


if __name__ == "__main__":
    main()
