((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
d2t(){var y=new C.cx(new Float64Array(16))
y.fl()
return new B.asQ(y,$.ay())},
asQ:function asQ(d,e){var _=this
_.a=d
_.a6$=0
_.a3$=e
_.bw$=_.aB$=0},
cYx(d){var y=new C.cx(new Float64Array(16))
if(y.lz(d)===0)throw C.t(C.jz(d,"other","Matrix cannot be inverted"))
return y},
aoU:function aoU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
C=c[0]
A=c[2]
B=a.updateHolder(c[21],B)
B.asQ.prototype={}
B.aoU.prototype={
k(d){var y=this
return"[0] "+y.a.k(0)+"\n[1] "+y.b.k(0)+"\n[2] "+y.c.k(0)+"\n[3] "+y.d.k(0)+"\n"},
l(d,e){var y=this
if(e==null)return!1
return e instanceof B.aoU&&y.d.l(0,e.d)&&y.c.l(0,e.c)&&y.b.l(0,e.b)&&y.a.l(0,e.a)},
gu(d){var y=this
return C.aG(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.asQ,C.cN)
y(B.aoU,C.x)})()
C.er(b.typeUniverse,JSON.parse('{"asQ":{"cN":["cx"],"bT":[],"b2":[]}}'))};
(a=>{a["pXJuRs5dFD4iEn1axk6D/fZtAKc="]=a.current})($__dart_deferred_initializers__);