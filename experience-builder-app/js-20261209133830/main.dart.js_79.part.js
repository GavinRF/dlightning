((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
acX(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.ar(s)
u=v.gA(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bu(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cD9(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cC4(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a5)(x),++v){u=x[v]
if(D.p.dG(u.b).length!==0)t.push(u)}return t},
cxm(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.bb(o==null?D.aB:o)
x=y.B
for(;o.v();){w=o.gR(o)
v=x.b(w)
u=!1
if(v){t=J.ar(w)
s=t.h(w,"id")
if(s==null)t=t.aJ(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bu(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.Un(r,A.D(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aUx(q,p==null?E.ZE:p)},
yI:function yI(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BX:function BX(d,e,f){this.c=d
this.a=e
this.b=f},
aUx:function aUx(d,e){this.a=d
this.b=e},
cBT(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bY(d)!==2)return t
x=J.ar(d)
w=x.gA(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aM("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[140]
B=a.updateHolder(c[39],B)
C=c[82]
F=c[52]
B.yI.prototype={
M(){return"CompetitorType."+this.b}}
B.BX.prototype={
M(){return"CompareMark."+this.b}}
B.aUx.prototype={
biU(d,e,f){var x=A.H6(C.rq,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqv(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a5)(x),++v){u=x[v]
if(D.p.dG(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hA,[B.yI,B.BX])
w(B.aUx,A.x)})()
var y={j:A.U("BX"),x:A.U("E<kB>"),g:A.U("E<+id,text(o,o)>"),i:A.U("w<@>"),B:A.U("aK<@,@>"),d:A.U("w<@>?"),u:A.U("aK<@,@>?")};(function constants(){var x=a.makeConstList
C.m8=new B.BX("Doesn't",2,"no")
C.m9=new B.BX("Has it",0,"yes")
C.ma=new B.BX("Partly",1,"partial")
C.rq=x([C.m9,C.ma,C.m8],A.U("E<BX>"))
C.agW=new B.yI("Direct","Solves the same problem for the same people",0,"direct")
C.agU=new B.yI("Indirect","Solves the same problem a different way",1,"indirect")
C.agV=new B.yI("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rZ=x([C.agW,C.agU,C.agV],A.U("E<yI>"))})()};
(a=>{a["AaVtcdKQaI2QsromQJiqm2GPfK4="]=a.current})($__dart_deferred_initializers__);