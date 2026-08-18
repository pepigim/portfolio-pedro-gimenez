from PIL import Image, ImageDraw, ImageFont

SIZE = 512
img = Image.new("RGB", (SIZE, SIZE), "#0a0b0f")
draw = ImageDraw.Draw(img)

# Rounded-square gradient background (teal -> purple), matching the site's accent colors
start = (45, 212, 191)  # #2dd4bf
end = (139, 123, 255)   # #8b7bff

for y in range(SIZE):
    t = y / SIZE
    r = int(start[0] + (end[0] - start[0]) * t)
    g = int(start[1] + (end[1] - start[1]) * t)
    b = int(start[2] + (end[2] - start[2]) * t)
    draw.line([(0, y), (SIZE, y)], fill=(r, g, b))

mask = Image.new("L", (SIZE, SIZE), 0)
mask_draw = ImageDraw.Draw(mask)
radius = 110
mask_draw.rounded_rectangle([(0, 0), (SIZE, SIZE)], radius=radius, fill=255)

bg = Image.new("RGB", (SIZE, SIZE), "#0a0b0f")
bg.paste(img, (0, 0), mask)

draw = ImageDraw.Draw(bg)
text = "PG"
font = None
for path in [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
]:
    try:
        font = ImageFont.truetype(path, 240)
        break
    except Exception:
        continue
if font is None:
    font = ImageFont.load_default()

bbox = draw.textbbox((0, 0), text, font=font)
tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
draw.text(
    ((SIZE - tw) / 2 - bbox[0], (SIZE - th) / 2 - bbox[1]),
    text,
    font=font,
    fill="#06110f",
)

bg.save("src/app/icon.png")
print("done", bg.size)
