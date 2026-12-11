import sys, numpy as np, subprocess, glob
SR=16000
def dec(p, s=None, d=None):
    cmd=["ffmpeg","-loglevel","error"]+(["-ss",str(s)] if s else [])+(["-t",str(d)] if d else [])+["-i",p,"-ac","1","-ar",str(SR),"-f","f32le","-"]
    return np.frombuffer(subprocess.check_output(cmd),dtype=np.float32)
def f0s(x):
    out=[]; n=1024; hop=320
    for i in range(0,len(x)-n,hop):
        f=x[i:i+n]; 
        if np.sqrt(np.mean(f*f))<0.02: continue
        f=f-f.mean(); ac=np.correlate(f,f,'full')[n-1:]
        lo,hi=int(SR/400),int(SR/75); k=lo+np.argmax(ac[lo:hi])
        if ac[k]>0.45*ac[0]: out.append(SR/k)
    return np.array(out)
for label,files in [("claudia",sorted(glob.glob("live/assets/voice/claudia/*.opus"))),("sara",sorted(glob.glob("live/assets/voice/sara/*.opus"))[:30])]:
    x=np.concatenate([dec(f) for f in files]); x=x/max(1e-6,np.abs(x).max())
    f=f0s(x); print(label, len(files),"clips  median F0 %.0f Hz  p10 %.0f p90 %.0f"%(np.median(f),np.percentile(f,10),np.percentile(f,90)))
for p in sys.argv[1:]:
    x=dec(p,60,240); x=x/max(1e-6,np.abs(x).max()); f=f0s(x)
    print(p.split('/')[-1],"median F0 %.0f Hz  p10 %.0f p90 %.0f"%(np.median(f),np.percentile(f,10),np.percentile(f,90)))
