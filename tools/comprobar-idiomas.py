#!/usr/bin/env python3
"""Comprueba que site/index.html (español), site/en/ y site/pt/ tienen la misma estructura: mismas secciones,
capturas, enlaces e ids en el mismo orden. Solo puede cambiar el texto. Ver vault/08-idiomas.md.
Sale con error en la primera diferencia. publicar-pages.sh lo ejecuta antes de publicar."""
import sys
from html.parser import HTMLParser
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / 'site'
IDIOMAS = {'es': SITE / 'index.html', 'en': SITE / 'en' / 'index.html', 'pt': SITE / 'pt' / 'index.html'}
EN_LINEA = {'b', 'span', 'br', 'i', 'em', 'strong'}           # formato dentro del texto: puede variar
ATRIBUTOS = ('id', 'class', 'href', 'src', 'data-zoom', 'width', 'height', 'loading', 'hreflang', 'rel', 'type')


class Estructura(HTMLParser):
    def __init__(self):
        super().__init__()
        self.en_body, self.items = False, []

    def handle_starttag(self, tag, attrs):
        if tag == 'body':
            self.en_body = True
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'alternate':           # hreflang de la cabecera
            self.items.append(('link', a.get('hreflang'), a.get('href')))
        if self.en_body and tag not in EN_LINEA:
            self.items.append((tag,) + tuple(a.get(k) for k in ATRIBUTOS))


def estructura(ruta):
    p = Estructura()
    p.feed(ruta.read_text(encoding='utf-8'))
    p.close()
    return p.items


base = estructura(IDIOMAS['es'])
fallos = 0
for idioma, ruta in IDIOMAS.items():
    if idioma == 'es':
        continue
    otra = estructura(ruta)
    for n, (a, b) in enumerate(zip(base, otra)):
        if a != b:
            print(f'{idioma}: diferencia en el elemento {n}:\n  es: {a}\n  {idioma}: {b}')
            fallos += 1
            break
    else:
        if len(base) != len(otra):
            print(f'{idioma}: {len(otra)} elementos y en español {len(base)}')
            fallos += 1
        else:
            print(f'{idioma}: igual que en español ({len(otra)} elementos)')
sys.exit(1 if fallos else 0)
