---
last_updated: "2026-11-09 01:08"
name: lumina-global-rules
description: Lumina Global Rules — single source of truth for naming, NO LOCALHOST, deployment, fast codebase search, fast linting, process resolution, product status reality, LLM infrastructure, security, i18n, AI operations, task management, and governance.
trigger: model_decision
version: 2026.08.3
author: Lumina Team
---

> ⚠️ **WAJIB baca dulu sebelum patch jobseeker/persona**: `/opt/lumina/jobseeker/JOBSEEKER-STATE.md` (manifest live). Senses bersama semua produk = `lumina-senses-gw` VPS1 `:11441` (§45). **DILARANG** hardcode identitas/cred persona — resolve via `jobseeker-persona-runtime.py` (§45.1).
>
> 🧠 **WAJIB baca persona produk sebelum build/upgrade/copy/UI** (§49): task pada produk X → `read` `CORE/lumina-cognitium/src/personas/<productId>.ts` dulu (dir `lumina-<id>` → productId `<id>`). **DILARANG** invent scope/tone/klaim sendiri — scope, SAFETY, tools di persona = source-of-truth. Produk tanpa persona → buat dulu atau tanya owner. Wiring chat **WAJIB** pola canonical (CognitiumChat + proxy → `cognitium.devproflow.com`), **DILARANG** localhost.

# Lumina Global Rules

**Version:** v2026.08.3  
**Last Updated:** 2026-09-03  
**Status:** Final  
**Scope:** Seluruh workspace `E:\Lumina Project` dan semua produk Lumina.

Dokumen ini adalah **single source of truth** untuk aturan-aturan global Lumina. Aturan ini berlaku untuk semua produk, package, core system, deployment, dokumentasi, dan workflow AI/assistant.

**Canonical location:** `packages/.devin/skills/lumina-global-rules/SKILL.md`  
**Sync script:** `scripts/lumina-sync-global-rules.py` — run setelah mengubah canonical untuk sinkronkan ke `.devin/skills/lumina-global-rules/SKILL.md` (root + per-product). Always-on rules: `.devin/rules/lumina-core-rules.md` (regen via `scripts/lumina-fix-rules-system.py --only p2`).

---

## Daftar Isi

1. [Naming Convention (SAKLEK)](#1-naming-convention-saklek)
2. [NO LOCALHOST Rule](#2-no-localhost-rule)
3. [Deployment Naming](#3-deployment-naming)
4. [LLM Infrastructure](#4-llm-infrastructure)
5. [Project Path Mapping & History](#5-project-path-mapping--history)
6. [Auto-Update & Synchronization](#6-auto-update--synchronization)
7. [README / Markdown / Documentation Naming](#7-readme--markdown--documentation-naming)
8. [Security & Code Hardening](#8-security--code-hardening)
9. [Type Safety & Code Quality](#9-type-safety--code-quality)
10. [i18n, l10n & Compliance](#10-i18n-l10n--compliance)
11. [Deployment & Operations SOP](#11-deployment--operations-sop)
12. [Workspace / IDE Configuration](#12-workspace--ide-configuration)
13. [Documentation Notes & Changelog](#13-documentation-notes--changelog)
14. [AI / Assistant Operational Rules](#14-ai--assistant-operational-rules)
15. [Task & Todo Management](#15-task--todo-management)
16. [Governance & Risk Management](#16-governance--risk-management)
17. [Product Status & Readiness Reality](#17-product-status--readiness-reality)
18. [Fast Codebase Search & Nodule Exclusion](#18-fast-codebase-search--nodule-exclusion)
19. [Fast Linting & Audit Scanning](#19-fast-linting--audit-scanning)
20. [Git & SSOT Repository Hygiene](#20-git--ssot-repository-hygiene)
21. [Process Resolution & Cleanup (Lumina Fast Track)](#21-process-resolution--cleanup-lumina-fast-track)
22. [Shared Hidden-Gem Utilities (`lumina-utils`)](#22-shared-hidden-gem-utilities-lumina-utils)
23. [Documentation & Registry Reality Pipeline](#23-documentation--registry-reality-pipeline)
24. [VPS SSH Access & Tunneling — Local ↔ VPS Fast Track](#24-vps-ssh-access--tunneling--local--vps-fast-track)
25. [Docker Buildx Prerequisite (Wajib Install)](#25-docker-buildx-prerequisite-wajib-install)
26. [Reference: Get-ChildItem Optimization Hidden Gems — Deep Dive](#26-reference-get-childitem-optimization-hidden-gems--deep-dive)
27. [Auto-Fail & Error Handling — Command Error Auto-Close (Local + VPS)](#27-auto-fail--error-handling--command-error-auto-close-local--vps)
28. [Python Performance & Anti-Stuck Patterns — Deep Dive](#28-python-performance--anti-stuck-patterns--deep-dive)
29. [MCP Lumina First — HARD RULE (SAKLEK)](#29-mcp-lumina-first--hard-rule-saklek)
30. [God-Tier Image Pipeline — HARD RULE (SAKLEK)](#30-god-tier-image-pipeline--hard-rule-saklek)
31. [No Solo Image/Video — HARD RULE (SAKLEK)](#31-no-solo-imagevideo--hard-rule-saklek)
32. [SSOT Documents & Auto-Update Pipeline](#32-ssot-documents--auto-update-pipeline)
33. [Central Asset First — HARD RULE (SAKLEK)](#33-central-asset-first--hard-rule-saklek)
34. [On-Demand Services — HARD RULE (SAKLEK)](#34-on-demand-services--hard-rule-saklek)
35. [Landscape-Lock Mobile UX — HARD RULE (SAKLEK)](#35-landscape-lock-mobile-ux--hard-rule-saklek)
36. [Browser Automation Fleet & Session Vault — HARD RULE (SAKLEK)](#36-browser-automation-fleet--session-vault--hard-rule-saklek)
37. [Standing Approvals — Pre-authorized Ops](#37-standing-approvals--pre-authorized-ops)
38. [Jobseeker Job Vetting — HARD RULE (SAKLEK)](#38-jobseeker-job-vetting--hard-rule-saklek)
39. [Jobseeker Sweep Automation v2 — HARD RULE (SAKLEK)](#39-jobseeker-sweep-automation-v2--hard-rule-saklek)
40. [Jobseeker Geo-Routing Matrix — HARD RULE (SAKLEK)](#40-jobseeker-geo-routing-matrix--hard-rule-saklek)
41. [Automation Placement — VPS-Only — HARD RULE (SAKLEK)](#41-automation-placement--vps-only--hard-rule-saklek)
42. [Redraw Build-From-Scratch — Dilarang Render dari File Bahan — HARD RULE (SAKLEK)](#42-redraw-build-from-scratch--dilarang-render-dari-file-bahan--hard-rule-saklek)
43. [IP Protection — Jual Output/Akses, Bukan Resep/Source — HARD RULE (SAKLEK)](#43-ip-protection--jual-outputakses-bukan-resepsource--hard-rule-saklek)
44. [Ad Raster Text Safe-Area — HARD RULE (SAKLEK)](#44-ad-raster-text-safe-area--hard-rule-saklek)
45. [Persona Centralization + lumina-senses — HARD RULE (SAKLEK)](#45-persona-centralization--lumina-senses--hard-rule-saklek)
46. [Canonical File Landing — HARD RULE (SAKLEK)](#46-canonical-file-landing--hard-rule-saklek)
47. [Upstream Source Tracing — HARD RULE (SAKLEK)](#47-upstream-source-tracing--hard-rule-saklek)
48. [Browser-Lane Real-Render — pola fetch anti-WAF universal](#48-browser-lane-real-render--pola-fetch-anti-waf-universal)
49. [Cognitium Persona — Wajib Baca Sebelum Build/Upgrade Produk — HARD RULE (SAKLEK)](#49-cognitium-persona--wajib-baca-sebelum-buildupgrade-produk--hard-rule-saklek)
50. [Publishing Language — English Default — HARD RULE (SAKLEK)](#50-publishing-language--english-default--hard-rule-saklek)
51. [Account & Channel Provisioning Policy — HARD RULE (SAKLEK)](#51-account--channel-provisioning-policy--hard-rule-saklek)

---

## 1. Naming Convention (SAKLEK)

**HARD RULE (SAKLEK).** Wajib gunakan nama LENGKAP untuk semua file, config, container, service, dan variable.

| No | Rule | Detail / Contoh | Status |
|---|---|---|---|
| 1.1 | **DILARANG** pakai nama sepotong atau singkatan ambigu | ❌ `datahub.conf` → ✅ `marktbit-datahub.conf` | Hard |
| 1.2 | Format wajib: `[produk]-[service].[ext]` | `marktbit-datahub.conf`, `overmind-dashboard.conf` | Hard |
| 1.3 | Berlaku untuk: nginx config, Docker container, PM2 process, env prefix, volume, network, git branch | `lumina-marktbit-datahub`, `marktbit_web` | Hard |
| 1.4 | Docker container naming | Format: `lumina-[produk]-[service]` → `lumina-marktbit-datahub` | Hard |
| 1.5 | PM2 process naming | Format: `[produk]_[service]` → `marktbit_web`, `marktbit_signal` | Hard |
| 1.6 | File nginx config naming | Format: `[produk]-[service].conf` → `marktbit-datahub.conf` | Hard |
| 1.7 | Environment variable prefix | Format: `[PRODUK]_[SERVICE]_[VAR]` → `MARKTBIT_SIGNAL_API_URL` | Hard |
| 1.8 | Volume dan network names | `lumina-marktbit-datahub-vol`, `lumina-marktbit-network` | Hard |

---

## 2. NO LOCALHOST Rule — HARD RULE (SAKLEK)

**HARD RULE.** Dilarang gunakan `localhost`, `127.0.0.1`, `0.0.0.0`, atau `::1` untuk semua service, fallback, dan configuration.

| No | Rule | Detail | Status |
|---|---|---|---|
| 2.1 | **DILARANG** untuk AI model endpoints, API base URLs, DB connections, CORS origins, server URLs, health check, product registry | Semua harus pakai VPS IP atau production domain | Hard |
| 2.2 | Wajib gunakan VPS IP atau production domain | VPS 1: `5.189.188.41`, VPS 2: `169.58.155.89`, Domain: `*.devproflow.com`, API publik: `https://api-lumina.devproflow.com`; **API internal (service→service)**: `https://telemetry-internal.devproflow.com` (DNS-only → origin, bypass CF edge; allowlist VPS1+VPS2 — VPS3/publik tidak bisa) | Hard |
| 2.2a | Konvensi `OVERMIND_API_URL` per-host | VPS1: `http://lumina-overmind-api:8000` (docker-name); VPS2/lintas-host: `https://telemetry-internal.devproflow.com`; browser/`NEXT_PUBLIC_*`/webhook/CORS: tetap `api-lumina.devproflow.com` | Hard |
| 2.3 | Berlaku untuk .env, next.config, main.py, Docker compose, MCP config, product registry | — | Hard |
| 2.4 | Exception: Docker internal DNS untuk inter-service container (`http://[service-name]:port`) | Hanya di `docker-compose.yml` | Hard |
| 2.5 | Exception: local dev menggunakan env terpisah, tidak di-commit | `.env.local` di `.gitignore` | Hard |

---

## 2A. VPS Placement & No-Duplicate — HARD RULE (SAKLEK)

> Ringkasan always-on dari §54 (canonical penuh di §54). Owner directive 2026-11-06.

| No | Rule | Status |
|---|---|---|
| 2A.1 | **VPS3 = GPU-mandatory interaktif + egress-residential SAJA** — batch job, cold storage, durable output, model non-GPU-urgent **WAJIB** ke VPS2 (storage) / VPS1 (service CPU) | Hard |
| 2A.2 | **DILARANG duplikat file model/asset** — satu copy canonical per host + symlink; cek `md5sum` sebelum copy. Durable output **DILARANG** parkir di VPS3 (`godgen/out` = staging → sync VPS2) | Hard |
| 2A.3 | Deploy asset besar ke VPS3 **WAJIB** cek `df -h /mnt/lumina-vps3-data` (≥10GB free) + VRAM dulu | Hard |

---

## 3. Deployment Naming

| No | Rule | Detail | Status |
|---|---|---|---|
| 3.1 | Docker container | `lumina-[produk]-[service]` | Hard |
| 3.2 | Nginx config | `[produk]-[service].conf` | Hard |
| 3.3 | PM2 process | `[produk]_[service]` | Hard |
| 3.4 | Docker network | `lumina-[produk]-[service]-net` atau `lumina-[produk]-net` | Hard |
| 3.5 | Volume mount | `lumina-[produk]-[service]-vol` | Hard |

---

## 4. LLM Infrastructure

| No | Rule | Detail | Status |
|---|---|---|---|
| 4.1 | Ollama **dihapus**, migrasi ke llama.cpp | Hemat ~600MB RAM, 15-30% lebih cepat | Hard |
| 4.2 | VPS 2 (chat/thinking/tools, always-on, port 11434) | `qwen3:1.7b` default, `falcon-h1:1.5b-deep` on-demand via `switch-model.sh` — VPS1 tidak menjalankan llama.cpp | Hard |
| 4.3 | VPS 2 (vision/video, on-demand, port 11435) + heavy/campaign (always-on, port 11436) | `qwen3-vl:4b` vision; `qwen3-30b-a3b-abliterated` (Huihui Qwen3-30B-A3B-2507 abliterated MoE) heavy — live 2026-09-28 | Hard |
| 4.4 | Semua endpoint llama.cpp wajib pakai IP VPS, bukan localhost | `http://169.58.155.89:11434/v1` (light), `:11435` (vision), `:11436` (heavy) | Hard |
| 4.5 | Fallback chain AI providers wajib tersedia (re-verified 2026-09-25; +OpenCode 2026-09-28 via serve adapter — Zen free tier client-locked; Gemini demoted ke tail 2026-09-28 — rate-limit flaky) | Groq → GLM → OpenRouter → Mistral → GitHub Models → Cerebras† → Sambanova† → NVIDIA NIM† → OpenCode → Gemini → Local LLM († dead hops parked for auto-revival) | Hard |
| 4.6 | Free providers only di production; paid providers removed | OpenAI/Anthropic/Together dihapus Jul 2026 | Hard |
| 4.7 | Switch model script dan watchdog | `/opt/lumina/ai/switch-model.sh`, `/opt/lumina/ai/watchdog.sh` | Hard |
| 4.8 | Semua key AI provider terpusat di `.env.vps` canonical (lihat 11.7) | Tidak di hardcode di kode | Hard |

### 4.9 Browser & VPS3 Facts (wajib — detail §36/§37)

- Browser **wajib** `acquire_browser` (`core_modules/browser_runtime.py`) — **dilarang** `chromium.launch` langsung. VPS3 host **wajib** `/usr/bin/chromium` (`google-chrome` dilarang di host). OAuth **wajib** `session_vault` — **jangan** re-login berulang.
- VPS3 triple-uplink di balik **CGNAT** → inbound **hanya IPv6** `/64` (prefix rotate, **jangan** hardcode). Alive-check **wajib** announce `lumina-vps3.jsonl` VPS1, age `>5 mnt` = down → WoL `10:7B:44:90:2D:76` (LAN saja — WiFi tidak bisa; suspend = NICs mati). Standing approvals §37: non-destruktif **wajib** langsung, **jangan** konfirmasi ulang.
- VPS3 punya **GPU NVIDIA RTX 3060 Ti 8 GB** (driver 535.309.01) — node render/GPU utama. VPS1 & VPS2 **tidak** punya GPU (CPU-only). Detail §36.7.

### 4.10 Translation Service (`lumina-translate`) — live 2026-10-08

- Endpoint `http://169.58.155.89:8030` (container VPS2, network `lumina-products-network`). Auth `X-API-Key: $LUMINA_TRANSLATE_KEY` (`.env.global` / `.env.lumina-translate`).
- `POST /translate` `{text, source, target}` — plain text. `POST /translate-page` `{html, source, target, engine?}` — **full page**: extract text nodes (skip `script/style/code/pre/noscript/svg`, `translate="no"`, `notranslate`), dedupe, batch `<seg id=N>` → translate → reinsert, HTML utuh keluar.
- Lane order: LiteLLM `lumina-chat`(Groq 120B) → cerebras → sambanova → nvidia → glm → gemini → `lumina-heavy`(local). Fallback terakhir `lumina-translate-nllb` (NLLB-200-600M int8 CTranslate2, **internal-only**, no host port). Force offline: `engine:"nllb"`.
- Cloud Translation API **sengaja tidak** diaktifkan — wajib billing account; service ini penggantinya (rule 4.6 free-only).
- Source: `CORE/lumina-translate/` + `CORE/lumina-translate-nllb/`; compose: `VPS-deploy/docker-compose.lumina-vps2.yml`; port: `PORT-REGISTRY-SSOT.md` 8030.

### 4.11 Office Generation Service (`lumina-office`) — live 2026-10-09

- Endpoint `http://169.58.155.89:8050` (container VPS2, network `lumina-products-network`). Auth `X-API-Key: $LUMINA_OFFICE_KEY` (`.env.global` / `.env.lumina-office`). Internal lanes: `LUMINA_OFFICE_PPTX_URL` (`lumina-office-pptx:8051`) + `LUMINA_OFFICE_CONVERT_URL` (`lumina-office-convert:3000`) — keduanya **internal-only**.
- Render lanes: `POST /render/{docx|xlsx|pptx|pdf}` → `{content_b64, bytes, qa, render_ms}`. docx=docxtpl template (`template` nama di `templates/` atau `template_b64`); xlsx=xlsxwriter (columns/formats/chart); pptx=python-pptx atau `engine:"pptxgenjs"` (sidecar PptxGenJS: combo charts, masters, SVG/GIF); pdf=WeasyPrint.
- `POST /convert` `{file_b64,filename,to:pdf|pdfa}` — Gotenberg LibreOffice lane. `POST /qa/visual` `{kind,baseline_b64,candidate_b64,threshold_pct}` — L2 pixel regression (LibreOffice→PDF→rasterize→diff).
- QA gate fail-closed: OOXML struktural invalid → `422`; PDF non-`%PDF-` header → `422`. Template rules docxtpl: `{%tr`/{%p` tags wajib row/paragraf terpisah (lihat `BOOK-lumina-office.md`).
- Source: `CORE/lumina-office/` + `CORE/lumina-office-pptx/`; compose VPS2; port registry 8050; buku lengkap `E:\ADD New Code\office library\BOOK-lumina-office.md`.

---

## 5. Project Path Mapping & History

| No | Rule | Path / Contoh | Status |
|---|---|---|---|
| 5.1 | Root workspace wajib terdaftar | `E:\Lumina Project` | Hard |
| 5.2 | Core system | `CORE\` → Overmind, Singularity IDE, MarktBit DataHub, Browser, DevFlo System | Hard |
| 5.3 | Core support packages | `packages\` → MCP tools, AI design tools, content engine, GTM engine, dll. | Hard |
| 5.4 | Product repos | `lumina-products-SALE\` → MarktBit, MusicVerse, AuroraToday, MosqueMu, dll. | Hard |
| 5.5 | R&D / non-sale | `lumina-labs NOT-SALE\` | Hard |
| 5.6 | Deployment config | `VPS-deploy\` | Hard |
| 5.7 | Infrastructure as Code | `infrastructure\` → Ansible, Terraform, systemd | Hard |
| 5.8 | Source of truth docs | `docs/00-master/` | Hard |
| 5.9 | Workspaces | `workspaces\` → `.code-workspace` per product | Hard |
| 5.10 | Plans & meta | `C:\Users\Mojavee\.windsurf\plans\` + `Lumina Project\.windsurf\plans\` + `Lumina Project\meta\` | Hard |
| 5.11 | Archive & backup | `archive\`, `backup\`, `_archived_hidden_gems\` | Hard |
| 5.12 | History tracking | Setiap produk wajib punya `HISTORY-[product].md` atau section `## Perubahan Terkini` | Hard |
| 5.13 | **LUMINA_PATHS alias resolver** — jangan searching seluruh tree | `docs/00-master/LUMINA-PATHS-SSOT.md` (flat map) dan `docs/00-master/LUMINA-PATHS-TREE-SSOT.md` (tree per alias) adalah SSOT path. Resolve via `python CORE/lumina-overmind/scripts/lumina-path.py product:marktbit:dir`, PowerShell `Resolve-LuminaPath product:marktbit:dir`, atau `python -m lumina_system_paths product:marktbit:dir` | Hard |
| 5.14 | **Hindari traversal penuh untuk path yang sudah punya alias** | Sebelum pakai `find_by_name`, `rg` global, `Get-ChildItem -Recurse`, atau `os.walk`, cek `LUMINA-PATHS-SSOT.md` dulu. Traversal hanya untuk file/direktori yang benar-benar tidak terdaftar | Hard |

---

## 6. Auto-Update & Synchronization

| No | Rule | Detail | Status |
|---|---|---|---|
| 6.1 | Setiap perubahan path, product, service, port, domain, atau VPS IP wajib dipropagasikan ke semua file terkait | Jika pindah, update semua `.code-workspace`, `docker-compose`, `nginx`, `.env`, `README`, `MEGAPLAN` | Hard |
| 6.2 | Gunakan `scripts/lumina-lint-no-localhost-saklek-fast.py` sebagai pemeriksa otomatis | Regenerasi audit setelah batch perubahan | Hard |
| 6.3 | Buat dan jalankan `scripts/lumina-path-sync-check.py` | Bandingkan struktur folder dengan `LUMINA-MASTER-TASK-INVENTORY-SSOT.md` dan `PORT-REGISTRY-SSOT.md` | Hard |
| 6.4 | `.code-workspace` harus sinkron dengan `docs/00-master/LUMINA-VPS-SCOPE-SSOT.md` | Update jika product aktif/non-aktif berubah | Hard |
| 6.5 | `PORT-REGISTRY-SSOT.md` adalah single source of truth port/domain | Setiap tambah/ubah port wajib registrasi | Hard |
| 6.6 | `LUMINA-MASTER-TASK-INVENTORY-SSOT.md` wajib update setiap Next Action selesai | SOT untuk task, plan, audit, status | Hard |
| 6.7 | **Global Rules** di-edit hanya di `packages/.devin/skills/lumina-global-rules/SKILL.md` | Run `scripts/lumina-sync-global-rules.py` untuk update mirror `.devin/skills/...`; regen `.devin/rules/lumina-core-rules.md` via `scripts/lumina-fix-rules-system.py --only p2`. | Hard |

---

## 7. README / Markdown / Documentation Naming

| No | Rule | Detail | Status |
|---|---|---|---|
| 7.1 | **DILARANG** nama `README.md` polos | ✅ `README-lumina-marktbit.md`, `README-lumina-overmind.md` | Hard |
| 7.2 | MEGAPLAN wajib `[produk]-MEGAPLAN.md` | ✅ `MEGAPLAN-lumina-overmind.md` | Hard |
| 7.3 | Comprehensive blueprint wajib `[produk]-comprehensive-blueprint.md` | ✅ `lumina-webmail-comprehensive-blueprint.md` | Hard |
| 7.4 | Audit / security report wajib `[produk]-AUDIT.md` | ✅ `SECURITY_AUDIT-lumina-overmind.md` | Hard |
| 7.5 | Deployment guide wajib `[produk]-DEPLOYMENT.md` | ✅ `LUMINA-VPS-DEPLOYMENT-GUIDE-SSOT.md` | Hard |
| 7.6 | Status / migration file wajib `[produk]-STATUS.md` / `[produk]-MIGRATION.md` | ✅ `CLOUDFLARE_MIGRATION_STATUS-lumina-musicverse.md` | Hard |
| 7.7 | Semua `.md` spesifik produk wajib mengandung product slug | ❌ `STATUS.md` → ✅ `lumina-overmind-STATUS.md` | Hard |
| 7.8 | File `.md` di `docs/00-master/` boleh generic jika global baseline | `COMPLIANCE_RULES.md`, `04-lumina-i18n-compliance-baseline.md` | Hard |
| 7.9 | Setiap doc wajib punya header metadata: `Version`, `Last Updated`, `Status`, `Scope` | — | Hard |
| 7.11 | File canonical SSOT di `docs/00-master/` **wajib membawa penanda `SSOT` di nama file** | ✅ `LUMINA-SSOT.md`, `PORT-REGISTRY-SSOT.md`, `DEPLOY-STATUS-SSOT.md`, `LUMINA-REAL-STATUS-SSOT.md`; ❌ `LUMINA.md`, `PORT-REGISTRY.md` | Hard |

---

## 8. Security & Code Hardening

| No | Rule | Detail | Status |
|---|---|---|---|
| 8.1 | **DILARANG** `eval()`, `new Function()`, `setTimeout(string)`, `setInterval(string)` | XSS / code injection | Hard |
| 8.2 | **DILARANG** `innerHTML` unsanitized dan `document.write()` | Gunakan `textContent`, DOMPurify, React JSX | Hard |
| 8.3 | **DILARANG** hardcoded secrets, API keys, tokens di repo | Semua secrets di Vault / `.env` / Wrangler / Doppler | Hard |
| 8.4 | `console.log` di production diganti structured logger | `pino`, `winston`, `structlog` | Hard |
| 8.5 | CSP headers wajib di semua frontend | CSP, X-Frame-Options, HSTS, Referrer-Policy, Permissions-Policy | Hard |
| 8.6 | Admin endpoints wajib IP whitelist / MFA | `ADMIN_IP_WHITELIST`, RBAC, MFA | Hard |
| 8.7 | PII hash sebelum storage/index | Email, phone, IP, name masking (GDPR/PDPA) | Hard |
| 8.8 | Audit trail immutable untuk semua user/admin actions | Format: `[TIMESTAMP] [MODULE] [TARGET] [STATUS]` | Hard |
| 8.9 | Request ID wajib di setiap response | `X-Request-ID: UUID v4` | Hard |
| 8.10 | Circuit breaker untuk external APIs | Gate.io, Supabase, Overmind, Stripe, NowPayments | Hard |
| 8.11 | Graceful shutdown dengan SIGTERM/SIGINT handler | Timeout 30s | Hard |
| 8.12 | Pre-commit hook `detect-secrets` wajib aktif | Cegah hardcoded secrets masuk repo | Hard |

---

## 9. Type Safety & Code Quality

| No | Rule | Detail | Status |
|---|---|---|---|
| 9.1 | TypeScript: minimal `strict` mode | Hindari `any` berlebihan | Hard |
| 9.2 | Python: type hints wajib di FastAPI / core modules | Pydantic validation | Hard |
| 9.3 | Unit + integration test coverage > 80% | `pytest --cov`, `jest --coverage` | Hard |
| 9.4 | Regression test sebelum rilis fitur | Jangan break J.A.R.V.I.S / DevFlo / product | Hard |
| 9.5 | `npm audit` / `pip-audit` tidak boleh critical/high | Update vulnerable dependencies | Hard |
| 9.6 | No dead / commented-out code besar | Hapus sebelum commit | Hard |

---

## 10. i18n, l10n & Compliance

| No | Rule | Detail | Status |
|---|---|---|---|
| 10.1 | Target 8+ locale: `en`, `id`, `ms`, `th`, `vi`, `zh`, `ja`, `ar` | `04-lumina-i18n-compliance-baseline.md` | Hard |
| 10.2 | Gunakan ICU MessageFormat | `{count, plural, one {# pesan} other {# pesan}}` | Hard |
| 10.3 | **DILARANG** hardcoded string UI di kode | Semua string dari locale file | Hard |
| 10.4 | Locale routing: `/{locale}/path` | `/id/dashboard`, `/en/dashboard` | Hard |
| 10.5 | RTL support untuk `ar` | `dir="rtl"`, logical CSS properties | Hard |
| 10.6 | Sitemap multi-locale + `hreflang` otomatis | Per produk | Hard |
| 10.7 | Currency / date / number pakai `Intl.*` | `Intl.NumberFormat`, `Intl.DateTimeFormat` | Hard |
| 10.8 | Compliance evidence: GDPR, PDPA, SOC2, ISO27001 | `docs/00-master/04-lumina-i18n-compliance-baseline.md` | Hard |

---

## 11. Deployment & Operations SOP

| No | Rule | Detail | Status |
|---|---|---|---|
| 11.1 | Staging first, **DILARANG** push langsung ke production | SOP Overmind MEGAPLAN | Hard |
| 11.2 | Cross-project compatibility check sebelum rilis | Regression test | Hard |
| 11.3 | Rate limit antar request external: min 5s untuk bot, max 2 req/s/domain untuk scraper | `COMPLIANCE_RULES.md` + MEGAPLAN | Hard |
| 11.4 | Health endpoint `/health` wajib di semua service | Docker / PM2 healthcheck | Hard |
| 11.5 | Prometheus metrics endpoint `/api/metrics` | Counter, histogram, gauge | Hard |
| 11.6 | BCP/DR test berkala untuk Overmind & MarktBit | `LUMINA_OVERMIND_MARKTBIT_AUDIT_GAP_PLAN.md` | Hard |
| 11.7 | **`.env.vps` single-canonical-per-VPS (ENVSYNC 2026-09-24).** File real SATU-SATUNYA: `/opt/lumina/lumina-project/.env.vps` (repo root di VPS). `VPS-deploy/.env.vps` = symlink → `../.env.vps` (atau absolute ke root); `VPS-deploy/.env` = symlink → `../.env.vps`. **DILARANG** membuat copy `.env.vps` kedua yang real — edit SELALU di root path; semua referensi (`./.env.vps`, `../.env.vps`, `../../VPS-deploy/.env.vps`, `.env` interpolation) resolve ke file yang sama. `.env.vps.admin` = exception: file real hanya di `VPS-deploy/`, hanya dibaca `central-postgres-vps1` | canonical = `../.env.vps` symlink convention (identik VPS1+VPS2) | Hard |

---

## 12. Workspace / IDE Configuration

| No | Rule | Detail | Status |
|---|---|---|---|
| 12.1 | Gunakan `.code-workspace` yang sesuai scope | `lumina-vps-active.code-workspace` untuk 8 produk VPS | Hard |
| 12.2 | Search / indexing exclude konsisten | `node_modules`, `.next`, `dist`, `build`, `__pycache__`, `.pnpm` | Hard |
| 12.3 | IDE rule stubs wajib menunjuk ke canonical `packages/.devin/skills/lumina-global-rules/SKILL.md` | `.devin/skills/lumina-global-rules/SKILL.md` (root + per-product) dan `.devin/rules/*` adalah mirror/sync, bukan master. Jalankan `scripts/lumina-sync-global-rules.py` untuk sinkron ulang. | Hard |
| 12.4 | `C:\Users\Mojavee\.windsurf\plans\` untuk personal plans, `docs/00-master/` untuk repo plans | Pisahkan personal vs shared | Hard |
| 12.5 | **Cascade Workflows** | `.windsurf/workflows/*.md` — contoh: `audit-no-localhost`, `deploy-lumina-product`, `regenerate-ssot-docs`, `resolve-stuck-process`, `new-lumina-task`, `security-code-review` | Hard |
  Workflow aktif: **1** (dari 6 yang diklaim sebelumnya)
  - `lumina-audit-no-localhost` → `.windsurf/workflows/lumina-audit-no-localhost.md`
  Workflow lain (deploy, regenerate-ssot-docs, resolve-stuck,
  new-lumina-task, security-code-review) belum dibuat.

12.6 | **Cascade Memories** | `C:\Users\Mojavee\.codeium\windsurf\memories\lumina-*.md` + `global_rules.md` menyimpan konteks persisten project | Hard |
| 12.7 | **Cascade MCP** | `C:\Users\Mojavee\.codeium\windsurf\mcp_config.json` — Exa (web search/fetch), filesystem (`E:\Lumina Project`) | Hard |
  MCP aktif: hanya `exa` (web search).
  Filesystem MCP tidak terpasang di mcp_config.json.

12.8 | **Cascade Hooks** | `E:\Lumina Project\.windsurf\hooks.json` + `scripts/lumina-cascade-hooks.py` untuk governance pre/post action | Hard |
  ⚠️ `hooks.json` dan `lumina-cascade-hooks.py` BELUM ADA.
  Rule ini aspirasional — belum diimplementasikan.


## 13. Documentation Notes & Changelog

| No | Rule | Detail | Status |
|---|---|---|---|
| 13.1 | Setiap dokumen resmi wajib punya `## Perubahan Terkini` atau `CHANGELOG` | Track versi, tanggal, keputusan | Hard |
| 13.2 | Setiap rule / baseline wajib punya evidence / contoh | Jangan abstrak | Hard |
| 13.3 | "Catatan" file `.md` harus bernama jelas | ✅ `catatan-lumina-overmind-deploy.md` | Hard |
| 13.4 | Decision records pakai `DECISION-[product]-[topic].md` | — | Hard |
| 13.5 | Arsip file lama ke `archive/` atau `_archived_hidden_gems/` | Jangan hapus tanpa catatan | Hard |

---

## 14. AI / Assistant Operational Rules

| No | Rule | Detail | Status |
|---|---|---|---|
| 14.1 | Setelah terminal selesai, wajib **close/kill otomatis** | Jangan biarkan proses zombie | Hard |
| 14.2 | Perintah baru wajib di **terminal baru** | Hindari reuse terminal | Hard |
| 14.3 | Jangan menumpuk banyak perintah dalam satu terminal | Satu terminal = satu job | Hard |
| 14.4 | Jika ada perintah membaca file, **wajib baca isinya** | Jangan skip | Hard |
| 14.5 | Jika file besar, baca **bertahap / chunked** | `read_file` dengan `offset` + `limit` | Hard |
| 14.6 | Jangan batch baca yang lama dan menyebabkan stuck | Batasi 50-100 file per batch | Hard |
| 14.7 | Jika membaca folder, **wajib buka isi folder + subfolder** | `list_dir`/`find_by_name` lalu baca file penting | Hard |
| 14.8 | Baca folder bertahap, per level/subfolder | Hindari scan rekursif seluruh project sekaligus | Hard |
| 14.9 | Prioritaskan file relevan, skip `node_modules`/build/dist | `.git`, `node_modules`, `dist`, `build`, `.next`, `__pycache__`, `.pnpm` | Hard |
| 14.10 | **DILARANG HALUSINASI** | Jangan membuat fakta, path, file, function, nilai, atau bukti yang tidak ada. Jika tidak tahu atau tidak bisa diverifikasi, katakan "saya tidak tahu" atau tanya user. | Hard |
| 14.11 | **DILARANG IMPROVISASI** | Jalankan tugas persis sesuai instruksi. Jangan menambahkan rekomendasi, solusi alternatif, fitur ekstra, atau perubahan di luar permintaan kecuali user secara eksplisit meminta. | Hard |
| 14.12 | **Tanya sebelum mengasumsikan** | Jika instruksi ambigu atau ada dua kemungkinan interpretasi, tanyakan user terlebih dahulu. Jangan menebak atau memutuskan sendiri. | Hard |
| 14.13 | **Dilarang frasa validasi kosong** | Jangan memulai jawaban dengan "iya boleh", "baik", "tentu", atau pujian kosong. Langsung ke substansi tugas. | Hard |

---

## 15. Task & Todo Management

| No | Rule | Detail | Status |
|---|---|---|---|
| 15.1 | **DILARANG** loncat-loncat task / phase / todo | Jika task A belum selesai, tidak boleh beralih ke task B yang berbeda arah dan tujuan | Hard |
| 15.1a | Jika muncul task baru yang berbeda arah saat task A berjalan | Task B wajib masuk `todo_list` sebagai `pending` / backlog dan diproses setelah A selesai | Hard |
| 15.2 | Setiap task wajib dikerjakan **sampai selesai** | Jangan berpindah sebelum selesai, kecuali task A di-pause/di-block secara eksplisit | Hard |
| 15.3 | Jika error/berhenti/tidak bisa dilanjutkan, lanjut ke task berikutnya | Laporkan kendala terlebih dahulu | Hard |
| 15.4 | Task yang tidak selesai dipindahkan ke **urutan terakhir / backlog** | Update `todo_list` | Hard |
| 15.5 | Jangan memulai task baru sebelum status task sebelumnya jelas | `completed`, `blocked`, atau `moved_to_backlog` | Hard |
| 15.6 | Berlaku untuk phase MEGAPLAN, todo list, sub-task, crisis SOP | Tidak ada pengecualian | Hard |
| 15.7 | Setiap perpindahan task wajib di-update di `todo_list` dan disampaikan ke user | Transparansi | Hard |
| 15.8 | Jika stuck > 3 attempt, escalate ke user | Jangan loop tanpa progress | Hard |

---

## 16. Governance & Risk Management

| No | Rule | Detail | Status |
|---|---|---|---|
| 16.1 | Backup / snapshot workspace sebelum major changes | `archive\pre-change-snapshot-2026-08-13.zip` | Hard |
| 16.2 | Change management: keputusan arsitektur major di `meta/decisions/` | `meta/decisions/DECISION-[product]-[topic].md` | Hard |
| 16.3 | Code review / PR minimal 1 reviewer sebelum merge | Knowledge sharing + kualitas | Hard |
| 16.4 | On-call / escalation SOP untuk production down | `VPS-deploy/CRISIS_SOP.md` | Hard |
| 16.5 | Wajib pakai Asset Bank (`packages/asset-bank/`) + MCP tools untuk image/video | `god-tier-image-pipeline`, `fal_image_gen`, `ui_visual_loop` | Hard |
| 16.6 | Database migration wajib versioned + rollback script | `migrations/001_add_users.up.sql` + `.down.sql` | Hard |

---

## 17. Product Status & Readiness Reality

**HARD RULE.** Status `running` di `lumina-registry.json`, `PORT-REGISTRY-SSOT.md`, atau `DEPLOY-STATUS-SSOT.md` belum terverifikasi dan kemungkinan besar **outdated**. Asumsikan **belum ada produk Lumina yang benar-benar live** kecuali user telah melakukan deployment manual dan memberikan konfirmasi live.

| No | Rule | Detail | Status |
|---|---|---|---|
| 17.1 | Dilarang melaporkan produk sebagai Production/Enterprise-Ready hanya karena status `running` di registry | Registry hanya catatan alokasi/ancangan, bukan deployment aktif | Hard |
| 17.2 | Wajib verifikasi manual (curl, browser, health check) sebelum menyatakan produk live | `/health`, DNS, SSL, port forward harus benar-benar respons | Hard |
| 17.3 | `DEPLOY-STATUS-SSOT.md` di sub-folder produk seringkali outdate dan menutupi kenyataan belum deploy | Bandingkan dengan kondisi VPS/container/PM2 saat ini | Hard |
| 17.4 | Laporkan status produk dengan kategori realistis: Plan/Prototype, MVP/Staging, atau Ready-to-Deploy | Hindari klaim "Production" tanpa bukti live | Hard |
| 17.5 | Jika registry bertentangan dengan kondisi aktual, SSoT kondisi aktual menang | Update registry/DEPLOY_STATUS setelah deployment benar-benar berhasil | Hard |

---

## 18. Fast Codebase Search & Nodule Exclusion

**HARD RULE.** Dilarang memakai `Get-ChildItem` untuk proses enumerasi, pencarian, audit, dan resolusi apapun. Pola `Get-ChildItem -Recurse -File | Where-Object { $_.FullName -notmatch '...' } | Select-String` sangat lambat karena membuat FileInfo per file, regex manual, dan masuk ke direktori nodule seperti `node_modules`, `.git`, `dist`, `build`, `__pycache__`. Gunakan `ripgrep` (`rg`) sebagai primary. Untuk PowerShell, gunakan helper `Get-LuminaFastFiles` dari `powershell/02-environment/scripts/lumina-fast-files.ps1` — rg-based dengan fallback pruned .NET enumeration.

| No | Rule | Detail | Status |
|---|---|---|---|
| 18.1 | Default tool untuk content search wajib `ripgrep` (`rg`) | Literal search: `rg -F "PATTERN"`; otomatis respect `.gitignore` / `.rgignore` | Hard |
| 18.2 | `.rgignore` atau `.ignore` wajib di root project untuk exclude `node_modules`, `.git`, `.next`, `dist`, `build`, `__pycache__` | Daftar direktori yang tidak perlu di-index / di-search | Hard |
| 18.3 | PowerShell fallback wajib `Get-LuminaFastFiles` dari `powershell/02-environment/scripts/lumina-fast-files.ps1` | Helper rg-based; jika `rg` tidak tersedia akan pakai pruned .NET enumeration. Jangan pakai `Get-ChildItem -Recurse | Where-Object` | Hard |
| 18.4 | `git grep` untuk repo Git-tracked | `git grep -F "PATTERN"` — tidak perlu traversal | Hard |
| 18.5 | IDE workspace search exclude harus sinkron dengan rule 12.2 | `node_modules`, `.next`, `dist`, `build`, `__pycache__`, `.pnpm` | Hard |
| 18.6 | Nama file hasil search / audit wajib lengkap (SAKLEK) | ❌ `search.md` → ✅ `lumina-search-[produk]-[scope].md` | Hard |
| 18.7 | Contoh perintah `Get-LuminaFastFiles` | `Get-LuminaFastFiles -Alias "package:lumina-system-paths:src" -Include "*.py" \| Out-File -Encoding utf8 py-list.txt`; `Get-LuminaFastFiles -Alias "core:lumina-overmind" -AsJson` untuk output model AI | Hard |

---

## 19. Fast Linting & Audit Scanning

**HARD RULE.** Script lint / audit / scanner di Lumina wajib dioptimasi untuk performa. Traversal `os.walk()` + baca file satu per satu + regex terpisah per file tidak boleh menjadi default untuk codebase besar.

| No | Rule | Detail | Status |
|---|---|---|---|
| 19.1 | Default tool untuk lint/scan wajib `ripgrep` (`rg`) kalau tersedia | `rg --json -F "PATTERN"` — pencarian lint bisa jadi 10-50x lebih cepat dari Python murni | Hard |
| 19.2 | Fast path script lint wajib tersedia sebagai alternatif dari script lama | ✅ `scripts/lumina-lint-no-localhost-saklek-fast.py` menggantikan/melengkapi `lumina-lint-no-localhost-saklek-fast.py` | Hard |
| 19.3 | Jika `rg` tidak tersedia, Python scanner wajib pakai paralel processing | `concurrent.futures.ProcessPoolExecutor` / `ThreadPoolExecutor` dengan `max_workers=os.cpu_count()` | Hard |
| 19.4 | Regex pattern wajib digabung dan di-pre-compile | Jangan pakai loop `for pat in patterns: pat.search(line)` — gabung jadi satu `re.finditer()` | Hard |
| 19.5 | Filename pattern matching wajib pre-compile | Konversi `fnmatch` patterns ke compiled regex sekali di awal, jangan `fnmatch.fnmatch()` per file | Hard |
| 19.6 | Direktori nodule wajib di-skip sebelum dibaca | `node_modules`, `.git`, `.next`, `dist`, `build`, `__pycache__`, `.cache`, `.turbo`, `.vercel`, `.pytest_cache` | Hard |
| 19.7 | File >5MB wajib di-skip atau diproses chunked | Hindari `read_text()` pada file besar | Hard |
| 19.8 | Nama file lint/audit result wajib lengkap (SAKLEK) | ❌ `AUDIT.md` → ✅ `LUMINA_NO_LOCALHOST_SAKLEK_AUDIT.md` | Hard |
| 19.9 | **Koleksi file lint jangan pakai `os.walk()` kalau `rg` tersedia** | `scripts/lumina-lint-no-localhost-saklek-fast.py` pakai `rg --files` untuk kumpulkan kandidat SAKLEK (`docker-compose*`, `ecosystem.config.*`, `*.conf`), parallel processing, dan exclude `generated-docs`, `_archive`, `.venv`, `venv`, `site-packages` | Hard |

---

## Catatan Penting

- **Immutable rules:** `lumina-core` safe zone, Overmind neutrality, SAKLEK naming, NO LOCALHOST, VPS IPs/domains, Asset Bank + MCP for image/video, **Product status `running` ≠ live**.
- **Master credentials vault:** `/opt/lumina/lumina-project/.env.vps` (canonical real file per VPS; `VPS-deploy/.env.vps` = symlink ke situ — rule 11.7) — satu-satunya sumber IP, password, API key, secret. Jangan tanyakan ulang jika sudah tersedia.
- **Git & SSOT:** root repo wajib track `docs/`, `CORE/lumina-overmind/`, dan `scripts/`; lihat section 16 untuk Git hygiene.
- **Rule text first, code fixes later.**

---

## 20. Git & SSOT Repository Hygiene

| No | Rule | Detail | Status |
|---|---|---|---|
| 20.1 | Root repo adalah SSOT untuk dokumentasi, registry, deployment, dan orkestrasi | `docs/`, `CORE/lumina-overmind/`, `scripts/`, `VPS-deploy/` (guidelines) di-track di root repo. Kode produk di `packages/` dan `CORE/*/` dikelola sebagai repo terpisah kecuali sudah di-convert ke submodule. | Hard |
| 20.2 | Setiap perubahan produk, port, domain, atau path wajib diikuti `lumina-global-register.py` | Jalankan `python CORE/lumina-overmind/scripts/lumina-global-register.py` lalu commit hasil regenerasi di `docs/00-master/`. | Hard |
| 20.3 | Setiap perubahan canonical `SKILL.md` wajib diikuti sync script | Jalankan `python scripts/lumina-sync-global-rules.py`, lalu commit canonical + mirror `.devin/skills/...` + `.devin/rules/`. | Hard |
| 20.4 | SSOT files di `docs/00-master/` tidak boleh untracked | `LUMINA-SSOT.md`, `LUMINA-PATHS-SSOT.md`, `LUMINA-PATHS-TREE-SSOT.md`, `PORT-REGISTRY-SSOT.md`, `DEPLOY-STATUS-SSOT.md`, `LUMINA-HIERARCHY-SSOT.json`, `SSOT_INDEX.md`, dll. harus `git add` dan `git commit` setelah regenerasi. | Hard |
| 20.5 | Commit message untuk regenerasi SSOT | Gunakan prefix `chore(docs): <deskripsi singkat>`, contoh: `chore(docs): regenerate ssot artifacts`. | Hard |
| 20.6 | `.gitignore` wajib melindungi secrets dan temp files | `*.env*`, `node_modules/`, `dist/`, `backup-*/`, `tmp_*`, `*.log`. Jangan ignore `docs/00-master/LUMINA_*.md` / `LUMINA_*.json`. | Hard |
| 20.7 | Nested package repos tidak di-stage di root tanpa konversi | `packages/*` dan `CORE/*/` tetap ignored sampai diputuskan convert ke submodule atau single monorepo. | Hard |
| 20.8 | Credential / secret / vault tidak boleh commit | `VPS-deploy/.env.vps` dan semua secret vault tetap untracked. | Hard |

## 21. Process Resolution & Cleanup (Lumina Fast Track)

**HARD RULE.** Sebelum menggunakan `Get-ChildItem`, `grep`, atau metode manual lainnya untuk resolusi proses (orphan/stuck proses, migrasi residual, audit naming, dsb.), gunakan `lumina-fast-track resolve-all-proses` sebagai sumber utama alat. Ini adalah metode Fast Track untuk memeriksa dan membersihkan proses sebelum memanggil `rg` atau alat pengecekan/akselerasi lainnya.

| No | Rule | Detail | Status |
|---|---|---|---|
| 21.1 | **Default tool untuk semua process resolution (global scope)** | `lumina-fast-track resolve all proses` atau `lumina-fast-track resolve-all-proses`; target: `supabase`, `docs`, `audit`, `process/orphan/stuck` | Hard |
| 21.2 | **Fallback hanya jika fast-track tidak tersedia** | `Get-CimInstance Win32_Process` untuk proses Windows; `rg` untuk pencarian residual | Hard |
| 21.3 | **Jangan pakai `Get-ChildItem -Recurse \| Select-String` untuk proses resolusi apapun** | Gunakan `lumina-fast-track resolve-all-proses`, lalu `rg` atau `Get-LuminaFastFiles`; `Get-ChildItem` dilarang untuk semua proses resolusi | Hard |
| 21.4 | **Semua resolver wajib terdaftar di Fast Track** | Resolver proses lain ditambahkan sebagai target `resolve`/`resolve-all-proses` | Hard |
| 21.5 | **Global process resolver** | `lumina-fast-track resolve all proses` menangani supabase, docs, audit, dan proses (orphan/stuck). Gunakan `--dry-run` untuk audit; `--kill` untuk terminasi proses. Jangan pakai `Get-ChildItem` untuk proses resolusi. | Hard |

---

## 22. Shared Hidden-Gem Utilities (`lumina-utils`)

> ✂️ Konten dipindah ke `docs/jwt-migration-report.md`
> untuk mengurangi context load model (~15–20 KB).

## 23. Documentation & Registry Reality Pipeline

**HARD RULE.** Seluruh dokumentasi produk, port, domain, dan status deploy wajib bersumber pada **realita VPS/container** melalui pipeline yang dapat diulang. Jangan mengedit `LUMINA-SSOT.md`, `PORT-REGISTRY-SSOT.md`, `DEPLOY-STATUS-SSOT.md`, atau product `<pid>-README.md` secara manual tanpa melewati pipeline ini.

| No | Rule | Detail | Status |
|---|---|---|---|
| 23.1 | Sumber data realitas VPS | `vps1_ps.txt`, `vps2_ps.txt`, `vps1_nginx.txt`, `vps2_nginx.txt` hasil `docker ps` dan nginx configs. Bisa diperbarui otomatis via `reconcile_vps_reality.py --fetch` | Hard |
| 23.2 | Reconcile harian / setelah deploy | Jalankan `python scripts/reconcile_vps_reality.py` (cache lokal) atau `python scripts/reconcile_vps_reality.py --fetch` (SSH langsung ke VPS) untuk menghasilkan `lumina-vps-reality.json` dan laporan realita | Hard |
| 23.3 | `lumina-vps-reality.json` adalah overlay SSOT | `CORE/lumina-overmind/scripts/lumina-global-register.py` memuat dan menimpa status/port/container dari registry | Hard |
| 23.4 | Registry generation | Jalankan `python CORE/lumina-overmind/scripts/lumina-global-register.py --fast` untuk merge manifest dan update `lumina-registry.json` | Hard |
| 23.5 | Artifact & doc sync | Jalankan `python CORE/lumina-overmind/scripts/lumina-global-register.py` (full) untuk regenerate canonical docs: `LUMINA-SSOT.md`, `PORT-REGISTRY-SSOT.md`, `DEPLOY-STATUS-SSOT.md`, trees, env, AGENTS section | Hard |
| 23.6 | Product README naming convention | Di `docs/01-products/<pid>/` wajib `README.md` menjadi `<pid>-README.md`. File lain selain `<pid>-README.md` dan `<pid>-MEGAPLAN.md` tidak di-auto-sync | Hard |
| 23.7 | No plain `README.md` in product subfolders | Gunakan `scripts/audit_docs_restructure.py` dan `scripts/verify_fase11.py` untuk cegah plain README dan duplikat | Hard |
| 23.8 | Archive & outdate strategy | Dokumen usang dipindahkan ke `docs/_archive/`. Jalankan `scripts/restructure_docs.py --apply` untuk konsolidasi duplikat dan rename | Hard |
| 23.9 | Verification setiap perubahan | Jalankan `python scripts/verify_fase11.py` dan `python CORE/lumina-overmind/scripts/generate-registry-artifacts.py --check` sebelum commit | Hard |
| 23.10 | Proteksi `VPS-deploy/` | Dilarang delete/rename apapun di `docs/09-deployment-guides/VPS-deploy/` sebelum verifikasi eksplisit | Hard |
| 23.11 | **DILARANG edit `lumina-registry.json` langsung** | File itu *output* — di-regenerate `lumina-global-register.py` dari manifest `*-product.yaml`. Edit langsung **diam-diam ke-revert** saat regen berikutnya (insiden 2026-10-09: fix `internal-live` VPS3 fleet revert <2 jam). Wajib: edit manifest → regen → `docker cp` registry ke container yang memakainya (reload on mtime) | Hard |
| 23.12 | `status: internal-live` untuk LAN/CGNAT-only | Produk tanpa reachability dari cloud collector (VPS3 di balik CGNAT, laptop) wajib `internal-live`, bukan `live` — `live` memicu HTTP probe `health_check_url` yang selalu timeout → false-DOWN di dashboard. Monitoring tetap jalan via telemetry (`vps3.detail`), bukan probe | Hard |

### 23.1 Flow Regenerasi Standar

```bash
# 1. Fetch realita dari VPS via SSH (non-interaktif)
python scripts/reconcile_vps_reality.py --fetch

# 2. Reconcile (tanpa --fetch kalau txt sudah fresh)
python scripts/reconcile_vps_reality.py

# 3. Update registry
python CORE/lumina-overmind/scripts/lumina-global-register.py --fast

# 4. Regenerate docs
python CORE/lumina-overmind/scripts/lumina-global-register.py

# 5. Verify
python scripts/verify_fase11.py
python CORE/lumina-overmind/scripts/generate-registry-artifacts.py --check
```

### 23.2 Automation Options

- **Cron job di VPS:** reconcile + register setiap 6 jam, lalu `git add docs/00-master/` dan `git push`
- **GitHub Actions:** trigger `workflow_dispatch` atau schedule `cron: 0 */6 * * *`
- **Pre-commit hook:** jalankan `lumina-global-register.py --fast` untuk cek diff, reject commit jika `lumina-registry.json` berubah dan artifacts belum di-regenerate

---

## 24. VPS SSH Access & Tunneling — Local ↔ VPS Fast Track

**HARD RULE.** Semua akses ke VPS Lumina dari Windows wajib menggunakan konfigurasi SSH terpusat di `E:\Lumina Project\env-ssot\ssh`. Dilarang akses langsung `ssh root@<ip>` tanpa config, dan dilarang commit key/password ke repo.

| No | Rule | Detail | Status |
|---|---|---|---|
| 24.1 | SSH config canonical | `E:\Lumina Project\env-ssot\ssh\lumina-vps-ssh-config` | Hard |
| 24.2 | Host aliases | `lumina-vps1` → `5.189.188.41`, `lumina-vps2` → `169.58.155.89` | Hard |
| 24.3 | Identity files | `lumina-vps1` (VPS1), `lumina_mcp` (VPS2), `known_hosts` — semua di `E:\Lumina Project\env-ssot\ssh` | Hard |
| 24.4 | SSH env vault | `E:\Lumina Project\env-ssot\ssh\lumina-vps-ssh.env` berisi `VPS_SSH_CONFIG_PATH`, `VPS1_IP`, `VPS2_IP`, dan root password. Jangan commit. | Hard |
| 24.5 | Remote command execution | `ssh -S none -F "<config>" lumina-vps1 "docker ps --format table"` | Hard |
| 24.6 | Port forwarding / tunnel | `ssh -S none -F "<config>" -L <local_port>:<host>:<remote_port> -N lumina-vps1` untuk local forward; `-R` untuk remote forward. Hanya untuk diagnostic sementara, bukan production mesh. | Hard |
| 24.7 | Ambil realita via SSH | Jalankan `python scripts/reconcile_vps_reality.py --fetch` untuk mengambil `docker ps` dan `nginx -T` dari `lumina-vps1` dan `lumina-vps2` via SSH dan menyimpannya ke `vps1_ps.txt` / `vps2_ps.txt` / `vps1_nginx.txt` / `vps2_nginx.txt`. Tanpa `--fetch`, script membaca cache lokal. | Hard |
| 24.8 | Jangan expose root password | Password root hanya dari `lumina-vps-ssh.env`; jangan hardcode di script maupun skill. | Hard |

### 24.1 Windows OpenSSH — No ControlMaster / Connection Multiplexing

**Masalah:** Windows OpenSSH **tidak mendukung** `ControlMaster` / `ControlPath` / `ControlPersist`. Jika config atau perintah mencoba connection multiplexing, muncul error seperti:

```text
getsockname failed: Not a socket
Read from remote host ...: Unknown error
```

**Solusi:** Pastikan setiap `ssh`/`scp`/`rsync` dari Windows menonaktifkan ControlMaster:

1. **Config canonical** (`E:\Lumina Project\env-ssot\ssh\lumina-vps-ssh-config` dan `C:\Users\Mojavee\.ssh\config`) harus memakai:
   - `ControlMaster no`
   - `ControlPath none`

2. **Override di perintah** bila config eksternal berisi `ControlMaster auto` (atau bila config tidak terkontrol):
   - `ssh -S none -F "<config>" lumina-vps1 ...`
   - `scp -o ControlMaster=no -o ControlPath=none -F "<config>" ...`

```ssh_config
# Lumina VPS SSH config — Windows OpenSSH
# Windows OpenSSH does NOT support ControlMaster / connection multiplexing.

Host lumina-vps1 5.189.188.41
    HostName 5.189.188.41
    User root
    IdentityFile "E:/Lumina Project/env-ssot/ssh/lumina-vps1"
    IdentitiesOnly yes
    StrictHostKeyChecking no
    UserKnownHostsFile "E:/Lumina Project/env-ssot/ssh/known_hosts"
    AddressFamily inet
    GSSAPIAuthentication no
    ServerAliveInterval 60
    ServerAliveCountMax 3
    ControlMaster no
    ControlPath none
    Compression yes
    PreferredAuthentications publickey

Host lumina-vps2 169.58.155.89
    HostName 169.58.155.89
    User root
    IdentityFile "E:/Lumina Project/env-ssot/ssh/lumina_mcp"
    IdentitiesOnly yes
    StrictHostKeyChecking no
    UserKnownHostsFile "E:/Lumina Project/env-ssot/ssh/known_hosts"
    AddressFamily inet
    GSSAPIAuthentication no
    ServerAliveInterval 60
    ServerAliveCountMax 3
    ControlMaster no
    ControlPath none
    Compression yes
    PreferredAuthentications publickey

Host *
    AddressFamily inet
    GSSAPIAuthentication no
    ServerAliveInterval 60
    ServerAliveCountMax 3
    ControlMaster no
    ControlPath none
    Compression yes
    BatchMode yes
```

**Impact:**
- Tidak ada `ControlMaster` speedup di Windows OpenSSH.
- Semua runbook dan script wajib memakai `-S none` atau `-o ControlMaster=no -o ControlPath=none`.
- Menghindari `getsockname failed / Unknown error` saat deploy.

### 24.2 Hidden Gem: rsync --partial --checksum (Bash Deploy)

`VPS-deploy/lumina-vps-deploy.sh` sudah pakai `rsync -az --delete`. Optimasi tambahan untuk transfer yang lebih cepat dan akurat:

```bash
rsync -azP --partial --checksum --delete \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='.pnpm-store' \
  --exclude='.next' \
  --exclude='__pycache__' \
  --exclude='*.pyc' \
  --exclude='audits' \
  --exclude='docs' \
  -e "ssh -S none -F '$SSH_CONFIG' -o ConnectTimeout=15" \
  . "$VPS_HOST:$REMOTE_DIR/"
```

**Penjelasan opsi:**
- `-z` — compress saat transfer (lebih cepat untuk teks/code)
- `-P` — `--partial` + `--progress` (resume + progress real-time)
- `--partial` — resume transfer yang terputus, tidak restart dari 0
- `--checksum` — skip file yang checksum-nya sama (lebih akurat dari timestamp+size)
- `--delete` — hapus file di remote yang tidak ada di local (keep in sync)

### 24.3 Hidden Gem: Remote Docker Compose — Deploy 1 Service Saja

Untuk perubahan kecil, tidak perlu sync seluruh project. Sync 1 file dan rebuild hanya 1 service:

```powershell
# PowerShell: sync 1 file dan rebuild 1 service
$cfg = "E:\Lumina Project\env-ssot\ssh\lumina-vps-ssh-config"
scp -o ControlMaster=no -o ControlPath=none -F $cfg "VPS-deploy/docker-compose.lumina-vps1.yml" "lumina-vps1:/opt/lumina/lumina-project/VPS-deploy/"
ssh -S none -F $cfg lumina-vps1 "cd /opt/lumina/lumina-project && docker compose -f VPS-deploy/docker-compose.lumina-vps1.yml up -d --build --no-deps overmind-api"
```

**`--no-deps`** = skip rebuild dependency services. Impact: deploy 1 service ~30 detik vs full deploy ~5 menit.

### 24.4 Hidden Gem: SSH ProxyJump — Akses VPS2 via VPS1

Jika VPS2 tidak bisa diakses langsung tapi VPS1 bisa:

```ssh_config
Host lumina-vps2-via-vps1
    HostName 169.58.155.89
    ProxyJump lumina-vps1
    IdentityFile "E:\Lumina Project\env-ssot\ssh\lumina_mcp"
```

```bash
# Pakai via proxy
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps2-via-vps1 "docker ps"
```

### 24.5 Deploy Scripts Reference

| Script | Fungsi | Platform | Perintah |
|---|---|---|---|
| `VPS-deploy/lumina-vps-deploy.sh` | rsync + docker compose build/up + health check | Bash/WSL | `bash VPS-deploy/lumina-vps-deploy.sh vps1 5.189.188.41` |
| `VPS-deploy/lumina-vps-deploy.ps1` | tar+scp sync + docker compose build/up + health check | **Windows native** | `.\VPS-deploy\lumina-vps-deploy.ps1 vps1 5.189.188.41` |
| `VPS-deploy/p4-deploy-vps1.sh` | Phase 4 VPS1 + monitoring + smoke test | Bash | `bash VPS-deploy/p4-deploy-vps1.sh` |
| `VPS-deploy/p4-deploy-vps2.sh` | Phase 4 VPS2 + smoke test | Bash | `bash VPS-deploy/p4-deploy-vps2.sh` |
| `VPS-deploy/p4-pre-deploy-check.sh` | Cek docker, disk, memory sebelum deploy | Bash | `bash VPS-deploy/p4-pre-deploy-check.sh` |
| `VPS-deploy/p4-rollback.sh` | Rollback ke image sebelumnya | Bash | `bash VPS-deploy/p4-rollback.sh vps1` |
| `VPS-deploy/VPS-SETUP.sh` | Provisioning VPS baru (Docker, Node, Python, Nginx, Certbot) | Bash | `bash VPS-deploy/VPS-SETUP.sh vps1` |
| `scripts/reconcile_vps_reality.py` | Fetch `docker ps` + `nginx -T` dari VPS via SSH | Cross | `python scripts/reconcile_vps_reality.py --fetch` |

### 24.6 One-Liner Remote Command Reference

**Status & diagnostik cepat:**

```bash
# Status semua container
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'"

# Restart 1 service
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "docker restart lumina-overmind-api"

# Stream logs real-time dari local
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "docker logs -f --tail 100 lumina-overmind-api"

# Cek disk + memory sekaligus
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "echo 'DISK:'; df -h /; echo 'MEM:'; free -h"

# Validasi nginx config
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "docker exec lumina-overmind-nginx nginx -t"

# Tail semua compose logs
ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "cd /opt/lumina/lumina-project && docker compose -f VPS-deploy/docker-compose.lumina-vps1.yml logs -f --tail 50"
```

**PowerShell native (Windows tanpa WSL):**

```powershell
$cfg = "E:\Lumina Project\env-ssot\ssh\lumina-vps-ssh-config"

ssh -S none -F $cfg lumina-vps1 "docker ps --format 'table {{.Names}}`t{{.Status}}`t{{.Ports}}'"
ssh -S none -F $cfg lumina-vps1 "docker restart lumina-overmind-api"
ssh -S none -F $cfg lumina-vps1 "docker logs -f --tail 100 lumina-overmind-api"
```

### 24.7 Tunneling & Database Access

```bash
# Local forward: akses PostgreSQL VPS dari local via port 5433
ssh -S none -F ".../lumina-vps-ssh-config" -L 5433:5.189.188.41:5432 -N lumina-vps1

# Akses dari local
psql -h localhost -p 5433 -U postgres

# Remote forward: expose local service ke VPS
ssh -S none -F ".../lumina-vps-ssh-config" -R 9000:localhost:3000 -N lumina-vps1
```

### 24.8 Integrasi Pipeline

```bash
# 1. Fetch realita dari VPS otomatis via SSH (tanpa prompt)
python scripts/reconcile_vps_reality.py --fetch

# Atau manual:
# ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "docker ps" > vps1_ps.txt
# ssh -S none -F ".../lumina-vps-ssh-config" lumina-vps1 "nginx -T" > vps1_nginx.txt
# python scripts/reconcile_vps_reality.py

# 2. Reconcile
python scripts/reconcile_vps_reality.py

# 3. Regenerate docs
python CORE/lumina-overmind/scripts/lumina-global-register.py
```

### 24.9 Speed Reference — Pilih Cara yang Tepat

| Skenario | Cara | Estimasi Waktu |
|---|---|---|
| Eksekusi 1 command di VPS | `ssh -S none -F $cfg lumina-vps1 "command"` | < 2 detik (tanpa ControlMaster di Windows OpenSSH) |
| Deploy 1 service | scp 1 file + `docker compose up -d --build --no-deps <svc>` | ~30 detik |
| Deploy full (Windows) | `lumina-vps-deploy.ps1` (tar+scp) | ~3-5 menit |
| Deploy full (Bash) | `lumina-vps-deploy.sh` (rsync) | ~2-4 menit |
| Fetch VPS state | `python scripts/reconcile_vps_reality.py --fetch` | ~10-20 detik |
| Cek status VPS | `ssh -S none -F $cfg lumina-vps1 "docker ps"` | < 2 detik |
| Akses DB VPS dari local | SSH tunnel `-L 5433:...:5432` | instant setelah tunnel |

### 24.10 Hidden Gem: SSH Config Advanced Flags — Deep Dive

Flags SSH config yang jarang dipakai tapi sangat berguna untuk workflow VPS-local:

| Flag | Fungsi | Contoh |
|---|---|---|
| `Compression yes` | Compress semua SSH traffic (berguna untuk koneksi lambat/remote) | `Compression yes` |
| `ServerAliveInterval 30` | Kirim keepalive setiap 30 detik (anti-disconnect) | `ServerAliveInterval 30` |
| `ServerAliveCountMax 3` | Disconnect setelah 3x keepalive gagal (90 detik) | `ServerAliveCountMax 3` |
| `TCPKeepAlive yes` | Enable TCP-level keepalive | `TCPKeepAlive yes` |
| `LogLevel QUIET` | Suppress SSH warning noise untuk scripting | `LogLevel QUIET` |
| `UserKnownHostsFile` | Custom known_hosts path (isolasi per project) | `UserKnownHostsFile "E:\Lumina Project\env-ssot\ssh\known_hosts"` |
| `StrictHostKeyChecking accept-new` | Auto-accept host key baru, tapi reject key yang berubah | `StrictHostKeyChecking accept-new` |
| `RemoteCommand` | Auto-execute command setiap connect (tanpa quote) | `RemoteCommand cd /opt/lumina/lumina-project && bash` |
| `RequestTTY auto` | Auto-request TTY untuk interactive command | `RequestTTY auto` |

**Config optimal untuk Lumina VPS:**

```ssh_config
Host lumina-vps1 lumina-vps2
    ControlMaster no
    ControlPath none
    # ControlPersist disabled (Windows OpenSSH tidak mendukung)
    BatchMode yes
    Compression yes
    ServerAliveInterval 30
    ServerAliveCountMax 3
    TCPKeepAlive yes
    ConnectTimeout 10
    LogLevel QUIET
    StrictHostKeyChecking accept-new
    UserKnownHostsFile "E:\Lumina Project\env-ssot\ssh\known_hosts"
```

### 24.11 Hidden Gem: rsync Advanced Flags — Deep Dive

Flags rsync yang jarang dipakai tapi critical untuk deploy accuracy:

| Flag | Fungsi | Kapan Pakai |
|---|---|---|
| `--partial` | Resume transfer yang terputus, tidak restart dari 0 | Koneksi tidak stabil |
| `--partial-dir=.rsync-partial` | Simpan partial file di dir tersembunyi (lebih clean) | Deploy production |
| `--checksum` | Skip by checksum, bukan timestamp+size (lebih akurat) | Pastikan sync 100% akurat |
| `--inplace` | Update file di tempat (tanpa temp file) — hemat disk I/O | File besar yang sering berubah |
| `--append` | Append data ke file yang sudah ada (tanpa re-transfer) | Log file, data append-only |
| `--append-verify` | Append + verify checksum existing data | Log file critical |
| `--whole-file` | Skip delta algorithm, transfer file utuh (lebih cepat untuk file kecil) | Banyak file kecil (code) |
| `--delete-excluded` | Hapus juga file yang di-exclude di remote | Clean sync total |
| `--delay-updates` | Tahan semua update sampai akhir, lalu swap sekaligus | Minimize downtime saat deploy |
| `--backup --backup-dir` | Backup file yang akan di-overwrite | Rollback safety |
| `--max-size=50M` | Skip file lebih besar dari 50MB | Hindari transfer file besar |
| `--include` + `--exclude` | Pattern matching granular | Sync selektif |
| `--info=progress2` | Progress bar overall (bukan per-file) | Monitoring transfer |
| `--link-dest` | Hardlink ke backup sebelumnya (snapshot-style) | Incremental backup |

**Deploy optimal dengan delay-updates (minimize downtime):**

```bash
rsync -azP --partial --checksum --delete --delay-updates \
  --partial-dir=.rsync-partial \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='.pnpm-store' \
  --exclude='.next' \
  --exclude='__pycache__' \
  --exclude='*.pyc' \
  --exclude='audits' \
  --exclude='docs' \
  --info=progress2 \
  -e "ssh -S none -F '$SSH_CONFIG' -o ConnectTimeout=15" \
  . "$VPS_HOST:$REMOTE_DIR/"
```

**`--delay-updates`** = semua file di-transfer ke temp dir dulu, lalu di-swap sekaligus di akhir. Service tidak melihat state setengah-transfer.

### 24.12 Hidden Gem: Docker Context — Remote Docker Tanpa SSH Manual

Docker context memungkinkan `docker` command di local mengeksekusi di VPS **tanpa SSH manual**:

```bash
# Buat context untuk VPS1
docker context create lumina-vps1 --docker "host=ssh://lumina-vps1"

# Pakai context
docker context use lumina-vps1

# Sekarang semua docker command langsung execute di VPS1
docker ps
docker compose -f VPS-deploy/docker-compose.lumina-vps1.yml up -d --build
docker logs -f lumina-overmind-api

# Kembali ke local
docker context use default
```

**Impact:** Tidak perlu wrap setiap command dengan `ssh -S none -F ...`. Docker CLI otomatis route ke VPS via SSH (tanpa ControlMaster karena Windows OpenSSH tidak mendukung).

### 24.13 Hidden Gem: SSHFS — Mount VPS Filesystem ke Windows

SSHFS memungkinkan mount direktori VPS ke Windows Explorer seperti drive lokal:

```bash
# Windows (via WinFSP + SSHFS-Win)
# Install: https://github.com/winfsp/sshfs-win
# Mount via Explorer: \\sshfs\root@lumina-vps1\opt\lumina\lumina-project

# Atau via command line
sshfs root@lumina-vps1:/opt/lumina/lumina-project Z: -o "IdentityFile=.../lumina-vps1,reconnect,ServerAliveInterval=15"
```

**Use case:** Edit file VPS langsung dari VS Code/Explorer tanpa sync. Untuk perubahan cepat (config tweak, hotfix).

**Warning:** Tidak cocok untuk operasi I/O intensif (build, npm install). Gunakan hanya untuk edit file config.

### 24.14 Hidden Gem: Mosh — SSH Pengganti yang Anti-Disconnect

Mosh (Mobile Shell) bertahan dari WiFi switching, sleep/wake, dan IP change:

```bash
# Install di VPS
apt install mosh -y

# Connect dari local (butuh mosh client di Windows)
mosh --ssh="ssh -S none -F .../lumina-vps-ssh-config" lumina-vps1
```

**Keunggulan:**
- Tidak disconnect saat WiFi switch atau laptop sleep
- Responsive bahkan dengan latency 200ms+ (local echo)
- Reconnect otomatis saat IP change

**Limitasi:** Tidak support port forwarding/tunneling. Hanya untuk interactive session.

### 24.15 Hidden Gem: Remote Port Knocking — Security Layer

Untuk VPS yang tidak expose SSH port ke publik, port knocking membuka port hanya setelah sequence knock:

```bash
# Di VPS: install knockd
apt install knockd -y

# Konfigurasi /etc/knockd.conf
[openSSH]
    sequence = 7000,8000,9000
    seq_timeout = 10
    command = ufw allow from %IP to any port 22
    tcpflags = syn

[closeSSH]
    sequence = 9000,8000,7000
    command = ufw deny from %IP to any port 22
    tcpflags = syn

# Dari local: knock sebelum SSH
knock 5.189.188.41 7000 8000 9000
ssh -S none -F .../lumina-vps-ssh-config lumina-vps1
```

### 24.16 Hidden Gem: Parallel SSH — Eksekusi di Multiple VPS Sekaligus

Untuk eksekusi command yang sama di VPS1 dan VPS2 secara paralel:

```bash
# Pakai pssh (parallel-ssh)
pssh -H "lumina-vps1 lumina-vps2" -x "-F .../lumina-vps-ssh-config" "docker ps"

# Atau manual dengan background process
for host in lumina-vps1 lumina-vps2; do
  ssh -S none -F $cfg $host "docker ps --format 'table {{.Names}}\t{{.Status}}'" &
done
wait
```

**Atau PowerShell parallel:**

```powershell
$cfg = "D:/.../lumina-vps-ssh-config"
$hosts = @("lumina-vps1", "lumina-vps2")
$results = $hosts | ForEach-Object -Parallel {
    ssh -S none -F $using:cfg $_ "docker ps --format 'table {{.Names}}`t{{.Status}}'"
} -ThrottleLimit 2
$results
```

### 24.17 Hidden Gem: SSH Exit Code Forwarding — Script Accuracy

SSH meneruskan exit code dari remote command. Ini critical untuk script accuracy:

```bash
# Exit code dari remote command diteruskan ke local
ssh -S none -F $cfg lumina-vps1 "docker compose -f .../docker-compose.yml up -d --build"
echo $?  # 0 = sukses, non-zero = gagal

# Dalam script (set -e akan catch)
set -euo pipefail
ssh -S none -F $cfg lumina-vps1 "docker compose ... up -d --build"  # gagal = script stop
```

**Tanpa SSH exit code forwarding**, script tidak tahu jika remote command gagal. Semua deploy scripts Lumina sudah pakai `set -euo pipefail` yang memanfaatkan ini.

### 24.18 Hidden Gem: tar over SSH dengan Exclude Real-Time

Untuk Windows native (tanpa rsync), `tar` bisa exclude saat packing:

```powershell
# PowerShell: tar dengan exclude pattern
tar -czf - `
    --exclude .git `
    --exclude node_modules `
    --exclude .pnpm-store `
    --exclude .next `
    --exclude __pycache__ `
    --exclude '*.pyc' `
    --exclude audits `
    --exclude docs `
    . | ssh -S none -F $cfg lumina-vps1 "cd /opt/lumina/lumina-project && tar -xzf -"
```

**Keunggulan vs scp:** Transfer dalam 1 stream (single SSH connection), tidak perlu file temp di disk. `lumina-vps-deploy.ps1` sudah pakai pola ini tapi dengan file temp — versi di atas lebih cepat (stream langsung).

### 24.19 Hidden Gem: SSH BatchMode untuk Scripting Non-Interaktif

`BatchMode=yes` di SSH config mencegah password prompt hang. Jika key tidak valid, SSH langsung gagal (tidak hang menunggu input):

```ssh_config
Host lumina-vps1 lumina-vps2
    BatchMode yes
```

**Tanpa BatchMode:** Jika key expired/invalid, SSH hang menunggu password prompt → script stuck selamanya.
**Dengan BatchMode:** SSH langsung exit dengan error code 255 → script catch error dan fail fast.

`reconcile_vps_reality.py` sudah pakai `BatchMode=yes` via `-o` flag. Deploy scripts sebaiknya juga.

### 24.20 Hidden Gem: SSH StrictHostKeyChecking accept-new

`StrictHostKeyChecking accept-new` auto-accept host key baru tapi **reject** jika key berubah (man-in-the-middle detection):

```ssh_config
Host lumina-vps1 lumina-vps2
    StrictHostKeyChecking accept-new
```

| Setting | Behavior |
|---|---|
| `yes` | Reject jika host key tidak ada di known_hosts (harus manual add) |
| `no` | Auto-accept semua, bahkan jika key berubah (BERBAHAYA) |
| `accept-new` | Auto-accept key baru, tapi reject jika key berubah (AMAN & PRATIS) |

### 24.21 Hidden Gem: Docker Compose Remote Build dengan --build-arg

Untuk deploy dengan environment-specific build args tanpa ubah Dockerfile:

```bash
ssh -S none -F $cfg lumina-vps1 "cd /opt/lumina/lumina-project && \
  docker compose -f VPS-deploy/docker-compose.lumina-vps1.yml build \
  --build-arg NODE_ENV=production \
  --build-arg API_URL=https://api-lumina.devproflow.com \
  --no-cache \
  overmind-api"
```

### 24.22 Hidden Gem: Remote Docker Exec — Masuk Container dari Local

```bash
# Masuk ke container di VPS dari local (interactive shell)
ssh -S none -F $cfg -t lumina-vps1 "docker exec -it lumina-overmind-api bash"

# Jalankan command di container dari local (non-interactive)
ssh -S none -F $cfg lumina-vps1 "docker exec lumina-overmind-api python -c 'import sys; print(sys.version)'"

# Copy file dari container ke local (via VPS)
ssh -S none -F $cfg lumina-vps1 "docker cp lumina-overmind-api:/app/logs/error.log /tmp/error.log"
scp -o ControlMaster=no -o ControlPath=none -F $cfg lumina-vps1:/tmp/error.log ./error.log
```

`-t` flag = force pseudo-terminal untuk interactive session.

### 24.23 Hidden Gem: SSH LocalCommand — Auto-Run Script Setelah Connect

```ssh_config
Host lumina-vps1-deploy
    HostName 5.189.188.41
    IdentityFile ".../lumina-vps1"
    PermitLocalCommand yes
    LocalCommand echo "Connected to VPS1 at $(date)" >> ~/lumina-ssh.log
```

Setiap kali connect ke `lumina-vps1-deploy`, timestamp dicatat ke log. Berguna untuk audit trail SSH access.

### 24.24 Hidden Gem: SSH Escape Character — Suspend Session

Saat SSH session berjalan, tekan `Enter ~ ?` untuk melihat daftar escape command:

```
Supported escape sequences:
  ~.   - terminate connection
  ~B   - send a BREAK
  ~C   - open a command line
  ~R   - request rekey
  ~^Z  - suspend ssh
  ~#   - list forwarded connections
  ~&   - background ssh (when waiting for connections to terminate)
  ~?   - this message
  ~~   - send the escape character by typing it twice
```

**`~^Z`** = suspend SSH ke background, kembali dengan `fg`. Berguna untuk switch antar VPS session tanpa disconnect.

### 24.25 Speed Reference — Updated dengan Hidden Gems

| Skenario | Cara | Estimasi Waktu | Speedup dari |
|---|---|---|---|
| Eksekusi 1 command | `ssh -S none -F $cfg lumina-vps1 "cmd"` | < 0.5 detik | 3-5x |
| Eksekusi paralel 2 VPS | `pssh` / PowerShell `-Parallel` | < 2 detik | 2x dari sekuensial |
| Deploy 1 service | scp + `docker compose --no-deps` | ~30 detik | 10x dari full deploy |
| Deploy 1 service (Docker Context) | `docker context use lumina-vps1` + `docker compose --no-deps` | ~25 detik | skip SSH wrapping |
| Deploy full (Windows stream) | `tar | ssh` (stream langsung, tanpa temp file) | ~2-3 menit | 1.5x dari tar+scp |
| Deploy full (Bash) | `rsync -azP --partial --checksum --delay-updates` | ~2-3 menit | 1.5x dari rsync basic |
| Edit config VPS | SSHFS mount + edit di VS Code | instant | skip sync entirely |
| Interactive session | Mosh (anti-disconnect) | instant | tidak putus saat WiFi switch |
| Fetch VPS state | `reconcile_vps_reality.py --fetch` | ~5-10 detik | 2x |
| Akses DB VPS | SSH tunnel `-L` | instant | — |
| Masuk container VPS | `ssh -t ... "docker exec -it ..."` | < 1 detik | — |

---

## 25. Docker Buildx Prerequisite (Wajib Install)

**HARD RULE.** `docker compose build` memerlukan **buildx >= 0.17**. Tanpa buildx, build gagal dengan error `compose build requires buildx 0.17 or later` atau `Docker Compose is configured to build using Bake, but buildx isn't installed`. Buildx **wajib terinstall** di semua VPS sebelum melakukan docker compose build.

| No | Rule | Detail | Status |
|---|---|---|---|
| 25.1 | **Buildx wajib terinstall** di VPS 1 dan VPS 2 sebelum `docker compose build` | Tanpa buildx, `docker compose build` tidak akan berfungsi | Hard |
| 25.2 | Versi minimum: **buildx v0.25.0** | `docker buildx version` wajib return >= v0.25.0 | Hard |
| 25.3 | Install command (VPS Linux amd64) | `mkdir -p /usr/local/lib/docker/cli-plugins && curl -sSL https://github.com/docker/buildx/releases/download/v0.25.0/buildx-v0.25.0.linux-amd64 -o /usr/local/lib/docker/cli-plugins/docker-buildx && chmod +x /usr/local/lib/docker/cli-plugins/docker-buildx` | Hard |
| 25.4 | Verifikasi setelah install | `docker buildx version` wajib return versi sebelum lanjut ke build | Hard |
| 25.5 | Jika buildx sudah terinstall tapi versi lama (< 0.17) | Reinstall dengan versi terbaru menggunakan command di 25.3 | Hard |
| 25.6 | Cek sebelum build | Jalankan `docker buildx version` sebelum `docker compose build` untuk memastikan buildx tersedia | Hard |

### 25.1 Contoh Install & Verifikasi

```bash
# Install buildx v0.25.0
mkdir -p /usr/local/lib/docker/cli-plugins
curl -sSL https://github.com/docker/buildx/releases/download/v0.25.0/buildx-v0.25.0.linux-amd64 \
  -o /usr/local/lib/docker/cli-plugins/docker-buildx
chmod +x /usr/local/lib/docker/cli-plugins/docker-buildx

# Verifikasi
docker buildx version
# Expected: github.com/docker/buildx v0.25.0 ...

# Lanjut ke build
docker compose -f docker-compose.vps2.yml build --no-cache <service>
```

---

## 26. Reference: Get-ChildItem Optimization Hidden Gems — Deep Dive

> **DISCLAIMER:** Dokumen ini adalah **cadangan/referensi saja**. Semua aturan di `packages/.devin/skills/lumina-global-rules/SKILL.md` Section 18 (Fast Codebase Search) dan Section 21 (Process Resolution) tetap menjadi **single source of truth**. Bagian ini tidak mengubah, mengganti, atau override aturan yang sudah ada.

---

### Prompt Template

```
Saya butuh enumerasi file/direktori dengan Get-ChildItem yang secepat mungkin dan tanpa loop manual. Gunakan kombinasi hidden gems berikut:

--- TINGKAT 1: Parameter Get-ChildItem (Provider-Side) ---
1. -LiteralPath (bukan -Path) — skip wildcard expansion, hindari recursive search bug
2. -Filter (bukan -Include atau Where-Object) — provider-side filtering via Win32 API
3. -File atau -Directory — provider-side type filter, skip setengah hasil
4. -Depth N (bukan -Recurse) — batasi rekursi sedini mungkin
5. -Name — skip FileInfo/DirectoryInfo object creation + ETS property inflation
6. -Attributes — provider-level attribute filter dengan operator +, ,, !
7. -ErrorAction SilentlyContinue — skip access denied tanpa exception handling

--- TINGKAT 2: Dynamic Parameters Tersembunyi ---
8. -Hidden / -System / -ReadOnly — shortcut switch untuk attribute filter
9. -NewerThan / -OlderThan — filter by LastWriteTime di provider level (bukan Where-Object)

--- TINGKAT 3: .NET Direct Call (Bypass PowerShell) ---
10. [System.IO.Directory]::EnumerateFileSystemEntries() — tercepat, lazy IEnumerable
11. EnumerationOptions dengan IgnoreInaccessible=true — skip access denied tanpa try/catch
12. EnumerationOptions dengan MatchType=Win32 — pakai Win32 wildcard bukan regex
13. EnumerationOptions dengan MaxRecursionDepth — batasi depth di .NET level

Pola satu baris optimal (Get-ChildItem):
Get-ChildItem -LiteralPath "<PATH>" -Recurse -File -Filter "<PATTERN>" -Name -ErrorAction SilentlyContinue

Pola .NET tercepat (bypass PowerShell entirely):
$opts = [System.IO.EnumerationOptions]::new()
$opts.RecurseSubdirectories = $true
$opts.IgnoreInaccessible = $true
$opts.MatchType = [System.IO.MatchType]::Win32
$opts.AttributesToSkip = [System.IO.FileAttributes]::System
[System.IO.Directory]::EnumerateFileSystemEntries("<PATH>", "<PATTERN>", $opts)

Jika butuh metadata (Length, LastWriteTime), hapus -Name.
Jika tidak butuh recurse penuh, ganti -Recurse dengan -Depth N.

Catatan praktis untuk Lumina:

- Source file hidden gem: `E:\Lumina Project\powershell\02-environment\scripts\lumina-fast-files.ps1`
- Load otomatis di PowerShell profile:
  - `C:\Users\Mojavee\Documents\PowerShell\Microsoft.PowerShell_profile.ps1`
  - `C:\Users\Mojavee\Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1`
- Function tersedia: `Get-LuminaFastFiles`, `Get-LuminaFastDirectories`
- Script yang sudah dimigrasi dari `Get-ChildItem -Recurse`:
  - `CORE/lumina-overmind/MASTER_EXECUTION_SCRIPT.ps1`
  - `CORE/lumina-overmind/EXECUTE_PHASE_1_TO_4_WINDOWS.ps1`
  - `CORE/lumina-overmind/scripts/audit-and-migrate-all-docs.ps1`
  - `powershell/03-icons-assets/scripts/distribute-chrome-icons.ps1`
  - `powershell/03-icons-assets/scripts/fix-tauri-icons.ps1`
  - `powershell/07-ide-tooling/scripts/lumina-install-ripgrep.ps1`

Untuk codebase search/audit di Lumina, tetap gunakan `Get-LuminaFastFiles` atau `rg` langsung sesuai Section 18 Global Rules.
```

---

### Daftar Hidden Gems Lengkap — Deep Dive

#### 1. -Filter vs -Include vs Where-Object (Provider-Side vs Client-Side)

**Mekanisme internal:** `-Filter` diteruskan langsung ke Windows filesystem API (`FindFirstFileEx`/`FindNextFileEx`). File yang tidak match **tidak pernah dibuat sebagai objek PowerShell**. `-Include` dan `Where-Object` membuat `FileInfo`/`DirectoryInfo` untuk **setiap file** dulu, baru difilter di PowerShell pipeline.

Dari dokumentasi Microsoft Learn:
> The **Include** and **Exclude** are applied by PowerShell **after** file enumeration.

Dari SharePointDiary benchmark:
> The -Filter parameter is significantly faster because it's processed at the file system level, not in PowerShell. The performance difference can be dramatic – often **3-5x faster** with -Filter, especially over network drives.

| Metode | Filter Side | Kecepatan | Memory | Catatan |
|---|---|---|---|---|
| `-Filter *.py` | Filesystem Provider (Win32 API) | Tercepat | Rendah | Objek hanya untuk yang match |
| `-Include *.py` | PowerShell (post-enum) | Lambat | Tinggi | FileInfo untuk SEMUA file dibuat dulu |
| `Where-Object { $_.Extension -eq '.py' }` | PowerShell pipeline | Terlambat | Tinggi | Object creation + pipeline overhead |

```powershell
# CEPAT — filter di Win32 API level
Get-ChildItem -LiteralPath "C:\Project" -Recurse -Filter *.py

# LAMBAT — enumerate semua, buat FileInfo, lalu filter
Get-ChildItem -LiteralPath "C:\Project" -Recurse | Where-Object { $_.Extension -eq '.py' }
```

**Limitasi -Filter:** Hanya menerima **satu pattern string**. Tidak support array atau regex. Untuk multi-extension, gunakan multiple Get-ChildItem calls atau -Include (dengan konsekuensi lambat).

#### 2. -Name (Skip Object Creation + ETS Property Inflation)

**Mekanisme internal:** Tanpa `-Name`, PowerShell membuat `FileInfo`/`DirectoryInfo` objek per item, lalu Extended Type System (ETS) menambahkan properti ekstra (Mode, BaseName, dll). Dengan `-Name`, hanya string path yang dikembalikan — skip seluruh object creation pipeline.

```powershell
# RINGAN — return string saja, zero object overhead
Get-ChildItem -LiteralPath "C:\Project" -Recurse -Filter *.py -Name

# BERAT — return FileInfo + ETS properties per object
Get-ChildItem -LiteralPath "C:\Project" -Recurse -Filter *.py
```

**Gunakan ketika:** Hanya butuh path/nama file untuk pipeline ke command lain (Out-File, Select-String, dll). Tidak butuh metadata (Length, LastWriteTime, Attributes).

#### 3. -File / -Directory (Provider-Level Type Filter)

**Mekanisme:** Dynamic parameters dari FileSystem provider (sejak PS 3.0). Memfilter di level enumerasi filesystem — direktori tidak dikembalikan sebagai objek sama sekali. Ini berbeda dari `Where-Object { -not $_.PSIsContainer }` yang tetap membuat objek DirectoryInfo sebelum memfilter.

```powershell
# CEPAT — hanya enumerate files, direktori skip sepenuhnya
Get-ChildItem -LiteralPath "C:\Project" -Recurse -File -Filter *.py

# LAMBAT — enumerate files + dirs, buat objek keduanya, lalu filter
Get-ChildItem -LiteralPath "C:\Project" -Recurse | Where-Object { -not $_.PSIsContainer }
```

#### 4. -Depth vs -Recurse (Batas Rekursi Sedini Mungkin)

**Mekanisme:** `-Depth N` menghentikan rekursi setelah N level. Pada struktur direktori dalam dengan `node_modules` (yang bisa 10+ level), ini menghemat **90%+ waktu**. `-Recurse` tanpa batas akan traverse sampai daun terdalam.

```powershell
# BATASI — hanya 2 level, 90%+ lebih cepat pada tree dalam
Get-ChildItem -LiteralPath "C:\Project" -Depth 2 -File -Filter *.py -Name

# TANPA BATAS — recurse sampai daun terdalam
Get-ChildItem -LiteralPath "C:\Project" -Recurse -File -Filter *.py -Name
```

**Tip:** `-Depth 0` = hanya direktori saat ini (tidak recurse). `-Depth 1` = direktori saat ini + 1 level anak.

#### 5. -LiteralPath vs -Path (Skip Wildcard + Hindari Recursive Search Bug)

**Mekanisme internal:** Dengan `-Path`, PowerShell mencoba match **last path component** sebagai wildcard pattern. Jika tidak match subdirektori langsung, cmdlet melakukan **recursive search tambahan** untuk mencari item yang match last component. `-LiteralPath` memperlakukan path apa adanya — skip seluruh wildcard interpretation.

Dari dokumentasi Microsoft Learn (bagian Notes):
> You should avoid using the **Path** parameter with the **Recurse** parameter. For best results: Use **LiteralPath** to specify the target directory to avoid triggering a recursive search for the last path component.

```powershell
# CEPAT — skip wildcard interpretation, no recursive search bug
Get-ChildItem -LiteralPath "C:\Project" -Recurse -Filter *.py

# LAMBAT — wildcard matching pada last path component, recursive search tambahan
Get-ChildItem -Path "C:\Project" -Recurse -Filter *.py
```

**Hidden bug dengan -Path + -Recurse:** Jika path mengandung karakter seperti `[` atau `]` (mis. `C:\Project[v2]`), `-Path` menginterpretasikannya sebagai wildcard range. `-LiteralPath` aman dari bug ini.

#### 6. -Attributes (Provider-Level Attribute Filter dengan Flag Expression)

**Mekanisme:** Filter berdasarkan `System.IO.FileAttributes` di provider level. Jauh lebih cepat dari `Where-Object { $_.Attributes -band ... }` karena tidak membuat objek dulu.

Attribute yang didukung: Archive, Compressed, Device, Directory, Encrypted, Hidden, Normal, NotContentIndexed, Offline, ReadOnly, ReparsePoint, SparseFile, System, Temporary

Operator:
- `+` = AND (kedua attribute harus ada)
- `,` = OR (salah satu attribute ada)
- `!` = NOT (attribute tidak boleh ada)
- Tidak boleh ada spasi antara operator dan attribute

```powershell
# Hidden files saja
Get-ChildItem -LiteralPath "C:\Project" -Attributes Hidden -Recurse

# File biasa + hidden (non-directory + hidden, OR non-directory)
Get-ChildItem -LiteralPath "C:\Project" -Attributes !Directory,!Directory+Hidden -Recurse

# Compressed ATAU Encrypted
Get-ChildItem -LiteralPath "C:\Project" -Attributes Compressed,Encrypted -Recurse

# Shortcut: dir -Att !d,!d+h (equivalent)
```

#### 6a. -Hidden / -System / -ReadOnly (Shortcut Switch Parameters)

**Hidden gem:** Switch parameters ini adalah shortcut untuk `-Attributes`. Lebih singkat dan readable.

```powershell
# Equivalent: -Attributes Hidden
Get-ChildItem -LiteralPath "C:\Project" -Hidden -Recurse

# Equivalent: -Attributes System
Get-ChildItem -LiteralPath "C:\Project" -System -Recurse

# Equivalent: -Attributes ReadOnly
Get-ChildItem -LiteralPath "C:\Project" -ReadOnly -Recurse
```

Alias: `-Hidden` = `-ah` / `-h`, `-ReadOnly` = `-ar`, `-System` = `-as`

#### 7. .NET Direct Call — EnumerateFiles vs GetFiles vs EnumerateFileSystemEntries

**Mekanisme internal:**
- `GetFiles()` — return **array** (seluruh hasil dimuat ke memory sekaligus, blocking)
- `EnumerateFiles()` — return **IEnumerable<string>** (lazy evaluation, item-by-item, memory efficient)
- `EnumerateFileSystemEntries()` — return **IEnumerable<string>** untuk files + dirs sekaligus (paling efisien untuk listing)

Dari dokumentasi Microsoft Learn:
> When you use EnumerateFiles, you can start enumerating the collection of names before the whole collection is returned; when you use GetFiles, you must wait for the whole array of names to be returned before you can access the array.

```powershell
# EnumerateFiles — lazy IEnumerable, memory efficient, return file paths saja
[System.IO.Directory]::EnumerateFiles("C:\Project", "*.py", [System.IO.SearchOption]::AllDirectories)

# EnumerateFileSystemEntries — lazy, files + dirs sekaligus, PALING EFISIEN
[System.IO.Directory]::EnumerateFileSystemEntries("C:\Project", "*", [System.IO.SearchOption]::AllDirectories)

# GetFiles — return array (semua dimuat sekaligus, KURANG EFISIEN MEMORY)
[System.IO.Directory]::GetFiles("C:\Project", "*.py", [System.IO.SearchOption]::AllDirectories)
```

**Trade-off:** Tidak ada error handling otomatis untuk Access Denied. Perlu try/catch manual. Tidak respect `.gitignore`.

#### 7a. EnumerationOptions — Hidden Gem .NET Terdalam

**Ini adalah hidden gem paling dalam yang jarang diketahui.** `EnumerationOptions` (sejak .NET Core 2.1+) memberikan kontrol granular atas enumerasi filesystem di .NET level — lebih dalam dari parameter Get-ChildItem manapun.

Properti tersedia:

| Properti | Tipe | Default | Fungsi |
|---|---|---|---|
| `IgnoreInaccessible` | bool | true (NET 5+) | Skip file/dir yang access denied TANPA try/catch |
| `MatchCasing` | enum | PlatformDefault | Case-sensitive atau case-insensitive matching |
| `MatchType` | enum | Simple | `Win32` = pakai Win32 wildcard, `Simple` = .NET matching |
| `MaxRecursionDepth` | int | -1 (unlimited) | Batasi depth rekursi di .NET level |
| `AttributesToSkip` | FileAttributes | System | Skip file dengan attribute tertentu |
| `BufferSize` | int | 0 (default) | Set buffer size untuk enumerasi (optimasi I/O) |
| `RecurseSubdirectories` | bool | false | Recurse ke subdirektori |
| `ReturnSpecialDirectories` | bool | false | Return `.` dan `..` entries |

```powershell
# CONTOH: Enumerasi tercepat dengan kontrol penuh
$opts = [System.IO.EnumerationOptions]::new()
$opts.RecurseSubdirectories = $true
$opts.IgnoreInaccessible = $true          # Skip access denied TANPA try/catch!
$opts.MatchType = [System.IO.MatchType]::Win32   # Win32 wildcard (lebih cepat)
$opts.MatchCasing = [System.IO.MatchCasing]::PlatformDefault
$opts.AttributesToSkip = [System.IO.FileAttributes]::System  # Skip system files
# $opts.MaxRecursionDepth = 3            # Batasi depth (uncomment jika perlu)

# Gunakan dengan EnumerateFileSystemEntries — PALING CEPAT
[System.IO.Directory]::EnumerateFileSystemEntries("C:\Project", "*.py", $opts)
```

**Kenapa ini hidden gem:**
- `IgnoreInaccessible=true` menghilangkan kebutuhan `try/catch` per direktori — .NET skip otomatis
- `MatchType=Win32` menggunakan Win32 native wildcard matching (lebih cepat dari .NET Simple matching)
- `MaxRecursionDepth` = equivalent `-Depth` tapi di .NET level (sebelum PowerShell lihat hasilnya)
- `AttributesToSkip` = equivalent `-Attributes !System` tapi di .NET level
- `BufferSize` = bisa di-tune untuk I/O batch optimization pada direktori sangat besar

#### 8. -NewerThan / -OlderThan (Hidden Dynamic Parameters)

**Hidden gem yang jarang diketahui:** FileSystem provider mengekspos dynamic parameters `-NewerThan` dan `-OlderThan` yang memfilter berdasarkan `LastWriteTime` di provider level — jauh lebih cepat dari `Where-Object { $_.LastWriteTime -gt ... }`.

```powershell
# File yang dimodifikasi dalam 7 hari terakhir — provider level
Get-ChildItem -LiteralPath "C:\Project" -Recurse -File -NewerThan (Get-Date).AddDays(-7)

# File yang lebih tua dari 90 hari — provider level
Get-ChildItem -LiteralPath "C:\Project" -Recurse -File -OlderThan (Get-Date).AddDays(-90)
```

Dari dokumentasi about_FileSystem_Provider:
> NewerThan: Returns $true when the LastWriteTime value of a file is greater than the specified date.
> OlderThan: Returns $true when the LastWriteTime value of a file is less than the specified date.

#### 9. .NET 3-Character Extension Bug (Gotcha)

**Hidden gotcha:** Pada .NET Framework (Windows PowerShell 5.1), `*.xls` juga match `*.xlsx` (extension 3 char = prefix match). Pada .NET 5+ (PowerShell 7+), behavior ini diperbaiki menjadi exact match.

| Files | Pattern | PS 5.1 (.NET Framework) | PS 7+ (.NET 5+) |
|---|---|---|---|
| `book.xls`, `book.xlsx` | `*.xls` | **book.xls, book.xlsx** | book.xls saja |
| `file.ai`, `file.aif` | `*.ai` | file.ai saja | file.ai saja |
| `hello.txt`, `hello.txtt` | `?ello.txt` | hello.txt | hello.txt |

**Solusi:** Gunakan `?` wildcard untuk exact match: `*.xls?` hanya match 4-char extension. Atau upgrade ke PowerShell 7+.

#### 10. Kombinasi Optimal One-Liner (Get-ChildItem)

```powershell
# GET-CHILDITEM TERCEPAT (butuh path string saja)
Get-ChildItem -LiteralPath "<PATH>" -Recurse -File -Filter "<PATTERN>" -Name -ErrorAction SilentlyContinue

# GET-CHILDITEM (butuh metadata)
Get-ChildItem -LiteralPath "<PATH>" -Depth 3 -File -Filter "<PATTERN>" -ErrorAction SilentlyContinue

# .NET TERCEPAT (bypass PowerShell entirely)
$opts = [System.IO.EnumerationOptions]::new()
$opts.RecurseSubdirectories = $true
$opts.IgnoreInaccessible = $true
$opts.MatchType = [System.IO.MatchType]::Win32
[System.IO.Directory]::EnumerateFileSystemEntries("<PATH>", "<PATTERN>", $opts)
```

Urutan prioritas parameter (dari paling berdampak):
1. `-LiteralPath` — skip wildcard + hindari recursive search bug
2. `-Filter` — provider-side filter (Win32 API)
3. `-File` / `-Directory` — provider-side type filter
4. `-Depth N` — batasi rekursi (90%+ savings pada tree dalam)
5. `-Name` — skip object creation + ETS inflation
6. `-Attributes` / `-Hidden` / `-System` — provider-level attribute filter
7. `-NewerThan` / `-OlderThan` — provider-level date filter
8. `-ErrorAction SilentlyContinue` — skip access denied exceptions

---

### Estimasi Speedup (Berdasarkan Sumber)

| Teknik | Speedup | Sumber | Kapan Pakai |
|---|---|---|---|
| `-Filter` vs `Where-Object` | 3-50x | SharePointDiary: 3-5x (network), benchmark: 10-50x (local) | Filter by filename/extension |
| `-Name` | 2-5x | ETS overhead elimination | Hanya butuh path string |
| `-File` / `-Directory` | 2-3x | Provider-level skip | Hanya butuh file atau dir |
| `-LiteralPath` | 1.5-2x | MS Learn Notes: avoid recursive search bug | Path known, no wildcards |
| `-Depth N` | 10-100x | Depth limiter vs full recurse | Tidak perlu recurse penuh |
| `-Attributes` | 3-5x | Provider-level vs pipeline | Filter by file attributes |
| `-NewerThan` / `-OlderThan` | 3-10x | Provider-level vs Where-Object | Filter by date |
| `[System.IO.Directory]::EnumerateFiles()` | 5-20x | StackOverflow benchmark | Bypass PowerShell entirely |
| `EnumerationOptions` (IgnoreInaccessible) | +2-3x | .NET docs: skip try/catch overhead | Direktori dengan permission mix |
| `EnumerationOptions` (MatchType=Win32) | +1.5x | Win32 native vs .NET matching | Pattern matching |
| `EnumerateFileSystemEntries` vs `EnumerateFiles` | 1.5-2x | Single pass vs dual call | Butuh files + dirs sekaligus |

---

### Mekanisme Internal: Kenapa Get-ChildItem Lambat?

Get-ChildItem melakukan 3 layer processing untuk setiap item:

1. **Win32 API Layer** — `FindFirstFileEx`/`FindNextFileEx` enumerate direktori raw
2. **.NET Layer** — `System.IO.DirectoryInfo`/`FileInfo` dibuat per entry
3. **PowerShell ETS Layer** — Extended Type System menambahkan properti (Mode, BaseName, dll) ke setiap objek

Setiap layer menambah overhead. Hidden gems di atas memotong layer yang tidak perlu:

| Teknik | Layer yang Dipotong |
|---|---|
| `-Filter` | Potong layer 2+3 untuk file yang tidak match |
| `-File`/`-Directory` | Potong layer 2+3 untuk tipe yang tidak match |
| `-Name` | Potong layer 2+3 seluruhnya (return string) |
| `-Depth` | Potong layer 1+2+3 untuk subtree yang terlalu dalam |
| `-Attributes` | Potong layer 2+3 untuk attribute yang tidak match |
| `-NewerThan`/`-OlderThan` | Potong layer 2+3 untuk date yang tidak match |
| `.NET EnumerateFileSystemEntries` | Potong layer 3 seluruhnya |
| `EnumerationOptions` | Kontrol layer 1 langsung di Win32 API |

---
### Catatan Lumina

- **Section 18 Global Rules:** `Get-ChildItem` dilarang untuk enumerasi/pencarian/audit. Gunakan `Get-LuminaFastFiles` atau `rg`.
- **Section 21 Global Rules:** `Get-ChildItem` dilarang untuk process resolution. Gunakan `lumina-fast-track resolve-all-proses`.
- **Bagian ini adalah cadangan referensi saja** — tidak mengoverride aturan di atas.
- Jika harus pakai `Get-ChildItem` untuk kasus one-off di luar codebase search/audit, gunakan kombinasi optimal di Section 10.

---

### Sumber (Verified)

- [Microsoft Learn — Get-ChildItem](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem) — Parameter reference, Notes tentang -LiteralPath vs -Path
- [Microsoft Learn — about_FileSystem_Provider](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_filesystem_provider) — Dynamic parameters: -File, -Directory, -Hidden, -System, -ReadOnly, -Attributes, -NewerThan, -OlderThan, -Stream
- [Microsoft Learn — Directory.EnumerateFiles](https://learn.microsoft.com/en-us/dotnet/api/system.io.directory.enumeratefiles) — EnumerateFiles vs GetFiles, lazy IEnumerable
- [Microsoft Learn — Directory.EnumerateFileSystemEntries](https://learn.microsoft.com/en-us/dotnet/api/system.io.directory.enumeratefilesystementries) — Files + dirs sekaligus
- [Microsoft Learn — EnumerationOptions Class](https://learn.microsoft.com/en-us/dotnet/api/system.io.enumerationoptions) — IgnoreInaccessible, MatchType, MaxRecursionDepth, AttributesToSkip, BufferSize
- [SharePointDiary — Get-ChildItem Filters](https://sharepointdiary.com/2022/03/get-childitem-filters-in-powershell.html) — Benchmark -Filter vs -Include (3-5x faster), best practices
- [PowerShellIsFun — Tips and Tricks](https://powershellisfun.com/2022/07/27/powershell-tips-and-tricks) — Server-side filtering, memory management, Where-Object simplification
- [UserComp — Get-ChildItem vs GetFiles vs EnumerateFiles](https://usercomp.com/news/1061912/comparing-get-childitem-getfiles-enumeratefiles-and-enumeratefilesystementries) — Comparison matrix
- [StackOverflow — Get-ChildItem vs .NET Directory](https://stackoverflow.com/questions/45393327/get-childitem-vs-direct-use-of-the-net-frameworks-system-io-directorygetf) — Performance tradeoff
- [StackOverflow — PowerShell fastest directory list](https://stackoverflow.com/questions/15998312/powershell-fastest-directory-list) — Benchmark methods

---

## 27. Auto-Fail & Error Handling — Command Error Auto-Close (Local + VPS)

**HARD RULE.** Semua script, command, dan pipeline (local Windows, Bash/WSL, VPS Linux, Docker, SSH remote) wajib punya auto-fail mechanism. Jika command error, script **wajib berhenti otomatis** — tidak melanjutkan ke step berikutnya dengan state broken.

| No | Rule | Detail | Status |
|---|---|---|---|
| 27.1 | Bash/WSL script wajib pakai `set -euo pipefail` | Auto-exit pada error, undefined variable, dan pipe failure | Hard |
| 27.2 | PowerShell script wajib pakai `$ErrorActionPreference = 'Stop'` | Auto-stop pada non-terminating error | Hard |
| 27.3 | Python script wajib pakai `try/except` dengan `sys.exit(1)` pada error | Jangan swallow exception tanpa log | Hard |
| 27.4 | Docker container wajib punya `restart_policy` atau `restart: unless-stopped` | Auto-restart pada crash | Hard |
| 27.5 | SSH remote command wajib cek exit code | `ssh -S none -F $cfg host "cmd"` exit code = remote command exit code | Hard |
| 27.6 | `trap` wajib untuk cleanup pada Bash script | Cleanup temp file, lock file, docker stop pada exit/error/INT/TERM | Hard |
| 27.7 | Pipeline `&&` chaining untuk one-liner | `cmd1 && cmd2 && cmd3` — stop pada first failure | Soft |
| 27.8 | `timeout` wajib untuk command yang bisa hang | `timeout 60 cmd` — auto-kill setelah N detik | Hard |

### 27.1 Bash/WSL — `set -euo pipefail` + `trap`

**Mekanisme:**
- `set -e` — exit immediately jika command return non-zero
- `set -u` — exit jika variable undefined (catch typo)
- `set -o pipefail` — exit jika **any** command dalam pipe gagal (bukan hanya yang terakhir)
- `trap` — jalankan cleanup function pada EXIT/INT/TERM/error

```bash
#!/usr/bin/env bash
set -euo pipefail

# Cleanup function — jalan otomatis pada exit/error/Ctrl+C
cleanup() {
  echo "==> Cleanup: removing temp files..."
  rm -f /tmp/lumina-deploy-*.tmp
  # Stop any background process
  kill $(jobs -p) 2>/dev/null || true
}
trap cleanup EXIT INT TERM ERR

# Script body — auto-exit pada error
echo "==> Step 1..."
rsync -azP --partial --delete . "$VPS_HOST:$REMOTE_DIR/"

echo "==> Step 2..."  # tidak jalan jika step 1 gagal
ssh -S none -F "$SSH_CONFIG" "$VPS_HOST" "docker compose -f .../compose.yml up -d --build"

echo "==> Done"  # tidak jalan jika step 2 gagal
```

**Hidden gem — `trap` dengan error line number:**

```bash
set -euo pipefail

error_handler() {
  local line=$1
  echo "ERROR: Command failed at line $line" >&2
  echo "==> Script stopped at: $(date)" >&2
  exit 1
}
trap 'error_handler $LINENO' ERR

# Jika command di bawah ini gagal, error_handler jalan dengan line number
docker compose -f docker-compose.yml up -d --build
```

**Hidden gem — `|| true` untuk command yang boleh gagal:**

```bash
set -euo pipefail

# Command yang boleh gagal (non-critical)
docker compose pull 2>/dev/null || true    # gagal = lanjut, tidak exit

# Command yang WAJIB sukses (critical)
docker compose up -d --build               # gagal = script exit
```

### 27.2 PowerShell — `$ErrorActionPreference` + `try/catch`

**Mekanisme:**
- `$ErrorActionPreference = 'Stop'` — semua non-terminating error menjadi terminating
- `try/catch/finally` — catch error, cleanup di finally
- `$LASTEXITCODE` — exit code dari external command (ssh, docker, curl)

```powershell
$ErrorActionPreference = 'Stop'

# try/catch dengan cleanup
try {
    Write-Host "==> Deploying..."
    & ssh -S none -F $cfg lumina-vps1 "docker compose -f .../compose.yml up -d --build"
    if ($LASTEXITCODE -ne 0) { throw "SSH deploy failed with code $LASTEXITCODE" }

    Write-Host "==> Health check..."
    $code = curl.exe -s -o $null -w "%{http_code}" "https://api-lumina.devproflow.com/health"
    if ($code -notin @('200', '204', '401')) { throw "Health check failed: $code" }

    Write-Host "==> Done"
} catch {
    Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
} finally {
    # Cleanup — jalan baik sukses maupun gagal
    Remove-Item -Force $archive -ErrorAction SilentlyContinue
}
```

**Hidden gem — `$ErrorActionPreference` scope:**

```powershell
# Global — berlaku untuk semua
$ErrorActionPreference = 'Stop'

# Per-command — override untuk 1 command saja
Get-ChildItem -Path "C:\Project" -ErrorAction SilentlyContinue  # ignore error
Get-ChildItem -Path "C:\Project" -ErrorAction Stop              # throw error
```

**Hidden gem — `$PSNativeCommandUseErrorActionPreference` (PowerShell 7.4+):**

```powershell
# PowerShell 7.4+ — native command (ssh, docker, curl) juga respect ErrorActionPreference
$PSNativeCommandUseErrorActionPreference = $true

# Sekarang ini auto-throw jika ssh gagal (tanpa manual cek $LASTEXITCODE)
ssh -S none -F $cfg lumina-vps1 "docker compose up -d --build"
```

### 27.3 Python — `try/except` + `sys.exit`

```python
import subprocess, sys

def deploy_vps(target: str, compose_file: str) -> None:
    try:
        result = subprocess.run(
            ["ssh", "-F", SSH_CONFIG, f"lumina-{target}",
             f"docker compose -f {compose_file} up -d --build"],
            capture_output=True, text=True, timeout=300, check=True
        )
        print(result.stdout)
    except subprocess.CalledProcessError as e:
        print(f"ERROR: Deploy failed (exit {e.returncode}): {e.stderr}", file=sys.stderr)
        sys.exit(1)
    except subprocess.TimeoutExpired:
        print("ERROR: Deploy timed out after 300s", file=sys.stderr)
        sys.exit(1)
```

**Hidden gem — `check=True` di `subprocess.run`:**

```python
# check=True = auto-raise CalledProcessError jika exit code != 0
# Tanpa check=True, error di-swap silently
result = subprocess.run(["docker", "build", "."], check=True)

# timeout = auto-kill jika command hang
result = subprocess.run(["ssh", "-F", cfg, host, "docker compose up -d"],
                        check=True, timeout=300)
```

### 27.4 Docker — Restart Policy Auto-Recovery

```yaml
# docker-compose.yml — auto-restart pada crash
services:
  overmind-api:
    restart: unless-stopped    # restart kecuali manual stop
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 60s

  # Alternatif: restart: always (restart bahkan setelah manual stop)
  # restart: on-failure (restart hanya pada non-zero exit code)
  # restart: on-failure:5 (max 5 retry)
```

| Policy | Behavior | Kapan Pakai |
|---|---|---|
| `restart: no` | Tidak restart (default) | Development |
| `restart: always` | Restart selalu, bahkan setelah manual stop | Critical service |
| `restart: unless-stopped` | Restart kecuali manual `docker stop` | Production (rekomendasi) |
| `restart: on-failure` | Restart hanya pada non-zero exit | Worker/task |
| `restart: on-failure:5` | Max 5 retry, lalu give up | Worker dengan max retry |

**Hidden gem — `healthcheck` + restart: Docker auto-restart unhealthy container:**

```yaml
services:
  api:
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 60s
    # Jika healthcheck fail 3x berturut-turut, container di-mark unhealthy
    # Tapi restart policy TIDAK auto-restart unhealthy container
    # Solusi: pakai autoheal container
```

**Hidden gem — `autoheal` container (auto-restart unhealthy containers):**

```yaml
services:
  autoheal:
    image: willfarrell/autoheal:latest
    restart: unless-stopped
    environment:
      - AUTOHEAL_CONTAINER_LABEL=all
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    # Auto-restart container yang status=unhealthy
```

### 27.5 SSH Remote — Exit Code Forwarding + `|| exit 1`

SSH meneruskan exit code dari remote command. Kombinasi dengan `set -e`:

```bash
set -euo pipefail

# Remote command gagal → SSH exit non-zero → set -e catch → script stop
ssh -S none -F "$SSH_CONFIG" lumina-vps1 "docker compose -f .../compose.yml up -d --build"

# Explicit error check (tanpa set -e)
ssh -S none -F "$SSH_CONFIG" lumina-vps1 "docker compose ... up -d --build" || {
  echo "ERROR: Deploy failed"
  exit 1
}

# Chain multiple remote commands — stop pada first failure
ssh -S none -F "$SSH_CONFIG" lumina-vps1 "
  set -e
  docker compose -f .../compose.yml pull &&
  docker compose -f .../compose.yml build &&
  docker compose -f .../compose.yml up -d
"
```

**Hidden gem — `set -e` di remote command:**

```bash
# Tanpa set -e di remote: jika pull gagal, build tetap jalan (dengan image lama)
ssh -S none -F $cfg lumina-vps1 "docker compose pull && docker compose up -d --build"

# Dengan set -e di remote: jika pull gagal, langsung exit
ssh -S none -F $cfg lumina-vps1 "set -e && docker compose pull && docker compose up -d --build"
```

### 27.6 `timeout` — Anti-Hang untuk Command yang Bisa Stuck

```bash
# Bash: kill command setelah 60 detik jika tidak selesai
timeout 60 docker compose logs --tail 1000
echo $?  # 124 = timeout, 0 = sukses, non-zero = error

# Dengan set -e: timeout exit 124 = non-zero = script stop
set -euo pipefail
timeout 300 rsync -azP . "$VPS_HOST:$REMOTE_DIR/"

# SSH dengan timeout
ssh -S none -F $cfg -o ConnectTimeout=15 -o ServerAliveInterval=30 lumina-vps1 "timeout 120 docker compose up -d --build"
```

```powershell
# PowerShell: timeout dengan Start-Job
$job = Start-Job -ScriptBlock { ssh -S none -F $cfg lumina-vps1 "docker compose up -d --build" }
if (Wait-Job $job -Timeout 300) {
    Receive-Job $job
} else {
    Stop-Job $job
    throw "Deploy timed out after 300s"
}
```

### 27.7 `&&` Chaining — One-Liner Auto-Fail

```bash
# Stop pada first failure — tidak butuh set -e
cmd1 && cmd2 && cmd3 && echo "All succeeded"

# Dengan error message
cmd1 && cmd2 || { echo "FAILED at step"; exit 1; }

# SSH remote chain
ssh -S none -F $cfg lumina-vps1 "cd /opt/lumina/lumina-project && docker compose pull && docker compose up -d --build && docker compose ps"
```

```powershell
# PowerShell: && operator (PowerShell 7+)
ssh -S none -F $cfg lumina-vps1 "docker compose up -d --build" && Write-Host "OK" || Write-Host "FAILED"
```

### 27.8 PM2 — Process Auto-Restart (VPS)

```bash
# PM2 auto-restart pada crash
pm2 start "node server.js" --name marktbit_web --restart-delay 5000

# Max retry + exponential backoff
pm2 start "node server.js" --name marktbit_web --max-restarts 10 --restart-delay 5000

# PM2 ecosystem config
pm2 start ecosystem.config.js
```

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'marktbit_web',
    script: 'server.js',
    restart_delay: 5000,
    max_restarts: 10,
    min_uptime: '10s',        // minimum uptime untuk dianggap sukses
    max_memory_restart: '1G', // restart jika memory > 1G
    error_file: '/var/log/lumina/marktbit-error.log',
    out_file: '/var/log/lumina/marktbit-out.log',
  }]
};
```

### 27.9 systemd — Service Auto-Restart (VPS)

```ini
# /etc/systemd/system/lumina-backup.service
[Unit]
Description=Lumina Backup Service
After=docker.service

[Service]
Type=oneshot
ExecStart=/opt/lumina/lumina-project/VPS-deploy/lumina-backup.sh
Restart=on-failure
RestartSec=30

[Install]
WantedBy=multi-user.target
```

| Restart | Behavior |
|---|---|
| `Restart=on-failure` | Restart hanya pada non-zero exit |
| `Restart=always` | Restart selalu (bahkan sukses exit) |
| `Restart=on-abnormal` | Restart pada crash/kill/timeout |
| `RestartSec=30` | Tunggu 30 detik sebelum restart |

### 27.10 Hidden Gem: `set -euo pipefail` + `trap` + `timeout` Combined Pattern

**Pattern lengkap untuk script production-grade:**

```bash
#!/usr/bin/env bash
set -euo pipefail

# Variables
SSH_CONFIG="${SSH_CONFIG:-.../lumina-vps-ssh-config}"
VPS_HOST="lumina-vps1"
REMOTE_DIR="/opt/lumina/lumina-project"
TIMEOUT=300

# Cleanup on exit/error/interrupt
cleanup() {
  local exit_code=$?
  echo "==> Cleanup (exit code: $exit_code)..."
  rm -f /tmp/lumina-deploy-*.tmp
  if [[ $exit_code -ne 0 ]]; then
    echo "==> FAILED at line ${BASH_LINENO[0]}" >&2
  fi
  exit $exit_code
}
trap cleanup EXIT INT TERM ERR

# Error handler dengan line number
on_error() {
  echo "ERROR: Command failed at line $1 (exit code: $?)" >&2
}
trap 'on_error $LINENO' ERR

# Main — semua command auto-fail + timeout
echo "==> [1/3] Syncing..."
timeout $TIMEOUT rsync -azP --partial --delete . "$VPS_HOST:$REMOTE_DIR/"

echo "==> [2/3] Building..."
timeout $TIMEOUT ssh -S none -F "$SSH_CONFIG" "$VPS_HOST" "cd $REMOTE_DIR && docker compose -f .../compose.yml up -d --build"

echo "==> [3/3] Health check..."
for i in {1..10}; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://api-lumina.devproflow.com/health" || true)
  [[ "$code" == "200" || "$code" == "204" || "$code" == "401" ]] && break
  echo "  Waiting... ($code) attempt $i/10"
  sleep 10
done

echo "==> Deploy completed successfully."
```

### 27.11 Hidden Gem: PowerShell `$LASTEXITCODE` Trap

PowerShell tidak auto-throw untuk native command (ssh, docker, curl). Wajib cek manual:

```powershell
$ErrorActionPreference = 'Stop'

# WRONG — ssh gagal tapi script lanjut
ssh -S none -F $cfg lumina-vps1 "docker compose up -d --build"
Write-Host "Done"  # tetap jalan walau ssh gagal!

# CORRECT — cek $LASTEXITCODE
ssh -S none -F $cfg lumina-vps1 "docker compose up -d --build"
if ($LASTEXITCODE -ne 0) { throw "SSH command failed with exit code $LASTEXITCODE" }

# BEST — wrapper function
function Invoke-SshSafe {
    param([string]$Config, [string]$Host, [string]$Command)
    & ssh -S none -F $Config $Host $Command
    if ($LASTEXITCODE -ne 0) {
        throw "SSH failed: $Host -> $Command (exit $LASTEXITCODE)"
    }
}

# Pakai
Invoke-SshSafe $cfg lumina-vps1 "docker compose up -d --build"
```

### 27.12 Quick Reference — Auto-Fail by Platform

| Platform | Mechanism | One-Liner | Script Header |
|---|---|---|---|
| **Bash/WSL** | `set -euo pipefail` | `cmd1 && cmd2 && cmd3` | `set -euo pipefail` + `trap cleanup EXIT ERR` |
| **PowerShell** | `$ErrorActionPreference = 'Stop'` | `cmd1 && cmd2` (PS 7+) | `$ErrorActionPreference = 'Stop'` + `try/catch/finally` |
| **Python** | `subprocess.run(check=True)` | `check=True, timeout=N` | `try/except + sys.exit(1)` |
| **Docker** | `restart: unless-stopped` | `restart: on-failure:5` | `healthcheck` + `autoheal` |
| **SSH remote** | Exit code forwarding | `ssh ... "set -e && cmd1 && cmd2"` | `ssh -o BatchMode=yes -o ConnectTimeout=10` |
| **PM2** | `--max-restarts` | `pm2 restart all` | `ecosystem.config.js` dengan `max_restarts` |
| **systemd** | `Restart=on-failure` | `systemctl restart svc` | `Restart=on-failure` + `RestartSec=30` |
| **timeout** | `timeout N cmd` | `timeout 60 cmd` | `timeout $TIMEOUT cmd` |

---

## 28. Python Performance & Anti-Stuck Patterns — Deep Dive

**HARD RULE.** Semua Python script di Lumina wajib punya timeout, error handling, dan tidak boleh hang tanpa batas. Python adalah bahasa utama untuk Overmind API, scripts, dan automation — performance dan reliability critical.

| No | Rule | Detail | Status |
|---|---|---|---|
| 28.1 | `subprocess.run` wajib pakai `timeout` + `check=True` | Anti-hang untuk command external | Hard |
| 28.2 | HTTP request wajib pakai `timeout` | `requests.get(url, timeout=30)` — tidak boleh tanpa timeout | Hard |
| 28.3 | DB connection wajib pakai `connect_timeout` + `statement_timeout` | Anti-hang pada DB query | Hard |
| 28.4 | Script long-running wajib pakai `signal.SIGALRM` timeout | Auto-kill script setelah N detik | Hard |
| 28.5 | Parallel task wajib pakai `concurrent.futures` atau `asyncio.gather` | Jangan sequential untuk I/O-bound tasks | Soft |
| 28.6 | JSON parsing besar wajib pakai `orjson` (10x faster) | Bukan `json.loads` untuk file > 1MB | Soft |
| 28.7 | `pip install` wajib pakai `--no-cache-dir` di Docker | Hindari cache bloat di image | Hard |
| 28.8 | Virtualenv wajib pakai `uv` (Rust-based, 10-100x faster) | Bukan `python -m venv` untuk project baru | Soft |

### 28.1 subprocess Anti-Hang — `timeout` + `check=True`

**Masalah:** `subprocess.run` tanpa `timeout` akan **hang selamanya** jika command external stuck.

```python
# WRONG — bisa hang selamanya
result = subprocess.run(["docker", "compose", "up", "-d", "--build"])
print(result.stdout)  # tidak pernah sampai sini jika docker hang

# CORRECT — auto-kill setelah 300 detik + auto-raise pada error
result = subprocess.run(
    ["docker", "compose", "up", "-d", "--build"],
    capture_output=True, text=True,
    timeout=300, check=True
)

# Dengan error handling lengkap
import subprocess, sys

try:
    result = subprocess.run(
        ["ssh", "-F", cfg, host, "docker compose up -d --build"],
        capture_output=True, text=True,
        timeout=300, check=True
    )
    print(result.stdout)
except subprocess.TimeoutExpired:
    print("ERROR: Command timed out after 300s", file=sys.stderr)
    sys.exit(124)  # 124 = timeout convention
except subprocess.CalledProcessError as e:
    print(f"ERROR: Command failed (exit {e.returncode}): {e.stderr}", file=sys.stderr)
    sys.exit(1)
```

**Hidden gem — `subprocess.Popen` dengan streaming output (tidak tunggu sampai selesai):**

```python
import subprocess

# Stream output real-time — tidak block sampai selesai
proc = subprocess.Popen(
    ["docker", "compose", "logs", "-f", "--tail", "100"],
    stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
    text=True, bufsize=1  # line-buffered
)

for line in proc.stdout:
    print(line, end='')

    # Bisa break berdasarkan kondisi
    if "ERROR" in line:
        proc.terminate()
        break

proc.wait()
```

**Hidden gem — `subprocess.run` dengan `env` override (tanpa ubah os.environ):**

```python
env = {**os.environ, "NODE_ENV": "production", "DATABASE_URL": db_url}
result = subprocess.run(["node", "server.js"], env=env, check=True, timeout=60)
```

### 28.2 HTTP Request Anti-Hang — `timeout` + Retry

**Masalah:** `requests.get(url)` tanpa timeout akan **hang selamanya** jika server tidak response.

```python
# WRONG — bisa hang selamanya
import requests
data = requests.get("https://api-lumina.devproflow.com/health")

# CORRECT — timeout 30 detik
data = requests.get("https://api-lumina.devproflow.com/health", timeout=30)

# Dengan retry + exponential backoff
import requests, time
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

session = requests.Session()
retries = Retry(total=3, backoff_factor=1, status_forcelist=[500, 502, 503, 504])
session.mount("https://", HTTPAdapter(max_retries=retries))

try:
    resp = session.get("https://api-lumina.devproflow.com/health", timeout=30)
    resp.raise_for_status()
except requests.Timeout:
    print("ERROR: Request timed out after 30s")
    sys.exit(1)
except requests.ConnectionError:
    print("ERROR: Connection failed")
    sys.exit(1)
except requests.HTTPError as e:
    print(f"ERROR: HTTP {e.response.status_code}")
    sys.exit(1)
```

**Hidden gem — `httpx` (async HTTP, lebih cepat untuk multiple request):**

```python
import httpx, asyncio

async def fetch_all(urls):
    async with httpx.AsyncClient(timeout=30) as client:
        tasks = [client.get(url) for url in urls]
        responses = await asyncio.gather(*tasks, return_exceptions=True)
        return responses

# 10 request paralel — 10x lebih cepat dari sequential
urls = [f"https://api-lumina.devproflow.com/health?id={i}" for i in range(10)]
results = asyncio.run(fetch_all(urls))
```

### 28.3 DB Connection Anti-Hang — Timeout + Pool

```python
# PostgreSQL dengan timeout
import psycopg2

conn = psycopg2.connect(
    host="5.189.188.41",
    port=5432,
    dbname="lumina",
    connect_timeout=10,        # 10 detik untuk connect
    options="-c statement_timeout=30000",  # 30 detik untuk query
)

# Redis dengan timeout
import redis
r = redis.Redis(
    host="5.189.188.41", port=6379,
    socket_timeout=10,         # 10 detik untuk command
    socket_connect_timeout=10, # 10 detik untuk connect
    retry_on_timeout=True,
    retry=3,
)
```

**Hidden gem — connection pool (sqlalchemy):**

```python
from sqlalchemy import create_engine

engine = create_engine(
    "postgresql://user:pass@5.189.188.41:5432/lumina",
    pool_size=10,              # 10 persistent connections
    max_overflow=20,           # 20 additional on demand
    pool_timeout=30,           # wait max 30s for connection
    pool_recycle=3600,         # recycle connection every 1 hour
    pool_pre_ping=True,        # test connection before use (anti-stale)
    connect_args={"connect_timeout": 10},
)
```

### 28.4 `signal.SIGALRM` — Script-Level Timeout

**Masalah:** Script Python yang loop tanpa batas (polling, waiting) bisa jalan selamanya.

```python
import signal, sys

def timeout_handler(signum, frame):
    print("ERROR: Script timed out after 300s", file=sys.stderr)
    sys.exit(124)

# Set alarm 300 detik
signal.signal(signal.SIGALRM, timeout_handler)
signal.alarm(300)  # 5 menit

# Long-running task
while True:
    check_vps_health()  # auto-killed after 300s

signal.alarm(0)  # cancel alarm jika selesai sebelum timeout
```

**Hidden gem — `signal.SIGALRM` hanya bekerja di Unix (Linux/macOS). Untuk Windows, pakai thread:**

```python
# Windows-compatible timeout
import threading, sys

def windows_timeout():
    print("ERROR: Script timed out after 300s", file=sys.stderr)
    sys.exit(124)

timer = threading.Timer(300, windows_timeout)
timer.start()

# Long-running task
do_work()

timer.cancel()  # cancel jika selesai
```

### 28.5 Parallel Execution — `concurrent.futures` vs `asyncio`

**`concurrent.futures.ThreadPoolExecutor` — untuk I/O-bound tasks (SSH, HTTP, DB):**

```python
from concurrent.futures import ThreadPoolExecutor, as_completed
import subprocess

def check_vps(host):
    result = subprocess.run(
        ["ssh", "-F", cfg, host, "docker ps --format table"],
        capture_output=True, text=True, timeout=30, check=True
    )
    return host, result.stdout

# 2 VPS paralel — 2x lebih cepat dari sequential
hosts = ["lumina-vps1", "lumina-vps2"]
with ThreadPoolExecutor(max_workers=4) as executor:
    futures = {executor.submit(check_vps, h): h for h in hosts}
    for future in as_completed(futures, timeout=60):
        host, output = future.result()
        print(f"== {host} ==\n{output}")
```

**`asyncio.gather` — untuk async tasks (HTTP, WebSocket):**

```python
import asyncio, httpx

async def check_endpoint(client, url):
    try:
        resp = await client.get(url, timeout=10)
        return url, resp.status_code
    except Exception as e:
        return url, str(e)

async def main():
    urls = [
        "https://api-lumina.devproflow.com/health",
        "https://mcp.devproflow.com/health",
        "https://data.marktbit.devproflow.com/health",
    ]
    async with httpx.AsyncClient() as client:
        results = await asyncio.gather(
            *[check_endpoint(client, url) for url in urls],
            return_exceptions=True
        )
    for url, status in results:
        print(f"  {url}: {status}")

asyncio.run(main())
```

**Hidden gem — `asyncio.gather` dengan `return_exceptions=True`:**

```python
# Tanpa return_exceptions=True: 1 task gagal = semua gagal
# Dengan return_exceptions=True: error di-return sebagai object, task lain tetap jalan
results = await asyncio.gather(*tasks, return_exceptions=True)

for r in results:
    if isinstance(r, Exception):
        print(f"  ERROR: {r}")
    else:
        print(f"  OK: {r}")
```

### 28.6 JSON Performance — `orjson` (10x Faster)

```python
# Standard json — lambat untuk file besar
import json
data = json.loads(open("lumina-registry.json").read())  # slow for > 1MB

# orjson — 10x faster, Rust-based
import orjson
data = orjson.loads(open("lumina-registry.json", "rb").read())  # fast

# Write
with open("lumina-registry.json", "wb") as f:
    f.write(orjson.dumps(data, option=orjson.OPT_INDENT_2))
```

| Library | Speed | Memory | Note |
|---|---|---|---|
| `json` (stdlib) | 1x | tinggi | Default, no dependency |
| `orjson` | **10x** | rendah | Rust-based, butuh install `pip install orjson` |
| `ujson` | 3-5x | sedang | C-based, kompatibel dengan json API |
| `msgspec` | **12x** | rendah | Rust-based, schema validation built-in |

### 28.7 pip & Virtualenv Speed — `uv` (100x Faster)

**Masalah:** `pip install` dan `python -m venv` lambat, terutama untuk project besar.

```bash
# SLOW — pip standard
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt  # 30-60 detik

# FAST — uv (Rust-based, 10-100x faster)
pip install uv  # install uv sekali
uv venv .venv   # create venv dalam < 1 detik
uv pip install -r requirements.txt  # 5-10 detik (10-100x faster)
```

| Tool | venv create | pip install (50 packages) | Note |
|---|---|---|---|
| `python -m venv` + `pip` | 5-10s | 30-60s | Standard, no dependency |
| `uv venv` + `uv pip` | **< 1s** | **5-10s** | Rust-based, 10-100x faster |
| `poetry install` | — | 20-40s | Dependency resolver, lock file |
| `pdm install` | — | 15-30s | PEP 582, modern |

**Hidden gem — `uv pip install --no-cache-dir` untuk Docker:**

```dockerfile
# Dockerfile — no cache untuk image size lebih kecil
RUN uv pip install --no-cache-dir -r requirements.txt

# Atau install dari pyproject.toml
RUN uv pip install --no-cache-dir .
```

**Hidden gem — `pip install` dengan `--only-binary` (skip compile, faster):**

```bash
# Hanya pakai pre-built wheel — skip source compile
pip install --only-binary=:all: -r requirements.txt

# Jika wheel tidak ada, error (tidak fallback ke source)
# Berguna untuk CI/CD — konsisten dan cepat
```

### 28.8 Python Startup Speed — Hidden Gems

**Masalah:** Python startup ~100-300ms. Untuk CLI tool yang sering dipanggil, ini add up.

```python
# SLOW — import semua di startup
import pandas as pd      # ~500ms
import numpy as np       # ~200ms
import matplotlib.pyplot as plt  # ~300ms

# FAST — lazy import (hanya saat dipanggil)
def get_dataframe():
    import pandas as pd  # import hanya saat function dipanggil
    return pd.DataFrame()

# Atau pakai TYPE_CHECKING guard
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    import pandas as pd  # hanya untuk type hint, tidak runtime
```

**Hidden gem — `python -S` (skip site-packages, faster startup):**

```bash
# Skip site.py — 50-100ms faster startup
python -S script.py

# Hanya untuk script yang tidak butuh third-party packages
# Built-in modules (os, sys, json, subprocess) tetap available
```

**Hidden gem — `python -O` (optimize, skip assert):**

```bash
# Skip assert statements — faster untuk production
python -O script.py

# Atau -OO = skip assert + skip docstrings
python -OO script.py
```

### 28.9 Memory Optimization — `__slots__` + Generator

```python
# SLOW — class dengan __dict__ (dynamic attributes)
class Product:
    def __init__(self, id, name, status):
        self.id = id
        self.name = name
        self.status = status
# Setiap instance punya __dict__ (~100 bytes overhead)

# FAST — class dengan __slots__ (fixed attributes)
class Product:
    __slots__ = ('id', 'name', 'status')
    def __init__(self, id, name, status):
        self.id = id
        self.name = name
        self.status = status
# Setiap instance ~40 bytes (60% lebih kecil)
```

```python
# SLOW — list comprehension (semua dimuat ke memory)
lines = [line for line in open("big_file.txt")]  # 1GB file = 1GB memory

# FAST — generator (lazy, 1 line at a time)
lines = (line for line in open("big_file.txt"))  # ~100 bytes memory
for line in lines:
    process(line)
```

**Hidden gem — `sys.intern` untuk string重复 (memory sharing):**

```python
import sys

# String yang sama di-reuse (tidak duplikat di memory)
a = sys.intern("lumina-overmind-api")
b = sys.intern("lumina-overmind-api")
print(a is b)  # True — same object, hemat memory

# Berguna untuk parsing data dengan banyak string重复 (log, CSV)
```

### 28.10 Caching — `functools.lru_cache`

```python
from functools import lru_cache
import subprocess

@lru_cache(maxsize=128)
def get_vps_containers(host):
    """Cache result — tidak SSH ulang untuk host yang sama"""
    result = subprocess.run(
        ["ssh", "-F", cfg, host, "docker ps --format json"],
        capture_output=True, text=True, timeout=30, check=True
    )
    return result.stdout

# First call: SSH ke VPS (~2 detik)
# Second call: return from cache (< 0.001 detik)
get_vps_containers("lumina-vps1")
get_vps_containers("lumina-vps1")  # cache hit

# Clear cache
get_vps_containers.cache_clear()
```

### 28.11 `contextlib.suppress` — Clean Error Suppression

```python
# SLOW — try/except untuk suppress error
import subprocess
try:
    subprocess.run(["docker", "stop", "container"], timeout=10)
except subprocess.TimeoutExpired:
    pass
except Exception:
    pass

# FAST — contextlib.suppress (lebih clean, lebih Pythonic)
from contextlib import suppress
import subprocess

with suppress(subprocess.TimeoutExpired, Exception):
    subprocess.run(["docker", "stop", "container"], timeout=10)
```

### 28.12 `asyncio` Timeout — Anti-Hang untuk Async

```python
import asyncio

async def long_task():
    await asyncio.sleep(999)  # simulate hang

async def main():
    try:
        # Timeout 10 detik untuk async task
        await asyncio.wait_for(long_task(), timeout=10)
    except asyncio.TimeoutError:
        print("ERROR: Async task timed out after 10s")

asyncio.run(main())
```

**Hidden gem — `asyncio.wait` dengan FIRST_COMPLETED (tidak tunggu semua):**

```python
import asyncio

async def main():
    # Jalankan multiple task, return saat PERTAMA selesai
    done, pending = await asyncio.wait(
        [task1(), task2(), task3()],
        timeout=30,
        return_when=asyncio.FIRST_COMPLETED
    )

    # Cancel task yang masih pending
    for t in pending:
        t.cancel()

    # Process result dari task yang selesai
    for t in done:
        print(f"Result: {t.result()}")
```

### 28.13 FastAPI / Uvicorn Performance — Hidden Gems

```python
# SLOW — sync endpoint (block worker)
@app.get("/health")
def health():
    time.sleep(1)  # block entire worker
    return {"status": "ok"}

# FAST — async endpoint (non-blocking)
@app.get("/health")
async def health():
    await asyncio.sleep(1)  # non-blocking, worker free untuk request lain
    return {"status": "ok"}
```

**Uvicorn workers — manfaatkan multi-core:**

```bash
# 1 worker — hanya 1 core
uvicorn main:app --host 0.0.0.0 --port 8000

# 4 workers — 4 core (4x throughput)
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# Atau via Docker
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

**Hidden gem — `uvloop` (2-4x faster event loop):**

```bash
# Install uvloop (Linux/macOS only)
pip install uvloop

# Pakai di uvicorn
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4 --loop uvloop

# Atau di code
import asyncio, uvloop
asyncio.set_event_loop_policy(uvloop.EventLoopPolicy())
```

### 28.14 Docker Python Build Speed — Hidden Gems

```dockerfile
# SLOW — install semua, baru copy code (cache invalid setiap code change)
FROM python:3.12-slim
COPY . /app
RUN pip install -r requirements.txt  # re-run setiap code change
CMD ["python", "main.py"]

# FAST — copy requirements dulu, install, baru copy code
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .          # hanya requirements — cache tetap
RUN pip install --no-cache-dir -r requirements.txt
COPY . .                          # code change tidak invalidate pip cache
CMD ["python", "main.py"]
```

**Hidden gem — multi-stage build (image size 50-80% smaller):**

```dockerfile
# Stage 1: build
FROM python:3.12-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# Stage 2: runtime (image kecil, tidak ada pip cache)
FROM python:3.12-slim
WORKDIR /app
COPY --from=builder /install /usr/local
COPY . .
CMD ["python", "main.py"]
```

**Hidden gem — `.dockerignore` untuk Python:**

```
# .dockerignore
__pycache__/
*.pyc
*.pyo
.pytest_cache/
.venv/
venv/
env/
.git/
node_modules/
audits/
docs/
*.egg-info/
.tox/
.coverage
htmlcov/
```

### 28.15 Quick Reference — Python Anti-Stuck & Performance

| Masalah | Solusi | Speedup |
|---|---|---|
| subprocess hang | `timeout=300, check=True` | Anti-hang |
| HTTP request hang | `timeout=30` + retry | Anti-hang |
| DB query hang | `statement_timeout=30000` | Anti-hang |
| Script loop tanpa batas | `signal.alarm(300)` / `threading.Timer` | Anti-hang |
| Sequential I/O tasks | `ThreadPoolExecutor` / `asyncio.gather` | 2-10x |
| JSON parse lambat | `orjson` | 10x |
| pip install lambat | `uv pip install` | 10-100x |
| venv create lambat | `uv venv` | 10-100x |
| Python startup lambat | Lazy import / `python -S` | 2-5x |
| Memory besar (class) | `__slots__` | 60% smaller |
| Memory besar (list) | Generator | 99% smaller |
| Repeated function call | `@lru_cache` | 1000x (cache hit) |
| FastAPI throughput | `--workers 4` + `uvloop` | 2-4x |
| Docker image besar | Multi-stage build | 50-80% smaller |
| Docker build lambat | Copy requirements.txt dulu | Cache hit |
| pip install di Docker | `--no-cache-dir` | Smaller image |

---

## Deprecation Note — PostgreSQL Self-Host (S5)

> Supabase and Upstash are deprecated as of Lumina v4.5. All services must connect to the **self-hosted PostgreSQL cluster** on `5.189.188.41` (VPS 1) / `169.58.155.89` (VPS 2) and the **self-hosted Redis** on `5.189.188.41:6379`.
>
> Use `DATABASE_URL=postgresql://SET_VIA_VAULT` and store real credentials in the master vault (`VPS-deploy/.env.vps`) or an HSM-backed secret manager. Never commit credentials to this repository.

---

## 29. MCP Lumina First — HARD RULE (SAKLEK)

**SETIAP task yang melibatkan pencarian data, riset, analisis, generasi konten, OSINT, atau operasi apapun WAJIB menggunakan MCP Lumina tools terlebih dahulu.**

TIDAK BOLEH skip, TIDAK BOLEH langsung pakai web search/code search tanpa dulu mencoba MCP Lumina tools yang relevan.

### 29.1 Urutan Eksekusi Wajib (6 Langkah)

1. **IDENTIFIKASI TOOL RELEVAN** — sebelum eksekusi apapun, pilih MCP tool(s) yang cocok
2. **EKSEKUSI MCP TOOL** — panggil, paralel jika multiple tools relevan
3. **FALLBACK STRATEGY** — jika MCP error, coba tool alternatif (no-LLM tools), lalu VPS lain
4. **WEB SEARCH SEBAGAI SUPLEMEN** — `search_web` HANYA setelah semua MCP gagal
5. **BACA URL LENGKAP** — gunakan `read_url_content` untuk detail
6. **COMPILE HASIL** — gabungkan data dari semua sumber

### 29.2 Tools yang Selalu Work (No LLM Dependency)

| Tool | Fungsi |
|------|--------|
| `osint_god_tier` | Username/name/email/breach check |
| `wayback_archive_tool` | Internet Archive snapshots |
| `generate_image` | Text-to-image (Pollinations) |
| `generate_qr_code` | QR code generation |
| `db_schema_visualizer` | Database ERD |
| `regex_builder` | Regex generation |
| `data_transformer` | JSON/CSV/XML convert |
| `api_tester` | API testing |

### 29.3 OSINT House — lumina-mcp-osint (canonical, :7334) — SAKLEK

| No | Rule | Status |
|---|---|---|
| 29.3.1 | Pusat OSINT: `https://mcp-osint.devproflow.com` / `http://5.189.188.41:7334` — 103 tools (canonical `packages/lumina-mcp-osint`; `mcp-tools` = mirror, jangan patch langsung — sync via `scripts/lumina-mcp-osint-sync-check.js`) | Hard |
| 29.3.2 | `data_mode` WAJIB dibaca: `real-api`=sumber nyata, `hybrid`, `ai-sim`=estimasi (jangan klaim fakta), `local` | Hard |
| 29.3.3 | Breach/credential tools **DILARANG** output plaintext password — metadata only | Hard |
| 29.3.4 | XSS/exposure tools hanya aset milik/authorized; dark-web tools clearnet-only (no .onion) | Hard |
| 29.3.5 | Federation: `osintHttp` action `federate` / `POST /call` — jangan duplikat implementasi | Hard |
Detail: SKILL.md §52 + `OSINT-MATRIX.md`/`OSINT-CODE-REVIEW.md`.

### 29.4 Yang Dilarang

1. **DILARANG** langsung pakai `search_web` tanpa dulu coba MCP Lumina tools
2. **DILARANG** skip MCP tools karena "terlalu lambat" atau "pasti gagal"
3. **DILARANG** hanya pakai 1 MCP tool jika ada multiple tools relevan — panggil paralel
4. **DILARANG** mengabaikan error MCP tanpa mencoba fallback strategy
5. **DILARANG** memberikan hasil tanpa mencoba minimal 2 MCP tools untuk task riset

### 29.4 Cascade MCP Config (Exa + Filesystem)

File konfigurasi: `C:\Users\Mojavee\.codeium\windsurf\mcp_config.json`

| Server | Fungsi | Detail |
|--------|--------|--------|
| `exa` | Web search + web fetch/crawl | `serverUrl: https://mcp.exa.ai/mcp` (anonymous, rate-limited). Untuk limit lebih tinggi tambahkan `EXA_API_KEY` dan masukkan ke query/header. |
| `filesystem` | Read/list file scoped | Scope `E:\Lumina Project` via `@modelcontextprotocol/server-filesystem`. |

Contoh `mcp_config.json`:

```json
{
  "mcpServers": {
    "exa": {
      "serverUrl": "https://mcp.exa.ai/mcp"
    },
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "E:\\Lumina Project"]
    }
  }
}
```

---

## 30. God-Tier Image Pipeline — HARD RULE (SAKLEK)

**SETIAP task yang melibatkan generasi gambar photorealistic, professional, cinematic, atau high-quality WAJIB menggunakan God-Tier Pipeline di VPS 1.**

### 30.1 Paket Selection (MANDATORY)

Sebelum generate, WAJIB tampilkan prompt ke user:

```
Mau paket mana?
A — Full Self-Hosted Max (L10, 25-35 menit, 100% offline)
B — Self-Hosted Balanced (L9, 15-25 menit, hemat RAM)
C — Hybrid Fast (L10, 3-5 menit) ⭐ RECOMMENDED
D — Hybrid Budget (L9, 1-2 menit, hemat)
```

**DILARANG** generate tanpa user memilih paket.
**DILARANG** skip prompt dengan alasan "sudah tahu pilihan user".

### 30.2 Eksekusi via SSH

```bash
ssh -S none -F "E:\Lumina Project\env-ssot\ssh\lumina-vps-ssh-config" lumina-vps1 "bash /opt/lumina/god-tier/god-tier-pipeline.sh --paket {PILIHAN} --prompt '{PROMPT}' --output {FILENAME}"
```

### 30.3 Pipeline Stages (7 Stage)

1. Prompt Enhancement — Phi-4-mini (Ollama)
2. Base Image Generation — stable-diffusion.cpp atau Pollinations
3. AI Upscale 4x — Real-ESRGAN
4. Denoise + Deblur — Klarity
5. Face Restoration — CodeFormer/GFPGAN
6. Color Correction — Open Photo AI
7. Final Output — save ke `/opt/lumina/god-tier/output/`

### 30.4 Boleh Pakai `generate_image` Biasa

- Quick mockup/prototype (bukan final)
- Icon/logo generation
- UI component screenshot
- Diagram/chart
- Thumbnail/preview
- User eksplisit bilang "quick" atau "draft" atau "mockup"

### 30.5 Copypack-First — Wajib untuk SEMUA Generasi — HARD RULE (SAKLEK)

| 30.5.1 | **SEMUA generasi konten/aset/copy** (logo, emblem, avatar, cover, iklan, hero, flyer, caption, persona-image) **WAJIB resolve copypack** `tools/godgen/copypacks/<id>.copypack.json` SEBELUM menulis prompt/copy — motif/visual/klaim hanya dari isi pack (archetypes, `claims_allowed`, `prompt_negative_terms`) + persona §49. **DILARANG tema invent yang tidak nyambung bahan** (kasus nyata: emblem buku untuk SaaS inventory F&B = off-brand). Produk tanpa pack → **WAJIB buat pack dulu/eskalasi owner**. Istilah terlarang **DILARANG muncul di field manapun termasuk `neg`** (prompt guard mem-block frasa "no people" sekalipun). Detail penuh & enforcement: **§53** | Hard |

---

## 31. No Solo Image/Video — HARD RULE (SAKLEK)

**DILARANG mengeksekusi task image/video/visual secara solo (test script, direct API call, manual execution).**

### 31.1 Wajib Gunakan MCP Tools

Semua task berikut WAJIB melalui MCP tools:
- Image generation, editing, upscaling, restoration
- Video generation, editing, rendering
- Image analysis (tag, describe, OCR, detect, classify)
- Visual inspection (UI screenshot, vision diff, layout check)
- Asset creation (logo, icon, banner, thumbnail, mockup)

### 31.2 Pipeline Wajib

```
1. MCP tools (ai_asset_tagger, generate_image, vision_cctv, ui_visual_loop, dll)
2. Asset Bank (cek existing assets, reuse jika ada)
3. IDE Singularity (generate code/components untuk visual output)
4. God-Tier Pipeline (untuk production image generation)
5. Local Vision LLM (VPS2 qwen3-vl:4b untuk analysis)
```

### 31.3 Yang Dilarang

- ❌ Test image generation dengan script solo
- ❌ Direct API call ke vision model tanpa MCP wrapper
- ❌ Manual image download + analysis tanpa MCP tools
- ❌ Skip Asset Bank saat ada asset yang bisa reuse
- ❌ Skip IDE Singularity saat ada code generation need

---

## 32. SSOT Documents & Auto-Update Pipeline

Sebelum setiap task, AI/agent **wajib membaca SSOT yang relevan**. Jangan pakai salinan lama, arsip, atau file root yang tidak canonical.

### 32.1 Daftar SSOT Wajib Dibaca (Urutan Membaca)

Daftar di bawah adalah **12 SSOT yang berbeda**, bukan mirror. Hanya row 1 (`SKILL.md`) yang punya mirror di `.devin/...`. 11 row lainnya adalah file/folder master/canonical tersendiri. Urutannya: aturan global → master docs → product registry → master env → shared central systems → product reality → rencana pengembangan → product docs → operasional → deployment status.

| No | Domain | File / Folder SSOT | Keterangan |
|---|---|---|---|
| 1 | **Global Rules** | `packages/.devin/skills/lumina-global-rules/SKILL.md` | Dokumen ini. **Hanya file ini yang punya mirror** di `.devin/...` (skills mirror + `.devin/rules/` always-on extract). 11 SSOT lainnya di bawah adalah file master/canonical tersendiri, bukan mirror. |
| 2 | **Master Docs** | `docs/00-master/` | Folder master berisi `SSOT_INDEX.md` (peta), `SSOT_FLOW.md` (diagram alur baca & update), dan master artifacts auto-generated: `LUMINA-SSOT.md`, `LUMINA-PATHS-SSOT.md`, `LUMINA-PATHS-TREE-SSOT.md`, `PORT-REGISTRY-SSOT.md`, `DEPLOY-STATUS-SSOT.md`, `LUMINA_DEPLOYMENT_SSOT_STATUS.md`, `lumina-project-tree-*-SSOT.md`, dst. Saat ada duplikat, utamakan `docs/00-master/`. |
| 3 | **Documentation Index** | `docs/DOCUMENTATION-INDEX-SSOT.md` | Peta navigasi semua docs. |
| 4 | **Product Registry** | `CORE/lumina-overmind/lumina-registry.json` | Hasil merge semua `lumina-product.yaml`. Ini registry utama. |
| 5 | **Master .env.global** | `E:\Lumina Project\env-ssot\.env.global` (atau hasil `python -m lumina_vault render-all`) | Master environment values & secrets global. Output dari Lumina Vault, wajib dicek sebelum deploy/product env. |
| 6 | **Database Central System** | `docs/03-infrastructure/database-central/runbook-database-central/DATABASE-CENTRAL-INDEX.md` + `DATABASE-CENTRAL-RUNBOOK.md`, `DATABASE-CENTRAL-FLOW.md`, `DATABASE-CENTRAL-ECOSYSTEM-ANALYSIS.md` | SSOT layanan penyimpanan & metadata sentral Lumina. Wajib dibaca sebelum mengubah storage, schema, sinkronisasi, atau worker. |
| 7 | **Lumina Vault System** | `docs/03-infrastructure/vault/runbook-vault/LUMINA-VAULT-INDEX.md` + `LUMINA-VAULT-RUNBOOK.md`, `LUMINA-VAULT-FLOW.md`, `LUMINA-VAULT-ECOSYSTEM-ANALYSIS.md`, dan `docs/03-infrastructure/vault/lumina-vault-system-guide.md` | SSOT centralized secret & credential vault renderer untuk seluruh ekosistem. Wajib dibaca sebelum menyentuh secret, env, credential, atau deploy vault. |
| 8 | **Product Reality / VPS Reality** | `CORE/lumina-overmind/lumina-vps-reality.json` + `docs/00-master/LUMINA-REAL-STATUS-SSOT.md` | Keadaan nyata produk yang berjalan di VPS, hasil `reconcile_vps_reality.py`. Baca ini sebelum product docs agar tahu kondisi real terkini. |
| 9 | **Masterplan / Rencana Pengembangan** | `docs/06-plans/LUMINA_OMNI_ULTRAPLAN_MASTERPLAN/00_INDEX.md` dan `docs/06-plans/LUMINA_OMNI_ULTRAPLAN_MASTERPLAN_v4.5/000_LUMINA_OMNI_ULTRAPLAN_MASTERPLAN_INDEX_v4.5.md` | Rencana arsitektur, fitur, dan pengembangan produk. Baca setelah tahu keadaan real supaya rencana sesuai realita. |
| 10 | **Product Docs (per product)** | `docs/01-products/<product>/runbook-<product>/` berisi `*-INDEX.md`, `*-RUNBOOK.md`, `*-FLOW.md`, `*-ECOSYSTEM-ANALYSIS.md` (central systems: `docs/03-infrastructure/<system>/runbook-<system>/`) | 4 file SSOT wajib per produk. Baca semua sebelum mengubah produk. |
| 11 | **Implementation Runbook** | `docs/07-runbooks/lumina-implementation-runbook-v4.1.md` | STATUS REAL §0 harus dicek dulu. |
| 12 | **Deployment & Status** | `docs/00-master/LUMINA_DEPLOYMENT_SSOT_STATUS.md` | Gabungan deploy live, deploy ready, implementation update status. |

### 32.2 Auto-Update Pipeline

Satu perintah untuk update semua SSOT terkait:

```bash
python scripts/lumina-ssot-consolidate.py
```

Pipeline ini akan:
1. Regenerate master registries dari `lumina-product.yaml` (`CORE/lumina-overmind/scripts/lumina-global-register.py`).
2. Fetch reality VPS (`scripts/reconcile_vps_reality.py --fetch`).
3. Regenerate `docs/00-master/LUMINA_DEPLOYMENT_SSOT_STATUS.md` dari 3 sumber kanonikal.
4. Hapus salinan duplikat generated files di luar `docs/00-master/`.
5. Update timestamp di `docs/DOCUMENTATION-INDEX-SSOT.md`.

`SKILL.md` / Global Rules **tidak ikut di-sync** di pipeline ini. Sync `SKILL.md` hanya dilakukan manual (`python scripts/lumina-sync-global-rules.py`) saat aturan global benar-benar berubah.

### 32.3 Anti-Duplicate Rule

- **Canonical master files ada di `docs/00-master/`**. File dengan nama sama di root (`LUMINA-SSOT.md`, `LUMINA-PATHS-SSOT.md`, dst) atau di `docs/` (`DEPLOY-STATUS-SSOT.md`, `PORT-REGISTRY-SSOT.md`) hanyalah salinan sementara dan boleh dihapus setelah consolidate.
- Kalau menemukan 2 file dengan nama sama di lokasi berbeda, **utamakan `docs/00-master/`** dan abaikan/tandai duplikat.
- Product docs wajib mengikuti 4-file SSOT: `*-INDEX.md`, `*-RUNBOOK.md`, `*-FLOW.md`, `*-ECOSYSTEM-ANALYSIS.md`. Lihat `docs/00-master/SSOT_PRODUCT_DOC_PROMPT.md` untuk template.

### 32.4 Post-Task SSOT Update Order

Urutan **12 SSOT di §32.1 dibaca sebelum menjalankan tugas**. Setelah tugas selesai, jalankan update **data & deployment SSOT** sesuai jenis perubahan. **`SKILL.md` / Global Rules TIDAK ikut update otomatis** — hanya di-sync manual saat aturan global benar-benah berubah.

| Urutan | Kapan dijalankan | Perintah | Hasil |
|---|---|---|---|
| 1 | Setelah edit `lumina-product.yaml` / manifest produk | `python CORE/lumina-overmind/scripts/lumina-global-register.py` | Regenerate `lumina-registry.json`, `PORT-REGISTRY-SSOT.md`, `DEPLOY-STATUS-SSOT.md`, `LUMINA-SSOT.md`, dst. |
| 2 | Setelah deploy/start/stop produk di VPS | `python scripts/reconcile_vps_reality.py --fetch` | Update `lumina-vps-reality.json` dan `docs/00-master/LUMINA-REAL-STATUS-SSOT.md`. |
| 3 | **Terakhir, wajib** setelah perubahan data/deploy | `python scripts/lumina-ssot-consolidate.py` | Regenerate registries & master docs, fetch reality, regenerate `LUMINA_DEPLOYMENT_SSOT_STATUS.md`, hapus duplikat, update `DOCUMENTATION-INDEX-SSOT.md`. |

| — | Hanya saat aturan global berubah | `python scripts/lumina-sync-global-rules.py` | Sync canonical `SKILL.md` ke mirrors. **Jangan dijalankan otomatis setiap tugas.** |

**Satu perintah paling aman:** kalau ragu, langsung jalankan `python scripts/lumina-ssot-consolidate.py` di akhir setiap tugas.

---

## 33. Central Asset First — HARD RULE (SAKLEK)

**SETIAP proses generasi (image, video, audio, icon, font, template, UI pack, dan aset media apapun untuk website/app end-to-end fullstack) WAJIB resolve dari Database Central Asset Bank + MinIO SEBELUM mencari di internet atau generate baru.**

### 33.1 Urutan Wajib — tidak boleh dilompati

| Step | Sumber | Aksi |
|---|---|---|
| 1 | **Asset Bank** (`asset_bank` MCP tool → `search`/`recommend`, atau `packages/asset-bank/`) | Query dulu. Hit cocok → **reuse**, selesai. |
| 2 | **MinIO / Database Central** (bucket `lumina-asset-bank`, `lumina-assets`) | Miss di index → cek bucket langsung |
| 3 | **Internet / provider eksternal** | Hanya setelah 1+2 miss |
| 4 | **Generate baru** | Hanya setelah 1-3 miss ATAU user minta aset eksplisit baru |
| 5 | **Register balik** | Hasil step 3/4 WAJIB di-ingest ke Asset Bank (loop tertutup — bank makin kaya) |

### 33.2 Berlaku untuk

- Image/video/audio generation via MCP tools (`generate_image`, `fal_image_gen`, `hf_image_gen`, god-tier pipeline, `seed_image_god_tier`, dll)
- **Website end-to-end fullstack**: semua media (hero image, icon, ilustrasi, foto, video), template/boilerplate, dan UI component pack WAJIB lewat Step 1-2 dulu. Bagian kode (logic/struktur) tidak wajib dari bank, tapi kewajiban lookup tetap berlaku.
- Content/copy generation yang memakai aset visual pendukung

### 33.3 Provenance Receipt (Wajib)

Setiap output generasi WAJIB membawa manifest provenance:

```json
{ "assets": [{ "ref": "<path|url>", "source": "bank|minio|web|generated", "query": "<yang dicari>" }] }
```

Output tanpa provenance manifest dianggap **tidak valid** untuk pipeline-driven jobs; untuk agent freeform, manifest masuk ke laporan akhir.

### 33.4 Enforcement di Tool Layer

Tool generasi (Step 4) mengimplementasikan pre-stage `assetBank.search` di dalam kode tool itu sendiri — bukan sekadar anjuran prompt. Field `asset_source` + query receipt dicatat. Ini satu-satunya cara membuat rule ini **tidak bisa di-bypass** secara diam-diam.

### 33.5 Yang Dilarang

- ❌ Generate langsung dari referensi sendiri tanpa cek bank/MinIO
- ❌ Download asset internet tanpa cek bank dulu
- ❌ Generate tanpa provenance manifest
- ❌ Tidak register hasil generate balik ke bank (bank mati = bank miskin)

### 33.6 Exception

- Quick mockup/draft lokal sekali pakai (sesuai §30.4) tetap boleh skip Step 5 register — tapi Step 1 lookup tetap wajib.

## 34. On-Demand Services — HARD RULE (SAKLEK)

**Directive owner 2026-10-03: resource/service berat atau occasional-use TIDAK
boleh always-on/idle-resident. Nyalakan saat dipakai, matikan saat selesai.
Standby idle = pelanggaran, bukan solusi.**

### 34.1 Prinsip

| # | Aturan | Contoh benar |
|---|---|---|
| 34.1 | Service occasional-use WAJIB on-demand — spawn saat request, exit/stop saat selesai | `lumina-browser.AppImage` di VPS1: `exec` launcher, 0 proses setelah exit |
| 34.2 | "Idle tapi jalan" TIDAK dihitung patuh — yang benar = 0 proses/0 container saat tak dipakai | `docker run --rm` per-task, `systemd` socket-activation, spawn-on-request |
| 34.3 | Long-running jobs WAJIB punya batas waktu/exit condition — tak boleh `while True` tanpa henti | render batch → `DONE` marker + exit; worker drain → terminate |
| 34.4 | Healthchecks/systemd `Restart=always` hanya untuk service yang memang always-on by-design (nginx, postgres, redis, overmind-api, auth) | searxng = always-on (tiap query browser) OK; blender/ffmpeg/render worker = on-demand |
| 34.5 | Daftar service on-demand WAJIB tercatat di HISTORY/STATUS produknya | pola launcher + start/stop command |

### 34.2 Terapkan ke

- **singularity-ide** — ACP bridge, browserless, TTS, opencode sidecars: spawn per-session saat user connect; stop saat session ditutup. Devin agent socket = always-on (entry point), isinya on-demand.
- **lumina-overmind** — render worker, gov collectors, lead hunter, scout agents: queue-triggered/cron-bounded, bukan resident loop. API/dashboard/nginx/postgres/redis = always-on.
- **lumina-browser** — installed on-demand binary (`/opt/lumina/lumina-browser/` + `/usr/local/bin/lumina-browser` exec launcher); bukan service unit.
- **llama.cpp models** — heavy tier (`:11436`) sudah switch-model on-demand; pertahankan pola ini untuk model baru.
- **drawtools/render** — blender/ffmpeg/sd pipelines: `--rm` containers/setsid batch dengan exit marker.
- Produk baru: default assumption = on-demand; always-on harus di-justify di manifest (`status`/`deploy.type`).

### 34.3 Exception (justify, bukan default)

- Edge/infra: nginx, postgres, redis, vault, dockerd — always-on.
- Query-path services dengan traffic kontinu: searxng, overmind-api, lingua-core, mcp-tools — always-on justified.
- Telemetry heartbeat producers boleh cron-bounded (exit setelah push) — bukan resident.

### 34.4 Pola implementasi yang disetujui

| Pola | Kapan |
|---|---|
| `exec` binary/AppImage launcher | Tool GUI/CLI dipanggil manual — 0 proses setelah exit |
| `docker run --rm` per-task | Job sekali jalan (render, etl, scan) |
| `setsid nohup ./batch.sh` + `DONE` marker | Batch panjang — tetap terminate saat selesai |
| systemd `Type=oneshot` + timer/socket | Service trigger-based |
| Cron `*/N` short-lived | Heartbeat/collector ringan |


## 35. Landscape-Lock Mobile UX — HARD RULE (SAKLEK)

**Directive owner 2026-10-05: semua produk web user-facing WAJIB pasang
landscape-lock — overlay "putar perangkat ke landscape" untuk pengguna HP
portrait. Ini produk kita sendiri; paksaan 1-tap landscape sah dan
diinginkan (pola game mobile).**

### 35.1 Aturan

| # | Aturan | Contoh benar |
|---|---|---|
| 35.1 | Semua web frontend yang menghadap user WAJIB mount landscape-lock di **root** (layout.tsx / index.html) — termasuk dashboard/HUD, IDE, portal, admin, storefront | `<LandscapeLock />` di root layout; `<script src="/landscape-lock.js" defer>` di index.html |
| 35.2 | Wajib pakai canonical source: `packages/lumina-landscape-lock/` (`LandscapeLock.tsx` untuk React/Next, `landscape-lock.js` untuk static/Vite/CSP-ketat) — vendor copy per app, BUKAN npm `link:`/`workspace:*` dep | `apps/web/components/landscape-lock.tsx`, `public/landscape-lock.js` |
| 35.3 | Landscape-lock BUKAN substitute responsive design — konten tetap harus usable portrait; lock = preferensi UX landscape-first | Overlay dismissable "Lanjut portrait saja" (per-session) |
| 35.4 | Jangan block desktop/tablet landscape — trigger hanya `pointer:coarse` + portrait + `<1024px` | Sudah built-in di canonical |
| 35.5 | Behavior wajib: Android 1-tap fullscreen+`orientation.lock('landscape')`; iOS fallback manual-rotate hint (iOS Safari tak support lock — keterbatasan platform, didokumentasikan ke user lewat hint) | Canonical implementation handles both |

### 35.2 Cakupan saat ini (deployed)

marktbit web, nutrigo web/admin/portal, artistforge web/admin, pdfstudio
web + pdftools, overmind dashboard (HUD), singularity IDE web,
auroratoday, paybridge web/admin/portal, aman-cafe, asean-bakery,
asean-sportainment, calastia, webmail, flix, mosquemu
web+website, musicverse admin/portal, drivexpro web, sewago,
urban-pitstop, auto-life-diary, ext-chrome dashboards. Produk baru =
wajib sejak scaffold.

### 35.3 Update propagation

Saat canonical `packages/lumina-landscape-lock/*` berubah → propagate ke
semua vendor copies (`components/landscape-lock*.tsx|jsx` dan
`public/landscape-lock.js`) + rebuild frontend terdampak.

---

## 36. Browser Automation Fleet & Session Vault — HARD RULE (SAKLEK)

> Canonical browser infra reference. Diupdate 2026-10-08 — +Camoufox
> engine lane (§36.6). Sebelumnya lane ini TIDAK terdaftar di
> registry/PORT-REGISTRY sehingga sistem dan agent sering "tidak
> membaca" keberadaannya.

### 36.1 Lane priority (SAKLEK — jangan invent lane baru)

| Urutan | Lane | Endpoint | Kapan |
|--------|------|----------|-------|
| **0** | **Camoufox LOCAL** (laptop) | `python -m camoufox` → `LUMINA_BROWSER_ENGINE=camoufox` → `acquire_browser` dengan `LUMINA_CAMOUFOX_LOCALE=id-ID` | **DEFAULT untuk SEMUA task yang dijalankan dari laptop** — browser fingerprint C++-patched, profile koheren Indonesia, egress IndiHome residential. Wajib dipakai sebelum CDP/Chrome. Hanya skip kalau task sudah ada session aktif di Chrome :9222 atau butuh aksi user di layar (liveness/camera/SMS) |
| 1 | **VPS3 browserless** (headless pool) | `ws://`/`http://` VPS3 `:3000` — dari VPS1 WAJIB via `cdp:http://172.20.0.1:3010` | Default semua automation berat/geo-strict; egress = IndiHome residential (LPSE/geo wajib lane ini) |
| 2 | **Camoufox engine** (C++-patched Firefox) | `LUMINA_BROWSER_ENGINE=camoufox` → launch LOKAL di box pemilik egress (VPS3 `/opt/lumina/camoufox/venv`; juga terinstall di VPS1 + laptop) | Target high-detection: Cloudflare/DataDome/CreepJS keras, atau butuh fingerprint koheren penuh dengan IP residential |
| 3 | **VPS3 headed lane** (Xvfb :99) | CDP `127.0.0.1:9222` (SSH-tunnel) | OAuth seeding, anti-bot yang reject synthetic input, debug visual |
| 4 | **CAMEU lane** (camoufox-host EU egress) | `cam:cameu` → VPS1 `:3420` | Task yang butuh egress **EU** (geo-tag wajib match TZ/locale); egress = IP **datacenter** VPS1 — BUKAN residential |
| 5 | **CAMSG lane** (camoufox-host VPS2 egress) | `cam:camsg` → VPS2 `:3450` | Task yang butuh egress region VPS2; egress = IP **datacenter** VPS2 — BUKAN residential |
| 6 | Local `chromium.launch` | — | FALLBACK TERAKHIR saja |

(Lane 4–5 diamend 2026-10-13 per owner D52/UB-O-022 — camoufox-host EU/US lanes sudah live sejak 2026-10-11 tapi belum terdaftar formal di §36.1. Token per-host `LUMINA_CAM_TOKEN_<UPSTREAM>` via `/etc/lumina/env.d/camoufox-host.env`, BUKAN shared `LUMINA_CAM_TOKEN`.)

(Lane `lumina-browser` AppImage :3411/:3412 dihapus dari daftar 2026-10-11 — produk sedang di-decommission (D4) dan port 3411 faktanya milik vps1-camgw socat.)

- Semua akuisisi WAJIB lewat `core_modules/browser_runtime.py` → `acquire_browser(/_sync)` — **dilarang** bare `chromium.launch` di call-site.
- `LUMINA_BROWSER_LANES` = comma list `cdp:url`/`ws:url` ordered fallback; `LUMINA_BROWSER_REMOTE_REQUIRED=1` = fail loud kalau remote mati (jangan silent local-fallback untuk task produksi).
- Browserless VPS3 **TOKEN-gated + nft peers6-only** — jangan expose publik, jangan bypass token.

### 36.2 Headed lane fakta (VPS3)

- Xvfb `:99` (`lumina-xvfb.service`), x11vnc `127.0.0.1:5900` (`lumina-x11vnc.service`, `-nopw`, reconnectable — `-once` dihapus 2026-10-07).
- Browser host = **`/usr/bin/chromium`** (Chromium 154, Debian 12). Host TIDAK punya `google-chrome` — binary chrome yang terlihat di `ps` adalah milik container browserless (UID 999).
- Launch: `DISPLAY=:99 /usr/bin/chromium --user-data-dir=/opt/lumina/browser-profiles/<name> --remote-debugging-port=9222 --no-first-run <url>`
- VNC akses: `ssh -L 5900:127.0.0.1:5900 lumina-vps3` → VNC viewer `localhost:5900` tanpa password.
- Profile persisten per service di `/opt/lumina/browser-profiles/` — jangan pakai `/tmp` (browserless tmp profile hilang per restart).

### 36.3 Session Vault (SAKLEK)

- `core_modules/session_vault.py` — storage_state AES-256-GCM per service.
- `LUMINA_VAULT_KEY` wajib ada (64-hex; terpasang di VPS-deploy `.env`, `.env.vps`, `.env.lumina-browser`, `.env.lumina-mcp-tools`); `LUMINA_VAULT_DIR` default `/opt/lumina/registry/session-vault` (0700).
- Seeding OAuth: login manual SEKALI di headed lane → `context.storage_state()` → `session_vault.save_session(service)`. Reuse via `storage_state_arg(service)` — jangan re-login berulang.
- VPS3 suspend = expected state; wake via WoL MAC `10:7B:44:90:2D:76`. **Dilarang** label VPS3-down sebagai failure.

### 36.4 Verifikasi cepat

```bash
ssh lumina-vps3 'curl -s 192.168.1.250:3000/pressure'          # browserless
ssh lumina-vps3 'systemctl is-active lumina-xvfb lumina-x11vnc' # headed lane
ssh lumina-vps1 'curl -s 172.20.0.1:3010/pressure'              # gw bridge dari VPS1
python -m core_modules.session_vault list                        # sessions tersimpan
```

### 36.5 VPS3 Networking — Triple Uplink + CGNAT/IPv6 (SAKLEK)

- **3 interface**: `enp4s0` LAN kabel Intel I211 (MAC `10:7B:44:90:2D:76`, primary, DHCP + static alias `192.168.1.250`) · `wlp5s0` WiFi5G onboard RTL8822BE (MAC `F8:28:19:B5:CA:CF`, DHCP backup) · `wlx6470021bf8a7` TP-Link RT5370 USB 2.4G (MAC `64:70:02:1B:F8:A7`, backup lambat).
- **CGNAT**: IndiHome consumer = CGNAT → **inbound IPv4 dari internet MUSTAHIL**. Jalur inbound satu-satunya = **IPv6**.
- **IPv6**: ONT delegate routed `/64` via PPPoE (`IsPD=1`, VLAN 200) — **prefix rotate ~harian**. Host-part EUI-64 stabil per MAC: enp4s0→`…:127b:44ff:fe90:2d76`, wlp5s0→`…:fa28:19ff:feb5:cacf`, wlx→`…:6670:2ff:fe1b:f8a7`. **DILARANG hardcode prefix** — resolve dari announce.
- **Announce channel (SAKLEK — sumber kebenaran "VPS3 hidup/mati")**: cron tiap menit di VPS3 `lumina-vps3-announce.py` → SSH-append 1 JSON line ke `root@VPS1:/opt/lumina/registry/host-metrics/lumina-vps3.jsonl` (isi: v6_all, v4 per-iface, vitals, GPU, iface operstate, ports, docker, suspend_expected) + HTTPS POST `/api/telemetry/metric` ke api-lumina.
- **Resolver**: helper `/usr/local/bin/lumina-vps3` terpasang di VPS1+VPS2 — resolve v6 terkini dari announce JSONL lalu SSH. Pakai `ssh lumina-vps1 'lumina-vps3 <cmd>'`.
- **Diagnosa VPS3 down — URUTAN WAJIB**: ① cek announce age (`tail -1 lumina-vps3.jsonl` vs `date`) — `>5 mnt` = benar-benar down → ② WoL ke MAC `10:7B:44:90:2D:76` (broadcast, beberapa burst — wake lambat ~90s) → ③ kalau masih mati = kemungkinan S5/deep-off atau kabel LAN ke-cabut → butuh tangan fisik. **JANGAN** deklarasikan down hanya dari satu SSH timeout.
- **Suspend = NICs mati total** — v4+v6 semua diam. IPv6 **tidak bisa** wake. WoL hanya lewat kabel `enp4s0`.
- nft inbound v6 dari global: hanya `:22`/`:9100`/`:11436` dari peers6 (VPS1 `2a02:c207:2342:849::1`, VPS2 `2a02:c207:2343:1889::1`).

### 36.7 VPS3 GPU & Render Node (SAKLEK — fakta 2026-11-04)

- **GPU**: NVIDIA GeForce RTX 3060 Ti, VRAM 8192 MiB, driver 535.309.01. Dilaporkan di announce `lumina-vps3.jsonl` (field `gpu`).
- **Pemakai existing**: lane LLM llama-swap (`VPS-deploy/lumina-llm-vps3/llama-swap-vps3.yaml`, Vulkan). Saat cek 2026-11-04 VRAM terpakai ~5.3 GB, free ~2.9 GB.
- **Aturan render GPU**: sebelum job GPU, cek `nvidia-smi --query-gpu=memory.free` via `ssh lumina-vps1 'lumina-vps3 "nvidia-smi ..."'`. **DILARANG** stop llama-swap atau unload model tanpa approval owner (lane LLM fleet ikut mati).
- **Python GPU**: system python3 VPS3 **belum** punya torch. Render CUDA butuh venv terpisah dengan torch CUDA + diffusers (belum terpasang per 2026-11-04).
- **VPS1 & VPS2**: CPU-only. Render SDXL di sana ±30 menit per gambar — jangan dipakai untuk job yang butuh GPU.

### 36.6 Camoufox engine (SAKLEK — fingerprint binary-level)

> Ditambahkan 2026-10-08. Camoufox = Firefox fork di-patch di level C++
> (bukan JS injection) — fingerprint koheren lintas layer tanpa detection
> surface. Verified di VPS3: browserscan "No bots detected", sannysoft
> all-pass, CreepJS 0% headless/stealth match, egress `180.242.130.3`
> (IndiHome residential — `proxy:false`, `hosting:false`).

- **Akuisisi**: `LUMINA_BROWSER_ENGINE=camoufox` + `acquire_browser(/_sync)` biasa — remote lanes auto-skip (camoufox local-only, Juggler/BiDi — bukan CDP). Jalankan DI box yang harus memiliki egress-nya.
- **Install points**: VPS3 `/opt/lumina/camoufox/venv` · VPS1 `/opt/lumina/camoufox/venv` · laptop user-site `python -m camoufox`. Binary+model via `camoufox fetch` (~2.5GB di `~/.cache/camoufox`).
- **Env knobs**: `LUMINA_CAMOUFOX_GEOIP=1` (default — syncs timezone/locale/geolocation/fingerprint ke egress IP via fpgen; graceful-degrade off kalau model belum ada) · `LUMINA_CAMOUFOX_HUMANIZE=1` · `LUMINA_CAMOUFOX_OS=windows` · `LUMINA_CAMOUFOX_LOCALE=id-ID` (override regional pick geoip — tanpa ini dia milih `ms-ID`, bukan `id-ID`) · `LUMINA_CAMOUFOX_DISPLAY` (X display saat `headless=False`, default `:99` = standing xvfb lane VPS3 — VNC-viewable).
- **`block_webrtc` dipaksa on** — jangan pernah bocorkan IP asli via STUN di proxy lane.
- **SAKLEK — konteks camoufox**: pakai `new_camoufox_context(/_sync)` — **DILARANG** `STEALTH_INIT_JS` (fake `window.chrome` di UA Firefox = instant lie-detector) dan **DILARANG** override `user_agent` (fingerprint launch-time harus tetap koheren).
- **Session warm**: `service=` param di `new_stealth_context`/`new_camoufox_context` auto-load `session_vault`; persist via `save_context_session(/_sync)`.
- **Beda tanggung jawab**: camoufox = fingerprint; IP tetap urusan egress box — camoufox di VPS1 egress = IP datacenter VPS1 (BUKAN residential). IP residential cuma dari lane VPS3 / laptop LAN IndiHome.

### 36.7 Browser fleet service inventory (BUKAN lane acquire — live-browser/host services)

> Ditambahkan 2026-10-11 setelah audit fleet — komponen ini aktif tapi
> sebelumnya tidak terdokumentasi di §36.

| Service | Host/Port | Fungsi | Source |
|---|---|---|---|
| `lumina-camoufox-host` (systemd) | VPS1 `:3420` · VPS2 `:3450` · VPS3 `:3420` | HTTP `/cam/*` per-session Camoufox host untuk IDE live-browser (`cam:` upstream) — Bearer `LUMINA_CAM_TOKEN` **per-host** via `/etc/lumina/env.d/camoufox-host.env` (0600, beda tiap host sejak 2026-10-11). VPS3 headed di DISPLAY :99 (VNC-viewable, profiles `admin-devproflow`/`admin-devproflow-2`); VPS1/2 headless. | `fleet/lumina-camoufox-host.py`, unit template `fleet/systemd/` |
| `lumina-vps3-camgw` (cron ×1mnt) | VPS1 gw `:3411` | socat supervisor `172.20.0.1:3411` → `[vps3-v6]:3420` — sibling dari browserless-gw, re-point saat /64 rotate | `monitoring/lumina-vps3-camgw.py` |
| `lumina-cdp-relay` (systemd) | VPS1 `172.20.0.1:9224` | TCP forwarder → `127.0.0.1:9223` (jobseeker CDP lane, docker-subnet only) | `fleet/lumina-cdp-relay.py` |
| `lumina-singularity-ide-browser` | container, docker-internal :3000 | default lane IDE live-browser — **bukan** pool umum | `ghcr.io/browserless/chromium:v2.57.0` (Chrome 153) — upgraded 2026-10-11; v1 kept stopped as `-v1` |
| `lumina-singularity-ide-live-browser` | container, node:20-alpine | IDE live-browser server (raw CDP upstreams — v2 path `/chromium`); upstream env: `LUMINA_BROWSER_WS` (default → ide-browser `/chromium`), `_RES` (+socks5 :13003), `_ID` (:3010 → VPS3 browserless `/chromium`), `_JOBSEEKER` (:9224), `_CAM/_UJI/_ADMIN` (:3411 → VPS3 cam), `_CAMEU` (:3420 → VPS1 cam), `_CAMSG` (vps2 :3450 cam) | repo singularity-ide |
| `lumina-browserless-pool` | VPS2 host-net `:3460` | Datacenter pool browserless v2 — second-chance lane via `LUMINA_BROWSER_LANES` (iptables ACCEPT dari VPS1 + wg-overlay saja; `:3000` = marktbit, jangan dipakai) | `ghcr.io/browserless/chromium:v2.57.0`, env `/etc/lumina/env.d/browserless-pool.env` (per-host token) |
| `lumina-browser-lane@<acct>` (systemd) | VPS3 CDP loopback `:9333`/`:9334`/`:9222` | Persistent headed identity lanes — Chromium `/usr/bin/chromium` di DISPLAY :99, profile `/opt/lumina/browser-profiles/<acct>`; `Restart=always` (window-close = exit 0!), `--password-store=basic` (store deterministik tanpa keyring/DBUS), `MemoryMax=4G`, `env TZ=$LANE_TZ` | unit template `fleet/systemd/`; env `/etc/lumina/env.d/browser-lane-<acct>.env` (`LANE_CDP_PORT LANE_MCP_HOST LANE_MCP_PORT LANE_TZ`) |
| `lumina-browser-mcp@<acct>` (systemd) | VPS3 `10.66.0.3:3471-3479` | `@playwright/mcp@0.0.83` Streamable-HTTP `/mcp` — agent-direct lane control. `PartOf=` lane unit (browser-WS cache basi saat lane restart → bounce otomatis). 3471 admin-devproflow-2, 3472 admin-devproflow, 3473 jobseeker-legacy | Node 24.21.0 `/opt/lumina/node`, pkg `/opt/lumina/browser-mcp`, unit `fleet/systemd/` |
| `lumina-session-probe` (cron */30) | VPS3 | Deteksi sesi IdP mati SEBELUM job gagal — per lane CDP-attach → navigate `myaccount.google.com` → cek final URL → telemetry `browser.fleet.session_state` (1 ok / 0 dead) | `fleet/lumina-session-probe.py` |

- **browserless v2**: pin `ghcr.io/browserless/chromium:v2.57.0` (Chrome 153) di SEMUA browserless (VPS3 `:3000`, VPS2 `:3460`, ide-browser). v1 `browserless/chrome` (Chrome 121) dimatikan 2026-10-11. Endpoint v2: wire `/chromium/playwright`, CDP `/chromium` — path v1 `/playwright`+root-ws MATI. Limits via env `CONCURRENT`/`QUEUED`/`TIMEOUT`/`HEALTH` (bukan nama v1).
- **WireGuard overlay `10.66.0.0/24`** (live 2026-10-11): VPS1 hub `.1` (`udp:51820`), VPS2 `.2`, VPS3 `.3` (PersistentKeepalive=25, outbound dari CGNAT), **laptop `.4`** (`WireGuardTunnel$lumina-vps1` service, conf `~/.wireguard/lumina-vps1.conf`, keepalive 25). `wg-quick@wg0` enabled ketiga host. Masquerade `172.20.0.0/16→wg0` + `FORWARD wg0→wg0 ACCEPT` di VPS1 (peer transit — tanpa ini TCP laptop→mesh mati, ICMP saja yang lolos). Fleet ports di-allow dari `10.66.0.0/24` (VPS1 `:3420`/`3010`/`3411`, VPS2 `:3460`; VPS3 host-net policy accept). SSH VPS3 dari VPS1: `ssh vps3` (alias `/root/.ssh/config` → `10.66.0.3`, key `lumina-vps1-to-vps3` — key WAJIB `-i`/IdentityFile; authorized_keys tanpa `from=`). socat v6 tetap jalan ~7 hari soak → retire setelah lanes terbukti stabil di overlay.
- Token `LUMINA_CAM_TOKEN` **sudah per-host** (dirotasi 2026-10-11 — beda di VPS1/2/3, backup `camoufox-host.env.bak-camtok-20261011`); live-browser resolve per-upstream via `LUMINA_CAM_TOKEN_<NAMA-UPSTREAM>` (CAM/UJI/ADMIN→VPS3, CAMEU→VPS1, CAMSG→VPS2, fallback `LUMINA_CAM_TOKEN`). Token browserless **sudah per-host** (`browserless-pool.env` di masing-masing host).
- Session vault: key kanonik di `env-ssot/vault/lumina-session-vault-key.json` → `/etc/lumina/env.d/session-vault.env` (VPS1, 0600) di-wire via `env_file` ke api/celery/beat + mount `/opt/lumina/registry/session-vault`. `LUMINA_VAULT_KEY_PREV` = jendela rotasi (payload menyimpan `key_id`). Blob undecryptable lama ada di `session-vault/dead/` — jangan dihapus. **KOREKSI 2026-10-12 sore: sesi Google di vault + profil lane TERBUKTI MATI** — "verified decrypt→browser" kemarin itu cacat (hanya dekripsi, bukan replay nyata). Gejala sesi mati yang menipu: `myaccount.google.com` → redirect `google.com/account/about`; Cookies DB masih punya rows tapi SID-family hilang; accountchooser tetap "ingat" email. **Verifikasi sesi yang benar = replay ke fresh context + navigasi nyata** (`fleet/lumina-session-probe.py` mengotomatiskannya). File env WAJIB LF — `session-vault.env` sempat CRLF → `LUMINA_VAULT_DIR` membawa `\r` → `load_session` silent-None.
- **Re-seed ritual** (`fleet/lumina-google-seed.py`, standing approval 37.1.9): headed chromium `DISPLAY=:99` `--remote-debugging-port` `--user-data-dir=/opt/lumina/browser-profiles/<name>` → login manual via VNC `127.0.0.1:5900` (TigerVNC, tunnel `ssh -N -L 5900:127.0.0.1:5900 lumina-vps3`) → `camoufox-venv python lumina-google-seed.py --cdp … --out s.json` (auto-detect akun asli, multi-account aware, PROFILE-MISMATCH warn — **profile follows account**) → `docker exec -i lumina-overmind-api python -m core_modules.session_vault save <svc> < s.json` → verifikasi ctx headless → hapus `/tmp/*.json` (cookie jar mentah). Snapshot bisa mati cepat bila akun mengubah security settings — re-harvest dari live window bila replay redirect/`CookieMismatch`. Xvfb `:99` tanpa WM: pakai `xdotool windowraise|windowmove|windowsize` (`wmctrl`/`windowactivate` tidak jalan).
- **Camoufox bundled uBO**: `launch_options` meng-inject uBlock Origin ke SEMUA context (incl. named profiles) — dimatikan via `exclude_addons=[DefaultAddons.UBO]` di `get_profile_ctx` (lane akun/login tidak boleh diblok; base anonymous sessions tetap uBO).
- **`CORE/lumina-browser` → `archive/lumina-browser`** (decommissioned 2026-10-11, D4) — Electron desktop browser diarsipkan, bukan dihapus; superseded oleh fleet ini. Alias path resolver sudah direpoint.
- Fleet installer/status: `fleet/lumina-browser-fleet.sh --role control|pool|residential|workstation` + `--status [--json]`; pin tunggal `fleet/versions.env`. Heartbeat `fleet/lumina-browser-fleet-heartbeat.py` → telemetry `browser.fleet.status` (cron */5 VPS1+VPS2+VPS3, drift→value>0).
- Pins produksi: `playwright==1.62.0` (camoufox 0.5.8 minta <1.63) + `camoufox[geoip]==0.5.8` ter-bake di image overmind (Dockerfile.backend), skyvern `v1.0.55`, searxng `2026.10.2-19ffbcd30`. `LUMINA_BROWSER_REMOTE_REQUIRED=1` aktif — local chromium TIDAK di-bake.
- **Egress tagging (2026-10-11):** tugas residential-required panggil `acquire_browser(..., require_residential=True)` (atau env `LUMINA_BROWSER_REQUIRE_RESIDENTIAL=1`/`strict`) — lanes diurut res-first, fallback ke dc/unknown tetap dilayani tapi emit telemetry `browser.fleet.lane_fallback`; `'strict'` menolak non-res sama sekali. Klasifikasi lane: tabel bawaan + override `LUMINA_BROWSER_LANE_CLASSES='substr:class,...'`; local launch pakai `LUMINA_LOCAL_EGRESS` (`/etc/environment`: VPS3=`res`, VPS1/2=`dc`). `egress_of(browser)` = kelas lane yang dipakai. Token di URL lane **tidak pernah** dikirim ke telemetry/log (di-sanitize).
- **Lane geo-consistency (2026-10-12):** `LANE_TZ` di env lane WAJIB cocok geo egress (VPS3 `Asia/Jakarta`, VPS1 EU `Europe/Berlin`, VPS2 US `America/Chicago`) — `Intl.DateTimeFormat` yang melaporkan UTC di balik IP residential Jakarta adalah bot-tell. WebRTC di lane mengekspos IP publik yang sama dengan egress HTTP — konsisten, bukan leak; LAN IPs sudah ke-mask mDNS.
- **MCP lane access (2026-10-12):** laptop meraih lanes lewat `.devin/mcp.json` entri `lumina-browser-uji|admin|jobseeker` (`npx mcp-remote <url>` stdio-bridge — bekerja di semua MCP client; endpoint WireGuard-only, tanpa auth internal → JANGAN pernah bind ke non-overlay IP atau tembus nginx). Gotcha: menutup window headed di VNC = browser exit(0) — `Restart=always` sudah wajib; MCP lama perlu restart (`PartOf=` menanganinya).

### 36.8 Browser Escalation Cascade — script-first → manual-browser (SAKLEK)
**Setiap task yang memang perlu browser, tanpa kecuali, WAJIB urutan ini:** ① script/batch dulu (Playwright/DOM — jalur tercepat); ② kalau script buntu/gagal/blocked → **WAJIB eskalasi manual-browser**: kendarai browser Lumina langkah-per-langkah (klik, navigasi, isi, tunggu render) via CDP/Playwright atomik dengan persistent profile/session-vault. **DILARANG** declare `blocked` sebelum manual-browser dicoba (bukti 31-Okt: script FB rename gagal → manual step-by-step sukses 8 avatar+3 reactivation). **Pengecualian**: medsos account-ops (§51.5.8) **DILARANG** step-1 — langsung manual/API resmi; posting drains & iklan resmi tetap otomatis. Detail penuh: §51.5.9.

---

## 37. Standing Approvals — Pre-authorized Ops

> Daftar operasi yang SUDAH disetujui owner — kerjakan langsung,
> laporkan hasil, JANGAN minta konfirmasi ulang. Di luar daftar ini
> tetap wajib konfirmasi (§16 governance).

### 37.1 Pre-authorized (jalankan tanpa tanya)

| # | Operasi | Batas |
|---|---------|-------|
| 37.1.1 | WoL wake VPS3 (MAC `10:7B:44:90:2D:76`, broadcast 192.168.1.x) | Kapan pun VPS3 dibutuhkan & sedang suspend |
| 37.1.2 | `docker start/stop/restart` service on-demand (browserless, comfyui, llama lanes, ide sidecars) | Sesuai §34 on-demand rule |
| 37.1.3 | SSH read-only diagnostics ke semua VPS (ps, ss, logs, df, curl health) | Bebas |
| 37.1.4 | Edit `.env` routing/endpoint + `docker compose up -d --force-recreate` service terdampak | Wajib backup `.bak` + verifikasi health setelahnya |
| 37.1.5 | Update docs/registry/SSOT/manifest (AGENTS.md, PORT-REGISTRY, lumina-product.yaml, MODELS/INFRA manifest) | Wajib — malah diharuskan §6 |
| 37.1.6 | Install runtime deps di VPS (apt/pip: chromium, playwright, dsb.) | Yang dibutuhkan task berjalan; laporkan apa yang diinstall |
| 37.1.7 | Download model weights ke dir model yang benar (HF) + sha256 sidecar | Setelah inventory; bukan delete |
| 37.1.8 | Re-run registrar/SSOT generators (`lumina-global-register.py`, `generate-registry-artifacts.py`, `lumina-fix-rules-system.py`, `lumina-sync-global-rules.py`) | Selalu — itu pipeline resmi |
| 37.1.9 | Capture `storage_state` → session_vault setelah user login manual | User yang login; agent hanya menyimpan |

### 37.2 Tetap WAJIB konfirmasi dulu

| # | Operasi | Kenapa |
|---|---------|--------|
| 37.2.1 | Delete file/model/volume/database apapun | Irreversible — inventory + blast radius dulu |
| 37.2.2 | `rm -rf`, drop table, force-push, rewrite history | Destruktif |
| 37.2.3 | Order live-trading / real-money / payment / kirim email | Side-effect dunia nyata |
| 37.2.4 | Ubah secrets/master keys/rotasi kredensial | Keamanan |
| 37.2.5 | Expose port baru ke publik / buka firewall | Attack surface |
| 37.2.6 | Kill proses milik produk live yang bukan on-demand | Downtime |


---

## 38. Jobseeker Job Vetting — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-08 oleh owner: *"perdalam dulu job-nya, yang ga masuk
> akal jangan kita ambil atau kerjakan"*. Berlaku untuk SEMUA lane jobseeker
> (Freelancer, Truelancer, Projects.co.id, Kwork, dsb.) — sebelum kirim
> proposal/bid/apply.

### 38.1 Vet WAJIB sebelum proposal — dua sisi

| Sisi | Cek | Reject jika |
|------|-----|-------------|
| **Client** | reputasi, member-since, total spent, feedback count, payment verified | Akun baru (<7 hari) **DAN** total spent 0 **DAN** 0 feedback |
| **Job** | scope vs budget, deliverables, deadline | Effective rate < $7/jam, scope samar + "hire immediately" + budget rendah |
| **Payment** | alur pembayaran | Deposit/fee di luar platform, kontak Telegram/WA off-platform, "guaranteed payment" — SCAM |
| **Deliverable** | kejelasan scope | "Convert codebase"/"build app" tanpa detail ukuran → bid dengan discovery-phase atau skip |

### 38.2 DILARANG bid bila salah satu TRUE (auto-skip)

| # | Red flag |
|---|----------|
| 38.2.1 | Client member-since ≤ 7 hari DAN total spent = 0 DAN 0 feedback |
| 38.2.2 | Minta pembayaran/kontak di luar platform |
| 38.2.3 | Budget tidak masuk akal untuk scope (contoh riil 2026-10-08: full React Native codebase conversion ₹5.000 ≈ $60 + min deposit ₹2.000) |
| 38.2.4 | "Test" gratis yang berlebihan (>30 menit kerja tanpa bayar) |
| 38.2.5 | Scope tak bisa diestimasi + client menolak milestone/discovery |

### 38.3 Catat SEMUA keputusan (SAKLEK)

- Setiap vet → tulis `jobseeker_activity`: action `bid_sent` / `bid_skipped`, detail wajib berisi alasan vet (client rep, budget, scope).
- `bid_skipped` = keputusan final yang sah — bukan kegagalan. Jangan re-bid tanpa data client berubah.
- Proposal hanya bila lolos vet: quote ≥ budget minimum wajar, cover letter spesifik scope, deposit sesuai minimum platform.

---

---

---

## 39. Jobseeker Sweep Automation v2 — HARD RULE (SAKLEK)

> Canonical research: `docs/03-infrastructure/browser-fleet/lumina-jobseeker-sweep-automation-upgrade-v2.md`
> (mirror sumber: `E:\Tester New Code\Jobseeker\RESEARCH-RESULT-automation-upgrade.md`).
> Target: ~90% auto pada lane terbuka struktural. Semua lane `_cf_*`/`_sw_*`/`_ug_*`
> wajib lewat stack ini — dilarang bypass ke lane ad-hoc.

### 39.1 Proxy chain (urutan SAKLEK)

1. **VPS3-relay** — autossh `-R :18080` reverse-SOCKS (residential IndiHome, $0) bila `/tmp/vps3-proxy.status` = up; tier-2 upgrade = WireGuard+microsocks
2. **IPRoyal ID-sticky** — `socks5://gw.iproyal.com:12321` `session-LANEID_lifetime-30m` (satu session-id per attempt)
3. **Direct DC** — hanya lane non-geo

`check_geo(pg)` setelah new_page: assert `country==ID` + `Asia/Jakarta` + WebRTC no-leak → fail-fast lane geo-sensitive.

### 39.2 Captcha cascade (urutan SAKLEK per tipe — FREE-ONLY)

> **Direktif owner 2026-10-23 (SAKLEK): solver berbayar DILARANG TOTAL — CapSolver,
> 2Captcha, NopeCHA, dsb. Tidak ada API key di manapun; JANGAN PERNAH cek
> `CAPSOLVER_KEY`/`TWOCAPTCHA_KEY` di env — key tidak ada BUKAN blocker yang sah.
> Satu-satunya jalur = cascade gratis `_solver.py`.**

| Gate | Urutan |
|---|---|
| turnstile / cf-interstitial | auto-pass ≤15s → `camoufox-captcha` click (`forceScopeAccess`+`disable_coop`) → `_solver.solve_cf_click(pg)` → camoufox escalation (cam1/cam3 residential) → **user-gate** |
| recaptcha v2 / hcaptcha | `_solver.solve_recaptcha_audio(pg)` — klik checkbox → audio challenge → faster-whisper lokal → verify ($0) → image-grid via `_vlm_ask` (`lumina-senses-gw` `:11441/vision`, `prefer:"accuracy"`) → camoufox escalation → **user-gate** |
| recaptcha v3 / enterprise | persistent profile + Google cookies + dwell-warm 60-120s → camoufox escalation → user-gate |
| custom image (Dynata dsb) | VLM grid via `lumina-senses-gw` `:11441/vision` (`prefer:"accuracy"`) → user-gate |

Solver surface tunggal: `_solver.py::solve_gate(pg)` — kaskade gratis:
CF shadow-click → audio-whisper → VLM-grid → camoufox. Semua sudah terpasang —
tidak ada yang perlu dibeli.

### 39.3 OTP ladder (urutan SAKLEK)

1. `wait_code()` Gmail v2 — query `in:anywhere from:X after:<unix_ts>` (spam-inclusive, backoff 5s→15s→30s, window 10 mnt); plus-addressing `admin.devproflow+<lane>@` untuk dedup
2. `wait_cfmail(alias)` — CF Email Routing catch-all `*@jobs.devproflow.com` → Worker→KV → endpoint baca (domain sendiri, tak pernah spam)
3. `wait_tempmail()` — disposable API (cadangan terakhir — banyak situs blacklist)

### 39.4 Lane ledger & schedule (SAKLEK)

- `lane_state.jsonl` append-only (VPS1): `{platform,status,last_check,attempts,next_retry_after,gate_reason,proxy_used}` — runner SKIP lane `live|applied|cooldown`.
- Backoff: blocked-captcha→6h, geo→proxy-ready, closed/onhold→7d, usergate→manual release.
- Re-check closed/onhold: cron fetch→cssselect→hash→diff→Bark (upgrade ke changedetection.io bila watch >10).

### 39.5 User-gate (SAKLEK — last resort only)

Camoufox headful di Xvfb + x11vnc + noVNC (bind IP VPS1, **bukan** localhost/0.0.0.0) + Bark push URL. Aktifkan per-lane `USERGATE=1` — bukan default (RAM 200-400MB/instance).

### 39.6 Urutan implementasi yang disahkan

ledger+geo+IPRoyal → `_solver.py` (free cascade) → persistent profile+warming → autossh relay → catch-all mail → user-gate → recheck cron.

### 39.7 Batas eksekusi worker/delegator — anti-loop & anti-rate-limit (SAKLEK)

> Direktif owner 2026-10-18 — dipasang permanen di template prompt delegator
> (`compose_prompt()` `lumina-jobseeker-delegator.sh`) + `CAPABILITIES.md` +
> `JOBSEEKER-README.md` aturan #6. Berlaku untuk SEMUA task worker/executor,
> tidak hanya jobseeker bila konteks sama.

| # | Batas | Aksi saat tercapai |
|---|---|---|
| 39.7.1 | Aksi apapun (submit/klik/captcha/reload/poll) **maks 3x** percobaan | 3x gagal gejala sama → STOP → `status=blocked` + `BLOCKED.md` + bukti — dilarang retry ke-4 |
| 39.7.2 | Server balas **429 / throttle / captcha-loop** | STOP TOTAL — bukan sleep-lalu-retry; melanjutkan = site flag IP lane bersama |
| 39.7.3 | **Wall-clock 15 menit** per task | Tulis partial result apa adanya → stop |
| 39.7.4 | Polling (imap/web) **maks 1-2x** per task | Dilarang loop polling dalam satu task |
| 39.7.5 | **Scope-lock** — hanya session/platform di objective | Dilarang buka session/tab/akun/platform lain |
| 39.7.6 | **ANTI-HOAX** | Gate mustahil → `blocked` + bukti nyata; DILARANG klaim done/live tanpa bukti halaman, dilarang fabrikasi evidence |
| 39.7.7 | Secrets | Password/token tidak boleh tercetak di stdout/file artefak manapun |
| 39.7.8 | **Captcha/gate → WAJIB free cascade dulu** (§39.2: `_solver.solve_gate(pg)` — cf-click → audio-whisper → VLM-grid → camoufox) sebelum menyatakan `blocked` | "No solver key" / "paid solver tidak tersedia" BUKAN blocker sah — solver berbayar dilarang total; menyerah karena key = pelanggaran |
| 39.7.9 | Task tetap `blocked` setelah seluruh jalur gratis habis (gate owner/KYC/SMS/foto-ID) | Status `blocked` final + bukti → **queue envelope DIHAPUS** — dilarang requeue blocker-sama; park permanen |

### 39.8 Jobseeker Radar — public job discovery → t-bid emitter (live 2026-10-18)
`jobseeker-radar.py` = layer-1 discovery. 3 tahap per run (hourly worker task `radar`):
1. **RADAR** — ingest API/RSS publik gratis (RemoteOK, Remotive, Himalayas,
   Arbeitnow, WeWorkRemotely RSS, Freelancer public projects API, The Muse,
   +JobSpy opsional). Read-only, tanpa login, tanpa platform touch.
2. **SCORE** — GO≥55 / RISKY≥35 / SKIP: skill-match persona (§Identitas) +
   recency bonus (<6h early-bird) + budget signal + contract-fit − scam
   markers (§38: telegram-contact/pay-first/deposit → auto-SKIP).
3. **ACTION** — insert `jobseeker_radar_jobs` (dedup sha1 id); GO → Telegram
   alert (cap `RADAR_MAX_ALERTS`) + emit `t-bid-<lane>-<hash>` ke delegator
   bila source = lane live (freelancer/truelancer/guru/malt/peopleperhour/
   braintrust/projects-coid/fastwork); external GO ≥60 → `t-bidx-*` auto-apply
   (gate bila butuh signup/login/fee), sisanya alert-only.
4. **CLIENT-GATE (SAKLEK — owner directive "yang benar-benar bayar")** — job
   platform tanpa sinyal uang riil = auto-SKIP: Freelancer wajib `is_escrow`
   (milestone funded) ATAU paid-upgrade (featured/urgent/sealed/NDA/private/
   recruiter/assisted/fulltime) ATAU `is_buyer_kyc_required` ATAU hourly-tracked
   → jika tidak satu pun = "payer unverifiable" → SKIP. Plus: `bids>100` =
   saturated SKIP, `bids>50` -12, scope-`UNREAL` (clone uber/full platform) +
   budget <$200 = SKIP, scam markers §38 diperluas (telegram/wa/dm/gmail
   contact, gift-card, guaranteed-income, unpaid-sample, investment-required).
Ledger dedup: `state/radar-seen.json`. Tabel dibuat superuser, app-user GRANT
S/I/U. t-bid objective membawa vetting §38 + proposal persona ≤150 kata.

---

## 40. Jobseeker Geo-Routing Matrix — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-08 dari audit probe 22 domain blocked: mayoritas
> "blocked" itu ISP lokal (internet-positif/CERT-intercept/ASN-range),
> **bukan** situs mati — dari VPS1-EU nyaris semua resolve 200/3xx.
> User ops: "semua by VPS kecuali yg memang butuh campur tangan saya".

### 40.1 Matriks route per region-target

| Region target situs | Lane wajib | Kenapa |
|---|---|---|
| **US / global EN** (survey US, marketplace global, bug-bounty, expert networks) | **VPS2** (US DC) atau VPS1 | Audience US → IP US paling koheren |
| **EU / UK / DE** (freelance.de, Malt, Toluna-EU, Kwork) | **VPS1** (EU DC) | Geo + latency |
| **Indonesia / Asia** (projects.co.id, Akubisa, Triaba, TGM, surveyon, LPSE) | **VPS3** (IndiHome residential) | Wajib residential-ID |
| **ISP-blocked dari ID** (Cointiply, SEOClerks, Octappush, Univox — cert-intercept positif) | **VPS1** | Bypass ISP positif |
| **ASN-edge 403** (Offernation, RewardingWays, Superpayme) | **VPS1** dulu; kalau masih 403 → abandon | Edge block range lokal |
| **reCAPTCHA v3 / Turnstile** yang reject DC-IP | **VPS3 camoufox** (fingerprint + residential) | Score tertinggi dari residential |
| **Dynata/hCaptcha interactive** | VPS3 headful + user-click, atau solver | Interactive captcha |

### 40.2 Failover SAKLEK

1. Lane geo ID → VPS3 gagal → **jangan** jatuh ke VPS1 DC tanpa flag `geo_ok=false` — situs geo-strict akan flag mismatch lebih parah dari blocked.
2. Lane geo US/EU → VPS1/2 gagal → boleh fallthrough ke lane lain region sama; jangan pakai IP ID.
3. `check_geo(pg)` wajib assert country cocok REGION TARGET situs (bukan selalu ID): US-lane → `country==US`, EU-lane → `country∈{DE,NL,FR,GB…}`, ID-lane → `country==ID`.
4. Setiap lane dicatat di `lane_state.jsonl` dengan `proxy_used` + `geo_asserted`.

### 40.3 User-gate inventory page (SAKLEK)

- Semua gate yang memang butuh user (SMS, exam, interview, KYC, Google-tap, captcha manual, publish) WAJIB terdaftar di **user-action page**: `E:\Tester New Code\Jobseeker\JOBSEEKER-ACTIONS.html` (canonical) — mirror status dari tabel `jobseeker_platforms` (kolom `status='user-action'`).
- Page = daftar link + instruksi 1-klik per item; user buka file lokal itu, klik satu per satu.
- Agent WAJIB sync page setiap status berubah (regenerate dari DB, jangan manual).
- Hal yang TIDAK boleh masuk page: task murni-bot (survey grind, HIT, bidding ter-vet) — itu tanggung jawab automation.


## 41. Automation Placement — VPS-Only — HARD RULE (SAKLEK)

**Directive owner 2026-10-10: semua automation (scheduled task, cron, tunnel
keeper, collector, updater, watcher, background loop) WAJIB dipasang di
VPS1 / VPS2 / VPS3. Laptop/workstation lokal DILARANG jadi host automation
— kecuali whitelist 41.3. Jangan pernah tanam task baru di laptop tanpa
approval eksplisit user.**

| # | Aturan | Contoh |
|---|---|---|
| 41.1 | **DILARANG** membuat Task Scheduler entry / startup item / background loop baru di laptop tanpa approval eksplisit user | ❌ `LuminaTunnelVPS1`, `LuminaFreeLLMUpdater`, `Lumina Gov Collector` — ditanam tanpa approval, dihapus 2026-10-10 |
| 41.2 | Placement default automation = VPS1 (EU) / VPS2 (US) / VPS3 (residential-ID) via cron/systemd — geo lane ikut §40 | collector → cron VPS; updater → systemd timer VPS |
| 41.3 | Laptop hanya boleh host automation yang fungsinya memang lokal-fisik — whitelist: `Lumina Refresh Docs` | regen SSOT docs/registry dari repo lokal — satu-satunya pengecualian |
| 41.4 | Automation non-whitelist yang ketemu di laptop = pelanggaran → matikan & hapus task-nya; migrasikan ke VPS jika fungsi masih dibutuhkan | geo-ID → VPS3 (egress IndiHome); EU/US → VPS1/VPS2 |

---

## 42. Redraw Build-From-Scratch — Dilarang Render dari File Bahan — HARD RULE (SAKLEK)

**Directive owner 2026-10-17: ketika user meminta "gambar ulang / tulis ulang /
redraw / duplikat" dari sebuah file bahan (PDF, DXF, PNG, scan), deliverable
WAJIB berupa dokumen baru yang DITULIS dari nol — geometri dibangun ulang via
tools (ezdxf/shapely/cv2/LSD), BUKAN render/copy/trace linework sumber.**

| # | Aturan | Detail | Status |
|---|--------|--------|--------|
| 42.1 | **DILARANG** menyerahkan render/trace/copy linework sumber sebagai jawaban atas permintaan "gambar ulang/tulis ulang/duplikat" | Trace kontur raster (`raster2dxf`), render PDF→PNG, embed raster, atau salin-tempel path sumber = **bukan** redraw — itu fotokopi vektor | Hard |
| 42.2 | **WAJIB build-from-scratch**: extract struktur/parameter dari bahan (boundary, blok, pitch, dimensi, label) → tulis entity BARU via tools | Contoh benar: `dxf2spec`/`raster2siteplan`/`vectors2spec` → `spec.json` → `make_siteplan` menulis DXF baru (lot = rect segmen lurus, blok = polygon bersih, label = TEXT entity) | Hard |
| 42.3 | **WAJIB pakai tools yang terinstall** — dilarang re-implementasi setengah matang | ezdxf, shapely, cv2 (LSD/findContours/approxPolyDP), PyMuPDF, vtracer/potrace (VPS1), matplotlib — verifikasi keberadaan sebelum menulis script | Hard |
| 42.4 | **Arah mengikuti permintaan user** — buat apa yang diminta, bukan yang termudah dihasilkan | Jika diminta redraw → redraw (42.1-42.3). Jika diminta generate dari kulit saja → `siteplan_generate`. Jika diminta analisa saja → analisa | Hard |
| 42.5 | **Render/copy/trace DIPERBOLEHKAN hanya jika user minta eksplisit** — dan output WAJIB membawa note "render diperbolehkan oleh user" | Kalau user bilang "render saja"/"trace saja"/"jiplak" → boleh jalur `raster2dxf`/render; tulis keterangan di respon + metadata output | Hard |
| 42.6 | Verifikasi visual wajib sebelum klaim selesai | Render preview output sendiri (matplotlib/PyMuPDF) → cek garis lurus/tegas, parcel terlihat, orientasi benar — jangan klaim "faithful" tanpa bukti | Hard |

### 42.7 Implementasi di toolkit civil-engineering

- `siteplan_redraw.py` / `dxf2spec.py` / `vectors2spec.py` / `raster2siteplan.py`
  = jalur PATUH (extract → spec.json → tulis DXF baru).
- `raster2dxf.py` (trace kontur) + `pdf2vector.py` (render) = **jalur render —
  hanya saat user meminta eksplisit** (42.5), wajib note di output.
- `siteplan2pdf.py` = export output DXF baru ke PDF (boleh — itu bukan render
  sumber, itu rendering hasil tulisan ulang kita sendiri).


---

## 43. IP Protection — Jual Output/Akses, Bukan Resep/Source — HARD RULE (SAKLEK)

**Directive owner 2026-10-20: *"jgn sampai kita menjual cara atau dapur kita
yang memang seharusnya tidak dibuka atau diumbar ke publik."* Semua deliverable
berbayar/publik (produk digital, listing, pitch, proposal, portfolio, deliverable
client jobseeker, marketplace upload, registry metadata) WAJIB melewati filter
ini sebelum keluar. Jual hasil masakan — jangan pernah jual resepnya.**

### 43.1 Prinsip batas (SAKLEK)

| Boleh dijual/dibuka | DILARANG dibuka/dijual (dapur) |
|---|---|
| Output: sinyal, skor, digest, report, slot visibilitas, akses undangan | Source engine, weights, thresholds, pipeline, ingest/dedup/enrichment logic |
| Kontrak API publik (yang memang sudah public) | Internal infra: VPS layout, compose, cron lanes, fleet, vault, env, secrets |
| UI/UX hasil kerja client (yang memang deliverable-nya) | Tooling internal Lumina (godgen, fleet, session vault, mcp-tools internals) |
| Klaim fitur yang terbukti | Path file internal, nama service internal, IP VPS, arsitektur sistem |

### 43.2 Aturan

| No | Rule | Detail | Status |
|---|---|---|---|
| 43.1 | **DILARANG** menjual/mengirim source code yang mengandung logika IP inti (engine, weights, pipeline, dedup, enrichment, vault, fleet, godgen) | Contoh pelanggaran yang ketahuan 2026-10-20: `marktbit-signal-indicator.pine` = verbatim port signal engine (identical weights `signalGenerator.js`) hampir dijual sebagai file Gumroad — diblok; distribusi dialihkan ke TradingView invite-only | Hard |
| 43.2 | Produk digital yang memerlukan kode berjalan lokal di sisi buyer (`.pine`, script, plugin) WAJIB dievaluasi: kalau fungsi butuh algoritma IP → distribusi hanya lewat kanal yang menyembunyikan source (invite-only/compiled/hosted) | TradingView invite-only = buyer pakai di chart tanpa lihat kode. File source tidak pernah jadi deliverable | Hard |
| 43.3 | White-label/source-license sale WAJIB bundle audit: strip engine/pipeline/affiliate/infra; grep bundle untuk `lumina\|devproflow\|/opt/\|169\.58\|5\.189\|src/signals\|src/processors` → harus bersih | Full-source = lisensi enterprise tertulis ≥$1.5k, bukan listing impulsif | Hard |
| 43.4 | Semua outbound materials (listing copy, pitch, DM, proposal, deliverable jobseeker, portfolio) DILARANG membawa internal paths, nama service internal, IP VPS, vault/fleet/tooling references | Audit regex: `(/opt/\|src/[a-z]+/\|lumina-(?!(marktbit\|products))\|169\.58\|5\.189\|vault\|godgen\|fleet\|session)` pada teks yang keluar | Hard |
| 43.5 | **Jobseeker deliverable coverage**: kode yang diserahkan ke client TIDAK boleh mengandung komentar/internal reference ke infra Lumina, tidak boleh reuse modul core Lumina (orchestration, fleet, vault, pipelines) — hanya code yang ditulis untuk scope client itu | Portfolio: pakai hasil kerja/anonymized screenshots, bukan source internal | Hard |
| 43.6 | Klaim "transparent/open" produk boleh menyebut KOMPONEN skor (RSI/MACD/dsb.) tapi DILARANG menulis bobot/threshold numerik internal di materi publik | Public breakdown UI = keputusan produk OK; menulis tabel bobot lengkap di listing/doc = leak | Hard |
| 43.7 | Registry/metadata publik (MCP registry, app stores) hanya boleh memuat endpoint + tool names yang memang public-facing | `server.json` OK; jangan masukkan diagram arsitektur/topologi | Hard |
| 43.8 | Sekali source IP keluar = irreversible. Bila ragu → tahan deliverable + tanya owner | "Zip siap" / "publish" memerlukan re-verifikasi filter ini | Hard |

### 43.3 Checklist pre-publish (wajib jalan sebelum upload/deliver apapun)

1. Deliverable mengandung source dengan logika inti? → strip atau kanal invite-only
2. `rg -n "(/opt/|src/|lumina-|169\.58|5\.189|vault|fleet|godgen|session_vault|signalGenerator|technicalIndicators)"` pada semua teks/file keluar → harus nol hit kecuali white-list publik (`lumina-marktbit`, domain publik)
3. Komentar kode di file terjual menyebut path internal? → bersihkan
4. Harga sebanding nilai IP? → full-source IP tidak pernah di bawah enterprise tier

---

## 44. Ad Raster Text Safe-Area — HARD RULE (SAKLEK)

**Semua teks yang di-raster ke image iklan WAJIB diukur dalam piksel dengan formula yang IDENTIK dengan cara teks digambar — bukan diestimasi dari jumlah karakter.**

Root cause 2026-10-20: `lumina-poster-compose.py` mengecilkan font berdasar `draw.textlength()` natural width, tapi render memakai letter-tracking per-karakter (`+trk×(n-1)` px). Font yang "fit" saat diukur overflow ~250px saat digambar → subtitle `b2b-kitchen` kepotong dua sisi canvas ("…ola … otoma…"). Planner `max_sub` (char count) tidak menangkap ini — 70 char tetap bisa overflow piksel.

### 44.1 Aturan

| No | Rule | Detail | Status |
|---|---|---|---|
| 44.1 | Setiap composer teks→raster WAJIB punya satu fungsi `_tracked_w(draw, text, font, trk)` sebagai single source of truth; fungsi fit dan loop render WAJIB memakai formula yang sama | Drift antara "yang diukur" dan "yang digambar" = clipping terjamin | Hard |
| 44.2 | Fit = shrink-to-fit hingga `min_size`; fallback di `min_size` = drop letter-tracking ke 0 lalu cek ulang; masih overflow → flag `ok=false` (BUKAN truncate copy diam-diam) | Estetika tracking dipertahankan bila muat; copy tidak pernah dipotong senyap | Hard |
| 44.3 | Safe-area = `w − 2×margin` dengan `margin = w×0.07` per sisi; teks tidak boleh melewati rect ini di canvas manapun (semua format) | Margin 7% = title-safe broadcast convention | Hard |
| 44.4 | Composer WAJIB emit `text_fit{field: {ok, px, max_px, size, tracking}}` + `text_fit_ok` ke provenance (stdout `PROV` → merged ke `.prov.json` oleh `run_tool`); field overflow → juga `TEXTFIT-FAIL` ke stderr | Bukti terukur per field, terlihat di log worker | Hard |
| 44.5 | QA gate (`lumina-ads-videoqa.py` check `text-fit-*`) membaca prov → `fail` bila ada field `ok=false` → `publish_state` tetap `PAUSED` | Fail-closed: artefak ada untuk diagnosis, publish tertahan | Hard |
| 44.6 | Composer DILARANG exit non-zero saat text-fit gagal | Lane-fail → retry tak berujung; flag lewat prov→QA adalah jalur yang benar | Hard |
| 44.7 | Char-cap planner (`max_title`/`max_sub`/`hook`/`vo`) = first-line filter, BUKAN jaminan geometri — renderer adalah jaminan fail-closed terakhir | Dua lapis: copy pendek (planner) + pixel-proof (composer+QA) | Hard |

### 44.2 Checklist composer baru

Sebelum tool teks→raster baru dipakai produksi: (1) ukur lebar dengan formula render yang sama, (2) tentukan safe-area, (3) emit fit-report ke prov, (4) daftarkan check QA — tanpa keempatnya tool dianggap belum selesai.

---

**Canonical location:** `packages/.devin/skills/lumina-global-rules/SKILL.md`  
**Sync script:** `scripts/lumina-sync-global-rules.py` — run setelah mengubah canonical untuk sinkronkan ke `.devin/skills/lumina-global-rules/SKILL.md` (root + per-product). Always-on rules: `.devin/rules/lumina-core-rules.md` (regen via `scripts/lumina-fix-rules-system.py --only p2`).

---

## 45. Persona Centralization + lumina-senses — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-23 — persona fleet terpusat penuh di VPS1.

### 45.1 Aturan

| No | Rule | Detail | Status |
|---|---|---|---|
| 45.1 | **DILARANG** hardcode identitas/cred/aturan persona di script — resolve WAJIB via `jobseeker-persona-runtime.py` (`--field`/`--cred`/`--session`/`--evaluate`/`--voice-check`/`--system-prompt`/`--ident`; `--from-json` snapshot di VPS3) | Schema `jobseeker_persona_*` di `lumina_overmind`; drift identitas (zip `42111` vs `42171`) sudah pernah terjadi | Hard |
| 45.2 | Agent WAJIB baca `/opt/lumina/jobseeker/JOBSEEKER-STATE.md` SEBELUM patch jobseeker — manifest live auto-gen (`jobseeker-manifest-gen.py`, refresh canary harian) | File/flag/timer/capability yang SUDAH ada — anti "tidak terbaca" | Hard |
| 45.3 | Senses bersama = `lumina-senses-gw` VPS1 `:11441` — POST `/vision` `/transcribe` `/speak`, Bearer `LITELLM_MASTER_KEY`; **`prefer:"accuracy"` wajib utk grid/captcha** (`vision-or-qwen3vl30b`) | Produk `lumina-senses` registry #136; jangan weld endpoint per-produk | Hard |
| 45.4 | Capability cross-VPS baru WAJIB registrasi 4 lapis: `lumina-product.yaml`+`lumina-global-register.py`, `jobs-manifest.yaml`, `JOBSEEKER-STATE.md`, firewall `rules.v4` | Tanpa ini = pulau tak terbaca | Hard |
| 45.5 | Mailbox persona = fetchmail→dovecot `gmail-uji@mail.devproflow.com` (`_imap_mail.py list`) — BUKAN gmail OAuth (dead) | Recovery akun: forgot-pwd→mailbox→set creds; jangan buat email baru | Hard |
| 45.6 | VPS role: VPS1=hub (DB+delegator+gw), VPS2=services+remoteDB, VPS3=lane+`--from-json` snapshot (bukan DB langsung) | Snapshot-sync hourly via timer | Hard |

---

## 46. Canonical File Landing — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-23 dari audit lintas-VPS: infra canonical asset
> sudah ada (MinIO `lumina-assets` + `database_central_assets` +
> `lumina-mcp-asset-bank` :4037) tapi adopsi ~0 — 108 assets, 0 routing
> rules — karena tidak ada aturan landing yang mengikat.

### 46.1 Kelas landing (SAKLEK — tiap file masuk SATU kelas)

| Kelas | Wajib mendarat di | DILARANG di |
|---|---|---|
| `ASSET` — output durable produk (media/template/doc/dataset/code) | MinIO `lumina-assets` + row `database_central_assets` via `storage_manager.ingest_asset()` / MCP `:4037`; path `master/<cat>/<subcat>/<p2>/<id><ext>` atau `processed/<cat>/<subcat>/<tool>/...` | workspace task, /tmp, root produk |
| `WORK` — artefak ephemeral task | `delegator/workspace/<tid>/` atau `<product>/.tmp*` — boleh berantakan, boleh dibersihkan | katalog canonical ASSET |
| `STATE` — state fleet runtime | `/opt/lumina/state/` per-host (manifests, ledgers, cursors, `jobseeker/state/`) | workspace task |
| `SECRET` — creds/keys/sessions | vault + `state/lane-creds/*.pass` (0600) — JANGAN pernah di WORK/ASSET/stdout | di mana pun |
| `EVIDENCE` — bukti anti-hoax | workspace selama task → durable? archive ke `state/` atau asset `evidence/` | dibuang tanpa result JSON |
| `LOG` | `/var/log/lumina/` | root produk |
| `STAGING` | `<dir>/in` + `out` (pola `database-central/scripts/*`) | campur in+out |
| `MOBILE-APK` — APK/AAB signed (distributable, per product+version) | **LAPTOP `E:\LuminaMobileAPKs\` (canonical — owner directive 2026-11-09: SEMUA pembuatan APK wajib save di laptop)**; staging build boleh di VPS `/opt/lumina/<product>-apk/`, tapi artifact final WAJIB ke laptop | workspace task, /tmp, root produk, docs/ |

### 46.2 Root canonical per host

- **VPS1**: `/opt/lumina/` (infra) · `/var/lumina/data-asset-core` (asset disk fallback) · `/var/log/lumina/` (logs)
- **VPS2**: `/opt/lumina/` + `/opt/lumina/storage/minio/` (MinIO data) — products di docker volumes
- **VPS3**: `/opt/lumina/` (lane) + `/opt/lumina-godgen/` (gen jobs: `jobs-*`/`done`/`assets`)
- **Laptop**: `E:\Lumina Project\` (code+docs SAJA) + `E:\Tester New Code\` (dev lanes) + **`E:\LuminaMobileAPKs\` (KHUSUS artifact APK mobile — canonical, owner directive 2026-11-09; pengecualian eksplisit dari 46.3.6)** — laptop BUKAN landing production (§41). Artefak dev lokal WAJIB ke `_artifacts/` (sudah dibuat di kedua root + `siteplan/` subdir) — bukan loose di root.

### 46.3 Larangan (SAKLEK)

| No | Rule | Status |
|---|---|---|
| 46.3.1 | Stray files di root produk/service (png/json/log lepas di `/opt/lumina/<svc>/` atau root repo) — masuk kelas-nya atau hapus | Hard |
| 46.3.2 | Output durable di `/tmp` — /tmp evaporates; durable WAJIB ASSET/STATE | Hard |
| 46.3.3 | Asset durable tanpa row `database_central_assets` — file MinIO tanpa katalog = asset yatim | Hard |
| 46.3.4 | Bypass `fileHash` dedup — file_hash sama → reuse asset (§8.1), jangan tulis ulang | Hard |
| 46.3.5 | Secrets/keys di kelas apapun kecuali SECRET/vault | Hard |
| 46.3.6 | Runtime artifacts di laptop `E:\*` — laptop = authoring only. **Pengecualian SAKLEK (owner directive 2026-11-09): `E:\LuminaMobileAPKs\` adalah canonical landing untuk SEMUA APK/AAB mobile — APK WAJIB di-save ke sana, dan tetap disinkronkan ke VPS kalau perlu (bukan sebaliknya).** | Hard |

### 46.4 Schema asset canonical (existing — JANGAN invent baru)

- **Categories**: `media_video` `media_audio` `media_image` `media_font` `media_icon` `web_content` `template` `document` `dataset` `code_snippet`
- **Source types**: `seeded` `scraped` `curated` `mcp_processed`
- **Host**: MinIO `lumina-assets` (default semua kategori; fallback disk + metrik `minio_disk_fallback_total`)
- **Entry point**: `storage_manager.ingest_asset()` (overmind) atau MCP `lumina-mcp-asset-bank` :4037
- **Public URL**: `https://assets.devproflow.com`
- **Routing**: `database_central_storage_routing_rules` (kosong = semua → minio)

## 47. Upstream Source Tracing — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-23 dari operasi Bhumi/ATR-BPN (siteplan): metodologi
> "pancing dulu, cari sumber aslinya, baru integrasi" — berlaku untuk SEMUA
> penelusuran/searching sumber bahan dasar produk Lumina. DILARANG
> integrasi API/data berdasar tebakan endpoint.

### 47.1 Urutan wajib (apple-to-apple)

1. **Front door dulu** — fetch halaman depan, identifikasi stack
   (map lib: mapbox/leaflet/cesium; framework; chunk list). Jangan
   blind-probe endpoint sebelum tahu bentuk aplikasinya.
2. **Baca katalog, bukan satu layer** — untuk GIS/geodata:
   `GetCapabilities` (WFS/WMS) → `DescribeFeatureType` → enumerasi SEMUA
   layer + skema field. Katalog = peta kebenaran; data asli sering beda
   nama dari yang terlihat di UI (Bhumi "blok kepemilikan" = `PTPRPublished`,
   bukan `kawasan`).
3. **Lane check SEBELUM pull** — uji dari lane geo yang cocok:
   sumber geo-strict (mis. gov ID) biasa menolak IP datacenter VPS1/2 →
   pakai VPS3 residential (§36/§40) atau browser-direct CORS-open.
   Catat lane requirement per sumber — jangan diulang tiap task.
4. **Cari pintu tersembunyi** — proxy server-side (`/api/proksi`),
   env-baked base URL, style JSON, sub-route app (`/peta`). Map app
   modern = style/config dari API internal, bukan hardcode.
5. **Prefer kontrol data di atas citra** — urutan kebenaran:
   `titik ukur resmi (GNSS/monumen, hrms/vrms tercatat)`
   `> kadastral/pemerintah > citra satelit`. Sumber hulu citra provider
   jarang bisa diverifikasi — jangan klaim presisi di atasnya.
6. **Privacy gate** — layer berisi data pribadi (NIK/KTP/pemilik/
   keluarga) → geometri saja, JANGAN bulk-harvest field personal.
7. **Tuliskan temuan** — nama layer, skema field, pola URL, lane yang
   dibutuhkan, tier akurasi → canonical doc produk (AGENTS/toolkit doc).
   Knowledge di chat saja = hilang.

### 47.2 Anti-pola (DILARANG)

| No | Larangan | Status |
|---|---|---|
| 47.2.1 | Asal tabrak endpoint guessing tanpa recon frontend dulu | Hard |
| 47.2.2 | Bulk pull lewat IP datacenter ke sumber geo-strict | Hard |
| 47.2.3 | Klaim presisi/akurasi sebelum sumber & residual diverifikasi | Hard |
| 47.2.4 | Bulk-harvest field personal-data (KTP/NIK/keluarga) | Hard |
| 47.2.5 | Integrasi layer sebelum katalog lengkap dibaca (satu layer ≠ semua) | Soft |

### 47.3 Referensi kasus — ATR/BPN (hasil tracing 2026-10-23)

- GeoServer open: `https://geoportaltematik.atrbpn.go.id/geoserver/geoportal/ows`
  (WFS, CORS-open → fetch langsung dari browser ID)
- Layer: `PTPRPublished` (nis/pemilikan/penguasaan/penggunaan/pemanfaatan),
  `kawasan` (+status/timestamps/sub-*), `gnss` (titik kontrol + hrms/vrms —
  anchor survey resmi), `pajak` (nib+luas, ada NIK), `tptr` (PRIVASI: KTP/
  keluarga — jangan tarik), ltv/penilaian/mitigasi/derivatif/intip/
  layerptpr/poi_ptpr/petakawasan
- Bhumi app = Next.js + Mapbox GL; config via API internal +
  `/api/proksi` (server-side JSON proxy)
- Lane: IP datacenter ditolak (timeout) — wajib egress ID / CORS-direct

---

## 48. Browser-Lane Real-Render — pola fetch anti-WAF universal

> *"Render dulu, baru ambil. Kalau kamu tidak render dari awal sama
> sekali, mereka tahu — dan menolak."* — prinsip yang terbukti di F5/ATR.

**48.1 — Kapan wajib lane browser asli (bukan urllib/curl):**

Sumber yang memakai WAF challenge-silent (F5 BIG-IP TS-cookie, Cloudflare
JS-challenge, Akamai Bot, Imperva): urllib/curl/selenium-naif TIDAK PERNAH
lewat — cookie yang diterbitkan tergantung TLS fingerprint (JA3) +
navigator.webdriver + perilaku render. Hanya browser sungguhan yang
menyelesaikan PoW/cookie-issuance secara sah.

**48.2 — Resep universal (terukur 2026-10-23, kasus bhumi.atrbpn.go.id):**

1. `setUserAgent` Chrome/Windows asli SEBELUM navigasi pertama
   (`Chrome/131.0.0.0`, `platform:'Win32'`). `HeadlessChrome`/automation
   flag → WAF langsung flag → cookie parsial → endpoint protected 403.
2. **Render-first**: muat halaman aplikasi (bukan endpoint data langsung),
   tunggu render selesai (networkidle + buffer 3-5s) — WAF menerbitkan
   cookie lengkap HANYA setelah browser membuktikan render penuh. Meminta
   endpoint data tanpa render = tanda bot → 403 walau cookie ada.
3. Fetch data DALAM konteks halaman (page.evaluate / resource request)
   — cookie session + referer + fingerprint koheren.
4. Session reuse: sekali challenge lewat, cookie berlaku untuk request
   data berikutnya dalam context yang sama — jangan launch browser per
   request (cache hasil tile/data agresif di server kita).

**48.3 — Pintu akses per lane:**

| Lane | Pintu | Format |
|---|---|---|
| browserless v2 (VPS3 :3000, token) | `POST /function` | body RAW JS `export default async ({page})=>{...}`, Content-Type `application/javascript`; `module.exports`/`{code}` = ditolak. Launch: `&launch=<b64-json>`. Context baru per call — jangan andalkan persistensi. |
| browserless via CDP (VPS1 cdp:3010) | playwright/puppeteer connect | aturan lane 36.1 — token + peers |
| camoufox lokal (local-only) | `new_camoufox_context` rule 36.6 | fingerprint binary-level; jangan STEALTH_INIT_JS / override UA |
| headed Chrome (user) | playwright MCP | untuk verifikasi/seed manual |

**48.4 — Jaringan lane produksi siteplan:**

```
VPS2 container → 172.17.0.1:8300 → VPS1:8300 → VPS3 browserless:3000
VPS2 container → 172.17.0.1:8199 → VPS1:8199 → VPS3 tinyproxy:8888
```
- SSH `-L` bound ke docker0 (172.17.0.1) — bound ke 127.0.0.1 TIDAK bisa
  dicapai container.
- iptables ACCEPT `docker0→8300/8199` di host (INPUT default DROP).
- `ssh -f -N -L ... -o ExitOnForwardFailure=yes -o ServerAliveInterval=30`

**48.5 — Catatan:**
- Cookie paste manual dari user = gagal dua kali: IP-bound (F5) + cookie
  httpOnly tak terlihat `document.cookie`. Solusi benar = browser membuat
  session sendiri (48.2), bukan replay cookie.
- Simpan hasil tile/data ke cache disk + TTL; request upstream hanya
  untuk cache-miss (WAF rate-limit menghukum burst).

**48.5b — Geo-routing lane (SAKLEK):**
- **Sumber geo-strict INDONESIA** (geoportaltematik, igtpr, bhumi/*) →
  lane residential ID: `vps3` tinyproxy (8199) / `brw` browserless (8300).
- **Sumber geo-strict EU/AMERIKA** → JANGAN lewat vps3 — region salah.
  Lane region: `cam:cameu` (EU, VPS1:3420) / direct untuk terbuka
  (gmap/bing/GIBS). Region VPS: VPS1+VPS2=Contabo FR (EU), VPS3=IndiHome ID,
  lane US belum ada. Render-first per-region — browser di region target.
  Rule 40.2 berlaku.
- Vault/tile-store (8301) = canonical untuk session+cache — boleh dipakai
  semua lane; bedakan `svc` per-lane jika sumber sama punya tier beda.

**48.5c — Fetch-etiket anti-tarpit (terukur 2026-10-23):**
- FRED (fredgraph.csv) **men-tarpit semua custom UA** (Mozilla/5.0 bare,
  goodsbooks-pricefeed → ReadTimeout); httpx default UA / curl → 200.
  Untuk sumber "polite API" seperti FRED: **jangan set User-Agent**.
- Docker container dengan IPv6 route rusak: httpx macet di v6 sebelum
  fallback v4 → ReadTimeout palsu. Paksa AF_INET scoped bila perlu.
- Serial fetch satu IP → tarpit window; gap ≥15s antar-seri aman.
- fredgraph.csv kolom = `observation_date,<SERIES_ID>` (bukan `value`).

**48.5d — Layer umum Bhumi TANPA filter (koreksi besar 2026-10-23):**
- `/bhumigs/umum` (path di panel/items/layers) = virtual Next.js — DOWN.
- `/expapi/umum/wms?filter=<ecdh>` = HANYA utk highlight Persil (bukan tile umum).
- **`/expapi/bhumigeos/umum/wms`** = backend LIVE semua layer `umum:*`
  (LBS=lahanbakusawah_new, LSD=lsd_merge, PTUS=PenggunaanTanah,
  kawasan_hutan, Persil) — PNG langsung tanpa filter, F5-session-gated →
  lane 'brw' (render-first VPS3).
- **`/expapi/rtrw/wms`** = petabpn:* (rtrw_kabkot_merge dsb.) — lane 'brw'.
- igtpr IGT-* shp_* entries di panel Bhumi = status **archived** —
  GetCapabilities igtpr TIDAK memuatnya; semua tile = blank 1784B
  identik. `igt:Zona Nilai Tanah` satu-satunya yg real (lane vps3).
- Coverage LBS/LSD tipis — tile kosong di area non-sawah adalah wajar;
  verifikasi di Karawang/Jateng (57KB/142uniq) bukan Emerald.

**48.6 — Temuan ATR/BPN untuk SEMUA worker/delegator (2026-10-23):**

- `geoportaltematik` WFS + `igtpr` WMS/WFS = PUBLIK tapi **geo-strict**
  (IP datacenter → timeout). Lane wajib: tinyproxy VPS3 (residential).
- `mprx bhumi_persil` = F5 + render-gate → **wajib browserless** dengan
  resep 48.2 (UA asli + render-first + fetch dalam konteks + tile 512px).
- `expapi/umum/wms` = tile terenkripsi ECDH per-session (filter AES).
- `/bhumigs/*` = path virtual, tak nyata. `/api/proksi` = JSON-only.
- Siteplan-revenue sudah punya lane produksi ini: `/wfs` (WFS generic)
  + `/t/<svc>` (registry) — pakai, jangan duplikasi.
- Axis-order EPSG:4326 = lat,lon — balik = diam-diam kosong.
- Credential/cookie session → `session-vault` VPS3 :8301 (48.3), bukan file.
- Tile hasil → shared tile-store vault (48.3) — jangan fetch ulang.

---

## 49. Cognitium Persona — Wajib Baca Sebelum Build/Upgrade Produk — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-24 — persona produk = source-of-truth scope/tone/safety.
> Runtime chat auto-resolve `getPersona(productId)`; agent TIDAK auto-baca —
> rule ini menutup gap itu.

### 49.1 Aturan

| No | Rule | Contoh | Status |
|---|---|---|---|
| 49.1 | **WAJIB** baca `CORE/lumina-cognitium/src/personas/<productId>.ts` sebelum build/upgrade/copywriting/UI produk yang punya persona | dir `lumina-marktbit` → persona `marktbit` (strip prefix `lumina-`) | Hard |
| 49.2 | **DILARANG** invent scope/tone/klaim produk sendiri kalau persona ada — ikuti `scope`, `PROMPTS`, `SAFETY`, `tools` | marktbit: "never financial advice" wajib dipatuhi copy | Hard |
| 49.3 | Produk tanpa persona → **JANGAN** klaim persona ada; buat `personas/<id>.ts` + register di `personas/index.ts` dulu, atau tanya owner | pdfstudio, paybridge → butuh file baru | Hard |
| 49.4 | Wiring chat produk **WAJIB** pola canonical: `components/CognitiumChat.tsx` + `app/api/cognitium/chat/route.ts` proxy → `https://cognitium.devproflow.com/api/cognitium/chat` + mount di layout root | marktbit = referensi implementasi | Hard |
| 49.5 | Proxy **DILARANG** ke localhost/127.0.0.1 — base URL fallback = domain produksi cognitium; env override `*_COGNITIUM_API_URL` | `MARKTBIT_COGNITIUM_API_URL` | Hard |
| 49.6 | productId persona **HARUS** cocok dengan yang dikirim widget — mismatch → `404 unknown_product` | widget kirim `productId:'mosquemu'` → registry `mosquemu` | Hard |

### 49.2 Checklist wiring produk baru

1. Buat persona `personas/<productId>.ts` (scope + surfaces + PROMPTS + SAFETY
   + buildSystemPrompt) → register di `personas/index.ts` Map.
2. Copy pola `components/CognitiumChat.tsx` + `app/api/cognitium/chat/route.ts`
   dari `lumina-marktbit/apps/web` (canonical).
3. Mount `<CognitiumChat />` di layout root; kirim `productId` yang terdaftar.
4. Set env `<PRODUK>_PRODUCT_API_URL` (toolBase/context) +
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY` bila enforce — JANGAN hardcode key.
5. Verifikasi: `POST {productId,surface:'web',messages}` → jawaban persona,
   bukan `unknown_product`/`unknown_surface`.

---

## 50. Publishing Language — English Default — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-27 — dilanggar pada post FB MarktBit pertama
> (caption + teks kartu terbit berbahasa Indonesia; dikoreksi di hari sama).
> Berlaku untuk SEMUA produk dan SEMUA kanal outbound.

### 50.1 Aturan (SAKLEK)

| No | Rule | Status |
|---|---|---|
| 50.1 | Semua konten yang dipublish ke platform publik (FB, Reddit, Telegram, X, IG, forum, dsb) — caption, judul, bio, komentar — **WAJIB English** | Hard |
| 50.2 | Teks yang **di-render ke dalam aset** (kartu, banner, thumbnail, watermark) juga **WAJIB** English — bukan hanya caption | Hard |
| 50.3 | **Satu-satunya pengecualian**: channel/grup berbahasa China/Korea → boleh zh/ko; selain itu bahasa non-English **tidak boleh** | Hard |
| 50.4 | Bahasa Indonesia / bahasa lain **DILARANG** untuk konten publik kecuali perintah eksplisit owner untuk konten spesifik itu | Hard |
| 50.5 | Job spec / feed template berisi caption non-English ke kanal publik = bug — perbaiki template-nya, JANGAN publish dulu | Hard |
| 50.6 | Konten internal (draft, ledger, log, laporan ke owner) boleh bahasa owner — aturan ini **hanya** untuk outbound/publik; konten publik **tidak boleh** non-English | Hard |

---

## 51. Account & Channel Provisioning Policy — HARD RULE (SAKLEK)

> Ditetapkan 2026-10-31 — mandat owner: "perbaiki, update, upgrade — SEMUA
> account yang dibutuhkan untuk medsos DAN telekomunikasi — semua di 5 benua
> wajib aktif — terapkan keras di skill, canonical skill, global rules, semua
> system, VPS, dan local laptop."
> Machine truth: `VPS1:/opt/lumina/social-publisher/accounts.json` → doc view
> `docs/00-master/LUMINA-SOCIAL-ACCOUNTS-SSOT.md`.

### 51.1 Umbrella-first & zero-phone-first (SAKLEK)

| No | Rule | Status |
|---|---|---|
| 51.1.1 | **UMBRELLA-FIRST**: distribusi konten default lewat akun pusat (FB Pages portfolio Lumina DevFlo, YT `@DevProFlow` playlists, Reddit `u_devproflowhq`, LinkedIn Dev Proflow). Akun per-produk **HANYA** bila channel zero-phone ATAU produk wajib identitas sendiri | Hard |
| 51.1.2 | **ZERO-PHONE-FIRST**: TG channels + FB Pages = provisioning tanpa nomor baru. **DILARANG** coba nomor baru/VoIP — Meta/X/Discord tolak range virtual (bukti 31-Okt: SMS IG tidak pernah tiba) | Hard |

### 51.2 Phone-bound = owner-gate (SAKLEK)

| No | Rule | Status |
|---|---|---|
| 51.2 | IG/X/TikTok per-produk, Discord server, WA dedicated numbers → daftar di SSOT §5 sebagai blocker. **JANGAN** eksekusi, **JANGAN** beli nomor. Nomor = resource langka (owner: 1909 + nomor sentral saja) | Hard |

### 51.3 Anti-hoax (SAKLEK)

| No | Rule | Status |
|---|---|---|
| 51.3 | Status `live` **HANYA** dengan bukti URL (t.me → HTTP 200, permalink FB/YT). Gagal → `gated:<gate>` + bukti, maks 3x retry (§39.7). **DILARANG** klaim live tanpa bukti halaman | Hard |

### 51.4 Machine map & scope-lock (SAKLEK)

| No | Rule | Status |
|---|---|---|
| 51.4.1 | `accounts.json` = satu-satunya machine map; doc regen **HANYA** lewat `scripts/lumina-social-accounts-export.py` (blok `AUTO:` — **DILARANG** edit manual) | Hard |
| 51.4.2 | **PARKED/INTERNAL — jangan masuk wave**: urban-pitstop, auto-life-diary (TG privat — owner decision); webmail, siteplan-revenue, trader = internal-only; **aman-cafe + asean-bakery = INTERNAL — skip dari SEMUA wave** | Hard |
| 51.4.3 | **devflo TIDAK perlu TG channel sendiri** — umbrella sudah punya FB Page + YT + Reddit; **JANGAN** boros slot `@handle` di cap public-admin Telegram | Hard |
| 51.4.4 | **Lifecycle `status` field = canonical** (accounts.json, owner-only changes): `active` (publik jalan), `parked` (produk konsumen diparkir), `internal` (tool/bisnis internal — tak pernah publik), `umbrella` (lumina-devflo), `alias:<target>`. **Semua lane/wave/harvest/bridge WAJIB hold `status ∈ {parked,internal}`** — satu check universal, bukan list manual; `_meta.lists` = sumber list, **DILARANG** hardcode daftar produk di script/prompt. Field `*_status` per-lane = catatan, BUKAN lifecycle | Hard |

### 51.5 Identity & Telecom — KEWAJIBAN (SAKLEK, owner directive 2026-10-31)

| No | Rule | Status |
|---|---|---|
| 51.5.1 | **SEMUA `*@devproflow.com` WAJIB forward → `admin.devproflow@gmail.com`** (HARD RULE, owner directive 2026-11-07) — **diimplementasikan di CF Email Routing**: catch-all zone `devproflow.com` = `forward: admin.devproflow@gmail.com` (rules literal dpo/privacy/contact/hello/ops/uji.bramita/support/admin juga → gmail). **Pengecualian satu-satunya**: subdomain `*@mail.devproflow.com` = internal Postfix (mailbox OTP bot — TIDAK lewat CF, jangan ubah). Setiap alias/akun baru `<x>@devproflow.com` yang dibuat **otomatis** mendarat di gmail admin — verifikasi via API `GET /zones/<zid>/email/routing/rules/catch_all` bila ragu; alias yatim = bug → perbaiki routing dulu. Bot membaca mail apex lewat Gmail (fetchmail/IMAP), bukan worker | Hard |
| 51.5.2 | **WA = WAJIB nomor 1909** — satu-satunya nomor WhatsApp | Hard |
| 51.5.3 | **SMS-primary** (hanya bila tak terhindarkan) **WAJIB** nomor **1909** — SMS bridge fisik (Realme+VPS3→Maildir gmail-uji) sudah live di SIM itu, terbukti menangkap OTP IG. **4419 = cadangan saja**, jangan jadi primary (owner decision 2026-10-31 — 1909 SMS+WA sekaligus) | Hard |
| 51.5.5 | **Split peran nomor** (owner directive 2026-10-31): **1909 = PUBLIC/PRODUK** — WA bisnis, SMS-primary, identitas Telegram publik, CTA customer-facing. **4419 = INTERNAL SYSTEM SAJA** — akun internal, verifikasi sistem, identitas non-publik. **DILARANG** pakai 4419 untuk channel/akun/konten yang menghadap publik atau produk; **DILARANG** pakai 1909 untuk kebutuhan internal-murni yang tidak publik. Akun TG ke-2 (untuk produk) = **1909**, bukan 4419 | Hard |
| 51.5.4 | **PRINSIP KERAS**: **JANGAN** ada channel yang pakai SMS. Channel yang **MEMAKSA** SMS-verify → **SKIP + catat blocker** — jangan dicoba-coba nomor lain. Preferensi mutlak: **email-only > skip** | Hard |
| 51.5.6 | **IG/PER-PRODUCT ACCOUNT = TANPA NOMOR HP (SAKLEK)** — akun per-produk **WAJIB email-only, DILARANG bind nomor HP apapun** — sentralisasi lewat kepemilikan Portfolio/Pages, bukan lewat nomor. Platform memaksa phone → **skip/blocked** (§51.5.4). `+6281290904419` **hanya** di-bind ke persona Meta sentral (FB "Lumina Dev" = owner Portfolio+Pages). `+6285287851909` = **kontak publik saja** (WA CTA, identitas TG produk, SMS-primary ke customer) | Hard |
| 51.5.8 | **MINIMAL SCRIPT FLOW KE MEDSOS (SAKLEK, owner directive 2026-10-31)** — **DILARANG** menjalankan flow browser/script otomatis ke platform sosial (FB/IG/TikTok/X/dll) untuk operasi akun (rename, settings, appeal, verifikasi) — scripted interaction = sinyal bot → checkpoint/suspend (terbukti 31-Okt: mobile Switch memicu `/nt/checkpoint/`). Operasi akun = **manual/browserless interaktif** (device terpercaya/owner) atau **API resmi**. Pengecualian: drain/poster resmi yang memang dirancang untuk posting (API/lane berjalan normal), dan jalur **iklan** resmi (Ads Manager/API) — itu tetap boleh otomatis | Hard |
| 51.5.10 | **`uji.bramitha@gmail.com` = IDENTITAS LEGAL/PERSONA SAJA (SAKLEK, owner directive 2026-11-07)** — boleh dipakai HANYA untuk keperluan legal yang memang memerlukan persona nyata (jobseeker dollar-hunt lanes, akun pemerintah/OSS, legal-name field pajak/payout). **DILARANG** untuk akun produk, platform publish/distribusi, stock, social, atau registrasi apapun yang mewakili produk/perusahaan — itu pakai jalur canonical (`admin.devproflow@gmail.com` / `<produk>@devproflow.com` / `stock@`·`lumina-labs@devproflow.com`). Selesai 2026-11-07: TradingView `u/marktbit` migrated → admin gmail; Adobe ID stray uji gmail → DELETED | Hard |
| 51.5.7 | **SATU AKUN PUSAT "LUMINA LABS" PER PLATFORM (SAKLEK, owner directive 2026-10-31)** — setiap platform non-page (IG, TikTok, X, LinkedIn, Reddit, dst) punya **SATU akun pusat `luminalabs`** yang cover SEMUA produk di bawah payung DevProFlow. **DILARANG** bikin akun standalone per-produk di platform non-page (= sinyal koordinasi → ban massal). **Pengecualian**: platform dengan struktur Page/sub-channel native (FB Pages, TG channels, YT playlists) **BOLEH** per-produk — selama di bawah kepemilikan persona pusat. Nama pusat canonical = identitas **"Lumina Dev"** yang SUDAH ADA (FB persona + Portfolio owner, 4419 — di bawah payung DevProFlow). Implementasi IG: **RENAME akun existing** (`theauroratoday` → `lumina.dev`, fallback `lumina_dev`/`devproflow`) — **DILARANG bikin akun baru** | Hard |
| 51.5.9 | **BROWSER ESCALATION CASCADE — script-first → manual-browser (SAKLEK, owner directive 2026-11-01)** — Berlaku untuk **SETIAP task yang memang memerlukan browser, tanpa kecuali**. **Step 1 = script/batch path** (Playwright/DOM batch — jalur tercepat). **Step 2 = jika script buntu/gagal/blocked** → **LANGSUNG eskalasi manual browser lane**: kendarai browser Lumina langkah-per-langkah (klik, navigasi, isi form, tunggu render) via CDP/Playwright interaktif dengan session-vault/persistent profile — bukan script monolitik, tapi aksi atomik satu-satu. **DILARANG** declare `blocked` sebelum manual-browser dicoba. Bukti 31-Okt: script FB rename gagal total → manual step-by-step sukses (8 avatar + 3 reactivation). **Pengecualian silang**: medsos account-ops (§51.5.8) **skip step-1** — langsung manual/API resmi (script flow medsos dilarang); posting drains & jalur iklan resmi tetap otomatis | Hard |

---

## 52. OSINT House — lumina-mcp-osint — HARD RULE (SAKLEK)

**Satu rumah untuk SEMUA kemampuan OSINT.** Canonical code: `packages/lumina-mcp-osint/` (103 tools: 75 osint + 28 geo). Mirror identik hidup di `mcp-tools/tools/{osint,geo}` — **jangan patch mirror langsung**; patch canonical → jalankan `node packages/lumina-mcp-osint/scripts/lumina-mcp-osint-sync-check.js` (exit 1 = drift).

| No | Rule | Status |
|---|---|---|
| 52.1 | **Endpoints**: `https://mcp-osint.devproflow.com` (public, auth_basic di `/tools`) · `http://5.189.188.41:7334` (VPS1 direct) · `/health` open · `/tools` (name+schema+data_mode) · `/capability-map` (federated map) · `POST /call` `{"tool","params"}` (direct execute — juga pintu federasi antar domain MCP) | Hard |
| 52.2 | **data_mode WAJIB dibaca** sebelum percaya output: `real-api`=data sumber nyata, `hybrid`=real+heuristik, `ai-sim`=estimasi AI (label; jangan klaim sebagai fakta), `local`=komputasi lokal. Stats: real-api 15, hybrid 30, ai-sim 23, local 35 | Hard |
| 52.3 | **Breach/credential tools TIDAK PERNAH output plaintext password/credential pair** — metadata only (LeakCheck). ProxyNova-style dumps dilarang | Hard |
| 52.4 | XSS/exposure tools **hanya untuk aset milik/authorized** — bukan target pihak ketiga | Hard |
| 52.5 | `dark_web_intel_scanner` = clearnet-side only (Ahmia/psbdmp/Tor-exit-list/LeakCheck) — **tidak ada** akses .onion, tidak ada Tor circuit | Hard |
| 52.6 | Env: `LUMINA_L9_DISABLE=1` (bypass L9 LLM refine — dipasang di container) · `LUMINA_AI_DISABLE=1` · `LUMINA_OSINT_STATE_DIR` (`/state` via volume `lumina-mcp-osint-state`) · `OPENWEATHER_API_KEY` (weather opsional) · `LUMINA_MCP_ENDPOINTS` (JSON map domain→base URL untuk federate) | Reference |
| 52.7 | `osintHttp` action `federate` = panggil tool di domain MCP lain via `/call` — gunakan itu, jangan duplikat implementasi | Hard |
| 52.8 | ~50 geo/param tools pakai **param-dispatch** (bukan `action:'list'`) — error validasi param = perilaku benar, bukan crash | Reference |
| 52.9 | Google/DDG scraping fragile by nature — cascade sudah DDG→Bing→Google (`webSearch`); kalau 0 hasil di jaringan kamu = kemungkinan egress blocking, bukan bug | Reference |

Docs: `packages/lumina-mcp-osint/{OSINT-MATRIX.md,OSINT-CODE-REVIEW.md}` · registry: `registry/osint-capability-map.json`

---

## 53. Copypack-First — God-Tier Copywriting Wajib untuk SEMUA Generasi — HARD RULE (SAKLEK)

**Owner directive 2026-11-06: copywriting WAJIB level god-tier untuk SEMUA calon/produk dan SEMUA task generate apapun — komposisi harus benar-benar nyambung dengan isi bahan, tidak asal/asal-asalan.**

Setiap task yang menghasilkan konten/aset/copy untuk produk manapun — logo, emblem, avatar, cover, iklan, hero, poster, flyer, feed card, caption, video, audio, persona-image, teks publik — **WAJIB resolve copypack produk lebih dulu**: `tools/godgen/copypacks/<product>.copypack.json` (canonical; mirror deployed di VPS2 `/opt/lumina/ads-batch/copypacks/`). Copypack = satu-satunya sumber vocabulary / archetype / hook / claims / constraints — aturan ini mengangkat gate GODGEN-SSOT §12.5 menjadi aturan global untuk semua lane, bukan hanya campaign planner.

| No | Rule | Status |
|---|---|---|
| 53.1 | **COPYPACK-FIRST**: sebelum menulis SATU prompt/copy pun, baca copypack produk — `claims_allowed`, `archetypes`, `hook_bank`, `shot_templates`, `static` (headline/sub banks), `cta_ladder`, `language_policy`, `prompt_negative_terms` | Hard |
| 53.2 | Komposisi prompt/copy WAJIB dibangun dari isi copypack + persona produk (§49) — motif/visual dari archetype & facts, klaim hanya dari `claims_allowed`. **DILARANG** tema/komposisi invent yang tidak nyambung dengan bahan — kasus nyata: emblem "stack of books" untuk GoodsBooks (SaaS inventory F&B, bukan toko buku) = off-brand → diregenerasi 6-Nov dengan motif ticket-rail/cloche/barcode dari vocabulary pack | Hard |
| 53.3 | Produk tanpa copypack → **WAJIB buat copypack dulu** (dari persona `CORE/lumina-cognitium/src/personas/<id>.ts` + fakta yang sudah diverifikasi owner) atau eskalasi ke owner. Generate tanpa copypack = pelanggaran — hasil dianggap tidak maksimal by-definition | Hard |
| 53.4 | `prompt_negative_terms` + `claims_forbidden_{standard,product}` WAJIB di-merge ke `neg` job — **dan DILARANG menyebut istilah terlarang di field manapun termasuk `neg`**: prompt guard worker mem-block istilah manusia ("people/hands/chef/silhouette") bahkan di frasa "no people" — terbukti 4 job goodsbooks ter-BLOCKED 6-Nov sebelum diperbaiki | Hard |
| 53.5 | Tiap item di job/brief WAJIB mencatat `facts_used[]` yang menunjuk fakta dari pack — item tanpa fakta bahan = blocked (planner sudah fail-closed; aturan ini menjadikannya gate universal untuk job manual/brief tangan sekalipun) | Hard |
| 53.6 | Copy yang menghadap publik WAJIB diambil dari pack: title/sub dari `static.headline_bank`/`sub_bank`, CTA dari `cta_ladder` (target `verify:true` wajib 200), hook dari `hook_bank`, struktur format dari `static.formats`. **DILARANG** tulis copy lepas untuk materi yang pack-nya sudah ada | Hard |
| 53.7 | Scope: berlaku untuk calon-produk dan produk aktif, di SEMUA lane generate — `lumina-adgen` jobs, `god-tier-pipeline`, `lumina-flyer-compose`, persona-image, feed content-gen, caption otomatis, dan handoff prompt apapun | Hard |

Referensi: `LUMINA-COPYPACK-SSOT.md` · `tools/godgen/lumina-ads-planner.py` (fail-closed `ADS_REQUIRE_COPYPACK=1`) · `docs/00-master/LUMINA-LOGO-AVATAR-SSOT.md` §0/§2 · `tools/godgen/copycraft.md`

---

## 54. VPS Asset & Model Placement — Anti-Duplikasi — HARD RULE (SAKLEK)

**Owner directive 2026-11-06: VPS3 HANYA untuk beban yang wajib GPU-interaktif atau wajib egress-residential. Semua batch job, cold storage, durable output, dan model yang tidak GPU-urgent WAJIB ditempatkan di VPS2 (model zoo/storage) atau VPS1 (service CPU realtime). DILARANG ada duplikat file di VPS manapun atau lintas VPS — satu copy canonical, sisanya symlink.**

Ditetapkan setelah insiden disk VPS3 penuh (229GB @ 100%): audit menemukan `umt5-xxl-encoder`/`ae.safetensors`/`pulid_flux` terduplikat di `godgen/models` DAN `models/comfyui`, `godgen/out` 8.4GB output durable menumpuk di GPU box, dan `swapfile2` 14GB memakan ruang model.

| No | Rule | Status |
|---|---|---|
| 54.1 | **VPS3 = GPU-mandatory interaktif + egress-residential SAJA**: LLM lane (llama-swap), fast image-gen (flux-dev/klein/zimg/RealVisXL), video Wan2.2-5B, pulid/persona, RealESRGAN, ComfyUI interaktif, Camoufox/browserless (lane egress IndiHome §36 — bukan karena GPU) | Hard |
| 54.2 | **Batch job WAJIB ke VPS2**: Qwen-Image-Layered→PSD, Wan2.2-14B, audio-batch (XTTS/MusicGen/ACE-Step), TripoSR/3D, upscale massal — lane canonical `/opt/lumina-comfyui` (CPU `:8189`) + `/opt/lumina-layered` + `lumina-layered.py` | Hard |
| 54.3 | **Durable output DILARANG parkir di VPS3**: `godgen/out` = staging sementara — WAJIB sync ke VPS2 (`/opt/lumina-godgen/out-vps3-archive` atau ASSET store §46) lalu dibersihkan. Output durable di VPS3 = pelanggaran sama seperti `/tmp` (§46.3.2) | Hard |
| 54.4 | **NO-DUPLICATE (SAKLEK)**: file model/asset yang sama DILARANG tersimpan 2× di host yang sama (lintas folder tree) atau lintas VPS. Satu copy canonical + symlink. Sebelum download/copy model → cek `md5sum` kandidat lokasi dulu. Model yang dipakai >1 runtime (ComfyUI/godgen/sd-cli) → canonical di satu path, konsumen lain via symlink/`extra_model_paths.yaml` | Hard |
| 54.5 | **Sebelum deploy asset besar ke VPS3**: WAJIB cek `df -h /mnt/lumina-vps3-data` (keep ≥10GB free) + `free -g` + nvidia-smi — dan tanyakan "apakah ini GPU-urgent atau bisa di VPS1/2?". Deploy besar ke VPS3 tanpa cek = pelanggaran | Hard |
| 54.6 | **Cold storage/model zoo canonical = VPS2** (`/opt/lumina-godgen/models`, `/opt/lumina-layered/models`): asset jarang-dipakai atau oversize-VRAM (mis. `gpt-oss-20b` 12GB > VRAM 8GB → VPS1 CPU lane) tidak boleh ditahan di VPS3 "untuk nanti" | Hard |
| 54.7 | **Swap/sistem di VPS3**: swapfile data-disk max 8GB — beban swap nyata ditanggung zram (pri 100). DILARANG menambah swapfile/data-disk file sistem tanpa cek dampak model disk | Hard |
| 54.8 | **VPS1 = service CPU realtime + cadangan**: OCR lane `:12441`, embeddings, rembg/BiRefNet, senses-gw `:11441`, CPU-LLM fallback (model >VRAM VPS3). Storage besar non-service → VPS2, bukan VPS1 | Hard |
| 54.9 | Model di VPS3 yang ternyata tersedia/dipakai lane CPU VPS1/2 (mis. klein Q4 ada di 3 host — itu SAH karena tiap host = lane produksi sendiri) — yang dilarang adalah duplikat DALAM satu host dan parkir tanpa lane | Hard |

Referensi: `docs/00-master/LUMINA-GODGEN-SSOT.md` §2 placement-policy · audit 2026-11-06 (dedup +4.7GB, out-archive +8.4GB, swap-shrink +6GB, layered-relocate +30GB)
