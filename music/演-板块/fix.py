#!/usr/bin/env python3
"""Post-build: rename index.html → 舞台时光.html and copy images."""
import os, shutil

dist = os.path.dirname(os.path.abspath(__file__)) + '/dist'
src = os.path.dirname(dist) + '/public/images'
dst = dist + '/images'

# Copy images to dist
if os.path.isdir(src):
    os.makedirs(dst, exist_ok=True)
    for f in os.listdir(src):
        shutil.copy2(os.path.join(src, f), os.path.join(dst, f))

# 保留 dist/index.html，不再改名；发布时由 build.sh 复制到 ../../stage/
new = os.path.join(dist, 'index.html')

# 注入自托管字体的样式表（绝对路径，避免深层目录下 ../../ 指错）
FONT_LINK = '<link rel="stylesheet" href="/fonts/fonts.css">'
if os.path.exists(new):
    with open(new, encoding='utf-8') as f:
        html = f.read()
    if 'fonts/fonts.css' not in html:
        i = html.lower().rfind('</head>')
        html = (html[:i] + FONT_LINK + '\n' + html[i:]) if i != -1 else (FONT_LINK + html)
        with open(new, 'w', encoding='utf-8', newline='') as f:
            f.write(html)
        print('   + 已注入 /fonts/fonts.css')

print(f"✅ Done: {new}")
