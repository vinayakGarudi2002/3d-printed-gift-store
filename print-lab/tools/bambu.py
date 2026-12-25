#!/usr/bin/env python3
"""Check a print file with the real Bambu Studio, without a screen.

  python3 print-lab/tools/bambu.py check FILE          slice a .3mf, or every .3mf inside a .zip, and print layers, pauses, weight, time
  python3 print-lab/tools/bambu.py fix FILE            write the full A1 mini settings into the .3mf (also inside a .zip), in place

"check" opens the file as it is, like the person who prints it. It never changes FILE. It exits with 1 if anything fails.
Needs flatpak, xvfb-run and com.bambulab.BambuStudio. See AGENT_HANDOVER.md, section "3D print tools on this VM".
"""
import io, json, os, re, subprocess, sys, tempfile, zipfile

APP = "com.bambulab.BambuStudio"
PROFILES = os.path.expanduser(f"~/.local/share/flatpak/app/{APP}/current/active/files/share/BambuStudio/profiles/BBL")
CONFIG = "Metadata/project_settings.config"
META = {"name", "type", "from", "instantiation", "setting_id", "inherits", "include", "description", "version",
        "compatible_printers", "compatible_printers_condition", "compatible_prints", "compatible_prints_condition"}


def preset(kind, name):
    """One system preset with everything it inherits."""
    d = json.load(open(f"{PROFILES}/{kind}/{name}.json"))
    out = preset(kind, d["inherits"]) if d.get("inherits") else {}
    for part in d.get("include", []):
        out.update(json.load(open(f"{PROFILES}/{kind}/{part}.json")))
    out.update(d)
    return out


def bambu(work, *args):
    """Run Bambu Studio without a screen or network. Returns its exit code. The log is work/log.txt."""
    with open(f"{work}/log.txt", "w") as log:
        return subprocess.run(["nice", "-n", "15", "timeout", "300", "xvfb-run", "-a", "flatpak", "run", "--user", "--unshare=network", APP,
                               "--debug", "2", *args, "--slice", "0", "--outputdir", work, "--export-3mf", "out.gcode.3mf", f"{work}/in.3mf"],
                              stdout=log, stderr=subprocess.STDOUT).returncode


def workdir():
    return tempfile.TemporaryDirectory(dir=os.path.expanduser("~"), prefix=".bambu-")     # flatpak sees the home folder, not /tmp


def full_settings(data, old):
    """Slice once with the system presets plus the project's own values, and return the complete settings Bambu Studio writes."""
    names = dict(machine=old["printer_settings_id"], process=old["print_settings_id"], filament=old["filament_settings_id"][0])
    changed = []
    with workdir() as work:
        for kind, name in names.items():
            p = preset(kind, name)
            for key, value in old.items():
                if key == "sparse_infill_pattern" and value == "rectilinear":
                    value = "zig-zag"                           # Bambu Studio's own name for rectilinear infill
                if key in p and key not in META and not key.endswith("_settings_id"):
                    value = [value] * len(p[key]) if isinstance(p[key], list) and not isinstance(value, list) else value
                    if p[key] != value and kind == "process":
                        changed.append(key)
                    p[key] = value
            p.pop("inherits", None), p.pop("include", None)
            p["from"] = "system"
            json.dump(p, open(f"{work}/{kind}.json", "w"))
        open(f"{work}/in.3mf", "wb").write(data)
        code = bambu(work, "--load-settings", f"{work}/machine.json;{work}/process.json", "--load-filaments", f"{work}/filament.json",
                     "--curr-bed-type", old["curr_bed_type"])
        if code:
            sys.exit(f"Bambu Studio exit code {code}\n" + open(f"{work}/log.txt", errors="replace").read()[-1500:])
        with zipfile.ZipFile(f"{work}/out.gcode.3mf") as z:
            new = json.loads(z.read(CONFIG))
    new.update(printer_settings_id=names["machine"], print_settings_id=names["process"], filament_settings_id=[names["filament"]],
               filament_colour=old["filament_colour"], different_settings_to_system=[";".join(sorted(changed)), "", ""])
    return new


def rewrite(data, change):
    """Copy a zip, with change(name, bytes) applied to every entry."""
    out = io.BytesIO()
    with zipfile.ZipFile(io.BytesIO(data)) as src, zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as dst:
        for item in src.infolist():
            dst.writestr(item, change(item.filename, src.read(item)), zipfile.ZIP_DEFLATED)
    return out.getvalue()


def fix_3mf(data):
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        new = json.dumps(full_settings(data, json.loads(z.read(CONFIG))), indent=2).encode()
    return rewrite(data, lambda n, b: new if n == CONFIG else b)


def fix_entry(name, data):
    if name.endswith(".3mf"):
        return fix_3mf(data)
    if name.endswith(".json") and b'"rectilinear"' in data:
        return re.sub(rb'("sparse_infill_pattern"\s*:\s*)"rectilinear"', rb'\1"zig-zag"', data)
    return data


def check(name, data):
    with workdir() as work:
        open(f"{work}/in.3mf", "wb").write(data)
        code = bambu(work)
        text = open(f"{work}/log.txt", errors="replace").read()
        print(f"== {name}\n   Bambu Studio exit code: {code}")
        if code:
            print("   " + "\n   ".join(text.splitlines()[-6:]))
            return False
        result = json.load(open(f"{work}/result.json"))
        with zipfile.ZipFile(f"{work}/out.gcode.3mf") as z:
            for plate in sorted(n for n in z.namelist() if n.endswith(".gcode")):
                g = z.read(plate).decode()
                body = g[g.index("; EXECUTABLE_BLOCK_START"):] if "; EXECUTABLE_BLOCK_START" in g else g
                z_all = [float(v) for v in re.findall(r"^; Z_HEIGHT: ([\d.]+)", body, re.M)]
                stops = []
                for m in re.finditer(r"^; PAUSE_PRINTING", body, re.M):
                    before = body[:m.start()]
                    last = before[before.rfind("; Z_HEIGHT:"):]
                    started = bool(re.search(r"^; FEATURE:", last, re.M) and re.search(r"^G[123] [^;\n]*E(?!-)", last[last.find("; FEATURE:"):], re.M))
                    n = len(re.findall(r"^; Z_HEIGHT:", before, re.M))
                    stops.append(f"{'inside' if started else 'before'} layer {n} ({z_all[n - 1]:.2f} mm)")
                info = dict(re.findall(r"^; (total estimated time|total filament weight \[g\] )\s*: (.+)$", g.replace("; model printing time", "\n; model printing time").replace("; total estimated", "\n; total estimated"), re.M))
                print(f"   {plate}: {len(z_all)} layers, top {max(z_all):.2f} mm, pauses: {stops or 'none'}")
                print("   " + ", ".join(f"{k.strip()}: {v}" for k, v in info.items()))
        print("   result:", result["error_string"])
        return True


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in ("check", "fix"):
        sys.exit(__doc__)
    action, path = sys.argv[1:]
    data = open(path, "rb").read()
    if action == "fix":
        new = rewrite(data, fix_entry) if path.endswith(".zip") else fix_3mf(data)
        open(path, "wb").write(new)
        print("fixed", path)
        return
    if path.endswith(".zip"):
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            files = [(n, z.read(n)) for n in z.namelist() if n.endswith(".3mf")]
    else:
        files = [(os.path.basename(path), data)]
    sys.exit(0 if files and all([check(n, d) for n, d in files]) else 1)


main()
