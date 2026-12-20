"""캐릭터 원본(종이 배경 사진)에서 배경만 제거해 투명 PNG 로 저장합니다.
- 캐릭터 그림 자체는 수정하지 않습니다(색·비율·선 유지). 가장자리에서 이어진 '배경색' 영역만 투명 처리합니다.
- 실행: python tools/cut_characters.py   (원본은 ../중등수학공식100/ 에서 읽습니다)
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
SRC = HERE.parent.parent / "중등수학공식100"
OUT = HERE.parent / "assets" / "characters"

# (출력 폴더, 출력 이름, 원본 파일, 허용 오차, 자를 영역(left, top, right, bottom) 또는 None)
JOBS = [
    ("main", "idle", "KakaoTalk_20261220_175755265.jpg", 34, None),
    ("girl", "idle", "KakaoTalk_20261220_175755265_02.jpg", 34, None),
    ("dog",  "idle", "KakaoTalk_20261220_175837517.jpg", 34, (360, 400, 800, 780)),   # 머리만(옆 글씨·스티커 제외)
    ("duo",  "idle", "KakaoTalk_20261220_175755265_01.jpg", 40, None),
]


def remove_bg(img: Image.Image, tol: float) -> Image.Image:
    rgb = np.asarray(img.convert("RGB")).astype(np.float32)
    h, w, _ = rgb.shape
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    bg = np.median(border, axis=0)
    cand = np.sqrt(((rgb - bg) ** 2).sum(axis=2)) < tol        # 배경색에 가까운 픽셀

    # 가장자리에서 이어진 후보만 배경으로(내부의 흰 옷·눈 등은 보존) — 배열 이동으로 flood fill
    bgmask = np.zeros((h, w), bool)
    bgmask[0, :] = cand[0, :]; bgmask[-1, :] = cand[-1, :]
    bgmask[:, 0] |= cand[:, 0]; bgmask[:, -1] |= cand[:, -1]
    while True:
        grown = bgmask.copy()
        grown[1:, :] |= bgmask[:-1, :]; grown[:-1, :] |= bgmask[1:, :]
        grown[:, 1:] |= bgmask[:, :-1]; grown[:, :-1] |= bgmask[:, 1:]
        grown &= cand
        if (grown == bgmask).all():
            break
        bgmask = grown

    alpha = Image.fromarray(np.where(bgmask, 0, 255).astype(np.uint8))
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.8))        # 가장자리 부드럽게
    out = img.convert("RGBA")
    out.putalpha(alpha)
    return out


def drop_specks(rgba: Image.Image, min_area: int, largest_only: bool) -> Image.Image:
    """종이 먼지처럼 작은 조각(또는 largest_only 면 본체 외 전부)을 투명 처리. 캐릭터 본체·소품(사과·해)은 유지."""
    a = np.asarray(rgba.getchannel("A"))
    fg = a > 40
    h, w = fg.shape
    label = np.zeros((h, w), np.int32)
    comps = []
    cur = 0
    for y0, x0 in zip(*np.nonzero(fg)):
        if label[y0, x0]:
            continue
        cur += 1
        stack = [(y0, x0)]; label[y0, x0] = cur; pts = []
        while stack:
            y, x = stack.pop(); pts.append((y, x))
            for dy in (-3, -2, -1, 0, 1, 2, 3):          # 3px 이내로 끊긴 선(머리 위 사과 줄기 등)도 같은 덩어리로 봄
                for dx in (-3, -2, -1, 0, 1, 2, 3):
                    yy, xx = y + dy, x + dx
                    if 0 <= yy < h and 0 <= xx < w and fg[yy, xx] and not label[yy, xx]:
                        label[yy, xx] = cur; stack.append((yy, xx))
        comps.append((len(pts), cur))
    if not comps:
        return rgba
    biggest = max(comps)[1]
    keep = {c for n, c in comps if (c == biggest) or (not largest_only and n >= min_area)}
    mask = np.isin(label, list(keep))
    arr = np.asarray(rgba).copy()
    arr[..., 3] = np.where(mask, arr[..., 3], 0)
    return Image.fromarray(arr, "RGBA")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for folder, name, fn, tol, box in JOBS:
        src = SRC / fn
        if not src.exists():
            print("없음:", src); continue
        img = Image.open(src)
        m = 8                                              # 사진 가장자리 선·그림자 제거
        img = img.crop((m, m, img.width - m, img.height - m))
        if box:
            img = img.crop((box[0]-m, box[1]-m, box[2]-m, box[3]-m))
        rgba = remove_bg(img, tol)
        rgba = drop_specks(rgba, min_area=60, largest_only=(folder == "dog"))
        bbox = rgba.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox()
        if bbox:
            pad = 10
            l, t, r, b = bbox
            rgba = rgba.crop((max(0, l - pad), max(0, t - pad), min(rgba.width, r + pad), min(rgba.height, b + pad)))
        if max(rgba.size) > 640:                               # 비율 유지 축소
            s = 640 / max(rgba.size)
            rgba = rgba.resize((round(rgba.width * s), round(rgba.height * s)), Image.LANCZOS)
        d = OUT / folder; d.mkdir(parents=True, exist_ok=True)
        rgba.save(d / f"{name}.png", optimize=True)
        print(f"{folder}/{name}.png  {rgba.size}  <- {fn}")


if __name__ == "__main__":
    main()
