((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
MI(d){return B.djo(d)},
djo(d){var x=0,w=A.l(y.n),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$MI=A.h(function(a0,a1){if(a0===1){u.push(a1)
x=v}while(true)switch(x){case 0:g=A.b([],y.Y)
v=3
r=$.v
q=(r==null?$.v=$.a1():r).I("[DEFAULT]")
A.U(q,$.aa(),!0)
x=6
return A.m(A.a7(new A.a_(q)).C("chat_messages").hi(0,"chat",d.b).ie(0),$async$MI)
case 6:r=a1.gl6()
p=A.a8(r).i("au<1,dF<w?>>")
o=A.a3(new A.au(r,new B.csj(),p),p.i("aT.E"))
g=o
v=1
x=5
break
case 3:v=2
f=u.pop()
r=A.aO(f)
if(r instanceof A.i3){t=r
if(t.c!=="permission-denied")throw f}else throw f
x=5
break
case 2:x=1
break
case 5:r=d.b,m=0
case 7:if(!!0){x=8
break}p=$.v
q=(p==null?$.v=$.a1():p).I("[DEFAULT]")
p=$.aa()
A.U(q,p,!0)
l=A.a7(new A.a_(q))
k=l.c
if(k==null){k=$.ajL
if(k==null){k=$.v
q=(k==null?$.v=$.a1():k).I("[DEFAULT]")
A.U(q,p,!0)
p=$.aPg()
k=new A.a0f(new A.a_(q),"(default)")
j=$.dZ()
j.a.set(k,p)
$.ajL=k
p=k}else p=k
l=l.c=p.IK(l.d,l.e)
p=l}else p=k
p=p.wV()
i=new A.a5j(p)
A.U(p,$.aPr(),!0)
l=g
k=A.a8(l)
j=new A.k1(l,m,null,k.i("k1<1>"))
j.uj(l,m,null,k.c)
j.mk(0,400).b0(0,i.gFb(i))
m+=400
h=m>=J.bW(g)
if(h)p.IL(0,r.gaJ(r))
x=9
return A.m(p.oK(0),$async$MI)
case 9:if(h){x=8
break}x=7
break
case 8:s=d.Q
x=s!=null?10:11
break
case 10:v=13
r=$.b6().fh(0)
x=16
return A.m(s.P(0,A.x(["chat_reference",new A.az(r,r)],y.K,y.X)),$async$MI)
case 16:v=1
x=15
break
case 13:v=12
e=u.pop()
if(!(A.aO(e) instanceof A.i3))throw e
x=15
break
case 12:x=1
break
case 15:case 11:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$MI,w)},
csj:function csj(){},
cFq(d,e){var x=new B.m7(e,d),w=y.g
x.c=w.a(e.h(0,"project_ref"))
x.d=A.at(e.h(0,"convo_id"))
x.e=w.a(e.h(0,"user_ref"))
return x},
cYL(d){return B.cFq(d.gfF(),A.dP(y.P.a(d.eb(0))))},
cCE(d,e,f){return A.aw(A.iq(A.x(["project_ref",e,"convo_id",d,"user_ref",f],y.N,y.z),y.K))},
m7:function m7(d,e){var _=this
_.e=_.d=_.c=null
_.a=d
_.b=e},
cxI(d){return d.ie(0).aD(new B.aTo(),y.H)},
aTo:function aTo(){},
add(d,e){var x=0,w=A.l(y.W),v,u,t,s
var $async$add=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=A.cDu(d)
if(t.length===0){v=D.z5
x=1
break}s=J
x=3
return A.m(E.cSE(100,new B.cvg(D.f.h6(t,new B.cvh()))),$async$add)
case 3:u=s.ig(g,new B.cvi(t,e))
u=A.auO(u,30,u.$ti.i("D.E"))
u=A.a3(u,A.G(u).i("D.E"))
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$add,w)},
cvh:function cvh(){},
cvg:function cvg(d){this.a=d},
cvi:function cvi(d,e){this.a=d
this.b=e},
cyj(d){var x=$.OE.h(0,d)
if(x!=null)x.b.aS(0)
$.OE.R(0,d)},
cSq(d,e){var x=$.v,w=(x==null?$.v=$.a1():x).I("[DEFAULT]")
A.U(w,$.aa(),!0)
return A.ni(A.a7(new A.a_(w)).C("AI_client_intake"),B.dhl(),-1,d,!0,y.t)},
cS_(d,e){var x=A.cSQ(d),w=A.mf(x,A.a8(x).c)
return D.f.eD(e,w.gnX(w))}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[28],B)
C=c[90]
E=c[49]
B.m7.prototype={
j(d){var x=this.b
return"AIClientIntakeRecord(reference: "+x.gaJ(x)+", data: "+this.a.j(0)+")"},
gu(d){var x=this.b
return D.p.gu(x.gaJ(x))},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof B.m7){x=this.b
x=x.gaJ(x)
w=e.b
w=x===w.gaJ(w)
x=w}else x=!1
return x}}
var z=a.updateTypes(["m7(cw<w?>)"])
B.csj.prototype={
$1(d){return d.gfF()},
$S:1123}
B.aTo.prototype={
$1(d){return A.cxH(d)},
$S:425}
B.cvh.prototype={
$2(d,e){return e.length>d.length?e:d},
$S:83}
B.cvg.prototype={
$1(d){return d.pd(0,"search_terms",this.a)},
$S:17}
B.cvi.prototype={
$1(d){var x=d.d
if(x==null)x=""
if(B.cS_(x,this.a)){x=this.b
x=x==null||!D.f.n(d.gpF(),x)}else x=!1
return x},
$S:143};(function installTearOffs(){var x=a._static_1
x(B,"dhl","cYL",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.e7,[B.csj,B.aTo,B.cvg,B.cvi])
w(B.m7,A.f4)
w(B.cvh,A.hc)})()
A.e3(b.typeUniverse,JSON.parse('{"m7":{"f4":[]}}'))
var y=(function rtii(){var x=A.W
return{t:x("m7"),H:x("h4"),Y:x("E<dF<w?>>"),W:x("y<cK>"),P:x("aL<o,@>"),K:x("w"),N:x("o"),z:x("@"),g:x("dF<w?>?"),X:x("w?"),n:x("~")}})();(function constants(){C.Fs=new A.cb(1e4)
C.mk=new A.f(12,12,12,12)
C.FQ=new A.f(4,0,4,8)
C.akt=new A.aG(57405,"MaterialIcons",null,!1)
C.akK=new A.aG(57905,"MaterialIcons",null,!1)
C.xY=new A.aG(983357,"MaterialIcons",null,!1)
C.Hx=new A.hD(D.j6,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.a5K=new A.ea(null,8,null,null)})()};
(a=>{a["6RqIAKE3WszKJeHWBeXKOcQ+Xm4="]=a.current})($__dart_deferred_initializers__);