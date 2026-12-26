/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cHo(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.am(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b4(l),w=y.B,v=y.e;x.u();){u=x.gN(x)
t=w.b(u)
s=!1
if(t){r=J.am(u)
q=r.h(u,"id")
if(q==null)r=r.aF(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bm(t?q:J.L(u,"id"))
s=J.am(u)
r=s.h(u,"text")
r=A.A(r==null?"":r)
s=A.D4(C.Qh,v).h(0,s.h(u,"kind"))
m.push(new B.kH(p,r,s==null?C.i6:s))}}return m}o=new B.cuh()
x=A.b([],y.x)
for(w=y.w,v=A.fN(o.$1(m.h(d,"competitor_features")),0,w),s=J.b4(v.a),r=v.b,v=new A.di(s,r,A.H(v).i("di<1>"));v.u();){n=v.c
n=n>=0?new A.aM(r+n,s.gN(s)):A.aA(A.cC())
x.push(new B.kH("old"+n.a,n.b,C.i6))}for(m=A.fN(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b4(m.a),v=m.b,m=new A.di(w,v,A.H(m).i("di<1>"));m.u();){s=m.c
s=s>=0?new A.aM(v+s,w.gN(w)):A.aA(A.cC())
x.push(new B.kH("oldweak"+s.a,s.b,C.HW))}return x},
I5:function I5(d,e,f){this.c=d
this.a=e
this.b=f},
kH:function kH(d,e,f){this.a=d
this.b=e
this.c=f},
cuh:function cuh(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[63],B)
C=c[99]
B.I5.prototype={
L(){return"FeatureKind."+this.b}}
B.kH.prototype={
apl(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kH(this.a,x,w)},
a2D(d){return this.apl(null,d)},
bgh(d){return this.apl(d,null)}}
var z=a.updateTypes([])
B.cuh.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b4(d);x.u();){w=A.A(x.gN(x))
v=A.bH("^new \\d+$",!0,!1)
u=D.p.bU(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1174};(function inheritance(){var x=a.inherit
x(B.I5,A.hb)
x(B.kH,A.v)
x(B.cuh,A.dI)})()
var y={e:A.Q("I5"),x:A.Q("B<kH>"),A:A.Q("B<f>"),i:A.Q("x<@>"),B:A.Q("au<@,@>"),w:A.Q("f")};(function constants(){var x=a.makeConstList
C.i6=new B.I5("Feature",0,"none")
C.yr=new B.I5("Strength",1,"strength")
C.HW=new B.I5("Weakness",2,"weakness")
C.Qh=x([C.i6,C.yr,C.HW],A.Q("B<I5>"))})()};
(a=>{a["weHjww9MHMGr1Vc0bUmKq+os/F0="]=a.current})($__dart_deferred_initializers__);