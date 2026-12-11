((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={BK:function BK(d,e){this.a=d
this.b=e},
tY(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.yj(j,l)
if(w==null)w=B.ls(j,l)}else w=f
return new A.Ww(e,d,k,x,w,g,i,v,v)},
Go:function Go(d,e){this.a=d
this.b=e},
Jp:function Jp(d,e){this.a=d
this.b=e},
Ww:function Ww(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
aA3:function aA3(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.he$=d
_.cW$=e
_.c=_.a=null},
bwi:function bwi(){},
bwj:function bwj(){},
bwk:function bwk(){},
bwl:function bwl(){},
bwm:function bwm(){},
bwn:function bwn(){},
bwo:function bwo(){},
bwp:function bwp(){},
cLn(){var x=new Float64Array(4)
x[3]=1
return new A.Aq(x)},
Aq:function Aq(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[77],A)
A.BK.prototype={
jE(d){return B.w7(this.a,this.b,d)}}
A.Go.prototype={
jE(d){var x=B.qE(this.a,this.b,d)
x.toString
return x}}
A.Jp.prototype={
jE(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hJ(new Float64Array(3)),a3=new B.hJ(new Float64Array(3)),a4=A.cLn(),a5=A.cLn(),a6=new B.hJ(new Float64Array(3)),a7=new B.hJ(new Float64Array(3))
this.a.ao9(a2,a4,a6)
this.b.ao9(a3,a5,a7)
x=1-a8
w=a2.u9(x).aj(0,a3.u9(a8))
v=a4.u9(x).aj(0,a5.u9(a8))
u=new Float64Array(4)
t=new A.Aq(u)
t.ed(v)
t.Kd(0)
s=a6.u9(x).aj(0,a7.u9(a8))
x=new Float64Array(16)
v=new B.c0(x)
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
A.Ww.prototype={
U(){return new A.aA3(null,null)},
ga4(){return this.r}}
A.aA3.prototype={
r9(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.bwi()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.bwj()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.bwk()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.bwl()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.bwm()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.bwn()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.bwo()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.bwp()))},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gjM(),n=q.CW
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
A.Aq.prototype={
ed(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
aAQ(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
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
Kd(d){var x,w,v,u=Math.sqrt(this.gK2())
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
gK2(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gA(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
u9(d){var x=new Float64Array(4),w=new A.Aq(x)
w.ed(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aT(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gbrh(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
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
return new A.Aq(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Aq){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.bc(this.a)},
aj(d,e){var x,w=new Float64Array(4),v=new A.Aq(w)
v.ed(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aG(d,e){var x,w=new Float64Array(4),v=new A.Aq(w)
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
var z=a.updateTypes(["BK(@)","Go(@)","Jp(@)"])
A.bwi.prototype={
$1(d){return new A.BK(y.k.a(d),null)},
$S:z+0}
A.bwj.prototype={
$1(d){return new B.wD(y.m.a(d),null)},
$S:197}
A.bwk.prototype={
$1(d){return new B.zf(y.r.a(d),null)},
$S:455}
A.bwl.prototype={
$1(d){return new B.zf(y.r.a(d),null)},
$S:455}
A.bwm.prototype={
$1(d){return new A.Go(y.a.a(d),null)},
$S:z+1}
A.bwn.prototype={
$1(d){return new B.wD(y.m.a(d),null)},
$S:197}
A.bwo.prototype={
$1(d){return new A.Jp(y.E.a(d),null)},
$S:z+2}
A.bwp.prototype={
$1(d){return new A.BK(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.b8,[A.BK,A.Go,A.Jp])
w(A.Ww,B.Q0)
w(A.aA3,B.BN)
x(B.e_,[A.bwi,A.bwj,A.bwk,A.bwl,A.bwm,A.bwn,A.bwo,A.bwp])
w(A.Aq,B.v)})()
B.e2(b.typeUniverse,JSON.parse('{"BK":{"b8":["o7?"],"bA":["o7?"],"b8.T":"o7?","bA.T":"o7?"},"Go":{"b8":["af"],"bA":["af"],"b8.T":"af","bA.T":"af"},"Jp":{"b8":["c0"],"bA":["c0"],"b8.T":"c0","bA.T":"c0"},"Ww":{"W":[],"o":[]},"aA3":{"a7":["Ww"]}}'))
var y=(function rtii(){var x=B.S
return{k:x("o7"),a:x("af"),r:x("rS"),m:x("fS"),E:x("c0"),b:x("BK?"),e:x("Go?"),d:x("zf?"),f:x("wD?"),w:x("Jp?")}})()};
(a=>{a["BsCFy9s9vvZG9BpI5Hl+6oFkWDw="]=a.current})($__dart_deferred_initializers__);