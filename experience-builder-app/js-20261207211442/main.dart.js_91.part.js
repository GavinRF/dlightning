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
m.push(new B.kB(p,r,s==null?C.hV:s))}}return m}o=new B.cqW()
x=A.b([],y.x)
for(w=y.w,v=A.io(o.$1(m.h(d,"competitor_features")),0,w),s=J.bg(v.a),r=v.b,v=new A.em(s,r,A.G(v).i("em<1>"));v.A();){n=v.c
n=n>=0?new A.b4(r+n,s.gS(s)):A.aH(A.d1())
x.push(new B.kB("old"+n.a,n.b,C.hV))}for(m=A.io(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bg(m.a),v=m.b,m=new A.em(w,v,A.G(m).i("em<1>"));m.A();){s=m.c
s=s>=0?new A.b4(v+s,w.gS(w)):A.aH(A.d1())
x.push(new B.kB("oldweak"+s.a,s.b,C.Gl))}return x},
Hb:function Hb(d,e,f){this.c=d
this.a=e
this.b=f},
kB:function kB(d,e,f){this.a=d
this.b=e
this.c=f},
cqW:function cqW(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[52],B)
C=c[84]
B.Hb.prototype={
M(){return"FeatureKind."+this.b}}
B.kB.prototype={
ame(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kB(this.a,x,w)},
a0K(d){return this.ame(null,d)},
bb1(d){return this.ame(d,null)}}
var z=a.updateTypes([])
B.cqW.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bg(d);x.A();){w=A.C(x.gS(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dG(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1147};(function inheritance(){var x=a.inherit
x(B.Hb,A.hz)
x(B.kB,A.w)
x(B.cqW,A.e3)})()
var y={e:A.V("Hb"),x:A.V("E<kB>"),A:A.V("E<o>"),i:A.V("y<@>"),B:A.V("aK<@,@>"),w:A.V("o")};(function constants(){var x=a.makeConstList
C.hV=new B.Hb("Feature",0,"none")
C.xx=new B.Hb("Strength",1,"strength")
C.Gl=new B.Hb("Weakness",2,"weakness")
C.OC=x([C.hV,C.xx,C.Gl],A.V("E<Hb>"))})()};
(a=>{a["4itocGeMP3W0tGBkYj8awbmmoz0="]=a.current})($__dart_deferred_initializers__);