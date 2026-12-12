((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCH(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ao(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b8(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.ao(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bi(t?q:J.K(u,"id"))
s=J.ao(u)
r=s.h(u,"text")
r=A.A(r==null?"":r)
s=A.Hy(C.Pm,v).h(0,s.h(u,"kind"))
m.push(new B.kB(p,r,s==null?C.hU:s))}}return m}o=new B.cqq()
x=A.b([],y.x)
for(w=y.w,v=A.hV(o.$1(m.h(d,"competitor_features")),0,w),s=J.b8(v.a),r=v.b,v=new A.ea(s,r,A.F(v).i("ea<1>"));v.v();){n=v.c
n=n>=0?new A.b_(r+n,s.gP(s)):A.az(A.cZ())
x.push(new B.kB("old"+n.a,n.b,C.hU))}for(m=A.hV(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b8(m.a),v=m.b,m=new A.ea(w,v,A.F(m).i("ea<1>"));m.v();){s=m.c
s=s>=0?new A.b_(v+s,w.gP(w)):A.az(A.cZ())
x.push(new B.kB("oldweak"+s.a,s.b,C.H7))}return x},
HH:function HH(d,e,f){this.c=d
this.a=e
this.b=f},
kB:function kB(d,e,f){this.a=d
this.b=e
this.c=f},
cqq:function cqq(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[56],B)
C=c[83]
B.HH.prototype={
K(){return"FeatureKind."+this.b}}
B.kB.prototype={
anO(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a1D(d){return this.anO(null,d)},
bdT(d){return this.anO(d,null)}}
var z=a.updateTypes([])
B.cqq.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b8(d);x.v();){w=A.A(x.gP(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dE(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1145};(function inheritance(){var x=a.inherit
x(B.HH,A.hL)
x(B.kB,A.v)
x(B.cqq,A.e0)})()
var y={e:A.S("HH"),x:A.S("D<kB>"),A:A.S("D<i>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),w:A.S("i")};(function constants(){var x=a.makeConstList
C.hU=new B.HH("Feature",0,"none")
C.xL=new B.HH("Strength",1,"strength")
C.H7=new B.HH("Weakness",2,"weakness")
C.Pm=x([C.hU,C.xL,C.H7],A.S("D<HH>"))})()};
(a=>{a["tbCRA+itau8W1gMp+dwL0hh+MVE="]=a.current})($__dart_deferred_initializers__);