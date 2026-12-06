((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cHr(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bH(0,f)
if(e==null)return d.bH(0,1-f)
x=A.cyy(d.a,d.u5(),e.a,e.u5(),f)
w=A.va(d.d,e.d,f)
w.toString
v=A.aV(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.va(d.r,e.r,f)
r=A.aV(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.D2(w,v,t,s,r,x.a,x.b,u)},
D2:function D2(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bbY:function bbY(d){this.a=d},
cZg(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aK(A.cU('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.M_(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.ae4(d,e,f,g,h,x)
w.Lp()
return w}else{$.aW()
w=new A.ae2(j,k,d,e,f,g,h,x)
w.Lp()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.D2.prototype={
zd(d,e,f){var x=this,w=x.d.ap(f).K4(e),v=e.gjz(),u=x.u5(),t=x.Yc(e,f),s=x.r
s=s==null?null:s.ap(f).K4(e)
return B.cZg(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjz())},
eZ(d,e){return this.zd(0,e,null)},
bH(d,e){var x=this,w=x.a,v=A.aa(w).i("ax<1,a4>")
w=A.a5(new A.ax(w,new B.bbY(e),v),v.i("aU.E"))
return new B.D2(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
ht(d,e){if(y.a.b(d))return B.cHr(d,this,e)
return this.Uc(d,e)},
hu(d,e){if(y.a.b(d))return B.cHr(this,d,e)
return this.Ud(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aY(e)!==A.S(x))return!1
return e instanceof B.D2&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bb(x.a),v=x.b
v=v==null?null:A.bb(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.nF(x.e),"colors: "+A.H(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.H(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nF(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.br(w,", ")+")"}}
var z=a.updateTypes([])
B.bbY.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:112};(function inheritance(){var x=a.inherit
x(B.D2,A.Yl)
x(B.bbY,A.el)})()
var y={h:A.a_("E<q>"),a:A.a_("D2?")}};
(a=>{a["C8cnNHxPal0VFDIAza6gogh8Cr8="]=a.current})($__dart_deferred_initializers__);