#!/bin/zsh
# usage: drive.sh <worktree> <label> <model>
WT=$1; LABEL=$2; MODEL=$3
S=/private/tmp/claude-501/-Users-korchasa-www-flowai-flowai--claude-worktrees-busy-curie-173621/439fc348-a264-405d-bff7-cfcb13bad03c/scratchpad
mkdir -p $S/logs
cd "$WT" || exit 1
export CLAUDE_CODE_OAUTH_TOKEN="$(grep '^CLAUDE_CODE_OAUTH_TOKEN=' /Users/korchasa/www/flowai/flowai/.env | head -1 | cut -d= -f2- | tr -d '"')"
unset AUTO_INSTALL_PLUGINS
for SC in review-parallel-delegation review-clean-approve review-missing-srs-not-blocking commit-deps commit-infra-only-skip commit-no-checks; do
  LOG=$S/logs/$LABEL-$MODEL-$SC.log
  echo "=== start $SC $(date +%T)" >> $S/logs/$LABEL-$MODEL.progress
  deno task acceptance-tests -f $SC -n 4 -m $MODEL --no-cache --lock "exp-$MODEL.lock" > $LOG 2>&1
  echo "=== end $SC exit=$? $(date +%T)" >> $S/logs/$LABEL-$MODEL.progress
done
echo DONE >> $S/logs/$LABEL-$MODEL.progress
