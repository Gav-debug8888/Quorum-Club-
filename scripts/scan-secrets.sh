#!/usr/bin/env bash
# Scans every commit in a git repository for secrets with gitleaks (SR-064).
# Used by CI and locally: scripts/scan-secrets.sh [path-to-repo]
#
# Fails closed. gitleaks exits 0 when git itself fails (for example a git
# worktree, whose .git is only a pointer, or git's "dubious ownership" check),
# reporting "0 commits scanned". This script treats that as a failure, so a
# broken scan can never look like a clean one.
#
# --redact keeps the value of any finding out of the output.
set -euo pipefail

GITLEAKS_IMAGE="${GITLEAKS_IMAGE:-ghcr.io/gitleaks/gitleaks:v8.30.1@sha256:c00b6bd0aeb3071cbcb79009cb16a60dd9e0a7c60e2be9ab65d25e6bc8abbb7f}"
repo="$(cd "${1:-.}" && pwd)"

if [ ! -d "${repo}/.git" ]; then
  echo "secret scan: ${repo} has no .git directory (a git worktree?). Scan a full clone instead:" >&2
  echo "  git clone --no-hardlinks \"${repo}\" <empty-folder> && scripts/scan-secrets.sh <empty-folder>" >&2
  exit 2
fi

set +e
output="$(docker run --rm \
  --user "$(id -u):$(id -g)" \
  -v "${repo}:/repo:ro" \
  "${GITLEAKS_IMAGE}" \
  git /repo --redact --verbose --no-color --exit-code 1 2>&1)"
status=$?
set -e

printf '%s\n' "${output}"

if [ "${status}" -ne 0 ]; then
  echo "secret scan: FAILED (gitleaks exit ${status})" >&2
  exit "${status}"
fi

commits="$(printf '%s\n' "${output}" | sed -n 's/.* \([0-9][0-9]*\) commits scanned.*/\1/p' | tail -n 1)"
if [ -z "${commits}" ] || [ "${commits}" -eq 0 ]; then
  echo "secret scan: FAILED (no commits were scanned, so the result cannot be trusted)" >&2
  exit 3
fi
if printf '%s\n' "${output}" | grep -q ' ERR '; then
  echo "secret scan: FAILED (gitleaks reported an error)" >&2
  exit 4
fi

echo "secret scan: passed (${commits} commits scanned, no leaks)"
