"""Extract inert presentation data from WXR. Never execute calculator JavaScript.
Usage: python3 scripts/extract-wordpress.py export.xml output-directory
Requires BeautifulSoup4 and lxml only at authoring time, not in the app.
"""
import sys, re, json, unicodedata
from pathlib import Path
import xml.etree.ElementTree as ET
from bs4 import BeautifulSoup, NavigableString
ns={'wp':'http://wordpress.org/export/1.2/','content':'http://purl.org/rss/1.0/modules/content/','dc':'http://purl.org/dc/elements/1.1/'}
root=ET.parse(sys.argv[1]); out=Path(sys.argv[2]); (out/'pages').mkdir(parents=True,exist_ok=True)
calc_ids={101,102,103,104,105,106,107,108,109,110,139,141,143,150}
info={'despre','contact','politica-de-confidentialitate-2','termeni-si-conditii'}
def clean(s): return re.sub(r'\s+',' ',s).strip()
def text(el):
    if el.has_attr('data-ro'): return clean(el['data-ro'])
    return clean(el.get_text(' '))
def segments(el):
    result=[]
    for n in el.descendants:
        if not isinstance(n,NavigableString): continue
        s=str(n)
        if not s.strip(): continue
        a=n.find_parent('a'); href=a.get('href','') if a else ''
        if href.startswith(('javascript:','data:')): href=''
        result.append({'text':s, **({'href':href} if href else {})})
    return result
catalog=[]
for it in root.findall('.//item'):
    pid=int(it.findtext('wp:post_id',namespaces=ns)); typ=it.findtext('wp:post_type',namespaces=ns); status=it.findtext('wp:status',namespaces=ns); slug=it.findtext('wp:post_name',namespaces=ns)
    kind='calculator' if pid in calc_ids else 'guide' if typ=='post' else 'info' if slug in info and status=='publish' else None
    if not kind or status=='trash': continue
    soup=BeautifulSoup(it.findtext('content:encoded',namespaces=ns) or '', 'lxml')
    for x in soup(['script','style','noscript']): x.decompose()
    for x in soup.select('.en,[lang=en],.langbar'): x.decompose()
    for x in soup.find_all(attrs={'data-ro':True}): x.clear(); x.append(x['data-ro'])
    fields=[]
    for lab in soup.find_all('label') if kind=='calculator' else []:
        hint_el=lab.find(class_='hint'); hint=text(hint_el) if hint_el else ''
        if hint_el: hint_el.extract()
        label=text(lab); el=soup.find(id=lab.get('for')) if lab.get('for') else lab.find(['input','select','textarea']); value=''; ft='group'; options=[]
        if el is not None:
            ft=el.get('type',el.name)
            if el.name=='select':
                options=[text(o) for o in el.find_all('option')]; sel=el.find('option',selected=True) or el.find('option'); value=text(sel) if sel else ''
            elif ft in ('radio','checkbox'): value='true' if el.has_attr('checked') else 'false'
            else: value=el.get('value','')
        if label and label not in [f['label'] for f in fields]: fields.append({'label':label,'hint':hint,'value':value,'type':ft,'options':options})
    # Headings and stored article blocks. UI inputs, calculator scripts and styles stay out.
    sections=[]; current={'heading':'','id':'introducere','blocks':[]}; count=0
    for el in soup.find_all(['h2','h3','h4','p','ul','ol','table','details']):
        if el.find_parent(['details','table','ul','ol','label','button','select','form']): continue
        if any(re.search(r'(^| )(hint|feedback|btnrow|langbar|chips)( |$)',' '.join(p.get('class',[]))) for p in el.parents if getattr(p,'attrs',None)): continue
        if el.name=='h2':
            sections.append(current); count+=1; heading=text(el)
            ident=re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',heading).encode('ascii','ignore').decode().lower()).strip('-')
            current={'heading':heading,'id':f'{ident[:65]}-{count}','blocks':[]}; continue
        if el.name=='table':
            rows=[[segments(c) for c in tr.find_all(['th','td'])] for tr in el.find_all('tr')]
            current['blocks'].append({'type':'table','rows':rows}); continue
        if el.name=='details' and el.summary:
            current['blocks'].append({'type':'faq','question':text(el.summary),'parts':[segments(p) for p in el.find_all(['p','li'])]}); continue
        if el.name in ('ul','ol'):
            current['blocks'].append({'type':el.name,'parts':[segments(li) for li in el.find_all('li',recursive=False)]}); continue
        if text(el): current['blocks'].append({'type':el.name,'segments':segments(el)})
    sections.append(current)
    h1=soup.find('h1'); meta={m.findtext('wp:meta_key',namespaces=ns):m.findtext('wp:meta_value',namespaces=ns) for m in it.findall('wp:postmeta',ns)}
    title=it.findtext('title'); path='/' if pid==101 else '/'+slug
    # Use a complete source introductory paragraph, not a fabricated or cut excerpt.
    paras=[clean(''.join(s['text'] for s in b.get('segments',[]))) for section in sections for b in section['blocks'] if b['type']=='p']
    excerpt=next((p for p in paras if len(p)>80 and p[-1] in '.!?'), paras[0] if paras else '')
    record={'id':pid,'kind':kind,'status':status,'slug':slug,'path':path,'title':title,'h1':text(h1) if h1 else title,'seoTitle':meta.get('rank_math_title') or title,'seoDescription':meta.get('rank_math_description') or excerpt,'categories':[c.text for c in it.findall('category') if c.get('domain')=='category'],'date':it.findtext('wp:post_date',namespaces=ns)[:10],'modified':it.findtext('wp:post_modified',namespaces=ns)[:10],'author':it.findtext('dc:creator',namespaces=ns),'excerpt':excerpt}
    json.dump(dict(record,fields=fields,sections=sections),open(out/'pages'/f'{slug}.json','w'),ensure_ascii=False,indent=2)
    catalog.append(record)
json.dump(catalog,open(out/'inventory.json','w'),ensure_ascii=False,indent=2)
print('Extracted',len(catalog),'items without scripts, styles or executable HTML.')
