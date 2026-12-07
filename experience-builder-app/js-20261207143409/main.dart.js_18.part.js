((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cLD(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bw(0,f)
if(e==null)return d.bw(0,1-f)
x=A.cCs(d.a,d.us(),e.a,e.us(),f)
w=A.vM(d.d,e.d,f)
w.toString
v=A.aU(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vM(d.r,e.r,f)
r=A.aU(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.DG(w,v,t,s,r,x.a,x.b,u)},
DG:function DG(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bf8:function bf8(d){this.a=d},
d34(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aI(A.cY('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.MV(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.afv(d,e,f,g,h,x)
w.Ma()
return w}else{$.aW()
w=new A.aft(j,k,d,e,f,g,h,x)
w.Ma()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.DG.prototype={
zM(d,e,f){var x=this,w=x.d.ap(f).KQ(e),v=e.gjK(),u=x.us(),t=x.Z8(e,f),s=x.r
s=s==null?null:s.ap(f).KQ(e)
return B.d34(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjK())},
ff(d,e){return this.zM(0,e,null)},
bw(d,e){var x=this,w=x.a,v=A.a9(w).i("aw<1,a6>")
w=A.a3(new A.aw(w,new B.bf8(e),v),v.i("aV.E"))
return new B.DG(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hy(d,e){if(y.a.b(d))return B.cLD(d,this,e)
return this.V5(d,e)},
hz(d,e){if(y.a.b(d))return B.cLD(this,d,e)
return this.V6(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aX(e)!==A.R(x))return!1
return e instanceof B.DG&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f0(e.a,x.a)&&A.f0(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bd(x.a),v=x.b
v=v==null?null:A.bd(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o2(x.e),"colors: "+A.C(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.C(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o2(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.h.bo(w,", ")+")"}}
var z=a.updateTypes([])
B.bf8.prototype={
$1(d){var x=A.aC(null,d,this.a)
x.toString
return x},
$S:108};(function inheritance(){var x=a.inherit
x(B.DG,A.Zk)
x(B.bf8,A.e2)})()
var y={h:A.T("E<o>"),a:A.T("DG?")}};
(a=>{a["rU39VltXdy3y1NAVvxWZuKyeArM="]=a.current})($__dart_deferred_initializers__);