((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
d5q(){var y=new C.cr(new Float64Array(16))
y.fc()
return new B.atv(y,$.ax())},
atv:function atv(d,e){var _=this
_.a=d
_.a6$=0
_.a2$=e
_.bw$=_.aE$=0},
d0p(d){var y=new C.cr(new Float64Array(16))
if(y.lI(d)===0)throw C.t(C.jy(d,"other","Matrix cannot be inverted"))
return y},
apB:function apB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
C=c[0]
A=c[2]
B=a.updateHolder(c[21],B)
B.atv.prototype={}
B.apB.prototype={
k(d){var y=this
return"[0] "+y.a.k(0)+"\n[1] "+y.b.k(0)+"\n[2] "+y.c.k(0)+"\n[3] "+y.d.k(0)+"\n"},
l(d,e){var y=this
if(e==null)return!1
return e instanceof B.apB&&y.d.l(0,e.d)&&y.c.l(0,e.c)&&y.b.l(0,e.b)&&y.a.l(0,e.a)},
gu(d){var y=this
return C.aH(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.atv,C.cJ)
y(B.apB,C.x)})()
C.ef(b.typeUniverse,JSON.parse('{"atv":{"cJ":["cr"],"bT":[],"b1":[]}}'))};
(a=>{a["XzaNxXkNE7c+Kg5bNpkiKx9xXXI="]=a.current})($__dart_deferred_initializers__);