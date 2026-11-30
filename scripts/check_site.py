"""Check the buildless site with Python's standard library: python3 scripts/check_site.py."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, unquote
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://yingfeituoke.com/'
VOID = set('area base br col embed hr img input link meta param source track wbr'.split())

class Node:
    def __init__(self, tag='', attrs=()):
        self.tag, self.attrs, self.children = tag, dict(attrs), []
    def text(self):
        return ''.join(c if isinstance(c, str) else c.text() for c in self.children)
    def find(self, tag=None, cls=None):
        result = []
        for c in self.children:
            if isinstance(c, Node):
                if (not tag or c.tag == tag) and (not cls or cls in c.attrs.get('class', '').split()): result.append(c)
                result.extend(c.find(tag, cls))
        return result

class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.root = Node(); self.stack = [self.root]
        self.feed(path.read_text(encoding='utf-8'))
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs); self.stack[-1].children.append(n)
        if tag not in VOID: self.stack.append(n)
    def handle_startendtag(self, tag, attrs): self.handle_starttag(tag, attrs)
    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]; break
    def handle_data(self, data): self.stack[-1].children.append(data)

def require(condition, message):
    if not condition: raise AssertionError(message)

def main():
    paths = [ROOT/'index.html', *sorted(ROOT.glob('about/**/*.html')), *sorted(ROOT.glob('technology/**/*.html')), *sorted(ROOT.glob('insights/**/*.html')), *sorted(ROOT.glob('news/**/*.html'))]
    docs = {p: Document(p).root for p in paths}
    ids = {p: [n.attrs['id'] for n in d.find() if 'id' in n.attrs] for p,d in docs.items()}
    titles, descriptions, canonicals = [], [], []
    references = 0
    for path, doc in docs.items():
        rel = path.relative_to(ROOT).as_posix()
        metas = {n.attrs.get('name', n.attrs.get('property')):n.attrs.get('content') for n in doc.find('meta')}
        canonical = [n.attrs['href'] for n in doc.find('link') if n.attrs.get('rel') == 'canonical']
        title = doc.find('title')
        require(len(title)==1 and title[0].text().strip(), rel+': missing title')
        require(metas.get('description'), rel+': missing description')
        require(len(doc.find('h1'))==1, rel+': must contain one h1')
        require(len(ids[path])==len(set(ids[path])), rel+': duplicate ids')
        expected = ORIGIN + rel.removesuffix('index.html')
        require(canonical == [expected] and metas.get('og:url') == expected, rel+': canonical/og:url mismatch')
        require(metas.get('og:image', '').startswith(ORIGIN+'assets/images/'), rel+': missing local share image')
        detail = len(Path(rel).parts)==3
        require(metas.get('og:type') == ('article' if detail else 'website'), rel+': incorrect og:type')
        require(len(doc.find('nav','primary-navigation'))==1, rel+': missing navigation')
        require(any(n.attrs.get('href')=='tel:15397119585' for n in doc.find('a')), rel+': missing phone')
        for image in doc.find('img'):
            require(all(k in image.attrs for k in ['alt','width','height']), rel+': image dimensions/alt missing')
        for script in doc.find('script'):
            if script.attrs.get('type') == 'application/ld+json':
                data=json.loads(script.text()); require(data.get('@type')!='NewsArticle',rel+': unexpected NewsArticle')
        for prefix in ['', '/yingfeituoke-website']:
            pageurl='https://local.test'+prefix+'/'+rel.removesuffix('index.html')
            for n in doc.find():
                value=n.attrs.get('href',n.attrs.get('src'))
                if not value: continue
                target=urlparse(urljoin(pageurl,value))
                if target.scheme not in ['http','https']: continue
                if target.netloc=='yingfeituoke.com':
                    local=unquote(target.path).lstrip('/')
                elif target.netloc=='local.test':
                    require(target.path.startswith(prefix+'/'),rel+': path escapes project prefix')
                    local=unquote(target.path[len(prefix):]).lstrip('/')
                else: continue
                dest=ROOT/local
                if target.path.endswith('/'): dest=dest/'index.html'
                dest=dest.resolve()
                require(dest.is_file(),rel+': broken target '+value)
                if target.fragment: require(target.fragment in ids.get(dest,[]),rel+': missing anchor '+value)
                references+=1
        titles.append(title[0].text());descriptions.append(metas['description']);canonicals.extend(canonical)
    require(len(titles)==len(set(titles)), 'Duplicate page titles')
    require(len(descriptions)==len(set(descriptions)), 'Duplicate descriptions')
    sitemap=ET.parse(ROOT/'sitemap.xml')
    require(set(x.text for x in sitemap.findall('.//{*}loc'))==set(canonicals), 'Sitemap does not match pages')
    for p,d in docs.items():
        if p.parent.parent.name=='insights':
            heads=d.find('div','article-body')[0].find('h2')
            links=d.find('aside','article-toc')[0].find('a')
            require([a.attrs['href'] for a in links]==['#'+h.attrs['id'] for h in heads],str(p)+': TOC mismatch')
    news=[]
    for p,d in docs.items():
        if p.parent.parent.name=='news':
            news.append((d.find('time')[0].attrs['datetime'],p.parent.name,d.find('h1')[0].text()))
            require(not d.find('aside','article-toc'),str(p)+': short news must not have TOC')
            require(len(d.find('nav','article-neighbors'))==1,str(p)+': missing adjacent news')
    news.sort(reverse=True)
    home=docs[ROOT/'index.html'].find('a','home-news-row')
    listing=docs[ROOT/'news/index.html'].find(cls='news-item')
    for row,n in zip(home,news[:3]):
        require(row.find('time')[0].attrs['datetime']==n[0] and row.find('h3')[0].text()==n[2] and row.attrs['href'].endswith('/'+n[1]+'/'),'Home/news mismatch')
    for row,n in zip(listing,news):
        require(row.find('time')[0].attrs['datetime']==n[0] and row.find('h2')[0].text()==n[2],'News listing mismatch')
    require(len(home)==3 and len(listing)==len(news)==9,'Incorrect news counts')
    print(json.dumps({'pages':len(docs),'valid_references_root_and_project_path':references,'news':len(news),'result':'passed'},ensure_ascii=False))

if __name__ == '__main__': main()
