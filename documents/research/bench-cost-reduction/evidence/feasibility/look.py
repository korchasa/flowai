import sys,glob,json,collections
sys.path.insert(0,'/Users/korchasa/www/flowai/flowai/documents/research/bench-cost-reduction/evidence/lab')
from ledger import usage_calls,cost
d=sys.argv[1]
for cond in sys.argv[2:]:
    tot=0
    for f in sorted(glob.glob(f'{d}/{cond}-projects/**/*.jsonl',recursive=True)):
        seen=[];tools=None;mem=None
        for l in open(f):
            o=json.loads(l);a=o.get('attachment') or {}
            if a.get('type')=='prompt_snapshot':
                if a.get('tools'):tools=[t.get('name') for t in a['tools']]
                mem='auto memory' in json.dumps(a.get('systemPrompt','')) or 'auto-memory' in json.dumps(a.get('systemPrompt',''))
            if o.get('type')=='assistant' and o['message'].get('model')!='<synthetic>':
                x=(o['message']['id'],o.get('effort'),o.get('perTurnEffort'))
                if not seen or seen[-1][0]!=x[0]:seen.append(x)
        cs=usage_calls(f);c=sum(map(cost,cs));tot+=c
        print(cond,'SUB ' if '/subagents/' in f else 'MAIN',[(e,p) for _,e,p in seen],'first r/w1/w5',(cs[0]['r'],cs[0]['w1'],cs[0]['w5']) if cs else None,'w1 total',sum(q['w1'] for q in cs),'w5',sum(q['w5'] for q in cs),'$%.3f'%c)
        if tools is not None:print('   tools',len(tools),{t:(t in tools) for t in('Workflow','ReportFindings','ListAgents','ScheduleWakeup')},'memory',mem)
    print(cond,'total $%.3f'%tot)
