((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
d5m(){var y=new C.cq(new Float64Array(16))
y.fc()
return new B.atF(y,$.ay())},
atF:function atF(d,e){var _=this
_.a=d
_.a5$=0
_.a2$=e
_.bv$=_.aF$=0},
d0l(d){var y=new C.cq(new Float64Array(16))
if(y.lJ(d)===0)throw C.t(C.jf(d,"other","Matrix cannot be inverted"))
return y},
apL:function apL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
C=c[0]
A=c[2]
B=a.updateHolder(c[22],B)
B.atF.prototype={}
B.apL.prototype={
k(d){var y=this
return"[0] "+y.a.k(0)+"\n[1] "+y.b.k(0)+"\n[2] "+y.c.k(0)+"\n[3] "+y.d.k(0)+"\n"},
l(d,e){var y=this
if(e==null)return!1
return e instanceof B.apL&&y.d.l(0,e.d)&&y.c.l(0,e.c)&&y.b.l(0,e.b)&&y.a.l(0,e.a)},
gu(d){var y=this
return C.aH(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.atF,C.cL)
y(B.apL,C.x)})()
C.ei(b.typeUniverse,JSON.parse('{"atF":{"cL":["cq"],"bV":[],"b1":[]}}'))};
(a=>{a["tgPm0RzvZUZs16gHhXmOk+c0T+4="]=a.current})($__dart_deferred_initializers__);