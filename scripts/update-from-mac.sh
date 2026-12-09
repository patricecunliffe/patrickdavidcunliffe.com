#!/bin/bash
# Refreshes "Latest writing" from this Mac and publishes it.
# Substack blocks GitHub's servers but not your Mac, so this job covers Substack
# (and Medium too). macOS runs it once a day; see
# ~/Library/LaunchAgents/com.patrickdavidcunliffe.update-articles.plist
#
# Log: ~/Library/Logs/patrickdavidcunliffe-update.log

set -euo pipefail
export PATH="/usr/bin:/bin:/usr/sbin:/sbin:/opt/homebrew/bin"
cd "$(dirname "$0")/.."

echo "=== $(date '+%Y-%m-%d %H:%M') ==="

# Make sure we have the latest from GitHub first (the GitHub Action also updates it)
git pull --quiet --rebase --autostash

/usr/bin/python3 scripts/update_articles.py

if git diff --quiet && [ -z "$(git ls-files --others --exclude-standard articles.json images/articles)" ]; then
  echo "No new articles."
  exit 0
fi

git add -A articles.json images/articles
git commit --quiet -m "Update latest writing (from Mac)"
git push --quiet
echo "Published."
