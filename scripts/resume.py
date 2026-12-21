"""Create the editable Word and print HTML resumes from shared content."""
import json
import subprocess
from pathlib import Path
from html import escape
from docx import Document
from docx.shared import Pt, Mm, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT

root = Path(__file__).resolve().parents[1]
js = "import {profile, projects} from './src/data.mjs'; console.log(JSON.stringify([profile,projects]))"
profile, projects = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", js], cwd=root))
projects = {item['id']: item for item in projects}
out = root / 'resume'
out.mkdir(exist_ok=True)
doc = Document()
doc.core_properties.author = profile['name']
doc.core_properties.title = profile['name'] + ' - Resume'
page = doc.sections[0]
page.page_width, page.page_height = Mm(210), Mm(297)
page.left_margin = page.right_margin = Mm(18)
page.top_margin = page.bottom_margin = Mm(15)

html = ['''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>'''+escape(doc.core_properties.title)+'''</title>
<link rel="icon" href="../media/mark.svg"><style>
*{box-sizing:border-box}body{font:11pt/1.34 Arial,sans-serif;color:#202538;max-width:210mm;padding:14mm 17mm;margin:auto}
p,h1,h2,h3{margin:0 0 4pt}h1{font-size:25pt;color:black;letter-spacing:-.7pt}
h2{font-size:13pt;color:#12604b;margin-top:11pt}h3{font-size:11pt;margin-top:7pt}
a{color:#115b49;text-underline-offset:2px;overflow-wrap:anywhere}nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:20pt}
button{font:inherit;background:#12604b;color:white;border:none;border-radius:6px;cursor:pointer;padding:10px 14px}
@media(max-width:640px){body{padding:20px;font-size:12pt}h1{font-size:22pt}}
@page{size:A4;margin:15mm 17mm}@media print{body{padding:0;font-size:11pt;line-height:1.3}nav{display:none}}
</style></head><body><nav><a href="../#resume">Back to portfolio</a><button onclick="print()">Print / Save PDF</button></nav><main>''']

def line(content, kind='body'):
    # (size in points, space before, space after, heading style, HTML tag)
    size, before, after, style, tag = {
        'title':(25,0,3,'Title','h1'),
        'head':(13,10,4,'Heading 1','h2'),
        'project':(11,6,2,'Heading 2','h3'),
        'body':(10.5,0,3,'Normal','p'),
        'contact':(10,0,2,'Normal','p'),
        'role':(12,0,5,'Normal','p')
    }[kind]
    para=doc.add_paragraph(style=style)
    props=doc.styles[style].element.get_or_add_pPr()
    for box in props.findall(qn('w:pBdr')):
        props.remove(box)
    fmt=para.paragraph_format
    fmt.space_before, fmt.space_after = Pt(before), Pt(after)
    fmt.line_spacing = 1.12
    html.append('<'+tag+'>')
    for part in ([content] if isinstance(content,str) else content):
        link=None
        bold=kind in ['title','head','project','role']
        if isinstance(part,tuple):
            part,link=part
            bold=bold or link is None
        run=para.add_run(part)
        run.font.name='Arial'
        run.font.size=Pt(size)
        run.font.bold=bold
        run.font.color.rgb=RGBColor.from_string('000000' if kind=='title' else '115B49' if link or kind=='head' else '202538')
        run.font.underline=bool(link)
        text=escape(part)
        if link:
            ref=OxmlElement('w:hyperlink')
            ref.set(qn('r:id'),para.part.relate_to(link,RT.HYPERLINK,is_external=True))
            ref.append(run._r)
            para._p.append(ref)
            text=f'<a href="{escape(link)}">{text}</a>'
        html.append('<strong>'+text+'</strong>' if bold and tag=='p' else text)
    html.append('</'+tag+'>')

line(profile['name'],'title')
line(profile['headline']+'  /  '+profile['city'],'role')
line([(profile['email'],'mailto:'+profile['email']),'   /   ',(profile['github'][8:],profile['github'])],'contact')
line([(profile['linkedin'][12:].rstrip('/'),profile['linkedin']),'   /   ',('Telegram @miracle_1204',profile['telegram'])],'contact')
line('Summary','head')
line('Second-year Artificial Intelligence student with two years of hands-on programming experience building web apps and Python APIs. Seeking an internship or junior role in AI, software engineering or full-stack development.')
line('Technical Skills','head')
line([('Core skills  /  ',None),'Python, C++, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, UI/UX design'])
line([('Project experience  /  ',None),'FastAPI, Flask, Next.js, React, TypeScript, PostgreSQL, SQLite, Git, GitHub'])
line([('Currently learning  /  ',None),'Django and SQL'])
line('Selected Projects','head')
for key,stack,body in [
    ('cinema','Next.js, TypeScript, FastAPI, PostgreSQL',
     'Built a movie discovery platform with TMDB search, account features and saved playback progress. Implemented custom HLS player controls for quality and subtitles, with frontend and backend tests.'),
    ('edu','JavaScript, CSS, LocalStorage',
     'Implemented a six-factor study partner matching system for university students. Added subject discussions, interactive quizzes and a simulated tutor with practice exercises.'),
    ('bot','Python, Telegram Bot API, MongoDB',
     'Developed a bot that accepts test documents and answer keys, scores student responses and returns results in chat. Integrated a separate Gemini question mode.'),
    ('money','JavaScript, Firebase, LocalStorage',
     'Built a multilingual expense tracker with monthly spending limits, transaction filters and category summaries. Shared budget calculations across dashboard and expense views.'),
    ('market','Team project, JavaScript, data visualization',
     'Worked on a team dashboard comparing IT jobs in Uzbekistan. It separates vacancies with disclosed pay from the full sample and labels simulated student profiles.')]:
    item=projects[key]
    label=(item['name'],profile['github']+'/'+item['repo']) if 'repo' in item else item['name']
    if key=='cinema': label=(item['name'],item['live'])
    line([label,'  /  '+stack],'project')
    line(body)
line('Education','head')
line([(profile['university'],None),'  /  Artificial Intelligence, bachelor’s studies, year 2'])
line('Completed both the IELTS and SAT examinations.')
html.append('</main></body></html>')
(out/'index.html').write_text(''.join(html), encoding='utf-8')
doc.save(out/'Mirzobek-Qurbanbayev.docx')
