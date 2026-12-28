#!/usr/bin/env python3
"""Copies the CAPS Life Skills beginning-knowledge points, word for word, into docs/explorers/CAPS_POINTS.txt.
Use: pdftotext -layout <official pdf> ls.txt && python3 scripts/make_caps_points.py ls.txt"""
import re, sys
lines = open(sys.argv[1], encoding='utf-8').read().split('\n')
out, grade, topic, point, on = [], None, None, None, False
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
def flush():
    global point
    if point: out.append([grade, topic, point]); point = None
for raw in lines:
    s = re.sub(r'\s+', ' ', raw).strip()
    m = re.match(r'^Term [1-4] Grade ([R123])$', s)
    if m: flush(); grade, on = m.group(1), False
    if re.match(r'^Creative Arts \d+ hours', s): flush(); grade = None
    if not grade or not s: continue
    m = re.match(r'^Topic: ?(.+?)(?: ?-)? (\d+) hours', s)
    if m: flush(); topic, on = m.group(1).strip(' -'), True; continue
    if re.match(r'^(Religious days|Festivals|Consolidation|need:|Note|Explain to learners|CAPS|LIFE SKILLS|[0-9]+ CURRIC|CURRICULUM|[0-9]+$)', s) or 'Recommended' in s:
        flush(); on = False; continue
    if not on: continue
    if s.startswith('•'): flush(); point = s.lstrip('• ').strip()
    elif point: point += ' ' + s
    else: point = s
flush()
n = {}
rows = []
for g, t, p in out:
    k = g + '.' + slug(t); n[k] = n.get(k, 0) + 1
    rows.append(f'{k}.{n[k]}|{g}|{t}|{p}')
head = ['# CAPS Life Skills, Grades R-3 (2011): beginning knowledge and personal and social well-being topics.',
        '# Copied by scripts/make_caps_points.py from the Department of Basic Education PDF (ISBN 978-1-4315-0422-0):',
        '# https://www.education.gov.za/Portals/0/CD/National%20Curriculum%20Statements%20and%20Vocational/CAPS%20Life%20Skills%20%20English%20_%20Gr%20R-3%20FS.pdf',
        '# id|grade|topic|point, word for word (a point keeps its sub-list; spaces are tidied).']
open('docs/explorers/CAPS_POINTS.txt', 'w', encoding='utf-8').write('\n'.join(head + rows) + '\n')
print(len(rows), 'points,', len(n), 'topics')
