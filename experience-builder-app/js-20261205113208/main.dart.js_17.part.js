((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cGf(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bX(0,f)
if(e==null)return d.bX(0,1-f)
x=A.cxx(d.a,d.tY(),e.a,e.tY(),f)
w=A.uX(d.d,e.d,f)
w.toString
v=A.aW(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.uX(d.r,e.r,f)
r=A.aW(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.CC(w,v,t,s,r,x.a,x.b,u)},
CC:function CC(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
baZ:function baZ(d){this.a=d},
cY7(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aI(A.cP('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LM(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aV()
w=new A.adr(d,e,f,g,h,x)
w.Lk()
return w}else{$.aV()
w=new A.adp(j,k,d,e,f,g,h,x)
w.Lk()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.CC.prototype={
z5(d,e,f){var x=this,w=x.d.ap(f).JX(e),v=e.gjx(),u=x.tY(),t=x.XV(e,f),s=x.r
s=s==null?null:s.ap(f).JX(e)
return B.cY7(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjx())},
eY(d,e){return this.z5(0,e,null)},
bX(d,e){var x=this,w=x.a,v=A.aa(w).i("aA<1,a5>")
w=A.a3(new A.aA(w,new B.baZ(e),v),v.i("aL.E"))
return new B.CC(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hp(d,e){if(y.a.b(d))return B.cGf(d,this,e)
return this.U_(d,e)},
hq(d,e){if(y.a.b(d))return B.cGf(this,d,e)
return this.U0(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aX(e)!==A.R(x))return!1
return e instanceof B.CC&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f0(e.a,x.a)&&A.f0(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bb(x.a),v=x.b
v=v==null?null:A.bb(v)
return A.aG(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.ni(x.e),"colors: "+A.H(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.H(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.ni(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.bq(w,", ")+")"}}
var z=a.updateTypes([])
B.baZ.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:124};(function inheritance(){var x=a.inherit
x(B.CC,A.XQ)
x(B.baZ,A.eO)})()
var y={h:A.a4("D<r>"),a:A.a4("CC?")}};
(a=>{a["OpZgDknt4MFj3Fm2CRQTDMM3+1o="]=a.current})($__dart_deferred_initializers__);