((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cDG(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ar(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.bo(l),w=y.B,v=y.e;x.A();){u=x.gU(x)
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
s=A.H6(C.Os,v).h(0,s.h(u,"kind"))
m.push(new B.kB(p,r,s==null?C.hX:s))}}return m}o=new B.csa()
x=A.b([],y.x)
for(w=y.w,v=A.il(o.$1(m.h(d,"competitor_features")),0,w),s=J.bo(v.a),r=v.b,v=new A.el(s,r,A.G(v).i("el<1>"));v.A();){n=v.c
n=n>=0?new A.b5(r+n,s.gU(s)):A.aH(A.d1())
x.push(new B.kB("old"+n.a,n.b,C.hX))}for(m=A.il(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bo(m.a),v=m.b,m=new A.el(w,v,A.G(m).i("el<1>"));m.A();){s=m.c
s=s>=0?new A.b5(v+s,w.gU(w)):A.aH(A.d1())
x.push(new B.kB("oldweak"+s.a,s.b,C.Gb))}return x},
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
C=c[83]
B.Hf.prototype={
M(){return"FeatureKind."+this.b}}
B.kB.prototype={
alY(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a0E(d){return this.alY(null,d)},
baU(d){return this.alY(d,null)}}
var z=a.updateTypes([])
B.csa.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bo(d);x.A();){w=A.D(x.gU(x))
v=A.bO("^new \\d+$",!0,!1)
u=D.p.ec(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1134};(function inheritance(){var x=a.inherit
x(B.Hf,A.hz)
x(B.kB,A.x)
x(B.csa,A.eb)})()
var y={e:A.W("Hf"),x:A.W("E<kB>"),A:A.W("E<o>"),i:A.W("A<@>"),B:A.W("aL<@,@>"),w:A.W("o")};(function constants(){var x=a.makeConstList
C.hX=new B.Hf("Feature",0,"none")
C.xr=new B.Hf("Strength",1,"strength")
C.Gb=new B.Hf("Weakness",2,"weakness")
C.Os=x([C.hX,C.xr,C.Gb],A.W("E<Hf>"))})()};
(a=>{a["cC04tNFiaiXM53xusiSWgrkbSBg="]=a.current})($__dart_deferred_initializers__);