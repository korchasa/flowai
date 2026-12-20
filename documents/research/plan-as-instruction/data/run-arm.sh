#!/bin/zsh
# usage: MAIN_ENV=<main checkout>/.env run-arm.sh A|B <comma-separated scenario ids> <parallel> <runs>
set -u
ARM=$1; IDS=$2; PAR=$3; RUNS=$4
WT=$(git rev-parse --show-toplevel)
cd $WT || exit 1
export CLAUDE_CODE_OAUTH_TOKEN="$(grep '^CLAUDE_CODE_OAUTH_TOKEN=' "${MAIN_ENV:?set MAIN_ENV to the main checkout .env}" | head -1 | cut -d= -f2- | sed -e 's/^"//' -e 's/"$//')"
export NO_COLOR=1
unset AUTO_INSTALL_PLUGINS
export ACCEPT_EXP_IDS="$IDS"
if [ "$ARM" = B ]; then
  export ACCEPT_EXP_DROP_SKILLS=plan,ship
  export ACCEPT_EXP_USER_INSTRUCTION=$WT/documents/research/plan-as-instruction/instruction.md
  export ACCEPT_EXP_REWRITE_SLASH=plan
fi
deno task acceptance-tests -f plan -n $RUNS --parallel $PAR --no-cache --lock arm-$ARM.lock
echo "EXIT: $?"
