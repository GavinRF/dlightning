((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
aeb(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.ao(s)
u=v.gA(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bj(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cE2(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cCS(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a2)(x),++v){u=x[v]
if(D.p.df(u.b).length!==0)t.push(u)}return t},
cy2(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.b8(o==null?D.aA:o)
x=y.B
for(;o.v();){w=o.gP(o)
v=x.b(w)
u=!1
if(v){t=J.ao(w)
s=t.h(w,"id")
if(s==null)t=t.aE(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bj(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.V7(r,A.A(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aW4(q,p==null?E.a_a:p)},
zd:function zd(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Cq:function Cq(d,e,f){this.c=d
this.a=e
this.b=f},
aW4:function aW4(d,e){this.a=d
this.b=e},
cCG(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bU(d)!==2)return t
x=J.ao(d)
w=x.gA(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aJ("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[138]
B=a.updateHolder(c[40],B)
C=c[83]
F=c[56]
B.zd.prototype={
L(){return"CompetitorType."+this.b}}
B.Cq.prototype={
L(){return"CompareMark."+this.b}}
B.aW4.prototype={
bm0(d,e,f){var x=A.HA(C.ry,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gasd(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a2)(x),++v){u=x[v]
if(D.p.df(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hM,[B.zd,B.Cq])
w(B.aW4,A.v)})()
var y={j:A.S("Cq"),x:A.S("D<kB>"),g:A.S("D<+id,text(i,i)>"),i:A.S("x<@>"),B:A.S("aE<@,@>"),d:A.S("x<@>?"),u:A.S("aE<@,@>?")};(function constants(){var x=a.makeConstList
C.ma=new B.Cq("Doesn't",2,"no")
C.mb=new B.Cq("Has it",0,"yes")
C.mc=new B.Cq("Partly",1,"partial")
C.ry=x([C.mb,C.mc,C.ma],A.S("D<Cq>"))
C.aho=new B.zd("Direct","Solves the same problem for the same people",0,"direct")
C.ahm=new B.zd("Indirect","Solves the same problem a different way",1,"indirect")
C.ahn=new B.zd("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.t8=x([C.aho,C.ahm,C.ahn],A.S("D<zd>"))})()};
(a=>{a["e9nIM037R93/d8GkG6mO/cIA3pM="]=a.current})($__dart_deferred_initializers__);