# Aayam agent handover

Read AGENTS.md first. Work from /home/ubuntu/side-hustle/3d-printing on this VM. The shared checkout may be in use. Confirm the requested release before writing or publishing. A GitHub push and a Cloudflare Pages publish are separate operations.

## Two kinds of work here

| Work | Folder | Read |
|---|---|---|
| Website: storefront, Cloudflare, Supabase | `src/`, `public/`, `supabase/` | The rest of this guide, from "Start here" to "Supabase on this VM" |
| 3D prints: designs, tests, print files | `print-lab/` | [3D print work](#3d-print-work) and [3D print tools on this VM](#3d-print-tools-on-this-vm) below, then [`print-lab/README.md`](print-lab/README.md) |

## Start here

At the 2026-12-23 handoff, GitHub fresh-start contained 8a35bcc (sign-in product name and cleanup). Cloudflare production still reported 36f3ee2. The guide commit follows the sign-in change. Treat these as historical observations. Inspect the current branch and live deployment before retrying. If the requested change is already on GitHub, skip the push. If a later commit includes it, review the intervening diff before publishing.

| Resource | Location |
|---|---|
| GitHub | https://github.com/vinayakGarudi2002/3d-printed-gift-store · origin · fresh-start |
| Production | https://aayam-aia.pages.dev/ · /#circle · /#cards |
| Cloudflare | Pages project aayam-aia · direct upload · production branch fresh-start |
| Legacy address | https://kissa-aia.pages.dev/ · project kissa runs the redirect. Keep it intact. |
| Supabase | https://supabase.com/dashboard/project/dxcibpvchcywuelviqgc · project name Kissa · production |
| Storefront | src/main.jsx, src/Circle.jsx, src/style.css, index.html |
| Product registry and prompts | src/products.js, src/story.js · order form rules shared with the server: supabase/functions/_shared/catalogue.js · steps in README.md, Adding a product |
| Assets and API proxy | public/, public/_worker.js, public/_routes.json |
| Authentication, uploads and requests | supabase/functions/stories/index.ts · private designs bucket |
| Operations | README.md, supabase/README.md, supabase/schema.sql, phase2.sql, products.sql, catalogue.sql and location.sql under supabase/ |
| Tests | playwright.config.js, tests/prompt.test.mjs, tests/cards.spec.js, tests/flow.spec.js |

## Shared checkout and release selection

```bash
pwd
git status --short --branch
git worktree list
git fetch origin fresh-start
git log --oneline --decorate -6 --all
git rev-list --left-right --count HEAD...origin/fresh-start
git ls-remote origin refs/heads/fresh-start
git show --stat --oneline origin/fresh-start
codex mcp list
```

Check the current branch and any local-only commits. Never clear another agent's changes, force-push, reset, clean or switch its working branch. For a release from GitHub use a detached worktree so concurrent edits cannot enter dist. Run these Bash commands in one shell or retain the printed path across tool calls. Substitute the reviewed SHA if the release target differs.

```bash
root=$(git rev-parse --show-toplevel)
release=$(git rev-parse origin/fresh-start)
work=$(mktemp -d)
echo "$work"
git worktree add --detach "$work/site" "$release"
cd "$work/site"
node -v
npm ci
```

Use Node 24. If dependencies cannot be downloaded, check that the shared checkout uses the same lockfile before reusing its installed dependencies. A detached worktree excludes ignored files. For Pages, use only the configured public WhatsApp number from the original .env.pages.local or the public application default. Never copy privileged variables into Vite. The release SHA must match the built checkout. Keep a single build for preview and production.

## Access and tool discovery

Each agent has its own tool list. In Codex functions.exec run the following JavaScript. In another client use its native tool picker and equivalent argument schemas. MCP calls run in the agent tool environment, outside the shell. Each functions.exec call has a fresh scope. Store only non-sensitive values across calls.

```js
text(ALL_TOOLS.filter(t =>
  /cloudflare__(whoami|search|execute)$|github_(create_blob|create_tree|create_commit|update_ref)$/.test(t.name)
))
```

Cloudflare MCP uses OAuth at https://mcp.cloudflare.com/mcp under the name cloudflare. Use mcp__cloudflare__whoami to check identity and mcp__cloudflare__search to inspect endpoint schemas. Use mcp__cloudflare__execute for API calls. If the connection is missing, check codex mcp list, then use codex mcp add cloudflare --url https://mcp.cloudflare.com/mcp only if absent. Use codex mcp login cloudflare if authentication is needed. Restart the agent to load a newly enabled connection. A remote OAuth loopback callback needs a tunnel from the browser machine to the VM on the displayed port. Keep the registered callback intact. Never paste codes, callback URLs, tokens or session cookies into chat.

GitHub is a connected app exposed as mcp__codex_apps__github_* in this session. It may be absent from codex mcp list. Check the agent's GitHub app connection and repository access if these tools are missing. Supabase access here uses the authenticated CLI. A separate Supabase MCP connection was unavailable during handover.

If sandbox commands fail with bwrap loopback errors or read-only restrictions, use the tool's normal scoped escalation with a clear justification. Never work around an approval rejection. Inspect the exit status, including a running session's final result. Use pipefail when piping test logs.

## Commit and push

Verify first. Stage explicit intended paths only. Review git diff --cached --stat and git diff --cached --check. If staging is already shared, use an isolated worktree or git commit --only with explicit paths. Exclude .env files, .local, Supabase temporary files, credentials, private artwork, screenshots unrelated to the task and dist. Commit requested changes and push the working branch per AGENTS.md. For a new branch use git push -u origin HEAD. Only publish a reviewed production release.

On this VM Git HTTPS reads worked but git push --dry-run reported a missing GitHub username. Use the connected GitHub app if normal push fails. Never place a token in a Git URL.

1. Fetch the target and record its full SHA. Verify the local commit is based on that SHA. If remote moved, reconcile in isolation first. Compare git diff --name-status BASE HEAD and git rev-parse HEAD^{tree}. Use the actual SHA in place of BASE.
2. In the GitHub tools pass repository_full_name equal to vinayakGarudi2002/3d-printed-gift-store. Read committed content with git show HEAD:path. For binary files use git cat-file blob HEAD:path piped to base64 -w 0, then github_create_blob with encoding base64 and content. Split large reads into chunks before terminal truncation, reassemble exactly and check the blob SHA against git rev-parse HEAD:path.
3. Call github_create_tree with base_tree_sha from git rev-parse BASE^{tree} and tree_elements for the changed paths. A normal text file uses {path,mode:"100644",type:"blob",content}. For binary use sha instead of content. Preserve executable modes. For deletions use sha:null. Handle renames as delete plus add.
4. Require the returned tree SHA to match the intended local tree. Call github_create_commit with parent_sha, tree_sha and message. For several commits preserve their order and parent chain. Update the remote branch once with github_update_ref using branch_name, sha and expected_sha set to the original remote head. Leave force false. Stop and inspect any concurrent update.
5. Fetch again. Compare remote tree, log and branch head. The connector can produce a different commit ID for identical content. Keep a backup ref for any original local-only commits. Only align a clean, exclusively owned branch after verifying matching trees and the exact prior HEAD. In a shared checkout coordinate first. Use the verified remote SHA for publishing.

## Build and test

```bash
set -o pipefail
npm run build:pages
test -s dist/index.html && test -s dist/_worker.js && test -s dist/_routes.json
find dist -type f
export CHROMIUM_PATH=$(find "$HOME/.cache/ms-playwright" -type f -name chrome-headless-shell -print -quit)
unset KISSA_TEST_MOBILE KISSA_BASE_URL
npm test -- --workers=2 --grep-invert 'private story journey'
```

If the browser path is empty, unset CHROMIUM_PATH and install the matching browser with npx playwright install chromium if needed. The local server uses port 5173 and Playwright reuses an existing server. Check that it serves your exact checkout. For isolated testing use a separate free port with a local preview and set KISSA_BASE_URL to its origin, or test the Cloudflare preview. Static Vite preview alone cannot run the API proxy.

Local dev and Pages previews point to live Supabase by default. Keep the private story journey disabled on production. It creates accounts and persistent requests. The public suite uses simulated submissions. Never send WhatsApp messages, place real orders or update payment records as a test.

## Cloudflare Pages direct upload via MCP

The following snippets run sequentially in Codex functions.exec. Set the absolute build directory to the verified checkout. The helper reads only dist. Use scoped shell escalation if required by your sandbox. If the environment lacks store/load, keep these values in one script. Never log the upload JWT or a full project response. With multiple Cloudflare accounts, pass the verified account_id to execute alongside code.

### 1. Inspect and record the previous production URL and deployment ID

```js
store("pages", `async body => {
  const result = await tools.mcp__cloudflare__execute({
    code: 'async()=>{const path="/accounts/"+accountId+"/pages/projects/aayam-aia";const req=cloudflare.request;'+body+'}'
  })
  if (result.isError) throw Error(result.content[0].text)
  return JSON.parse(result.content[0].text)
}`)
const pages = eval(load("pages"))
text(await pages(`
  const p=(await req({method:"GET",path})).result
  const d=p.canonical_deployment
  return [p.subdomain,p.production_branch,d.id,d.url,d.deployment_trigger.metadata.commit_hash,d.latest_stage.status]
`))
```

Expect aayam-aia.pages.dev and fresh-start. Confirm the previous production deployment and compare its commit with the release. Pages has no automatic Git publish here. Never use the kissa project for app uploads.

### 2. Read the build and prepare its manifest

Replace the directory with the exact worktree path. Run after reviewing the dist file list. The command uses content hashes consistent with previous successful direct uploads here. Keep the Worker and route configuration out of the public manifest.

```js
store("site","/home/ubuntu/side-hustle/3d-printing")
store("readBuild",`async cmd=>{
  const r=await tools.exec_command({cmd,workdir:load("site"),max_output_tokens:500000,
    sandbox_permissions:"require_escalated",justification:"Read the reviewed Aayam release and public assets for Pages upload?"})
  if(r.exit_code!==0) throw Error("Build read failed or still running")
  return r.output.trim()
}`)
const read=eval(load("readBuild"))
const sha=await read("git rev-parse HEAD")
if(await read("git status --porcelain --untracked-files=no")) throw Error("Tracked changes")
const files=JSON.parse(await read(`python3 - <<'PY'
from pathlib import Path
import json, hashlib, mimetypes
files=[]
for p in sorted(Path("dist").rglob("*")):
    if p.is_symlink(): raise ValueError("Unexpected symlink")
    if not p.is_file(): continue
    path="/"+p.relative_to("dist").as_posix()
    data=p.read_bytes()
    special=path in ("/_worker.js","/_routes.json")
    files.append(dict(path=path,key=hashlib.sha256(data).hexdigest()[:32],
        size=len(data),mime=mimetypes.guess_type(p.name)[0] or "application/octet-stream",
        config=p.read_text() if special else None))
print(json.dumps(files))
PY`))
store("release",sha)
store("files",files)
text([sha,files.map(x=>x.path)])
```

### 3. Upload the public files

Run this cell to completion. For the current small site all files can be re-uploaded. For larger builds use check-missing first. If the tool yields, resume with functions.wait using the returned cell ID. Avoid parallel deployments.

```js
const pages=eval(load("pages")), read=eval(load("readBuild"))
for(const f of load("files").filter(x=>x.config===null)){
  if(!/^\/[a-zA-Z0-9_./-]+$/.test(f.path)||f.path.includes(".."))throw Error("Unexpected path")
  let value=""
  for(let i=0;i<f.size;i+=240000){
    value+=await read("dd if=dist"+f.path+" bs=240000 skip="+i/240000+" count=1 status=none | base64 -w 0")
  }
  if(value.length!==4*Math.ceil(f.size/3))throw Error("Truncated "+f.path)
  const item={key:f.key,value,metadata:{contentType:f.mime},base64:true}
  const ok=await pages(`
    const jwt=(await req({method:"GET",path:path+"/upload-token"})).result.jwt
    return (await req({method:"POST",path:"/pages/assets/upload",
      headers:{Authorization:"Bearer "+jwt},body:${JSON.stringify([item])}})).success
  `)
  if(!ok)throw Error("Upload failed "+f.path)
}
text("Assets uploaded")
```

The 240000-byte chunk size is divisible by three so base64 chunks concatenate correctly. If the build changes, repeat manifest creation and upload. For 401/403 check the connected account and Pages write permissions. Only the asset POST uses the temporary JWT. The deployment POST uses MCP session authorization.

### 4. Create a preview, then promote the same files

```js
store("deploy",`async branch=>{
  const pages=eval(load("pages")), files=load("files")
  const manifest=Object.fromEntries(files.filter(f=>f.config===null).map(f=>[f.path,f.key]))
  const worker=files.find(f=>f.path==="/_worker.js").config
  const routes=files.find(f=>f.path==="/_routes.json").config
  if(!worker||!routes||!manifest["/index.html"])throw Error("Incomplete build")
  const payload={branch,commit_hash:load("release"),manifest:JSON.stringify(manifest),worker,routes}
  return pages('const data='+JSON.stringify(payload)+';'+
    'const f=new FormData();for(const k of ["branch","commit_hash","manifest"])f.append(k,data[k]);'+
    'f.append("_worker.js",new Blob([data.worker],{type:"application/javascript+module"}),"_worker.js");'+
    'f.append("_routes.json",new Blob([data.routes],{type:"application/json"}),"_routes.json");'+
    'const d=(await req({method:"POST",path:path+"/deployments",body:f})).result;return [d.id,d.url,d.environment,d.latest_stage.status]')
}`)
text(await eval(load("deploy"))("review-"+load("release").slice(0,10)))
```

Check GET path + "/deployments/" + deployment ID through the same helper. Wait for latest_stage.status success. A queued response is only an acknowledgement. A temporary 404 or 522 occurred during earlier rollouts. Retry the actual URL and asset URLs after propagation. Investigate persistent failures before promotion.

In Bash, use the returned HTTPS preview origin and the Chromium setup above. Replace PREVIEW_ORIGIN with the actual URL.

```bash
KISSA_BASE_URL=PREVIEW_ORIGIN npm test -- --workers=2 --grep-invert 'private story journey'
```

Verify the requested change itself. Before production, recheck the GitHub branch SHA and Cloudflare canonical deployment. If another agent has published since step 1, inspect the difference first. With a passed preview and user authorization to publish, run the following in the same Codex tool session.

```js
text(await eval(load("deploy"))("fresh-start"))
```

Repeat step 1's read to confirm the canonical deployment ID, commit and success. Run the public suite again on https://aayam-aia.pages.dev. Check /#circle, /#cards, mobile layout, prompt copy and signed-out upload. Check the old Kissa link in a browser for hash retention. A signed-out POST with matching Origin and empty JSON to /api/session should return hasSession false. /api/stories should return 401. HTML in place of JSON suggests missing Worker or route configuration. If a production regression requires rollback, use Pages deployment history to restore the recorded previous successful production deployment and verify it. Database and Edge Function versions are managed separately.

## Supabase on this VM

The CLI is linked in the original checkout. Check supabase/.temp/project-ref there. A new worktree may lack that ignored state. Run read-only checks from the linked checkout and use an explicit project reference for function deploys from the reviewed source. Keep the current DB flow for UI releases.

```bash
SB=$(command -v supabase || find "$HOME/.npm/_npx" -path '*/node_modules/.bin/supabase' -print -quit)
"$SB" --version
cat supabase/.temp/project-ref
"$SB" db query --remote --read-only 'select 1 as ok'
"$SB" db query --remote --read-only 'select product_type,count(*) from public.requests group by product_type'
```

At handover the working binary was ~/.npm/_npx/aa8e5c70f9d8d161/node_modules/.bin/supabase. If absent, use npx supabase. If logged out, use the CLI's secure login flow. Confirm ref dxcibpvchcywuelviqgc before linking a new checkout. Never print access tokens, service keys, signed URLs, customer phone numbers or artwork.

Only when an authorized backend change requires it, deploy the existing stories function from the reviewed checkout with the linked CLI version's supported flags. The working v3.7 invocation was

```bash
"$SB" functions deploy stories --use-api --no-verify-jwt --project-ref dxcibpvchcywuelviqgc
```

Check --help for newer --remote syntax. This function implements session authorization internally. Preserve the opaque HttpOnly cookie and x-kissa-session header contract. Keep privileged keys in the Edge runtime. SQL files in this repo are already applied to production. Never replay bootstrap SQL, reset the database or run fixture scripts against it. Use a small reviewed migration only where explicitly needed, verify aggregates before and after, and preserve existing RLS and private storage.

## 3D print work

Goal: turn a client's drawing or photo into a print that looks accurate, with a Bambu Lab A1 mini, a 0.4 mm nozzle, and black and white PLA only.

Read in this order:

1. [`print-lab/README.md`](print-lab/README.md): the tracker, the folder rules and the next step of each approach.
2. [`print-lab/LEARNED.md`](print-lab/LEARNED.md): what real prints have shown. Only real print results go in this file.
3. The README of the approach you work on. For the current one, see [approach 3](print-lab/approach-3-nivi-fit-together/README.md) and its [target](print-lab/approach-3-nivi-fit-together/final/FINAL-APPROACH.md).
4. The `output/` folder of the POC, for new results from the person who prints.

How the prints work:

- **White over black.** The black layers print first. Then the printer pauses, the person loads white, and thin white layers print on top. A black line is a gap in the white.
- **Layers.** First layer 0.16 mm, then 0.08 mm. 100% infill, Arachne walls, no ironing, no supports, no brim. Four white layers are enough.
- **Line width.** 0.5 mm has printed clean, 0.2 mm was messy. 0.40 mm is used in approach 3 and is not proven yet.
- **Accuracy.** Trace the drawing as smooth curves and let thin lines keep their thin ends. Do not force every line to one width. That was the cause of the rough first files.

Rules for a print file:

- Run `bambu.py check` on the final zip before you push it. The layer count and the pause must match the POC's README.
- Say clearly what is a computer check and what is a real print.
- The repo is public. Keep phone numbers, addresses and private photos out of it.
- Do not add new folders inside a POC. Results go in its `output/` folder.

The scripts that draw the models are on the owner's PC, not on this VM. This VM checks and slices finished files. Ask the owner for the scripts before you change a model.

## 3D print tools on this VM

The VM is ARM (aarch64), with 2 cores shared with live services. Run slicers with `nice -n 15`, one at a time. Never upgrade or restart anything else for print work.

| Tool | Version | Use it for |
|---|---|---|
| Bambu Studio, Flatpak `com.bambulab.BambuStudio`, for user `ubuntu` | 2.9.2.65 | Final check. It is the same slicer the person who prints uses |
| `prusa-slicer`, from apt | 2.7.2 | Nozzle paths as plain G-code, to compare with the drawing |
| `potrace`, from apt | 1.16 | Turn a black and white picture into smooth curves |
| `xvfb-run` | was here before | Gives Bambu Studio a virtual screen |

### Check a print file in Bambu Studio

```bash
cd ~/side-hustle/3d-printing
python3 print-lab/tools/bambu.py check print-lab/approach-3-nivi-fit-together/pocs/poc-1-fit-test/Nivi-A3-POC-1-Fit-Test.zip
```

Expect 15 layers, one pause before layer 12 (1.04 mm), about 3.4 g and `Success.` It takes about 15 seconds for a small file. It works on a `.3mf`, or on a `.zip` that holds one. It does not change the file, and Bambu Studio runs without network access.

### Repair the settings in a print file

```bash
python3 print-lab/tools/bambu.py fix FILE.zip
python3 print-lab/tools/bambu.py check FILE.zip
```

`fix` changes the file in place. It keeps the model, the pause and the chosen settings, and adds the full A1 mini settings. Use it on every new `.3mf` made by a script. Two problems it solves:

- Bambu Studio's name for rectilinear infill is `zig-zag`. With `rectilinear` in the file it switches to `cubic` and then refuses 100% infill.
- A project with only part of the settings crashes Bambu Studio on the command line (exit code 139).

### Get the nozzle paths from PrusaSlicer

```bash
nice -n 15 prusa-slicer --load print-lab/tools/prusa-a1-mini.ini --center 90,90 --export-gcode -o out.gcode model.stl
```

The settings are close to the Bambu profile but not the same. Use it to measure lines. Do not print this G-code: it has no A1 mini start code and no pause.

### Trace a drawing

```bash
potrace -b svg -o drawing.svg drawing.pbm
```

`potrace` reads PBM or BMP. Enlarge the drawing first (8 times was used for Nivi), then make it black and white.

### Known limits

- `machine_full` and `process_full` "can not find system preset file" lines, and "Invalid OpenGL version", appear in the log of a good run. Go by the exit code and `Success.`
- Flatpak apps cannot see the host's `/tmp`. Keep files under the home folder.
- The system Python has no numpy, scipy or Pillow. Use a virtual environment outside the repo if you need them.

### Install again or remove

```bash
sudo NEEDRESTART_SUSPEND=1 apt-get install -y --no-install-recommends --no-upgrade flatpak prusa-slicer potrace xvfb
flatpak --user remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
flatpak --user install -y flathub com.bambulab.BambuStudio
```

Do a dry run first with `apt-get install -s` and stop if it would upgrade or remove anything. To remove Bambu Studio, use `flatpak --user uninstall com.bambulab.BambuStudio`.

## Report back

Include the target commit, GitHub branch, preview and production URL, canonical deployment result, tests run, any simulated or skipped paths, and specific blockers. Keep secrets and customer details out of the report. A push alone does not verify publication.
