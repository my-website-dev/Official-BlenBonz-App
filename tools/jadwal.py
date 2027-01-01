import json, os, sys
from datetime import datetime, timedelta, timezone

name, version = os.environ["APK"].strip(), os.environ["VERSI"].strip()
path = "apk/" + name
if not os.path.isfile(path):
    sys.exit(f"File {path} tidak ada. Upload dulu ke folder apk/.")
if not version:
    sys.exit("Versi wajib diisi.")

with open("release.json") as f:
    data = json.load(f)
now = datetime.now(timezone(timedelta(hours=7)))
old = data.get("update")
if old and datetime.fromisoformat(old["releaseAt"]) <= now:
    data["current"] = {"version": old["version"], "file": old["file"]}
at = now + timedelta(minutes=int(os.environ["MENIT"] or 60))
data["update"] = {"version": version, "file": path, "releaseAt": at.isoformat(timespec="seconds")}
with open("release.json", "w") as f:
    json.dump(data, f, indent=2)
print("Update tampil pada", at)
