((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
acR(d){var x,w,v,u,t,s=J.K(d,"images")
$label0$0:{x=null
w=!1
if(y.i.b(s)){v=J.ap(s)
u=v.gv(s)>=1
if(u){x=v.h(s,0)
w=typeof x=="string"}}else u=!1
if(w){t=A.bu(u?x:J.K(s,0))
w=t
break $label0$0}w=null
break $label0$0}return w},
cDE(d){var x,w,v,u,t=A.b([],y.x)
for(x=F.cCz(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.a4)(x),++v){u=x[v]
if(D.p.dG(u.b).length!==0)t.push(u)}return t},
cxQ(d){var x,w,v,u,t,s,r,q=A.b([],y.g),p=d==null,o=p?null:J.K(d,"criteria")
y.d.a(o)
o=J.bg(o==null?D.aA:o)
x=y.B
for(;o.A();){w=o.gS(o)
v=x.b(w)
u=!1
if(v){t=J.ap(w)
s=t.h(w,"id")
if(s==null)t=t.aI(w,"id")
else t=!0
if(t)u=typeof s=="string"}else s=null
if(u){r=A.bu(v?s:J.K(w,"id"))
u=J.K(w,"text")
q.push(new A.Uo(r,A.C(u==null?"":u)))}}p=p?null:J.K(d,"marks")
y.u.a(p)
return new B.aUm(q,p==null?E.Zk:p)},
yB:function yB(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
BV:function BV(d,e,f){this.c=d
this.a=e
this.b=f},
aUm:function aUm(d,e){this.a=d
this.b=e},
cCn(d){var x,w,v,u,t=null
if(!y.i.b(d)||J.bW(d)!==2)return t
x=J.ap(d)
w=x.gv(d)===2
if(w){v=x.h(d,0)
u=x.h(d,1)}else{u=t
v=u}if(!w)throw A.t(A.aM("Pattern matching error"))
if(typeof v!="number"||typeof u!="number")return t
return"Ages "+D.k.af(v)+"\u2013"+D.k.af(u)}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[140]
B=a.updateHolder(c[40],B)
C=c[82]
F=c[53]
B.yB.prototype={
M(){return"CompetitorType."+this.b}}
B.BV.prototype={
M(){return"CompareMark."+this.b}}
B.aUm.prototype={
biO(d,e,f){var x=A.H2(C.rm,y.j),w=y.u.a(J.K(this.b,e))
return x.h(0,w==null?null:J.K(w,f))},
gaqs(){var x,w,v,u,t=A.b([],y.g)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.a4)(x),++v){u=x[v]
if(D.p.dG(u.b).length!==0)t.push(u)}return t}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.hz,[B.yB,B.BV])
w(B.aUm,A.w)})()
var y={j:A.W("BV"),x:A.W("E<kC>"),g:A.W("E<+id,text(o,o)>"),i:A.W("y<@>"),B:A.W("aL<@,@>"),d:A.W("y<@>?"),u:A.W("aL<@,@>?")};(function constants(){var x=a.makeConstList
C.m7=new B.BV("Doesn't",2,"no")
C.m8=new B.BV("Has it",0,"yes")
C.m9=new B.BV("Partly",1,"partial")
C.rm=x([C.m8,C.m9,C.m7],A.W("E<BV>"))
C.agv=new B.yB("Direct","Solves the same problem for the same people",0,"direct")
C.agt=new B.yB("Indirect","Solves the same problem a different way",1,"indirect")
C.agu=new B.yB("Alternative","What people do instead, like a spreadsheet",2,"alternative")
C.rV=x([C.agv,C.agt,C.agu],A.W("E<yB>"))})()};
(a=>{a["28R4dtE8Ent7xQASow4eOs3VfLQ="]=a.current})($__dart_deferred_initializers__);