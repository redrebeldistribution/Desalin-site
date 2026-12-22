# Builds academy/content/ptable.json from elements.py + content.py and checks everything.
# Run: python3 tools/academy/ptable/build.py
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from elements import build
from content import USES, CAT, CAT_NOTE, LAB, TOUR, CHECK
LG = ('en', 'fr', 'ht', 'es')
def four(x, where):
  assert isinstance(x, list) and len(x) == 4 and all(isinstance(s, str) and s.strip() for s in x), f'{where}: needs en/fr/ht/es'
  return dict(zip(LG, x))
els = build(); by = {e['sym']: e for e in els}; nums = {e['n'] for e in els}
for sym, txt in USES.items():
  assert sym in by, f'unknown element {sym}'; by[sym]['use'] = four(txt, f'use {sym}')
cats = {k: four(v, f'cat {k}') for k, v in CAT.items()}; notes = {k: four(v, f'note {k}') for k, v in CAT_NOTE.items()}
assert set(cats) == {e['cat'] for e in els} == set(notes)
tour = []
for s in TOUR:
  assert s['find']['n'] in nums
  tour.append({'id': s['id'], 'title': four(s['title'], s['id']), 'teach': four(s['teach'], s['id']), 'real': four(s['real'], s['id']), 'find': {'n': s['find']['n'], 'q': four(s['find']['q'], s['id'])}})
check = []
for c in CHECK:
  it = {'id': c['id'], 'kind': c['kind'], 'q': four(c['q'], c['id']), 'a': c['a']}
  if c['kind'] == 'tap': assert c['a'] in nums
  elif c['kind'] == 'num': assert isinstance(c['a'], int)
  elif c['kind'] == 'mc':
    it['o'] = [four(o, c['id']) for o in c['o']]; assert 0 <= c['a'] < len(it['o']) and len(it['o']) == 4
  else: raise SystemExit(f'bad kind {c["kind"]}')
  check.append(it)
# steps 7-12 (atom, shells, reactivity, ions, sharing, prediction), each with a worked example, and their questions
MORE = json.load(open(os.path.join(os.path.dirname(__file__), 'more.json')))
def same(x, where): assert set(x) == set(LG) and all(x.values()), f'{where}: needs en/fr/ht/es'
for s in MORE['tour']:
  for k in ('title', 'teach', 'real'): same(s[k], s['id'])
  same(s['ex']['q'], s['id']); same(s['ex']['s'], s['id']); assert len({len(v) for v in s['ex']['s'].values()}) == 1, s['id']
  same(s['find']['q'], s['id']); assert s['find']['n'] in nums; tour.append(s)
for c in MORE['check']:
  same(c['q'], c['id']); assert c['kind'] in ('tap', 'num', 'mc') and isinstance(c['a'], int)
  if c['kind'] == 'mc':
    assert len(c['o']) == 4 and 0 <= c['a'] < 4; [same(o, c['id']) for o in c['o']]
    for l in LG: assert len({o[l] for o in c['o']}) == 4, c['id']
  check.append(c)
assert len({c['id'] for c in check}) == len(check)
# answers that come from the table must agree with the data
assert by['Mg']['n'] == 12 and 23 - by['Na']['n'] == 12 and by['O']['period'] == 2 and by['Ca']['shells'][-1] == 2
assert by['Ar']['cat'] == 'noble' and by['Ar']['period'] == 3 and by['Li']['group'] == 1 and by['Si']['cat'] == 'metalloid' and by['Hg']['state'] == 'liquid'
assert by['Cl']['group'] == by['Br']['group'] == 17 and by['Na']['period'] == 3 and by['Si']['period'] == 3 and by['Fe']['period'] == 4 and by['Ca']['group'] == 2
out = {'v': 2, 'elements': els, 'cats': cats, 'notes': notes, 'lab': four(LAB, 'lab'), 'tour': tour, 'check': check, 'minutes': 12, 'ask': 15}
p = os.path.join(os.path.dirname(__file__), '../../../academy/content/ptable.json')
json.dump(out, open(p, 'w'), ensure_ascii=False, separators=(',', ':'))
print('ok', len(els), 'elements,', sum('use' in e for e in els), 'with real-world examples,', len(tour), 'tour steps,', len(check), 'check items,', os.path.getsize(p) // 1024, 'KB')
