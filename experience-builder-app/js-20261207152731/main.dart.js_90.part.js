((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCz(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ap(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.bg(l),w=y.B,v=y.e;x.A();){u=x.gS(x)
t=w.b(u)
s=!1
if(t){r=J.ap(u)
q=r.h(u,"id")
if(q==null)r=r.aI(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bu(t?q:J.K(u,"id"))
s=J.ap(u)
r=s.h(u,"text")
r=A.C(r==null?"":r)
s=A.H2(C.OC,v).h(0,s.h(u,"kind"))
m.push(new B.kC(p,r,s==null?C.hV:s))}}return m}o=new B.cr_()
x=A.b([],y.x)
for(w=y.w,v=A.io(o.$1(m.h(d,"competitor_features")),0,w),s=J.bg(v.a),r=v.b,v=new A.em(s,r,A.G(v).i("em<1>"));v.A();){n=v.c
n=n>=0?new A.b5(r+n,s.gS(s)):A.aH(A.d0())
x.push(new B.kC("old"+n.a,n.b,C.hV))}for(m=A.io(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bg(m.a),v=m.b,m=new A.em(w,v,A.G(m).i("em<1>"));m.A();){s=m.c
s=s>=0?new A.b5(v+s,w.gS(w)):A.aH(A.d0())
x.push(new B.kC("oldweak"+s.a,s.b,C.Gl))}return x},
Hb:function Hb(d,e,f){this.c=d
this.a=e
this.b=f},
kC:function kC(d,e,f){this.a=d
this.b=e
this.c=f},
cr_:function cr_(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[53],B)
C=c[83]
B.Hb.prototype={
M(){return"FeatureKind."+this.b}}
B.kC.prototype={
amc(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kC(this.a,x,w)},
a0J(d){return this.amc(null,d)},
bb_(d){return this.amc(d,null)}}
var z=a.updateTypes([])
B.cr_.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bg(d);x.A();){w=A.C(x.gS(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dG(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1145};(function inheritance(){var x=a.inherit
x(B.Hb,A.hz)
x(B.kC,A.w)
x(B.cr_,A.e7)})()
var y={e:A.W("Hb"),x:A.W("E<kC>"),A:A.W("E<o>"),i:A.W("y<@>"),B:A.W("aL<@,@>"),w:A.W("o")};(function constants(){var x=a.makeConstList
C.hV=new B.Hb("Feature",0,"none")
C.xw=new B.Hb("Strength",1,"strength")
C.Gl=new B.Hb("Weakness",2,"weakness")
C.OC=x([C.hV,C.xw,C.Gl],A.W("E<Hb>"))})()};
(a=>{a["CYJWmZ9QyWlNOK3H24eAdHfD/bc="]=a.current})($__dart_deferred_initializers__);