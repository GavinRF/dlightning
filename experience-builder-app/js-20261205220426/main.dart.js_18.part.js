((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cHu(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bX(0,f)
if(e==null)return d.bX(0,1-f)
x=A.cyG(d.a,d.u4(),e.a,e.u4(),f)
w=A.va(d.d,e.d,f)
w.toString
v=A.aW(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.va(d.r,e.r,f)
r=A.aW(d.w,e.w,f)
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
bbO:function bbO(d){this.a=d},
cZp(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aJ(A.cS('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.M6(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aV()
w=new A.adV(d,e,f,g,h,x)
w.Lz()
return w}else{$.aV()
w=new A.adT(j,k,d,e,f,g,h,x)
w.Lz()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.D0.prototype={
zd(d,e,f){var x=this,w=x.d.ao(f).Kc(e),v=e.gjB(),u=x.u4(),t=x.Yn(e,f),s=x.r
s=s==null?null:s.ao(f).Kc(e)
return B.cZp(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjB())},
f_(d,e){return this.zd(0,e,null)},
bX(d,e){var x=this,w=x.a,v=A.a9(w).i("ay<1,a5>")
w=A.a3(new A.ay(w,new B.bbO(e),v),v.i("aM.E"))
return new B.D0(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
ht(d,e){if(y.a.b(d))return B.cHu(d,this,e)
return this.Un(d,e)},
hu(d,e){if(y.a.b(d))return B.cHu(this,d,e)
return this.Uo(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aY(e)!==A.S(x))return!1
return e instanceof B.D0&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f3(e.a,x.a)&&A.f3(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bc(x.a),v=x.b
v=v==null?null:A.bc(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.c(["center: "+x.d.k(0),"radius: "+A.nC(x.e),"colors: "+A.F(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.F(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nC(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.bq(w,", ")+")"}}
var z=a.updateTypes([])
B.bbO.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:125};(function inheritance(){var x=a.inherit
x(B.D0,A.Yg)
x(B.bbO,A.eA)})()
var y={h:A.a4("D<q>"),a:A.a4("D0?")}};
(a=>{a["A/k7koxRcNW2wo/bWKoQwQWNYbE="]=a.current})($__dart_deferred_initializers__);