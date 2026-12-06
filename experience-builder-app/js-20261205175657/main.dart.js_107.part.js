((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
d4f(){var y=new C.cr(new Float64Array(16))
y.fa()
return new B.ata(y,$.ax())},
ata:function ata(d,e){var _=this
_.a=d
_.a6$=0
_.a1$=e
_.bw$=_.aD$=0},
d_f(d){var y=new C.cr(new Float64Array(16))
if(y.lE(d)===0)throw C.t(C.jv(d,"other","Matrix cannot be inverted"))
return y},
apf:function apf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
C=c[0]
A=c[2]
B=a.updateHolder(c[21],B)
B.ata.prototype={}
B.apf.prototype={
k(d){var y=this
return"[0] "+y.a.k(0)+"\n[1] "+y.b.k(0)+"\n[2] "+y.c.k(0)+"\n[3] "+y.d.k(0)+"\n"},
l(d,e){var y=this
if(e==null)return!1
return e instanceof B.apf&&y.d.l(0,e.d)&&y.c.l(0,e.c)&&y.b.l(0,e.b)&&y.a.l(0,e.a)},
gu(d){var y=this
return C.aH(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.ata,C.cJ)
y(B.apf,C.x)})()
C.eg(b.typeUniverse,JSON.parse('{"ata":{"cJ":["cr"],"bS":[],"b1":[]}}'))};
(a=>{a["40Dg5jjWAgRarGGtJYTAaImm1J8="]=a.current})($__dart_deferred_initializers__);