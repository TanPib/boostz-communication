#!/bin/sh
# Commits the given paths (as they are in the work tree) on top of origin/main
# without touching the work tree or other agents' uncommitted files, pushes,
# then moves local main to it and resyncs the index.
#   sh commit-onto-origin.sh <message file> <path>...
set -e
cd /home/user/boostz-communication
msg=$1; shift
git fetch -q origin main
idx=$(mktemp -u)
GIT_INDEX_FILE=$idx git read-tree origin/main
for p in "$@"; do
  if [ -d "$p" ]; then files=$(find "$p" -type f); else files=$p; fi
  for f in $files; do
    if [ -e "$f" ]; then
      GIT_INDEX_FILE=$idx git update-index --add --cacheinfo 100644,$(git hash-object -w "$f"),"$f"
    fi
  done
done
T=$(GIT_INDEX_FILE=$idx git write-tree)
C=$(git commit-tree "$T" -p origin/main -F "$msg")
rm -f "$idx"
git push -q origin "$C:main"
git update-ref refs/heads/main "$C"
git reset -q --mixed
# files that exist in HEAD but not in the work tree (committed upstream by the workflow): bring them in
missing=$(git ls-files -d)
[ -n "$missing" ] && git checkout -- $missing
git log --oneline -1
