# The link-preview tags (WhatsApp, Facebook, X) for a page. python3 scripts/share_tags.py <page.html> <card>
import html, sys
SITE = 'https://gee-highness.github.io/gss-labs/'
CARDS = {
    'home': ('GSS Labs', 'Five free school labs: biology, geography, maths, physics and chemistry.'),
    'genome': ('Genome Lab', 'Free biology and genetics labs, from one DNA letter to whole populations.'),
    'geography': ('Geography Lab', 'Free labs on maps, climate, landforms and people.'),
    'math': ('Math Lab', 'Free school maths labs: change a number and watch the graph move.'),
    'physics': ('Physics Lab', 'Free physics labs on motion, circuits, waves and light.'),
    'chemistry': ('Chemistry Lab', 'Free chemistry labs on atoms, reactions and curves.'),
}

def add(path, card):
    s = open(path, encoding='utf-8').read()
    if 'og:image' in s:
        return
    name, what = (html.escape(t) for t in CARDS[card])
    tags = ''.join('\n<meta property="%s" content="%s">' % kv for kv in [
        ('og:type', 'website'), ('og:site_name', 'GSS Labs'), ('og:title', name), ('og:description', what),
        ('og:image', SITE + 'img/share/%s.jpg' % card), ('og:image:width', '1200'), ('og:image:height', '630'),
        ('og:image:alt', name + ' share card')]) + '\n<meta name="twitter:card" content="summary_large_image">'
    i = s.index('</title>') + len('</title>')
    open(path, 'w', encoding='utf-8').write(s[:i] + tags + s[i:])

if __name__ == '__main__':
    add(*sys.argv[1:3])
