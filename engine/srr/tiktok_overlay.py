"""Overlay TikTok (konsep baru 20 Dis 2026): handle @asyrafmazaofficial lembut + pill "JOIN WEBINAR HUJUNG BULAN INI" di bahagian bawah.
Guna: python3 tiktok_overlay.py <masuk.mp4> <keluar.mp4>   (untuk video stok IG lama sebelum naik TikTok)"""
import os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *
from PIL import Image, ImageDraw

PNG = "/tmp/srr/tiktok_overlay.png"


def make_png():
    im = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im, "RGBA")
    # bayang lembut supaya terbaca atas latar terang atau gelap
    d.rounded_rectangle([200 * S, 1596 * S, 880 * S, 1744 * S], 40 * S, fill=(12, 12, 13, 110))
    footer(d)
    im.resize((W, H), Image.LANCZOS).save(PNG)


if __name__ == "__main__":
    os.makedirs("/tmp/srr", exist_ok=True)
    make_png()
    src, out = sys.argv[1], sys.argv[2]
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-i", PNG, "-filter_complex",
                    "[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,setsar=1[b];[b][1:v]overlay=0:0,format=yuv420p",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-c:a", "copy", "-movflags", "+faststart", out], check=True)
    print("ok", out)
