#!/usr/bin/env bash
set -euo pipefail

SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_NAME="SE"
BRANCH="main"

cd "$SITE_DIR"

OWNER="$(gh api user --jq '.login')"

if [[ ! -d .git ]]; then
  git init
fi

git branch -M "$BRANCH"

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/${OWNER}/${REPO_NAME}.git"
else
  git remote add origin "https://github.com/${OWNER}/${REPO_NAME}.git"
fi

git add -A
if git diff --cached --quiet; then
  echo "No uncommitted site changes."
else
  git diff --cached --stat
  git commit -m "Create INF470 software engineering revision site" \
    -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
fi

if gh repo view "${OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
  echo "Repository ${OWNER}/${REPO_NAME} already exists."
else
  gh repo create "$REPO_NAME" --public --source="$SITE_DIR" --remote=origin
fi

git push -u origin "$BRANCH"

if ! gh api "repos/${OWNER}/${REPO_NAME}/pages" >/dev/null 2>&1; then
  gh api --method POST "repos/${OWNER}/${REPO_NAME}/pages" \
    -f "source[branch]=${BRANCH}" \
    -f "source[path]=/"
else
  gh api --method PUT "repos/${OWNER}/${REPO_NAME}/pages" \
    -f "source[branch]=${BRANCH}" \
    -f "source[path]=/"
fi

echo "Published repository: https://github.com/${OWNER}/${REPO_NAME}"
echo "GitHub Pages: https://${OWNER}.github.io/${REPO_NAME}/"
