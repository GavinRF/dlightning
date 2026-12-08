((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d6e(d){var x=d.gfL(),w=A.dF(y.P.a(d.dK(0)))
x=new B.mg(w,x)
x.c=y.g.a(w.h(0,"team_ref"))
x.d=A.ap(w.h(0,"quote"))
return x},
mg:function mg(d,e){var _=this
_.d=_.c=null
_.a=d
_.b=e},
d70(d){var x=d.gfL(),w=A.dF(y.P.a(d.dK(0)))
x=new B.mh(w,x)
x.c=A.ap(w.h(0,"prototype_image"))
x.d=A.ap(w.h(0,"blur_hash"))
x.e=A.eV(w.h(0,"aspect_ratio"),y.i)
x.f=A.ap(w.h(0,"prototype_text"))
A.ap(w.h(0,"pt_image_width"))
y.X.a(w.h(0,"created_on"))
return x},
mh:function mh(d,e){var _=this
_.f=_.e=_.d=_.c=null
_.a=d
_.b=e},
cMC(d,e,f,g){var x=null
return new B.aKG(f,x,x,x,g,C.w,x,!1,x,!0,x,new B.aKH(e,d,g,x,x),x)},
aKG:function aKG(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
aKH:function aKH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cSI(d,e){return A.j6(A.cNr(d),A.cTa(),-1,null,!0,y.F)},
cSz(d,e){return A.j6(A.cHM(d),A.cRh(),-1,null,!0,y.Y)},
cDq(d,e){var x,w,v="personal_quotes"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a1():x).J("[DEFAULT]")
A.W(w,$.ac(),!0)
x=A.a9(new A.a0(w)).iT(v)}return A.j6(x,B.dm8(),-1,e,!1,y._)},
cSF(d,e){return A.j6(A.cLd(d),A.cSr(),-1,null,!0,y.v)},
cDr(d,e){var x,w,v="prototype_img"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a1():x).J("[DEFAULT]")
A.W(w,$.ac(),!0)
x=A.a9(new A.a0(w)).iT(v)}return A.j6(x,B.dmw(),-1,e,!1,y.H)},
aOK(d,e){var x=0,w=A.l(y.T),v,u,t
var $async$aOK=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!J.u(e.h(0,"prototypePublished"),!0)&&e.h(0,"prototypeShareToken")==null){v=null
x=1
break}x=3
return A.m(d.C("private").G("prototype").hX(0),$async$aOK)
case 3:u=g.dK(0)
t=u==null?null:J.K(u,"token")
if(t==null)t=e.h(0,"prototypeShareToken")
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aOK,w)},
adc(d,e,f,g){return B.dmD(d,e,f,g)},
dmD(d,e,f,g){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q
var $async$adc=A.h(function(h,i){if(h===1){t.push(i)
x=u}while(true)switch(x){case 0:if(e.length===0){x=1
break}u=4
x=7
return A.m(B.aOK(f,g),$async$adc)
case 7:s=i
x=s!=null&&s!==e?8:9
break
case 8:x=10
return A.m(d.P(0,A.x(["screen_builder_token",s],y.K,y.O)),$async$adc)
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
return A.k($async$adc,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[148]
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
B.aKG.prototype={
qQ(d){var x,w=A.c(d),v=this.aD6(d),u=v.gn0()
if(u==null)x=null
else{u=u.ap(C.jG)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.db(d,C.bp)
u=u==null?null:u.gdD()
u=(u==null?C.b3:u).bw(0,x)
w=w.z?D.ahY:C.ec
return v.zL(new A.bv(A.BD(w,C.eN,C.eN,u/14),y.a))}}
B.aKH.prototype={
B(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.ap(C.jG)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.db(d,C.bp)
v=v==null?w:v.gdD()
v=A.ao((v==null?C.b3:v).bw(0,x)/14,1,2)
A.cMB(d)
v=A.aV(8,4,v-1)
v.toString
u=A.b([this.d,new A.c3(1,C.ap,this.c,w)],y.p)
return A.Y(u,C.u,C.q,C.S,v,w)}}
var z=a.updateTypes(["mg(cw<w?>)","mh(cw<w?>)"]);(function installTearOffs(){var x=a._static_1
x(B,"dm8","d6e",0)
x(B,"dmw","d70",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.f4,[B.mg,B.mh])
w(B.aKG,A.Se)
w(B.aKH,A.ag)})()
A.e4(b.typeUniverse,JSON.parse('{"mg":{"f4":[]},"mh":{"f4":[]},"aKG":{"Z":[],"p":[]},"aKH":{"ag":[],"p":[]}}'))
var y=(function rtii(){var x=A.U
return{Y:x("jA"),p:x("E<p>"),P:x("aK<o,@>"),K:x("w"),_:x("mg"),H:x("mh"),v:x("km"),F:x("j1"),a:x("bv<fM>"),i:x("S"),X:x("aT?"),g:x("dG<w?>?"),O:x("w?"),T:x("o?"),n:x("~")}})();(function constants(){D.ahY=new A.dv(12,8,16,8)})()};
(a=>{a["J1TAU5MBuqHizsKvU3vvI4bxnQw="]=a.current})($__dart_deferred_initializers__);