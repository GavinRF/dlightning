((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cGw(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bX(0,f)
if(e==null)return d.bX(0,1-f)
x=A.cxG(d.a,d.tZ(),e.a,e.tZ(),f)
w=A.v1(d.d,e.d,f)
w.toString
v=A.aV(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.v1(d.r,e.r,f)
r=A.aV(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.CH(w,v,t,s,r,x.a,x.b,u)},
CH:function CH(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bbl:function bbl(d){this.a=d},
cYm(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aJ(A.cP('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LR(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aU()
w=new A.adD(d,e,f,g,h,x)
w.Lm()
return w}else{$.aU()
w=new A.adB(j,k,d,e,f,g,h,x)
w.Lm()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.CH.prototype={
z8(d,e,f){var x=this,w=x.d.aq(f).K_(e),v=e.gjx(),u=x.tZ(),t=x.Y2(e,f),s=x.r
s=s==null?null:s.aq(f).K_(e)
return B.cYm(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjx())},
eY(d,e){return this.z8(0,e,null)},
bX(d,e){var x=this,w=x.a,v=A.a9(w).i("az<1,a5>")
w=A.a3(new A.az(w,new B.bbl(e),v),v.i("aL.E"))
return new B.CH(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hq(d,e){if(y.a.b(d))return B.cGw(d,this,e)
return this.U4(d,e)},
hr(d,e){if(y.a.b(d))return B.cGw(this,d,e)
return this.U5(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aX(e)!==A.R(x))return!1
return e instanceof B.CH&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f0(e.a,x.a)&&A.f0(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bb(x.a),v=x.b
v=v==null?null:A.bb(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.np(x.e),"colors: "+A.H(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.H(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.np(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.bq(w,", ")+")"}}
var z=a.updateTypes([])
B.bbl.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:120};(function inheritance(){var x=a.inherit
x(B.CH,A.Y0)
x(B.bbl,A.eF)})()
var y={h:A.a4("D<r>"),a:A.a4("CH?")}};
(a=>{a["V1ojoWHWnkN2wu9wN2IN2LVxxtA="]=a.current})($__dart_deferred_initializers__);