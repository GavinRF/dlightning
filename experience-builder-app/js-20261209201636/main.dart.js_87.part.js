((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
czw(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.ap(d),l=m.h(d,"features")
if(y.i.b(l)){m=A.b([],y.x)
for(x=J.b9(l),w=y.B,v=y.e;x.v();){u=x.gP(x)
t=w.b(u)
s=!1
if(t){r=J.ap(u)
q=r.h(u,"id")
if(q==null)r=r.aE(u,"id")
else r=!0
if(r)s=typeof q=="string"}else q=null
if(s){p=A.br(t?q:J.K(u,"id"))
s=J.ap(u)
r=s.h(u,"text")
r=A.C(r==null?"":r)
s=A.H5(C.Pa,v).h(0,s.h(u,"kind"))
m.push(new B.kq(p,r,s==null?C.hT:s))}}return m}o=new B.cnF()
x=A.b([],y.x)
for(w=y.w,v=A.iq(o.$1(m.h(d,"competitor_features")),0,w),s=J.b9(v.a),r=v.b,v=new A.ej(s,r,A.F(v).i("ej<1>"));v.v();){n=v.c
n=n>=0?new A.b0(r+n,s.gP(s)):A.aA(A.cW())
x.push(new B.kq("old"+n.a,n.b,C.hT))}for(m=A.iq(o.$1(m.h(d,"competitor_weakness")),0,w),w=J.b9(m.a),v=m.b,m=new A.ej(w,v,A.F(m).i("ej<1>"));m.v();){s=m.c
s=s>=0?new A.b0(v+s,w.gP(w)):A.aA(A.cW())
x.push(new B.kq("oldweak"+s.a,s.b,C.GX))}return x},
He:function He(d,e,f){this.c=d
this.a=e
this.b=f},
kq:function kq(d,e,f){this.a=d
this.b=e
this.c=f},
cnF:function cnF(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[54],B)
C=c[81]
B.He.prototype={
L(){return"FeatureKind."+this.b}}
B.kq.prototype={
amj(d,e){var x=e==null?this.b:e,w=d==null?this.c:d
return new B.kq(this.a,x,w)},
a0Q(d){return this.amj(null,d)},
bbA(d){return this.amj(d,null)}}
var z=a.updateTypes([])
B.cnF.prototype={
$1(d){var x,w,v,u,t=y.A
if(y.i.b(d)){t=A.b([],t)
for(x=J.b9(d);x.v();){w=A.C(x.gP(x))
v=A.bH("^new \\d+$",!0,!1)
u=D.p.dJ(w)
t.push(v.b.test(u)?"":w)}}else t=A.b([],t)
return t},
$S:1129};(function inheritance(){var x=a.inherit
x(B.He,A.hI)
x(B.kq,A.w)
x(B.cnF,A.e_)})()
var y={e:A.T("He"),x:A.T("D<kq>"),A:A.T("D<n>"),i:A.T("v<@>"),B:A.T("aE<@,@>"),w:A.T("n")};(function constants(){var x=a.makeConstList
C.hT=new B.He("Feature",0,"none")
C.xA=new B.He("Strength",1,"strength")
C.GX=new B.He("Weakness",2,"weakness")
C.Pa=x([C.hT,C.xA,C.GX],A.T("D<He>"))})()};
(a=>{a["pdoxN6Bn9aujUAGaqgNHCB1XOuk="]=a.current})($__dart_deferred_initializers__);