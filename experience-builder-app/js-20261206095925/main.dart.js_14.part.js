((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={AF:function AF(d,e){this.a=d
this.b=e},
mW(d,e,f,g,h,i,j,k,l){var x,w,v=null
if(h==null)x=v
else x=h
if(l!=null||j!=null){w=f==null?v:f.xA(j,l)
if(w==null)w=B.lb(j,l)}else w=f
return new A.UI(e,d,k,x,w,g,i,v,v)},
Fc:function Fc(d,e){this.a=d
this.b=e},
I6:function I6(d,e){this.a=d
this.b=e},
UI:function UI(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.y=g
_.Q=h
_.c=i
_.d=j
_.e=k
_.a=l},
awb:function awb(d,e){var _=this
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=null
_.e=_.d=$
_.hc$=d
_.cV$=e
_.c=_.a=null},
boY:function boY(){},
boZ:function boZ(){},
bp_:function bp_(){},
bp0:function bp0(){},
bp1:function bp1(){},
bp2:function bp2(){},
bp3:function bp3(){},
bp4:function bp4(){},
cGa(){var x=new Float64Array(4)
x[3]=1
return new A.zi(x)},
zi:function zi(d){this.a=d}}
B=c[0]
C=c[2]
A=a.updateHolder(c[70],A)
A.AF.prototype={
jq(d){return B.v9(this.a,this.b,d)}}
A.Fc.prototype={
jq(d){var x=B.q1(this.a,this.b,d)
x.toString
return x}}
A.I6.prototype={
jq(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=new B.hs(new Float64Array(3)),a3=new B.hs(new Float64Array(3)),a4=A.cGa(),a5=A.cGa(),a6=new B.hs(new Float64Array(3)),a7=new B.hs(new Float64Array(3))
this.a.akR(a2,a4,a6)
this.b.akR(a3,a5,a7)
x=1-a8
w=a2.tI(x).al(0,a3.tI(a8))
v=a4.tI(x).al(0,a5.tI(a8))
u=new Float64Array(4)
t=new A.zi(u)
t.f4(v)
t.IS(0)
s=a6.tI(x).al(0,a7.tI(a8))
x=new Float64Array(16)
v=new B.cq(x)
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
v.q9(x[0],x[1],x[2],1)
return v}}
A.UI.prototype={
W(){return new A.awb(null,null)},
ga8(){return this.r}}
A.awb.prototype={
t9(d){var x,w,v,u=this,t=null,s=y.b
u.CW=s.a(d.$3(u.CW,u.a.w,new A.boY()))
x=y.f
u.cx=x.a(d.$3(u.cx,u.a.x,new A.boZ()))
w=y.d
u.cy=w.a(d.$3(u.cy,u.a.y,new A.bp_()))
v=u.db
u.a.toString
u.db=w.a(d.$3(v,t,new A.bp0()))
u.dx=y.e.a(d.$3(u.dx,u.a.Q,new A.bp1()))
v=u.dy
u.a.toString
u.dy=x.a(d.$3(v,t,new A.bp2()))
v=u.fr
u.a.toString
u.fr=y.w.a(d.$3(v,t,new A.bp3()))
v=u.fx
u.a.toString
u.fx=s.a(d.$3(v,t,new A.bp4()))},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gjP(),n=q.CW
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
A.zi.prototype={
f4(d){var x=d.a,w=this.a,v=x[0]
w.$flags&2&&B.I(w)
w[0]=v
w[1]=x[1]
w[2]=x[2]
w[3]=x[3]},
awU(d){var x,w,v,u,t,s=d.a,r=s[0],q=s[4],p=s[8],o=0+r+q+p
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
IS(d){var x,w,v,u=Math.sqrt(this.gIG())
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
gIG(){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return w*w+v*v+u*u+t*t},
gv(d){var x=this.a,w=x[0],v=x[1],u=x[2],t=x[3]
return Math.sqrt(w*w+v*v+u*u+t*t)},
tI(d){var x=new Float64Array(4),w=new A.zi(x)
w.f4(this)
x[3]=x[3]*d
x[2]=x[2]*d
x[1]=x[1]*d
x[0]=x[0]*d
return w},
aX(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=h[3],f=h[2],e=h[1],d=h[0],a0=a6.gbkW(),a1=a0[3],a2=a0[2],a3=a0[1],a4=a0[0]
h=C.k.aX(g,a4)
x=C.k.aX(d,a1)
w=C.k.aX(e,a2)
v=C.k.aX(f,a3)
u=C.k.aX(g,a3)
t=C.k.aX(e,a1)
s=C.k.aX(f,a4)
r=C.k.aX(d,a2)
q=C.k.aX(g,a2)
p=C.k.aX(f,a1)
o=C.k.aX(d,a3)
n=C.k.aX(e,a4)
m=C.k.aX(g,a1)
l=C.k.aX(d,a4)
k=C.k.aX(e,a3)
j=C.k.aX(f,a2)
i=new Float64Array(4)
i[0]=h+x+w-v
i[1]=u+t+s-r
i[2]=q+p+o-n
i[3]=m-l-k-j
return new A.zi(i)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.zi){x=this.a
w=x[3]
v=e.a
x=w===v[3]&&x[2]===v[2]&&x[1]===v[1]&&x[0]===v[0]}else x=!1
return x},
gu(d){return B.bb(this.a)},
al(d,e){var x,w=new Float64Array(4),v=new A.zi(w)
v.f4(this)
x=e.a
w[0]=w[0]+x[0]
w[1]=w[1]+x[1]
w[2]=w[2]+x[2]
w[3]=w[3]+x[3]
return v},
aH(d,e){var x,w=new Float64Array(4),v=new A.zi(w)
v.f4(this)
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
k(d){var x=this.a
return B.H(x[0])+", "+B.H(x[1])+", "+B.H(x[2])+" @ "+B.H(x[3])}}
var z=a.updateTypes(["AF(@)","Fc(@)","I6(@)"])
A.boY.prototype={
$1(d){return new A.AF(y.k.a(d),null)},
$S:z+0}
A.boZ.prototype={
$1(d){return new B.vE(y.m.a(d),null)},
$S:273}
A.bp_.prototype={
$1(d){return new B.y8(y.r.a(d),null)},
$S:435}
A.bp0.prototype={
$1(d){return new B.y8(y.r.a(d),null)},
$S:435}
A.bp1.prototype={
$1(d){return new A.Fc(y.a.a(d),null)},
$S:z+1}
A.bp2.prototype={
$1(d){return new B.vE(y.m.a(d),null)},
$S:273}
A.bp3.prototype={
$1(d){return new A.I6(y.E.a(d),null)},
$S:z+2}
A.bp4.prototype={
$1(d){return new A.AF(y.k.a(d),null)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.b9,[A.AF,A.Fc,A.I6])
w(A.UI,B.Ou)
w(A.awb,B.AI)
x(B.ek,[A.boY,A.boZ,A.bp_,A.bp0,A.bp1,A.bp2,A.bp3,A.bp4])
w(A.zi,B.x)})()
B.eh(b.typeUniverse,JSON.parse('{"AF":{"b9":["nK?"],"bw":["nK?"],"b9.T":"nK?","bw.T":"nK?"},"Fc":{"b9":["ah"],"bw":["ah"],"b9.T":"ah","bw.T":"ah"},"I6":{"b9":["cq"],"bw":["cq"],"b9.T":"cq","bw.T":"cq"},"UI":{"a1":[],"o":[]},"awb":{"ab":["UI"]}}'))
var y=(function rtii(){var x=B.a_
return{k:x("nK"),a:x("ah"),r:x("r9"),m:x("fV"),E:x("cq"),b:x("AF?"),e:x("Fc?"),d:x("y8?"),f:x("vE?"),w:x("I6?")}})()};
(a=>{a["AaOPiaVM1PLbx48F28IRqPJdZ/U="]=a.current})($__dart_deferred_initializers__);