D=/private/tmp/claude-501/s/019009806038/scratchpad/m10/rows; mkdir -p $D
for i in agronholm__anyio-1134 celestoai__smolvm-172 graphistry__pygraphistry-1277 nesquena__hermes-webui-1818 pdm-project__pdm-3759 schemathesis__schemathesis-3778 zarr-developers__virtualizarr-979; do
curl -sS -G "https://datasets-server.huggingface.co/filter" --data-urlencode "dataset=nebius/SWE-rebench-leaderboard" --data-urlencode "config=default" --data-urlencode "split=2026_03" --data-urlencode "where=\"instance_id\"='$i'" -o $D/$i.json; wc -c $D/$i.json; done
