((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={Bj:function Bj(d,e){this.a=d
this.b=e},
nl(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.y0(j,l)
if(w==null)w=B.lx(j,l)}else w=f
return new A.VT(e,d,k,x,w,g,i,v,v)},
G3:function G3(d,e){this.a=d
this.b=e},
J_:function J_(d,e){this.a=d
this.b=e},
VT:function VT(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
ayI:function ayI(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.hl$=d
_.cX$=e
_.c=_.a=null},
btL:function btL(){},
btM:function btM(){},
btN:function btN(){},
btO:function btO(){},
btP:function btP(){},
btQ:function btQ(){},
btR:function btR(){},
btS:function btS(){},
cLB(){var x=new Float64Array(4)
x[3]=1
return new A.zX(x)},
zX:function zX(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[76],A)
A.Bj.prototype={
jC(d){return B.vM(this.a,this.b,d)}}
A.G3.prototype={
jC(d){var x=B.qy(this.a,this.b,d)
x.toString
return x}}
A.J_.prototype={
jC(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hH(new Float64Array(3)),a3=new B.hH(new Float64Array(3)),a4=A.cLB(),a5=A.cLB(),a6=new B.hH(new Float64Array(3)),a7=new B.hH(new Float64Array(3))
this.a.amw(a2,a4,a6)
this.b.amw(a3,a5,a7)
x=1-a8
w=a2.u1(x).aj(0,a3.u1(a8))
v=a4.u1(x).aj(0,a5.u1(a8))
u=new Float64Array(4)
t=new A.zX(u)
t.ed(v)
t.JK(0)
s=a6.u1(x).aj(0,a7.u1(a8))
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
A.VT.prototype={
W(){return new A.ayI(null,null)},
gaa(){return this.r}}
A.ayI.prototype={
tt(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.btL()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.btM()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.btN()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.btO()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.btP()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.btQ()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.btR()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.btS()))},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gk_(),n=q.CW
n=n==null?p:n.aX(0,o.gt(0))
x=q.cx
x=x==null?p:x.aX(0,o.gt(0))
w=q.cy
w=w==null?p:w.aX(0,o.gt(0))
v=q.db
v=v==null?p:v.aX(0,o.gt(0))
u=q.dx
u=u==null?p:u.aX(0,o.gt(0))
t=q.dy
t=t==null?p:t.aX(0,o.gt(0))
s=q.fr
s=s==null?p:s.aX(0,o.gt(0))
r=q.fx
r=r==null?p:r.aX(0,o.gt(0))
return B.M(n,q.a.r,C.w,p,u,w,v,p,p,t,x,s,r,p)}}
A.zX.prototype={
ed(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
ayL(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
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
JK(d){var x,w,v,u=Math.sqrt(this.gJy())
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
gJy(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gv(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
u1(d){var x=new Float64Array(4),w=new A.zX(x)
w.ed(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aT(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gboo(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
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
return new A.zX(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.zX){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.bd(this.a)},
aj(d,e){var x,w=new Float64Array(4),v=new A.zX(w)
v.ed(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aE(d,e){var x,w=new Float64Array(4),v=new A.zX(w)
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
var z=a.updateTypes(["Bj(@)","G3(@)","J_(@)"])
A.btL.prototype={
$1(d){return new A.Bj(y.k.a(d),null)},
$S:z+0}
A.btM.prototype={
$1(d){return new B.wi(y.m.a(d),null)},
$S:270}
A.btN.prototype={
$1(d){return new B.yH(y.r.a(d),null)},
$S:433}
A.btO.prototype={
$1(d){return new B.yH(y.r.a(d),null)},
$S:433}
A.btP.prototype={
$1(d){return new A.G3(y.a.a(d),null)},
$S:z+1}
A.btQ.prototype={
$1(d){return new B.wi(y.m.a(d),null)},
$S:270}
A.btR.prototype={
$1(d){return new A.J_(y.E.a(d),null)},
$S:z+2}
A.btS.prototype={
$1(d){return new A.Bj(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bc,[A.Bj,A.G3,A.J_])
w(A.VT,B.Py)
w(A.ayI,B.Bm)
x(B.e2,[A.btL,A.btM,A.btN,A.btO,A.btP,A.btQ,A.btR,A.btS])
w(A.zX,B.x)})()
B.e4(b.typeUniverse,JSON.parse('{"Bj":{"bc":["o6?"],"bC":["o6?"],"bc.T":"o6?","bC.T":"o6?"},"G3":{"bc":["ai"],"bC":["ai"],"bc.T":"ai","bC.T":"ai"},"J_":{"bc":["c1"],"bC":["c1"],"bc.T":"c1","bC.T":"c1"},"VT":{"a_":[],"p":[]},"ayI":{"aa":["VT"]}}'))
var y=(function rtii(){var x=B.T
return{k:x("o6"),a:x("ai"),r:x("rI"),m:x("fM"),E:x("c1"),b:x("Bj?"),e:x("G3?"),d:x("yH?"),f:x("wi?"),w:x("J_?")}})()};
(a=>{a["uuNdnOaN1MLdps/tzvzuI/Qqmss="]=a.current})($__dart_deferred_initializers__);