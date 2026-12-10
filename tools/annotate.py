"""Mark editable texts and images in the built pages and write their defaults.

Adds data-k="..." to text elements and data-img="..." to images that the panel can
override, and writes src/content.json with each key's page, label and default value.
Run after build.py (build.py calls it automatically).
"""
import json, os, re
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PUB = os.path.join(ROOT, 'public')
PAGES = [('index.html', 'Ana sayfa'), ('hakkimizda.html', 'Biz kimiz'), ('hizmetler.html', 'Hizmetler'),
         ('paketler.html', 'Paketler'), ('iletisim.html', 'İletişim')]
TEXT_TAGS = ['h1', 'h2', 'h3', 'h4', 'p', 'small', 'b', 'legend', 'blockquote', 'a', 'button', 'span']
# containers whose content comes from the database or from scripts
SKIP = '#sv,#pk,#tabs,#tiles,#logos,#track,#fq,#bb,#pre,#o-sv,#o-sk,#o-zm,#rbox,#igg,#ytg,#soc,#sum,#pkt,#msg,#cnt,#cl,#mt,#bmsg,#qmsg,.nav,.ft2 nav,.crumb,.sc,.mtg'
OK_CHILD = {'em', 'svg', 'path', 'br', 'span'}


def skipped(el, skip_set):
    return any(p in skip_set for p in [el, *el.parents])


def to_value(el):
    """Element content as panel text: [[...]] marks the underlined word, newlines for <br>."""
    out = []
    for c in el.children:
        if isinstance(c, NavigableString):
            out.append(str(c))
        elif c.name == 'br':
            out.append('\n')
        elif c.name in ('em', 'span'):
            out.append('[[' + (c.get('data-w') or c.get_text()).replace('|', ' | ') + ']]')
    return re.sub(r'[ \t]+', ' ', ''.join(out)).strip()


def editable(el):
    if el.has_attr('data-set') or el.has_attr('data-k'):
        return False
    kids = [c for c in el.children if isinstance(c, Tag)]
    if any(k.name not in OK_CHILD for k in kids):
        return False
    if el.name == 'span' and kids:
        return False
    if el.name in ('a', 'button') and 'btn' not in (el.get('class') or []):
        return False
    if any(p.has_attr('data-k') for p in el.parents):
        return False  # already edited as part of its parent
    if el.name == 'span' and el.parent and el.parent.name in TEXT_TAGS:
        return False  # emphasised part of a heading, edited with its heading
    return bool(el.get_text(strip=True))


def main():
    texts, imgs = {}, {}
    for fn, title in PAGES:
        path = os.path.join(PUB, fn)
        soup = BeautifulSoup(open(path, encoding='utf8').read(), 'html.parser')
        skip_set = set(soup.select(SKIP))
        n = {'main': 0, 'ft': 0}
        for el in soup.find_all(TEXT_TAGS):
            if skipped(el, skip_set) or not editable(el):
                continue
            zone = 'ft' if el.find_parent('footer') else ('main' if el.find_parent('main') else None)
            if not zone:
                continue
            n[zone] += 1
            key = ('footer' if zone == 'ft' else fn[:-5]) + '.' + el.name + str(n[zone])
            el['data-k'] = key
            val = to_value(el)
            if key not in texts:
                texts[key] = {'p': 'Alt bilgi (tüm sayfalar)' if zone == 'ft' else title, 'l': el.name, 'v': val,
                              'rich': '[[' in val}
        for i, im in enumerate(soup.find_all('img')):
            if skipped(im, skip_set - set(soup.select('.nav'))):
                continue
            if im.find_parent(class_='nav'):
                key = 'logo-header'
            elif im.find_parent('footer'):
                key = 'logo-footer'
            else:
                key = fn[:-5] + '.img' + str(i)
            im['data-img'] = key
            imgs.setdefault(key, {'p': title if key.count('.') else 'Tüm sayfalar', 'l': im.get('alt') or key, 'v': '/' + im['src'].lstrip('/')})
        open(path, 'w', encoding='utf8').write(str(soup))
    os.makedirs(os.path.join(ROOT, 'src'), exist_ok=True)
    json.dump({'texts': texts, 'imgs': imgs}, open(os.path.join(ROOT, 'src', 'content.json'), 'w', encoding='utf8'),
              ensure_ascii=False, indent=1)
    # 404 page = home layout with its own title
    home = open(os.path.join(PUB, 'index.html'), encoding='utf8').read()
    open(os.path.join(PUB, '404.html'), 'w', encoding='utf8').write(
        home.replace('<title>Blue Creative Agency</title>', '<title>Sayfa bulunamadı · Blue Creative Agency</title>'))
    print('texts', len(texts), 'imgs', len(imgs))


if __name__ == '__main__':
    main()
