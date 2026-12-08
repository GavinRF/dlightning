((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
cCu(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ap(d),l=m.h(d,"features")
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
r=A.D(r==null?"":r)
s=A.H3(C.OB,v).h(0,s.h(u,"kind"))
m.push(new B.kA(p,r,s==null?C.hV:s))}}return m}o=new B.cqT()
x=A.b([],y.x)
for(w=y.w,v=A.io(o.$1(m.h(d,"competitor_features")),0,w),s=J.bg(v.a),r=v.b,v=new A.em(s,r,A.G(v).i("em<1>"));v.A();){n=v.c
n=n>=0?new A.b4(r+n,s.gS(s)):A.aH(A.d1())
x.push(new B.kA("old"+n.a,n.b,C.hV))}for(m=A.io(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.bg(m.a),v=m.b,m=new A.em(w,v,A.G(m).i("em<1>"));m.A();){s=m.c
s=s>=0?new A.b4(v+s,w.gS(w)):A.aH(A.d1())
x.push(new B.kA("oldweak"+s.a,s.b,C.Gm))}return x},
Hc:function Hc(d,e,f){this.c=d
this.a=e
this.b=f},
kA:function kA(d,e,f){this.a=d
this.b=e
this.c=f},
cqT:function cqT(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[52],B)
C=c[84]
B.Hc.prototype={
M(){return"FeatureKind."+this.b}}
B.kA.prototype={
ame(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kA(this.a,x,w)},
a0L(d){return this.ame(null,d)},
bb0(d){return this.ame(d,null)}}
var z=a.updateTypes([])
B.cqT.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.bg(d);x.A();){w=A.D(x.gS(x))
v=A.bJ("^new \\d+$",!0,!1)
u=D.p.dF(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1148};(function inheritance(){var x=a.inherit
x(B.Hc,A.hz)
x(B.kA,A.w)
x(B.cqT,A.e_)})()
var y={e:A.U("Hc"),x:A.U("E<kA>"),A:A.U("E<o>"),i:A.U("y<@>"),B:A.U("aK<@,@>"),w:A.U("o")};(function constants(){var x=a.makeConstList
C.hV=new B.Hc("Feature",0,"none")
C.xx=new B.Hc("Strength",1,"strength")
C.Gm=new B.Hc("Weakness",2,"weakness")
C.OB=x([C.hV,C.xx,C.Gm],A.U("E<Hc>"))})()};
(a=>{a["6BtUnWfHXZGxmCHOa7Ug5+joOTE="]=a.current})($__dart_deferred_initializers__);