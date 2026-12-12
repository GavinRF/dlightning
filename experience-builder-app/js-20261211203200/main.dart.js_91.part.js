((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCS(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ao(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b8(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.ao(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bj(t?q:J.K(u,"id"))
s=J.ao(u)
r=s.h(u,"text")
r=A.A(r==null?"":r)
s=A.HA(C.Pr,v).h(0,s.h(u,"kind"))
m.push(new B.kB(p,r,s==null?C.hU:s))}}return m}o=new B.cqx()
x=A.b([],y.x)
for(w=y.w,v=A.hW(o.$1(m.h(d,"competitor_features")),0,w),s=J.b8(v.a),r=v.b,v=new A.eb(s,r,A.F(v).i("eb<1>"));v.v();){n=v.c
n=n>=0?new A.b_(r+n,s.gP(s)):A.aA(A.d_())
x.push(new B.kB("old"+n.a,n.b,C.hU))}for(m=A.hW(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b8(m.a),v=m.b,m=new A.eb(w,v,A.F(m).i("eb<1>"));m.v();){s=m.c
s=s>=0?new A.b_(v+s,w.gP(w)):A.aA(A.d_())
x.push(new B.kB("oldweak"+s.a,s.b,C.Ha))}return x},
HJ:function HJ(d,e,f){this.c=d
this.a=e
this.b=f},
kB:function kB(d,e,f){this.a=d
this.b=e
this.c=f},
cqx:function cqx(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[56],B)
C=c[84]
B.HJ.prototype={
L(){return"FeatureKind."+this.b}}
B.kB.prototype={
anS(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a1F(d){return this.anS(null,d)},
be7(d){return this.anS(d,null)}}
var z=a.updateTypes([])
B.cqx.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b8(d);x.v();){w=A.A(x.gP(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.df(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1145};(function inheritance(){var x=a.inherit
x(B.HJ,A.hM)
x(B.kB,A.v)
x(B.cqx,A.dX)})()
var y={e:A.S("HJ"),x:A.S("D<kB>"),A:A.S("D<i>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),w:A.S("i")};(function constants(){var x=a.makeConstList
C.hU=new B.HJ("Feature",0,"none")
C.xL=new B.HJ("Strength",1,"strength")
C.Ha=new B.HJ("Weakness",2,"weakness")
C.Pr=x([C.hU,C.xL,C.Ha],A.S("D<HJ>"))})()};
(a=>{a["omOVyKo0gs/YQURFiJF7Fqmb55c="]=a.current})($__dart_deferred_initializers__);