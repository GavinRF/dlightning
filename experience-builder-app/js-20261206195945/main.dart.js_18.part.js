((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cMi(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bA(0,f)
if(e==null)return d.bA(0,1-f)
x=A.cDb(d.a,d.uv(),e.a,e.uv(),f)
w=A.vP(d.d,e.d,f)
w.toString
v=A.aV(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vP(d.r,e.r,f)
r=A.aV(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.DI(w,v,t,s,r,x.a,x.b,u)},
DI:function DI(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bf3:function bf3(d){this.a=d},
d3J(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aH(A.cY('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.MV(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.afv(d,e,f,g,h,x)
w.M8()
return w}else{$.aW()
w=new A.aft(j,k,d,e,f,g,h,x)
w.M8()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.DI.prototype={
zK(d,e,f){var x=this,w=x.d.ap(f).KN(e),v=e.gjJ(),u=x.uv(),t=x.Zb(e,f),s=x.r
s=s==null?null:s.ap(f).KN(e)
return B.d3J(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjJ())},
f6(d,e){return this.zK(0,e,null)},
bA(d,e){var x=this,w=x.a,v=A.a8(w).i("au<1,a5>")
w=A.a3(new A.au(w,new B.bf3(e),v),v.i("aS.E"))
return new B.DI(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hz(d,e){if(y.a.b(d))return B.cMi(d,this,e)
return this.V9(d,e)},
hA(d,e){if(y.a.b(d))return B.cMi(this,d,e)
return this.Va(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aX(e)!==A.S(x))return!1
return e instanceof B.DI&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f7(e.a,x.a)&&A.f7(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bd(x.a),v=x.b
v=v==null?null:A.bd(v)
return A.aG(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o3(x.e),"colors: "+A.D(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.D(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o3(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.h.bp(w,", ")+")"}}
var z=a.updateTypes([])
B.bf3.prototype={
$1(d){var x=A.aC(null,d,this.a)
x.toString
return x},
$S:128};(function inheritance(){var x=a.inherit
x(B.DI,A.Zr)
x(B.bf3,A.eb)})()
var y={h:A.W("E<o>"),a:A.W("DI?")}};
(a=>{a["Q0oZdMocSlQATx8b07izbdqMnzQ="]=a.current})($__dart_deferred_initializers__);