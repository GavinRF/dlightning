((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cEI(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bX(0,f)
if(e==null)return d.bX(0,1-f)
x=A.cvV(d.a,d.tS(),e.a,e.tS(),f)
w=A.v4(d.d,e.d,f)
w.toString
v=A.aX(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.v4(d.r,e.r,f)
r=A.aX(d.w,e.w,f)
r.toString
r=Math.max(0,r)
u=u?d.c:e.c
return new B.CA(w,v,t,s,r,x.a,x.b,u)},
CA:function CA(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.a=i
_.b=j
_.c=k},
baD:function baD(d){this.a=d},
cWx(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aL(A.cT('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.LG(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.adf(d,e,f,g,h,x)
w.L4()
return w}else{$.aW()
w=new A.add(j,k,d,e,f,g,h,x)
w.L4()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.CA.prototype={
yP(d,e,f){var x=this,w=x.d.ao(f).JI(e),v=e.gjy(),u=x.tS(),t=x.Xn(e,f),s=x.r
s=s==null?null:s.ao(f).JI(e)
return B.cWx(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjy())},
eY(d,e){return this.yP(0,e,null)},
bX(d,e){var x=this,w=x.a,v=A.a9(w).i("aA<1,a3>")
w=A.a5(new A.aA(w,new B.baD(e),v),v.i("aN.E"))
return new B.CA(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hl(d,e){if(y.a.b(d))return B.cEI(d,this,e)
return this.TC(d,e)},
hm(d,e){if(y.a.b(d))return B.cEI(this,d,e)
return this.TD(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aZ(e)!==A.Q(x))return!1
return e instanceof B.CA&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f1(e.a,x.a)&&A.f1(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.bd(x.a),v=x.b
v=v==null?null:A.bd(v)
return A.aG(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
k(d){var x=this,w=A.b(["center: "+x.d.k(0),"radius: "+A.nr(x.e),"colors: "+A.C(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.C(v))
w.push("tileMode: "+x.f.k(0))
v=x.r
if(v!=null)w.push("focal: "+v.k(0))
w.push("focalRadius: "+A.nr(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.k(0))
return"RadialGradient("+C.h.br(w,", ")+")"}}
var z=a.updateTypes([])
B.baD.prototype={
$1(d){var x=A.aD(null,d,this.a)
x.toString
return x},
$S:115};(function inheritance(){var x=a.inherit
x(B.CA,A.XD)
x(B.baD,A.eP)})()
var y={h:A.a4("G<r>"),a:A.a4("CA?")}};
(a=>{a["JEhI61lMwVnfmfn5Bo95Hb65ZL0="]=a.current})($__dart_deferred_initializers__);