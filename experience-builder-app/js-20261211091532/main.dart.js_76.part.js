((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
adW(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.an(s)
u=v.gA(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bi(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cDG(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cCw(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a2)(x),++v){u=x[v]
if(D.p.dE(u.b).length!==0)t.push(u)}return t},
cxH(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.b9(o==null?D.aA:o)
x=y.B
for(;o.v();){w=o.gP(o)
v=x.b(w)
u=!1
if(v){t=J.an(w)
s=t.h(w,"id")
if(s==null)t=t.aE(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bi(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.UY(r,A.A(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aVO(q,p==null?E.a_5:p)},
z7:function z7(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Cl:function Cl(d,e,f){this.c=d
this.a=e
this.b=f},
aVO:function aVO(d,e){this.a=d
this.b=e},
cCk(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bU(d)!==2)return t
x=J.an(d)
w=x.gA(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aJ("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[136]
B=a.updateHolder(c[40],B)
C=c[82]
F=c[56]
B.z7.prototype={
K(){return"CompetitorType."+this.b}}
B.Cl.prototype={
K(){return"CompareMark."+this.b}}
B.aVO.prototype={
blq(d,e,f){var x=A.Ht(C.rv,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
garZ(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a2)(x),++v){u=x[v]
if(D.p.dE(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hM,[B.z7,B.Cl])
w(B.aVO,A.v)})()
var y={j:A.S("Cl"),x:A.S("D<kx>"),g:A.S("D<+id,text(m,m)>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),d:A.S("x<@>?"),u:A.S("aE<@,@>?")};(function constants(){var x=a.makeConstList
C.m9=new B.Cl("Doesn't",2,"no")
C.ma=new B.Cl("Has it",0,"yes")
C.mb=new B.Cl("Partly",1,"partial")
C.rv=x([C.ma,C.mb,C.m9],A.S("D<Cl>"))
C.ahi=new B.z7("Direct","Solves the same problem for the same people",0,"direct")
C.ahg=new B.z7("Indirect","Solves the same problem a different way",1,"indirect")
C.ahh=new B.z7("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.t5=x([C.ahi,C.ahg,C.ahh],A.S("D<z7>"))})()};
(a=>{a["G6hi7W9oW814abBbFzCS48qZxE8="]=a.current})($__dart_deferred_initializers__);