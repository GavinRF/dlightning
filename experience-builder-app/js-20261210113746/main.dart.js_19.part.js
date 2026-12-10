((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cKP(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bv(0,f)
if(e==null)return d.bv(0,1-f)
x=A.cBx(d.a,d.ux(),e.a,e.ux(),f)
w=A.w6(d.d,e.d,f)
w.toString
v=A.aP(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.w6(d.r,e.r,f)
r=A.aP(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.E_(w,v,t,s,r,x.a,x.b,u)},
E_:function E_(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bh0:function bh0(d){this.a=d},
d2x(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.cW('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.Nj(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aQ()
w=new A.agq(d,e,f,g,h,x)
w.Mr()
return w}else{$.aQ()
w=new A.ago(j,k,d,e,f,g,h,x)
w.Mr()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[18],B)
B.E_.prototype={
A9(d,e,f){var x=this,w=x.d.aq(f).L8(e),v=e.gjK(),u=x.ux(),t=x.ZJ(e,f),s=x.r
s=s==null?null:s.aq(f).L8(e)
return B.d2x(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjK())},
fd(d,e){return this.A9(0,e,null)},
bv(d,e){var x=this,w=x.a,v=A.a7(w).i("ar<1,a0>")
w=A.Z(new A.ar(w,new B.bh0(e),v),v.i("aO.E"))
return new B.E_(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hv(d,e){if(y.a.b(d))return B.cKP(d,this,e)
return this.VB(d,e)},
hw(d,e){if(y.a.b(d))return B.cKP(this,d,e)
return this.VC(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aU(e)!==A.Q(x))return!1
return e instanceof B.E_&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bd(x.a),v=x.b
v=v==null?null:A.bd(v)
return A.aD(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o1(x.e),"colors: "+A.A(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.A(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o1(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.f.bj(w,", ")+")"}}
var z=a.updateTypes([])
B.bh0.prototype={
$1(d){var x=A.ax(null,d,this.a)
x.toString
return x},
$S:112};(function inheritance(){var x=a.inherit
x(B.E_,A.ZX)
x(B.bh0,A.dZ)})()
var y={h:A.S("E<m>"),a:A.S("E_?")}};
(a=>{a["3/1cV1HTuvdyftmTfFtigNGjlzc="]=a.current})($__dart_deferred_initializers__);