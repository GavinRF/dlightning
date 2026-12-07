((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d2P(d){var x=d.gfE(),w=A.dA(y.P.a(d.ec(0)))
x=new B.lZ(w,x)
x.c=y.g.a(w.h(0,"team_ref"))
x.d=A.at(w.h(0,"quote"))
return x},
lZ:function lZ(d,e){var _=this
_.d=_.c=null
_.a=d
_.b=e},
d3B(d){var x=d.gfE(),w=A.dA(y.P.a(d.ec(0)))
x=new B.m0(w,x)
x.c=A.at(w.h(0,"prototype_image"))
x.d=A.at(w.h(0,"blur_hash"))
x.e=A.eS(w.h(0,"aspect_ratio"),y.i)
x.f=A.at(w.h(0,"prototype_text"))
A.at(w.h(0,"pt_image_width"))
y.X.a(w.h(0,"created_on"))
return x},
m0:function m0(d,e){var _=this
_.f=_.e=_.d=_.c=null
_.a=d
_.b=e},
cJy(d,e,f,g){var x=null
return new B.aIC(f,x,x,x,g,C.w,x,!1,x,!0,x,new B.aID(e,d,g,x,x),x)},
aIC:function aIC(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
aID:function aID(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cPo(d,e){return A.iz(A.cKn(d),A.cPP(),-1,null,!0,y.F)},
cPf(d,e){return A.iz(A.cF1(d),A.cO1(),-1,null,!0,y.Y)},
cAJ(d,e){var x,w,v="personal_quotes"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a0():x).G("[DEFAULT]")
A.T(w,$.ad(),!0)
x=A.a7(new A.Z(w)).iN(v)}return A.iz(x,B.dio(),-1,e,!1,y._)},
cPl(d,e){return A.iz(A.cIm(d),A.cP8(),-1,null,!0,y.v)},
cAK(d,e){var x,w,v="prototype_img"
if(d!=null)x=d.C(v)
else{x=$.v
w=(x==null?$.v=$.a0():x).G("[DEFAULT]")
A.T(w,$.ad(),!0)
x=A.a7(new A.Z(w)).iN(v)}return A.iz(x,B.diM(),-1,e,!1,y.H)},
aM8(d,e){var x=0,w=A.l(y.T),v,u,t
var $async$aM8=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!J.u(e.h(0,"prototypePublished"),!0)&&e.h(0,"prototypeShareToken")==null){v=null
x=1
break}x=3
return A.m(d.C("private").F("prototype").it(0),$async$aM8)
case 3:u=g.ec(0)
t=u==null?null:J.K(u,"token")
if(t==null)t=e.h(0,"prototypeShareToken")
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aM8,w)},
abW(d,e,f,g){return B.diS(d,e,f,g)},
diS(d,e,f,g){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q
var $async$abW=A.h(function(h,i){if(h===1){t.push(i)
x=u}while(true)switch(x){case 0:if(e.length===0){x=1
break}u=4
x=7
return A.m(B.aM8(f,g),$async$abW)
case 7:s=i
x=s!=null&&s!==e?8:9
break
case 8:x=10
return A.m(d.P(0,A.w(["screen_builder_token",s],y.K,y.O)),$async$abW)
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
return A.k($async$abW,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[140]
B.lZ.prototype={
k(d){var x=this.b
return"PersonalQuotesRecord(reference: "+x.gaJ(x)+", data: "+this.a.k(0)+")"},
gu(d){var x=this.b
return C.q.gu(x.gaJ(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.lZ){x=this.b
x=x.gaJ(x)
w=e.b
w=x===w.gaJ(w)
x=w}else x=!1
return x}}
B.m0.prototype={
k(d){var x=this.b
return"PrototypeImgRecord(reference: "+x.gaJ(x)+", data: "+this.a.k(0)+")"},
gu(d){var x=this.b
return C.q.gu(x.gaJ(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.m0){x=this.b
x=x.gaJ(x)
w=e.b
w=x===w.gaJ(w)
x=w}else x=!1
return x}}
B.aIC.prototype={
qO(d){var x,w=A.b(d),v=this.aBt(d),u=v.gmL()
if(u==null)x=null
else{u=u.ap(C.jB)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.d7(d,C.br)
u=u==null?null:u.gdA()
u=(u==null?C.b5:u).bH(0,x)
w=w.z?D.agK:C.fc
return v.zh(new A.bq(A.B6(w,C.fa,C.fa,u/14),y.a))}}
B.aID.prototype={
B(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.ap(C.jB)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.d7(d,C.br)
v=v==null?w:v.gdA()
v=A.aq((v==null?C.b5:v).bH(0,x)/14,1,2)
A.cJx(d)
v=A.aV(8,4,v-1)
v.toString
u=A.c([this.d,new A.c3(1,C.aq,this.c,w)],y.p)
return A.Y(u,C.u,C.p,C.S,v,w)}}
var z=a.updateTypes(["lZ(cw<x?>)","m0(cw<x?>)"]);(function installTearOffs(){var x=a._static_1
x(B,"dio","d2P",0)
x(B,"diM","d3B",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eZ,[B.lZ,B.m0])
w(B.aIC,A.Rw)
w(B.aID,A.ah)})()
A.e6(b.typeUniverse,JSON.parse('{"lZ":{"eZ":[]},"m0":{"eZ":[]},"aIC":{"a1":[],"o":[]},"aID":{"ah":[],"o":[]}}'))
var y=(function rtii(){var x=A.X
return{Y:x("jl"),p:x("D<o>"),P:x("aL<p,@>"),K:x("x"),_:x("lZ"),H:x("m0"),v:x("k9"),F:x("iO"),a:x("bq<fE>"),i:x("R"),X:x("aO?"),g:x("eL<x?>?"),O:x("x?"),T:x("p?"),n:x("~")}})();(function constants(){D.agK=new A.ds(12,8,16,8)})()};
(a=>{a["IKlN8YsHL/LNMqQI12fzhi87PIA="]=a.current})($__dart_deferred_initializers__);