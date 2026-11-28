"""Audit the existing Huanglujing web copies against the supplied project images.

Read-only for artwork. Writes a source manifest to tmp/huanglujing-review.
Run with the existing Python + Pillow environment; no installation is required.
"""
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageStat

SITE = Path(__file__).resolve().parents[1]
SOURCE = SITE.parent / '黄鹿井村文旅'
WEB = SITE / 'public/portfolio/huanglujing'
REVIEW = SITE / 'tmp/huanglujing-review'
Image.MAX_IMAGE_PIXELS = 200_000_000


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def thumbnail(path):
    with Image.open(path) as image:
        size = image.size
        small = image.convert('RGB').resize((64, 64), Image.Resampling.LANCZOS)
    return size, small


def main():
    candidates = []
    sources = list((SOURCE / 'A展板').rglob('*.png')) + [
        SOURCE / 'output/.huanglujing-booklet-qa/watercolor-plan.png',
        SOURCE / 'output/.pdf-work-20261120/deck-elevation.jpg',
        SOURCE / 'output/.pdf-work-20261120/deck-site.jpg',
    ]
    for path in sorted(sources):
        # The final submission directory duplicates the two board exports.
        if '曹硕，文旅' in path.parts:
            continue
        size, small = thumbnail(path)
        candidates.append((path, size, small))

    files = []
    for full in sorted(WEB.rglob('*.full.webp')):
        size, small = thumbnail(full)
        matches = []
        for original, source_size, source_small in candidates:
            if source_size != size:
                continue
            error = sum(ImageStat.Stat(ImageChops.difference(small, source_small)).mean) / 3
            matches.append((error, original))
        if not matches:
            raise ValueError(f'No source with matching dimensions: {full.name}')
        error, original = min(matches, key=lambda match: match[0])
        if error > 3:
            raise ValueError(f'Unverified visual match: {full.name}, error {error:.3f}')
        preview = full.with_name(full.name.replace('.full.webp', '.preview.webp'))
        preview_size, _ = thumbnail(preview)
        if abs(preview_size[0] / preview_size[1] - size[0] / size[1]) > .01:
            raise ValueError(f'Preview aspect ratio changed: {preview}')
        files.append({
            'source': original.relative_to(SOURCE).as_posix(),
            'sourceSha256': digest(original),
            'full': full.relative_to(SITE / 'public').as_posix(),
            'fullSha256': digest(full),
            'width': size[0], 'height': size[1],
            'previewWidth': preview_size[0], 'previewHeight': preview_size[1],
            'thumbnailMeanError': round(error, 4),
        })
    source_pdf = SOURCE / 'output/pdf/倚崖寻境-设计说明.pdf'
    web_pdf = WEB / 'documents/design-statement.pdf'
    if digest(source_pdf) != digest(web_pdf):
        raise ValueError('Design statement copy differs from source')
    REVIEW.mkdir(parents=True, exist_ok=True)
    (REVIEW / 'asset-manifest.json').write_text(json.dumps({
        'sourceRoot': str(SOURCE), 'files': files,
        'pdf': {'source': str(source_pdf.relative_to(SOURCE)), 'sha256': digest(web_pdf)},
    }, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'PASS: {len(files)} image pairs matched source dimensions and content; PDF SHA-256 matches.')


if __name__ == '__main__':
    main()
