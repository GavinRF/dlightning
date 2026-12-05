((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
d3q(){var y=new C.cs(new Float64Array(16))
y.f8()
return new B.asX(y,$.ay())},
asX:function asX(d,e){var _=this
_.a=d
_.a7$=0
_.a3$=e
_.bw$=_.aD$=0},
cZr(d){var y=new C.cs(new Float64Array(16))
if(y.lz(d)===0)throw C.t(C.ju(d,"other","Matrix cannot be inverted"))
return y},
aoZ:function aoZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
C=c[0]
A=c[2]
B=a.updateHolder(c[21],B)
B.asX.prototype={}
B.aoZ.prototype={
k(d){var y=this
return"[0] "+y.a.k(0)+"\n[1] "+y.b.k(0)+"\n[2] "+y.c.k(0)+"\n[3] "+y.d.k(0)+"\n"},
l(d,e){var y=this
if(e==null)return!1
return e instanceof B.aoZ&&y.d.l(0,e.d)&&y.c.l(0,e.c)&&y.b.l(0,e.b)&&y.a.l(0,e.a)},
gu(d){var y=this
return C.aG(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.asX,C.cJ)
y(B.aoZ,C.x)})()
C.en(b.typeUniverse,JSON.parse('{"asX":{"cJ":["cs"],"bT":[],"b1":[]}}'))};
(a=>{a["2Sv/iJ1cQeWVPXsElbPyOvTc95I="]=a.current})($__dart_deferred_initializers__);