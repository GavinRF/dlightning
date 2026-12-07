((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
acT(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.ar(s)
u=v.gv(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bt(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cEH(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cDF(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a6)(x),++v){u=x[v]
if(D.p.ec(u.b).length!==0)t.push(u)}return t},
cyX(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.bp(o==null?D.aB:o)
x=y.B
for(;o.A();){w=o.gU(o)
v=x.b(w)
u=!1
if(v){t=J.ar(w)
s=t.h(w,"id")
if(s==null)t=t.aI(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bt(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.Uu(r,A.D(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aU8(q,p==null?E.Zc:p)},
yE:function yE(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BZ:function BZ(d,e,f){this.c=d
this.a=e
this.b=f},
aU8:function aU8(d,e){this.a=d
this.b=e},
cDt(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bT(d)!==2)return t
x=J.ar(d)
w=x.gv(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aM("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.ae(v)+"\u2013"+D.k.ae(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[133]
B=a.updateHolder(c[37],B)
C=c[82]
F=c[53]
B.yE.prototype={
M(){return"CompetitorType."+this.b}}
B.BZ.prototype={
M(){return"CompareMark."+this.b}}
B.aU8.prototype={
biI(d,e,f){var x=A.H6(C.rd,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqd(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a6)(x),++v){u=x[v]
if(D.p.ec(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hz,[B.yE,B.BZ])
w(B.aU8,A.x)})()
var y={j:A.W("BZ"),x:A.W("E<kB>"),g:A.W("E<+id,text(o,o)>"),i:A.W("A<@>"),B:A.W("aL<@,@>"),d:A.W("A<@>?"),u:A.W("aL<@,@>?")};(function constants(){var x=a.makeConstList
C.m8=new B.BZ("Doesn't",2,"no")
C.m9=new B.BZ("Has it",0,"yes")
C.ma=new B.BZ("Partly",1,"partial")
C.rd=x([C.m9,C.ma,C.m8],A.W("E<BZ>"))
C.agd=new B.yE("Direct","Solves the same problem for the same people",0,"direct")
C.agb=new B.yE("Indirect","Solves the same problem a different way",1,"indirect")
C.agc=new B.yE("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rN=x([C.agd,C.agb,C.agc],A.W("E<yE>"))})()};
(a=>{a["fJ+w8Pa5SctpqPJLmcJdkZUFpKY="]=a.current})($__dart_deferred_initializers__);