((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCA(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.aq(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.bg(l),w=y.B,v=y.e;x.A();){u=x.gS(x)
t=w.b(u)
s=!1
if(t){r=J.aq(u)
q=r.h(u,"id")
if(q==null)r=r.aI(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.bu(t?q:J.K(u,"id"))
s=J.aq(u)
r=s.h(u,"text")
r=A.D(r==null?"":r)
s=A.H4(C.OB,v).h(0,s.h(u,"kind"))
m.push(new B.kA(p,r,s==null?C.hV:s))}}return m}o=new B.cqR()
x=A.b([],y.x)
for(w=y.w,v=A.ip(o.$1(m.h(d,"competitor_features")),0,w),s=J.bg(v.a),r=v.b,v=new A.em(s,r,A.G(v).i("em<1>"));v.A();){n=v.c
n=n>=0?new A.b4(r+n,s.gS(s)):A.aH(A.d1())
x.push(new B.kA("old"+n.a,n.b,C.hV))}for(m=A.ip(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bg(m.a),v=m.b,m=new A.em(w,v,A.G(m).i("em<1>"));m.A();){s=m.c
s=s>=0?new A.b4(v+s,w.gS(w)):A.aH(A.d1())
x.push(new B.kA("oldweak"+s.a,s.b,C.Gm))}return x},
Hd:function Hd(d,e,f){this.c=d
this.a=e
this.b=f},
kA:function kA(d,e,f){this.a=d
this.b=e
this.c=f},
cqR:function cqR(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[52],B)
C=c[84]
B.Hd.prototype={
M(){return"FeatureKind."+this.b}}
B.kA.prototype={
ame(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kA(this.a,x,w)},
a0M(d){return this.ame(null,d)},
bb0(d){return this.ame(d,null)}}
var z=a.updateTypes([])
B.cqR.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bg(d);x.A();){w=A.D(x.gS(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dG(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1148};(function inheritance(){var x=a.inherit
x(B.Hd,A.hA)
x(B.kA,A.w)
x(B.cqR,A.e_)})()
var y={e:A.U("Hd"),x:A.U("E<kA>"),A:A.U("E<o>"),i:A.U("y<@>"),B:A.U("aK<@,@>"),w:A.U("o")};(function constants(){var x=a.makeConstList
C.hV=new B.Hd("Feature",0,"none")
C.xx=new B.Hd("Strength",1,"strength")
C.Gm=new B.Hd("Weakness",2,"weakness")
C.OB=x([C.hV,C.xx,C.Gm],A.U("E<Hd>"))})()};
(a=>{a["r7sNG0QY82wYcoEnqAHi/D9Obck="]=a.current})($__dart_deferred_initializers__);