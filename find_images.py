import os

desktop = r"c:\Users\User\Desktop"
image_extensions = ('.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp')

found = []
for root, dirs, files in os.walk(desktop):
    # Skip some heavy or system dirs to make it fast
    if any(p in root.lower() for p in ['libs', 'tcl', 'scripts', 'sayt ai', 'pycharm', 'appdata', '.git', 'node_modules']):
        continue
    for file in files:
        if file.lower().endswith(image_extensions):
            found.append(os.path.join(root, file))

for path in found:
    print(path, os.path.getsize(path))
