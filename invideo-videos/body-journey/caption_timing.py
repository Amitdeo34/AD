import json, re, subprocess, numpy as np, sys
base='/home/user/AD/invideo-videos/body-journey/'
S=json.load(open(base+'script.json'))['lines']
DUR=[8.687,9.527,9.863,6.288,8.255,13.031,10.392,10.127,9.959,10.992,
     8.856,8.087,10.632,5.616,8.328,6.192,7.992,8.927,9.696,5.952,
     8.687,10.223,7.92,11.927,9.527,3.816,10.392,7.056,6.12,11.328,7.92]
SR=16000
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).astype(np.float32)/32768
cat={'a':(0,10),'b':(10,20),'c':(20,30),'d':(30,31)}
audio={}
for k,(s,e) in cat.items():
    a=load(base+f'out/voice_check/vo_{k}.audio'); pos=0.0
    for i in range(s,e):
        n0=int(round(pos*SR)); n1=int(round((pos+DUR[i])*SR))
        audio[i]=a[n0:n1]; pos+=DUR[i]+1.0055
def energy(a,win=0.01):
    w=int(win*SR); n=len(a)//w
    return np.sqrt((a[:n*w].reshape(n,w)**2).mean(1))
out=[]
for i in range(31):
    a=audio[i]; e=energy(a); thr=max(0.004,0.06*np.percentile(e,95))
    v=e>thr; idx=np.where(v)[0]
    vs=idx[0]*0.01; ve=(idx[-1]+1)*0.01
    # pauses: runs of unvoiced >=0.16s inside voiced region
    pauses=[]; run=None
    for j in range(idx[0],idx[-1]+1):
        if not v[j]:
            if run is None: run=j
        else:
            if run is not None and (j-run)*0.01>=0.16: pauses.append((run*0.01,j*0.01))
            run=None
    text=S[i]['roman']
    # phrases at punctuation
    parts=[p.strip() for p in re.split(r'(?<=[,.!?:])\s+|(?<=\.\.\.)\s*',text) if p.strip()]
    # merge tiny parts
    phrases=[]
    for p in parts:
        if phrases and len(phrases[-1])<6: phrases[-1]+=' '+p
        else: phrases.append(p)
    L=[len(p)+1 for p in phrases]; tot=sum(L)
    speech=ve-vs-sum(b-a for a,b in pauses)
    # expected boundaries by chars, snapped to pauses
    bounds=[vs]; acc=0; used=set()
    for k in range(len(phrases)-1):
        acc+=L[k]; exp=vs+(ve-vs)*acc/tot
        best=None
        for pi,(pa,pb) in enumerate(pauses):
            if pi in used: continue
            c=(pa+pb)/2
            lastb=bounds[-1] if not isinstance(bounds[-1],tuple) else bounds[-1][1]
            if c<=lastb+0.25: continue
            if abs(c-exp)<0.9 and (best is None or abs(c-exp)<abs(best[1]-exp)): best=(pi,c,pa,pb)
        if best: used.add(best[0]); bounds.append((best[2],best[3]))
        else: bounds.append((exp,exp))
    bounds.append(ve)
    segs=[]
    for k,p in enumerate(phrases):
        st=bounds[k] if k==0 else bounds[k][1]
        en=bounds[k+1] if k==len(phrases)-1 else bounds[k+1][0]
        if segs and st<segs[-1][2]: st=segs[-1][2]
        if en<=st+0.25: en=st+0.25
        segs.append((p,st,en))
    # chunk phrases into cues of <=4 words / <=24 chars
    cues=[]
    for p,st,en in segs:
        words=p.split(); chunks=[]; cur=[]
        for w in words:
            if cur and (len(cur)>=4 or len(' '.join(cur+[w]))>24): chunks.append(cur); cur=[]
            cur.append(w)
        if cur: chunks.append(cur)
        if len(chunks)>1 and len(chunks[-1])==1 and len(' '.join(chunks[-2]+chunks[-1]))<=30:
            last=chunks.pop(); chunks[-1]=chunks[-1]+last
        wl=[len(w)+1 for c in chunks for w in c]; T=sum(wl); t=st; wi=0
        for c in chunks:
            ws=[]
            for w in c:
                d=(en-st)*wl[wi]/T; ws.append({'text':w,'at':round(t,3),'end':round(t+d,3)}); t+=d; wi+=1
            cues.append({'text':' '.join(c),'at':ws[0]['at'],'end':ws[-1]['end'],'words':ws})
    out.append({'line':i+1,'dur':DUR[i],'vs':round(vs,2),'ve':round(ve,2),'pauses':[(round(a,2),round(b,2)) for a,b in pauses],'phrases':[(p,round(s,2),round(e,2)) for p,s,e in segs],'cues':cues})
json.dump(out,open('/tmp/claude-0/s/049097129790/scratchpad/body/timing.json','w'),ensure_ascii=False,indent=0)
for o in out:
    print(o['line'],o['vs'],o['ve'],o['dur'],'| phr:',[(p[:18],s,e) for p,s,e in o['phrases']])
