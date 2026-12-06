((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
ajH(d){var x=new A.b_E()
x.aEu(d)
return x},
b_E:function b_E(){this.a=$
this.b=0
this.c=2147483647},
bmS:function bmS(){},
ckM:function ckM(){},
bmT:function bmT(){},
ckN:function ckN(){},
cWw(d,e,f,g){var x=A.cxq(),w=A.cxq(),v=A.cxq(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aSl(d,f,x,w,v,u,t,s)
x.aKv(e,g)
x.aKu(B.nL)
return x},
cCN(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cxq(){return new A.bM0()},
d6J(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d6K(r,s)
v&2&&C.I(d)
d[t]=r}},
d6K(d,e){var x,w=0
do{x=A.pS(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.pS(w,1)},
cJC(d){return d<256?B.Nj[d]:B.Nj[256+A.pS(d,7)]},
cxH(d,e,f,g,h){return new A.ceP(d,e,f,g,h)},
pS(d,e){if(d>=0)return D.i.mP(d,e)
else return D.i.mP(d,e)+D.i.ec(2,(~e>>>0)+65536&65535)},
Sb:function Sb(d,e){this.a=d
this.b=e},
aSl:function aSl(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=f
_.R8=g
_.RG=h
_.rx=i
_.ry=j
_.x1=_.to=$
_.x2=k
_.ak=_.ar=_.a7=_.a4=_.D=_.bz=_.bP=_.y2=_.y1=_.xr=$},
t1:function t1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bM0:function bM0(){this.c=this.b=this.a=$},
ceP:function ceP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0J:function b0J(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bmR:function bmR(){},
aw4:function aw4(){},
ads:function ads(d,e){this.a=d
this.b=e},
akl(d,e,f,g){var x,w,v=new A.b0P(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cs(d))
x=J.dO(D.V.gan(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b0P:function b0P(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b0Q:function b0Q(){},
cvM(d,e){var x=e==null?32768:e
return new A.aoa(new Uint8Array(x),d)},
aoa:function aoa(d,e){this.b=0
this.c=d
this.a=e},
b8z:function b8z(){},
aPU:function aPU(d,e){this.a=d
this.b=e},
ij:function ij(d){this.a=-1
this.b=d},
MN:function MN(d){this.a=d},
MO:function MO(d){this.a=d},
MP:function MP(d){this.a=d},
MQ:function MQ(d){this.a=d},
MR:function MR(d){this.a=d},
MS:function MS(d){this.a=d},
MU:function MU(d,e){this.a=d
this.b=e},
MV:function MV(d){this.a=d},
MW:function MW(d,e){this.a=d
this.b=e},
MX:function MX(d){this.a=d},
MY:function MY(d,e){this.a=d
this.b=e},
cVq(d,e,f,g){var x=new A.Fz(new Uint8Array(4))
x.aEk(d,e,f,g)
return x},
y1:function y1(d){this.a=d},
aei:function aei(d){this.a=d},
Fz:function Fz(d){this.a=d},
aLv(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.Zm.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*75
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42
case 7:return d*10922
case 8:return d*715827882
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cb(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cb(d),6)
case 2:return D.i.Y(C.cb(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.cb(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cb(d),14)
case 2:return D.i.Y(C.cb(d),12)
case 3:return D.i.Y(C.cb(d),8)
case 4:return d
case 5:return C.cb(d)<<8>>>0
case 6:return D.i.Y(C.cb(d),9)
case 7:return D.i.Y(C.cb(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cb(d),30)
case 2:return D.i.Y(C.cb(d),28)
case 3:return D.i.Y(C.cb(d),24)
case 4:return D.i.Y(C.cb(d),16)
case 5:return d
case 6:return D.i.Y(C.cb(d),25)
case 7:return D.i.Y(C.cb(d),17)
case 8:return D.i.Y(C.cb(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cb(d),5)
case 2:return d<=0?0:D.i.Y(C.cb(d),3)
case 3:return d<=0?0:C.cb(d)<<1>>>0
case 4:return d<=0?0:C.cb(d)*516
case 5:return d<=0?0:C.cb(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cb(d),15)
case 2:return d<=0?0:D.i.Y(C.cb(d),11)
case 3:return d<=0?0:D.i.Y(C.cb(d),7)
case 4:return d<=0?0:C.cb(d)<<1>>>0
case 5:return d<=0?0:C.cb(d)*131076
case 6:return D.i.Y(C.cb(d),8)
case 7:return d
case 8:return C.cb(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cb(d),29)
case 2:return d<=0?0:D.i.Y(C.cb(d),27)
case 3:return d<=0?0:D.i.Y(C.cb(d),23)
case 4:return d<=0?0:D.i.Y(C.cb(d),16)
case 5:return d<=0?0:C.cb(d)<<1>>>0
case 6:return D.i.Y(C.cb(d),24)
case 7:return D.i.Y(C.cb(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.I(D.k.aB(d,0,1)*3)
case 2:return D.k.I(D.k.aB(d,0,1)*15)
case 3:return D.k.I(D.k.aB(d,0,1)*255)
case 4:return D.k.I(D.k.aB(d,0,1)*65535)
case 5:return D.k.I(D.k.aB(d,0,1)*4294967295)
case 6:return D.k.I(d<0?D.k.aB(d,-1,1)*128:D.k.aB(d,-1,1)*127)
case 7:return D.k.I(d<0?D.k.aB(d,-1,1)*32768:D.k.aB(d,-1,1)*32767)
case 8:return D.k.I(d<0?D.k.aB(d,-1,1)*2147483648:D.k.aB(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
n8:function n8(d,e){this.a=d
this.b=e},
adb:function adb(d,e){this.a=d
this.b=e},
Xi(d){var x=new A.NK(C.P(y.N,y.P))
x.aEv(d)
return x},
cuD(d){var x=new A.NK(C.P(y.N,y.P))
x.mH(0,d)
return x},
NK:function NK(d){this.a=d},
azQ:function azQ(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ahH(d,e)},
ahH:function ahH(d,e){this.a=d
this.b=e},
tN:function tN(d){this.a=d},
b_T:function b_T(d){this.a=d},
cEB(d){var x=new A.qj(C.P(y.p,y.r),new A.tN(C.P(y.N,y.P)))
x.b7S(d)
return x},
qj:function qj(d,e){this.a=d
this.b=e},
b_U:function b_U(d){this.a=d},
b_V:function b_V(d){this.a=d},
cEI(d,e){var x=new A.He(new Uint16Array(e))
x.aEA(d,e)
return x},
cED(d,e){var x=new A.vZ(new Uint32Array(e))
x.aEx(d,e)
return x},
cEE(d,e){var x,w=J.ho(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Q6(d.a9(),d.a9())
return new A.Ha(w)},
cEH(d,e){var x=new A.Hd(new Int16Array(e))
x.aEz(d,e)
return x},
cEF(d,e){var x=new A.Hb(new Int32Array(e))
x.aEy(d,e)
return x},
cEG(d,e){var x,w,v,u,t=J.ho(e,y.i)
for(x=0;x<e;++x){w=d.a9()
v=$.i0()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lK()
u=w[0]
v[0]=d.a9()
t[x]=new A.Q6(u,w[0])}return new A.Hc(t)},
cEJ(d,e){var x=new A.Ok(new Float32Array(e))
x.aEB(d,e)
return x},
cEC(d,e){var x=new A.Oj(new Float64Array(e))
x.aEw(d,e)
return x},
nb:function nb(d,e){this.a=d
this.b=e},
kp:function kp(){},
yG:function yG(d){this.a=d},
H9:function H9(d){this.a=d},
He:function He(d){this.a=d},
vZ:function vZ(d){this.a=d},
Ha:function Ha(d){this.a=d},
BW:function BW(d){this.a=d},
Hd:function Hd(d){this.a=d},
Hb:function Hb(d){this.a=d},
Hc:function Hc(d){this.a=d},
Ok:function Ok(d){this.a=d},
Oj:function Oj(d){this.a=d},
Ol:function Ol(d){this.a=d},
cBK(d){var x,w,v=new A.aOH()
if(!A.ctL(d))C.aK(A.cl("Not a bitmap file."))
d.d+=2
x=d.a9()
w=$.i0()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lK()
d.d+=4
w[0]=d.a9()
v.b=x[0]
return v},
ctL(d){if(d.c-d.d<2)return!1
return A.cC(d,null,0).au()===19778},
cUu(d,e){var x,w,v,u,t=e==null?A.cBK(d):e,s=d.d,r=d.a9(),q=d.a9(),p=$.i0()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lK()
x=q[0]
p[0]=d.a9()
q=q[0]
w=d.au()
v=d.au()
u=B.Ri[d.a9()]
d.a9()
p[0]=d.a9()
p[0]=d.a9()
p=d.a9()
d.a9()
s=new A.Fd(t,x,q,r,w,v,u,p,s)
s.a66(d,e)
return s},
mf:function mf(d,e){this.a=d
this.b=e},
aOH:function aOH(){this.b=$},
Fd:function Fd(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.z=k
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=l},
Vr:function Vr(d){this.a=$
this.b=null
this.c=d},
aOG:function aOG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aSv:function aSv(d){this.a=$
this.b=null
this.c=d},
aS4:function aS4(){},
aS8:function aS8(){},
ahP:function ahP(d){this.c=d},
ako:function ako(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
NP:function NP(d,e){this.a=d
this.b=e},
Gj:function Gj(d,e){this.a=d
this.b=e},
ahQ:function ahQ(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cDu(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b0V(f,e)
case 2:return new A.akq(f,g==null?1:g,e)
case 3:return new A.akq(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b0T(f,x,e)
w.aEF(e,f,x)
return w
case 5:return new A.b0U(f,g==null?16:g,e)
case 6:return new A.ako(f,g==null?32:g,!1,e)
case 7:return new A.ako(f,g==null?32:g,!0,e)
default:throw C.t(A.cl("Invalid compression type: "+d.k(0)))}},
tD:function tD(d,e){this.a=d
this.b=e},
aVI:function aVI(){},
b0S:function b0S(){},
cXL(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cl("Incomplete huffman data"))
return}x=d.d
w=d.a9()
v=d.a9()
d.d+=4
u=d.a9()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cl("Invalid huffman table size"))
d.d+=4
s=C.c6(65537,0,!1,y.p)
r=J.k2(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ahR()
A.cXM(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cl("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cXI(s,w,v,r)
A.cXK(s,r,d,u,v,g,f)},
cXK(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.c([0,0],y.t),n=f.d+D.i.b5(g+7,8)
for(x=0;f.d<n;){A.cuF(o,f)
for(;w=o[1],w>=14;){v=e[D.i.mP(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cuG(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cl(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cuF(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.mP(o[0],w)&D.i.ec(1,s)-1)>>>0){o[1]=w
r=A.cuG(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cl(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.ev(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cuG(v.b,h,o,f,j,x,i)}else throw C.t(A.cl(p))}if(x!==i)throw C.t(A.cl("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cuG(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cuF(f,g)
x=f[1]-8
f[1]=x
w=D.i.mP(f[0],x)&255
if(i+w>j)throw C.t(A.cl(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cl(s))
i=t}return i},
cXI(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ic(u,t)!==0)throw C.t(A.cl(n))
if(t>14){s=g[D.i.fN(u,t-14)]
if(s.a!==0)throw C.t(A.cl(n))
v=++s.b
r=s.c
if(r!=null){v=C.c6(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.c([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.ev(u,v)
for(p=D.i.ev(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cl(n))
s.a=t
s.b=e}}}},
cXM(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.c([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cl(s))
w=A.cDv(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cl(s))
v=A.cDv(8,p,d)+6
if(f+v>x)throw C.t(A.cl(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cl(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cXJ(h)},
cXJ(d){var x,w,v,u,t,s=C.c6(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cuF(d,e){d[0]=((d[0]<<8|e.cr())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cDv(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.L(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.mP(e[0],x)&D.i.ec(1,d)-1)>>>0},
ahR:function ahR(){this.b=this.a=0
this.c=null},
cXN(d){var x=new A.ahS(C.c([],y.m))
x.a68(d)
return x},
cXO(d){var x=A.d8(d,!1,null,0)
if(x.a9()!==20000630)return!1
if(x.cr()!==2)return!1
if((x.q0()&4294967289)>>>0!==0)return!1
return!0},
ahS:function ahS(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cF0(d,e,f){var x=new A.akp(d,C.c([],y.Q),C.P(y.N,y.n),B.ES,e)
x.aEp(d,e,f)
return x},
Xo:function Xo(){},
aVK:function aVK(d,e){this.a=d
this.b=e},
akp:function akp(d,e,f,g,h){var _=this
_.a=d
_.b=null
_.c=e
_.d=0
_.e=f
_.r=$
_.x=_.w=0
_.at=$
_.ax=g
_.ay=null
_.ch=$
_.CW=null
_.cx=0
_.cy=null
_.db=h
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.k2=$
_.k3=null},
b0T:function b0T(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aDZ:function aDZ(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b0U:function b0U(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b0V:function b0V(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
akq:function akq(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aVJ:function aVJ(){this.a=null},
cEd(d){var x=new Uint8Array(d*3)
return new A.Y9(A.cYH(d),d,null,new A.u8(x,d,3))},
cYG(d){return new A.Y9(d.a,d.b,d.c,A.cGq(d.d))},
cYH(d){var x
for(x=1;x<=8;++x)if(D.i.ec(1,x)>=d)return x
return 0},
Y9:function Y9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ya:function Ya(){},
akr:function akr(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
aj1:function aj1(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
aZ7:function aZ7(){var _=this
_.a=null
_.e=_.d=_.c=_.b=0
_.f=null
_.r=0
_.w=null
_.y=_.x=$
_.z=null
_.Q=0
_.as=null
_.ay=_.ax=_.at=0
_.ch=null
_.dy=_.dx=_.db=_.cy=_.cx=_.CW=0},
cEx(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.amm[x]===B.Fy)return null
w=d.au()
v=J.ho(w,y.Y)
for(u=0;u<w;++u){J.L(d.a,d.d++)
J.L(d.a,d.d++)
J.L(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.ajZ(d.a9(),d.a9())}return new A.b_Q(w,v)},
Of:function Of(d,e){this.a=d
this.b=e},
b_Q:function b_Q(d,e){this.d=d
this.e=e},
ajZ:function ajZ(d,e){this.d=d
this.e=e},
b_P:function b_P(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.z=k
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=l},
ajY:function ajY(){this.b=this.a=null},
aeo:function aeo(d,e,f){this.e=d
this.f=e
this.r=f},
GW:function GW(){},
GX:function GX(d){this.a=d},
Ys:function Ys(d){this.a=d},
b1g:function b1g(){this.d=null},
Cl:function Cl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b1j(){var x=C.c6(4,null,!1,y.a7),w=C.c([],y.j),v=y.bT,u=J.w8(0,v)
v=J.w8(0,v)
return new A.b1i(new A.NK(C.P(y.N,y.P)),x,w,u,v,C.c([],y.E))},
b1i:function b1i(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b1k:function b1k(d,e){this.a=d
this.b=e},
SG:function SG(d){this.a=d
this.b=0},
akA:function akA(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b1m:function b1m(){this.b=this.a=0},
b1n:function b1n(){this.r=this.f=$},
akB:function akB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.f=$
_.r=null
_.y=f
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=k
_.cx=_.CW=_.ch=_.ay=0
_.cy=$},
OW:function OW(){},
PP:function PP(d,e){this.a=d
this.b=e},
a07:function a07(d,e){this.a=d
this.b=e},
a09:function a09(){},
aks:function aks(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cvl(){var x=y.N
return new A.b0W(C.P(x,x),C.c([],y.d),C.c([],y.t))},
CS:function CS(d,e){this.a=d
this.b=e},
baE:function baE(){},
b0W:function b0W(d,e,f){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=d
_.ch=1
_.cx=e
_.cy=f},
a08:function a08(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
CT:function CT(d,e){this.a=d
this.b=e},
J0:function J0(d){this.b=this.a=0
this.e=d},
baF:function baF(d){this.b=this.a=null
this.c=d},
baG:function baG(){},
apn:function apn(){this.a=null},
apo:function apo(){this.a=null},
wE:function wE(){},
apq:function apq(){this.a=null},
apr:function apr(){this.a=null},
apu:function apu(){this.a=null},
apv:function apv(){this.a=null},
a0l:function a0l(d){this.b=d},
apt:function apt(){this.c=null},
bbo:function bbo(){var _=this
_.w=_.r=_.f=_.e=$},
PY:function PY(d){this.a=d
this.c=null},
cw8(d){var x=new A.bbq(C.P(y.p,y.a2))
x.aEW(d)
return x},
cwc(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.I(D.k.aB((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bbr(d,e){if(e===0)return 0
return D.i.I(D.i.aB(D.k.I(255*(1-(1-d/255)/(e/255))),0,255))},
bbt(d,e){return D.i.I(D.i.aB(d+e-255,0,255))},
cwe(d,e){return D.i.I(D.i.aB(255-(255-e)*(255-d),0,255))},
bbs(d,e){if(e===255)return 255
return D.k.I(D.k.aB(d/255/(1-e/255)*255,0,255))},
cwf(d,e){var x=d/255,w=e/255,v=1-w
return D.k.ad(255*(v*w*x+w*(1-v*(1-x))))},
cwa(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.ad(510*x*w)
else return D.k.ad(255*(1-2*(1-x)*(1-w)))},
cwg(d,e){if(e<128)return A.bbr(d,2*e)
else return A.bbs(d,2*(e-128))},
cwb(d,e){var x
if(e<128)return A.bbt(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cwd(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cw9(d,e){return D.k.ad(e+d-2*e*d/255)},
pw(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cH_(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.P(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a7)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.i6(b2,b2,B.aJ,0,B.bP,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cl("PSD: unsupported bit depth: "+C.H(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gac(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.A();){j=x.gU(x)
n+=t
switch(b4){case B.a34:j.saz(0,A.pw(r.c,n,t))
j.saL(A.pw(q.c,n,t))
j.saM(0,A.pw(p.c,n,t))
j.saI(0,v?A.pw(o.c,n,t):255)
if(j.gaI(j)!==0){j.saz(0,(j.gaz(j)+j.gaI(j)-255)*255/j.gaI(j))
j.saL((j.gaL()+j.gaI(j)-255)*255/j.gaI(j))
j.saM(0,(j.gaM(j)+j.gaI(j)-255)*255/j.gaI(j))}break
case B.a36:i=A.pw(r.c,n,t)
h=A.pw(q.c,n,t)
g=A.pw(p.c,n,t)
f=v?A.pw(o.c,n,t):255
e=((i*100>>>8)+16)/116
d=(h-128)/500+e
a0=e-(g-128)/200
a1=Math.pow(e,3)
e=a1>0.008856?a1:(e-0.13793103448275862)/7.787
a2=Math.pow(d,3)
d=a2>0.008856?a2:(d-0.13793103448275862)/7.787
a3=Math.pow(a0,3)
a0=a3>0.008856?a3:(a0-0.13793103448275862)/7.787
d=d*95.047/100
e=e*100/100
a0=a0*108.883/100
a4=d*3.2406+e*-1.5372+a0*-0.4986
a5=d*-0.9689+e*1.8758+a0*0.0415
a6=d*0.0557+e*-0.204+a0*1.057
a4=a4>0.0031308?1.055*Math.pow(a4,0.4166666666666667)-0.055:12.92*a4
a5=a5>0.0031308?1.055*Math.pow(a5,0.4166666666666667)-0.055:12.92*a5
a6=a6>0.0031308?1.055*Math.pow(a6,0.4166666666666667)-0.055:12.92*a6
a7=[D.k.I(D.k.aB(a4*255,0,255)),D.k.I(D.k.aB(a5*255,0,255)),D.k.I(D.k.aB(a6*255,0,255))]
j.saz(0,a7[0])
j.saL(a7[1])
j.saM(0,a7[2])
j.saI(0,f)
break
case B.a33:a8=A.pw(r.c,n,t)
f=k?A.pw(o.c,n,t):255
j.saz(0,a8)
j.saL(a8)
j.saM(0,a8)
j.saI(0,f)
break
case B.a35:a9=A.pw(r.c,n,t)
b0=A.pw(q.c,n,t)
e=A.pw(p.c,n,t)
b1=A.pw(b3.h(0,l?-1:3).c,n,t)
f=m?A.pw(o.c,n,t):255
a7=A.cM1(255-a9,255-b0,255-e,255-b1)
j.saz(0,a7[0])
j.saL(a7[1])
j.saM(0,a7[2])
j.saI(0,f)
break
default:throw C.t(A.cl("Unhandled color mode: "+C.H(b4)))}}return s},
uf:function uf(d,e){this.a=d
this.b=e},
bbq:function bbq(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
app:function app(){},
aps:function aps(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d2_(d,e){var x,w
switch(d){case"lsct":x=new A.apt()
w=e.c-e.d
e.a9()
if(w>=12){if(e.iF(4)!=="8BIM")C.aK(A.cl("Invalid key in layer additional data"))
x.c=e.iF(4)}if(w>=16)e.a9()
return x
default:return new A.a0l(e)}},
PZ:function PZ(){},
bbp:function bbp(){this.a=null},
a0n:function a0n(){},
ug:function ug(d,e,f){this.a=d
this.b=e
this.c=f},
lu:function lu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0m:function a0m(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Q_:function Q_(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
apw:function apw(){this.y=this.b=this.a=0},
zl(d,e){return(B.ra[d>>>8]<<17|B.ra[e>>>8]<<16|B.ra[d&255]<<1|B.ra[e&255])>>>0},
rx:function rx(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bbv:function bbv(){this.b=this.a=null},
ata:function ata(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
ox:function ox(d,e){this.a=d
this.b=e},
bk4:function bk4(){this.a=null
this.b=$},
bkg:function bkg(d){this.a=d
this.c=this.b=0},
atd:function atd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cwN(d,e,f){var x=new A.bki(e,d),w=y.s
x.e=C.c6(e,null,!1,w)
x.f=C.c6(e,null,!1,w)
return x},
bki:function bki(d,e){var _=this
_.a=d
_.c=e
_.d=0
_.f=_.e=null
_.r=$
_.x=_.w=null
_.y=0
_.z=2
_.as=0
_.at=null},
ate:function ate(d,e,f,g){var _=this
_.a=d
_.c=_.b=0
_.d=e
_.r=_.f=_.e=1
_.w=f
_.x=g
_.y=!1
_.z=1
_.as=_.Q=$
_.ay=_.ax=0
_.CW=_.ch=null
_.cy=_.cx=$
_.dx=1
_.fr=_.dy=0
_.go=null
_.k2=_.k1=_.id=$},
Ks:function Ks(d,e){this.a=d
this.b=e},
kZ:function kZ(d,e){this.a=d
this.b=e},
rO:function rO(d,e){this.a=d
this.b=e},
bkj:function bkj(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cFC(){return new A.b31(new Uint8Array(4096))},
b31:function b31(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bkh:function bkh(){this.b=this.a=null
this.c=$},
cx4(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c6(8,null,!1,y.ak),s=C.c6(4,null,!1,y.Z)
return new A.blx(d,e,new A.blD(),new A.blH(),new A.blz(x,w),new A.blJ(v,u),t,s,new Uint8Array(4))},
cJ1(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
blx:function blx(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.e=$
_.f=f
_.r=g
_.w=h
_.x=i
_.z=_.y=$
_.ax=_.at=_.as=_.Q=null
_.ch=_.ay=$
_.cx=_.CW=null
_.cy=$
_.db=j
_.dy=k
_.fr=null
_.fy=_.fx=$
_.go=null
_.id=l
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=$
_.R8=_.p4=null
_.x2=_.x1=_.to=_.ry=_.rx=_.RG=$
_.xr=null
_.y2=_.y1=0
_.bP=$
_.bz=null
_.a4=_.D=$
_.a7=null
_.ar=$},
blK:function blK(){},
cIZ(d){var x=new A.a3F(d)
x.b=254
x.c=0
x.d=-8
return x},
a3F:function a3F(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f5(d,e,f){return D.i.jZ(D.i.Y(d+2*e+f+2,2),32)},
d5b(d){var x,w=C.c([A.f5(J.L(d.a,d.d+-33),J.L(d.a,d.d+-32),J.L(d.a,d.d+-31)),A.f5(J.L(d.a,d.d+-32),J.L(d.a,d.d+-31),J.L(d.a,d.d+-30)),A.f5(J.L(d.a,d.d+-31),J.L(d.a,d.d+-30),J.L(d.a,d.d+-29)),A.f5(J.L(d.a,d.d+-30),J.L(d.a,d.d+-29),J.L(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xf(x*32,4,w)},
d53(d){var x=J.L(d.a,d.d+-33),w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95),s=A.cC(d,null,0),r=s.JN(),q=A.f5(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JN()
r=A.f5(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.JN()
q=A.f5(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JN()
r=A.f5(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d51(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.L(d.a,d.d+(w-32))+J.L(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.v1(v,u,u+4,x)}},
cx5(d,e){var x,w,v,u,t,s=255-J.L(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.L(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.pX()[v+J.L(d.a,d.d+(-32+u))]
J.cz(d.a,d.d+(x+u),t)}x+=32}},
d59(d){A.cx5(d,4)},
d5a(d){A.cx5(d,8)},
d58(d){A.cx5(d,16)},
d57(d){var x,w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95),s=J.L(d.a,d.d+-33),r=J.L(d.a,d.d+-32),q=J.L(d.a,d.d+-31),p=J.L(d.a,d.d+-30),o=J.L(d.a,d.d+-29)
d.m(0,96,A.f5(v,u,t))
x=A.f5(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.f5(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.f5(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.f5(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.f5(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.f5(o,p,q))},
d56(d){var x,w=J.L(d.a,d.d+-32),v=J.L(d.a,d.d+-31),u=J.L(d.a,d.d+-30),t=J.L(d.a,d.d+-29),s=J.L(d.a,d.d+-28),r=J.L(d.a,d.d+-27),q=J.L(d.a,d.d+-26),p=J.L(d.a,d.d+-25)
d.m(0,0,A.f5(w,v,u))
x=A.f5(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.f5(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.f5(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.f5(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.f5(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.f5(q,p,p))},
d5d(d){var x=J.L(d.a,d.d+-1),w=J.L(d.a,d.d+31),v=J.L(d.a,d.d+63),u=J.L(d.a,d.d+-33),t=J.L(d.a,d.d+-32),s=J.L(d.a,d.d+-31),r=J.L(d.a,d.d+-30),q=J.L(d.a,d.d+-29),p=D.i.jZ(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.jZ(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.jZ(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.jZ(D.i.Y(r+q+1,1),32))
d.m(0,96,A.f5(v,w,x))
d.m(0,64,A.f5(w,x,u))
p=A.f5(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.f5(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.f5(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.f5(s,r,q))},
d5c(d){var x,w=J.L(d.a,d.d+-32),v=J.L(d.a,d.d+-31),u=J.L(d.a,d.d+-30),t=J.L(d.a,d.d+-29),s=J.L(d.a,d.d+-28),r=J.L(d.a,d.d+-27),q=J.L(d.a,d.d+-26),p=J.L(d.a,d.d+-25)
d.m(0,0,D.i.jZ(D.i.Y(w+v+1,1),32))
x=D.i.jZ(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.jZ(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.jZ(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.f5(w,v,u))
x=A.f5(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.f5(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.f5(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.f5(s,r,q))
d.m(0,99,A.f5(r,q,p))},
d54(d){var x,w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95)
d.m(0,0,D.i.jZ(D.i.Y(w+v+1,1),32))
x=D.i.jZ(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.jZ(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.f5(w,v,u))
x=A.f5(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.f5(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d52(d){var x=J.L(d.a,d.d+-1),w=J.L(d.a,d.d+31),v=J.L(d.a,d.d+63),u=J.L(d.a,d.d+95),t=J.L(d.a,d.d+-33),s=J.L(d.a,d.d+-32),r=J.L(d.a,d.d+-31),q=J.L(d.a,d.d+-30),p=D.i.jZ(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.jZ(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.jZ(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.jZ(D.i.Y(u+v+1,1),32))
d.m(0,3,A.f5(s,r,q))
d.m(0,2,A.f5(t,s,r))
p=A.f5(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.f5(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.f5(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.f5(u,v,w))},
d5o(d){var x
for(x=0;x<16;++x)d.pU(x*32,16,d,-32)},
d5m(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.L(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v1(u,t,t+16,v)
x+=32}},
blB(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.v1(w,v,v+16,d)}},
d5e(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.L(d.a,d.d+(-1+w*32))+J.L(d.a,d.d+(w-32))
A.blB(D.i.Y(x,5),d)},
d5g(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.L(d.a,d.d+(-1+w*32))
A.blB(D.i.Y(x,4),d)},
d5f(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.L(d.a,d.d+(w-32))
A.blB(D.i.Y(x,4),d)},
d5h(d){A.blB(128,d)},
d5p(d){var x
for(x=0;x<8;++x)d.pU(x*32,8,d,-32)},
d5n(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.L(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v1(u,t,t+8,v)
x+=32}},
blC(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.v1(w,v,v+8,d)}},
d5i(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.L(d.a,d.d+(w-32))+J.L(d.a,d.d+(-1+w*32))
A.blC(D.i.Y(x,4),d)},
d5j(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.L(d.a,d.d+(w-32))
A.blC(D.i.Y(x,3),d)},
d5k(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.L(d.a,d.d+(-1+w*32))
A.blC(D.i.Y(x,3),d)},
d5l(d){A.blC(128,d)},
DN(d,e,f,g,h){var x=e+f+g*32,w=J.L(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
blA(d,e,f,g,h){A.DN(d,0,0,e,f+g)
A.DN(d,0,1,e,f+h)
A.DN(d,0,2,e,f-h)
A.DN(d,0,3,e,f-g)},
d55(){var x,w,v,u
if(!$.cJ_){for(x=-255;x<=255;++x){w=$.aMf()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.csN()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.csO()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.csP()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.pX()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cJ_=!0}},
bly:function bly(){},
d50(){var x,w=J.k2(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a3E(w)},
d5E(){var x,w,v,u,t=new Uint8Array(3),s=J.k2(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.k2(8,x)
for(u=0;u<8;++u)v[u]=A.d50()
s[w]=v}D.V.j3(t,0,3,255)
return new A.blI(t,s)},
blD:function blD(){this.d=$},
blH:function blH(){},
blJ:function blJ(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a3E:function a3E(d){this.a=d},
blI:function blI(d,e){this.a=d
this.b=e},
blz:function blz(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
KE:function KE(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
atR:function atR(){this.b=this.a=0},
atT:function atT(d,e,f){this.a=d
this.b=e
this.c=f},
atS:function atS(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
atU:function atU(d,e,f){this.a=d
this.b=e
this.c=f},
cx6(d,e){var x,w=C.c([],y.A),v=C.c([],y.F),u=new Uint32Array(2),t=new A.atP(d,u)
u=t.d=J.dO(D.cs.gan(u),0,null)
x=d.cr()
u.$flags&2&&C.I(u)
u[0]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[1]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[2]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[3]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[4]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[5]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[6]=x
x=d.cr()
u.$flags&2&&C.I(u)
u[7]=x
return new A.a3G(t,e,w,v)},
DO(d,e){return D.i.Y(d+D.i.ec(1,e)-1,e)},
a3G:function a3G(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=null
_.r=_.f=_.e=0
_.w=null
_.z=_.y=_.x=0
_.Q=null
_.as=0
_.at=f
_.ax=g
_.ay=0
_.ch=null
_.CW=$
_.db=_.cy=_.cx=null},
akt:function akt(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=null
_.r=_.f=_.e=0
_.w=null
_.z=_.y=_.x=0
_.Q=null
_.as=0
_.at=f
_.ax=g
_.ay=0
_.ch=null
_.CW=$
_.db=_.cy=_.cx=null},
atP:function atP(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
blE:function blE(d,e){this.a=d
this.b=e},
blF(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
zY(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
KG(d){if(d<0)return 0
if(d>255)return 255
return d},
blG(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d5q(d,e,f){return 4278190080},
d5r(d,e,f){return e},
d5w(d,e,f){return d[f]},
d5x(d,e,f){return d[f+1]},
d5y(d,e,f){return d[f-1]},
d5z(d,e,f){var x=d[f]
return A.zY(A.zY(e,d[f+1]),x)},
d5A(d,e,f){return A.zY(e,d[f-1])},
d5B(d,e,f){return A.zY(e,d[f])},
d5C(d,e,f){return A.zY(d[f-1],d[f])},
d5D(d,e,f){return A.zY(d[f],d[f+1])},
d5s(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.zY(A.zY(e,x),A.zY(w,v))},
d5t(d,e,f){var x=d[f],w=d[f-1]
return A.blG(x>>>24,e>>>24,w>>>24)+A.blG(x>>>16&255,e>>>16&255,w>>>16&255)+A.blG(x>>>8&255,e>>>8&255,w>>>8&255)+A.blG(x&255,e&255,w&255)<=0?x:e},
d5u(d,e,f){var x=d[f],w=d[f-1]
return(A.KG((e>>>24)+(x>>>24)-(w>>>24))<<24|A.KG((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.KG((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.KG((e&255)+(x&255)-(w&255)))>>>0},
d5v(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.zY(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.KG(u+D.i.b5(u-(t>>>24),2))<<24|A.KG(x+D.i.b5(x-(t>>>16&255),2))<<16|A.KG(w+D.i.b5(w-(t>>>8&255),2))<<8|A.KG(v+D.i.b5(v-(t&255),2)))>>>0},
KF:function KF(d,e){this.a=d
this.b=e},
atQ:function atQ(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bmq:function bmq(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a3O:function a3O(){},
aku:function aku(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cEt(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.ajI(x,w,new Int16Array(128))
x.Zk(0)
return x},
cYS(){var x,w=J.k2(5,y.x)
for(x=0;x<5;++x)w[x]=A.cEt()
return new A.Yg(w)},
ajI:function ajI(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Yg:function Yg(d){this.a=d},
RN:function RN(d,e){this.a=d
this.b=e},
aub:function aub(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
akv:function akv(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
aua:function aua(){this.b=this.a=null},
cEw(d){return new A.Yu(d.a,d.b,D.V.jO(d.c,0))},
b_O:function b_O(d,e){this.a=d
this.b=e},
Yu:function Yu(d,e,f){this.a=d
this.b=e
this.c=f},
i6(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nc(null,null,null,d,k,h,g,0)
x.gj4().push(x)
x.abN(o,i,e,f,j,l,m,n,p)
return x},
On(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Xi(t)
x=d.c
x=x==null?u:A.cEw(x)
w=d.w
v=d.r
t=new A.nc(u,x,t,u,v,w,d.y,d.z)
t.aEE(d,e,f,g)
return t},
BX(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.ps(0,f)
x=d.e
x=x==null?t:A.Xi(x)
w=d.c
w=w==null?t:A.cEw(w)
v=d.w
u=d.r
s=new A.nc(s,w,x,t,u,v,d.y,d.z)
s.aEC(d,e,f)
return s},
aiS:function aiS(d,e){this.a=d
this.b=e},
nc:function nc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=null
_.c=e
_.d=null
_.e=f
_.f=g
_.r=h
_.w=i
_.x=$
_.y=j
_.z=k},
b0B:function b0B(d,e){this.a=d
this.b=e},
b0A:function b0A(){},
mk:function mk(){},
cZq(d,e,f){return new A.Oq(new Uint16Array(d*e*f),d,e,f)},
Oq:function Oq(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
cZr(d,e,f){return new A.Or(new Float32Array(d*e*f),d,e,f)},
Or:function Or(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YA:function YA(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YB:function YB(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YC:function YC(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YD:function YD(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Os:function Os(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Ot:function Ot(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Ou:function Ou(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cZs(d,e,f){return new A.Ov(new Uint32Array(d*e*f),d,e,f)},
Ov:function Ov(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ow:function Ow(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cEL(d,e,f){return new A.Ox(new Uint8Array(d*e*f),null,d,e,f)},
Ox:function Ox(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
akw:function akw(d,e){this.a=d
this.b=e},
b98:function b98(){},
aoo:function aoo(d,e,f){this.c=d
this.a=e
this.b=f},
aop:function aop(d,e,f){this.c=d
this.a=e
this.b=f},
aoq:function aoq(d,e,f){this.c=d
this.a=e
this.b=f},
aor:function aor(d,e,f){this.c=d
this.a=e
this.b=f},
aos:function aos(d,e,f){this.c=d
this.a=e
this.b=f},
aot:function aot(d,e,f){this.c=d
this.a=e
this.b=f},
aov:function aov(d,e,f){this.c=d
this.a=e
this.b=f},
a_F:function a_F(d,e,f){this.c=d
this.a=e
this.b=f},
cGq(d){return new A.u8(new Uint8Array(C.cs(d.c)),d.a,d.b)},
u8:function u8(d,e,f){this.c=d
this.a=e
this.b=f},
cvU(d){return new A.IM(-1,0,-d.c,d)},
IM:function IM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvV(d){return new A.IN(-1,0,-d.c,d)},
IN:function IN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvW(d){return new A.IO(-1,0,-d.c,d)},
IO:function IO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvX(d){return new A.IP(-1,0,-d.c,d)},
IP:function IP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvY(d){return new A.IQ(-1,0,-d.c,d)},
IQ:function IQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvZ(d){return new A.IR(-1,0,-d.c,d)},
IR:function IR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uc(d,e,f,g,h){d.fU(0,e-1,f)
return new A.bah(d,e,e+g-1,f+h-1)},
bah:function bah(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a01(d){return new A.IS(-1,0,0,-1,0,d)},
IS:function IS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cw_(d){return new A.IT(-1,0,-d.c,d)},
IT:function IT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a02(d){return new A.IU(-1,0,0,-2,0,d)},
IU:function IU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cw0(d){return new A.IV(-1,0,-d.c,d)},
IV:function IV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a03(d){return new A.IW(-1,0,0,-(d.c<<2>>>0),d)},
IW:function IW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bai(d){return new A.IX(-1,0,-d.c,d)},
IX:function IX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f9:function f9(){},
deA(d,e){switch(e.a){case 0:A.aLI(d)
break
case 1:A.deD(d)
break
case 2:A.deB(d)
break}return d},
deD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj4().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b5(q,2)
t=d.a
if((t==null?i:t.geD())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.f9()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.f9()
j=l.ge_(l)
l.se_(0,k.ge_(k))
k.se_(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.f9()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.f9()
j=l.gaz(l)
l.saz(0,k.gaz(k))
k.saz(0,j)
j=l.gaL()
l.saL(k.gaL())
k.saL(j)
j=l.gaM(l)
l.saM(0,k.gaM(k))
k.saM(0,j)
j=l.gaI(l)
l.saI(0,k.gaI(k))
k.saI(0,j)}}return d},
aLI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj4().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b5(r,2)
t=d.a
if((t==null?h:t.geD())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.f9()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.f9()
i=k.ge_(k)
k.se_(0,j.ge_(j))
j.se_(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.f9()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.f9()
i=k.gaz(k)
k.saz(0,j.gaz(j))
j.saz(0,i)
i=k.gaL()
k.saL(j.gaL())
j.saL(i)
i=k.gaM(k)
k.saM(0,j.gaM(j))
j.saM(0,i)
i=k.gaI(k)
k.saI(0,j.gaI(j))
j.saI(0,i)}}return d},
deB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj4().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b5(q,2)
if((s?g:t.geD())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.f9()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.f9()
h=j.ge_(j)
j.se_(0,i.ge_(i))
i.se_(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.f9()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.f9()
h=j.gaz(j)
j.saz(0,i.gaz(i))
i.saz(0,h)
h=j.gaL()
j.saL(i.gaL())
i.saL(h)
h=j.gaM(j)
j.saM(0,i.gaM(i))
i.saM(0,h)
h=j.gaI(j)
j.saI(0,i.gaI(i))
i.saI(0,h)}}return d},
aXp:function aXp(d,e){this.a=d
this.b=e},
cl(d){return new A.YE(d)},
YE:function YE(d){this.a=d},
d8(d,e,f,g){var x=J.at(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.mp(d,g,Math.min(w,x),g,e)},
cC(d,e,f){var x=d.a,w=d.d,v=J.bM(x),u=e==null?d.c:d.d+f+e
return new A.mp(x,d.b,Math.min(v,u),w+f,d.e)},
mp:function mp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qz(d,e){return new A.ao9(d,new Uint8Array(e))},
ao9:function ao9(d,e){this.a=0
this.b=d
this.c=e},
Q6:function Q6(d,e){this.a=d
this.b=e},
cG3(d){return new Int8Array(d)},
d0l(d){return new Uint16Array(d)},
d4T(d){throw C.t(C.bq("Uint64List not supported on the web."))},
cZE(d,e,f){return J.ctf(d,e,f)},
cIH(d,e){return J.oU(d,e,null)},
cYg(d){return J.ctc(d,0,null)},
cYh(d){return d.ZD(0,0,null)},
deN(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
xE(d,e){var x,w,v=J.at(d),u=v.gv(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.he[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.he[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.he[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.he[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.he[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.he[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.he[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.he[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.he[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cyE(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbZ(0)
if(k==null)k=e.gbC(0)
if(h==null)h=d.gbZ(0)<e.gbZ(0)?d.gbZ(0):e.gbZ(0)
if(g==null)g=d.gbC(0)<e.gbC(0)?d.gbC(0):e.gbC(0)
x=f===B.uX
if(!x&&d.goK())d=d.a_m(d.go1())
w=k/g
v=l/h
u=y.p
t=J.k2(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.I(s*w)
r=J.k2(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.I(q*v)
if(x)A.d9h(e,d,i,j,h,g,r,t,null,B.D3)
else A.d8K(e,d,i,j,h,g,r,t,f,!1,null,B.D3)
return d},
d9h(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.f9()
e.tP(f+u,v,x)}},
d8K(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.f9()
A.def(e,f+u,v,x,null,l,!1,n,o)}},
def(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.anH(a6,a7))return a5
if(b0===B.uX||a5.goK())if(a5.anH(a6,a7)){a5.mO(a6,a7).hF(0,a8)
return a5}x=a8.ghO()
w=a8.ghE()
v=a8.ghL()
u=a8.gv(a8)<4?1:a8.ghS()
t=a9==null?u:a9
if(t===0)return a5
s=a5.mO(a6,a7)
r=s.ghO()
q=s.ghE()
p=s.ghL()
o=s.ghS()
switch(b0.a){case 0:return a5
case 1:break
case 2:x=Math.max(r,x)
w=Math.max(q,w)
v=Math.max(p,v)
break
case 3:x=1-(1-x)*(1-r)
w=1-(1-w)*(1-q)
v=1-(1-v)*(1-p)
break
case 4:n=t*o
m=1-o
l=1-t
k=x*m+r*l
j=w*m+q*l
i=v*m+p*l
l=D.k.aB(t,0.01,1)
m=t<0
h=m?0:1
g=D.k.aB(x/l*h,0,0.99)
h=D.k.aB(t,0.01,1)
l=m?0:1
f=D.k.aB(w/h*l,0,0.99)
l=D.k.aB(t,0.01,1)
m=m?0:1
e=D.k.aB(v/l*m,0,0.99)
m=r*t
l=q*t
h=p*t
d=n<x*o+m?0:1
a0=n<w*o+l?0:1
a1=n<v*o+h?0:1
x=(n+k)*(1-d)+(m/(1-g)+k)*d
w=(n+j)*(1-a0)+(l/(1-f)+j)*a0
v=(n+i)*(1-a1)+(h/(1-e)+i)*a1
break
case 5:x=r+x
w=q+w
v=p+v
break
case 6:x=Math.min(r,x)
w=Math.min(q,w)
v=Math.min(p,v)
break
case 7:x=r*x
w=q*w
v=p*v
break
case 8:x=x!==0?1-(1-r)/x:0
w=w!==0?1-(1-q)/w:0
v=v!==0?1-(1-p)/v:0
break
case 9:m=1-o
l=1-t
h=x*m
a2=r*l
x=2*r<o?2*x*r+h+a2:t*o-2*(o-r)*(t-x)+h+a2
h=w*m
a2=q*l
w=2*q<o?2*w*q+h+a2:t*o-2*(o-q)*(t-w)+h+a2
m=v*m
l=p*l
v=2*p<o?2*v*p+m+l:t*o-2*(o-p)*(t-v)+m+l
break
case 10:m=o===0
if(m)x=0
else{l=r/o
x=r*(t*l+2*x*(1-l))+x*(1-o)+r*(1-t)}if(m)w=0
else{l=q/o
w=q*(t*l+2*w*(1-l))+w*(1-o)+q*(1-t)}if(m)v=0
else{m=p/o
v=p*(t*m+2*v*(1-m))+v*(1-o)+p*(1-t)}break
case 11:m=2*x
l=1-o
h=1-t
a2=x*l
a3=r*h
x=m<t?m*r+a2+a3:t*o-2*(o-r)*(t-x)+a2+a3
m=2*w
a2=w*l
a3=q*h
w=m<t?m*q+a2+a3:t*o-2*(o-q)*(t-w)+a2+a3
m=2*v
l=v*l
h=p*h
v=m<t?m*p+l+h:t*o-2*(o-p)*(t-v)+l+h
break
case 12:x=Math.abs(x-r)
w=Math.abs(w-q)
v=Math.abs(v-p)
break
case 13:x=r-x
w=q-w
v=p-v
break
case 14:x=x!==0?r/x:0
w=w!==0?q/w:0
v=v!==0?p/v:0
break}a4=1-t
s.shO(x*t+r*o*a4)
s.shE(w*t+q*o*a4)
s.shL(v*t+p*o*a4)
s.shS(t+o*a4)
return a5},
det(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaI(0)===0)return d
x=D.k.aB(Math.min(g,h),0,d.gbZ(0)-1)
w=D.k.aB(Math.min(i,j),0,d.gbC(0)-1)
v=D.k.aB(Math.max(g,h),0,d.gbZ(0)-1)-x+1
u=D.k.aB(Math.max(i,j),0,d.gbC(0)-1)-w+1
if(e)t=f.gaI(0)===255
else t=!0
if(t){s=d.a.o7(0,x,w,v,u)
for(t=s.a;s.A();)t.hF(0,f)}else{r=f.gaI(0)/255
s=d.a.o7(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.A();){l=m.gaz(m)
k=!D.V.gai(t)?t[0]:0
m.saz(0,l*o+k*r)
k=m.gaL()
l=q?t[1]:0
m.saL(k*o+l*r)
l=m.gaM(m)
k=n?t[2]:0
m.saM(0,l*o+k*r)
k=m.gaI(m)
m.saI(0,k*(1-(p?t[3]:255)))}}return d},
cXP(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
for(x=1;x<=a3;)x=x<<1>>>0
x=x>>>1
w=x>>>1
v=C.c([0,0],y.t)
for(u=a4.$flags|0,t=x,x=w;x>=1;t=x,x=w){s=a5+a9*(a8-t)
r=a9*x
q=a9*t
p=a7*x
o=a7*t
for(n=(a6&x)>>>0!==0,m=a7*(a6-t),l=a5;l<=s;l+=q){k=l+m
for(j=l;j<=k;j+=o){i=j+p
h=j+r
g=h+p
if(a2){A.Xp(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Xp(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Xp(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Xp(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Xq(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Xq(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Xq(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Xq(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Xp(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Xq(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Xp(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Xq(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Xp(d,e,f){var x,w,v,u,t=$.oS()
t.$flags&2&&C.I(t)
t[0]=d
x=$.pY()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Xq(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cMB(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b1j().aqU(d))return new A.OW()
x=new A.a08(A.cvl())
if(x.Dp(d))return x
w=new A.aZ7()
w.f=A.d8(d,!1,n,0)
w.a=new A.aj1(C.c([],y.b))
if(w.aac())return w
v=new A.aua()
if(v.Dp(d))return v
u=new A.bkh()
if(u.XT(A.d8(d,!1,n,0))!=null)return u
if(A.cw8(d).c===943870035)return new A.bbp()
if(A.cXO(d))return new A.aVJ()
if(A.ctL(A.d8(d,!1,n,0)))return new A.Vr(!1)
t=new A.bk4()
s=A.d8(d,!1,n,0)
r=t.a=new A.ata(B.u3)
r.mH(0,s)
if(r.ao9())return t
q=new A.ajY()
r=A.d8(d,!1,n,0)
q.a=r
r=A.cEx(r)
q.b=r
if(r!=null)return q
p=new A.bbv()
if(p.k0(d)!=null)return p
o=new A.baF(C.c([],y.T))
if(o.Dp(d))return o
return n},
coG(d){var x=A.cMB(d)
return x==null?null:x.lb(0,d,null)},
dgY(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cxY==null){x=$.cxY=new Uint8Array(768)
for(w=-256;w<0;++w)x[256+w]=0
for(w=0;w<256;++w)x[256+w]=w
for(w=256;w<512;++w)x[256+w]=255}for(x=a6.$flags|0,w=0;w<64;++w){v=a4[w]
u=a3[w]
x&2&&C.I(a6)
a6[w]=v*u}for(t=0,w=0;w<8;++w,t+=8){v=1+t
u=a6[v]
if(u===0&&a6[2+t]===0&&a6[3+t]===0&&a6[4+t]===0&&a6[5+t]===0&&a6[6+t]===0&&a6[7+t]===0){v=D.i.Y(5793*a6[t]+512,10)
s=(v&2147483647)-((v&2147483648)>>>0)
x&2&&C.I(a6)
a6[t]=s
a6[t+1]=s
a6[t+2]=s
a6[t+3]=s
a6[t+4]=s
a6[t+5]=s
a6[t+6]=s
a6[t+7]=s
continue}r=D.i.Y(5793*a6[t]+128,8)
q=(r&2147483647)-((r&2147483648)>>>0)
r=4+t
p=D.i.Y(5793*a6[r]+128,8)
o=(p&2147483647)-((p&2147483648)>>>0)
p=2+t
n=a6[p]
m=6+t
l=a6[m]
k=7+t
j=a6[k]
i=D.i.Y(2896*(u-j)+128,8)
h=(i&2147483647)-((i&2147483648)>>>0)
j=D.i.Y(2896*(u+j)+128,8)
g=(j&2147483647)-((j&2147483648)>>>0)
j=3+t
u=a6[j]<<4
f=(u&2147483647)-((u&2147483648)>>>0)
u=5+t
i=a6[u]<<4
e=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(q-o+1,1)
s=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(q+o+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(n*3784+l*1567+128,8)
i=(i&2147483647)-((i&2147483648)>>>0)
d=D.i.Y(n*1567-l*3784+128,8)
n=(d&2147483647)-((d&2147483648)>>>0)
d=D.i.Y(h-e+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a0=D.i.Y(h+e+1,1)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Y(g+f+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.i.Y(g-f+1,1)
f=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.i.Y(q-i+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
i=D.i.Y(q+i+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(s-n+1,1)
i=(i&2147483647)-((i&2147483648)>>>0)
a2=D.i.Y(s+n+1,1)
o=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.i.Y(h*2276+a0*3406+2048,12)
s=(a2&2147483647)-((a2&2147483648)>>>0)
a0=D.i.Y(h*3406-a0*2276+2048,12)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Y(f*799+d*4017+2048,12)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
d=D.i.Y(f*4017-d*799+2048,12)
f=(d&2147483647)-((d&2147483648)>>>0)
x&2&&C.I(a6)
a6[t]=q+s
a6[k]=q-s
a6[v]=o+a0
a6[m]=o-a0
a6[p]=i+f
a6[u]=i-f
a6[j]=a1+h
a6[r]=a1-h}for(w=0;w<8;++w){v=8+w
u=a6[v]
if(u===0&&a6[16+w]===0&&a6[24+w]===0&&a6[32+w]===0&&a6[40+w]===0&&a6[48+w]===0&&a6[56+w]===0){u=D.i.Y(5793*a6[w]+8192,14)
s=(u&2147483647)-((u&2147483648)>>>0)
x&2&&C.I(a6)
a6[w]=s
a6[v]=s
a6[16+w]=s
a6[24+w]=s
a6[32+w]=s
a6[40+w]=s
a6[48+w]=s
a6[56+w]=s
continue}r=D.i.Y(5793*a6[w]+2048,12)
q=(r&2147483647)-((r&2147483648)>>>0)
r=32+w
p=D.i.Y(5793*a6[r]+2048,12)
o=(p&2147483647)-((p&2147483648)>>>0)
p=16+w
n=a6[p]
m=48+w
l=a6[m]
k=56+w
j=a6[k]
i=D.i.Y(2896*(u-j)+2048,12)
h=(i&2147483647)-((i&2147483648)>>>0)
j=D.i.Y(2896*(u+j)+2048,12)
g=(j&2147483647)-((j&2147483648)>>>0)
j=24+w
f=a6[j]
u=40+w
e=a6[u]
i=D.i.Y(q-o+1,1)
s=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(q+o+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(n*3784+l*1567+2048,12)
i=(i&2147483647)-((i&2147483648)>>>0)
d=D.i.Y(n*1567-l*3784+2048,12)
n=(d&2147483647)-((d&2147483648)>>>0)
d=D.i.Y(h-e+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a0=D.i.Y(h+e+1,1)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Y(g+f+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.i.Y(g-f+1,1)
f=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.i.Y(q-i+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
i=D.i.Y(q+i+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Y(s-n+1,1)
i=(i&2147483647)-((i&2147483648)>>>0)
a2=D.i.Y(s+n+1,1)
o=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.i.Y(h*2276+a0*3406+2048,12)
s=(a2&2147483647)-((a2&2147483648)>>>0)
a0=D.i.Y(h*3406-a0*2276+2048,12)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Y(f*799+d*4017+2048,12)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
d=D.i.Y(f*4017-d*799+2048,12)
f=(d&2147483647)-((d&2147483648)>>>0)
x&2&&C.I(a6)
a6[w]=q+s
a6[k]=q-s
a6[v]=o+a0
a6[m]=o-a0
a6[p]=i+f
a6[u]=i-f
a6[j]=a1+h
a6[r]=a1-h}for(x=$.cxY,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
deR(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aJ(0,274)){x=d8.h(0,d7).gh_(0)
x.toString
w=x}else w=0
x=d9.d
v=x.e
v.toString
x=x.d
x.toString
u=w>=5&&w<=8
if(u)t=x
else t=v
if(u)s=v
else s=x
r=A.i6(d6,d6,B.aJ,0,B.bP,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Xi(d8)
r.gt7().h(0,d7).sh_(0,d6)
q=x-1
p=v-1
d8=d9.Q
switch(d8.length){case 1:o=d8[0]
n=o.e
m=o.f
l=o.r
d8=w===8
x=w===7
v=w===6
k=w===5
j=w===4
i=w===3
h=w===2
g=0
while(!0){f=d9.d.d
f.toString
if(!(g<f))break
e=n[D.i.ic(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.ic(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eN(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eN(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eN(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eN(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eN(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eN(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eN(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eN(d,g,a1,a1,a1)}++d}++g}break
case 3:o=d8[0]
a2=d8[1]
a3=d8[2]
a4=o.e
a5=a2.e
a6=a3.e
m=o.f
l=o.r
a7=a2.f
a8=a2.r
a9=a3.f
b0=a3.r
d8=w===8
x=w===7
v=w===6
k=w===5
j=w===4
i=w===3
h=w===2
g=0
while(!0){f=d9.d.d
f.toString
if(!(g<f))break
b1=D.i.ic(g,l)
b2=D.i.ic(g,a8)
b3=D.i.ic(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.ic(d,m)
b7=D.i.ic(d,a7)
b8=D.i.ic(d,a9)
a1=e[b6]<<8>>>0
b9=b4[b7]-128
c0=b5[b8]-128
a0=D.i.Y(a1+359*c0+128,8)
c1=D.i.aB((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1-88*b9-183*c0+128,8)
c2=D.i.aB((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1+454*b9+128,8)
c3=D.i.aB((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.eN(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eN(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eN(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eN(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eN(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eN(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eN(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eN(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.cl("Unsupported color mode (4 components)"))
x=x.d===0
o=d8[0]
a2=d8[1]
a3=d8[2]
c4=d8[3]
a4=o.e
a5=a2.e
a6=a3.e
c5=c4.e
m=o.f
l=o.r
a7=a2.f
a8=a2.r
a9=a3.f
b0=a3.r
c6=c4.f
c7=c4.r
d8=w===8
v=w===7
k=w===6
j=w===5
i=w===4
h=w===3
f=w===2
g=0
while(!0){a0=d9.d.d
a0.toString
if(!(g<a0))break
b1=D.i.ic(g,l)
b2=D.i.ic(g,a8)
b3=D.i.ic(g,b0)
c8=D.i.ic(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.ic(d,m)
b7=D.i.ic(d,a7)
b8=D.i.ic(d,a9)
d1=D.i.ic(d,c6)
if(x){d2=e[b6]
d3=b4[b7]
a1=b5[b8]
d4=c9[d1]}else{a1=e[b6]
b9=b4[b7]
c0=b5[b8]
d4=c9[d1]
d0=c0-128
d2=255-D.i.aB(D.k.I(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.I(D.k.aB(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.aB(D.k.I(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
c1=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(d3*d4,8)
c2=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(a1*d4,8)
c3=(d0&2147483647)-((d0&2147483648)>>>0)
if(f){d0=r.a
if(d0!=null)d0.eN(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eN(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eN(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eN(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eN(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eN(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eN(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eN(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cl("Unsupported color mode"))}return r},
d5Y(d,e,f,g,h,i){A.d5V(i,d,e,f,g,h,!0,i)},
d5Z(d,e,f,g,h,i){A.d5W(i,d,e,f,g,h,!0,i)},
d5X(d,e,f,g,h,i){A.d5U(i,d,e,f,g,h,!0,i)},
RM(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.L(d.a,d.d+x)
v=J.L(e.a,e.d+x)
J.cz(f.a,f.d+x,w+v)}},
d5V(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.d8(d,!1,v,u),r=A.d8(d,!1,v,u),q=A.cC(r,v,0)
if(h===0){r.m(0,0,J.L(s.a,s.d))
A.RM(A.cC(s,v,1),q,A.cC(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.RM(s,A.cC(q,v,x),r,1,!0)
A.RM(A.cC(s,v,1),q,A.cC(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d5W(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.d8(d,!1,x,w),t=A.d8(k,!1,x,w),s=A.cC(t,x,0)
if(h===0){t.m(0,0,J.L(u.a,u.d))
A.RM(A.cC(u,x,1),s,A.cC(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.RM(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d5U(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.d8(d,!1,s,r),o=A.d8(k,!1,s,r),n=A.cC(o,s,0)
if(h===0){o.m(0,0,J.L(p.a,p.d))
A.RM(A.cC(p,s,1),n,A.cC(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.RM(p,A.cC(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.L(n.a,n.d+(w-1))+J.L(n.a,n.d+v)-J.L(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.L(p.a,p.d+w)
J.cz(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dcF(d){var x="ifd0",w=A.BX(d,!1,!1)
if(!d.gt7().h(0,x).a.aJ(0,274)||d.gt7().h(0,x).gh_(0)===1)return w
w.e=A.Xi(d.gt7())
w.gt7().h(0,x).sh_(0,null)
switch(d.gt7().h(0,x).gh_(0)){case 2:return A.aLI(w)
case 3:return A.deA(w,B.ahX)
case 4:return A.aLI(A.LF(w,180))
case 5:return A.aLI(A.LF(w,90))
case 6:return A.LF(w,90)
case 7:return A.aLI(A.LF(w,-90))
case 8:return A.LF(w,-90)}return w},
cM9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goK()
if(d.gt7().h(0,"ifd0").a.aJ(0,274)&&d.gt7().h(0,"ifd0").gh_(0)!==1)d=A.dcF(d)
x=D.k.ad(e*(d.gbC(0)/d.gbZ(0)))
if(e<=0)e=D.k.ad(x*(d.gbZ(0)/d.gbC(0)))
w=x
if(e===d.gbZ(0)&&x===d.gbC(0))return A.BX(d,!1,!1)
v=new Int32Array(e)
u=d.gbZ(0)/e
for(t=0;t<e;++t)v[t]=D.k.I(t*u)
s=d.gj4().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.c([],r):o)[p]
m=A.On(n,x,!0,e)
l=q==null
if(!l)q.mj(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geD())!=null)for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.mO(l,g)
l=D.k.I(l.ge_(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lv(t,h,l)}}else for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dS(l,g,f)
m.tP(t,h,l==null?new A.f9():l)}}}q.toString
return q},
LF(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goK()
if(D.i.ah(a6,90)===0)switch(D.i.b5(a6,90)){case 1:return A.dbF(a7)
case 2:return A.dbD(a7)
case 3:return A.dbE(a7)
default:return A.BX(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gbZ(0)
t=a7.gbZ(0)
s=a7.gbC(0)
r=a7.gbC(0)
q=0.5*a7.gbZ(0)
p=0.5*a7.gbC(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gj4().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.c([],u):j)[k]
t=l==null
h=t?a5:l.C_()
if(h==null){g=D.k.I(s)
h=A.On(a7,D.k.I(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gac(t);t.A();){f=t.gU(t)
e=f.gi7(f)
d=f.giq(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.tP(e,d,i.avR(a1,a2,B.alp))}}l.toString
return l},
dbF(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj4(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=v==null
r=s?k:v.C_()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.On(t,q==null?0:q,!0,o)}if(s)v=r
s=t.a
s=s==null?k:s.b
n=(s==null?0:s)-1
m=0
while(!0){s=r.a
s=s==null?k:s.b
if(!(m<(s==null?0:s)))break
l=0
while(!0){s=r.a
s=s==null?k:s.a
if(!(l<(s==null?0:s)))break
s=t.a
s=s==null?k:s.dS(m,n-l,k)
r.tP(l,m,s==null?new A.f9():s);++l}++m}}v.toString
return v},
dbD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj4(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.C_()
if(n==null)n=A.BX(t,!0,!0)
if(s)v=n
m=0
while(!0){s=n.a
s=s==null?k:s.b
if(!(m<(s==null?0:s)))break
s=o-m
l=0
while(!0){r=n.a
r=r==null?k:r.a
if(!(l<(r==null?0:r)))break
r=t.a
r=r==null?k:r.dS(p-l,s,k)
n.tP(l,m,r==null?new A.f9():r);++l}++m}}v.toString
return v},
dbE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj4(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.C_()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.On(t,p==null?0:p,!0,n)}if(s)v=q
m=0
while(!0){s=q.a
s=s==null?k:s.b
if(!(m<(s==null?0:s)))break
s=r-m
l=0
while(!0){p=q.a
p=p==null?k:p.a
if(!(l<(p==null?0:p)))break
p=t.a
p=p==null?k:p.dS(s,l,k)
q.tP(l,m,p==null?new A.f9():p);++l}++m}}v.toString
return v},
dd3(a8,a9,b0,b1,b2){var x,w=a8.gi7(a8)-a9,v=a8.giq(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gi7(a8)+1-a9,s=a8.giq(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gi7(a8)+1-a9,p=a8.giq(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gi7(a8)-a9,m=a8.giq(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gi7(a8)+0.5-a9,j=a8.giq(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gi7(a8)+0.5-a9,g=a8.giq(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gi7(a8)-a9,d=a8.giq(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gi7(a8)+1-a9,a2=a8.giq(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gi7(a8)+0.5-a9,a5=a8.giq(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cnG(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dhT(d){$.cAb().m(0,0,d)
return $.cRi()[0]},
cNY(d,e,f,g){return(D.i.aB(d,0,255)|D.i.aB(e,0,255)<<8|D.i.aB(f,0,255)<<16|D.i.aB(g,0,255)<<24)>>>0},
uT(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gdq(),q=d.geD(),p=q==null?null:q.gdq()
if(p==null)p=d.gdq()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gj8():d.h(0,0)
e.m(0,0,A.aLv(C.l3(d.h(0,0))?D.k.ez(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aLv(d.h(0,v),p,r))
else if(x===2){u=A.aLv(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aLv(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aLv(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
pT(d,e,f,g,h){var x,w,v=d.geD(),u=v==null?null:v.gdq()
if(u==null)u=d.gdq()
v=h==null
x=v?null:h.gdq()
f=x==null?f:x
if(f==null)f=d.gdq()
x=v?null:h.gv(h)
g=x==null?g:x
if(g==null)g=d.gv(d)
if(e==null)e=0
if(f===u&&g===d.gv(d)){if(v)return d.e6(0)
h.hF(0,d)
return h}switch(f.a){case 3:if(v)w=new A.y1(new Uint8Array(g))
else w=h
return A.uT(d,w,e)
case 0:return A.uT(d,v?new A.MU(g,0):h,e)
case 1:return A.uT(d,v?new A.MW(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.MY(g,new Uint8Array(v))}else w=h
return A.uT(d,w,e)
case 4:if(v)w=new A.MV(new Uint16Array(g))
else w=h
return A.uT(d,w,e)
case 5:if(v)w=new A.MX(new Uint32Array(g))
else w=h
return A.uT(d,w,e)
case 6:if(v)w=new A.MS(new Int8Array(g))
else w=h
return A.uT(d,w,e)
case 7:if(v)w=new A.MQ(new Int16Array(g))
else w=h
return A.uT(d,w,e)
case 8:if(v)w=new A.MR(new Int32Array(g))
else w=h
return A.uT(d,w,e)
case 9:if(v)w=new A.MN(new Uint16Array(g))
else w=h
return A.uT(d,w,e)
case 10:if(v)w=new A.MO(new Float32Array(g))
else w=h
return A.uT(d,w,e)
case 11:if(v)w=new A.MP(new Float64Array(g))
else w=h
return A.uT(d,w,e)}},
jT(d){return 0.299*d.gaz(d)+0.587*d.gaL()+0.114*d.gaM(d)},
cM1(d,e,f,g){var x=1-g/255
return C.c([D.k.ad(255*(1-d/255)*x),D.k.ad(255*(1-e/255)*x),D.k.ad(255*(1-f/255)*x)],y.t)},
hf(d){var x,w,v,u=$.cAa()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cRg()[0]
if(d===0)return x>>>16
if($.i4==null)A.iX()
w=$.cDW.dg()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.cYe(x)},
cYe(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.mP(t+(D.i.ev(1,x-1)-1)+(D.i.fN(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
iX(){var x,w,v,u,t=$.i4
if(t!=null)return t
x=new Uint32Array(65536)
$.i4=J.ctc(D.cs.gan(x),0,null)
t=new Uint16Array(512)
$.cDW.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.cYf(w)
t=$.i4
t.toString
return t},
cYf(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[76]
A=a.updateHolder(c[73],A)
B=c[78]
A.b_E.prototype={
aEu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.ev(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.bmS.prototype={}
A.ckM.prototype={
ba3(d,e,f,g){var x,w,v,u,t,s=null
while(!0){x=d.c
w=d.d
w===$&&C.a()
if(!(x<w))break
w=d.b
w.toString
v=d.c=x+1
u=w[x]
d.c=v+1
t=w[v]
if((u&8)!==8)return!1
if(D.i.ah(u*256+t,31)!==0)return!1
if((t>>>5&1)!==0){d.a9()
return!1}if(s!=null)e.l_(s)
x=new A.aoa(new Uint8Array(32768),B.lF)
new A.b0J(d,x).aTB()
s=J.dO(D.V.gan(x.c),x.c.byteOffset,x.b)
d.a9()}if(s!=null)e.l_(s)
return!0}}
A.bmT.prototype={}
A.ckN.prototype={
alO(d,e){var x=A.cvM(B.jX,32768)
this.alQ(A.akl(d,B.lF,null,null),x,e,!1,null)
return x.T3()},
alQ(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.jX
x=(D.i.aB(15,0,15)-8<<4|8)>>>0
e.ba(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.ba(u)
t=d.c
s=A.deN(d)
d.c=t
u=f==null?6:f
A.cWw(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.jX){e.ba(r)
e.ba(q)
e.ba(p)
e.ba(u)}else{e.ba(u)
e.ba(p)
e.ba(q)
e.ba(r)}}}
A.Sb.prototype={
P(){return"_DeflateFlushMode."+this.b}}
A.aSl.prototype={
aKv(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aNd(d)
if(x==null)return!1
$.vA.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.ec(1,e)
t.at=u-1
t.db=15
t.cy=32768
t.dx=32767
t.dy=5
t.ax=new Uint8Array(u*2)
t.ch=new Uint16Array(u)
t.CW=new Uint16Array(32768)
t.y1=16384
t.f=new Uint8Array(65536)
t.r=65536
t.bP=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cR0()
u=t.R8
u.a=w
u.c=$.cR_()
u=t.RG
u.a=v
u.c=$.cQZ()
t.ak=t.ar=0
t.a7=8
t.abV()
t.ay=2*t.Q
D.dt.j3(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aKu(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Vp()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.uo&&t.c!==666
else s=w}else s=w
if(s){switch($.vA.dg().e){case 0:v=t.aKy(d)
break
case 1:v=t.aKw(d)
break
case 2:v=t.aKx(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.bYh){t.kq(2,3)
t.BK(256,B.qZ)
t.ajb()
s=t.a7
s===$&&C.a()
x=t.ak
x===$&&C.a()
if(1+s+10-x<9){t.kq(2,3)
t.BK(256,B.qZ)
t.ajb()}t.a7=7}else{t.agN(0,0,!1)
if(d===B.bYi){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Vp()}}if(d!==B.nL)return 0
return 1},
abV(){var x=this,w=x.p1
w===$&&C.a()
D.dt.j3(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dt.j3(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dt.j3(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a4=x.bz=x.D=0},
XC(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cCN(d,v[t+1],v[t],r))++t
if(A.cCN(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
aeT(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&C.I(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&C.a()
p=n*2
o=v[p]
v.$flags&2&&C.I(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&C.a()
p=n*2
o=v[p]
v.$flags&2&&C.I(v)
v[p]=o+1}v===$&&C.a()
p=v[32]
v.$flags&2&&C.I(v)
v[32]=p+1}else if(s<=10){v===$&&C.a()
p=v[34]
v.$flags&2&&C.I(v)
v[34]=p+1}else{v===$&&C.a()
p=v[36]
v.$flags&2&&C.I(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aGD(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.aeT(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.aeT(x,u)
v.RG.UG(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.yi[w]*2+1]!==0)break}u=v.bz
u===$&&C.a()
v.bz=u+(3*(w+1)+5+5+4)
return w},
b1m(d,e,f){var x,w,v,u=this
u.kq(d-257,5)
x=e-1
u.kq(x,5)
u.kq(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kq(v[B.yi[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.afr(v,d-1)
v=u.p2
v===$&&C.a()
u.afr(v,x)},
afr(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&C.a()
n.kq(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kq(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kq(q[32]&65535,q[33]&65535)
n.kq(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kq(q[34]&65535,q[35]&65535)
n.kq(t-3,3)}else{q===$&&C.a()
n.kq(q[36]&65535,q[37]&65535)
n.kq(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aZu(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.V.ea(x,w,w+f,d,e)
v.x=v.x+f},
pb(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
BK(d,e){var x=d*2
this.kq(e[x]&65535,e[x+1]&65535)},
kq(d,e){var x,w=this,v=w.ak
v===$&&C.a()
x=w.ar
if(v>16-e){x===$&&C.a()
v=w.ar=(x|D.i.ev(d,v)&65535)>>>0
w.pb(v)
w.pb(A.pS(v,8))
w.ar=A.pS(d,16-w.ak)
w.ak=w.ak+(e-16)}else{x===$&&C.a()
w.ar=(x|D.i.ev(d,v)&65535)>>>0
w.ak=v+e}},
GI(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bP
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.pS(d,8)
r.$flags&2&&C.I(r)
r[x+w*2]=v
v=s.f
w=s.bP
x=s.y2
v.$flags&2&&C.I(v)
v[w+x*2+1]=d
w=s.xr
w===$&&C.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&C.a()
x=e*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1}else{r=s.a4
r===$&&C.a()
s.a4=r+1
r=s.p1
r===$&&C.a()
x=(B.NM[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cJC(d-1)*2
r=w[x]
w.$flags&2&&C.I(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&C.a()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&C.a()
x=s.fr
x===$&&C.a()
for(w=s.p2,t=0;t<30;++t){w===$&&C.a()
u+=w[t*2]*(5+B.qU[t])}u=A.pS(u,3)
w=s.a4
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a85(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&C.a()
if(q!==0){x=0
do{q=r.f
q===$&&C.a()
w=r.bP
w===$&&C.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&C.a()
u=q[w+x]&255;++x
if(v===0)r.BK(u,d)
else{t=B.NM[u]
r.BK(t+256+1,d)
s=B.Kv[t]
if(s!==0)r.kq(u-B.aF1[t],s);--v
t=A.cJC(v)
r.BK(t,e)
s=B.qU[t]
if(s!==0)r.kq(v-B.b3n[t],s)}}while(x<r.y2)}r.BK(256,d)
r.a7=d[513]},
awR(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.pS(u,2)?0:1},
ajb(){var x=this,w=x.ak
w===$&&C.a()
if(w===16){w=x.ar
w===$&&C.a()
x.pb(w)
x.pb(A.pS(w,8))
x.ak=x.ar=0}else if(w>=8){w=x.ar
w===$&&C.a()
x.pb(w)
x.ar=A.pS(x.ar,8)
x.ak=x.ak-8}},
a6V(){var x=this,w=x.ak
w===$&&C.a()
if(w>8){w=x.ar
w===$&&C.a()
x.pb(w)
x.pb(A.pS(w,8))}else if(w>0){w=x.ar
w===$&&C.a()
x.pb(w)}x.ak=x.ar=0},
w0(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.awR()
s.p4.UG(s)
s.R8.UG(s)
v=s.aGD()
w=s.bz
w===$&&C.a()
u=A.pS(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.pS(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.agN(x,r,d)
else if(t===u){s.kq(2+(d?1:0),3)
s.a85(B.qZ,B.Ob)}else{s.kq(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b1m(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a85(x,r)}s.abV()
if(d)s.a6V()
s.fr=s.id
s.Vp()},
aKy(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.uo;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.VN()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&C.a()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&C.a()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.w0(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.w0(!1)}r=d===B.nL
s.w0(r)
return r?3:1},
agN(d,e,f){var x,w=this
w.kq(f?1:0,3)
w.a6V()
w.a7=8
w.pb(e)
w.pb(A.pS(e,8))
x=(~e>>>0)+65536&65535
w.pb(x)
w.pb(A.pS(x,8))
x=w.ax
x===$&&C.a()
w.aZu(x,d,e)},
VN(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&C.a()
w=n.k2
w===$&&C.a()
v=n.id
v===$&&C.a()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&C.a()
u=x}else{x=n.Q
x===$&&C.a()
if(v>=x+x-262){w=n.ax
w===$&&C.a()
D.V.ea(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&C.a()
n.fr=x-t
x=n.cy
x===$&&C.a()
w=n.CW
w===$&&C.a()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&C.I(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&C.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&C.I(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&C.a()
if(x>=w)return
x=n.ax
x===$&&C.a()
r=n.aZW(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.ev(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aKw(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.uo,w=$.vA.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.VN()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.ev(u,t)
u=m.ax
u===$&&C.a()
s=m.id
s===$&&C.a()
u=u[s+2]
r=m.dx
r===$&&C.a()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&C.a()
t=u[r]
v=t&65535
q=m.ch
q===$&&C.a()
p=m.at
p===$&&C.a()
q.$flags&2&&C.I(q)
q[(s&p)>>>0]=t
u.$flags&2&&C.I(u)
u[r]=s}if(v!==0){u=m.id
u===$&&C.a()
t=m.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&C.a()
if(u!==2)m.fx=m.acv(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.GI(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.vA.b
if(s===$.vA)C.aK(C.akN(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.ev(s,r)
s=m.ax
s===$&&C.a()
s=s[t+2]
q=m.dx
q===$&&C.a()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&C.a()
r=s[q]
v=r&65535
p=m.ch
p===$&&C.a()
n=m.at
n===$&&C.a()
p.$flags&2&&C.I(p)
p[(t&n)>>>0]=r
s.$flags&2&&C.I(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&C.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&C.a()
r=D.i.ev(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.GI(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.w0(!1)}x=d===B.nL
m.w0(x)
return x?3:1},
aKx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.uo,w=$.vA.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.VN()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.ev(u,t)
u=l.ax
u===$&&C.a()
s=l.id
s===$&&C.a()
u=u[s+2]
r=l.dx
r===$&&C.a()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&C.a()
t=u[r]
v=t&65535
q=l.ch
q===$&&C.a()
p=l.at
p===$&&C.a()
q.$flags&2&&C.I(q)
q[(s&p)>>>0]=t
u.$flags&2&&C.I(u)
u[r]=s}u=l.fx
u===$&&C.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.vA.b
if(s===$.vA)C.aK(C.akN(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.acv(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&C.a()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&C.a()
o=u+l.k2-3
n=l.GI(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.ev(s,r)
s=l.ax
s===$&&C.a()
s=s[t+2]
q=l.dx
q===$&&C.a()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&C.a()
r=s[q]
v=r&65535
p=l.ch
p===$&&C.a()
m=l.at
m===$&&C.a()
p.$flags&2&&C.I(p)
p[(t&m)>>>0]=r
s.$flags&2&&C.I(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.w0(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.GI(0,u[t-1]&255))l.w0(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&C.a()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&C.a()
if(x!==0){x=l.ax
x===$&&C.a()
w=l.id
w===$&&C.a()
l.GI(0,x[w-1]&255)
l.go=0}x=d===B.nL
l.w0(x)
return x?3:1},
acv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.vA.dg().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.vA.dg().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.vA.dg().a)i=i>>>2
s=j.k2
s===$&&C.a()
if(u>s)u=s
o=t-258
n=x
m=h
do{c$0:{h=j.ax
x=d+n
s=!0
if(h[x]===p)if(h[x-1]===q)if(h[d]===h[m]){l=d+1
x=h[l]!==h[m+1]}else{x=s
l=d}else{x=s
l=d}else{x=s
l=d}if(x)break c$0
m+=2;++l
do{++m;++l
x=!1
if(h[m]===h[l]){++m;++l
if(h[m]===h[l]){++m;++l
if(h[m]===h[l]){++m;++l
if(h[m]===h[l]){++m;++l
if(h[m]===h[l]){++m;++l
if(h[m]===h[l]){++m;++l
if(h[m]===h[l]){++m;++l
x=h[m]===h[l]&&m<t}}}}}}}}while(x)
k=258-(t-m)
if(k>n){j.k1=d
if(k>=u){n=k
break}h=j.ax
x=o+k
q=h[x-1]
p=h[x]
n=k}m=o}h=j.ch
h===$&&C.a()
d=h[d&w]&65535
if(d>v){--i
h=i!==0}else h=!1}while(h)
h=j.k2
if(n<=h)return n
return h},
aZW(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iE(f)
u=v.gv(0)
if(u===0)return 0
t=v.h2()
s=t.length
if(u>s)u=s
D.V.hi(d,e,e+u,t)
r.e+=u
r.d=A.xE(t,r.d)
return u},
Vp(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.ar4(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aNd(d){switch(d){case 0:return new A.t1(0,0,0,0,0)
case 1:return new A.t1(4,4,8,4,1)
case 2:return new A.t1(4,5,16,8,1)
case 3:return new A.t1(4,6,32,32,1)
case 4:return new A.t1(4,4,16,16,2)
case 5:return new A.t1(8,16,32,32,2)
case 6:return new A.t1(8,16,128,128,2)
case 7:return new A.t1(8,32,128,256,2)
case 8:return new A.t1(32,128,258,1024,2)
case 9:return new A.t1(32,258,258,4096,2)}return null}}
A.t1.prototype={}
A.bM0.prototype={
aMX(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&C.a()
x=e.c
x===$&&C.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&C.I(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&C.a()
o=q[p]
d.$flags&2&&C.I(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&C.a()
if(l>j)continue
j=x[r]
s&2&&C.I(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.bz
o===$&&C.a()
a0.bz=o+h*(r+i)
if(p){o=a0.D
o===$&&C.a()
a0.D=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&C.I(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
for(;l!==0;){--n
f=q[n]
s=e.b
s===$&&C.a()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.bz
k===$&&C.a()
a0.bz=k+(r-o)*d[s]
d[p]=r}--l}}},
UG(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&C.a()
x=h.c
x===$&&C.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&C.I(u)
u[o]=q
r&2&&C.I(s)
s[q]=0
p=q}else{x&2&&C.I(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&C.I(u)
u[n]=m
n=m*2
x&2&&C.I(g)
g[n]=1
r&2&&C.I(s)
s[m]=0
l=d.bz
l===$&&C.a()
d.bz=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b5(n,2);q>=1;--q)d.XC(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.XC(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&C.I(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&C.I(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.XC(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aMX(d)
A.d6J(g,p,d.rx)}}
A.ceP.prototype={}
A.b0J.prototype={
grF(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aTB(){var x,w,v=this
v.e=v.d=0
if(v.grF()==null)return
while(!0){x=v.grF()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.aY3())return}},
aY3(){var x,w,v,u=this,t=u.grF()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pc(3)
switch(D.i.Y(v,1)){case 0:if(u.aYm()===-1)return!1
break
case 1:if(u.a8G($.cP1(),$.cP0())===-1)return!1
break
case 2:if(u.aY9()===-1)return!1
break
default:return!1}return(v&1)===0},
pc(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grF()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grF()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.ev(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ec(1,d)
t.d=D.i.ic(w,d)
t.e=x-d
return(w&u-1)>>>0},
XR(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grF()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grF()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.ev(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.ev(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ic(v,s)
r.e=w-s
return t&65535},
aYm(){var x,w,v=this
v.e=v.d=0
x=v.pc(16)
w=v.pc(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grF().gv(0))return-1
v.c.bkQ(v.grF().iE(x))
return 0},
aY9(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pc(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pc(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pc(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pc(3)
if(t===-1)return-1
v[B.yi[u]]=t}s=A.ajH(v)
r=m+x
q=new Uint8Array(r)
p=J.dO(D.V.gan(q),0,m)
o=J.dO(D.V.gan(q),m,x)
if(n.aJK(r,s,q)===-1)return-1
return n.a8G(A.ajH(p),A.ajH(o))},
a8G(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.XR(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.ba(w&255)
continue}v=w-257
u=B.bfn[v]+p.pc(B.bhu[v])
t=p.XR(e)
if(t<0||t>29)return-1
s=B.bfz[t]+p.pc(B.qU[t])
for(r=-s;u>s;){x.l_(x.iu(r))
u-=s}if(u===s)x.l_(x.iu(r))
else x.l_(x.a4Z(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grF()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.aB(r,0,q)}return 0},
aJK(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.XR(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pc(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pc(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pc(7)
if(s===-1)return-1
s+=11
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
default:if(u<0||u>15)return-1
q=v+1
x&2&&C.I(f)
f[v]=u
v=q
w=u
break}}return 0}}
A.bmR.prototype={
ze(d){var x=A.cvM(B.lF,32768)
B.ab_.ba3(A.akl(d,B.jX,null,null),x,!1,!1)
return x.T3()}}
A.aw4.prototype={
alM(d,e,f){var x=A.cvM(B.jX,32768)
B.vj.alQ(A.akl(d,B.lF,null,null),x,e,!1,null)
return x.T3()},
qK(d){return this.alM(d,null,15)}}
A.ads.prototype={
P(){return"ByteOrder."+this.b}}
A.b0P.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
ayt(d,e){var x=this.b
if(x==null)return A.akl(C.c([],y.t),B.lF,null,null)
return A.akl(x,this.a,d,e)},
cr(){var x=this.b
x.toString
return x[this.c++]},
h2(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dO(D.V.gan(t),u.b.byteOffset+u.c,x)}}
A.b0Q.prototype={
a9(){var x=this,w=x.cr(),v=x.cr(),u=x.cr(),t=x.cr()
if(x.a===B.jX)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iE(d){var x=this,w=x.ayt(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.aoa.prototype={
T3(){return J.dO(D.V.gan(this.c),this.c.byteOffset,this.b)},
ba(d){var x,w,v=this
if(v.b===v.c.length)v.aXv()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
ar4(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Xj(w-u)
D.V.hi(v,x,w,d)
t.b+=e},
l_(d){return this.ar4(d,null)},
bkQ(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Xj(x+(v?0:w.length-d.c)-s)}if(!v)D.V.ea(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a4Z(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dO(D.V.gan(x.c),x.c.byteOffset+d,e-d)},
iu(d){return this.a4Z(d,null)},
Xj(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.V.hi(u,0,v,w)
this.c=u},
aXv(){return this.Xj(null)},
gv(d){return this.b}}
A.b8z.prototype={}
A.aPU.prototype={
P(){return"Channel."+this.b}}
A.ij.prototype={
A(){var x=this.b
return++this.a<x.gv(x)},
gU(d){return this.b.h(0,this.a)}}
A.MN.prototype={
e6(d){return new A.MN(new Uint16Array(C.cs(this.a)))},
gdq(){return B.ha},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hf(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){return this.gaz(0)},
gaz(d){var x,w=this.a
if(!D.dt.gai(w)){w=w[0]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gaL(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gaM(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gaI(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dt.gai(v)){w=A.hf(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=A.hf(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=A.hf(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=A.hf(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MO.prototype={
e6(d){return new A.MO(new Float32Array(C.cs(this.a)))},
gdq(){return B.hQ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.hh.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.hh.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hh.gai(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MP.prototype={
e6(d){return new A.MP(new Float64Array(C.cs(this.a)))},
gdq(){return B.iS},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.hi.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.hi.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hi.gai(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MQ.prototype={
e6(d){return new A.MQ(new Int16Array(C.cs(this.a)))},
gdq(){return B.iU},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jo.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jo.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jo.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MR.prototype={
e6(d){return new A.MR(new Int32Array(C.cs(this.a)))},
gdq(){return B.iV},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.db.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.db.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.db.gai(v)){C.cb(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MS.prototype={
e6(d){return new A.MS(new Int8Array(C.cs(this.a)))},
gdq(){return B.iT},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jp.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jp.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jp.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MU.prototype={
e6(d){var x=this.b
x===$&&C.a()
return new A.MU(this.a,x)},
gdq(){return B.eH},
geD(){return null},
B4(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,7-d)&1}else x=0
return x},
Fk(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.ev(1,d))>>>0:(x&~(D.i.ev(1,d)&255))>>>0},
h(d,e){return this.B4(e)},
m(d,e,f){return this.Fk(e,f)},
ge_(d){return this.B4(0)},
gaz(d){return this.B4(0)},
gaL(){return this.B4(1)},
gaM(d){return this.B4(2)},
gaI(d){return this.B4(3)},
gj8(){return A.jT(this)},
hF(d,e){this.hG(e.gaz(e),e.gaL(),e.gaM(e),e.gaI(e))},
hG(d,e,f,g){var x=this
x.Fk(0,d)
x.Fk(1,e)
x.Fk(2,f)
x.Fk(3,g)},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1,
gv(d){return this.a}}
A.MV.prototype={
e6(d){return new A.MV(new Uint16Array(C.cs(this.a)))},
gdq(){return B.cR},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.dt.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.dt.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dt.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MW.prototype={
e6(d){var x=this.b
x===$&&C.a()
return new A.MW(this.a,x)},
gdq(){return B.f9},
geD(){return null},
B5(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,6-(d<<1>>>0))&3}else x=0
return x},
Fl(d,e){var x,w,v
if(d>=this.a)return
x=B.aTz[d]
w=D.k.I(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.ev(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.B5(e)},
m(d,e,f){return this.Fl(e,f)},
ge_(d){return this.B5(0)},
gaz(d){return this.B5(0)},
gaL(){return this.B5(1)},
gaM(d){return this.B5(2)},
gaI(d){return this.B5(3)},
gj8(){return A.jT(this)},
hF(d,e){this.hG(e.gaz(e),e.gaL(),e.gaM(e),e.gaI(e))},
hG(d,e,f,g){var x=this
x.Fl(0,d)
x.Fl(1,e)
x.Fl(2,f)
x.Fl(3,g)},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1,
gv(d){return this.a}}
A.MX.prototype={
e6(d){return new A.MX(new Uint32Array(C.cs(this.a)))},
gdq(){return B.hR},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.cs.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.cs.gai(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jT(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.cs.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MY.prototype={
e6(d){return new A.MY(this.a,new Uint8Array(C.cs(this.b)))},
gdq(){return B.fa},
geD(){return null},
Bj(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fN(x[0],4-(d<<2>>>0))&15:D.i.fN(x[1],4-((d&1)<<2))&15}return x},
GB(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.aB(D.k.I(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.Bj(e)},
m(d,e,f){return this.GB(e,f)},
ge_(d){return this.Bj(0)},
gaz(d){return this.Bj(0)},
gaL(){return this.Bj(1)},
gaM(d){return this.Bj(2)},
gaI(d){return this.Bj(3)},
gj8(){return A.jT(this)},
hF(d,e){this.hG(e.gaz(e),e.gaL(),e.gaM(e),e.gaI(e))},
hG(d,e,f,g){var x=this
x.GB(0,d)
x.GB(1,e)
x.GB(2,f)
x.GB(3,g)},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1,
gv(d){return this.a}}
A.y1.prototype={
aEk(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
e6(d){return new A.y1(new Uint8Array(C.cs(this.a)))},
gdq(){return B.aJ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.V.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.V.gai(x)?x[0]:0},
saz(d,e){var x,w=this.a
if(!D.V.gai(w)){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaL(){var x=this.a
return x.length>1?x[1]:0},
saL(d){var x,w=this.a
if(w.length>1){x=D.k.I(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
saM(d,e){var x,w=this.a
if(w.length>2){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[2]=x}},
gaI(d){var x=this.a
return x.length>3?x[3]:255},
saI(d,e){var x,w=this.a
if(w.length>3){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[3]=x}},
ghO(){var x=this.a
return(!D.V.gai(x)?x[0]:0)/255},
ghE(){return this.gaL()/255},
ghL(){return this.gaM(0)/255},
ghS(){return this.gaI(0)/255},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
gac(d){return new A.ij(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.aei.prototype={}
A.Fz.prototype={}
A.n8.prototype={
P(){return"Format."+this.b}}
A.adb.prototype={
P(){return"BlendMode."+this.b}}
A.NK.prototype={
Ki(d){var x=$.ct3()
if(!x.aJ(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dh(x,x.r,x.e,C.G(x).i("dh<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.A();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dh(q,q.r,q.e,C.G(q).i("dh<1>"));q.A();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Ki(o)+"\n"):r+("\t"+j.Ki(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.dh(q,q.r,q.e,C.G(q).i("dh<1>"));o.A();){m=o.d
r+=m+"\n"
if(!q.aJ(0,m))q.m(0,m,new A.qj(C.P(v,u),new A.tN(C.P(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dh(m,m.r,m.e,C.G(m).i("dh<1>"));m.A();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Ki(k)+"\n"):r+("\t"+j.Ki(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jw(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.k_(19789)
a4.k_(42)
a4.ip(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qj(C.P(y.p,y.r),new A.tN(C.P(y.N,y.P))))
w=y.N
v=y.p
u=C.P(w,v)
for(t=C.G(x),s=new C.dh(x,x.r,x.e,t.i("dh<1>")),r=y.r,q=y.P,p=8;s.A();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aJ(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.vZ(m))}else n.a.T(0,34665)
if(o.aJ(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.vZ(m))}else n.a.T(0,40965)
if(o.aJ(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.vZ(m))}else n.a.T(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d4(n,n.r,n.e,C.G(n).i("d4<2>"));n.A();){m=n.d
l=B.jb[m.gfa(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.dh(o,o.r,o.e,C.G(o).i("dh<1>"));n.A();){m=n.d
if(!o.aJ(0,m))o.m(0,m,new A.qj(C.P(v,r),new A.tN(C.P(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d4(k,k.r,k.e,C.G(k).i("d4<2>"));m.A();){k=m.d
l=B.jb[k.gfa(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ce<1>"),o=i-1,t=t.i("cx<2>"),h=0;h<i;++h){g=new C.ce(x,s).dC(0,h)
f=new C.cx(x,t).dC(0,h)
n=f.b.a
if(n.aJ(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.tO(k)}if(n.aJ(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.tO(k)}if(n.aJ(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.tO(k)}m=u.h(0,g)
m.toString
d.ais(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ip(0)
else{m=u.h(0,new C.ce(x,s).dC(0,h+1))
m.toString
a4.ip(m)}d.ait(a4,f)
for(m=new C.dh(n,n.r,n.e,C.G(n).i("dh<1>"));m.A();){k=m.d
if(!n.aJ(0,k))n.m(0,k,new A.qj(C.P(v,r),new A.tN(C.P(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.ais(a4,e,k+2+12*e.a.a)
d.ait(a4,e)}}a4.b=a2},
ais(d,e,f){var x,w,v,u,t,s,r=e.a
d.k_(r.a)
for(r=new C.dh(r,r.r,r.e,C.G(r).i("dh<1>"));r.A();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfa(w)===B.hX?B.dn:w.gfa(w)
t=v&&w.gfa(w)===B.hX?1:w.gv(w)
d.k_(x)
d.k_(u.a)
d.ip(t)
s=B.jb[w.gfa(w).a]*w.gv(w)
if(s<=4){w.jw(0,d)
for(;s<4;){d.ba(0);++s}}else{d.ip(f)
f+=s}}return f},
ait(d,e){var x,w
for(x=e.a,x=new C.d4(x,x.r,x.e,C.G(x).i("d4<2>"));x.A();){w=x.d
if(B.jb[w.gfa(w).a]*w.gv(w)>4)w.jw(0,d)}},
mH(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.au()
if(w===18761){a5.e=!1
if(a5.au()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.au()!==42){a5.e=a3
return!1}}else return!1
v=a5.a9()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qj(C.P(s,r),new A.tN(C.P(q,p)))
k=a5.au()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ae8(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a7)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.a9()
if(e===v)break}for(u=new C.d4(u,u.r,u.e,C.G(u).i("d4<2>"));u.A();){o=u.d
for(m=J.bQ(B.yL.gen(B.yL)),f=o.a,d=o.b.a;m.A();){a0=m.gU(m)
if(f.aJ(0,a0)){a5.d=x+o.h(0,a0).I(0)
l=new A.qj(C.P(s,r),new A.tN(C.P(q,p)))
k=a5.au()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ae8(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a7)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.yL.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
ae8(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.a9(),q=new A.azQ(t,null)
if(s>13)return q
x=B.Oi[s]
w=r*B.jb[s]
v=d.d
if((w>4?d.d=d.a9()+e:v)+w>d.c)return q
u=d.iE(w)
switch(x.a){case 0:break
case 6:q.b=new A.BW(new Int8Array(C.cs(J.ctf(D.V.gan(u.h2()),0,r))))
break
case 1:q.b=new A.yG(new Uint8Array(C.cs(u.iE(r).h2())))
break
case 7:q.b=new A.Ol(new Uint8Array(C.cs(u.iE(r).h2())))
break
case 2:q.b=new A.H9(r===0?"":u.iF(r-1))
break
case 3:q.b=A.cEI(u,r)
break
case 4:q.b=A.cED(u,r)
break
case 5:q.b=A.cEE(u,r)
break
case 10:q.b=A.cEG(u,r)
break
case 8:q.b=A.cEH(u,r)
break
case 9:q.b=A.cEF(u,r)
break
case 11:q.b=A.cEJ(u,r)
break
case 12:q.b=A.cEC(u,r)
break}d.d=v+4
return q}}
A.azQ.prototype={}
A.ahH.prototype={}
A.tN.prototype={
aEv(d){d.a.b1(0,new A.b_T(this))},
gai(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d4(w,w.r,w.e,C.G(w).i("d4<2>"));w.A();){x=w.d
if(!(x.a.a===0&&x.b.gai(0)))return!1}return!0},
aJ(d,e){return this.a.aJ(0,e)},
h(d,e){var x=this.a
if(!x.aJ(0,e))x.m(0,e,new A.qj(C.P(y.p,y.r),new A.tN(C.P(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qj.prototype={
b7S(d){d.a.b1(0,new A.b_U(this))
d.b.a.b1(0,new A.b_V(this))},
aJ(d,e){return this.a.aJ(0,e)},
h(d,e){if(typeof e=="string")e=B.Xq.h(0,e)
if(C.l3(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Xq.h(0,e)
if(!C.l3(e))return
if(f instanceof A.kp)this.a.m(0,e,f)
else{x=$.ct3().h(0,e)
if(x!=null)switch(x.b.a){case 1:break
case 2:break
case 3:break
case 4:break
case 5:break
case 6:break
case 7:break
case 8:break
case 9:break
case 10:break
case 11:break
case 12:break
case 0:break}}},
gh_(d){var x=this.a.h(0,274)
return x==null?null:x.I(0)},
sh_(d,e){this.a.T(0,274)}}
A.nb.prototype={
P(){return"IfdValueType."+this.b}}
A.kp.prototype={
iG(d,e){return 0},
I(d){return this.iG(0,0)},
r8(d){return 0},
r7(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kp&&x.gfa(x)===e.gfa(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
tO(d){}}
A.yG.prototype={
e6(d){return new A.yG(new Uint8Array(C.cs(this.a)))},
gfa(d){return B.Gj},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.yG){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r7(){return this.a},
jw(d,e){e.l_(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.H9.prototype={
e6(d){return new A.H9(this.a)},
gfa(d){return B.ch},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.H9){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.q.gu(x)===D.q.gu(w)}else x=!1
return x},
gu(d){return D.q.gu(this.a)},
r7(){return new Uint8Array(C.cs(new C.cc(this.a)))},
jw(d,e){e.l_(new C.cc(this.a))
e.ba(0)},
k(d){return this.a}}
A.He.prototype={
aEA(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.He(new Uint16Array(C.cs(this.a)))},
gfa(d){return B.bW},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.He){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r7(){return J.ih(D.dt.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.k_(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.vZ.prototype={
aEx(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.vZ(new Uint32Array(C.cs(this.a)))},
gfa(d){return B.dn},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vZ){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r7(){return J.ih(D.cs.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ip(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Ha.prototype={
e6(d){return new A.Ha(C.fY(this.a,!0,y.i))},
gfa(d){return B.et},
gv(d){return this.a.length},
iG(d,e){return this.a[e].I(0)},
I(d){return this.iG(0,0)},
r8(d){return this.a[0].r8(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Ha){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jw(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
e.ip(u.a)
e.ip(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.BW.prototype={
e6(d){return new A.BW(new Int8Array(C.cs(this.a)))},
gfa(d){return B.Gn},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.BW){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r7(){return J.ih(D.jp.gan(this.a))},
jw(d,e){e.l_(J.dO(D.jp.gan(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hd.prototype={
aEz(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.oS()
t.$flags&2&&C.I(t)
t[0]=u
u=$.pY()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Hd(new Int16Array(C.cs(this.a)))},
gfa(d){return B.Go},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hd){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r7(){return J.ih(D.jo.gan(this.a))},
jw(d,e){var x,w=new Int16Array(1),v=J.cB7(D.jo.gan(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.k_(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hb.prototype={
aEy(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i0()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lK()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Hb(new Int32Array(C.cs(this.a)))},
gfa(d){return B.Gp},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hb){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r7(){return J.ih(D.db.gan(this.a))},
jw(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aMh()
v.$flags&2&&C.I(v)
v[0]=w
e.ip($.csS()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hc.prototype={
e6(d){return new A.Hc(C.fY(this.a,!0,y.i))},
gfa(d){return B.Gk},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Hc){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iG(d,e){return this.a[e].I(0)},
I(d){return this.iG(0,0)},
r8(d){return this.a[0].r8(0)},
jw(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
t=$.aMh()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.csS()
e.ip(s[0])
t[0]=u.b
e.ip(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.Ok.prototype={
aEB(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i0()
t.$flags&2&&C.I(t)
t[0]=u
u=$.EM()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Ok(new Float32Array(C.cs(this.a)))},
gfa(d){return B.Gl},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ok){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
r7(){return J.ih(D.hh.gan(this.a))},
r8(d){return this.a[0]},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bkN(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.Oj.prototype={
aEw(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Sc()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Oj(new Float64Array(C.cs(this.a)))},
gfa(d){return B.Gm},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Oj){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
r8(d){return this.a[0]},
r7(){return J.ih(D.hi.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bkO(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.Ol.prototype={
e6(d){return new A.Ol(new Uint8Array(C.cs(this.a)))},
gfa(d){return B.hX},
gv(d){return this.a.length},
r7(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ol){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jw(d,e){e.l_(this.a)},
k(d){return"<data>"}}
A.mf.prototype={
P(){return"BmpCompression."+this.b}}
A.aOH.prototype={}
A.Fd.prototype={
a66(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.uZ||x===B.v_}else x=!0
if(x){x=q.as=d.a9()
w=A.cnG(x)
q.CW=w
v=D.i.fN(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.a9()
u=A.cnG(w)
q.cy=u
t=D.i.fN(w,u)
q.db=x?255/t:0
w=q.ax=d.a9()
u=A.cnG(w)
q.dx=u
s=D.i.fN(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.v_){o=q.ay=d.a9()
x=A.cnG(o)
q.fr=x
r=D.i.fN(o,x)
q.fx=r>0?255/r:0}else if(q.f===16){q.ay=4278190080
q.fr=24
q.fx=1}else{q.ay=4278190080
q.fr=24
q.fx=1}}else if(q.f===16){q.as=31744
q.CW=10
q.cx=8.225806451612904
q.at=992
q.cy=5
q.db=8.225806451612904
q.ax=31
q.dx=0
q.dy=8.225806451612904
q.fx=q.fr=q.ay=0}else{q.as=16711680
q.CW=16
q.cx=1
q.at=65280
q.cy=8
q.db=1
q.ax=255
q.dx=0
q.dy=1
q.ay=4278190080
q.fr=24
q.fx=1}o=d.d
d.d=o+(p-(o-q.fy))
if(q.f<=8)q.bim(d)},
gIk(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbC(d){return Math.abs(this.c)},
bim(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ec(1,s.f)
s.ch=new A.u8(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.L(d.a,d.d++)
v=J.L(d.a,d.d++)
u=J.L(d.a,d.d++)
t=J.L(d.a,d.d++)
s.ch.KJ(x,u,v,w,t)}},
ba2(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cr()
for(v=7;v>=0;--v)e.$4(D.i.mP(w,v)&1,0,0,0)
return}else if(x===2){w=d.cr()
for(v=6;v>=0;v-=2)e.$4(D.i.mP(w,v)&2,0,0,0)}else if(x===4){w=d.cr()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cr(),0,0,0)
return}}x=o.r
if(x===B.uZ&&o.f===32){u=d.a9()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.I(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.I(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.I(t*x)
if(o.gIk())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.Cd){q=d.cr()
r=d.cr()
s=d.cr()
p=d.cr()
return e.$4(s,r,q,o.gIk()?255:p)}else if(t===24){q=d.cr()
r=d.cr()
return e.$4(d.cr(),r,q,255)}else if(t===16){u=d.au()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.I(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.I(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.I(t*x)
if(o.gIk())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cl("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gbZ(d){return this.b}}
A.Vr.prototype={
k0(d){var x,w=null
if(!A.ctL(A.d8(d,!1,w,0)))return w
x=A.d8(d,!1,w,0)
this.a=x
return this.b=A.cUu(x,w)},
jm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nc(f,f,f,f,0,B.bP,0,0)
x=g.a
x===$&&C.a()
w=e.a.b
w===$&&C.a()
x.d=w
v=e.f
w=e.b
u=D.i.b5(w*v+31,32)*4
x=g.c
if(x)t=4
else if(v===1||v===4||v===8)t=1
else{s=v===32?4:3
t=s}if(x)r=B.aJ
else if(v===1)r=B.eH
else{if(v===2)s=B.f9
else if(v===4)s=B.fa
else s=B.aJ
r=s}q=x?f:e.ch
p=A.i6(f,f,r,0,B.bP,e.gbC(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbC(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iu(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dS(0,m,f)
if(h==null)h=new A.f9()
for(;n.a<i;)e.ba2(k,new A.aOG(n,g,i,e,h))}return p},
lb(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
hq(d,e){return this.lb(0,e,null)}}
A.aSv.prototype={}
A.aS4.prototype={}
A.aS8.prototype={}
A.ahP.prototype={}
A.ako.prototype={
IW(){return this.w},
q2(d,e,f,g,h){throw C.t(A.cl("B44 compression not yet supported."))},
Eg(d,e,f){return this.q2(d,e,f,null,null)},
k(d){return C.H(this.r)+" "+this.x}}
A.NP.prototype={
P(){return"ExrChannelType."+this.b}}
A.Gj.prototype={
P(){return"ExrChannelName."+this.b}}
A.ahQ.prototype={
gb9U(){var x=this.c
x===$&&C.a()
return x},
aEo(d){var x=this,w=d.Jt()
x.a=w
if(w.length===0)return
x.c=B.b6j[d.a9()]
d.cr()
d.d+=3
x.f=d.a9()
x.r=d.a9()
w=x.a
if(w==="R"){x.w=!0
x.b=B.aht}else if(w==="G"){x.w=!0
x.b=B.ahu}else if(w==="B"){x.w=!0
x.b=B.ahv}else if(w==="A"){x.w=!0
x.b=B.ahw}else{x.w=!1
x.b=B.ahx}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cl("EXR Invalid pixel type: "+x.gb9U().k(0)))}}}
A.tD.prototype={
P(){return"ExrCompressorType."+this.b}}
A.aVI.prototype={
q2(d,e,f,g,h){throw C.t(A.cl("Unsupported compression type"))},
Eg(d,e,f){return this.q2(d,e,f,null,null)}}
A.b0S.prototype={}
A.ahR.prototype={}
A.ahS.prototype={
a68(d){var x,w,v,u,t=this,s=A.d8(d,!1,null,0)
if(s.a9()!==20000630)throw C.t(A.cl("File is not an OpenEXR image file."))
x=t.d=s.cr()
if(x!==2)throw C.t(A.cl("Cannot read version "+x+" image files."))
x=t.e=s.q0()
if((x&4294967289)>>>0!==0)throw C.t(A.cl("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cF0(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cF0(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cl("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a7)(x),++u)x[u].bil(s)
t.b_4(s)},
b_4(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b_e(u,d)
else t.b_c(u,d)}},
b_e(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.a()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.cC(b5,b2,0)
t=b4.c
s=b4.a
r=0
q=0
while(!0){p=b4.k1
p.toString
if(!(r<p))break
o=0
while(!0){p=b4.id
p.toString
if(!(o<p))break
for(p=q!==0,n=0,m=0;n<b4.go[r];++n)for(l=0;l<b4.fy[o];++l,++m){if(p)break
u.d=v[q][m]
if(x)if(u.a9()!==s)throw C.t(A.cl("Invalid Image Data"))
k=u.a9()
j=u.a9()
u.a9()
u.a9()
i=u.iu(u.a9())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.q2(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mp(h,0,f,0,!1)
d=w.a
a0=w.b
a1=t.length
a2=0
a3=0
while(!0){if(!(a3<a0&&g<this.b))break
for(a4=0;a4<a1;++a4){if(a2>=f)break
a5=t[a4]
h=b4.dx
h.toString
a6=k*h
for(a7=0;a7<d;++a7,++a6){h=a5.c
h===$&&C.a()
switch(h.a){case 1:h=e.au()
a8=$.i4
a9=(a8!=null?a8:A.iX())[h]
break
case 2:a9=e.au()
break
case 0:a9=e.a9()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dS(a6,g,b2)
if(b0==null)b0=new A.f9()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eN(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b_c(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cC(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.a9()!==3.141592653589793)throw C.t(A.cl("Invalid Image Data"))
n=t.a9()
m=$.i0()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lK()
m[0]=t.a9()
l=t.iu(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.Eg(l,0,p)
m=n.length
k=new A.mp(n,0,Math.min(m,m),0,!1)}else k=l
j=k.c-k.d
i=r.length
h=0
while(!0){if(!(h<u&&p<this.b))break
g=a6.cy[p]
if(g>=j)break
for(f=0;f<i;++f){if(g>=j)break
e=r[f]
d=a6.w
for(a0=0;a0<d;++a0){n=e.c
n===$&&C.a()
switch(n.a){case 1:n=k.au()
m=$.i4
a1=(m!=null?m:A.iX())[n]
break
case 2:a1=k.au()
break
case 0:a1=k.a9()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dS(a0,p,a4)
if(a2==null)a2=new A.f9()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eN(a0,p,a1,0,0)}}}++h;++p}}},
gbZ(d){return this.a},
gbC(d){return this.b}}
A.Xo.prototype={
aEp(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.P(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.ha;!0;){t=a6.Jt()
if(t.length===0)break
a6.Jt()
s=a6.a9()
r=a6.iu(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ahP(s))
switch(t){case"channels":for(;!0;){q=new A.ahQ()
q.aEo(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.wH)u=B.ha
else u=p===B.wI?B.hQ:B.hR}else{o=q.c
o===$&&C.a()
if(o===B.wH){o=a1.w
n=a1.x
a3.m(0,p,new A.Oq(new Uint16Array(o*n),o,n,1))}else if(o===B.wI){o=a1.w
n=a1.x
a3.m(0,p,new A.Or(new Float32Array(o*n),o,n,1))}else if(o===B.ER){o=a1.w
n=a1.x
a3.m(0,p,new A.Ov(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.a9()
n=$.i0()
n.$flags&2&&C.I(n)
n[0]=o
o=$.EM()
p[0]=o[0]
p=a1.at
n[0]=r.a9()
m=o[0]
p.$flags&2&&C.I(p)
p[1]=m
m=a1.at
n[0]=r.a9()
p=o[0]
m.$flags&2&&C.I(m)
m[2]=p
p=a1.at
n[0]=r.a9()
m=o[0]
p.$flags&2&&C.I(p)
p[3]=m
m=a1.at
n[0]=r.a9()
p=o[0]
m.$flags&2&&C.I(m)
m[4]=p
p=a1.at
n[0]=r.a9()
m=o[0]
p.$flags&2&&C.I(p)
p[5]=m
m=a1.at
n[0]=r.a9()
p=o[0]
m.$flags&2&&C.I(m)
m[6]=p
p=a1.at
n[0]=r.a9()
o=o[0]
p.$flags&2&&C.I(p)
p[7]=o
break
case"compression":a1.ax=B.b9E[J.L(r.a,r.d++)]
break
case"dataWindow":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
p=$.lK()
n=p[0]
o[0]=r.a9()
m=p[0]
o[0]=r.a9()
l=p[0]
o[0]=r.a9()
p=a1.r=C.c([n,m,l,p[0]],w)
a1.w=p[2]-p[0]+1
a1.x=p[3]-p[1]+1
break
case"displayWindow":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.lK()
o[0]=r.a9()
o[0]=r.a9()
o[0]=r.a9()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.EM()
break
case"screenWindowCenter":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.EM()
o[0]=r.a9()
break
case"screenWindowWidth":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.EM()
break
case"tiles":a1.dx=r.a9()
a1.dy=r.a9()
k=J.L(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.Jt()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cl("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.i6(a2,a2,u,0,B.bP,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dh(a3,a3.r,a3.e,a3.$ti.i("dh<1>"));x.A();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.awW(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aHJ(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aHK(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a7j(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a7j(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aHG()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cDu(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.wg(v*w,new A.aVK(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fV(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ah(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cDu(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.IW()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fV(a1.x+x,x)
a1.ay=C.c([new Uint32Array(x-1)],y.w)}},
aHJ(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Ma(w):u.Lx(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Ma(v):u.Lx(v))+1
break
default:throw C.t(A.cl("Unknown LevelMode format."))}return x},
aHK(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Ma(w):u.Lx(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Ma(v):u.Lx(v))+1
break
default:throw C.t(A.cl("Unknown LevelMode format."))}return x},
Ma(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
Lx(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aHG(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a7j(d,e,f,g,h){var x,w,v,u,t,s,r=J.k2(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ec(1,v)
t=D.i.fV(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fV(s+g-1,g)}return r}}
A.akp.prototype={
bil(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a2z()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a2z()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b0T.prototype={
aEF(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.k2(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aDZ()
u.y=s
w=u.w
w.toString
v=D.i.b5(w*u.x,2)
u.z=new Uint16Array(v)},
IW(){return this.x},
q2(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a7==null)a7=a3.c.w
if(a8==null)a8=a3.c.cx
x=a5+a7-1
w=a6+a8-1
v=a3.c
u=v.w
if(x>u)x=u-1
u=v.x
if(w>u)w=u-1
a3.a=x-a5+1
a3.b=w-a6+1
t=v.c
s=t.length
for(r=0,q=0;q<s;++q){p=t[q]
v=a3.y
v===$&&C.a()
o=v[q]
o.b=o.a=r
v=p.f
v===$&&C.a()
n=D.i.fV(a5,v)
m=D.i.fV(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fV(a6,u)
m=D.i.fV(w,u)
l=n*u<a6?0:1
l=m-n+l
o.d=l
o.e=u
u=p.d
u===$&&C.a()
u=u/2|0
o.f=u
r+=v*l*u}k=a4.au()
j=a4.au()
if(j>=8192)throw C.t(A.cl("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iE(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.L(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b0d(i,d)
A.cXL(a4,a4.a9(),a3.z,r)
for(q=0;q<s;++q){v=a3.y
v===$&&C.a()
o=v[q]
f=0
while(!0){v=o.f
v===$&&C.a()
if(!(f<v))break
u=a3.z
u.toString
l=o.a
l===$&&C.a()
a1=o.c
a1===$&&C.a()
a2=o.d
a2===$&&C.a()
A.cXP(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aGd(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qz(!1,v*a3.x+73728)}v.a=0
for(;a6<=w;++a6)for(q=0;q<s;++q){v=a3.y
v===$&&C.a()
o=v[q]
v=o.e
v===$&&C.a()
if(D.i.ah(a6,v)!==0)continue
v=o.c
v===$&&C.a()
u=o.f
u===$&&C.a()
a5=v*u
for(;a5>0;--a5){v=a3.r
v.toString
u=a3.z
u.toString
l=o.b
l===$&&C.a()
o.b=l+1
v.k_(u[l])}}v=a3.r
return J.dO(D.V.gan(v.c),0,v.a)},
Eg(d,e,f){return this.q2(d,e,f,null,null)},
aGd(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b0d(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aDZ.prototype={}
A.b0U.prototype={
IW(){return this.x},
q2(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iF.ze(a0.h2()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qz(!1,f.x*d)}d.a=0
x=C.c([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dO(D.cs.gan(w),0,null)
if(a3==null)a3=f.c.w
if(a4==null)a4=f.c.cx
u=a1+a3-1
t=a2+a4-1
d=f.c
s=d.w
if(u>s)u=s-1
s=d.x
if(t>s)t=s-1
f.a=u-a1+1
f.b=t-a2+1
d=d.c
r=d.length
for(q=a2,p=0;q<=t;++q)for(o=0;o<r;++o){n=d[o]
s=n.r
s===$&&C.a()
if(D.i.ah(a2,s)!==0)continue
s=n.f
s===$&&C.a()
m=D.i.fV(a1,s)
l=D.i.fV(u,s)
s=m*s<a1?0:1
k=l-m+s
w[0]=0
s=n.c
s===$&&C.a()
switch(s.a){case 0:x[0]=p
s=p+k
x[1]=s
s+=k
x[2]=s
p=s+k
for(j=0;j<k;++j){s=x[0]
x[0]=s+1
s=e[s]
i=x[1]
x[1]=i+1
i=e[i]
h=x[2]
x[2]=h+1
h=e[h]
w[0]=w[0]+((s<<24|i<<16|h<<8)>>>0)
for(g=0;g<4;++g)f.y.ba(v[g])}break
case 1:x[0]=p
s=p+k
x[1]=s
p=s+k
for(j=0;j<k;++j){s=x[0]
x[0]=s+1
s=e[s]
i=x[1]
x[1]=i+1
i=e[i]
w[0]=w[0]+((s<<8|i)>>>0)
for(g=0;g<2;++g)f.y.ba(v[g])}break
case 2:x[0]=p
s=p+k
x[1]=s
s+=k
x[2]=s
p=s+k
for(j=0;j<k;++j){s=x[0]
x[0]=s+1
s=e[s]
i=x[1]
x[1]=i+1
i=e[i]
h=x[2]
x[2]=h+1
h=e[h]
w[0]=w[0]+((s<<24|i<<16|h<<8)>>>0)
for(g=0;g<4;++g)f.y.ba(v[g])}break}}d=f.y
return J.dO(D.V.gan(d.c),0,d.a)},
Eg(d,e,f){return this.q2(d,e,f,null,null)}}
A.b0V.prototype={
IW(){return 1},
q2(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qz(!1,(h-d.d)*2)
if(a0==null)a0=i.c.w
if(a1==null)a1=i.c.cx
x=e+a0-1
w=f+a1-1
v=i.c
u=v.w
if(x>u)x=u-1
v=v.x
if(w>v)w=v-1
i.a=x-e+1
i.b=w-f+1
for(;v=d.d,v<h;){u=d.a
d.d=v+1
v=J.L(u,v)
u=$.oT()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pZ()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.ba(J.L(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.ba(J.L(d.a,d.d++))}q=J.dO(D.V.gan(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.I(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b5(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.I(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
Eg(d,e,f){return this.q2(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.akq.prototype={
IW(){return this.x},
q2(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iF.ze(d.h2())
if(g==null)g=l.c.w
if(h==null)h=l.c.cx
x=e+g-1
w=f+h-1
v=l.c
u=v.w
if(x>u)x=u-1
v=v.x
if(w>v)w=v-1
l.a=x-e+1
l.b=w-f+1
t=k.length
for(v=k.$flags|0,s=1;s<t;++s){u=k[s-1]
r=k[s]
v&2&&C.I(k)
k[s]=u+r-128}v=l.y
if(v==null||v.length!==t)v=l.y=new Uint8Array(t)
u=D.i.b5(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.I(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
Eg(d,e,f){return this.q2(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.aVJ.prototype={
k0(d){var x=new A.ahS(C.c([],y.m))
x.a68(d)
return this.a=x},
jm(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lb(d,e,f){this.a=A.cXN(e)
return this.jm(0)}}
A.Y9.prototype={
bbW(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.m5(t)
r=w.m3(t)
q=w.m2(t)
p=w.nj(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a41(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.u8(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.m5(u)
s=x.m3(u)
r=x.m2(u)
v.KJ(u,t,s,r,u===q.c?0:255)}return v}}
A.Ya.prototype={
aEs(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cr()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cEd(D.i.ec(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.L(d.a,d.d++)
t=J.L(d.a,d.d++)
s=J.L(d.a,d.d++)
v.d.o9(w,u,t,s)}}r.x=d.d-d.b}}
A.akr.prototype={}
A.aj1.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.aZ7.prototype={
k0(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.d8(d,!1,null,0)
n.a=new A.aj1(C.c([],y.b))
if(!n.aac())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.L(s,t)
switch(x){case 44:w=n.afV()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Y9(t,s,r,new A.u8(new Uint8Array(C.cs(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.L(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iF(J.L(u.a,u.d++))==="NETSCAPE2.0"){q=J.L(u.a,u.d++)
p=J.L(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.NK()}else if(J.u(v,249)){u=n.f
u.toString
n.b_0(u)}else n.NK()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b_0(d){var x,w,v,u=this
d.cr()
x=d.cr()
u.e=d.au()
u.d=d.cr()
d.cr()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.L1(1,0)
if(J.L(w.a,w.d)===44){++d.d
v=u.afV()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.cYG(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jm(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aK_(v)},
lb(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.k0(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jm(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jm(u)
if(s==null)return a6
s.y=a9.r*10
if(v==null||w==null){s.r=a5.r
w=s
v=w
continue}t=s.a
r=t==null
q=r?a6:t.a
if(q==null)q=0
p=w.a
o=p==null
n=o?a6:p.a
m=!1
if(q===(n==null?0:n)){t=r?a6:t.b
if(t==null)t=0
r=o?a6:p.b
if(t===(r==null?0:r)){t=a9.a
t===$&&C.a()
if(t===0){t=a9.b
t===$&&C.a()
t=t===0&&a9.w===2}else t=m}else t=m}else t=m
if(t){v.mj(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.i6(a6,a6,B.aJ,0,B.bP,r,a6,0,1,l.a41(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.V.gai(t)?t[0]:0
r=l.d
j=r.m5(t)
i=r.m3(t)
h=r.m2(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mq(0,new A.y1(t))}else if(t!==3){t=a9.a
t===$&&C.a()
r=!0
if(t===0){t=a9.b
t===$&&C.a()
if(t===0){t=a9.c
t===$&&C.a()
q=w.a
p=q==null
o=p?a6:q.a
if(t===(o==null?0:o)){t=a9.d
t===$&&C.a()
r=p?a6:q.b
t=t!==(r==null?0:r)}else t=r}else t=r}else t=r
if(t)if(a9.f!=null){t=w.a
t=t==null?a6:t.geD()
t.toString
f=C.P(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bbW(t.m5(e),t.m3(e),t.m2(e),t.nj(e)))
t=k.a
d=t==null?a6:J.ih(t.gan(t))
if(d==null){t=k.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.V.gan(new Uint8Array(0))
d=J.ih(t)}t=w.a
a0=t==null?a6:J.ih(t.gan(t))
if(a0==null){t=w.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.V.gan(new Uint8Array(0))
a0=J.ih(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gac(t);t.A();){a4=t.gU(t)
if(a4.gaI(a4)!==0){r=a4.gi7(a4)
q=a9.a
q===$&&C.a()
p=a4.giq(a4)
o=a9.b
o===$&&C.a()
k.tP(r+q,p+o,a4)}}v.mj(k)
w=k}return v},
afV(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.akr()
x.aEs(w);++this.f.d
this.NK()
return x},
aK_(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cr()
w=D.i.ev(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.ev(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.I(x)
x[0]=0
x=n.z
x.toString
D.cs.j3(x,0,4096,4098)
x=d.c
x===$&&C.a()
w=d.d
w===$&&C.a()
v=d.a
v===$&&C.a()
u=n.a
if(v+x<=u.a){v=d.b
v===$&&C.a()
v=v+w>u.b}else v=!0
if(v)return m
t=d.f
if(!(t!=null)){v=u.e
v.toString
t=v}n.as=x*w
s=A.i6(m,m,B.aJ,0,B.bP,w,m,0,1,t.a41(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.amj[q];o<w;o+=B.b13[q],++p){if(!n.aad(r))return s
n.ahu(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.aad(r))return s
n.ahu(s,o,t,r)}return s},
ahu(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eN(x,e,w,0,0)}},
aac(){var x,w,v,u,t,s=this,r=s.f.iF(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.au()
x=s.a
x.toString
x.b=s.f.au()
w=s.f.cr()
x=s.a
x.toString
x.c=new A.y1(new Uint8Array(C.cs(C.c([s.f.cr()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cEd(D.i.ec(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.L(x.a,x.d++)
x=s.f
t=J.L(x.a,x.d++)
x=s.f
w=J.L(x.a,x.d++)
s.a.e.d.o9(v,u,t,w)}}s.a.toString
return!0},
aad(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aKc(d))return!1
if(x.as===0)x.NK()
return!0},
NK(){var x,w,v,u=this.f
if(u.d>=u.c)return!0
x=u.cr()
while(!0){if(x!==0){u=this.f
u=u.d<u.c}else u=!1
if(!u)break
u=this.f
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.L(v,w)}return!0},
aKc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
if(k>4095)return!1
x=d.length
w=0
if(k!==0){v=d.$flags|0
while(!0){if(!(k!==0&&w<x))break
u=w+1
t=l.x
t===$&&C.a()
k=l.ay=k-1
t=t[k]
v&2&&C.I(d)
d[w]=t
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aKb()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.I(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.ev(1,v)
l.CW=4098}else{if(s<t){u=w+1
k&2&&C.I(d)
d[w]=s
w=u}else{v=l.z
if(v[s]===4098){q=l.db-2
if(s===q){s=l.CW
p=l.y
p===$&&C.a()
o=l.x
o===$&&C.a()
n=l.ay++
t=l.Wa(v,s,t)
o.$flags&2&&C.I(o)
o[n]=t
p.$flags&2&&C.I(p)
p[q]=t}else return!1}r=0
while(!0){m=r+1
if(!(r<=4095&&s>l.dy&&s<=4095))break
v=l.x
v===$&&C.a()
t=l.ay++
q=l.y
q===$&&C.a()
q=q[s]
v.$flags&2&&C.I(v)
v[t]=q
s=l.z[s]
r=m}if(m>=4095||s>4095)return!1
v=l.x
v===$&&C.a()
t=l.ay
q=l.ay=t+1
v.$flags&2&&C.I(v)
v[t]=s
t=q
while(!0){if(!(t!==0&&w<x))break
u=w+1
t=l.ay=t-1
q=v[t]
k&2&&C.I(d)
d[w]=q
w=u}}v=l.CW
if(v!==4098&&l.z[l.db-2]===4098){t=l.z
t.toString
q=l.db-2
t.$flags&2&&C.I(t)
t[q]=v
p=l.ch
o=l.y
n=l.dy
if(p===q){o===$&&C.a()
v=l.Wa(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Wa(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aKb(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aGz()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.ev(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b4M[w]
t.at=D.i.fN(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Wa(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aGz(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cr()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.V.hi(u,1,1+t,v.f.iE(t).h2())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Of.prototype={
P(){return"IcoType."+this.b}}
A.b_Q.prototype={
gbZ(){return 0},
gbC(){return 0}}
A.ajZ.prototype={}
A.b_P.prototype={
gbC(d){return D.i.b5(A.Fd.prototype.gbC.call(this,0),2)},
gIk(){return!(this.d===40&&this.f===32)&&A.Fd.prototype.gIk.call(this)}}
A.ajY.prototype={
k0(d){var x=A.d8(d,!1,null,0)
this.a=x
return this.b=A.cEx(x)},
lb(d,e,f){var x,w,v,u=this
if(u.k0(e)==null)return null
x=u.b.e.length
if(x===1)return u.jm(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jm(v)
if(f==null)continue
if(w==null){f.w=B.bP
w=f}else w.mj(f)}return w},
jm(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aMt(x,a7,a7+v)
t=new A.a08(A.cvl())
y.D.a(u)
if(t.Dp(u))return t.hq(0,u)
s=A.qz(!1,14)
s.k_(19778)
s.ip(v)
s.ip(0)
s.ip(0)
a7=A.d8(u,!1,a6,0)
x=A.cBK(A.d8(J.dO(D.V.gan(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.a9()
q=a7.a9()
p=$.i0()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lK()
o=q[0]
p[0]=a7.a9()
q=q[0]
n=a7.au()
m=a7.au()
l=B.Ri[a7.a9()]
a7.a9()
p[0]=a7.a9()
p[0]=a7.a9()
p=a7.a9()
a7.a9()
k=new A.b_P(x,o,q,r,n,m,l,p,v)
k.a66(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ec(1,m):40+4*p
x.b=j
s.a-=4
s.ip(j)
i=A.d8(u,!1,a6,0)
h=new A.aSv(!0)
h.a=i
h.b=k
g=h.jm(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b5(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b5(A.Fd.prototype.gbC.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iu(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dS(0,a0,a6)
if(a2==null)a2=new A.f9()
for(a3=0;a3<o;){a4=J.L(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.ev(1,a5))>>>0!==0)a2.saI(0,0)
a2.A();++a3;--a5}}}return g}}
A.aeo.prototype={}
A.GW.prototype={}
A.GX.prototype={}
A.Ys.prototype={}
A.b1g.prototype={}
A.Cl.prototype={}
A.b1i.prototype={
aqU(d){var x,w,v,u,t,s=this,r=A.d8(d,!0,null,0)
s.a=r
x=r.L1(2,0)
if(J.L(x.a,x.d)!==255||J.L(x.a,x.d+1)!==216)return!1
if(s.u7()!==216)return!1
w=s.u7()
v=!1
u=!1
while(!0){if(w!==217){r=s.a
r=r.d<r.c}else r=!1
if(!r)break
t=s.a.au()
if(t<2)break
r=s.a
r.d=r.d+(t-2)
switch(w){case 192:case 193:case 194:v=!0
break
case 218:u=!0
break}w=s.u7()}return v&&u},
bii(d){var x,w,v,u,t,s,r,q=this
q.a=A.d8(d,!0,null,0)
if(q.u7()!==216)return null
x=new A.b1m()
w=q.u7()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aK(A.cl("Invalid Block"))
t=q.a
d=t.iu(s-2)
t.d=t.d+(d.c-d.d)
q.ae9(w,d)
v=!0
break
case 218:q.afU()
u=!0
break
default:q.afU()
break}w=q.u7()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.av(q.x)
return v&&u?x:t},
mH(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.d8(e,!0,null,0)
p.aZU()
if(p.x.length!==1)throw C.t(A.cl("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aGF(u,t)
v=v===1&&s===2?1:0
x.push(new A.aeo(u,v,r===1&&q===2?1:0))}},
aZU(){var x,w,v,u,t,s=this
if(s.u7()!==216)throw C.t(A.cl("Start Of Image marker not found."))
x=s.u7()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aK(A.cl("Invalid Block"))
w=s.a
u=w.iu(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.aZV(x,u)
break
case 219:s.aZZ(u)
break
case 192:case 193:case 194:s.ae9(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cl("Unhandled frame type "+D.i.jv(x,16)))
case 196:s.aZY(u)
break
case 221:s.e=u.au()
break
case 218:s.b_b(u)
break
case 255:w=s.a
if(J.L(w.a,w.d)!==255)--s.a.d
break
default:w=s.a
t=!1
if(J.L(w.a,w.d+-3)===255){w=s.a
if(J.L(w.a,w.d+-2)>=192){w=s.a
w=J.L(w.a,w.d+-2)<=254}else w=t}else w=t
if(w){s.a.d-=3
break}if(x!==0)throw C.t(A.cl("Unknown JPEG marker "+D.i.jv(x,16)))
break}x=s.u7()}},
afU(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cl("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
u7(){var x,w=this,v=w.a
v===$&&C.a()
if(v.d>=v.c)return 0
do{do{x=w.a.cr()
if(x!==255){v=w.a
v=v.d<v.c}else v=!1}while(v)
v=w.a
if(v.d>=v.c)return x
do{x=w.a.cr()
if(x===255){v=w.a
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.a
v=v.d<v.c}else v=!1}while(v)
return x},
b__(d){if(d.a9()!==1165519206)return
if(d.au()!==0)return
this.r.mH(0,d)},
aZV(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.L(x.a,x.d)===74){x=s
if(J.L(x.a,x.d+1)===70){x=s
if(J.L(x.a,x.d+2)===73){x=s
if(J.L(x.a,x.d+3)===70){x=s
x=J.L(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b1n()
w=s
J.L(w.a,w.d+5)
w=s
J.L(w.a,w.d+6)
w=s
J.L(w.a,w.d+7)
w=s
J.L(w.a,w.d+8)
w=s
J.L(w.a,w.d+9)
w=s
J.L(w.a,w.d+10)
w=s
J.L(w.a,w.d+11)
w=s
w=J.L(w.a,w.d+12)
x.f=w
v=s
v=J.L(v.a,v.d+13)
x.r=v
t.b=x
s.L1(14+3*w*v,14)}}else if(d===225)t.b__(s)
else if(d===238){x=s
w=!1
if(J.L(x.a,x.d)===65){x=s
if(J.L(x.a,x.d+1)===100){x=s
if(J.L(x.a,x.d+2)===111){x=s
if(J.L(x.a,x.d+3)===98){x=s
if(J.L(x.a,x.d+4)===101){x=s
x=J.L(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b1g()
x=s
J.L(x.a,x.d+6)
t.c.toString
x=s
J.L(x.a,x.d+7)
x=s
J.L(x.a,x.d+8)
t.c.toString
x=s
J.L(x.a,x.d+9)
x=s
J.L(x.a,x.d+10)
x=t.c
x.toString
w=s
x.d=J.L(w.a,w.d+11)}}else if(d===254)try{s.bip()}catch(u){C.bP(u)}},
aZZ(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.L(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cl("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.L(d.a,d.d++)
p=B.rC[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cl("Bad length for DQT block"))},
ae9(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cl("Duplicate JPG frame data found."))
x=q.d=new A.akA(C.P(y.p,y.c),C.c([],y.t))
x.b=d===194
x.c=e.cr()
x=q.d
x.toString
x.d=e.au()
x=q.d
x.toString
x.e=e.au()
w=e.cr()
for(x=q.w,v=0;v<w;++v){u=J.L(e.a,e.d++)
t=J.L(e.a,e.d++)
s=D.i.Y(t,4)
r=J.L(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.Cl(s&15,t&15,x,r))}q.d.mF()
q.x.push(q.d)},
aZY(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.L(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.L(d.a,d.d++)
q+=r[p]}o=d.iu(q)
d.d=d.d+(o.c-o.d)
n=o.h2()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aGM(r,n)}},
b_b(d){var x,w,v,u,t,s,r,q=this,p=d.cr()
if(p<1||p>4)throw C.t(A.cl("Invalid SOS block"))
x=C.wg(p,new A.b1k(q,d),!0,y.c)
w=d.cr()
v=d.cr()
u=d.cr()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.akB(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.n0(0)},
aGM(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.c([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.SG(C.c([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.Ys(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.c([],x)
p=new A.SG(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.GX(s)}++v}++u
if(u<m){s=C.c([],x)
p=new A.SG(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.GX(s)
w=p}}return n[0].a},
aGF(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.c6(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dgY(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.SG.prototype={}
A.akA.prototype={
mF(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.G(x).i("dh<1>"),v=new C.dh(x,x.r,x.e,w);v.A();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.ho(v/8/g.f)
v=g.d
v.toString
g.x=D.k.ho(v/8/g.r)
for(w=new C.dh(x,x.r,x.e,w),v=y.k,t=y.q;w.A();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.ho(D.k.ho(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.ho(D.k.ho(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.k2(l,t)
for(j=0;j<l;++j){i=J.k2(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b1m.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.b1n.prototype={}
A.akB.prototype={
n0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaJU():h.gaJW()
else x=h.at===0?h.gaJL():h.gaJN()
else x=h.gaJR()
e=f===1
if(e){w=g[0]
v=w.e
v===$&&C.a()
w=w.f
w===$&&C.a()
u=v*w}else{w=h.f
w===$&&C.a()
v=h.b.x
v===$&&C.a()
u=w*v}w=h.z
if(w==null||w===0)h.z=u
for(w=h.a,t=0;t<u;){for(s=0;s<f;++s)g[s].y=0
h.CW=0
if(e){r=g[0]
q=0
while(!0){v=h.z
v.toString
if(!(q<v))break
v=r.e
v===$&&C.a()
p=D.i.fV(t,v)
o=D.i.ah(t,v)
v=r.r
v===$&&C.a()
x.$2(r,v[p][o]);++t;++q}}else{q=0
while(!0){v=h.z
v.toString
if(!(q<v))break
for(s=0;s<f;++s){r=g[s]
n=r.a
m=r.b
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aK0(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.L(w.a,w.d)
i=J.L(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
yG(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.mP(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cr()
w.ay=x
if(x===255)if(v.cr()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
G_(d){var x,w=new A.GX(d)
for(;x=this.yG(),x!=null;){if(w instanceof A.GX)w=w.a[x]
if(w instanceof A.Ys)return w.a}return null},
XU(d){var x,w
for(x=0;d>0;){w=this.yG()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
Gr(d){var x
if(d==null)return 0
if(d===1)return this.yG()===1?1:-1
x=this.XU(d)
if(x==null)return 0
if(x>=D.i.ev(1,d-1))return x
return x+D.i.ec(-1,d)+1},
aJS(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.G_(q)
w=x===0?0:r.Gr(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.G_(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.Gr(t)
e[B.rC[v]]=t;++v}},
aJV(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.G_(v)
w=x===0?0:D.i.ec(this.Gr(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aJX(d,e){var x=e[0],w=this.yG()
w.toString
w=D.i.ec(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aJM(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.G_(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.XU(s)
o.toString
p.CW=o+D.i.ec(1,s)-1
break}x+=16
continue}x+=s
r=B.rC[x]
u=p.Gr(t)
q=D.i.ec(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aJO(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.rC[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.G_(t)
if(s==null)throw C.t(A.cl("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.XU(v)
t.toString
p.CW=t+D.i.ec(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cl("invalid ACn encoding"))
p.cy=p.Gr(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.yG()
t.toString
t=D.i.ec(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.yG()
q.toString
q=D.i.ec(q,x)
w&2&&C.I(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ec(t,x)
w&2&&C.I(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.yG()
q.toString
q=D.i.ec(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aK0(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fV(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.OW.prototype={
k0(d){A.d8(d,!0,null,0)
return A.b1j().bii(d)},
lb(d,e,f){var x=A.b1j()
x.mH(0,e)
if(x.x.length!==1)throw C.t(A.cl("only single frame JPEGs supported"))
return A.deR(x)},
hq(d,e){return this.lb(0,e,null)}}
A.PP.prototype={
P(){return"PngDisposeMode."+this.b}}
A.a07.prototype={
P(){return"PngBlendMode."+this.b}}
A.a09.prototype={}
A.aks.prototype={}
A.CS.prototype={
P(){return"PngFilterType."+this.b}}
A.baE.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.b0W.prototype={}
A.a08.prototype={
Dp(d){var x,w=A.d8(d,!0,null,0).iE(8)
for(x=0;x<8;++x)if(J.L(w.a,w.d+x)!==B.Ry[x])return!1
return!0},
k0(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.d8(b4,!0,b2,0)
b1.d=b3
x=b3.iE(8)
for(w=0;w<8;++w)if(J.L(x.a,x.d+w)!==B.Ry[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.a9()
n=b1.d.iF(4)
switch(n){case"tEXt":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
l=m.h2()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.ek.hq(0,new Uint8Array(l.subarray(0,C.uS(0,w,k)))),D.ek.hq(0,new Uint8Array(l.subarray(q,C.uS(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
j=A.cC(m,b2,0)
j.a9()
j.a9()
J.L(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
i=A.cC(m,b2,0)
h=i.h2()
b3.a=i.a9()
b3.b=i.a9()
b3.c=J.L(i.a,i.d++)
b3.d=J.L(i.a,i.d++)
J.L(i.a,i.d++)
b3.f=J.L(i.a,i.d++)
b3.r=J.L(i.a,i.d++)
q=b3.d
if(!(q===0||q===2||q===3||q===4||q===6))return b2
if(b3.f!==0)return b2
switch(q){case 0:if(!D.h.n(C.c([1,2,4,8,16],u),b3.c))return b2
break
case 2:if(!D.h.n(C.c([8,16],u),b3.c))return b2
break
case 3:if(!D.h.n(C.c([1,2,4,8],u),b3.c))return b2
break
case 4:if(!D.h.n(C.c([8,16],u),b3.c))return b2
break
case 6:if(!D.h.n(C.c([8,16],u),b3.c))return b2
break}if(b1.d.a9()!==A.xE(h,A.xE(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h2()
if(b1.d.a9()!==A.xE(s.a(b3.w),A.xE(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h2()
g=b1.d.a9()
q=b3.x
q.toString
if(g!==A.xE(q,A.xE(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cl("Invalid gAMA chunk"))
b1.d.a9()
b1.d.d+=4
break
case"IDAT":t.push(p)
q=b1.d
q.d=(q.d+=o)+4
break
case"acTL":b3.ch=b1.d.a9()
b1.d.a9()
b1.d.d+=4
break
case"fcTL":b1.d.a9()
f=b1.d.a9()
e=b1.d.a9()
d=b1.d.a9()
a0=b1.d.a9()
a1=b1.d.au()
a2=b1.d.au()
q=b1.d
a3=J.L(q.a,q.d++)
q=b1.d
a4=J.L(q.a,q.d++)
q=B.aDV[a3]
a5=B.b8O[a4]
v.push(new A.aks(C.c([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.a9()
D.h.gaP(v).y.push(p)
q=b1.d
q.d=(q.d+=o-4)+4
break
case"bKGD":q=b3.d
if(q===3){q=b1.d
a6=J.L(q.a,q.d++);--o
a7=a6*3
q=b3.w
a8=q[a7]
a9=q[a7+1]
b0=q[a7+2]
q=b3.x
if(q!=null){q=D.V.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.Fz(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.aei(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Jt()
q=b1.d
J.L(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iu(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h2()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jm(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.c([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.a9()
r=a9.d.iF(4)
b6=a9.d
q=b6.iu(s)
b6.d=b6.d+(q.c-q.d)
p=q.h2()
u+=p.length
w.push(p)
if(a9.d.a9()!==A.xE(p,A.xE(new C.cc(r),0)))throw C.t(A.cl("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a7)(w),++n){p=w[n]
J.cBh(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cl("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.c([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.a9()
b6=a9.d
b6.iF(4)
b6.d+=4
b6=a9.d
q=b6.iu(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h2()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a7)(w),++n){p=w[n]
J.cBh(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iF.ze(b1)}catch(k){return b0}j=A.d8(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.u8(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.KJ(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.ev(1,b5)
b6=new Uint8Array(h*4)
i=new A.u8(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.KJ(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eH
else if(b5===2)a5=B.f9
else{if(b5===4)b6=B.fa
else b6=b5===16?B.cR:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.i6(b0,b0,a5,0,B.bP,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.yE(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.yE(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.yE(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.yE(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.yE(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.yE(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.yE(j,a6,0,1,1,2,b3,b4>>>1)}else a9.aZ2(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.Yu(b2.Q,B.x1,b5)
b2=b2.ax
if(b2.a!==0)a6.b6g(b2)
return a6},
lb(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.k0(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jm(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jm(s)
if(r==null)continue
if(t==null||u==null){t=r.a_m(r.go1())
q=a0.f
t.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
u=t
continue}q=s-1
p=w[q]
o=r.a
n=o==null
m=n?f:o.a
if(m==null)m=0
l=u.a
k=l==null
j=k?f:l.a
if(m===(j==null?0:j)){o=n?f:o.b
if(o==null)o=0
n=k?f:l.b
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a2S}else o=!1
if(o){q=a0.f
r.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
t.mj(r)
u=r
continue}i=t.x
u=A.BX((i===$?t.x=C.c([],v):i)[q],!1,!1)
h=p.w
if(h===B.a2U){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Fz(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.det(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a2V&&s>1){i=t.x
if(i===$)i=t.x=C.c([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cyE(u,i[s-2],B.uY,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a2T?B.uY:B.uX
u=A.cyE(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mj(u)}return t},
hq(d,e){return this.lb(0,e,null)},
yE(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.c([null,null],y.e)
s=C.c([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.QP[J.L(a0.a,a0.d++)]
m=a0.iu(u)
a0.d=a0.d+(m.c-m.d)
d=m.h2()
t[o]=d
o=1-o
f.agV(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mp(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.aea(k,s)
l=a1.a
l=l==null?null:l.dS(j,q,null)
f.Yl(l==null?new A.f9():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.Yl(a1.jL(j+g,l),s)}}},
aZ2(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c6(t,0,!1,y.p)
q=C.c([r,r],y.S)
p=C.c([0,0,0,0],y.t)
f=a0.a
o=f.gac(f)
o.A()
for(n=0,m=0;n<u;++n,m=j){l=B.QP[J.L(d.a,d.d++)]
k=d.iu(t)
d.d=d.d+(k.c-k.d)
f=k.h2()
q[m]=f
j=1-m
g.agV(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mp(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.aea(i,p)
g.Yl(o.gU(o),p)
o.A()}}},
agV(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
switch(d.a){case 0:break
case 1:for(x=e;x<l;++x)f[x]=f[x]+f[x-e]&255
break
case 2:for(w=g!=null,x=0;x<l;++x){v=w?g[x]:0
f[x]=f[x]+v&255}break
case 3:for(w=g!=null,x=0;x<l;++x){u=x<e?0:f[x-e]
v=w?g[x]:0
f[x]=f[x]+D.i.Y(u+v,1)&255}break
case 4:for(w=g==null,t=!w,x=0;x<l;++x){s=x<e
u=s?0:f[x-e]
v=t?g[x]:0
r=s||w?0:g[x-e]
q=u+v-r
p=Math.abs(q-u)
o=Math.abs(q-v)
n=Math.abs(q-r)
if(p<=o&&p<=n)m=u
else m=o<=n?v:r
f[x]=f[x]+m&255}break
default:throw C.t(A.cl("Invalid filter value: "+d.k(0)))}},
qr(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cr()
if(e===16)return d.au()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cl("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.L(v,w)
w=s.c
s.b=D.i.ev(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fN(s.b,x)
s.c=x
return w&t},
aea(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qr(d,w.c)
return
case 2:e[0]=x.qr(d,w.c)
e[1]=x.qr(d,w.c)
e[2]=x.qr(d,w.c)
return
case 3:e[0]=x.qr(d,w.c)
return
case 4:e[0]=x.qr(d,w.c)
e[1]=x.qr(d,w.c)
return
case 6:e[0]=x.qr(d,w.c)
e[1]=x.qr(d,w.c)
e[2]=x.qr(d,w.c)
e[3]=x.qr(d,w.c)
return}throw C.t(A.cl("Invalid color type: "+v+"."))},
Yl(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hG(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcf():0)
return}d.jN(e[0],0,0)
return
case 2:w=e[0]
x=e[1]
v=e[2]
q=q.x
if(q!=null){p=q[0]
u=q[1]
t=q[2]
s=q[3]
r=q[4]
q=q[5]
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hG(w,x,v,d.gcf())
return}}d.jN(w,x,v)
return
case 3:d.se_(0,e[0])
return
case 4:d.jN(e[0],e[1],0)
return
case 6:d.hG(e[0],e[1],e[2],e[3])
return}throw C.t(A.cl("Invalid color type: "+p+"."))}}
A.CT.prototype={
P(){return"PnmFormat."+this.b}}
A.J0.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.baF.prototype={
Dp(d){var x
this.b=A.d8(d,!1,null,0)
x=this.Ml()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lb(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
k0(d){var x,w,v=this
v.b=A.d8(d,!1,null,0)
x=v.Ml()
if(x==="P1"){w=v.a=new A.J0(B.nf)
w.e=B.a2W}else if(x==="P2"){w=v.a=new A.J0(B.nf)
w.e=B.a2X}else if(x==="P5"){w=v.a=new A.J0(B.nf)
w.e=B.zN}else if(x==="P3"){w=v.a=new A.J0(B.nf)
w.e=B.a2Y}else if(x==="P6"){w=v.a=new A.J0(B.nf)
w.e=B.zO}else return v.b=null
w.a=v.Gm()
w=v.a
w.toString
w.b=v.Gm()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jm(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a2W){x=q.a
w=A.i6(r,r,B.eH,0,B.bP,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gac(q);q.A();){v=q.gU(q)
if(s.Ml()==="1")v.jN(1,1,1)
else v.jN(0,0,0)}return w}else if(x===B.a2X||x===B.zN){u=s.Gm()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i6(r,r,s.amm(u),0,B.bP,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gac(q);q.A();){v=q.gU(q)
t=s.Nl(s.a.e,u)
v.jN(t,t,t)}return w}else if(x===B.a2Y||x===B.zO){u=s.Gm()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i6(r,r,s.amm(u),0,B.bP,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gac(q);q.A();)q.gU(q).jN(s.Nl(s.a.e,u),s.Nl(s.a.e,u),s.Nl(s.a.e,u))
return w}return r},
amm(d){if(d>255)return B.cR
if(d>15)return B.aJ
if(d>3)return B.fa
if(d>1)return B.f9
return B.eH},
Nl(d,e){if(d===B.zN||d===B.zO)return this.b.cr()
return this.Gm()},
Gm(){var x,w,v=this.Ml()
if(J.bM(v)===0)return 0
try{x=C.fd(v,null,null)
return x}catch(w){return 0}},
Ml(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.h0(x,0)
w=D.q.eY(t.bio())
if(w.length===0)return""
for(;D.q.cJ(w,"#");)w=D.q.eY(this.b.apB(70))
t=y.U
v=C.a5(new C.b2(C.c(w.split(" "),y.T),new A.baG(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.q.cJ(v[u],"#")){D.h.sv(v,u)
break}D.h.H(x,v)
if(x.length===0)return""
return D.h.h0(x,0)}}
A.apn.prototype={}
A.apo.prototype={}
A.wE.prototype={}
A.apq.prototype={}
A.apr.prototype={}
A.apu.prototype={}
A.apv.prototype={}
A.a0l.prototype={}
A.apt.prototype={}
A.bbo.prototype={
aEV(d){var x,w,v,u,t=this
d.au()
d.au()
d.au()
d.au()
x=D.i.b5(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.au()
v.$flags&2&&C.I(v)
v[w]=u
u=t.f
v=d.au()
u.$flags&2&&C.I(u)
u[w]=v
v=t.r
u=d.au()
v.$flags&2&&C.I(v)
v[w]=u
u=t.w
v=d.au()
u.$flags&2&&C.I(u)
u[w]=v}}}}
A.PY.prototype={
apA(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b_a(d,e,f,g)
break
case 1:if(i==null)i=this.b_7(d,f)
g.toString
this.b_9(d,e,f,g,i,j)
break
default:throw C.t(A.cl("Unsupported compression: "+h))}},
bin(d,e,f,g){return this.apA(d,e,f,g,null,null,0)},
b_7(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b_a(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.V.j3(x,0,w,255)
return}this.c=d.iE(w).h2()},
b_9(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.V.j3(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iu(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aK5(s,x,v)
v+=e}},
aK5(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.L(t,u)
t=$.oT()
t.$flags&2&&C.I(t)
t[0]=u
s=$.pZ()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.L(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.I(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.L(d.a,d.d++)
w&2&&C.I(e)
e[f]=u}}}}}
A.uf.prototype={
P(){return"PsdColorMode."+this.b}}
A.bbq.prototype={
aEW(d){var x,w,v=this
v.as=A.d8(d,!0,null,0)
v.aZq()
if(v.c!==943870035)return
x=v.as.a9()
v.as.iE(x)
x=v.as.a9()
v.at=v.as.iE(x)
x=v.as.a9()
v.ax=v.as.iE(x)
w=v.as
v.ay=w.iE(w.c-w.d)},
n0(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b_5()
w.b_6()
w.b_8()
w.ay=w.ax=w.at=w.as=null
return!0},
akT(){if(!this.n0(0))return null
return this.bj_()},
bj_(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.i6(e,e,B.aJ,0,B.bP,f.b,e,0,4,e,B.aJ,d,!1)
f.y=d
d.av(0)
x=0
while(!0){d=f.w
d===$&&C.a()
if(!(x<d.length))break
c$0:{w=d[x]
d=w.y
d===$&&C.a()
if((d&2)!==0)break c$0
d=w.w
d===$&&C.a()
v=d/255
u=w.r
t=w.cx
d=w.a
d.toString
s=d
r=0
while(!0){d=w.f
d===$&&C.a()
if(!(r<d))break
d=w.a
d.toString
q=d+r
p=w.b
d=s>=0
o=0
while(!0){n=w.e
n===$&&C.a()
if(!(o<n))break
n=t.a
m=n==null?e:n.dS(o,r,e)
if(m==null)m=new A.f9()
l=D.k.I(m.gaz(m))
k=D.k.I(m.gaL())
j=D.k.I(m.gaM(m))
i=D.k.I(m.gaI(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dS(n+o,q,e)
if(g==null)g=new A.f9()
f.aGn(D.k.I(g.gaz(g)),D.k.I(g.gaL()),D.k.I(g.gaM(g)),D.k.I(g.gaI(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aGn(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
switch(l){case 1885434739:x=g
w=f
v=e
u=d
break
case 1852797549:x=k
w=j
v=i
u=h
break
case 1684632435:x=k
w=j
v=i
u=h
break
case 1684107883:u=Math.min(d,h)
v=Math.min(e,i)
w=Math.min(f,j)
x=k
break
case 1836411936:u=D.i.Y(d*h,8)
v=D.i.Y(e*i,8)
w=D.i.Y(f*j,8)
x=k
break
case 1768188278:u=A.bbr(d,h)
v=A.bbr(e,i)
w=A.bbr(f,j)
x=k
break
case 1818391150:u=A.bbt(d,h)
v=A.bbt(e,i)
w=A.bbt(f,j)
x=k
break
case 1684751212:x=k
w=j
v=i
u=h
break
case 1818850405:u=Math.max(d,h)
v=Math.max(e,i)
w=Math.max(f,j)
x=k
break
case 1935897198:u=A.cwe(d,h)
v=A.cwe(e,i)
w=A.cwe(f,j)
x=k
break
case 1684633120:u=A.bbs(d,h)
v=A.bbs(e,i)
w=A.bbs(f,j)
x=k
break
case 1818518631:u=h+d>255?255:d+h
v=i+e>255?255:e+i
w=j+f>255?255:f+j
x=k
break
case 1818706796:x=k
w=j
v=i
u=h
break
case 1870030194:u=A.cwc(d,h,g,k)
v=A.cwc(e,i,g,k)
w=A.cwc(f,j,g,k)
x=k
break
case 1934387572:u=A.cwf(d,h)
v=A.cwf(e,i)
w=A.cwf(f,j)
x=k
break
case 1749838196:u=A.cwa(d,h)
v=A.cwa(e,i)
w=A.cwa(f,j)
x=k
break
case 1984719220:u=A.cwg(d,h)
v=A.cwg(e,i)
w=A.cwg(f,j)
x=k
break
case 1816947060:u=A.cwb(d,h)
v=A.cwb(e,i)
w=A.cwb(f,j)
x=k
break
case 1884055924:u=A.cwd(d,h)
v=A.cwd(e,i)
w=A.cwd(f,j)
x=k
break
case 1749903736:u=h<255-d?0:255
v=i<255-e?0:255
w=j<255-f?0:255
x=k
break
case 1684629094:u=Math.abs(h-d)
v=Math.abs(i-e)
w=Math.abs(j-f)
x=k
break
case 1936553316:u=A.cw9(d,h)
v=A.cw9(e,i)
w=A.cw9(f,j)
x=k
break
case 1718842722:x=k
w=j
v=i
u=h
break
case 1717856630:x=k
w=j
v=i
u=h
break
case 1752524064:x=k
w=j
v=i
u=h
break
case 1935766560:x=k
w=j
v=i
u=h
break
case 1668246642:x=k
w=j
v=i
u=h
break
case 1819634976:x=k
w=j
v=i
u=h
break
default:x=k
w=j
v=i
u=h}t=1-s
n.saz(0,D.k.I(d*t+u*s))
n.saL(D.k.I(e*t+v*s))
n.saM(0,D.k.I(f*t+w*s))
n.saI(0,D.k.I(g*t+x*s))},
aZq(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.a9()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iE(6)
for(w=0;w<6;++w)if(J.L(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.a9()
v.a=v.as.a9()
v.f=v.as.au()
v.r=B.bh8[v.as.au()]},
b_5(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.a9()
v=s.at.au()
x=s.at
u=J.L(x.a,x.d++)
s.at.iF(u)
if((u&1)===0)++s.at.d
u=s.at.a9()
x=s.at
t=x.iu(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.app())}},
b_6(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.a9()
if((x&1)!==0)++x
w=o.ax.iE(x)
n=y.l
o.w=C.c([],n)
if(x>0){v=w.au()
u=$.oS()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pY()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.aps(C.P(v,u),C.c([],n),C.c([],s))
q.aEX(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bih(w,o)
x=o.ax.a9()
p=o.ax.iE(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cr()}},
b_8(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.au()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.au()}else u=null
r.x=C.c([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.PY(s)
s.apA(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cH_(r.r,r.f,r.a,r.b,r.x)},
gbZ(d){return this.a},
gbC(d){return this.b}}
A.app.prototype={}
A.aps.prototype={
aEX(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.a9(),a0=$.i0()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.lK()
e.a=d[0]
a0[0]=a1.a9()
e.b=d[0]
a0[0]=a1.a9()
e.c=d[0]
a0[0]=a1.a9()
d=d[0]
e.d=d
a0=e.b
a0.toString
e.e=d-a0
a0=e.c
d=e.a
d.toString
e.f=a0-d
e.as=C.c([],y.X)
x=a1.au()
for(w=0;w<x;++w){d=a1.au()
a0=$.oS()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.pY()[0]
a1.a9()
e.as.push(new A.PY(v))}u=a1.a9()
if(u!==943868237)throw C.t(A.cl("Invalid PSD layer signature: "+D.i.jv(u,16)))
e.r=a1.a9()
e.w=a1.cr()
a1.cr()
e.y=a1.cr()
if(a1.cr()!==0)throw C.t(A.cl("Invalid PSD layer data"))
t=a1.a9()
s=a1.iE(t)
if(t>0){t=s.a9()
if(t>0){r=s.iE(t)
d=r.d
r.a9()
r.a9()
r.a9()
r.a9()
r.cr()
r.cr()
if(r.c-d===20)r.d+=2
else{r.cr()
r.cr()
r.a9()
r.a9()
r.a9()
r.a9()}}t=s.a9()
if(t>0)new A.bbo().aEV(s.iE(t))
t=s.cr()
s.iF(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.a9()
if(u!==943868237)throw C.t(A.cl("PSD invalid signature for layer additional data: "+D.i.jv(u,16)))
n=s.iF(4)
t=s.a9()
m=s.iu(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d2_(n,m))
if(n==="lrFX"){k=A.cC(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iF(4)
h=k.iF(4)
g=k.a9()
if(h==="dsdw"){f=new A.apo()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.a9()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iF(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.apr()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.a9()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iF(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.apu()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iF(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="iglw"){f=new A.apq()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iF(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){J.L(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="bevl"){f=new A.apn()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.iF(8)
k.iF(8)
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="sofi"){f=new A.apv()
p.push(f)
f.a=k.a9()
k.iF(4)
k.au()
k.au()
k.au()
k.au()
k.au()
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else k.d+=g}}}}},
bih(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bin(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cH_(w,v,u,t,x)}}
A.PZ.prototype={}
A.bbp.prototype={
lb(d,e,f){var x,w,v,u=null,t=A.cw8(e)
this.a=t
x=1
if(x===1){t=t.akT()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.akT()
if(f==null)continue
if(w==null){f.w=B.ai3
w=f}else w.mj(f)}return w},
k0(d){return this.a=A.cw8(d)}}
A.a0n.prototype={}
A.ug.prototype={
aX(d,e){return new A.ug(this.a*e,this.b*e,this.c*e)},
al(d,e){return new A.ug(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.ug(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lu.prototype={
aX(d,e){var x=this
return new A.lu(x.a*e,x.b*e,x.c*e,x.d*e)},
al(d,e){var x=this
return new A.lu(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.lu(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a0m.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.Q_.prototype={
gbC(d){return this.f},
gbZ(d){return this.r}}
A.apw.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.rx.prototype={
sHu(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
K6(){var x=this.e,w=this.d
if(x)return new A.ug(B.fG[w>>>9],B.fG[w>>>4&31],B.eO[w&15])
else return new A.ug(B.eO[w>>>7&15],B.eO[w>>>3&15],B.ry[w&7])},
K8(){var x=this.e,w=this.d
if(x)return new A.lu(B.fG[w>>>9],B.fG[w>>>4&31],B.eO[w&15],255)
else return new A.lu(B.eO[w>>>7&15],B.eO[w>>>3&15],B.ry[w&7],B.ry[w>>>11&7])},
K7(){var x=this.r,w=this.f
if(x)return new A.ug(B.fG[w>>>10],B.fG[w>>>5&31],B.fG[w&31])
else return new A.ug(B.eO[w>>>8&15],B.eO[w>>>4&15],B.eO[w&15])},
K9(){var x=this.r,w=this.f
if(x)return new A.lu(B.fG[w>>>10],B.fG[w>>>5&31],B.fG[w&31],255)
else return new A.lu(B.eO[w>>>8&15],B.eO[w>>>4&15],B.eO[w&15],B.ry[w>>>12&7])},
FK(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
rL(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sHu(x.FK())
x.d=w>>>1&16383
x.sHu(x.FK())
x.e=(w>>>15&1)===1
x.sHu(x.FK())
x.f=w>>>16&32767
x.sHu(x.FK())
x.r=(w>>>31&1)===1
x.sHu(x.FK())}}
A.bbv.prototype={
k0(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aJQ(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aK4(d)
if(x!=null){w.a=d
return w.b=x}x=w.aK2(d)
if(x!=null){w.a=d
return w.b=x}return null},
aK4(d){var x,w,v=A.d8(d,!1,null,0)
if(v.a9()!==52)return null
if(v.a9()!==55727696)return null
x=C.c([0,0,0,0],y.t)
w=new A.Q_(x)
v.a9()
w.b=v.a9()
x[0]=v.cr()
x[1]=v.cr()
x[2]=v.cr()
x[3]=v.cr()
v.a9()
v.a9()
w.f=v.a9()
w.r=v.a9()
v.a9()
v.a9()
v.a9()
v.a9()
w.Q=v.a9()
return w},
aK2(d){var x,w,v=A.d8(d,!1,null,0)
if(v.a9()!==52)return null
x=new A.a0m()
x.b=v.a9()
x.a=v.a9()
v.a9()
x.d=v.a9()
v.a9()
x.f=v.a9()
v.a9()
v.a9()
v.a9()
x.y=v.a9()
w=v.a9()
x.z=w
x.Q=v.a9()
if(w!==559044176)return null
return x},
aJQ(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.d8(d,!1,r,0)
if(p.a9()!==0)return r
x=new A.apw()
x.b=p.a9()
x.a=p.a9()
p.a9()
p.a9()
p.a9()
p.a9()
p.a9()
p.a9()
p.a9()
w=p.a9()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
while(!0){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.i.ec(64,s)&q)>>>0!==0){u=D.i.ec(16,t)
v=1
break}if((D.i.ec(128,s)&q)>>>0!==0){u=D.i.ec(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jm(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.apw){u=u.a
x=v.b
x=x.gbC(x)
w=v.a
w.toString
return v.Vo(u,x,w)}else if(u instanceof A.a0m){u=v.a
u.toString
return v.aK1(u)}else if(u instanceof A.Q_){u=v.a
u.toString
return v.aK3(u)}return null},
lb(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
aK1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.d8(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
q=J.L(w.a,w.d++)
p=J.L(w.a,w.d++)
r.saz(0,p&240)
r.saL((p&15)<<4)
r.saM(0,q&240)
r.saI(0,(q&15)<<4)}return s
case 17:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
o=w.au()
n=(o&1)!==0?255:0
r.saz(0,o>>>8&248)
r.saL(o>>>3&248)
r.saM(0,(o&62)<<2)
r.saI(0,n)}return s
case 18:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
r.saz(0,J.L(w.a,w.d++))
r.saL(J.L(w.a,w.d++))
r.saM(0,J.L(w.a,w.d++))
r.saI(0,J.L(w.a,w.d++))}return s
case 19:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
o=w.au()
r.saz(0,o>>>8&248)
r.saL(o>>>3&252)
r.saM(0,(o&31)<<3)}return s
case 20:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
o=w.au()
r.saz(0,(o&31)<<3)
r.saL(o>>>2&248)
r.saM(0,o>>>7&248)}return s
case 21:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
r.saz(0,J.L(w.a,w.d++))
r.saL(J.L(w.a,w.d++))
r.saM(0,J.L(w.a,w.d++))}return s
case 22:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();)x.gU(x).saz(0,J.L(w.a,w.d++))
return s
case 23:s=A.i6(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gac(x);x.A();){r=x.gU(x)
n=J.L(w.a,w.d++)
m=J.L(w.a,w.d++)
r.saz(0,m)
r.saL(m)
r.saM(0,m)
r.saI(0,n)}return s
case 24:return k
case 25:return x.y===0?l.a8J(u,t,w.h2()):l.Vo(u,t,w.h2())}return k},
aK3(d){var x,w,v,u=this
if(!(u.b instanceof A.Q_))return null
x=A.d8(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a8J(v.r,v.f,x.h2())
case 3:return u.Vo(v.r,v.f,x.h2())}return null},
a8J(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.i6(b5,b5,B.aJ,0,B.bP,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.oU(D.V.gan(c7),0,null),c0=new A.rx(b9),c1=new A.rx(J.oU(D.V.gan(c7),0,null)),c2=new A.rx(J.oU(D.V.gan(c7),0,null)),c3=new A.rx(J.oU(D.V.gan(c7),0,null)),c4=new A.rx(J.oU(D.V.gan(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.zl(v,x)<<1>>>0
c0.rL(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.zl(l,p)<<1>>>0
c1.rL(0)
c2.b=A.zl(k,p)<<1>>>0
c2.rL(0)
c3.b=A.zl(l,o)<<1>>>0
c3.rL(0)
c4.b=A.zl(k,o)<<1>>>0
c4.rL(0)
j=c1.K6()
i=B.dD[r][0]
h=c2.K6()
g=B.dD[r][1]
f=c3.K6()
e=B.dD[r][2]
d=c4.K6()
a0=B.dD[r][3]
a1=c1.K7()
a2=B.dD[r][0]
a3=c2.K7()
a4=B.dD[r][1]
a5=c3.K7()
a6=B.dD[r][2]
a7=c4.K7()
a8=B.dD[r][3]
a9=B.PK[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eN(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Vo(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.i6(a4,a4,B.aJ,0,B.bP,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.oU(D.V.gan(b6),0,null),a9=new A.rx(a8),b0=new A.rx(J.oU(D.V.gan(b6),0,null)),b1=new A.rx(J.oU(D.V.gan(b6),0,null)),b2=new A.rx(J.oU(D.V.gan(b6),0,null)),b3=new A.rx(J.oU(D.V.gan(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.zl(v,x)<<1>>>0
a9.rL(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.zl(l,p)<<1>>>0
b0.rL(0)
b1.b=A.zl(k,p)<<1>>>0
b1.rL(0)
b2.b=A.zl(l,o)<<1>>>0
b2.rL(0)
b3.b=A.zl(k,o)<<1>>>0
b3.rL(0)
j=b0.K8()
i=B.dD[r][0]
h=b1.K8()
g=B.dD[r][1]
g=new A.lu(j.a*i,j.b*i,j.c*i,j.d*i).al(0,new A.lu(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.K8()
i=B.dD[r][2]
i=g.al(0,new A.lu(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.K8()
g=B.dD[r][3]
f=i.al(0,new A.lu(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.K9()
h=B.dD[r][0]
i=b1.K9()
j=B.dD[r][1]
j=new A.lu(g.a*h,g.b*h,g.c*h,g.d*h).al(0,new A.lu(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.K9()
h=B.dD[r][2]
h=j.al(0,new A.lu(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.K9()
j=B.dD[r][3]
e=h.al(0,new A.lu(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.PK[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jM(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.ata.prototype={
mH(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cr()
w.b=e.cr()
x=e.cr()
w.c=x<12?B.b9U[x]:B.u3
e.au()
w.e=e.au()
w.f=e.cr()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cr()
w.Q=e.cr()},
ao9(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iq||w===B.ir){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbZ(d){return this.x},
gbC(d){return this.y}}
A.ox.prototype={
P(){return"TgaImageType."+this.b}}
A.bk4.prototype={
lb(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
k0(d){var x,w,v,u,t=this
t.a=new A.ata(B.u3)
x=A.d8(d,!1,null,0)
t.b=x
w=x.iE(18)
t.a.mH(0,w)
x=t.a
if(!x.ao9())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iq||u===B.ir)x.as=v.iE(x.e*D.i.Y(x.f,3)).h2()
x=t.a
x.ax=t.b.d
return x},
jm(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a50)return x.a8I()
else if(w===B.a5_||w===B.ir)return x.aK7()
else if(w===B.iq)return x.a8I()
return null},
a8E(d,e){var x,w,v,u,t,s,r,q=this,p=A.d8(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.au()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rq(s,w)
e.rp(s,v)
e.ro(s,u)
e.rn(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.L(p.a,p.d++)
v=J.L(p.a,p.d++)
w=J.L(p.a,p.d++)
t=r?J.L(p.a,p.d++):255
e.rq(s,w)
e.rp(s,v)
e.ro(s,u)
e.rn(s,t)}}},
aK7(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.i6(i,i,B.aJ,0,B.bP,a0,i,0,a1,i,B.aJ,d,h===B.iq||h===B.ir)
h=x.a
if((h==null?i:h.geD())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geD()
d.toString
j.a8E(h,d)}w=x.gbZ(0)
v=x.gbC(0)-1
h=g===8
u=0
while(!0){d=j.b
d===$&&C.a()
a0=d.d
if(!(a0<d.c&&v>=0))break
a1=d.a
d.d=a0+1
t=J.L(a1,a0)
s=(t&127)+1
r=0
if((t&128)!==0)if(h){d=j.b
q=J.L(d.a,d.d++)
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.lv(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.au()
q=n>>>7&248
m=n>>>2&248
l=(n&31)<<3
k=(n&32768)!==0?0:255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jM(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{l=J.L(d.a,d.d++)
d=j.b
m=J.L(d.a,d.d++)
d=j.b
q=J.L(d.a,d.d++)
if(e){d=j.b
k=J.L(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jM(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.L(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lv(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.au()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jM(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
d=j.b
if(d.d>=d.c){u=o
break}if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else for(p=0;p<s;++p){d=j.b
l=J.L(d.a,d.d++)
d=j.b
m=J.L(d.a,d.d++)
d=j.b
q=J.L(d.a,d.d++)
if(e){d=j.b
k=J.L(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.jM(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
a8I(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.iq||u===B.ir){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.i6(h,h,B.aJ,0,B.bP,t,h,0,s,h,B.aJ,u,x===B.iq||x===B.ir)
x=i.a
u=x.c
if(u===B.iq||u===B.ir){x=x.as
x.toString
u=r.a
u=u==null?h:u.geD()
u.toString
i.a8E(x,u)}if(w===8)for(q=r.gbC(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.L(g.a,g.d++)
g=r.a
if(g!=null)g.lv(p,q,o);++p}}else if(g)for(q=r.gbC(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.au()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jM(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbC(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
l=J.L(g.a,g.d++)
g=i.b
k=J.L(g.a,g.d++)
g=i.b
j=J.L(g.a,g.d++)
if(v){g=i.b
m=J.L(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.jM(p,q,j,k,l,m);++p}}return r}}
A.bkg.prototype={
iD(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cr()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.ev(w,v)+(t.b&B.mD[v])
d-=v
t.c=8
t.b=J.L(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cr()}x=D.i.ev(w,d)
v=t.b
u=t.c-d
w=x+(D.i.mP(v,u)&B.mD[d])
t.c=u}return w}}
A.atd.prototype={
k(d){var x=this,w=x.a,v=$.ct3().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
o3(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iE(x*(w!==B.aA?B.jb[w.a]:0))
switch(w.a){case 1:return u.e=new A.yG(new Uint8Array(C.cs(v.iE(x).h2())))
case 2:return u.e=new A.H9(x===0?"":v.iF(x-1))
case 7:return u.e=new A.yG(new Uint8Array(C.cs(v.iE(x).h2())))
case 3:return u.e=A.cEI(v,x)
case 4:return u.e=A.cED(v,x)
case 5:return u.e=A.cEE(v,x)
case 11:return u.e=A.cEJ(v,x)
case 12:return u.e=A.cEC(v,x)
case 6:return u.e=new A.BW(new Int8Array(C.cs(J.ctf(D.V.gan(v.h2()),0,x))))
case 8:return u.e=A.cEH(v,x)
case 9:return u.e=A.cEF(v,x)
case 10:return u.e=A.cEG(v,x)
case 0:return null}}}
A.bki.prototype={
ba_(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b5(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Vm(d,w,f)
w+=x}},
Vm(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wa(10)
u=B.Qa[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rb[(v<<2&12|p.nw(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kr(4-(s&7))}else if(t===0)throw C.t(A.cl("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cl("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kr(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.L9[p.nw(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.NA[p.wa(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kr(5)
u=B.rb[p.nw(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.or(d,e,f,r)
f+=r
p.kr(4-(s&7))}else if(t===15)throw C.t(A.cl("TIFFFaxDecoder2"))
else{p.or(d,e,f,r)
f+=r
p.kr(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.L1[p.nw(2)]
r=u>>>5&2047
p.or(d,e,f,r)
f+=r
p.kr(2-(u>>>1&15))
p.f[p.d++]=f}else{p.or(d,e,f,r)
f+=r
p.kr(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
ba0(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b5(x+7,8)
v=C.c6(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.ae7()!==1)throw C.t(A.cl("TIFFFaxDecoder3"))
e.Vm(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.ae7()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.aai(q,p,v)
n=v[0]
m=v[1]
l=B.PW[e.nw(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.or(d,u,r,m-r)}e.kr(7-j)
r=m
q=r}else if(k===1){e.kr(7-j)
i=o+1
h=i+1
if(p){r+=e.LQ()
e.f[o]=r
g=e.LP()
e.or(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.LP()
e.or(d,u,r,g)
r+=g
e.f[o]=r
r+=e.LQ()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.or(d,u,r,f-r)
e.kr(7-j)}else throw C.t(A.cl("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Vm(d,u,a1)
u+=w}},
ba4(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b5(x+7,8)
v=C.c6(2,null,!1,y.s)
u=a2.f
a2.d=0
a2.d=1
u[0]=x
a2.d=2
u[1]=x
for(t=0,s=0;s<a6;++s){r=a2.e
a2.e=a2.f
a2.f=r
a2.y=0
q=a5
p=-1
o=!0
n=0
while(!0){q.toString
if(!(q<x))break
a2.aai(p,o,v)
m=v[0]
l=v[1]
k=B.PW[a2.nw(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.or(a3,t,q,l-q)}a2.kr(7-i)
q=l
p=q}else if(j===1){a2.kr(7-i)
h=n+1
g=h+1
if(o){q+=a2.LQ()
r[n]=q
f=a2.LP()
a2.or(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.LP()
a2.or(a3,t,q,f)
q+=f
r[n]=q
q+=a2.LQ()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.or(a3,t,q,e-q)
a2.kr(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nw(3)!==7)throw C.t(A.cl("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nw(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nw(1)===0
if(a1){if(!o){h=n+1
r[n]=q
n=h}}else if(o){h=n+1
r[n]=q
n=h}o=a1
a0=!0}a1=d===5
if(a1){if(!o){h=n+1
r[n]=q
n=h}q+=d}else{q+=d
h=n+1
r[n]=q
a2.or(a3,t,q,1);++q
n=h}}}else throw C.t(A.cl("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
LQ(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wa(10)
u=B.Qa[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rb[(v<<2&12|r.nw(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kr(4-(s&7))}else if(t===0)throw C.t(A.cl("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cl("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kr(10-t)
if((u&1)===0)w=!1}}return x},
LP(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.L9[r.nw(4)]
u=v>>>5&2047
if(u===100){v=B.NA[r.wa(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kr(5)
v=B.rb[r.nw(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kr(4-(s&7))}else if(t===15)throw C.t(A.cl("TIFFFaxDecoder2"))
else{x+=s&2047
r.kr(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.L1[r.nw(2)]
x+=v>>>5&2047
r.kr(2-(v>>>1&15))}else{x+=u
r.kr(4-(v>>>1&15))}w=!0}}return x},
ae7(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wa(12)!==1)throw C.t(A.cl("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wa(x)!==0)throw C.t(A.cl(u))
if(x<4)if(v.wa(8)!==0)throw C.t(A.cl(u))
for(;w=v.wa(8),w!==1;)if(w!==0)throw C.t(A.cl(u))}if(v.at===0)return 1
else return v.nw(1)},
aai(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
or(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.ev(1,7-p)
w=J.L(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cz(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.L(d.a,d.d+q)
t=D.i.ev(1,7-(s&7))
J.cz(d.a,d.d+q,(v|t)>>>0);++s}},
wa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&C.a()
x=j.d
w=j.c-x-1
v=k.x
u=k.c
t=0
s=0
if(u===1){v.toString
r=J.L(j.a,x+v)
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=J.L(u,x+j)
else{t=J.L(u,x+j)
j=k.r
s=J.L(j.a,j.d+(v+2))}}}else if(u===2){v.toString
r=B.kO[J.L(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kO[J.L(u,x+j)&255]
else{t=B.kO[J.L(u,x+j)&255]
j=k.r
s=B.kO[J.L(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cl("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.ev(r&B.mD[q],p)
l=D.i.fN(t&B.yl[n],8-n)
if(o!==0){l=D.i.ev(l,o)|D.i.fN(s&B.yl[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nw(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
m===$&&C.a()
x=m.d
w=m.c-x-1
v=n.x
u=n.c
t=0
if(u===1){v.toString
s=J.L(m.a,x+v)
if(!(v===w)){m=n.r
t=J.L(m.a,m.d+(v+1))}}else if(u===2){v.toString
s=B.kO[J.L(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kO[J.L(m.a,m.d+(v+1))&255]}}else throw C.t(A.cl("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fN(s&B.mD[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.ev(s&B.mD[r],-p)|D.i.fN(t&B.yl[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kr(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.ate.prototype={
aF6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cC(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Oi[u]
s=B.jb[u]
r=d.a9()
if(r*s>4)q=d.a9()
else{q=d.d
d.d=q+4}p=new A.atd(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.o3(0)
o=o==null?g:o.I(0)
h.b=o==null?0:o}else if(v===257){o=p.o3(0)
o=o==null?g:o.I(0)
h.c=o==null?0:o}else if(v===262){n=p.o3(0)
m=n==null?g:n.I(0)
if(m==null)m=17
if(m<17)h.d=B.b7P[m]
else h.d=B.AW}else if(v===259){o=p.o3(0)
o=o==null?g:o.I(0)
h.e=o==null?0:o}else if(v===258){o=p.o3(0)
o=o==null?g:o.I(0)
h.f=o==null?0:o}else if(v===277){o=p.o3(0)
o=o==null?g:o.I(0)
h.r=o==null?0:o}else if(v===317){o=p.o3(0)
o=o==null?g:o.I(0)
h.z=o==null?0:o}else if(v===339){o=p.o3(0)
n=o==null?g:o.I(0)
h.w=B.b8T[n==null?0:n]}else if(v===320){n=p.o3(0)
if(n!=null){o=J.cTr(D.V.gan(n.r7()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.AX)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.AV)h.y=!0
if(x.aJ(0,324)){h.ax=h.Bx(322)
h.ay=h.Bx(323)
h.ch=h.Nk(324)
h.CW=h.Nk(325)}else{h.ax=h.Nj(322,h.b)
if(!x.aJ(0,278))h.ay=h.Nj(323,h.c)
else{i=h.Bx(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Nk(273)
h.CW=h.Nk(279)}o=h.b
l=h.ax
h.cx=D.i.fV(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fV(l+o-1,o)
h.dx=h.Nj(266,1)
h.dy=h.Bx(292)
h.fr=h.Bx(293)
h.Bx(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.AU
else if(x===4&&h.r===1)h.x=B.bSY
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bSZ
else if(x===2)h.x=B.bT_
else h.x=B.u6}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a52
else if(x===4)h.x=B.bT1
else h.x=B.u6}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bT0
break
case 4:if(h.f===1&&h.r===1)h.x=B.AU
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a52
else{if(x.aJ(0,530)){n=x.h(0,530).o3(0)
h.Q=n.I(0)
x=h.as=n.iG(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.u6
else if(h.f===8&&h.r===3)h.x=B.bT2}break
default:if(D.i.ah(h.f,8)===0)h.x=B.u6
break}},
hq(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nF,a0=e===B.bS
e=g.f
if(e===1)x=B.eH
else if(e===2)x=B.f9
else{if(e===4)e=B.fa
else if(d&&e===16)e=B.ha
else if(d&&e===32)e=B.hQ
else if(d&&e===64)e=B.iS
else if(a0&&e===8)e=B.iT
else if(a0&&e===16)e=B.iU
else if(a0&&e===32)e=B.iV
else if(e===16)e=B.cR
else e=e===32?B.hR:B.aJ
x=e}w=g.go!=null&&g.d===B.AX
v=w?3:g.r
e=g.b
u=A.i6(f,f,x,0,B.bP,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geD()
e.toString
t=g.go
s=t.length
r=s/3|0
q=g.id
q===$&&C.a()
p=g.k1
p===$&&C.a()
o=g.k2
o===$&&C.a()
for(n=o,m=p,l=q,k=0;k<r;++k,++l,++m,++n){if(n>=s)break
e.o9(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aK8(a2,u,h,j);++h;++i}++j}return u},
aK8(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.AU){a8.aJT(b0,b1,b2,b3)
return}u=a8.cx
u===$&&C.a()
t=b3*u+b2
b0.d=a8.ch[t]
u=a8.ax
s=b2*u
r=a8.ay
q=b3*r
x=a8.CW[t]
p=u*r*a8.r
u=a8.f
r=u===16
if(r)p*=2
else if(u===32)p*=4
w=null
if(u===8||r||u===32||u===64){u=a8.e
if(u===1)w=b0
else if(u===5){w=A.d8(new Uint8Array(p),!1,a9,0)
v=A.cFC()
try{J.cTv(v,A.cC(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.L(u.a,u.d+l)
j=w
i=a8.r
i=J.L(j.a,j.d+(l-i))
J.cz(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.d8(new Uint8Array(p),!1,a9,0)
a8.a8H(b0,p,w.a)}else if(u===32946)w=A.d8(B.iF.ze(b0.Ed(0,0,x)),!1,a9,0)
else if(u===8)w=A.d8(B.iF.ze(b0.Ed(0,0,x)),!1,a9,0)
else if(u===6){a8.aUn(new A.OW().hq(0,y.D.a(b0.Ed(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cl("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nF){u=a8.f
if(u===32){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
d=$.EM()[0]}else if(u===64)d=w.Sc()
else if(u===16){u=w.au()
r=$.i4
d=(r!=null?r:A.iX())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lv(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pZ()[0]}else{u=w
d=J.L(u.a,u.d++)}else if(r===16)if(u===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pY()[0]}else d=w.au()
else if(r===32)if(u===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lK()[0]}else d=w.a9()
else d=0
if(a8.d===B.AV){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lv(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pZ()[0]}else{u=w
a1=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pZ()[0]}else{u=w
a2=J.L(u.a,u.d++)}}else if(u===16){if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pY()[0]}else a1=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pY()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lK()[0]}else a1=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lK()[0]}else a2=w.a9()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eN(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nF){u=a8.f
if(u===32){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
u=$.EM()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Sc()
else if(u===16){u=w.au()
r=$.i4
a3=(r!=null?r:A.iX())[u]
u=w.au()
r=$.i4
a4=(r!=null?r:A.iX())[u]
u=w.au()
r=$.i4
a5=(r!=null?r:A.iX())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eN(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pZ()[0]}else{u=w
a3=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pZ()[0]}else{u=w
a4=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pZ()[0]}else{u=w
a5=J.L(u.a,u.d++)}}else if(r===16){if(u===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pY()[0]}else a3=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pY()[0]}else a4=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pY()[0]}else a5=w.au()}else if(r===32){if(u===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lK()[0]}else a3=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lK()[0]}else a4=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lK()[0]}else a5=w.a9()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eN(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nF){u=a8.f
if(u===32){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
u=$.EM()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]
r[0]=w.a9()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Sc()
else if(u===16){u=w.au()
r=$.i4
a3=(r!=null?r:A.iX())[u]
u=w.au()
r=$.i4
a4=(r!=null?r:A.iX())[u]
u=w.au()
r=$.i4
a5=(r!=null?r:A.iX())[u]
u=w.au()
r=$.i4
a6=(r!=null?r:A.iX())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jM(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pZ()[0]}else{u=w
a3=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pZ()[0]}else{u=w
a4=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pZ()[0]}else{u=w
a5=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oT()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pZ()[0]}else{u=w
a6=J.L(u.a,u.d++)}}else if(r===16){if(u===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pY()[0]}else a3=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pY()[0]}else a4=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pY()[0]}else a5=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oS()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pY()[0]}else a6=w.au()}else if(r===32){if(u===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lK()[0]}else a3=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lK()[0]}else a4=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lK()[0]}else a5=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lK()[0]}else a6=w.a9()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a53){a7=A.cM1(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jM(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cl("Unsupported bitsPerSample: "+u))},
aUn(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dS(v,x,null)
if(u==null)u=new A.f9()
e.tP(v+f,w,u)}},
aJT(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
a2===$&&C.a()
w=a6*a2+a5
a3.d=a0.ch[w]
a2=a0.ax
v=a5*a2
u=a0.ay
t=a6*u
s=a0.CW[w]
x=null
r=a0.e
if(r===32773){q=D.i.ah(a2,8)===0?D.i.b5(a2,8)*u:(D.i.b5(a2,8)+1)*u
x=A.d8(new Uint8Array(a2*u),!1,a1,0)
a0.a8H(a3,q,x.a)}else if(r===5){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
A.cFC().akS(0,A.cC(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.L(a2.a,a2.d+n)
r=x
m=a0.r
m=J.L(r.a,r.d+(n-m))
J.cz(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
try{A.cwN(a0.dx,a0.ax,a0.ay).ba_(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
try{A.cwN(a0.dx,a0.ax,a0.ay).ba0(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
try{A.cwN(a0.dx,a0.ax,a0.ay).ba4(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.d8(B.iF.ze(a3.Ed(0,0,s)),!1,a1,0)
else if(r===32946)x=A.d8(B.iF.ze(a3.Ed(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cl("Unsupported Compression Type: "+r))
k=new A.bkg(x)
j=a4.gcf()
a2=a0.y
i=a2?j:0
h=a2?0:j
for(g=t,f=0;f<a0.ay;++f,++g){for(e=v,d=0;d<a0.ax;++d,++e){a2=a4.a
u=a2==null
r=u?a1:a2.b
if(g<(r==null?0:r)){a2=u?a1:a2.a
a2=e>=(a2==null?0:a2)}else a2=!0
if(a2)break
a2=k.iD(1)
u=a4.a
if(a2===0){if(u!=null)u.eN(e,g,i,0,0)}else if(u!=null)u.eN(e,g,h,0,0)}k.c=0}},
a8H(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e0(f),w=0,v=0;v<e;){u=w+1
t=J.L(d.a,d.d+w)
s=$.oT()
s.$flags&2&&C.I(s)
s[0]=t
r=$.pZ()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.L(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.L(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Nj(d,e){var x=this.a
if(!x.aJ(0,d))return e
x=x.h(0,d).o3(0)
x=x==null?null:x.I(0)
return x==null?0:x},
Bx(d){return this.Nj(d,0)},
Nk(d){var x,w=this.a
if(!w.aJ(0,d))return null
x=w.h(0,d)
w=x.o3(0)
w.toString
return C.wg(x.c,w.gvb(w),!0,y.p)}}
A.Ks.prototype={
P(){return"TiffFormat."+this.b}}
A.kZ.prototype={
P(){return"TiffPhotometricType."+this.b}}
A.rO.prototype={
P(){return"TiffImageType."+this.b}}
A.bkj.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.b31.prototype={
akS(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bM(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cl("Invalid LZW Data"))
r.ac1()
r.d=r.c=0
v=r.W8()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.ac1()
v=r.W8()
r.as=0
if(v===257)break
J.cz(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aaA(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cz(r.r,r.w++,w[s])
r.a6q(u,w[r.as-1])}else{r.aaA(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cz(r.r,r.w++,w[s])
J.cz(r.r,r.w++,w[r.as-1])
r.a6q(u,w[r.as-1])}u=v}v=r.W8()}},
a6q(d,e){var x,w=this,v=w.y
v===$&&C.a()
x=w.Q
x.toString
v.$flags&2&&C.I(v)
v[x]=e
v=w.z
v===$&&C.a()
v.$flags&2&&C.I(v)
v[x]=d
x=w.Q=x+1
if(x===511)w.a=10
else if(x===1023)w.a=11
else if(x===2047)w.a=12},
aaA(d){var x,w,v,u,t,s,r=this
r.as=0
x=r.x
r.as=1
w=r.y
w===$&&C.a()
v=w[d]
x.$flags&2&&C.I(x)
x[0]=v
v=r.z
v===$&&C.a()
u=v[d]
for(t=1;u!==4098;t=s){s=t+1
r.as=s
x[t]=w[u]
u=v[u]}},
W8(){var x,w,v,u,t=this,s=t.b,r=t.f
r===$&&C.a()
if(s>=r)return 257
for(;x=t.d,w=t.a,x<w;s=u){if(s>=r)return 257
w=t.c
v=t.e
v===$&&C.a()
u=s+1
t.b=u
t.c=(w<<8>>>0)+v[s]>>>0
t.d=x+8}s=x-w
t.d=s
return D.i.fN(t.c,s)&B.aRq[w-9]},
ac1(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cs.j3(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bkh.prototype={
k0(d){var x=this,w=A.d8(d,!1,null,0)
x.c=w
w=x.XT(w)
x.a=w
if(w!=null)x.b=A.cuD(A.d8(d,!1,null,0))
return x.a},
jm(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.hq(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lb(d,e,f){var x=this,w=A.d8(e,!1,null,0)
x.c=w
w=x.XT(w)
x.a=w
if(w==null)return null
return x.jm(0)},
XT(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.c([],y.R),m=new A.bkj(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.a9()
t=A.cC(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.ate(C.P(v,s),B.AW,B.a51,B.bT3)
r.aF6(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.a9()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.blx.prototype={
HM(){var x,w=this.a,v=w.q0()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.q0()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
n0(d){var x,w,v,u=this,t=null
if(!u.aNy())return t
x=u.b
w=x.a
u.d=A.i6(t,t,B.aJ,0,B.bP,x.b,t,0,4,t,B.aJ,w,!1)
u.aTG()
if(!u.aYb())return t
x=x.w
if(x.length!==0){v=A.d8(new C.cc(x),!1,t,0)
x=u.d
x.toString
x.e=A.cuD(v)}return u.d},
aNy(){var x,w,v,u,t=this
if(!t.HM())return!1
t.fr=A.d5E()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.atT(v,u,new Int32Array(2))}t.y=t.Q=0
x=t.b
v=x.a
t.z=v
x=x.b
t.as=x
t.at=v+15>>>4
t.ax=x+15>>>4
t.k1=0
x=t.a
v=t.f
u=v.d
u===$&&C.a()
u=A.cIZ(x.iu(u))
t.c=u
x.d+=v.d
u.fu(1)
t.c.fu(1)
t.aYk(t.x,t.fr)
t.aYa()
if(!t.aYg(x))return!1
t.aYi()
t.c.fu(1)
t.aYh()
return!0},
aYk(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fu(1)!==0
d.a=t
if(t){d.b=u.c.fu(1)!==0
if(u.c.fu(1)!==0){d.c=u.c.fu(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fu(1)!==0){w=u.c
v=w.fu(7)
w=w.fu(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fu(1)!==0){w=u.c
v=w.fu(6)
w=w.fu(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fu(1)!==0?u.c.fu(8):255
t.$flags&2&&C.I(t)
t[x]=w}}else d.b=!1
return!0},
aYa(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fu(1)!==0
t.b=u.c.fu(6)
t.c=u.c.fu(3)
s=u.c.fu(1)!==0
t.d=s
if(s)if(u.c.fu(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fu(1)!==0){w=u.c
v=w.fu(6)
w=w.fu(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fu(1)!==0){w=u.c
v=w.fu(6)
w=w.fu(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bz=s
return!0},
aYg(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ec(1,p.fu(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.L1(3,v)
s=w+((J.L(t.a,t.d)|J.L(t.a,t.d+1)<<8|J.L(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a3F(d.yh(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cIZ(d.yh(q-w,d.d-d.b+w))
return w<q},
aYi(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fu(7)
w=i.c.fu(1)!==0?i.c.Ez(4):0
v=i.c.fu(1)!==0?i.c.Ez(4):0
u=i.c.fu(1)!==0?i.c.Ez(4):0
t=i.c.fu(1)!==0?i.c.Ez(4):0
s=i.c.fu(1)!==0?i.c.Ez(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.y4[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.y6[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.y4[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.y6[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.y4[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.y6[j]}},
aYh(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hQ(B.beR[x][w][v][u])!==0?r.c.fu(8):B.aQR[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fu(1)!==0
r.fx=t
if(t)r.fy=r.c.fu(8)},
aZd(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bz
k.toString
if(k>0){x=l.w
for(k=x.e,w=x.f,v=l.x,u=v.e,t=0;t<4;++t){if(v.a){s=u[t]
if(!v.c){r=x.b
r.toString
s+=r}}else s=x.b
for(q=0;q<=1;++q){r=l.D
r===$&&C.a()
p=r[t][q]
r=x.d
r===$&&C.a()
if(r){s.toString
o=s+k[0]
if(q!==0)o+=w[0]}else o=s
o.toString
if(o<0)o=0
else if(o>63)o=63
if(o>0){r=x.c
r===$&&C.a()
if(r>0){n=r>4?D.i.Y(o,2):D.i.Y(o,1)
m=9-r
if(n>m)n=m}else n=o
if(n<1)n=1
p.b=n
p.a=2*o+n
if(o>=40)r=2
else r=o>=15?1:0
p.d=r}else p.a=0
p.c=q!==0}}}},
aTG(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.a7=j
x=J.k2(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.c([new A.KE(),new A.KE()],j)
m.D=x
j=m.at
j.toString
x=J.k2(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.atU(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bz
t.toString
s=B.xj[t]
r=s*u
q=(s/2|0)*j
m.p1=A.d8(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.d8(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.d8(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.d8(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.d8(new Uint8Array(p),!1,l,0)
m.ry=A.d8(new Uint8Array(p),!1,l,0)
k=m.bz
k.toString
o=B.xj[k]
if(k===2)m.ch=m.ay=0
else{k=m.y
k===$&&C.a()
k=D.i.b5(k-o,16)
m.ay=k
j=m.Q
j.toString
j=D.i.b5(j-o,16)
m.ch=j
if(k<0)m.ay=0
if(j<0)m.ch=0}k=m.as
k.toString
k=D.i.b5(k+15+o,16)
m.cx=k
j=m.z
j===$&&C.a()
j=D.i.b5(j+15+o,16)
m.CW=j
u=m.at
u.toString
if(j>u)m.CW=u
j=m.ax
j.toString
if(k>j)m.cx=j
n=u+1
x=J.k2(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.atR()
m.k3=x
k=m.at
k.toString
x=J.k2(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.atS(j,new Uint8Array(16))}m.bP=x
k=m.at
k.toString
m.k4=C.c6(k,l,!1,y.B)
m.aZd()
A.d55()
m.e=new A.bly()
return!0},
aYb(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.y2=0
x=j.id
w=j.x
v=j.db
u=0
while(!0){t=j.cx
t.toString
if(!(u<t))break
t=j.cy
t===$&&C.a()
s=v[(u&t-1)>>>0]
while(!0){u=j.y1
t=j.at
t.toString
if(!(u<t))break
t=j.k3
t===$&&C.a()
r=t[0]
q=t[1+u]
t=j.bP
t===$&&C.a()
p=t[u]
if(w.b){u=j.c
u===$&&C.a()
u=u.hQ(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hQ(o.a[1]):2+t.hQ(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hQ(t)!==0}else n=!1
j.aYf()
if(!n)n=j.aYj(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bz
u.toString
if(u>0){u=j.k4
u===$&&C.a()
t=j.y1
o=j.D
o===$&&C.a()
m=j.k1
m===$&&C.a()
m=o[m]
o=p.b
o===$&&C.a()
l=m[o?1:0]
u[t]=l
l.c=l.c||!n}++j.y1}u=j.k3
u===$&&C.a()
u=u[0]
u.b=u.a=0
D.V.j3(x,0,4,0)
j.y1=0
j.b_n()
u=j.bz
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aMA(k))return!1
u=++j.y2}return!0},
b_n(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.d8(a5,!1,a3,40)
w=A.d8(a2.ok,!1,a3,584)
v=A.d8(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bP
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.pU(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.pU(q,4,w,t)
v.pU(q,4,v,t)}}else{for(r=0;r<16;++r)J.cz(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cz(w.a,w.d+t,129)
J.cz(v.a,v.d+t,129)}if(a5){J.cz(v.a,v.d+-33,129)
J.cz(w.a,w.d+-33,129)
J.cz(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xf(-32,16,p.a)
w.xf(-32,8,p.b)
v.xf(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.v1(t,q,q+21,127)
q=w.a
t=w.d+-33
J.v1(q,t,t+9,127)
t=v.a
q=v.d+-33
J.v1(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cC(x,a3,-16)
l=m.JN()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.v1(q,k,k+4,t)}else m.xf(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cC(x,a3,B.RZ[i])
B.baN[t[i]].$1(h)
n.toString
q=i*16
a2.a9b(n,new A.mp(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cJ1(u,a4,s.c[0])
t.toString
B.bgE[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cC(x,a3,B.RZ[i])
n.toString
t=i*16
a2.a9b(n,new A.mp(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cJ1(u,a4,s.d)
q.toString
B.Oa[q].$1(w)
B.Oa[q].$1(v)
q=Math.min(384,384)
g=new A.mp(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tF(g,w)
k.tF(A.cC(g,a3,16),A.cC(w,a3,4))
f=A.cC(g,a3,32)
e=A.cC(w,a3,128)
k.tF(f,e)
k.tF(A.cC(f,a3,16),A.cC(e,a3,4))}else{k===$&&C.a()
k.aqu(g,w)}}d=new A.mp(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tF(d,v)
q.tF(A.cC(d,a3,16),A.cC(v,a3,4))
t=A.cC(d,a3,32)
k=A.cC(v,a3,128)
q.tF(t,k)
q.tF(A.cC(t,a3,16),A.cC(k,a3,4))}else{q===$&&C.a()
q.aqu(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.V.ea(p.a,0,16,x.h2(),480)
D.V.ea(p.b,0,8,w.h2(),224)
D.V.ea(p.c,0,8,v.h2(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.pU(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.pU(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.pU(a1+r*t,8,v,k)}++u}},
a9b(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bka(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.L(e.a,e.d)+4
v=D.i.jZ(D.i.Y(J.L(e.a,e.d+4)*35468,16),32)
u=D.i.jZ(D.i.Y(J.L(e.a,e.d+4)*85627,16),32)
t=D.i.jZ(D.i.Y(J.L(e.a,e.d+1)*35468,16),32)
s=D.i.jZ(D.i.Y(J.L(e.a,e.d+1)*85627,16),32)
A.blA(f,0,w+u,s,t)
A.blA(f,1,w+v,s,t)
A.blA(f,2,w-v,s,t)
A.blA(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.JQ(e,f)
break
default:break}},
aL8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cC(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bz===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a4J(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.ay2(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a4K(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.ay3(w,k,u)}}else{t=m.R8
x=m.p2
x===$&&C.a()
s=d*8
r=A.cC(x,l,s)
x=m.p3
x===$&&C.a()
q=A.cC(x,l,s)
p=j.d
if(d>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Bf(w,1,k,16,s,v,p)
t.toString
x.Bf(r,1,t,8,s,v,p)
x.Bf(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bcq(w,k,u,v,p)
t.toString
o=A.cC(r,l,4)
n=A.cC(q,l,4)
x.Be(o,1,t,8,u,v,p)
x.Be(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Bf(w,k,1,16,s,v,p)
t.toString
x.Bf(r,t,1,8,s,v,p)
x.Bf(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bku(w,k,u,v,p)
t.toString
x=4*t
o=A.cC(r,l,x)
n=A.cC(q,l,x)
j.Be(o,t,1,8,u,v,p)
j.Be(n,t,1,8,u,v,p)}}},
aMn(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aL8(x,w.y2);++x}},
aMA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bz
e.toString
x=B.xj[e]
e=g.p4
e.toString
w=x*e
e=g.R8
e.toString
v=(x/2|0)*e
e=g.p1
e===$&&C.a()
u=-w
t=A.cC(e,f,u)
e=g.p2
e===$&&C.a()
s=-v
r=A.cC(e,f,s)
e=g.p3
e===$&&C.a()
q=A.cC(e,f,s)
p=g.y2
e=g.cx
e.toString
o=p*16
n=(p+1)*16
if(d)g.aMn()
if(p!==0){o-=x
g.to=A.cC(t,f,0)
g.x1=A.cC(r,f,0)
g.x2=A.cC(q,f,0)}else{g.to=A.cC(g.p1,f,0)
g.x1=A.cC(g.p2,f,0)
g.x2=A.cC(g.p3,f,0)}e=p<e-1
if(e)n-=x
m=g.as
m.toString
if(n>m)n=m
g.xr=null
if(g.a7!=null&&o<n){m=g.xr=g.aKa(o,n-o)
if(m==null)return!1}else m=f
l=g.Q
l.toString
if(o<l){k=l-o
j=g.to
j===$&&C.a()
i=j.d
h=g.p4
h.toString
j.d=i+h*k
h=g.x1
h===$&&C.a()
i=h.d
j=g.R8
j.toString
j*=D.i.Y(k,1)
h.d=i+j
i=g.x2
i===$&&C.a()
i.d+=j
if(m!=null)m.d=m.d+g.b.a*k
o=l}if(o<n){j=g.to
j===$&&C.a()
i=j.d
h=g.y
h===$&&C.a()
j.d=i+h
i=g.x1
i===$&&C.a()
j=h>>>1
i.d=i.d+j
i=g.x2
i===$&&C.a()
i.d+=j
if(m!=null)m.d+=h
m=g.z
m===$&&C.a()
g.aZt(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.pU(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.pU(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.pU(s,v,q,8*m)}return!0},
aZt(d,e,f,g){if(f<=0||g<=0)return!1
this.aLR(e,f,g)
this.aLQ(e,f,g)
return!0},
UY(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Om(d,e,f,g){var x=19077*d
g.m(0,0,this.UY(x+26149*f+-3644112))
g.m(0,1,this.UY(x-6419*e-13320*f+2229552))
g.m(0,2,this.UY(x+33050*e+-4527440))},
O6(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.blK(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.L(a7.a,a7.d),J.L(a8.a,a8.d)),a3=d.$2(J.L(a9.a,a9.d),J.L(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Om(J.L(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.L(a6.a,a6.d)
b2.toString
f.Om(w,a4&255,a4>>>16,b2)
b2.m(0,3,255)}for(v=1;v<=a1;++v,a3=t,a2=u){u=d.$2(J.L(a7.a,a7.d+v),J.L(a8.a,a8.d+v))
t=d.$2(J.L(a9.a,a9.d+v),J.L(b0.a,b0.d+v))
s=a2+u+a3+t+524296
r=D.i.Y(s+2*(u+a3),3)
q=D.i.Y(s+2*(a2+t),3)
a4=D.i.Y(r+a2,1)
p=D.i.Y(q+u,1)
w=2*v
o=w-1
n=J.L(a5.a,a5.d+o)
m=a4&255
l=a4>>>16
k=o*4
j=A.cC(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.cz(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cz(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cz(j.a,j.d+2,h)
J.cz(j.a,j.d+3,255)
n=J.L(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cC(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cz(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cz(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cz(i.a,i.d+2,h)
J.cz(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.L(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cC(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cz(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cz(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cz(k.a,k.d+2,h)
J.cz(k.a,k.d+3,255)
w=J.L(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cC(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cz(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cz(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cz(j.a,j.d+2,h)
J.cz(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.L(a5.a,a5.d+a0)
o=a0*4
n=A.cC(b1,e,o)
f.Om(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.L(a6.a,a6.d+a0)
b2.toString
o=A.cC(b2,e,o)
f.Om(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aLQ(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cC(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.L(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dS(s,u,null);(q==null?new A.f9():q).saI(0,r)}x.d=x.d+o.a}},
aLR(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.d8(J.dO(l.d.gan(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cC(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cC(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cC(h,k,0)
u=d+f
t=D.i.Y(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cC(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cC(j,k,0)
if(d===0){l.O6(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.O6(j,x,r,q,w,v,A.cC(i,k,-s),i,e)
p=f+1}r.a=w.a
q.a=v.a
for(j=2*s,h=-s,o=d;o+=2,o<u;){r.d=w.d
q.d=v.d
n=w.d
m=l.R8
m.toString
w.d=n+m
v.d+=m
i.d+=j
m=x.d
n=l.p4
n.toString
x.d=m+2*n
l.O6(A.cC(x,k,-n),x,r,q,w,v,A.cC(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xf(0,e,x)
l.rx.xf(0,t,w)
l.ry.xf(0,t,v);--p}else if((u&1)===0)l.O6(x,k,w,v,w,v,A.cC(i,k,s),k,e)
return p},
aKa(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ar=new Uint8Array(n)
x=o.a7
w=new A.bmq(x,m,l)
v=x.cr()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge0())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.aub(B.nI,C.c([],y.J))
t.a=m
t.b=l
n=C.c([],y.A)
u=C.c([],y.F)
s=new Uint32Array(2)
r=new A.atP(x,s)
s=r.d=J.dO(D.cs.gan(s),0,null)
q=x.cr()
s.$flags&2&&C.I(s)
s[0]=q
q=x.cr()
s.$flags&2&&C.I(s)
s[1]=q
q=x.cr()
s.$flags&2&&C.I(s)
s[2]=q
q=x.cr()
s.$flags&2&&C.I(s)
s[3]=q
q=x.cr()
s.$flags&2&&C.I(s)
s[4]=q
q=x.cr()
s.$flags&2&&C.I(s)
s[5]=q
q=x.cr()
s.$flags&2&&C.I(s)
s[6]=q
x=x.cr()
s.$flags&2&&C.I(s)
s[7]=x
u=new A.akt(r,t,n,u)
u.db=m
w.x=u
u.Fs(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a5R&&n.aU7()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.oU(D.V.gan(x),0,null)}else{w.y=!1
w.x.a6B()}}else w.r=1
o.a4=w}n=o.a4
n===$&&C.a()
if(!n.w){x=o.ar
x===$&&C.a()
if(!n.HL(0,d,e,x))return null}n=o.ar
n===$&&C.a()
return A.d8(n,!1,null,d*m)},
aYj(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bP
a3===$&&C.a()
w=a3[a1.y1]
v=A.d8(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bfG(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.d8(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.W5(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b3S(t,v)
else{q=D.i.Y(J.L(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cz(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.W5(a5,o,i+(m&1),x.a,n,v)
i=r>n?1:0
m=m>>>1|i<<7
a3=J.L(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=h<<2|a3
v.d+=16}m=m>>>4
l=l>>>1|i<<7
k=(k<<8|h)>>>0}f=l>>>4
for(e=m,d=0,a0=0;a0<4;a0+=2){a3=4+a0
m=D.i.ic(a4.a,a3)
l=D.i.ic(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.W5(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.L(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.ec(h,4*a0))>>>0
e=(e|D.i.ec(m<<4>>>0,a0))>>>0
f=(f|D.i.ec(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
b3S(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
for(x=0;x<4;++x){w=12+x
v=J.L(d.a,d.d+x)+J.L(d.a,d.d+w)
u=4+x
t=8+x
s=J.L(d.a,d.d+u)+J.L(d.a,d.d+t)
r=J.L(d.a,d.d+u)-J.L(d.a,d.d+t)
q=J.L(d.a,d.d+x)-J.L(d.a,d.d+w)
n[x]=v+s
n[t]=v-s
n[u]=q+r
n[w]=q-r}for(p=0,x=0;x<4;++x){w=x*4
o=n[w]+3
u=n[3+w]
v=o+u
t=n[1+w]
w=n[2+w]
s=t+w
r=t-w
q=o-u
u=D.i.Y(v+s,3)
J.cz(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cz(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cz(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cz(e.a,e.d+(p+48),u)
p+=64}},
aNC(d,e){var x,w,v,u,t,s
if(d.hQ(e[3])===0)x=d.hQ(e[4])===0?2:3+d.hQ(e[5])
else if(d.hQ(e[6])===0)x=d.hQ(e[7])===0?5+d.hQ(159):7+2*d.hQ(165)+d.hQ(145)
else{w=d.hQ(e[8])
v=2*w+d.hQ(e[9+w])
u=B.b17[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hQ(u[s])
x+=3+D.i.ec(8,v)}return x},
W5(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hQ(p[0])===0)return h
for(;d.hQ(p[1])===0;){++h
p=e[B.QL[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.QL[x]].a
if(d.hQ(p[2])===0){p=w[1]
v=1}else{v=this.aNC(d,p)
p=w[2]}u=B.b9A[h]
t=d.b
t===$&&C.a()
s=d.a6W(D.i.Y(t,1))
t=d.b
r=B.Q2[t]
d.b=B.PZ[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cz(i.a,i.d+u,t*q)}return 16},
aYf(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bP
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hQ(145)===0
x.b=n
if(!n){if(o.c.hQ(156)!==0)w=o.c.hQ(128)!==0?1:3
else w=o.c.hQ(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.V.j3(l,m,m+4,w)
D.V.j3(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.b9L[l[j]][w]
q=B.OO[o.c.hQ(r[0])]
for(;q>0;)q=B.OO[2*q+o.c.hQ(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.V.ea(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hQ(142)===0)n=0
else if(o.c.hQ(114)===0)n=2
else n=o.c.hQ(183)!==0?1:3
x.d=n}}
A.a3F.prototype={
fu(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.ev(this.hQ(128),w))>>>0
return x},
Ez(d){var x=this.fu(d)
return this.fu(1)===1?-x:x},
hQ(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a6W(D.i.Y(v*d,8))
if(w.b<=126)w.b1F()
return x},
a6W(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.cr()
r=s.c
r===$&&C.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.cr()
x=s.c
x===$&&C.a()
s.c=(r|x<<8)>>>0
x=s.d+8
s.d=x
r=x}else if(!s.e){x=s.c
x===$&&C.a()
s.c=x<<8>>>0
r+=8
s.d=r
s.e=!0}t=r}}else t=r
r=s.c
r===$&&C.a()
if(D.i.mP(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.ev(w,t)
return 1}else{s.b=d
return 0}},
b1F(){var x,w=this,v=w.b
v===$&&C.a()
x=B.Q2[v]
w.b=B.PZ[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bly.prototype={
a4K(d,e,f){var x,w=A.cC(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.acW(w,e,f))this.LX(w,e)}},
a4J(d,e,f){var x,w=A.cC(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.acW(w,1,f))this.LX(w,1)}},
ay3(d,e,f){var x,w,v=A.cC(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a4K(v,e,f)}},
ay2(d,e,f){var x,w=A.cC(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a4J(w,e,f)}},
bku(d,e,f,g,h){var x,w,v=A.cC(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Be(v,e,1,16,f,g,h)}},
bcq(d,e,f,g,h){var x,w=A.cC(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Be(w,1,e,16,f,g,h)}},
Bf(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cC(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.acX(h,e,a0,a1))if(this.abG(h,e,a2))this.LX(h,e)
else{s=J.L(h.a,h.d+x)
r=J.L(h.a,h.d+w)
q=J.L(h.a,h.d+v)
p=J.L(h.a,h.d)
o=J.L(h.a,h.d+e)
n=J.L(h.a,h.d+u)
m=$.csO()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.pX()[255+s+i]
J.cz(h.a,h.d+x,m)
m=$.pX()[255+r+j]
J.cz(h.a,h.d+w,m)
m=$.pX()[255+q+k]
J.cz(h.a,h.d+v,m)
m=$.pX()[255+p-k]
J.cz(h.a,h.d,m)
m=$.pX()[255+o-j]
J.cz(h.a,h.d+e,m)
m=$.pX()[255+n-i]
J.cz(h.a,h.d+u,m)}h.d+=f}},
Be(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cC(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.acX(k,e,h,i))if(this.abG(k,e,j))this.LX(k,e)
else{u=J.L(k.a,k.d+x)
t=J.L(k.a,k.d+w)
s=J.L(k.a,k.d)
r=J.L(k.a,k.d+e)
q=3*(s-t)
p=$.csP()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.pX()[255+u+l]
J.cz(k.a,k.d+x,o)
o=$.pX()[255+t+m]
J.cz(k.a,k.d+w,o)
o=$.pX()[255+s-n]
J.cz(k.a,k.d,o)
o=$.pX()[255+r-l]
J.cz(k.a,k.d+e,o)}k.d+=f}},
LX(d,e){var x=J.L(d.a,d.d+-2*e),w=-e,v=J.L(d.a,d.d+w),u=J.L(d.a,d.d),t=J.L(d.a,d.d+e),s=3*(u-v)+$.csO()[1020+x-t],r=$.csP(),q=r[112+D.i.jZ(D.i.Y(s+4,3),32)],p=r[112+D.i.jZ(D.i.Y(s+3,3),32)]
d.m(0,w,$.pX()[255+v+p])
d.m(0,0,$.pX()[255+u-q])},
abG(d,e,f){var x=J.L(d.a,d.d+-2*e),w=J.L(d.a,d.d+-e),v=J.L(d.a,d.d),u=J.L(d.a,d.d+e),t=$.aMf()
return t[255+x-w]>f||t[255+u-v]>f},
acW(d,e,f){var x=J.L(d.a,d.d+-2*e),w=J.L(d.a,d.d+-e),v=J.L(d.a,d.d),u=J.L(d.a,d.d+e)
return 2*$.aMf()[255+w-v]+$.csN()[255+x-u]<=f},
acX(d,e,f,g){var x=J.L(d.a,d.d+-4*e),w=J.L(d.a,d.d+-3*e),v=J.L(d.a,d.d+-2*e),u=J.L(d.a,d.d+-e),t=J.L(d.a,d.d),s=J.L(d.a,d.d+e),r=J.L(d.a,d.d+2*e),q=J.L(d.a,d.d+3*e),p=$.aMf(),o=255+v
if(2*p[255+u-t]+$.csN()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tF(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
for(x=0,w=0,v=0;v<4;++v){u=x+8
t=J.L(d.a,d.d+x)+J.L(d.a,d.d+u)
s=J.L(d.a,d.d+x)-J.L(d.a,d.d+u)
u=x+4
r=D.i.Y(J.L(d.a,d.d+u)*35468,16)
q=x+12
p=D.i.Y(J.L(d.a,d.d+q)*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.Y(J.L(d.a,d.d+u)*85627,16)
q=D.i.Y(J.L(d.a,d.d+q)*35468,16)
n=(u&2147483647)-((u&2147483648)>>>0)+((q&2147483647)-((q&2147483648)>>>0))
m=w+1
j[w]=t+n
w=m+1
j[m]=s+o
m=w+1
j[w]=s-o
w=m+1
j[m]=t-n;++x}for(l=0,w=0,v=0;v<4;++v){k=j[w]+4
u=j[w+8]
t=k+u
s=k-u
u=j[w+4]
r=D.i.Y(u*35468,16)
q=j[w+12]
p=D.i.Y(q*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.Y(u*85627,16)
q=D.i.Y(q*35468,16)
n=(u&2147483647)-((u&2147483648)>>>0)+((q&2147483647)-((q&2147483648)>>>0))
A.DN(e,l,0,0,t+n)
A.DN(e,l,1,0,s+o)
A.DN(e,l,2,0,s-o)
A.DN(e,l,3,0,t-n);++w
l+=32}},
bka(d,e,f,g){this.tF(e,f)
if(g)this.tF(A.cC(e,null,16),A.cC(f,null,4))},
JQ(d,e){var x,w,v=J.L(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.DN(e,0,w,x,v)},
aqu(d,e){var x=this,w=null
if(J.L(d.a,d.d)!==0)x.JQ(d,e)
if(J.L(d.a,d.d+16)!==0)x.JQ(A.cC(d,w,16),A.cC(e,w,4))
if(J.L(d.a,d.d+32)!==0)x.JQ(A.cC(d,w,32),A.cC(e,w,128))
if(J.L(d.a,d.d+48)!==0)x.JQ(A.cC(d,w,48),A.cC(e,w,132))}}
A.blD.prototype={}
A.blH.prototype={}
A.blJ.prototype={}
A.a3E.prototype={}
A.blI.prototype={}
A.blz.prototype={}
A.KE.prototype={}
A.atR.prototype={}
A.atT.prototype={}
A.atS.prototype={}
A.atU.prototype={}
A.a3G.prototype={
HM(){var x,w=this.b
if(w.iD(8)!==47)return!1
x=this.c
x.f=B.ud
x.a=w.iD(14)+1
x.b=w.iD(14)+1
x.d=w.iD(1)!==0
if(w.iD(3)!==0)return!1
return!0},
n0(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.HM())return r
x=s.c
s.Fs(x.a,x.b,!0)
s.a6B()
w=x.a
s.d=A.i6(r,r,B.aJ,0,B.bP,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Vl(w,v,u,u,s.gaZj()))return r
x=x.w
if(x.length!==0){t=A.d8(new C.cc(x),!1,r,0)
x=s.d
x.toString
x.e=A.cuD(t)}return s.d},
a6B(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dO(D.cs.gan(x),0,null)
w.cx=v
return!0},
b_f(d){var x,w,v,u=this,t=u.b,s=t.iD(2),r=u.ay,q=D.i.ec(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.atQ(B.a5Q)
u.ax.push(x)
r=B.bg0[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iD(3)+2
x.e=t
x.d=u.Fs(A.DO(x.b,t),A.DO(x.c,x.e),!1)
break
case 3:w=t.iD(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.DO(x.b,v)
x.e=v
x.d=u.Fs(w,1,!1)
u.aM8(w,x)
break
case 2:break
default:throw C.t(A.cl("Invalid WebP transform type: "+s))}return!0},
Fs(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iD(1)!==0;){t=C.c([u,v],w)
if(!p.b_f(t))throw C.t(A.cl("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iD(1)!==0){s=x.iD(4)
if(!(s>=1&&s<=11))throw C.t(A.cl("Invalid Color Cache"))}else s=0
if(!p.b_3(u,v,s,f))throw C.t(A.cl("Invalid Huffman Codes"))
if(s>0){x=D.i.ec(1,s)
p.r=x
p.w=new A.blE(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.DO(u,r)
p.x=r===0?4294967295:D.i.ec(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Vl(q,u,v,v,null))throw C.t(A.cl("Failed to decode image data."))
p.e=0
return q},
Vl(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fV(a1,a9),a3=D.i.ah(a1,a9),a4=a0.aab(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
a1=a0.r
x=280+a1
w=a1>0?a0.w:null
v=a0.x
a1=a8.$flags|0
u=a0.b
t=b2!=null
s=a5
while(!0){r=u.b
q=r.c
if(!(!(r.d>=q&&u.a>=64)&&a5<a7))break
if((a3&v)>>>0===0){p=a0.FN(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.yN()
r=a4.a
o=r[0].xq(u)
n=0
if(o<256){m=r[1].xq(u)
if(u.a>=32)u.yN()
l=A.cNY(r[2].xq(u),o,m,r[3].xq(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Mg(o-256)
g=r[4].xq(u)
if(u.a>=32)u.yN()
f=a0.adP(a9,a0.Mg(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.FN(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fN(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.I(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.I(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aU7(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aMe(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a6J(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.d8(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.L(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aJP(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fV(n,d),l=D.i.ah(n,d),k=o.aab(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.FN(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.yN()
x=k.a
v=x[0].xq(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.VL(m)
l=0}}else if(v<280){u=o.Mg(v-256)
t=x[4].xq(n)
if(n.a>=32)n.yN()
s=o.adP(d,o.Mg(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.VL(m)}if(j<h&&(l&g)>>>0!==0){w=o.FN(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.VL(m)
o.e=j
return!0},
VL(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.d8(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.d8(t,!1,null,r*w)
u.ax[0].b7y(w,w+s,x,v)}u.f=d},
aZk(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a6J(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jM(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a6J(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cs.ea(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.beu(q,p,x,w,x,o)}},
b_3(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iD(1)!==0){x=l.b.iD(3)+2
w=A.DO(d,x)
v=A.DO(e,x)
u=w*v
t=l.Fs(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.k2(k,y.f)
for(p=0;p<k;++p)q[p]=A.cYS()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b5u[n]
if(n===0&&o)m+=D.i.ec(1,f)
if(!l.b_1(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b_1(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iD(1)!==0){x=y.t
w=C.c([0,0],x)
v=C.c([0,0],x)
u=C.c([0,0],x)
t=o.iD(1)+1
w[0]=o.iD(o.iD(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iD(8)
v[1]=1
u[1]=x}s=e.b6T(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iD(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.b9_[p]]=o.iD(3)
s=this.b_2(r,d,u)
if(s)s=e.aji(u,d)}return s},
b_2(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cEt()
if(!j.aji(d,19))return!1
x=this.b
if(x.iD(1)!==0){w=2+x.iD(2+2*x.iD(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.yN()
r=j.xq(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aF3[p]
n=B.aKJ[p]
m=x.iD(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Mg(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ec(2+(d&1),x)+this.b.iD(x)+1},
adP(d,e){var x,w
if(e>120)return e-120
else{x=B.b5R[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aM8(d,e){var x,w,v,u,t,s,r=D.i.ec(1,D.i.ic(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dO(D.cs.gan(p),0,null)
w=J.dO(D.cs.gan(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
FN(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
aab(d,e){var x=this,w=x.FN(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.akt.prototype={
bbF(d){return this.aMe(d)}}
A.atP.prototype={
apj(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fN(x[0],v)+((x[1]&B.ym[v])>>>0)*(B.ym[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fN(x[1],v-32)}return w},
iD(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.apj()
x=B.ym[d]
w.a+=d
w.yN()
return(v&x)>>>0}else throw C.t(A.cl("Not enough data in input."))},
yN(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.L(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.blE.prototype={}
A.KF.prototype={
P(){return"VP8LImageTransformType."+this.b}}
A.atQ.prototype={
beu(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b63(h,i,i+(e-d)*s)
break
case 0:t.bhU(d,e,h,i)
if(e!==t.c){x=i-s
D.cs.ea(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.b7z(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.DO(s,t.e)
u=i+w*s-v
D.cs.ea(h,u,u+v,f,i)
t.ajX(d,e,f,u,h,i)}else t.ajX(d,e,f,g,h,i)
break}},
b7y(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ic(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ec(1,r)-1
w=D.i.ec(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.L(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cz(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.L(f.a,f.d);++f.d
r=o[s]
J.cz(g.a,g.d,r>>>8&255);++g.d}},
ajX(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ic(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ec(1,p)-1
w=D.i.ec(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.ic(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
b7z(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ec(1,e)-1,a0=A.DO(f,e),a1=D.i.Y(a2,g.e)*a0
for(e=a4.$flags|0,x=a2;x<a3;){w=new Uint8Array(3)
for(v=a1,u=0;u<f;++u){if((u&d)>>>0===0){t=v+1
s=g.d[v]
w[0]=s&255
w[1]=s>>>8&255
w[2]=s>>>16&255
v=t}s=a5+u
r=a4[s]
q=r>>>8&255
p=w[0]
o=$.oT()
o.$flags&2&&C.I(o)
o[0]=p
p=$.pZ()
n=p[0]
o[0]=q
m=p[0]
l=$.aMh()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.csS()
j=(r>>>16&255)+(k[0]>>>5)>>>0&255
o[0]=w[1]
n=p[0]
o[0]=q
l[0]=n*p[0]
i=k[0]
o[0]=w[2]
n=p[0]
o[0]=j
l[0]=n*p[0]
h=k[0]
e&2&&C.I(a4)
a4[s]=(r&4278255360|j<<16|((r&255)+(i>>>5)>>>0)+(h>>>5)>>>0&255)>>>0}a5+=f;++x
if((x&d)>>>0===0)a1+=a0}},
bhU(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.blF(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.blF(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ec(1,w)-1
u=A.DO(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.blF(f,g,f[g-n])
r=t+1
q=$.cJ0[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cJ0[o.d[r]>>>8&15]
r=p}w=g+x
A.blF(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b63(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bmq.prototype={
ge0(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
HL(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge0())return!1
x=B.bgP[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.V.ea(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aJP(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Vl(s,t.a,t.b,w,u.gbbE())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aKB(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aKB(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a3O.prototype={
aF9(d,e){var x=this,w=d.cr()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.aku.prototype={}
A.ajI.prototype={
Zk(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.V.j3(w.a,0,128,255)
return!0},
aji(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.Zk(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Ut(w,0,0)}u=new Int32Array(e)
if(!s.aTj(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Ut(v,u[v],t))return!1}return s.f===s.e},
b6T(d,e,f,g,h){var x,w,v,u=this
if(!u.Zk(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Ut(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xq(d){var x,w,v=this,u=d.apj(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.acZ(x))
d.a=t
return v.d[x<<1>>>0]},
Ut(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.aeM(e,f)
for(w=D.i.ev(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.ev(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.aeM(D.i.mP(e,f-7),7)
for(w=l.c,v=w.$flags|0,p=7,o=0;n=f-1,f>0;f=n){u=l.e
if(o>=u)return!1
t=l.d
t===$&&C.a()
s=(o<<1>>>0)+1
m=t[s]
if(m<0){m=l.f
if(m===u)return!1
t.$flags&2&&C.I(t)
t[s]=m-o
l.f=m+2
t[(m<<1>>>0)+1]=-1
t[(m+1<<1>>>0)+1]=-1}else if(m===0)return!1
o+=t[s]+(D.i.mP(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.aVZ(o))l.aW_(o,0)
else if(l.acZ(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
aeM(d,e){return D.i.fN((B.S7[d&15]<<4|B.S7[D.i.Y(d,4)])>>>0,8-e)},
aW_(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
acZ(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aVZ(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aTj(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
for(x=0,w=0;x<e;++x){v=d[x]
if(v>w)w=v}if(w>15)return!1
for(x=0;x<e;++x){u=d[x]
p[u]=p[u]+1}p[0]=0
o[0]=-1
for(t=1,s=0;t<=w;++t){s=s+p[t-1]<<1>>>0
o[t]=s}for(u=f.$flags|0,x=0;x<e;++x){r=d[x]
if(r>0){q=o[r]
o[r]=q+1
u&2&&C.I(f)
f[x]=q}else{u&2&&C.I(f)
f[x]=-1}}return!0}}
A.Yg.prototype={
h(d,e){return this.a[e]}}
A.RN.prototype={
P(){return"WebPFormat."+this.b}}
A.aub.prototype={
gbZ(d){return this.a},
gbC(d){return this.b}}
A.akv.prototype={}
A.aua.prototype={
Dp(d){var x=A.d8(d,!1,null,0)
this.b=x
if(!this.aa8(x))return!1
return!0},
k0(d){var x,w=this,v=null,u=A.d8(d,!1,v,0)
w.b=u
if(!w.aa8(u))return v
u=new A.akv(B.nI,C.c([],y.J))
w.a=u
x=w.b
x.toString
if(!w.aig(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cx6(x,u).HM())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cx4(x,u).HM())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cl("Unknown format for WebP"))}},
jm(d){var x,w,v,u,t=this,s=t.b
if(s==null||t.a==null)return null
x=t.a
if(x.e){x=x.z
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
w=v.w
w===$&&C.a()
return t.a8F(s.yh(x,w),d)}w=x.f
if(w===B.ud){u=s.yh(x.ch,x.ay)
s=t.a
s.toString
return A.cx6(u,s).n0(0)}else if(w===B.Bq){u=s.yh(x.ch,x.ay)
s=t.a
s.toString
return A.cx4(u,s).n0(0)}return null},
lb(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.k0(e)==null)return o
x=p.a.e
if(!x)return p.jm(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jm(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.go1()
q=t.a
q=q==null?o:q.gdq()
if(q==null)q=B.aJ
v=A.i6(o,o,q,t.y,B.bP,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.BX(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mq(0,o)}}A.cyE(w,t,B.uY,o,o,f.a,f.b,o,o,o,o)
v.mj(w)}return v},
a8F(d,e){var x,w,v,u=null,t=C.c([],y.J),s=new A.akv(B.nI,t)
if(!this.aig(d,s))return u
if(s.f===B.nI)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.a8F(d.yh(t,x),e)}else{v=d.yh(s.ch,s.ay)
t=s.f
if(t===B.ud)return A.cx6(v,s).n0(0)
else if(t===B.Bq)return A.cx4(v,s).n0(0)}return u},
aa8(d){if(d.iF(4)!=="RIFF")return!1
d.a9()
if(d.iF(4)!=="WEBP")return!1
return!0},
aig(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iF(4)
u=d.a9()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aO7(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.Bq
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.ud
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.at(s)
o=p.gv(s)
p=p.gv(s)
s=new A.mp(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bVM
n=d.a9()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Fz(s)
d.au()
break
case"ANMF":if(!this.aN4(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iu(u)
d.d=d.d+(m.c-m.d)
m.h2()
break
case"EXIF":e.toString
e.w=d.iF(u)
break
case"XMP ":e.toString
d.iF(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.nI},
aO7(d,e){var x,w,v,u,t=d.cr()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.q0()!==0)return!1
v=d.q0()
u=d.q0()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aN4(d,e,f){var x,w=d.q0(),v=d.q0()
d.q0()
d.q0()
x=new A.aku(w*2,v*2,d.q0())
x.aF9(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b_O.prototype={
P(){return"IccProfileCompression."+this.b}}
A.Yu.prototype={
b7H(){var x,w=this
if(w.b===B.x1)return w.c
x=B.vj.alO(w.c,null)
w.c=x
w.b=B.x1
return x}}
A.aiS.prototype={
P(){return"FrameType."+this.b}}
A.nc.prototype={
gj4(){var x=this.x
return x===$?this.x=C.c([],y.g):x},
aEE(d,e,f,g){var x,w,v,u=this,t=d.gdq(),s=d.go1(),r=d.a
u.a8q(g,e,t,s,r==null?null:r.geD())
t=d.b
if(t!=null)u.b=C.k5(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.k5(t,s,s)}u.gj4().push(u)
if(!f){x=d.gj4().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mj(A.On((v===$?d.x=C.c([],t):v)[w],e,!1,g))}}},
aEC(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.k5(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.k5(s,x,x)}t.gj4().push(t)
if(!e&&d.gj4().length>1){w=d.gj4().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mj(A.BX((u===$?d.x=C.c([],s):u)[v],!1,!1))}}},
aED(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj4().push(i)
if(a6>4)throw C.t(A.cl("An Image can only have 1-4 channels."))
if(a6===3)a7=E.vp
else if(a6===4)a7=E.vo
else{x=a6===1?E.D2:E.D1
a7=x}if(a6===1)a7=E.D2
else if(a6===2)a7=E.D1
else if(a6===3){if(a7!==E.vp&&a7!==E.D0)a7=E.vp}else if(a6===4)if(a7!==E.CY&&a7!==E.vo&&a7!==E.CZ&&a7!==E.D_)a7=E.vo
i.abN(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ih(x.gan(x))
v=J.dO(e,f,null)
if(h===B.eH)b0=D.k.ho(b2*a6/8)
else if(h===B.f9){x=D.k.ho(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fa)x=D.k.ho(x/2)
else{u=E.bAS.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.goS()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.V.hi(w,r,o,C.atx(v,q,q+s))}if(a6===3&&a7===E.D0)for(x=i.a,x=x.gac(x);x.A();){n=x.gU(x)
m=n.gaz(n)
n.saz(0,n.gaM(n))
n.saM(0,m)}else{x=a6===4
if(x&&a7===E.CZ)for(x=i.a,x=x.gac(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaL()
k=n.gaM(n)
n.saz(0,n.gaI(n))
n.saL(k)
n.saM(0,l)
n.saI(0,m)}else if(x&&a7===E.D_)for(x=i.a,x=x.gac(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaL()
k=n.gaM(n)
n.saz(0,n.gaI(n))
n.saL(m)
n.saM(0,l)
n.saI(0,k)}else if(x&&a7===E.CY)for(x=i.a,x=x.gac(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaL()
k=n.gaM(n)
j=n.gaI(n)
n.saz(0,k)
n.saL(l)
n.saM(0,m)
n.saI(0,j)}}},
mj(d){var x=this
if(d==null)d=A.BX(x,!0,!0)
d.z=x.gj4().length
if(D.h.gaP(x.gj4())!==d)x.gj4().push(d)
return d},
C_(){return this.mj(null)},
abN(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Xi(f)
x=!1
if(j==null)if(l)x=w.gdq()===B.eH||w.gdq()===B.f9||w.gdq()===B.fa||w.gdq()===B.aJ||w.gdq()===B.cR
w.a8q(d,e,g,i,x?w.aJl(g,k,i):j)},
a8q(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ho(d*g/8)
w=new A.Os($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/8)
w=new A.Os($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ho(d*(g<<1>>>0)/8)
w=new A.Ou($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/4)
w=new A.Ou($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ho(d*1.5):D.k.ho(d/2)
w=new A.Ow($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/2)
w=new A.Ow($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cEL(d,e,g)
else v.a=new A.Ox(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Ot(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Ot(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.cZs(d,e,g)
break
case 6:v.a=new A.YD(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.YB(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.YC(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.cZq(d,e,g)
break
case 10:v.a=A.cZr(d,e,g)
break
case 11:v.a=new A.YA(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gbZ(0)+", "+x.gbC(0)+", "+x.gdq().b+", "+x.go1()+")"},
gbZ(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbC(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdq(){var x=this.a
x=x==null?null:x.gdq()
return x==null?B.aJ:x},
gt7(){var x=this.e
return x==null?this.e=new A.NK(C.P(y.N,y.P)):x},
awW(d,e){var x=this,w=x.b;(w==null?x.b=C.P(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gac(d){var x=this.a
return x.gac(x)},
gan(d){var x=this.a
x=x==null?null:x.gan(x)
if(x==null)x=D.V.gan(new Uint8Array(0))
return x},
h2(){var x=this.a
x=x==null?null:J.ih(x.gan(x))
return x==null?J.ih(this.gan(0)):x},
go1(){var x=this.a
x=x==null?null:x.geD()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goK(){var x=this.a
return(x==null?null:x.geD())!=null},
glG(){var x=this.a
x=x==null?null:x.glG()
return x==null?0:x},
anH(d,e){return d>=0&&e>=0&&d<this.gbZ(0)&&e<this.gbC(0)},
mM(d,e,f,g){var x=this.a
x=x==null?null:x.mM(d,e,f,g)
if(x==null)x=new A.y1(new Uint8Array(0))
return x},
dS(d,e,f){var x=this.a
x=x==null?null:x.dS(d,e,f)
return x==null?new A.f9():x},
mO(d,e){return this.dS(d,e,null)},
jL(d,e){if(d<0||d>=this.gbZ(0)||e<0||e>=this.gbC(0))return new A.f9()
return this.dS(d,e,null)},
avR(d,e,f){switch(f.a){case 0:return this.jL(D.k.I(d),D.k.I(e))
case 1:case 3:return this.avS(d,e)
case 2:return this.avQ(d,e)}},
avS(d,e){var x,w,v,u,t,s,r=this,q=D.k.I(d),p=q-(d>=0?0:1),o=p+1
q=D.k.I(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b0B(d-p,e-x)
v=r.jL(p,x)
u=w>=r.gbC(0)?v:r.jL(p,w)
t=o>=r.gbZ(0)?v:r.jL(o,x)
s=o>=r.gbZ(0)||w>=r.gbC(0)?v:r.jL(o,w)
return r.mM(q.$4(v.gaz(v),t.gaz(t),u.gaz(u),s.gaz(s)),q.$4(v.gaL(),t.gaL(),u.gaL(),s.gaL()),q.$4(v.gaM(v),t.gaM(t),u.gaM(u),s.gaM(s)),q.$4(v.gaI(v),t.gaI(t),u.gaI(u),s.gaI(s)))},
avQ(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.I(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.I(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b0A()
r=c4.jL(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jL(c7,w)
n=q?r:c4.jL(c6,w)
m=w<0
l=m||c8>=c4.gbZ(0)?r:c4.jL(c8,w)
k=c9>=c4.gbZ(0)||m?r:c4.jL(c9,w)
j=c5.$5(t,o.gaz(o),n.gaz(n),l.gaz(l),k.gaz(k))
i=c5.$5(t,o.gaL(),n.gaL(),l.gaL(),k.gaL())
h=c5.$5(t,o.gaM(o),n.gaM(n),l.gaM(l),k.gaM(k))
g=c5.$5(t,o.gaI(o),n.gaI(n),l.gaI(l),k.gaI(k))
f=q?r:c4.jL(c7,x)
e=c8>=c4.gbZ(0)?r:c4.jL(c8,x)
d=c9>=c4.gbZ(0)?r:c4.jL(c9,x)
a0=c5.$5(t,f.gaz(f),r.gaz(r),e.gaz(e),d.gaz(d))
a1=c5.$5(t,f.gaL(),r.gaL(),e.gaL(),d.gaL())
a2=c5.$5(t,f.gaM(f),r.gaM(r),e.gaM(e),d.gaM(d))
a3=c5.$5(t,f.gaI(f),r.gaI(r),e.gaI(e),d.gaI(d))
a4=!p||v>=c4.gbC(0)?r:c4.jL(c7,v)
a5=v>=c4.gbC(0)?r:c4.jL(c6,v)
a6=c8>=c4.gbZ(0)||v>=c4.gbC(0)?r:c4.jL(c8,v)
a7=c9>=c4.gbZ(0)||v>=c4.gbC(0)?r:c4.jL(c9,v)
a8=c5.$5(t,a4.gaz(a4),a5.gaz(a5),a6.gaz(a6),a7.gaz(a7))
a9=c5.$5(t,a4.gaL(),a5.gaL(),a6.gaL(),a7.gaL())
b0=c5.$5(t,a4.gaM(a4),a5.gaM(a5),a6.gaM(a6),a7.gaM(a7))
b1=c5.$5(t,a4.gaI(a4),a5.gaI(a5),a6.gaI(a6),a7.gaI(a7))
b2=!p||u>=c4.gbC(0)?r:c4.jL(c7,u)
b3=u>=c4.gbC(0)?r:c4.jL(c6,u)
b4=c8>=c4.gbZ(0)||u>=c4.gbC(0)?r:c4.jL(c8,u)
b5=c9>=c4.gbZ(0)||u>=c4.gbC(0)?r:c4.jL(c9,u)
b6=c5.$5(t,b2.gaz(b2),b3.gaz(b3),b4.gaz(b4),b5.gaz(b5))
b7=c5.$5(t,b2.gaL(),b3.gaL(),b4.gaL(),b5.gaL())
b8=c5.$5(t,b2.gaM(b2),b3.gaM(b3),b4.gaM(b4),b5.gaM(b5))
b9=c5.$5(t,b2.gaI(b2),b3.gaI(b3),b4.gaI(b4),b5.gaI(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.mM(D.k.I(c0),D.k.I(c1),D.k.I(c2),D.k.I(c3))},
tP(d,e,f){var x
if(y.C.b(f))if(f.geL(f).geD()!=null)if(this.goK()){x=this.a
if(x!=null)x.eN(d,e,f.ge_(f),0,0)
return}x=this.a
if(x!=null)x.jM(d,e,f.gaz(f),f.gaL(),f.gaM(f),f.gaI(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mq(d,e){var x=this.a
return x==null?null:x.mq(0,e)},
av(d){return this.mq(0,null)},
a_o(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdq()
if(a6==null)a6=a2.go1()
x=B.Zm.h(0,a4)
w=!1
if(a4===a2.gdq())if(a6===a2.go1()){v=a2.a
w=(v==null?a3:v.geD())==null}if(w)return A.BX(a2,!1,!1)
for(w=a2.gj4(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a7)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Xi(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.Yu(l,k,new Uint8Array(m.subarray(0,C.uS(0,a3,m.length))))}l=q.w
k=q.r
j=A.i6(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.k5(p,u,u):a3
if(s!=null)s.mj(j)
else s=j
p=j.a
i=p==null?a3:p.geD()
p=j.a
p=p==null?a3:p.geD()
h=p==null?a3:p.gdq()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.P(t,t)
f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.f9()
for(p=j.a,p=p.gac(p),e=a3,d=0;p.A();){a0=p.gU(p)
a1=A.cNY(D.k.ez(f.ghO()*255),D.k.ez(f.ghE()*255),D.k.ez(f.ghL()*255),0)
if(g.aJ(0,a1)){o=g.h(0,a1)
o.toString
a0.se_(0,o)}else{g.m(0,a1,d)
a0.se_(0,d)
e=A.pT(f,x,h,a6,e)
i.o9(d,e.gaz(e),e.gaL(),e.gaM(e));++d}f.A()}}else{f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.f9()
for(p=j.a,p=p.gac(p);p.A();){A.pT(f,x,a3,a3,p.gU(p))
f.A()}}if(a5)break}s.toString
return s},
ms(d){return this.a_o(d,!1,null)},
a_m(d){return this.a_o(null,!1,d)},
b6g(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.P(x,x)}for(x=new C.dh(d,d.r,d.e,C.G(d).i("dh<1>"));x.A();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aJl(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cR?w:256
return new A.u8(new Uint8Array(x*f),x,f)
case 4:x=d===B.cR?w:256
return new A.aov(new Uint16Array(x*f),x,f)
case 5:x=d===B.cR?w:256
return new A.a_F(new Uint32Array(x*f),x,f)
case 6:x=d===B.cR?w:256
return new A.aot(new Int8Array(x*f),x,f)
case 7:x=d===B.cR?w:256
return new A.aor(new Int16Array(x*f),x,f)
case 8:x=d===B.cR?w:256
return new A.aos(new Int32Array(x*f),x,f)
case 9:x=d===B.cR?w:256
return new A.aoo(new Uint16Array(x*f),x,f)
case 10:x=d===B.cR?w:256
return new A.aop(new Float32Array(x*f),x,f)
case 11:x=d===B.cR?w:256
return new A.aoq(new Float64Array(x*f),x,f)}}}
A.mk.prototype={
geD(){return null}}
A.Oq.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cs(w))
return new A.Oq(w,x.a,x.b,x.c)},
gdq(){return B.ha},
gan(d){return D.dt.gan(this.d)},
glG(){return 16},
goS(){return this.a*this.c*2},
gac(d){return A.cvU(this)},
o7(d,e,f,g,h){return A.uc(A.cvU(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 1},
gpQ(){return!0},
mM(d,e,f,g){var x=new Uint16Array(4),w=new A.MN(x)
x[0]=A.hf(d)
x[1]=A.hf(e)
x[2]=A.hf(f)
x[3]=A.hf(g)
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IM)||f.d!==this)f=A.cvU(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=A.hf(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hf(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hf(g)
if(x>2)v[w+2]=A.hf(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hf(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hf(g)
if(x>2){v[w+2]=A.hf(h)
if(x>3)v[w+3]=A.hf(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.Or.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cs(w))
return new A.Or(w,x.a,x.b,x.c)},
gdq(){return B.hQ},
gan(d){return D.hh.gan(this.d)},
glG(){return 32},
gac(d){return A.cvV(this)},
o7(d,e,f,g,h){return A.uc(A.cvV(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 1},
goS(){return this.a*this.c*4},
gpQ(){return!0},
mM(d,e,f,g){var x=new Float32Array(4),w=new A.MO(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IN)||f.d!==this)f=A.cvV(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.YA.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cs(w))
return new A.YA(w,x.a,x.b,x.c)},
gdq(){return B.iS},
gan(d){return D.hi.gan(this.d)},
gv(d){return this.d.byteLength},
glG(){return 64},
gac(d){return A.cvW(this)},
o7(d,e,f,g,h){return A.uc(A.cvW(this),e,f,g,h)},
gcf(){return 1},
goS(){return this.a*this.c*8},
gpQ(){return!0},
mM(d,e,f,g){var x=new Float64Array(4),w=new A.MP(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IO)||f.d!==this)f=A.cvW(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.YB.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cs(w))
return new A.YB(w,x.a,x.b,x.c)},
gdq(){return B.iU},
gan(d){return D.jo.gan(this.d)},
gac(d){return A.cvX(this)},
o7(d,e,f,g,h){return A.uc(A.cvX(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 32767},
gpQ(){return!0},
glG(){return 16},
goS(){return this.a*this.c*2},
mM(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int16Array(4),s=new A.MQ(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IP)||f.d!==this)f=A.cvX(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.YC.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cs(w))
return new A.YC(w,x.a,x.b,x.c)},
gdq(){return B.iV},
gan(d){return D.db.gan(this.d)},
glG(){return 32},
goS(){return this.a*this.c*4},
gac(d){return A.cvY(this)},
o7(d,e,f,g,h){return A.uc(A.cvY(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 2147483647},
gpQ(){return!0},
mM(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int32Array(4),s=new A.MR(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IQ)||f.d!==this)f=A.cvY(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.YD.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cs(w))
return new A.YD(w,x.a,x.b,x.c)},
gdq(){return B.iT},
gan(d){return D.jp.gan(this.d)},
goS(){return this.a*this.c},
gac(d){return A.cvZ(this)},
o7(d,e,f,g,h){return A.uc(A.cvZ(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 127},
gpQ(){return!0},
glG(){return 8},
mM(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int8Array(4),s=new A.MS(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IR)||f.d!==this)f=A.cvZ(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.Os.prototype={
bkV(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
ps(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cs(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Os(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.eH},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gpQ(){return!1},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
glG(){return 1},
gac(d){return A.a01(this)},
o7(d,e,f,g,h){return A.uc(A.a01(this),e,f,g,h)},
mM(d,e,f,g){var x=new A.MU(4,0)
x.hG(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IS)||f.f!==this)f=A.a01(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a01(w):x).fU(0,d,e)
w.r.jR(0,f)},
eN(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a01(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a01(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
goS(){return this.e},
geD(){return this.f}}
A.Ot.prototype={
ps(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cs(v))
x=w.e
x=x==null?null:x.e6(0)
return new A.Ot(v,x,w.a,w.b,w.c)},
gdq(){return B.cR},
gan(d){return D.dt.gan(this.d)},
glG(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
goS(){return this.a*this.c*2},
gac(d){return A.cw_(this)},
o7(d,e,f,g,h){return A.uc(A.cw_(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpQ(){return!0},
mM(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint16Array(4),s=new A.MV(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IT)||f.d!==this)f=A.cw_(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
geD(){return this.e}}
A.Ou.prototype={
bkW(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
ps(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cs(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Ou(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.f9},
glG(){return 2},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
gac(d){return A.a02(this)},
o7(d,e,f,g,h){return A.uc(A.a02(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gpQ(){return!1},
mM(d,e,f,g){var x=new A.MW(4,0)
x.hG(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IU)||f.f!==this)f=A.a02(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a02(w):x).fU(0,d,e)
w.r.jS(0,f)},
eN(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a02(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a02(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
goS(){return this.e},
geD(){return this.f}}
A.Ov.prototype={
ps(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cs(w))
return new A.Ov(w,x.a,x.b,x.c)},
gdq(){return B.hR},
gan(d){return D.cs.gan(this.d)},
goS(){return this.a*this.c*4},
glG(){return 32},
gcf(){return 4294967295},
gac(d){return A.cw0(this)},
o7(d,e,f,g,h){return A.uc(A.cw0(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpQ(){return!0},
mM(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint32Array(4),s=new A.MX(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IV)||f.d!==this)f=A.cw0(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.Ow.prototype={
bkX(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
ps(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cs(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Ow(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.fa},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
gac(d){return A.a03(this)},
o7(d,e,f,g,h){return A.uc(A.a03(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gpQ(){return!1},
glG(){return 4},
mM(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new A.MY(4,new Uint8Array(2))
t.hG(x,w,v,u)
x=t
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IW)||f.e!==this)f=A.a03(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a03(w):x).fU(0,d,e)
w.r.jT(0,f)},
eN(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a03(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a03(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
goS(){return this.e},
geD(){return this.f}}
A.Ox.prototype={
ps(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cs(v))
x=w.e
x=x==null?null:x.e6(0)
return new A.Ox(v,x,w.a,w.b,w.c)},
gdq(){return B.aJ},
gan(d){return D.V.gan(this.d)},
goS(){return this.a*this.c},
glG(){return 8},
gac(d){return A.bai(this)},
o7(d,e,f,g,h){return A.uc(A.bai(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gpQ(){return!1},
mM(d,e,f,g){var x=A.cVq(D.k.I(D.k.aB(d,0,255)),D.k.I(D.k.aB(e,0,255)),D.k.I(D.k.aB(f,0,255)),D.k.I(D.k.aB(g,0,255)))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IX)||f.d!==this)f=A.bai(this)
f.fU(0,d,e)
return f},
mO(d,e){return this.dS(d,e,null)},
lv(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eN(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.pT(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.aB(C.cb(k.gaz(k)),0,255)
j=m.d
D.V.j3(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.aB(C.cb(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cb(k.gaL()),0,255)
v=J.cB7(D.V.gan(m.d),0,null)
D.dt.j3(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.aB(C.cb(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cb(k.gaL()),0,255)
u=j?0:D.i.aB(C.cb(k.gaM(k)),0,255)
t=j?0:D.i.aB(C.cb(k.gaI(k)),0,255)
s=J.oU(D.V.gan(m.d),0,null)
D.cs.j3(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.aB(C.cb(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cb(k.gaL()),0,255)
u=j?0:D.i.aB(C.cb(k.gaM(k)),0,255)
for(r=A.bai(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.A();){if(q){o=r.c
n=D.k.I(D.i.aB(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saL(w)
r.saM(0,u)}}},
geD(){return this.e}}
A.akw.prototype={
P(){return"Interpolation."+this.b}}
A.b98.prototype={}
A.aoo.prototype={
e6(d){return new A.aoo(new Uint16Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.dt.gan(this.c)},
gdq(){return B.ha},
gcf(){return 1},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hf(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hf(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hf(f)
if(v>2)x[d+2]=A.hf(g)}},
o6(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
m5(d){var x=this.c[d*this.b],w=$.i4
return(w!=null?w:A.iX())[x]},
m3(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.i4
return(x!=null?x:A.iX())[w]},
m2(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.i4
return(x!=null?x:A.iX())[w]},
nj(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.i4
return(x!=null?x:A.iX())[w]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.aop.prototype={
e6(d){return new A.aop(new Float32Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.hh.gan(this.c)},
gdq(){return B.hQ},
gcf(){return 1},
eI(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o9(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.aoq.prototype={
e6(d){return new A.aoq(new Float64Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.hi.gan(this.c)},
gdq(){return B.iS},
gcf(){return 1},
eI(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o9(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.aor.prototype={
e6(d){return new A.aor(new Int16Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.jo.gan(this.c)},
gdq(){return B.iU},
gcf(){return 32767},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.aos.prototype={
e6(d){return new A.aos(new Int32Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.db.gan(this.c)},
gdq(){return B.iV},
gcf(){return 2147483647},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.aot.prototype={
e6(d){return new A.aot(new Int8Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.jp.gan(this.c)},
gdq(){return B.iT},
gcf(){return 127},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.aov.prototype={
e6(d){return new A.aov(new Uint16Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.dt.gan(this.c)},
gdq(){return B.cR},
gcf(){return 65535},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.a_F.prototype={
e6(d){return new A.a_F(new Uint32Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.cs.gan(this.c)},
gdq(){return B.hR},
gcf(){return 4294967295},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){return this.c[d*this.b]},
m3(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m2(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.u8.prototype={
e6(d){return A.cGq(this)},
gan(d){return D.V.gan(this.c)},
gdq(){return B.aJ},
gcf(){return 255},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
KJ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.I(f)
if(v>2){x[d+2]=D.i.I(g)
if(v>3)x[d+3]=D.i.I(h)}}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m5(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
m3(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
m2(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nj(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rq(d,e){return this.eI(0,d,0,e)},
rp(d,e){return this.eI(0,d,1,e)},
ro(d,e){return this.eI(0,d,2,e)},
rn(d,e){return this.eI(0,d,3,e)}}
A.IM.prototype={
e6(d){var x=this
return new A.IM(x.a,x.b,x.c,x.d)},
gdq(){return B.ha},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 1},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hf(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hf(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hf(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hf(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.i4
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saI(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaL()
u=u.d
w=this.c
v=A.hf(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghE(){return this.gaL()/1},
shE(d){this.saL(d)},
ghL(){return this.gaM(0)/1},
shL(d){this.saM(0,d)},
ghS(){return this.gaI(0)/1},
shS(d){this.saI(0,d)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
if(x.d.c>0){x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))}},
jN(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hf(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hf(e)
if(t>2)u[v.c+2]=A.hf(f)}}},
hG(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hf(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hf(e)
if(t>2){u[v.c+2]=A.hf(f)
if(t>3)u[v.c+3]=A.hf(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IM){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IN.prototype={
e6(d){var x=this
return new A.IN(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 1},
gdq(){return B.hQ},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+e]=f}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x]=e}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+2]=e}},
gaI(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saI(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghE(){return this.gaL()/1},
shE(d){this.saL(d)},
ghL(){return this.gaM(0)/1},
shL(d){this.saM(0,d)},
ghS(){return this.gaI(0)/1},
shS(d){this.saI(0,d)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hG(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IN){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IO.prototype={
e6(d){var x=this
return new A.IO(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 1},
gdq(){return B.iS},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+e]=f}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x]=e}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+2]=e}},
gaI(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saI(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghE(){return this.gaL()/1},
shE(d){this.saL(d)},
ghL(){return this.gaM(0)/1},
shL(d){this.saM(0,d)},
ghS(){return this.gaI(0)/1},
shS(d){this.saI(0,d)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hG(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IO){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IP.prototype={
e6(d){var x=this
return new A.IP(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 32767},
gdq(){return B.iU},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saI(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/32767},
shO(d){this.saz(0,d*32767)},
ghE(){return this.gaL()/32767},
shE(d){this.saL(d*32767)},
ghL(){return this.gaM(0)/32767},
shL(d){this.saM(0,d*32767)},
ghS(){return this.gaI(0)/32767},
shS(d){this.saI(0,d*32767)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IP){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IQ.prototype={
e6(d){var x=this
return new A.IQ(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 2147483647},
gdq(){return B.iV},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saI(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/2147483647},
shO(d){this.saz(0,d*2147483647)},
ghE(){return this.gaL()/2147483647},
shE(d){this.saL(d*2147483647)},
ghL(){return this.gaM(0)/2147483647},
shL(d){this.saM(0,d*2147483647)},
ghS(){return this.gaI(0)/2147483647},
shS(d){this.saI(0,d*2147483647)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IQ){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IR.prototype={
e6(d){var x=this
return new A.IR(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 127},
gdq(){return B.iT},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saI(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/127},
shO(d){this.saz(0,d*127)},
ghE(){return this.gaL()/127},
shE(d){this.saL(d*127)},
ghL(){return this.gaM(0)/127},
shL(d){this.saM(0,d*127)},
ghS(){return this.gaI(0)/127},
shS(d){this.saI(0,d*127)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IR){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.bah.prototype={
A(){var x=this,w=x.a
if(w.gi7(w)+1>x.d){w.fU(0,x.b,w.giq(w)+1)
return w.giq(w)<=x.e}return w.A()},
gU(d){return this.a}}
A.IS.prototype={
e6(d){var x=this
return new A.IS(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcf(){return this.f.gcf()},
gdq(){return B.eH},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.f
w=f*x.e
v.e=w
x=e*x.c
v.c=w+D.i.Y(x,3)
v.d=x&7},
gU(d){return this},
A(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0;++w.c
w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+D.i.Y(v,3)}v=w.c
u=u.d
u===$&&C.a()
return v<u.byteLength},
Xx(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fN(x[w],v)&1},
oi(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Xx(0,d):0
else x=w.o6(0,this.Xx(0,0),d)
return x},
jR(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,1)
s=B.b7k[w]
v=D.i.ev(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oi(e)},
m(d,e,f){return this.jR(e,f)},
ge_(d){return this.Xx(0,0)},
se_(d,e){this.jR(0,e)},
gaz(d){return this.oi(0)},
saz(d,e){this.jR(0,e)},
gaL(){return this.oi(1)},
saL(d){this.jR(1,d)},
gaM(d){return this.oi(2)},
saM(d,e){this.jR(2,e)},
gaI(d){return this.oi(3)},
saI(d,e){this.jR(3,e)},
ghO(){return this.oi(0)/this.f.gcf()},
shO(d){this.jR(0,d*this.f.gcf())},
ghE(){return this.oi(1)/this.f.gcf()},
shE(d){this.jR(1,d*this.f.gcf())},
ghL(){return this.oi(2)/this.f.gcf()},
shL(d){this.jR(2,d*this.f.gcf())},
ghS(){return this.oi(3)/this.f.gcf()},
shS(d){this.jR(3,d*this.f.gcf())},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.jR(0,e.gaz(e))
x.jR(1,e.gaL())
x.jR(2,e.gaM(e))
x.jR(3,e.gaI(e))},
jN(d,e,f){var x=this,w=x.f.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2)x.jR(2,f)}}},
hG(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2){x.jR(2,f)
if(w>3)x.jR(3,g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IS){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.at(e)
if(x.gv(e)!==v)return!1
if(u.oi(0)!==x.h(e,0))return!1
if(v>1){if(u.oi(1)!==x.h(e,1))return!1
if(v>2){if(u.oi(2)!==x.h(e,2))return!1
if(v>3)if(u.oi(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.f}}
A.IT.prototype={
e6(d){var x=this
return new A.IT(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcf(){return this.d.gcf()},
gdq(){return B.cR},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
c_(d,e){var x=this.d,w=x.e
if(w!=null)x=w.o6(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c_(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.m5(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.m3(x.d[this.c])
return x},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.m2(x.d[this.c])
return x},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nj(x.d[this.c])
return x},
saI(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/this.d.gcf()},
shO(d){this.saz(0,d*this.d.gcf())},
ghE(){return this.gaL()/this.d.gcf()},
shE(d){this.saL(d*this.d.gcf())},
ghL(){return this.gaM(0)/this.d.gcf()},
shL(d){this.saM(0,d*this.d.gcf())},
ghS(){return this.gaI(0)/this.d.gcf()},
shS(d){this.saI(0,d*this.d.gcf())},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IT){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.at(e)
if(x.gv(e)!==v)return!1
if(u.c_(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c_(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c_(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c_(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IU.prototype={
e6(d){var x=this
return new A.IU(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcf(){return this.f.gcf()},
gdq(){return B.f9},
gaje(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gaje()
w=f*u.f.e
u.e=w
v=e*x
u.c=w+D.i.Y(v,3)
u.d=v&7},
gU(d){return this},
A(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0;++x.c
x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaje()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Xy(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fN(x[w],v)&3},
oj(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Xy(0,d):0
else x=w.o6(0,this.Xy(0,0),d)
return x},
jS(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,3)
s=B.aCx[D.i.Y(w,1)]
v=D.i.ev(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oj(e)},
m(d,e,f){return this.jS(e,f)},
ge_(d){return this.Xy(0,0)},
se_(d,e){this.jS(0,e)},
gaz(d){return this.oj(0)},
saz(d,e){this.jS(0,e)},
gaL(){return this.oj(1)},
saL(d){this.jS(1,d)},
gaM(d){return this.oj(2)},
saM(d,e){this.jS(2,e)},
gaI(d){return this.oj(3)},
saI(d,e){this.jS(3,e)},
ghO(){return this.oj(0)/this.f.gcf()},
shO(d){this.jS(0,d*this.f.gcf())},
ghE(){return this.oj(1)/this.f.gcf()},
shE(d){this.jS(1,d*this.f.gcf())},
ghL(){return this.oj(2)/this.f.gcf()},
shL(d){this.jS(2,d*this.f.gcf())},
ghS(){return this.oj(3)/this.f.gcf()},
shS(d){this.jS(3,d*this.f.gcf())},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.jS(0,e.gaz(e))
x.jS(1,e.gaL())
x.jS(2,e.gaM(e))
x.jS(3,e.gaI(e))},
jN(d,e,f){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2)x.jS(2,f)}}},
hG(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2){x.jS(2,f)
if(w>3)x.jS(3,g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IU){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.at(e)
if(x.gv(e)!==v)return!1
if(u.oj(0)!==x.h(e,0))return!1
if(v>1){if(u.oj(1)!==x.h(e,1))return!1
if(v>2){if(u.oj(2)!==x.h(e,2))return!1
if(v>3)if(u.oj(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.f}}
A.IV.prototype={
e6(d){var x=this
return new A.IV(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 4294967295},
gdq(){return B.hR},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saI(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/4294967295},
shO(d){this.saz(0,d*4294967295)},
ghE(){return this.gaL()/4294967295},
shE(d){this.saL(d*4294967295)},
ghL(){return this.gaM(0)/4294967295},
shL(d){this.saM(0,d*4294967295)},
ghS(){return this.gaI(0)/4294967295},
shS(d){this.saI(0,d*4294967295)},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IV){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.at(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.IW.prototype={
e6(d){var x=this
return new A.IW(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.e.f},
gcf(){return this.e.gcf()},
gdq(){return B.fa},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.e
w=x.c*4
v=x.e
if(w===4)x=f*v+D.i.Y(e,1)
else if(w===8)x=f*x.a+e
else{x=f*v
x=w===16?x+(e<<1>>>0):x+D.i.Y(e*w,3)}u.c=x
x=e*w
u.d=w>7?x&4:x&7},
gU(d){return this},
A(){var x,w,v,u=this,t=u.e
if(++u.a===t.a){u.a=0
x=++u.b
u.d=0
u.c=x*t.e
return x<t.b}w=t.c
x=t.f!=null||w===1
v=u.d
if(x){x=v+4
u.d=x
if(x>7){u.d=0;++u.c}}else{x=u.d=v+(w<<2>>>0)
for(;x>7;){x-=8
u.d=x;++u.c}}x=u.c
t=t.d
t===$&&C.a()
return x<t.length},
Xz(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fN(x[w],v)&15},
ol(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Xz(0,d):0
else x=w.o6(0,this.Xz(0,0),d)
return x},
jT(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,15)
s=w===4?15:240
v=D.i.ev(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ol(e)},
m(d,e,f){return this.jT(e,f)},
ge_(d){return this.Xz(0,0)},
se_(d,e){this.jT(0,e)},
gaz(d){return this.ol(0)},
saz(d,e){this.jT(0,e)},
gaL(){return this.ol(1)},
saL(d){this.jT(1,d)},
gaM(d){return this.ol(2)},
saM(d,e){this.jT(2,e)},
gaI(d){return this.ol(3)},
saI(d,e){this.jT(3,e)},
ghO(){return this.ol(0)/this.e.gcf()},
shO(d){this.jT(0,d*this.e.gcf())},
ghE(){return this.ol(1)/this.e.gcf()},
shE(d){this.jT(1,d*this.e.gcf())},
ghL(){return this.ol(2)/this.e.gcf()},
shL(d){this.jT(2,d*this.e.gcf())},
ghS(){return this.ol(3)/this.e.gcf()},
shS(d){this.jT(3,d*this.e.gcf())},
gj8(){return A.jT(this)},
hF(d,e){var x=this
x.jT(0,e.gaz(e))
x.jT(1,e.gaL())
x.jT(2,e.gaM(e))
x.jT(3,e.gaI(e))},
jN(d,e,f){var x=this,w=x.e.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2)x.jT(2,f)}}},
hG(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2){x.jT(2,f)
if(w>3)x.jT(3,g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IW){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){v=u.e.c
x=J.at(e)
if(x.gv(e)!==v)return!1
if(u.ol(0)!==x.h(e,0))return!1
if(v>1){if(u.ol(1)!==x.h(e,1))return!1
if(v>2){if(u.ol(2)!==x.h(e,2))return!1
if(v>3)if(u.ol(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.e}}
A.IX.prototype={
e6(d){var x=this
return new A.IX(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcf(){return this.d.gcf()},
gdq(){return B.aJ},
gi7(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gU(d){return this},
A(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
c_(d,e){var x=this.d,w=x.e
if(w!=null)x=w.o6(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c_(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(D.k.aB(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.d.d[this.c]},
se_(d,e){var x=this.d.d,w=this.c,v=D.k.I(D.k.aB(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaz(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.m5(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(D.k.aB(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.m3(w.d[x.c])
return w},
saL(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaM(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.m2(w.d[x.c])
return w},
saM(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaI(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nj(w.d[x.c])
return w},
saI(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghO(){return this.gaz(0)/this.d.gcf()},
shO(d){this.saz(0,d*this.d.gcf())},
ghE(){return this.gaL()/this.d.gcf()},
shE(d){this.saL(d*this.d.gcf())},
ghL(){return this.gaM(0)/this.d.gcf()},
shL(d){this.saM(0,d*this.d.gcf())},
ghS(){return this.gaI(0)/this.d.gcf()},
shS(d){this.saI(0,d*this.d.gcf())},
gj8(){return this.d.c===2?this.gaz(0):A.jT(this)},
hF(d,e){var x=this
if(x.d.e!=null)x.se_(0,e.ge_(e))
else{x.saz(0,e.gaz(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saI(0,e.gaI(e))}},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gac(d){return new A.ij(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IX){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.at(e)
if(x.gv(e)!==v)return!1
if(u.c_(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c_(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c_(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c_(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pT(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geL(d){return this.d}}
A.f9.prototype={
e6(d){return new A.f9()},
geL(d){return $.cPK()},
gi7(d){return 0},
giq(d){return 0},
gv(d){return 0},
gcf(){return 0},
gdq(){return B.aJ},
geD(){return null},
h(d,e){return 0},
m(d,e,f){},
ge_(d){return 0},
se_(d,e){},
gaz(d){return 0},
saz(d,e){},
gaL(){return 0},
saL(d){},
gaM(d){return 0},
saM(d,e){},
gaI(d){return 0},
saI(d,e){},
ghO(){return 0},
shO(d){},
ghE(){return 0},
shE(d){},
ghL(){return 0},
shL(d){},
ghS(){return 0},
shS(d){},
gj8(){return 0},
hF(d,e){},
jN(d,e,f){},
hG(d,e,f,g){},
fU(d,e,f){},
gU(d){return this},
A(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.f9},
gu(d){return 0},
gac(d){return new A.ij(this)},
ms(d){return this},
$ie9:1,
$ie2:1}
A.aXp.prototype={
P(){return"FlipDirection."+this.b}}
A.YE.prototype={
k(d){return"ImageException: "+this.a},
$id3:1}
A.mp.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.L(this.a,this.d+e)},
m(d,e,f){J.cz(this.a,this.d+e,f)
return f},
pU(d,e,f,g){var x=this.a,w=J.e0(x),v=this.d+d
if(f instanceof A.mp)w.ea(x,v,v+e,f.a,f.d+g)
else w.ea(x,v,v+e,y.L.a(f),g)},
xf(d,e,f){return this.pU(d,e,f,0)},
bfG(d,e,f){var x=this.a,w=this.d+d
J.v1(x,w,w+e,f)},
TZ(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.d8(x.a,x.e,d,w+e)},
iu(d){return this.TZ(d,0,null)},
yh(d,e){return this.TZ(d,0,e)},
L1(d,e){return this.TZ(d,e,null)},
cr(){return J.L(this.a,this.d++)},
iE(d){var x=this.iu(d)
this.d=this.d+(x.c-x.d)
return x},
iF(d){var x,w,v,u,t,s=this
if(d==null){x=C.c([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.L(u,v)
if(t===0)return C.hZ(x,0,null)
x.push(t)}throw C.t(A.cl("EOF reached without finding string terminator (length: "+C.H(d)+")"))}return C.hZ(s.iE(d).h2(),0,null)},
Jt(){return this.iF(null)},
apB(d){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.L(v,w)
s.push(u)
if(u===10||s.length>=d)return C.hZ(s,0,null)}return C.hZ(s,0,null)},
bio(){return this.apB(256)},
bip(){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.L(v,w)
if(u===0)return new C.Er(!0).B7(s,0,null,!0)
s.push(u)}return D.bg.a_F(0,s,!0)},
au(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
q0(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
a9(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255,t=J.L(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Sc(){return A.dhT(this.a2z())},
a2z(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255,t=J.L(x.a,x.d++)&255,s=J.L(x.a,x.d++)&255,r=J.L(x.a,x.d++)&255,q=J.L(x.a,x.d++)&255,p=J.L(x.a,x.d++)&255
if(x.e)return(D.i.ec(w,56)|D.i.ec(v,48)|D.i.ec(u,40)|D.i.ec(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ec(p,56)|D.i.ec(q,48)|D.i.ec(r,40)|D.i.ec(s,32)|t<<24|u<<16|v<<8|w)>>>0},
Ed(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.aqr(e,f)
x=w.b+w.d+e
return J.aMt(v,x,f<=0?w.c:x+f)},
dK(d){return this.Ed(0,0,0)},
aqr(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dO(D.V.gan(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aMt(u,x,x+v)
return new Uint8Array(C.cs(x))},
h2(){return this.aqr(0,null)},
JN(){var x=this.a
if(y.D.b(x))return J.oU(D.V.gan(x),x.byteOffset+this.d,null)
return J.oU(D.V.gan(this.h2()),0,null)}}
A.ao9.prototype={
ba(d){var x,w,v=this
if(v.a===v.c.length)v.aM7()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
l_(d){var x,w,v,u,t=this,s=J.bM(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.a9u(w-u)
D.V.hi(v,x,w,d)
t.a+=s},
k_(d){var x=this
if(x.b){x.ba(D.i.Y(d,8)&255)
x.ba(d&255)
return}x.ba(d&255)
x.ba(D.i.Y(d,8)&255)},
ip(d){var x=this
if(x.b){x.ba(D.i.Y(d,24)&255)
x.ba(D.i.Y(d,16)&255)
x.ba(D.i.Y(d,8)&255)
x.ba(d&255)
return}x.ba(d&255)
x.ba(D.i.Y(d,8)&255)
x.ba(D.i.Y(d,16)&255)
x.ba(D.i.Y(d,24)&255)},
bkN(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dO(D.hh.gan(v),0,null)
if(w.b){w.ba(x[3])
w.ba(x[2])
w.ba(x[1])
w.ba(x[0])
return}w.ba(x[0])
w.ba(x[1])
w.ba(x[2])
w.ba(x[3])},
bkO(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dO(D.hi.gan(v),0,null)
if(w.b){w.ba(x[7])
w.ba(x[6])
w.ba(x[5])
w.ba(x[4])
w.ba(x[3])
w.ba(x[2])
w.ba(x[1])
w.ba(x[0])
return}w.ba(x[0])
w.ba(x[1])
w.ba(x[2])
w.ba(x[3])
w.ba(x[4])
w.ba(x[5])
w.ba(x[6])
w.ba(x[7])},
a9u(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.V.hi(u,0,v,w)
this.c=u},
aM7(){return this.a9u(null)},
gv(d){return this.a}}
A.Q6.prototype={
I(d){var x=this.b
return x===0?0:D.i.fV(this.a,x)},
r8(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Q6&&this.a===e.a&&this.b===e.b},
gu(d){return C.aH(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mp)","z(qQ,z,z)","z([z])","~(Cl,B<z>)","~(z,z,z,z,z,dM)","~(q,qj)","~(z)","B<z>(B<z>{level:z?,windowBits:z})","~(z,kp)","Cl(z)"])
A.b_T.prototype={
$2(d,e){var x=A.cEB(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b_U.prototype={
$2(d,e){var x=e.e6(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b_V.prototype={
$2(d,e){var x=A.cEB(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aOG.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hG(x.ch.m5(d),x.ch.m3(d),x.ch.m2(d),x.ch.nj(d))}else w.hG(d,e,f,g)
w.A();++u.a}},
$S:953}
A.aVK.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.fy,r=this.a,q=r.b
s=s[q]
x=t.go
w=r.a
x=x[w]
v=new Uint32Array(s*x)
u=q+1
r.b=u
if(u===t.id){r.b=0
r.a=w+1}return v},
$S:954}
A.b1k.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cr(),r=t.cr()
t=this.a
if(!t.d.y.aJ(0,s))throw C.t(A.cl("Invalid Component in SOS block"))
x=t.d.y.h(0,s)
x.toString
w=D.i.Y(r,4)&15
v=r&15
u=t.z
if(w<u.length){u=u[w]
u.toString
x.w=u}t=t.y
if(v<t.length){t=t[v]
t.toString
x.x=t}return x},
$S:z+9}
A.baG.prototype={
$1(d){return d!==""},
$S:7}
A.blK.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:153}
A.b0B.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:955}
A.b0A.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:956};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.aw4.prototype,"gbbf",0,1,null,["$3$level$windowBits","$1"],["alM","qK"],7,0,0)
x(A.kp.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.yG.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.He.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.vZ.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Ha.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.BW.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hd.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hb.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hc.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
var s
w(s=A.akB.prototype,"gaJR","aJS",3)
w(s,"gaJU","aJV",3)
w(s,"gaJW","aJX",3)
w(s,"gaJL","aJM",3)
w(s,"gaJN","aJO",3)
v(A,"di9","d5b",0)
v(A,"di2","d53",0)
v(A,"di0","d51",0)
v(A,"di7","d59",0)
v(A,"di8","d5a",0)
v(A,"di6","d58",0)
v(A,"di5","d57",0)
v(A,"di4","d56",0)
v(A,"dib","d5d",0)
v(A,"dia","d5c",0)
v(A,"di3","d54",0)
v(A,"di1","d52",0)
v(A,"dim","d5o",0)
v(A,"dik","d5m",0)
v(A,"dic","d5e",0)
v(A,"die","d5g",0)
v(A,"did","d5f",0)
v(A,"dif","d5h",0)
v(A,"din","d5p",0)
v(A,"dil","d5n",0)
v(A,"dig","d5i",0)
v(A,"dih","d5j",0)
v(A,"dii","d5k",0)
v(A,"dij","d5l",0)
u(A.a3G.prototype,"gaZj","aZk",6)
u(A.akt.prototype,"gbbE","bbF",6)
t(A,"czC",3,null,["$3"],["d5q"],1,0)
t(A,"dio",3,null,["$3"],["d5r"],1,0)
t(A,"dit",3,null,["$3"],["d5w"],1,0)
t(A,"diu",3,null,["$3"],["d5x"],1,0)
t(A,"div",3,null,["$3"],["d5y"],1,0)
t(A,"diw",3,null,["$3"],["d5z"],1,0)
t(A,"dix",3,null,["$3"],["d5A"],1,0)
t(A,"diy",3,null,["$3"],["d5B"],1,0)
t(A,"diz",3,null,["$3"],["d5C"],1,0)
t(A,"diA",3,null,["$3"],["d5D"],1,0)
t(A,"dip",3,null,["$3"],["d5s"],1,0)
t(A,"diq",3,null,["$3"],["d5t"],1,0)
t(A,"dir",3,null,["$3"],["d5u"],1,0)
t(A,"dis",3,null,["$3"],["d5v"],1,0)
t(A,"diE",6,null,["$6"],["d5Y"],4,0)
t(A,"diF",6,null,["$6"],["d5Z"],4,0)
t(A,"diD",6,null,["$6"],["d5X"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.b_E,A.bmS,A.bmT,A.aSl,A.t1,A.bM0,A.ceP,A.b0J,A.bmR,A.aw4,A.b0Q,A.b8z,A.ij,A.tN,A.azQ,A.ahH,A.qj,A.kp,A.aOH,A.Fd,A.aS8,A.aS4,A.ahP,A.aVI,A.ahQ,A.ahR,A.ahS,A.Xo,A.aDZ,A.Y9,A.Ya,A.aj1,A.b_Q,A.ajZ,A.aeo,A.GW,A.b1g,A.Cl,A.b1i,A.SG,A.akA,A.b1m,A.b1n,A.akB,A.a09,A.baE,A.wE,A.PZ,A.bbo,A.PY,A.bbq,A.app,A.aps,A.a0n,A.a0m,A.Q_,A.apw,A.rx,A.ata,A.bkg,A.atd,A.bki,A.ate,A.bkj,A.b31,A.blx,A.a3F,A.bly,A.blD,A.blH,A.blJ,A.a3E,A.blI,A.blz,A.KE,A.atR,A.atT,A.atS,A.atU,A.a3G,A.atP,A.blE,A.atQ,A.bmq,A.a3O,A.ajI,A.Yg,A.aub,A.Yu,A.b98,A.bah,A.YE,A.mp,A.ao9,A.Q6])
w(A.ckM,A.bmS)
w(A.ckN,A.bmT)
x(C.hJ,[A.Sb,A.ads,A.aPU,A.n8,A.adb,A.nb,A.mf,A.NP,A.Gj,A.tD,A.Of,A.PP,A.a07,A.CS,A.CT,A.uf,A.ox,A.Ks,A.kZ,A.rO,A.KF,A.RN,A.b_O,A.aiS,A.akw,A.aXp])
w(A.b0P,A.b0Q)
w(A.aoa,A.b8z)
x(C.C,[A.MN,A.MO,A.MP,A.MQ,A.MR,A.MS,A.MU,A.MV,A.MW,A.MX,A.MY,A.y1,A.nc,A.mk,A.IM,A.IN,A.IO,A.IP,A.IQ,A.IR,A.IS,A.IT,A.IU,A.IV,A.IW,A.IX,A.f9])
x(A.y1,[A.aei,A.Fz])
w(A.NK,A.tN)
x(C.hO,[A.b_T,A.b_U,A.b_V,A.blK])
x(A.kp,[A.yG,A.H9,A.He,A.vZ,A.Ha,A.BW,A.Hd,A.Hb,A.Hc,A.Ok,A.Oj,A.Ol])
x(A.aS8,[A.Vr,A.aVJ,A.aZ7,A.ajY,A.OW,A.a08,A.baF,A.bbp,A.bbv,A.bk4,A.bkh,A.aua])
x(C.ek,[A.aOG,A.aVK,A.b1k,A.baG,A.b0B,A.b0A])
w(A.aSv,A.Vr)
w(A.b0S,A.aVI)
x(A.b0S,[A.ako,A.b0T,A.b0U,A.b0V,A.akq])
w(A.akp,A.Xo)
w(A.akr,A.Ya)
w(A.b_P,A.Fd)
x(A.GW,[A.GX,A.Ys])
w(A.aks,A.a09)
w(A.b0W,A.baE)
w(A.J0,A.aS4)
x(A.wE,[A.apn,A.apo,A.apq,A.apr,A.apu,A.apv])
x(A.PZ,[A.a0l,A.apt])
x(A.a0n,[A.ug,A.lu])
w(A.akt,A.a3G)
w(A.aku,A.a3O)
w(A.akv,A.aub)
x(A.mk,[A.Oq,A.Or,A.YA,A.YB,A.YC,A.YD,A.Os,A.Ot,A.Ou,A.Ov,A.Ow,A.Ox])
x(A.b98,[A.aoo,A.aop,A.aoq,A.aor,A.aos,A.aot,A.aov,A.a_F,A.u8])})()
C.eh(b.typeUniverse,JSON.parse('{"MN":{"e9":[],"C":["bC"],"C.E":"bC"},"MO":{"e9":[],"C":["bC"],"C.E":"bC"},"MP":{"e9":[],"C":["bC"],"C.E":"bC"},"MQ":{"e9":[],"C":["bC"],"C.E":"bC"},"MR":{"e9":[],"C":["bC"],"C.E":"bC"},"MS":{"e9":[],"C":["bC"],"C.E":"bC"},"MU":{"e9":[],"C":["bC"],"C.E":"bC"},"MV":{"e9":[],"C":["bC"],"C.E":"bC"},"MW":{"e9":[],"C":["bC"],"C.E":"bC"},"MX":{"e9":[],"C":["bC"],"C.E":"bC"},"MY":{"e9":[],"C":["bC"],"C.E":"bC"},"y1":{"e9":[],"C":["bC"],"C.E":"bC"},"aei":{"e9":[],"C":["bC"],"C.E":"bC"},"Fz":{"e9":[],"C":["bC"],"C.E":"bC"},"yG":{"kp":[]},"H9":{"kp":[]},"He":{"kp":[]},"vZ":{"kp":[]},"Ha":{"kp":[]},"BW":{"kp":[]},"Hd":{"kp":[]},"Hb":{"kp":[]},"Hc":{"kp":[]},"Ok":{"kp":[]},"Oj":{"kp":[]},"Ol":{"kp":[]},"akp":{"Xo":[]},"akr":{"Ya":[]},"GX":{"GW":[]},"Ys":{"GW":[]},"aks":{"a09":[]},"apn":{"wE":[]},"apo":{"wE":[]},"apq":{"wE":[]},"apr":{"wE":[]},"apu":{"wE":[]},"apv":{"wE":[]},"a0l":{"PZ":[]},"apt":{"PZ":[]},"ug":{"a0n":["ug"]},"lu":{"a0n":["lu"]},"aku":{"a3O":[]},"nc":{"C":["e2"],"C.E":"e2"},"mk":{"C":["e2"]},"Oq":{"mk":[],"C":["e2"],"C.E":"e2"},"Or":{"mk":[],"C":["e2"],"C.E":"e2"},"YA":{"mk":[],"C":["e2"],"C.E":"e2"},"YB":{"mk":[],"C":["e2"],"C.E":"e2"},"YC":{"mk":[],"C":["e2"],"C.E":"e2"},"YD":{"mk":[],"C":["e2"],"C.E":"e2"},"Os":{"mk":[],"C":["e2"],"C.E":"e2"},"Ot":{"mk":[],"C":["e2"],"C.E":"e2"},"Ou":{"mk":[],"C":["e2"],"C.E":"e2"},"Ov":{"mk":[],"C":["e2"],"C.E":"e2"},"Ow":{"mk":[],"C":["e2"],"C.E":"e2"},"Ox":{"mk":[],"C":["e2"],"C.E":"e2"},"IM":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IN":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IO":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IP":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IQ":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IR":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IS":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IT":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IU":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IV":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IW":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IX":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"f9":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"YE":{"d3":[]},"e2":{"e9":[],"C":["bC"]}}'))
var y=(function rtii(){var x=C.a_
return{G:x("e9"),n:x("ahP"),W:x("ahR"),f:x("Yg"),x:x("ajI"),Y:x("ajZ"),P:x("qj"),r:x("kp"),I:x("mk"),k:x("YP"),E:x("D<aeo>"),Q:x("D<ahQ>"),m:x("D<Xo>"),b:x("D<Ya>"),A:x("D<Yg>"),g:x("D<nc>"),M:x("D<B<B<B<z>>>>"),o:x("D<B<B<z>>>"),S:x("D<B<z>>"),d:x("D<a09>"),X:x("D<PY>"),u:x("D<wE>"),l:x("D<aps>"),T:x("D<q>"),R:x("D<ate>"),a:x("D<dM>"),h:x("D<KE>"),F:x("D<atQ>"),J:x("D<a3O>"),_:x("D<azQ>"),H:x("D<SG>"),t:x("D<z>"),v:x("D<GW?>"),j:x("D<akA?>"),w:x("D<qQ?>"),e:x("D<dM?>"),y:x("D<~(mp)>"),c:x("Cl"),q:x("B<YP>"),z:x("B<a3E>"),K:x("B<KE>"),L:x("B<z>"),C:x("e2"),aG:x("PY"),a2:x("app"),cK:x("a0l"),O:x("PZ"),ab:x("a0m"),aM:x("Q_"),i:x("Q6"),N:x("q"),aL:x("atd"),bk:x("qQ"),D:x("dM"),V:x("a3E"),bQ:x("atR"),bl:x("atS"),bt:x("atU"),U:x("b2<q>"),bc:x("aDZ"),p:x("z"),a7:x("akn?"),bT:x("B<GW?>?"),ac:x("dM?"),ak:x("a3F?"),B:x("KE?"),Z:x("atT?"),s:x("z?")}})();(function constants(){var x=a.makeConstList
B.uX=new A.adb(0,"direct")
B.uY=new A.adb(1,"alpha")
B.Cd=new A.mf(0,"none")
B.uZ=new A.mf(3,"bitfields")
B.v_=new A.mf(6,"alphaBitfields")
B.lF=new A.ads(0,"littleEndian")
B.jX=new A.ads(1,"bigEndian")
B.iF=new A.bmR()
B.aaG=new A.aw4()
B.ab_=new A.ckM()
B.vj=new A.ckN()
B.D3=new A.aPU(4,"luminance")
B.aht=new A.Gj(0,"red")
B.ahu=new A.Gj(1,"green")
B.ahv=new A.Gj(2,"blue")
B.ahw=new A.Gj(3,"alpha")
B.ahx=new A.Gj(4,"other")
B.ER=new A.NP(0,"uint")
B.wH=new A.NP(1,"half")
B.wI=new A.NP(2,"float")
B.ES=new A.tD(0,"none")
B.ahX=new A.aXp(2,"both")
B.eH=new A.n8(0,"uint1")
B.f9=new A.n8(1,"uint2")
B.hQ=new A.n8(10,"float32")
B.iS=new A.n8(11,"float64")
B.fa=new A.n8(2,"uint4")
B.aJ=new A.n8(3,"uint8")
B.cR=new A.n8(4,"uint16")
B.hR=new A.n8(5,"uint32")
B.iT=new A.n8(6,"int8")
B.iU=new A.n8(7,"int16")
B.iV=new A.n8(8,"int32")
B.ha=new A.n8(9,"float16")
B.ai3=new A.aiS(1,"page")
B.bP=new A.aiS(2,"sequence")
B.x1=new A.b_O(1,"deflate")
B.Fy=new A.Of(2,"cur")
B.aA=new A.nb(0,"none")
B.Gj=new A.nb(1,"byte")
B.Gk=new A.nb(10,"sRational")
B.Gl=new A.nb(11,"single")
B.Gm=new A.nb(12,"double")
B.ch=new A.nb(2,"ascii")
B.bW=new A.nb(3,"short")
B.dn=new A.nb(4,"long")
B.et=new A.nb(5,"rational")
B.Gn=new A.nb(6,"sByte")
B.hX=new A.nb(7,"undefined")
B.Go=new A.nb(8,"sShort")
B.Gp=new A.nb(9,"sLong")
B.alp=new A.akw(0,"nearest")
B.c_q=new A.akw(1,"linear")
B.xj=x([0,2,8],y.t)
B.amj=x([0,4,2,1],y.t)
B.aie=new A.Of(0,"invalid")
B.aif=new A.Of(1,"ico")
B.amm=x([B.aie,B.aif,B.Fy],C.a_("D<Of>"))
B.Kv=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aCx=x([252,243,207,63],y.t)
B.bJt=new A.PP(0,"none")
B.a2U=new A.PP(1,"background")
B.a2V=new A.PP(2,"previous")
B.aDV=x([B.bJt,B.a2U,B.a2V],C.a_("D<PP>"))
B.L1=x([292,260,226,226],y.t)
B.aF1=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aF3=x([2,3,7],y.t)
B.L9=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aF7=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aKJ=x([3,3,11],y.t)
B.yh=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.N4=x([B.yh,B.yh,B.yh],y.S)
B.b0Y=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b6O=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b7_=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bbn=x([B.b0Y,B.b6O,B.b7_],y.S)
B.bbE=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aPf=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aKR=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bda=x([B.bbE,B.aPf,B.aKR],y.S)
B.aYD=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bbt=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bfW=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bae=x([B.aYD,B.bbt,B.bfW],y.S)
B.bay=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b0V=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.baM=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aV_=x([B.bay,B.b0V,B.baM],y.S)
B.b7H=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bgR=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bgQ=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b4W=x([B.b7H,B.bgR,B.bgQ],y.S)
B.aSE=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bh4=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.b9R=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bbm=x([B.aSE,B.bh4,B.b9R],y.S)
B.Nw=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bck=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.b9h=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bhF=x([B.Nw,B.bck,B.b9h],y.S)
B.b4G=x([B.N4,B.bbn,B.bda,B.bae,B.aV_,B.b4W,B.bbm,B.bhF],y.o)
B.bg4=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b0X=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bg3=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.b8s=x([B.bg4,B.b0X,B.bg3],y.S)
B.bdd=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bel=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.b96=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bfh=x([B.bdd,B.bel,B.b96],y.S)
B.beQ=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bgD=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bbp=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.b9q=x([B.beQ,B.bgD,B.bbp],y.S)
B.b5P=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.beL=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aF0=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bfw=x([B.b5P,B.beL,B.aF0],y.S)
B.aQP=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.amo=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.beV=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bau=x([B.aQP,B.amo,B.beV],y.S)
B.bek=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bba=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b6D=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b75=x([B.bek,B.bba,B.b6D],y.S)
B.bhG=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b4A=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.beO=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aT2=x([B.bhG,B.b4A,B.beO],y.S)
B.amp=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aFa=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.beq=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aSO=x([B.amp,B.aFa,B.beq],y.S)
B.bdR=x([B.b8s,B.bfh,B.b9q,B.bfw,B.bau,B.b75,B.aT2,B.aSO],y.o)
B.b59=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bcl=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bhx=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bc1=x([B.b59,B.bcl,B.bhx],y.S)
B.bdw=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.b9D=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bfV=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bej=x([B.bdw,B.b9D,B.bfV],y.S)
B.b7K=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bcY=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.b9B=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bdk=x([B.b7K,B.bcY,B.b9B],y.S)
B.b6W=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.baL=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bbA=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.beP=x([B.b6W,B.baL,B.bbA],y.S)
B.b8G=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b4x=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b10=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aQQ=x([B.b8G,B.b4x,B.b10],y.S)
B.bbs=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bc6=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bfT=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aKC=x([B.bbs,B.bc6,B.bfT],y.S)
B.bfv=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bb9=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bgZ=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bbq=x([B.bfv,B.bb9,B.bgZ],y.S)
B.aYw=x([B.bc1,B.bej,B.bdk,B.beP,B.aQQ,B.aKC,B.bbq,B.N4],y.o)
B.bbb=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b0U=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aQS=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.be1=x([B.bbb,B.b0U,B.aQS],y.S)
B.b9Q=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aT_=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.baE=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bdT=x([B.b9Q,B.aT_,B.baE],y.S)
B.ba0=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b4T=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b6C=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bdS=x([B.ba0,B.b4T,B.b6C],y.S)
B.b6y=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bgV=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bhS=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bgm=x([B.b6y,B.bgV,B.bhS],y.S)
B.bhV=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.beH=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bfM=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.beI=x([B.bhV,B.beH,B.bfM],y.S)
B.b90=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bb5=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b6L=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b4k=x([B.b90,B.bb5,B.b6L],y.S)
B.b8X=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.ba2=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bbU=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b7a=x([B.b8X,B.ba2,B.bbU],y.S)
B.bhe=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.aml=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcb=x([B.Nw,B.bhe,B.aml],y.S)
B.ayx=x([B.be1,B.bdT,B.bdS,B.bgm,B.beI,B.b4k,B.b7a,B.bcb],y.o)
B.aQR=x([B.b4G,B.bdR,B.aYw,B.ayx],y.M)
B.aRq=x([511,1023,2047,4095],y.t)
B.aTz=x([63,207,243,252],y.t)
B.b13=x([8,8,4,2],y.t)
B.ay0=x([173,148,140],y.t)
B.ay4=x([176,155,140,135],y.t)
B.awO=x([180,157,141,134,130],y.t)
B.aF8=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b17=x([B.ay0,B.ay4,B.awO,B.aF8],y.S)
B.b3n=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b4p=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b4M=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Nj=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b5u=x([280,256,256,256,40],y.t)
B.NA=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.y4=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b5R=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.y6=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.NM=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b6j=x([B.ER,B.wH,B.wI],C.a_("D<NP>"))
B.qU=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b7k=x([254,253,251,247,239,223,191,127],y.t)
B.qZ=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Oa=x([A.dig(),A.di8(),A.din(),A.dil(),A.dii(),A.dih(),A.dij()],y.y)
B.Ob=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Oi=x([B.aA,B.Gj,B.ch,B.bW,B.dn,B.et,B.Gn,B.hX,B.Go,B.Gp,B.Gk,B.Gl,B.Gm],C.a_("D<nb>"))
B.AV=new A.kZ(0,"whiteIsZero")
B.bT4=new A.kZ(1,"blackIsZero")
B.bTb=new A.kZ(2,"rgb")
B.AX=new A.kZ(3,"palette")
B.bTc=new A.kZ(4,"transparencyMask")
B.a53=new A.kZ(5,"cmyk")
B.bTd=new A.kZ(6,"yCbCr")
B.bTe=new A.kZ(7,"reserved7")
B.bTf=new A.kZ(8,"cieLab")
B.bTg=new A.kZ(9,"iccLab")
B.bT5=new A.kZ(10,"ituLab")
B.bT6=new A.kZ(11,"logL")
B.bT7=new A.kZ(12,"logLuv")
B.bT8=new A.kZ(13,"colorFilterArray")
B.bT9=new A.kZ(14,"linearRaw")
B.bTa=new A.kZ(15,"depth")
B.AW=new A.kZ(16,"unknown")
B.b7P=x([B.AV,B.bT4,B.bTb,B.AX,B.bTc,B.a53,B.bTd,B.bTe,B.bTf,B.bTg,B.bT5,B.bT6,B.bT7,B.bT8,B.bT9,B.bTa,B.AW],C.a_("D<kZ>"))
B.a2S=new A.a07(0,"source")
B.a2T=new A.a07(1,"over")
B.b8O=x([B.a2S,B.a2T],C.a_("D<a07>"))
B.bSX=new A.Ks(0,"invalid")
B.a51=new A.Ks(1,"uint")
B.bS=new A.Ks(2,"int")
B.nF=new A.Ks(3,"float")
B.b8T=x([B.bSX,B.a51,B.bS,B.nF],C.a_("D<Ks>"))
B.b9_=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.OO=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.b9A=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.ahy=new A.tD(1,"rle")
B.ahz=new A.tD(2,"zips")
B.ahA=new A.tD(3,"zip")
B.ahB=new A.tD(4,"piz")
B.ahC=new A.tD(5,"pxr24")
B.ahD=new A.tD(6,"b44")
B.ahE=new A.tD(7,"b44a")
B.b9E=x([B.ES,B.ahy,B.ahz,B.ahA,B.ahB,B.ahC,B.ahD,B.ahE],C.a_("D<tD>"))
B.bbO=x([231,120,48,89,115,113,120,152,112],y.t)
B.ayy=x([152,179,64,126,170,118,46,70,95],y.t)
B.b9z=x([175,69,143,80,85,82,72,155,103],y.t)
B.aQD=x([56,58,10,171,218,189,17,13,152],y.t)
B.baz=x([114,26,17,163,44,195,21,10,173],y.t)
B.bb3=x([121,24,80,195,26,62,44,64,85],y.t)
B.bas=x([144,71,10,38,171,213,144,34,26],y.t)
B.bf_=x([170,46,55,19,136,160,33,206,71],y.t)
B.b5V=x([63,20,8,114,114,208,12,9,226],y.t)
B.b7I=x([81,40,11,96,182,84,29,16,36],y.t)
B.amq=x([B.bbO,B.ayy,B.b9z,B.aQD,B.baz,B.bb3,B.bas,B.bf_,B.b5V,B.b7I],y.S)
B.b4w=x([134,183,89,137,98,101,106,165,148],y.t)
B.bev=x([72,187,100,130,157,111,32,75,80],y.t)
B.bbk=x([66,102,167,99,74,62,40,234,128],y.t)
B.aKB=x([41,53,9,178,241,141,26,8,107],y.t)
B.b7l=x([74,43,26,146,73,166,49,23,157],y.t)
B.b6g=x([65,38,105,160,51,52,31,115,128],y.t)
B.b6r=x([104,79,12,27,217,255,87,17,7],y.t)
B.b9w=x([87,68,71,44,114,51,15,186,23],y.t)
B.bdZ=x([47,41,14,110,182,183,21,17,194],y.t)
B.bcj=x([66,45,25,102,197,189,23,18,22],y.t)
B.bfN=x([B.b4w,B.bev,B.bbk,B.aKB,B.b7l,B.b6g,B.b6r,B.b9w,B.bdZ,B.bcj],y.S)
B.bbJ=x([88,88,147,150,42,46,45,196,205],y.t)
B.baG=x([43,97,183,117,85,38,35,179,61],y.t)
B.b6I=x([39,53,200,87,26,21,43,232,171],y.t)
B.b9c=x([56,34,51,104,114,102,29,93,77],y.t)
B.baj=x([39,28,85,171,58,165,90,98,64],y.t)
B.b66=x([34,22,116,206,23,34,43,166,73],y.t)
B.ams=x([107,54,32,26,51,1,81,43,31],y.t)
B.bf6=x([68,25,106,22,64,171,36,225,114],y.t)
B.b4v=x([34,19,21,102,132,188,16,76,124],y.t)
B.bg9=x([62,18,78,95,85,57,50,48,51],y.t)
B.b54=x([B.bbJ,B.baG,B.b6I,B.b9c,B.baj,B.b66,B.ams,B.bf6,B.b4v,B.bg9],y.S)
B.bac=x([193,101,35,159,215,111,89,46,111],y.t)
B.aYt=x([60,148,31,172,219,228,21,18,111],y.t)
B.aQN=x([112,113,77,85,179,255,38,120,114],y.t)
B.bg5=x([40,42,1,196,245,209,10,25,109],y.t)
B.b8P=x([88,43,29,140,166,213,37,43,154],y.t)
B.b69=x([61,63,30,155,67,45,68,1,209],y.t)
B.b6Z=x([100,80,8,43,154,1,51,26,71],y.t)
B.aKG=x([142,78,78,16,255,128,34,197,171],y.t)
B.b9N=x([41,40,5,102,211,183,4,1,221],y.t)
B.b5p=x([51,50,17,168,209,192,23,25,82],y.t)
B.b4Y=x([B.bac,B.aYt,B.aQN,B.bg5,B.b8P,B.b69,B.b6Z,B.aKG,B.b9N,B.b5p],y.S)
B.b6z=x([138,31,36,171,27,166,38,44,229],y.t)
B.b4U=x([67,87,58,169,82,115,26,59,179],y.t)
B.bd9=x([63,59,90,180,59,166,93,73,154],y.t)
B.bfF=x([40,40,21,116,143,209,34,39,175],y.t)
B.aKO=x([47,15,16,183,34,223,49,45,183],y.t)
B.b_c=x([46,17,33,183,6,98,15,32,183],y.t)
B.bhW=x([57,46,22,24,128,1,54,17,37],y.t)
B.b74=x([65,32,73,115,28,128,23,128,205],y.t)
B.bbj=x([40,3,9,115,51,192,18,6,223],y.t)
B.b7g=x([87,37,9,115,59,77,64,21,47],y.t)
B.b9M=x([B.b6z,B.b4U,B.bd9,B.bfF,B.aKO,B.b_c,B.bhW,B.b74,B.bbj,B.b7g],y.S)
B.bhd=x([104,55,44,218,9,54,53,130,226],y.t)
B.aSY=x([64,90,70,205,40,41,23,26,57],y.t)
B.bd8=x([54,57,112,184,5,41,38,166,213],y.t)
B.b68=x([30,34,26,133,152,116,10,32,134],y.t)
B.bc2=x([39,19,53,221,26,114,32,73,255],y.t)
B.b5l=x([31,9,65,234,2,15,1,118,73],y.t)
B.b9K=x([75,32,12,51,192,255,160,43,51],y.t)
B.b6e=x([88,31,35,67,102,85,55,186,85],y.t)
B.b7X=x([56,21,23,111,59,205,45,37,192],y.t)
B.b8f=x([55,38,70,124,73,102,1,34,98],y.t)
B.bhs=x([B.bhd,B.aSY,B.bd8,B.b68,B.bc2,B.b5l,B.b9K,B.b6e,B.b7X,B.b8f],y.S)
B.b7V=x([125,98,42,88,104,85,117,175,82],y.t)
B.b6i=x([95,84,53,89,128,100,113,101,45],y.t)
B.baO=x([75,79,123,47,51,128,81,171,1],y.t)
B.aSQ=x([57,17,5,71,102,57,53,41,49],y.t)
B.bcS=x([38,33,13,121,57,73,26,1,85],y.t)
B.bgU=x([41,10,67,138,77,110,90,47,114],y.t)
B.b9F=x([115,21,2,10,102,255,166,23,6],y.t)
B.b4z=x([101,29,16,10,85,128,101,196,26],y.t)
B.b6U=x([57,18,10,102,102,213,34,20,43],y.t)
B.b8K=x([117,20,15,36,163,128,68,1,26],y.t)
B.b9u=x([B.b7V,B.b6i,B.baO,B.aSQ,B.bcS,B.bgU,B.b9F,B.b4z,B.b6U,B.b8K],y.S)
B.b7d=x([102,61,71,37,34,53,31,243,192],y.t)
B.bgJ=x([69,60,71,38,73,119,28,222,37],y.t)
B.b7i=x([68,45,128,34,1,47,11,245,171],y.t)
B.avh=x([62,17,19,70,146,85,55,62,70],y.t)
B.bhO=x([37,43,37,154,100,163,85,160,1],y.t)
B.bgp=x([63,9,92,136,28,64,32,201,85],y.t)
B.beA=x([75,15,9,9,64,255,184,119,16],y.t)
B.b4R=x([86,6,28,5,64,255,25,248,1],y.t)
B.bcc=x([56,8,17,132,137,255,55,116,128],y.t)
B.aRM=x([58,15,20,82,135,57,26,121,40],y.t)
B.ban=x([B.b7d,B.bgJ,B.b7i,B.avh,B.bhO,B.bgp,B.beA,B.b4R,B.bcc,B.aRM],y.S)
B.baY=x([164,50,31,137,154,133,25,35,218],y.t)
B.b4O=x([51,103,44,131,131,123,31,6,158],y.t)
B.bgk=x([86,40,64,135,148,224,45,183,128],y.t)
B.b9y=x([22,26,17,131,240,154,14,1,209],y.t)
B.aYA=x([45,16,21,91,64,222,7,1,197],y.t)
B.bfG=x([56,21,39,155,60,138,23,102,213],y.t)
B.bhn=x([83,12,13,54,192,255,68,47,28],y.t)
B.bbl=x([85,26,85,85,128,128,32,146,171],y.t)
B.b9i=x([18,11,7,63,144,171,4,4,246],y.t)
B.b55=x([35,27,10,146,174,171,12,26,128],y.t)
B.b91=x([B.baY,B.b4O,B.bgk,B.b9y,B.aYA,B.bfG,B.bhn,B.bbl,B.b9i,B.b55],y.S)
B.bdO=x([190,80,35,99,180,80,126,54,45],y.t)
B.beZ=x([85,126,47,87,176,51,41,20,32],y.t)
B.bd2=x([101,75,128,139,118,146,116,128,85],y.t)
B.bes=x([56,41,15,176,236,85,37,9,62],y.t)
B.aSD=x([71,30,17,119,118,255,17,18,138],y.t)
B.bam=x([101,38,60,138,55,70,43,26,142],y.t)
B.b97=x([146,36,19,30,171,255,97,27,20],y.t)
B.bbG=x([138,45,61,62,219,1,81,188,64],y.t)
B.bg6=x([32,41,20,117,151,142,20,21,163],y.t)
B.bf1=x([112,19,12,61,195,128,48,4,24],y.t)
B.bdj=x([B.bdO,B.beZ,B.bd2,B.bes,B.aSD,B.bam,B.b97,B.bbG,B.bg6,B.bf1],y.S)
B.b9L=x([B.amq,B.bfN,B.b54,B.b4Y,B.b9M,B.bhs,B.b9u,B.ban,B.b91,B.bdj],y.o)
B.u3=new A.ox(0,"none")
B.iq=new A.ox(1,"palette")
B.a50=new A.ox(2,"rgb")
B.bSO=new A.ox(3,"gray")
B.bSP=new A.ox(4,"reserved4")
B.bSQ=new A.ox(5,"reserved5")
B.bSR=new A.ox(6,"reserved6")
B.bSS=new A.ox(7,"reserved7")
B.bST=new A.ox(8,"reserved8")
B.ir=new A.ox(9,"paletteRle")
B.a5_=new A.ox(10,"rgbRle")
B.bSN=new A.ox(11,"grayRle")
B.b9U=x([B.u3,B.iq,B.a50,B.bSO,B.bSP,B.bSQ,B.bSR,B.bSS,B.bST,B.ir,B.a5_,B.bSN],C.a_("D<ox>"))
B.baN=x([A.di0(),A.di7(),A.di9(),A.di2(),A.di5(),A.dib(),A.di4(),A.dia(),A.di1(),A.di3()],y.y)
B.xX=x([8,0,8,0],y.t)
B.aST=x([5,3,5,3],y.t)
B.aKL=x([3,5,3,5],y.t)
B.GS=x([0,8,0,8],y.t)
B.Mb=x([4,4,4,4],y.t)
B.aQL=x([4,4,0,0],y.t)
B.PK=x([B.xX,B.aST,B.aKL,B.GS,B.xX,B.Mb,B.aQL,B.GS],y.S)
B.PW=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.ra=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.PZ=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Q2=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rb=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Qa=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.QL=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bJu=new A.CS(0,"none")
B.bJv=new A.CS(1,"sub")
B.bJw=new A.CS(2,"up")
B.bJx=new A.CS(3,"average")
B.bJy=new A.CS(4,"paeth")
B.QP=x([B.bJu,B.bJv,B.bJw,B.bJx,B.bJy],C.a_("D<CS>"))
B.he=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mD=x([0,1,3,7,15,31,63,127,255],y.t)
B.yi=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eM=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kN=x([B.eM,B.eM,B.eM],y.S)
B.b9b=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bh3=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b4d=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.b9I=x([B.b9b,B.bh3,B.b4d],y.S)
B.b7M=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b77=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.RF=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b4L=x([B.b7M,B.b77,B.RF],y.S)
B.bgg=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bc4=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Rh=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bew=x([B.bgg,B.bc4,B.Rh],y.S)
B.Od=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b5J=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bb2=x([B.Od,B.b5J,B.eM],y.S)
B.xH=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.baS=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b5Z=x([B.xH,B.baS,B.Rh],y.S)
B.aQy=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b7E=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rk=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.b8R=x([B.aQy,B.b7E,B.rk],y.S)
B.b6S=x([B.kN,B.b9I,B.b4L,B.bew,B.bb2,B.b5Z,B.b8R,B.kN],y.o)
B.ayv=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.b94=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bd7=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bf2=x([B.ayv,B.b94,B.bd7],y.S)
B.yr=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b4m=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aYB=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bc_=x([B.yr,B.b4m,B.aYB],y.S)
B.b7f=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bg8=x([B.Od,B.b7f,B.eM],y.S)
B.bfc=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.baQ=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bav=x([B.bfc,B.baQ,B.eM],y.S)
B.aVc=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aKD=x([B.xH,B.aVc,B.eM],y.S)
B.RN=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aYz=x([B.RN,B.RF,B.eM],y.S)
B.bbT=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Op=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aV9=x([B.bbT,B.Op,B.rk],y.S)
B.aQF=x([B.bf2,B.bc_,B.bg8,B.bav,B.aKD,B.aYz,B.aV9,B.kN],y.o)
B.bdl=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b5s=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bez=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b5W=x([B.bdl,B.b5s,B.bez],y.S)
B.b5N=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bbR=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.b8o=x([B.xH,B.b5N,B.bbR],y.S)
B.bdL=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b5F=x([B.RN,B.bdL,B.eM],y.S)
B.beK=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b5K=x([B.yr,B.beK,B.rk],y.S)
B.RO=x([B.eM,B.rk,B.eM],y.S)
B.aQC=x([B.b5W,B.b8o,B.b5F,B.b5K,B.RO,B.kN,B.kN,B.kN],y.o)
B.b7D=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b6h=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b5n=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.b8x=x([B.b7D,B.b6h,B.b5n],y.S)
B.aNn=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bfu=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b5Y=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bft=x([B.aNn,B.bfu,B.b5Y],y.S)
B.bhH=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b5h=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aV8=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bbe=x([B.bhH,B.b5h,B.aV8],y.S)
B.bhh=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bad=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bak=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b2U=x([B.bhh,B.bad,B.bak],y.S)
B.b48=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b7U=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.be7=x([B.b48,B.b7U,B.yr],y.S)
B.aV1=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bh9=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b6u=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.avg=x([B.aV1,B.bh9,B.b6u],y.S)
B.bhP=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b5I=x([B.bhP,B.Op,B.eM],y.S)
B.aV7=x([B.b8x,B.bft,B.bbe,B.b2U,B.be7,B.avg,B.b5I,B.RO],y.o)
B.beR=x([B.b6S,B.aQF,B.aQC,B.aV7],y.M)
B.a7I=new A.mf(1,"rle8")
B.a7N=new A.mf(2,"rle4")
B.a7O=new A.mf(4,"jpeg")
B.a7P=new A.mf(5,"png")
B.a7Q=new A.mf(7,"reserved7")
B.a7R=new A.mf(8,"reserved8")
B.a7S=new A.mf(9,"reserved9")
B.a7J=new A.mf(10,"reserved10")
B.a7K=new A.mf(11,"cmyk")
B.a7L=new A.mf(12,"cmykRle8")
B.a7M=new A.mf(13,"cmykRle4")
B.Ri=x([B.Cd,B.a7I,B.a7N,B.uZ,B.a7O,B.a7P,B.v_,B.a7Q,B.a7R,B.a7S,B.a7J,B.a7K,B.a7L,B.a7M],C.a_("D<mf>"))
B.yl=x([0,128,192,224,240,248,252,254,255],y.t)
B.Ry=x([137,80,78,71,13,10,26,10],y.t)
B.ym=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bfn=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bfz=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a5Q=new A.KF(0,"predictor")
B.bV5=new A.KF(1,"crossColor")
B.bV6=new A.KF(2,"subtractGreen")
B.a5R=new A.KF(3,"colorIndexing")
B.bg0=x([B.a5Q,B.bV5,B.bV6,B.a5R],C.a_("D<KF>"))
B.eO=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bgE=x([A.dic(),A.di6(),A.dim(),A.dik(),A.die(),A.did(),A.dif()],y.y)
B.RZ=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bgP=x([null,A.diE(),A.diF(),A.diD()],C.a_("D<~(z,z,z,z,z,dM)?>"))
B.S7=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.ry=x([0,36,72,109,145,182,218,255],y.t)
B.fG=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bh5=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jb=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bJK=new A.uf(0,"bitmap")
B.a33=new A.uf(1,"grayscale")
B.bJL=new A.uf(2,"indexed")
B.a34=new A.uf(3,"rgb")
B.a35=new A.uf(4,"cmyk")
B.bJM=new A.uf(5,"multiChannel")
B.bJN=new A.uf(6,"duoTone")
B.a36=new A.uf(7,"lab")
B.bh8=x([B.bJK,B.a33,B.bJL,B.a34,B.a35,B.bJM,B.bJN,B.a36],C.a_("D<uf>"))
B.bhu=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.rC=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aF4=x([2,6,2,6],y.t)
B.aV4=x([6,2,6,2],y.t)
B.aF2=x([2,2,6,6],y.t)
B.ayt=x([1,3,3,9],y.t)
B.aQI=x([4,0,12,0],y.t)
B.aKI=x([3,1,9,3],y.t)
B.b12=x([8,8,0,0],y.t)
B.aQJ=x([4,12,0,0],y.t)
B.axX=x([16,0,0,0],y.t)
B.auK=x([12,4,0,0],y.t)
B.aV5=x([6,6,2,2],y.t)
B.aKM=x([3,9,1,3],y.t)
B.auJ=x([12,0,4,0],y.t)
B.b4b=x([9,3,3,1],y.t)
B.dD=x([B.Mb,B.aF4,B.xX,B.aV4,B.aF2,B.ayt,B.aQI,B.aKI,B.b12,B.aQJ,B.axX,B.auK,B.aV5,B.aKM,B.auJ,B.b4b],y.S)
B.kO=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bBJ={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Xq=new C.p(B.bBJ,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.a_("p<q,z>"))
B.yL=new C.an([34665,"exif",40965,"interop",34853,"gps"],C.a_("an<z,q>"))
B.Zm=new C.an([B.eH,1,B.f9,3,B.fa,15,B.aJ,255,B.cR,65535,B.hR,4294967295,B.iT,127,B.iU,32767,B.iV,2147483647,B.ha,1,B.hQ,1,B.iS,1],C.a_("an<n8,z>"))
B.nf=new A.CT(0,"invalid")
B.a2W=new A.CT(1,"pbm")
B.a2X=new A.CT(2,"pgm2")
B.zN=new A.CT(3,"pgm5")
B.a2Y=new A.CT(4,"ppm3")
B.zO=new A.CT(5,"ppm6")
B.AU=new A.rO(0,"bilevel")
B.bSY=new A.rO(1,"gray4bit")
B.bSZ=new A.rO(2,"gray")
B.bT_=new A.rO(3,"grayAlpha")
B.bT0=new A.rO(4,"palette")
B.a52=new A.rO(5,"rgb")
B.bT1=new A.rO(6,"rgba")
B.bT2=new A.rO(7,"yCbCrSub")
B.u6=new A.rO(8,"generic")
B.bT3=new A.rO(9,"invalid")
B.nI=new A.RN(0,"undefined")
B.Bq=new A.RN(1,"lossy")
B.ud=new A.RN(2,"lossless")
B.bVM=new A.RN(3,"animated")
B.uo=new A.Sb(0,"none")
B.bYh=new A.Sb(1,"partial")
B.bYi=new A.Sb(2,"full")
B.nL=new A.Sb(3,"finish")})();(function staticFields(){$.vA=C.cQ()
$.cxY=null
$.cJ_=!1
$.cJ0=C.c([A.czC(),A.dio(),A.dit(),A.diu(),A.div(),A.diw(),A.dix(),A.diy(),A.diz(),A.diA(),A.dip(),A.diq(),A.dir(),A.dis(),A.czC(),A.czC()],C.a_("D<z(qQ,z,z)>"))
$.i4=null
$.cDW=C.cQ()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dnP","cR0",()=>A.cxH(B.qZ,B.Kv,257,286,15))
x($,"dnO","cR_",()=>A.cxH(B.Ob,B.qU,0,30,15))
x($,"dnN","cQZ",()=>A.cxH(null,B.aF7,0,19,7))
x($,"dkp","cP1",()=>A.ajH(B.bh5))
x($,"dko","cP0",()=>A.ajH(B.b4p))
x($,"drl","ct3",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.b7("ProcessingSoftware",B.ch,v),254,A.b7("SubfileType",B.dn,1),255,A.b7("OldSubfileType",B.dn,1),256,A.b7("ImageWidth",B.dn,1),257,A.b7("ImageLength",B.dn,1),258,A.b7("BitsPerSample",B.bW,1),259,A.b7("Compression",B.bW,1),262,A.b7("PhotometricInterpretation",B.bW,1),263,A.b7("Thresholding",B.bW,1),264,A.b7("CellWidth",B.bW,1),265,A.b7("CellLength",B.bW,1),266,A.b7("FillOrder",B.bW,1),269,A.b7("DocumentName",B.ch,v),270,A.b7("ImageDescription",B.ch,v),271,A.b7("Make",B.ch,v),272,A.b7("Model",B.ch,v),273,A.b7("StripOffsets",B.dn,v),274,A.b7("Orientation",B.bW,1),277,A.b7("SamplesPerPixel",B.bW,1),278,A.b7("RowsPerStrip",B.dn,1),279,A.b7("StripByteCounts",B.dn,1),280,A.b7("MinSampleValue",B.bW,1),281,A.b7("MaxSampleValue",B.bW,1),282,A.b7("XResolution",B.et,1),283,A.b7("YResolution",B.et,1),284,A.b7("PlanarConfiguration",B.bW,1),285,A.b7("PageName",B.ch,v),286,A.b7("XPosition",B.et,1),287,A.b7("YPosition",B.et,1),290,A.b7("GrayResponseUnit",B.bW,1),291,A.b7("GrayResponseCurve",B.aA,v),292,A.b7("T4Options",B.aA,v),293,A.b7("T6Options",B.aA,v),296,A.b7("ResolutionUnit",B.bW,1),297,A.b7("PageNumber",B.bW,2),300,A.b7("ColorResponseUnit",B.aA,v),301,A.b7("TransferFunction",B.bW,768),305,A.b7("Software",B.ch,v),306,A.b7("DateTime",B.ch,v),315,A.b7("Artist",B.ch,v),316,A.b7("HostComputer",B.ch,v),317,A.b7("Predictor",B.bW,1),318,A.b7("WhitePoint",B.et,2),319,A.b7("PrimaryChromaticities",B.et,6),320,A.b7("ColorMap",B.bW,v),321,A.b7("HalftoneHints",B.bW,2),322,A.b7("TileWidth",B.dn,1),323,A.b7("TileLength",B.dn,1),324,A.b7("TileOffsets",B.dn,v),325,A.b7("TileByteCounts",B.aA,v),326,A.b7("BadFaxLines",B.aA,v),327,A.b7("CleanFaxData",B.aA,v),328,A.b7("ConsecutiveBadFaxLines",B.aA,v),332,A.b7("InkSet",B.aA,v),333,A.b7("InkNames",B.aA,v),334,A.b7("NumberofInks",B.aA,v),336,A.b7("DotRange",B.aA,v),337,A.b7("TargetPrinter",B.ch,v),338,A.b7("ExtraSamples",B.aA,v),339,A.b7("SampleFormat",B.bW,1),340,A.b7("SMinSampleValue",B.aA,v),341,A.b7("SMaxSampleValue",B.aA,v),342,A.b7("TransferRange",B.aA,v),343,A.b7("ClipPath",B.aA,v),512,A.b7("JPEGProc",B.aA,v),513,A.b7("JPEGInterchangeFormat",B.aA,v),514,A.b7("JPEGInterchangeFormatLength",B.aA,v),529,A.b7("YCbCrCoefficients",B.et,3),530,A.b7("YCbCrSubSampling",B.bW,1),531,A.b7("YCbCrPositioning",B.bW,1),532,A.b7("ReferenceBlackWhite",B.et,6),700,A.b7("ApplicationNotes",B.bW,1),18246,A.b7("Rating",B.bW,1),33421,A.b7("CFARepeatPatternDim",B.aA,v),33422,A.b7("CFAPattern",B.aA,v),33423,A.b7("BatteryLevel",B.aA,v),33432,A.b7("Copyright",B.ch,v),33434,A.b7("ExposureTime",B.et,1),33437,A.b7("FNumber",B.et,v),33723,A.b7("IPTC-NAA",B.dn,1),34665,A.b7("ExifOffset",B.aA,v),34675,A.b7("InterColorProfile",B.aA,v),34850,A.b7("ExposureProgram",B.bW,1),34852,A.b7("SpectralSensitivity",B.ch,v),34853,A.b7("GPSOffset",B.aA,v),34855,A.b7(u,B.dn,1),34856,A.b7("OECF",B.aA,v),34864,A.b7("SensitivityType",B.bW,1),34866,A.b7("RecommendedExposureIndex",B.dn,1),34867,A.b7(u,B.dn,1),36864,A.b7("ExifVersion",B.hX,v),36867,A.b7("DateTimeOriginal",B.ch,v),36868,A.b7("DateTimeDigitized",B.ch,v),36880,A.b7("OffsetTime",B.ch,v),36881,A.b7("OffsetTimeOriginal",B.ch,v),36882,A.b7("OffsetTimeDigitized",B.ch,v),37121,A.b7("ComponentsConfiguration",B.hX,v),37122,A.b7("CompressedBitsPerPixel",B.aA,v),37377,A.b7("ShutterSpeedValue",B.aA,v),37378,A.b7("ApertureValue",B.aA,v),37379,A.b7("BrightnessValue",B.aA,v),37380,A.b7("ExposureBiasValue",B.aA,v),37381,A.b7("MaxApertureValue",B.aA,v),37382,A.b7("SubjectDistance",B.aA,v),37383,A.b7("MeteringMode",B.aA,v),37384,A.b7("LightSource",B.aA,v),37385,A.b7("Flash",B.aA,v),37386,A.b7("FocalLength",B.aA,v),37396,A.b7("SubjectArea",B.aA,v),37500,A.b7("MakerNote",B.hX,v),37510,A.b7("UserComment",B.hX,v),37520,A.b7("SubSecTime",B.aA,v),37521,A.b7("SubSecTimeOriginal",B.aA,v),37522,A.b7("SubSecTimeDigitized",B.aA,v),40091,A.b7("XPTitle",B.aA,v),40092,A.b7("XPComment",B.aA,v),40093,A.b7("XPAuthor",B.aA,v),40094,A.b7("XPKeywords",B.aA,v),40095,A.b7("XPSubject",B.aA,v),40960,A.b7("FlashPixVersion",B.aA,v),40961,A.b7("ColorSpace",B.bW,1),40962,A.b7("ExifImageWidth",B.bW,1),40963,A.b7("ExifImageLength",B.bW,1),40964,A.b7("RelatedSoundFile",B.aA,v),40965,A.b7("InteroperabilityOffset",B.aA,v),41483,A.b7("FlashEnergy",B.aA,v),41484,A.b7("SpatialFrequencyResponse",B.aA,v),41486,A.b7("FocalPlaneXResolution",B.aA,v),41487,A.b7("FocalPlaneYResolution",B.aA,v),41488,A.b7("FocalPlaneResolutionUnit",B.aA,v),41492,A.b7("SubjectLocation",B.aA,v),41493,A.b7("ExposureIndex",B.aA,v),41495,A.b7("SensingMethod",B.aA,v),41728,A.b7("FileSource",B.aA,v),41729,A.b7("SceneType",B.aA,v),41730,A.b7("CVAPattern",B.aA,v),41985,A.b7("CustomRendered",B.aA,v),41986,A.b7("ExposureMode",B.aA,v),41987,A.b7("WhiteBalance",B.aA,v),41988,A.b7("DigitalZoomRatio",B.aA,v),41989,A.b7("FocalLengthIn35mmFilm",B.aA,v),41990,A.b7("SceneCaptureType",B.aA,v),41991,A.b7("GainControl",B.aA,v),41992,A.b7("Contrast",B.aA,v),41993,A.b7("Saturation",B.aA,v),41994,A.b7("Sharpness",B.aA,v),41995,A.b7("DeviceSettingDescription",B.aA,v),41996,A.b7("SubjectDistanceRange",B.aA,v),42016,A.b7("ImageUniqueID",B.aA,v),42032,A.b7("CameraOwnerName",B.ch,v),42033,A.b7("BodySerialNumber",B.ch,v),42034,A.b7("LensSpecification",B.aA,v),42035,A.b7("LensMake",B.ch,v),42036,A.b7("LensModel",B.ch,v),42037,A.b7("LensSerialNumber",B.ch,v),42240,A.b7("Gamma",B.et,1),50341,A.b7("PrintIM",B.aA,v),59932,A.b7("Padding",B.aA,v),59933,A.b7("OffsetSchema",B.aA,v),65e3,A.b7("OwnerName",B.ch,v),65001,A.b7("SerialNumber",B.ch,v)],y.p,C.a_("ahH"))})
w($,"dn0","aMf",()=>C.Ih(511))
w($,"dn1","csN",()=>C.Ih(511))
w($,"dn3","csO",()=>A.cG3(2041))
w($,"dn4","csP",()=>A.cG3(225))
w($,"dn2","pX",()=>C.Ih(766))
x($,"dlF","cPK",()=>A.cEL(0,0,0))
x($,"doi","oT",()=>C.Ih(1))
x($,"doj","pZ",()=>A.cZE(D.V.gan($.oT()),0,null))
x($,"dob","oS",()=>A.d0l(1))
x($,"doc","pY",()=>J.cTq(D.dt.gan($.oS()),0,null))
x($,"dod","i0",()=>C.d0o(1))
x($,"dof","lK",()=>J.ctd(D.cs.gan($.i0()),0,null))
x($,"doe","EM",()=>A.cYg(D.cs.gan($.i0())))
x($,"do8","aMh",()=>C.cvE(1))
x($,"do9","csS",()=>A.cIH(D.db.gan($.aMh()),0))
x($,"do6","cAa",()=>C.b7L(1))
x($,"do7","cRg",()=>A.cIH(D.hh.gan($.cAa()),0))
x($,"dog","cAb",()=>A.d4T(1))
x($,"doh","cRi",()=>{var v=$.cAb()
return A.cYh(v.gan(v))})})()};
(a=>{a["BF4/sKxuxeCMbMTpcH1A3gs74B8="]=a.current})($__dart_deferred_initializers__);