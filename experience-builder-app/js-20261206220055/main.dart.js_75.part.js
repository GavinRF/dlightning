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
cEI(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cDG(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a6)(x),++v){u=x[v]
if(D.p.ec(u.b).length!==0)t.push(u)}return t},
cyY(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.bo(o==null?D.aB:o)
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
return new B.aU9(q,p==null?E.Za:p)},
yF:function yF(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BZ:function BZ(d,e,f){this.c=d
this.a=e
this.b=f},
aU9:function aU9(d,e){this.a=d
this.b=e},
cDu(d){var x,w,v,u,t=null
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
B.yF.prototype={
M(){return"CompetitorType."+this.b}}
B.BZ.prototype={
M(){return"CompareMark."+this.b}}
B.aU9.prototype={
biI(d,e,f){var x=A.H6(C.rd,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqe(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a6)(x),++v){u=x[v]
if(D.p.ec(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hz,[B.yF,B.BZ])
w(B.aU9,A.x)})()
var y={j:A.W("BZ"),x:A.W("E<kB>"),g:A.W("E<+id,text(o,o)>"),i:A.W("A<@>"),B:A.W("aL<@,@>"),d:A.W("A<@>?"),u:A.W("aL<@,@>?")};(function constants(){var x=a.makeConstList
C.m9=new B.BZ("Doesn't",2,"no")
C.ma=new B.BZ("Has it",0,"yes")
C.mb=new B.BZ("Partly",1,"partial")
C.rd=x([C.ma,C.mb,C.m9],A.W("E<BZ>"))
C.agb=new B.yF("Direct","Solves the same problem for the same people",0,"direct")
C.ag9=new B.yF("Indirect","Solves the same problem a different way",1,"indirect")
C.aga=new B.yF("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rN=x([C.agb,C.ag9,C.aga],A.W("E<yF>"))})()};
(a=>{a["gmTt1jWtis+KKpdA5GD06nT4niU="]=a.current})($__dart_deferred_initializers__);