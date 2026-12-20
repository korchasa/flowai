"""Exact permutation test (two-sided, difference of means) base vs soft per scenario x model,
and pooled per atom x model. Reads metrics.jsonl next to this file."""
import json, os, itertools, statistics
from collections import defaultdict

S = os.path.dirname(os.path.abspath(__file__))
rows = [json.loads(l) for l in open(os.path.join(S, "metrics.jsonl"))]


def perm_p(a, b):
    xs = a + b
    n = len(a)
    obs = abs(statistics.mean(a) - statistics.mean(b))
    cnt = tot = 0
    for idx in itertools.combinations(range(len(xs)), n):
        s = set(idx)
        aa = [xs[i] for i in s]
        bb = [xs[i] for i in range(len(xs)) if i not in s]
        tot += 1
        if abs(statistics.mean(aa) - statistics.mean(bb)) >= obs - 1e-9:
            cnt += 1
    return cnt / tot


METRICS = ["p1_out", "p1_tools", "p1_wall", "agent_tokens"]


def report(groups, title):
    print(f"== {title}")
    for key in sorted(groups):
        g = groups[key]
        if not g.get("base") or not g.get("soft"):
            continue
        parts = []
        for m in METRICS:
            a = [r[m] for r in g["base"] if r.get(m) is not None]
            b = [r[m] for r in g["soft"] if r.get(m) is not None]
            if len(a) + len(b) > 16:  # pooled: sample 20k random splits
                import random
                random.seed(1)
                xs = a + b
                obs = abs(statistics.mean(a) - statistics.mean(b))
                hit = 0
                for _ in range(20000):
                    random.shuffle(xs)
                    if abs(statistics.mean(xs[:len(a)]) - statistics.mean(xs[len(a):])) >= obs - 1e-9:
                        hit += 1
                p = hit / 20000
            else:
                p = perm_p(a, b)
            ma, mb = statistics.median(a), statistics.median(b)
            parts.append(f"{m}: {ma:.0f}->{mb:.0f} ({(mb-ma)/ma*100:+.0f}%, p={p:.2f})")
        print(f"{key[0]:32} {key[1]:17} n={len(g['base'])}/{len(g['soft'])}  " + " | ".join(parts))


per = defaultdict(lambda: defaultdict(list))
pool = defaultdict(lambda: defaultdict(list))
for r in rows:
    per[(r["scenario"], r["model"])][r["variant"]].append(r)
# pooled rows are normalised by the scenario x model base median, so scenarios of
# different size can share one test (a stratified comparison of relative change)
for (scen, model), g in per.items():
    for m in METRICS:
        base = [r[m] for r in g.get("base", []) if r.get(m)]
        if not base:
            continue
        bm = statistics.median(base)
        for v in ("base", "soft"):
            for r in g.get(v, []):
                r.setdefault("_norm", {})[m] = (r[m] / bm * 100) if r.get(m) is not None else None
for (scen, model), g in per.items():
    for v in ("base", "soft"):
        for r in g.get(v, []):
            nr = {m: (r.get("_norm") or {}).get(m) for m in METRICS}
            pool[(scen.split("-")[0] + " (base median = 100)", model)][v].append(nr)
report(per, "per scenario (medians base->soft, exact permutation p)")
report(pool, "pooled per atom")
