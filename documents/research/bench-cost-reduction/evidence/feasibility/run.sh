#!/bin/zsh
SC=/private/tmp/claude-501/s/019009806038/scratchpad; cd $SC/probe2 || exit 1
for v in $(env | grep -E '^(CLAUDE|ANTHROPIC|DISABLE_|FORCE_|MCP_)' | cut -d= -f1); do unset $v; done
export NO_COLOR=1 CLAUDE_CODE_PROMPT_CACHE_TTL=5m CLAUDE_CODE_DISABLE_WORKFLOWS=1 CLAUDE_CODE_DISABLE_AUTO_MEMORY=1
deno run -A scripts/benchmark.ts pool2-run --arm flowai --pool scripts/benchmark/pools/codex-terra-medium.json --rep 1 --concurrency 4 --no-grade --out $SC/live/sess-flowai --cells $SC/live/cells-sess --instance geopython__pygeoapi-2338 --instance mempalace__mempalace-1004 --instance pyinfra-dev__pyinfra-1665 --instance tobymao__sqlglot-7457 > $SC/live/sess-flowai.log 2>&1
echo "EXIT $?"
