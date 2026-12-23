import json,math
R=[json.loads(l) for l in open('replay.jsonl')]
print('distinct flowai operator prompts',len({x['messages'][0]['content'] for x in R if x['arm']=='flowai'}))
# within-cell, campaign flowai only: 5 instances at 1/3, the rest 0/3 or 3/3; unbiased variance s2=p(1-p)*3/2
s2=5*3*(1/3*2/3*1.5);print('SD of solves %.2f, verdicts changed by full redraw %.1f'%(math.sqrt(s2),2*s2),[round(2*s2*d,2) for d in(.05,.1)])
print([round(v/t*100,2) for t in(118.61+2.4,118.61+3.3) for v in(2.92,1.13,2.83)])
f='/Users/korchasa/www/flowai/flowai/documents/research/bench-cost-reduction/methods/07-cheap-emulator.md';t=open(f).read()
E=[
("No variant of this method can save more.","No variant of this method can save more. The $118.61 leaves out automatic compaction (estimated $2.4-3.3); counting it lowers every percentage below by 2-3% of its value."),
("In all 72 AUTHORIZE calls, the 24 noise-pair sessions included,","In all 72 AUTHORIZE calls, the 24 sessions of `-record` and `-record2` included,"),
("(Fisher exact p = 0.012, found after the fact).","(Fisher exact p = 0.012, found after the fact). This pools the campaign (1 of 1 against 0 of 2) with `-record` and `-record2`, whose `implement` skills differ from each other, so the p-value is only indicative."),
("nicegui-5914 joins them once the noise pair is counted.","nicegui-5914 joins them once `-record2` is counted, where it was solved once."),
("would change about 7.3 verdicts.","would change about 10 verdicts. This uses only the spread across the 3 campaign reps of each instance (unbiased variance), because `-record` and `-record2` ran different `implement` skills and are no test-retest pair."),
("that is 0.4 verdicts at d = 5% and 0.7 at d = 10%. The standard deviation of the arm's solve count is 1.9,","that is 0.5 verdicts at d = 5% and 1.0 at d = 10%. The standard deviation of the arm's solve count is about 2.2,"),
("(campaign and noise pair)","(campaign, `-record`, `-record2`; the emulator's instructions are identical in all three)"),
]
for a,b in E:assert t.count(a)==1,a
for a,b in E:t=t.replace(a,b)
open(f,'w').write(t);print(len(t.splitlines()),'noise' in t)
