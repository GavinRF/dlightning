((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
acT(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.aq(s)
u=v.gA(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bs(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cAJ(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.czC(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a2)(x),++v){u=x[v]
if(D.p.dJ(u.b).length!==0)t.push(u)}return t},
cuS(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.b9(o==null?D.aB:o)
x=y.B
for(;o.v();){w=o.gP(o)
v=x.b(w)
u=!1
if(v){t=J.aq(w)
s=t.h(w,"id")
if(s==null)t=t.aE(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bs(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.Uk(r,A.C(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aUp(q,p==null?E.ZT:p)},
yE:function yE(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BU:function BU(d,e,f){this.c=d
this.a=e
this.b=f},
aUp:function aUp(d,e){this.a=d
this.b=e},
czq(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bX(d)!==2)return t
x=J.aq(d)
w=x.gA(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aH("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[136]
B=a.updateHolder(c[39],B)
C=c[80]
F=c[54]
B.yE.prototype={
L(){return"CompetitorType."+this.b}}
B.BU.prototype={
L(){return"CompareMark."+this.b}}
B.aUp.prototype={
bjk(d,e,f){var x=A.H4(C.rp,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqv(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a2)(x),++v){u=x[v]
if(D.p.dJ(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hL,[B.yE,B.BU])
w(B.aUp,A.x)})()
var y={j:A.T("BU"),x:A.T("D<ks>"),g:A.T("D<+id,text(n,n)>"),i:A.T("w<@>"),B:A.T("aE<@,@>"),d:A.T("w<@>?"),u:A.T("aE<@,@>?")};(function constants(){var x=a.makeConstList
C.m8=new B.BU("Doesn't",2,"no")
C.m9=new B.BU("Has it",0,"yes")
C.ma=new B.BU("Partly",1,"partial")
C.rp=x([C.m9,C.ma,C.m8],A.T("D<BU>"))
C.ah1=new B.yE("Direct","Solves the same problem for the same people",0,"direct")
C.ah_=new B.yE("Indirect","Solves the same problem a different way",1,"indirect")
C.ah0=new B.yE("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rY=x([C.ah1,C.ah_,C.ah0],A.T("D<yE>"))})()};
(a=>{a["bgZpkAcf/tEfBZxNzeS7aWeFJrc="]=a.current})($__dart_deferred_initializers__);