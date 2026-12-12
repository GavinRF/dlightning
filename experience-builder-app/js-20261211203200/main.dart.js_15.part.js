((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={BP:function BP(d,e){this.a=d
this.b=e},
u2(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.yl(j,l)
if(w==null)w=B.lu(j,l)}else w=f
return new A.WH(e,d,k,x,w,g,i,v,v)},
Gv:function Gv(d,e){this.a=d
this.b=e},
Jw:function Jw(d,e){this.a=d
this.b=e},
WH:function WH(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
aAg:function aAg(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.hf$=d
_.cW$=e
_.c=_.a=null},
bwv:function bwv(){},
bww:function bww(){},
bwx:function bwx(){},
bwy:function bwy(){},
bwz:function bwz(){},
bwA:function bwA(){},
bwB:function bwB(){},
bwC:function bwC(){},
cLE(){var x=new Float64Array(4)
x[3]=1
return new A.Av(x)},
Av:function Av(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[78],A)
A.BP.prototype={
jE(d){return B.wa(this.a,this.b,d)}}
A.Gv.prototype={
jE(d){var x=B.qH(this.a,this.b,d)
x.toString
return x}}
A.Jw.prototype={
jE(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hK(new Float64Array(3)),a3=new B.hK(new Float64Array(3)),a4=A.cLE(),a5=A.cLE(),a6=new B.hK(new Float64Array(3)),a7=new B.hK(new Float64Array(3))
this.a.aom(a2,a4,a6)
this.b.aom(a3,a5,a7)
x=1-a8
w=a2.uc(x).aj(0,a3.uc(a8))
v=a4.uc(x).aj(0,a5.uc(a8))
u=new Float64Array(4)
t=new A.Av(u)
t.ed(v)
t.Kj(0)
s=a6.uc(x).aj(0,a7.uc(a8))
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
v.jZ(x[0],x[1],x[2],1)
return v}}
A.WH.prototype={
T(){return new A.aAg(null,null)},
ga5(){return this.r}}
A.aAg.prototype={
rb(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.bwv()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.bww()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.bwx()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.bwy()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.bwz()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.bwA()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.bwB()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.bwC()))},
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
A.Av.prototype={
ed(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
aB3(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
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
Kj(d){var x,w,v,u=Math.sqrt(this.gK8())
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
gK8(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gA(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
uc(d){var x=new Float64Array(4),w=new A.Av(x)
w.ed(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aT(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gbrN(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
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
return new A.Av(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Av){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.bb(this.a)},
aj(d,e){var x,w=new Float64Array(4),v=new A.Av(w)
v.ed(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aG(d,e){var x,w=new Float64Array(4),v=new A.Av(w)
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
var z=a.updateTypes(["BP(@)","Gv(@)","Jw(@)"])
A.bwv.prototype={
$1(d){return new A.BP(y.k.a(d),null)},
$S:z+0}
A.bww.prototype={
$1(d){return new B.wF(y.m.a(d),null)},
$S:198}
A.bwx.prototype={
$1(d){return new B.zj(y.r.a(d),null)},
$S:457}
A.bwy.prototype={
$1(d){return new B.zj(y.r.a(d),null)},
$S:457}
A.bwz.prototype={
$1(d){return new A.Gv(y.a.a(d),null)},
$S:z+1}
A.bwA.prototype={
$1(d){return new B.wF(y.m.a(d),null)},
$S:198}
A.bwB.prototype={
$1(d){return new A.Jw(y.E.a(d),null)},
$S:z+2}
A.bwC.prototype={
$1(d){return new A.BP(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.b9,[A.BP,A.Gv,A.Jw])
w(A.WH,B.Q6)
w(A.aAg,B.z_)
x(B.dX,[A.bwv,A.bww,A.bwx,A.bwy,A.bwz,A.bwA,A.bwB,A.bwC])
w(A.Av,B.v)})()
B.e5(b.typeUniverse,JSON.parse('{"BP":{"b9":["oa?"],"bE":["oa?"],"b9.T":"oa?","bE.T":"oa?"},"Gv":{"b9":["af"],"bE":["af"],"b9.T":"af","bE.T":"af"},"Jw":{"b9":["c1"],"bE":["c1"],"b9.T":"c1","bE.T":"c1"},"WH":{"V":[],"o":[]},"aAg":{"a7":["WH"]}}'))
var y=(function rtii(){var x=B.S
return{k:x("oa"),a:x("af"),r:x("rX"),m:x("fT"),E:x("c1"),b:x("BP?"),e:x("Gv?"),d:x("zj?"),f:x("wF?"),w:x("Jw?")}})()};
(a=>{a["0LLEzOIT+5S43EV16+Hd5S5Ljhc="]=a.current})($__dart_deferred_initializers__);