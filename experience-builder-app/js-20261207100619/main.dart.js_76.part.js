((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
acO(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.aq(s)
u=v.gv(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bu(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cE_(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cCV(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a5)(x),++v){u=x[v]
if(D.p.dV(u.b).length!==0)t.push(u)}return t},
cya(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.bg(o==null?D.aA:o)
x=y.B
for(;o.A();){w=o.gS(o)
v=x.b(w)
u=!1
if(v){t=J.aq(w)
s=t.h(w,"id")
if(s==null)t=t.aI(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bu(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.Uo(r,A.C(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aUd(q,p==null?E.Zd:p)},
yB:function yB(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BW:function BW(d,e,f){this.c=d
this.a=e
this.b=f},
aUd:function aUd(d,e){this.a=d
this.b=e},
cCJ(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bW(d)!==2)return t
x=J.aq(d)
w=x.gv(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aM("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[139]
B=a.updateHolder(c[40],B)
C=c[83]
F=c[54]
B.yB.prototype={
M(){return"CompetitorType."+this.b}}
B.BW.prototype={
M(){return"CompareMark."+this.b}}
B.aUd.prototype={
biF(d,e,f){var x=A.H4(C.rk,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqh(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a5)(x),++v){u=x[v]
if(D.p.dV(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hy,[B.yB,B.BW])
w(B.aUd,A.x)})()
var y={j:A.T("BW"),x:A.T("E<kB>"),g:A.T("E<+id,text(o,o)>"),i:A.T("y<@>"),B:A.T("aK<@,@>"),d:A.T("y<@>?"),u:A.T("aK<@,@>?")};(function constants(){var x=a.makeConstList
C.m6=new B.BW("Doesn't",2,"no")
C.m7=new B.BW("Has it",0,"yes")
C.m8=new B.BW("Partly",1,"partial")
C.rk=x([C.m7,C.m8,C.m6],A.T("E<BW>"))
C.agn=new B.yB("Direct","Solves the same problem for the same people",0,"direct")
C.agl=new B.yB("Indirect","Solves the same problem a different way",1,"indirect")
C.agm=new B.yB("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rT=x([C.agn,C.agl,C.agm],A.T("E<yB>"))})()};
(a=>{a["ZnnGdKz/FXQZuitYtSh4JuCkzcQ="]=a.current})($__dart_deferred_initializers__);