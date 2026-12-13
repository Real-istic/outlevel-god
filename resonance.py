import wave,math,random,struct
from pathlib import Path
random.seed(317)
sin,exp,pi=math.sin,math.exp,math.pi
def make(name,seconds):
 b=bytearray()
 lp=prev=0
 for i in range(round(44100*seconds)):
  t=i/44100
  n=random.uniform(-1,1)
  lp+=.095*(n-lp)
  if name=='Amboss':
   y=sum(sin(2*pi*f*t)*s*exp(-k*t) for f,s,k in [(481,.25,17),(854,.18,12),(1450,.13,11),(2380,.065,14),(3613,.07,21),(96,.4,27)])
   y+=.5*(n-prev)*exp(-125*t)+lp*exp(-40*t)
  elif name=='Sog':
   u=t/seconds
   y=sin(pi*u)**2*(lp*1.25+.24*sin(2*pi*(63*t+203*t*t))+.08*sin(2*pi*(207*t+486*t*t)))
  else:
   y=.78*sin(2*pi*(48*t+2.9*(1-exp(-42*t))))*exp(-13*t)+1.55*lp*exp(-19*t)+.42*n*exp(-70*t)
  b+=struct.pack('<h',int(30000*math.tanh(y)*min(1,(seconds-t)*100)))
  prev=n
 with wave.open(str(Path('sounds')/(name+'.wav')),'wb') as f:
  f.setparams((1,2,44100,0,'NONE',''));f.writeframes(b)
for name,length in [('Amboss',.52),('Sog',.53),('Wucht',.38)]:make(name,length)
