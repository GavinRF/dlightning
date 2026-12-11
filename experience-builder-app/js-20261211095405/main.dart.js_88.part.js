((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCA(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.an(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.ba(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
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
m.push(new B.ky(p,r,s==null?C.hU:s))}}return m}o=new B.cqm()
x=A.b([],y.x)
for(w=y.w,v=A.hV(o.$1(m.h(d,"competitor_features")),0,w),s=J.ba(v.a),r=v.b,v=new A.ea(s,r,A.F(v).i("ea<1>"));v.v();){n=v.c
n=n>=0?new A.b_(r+n,s.gP(s)):A.aA(A.cZ())
x.push(new B.ky("old"+n.a,n.b,C.hU))}for(m=A.hV(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.ba(m.a),v=m.b,m=new A.ea(w,v,A.F(m).i("ea<1>"));m.v();){s=m.c
s=s>=0?new A.b_(v+s,w.gP(w)):A.aA(A.cZ())
x.push(new B.ky("oldweak"+s.a,s.b,C.H7))}return x},
HC:function HC(d,e,f){this.c=d
this.a=e
this.b=f},
ky:function ky(d,e,f){this.a=d
this.b=e
this.c=f},
cqm:function cqm(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[56],B)
C=c[83]
B.HC.prototype={
J(){return"FeatureKind."+this.b}}
B.ky.prototype={
anF(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.ky(this.a,x,w)},
a1x(d){return this.anF(null,d)},
bdC(d){return this.anF(d,null)}}
var z=a.updateTypes([])
B.cqm.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.ba(d);x.v();){w=A.A(x.gP(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dE(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1142};(function inheritance(){var x=a.inherit
x(B.HC,A.hL)
x(B.ky,A.v)
x(B.cqm,A.e_)})()
var y={e:A.S("HC"),x:A.S("D<ky>"),A:A.S("D<m>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),w:A.S("m")};(function constants(){var x=a.makeConstList
C.hU=new B.HC("Feature",0,"none")
C.xI=new B.HC("Strength",1,"strength")
C.H7=new B.HC("Weakness",2,"weakness")
C.Pm=x([C.hU,C.xI,C.H7],A.S("D<HC>"))})()};
(a=>{a["7E8REQ2lbA8SwtB9V9Qd5DlDixQ="]=a.current})($__dart_deferred_initializers__);