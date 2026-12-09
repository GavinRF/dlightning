((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={Bl:function Bl(d,e){this.a=d
this.b=e},
tN(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.y0(j,l)
if(w==null)w=B.lr(j,l)}else w=f
return new A.VZ(e,d,k,x,w,g,i,v,v)},
G4:function G4(d,e){this.a=d
this.b=e},
J0:function J0(d,e){this.a=d
this.b=e},
VZ:function VZ(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
ayV:function ayV(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.hk$=d
_.cX$=e
_.c=_.a=null},
bu6:function bu6(){},
bu7:function bu7(){},
bu8:function bu8(){},
bu9:function bu9(){},
bua:function bua(){},
bub:function bub(){},
buc:function buc(){},
bud:function bud(){},
cKO(){var x=new Float64Array(4)
x[3]=1
return new A.A1(x)},
A1:function A1(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[75],A)
A.Bl.prototype={
jC(d){return B.vS(this.a,this.b,d)}}
A.G4.prototype={
jC(d){var x=B.qx(this.a,this.b,d)
x.toString
return x}}
A.J0.prototype={
jC(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hI(new Float64Array(3)),a3=new B.hI(new Float64Array(3)),a4=A.cKO(),a5=A.cKO(),a6=new B.hI(new Float64Array(3)),a7=new B.hI(new Float64Array(3))
this.a.amL(a2,a4,a6)
this.b.amL(a3,a5,a7)
x=1-a8
w=a2.u0(x).ak(0,a3.u0(a8))
v=a4.u0(x).ak(0,a5.u0(a8))
u=new Float64Array(4)
t=new A.A1(u)
t.ed(v)
t.JR(0)
s=a6.u0(x).ak(0,a7.u0(a8))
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
v.jX(x[0],x[1],x[2],1)
return v}}
A.VZ.prototype={
V(){return new A.ayV(null,null)},
ga8(){return this.r}}
A.ayV.prototype={
tt(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.bu6()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.bu7()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.bu8()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.bu9()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.bua()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.bub()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.buc()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.bud()))},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gk_(),n=q.CW
n=n==null?p:n.aW(0,o.gt(0))
x=q.cx
x=x==null?p:x.aW(0,o.gt(0))
w=q.cy
w=w==null?p:w.aW(0,o.gt(0))
v=q.db
v=v==null?p:v.aW(0,o.gt(0))
u=q.dx
u=u==null?p:u.aW(0,o.gt(0))
t=q.dy
t=t==null?p:t.aW(0,o.gt(0))
s=q.fr
s=s==null?p:s.aW(0,o.gt(0))
r=q.fx
r=r==null?p:r.aW(0,o.gt(0))
return B.M(n,q.a.r,C.w,p,u,w,v,p,p,t,x,s,r,p)}}
A.A1.prototype={
ed(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
ayQ(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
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
JR(d){var x,w,v,u=Math.sqrt(this.gJF())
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
gJF(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gA(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
u0(d){var x=new Float64Array(4),w=new A.A1(x)
w.ed(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aU(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gboF(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
h=C.k.aU(g,a4)
x=C.k.aU(d,a1)
w=C.k.aU(e,a2)
v=C.k.aU(f,a3)
u=C.k.aU(g,a3)
t=C.k.aU(e,a1)
s=C.k.aU(f,a4)
r=C.k.aU(d,a2)
q=C.k.aU(g,a2)
p=C.k.aU(f,a1)
o=C.k.aU(d,a3)
n=C.k.aU(e,a4)
m=C.k.aU(g,a1)
l=C.k.aU(d,a4)
k=C.k.aU(e,a3)
j=C.k.aU(f,a2)
i=new Float64Array(4)
i[0]=h+x+w-v
i[1]=u+t+s-r
i[2]=q+p+o-n
i[3]=m-l-k-j
return new A.A1(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.A1){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.be(this.a)},
ak(d,e){var x,w=new Float64Array(4),v=new A.A1(w)
v.ed(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aE(d,e){var x,w=new Float64Array(4),v=new A.A1(w)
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
return B.D(x[0])+", "+B.D(x[1])+", "+B.D(x[2])+" @ "+B.D(x[3])}}
var z=a.updateTypes(["Bl(@)","G4(@)","J0(@)"])
A.bu6.prototype={
$1(d){return new A.Bl(y.k.a(d),null)},
$S:z+0}
A.bu7.prototype={
$1(d){return new B.wo(y.m.a(d),null)},
$S:272}
A.bu8.prototype={
$1(d){return new B.yO(y.r.a(d),null)},
$S:442}
A.bu9.prototype={
$1(d){return new B.yO(y.r.a(d),null)},
$S:442}
A.bua.prototype={
$1(d){return new A.G4(y.a.a(d),null)},
$S:z+1}
A.bub.prototype={
$1(d){return new B.wo(y.m.a(d),null)},
$S:272}
A.buc.prototype={
$1(d){return new A.J0(y.E.a(d),null)},
$S:z+2}
A.bud.prototype={
$1(d){return new A.Bl(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bc,[A.Bl,A.G4,A.J0])
w(A.VZ,B.Py)
w(A.ayV,B.Bo)
x(B.e_,[A.bu6,A.bu7,A.bu8,A.bu9,A.bua,A.bub,A.buc,A.bud])
w(A.A1,B.x)})()
B.e4(b.typeUniverse,JSON.parse('{"Bl":{"bc":["o8?"],"bC":["o8?"],"bc.T":"o8?","bC.T":"o8?"},"G4":{"bc":["ah"],"bC":["ah"],"bc.T":"ah","bC.T":"ah"},"J0":{"bc":["c1"],"bC":["c1"],"bc.T":"c1","bC.T":"c1"},"VZ":{"Y":[],"p":[]},"ayV":{"a9":["VZ"]}}'))
var y=(function rtii(){var x=B.U
return{k:x("o8"),a:x("ah"),r:x("rH"),m:x("fN"),E:x("c1"),b:x("Bl?"),e:x("G4?"),d:x("yO?"),f:x("wo?"),w:x("J0?")}})()};
(a=>{a["jQtt9DpRtWIu+GxflpS3HvWaJgo="]=a.current})($__dart_deferred_initializers__);