/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cM3(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bw(0,f)
if(e==null)return d.bw(0,1-f)
x=A.cCP(d.a,d.uE(),e.a,e.uE(),f)
w=A.wc(d.d,e.d,f)
w.toString
v=A.aQ(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.wc(d.r,e.r,f)
r=A.aQ(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.E6(w,v,t,s,r,x.a,x.b,u)},
E6:function E6(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bia:function bia(d){this.a=d},
d3W(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.cX('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.Nv(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aU()
w=new A.ah1(d,e,f,g,h,x)
w.MJ()
return w}else{$.aU()
w=new A.ah_(j,k,d,e,f,g,h,x)
w.MJ()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[17],B)
B.E6.prototype={
Ak(d,e,f){var x=this,w=x.d.aq(f).Lr(e),v=e.gjM(),u=x.uE(),t=x.a_6(e,f),s=x.r
s=s==null?null:s.aq(f).Lr(e)
return B.d3W(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjM())},
fg(d,e){return this.Ak(0,e,null)},
bw(d,e){var x=this,w=x.a,v=A.a4(w).i("aq<1,a2>")
w=A.Z(new A.aq(w,new B.bia(e),v),v.i("aO.E"))
return new B.E6(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hw(d,e){if(y.a.b(d))return B.cM3(d,this,e)
return this.VW(d,e)},
hx(d,e){if(y.a.b(d))return B.cM3(this,d,e)
return this.VX(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aW(e)!==A.Q(x))return!1
return e instanceof B.E6&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f0(e.a,x.a)&&A.f0(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bd(x.a),v=x.b
v=v==null?null:A.bd(v)
return A.aB(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o5(x.e),"colors: "+A.A(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.A(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o5(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.f.bj(w,", ")+")"}}
var z=a.updateTypes([])
B.bia.prototype={
$1(d){var x=A.aw(null,d,this.a)
x.toString
return x},
$S:107};(function inheritance(){var x=a.inherit
x(B.E6,A.a_m)
x(B.bia,A.dX)})()
var y={h:A.S("D<i>"),a:A.S("E6?")}};
(a=>{a["I5JXrMMdbLuu6dtK2R+FdbSESR0="]=a.current})($__dart_deferred_initializers__);