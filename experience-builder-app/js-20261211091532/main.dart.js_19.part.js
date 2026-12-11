((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cLl(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bv(0,f)
if(e==null)return d.bv(0,1-f)
x=A.cC2(d.a,d.uA(),e.a,e.uA(),f)
w=A.w7(d.d,e.d,f)
w.toString
v=A.aQ(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.w7(d.r,e.r,f)
r=A.aQ(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.E0(w,v,t,s,r,x.a,x.b,u)},
E0:function E0(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
bht:function bht(d){this.a=d},
d36(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aA(A.cW('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.Nn(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aR()
w=new A.agF(d,e,f,g,h,x)
w.MB()
return w}else{$.aR()
w=new A.agD(j,k,d,e,f,g,h,x)
w.MB()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[18],B)
B.E0.prototype={
Ad(d,e,f){var x=this,w=x.d.aq(f).Li(e),v=e.gjL(),u=x.uA(),t=x.ZW(e,f),s=x.r
s=s==null?null:s.aq(f).Li(e)
return B.d36(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjL())},
fe(d,e){return this.Ad(0,e,null)},
bv(d,e){var x=this,w=x.a,v=A.a5(w).i("ar<1,a0>")
w=A.Z(new A.ar(w,new B.bht(e),v),v.i("aO.E"))
return new B.E0(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hx(d,e){if(y.a.b(d))return B.cLl(d,this,e)
return this.VM(d,e)},
hy(d,e){if(y.a.b(d))return B.cLl(this,d,e)
return this.VN(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aV(e)!==A.Q(x))return!1
return e instanceof B.E0&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bc(x.a),v=x.b
v=v==null?null:A.bc(v)
return A.aD(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o2(x.e),"colors: "+A.A(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.A(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o2(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.f.bj(w,", ")+")"}}
var z=a.updateTypes([])
B.bht.prototype={
$1(d){var x=A.ax(null,d,this.a)
x.toString
return x},
$S:108};(function inheritance(){var x=a.inherit
x(B.E0,A.a_4)
x(B.bht,A.e_)})()
var y={h:A.S("D<m>"),a:A.S("E0?")}};
(a=>{a["Ksio9n8viDR1tOFqABGmUVfKiS0="]=a.current})($__dart_deferred_initializers__);