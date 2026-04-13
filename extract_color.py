import sys
from PIL import Image
from collections import Counter

img = Image.open('/Users/clarencegomis/Projets/Clients/VITRO/skanit/public/logo-skanit.png')
img = img.convert('RGB')
colors = img.getcolors(img.size[0] * img.size[1])
# sort by count
colors.sort(reverse=True)
# print top 5 colors
for count, color in colors[:5]:
    hex_color = '#%02x%02x%02x' % color
    print(f"{hex_color}: {count} pixels")
