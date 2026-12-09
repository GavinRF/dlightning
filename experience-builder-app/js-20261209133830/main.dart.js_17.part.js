((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cKQ(d,e,f){var x,w,v,u,t,s,r
if(d==e)return d
if(d==null)return e.bt(0,f)
if(e==null)return d.bt(0,1-f)
x=A.cBD(d.a,d.us(),e.a,e.us(),f)
w=A.vS(d.d,e.d,f)
w.toString
v=A.aV(d.e,e.e,f)
v.toString
v=Math.max(0,v)
u=f<0.5
t=u?d.f:e.f
s=A.vS(d.r,e.r,f)
r=A.aV(d.w,e.w,f)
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
bfp:function bfp(d){this.a=d},
d2q(d,e,f,g,h,i,j,k){var x,w
if(f.length!==g.length)A.aG(A.cZ('"colors" and "colorStops" arguments must have equal length.',null))
x=i!=null?A.MX(i):null
if(j!=null)w=j.l(0,d)&&k===0
else w=!0
if(w){$.aW()
w=new A.afD(d,e,f,g,h,x)
w.Mh()
return w}else{$.aW()
w=new A.afB(j,k,d,e,f,g,h,x)
w.Mh()
return w}}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[19],B)
B.DF.prototype={
zO(d,e,f){var x=this,w=x.d.ap(f).KW(e),v=e.gjL(),u=x.us(),t=x.Zh(e,f),s=x.r
s=s==null?null:s.ap(f).KW(e)
return B.d2q(w,x.e*v,x.a,u,x.f,t,s,x.w*e.gjL())},
fg(d,e){return this.zO(0,e,null)},
bt(d,e){var x=this,w=x.a,v=A.a7(w).i("au<1,a3>")
w=A.a1(new A.au(w,new B.bfp(e),v),v.i("aT.E"))
return new B.DF(x.d,x.e,x.f,x.r,x.w,w,x.b,null)},
hw(d,e){if(y.a.b(d))return B.cKQ(d,this,e)
return this.Vd(d,e)},
hx(d,e){if(y.a.b(d))return B.cKQ(this,d,e)
return this.Ve(d,e)},
l(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(J.aX(e)!==A.R(x))return!1
return e instanceof B.DF&&e.d.l(0,x.d)&&e.e===x.e&&e.f===x.f&&J.u(e.c,x.c)&&A.f1(e.a,x.a)&&A.f1(e.b,x.b)&&J.u(e.r,x.r)&&e.w===x.w},
gu(d){var x=this,w=A.be(x.a),v=x.b
v=v==null?null:A.be(v)
return A.aH(x.d,x.e,x.f,x.c,w,v,x.r,x.w,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
j(d){var x=this,w=A.b(["center: "+x.d.j(0),"radius: "+A.o2(x.e),"colors: "+A.D(x.a)],y.h),v=x.b
if(v!=null)w.push("stops: "+A.D(v))
w.push("tileMode: "+x.f.j(0))
v=x.r
if(v!=null)w.push("focal: "+v.j(0))
w.push("focalRadius: "+A.o2(x.w))
v=x.c
if(v!=null)w.push("transform: "+v.j(0))
return"RadialGradient("+C.h.bo(w,", ")+")"}}
var z=a.updateTypes([])
B.bfp.prototype={
$1(d){var x=A.az(null,d,this.a)
x.toString
return x},
$S:106};(function inheritance(){var x=a.inherit
x(B.DF,A.Zs)
x(B.bfp,A.e_)})()
var y={h:A.U("E<o>"),a:A.U("DF?")}};
(a=>{a["iWI7WUEqA52nZmf7IUFRbp5ezCA="]=a.current})($__dart_deferred_initializers__);