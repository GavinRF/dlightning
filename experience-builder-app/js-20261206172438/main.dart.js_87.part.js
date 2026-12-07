((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
czU(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ar(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.c([],y.x)
for(x=J.bH(l),w=y.B,v=y.e;x.A();){u=x.gU(x)
t=w.b(u)
s=!1
if(t){r=J.ar(u)
q=r.h(u,"id")
if(q==null)r=r.aI(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bp(t?q:J.K(u,"id"))
s=J.ar(u)
r=s.h(u,"text")
r=A.H(r==null?"":r)
s=A.BA(C.NN,v).h(0,s.h(u,"kind"))
m.push(new B.kP(p,r,s==null?C.hc:s))}}return m}o=new B.coB()
x=A.c([],y.x)
for(w=y.w,v=A.j2(o.$1(m.h(d,"competitor_features")),0,w),s=J.bH(v.a),r=v.b,v=new A.eM(s,r,A.G(v).i("eM<1>"));v.A();){n=v.c
n=n>=0?new A.b8(r+n,s.gU(s)):A.aK(A.dc())
x.push(new B.kP("old"+n.a,n.b,C.hc))}for(m=A.j2(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bH(m.a),v=m.b,m=new A.eM(w,v,A.G(m).i("eM<1>"));m.A();){s=m.c
s=s>=0?new A.b8(v+s,w.gU(w)):A.aK(A.dc())
x.push(new B.kP("oldweak"+s.a,s.b,C.Fx))}return x},
Gy:function Gy(d,e,f){this.c=d
this.a=e
this.b=f},
kP:function kP(d,e,f){this.a=d
this.b=e
this.c=f},
coB:function coB(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[52],B)
C=c[82]
B.Gy.prototype={
N(){return"FeatureKind."+this.b}}
B.kP.prototype={
akK(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kP(this.a,x,w)},
a_I(d){return this.akK(null,d)},
b8X(d){return this.akK(d,null)}}
var z=a.updateTypes([])
B.coB.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.c([],t)
for(x=J.bH(d);x.A();){w=A.H(x.gU(x))
v=A.bU("^new \\d+$",!0,!1)
u=D.q.ei(w)
t.push(v.b.test(u)?"":w)}}else t=A.c([],t)
return t},
$S:1132};(function inheritance(){var x=a.inherit
x(B.Gy,A.hn)
x(B.kP,A.x)
x(B.coB,A.ea)})()
var y={e:A.X("Gy"),x:A.X("D<kP>"),A:A.X("D<p>"),i:A.X("A<@>"),B:A.X("aL<@,@>"),w:A.X("p")};(function constants(){var x=a.makeConstList
C.hc=new B.Gy("Feature",0,"none")
C.Fw=new B.Gy("Strength",1,"strength")
C.Fx=new B.Gy("Weakness",2,"weakness")
C.NN=x([C.hc,C.Fw,C.Fx],A.X("D<Gy>"))})()};
(a=>{a["jGc1oR+ME3JHDUVhFPJgh/2ku0E="]=a.current})($__dart_deferred_initializers__);