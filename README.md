# hl-manifest-api

Harborline Logistics cargo manifest API. This is the **GH-500 course starter repository** for Node.js and Python labs.

> **Warning: this code is vulnerable on purpose.** It exists so that GitHub Advanced Security features (Secret Protection, Code Security and Supply Chain Security) have something to find. Never deploy it and never copy its patterns into real projects. Every credential used in the labs is fake.

## What is inside

| Path | Purpose |
|---|---|
| `src/` | Express API with a few deliberately unsafe routes (code scanning and Copilot Autofix practice) |
| `package.json`, `package-lock.json` | Pinned, older npm dependencies with known advisories (Dependabot, dependency graph, SBOM, EPSS) |
| `requirements.txt`, `scripts/report.py` | Small Python tool with older pinned packages (pip ecosystem, multi-language CodeQL matrix) |
| `.github/workflows/ci.yml` | Plain CI workflow (`test` job) with older action versions for Dependabot version updates |
| `scripts/seed-test-secrets.sh` | Writes fake credentials into `config/` for secret scanning practice |
| `labs-assets/patches/` | A teammate's pull request as a patch file (dependency review practice) |
| `labs-assets/sarif/` | A SARIF file from a fictional third-party scanner (SARIF upload practice) |
| `labs-assets/workflows/` | A workflow that is broken on purpose (troubleshooting practice) |

## Run locally

```bash
npm ci
npm test
node src/cli.js --ports=Rotterdam,Singapore,Rotterdam
```

## Use in the labs

Create your own copy with **Use this template > Create a new repository**, choose your lab organization as the owner, and keep the repository name `hl-manifest-api`. Each lab tells you what to do next.
