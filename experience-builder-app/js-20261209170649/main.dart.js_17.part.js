((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cIh(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bt(0,f)
if(e==null)return d.bt(0,1-f)
x=A.cz8(d.a,d.ur(),e.a,e.ur(),f)
w=A.vO(d.d,e.d,f)
w.toString
v=A.aQ(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vO(d.r,e.r,f)
r=A.aQ(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.DB(w,v,t,s,r,x.a,x.b,u)},
DB:function DB(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bff:function bff(d){this.a=d},
d_K(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.cW('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.MU(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aR()
w=new A.afy(d,e,f,g,h,x)
w.Mf()
return w}else{$.aR()
w=new A.afw(j,k,d,e,f,g,h,x)
w.Mf()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.DB.prototype={
zN(d,e,f){var x=this,w=x.d.ap(f).KU(e),v=e.gjJ(),u=x.ur(),t=x.Zh(e,f),s=x.r
s=s==null?null:s.ap(f).KU(e)
return B.d_K(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjJ())},
ff(d,e){return this.zN(0,e,null)},
bt(d,e){var x=this,w=x.a,v=A.a8(w).i("at<1,a1>")
w=A.a0(new A.at(w,new B.bff(e),v),v.i("aP.E"))
return new B.DB(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hu(d,e){if(y.a.b(d))return B.cIh(d,this,e)
return this.Vc(d,e)},
hv(d,e){if(y.a.b(d))return B.cIh(this,d,e)
return this.Vd(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aT(e)!==A.R(x))return!1
return e instanceof B.DB&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f_(e.a,x.a)&&A.f_(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bc(x.a),v=x.b
v=v==null?null:A.bc(v)
return A.aC(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o1(x.e),"colors: "+A.C(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.C(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o1(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.f.bo(w,", ")+")"}}
var z=a.updateTypes([])
B.bff.prototype={
$1(d){var x=A.ax(null,d,this.a)
x.toString
return x},
$S:123};(function inheritance(){var x=a.inherit
x(B.DB,A.Zm)
x(B.bff,A.e2)})()
var y={h:A.T("D<n>"),a:A.T("DB?")}};
(a=>{a["jO8IuRATqlXS9+29P1bBqlJ/+8I="]=a.current})($__dart_deferred_initializers__);