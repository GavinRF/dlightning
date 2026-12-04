((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
d2E(){var y=new C.cy(new Float64Array(16))
y.fl()
return new B.asN(y,$.ax())},
asN:function asN(d,e){var _=this
_.a=d
_.a6$=0
_.a3$=e
_.bw$=_.aB$=0},
cYI(d){var y=new C.cy(new Float64Array(16))
if(y.lz(d)===0)throw C.t(C.jA(d,"other","Matrix cannot be inverted"))
return y},
aoS:function aoS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
C=c[0]
A=c[2]
B=a.updateHolder(c[21],B)
B.asN.prototype={}
B.aoS.prototype={
k(d){var y=this
return"[0] "+y.a.k(0)+"\n[1] "+y.b.k(0)+"\n[2] "+y.c.k(0)+"\n[3] "+y.d.k(0)+"\n"},
l(d,e){var y=this
if(e==null)return!1
return e instanceof B.aoS&&y.d.l(0,e.d)&&y.c.l(0,e.c)&&y.b.l(0,e.b)&&y.a.l(0,e.a)},
gu(d){var y=this
return C.aG(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.asN,C.cN)
y(B.aoS,C.x)})()
C.er(b.typeUniverse,JSON.parse('{"asN":{"cN":["cy"],"bU":[],"b2":[]}}'))};
(a=>{a["7XprERfQpZsXkgzvNrGlTdq2k7I="]=a.current})($__dart_deferred_initializers__);