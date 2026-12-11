((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCw(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.an(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b9(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.an(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bi(t?q:J.K(u,"id"))
s=J.an(u)
r=s.h(u,"text")
r=A.A(r==null?"":r)
s=A.Ht(C.Pm,v).h(0,s.h(u,"kind"))
m.push(new B.kx(p,r,s==null?C.hU:s))}}return m}o=new B.cqi()
x=A.b([],y.x)
for(w=y.w,v=A.hW(o.$1(m.h(d,"competitor_features")),0,w),s=J.b9(v.a),r=v.b,v=new A.ea(s,r,A.F(v).i("ea<1>"));v.v();){n=v.c
n=n>=0?new A.b_(r+n,s.gP(s)):A.aA(A.cZ())
x.push(new B.kx("old"+n.a,n.b,C.hU))}for(m=A.hW(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b9(m.a),v=m.b,m=new A.ea(w,v,A.F(m).i("ea<1>"));m.v();){s=m.c
s=s>=0?new A.b_(v+s,w.gP(w)):A.aA(A.cZ())
x.push(new B.kx("oldweak"+s.a,s.b,C.H8))}return x},
HC:function HC(d,e,f){this.c=d
this.a=e
this.b=f},
kx:function kx(d,e,f){this.a=d
this.b=e
this.c=f},
cqi:function cqi(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[56],B)
C=c[83]
B.HC.prototype={
K(){return"FeatureKind."+this.b}}
B.kx.prototype={
anD(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kx(this.a,x,w)},
a1v(d){return this.anD(null,d)},
bdy(d){return this.anD(d,null)}}
var z=a.updateTypes([])
B.cqi.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b9(d);x.v();){w=A.A(x.gP(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dE(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1142};(function inheritance(){var x=a.inherit
x(B.HC,A.hM)
x(B.kx,A.v)
x(B.cqi,A.e_)})()
var y={e:A.S("HC"),x:A.S("D<kx>"),A:A.S("D<m>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),w:A.S("m")};(function constants(){var x=a.makeConstList
C.hU=new B.HC("Feature",0,"none")
C.xI=new B.HC("Strength",1,"strength")
C.H8=new B.HC("Weakness",2,"weakness")
C.Pm=x([C.hU,C.xI,C.H8],A.S("D<HC>"))})()};
(a=>{a["rTqZuEs3PHyP/Bbbcn7007v15eY="]=a.current})($__dart_deferred_initializers__);