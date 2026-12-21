# Contact sheets: python qa/sheet.py <dir> <glob> <cols> <cellwidth>
import sys, glob, math
from PIL import Image
d, pat, cols, cw = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
files = sorted(glob.glob(f"{d}/{pat}"))
per = cols * 2
for k in range(0, len(files), per):
    ims = [Image.open(f) for f in files[k:k + per]]
    ch = int(ims[0].height * cw / ims[0].width)
    rows = math.ceil(len(ims) / cols)
    sheet = Image.new("RGB", (cols * cw + (cols - 1) * 8, rows * ch + (rows - 1) * 8), "white")
    for i, im in enumerate(ims):
        sheet.paste(im.resize((cw, ch)), ((i % cols) * (cw + 8), (i // cols) * (ch + 8)))
    out = f"{d}/sheet-{pat.replace('*','').replace('.png','')}-{k // per}.png"
    sheet.save(out)
    print(out)
