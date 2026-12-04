"""Gera src/config/photoMeta.ts (largura, altura e blur) para todas as fotos de public/photos.
Uso: python3 scripts/gen_photo_meta.py   (requer: pip install pillow)
Rode de novo sempre que adicionar uma foto nova."""
from PIL import Image
import base64, io, json, glob, os
out = {}
for f in sorted(glob.glob('public/photos/*.*')):
    if not f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
        continue
    im = Image.open(f).convert('RGB')
    b = im.copy(); b.thumbnail((12, 12))
    buf = io.BytesIO(); b.save(buf, 'JPEG', quality=60)
    out[os.path.basename(f)] = dict(w=im.size[0], h=im.size[1],
        blur='data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode())
with open('src/config/photoMeta.ts', 'w') as fh:
    fh.write('// Gerado por scripts/gen_photo_meta.py — não editar manualmente.\n')
    fh.write('export const photoMeta: Record<string, { w: number; h: number; blur: string }> = ' + json.dumps(out, indent=2) + ';\n')
print(len(out), 'fotos')
