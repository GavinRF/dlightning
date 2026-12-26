/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={C9:function C9(d,e){this.a=d
this.b=e},
ur(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.yN(j,l)
if(w==null)w=B.lL(j,l)}else w=f
return new A.Xt(e,d,k,x,w,g,i,v,v)},
GS:function GS(d,e){this.a=d
this.b=e},
JV:function JV(d,e){this.a=d
this.b=e},
Xt:function Xt(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
aBG:function aBG(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.h7$=d
_.cO$=e
_.c=_.a=null},
byI:function byI(){},
byJ:function byJ(){},
byK:function byK(){},
byL:function byL(){},
byM:function byM(){},
byN:function byN(){},
byO:function byO(){},
byP:function byP(){},
cQ8(){var x=new Float64Array(4)
x[3]=1
return new A.AN(x)},
AN:function AN(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[89],A)
A.C9.prototype={
jG(d){return B.wE(this.a,this.b,d)}}
A.GS.prototype={
jG(d){var x=B.qW(this.a,this.b,d)
x.toString
return x}}
A.JV.prototype={
jG(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hy(new Float64Array(3)),a3=new B.hy(new Float64Array(3)),a4=A.cQ8(),a5=A.cQ8(),a6=new B.hy(new Float64Array(3)),a7=new B.hy(new Float64Array(3))
this.a.apR(a2,a4,a6)
this.b.apR(a3,a5,a7)
x=1-a8
w=a2.ux(x).ag(0,a3.ux(a8))
v=a4.ux(x).ag(0,a5.ux(a8))
u=new Float64Array(4)
t=new A.AN(u)
t.eb(v)
t.KU(0)
s=a6.ux(x).ag(0,a7.ux(a8))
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
v.k5(x[0],x[1],x[2],1)
return v}}
A.Xt.prototype={
T(){return new A.aBG(null,null)},
ga6(){return this.r}}
A.aBG.prototype={
rq(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.byI()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.byJ()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.byK()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.byL()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.byM()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.byN()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.byO()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.byP()))},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gjP(),n=q.CW
n=n==null?p:n.aW(0,o.gp(0))
x=q.cx
x=x==null?p:x.aW(0,o.gp(0))
w=q.cy
w=w==null?p:w.aW(0,o.gp(0))
v=q.db
v=v==null?p:v.aW(0,o.gp(0))
u=q.dx
u=u==null?p:u.aW(0,o.gp(0))
t=q.dy
t=t==null?p:t.aW(0,o.gp(0))
s=q.fr
s=s==null?p:s.aW(0,o.gp(0))
r=q.fx
r=r==null?p:r.aW(0,o.gp(0))
return B.N(n,q.a.r,C.v,p,u,w,v,p,p,t,x,s,r,p)}}
A.AN.prototype={
eb(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.J(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
aCm(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
if(o>0){x=Math.sqrt(o+1)
r=this.a
r.$flags&2&&B.J(r)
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
t.$flags&2&&B.J(t)
t[w]=x*0.5
x=0.5/x
t[3]=(s[q+u]-s[p+v])*x
t[v]=(s[r+v]+s[q+w])*x
t[u]=(s[r+u]+s[p+w])*x}},
KU(d){var x,w,v,u=Math.sqrt(this.gKJ())
if(u===0)return 0
x=1/u
w=this.a
v=w[0]
w.$flags&2&&B.J(w)
w[0]=v*x
w[1]=w[1]*x
w[2]=w[2]*x
w[3]=w[3]*x
return u},
gKJ(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gB(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
C(d,e){var x=e.a,w=this.a,v=w[0],u=x[0]
w.$flags&2&&B.J(w)
w[0]=v+u
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]},
ux(d){var x=new Float64Array(4),w=new A.AN(x)
w.eb(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aS(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gbtS(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
h=C.j.aS(g,a4)
x=C.j.aS(d,a1)
w=C.j.aS(e,a2)
v=C.j.aS(f,a3)
u=C.j.aS(g,a3)
t=C.j.aS(e,a1)
s=C.j.aS(f,a4)
r=C.j.aS(d,a2)
q=C.j.aS(g,a2)
p=C.j.aS(f,a1)
o=C.j.aS(d,a3)
n=C.j.aS(e,a4)
m=C.j.aS(g,a1)
l=C.j.aS(d,a4)
k=C.j.aS(e,a3)
j=C.j.aS(f,a2)
i=new Float64Array(4)
i[0]=h+x+w-v
i[1]=u+t+s-r
i[2]=q+p+o-n
i[3]=m-l-k-j
return new A.AN(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.AN){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gv(d){return B.be(this.a)},
ag(d,e){var x=new A.AN(new Float64Array(4))
x.eb(this)
x.C(0,e)
return x},
aH(d,e){var x,w=new Float64Array(4),v=new A.AN(w)
v.eb(this)
x=e.a
w[0]=w[0]-x[0]
w[1]=w[1]-x[1]
w[2]=w[2]-x[2]
w[3]=w[3]-x[3]
return v},
h(d,e){return this.a[e]},
m(d,e,f){var x=this.a
x.$flags&2&&B.J(x)
x[e]=f},
k(d){var x=this.a
return B.A(x[0])+", "+B.A(x[1])+", "+B.A(x[2])+" @ "+B.A(x[3])}}
var z=a.updateTypes(["C9(@)","GS(@)","JV(@)"])
A.byI.prototype={
$1(d){return new A.C9(y.k.a(d),null)},
$S:z+0}
A.byJ.prototype={
$1(d){return new B.x9(y.m.a(d),null)},
$S:200}
A.byK.prototype={
$1(d){return new B.zG(y.r.a(d),null)},
$S:468}
A.byL.prototype={
$1(d){return new B.zG(y.r.a(d),null)},
$S:468}
A.byM.prototype={
$1(d){return new A.GS(y.a.a(d),null)},
$S:z+1}
A.byN.prototype={
$1(d){return new B.x9(y.m.a(d),null)},
$S:200}
A.byO.prototype={
$1(d){return new A.JV(y.E.a(d),null)},
$S:z+2}
A.byP.prototype={
$1(d){return new A.C9(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.b9,[A.C9,A.GS,A.JV])
w(A.Xt,B.QJ)
w(A.aBG,B.zn)
x(B.dI,[A.byI,A.byJ,A.byK,A.byL,A.byM,A.byN,A.byO,A.byP])
w(A.AN,B.v)})()
B.dM(b.typeUniverse,JSON.parse('{"C9":{"b9":["oo?"],"bE":["oo?"],"b9.T":"oo?","bE.T":"oo?"},"GS":{"b9":["af"],"bE":["af"],"b9.T":"af","bE.T":"af"},"JV":{"b9":["c_"],"bE":["c_"],"b9.T":"c_","bE.T":"c_"},"Xt":{"T":[],"j":[]},"aBG":{"a4":["Xt"]}}'))
var y=(function rtii(){var x=B.Q
return{k:x("oo"),a:x("af"),r:x("tb"),m:x("fW"),E:x("c_"),b:x("C9?"),e:x("GS?"),d:x("zG?"),f:x("x9?"),w:x("JV?")}})()};
(a=>{a["kNMEnfX1h0ZHcyls+5utwSQZQG8="]=a.current})($__dart_deferred_initializers__);