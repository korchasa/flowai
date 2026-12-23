Fixed before the first live session.
- M01 cache TTL 5m: 1h writes = 0 in every main and emulator call; first main call still reads >= 15k tokens from cache in a majority of sessions. Dollar effect = same tokens priced at both TTLs plus observed expiries.
- M02 static prefix: first main call (read+write) at least 8k tokens smaller than ctrl on the same instance.
- M07 step 1: emulator cache writes = 0.
- M08 real medium: transcripts say `medium`; cost ratio med/lean on baseline-arm geometric mean <= 0.90 confirms, > 1.00 refutes, between = inconclusive.
- Accuracy: resolved verdicts vs the recorded 3 reps; one rep per instance can only expose a gross break.
