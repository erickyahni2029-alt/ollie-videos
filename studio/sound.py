import json,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;T=json.load(open("timing.json"));D=T["dur"];n=int(D*SR);L=T["lines"];r=np.random.default_rng(4)
v,_=sf.read("voice.wav");v=np.pad(v,(0,max(0,n-len(v))))[:n]
st=lambda i,f=0:(L[i]["start"]-.03 if f==0 else L[i]["start"]+(L[i]["end"]-L[i]["start"])*f) if i else L[0]["end"]*f
mus=np.zeros((n,2));fx=np.zeros((n,2))
def put(b,t,a,g=1,pan=0):
    i=int(t*SR);
    if i<0 or i>=n:return
    m=min(len(a),n-i);b[i:i+m,0]+=a[:m]*g*(1-max(0,pan));b[i:i+m,1]+=a[:m]*g*(1+min(0,pan))
def filt(x,lo,hi):return sosfilt(butter(2,[lo,hi],"band",fs=SR,output="sos"),x)
def tt(d):return np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5):t=tt(d);f=hz(m);return(np.sin(6.283*f*t)+.45*np.sin(12.566*f*t)*np.exp(-t*14)+.2*np.sin(6.283*4*f*t)*np.exp(-t*30))*np.exp(-t*8)*np.minimum(1,t*600)
def pad(ms,d):
    t=tt(d);x=sum(np.sin(6.283*hz(m)*q*t+k)*.5+np.sin(6.283*hz(m)*2*q*t)*.12 for k,m in enumerate(ms) for q in(.997,1.003));return x/len(ms)*np.minimum(1,t/.35)*np.minimum(1,(d-t)/.35)
def kick():t=tt(.3);return np.sin(6.283*(45*t+18*(1-np.exp(-t*28))/1.6))*np.exp(-t*13)
def hat(d=.05):t=tt(d);return filt(r.standard_normal(len(t)),6000,14000)*np.exp(-t*70)
def clap():t=tt(.18);return filt(r.standard_normal(len(t)),900,5000)*np.exp(-t*24)
# music: act1 bouncy, act2 sparse, silence, act3 triumphant, act4 warm
b=60/118;P=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
A2=st(9);SIL0=L[16]["end"]-.05;UP=L[17]["start"];S1=L[20]["end"]-.1;BIG=st(23);WARM=st(28)
arp=[0,2,1,2,0,2,1,2]
t=0;k=0
while t<D:
    ch=P[(k//8)%4];s=k%8
    quiet=(SIL0<t<UP) or (S1<t<BIG)
    if not quiet:
        if t<A2: 
            put(mus,t,pluck(ch[arp[s]]+12),.30,.3*(-1)**k)
            if s%2==0:put(mus,t,kick(),.5)
            if s in(2,6):put(mus,t,clap(),.22)
            put(mus,t+b/4,hat(),.10)
            if s in(0,3,6):put(mus,t,pluck(ch[0]-12,.4),.5)
        elif t<BIG:
            if s%2==0 or t>UP:put(mus,t,pluck(ch[arp[s]]+12,.9),.2,.4*(-1)**k)
            if t>UP and s%2==0:put(mus,t,kick(),.3+.3*(t-UP)/(S1-UP))
        elif t<WARM:
            put(mus,t,pluck(ch[arp[s]]+24),.26,.4*(-1)**k);put(mus,t,pluck(ch[arp[s]]+12),.26)
            if s%2==0:put(mus,t,kick(),.8)
            if s in(2,6):put(mus,t,clap(),.4)
            put(mus,t+b/4,hat(),.16);put(mus,t,pluck(ch[0]-12,.4),.5)
        elif t>st(29):put(mus,t,pluck(ch[arp[s]]+24,1.1),.2,.4*(-1)**k)
    if s==0:
        d=8*b/2+.35;g=0 if quiet else .10 if t<A2 else .17 if t<BIG else .28
        if g:
            e=min(d,(SIL0-t) if t<SIL0 else 99,(S1-t) if t<S1 else 99)
            if e>.8:put(mus,t,pad(ch+[ch[0]+12],e),g)
    t+=b/2;k+=1
O=1/.85
def pop(d=0):t=tt(.2);f=900*np.exp(-t*11)+180;return np.sin(6.283*np.cumsum(f)/SR)*np.exp(-t*16)
def grow():t=tt(.3);f=220+900*t*3;return np.sin(6.283*np.cumsum(f)/SR)*np.exp(-t*7)*np.minimum(1,t*80)
def whoosh(d=.35,lo=300,hi=3500):t=tt(d);return filt(r.standard_normal(len(t)),lo,hi)*np.sin(np.pi*t/d)**2
def boom(d=.9):t=tt(d);return(np.sin(6.283*(38*t+3*(1-np.exp(-t*18))))+.5*filt(r.standard_normal(len(t)),40,300)*2)*np.exp(-t*5)
def crowd(d):
    t=tt(d);x=sum(filt(r.standard_normal(len(t)),f,f*1.5)*(1+.5*np.sin(6.283*(2+q)*t+q)) for q,f in enumerate((450,800,1300,2200)));return x*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.5)
def crash():
    t=tt(1.1);x=filt(r.standard_normal(len(t)),150,6000)*np.exp(-t*4.5)
    for _ in range(14):
        i=int(r.random()*.7*SR);c=pluck(40+r.random()*30,.15);x[i:i+len(c)]+=c[:len(x)-i]*.6
    return x
def spark():
    x=np.zeros(int(1.6*SR))
    for i,m in enumerate([72,76,79,84,88,91]):c=pluck(m,.9);j=int(i*.055*SR);x[j:j+len(c)]+=c*.5
    return x
for d,g in((.25,.6),(.62,.7),(1.0,.8)):put(fx,d*O,pop(),g)
z=st(0,.56);put(fx,z+.24*O,boom(),1.0)
put(fx,st(1),boom(.6),.6);put(fx,st(1)+.5,boom(.6),.45);put(fx,st(3,.42),grow(),.35)
for d in(.3,.62):put(fx,st(6)+d*O,pop(),.6)
put(fx,st(8)+.35*O,whoosh(.6),.4);put(fx,st(8)+1.6*O,pop(),.5)
for i in(4,5,7,9,13,14,17):put(fx,st(i)-.12,whoosh(.28),.28)
for f in(0,.36,.68):
    for q in(.05,.2):
        t0=tt(.09);put(fx,st(13,f)+q,np.sin(6.283*1800*t0)*np.exp(-t0*60),.25)
put(fx,st(16)+.95*O,pop(),.45);put(fx,st(18,.4),whoosh(.5),.3)
put(fx,st(23),crowd(BIG and L[24]["start"]-st(23)+.1),.45)
t0=tt(L[25]["start"]-st(24)+.3);put(fx,st(24),filt(r.standard_normal(len(t0)),30,140)*np.minimum(1,t0/.5),2.2)
for d in(.12,.45,.75):put(fx,st(24)+d*O,grow(),.35)
put(fx,st(25),crash(),.8);put(fx,st(25),boom(1.2),1.2);put(fx,st(26),whoosh(.9,100,1500),.7);put(fx,st(25)+.2,crowd(st(27,.52)-st(25)),.34)
for d in(.3,.7):put(fx,st(28)+d*O,pop(),.5)
put(fx,st(29),whoosh(1.3,60,900),1.3);put(fx,st(31,.42)+1.15*O,spark(),.7);put(fx,st(31,.42)+1.15*O,grow(),.4)
# edit layer: snap whooshes, counter ticks, riser
def tick():t=tt(.03);return np.sin(6.283*2300*t)*np.exp(-t*180)
for i,f in((3,.42),(6,0),(7,1.03),(8,0),(10,0),(13,.36),(13,.68),(18,0),(23,0),(27,0)):put(fx,st(i,f)-.05,whoosh(.2,700,6000),.3)
for a,d in((.25*O,1.1),(st(6)+.3*O,.8),(st(7)+.15*O,.4),(st(8)+.1*O,.4),(st(28)+.3*O,.8),(st(31,.42)+1.15*O,.5)):
    for q in np.arange(0,d,.04):put(fx,a+q,tick(),.16)
t0=tt(1.3);put(fx,st(25)-1.3,filt(r.standard_normal(len(t0)),500,7000)*(t0/1.3)**3,.8)
env=np.convolve(np.abs(v),np.ones(4800)/4800,"same");duck=1-.5*np.clip(env/.09,0,1)
ir=r.standard_normal(int(.5*SR))*np.exp(-tt(.5)*9);ir/=np.sqrt((ir**2).sum());wet=fftconvolve(v,ir)[:n]
inG=np.zeros(n);inG[int(st(17)*SR):int(st(24)*SR)]=.09
nrm=lambda x,p:x/np.percentile(abs(x),99.7)*p
bed=np.tanh(fx*.42)*.55*(.6+.4*duck[:,None])+(v*.92+wet*inG)[:,None]
def save(m,name):
    m=np.array(m);f=int(.12*SR);m[-f:]*=np.linspace(1,0,f)[:,None];sf.write(name,np.tanh(m*1.05)/1.05,SR)
save(nrm(mus,.2)*duck[:,None]+bed,"mix.wav");save(bed,"mix_nomusic.wav");print("ok")
