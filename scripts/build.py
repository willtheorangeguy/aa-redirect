"""Package the WebExtension for Chrome, Edge, and Firefox."""

import argparse
import json
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tag", default="", help="Require this tag to match the manifest version.")
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[1]
    manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
    version = manifest["version"]
    if not re.fullmatch(r"(0|[1-9][0-9]*)(\.(0|[1-9][0-9]*)){2}", version):
        parser.error("manifest version must have the form major.minor.patch")
    if args.tag and args.tag != f"v{version}":
        parser.error(f"tag {args.tag!r} does not match manifest version {version}")

    assets = sorted({
        path
        for script in manifest["content_scripts"]
        for kind in ("js", "css")
        for path in script.get(kind, [])
    })
    destination = root / "dist"
    destination.mkdir(exist_ok=True)

    for browser in ("chrome", "edge", "firefox"):
        browser_manifest = manifest.copy()
        if browser != "firefox":
            browser_manifest.pop("browser_specific_settings", None)
        archive = destination / f"aa-redirect-{browser}-{version}.zip"
        with ZipFile(archive, "w", compression=ZIP_DEFLATED) as bundle:
            bundle.writestr("manifest.json", json.dumps(browser_manifest, ensure_ascii=False, indent=2) + "\n")
            for asset in assets:
                bundle.write(root / asset, asset)
        print(archive.relative_to(root))


if __name__ == "__main__":
    main()
