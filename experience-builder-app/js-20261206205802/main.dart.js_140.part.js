((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d79(d){var x=d.gfL(),w=A.dG(y.P.a(d.eg(0)))
x=new B.mg(w,x)
x.c=y.g.a(w.h(0,"team_ref"))
x.d=A.at(w.h(0,"quote"))
return x},
mg:function mg(d,e){var _=this
_.d=_.c=null
_.a=d
_.b=e},
d7W(d){var x=d.gfL(),w=A.dG(y.P.a(d.eg(0)))
x=new B.mh(w,x)
x.c=A.at(w.h(0,"prototype_image"))
x.d=A.at(w.h(0,"blur_hash"))
x.e=A.eZ(w.h(0,"aspect_ratio"),y.i)
x.f=A.at(w.h(0,"prototype_text"))
A.at(w.h(0,"pt_image_width"))
y.X.a(w.h(0,"created_on"))
return x},
mh:function mh(d,e){var _=this
_.f=_.e=_.d=_.c=null
_.a=d
_.b=e},
cNB(d,e,f,g){var x=null
return new B.aKy(f,x,x,x,g,C.w,x,!1,x,!0,x,new B.aKz(e,d,g,x,x),x)},
aKy:function aKy(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.at=n
_.ax=o
_.a=p},
aKz:function aKz(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cTD(d,e){return A.iN(A.cOr(d),A.cU3(),-1,null,!0,y.F)},
cTu(d,e){return A.iN(A.cIO(d),A.cSe(),-1,null,!0,y.Y)},
cEt(d,e){var x,w,v="personal_quotes"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a0():x).I("[DEFAULT]")
A.T(w,$.ad(),!0)
x=A.a7(new A.Z(w)).iV(v)}return A.iN(x,B.dmY(),-1,e,!1,y._)},
cTA(d,e){return A.iN(A.cMe(d),A.cTn(),-1,null,!0,y.v)},
cEu(d,e){var x,w,v="prototype_img"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a0():x).I("[DEFAULT]")
A.T(w,$.ad(),!0)
x=A.a7(new A.Z(w)).iV(v)}return A.iN(x,B.dnl(),-1,e,!1,y.H)},
aOB(d,e){var x=0,w=A.l(y.T),v,u,t
var $async$aOB=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!J.u(e.h(0,"prototypePublished"),!0)&&e.h(0,"prototypeShareToken")==null){v=null
x=1
break}x=3
return A.m(d.C("private").F("prototype").iA(0),$async$aOB)
case 3:u=g.eg(0)
t=u==null?null:J.K(u,"token")
if(t==null)t=e.h(0,"prototypeShareToken")
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aOB,w)},
adb(d,e,f,g){return B.dnr(d,e,f,g)},
dnr(d,e,f,g){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q
var $async$adb=A.h(function(h,i){if(h===1){t.push(i)
x=u}while(true)switch(x){case 0:if(e.length===0){x=1
break}u=4
x=7
return A.m(B.aOB(f,g),$async$adb)
case 7:s=i
x=s!=null&&s!==e?8:9
break
case 8:x=10
return A.m(d.P(0,A.w(["screen_builder_token",s],y.K,y.O)),$async$adb)
case 10:case 9:u=2
x=6
break
case 4:u=3
q=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$adb,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[141]
B.mg.prototype={
j(d){var x=this.b
return"PersonalQuotesRecord(reference: "+x.gaK(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaK(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.mg){x=this.b
x=x.gaK(x)
w=e.b
w=x===w.gaK(w)
x=w}else x=!1
return x}}
B.mh.prototype={
j(d){var x=this.b
return"PrototypeImgRecord(reference: "+x.gaK(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaK(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.mh){x=this.b
x=x.gaK(x)
w=e.b
w=x===w.gaK(w)
x=w}else x=!1
return x}}
B.aKy.prototype={
r_(d){var x,w=A.c(d),v=this.aD3(d),u=v.gn2()
if(u==null)x=null
else{u=u.ap(C.jD)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.dc(d,C.bs)
u=u==null?null:u.gdF()
u=(u==null?C.b5:u).bA(0,x)
w=w.z?D.ahL:C.eJ
return v.zI(new A.bv(A.BJ(w,C.fc,C.fc,u/14),y.a))}}
B.aKz.prototype={
B(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.ap(C.jD)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.dc(d,C.bs)
v=v==null?w:v.gdF()
v=A.aq((v==null?C.b5:v).bA(0,x)/14,1,2)
A.cNA(d)
v=A.aV(8,4,v-1)
v.toString
u=A.b([this.d,new A.c7(1,C.aq,this.c,w)],y.p)
return A.Y(u,C.u,C.q,C.S,v,w)}}
var z=a.updateTypes(["mg(cB<x?>)","mh(cB<x?>)"]);(function installTearOffs(){var x=a._static_1
x(B,"dmY","d79",0)
x(B,"dnl","d7W",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.f3,[B.mg,B.mh])
w(B.aKy,A.Sn)
w(B.aKz,A.ah)})()
A.ea(b.typeUniverse,JSON.parse('{"mg":{"f3":[]},"mh":{"f3":[]},"aKy":{"a1":[],"p":[]},"aKz":{"ah":[],"p":[]}}'))
var y=(function rtii(){var x=A.W
return{Y:x("jx"),p:x("E<p>"),P:x("aL<o,@>"),K:x("x"),_:x("mg"),H:x("mh"),v:x("kk"),F:x("j0"),a:x("bv<fN>"),i:x("R"),X:x("aP?"),g:x("eT<x?>?"),O:x("x?"),T:x("o?"),n:x("~")}})();(function constants(){D.ahL=new A.dz(12,8,16,8)})()};
(a=>{a["7TneH33Iw1s6q/1RzXqn6S3Lbyk="]=a.current})($__dart_deferred_initializers__);