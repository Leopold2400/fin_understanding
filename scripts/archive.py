"""Assemble the tested files locally. No upload or deployment."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

version = json.loads(Path("package.json").read_text())["version"]
out = Path("release")
out.mkdir(exist_ok=True)
site = Path("dist")
offline = Path("Academy.html").read_bytes()
hosted = (site / "index.html").read_bytes()
if offline.split(b"</head>", 1)[-1] != hosted.split(b"</head>", 1)[-1]:
    raise SystemExit("Build both editions together before archiving.")
manifest = json.loads((site / "manifest.webmanifest").read_text())
assets = ["index.html", "manifest.webmanifest", "sw.js", ".nojekyll"]
assets.extend(icon["src"] for icon in manifest["icons"])
if sorted(assets) != sorted(f.name for f in site.iterdir()):
    raise SystemExit("Unexpected files in dist. Check the hosted package.")
files = {name: (site / name).read_bytes() for name in assets}
prefix = "Academy-" + version
archive = out / (prefix + "-site.zip")
with ZipFile(archive, "w") as bundle:
    for name in sorted(files):
        entry = ZipInfo(name)
        entry.compress_type = ZIP_DEFLATED
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry, files[name])
with ZipFile(archive) as bundle:
    if bundle.testzip() is not None or any(bundle.read(k) != v for k, v in files.items()):
        raise SystemExit("Archive failed verification.")
single = out / "Academy.html"
single.write_bytes(offline)
sums = out / "SHA256SUMS"
sums.write_text("".join(
    f"{hashlib.sha256(f.read_bytes()).hexdigest()}  {f.name}\n"
    for f in (single, archive)
))
print("Verified local packages in release/")
