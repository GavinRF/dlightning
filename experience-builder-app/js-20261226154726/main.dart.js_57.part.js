/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,A={
a_i(d,e){if(d==null||e==null)return C.amf
if(d>=50)return e<=50?C.pM:C.pN
return e<=50?C.HX:C.HY},
cD1(d){return B.h8(new B.aF(C.SV,new A.b2v(d),y.l))},
WX(d){return d==null?"Not set":C.bbP[D.i.ak(D.j.eF(d/20),0,4)]},
dcJ(d){var x=J.am(d),w=x.h(d,"name")
return new A.rx(D.p.bU(B.A(w==null?"":w)),B.wh(x.h(d,"value")),B.wh(x.h(d,"effort")),A.cD1(B.al(x.h(d,"release"))))},
cXU(d,e){var x,w,v,u,t,s,r=y.o,q=J.ed(d,A.dpW(),r).wz(0,new A.cyF()),p=B.a_(q,q.$ti.i("E.E"))
q=B.a6(p).i("aF<1>")
x=B.a_(new B.aF(p,new A.cyG(),q),q.i("E.E"))
w=B.M(r,y.e)
for(v=B.fN(x,0,r),u=J.b4(v.a),t=v.b,v=new B.di(u,t,B.H(v).i("di<1>"));v.u();){s=v.c
s=s>=0?new B.aM(t+s,u.gN(u)):B.aA(B.cC())
w.m(0,s.b,s.a)}D.f.ff(x,new A.cyH(e,w))
r=B.a_(x,r)
D.f.F(r,new B.aF(p,new A.cyI(),q))
return r},
zS:function zS(d,e,f){this.c=d
this.a=e
this.b=f},
pN:function pN(d,e,f){this.c=d
this.a=e
this.b=f},
b2v:function b2v(d){this.a=d},
xi:function xi(d,e,f){this.c=d
this.a=e
this.b=f},
rx:function rx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyF:function cyF(){},
cyG:function cyG(){},
cyH:function cyH(d,e){this.a=d
this.b=e},
cyI:function cyI(){}},C
J=c[1]
B=c[0]
D=c[2]
A=a.updateHolder(c[47],A)
C=c[100]
A.zS.prototype={
L(){return"FeaturePriority."+this.b}}
A.pN.prototype={
L(){return"FeatureRelease."+this.b}}
A.xi.prototype={
L(){return"FeatureSort."+this.b}}
A.rx.prototype={
ajO(d){var x,w,v=this
switch(d.a){case 0:x=v.b
x.toString
w=v.c
w.toString
w=x-w
x=w
break
case 1:x=v.b
x.toString
break
case 2:x=v.c
x.toString
x=-x
break
default:x=null}return x}}
var z=a.updateTypes(["K(rx)","K(pN)","y(rx,rx)","rx(au<f,@>)"])
A.b2v.prototype={
$1(d){return d.b===this.a},
$S:z+1}
A.cyF.prototype={
$1(d){return d.a.length!==0},
$S:z+0}
A.cyG.prototype={
$1(d){return d.b!=null&&d.c!=null},
$S:z+0}
A.cyH.prototype={
$2(d,e){var x,w,v,u,t
for(x=[this.a,C.pO,C.HZ],w=0;w<3;++w){v=x[w]
u=D.j.cj(e.ajO(v),d.ajO(v))
if(u!==0)return u}x=this.b
t=x.h(0,d)
t.toString
x=x.h(0,e)
x.toString
return D.i.cj(t,x)},
$S:z+2}
A.cyI.prototype={
$1(d){return!(d.b!=null&&d.c!=null)},
$S:z+0};(function installTearOffs(){var x=a._static_1
x(A,"dpW","dcJ",3)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.hb,[A.zS,A.pN,A.xi])
x(B.dI,[A.b2v,A.cyF,A.cyG,A.cyI])
w(A.rx,B.v)
w(A.cyH,B.fd)})()
var y={o:B.Q("rx"),l:B.Q("aF<pN>"),e:B.Q("y")};(function constants(){var x=a.makeConstList
C.pM=new A.zS("Do first",0,"first")
C.HX=new A.zS("Maybe",2,"maybe")
C.pN=new A.zS("Plan",1,"plan")
C.amf=new A.zS("Not placed",4,"unplaced")
C.HY=new A.zS("Skip",3,"skip")
C.HZ=new A.xi("Most value",1,"value")
C.pO=new A.xi("Best payoff",0,"payoff")
C.bbP=x(["Very low","Low","Medium","High","Very high"],B.Q("B<f>"))
C.ami=new A.pN("Now",0,"now")
C.amh=new A.pN("Next",1,"next")
C.amg=new A.pN("Later",2,"later")
C.SV=x([C.ami,C.amh,C.amg],B.Q("B<pN>"))
C.amj=new A.xi("Least effort",2,"effort")})()};
(a=>{a["t0Y8YxrZCR0KjXv2AXCr6qqvS+o="]=a.current})($__dart_deferred_initializers__);