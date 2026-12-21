/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
amW(d){var x=new A.b5s()
x.aJ0(d)
return x},
b5s:function b5s(){this.a=$
this.b=0
this.c=2147483647},
bur:function bur(){},
cnA:function cnA(){},
bus:function bus(){},
cnB:function cnB(){},
d1A(d,e,f,g){var x=A.cC2(),w=A.cC2(),v=A.cC2(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aY8(d,f,x,w,v,u,t,s)
x.aPg(e,g)
x.aPf(B.oh)
return x},
cHN(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cC2(){return new A.bRI()},
dd2(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dd3(r,s)
v&2&&C.I(d)
d[t]=r}},
dd3(d,e){var x,w=0
do{x=A.qw(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qw(w,1)},
cOV(d){return d<256?B.Pu[d]:B.Pu[256+A.qw(d,7)]},
cCi(d,e,f,g,h){return new A.cii(d,e,f,g,h)},
qw(d,e){if(d>=0)return D.i.n8(d,e)
else return D.i.n8(d,e)+D.i.ei(2,(~e>>>0)+65536&65535)},
U3:function U3(d,e){this.a=d
this.b=e},
aY8:function aY8(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ao=_.ad=_.a9=_.D=_.bB=_.bO=_.y2=_.y1=_.xr=$},
tL:function tL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bRI:function bRI(){this.c=this.b=this.a=$},
cii:function cii(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b6z:function b6z(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
buq:function buq(){},
aA9:function aA9(){},
agB:function agB(d,e){this.a=d
this.b=e},
anB(d,e,f,g){var x,w,v=new A.b6F(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cD(d))
x=J.dV(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b6F:function b6F(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b6G:function b6G(){},
cAg(d,e){var x=e==null?32768:e
return new A.ary(new Uint8Array(x),d)},
ary:function ary(d,e){this.b=0
this.c=d
this.a=e},
bez:function bez(){},
aVe:function aVe(d,e){this.a=d
this.b=e},
iD:function iD(d){this.a=-1
this.b=d},
On:function On(d){this.a=d},
Oo:function Oo(d){this.a=d},
Op:function Op(d){this.a=d},
Oq:function Oq(d){this.a=d},
Or:function Or(d){this.a=d},
Os:function Os(d){this.a=d},
Ou:function Ou(d,e){this.a=d
this.b=e},
Ov:function Ov(d){this.a=d},
Ow:function Ow(d,e){this.a=d
this.b=e},
Ox:function Ox(d){this.a=d},
Oy:function Oy(d,e){this.a=d
this.b=e},
d0q(d,e,f,g){var x=new A.GP(new Uint8Array(4))
x.aIR(d,e,f,g)
return x},
zb:function zb(d){this.a=d},
ahu:function ahu(d){this.a=d},
GP:function GP(d){this.a=d},
aQG(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0F.h(0,f)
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
case 1:return D.i.Y(C.ca(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.ca(d),6)
case 2:return D.i.Y(C.ca(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.ca(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.ca(d),14)
case 2:return D.i.Y(C.ca(d),12)
case 3:return D.i.Y(C.ca(d),8)
case 4:return d
case 5:return C.ca(d)<<8>>>0
case 6:return D.i.Y(C.ca(d),9)
case 7:return D.i.Y(C.ca(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.ca(d),30)
case 2:return D.i.Y(C.ca(d),28)
case 3:return D.i.Y(C.ca(d),24)
case 4:return D.i.Y(C.ca(d),16)
case 5:return d
case 6:return D.i.Y(C.ca(d),25)
case 7:return D.i.Y(C.ca(d),17)
case 8:return D.i.Y(C.ca(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.ca(d),5)
case 2:return d<=0?0:D.i.Y(C.ca(d),3)
case 3:return d<=0?0:C.ca(d)<<1>>>0
case 4:return d<=0?0:C.ca(d)*516
case 5:return d<=0?0:C.ca(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.ca(d),15)
case 2:return d<=0?0:D.i.Y(C.ca(d),11)
case 3:return d<=0?0:D.i.Y(C.ca(d),7)
case 4:return d<=0?0:C.ca(d)<<1>>>0
case 5:return d<=0?0:C.ca(d)*131076
case 6:return D.i.Y(C.ca(d),8)
case 7:return d
case 8:return C.ca(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.ca(d),29)
case 2:return d<=0?0:D.i.Y(C.ca(d),27)
case 3:return d<=0?0:D.i.Y(C.ca(d),23)
case 4:return d<=0?0:D.i.Y(C.ca(d),16)
case 5:return d<=0?0:C.ca(d)<<1>>>0
case 6:return D.i.Y(C.ca(d),24)
case 7:return D.i.Y(C.ca(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.F(D.k.ap(d,0,1)*3)
case 2:return D.k.F(D.k.ap(d,0,1)*15)
case 3:return D.k.F(D.k.ap(d,0,1)*255)
case 4:return D.k.F(D.k.ap(d,0,1)*65535)
case 5:return D.k.F(D.k.ap(d,0,1)*4294967295)
case 6:return D.k.F(d<0?D.k.ap(d,-1,1)*128:D.k.ap(d,-1,1)*127)
case 7:return D.k.F(d<0?D.k.ap(d,-1,1)*32768:D.k.ap(d,-1,1)*32767)
case 8:return D.k.F(d<0?D.k.ap(d,-1,1)*2147483648:D.k.ap(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nu:function nu(d,e){this.a=d
this.b=e},
agi:function agi(d,e){this.a=d
this.b=e},
Zn(d){var x=new A.Pm(C.O(y.N,y.P))
x.aJ1(d)
return x},
cz1(d){var x=new A.Pm(C.O(y.N,y.P))
x.n_(0,d)
return x},
Pm:function Pm(d){this.a=d},
aDX:function aDX(d,e){this.a=d
this.b=e},
b6(d,e,f){return new A.akV(d,e)},
akV:function akV(d,e){this.a=d
this.b=e},
uw:function uw(d){this.a=d},
b5H:function b5H(d){this.a=d},
cJA(d){var x=new A.qX(C.O(y.p,y.r),new A.uw(C.O(y.N,y.P)))
x.bdU(d)
return x},
qX:function qX(d,e){this.a=d
this.b=e},
b5I:function b5I(d){this.a=d},
b5J:function b5J(d){this.a=d},
cJH(d,e){var x=new A.ID(new Uint16Array(e))
x.aJ6(d,e)
return x},
cJC(d,e){var x=new A.x1(new Uint32Array(e))
x.aJ3(d,e)
return x},
cJD(d,e){var x,w=J.hu(e,y.i)
for(x=0;x<e;++x)w[x]=new A.RQ(d.ae(),d.ae())
return new A.Iz(w)},
cJG(d,e){var x=new A.IC(new Int16Array(e))
x.aJ5(d,e)
return x},
cJE(d,e){var x=new A.IA(new Int32Array(e))
x.aJ4(d,e)
return x},
cJF(d,e){var x,w,v,u,t=J.hu(e,y.i)
for(x=0;x<e;++x){w=d.ae()
v=$.ik()
v.$flags&2&&C.I(v)
v[0]=w
w=$.m5()
u=w[0]
v[0]=d.ae()
t[x]=new A.RQ(u,w[0])}return new A.IB(t)},
cJI(d,e){var x=new A.PU(new Float32Array(e))
x.aJ7(d,e)
return x},
cJB(d,e){var x=new A.PT(new Float64Array(e))
x.aJ2(d,e)
return x},
nx:function nx(d,e){this.a=d
this.b=e},
kG:function kG(){},
zM:function zM(d){this.a=d},
Iy:function Iy(d){this.a=d},
ID:function ID(d){this.a=d},
x1:function x1(d){this.a=d},
Iz:function Iz(d){this.a=d},
D7:function D7(d){this.a=d},
IC:function IC(d){this.a=d},
IA:function IA(d){this.a=d},
IB:function IB(d){this.a=d},
PU:function PU(d){this.a=d},
PT:function PT(d){this.a=d},
PV:function PV(d){this.a=d},
cGJ(d){var x,w,v=new A.aTZ()
if(!A.cy8(d))C.aA(A.cn("Not a bitmap file."))
d.d+=2
x=d.ae()
w=$.ik()
w.$flags&2&&C.I(w)
w[0]=x
x=$.m5()
d.d+=4
w[0]=d.ae()
v.b=x[0]
return v},
cy8(d){if(d.c-d.d<2)return!1
return A.cB(d,null,0).av()===19778},
d_w(d,e){var x,w,v,u,t=e==null?A.cGJ(d):e,s=d.d,r=d.ae(),q=d.ae(),p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m5()
x=q[0]
p[0]=d.ae()
q=q[0]
w=d.av()
v=d.av()
u=B.Tv[d.ae()]
d.ae()
p[0]=d.ae()
p[0]=d.ae()
p=d.ae()
d.ae()
s=new A.Gs(t,x,q,r,w,v,u,p,s)
s.a8O(d,e)
return s},
mI:function mI(d,e){this.a=d
this.b=e},
aTZ:function aTZ(){this.b=$},
Gs:function Gs(d,e,f,g,h,i,j,k,l){var _=this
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
Xp:function Xp(d){this.a=$
this.b=null
this.c=d},
aTY:function aTY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aYi:function aYi(d){this.a=$
this.b=null
this.c=d},
aXR:function aXR(){},
aXV:function aXV(){},
al1:function al1(d){this.c=d},
anE:function anE(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
Pq:function Pq(d,e){this.a=d
this.b=e},
HE:function HE(d,e){this.a=d
this.b=e},
al2:function al2(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cIr(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b6L(f,e)
case 2:return new A.anG(f,g==null?1:g,e)
case 3:return new A.anG(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b6J(f,x,e)
w.aJc(e,f,x)
return w
case 5:return new A.b6K(f,g==null?16:g,e)
case 6:return new A.anE(f,g==null?32:g,!1,e)
case 7:return new A.anE(f,g==null?32:g,!0,e)
default:throw C.t(A.cn("Invalid compression type: "+d.j(0)))}},
ul:function ul(d,e){this.a=d
this.b=e},
b0u:function b0u(){},
b6I:function b6I(){},
d2P(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cn("Incomplete huffman data"))
return}x=d.d
w=d.ae()
v=d.ae()
d.d+=4
u=d.ae()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cn("Invalid huffman table size"))
d.d+=4
s=C.cc(65537,0,!1,y.p)
r=J.kj(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.al3()
A.d2Q(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cn("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d2M(s,w,v,r)
A.d2O(s,r,d,u,v,g,f)},
d2O(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b8(g+7,8)
for(x=0;f.d<n;){A.cz3(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n8(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cz4(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cn(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cz3(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n8(o[0],w)&D.i.ei(1,s)-1)>>>0){o[1]=w
r=A.cz4(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cn(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eD(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cz4(v.b,h,o,f,j,x,i)}else throw C.t(A.cn(p))}if(x!==i)throw C.t(A.cn("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cz4(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cz3(f,g)
x=f[1]-8
f[1]=x
w=D.i.n8(f[0],x)&255
if(i+w>j)throw C.t(A.cn(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cn(s))
i=t}return i},
d2M(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ii(u,t)!==0)throw C.t(A.cn(n))
if(t>14){s=g[D.i.fV(u,t-14)]
if(s.a!==0)throw C.t(A.cn(n))
v=++s.b
r=s.c
if(r!=null){v=C.cc(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eD(u,v)
for(p=D.i.eD(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cn(n))
s.a=t
s.b=e}}}},
d2Q(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cn(s))
w=A.cIs(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cn(s))
v=A.cIs(8,p,d)+6
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d2N(h)},
d2N(d){var x,w,v,u,t,s=C.cc(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cz3(d,e){d[0]=((d[0]<<8|e.cu())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cIs(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n8(e[0],x)&D.i.ei(1,d)-1)>>>0},
al3:function al3(){this.b=this.a=0
this.c=null},
d2R(d){var x=new A.al4(C.b([],y.m))
x.a8Q(d)
return x},
d2S(d){var x=A.dd(d,!1,null,0)
if(x.ae()!==20000630)return!1
if(x.cu()!==2)return!1
if((x.qo()&4294967289)>>>0!==0)return!1
return!0},
al4:function al4(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cK_(d,e,f){var x=new A.anF(d,C.b([],y.Q),C.O(y.N,y.n),B.H0,e)
x.aIW(d,e,f)
return x},
Zu:function Zu(){},
b0w:function b0w(d,e){this.a=d
this.b=e},
anF:function anF(d,e,f,g,h){var _=this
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
b6J:function b6J(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aIj:function aIj(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b6K:function b6K(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b6L:function b6L(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
anG:function anG(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b0v:function b0v(){this.a=null},
cJc(d){var x=new Uint8Array(d*3)
return new A.a_g(A.d3O(d),d,null,new A.uU(x,d,3))},
d3N(d){return new A.a_g(d.a,d.b,d.c,A.cLo(d.d))},
d3O(d){var x
for(x=1;x<=8;++x)if(D.i.ei(1,x)>=d)return x
return 0},
a_g:function a_g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_h:function a_h(){},
anH:function anH(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
amf:function amf(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b3V:function b3V(){var _=this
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
cJw(d){var x,w,v,u
if(d.av()!==0)return null
x=d.av()
if(x>=3)return null
if(B.apG[x]===B.HI)return null
w=d.av()
v=J.hu(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.av()
d.av()
v[u]=new A.and(d.ae(),d.ae())}return new A.b5D(w,v)},
PR:function PR(d,e){this.a=d
this.b=e},
b5D:function b5D(d,e){this.d=d
this.e=e},
and:function and(d,e){this.d=d
this.e=e},
b5C:function b5C(d,e,f,g,h,i,j,k,l){var _=this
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
anc:function anc(){this.b=this.a=null},
ahA:function ahA(d,e,f){this.e=d
this.f=e
this.r=f},
Ii:function Ii(){},
Ij:function Ij(d){this.a=d},
a_B:function a_B(d){this.a=d},
b75:function b75(){this.d=null},
Du:function Du(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b78(){var x=C.cc(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.xd(0,v)
v=J.xd(0,v)
return new A.b77(new A.Pm(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b77:function b77(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b79:function b79(d,e){this.a=d
this.b=e},
Uz:function Uz(d){this.a=d
this.b=0},
anR:function anR(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b7b:function b7b(){this.b=this.a=0},
b7c:function b7c(){this.r=this.f=$},
anS:function anS(d,e,f,g,h,i,j,k){var _=this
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
Qt:function Qt(){},
Rw:function Rw(d,e){this.a=d
this.b=e},
a2p:function a2p(d,e){this.a=d
this.b=e},
a2r:function a2r(){},
anI:function anI(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
czL(){var x=y.N
return new A.b6M(C.O(x,x),C.b([],y.d),C.b([],y.t))},
E_:function E_(d,e){this.a=d
this.b=e},
bgS:function bgS(){},
b6M:function b6M(d,e,f){var _=this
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
a2q:function a2q(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
E0:function E0(d,e){this.a=d
this.b=e},
Ku:function Ku(d){this.b=this.a=0
this.e=d},
bgT:function bgT(d){this.b=this.a=null
this.c=d},
bgU:function bgU(){},
asU:function asU(){this.a=null},
asV:function asV(){this.a=null},
xJ:function xJ(){},
asX:function asX(){this.a=null},
asY:function asY(){this.a=null},
at0:function at0(){this.a=null},
at1:function at1(){this.a=null},
a2G:function a2G(d){this.b=d},
at_:function at_(){this.c=null},
bhE:function bhE(){var _=this
_.w=_.r=_.f=_.e=$},
RF:function RF(d){this.a=d
this.c=null},
cAD(d){var x=new A.bhG(C.O(y.p,y.a2))
x.aJu(d)
return x},
cAH(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.F(D.k.ap((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bhH(d,e){if(e===0)return 0
return D.i.F(D.i.ap(D.k.F(255*(1-(1-d/255)/(e/255))),0,255))},
bhJ(d,e){return D.i.F(D.i.ap(d+e-255,0,255))},
cAJ(d,e){return D.i.F(D.i.ap(255-(255-e)*(255-d),0,255))},
bhI(d,e){if(e===255)return 255
return D.k.F(D.k.ap(d/255/(1-e/255)*255,0,255))},
cAK(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
cAF(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
cAL(d,e){if(e<128)return A.bhH(d,2*e)
else return A.bhI(d,2*(e-128))},
cAG(d,e){var x
if(e<128)return A.bhJ(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cAI(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cAE(d,e){return D.k.af(e+d-2*e*d/255)},
q4(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cM0(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a1)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.is(b2,b2,B.aJ,0,B.bR,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cn("PSD: unsupported bit depth: "+C.A(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gaa(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gR(x)
n+=t
switch(b4){case B.a5G:j.saC(0,A.q4(r.c,n,t))
j.saM(A.q4(q.c,n,t))
j.saN(0,A.q4(p.c,n,t))
j.saL(0,v?A.q4(o.c,n,t):255)
if(j.gaL(j)!==0){j.saC(0,(j.gaC(j)+j.gaL(j)-255)*255/j.gaL(j))
j.saM((j.gaM()+j.gaL(j)-255)*255/j.gaL(j))
j.saN(0,(j.gaN(j)+j.gaL(j)-255)*255/j.gaL(j))}break
case B.a5I:i=A.q4(r.c,n,t)
h=A.q4(q.c,n,t)
g=A.q4(p.c,n,t)
f=v?A.q4(o.c,n,t):255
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
a7=[D.k.F(D.k.ap(a4*255,0,255)),D.k.F(D.k.ap(a5*255,0,255)),D.k.F(D.k.ap(a6*255,0,255))]
j.saC(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
case B.a5F:a8=A.q4(r.c,n,t)
f=k?A.q4(o.c,n,t):255
j.saC(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saL(0,f)
break
case B.a5H:a9=A.q4(r.c,n,t)
b0=A.q4(q.c,n,t)
e=A.q4(p.c,n,t)
b1=A.q4(b3.h(0,l?-1:3).c,n,t)
f=m?A.q4(o.c,n,t):255
a7=A.cRA(255-a9,255-b0,255-e,255-b1)
j.saC(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
default:throw C.t(A.cn("Unhandled color mode: "+C.A(b4)))}}return s},
v2:function v2(d,e){this.a=d
this.b=e},
bhG:function bhG(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
asW:function asW(){},
asZ:function asZ(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d8c(d,e){var x,w
switch(d){case"lsct":x=new A.at_()
w=e.c-e.d
e.ae()
if(w>=12){if(e.iM(4)!=="8BIM")C.aA(A.cn("Invalid key in layer additional data"))
x.c=e.iM(4)}if(w>=16)e.ae()
return x
default:return new A.a2G(e)}},
RG:function RG(){},
bhF:function bhF(){this.a=null},
a2I:function a2I(){},
v3:function v3(d,e,f){this.a=d
this.b=e
this.c=f},
lR:function lR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2H:function a2H(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
RH:function RH(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
at2:function at2(){this.y=this.b=this.a=0},
As(d,e){return(B.rU[d>>>8]<<17|B.rU[e>>>8]<<16|B.rU[d&255]<<1|B.rU[e&255])>>>0},
ti:function ti(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bhL:function bhL(){this.b=this.a=null},
awW:function awW(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oV:function oV(d,e){this.a=d
this.b=e},
br2:function br2(){this.a=null
this.b=$},
bre:function bre(d){this.a=d
this.c=this.b=0},
awZ:function awZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cBn(d,e,f){var x=new A.brg(e,d),w=y.s
x.e=C.cc(e,null,!1,w)
x.f=C.cc(e,null,!1,w)
return x},
brg:function brg(d,e){var _=this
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
ax_:function ax_(d,e,f,g){var _=this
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
LW:function LW(d,e){this.a=d
this.b=e},
lg:function lg(d,e){this.a=d
this.b=e},
tz:function tz(d,e){this.a=d
this.b=e},
brh:function brh(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cKz(){return new A.b8V(new Uint8Array(4096))},
b8V:function b8V(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
brf:function brf(){this.b=this.a=null
this.c=$},
cBE(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.cc(8,null,!1,y.ak),s=C.cc(4,null,!1,y.Z)
return new A.bsx(d,e,new A.bsD(),new A.bsH(),new A.bsz(x,w),new A.bsJ(v,u),t,s,new Uint8Array(4))},
cO9(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bsx:function bsx(d,e,f,g,h,i,j,k,l){var _=this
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
_.bO=$
_.bB=null
_.a9=_.D=$
_.ad=null
_.ao=$},
bsK:function bsK(){},
cO6(d){var x=new A.a65(d)
x.b=254
x.c=0
x.d=-8
return x},
a65:function a65(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fe(d,e,f){return D.i.kg(D.i.Y(d+2*e+f+2,2),32)},
dbo(d){var x,w=C.b([A.fe(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.fe(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.fe(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.fe(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.y4(x*32,4,w)},
dbg(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cB(d,null,0),r=s.Ld(),q=A.fe(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.Ld()
r=A.fe(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.Ld()
q=A.fe(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.Ld()
r=A.fe(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
dbe(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.w2(v,u,u+4,x)}},
cBF(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qz()[v+J.K(d.a,d.d+(-32+u))]
J.ce(d.a,d.d+(x+u),t)}x+=32}},
dbm(d){A.cBF(d,4)},
dbn(d){A.cBF(d,8)},
dbl(d){A.cBF(d,16)},
dbk(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.fe(v,u,t))
x=A.fe(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.fe(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.fe(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.fe(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.fe(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.fe(o,p,q))},
dbj(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.fe(w,v,u))
x=A.fe(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.fe(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.fe(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.fe(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.fe(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.fe(q,p,p))},
dbq(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.kg(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.kg(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.kg(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.kg(D.i.Y(r+q+1,1),32))
d.m(0,96,A.fe(v,w,x))
d.m(0,64,A.fe(w,x,u))
p=A.fe(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.fe(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.fe(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.fe(s,r,q))},
dbp(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,D.i.kg(D.i.Y(w+v+1,1),32))
x=D.i.kg(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.kg(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.kg(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.fe(w,v,u))
x=A.fe(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.fe(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.fe(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.fe(s,r,q))
d.m(0,99,A.fe(r,q,p))},
dbh(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.kg(D.i.Y(w+v+1,1),32))
x=D.i.kg(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.kg(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.fe(w,v,u))
x=A.fe(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.fe(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
dbf(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.kg(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.kg(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.kg(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.kg(D.i.Y(u+v+1,1),32))
d.m(0,3,A.fe(s,r,q))
d.m(0,2,A.fe(t,s,r))
p=A.fe(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.fe(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.fe(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.fe(u,v,w))},
dbB(d){var x
for(x=0;x<16;++x)d.qh(x*32,16,d,-32)},
dbz(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.w2(u,t,t+16,v)
x+=32}},
bsB(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.w2(w,v,v+16,d)}},
dbr(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bsB(D.i.Y(x,5),d)},
dbt(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bsB(D.i.Y(x,4),d)},
dbs(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bsB(D.i.Y(x,4),d)},
dbu(d){A.bsB(128,d)},
dbC(d){var x
for(x=0;x<8;++x)d.qh(x*32,8,d,-32)},
dbA(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.w2(u,t,t+8,v)
x+=32}},
bsC(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.w2(w,v,v+8,d)}},
dbv(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bsC(D.i.Y(x,4),d)},
dbw(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bsC(D.i.Y(x,3),d)},
dbx(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bsC(D.i.Y(x,3),d)},
dby(d){A.bsC(128,d)},
ES(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bsA(d,e,f,g,h){A.ES(d,0,0,e,f+g)
A.ES(d,0,1,e,f+h)
A.ES(d,0,2,e,f-h)
A.ES(d,0,3,e,f-g)},
dbi(){var x,w,v,u
if(!$.cO7){for(x=-255;x<=255;++x){w=$.aRy()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cx6()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cx7()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cx8()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qz()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cO7=!0}},
bsy:function bsy(){},
dbd(){var x,w=J.kj(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a64(w)},
dbR(){var x,w,v,u,t=new Uint8Array(3),s=J.kj(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kj(8,x)
for(u=0;u<8;++u)v[u]=A.dbd()
s[w]=v}D.T.is(t,0,3,255)
return new A.bsI(t,s)},
bsD:function bsD(){this.d=$},
bsH:function bsH(){},
bsJ:function bsJ(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a64:function a64(d){this.a=d},
bsI:function bsI(d,e){this.a=d
this.b=e},
bsz:function bsz(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
M9:function M9(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
axC:function axC(){this.b=this.a=0},
axE:function axE(d,e,f){this.a=d
this.b=e
this.c=f},
axD:function axD(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
axF:function axF(d,e,f){this.a=d
this.b=e
this.c=f},
cBG(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.axA(d,u)
u=t.d=J.dV(D.ct.gal(u),0,null)
x=d.cu()
u.$flags&2&&C.I(u)
u[0]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[1]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[2]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[3]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[4]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[5]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[6]=x
x=d.cu()
u.$flags&2&&C.I(u)
u[7]=x
return new A.a66(t,e,w,v)},
ET(d,e){return D.i.Y(d+D.i.ei(1,e)-1,e)},
a66:function a66(d,e,f,g){var _=this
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
anJ:function anJ(d,e,f,g){var _=this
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
axA:function axA(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bsE:function bsE(d,e){this.a=d
this.b=e},
bsF(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
B4(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
Mb(d){if(d<0)return 0
if(d>255)return 255
return d},
bsG(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dbD(d,e,f){return 4278190080},
dbE(d,e,f){return e},
dbJ(d,e,f){return d[f]},
dbK(d,e,f){return d[f+1]},
dbL(d,e,f){return d[f-1]},
dbM(d,e,f){var x=d[f]
return A.B4(A.B4(e,d[f+1]),x)},
dbN(d,e,f){return A.B4(e,d[f-1])},
dbO(d,e,f){return A.B4(e,d[f])},
dbP(d,e,f){return A.B4(d[f-1],d[f])},
dbQ(d,e,f){return A.B4(d[f],d[f+1])},
dbF(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.B4(A.B4(e,x),A.B4(w,v))},
dbG(d,e,f){var x=d[f],w=d[f-1]
return A.bsG(x>>>24,e>>>24,w>>>24)+A.bsG(x>>>16&255,e>>>16&255,w>>>16&255)+A.bsG(x>>>8&255,e>>>8&255,w>>>8&255)+A.bsG(x&255,e&255,w&255)<=0?x:e},
dbH(d,e,f){var x=d[f],w=d[f-1]
return(A.Mb((e>>>24)+(x>>>24)-(w>>>24))<<24|A.Mb((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.Mb((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.Mb((e&255)+(x&255)-(w&255)))>>>0},
dbI(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.B4(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.Mb(u+D.i.b8(u-(t>>>24),2))<<24|A.Mb(x+D.i.b8(x-(t>>>16&255),2))<<16|A.Mb(w+D.i.b8(w-(t>>>8&255),2))<<8|A.Mb(v+D.i.b8(v-(t&255),2)))>>>0},
Ma:function Ma(d,e){this.a=d
this.b=e},
axB:function axB(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
btr:function btr(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a6f:function a6f(){},
anK:function anK(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cJs(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.amX(x,w,new Int16Array(128))
x.a0q(0)
return x},
d3Z(){var x,w=J.kj(5,y.x)
for(x=0;x<5;++x)w[x]=A.cJs()
return new A.a_n(w)},
amX:function amX(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
a_n:function a_n(d){this.a=d},
Tx:function Tx(d,e){this.a=d
this.b=e},
axX:function axX(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
anL:function anL(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
axW:function axW(){this.b=this.a=null},
cJv(d){return new A.a_D(d.a,d.b,D.T.jv(d.c,0))},
b5B:function b5B(d,e){this.a=d
this.b=e},
a_D:function a_D(d,e,f){this.a=d
this.b=e
this.c=f},
is(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.ny(null,null,null,d,k,h,g,0)
x.gjd().push(x)
x.af_(o,i,e,f,j,l,m,n,p)
return x},
PX(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Zn(t)
x=d.c
x=x==null?u:A.cJv(x)
w=d.w
v=d.r
t=new A.ny(u,x,t,u,v,w,d.y,d.z)
t.aJa(d,e,f,g)
return t},
D8(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pP(0,f)
x=d.e
x=x==null?t:A.Zn(x)
w=d.c
w=w==null?t:A.cJv(w)
v=d.w
u=d.r
s=new A.ny(s,w,x,t,u,v,d.y,d.z)
s.aJ8(d,e,f)
return s},
am5:function am5(d,e){this.a=d
this.b=e},
ny:function ny(d,e,f,g,h,i,j,k){var _=this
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
b6p:function b6p(d,e){this.a=d
this.b=e},
b6o:function b6o(){},
mN:function mN(){},
d4x(d,e,f){return new A.Q_(new Uint16Array(d*e*f),d,e,f)},
Q_:function Q_(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d4y(d,e,f){return new A.Q0(new Float32Array(d*e*f),d,e,f)},
Q0:function Q0(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_J:function a_J(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_K:function a_K(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_L:function a_L(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_M:function a_M(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Q1:function Q1(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Q2:function Q2(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Q3:function Q3(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d4z(d,e,f){return new A.Q4(new Uint32Array(d*e*f),d,e,f)},
Q4:function Q4(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Q5:function Q5(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cJK(d,e,f){return new A.Q6(new Uint8Array(d*e*f),null,d,e,f)},
Q6:function Q6(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
anM:function anM(d,e){this.a=d
this.b=e},
bfq:function bfq(){},
arM:function arM(d,e,f){this.c=d
this.a=e
this.b=f},
arN:function arN(d,e,f){this.c=d
this.a=e
this.b=f},
arO:function arO(d,e,f){this.c=d
this.a=e
this.b=f},
arP:function arP(d,e,f){this.c=d
this.a=e
this.b=f},
arQ:function arQ(d,e,f){this.c=d
this.a=e
this.b=f},
arR:function arR(d,e,f){this.c=d
this.a=e
this.b=f},
arT:function arT(d,e,f){this.c=d
this.a=e
this.b=f},
a1W:function a1W(d,e,f){this.c=d
this.a=e
this.b=f},
cLo(d){return new A.uU(new Uint8Array(C.cD(d.c)),d.a,d.b)},
uU:function uU(d,e,f){this.c=d
this.a=e
this.b=f},
cAo(d){return new A.Kd(-1,0,-d.c,d)},
Kd:function Kd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAp(d){return new A.Ke(-1,0,-d.c,d)},
Ke:function Ke(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAq(d){return new A.Kf(-1,0,-d.c,d)},
Kf:function Kf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAr(d){return new A.Kg(-1,0,-d.c,d)},
Kg:function Kg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAs(d){return new A.Kh(-1,0,-d.c,d)},
Kh:function Kh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAt(d){return new A.Ki(-1,0,-d.c,d)},
Ki:function Ki(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uZ(d,e,f,g,h){d.h1(0,e-1,f)
return new A.bgv(d,e,e+g-1,f+h-1)},
bgv:function bgv(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a2l(d){return new A.Kj(-1,0,0,-1,0,d)},
Kj:function Kj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cAu(d){return new A.Kk(-1,0,-d.c,d)},
Kk:function Kk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2m(d){return new A.Kl(-1,0,0,-2,0,d)},
Kl:function Kl(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cAv(d){return new A.Km(-1,0,-d.c,d)},
Km:function Km(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2n(d){return new A.Kn(-1,0,0,-(d.c<<2>>>0),d)},
Kn:function Kn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bgw(d){return new A.Ko(-1,0,-d.c,d)},
Ko:function Ko(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fl:function fl(){},
dlJ(d,e){switch(e.a){case 0:A.aQX(d)
break
case 1:A.dlM(d)
break
case 2:A.dlK(d)
break}return d},
dlM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gjd().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b8(q,2)
t=d.a
if((t==null?i:t.geK())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dW(m,n,i)
if(l==null)l=new A.fl()
t=u.a
k=t==null?i:t.dW(m,o,i)
if(k==null)k=new A.fl()
j=l.ge4(l)
l.se4(0,k.ge4(k))
k.se4(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dW(m,n,i)
if(l==null)l=new A.fl()
t=u.a
k=t==null?i:t.dW(m,o,i)
if(k==null)k=new A.fl()
j=l.gaC(l)
l.saC(0,k.gaC(k))
k.saC(0,j)
j=l.gaM()
l.saM(k.gaM())
k.saM(j)
j=l.gaN(l)
l.saN(0,k.gaN(k))
k.saN(0,j)
j=l.gaL(l)
l.saL(0,k.gaL(k))
k.saL(0,j)}}return d},
aQX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gjd().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b8(r,2)
t=d.a
if((t==null?h:t.geK())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dW(l,n,h)
if(k==null)k=new A.fl()
t=u.a
j=t==null?h:t.dW(m,n,h)
if(j==null)j=new A.fl()
i=k.ge4(k)
k.se4(0,j.ge4(j))
j.se4(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dW(l,n,h)
if(k==null)k=new A.fl()
t=u.a
j=t==null?h:t.dW(m,n,h)
if(j==null)j=new A.fl()
i=k.gaC(k)
k.saC(0,j.gaC(j))
j.saC(0,i)
i=k.gaM()
k.saM(j.gaM())
j.saM(i)
i=k.gaN(k)
k.saN(0,j.gaN(j))
j.saN(0,i)
i=k.gaL(k)
k.saL(0,j.gaL(j))
j.saL(0,i)}}return d},
dlK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gjd().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b8(q,2)
if((s?g:t.geK())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dW(k,m,g)
if(j==null)j=new A.fl()
t=u.a
i=t==null?g:t.dW(l,o,g)
if(i==null)i=new A.fl()
h=j.ge4(j)
j.se4(0,i.ge4(i))
i.se4(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dW(k,m,g)
if(j==null)j=new A.fl()
t=u.a
i=t==null?g:t.dW(l,o,g)
if(i==null)i=new A.fl()
h=j.gaC(j)
j.saC(0,i.gaC(i))
i.saC(0,h)
h=j.gaM()
j.saM(i.gaM())
i.saM(h)
h=j.gaN(j)
j.saN(0,i.gaN(i))
i.saN(0,h)
h=j.gaL(j)
j.saL(0,i.gaL(i))
i.saL(0,h)}}return d},
b2c:function b2c(d,e){this.a=d
this.b=e},
cn(d){return new A.a_N(d)},
a_N:function a_N(d){this.a=d},
dd(d,e,f,g){var x=J.ao(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mR(d,g,Math.min(w,x),g,e)},
cB(d,e,f){var x=d.a,w=d.d,v=J.bU(x),u=e==null?d.c:d.d+f+e
return new A.mR(x,d.b,Math.min(v,u),w+f,d.e)},
mR:function mR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rf(d,e){return new A.arx(d,new Uint8Array(e))},
arx:function arx(d,e){this.a=0
this.b=d
this.c=e},
RQ:function RQ(d,e){this.a=d
this.b=e},
cL4(d){return new Int8Array(d)},
d6A(d){return new Uint16Array(d)},
db4(d){throw C.t(C.bs("Uint64List not supported on the web."))},
d4L(d,e,f){return J.cxB(d,e,f)},
cNQ(d,e){return J.pi(d,e,null)},
d3l(d){return J.cxy(d,0,null)},
d3m(d){return d.a0M(0,0,null)},
dlW(d){var x,w,v,u,t=d.gA(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
yO(d,e){var x,w,v=J.ao(d),u=v.gA(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.ho[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.ho[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.ho[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.ho[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.ho[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.ho[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.ho[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.ho[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.ho[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cDk(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc1(0)
if(k==null)k=e.gbx(0)
if(h==null)h=d.gc1(0)<e.gc1(0)?d.gc1(0):e.gc1(0)
if(g==null)g=d.gbx(0)<e.gbx(0)?d.gbx(0):e.gbx(0)
x=f===B.vV
if(!x&&d.gp5())d=d.a1x(d.goc())
w=k/g
v=l/h
u=y.p
t=J.kj(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.F(s*w)
r=J.kj(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.F(q*v)
if(x)A.dfD(e,d,i,j,h,g,r,t,null,B.EZ)
else A.df5(e,d,i,j,h,g,r,t,f,!1,null,B.EZ)
return d},
dfD(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dW(t,s,x)
if(x==null)x=new A.fl()
e.um(f+u,v,x)}},
df5(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dW(t,s,x)
if(x==null)x=new A.fl()
A.dlg(e,f+u,v,x,null,l,!1,n,o)}},
dlg(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.arm(a6,a7))return a5
if(b0===B.vV||a5.gp5())if(a5.arm(a6,a7)){a5.n6(a6,a7).eo(0,a8)
return a5}x=a8.ghT()
w=a8.ghI()
v=a8.ghQ()
u=a8.gA(a8)<4?1:a8.gi_()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n6(a6,a7)
r=s.ghT()
q=s.ghI()
p=s.ghQ()
o=s.gi_()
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
l=D.k.ap(t,0.01,1)
m=t<0
h=m?0:1
g=D.k.ap(x/l*h,0,0.99)
h=D.k.ap(t,0.01,1)
l=m?0:1
f=D.k.ap(w/h*l,0,0.99)
l=D.k.ap(t,0.01,1)
m=m?0:1
e=D.k.ap(v/l*m,0,0.99)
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
s.shT(x*t+r*o*a4)
s.shI(w*t+q*o*a4)
s.shQ(v*t+p*o*a4)
s.si_(t+o*a4)
return a5},
dlB(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaL(0)===0)return d
x=D.k.ap(Math.min(g,h),0,d.gc1(0)-1)
w=D.k.ap(Math.min(i,j),0,d.gbx(0)-1)
v=D.k.ap(Math.max(g,h),0,d.gc1(0)-1)-x+1
u=D.k.ap(Math.max(i,j),0,d.gbx(0)-1)-w+1
if(e)t=f.gaL(0)===255
else t=!0
if(t){s=d.a.ol(0,x,w,v,u)
for(t=s.a;s.v();)t.eo(0,f)}else{r=f.gaL(0)/255
s=d.a.ol(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.v();){l=m.gaC(m)
k=!D.T.ga1(t)?t[0]:0
m.saC(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaL(m)
m.saL(0,k*(1-(p?t[3]:255)))}}return d},
d2T(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.Zv(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Zv(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Zv(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Zv(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Zw(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Zw(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Zw(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Zw(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Zv(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Zw(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Zv(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Zw(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Zv(d,e,f){var x,w,v,u,t=$.pg()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qA()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Zw(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cSc(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b78().auN(d))return new A.Qt()
x=new A.a2q(A.czL())
if(x.EV(d))return x
w=new A.b3V()
w.f=A.dd(d,!1,n,0)
w.a=new A.amf(C.b([],y.b))
if(w.adk())return w
v=new A.axW()
if(v.EV(d))return v
u=new A.brf()
if(u.ZR(A.dd(d,!1,n,0))!=null)return u
if(A.cAD(d).c===943870035)return new A.bhF()
if(A.d2S(d))return new A.b0v()
if(A.cy8(A.dd(d,!1,n,0)))return new A.Xp(!1)
t=new A.br2()
s=A.dd(d,!1,n,0)
r=t.a=new A.awW(B.uT)
r.n_(0,s)
if(r.arP())return t
q=new A.anc()
r=A.dd(d,!1,n,0)
q.a=r
r=A.cJw(r)
q.b=r
if(r!=null)return q
p=new A.bhL()
if(p.kj(d)!=null)return p
o=new A.bgT(C.b([],y.T))
if(o.EV(d))return o
return n},
aQN(d){var x=A.cSc(d)
return x==null?null:x.lu(0,d,null)},
doA(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cCB==null){x=$.cCB=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cCB,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dm_(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aE(0,274)){x=d8.h(0,d7).gh8(0)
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
r=A.is(d6,d6,B.aJ,0,B.bR,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Zn(d8)
r.gtA().h(0,d7).sh8(0,d6)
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
if(a0!=null)a0.eV(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eV(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eV(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eV(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eV(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eV(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eV(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eV(d,g,a1,a1,a1)}++d}++g}break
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
c1=D.i.ap((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1-88*b9-183*c0+128,8)
c2=D.i.ap((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1+454*b9+128,8)
c3=D.i.ap((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.eV(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eV(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eV(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eV(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eV(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eV(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eV(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eV(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.cn("Unsupported color mode (4 components)"))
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
d2=255-D.i.ap(D.k.F(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.F(D.k.ap(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.ap(D.k.F(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
c1=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(d3*d4,8)
c2=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(a1*d4,8)
c3=(d0&2147483647)-((d0&2147483648)>>>0)
if(f){d0=r.a
if(d0!=null)d0.eV(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eV(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eV(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eV(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eV(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eV(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eV(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eV(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cn("Unsupported color mode"))}return r},
dca(d,e,f,g,h,i){A.dc7(i,d,e,f,g,h,!0,i)},
dcb(d,e,f,g,h,i){A.dc8(i,d,e,f,g,h,!0,i)},
dc9(d,e,f,g,h,i){A.dc6(i,d,e,f,g,h,!0,i)},
Tw(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.ce(f.a,f.d+x,w+v)}},
dc7(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dd(d,!1,v,u),r=A.dd(d,!1,v,u),q=A.cB(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.Tw(A.cB(s,v,1),q,A.cB(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Tw(s,A.cB(q,v,x),r,1,!0)
A.Tw(A.cB(s,v,1),q,A.cB(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dc8(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dd(d,!1,x,w),t=A.dd(k,!1,x,w),s=A.cB(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.Tw(A.cB(u,x,1),s,A.cB(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.Tw(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dc6(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dd(d,!1,s,r),o=A.dd(k,!1,s,r),n=A.cB(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.Tw(A.cB(p,s,1),n,A.cB(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Tw(p,A.cB(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.ce(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
djy(d){var x="ifd0",w=A.D8(d,!1,!1)
if(!d.gtA().h(0,x).a.aE(0,274)||d.gtA().h(0,x).gh8(0)===1)return w
w.e=A.Zn(d.gtA())
w.gtA().h(0,x).sh8(0,null)
switch(d.gtA().h(0,x).gh8(0)){case 2:return A.aQX(w)
case 3:return A.dlJ(w,B.ale)
case 4:return A.aQX(A.Nh(w,180))
case 5:return A.aQX(A.Nh(w,90))
case 6:return A.Nh(w,90)
case 7:return A.aQX(A.Nh(w,-90))
case 8:return A.Nh(w,-90)}return w},
cRJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.gp5()
if(d.gtA().h(0,"ifd0").a.aE(0,274)&&d.gtA().h(0,"ifd0").gh8(0)!==1)d=A.djy(d)
x=D.k.af(e*(d.gbx(0)/d.gc1(0)))
if(e<=0)e=D.k.af(x*(d.gc1(0)/d.gbx(0)))
w=x
if(e===d.gc1(0)&&x===d.gbx(0))return A.D8(d,!1,!1)
v=new Int32Array(e)
u=d.gc1(0)/e
for(t=0;t<e;++t)v[t]=D.k.F(t*u)
s=d.gjd().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.PX(n,x,!0,e)
l=q==null
if(!l)q.mF(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geK())!=null)for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.n6(l,g)
l=D.k.F(l.ge4(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lO(t,h,l)}}else for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dW(l,g,f)
m.um(t,h,l==null?new A.fl():l)}}}q.toString
return q},
Nh(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.gp5()
if(D.i.ah(a6,90)===0)switch(D.i.b8(a6,90)){case 1:return A.dig(a7)
case 2:return A.die(a7)
case 3:return A.dif(a7)
default:return A.D8(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gc1(0)
t=a7.gc1(0)
s=a7.gbx(0)
r=a7.gbx(0)
q=0.5*a7.gc1(0)
p=0.5*a7.gbx(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gjd().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.Do()
if(h==null){g=D.k.F(s)
h=A.PX(a7,D.k.F(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gaa(t);t.v();){f=t.gR(t)
e=f.gib(f)
d=f.gix(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.um(e,d,i.aA4(a1,a2,B.aoM))}}l.toString
return l},
dig(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjd(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a1)(x),++u){t=x[u]
s=v==null
r=s?k:v.Do()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.PX(t,q==null?0:q,!0,o)}if(s)v=r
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
s=s==null?k:s.dW(m,n-l,k)
r.um(l,m,s==null?new A.fl():s);++l}++m}}v.toString
return v},
die(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjd(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a1)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.Do()
if(n==null)n=A.D8(t,!0,!0)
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
r=r==null?k:r.dW(p-l,s,k)
n.um(l,m,r==null?new A.fl():r);++l}++m}}v.toString
return v},
dif(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjd(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a1)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.Do()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.PX(t,p==null?0:p,!0,n)}if(s)v=q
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
p=p==null?k:p.dW(s,l,k)
q.um(l,m,p==null?new A.fl():p);++l}++m}}v.toString
return v},
djZ(a8,a9,b0,b1,b2){var x,w=a8.gib(a8)-a9,v=a8.gix(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gib(a8)+1-a9,s=a8.gix(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gib(a8)+1-a9,p=a8.gix(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gib(a8)-a9,m=a8.gix(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gib(a8)+0.5-a9,j=a8.gix(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gib(a8)+0.5-a9,g=a8.gix(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gib(a8)-a9,d=a8.gix(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gib(a8)+1-a9,a2=a8.gix(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gib(a8)+0.5-a9,a5=a8.gix(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cr6(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dpC(d){$.cF2().m(0,0,d)
return $.cX8()[0]},
cTI(d,e,f,g){return(D.i.ap(d,0,255)|D.i.ap(e,0,255)<<8|D.i.ap(f,0,255)<<16|D.i.ap(g,0,255)<<24)>>>0},
vQ(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdw(),q=d.geK(),p=q==null?null:q.gdw()
if(p==null)p=d.gdw()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gjg():d.h(0,0)
e.m(0,0,A.aQG(C.kU(d.h(0,0))?D.k.eH(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aQG(d.h(0,v),p,r))
else if(x===2){u=A.aQG(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aQG(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aQG(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
qx(d,e,f,g,h){var x,w,v=d.geK(),u=v==null?null:v.gdw()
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
h.eo(0,d)
return h}switch(f.a){case 3:if(v)w=new A.zb(new Uint8Array(g))
else w=h
return A.vQ(d,w,e)
case 0:return A.vQ(d,v?new A.Ou(g,0):h,e)
case 1:return A.vQ(d,v?new A.Ow(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Oy(g,new Uint8Array(v))}else w=h
return A.vQ(d,w,e)
case 4:if(v)w=new A.Ov(new Uint16Array(g))
else w=h
return A.vQ(d,w,e)
case 5:if(v)w=new A.Ox(new Uint32Array(g))
else w=h
return A.vQ(d,w,e)
case 6:if(v)w=new A.Os(new Int8Array(g))
else w=h
return A.vQ(d,w,e)
case 7:if(v)w=new A.Oq(new Int16Array(g))
else w=h
return A.vQ(d,w,e)
case 8:if(v)w=new A.Or(new Int32Array(g))
else w=h
return A.vQ(d,w,e)
case 9:if(v)w=new A.On(new Uint16Array(g))
else w=h
return A.vQ(d,w,e)
case 10:if(v)w=new A.Oo(new Float32Array(g))
else w=h
return A.vQ(d,w,e)
case 11:if(v)w=new A.Op(new Float64Array(g))
else w=h
return A.vQ(d,w,e)}},
k9(d){return 0.299*d.gaC(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cRA(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hr(d){var x,w,v,u=$.cF1()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cX6()[0]
if(d===0)return x>>>16
if($.iq==null)A.jd()
w=$.cIU.dn()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d3j(x)},
d3j(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n8(t+(D.i.eD(1,x-1)-1)+(D.i.fV(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
jd(){var x,w,v,u,t=$.iq
if(t!=null)return t
x=new Uint32Array(65536)
$.iq=J.cxy(D.ct.gal(x),0,null)
t=new Uint16Array(512)
$.cIU.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d3k(w)
t=$.iq
t.toString
return t},
d3k(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[81]
A=a.updateHolder(c[78],A)
B=c[85]
A.b5s.prototype={
aJ0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.eD(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.bur.prototype={}
A.cnA.prototype={
bgd(d,e,f,g){var x,w,v,u,t,s=null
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
if((t>>>5&1)!==0){d.ae()
return!1}if(s!=null)e.lk(s)
x=new A.ary(new Uint8Array(32768),B.lV)
new A.b6z(d,x).aYw()
s=J.dV(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ae()}if(s!=null)e.lk(s)
return!0}}
A.bus.prototype={}
A.cnB.prototype={
apt(d,e){var x=A.cAg(B.k9,32768)
this.apv(A.anB(d,B.lV,null,null),x,e,!1,null)
return x.UP()},
apv(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k9
x=(D.i.ap(15,0,15)-8<<4|8)>>>0
e.bd(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bd(u)
t=d.c
s=A.dlW(d)
d.c=t
u=f==null?6:f
A.d1A(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k9){e.bd(r)
e.bd(q)
e.bd(p)
e.bd(u)}else{e.bd(u)
e.bd(p)
e.bd(q)
e.bd(r)}}}
A.U3.prototype={
M(){return"_DeflateFlushMode."+this.b}}
A.aY8.prototype={
aPg(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aS8(d)
if(x==null)return!1
$.wB.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.ei(1,e)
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
t.bO=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cWR()
u=t.R8
u.a=w
u.c=$.cWQ()
u=t.RG
u.a=v
u.c=$.cWP()
t.am=t.ao=0
t.ad=8
t.af6()
t.ay=2*t.Q
D.dx.is(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aPf(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Xg()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.vl&&t.c!==666
else s=w}else s=w
if(s){switch($.wB.dn().e){case 0:v=t.aPj(d)
break
case 1:v=t.aPh(d)
break
case 2:v=t.aPi(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c5c){t.kD(2,3)
t.D6(256,B.rI)
t.amV()
s=t.ad
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kD(2,3)
t.D6(256,B.rI)
t.amV()}t.ad=7}else{t.akt(0,0,!1)
if(d===B.c5d){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Xg()}}if(d!==B.oh)return 0
return 1},
af6(){var x=this,w=x.p1
w===$&&C.a()
D.dx.is(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dx.is(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dx.is(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a9=x.bB=x.D=0},
ZA(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cHN(d,v[t+1],v[t],r))++t
if(A.cHN(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
ais(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aLj(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.ais(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.ais(x,u)
v.RG.Ww(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.zq[w]*2+1]!==0)break}u=v.bB
u===$&&C.a()
v.bB=u+(3*(w+1)+5+5+4)
return w},
b6W(d,e,f){var x,w,v,u=this
u.kD(d-257,5)
x=e-1
u.kD(x,5)
u.kD(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kD(v[B.zq[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.aj0(v,d-1)
v=u.p2
v===$&&C.a()
u.aj0(v,x)},
aj0(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kD(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kD(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kD(q[32]&65535,q[33]&65535)
n.kD(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kD(q[34]&65535,q[35]&65535)
n.kD(t-3,3)}else{q===$&&C.a()
n.kD(q[36]&65535,q[37]&65535)
n.kD(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b3U(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dX(x,w,w+f,d,e)
v.x=v.x+f},
pv(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
D6(d,e){var x=d*2
this.kD(e[x]&65535,e[x+1]&65535)},
kD(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.eD(d,v)&65535)>>>0
w.pv(v)
w.pv(A.qw(v,8))
w.ao=A.qw(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.eD(d,v)&65535)>>>0
w.am=v+e}},
Ii(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bO
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qw(d,8)
r.$flags&2&&C.I(r)
r[x+w*2]=v
v=s.f
w=s.bO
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
r[x]=w+1}else{r=s.a9
r===$&&C.a()
s.a9=r+1
r=s.p1
r===$&&C.a()
x=(B.PY[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cOV(d-1)*2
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
u+=w[t*2]*(5+B.rD[t])}u=A.qw(u,3)
w=s.a9
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
ab0(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&C.a()
if(q!==0){x=0
do{q=r.f
q===$&&C.a()
w=r.bO
w===$&&C.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&C.a()
u=q[w+x]&255;++x
if(v===0)r.D6(u,d)
else{t=B.PY[u]
r.D6(t+256+1,d)
s=B.MG[t]
if(s!==0)r.kD(u-B.aIl[t],s);--v
t=A.cOV(v)
r.D6(t,e)
s=B.rD[t]
if(s!==0)r.kD(v-B.b6I[t],s)}}while(x<r.y2)}r.D6(256,d)
r.ad=d[513]},
aB9(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qw(u,2)?0:1},
amV(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pv(w)
x.pv(A.qw(w,8))
x.am=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pv(w)
x.ao=A.qw(x.ao,8)
x.am=x.am-8}},
a9F(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pv(w)
x.pv(A.qw(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pv(w)}x.am=x.ao=0},
wE(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.aB9()
s.p4.Ww(s)
s.R8.Ww(s)
v=s.aLj()
w=s.bB
w===$&&C.a()
u=A.qw(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.qw(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.akt(x,r,d)
else if(t===u){s.kD(2+(d?1:0),3)
s.ab0(B.rI,B.Qn)}else{s.kD(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b6W(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.ab0(x,r)}s.af6()
if(d)s.a9F()
s.fr=s.id
s.Xg()},
aPj(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.vl;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.XH()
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
s.wE(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wE(!1)}r=d===B.oh
s.wE(r)
return r?3:1},
akt(d,e,f){var x,w=this
w.kD(f?1:0,3)
w.a9F()
w.ad=8
w.pv(e)
w.pv(A.qw(e,8))
x=(~e>>>0)+65536&65535
w.pv(x)
w.pv(A.qw(x,8))
x=w.ax
x===$&&C.a()
w.b3U(x,d,e)},
XH(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.T.dX(w,0,x,w,x)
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
r=n.b4m(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.eD(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aPh(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.vl,w=$.wB.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.XH()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.eD(u,t)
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
if(u!==2)m.fx=m.afK(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.Ii(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wB.b
if(s===$.wB)C.aA(C.ao5(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.eD(s,r)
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
r=D.i.eD(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.Ii(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wE(!1)}x=d===B.oh
m.wE(x)
return x?3:1},
aPi(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.vl,w=$.wB.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.XH()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.eD(u,t)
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
if(v!==0){s=$.wB.b
if(s===$.wB)C.aA(C.ao5(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.afK(v)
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
n=l.Ii(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.eD(s,r)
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
if(n)l.wE(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.Ii(0,u[t-1]&255))l.wE(!1)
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
l.Ii(0,x[w-1]&255)
l.go=0}x=d===B.oh
l.wE(x)
return x?3:1},
afK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wB.dn().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wB.dn().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wB.dn().a)i=i>>>2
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
b4m(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iL(f)
u=v.gA(0)
if(u===0)return 0
t=v.h9()
s=t.length
if(u>s)u=s
D.T.hq(d,e,e+u,t)
r.e+=u
r.d=A.yO(t,r.d)
return u},
Xg(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.auY(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aS8(d){switch(d){case 0:return new A.tL(0,0,0,0,0)
case 1:return new A.tL(4,4,8,4,1)
case 2:return new A.tL(4,5,16,8,1)
case 3:return new A.tL(4,6,32,32,1)
case 4:return new A.tL(4,4,16,16,2)
case 5:return new A.tL(8,16,32,32,2)
case 6:return new A.tL(8,16,128,128,2)
case 7:return new A.tL(8,32,128,256,2)
case 8:return new A.tL(32,128,258,1024,2)
case 9:return new A.tL(32,258,258,4096,2)}return null}}
A.tL.prototype={}
A.bRI.prototype={
aRS(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bB
o===$&&C.a()
a0.bB=o+h*(r+i)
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
if(o!==r){k=a0.bB
k===$&&C.a()
a0.bB=k+(r-o)*d[s]
d[p]=r}--l}}},
Ww(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bB
l===$&&C.a()
d.bB=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b8(n,2);q>=1;--q)d.ZA(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.ZA(g,1)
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
d.ZA(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aRS(d)
A.dd2(g,p,d.rx)}}
A.cii.prototype={}
A.b6z.prototype={
gt7(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aYw(){var x,w,v=this
v.e=v.d=0
if(v.gt7()==null)return
while(!0){x=v.gt7()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b2t())return}},
b2t(){var x,w,v,u=this,t=u.gt7()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pw(3)
switch(D.i.Y(v,1)){case 0:if(u.b2M()===-1)return!1
break
case 1:if(u.abE($.cUR(),$.cUQ())===-1)return!1
break
case 2:if(u.b2z()===-1)return!1
break
default:return!1}return(v&1)===0},
pw(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.gt7()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.gt7()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eD(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ei(1,d)
t.d=D.i.ii(w,d)
t.e=x-d
return(w&u-1)>>>0},
ZP(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.gt7()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.gt7()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eD(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eD(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ii(v,s)
r.e=w-s
return t&65535},
b2M(){var x,w,v=this
v.e=v.d=0
x=v.pw(16)
w=v.pw(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gt7().gA(0))return-1
v.c.brP(v.gt7().iL(x))
return 0},
b2z(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pw(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pw(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pw(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pw(3)
if(t===-1)return-1
v[B.zq[u]]=t}s=A.amW(v)
r=m+x
q=new Uint8Array(r)
p=J.dV(D.T.gal(q),0,m)
o=J.dV(D.T.gal(q),m,x)
if(n.aOw(r,s,q)===-1)return-1
return n.abE(A.amW(p),A.amW(o))},
abE(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.ZP(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bd(w&255)
continue}v=w-257
u=B.bj_[v]+p.pw(B.bla[v])
t=p.ZP(e)
if(t<0||t>29)return-1
s=B.bjb[t]+p.pw(B.rD[t])
for(r=-s;u>s;){x.lk(x.iB(r))
u-=s}if(u===s)x.lk(x.iB(r))
else x.lk(x.a7G(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gt7()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.ap(r,0,q)}return 0},
aOw(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.ZP(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pw(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pw(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pw(7)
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
A.buq.prototype={
An(d){var x=A.cAg(B.lV,32768)
B.adF.bgd(A.anB(d,B.k9,null,null),x,!1,!1)
return x.UP()}}
A.aA9.prototype={
apq(d,e,f){var x=A.cAg(B.k9,32768)
B.wj.apv(A.anB(d,B.lV,null,null),x,e,!1,null)
return x.UP()},
r3(d){return this.apq(d,null,15)}}
A.agB.prototype={
M(){return"ByteOrder."+this.b}}
A.b6F.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aCU(d,e){var x=this.b
if(x==null)return A.anB(C.b([],y.t),B.lV,null,null)
return A.anB(x,this.a,d,e)},
cu(){var x=this.b
x.toString
return x[this.c++]},
h9(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gA(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dV(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b6G.prototype={
ae(){var x=this,w=x.cu(),v=x.cu(),u=x.cu(),t=x.cu()
if(x.a===B.k9)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iL(d){var x=this,w=x.aCU(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.ary.prototype={
UP(){return J.dV(D.T.gal(this.c),this.c.byteOffset,this.b)},
bd(d){var x,w,v=this
if(v.b===v.c.length)v.b1T()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
auY(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Zf(w-u)
D.T.hq(v,x,w,d)
t.b+=e},
lk(d){return this.auY(d,null)},
brP(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Zf(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dX(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a7G(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dV(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iB(d){return this.a7G(d,null)},
Zf(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hq(u,0,v,w)
this.c=u},
b1T(){return this.Zf(null)},
gA(d){return this.b}}
A.bez.prototype={}
A.aVe.prototype={
M(){return"Channel."+this.b}}
A.iD.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gR(d){return this.b.h(0,this.a)}}
A.On.prototype={
ea(d){return new A.On(new Uint16Array(C.cD(this.a)))},
gdw(){return B.hj},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hr(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){return this.gaC(0)},
gaC(d){var x,w=this.a
if(!D.dx.ga1(w)){w=w[0]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
gaL(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dx.ga1(v)){w=A.hr(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=A.hr(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=A.hr(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=A.hr(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Oo.prototype={
ea(d){return new A.Oo(new Float32Array(C.cD(this.a)))},
gdw(){return B.hY},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge4(d){var x=this.a
return!D.hr.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hr.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hr.ga1(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Op.prototype={
ea(d){return new A.Op(new Float64Array(C.cD(this.a)))},
gdw(){return B.j_},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge4(d){var x=this.a
return!D.hs.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hs.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hs.ga1(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Oq.prototype={
ea(d){return new A.Oq(new Int16Array(C.cD(this.a)))},
gdw(){return B.j1},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.jx.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jx.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jx.ga1(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Or.prototype={
ea(d){return new A.Or(new Int32Array(C.cD(this.a)))},
gdw(){return B.j2},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.df.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.df.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.df.ga1(v)){C.ca(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Os.prototype={
ea(d){return new A.Os(new Int8Array(C.cD(this.a)))},
gdw(){return B.j0},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.jy.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jy.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jy.ga1(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Ou.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.Ou(this.a,x)},
gdw(){return B.eR},
geK(){return null},
Cn(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fV(x,7-d)&1}else x=0
return x},
GJ(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eD(1,d))>>>0:(x&~(D.i.eD(1,d)&255))>>>0},
h(d,e){return this.Cn(e)},
m(d,e,f){return this.GJ(e,f)},
ge4(d){return this.Cn(0)},
gaC(d){return this.Cn(0)},
gaM(){return this.Cn(1)},
gaN(d){return this.Cn(2)},
gaL(d){return this.Cn(3)},
gjg(){return A.k9(this)},
eo(d,e){this.hJ(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hJ(d,e,f,g){var x=this
x.GJ(0,d)
x.GJ(1,e)
x.GJ(2,f)
x.GJ(3,g)},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1,
gA(d){return this.a}}
A.Ov.prototype={
ea(d){return new A.Ov(new Uint16Array(C.cD(this.a)))},
gdw(){return B.cQ},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.dx.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.dx.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dx.ga1(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Ow.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.Ow(this.a,x)},
gdw(){return B.fe},
geK(){return null},
Co(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fV(x,6-(d<<1>>>0))&3}else x=0
return x},
GK(d,e){var x,w,v
if(d>=this.a)return
x=B.aWV[d]
w=D.k.F(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eD(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.Co(e)},
m(d,e,f){return this.GK(e,f)},
ge4(d){return this.Co(0)},
gaC(d){return this.Co(0)},
gaM(){return this.Co(1)},
gaN(d){return this.Co(2)},
gaL(d){return this.Co(3)},
gjg(){return A.k9(this)},
eo(d,e){this.hJ(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hJ(d,e,f,g){var x=this
x.GK(0,d)
x.GK(1,e)
x.GK(2,f)
x.GK(3,g)},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1,
gA(d){return this.a}}
A.Ox.prototype={
ea(d){return new A.Ox(new Uint32Array(C.cD(this.a)))},
gdw(){return B.hZ},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.ct.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.ct.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjg(){return A.k9(this)},
eo(d,e){var x,w=e.gaC(e),v=this.a
if(!D.ct.ga1(v)){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.F(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.Oy.prototype={
ea(d){return new A.Oy(this.a,new Uint8Array(C.cD(this.b)))},
gdw(){return B.ff},
geK(){return null},
CD(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fV(x[0],4-(d<<2>>>0))&15:D.i.fV(x[1],4-((d&1)<<2))&15}return x},
Ib(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.ap(D.k.F(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.CD(e)},
m(d,e,f){return this.Ib(e,f)},
ge4(d){return this.CD(0)},
gaC(d){return this.CD(0)},
gaM(){return this.CD(1)},
gaN(d){return this.CD(2)},
gaL(d){return this.CD(3)},
gjg(){return A.k9(this)},
eo(d,e){this.hJ(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hJ(d,e,f,g){var x=this
x.Ib(0,d)
x.Ib(1,e)
x.Ib(2,f)
x.Ib(3,g)},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1,
gA(d){return this.a}}
A.zb.prototype={
aIR(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ea(d){return new A.zb(new Uint8Array(C.cD(this.a)))},
gdw(){return B.aJ},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.T.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.T.ga1(x)?x[0]:0},
saC(d,e){var x,w=this.a
if(!D.T.ga1(w)){x=D.k.F(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaM(){var x=this.a
return x.length>1?x[1]:0},
saM(d){var x,w=this.a
if(w.length>1){x=D.k.F(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
saN(d,e){var x,w=this.a
if(w.length>2){x=D.k.F(e)
w.$flags&2&&C.I(w)
w[2]=x}},
gaL(d){var x=this.a
return x.length>3?x[3]:255},
saL(d,e){var x,w=this.a
if(w.length>3){x=D.k.F(e)
w.$flags&2&&C.I(w)
w[3]=x}},
ghT(){var x=this.a
return(!D.T.ga1(x)?x[0]:0)/255},
ghI(){return this.gaM()/255},
ghQ(){return this.gaN(0)/255},
gi_(){return this.gaL(0)/255},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iel:1}
A.ahu.prototype={}
A.GP.prototype={}
A.nu.prototype={
M(){return"Format."+this.b}}
A.agi.prototype={
M(){return"BlendMode."+this.b}}
A.Pm.prototype={
LK(d){var x=$.cxo()
if(!x.aE(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dj(x,x.r,x.e,C.F(x).i("dj<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.LK(o)+"\n"):r+("\t"+j.LK(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aE(0,m))q.m(0,m,new A.qX(C.O(v,u),new A.uw(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dj(m,m.r,m.e,C.F(m).i("dj<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.LK(k)+"\n"):r+("\t"+j.LK(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jp(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kh(19789)
a4.kh(42)
a4.iw(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qX(C.O(y.p,y.r),new A.uw(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.F(x),s=new C.dj(x,x.r,x.e,t.i("dj<1>")),r=y.r,q=y.P,p=8;s.v();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aE(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.x1(m))}else n.a.P(0,34665)
if(o.aE(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.x1(m))}else n.a.P(0,40965)
if(o.aE(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.x1(m))}else n.a.P(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.cZ(n,n.r,n.e,C.F(n).i("cZ<2>"));n.v();){m=n.d
l=B.jk[m.gfl(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.dj(o,o.r,o.e,C.F(o).i("dj<1>"));n.v();){m=n.d
if(!o.aE(0,m))o.m(0,m,new A.qX(C.O(v,r),new A.uw(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.cZ(k,k.r,k.e,C.F(k).i("cZ<2>"));m.v();){k=m.d
l=B.jk[k.gfl(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("cb<1>"),o=i-1,t=t.i("cs<2>"),h=0;h<i;++h){g=new C.cb(x,s).dH(0,h)
f=new C.cs(x,t).dH(0,h)
n=f.b.a
if(n.aE(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.uk(k)}if(n.aE(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.uk(k)}if(n.aE(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.uk(k)}m=u.h(0,g)
m.toString
d.ama(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iw(0)
else{m=u.h(0,new C.cb(x,s).dH(0,h+1))
m.toString
a4.iw(m)}d.amb(a4,f)
for(m=new C.dj(n,n.r,n.e,C.F(n).i("dj<1>"));m.v();){k=m.d
if(!n.aE(0,k))n.m(0,k,new A.qX(C.O(v,r),new A.uw(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.ama(a4,e,k+2+12*e.a.a)
d.amb(a4,e)}}a4.b=a2},
ama(d,e,f){var x,w,v,u,t,s,r=e.a
d.kh(r.a)
for(r=new C.dj(r,r.r,r.e,C.F(r).i("dj<1>"));r.v();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfl(w)===B.i3?B.ds:w.gfl(w)
t=v&&w.gfl(w)===B.i3?1:w.gA(w)
d.kh(x)
d.kh(u.a)
d.iw(t)
s=B.jk[w.gfl(w).a]*w.gA(w)
if(s<=4){w.jp(0,d)
for(;s<4;){d.bd(0);++s}}else{d.iw(f)
f+=s}}return f},
amb(d,e){var x,w
for(x=e.a,x=new C.cZ(x,x.r,x.e,C.F(x).i("cZ<2>"));x.v();){w=x.d
if(B.jk[w.gfl(w).a]*w.gA(w)>4)w.jp(0,d)}},
n_(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.av()
if(w===18761){a5.e=!1
if(a5.av()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.av()!==42){a5.e=a3
return!1}}else return!1
v=a5.ae()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qX(C.O(s,r),new A.uw(C.O(q,p)))
k=a5.av()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ahx(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a1)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ae()
if(e===v)break}for(u=new C.cZ(u,u.r,u.e,C.F(u).i("cZ<2>"));u.v();){o=u.d
for(m=J.ba(B.zU.gej(B.zU)),f=o.a,d=o.b.a;m.v();){a0=m.gR(m)
if(f.aE(0,a0)){a5.d=x+o.h(0,a0).F(0)
l=new A.qX(C.O(s,r),new A.uw(C.O(q,p)))
k=a5.av()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ahx(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a1)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zU.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
ahx(d,e){var x,w,v,u,t=d.av(),s=d.av(),r=d.ae(),q=new A.aDX(t,null)
if(s>13)return q
x=B.Qu[s]
w=r*B.jk[s]
v=d.d
if((w>4?d.d=d.ae()+e:v)+w>d.c)return q
u=d.iL(w)
switch(x.a){case 0:break
case 6:q.b=new A.D7(new Int8Array(C.cD(J.cxB(D.T.gal(u.h9()),0,r))))
break
case 1:q.b=new A.zM(new Uint8Array(C.cD(u.iL(r).h9())))
break
case 7:q.b=new A.PV(new Uint8Array(C.cD(u.iL(r).h9())))
break
case 2:q.b=new A.Iy(r===0?"":u.iM(r-1))
break
case 3:q.b=A.cJH(u,r)
break
case 4:q.b=A.cJC(u,r)
break
case 5:q.b=A.cJD(u,r)
break
case 10:q.b=A.cJF(u,r)
break
case 8:q.b=A.cJG(u,r)
break
case 9:q.b=A.cJE(u,r)
break
case 11:q.b=A.cJI(u,r)
break
case 12:q.b=A.cJB(u,r)
break}d.d=v+4
return q}}
A.aDX.prototype={}
A.akV.prototype={}
A.uw.prototype={
aJ1(d){d.a.aZ(0,new A.b5H(this))},
ga1(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.cZ(w,w.r,w.e,C.F(w).i("cZ<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.ga1(0)))return!1}return!0},
aE(d,e){return this.a.aE(0,e)},
h(d,e){var x=this.a
if(!x.aE(0,e))x.m(0,e,new A.qX(C.O(y.p,y.r),new A.uw(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qX.prototype={
ga1(d){return this.a.a===0&&this.b.ga1(0)},
bdU(d){d.a.aZ(0,new A.b5I(this))
d.b.a.aZ(0,new A.b5J(this))},
aE(d,e){return this.a.aE(0,e)},
h(d,e){if(typeof e=="string")e=B.ZF.h(0,e)
if(C.kU(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.ZF.h(0,e)
if(!C.kU(e))return
if(f instanceof A.kG)this.a.m(0,e,f)
else{x=$.cxo().h(0,e)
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
gh8(d){var x=this.a.h(0,274)
return x==null?null:x.F(0)},
sh8(d,e){this.a.P(0,274)}}
A.nx.prototype={
M(){return"IfdValueType."+this.b}}
A.kG.prototype={
iN(d,e){return 0},
F(d){return this.iN(0,0)},
rE(d){return 0},
rD(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kG&&x.gfl(x)===e.gfl(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
uk(d){}}
A.zM.prototype={
ea(d){return new A.zM(new Uint8Array(C.cD(this.a)))},
gfl(d){return B.It},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zM){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uk(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return this.a},
jp(d,e){e.lk(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iy.prototype={
ea(d){return new A.Iy(this.a)},
gfl(d){return B.ch},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Iy){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rD(){return new Uint8Array(C.cD(new C.bQ(this.a)))},
jp(d,e){e.lk(new C.bQ(this.a))
e.bd(0)},
j(d){return this.a}}
A.ID.prototype={
aJ6(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.av()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.ID(new Uint16Array(C.cD(this.a)))},
gfl(d){return B.bY},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.ID){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uk(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.dx.gal(this.a))},
jp(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kh(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.x1.prototype={
aJ3(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.x1(new Uint32Array(C.cD(this.a)))},
gfl(d){return B.ds},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.x1){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uk(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.ct.gal(this.a))},
jp(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iw(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iz.prototype={
ea(d){return new A.Iz(C.fQ(this.a,!0,y.i))},
gfl(d){return B.eA},
gA(d){return this.a.length},
iN(d,e){return this.a[e].F(0)},
F(d){return this.iN(0,0)},
rE(d){return this.a[0].rE(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Iz){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jp(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a1)(x),++v){u=x[v]
e.iw(u.a)
e.iw(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.D7.prototype={
ea(d){return new A.D7(new Int8Array(C.cD(this.a)))},
gfl(d){return B.Ix},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.D7){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uk(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.jy.gal(this.a))},
jp(d,e){e.lk(J.dV(D.jy.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IC.prototype={
aJ5(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.av()
t=$.pg()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qA()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.IC(new Int16Array(C.cD(this.a)))},
gfl(d){return B.Iy},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IC){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uk(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.jx.gal(this.a))},
jp(d,e){var x,w=new Int16Array(1),v=J.cG3(D.jx.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kh(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IA.prototype={
aJ4(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.m5()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.IA(new Int32Array(C.cD(this.a)))},
gfl(d){return B.Iz},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IA){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uk(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.df.gal(this.a))},
jp(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aRB()
v.$flags&2&&C.I(v)
v[0]=w
e.iw($.cxa()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IB.prototype={
ea(d){return new A.IB(C.fQ(this.a,!0,y.i))},
gfl(d){return B.Iu},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.IB){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e].F(0)},
F(d){return this.iN(0,0)},
rE(d){return this.a[0].rE(0)},
jp(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a1)(x),++v){u=x[v]
t=$.aRB()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cxa()
e.iw(s[0])
t[0]=u.b
e.iw(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.PU.prototype={
aJ7(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.FZ()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.PU(new Float32Array(C.cD(this.a)))},
gfl(d){return B.Iv},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PU){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rD(){return J.il(D.hr.gal(this.a))},
rE(d){return this.a[0]},
jp(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.brM(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PT.prototype={
aJ2(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.TR()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.PT(new Float64Array(C.cD(this.a)))},
gfl(d){return B.Iw},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PT){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rE(d){return this.a[0]},
rD(){return J.il(D.hs.gal(this.a))},
jp(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.brN(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PV.prototype={
ea(d){return new A.PV(new Uint8Array(C.cD(this.a)))},
gfl(d){return B.i3},
gA(d){return this.a.length},
rD(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PV){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jp(d,e){e.lk(this.a)},
j(d){return"<data>"}}
A.mI.prototype={
M(){return"BmpCompression."+this.b}}
A.aTZ.prototype={}
A.Gs.prototype={
a8O(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vX||x===B.vY}else x=!0
if(x){x=q.as=d.ae()
w=A.cr6(x)
q.CW=w
v=D.i.fV(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ae()
u=A.cr6(w)
q.cy=u
t=D.i.fV(w,u)
q.db=x?255/t:0
w=q.ax=d.ae()
u=A.cr6(w)
q.dx=u
s=D.i.fV(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vY){o=q.ay=d.ae()
x=A.cr6(o)
q.fr=x
r=D.i.fV(o,x)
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
if(q.f<=8)q.bpg(d)},
gJT(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbx(d){return Math.abs(this.c)},
bpg(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ei(1,s.f)
s.ch=new A.uU(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.M9(x,u,v,w,t)}},
bgc(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cu()
for(v=7;v>=0;--v)e.$4(D.i.n8(w,v)&1,0,0,0)
return}else if(x===2){w=d.cu()
for(v=6;v>=0;v-=2)e.$4(D.i.n8(w,v)&2,0,0,0)}else if(x===4){w=d.cu()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cu(),0,0,0)
return}}x=o.r
if(x===B.vX&&o.f===32){u=d.ae()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJT())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.E9){q=d.cu()
r=d.cu()
s=d.cu()
p=d.cu()
return e.$4(s,r,q,o.gJT()?255:p)}else if(t===24){q=d.cu()
r=d.cu()
return e.$4(d.cu(),r,q,255)}else if(t===16){u=d.av()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJT())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cn("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gc1(d){return this.b}}
A.Xp.prototype={
kj(d){var x,w=null
if(!A.cy8(A.dd(d,!1,w,0)))return w
x=A.dd(d,!1,w,0)
this.a=x
return this.b=A.d_w(x,w)},
jA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.ny(f,f,f,f,0,B.bR,0,0)
x=g.a
x===$&&C.a()
w=e.a.b
w===$&&C.a()
x.d=w
v=e.f
w=e.b
u=D.i.b8(w*v+31,32)*4
x=g.c
if(x)t=4
else if(v===1||v===4||v===8)t=1
else{s=v===32?4:3
t=s}if(x)r=B.aJ
else if(v===1)r=B.eR
else{if(v===2)s=B.fe
else if(v===4)s=B.ff
else s=B.aJ
r=s}q=x?f:e.ch
p=A.is(f,f,r,0,B.bR,e.gbx(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbx(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iB(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dW(0,m,f)
if(h==null)h=new A.fl()
for(;n.a<i;)e.bgc(k,new A.aTY(n,g,i,e,h))}return p},
lu(d,e,f){if(this.kj(e)==null)return null
return this.jA(0)},
h2(d,e){return this.lu(0,e,null)}}
A.aYi.prototype={}
A.aXR.prototype={}
A.aXV.prototype={}
A.al1.prototype={}
A.anE.prototype={
Kq(){return this.w},
qq(d,e,f,g,h){throw C.t(A.cn("B44 compression not yet supported."))},
FI(d,e,f){return this.qq(d,e,f,null,null)},
j(d){return C.A(this.r)+" "+this.x}}
A.Pq.prototype={
M(){return"ExrChannelType."+this.b}}
A.HE.prototype={
M(){return"ExrChannelName."+this.b}}
A.al2.prototype={
gbg_(){var x=this.c
x===$&&C.a()
return x},
aIV(d){var x=this,w=d.KY()
x.a=w
if(w.length===0)return
x.c=B.b9I[d.ae()]
d.cu()
d.d+=3
x.f=d.ae()
x.r=d.ae()
w=x.a
if(w==="R"){x.w=!0
x.b=B.akL}else if(w==="G"){x.w=!0
x.b=B.akM}else if(w==="B"){x.w=!0
x.b=B.akN}else if(w==="A"){x.w=!0
x.b=B.akO}else{x.w=!1
x.b=B.akP}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cn("EXR Invalid pixel type: "+x.gbg_().j(0)))}}}
A.ul.prototype={
M(){return"ExrCompressorType."+this.b}}
A.b0u.prototype={
qq(d,e,f,g,h){throw C.t(A.cn("Unsupported compression type"))},
FI(d,e,f){return this.qq(d,e,f,null,null)}}
A.b6I.prototype={}
A.al3.prototype={}
A.al4.prototype={
a8Q(d){var x,w,v,u,t=this,s=A.dd(d,!1,null,0)
if(s.ae()!==20000630)throw C.t(A.cn("File is not an OpenEXR image file."))
x=t.d=s.cu()
if(x!==2)throw C.t(A.cn("Cannot read version "+x+" image files."))
x=t.e=s.qo()
if((x&4294967289)>>>0!==0)throw C.t(A.cn("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cK_(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cK_(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cn("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a1)(x),++u)x[u].bpf(s)
t.b4v(s)},
b4v(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a1)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b4F(u,d)
else t.b4D(u,d)}},
b4F(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.a()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.cB(b5,b2,0)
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
if(x)if(u.ae()!==s)throw C.t(A.cn("Invalid Image Data"))
k=u.ae()
j=u.ae()
u.ae()
u.ae()
i=u.iB(u.ae())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qq(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mR(h,0,f,0,!1)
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
switch(h.a){case 1:h=e.av()
a8=$.iq
a9=(a8!=null?a8:A.jd())[h]
break
case 2:a9=e.av()
break
case 0:a9=e.ae()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dW(a6,g,b2)
if(b0==null)b0=new A.fl()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eV(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b4D(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cB(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ae()!==3.141592653589793)throw C.t(A.cn("Invalid Image Data"))
n=t.ae()
m=$.ik()
m.$flags&2&&C.I(m)
m[0]=n
n=$.m5()
m[0]=t.ae()
l=t.iB(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.FI(l,0,p)
m=n.length
k=new A.mR(n,0,Math.min(m,m),0,!1)}else k=l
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
switch(n.a){case 1:n=k.av()
m=$.iq
a1=(m!=null?m:A.jd())[n]
break
case 2:a1=k.av()
break
case 0:a1=k.ae()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dW(a0,p,a4)
if(a2==null)a2=new A.fl()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eV(a0,p,a1,0,0)}}}++h;++p}}},
gc1(d){return this.a},
gbx(d){return this.b}}
A.Zu.prototype={
aIW(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hj;!0;){t=a6.KY()
if(t.length===0)break
a6.KY()
s=a6.ae()
r=a6.iB(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.al1(s))
switch(t){case"channels":for(;!0;){q=new A.al2()
q.aIV(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xH)u=B.hj
else u=p===B.xI?B.hY:B.hZ}else{o=q.c
o===$&&C.a()
if(o===B.xH){o=a1.w
n=a1.x
a3.m(0,p,new A.Q_(new Uint16Array(o*n),o,n,1))}else if(o===B.xI){o=a1.w
n=a1.x
a3.m(0,p,new A.Q0(new Float32Array(o*n),o,n,1))}else if(o===B.H_){o=a1.w
n=a1.x
a3.m(0,p,new A.Q4(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ae()
n=$.ik()
n.$flags&2&&C.I(n)
n[0]=o
o=$.FZ()
p[0]=o[0]
p=a1.at
n[0]=r.ae()
m=o[0]
p.$flags&2&&C.I(p)
p[1]=m
m=a1.at
n[0]=r.ae()
p=o[0]
m.$flags&2&&C.I(m)
m[2]=p
p=a1.at
n[0]=r.ae()
m=o[0]
p.$flags&2&&C.I(p)
p[3]=m
m=a1.at
n[0]=r.ae()
p=o[0]
m.$flags&2&&C.I(m)
m[4]=p
p=a1.at
n[0]=r.ae()
m=o[0]
p.$flags&2&&C.I(p)
p[5]=m
m=a1.at
n[0]=r.ae()
p=o[0]
m.$flags&2&&C.I(m)
m[6]=p
p=a1.at
n[0]=r.ae()
o=o[0]
p.$flags&2&&C.I(p)
p[7]=o
break
case"compression":a1.ax=B.bd6[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
p=$.m5()
n=p[0]
o[0]=r.ae()
m=p[0]
o[0]=r.ae()
l=p[0]
o[0]=r.ae()
p=a1.r=C.b([n,m,l,p[0]],w)
a1.w=p[2]-p[0]+1
a1.x=p[3]-p[1]+1
break
case"displayWindow":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.m5()
o[0]=r.ae()
o[0]=r.ae()
o[0]=r.ae()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FZ()
break
case"screenWindowCenter":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FZ()
o[0]=r.ae()
break
case"screenWindowWidth":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FZ()
break
case"tiles":a1.dx=r.ae()
a1.dy=r.ae()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.KY()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cn("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.is(a2,a2,u,0,B.bR,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dj(a3,a3.r,a3.e,a3.$ti.i("dj<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aBe(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aMs(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aMt(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.aa4(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.aa4(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aMp()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cIr(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.zZ(v*w,new A.b0w(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fT(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ah(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cIr(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.Kq()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fT(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aMs(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nx(w):u.MV(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Nx(v):u.MV(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
aMt(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nx(w):u.MV(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Nx(v):u.MV(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
Nx(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
MV(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aMp(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
aa4(d,e,f,g,h){var x,w,v,u,t,s,r=J.kj(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ei(1,v)
t=D.i.fT(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fT(s+g-1,g)}return r}}
A.anF.prototype={
bpf(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a4W()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a4W()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b6J.prototype={
aJc(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kj(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aIj()
u.y=s
w=u.w
w.toString
v=D.i.b8(w*u.x,2)
u.z=new Uint16Array(v)},
Kq(){return this.x},
qq(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.i.fT(a5,v)
m=D.i.fT(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fT(a6,u)
m=D.i.fT(w,u)
l=n*u<a6?0:1
l=m-n+l
o.d=l
o.e=u
u=p.d
u===$&&C.a()
u=u/2|0
o.f=u
r+=v*l*u}k=a4.av()
j=a4.av()
if(j>=8192)throw C.t(A.cn("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iL(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b5L(i,d)
A.d2P(a4,a4.ae(),a3.z,r)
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
A.d2T(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aKR(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.rf(!1,v*a3.x+73728)}v.a=0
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
v.kh(u[l])}}v=a3.r
return J.dV(D.T.gal(v.c),0,v.a)},
FI(d,e,f){return this.qq(d,e,f,null,null)},
aKR(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b5L(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aIj.prototype={}
A.b6K.prototype={
Kq(){return this.x},
qq(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iN.An(a0.h9()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.rf(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dV(D.ct.gal(w),0,null)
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
m=D.i.fT(a1,s)
l=D.i.fT(u,s)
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
for(g=0;g<4;++g)f.y.bd(v[g])}break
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
for(g=0;g<2;++g)f.y.bd(v[g])}break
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
for(g=0;g<4;++g)f.y.bd(v[g])}break}}d=f.y
return J.dV(D.T.gal(d.c),0,d.a)},
FI(d,e,f){return this.qq(d,e,f,null,null)}}
A.b6L.prototype={
Kq(){return 1},
qq(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.rf(!1,(h-d.d)*2)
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
u=$.ph()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qB()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bd(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bd(J.K(d.a,d.d++))}q=J.dV(D.T.gal(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.I(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b8(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.I(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
FI(d,e,f){return this.qq(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.anG.prototype={
Kq(){return this.x},
qq(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iN.An(d.h9())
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
u=D.i.b8(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.I(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
FI(d,e,f){return this.qq(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.b0v.prototype={
kj(d){var x=new A.al4(C.b([],y.m))
x.a8Q(d)
return this.a=x},
jA(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lu(d,e,f){this.a=A.d2R(e)
return this.jA(0)}}
A.a_g.prototype={
biy(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mr(t)
r=w.mp(t)
q=w.mo(t)
p=w.nB(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a6A(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uU(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mr(u)
s=x.mp(u)
r=x.mo(u)
v.M9(u,t,s,r,u===q.c?0:255)}return v}}
A.a_h.prototype={
aIZ(d){var x,w,v,u,t,s,r=this
r.a=d.av()
r.b=d.av()
r.c=d.av()
r.d=d.av()
x=d.cu()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cJc(D.i.ei(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.oo(w,u,t,s)}}r.x=d.d-d.b}}
A.anH.prototype={}
A.amf.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.b3V.prototype={
kj(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dd(d,!1,null,0)
n.a=new A.amf(C.b([],y.b))
if(!n.adk())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.ajw()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.a_g(t,s,r,new A.uU(new Uint8Array(C.cD(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iM(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.av()}else n.Pb()}else if(J.u(v,249)){u=n.f
u.toString
n.b4r(u)}else n.Pb()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b4r(d){var x,w,v,u=this
d.cu()
x=d.cu()
u.e=d.av()
u.d=d.cu()
d.cu()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.Mq(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.ajw()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d3N(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jA(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aOM(v)},
lu(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.kj(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jA(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jA(u)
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
if(t){v.mF(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.is(a6,a6,B.aJ,0,B.bR,r,a6,0,1,l.a6A(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.ga1(t)?t[0]:0
r=l.d
j=r.mr(t)
i=r.mp(t)
h=r.mo(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mJ(0,new A.zb(t))}else if(t!==3){t=a9.a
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
t=t==null?a6:t.geK()
t.toString
f=C.O(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.biy(t.mr(e),t.mp(e),t.mo(e),t.nB(e)))
t=k.a
d=t==null?a6:J.il(t.gal(t))
if(d==null){t=k.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
d=J.il(t)}t=w.a
a0=t==null?a6:J.il(t.gal(t))
if(a0==null){t=w.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
a0=J.il(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gaa(t);t.v();){a4=t.gR(t)
if(a4.gaL(a4)!==0){r=a4.gib(a4)
q=a9.a
q===$&&C.a()
p=a4.gix(a4)
o=a9.b
o===$&&C.a()
k.um(r+q,p+o,a4)}}v.mF(k)
w=k}return v},
ajw(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.anH()
x.aIZ(w);++this.f.d
this.Pb()
return x},
aOM(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cu()
w=D.i.eD(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.eD(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.I(x)
x[0]=0
x=n.z
x.toString
D.ct.is(x,0,4096,4098)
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
s=A.is(m,m,B.aJ,0,B.bR,w,m,0,1,t.a6A(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.apD[q];o<w;o+=B.b4o[q],++p){if(!n.adl(r))return s
n.alc(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.adl(r))return s
n.alc(s,o,t,r)}return s},
alc(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eV(x,e,w,0,0)}},
adk(){var x,w,v,u,t,s=this,r=s.f.iM(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.av()
x=s.a
x.toString
x.b=s.f.av()
w=s.f.cu()
x=s.a
x.toString
x.c=new A.zb(new Uint8Array(C.cD(C.b([s.f.cu()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cJc(D.i.ei(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.oo(v,u,t,w)}}s.a.toString
return!0},
adl(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aP_(d))return!1
if(x.as===0)x.Pb()
return!0},
Pb(){var x,w,v,u=this.f
if(u.d>=u.c)return!0
x=u.cu()
while(!0){if(x!==0){u=this.f
u=u.d<u.c}else u=!1
if(!u)break
u=this.f
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.K(v,w)}return!0},
aP_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aOZ()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.I(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.eD(1,v)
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
t=l.Y4(v,s,t)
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
v=l.Y4(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Y4(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aOZ(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aLf()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eD(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b89[w]
t.at=D.i.fV(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Y4(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aLf(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cu()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.hq(u,1,1+t,v.f.iL(t).h9())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.PR.prototype={
M(){return"IcoType."+this.b}}
A.b5D.prototype={
gc1(){return 0},
gbx(){return 0}}
A.and.prototype={}
A.b5C.prototype={
gbx(d){return D.i.b8(A.Gs.prototype.gbx.call(this,0),2)},
gJT(){return!(this.d===40&&this.f===32)&&A.Gs.prototype.gJT.call(this)}}
A.anc.prototype={
kj(d){var x=A.dd(d,!1,null,0)
this.a=x
return this.b=A.cJw(x)},
lu(d,e,f){var x,w,v,u=this
if(u.kj(e)==null)return null
x=u.b.e.length
if(x===1)return u.jA(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jA(v)
if(f==null)continue
if(w==null){f.w=B.bR
w=f}else w.mF(f)}return w},
jA(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aRN(x,a7,a7+v)
t=new A.a2q(A.czL())
y.D.a(u)
if(t.EV(u))return t.h2(0,u)
s=A.rf(!1,14)
s.kh(19778)
s.iw(v)
s.iw(0)
s.iw(0)
a7=A.dd(u,!1,a6,0)
x=A.cGJ(A.dd(J.dV(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ae()
q=a7.ae()
p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m5()
o=q[0]
p[0]=a7.ae()
q=q[0]
n=a7.av()
m=a7.av()
l=B.Tv[a7.ae()]
a7.ae()
p[0]=a7.ae()
p[0]=a7.ae()
p=a7.ae()
a7.ae()
k=new A.b5C(x,o,q,r,n,m,l,p,v)
k.a8O(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ei(1,m):40+4*p
x.b=j
s.a-=4
s.iw(j)
i=A.dd(u,!1,a6,0)
h=new A.aYi(!0)
h.a=i
h.b=k
g=h.jA(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b8(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b8(A.Gs.prototype.gbx.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iB(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dW(0,a0,a6)
if(a2==null)a2=new A.fl()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eD(1,a5))>>>0!==0)a2.saL(0,0)
a2.v();++a3;--a5}}}return g}}
A.ahA.prototype={}
A.Ii.prototype={}
A.Ij.prototype={}
A.a_B.prototype={}
A.b75.prototype={}
A.Du.prototype={}
A.b77.prototype={
auN(d){var x,w,v,u,t,s=this,r=A.dd(d,!0,null,0)
s.a=r
x=r.Mq(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uH()!==216)return!1
w=s.uH()
v=!1
u=!1
while(!0){if(w!==217){r=s.a
r=r.d<r.c}else r=!1
if(!r)break
t=s.a.av()
if(t<2)break
r=s.a
r.d=r.d+(t-2)
switch(w){case 192:case 193:case 194:v=!0
break
case 218:u=!0
break}w=s.uH()}return v&&u},
bpc(d){var x,w,v,u,t,s,r,q=this
q.a=A.dd(d,!0,null,0)
if(q.uH()!==216)return null
x=new A.b7b()
w=q.uH()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.av()
if(s<2)C.aA(A.cn("Invalid Block"))
t=q.a
d=t.iB(s-2)
t.d=t.d+(d.c-d.d)
q.ahy(w,d)
v=!0
break
case 218:q.ajv()
u=!0
break
default:q.ajv()
break}w=q.uH()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.f.aA(q.x)
return v&&u?x:t},
n_(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.dd(e,!0,null,0)
p.b4k()
if(p.x.length!==1)throw C.t(A.cn("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aLl(u,t)
v=v===1&&s===2?1:0
x.push(new A.ahA(u,v,r===1&&q===2?1:0))}},
b4k(){var x,w,v,u,t,s=this
if(s.uH()!==216)throw C.t(A.cn("Start Of Image marker not found."))
x=s.uH()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.av()
if(v<2)C.aA(A.cn("Invalid Block"))
w=s.a
u=w.iB(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b4l(x,u)
break
case 219:s.b4p(u)
break
case 192:case 193:case 194:s.ahy(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cn("Unhandled frame type "+D.i.iO(x,16)))
case 196:s.b4o(u)
break
case 221:s.e=u.av()
break
case 218:s.b4C(u)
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
break}if(x!==0)throw C.t(A.cn("Unknown JPEG marker "+D.i.iO(x,16)))
break}x=s.uH()}},
ajv(){var x,w=this.a
w===$&&C.a()
x=w.av()
if(x<2)throw C.t(A.cn("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uH(){var x,w=this,v=w.a
v===$&&C.a()
if(v.d>=v.c)return 0
do{do{x=w.a.cu()
if(x!==255){v=w.a
v=v.d<v.c}else v=!1}while(v)
v=w.a
if(v.d>=v.c)return x
do{x=w.a.cu()
if(x===255){v=w.a
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.a
v=v.d<v.c}else v=!1}while(v)
return x},
b4q(d){if(d.ae()!==1165519206)return
if(d.av()!==0)return
this.r.n_(0,d)},
b4l(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b7c()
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
s.Mq(14+3*w*v,14)}}else if(d===225)t.b4q(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b75()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.bpj()}catch(u){C.bD(u)}},
b4p(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cn("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.av():J.K(d.a,d.d++)
p=B.tl[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cn("Bad length for DQT block"))},
ahy(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cn("Duplicate JPG frame data found."))
x=q.d=new A.anR(C.O(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.cu()
x=q.d
x.toString
x.d=e.av()
x=q.d
x.toString
x.e=e.av()
w=e.cu()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.Du(s&15,t&15,x,r))}q.d.jX()
q.x.push(q.d)},
b4o(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iB(q)
d.d=d.d+(o.c-o.d)
n=o.h9()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.f.sA(m,s+1)
m[s]=this.aLs(r,n)}},
b4C(d){var x,w,v,u,t,s,r,q=this,p=d.cu()
if(p<1||p>4)throw C.t(A.cn("Invalid SOS block"))
x=C.zZ(p,new A.b79(q,d),!0,y.c)
w=d.cu()
v=d.cu()
u=d.cu()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.anS(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nm(0)},
aLs(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Uz(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.f.sA(s,q+1)
s[w.b]=new A.a_B(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.Uz(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.Ij(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.Uz(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.Ij(s)
w=p}}return n[0].a},
aLl(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.cc(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.doA(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.Uz.prototype={}
A.anR.prototype={
jX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.F(x).i("dj<1>"),v=new C.dj(x,x.r,x.e,w);v.v();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.ht(v/8/g.f)
v=g.d
v.toString
g.x=D.k.ht(v/8/g.r)
for(w=new C.dj(x,x.r,x.e,w),v=y.k,t=y.q;w.v();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.ht(D.k.ht(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.ht(D.k.ht(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.kj(l,t)
for(j=0;j<l;++j){i=J.kj(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b7b.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.b7c.prototype={}
A.anS.prototype={
nm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaOG():h.gaOI()
else x=h.at===0?h.gaOx():h.gaOz()
else x=h.gaOD()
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
p=D.i.fT(t,v)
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aON(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zE(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n8(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cu()
w.ay=x
if(x===255)if(v.cu()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
Hs(d){var x,w=new A.Ij(d)
for(;x=this.zE(),x!=null;){if(w instanceof A.Ij)w=w.a[x]
if(w instanceof A.a_B)return w.a}return null},
ZS(d){var x,w
for(x=0;d>0;){w=this.zE()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
I_(d){var x
if(d==null)return 0
if(d===1)return this.zE()===1?1:-1
x=this.ZS(d)
if(x==null)return 0
if(x>=D.i.eD(1,d-1))return x
return x+D.i.ei(-1,d)+1},
aOE(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.Hs(q)
w=x===0?0:r.I_(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.Hs(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.I_(t)
e[B.tl[v]]=t;++v}},
aOH(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.Hs(v)
w=x===0?0:D.i.ei(this.I_(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aOJ(d,e){var x=e[0],w=this.zE()
w.toString
w=D.i.ei(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aOy(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.Hs(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.ZS(s)
o.toString
p.CW=o+D.i.ei(1,s)-1
break}x+=16
continue}x+=s
r=B.tl[x]
u=p.I_(t)
q=D.i.ei(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aOA(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.tl[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.Hs(t)
if(s==null)throw C.t(A.cn("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.ZS(v)
t.toString
p.CW=t+D.i.ei(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cn("invalid ACn encoding"))
p.cy=p.I_(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.zE()
t.toString
t=D.i.ei(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.zE()
q.toString
q=D.i.ei(q,x)
w&2&&C.I(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ei(t,x)
w&2&&C.I(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.zE()
q.toString
q=D.i.ei(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aON(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fT(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.Qt.prototype={
kj(d){A.dd(d,!0,null,0)
return A.b78().bpc(d)},
lu(d,e,f){var x=A.b78()
x.n_(0,e)
if(x.x.length!==1)throw C.t(A.cn("only single frame JPEGs supported"))
return A.dm_(x)},
h2(d,e){return this.lu(0,e,null)}}
A.Rw.prototype={
M(){return"PngDisposeMode."+this.b}}
A.a2p.prototype={
M(){return"PngBlendMode."+this.b}}
A.a2r.prototype={}
A.anI.prototype={}
A.E_.prototype={
M(){return"PngFilterType."+this.b}}
A.bgS.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.b6M.prototype={}
A.a2q.prototype={
EV(d){var x,w=A.dd(d,!0,null,0).iL(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.TL[x])return!1
return!0},
kj(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dd(b4,!0,b2,0)
b1.d=b3
x=b3.iL(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.TL[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ae()
n=b1.d.iM(4)
switch(n){case"tEXt":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
l=m.h9()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.es.h2(0,new Uint8Array(l.subarray(0,C.vP(0,w,k)))),D.es.h2(0,new Uint8Array(l.subarray(q,C.vP(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
j=A.cB(m,b2,0)
j.ae()
j.ae()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
i=A.cB(m,b2,0)
h=i.h9()
b3.a=i.ae()
b3.b=i.ae()
b3.c=J.K(i.a,i.d++)
b3.d=J.K(i.a,i.d++)
J.K(i.a,i.d++)
b3.f=J.K(i.a,i.d++)
b3.r=J.K(i.a,i.d++)
q=b3.d
if(!(q===0||q===2||q===3||q===4||q===6))return b2
if(b3.f!==0)return b2
switch(q){case 0:if(!D.f.n(C.b([1,2,4,8,16],u),b3.c))return b2
break
case 2:if(!D.f.n(C.b([8,16],u),b3.c))return b2
break
case 3:if(!D.f.n(C.b([1,2,4,8],u),b3.c))return b2
break
case 4:if(!D.f.n(C.b([8,16],u),b3.c))return b2
break
case 6:if(!D.f.n(C.b([8,16],u),b3.c))return b2
break}if(b1.d.ae()!==A.yO(h,A.yO(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h9()
if(b1.d.ae()!==A.yO(s.a(b3.w),A.yO(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h9()
g=b1.d.ae()
q=b3.x
q.toString
if(g!==A.yO(q,A.yO(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cn("Invalid gAMA chunk"))
b1.d.ae()
b1.d.d+=4
break
case"IDAT":t.push(p)
q=b1.d
q.d=(q.d+=o)+4
break
case"acTL":b3.ch=b1.d.ae()
b1.d.ae()
b1.d.d+=4
break
case"fcTL":b1.d.ae()
f=b1.d.ae()
e=b1.d.ae()
d=b1.d.ae()
a0=b1.d.ae()
a1=b1.d.av()
a2=b1.d.av()
q=b1.d
a3=J.K(q.a,q.d++)
q=b1.d
a4=J.K(q.a,q.d++)
q=B.aHe[a3]
a5=B.bce[a4]
v.push(new A.anI(C.b([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.ae()
D.f.gaI(v).y.push(p)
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
b3.z=new A.GP(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ahu(q)}}else if(q===0||q===4){b1.d.av()
o-=2}else if(q===2||q===6){q=b1.d
q.av()
q.av()
q.av()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.KY()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iB(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h9()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jA(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.b([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ae()
r=a9.d.iM(4)
b6=a9.d
q=b6.iB(s)
b6.d=b6.d+(q.c-q.d)
p=q.h9()
u+=p.length
w.push(p)
if(a9.d.ae()!==A.yO(p,A.yO(new C.bQ(r),0)))throw C.t(A.cn("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a1)(w),++n){p=w[n]
J.cGh(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cn("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.b([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ae()
b6=a9.d
b6.iM(4)
b6.d+=4
b6=a9.d
q=b6.iB(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h9()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a1)(w),++n){p=w[n]
J.cGh(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iN.An(b1)}catch(k){return b0}j=A.dd(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uU(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.M9(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eD(1,b5)
b6=new Uint8Array(h*4)
i=new A.uU(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.M9(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eR
else if(b5===2)a5=B.fe
else{if(b5===4)b6=B.ff
else b6=b5===16?B.cQ:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.is(b0,b0,a5,0,B.bR,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.zC(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.zC(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.zC(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.zC(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.zC(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.zC(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.zC(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b3u(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.a_D(b2.Q,B.y2,b5)
b2=b2.ax
if(b2.a!==0)a6.bc_(b2)
return a6},
lu(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.kj(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jA(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jA(s)
if(r==null)continue
if(t==null||u==null){t=r.a1x(r.goc())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a5s}else o=!1
if(o){q=a0.f
r.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
t.mF(r)
u=r
continue}i=t.x
u=A.D8((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a5u){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.GP(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dlB(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a5v&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cDk(u,i[s-2],B.vW,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a5t?B.vW:B.vV
u=A.cDk(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mF(u)}return t},
h2(d,e){return this.lu(0,e,null)},
zC(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.T0[J.K(a0.a,a0.d++)]
m=a0.iB(u)
a0.d=a0.d+(m.c-m.d)
d=m.h9()
t[o]=d
o=1-o
f.akC(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mR(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ahz(k,s)
l=a1.a
l=l==null?null:l.dW(j,q,null)
f.a_o(l==null?new A.fl():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.a_o(a1.jZ(j+g,l),s)}}},
b3u(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.cc(t,0,!1,y.p)
q=C.b([r,r],y.S)
p=C.b([0,0,0,0],y.t)
f=a0.a
o=f.gaa(f)
o.v()
for(n=0,m=0;n<u;++n,m=j){l=B.T0[J.K(d.a,d.d++)]
k=d.iB(t)
d.d=d.d+(k.c-k.d)
f=k.h9()
q[m]=f
j=1-m
g.akC(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mR(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ahz(i,p)
g.a_o(o.gR(o),p)
o.v()}}},
akC(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
default:throw C.t(A.cn("Invalid filter value: "+d.j(0)))}},
qN(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cu()
if(e===16)return d.av()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cn("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.K(v,w)
w=s.c
s.b=D.i.eD(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fV(s.b,x)
s.c=x
return w&t},
ahz(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qN(d,w.c)
return
case 2:e[0]=x.qN(d,w.c)
e[1]=x.qN(d,w.c)
e[2]=x.qN(d,w.c)
return
case 3:e[0]=x.qN(d,w.c)
return
case 4:e[0]=x.qN(d,w.c)
e[1]=x.qN(d,w.c)
return
case 6:e[0]=x.qN(d,w.c)
e[1]=x.qN(d,w.c)
e[2]=x.qN(d,w.c)
e[3]=x.qN(d,w.c)
return}throw C.t(A.cn("Invalid color type: "+v+"."))},
a_o(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hJ(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcf():0)
return}d.k5(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hJ(w,x,v,d.gcf())
return}}d.k5(w,x,v)
return
case 3:d.se4(0,e[0])
return
case 4:d.k5(e[0],e[1],0)
return
case 6:d.hJ(e[0],e[1],e[2],e[3])
return}throw C.t(A.cn("Invalid color type: "+p+"."))}}
A.E0.prototype={
M(){return"PnmFormat."+this.b}}
A.Ku.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.bgT.prototype={
EV(d){var x
this.b=A.dd(d,!1,null,0)
x=this.NJ()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lu(d,e,f){if(this.kj(e)==null)return null
return this.jA(0)},
kj(d){var x,w,v=this
v.b=A.dd(d,!1,null,0)
x=v.NJ()
if(x==="P1"){w=v.a=new A.Ku(B.nI)
w.e=B.a5w}else if(x==="P2"){w=v.a=new A.Ku(B.nI)
w.e=B.a5x}else if(x==="P5"){w=v.a=new A.Ku(B.nI)
w.e=B.B0}else if(x==="P3"){w=v.a=new A.Ku(B.nI)
w.e=B.a5y}else if(x==="P6"){w=v.a=new A.Ku(B.nI)
w.e=B.B1}else return v.b=null
w.a=v.HS()
w=v.a
w.toString
w.b=v.HS()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jA(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a5w){x=q.a
w=A.is(r,r,B.eR,0,B.bR,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();){v=q.gR(q)
if(s.NJ()==="1")v.k5(1,1,1)
else v.k5(0,0,0)}return w}else if(x===B.a5x||x===B.B0){u=s.HS()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.aq2(u),0,B.bR,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();){v=q.gR(q)
t=s.OL(s.a.e,u)
v.k5(t,t,t)}return w}else if(x===B.a5y||x===B.B1){u=s.HS()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.aq2(u),0,B.bR,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();)q.gR(q).k5(s.OL(s.a.e,u),s.OL(s.a.e,u),s.OL(s.a.e,u))
return w}return r},
aq2(d){if(d>255)return B.cQ
if(d>15)return B.aJ
if(d>3)return B.ff
if(d>1)return B.fe
return B.eR},
OL(d,e){if(d===B.B0||d===B.B1)return this.b.cu()
return this.HS()},
HS(){var x,w,v=this.NJ()
if(J.bU(v)===0)return 0
try{x=C.fr(v,null,null)
return x}catch(w){return 0}},
NJ(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.f.fK(x,0)
w=D.p.dg(t.bpi())
if(w.length===0)return""
for(;D.p.cb(w,"#");)w=D.p.dg(this.b.atq(70))
t=y.U
v=C.Z(new C.aH(C.b(w.split(" "),y.T),new A.bgU(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cb(v[u],"#")){D.f.sA(v,u)
break}D.f.H(x,v)
if(x.length===0)return""
return D.f.fK(x,0)}}
A.asU.prototype={}
A.asV.prototype={}
A.xJ.prototype={}
A.asX.prototype={}
A.asY.prototype={}
A.at0.prototype={}
A.at1.prototype={}
A.a2G.prototype={}
A.at_.prototype={}
A.bhE.prototype={
aJt(d){var x,w,v,u,t=this
d.av()
d.av()
d.av()
d.av()
x=D.i.b8(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.av()
v.$flags&2&&C.I(v)
v[w]=u
u=t.f
v=d.av()
u.$flags&2&&C.I(u)
u[w]=v
v=t.r
u=d.av()
v.$flags&2&&C.I(v)
v[w]=u
u=t.w
v=d.av()
u.$flags&2&&C.I(u)
u[w]=v}}}}
A.RF.prototype={
atp(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.av()
switch(h){case 0:g.toString
this.b4B(d,e,f,g)
break
case 1:if(i==null)i=this.b4y(d,f)
g.toString
this.b4A(d,e,f,g,i,j)
break
default:throw C.t(A.cn("Unsupported compression: "+h))}},
bph(d,e,f,g){return this.atp(d,e,f,g,null,null,0)},
b4y(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.av()
return w},
b4B(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.is(x,0,w,255)
return}this.c=d.iL(w).h9()},
b4A(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.is(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iB(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aOS(s,x,v)
v+=e}},
aOS(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.ph()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qB()[0]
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
A.v2.prototype={
M(){return"PsdColorMode."+this.b}}
A.bhG.prototype={
aJu(d){var x,w,v=this
v.as=A.dd(d,!0,null,0)
v.b3Q()
if(v.c!==943870035)return
x=v.as.ae()
v.as.iL(x)
x=v.as.ae()
v.at=v.as.iL(x)
x=v.as.ae()
v.ax=v.as.iL(x)
w=v.as
v.ay=w.iL(w.c-w.d)},
nm(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b4w()
w.b4x()
w.b4z()
w.ay=w.ax=w.at=w.as=null
return!0},
aoy(){if(!this.nm(0))return null
return this.bpW()},
bpW(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.is(e,e,B.aJ,0,B.bR,f.b,e,0,4,e,B.aJ,d,!1)
f.y=d
d.aA(0)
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
m=n==null?e:n.dW(o,r,e)
if(m==null)m=new A.fl()
l=D.k.F(m.gaC(m))
k=D.k.F(m.gaM())
j=D.k.F(m.gaN(m))
i=D.k.F(m.gaL(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dW(n+o,q,e)
if(g==null)g=new A.fl()
f.aL3(D.k.F(g.gaC(g)),D.k.F(g.gaM()),D.k.F(g.gaN(g)),D.k.F(g.gaL(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aL3(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bhH(d,h)
v=A.bhH(e,i)
w=A.bhH(f,j)
x=k
break
case 1818391150:u=A.bhJ(d,h)
v=A.bhJ(e,i)
w=A.bhJ(f,j)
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
case 1935897198:u=A.cAJ(d,h)
v=A.cAJ(e,i)
w=A.cAJ(f,j)
x=k
break
case 1684633120:u=A.bhI(d,h)
v=A.bhI(e,i)
w=A.bhI(f,j)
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
case 1870030194:u=A.cAH(d,h,g,k)
v=A.cAH(e,i,g,k)
w=A.cAH(f,j,g,k)
x=k
break
case 1934387572:u=A.cAK(d,h)
v=A.cAK(e,i)
w=A.cAK(f,j)
x=k
break
case 1749838196:u=A.cAF(d,h)
v=A.cAF(e,i)
w=A.cAF(f,j)
x=k
break
case 1984719220:u=A.cAL(d,h)
v=A.cAL(e,i)
w=A.cAL(f,j)
x=k
break
case 1816947060:u=A.cAG(d,h)
v=A.cAG(e,i)
w=A.cAG(f,j)
x=k
break
case 1884055924:u=A.cAI(d,h)
v=A.cAI(e,i)
w=A.cAI(f,j)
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
case 1936553316:u=A.cAE(d,h)
v=A.cAE(e,i)
w=A.cAE(f,j)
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
n.saC(0,D.k.F(d*t+u*s))
n.saM(D.k.F(e*t+v*s))
n.saN(0,D.k.F(f*t+w*s))
n.saL(0,D.k.F(g*t+x*s))},
b3Q(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ae()
u=v.as.av()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iL(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.av()
v.b=v.as.ae()
v.a=v.as.ae()
v.f=v.as.av()
v.r=B.bkP[v.as.av()]},
b4w(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ae()
v=s.at.av()
x=s.at
u=J.K(x.a,x.d++)
s.at.iM(u)
if((u&1)===0)++s.at.d
u=s.at.ae()
x=s.at
t=x.iB(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.asW())}},
b4x(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ae()
if((x&1)!==0)++x
w=o.ax.iL(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.av()
u=$.pg()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qA()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.asZ(C.O(v,u),C.b([],n),C.b([],s))
q.aJv(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bpb(w,o)
x=o.ax.ae()
p=o.ax.iL(x)
if(x>0){p.av()
p.av()
p.av()
p.av()
p.av()
p.av()
p.cu()}},
b4z(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.av()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.av()}else u=null
r.x=C.b([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.RF(s)
s.atp(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cM0(r.r,r.f,r.a,r.b,r.x)},
gc1(d){return this.a},
gbx(d){return this.b}}
A.asW.prototype={}
A.asZ.prototype={
aJv(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ae(),a0=$.ik()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.m5()
e.a=d[0]
a0[0]=a1.ae()
e.b=d[0]
a0[0]=a1.ae()
e.c=d[0]
a0[0]=a1.ae()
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
x=a1.av()
for(w=0;w<x;++w){d=a1.av()
a0=$.pg()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qA()[0]
a1.ae()
e.as.push(new A.RF(v))}u=a1.ae()
if(u!==943868237)throw C.t(A.cn("Invalid PSD layer signature: "+D.i.iO(u,16)))
e.r=a1.ae()
e.w=a1.cu()
a1.cu()
e.y=a1.cu()
if(a1.cu()!==0)throw C.t(A.cn("Invalid PSD layer data"))
t=a1.ae()
s=a1.iL(t)
if(t>0){t=s.ae()
if(t>0){r=s.iL(t)
d=r.d
r.ae()
r.ae()
r.ae()
r.ae()
r.cu()
r.cu()
if(r.c-d===20)r.d+=2
else{r.cu()
r.cu()
r.ae()
r.ae()
r.ae()
r.ae()}}t=s.ae()
if(t>0)new A.bhE().aJt(s.iL(t))
t=s.cu()
s.iM(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ae()
if(u!==943868237)throw C.t(A.cn("PSD invalid signature for layer additional data: "+D.i.iO(u,16)))
n=s.iM(4)
t=s.ae()
m=s.iB(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d8c(n,m))
if(n==="lrFX"){k=A.cB(o.a(a0.h(0,"lrFX")).b,null,0)
k.av()
j=k.av()
for(i=0;i<j;++i){k.iM(4)
h=k.iM(4)
g=k.ae()
if(h==="dsdw"){f=new A.asV()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.ae()
k.av()
k.av()
k.av()
k.av()
k.av()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.av()
k.av()
k.av()
k.av()
k.av()}else if(h==="isdw"){f=new A.asY()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.ae()
k.av()
k.av()
k.av()
k.av()
k.av()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.av()
k.av()
k.av()
k.av()
k.av()}else if(h==="oglw"){f=new A.at0()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.av()
k.av()
k.av()
k.av()
k.av()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.av()
k.av()
k.av()
k.av()
k.av()}}else if(h==="iglw"){f=new A.asX()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.av()
k.av()
k.av()
k.av()
k.av()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.av()
k.av()
k.av()
k.av()
k.av()}}else if(h==="bevl"){f=new A.asU()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.iM(8)
k.iM(8)
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()
k.av()}}else if(h==="sofi"){f=new A.at1()
p.push(f)
f.a=k.ae()
k.iM(4)
k.av()
k.av()
k.av()
k.av()
k.av()
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.av()
k.av()
k.av()
k.av()
k.av()}else k.d+=g}}}}},
bpb(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bph(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cM0(w,v,u,t,x)}}
A.RG.prototype={}
A.bhF.prototype={
lu(d,e,f){var x,w,v,u=null,t=A.cAD(e)
this.a=t
x=1
if(x===1){t=t.aoy()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.aoy()
if(f==null)continue
if(w==null){f.w=B.alm
w=f}else w.mF(f)}return w},
kj(d){return this.a=A.cAD(d)}}
A.a2I.prototype={}
A.v3.prototype={
aT(d,e){return new A.v3(this.a*e,this.b*e,this.c*e)},
aj(d,e){return new A.v3(this.a+e.a,this.b+e.b,this.c+e.c)},
aG(d,e){return new A.v3(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lR.prototype={
aT(d,e){var x=this
return new A.lR(x.a*e,x.b*e,x.c*e,x.d*e)},
aj(d,e){var x=this
return new A.lR(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aG(d,e){var x=this
return new A.lR(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a2H.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.RH.prototype={
gbx(d){return this.f},
gc1(d){return this.r}}
A.at2.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.ti.prototype={
sJ2(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
Ly(){var x=this.e,w=this.d
if(x)return new A.v3(B.fP[w>>>9],B.fP[w>>>4&31],B.eV[w&15])
else return new A.v3(B.eV[w>>>7&15],B.eV[w>>>3&15],B.th[w&7])},
LA(){var x=this.e,w=this.d
if(x)return new A.lR(B.fP[w>>>9],B.fP[w>>>4&31],B.eV[w&15],255)
else return new A.lR(B.eV[w>>>7&15],B.eV[w>>>3&15],B.th[w&7],B.th[w>>>11&7])},
Lz(){var x=this.r,w=this.f
if(x)return new A.v3(B.fP[w>>>10],B.fP[w>>>5&31],B.fP[w&31])
else return new A.v3(B.eV[w>>>8&15],B.eV[w>>>4&15],B.eV[w&15])},
LB(){var x=this.r,w=this.f
if(x)return new A.lR(B.fP[w>>>10],B.fP[w>>>5&31],B.fP[w&31],255)
else return new A.lR(B.eV[w>>>8&15],B.eV[w>>>4&15],B.eV[w&15],B.th[w>>>12&7])},
Hb(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
tf(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sJ2(x.Hb())
x.d=w>>>1&16383
x.sJ2(x.Hb())
x.e=(w>>>15&1)===1
x.sJ2(x.Hb())
x.f=w>>>16&32767
x.sJ2(x.Hb())
x.r=(w>>>31&1)===1
x.sJ2(x.Hb())}}
A.bhL.prototype={
kj(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aOC(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aOR(d)
if(x!=null){w.a=d
return w.b=x}x=w.aOP(d)
if(x!=null){w.a=d
return w.b=x}return null},
aOR(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ae()!==52)return null
if(v.ae()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.RH(x)
v.ae()
w.b=v.ae()
x[0]=v.cu()
x[1]=v.cu()
x[2]=v.cu()
x[3]=v.cu()
v.ae()
v.ae()
w.f=v.ae()
w.r=v.ae()
v.ae()
v.ae()
v.ae()
v.ae()
w.Q=v.ae()
return w},
aOP(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ae()!==52)return null
x=new A.a2H()
x.b=v.ae()
x.a=v.ae()
v.ae()
x.d=v.ae()
v.ae()
x.f=v.ae()
v.ae()
v.ae()
v.ae()
x.y=v.ae()
w=v.ae()
x.z=w
x.Q=v.ae()
if(w!==559044176)return null
return x},
aOC(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dd(d,!1,r,0)
if(p.ae()!==0)return r
x=new A.at2()
x.b=p.ae()
x.a=p.ae()
p.ae()
p.ae()
p.ae()
p.ae()
p.ae()
p.ae()
p.ae()
w=p.ae()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
while(!0){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.i.ei(64,s)&q)>>>0!==0){u=D.i.ei(16,t)
v=1
break}if((D.i.ei(128,s)&q)>>>0!==0){u=D.i.ei(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jA(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.at2){u=u.a
x=v.b
x=x.gbx(x)
w=v.a
w.toString
return v.Xf(u,x,w)}else if(u instanceof A.a2H){u=v.a
u.toString
return v.aOO(u)}else if(u instanceof A.RH){u=v.a
u.toString
return v.aOQ(u)}return null},
lu(d,e,f){if(this.kj(e)==null)return null
return this.jA(0)},
aOO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.dd(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saC(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saL(0,(q&15)<<4)}return s
case 17:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
o=w.av()
n=(o&1)!==0?255:0
r.saC(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saL(0,n)}return s
case 18:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
r.saC(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saL(0,J.K(w.a,w.d++))}return s
case 19:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
o=w.av()
r.saC(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
o=w.av()
r.saC(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
r.saC(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();)x.gR(x).saC(0,J.K(w.a,w.d++))
return s
case 23:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saC(0,m)
r.saM(m)
r.saN(0,m)
r.saL(0,n)}return s
case 24:return k
case 25:return x.y===0?l.abI(u,t,w.h9()):l.Xf(u,t,w.h9())}return k},
aOQ(d){var x,w,v,u=this
if(!(u.b instanceof A.RH))return null
x=A.dd(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.abI(v.r,v.f,x.h9())
case 3:return u.Xf(v.r,v.f,x.h9())}return null},
abI(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.is(b5,b5,B.aJ,0,B.bR,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pi(D.T.gal(c7),0,null),c0=new A.ti(b9),c1=new A.ti(J.pi(D.T.gal(c7),0,null)),c2=new A.ti(J.pi(D.T.gal(c7),0,null)),c3=new A.ti(J.pi(D.T.gal(c7),0,null)),c4=new A.ti(J.pi(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.As(v,x)<<1>>>0
c0.tf(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.As(l,p)<<1>>>0
c1.tf(0)
c2.b=A.As(k,p)<<1>>>0
c2.tf(0)
c3.b=A.As(l,o)<<1>>>0
c3.tf(0)
c4.b=A.As(k,o)<<1>>>0
c4.tf(0)
j=c1.Ly()
i=B.dK[r][0]
h=c2.Ly()
g=B.dK[r][1]
f=c3.Ly()
e=B.dK[r][2]
d=c4.Ly()
a0=B.dK[r][3]
a1=c1.Lz()
a2=B.dK[r][0]
a3=c2.Lz()
a4=B.dK[r][1]
a5=c3.Lz()
a6=B.dK[r][2]
a7=c4.Lz()
a8=B.dK[r][3]
a9=B.RW[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eV(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Xf(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.is(a4,a4,B.aJ,0,B.bR,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pi(D.T.gal(b6),0,null),a9=new A.ti(a8),b0=new A.ti(J.pi(D.T.gal(b6),0,null)),b1=new A.ti(J.pi(D.T.gal(b6),0,null)),b2=new A.ti(J.pi(D.T.gal(b6),0,null)),b3=new A.ti(J.pi(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.As(v,x)<<1>>>0
a9.tf(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.As(l,p)<<1>>>0
b0.tf(0)
b1.b=A.As(k,p)<<1>>>0
b1.tf(0)
b2.b=A.As(l,o)<<1>>>0
b2.tf(0)
b3.b=A.As(k,o)<<1>>>0
b3.tf(0)
j=b0.LA()
i=B.dK[r][0]
h=b1.LA()
g=B.dK[r][1]
g=new A.lR(j.a*i,j.b*i,j.c*i,j.d*i).aj(0,new A.lR(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.LA()
i=B.dK[r][2]
i=g.aj(0,new A.lR(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.LA()
g=B.dK[r][3]
f=i.aj(0,new A.lR(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.LB()
h=B.dK[r][0]
i=b1.LB()
j=B.dK[r][1]
j=new A.lR(g.a*h,g.b*h,g.c*h,g.d*h).aj(0,new A.lR(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.LB()
h=B.dK[r][2]
h=j.aj(0,new A.lR(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.LB()
j=B.dK[r][3]
e=h.aj(0,new A.lR(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.RW[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.k0(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.awW.prototype={
n_(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cu()
w.b=e.cu()
x=e.cu()
w.c=x<12?B.bdn[x]:B.uT
e.av()
w.e=e.av()
w.f=e.cu()
e.av()
e.av()
w.x=e.av()
w.y=e.av()
w.z=e.cu()
w.Q=e.cu()},
arP(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iA||w===B.iB){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc1(d){return this.x},
gbx(d){return this.y}}
A.oV.prototype={
M(){return"TgaImageType."+this.b}}
A.br2.prototype={
lu(d,e,f){if(this.kj(e)==null)return null
return this.jA(0)},
kj(d){var x,w,v,u,t=this
t.a=new A.awW(B.uT)
x=A.dd(d,!1,null,0)
t.b=x
w=x.iL(18)
t.a.n_(0,w)
x=t.a
if(!x.arP())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iA||u===B.iB)x.as=v.iL(x.e*D.i.Y(x.f,3)).h9()
x=t.a
x.ax=t.b.d
return x},
jA(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a7y)return x.abH()
else if(w===B.a7x||w===B.iB)return x.aOU()
else if(w===B.iA)return x.abH()
return null},
abC(d,e){var x,w,v,u,t,s,r,q=this,p=A.dd(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.av()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rU(s,w)
e.rT(s,v)
e.rS(s,u)
e.rR(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rU(s,w)
e.rT(s,v)
e.rS(s,u)
e.rR(s,t)}}},
aOU(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.is(i,i,B.aJ,0,B.bR,a0,i,0,a1,i,B.aJ,d,h===B.iA||h===B.iB)
h=x.a
if((h==null?i:h.geK())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geK()
d.toString
j.abC(h,d)}w=x.gc1(0)
v=x.gbx(0)-1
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
if(d!=null)d.lO(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.av()
q=n>>>7&248
m=n>>>2&248
l=(n&31)<<3
k=(n&32768)!==0?0:255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.k0(u,v,q,m,l,k)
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
if(d!=null)d.k0(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lO(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.av()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.k0(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.k0(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
abH(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.iA||u===B.iB){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.is(h,h,B.aJ,0,B.bR,t,h,0,s,h,B.aJ,u,x===B.iA||x===B.iB)
x=i.a
u=x.c
if(u===B.iA||u===B.iB){x=x.as
x.toString
u=r.a
u=u==null?h:u.geK()
u.toString
i.abC(x,u)}if(w===8)for(q=r.gbx(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lO(p,q,o);++p}}else if(g)for(q=r.gbx(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.av()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.k0(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbx(0)-1;q>=0;--q){p=0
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
if(g!=null)g.k0(p,q,j,k,l,m);++p}}return r}}
A.bre.prototype={
iK(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cu()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eD(w,v)+(t.b&B.n0[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cu()}x=D.i.eD(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n8(v,u)&B.n0[d])
t.c=u}return w}}
A.awZ.prototype={
j(d){var x=this,w=x.a,v=$.cxo().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
od(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iL(x*(w!==B.ay?B.jk[w.a]:0))
switch(w.a){case 1:return u.e=new A.zM(new Uint8Array(C.cD(v.iL(x).h9())))
case 2:return u.e=new A.Iy(x===0?"":v.iM(x-1))
case 7:return u.e=new A.zM(new Uint8Array(C.cD(v.iL(x).h9())))
case 3:return u.e=A.cJH(v,x)
case 4:return u.e=A.cJC(v,x)
case 5:return u.e=A.cJD(v,x)
case 11:return u.e=A.cJI(v,x)
case 12:return u.e=A.cJB(v,x)
case 6:return u.e=new A.D7(new Int8Array(C.cD(J.cxB(D.T.gal(v.h9()),0,x))))
case 8:return u.e=A.cJG(v,x)
case 9:return u.e=A.cJE(v,x)
case 10:return u.e=A.cJF(v,x)
case 0:return null}}}
A.brg.prototype={
bg8(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b8(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Xd(d,w,f)
w+=x}},
Xd(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wO(10)
u=B.Sm[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rV[(v<<2&12|p.nM(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kE(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kE(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.Nk[p.nM(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.PM[p.wO(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kE(5)
u=B.rV[p.nM(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oH(d,e,f,r)
f+=r
p.kE(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{p.oH(d,e,f,r)
f+=r
p.kE(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.Nc[p.nM(2)]
r=u>>>5&2047
p.oH(d,e,f,r)
f+=r
p.kE(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oH(d,e,f,r)
f+=r
p.kE(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bg9(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b8(x+7,8)
v=C.cc(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.ahw()!==1)throw C.t(A.cn("TIFFFaxDecoder3"))
e.Xd(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.ahw()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.adr(q,p,v)
n=v[0]
m=v[1]
l=B.S7[e.nM(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oH(d,u,r,m-r)}e.kE(7-j)
r=m
q=r}else if(k===1){e.kE(7-j)
i=o+1
h=i+1
if(p){r+=e.Nd()
e.f[o]=r
g=e.Nc()
e.oH(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.Nc()
e.oH(d,u,r,g)
r+=g
e.f[o]=r
r+=e.Nd()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oH(d,u,r,f-r)
e.kE(7-j)}else throw C.t(A.cn("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Xd(d,u,a1)
u+=w}},
bge(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b8(x+7,8)
v=C.cc(2,null,!1,y.s)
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
a2.adr(p,o,v)
m=v[0]
l=v[1]
k=B.S7[a2.nM(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oH(a3,t,q,l-q)}a2.kE(7-i)
q=l
p=q}else if(j===1){a2.kE(7-i)
h=n+1
g=h+1
if(o){q+=a2.Nd()
r[n]=q
f=a2.Nc()
a2.oH(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.Nc()
a2.oH(a3,t,q,f)
q+=f
r[n]=q
q+=a2.Nd()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oH(a3,t,q,e-q)
a2.kE(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nM(3)!==7)throw C.t(A.cn("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nM(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nM(1)===0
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
a2.oH(a3,t,q,1);++q
n=h}}}else throw C.t(A.cn("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
Nd(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wO(10)
u=B.Sm[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rV[(v<<2&12|r.nM(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kE(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kE(10-t)
if((u&1)===0)w=!1}}return x},
Nc(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.Nk[r.nM(4)]
u=v>>>5&2047
if(u===100){v=B.PM[r.wO(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kE(5)
v=B.rV[r.nM(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kE(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{x+=s&2047
r.kE(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.Nc[r.nM(2)]
x+=v>>>5&2047
r.kE(2-(v>>>1&15))}else{x+=u
r.kE(4-(v>>>1&15))}w=!0}}return x},
ahw(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wO(12)!==1)throw C.t(A.cn("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wO(x)!==0)throw C.t(A.cn(u))
if(x<4)if(v.wO(8)!==0)throw C.t(A.cn(u))
for(;w=v.wO(8),w!==1;)if(w!==0)throw C.t(A.cn(u))}if(v.at===0)return 1
else return v.nM(1)},
adr(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oH(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.eD(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.ce(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.eD(1,7-(s&7))
J.ce(d.a,d.d+q,(v|t)>>>0);++s}},
wO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.l_[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.l_[J.K(u,x+j)&255]
else{t=B.l_[J.K(u,x+j)&255]
j=k.r
s=B.l_[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cn("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eD(r&B.n0[q],p)
l=D.i.fV(t&B.zt[n],8-n)
if(o!==0){l=D.i.eD(l,o)|D.i.fV(s&B.zt[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nM(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.l_[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.l_[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cn("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fV(s&B.n0[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eD(s&B.n0[r],-p)|D.i.fV(t&B.zt[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kE(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.ax_.prototype={
aJF(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cB(d,g,0),e=d.av()
for(x=h.a,w=0;w<e;++w){v=d.av()
u=d.av()
t=B.Qu[u]
s=B.jk[u]
r=d.ae()
if(r*s>4)q=d.ae()
else{q=d.d
d.d=q+4}p=new A.awZ(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.od(0)
o=o==null?g:o.F(0)
h.b=o==null?0:o}else if(v===257){o=p.od(0)
o=o==null?g:o.F(0)
h.c=o==null?0:o}else if(v===262){n=p.od(0)
m=n==null?g:n.F(0)
if(m==null)m=17
if(m<17)h.d=B.bbf[m]
else h.d=B.Cw}else if(v===259){o=p.od(0)
o=o==null?g:o.F(0)
h.e=o==null?0:o}else if(v===258){o=p.od(0)
o=o==null?g:o.F(0)
h.f=o==null?0:o}else if(v===277){o=p.od(0)
o=o==null?g:o.F(0)
h.r=o==null?0:o}else if(v===317){o=p.od(0)
o=o==null?g:o.F(0)
h.z=o==null?0:o}else if(v===339){o=p.od(0)
n=o==null?g:o.F(0)
h.w=B.bcj[n==null?0:n]}else if(v===320){n=p.od(0)
if(n!=null){o=J.cZq(D.T.gal(n.rD()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Cx)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.Cv)h.y=!0
if(x.aE(0,324)){h.ax=h.CU(322)
h.ay=h.CU(323)
h.ch=h.OK(324)
h.CW=h.OK(325)}else{h.ax=h.OJ(322,h.b)
if(!x.aE(0,278))h.ay=h.OJ(323,h.c)
else{i=h.CU(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.OK(273)
h.CW=h.OK(279)}o=h.b
l=h.ax
h.cx=D.i.fT(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fT(l+o-1,o)
h.dx=h.OJ(266,1)
h.dy=h.CU(292)
h.fr=h.CU(293)
h.CU(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Cu
else if(x===4&&h.r===1)h.x=B.c_R
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.c_S
else if(x===2)h.x=B.c_T
else h.x=B.uW}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a7A
else if(x===4)h.x=B.c_V
else h.x=B.uW}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c_U
break
case 4:if(h.f===1&&h.r===1)h.x=B.Cu
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a7A
else{if(x.aE(0,530)){n=x.h(0,530).od(0)
h.Q=n.F(0)
x=h.as=n.iN(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uW
else if(h.f===8&&h.r===3)h.x=B.c_W}break
default:if(D.i.ah(h.f,8)===0)h.x=B.uW
break}},
h2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o8,a0=e===B.bV
e=g.f
if(e===1)x=B.eR
else if(e===2)x=B.fe
else{if(e===4)e=B.ff
else if(d&&e===16)e=B.hj
else if(d&&e===32)e=B.hY
else if(d&&e===64)e=B.j_
else if(a0&&e===8)e=B.j0
else if(a0&&e===16)e=B.j1
else if(a0&&e===32)e=B.j2
else if(e===16)e=B.cQ
else e=e===32?B.hZ:B.aJ
x=e}w=g.go!=null&&g.d===B.Cx
v=w?3:g.r
e=g.b
u=A.is(f,f,x,0,B.bR,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geK()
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
e.oo(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aOV(a2,u,h,j);++h;++i}++j}return u},
aOV(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Cu){a8.aOF(b0,b1,b2,b3)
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
else if(u===5){w=A.dd(new Uint8Array(p),!1,a9,0)
v=A.cKz()
try{J.cZu(v,A.cB(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.ce(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dd(new Uint8Array(p),!1,a9,0)
a8.abG(b0,p,w.a)}else if(u===32946)w=A.dd(B.iN.An(b0.FF(0,0,x)),!1,a9,0)
else if(u===8)w=A.dd(B.iN.An(b0.FF(0,0,x)),!1,a9,0)
else if(u===6){a8.aZj(new A.Qt().h2(0,y.D.a(b0.FF(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cn("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.o8){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.FZ()[0]}else if(u===64)d=w.TR()
else if(u===16){u=w.av()
r=$.iq
d=(r!=null?r:A.jd())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lO(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qB()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qA()[0]}else d=w.av()
else if(r===32)if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.m5()[0]}else d=w.ae()
else d=0
if(a8.d===B.Cv){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lO(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qB()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qB()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qA()[0]}else a1=w.av()
if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qA()[0]}else a2=w.av()}else if(u===32){if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.m5()[0]}else a1=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.m5()[0]}else a2=w.ae()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eV(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o8){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FZ()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.TR()
else if(u===16){u=w.av()
r=$.iq
a3=(r!=null?r:A.jd())[u]
u=w.av()
r=$.iq
a4=(r!=null?r:A.jd())[u]
u=w.av()
r=$.iq
a5=(r!=null?r:A.jd())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eV(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qB()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qB()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qB()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qA()[0]}else a3=w.av()
if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qA()[0]}else a4=w.av()
if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qA()[0]}else a5=w.av()}else if(r===32){if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m5()[0]}else a3=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m5()[0]}else a4=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m5()[0]}else a5=w.ae()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eV(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o8){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FZ()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]
r[0]=w.ae()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.TR()
else if(u===16){u=w.av()
r=$.iq
a3=(r!=null?r:A.jd())[u]
u=w.av()
r=$.iq
a4=(r!=null?r:A.jd())[u]
u=w.av()
r=$.iq
a5=(r!=null?r:A.jd())[u]
u=w.av()
r=$.iq
a6=(r!=null?r:A.jd())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k0(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qB()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qB()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qB()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qB()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qA()[0]}else a3=w.av()
if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qA()[0]}else a4=w.av()
if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qA()[0]}else a5=w.av()
if(a8.w===B.bV){u=w.av()
r=$.pg()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qA()[0]}else a6=w.av()}else if(r===32){if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m5()[0]}else a3=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m5()[0]}else a4=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m5()[0]}else a5=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.m5()[0]}else a6=w.ae()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a7B){a7=A.cRA(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k0(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cn("Unsupported bitsPerSample: "+u))},
aZj(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dW(v,x,null)
if(u==null)u=new A.fl()
e.um(v+f,w,u)}},
aOF(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.ah(a2,8)===0?D.i.b8(a2,8)*u:(D.i.b8(a2,8)+1)*u
x=A.dd(new Uint8Array(a2*u),!1,a1,0)
a0.abG(a3,q,x.a)}else if(r===5){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
A.cKz().aox(0,A.cB(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.ce(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cBn(a0.dx,a0.ax,a0.ay).bg8(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cBn(a0.dx,a0.ax,a0.ay).bg9(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cBn(a0.dx,a0.ax,a0.ay).bge(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dd(B.iN.An(a3.FF(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dd(B.iN.An(a3.FF(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cn("Unsupported Compression Type: "+r))
k=new A.bre(x)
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
a2=k.iK(1)
u=a4.a
if(a2===0){if(u!=null)u.eV(e,g,i,0,0)}else if(u!=null)u.eV(e,g,h,0,0)}k.c=0}},
abG(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e5(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.ph()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qB()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
OJ(d,e){var x=this.a
if(!x.aE(0,d))return e
x=x.h(0,d).od(0)
x=x==null?null:x.F(0)
return x==null?0:x},
CU(d){return this.OJ(d,0)},
OK(d){var x,w=this.a
if(!w.aE(0,d))return null
x=w.h(0,d)
w=x.od(0)
w.toString
return C.zZ(x.c,w.gvS(w),!0,y.p)}}
A.LW.prototype={
M(){return"TiffFormat."+this.b}}
A.lg.prototype={
M(){return"TiffPhotometricType."+this.b}}
A.tz.prototype={
M(){return"TiffImageType."+this.b}}
A.brh.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.b8V.prototype={
aox(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bU(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cn("Invalid LZW Data"))
r.afd()
r.d=r.c=0
v=r.Y2()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.afd()
v=r.Y2()
r.as=0
if(v===257)break
J.ce(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.adJ(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.ce(r.r,r.w++,w[s])
r.a97(u,w[r.as-1])}else{r.adJ(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.ce(r.r,r.w++,w[s])
J.ce(r.r,r.w++,w[r.as-1])
r.a97(u,w[r.as-1])}u=v}v=r.Y2()}},
a97(d,e){var x,w=this,v=w.y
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
adJ(d){var x,w,v,u,t,s,r=this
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
Y2(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fV(t.c,s)&B.aUL[w-9]},
afd(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.ct.is(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.brf.prototype={
kj(d){var x=this,w=A.dd(d,!1,null,0)
x.c=w
w=x.ZR(w)
x.a=w
if(w!=null)x.b=A.cz1(A.dd(d,!1,null,0))
return x.a},
jA(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.h2(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lu(d,e,f){var x=this,w=A.dd(e,!1,null,0)
x.c=w
w=x.ZR(w)
x.a=w
if(w==null)return null
return x.jA(0)},
ZR(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.brh(n),l=d.av()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.av()
m.d=v
if(v!==42)return o
u=d.ae()
t=A.cB(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.ax_(C.O(v,s),B.Cw,B.a7z,B.c_X)
r.aJF(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ae()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bsx.prototype={
Jk(){var x,w=this.a,v=w.qo()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qo()!==2752925)return!1
x=this.b
x.a=w.av()
x.b=w.av()
return!0},
nm(d){var x,w,v,u=this,t=null
if(!u.aSs())return t
x=u.b
w=x.a
u.d=A.is(t,t,B.aJ,0,B.bR,x.b,t,0,4,t,B.aJ,w,!1)
u.aYB()
if(!u.b2B())return t
x=x.w
if(x.length!==0){v=A.dd(new C.bQ(x),!1,t,0)
x=u.d
x.toString
x.e=A.cz1(v)}return u.d},
aSs(){var x,w,v,u,t=this
if(!t.Jk())return!1
t.fr=A.dbR()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.axE(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cO6(x.iB(u))
t.c=u
x.d+=v.d
u.fF(1)
t.c.fF(1)
t.b2K(t.x,t.fr)
t.b2A()
if(!t.b2G(x))return!1
t.b2I()
t.c.fF(1)
t.b2H()
return!0},
b2K(d,e){var x,w,v,u=this,t=u.c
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
b2A(){var x,w,v,u=this,t=u.w,s=u.c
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
u.bB=s
return!0},
b2G(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ei(1,p.fF(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.Mq(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a65(d.z7(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cO6(d.z7(q-w,d.d-d.b+w))
return w<q},
b2I(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fF(7)
w=i.c.fF(1)!==0?i.c.FY(4):0
v=i.c.fF(1)!==0?i.c.FY(4):0
u=i.c.fF(1)!==0?i.c.FY(4):0
t=i.c.fF(1)!==0?i.c.FY(4):0
s=i.c.fF(1)!==0?i.c.FY(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.zc[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.ze[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.zc[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.ze[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.zc[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.ze[j]}},
b2H(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hY(B.bis[x][w][v][u])!==0?r.c.fF(8):B.aUb[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fF(1)!==0
r.fx=t
if(t)r.fy=r.c.fF(8)},
b3F(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bB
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
aYB(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ad=j
x=J.kj(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.M9(),new A.M9()],j)
m.D=x
j=m.at
j.toString
x=J.kj(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.axF(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bB
t.toString
s=B.yr[t]
r=s*u
q=(s/2|0)*j
m.p1=A.dd(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.dd(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.dd(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.dd(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.dd(new Uint8Array(p),!1,l,0)
m.ry=A.dd(new Uint8Array(p),!1,l,0)
k=m.bB
k.toString
o=B.yr[k]
if(k===2)m.ch=m.ay=0
else{k=m.y
k===$&&C.a()
k=D.i.b8(k-o,16)
m.ay=k
j=m.Q
j.toString
j=D.i.b8(j-o,16)
m.ch=j
if(k<0)m.ay=0
if(j<0)m.ch=0}k=m.as
k.toString
k=D.i.b8(k+15+o,16)
m.cx=k
j=m.z
j===$&&C.a()
j=D.i.b8(j+15+o,16)
m.CW=j
u=m.at
u.toString
if(j>u)m.CW=u
j=m.ax
j.toString
if(k>j)m.cx=j
n=u+1
x=J.kj(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.axC()
m.k3=x
k=m.at
k.toString
x=J.kj(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.axD(j,new Uint8Array(16))}m.bO=x
k=m.at
k.toString
m.k4=C.cc(k,l,!1,y.B)
m.b3F()
A.dbi()
m.e=new A.bsy()
return!0},
b2B(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
t=j.bO
t===$&&C.a()
p=t[u]
if(w.b){u=j.c
u===$&&C.a()
u=u.hY(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hY(o.a[1]):2+t.hY(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hY(t)!==0}else n=!1
j.b2F()
if(!n)n=j.b2J(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bB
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
D.T.is(x,0,4,0)
j.y1=0
j.b4O()
u=j.bB
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aRr(k))return!1
u=++j.y2}return!0},
b4O(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.dd(a5,!1,a3,40)
w=A.dd(a2.ok,!1,a3,584)
v=A.dd(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bO
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.qh(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qh(q,4,w,t)
v.qh(q,4,v,t)}}else{for(r=0;r<16;++r)J.ce(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.ce(w.a,w.d+t,129)
J.ce(v.a,v.d+t,129)}if(a5){J.ce(v.a,v.d+-33,129)
J.ce(w.a,w.d+-33,129)
J.ce(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.y4(-32,16,p.a)
w.y4(-32,8,p.b)
v.y4(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.w2(t,q,q+21,127)
q=w.a
t=w.d+-33
J.w2(q,t,t+9,127)
t=v.a
q=v.d+-33
J.w2(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cB(x,a3,-16)
l=m.Ld()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.w2(q,k,k+4,t)}else m.y4(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.Ub[i])
B.beh[t[i]].$1(h)
n.toString
q=i*16
a2.aca(n,new A.mR(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cO9(u,a4,s.c[0])
t.toString
B.bkj[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.Ub[i])
n.toString
t=i*16
a2.aca(n,new A.mR(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cO9(u,a4,s.d)
q.toString
B.Qm[q].$1(w)
B.Qm[q].$1(v)
q=Math.min(384,384)
g=new A.mR(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.u9(g,w)
k.u9(A.cB(g,a3,16),A.cB(w,a3,4))
f=A.cB(g,a3,32)
e=A.cB(w,a3,128)
k.u9(f,e)
k.u9(A.cB(f,a3,16),A.cB(e,a3,4))}else{k===$&&C.a()
k.aun(g,w)}}d=new A.mR(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.u9(d,v)
q.u9(A.cB(d,a3,16),A.cB(v,a3,4))
t=A.cB(d,a3,32)
k=A.cB(v,a3,128)
q.u9(t,k)
q.u9(A.cB(t,a3,16),A.cB(k,a3,4))}else{q===$&&C.a()
q.aun(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dX(p.a,0,16,x.h9(),480)
D.T.dX(p.b,0,8,w.h9(),224)
D.T.dX(p.c,0,8,v.h9(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.qh(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.qh(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.qh(a1+r*t,8,v,k)}++u}},
aca(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.br3(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.kg(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.kg(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.kg(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.kg(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bsA(f,0,w+u,s,t)
A.bsA(f,1,w+v,s,t)
A.bsA(f,2,w-v,s,t)
A.bsA(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.Lh(e,f)
break
default:break}},
aPW(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cB(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bB===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a7q(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aCm(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a7r(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aCn(w,k,u)}}else{t=m.R8
x=m.p2
x===$&&C.a()
s=d*8
r=A.cB(x,l,s)
x=m.p3
x===$&&C.a()
q=A.cB(x,l,s)
p=j.d
if(d>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Cz(w,1,k,16,s,v,p)
t.toString
x.Cz(r,1,t,8,s,v,p)
x.Cz(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bj3(w,k,u,v,p)
t.toString
o=A.cB(r,l,4)
n=A.cB(q,l,4)
x.Cy(o,1,t,8,u,v,p)
x.Cy(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Cz(w,k,1,16,s,v,p)
t.toString
x.Cz(r,t,1,8,s,v,p)
x.Cz(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.brm(w,k,u,v,p)
t.toString
x=4*t
o=A.cB(r,l,x)
n=A.cB(q,l,x)
j.Cy(o,t,1,8,u,v,p)
j.Cy(n,t,1,8,u,v,p)}}},
aRd(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aPW(x,w.y2);++x}},
aRr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bB
e.toString
x=B.yr[e]
e=g.p4
e.toString
w=x*e
e=g.R8
e.toString
v=(x/2|0)*e
e=g.p1
e===$&&C.a()
u=-w
t=A.cB(e,f,u)
e=g.p2
e===$&&C.a()
s=-v
r=A.cB(e,f,s)
e=g.p3
e===$&&C.a()
q=A.cB(e,f,s)
p=g.y2
e=g.cx
e.toString
o=p*16
n=(p+1)*16
if(d)g.aRd()
if(p!==0){o-=x
g.to=A.cB(t,f,0)
g.x1=A.cB(r,f,0)
g.x2=A.cB(q,f,0)}else{g.to=A.cB(g.p1,f,0)
g.x1=A.cB(g.p2,f,0)
g.x2=A.cB(g.p3,f,0)}e=p<e-1
if(e)n-=x
m=g.as
m.toString
if(n>m)n=m
g.xr=null
if(g.ad!=null&&o<n){m=g.xr=g.aOY(o,n-o)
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
g.b3T(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.qh(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.qh(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.qh(s,v,q,8*m)}return!0},
b3T(d,e,f,g){if(f<=0||g<=0)return!1
this.aQI(e,f,g)
this.aQH(e,f,g)
return!0},
WP(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
PR(d,e,f,g){var x=19077*d
g.m(0,0,this.WP(x+26149*f+-3644112))
g.m(0,1,this.WP(x-6419*e-13320*f+2229552))
g.m(0,2,this.WP(x+33050*e+-4527440))},
PA(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bsK(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.PR(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.PR(w,a4&255,a4>>>16,b2)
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
j=A.cB(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.ce(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.ce(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.ce(j.a,j.d+2,h)
J.ce(j.a,j.d+3,255)
n=J.K(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cB(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.ce(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.ce(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.ce(i.a,i.d+2,h)
J.ce(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.K(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cB(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.ce(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.ce(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.ce(k.a,k.d+2,h)
J.ce(k.a,k.d+3,255)
w=J.K(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cB(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.ce(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.ce(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.ce(j.a,j.d+2,h)
J.ce(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cB(b1,e,o)
f.PR(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cB(b2,e,o)
f.PR(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aQH(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cB(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.K(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dW(s,u,null);(q==null?new A.fl():q).saL(0,r)}x.d=x.d+o.a}},
aQI(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dd(J.dV(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cB(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cB(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cB(h,k,0)
u=d+f
t=D.i.Y(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cB(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cB(j,k,0)
if(d===0){l.PA(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.PA(j,x,r,q,w,v,A.cB(i,k,-s),i,e)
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
l.PA(A.cB(x,k,-n),x,r,q,w,v,A.cB(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.y4(0,e,x)
l.rx.y4(0,t,w)
l.ry.y4(0,t,v);--p}else if((u&1)===0)l.PA(x,k,w,v,w,v,A.cB(i,k,s),k,e)
return p},
aOY(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.ad
w=new A.btr(x,m,l)
v=x.cu()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge5())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.axX(B.oc,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.axA(x,s)
s=r.d=J.dV(D.ct.gal(s),0,null)
q=x.cu()
s.$flags&2&&C.I(s)
s[0]=q
q=x.cu()
s.$flags&2&&C.I(s)
s[1]=q
q=x.cu()
s.$flags&2&&C.I(s)
s[2]=q
q=x.cu()
s.$flags&2&&C.I(s)
s[3]=q
q=x.cu()
s.$flags&2&&C.I(s)
s[4]=q
q=x.cu()
s.$flags&2&&C.I(s)
s[5]=q
q=x.cu()
s.$flags&2&&C.I(s)
s[6]=q
x=x.cu()
s.$flags&2&&C.I(s)
s[7]=x
u=new A.anJ(r,t,n,u)
u.db=m
w.x=u
u.GU(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a8g&&n.aZ3()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pi(D.T.gal(x),0,null)}else{w.y=!1
w.x.a9j()}}else w.r=1
o.a9=w}n=o.a9
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.Jj(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.dd(n,!1,null,d*m)},
b2J(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bO
a3===$&&C.a()
w=a3[a1.y1]
v=A.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bmn(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Y_(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b9t(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.ce(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Y_(a5,o,i+(m&1),x.a,n,v)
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
for(g=0;g<2;++g){r=a1.Y_(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.K(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.ei(h,4*a0))>>>0
e=(e|D.i.ei(m<<4>>>0,a0))>>>0
f=(f|D.i.ei(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
b9t(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.ce(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.ce(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.ce(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.ce(e.a,e.d+(p+48),u)
p+=64}},
aSx(d,e){var x,w,v,u,t,s
if(d.hY(e[3])===0)x=d.hY(e[4])===0?2:3+d.hY(e[5])
else if(d.hY(e[6])===0)x=d.hY(e[7])===0?5+d.hY(159):7+2*d.hY(165)+d.hY(145)
else{w=d.hY(e[8])
v=2*w+d.hY(e[9+w])
u=B.b4s[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hY(u[s])
x+=3+D.i.ei(8,v)}return x},
Y_(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hY(p[0])===0)return h
for(;d.hY(p[1])===0;){++h
p=e[B.SX[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.SX[x]].a
if(d.hY(p[2])===0){p=w[1]
v=1}else{v=this.aSx(d,p)
p=w[2]}u=B.bd1[h]
t=d.b
t===$&&C.a()
s=d.a9G(D.i.Y(t,1))
t=d.b
r=B.Se[t]
d.b=B.Sa[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.ce(i.a,i.d+u,t*q)}return 16},
b2F(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bO
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hY(145)===0
x.b=n
if(!n){if(o.c.hY(156)!==0)w=o.c.hY(128)!==0?1:3
else w=o.c.hY(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.T.is(l,m,m+4,w)
D.T.is(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bde[l[j]][w]
q=B.R_[o.c.hY(r[0])]
for(;q>0;)q=B.R_[2*q+o.c.hY(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.T.dX(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hY(142)===0)n=0
else if(o.c.hY(114)===0)n=2
else n=o.c.hY(183)!==0?1:3
x.d=n}}
A.a65.prototype={
fF(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eD(this.hY(128),w))>>>0
return x},
FY(d){var x=this.fF(d)
return this.fF(1)===1?-x:x},
hY(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a9G(D.i.Y(v*d,8))
if(w.b<=126)w.b7f()
return x},
a9G(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.cu()
r=s.c
r===$&&C.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.cu()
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
if(D.i.n8(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eD(w,t)
return 1}else{s.b=d
return 0}},
b7f(){var x,w=this,v=w.b
v===$&&C.a()
x=B.Se[v]
w.b=B.Sa[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bsy.prototype={
a7r(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.agf(w,e,f))this.Nl(w,e)}},
a7q(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.agf(w,1,f))this.Nl(w,1)}},
aCn(d,e,f){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a7r(v,e,f)}},
aCm(d,e,f){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a7q(w,e,f)}},
brm(d,e,f,g,h){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Cy(v,e,1,16,f,g,h)}},
bj3(d,e,f,g,h){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Cy(w,1,e,16,f,g,h)}},
Cz(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cB(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.agg(h,e,a0,a1))if(this.aeQ(h,e,a2))this.Nl(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cx7()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qz()[255+s+i]
J.ce(h.a,h.d+x,m)
m=$.qz()[255+r+j]
J.ce(h.a,h.d+w,m)
m=$.qz()[255+q+k]
J.ce(h.a,h.d+v,m)
m=$.qz()[255+p-k]
J.ce(h.a,h.d,m)
m=$.qz()[255+o-j]
J.ce(h.a,h.d+e,m)
m=$.qz()[255+n-i]
J.ce(h.a,h.d+u,m)}h.d+=f}},
Cy(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cB(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.agg(k,e,h,i))if(this.aeQ(k,e,j))this.Nl(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cx8()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qz()[255+u+l]
J.ce(k.a,k.d+x,o)
o=$.qz()[255+t+m]
J.ce(k.a,k.d+w,o)
o=$.qz()[255+s-n]
J.ce(k.a,k.d,o)
o=$.qz()[255+r-l]
J.ce(k.a,k.d+e,o)}k.d+=f}},
Nl(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cx7()[1020+x-t],r=$.cx8(),q=r[112+D.i.kg(D.i.Y(s+4,3),32)],p=r[112+D.i.kg(D.i.Y(s+3,3),32)]
d.m(0,w,$.qz()[255+v+p])
d.m(0,0,$.qz()[255+u-q])},
aeQ(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aRy()
return t[255+x-w]>f||t[255+u-v]>f},
agf(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aRy()[255+w-v]+$.cx6()[255+x-u]<=f},
agg(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aRy(),o=255+v
if(2*p[255+u-t]+$.cx6()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
u9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.ES(e,l,0,0,t+n)
A.ES(e,l,1,0,s+o)
A.ES(e,l,2,0,s-o)
A.ES(e,l,3,0,t-n);++w
l+=32}},
br3(d,e,f,g){this.u9(e,f)
if(g)this.u9(A.cB(e,null,16),A.cB(f,null,4))},
Lh(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.ES(e,0,w,x,v)},
aun(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.Lh(d,e)
if(J.K(d.a,d.d+16)!==0)x.Lh(A.cB(d,w,16),A.cB(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.Lh(A.cB(d,w,32),A.cB(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.Lh(A.cB(d,w,48),A.cB(e,w,132))}}
A.bsD.prototype={}
A.bsH.prototype={}
A.bsJ.prototype={}
A.a64.prototype={}
A.bsI.prototype={}
A.bsz.prototype={}
A.M9.prototype={}
A.axC.prototype={}
A.axE.prototype={}
A.axD.prototype={}
A.axF.prototype={}
A.a66.prototype={
Jk(){var x,w=this.b
if(w.iK(8)!==47)return!1
x=this.c
x.f=B.v5
x.a=w.iK(14)+1
x.b=w.iK(14)+1
x.d=w.iK(1)!==0
if(w.iK(3)!==0)return!1
return!0},
nm(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.Jk())return r
x=s.c
s.GU(x.a,x.b,!0)
s.a9j()
w=x.a
s.d=A.is(r,r,B.aJ,0,B.bR,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Xc(w,v,u,u,s.gb3J()))return r
x=x.w
if(x.length!==0){t=A.dd(new C.bQ(x),!1,r,0)
x=s.d
x.toString
x.e=A.cz1(t)}return s.d},
a9j(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dV(D.ct.gal(x),0,null)
w.cx=v
return!0},
b4G(d){var x,w,v,u=this,t=u.b,s=t.iK(2),r=u.ay,q=D.i.ei(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.axB(B.a8f)
u.ax.push(x)
r=B.bjD[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iK(3)+2
x.e=t
x.d=u.GU(A.ET(x.b,t),A.ET(x.c,x.e),!1)
break
case 3:w=t.iK(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.ET(x.b,v)
x.e=v
x.d=u.GU(w,1,!1)
u.aQZ(w,x)
break
case 2:break
default:throw C.t(A.cn("Invalid WebP transform type: "+s))}return!0},
GU(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iK(1)!==0;){t=C.b([u,v],w)
if(!p.b4G(t))throw C.t(A.cn("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iK(1)!==0){s=x.iK(4)
if(!(s>=1&&s<=11))throw C.t(A.cn("Invalid Color Cache"))}else s=0
if(!p.b4u(u,v,s,f))throw C.t(A.cn("Invalid Huffman Codes"))
if(s>0){x=D.i.ei(1,s)
p.r=x
p.w=new A.bsE(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.ET(u,r)
p.x=r===0?4294967295:D.i.ei(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Xc(q,u,v,v,null))throw C.t(A.cn("Failed to decode image data."))
p.e=0
return q},
Xc(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fT(a1,a9),a3=D.i.ah(a1,a9),a4=a0.adj(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.He(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zM()
r=a4.a
o=r[0].yd(u)
n=0
if(o<256){m=r[1].yd(u)
if(u.a>=32)u.zM()
l=A.cTI(r[2].yd(u),o,m,r[3].yd(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fV(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.ND(o-256)
g=r[4].yd(u)
if(u.a>=32)u.zM()
f=a0.aha(a9,a0.ND(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.He(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fV(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fV(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.I(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.I(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fV(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aZ3(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aR4(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a9s(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.dd(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.K(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aOB(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fT(n,d),l=D.i.ah(n,d),k=o.adj(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.He(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zM()
x=k.a
v=x[0].yd(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.XF(m)
l=0}}else if(v<280){u=o.ND(v-256)
t=x[4].yd(n)
if(n.a>=32)n.zM()
s=o.aha(d,o.ND(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.XF(m)}if(j<h&&(l&g)>>>0!==0){w=o.He(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.XF(m)
o.e=j
return!0},
XF(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dd(t,!1,null,r*w)
u.ax[0].bdz(w,w+s,x,v)}u.f=d},
b3K(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a9s(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.k0(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a9s(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.ct.dX(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bl6(q,p,x,w,x,o)}},
b4u(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iK(1)!==0){x=l.b.iK(3)+2
w=A.ET(d,x)
v=A.ET(e,x)
u=w*v
t=l.GU(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kj(k,y.f)
for(p=0;p<k;++p)q[p]=A.d3Z()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b8T[n]
if(n===0&&o)m+=D.i.ei(1,f)
if(!l.b4s(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b4s(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iK(1)!==0){x=y.t
w=C.b([0,0],x)
v=C.b([0,0],x)
u=C.b([0,0],x)
t=o.iK(1)+1
w[0]=o.iK(o.iK(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iK(8)
v[1]=1
u[1]=x}s=e.bcO(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iK(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bcq[p]]=o.iK(3)
s=this.b4t(r,d,u)
if(s)s=e.an0(u,d)}return s},
b4t(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cJs()
if(!j.an0(d,19))return!1
x=this.b
if(x.iK(1)!==0){w=2+x.iK(2+2*x.iK(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zM()
r=j.yd(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aIn[p]
n=B.aO2[p]
m=x.iK(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
ND(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ei(2+(d&1),x)+this.b.iK(x)+1},
aha(d,e){var x,w
if(e>120)return e-120
else{x=B.b9f[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aQZ(d,e){var x,w,v,u,t,s,r=D.i.ei(1,D.i.ii(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dV(D.ct.gal(p),0,null)
w=J.dV(D.ct.gal(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
He(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
adj(d,e){var x=this,w=x.He(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.anJ.prototype={
bih(d){return this.aR4(d)}}
A.axA.prototype={
at5(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fV(x[0],v)+((x[1]&B.zu[v])>>>0)*(B.zu[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fV(x[1],v-32)}return w},
iK(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.at5()
x=B.zu[d]
w.a+=d
w.zM()
return(v&x)>>>0}else throw C.t(A.cn("Not enough data in input."))},
zM(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bsE.prototype={}
A.Ma.prototype={
M(){return"VP8LImageTransformType."+this.b}}
A.axB.prototype={
bl6(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.bbN(h,i,i+(e-d)*s)
break
case 0:t.boN(d,e,h,i)
if(e!==t.c){x=i-s
D.ct.dX(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bdA(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.ET(s,t.e)
u=i+w*s-v
D.ct.dX(h,u,u+v,f,i)
t.anD(d,e,f,u,h,i)}else t.anD(d,e,f,g,h,i)
break}},
bdz(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ii(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ei(1,r)-1
w=D.i.ei(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.ce(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.ce(g.a,g.d,r>>>8&255);++g.d}},
anD(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ii(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ei(1,p)-1
w=D.i.ei(1,o)-1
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
bdA(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ei(1,e)-1,a0=A.ET(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.ph()
o.$flags&2&&C.I(o)
o[0]=p
p=$.qB()
n=p[0]
o[0]=q
m=p[0]
l=$.aRB()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cxa()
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
boN(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bsF(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bsF(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ei(1,w)-1
u=A.ET(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bsF(f,g,f[g-n])
r=t+1
q=$.cO8[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cO8[o.d[r]>>>8&15]
r=p}w=g+x
A.bsF(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
bbN(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.btr.prototype={
ge5(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
Jj(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge5())return!1
x=B.bku[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dX(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aOB(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Xc(s,t.a,t.b,w,u.gbif())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aPo(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aPo(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a6f.prototype={
aJI(d,e){var x=this,w=d.cu()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.anK.prototype={}
A.amX.prototype={
a0q(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.is(w.a,0,128,255)
return!0},
an0(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a0q(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Wj(w,0,0)}u=new Int32Array(e)
if(!s.aYd(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Wj(v,u[v],t))return!1}return s.f===s.e},
bcO(d,e,f,g,h){var x,w,v,u=this
if(!u.a0q(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Wj(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
yd(d){var x,w,v=this,u=d.at5(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.agj(x))
d.a=t
return v.d[x<<1>>>0]},
Wj(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.aih(e,f)
for(w=D.i.eD(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eD(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.aih(D.i.n8(e,f-7),7)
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
o+=t[s]+(D.i.n8(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.b08(o))l.b09(o,0)
else if(l.agj(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
aih(d,e){return D.i.fV((B.Uk[d&15]<<4|B.Uk[D.i.Y(d,4)])>>>0,8-e)},
b09(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
agj(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
b08(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aYd(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.a_n.prototype={
h(d,e){return this.a[e]}}
A.Tx.prototype={
M(){return"WebPFormat."+this.b}}
A.axX.prototype={
gc1(d){return this.a},
gbx(d){return this.b}}
A.anL.prototype={}
A.axW.prototype={
EV(d){var x=A.dd(d,!1,null,0)
this.b=x
if(!this.adf(x))return!1
return!0},
kj(d){var x,w=this,v=null,u=A.dd(d,!1,v,0)
w.b=u
if(!w.adf(u))return v
u=new A.anL(B.oc,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.am0(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cBG(x,u).Jk())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cBE(x,u).Jk())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cn("Unknown format for WebP"))}},
jA(d){var x,w,v,u,t=this,s=t.b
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
return t.abD(s.z7(x,w),d)}w=x.f
if(w===B.v5){u=s.z7(x.ch,x.ay)
s=t.a
s.toString
return A.cBG(u,s).nm(0)}else if(w===B.D5){u=s.z7(x.ch,x.ay)
s=t.a
s.toString
return A.cBE(u,s).nm(0)}return null},
lu(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.kj(e)==null)return o
x=p.a.e
if(!x)return p.jA(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jA(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.goc()
q=t.a
q=q==null?o:q.gdw()
if(q==null)q=B.aJ
v=A.is(o,o,q,t.y,B.bR,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.D8(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mJ(0,o)}}A.cDk(w,t,B.vW,o,o,f.a,f.b,o,o,o,o)
v.mF(w)}return v},
abD(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.anL(B.oc,t)
if(!this.am0(d,s))return u
if(s.f===B.oc)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.abD(d.z7(t,x),e)}else{v=d.z7(s.ch,s.ay)
t=s.f
if(t===B.v5)return A.cBG(v,s).nm(0)
else if(t===B.D5)return A.cBE(v,s).nm(0)}return u},
adf(d){if(d.iM(4)!=="RIFF")return!1
d.ae()
if(d.iM(4)!=="WEBP")return!1
return!0},
am0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iM(4)
u=d.ae()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aT2(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.D5
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.v5
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ao(s)
o=p.gA(s)
p=p.gA(s)
s=new A.mR(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c2F
n=d.ae()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.GP(s)
d.av()
break
case"ANMF":if(!this.aS_(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iB(u)
d.d=d.d+(m.c-m.d)
m.h9()
break
case"EXIF":e.toString
e.w=d.iM(u)
break
case"XMP ":e.toString
d.iM(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.oc},
aT2(d,e){var x,w,v,u,t=d.cu()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.qo()!==0)return!1
v=d.qo()
u=d.qo()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aS_(d,e,f){var x,w=d.qo(),v=d.qo()
d.qo()
d.qo()
x=new A.anK(w*2,v*2,d.qo())
x.aJI(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b5B.prototype={
M(){return"IccProfileCompression."+this.b}}
A.a_D.prototype={
bdJ(){var x,w=this
if(w.b===B.y2)return w.c
x=B.wj.apt(w.c,null)
w.c=x
w.b=B.y2
return x}}
A.am5.prototype={
M(){return"FrameType."+this.b}}
A.ny.prototype={
gjd(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aJa(d,e,f,g){var x,w,v,u=this,t=d.gdw(),s=d.goc(),r=d.a
u.abm(g,e,t,s,r==null?null:r.geK())
t=d.b
if(t!=null)u.b=C.jl(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jl(t,s,s)}u.gjd().push(u)
if(!f){x=d.gjd().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mF(A.PX((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aJ8(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jl(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jl(s,x,x)}t.gjd().push(t)
if(!e&&d.gjd().length>1){w=d.gjd().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mF(A.D8((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aJ9(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gjd().push(i)
if(a6>4)throw C.t(A.cn("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wp
else if(a6===4)a7=E.wo
else{x=a6===1?E.EY:E.EX
a7=x}if(a6===1)a7=E.EY
else if(a6===2)a7=E.EX
else if(a6===3){if(a7!==E.wp&&a7!==E.EW)a7=E.wp}else if(a6===4)if(a7!==E.ET&&a7!==E.wo&&a7!==E.EU&&a7!==E.EV)a7=E.wo
i.af_(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.il(x.gal(x))
v=J.dV(e,f,null)
if(h===B.eR)b0=D.k.ht(b2*a6/8)
else if(h===B.fe){x=D.k.ht(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.ff)x=D.k.ht(x/2)
else{u=E.bEF.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpe()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hq(w,r,o,C.axi(v,q,q+s))}if(a6===3&&a7===E.EW)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaC(n)
n.saC(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.EU)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
n.saC(0,n.gaL(n))
n.saM(k)
n.saN(0,l)
n.saL(0,m)}else if(x&&a7===E.EV)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
n.saC(0,n.gaL(n))
n.saM(m)
n.saN(0,l)
n.saL(0,k)}else if(x&&a7===E.ET)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaL(n)
n.saC(0,k)
n.saM(l)
n.saN(0,m)
n.saL(0,j)}}},
mF(d){var x=this
if(d==null)d=A.D8(x,!0,!0)
d.z=x.gjd().length
if(D.f.gaI(x.gjd())!==d)x.gjd().push(d)
return d},
Do(){return this.mF(null)},
af_(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Zn(f)
x=!1
if(j==null)if(l)x=w.gdw()===B.eR||w.gdw()===B.fe||w.gdw()===B.ff||w.gdw()===B.aJ||w.gdw()===B.cQ
w.abm(d,e,g,i,x?w.aO6(g,k,i):j)},
abm(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ht(d*g/8)
w=new A.Q1($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/8)
w=new A.Q1($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ht(d*(g<<1>>>0)/8)
w=new A.Q3($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/4)
w=new A.Q3($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ht(d*1.5):D.k.ht(d/2)
w=new A.Q5($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/2)
w=new A.Q5($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cJK(d,e,g)
else v.a=new A.Q6(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Q2(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Q2(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d4z(d,e,g)
break
case 6:v.a=new A.a_M(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.a_K(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.a_L(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d4x(d,e,g)
break
case 10:v.a=A.d4y(d,e,g)
break
case 11:v.a=new A.a_J(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gc1(0)+", "+x.gbx(0)+", "+x.gdw().b+", "+x.goc()+")"},
gc1(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbx(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdw(){var x=this.a
x=x==null?null:x.gdw()
return x==null?B.aJ:x},
gtA(){var x=this.e
return x==null?this.e=new A.Pm(C.O(y.N,y.P)):x},
aBe(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gaa(d){var x=this.a
return x.gaa(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h9(){var x=this.a
x=x==null?null:J.il(x.gal(x))
return x==null?J.il(this.gal(0)):x},
goc(){var x=this.a
x=x==null?null:x.geK()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gp5(){var x=this.a
return(x==null?null:x.geK())!=null},
glZ(){var x=this.a
x=x==null?null:x.glZ()
return x==null?0:x},
arm(d,e){return d>=0&&e>=0&&d<this.gc1(0)&&e<this.gbx(0)},
n4(d,e,f,g){var x=this.a
x=x==null?null:x.n4(d,e,f,g)
if(x==null)x=new A.zb(new Uint8Array(0))
return x},
dW(d,e,f){var x=this.a
x=x==null?null:x.dW(d,e,f)
return x==null?new A.fl():x},
n6(d,e){return this.dW(d,e,null)},
jZ(d,e){if(d<0||d>=this.gc1(0)||e<0||e>=this.gbx(0))return new A.fl()
return this.dW(d,e,null)},
aA4(d,e,f){switch(f.a){case 0:return this.jZ(D.k.F(d),D.k.F(e))
case 1:case 3:return this.aA5(d,e)
case 2:return this.aA3(d,e)}},
aA5(d,e){var x,w,v,u,t,s,r=this,q=D.k.F(d),p=q-(d>=0?0:1),o=p+1
q=D.k.F(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b6p(d-p,e-x)
v=r.jZ(p,x)
u=w>=r.gbx(0)?v:r.jZ(p,w)
t=o>=r.gc1(0)?v:r.jZ(o,x)
s=o>=r.gc1(0)||w>=r.gbx(0)?v:r.jZ(o,w)
return r.n4(q.$4(v.gaC(v),t.gaC(t),u.gaC(u),s.gaC(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)))},
aA3(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.F(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.F(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b6o()
r=c4.jZ(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jZ(c7,w)
n=q?r:c4.jZ(c6,w)
m=w<0
l=m||c8>=c4.gc1(0)?r:c4.jZ(c8,w)
k=c9>=c4.gc1(0)||m?r:c4.jZ(c9,w)
j=c5.$5(t,o.gaC(o),n.gaC(n),l.gaC(l),k.gaC(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaL(o),n.gaL(n),l.gaL(l),k.gaL(k))
f=q?r:c4.jZ(c7,x)
e=c8>=c4.gc1(0)?r:c4.jZ(c8,x)
d=c9>=c4.gc1(0)?r:c4.jZ(c9,x)
a0=c5.$5(t,f.gaC(f),r.gaC(r),e.gaC(e),d.gaC(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaL(f),r.gaL(r),e.gaL(e),d.gaL(d))
a4=!p||v>=c4.gbx(0)?r:c4.jZ(c7,v)
a5=v>=c4.gbx(0)?r:c4.jZ(c6,v)
a6=c8>=c4.gc1(0)||v>=c4.gbx(0)?r:c4.jZ(c8,v)
a7=c9>=c4.gc1(0)||v>=c4.gbx(0)?r:c4.jZ(c9,v)
a8=c5.$5(t,a4.gaC(a4),a5.gaC(a5),a6.gaC(a6),a7.gaC(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaL(a4),a5.gaL(a5),a6.gaL(a6),a7.gaL(a7))
b2=!p||u>=c4.gbx(0)?r:c4.jZ(c7,u)
b3=u>=c4.gbx(0)?r:c4.jZ(c6,u)
b4=c8>=c4.gc1(0)||u>=c4.gbx(0)?r:c4.jZ(c8,u)
b5=c9>=c4.gc1(0)||u>=c4.gbx(0)?r:c4.jZ(c9,u)
b6=c5.$5(t,b2.gaC(b2),b3.gaC(b3),b4.gaC(b4),b5.gaC(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaL(b2),b3.gaL(b3),b4.gaL(b4),b5.gaL(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n4(D.k.F(c0),D.k.F(c1),D.k.F(c2),D.k.F(c3))},
um(d,e,f){var x
if(y.C.b(f))if(f.geO(f).geK()!=null)if(this.gp5()){x=this.a
if(x!=null)x.eV(d,e,f.ge4(f),0,0)
return}x=this.a
if(x!=null)x.k0(d,e,f.gaC(f),f.gaM(),f.gaN(f),f.gaL(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mJ(d,e){var x=this.a
return x==null?null:x.mJ(0,e)},
aA(d){return this.mJ(0,null)},
a1z(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdw()
if(a6==null)a6=a2.goc()
x=B.a0F.h(0,a4)
w=!1
if(a4===a2.gdw())if(a6===a2.goc()){v=a2.a
w=(v==null?a3:v.geK())==null}if(w)return A.D8(a2,!1,!1)
for(w=a2.gjd(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a1)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Zn(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.a_D(l,k,new Uint8Array(m.subarray(0,C.vP(0,a3,m.length))))}l=q.w
k=q.r
j=A.is(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.jl(p,u,u):a3
if(s!=null)s.mF(j)
else s=j
p=j.a
i=p==null?a3:p.geK()
p=j.a
p=p==null?a3:p.geK()
h=p==null?a3:p.gdw()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dW(0,0,a3)
if(f==null)f=new A.fl()
for(p=j.a,p=p.gaa(p),e=a3,d=0;p.v();){a0=p.gR(p)
a1=A.cTI(D.k.eH(f.ghT()*255),D.k.eH(f.ghI()*255),D.k.eH(f.ghQ()*255),0)
if(g.aE(0,a1)){o=g.h(0,a1)
o.toString
a0.se4(0,o)}else{g.m(0,a1,d)
a0.se4(0,d)
e=A.qx(f,x,h,a6,e)
i.oo(d,e.gaC(e),e.gaM(),e.gaN(e));++d}f.v()}}else{f=p==null?a3:p.dW(0,0,a3)
if(f==null)f=new A.fl()
for(p=j.a,p=p.gaa(p);p.v();){A.qx(f,x,a3,a3,p.gR(p))
f.v()}}if(a5)break}s.toString
return s},
mK(d){return this.a1z(d,!1,null)},
a1x(d){return this.a1z(null,!1,d)},
bc_(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dj(d,d.r,d.e,C.F(d).i("dj<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aO6(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cQ?w:256
return new A.uU(new Uint8Array(x*f),x,f)
case 4:x=d===B.cQ?w:256
return new A.arT(new Uint16Array(x*f),x,f)
case 5:x=d===B.cQ?w:256
return new A.a1W(new Uint32Array(x*f),x,f)
case 6:x=d===B.cQ?w:256
return new A.arR(new Int8Array(x*f),x,f)
case 7:x=d===B.cQ?w:256
return new A.arP(new Int16Array(x*f),x,f)
case 8:x=d===B.cQ?w:256
return new A.arQ(new Int32Array(x*f),x,f)
case 9:x=d===B.cQ?w:256
return new A.arM(new Uint16Array(x*f),x,f)
case 10:x=d===B.cQ?w:256
return new A.arN(new Float32Array(x*f),x,f)
case 11:x=d===B.cQ?w:256
return new A.arO(new Float64Array(x*f),x,f)}}}
A.mN.prototype={
geK(){return null}}
A.Q_.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cD(w))
return new A.Q_(w,x.a,x.b,x.c)},
gdw(){return B.hj},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gpe(){return this.a*this.c*2},
gaa(d){return A.cAo(this)},
ol(d,e,f,g,h){return A.uZ(A.cAo(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gqd(){return!0},
n4(d,e,f,g){var x=new Uint16Array(4),w=new A.On(x)
x[0]=A.hr(d)
x[1]=A.hr(e)
x[2]=A.hr(f)
x[3]=A.hr(g)
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kd)||f.d!==this)f=A.cAo(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=A.hr(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hr(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hr(g)
if(x>2)v[w+2]=A.hr(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hr(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hr(g)
if(x>2){v[w+2]=A.hr(h)
if(x>3)v[w+3]=A.hr(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.Q0.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cD(w))
return new A.Q0(w,x.a,x.b,x.c)},
gdw(){return B.hY},
gal(d){return D.hr.gal(this.d)},
glZ(){return 32},
gaa(d){return A.cAp(this)},
ol(d,e,f,g,h){return A.uZ(A.cAp(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gpe(){return this.a*this.c*4},
gqd(){return!0},
n4(d,e,f,g){var x=new Float32Array(4),w=new A.Oo(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ke)||f.d!==this)f=A.cAp(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.a_J.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cD(w))
return new A.a_J(w,x.a,x.b,x.c)},
gdw(){return B.j_},
gal(d){return D.hs.gal(this.d)},
gA(d){return this.d.byteLength},
glZ(){return 64},
gaa(d){return A.cAq(this)},
ol(d,e,f,g,h){return A.uZ(A.cAq(this),e,f,g,h)},
gcf(){return 1},
gpe(){return this.a*this.c*8},
gqd(){return!0},
n4(d,e,f,g){var x=new Float64Array(4),w=new A.Op(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kf)||f.d!==this)f=A.cAq(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.a_K.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cD(w))
return new A.a_K(w,x.a,x.b,x.c)},
gdw(){return B.j1},
gal(d){return D.jx.gal(this.d)},
gaa(d){return A.cAr(this)},
ol(d,e,f,g,h){return A.uZ(A.cAr(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 32767},
gqd(){return!0},
glZ(){return 16},
gpe(){return this.a*this.c*2},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int16Array(4),s=new A.Oq(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kg)||f.d!==this)f=A.cAr(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.a_L.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cD(w))
return new A.a_L(w,x.a,x.b,x.c)},
gdw(){return B.j2},
gal(d){return D.df.gal(this.d)},
glZ(){return 32},
gpe(){return this.a*this.c*4},
gaa(d){return A.cAs(this)},
ol(d,e,f,g,h){return A.uZ(A.cAs(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 2147483647},
gqd(){return!0},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int32Array(4),s=new A.Or(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kh)||f.d!==this)f=A.cAs(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.a_M.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cD(w))
return new A.a_M(w,x.a,x.b,x.c)},
gdw(){return B.j0},
gal(d){return D.jy.gal(this.d)},
gpe(){return this.a*this.c},
gaa(d){return A.cAt(this)},
ol(d,e,f,g,h){return A.uZ(A.cAt(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 127},
gqd(){return!0},
glZ(){return 8},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int8Array(4),s=new A.Os(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ki)||f.d!==this)f=A.cAt(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.Q1.prototype={
brU(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pP(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cD(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q1(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.eR},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gqd(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glZ(){return 1},
gaa(d){return A.a2l(this)},
ol(d,e,f,g,h){return A.uZ(A.a2l(this),e,f,g,h)},
n4(d,e,f,g){var x=new A.Ou(4,0)
x.hJ(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kj)||f.f!==this)f=A.a2l(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2l(w):x).h1(0,d,e)
w.r.k7(0,f)},
eV(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2l(w):x).h1(0,d,e)
w.r.k5(f,g,h)},
k0(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2l(w):x).h1(0,d,e)
w.r.hJ(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
gpe(){return this.e},
geK(){return this.f}}
A.Q2.prototype={
pP(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cD(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Q2(v,x,w.a,w.b,w.c)},
gdw(){return B.cQ},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
gpe(){return this.a*this.c*2},
gaa(d){return A.cAu(this)},
ol(d,e,f,g,h){return A.uZ(A.cAu(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqd(){return!0},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint16Array(4),s=new A.Ov(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kk)||f.d!==this)f=A.cAu(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
geK(){return this.e}}
A.Q3.prototype={
brV(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pP(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cD(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q3(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fe},
glZ(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
gaa(d){return A.a2m(this)},
ol(d,e,f,g,h){return A.uZ(A.a2m(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gqd(){return!1},
n4(d,e,f,g){var x=new A.Ow(4,0)
x.hJ(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kl)||f.f!==this)f=A.a2m(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2m(w):x).h1(0,d,e)
w.r.k8(0,f)},
eV(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2m(w):x).h1(0,d,e)
w.r.k5(f,g,h)},
k0(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2m(w):x).h1(0,d,e)
w.r.hJ(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
gpe(){return this.e},
geK(){return this.f}}
A.Q4.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cD(w))
return new A.Q4(w,x.a,x.b,x.c)},
gdw(){return B.hZ},
gal(d){return D.ct.gal(this.d)},
gpe(){return this.a*this.c*4},
glZ(){return 32},
gcf(){return 4294967295},
gaa(d){return A.cAv(this)},
ol(d,e,f,g,h){return A.uZ(A.cAv(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqd(){return!0},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint32Array(4),s=new A.Ox(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Km)||f.d!==this)f=A.cAv(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.Q5.prototype={
brW(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pP(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cD(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q5(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.ff},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
gaa(d){return A.a2n(this)},
ol(d,e,f,g,h){return A.uZ(A.a2n(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gqd(){return!1},
glZ(){return 4},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new A.Oy(4,new Uint8Array(2))
t.hJ(x,w,v,u)
x=t
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kn)||f.e!==this)f=A.a2n(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2n(w):x).h1(0,d,e)
w.r.k9(0,f)},
eV(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2n(w):x).h1(0,d,e)
w.r.k5(f,g,h)},
k0(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2n(w):x).h1(0,d,e)
w.r.hJ(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
gpe(){return this.e},
geK(){return this.f}}
A.Q6.prototype={
pP(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cD(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Q6(v,x,w.a,w.b,w.c)},
gdw(){return B.aJ},
gal(d){return D.T.gal(this.d)},
gpe(){return this.a*this.c},
glZ(){return 8},
gaa(d){return A.bgw(this)},
ol(d,e,f,g,h){return A.uZ(A.bgw(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gqd(){return!1},
n4(d,e,f,g){var x=A.d0q(D.k.F(D.k.ap(d,0,255)),D.k.F(D.k.ap(e,0,255)),D.k.F(D.k.ap(f,0,255)),D.k.F(D.k.ap(g,0,255)))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ko)||f.d!==this)f=A.bgw(this)
f.h1(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eV(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k0(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qx(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.ap(C.ca(k.gaC(k)),0,255)
j=m.d
D.T.is(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.ap(C.ca(k.gaC(k)),0,255)
w=j?0:D.i.ap(C.ca(k.gaM()),0,255)
v=J.cG3(D.T.gal(m.d),0,null)
D.dx.is(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.ap(C.ca(k.gaC(k)),0,255)
w=j?0:D.i.ap(C.ca(k.gaM()),0,255)
u=j?0:D.i.ap(C.ca(k.gaN(k)),0,255)
t=j?0:D.i.ap(C.ca(k.gaL(k)),0,255)
s=J.pi(D.T.gal(m.d),0,null)
D.ct.is(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.ap(C.ca(k.gaC(k)),0,255)
w=j?0:D.i.ap(C.ca(k.gaM()),0,255)
u=j?0:D.i.ap(C.ca(k.gaN(k)),0,255)
for(r=A.bgw(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.F(D.i.ap(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geK(){return this.e}}
A.anM.prototype={
M(){return"Interpolation."+this.b}}
A.bfq.prototype={}
A.arM.prototype={
ea(d){return new A.arM(new Uint16Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.hj},
gcf(){return 1},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hr(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hr(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hr(f)
if(v>2)x[d+2]=A.hr(g)}},
oj(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
mr(d){var x=this.c[d*this.b],w=$.iq
return(w!=null?w:A.jd())[x]},
mp(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.iq
return(x!=null?x:A.jd())[w]},
mo(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.iq
return(x!=null?x:A.jd())[w]},
nB(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.iq
return(x!=null?x:A.jd())[w]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.arN.prototype={
ea(d){return new A.arN(new Float32Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.hr.gal(this.c)},
gdw(){return B.hY},
gcf(){return 1},
ex(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oo(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.arO.prototype={
ea(d){return new A.arO(new Float64Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.hs.gal(this.c)},
gdw(){return B.j_},
gcf(){return 1},
ex(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oo(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.arP.prototype={
ea(d){return new A.arP(new Int16Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.jx.gal(this.c)},
gdw(){return B.j1},
gcf(){return 32767},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.arQ.prototype={
ea(d){return new A.arQ(new Int32Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.df.gal(this.c)},
gdw(){return B.j2},
gcf(){return 2147483647},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.arR.prototype={
ea(d){return new A.arR(new Int8Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.jy.gal(this.c)},
gdw(){return B.j0},
gcf(){return 127},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.arT.prototype={
ea(d){return new A.arT(new Uint16Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.cQ},
gcf(){return 65535},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.a1W.prototype={
ea(d){return new A.a1W(new Uint32Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.ct.gal(this.c)},
gdw(){return B.hZ},
gcf(){return 4294967295},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.uU.prototype={
ea(d){return A.cLo(this)},
gal(d){return D.T.gal(this.c)},
gdw(){return B.aJ},
gcf(){return 255},
ex(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
M9(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.F(f)
if(v>2){x[d+2]=D.i.F(g)
if(v>3)x[d+3]=D.i.F(h)}}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
mp(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
mo(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nB(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rU(d,e){return this.ex(0,d,0,e)},
rT(d,e){return this.ex(0,d,1,e)},
rS(d,e){return this.ex(0,d,2,e)},
rR(d,e){return this.ex(0,d,3,e)}}
A.Kd.prototype={
ea(d){var x=this
return new A.Kd(x.a,x.b,x.c,x.d)},
gdw(){return B.hj},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hr(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hr(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hr(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hr(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.iq
w=(x!=null?x:A.jd())[w]}else w=0
return w},
saL(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.hr(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghT(){return this.gaC(0)/1},
shT(d){this.saC(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghQ(){return this.gaN(0)/1},
shQ(d){this.saN(0,d)},
gi_(){return this.gaL(0)/1},
si_(d){this.saL(0,d)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
if(x.d.c>0){x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
k5(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hr(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hr(e)
if(t>2)u[v.c+2]=A.hr(f)}}},
hJ(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hr(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hr(e)
if(t>2){u[v.c+2]=A.hr(f)
if(t>3)u[v.c+3]=A.hr(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kd){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Ke.prototype={
ea(d){var x=this
return new A.Ke(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gdw(){return B.hY},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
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
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x]=e}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+2]=e}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saL(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghT(){return this.gaC(0)/1},
shT(d){this.saC(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghQ(){return this.gaN(0)/1},
shQ(d){this.saN(0,d)},
gi_(){return this.gaL(0)/1},
si_(d){this.saL(0,d)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hJ(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ke){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Kf.prototype={
ea(d){var x=this
return new A.Kf(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gdw(){return B.j_},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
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
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x]=e}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+2]=e}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghT(){return this.gaC(0)/1},
shT(d){this.saC(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghQ(){return this.gaN(0)/1},
shQ(d){this.saN(0,d)},
gi_(){return this.gaL(0)/1},
si_(d){this.saL(0,d)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hJ(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kf){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Kg.prototype={
ea(d){var x=this
return new A.Kg(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 32767},
gdw(){return B.j1},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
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
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghT(){return this.gaC(0)/32767},
shT(d){this.saC(0,d*32767)},
ghI(){return this.gaM()/32767},
shI(d){this.saM(d*32767)},
ghQ(){return this.gaN(0)/32767},
shQ(d){this.saN(0,d*32767)},
gi_(){return this.gaL(0)/32767},
si_(d){this.saL(0,d*32767)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hJ(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kg){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Kh.prototype={
ea(d){var x=this
return new A.Kh(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 2147483647},
gdw(){return B.j2},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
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
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghT(){return this.gaC(0)/2147483647},
shT(d){this.saC(0,d*2147483647)},
ghI(){return this.gaM()/2147483647},
shI(d){this.saM(d*2147483647)},
ghQ(){return this.gaN(0)/2147483647},
shQ(d){this.saN(0,d*2147483647)},
gi_(){return this.gaL(0)/2147483647},
si_(d){this.saL(0,d*2147483647)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hJ(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kh){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Ki.prototype={
ea(d){var x=this
return new A.Ki(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 127},
gdw(){return B.j0},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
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
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghT(){return this.gaC(0)/127},
shT(d){this.saC(0,d*127)},
ghI(){return this.gaM()/127},
shI(d){this.saM(d*127)},
ghQ(){return this.gaN(0)/127},
shQ(d){this.saN(0,d*127)},
gi_(){return this.gaL(0)/127},
si_(d){this.saL(0,d*127)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hJ(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ki){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.bgv.prototype={
v(){var x=this,w=x.a
if(w.gib(w)+1>x.d){w.h1(0,x.b,w.gix(w)+1)
return w.gix(w)<=x.e}return w.v()},
gR(d){return this.a}}
A.Kj.prototype={
ea(d){var x=this
return new A.Kj(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gcf(){return this.f.gcf()},
gdw(){return B.eR},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.f
w=f*x.e
v.e=w
x=e*x.c
v.c=w+D.i.Y(x,3)
v.d=x&7},
gR(d){return this},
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
Zv(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fV(x[w],v)&1},
oz(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Zv(0,d):0
else x=w.oj(0,this.Zv(0,0),d)
return x},
k7(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ap(D.k.F(e),0,1)
s=B.baL[w]
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oz(e)},
m(d,e,f){return this.k7(e,f)},
ge4(d){return this.Zv(0,0)},
se4(d,e){this.k7(0,e)},
gaC(d){return this.oz(0)},
saC(d,e){this.k7(0,e)},
gaM(){return this.oz(1)},
saM(d){this.k7(1,d)},
gaN(d){return this.oz(2)},
saN(d,e){this.k7(2,e)},
gaL(d){return this.oz(3)},
saL(d,e){this.k7(3,e)},
ghT(){return this.oz(0)/this.f.gcf()},
shT(d){this.k7(0,d*this.f.gcf())},
ghI(){return this.oz(1)/this.f.gcf()},
shI(d){this.k7(1,d*this.f.gcf())},
ghQ(){return this.oz(2)/this.f.gcf()},
shQ(d){this.k7(2,d*this.f.gcf())},
gi_(){return this.oz(3)/this.f.gcf()},
si_(d){this.k7(3,d*this.f.gcf())},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.k7(0,e.gaC(e))
x.k7(1,e.gaM())
x.k7(2,e.gaN(e))
x.k7(3,e.gaL(e))},
k5(d,e,f){var x=this,w=x.f.c
if(w>0){x.k7(0,d)
if(w>1){x.k7(1,e)
if(w>2)x.k7(2,f)}}},
hJ(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k7(0,d)
if(w>1){x.k7(1,e)
if(w>2){x.k7(2,f)
if(w>3)x.k7(3,g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kj){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oz(0)!==x.h(e,0))return!1
if(v>1){if(u.oz(1)!==x.h(e,1))return!1
if(v>2){if(u.oz(2)!==x.h(e,2))return!1
if(v>3)if(u.oz(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.f}}
A.Kk.prototype={
ea(d){var x=this
return new A.Kk(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gcf(){return this.d.gcf()},
gdw(){return B.cQ},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
bY(d,e){var x=this.d,w=x.e
if(w!=null)x=w.oj(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bY(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mr(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mp(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mo(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nB(x.d[this.c])
return x},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghT(){return this.gaC(0)/this.d.gcf()},
shT(d){this.saC(0,d*this.d.gcf())},
ghI(){return this.gaM()/this.d.gcf()},
shI(d){this.saM(d*this.d.gcf())},
ghQ(){return this.gaN(0)/this.d.gcf()},
shQ(d){this.saN(0,d*this.d.gcf())},
gi_(){return this.gaL(0)/this.d.gcf()},
si_(d){this.saL(0,d*this.d.gcf())},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hJ(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kk){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.bY(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bY(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bY(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bY(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Kl.prototype={
ea(d){var x=this
return new A.Kl(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gcf(){return this.f.gcf()},
gdw(){return B.fe},
gamX(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gamX()
w=f*u.f.e
u.e=w
v=e*x
u.c=w+D.i.Y(v,3)
u.d=v&7},
gR(d){return this},
v(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0;++x.c
x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gamX()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Zw(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fV(x[w],v)&3},
oA(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Zw(0,d):0
else x=w.oj(0,this.Zw(0,0),d)
return x},
k8(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ap(D.k.F(e),0,3)
s=B.aFR[D.i.Y(w,1)]
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oA(e)},
m(d,e,f){return this.k8(e,f)},
ge4(d){return this.Zw(0,0)},
se4(d,e){this.k8(0,e)},
gaC(d){return this.oA(0)},
saC(d,e){this.k8(0,e)},
gaM(){return this.oA(1)},
saM(d){this.k8(1,d)},
gaN(d){return this.oA(2)},
saN(d,e){this.k8(2,e)},
gaL(d){return this.oA(3)},
saL(d,e){this.k8(3,e)},
ghT(){return this.oA(0)/this.f.gcf()},
shT(d){this.k8(0,d*this.f.gcf())},
ghI(){return this.oA(1)/this.f.gcf()},
shI(d){this.k8(1,d*this.f.gcf())},
ghQ(){return this.oA(2)/this.f.gcf()},
shQ(d){this.k8(2,d*this.f.gcf())},
gi_(){return this.oA(3)/this.f.gcf()},
si_(d){this.k8(3,d*this.f.gcf())},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.k8(0,e.gaC(e))
x.k8(1,e.gaM())
x.k8(2,e.gaN(e))
x.k8(3,e.gaL(e))},
k5(d,e,f){var x=this,w=x.f.c
if(w>0){x.k8(0,d)
if(w>1){x.k8(1,e)
if(w>2)x.k8(2,f)}}},
hJ(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k8(0,d)
if(w>1){x.k8(1,e)
if(w>2){x.k8(2,f)
if(w>3)x.k8(3,g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kl){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oA(0)!==x.h(e,0))return!1
if(v>1){if(u.oA(1)!==x.h(e,1))return!1
if(v>2){if(u.oA(2)!==x.h(e,2))return!1
if(v>3)if(u.oA(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.f}}
A.Km.prototype={
ea(d){var x=this
return new A.Km(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 4294967295},
gdw(){return B.hZ},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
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
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghT(){return this.gaC(0)/4294967295},
shT(d){this.saC(0,d*4294967295)},
ghI(){return this.gaM()/4294967295},
shI(d){this.saM(d*4294967295)},
ghQ(){return this.gaN(0)/4294967295},
shQ(d){this.saN(0,d*4294967295)},
gi_(){return this.gaL(0)/4294967295},
si_(d){this.saL(0,d*4294967295)},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hJ(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Km){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.Kn.prototype={
ea(d){var x=this
return new A.Kn(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.e.f},
gcf(){return this.e.gcf()},
gdw(){return B.ff},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v,u=this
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
gR(d){return this},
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
Zx(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fV(x[w],v)&15},
oB(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Zx(0,d):0
else x=w.oj(0,this.Zx(0,0),d)
return x},
k9(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ap(D.k.F(e),0,15)
s=w===4?15:240
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oB(e)},
m(d,e,f){return this.k9(e,f)},
ge4(d){return this.Zx(0,0)},
se4(d,e){this.k9(0,e)},
gaC(d){return this.oB(0)},
saC(d,e){this.k9(0,e)},
gaM(){return this.oB(1)},
saM(d){this.k9(1,d)},
gaN(d){return this.oB(2)},
saN(d,e){this.k9(2,e)},
gaL(d){return this.oB(3)},
saL(d,e){this.k9(3,e)},
ghT(){return this.oB(0)/this.e.gcf()},
shT(d){this.k9(0,d*this.e.gcf())},
ghI(){return this.oB(1)/this.e.gcf()},
shI(d){this.k9(1,d*this.e.gcf())},
ghQ(){return this.oB(2)/this.e.gcf()},
shQ(d){this.k9(2,d*this.e.gcf())},
gi_(){return this.oB(3)/this.e.gcf()},
si_(d){this.k9(3,d*this.e.gcf())},
gjg(){return A.k9(this)},
eo(d,e){var x=this
x.k9(0,e.gaC(e))
x.k9(1,e.gaM())
x.k9(2,e.gaN(e))
x.k9(3,e.gaL(e))},
k5(d,e,f){var x=this,w=x.e.c
if(w>0){x.k9(0,d)
if(w>1){x.k9(1,e)
if(w>2)x.k9(2,f)}}},
hJ(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k9(0,d)
if(w>1){x.k9(1,e)
if(w>2){x.k9(2,f)
if(w>3)x.k9(3,g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kn){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){v=u.e.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oB(0)!==x.h(e,0))return!1
if(v>1){if(u.oB(1)!==x.h(e,1))return!1
if(v>2){if(u.oB(2)!==x.h(e,2))return!1
if(v>3)if(u.oB(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.e}}
A.Ko.prototype={
ea(d){var x=this
return new A.Ko(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gcf(){return this.d.gcf()},
gdw(){return B.aJ},
gib(d){return this.a},
gix(d){return this.b},
h1(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gR(d){return this},
v(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
bY(d,e){var x=this.d,w=x.e
if(w!=null)x=w.oj(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bY(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(D.k.ap(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge4(d){return this.d.d[this.c]},
se4(d,e){var x=this.d.d,w=this.c,v=D.k.F(D.k.ap(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mr(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(D.k.ap(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mp(w.d[x.c])
return w},
saM(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.ap(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.F(D.k.ap(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaN(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.mo(w.d[x.c])
return w},
saN(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.ap(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.F(D.k.ap(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaL(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nB(w.d[x.c])
return w},
saL(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.ap(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.F(D.k.ap(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghT(){return this.gaC(0)/this.d.gcf()},
shT(d){this.saC(0,d*this.d.gcf())},
ghI(){return this.gaM()/this.d.gcf()},
shI(d){this.saM(d*this.d.gcf())},
ghQ(){return this.gaN(0)/this.d.gcf()},
shQ(d){this.saN(0,d*this.d.gcf())},
gi_(){return this.gaL(0)/this.d.gcf()},
si_(d){this.saL(0,d*this.d.gcf())},
gjg(){return this.d.c===2?this.gaC(0):A.k9(this)},
eo(d,e){var x=this
if(x.d.e!=null)x.se4(0,e.ge4(e))
else{x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
k5(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hJ(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ko){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.bY(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bY(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bY(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bY(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geO(d){return this.d}}
A.fl.prototype={
ea(d){return new A.fl()},
geO(d){return $.cVz()},
gib(d){return 0},
gix(d){return 0},
gA(d){return 0},
gcf(){return 0},
gdw(){return B.aJ},
geK(){return null},
h(d,e){return 0},
m(d,e,f){},
ge4(d){return 0},
se4(d,e){},
gaC(d){return 0},
saC(d,e){},
gaM(){return 0},
saM(d){},
gaN(d){return 0},
saN(d,e){},
gaL(d){return 0},
saL(d,e){},
ghT(){return 0},
shT(d){},
ghI(){return 0},
shI(d){},
ghQ(){return 0},
shQ(d){},
gi_(){return 0},
si_(d){},
gjg(){return 0},
eo(d,e){},
k5(d,e,f){},
hJ(d,e,f,g){},
h1(d,e,f){},
gR(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fl},
gu(d){return 0},
gaa(d){return new A.iD(this)},
mK(d){return this},
$iel:1,
$ieh:1}
A.b2c.prototype={
M(){return"FlipDirection."+this.b}}
A.a_N.prototype={
j(d){return"ImageException: "+this.a},
$icP:1}
A.mR.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.ce(this.a,this.d+e,f)
return f},
qh(d,e,f,g){var x=this.a,w=J.e5(x),v=this.d+d
if(f instanceof A.mR)w.dX(x,v,v+e,f.a,f.d+g)
else w.dX(x,v,v+e,y.L.a(f),g)},
y4(d,e,f){return this.qh(d,e,f,0)},
bmn(d,e,f){var x=this.a,w=this.d+d
J.w2(x,w,w+e,f)},
VN(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dd(x.a,x.e,d,w+e)},
iB(d){return this.VN(d,0,null)},
z7(d,e){return this.VN(d,0,e)},
Mq(d,e){return this.VN(d,e,null)},
cu(){return J.K(this.a,this.d++)},
iL(d){var x=this.iB(d)
this.d=this.d+(x.c-x.d)
return x},
iM(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.id(x,0,null)
x.push(t)}throw C.t(A.cn("EOF reached without finding string terminator (length: "+C.A(d)+")"))}return C.id(s.iL(d).h9(),0,null)},
KY(){return this.iM(null)},
atq(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.id(s,0,null)}return C.id(s,0,null)},
bpi(){return this.atq(256)},
bpj(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Fz(!0).Cq(s,0,null,!0)
s.push(u)}return D.be.a1W(0,s,!0)},
av(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qo(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ae(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
TR(){return A.dpC(this.a4W())},
a4W(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ei(w,56)|D.i.ei(v,48)|D.i.ei(u,40)|D.i.ei(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ei(p,56)|D.i.ei(q,48)|D.i.ei(r,40)|D.i.ei(s,32)|t<<24|u<<16|v<<8|w)>>>0},
FF(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.auj(e,f)
x=w.b+w.d+e
return J.aRN(v,x,f<=0?w.c:x+f)},
dO(d){return this.FF(0,0,0)},
auj(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dV(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aRN(u,x,x+v)
return new Uint8Array(C.cD(x))},
h9(){return this.auj(0,null)},
Ld(){var x=this.a
if(y.D.b(x))return J.pi(D.T.gal(x),x.byteOffset+this.d,null)
return J.pi(D.T.gal(this.h9()),0,null)}}
A.arx.prototype={
bd(d){var x,w,v=this
if(v.a===v.c.length)v.aQY()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
lk(d){var x,w,v,u,t=this,s=J.bU(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.acw(w-u)
D.T.hq(v,x,w,d)
t.a+=s},
kh(d){var x=this
if(x.b){x.bd(D.i.Y(d,8)&255)
x.bd(d&255)
return}x.bd(d&255)
x.bd(D.i.Y(d,8)&255)},
iw(d){var x=this
if(x.b){x.bd(D.i.Y(d,24)&255)
x.bd(D.i.Y(d,16)&255)
x.bd(D.i.Y(d,8)&255)
x.bd(d&255)
return}x.bd(d&255)
x.bd(D.i.Y(d,8)&255)
x.bd(D.i.Y(d,16)&255)
x.bd(D.i.Y(d,24)&255)},
brM(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dV(D.hr.gal(v),0,null)
if(w.b){w.bd(x[3])
w.bd(x[2])
w.bd(x[1])
w.bd(x[0])
return}w.bd(x[0])
w.bd(x[1])
w.bd(x[2])
w.bd(x[3])},
brN(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dV(D.hs.gal(v),0,null)
if(w.b){w.bd(x[7])
w.bd(x[6])
w.bd(x[5])
w.bd(x[4])
w.bd(x[3])
w.bd(x[2])
w.bd(x[1])
w.bd(x[0])
return}w.bd(x[0])
w.bd(x[1])
w.bd(x[2])
w.bd(x[3])
w.bd(x[4])
w.bd(x[5])
w.bd(x[6])
w.bd(x[7])},
acw(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hq(u,0,v,w)
this.c=u},
aQY(){return this.acw(null)},
gA(d){return this.a}}
A.RQ.prototype={
F(d){var x=this.b
return x===0?0:D.i.fT(this.a,x)},
rE(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.RQ&&this.a===e.a&&this.b===e.b},
gu(d){return C.aB(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mR)","x(rw,x,x)","x([x])","~(Du,z<x>)","~(x,x,x,x,x,dH)","~(i,qX)","~(x)","z<x>(z<x>{level:x?,windowBits:x})","~(x,kG)","Du(x)"])
A.b5H.prototype={
$2(d,e){var x=A.cJA(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b5I.prototype={
$2(d,e){var x=e.ea(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b5J.prototype={
$2(d,e){var x=A.cJA(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aTY.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hJ(x.ch.mr(d),x.ch.mp(d),x.ch.mo(d),x.ch.nB(d))}else w.hJ(d,e,f,g)
w.v();++u.a}},
$S:985}
A.b0w.prototype={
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
$S:986}
A.b79.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cu(),r=t.cu()
t=this.a
if(!t.d.y.aE(0,s))throw C.t(A.cn("Invalid Component in SOS block"))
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
A.bgU.prototype={
$1(d){return d!==""},
$S:7}
A.bsK.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:110}
A.b6p.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:987}
A.b6o.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:988};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.aA9.prototype,"gbhM",0,1,null,["$3$level$windowBits","$1"],["apq","r3"],7,0,0)
x(A.kG.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.zM.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.ID.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.x1.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Iz.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.D7.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IC.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IA.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IB.prototype,"gvS",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
var s
w(s=A.anS.prototype,"gaOD","aOE",3)
w(s,"gaOG","aOH",3)
w(s,"gaOI","aOJ",3)
w(s,"gaOx","aOy",3)
w(s,"gaOz","aOA",3)
v(A,"dpX","dbo",0)
v(A,"dpQ","dbg",0)
v(A,"dpO","dbe",0)
v(A,"dpV","dbm",0)
v(A,"dpW","dbn",0)
v(A,"dpU","dbl",0)
v(A,"dpT","dbk",0)
v(A,"dpS","dbj",0)
v(A,"dpZ","dbq",0)
v(A,"dpY","dbp",0)
v(A,"dpR","dbh",0)
v(A,"dpP","dbf",0)
v(A,"dq9","dbB",0)
v(A,"dq7","dbz",0)
v(A,"dq_","dbr",0)
v(A,"dq1","dbt",0)
v(A,"dq0","dbs",0)
v(A,"dq2","dbu",0)
v(A,"dqa","dbC",0)
v(A,"dq8","dbA",0)
v(A,"dq3","dbv",0)
v(A,"dq4","dbw",0)
v(A,"dq5","dbx",0)
v(A,"dq6","dby",0)
u(A.a66.prototype,"gb3J","b3K",6)
u(A.anJ.prototype,"gbif","bih",6)
t(A,"cEn",3,null,["$3"],["dbD"],1,0)
t(A,"dqb",3,null,["$3"],["dbE"],1,0)
t(A,"dqg",3,null,["$3"],["dbJ"],1,0)
t(A,"dqh",3,null,["$3"],["dbK"],1,0)
t(A,"dqi",3,null,["$3"],["dbL"],1,0)
t(A,"dqj",3,null,["$3"],["dbM"],1,0)
t(A,"dqk",3,null,["$3"],["dbN"],1,0)
t(A,"dql",3,null,["$3"],["dbO"],1,0)
t(A,"dqm",3,null,["$3"],["dbP"],1,0)
t(A,"dqn",3,null,["$3"],["dbQ"],1,0)
t(A,"dqc",3,null,["$3"],["dbF"],1,0)
t(A,"dqd",3,null,["$3"],["dbG"],1,0)
t(A,"dqe",3,null,["$3"],["dbH"],1,0)
t(A,"dqf",3,null,["$3"],["dbI"],1,0)
t(A,"dqt",6,null,["$6"],["dca"],4,0)
t(A,"dqu",6,null,["$6"],["dcb"],4,0)
t(A,"dqs",6,null,["$6"],["dc9"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.v,[A.b5s,A.bur,A.bus,A.aY8,A.tL,A.bRI,A.cii,A.b6z,A.buq,A.aA9,A.b6G,A.bez,A.iD,A.uw,A.aDX,A.akV,A.qX,A.kG,A.aTZ,A.Gs,A.aXV,A.aXR,A.al1,A.b0u,A.al2,A.al3,A.al4,A.Zu,A.aIj,A.a_g,A.a_h,A.amf,A.b5D,A.and,A.ahA,A.Ii,A.b75,A.Du,A.b77,A.Uz,A.anR,A.b7b,A.b7c,A.anS,A.a2r,A.bgS,A.xJ,A.RG,A.bhE,A.RF,A.bhG,A.asW,A.asZ,A.a2I,A.a2H,A.RH,A.at2,A.ti,A.awW,A.bre,A.awZ,A.brg,A.ax_,A.brh,A.b8V,A.bsx,A.a65,A.bsy,A.bsD,A.bsH,A.bsJ,A.a64,A.bsI,A.bsz,A.M9,A.axC,A.axE,A.axD,A.axF,A.a66,A.axA,A.bsE,A.axB,A.btr,A.a6f,A.amX,A.a_n,A.axX,A.a_D,A.bfq,A.bgv,A.a_N,A.mR,A.arx,A.RQ])
w(A.cnA,A.bur)
w(A.cnB,A.bus)
x(C.hC,[A.U3,A.agB,A.aVe,A.nu,A.agi,A.nx,A.mI,A.Pq,A.HE,A.ul,A.PR,A.Rw,A.a2p,A.E_,A.E0,A.v2,A.oV,A.LW,A.lg,A.tz,A.Ma,A.Tx,A.b5B,A.am5,A.anM,A.b2c])
w(A.b6F,A.b6G)
w(A.ary,A.bez)
x(C.C,[A.On,A.Oo,A.Op,A.Oq,A.Or,A.Os,A.Ou,A.Ov,A.Ow,A.Ox,A.Oy,A.zb,A.ny,A.mN,A.Kd,A.Ke,A.Kf,A.Kg,A.Kh,A.Ki,A.Kj,A.Kk,A.Kl,A.Km,A.Kn,A.Ko,A.fl])
x(A.zb,[A.ahu,A.GP])
w(A.Pm,A.uw)
x(C.fU,[A.b5H,A.b5I,A.b5J,A.bsK])
x(A.kG,[A.zM,A.Iy,A.ID,A.x1,A.Iz,A.D7,A.IC,A.IA,A.IB,A.PU,A.PT,A.PV])
x(A.aXV,[A.Xp,A.b0v,A.b3V,A.anc,A.Qt,A.a2q,A.bgT,A.bhF,A.bhL,A.br2,A.brf,A.axW])
x(C.dX,[A.aTY,A.b0w,A.b79,A.bgU,A.b6p,A.b6o])
w(A.aYi,A.Xp)
w(A.b6I,A.b0u)
x(A.b6I,[A.anE,A.b6J,A.b6K,A.b6L,A.anG])
w(A.anF,A.Zu)
w(A.anH,A.a_h)
w(A.b5C,A.Gs)
x(A.Ii,[A.Ij,A.a_B])
w(A.anI,A.a2r)
w(A.b6M,A.bgS)
w(A.Ku,A.aXR)
x(A.xJ,[A.asU,A.asV,A.asX,A.asY,A.at0,A.at1])
x(A.RG,[A.a2G,A.at_])
x(A.a2I,[A.v3,A.lR])
w(A.anJ,A.a66)
w(A.anK,A.a6f)
w(A.anL,A.axX)
x(A.mN,[A.Q_,A.Q0,A.a_J,A.a_K,A.a_L,A.a_M,A.Q1,A.Q2,A.Q3,A.Q4,A.Q5,A.Q6])
x(A.bfq,[A.arM,A.arN,A.arO,A.arP,A.arQ,A.arR,A.arT,A.a1W,A.uU])})()
C.e3(b.typeUniverse,JSON.parse('{"On":{"el":[],"C":["bA"],"C.E":"bA"},"Oo":{"el":[],"C":["bA"],"C.E":"bA"},"Op":{"el":[],"C":["bA"],"C.E":"bA"},"Oq":{"el":[],"C":["bA"],"C.E":"bA"},"Or":{"el":[],"C":["bA"],"C.E":"bA"},"Os":{"el":[],"C":["bA"],"C.E":"bA"},"Ou":{"el":[],"C":["bA"],"C.E":"bA"},"Ov":{"el":[],"C":["bA"],"C.E":"bA"},"Ow":{"el":[],"C":["bA"],"C.E":"bA"},"Ox":{"el":[],"C":["bA"],"C.E":"bA"},"Oy":{"el":[],"C":["bA"],"C.E":"bA"},"zb":{"el":[],"C":["bA"],"C.E":"bA"},"ahu":{"el":[],"C":["bA"],"C.E":"bA"},"GP":{"el":[],"C":["bA"],"C.E":"bA"},"zM":{"kG":[]},"Iy":{"kG":[]},"ID":{"kG":[]},"x1":{"kG":[]},"Iz":{"kG":[]},"D7":{"kG":[]},"IC":{"kG":[]},"IA":{"kG":[]},"IB":{"kG":[]},"PU":{"kG":[]},"PT":{"kG":[]},"PV":{"kG":[]},"anF":{"Zu":[]},"anH":{"a_h":[]},"Ij":{"Ii":[]},"a_B":{"Ii":[]},"anI":{"a2r":[]},"asU":{"xJ":[]},"asV":{"xJ":[]},"asX":{"xJ":[]},"asY":{"xJ":[]},"at0":{"xJ":[]},"at1":{"xJ":[]},"a2G":{"RG":[]},"at_":{"RG":[]},"v3":{"a2I":["v3"]},"lR":{"a2I":["lR"]},"anK":{"a6f":[]},"ny":{"C":["eh"],"C.E":"eh"},"mN":{"C":["eh"]},"Q_":{"mN":[],"C":["eh"],"C.E":"eh"},"Q0":{"mN":[],"C":["eh"],"C.E":"eh"},"a_J":{"mN":[],"C":["eh"],"C.E":"eh"},"a_K":{"mN":[],"C":["eh"],"C.E":"eh"},"a_L":{"mN":[],"C":["eh"],"C.E":"eh"},"a_M":{"mN":[],"C":["eh"],"C.E":"eh"},"Q1":{"mN":[],"C":["eh"],"C.E":"eh"},"Q2":{"mN":[],"C":["eh"],"C.E":"eh"},"Q3":{"mN":[],"C":["eh"],"C.E":"eh"},"Q4":{"mN":[],"C":["eh"],"C.E":"eh"},"Q5":{"mN":[],"C":["eh"],"C.E":"eh"},"Q6":{"mN":[],"C":["eh"],"C.E":"eh"},"Kd":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ke":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kf":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kg":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kh":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ki":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kj":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kk":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kl":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Km":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kn":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ko":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"fl":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"a_N":{"cP":[]},"eh":{"el":[],"C":["bA"]}}'))
var y=(function rtii(){var x=C.S
return{G:x("el"),n:x("al1"),W:x("al3"),f:x("a_n"),x:x("amX"),Y:x("and"),P:x("qX"),r:x("kG"),I:x("mN"),k:x("a_Y"),E:x("D<ahA>"),Q:x("D<al2>"),m:x("D<Zu>"),b:x("D<a_h>"),A:x("D<a_n>"),g:x("D<ny>"),M:x("D<z<z<z<x>>>>"),o:x("D<z<z<x>>>"),S:x("D<z<x>>"),d:x("D<a2r>"),X:x("D<RF>"),u:x("D<xJ>"),l:x("D<asZ>"),T:x("D<i>"),R:x("D<ax_>"),a:x("D<dH>"),h:x("D<M9>"),F:x("D<axB>"),J:x("D<a6f>"),_:x("D<aDX>"),H:x("D<Uz>"),t:x("D<x>"),v:x("D<Ii?>"),j:x("D<anR?>"),w:x("D<rw?>"),e:x("D<dH?>"),y:x("D<~(mR)>"),c:x("Du"),q:x("z<a_Y>"),z:x("z<a64>"),K:x("z<M9>"),L:x("z<x>"),C:x("eh"),aG:x("RF"),a2:x("asW"),cK:x("a2G"),O:x("RG"),ab:x("a2H"),aM:x("RH"),i:x("RQ"),N:x("i"),aL:x("awZ"),bk:x("rw"),D:x("dH"),V:x("a64"),bQ:x("axC"),bl:x("axD"),bt:x("axF"),U:x("aH<i>"),bc:x("aIj"),p:x("x"),a7:x("anD?"),bT:x("z<Ii?>?"),ac:x("dH?"),ak:x("a65?"),B:x("M9?"),Z:x("axE?"),s:x("x?")}})();(function constants(){var x=a.makeConstList
B.vV=new A.agi(0,"direct")
B.vW=new A.agi(1,"alpha")
B.E9=new A.mI(0,"none")
B.vX=new A.mI(3,"bitfields")
B.vY=new A.mI(6,"alphaBitfields")
B.lV=new A.agB(0,"littleEndian")
B.k9=new A.agB(1,"bigEndian")
B.iN=new A.buq()
B.adl=new A.aA9()
B.adF=new A.cnA()
B.wj=new A.cnB()
B.EZ=new A.aVe(4,"luminance")
B.akL=new A.HE(0,"red")
B.akM=new A.HE(1,"green")
B.akN=new A.HE(2,"blue")
B.akO=new A.HE(3,"alpha")
B.akP=new A.HE(4,"other")
B.H_=new A.Pq(0,"uint")
B.xH=new A.Pq(1,"half")
B.xI=new A.Pq(2,"float")
B.H0=new A.ul(0,"none")
B.ale=new A.b2c(2,"both")
B.eR=new A.nu(0,"uint1")
B.fe=new A.nu(1,"uint2")
B.hY=new A.nu(10,"float32")
B.j_=new A.nu(11,"float64")
B.ff=new A.nu(2,"uint4")
B.aJ=new A.nu(3,"uint8")
B.cQ=new A.nu(4,"uint16")
B.hZ=new A.nu(5,"uint32")
B.j0=new A.nu(6,"int8")
B.j1=new A.nu(7,"int16")
B.j2=new A.nu(8,"int32")
B.hj=new A.nu(9,"float16")
B.alm=new A.am5(1,"page")
B.bR=new A.am5(2,"sequence")
B.y2=new A.b5B(1,"deflate")
B.HI=new A.PR(2,"cur")
B.ay=new A.nx(0,"none")
B.It=new A.nx(1,"byte")
B.Iu=new A.nx(10,"sRational")
B.Iv=new A.nx(11,"single")
B.Iw=new A.nx(12,"double")
B.ch=new A.nx(2,"ascii")
B.bY=new A.nx(3,"short")
B.ds=new A.nx(4,"long")
B.eA=new A.nx(5,"rational")
B.Ix=new A.nx(6,"sByte")
B.i3=new A.nx(7,"undefined")
B.Iy=new A.nx(8,"sShort")
B.Iz=new A.nx(9,"sLong")
B.aoM=new A.anM(0,"nearest")
B.c7B=new A.anM(1,"linear")
B.yr=x([0,2,8],y.t)
B.apD=x([0,4,2,1],y.t)
B.aly=new A.PR(0,"invalid")
B.alz=new A.PR(1,"ico")
B.apG=x([B.aly,B.alz,B.HI],C.S("D<PR>"))
B.MG=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFR=x([252,243,207,63],y.t)
B.bQd=new A.Rw(0,"none")
B.a5u=new A.Rw(1,"background")
B.a5v=new A.Rw(2,"previous")
B.aHe=x([B.bQd,B.a5u,B.a5v],C.S("D<Rw>"))
B.Nc=x([292,260,226,226],y.t)
B.aIl=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aIn=x([2,3,7],y.t)
B.Nk=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aIr=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aO2=x([3,3,11],y.t)
B.zp=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.Pf=x([B.zp,B.zp,B.zp],y.S)
B.b4i=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.bad=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.bap=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.beU=x([B.b4i,B.bad,B.bap],y.S)
B.bfa=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aSA=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aOb=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bgK=x([B.bfa,B.aSA,B.aOb],y.S)
B.b0Z=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bf_=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bjy=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bdI=x([B.b0Z,B.bf_,B.bjy],y.S)
B.be2=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b4g=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.beg=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aYl=x([B.be2,B.b4g,B.beg],y.S)
B.bb7=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bkw=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bkv=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b8j=x([B.bb7,B.bkw,B.bkv],y.S)
B.aW_=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bkL=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bdk=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.beT=x([B.aW_,B.bkL,B.bdk],y.S)
B.PI=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfR=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcI=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bll=x([B.PI,B.bfR,B.bcI],y.S)
B.b83=x([B.Pf,B.beU,B.bgK,B.bdI,B.aYl,B.b8j,B.beT,B.bll],y.o)
B.bjH=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b4h=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bjG=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bbT=x([B.bjH,B.b4h,B.bjG],y.S)
B.bgN=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bhW=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bcx=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.biU=x([B.bgN,B.bhW,B.bcx],y.S)
B.bir=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bki=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.beW=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bcR=x([B.bir,B.bki,B.beW],y.S)
B.b9d=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bim=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aIk=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bj8=x([B.b9d,B.bim,B.aIk],y.S)
B.aU9=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.apI=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.biw=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdZ=x([B.aU9,B.apI,B.biw],y.S)
B.bhV=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.beG=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.ba2=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.bav=x([B.bhV,B.beG,B.ba2],y.S)
B.blm=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7X=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bip=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aWo=x([B.blm,B.b7X,B.bip],y.S)
B.apJ=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aIu=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bi0=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aW9=x([B.apJ,B.aIu,B.bi0],y.S)
B.bhr=x([B.bbT,B.biU,B.bcR,B.bj8,B.bdZ,B.bav,B.aWo,B.aW9],y.o)
B.b8x=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bfS=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bld=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bfy=x([B.b8x,B.bfS,B.bld],y.S)
B.bh5=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bd5=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bjx=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bhU=x([B.bh5,B.bd5,B.bjx],y.S)
B.bba=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bgw=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bd2=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bgU=x([B.bba,B.bgw,B.bd2],y.S)
B.bal=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bef=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bf6=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.biq=x([B.bal,B.bef,B.bf6],y.S)
B.bc6=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7U=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b4l=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aUa=x([B.bc6,B.b7U,B.b4l],y.S)
B.beZ=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bfD=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bjv=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNW=x([B.beZ,B.bfD,B.bjv],y.S)
B.bj7=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.beF=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bkE=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.beX=x([B.bj7,B.beF,B.bkE],y.S)
B.b0S=x([B.bfy,B.bhU,B.bgU,B.biq,B.aUa,B.aNW,B.beX,B.Pf],y.o)
B.beH=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b4f=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aUc=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bhD=x([B.beH,B.b4f,B.aUc],y.S)
B.bdj=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aWl=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.be8=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bht=x([B.bdj,B.aWl,B.be8],y.S)
B.bdu=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b8g=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.ba1=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bhs=x([B.bdu,B.b8g,B.ba1],y.S)
B.b9Y=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bkA=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bly=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bk0=x([B.b9Y,B.bkA,B.bly],y.S)
B.blB=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bii=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bjo=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bij=x([B.blB,B.bii,B.bjo],y.S)
B.bcr=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.beA=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.baa=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b7H=x([B.bcr,B.beA,B.baa],y.S)
B.bcn=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bdw=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bfq=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.baA=x([B.bcn,B.bdw,B.bfq],y.S)
B.bkV=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.apF=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfI=x([B.PI,B.bkV,B.apF],y.S)
B.aBR=x([B.bhD,B.bht,B.bhs,B.bk0,B.bij,B.b7H,B.baA,B.bfI],y.o)
B.aUb=x([B.b83,B.bhr,B.b0S,B.aBR],y.M)
B.aUL=x([511,1023,2047,4095],y.t)
B.aWV=x([63,207,243,252],y.t)
B.b4o=x([8,8,4,2],y.t)
B.aBk=x([173,148,140],y.t)
B.aBo=x([176,155,140,135],y.t)
B.aA7=x([180,157,141,134,130],y.t)
B.aIs=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b4s=x([B.aBk,B.aBo,B.aA7,B.aIs],y.S)
B.b6I=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b7M=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b89=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Pu=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b8T=x([280,256,256,256,40],y.t)
B.PM=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.zc=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b9f=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.ze=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.PY=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b9I=x([B.H_,B.xH,B.xI],C.S("D<Pq>"))
B.rD=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.baL=x([254,253,251,247,239,223,191,127],y.t)
B.rI=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Qm=x([A.dq3(),A.dpW(),A.dqa(),A.dq8(),A.dq5(),A.dq4(),A.dq6()],y.y)
B.Qn=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Qu=x([B.ay,B.It,B.ch,B.bY,B.ds,B.eA,B.Ix,B.i3,B.Iy,B.Iz,B.Iu,B.Iv,B.Iw],C.S("D<nx>"))
B.Cv=new A.lg(0,"whiteIsZero")
B.c_Y=new A.lg(1,"blackIsZero")
B.c04=new A.lg(2,"rgb")
B.Cx=new A.lg(3,"palette")
B.c05=new A.lg(4,"transparencyMask")
B.a7B=new A.lg(5,"cmyk")
B.c06=new A.lg(6,"yCbCr")
B.c07=new A.lg(7,"reserved7")
B.c08=new A.lg(8,"cieLab")
B.c09=new A.lg(9,"iccLab")
B.c_Z=new A.lg(10,"ituLab")
B.c0_=new A.lg(11,"logL")
B.c00=new A.lg(12,"logLuv")
B.c01=new A.lg(13,"colorFilterArray")
B.c02=new A.lg(14,"linearRaw")
B.c03=new A.lg(15,"depth")
B.Cw=new A.lg(16,"unknown")
B.bbf=x([B.Cv,B.c_Y,B.c04,B.Cx,B.c05,B.a7B,B.c06,B.c07,B.c08,B.c09,B.c_Z,B.c0_,B.c00,B.c01,B.c02,B.c03,B.Cw],C.S("D<lg>"))
B.a5s=new A.a2p(0,"source")
B.a5t=new A.a2p(1,"over")
B.bce=x([B.a5s,B.a5t],C.S("D<a2p>"))
B.c_Q=new A.LW(0,"invalid")
B.a7z=new A.LW(1,"uint")
B.bV=new A.LW(2,"int")
B.o8=new A.LW(3,"float")
B.bcj=x([B.c_Q,B.a7z,B.bV,B.o8],C.S("D<LW>"))
B.bcq=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.R_=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bd1=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.akQ=new A.ul(1,"rle")
B.akR=new A.ul(2,"zips")
B.akS=new A.ul(3,"zip")
B.akT=new A.ul(4,"piz")
B.akU=new A.ul(5,"pxr24")
B.akV=new A.ul(6,"b44")
B.akW=new A.ul(7,"b44a")
B.bd6=x([B.H0,B.akQ,B.akR,B.akS,B.akT,B.akU,B.akV,B.akW],C.S("D<ul>"))
B.bfk=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBS=x([152,179,64,126,170,118,46,70,95],y.t)
B.bd0=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTY=x([56,58,10,171,218,189,17,13,152],y.t)
B.be3=x([114,26,17,163,44,195,21,10,173],y.t)
B.bey=x([121,24,80,195,26,62,44,64,85],y.t)
B.bdX=x([144,71,10,38,171,213,144,34,26],y.t)
B.biB=x([170,46,55,19,136,160,33,206,71],y.t)
B.b9j=x([63,20,8,114,114,208,12,9,226],y.t)
B.bb8=x([81,40,11,96,182,84,29,16,36],y.t)
B.apK=x([B.bfk,B.aBS,B.bd0,B.aTY,B.be3,B.bey,B.bdX,B.biB,B.b9j,B.bb8],y.S)
B.b7T=x([134,183,89,137,98,101,106,165,148],y.t)
B.bi6=x([72,187,100,130,157,111,32,75,80],y.t)
B.beR=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNV=x([41,53,9,178,241,141,26,8,107],y.t)
B.baM=x([74,43,26,146,73,166,49,23,157],y.t)
B.b9F=x([65,38,105,160,51,52,31,115,128],y.t)
B.b9R=x([104,79,12,27,217,255,87,17,7],y.t)
B.bcY=x([87,68,71,44,114,51,15,186,23],y.t)
B.bhz=x([47,41,14,110,182,183,21,17,194],y.t)
B.bfQ=x([66,45,25,102,197,189,23,18,22],y.t)
B.bjp=x([B.b7T,B.bi6,B.beR,B.aNV,B.baM,B.b9F,B.b9R,B.bcY,B.bhz,B.bfQ],y.S)
B.bff=x([88,88,147,150,42,46,45,196,205],y.t)
B.bea=x([43,97,183,117,85,38,35,179,61],y.t)
B.ba7=x([39,53,200,87,26,21,43,232,171],y.t)
B.bcD=x([56,34,51,104,114,102,29,93,77],y.t)
B.bdO=x([39,28,85,171,58,165,90,98,64],y.t)
B.b9v=x([34,22,116,206,23,34,43,166,73],y.t)
B.apM=x([107,54,32,26,51,1,81,43,31],y.t)
B.biI=x([68,25,106,22,64,171,36,225,114],y.t)
B.b7S=x([34,19,21,102,132,188,16,76,124],y.t)
B.bjM=x([62,18,78,95,85,57,50,48,51],y.t)
B.b8s=x([B.bff,B.bea,B.ba7,B.bcD,B.bdO,B.b9v,B.apM,B.biI,B.b7S,B.bjM],y.S)
B.bdG=x([193,101,35,159,215,111,89,46,111],y.t)
B.b0P=x([60,148,31,172,219,228,21,18,111],y.t)
B.aU7=x([112,113,77,85,179,255,38,120,114],y.t)
B.bjI=x([40,42,1,196,245,209,10,25,109],y.t)
B.bcf=x([88,43,29,140,166,213,37,43,154],y.t)
B.b9y=x([61,63,30,155,67,45,68,1,209],y.t)
B.bao=x([100,80,8,43,154,1,51,26,71],y.t)
B.aO_=x([142,78,78,16,255,128,34,197,171],y.t)
B.bdg=x([41,40,5,102,211,183,4,1,221],y.t)
B.b8O=x([51,50,17,168,209,192,23,25,82],y.t)
B.b8l=x([B.bdG,B.b0P,B.aU7,B.bjI,B.bcf,B.b9y,B.bao,B.aO_,B.bdg,B.b8O],y.S)
B.b9Z=x([138,31,36,171,27,166,38,44,229],y.t)
B.b8h=x([67,87,58,169,82,115,26,59,179],y.t)
B.bgJ=x([63,59,90,180,59,166,93,73,154],y.t)
B.bjh=x([40,40,21,116,143,209,34,39,175],y.t)
B.aO8=x([47,15,16,183,34,223,49,45,183],y.t)
B.b2y=x([46,17,33,183,6,98,15,32,183],y.t)
B.blC=x([57,46,22,24,128,1,54,17,37],y.t)
B.bau=x([65,32,73,115,28,128,23,128,205],y.t)
B.beQ=x([40,3,9,115,51,192,18,6,223],y.t)
B.baH=x([87,37,9,115,59,77,64,21,47],y.t)
B.bdf=x([B.b9Z,B.b8h,B.bgJ,B.bjh,B.aO8,B.b2y,B.blC,B.bau,B.beQ,B.baH],y.S)
B.bkU=x([104,55,44,218,9,54,53,130,226],y.t)
B.aWj=x([64,90,70,205,40,41,23,26,57],y.t)
B.bgI=x([54,57,112,184,5,41,38,166,213],y.t)
B.b9x=x([30,34,26,133,152,116,10,32,134],y.t)
B.bfz=x([39,19,53,221,26,114,32,73,255],y.t)
B.b8K=x([31,9,65,234,2,15,1,118,73],y.t)
B.bdc=x([75,32,12,51,192,255,160,43,51],y.t)
B.b9D=x([88,31,35,67,102,85,55,186,85],y.t)
B.bbn=x([56,21,23,111,59,205,45,37,192],y.t)
B.bbG=x([55,38,70,124,73,102,1,34,98],y.t)
B.bl8=x([B.bkU,B.aWj,B.bgI,B.b9x,B.bfz,B.b8K,B.bdc,B.b9D,B.bbn,B.bbG],y.S)
B.bbl=x([125,98,42,88,104,85,117,175,82],y.t)
B.b9H=x([95,84,53,89,128,100,113,101,45],y.t)
B.bei=x([75,79,123,47,51,128,81,171,1],y.t)
B.aWb=x([57,17,5,71,102,57,53,41,49],y.t)
B.bgq=x([38,33,13,121,57,73,26,1,85],y.t)
B.bkz=x([41,10,67,138,77,110,90,47,114],y.t)
B.bd7=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7W=x([101,29,16,10,85,128,101,196,26],y.t)
B.baj=x([57,18,10,102,102,213,34,20,43],y.t)
B.bca=x([117,20,15,36,163,128,68,1,26],y.t)
B.bcV=x([B.bbl,B.b9H,B.bei,B.aWb,B.bgq,B.bkz,B.bd7,B.b7W,B.baj,B.bca],y.S)
B.baE=x([102,61,71,37,34,53,31,243,192],y.t)
B.bko=x([69,60,71,38,73,119,28,222,37],y.t)
B.baJ=x([68,45,128,34,1,47,11,245,171],y.t)
B.ayB=x([62,17,19,70,146,85,55,62,70],y.t)
B.blu=x([37,43,37,154,100,163,85,160,1],y.t)
B.bk3=x([63,9,92,136,28,64,32,201,85],y.t)
B.bib=x([75,15,9,9,64,255,184,119,16],y.t)
B.b8e=x([86,6,28,5,64,255,25,248,1],y.t)
B.bfJ=x([56,8,17,132,137,255,55,116,128],y.t)
B.aV6=x([58,15,20,82,135,57,26,121,40],y.t)
B.bdS=x([B.baE,B.bko,B.baJ,B.ayB,B.blu,B.bk3,B.bib,B.b8e,B.bfJ,B.aV6],y.S)
B.bes=x([164,50,31,137,154,133,25,35,218],y.t)
B.b8b=x([51,103,44,131,131,123,31,6,158],y.t)
B.bjZ=x([86,40,64,135,148,224,45,183,128],y.t)
B.bd_=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0W=x([45,16,21,91,64,222,7,1,197],y.t)
B.bji=x([56,21,39,155,60,138,23,102,213],y.t)
B.bl3=x([83,12,13,54,192,255,68,47,28],y.t)
B.beS=x([85,26,85,85,128,128,32,146,171],y.t)
B.bcJ=x([18,11,7,63,144,171,4,4,246],y.t)
B.b8t=x([35,27,10,146,174,171,12,26,128],y.t)
B.bcs=x([B.bes,B.b8b,B.bjZ,B.bd_,B.b0W,B.bji,B.bl3,B.beS,B.bcJ,B.b8t],y.S)
B.bho=x([190,80,35,99,180,80,126,54,45],y.t)
B.biA=x([85,126,47,87,176,51,41,20,32],y.t)
B.bgB=x([101,75,128,139,118,146,116,128,85],y.t)
B.bi2=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVZ=x([71,30,17,119,118,255,17,18,138],y.t)
B.bdR=x([101,38,60,138,55,70,43,26,142],y.t)
B.bcy=x([146,36,19,30,171,255,97,27,20],y.t)
B.bfc=x([138,45,61,62,219,1,81,188,64],y.t)
B.bjJ=x([32,41,20,117,151,142,20,21,163],y.t)
B.biD=x([112,19,12,61,195,128,48,4,24],y.t)
B.bgT=x([B.bho,B.biA,B.bgB,B.bi2,B.aVZ,B.bdR,B.bcy,B.bfc,B.bjJ,B.biD],y.S)
B.bde=x([B.apK,B.bjp,B.b8s,B.b8l,B.bdf,B.bl8,B.bcV,B.bdS,B.bcs,B.bgT],y.o)
B.uT=new A.oV(0,"none")
B.iA=new A.oV(1,"palette")
B.a7y=new A.oV(2,"rgb")
B.c_H=new A.oV(3,"gray")
B.c_I=new A.oV(4,"reserved4")
B.c_J=new A.oV(5,"reserved5")
B.c_K=new A.oV(6,"reserved6")
B.c_L=new A.oV(7,"reserved7")
B.c_M=new A.oV(8,"reserved8")
B.iB=new A.oV(9,"paletteRle")
B.a7x=new A.oV(10,"rgbRle")
B.c_G=new A.oV(11,"grayRle")
B.bdn=x([B.uT,B.iA,B.a7y,B.c_H,B.c_I,B.c_J,B.c_K,B.c_L,B.c_M,B.iB,B.a7x,B.c_G],C.S("D<oV>"))
B.beh=x([A.dpO(),A.dpV(),A.dpX(),A.dpQ(),A.dpT(),A.dpZ(),A.dpS(),A.dpY(),A.dpP(),A.dpR()],y.y)
B.z4=x([8,0,8,0],y.t)
B.aWe=x([5,3,5,3],y.t)
B.aO4=x([3,5,3,5],y.t)
B.J2=x([0,8,0,8],y.t)
B.Om=x([4,4,4,4],y.t)
B.aU5=x([4,4,0,0],y.t)
B.RW=x([B.z4,B.aWe,B.aO4,B.J2,B.z4,B.Om,B.aU5,B.J2],y.S)
B.S7=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rU=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.Sa=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Se=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rV=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Sm=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.SX=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bQe=new A.E_(0,"none")
B.bQf=new A.E_(1,"sub")
B.bQg=new A.E_(2,"up")
B.bQh=new A.E_(3,"average")
B.bQi=new A.E_(4,"paeth")
B.T0=x([B.bQe,B.bQf,B.bQg,B.bQh,B.bQi],C.S("D<E_>"))
B.ho=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.n0=x([0,1,3,7,15,31,63,127,255],y.t)
B.zq=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eU=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kZ=x([B.eU,B.eU,B.eU],y.S)
B.bcC=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bkK=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b7A=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bda=x([B.bcC,B.bkK,B.b7A],y.S)
B.bbc=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.bax=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.TS=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b88=x([B.bbc,B.bax,B.TS],y.S)
B.bjT=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bfB=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Tu=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bi7=x([B.bjT,B.bfB,B.Tu],y.S)
B.Qp=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b97=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bex=x([B.Qp,B.b97,B.eU],y.S)
B.yP=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bem=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b9n=x([B.yP,B.bem,B.Tu],y.S)
B.aTT=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.bb4=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.t2=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bch=x([B.aTT,B.bb4,B.t2],y.S)
B.bah=x([B.kZ,B.bda,B.b88,B.bi7,B.bex,B.b9n,B.bch,B.kZ],y.o)
B.aBP=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bcv=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bgH=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.biE=x([B.aBP,B.bcv,B.bgH],y.S)
B.zz=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b7J=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0X=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bfw=x([B.zz,B.b7J,B.b0X],y.S)
B.baG=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bjL=x([B.Qp,B.baG,B.eU],y.S)
B.biO=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bek=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.be_=x([B.biO,B.bek,B.eU],y.S)
B.aYy=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNX=x([B.yP,B.aYy,B.eU],y.S)
B.U_=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0V=x([B.U_,B.TS,B.eU],y.S)
B.bfp=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.QB=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aYv=x([B.bfp,B.QB,B.t2],y.S)
B.aU_=x([B.biE,B.bfw,B.bjL,B.be_,B.aNX,B.b0V,B.aYv,B.kZ],y.o)
B.bgV=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b8R=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bia=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b9k=x([B.bgV,B.b8R,B.bia],y.S)
B.b9b=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bfn=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bbP=x([B.yP,B.b9b,B.bfn],y.S)
B.bhl=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b93=x([B.U_,B.bhl,B.eU],y.S)
B.bil=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b98=x([B.zz,B.bil,B.t2],y.S)
B.U0=x([B.eU,B.t2,B.eU],y.S)
B.aTX=x([B.b9k,B.bbP,B.b93,B.b98,B.U0,B.kZ,B.kZ,B.kZ],y.o)
B.bb3=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9G=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b8M=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bbY=x([B.bb3,B.b9G,B.b8M],y.S)
B.aQI=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bj6=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b9m=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bj5=x([B.aQI,B.bj6,B.b9m],y.S)
B.bln=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b8G=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aYu=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.beL=x([B.bln,B.b8G,B.aYu],y.S)
B.bkY=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdH=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdP=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b6e=x([B.bkY,B.bdH,B.bdP],y.S)
B.b7v=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.bbk=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bhJ=x([B.b7v,B.bbk,B.zz],y.S)
B.aYn=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bkQ=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b9U=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.ayA=x([B.aYn,B.bkQ,B.b9U],y.S)
B.blv=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b96=x([B.blv,B.QB,B.eU],y.S)
B.aYt=x([B.bbY,B.bj5,B.beL,B.b6e,B.bhJ,B.ayA,B.b96,B.U0],y.o)
B.bis=x([B.bah,B.aU_,B.aTX,B.aYt],y.M)
B.aag=new A.mI(1,"rle8")
B.aal=new A.mI(2,"rle4")
B.aam=new A.mI(4,"jpeg")
B.aan=new A.mI(5,"png")
B.aao=new A.mI(7,"reserved7")
B.aap=new A.mI(8,"reserved8")
B.aaq=new A.mI(9,"reserved9")
B.aah=new A.mI(10,"reserved10")
B.aai=new A.mI(11,"cmyk")
B.aaj=new A.mI(12,"cmykRle8")
B.aak=new A.mI(13,"cmykRle4")
B.Tv=x([B.E9,B.aag,B.aal,B.vX,B.aam,B.aan,B.vY,B.aao,B.aap,B.aaq,B.aah,B.aai,B.aaj,B.aak],C.S("D<mI>"))
B.zt=x([0,128,192,224,240,248,252,254,255],y.t)
B.TL=x([137,80,78,71,13,10,26,10],y.t)
B.zu=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bj_=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bjb=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a8f=new A.Ma(0,"predictor")
B.c1Z=new A.Ma(1,"crossColor")
B.c2_=new A.Ma(2,"subtractGreen")
B.a8g=new A.Ma(3,"colorIndexing")
B.bjD=x([B.a8f,B.c1Z,B.c2_,B.a8g],C.S("D<Ma>"))
B.eV=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bkj=x([A.dq_(),A.dpU(),A.dq9(),A.dq7(),A.dq1(),A.dq0(),A.dq2()],y.y)
B.Ub=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bku=x([null,A.dqt(),A.dqu(),A.dqs()],C.S("D<~(x,x,x,x,x,dH)?>"))
B.Uk=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.th=x([0,36,72,109,145,182,218,255],y.t)
B.fP=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bkM=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jk=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bQu=new A.v2(0,"bitmap")
B.a5F=new A.v2(1,"grayscale")
B.bQv=new A.v2(2,"indexed")
B.a5G=new A.v2(3,"rgb")
B.a5H=new A.v2(4,"cmyk")
B.bQw=new A.v2(5,"multiChannel")
B.bQx=new A.v2(6,"duoTone")
B.a5I=new A.v2(7,"lab")
B.bkP=x([B.bQu,B.a5F,B.bQv,B.a5G,B.a5H,B.bQw,B.bQx,B.a5I],C.S("D<v2>"))
B.bla=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.tl=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aIo=x([2,6,2,6],y.t)
B.aYq=x([6,2,6,2],y.t)
B.aIm=x([2,2,6,6],y.t)
B.aBN=x([1,3,3,9],y.t)
B.aU2=x([4,0,12,0],y.t)
B.aO1=x([3,1,9,3],y.t)
B.b4n=x([8,8,0,0],y.t)
B.aU3=x([4,12,0,0],y.t)
B.aBg=x([16,0,0,0],y.t)
B.ay3=x([12,4,0,0],y.t)
B.aYr=x([6,6,2,2],y.t)
B.aO5=x([3,9,1,3],y.t)
B.ay2=x([12,0,4,0],y.t)
B.b7y=x([9,3,3,1],y.t)
B.dK=x([B.Om,B.aIo,B.z4,B.aYq,B.aIm,B.aBN,B.aU2,B.aO1,B.b4n,B.aU3,B.aBg,B.ay3,B.aYr,B.aO5,B.ay2,B.b7y],y.S)
B.l_=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bG3={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.ZF=new C.q(B.bG3,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.S("q<i,x>"))
B.zU=new C.ak([34665,"exif",40965,"interop",34853,"gps"],C.S("ak<x,i>"))
B.a0F=new C.ak([B.eR,1,B.fe,3,B.ff,15,B.aJ,255,B.cQ,65535,B.hZ,4294967295,B.j0,127,B.j1,32767,B.j2,2147483647,B.hj,1,B.hY,1,B.j_,1],C.S("ak<nu,x>"))
B.nI=new A.E0(0,"invalid")
B.a5w=new A.E0(1,"pbm")
B.a5x=new A.E0(2,"pgm2")
B.B0=new A.E0(3,"pgm5")
B.a5y=new A.E0(4,"ppm3")
B.B1=new A.E0(5,"ppm6")
B.Cu=new A.tz(0,"bilevel")
B.c_R=new A.tz(1,"gray4bit")
B.c_S=new A.tz(2,"gray")
B.c_T=new A.tz(3,"grayAlpha")
B.c_U=new A.tz(4,"palette")
B.a7A=new A.tz(5,"rgb")
B.c_V=new A.tz(6,"rgba")
B.c_W=new A.tz(7,"yCbCrSub")
B.uW=new A.tz(8,"generic")
B.c_X=new A.tz(9,"invalid")
B.oc=new A.Tx(0,"undefined")
B.D5=new A.Tx(1,"lossy")
B.v5=new A.Tx(2,"lossless")
B.c2F=new A.Tx(3,"animated")
B.vl=new A.U3(0,"none")
B.c5c=new A.U3(1,"partial")
B.c5d=new A.U3(2,"full")
B.oh=new A.U3(3,"finish")})();(function staticFields(){$.wB=C.cI()
$.cCB=null
$.cO7=!1
$.cO8=C.b([A.cEn(),A.dqb(),A.dqg(),A.dqh(),A.dqi(),A.dqj(),A.dqk(),A.dql(),A.dqm(),A.dqn(),A.dqc(),A.dqd(),A.dqe(),A.dqf(),A.cEn(),A.cEn()],C.S("D<x(rw,x,x)>"))
$.iq=null
$.cIU=C.cI()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dvU","cWR",()=>A.cCi(B.rI,B.MG,257,286,15))
x($,"dvT","cWQ",()=>A.cCi(B.Qn,B.rD,0,30,15))
x($,"dvS","cWP",()=>A.cCi(null,B.aIr,0,19,7))
x($,"dsk","cUR",()=>A.amW(B.bkM))
x($,"dsj","cUQ",()=>A.amW(B.b7M))
x($,"dzI","cxo",()=>{var v=null,u="ISOSpeed"
return C.H([11,A.b6("ProcessingSoftware",B.ch,v),254,A.b6("SubfileType",B.ds,1),255,A.b6("OldSubfileType",B.ds,1),256,A.b6("ImageWidth",B.ds,1),257,A.b6("ImageLength",B.ds,1),258,A.b6("BitsPerSample",B.bY,1),259,A.b6("Compression",B.bY,1),262,A.b6("PhotometricInterpretation",B.bY,1),263,A.b6("Thresholding",B.bY,1),264,A.b6("CellWidth",B.bY,1),265,A.b6("CellLength",B.bY,1),266,A.b6("FillOrder",B.bY,1),269,A.b6("DocumentName",B.ch,v),270,A.b6("ImageDescription",B.ch,v),271,A.b6("Make",B.ch,v),272,A.b6("Model",B.ch,v),273,A.b6("StripOffsets",B.ds,v),274,A.b6("Orientation",B.bY,1),277,A.b6("SamplesPerPixel",B.bY,1),278,A.b6("RowsPerStrip",B.ds,1),279,A.b6("StripByteCounts",B.ds,1),280,A.b6("MinSampleValue",B.bY,1),281,A.b6("MaxSampleValue",B.bY,1),282,A.b6("XResolution",B.eA,1),283,A.b6("YResolution",B.eA,1),284,A.b6("PlanarConfiguration",B.bY,1),285,A.b6("PageName",B.ch,v),286,A.b6("XPosition",B.eA,1),287,A.b6("YPosition",B.eA,1),290,A.b6("GrayResponseUnit",B.bY,1),291,A.b6("GrayResponseCurve",B.ay,v),292,A.b6("T4Options",B.ay,v),293,A.b6("T6Options",B.ay,v),296,A.b6("ResolutionUnit",B.bY,1),297,A.b6("PageNumber",B.bY,2),300,A.b6("ColorResponseUnit",B.ay,v),301,A.b6("TransferFunction",B.bY,768),305,A.b6("Software",B.ch,v),306,A.b6("DateTime",B.ch,v),315,A.b6("Artist",B.ch,v),316,A.b6("HostComputer",B.ch,v),317,A.b6("Predictor",B.bY,1),318,A.b6("WhitePoint",B.eA,2),319,A.b6("PrimaryChromaticities",B.eA,6),320,A.b6("ColorMap",B.bY,v),321,A.b6("HalftoneHints",B.bY,2),322,A.b6("TileWidth",B.ds,1),323,A.b6("TileLength",B.ds,1),324,A.b6("TileOffsets",B.ds,v),325,A.b6("TileByteCounts",B.ay,v),326,A.b6("BadFaxLines",B.ay,v),327,A.b6("CleanFaxData",B.ay,v),328,A.b6("ConsecutiveBadFaxLines",B.ay,v),332,A.b6("InkSet",B.ay,v),333,A.b6("InkNames",B.ay,v),334,A.b6("NumberofInks",B.ay,v),336,A.b6("DotRange",B.ay,v),337,A.b6("TargetPrinter",B.ch,v),338,A.b6("ExtraSamples",B.ay,v),339,A.b6("SampleFormat",B.bY,1),340,A.b6("SMinSampleValue",B.ay,v),341,A.b6("SMaxSampleValue",B.ay,v),342,A.b6("TransferRange",B.ay,v),343,A.b6("ClipPath",B.ay,v),512,A.b6("JPEGProc",B.ay,v),513,A.b6("JPEGInterchangeFormat",B.ay,v),514,A.b6("JPEGInterchangeFormatLength",B.ay,v),529,A.b6("YCbCrCoefficients",B.eA,3),530,A.b6("YCbCrSubSampling",B.bY,1),531,A.b6("YCbCrPositioning",B.bY,1),532,A.b6("ReferenceBlackWhite",B.eA,6),700,A.b6("ApplicationNotes",B.bY,1),18246,A.b6("Rating",B.bY,1),33421,A.b6("CFARepeatPatternDim",B.ay,v),33422,A.b6("CFAPattern",B.ay,v),33423,A.b6("BatteryLevel",B.ay,v),33432,A.b6("Copyright",B.ch,v),33434,A.b6("ExposureTime",B.eA,1),33437,A.b6("FNumber",B.eA,v),33723,A.b6("IPTC-NAA",B.ds,1),34665,A.b6("ExifOffset",B.ay,v),34675,A.b6("InterColorProfile",B.ay,v),34850,A.b6("ExposureProgram",B.bY,1),34852,A.b6("SpectralSensitivity",B.ch,v),34853,A.b6("GPSOffset",B.ay,v),34855,A.b6(u,B.ds,1),34856,A.b6("OECF",B.ay,v),34864,A.b6("SensitivityType",B.bY,1),34866,A.b6("RecommendedExposureIndex",B.ds,1),34867,A.b6(u,B.ds,1),36864,A.b6("ExifVersion",B.i3,v),36867,A.b6("DateTimeOriginal",B.ch,v),36868,A.b6("DateTimeDigitized",B.ch,v),36880,A.b6("OffsetTime",B.ch,v),36881,A.b6("OffsetTimeOriginal",B.ch,v),36882,A.b6("OffsetTimeDigitized",B.ch,v),37121,A.b6("ComponentsConfiguration",B.i3,v),37122,A.b6("CompressedBitsPerPixel",B.ay,v),37377,A.b6("ShutterSpeedValue",B.ay,v),37378,A.b6("ApertureValue",B.ay,v),37379,A.b6("BrightnessValue",B.ay,v),37380,A.b6("ExposureBiasValue",B.ay,v),37381,A.b6("MaxApertureValue",B.ay,v),37382,A.b6("SubjectDistance",B.ay,v),37383,A.b6("MeteringMode",B.ay,v),37384,A.b6("LightSource",B.ay,v),37385,A.b6("Flash",B.ay,v),37386,A.b6("FocalLength",B.ay,v),37396,A.b6("SubjectArea",B.ay,v),37500,A.b6("MakerNote",B.i3,v),37510,A.b6("UserComment",B.i3,v),37520,A.b6("SubSecTime",B.ay,v),37521,A.b6("SubSecTimeOriginal",B.ay,v),37522,A.b6("SubSecTimeDigitized",B.ay,v),40091,A.b6("XPTitle",B.ay,v),40092,A.b6("XPComment",B.ay,v),40093,A.b6("XPAuthor",B.ay,v),40094,A.b6("XPKeywords",B.ay,v),40095,A.b6("XPSubject",B.ay,v),40960,A.b6("FlashPixVersion",B.ay,v),40961,A.b6("ColorSpace",B.bY,1),40962,A.b6("ExifImageWidth",B.bY,1),40963,A.b6("ExifImageLength",B.bY,1),40964,A.b6("RelatedSoundFile",B.ay,v),40965,A.b6("InteroperabilityOffset",B.ay,v),41483,A.b6("FlashEnergy",B.ay,v),41484,A.b6("SpatialFrequencyResponse",B.ay,v),41486,A.b6("FocalPlaneXResolution",B.ay,v),41487,A.b6("FocalPlaneYResolution",B.ay,v),41488,A.b6("FocalPlaneResolutionUnit",B.ay,v),41492,A.b6("SubjectLocation",B.ay,v),41493,A.b6("ExposureIndex",B.ay,v),41495,A.b6("SensingMethod",B.ay,v),41728,A.b6("FileSource",B.ay,v),41729,A.b6("SceneType",B.ay,v),41730,A.b6("CVAPattern",B.ay,v),41985,A.b6("CustomRendered",B.ay,v),41986,A.b6("ExposureMode",B.ay,v),41987,A.b6("WhiteBalance",B.ay,v),41988,A.b6("DigitalZoomRatio",B.ay,v),41989,A.b6("FocalLengthIn35mmFilm",B.ay,v),41990,A.b6("SceneCaptureType",B.ay,v),41991,A.b6("GainControl",B.ay,v),41992,A.b6("Contrast",B.ay,v),41993,A.b6("Saturation",B.ay,v),41994,A.b6("Sharpness",B.ay,v),41995,A.b6("DeviceSettingDescription",B.ay,v),41996,A.b6("SubjectDistanceRange",B.ay,v),42016,A.b6("ImageUniqueID",B.ay,v),42032,A.b6("CameraOwnerName",B.ch,v),42033,A.b6("BodySerialNumber",B.ch,v),42034,A.b6("LensSpecification",B.ay,v),42035,A.b6("LensMake",B.ch,v),42036,A.b6("LensModel",B.ch,v),42037,A.b6("LensSerialNumber",B.ch,v),42240,A.b6("Gamma",B.eA,1),50341,A.b6("PrintIM",B.ay,v),59932,A.b6("Padding",B.ay,v),59933,A.b6("OffsetSchema",B.ay,v),65e3,A.b6("OwnerName",B.ch,v),65001,A.b6("SerialNumber",B.ch,v)],y.p,C.S("akV"))})
w($,"dv1","aRy",()=>C.JH(511))
w($,"dv2","cx6",()=>C.JH(511))
w($,"dv4","cx7",()=>A.cL4(2041))
w($,"dv5","cx8",()=>A.cL4(225))
w($,"dv3","qz",()=>C.JH(766))
x($,"dtD","cVz",()=>A.cJK(0,0,0))
x($,"dwn","ph",()=>C.JH(1))
x($,"dwo","qB",()=>A.d4L(D.T.gal($.ph()),0,null))
x($,"dwg","pg",()=>A.d6A(1))
x($,"dwh","qA",()=>J.cZp(D.dx.gal($.pg()),0,null))
x($,"dwi","ik",()=>C.d6D(1))
x($,"dwk","m5",()=>J.cxz(D.ct.gal($.ik()),0,null))
x($,"dwj","FZ",()=>A.d3l(D.ct.gal($.ik())))
x($,"dwd","aRB",()=>C.cA6(1))
x($,"dwe","cxa",()=>A.cNQ(D.df.gal($.aRB()),0))
x($,"dwb","cF1",()=>C.bdI(1))
x($,"dwc","cX6",()=>A.cNQ(D.hr.gal($.cF1()),0))
x($,"dwl","cF2",()=>A.db4(1))
x($,"dwm","cX8",()=>{var v=$.cF2()
return A.d3m(v.gal(v))})})()};
(a=>{a["cZQkSu35kA4nM3thUfa91mI7mi0="]=a.current})($__dart_deferred_initializers__);