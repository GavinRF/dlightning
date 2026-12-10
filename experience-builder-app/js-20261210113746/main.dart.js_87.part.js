((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cC0(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.am(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b9(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.am(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bi(t?q:J.K(u,"id"))
s=J.am(u)
r=s.h(u,"text")
r=A.A(r==null?"":r)
s=A.Hr(C.Pj,v).h(0,s.h(u,"kind"))
m.push(new B.kw(p,r,s==null?C.hS:s))}}return m}o=new B.cpH()
x=A.b([],y.x)
for(w=y.w,v=A.hV(o.$1(m.h(d,"competitor_features")),0,w),s=J.b9(v.a),r=v.b,v=new A.e9(s,r,A.F(v).i("e9<1>"));v.v();){n=v.c
n=n>=0?new A.aZ(r+n,s.gP(s)):A.aA(A.cY())
x.push(new B.kw("old"+n.a,n.b,C.hS))}for(m=A.hV(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b9(m.a),v=m.b,m=new A.e9(w,v,A.F(m).i("e9<1>"));m.v();){s=m.c
s=s>=0?new A.aZ(v+s,w.gP(w)):A.aA(A.cY())
x.push(new B.kw("oldweak"+s.a,s.b,C.H6))}return x},
HA:function HA(d,e,f){this.c=d
this.a=e
this.b=f},
kw:function kw(d,e,f){this.a=d
this.b=e
this.c=f},
cpH:function cpH(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[55],B)
C=c[82]
B.HA.prototype={
J(){return"FeatureKind."+this.b}}
B.kw.prototype={
anj(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kw(this.a,x,w)},
a1i(d){return this.anj(null,d)},
bd_(d){return this.anj(d,null)}}
var z=a.updateTypes([])
B.cpH.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b9(d);x.v();){w=A.A(x.gP(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dF(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1139};(function inheritance(){var x=a.inherit
x(B.HA,A.hL)
x(B.kw,A.v)
x(B.cpH,A.dZ)})()
var y={e:A.S("HA"),x:A.S("E<kw>"),A:A.S("E<m>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),w:A.S("m")};(function constants(){var x=a.makeConstList
C.hS=new B.HA("Feature",0,"none")
C.xF=new B.HA("Strength",1,"strength")
C.H6=new B.HA("Weakness",2,"weakness")
C.Pj=x([C.hS,C.xF,C.H6],A.S("E<HA>"))})()};
(a=>{a["GzGxjLEDubNtsho6KsSwT6SsEwg="]=a.current})($__dart_deferred_initializers__);