((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
alr(d){var x=new A.b3q()
x.aH3(d)
return x},
b3q:function b3q(){this.a=$
this.b=0
this.c=2147483647},
brF:function brF(){},
ckA:function ckA(){},
brG:function brG(){},
ckB:function ckB(){},
cYk(d,e,f,g){var x=A.cyf(),w=A.cyf(),v=A.cyf(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aWa(d,f,x,w,v,u,t,s)
x.aN7(e,g)
x.aN6(B.oe)
return x},
cDV(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cyf(){return new A.bP0()},
d8F(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d8G(r,s)
v&2&&C.I(d)
d[t]=r}},
d8G(d,e){var x,w=0
do{x=A.qg(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qg(w,1)},
cL0(d){return d<256?B.P6[d]:B.P6[256+A.qg(d,7)]},
cyw(d,e,f,g,h){return new A.cfg(d,e,f,g,h)},
qg(d,e){if(d>=0)return D.i.n5(d,e)
else return D.i.n5(d,e)+D.i.ej(2,(~e>>>0)+65536&65535)},
Ti:function Ti(d,e){this.a=d
this.b=e},
aWa:function aWa(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ao=_.ab=_.a3=_.C=_.bA=_.bN=_.y2=_.y1=_.xr=$},
tq:function tq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bP0:function bP0(){this.c=this.b=this.a=$},
cfg:function cfg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b4y:function b4y(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
brE:function brE(){},
ayE:function ayE(){},
afa:function afa(d,e){this.a=d
this.b=e},
am6(d,e,f,g){var x,w,v=new A.b4E(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cC(d))
x=J.dS(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b4E:function b4E(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b4F:function b4F(){},
cwt(d,e){var x=e==null?32768:e
return new A.aq0(new Uint8Array(x),d)},
aq0:function aq0(d,e){this.b=0
this.c=d
this.a=e},
bcm:function bcm(){},
aTo:function aTo(d,e){this.a=d
this.b=e},
iy:function iy(d){this.a=-1
this.b=d},
NP:function NP(d){this.a=d},
NQ:function NQ(d){this.a=d},
NR:function NR(d){this.a=d},
NS:function NS(d){this.a=d},
NT:function NT(d){this.a=d},
NU:function NU(d){this.a=d},
NW:function NW(d,e){this.a=d
this.b=e},
NX:function NX(d){this.a=d},
NY:function NY(d,e){this.a=d
this.b=e},
NZ:function NZ(d){this.a=d},
O_:function O_(d,e){this.a=d
this.b=e},
cXb(d,e,f,g){var x=new A.Gp(new Uint8Array(4))
x.aGU(d,e,f,g)
return x},
yG:function yG(d){this.a=d},
ag0:function ag0(d){this.a=d},
Gp:function Gp(d){this.a=d},
aOV(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0e.h(0,f)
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
case 1:return D.i.Y(C.cc(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cc(d),6)
case 2:return D.i.Y(C.cc(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.cc(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cc(d),14)
case 2:return D.i.Y(C.cc(d),12)
case 3:return D.i.Y(C.cc(d),8)
case 4:return d
case 5:return C.cc(d)<<8>>>0
case 6:return D.i.Y(C.cc(d),9)
case 7:return D.i.Y(C.cc(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cc(d),30)
case 2:return D.i.Y(C.cc(d),28)
case 3:return D.i.Y(C.cc(d),24)
case 4:return D.i.Y(C.cc(d),16)
case 5:return d
case 6:return D.i.Y(C.cc(d),25)
case 7:return D.i.Y(C.cc(d),17)
case 8:return D.i.Y(C.cc(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cc(d),5)
case 2:return d<=0?0:D.i.Y(C.cc(d),3)
case 3:return d<=0?0:C.cc(d)<<1>>>0
case 4:return d<=0?0:C.cc(d)*516
case 5:return d<=0?0:C.cc(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cc(d),15)
case 2:return d<=0?0:D.i.Y(C.cc(d),11)
case 3:return d<=0?0:D.i.Y(C.cc(d),7)
case 4:return d<=0?0:C.cc(d)<<1>>>0
case 5:return d<=0?0:C.cc(d)*131076
case 6:return D.i.Y(C.cc(d),8)
case 7:return d
case 8:return C.cc(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cc(d),29)
case 2:return d<=0?0:D.i.Y(C.cc(d),27)
case 3:return d<=0?0:D.i.Y(C.cc(d),23)
case 4:return d<=0?0:D.i.Y(C.cc(d),16)
case 5:return d<=0?0:C.cc(d)<<1>>>0
case 6:return D.i.Y(C.cc(d),24)
case 7:return D.i.Y(C.cc(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.F(D.k.au(d,0,1)*3)
case 2:return D.k.F(D.k.au(d,0,1)*15)
case 3:return D.k.F(D.k.au(d,0,1)*255)
case 4:return D.k.F(D.k.au(d,0,1)*65535)
case 5:return D.k.F(D.k.au(d,0,1)*4294967295)
case 6:return D.k.F(d<0?D.k.au(d,-1,1)*128:D.k.au(d,-1,1)*127)
case 7:return D.k.F(d<0?D.k.au(d,-1,1)*32768:D.k.au(d,-1,1)*32767)
case 8:return D.k.F(d<0?D.k.au(d,-1,1)*2147483648:D.k.au(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nl:function nl(d,e){this.a=d
this.b=e},
aeT:function aeT(d,e){this.a=d
this.b=e},
Yr(d){var x=new A.OO(C.O(y.N,y.P))
x.aH4(d)
return x},
cvk(d){var x=new A.OO(C.O(y.N,y.P))
x.mW(0,d)
return x},
OO:function OO(d){this.a=d},
aCp:function aCp(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ajp(d,e)},
ajp:function ajp(d,e){this.a=d
this.b=e},
ua:function ua(d){this.a=d},
b3G:function b3G(d){this.a=d},
cFI(d){var x=new A.qH(C.O(y.p,y.r),new A.ua(C.O(y.N,y.P)))
x.bb6(d)
return x},
qH:function qH(d,e){this.a=d
this.b=e},
b3H:function b3H(d){this.a=d},
b3I:function b3I(d){this.a=d},
cFP(d,e){var x=new A.I5(new Uint16Array(e))
x.aH9(d,e)
return x},
cFK(d,e){var x=new A.wD(new Uint32Array(e))
x.aH6(d,e)
return x},
cFL(d,e){var x,w=J.hs(e,y.i)
for(x=0;x<e;++x)w[x]=new A.R9(d.ac(),d.ac())
return new A.I1(w)},
cFO(d,e){var x=new A.I4(new Int16Array(e))
x.aH8(d,e)
return x},
cFM(d,e){var x=new A.I2(new Int32Array(e))
x.aH7(d,e)
return x},
cFN(d,e){var x,w,v,u,t=J.hs(e,y.i)
for(x=0;x<e;++x){w=d.ac()
v=$.ig()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lT()
u=w[0]
v[0]=d.ac()
t[x]=new A.R9(u,w[0])}return new A.I3(t)},
cFQ(d,e){var x=new A.Pj(new Float32Array(e))
x.aHa(d,e)
return x},
cFJ(d,e){var x=new A.Pi(new Float64Array(e))
x.aH5(d,e)
return x},
np:function np(d,e){this.a=d
this.b=e},
kx:function kx(){},
zh:function zh(d){this.a=d},
I0:function I0(d){this.a=d},
I5:function I5(d){this.a=d},
wD:function wD(d){this.a=d},
I1:function I1(d){this.a=d},
CD:function CD(d){this.a=d},
I4:function I4(d){this.a=d},
I2:function I2(d){this.a=d},
I3:function I3(d){this.a=d},
Pj:function Pj(d){this.a=d},
Pi:function Pi(d){this.a=d},
Pk:function Pk(d){this.a=d},
cCT(d){var x,w,v=new A.aS8()
if(!A.cus(d))C.aA(A.cm("Not a bitmap file."))
d.d+=2
x=d.ac()
w=$.ig()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lT()
d.d+=4
w[0]=d.ac()
v.b=x[0]
return v},
cus(d){if(d.c-d.d<2)return!1
return A.cA(d,null,0).ar()===19778},
cWf(d,e){var x,w,v,u,t=e==null?A.cCT(d):e,s=d.d,r=d.ac(),q=d.ac(),p=$.ig()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lT()
x=q[0]
p[0]=d.ac()
q=q[0]
w=d.ar()
v=d.ar()
u=B.T8[d.ac()]
d.ac()
p[0]=d.ac()
p[0]=d.ac()
p=d.ac()
d.ac()
s=new A.G1(t,x,q,r,w,v,u,p,s)
s.a7H(d,e)
return s},
mr:function mr(d,e){this.a=d
this.b=e},
aS8:function aS8(){this.b=$},
G1:function G1(d,e,f,g,h,i,j,k,l){var _=this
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
Ww:function Ww(d){this.a=$
this.b=null
this.c=d},
aS7:function aS7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWk:function aWk(d){this.a=$
this.b=null
this.c=d},
aVT:function aVT(){},
aVX:function aVX(){},
ajx:function ajx(d){this.c=d},
am9:function am9(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
OS:function OS(d,e){this.a=d
this.b=e},
H9:function H9(d,e){this.a=d
this.b=e},
ajy:function ajy(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cEz(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b4K(f,e)
case 2:return new A.amb(f,g==null?1:g,e)
case 3:return new A.amb(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b4I(f,x,e)
w.aHf(e,f,x)
return w
case 5:return new A.b4J(f,g==null?16:g,e)
case 6:return new A.am9(f,g==null?32:g,!1,e)
case 7:return new A.am9(f,g==null?32:g,!0,e)
default:throw C.t(A.cm("Invalid compression type: "+d.j(0)))}},
u_:function u_(d,e){this.a=d
this.b=e},
aZy:function aZy(){},
b4H:function b4H(){},
cZz(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cm("Incomplete huffman data"))
return}x=d.d
w=d.ac()
v=d.ac()
d.d+=4
u=d.ac()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cm("Invalid huffman table size"))
d.d+=4
s=C.c8(65537,0,!1,y.p)
r=J.k5(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ajz()
A.cZA(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cm("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cZw(s,w,v,r)
A.cZy(s,r,d,u,v,g,f)},
cZy(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b4(g+7,8)
for(x=0;f.d<n;){A.cvm(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n5(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cvn(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cm(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cvm(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n5(o[0],w)&D.i.ej(1,s)-1)>>>0){o[1]=w
r=A.cvn(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cm(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eB(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cvn(v.b,h,o,f,j,x,i)}else throw C.t(A.cm(p))}if(x!==i)throw C.t(A.cm("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cvn(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cvm(f,g)
x=f[1]-8
f[1]=x
w=D.i.n5(f[0],x)&255
if(i+w>j)throw C.t(A.cm(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cm(s))
i=t}return i},
cZw(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ii(u,t)!==0)throw C.t(A.cm(n))
if(t>14){s=g[D.i.fT(u,t-14)]
if(s.a!==0)throw C.t(A.cm(n))
v=++s.b
r=s.c
if(r!=null){v=C.c8(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eB(u,v)
for(p=D.i.eB(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cm(n))
s.a=t
s.b=e}}}},
cZA(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cm(s))
w=A.cEA(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cm(s))
v=A.cEA(8,p,d)+6
if(f+v>x)throw C.t(A.cm(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cm(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cZx(h)},
cZx(d){var x,w,v,u,t,s=C.c8(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cvm(d,e){d[0]=((d[0]<<8|e.cs())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cEA(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n5(e[0],x)&D.i.ej(1,d)-1)>>>0},
ajz:function ajz(){this.b=this.a=0
this.c=null},
cZB(d){var x=new A.ajA(C.b([],y.m))
x.a7J(d)
return x},
cZC(d){var x=A.db(d,!1,null,0)
if(x.ac()!==20000630)return!1
if(x.cs()!==2)return!1
if((x.qg()&4294967289)>>>0!==0)return!1
return!0},
ajA:function ajA(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cG7(d,e,f){var x=new A.ama(d,C.b([],y.Q),C.O(y.N,y.n),B.GH,e)
x.aGZ(d,e,f)
return x},
Yx:function Yx(){},
aZA:function aZA(d,e){this.a=d
this.b=e},
ama:function ama(d,e,f,g,h){var _=this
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
b4I:function b4I(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aGH:function aGH(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b4J:function b4J(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b4K:function b4K(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
amb:function amb(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aZz:function aZz(){this.a=null},
cFj(d){var x=new Uint8Array(d*3)
return new A.Zj(A.d_v(d),d,null,new A.uz(x,d,3))},
d_u(d){return new A.Zj(d.a,d.b,d.c,A.cHw(d.d))},
d_v(d){var x
for(x=1;x<=8;++x)if(D.i.ej(1,x)>=d)return x
return 0},
Zj:function Zj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Zk:function Zk(){},
amc:function amc(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
akK:function akK(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b1X:function b1X(){var _=this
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
cFE(d){var x,w,v,u
if(d.ar()!==0)return null
x=d.ar()
if(x>=3)return null
if(B.ap4[x]===B.Ho)return null
w=d.ar()
v=J.hs(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.ar()
d.ar()
v[u]=new A.alJ(d.ac(),d.ac())}return new A.b3C(w,v)},
Pg:function Pg(d,e){this.a=d
this.b=e},
b3C:function b3C(d,e){this.d=d
this.e=e},
alJ:function alJ(d,e){this.d=d
this.e=e},
b3B:function b3B(d,e,f,g,h,i,j,k,l){var _=this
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
alI:function alI(){this.b=this.a=null},
ag6:function ag6(d,e,f){this.e=d
this.f=e
this.r=f},
HM:function HM(){},
HN:function HN(d){this.a=d},
ZD:function ZD(d){this.a=d},
b54:function b54(){this.d=null},
CZ:function CZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b57(){var x=C.c8(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.wP(0,v)
v=J.wP(0,v)
return new A.b56(new A.OO(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b56:function b56(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b58:function b58(d,e){this.a=d
this.b=e},
TN:function TN(d){this.a=d
this.b=0},
amm:function amm(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b5a:function b5a(){this.b=this.a=0},
b5b:function b5b(){this.r=this.f=$},
amn:function amn(d,e,f,g,h,i,j,k){var _=this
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
PT:function PT(){},
QS:function QS(d,e){this.a=d
this.b=e},
a1n:function a1n(d,e){this.a=d
this.b=e},
a1p:function a1p(){},
amd:function amd(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cw1(){var x=y.N
return new A.b4L(C.O(x,x),C.b([],y.d),C.b([],y.t))},
Du:function Du(d,e){this.a=d
this.b=e},
beo:function beo(){},
b4L:function b4L(d,e,f){var _=this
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
a1o:function a1o(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
Dv:function Dv(d,e){this.a=d
this.b=e},
JV:function JV(d){this.b=this.a=0
this.e=d},
bep:function bep(d){this.b=this.a=null
this.c=d},
beq:function beq(){},
arn:function arn(){this.a=null},
aro:function aro(){this.a=null},
xh:function xh(){},
arq:function arq(){this.a=null},
arr:function arr(){this.a=null},
aru:function aru(){this.a=null},
arv:function arv(){this.a=null},
a1B:function a1B(d){this.b=d},
art:function art(){this.c=null},
bf6:function bf6(){var _=this
_.w=_.r=_.f=_.e=$},
R0:function R0(d){this.a=d
this.c=null},
cwR(d){var x=new A.bf8(C.O(y.p,y.a2))
x.aHv(d)
return x},
cwV(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.F(D.k.au((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bf9(d,e){if(e===0)return 0
return D.i.F(D.i.au(D.k.F(255*(1-(1-d/255)/(e/255))),0,255))},
bfb(d,e){return D.i.F(D.i.au(d+e-255,0,255))},
cwX(d,e){return D.i.F(D.i.au(255-(255-e)*(255-d),0,255))},
bfa(d,e){if(e===255)return 255
return D.k.F(D.k.au(d/255/(1-e/255)*255,0,255))},
cwY(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
cwT(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
cwZ(d,e){if(e<128)return A.bf9(d,2*e)
else return A.bfa(d,2*(e-128))},
cwU(d,e){var x
if(e<128)return A.bfb(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cwW(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cwS(d,e){return D.k.af(e+d-2*e*d/255)},
pR(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cI8(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a2)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.ip(b2,b2,B.aI,0,B.bS,b7,b2,0,v,b2,B.aI,b6,!1)
if(t===-1)throw C.t(A.cm("PSD: unsupported bit depth: "+C.C(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.ga9(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gP(x)
n+=t
switch(b4){case B.a5f:j.saA(0,A.pR(r.c,n,t))
j.saL(A.pR(q.c,n,t))
j.saM(0,A.pR(p.c,n,t))
j.saK(0,v?A.pR(o.c,n,t):255)
if(j.gaK(j)!==0){j.saA(0,(j.gaA(j)+j.gaK(j)-255)*255/j.gaK(j))
j.saL((j.gaL()+j.gaK(j)-255)*255/j.gaK(j))
j.saM(0,(j.gaM(j)+j.gaK(j)-255)*255/j.gaK(j))}break
case B.a5h:i=A.pR(r.c,n,t)
h=A.pR(q.c,n,t)
g=A.pR(p.c,n,t)
f=v?A.pR(o.c,n,t):255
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
a7=[D.k.F(D.k.au(a4*255,0,255)),D.k.F(D.k.au(a5*255,0,255)),D.k.F(D.k.au(a6*255,0,255))]
j.saA(0,a7[0])
j.saL(a7[1])
j.saM(0,a7[2])
j.saK(0,f)
break
case B.a5e:a8=A.pR(r.c,n,t)
f=k?A.pR(o.c,n,t):255
j.saA(0,a8)
j.saL(a8)
j.saM(0,a8)
j.saK(0,f)
break
case B.a5g:a9=A.pR(r.c,n,t)
b0=A.pR(q.c,n,t)
e=A.pR(p.c,n,t)
b1=A.pR(b3.h(0,l?-1:3).c,n,t)
f=m?A.pR(o.c,n,t):255
a7=A.cNB(255-a9,255-b0,255-e,255-b1)
j.saA(0,a7[0])
j.saL(a7[1])
j.saM(0,a7[2])
j.saK(0,f)
break
default:throw C.t(A.cm("Unhandled color mode: "+C.C(b4)))}}return s},
uH:function uH(d,e){this.a=d
this.b=e},
bf8:function bf8(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
arp:function arp(){},
ars:function ars(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d3T(d,e){var x,w
switch(d){case"lsct":x=new A.art()
w=e.c-e.d
e.ac()
if(w>=12){if(e.iH(4)!=="8BIM")C.aA(A.cm("Invalid key in layer additional data"))
x.c=e.iH(4)}if(w>=16)e.ac()
return x
default:return new A.a1B(e)}},
R1:function R1(){},
bf7:function bf7(){this.a=null},
a1D:function a1D(){},
uI:function uI(d,e,f){this.a=d
this.b=e
this.c=f},
lD:function lD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1C:function a1C(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
R2:function R2(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
arw:function arw(){this.y=this.b=this.a=0},
zZ(d,e){return(B.rJ[d>>>8]<<17|B.rJ[e>>>8]<<16|B.rJ[d&255]<<1|B.rJ[e&255])>>>0},
rX:function rX(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bfd:function bfd(){this.b=this.a=null},
avq:function avq(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oN:function oN(d,e){this.a=d
this.b=e},
bog:function bog(){this.a=null
this.b=$},
bos:function bos(d){this.a=d
this.c=this.b=0},
avt:function avt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cxz(d,e,f){var x=new A.bou(e,d),w=y.s
x.e=C.c8(e,null,!1,w)
x.f=C.c8(e,null,!1,w)
return x},
bou:function bou(d,e){var _=this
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
avu:function avu(d,e,f,g){var _=this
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
Lo:function Lo(d,e){this.a=d
this.b=e},
l5:function l5(d,e){this.a=d
this.b=e},
te:function te(d,e){this.a=d
this.b=e},
bov:function bov(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cGJ(){return new A.b6Q(new Uint8Array(4096))},
b6Q:function b6Q(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bot:function bot(){this.b=this.a=null
this.c=$},
cxR(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c8(8,null,!1,y.ak),s=C.c8(4,null,!1,y.Z)
return new A.bpK(d,e,new A.bpQ(),new A.bpU(),new A.bpM(x,w),new A.bpW(v,u),t,s,new Uint8Array(4))},
cKj(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bpK:function bpK(d,e,f,g,h,i,j,k,l){var _=this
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
_.bN=$
_.bA=null
_.a3=_.C=$
_.ab=null
_.ao=$},
bpX:function bpX(){},
cKg(d){var x=new A.a4W(d)
x.b=254
x.c=0
x.d=-8
return x},
a4W:function a4W(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f8(d,e,f){return D.i.kd(D.i.Y(d+2*e+f+2,2),32)},
d75(d){var x,w=C.b([A.f8(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.f8(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.f8(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.f8(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xG(x*32,4,w)},
d6Y(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cA(d,null,0),r=s.KH(),q=A.f8(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KH()
r=A.f8(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.KH()
q=A.f8(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KH()
r=A.f8(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d6W(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.vE(v,u,u+4,x)}},
cxS(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.ql()[v+J.K(d.a,d.d+(-32+u))]
J.cj(d.a,d.d+(x+u),t)}x+=32}},
d73(d){A.cxS(d,4)},
d74(d){A.cxS(d,8)},
d72(d){A.cxS(d,16)},
d71(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.f8(v,u,t))
x=A.f8(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.f8(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.f8(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.f8(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.f8(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.f8(o,p,q))},
d70(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.f8(w,v,u))
x=A.f8(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.f8(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.f8(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.f8(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.f8(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.f8(q,p,p))},
d77(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.kd(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.kd(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.kd(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.kd(D.i.Y(r+q+1,1),32))
d.m(0,96,A.f8(v,w,x))
d.m(0,64,A.f8(w,x,u))
p=A.f8(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.f8(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.f8(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.f8(s,r,q))},
d76(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,D.i.kd(D.i.Y(w+v+1,1),32))
x=D.i.kd(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.kd(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.kd(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.f8(w,v,u))
x=A.f8(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.f8(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.f8(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.f8(s,r,q))
d.m(0,99,A.f8(r,q,p))},
d6Z(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.kd(D.i.Y(w+v+1,1),32))
x=D.i.kd(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.kd(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.f8(w,v,u))
x=A.f8(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.f8(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d6X(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.kd(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.kd(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.kd(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.kd(D.i.Y(u+v+1,1),32))
d.m(0,3,A.f8(s,r,q))
d.m(0,2,A.f8(t,s,r))
p=A.f8(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.f8(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.f8(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.f8(u,v,w))},
d7i(d){var x
for(x=0;x<16;++x)d.q9(x*32,16,d,-32)},
d7g(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vE(u,t,t+16,v)
x+=32}},
bpO(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.vE(w,v,v+16,d)}},
d78(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bpO(D.i.Y(x,5),d)},
d7a(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bpO(D.i.Y(x,4),d)},
d79(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bpO(D.i.Y(x,4),d)},
d7b(d){A.bpO(128,d)},
d7j(d){var x
for(x=0;x<8;++x)d.q9(x*32,8,d,-32)},
d7h(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vE(u,t,t+8,v)
x+=32}},
bpP(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.vE(w,v,v+8,d)}},
d7c(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bpP(D.i.Y(x,4),d)},
d7d(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bpP(D.i.Y(x,3),d)},
d7e(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bpP(D.i.Y(x,3),d)},
d7f(d){A.bpP(128,d)},
Er(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bpN(d,e,f,g,h){A.Er(d,0,0,e,f+g)
A.Er(d,0,1,e,f+h)
A.Er(d,0,2,e,f-h)
A.Er(d,0,3,e,f-g)},
d7_(){var x,w,v,u
if(!$.cKh){for(x=-255;x<=255;++x){w=$.aPI()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.ctu()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.ctv()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.ctw()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.ql()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cKh=!0}},
bpL:function bpL(){},
d6V(){var x,w=J.k5(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a4V(w)},
d7y(){var x,w,v,u,t=new Uint8Array(3),s=J.k5(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.k5(8,x)
for(u=0;u<8;++u)v[u]=A.d6V()
s[w]=v}D.T.ir(t,0,3,255)
return new A.bpV(t,s)},
bpQ:function bpQ(){this.d=$},
bpU:function bpU(){},
bpW:function bpW(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a4V:function a4V(d){this.a=d},
bpV:function bpV(d,e){this.a=d
this.b=e},
bpM:function bpM(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
LC:function LC(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
aw6:function aw6(){this.b=this.a=0},
aw8:function aw8(d,e,f){this.a=d
this.b=e
this.c=f},
aw7:function aw7(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
aw9:function aw9(d,e,f){this.a=d
this.b=e
this.c=f},
cxT(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.aw4(d,u)
u=t.d=J.dS(D.ct.gal(u),0,null)
x=d.cs()
u.$flags&2&&C.I(u)
u[0]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[1]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[2]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[3]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[4]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[5]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[6]=x
x=d.cs()
u.$flags&2&&C.I(u)
u[7]=x
return new A.a4X(t,e,w,v)},
Es(d,e){return D.i.Y(d+D.i.ej(1,e)-1,e)},
a4X:function a4X(d,e,f,g){var _=this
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
ame:function ame(d,e,f,g){var _=this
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
aw4:function aw4(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bpR:function bpR(d,e){this.a=d
this.b=e},
bpS(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
AB(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
LE(d){if(d<0)return 0
if(d>255)return 255
return d},
bpT(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d7k(d,e,f){return 4278190080},
d7l(d,e,f){return e},
d7q(d,e,f){return d[f]},
d7r(d,e,f){return d[f+1]},
d7s(d,e,f){return d[f-1]},
d7t(d,e,f){var x=d[f]
return A.AB(A.AB(e,d[f+1]),x)},
d7u(d,e,f){return A.AB(e,d[f-1])},
d7v(d,e,f){return A.AB(e,d[f])},
d7w(d,e,f){return A.AB(d[f-1],d[f])},
d7x(d,e,f){return A.AB(d[f],d[f+1])},
d7m(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.AB(A.AB(e,x),A.AB(w,v))},
d7n(d,e,f){var x=d[f],w=d[f-1]
return A.bpT(x>>>24,e>>>24,w>>>24)+A.bpT(x>>>16&255,e>>>16&255,w>>>16&255)+A.bpT(x>>>8&255,e>>>8&255,w>>>8&255)+A.bpT(x&255,e&255,w&255)<=0?x:e},
d7o(d,e,f){var x=d[f],w=d[f-1]
return(A.LE((e>>>24)+(x>>>24)-(w>>>24))<<24|A.LE((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.LE((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.LE((e&255)+(x&255)-(w&255)))>>>0},
d7p(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.AB(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.LE(u+D.i.b4(u-(t>>>24),2))<<24|A.LE(x+D.i.b4(x-(t>>>16&255),2))<<16|A.LE(w+D.i.b4(w-(t>>>8&255),2))<<8|A.LE(v+D.i.b4(v-(t&255),2)))>>>0},
LD:function LD(d,e){this.a=d
this.b=e},
aw5:function aw5(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bqF:function bqF(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a55:function a55(){},
amf:function amf(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cFA(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.als(x,w,new Int16Array(128))
x.a_A(0)
return x},
d_G(){var x,w=J.k5(5,y.x)
for(x=0;x<5;++x)w[x]=A.cFA()
return new A.Zr(w)},
als:function als(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Zr:function Zr(d){this.a=d},
SO:function SO(d,e){this.a=d
this.b=e},
awr:function awr(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
amg:function amg(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
awq:function awq(){this.b=this.a=null},
cFD(d){return new A.ZF(d.a,d.b,D.T.jp(d.c,0))},
b3A:function b3A(d,e){this.a=d
this.b=e},
ZF:function ZF(d,e,f){this.a=d
this.b=e
this.c=f},
ip(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nq(null,null,null,d,k,h,g,0)
x.gj7().push(x)
x.adC(o,i,e,f,j,l,m,n,p)
return x},
Pm(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Yr(t)
x=d.c
x=x==null?u:A.cFD(x)
w=d.w
v=d.r
t=new A.nq(u,x,t,u,v,w,d.y,d.z)
t.aHd(d,e,f,g)
return t},
CE(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pJ(0,f)
x=d.e
x=x==null?t:A.Yr(x)
w=d.c
w=w==null?t:A.cFD(w)
v=d.w
u=d.r
s=new A.nq(s,w,x,t,u,v,d.y,d.z)
s.aHb(d,e,f)
return s},
akA:function akA(d,e){this.a=d
this.b=e},
nq:function nq(d,e,f,g,h,i,j,k){var _=this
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
b4o:function b4o(d,e){this.a=d
this.b=e},
b4n:function b4n(){},
mx:function mx(){},
d0e(d,e,f){return new A.Pp(new Uint16Array(d*e*f),d,e,f)},
Pp:function Pp(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d0f(d,e,f){return new A.Pq(new Float32Array(d*e*f),d,e,f)},
Pq:function Pq(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZL:function ZL(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZM:function ZM(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZN:function ZN(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZO:function ZO(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Pr:function Pr(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Ps:function Ps(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Pt:function Pt(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d0g(d,e,f){return new A.Pu(new Uint32Array(d*e*f),d,e,f)},
Pu:function Pu(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Pv:function Pv(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cFS(d,e,f){return new A.Pw(new Uint8Array(d*e*f),null,d,e,f)},
Pw:function Pw(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
amh:function amh(d,e){this.a=d
this.b=e},
bcW:function bcW(){},
aqe:function aqe(d,e,f){this.c=d
this.a=e
this.b=f},
aqf:function aqf(d,e,f){this.c=d
this.a=e
this.b=f},
aqg:function aqg(d,e,f){this.c=d
this.a=e
this.b=f},
aqh:function aqh(d,e,f){this.c=d
this.a=e
this.b=f},
aqi:function aqi(d,e,f){this.c=d
this.a=e
this.b=f},
aqj:function aqj(d,e,f){this.c=d
this.a=e
this.b=f},
aql:function aql(d,e,f){this.c=d
this.a=e
this.b=f},
a0U:function a0U(d,e,f){this.c=d
this.a=e
this.b=f},
cHw(d){return new A.uz(new Uint8Array(C.cC(d.c)),d.a,d.b)},
uz:function uz(d,e,f){this.c=d
this.a=e
this.b=f},
cwB(d){return new A.JE(-1,0,-d.c,d)},
JE:function JE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwC(d){return new A.JF(-1,0,-d.c,d)},
JF:function JF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwD(d){return new A.JG(-1,0,-d.c,d)},
JG:function JG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwE(d){return new A.JH(-1,0,-d.c,d)},
JH:function JH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwF(d){return new A.JI(-1,0,-d.c,d)},
JI:function JI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwG(d){return new A.JJ(-1,0,-d.c,d)},
JJ:function JJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uE(d,e,f,g,h){d.fY(0,e-1,f)
return new A.be1(d,e,e+g-1,f+h-1)},
be1:function be1(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a1j(d){return new A.JK(-1,0,0,-1,0,d)},
JK:function JK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cwH(d){return new A.JL(-1,0,-d.c,d)},
JL:function JL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1k(d){return new A.JM(-1,0,0,-2,0,d)},
JM:function JM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cwI(d){return new A.JN(-1,0,-d.c,d)},
JN:function JN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1l(d){return new A.JO(-1,0,0,-(d.c<<2>>>0),d)},
JO:function JO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
be2(d){return new A.JP(-1,0,-d.c,d)},
JP:function JP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fc:function fc(){},
dgS(d,e){switch(e.a){case 0:A.aPa(d)
break
case 1:A.dgV(d)
break
case 2:A.dgT(d)
break}return d},
dgV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj7().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b4(q,2)
t=d.a
if((t==null?i:t.geI())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dX(m,n,i)
if(l==null)l=new A.fc()
t=u.a
k=t==null?i:t.dX(m,o,i)
if(k==null)k=new A.fc()
j=l.ge5(l)
l.se5(0,k.ge5(k))
k.se5(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dX(m,n,i)
if(l==null)l=new A.fc()
t=u.a
k=t==null?i:t.dX(m,o,i)
if(k==null)k=new A.fc()
j=l.gaA(l)
l.saA(0,k.gaA(k))
k.saA(0,j)
j=l.gaL()
l.saL(k.gaL())
k.saL(j)
j=l.gaM(l)
l.saM(0,k.gaM(k))
k.saM(0,j)
j=l.gaK(l)
l.saK(0,k.gaK(k))
k.saK(0,j)}}return d},
aPa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj7().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b4(r,2)
t=d.a
if((t==null?h:t.geI())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dX(l,n,h)
if(k==null)k=new A.fc()
t=u.a
j=t==null?h:t.dX(m,n,h)
if(j==null)j=new A.fc()
i=k.ge5(k)
k.se5(0,j.ge5(j))
j.se5(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dX(l,n,h)
if(k==null)k=new A.fc()
t=u.a
j=t==null?h:t.dX(m,n,h)
if(j==null)j=new A.fc()
i=k.gaA(k)
k.saA(0,j.gaA(j))
j.saA(0,i)
i=k.gaL()
k.saL(j.gaL())
j.saL(i)
i=k.gaM(k)
k.saM(0,j.gaM(j))
j.saM(0,i)
i=k.gaK(k)
k.saK(0,j.gaK(j))
j.saK(0,i)}}return d},
dgT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj7().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b4(q,2)
if((s?g:t.geI())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dX(k,m,g)
if(j==null)j=new A.fc()
t=u.a
i=t==null?g:t.dX(l,o,g)
if(i==null)i=new A.fc()
h=j.ge5(j)
j.se5(0,i.ge5(i))
i.se5(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dX(k,m,g)
if(j==null)j=new A.fc()
t=u.a
i=t==null?g:t.dX(l,o,g)
if(i==null)i=new A.fc()
h=j.gaA(j)
j.saA(0,i.gaA(i))
i.saA(0,h)
h=j.gaL()
j.saL(i.gaL())
i.saL(h)
h=j.gaM(j)
j.saM(0,i.gaM(i))
i.saM(0,h)
h=j.gaK(j)
j.saK(0,i.gaK(i))
i.saK(0,h)}}return d},
b0f:function b0f(d,e){this.a=d
this.b=e},
cm(d){return new A.ZP(d)},
ZP:function ZP(d){this.a=d},
db(d,e,f,g){var x=J.ap(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mB(d,g,Math.min(w,x),g,e)},
cA(d,e,f){var x=d.a,w=d.d,v=J.bV(x),u=e==null?d.c:d.d+f+e
return new A.mB(x,d.b,Math.min(v,u),w+f,d.e)},
mB:function mB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qY(d,e){return new A.aq_(d,new Uint8Array(e))},
aq_:function aq_(d,e){this.a=0
this.b=d
this.c=e},
R9:function R9(d,e){this.a=d
this.b=e},
cHb(d){return new Int8Array(d)},
d2f(d){return new Uint16Array(d)},
d6M(d){throw C.t(C.bq("Uint64List not supported on the web."))},
d0s(d,e,f){return J.ctW(d,e,f)},
cK_(d,e){return J.p9(d,e,null)},
d_4(d){return J.ctT(d,0,null)},
d_5(d){return d.a_W(0,0,null)},
dh4(d){var x,w,v,u,t=d.gA(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
yi(d,e){var x,w,v=J.ap(d),u=v.gA(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hk[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hk[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hk[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hk[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hk[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hk[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hk[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hk[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hk[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
czx(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbW(0)
if(k==null)k=e.gbw(0)
if(h==null)h=d.gbW(0)<e.gbW(0)?d.gbW(0):e.gbW(0)
if(g==null)g=d.gbw(0)<e.gbw(0)?d.gbw(0):e.gbw(0)
x=f===B.vJ
if(!x&&d.goW())d=d.a0G(d.go5())
w=k/g
v=l/h
u=y.p
t=J.k5(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.F(s*w)
r=J.k5(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.F(q*v)
if(x)A.dbd(e,d,i,j,h,g,r,t,null,B.EK)
else A.daH(e,d,i,j,h,g,r,t,f,!1,null,B.EK)
return d},
dbd(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fc()
e.u7(f+u,v,x)}},
daH(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fc()
A.dgs(e,f+u,v,x,null,l,!1,n,o)}},
dgs(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.apx(a6,a7))return a5
if(b0===B.vJ||a5.goW())if(a5.apx(a6,a7)){a5.n3(a6,a7).hH(0,a8)
return a5}x=a8.ghS()
w=a8.ghG()
v=a8.ghP()
u=a8.gA(a8)<4?1:a8.ghZ()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n3(a6,a7)
r=s.ghS()
q=s.ghG()
p=s.ghP()
o=s.ghZ()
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
l=D.k.au(t,0.01,1)
m=t<0
h=m?0:1
g=D.k.au(x/l*h,0,0.99)
h=D.k.au(t,0.01,1)
l=m?0:1
f=D.k.au(w/h*l,0,0.99)
l=D.k.au(t,0.01,1)
m=m?0:1
e=D.k.au(v/l*m,0,0.99)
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
s.shS(x*t+r*o*a4)
s.shG(w*t+q*o*a4)
s.shP(v*t+p*o*a4)
s.shZ(t+o*a4)
return a5},
dgL(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaK(0)===0)return d
x=D.k.au(Math.min(g,h),0,d.gbW(0)-1)
w=D.k.au(Math.min(i,j),0,d.gbw(0)-1)
v=D.k.au(Math.max(g,h),0,d.gbW(0)-1)-x+1
u=D.k.au(Math.max(i,j),0,d.gbw(0)-1)-w+1
if(e)t=f.gaK(0)===255
else t=!0
if(t){s=d.a.ob(0,x,w,v,u)
for(t=s.a;s.v();)t.hH(0,f)}else{r=f.gaK(0)/255
s=d.a.ob(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.v();){l=m.gaA(m)
k=!D.T.gae(t)?t[0]:0
m.saA(0,l*o+k*r)
k=m.gaL()
l=q?t[1]:0
m.saL(k*o+l*r)
l=m.gaM(m)
k=n?t[2]:0
m.saM(0,l*o+k*r)
k=m.gaK(m)
m.saK(0,k*(1-(p?t[3]:255)))}}return d},
cZD(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
for(x=1;x<=a3;)x=x<<1>>>0
x=x>>>1
w=x>>>1
v=C.b([0,0],y.t)
for(u=a4.$flags|0,t=x,x=w;x>=1;t=x,x=w){s=a5+a9*(a8-t)
r=a9*x
q=a9*t
p=a7*x
o=a7*t
for(n=(a6&x)>>>0!==0,m=a7*(a6-t),l=a5;l<=s;l+=q){k=l+m
for(j=l;j<=k;j+=o){i=j+p
h=j+r
g=h+p
if(a2){A.Yy(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Yy(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Yy(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Yy(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Yz(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Yz(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Yz(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Yz(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Yy(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Yz(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Yy(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Yz(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Yy(d,e,f){var x,w,v,u,t=$.p7()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qm()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Yz(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cOa(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b57().asY(d))return new A.PT()
x=new A.a1o(A.cw1())
if(x.Ei(d))return x
w=new A.b1X()
w.f=A.db(d,!1,n,0)
w.a=new A.akK(C.b([],y.b))
if(w.abW())return w
v=new A.awq()
if(v.Ei(d))return v
u=new A.bot()
if(u.Z6(A.db(d,!1,n,0))!=null)return u
if(A.cwR(d).c===943870035)return new A.bf7()
if(A.cZC(d))return new A.aZz()
if(A.cus(A.db(d,!1,n,0)))return new A.Ww(!1)
t=new A.bog()
s=A.db(d,!1,n,0)
r=t.a=new A.avq(B.uI)
r.mW(0,s)
if(r.apZ())return t
q=new A.alI()
r=A.db(d,!1,n,0)
q.a=r
r=A.cFE(r)
q.b=r
if(r!=null)return q
p=new A.bfd()
if(p.kg(d)!=null)return p
o=new A.bep(C.b([],y.T))
if(o.Ei(d))return o
return n},
aP1(d){var x=A.cOa(d)
return x==null?null:x.lr(0,d,null)},
dju(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cyO==null){x=$.cyO=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cyO,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dh8(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aE(0,274)){x=d8.h(0,d7).gh3(0)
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
r=A.ip(d6,d6,B.aI,0,B.bS,s,d6,0,3,d6,B.aI,t,!1)
r.e=A.Yr(d8)
r.gtp().h(0,d7).sh3(0,d6)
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
e=n[D.i.ii(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.ii(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eX(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eX(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eX(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eX(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eX(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eX(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eX(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eX(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.ii(g,l)
b2=D.i.ii(g,a8)
b3=D.i.ii(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.ii(d,m)
b7=D.i.ii(d,a7)
b8=D.i.ii(d,a9)
a1=e[b6]<<8>>>0
b9=b4[b7]-128
c0=b5[b8]-128
a0=D.i.Y(a1+359*c0+128,8)
c1=D.i.au((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1-88*b9-183*c0+128,8)
c2=D.i.au((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1+454*b9+128,8)
c3=D.i.au((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.eX(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eX(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eX(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eX(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eX(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eX(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eX(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eX(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.cm("Unsupported color mode (4 components)"))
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
b1=D.i.ii(g,l)
b2=D.i.ii(g,a8)
b3=D.i.ii(g,b0)
c8=D.i.ii(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.ii(d,m)
b7=D.i.ii(d,a7)
b8=D.i.ii(d,a9)
d1=D.i.ii(d,c6)
if(x){d2=e[b6]
d3=b4[b7]
a1=b5[b8]
d4=c9[d1]}else{a1=e[b6]
b9=b4[b7]
c0=b5[b8]
d4=c9[d1]
d0=c0-128
d2=255-D.i.au(D.k.F(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.F(D.k.au(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.au(D.k.F(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
c1=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(d3*d4,8)
c2=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(a1*d4,8)
c3=(d0&2147483647)-((d0&2147483648)>>>0)
if(f){d0=r.a
if(d0!=null)d0.eX(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eX(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eX(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eX(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eX(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eX(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eX(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eX(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cm("Unsupported color mode"))}return r},
d7S(d,e,f,g,h,i){A.d7P(i,d,e,f,g,h,!0,i)},
d7T(d,e,f,g,h,i){A.d7Q(i,d,e,f,g,h,!0,i)},
d7R(d,e,f,g,h,i){A.d7O(i,d,e,f,g,h,!0,i)},
SN(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cj(f.a,f.d+x,w+v)}},
d7P(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.db(d,!1,v,u),r=A.db(d,!1,v,u),q=A.cA(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.SN(A.cA(s,v,1),q,A.cA(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.SN(s,A.cA(q,v,x),r,1,!0)
A.SN(A.cA(s,v,1),q,A.cA(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d7Q(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.db(d,!1,x,w),t=A.db(k,!1,x,w),s=A.cA(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.SN(A.cA(u,x,1),s,A.cA(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.SN(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d7O(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.db(d,!1,s,r),o=A.db(k,!1,s,r),n=A.cA(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.SN(A.cA(p,s,1),n,A.cA(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.SN(p,A.cA(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cj(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
deL(d){var x="ifd0",w=A.CE(d,!1,!1)
if(!d.gtp().h(0,x).a.aE(0,274)||d.gtp().h(0,x).gh3(0)===1)return w
w.e=A.Yr(d.gtp())
w.gtp().h(0,x).sh3(0,null)
switch(d.gtp().h(0,x).gh3(0)){case 2:return A.aPa(w)
case 3:return A.dgS(w,B.akz)
case 4:return A.aPa(A.MH(w,180))
case 5:return A.aPa(A.MH(w,90))
case 6:return A.MH(w,90)
case 7:return A.aPa(A.MH(w,-90))
case 8:return A.MH(w,-90)}return w},
cNJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goW()
if(d.gtp().h(0,"ifd0").a.aE(0,274)&&d.gtp().h(0,"ifd0").gh3(0)!==1)d=A.deL(d)
x=D.k.af(e*(d.gbw(0)/d.gbW(0)))
if(e<=0)e=D.k.af(x*(d.gbW(0)/d.gbw(0)))
w=x
if(e===d.gbW(0)&&x===d.gbw(0))return A.CE(d,!1,!1)
v=new Int32Array(e)
u=d.gbW(0)/e
for(t=0;t<e;++t)v[t]=D.k.F(t*u)
s=d.gj7().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.Pm(n,x,!0,e)
l=q==null
if(!l)q.mC(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geI())!=null)for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.n3(l,g)
l=D.k.F(l.ge5(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lK(t,h,l)}}else for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dX(l,g,f)
m.u7(t,h,l==null?new A.fc():l)}}}q.toString
return q},
MH(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goW()
if(D.i.ah(a6,90)===0)switch(D.i.b4(a6,90)){case 1:return A.ddJ(a7)
case 2:return A.ddH(a7)
case 3:return A.ddI(a7)
default:return A.CE(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gbW(0)
t=a7.gbW(0)
s=a7.gbw(0)
r=a7.gbw(0)
q=0.5*a7.gbW(0)
p=0.5*a7.gbw(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gj7().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.CN()
if(h==null){g=D.k.F(s)
h=A.Pm(a7,D.k.F(r),!0,g)}if(t)l=h
for(t=h.a,t=t.ga9(t);t.v();){f=t.gP(t)
e=f.gia(f)
d=f.giv(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.u7(e,d,i.aye(a1,a2,B.ao1))}}l.toString
return l},
ddJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=v==null
r=s?k:v.CN()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Pm(t,q==null?0:q,!0,o)}if(s)v=r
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
s=s==null?k:s.dX(m,n-l,k)
r.u7(l,m,s==null?new A.fc():s);++l}++m}}v.toString
return v},
ddH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.CN()
if(n==null)n=A.CE(t,!0,!0)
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
r=r==null?k:r.dX(p-l,s,k)
n.u7(l,m,r==null?new A.fc():r);++l}++m}}v.toString
return v},
ddI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.CN()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Pm(t,p==null?0:p,!0,n)}if(s)v=q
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
p=p==null?k:p.dX(s,l,k)
q.u7(l,m,p==null?new A.fc():p);++l}++m}}v.toString
return v},
dfa(a8,a9,b0,b1,b2){var x,w=a8.gia(a8)-a9,v=a8.giv(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gia(a8)+1-a9,s=a8.giv(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gia(a8)+1-a9,p=a8.giv(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gia(a8)-a9,m=a8.giv(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gia(a8)+0.5-a9,j=a8.giv(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gia(a8)+0.5-a9,g=a8.giv(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gia(a8)-a9,d=a8.giv(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gia(a8)+1-a9,a2=a8.giv(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gia(a8)+0.5-a9,a5=a8.giv(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cnO(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dku(d){$.cBf().m(0,0,d)
return $.cSY()[0]},
cPB(d,e,f,g){return(D.i.au(d,0,255)|D.i.au(e,0,255)<<8|D.i.au(f,0,255)<<16|D.i.au(g,0,255)<<24)>>>0},
vv(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdw(),q=d.geI(),p=q==null?null:q.gdw()
if(p==null)p=d.gdw()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gja():d.h(0,0)
e.m(0,0,A.aOV(C.lb(d.h(0,0))?D.k.eE(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aOV(d.h(0,v),p,r))
else if(x===2){u=A.aOV(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aOV(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aOV(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
qh(d,e,f,g,h){var x,w,v=d.geI(),u=v==null?null:v.gdw()
if(u==null)u=d.gdw()
v=h==null
x=v?null:h.gdw()
f=x==null?f:x
if(f==null)f=d.gdw()
x=v?null:h.gA(h)
g=x==null?g:x
if(g==null)g=d.gA(d)
if(e==null)e=0
if(f===u&&g===d.gA(d)){if(v)return d.ea(0)
h.hH(0,d)
return h}switch(f.a){case 3:if(v)w=new A.yG(new Uint8Array(g))
else w=h
return A.vv(d,w,e)
case 0:return A.vv(d,v?new A.NW(g,0):h,e)
case 1:return A.vv(d,v?new A.NY(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.O_(g,new Uint8Array(v))}else w=h
return A.vv(d,w,e)
case 4:if(v)w=new A.NX(new Uint16Array(g))
else w=h
return A.vv(d,w,e)
case 5:if(v)w=new A.NZ(new Uint32Array(g))
else w=h
return A.vv(d,w,e)
case 6:if(v)w=new A.NU(new Int8Array(g))
else w=h
return A.vv(d,w,e)
case 7:if(v)w=new A.NS(new Int16Array(g))
else w=h
return A.vv(d,w,e)
case 8:if(v)w=new A.NT(new Int32Array(g))
else w=h
return A.vv(d,w,e)
case 9:if(v)w=new A.NP(new Uint16Array(g))
else w=h
return A.vv(d,w,e)
case 10:if(v)w=new A.NQ(new Float32Array(g))
else w=h
return A.vv(d,w,e)
case 11:if(v)w=new A.NR(new Float64Array(g))
else w=h
return A.vv(d,w,e)}},
jX(d){return 0.299*d.gaA(d)+0.587*d.gaL()+0.114*d.gaM(d)},
cNB(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hq(d){var x,w,v,u=$.cBe()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cSW()[0]
if(d===0)return x>>>16
if($.im==null)A.j4()
w=$.cF0.dj()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d_2(x)},
d_2(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n5(t+(D.i.eB(1,x-1)-1)+(D.i.fT(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
j4(){var x,w,v,u,t=$.im
if(t!=null)return t
x=new Uint32Array(65536)
$.im=J.ctT(D.ct.gal(x),0,null)
t=new Uint16Array(512)
$.cF0.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d_3(w)
t=$.im
t.toString
return t},
d_3(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[79]
A=a.updateHolder(c[76],A)
B=c[82]
A.b3q.prototype={
aH3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.eB(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.brF.prototype={}
A.ckA.prototype={
bdo(d,e,f,g){var x,w,v,u,t,s=null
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
if((t>>>5&1)!==0){d.ac()
return!1}if(s!=null)e.lh(s)
x=new A.aq0(new Uint8Array(32768),B.lR)
new A.b4y(d,x).aWh()
s=J.dS(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ac()}if(s!=null)e.lh(s)
return!0}}
A.brG.prototype={}
A.ckB.prototype={
anH(d,e){var x=A.cwt(B.k5,32768)
this.anJ(A.am6(d,B.lR,null,null),x,e,!1,null)
return x.U8()},
anJ(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k5
x=(D.i.au(15,0,15)-8<<4|8)>>>0
e.bb(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bb(u)
t=d.c
s=A.dh4(d)
d.c=t
u=f==null?6:f
A.cYk(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k5){e.bb(r)
e.bb(q)
e.bb(p)
e.bb(u)}else{e.bb(u)
e.bb(p)
e.bb(q)
e.bb(r)}}}
A.Ti.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.aWa.prototype={
aN7(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aPV(d)
if(x==null)return!1
$.we.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.ej(1,e)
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
t.bN=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cSG()
u=t.R8
u.a=w
u.c=$.cSF()
u=t.RG
u.a=v
u.c=$.cSE()
t.am=t.ao=0
t.ab=8
t.adJ()
t.ay=2*t.Q
D.dx.ir(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aN6(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Wz()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.va&&t.c!==666
else s=w}else s=w
if(s){switch($.we.dj().e){case 0:v=t.aNa(d)
break
case 1:v=t.aN8(d)
break
case 2:v=t.aN9(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c4i){t.kC(2,3)
t.Cw(256,B.rx)
t.al3()
s=t.ab
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kC(2,3)
t.Cw(256,B.rx)
t.al3()}t.ab=7}else{t.aiG(0,0,!1)
if(d===B.c4j){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Wz()}}if(d!==B.oe)return 0
return 1},
adJ(){var x=this,w=x.p1
w===$&&C.a()
D.dx.ir(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dx.ir(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dx.ir(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a3=x.bA=x.C=0},
YP(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cDV(d,v[t+1],v[t],r))++t
if(A.cDV(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
agJ(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aJd(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.agJ(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.agJ(x,u)
v.RG.VP(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.zf[w]*2+1]!==0)break}u=v.bA
u===$&&C.a()
v.bA=u+(3*(w+1)+5+5+4)
return w},
b4d(d,e,f){var x,w,v,u=this
u.kC(d-257,5)
x=e-1
u.kC(x,5)
u.kC(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kC(v[B.zf[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.ahh(v,d-1)
v=u.p2
v===$&&C.a()
u.ahh(v,x)},
ahh(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kC(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kC(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kC(q[32]&65535,q[33]&65535)
n.kC(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kC(q[34]&65535,q[35]&65535)
n.kC(t-3,3)}else{q===$&&C.a()
n.kC(q[36]&65535,q[37]&65535)
n.kC(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b1j(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dY(x,w,w+f,d,e)
v.x=v.x+f},
pp(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
Cw(d,e){var x=d*2
this.kC(e[x]&65535,e[x+1]&65535)},
kC(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.eB(d,v)&65535)>>>0
w.pp(v)
w.pp(A.qg(v,8))
w.ao=A.qg(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.eB(d,v)&65535)>>>0
w.am=v+e}},
HF(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bN
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qg(d,8)
r.$flags&2&&C.I(r)
r[x+w*2]=v
v=s.f
w=s.bN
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
r[x]=w+1}else{r=s.a3
r===$&&C.a()
s.a3=r+1
r=s.p1
r===$&&C.a()
x=(B.PA[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cL0(d-1)*2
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
u+=w[t*2]*(5+B.rs[t])}u=A.qg(u,3)
w=s.a3
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a9N(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&C.a()
if(q!==0){x=0
do{q=r.f
q===$&&C.a()
w=r.bN
w===$&&C.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&C.a()
u=q[w+x]&255;++x
if(v===0)r.Cw(u,d)
else{t=B.PA[u]
r.Cw(t+256+1,d)
s=B.Mj[t]
if(s!==0)r.kC(u-B.aHK[t],s);--v
t=A.cL0(v)
r.Cw(t,e)
s=B.rs[t]
if(s!==0)r.kC(v-B.b66[t],s)}}while(x<r.y2)}r.Cw(256,d)
r.ab=d[513]},
azg(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qg(u,2)?0:1},
al3(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pp(w)
x.pp(A.qg(w,8))
x.am=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pp(w)
x.ao=A.qg(x.ao,8)
x.am=x.am-8}},
a8x(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pp(w)
x.pp(A.qg(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pp(w)}x.am=x.ao=0},
wm(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.azg()
s.p4.VP(s)
s.R8.VP(s)
v=s.aJd()
w=s.bA
w===$&&C.a()
u=A.qg(w+3+7,3)
w=s.C
w===$&&C.a()
t=A.qg(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.aiG(x,r,d)
else if(t===u){s.kC(2+(d?1:0),3)
s.a9N(B.rx,B.Q_)}else{s.kC(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b4d(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a9N(x,r)}s.adJ()
if(d)s.a8x()
s.fr=s.id
s.Wz()},
aNa(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.va;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.WZ()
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
s.wm(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wm(!1)}r=d===B.oe
s.wm(r)
return r?3:1},
aiG(d,e,f){var x,w=this
w.kC(f?1:0,3)
w.a8x()
w.ab=8
w.pp(e)
w.pp(A.qg(e,8))
x=(~e>>>0)+65536&65535
w.pp(x)
w.pp(A.qg(x,8))
x=w.ax
x===$&&C.a()
w.b1j(x,d,e)},
WZ(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.T.dY(w,0,x,w,x)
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
r=n.b1L(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.eB(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aN8(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.va,w=$.we.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.WZ()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.eB(u,t)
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
if(u!==2)m.fx=m.ael(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.HF(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.we.b
if(s===$.we)C.aA(C.amA(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.eB(s,r)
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
r=D.i.eB(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.HF(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wm(!1)}x=d===B.oe
m.wm(x)
return x?3:1},
aN9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.va,w=$.we.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.WZ()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.eB(u,t)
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
if(v!==0){s=$.we.b
if(s===$.we)C.aA(C.amA(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.ael(v)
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
n=l.HF(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.eB(s,r)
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
if(n)l.wm(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.HF(0,u[t-1]&255))l.wm(!1)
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
l.HF(0,x[w-1]&255)
l.go=0}x=d===B.oe
l.wm(x)
return x?3:1},
ael(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.we.dj().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.we.dj().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.we.dj().a)i=i>>>2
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
b1L(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iG(f)
u=v.gA(0)
if(u===0)return 0
t=v.h6()
s=t.length
if(u>s)u=s
D.T.hm(d,e,e+u,t)
r.e+=u
r.d=A.yi(t,r.d)
return u},
Wz(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.at9(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aPV(d){switch(d){case 0:return new A.tq(0,0,0,0,0)
case 1:return new A.tq(4,4,8,4,1)
case 2:return new A.tq(4,5,16,8,1)
case 3:return new A.tq(4,6,32,32,1)
case 4:return new A.tq(4,4,16,16,2)
case 5:return new A.tq(8,16,32,32,2)
case 6:return new A.tq(8,16,128,128,2)
case 7:return new A.tq(8,32,128,256,2)
case 8:return new A.tq(32,128,258,1024,2)
case 9:return new A.tq(32,258,258,4096,2)}return null}}
A.tq.prototype={}
A.bP0.prototype={
aPE(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bA
o===$&&C.a()
a0.bA=o+h*(r+i)
if(p){o=a0.C
o===$&&C.a()
a0.C=o+h*(w[k]+i)}}if(m===0)return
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
if(o!==r){k=a0.bA
k===$&&C.a()
a0.bA=k+(r-o)*d[s]
d[p]=r}--l}}},
VP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bA
l===$&&C.a()
d.bA=l-1
if(o){l=d.C
l===$&&C.a()
d.C=l-w[n+1]}}h.b=p
for(q=D.i.b4(n,2);q>=1;--q)d.YP(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.YP(g,1)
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
d.YP(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aPE(d)
A.d8F(g,p,d.rx)}}
A.cfg.prototype={}
A.b4y.prototype={
grX(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aWh(){var x,w,v=this
v.e=v.d=0
if(v.grX()==null)return
while(!0){x=v.grX()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b_S())return}},
b_S(){var x,w,v,u=this,t=u.grX()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pq(3)
switch(D.i.Y(v,1)){case 0:if(u.b0a()===-1)return!1
break
case 1:if(u.aam($.cQI(),$.cQH())===-1)return!1
break
case 2:if(u.b_Y()===-1)return!1
break
default:return!1}return(v&1)===0},
pq(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grX()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grX()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eB(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ej(1,d)
t.d=D.i.ii(w,d)
t.e=x-d
return(w&u-1)>>>0},
Z4(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grX()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grX()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eB(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eB(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ii(v,s)
r.e=w-s
return t&65535},
b0a(){var x,w,v=this
v.e=v.d=0
x=v.pq(16)
w=v.pq(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grX().gA(0))return-1
v.c.boU(v.grX().iG(x))
return 0},
b_Y(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pq(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pq(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pq(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pq(3)
if(t===-1)return-1
v[B.zf[u]]=t}s=A.alr(v)
r=m+x
q=new Uint8Array(r)
p=J.dS(D.T.gal(q),0,m)
o=J.dS(D.T.gal(q),m,x)
if(n.aMn(r,s,q)===-1)return-1
return n.aam(A.alr(p),A.alr(o))},
aam(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.Z4(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bb(w&255)
continue}v=w-257
u=B.bik[v]+p.pq(B.bku[v])
t=p.Z4(e)
if(t<0||t>29)return-1
s=B.biw[t]+p.pq(B.rs[t])
for(r=-s;u>s;){x.lh(x.ix(r))
u-=s}if(u===s)x.lh(x.ix(r))
else x.lh(x.a6A(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grX()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.au(r,0,q)}return 0},
aMn(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.Z4(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pq(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pq(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pq(7)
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
A.brE.prototype={
zR(d){var x=A.cwt(B.lR,32768)
B.adi.bdo(A.am6(d,B.k5,null,null),x,!1,!1)
return x.U8()}}
A.ayE.prototype={
anE(d,e,f){var x=A.cwt(B.k5,32768)
B.w9.anJ(A.am6(d,B.lR,null,null),x,e,!1,null)
return x.U8()},
qX(d){return this.anE(d,null,15)}}
A.afa.prototype={
L(){return"ByteOrder."+this.b}}
A.b4E.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aAZ(d,e){var x=this.b
if(x==null)return A.am6(C.b([],y.t),B.lR,null,null)
return A.am6(x,this.a,d,e)},
cs(){var x=this.b
x.toString
return x[this.c++]},
h6(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gA(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dS(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b4F.prototype={
ac(){var x=this,w=x.cs(),v=x.cs(),u=x.cs(),t=x.cs()
if(x.a===B.k5)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iG(d){var x=this,w=x.aAZ(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.aq0.prototype={
U8(){return J.dS(D.T.gal(this.c),this.c.byteOffset,this.b)},
bb(d){var x,w,v=this
if(v.b===v.c.length)v.b_h()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
at9(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Yv(w-u)
D.T.hm(v,x,w,d)
t.b+=e},
lh(d){return this.at9(d,null)},
boU(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Yv(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dY(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a6A(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dS(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
ix(d){return this.a6A(d,null)},
Yv(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hm(u,0,v,w)
this.c=u},
b_h(){return this.Yv(null)},
gA(d){return this.b}}
A.bcm.prototype={}
A.aTo.prototype={
L(){return"Channel."+this.b}}
A.iy.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gP(d){return this.b.h(0,this.a)}}
A.NP.prototype={
ea(d){return new A.NP(new Uint16Array(C.cC(this.a)))},
gdw(){return B.hf},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hq(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){return this.gaA(0)},
gaA(d){var x,w=this.a
if(!D.dx.gae(w)){w=w[0]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
gaL(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
gaM(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
gaK(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dx.gae(v)){w=A.hq(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=A.hq(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=A.hq(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=A.hq(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NQ.prototype={
ea(d){return new A.NQ(new Float32Array(C.cC(this.a)))},
gdw(){return B.hV},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge5(d){var x=this.a
return!D.hn.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hn.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:1},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hn.gae(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NR.prototype={
ea(d){return new A.NR(new Float64Array(C.cC(this.a)))},
gdw(){return B.iY},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge5(d){var x=this.a
return!D.ho.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ho.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:1},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ho.gae(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NS.prototype={
ea(d){return new A.NS(new Int16Array(C.cC(this.a)))},
gdw(){return B.j_},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.ju.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ju.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ju.gae(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NT.prototype={
ea(d){return new A.NT(new Int32Array(C.cC(this.a)))},
gdw(){return B.j0},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.df.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.df.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.df.gae(v)){C.cc(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NU.prototype={
ea(d){return new A.NU(new Int8Array(C.cC(this.a)))},
gdw(){return B.iZ},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jv.gae(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NW.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.NW(this.a,x)},
gdw(){return B.eO},
geI(){return null},
BO(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fT(x,7-d)&1}else x=0
return x},
Gb(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eB(1,d))>>>0:(x&~(D.i.eB(1,d)&255))>>>0},
h(d,e){return this.BO(e)},
m(d,e,f){return this.Gb(e,f)},
ge5(d){return this.BO(0)},
gaA(d){return this.BO(0)},
gaL(){return this.BO(1)},
gaM(d){return this.BO(2)},
gaK(d){return this.BO(3)},
gja(){return A.jX(this)},
hH(d,e){this.hI(e.gaA(e),e.gaL(),e.gaM(e),e.gaK(e))},
hI(d,e,f,g){var x=this
x.Gb(0,d)
x.Gb(1,e)
x.Gb(2,f)
x.Gb(3,g)},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1,
gA(d){return this.a}}
A.NX.prototype={
ea(d){return new A.NX(new Uint16Array(C.cC(this.a)))},
gdw(){return B.cT},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.dx.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.dx.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dx.gae(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.NY.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.NY(this.a,x)},
gdw(){return B.fe},
geI(){return null},
BP(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fT(x,6-(d<<1>>>0))&3}else x=0
return x},
Gc(d,e){var x,w,v
if(d>=this.a)return
x=B.aWi[d]
w=D.k.F(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eB(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.BP(e)},
m(d,e,f){return this.Gc(e,f)},
ge5(d){return this.BP(0)},
gaA(d){return this.BP(0)},
gaL(){return this.BP(1)},
gaM(d){return this.BP(2)},
gaK(d){return this.BP(3)},
gja(){return A.jX(this)},
hH(d,e){this.hI(e.gaA(e),e.gaL(),e.gaM(e),e.gaK(e))},
hI(d,e,f,g){var x=this
x.Gc(0,d)
x.Gc(1,e)
x.Gc(2,f)
x.Gc(3,g)},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1,
gA(d){return this.a}}
A.NZ.prototype={
ea(d){return new A.NZ(new Uint32Array(C.cC(this.a)))},
gdw(){return B.hW},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.ct.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ct.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jX(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ct.gae(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaL()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaM(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.O_.prototype={
ea(d){return new A.O_(this.a,new Uint8Array(C.cC(this.b)))},
gdw(){return B.ff},
geI(){return null},
C3(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fT(x[0],4-(d<<2>>>0))&15:D.i.fT(x[1],4-((d&1)<<2))&15}return x},
Hx(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.au(D.k.F(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.C3(e)},
m(d,e,f){return this.Hx(e,f)},
ge5(d){return this.C3(0)},
gaA(d){return this.C3(0)},
gaL(){return this.C3(1)},
gaM(d){return this.C3(2)},
gaK(d){return this.C3(3)},
gja(){return A.jX(this)},
hH(d,e){this.hI(e.gaA(e),e.gaL(),e.gaM(e),e.gaK(e))},
hI(d,e,f,g){var x=this
x.Hx(0,d)
x.Hx(1,e)
x.Hx(2,f)
x.Hx(3,g)},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1,
gA(d){return this.a}}
A.yG.prototype={
aGU(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ea(d){return new A.yG(new Uint8Array(C.cC(this.a)))},
gdw(){return B.aI},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.T.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.T.gae(x)?x[0]:0},
saA(d,e){var x,w=this.a
if(!D.T.gae(w)){x=D.k.F(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaL(){var x=this.a
return x.length>1?x[1]:0},
saL(d){var x,w=this.a
if(w.length>1){x=D.k.F(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
saM(d,e){var x,w=this.a
if(w.length>2){x=D.k.F(e)
w.$flags&2&&C.I(w)
w[2]=x}},
gaK(d){var x=this.a
return x.length>3?x[3]:255},
saK(d,e){var x,w=this.a
if(w.length>3){x=D.k.F(e)
w.$flags&2&&C.I(w)
w[3]=x}},
ghS(){var x=this.a
return(!D.T.gae(x)?x[0]:0)/255},
ghG(){return this.gaL()/255},
ghP(){return this.gaM(0)/255},
ghZ(){return this.gaK(0)/255},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
ga9(d){return new A.iy(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$ieg:1}
A.ag0.prototype={}
A.Gp.prototype={}
A.nl.prototype={
L(){return"Format."+this.b}}
A.aeT.prototype={
L(){return"BlendMode."+this.b}}
A.OO.prototype={
Ld(d){var x=$.ctJ()
if(!x.aE(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.df(x,x.r,x.e,C.F(x).i("df<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.df(q,q.r,q.e,C.F(q).i("df<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Ld(o)+"\n"):r+("\t"+j.Ld(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.df(q,q.r,q.e,C.F(q).i("df<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aE(0,m))q.m(0,m,new A.qH(C.O(v,u),new A.ua(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.df(m,m.r,m.e,C.F(m).i("df<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Ld(k)+"\n"):r+("\t"+j.Ld(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
ji(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.ke(19789)
a4.ke(42)
a4.iu(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qH(C.O(y.p,y.r),new A.ua(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.F(x),s=new C.df(x,x.r,x.e,t.i("df<1>")),r=y.r,q=y.P,p=8;s.v();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aE(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.wD(m))}else n.a.R(0,34665)
if(o.aE(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.wD(m))}else n.a.R(0,40965)
if(o.aE(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.wD(m))}else n.a.R(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.cX(n,n.r,n.e,C.F(n).i("cX<2>"));n.v();){m=n.d
l=B.jh[m.gfi(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.df(o,o.r,o.e,C.F(o).i("df<1>"));n.v();){m=n.d
if(!o.aE(0,m))o.m(0,m,new A.qH(C.O(v,r),new A.ua(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.cX(k,k.r,k.e,C.F(k).i("cX<2>"));m.v();){k=m.d
l=B.jh[k.gfi(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("c3<1>"),o=i-1,t=t.i("cy<2>"),h=0;h<i;++h){g=new C.c3(x,s).dH(0,h)
f=new C.cy(x,t).dH(0,h)
n=f.b.a
if(n.aE(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.u5(k)}if(n.aE(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.u5(k)}if(n.aE(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.u5(k)}m=u.h(0,g)
m.toString
d.akk(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iu(0)
else{m=u.h(0,new C.c3(x,s).dH(0,h+1))
m.toString
a4.iu(m)}d.akl(a4,f)
for(m=new C.df(n,n.r,n.e,C.F(n).i("df<1>"));m.v();){k=m.d
if(!n.aE(0,k))n.m(0,k,new A.qH(C.O(v,r),new A.ua(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.akk(a4,e,k+2+12*e.a.a)
d.akl(a4,e)}}a4.b=a2},
akk(d,e,f){var x,w,v,u,t,s,r=e.a
d.ke(r.a)
for(r=new C.df(r,r.r,r.e,C.F(r).i("df<1>"));r.v();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfi(w)===B.i0?B.ds:w.gfi(w)
t=v&&w.gfi(w)===B.i0?1:w.gA(w)
d.ke(x)
d.ke(u.a)
d.iu(t)
s=B.jh[w.gfi(w).a]*w.gA(w)
if(s<=4){w.ji(0,d)
for(;s<4;){d.bb(0);++s}}else{d.iu(f)
f+=s}}return f},
akl(d,e){var x,w
for(x=e.a,x=new C.cX(x,x.r,x.e,C.F(x).i("cX<2>"));x.v();){w=x.d
if(B.jh[w.gfi(w).a]*w.gA(w)>4)w.ji(0,d)}},
mW(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.ar()
if(w===18761){a5.e=!1
if(a5.ar()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.ar()!==42){a5.e=a3
return!1}}else return!1
v=a5.ac()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qH(C.O(s,r),new A.ua(C.O(q,p)))
k=a5.ar()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.afZ(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a2)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ac()
if(e===v)break}for(u=new C.cX(u,u.r,u.e,C.F(u).i("cX<2>"));u.v();){o=u.d
for(m=J.b9(B.zJ.geo(B.zJ)),f=o.a,d=o.b.a;m.v();){a0=m.gP(m)
if(f.aE(0,a0)){a5.d=x+o.h(0,a0).F(0)
l=new A.qH(C.O(s,r),new A.ua(C.O(q,p)))
k=a5.ar()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.afZ(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a2)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zJ.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
afZ(d,e){var x,w,v,u,t=d.ar(),s=d.ar(),r=d.ac(),q=new A.aCp(t,null)
if(s>13)return q
x=B.Q6[s]
w=r*B.jh[s]
v=d.d
if((w>4?d.d=d.ac()+e:v)+w>d.c)return q
u=d.iG(w)
switch(x.a){case 0:break
case 6:q.b=new A.CD(new Int8Array(C.cC(J.ctW(D.T.gal(u.h6()),0,r))))
break
case 1:q.b=new A.zh(new Uint8Array(C.cC(u.iG(r).h6())))
break
case 7:q.b=new A.Pk(new Uint8Array(C.cC(u.iG(r).h6())))
break
case 2:q.b=new A.I0(r===0?"":u.iH(r-1))
break
case 3:q.b=A.cFP(u,r)
break
case 4:q.b=A.cFK(u,r)
break
case 5:q.b=A.cFL(u,r)
break
case 10:q.b=A.cFN(u,r)
break
case 8:q.b=A.cFO(u,r)
break
case 9:q.b=A.cFM(u,r)
break
case 11:q.b=A.cFQ(u,r)
break
case 12:q.b=A.cFJ(u,r)
break}d.d=v+4
return q}}
A.aCp.prototype={}
A.ajp.prototype={}
A.ua.prototype={
aH4(d){d.a.aZ(0,new A.b3G(this))},
gae(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.cX(w,w.r,w.e,C.F(w).i("cX<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.gae(0)))return!1}return!0},
aE(d,e){return this.a.aE(0,e)},
h(d,e){var x=this.a
if(!x.aE(0,e))x.m(0,e,new A.qH(C.O(y.p,y.r),new A.ua(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qH.prototype={
bb6(d){d.a.aZ(0,new A.b3H(this))
d.b.a.aZ(0,new A.b3I(this))},
aE(d,e){return this.a.aE(0,e)},
h(d,e){if(typeof e=="string")e=B.Zg.h(0,e)
if(C.lb(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Zg.h(0,e)
if(!C.lb(e))return
if(f instanceof A.kx)this.a.m(0,e,f)
else{x=$.ctJ().h(0,e)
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
gh3(d){var x=this.a.h(0,274)
return x==null?null:x.F(0)},
sh3(d,e){this.a.R(0,274)}}
A.np.prototype={
L(){return"IfdValueType."+this.b}}
A.kx.prototype={
iI(d,e){return 0},
F(d){return this.iI(0,0)},
rt(d){return 0},
rs(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kx&&x.gfi(x)===e.gfi(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
u5(d){}}
A.zh.prototype={
ea(d){return new A.zh(new Uint8Array(C.cC(this.a)))},
gfi(d){return B.I7},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zh){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e]},
F(d){return this.iI(0,0)},
u5(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rs(){return this.a},
ji(d,e){e.lh(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.I0.prototype={
ea(d){return new A.I0(this.a)},
gfi(d){return B.ch},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I0){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rs(){return new Uint8Array(C.cC(new C.bS(this.a)))},
ji(d,e){e.lh(new C.bS(this.a))
e.bb(0)},
j(d){return this.a}}
A.I5.prototype={
aH9(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ar()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.I5(new Uint16Array(C.cC(this.a)))},
gfi(d){return B.c_},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I5){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e]},
F(d){return this.iI(0,0)},
u5(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rs(){return J.ih(D.dx.gal(this.a))},
ji(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ke(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.wD.prototype={
aH6(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.wD(new Uint32Array(C.cC(this.a)))},
gfi(d){return B.ds},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.wD){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e]},
F(d){return this.iI(0,0)},
u5(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rs(){return J.ih(D.ct.gal(this.a))},
ji(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iu(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.I1.prototype={
ea(d){return new A.I1(C.fW(this.a,!0,y.i))},
gfi(d){return B.ey},
gA(d){return this.a.length},
iI(d,e){return this.a[e].F(0)},
F(d){return this.iI(0,0)},
rt(d){return this.a[0].rt(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.I1){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
ji(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
e.iu(u.a)
e.iu(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.C(x)}}
A.CD.prototype={
ea(d){return new A.CD(new Int8Array(C.cC(this.a)))},
gfi(d){return B.Ib},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.CD){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e]},
F(d){return this.iI(0,0)},
u5(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rs(){return J.ih(D.jv.gal(this.a))},
ji(d,e){e.lh(J.dS(D.jv.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.I4.prototype={
aH8(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ar()
t=$.p7()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qm()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.I4(new Int16Array(C.cC(this.a)))},
gfi(d){return B.Ic},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I4){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e]},
F(d){return this.iI(0,0)},
u5(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rs(){return J.ih(D.ju.gal(this.a))},
ji(d,e){var x,w=new Int16Array(1),v=J.cCe(D.ju.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.ke(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.I2.prototype={
aH7(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.ig()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lT()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.I2(new Int32Array(C.cC(this.a)))},
gfi(d){return B.Id},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I2){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e]},
F(d){return this.iI(0,0)},
u5(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rs(){return J.ih(D.df.gal(this.a))},
ji(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aPL()
v.$flags&2&&C.I(v)
v[0]=w
e.iu($.cty()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.I3.prototype={
ea(d){return new A.I3(C.fW(this.a,!0,y.i))},
gfi(d){return B.I8},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.I3){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iI(d,e){return this.a[e].F(0)},
F(d){return this.iI(0,0)},
rt(d){return this.a[0].rt(0)},
ji(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t=$.aPL()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cty()
e.iu(s[0])
t[0]=u.b
e.iu(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.C(x)}}
A.Pj.prototype={
aHa(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.ig()
t.$flags&2&&C.I(t)
t[0]=u
u=$.Fy()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Pj(new Float32Array(C.cC(this.a)))},
gfi(d){return B.I9},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pj){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rs(){return J.ih(D.hn.gal(this.a))},
rt(d){return this.a[0]},
ji(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.boR(w[x])},
j(d){var x=this.a
return x.length===1?C.C(x[0]):C.C(x)}}
A.Pi.prototype={
aH5(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Tf()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Pi(new Float64Array(C.cC(this.a)))},
gfi(d){return B.Ia},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pi){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rt(d){return this.a[0]},
rs(){return J.ih(D.ho.gal(this.a))},
ji(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.boS(w[x])},
j(d){var x=this.a
return x.length===1?C.C(x[0]):C.C(x)}}
A.Pk.prototype={
ea(d){return new A.Pk(new Uint8Array(C.cC(this.a)))},
gfi(d){return B.i0},
gA(d){return this.a.length},
rs(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pk){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
ji(d,e){e.lh(this.a)},
j(d){return"<data>"}}
A.mr.prototype={
L(){return"BmpCompression."+this.b}}
A.aS8.prototype={}
A.G1.prototype={
a7H(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vL||x===B.vM}else x=!0
if(x){x=q.as=d.ac()
w=A.cnO(x)
q.CW=w
v=D.i.fT(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ac()
u=A.cnO(w)
q.cy=u
t=D.i.fT(w,u)
q.db=x?255/t:0
w=q.ax=d.ac()
u=A.cnO(w)
q.dx=u
s=D.i.fT(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vM){o=q.ay=d.ac()
x=A.cnO(o)
q.fr=x
r=D.i.fT(o,x)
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
if(q.f<=8)q.bmh(d)},
gJj(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbw(d){return Math.abs(this.c)},
bmh(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ej(1,s.f)
s.ch=new A.uz(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.LG(x,u,v,w,t)}},
bdn(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cs()
for(v=7;v>=0;--v)e.$4(D.i.n5(w,v)&1,0,0,0)
return}else if(x===2){w=d.cs()
for(v=6;v>=0;v-=2)e.$4(D.i.n5(w,v)&2,0,0,0)}else if(x===4){w=d.cs()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cs(),0,0,0)
return}}x=o.r
if(x===B.vL&&o.f===32){u=d.ac()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJj())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.DV){q=d.cs()
r=d.cs()
s=d.cs()
p=d.cs()
return e.$4(s,r,q,o.gJj()?255:p)}else if(t===24){q=d.cs()
r=d.cs()
return e.$4(d.cs(),r,q,255)}else if(t===16){u=d.ar()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJj())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cm("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gbW(d){return this.b}}
A.Ww.prototype={
kg(d){var x,w=null
if(!A.cus(A.db(d,!1,w,0)))return w
x=A.db(d,!1,w,0)
this.a=x
return this.b=A.cWf(x,w)},
ju(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nq(f,f,f,f,0,B.bS,0,0)
x=g.a
x===$&&C.a()
w=e.a.b
w===$&&C.a()
x.d=w
v=e.f
w=e.b
u=D.i.b4(w*v+31,32)*4
x=g.c
if(x)t=4
else if(v===1||v===4||v===8)t=1
else{s=v===32?4:3
t=s}if(x)r=B.aI
else if(v===1)r=B.eO
else{if(v===2)s=B.fe
else if(v===4)s=B.ff
else s=B.aI
r=s}q=x?f:e.ch
p=A.ip(f,f,r,0,B.bS,e.gbw(e),f,0,t,q,B.aI,w,!1)
for(o=p.gbw(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.ix(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dX(0,m,f)
if(h==null)h=new A.fc()
for(;n.a<i;)e.bdn(k,new A.aS7(n,g,i,e,h))}return p},
lr(d,e,f){if(this.kg(e)==null)return null
return this.ju(0)},
fZ(d,e){return this.lr(0,e,null)}}
A.aWk.prototype={}
A.aVT.prototype={}
A.aVX.prototype={}
A.ajx.prototype={}
A.am9.prototype={
JT(){return this.w},
qh(d,e,f,g,h){throw C.t(A.cm("B44 compression not yet supported."))},
F8(d,e,f){return this.qh(d,e,f,null,null)},
j(d){return C.C(this.r)+" "+this.x}}
A.OS.prototype={
L(){return"ExrChannelType."+this.b}}
A.H9.prototype={
L(){return"ExrChannelName."+this.b}}
A.ajy.prototype={
gbdb(){var x=this.c
x===$&&C.a()
return x},
aGY(d){var x=this,w=d.Kp()
x.a=w
if(w.length===0)return
x.c=B.b95[d.ac()]
d.cs()
d.d+=3
x.f=d.ac()
x.r=d.ac()
w=x.a
if(w==="R"){x.w=!0
x.b=B.ak5}else if(w==="G"){x.w=!0
x.b=B.ak6}else if(w==="B"){x.w=!0
x.b=B.ak7}else if(w==="A"){x.w=!0
x.b=B.ak8}else{x.w=!1
x.b=B.ak9}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cm("EXR Invalid pixel type: "+x.gbdb().j(0)))}}}
A.u_.prototype={
L(){return"ExrCompressorType."+this.b}}
A.aZy.prototype={
qh(d,e,f,g,h){throw C.t(A.cm("Unsupported compression type"))},
F8(d,e,f){return this.qh(d,e,f,null,null)}}
A.b4H.prototype={}
A.ajz.prototype={}
A.ajA.prototype={
a7J(d){var x,w,v,u,t=this,s=A.db(d,!1,null,0)
if(s.ac()!==20000630)throw C.t(A.cm("File is not an OpenEXR image file."))
x=t.d=s.cs()
if(x!==2)throw C.t(A.cm("Cannot read version "+x+" image files."))
x=t.e=s.qg()
if((x&4294967289)>>>0!==0)throw C.t(A.cm("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cG7(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cG7(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cm("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a2)(x),++u)x[u].bmg(s)
t.b1U(s)},
b1U(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b23(u,d)
else t.b21(u,d)}},
b23(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.a()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.cA(b5,b2,0)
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
if(x)if(u.ac()!==s)throw C.t(A.cm("Invalid Image Data"))
k=u.ac()
j=u.ac()
u.ac()
u.ac()
i=u.ix(u.ac())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qh(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mB(h,0,f,0,!1)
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
switch(h.a){case 1:h=e.ar()
a8=$.im
a9=(a8!=null?a8:A.j4())[h]
break
case 2:a9=e.ar()
break
case 0:a9=e.ac()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dX(a6,g,b2)
if(b0==null)b0=new A.fc()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eX(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b21(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cA(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ac()!==3.141592653589793)throw C.t(A.cm("Invalid Image Data"))
n=t.ac()
m=$.ig()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lT()
m[0]=t.ac()
l=t.ix(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.F8(l,0,p)
m=n.length
k=new A.mB(n,0,Math.min(m,m),0,!1)}else k=l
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
switch(n.a){case 1:n=k.ar()
m=$.im
a1=(m!=null?m:A.j4())[n]
break
case 2:a1=k.ar()
break
case 0:a1=k.ac()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dX(a0,p,a4)
if(a2==null)a2=new A.fc()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eX(a0,p,a1,0,0)}}}++h;++p}}},
gbW(d){return this.a},
gbw(d){return this.b}}
A.Yx.prototype={
aGZ(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hf;!0;){t=a6.Kp()
if(t.length===0)break
a6.Kp()
s=a6.ac()
r=a6.ix(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ajx(s))
switch(t){case"channels":for(;!0;){q=new A.ajy()
q.aGY(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xw)u=B.hf
else u=p===B.xx?B.hV:B.hW}else{o=q.c
o===$&&C.a()
if(o===B.xw){o=a1.w
n=a1.x
a3.m(0,p,new A.Pp(new Uint16Array(o*n),o,n,1))}else if(o===B.xx){o=a1.w
n=a1.x
a3.m(0,p,new A.Pq(new Float32Array(o*n),o,n,1))}else if(o===B.GG){o=a1.w
n=a1.x
a3.m(0,p,new A.Pu(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ac()
n=$.ig()
n.$flags&2&&C.I(n)
n[0]=o
o=$.Fy()
p[0]=o[0]
p=a1.at
n[0]=r.ac()
m=o[0]
p.$flags&2&&C.I(p)
p[1]=m
m=a1.at
n[0]=r.ac()
p=o[0]
m.$flags&2&&C.I(m)
m[2]=p
p=a1.at
n[0]=r.ac()
m=o[0]
p.$flags&2&&C.I(p)
p[3]=m
m=a1.at
n[0]=r.ac()
p=o[0]
m.$flags&2&&C.I(m)
m[4]=p
p=a1.at
n[0]=r.ac()
m=o[0]
p.$flags&2&&C.I(p)
p[5]=m
m=a1.at
n[0]=r.ac()
p=o[0]
m.$flags&2&&C.I(m)
m[6]=p
p=a1.at
n[0]=r.ac()
o=o[0]
p.$flags&2&&C.I(p)
p[7]=o
break
case"compression":a1.ax=B.bct[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ac()
o=$.ig()
o.$flags&2&&C.I(o)
o[0]=p
p=$.lT()
n=p[0]
o[0]=r.ac()
m=p[0]
o[0]=r.ac()
l=p[0]
o[0]=r.ac()
p=a1.r=C.b([n,m,l,p[0]],w)
a1.w=p[2]-p[0]+1
a1.x=p[3]-p[1]+1
break
case"displayWindow":p=r.ac()
o=$.ig()
o.$flags&2&&C.I(o)
o[0]=p
$.lT()
o[0]=r.ac()
o[0]=r.ac()
o[0]=r.ac()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ac()
o=$.ig()
o.$flags&2&&C.I(o)
o[0]=p
$.Fy()
break
case"screenWindowCenter":p=r.ac()
o=$.ig()
o.$flags&2&&C.I(o)
o[0]=p
$.Fy()
o[0]=r.ac()
break
case"screenWindowWidth":p=r.ac()
o=$.ig()
o.$flags&2&&C.I(o)
o[0]=p
$.Fy()
break
case"tiles":a1.dx=r.ac()
a1.dy=r.ac()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.Kp()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cm("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.ip(a2,a2,u,0,B.bS,a1.x,a2,0,a1.d,a2,B.aI,x,!1)
for(x=new C.df(a3,a3.r,a3.e,a3.$ti.i("df<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.azl(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aKl(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aKm(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a8W(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a8W(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aKi()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cEz(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.zv(v*w,new A.aZA(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fR(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ah(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cEz(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.JT()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fR(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aKl(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.N6(w):u.Ms(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.N6(v):u.Ms(v))+1
break
default:throw C.t(A.cm("Unknown LevelMode format."))}return x},
aKm(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.N6(w):u.Ms(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.N6(v):u.Ms(v))+1
break
default:throw C.t(A.cm("Unknown LevelMode format."))}return x},
N6(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
Ms(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aKi(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a8W(d,e,f,g,h){var x,w,v,u,t,s,r=J.k5(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ej(1,v)
t=D.i.fR(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fR(s+g-1,g)}return r}}
A.ama.prototype={
bmg(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a4_()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a4_()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b4I.prototype={
aHf(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.k5(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aGH()
u.y=s
w=u.w
w.toString
v=D.i.b4(w*u.x,2)
u.z=new Uint16Array(v)},
JT(){return this.x},
qh(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.i.fR(a5,v)
m=D.i.fR(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fR(a6,u)
m=D.i.fR(w,u)
l=n*u<a6?0:1
l=m-n+l
o.d=l
o.e=u
u=p.d
u===$&&C.a()
u=u/2|0
o.f=u
r+=v*l*u}k=a4.ar()
j=a4.ar()
if(j>=8192)throw C.t(A.cm("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iG(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b34(i,d)
A.cZz(a4,a4.ac(),a3.z,r)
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
A.cZD(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aIN(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qY(!1,v*a3.x+73728)}v.a=0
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
v.ke(u[l])}}v=a3.r
return J.dS(D.T.gal(v.c),0,v.a)},
F8(d,e,f){return this.qh(d,e,f,null,null)},
aIN(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b34(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aGH.prototype={}
A.b4J.prototype={
JT(){return this.x},
qh(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iM.zR(a0.h6()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qY(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dS(D.ct.gal(w),0,null)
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
m=D.i.fR(a1,s)
l=D.i.fR(u,s)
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
for(g=0;g<4;++g)f.y.bb(v[g])}break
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
for(g=0;g<2;++g)f.y.bb(v[g])}break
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
for(g=0;g<4;++g)f.y.bb(v[g])}break}}d=f.y
return J.dS(D.T.gal(d.c),0,d.a)},
F8(d,e,f){return this.qh(d,e,f,null,null)}}
A.b4K.prototype={
JT(){return 1},
qh(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qY(!1,(h-d.d)*2)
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
v=J.K(u,v)
u=$.p8()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qn()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bb(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bb(J.K(d.a,d.d++))}q=J.dS(D.T.gal(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.I(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b4(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.I(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
F8(d,e,f){return this.qh(d,e,f,null,null)},
j(d){return C.C(this.w)}}
A.amb.prototype={
JT(){return this.x},
qh(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iM.zR(d.h6())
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
u=D.i.b4(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.I(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
F8(d,e,f){return this.qh(d,e,f,null,null)},
j(d){return C.C(this.w)}}
A.aZz.prototype={
kg(d){var x=new A.ajA(C.b([],y.m))
x.a7J(d)
return this.a=x},
ju(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lr(d,e,f){this.a=A.cZB(e)
return this.ju(0)}}
A.Zj.prototype={
bfG(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mp(t)
r=w.mn(t)
q=w.mm(t)
p=w.nx(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a5A(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uz(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mp(u)
s=x.mn(u)
r=x.mm(u)
v.LG(u,t,s,r,u===q.c?0:255)}return v}}
A.Zk.prototype={
aH1(d){var x,w,v,u,t,s,r=this
r.a=d.ar()
r.b=d.ar()
r.c=d.ar()
r.d=d.ar()
x=d.cs()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cFj(D.i.ej(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.oe(w,u,t,s)}}r.x=d.d-d.b}}
A.amc.prototype={}
A.akK.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b1X.prototype={
kg(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.db(d,!1,null,0)
n.a=new A.akK(C.b([],y.b))
if(!n.abW())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.ahK()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Zj(t,s,r,new A.uz(new Uint8Array(C.cC(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iH(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.ar()}else n.OI()}else if(J.u(v,249)){u=n.f
u.toString
n.b1Q(u)}else n.OI()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b1Q(d){var x,w,v,u=this
d.cs()
x=d.cs()
u.e=d.ar()
u.d=d.cs()
d.cs()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.LX(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.ahK()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d_u(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
ju(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aMD(v)},
lr(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.kg(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.ju(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.ju(u)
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
if(t){v.mC(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.ip(a6,a6,B.aI,0,B.bS,r,a6,0,1,l.a5A(),B.aI,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.gae(t)?t[0]:0
r=l.d
j=r.mp(t)
i=r.mn(t)
h=r.mm(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mG(0,new A.yG(t))}else if(t!==3){t=a9.a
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
t=t==null?a6:t.geI()
t.toString
f=C.O(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bfG(t.mp(e),t.mn(e),t.mm(e),t.nx(e)))
t=k.a
d=t==null?a6:J.ih(t.gal(t))
if(d==null){t=k.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
d=J.ih(t)}t=w.a
a0=t==null?a6:J.ih(t.gal(t))
if(a0==null){t=w.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
a0=J.ih(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.ga9(t);t.v();){a4=t.gP(t)
if(a4.gaK(a4)!==0){r=a4.gia(a4)
q=a9.a
q===$&&C.a()
p=a4.giv(a4)
o=a9.b
o===$&&C.a()
k.u7(r+q,p+o,a4)}}v.mC(k)
w=k}return v},
ahK(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.amc()
x.aH1(w);++this.f.d
this.OI()
return x},
aMD(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cs()
w=D.i.eB(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.eB(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.I(x)
x[0]=0
x=n.z
x.toString
D.ct.ir(x,0,4096,4098)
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
s=A.ip(m,m,B.aI,0,B.bS,w,m,0,1,t.a5A(),B.aI,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.ap1[q];o<w;o+=B.b3N[q],++p){if(!n.abX(r))return s
n.ajn(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.abX(r))return s
n.ajn(s,o,t,r)}return s},
ajn(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eX(x,e,w,0,0)}},
abW(){var x,w,v,u,t,s=this,r=s.f.iH(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.ar()
x=s.a
x.toString
x.b=s.f.ar()
w=s.f.cs()
x=s.a
x.toString
x.c=new A.yG(new Uint8Array(C.cC(C.b([s.f.cs()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cFj(D.i.ej(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.oe(v,u,t,w)}}s.a.toString
return!0},
abX(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aMR(d))return!1
if(x.as===0)x.OI()
return!0},
OI(){var x,w,v,u=this.f
if(u.d>=u.c)return!0
x=u.cs()
while(!0){if(x!==0){u=this.f
u=u.d<u.c}else u=!1
if(!u)break
u=this.f
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.K(v,w)}return!0},
aMR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aMQ()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.I(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.eB(1,v)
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
t=l.Xm(v,s,t)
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
v=l.Xm(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Xm(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aMQ(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aJ9()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eB(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b7y[w]
t.at=D.i.fT(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Xm(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aJ9(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cs()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.hm(u,1,1+t,v.f.iG(t).h6())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Pg.prototype={
L(){return"IcoType."+this.b}}
A.b3C.prototype={
gbW(){return 0},
gbw(){return 0}}
A.alJ.prototype={}
A.b3B.prototype={
gbw(d){return D.i.b4(A.G1.prototype.gbw.call(this,0),2)},
gJj(){return!(this.d===40&&this.f===32)&&A.G1.prototype.gJj.call(this)}}
A.alI.prototype={
kg(d){var x=A.db(d,!1,null,0)
this.a=x
return this.b=A.cFE(x)},
lr(d,e,f){var x,w,v,u=this
if(u.kg(e)==null)return null
x=u.b.e.length
if(x===1)return u.ju(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.ju(v)
if(f==null)continue
if(w==null){f.w=B.bS
w=f}else w.mC(f)}return w},
ju(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aPW(x,a7,a7+v)
t=new A.a1o(A.cw1())
y.D.a(u)
if(t.Ei(u))return t.fZ(0,u)
s=A.qY(!1,14)
s.ke(19778)
s.iu(v)
s.iu(0)
s.iu(0)
a7=A.db(u,!1,a6,0)
x=A.cCT(A.db(J.dS(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ac()
q=a7.ac()
p=$.ig()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lT()
o=q[0]
p[0]=a7.ac()
q=q[0]
n=a7.ar()
m=a7.ar()
l=B.T8[a7.ac()]
a7.ac()
p[0]=a7.ac()
p[0]=a7.ac()
p=a7.ac()
a7.ac()
k=new A.b3B(x,o,q,r,n,m,l,p,v)
k.a7H(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ej(1,m):40+4*p
x.b=j
s.a-=4
s.iu(j)
i=A.db(u,!1,a6,0)
h=new A.aWk(!0)
h.a=i
h.b=k
g=h.ju(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b4(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b4(A.G1.prototype.gbw.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.ix(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dX(0,a0,a6)
if(a2==null)a2=new A.fc()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eB(1,a5))>>>0!==0)a2.saK(0,0)
a2.v();++a3;--a5}}}return g}}
A.ag6.prototype={}
A.HM.prototype={}
A.HN.prototype={}
A.ZD.prototype={}
A.b54.prototype={}
A.CZ.prototype={}
A.b56.prototype={
asY(d){var x,w,v,u,t,s=this,r=A.db(d,!0,null,0)
s.a=r
x=r.LX(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uu()!==216)return!1
w=s.uu()
v=!1
u=!1
while(!0){if(w!==217){r=s.a
r=r.d<r.c}else r=!1
if(!r)break
t=s.a.ar()
if(t<2)break
r=s.a
r.d=r.d+(t-2)
switch(w){case 192:case 193:case 194:v=!0
break
case 218:u=!0
break}w=s.uu()}return v&&u},
bmd(d){var x,w,v,u,t,s,r,q=this
q.a=A.db(d,!0,null,0)
if(q.uu()!==216)return null
x=new A.b5a()
w=q.uu()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.ar()
if(s<2)C.aA(A.cm("Invalid Block"))
t=q.a
d=t.ix(s-2)
t.d=t.d+(d.c-d.d)
q.ag_(w,d)
v=!0
break
case 218:q.ahJ()
u=!0
break
default:q.ahJ()
break}w=q.uu()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.aw(q.x)
return v&&u?x:t},
mW(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.db(e,!0,null,0)
p.b1J()
if(p.x.length!==1)throw C.t(A.cm("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aJf(u,t)
v=v===1&&s===2?1:0
x.push(new A.ag6(u,v,r===1&&q===2?1:0))}},
b1J(){var x,w,v,u,t,s=this
if(s.uu()!==216)throw C.t(A.cm("Start Of Image marker not found."))
x=s.uu()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.ar()
if(v<2)C.aA(A.cm("Invalid Block"))
w=s.a
u=w.ix(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b1K(x,u)
break
case 219:s.b1O(u)
break
case 192:case 193:case 194:s.ag_(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cm("Unhandled frame type "+D.i.iJ(x,16)))
case 196:s.b1N(u)
break
case 221:s.e=u.ar()
break
case 218:s.b20(u)
break
case 255:w=s.a
if(J.K(w.a,w.d)!==255)--s.a.d
break
default:w=s.a
t=!1
if(J.K(w.a,w.d+-3)===255){w=s.a
if(J.K(w.a,w.d+-2)>=192){w=s.a
w=J.K(w.a,w.d+-2)<=254}else w=t}else w=t
if(w){s.a.d-=3
break}if(x!==0)throw C.t(A.cm("Unknown JPEG marker "+D.i.iJ(x,16)))
break}x=s.uu()}},
ahJ(){var x,w=this.a
w===$&&C.a()
x=w.ar()
if(x<2)throw C.t(A.cm("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uu(){var x,w=this,v=w.a
v===$&&C.a()
if(v.d>=v.c)return 0
do{do{x=w.a.cs()
if(x!==255){v=w.a
v=v.d<v.c}else v=!1}while(v)
v=w.a
if(v.d>=v.c)return x
do{x=w.a.cs()
if(x===255){v=w.a
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.a
v=v.d<v.c}else v=!1}while(v)
return x},
b1P(d){if(d.ac()!==1165519206)return
if(d.ar()!==0)return
this.r.mW(0,d)},
b1K(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b5b()
w=s
J.K(w.a,w.d+5)
w=s
J.K(w.a,w.d+6)
w=s
J.K(w.a,w.d+7)
w=s
J.K(w.a,w.d+8)
w=s
J.K(w.a,w.d+9)
w=s
J.K(w.a,w.d+10)
w=s
J.K(w.a,w.d+11)
w=s
w=J.K(w.a,w.d+12)
x.f=w
v=s
v=J.K(v.a,v.d+13)
x.r=v
t.b=x
s.LX(14+3*w*v,14)}}else if(d===225)t.b1P(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b54()
x=s
J.K(x.a,x.d+6)
t.c.toString
x=s
J.K(x.a,x.d+7)
x=s
J.K(x.a,x.d+8)
t.c.toString
x=s
J.K(x.a,x.d+9)
x=s
J.K(x.a,x.d+10)
x=t.c
x.toString
w=s
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.bmk()}catch(u){C.bO(u)}},
b1O(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cm("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.ar():J.K(d.a,d.d++)
p=B.ta[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cm("Bad length for DQT block"))},
ag_(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cm("Duplicate JPG frame data found."))
x=q.d=new A.amm(C.O(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.cs()
x=q.d
x.toString
x.d=e.ar()
x=q.d
x.toString
x.e=e.ar()
w=e.cs()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.CZ(s&15,t&15,x,r))}q.d.jR()
q.x.push(q.d)},
b1N(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.ix(q)
d.d=d.d+(o.c-o.d)
n=o.h6()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sA(m,s+1)
m[s]=this.aJm(r,n)}},
b20(d){var x,w,v,u,t,s,r,q=this,p=d.cs()
if(p<1||p>4)throw C.t(A.cm("Invalid SOS block"))
x=C.zv(p,new A.b58(q,d),!0,y.c)
w=d.cs()
v=d.cs()
u=d.cs()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.amn(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nh(0)},
aJm(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.TN(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sA(s,q+1)
s[w.b]=new A.ZD(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.TN(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sA(r,o+1)
r[w.b]=new A.HN(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.TN(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sA(r,o+1)
r[w.b]=new A.HN(s)
w=p}}return n[0].a},
aJf(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.c8(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dju(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.TN.prototype={}
A.amm.prototype={
jR(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.F(x).i("df<1>"),v=new C.df(x,x.r,x.e,w);v.v();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hq(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hq(v/8/g.r)
for(w=new C.df(x,x.r,x.e,w),v=y.k,t=y.q;w.v();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.hq(D.k.hq(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.hq(D.k.hq(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.k5(l,t)
for(j=0;j<l;++j){i=J.k5(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b5a.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b5b.prototype={}
A.amn.prototype={
nh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaMx():h.gaMz()
else x=h.at===0?h.gaMo():h.gaMq()
else x=h.gaMu()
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
p=D.i.fR(t,v)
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aME(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zb(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n5(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cs()
w.ay=x
if(x===255)if(v.cs()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
GT(d){var x,w=new A.HN(d)
for(;x=this.zb(),x!=null;){if(w instanceof A.HN)w=w.a[x]
if(w instanceof A.ZD)return w.a}return null},
Z7(d){var x,w
for(x=0;d>0;){w=this.zb()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
Hm(d){var x
if(d==null)return 0
if(d===1)return this.zb()===1?1:-1
x=this.Z7(d)
if(x==null)return 0
if(x>=D.i.eB(1,d-1))return x
return x+D.i.ej(-1,d)+1},
aMv(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.GT(q)
w=x===0?0:r.Hm(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.GT(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.Hm(t)
e[B.ta[v]]=t;++v}},
aMy(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.GT(v)
w=x===0?0:D.i.ej(this.Hm(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aMA(d,e){var x=e[0],w=this.zb()
w.toString
w=D.i.ej(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aMp(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.GT(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Z7(s)
o.toString
p.CW=o+D.i.ej(1,s)-1
break}x+=16
continue}x+=s
r=B.ta[x]
u=p.Hm(t)
q=D.i.ej(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aMr(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.ta[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.GT(t)
if(s==null)throw C.t(A.cm("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Z7(v)
t.toString
p.CW=t+D.i.ej(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cm("invalid ACn encoding"))
p.cy=p.Hm(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.zb()
t.toString
t=D.i.ej(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.zb()
q.toString
q=D.i.ej(q,x)
w&2&&C.I(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ej(t,x)
w&2&&C.I(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.zb()
q.toString
q=D.i.ej(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aME(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fR(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.PT.prototype={
kg(d){A.db(d,!0,null,0)
return A.b57().bmd(d)},
lr(d,e,f){var x=A.b57()
x.mW(0,e)
if(x.x.length!==1)throw C.t(A.cm("only single frame JPEGs supported"))
return A.dh8(x)},
fZ(d,e){return this.lr(0,e,null)}}
A.QS.prototype={
L(){return"PngDisposeMode."+this.b}}
A.a1n.prototype={
L(){return"PngBlendMode."+this.b}}
A.a1p.prototype={}
A.amd.prototype={}
A.Du.prototype={
L(){return"PngFilterType."+this.b}}
A.beo.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b4L.prototype={}
A.a1o.prototype={
Ei(d){var x,w=A.db(d,!0,null,0).iG(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.To[x])return!1
return!0},
kg(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.db(b4,!0,b2,0)
b1.d=b3
x=b3.iG(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.To[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ac()
n=b1.d.iH(4)
switch(n){case"tEXt":q=b1.d
m=q.ix(o)
q.d=q.d+(m.c-m.d)
l=m.h6()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.er.fZ(0,new Uint8Array(l.subarray(0,C.vu(0,w,k)))),D.er.fZ(0,new Uint8Array(l.subarray(q,C.vu(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.ix(o)
q.d=q.d+(m.c-m.d)
j=A.cA(m,b2,0)
j.ac()
j.ac()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.ix(o)
q.d=q.d+(m.c-m.d)
i=A.cA(m,b2,0)
h=i.h6()
b3.a=i.ac()
b3.b=i.ac()
b3.c=J.K(i.a,i.d++)
b3.d=J.K(i.a,i.d++)
J.K(i.a,i.d++)
b3.f=J.K(i.a,i.d++)
b3.r=J.K(i.a,i.d++)
q=b3.d
if(!(q===0||q===2||q===3||q===4||q===6))return b2
if(b3.f!==0)return b2
switch(q){case 0:if(!D.h.n(C.b([1,2,4,8,16],u),b3.c))return b2
break
case 2:if(!D.h.n(C.b([8,16],u),b3.c))return b2
break
case 3:if(!D.h.n(C.b([1,2,4,8],u),b3.c))return b2
break
case 4:if(!D.h.n(C.b([8,16],u),b3.c))return b2
break
case 6:if(!D.h.n(C.b([8,16],u),b3.c))return b2
break}if(b1.d.ac()!==A.yi(h,A.yi(new C.bS(n),0)))throw C.t(A.cm("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.ix(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h6()
if(b1.d.ac()!==A.yi(s.a(b3.w),A.yi(new C.bS(n),0)))throw C.t(A.cm("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.ix(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h6()
g=b1.d.ac()
q=b3.x
q.toString
if(g!==A.yi(q,A.yi(new C.bS(n),0)))throw C.t(A.cm("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cm("Invalid gAMA chunk"))
b1.d.ac()
b1.d.d+=4
break
case"IDAT":t.push(p)
q=b1.d
q.d=(q.d+=o)+4
break
case"acTL":b3.ch=b1.d.ac()
b1.d.ac()
b1.d.d+=4
break
case"fcTL":b1.d.ac()
f=b1.d.ac()
e=b1.d.ac()
d=b1.d.ac()
a0=b1.d.ac()
a1=b1.d.ar()
a2=b1.d.ar()
q=b1.d
a3=J.K(q.a,q.d++)
q=b1.d
a4=J.K(q.a,q.d++)
q=B.aGD[a3]
a5=B.bbC[a4]
v.push(new A.amd(C.b([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.ac()
D.h.gaG(v).y.push(p)
q=b1.d
q.d=(q.d+=o-4)+4
break
case"bKGD":q=b3.d
if(q===3){q=b1.d
a6=J.K(q.a,q.d++);--o
a7=a6*3
q=b3.w
a8=q[a7]
a9=q[a7+1]
b0=q[a7+2]
q=b3.x
if(q!=null){q=D.T.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.Gp(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ag0(q)}}else if(q===0||q===4){b1.d.ar()
o-=2}else if(q===2||q===6){q=b1.d
q.ar()
q.ar()
q.ar()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Kp()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.ix(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h6()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
ju(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.b([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ac()
r=a9.d.iH(4)
b6=a9.d
q=b6.ix(s)
b6.d=b6.d+(q.c-q.d)
p=q.h6()
u+=p.length
w.push(p)
if(a9.d.ac()!==A.yi(p,A.yi(new C.bS(r),0)))throw C.t(A.cm("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cCq(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cm("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.b([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ac()
b6=a9.d
b6.iH(4)
b6.d+=4
b6=a9.d
q=b6.ix(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h6()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cCq(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iM.zR(b1)}catch(k){return b0}j=A.db(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uz(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.LG(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eB(1,b5)
b6=new Uint8Array(h*4)
i=new A.uz(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.LG(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eO
else if(b5===2)a5=B.fe
else{if(b5===4)b6=B.ff
else b6=b5===16?B.cT:B.aI
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.ip(b0,b0,a5,0,B.bS,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aI,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.z9(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.z9(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.z9(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.z9(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.z9(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.z9(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.z9(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b0S(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.ZF(b2.Q,B.xS,b5)
b2=b2.ax
if(b2.a!==0)a6.b9b(b2)
return a6},
lr(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.kg(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.ju(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.ju(s)
if(r==null)continue
if(t==null||u==null){t=r.a0G(r.go5())
q=a0.f
t.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a52}else o=!1
if(o){q=a0.f
r.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
t.mC(r)
u=r
continue}i=t.x
u=A.CE((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a54){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Gp(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dgL(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a55&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.czx(u,i[s-2],B.vK,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a53?B.vK:B.vJ
u=A.czx(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mC(u)}return t},
fZ(d,e){return this.lr(0,e,null)},
z9(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.SE[J.K(a0.a,a0.d++)]
m=a0.ix(u)
a0.d=a0.d+(m.c-m.d)
d=m.h6()
t[o]=d
o=1-o
f.aiO(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mB(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ag0(k,s)
l=a1.a
l=l==null?null:l.dX(j,q,null)
f.ZA(l==null?new A.fc():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.ZA(a1.jU(j+g,l),s)}}},
b0S(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c8(t,0,!1,y.p)
q=C.b([r,r],y.S)
p=C.b([0,0,0,0],y.t)
f=a0.a
o=f.ga9(f)
o.v()
for(n=0,m=0;n<u;++n,m=j){l=B.SE[J.K(d.a,d.d++)]
k=d.ix(t)
d.d=d.d+(k.c-k.d)
f=k.h6()
q[m]=f
j=1-m
g.aiO(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mB(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ag0(i,p)
g.ZA(o.gP(o),p)
o.v()}}},
aiO(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
default:throw C.t(A.cm("Invalid filter value: "+d.j(0)))}},
qE(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cs()
if(e===16)return d.ar()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cm("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.K(v,w)
w=s.c
s.b=D.i.eB(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fT(s.b,x)
s.c=x
return w&t},
ag0(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qE(d,w.c)
return
case 2:e[0]=x.qE(d,w.c)
e[1]=x.qE(d,w.c)
e[2]=x.qE(d,w.c)
return
case 3:e[0]=x.qE(d,w.c)
return
case 4:e[0]=x.qE(d,w.c)
e[1]=x.qE(d,w.c)
return
case 6:e[0]=x.qE(d,w.c)
e[1]=x.qE(d,w.c)
e[2]=x.qE(d,w.c)
e[3]=x.qE(d,w.c)
return}throw C.t(A.cm("Invalid color type: "+v+"."))},
ZA(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hI(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gce():0)
return}d.jX(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hI(w,x,v,d.gce())
return}}d.jX(w,x,v)
return
case 3:d.se5(0,e[0])
return
case 4:d.jX(e[0],e[1],0)
return
case 6:d.hI(e[0],e[1],e[2],e[3])
return}throw C.t(A.cm("Invalid color type: "+p+"."))}}
A.Dv.prototype={
L(){return"PnmFormat."+this.b}}
A.JV.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.bep.prototype={
Ei(d){var x
this.b=A.db(d,!1,null,0)
x=this.Nh()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lr(d,e,f){if(this.kg(e)==null)return null
return this.ju(0)},
kg(d){var x,w,v=this
v.b=A.db(d,!1,null,0)
x=v.Nh()
if(x==="P1"){w=v.a=new A.JV(B.nD)
w.e=B.a56}else if(x==="P2"){w=v.a=new A.JV(B.nD)
w.e=B.a57}else if(x==="P5"){w=v.a=new A.JV(B.nD)
w.e=B.AM}else if(x==="P3"){w=v.a=new A.JV(B.nD)
w.e=B.a58}else if(x==="P6"){w=v.a=new A.JV(B.nD)
w.e=B.AN}else return v.b=null
w.a=v.Hg()
w=v.a
w.toString
w.b=v.Hg()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
ju(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a56){x=q.a
w=A.ip(r,r,B.eO,0,B.bS,q.b,r,0,1,r,B.aI,x,!1)
for(q=w.a,q=q.ga9(q);q.v();){v=q.gP(q)
if(s.Nh()==="1")v.jX(1,1,1)
else v.jX(0,0,0)}return w}else if(x===B.a57||x===B.AM){u=s.Hg()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.ip(r,r,s.aoe(u),0,B.bS,q,r,0,1,r,B.aI,x,!1)
for(q=w.a,q=q.ga9(q);q.v();){v=q.gP(q)
t=s.Oi(s.a.e,u)
v.jX(t,t,t)}return w}else if(x===B.a58||x===B.AN){u=s.Hg()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.ip(r,r,s.aoe(u),0,B.bS,q,r,0,3,r,B.aI,x,!1)
for(q=w.a,q=q.ga9(q);q.v();)q.gP(q).jX(s.Oi(s.a.e,u),s.Oi(s.a.e,u),s.Oi(s.a.e,u))
return w}return r},
aoe(d){if(d>255)return B.cT
if(d>15)return B.aI
if(d>3)return B.ff
if(d>1)return B.fe
return B.eO},
Oi(d,e){if(d===B.AM||d===B.AN)return this.b.cs()
return this.Hg()},
Hg(){var x,w,v=this.Nh()
if(J.bV(v)===0)return 0
try{x=C.fh(v,null,null)
return x}catch(w){return 0}},
Nh(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.fK(x,0)
w=D.p.dJ(t.bmj())
if(w.length===0)return""
for(;D.p.cb(w,"#");)w=D.p.dJ(this.b.arz(70))
t=y.U
v=C.a0(new C.aZ(C.b(w.split(" "),y.T),new A.beq(),t),t.i("B.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cb(v[u],"#")){D.h.sA(v,u)
break}D.h.G(x,v)
if(x.length===0)return""
return D.h.fK(x,0)}}
A.arn.prototype={}
A.aro.prototype={}
A.xh.prototype={}
A.arq.prototype={}
A.arr.prototype={}
A.aru.prototype={}
A.arv.prototype={}
A.a1B.prototype={}
A.art.prototype={}
A.bf6.prototype={
aHu(d){var x,w,v,u,t=this
d.ar()
d.ar()
d.ar()
d.ar()
x=D.i.b4(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.ar()
v.$flags&2&&C.I(v)
v[w]=u
u=t.f
v=d.ar()
u.$flags&2&&C.I(u)
u[w]=v
v=t.r
u=d.ar()
v.$flags&2&&C.I(v)
v[w]=u
u=t.w
v=d.ar()
u.$flags&2&&C.I(u)
u[w]=v}}}}
A.R0.prototype={
ary(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.ar()
switch(h){case 0:g.toString
this.b2_(d,e,f,g)
break
case 1:if(i==null)i=this.b1X(d,f)
g.toString
this.b1Z(d,e,f,g,i,j)
break
default:throw C.t(A.cm("Unsupported compression: "+h))}},
bmi(d,e,f,g){return this.ary(d,e,f,g,null,null,0)},
b1X(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.ar()
return w},
b2_(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.ir(x,0,w,255)
return}this.c=d.iG(w).h6()},
b1Z(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.ir(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.ix(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aMJ(s,x,v)
v+=e}},
aMJ(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.p8()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qn()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.K(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.I(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.K(d.a,d.d++)
w&2&&C.I(e)
e[f]=u}}}}}
A.uH.prototype={
L(){return"PsdColorMode."+this.b}}
A.bf8.prototype={
aHv(d){var x,w,v=this
v.as=A.db(d,!0,null,0)
v.b1f()
if(v.c!==943870035)return
x=v.as.ac()
v.as.iG(x)
x=v.as.ac()
v.at=v.as.iG(x)
x=v.as.ac()
v.ax=v.as.iG(x)
w=v.as
v.ay=w.iG(w.c-w.d)},
nh(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b1V()
w.b1W()
w.b1Y()
w.ay=w.ax=w.at=w.as=null
return!0},
amM(){if(!this.nh(0))return null
return this.bmX()},
bmX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.ip(e,e,B.aI,0,B.bS,f.b,e,0,4,e,B.aI,d,!1)
f.y=d
d.aw(0)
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
m=n==null?e:n.dX(o,r,e)
if(m==null)m=new A.fc()
l=D.k.F(m.gaA(m))
k=D.k.F(m.gaL())
j=D.k.F(m.gaM(m))
i=D.k.F(m.gaK(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dX(n+o,q,e)
if(g==null)g=new A.fc()
f.aIY(D.k.F(g.gaA(g)),D.k.F(g.gaL()),D.k.F(g.gaM(g)),D.k.F(g.gaK(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aIY(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bf9(d,h)
v=A.bf9(e,i)
w=A.bf9(f,j)
x=k
break
case 1818391150:u=A.bfb(d,h)
v=A.bfb(e,i)
w=A.bfb(f,j)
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
case 1935897198:u=A.cwX(d,h)
v=A.cwX(e,i)
w=A.cwX(f,j)
x=k
break
case 1684633120:u=A.bfa(d,h)
v=A.bfa(e,i)
w=A.bfa(f,j)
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
case 1870030194:u=A.cwV(d,h,g,k)
v=A.cwV(e,i,g,k)
w=A.cwV(f,j,g,k)
x=k
break
case 1934387572:u=A.cwY(d,h)
v=A.cwY(e,i)
w=A.cwY(f,j)
x=k
break
case 1749838196:u=A.cwT(d,h)
v=A.cwT(e,i)
w=A.cwT(f,j)
x=k
break
case 1984719220:u=A.cwZ(d,h)
v=A.cwZ(e,i)
w=A.cwZ(f,j)
x=k
break
case 1816947060:u=A.cwU(d,h)
v=A.cwU(e,i)
w=A.cwU(f,j)
x=k
break
case 1884055924:u=A.cwW(d,h)
v=A.cwW(e,i)
w=A.cwW(f,j)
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
case 1936553316:u=A.cwS(d,h)
v=A.cwS(e,i)
w=A.cwS(f,j)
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
n.saA(0,D.k.F(d*t+u*s))
n.saL(D.k.F(e*t+v*s))
n.saM(0,D.k.F(f*t+w*s))
n.saK(0,D.k.F(g*t+x*s))},
b1f(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ac()
u=v.as.ar()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iG(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.ar()
v.b=v.as.ac()
v.a=v.as.ac()
v.f=v.as.ar()
v.r=B.bk8[v.as.ar()]},
b1V(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ac()
v=s.at.ar()
x=s.at
u=J.K(x.a,x.d++)
s.at.iH(u)
if((u&1)===0)++s.at.d
u=s.at.ac()
x=s.at
t=x.ix(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.arp())}},
b1W(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ac()
if((x&1)!==0)++x
w=o.ax.iG(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.ar()
u=$.p7()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qm()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.ars(C.O(v,u),C.b([],n),C.b([],s))
q.aHw(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bmc(w,o)
x=o.ax.ac()
p=o.ax.iG(x)
if(x>0){p.ar()
p.ar()
p.ar()
p.ar()
p.ar()
p.ar()
p.cs()}},
b1Y(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.ar()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.ar()}else u=null
r.x=C.b([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.R0(s)
s.ary(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cI8(r.r,r.f,r.a,r.b,r.x)},
gbW(d){return this.a},
gbw(d){return this.b}}
A.arp.prototype={}
A.ars.prototype={
aHw(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ac(),a0=$.ig()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.lT()
e.a=d[0]
a0[0]=a1.ac()
e.b=d[0]
a0[0]=a1.ac()
e.c=d[0]
a0[0]=a1.ac()
d=d[0]
e.d=d
a0=e.b
a0.toString
e.e=d-a0
a0=e.c
d=e.a
d.toString
e.f=a0-d
e.as=C.b([],y.X)
x=a1.ar()
for(w=0;w<x;++w){d=a1.ar()
a0=$.p7()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qm()[0]
a1.ac()
e.as.push(new A.R0(v))}u=a1.ac()
if(u!==943868237)throw C.t(A.cm("Invalid PSD layer signature: "+D.i.iJ(u,16)))
e.r=a1.ac()
e.w=a1.cs()
a1.cs()
e.y=a1.cs()
if(a1.cs()!==0)throw C.t(A.cm("Invalid PSD layer data"))
t=a1.ac()
s=a1.iG(t)
if(t>0){t=s.ac()
if(t>0){r=s.iG(t)
d=r.d
r.ac()
r.ac()
r.ac()
r.ac()
r.cs()
r.cs()
if(r.c-d===20)r.d+=2
else{r.cs()
r.cs()
r.ac()
r.ac()
r.ac()
r.ac()}}t=s.ac()
if(t>0)new A.bf6().aHu(s.iG(t))
t=s.cs()
s.iH(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ac()
if(u!==943868237)throw C.t(A.cm("PSD invalid signature for layer additional data: "+D.i.iJ(u,16)))
n=s.iH(4)
t=s.ac()
m=s.ix(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d3T(n,m))
if(n==="lrFX"){k=A.cA(o.a(a0.h(0,"lrFX")).b,null,0)
k.ar()
j=k.ar()
for(i=0;i<j;++i){k.iH(4)
h=k.iH(4)
g=k.ac()
if(h==="dsdw"){f=new A.aro()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.ac()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iH(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else if(h==="isdw"){f=new A.arr()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.ac()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iH(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else if(h==="oglw"){f=new A.aru()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iH(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="iglw"){f=new A.arq()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iH(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="bevl"){f=new A.arn()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.iH(8)
k.iH(8)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="sofi"){f=new A.arv()
p.push(f)
f.a=k.ac()
k.iH(4)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else k.d+=g}}}}},
bmc(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bmi(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cI8(w,v,u,t,x)}}
A.R1.prototype={}
A.bf7.prototype={
lr(d,e,f){var x,w,v,u=null,t=A.cwR(e)
this.a=t
x=1
if(x===1){t=t.amM()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.amM()
if(f==null)continue
if(w==null){f.w=B.akH
w=f}else w.mC(f)}return w},
kg(d){return this.a=A.cwR(d)}}
A.a1D.prototype={}
A.uI.prototype={
aT(d,e){return new A.uI(this.a*e,this.b*e,this.c*e)},
aj(d,e){return new A.uI(this.a+e.a,this.b+e.b,this.c+e.c)},
aD(d,e){return new A.uI(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lD.prototype={
aT(d,e){var x=this
return new A.lD(x.a*e,x.b*e,x.c*e,x.d*e)},
aj(d,e){var x=this
return new A.lD(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aD(d,e){var x=this
return new A.lD(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a1C.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.R2.prototype={
gbw(d){return this.f},
gbW(d){return this.r}}
A.arw.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.rX.prototype={
sIs(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
L0(){var x=this.e,w=this.d
if(x)return new A.uI(B.fL[w>>>9],B.fL[w>>>4&31],B.eT[w&15])
else return new A.uI(B.eT[w>>>7&15],B.eT[w>>>3&15],B.t6[w&7])},
L2(){var x=this.e,w=this.d
if(x)return new A.lD(B.fL[w>>>9],B.fL[w>>>4&31],B.eT[w&15],255)
else return new A.lD(B.eT[w>>>7&15],B.eT[w>>>3&15],B.t6[w&7],B.t6[w>>>11&7])},
L1(){var x=this.r,w=this.f
if(x)return new A.uI(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31])
else return new A.uI(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15])},
L3(){var x=this.r,w=this.f
if(x)return new A.lD(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31],255)
else return new A.lD(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15],B.t6[w>>>12&7])},
GC(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
t4(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sIs(x.GC())
x.d=w>>>1&16383
x.sIs(x.GC())
x.e=(w>>>15&1)===1
x.sIs(x.GC())
x.f=w>>>16&32767
x.sIs(x.GC())
x.r=(w>>>31&1)===1
x.sIs(x.GC())}}
A.bfd.prototype={
kg(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aMt(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aMI(d)
if(x!=null){w.a=d
return w.b=x}x=w.aMG(d)
if(x!=null){w.a=d
return w.b=x}return null},
aMI(d){var x,w,v=A.db(d,!1,null,0)
if(v.ac()!==52)return null
if(v.ac()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.R2(x)
v.ac()
w.b=v.ac()
x[0]=v.cs()
x[1]=v.cs()
x[2]=v.cs()
x[3]=v.cs()
v.ac()
v.ac()
w.f=v.ac()
w.r=v.ac()
v.ac()
v.ac()
v.ac()
v.ac()
w.Q=v.ac()
return w},
aMG(d){var x,w,v=A.db(d,!1,null,0)
if(v.ac()!==52)return null
x=new A.a1C()
x.b=v.ac()
x.a=v.ac()
v.ac()
x.d=v.ac()
v.ac()
x.f=v.ac()
v.ac()
v.ac()
v.ac()
x.y=v.ac()
w=v.ac()
x.z=w
x.Q=v.ac()
if(w!==559044176)return null
return x},
aMt(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.db(d,!1,r,0)
if(p.ac()!==0)return r
x=new A.arw()
x.b=p.ac()
x.a=p.ac()
p.ac()
p.ac()
p.ac()
p.ac()
p.ac()
p.ac()
p.ac()
w=p.ac()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
while(!0){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.i.ej(64,s)&q)>>>0!==0){u=D.i.ej(16,t)
v=1
break}if((D.i.ej(128,s)&q)>>>0!==0){u=D.i.ej(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
ju(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.arw){u=u.a
x=v.b
x=x.gbw(x)
w=v.a
w.toString
return v.Wy(u,x,w)}else if(u instanceof A.a1C){u=v.a
u.toString
return v.aMF(u)}else if(u instanceof A.R2){u=v.a
u.toString
return v.aMH(u)}return null},
lr(d,e,f){if(this.kg(e)==null)return null
return this.ju(0)},
aMF(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.db(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saA(0,p&240)
r.saL((p&15)<<4)
r.saM(0,q&240)
r.saK(0,(q&15)<<4)}return s
case 17:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.ar()
n=(o&1)!==0?255:0
r.saA(0,o>>>8&248)
r.saL(o>>>3&248)
r.saM(0,(o&62)<<2)
r.saK(0,n)}return s
case 18:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
r.saA(0,J.K(w.a,w.d++))
r.saL(J.K(w.a,w.d++))
r.saM(0,J.K(w.a,w.d++))
r.saK(0,J.K(w.a,w.d++))}return s
case 19:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.ar()
r.saA(0,o>>>8&248)
r.saL(o>>>3&252)
r.saM(0,(o&31)<<3)}return s
case 20:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.ar()
r.saA(0,(o&31)<<3)
r.saL(o>>>2&248)
r.saM(0,o>>>7&248)}return s
case 21:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
r.saA(0,J.K(w.a,w.d++))
r.saL(J.K(w.a,w.d++))
r.saM(0,J.K(w.a,w.d++))}return s
case 22:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,1,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();)x.gP(x).saA(0,J.K(w.a,w.d++))
return s
case 23:s=A.ip(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saA(0,m)
r.saL(m)
r.saM(0,m)
r.saK(0,n)}return s
case 24:return k
case 25:return x.y===0?l.aaq(u,t,w.h6()):l.Wy(u,t,w.h6())}return k},
aMH(d){var x,w,v,u=this
if(!(u.b instanceof A.R2))return null
x=A.db(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.aaq(v.r,v.f,x.h6())
case 3:return u.Wy(v.r,v.f,x.h6())}return null},
aaq(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.ip(b5,b5,B.aI,0,B.bS,c6,b5,0,3,b5,B.aI,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.p9(D.T.gal(c7),0,null),c0=new A.rX(b9),c1=new A.rX(J.p9(D.T.gal(c7),0,null)),c2=new A.rX(J.p9(D.T.gal(c7),0,null)),c3=new A.rX(J.p9(D.T.gal(c7),0,null)),c4=new A.rX(J.p9(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.zZ(v,x)<<1>>>0
c0.t4(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.zZ(l,p)<<1>>>0
c1.t4(0)
c2.b=A.zZ(k,p)<<1>>>0
c2.t4(0)
c3.b=A.zZ(l,o)<<1>>>0
c3.t4(0)
c4.b=A.zZ(k,o)<<1>>>0
c4.t4(0)
j=c1.L0()
i=B.dI[r][0]
h=c2.L0()
g=B.dI[r][1]
f=c3.L0()
e=B.dI[r][2]
d=c4.L0()
a0=B.dI[r][3]
a1=c1.L1()
a2=B.dI[r][0]
a3=c2.L1()
a4=B.dI[r][1]
a5=c3.L1()
a6=B.dI[r][2]
a7=c4.L1()
a8=B.dI[r][3]
a9=B.Ry[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eX(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Wy(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.ip(a4,a4,B.aI,0,B.bS,b5,a4,0,4,a4,B.aI,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.p9(D.T.gal(b6),0,null),a9=new A.rX(a8),b0=new A.rX(J.p9(D.T.gal(b6),0,null)),b1=new A.rX(J.p9(D.T.gal(b6),0,null)),b2=new A.rX(J.p9(D.T.gal(b6),0,null)),b3=new A.rX(J.p9(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.zZ(v,x)<<1>>>0
a9.t4(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.zZ(l,p)<<1>>>0
b0.t4(0)
b1.b=A.zZ(k,p)<<1>>>0
b1.t4(0)
b2.b=A.zZ(l,o)<<1>>>0
b2.t4(0)
b3.b=A.zZ(k,o)<<1>>>0
b3.t4(0)
j=b0.L2()
i=B.dI[r][0]
h=b1.L2()
g=B.dI[r][1]
g=new A.lD(j.a*i,j.b*i,j.c*i,j.d*i).aj(0,new A.lD(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.L2()
i=B.dI[r][2]
i=g.aj(0,new A.lD(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.L2()
g=B.dI[r][3]
f=i.aj(0,new A.lD(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.L3()
h=B.dI[r][0]
i=b1.L3()
j=B.dI[r][1]
j=new A.lD(g.a*h,g.b*h,g.c*h,g.d*h).aj(0,new A.lD(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.L3()
h=B.dI[r][2]
h=j.aj(0,new A.lD(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.L3()
j=B.dI[r][3]
e=h.aj(0,new A.lD(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.Ry[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jW(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.avq.prototype={
mW(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cs()
w.b=e.cs()
x=e.cs()
w.c=x<12?B.bcK[x]:B.uI
e.ar()
w.e=e.ar()
w.f=e.cs()
e.ar()
e.ar()
w.x=e.ar()
w.y=e.ar()
w.z=e.cs()
w.Q=e.cs()},
apZ(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iy||w===B.iz){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbW(d){return this.x},
gbw(d){return this.y}}
A.oN.prototype={
L(){return"TgaImageType."+this.b}}
A.bog.prototype={
lr(d,e,f){if(this.kg(e)==null)return null
return this.ju(0)},
kg(d){var x,w,v,u,t=this
t.a=new A.avq(B.uI)
x=A.db(d,!1,null,0)
t.b=x
w=x.iG(18)
t.a.mW(0,w)
x=t.a
if(!x.apZ())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iy||u===B.iz)x.as=v.iG(x.e*D.i.Y(x.f,3)).h6()
x=t.a
x.ax=t.b.d
return x},
ju(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a75)return x.aap()
else if(w===B.a74||w===B.iz)return x.aML()
else if(w===B.iy)return x.aap()
return null},
aak(d,e){var x,w,v,u,t,s,r,q=this,p=A.db(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.ar()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rM(s,w)
e.rL(s,v)
e.rK(s,u)
e.rJ(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rM(s,w)
e.rL(s,v)
e.rK(s,u)
e.rJ(s,t)}}},
aML(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.ip(i,i,B.aI,0,B.bS,a0,i,0,a1,i,B.aI,d,h===B.iy||h===B.iz)
h=x.a
if((h==null?i:h.geI())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geI()
d.toString
j.aak(h,d)}w=x.gbW(0)
v=x.gbw(0)-1
h=g===8
u=0
while(!0){d=j.b
d===$&&C.a()
a0=d.d
if(!(a0<d.c&&v>=0))break
a1=d.a
d.d=a0+1
t=J.K(a1,a0)
s=(t&127)+1
r=0
if((t&128)!==0)if(h){d=j.b
q=J.K(d.a,d.d++)
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.lK(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.ar()
q=n>>>7&248
m=n>>>2&248
l=(n&31)<<3
k=(n&32768)!==0?0:255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jW(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{l=J.K(d.a,d.d++)
d=j.b
m=J.K(d.a,d.d++)
d=j.b
q=J.K(d.a,d.d++)
if(e){d=j.b
k=J.K(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jW(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lK(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.ar()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jW(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
d=j.b
if(d.d>=d.c){u=o
break}if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else for(p=0;p<s;++p){d=j.b
l=J.K(d.a,d.d++)
d=j.b
m=J.K(d.a,d.d++)
d=j.b
q=J.K(d.a,d.d++)
if(e){d=j.b
k=J.K(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.jW(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
aap(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.iy||u===B.iz){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.ip(h,h,B.aI,0,B.bS,t,h,0,s,h,B.aI,u,x===B.iy||x===B.iz)
x=i.a
u=x.c
if(u===B.iy||u===B.iz){x=x.as
x.toString
u=r.a
u=u==null?h:u.geI()
u.toString
i.aak(x,u)}if(w===8)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lK(p,q,o);++p}}else if(g)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.ar()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jW(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
l=J.K(g.a,g.d++)
g=i.b
k=J.K(g.a,g.d++)
g=i.b
j=J.K(g.a,g.d++)
if(v){g=i.b
m=J.K(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.jW(p,q,j,k,l,m);++p}}return r}}
A.bos.prototype={
iF(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cs()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eB(w,v)+(t.b&B.mW[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cs()}x=D.i.eB(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n5(v,u)&B.mW[d])
t.c=u}return w}}
A.avt.prototype={
j(d){var x=this,w=x.a,v=$.ctJ().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
o7(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iG(x*(w!==B.az?B.jh[w.a]:0))
switch(w.a){case 1:return u.e=new A.zh(new Uint8Array(C.cC(v.iG(x).h6())))
case 2:return u.e=new A.I0(x===0?"":v.iH(x-1))
case 7:return u.e=new A.zh(new Uint8Array(C.cC(v.iG(x).h6())))
case 3:return u.e=A.cFP(v,x)
case 4:return u.e=A.cFK(v,x)
case 5:return u.e=A.cFL(v,x)
case 11:return u.e=A.cFQ(v,x)
case 12:return u.e=A.cFJ(v,x)
case 6:return u.e=new A.CD(new Int8Array(C.cC(J.ctW(D.T.gal(v.h6()),0,x))))
case 8:return u.e=A.cFO(v,x)
case 9:return u.e=A.cFM(v,x)
case 10:return u.e=A.cFN(v,x)
case 0:return null}}}
A.bou.prototype={
bdj(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b4(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Ww(d,w,f)
w+=x}},
Ww(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.ww(10)
u=B.RZ[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rK[(v<<2&12|p.nH(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kD(4-(s&7))}else if(t===0)throw C.t(A.cm("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cm("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kD(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.MY[p.nH(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Po[p.ww(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kD(5)
u=B.rK[p.nH(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oy(d,e,f,r)
f+=r
p.kD(4-(s&7))}else if(t===15)throw C.t(A.cm("TIFFFaxDecoder2"))
else{p.oy(d,e,f,r)
f+=r
p.kD(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.MQ[p.nH(2)]
r=u>>>5&2047
p.oy(d,e,f,r)
f+=r
p.kD(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oy(d,e,f,r)
f+=r
p.kD(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bdk(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b4(x+7,8)
v=C.c8(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.afY()!==1)throw C.t(A.cm("TIFFFaxDecoder3"))
e.Ww(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.afY()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.ac2(q,p,v)
n=v[0]
m=v[1]
l=B.RK[e.nH(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oy(d,u,r,m-r)}e.kD(7-j)
r=m
q=r}else if(k===1){e.kD(7-j)
i=o+1
h=i+1
if(p){r+=e.MN()
e.f[o]=r
g=e.MM()
e.oy(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.MM()
e.oy(d,u,r,g)
r+=g
e.f[o]=r
r+=e.MN()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oy(d,u,r,f-r)
e.kD(7-j)}else throw C.t(A.cm("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Ww(d,u,a1)
u+=w}},
bdp(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b4(x+7,8)
v=C.c8(2,null,!1,y.s)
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
a2.ac2(p,o,v)
m=v[0]
l=v[1]
k=B.RK[a2.nH(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oy(a3,t,q,l-q)}a2.kD(7-i)
q=l
p=q}else if(j===1){a2.kD(7-i)
h=n+1
g=h+1
if(o){q+=a2.MN()
r[n]=q
f=a2.MM()
a2.oy(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.MM()
a2.oy(a3,t,q,f)
q+=f
r[n]=q
q+=a2.MN()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oy(a3,t,q,e-q)
a2.kD(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nH(3)!==7)throw C.t(A.cm("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nH(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nH(1)===0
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
a2.oy(a3,t,q,1);++q
n=h}}}else throw C.t(A.cm("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
MN(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.ww(10)
u=B.RZ[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rK[(v<<2&12|r.nH(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kD(4-(s&7))}else if(t===0)throw C.t(A.cm("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cm("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kD(10-t)
if((u&1)===0)w=!1}}return x},
MM(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.MY[r.nH(4)]
u=v>>>5&2047
if(u===100){v=B.Po[r.ww(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kD(5)
v=B.rK[r.nH(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kD(4-(s&7))}else if(t===15)throw C.t(A.cm("TIFFFaxDecoder2"))
else{x+=s&2047
r.kD(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.MQ[r.nH(2)]
x+=v>>>5&2047
r.kD(2-(v>>>1&15))}else{x+=u
r.kD(4-(v>>>1&15))}w=!0}}return x},
afY(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.ww(12)!==1)throw C.t(A.cm("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.ww(x)!==0)throw C.t(A.cm(u))
if(x<4)if(v.ww(8)!==0)throw C.t(A.cm(u))
for(;w=v.ww(8),w!==1;)if(w!==0)throw C.t(A.cm(u))}if(v.at===0)return 1
else return v.nH(1)},
ac2(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oy(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.eB(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cj(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.eB(1,7-(s&7))
J.cj(d.a,d.d+q,(v|t)>>>0);++s}},
ww(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&C.a()
x=j.d
w=j.c-x-1
v=k.x
u=k.c
t=0
s=0
if(u===1){v.toString
r=J.K(j.a,x+v)
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=J.K(u,x+j)
else{t=J.K(u,x+j)
j=k.r
s=J.K(j.a,j.d+(v+2))}}}else if(u===2){v.toString
r=B.kX[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kX[J.K(u,x+j)&255]
else{t=B.kX[J.K(u,x+j)&255]
j=k.r
s=B.kX[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cm("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eB(r&B.mW[q],p)
l=D.i.fT(t&B.zi[n],8-n)
if(o!==0){l=D.i.eB(l,o)|D.i.fT(s&B.zi[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nH(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
m===$&&C.a()
x=m.d
w=m.c-x-1
v=n.x
u=n.c
t=0
if(u===1){v.toString
s=J.K(m.a,x+v)
if(!(v===w)){m=n.r
t=J.K(m.a,m.d+(v+1))}}else if(u===2){v.toString
s=B.kX[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kX[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cm("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fT(s&B.mW[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eB(s&B.mW[r],-p)|D.i.fT(t&B.zi[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kD(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.avu.prototype={
aHG(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cA(d,g,0),e=d.ar()
for(x=h.a,w=0;w<e;++w){v=d.ar()
u=d.ar()
t=B.Q6[u]
s=B.jh[u]
r=d.ac()
if(r*s>4)q=d.ac()
else{q=d.d
d.d=q+4}p=new A.avt(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.o7(0)
o=o==null?g:o.F(0)
h.b=o==null?0:o}else if(v===257){o=p.o7(0)
o=o==null?g:o.F(0)
h.c=o==null?0:o}else if(v===262){n=p.o7(0)
m=n==null?g:n.F(0)
if(m==null)m=17
if(m<17)h.d=B.baD[m]
else h.d=B.Ci}else if(v===259){o=p.o7(0)
o=o==null?g:o.F(0)
h.e=o==null?0:o}else if(v===258){o=p.o7(0)
o=o==null?g:o.F(0)
h.f=o==null?0:o}else if(v===277){o=p.o7(0)
o=o==null?g:o.F(0)
h.r=o==null?0:o}else if(v===317){o=p.o7(0)
o=o==null?g:o.F(0)
h.z=o==null?0:o}else if(v===339){o=p.o7(0)
n=o==null?g:o.F(0)
h.w=B.bbH[n==null?0:n]}else if(v===320){n=p.o7(0)
if(n!=null){o=J.cVb(D.T.gal(n.rs()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Cj)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.Ch)h.y=!0
if(x.aE(0,324)){h.ax=h.Cj(322)
h.ay=h.Cj(323)
h.ch=h.Oh(324)
h.CW=h.Oh(325)}else{h.ax=h.Og(322,h.b)
if(!x.aE(0,278))h.ay=h.Og(323,h.c)
else{i=h.Cj(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Oh(273)
h.CW=h.Oh(279)}o=h.b
l=h.ax
h.cx=D.i.fR(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fR(l+o-1,o)
h.dx=h.Og(266,1)
h.dy=h.Cj(292)
h.fr=h.Cj(293)
h.Cj(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Cg
else if(x===4&&h.r===1)h.x=B.bZY
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bZZ
else if(x===2)h.x=B.c__
else h.x=B.uL}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a77
else if(x===4)h.x=B.c_1
else h.x=B.uL}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c_0
break
case 4:if(h.f===1&&h.r===1)h.x=B.Cg
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a77
else{if(x.aE(0,530)){n=x.h(0,530).o7(0)
h.Q=n.F(0)
x=h.as=n.iI(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uL
else if(h.f===8&&h.r===3)h.x=B.c_2}break
default:if(D.i.ah(h.f,8)===0)h.x=B.uL
break}},
fZ(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o5,a0=e===B.bW
e=g.f
if(e===1)x=B.eO
else if(e===2)x=B.fe
else{if(e===4)e=B.ff
else if(d&&e===16)e=B.hf
else if(d&&e===32)e=B.hV
else if(d&&e===64)e=B.iY
else if(a0&&e===8)e=B.iZ
else if(a0&&e===16)e=B.j_
else if(a0&&e===32)e=B.j0
else if(e===16)e=B.cT
else e=e===32?B.hW:B.aI
x=e}w=g.go!=null&&g.d===B.Cj
v=w?3:g.r
e=g.b
u=A.ip(f,f,x,0,B.bS,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geI()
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
e.oe(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aMM(a2,u,h,j);++h;++i}++j}return u},
aMM(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Cg){a8.aMw(b0,b1,b2,b3)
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
else if(u===5){w=A.db(new Uint8Array(p),!1,a9,0)
v=A.cGJ()
try{J.cVf(v,A.cA(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cj(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.db(new Uint8Array(p),!1,a9,0)
a8.aao(b0,p,w.a)}else if(u===32946)w=A.db(B.iM.zR(b0.F5(0,0,x)),!1,a9,0)
else if(u===8)w=A.db(B.iM.zR(b0.F5(0,0,x)),!1,a9,0)
else if(u===6){a8.aX4(new A.PT().fZ(0,y.D.a(b0.F5(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cm("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.o5){u=a8.f
if(u===32){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
d=$.Fy()[0]}else if(u===64)d=w.Tf()
else if(u===16){u=w.ar()
r=$.im
d=(r!=null?r:A.j4())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lK(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qn()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qm()[0]}else d=w.ar()
else if(r===32)if(u===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lT()[0]}else d=w.ac()
else d=0
if(a8.d===B.Ch){u=b1.a
a0=u==null?a9:u.gce()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lK(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qn()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qn()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qm()[0]}else a1=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qm()[0]}else a2=w.ar()}else if(u===32){if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lT()[0]}else a1=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lT()[0]}else a2=w.ac()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o5){u=a8.f
if(u===32){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
u=$.Fy()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Tf()
else if(u===16){u=w.ar()
r=$.im
a3=(r!=null?r:A.j4())[u]
u=w.ar()
r=$.im
a4=(r!=null?r:A.j4())[u]
u=w.ar()
r=$.im
a5=(r!=null?r:A.j4())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qn()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qn()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qn()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qm()[0]}else a3=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qm()[0]}else a4=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qm()[0]}else a5=w.ar()}else if(r===32){if(u===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lT()[0]}else a3=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lT()[0]}else a4=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lT()[0]}else a5=w.ac()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o5){u=a8.f
if(u===32){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
u=$.Fy()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]
r[0]=w.ac()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Tf()
else if(u===16){u=w.ar()
r=$.im
a3=(r!=null?r:A.j4())[u]
u=w.ar()
r=$.im
a4=(r!=null?r:A.j4())[u]
u=w.ar()
r=$.im
a5=(r!=null?r:A.j4())[u]
u=w.ar()
r=$.im
a6=(r!=null?r:A.j4())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jW(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qn()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qn()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qn()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.p8()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qn()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qm()[0]}else a3=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qm()[0]}else a4=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qm()[0]}else a5=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.p7()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qm()[0]}else a6=w.ar()}else if(r===32){if(u===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lT()[0]}else a3=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lT()[0]}else a4=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lT()[0]}else a5=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ig()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lT()[0]}else a6=w.ac()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a78){a7=A.cNB(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gce()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jW(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cm("Unsupported bitsPerSample: "+u))},
aX4(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dX(v,x,null)
if(u==null)u=new A.fc()
e.u7(v+f,w,u)}},
aMw(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.ah(a2,8)===0?D.i.b4(a2,8)*u:(D.i.b4(a2,8)+1)*u
x=A.db(new Uint8Array(a2*u),!1,a1,0)
a0.aao(a3,q,x.a)}else if(r===5){x=A.db(new Uint8Array(a2*u),!1,a1,0)
A.cGJ().amL(0,A.cA(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cj(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.db(new Uint8Array(a2*u),!1,a1,0)
try{A.cxz(a0.dx,a0.ax,a0.ay).bdj(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.db(new Uint8Array(a2*u),!1,a1,0)
try{A.cxz(a0.dx,a0.ax,a0.ay).bdk(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.db(new Uint8Array(a2*u),!1,a1,0)
try{A.cxz(a0.dx,a0.ax,a0.ay).bdp(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.db(B.iM.zR(a3.F5(0,0,s)),!1,a1,0)
else if(r===32946)x=A.db(B.iM.zR(a3.F5(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cm("Unsupported Compression Type: "+r))
k=new A.bos(x)
j=a4.gce()
a2=a0.y
i=a2?j:0
h=a2?0:j
for(g=t,f=0;f<a0.ay;++f,++g){for(e=v,d=0;d<a0.ax;++d,++e){a2=a4.a
u=a2==null
r=u?a1:a2.b
if(g<(r==null?0:r)){a2=u?a1:a2.a
a2=e>=(a2==null?0:a2)}else a2=!0
if(a2)break
a2=k.iF(1)
u=a4.a
if(a2===0){if(u!=null)u.eX(e,g,i,0,0)}else if(u!=null)u.eX(e,g,h,0,0)}k.c=0}},
aao(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e8(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.p8()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qn()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Og(d,e){var x=this.a
if(!x.aE(0,d))return e
x=x.h(0,d).o7(0)
x=x==null?null:x.F(0)
return x==null?0:x},
Cj(d){return this.Og(d,0)},
Oh(d){var x,w=this.a
if(!w.aE(0,d))return null
x=w.h(0,d)
w=x.o7(0)
w.toString
return C.zv(x.c,w.gvC(w),!0,y.p)}}
A.Lo.prototype={
L(){return"TiffFormat."+this.b}}
A.l5.prototype={
L(){return"TiffPhotometricType."+this.b}}
A.te.prototype={
L(){return"TiffImageType."+this.b}}
A.bov.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b6Q.prototype={
amL(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bV(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cm("Invalid LZW Data"))
r.adQ()
r.d=r.c=0
v=r.Xk()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.adQ()
v=r.Xk()
r.as=0
if(v===257)break
J.cj(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.ack(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cj(r.r,r.w++,w[s])
r.a81(u,w[r.as-1])}else{r.ack(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cj(r.r,r.w++,w[s])
J.cj(r.r,r.w++,w[r.as-1])
r.a81(u,w[r.as-1])}u=v}v=r.Xk()}},
a81(d,e){var x,w=this,v=w.y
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
ack(d){var x,w,v,u,t,s,r=this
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
Xk(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fT(t.c,s)&B.aU8[w-9]},
adQ(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.ct.ir(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bot.prototype={
kg(d){var x=this,w=A.db(d,!1,null,0)
x.c=w
w=x.Z6(w)
x.a=w
if(w!=null)x.b=A.cvk(A.db(d,!1,null,0))
return x.a},
ju(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.fZ(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lr(d,e,f){var x=this,w=A.db(e,!1,null,0)
x.c=w
w=x.Z6(w)
x.a=w
if(w==null)return null
return x.ju(0)},
Z6(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bov(n),l=d.ar()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.ar()
m.d=v
if(v!==42)return o
u=d.ac()
t=A.cA(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.avu(C.O(v,s),B.Ci,B.a76,B.c_3)
r.aHG(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ac()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bpK.prototype={
IK(){var x,w=this.a,v=w.qg()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qg()!==2752925)return!1
x=this.b
x.a=w.ar()
x.b=w.ar()
return!0},
nh(d){var x,w,v,u=this,t=null
if(!u.aQf())return t
x=u.b
w=x.a
u.d=A.ip(t,t,B.aI,0,B.bS,x.b,t,0,4,t,B.aI,w,!1)
u.aWm()
if(!u.b0_())return t
x=x.w
if(x.length!==0){v=A.db(new C.bS(x),!1,t,0)
x=u.d
x.toString
x.e=A.cvk(v)}return u.d},
aQf(){var x,w,v,u,t=this
if(!t.IK())return!1
t.fr=A.d7y()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.aw8(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cKg(x.ix(u))
t.c=u
x.d+=v.d
u.fF(1)
t.c.fF(1)
t.b08(t.x,t.fr)
t.b_Z()
if(!t.b04(x))return!1
t.b06()
t.c.fF(1)
t.b05()
return!0},
b08(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fF(1)!==0
d.a=t
if(t){d.b=u.c.fF(1)!==0
if(u.c.fF(1)!==0){d.c=u.c.fF(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fF(1)!==0){w=u.c
v=w.fF(7)
w=w.fF(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fF(1)!==0){w=u.c
v=w.fF(6)
w=w.fF(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fF(1)!==0?u.c.fF(8):255
t.$flags&2&&C.I(t)
t[x]=w}}else d.b=!1
return!0},
b_Z(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fF(1)!==0
t.b=u.c.fF(6)
t.c=u.c.fF(3)
s=u.c.fF(1)!==0
t.d=s
if(s)if(u.c.fF(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fF(1)!==0){w=u.c
v=w.fF(6)
w=w.fF(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fF(1)!==0){w=u.c
v=w.fF(6)
w=w.fF(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bA=s
return!0},
b04(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ej(1,p.fF(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.LX(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a4W(d.yK(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cKg(d.yK(q-w,d.d-d.b+w))
return w<q},
b06(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fF(7)
w=i.c.fF(1)!==0?i.c.Fo(4):0
v=i.c.fF(1)!==0?i.c.Fo(4):0
u=i.c.fF(1)!==0?i.c.Fo(4):0
t=i.c.fF(1)!==0?i.c.Fo(4):0
s=i.c.fF(1)!==0?i.c.Fo(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.z0[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.z2[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.z0[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.z2[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.z0[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.z2[j]}},
b05(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hX(B.bhN[x][w][v][u])!==0?r.c.fF(8):B.aTz[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fF(1)!==0
r.fx=t
if(t)r.fy=r.c.fF(8)},
b12(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bA
k.toString
if(k>0){x=l.w
for(k=x.e,w=x.f,v=l.x,u=v.e,t=0;t<4;++t){if(v.a){s=u[t]
if(!v.c){r=x.b
r.toString
s+=r}}else s=x.b
for(q=0;q<=1;++q){r=l.C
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
aWm(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ab=j
x=J.k5(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.LC(),new A.LC()],j)
m.C=x
j=m.at
j.toString
x=J.k5(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.aw9(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bA
t.toString
s=B.yf[t]
r=s*u
q=(s/2|0)*j
m.p1=A.db(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.db(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.db(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.db(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.db(new Uint8Array(p),!1,l,0)
m.ry=A.db(new Uint8Array(p),!1,l,0)
k=m.bA
k.toString
o=B.yf[k]
if(k===2)m.ch=m.ay=0
else{k=m.y
k===$&&C.a()
k=D.i.b4(k-o,16)
m.ay=k
j=m.Q
j.toString
j=D.i.b4(j-o,16)
m.ch=j
if(k<0)m.ay=0
if(j<0)m.ch=0}k=m.as
k.toString
k=D.i.b4(k+15+o,16)
m.cx=k
j=m.z
j===$&&C.a()
j=D.i.b4(j+15+o,16)
m.CW=j
u=m.at
u.toString
if(j>u)m.CW=u
j=m.ax
j.toString
if(k>j)m.cx=j
n=u+1
x=J.k5(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.aw6()
m.k3=x
k=m.at
k.toString
x=J.k5(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.aw7(j,new Uint8Array(16))}m.bN=x
k=m.at
k.toString
m.k4=C.c8(k,l,!1,y.B)
m.b12()
A.d7_()
m.e=new A.bpL()
return!0},
b0_(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
t=j.bN
t===$&&C.a()
p=t[u]
if(w.b){u=j.c
u===$&&C.a()
u=u.hX(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hX(o.a[1]):2+t.hX(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hX(t)!==0}else n=!1
j.b03()
if(!n)n=j.b07(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bA
u.toString
if(u>0){u=j.k4
u===$&&C.a()
t=j.y1
o=j.C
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
D.T.ir(x,0,4,0)
j.y1=0
j.b2c()
u=j.bA
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aPg(k))return!1
u=++j.y2}return!0},
b2c(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.db(a5,!1,a3,40)
w=A.db(a2.ok,!1,a3,584)
v=A.db(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bN
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.q9(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.q9(q,4,w,t)
v.q9(q,4,v,t)}}else{for(r=0;r<16;++r)J.cj(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cj(w.a,w.d+t,129)
J.cj(v.a,v.d+t,129)}if(a5){J.cj(v.a,v.d+-33,129)
J.cj(w.a,w.d+-33,129)
J.cj(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xG(-32,16,p.a)
w.xG(-32,8,p.b)
v.xG(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.vE(t,q,q+21,127)
q=w.a
t=w.d+-33
J.vE(q,t,t+9,127)
t=v.a
q=v.d+-33
J.vE(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cA(x,a3,-16)
l=m.KH()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.vE(q,k,k+4,t)}else m.xG(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cA(x,a3,B.TP[i])
B.bdE[t[i]].$1(h)
n.toString
q=i*16
a2.aaT(n,new A.mB(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cKj(u,a4,s.c[0])
t.toString
B.bjD[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cA(x,a3,B.TP[i])
n.toString
t=i*16
a2.aaT(n,new A.mB(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cKj(u,a4,s.d)
q.toString
B.PZ[q].$1(w)
B.PZ[q].$1(v)
q=Math.min(384,384)
g=new A.mB(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tW(g,w)
k.tW(A.cA(g,a3,16),A.cA(w,a3,4))
f=A.cA(g,a3,32)
e=A.cA(w,a3,128)
k.tW(f,e)
k.tW(A.cA(f,a3,16),A.cA(e,a3,4))}else{k===$&&C.a()
k.asy(g,w)}}d=new A.mB(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tW(d,v)
q.tW(A.cA(d,a3,16),A.cA(v,a3,4))
t=A.cA(d,a3,32)
k=A.cA(v,a3,128)
q.tW(t,k)
q.tW(A.cA(t,a3,16),A.cA(k,a3,4))}else{q===$&&C.a()
q.asy(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dY(p.a,0,16,x.h6(),480)
D.T.dY(p.b,0,8,w.h6(),224)
D.T.dY(p.c,0,8,v.h6(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.q9(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.q9(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.q9(a1+r*t,8,v,k)}++u}},
aaT(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bo9(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.kd(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.kd(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.kd(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.kd(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bpN(f,0,w+u,s,t)
A.bpN(f,1,w+v,s,t)
A.bpN(f,2,w-v,s,t)
A.bpN(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.KK(e,f)
break
default:break}},
aNM(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cA(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bA===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a6l(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aAt(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a6m(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aAu(w,k,u)}}else{t=m.R8
x=m.p2
x===$&&C.a()
s=d*8
r=A.cA(x,l,s)
x=m.p3
x===$&&C.a()
q=A.cA(x,l,s)
p=j.d
if(d>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.C_(w,1,k,16,s,v,p)
t.toString
x.C_(r,1,t,8,s,v,p)
x.C_(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bga(w,k,u,v,p)
t.toString
o=A.cA(r,l,4)
n=A.cA(q,l,4)
x.BZ(o,1,t,8,u,v,p)
x.BZ(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.C_(w,k,1,16,s,v,p)
t.toString
x.C_(r,t,1,8,s,v,p)
x.C_(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bos(w,k,u,v,p)
t.toString
x=4*t
o=A.cA(r,l,x)
n=A.cA(q,l,x)
j.BZ(o,t,1,8,u,v,p)
j.BZ(n,t,1,8,u,v,p)}}},
aP2(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aNM(x,w.y2);++x}},
aPg(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bA
e.toString
x=B.yf[e]
e=g.p4
e.toString
w=x*e
e=g.R8
e.toString
v=(x/2|0)*e
e=g.p1
e===$&&C.a()
u=-w
t=A.cA(e,f,u)
e=g.p2
e===$&&C.a()
s=-v
r=A.cA(e,f,s)
e=g.p3
e===$&&C.a()
q=A.cA(e,f,s)
p=g.y2
e=g.cx
e.toString
o=p*16
n=(p+1)*16
if(d)g.aP2()
if(p!==0){o-=x
g.to=A.cA(t,f,0)
g.x1=A.cA(r,f,0)
g.x2=A.cA(q,f,0)}else{g.to=A.cA(g.p1,f,0)
g.x1=A.cA(g.p2,f,0)
g.x2=A.cA(g.p3,f,0)}e=p<e-1
if(e)n-=x
m=g.as
m.toString
if(n>m)n=m
g.xr=null
if(g.ab!=null&&o<n){m=g.xr=g.aMP(o,n-o)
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
g.b1i(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.q9(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.q9(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.q9(s,v,q,8*m)}return!0},
b1i(d,e,f,g){if(f<=0||g<=0)return!1
this.aOw(e,f,g)
this.aOv(e,f,g)
return!0},
W7(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Pm(d,e,f,g){var x=19077*d
g.m(0,0,this.W7(x+26149*f+-3644112))
g.m(0,1,this.W7(x-6419*e-13320*f+2229552))
g.m(0,2,this.W7(x+33050*e+-4527440))},
P6(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bpX(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Pm(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.Pm(w,a4&255,a4>>>16,b2)
b2.m(0,3,255)}for(v=1;v<=a1;++v,a3=t,a2=u){u=d.$2(J.K(a7.a,a7.d+v),J.K(a8.a,a8.d+v))
t=d.$2(J.K(a9.a,a9.d+v),J.K(b0.a,b0.d+v))
s=a2+u+a3+t+524296
r=D.i.Y(s+2*(u+a3),3)
q=D.i.Y(s+2*(a2+t),3)
a4=D.i.Y(r+a2,1)
p=D.i.Y(q+u,1)
w=2*v
o=w-1
n=J.K(a5.a,a5.d+o)
m=a4&255
l=a4>>>16
k=o*4
j=A.cA(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.cj(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cj(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cj(j.a,j.d+2,h)
J.cj(j.a,j.d+3,255)
n=J.K(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cA(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cj(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cj(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cj(i.a,i.d+2,h)
J.cj(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.K(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cA(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cj(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cj(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cj(k.a,k.d+2,h)
J.cj(k.a,k.d+3,255)
w=J.K(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cA(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cj(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cj(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cj(j.a,j.d+2,h)
J.cj(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cA(b1,e,o)
f.Pm(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cA(b2,e,o)
f.Pm(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aOv(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cA(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.K(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dX(s,u,null);(q==null?new A.fc():q).saK(0,r)}x.d=x.d+o.a}},
aOw(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.db(J.dS(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cA(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cA(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cA(h,k,0)
u=d+f
t=D.i.Y(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cA(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cA(j,k,0)
if(d===0){l.P6(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.P6(j,x,r,q,w,v,A.cA(i,k,-s),i,e)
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
l.P6(A.cA(x,k,-n),x,r,q,w,v,A.cA(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xG(0,e,x)
l.rx.xG(0,t,w)
l.ry.xG(0,t,v);--p}else if((u&1)===0)l.P6(x,k,w,v,w,v,A.cA(i,k,s),k,e)
return p},
aMP(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.ab
w=new A.bqF(x,m,l)
v=x.cs()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge6())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.awr(B.o9,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.aw4(x,s)
s=r.d=J.dS(D.ct.gal(s),0,null)
q=x.cs()
s.$flags&2&&C.I(s)
s[0]=q
q=x.cs()
s.$flags&2&&C.I(s)
s[1]=q
q=x.cs()
s.$flags&2&&C.I(s)
s[2]=q
q=x.cs()
s.$flags&2&&C.I(s)
s[3]=q
q=x.cs()
s.$flags&2&&C.I(s)
s[4]=q
q=x.cs()
s.$flags&2&&C.I(s)
s[5]=q
q=x.cs()
s.$flags&2&&C.I(s)
s[6]=q
x=x.cs()
s.$flags&2&&C.I(s)
s[7]=x
u=new A.ame(r,t,n,u)
u.db=m
w.x=u
u.Gk(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a7O&&n.aWP()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.p9(D.T.gal(x),0,null)}else{w.y=!1
w.x.a8c()}}else w.r=1
o.a3=w}n=o.a3
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.IJ(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.db(n,!1,null,d*m)},
b07(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bN
a3===$&&C.a()
w=a3[a1.y1]
v=A.db(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bju(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.db(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Xh(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b6L(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cj(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Xh(a5,o,i+(m&1),x.a,n,v)
i=r>n?1:0
m=m>>>1|i<<7
a3=J.K(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=h<<2|a3
v.d+=16}m=m>>>4
l=l>>>1|i<<7
k=(k<<8|h)>>>0}f=l>>>4
for(e=m,d=0,a0=0;a0<4;a0+=2){a3=4+a0
m=D.i.ii(a4.a,a3)
l=D.i.ii(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Xh(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.K(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.ej(h,4*a0))>>>0
e=(e|D.i.ej(m<<4>>>0,a0))>>>0
f=(f|D.i.ej(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
b6L(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
for(x=0;x<4;++x){w=12+x
v=J.K(d.a,d.d+x)+J.K(d.a,d.d+w)
u=4+x
t=8+x
s=J.K(d.a,d.d+u)+J.K(d.a,d.d+t)
r=J.K(d.a,d.d+u)-J.K(d.a,d.d+t)
q=J.K(d.a,d.d+x)-J.K(d.a,d.d+w)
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
J.cj(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cj(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cj(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cj(e.a,e.d+(p+48),u)
p+=64}},
aQk(d,e){var x,w,v,u,t,s
if(d.hX(e[3])===0)x=d.hX(e[4])===0?2:3+d.hX(e[5])
else if(d.hX(e[6])===0)x=d.hX(e[7])===0?5+d.hX(159):7+2*d.hX(165)+d.hX(145)
else{w=d.hX(e[8])
v=2*w+d.hX(e[9+w])
u=B.b3R[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hX(u[s])
x+=3+D.i.ej(8,v)}return x},
Xh(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hX(p[0])===0)return h
for(;d.hX(p[1])===0;){++h
p=e[B.SA[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.SA[x]].a
if(d.hX(p[2])===0){p=w[1]
v=1}else{v=this.aQk(d,p)
p=w[2]}u=B.bco[h]
t=d.b
t===$&&C.a()
s=d.a8y(D.i.Y(t,1))
t=d.b
r=B.RR[t]
d.b=B.RN[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cj(i.a,i.d+u,t*q)}return 16},
b03(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bN
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hX(145)===0
x.b=n
if(!n){if(o.c.hX(156)!==0)w=o.c.hX(128)!==0?1:3
else w=o.c.hX(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.T.ir(l,m,m+4,w)
D.T.ir(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bcB[l[j]][w]
q=B.QC[o.c.hX(r[0])]
for(;q>0;)q=B.QC[2*q+o.c.hX(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.T.dY(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hX(142)===0)n=0
else if(o.c.hX(114)===0)n=2
else n=o.c.hX(183)!==0?1:3
x.d=n}}
A.a4W.prototype={
fF(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eB(this.hX(128),w))>>>0
return x},
Fo(d){var x=this.fF(d)
return this.fF(1)===1?-x:x},
hX(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a8y(D.i.Y(v*d,8))
if(w.b<=126)w.b4x()
return x},
a8y(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.cs()
r=s.c
r===$&&C.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.cs()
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
if(D.i.n5(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eB(w,t)
return 1}else{s.b=d
return 0}},
b4x(){var x,w=this,v=w.b
v===$&&C.a()
x=B.RR[v]
w.b=B.RN[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bpL.prototype={
a6m(d,e,f){var x,w=A.cA(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.aeN(w,e,f))this.MU(w,e)}},
a6l(d,e,f){var x,w=A.cA(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.aeN(w,1,f))this.MU(w,1)}},
aAu(d,e,f){var x,w,v=A.cA(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a6m(v,e,f)}},
aAt(d,e,f){var x,w=A.cA(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a6l(w,e,f)}},
bos(d,e,f,g,h){var x,w,v=A.cA(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.BZ(v,e,1,16,f,g,h)}},
bga(d,e,f,g,h){var x,w=A.cA(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.BZ(w,1,e,16,f,g,h)}},
C_(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cA(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.aeO(h,e,a0,a1))if(this.ads(h,e,a2))this.MU(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.ctv()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.ql()[255+s+i]
J.cj(h.a,h.d+x,m)
m=$.ql()[255+r+j]
J.cj(h.a,h.d+w,m)
m=$.ql()[255+q+k]
J.cj(h.a,h.d+v,m)
m=$.ql()[255+p-k]
J.cj(h.a,h.d,m)
m=$.ql()[255+o-j]
J.cj(h.a,h.d+e,m)
m=$.ql()[255+n-i]
J.cj(h.a,h.d+u,m)}h.d+=f}},
BZ(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cA(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.aeO(k,e,h,i))if(this.ads(k,e,j))this.MU(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.ctw()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.ql()[255+u+l]
J.cj(k.a,k.d+x,o)
o=$.ql()[255+t+m]
J.cj(k.a,k.d+w,o)
o=$.ql()[255+s-n]
J.cj(k.a,k.d,o)
o=$.ql()[255+r-l]
J.cj(k.a,k.d+e,o)}k.d+=f}},
MU(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.ctv()[1020+x-t],r=$.ctw(),q=r[112+D.i.kd(D.i.Y(s+4,3),32)],p=r[112+D.i.kd(D.i.Y(s+3,3),32)]
d.m(0,w,$.ql()[255+v+p])
d.m(0,0,$.ql()[255+u-q])},
ads(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aPI()
return t[255+x-w]>f||t[255+u-v]>f},
aeN(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aPI()[255+w-v]+$.ctu()[255+x-u]<=f},
aeO(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aPI(),o=255+v
if(2*p[255+u-t]+$.ctu()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tW(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
for(x=0,w=0,v=0;v<4;++v){u=x+8
t=J.K(d.a,d.d+x)+J.K(d.a,d.d+u)
s=J.K(d.a,d.d+x)-J.K(d.a,d.d+u)
u=x+4
r=D.i.Y(J.K(d.a,d.d+u)*35468,16)
q=x+12
p=D.i.Y(J.K(d.a,d.d+q)*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.Y(J.K(d.a,d.d+u)*85627,16)
q=D.i.Y(J.K(d.a,d.d+q)*35468,16)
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
A.Er(e,l,0,0,t+n)
A.Er(e,l,1,0,s+o)
A.Er(e,l,2,0,s-o)
A.Er(e,l,3,0,t-n);++w
l+=32}},
bo9(d,e,f,g){this.tW(e,f)
if(g)this.tW(A.cA(e,null,16),A.cA(f,null,4))},
KK(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.Er(e,0,w,x,v)},
asy(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.KK(d,e)
if(J.K(d.a,d.d+16)!==0)x.KK(A.cA(d,w,16),A.cA(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.KK(A.cA(d,w,32),A.cA(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.KK(A.cA(d,w,48),A.cA(e,w,132))}}
A.bpQ.prototype={}
A.bpU.prototype={}
A.bpW.prototype={}
A.a4V.prototype={}
A.bpV.prototype={}
A.bpM.prototype={}
A.LC.prototype={}
A.aw6.prototype={}
A.aw8.prototype={}
A.aw7.prototype={}
A.aw9.prototype={}
A.a4X.prototype={
IK(){var x,w=this.b
if(w.iF(8)!==47)return!1
x=this.c
x.f=B.uV
x.a=w.iF(14)+1
x.b=w.iF(14)+1
x.d=w.iF(1)!==0
if(w.iF(3)!==0)return!1
return!0},
nh(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.IK())return r
x=s.c
s.Gk(x.a,x.b,!0)
s.a8c()
w=x.a
s.d=A.ip(r,r,B.aI,0,B.bS,x.b,r,0,4,r,B.aI,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Wv(w,v,u,u,s.gb18()))return r
x=x.w
if(x.length!==0){t=A.db(new C.bS(x),!1,r,0)
x=s.d
x.toString
x.e=A.cvk(t)}return s.d},
a8c(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dS(D.ct.gal(x),0,null)
w.cx=v
return!0},
b24(d){var x,w,v,u=this,t=u.b,s=t.iF(2),r=u.ay,q=D.i.ej(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.aw5(B.a7N)
u.ax.push(x)
r=B.biY[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iF(3)+2
x.e=t
x.d=u.Gk(A.Es(x.b,t),A.Es(x.c,x.e),!1)
break
case 3:w=t.iF(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.Es(x.b,v)
x.e=v
x.d=u.Gk(w,1,!1)
u.aOO(w,x)
break
case 2:break
default:throw C.t(A.cm("Invalid WebP transform type: "+s))}return!0},
Gk(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iF(1)!==0;){t=C.b([u,v],w)
if(!p.b24(t))throw C.t(A.cm("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iF(1)!==0){s=x.iF(4)
if(!(s>=1&&s<=11))throw C.t(A.cm("Invalid Color Cache"))}else s=0
if(!p.b1T(u,v,s,f))throw C.t(A.cm("Invalid Huffman Codes"))
if(s>0){x=D.i.ej(1,s)
p.r=x
p.w=new A.bpR(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.Es(u,r)
p.x=r===0?4294967295:D.i.ej(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Wv(q,u,v,v,null))throw C.t(A.cm("Failed to decode image data."))
p.e=0
return q},
Wv(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fR(a1,a9),a3=D.i.ah(a1,a9),a4=a0.abV(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.GF(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zi()
r=a4.a
o=r[0].xQ(u)
n=0
if(o<256){m=r[1].xQ(u)
if(u.a>=32)u.zi()
l=A.cPB(r[2].xQ(u),o,m,r[3].xQ(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fT(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Nc(o-256)
g=r[4].xQ(u)
if(u.a>=32)u.zi()
f=a0.afF(a9,a0.Nc(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.GF(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fT(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fT(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.I(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.I(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fT(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aWP(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aOU(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a8l(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.db(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.K(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aMs(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fR(n,d),l=D.i.ah(n,d),k=o.abV(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.GF(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zi()
x=k.a
v=x[0].xQ(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.WX(m)
l=0}}else if(v<280){u=o.Nc(v-256)
t=x[4].xQ(n)
if(n.a>=32)n.zi()
s=o.afF(d,o.Nc(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.WX(m)}if(j<h&&(l&g)>>>0!==0){w=o.GF(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.WX(m)
o.e=j
return!0},
WX(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.db(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.db(t,!1,null,r*w)
u.ax[0].baM(w,w+s,x,v)}u.f=d},
b19(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a8l(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jW(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a8l(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.ct.dY(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bid(q,p,x,w,x,o)}},
b1T(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iF(1)!==0){x=l.b.iF(3)+2
w=A.Es(d,x)
v=A.Es(e,x)
u=w*v
t=l.Gk(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.k5(k,y.f)
for(p=0;p<k;++p)q[p]=A.d_G()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b8g[n]
if(n===0&&o)m+=D.i.ej(1,f)
if(!l.b1R(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b1R(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iF(1)!==0){x=y.t
w=C.b([0,0],x)
v=C.b([0,0],x)
u=C.b([0,0],x)
t=o.iF(1)+1
w[0]=o.iF(o.iF(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iF(8)
v[1]=1
u[1]=x}s=e.ba0(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iF(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bbO[p]]=o.iF(3)
s=this.b1S(r,d,u)
if(s)s=e.ala(u,d)}return s},
b1S(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cFA()
if(!j.ala(d,19))return!1
x=this.b
if(x.iF(1)!==0){w=2+x.iF(2+2*x.iF(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zi()
r=j.xQ(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aHM[p]
n=B.aNr[p]
m=x.iF(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Nc(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ej(2+(d&1),x)+this.b.iF(x)+1},
afF(d,e){var x,w
if(e>120)return e-120
else{x=B.b8D[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aOO(d,e){var x,w,v,u,t,s,r=D.i.ej(1,D.i.ii(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dS(D.ct.gal(p),0,null)
w=J.dS(D.ct.gal(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
GF(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
abV(d,e){var x=this,w=x.GF(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.ame.prototype={
bfp(d){return this.aOU(d)}}
A.aw4.prototype={
arf(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fT(x[0],v)+((x[1]&B.zj[v])>>>0)*(B.zj[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fT(x[1],v-32)}return w},
iF(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.arf()
x=B.zj[d]
w.a+=d
w.zi()
return(v&x)>>>0}else throw C.t(A.cm("Not enough data in input."))},
zi(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bpR.prototype={}
A.LD.prototype={
L(){return"VP8LImageTransformType."+this.b}}
A.aw5.prototype={
bid(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b8Z(h,i,i+(e-d)*s)
break
case 0:t.blP(d,e,h,i)
if(e!==t.c){x=i-s
D.ct.dY(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.baN(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.Es(s,t.e)
u=i+w*s-v
D.ct.dY(h,u,u+v,f,i)
t.alQ(d,e,f,u,h,i)}else t.alQ(d,e,f,g,h,i)
break}},
baM(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ii(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ej(1,r)-1
w=D.i.ej(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cj(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cj(g.a,g.d,r>>>8&255);++g.d}},
alQ(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ii(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ej(1,p)-1
w=D.i.ej(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.ii(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
baN(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ej(1,e)-1,a0=A.Es(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.p8()
o.$flags&2&&C.I(o)
o[0]=p
p=$.qn()
n=p[0]
o[0]=q
m=p[0]
l=$.aPL()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cty()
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
blP(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bpS(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bpS(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ej(1,w)-1
u=A.Es(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bpS(f,g,f[g-n])
r=t+1
q=$.cKi[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cKi[o.d[r]>>>8&15]
r=p}w=g+x
A.bpS(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b8Z(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bqF.prototype={
ge6(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
IJ(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge6())return!1
x=B.bjO[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dY(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aMs(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Wv(s,t.a,t.b,w,u.gbfo())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aNf(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aNf(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a55.prototype={
aHJ(d,e){var x=this,w=d.cs()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.amf.prototype={}
A.als.prototype={
a_A(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.ir(w.a,0,128,255)
return!0},
ala(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a_A(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.VC(w,0,0)}u=new Int32Array(e)
if(!s.aW0(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.VC(v,u[v],t))return!1}return s.f===s.e},
ba0(d,e,f,g,h){var x,w,v,u=this
if(!u.a_A(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.VC(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xQ(d){var x,w,v=this,u=d.arf(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.aeQ(x))
d.a=t
return v.d[x<<1>>>0]},
VC(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.agC(e,f)
for(w=D.i.eB(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eB(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.agC(D.i.n5(e,f-7),7)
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
o+=t[s]+(D.i.n5(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.aYL(o))l.aYM(o,0)
else if(l.aeQ(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
agC(d,e){return D.i.fT((B.TY[d&15]<<4|B.TY[D.i.Y(d,4)])>>>0,8-e)},
aYM(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
aeQ(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aYL(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aW0(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.Zr.prototype={
h(d,e){return this.a[e]}}
A.SO.prototype={
L(){return"WebPFormat."+this.b}}
A.awr.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.amg.prototype={}
A.awq.prototype={
Ei(d){var x=A.db(d,!1,null,0)
this.b=x
if(!this.abR(x))return!1
return!0},
kg(d){var x,w=this,v=null,u=A.db(d,!1,v,0)
w.b=u
if(!w.abR(u))return v
u=new A.amg(B.o9,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.ak9(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cxT(x,u).IK())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cxR(x,u).IK())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cm("Unknown format for WebP"))}},
ju(d){var x,w,v,u,t=this,s=t.b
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
return t.aal(s.yK(x,w),d)}w=x.f
if(w===B.uV){u=s.yK(x.ch,x.ay)
s=t.a
s.toString
return A.cxT(u,s).nh(0)}else if(w===B.CR){u=s.yK(x.ch,x.ay)
s=t.a
s.toString
return A.cxR(u,s).nh(0)}return null},
lr(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.kg(e)==null)return o
x=p.a.e
if(!x)return p.ju(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.ju(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.go5()
q=t.a
q=q==null?o:q.gdw()
if(q==null)q=B.aI
v=A.ip(o,o,q,t.y,B.bS,x,o,0,r,o,B.aI,s,!1)
w=v}else{w=A.CE(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mG(0,o)}}A.czx(w,t,B.vK,o,o,f.a,f.b,o,o,o,o)
v.mC(w)}return v},
aal(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.amg(B.o9,t)
if(!this.ak9(d,s))return u
if(s.f===B.o9)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.aal(d.yK(t,x),e)}else{v=d.yK(s.ch,s.ay)
t=s.f
if(t===B.uV)return A.cxT(v,s).nh(0)
else if(t===B.CR)return A.cxR(v,s).nh(0)}return u},
abR(d){if(d.iH(4)!=="RIFF")return!1
d.ac()
if(d.iH(4)!=="WEBP")return!1
return!0},
ak9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iH(4)
u=d.ac()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aQP(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.CR
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.uV
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ap(s)
o=p.gA(s)
p=p.gA(s)
s=new A.mB(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c1L
n=d.ac()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Gp(s)
d.ar()
break
case"ANMF":if(!this.aPM(d,e,u))return!1
break
case"ICCP":e.toString
m=d.ix(u)
d.d=d.d+(m.c-m.d)
m.h6()
break
case"EXIF":e.toString
e.w=d.iH(u)
break
case"XMP ":e.toString
d.iH(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.o9},
aQP(d,e){var x,w,v,u,t=d.cs()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.qg()!==0)return!1
v=d.qg()
u=d.qg()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aPM(d,e,f){var x,w=d.qg(),v=d.qg()
d.qg()
d.qg()
x=new A.amf(w*2,v*2,d.qg())
x.aHJ(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b3A.prototype={
L(){return"IccProfileCompression."+this.b}}
A.ZF.prototype={
baW(){var x,w=this
if(w.b===B.xS)return w.c
x=B.w9.anH(w.c,null)
w.c=x
w.b=B.xS
return x}}
A.akA.prototype={
L(){return"FrameType."+this.b}}
A.nq.prototype={
gj7(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aHd(d,e,f,g){var x,w,v,u=this,t=d.gdw(),s=d.go5(),r=d.a
u.aa8(g,e,t,s,r==null?null:r.geI())
t=d.b
if(t!=null)u.b=C.jI(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jI(t,s,s)}u.gj7().push(u)
if(!f){x=d.gj7().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mC(A.Pm((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aHb(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jI(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jI(s,x,x)}t.gj7().push(t)
if(!e&&d.gj7().length>1){w=d.gj7().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mC(A.CE((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aHc(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj7().push(i)
if(a6>4)throw C.t(A.cm("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wf
else if(a6===4)a7=E.we
else{x=a6===1?E.EJ:E.EI
a7=x}if(a6===1)a7=E.EJ
else if(a6===2)a7=E.EI
else if(a6===3){if(a7!==E.wf&&a7!==E.EH)a7=E.wf}else if(a6===4)if(a7!==E.EE&&a7!==E.we&&a7!==E.EF&&a7!==E.EG)a7=E.we
i.adC(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ih(x.gal(x))
v=J.dS(e,f,null)
if(h===B.eO)b0=D.k.hq(b2*a6/8)
else if(h===B.fe){x=D.k.hq(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.ff)x=D.k.hq(x/2)
else{u=E.bE_.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpa()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hm(w,r,o,C.avN(v,q,q+s))}if(a6===3&&a7===E.EH)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
n.saA(0,n.gaM(n))
n.saM(0,m)}else{x=a6===4
if(x&&a7===E.EF)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaL()
k=n.gaM(n)
n.saA(0,n.gaK(n))
n.saL(k)
n.saM(0,l)
n.saK(0,m)}else if(x&&a7===E.EG)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaL()
k=n.gaM(n)
n.saA(0,n.gaK(n))
n.saL(m)
n.saM(0,l)
n.saK(0,k)}else if(x&&a7===E.EE)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaL()
k=n.gaM(n)
j=n.gaK(n)
n.saA(0,k)
n.saL(l)
n.saM(0,m)
n.saK(0,j)}}},
mC(d){var x=this
if(d==null)d=A.CE(x,!0,!0)
d.z=x.gj7().length
if(D.h.gaG(x.gj7())!==d)x.gj7().push(d)
return d},
CN(){return this.mC(null)},
adC(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Yr(f)
x=!1
if(j==null)if(l)x=w.gdw()===B.eO||w.gdw()===B.fe||w.gdw()===B.ff||w.gdw()===B.aI||w.gdw()===B.cT
w.aa8(d,e,g,i,x?w.aLY(g,k,i):j)},
aa8(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hq(d*g/8)
w=new A.Pr($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hq(d/8)
w=new A.Pr($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hq(d*(g<<1>>>0)/8)
w=new A.Pt($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hq(d/4)
w=new A.Pt($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hq(d*1.5):D.k.hq(d/2)
w=new A.Pv($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hq(d/2)
w=new A.Pv($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cFS(d,e,g)
else v.a=new A.Pw(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Ps(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Ps(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d0g(d,e,g)
break
case 6:v.a=new A.ZO(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.ZM(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.ZN(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d0e(d,e,g)
break
case 10:v.a=A.d0f(d,e,g)
break
case 11:v.a=new A.ZL(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gbW(0)+", "+x.gbw(0)+", "+x.gdw().b+", "+x.go5()+")"},
gbW(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbw(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdw(){var x=this.a
x=x==null?null:x.gdw()
return x==null?B.aI:x},
gtp(){var x=this.e
return x==null?this.e=new A.OO(C.O(y.N,y.P)):x},
azl(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
ga9(d){var x=this.a
return x.ga9(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h6(){var x=this.a
x=x==null?null:J.ih(x.gal(x))
return x==null?J.ih(this.gal(0)):x},
go5(){var x=this.a
x=x==null?null:x.geI()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goW(){var x=this.a
return(x==null?null:x.geI())!=null},
glW(){var x=this.a
x=x==null?null:x.glW()
return x==null?0:x},
apx(d,e){return d>=0&&e>=0&&d<this.gbW(0)&&e<this.gbw(0)},
n1(d,e,f,g){var x=this.a
x=x==null?null:x.n1(d,e,f,g)
if(x==null)x=new A.yG(new Uint8Array(0))
return x},
dX(d,e,f){var x=this.a
x=x==null?null:x.dX(d,e,f)
return x==null?new A.fc():x},
n3(d,e){return this.dX(d,e,null)},
jU(d,e){if(d<0||d>=this.gbW(0)||e<0||e>=this.gbw(0))return new A.fc()
return this.dX(d,e,null)},
aye(d,e,f){switch(f.a){case 0:return this.jU(D.k.F(d),D.k.F(e))
case 1:case 3:return this.ayf(d,e)
case 2:return this.ayd(d,e)}},
ayf(d,e){var x,w,v,u,t,s,r=this,q=D.k.F(d),p=q-(d>=0?0:1),o=p+1
q=D.k.F(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b4o(d-p,e-x)
v=r.jU(p,x)
u=w>=r.gbw(0)?v:r.jU(p,w)
t=o>=r.gbW(0)?v:r.jU(o,x)
s=o>=r.gbW(0)||w>=r.gbw(0)?v:r.jU(o,w)
return r.n1(q.$4(v.gaA(v),t.gaA(t),u.gaA(u),s.gaA(s)),q.$4(v.gaL(),t.gaL(),u.gaL(),s.gaL()),q.$4(v.gaM(v),t.gaM(t),u.gaM(u),s.gaM(s)),q.$4(v.gaK(v),t.gaK(t),u.gaK(u),s.gaK(s)))},
ayd(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.F(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.F(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b4n()
r=c4.jU(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jU(c7,w)
n=q?r:c4.jU(c6,w)
m=w<0
l=m||c8>=c4.gbW(0)?r:c4.jU(c8,w)
k=c9>=c4.gbW(0)||m?r:c4.jU(c9,w)
j=c5.$5(t,o.gaA(o),n.gaA(n),l.gaA(l),k.gaA(k))
i=c5.$5(t,o.gaL(),n.gaL(),l.gaL(),k.gaL())
h=c5.$5(t,o.gaM(o),n.gaM(n),l.gaM(l),k.gaM(k))
g=c5.$5(t,o.gaK(o),n.gaK(n),l.gaK(l),k.gaK(k))
f=q?r:c4.jU(c7,x)
e=c8>=c4.gbW(0)?r:c4.jU(c8,x)
d=c9>=c4.gbW(0)?r:c4.jU(c9,x)
a0=c5.$5(t,f.gaA(f),r.gaA(r),e.gaA(e),d.gaA(d))
a1=c5.$5(t,f.gaL(),r.gaL(),e.gaL(),d.gaL())
a2=c5.$5(t,f.gaM(f),r.gaM(r),e.gaM(e),d.gaM(d))
a3=c5.$5(t,f.gaK(f),r.gaK(r),e.gaK(e),d.gaK(d))
a4=!p||v>=c4.gbw(0)?r:c4.jU(c7,v)
a5=v>=c4.gbw(0)?r:c4.jU(c6,v)
a6=c8>=c4.gbW(0)||v>=c4.gbw(0)?r:c4.jU(c8,v)
a7=c9>=c4.gbW(0)||v>=c4.gbw(0)?r:c4.jU(c9,v)
a8=c5.$5(t,a4.gaA(a4),a5.gaA(a5),a6.gaA(a6),a7.gaA(a7))
a9=c5.$5(t,a4.gaL(),a5.gaL(),a6.gaL(),a7.gaL())
b0=c5.$5(t,a4.gaM(a4),a5.gaM(a5),a6.gaM(a6),a7.gaM(a7))
b1=c5.$5(t,a4.gaK(a4),a5.gaK(a5),a6.gaK(a6),a7.gaK(a7))
b2=!p||u>=c4.gbw(0)?r:c4.jU(c7,u)
b3=u>=c4.gbw(0)?r:c4.jU(c6,u)
b4=c8>=c4.gbW(0)||u>=c4.gbw(0)?r:c4.jU(c8,u)
b5=c9>=c4.gbW(0)||u>=c4.gbw(0)?r:c4.jU(c9,u)
b6=c5.$5(t,b2.gaA(b2),b3.gaA(b3),b4.gaA(b4),b5.gaA(b5))
b7=c5.$5(t,b2.gaL(),b3.gaL(),b4.gaL(),b5.gaL())
b8=c5.$5(t,b2.gaM(b2),b3.gaM(b3),b4.gaM(b4),b5.gaM(b5))
b9=c5.$5(t,b2.gaK(b2),b3.gaK(b3),b4.gaK(b4),b5.gaK(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n1(D.k.F(c0),D.k.F(c1),D.k.F(c2),D.k.F(c3))},
u7(d,e,f){var x
if(y.C.b(f))if(f.geN(f).geI()!=null)if(this.goW()){x=this.a
if(x!=null)x.eX(d,e,f.ge5(f),0,0)
return}x=this.a
if(x!=null)x.jW(d,e,f.gaA(f),f.gaL(),f.gaM(f),f.gaK(f))},
gce(){var x=this.a
x=x==null?null:x.gce()
return x==null?0:x},
mG(d,e){var x=this.a
return x==null?null:x.mG(0,e)},
aw(d){return this.mG(0,null)},
a0I(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdw()
if(a6==null)a6=a2.go5()
x=B.a0e.h(0,a4)
w=!1
if(a4===a2.gdw())if(a6===a2.go5()){v=a2.a
w=(v==null?a3:v.geI())==null}if(w)return A.CE(a2,!1,!1)
for(w=a2.gj7(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a2)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Yr(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.ZF(l,k,new Uint8Array(m.subarray(0,C.vu(0,a3,m.length))))}l=q.w
k=q.r
j=A.ip(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aI,n,!1)
p=q.d
j.d=p!=null?C.jI(p,u,u):a3
if(s!=null)s.mC(j)
else s=j
p=j.a
i=p==null?a3:p.geI()
p=j.a
p=p==null?a3:p.geI()
h=p==null?a3:p.gdw()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fc()
for(p=j.a,p=p.ga9(p),e=a3,d=0;p.v();){a0=p.gP(p)
a1=A.cPB(D.k.eE(f.ghS()*255),D.k.eE(f.ghG()*255),D.k.eE(f.ghP()*255),0)
if(g.aE(0,a1)){o=g.h(0,a1)
o.toString
a0.se5(0,o)}else{g.m(0,a1,d)
a0.se5(0,d)
e=A.qh(f,x,h,a6,e)
i.oe(d,e.gaA(e),e.gaL(),e.gaM(e));++d}f.v()}}else{f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fc()
for(p=j.a,p=p.ga9(p);p.v();){A.qh(f,x,a3,a3,p.gP(p))
f.v()}}if(a5)break}s.toString
return s},
mI(d){return this.a0I(d,!1,null)},
a0G(d){return this.a0I(null,!1,d)},
b9b(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.df(d,d.r,d.e,C.F(d).i("df<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aLY(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cT?w:256
return new A.uz(new Uint8Array(x*f),x,f)
case 4:x=d===B.cT?w:256
return new A.aql(new Uint16Array(x*f),x,f)
case 5:x=d===B.cT?w:256
return new A.a0U(new Uint32Array(x*f),x,f)
case 6:x=d===B.cT?w:256
return new A.aqj(new Int8Array(x*f),x,f)
case 7:x=d===B.cT?w:256
return new A.aqh(new Int16Array(x*f),x,f)
case 8:x=d===B.cT?w:256
return new A.aqi(new Int32Array(x*f),x,f)
case 9:x=d===B.cT?w:256
return new A.aqe(new Uint16Array(x*f),x,f)
case 10:x=d===B.cT?w:256
return new A.aqf(new Float32Array(x*f),x,f)
case 11:x=d===B.cT?w:256
return new A.aqg(new Float64Array(x*f),x,f)}}}
A.mx.prototype={
geI(){return null}}
A.Pp.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cC(w))
return new A.Pp(w,x.a,x.b,x.c)},
gdw(){return B.hf},
gal(d){return D.dx.gal(this.d)},
glW(){return 16},
gpa(){return this.a*this.c*2},
ga9(d){return A.cwB(this)},
ob(d,e,f,g,h){return A.uE(A.cwB(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gce(){return 1},
gq5(){return!0},
n1(d,e,f,g){var x=new Uint16Array(4),w=new A.NP(x)
x[0]=A.hq(d)
x[1]=A.hq(e)
x[2]=A.hq(f)
x[3]=A.hq(g)
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JE)||f.d!==this)f=A.cwB(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=A.hq(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hq(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hq(g)
if(x>2)v[w+2]=A.hq(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hq(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hq(g)
if(x>2){v[w+2]=A.hq(h)
if(x>3)v[w+3]=A.hq(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.Pq.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cC(w))
return new A.Pq(w,x.a,x.b,x.c)},
gdw(){return B.hV},
gal(d){return D.hn.gal(this.d)},
glW(){return 32},
ga9(d){return A.cwC(this)},
ob(d,e,f,g,h){return A.uE(A.cwC(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gce(){return 1},
gpa(){return this.a*this.c*4},
gq5(){return!0},
n1(d,e,f,g){var x=new Float32Array(4),w=new A.NQ(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JF)||f.d!==this)f=A.cwC(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.ZL.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cC(w))
return new A.ZL(w,x.a,x.b,x.c)},
gdw(){return B.iY},
gal(d){return D.ho.gal(this.d)},
gA(d){return this.d.byteLength},
glW(){return 64},
ga9(d){return A.cwD(this)},
ob(d,e,f,g,h){return A.uE(A.cwD(this),e,f,g,h)},
gce(){return 1},
gpa(){return this.a*this.c*8},
gq5(){return!0},
n1(d,e,f,g){var x=new Float64Array(4),w=new A.NR(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JG)||f.d!==this)f=A.cwD(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.ZM.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cC(w))
return new A.ZM(w,x.a,x.b,x.c)},
gdw(){return B.j_},
gal(d){return D.ju.gal(this.d)},
ga9(d){return A.cwE(this)},
ob(d,e,f,g,h){return A.uE(A.cwE(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gce(){return 32767},
gq5(){return!0},
glW(){return 16},
gpa(){return this.a*this.c*2},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int16Array(4),s=new A.NS(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JH)||f.d!==this)f=A.cwE(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.ZN.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cC(w))
return new A.ZN(w,x.a,x.b,x.c)},
gdw(){return B.j0},
gal(d){return D.df.gal(this.d)},
glW(){return 32},
gpa(){return this.a*this.c*4},
ga9(d){return A.cwF(this)},
ob(d,e,f,g,h){return A.uE(A.cwF(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gce(){return 2147483647},
gq5(){return!0},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int32Array(4),s=new A.NT(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JI)||f.d!==this)f=A.cwF(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.ZO.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cC(w))
return new A.ZO(w,x.a,x.b,x.c)},
gdw(){return B.iZ},
gal(d){return D.jv.gal(this.d)},
gpa(){return this.a*this.c},
ga9(d){return A.cwG(this)},
ob(d,e,f,g,h){return A.uE(A.cwG(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gce(){return 127},
gq5(){return!0},
glW(){return 8},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int8Array(4),s=new A.NU(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JJ)||f.d!==this)f=A.cwG(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.Pr.prototype={
boZ(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.ck()
this.d=x},
pJ(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cC(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Pr(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.eO},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gce(){var x=this.f
x=x==null?null:x.gce()
return x==null?1:x},
gq5(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glW(){return 1},
ga9(d){return A.a1j(this)},
ob(d,e,f,g,h){return A.uE(A.a1j(this),e,f,g,h)},
n1(d,e,f,g){var x=new A.NW(4,0)
x.hI(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JK)||f.f!==this)f=A.a1j(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1j(w):x).fY(0,d,e)
w.r.k_(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1j(w):x).fY(0,d,e)
w.r.jX(f,g,h)},
jW(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1j(w):x).fY(0,d,e)
w.r.hI(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.Ps.prototype={
pJ(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cC(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Ps(v,x,w.a,w.b,w.c)},
gdw(){return B.cT},
gal(d){return D.dx.gal(this.d)},
glW(){return 16},
gce(){var x=this.e
x=x==null?null:x.gce()
return x==null?65535:x},
gpa(){return this.a*this.c*2},
ga9(d){return A.cwH(this)},
ob(d,e,f,g,h){return A.uE(A.cwH(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gq5(){return!0},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint16Array(4),s=new A.NX(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JL)||f.d!==this)f=A.cwH(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){},
geI(){return this.e}}
A.Pt.prototype={
bp_(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.ck()
this.d=x},
pJ(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cC(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Pt(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fe},
glW(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a1k(this)},
ob(d,e,f,g,h){return A.uE(A.a1k(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gce(){var x=this.f
x=x==null?null:x.gce()
return x==null?3:x},
gq5(){return!1},
n1(d,e,f,g){var x=new A.NY(4,0)
x.hI(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JM)||f.f!==this)f=A.a1k(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1k(w):x).fY(0,d,e)
w.r.k0(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1k(w):x).fY(0,d,e)
w.r.jX(f,g,h)},
jW(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1k(w):x).fY(0,d,e)
w.r.hI(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.Pu.prototype={
pJ(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cC(w))
return new A.Pu(w,x.a,x.b,x.c)},
gdw(){return B.hW},
gal(d){return D.ct.gal(this.d)},
gpa(){return this.a*this.c*4},
glW(){return 32},
gce(){return 4294967295},
ga9(d){return A.cwI(this)},
ob(d,e,f,g,h){return A.uE(A.cwI(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gq5(){return!0},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint32Array(4),s=new A.NZ(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JN)||f.d!==this)f=A.cwI(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){}}
A.Pv.prototype={
bp0(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.ck()
this.d=x},
pJ(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cC(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Pv(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.ff},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a1l(this)},
ob(d,e,f,g,h){return A.uE(A.a1l(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gce(){var x=this.f
x=x==null?null:x.gce()
return x==null?15:x},
gq5(){return!1},
glW(){return 4},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new A.O_(4,new Uint8Array(2))
t.hI(x,w,v,u)
x=t
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JO)||f.e!==this)f=A.a1l(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1l(w):x).fY(0,d,e)
w.r.k5(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1l(w):x).fY(0,d,e)
w.r.jX(f,g,h)},
jW(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1l(w):x).fY(0,d,e)
w.r.hI(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.Pw.prototype={
pJ(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cC(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Pw(v,x,w.a,w.b,w.c)},
gdw(){return B.aI},
gal(d){return D.T.gal(this.d)},
gpa(){return this.a*this.c},
glW(){return 8},
ga9(d){return A.be2(this)},
ob(d,e,f,g,h){return A.uE(A.be2(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gce(){var x=this.e
x=x==null?null:x.gce()
return x==null?255:x},
gq5(){return!1},
n1(d,e,f,g){var x=A.cXb(D.k.F(D.k.au(d,0,255)),D.k.F(D.k.au(e,0,255)),D.k.F(D.k.au(f,0,255)),D.k.F(D.k.au(g,0,255)))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JP)||f.d!==this)f=A.be2(this)
f.fY(0,d,e)
return f},
n3(d,e){return this.dX(d,e,null)},
lK(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jW(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mG(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qh(e,l,B.aI,l,l),j=m.c
if(j===1){x=k==null?0:D.i.au(C.cc(k.gaA(k)),0,255)
j=m.d
D.T.ir(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.au(C.cc(k.gaA(k)),0,255)
w=j?0:D.i.au(C.cc(k.gaL()),0,255)
v=J.cCe(D.T.gal(m.d),0,null)
D.dx.ir(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.au(C.cc(k.gaA(k)),0,255)
w=j?0:D.i.au(C.cc(k.gaL()),0,255)
u=j?0:D.i.au(C.cc(k.gaM(k)),0,255)
t=j?0:D.i.au(C.cc(k.gaK(k)),0,255)
s=J.p9(D.T.gal(m.d),0,null)
D.ct.ir(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.au(C.cc(k.gaA(k)),0,255)
w=j?0:D.i.au(C.cc(k.gaL()),0,255)
u=j?0:D.i.au(C.cc(k.gaM(k)),0,255)
for(r=A.be2(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.F(D.i.au(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saL(w)
r.saM(0,u)}}},
geI(){return this.e}}
A.amh.prototype={
L(){return"Interpolation."+this.b}}
A.bcW.prototype={}
A.aqe.prototype={
ea(d){return new A.aqe(new Uint16Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.hf},
gce(){return 1},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hq(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hq(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hq(f)
if(v>2)x[d+2]=A.hq(g)}},
oa(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
mp(d){var x=this.c[d*this.b],w=$.im
return(w!=null?w:A.j4())[x]},
mn(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.im
return(x!=null?x:A.j4())[w]},
mm(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.im
return(x!=null?x:A.j4())[w]},
nx(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.im
return(x!=null?x:A.j4())[w]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.aqf.prototype={
ea(d){return new A.aqf(new Float32Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.hn.gal(this.c)},
gdw(){return B.hV},
gce(){return 1},
ew(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oe(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.aqg.prototype={
ea(d){return new A.aqg(new Float64Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.ho.gal(this.c)},
gdw(){return B.iY},
gce(){return 1},
ew(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oe(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.aqh.prototype={
ea(d){return new A.aqh(new Int16Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.ju.gal(this.c)},
gdw(){return B.j_},
gce(){return 32767},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.aqi.prototype={
ea(d){return new A.aqi(new Int32Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.df.gal(this.c)},
gdw(){return B.j0},
gce(){return 2147483647},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.aqj.prototype={
ea(d){return new A.aqj(new Int8Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.jv.gal(this.c)},
gdw(){return B.iZ},
gce(){return 127},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.aql.prototype={
ea(d){return new A.aql(new Uint16Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.cT},
gce(){return 65535},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.a0U.prototype={
ea(d){return new A.a0U(new Uint32Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.ct.gal(this.c)},
gdw(){return B.hW},
gce(){return 4294967295},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nx(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.uz.prototype={
ea(d){return A.cHw(this)},
gal(d){return D.T.gal(this.c)},
gdw(){return B.aI},
gce(){return 255},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oe(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
LG(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.F(f)
if(v>2){x[d+2]=D.i.F(g)
if(v>3)x[d+3]=D.i.F(h)}}},
oa(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
mn(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
mm(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nx(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rM(d,e){return this.ew(0,d,0,e)},
rL(d,e){return this.ew(0,d,1,e)},
rK(d,e){return this.ew(0,d,2,e)},
rJ(d,e){return this.ew(0,d,3,e)}}
A.JE.prototype={
ea(d){var x=this
return new A.JE(x.a,x.b,x.c,x.d)},
gdw(){return B.hf},
gA(d){return this.d.c},
geI(){return null},
gce(){return 1},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hq(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hq(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hq(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hq(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.im
w=(x!=null?x:A.j4())[w]}else w=0
return w},
saK(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaL()
u=u.d
w=this.c
v=A.hq(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghS(){return this.gaA(0)/1},
shS(d){this.saA(0,d)},
ghG(){return this.gaL()/1},
shG(d){this.saL(d)},
ghP(){return this.gaM(0)/1},
shP(d){this.saM(0,d)},
ghZ(){return this.gaK(0)/1},
shZ(d){this.saK(0,d)},
gja(){return A.jX(this)},
hH(d,e){var x=this
if(x.d.c>0){x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))}},
jX(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hq(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hq(e)
if(t>2)u[v.c+2]=A.hq(f)}}},
hI(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hq(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hq(e)
if(t>2){u[v.c+2]=A.hq(f)
if(t>3)u[v.c+3]=A.hq(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JE){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JF.prototype={
ea(d){var x=this
return new A.JF(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gce(){return 1},
gdw(){return B.hV},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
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
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w=this.d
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
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saK(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghS(){return this.gaA(0)/1},
shS(d){this.saA(0,d)},
ghG(){return this.gaL()/1},
shG(d){this.saL(d)},
ghP(){return this.gaM(0)/1},
shP(d){this.saM(0,d)},
ghZ(){return this.gaK(0)/1},
shZ(d){this.saK(0,d)},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hI(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JF){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JG.prototype={
ea(d){var x=this
return new A.JG(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gce(){return 1},
gdw(){return B.iY},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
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
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w=this.d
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
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghS(){return this.gaA(0)/1},
shS(d){this.saA(0,d)},
ghG(){return this.gaL()/1},
shG(d){this.saL(d)},
ghP(){return this.gaM(0)/1},
shP(d){this.saM(0,d)},
ghZ(){return this.gaK(0)/1},
shZ(d){this.saK(0,d)},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hI(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JG){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JH.prototype={
ea(d){var x=this
return new A.JH(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gce(){return 32767},
gdw(){return B.j_},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghS(){return this.gaA(0)/32767},
shS(d){this.saA(0,d*32767)},
ghG(){return this.gaL()/32767},
shG(d){this.saL(d*32767)},
ghP(){return this.gaM(0)/32767},
shP(d){this.saM(0,d*32767)},
ghZ(){return this.gaK(0)/32767},
shZ(d){this.saK(0,d*32767)},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hI(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JH){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JI.prototype={
ea(d){var x=this
return new A.JI(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gce(){return 2147483647},
gdw(){return B.j0},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghS(){return this.gaA(0)/2147483647},
shS(d){this.saA(0,d*2147483647)},
ghG(){return this.gaL()/2147483647},
shG(d){this.saL(d*2147483647)},
ghP(){return this.gaM(0)/2147483647},
shP(d){this.saM(0,d*2147483647)},
ghZ(){return this.gaK(0)/2147483647},
shZ(d){this.saK(0,d*2147483647)},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hI(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JI){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JJ.prototype={
ea(d){var x=this
return new A.JJ(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gce(){return 127},
gdw(){return B.iZ},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghS(){return this.gaA(0)/127},
shS(d){this.saA(0,d*127)},
ghG(){return this.gaL()/127},
shG(d){this.saL(d*127)},
ghP(){return this.gaM(0)/127},
shP(d){this.saM(0,d*127)},
ghZ(){return this.gaK(0)/127},
shZ(d){this.saK(0,d*127)},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hI(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JJ){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.be1.prototype={
v(){var x=this,w=x.a
if(w.gia(w)+1>x.d){w.fY(0,x.b,w.giv(w)+1)
return w.giv(w)<=x.e}return w.v()},
gP(d){return this.a}}
A.JK.prototype={
ea(d){var x=this
return new A.JK(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.f.f},
gce(){return this.f.gce()},
gdw(){return B.eO},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.f
w=f*x.e
v.e=w
x=e*x.c
v.c=w+D.i.Y(x,3)
v.d=x&7},
gP(d){return this},
v(){var x,w=this,v=++w.a,u=w.f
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
YK(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fT(x[w],v)&1},
oq(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.YK(0,d):0
else x=w.oa(0,this.YK(0,0),d)
return x},
k_(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.au(D.k.F(e),0,1)
s=B.ba8[w]
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oq(e)},
m(d,e,f){return this.k_(e,f)},
ge5(d){return this.YK(0,0)},
se5(d,e){this.k_(0,e)},
gaA(d){return this.oq(0)},
saA(d,e){this.k_(0,e)},
gaL(){return this.oq(1)},
saL(d){this.k_(1,d)},
gaM(d){return this.oq(2)},
saM(d,e){this.k_(2,e)},
gaK(d){return this.oq(3)},
saK(d,e){this.k_(3,e)},
ghS(){return this.oq(0)/this.f.gce()},
shS(d){this.k_(0,d*this.f.gce())},
ghG(){return this.oq(1)/this.f.gce()},
shG(d){this.k_(1,d*this.f.gce())},
ghP(){return this.oq(2)/this.f.gce()},
shP(d){this.k_(2,d*this.f.gce())},
ghZ(){return this.oq(3)/this.f.gce()},
shZ(d){this.k_(3,d*this.f.gce())},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.k_(0,e.gaA(e))
x.k_(1,e.gaL())
x.k_(2,e.gaM(e))
x.k_(3,e.gaK(e))},
jX(d,e,f){var x=this,w=x.f.c
if(w>0){x.k_(0,d)
if(w>1){x.k_(1,e)
if(w>2)x.k_(2,f)}}},
hI(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k_(0,d)
if(w>1){x.k_(1,e)
if(w>2){x.k_(2,f)
if(w>3)x.k_(3,g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JK){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ap(e)
if(x.gA(e)!==v)return!1
if(u.oq(0)!==x.h(e,0))return!1
if(v>1){if(u.oq(1)!==x.h(e,1))return!1
if(v>2){if(u.oq(2)!==x.h(e,2))return!1
if(v>3)if(u.oq(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.f}}
A.JL.prototype={
ea(d){var x=this
return new A.JL(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.d.e},
gce(){return this.d.gce()},
gdw(){return B.cT},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
bZ(d,e){var x=this.d,w=x.e
if(w!=null)x=w.oa(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mp(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mn(x.d[this.c])
return x},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mm(x.d[this.c])
return x},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nx(x.d[this.c])
return x},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghS(){return this.gaA(0)/this.d.gce()},
shS(d){this.saA(0,d*this.d.gce())},
ghG(){return this.gaL()/this.d.gce()},
shG(d){this.saL(d*this.d.gce())},
ghP(){return this.gaM(0)/this.d.gce()},
shP(d){this.saM(0,d*this.d.gce())},
ghZ(){return this.gaK(0)/this.d.gce()},
shZ(d){this.saK(0,d*this.d.gce())},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hI(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JL){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ap(e)
if(x.gA(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JM.prototype={
ea(d){var x=this
return new A.JM(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.f.f},
gce(){return this.f.gce()},
gdw(){return B.fe},
gal6(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gal6()
w=f*u.f.e
u.e=w
v=e*x
u.c=w+D.i.Y(v,3)
u.d=v&7},
gP(d){return this},
v(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0;++x.c
x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gal6()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
YL(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fT(x[w],v)&3},
or(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.YL(0,d):0
else x=w.oa(0,this.YL(0,0),d)
return x},
k0(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.au(D.k.F(e),0,3)
s=B.aFf[D.i.Y(w,1)]
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.or(e)},
m(d,e,f){return this.k0(e,f)},
ge5(d){return this.YL(0,0)},
se5(d,e){this.k0(0,e)},
gaA(d){return this.or(0)},
saA(d,e){this.k0(0,e)},
gaL(){return this.or(1)},
saL(d){this.k0(1,d)},
gaM(d){return this.or(2)},
saM(d,e){this.k0(2,e)},
gaK(d){return this.or(3)},
saK(d,e){this.k0(3,e)},
ghS(){return this.or(0)/this.f.gce()},
shS(d){this.k0(0,d*this.f.gce())},
ghG(){return this.or(1)/this.f.gce()},
shG(d){this.k0(1,d*this.f.gce())},
ghP(){return this.or(2)/this.f.gce()},
shP(d){this.k0(2,d*this.f.gce())},
ghZ(){return this.or(3)/this.f.gce()},
shZ(d){this.k0(3,d*this.f.gce())},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.k0(0,e.gaA(e))
x.k0(1,e.gaL())
x.k0(2,e.gaM(e))
x.k0(3,e.gaK(e))},
jX(d,e,f){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2)x.k0(2,f)}}},
hI(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2){x.k0(2,f)
if(w>3)x.k0(3,g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JM){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ap(e)
if(x.gA(e)!==v)return!1
if(u.or(0)!==x.h(e,0))return!1
if(v>1){if(u.or(1)!==x.h(e,1))return!1
if(v>2){if(u.or(2)!==x.h(e,2))return!1
if(v>3)if(u.or(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.f}}
A.JN.prototype={
ea(d){var x=this
return new A.JN(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gce(){return 4294967295},
gdw(){return B.hW},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghS(){return this.gaA(0)/4294967295},
shS(d){this.saA(0,d*4294967295)},
ghG(){return this.gaL()/4294967295},
shG(d){this.saL(d*4294967295)},
ghP(){return this.gaM(0)/4294967295},
shP(d){this.saM(0,d*4294967295)},
ghZ(){return this.gaK(0)/4294967295},
shZ(d){this.saK(0,d*4294967295)},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jX(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hI(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JN){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ap(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.JO.prototype={
ea(d){var x=this
return new A.JO(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.e.f},
gce(){return this.e.gce()},
gdw(){return B.ff},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v,u=this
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
gP(d){return this},
v(){var x,w,v,u=this,t=u.e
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
YM(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fT(x[w],v)&15},
os(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.YM(0,d):0
else x=w.oa(0,this.YM(0,0),d)
return x},
k5(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.au(D.k.F(e),0,15)
s=w===4?15:240
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.os(e)},
m(d,e,f){return this.k5(e,f)},
ge5(d){return this.YM(0,0)},
se5(d,e){this.k5(0,e)},
gaA(d){return this.os(0)},
saA(d,e){this.k5(0,e)},
gaL(){return this.os(1)},
saL(d){this.k5(1,d)},
gaM(d){return this.os(2)},
saM(d,e){this.k5(2,e)},
gaK(d){return this.os(3)},
saK(d,e){this.k5(3,e)},
ghS(){return this.os(0)/this.e.gce()},
shS(d){this.k5(0,d*this.e.gce())},
ghG(){return this.os(1)/this.e.gce()},
shG(d){this.k5(1,d*this.e.gce())},
ghP(){return this.os(2)/this.e.gce()},
shP(d){this.k5(2,d*this.e.gce())},
ghZ(){return this.os(3)/this.e.gce()},
shZ(d){this.k5(3,d*this.e.gce())},
gja(){return A.jX(this)},
hH(d,e){var x=this
x.k5(0,e.gaA(e))
x.k5(1,e.gaL())
x.k5(2,e.gaM(e))
x.k5(3,e.gaK(e))},
jX(d,e,f){var x=this,w=x.e.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2)x.k5(2,f)}}},
hI(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2){x.k5(2,f)
if(w>3)x.k5(3,g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JO){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){v=u.e.c
x=J.ap(e)
if(x.gA(e)!==v)return!1
if(u.os(0)!==x.h(e,0))return!1
if(v>1){if(u.os(1)!==x.h(e,1))return!1
if(v>2){if(u.os(2)!==x.h(e,2))return!1
if(v>3)if(u.os(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.e}}
A.JP.prototype={
ea(d){var x=this
return new A.JP(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.d.e},
gce(){return this.d.gce()},
gdw(){return B.aI},
gia(d){return this.a},
giv(d){return this.b},
fY(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gP(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
bZ(d,e){var x=this.d,w=x.e
if(w!=null)x=w.oa(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(D.k.au(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.d.d[this.c]},
se5(d,e){var x=this.d.d,w=this.c,v=D.k.F(D.k.au(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mp(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(D.k.au(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mn(w.d[x.c])
return w},
saL(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.au(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.F(D.k.au(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaM(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.mm(w.d[x.c])
return w},
saM(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.F(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaK(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nx(w.d[x.c])
return w},
saK(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.F(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghS(){return this.gaA(0)/this.d.gce()},
shS(d){this.saA(0,d*this.d.gce())},
ghG(){return this.gaL()/this.d.gce()},
shG(d){this.saL(d*this.d.gce())},
ghP(){return this.gaM(0)/this.d.gce()},
shP(d){this.saM(0,d*this.d.gce())},
ghZ(){return this.gaK(0)/this.d.gce()},
shZ(d){this.saK(0,d*this.d.gce())},
gja(){return this.d.c===2?this.gaA(0):A.jX(this)},
hH(d,e){var x=this
if(x.d.e!=null)x.se5(0,e.ge5(e))
else{x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))}},
jX(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hI(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga9(d){return new A.iy(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JP){x=C.a0(u,C.F(u).i("B.E"))
x=C.bd(x)
w=C.a0(e,C.F(e).i("B.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ap(e)
if(x.gA(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
mI(d){return A.qh(this,null,d,null,null)},
$ieg:1,
$ieb:1,
geN(d){return this.d}}
A.fc.prototype={
ea(d){return new A.fc()},
geN(d){return $.cRq()},
gia(d){return 0},
giv(d){return 0},
gA(d){return 0},
gce(){return 0},
gdw(){return B.aI},
geI(){return null},
h(d,e){return 0},
m(d,e,f){},
ge5(d){return 0},
se5(d,e){},
gaA(d){return 0},
saA(d,e){},
gaL(){return 0},
saL(d){},
gaM(d){return 0},
saM(d,e){},
gaK(d){return 0},
saK(d,e){},
ghS(){return 0},
shS(d){},
ghG(){return 0},
shG(d){},
ghP(){return 0},
shP(d){},
ghZ(){return 0},
shZ(d){},
gja(){return 0},
hH(d,e){},
jX(d,e,f){},
hI(d,e,f,g){},
fY(d,e,f){},
gP(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fc},
gu(d){return 0},
ga9(d){return new A.iy(this)},
mI(d){return this},
$ieg:1,
$ieb:1}
A.b0f.prototype={
L(){return"FlipDirection."+this.b}}
A.ZP.prototype={
j(d){return"ImageException: "+this.a},
$icS:1}
A.mB.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cj(this.a,this.d+e,f)
return f},
q9(d,e,f,g){var x=this.a,w=J.e8(x),v=this.d+d
if(f instanceof A.mB)w.dY(x,v,v+e,f.a,f.d+g)
else w.dY(x,v,v+e,y.L.a(f),g)},
xG(d,e,f){return this.q9(d,e,f,0)},
bju(d,e,f){var x=this.a,w=this.d+d
J.vE(x,w,w+e,f)},
V6(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.db(x.a,x.e,d,w+e)},
ix(d){return this.V6(d,0,null)},
yK(d,e){return this.V6(d,0,e)},
LX(d,e){return this.V6(d,e,null)},
cs(){return J.K(this.a,this.d++)},
iG(d){var x=this.ix(d)
this.d=this.d+(x.c-x.d)
return x},
iH(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.ia(x,0,null)
x.push(t)}throw C.t(A.cm("EOF reached without finding string terminator (length: "+C.C(d)+")"))}return C.ia(s.iG(d).h6(),0,null)},
Kp(){return this.iH(null)},
arz(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.ia(s,0,null)}return C.ia(s,0,null)},
bmj(){return this.arz(256)},
bmk(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.F9(!0).BR(s,0,null,!0)
s.push(u)}return D.bf.a11(0,s,!0)},
ar(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qg(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ac(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Tf(){return A.dku(this.a4_())},
a4_(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ej(w,56)|D.i.ej(v,48)|D.i.ej(u,40)|D.i.ej(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ej(p,56)|D.i.ej(q,48)|D.i.ej(r,40)|D.i.ej(s,32)|t<<24|u<<16|v<<8|w)>>>0},
F5(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.asu(e,f)
x=w.b+w.d+e
return J.aPW(v,x,f<=0?w.c:x+f)},
dW(d){return this.F5(0,0,0)},
asu(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dS(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aPW(u,x,x+v)
return new Uint8Array(C.cC(x))},
h6(){return this.asu(0,null)},
KH(){var x=this.a
if(y.D.b(x))return J.p9(D.T.gal(x),x.byteOffset+this.d,null)
return J.p9(D.T.gal(this.h6()),0,null)}}
A.aq_.prototype={
bb(d){var x,w,v=this
if(v.a===v.c.length)v.aON()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
lh(d){var x,w,v,u,t=this,s=J.bV(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.abb(w-u)
D.T.hm(v,x,w,d)
t.a+=s},
ke(d){var x=this
if(x.b){x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)},
iu(d){var x=this
if(x.b){x.bb(D.i.Y(d,24)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,24)&255)},
boR(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dS(D.hn.gal(v),0,null)
if(w.b){w.bb(x[3])
w.bb(x[2])
w.bb(x[1])
w.bb(x[0])
return}w.bb(x[0])
w.bb(x[1])
w.bb(x[2])
w.bb(x[3])},
boS(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dS(D.ho.gal(v),0,null)
if(w.b){w.bb(x[7])
w.bb(x[6])
w.bb(x[5])
w.bb(x[4])
w.bb(x[3])
w.bb(x[2])
w.bb(x[1])
w.bb(x[0])
return}w.bb(x[0])
w.bb(x[1])
w.bb(x[2])
w.bb(x[3])
w.bb(x[4])
w.bb(x[5])
w.bb(x[6])
w.bb(x[7])},
abb(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hm(u,0,v,w)
this.c=u},
aON(){return this.abb(null)},
gA(d){return this.a}}
A.R9.prototype={
F(d){var x=this.b
return x===0?0:D.i.fR(this.a,x)},
rt(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.R9&&this.a===e.a&&this.b===e.b},
gu(d){return C.aC(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mB)","y(rf,y,y)","y([y])","~(CZ,v<y>)","~(y,y,y,y,y,dT)","~(n,qH)","~(y)","v<y>(v<y>{level:y?,windowBits:y})","~(y,kx)","CZ(y)"])
A.b3G.prototype={
$2(d,e){var x=A.cFI(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b3H.prototype={
$2(d,e){var x=e.ea(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b3I.prototype={
$2(d,e){var x=A.cFI(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aS7.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hI(x.ch.mp(d),x.ch.mn(d),x.ch.mm(d),x.ch.nx(d))}else w.hI(d,e,f,g)
w.v();++u.a}},
$S:961}
A.aZA.prototype={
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
$S:962}
A.b58.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cs(),r=t.cs()
t=this.a
if(!t.d.y.aE(0,s))throw C.t(A.cm("Invalid Component in SOS block"))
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
A.beq.prototype={
$1(d){return d!==""},
$S:7}
A.bpX.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:137}
A.b4o.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:963}
A.b4n.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:964};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.ayE.prototype,"gbeW",0,1,null,["$3$level$windowBits","$1"],["anE","qX"],7,0,0)
x(A.kx.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.zh.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.I5.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.wD.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.I1.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.CD.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.I4.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.I2.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
x(A.I3.prototype,"gvC",1,0,function(){return[0]},["$1","$0"],["iI","F"],2,0,0)
var s
w(s=A.amn.prototype,"gaMu","aMv",3)
w(s,"gaMx","aMy",3)
w(s,"gaMz","aMA",3)
w(s,"gaMo","aMp",3)
w(s,"gaMq","aMr",3)
v(A,"dkN","d75",0)
v(A,"dkG","d6Y",0)
v(A,"dkE","d6W",0)
v(A,"dkL","d73",0)
v(A,"dkM","d74",0)
v(A,"dkK","d72",0)
v(A,"dkJ","d71",0)
v(A,"dkI","d70",0)
v(A,"dkP","d77",0)
v(A,"dkO","d76",0)
v(A,"dkH","d6Z",0)
v(A,"dkF","d6X",0)
v(A,"dl_","d7i",0)
v(A,"dkY","d7g",0)
v(A,"dkQ","d78",0)
v(A,"dkS","d7a",0)
v(A,"dkR","d79",0)
v(A,"dkT","d7b",0)
v(A,"dl0","d7j",0)
v(A,"dkZ","d7h",0)
v(A,"dkU","d7c",0)
v(A,"dkV","d7d",0)
v(A,"dkW","d7e",0)
v(A,"dkX","d7f",0)
u(A.a4X.prototype,"gb18","b19",6)
u(A.ame.prototype,"gbfo","bfp",6)
t(A,"cAC",3,null,["$3"],["d7k"],1,0)
t(A,"dl1",3,null,["$3"],["d7l"],1,0)
t(A,"dl6",3,null,["$3"],["d7q"],1,0)
t(A,"dl7",3,null,["$3"],["d7r"],1,0)
t(A,"dl8",3,null,["$3"],["d7s"],1,0)
t(A,"dl9",3,null,["$3"],["d7t"],1,0)
t(A,"dla",3,null,["$3"],["d7u"],1,0)
t(A,"dlb",3,null,["$3"],["d7v"],1,0)
t(A,"dlc",3,null,["$3"],["d7w"],1,0)
t(A,"dld",3,null,["$3"],["d7x"],1,0)
t(A,"dl2",3,null,["$3"],["d7m"],1,0)
t(A,"dl3",3,null,["$3"],["d7n"],1,0)
t(A,"dl4",3,null,["$3"],["d7o"],1,0)
t(A,"dl5",3,null,["$3"],["d7p"],1,0)
t(A,"dlh",6,null,["$6"],["d7S"],4,0)
t(A,"dli",6,null,["$6"],["d7T"],4,0)
t(A,"dlg",6,null,["$6"],["d7R"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.w,[A.b3q,A.brF,A.brG,A.aWa,A.tq,A.bP0,A.cfg,A.b4y,A.brE,A.ayE,A.b4F,A.bcm,A.iy,A.ua,A.aCp,A.ajp,A.qH,A.kx,A.aS8,A.G1,A.aVX,A.aVT,A.ajx,A.aZy,A.ajy,A.ajz,A.ajA,A.Yx,A.aGH,A.Zj,A.Zk,A.akK,A.b3C,A.alJ,A.ag6,A.HM,A.b54,A.CZ,A.b56,A.TN,A.amm,A.b5a,A.b5b,A.amn,A.a1p,A.beo,A.xh,A.R1,A.bf6,A.R0,A.bf8,A.arp,A.ars,A.a1D,A.a1C,A.R2,A.arw,A.rX,A.avq,A.bos,A.avt,A.bou,A.avu,A.bov,A.b6Q,A.bpK,A.a4W,A.bpL,A.bpQ,A.bpU,A.bpW,A.a4V,A.bpV,A.bpM,A.LC,A.aw6,A.aw8,A.aw7,A.aw9,A.a4X,A.aw4,A.bpR,A.aw5,A.bqF,A.a55,A.als,A.Zr,A.awr,A.ZF,A.bcW,A.be1,A.ZP,A.mB,A.aq_,A.R9])
w(A.ckA,A.brF)
w(A.ckB,A.brG)
x(C.hI,[A.Ti,A.afa,A.aTo,A.nl,A.aeT,A.np,A.mr,A.OS,A.H9,A.u_,A.Pg,A.QS,A.a1n,A.Du,A.Dv,A.uH,A.oN,A.Lo,A.l5,A.te,A.LD,A.SO,A.b3A,A.akA,A.amh,A.b0f])
w(A.b4E,A.b4F)
w(A.aq0,A.bcm)
x(C.B,[A.NP,A.NQ,A.NR,A.NS,A.NT,A.NU,A.NW,A.NX,A.NY,A.NZ,A.O_,A.yG,A.nq,A.mx,A.JE,A.JF,A.JG,A.JH,A.JI,A.JJ,A.JK,A.JL,A.JM,A.JN,A.JO,A.JP,A.fc])
x(A.yG,[A.ag0,A.Gp])
w(A.OO,A.ua)
x(C.fT,[A.b3G,A.b3H,A.b3I,A.bpX])
x(A.kx,[A.zh,A.I0,A.I5,A.wD,A.I1,A.CD,A.I4,A.I2,A.I3,A.Pj,A.Pi,A.Pk])
x(A.aVX,[A.Ww,A.aZz,A.b1X,A.alI,A.PT,A.a1o,A.bep,A.bf7,A.bfd,A.bog,A.bot,A.awq])
x(C.e_,[A.aS7,A.aZA,A.b58,A.beq,A.b4o,A.b4n])
w(A.aWk,A.Ww)
w(A.b4H,A.aZy)
x(A.b4H,[A.am9,A.b4I,A.b4J,A.b4K,A.amb])
w(A.ama,A.Yx)
w(A.amc,A.Zk)
w(A.b3B,A.G1)
x(A.HM,[A.HN,A.ZD])
w(A.amd,A.a1p)
w(A.b4L,A.beo)
w(A.JV,A.aVT)
x(A.xh,[A.arn,A.aro,A.arq,A.arr,A.aru,A.arv])
x(A.R1,[A.a1B,A.art])
x(A.a1D,[A.uI,A.lD])
w(A.ame,A.a4X)
w(A.amf,A.a55)
w(A.amg,A.awr)
x(A.mx,[A.Pp,A.Pq,A.ZL,A.ZM,A.ZN,A.ZO,A.Pr,A.Ps,A.Pt,A.Pu,A.Pv,A.Pw])
x(A.bcW,[A.aqe,A.aqf,A.aqg,A.aqh,A.aqi,A.aqj,A.aql,A.a0U,A.uz])})()
C.e2(b.typeUniverse,JSON.parse('{"NP":{"eg":[],"B":["bC"],"B.E":"bC"},"NQ":{"eg":[],"B":["bC"],"B.E":"bC"},"NR":{"eg":[],"B":["bC"],"B.E":"bC"},"NS":{"eg":[],"B":["bC"],"B.E":"bC"},"NT":{"eg":[],"B":["bC"],"B.E":"bC"},"NU":{"eg":[],"B":["bC"],"B.E":"bC"},"NW":{"eg":[],"B":["bC"],"B.E":"bC"},"NX":{"eg":[],"B":["bC"],"B.E":"bC"},"NY":{"eg":[],"B":["bC"],"B.E":"bC"},"NZ":{"eg":[],"B":["bC"],"B.E":"bC"},"O_":{"eg":[],"B":["bC"],"B.E":"bC"},"yG":{"eg":[],"B":["bC"],"B.E":"bC"},"ag0":{"eg":[],"B":["bC"],"B.E":"bC"},"Gp":{"eg":[],"B":["bC"],"B.E":"bC"},"zh":{"kx":[]},"I0":{"kx":[]},"I5":{"kx":[]},"wD":{"kx":[]},"I1":{"kx":[]},"CD":{"kx":[]},"I4":{"kx":[]},"I2":{"kx":[]},"I3":{"kx":[]},"Pj":{"kx":[]},"Pi":{"kx":[]},"Pk":{"kx":[]},"ama":{"Yx":[]},"amc":{"Zk":[]},"HN":{"HM":[]},"ZD":{"HM":[]},"amd":{"a1p":[]},"arn":{"xh":[]},"aro":{"xh":[]},"arq":{"xh":[]},"arr":{"xh":[]},"aru":{"xh":[]},"arv":{"xh":[]},"a1B":{"R1":[]},"art":{"R1":[]},"uI":{"a1D":["uI"]},"lD":{"a1D":["lD"]},"amf":{"a55":[]},"nq":{"B":["eb"],"B.E":"eb"},"mx":{"B":["eb"]},"Pp":{"mx":[],"B":["eb"],"B.E":"eb"},"Pq":{"mx":[],"B":["eb"],"B.E":"eb"},"ZL":{"mx":[],"B":["eb"],"B.E":"eb"},"ZM":{"mx":[],"B":["eb"],"B.E":"eb"},"ZN":{"mx":[],"B":["eb"],"B.E":"eb"},"ZO":{"mx":[],"B":["eb"],"B.E":"eb"},"Pr":{"mx":[],"B":["eb"],"B.E":"eb"},"Ps":{"mx":[],"B":["eb"],"B.E":"eb"},"Pt":{"mx":[],"B":["eb"],"B.E":"eb"},"Pu":{"mx":[],"B":["eb"],"B.E":"eb"},"Pv":{"mx":[],"B":["eb"],"B.E":"eb"},"Pw":{"mx":[],"B":["eb"],"B.E":"eb"},"JE":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JF":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JG":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JH":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JI":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JJ":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JK":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JL":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JM":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JN":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JO":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"JP":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"fc":{"eb":[],"eg":[],"B":["bC"],"B.E":"bC"},"ZP":{"cS":[]},"eb":{"eg":[],"B":["bC"]}}'))
var y=(function rtii(){var x=C.T
return{G:x("eg"),n:x("ajx"),W:x("ajz"),f:x("Zr"),x:x("als"),Y:x("alJ"),P:x("qH"),r:x("kx"),I:x("mx"),k:x("a__"),E:x("D<ag6>"),Q:x("D<ajy>"),m:x("D<Yx>"),b:x("D<Zk>"),A:x("D<Zr>"),g:x("D<nq>"),M:x("D<v<v<v<y>>>>"),o:x("D<v<v<y>>>"),S:x("D<v<y>>"),d:x("D<a1p>"),X:x("D<R0>"),u:x("D<xh>"),l:x("D<ars>"),T:x("D<n>"),R:x("D<avu>"),a:x("D<dT>"),h:x("D<LC>"),F:x("D<aw5>"),J:x("D<a55>"),_:x("D<aCp>"),H:x("D<TN>"),t:x("D<y>"),v:x("D<HM?>"),j:x("D<amm?>"),w:x("D<rf?>"),e:x("D<dT?>"),y:x("D<~(mB)>"),c:x("CZ"),q:x("v<a__>"),z:x("v<a4V>"),K:x("v<LC>"),L:x("v<y>"),C:x("eb"),aG:x("R0"),a2:x("arp"),cK:x("a1B"),O:x("R1"),ab:x("a1C"),aM:x("R2"),i:x("R9"),N:x("n"),aL:x("avt"),bk:x("rf"),D:x("dT"),V:x("a4V"),bQ:x("aw6"),bl:x("aw7"),bt:x("aw9"),U:x("aZ<n>"),bc:x("aGH"),p:x("y"),a7:x("am8?"),bT:x("v<HM?>?"),ac:x("dT?"),ak:x("a4W?"),B:x("LC?"),Z:x("aw8?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.vJ=new A.aeT(0,"direct")
B.vK=new A.aeT(1,"alpha")
B.DV=new A.mr(0,"none")
B.vL=new A.mr(3,"bitfields")
B.vM=new A.mr(6,"alphaBitfields")
B.lR=new A.afa(0,"littleEndian")
B.k5=new A.afa(1,"bigEndian")
B.iM=new A.brE()
B.acZ=new A.ayE()
B.adi=new A.ckA()
B.w9=new A.ckB()
B.EK=new A.aTo(4,"luminance")
B.ak5=new A.H9(0,"red")
B.ak6=new A.H9(1,"green")
B.ak7=new A.H9(2,"blue")
B.ak8=new A.H9(3,"alpha")
B.ak9=new A.H9(4,"other")
B.GG=new A.OS(0,"uint")
B.xw=new A.OS(1,"half")
B.xx=new A.OS(2,"float")
B.GH=new A.u_(0,"none")
B.akz=new A.b0f(2,"both")
B.eO=new A.nl(0,"uint1")
B.fe=new A.nl(1,"uint2")
B.hV=new A.nl(10,"float32")
B.iY=new A.nl(11,"float64")
B.ff=new A.nl(2,"uint4")
B.aI=new A.nl(3,"uint8")
B.cT=new A.nl(4,"uint16")
B.hW=new A.nl(5,"uint32")
B.iZ=new A.nl(6,"int8")
B.j_=new A.nl(7,"int16")
B.j0=new A.nl(8,"int32")
B.hf=new A.nl(9,"float16")
B.akH=new A.akA(1,"page")
B.bS=new A.akA(2,"sequence")
B.xS=new A.b3A(1,"deflate")
B.Ho=new A.Pg(2,"cur")
B.az=new A.np(0,"none")
B.I7=new A.np(1,"byte")
B.I8=new A.np(10,"sRational")
B.I9=new A.np(11,"single")
B.Ia=new A.np(12,"double")
B.ch=new A.np(2,"ascii")
B.c_=new A.np(3,"short")
B.ds=new A.np(4,"long")
B.ey=new A.np(5,"rational")
B.Ib=new A.np(6,"sByte")
B.i0=new A.np(7,"undefined")
B.Ic=new A.np(8,"sShort")
B.Id=new A.np(9,"sLong")
B.ao1=new A.amh(0,"nearest")
B.c6s=new A.amh(1,"linear")
B.yf=x([0,2,8],y.t)
B.ap1=x([0,4,2,1],y.t)
B.akS=new A.Pg(0,"invalid")
B.akT=new A.Pg(1,"ico")
B.ap4=x([B.akS,B.akT,B.Ho],C.T("D<Pg>"))
B.Mj=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFf=x([252,243,207,63],y.t)
B.bPv=new A.QS(0,"none")
B.a54=new A.QS(1,"background")
B.a55=new A.QS(2,"previous")
B.aGD=x([B.bPv,B.a54,B.a55],C.T("D<QS>"))
B.MQ=x([292,260,226,226],y.t)
B.aHK=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aHM=x([2,3,7],y.t)
B.MY=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aHQ=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aNr=x([3,3,11],y.t)
B.ze=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.OS=x([B.ze,B.ze,B.ze],y.S)
B.b3H=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b9B=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b9N=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bee=x([B.b3H,B.b9B,B.b9N],y.S)
B.bev=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aRY=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aNz=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bg4=x([B.bev,B.aRY,B.aNz],y.S)
B.b0m=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bek=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.biT=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bd4=x([B.b0m,B.bek,B.biT],y.S)
B.bdp=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b3E=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bdD=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aXJ=x([B.bdp,B.b3E,B.bdD],y.S)
B.bav=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bjQ=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bjP=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b7I=x([B.bav,B.bjQ,B.bjP],y.S)
B.aVn=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bk4=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bcH=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bed=x([B.aVn,B.bk4,B.bcH],y.S)
B.Pk=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfb=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bc5=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bkF=x([B.Pk,B.bfb,B.bc5],y.S)
B.b7s=x([B.OS,B.bee,B.bg4,B.bd4,B.aXJ,B.b7I,B.bed,B.bkF],y.o)
B.bj1=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b3G=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bj0=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bbg=x([B.bj1,B.b3G,B.bj0],y.S)
B.bg7=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bhg=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bbV=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bie=x([B.bg7,B.bhg,B.bbV],y.S)
B.bhM=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bjC=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.beg=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bce=x([B.bhM,B.bjC,B.beg],y.S)
B.b8B=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bhH=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aHJ=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bit=x([B.b8B,B.bhH,B.aHJ],y.S)
B.aTx=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.ap6=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bhR=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdl=x([B.aTx,B.ap6,B.bhR],y.S)
B.bhf=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.be1=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b9q=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b9T=x([B.bhf,B.be1,B.b9q],y.S)
B.bkG=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7l=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bhK=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aVM=x([B.bkG,B.b7l,B.bhK],y.S)
B.ap7=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aHT=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bhl=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aVx=x([B.ap7,B.aHT,B.bhl],y.S)
B.bgM=x([B.bbg,B.bie,B.bce,B.bit,B.bdl,B.b9T,B.aVM,B.aVx],y.o)
B.b7W=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bfc=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bkx=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.beT=x([B.b7W,B.bfc,B.bkx],y.S)
B.bgq=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bcs=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.biS=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bhe=x([B.bgq,B.bcs,B.biS],y.S)
B.bay=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bfR=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bcp=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bge=x([B.bay,B.bfR,B.bcp],y.S)
B.b9J=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bdC=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.ber=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bhL=x([B.b9J,B.bdC,B.ber],y.S)
B.bbu=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7i=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b3K=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aTy=x([B.bbu,B.b7i,B.b3K],y.S)
B.bej=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.beY=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.biQ=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNk=x([B.bej,B.beY,B.biQ],y.S)
B.bis=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.be0=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bjY=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.beh=x([B.bis,B.be0,B.bjY],y.S)
B.b0f=x([B.beT,B.bhe,B.bge,B.bhL,B.aTy,B.aNk,B.beh,B.OS],y.o)
B.be2=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b3D=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aTA=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bgY=x([B.be2,B.b3D,B.aTA],y.S)
B.bcG=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aVJ=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bdv=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bgO=x([B.bcG,B.aVJ,B.bdv],y.S)
B.bcR=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b7F=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b9p=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bgN=x([B.bcR,B.b7F,B.b9p],y.S)
B.b9l=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bjU=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bkS=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bjk=x([B.b9l,B.bjU,B.bkS],y.S)
B.bkV=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bhD=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.biJ=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bhE=x([B.bkV,B.bhD,B.biJ],y.S)
B.bbP=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bdX=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b9y=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b75=x([B.bbP,B.bdX,B.b9y],y.S)
B.bbL=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bcT=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.beL=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b9Y=x([B.bbL,B.bcT,B.beL],y.S)
B.bke=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.ap3=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bf2=x([B.Pk,B.bke,B.ap3],y.S)
B.aBf=x([B.bgY,B.bgO,B.bgN,B.bjk,B.bhE,B.b75,B.b9Y,B.bf2],y.o)
B.aTz=x([B.b7s,B.bgM,B.b0f,B.aBf],y.M)
B.aU8=x([511,1023,2047,4095],y.t)
B.aWi=x([63,207,243,252],y.t)
B.b3N=x([8,8,4,2],y.t)
B.aAJ=x([173,148,140],y.t)
B.aAN=x([176,155,140,135],y.t)
B.azw=x([180,157,141,134,130],y.t)
B.aHR=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b3R=x([B.aAJ,B.aAN,B.azw,B.aHR],y.S)
B.b66=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b7a=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b7y=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.P6=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b8g=x([280,256,256,256,40],y.t)
B.Po=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.z0=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b8D=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.z2=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.PA=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b95=x([B.GG,B.xw,B.xx],C.T("D<OS>"))
B.rs=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.ba8=x([254,253,251,247,239,223,191,127],y.t)
B.rx=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.PZ=x([A.dkU(),A.dkM(),A.dl0(),A.dkZ(),A.dkW(),A.dkV(),A.dkX()],y.y)
B.Q_=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Q6=x([B.az,B.I7,B.ch,B.c_,B.ds,B.ey,B.Ib,B.i0,B.Ic,B.Id,B.I8,B.I9,B.Ia],C.T("D<np>"))
B.Ch=new A.l5(0,"whiteIsZero")
B.c_4=new A.l5(1,"blackIsZero")
B.c_b=new A.l5(2,"rgb")
B.Cj=new A.l5(3,"palette")
B.c_c=new A.l5(4,"transparencyMask")
B.a78=new A.l5(5,"cmyk")
B.c_d=new A.l5(6,"yCbCr")
B.c_e=new A.l5(7,"reserved7")
B.c_f=new A.l5(8,"cieLab")
B.c_g=new A.l5(9,"iccLab")
B.c_5=new A.l5(10,"ituLab")
B.c_6=new A.l5(11,"logL")
B.c_7=new A.l5(12,"logLuv")
B.c_8=new A.l5(13,"colorFilterArray")
B.c_9=new A.l5(14,"linearRaw")
B.c_a=new A.l5(15,"depth")
B.Ci=new A.l5(16,"unknown")
B.baD=x([B.Ch,B.c_4,B.c_b,B.Cj,B.c_c,B.a78,B.c_d,B.c_e,B.c_f,B.c_g,B.c_5,B.c_6,B.c_7,B.c_8,B.c_9,B.c_a,B.Ci],C.T("D<l5>"))
B.a52=new A.a1n(0,"source")
B.a53=new A.a1n(1,"over")
B.bbC=x([B.a52,B.a53],C.T("D<a1n>"))
B.bZX=new A.Lo(0,"invalid")
B.a76=new A.Lo(1,"uint")
B.bW=new A.Lo(2,"int")
B.o5=new A.Lo(3,"float")
B.bbH=x([B.bZX,B.a76,B.bW,B.o5],C.T("D<Lo>"))
B.bbO=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.QC=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bco=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.aka=new A.u_(1,"rle")
B.akb=new A.u_(2,"zips")
B.akc=new A.u_(3,"zip")
B.akd=new A.u_(4,"piz")
B.ake=new A.u_(5,"pxr24")
B.akf=new A.u_(6,"b44")
B.akg=new A.u_(7,"b44a")
B.bct=x([B.GH,B.aka,B.akb,B.akc,B.akd,B.ake,B.akf,B.akg],C.T("D<u_>"))
B.beF=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBg=x([152,179,64,126,170,118,46,70,95],y.t)
B.bcn=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTl=x([56,58,10,171,218,189,17,13,152],y.t)
B.bdq=x([114,26,17,163,44,195,21,10,173],y.t)
B.bdV=x([121,24,80,195,26,62,44,64,85],y.t)
B.bdj=x([144,71,10,38,171,213,144,34,26],y.t)
B.bhW=x([170,46,55,19,136,160,33,206,71],y.t)
B.b8H=x([63,20,8,114,114,208,12,9,226],y.t)
B.baw=x([81,40,11,96,182,84,29,16,36],y.t)
B.ap8=x([B.beF,B.aBg,B.bcn,B.aTl,B.bdq,B.bdV,B.bdj,B.bhW,B.b8H,B.baw],y.S)
B.b7h=x([134,183,89,137,98,101,106,165,148],y.t)
B.bhr=x([72,187,100,130,157,111,32,75,80],y.t)
B.beb=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNj=x([41,53,9,178,241,141,26,8,107],y.t)
B.ba9=x([74,43,26,146,73,166,49,23,157],y.t)
B.b92=x([65,38,105,160,51,52,31,115,128],y.t)
B.b9e=x([104,79,12,27,217,255,87,17,7],y.t)
B.bck=x([87,68,71,44,114,51,15,186,23],y.t)
B.bgU=x([47,41,14,110,182,183,21,17,194],y.t)
B.bfa=x([66,45,25,102,197,189,23,18,22],y.t)
B.biK=x([B.b7h,B.bhr,B.beb,B.aNj,B.ba9,B.b92,B.b9e,B.bck,B.bgU,B.bfa],y.S)
B.beA=x([88,88,147,150,42,46,45,196,205],y.t)
B.bdx=x([43,97,183,117,85,38,35,179,61],y.t)
B.b9v=x([39,53,200,87,26,21,43,232,171],y.t)
B.bc0=x([56,34,51,104,114,102,29,93,77],y.t)
B.bda=x([39,28,85,171,58,165,90,98,64],y.t)
B.b8T=x([34,22,116,206,23,34,43,166,73],y.t)
B.apa=x([107,54,32,26,51,1,81,43,31],y.t)
B.bi2=x([68,25,106,22,64,171,36,225,114],y.t)
B.b7g=x([34,19,21,102,132,188,16,76,124],y.t)
B.bj6=x([62,18,78,95,85,57,50,48,51],y.t)
B.b7R=x([B.beA,B.bdx,B.b9v,B.bc0,B.bda,B.b8T,B.apa,B.bi2,B.b7g,B.bj6],y.S)
B.bd2=x([193,101,35,159,215,111,89,46,111],y.t)
B.b0c=x([60,148,31,172,219,228,21,18,111],y.t)
B.aTv=x([112,113,77,85,179,255,38,120,114],y.t)
B.bj2=x([40,42,1,196,245,209,10,25,109],y.t)
B.bbD=x([88,43,29,140,166,213,37,43,154],y.t)
B.b8W=x([61,63,30,155,67,45,68,1,209],y.t)
B.b9M=x([100,80,8,43,154,1,51,26,71],y.t)
B.aNo=x([142,78,78,16,255,128,34,197,171],y.t)
B.bcD=x([41,40,5,102,211,183,4,1,221],y.t)
B.b8b=x([51,50,17,168,209,192,23,25,82],y.t)
B.b7K=x([B.bd2,B.b0c,B.aTv,B.bj2,B.bbD,B.b8W,B.b9M,B.aNo,B.bcD,B.b8b],y.S)
B.b9m=x([138,31,36,171,27,166,38,44,229],y.t)
B.b7G=x([67,87,58,169,82,115,26,59,179],y.t)
B.bg3=x([63,59,90,180,59,166,93,73,154],y.t)
B.biC=x([40,40,21,116,143,209,34,39,175],y.t)
B.aNw=x([47,15,16,183,34,223,49,45,183],y.t)
B.b1W=x([46,17,33,183,6,98,15,32,183],y.t)
B.bkW=x([57,46,22,24,128,1,54,17,37],y.t)
B.b9S=x([65,32,73,115,28,128,23,128,205],y.t)
B.bea=x([40,3,9,115,51,192,18,6,223],y.t)
B.ba4=x([87,37,9,115,59,77,64,21,47],y.t)
B.bcC=x([B.b9m,B.b7G,B.bg3,B.biC,B.aNw,B.b1W,B.bkW,B.b9S,B.bea,B.ba4],y.S)
B.bkd=x([104,55,44,218,9,54,53,130,226],y.t)
B.aVH=x([64,90,70,205,40,41,23,26,57],y.t)
B.bg2=x([54,57,112,184,5,41,38,166,213],y.t)
B.b8V=x([30,34,26,133,152,116,10,32,134],y.t)
B.beU=x([39,19,53,221,26,114,32,73,255],y.t)
B.b87=x([31,9,65,234,2,15,1,118,73],y.t)
B.bcz=x([75,32,12,51,192,255,160,43,51],y.t)
B.b90=x([88,31,35,67,102,85,55,186,85],y.t)
B.baL=x([56,21,23,111,59,205,45,37,192],y.t)
B.bb3=x([55,38,70,124,73,102,1,34,98],y.t)
B.bks=x([B.bkd,B.aVH,B.bg2,B.b8V,B.beU,B.b87,B.bcz,B.b90,B.baL,B.bb3],y.S)
B.baJ=x([125,98,42,88,104,85,117,175,82],y.t)
B.b94=x([95,84,53,89,128,100,113,101,45],y.t)
B.bdF=x([75,79,123,47,51,128,81,171,1],y.t)
B.aVz=x([57,17,5,71,102,57,53,41,49],y.t)
B.bfL=x([38,33,13,121,57,73,26,1,85],y.t)
B.bjT=x([41,10,67,138,77,110,90,47,114],y.t)
B.bcu=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7k=x([101,29,16,10,85,128,101,196,26],y.t)
B.b9H=x([57,18,10,102,102,213,34,20,43],y.t)
B.bby=x([117,20,15,36,163,128,68,1,26],y.t)
B.bci=x([B.baJ,B.b94,B.bdF,B.aVz,B.bfL,B.bjT,B.bcu,B.b7k,B.b9H,B.bby],y.S)
B.ba1=x([102,61,71,37,34,53,31,243,192],y.t)
B.bjI=x([69,60,71,38,73,119,28,222,37],y.t)
B.ba6=x([68,45,128,34,1,47,11,245,171],y.t)
B.ay_=x([62,17,19,70,146,85,55,62,70],y.t)
B.bkO=x([37,43,37,154,100,163,85,160,1],y.t)
B.bjn=x([63,9,92,136,28,64,32,201,85],y.t)
B.bhw=x([75,15,9,9,64,255,184,119,16],y.t)
B.b7D=x([86,6,28,5,64,255,25,248,1],y.t)
B.bf3=x([56,8,17,132,137,255,55,116,128],y.t)
B.aUu=x([58,15,20,82,135,57,26,121,40],y.t)
B.bde=x([B.ba1,B.bjI,B.ba6,B.ay_,B.bkO,B.bjn,B.bhw,B.b7D,B.bf3,B.aUu],y.S)
B.bdP=x([164,50,31,137,154,133,25,35,218],y.t)
B.b7A=x([51,103,44,131,131,123,31,6,158],y.t)
B.bji=x([86,40,64,135,148,224,45,183,128],y.t)
B.bcm=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0j=x([45,16,21,91,64,222,7,1,197],y.t)
B.biD=x([56,21,39,155,60,138,23,102,213],y.t)
B.bkn=x([83,12,13,54,192,255,68,47,28],y.t)
B.bec=x([85,26,85,85,128,128,32,146,171],y.t)
B.bc6=x([18,11,7,63,144,171,4,4,246],y.t)
B.b7S=x([35,27,10,146,174,171,12,26,128],y.t)
B.bbQ=x([B.bdP,B.b7A,B.bji,B.bcm,B.b0j,B.biD,B.bkn,B.bec,B.bc6,B.b7S],y.S)
B.bgJ=x([190,80,35,99,180,80,126,54,45],y.t)
B.bhV=x([85,126,47,87,176,51,41,20,32],y.t)
B.bfW=x([101,75,128,139,118,146,116,128,85],y.t)
B.bhn=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVm=x([71,30,17,119,118,255,17,18,138],y.t)
B.bdd=x([101,38,60,138,55,70,43,26,142],y.t)
B.bbW=x([146,36,19,30,171,255,97,27,20],y.t)
B.bex=x([138,45,61,62,219,1,81,188,64],y.t)
B.bj3=x([32,41,20,117,151,142,20,21,163],y.t)
B.bhY=x([112,19,12,61,195,128,48,4,24],y.t)
B.bgd=x([B.bgJ,B.bhV,B.bfW,B.bhn,B.aVm,B.bdd,B.bbW,B.bex,B.bj3,B.bhY],y.S)
B.bcB=x([B.ap8,B.biK,B.b7R,B.b7K,B.bcC,B.bks,B.bci,B.bde,B.bbQ,B.bgd],y.o)
B.uI=new A.oN(0,"none")
B.iy=new A.oN(1,"palette")
B.a75=new A.oN(2,"rgb")
B.bZO=new A.oN(3,"gray")
B.bZP=new A.oN(4,"reserved4")
B.bZQ=new A.oN(5,"reserved5")
B.bZR=new A.oN(6,"reserved6")
B.bZS=new A.oN(7,"reserved7")
B.bZT=new A.oN(8,"reserved8")
B.iz=new A.oN(9,"paletteRle")
B.a74=new A.oN(10,"rgbRle")
B.bZN=new A.oN(11,"grayRle")
B.bcK=x([B.uI,B.iy,B.a75,B.bZO,B.bZP,B.bZQ,B.bZR,B.bZS,B.bZT,B.iz,B.a74,B.bZN],C.T("D<oN>"))
B.bdE=x([A.dkE(),A.dkL(),A.dkN(),A.dkG(),A.dkJ(),A.dkP(),A.dkI(),A.dkO(),A.dkF(),A.dkH()],y.y)
B.yT=x([8,0,8,0],y.t)
B.aVC=x([5,3,5,3],y.t)
B.aNt=x([3,5,3,5],y.t)
B.IG=x([0,8,0,8],y.t)
B.O_=x([4,4,4,4],y.t)
B.aTt=x([4,4,0,0],y.t)
B.Ry=x([B.yT,B.aVC,B.aNt,B.IG,B.yT,B.O_,B.aTt,B.IG],y.S)
B.RK=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rJ=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.RN=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.RR=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rK=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.RZ=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.SA=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bPw=new A.Du(0,"none")
B.bPx=new A.Du(1,"sub")
B.bPy=new A.Du(2,"up")
B.bPz=new A.Du(3,"average")
B.bPA=new A.Du(4,"paeth")
B.SE=x([B.bPw,B.bPx,B.bPy,B.bPz,B.bPA],C.T("D<Du>"))
B.hk=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mW=x([0,1,3,7,15,31,63,127,255],y.t)
B.zf=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eS=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kW=x([B.eS,B.eS,B.eS],y.S)
B.bc_=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bk3=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b6Z=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bcx=x([B.bc_,B.bk3,B.b6Z],y.S)
B.baA=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b9V=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.Tv=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7x=x([B.baA,B.b9V,B.Tv],y.S)
B.bjd=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.beW=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.T7=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bhs=x([B.bjd,B.beW,B.T7],y.S)
B.Q1=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b8v=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bdU=x([B.Q1,B.b8v,B.eS],y.S)
B.yD=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bdJ=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8L=x([B.yD,B.bdJ,B.T7],y.S)
B.aTg=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.bas=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rS=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbF=x([B.aTg,B.bas,B.rS],y.S)
B.b9F=x([B.kW,B.bcx,B.b7x,B.bhs,B.bdU,B.b8L,B.bbF,B.kW],y.o)
B.aBd=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbT=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bg1=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bhZ=x([B.aBd,B.bbT,B.bg1],y.S)
B.zo=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b77=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0k=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.beR=x([B.zo,B.b77,B.b0k],y.S)
B.ba3=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bj5=x([B.Q1,B.ba3,B.eS],y.S)
B.bi8=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bdH=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdm=x([B.bi8,B.bdH,B.eS],y.S)
B.aXW=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNl=x([B.yD,B.aXW,B.eS],y.S)
B.TD=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0i=x([B.TD,B.Tv,B.eS],y.S)
B.beK=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Qd=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aXT=x([B.beK,B.Qd,B.rS],y.S)
B.aTn=x([B.bhZ,B.beR,B.bj5,B.bdm,B.aNl,B.b0i,B.aXT,B.kW],y.o)
B.bgf=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b8e=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bhv=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b8I=x([B.bgf,B.b8e,B.bhv],y.S)
B.b8z=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.beI=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bbc=x([B.yD,B.b8z,B.beI],y.S)
B.bgG=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8r=x([B.TD,B.bgG,B.eS],y.S)
B.bhG=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8w=x([B.zo,B.bhG,B.rS],y.S)
B.TE=x([B.eS,B.rS,B.eS],y.S)
B.aTk=x([B.b8I,B.bbc,B.b8r,B.b8w,B.TE,B.kW,B.kW,B.kW],y.o)
B.bar=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b93=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b89=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bbl=x([B.bar,B.b93,B.b89],y.S)
B.aQ5=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bir=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b8K=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.biq=x([B.aQ5,B.bir,B.b8K],y.S)
B.bkH=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b83=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aXS=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.be5=x([B.bkH,B.b83,B.aXS],y.S)
B.bkh=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bd3=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdb=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b5D=x([B.bkh,B.bd3,B.bdb],y.S)
B.b6U=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.baI=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bh3=x([B.b6U,B.baI,B.zo],y.S)
B.aXL=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bk9=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b9h=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.axZ=x([B.aXL,B.bk9,B.b9h],y.S)
B.bkP=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b8u=x([B.bkP,B.Qd,B.eS],y.S)
B.aXR=x([B.bbl,B.biq,B.be5,B.b5D,B.bh3,B.axZ,B.b8u,B.TE],y.o)
B.bhN=x([B.b9F,B.aTn,B.aTk,B.aXR],y.M)
B.a9P=new A.mr(1,"rle8")
B.a9U=new A.mr(2,"rle4")
B.a9V=new A.mr(4,"jpeg")
B.a9W=new A.mr(5,"png")
B.a9X=new A.mr(7,"reserved7")
B.a9Y=new A.mr(8,"reserved8")
B.a9Z=new A.mr(9,"reserved9")
B.a9Q=new A.mr(10,"reserved10")
B.a9R=new A.mr(11,"cmyk")
B.a9S=new A.mr(12,"cmykRle8")
B.a9T=new A.mr(13,"cmykRle4")
B.T8=x([B.DV,B.a9P,B.a9U,B.vL,B.a9V,B.a9W,B.vM,B.a9X,B.a9Y,B.a9Z,B.a9Q,B.a9R,B.a9S,B.a9T],C.T("D<mr>"))
B.zi=x([0,128,192,224,240,248,252,254,255],y.t)
B.To=x([137,80,78,71,13,10,26,10],y.t)
B.zj=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bik=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.biw=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a7N=new A.LD(0,"predictor")
B.c15=new A.LD(1,"crossColor")
B.c16=new A.LD(2,"subtractGreen")
B.a7O=new A.LD(3,"colorIndexing")
B.biY=x([B.a7N,B.c15,B.c16,B.a7O],C.T("D<LD>"))
B.eT=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bjD=x([A.dkQ(),A.dkK(),A.dl_(),A.dkY(),A.dkS(),A.dkR(),A.dkT()],y.y)
B.TP=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bjO=x([null,A.dlh(),A.dli(),A.dlg()],C.T("D<~(y,y,y,y,y,dT)?>"))
B.TY=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.t6=x([0,36,72,109,145,182,218,255],y.t)
B.fL=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bk5=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jh=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bPM=new A.uH(0,"bitmap")
B.a5e=new A.uH(1,"grayscale")
B.bPN=new A.uH(2,"indexed")
B.a5f=new A.uH(3,"rgb")
B.a5g=new A.uH(4,"cmyk")
B.bPO=new A.uH(5,"multiChannel")
B.bPP=new A.uH(6,"duoTone")
B.a5h=new A.uH(7,"lab")
B.bk8=x([B.bPM,B.a5e,B.bPN,B.a5f,B.a5g,B.bPO,B.bPP,B.a5h],C.T("D<uH>"))
B.bku=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.ta=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aHN=x([2,6,2,6],y.t)
B.aXO=x([6,2,6,2],y.t)
B.aHL=x([2,2,6,6],y.t)
B.aBb=x([1,3,3,9],y.t)
B.aTq=x([4,0,12,0],y.t)
B.aNq=x([3,1,9,3],y.t)
B.b3M=x([8,8,0,0],y.t)
B.aTr=x([4,12,0,0],y.t)
B.aAF=x([16,0,0,0],y.t)
B.axs=x([12,4,0,0],y.t)
B.aXP=x([6,6,2,2],y.t)
B.aNu=x([3,9,1,3],y.t)
B.axr=x([12,0,4,0],y.t)
B.b6X=x([9,3,3,1],y.t)
B.dI=x([B.O_,B.aHN,B.yT,B.aXO,B.aHL,B.aBb,B.aTq,B.aNq,B.b3M,B.aTr,B.aAF,B.axs,B.aXP,B.aNu,B.axr,B.b6X],y.S)
B.kX=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bFo={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Zg=new C.q(B.bFo,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.T("q<n,y>"))
B.zJ=new C.al([34665,"exif",40965,"interop",34853,"gps"],C.T("al<y,n>"))
B.a0e=new C.al([B.eO,1,B.fe,3,B.ff,15,B.aI,255,B.cT,65535,B.hW,4294967295,B.iZ,127,B.j_,32767,B.j0,2147483647,B.hf,1,B.hV,1,B.iY,1],C.T("al<nl,y>"))
B.nD=new A.Dv(0,"invalid")
B.a56=new A.Dv(1,"pbm")
B.a57=new A.Dv(2,"pgm2")
B.AM=new A.Dv(3,"pgm5")
B.a58=new A.Dv(4,"ppm3")
B.AN=new A.Dv(5,"ppm6")
B.Cg=new A.te(0,"bilevel")
B.bZY=new A.te(1,"gray4bit")
B.bZZ=new A.te(2,"gray")
B.c__=new A.te(3,"grayAlpha")
B.c_0=new A.te(4,"palette")
B.a77=new A.te(5,"rgb")
B.c_1=new A.te(6,"rgba")
B.c_2=new A.te(7,"yCbCrSub")
B.uL=new A.te(8,"generic")
B.c_3=new A.te(9,"invalid")
B.o9=new A.SO(0,"undefined")
B.CR=new A.SO(1,"lossy")
B.uV=new A.SO(2,"lossless")
B.c1L=new A.SO(3,"animated")
B.va=new A.Ti(0,"none")
B.c4i=new A.Ti(1,"partial")
B.c4j=new A.Ti(2,"full")
B.oe=new A.Ti(3,"finish")})();(function staticFields(){$.we=C.cQ()
$.cyO=null
$.cKh=!1
$.cKi=C.b([A.cAC(),A.dl1(),A.dl6(),A.dl7(),A.dl8(),A.dl9(),A.dla(),A.dlb(),A.dlc(),A.dld(),A.dl2(),A.dl3(),A.dl4(),A.dl5(),A.cAC(),A.cAC()],C.T("D<y(rf,y,y)>"))
$.im=null
$.cF0=C.cQ()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dqv","cSG",()=>A.cyw(B.rx,B.Mj,257,286,15))
x($,"dqu","cSF",()=>A.cyw(B.Q_,B.rs,0,30,15))
x($,"dqt","cSE",()=>A.cyw(null,B.aHQ,0,19,7))
x($,"dn2","cQI",()=>A.alr(B.bk5))
x($,"dn1","cQH",()=>A.alr(B.b7a))
x($,"dua","ctJ",()=>{var v=null,u="ISOSpeed"
return C.H([11,A.b7("ProcessingSoftware",B.ch,v),254,A.b7("SubfileType",B.ds,1),255,A.b7("OldSubfileType",B.ds,1),256,A.b7("ImageWidth",B.ds,1),257,A.b7("ImageLength",B.ds,1),258,A.b7("BitsPerSample",B.c_,1),259,A.b7("Compression",B.c_,1),262,A.b7("PhotometricInterpretation",B.c_,1),263,A.b7("Thresholding",B.c_,1),264,A.b7("CellWidth",B.c_,1),265,A.b7("CellLength",B.c_,1),266,A.b7("FillOrder",B.c_,1),269,A.b7("DocumentName",B.ch,v),270,A.b7("ImageDescription",B.ch,v),271,A.b7("Make",B.ch,v),272,A.b7("Model",B.ch,v),273,A.b7("StripOffsets",B.ds,v),274,A.b7("Orientation",B.c_,1),277,A.b7("SamplesPerPixel",B.c_,1),278,A.b7("RowsPerStrip",B.ds,1),279,A.b7("StripByteCounts",B.ds,1),280,A.b7("MinSampleValue",B.c_,1),281,A.b7("MaxSampleValue",B.c_,1),282,A.b7("XResolution",B.ey,1),283,A.b7("YResolution",B.ey,1),284,A.b7("PlanarConfiguration",B.c_,1),285,A.b7("PageName",B.ch,v),286,A.b7("XPosition",B.ey,1),287,A.b7("YPosition",B.ey,1),290,A.b7("GrayResponseUnit",B.c_,1),291,A.b7("GrayResponseCurve",B.az,v),292,A.b7("T4Options",B.az,v),293,A.b7("T6Options",B.az,v),296,A.b7("ResolutionUnit",B.c_,1),297,A.b7("PageNumber",B.c_,2),300,A.b7("ColorResponseUnit",B.az,v),301,A.b7("TransferFunction",B.c_,768),305,A.b7("Software",B.ch,v),306,A.b7("DateTime",B.ch,v),315,A.b7("Artist",B.ch,v),316,A.b7("HostComputer",B.ch,v),317,A.b7("Predictor",B.c_,1),318,A.b7("WhitePoint",B.ey,2),319,A.b7("PrimaryChromaticities",B.ey,6),320,A.b7("ColorMap",B.c_,v),321,A.b7("HalftoneHints",B.c_,2),322,A.b7("TileWidth",B.ds,1),323,A.b7("TileLength",B.ds,1),324,A.b7("TileOffsets",B.ds,v),325,A.b7("TileByteCounts",B.az,v),326,A.b7("BadFaxLines",B.az,v),327,A.b7("CleanFaxData",B.az,v),328,A.b7("ConsecutiveBadFaxLines",B.az,v),332,A.b7("InkSet",B.az,v),333,A.b7("InkNames",B.az,v),334,A.b7("NumberofInks",B.az,v),336,A.b7("DotRange",B.az,v),337,A.b7("TargetPrinter",B.ch,v),338,A.b7("ExtraSamples",B.az,v),339,A.b7("SampleFormat",B.c_,1),340,A.b7("SMinSampleValue",B.az,v),341,A.b7("SMaxSampleValue",B.az,v),342,A.b7("TransferRange",B.az,v),343,A.b7("ClipPath",B.az,v),512,A.b7("JPEGProc",B.az,v),513,A.b7("JPEGInterchangeFormat",B.az,v),514,A.b7("JPEGInterchangeFormatLength",B.az,v),529,A.b7("YCbCrCoefficients",B.ey,3),530,A.b7("YCbCrSubSampling",B.c_,1),531,A.b7("YCbCrPositioning",B.c_,1),532,A.b7("ReferenceBlackWhite",B.ey,6),700,A.b7("ApplicationNotes",B.c_,1),18246,A.b7("Rating",B.c_,1),33421,A.b7("CFARepeatPatternDim",B.az,v),33422,A.b7("CFAPattern",B.az,v),33423,A.b7("BatteryLevel",B.az,v),33432,A.b7("Copyright",B.ch,v),33434,A.b7("ExposureTime",B.ey,1),33437,A.b7("FNumber",B.ey,v),33723,A.b7("IPTC-NAA",B.ds,1),34665,A.b7("ExifOffset",B.az,v),34675,A.b7("InterColorProfile",B.az,v),34850,A.b7("ExposureProgram",B.c_,1),34852,A.b7("SpectralSensitivity",B.ch,v),34853,A.b7("GPSOffset",B.az,v),34855,A.b7(u,B.ds,1),34856,A.b7("OECF",B.az,v),34864,A.b7("SensitivityType",B.c_,1),34866,A.b7("RecommendedExposureIndex",B.ds,1),34867,A.b7(u,B.ds,1),36864,A.b7("ExifVersion",B.i0,v),36867,A.b7("DateTimeOriginal",B.ch,v),36868,A.b7("DateTimeDigitized",B.ch,v),36880,A.b7("OffsetTime",B.ch,v),36881,A.b7("OffsetTimeOriginal",B.ch,v),36882,A.b7("OffsetTimeDigitized",B.ch,v),37121,A.b7("ComponentsConfiguration",B.i0,v),37122,A.b7("CompressedBitsPerPixel",B.az,v),37377,A.b7("ShutterSpeedValue",B.az,v),37378,A.b7("ApertureValue",B.az,v),37379,A.b7("BrightnessValue",B.az,v),37380,A.b7("ExposureBiasValue",B.az,v),37381,A.b7("MaxApertureValue",B.az,v),37382,A.b7("SubjectDistance",B.az,v),37383,A.b7("MeteringMode",B.az,v),37384,A.b7("LightSource",B.az,v),37385,A.b7("Flash",B.az,v),37386,A.b7("FocalLength",B.az,v),37396,A.b7("SubjectArea",B.az,v),37500,A.b7("MakerNote",B.i0,v),37510,A.b7("UserComment",B.i0,v),37520,A.b7("SubSecTime",B.az,v),37521,A.b7("SubSecTimeOriginal",B.az,v),37522,A.b7("SubSecTimeDigitized",B.az,v),40091,A.b7("XPTitle",B.az,v),40092,A.b7("XPComment",B.az,v),40093,A.b7("XPAuthor",B.az,v),40094,A.b7("XPKeywords",B.az,v),40095,A.b7("XPSubject",B.az,v),40960,A.b7("FlashPixVersion",B.az,v),40961,A.b7("ColorSpace",B.c_,1),40962,A.b7("ExifImageWidth",B.c_,1),40963,A.b7("ExifImageLength",B.c_,1),40964,A.b7("RelatedSoundFile",B.az,v),40965,A.b7("InteroperabilityOffset",B.az,v),41483,A.b7("FlashEnergy",B.az,v),41484,A.b7("SpatialFrequencyResponse",B.az,v),41486,A.b7("FocalPlaneXResolution",B.az,v),41487,A.b7("FocalPlaneYResolution",B.az,v),41488,A.b7("FocalPlaneResolutionUnit",B.az,v),41492,A.b7("SubjectLocation",B.az,v),41493,A.b7("ExposureIndex",B.az,v),41495,A.b7("SensingMethod",B.az,v),41728,A.b7("FileSource",B.az,v),41729,A.b7("SceneType",B.az,v),41730,A.b7("CVAPattern",B.az,v),41985,A.b7("CustomRendered",B.az,v),41986,A.b7("ExposureMode",B.az,v),41987,A.b7("WhiteBalance",B.az,v),41988,A.b7("DigitalZoomRatio",B.az,v),41989,A.b7("FocalLengthIn35mmFilm",B.az,v),41990,A.b7("SceneCaptureType",B.az,v),41991,A.b7("GainControl",B.az,v),41992,A.b7("Contrast",B.az,v),41993,A.b7("Saturation",B.az,v),41994,A.b7("Sharpness",B.az,v),41995,A.b7("DeviceSettingDescription",B.az,v),41996,A.b7("SubjectDistanceRange",B.az,v),42016,A.b7("ImageUniqueID",B.az,v),42032,A.b7("CameraOwnerName",B.ch,v),42033,A.b7("BodySerialNumber",B.ch,v),42034,A.b7("LensSpecification",B.az,v),42035,A.b7("LensMake",B.ch,v),42036,A.b7("LensModel",B.ch,v),42037,A.b7("LensSerialNumber",B.ch,v),42240,A.b7("Gamma",B.ey,1),50341,A.b7("PrintIM",B.az,v),59932,A.b7("Padding",B.az,v),59933,A.b7("OffsetSchema",B.az,v),65e3,A.b7("OwnerName",B.ch,v),65001,A.b7("SerialNumber",B.ch,v)],y.p,C.T("ajp"))})
w($,"dpH","aPI",()=>C.J7(511))
w($,"dpI","ctu",()=>C.J7(511))
w($,"dpK","ctv",()=>A.cHb(2041))
w($,"dpL","ctw",()=>A.cHb(225))
w($,"dpJ","ql",()=>C.J7(766))
x($,"dok","cRq",()=>A.cFS(0,0,0))
x($,"dqZ","p8",()=>C.J7(1))
x($,"dr_","qn",()=>A.d0s(D.T.gal($.p8()),0,null))
x($,"dqS","p7",()=>A.d2f(1))
x($,"dqT","qm",()=>J.cVa(D.dx.gal($.p7()),0,null))
x($,"dqU","ig",()=>C.d2i(1))
x($,"dqW","lT",()=>J.ctU(D.ct.gal($.ig()),0,null))
x($,"dqV","Fy",()=>A.d_4(D.ct.gal($.ig())))
x($,"dqP","aPL",()=>C.cwk(1))
x($,"dqQ","cty",()=>A.cK_(D.df.gal($.aPL()),0))
x($,"dqN","cBe",()=>C.bby(1))
x($,"dqO","cSW",()=>A.cK_(D.hn.gal($.cBe()),0))
x($,"dqX","cBf",()=>A.d6M(1))
x($,"dqY","cSY",()=>{var v=$.cBf()
return A.d_5(v.gal(v))})})()};
(a=>{a["xg9IY1v2PoPn7ahN27rS5eaMYks="]=a.current})($__dart_deferred_initializers__);