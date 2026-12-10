((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cAK(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ap(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b9(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.ap(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.br(t?q:J.K(u,"id"))
s=J.ap(u)
r=s.h(u,"text")
r=A.C(r==null?"":r)
s=A.Hg(C.Pg,v).h(0,s.h(u,"kind"))
m.push(new B.kv(p,r,s==null?C.hT:s))}}return m}o=new B.coI()
x=A.b([],y.x)
for(w=y.w,v=A.it(o.$1(m.h(d,"competitor_features")),0,w),s=J.b9(v.a),r=v.b,v=new A.el(s,r,A.F(v).i("el<1>"));v.v();){n=v.c
n=n>=0?new A.b0(r+n,s.gP(s)):A.aA(A.cY())
x.push(new B.kv("old"+n.a,n.b,C.hT))}for(m=A.it(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b9(m.a),v=m.b,m=new A.el(w,v,A.F(m).i("el<1>"));m.v();){s=m.c
s=s>=0?new A.b0(v+s,w.gP(w)):A.aA(A.cY())
x.push(new B.kv("oldweak"+s.a,s.b,C.H2))}return x},
Hp:function Hp(d,e,f){this.c=d
this.a=e
this.b=f},
kv:function kv(d,e,f){this.a=d
this.b=e
this.c=f},
coI:function coI(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[53],B)
C=c[80]
B.Hp.prototype={
K(){return"FeatureKind."+this.b}}
B.kv.prototype={
an3(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kv(this.a,x,w)},
a1d(d){return this.an3(null,d)},
bct(d){return this.an3(d,null)}}
var z=a.updateTypes([])
B.coI.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b9(d);x.v();){w=A.C(x.gP(x))
v=A.bI("^new \\d+$",!0,!1)
u=D.p.dK(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1130};(function inheritance(){var x=a.inherit
x(B.Hp,A.hJ)
x(B.kv,A.v)
x(B.coI,A.e1)})()
var y={e:A.T("Hp"),x:A.T("D<kv>"),A:A.T("D<n>"),i:A.T("w<@>"),B:A.T("aE<@,@>"),w:A.T("n")};(function constants(){var x=a.makeConstList
C.hT=new B.Hp("Feature",0,"none")
C.xE=new B.Hp("Strength",1,"strength")
C.H2=new B.Hp("Weakness",2,"weakness")
C.Pg=x([C.hT,C.xE,C.H2],A.T("D<Hp>"))})()};
(a=>{a["VgLEujcgaztv4AW7zgi11vU6MrI="]=a.current})($__dart_deferred_initializers__);