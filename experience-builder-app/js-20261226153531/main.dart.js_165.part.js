/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
b7n(d){var x,w
if(d!=null)x=d.H("ideas")
else{x=$.w
w=(x==null?$.w=$.a7():x).K("[DEFAULT]")
A.X(w,$.ae(),!0)
x=A.ab(new A.a5(w)).j1("ideas")}return x},
d8L(d){var x,w,v,u,t=d.gez(),s=A.ep(y.y.a(d.dk(0)))
t=new C.h7(s,t)
y.v.a(s.h(0,"timestamp"))
x=y.z
t.d=x.a(s.h(0,"idea_initiator"))
t.e=A.al(s.h(0,"idea_title"))
t.f=A.al(s.h(0,"idea_body"))
w=y.u
t.r=A.du(s.h(0,"dot_vote"),w)
t.w=A.al(s.h(0,"theme_group"))
v=y.e
t.x=A.eb(s.h(0,"rating_bar"),v)
t.y=A.du(s.h(0,"dot_voters_avatar"),y.w)
u=s.h(0,"idea_color")
if(typeof u=="string")u=A.aSp(u)
else u=y.o.b(u)?u:null
t.z=u
x.a(s.h(0,"theme_ref"))
t.as=A.h2(s.h(0,"expand_bool"))
A.du(s.h(0,"ratings"),v)
A.du(s.h(0,"rater"),w)
t.ay=A.eb(s.h(0,"dot_vote_count"),v)
t.ch=A.du(s.h(0,"insight_refs"),w)
return t},
h7:function h7(d,e){var _=this
_.ch=_.ay=_.as=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=null
_.a=d
_.b=e},
bs5(d,e,f,g){var x=null
return new C.aO0(f,x,x,x,g,B.v,x,!1,x,!0,x,new C.aO1(e,d,g,x,x),x)},
aO0:function aO0(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
aO1:function aO1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
A=c[0]
B=c[2]
C=a.updateHolder(c[65],C)
D=c[184]
C.h7.prototype={
gaqo(){var x=this.r
return x==null?B.cO:x},
gaqp(){var x=this.y
return x==null?B.by:x},
gasl(){var x=this.ch
return x==null?B.cO:x},
aZW(){var x,w,v,u,t=this,s=t.a
y.v.a(s.h(0,"timestamp"))
x=y.z
t.d=x.a(s.h(0,"idea_initiator"))
t.e=A.al(s.h(0,"idea_title"))
t.f=A.al(s.h(0,"idea_body"))
w=y.u
t.r=A.du(s.h(0,"dot_vote"),w)
t.w=A.al(s.h(0,"theme_group"))
v=y.e
t.x=A.eb(s.h(0,"rating_bar"),v)
t.y=A.du(s.h(0,"dot_voters_avatar"),y.w)
u=s.h(0,"idea_color")
if(typeof u=="string")u=A.aSp(u)
else u=y.o.b(u)?u:null
t.z=u
x.a(s.h(0,"theme_ref"))
t.as=A.h2(s.h(0,"expand_bool"))
A.du(s.h(0,"ratings"),v)
A.du(s.h(0,"rater"),w)
t.ay=A.eb(s.h(0,"dot_vote_count"),v)
t.ch=A.du(s.h(0,"insight_refs"),w)},
k(d){var x=this.b
return"IdeasRecord(reference: "+x.gau(x)+", data: "+this.a.k(0)+")"},
gv(d){var x=this.b
return B.p.gv(x.gau(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof C.h7){x=this.b
x=x.gau(x)
w=e.b
w=x===w.gau(w)
x=w}else x=!1
return x}}
C.aO0.prototype={
pd(d){var x,w=A.c(d),v=this.aGP(d),u=v.gmw()
if(u==null)x=null
else{u=u.ar(B.hL)
u=u==null?null:u.r
x=u}if(x==null)x=14
u=A.d9(d,B.bj)
u=u==null?null:u.gdv()
u=(u==null?B.b3:u).bs(0,x)
w=w.z?D.aka:B.dM
return v.vf(new A.bs(A.zu(w,B.eY,B.eY,u/14),y.B))}}
C.aO1.prototype={
A(d){var x,w=null,v=this.e.a,u=w
if(v==null)v=u
else{v=v.ar(B.hL)
v=v==null?w:v.r}x=v
if(x==null)x=14
v=A.d9(d,B.bj)
v=v==null?w:v.gdv()
v=A.an((v==null?B.b3:v).bs(0,x)/14,1,2)
A.cRr(d)
v=A.aT(8,4,v-1)
v.toString
u=A.b([this.d,new A.bW(1,B.an,this.c,w)],y.l)
return A.a0(u,B.u,B.q,B.Q,v,w)}}
var z=a.updateTypes(["h7(ci<v?>)"]);(function installTearOffs(){var x=a._static_1
x(C,"dqH","d8L",0)})();(function inheritance(){var x=a.inherit
x(C.h7,A.eO)
x(C.aO0,A.TB)
x(C.aO1,A.a8)})()
A.dM(b.typeUniverse,JSON.parse('{"h7":{"eO":[]},"aO0":{"T":[],"j":[]},"aO1":{"a8":[],"j":[]}}'))
var y={o:A.Q("a1"),u:A.Q("cT<v?>"),l:A.Q("B<j>"),y:A.Q("au<f,@>"),w:A.Q("f"),B:A.Q("bs<fW>"),e:A.Q("y"),v:A.Q("aQ?"),z:A.Q("cT<v?>?")};(function constants(){D.aka=new A.dm(12,8,16,8)})()};
(a=>{a["07CcUtMbiXdcDWwbmA7R22ILOgI="]=a.current})($__dart_deferred_initializers__);