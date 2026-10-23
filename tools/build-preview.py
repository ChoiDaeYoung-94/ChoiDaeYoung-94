"""Encode a compact motion preview from the authored MP4."""
from pathlib import Path
import os, subprocess
root=Path(__file__).resolve().parent.parent
ff=os.environ.get('QUADD_FFMPEG','ffmpeg')
source=root/'unity/com.quadd.intro/Runtime/Resources/QuadD/QuadDIntro.mp4'
target=root/'brand/quad-d-intro-preview.gif'
subprocess.run([ff,'-y','-i',str(source),'-filter_complex','fps=15,scale=640:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer','-loop','0',str(target)],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
print(target)
