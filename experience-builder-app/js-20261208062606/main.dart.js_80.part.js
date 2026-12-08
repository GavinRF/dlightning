((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
acR(d){var x,w,v,u,t,s=J.K(d,"images")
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
cDF(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cCA(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a4)(x),++v){u=x[v]
if(D.p.dG(u.b).length!==0)t.push(u)}return t},
cxS(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.bg(o==null?D.aB:o)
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
q.push(new A.Ul(r,A.D(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aUo(q,p==null?E.Zj:p)},
yB:function yB(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BU:function BU(d,e,f){this.c=d
this.a=e
this.b=f},
aUo:function aUo(d,e){this.a=d
this.b=e},
cCo(d){var x,w,v,u,t=null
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
E=c[142]
B=a.updateHolder(c[39],B)
C=c[83]
F=c[52]
B.yB.prototype={
M(){return"CompetitorType."+this.b}}
B.BU.prototype={
M(){return"CompareMark."+this.b}}
B.aUo.prototype={
biP(d,e,f){var x=A.H4(C.rn,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqt(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a4)(x),++v){u=x[v]
if(D.p.dG(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hA,[B.yB,B.BU])
w(B.aUo,A.w)})()
var y={j:A.U("BU"),x:A.U("E<kA>"),g:A.U("E<+id,text(o,o)>"),i:A.U("y<@>"),B:A.U("aK<@,@>"),d:A.U("y<@>?"),u:A.U("aK<@,@>?")};(function constants(){var x=a.makeConstList
C.m8=new B.BU("Doesn't",2,"no")
C.m9=new B.BU("Has it",0,"yes")
C.ma=new B.BU("Partly",1,"partial")
C.rn=x([C.m9,C.ma,C.m8],A.U("E<BU>"))
C.agu=new B.yB("Direct","Solves the same problem for the same people",0,"direct")
C.ags=new B.yB("Indirect","Solves the same problem a different way",1,"indirect")
C.agt=new B.yB("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rW=x([C.agu,C.ags,C.agt],A.U("E<yB>"))})()};
(a=>{a["cymDFXdLFiMPbOjQ2nBJ1e//lWQ="]=a.current})($__dart_deferred_initializers__);