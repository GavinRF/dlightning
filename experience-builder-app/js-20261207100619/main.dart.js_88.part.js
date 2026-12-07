((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCV(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.aq(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.bg(l),w=y.B,v=y.e;x.A();){u=x.gS(x)
t=w.b(u)
s=!1
if(t){r=J.aq(u)
q=r.h(u,"id")
if(q==null)r=r.aI(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bu(t?q:J.K(u,"id"))
s=J.aq(u)
r=s.h(u,"text")
r=A.C(r==null?"":r)
s=A.H4(C.Ov,v).h(0,s.h(u,"kind"))
m.push(new B.kB(p,r,s==null?C.hU:s))}}return m}o=new B.crl()
x=A.b([],y.x)
for(w=y.w,v=A.il(o.$1(m.h(d,"competitor_features")),0,w),s=J.bg(v.a),r=v.b,v=new A.el(s,r,A.G(v).i("el<1>"));v.A();){n=v.c
n=n>=0?new A.b4(r+n,s.gS(s)):A.aI(A.d0())
x.push(new B.kB("old"+n.a,n.b,C.hU))}for(m=A.il(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bg(m.a),v=m.b,m=new A.el(w,v,A.G(m).i("el<1>"));m.A();){s=m.c
s=s>=0?new A.b4(v+s,w.gS(w)):A.aI(A.d0())
x.push(new B.kB("oldweak"+s.a,s.b,C.Gf))}return x},
Hd:function Hd(d,e,f){this.c=d
this.a=e
this.b=f},
kB:function kB(d,e,f){this.a=d
this.b=e
this.c=f},
crl:function crl(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[54],B)
C=c[84]
B.Hd.prototype={
M(){return"FeatureKind."+this.b}}
B.kB.prototype={
am1(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a0E(d){return this.am1(null,d)},
baR(d){return this.am1(d,null)}}
var z=a.updateTypes([])
B.crl.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bg(d);x.A();){w=A.C(x.gS(x))
v=A.bN("^new \\d+$",!0,!1)
u=D.p.dV(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1138};(function inheritance(){var x=a.inherit
x(B.Hd,A.hy)
x(B.kB,A.x)
x(B.crl,A.e2)})()
var y={e:A.T("Hd"),x:A.T("E<kB>"),A:A.T("E<o>"),i:A.T("y<@>"),B:A.T("aK<@,@>"),w:A.T("o")};(function constants(){var x=a.makeConstList
C.hU=new B.Hd("Feature",0,"none")
C.xt=new B.Hd("Strength",1,"strength")
C.Gf=new B.Hd("Weakness",2,"weakness")
C.Ov=x([C.hU,C.xt,C.Gf],A.T("E<Hd>"))})()};
(a=>{a["N21pcJFYpB4YMGCuVR31VKOX/1Y="]=a.current})($__dart_deferred_initializers__);