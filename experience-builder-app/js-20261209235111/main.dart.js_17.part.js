((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cIw(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bu(0,f)
if(e==null)return d.bu(0,1-f)
x=A.czk(d.a,d.ur(),e.a,e.ur(),f)
w=A.vP(d.d,e.d,f)
w.toString
v=A.aQ(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vP(d.r,e.r,f)
r=A.aQ(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.DF(w,v,t,s,r,x.a,x.b,u)},
DF:function DF(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bfu:function bfu(d){this.a=d},
d0_(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.cU('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.MX(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aS()
w=new A.afE(d,e,f,g,h,x)
w.Mg()
return w}else{$.aS()
w=new A.afC(j,k,d,e,f,g,h,x)
w.Mg()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.DF.prototype={
zN(d,e,f){var x=this,w=x.d.ap(f).KV(e),v=e.gjI(),u=x.ur(),t=x.Zm(e,f),s=x.r
s=s==null?null:s.ap(f).KV(e)
return B.d0_(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjI())},
fe(d,e){return this.zN(0,e,null)},
bu(d,e){var x=this,w=x.a,v=A.a8(w).i("at<1,a1>")
w=A.a0(new A.at(w,new B.bfu(e),v),v.i("aP.E"))
return new B.DF(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hu(d,e){if(y.a.b(d))return B.cIw(d,this,e)
return this.Vh(d,e)},
hv(d,e){if(y.a.b(d))return B.cIw(this,d,e)
return this.Vi(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aU(e)!==A.R(x))return!1
return e instanceof B.DF&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f_(e.a,x.a)&&A.f_(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bd(x.a),v=x.b
v=v==null?null:A.bd(v)
return A.aC(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o0(x.e),"colors: "+A.C(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.C(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o0(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.h.bn(w,", ")+")"}}
var z=a.updateTypes([])
B.bfu.prototype={
$1(d){var x=A.ax(null,d,this.a)
x.toString
return x},
$S:126};(function inheritance(){var x=a.inherit
x(B.DF,A.Zp)
x(B.bfu,A.e_)})()
var y={h:A.T("D<n>"),a:A.T("DF?")}};
(a=>{a["tMvNfdpn35tkxgLTOjsOs8s0VK0="]=a.current})($__dart_deferred_initializers__);