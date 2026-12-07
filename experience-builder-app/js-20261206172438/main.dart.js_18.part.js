((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cIq(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bH(0,f)
if(e==null)return d.bH(0,1-f)
x=A.czq(d.a,d.u7(),e.a,e.u7(),f)
w=A.vc(d.d,e.d,f)
w.toString
v=A.aV(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vc(d.r,e.r,f)
r=A.aV(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.D6(w,v,t,s,r,x.a,x.b,u)},
D6:function D6(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bcB:function bcB(d){this.a=d},
d_p(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aK(A.cU('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.M5(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.aei(d,e,f,g,h,x)
w.Ls()
return w}else{$.aW()
w=new A.aeg(j,k,d,e,f,g,h,x)
w.Ls()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.D6.prototype={
zj(d,e,f){var x=this,w=x.d.ap(f).K7(e),v=e.gjz(),u=x.u7(),t=x.Yj(e,f),s=x.r
s=s==null?null:s.ap(f).K7(e)
return B.d_p(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjz())},
f_(d,e){return this.zj(0,e,null)},
bH(d,e){var x=this,w=x.a,v=A.ac(w).i("av<1,a4>")
w=A.a5(new A.av(w,new B.bcB(e),v),v.i("aT.E"))
return new B.D6(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
ht(d,e){if(y.a.b(d))return B.cIq(d,this,e)
return this.Uj(d,e)},
hu(d,e){if(y.a.b(d))return B.cIq(this,d,e)
return this.Uk(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aY(e)!==A.S(x))return!1
return e instanceof B.D6&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bc(x.a),v=x.b
v=v==null?null:A.bc(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.nM(x.e),"colors: "+A.H(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.H(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nM(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.bt(w,", ")+")"}}
var z=a.updateTypes([])
B.bcB.prototype={
$1(d){var x=A.aC(null,d,this.a)
x.toString
return x},
$S:122};(function inheritance(){var x=a.inherit
x(B.D6,A.Yv)
x(B.bcB,A.ea)})()
var y={h:A.X("D<p>"),a:A.X("D6?")}};
(a=>{a["7OixRpa109kozjzaVcdq4xNgbyo="]=a.current})($__dart_deferred_initializers__);