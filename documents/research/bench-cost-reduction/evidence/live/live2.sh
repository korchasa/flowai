#!/bin/zsh
# usage: live.sh <cond> <arm> <concurrency> <instance...>
SC=/private/tmp/claude-501/s/019009806038/scratchpad; cd $SC/probe || exit 1
cond=$1 arm=$2 conc=$3; shift 3
for v in $(env | grep -E '^(CLAUDE|ANTHROPIC|DISABLE_|FORCE_|MCP_)' | cut -d= -f1); do unset $v; done
export NO_COLOR=1
case $cond in
 ctrl) ;;
 lean|med) export CLAUDE_CODE_PROMPT_CACHE_TTL=5m CLAUDE_CODE_DISABLE_WORKFLOWS=1 CLAUDE_CODE_DISABLE_AUTO_MEMORY=1 PROBE_EMU_NOCACHE=1;;
 *) exit 2;;
esac
[ $cond = med ] && export CLAUDE_CODE_EFFORT_LEVEL=medium
args=(); for i in "$@"; do args+=(--instance $i); done
deno run -A scripts/benchmark.ts pool2-run --arm $arm --pool scripts/benchmark/pools/codex-terra-medium.json --rep ${REP:-1} --concurrency $conc --no-grade --out $SC/live/$cond-$arm --cells $SC/live/cells-$cond "${args[@]}" > $SC/live/$cond-$arm-r${REP:-1}.log 2>&1
echo "EXIT $? $cond $arm"
