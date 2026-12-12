((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCW(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ao(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.ba(l),w=y.B,v=y.e;x.v();){u=x.gR(x)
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
s=A.HA(C.Pt,v).h(0,s.h(u,"kind"))
m.push(new B.kA(p,r,s==null?C.hV:s))}}return m}o=new B.cqt()
x=A.b([],y.x)
for(w=y.w,v=A.hV(o.$1(m.h(d,"competitor_features")),0,w),s=J.ba(v.a),r=v.b,v=new A.ec(s,r,A.F(v).i("ec<1>"));v.v();){n=v.c
n=n>=0?new A.b_(r+n,s.gR(s)):A.aA(A.d_())
x.push(new B.kA("old"+n.a,n.b,C.hV))}for(m=A.hV(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.ba(m.a),v=m.b,m=new A.ec(w,v,A.F(m).i("ec<1>"));m.v();){s=m.c
s=s>=0?new A.b_(v+s,w.gR(w)):A.aA(A.d_())
x.push(new B.kA("oldweak"+s.a,s.b,C.Hb))}return x},
HJ:function HJ(d,e,f){this.c=d
this.a=e
this.b=f},
kA:function kA(d,e,f){this.a=d
this.b=e
this.c=f},
cqt:function cqt(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[55],B)
C=c[83]
B.HJ.prototype={
L(){return"FeatureKind."+this.b}}
B.kA.prototype={
anT(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kA(this.a,x,w)},
a1D(d){return this.anT(null,d)},
be4(d){return this.anT(d,null)}}
var z=a.updateTypes([])
B.cqt.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.ba(d);x.v();){w=A.A(x.gR(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.df(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1143};(function inheritance(){var x=a.inherit
x(B.HJ,A.hL)
x(B.kA,A.v)
x(B.cqt,A.dX)})()
var y={e:A.S("HJ"),x:A.S("D<kA>"),A:A.S("D<i>"),i:A.S("z<@>"),B:A.S("aE<@,@>"),w:A.S("i")};(function constants(){var x=a.makeConstList
C.hV=new B.HJ("Feature",0,"none")
C.xL=new B.HJ("Strength",1,"strength")
C.Hb=new B.HJ("Weakness",2,"weakness")
C.Pt=x([C.hV,C.xL,C.Hb],A.S("D<HJ>"))})()};
(a=>{a["48LGMOt+GB2goUt26kZvXdOlFKI="]=a.current})($__dart_deferred_initializers__);