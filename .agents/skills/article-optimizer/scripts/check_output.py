#!/usr/bin/env python3
"""Validate v2 output contract, not semantic truth or originality."""
import json
import sys
from pathlib import Path
WEIGHTS={'fidelity':25,'originality':20,'logic':20,'density':10,'voice':10,'narrative':10,'formatting':5}
FORMAT = {
    key: {'fidelity': 40, 'voice': 20, 'formatting': 40}.get(key, 0)
    for key in WEIGHTS
}


def read_deliverable(path):
    if not path.is_file():
        raise ValueError(f'Missing file: {path.name}')
    content = path.read_text(encoding='utf-8')
    if not content.strip():
        raise ValueError(f'Empty file: {path.name}')
    return content


def check(folder):
    errors = []
    try:
        read_deliverable(folder / 'review.md')
        d = json.loads(read_deliverable(folder / 'evaluation.json'))
    except (ValueError, OSError) as error:
        return [str(error)]
    if not isinstance(d,dict):return ['evaluation must be an object']
    mode=d.get('mode'); status=d.get('status'); content=d.get('content_status'); blocked=status=='BLOCKED'
    if d.get('version')!='2.0':errors.append('invalid version')
    if mode not in ('formatting','balanced','deep'):errors.append('invalid mode')
    if status not in ('PASS','FAIL','BLOCKED'):errors.append('invalid status')
    if content not in ('PASS','LIMITED','BLOCKED'):errors.append('invalid content status')
    if not isinstance(d.get('genre'),str) or not d['genre'].strip():errors.append('missing genre')
    if blocked != (content=='BLOCKED' and mode!='formatting'):errors.append('blocked routing inconsistent')
    if content=='BLOCKED' and mode=='formatting' and status!='FAIL':errors.append('blocked formatting must FAIL')
    article=folder/'optimized.md'
    if blocked:
        if article.exists():errors.append('BLOCKED must not include optimized.md')
    else:
        try:
            read_deliverable(article)
        except (ValueError, OSError) as error:
            errors.append(str(error))
    dims=d.get('dimensions'); weights=FORMAT if mode=='formatting' else WEIGHTS
    if blocked:
        if dims!=[] or any(k not in d or d[k] is not None for k in ('before_total','after_total')):errors.append('BLOCKED requires empty dimensions and null totals')
    elif not isinstance(dims,list) or not all(isinstance(x,dict) for x in dims):errors.append('invalid dimensions')
    else:
        if sorted(str(x.get('id')) for x in dims)!=sorted(weights):errors.append('dimension IDs missing or duplicated')
        denom=0; totals=[0,0]
        for x in dims:
            k=x.get('id'); w=weights.get(k) if isinstance(k,str) else None
            if w is None or type(x.get('weight')) is not int or x['weight']!=w:errors.append(f'invalid weight: {k}');continue
            if not isinstance(x.get('reason'),str) or not x['reason'].strip():errors.append(f'missing rationale: {k}')
            if 'before' not in x or 'after' not in x:errors.append(f'missing rating: {k}');continue
            a,b=x['before'],x['after']
            if a is None and b is None:continue
            if w==0 or any(type(v) is not int or not 0<=v<=4 for v in (a,b)):errors.append(f'invalid rating: {k}');continue
            denom+=w;totals[0]+=w*a/4;totals[1]+=w*b/4
        if not denom:errors.append('no applicable dimensions')
        else:
            for k,v in zip(('before_total','after_total'),totals):
                actual=d.get(k);expected=round(100*v/denom,1)
                if (
                    type(actual) not in (int, float)
                    or not 0 <= actual <= 100
                    or abs(actual - expected) > 1e-8
                ):
                    errors.append(f'{k} must be {expected}')
    gates=d.get('gates'); issues=d.get('unresolved_issues')
    if not isinstance(issues,list) or not all(isinstance(x,str) and x.strip() for x in issues):errors.append('invalid unresolved issues')
    if type(d.get('external_fact_check_performed')) is not bool:errors.append('external fact check flag required')
    if not isinstance(gates,list) or not all(isinstance(x,dict) for x in gates):return errors+['invalid gates']
    if sorted(str(g.get('id')) for g in gates)!=sorted(f'G{i}' for i in range(1,12)):errors.append('G1–G11 required exactly once')
    for g in gates:
        if g.get('status') not in ('PASS','FAIL','NA') or not isinstance(g.get('reason'),str) or not g['reason'].strip():errors.append(f'invalid gate: {g.get("id")}')
    if content=='BLOCKED' and not any(g.get('id')=='G11' and g.get('status')=='FAIL' for g in gates):errors.append('blocked content requires G11 FAIL')
    if blocked and not issues:errors.append('BLOCKED requires unresolved issues')
    if status=='PASS' and (issues or any(g.get('status')=='FAIL' for g in gates)):errors.append('PASS conflicts with failures/unresolved issues')
    return errors
if __name__=='__main__':
    if len(sys.argv)!=2:sys.exit('Usage: python check_output.py OUTPUT_DIR')
    errors=check(Path(sys.argv[1]))
    if errors:sys.exit('\n'.join(errors))
    print('PASS: contract only; editorial/semantic audit still required.')
