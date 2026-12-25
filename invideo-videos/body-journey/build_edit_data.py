import json
T=json.load(open('timing.json'))
S=json.load(open('/home/user/AD/invideo-videos/body-journey/script.json'))['lines']
scene=[l['scene'] for l in S]
# voice placement
t=0.3; starts=[]
for i,o in enumerate(T):
    starts.append(round(t,3))
    if i<30: t+=o['dur']+(0.35 if scene[i]==scene[i+1] else 0.9)
end31=starts[30]+T[30]['dur']; TOTAL=round(end31+4.5,2)
def ph(i,k): return starts[i]+T[i]['phrases'][k][1]-0.12
B=[0.0]+[round(starts[i]+max(0,T[i]['vs']-0.2),3) for i in range(1,31)]+[TOTAL]
# visual plan: (line, [(kind, seq, phraseIdx_start)])
V={1:[('v','6.3',0)],2:[('v','4.2',0)],3:[('i','7.2',0),('i','8.2',3)],4:[('i','9.2',0)],
 5:[('v','10.2',0)],6:[('v','11.2',0),('i','12.2',2)],7:[('i','13.2',0),('i','14.3',3),('i','13.2',4)],
 8:[('v','15.2',0),('v','5.3',2)],9:[('cont',None,0),('i','16.2',1)],10:[('i','17.2',0),('i','18.2',1)],
 11:[('v','19.2',0)],12:[('i','20.2',0),('i','21.2',2)],13:[('i','22.3',0)],14:[('v','23.2',0)],
 15:[('i','24.2',0)],16:[('i','25.2',0)],17:[('i','26.2',0)],18:[('v','27.2',0),('i','28.2',2)],
 19:[('i','29.2',0)],20:[('i','30.3',0)],21:[('v','31.2',0)],22:[('i','32.2',0),('i','33.2',2)],
 23:[('i','34.2',0),('i','35.2',1)],24:[('i','34.2',0),('i','36.3',2)],25:[('i','37.2',0)],26:[('i','38.2',0)],
 27:[('i','39.2',0)],28:[('v','40.2',0)],29:[('i','41.2',0)],30:[('i','42.2',0),('i','43.2',5)],31:[('i','41.2',0)]}
vis=[]  # [seq, kind, at, end]
for ln in range(1,32):
    i=ln-1
    for j,(k,seq,pi) in enumerate(V[ln]):
        a=B[i] if j==0 else round(ph(i,pi),3)
        if k=='cont':
            continue
        vis.append([seq,k,a,None])
# set ends
for n in range(len(vis)-1): vis[n][3]=vis[n+1][2]
vis[-1][3]=TOTAL
# L9 'cont': the L8 blood_tunnel clip runs into L9 until its 2nd visual -> handled since cont skipped
CLIP=5.041
items=[]
kb=[({'scale':1.0,'pan':[0,0]},{'scale':1.12,'pan':[0,-30]}),({'scale':1.12,'pan':[0,30]},{'scale':1.0,'pan':[0,0]}),
    ({'scale':1.04,'pan':[-30,0]},{'scale':1.14,'pan':[30,0]}),({'scale':1.14,'pan':[30,-20]},{'scale':1.04,'pan':[-20,20]})]
for n,(seq,k,a,e) in enumerate(vis):
    span=e-a
    d={'seq':seq,'kind':k,'at':round(a,3),'len':round(span,3)}
    if k=='v': d['speed']=round(min(1.0,CLIP/span*0.985),3)
    else: d['kb']=kb[n%4]
    items.append(d)
# special crops for reused images
for d in items:
    if d['seq']=='34.2' and d['at']>starts[23]-1: d['kb']=({'scale':1.35,'pan':[0,-120]},{'scale':1.5,'pan':[0,-160]})
    if d['seq']=='13.2' and d['at']>starts[6]+5: d['kb']=({'scale':1.25,'pan':[40,60]},{'scale':1.1,'pan':[0,0]})
# captions
cues=[]
for i,o in enumerate(T):
    for c in o['cues']:
        off=starts[i]
        cues.append({'text':c['text'],'at':round(c['at']+off,3),'end':round(c['end']+off,3),
                     'words':[{'text':w['text'],'at':round(w['at']+off,3),'end':round(w['end']+off,3)} for w in c['words']]})
# duck ranges per scene
duck=[]; cur=None
for i in range(31):
    f=starts[i]+T[i]['vs']; to=starts[i]+T[i]['ve']
    if cur and scene[i]==cur[2]: cur[1]=to
    else:
        if cur: duck.append(cur[:2])
        cur=[f,to,scene[i]]
duck.append(cur[:2])
sub_at=round(starts[30]+T[30]['phrases'][1][1],3)
data={'TOTAL':TOTAL,'voice':[{'seq':f'{44+i}.1','at':starts[i]} for i in range(31)],'vis':items,
      'cues':cues,'duck':[[round(a-0.05,3),round(b+0.05,3)] for a,b in duck],'title_at':round(starts[1]+0.2,3),
      'end_at':round(starts[30],3),'sub_at':sub_at}
json.dump(data,open('edit_data.json','w'))
print('TOTAL',TOTAL, 'n vis',len(items),'cues',len(cues),'sub_at',sub_at)
for d in items: print(d)
