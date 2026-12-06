((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cGc(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bV(0,f)
if(e==null)return d.bV(0,1-f)
x=A.cxq(d.a,d.u3(),e.a,e.u3(),f)
w=A.v9(d.d,e.d,f)
w.toString
v=A.aV(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.v9(d.r,e.r,f)
r=A.aV(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.CY(w,v,t,s,r,x.a,x.b,u)},
CY:function CY(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bbk:function bbk(d){this.a=d},
cXW(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aK(A.cU('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LS(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.adH(d,e,f,g,h,x)
w.Ll()
return w}else{$.aW()
w=new A.adF(j,k,d,e,f,g,h,x)
w.Ll()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.CY.prototype={
zb(d,e,f){var x=this,w=x.d.ar(f).K_(e),v=e.gjz(),u=x.u3(),t=x.Y4(e,f),s=x.r
s=s==null?null:s.ar(f).K_(e)
return B.cXW(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjz())},
eX(d,e){return this.zb(0,e,null)},
bV(d,e){var x=this,w=x.a,v=A.aa(w).i("ay<1,a4>")
w=A.a5(new A.ay(w,new B.bbk(e),v),v.i("aS.E"))
return new B.CY(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hs(d,e){if(y.a.b(d))return B.cGc(d,this,e)
return this.U4(d,e)},
ht(d,e){if(y.a.b(d))return B.cGc(this,d,e)
return this.U5(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aY(e)!==A.S(x))return!1
return e instanceof B.CY&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f2(e.a,x.a)&&A.f2(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bb(x.a),v=x.b
v=v==null?null:A.bb(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.nD(x.e),"colors: "+A.H(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.H(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nD(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.br(w,", ")+")"}}
var z=a.updateTypes([])
B.bbk.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:127};(function inheritance(){var x=a.inherit
x(B.CY,A.Y8)
x(B.bbk,A.ek)})()
var y={h:A.a_("D<q>"),a:A.a_("CY?")}};
(a=>{a["pkSuPOpghKmy6LzLCFtFmK8towo="]=a.current})($__dart_deferred_initializers__);