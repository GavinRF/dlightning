((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cIf(d){var x,w,v="final_thoughts"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ae(),!0)
x=A.ad(new A.a5(w)).j7(v)}return x},
d2I(d){var x=d.gf1()
x=new B.l1(A.eE(y.P.a(d.dG(0))),x)
x.aR2()
return x},
l1:function l1(d,e){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.a=d
_.b=e},
b12:function b12(){},
d6Y(d){var x=d.gf1(),w=A.eE(y.P.a(d.dG(0)))
x=new B.la(w,x)
x.c=y.g.a(w.h(0,"team_ref"))
x.d=A.am(w.h(0,"quote"))
return x},
la:function la(d,e){var _=this
_.d=_.c=null
_.a=d
_.b=e},
d7K(d){var x=d.gf1(),w=A.eE(y.P.a(d.dG(0)))
x=new B.lb(w,x)
x.c=A.am(w.h(0,"prototype_image"))
x.d=A.am(w.h(0,"blur_hash"))
x.e=A.eD(w.h(0,"aspect_ratio"),y.i)
x.f=A.am(w.h(0,"prototype_text"))
A.am(w.h(0,"pt_image_width"))
x.w=y.X.a(w.h(0,"created_on"))
return x},
lb:function lb(d,e){var _=this
_.w=_.f=_.e=_.d=_.c=null
_.a=d
_.b=e},
d7M(d){var x,w=d.gf1(),v=A.eE(y.P.a(d.dG(0)))
w=new B.q1(v,w)
y.X.a(v.h(0,"created_on"))
w.d=A.am(v.h(0,"embed_code"))
x=y.N
A.dF(v.h(0,"wireframe_images"),x)
A.dF(v.h(0,"wireframe_text"),x)
w.r=A.eD(v.h(0,"images_across"),y.S)
w.w=A.am(v.h(0,"screen_builder_token"))
return w},
q1:function q1(d,e){var _=this
_.w=_.r=_.d=null
_.a=d
_.b=e},
cN_(d,e,f,g){var x=null
return new B.aMo(f,x,x,x,g,C.w,x,!1,x,!0,x,new B.aMp(e,d,g,x,x),x)},
aMo:function aMo(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
aMp:function aMp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cTg(d,e){return A.kt(E.cNP(d),E.cTH(),-1,null,!0,y.d)},
cT3(d,e){return A.kt(B.cIf(d),B.cRQ(),-1,null,!0,y.Y)},
cT9(d){var x,w,v="personal_quotes"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ae(),!0)
x=A.ad(new A.a5(w)).j7(v)}return A.kt(x,B.dnD(),-1,null,!1,y._)},
cTd(d,e){var x,w,v="prototypes"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ae(),!0)
x=A.ad(new A.a5(w)).j7(v)}return A.kt(x,B.do5(),-1,null,!0,y.v)},
cTc(d,e){var x,w,v="prototype_img"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ae(),!0)
x=A.ad(new A.a5(w)).j7(v)}return A.kt(x,B.do4(),-1,e,!1,y.H)},
cDr(d){return J.u(d.h(0,"prototypePublished"),!0)||d.h(0,"prototypeShareToken")!=null},
aQw(d,e){var x=0,w=A.n(y.T),v,u,t
var $async$aQw=A.h(function(f,g){if(f===1)return A.k(g,w)
while(true)switch(x){case 0:if(!B.cDr(e)){v=null
x=1
break}x=3
return A.p(d.G("private").O("prototype").fL(0),$async$aQw)
case 3:u=g.dG(0)
t=u==null?null:J.K(u,"token")
if(t==null)t=e.h(0,"prototypeShareToken")
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aQw,w)},
aet(d,e,f,g){return B.dob(d,e,f,g)},
dob(d,e,f,g){var x=0,w=A.n(y.n),v,u=2,t=[],s,r,q
var $async$aet=A.h(function(h,i){if(h===1){t.push(i)
x=u}while(true)switch(x){case 0:if(e.length===0){x=1
break}u=4
x=7
return A.p(B.aQw(f,g),$async$aet)
case 7:s=i
x=s!=null&&s!==e?8:9
break
case 8:x=10
return A.p(d.U(0,A.H(["screen_builder_token",s],y.K,y.O)),$async$aet)
case 10:case 9:u=2
x=6
break
case 4:u=3
q=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aet,w)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[23],B)
D=c[143]
E=c[44]
B.l1.prototype={
gasM(){var x=this.d
return x==null?C.bs:x},
gat9(){var x=this.e
return x==null?C.dJ:x},
gtK(){var x=this.f
return x==null?C.bs:x},
gEJ(){var x=this.r
return x==null?C.de:x},
aR2(){var x,w,v=this,u=v.a
A.am(u.h(0,"next_steps"))
x=y.N
v.d=A.dF(u.h(0,"personal_quote"),x)
v.e=A.dF(u.h(0,"quote_ref"),y.F)
v.f=A.dF(u.h(0,"images"),x)
w=y.U.a(u.h(0,"image_blur_hashes"))
v.r=w==null?null:J.Wy(w,new B.b12(),x,x)
v.w=A.am(u.h(0,"notes"))
y.X.a(u.h(0,"created_on"))},
j(d){var x=this.b
return"FinalThoughtsRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.l1){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.la.prototype={
j(d){var x=this.b
return"PersonalQuotesRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.la){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.lb.prototype={
j(d){var x=this.b
return"PrototypeImgRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.lb){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.q1.prototype={
aqs(){var x=this.w
x=x==null?null:x.length!==0
return x===!0},
j(d){var x=this.b
return"PrototypesRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.q1){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.aMo.prototype={
qZ(d){var x,w=A.c(d),v=this.aFs(d),u=v.gn_()
if(u==null)x=null
else{u=u.aq(C.jI)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.da(d,C.bp)
u=u==null?null:u.gdC()
u=(u==null?C.b2:u).bv(0,x)
w=w.z?D.aiY:C.dH
return v.xo(new A.bv(A.C7(w,C.eO,C.eO,u/14),y.a))}}
B.aMp.prototype={
B(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.aq(C.jI)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.da(d,C.bp)
v=v==null?w:v.gdC()
v=A.an((v==null?C.b2:v).bv(0,x)/14,1,2)
A.cMZ(d)
v=A.aR(8,4,v-1)
v.toString
u=A.b([this.d,new A.c0(1,C.am,this.c,w)],y.p)
return A.a_(u,C.u,C.q,C.Q,v,w)}}
var z=a.updateTypes(["l1(cj<v?>)","la(cj<v?>)","lb(cj<v?>)","q1(cj<v?>)"])
B.b12.prototype={
$2(d,e){return new A.bm(A.A(d),A.A(e),y.q)},
$S:447};(function installTearOffs(){var x=a._static_1
x(B,"cRQ","d2I",0)
x(B,"dnD","d6Y",1)
x(B,"do4","d7K",2)
x(B,"do5","d7M",3)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eY,[B.l1,B.la,B.lb,B.q1])
w(B.b12,A.fS)
w(B.aMo,A.SV)
w(B.aMp,A.aa)})()
A.e6(b.typeUniverse,JSON.parse('{"l1":{"eY":[]},"la":{"eY":[]},"lb":{"eY":[]},"q1":{"eY":[]},"aMo":{"V":[],"o":[]},"aMp":{"aa":[],"o":[]}}'))
var y=(function rtii(){var x=A.S
return{F:x("dY<v?>"),Y:x("l1"),p:x("D<o>"),q:x("bm<i,i>"),P:x("aE<i,@>"),K:x("v"),_:x("la"),H:x("lb"),v:x("q1"),N:x("i"),d:x("lj"),a:x("bv<fT>"),i:x("T"),S:x("x"),X:x("aP?"),g:x("dY<v?>?"),U:x("aE<@,@>?"),O:x("v?"),T:x("i?"),n:x("~")}})();(function constants(){D.aiY=new A.dg(12,8,16,8)})()};
(a=>{a["HcqLQXrna/RUY3ROjvpPCMPZgcM="]=a.current})($__dart_deferred_initializers__);