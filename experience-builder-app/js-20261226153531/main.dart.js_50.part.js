/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
afm(d){var x,w,v,u,t,s=J.L(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.am(s)
u=v.gB(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bm(u?x:J.L(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cID(d){var x,w,v,u,t=A.b([],y.x)
for(x=E.cHo(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.Y)(x),++v){u=x[v]
if(D.p.bU(u.b).length!==0)t.push(u)}return t},
cCl(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.L(d,"criteria")
y.d.a(o)
o=J.b4(o==null?D.az:o)
x=y.B
for(;o.u();){w=o.gN(o)
v=x.b(w)
u=!1
if(v){t=J.am(w)
s=t.h(w,"id")
if(s==null)t=t.aF(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bm(v?s:J.L(w,"id"))
u=J.L(w,"text")
q.push(new A.VM(r,A.A(u==null?"":u)))}}p=p?null:J.L(d,"marks")
y.u.a(p)
return new B.aXU(q,p==null?F.a06:p)},
zz:function zz(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
CL:function CL(d,e,f){this.c=d
this.a=e
this.b=f},
aXU:function aXU(d,e){this.a=d
this.b=e},
cHc(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bP(d)!==2)return t
x=J.am(d)
w=x.gB(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aJ("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.j.ad(v)+"\u2013"+D.j.ad(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[63]
B=a.updateHolder(c[40],B)
C=c[98]
F=c[168]
B.zz.prototype={
L(){return"CompetitorType."+this.b}}
B.CL.prototype={
L(){return"CompareMark."+this.b}}
B.aXU.prototype={
bod(d,e,f){var x=A.D4(C.rY,y.j),w=y.u.a(J.L(this.b,e))
return x.h(0,w==null?null:J.L(w,f))},
gatD(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.Y)(x),++v){u=x[v]
if(D.p.bU(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hb,[B.zz,B.CL])
w(B.aXU,A.v)})()
var y={j:A.Q("CL"),x:A.Q("B<kH>"),g:A.Q("B<+id,text(f,f)>"),i:A.Q("x<@>"),B:A.Q("au<@,@>"),d:A.Q("x<@>?"),u:A.Q("au<@,@>?")};(function constants(){var x=a.makeConstList
C.mt=new B.CL("Doesn't",2,"no")
C.mu=new B.CL("Has it",0,"yes")
C.mv=new B.CL("Partly",1,"partial")
C.rY=x([C.mu,C.mv,C.mt],A.Q("B<CL>"))
C.aiC=new B.zz("Direct","Solves the same problem for the same people",0,"direct")
C.aiA=new B.zz("Indirect","Solves the same problem a different way",1,"indirect")
C.aiB=new B.zz("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.ty=x([C.aiC,C.aiA,C.aiB],A.Q("B<zz>"))})()};
(a=>{a["tA5+GYNmlDZdROfm+CkYpshaL50="]=a.current})($__dart_deferred_initializers__);