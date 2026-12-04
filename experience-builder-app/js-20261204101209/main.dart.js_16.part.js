((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cLl(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bZ(0,f)
if(e==null)return d.bZ(0,1-f)
x=A.cCz(d.a,d.tV(),e.a,e.tV(),f)
w=A.vc(d.d,e.d,f)
w.toString
v=A.b1(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vc(d.r,e.r,f)
r=A.b1(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.CG(w,v,t,s,r,x.a,x.b,u)},
CG:function CG(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
baf:function baf(d){this.a=d},
d26(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aP(A.d4('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LL(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.b0()
w=new A.ad2(d,e,f,g,h,x)
w.L7()
return w}else{$.b0()
w=new A.ad0(j,k,d,e,f,g,h,x)
w.L7()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.CG.prototype={
yR(d,e,f){var x=this,w=x.d.a8(f).JL(e),v=e.gjz(),u=x.tV(),t=x.Xq(e,f),s=x.r
s=s==null?null:s.a8(f).JL(e)
return B.d26(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjz())},
eZ(d,e){return this.yR(0,e,null)},
bZ(d,e){var x=this,w=x.a,v=A.ad(w).i("az<1,a9>")
w=A.a4(new A.az(w,new B.baf(e),v),v.i("aK.E"))
return new B.CG(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hp(d,e){if(y.a.b(d))return B.cLl(d,this,e)
return this.TF(d,e)},
hq(d,e){if(y.a.b(d))return B.cLl(this,d,e)
return this.TG(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.b3(e)!==A.S(x))return!1
return e instanceof B.CG&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.v(e.c,x.c)&&A.ff(e.a,x.a)&&A.ff(e.b,x.b)&&J.v(e.r,x.r)&&e.w===x.w},
gv(d){var x=this,w=A.bg(x.a),v=x.b
v=v==null?null:A.bg(v)
return A.aG(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.nx(x.e),"colors: "+A.D(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.D(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nx(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.bu(w,", ")+")"}}
var z=a.updateTypes([])
B.baf.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:115};(function inheritance(){var x=a.inherit
x(B.CG,A.XA)
x(B.baf,A.f8)})()
var y={h:A.ac("G<r>"),a:A.ac("CG?")}};
(a=>{a["Grg4zxGst7dC/kal0C2C0FM4fKs="]=a.current})($__dart_deferred_initializers__);