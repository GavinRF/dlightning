((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cC4(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ar(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.bb(l),w=y.B,v=y.e;x.v();){u=x.gR(x)
t=w.b(u)
s=!1
if(t){r=J.ar(u)
q=r.h(u,"id")
if(q==null)r=r.aJ(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bu(t?q:J.K(u,"id"))
s=J.ar(u)
r=s.h(u,"text")
r=A.D(r==null?"":r)
s=A.H6(C.OW,v).h(0,s.h(u,"kind"))
m.push(new B.kB(p,r,s==null?C.hT:s))}}return m}o=new B.cql()
x=A.b([],y.x)
for(w=y.w,v=A.ir(o.$1(m.h(d,"competitor_features")),0,w),s=J.bb(v.a),r=v.b,v=new A.em(s,r,A.G(v).i("em<1>"));v.v();){n=v.c
n=n>=0?new A.b5(r+n,s.gR(s)):A.aG(A.d0())
x.push(new B.kB("old"+n.a,n.b,C.hT))}for(m=A.ir(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bb(m.a),v=m.b,m=new A.em(w,v,A.G(m).i("em<1>"));m.v();){s=m.c
s=s>=0?new A.b5(v+s,w.gR(w)):A.aG(A.d0())
x.push(new B.kB("oldweak"+s.a,s.b,C.GI))}return x},
Hf:function Hf(d,e,f){this.c=d
this.a=e
this.b=f},
kB:function kB(d,e,f){this.a=d
this.b=e
this.c=f},
cql:function cql(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[52],B)
C=c[83]
B.Hf.prototype={
M(){return"FeatureKind."+this.b}}
B.kB.prototype={
amg(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a0M(d){return this.amg(null,d)},
bb5(d){return this.amg(d,null)}}
var z=a.updateTypes([])
B.cql.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bb(d);x.v();){w=A.D(x.gR(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dG(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1152};(function inheritance(){var x=a.inherit
x(B.Hf,A.hA)
x(B.kB,A.x)
x(B.cql,A.e_)})()
var y={e:A.U("Hf"),x:A.U("E<kB>"),A:A.U("E<o>"),i:A.U("w<@>"),B:A.U("aK<@,@>"),w:A.U("o")};(function constants(){var x=a.makeConstList
C.hT=new B.Hf("Feature",0,"none")
C.xA=new B.Hf("Strength",1,"strength")
C.GI=new B.Hf("Weakness",2,"weakness")
C.OW=x([C.hT,C.xA,C.GI],A.U("E<Hf>"))})()};
(a=>{a["8WzD2Y83e2IUfvJHNNafuiJ97U4="]=a.current})($__dart_deferred_initializers__);