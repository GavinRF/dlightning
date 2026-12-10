((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={Bm:function Bm(d,e){this.a=d
this.b=e},
tI(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.y_(j,l)
if(w==null)w=B.lk(j,l)}else w=f
return new A.VU(e,d,k,x,w,g,i,v,v)},
G5:function G5(d,e){this.a=d
this.b=e},
J1:function J1(d,e){this.a=d
this.b=e},
VU:function VU(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
ayY:function ayY(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.hi$=d
_.cV$=e
_.c=_.a=null},
bua:function bua(){},
bub:function bub(){},
buc:function buc(){},
bud:function bud(){},
bue:function bue(){},
buf:function buf(){},
bug:function bug(){},
buh:function buh(){},
cIu(){var x=new Float64Array(4)
x[3]=1
return new A.A_(x)},
A_:function A_(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[74],A)
A.Bm.prototype={
jB(d){return B.vP(this.a,this.b,d)}}
A.G5.prototype={
jB(d){var x=B.qs(this.a,this.b,d)
x.toString
return x}}
A.J1.prototype={
jB(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hF(new Float64Array(3)),a3=new B.hF(new Float64Array(3)),a4=A.cIu(),a5=A.cIu(),a6=new B.hF(new Float64Array(3)),a7=new B.hF(new Float64Array(3))
this.a.amR(a2,a4,a6)
this.b.amR(a3,a5,a7)
x=1-a8
w=a2.u_(x).aj(0,a3.u_(a8))
v=a4.u_(x).aj(0,a5.u_(a8))
u=new Float64Array(4)
t=new A.A_(u)
t.ed(v)
t.JQ(0)
s=a6.u_(x).aj(0,a7.u_(a8))
x=new Float64Array(16)
v=new B.c_(x)
r=u[0]
q=u[1]
p=u[2]
o=u[3]
n=r+r
m=q+q
l=p+p
k=r*n
j=r*m
i=r*l
h=q*m
g=q*l
f=p*l
e=o*n
d=o*m
a0=o*l
a1=w.a
x[0]=1-(h+f)
x[1]=j+a0
x[2]=i-d
x[3]=0
x[4]=j-a0
x[5]=1-(k+f)
x[6]=g+e
x[7]=0
x[8]=i+d
x[9]=g-e
x[10]=1-(k+h)
x[11]=0
x[12]=a1[0]
x[13]=a1[1]
x[14]=a1[2]
x[15]=1
x=s.a
v.jW(x[0],x[1],x[2],1)
return v}}
A.VU.prototype={
U(){return new A.ayY(null,null)},
ga5(){return this.r}}
A.ayY.prototype={
ts(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.bua()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.bub()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.buc()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.bud()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.bue()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.buf()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.bug()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.buh()))},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gjZ(),n=q.CW
n=n==null?p:n.aV(0,o.gt(0))
x=q.cx
x=x==null?p:x.aV(0,o.gt(0))
w=q.cy
w=w==null?p:w.aV(0,o.gt(0))
v=q.db
v=v==null?p:v.aV(0,o.gt(0))
u=q.dx
u=u==null?p:u.aV(0,o.gt(0))
t=q.dy
t=t==null?p:t.aV(0,o.gt(0))
s=q.fr
s=s==null?p:s.aV(0,o.gt(0))
r=q.fx
r=r==null?p:r.aV(0,o.gt(0))
return B.M(n,q.a.r,C.w,p,u,w,v,p,p,t,x,s,r,p)}}
A.A_.prototype={
ed(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
azp(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
if(o>0){x=Math.sqrt(o+1)
r=this.a
r.$flags&2&&B.I(r)
r[3]=x*0.5
x=0.5/x
r[0]=(s[5]-s[7])*x
r[1]=(s[6]-s[2])*x
r[2]=(s[1]-s[3])*x}else{if(r<q)w=q<p?2:1
else w=r<p?2:0
v=(w+1)%3
u=(w+2)%3
r=w*3
q=v*3
p=u*3
x=Math.sqrt(s[r+w]-s[q+v]-s[p+u]+1)
t=this.a
t.$flags&2&&B.I(t)
t[w]=x*0.5
x=0.5/x
t[3]=(s[q+u]-s[p+v])*x
t[v]=(s[r+v]+s[q+w])*x
t[u]=(s[r+u]+s[p+w])*x}},
JQ(d){var x,w,v,u=Math.sqrt(this.gJE())
if(u===0)return 0
x=1/u
w=this.a
v=w[0]
w.$flags&2&&B.I(w)
w[0]=v*x
w[1]=w[1]*x
w[2]=w[2]*x
w[3]=w[3]*x
return u},
gJE(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gA(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
u_(d){var x=new Float64Array(4),w=new A.A_(x)
w.ed(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aT(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gbp8(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
h=C.k.aT(g,a4)
x=C.k.aT(d,a1)
w=C.k.aT(e,a2)
v=C.k.aT(f,a3)
u=C.k.aT(g,a3)
t=C.k.aT(e,a1)
s=C.k.aT(f,a4)
r=C.k.aT(d,a2)
q=C.k.aT(g,a2)
p=C.k.aT(f,a1)
o=C.k.aT(d,a3)
n=C.k.aT(e,a4)
m=C.k.aT(g,a1)
l=C.k.aT(d,a4)
k=C.k.aT(e,a3)
j=C.k.aT(f,a2)
i=new Float64Array(4)
i[0]=h+x+w-v
i[1]=u+t+s-r
i[2]=q+p+o-n
i[3]=m-l-k-j
return new A.A_(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.A_){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.bd(this.a)},
aj(d,e){var x,w=new Float64Array(4),v=new A.A_(w)
v.ed(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aD(d,e){var x,w=new Float64Array(4),v=new A.A_(w)
v.ed(this)
x=e.a
w[0]=w[0]-x[0]
w[1]=w[1]-x[1]
w[2]=w[2]-x[2]
w[3]=w[3]-x[3]
return v},
h(d,e){return this.a[e]},
m(d,e,f){var x=this.a
x.$flags&2&&B.I(x)
x[e]=f},
j(d){var x=this.a
return B.C(x[0])+", "+B.C(x[1])+", "+B.C(x[2])+" @ "+B.C(x[3])}}
var z=a.updateTypes(["Bm(@)","G5(@)","J1(@)"])
A.bua.prototype={
$1(d){return new A.Bm(y.k.a(d),null)},
$S:z+0}
A.bub.prototype={
$1(d){return new B.wl(y.m.a(d),null)},
$S:198}
A.buc.prototype={
$1(d){return new B.yN(y.r.a(d),null)},
$S:437}
A.bud.prototype={
$1(d){return new B.yN(y.r.a(d),null)},
$S:437}
A.bue.prototype={
$1(d){return new A.G5(y.a.a(d),null)},
$S:z+1}
A.buf.prototype={
$1(d){return new B.wl(y.m.a(d),null)},
$S:198}
A.bug.prototype={
$1(d){return new A.J1(y.E.a(d),null)},
$S:z+2}
A.buh.prototype={
$1(d){return new A.Bm(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.ba,[A.Bm,A.G5,A.J1])
w(A.VU,B.Py)
w(A.ayY,B.Bp)
x(B.e_,[A.bua,A.bub,A.buc,A.bud,A.bue,A.buf,A.bug,A.buh])
w(A.A_,B.w)})()
B.e2(b.typeUniverse,JSON.parse('{"Bm":{"ba":["o5?"],"bA":["o5?"],"ba.T":"o5?","bA.T":"o5?"},"G5":{"ba":["af"],"bA":["af"],"ba.T":"af","bA.T":"af"},"J1":{"ba":["c_"],"bA":["c_"],"ba.T":"c_","bA.T":"c_"},"VU":{"W":[],"o":[]},"ayY":{"a5":["VU"]}}'))
var y=(function rtii(){var x=B.T
return{k:x("o5"),a:x("af"),r:x("rB"),m:x("fK"),E:x("c_"),b:x("Bm?"),e:x("G5?"),d:x("yN?"),f:x("wl?"),w:x("J1?")}})()};
(a=>{a["q9vsR1Aj3S4NX3xwKuXlyNMB+9s="]=a.current})($__dart_deferred_initializers__);