/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
aek(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.ao(s)
u=v.gA(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bk(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cEq(d){var x,w,v,u,t=A.b([],y.x)
for(x=E.cDj(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a1)(x),++v){u=x[v]
if(D.p.dg(u.b).length!==0)t.push(u)}return t},
cys(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.ba(o==null?D.az:o)
x=y.B
for(;o.v();){w=o.gR(o)
v=x.b(w)
u=!1
if(v){t=J.ao(w)
s=t.h(w,"id")
if(s==null)t=t.aE(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bk(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.V9(r,A.A(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aWr(q,p==null?F.a_i:p)},
zc:function zc(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Cp:function Cp(d,e,f){this.c=d
this.a=e
this.b=f},
aWr:function aWr(d,e){this.a=d
this.b=e},
cD7(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bU(d)!==2)return t
x=J.ao(d)
w=x.gA(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aJ("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,E,F
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[39],B)
C=c[83]
E=c[55]
F=c[138]
B.zc.prototype={
M(){return"CompetitorType."+this.b}}
B.Cp.prototype={
M(){return"CompareMark."+this.b}}
B.aWr.prototype={
bmg(d,e,f){var x=A.HA(C.rA,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gasq(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a1)(x),++v){u=x[v]
if(D.p.dg(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hC,[B.zc,B.Cp])
w(B.aWr,A.v)})()
var y={j:A.S("Cp"),x:A.S("D<kC>"),g:A.S("D<+id,text(i,i)>"),i:A.S("z<@>"),B:A.S("aE<@,@>"),d:A.S("z<@>?"),u:A.S("aE<@,@>?")};(function constants(){var x=a.makeConstList
C.md=new B.Cp("Doesn't",2,"no")
C.me=new B.Cp("Has it",0,"yes")
C.mf=new B.Cp("Partly",1,"partial")
C.rA=x([C.me,C.mf,C.md],A.S("D<Cp>"))
C.ahx=new B.zc("Direct","Solves the same problem for the same people",0,"direct")
C.ahv=new B.zc("Indirect","Solves the same problem a different way",1,"indirect")
C.ahw=new B.zc("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.t9=x([C.ahx,C.ahv,C.ahw],A.S("D<zc>"))})()};
(a=>{a["fm45uZdmpMabtllZ+8IxbaDqTAA="]=a.current})($__dart_deferred_initializers__);