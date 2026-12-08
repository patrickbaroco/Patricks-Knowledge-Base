import re,os,shutil
S='src'; O='md'
shutil.rmtree(O,ignore_errors=True); os.makedirs(O)
LIST=re.compile(r'^(\s*)([-*]|\d+\.)\s')
def fixlists(t):
    out=[]; prev=''
    for ln in t.split('\n'):
        if LIST.match(ln) and prev.strip() and not LIST.match(prev) and not prev.lstrip().startswith('|') and not prev.startswith('  '):
            out.append('')
        elif LIST.match(ln) and prev.startswith('  ') and not LIST.match(prev) and prev.strip():
            out.append('')
        out.append(ln); prev=ln
    return '\n'.join(out)
def rd(f):
    t=open(os.path.join(S,f),encoding='utf-8').read()
    if t.startswith('---\n'): t=t[t.index('\n---\n',4)+5:]
    return t.lstrip()
def wr(n,t,title):
    t=fixlists(t); assert 'Lindsey' not in t and 'CME' not in t, n
    open(os.path.join(O,n+'.md'),'w').write(t); open(os.path.join(O,n+'.title'),'w').write(title)
def charter(f):
    t=rd(f); t=t[:t.index('\n# Open items in this draft')].rstrip()
    t=re.sub(r'\n---\s*$','',t).rstrip()+'\n'
    t=t.replace('**[ENTITY LEGAL NAME]**','**Eventus WholeHealth**')
    t=re.sub(r'^\*Draft v0\.1.*\*\n','',t,flags=re.M)
    t=t.replace('remain to be decided and are listed at the end.','remain to be decided; the decision sheet lists them.')
    t=re.sub(r'^\*Simplified 2026-11-16: the reasons for the rules are in the PRC member guide\. ','*',t,flags=re.M)
    t=t.replace('*Bracketed values are drafting defaults; see "Open items in this draft" at the end.*','*Bracketed values are drafting defaults, confirmed at adoption.*')
    assert 'Open items' not in t and 'Not adopted' not in t, f
    return t
wr('00 - Decisions and Reading Order',rd('leadership-packet-start-here.md'),'Decisions for Leadership')
b1=rd('B1-how-it-works-ceo.md').replace('*Path B: authority conferred by the CEO*\n\n','')
assert 'Path B' not in b1; wr('01 - How It Works',b1,'Clinical Governance at Eventus: How It Works')
wr('02 - CEO Authorization',rd('B2-ceo-authorization.md'),'Authorization of the Clinical Quality Committee and the Peer Review Committee')
wr('03 - Launch Checklist',rd('launch-timeline.md'),'Launch Checklist')
wr('04 - Sample Letter to a Clinician',rd('sample-clinician-letter.md'),'Sample Letter to a Clinician')
wr('05 - Sample Quarterly Report',rd('quarterly-report-sample.md'),'Quarterly Report to the CMO and COO (sample)')
wr('06 - Keeping Committee Work Confidential',rd('keeping-committee-work-confidential.md'),'Keeping Committee Work Confidential')
f14=rd('14-confidentiality-acknowledgment.md').replace('# 14 — Confidentiality Acknowledgment','# Confidentiality Acknowledgment').replace('[Coordinator]','[Committee coordinator]')
wr('07 - Confidentiality Acknowledgment',f14,'Confidentiality Acknowledgment')
wr('08 - The Committee Coordinator',rd('committee-coordinator-role.md'),'The Committee Coordinator')
wr('09 - Committee Time and Cost',rd('committee-time-and-cost-leadership.md'),'Committee Time and Cost')
wr('10 - How Concerns Reach the Committees',rd('how-concerns-reach-the-committees.md'),'How Concerns Reach the Committees')
l18=rd('18-how-to-reach-the-committee-securely.md').replace('# 18 — How to Reach the Committee Securely','# How to Reach the Committee Securely')
l18=l18.replace("Only the Coordinator, [Lindsey Marks], the Chair, [Dr. Patrick Baroco], and the Coordinator's alternate can read that mailbox.","Only the committee coordinator, the coordinator's alternate and the Chair of Clinical Excellence can read that mailbox.")
l18=l18.replace('call the Coordinator','call the committee coordinator').replace('The Coordinator','The committee coordinator')
wr('11 - How to Reach the Committee Securely',l18,'How to Reach the Committee Securely')
wr('12 - Clinical Quality Committee Charter',charter('cqc-charter-draft.md'),'Clinical Quality Committee Charter')
wr('13 - Peer Review Committee Charter',charter('prc-charter-draft.md'),'Peer Review Committee Charter')
