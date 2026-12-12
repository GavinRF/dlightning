((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cIe(d){var x,w,v="final_thoughts"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ad(),!0)
x=A.ab(new A.a3(w)).j6(v)}return x},
d2D(d){var x=d.gf1()
x=new B.kd(A.eE(y.P.a(d.dG(0))),x)
x.aR2()
return x},
kd:function kd(d,e){var _=this
_.w=_.r=_.f=_.e=_.d=null
_.a=d
_.b=e},
b0W:function b0W(){},
d6U(d){var x=d.gf1(),w=A.eE(y.P.a(d.dG(0)))
x=new B.mk(w,x)
x.c=y.g.a(w.h(0,"team_ref"))
x.d=A.am(w.h(0,"quote"))
return x},
mk:function mk(d,e){var _=this
_.d=_.c=null
_.a=d
_.b=e},
d7G(d){var x=d.gf1(),w=A.eE(y.P.a(d.dG(0)))
x=new B.ml(w,x)
x.c=A.am(w.h(0,"prototype_image"))
x.d=A.am(w.h(0,"blur_hash"))
x.e=A.eD(w.h(0,"aspect_ratio"),y.i)
x.f=A.am(w.h(0,"prototype_text"))
A.am(w.h(0,"pt_image_width"))
y.X.a(w.h(0,"created_on"))
return x},
ml:function ml(d,e){var _=this
_.f=_.e=_.d=_.c=null
_.a=d
_.b=e},
d7I(d){var x,w=d.gf1(),v=A.eE(y.P.a(d.dG(0)))
w=new B.nL(v,w)
y.X.a(v.h(0,"created_on"))
w.d=A.am(v.h(0,"embed_code"))
x=y.N
A.dP(v.h(0,"wireframe_images"),x)
A.dP(v.h(0,"wireframe_text"),x)
w.r=A.eD(v.h(0,"images_across"),y.S)
w.w=A.am(v.h(0,"screen_builder_token"))
return w},
nL:function nL(d,e){var _=this
_.w=_.r=_.d=null
_.a=d
_.b=e},
cMZ(d,e,f,g){var x=null
return new B.aMj(f,x,x,x,g,C.w,x,!1,x,!0,x,new B.aMk(e,d,g,x,x),x)},
aMj:function aMj(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
aMk:function aMk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cTa(d,e){return A.k6(E.cNP(d),E.cTB(),-1,null,!0,y.d)},
cT0(d,e){return A.k6(B.cIe(d),B.cRO(),-1,null,!0,y.Y)},
cDN(d,e){var x,w,v="personal_quotes"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ad(),!0)
x=A.ab(new A.a3(w)).j6(v)}return A.k6(x,B.dnx(),-1,e,!1,y._)},
cT7(d,e){var x,w,v="prototypes"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ad(),!0)
x=A.ab(new A.a3(w)).j6(v)}return A.k6(x,B.dnZ(),-1,null,!0,y.v)},
cDO(d,e){var x,w,v="prototype_img"
if(d!=null)x=d.G(v)
else{x=$.w
w=(x==null?$.w=$.a6():x).J("[DEFAULT]")
A.X(w,$.ad(),!0)
x=A.ab(new A.a3(w)).j6(v)}return A.k6(x,B.dnY(),-1,e,!1,y.H)},
cDn(d){return J.u(d.h(0,"prototypePublished"),!0)||d.h(0,"prototypeShareToken")!=null},
aQq(d,e){var x=0,w=A.m(y.T),v,u,t
var $async$aQq=A.h(function(f,g){if(f===1)return A.j(g,w)
while(true)switch(x){case 0:if(!B.cDn(e)){v=null
x=1
break}x=3
return A.p(d.G("private").O("prototype").fK(0),$async$aQq)
case 3:u=g.dG(0)
t=u==null?null:J.K(u,"token")
if(t==null)t=e.h(0,"prototypeShareToken")
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aQq,w)},
aeu(d,e,f,g){return B.do4(d,e,f,g)},
do4(d,e,f,g){var x=0,w=A.m(y.n),v,u=2,t=[],s,r,q
var $async$aeu=A.h(function(h,i){if(h===1){t.push(i)
x=u}while(true)switch(x){case 0:if(e.length===0){x=1
break}u=4
x=7
return A.p(B.aQq(f,g),$async$aeu)
case 7:s=i
x=s!=null&&s!==e?8:9
break
case 8:x=10
return A.p(d.U(0,A.H(["screen_builder_token",s],y.K,y.O)),$async$aeu)
case 10:case 9:u=2
x=6
break
case 4:u=3
q=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aeu,w)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[24],B)
D=c[144]
E=c[45]
B.kd.prototype={
gasL(){var x=this.d
return x==null?C.bt:x},
gat8(){var x=this.e
return x==null?C.dt:x},
gtK(){var x=this.f
return x==null?C.bt:x},
gEI(){var x=this.r
return x==null?C.dd:x},
aR2(){var x,w,v=this,u=v.a
A.am(u.h(0,"next_steps"))
x=y.N
v.d=A.dP(u.h(0,"personal_quote"),x)
v.e=A.dP(u.h(0,"quote_ref"),y.F)
v.f=A.dP(u.h(0,"images"),x)
w=y.U.a(u.h(0,"image_blur_hashes"))
v.r=w==null?null:J.Wy(w,new B.b0W(),x,x)
v.w=A.am(u.h(0,"notes"))
y.X.a(u.h(0,"created_on"))},
j(d){var x=this.b
return"FinalThoughtsRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.kd){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.mk.prototype={
j(d){var x=this.b
return"PersonalQuotesRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.mk){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.ml.prototype={
j(d){var x=this.b
return"PrototypeImgRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.ml){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.nL.prototype={
aqr(){var x=this.w
x=x==null?null:x.length!==0
return x===!0},
j(d){var x=this.b
return"PrototypesRecord(reference: "+x.gaw(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaw(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.nL){x=this.b
x=x.gaw(x)
w=e.b
w=x===w.gaw(w)
x=w}else x=!1
return x}}
B.aMj.prototype={
qY(d){var x,w=A.c(d),v=this.aFq(d),u=v.gn0()
if(u==null)x=null
else{u=u.aq(C.jI)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.da(d,C.bp)
u=u==null?null:u.gdC()
u=(u==null?C.b3:u).bv(0,x)
w=w.z?D.aiU:C.dH
return v.xo(new A.bw(A.C8(w,C.eN,C.eN,u/14),y.a))}}
B.aMk.prototype={
B(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.aq(C.jI)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.da(d,C.bp)
v=v==null?w:v.gdC()
v=A.an((v==null?C.b3:v).bv(0,x)/14,1,2)
A.cMY(d)
v=A.aR(8,4,v-1)
v.toString
u=A.b([this.d,new A.c0(1,C.am,this.c,w)],y.p)
return A.a_(u,C.u,C.q,C.Q,v,w)}}
var z=a.updateTypes(["kd(cj<v?>)","mk(cj<v?>)","ml(cj<v?>)","nL(cj<v?>)"])
B.b0W.prototype={
$2(d,e){return new A.bm(A.A(d),A.A(e),y.q)},
$S:451};(function installTearOffs(){var x=a._static_1
x(B,"cRO","d2D",0)
x(B,"dnx","d6U",1)
x(B,"dnY","d7G",2)
x(B,"dnZ","d7I",3)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eY,[B.kd,B.mk,B.ml,B.nL])
w(B.b0W,A.fS)
w(B.aMj,A.SX)
w(B.aMk,A.aa)})()
A.e5(b.typeUniverse,JSON.parse('{"kd":{"eY":[]},"mk":{"eY":[]},"ml":{"eY":[]},"nL":{"eY":[]},"aMj":{"V":[],"o":[]},"aMk":{"aa":[],"o":[]}}'))
var y=(function rtii(){var x=A.S
return{F:x("dE<v?>"),Y:x("kd"),p:x("D<o>"),q:x("bm<i,i>"),P:x("aE<i,@>"),K:x("v"),_:x("mk"),H:x("ml"),v:x("nL"),N:x("i"),d:x("lh"),a:x("bw<fT>"),i:x("T"),S:x("y"),X:x("aU?"),g:x("dE<v?>?"),U:x("aE<@,@>?"),O:x("v?"),T:x("i?"),n:x("~")}})();(function constants(){D.aiU=new A.dg(12,8,16,8)})()};
(a=>{a["jsqdHwFDoj4eR2iWqvSB7p/01aQ="]=a.current})($__dart_deferred_initializers__);