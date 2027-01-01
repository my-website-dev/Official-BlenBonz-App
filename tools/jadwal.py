import json, os, sys
from datetime import datetime, timedelta, timezone

with open("release.json") as f:
    data = json.load(f)
name, version = os.getenv("APK", "").strip(), os.getenv("VERSI", "").strip()
menit = os.getenv("MENIT")
if not name:  # push biasa: mulai hitung mundur yang belum berjalan
    up = data.get("update")
    if not up or up.get("releaseAt") or not os.path.isfile(up["file"]):
        sys.exit(0)
    name, version, menit = os.path.basename(up["file"]), up["version"], up.get("menit")
path = "apk/" + name
if not os.path.isfile(path):
    sys.exit(f"File {path} tidak ada. Upload dulu ke folder apk/.")
if not version:
    sys.exit("Versi wajib diisi.")

now = datetime.now(timezone(timedelta(hours=7)))
old = data.get("update")
if old and old.get("releaseAt") and datetime.fromisoformat(old["releaseAt"]) <= now:
    data["current"] = {"version": old["version"], "file": old["file"]}
at = now + timedelta(minutes=int(menit or 60))
data["update"] = {"version": version, "file": path, "releaseAt": at.isoformat(timespec="seconds")}
with open("release.json", "w") as f:
    json.dump(data, f, indent=2)
print("Update tampil pada", at)
