((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
czC(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.aq(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b9(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.aq(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bs(t?q:J.K(u,"id"))
s=J.aq(u)
r=s.h(u,"text")
r=A.C(r==null?"":r)
s=A.H4(C.Pa,v).h(0,s.h(u,"kind"))
m.push(new B.ks(p,r,s==null?C.hT:s))}}return m}o=new B.cnM()
x=A.b([],y.x)
for(w=y.w,v=A.is(o.$1(m.h(d,"competitor_features")),0,w),s=J.b9(v.a),r=v.b,v=new A.ek(s,r,A.F(v).i("ek<1>"));v.v();){n=v.c
n=n>=0?new A.b0(r+n,s.gP(s)):A.aA(A.cY())
x.push(new B.ks("old"+n.a,n.b,C.hT))}for(m=A.is(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b9(m.a),v=m.b,m=new A.ek(w,v,A.F(m).i("ek<1>"));m.v();){s=m.c
s=s>=0?new A.b0(v+s,w.gP(w)):A.aA(A.cY())
x.push(new B.ks("oldweak"+s.a,s.b,C.GX))}return x},
Hd:function Hd(d,e,f){this.c=d
this.a=e
this.b=f},
ks:function ks(d,e,f){this.a=d
this.b=e
this.c=f},
cnM:function cnM(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[54],B)
C=c[81]
B.Hd.prototype={
L(){return"FeatureKind."+this.b}}
B.ks.prototype={
amg(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.ks(this.a,x,w)},
a0N(d){return this.amg(null,d)},
bbw(d){return this.amg(d,null)}}
var z=a.updateTypes([])
B.cnM.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b9(d);x.v();){w=A.C(x.gP(x))
v=A.bH("^new \\d+$",!0,!1)
u=D.p.dJ(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1126};(function inheritance(){var x=a.inherit
x(B.Hd,A.hL)
x(B.ks,A.x)
x(B.cnM,A.e2)})()
var y={e:A.T("Hd"),x:A.T("D<ks>"),A:A.T("D<n>"),i:A.T("w<@>"),B:A.T("aE<@,@>"),w:A.T("n")};(function constants(){var x=a.makeConstList
C.hT=new B.Hd("Feature",0,"none")
C.xA=new B.Hd("Strength",1,"strength")
C.GX=new B.Hd("Weakness",2,"weakness")
C.Pa=x([C.hT,C.xA,C.GX],A.T("D<Hd>"))})()};
(a=>{a["fsgdrW0pwrN+iguH1tZH7VbK8WE="]=a.current})($__dart_deferred_initializers__);