"""
Compresse les photos de public/photos/ pour le web (en place).

Usage :  python scripts/optimize-photos.py
- redimensionne à 1200 px de large maximum
- ré-encode en JPEG qualité 80, progressif, sans métadonnées EXIF (GPS, etc.)
- accepte .jpg/.jpeg/.png/.webp/.heic(si pillow-heif installé) et écrit <nom>.jpg

Noms attendus par le site : enfance, ferme, mer, batterie, hackathon, pitch (.jpg)
"""
from pathlib import Path

from PIL import Image, ImageOps

PHOTOS = Path(__file__).resolve().parent.parent / "public" / "photos"
MAX_WIDTH = 1200

for src in sorted(PHOTOS.iterdir()):
    if src.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp", ".heic"}:
        continue
    before = src.stat().st_size
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        if im.width > MAX_WIDTH:
            im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
        dst = src.with_suffix(".jpg")
        im.save(dst, "JPEG", quality=80, optimize=True, progressive=True)
    if dst != src:
        src.unlink()
    print(f"{dst.name}: {before // 1024} Ko -> {dst.stat().st_size // 1024} Ko")
