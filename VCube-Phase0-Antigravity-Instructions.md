# VCube Infra Projects — Phase 0 Instructions for Antigravity

**Phase:** 0 — Safety net and baselines
**Repository:** `C:\vcube` (GitHub: `richards1928/vcube`, branch `main`)
**Approved by:** project owner, 29 Nov 2026
**Prepared by:** Claude (architecture). To be reviewed by ChatGPT before execution.

---

## 0. Read this first — hard rules

Phase 0 is a **no-source-code-change operation**. You are creating Git safety references and recording measurements. Nothing else.

**You MUST NOT:**

1. Edit, create, rename, move or delete any file inside `C:\vcube` that Git tracks (anything under `src/`, `public/`, `scripts/`, config files, `README.md`, `DEPLOYMENT.md`, `AGENTS.md`, `.env.example`, `package.json`, `package-lock.json`).
2. Create any new non-ignored file inside `C:\vcube`. All new files go under `C:\vcube-baselines\` (outside the repository).
3. Make any commit, on any branch.
4. Check out, switch to, or work on any branch other than `main`. (The archive branch is created **without** checking it out.)
5. Run `npm install`, `npm ci`, `npm update`, `npm audit fix`, `npx eslint --fix`, or anything else that changes `package-lock.json` or source files.
6. Run `npm run dev` / `next dev` (it may rewrite `AGENTS.md`).
7. Use `git tag -f`, `git tag -d`, `git branch -f`, `git branch -D`, `git push --force`, `git push --delete`, `git push --tags`, `git rebase`, `git reset`, `git commit --amend`, `git stash`, or `git clean`.
8. Modify any existing script in `scripts/`. If a script needs changes, **copy** it to `C:\vcube-baselines\...\tools\` and change the copy.
9. Fix anything you find. Phase 0 records problems; it does not fix them.

**Expected, allowed side effects** (all Git-ignored, not source changes): `npm run build` rewrites `.next/`, `tsconfig.tsbuildinfo`, `next-env.d.ts`; the CLS benchmark overwrites `cls-*.json` in the repo root (after they are backed up in Step 2).

**STOP conditions** — stop immediately, change nothing further, and report to the owner if:

- The working tree is not clean at the start (Step 1).
- `HEAD` / `origin/main` is not commit `ebfb441…`.
- The tag `v1-baseline-2026-11-10` or the branch `archive/v2-design-preview` already exists locally or on GitHub.
- Any push is rejected.
- The report backup (Step 2) does not verify byte-for-byte.
- Any step would require one of the forbidden actions above.

Use **PowerShell** for all commands. Save every command's output as described; do not summarise from memory.

---

## Step 1 — Pre-flight checks (read-only)

```powershell
Set-Location C:\vcube
$B = "C:\vcube-baselines\2026-11-29-phase0"
New-Item -ItemType Directory -Force -Path "$B\logs" | Out-Null

# 1a. Environment record
node -v                                   | Tee-Object "$B\logs\01-env.txt"
npm -v                                    | Tee-Object "$B\logs\01-env.txt" -Append
git --version                             | Tee-Object "$B\logs\01-env.txt" -Append
(Get-Item "C:\Program Files\Google\Chrome\Application\chrome.exe").VersionInfo.ProductVersion | Tee-Object "$B\logs\01-env.txt" -Append

# 1b. Must be on main with a clean tree
git rev-parse --abbrev-ref HEAD           | Tee-Object "$B\logs\02-preflight.txt"
git status --porcelain                    | Tee-Object "$B\logs\02-preflight.txt" -Append
git fetch origin --tags                   2>&1 | Tee-Object "$B\logs\02-preflight.txt" -Append
git rev-parse HEAD                        | Tee-Object "$B\logs\02-preflight.txt" -Append
git rev-parse origin/main                 | Tee-Object "$B\logs\02-preflight.txt" -Append
git log --oneline --graph --all -15       | Tee-Object "$B\logs\02-preflight.txt" -Append

# 1c. The tag and archive branch must NOT already exist
git tag -l "v1-baseline-2026-11-10"                          | Tee-Object "$B\logs\02-preflight.txt" -Append
git ls-remote --tags origin "v1-baseline-2026-11-10"          | Tee-Object "$B\logs\02-preflight.txt" -Append
git branch -a --list "*archive/v2-design-preview*"            | Tee-Object "$B\logs\02-preflight.txt" -Append
git ls-remote --heads origin "archive/v2-design-preview"      | Tee-Object "$B\logs\02-preflight.txt" -Append

# 1d. Note any local env files (names of variables only — never print values)
Get-ChildItem -Force -Filter ".env*" | Select-Object Name   | Tee-Object "$B\logs\02-preflight.txt" -Append
```

**Pass criteria (all must hold, otherwise STOP):**

- Current branch is `main`.
- `git status --porcelain` prints nothing.
- `HEAD` and `origin/main` are the same full hash, and it starts with `ebfb441`. Record the full 40-character hash; it is called `<BASE>` below.
- All four existence checks in 1c print nothing.
- Only `.env.example` is listed in 1d. If any other `.env*` file exists, record its file name and the variable **names** it defines, but do not open it in output or change it, and flag it in the report.

---

## Step 2 — Back up the existing performance reports (outside the repo)

The CLS benchmark in Step 6 overwrites the November reports in the repo root. Copy them first. **Copy, never move.**

```powershell
Set-Location C:\vcube
$PREV = "$B\previous-reports-2026-11"
New-Item -ItemType Directory -Force -Path $PREV | Out-Null

$files = @(Get-ChildItem -File -Filter "lighthouse-*.json") +
         @(Get-ChildItem -File -Filter "cls-*.json") +
         @(Get-ChildItem -File -Filter "qa-audit-results.json")
$files | Copy-Item -Destination $PREV

# Verify byte-for-byte
$files | ForEach-Object {
  $src = (Get-FileHash $_.FullName -Algorithm SHA256).Hash
  $dst = (Get-FileHash (Join-Path $PREV $_.Name) -Algorithm SHA256).Hash
  "{0}  {1}  {2}" -f $_.Name, ($(if ($src -eq $dst) {"OK"} else {"MISMATCH"})), $src
} | Tee-Object "$B\logs\03-report-backup.txt"
```

**Pass criteria:** 15 files copied (7 × `lighthouse-*.json`, 7 × `cls-*.json` — 6 runs + `cls-benchmark-summary.json`, 1 × `qa-audit-results.json`), every line says `OK`. Otherwise STOP.

---

## Step 3 — Create the baseline tag and the V2 archive branch

Both point to `<BASE>` (the `ebfb441…` commit). Do **not** check out the new branch.

```powershell
Set-Location C:\vcube

# 3a. Annotated tag on the exact commit
git tag -a v1-baseline-2026-11-10 ebfb441 -m "V1 baseline before Phase 1. Exact state of main at ebfb441 (V1 site + V2 /design-preview experiment). Never move or delete."

# 3b. Archive branch on the exact commit, without switching to it
git branch archive/v2-design-preview ebfb441

# 3c. Local verification
git rev-parse "v1-baseline-2026-11-10^{commit}"   | Tee-Object "$B\logs\04-git-refs.txt"
git rev-parse archive/v2-design-preview            | Tee-Object "$B\logs\04-git-refs.txt" -Append
git rev-parse --abbrev-ref HEAD                    | Tee-Object "$B\logs\04-git-refs.txt" -Append
git cat-file -t v1-baseline-2026-11-10             | Tee-Object "$B\logs\04-git-refs.txt" -Append
```

**Pass criteria:** both `rev-parse` results equal `<BASE>`; current branch is still `main`; `git cat-file -t` prints `tag` (proves it is annotated).

---

## Step 4 — Push both references to GitHub

Push each reference by its exact name. Do not use `--tags`, `--all`, `--force` or `-u`.

```powershell
Set-Location C:\vcube
git push origin refs/tags/v1-baseline-2026-11-10            2>&1 | Tee-Object "$B\logs\05-push.txt"
git push origin refs/heads/archive/v2-design-preview         2>&1 | Tee-Object "$B\logs\05-push.txt" -Append

# Remote verification
git ls-remote origin "refs/tags/v1-baseline-2026-11-10*"     | Tee-Object "$B\logs\05-push.txt" -Append
git ls-remote origin "refs/heads/archive/v2-design-preview"  | Tee-Object "$B\logs\05-push.txt" -Append
git ls-remote origin "refs/heads/main"                       | Tee-Object "$B\logs\05-push.txt" -Append
```

**Pass criteria:**

- Both pushes succeed with "new tag" / "new branch".
- The tag listing shows two lines: the tag object, and `refs/tags/v1-baseline-2026-11-10^{}` pointing to `<BASE>`.
- `archive/v2-design-preview` on GitHub = `<BASE>`.
- `main` on GitHub is still `<BASE>` (unchanged).

---

## Step 5 — Code-health baselines (read-only checks)

Run each command, save the full output, and record the exit code. **Do not fix anything.**

```powershell
Set-Location C:\vcube

npx tsc --noEmit                         *>&1 | Tee-Object "$B\logs\06-tsc.txt";        "EXIT $LASTEXITCODE" | Add-Content "$B\logs\06-tsc.txt"
npm run lint                             *>&1 | Tee-Object "$B\logs\07-lint.txt";       "EXIT $LASTEXITCODE" | Add-Content "$B\logs\07-lint.txt"
npm audit --json                         *>&1 | Out-File  "$B\logs\08-npm-audit.json"
npm audit                                *>&1 | Tee-Object "$B\logs\08-npm-audit.txt";  "EXIT $LASTEXITCODE" | Add-Content "$B\logs\08-npm-audit.txt"
npm run build                            *>&1 | Tee-Object "$B\logs\09-build.txt";      "EXIT $LASTEXITCODE" | Add-Content "$B\logs\09-build.txt"
npm run test:routes                      *>&1 | Tee-Object "$B\logs\10-test-routes.txt"; "EXIT $LASTEXITCODE" | Add-Content "$B\logs\10-test-routes.txt"
```

**Expected:**

- `tsc`: 0 errors (confirmed during the architecture assessment).
- `lint`: unknown. Record the count of errors and warnings per rule. A failing lint is **not** a STOP condition in Phase 0; it becomes the baseline.
- `npm audit`: record counts by severity (critical / high / moderate / low). Not a STOP condition.
- `build`: must succeed. If it fails, STOP and report the log.
- `test:routes`: 12 checks, all HTTP 200. **At this stage `/design-preview` is expected to return 200** — V2 is still served until Phase 2.

---

## Step 6 — Homepage CLS benchmark (existing script, unchanged)

This is the same benchmark used for the November results, so the numbers are directly comparable. It needs the production build from Step 5.

```powershell
Set-Location C:\vcube
$env:npm_config_yes = "true"   # lets npx fetch Lighthouse without an interactive prompt (writes only to the npm cache, not the repo)
npm run benchmark:cls *>&1 | Tee-Object "$B\logs\11-benchmark-cls.txt"

New-Item -ItemType Directory -Force -Path "$B\cls-benchmark" | Out-Null
Copy-Item cls-*.json "$B\cls-benchmark\"
node -e "const r=require('./cls-mobile-run-1.json');console.log('lighthouseVersion', r.lighthouseVersion)" | Tee-Object "$B\logs\11-benchmark-cls.txt" -Append
```

Record: the 3 mobile and 3 desktop runs (performance score, LCP, CLS, TBT), the medians, and the Lighthouse version used. The November runs used **Lighthouse 13.6.0** with HeadlessChrome 157; note any difference.

---

## Step 7 — Lighthouse for all 9 V1 pages (output outside the repo)

Use Lighthouse pinned to **13.6.0**, with outputs written directly to the baseline folder. Run against the production server.

```powershell
Set-Location C:\vcube
$env:npm_config_yes = "true"
$env:CHROME_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$LH = "$B\lighthouse"
New-Item -ItemType Directory -Force -Path $LH | Out-Null

# Start production server in the background on port 3020
$server = Start-Process -PassThru -WindowStyle Hidden -FilePath "cmd.exe" -ArgumentList "/c npx next start -p 3020"
Start-Sleep -Seconds 10
# Confirm it is up before continuing
(Invoke-WebRequest -UseBasicParsing http://localhost:3020/).StatusCode

$routes = [ordered]@{
  "home"                  = "/"
  "about"                 = "/about"
  "services-construction" = "/services/construction"
  "services-interiors"    = "/services/interiors"
  "services-branding"     = "/services/branding"
  "projects"              = "/projects"
  "clients"               = "/clients"
  "queries"               = "/queries"
  "contact"               = "/contact"
}

foreach ($name in $routes.Keys) {
  $url = "http://localhost:3020$($routes[$name])"
  npx --yes lighthouse@13.6.0 $url '--chrome-flags=--headless=new --no-sandbox' `
    --only-categories=performance,accessibility,best-practices,seo `
    --form-factor=mobile --throttling-method=simulate `
    --output=json --output=html --output-path="$LH\$name-mobile" *>&1 | Add-Content "$B\logs\12-lighthouse.txt"
  npx --yes lighthouse@13.6.0 $url '--chrome-flags=--headless=new --no-sandbox' `
    --only-categories=performance,accessibility,best-practices,seo `
    --preset=desktop `
    --output=json --output=html --output-path="$LH\$name-desktop" *>&1 | Add-Content "$B\logs\12-lighthouse.txt"
}

# Stop the server (process tree)
taskkill /pid $server.Id /f /t
```

**Expected output:** 18 JSON + 18 HTML reports (`<page>-mobile.report.json/.html`, `<page>-desktop.report.json/.html`).

Then create `$B\lighthouse\summary.csv` with one row per report: page, device, performance, accessibility, best-practices, SEO, LCP, CLS, TBT. Generate it with a one-off script saved **in** `$B\tools\` (not in the repo).

---

## Step 8 — Visual baseline screenshots (tool copied outside the repo)

The existing screenshot scripts write to a hard-coded Antigravity folder and capture sections only. Do **not** edit them. Instead:

1. **Copy** `C:\vcube\scripts\capture-all-sections.js` to `$B\tools\capture-baseline.js` (copy, not move).
2. Adapt **the copy only** so that it:
   - writes PNGs to `$B\screenshots\`;
   - starts the production server on port **3030** (it must not use port 3020 or 3008);
   - captures these 10 routes: the 9 V1 routes above **plus** `/design-preview` (V2 reference, since V2 is still served in Phase 0);
   - captures each route at three viewports: **1440×900** (desktop), **768×1024** (tablet), **390×844** (mobile, with mobile device emulation / touch enabled);
   - forces reduced motion before each navigation with CDP `Emulation.setEmulatedMedia` → `prefers-reduced-motion: reduce`, so every animated section is fully visible and screenshots are deterministic;
   - waits for network idle plus 1.5 s, scrolls to the bottom and back to the top (to trigger lazy images), then takes a **full-page** capture (`Page.captureScreenshot` with `captureBeyondViewport: true`) while keeping the viewport height fixed, so the 100vh hero keeps its real height;
   - names files `<page>-<width>.png`, e.g. `home-1440.png`, `services-interiors-390.png`, `design-preview-768.png`;
   - shuts down Chrome and the server on exit.
3. Run it from the baseline folder: `node "$B\tools\capture-baseline.js" *>&1 | Tee-Object "$B\logs\13-screenshots.txt"`.

**Expected output:** 30 PNG files. Open at least `home-1440.png`, `home-390.png` and `projects-390.png` and confirm they show the full page with all sections visible (not blank areas from un-triggered animations). If sections are blank, fix **the copied tool** and re-run.

---

## Step 9 — Known-defect confirmation (observe only)

Using the production server (start it again on port 3020 if needed) and a normal browser window, confirm and record — **do not fix**:

1. **Quote builder default:** on `/queries`, without touching the "Project Classification" dropdown, click "Generate Pre-filled WhatsApp Enquiry". Record the WhatsApp URL text. Expected defect: it contains `Type: Commercial Space` while the dropdown displays "Residential Apartment Building".
2. **Phone links:** record the `href` of the phone link on `/contact` and in the footer. Expected defect: `tel:919014303773` (no `+`).
3. **`/design-preview`:** confirm it loads (expected in Phase 0) and that V1 Navbar, Footer and floating WhatsApp button are hidden there.

Save findings in `$B\logs\14-known-defects.txt`. Stop the server afterwards.

---

## Step 10 — Final verification

```powershell
Set-Location C:\vcube
"--- branch"            | Tee-Object "$B\logs\15-final.txt"
git rev-parse --abbrev-ref HEAD               | Tee-Object "$B\logs\15-final.txt" -Append
"--- HEAD"              | Tee-Object "$B\logs\15-final.txt" -Append
git rev-parse HEAD                            | Tee-Object "$B\logs\15-final.txt" -Append
"--- status (must be empty)" | Tee-Object "$B\logs\15-final.txt" -Append
git status --porcelain                        | Tee-Object "$B\logs\15-final.txt" -Append
"--- tracked changes (must be empty)" | Tee-Object "$B\logs\15-final.txt" -Append
git diff --stat                               | Tee-Object "$B\logs\15-final.txt" -Append
git diff --cached --stat                      | Tee-Object "$B\logs\15-final.txt" -Append
"--- new untracked, non-ignored files (must be empty)" | Tee-Object "$B\logs\15-final.txt" -Append
git ls-files --others --exclude-standard      | Tee-Object "$B\logs\15-final.txt" -Append
"--- refs"              | Tee-Object "$B\logs\15-final.txt" -Append
git rev-parse "v1-baseline-2026-11-10^{commit}" | Tee-Object "$B\logs\15-final.txt" -Append
git rev-parse archive/v2-design-preview       | Tee-Object "$B\logs\15-final.txt" -Append
git ls-remote origin "refs/tags/v1-baseline-2026-11-10*" "refs/heads/archive/v2-design-preview" "refs/heads/main" | Tee-Object "$B\logs\15-final.txt" -Append
"--- history unchanged" | Tee-Object "$B\logs\15-final.txt" -Append
git log --oneline --decorate --graph --all -15 | Tee-Object "$B\logs\15-final.txt" -Append
```

**Pass criteria:**

- Branch `main`, `HEAD` = `<BASE>`.
- `status`, both `diff --stat` and `ls-files --others` print nothing.
- Tag and archive branch = `<BASE>`, locally and on GitHub; GitHub `main` = `<BASE>`.
- History shows the same 11 commits (`b9761e8` → `ebfb441`), now decorated with `tag: v1-baseline-2026-11-10` and `archive/v2-design-preview`.

---

## Step 11 — GitHub protection (branch rules and tag rule)

Goal: `main` and `archive/v2-design-preview` cannot be force-pushed or deleted; `main` changes only through pull requests; the archive branch is read-only; the baseline tag cannot be moved or deleted.

**11a. Find out what the repository supports (read-only).**

```powershell
gh --version
gh auth status
gh api repos/richards1928/vcube --jq "{private: .private, visibility: .visibility, owner_type: .owner.type}"
gh api user --jq ".plan.name"
```

If `gh` is not installed or not authenticated, skip to **11c**.

Note: on a GitHub Free plan, branch protection and rulesets are available for **public** repositories; for **private** repositories they generally require a paid plan. If the API refuses (403 / "Upgrade to GitHub Pro"), do not try workarounds — record it and go to 11c.

**11b. Apply protection with `gh` (only if 11a shows it is supported).** Check each payload against GitHub's current REST API documentation before sending.

Branch ruleset for both branches (no force-push, no deletion):

```powershell
@'
{
  "name": "protect-main-and-archive",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/heads/main", "refs/heads/archive/v2-design-preview"], "exclude": [] } },
  "rules": [ { "type": "deletion" }, { "type": "non_fast_forward" } ]
}
'@ | Out-File -Encoding utf8 "$B\tools\ruleset-branches.json"
gh api -X POST repos/richards1928/vcube/rulesets --input "$B\tools\ruleset-branches.json"
```

Pull requests required on `main` (0 approvals, so a solo owner can still merge their own PR):

```powershell
@'
{
  "name": "main-requires-pr",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/heads/main"], "exclude": [] } },
  "rules": [ { "type": "pull_request", "parameters": {
      "required_approving_review_count": 0,
      "dismiss_stale_reviews_on_push": false,
      "require_code_owner_review": false,
      "require_last_push_approval": false,
      "required_review_thread_resolution": false } } ]
}
'@ | Out-File -Encoding utf8 "$B\tools\ruleset-main-pr.json"
gh api -X POST repos/richards1928/vcube/rulesets --input "$B\tools\ruleset-main-pr.json"
```

Archive branch read-only (blocks any new commits):

```powershell
@'
{
  "name": "archive-read-only",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/heads/archive/v2-design-preview"], "exclude": [] } },
  "rules": [ { "type": "update" } ]
}
'@ | Out-File -Encoding utf8 "$B\tools\ruleset-archive.json"
gh api -X POST repos/richards1928/vcube/rulesets --input "$B\tools\ruleset-archive.json"
```

Baseline tag cannot be moved or deleted:

```powershell
@'
{
  "name": "protect-baseline-tags",
  "target": "tag",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/tags/v1-baseline-*"], "exclude": [] } },
  "rules": [ { "type": "deletion" }, { "type": "update" }, { "type": "non_fast_forward" } ]
}
'@ | Out-File -Encoding utf8 "$B\tools\ruleset-tags.json"
gh api -X POST repos/richards1928/vcube/rulesets --input "$B\tools\ruleset-tags.json"
```

Verify (read-only):

```powershell
gh api repos/richards1928/vcube/rulesets *>&1 | Tee-Object "$B\logs\16-github-protection.txt"
gh api repos/richards1928/vcube/rules/branches/main *>&1 | Tee-Object "$B\logs\16-github-protection.txt" -Append
gh api "repos/richards1928/vcube/rules/branches/archive/v2-design-preview" *>&1 | Tee-Object "$B\logs\16-github-protection.txt" -Append
```

**Do not test protection by attempting a force-push, deletion or commit.** Verification is by reading the rules only.

**11c. If `gh` is unavailable or protection is not supported:** do not change anything on GitHub. Write the following manual steps into the report for the owner (GitHub → repository → **Settings → Rules → Rulesets → New ruleset**), mirroring 11b: (1) branch ruleset on `main` and `archive/v2-design-preview` with "Restrict deletions" and "Block force pushes"; (2) branch ruleset on `main` with "Require a pull request before merging", 0 required approvals; (3) branch ruleset on `archive/v2-design-preview` with "Restrict updates"; (4) tag ruleset on `v1-baseline-*` with "Restrict deletions", "Restrict updates", "Block force pushes". If rulesets are unavailable on the plan, state that clearly. This is **not** a STOP condition: Phase 0 still passes, and the Git rules in this document remain mandatory by convention.

---

## Step 12 — Report back

Create `$B\PHASE0-REPORT.md` with exactly these sections, and give the owner its full contents:

1. **Summary** — PASS / FAIL for each of Steps 1–11.
2. **Environment** — Node, npm, Git, Chrome versions; Lighthouse version used in Step 6.
3. **Git** — `<BASE>` full hash; tag and branch hashes (local + GitHub); final `git status` result; history graph.
4. **Report backup** — file count and SHA-256 OK/MISMATCH lines.
5. **Code health** — tsc errors; lint errors/warnings by rule; npm audit counts by severity; build result (and route table from the build output); test:routes results.
6. **Performance** — CLS benchmark table (3 mobile + 3 desktop runs, medians) next to the November numbers from `previous-reports-2026-11\cls-benchmark-summary.json`; the 9-page Lighthouse summary table.
7. **Screenshots** — list of the 30 files and confirmation that sections are fully visible.
8. **Known defects** — results of Step 9.
9. **GitHub protection** — what was applied, verification output, or the manual steps for the owner.
10. **Deviations** — anything that differed from these instructions, and why. If nothing deviated, say "None".
11. **Files** — tree of `C:\vcube-baselines\2026-11-29-phase0\`.

Do not proceed to Phase 1. Phase 1 instructions will be issued separately after this report is reviewed.

---

### Expected baseline folder

```
C:\vcube-baselines\2026-11-29-phase0\
├─ PHASE0-REPORT.md
├─ logs\                       01-env … 16-github-protection
├─ previous-reports-2026-11\   15 copied November reports
├─ cls-benchmark\              7 new cls-*.json
├─ lighthouse\                 18 × .report.json + 18 × .report.html + summary.csv
├─ screenshots\                30 × PNG
└─ tools\                      capture-baseline.js, summary script, ruleset JSON files
```
