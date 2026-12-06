((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cFF(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bW(0,f)
if(e==null)return d.bW(0,1-f)
x=A.cwV(d.a,d.u2(),e.a,e.u2(),f)
w=A.v6(d.d,e.d,f)
w.toString
v=A.aU(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.v6(d.r,e.r,f)
r=A.aU(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.CU(w,v,t,s,r,x.a,x.b,u)},
CU:function CU(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bb8:function bb8(d){this.a=d},
cXn(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aK(A.cU('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LP(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aV()
w=new A.adz(d,e,f,g,h,x)
w.Lk()
return w}else{$.aV()
w=new A.adx(j,k,d,e,f,g,h,x)
w.Lk()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.CU.prototype={
za(d,e,f){var x=this,w=x.d.ar(f).JZ(e),v=e.gjz(),u=x.u2(),t=x.Y3(e,f),s=x.r
s=s==null?null:s.ar(f).JZ(e)
return B.cXn(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjz())},
eX(d,e){return this.za(0,e,null)},
bW(d,e){var x=this,w=x.a,v=A.aa(w).i("ay<1,a4>")
w=A.a5(new A.ay(w,new B.bb8(e),v),v.i("aS.E"))
return new B.CU(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hr(d,e){if(y.a.b(d))return B.cFF(d,this,e)
return this.U3(d,e)},
hs(d,e){if(y.a.b(d))return B.cFF(this,d,e)
return this.U4(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aY(e)!==A.S(x))return!1
return e instanceof B.CU&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.ba(x.a),v=x.b
v=v==null?null:A.ba(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.nz(x.e),"colors: "+A.H(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.H(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nz(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.br(w,", ")+")"}}
var z=a.updateTypes([])
B.bb8.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:116};(function inheritance(){var x=a.inherit
x(B.CU,A.Y1)
x(B.bb8,A.es)})()
var y={h:A.a3("D<q>"),a:A.a3("CU?")}};
(a=>{a["T4iT+FWexNS238To6UrzdbV5Kdg="]=a.current})($__dart_deferred_initializers__);