#!/usr/bin/env python3
"""Build academy/content/k12/skills.json from the subject sources and check it.
Checks: unique ids; every name in en/fr/ht (es optional, from es_names.py); every 'needs' exists and is the same or a lower grade; no cycles;
grade-7/8 ids match the Academy's skillmap.json (English names are taken from there); aliases are unique.
Usage: python3 tools/academy/k12/build.py"""
import json, os, sys, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', 'academy', 'content'))
SUBJECTS = [('math', 'Math'), ('english', 'English language arts'), ('science', 'Science'), ('world', 'History, geography and civics')]
GRADE_NAMES = {0: {'en': 'Kindergarten', 'fr': 'Maternelle (GS)', 'ht': 'Kindègadenn'}}

def main():
    smap = json.load(open(os.path.join(ROOT, 'skillmap.json')))
    existing = {s['id']: s for g in ('grade7', 'grade8') for l in smap[g].values() for s in l}
    skills, errs, alias = {}, [], {}
    for mod, _ in SUBJECTS:
        try: src = importlib.import_module('sk_' + mod)
        except ModuleNotFoundError: continue
        for s in src.SKILLS:
            s['subject'] = mod
            if s['id'] in skills: errs.append('duplicate id ' + s['id'])
            if s['name']['en'] is None:
                if s['id'] not in existing: errs.append(s['id'] + ': no English name and not in skillmap.json')
                else: s['name']['en'] = existing[s['id']]['name']
            for l in ('en', 'fr', 'ht'):
                if not (s['name'].get(l) or '').strip(): errs.append(f"{s['id']}: missing {l} name")
            for a in s['aliases']:
                if a in alias: errs.append(f'alias {a} used twice')
                alias[a] = s['id']
            skills[s['id']] = s
    for s in skills.values():
        for n in s['needs']:
            if n not in skills: errs.append(f"{s['id']} needs unknown {n}")
            elif skills[n]['grade'] > s['grade']: errs.append(f"{s['id']} (grade {s['grade']}) needs a later-grade skill {n}")
    # existing grade-7/8 needs must be kept
    for sid, e in existing.items():
        if sid in skills:
            for n in e.get('needs') or []:
                if n in skills and n not in skills[sid]['needs']: errs.append(f'{sid}: lost an existing need {n}')
    # cycles
    state = {}
    def visit(i, path):
        if state.get(i) == 1: errs.append('cycle: ' + ' → '.join(path + [i])); return
        if state.get(i) == 2: return
        state[i] = 1
        for n in skills[i]['needs']:
            if n in skills: visit(n, path + [i])
        state[i] = 2
    for i in skills: visit(i, [])
    # Spanish names (optional, es_names.py): every id must exist
    try:
        from es_names import ES
        for sid, nm in ES.items():
            if sid not in skills: errs.append(f'es_names: unknown skill {sid}')
            elif not (nm or '').strip(): errs.append(f'es_names: empty name for {sid}')
            else: skills[sid]['name']['es'] = nm
    except ModuleNotFoundError: pass
    if errs: print('\n'.join(errs)); sys.exit(1)
    # what each skill leads to (forward links)
    for s in skills.values(): s['leadsTo'] = []
    for s in skills.values():
        for n in s['needs']: skills[n]['leadsTo'].append(s['id'])
    out = {'version': '2026.12.k12.1', 'rule': smap['rule'], 'grades': list(range(0, 13)), 'subjects': [m for m, _ in SUBJECTS if any(s['subject'] == m for s in skills.values())],
           'aliases': alias, 'skills': skills}
    json.dump(out, open(os.path.join(ROOT, 'k12', 'skills.json'), 'w'), ensure_ascii=False, indent=0)
    by = {}
    for s in skills.values(): by.setdefault(s['subject'], {}).setdefault(s['grade'], 0); by[s['subject']][s['grade']] += 1
    for subj, g in by.items(): print(f"{subj:8} {sum(g.values()):4} skills  " + ' '.join(f"{'K' if k == 0 else k}:{v}" for k, v in sorted(g.items())))
    print(f'{len(skills)} skills, {len(alias)} aliases — all checks passed')

if __name__ == '__main__': main()
