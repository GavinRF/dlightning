/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={BO:function BO(d,e){this.a=d
this.b=e},
u3(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.yo(j,l)
if(w==null)w=B.ly(j,l)}else w=f
return new A.WO(e,d,k,x,w,g,i,v,v)},
Gu:function Gu(d,e){this.a=d
this.b=e},
Jz:function Jz(d,e){this.a=d
this.b=e},
WO:function WO(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
aAs:function aAs(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.h3$=d
_.cP$=e
_.c=_.a=null},
bwW:function bwW(){},
bwX:function bwX(){},
bwY:function bwY(){},
bwZ:function bwZ(){},
bx_:function bx_(){},
bx0:function bx0(){},
bx1:function bx1(){},
bx2:function bx2(){},
cM1(){var x=new Float64Array(4)
x[3]=1
return new A.At(x)},
At:function At(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[76],A)
A.BO.prototype={
jF(d){return B.wc(this.a,this.b,d)}}
A.Gu.prototype={
jF(d){var x=B.qI(this.a,this.b,d)
x.toString
return x}}
A.Jz.prototype={
jF(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hL(new Float64Array(3)),a3=new B.hL(new Float64Array(3)),a4=A.cM1(),a5=A.cM1(),a6=new B.hL(new Float64Array(3)),a7=new B.hL(new Float64Array(3))
this.a.aoA(a2,a4,a6)
this.b.aoA(a3,a5,a7)
x=1-a8
w=a2.ue(x).aj(0,a3.ue(a8))
v=a4.ue(x).aj(0,a5.ue(a8))
u=new Float64Array(4)
t=new A.At(u)
t.ed(v)
t.Kn(0)
s=a6.ue(x).aj(0,a7.ue(a8))
x=new Float64Array(16)
v=new B.c1(x)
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
v.k_(x[0],x[1],x[2],1)
return v}}
A.WO.prototype={
T(){return new A.aAs(null,null)},
ga4(){return this.r}}
A.aAs.prototype={
rd(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.bwW()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.bwX()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.bwY()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.bwZ()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.bx_()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.bx0()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.bx1()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.bx2()))},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gjN(),n=q.CW
n=n==null?p:n.aV(0,o.gp(0))
x=q.cx
x=x==null?p:x.aV(0,o.gp(0))
w=q.cy
w=w==null?p:w.aV(0,o.gp(0))
v=q.db
v=v==null?p:v.aV(0,o.gp(0))
u=q.dx
u=u==null?p:u.aV(0,o.gp(0))
t=q.dy
t=t==null?p:t.aV(0,o.gp(0))
s=q.fr
s=s==null?p:s.aV(0,o.gp(0))
r=q.fx
r=r==null?p:r.aV(0,o.gp(0))
return B.N(n,q.a.r,C.w,p,u,w,v,p,p,t,x,s,r,p)}}
A.At.prototype={
ed(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
aBh(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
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
Kn(d){var x,w,v,u=Math.sqrt(this.gKc())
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
gKc(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gA(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
ue(d){var x=new Float64Array(4),w=new A.At(x)
w.ed(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aT(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gbs3(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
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
return new A.At(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.At){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.bd(this.a)},
aj(d,e){var x,w=new Float64Array(4),v=new A.At(w)
v.ed(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aG(d,e){var x,w=new Float64Array(4),v=new A.At(w)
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
return B.A(x[0])+", "+B.A(x[1])+", "+B.A(x[2])+" @ "+B.A(x[3])}}
var z=a.updateTypes(["BO(@)","Gu(@)","Jz(@)"])
A.bwW.prototype={
$1(d){return new A.BO(y.k.a(d),null)},
$S:z+0}
A.bwX.prototype={
$1(d){return new B.wH(y.m.a(d),null)},
$S:281}
A.bwY.prototype={
$1(d){return new B.zi(y.r.a(d),null)},
$S:361}
A.bwZ.prototype={
$1(d){return new B.zi(y.r.a(d),null)},
$S:361}
A.bx_.prototype={
$1(d){return new A.Gu(y.a.a(d),null)},
$S:z+1}
A.bx0.prototype={
$1(d){return new B.wH(y.m.a(d),null)},
$S:281}
A.bx1.prototype={
$1(d){return new A.Jz(y.E.a(d),null)},
$S:z+2}
A.bx2.prototype={
$1(d){return new A.BO(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.b8,[A.BO,A.Gu,A.Jz])
w(A.WO,B.Q8)
w(A.aAs,B.z_)
x(B.dX,[A.bwW,A.bwX,A.bwY,A.bwZ,A.bx_,A.bx0,A.bx1,A.bx2])
w(A.At,B.v)})()
B.e3(b.typeUniverse,JSON.parse('{"BO":{"b8":["oa?"],"bE":["oa?"],"b8.T":"oa?","bE.T":"oa?"},"Gu":{"b8":["af"],"bE":["af"],"b8.T":"af","bE.T":"af"},"Jz":{"b8":["c1"],"bE":["c1"],"b8.T":"c1","bE.T":"c1"},"WO":{"V":[],"o":[]},"aAs":{"a7":["WO"]}}'))
var y=(function rtii(){var x=B.S
return{k:x("oa"),a:x("af"),r:x("rY"),m:x("fV"),E:x("c1"),b:x("BO?"),e:x("Gu?"),d:x("zi?"),f:x("wH?"),w:x("Jz?")}})()};
(a=>{a["LCUNgimwUV5kQo5laybYW3C6oFg="]=a.current})($__dart_deferred_initializers__);