((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cH2(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bH(0,f)
if(e==null)return d.bH(0,1-f)
x=A.cyc(d.a,d.u4(),e.a,e.u4(),f)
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
return new B.D0(w,v,t,s,r,x.a,x.b,u)},
D0:function D0(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bbJ:function bbJ(d){this.a=d},
cYP(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aK(A.cU('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LV(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.adU(d,e,f,g,h,x)
w.Ll()
return w}else{$.aW()
w=new A.adS(j,k,d,e,f,g,h,x)
w.Ll()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.D0.prototype={
zc(d,e,f){var x=this,w=x.d.ao(f).K0(e),v=e.gjz(),u=x.u4(),t=x.Y6(e,f),s=x.r
s=s==null?null:s.ao(f).K0(e)
return B.cYP(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjz())},
eZ(d,e){return this.zc(0,e,null)},
bH(d,e){var x=this,w=x.a,v=A.aa(w).i("ax<1,a4>")
w=A.a5(new A.ax(w,new B.bbJ(e),v),v.i("aT.E"))
return new B.D0(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
ht(d,e){if(y.a.b(d))return B.cH2(d,this,e)
return this.U6(d,e)},
hu(d,e){if(y.a.b(d))return B.cH2(this,d,e)
return this.U7(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aY(e)!==A.S(x))return!1
return e instanceof B.D0&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f2(e.a,x.a)&&A.f2(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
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
B.bbJ.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:112};(function inheritance(){var x=a.inherit
x(B.D0,A.Ye)
x(B.bbJ,A.ek)})()
var y={h:A.a_("D<q>"),a:A.a_("D0?")}};
(a=>{a["nB74w6O6CponIzEVtGW0J1BrYEc="]=a.current})($__dart_deferred_initializers__);