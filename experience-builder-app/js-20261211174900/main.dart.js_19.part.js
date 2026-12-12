((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cLv(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bv(0,f)
if(e==null)return d.bv(0,1-f)
x=A.cCd(d.a,d.uC(),e.a,e.uC(),f)
w=A.wa(d.d,e.d,f)
w.toString
v=A.aR(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.wa(d.r,e.r,f)
r=A.aR(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.E5(w,v,t,s,r,x.a,x.b,u)},
E5:function E5(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bhJ:function bhJ(d){this.a=d},
d3i(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.cW('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.Nq(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aT()
w=new A.agN(d,e,f,g,h,x)
w.MG()
return w}else{$.aT()
w=new A.agL(j,k,d,e,f,g,h,x)
w.MG()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[18],B)
B.E5.prototype={
Af(d,e,f){var x=this,w=x.d.aq(f).Lo(e),v=e.gjL(),u=x.uC(),t=x.a_3(e,f),s=x.r
s=s==null?null:s.aq(f).Lo(e)
return B.d3i(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjL())},
ff(d,e){return this.Af(0,e,null)},
bv(d,e){var x=this,w=x.a,v=A.a5(w).i("aq<1,a1>")
w=A.Z(new A.aq(w,new B.bhJ(e),v),v.i("aO.E"))
return new B.E5(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hx(d,e){if(y.a.b(d))return B.cLv(d,this,e)
return this.VT(d,e)},
hy(d,e){if(y.a.b(d))return B.cLv(this,d,e)
return this.VU(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aW(e)!==A.Q(x))return!1
return e instanceof B.E5&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bb(x.a),v=x.b
v=v==null?null:A.bb(v)
return A.aB(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o4(x.e),"colors: "+A.A(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.A(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o4(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.f.bj(w,", ")+")"}}
var z=a.updateTypes([])
B.bhJ.prototype={
$1(d){var x=A.aw(null,d,this.a)
x.toString
return x},
$S:111};(function inheritance(){var x=a.inherit
x(B.E5,A.a_b)
x(B.bhJ,A.dX)})()
var y={h:A.S("D<i>"),a:A.S("E5?")}};
(a=>{a["MmY7aZ5kZObV6hsPkkjLhMS0pc8="]=a.current})($__dart_deferred_initializers__);