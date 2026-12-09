((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d5Q(d){var x=d.gfL(),w=A.dH(y.P.a(d.dL(0)))
x=new B.mf(w,x)
x.c=y.g.a(w.h(0,"team_ref"))
x.d=A.ao(w.h(0,"quote"))
return x},
mf:function mf(d,e){var _=this
_.d=_.c=null
_.a=d
_.b=e},
d6C(d){var x=d.gfL(),w=A.dH(y.P.a(d.dL(0)))
x=new B.mg(w,x)
x.c=A.ao(w.h(0,"prototype_image"))
x.d=A.ao(w.h(0,"blur_hash"))
x.e=A.eW(w.h(0,"aspect_ratio"),y.i)
x.f=A.ao(w.h(0,"prototype_text"))
A.ao(w.h(0,"pt_image_width"))
y.X.a(w.h(0,"created_on"))
return x},
mg:function mg(d,e){var _=this
_.f=_.e=_.d=_.c=null
_.a=d
_.b=e},
cMb(d,e,f,g){var x=null
return new B.aKO(f,x,x,x,g,C.w,x,!1,x,!0,x,new B.aKP(e,d,g,x,x),x)},
aKO:function aKO(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
aKP:function aKP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cSj(d,e){return A.j9(A.cN0(d),A.cSM(),-1,null,!0,y.F)},
cSa(d,e){return A.j9(A.cHi(d),A.cQS(),-1,null,!0,y.Y)},
cCV(d,e){var x,w,v="personal_quotes"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a4():x).J("[DEFAULT]")
A.W(w,$.ad(),!0)
x=A.ab(new A.a2(w)).iT(v)}return A.j9(x,B.dlH(),-1,e,!1,y._)},
cSg(d,e){return A.j9(A.cKM(d),A.cS2(),-1,null,!0,y.v)},
cCW(d,e){var x,w,v="prototype_img"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a4():x).J("[DEFAULT]")
A.W(w,$.ad(),!0)
x=A.ab(new A.a2(w)).iT(v)}return A.j9(x,B.dm4(),-1,e,!1,y.H)},
aOT(d,e){var x=0,w=A.l(y.T),v,u,t
var $async$aOT=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!J.u(e.h(0,"prototypePublished"),!0)&&e.h(0,"prototypeShareToken")==null){v=null
x=1
break}x=3
return A.m(d.C("private").I("prototype").hX(0),$async$aOT)
case 3:u=g.dL(0)
t=u==null?null:J.K(u,"token")
if(t==null)t=e.h(0,"prototypeShareToken")
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aOT,w)},
adh(d,e,f,g){return B.dmb(d,e,f,g)},
dmb(d,e,f,g){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q
var $async$adh=A.h(function(h,i){if(h===1){t.push(i)
x=u}while(true)switch(x){case 0:if(e.length===0){x=1
break}u=4
x=7
return A.m(B.aOT(f,g),$async$adh)
case 7:s=i
x=s!=null&&s!==e?8:9
break
case 8:x=10
return A.m(d.P(0,A.y(["screen_builder_token",s],y.K,y.O)),$async$adh)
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
return A.k($async$adh,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[146]
B.mf.prototype={
j(d){var x=this.b
return"PersonalQuotesRecord(reference: "+x.gaK(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return C.p.gu(x.gaK(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.mf){x=this.b
x=x.gaK(x)
w=e.b
w=x===w.gaK(w)
x=w}else x=!1
return x}}
B.mg.prototype={
j(d){var x=this.b
return"PrototypeImgRecord(reference: "+x.gaK(x)+", data: "+this.a.j(0)+")"},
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
B.aKO.prototype={
qS(d){var x,w=A.c(d),v=this.aDa(d),u=v.gn_()
if(u==null)x=null
else{u=u.ap(C.jG)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.db(d,C.bp)
u=u==null?null:u.gdD()
u=(u==null?C.b3:u).bt(0,x)
w=w.z?D.aip:C.eb
return v.zM(new A.bv(A.BG(w,C.eM,C.eM,u/14),y.a))}}
B.aKP.prototype={
B(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.ap(C.jG)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.db(d,C.bp)
v=v==null?w:v.gdD()
v=A.an((v==null?C.b3:v).bt(0,x)/14,1,2)
A.cMa(d)
v=A.aV(8,4,v-1)
v.toString
u=A.b([this.d,new A.c3(1,C.ap,this.c,w)],y.p)
return A.X(u,C.u,C.q,C.S,v,w)}}
var z=a.updateTypes(["mf(cy<x?>)","mg(cy<x?>)"]);(function installTearOffs(){var x=a._static_1
x(B,"dlH","d5Q",0)
x(B,"dm4","d6C",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.f5,[B.mf,B.mg])
w(B.aKO,A.Sg)
w(B.aKP,A.af)})()
A.e4(b.typeUniverse,JSON.parse('{"mf":{"f5":[]},"mg":{"f5":[]},"aKO":{"Y":[],"p":[]},"aKP":{"af":[],"p":[]}}'))
var y=(function rtii(){var x=A.U
return{Y:x("jB"),p:x("E<p>"),P:x("aK<o,@>"),K:x("x"),_:x("mf"),H:x("mg"),v:x("km"),F:x("j4"),a:x("bv<fN>"),i:x("S"),X:x("aU?"),g:x("dG<x?>?"),O:x("x?"),T:x("o?"),n:x("~")}})();(function constants(){D.aip=new A.du(12,8,16,8)})()};
(a=>{a["o+WVoKE7Vt+/h/7oj4t9GOiGME8="]=a.current})($__dart_deferred_initializers__);