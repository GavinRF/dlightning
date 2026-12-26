/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cQa(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bs(0,f)
if(e==null)return d.bs(0,1-f)
x=A.cGT(d.a,d.uT(),e.a,e.uT(),f)
w=A.wE(d.d,e.d,f)
w.toString
v=A.aT(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.wE(d.r,e.r,f)
r=A.aT(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.Ey(w,v,t,s,r,x.a,x.b,u)},
Ey:function Ey(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bjP:function bjP(d){this.a=d},
d8d(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.d0('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.NW(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aU()
w=new A.ai5(d,e,f,g,h,x)
w.Ng()
return w}else{$.aU()
w=new A.ai3(j,k,d,e,f,g,h,x)
w.Ng()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.Ey.prototype={
AH(d,e,f){var x=this,w=x.d.ar(f).LZ(e),v=e.gjO(),u=x.uT(),t=x.a0_(e,f),s=x.r
s=s==null?null:s.ar(f).LZ(e)
return B.d8d(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjO())},
eR(d,e){return this.AH(0,e,null)},
bs(d,e){var x=this,w=x.a,v=A.a6(w).i("ap<1,a1>")
w=A.a_(new A.ap(w,new B.bjP(e),v),v.i("aN.E"))
return new B.Ey(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hD(d,e){if(y.a.b(d))return B.cQa(d,this,e)
return this.WJ(d,e)},
hE(d,e){if(y.a.b(d))return B.cQa(this,d,e)
return this.WK(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.b_(e)!==A.R(x))return!1
return e instanceof B.Ey&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f7(e.a,x.a)&&A.f7(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gv(d){var x=this,w=A.be(x.a),v=x.b
v=v==null?null:A.be(v)
return A.aE(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.b(["center: "+x.d.k(0),"radius: "+A.ok(x.e),"colors: "+A.A(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.A(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.ok(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.f.bk(w,", ")+")"}}
var z=a.updateTypes([])
B.bjP.prototype={
$1(d){var x=A.ax(null,d,this.a)
x.toString
return x},
$S:119};(function inheritance(){var x=a.inherit
x(B.Ey,A.a06)
x(B.bjP,A.dI)})()
var y={h:A.Q("B<f>"),a:A.Q("Ey?")}};
(a=>{a["o4c/x51c/LoosBDOBhtOa4cQMIA="]=a.current})($__dart_deferred_initializers__);