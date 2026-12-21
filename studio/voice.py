import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
import sys
RATE=float(sys.argv[1]) if len(sys.argv)>1 else 1.12
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
N=("am_liam",RATE,1.28); W=("bm_george",0.92,0.94); C=("af_nicole",1.0,1.1)
L=[("N","In this town, you shrink every time somebody forgets you.",.35),
("N","The most famous guy here is taller than the bank.",.3),
("N","",0),
("N","The lunch lady? She lives in a cup.",.35),
("N","I was normal, until we moved here.",.25),
("N","First day, nobody asked my name.",.25),
("N","I lost a foot before lunch.",.3),
("N","Wednesday, the teacher marked me absent.",.8),
("N","By Friday, somebody almost dipped me in ketchup.",.4),
("N","Then I heard a tiny voice.",.3),
("W","First time?",.35),
("N","He was even smaller than me.",.3),
("W","I'm Walter. I built this town.",.3),
("N","The school. The bank. Everything.",.2),
("N","And not one person remembered him.",.35),
("N","I asked him, what happens when you hit zero?",.25),
("N","He didn't answer.",.8),
("N","So I climbed.",.3),
("N","One microphone. The whole school watching.",.4),
("N","",0),
("N","I said, his name is Walter. He built this town.",.95),
("K1","Walter?",.25),("K2","",0),("ALL","Walter! Walter! Walter!",.1),
("N","The floor started shaking.",.1),
("N","The roof came off.",.35),
("N","He was taller than the clouds.",.3),
("N","Everyone was screaming his name. Nobody had asked for mine.",.4),
("N","I was almost gone.",.55),
("N","Then a giant hand came down.",.3),
("N","And he asked me what nobody ever had.",.4),
("W","What's your name, kid?",1.6)]
SR=48000
def say(t,v,sp,p):
    a,sr=k.create(t,voice=v,speed=sp/p,lang="en-us")
    a=resample_poly(a,2000,int(1000*p)) if sr==24000 else a
    nz=np.where(abs(a)>.012)[0]; a=a[max(0,nz[0]-300):nz[-1]+1500]
    return a/(abs(a).max()+1e-9)*.85
out=[];meta=[];t=.05;tr=np.zeros(SR*120)
for i,(w,s,g) in enumerate(L):
    if not s:
        meta.append(dict(i=i,who=w,text='',start=round(t,3),end=round(t,3),words=[]));continue
    if w=="N":a=say(s,*N)
    elif w=="W":a=say(s,*W)
    elif w=="K1":a=say(s,"af_sky",1.0,1.15)*.7
    elif w=="K2":a=say(s,"am_eric",1.0,1.1)*.8
    else:
        vs=[say(s,v,1.05,p) for v,p in [("af_sky",1.15),("am_eric",1.1),("am_michael",1.0),("af_bella",1.1),("am_adam",.8),("af_sarah",1.05)]]
        n=max(map(len,vs))+6000;a=np.zeros(n);r=np.random.default_rng(1)
        for v in vs:
            for q in range(3):
                o=r.integers(0,5000);m=min(len(v),n-o);a[o:o+m]+=v[:m]*.3
        a=a/abs(a).max()*.8
    st=int(t*SR);tr[st:st+len(a)]+=a
    d=len(a)/SR
    ws=s.split();wt=[len(x)+2+(3 if x[-1] in ".,?!" else 0) for x in ws];tot=sum(wt);c=0;words=[]
    for x,q in zip(ws,wt):words.append([x,round(t+d*c/tot,3)]);c+=q
    meta.append(dict(i=i,who=w,text=s,start=round(t,3),end=round(t+d,3),words=words));t+=d+g
json.dump(dict(dur=round(t,3),lines=meta),open("timing.json","w"))
sf.write("voice.wav",tr[:int(t*SR)],SR)
print(round(t,2))
