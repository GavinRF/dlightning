((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cDE(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ar(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.bp(l),w=y.B,v=y.e;x.A();){u=x.gU(x)
t=w.b(u)
s=!1
if(t){r=J.ar(u)
q=r.h(u,"id")
if(q==null)r=r.aI(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bt(t?q:J.K(u,"id"))
s=J.ar(u)
r=s.h(u,"text")
r=A.D(r==null?"":r)
s=A.Cd(C.Or,v).h(0,s.h(u,"kind"))
m.push(new B.kB(p,r,s==null?C.hV:s))}}return m}o=new B.csa()
x=A.b([],y.x)
for(w=y.w,v=A.iC(o.$1(m.h(d,"competitor_features")),0,w),s=J.bp(v.a),r=v.b,v=new A.ey(s,r,A.G(v).i("ey<1>"));v.A();){n=v.c
n=n>=0?new A.b5(r+n,s.gU(s)):A.aH(A.d5())
x.push(new B.kB("old"+n.a,n.b,C.hV))}for(m=A.iC(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bp(m.a),v=m.b,m=new A.ey(w,v,A.G(m).i("ey<1>"));m.A();){s=m.c
s=s>=0?new A.b5(v+s,w.gU(w)):A.aH(A.d5())
x.push(new B.kB("oldweak"+s.a,s.b,C.Ga))}return x},
Hf:function Hf(d,e,f){this.c=d
this.a=e
this.b=f},
kB:function kB(d,e,f){this.a=d
this.b=e
this.c=f},
csa:function csa(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[53],B)
C=c[99]
B.Hf.prototype={
M(){return"FeatureKind."+this.b}}
B.kB.prototype={
alX(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a0E(d){return this.alX(null,d)},
baT(d){return this.alX(d,null)}}
var z=a.updateTypes([])
B.csa.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bp(d);x.A();){w=A.D(x.gU(x))
v=A.bO("^new \\d+$",!0,!1)
u=D.p.ec(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1134};(function inheritance(){var x=a.inherit
x(B.Hf,A.hz)
x(B.kB,A.x)
x(B.csa,A.eb)})()
var y={e:A.W("Hf"),x:A.W("E<kB>"),A:A.W("E<o>"),i:A.W("A<@>"),B:A.W("aL<@,@>"),w:A.W("o")};(function constants(){var x=a.makeConstList
C.hV=new B.Hf("Feature",0,"none")
C.G9=new B.Hf("Strength",1,"strength")
C.Ga=new B.Hf("Weakness",2,"weakness")
C.Or=x([C.hV,C.G9,C.Ga],A.W("E<Hf>"))})()};
(a=>{a["OPtt7h/lpVcwvvbM+Fv77UwC7mk="]=a.current})($__dart_deferred_initializers__);