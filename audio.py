from pathlib import Path
Path('sounds').mkdir(exist_ok=True)
import random,wave,array,zipfile,glob
from math import *
random.seed(43)
R=44100
def buf(d):return [0.]*int(R*d)
def add(a,b,t,g=1):
 for i,x in enumerate(b[:len(a)-int(t*R)]):a[int(t*R)+i]+=x*g
def write(p,a):
 m=max(map(abs,a))
 with wave.open(p+'.wav','wb') as w:
  w.setparams((1,2,R,0,'NONE','NONE'))
  w.writeframes(array.array('h',[int(27500*x/m*min(1,(len(a)-i)/500)) for i,x in enumerate(a)]).tobytes())
def hit(k):
 a=buf(.8)
 n=l=0
 for i in range(len(a)):
  t=i/R
  n+=.32*(random.uniform(-1,1)-n)
  l+=.055*(n-l)
  p=tau*((58-13*k)*t+4*(1-exp(-t*48)))
  a[i]=min(1,t*900)*tanh(1.6*sin(p)*exp(-t*(23-k*9))+3*n*exp(-t*85)+6*l*exp(-t*24)+.45*sin(2.17*p)*exp(-33*t))
 return a
s=buf(.24)
n=l=0
for i in range(len(s)):
 t=i/len(s)
 n+=(.03+.13*t)*(random.uniform(-1,1)-n)
 l+=.025*(n-l)
 s[i]=(n-l)*sin(pi*t)**3*t*2
def bell(notes,d):
 a=buf(d)
 for start,f,g in notes:
  for i in range(int(start*R),len(a)):
   t=i/R-start
   p=tau*f*t
   a[i]+=g*min(1,t*250)*exp(-4*t)*(sin(p)+.45*sin(1.003*p)+exp(-8*t)*(.32*sin(2.01*p)+.24*sin(4.18*p)))
 for dt,g in [(.071,.17),(.137,.11),(.214,.09)]:add(a,a[:],dt,g)
 return a
h=hit(0)
c=hit(1)
add(c,h,.044,.48)
r=bell([(0,1174,.6),(.094,1760,.48),(.18,2349,.24)],1.2)
u=bell([(i*.103,f,.5) for i,f in enumerate([293.66,440,587.33,698.46,880,1174.66])]+[(.515,146.83,.6),(.515,440,.35)],2.3)
for name,a in zip(['Schwung','Treffer','Krit','Frostring','Aufstieg'],[s,h,c,r,u]):write('sounds/'+name,a)
