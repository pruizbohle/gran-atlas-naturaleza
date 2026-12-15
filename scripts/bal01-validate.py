"""Check the structural and offline invariants of completed simulation runs."""
import json
import sys
from pathlib import Path

profiles=json.loads(Path('docs/bal01b/perfiles.json').read_text())
runs=0
for file in sys.argv[1:]:
    data=json.loads(Path(file).read_text())
    for run in data['runs']:
        parameters=profiles[run['profile']]
        sessions=run['sessions']
        previous=None
        for day in range(1,run['days']+1):
            scheduled=[session for session in sessions if session['day']==day]
            assert parameters['sessions'][0]<=len(scheduled)<=parameters['sessions'][1]
            for session in scheduled:
                minutes=(session['end']-session['start'])/60000
                assert parameters['minutes'][0]<=minutes<=parameters['minutes'][1]
                gap=0 if previous is None else (session['start']-previous['end'])/1000
                assert session['gapSeconds']==gap>=0
                previous=session
        final=run['final']
        assert final['activeSeconds']==sum((s['end']-s['start'])/1000 for s in sessions)
        assert final['offlineEligibleSeconds']==sum(min(28800,s['gapSeconds']) for s in sessions)
        assert final['offlineDiscardedSeconds']==sum(max(0,s['gapSeconds']-28800) for s in sessions)
        assert final['readyButUnclaimedDigSlotSeconds']<=final['idleDigSlotSeconds']
        assert final['money']>=0 and final['knowledge']>=0
        assert run['actions'].get('collect_dig',0)<=run['actions'].get('dig',0)
        if '5min' in run['snapshots']:
            assert run['snapshots']['5min']['at']==sessions[0]['start']+300000
        assert run['snapshots']['firstSession']['at']==sessions[0]['end']
        runs+=1
print(f'{runs} ejecuciones comprobadas')
