/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cDn(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ao(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.ba(l),w=y.B,v=y.e;x.v();){u=x.gR(x)
t=w.b(u)
s=!1
if(t){r=J.ao(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bk(t?q:J.K(u,"id"))
s=J.ao(u)
r=s.h(u,"text")
r=A.A(r==null?"":r)
s=A.Hz(C.Pz,v).h(0,s.h(u,"kind"))
m.push(new B.kC(p,r,s==null?C.hV:s))}}return m}o=new B.cqX()
x=A.b([],y.x)
for(w=y.w,v=A.hV(o.$1(m.h(d,"competitor_features")),0,w),s=J.ba(v.a),r=v.b,v=new A.ed(s,r,A.F(v).i("ed<1>"));v.v();){n=v.c
n=n>=0?new A.b_(r+n,s.gR(s)):A.aA(A.d_())
x.push(new B.kC("old"+n.a,n.b,C.hV))}for(m=A.hV(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.ba(m.a),v=m.b,m=new A.ed(w,v,A.F(m).i("ed<1>"));m.v();){s=m.c
s=s>=0?new A.b_(v+s,w.gR(w)):A.aA(A.d_())
x.push(new B.kC("oldweak"+s.a,s.b,C.Hh))}return x},
HI:function HI(d,e,f){this.c=d
this.a=e
this.b=f},
kC:function kC(d,e,f){this.a=d
this.b=e
this.c=f},
cqX:function cqX(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[55],B)
C=c[85]
B.HI.prototype={
M(){return"FeatureKind."+this.b}}
B.kC.prototype={
ao6(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kC(this.a,x,w)},
a1H(d){return this.ao6(null,d)},
beo(d){return this.ao6(d,null)}}
var z=a.updateTypes([])
B.cqX.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.ba(d);x.v();){w=A.A(x.gR(x))
v=A.bI("^new \\d+$",!0,!1)
u=D.p.df(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1144};(function inheritance(){var x=a.inherit
x(B.HI,A.hC)
x(B.kC,A.v)
x(B.cqX,A.dQ)})()
var y={e:A.S("HI"),x:A.S("D<kC>"),A:A.S("D<i>"),i:A.S("z<@>"),B:A.S("aE<@,@>"),w:A.S("i")};(function constants(){var x=a.makeConstList
C.hV=new B.HI("Feature",0,"none")
C.xL=new B.HI("Strength",1,"strength")
C.Hh=new B.HI("Weakness",2,"weakness")
C.Pz=x([C.hV,C.xL,C.Hh],A.S("D<HI>"))})()};
(a=>{a["MNQE2DRVCUBxzWT6sfQhHF/XdAM="]=a.current})($__dart_deferred_initializers__);