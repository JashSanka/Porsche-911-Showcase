import os
import shutil
import glob

source_dir = "../porsche frames"
dest_dir = "public/images/porsche-911-sequence"

# Ensure destination directory exists
os.makedirs(dest_dir, exist_ok=True)

# Get all jpg files
files = sorted(glob.glob(os.path.join(source_dir, "*.jpg")))

print(f"Found {len(files)} images in {source_dir}")

for i, file_path in enumerate(files):
    new_filename = f"{i + 1}.jpg"
    dest_path = os.path.join(dest_dir, new_filename)
    shutil.copy(file_path, dest_path)

print(f"Copied and renamed {len(files)} images to {dest_dir}")
