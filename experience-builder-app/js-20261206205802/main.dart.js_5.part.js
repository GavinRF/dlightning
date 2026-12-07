((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
ajj(d){var x=new A.aZZ()
x.aEg(d)
return x},
aZZ:function aZZ(){this.a=$
this.b=0
this.c=2147483647},
bmi:function bmi(){},
ckA:function ckA(){},
bmj:function bmj(){},
ckB:function ckB(){},
cW4(d,e,f,g){var x=A.cwX(),w=A.cwX(),v=A.cwX(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aRI(d,f,x,w,v,u,t,s)
x.aKb(e,g)
x.aKa(B.nI)
return x},
cCf(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cwX(){return new A.bLq()},
d6n(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d6o(r,s)
v&2&&C.I(d)
d[t]=r}},
d6o(d,e){var x,w=0
do{x=A.pF(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.pF(w,1)},
cJ5(d){return d<256?B.N2[d]:B.N2[256+A.pF(d,7)]},
cxe(d,e,f,g,h){return new A.cev(d,e,f,g,h)},
pF(d,e){if(d>=0)return D.i.mH(d,e)
else return D.i.mH(d,e)+D.i.eg(2,(~e>>>0)+65536&65535)},
RU:function RU(d,e){this.a=d
this.b=e},
aRI:function aRI(d,e,f,g,h,i,j,k){var _=this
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
_.ak=_.ap=_.a7=_.a5=_.D=_.bv=_.bO=_.y2=_.y1=_.xr=$},
rN:function rN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bLq:function bLq(){this.c=this.b=this.a=$},
cev:function cev(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b03:function b03(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bmh:function bmh(){},
avH:function avH(){},
ad2:function ad2(d,e){this.a=d
this.b=e},
ajY(d,e,f,g){var x,w,v=new A.b09(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.ct(d))
x=J.dT(D.V.gan(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b09:function b09(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b0a:function b0a(){},
cvh(d,e){var x=e==null?32768:e
return new A.anL(new Uint8Array(x),d)},
anL:function anL(d,e){this.b=0
this.c=d
this.a=e},
b7W:function b7W(){},
aPi:function aPi(d,e){this.a=d
this.b=e},
ii:function ii(d){this.a=-1
this.b=d},
MA:function MA(d){this.a=d},
MB:function MB(d){this.a=d},
MC:function MC(d){this.a=d},
MD:function MD(d){this.a=d},
ME:function ME(d){this.a=d},
MF:function MF(d){this.a=d},
MH:function MH(d,e){this.a=d
this.b=e},
MI:function MI(d){this.a=d},
MJ:function MJ(d,e){this.a=d
this.b=e},
MK:function MK(d){this.a=d},
ML:function ML(d,e){this.a=d
this.b=e},
cUZ(d,e,f,g){var x=new A.Ff(new Uint8Array(4))
x.aE5(d,e,f,g)
return x},
xK:function xK(d){this.a=d},
adT:function adT(d){this.a=d},
Ff:function Ff(d){this.a=d},
aKY(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.Z6.h(0,f)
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
case 1:return D.i.Y(C.c8(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.c8(d),6)
case 2:return D.i.Y(C.c8(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.c8(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.c8(d),14)
case 2:return D.i.Y(C.c8(d),12)
case 3:return D.i.Y(C.c8(d),8)
case 4:return d
case 5:return C.c8(d)<<8>>>0
case 6:return D.i.Y(C.c8(d),9)
case 7:return D.i.Y(C.c8(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.c8(d),30)
case 2:return D.i.Y(C.c8(d),28)
case 3:return D.i.Y(C.c8(d),24)
case 4:return D.i.Y(C.c8(d),16)
case 5:return d
case 6:return D.i.Y(C.c8(d),25)
case 7:return D.i.Y(C.c8(d),17)
case 8:return D.i.Y(C.c8(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.c8(d),5)
case 2:return d<=0?0:D.i.Y(C.c8(d),3)
case 3:return d<=0?0:C.c8(d)<<1>>>0
case 4:return d<=0?0:C.c8(d)*516
case 5:return d<=0?0:C.c8(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.c8(d),15)
case 2:return d<=0?0:D.i.Y(C.c8(d),11)
case 3:return d<=0?0:D.i.Y(C.c8(d),7)
case 4:return d<=0?0:C.c8(d)<<1>>>0
case 5:return d<=0?0:C.c8(d)*131076
case 6:return D.i.Y(C.c8(d),8)
case 7:return d
case 8:return C.c8(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.c8(d),29)
case 2:return d<=0?0:D.i.Y(C.c8(d),27)
case 3:return d<=0?0:D.i.Y(C.c8(d),23)
case 4:return d<=0?0:D.i.Y(C.c8(d),16)
case 5:return d<=0?0:C.c8(d)<<1>>>0
case 6:return D.i.Y(C.c8(d),24)
case 7:return D.i.Y(C.c8(d),16)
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
mO:function mO(d,e){this.a=d
this.b=e},
acL:function acL(d,e){this.a=d
this.b=e},
WW(d){var x=new A.Ny(C.O(y.N,y.P))
x.aEh(d)
return x},
cu5(d){var x=new A.Ny(C.O(y.N,y.P))
x.mA(0,d)
return x},
Ny:function Ny(d){this.a=d},
azq:function azq(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ahi(d,e)},
ahi:function ahi(d,e){this.a=d
this.b=e},
tx:function tx(d){this.a=d},
b_d:function b_d(d){this.a=d},
cE0(d){var x=new A.q8(C.O(y.p,y.r),new A.tx(C.O(y.N,y.P)))
x.b7a(d)
return x},
q8:function q8(d,e){this.a=d
this.b=e},
b_e:function b_e(d){this.a=d},
b_f:function b_f(d){this.a=d},
cE7(d,e){var x=new A.GW(new Uint16Array(e))
x.aEm(d,e)
return x},
cE2(d,e){var x=new A.vM(new Uint32Array(e))
x.aEj(d,e)
return x},
cE3(d,e){var x,w=J.hk(e,y.i)
for(x=0;x<e;++x)w[x]=new A.PR(d.a9(),d.a9())
return new A.GS(w)},
cE6(d,e){var x=new A.GV(new Int16Array(e))
x.aEl(d,e)
return x},
cE4(d,e){var x=new A.GT(new Int32Array(e))
x.aEk(d,e)
return x},
cE5(d,e){var x,w,v,u,t=J.hk(e,y.i)
for(x=0;x<e;++x){w=d.a9()
v=$.i0()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lB()
u=w[0]
v[0]=d.a9()
t[x]=new A.PR(u,w[0])}return new A.GU(t)},
cE8(d,e){var x=new A.O8(new Float32Array(e))
x.aEn(d,e)
return x},
cE1(d,e){var x=new A.O7(new Float64Array(e))
x.aEi(d,e)
return x},
mR:function mR(d,e){this.a=d
this.b=e},
kl:function kl(){},
yo:function yo(d){this.a=d},
GR:function GR(d){this.a=d},
GW:function GW(d){this.a=d},
vM:function vM(d){this.a=d},
GS:function GS(d){this.a=d},
Bw:function Bw(d){this.a=d},
GV:function GV(d){this.a=d},
GT:function GT(d){this.a=d},
GU:function GU(d){this.a=d},
O8:function O8(d){this.a=d},
O7:function O7(d){this.a=d},
O9:function O9(d){this.a=d},
cBd(d){var x,w,v=new A.aO5()
if(!A.ctc(d))C.aI(A.cn("Not a bitmap file."))
d.d+=2
x=d.a9()
w=$.i0()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lB()
d.d+=4
w[0]=d.a9()
v.b=x[0]
return v},
ctc(d){if(d.c-d.d<2)return!1
return A.cB(d,null,0).ar()===19778},
cU1(d,e){var x,w,v,u,t=e==null?A.cBd(d):e,s=d.d,r=d.a9(),q=d.a9(),p=$.i0()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lB()
x=q[0]
p[0]=d.a9()
q=q[0]
w=d.ar()
v=d.ar()
u=B.R1[d.a9()]
d.a9()
p[0]=d.a9()
p[0]=d.a9()
p=d.a9()
d.a9()
s=new A.EU(t,x,q,r,w,v,u,p,s)
s.a5Q(d,e)
return s},
m4:function m4(d,e){this.a=d
this.b=e},
aO5:function aO5(){this.b=$},
EU:function EU(d,e,f,g,h,i,j,k,l){var _=this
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
V7:function V7(d){this.a=$
this.b=null
this.c=d},
aO4:function aO4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aRS:function aRS(d){this.a=$
this.b=null
this.c=d},
aRr:function aRr(){},
aRv:function aRv(){},
ahq:function ahq(d){this.c=d},
ak0:function ak0(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
ND:function ND(d,e){this.a=d
this.b=e},
G_:function G_(d,e){this.a=d
this.b=e},
ahr:function ahr(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cCW(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b0f(f,e)
case 2:return new A.ak2(f,g==null?1:g,e)
case 3:return new A.ak2(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b0d(f,x,e)
w.aEr(e,f,x)
return w
case 5:return new A.b0e(f,g==null?16:g,e)
case 6:return new A.ak0(f,g==null?32:g,!1,e)
case 7:return new A.ak0(f,g==null?32:g,!0,e)
default:throw C.t(A.cn("Invalid compression type: "+d.k(0)))}},
tl:function tl(d,e){this.a=d
this.b=e},
aV4:function aV4(){},
b0c:function b0c(){},
cXj(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cn("Incomplete huffman data"))
return}x=d.d
w=d.a9()
v=d.a9()
d.d+=4
u=d.a9()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cn("Invalid huffman table size"))
d.d+=4
s=C.c3(65537,0,!1,y.p)
r=J.k5(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ahs()
A.cXk(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cn("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cXg(s,w,v,r)
A.cXi(s,r,d,u,v,g,f)},
cXi(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.c([0,0],y.t),n=f.d+D.i.b6(g+7,8)
for(x=0;f.d<n;){A.cu7(o,f)
for(;w=o[1],w>=14;){v=e[D.i.mH(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cu8(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cn(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cu7(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.mH(o[0],w)&D.i.eg(1,s)-1)>>>0){o[1]=w
r=A.cu8(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cn(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.ex(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cu8(v.b,h,o,f,j,x,i)}else throw C.t(A.cn(p))}if(x!==i)throw C.t(A.cn("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cu8(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cu7(f,g)
x=f[1]-8
f[1]=x
w=D.i.mH(f[0],x)&255
if(i+w>j)throw C.t(A.cn(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cn(s))
i=t}return i},
cXg(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.i7(u,t)!==0)throw C.t(A.cn(n))
if(t>14){s=g[D.i.fO(u,t-14)]
if(s.a!==0)throw C.t(A.cn(n))
v=++s.b
r=s.c
if(r!=null){v=C.c3(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.c([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.ex(u,v)
for(p=D.i.ex(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cn(n))
s.a=t
s.b=e}}}},
cXk(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.c([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cn(s))
w=A.cCX(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cn(s))
v=A.cCX(8,p,d)+6
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cXh(h)},
cXh(d){var x,w,v,u,t,s=C.c3(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cu7(d,e){d[0]=((d[0]<<8|e.cr())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cCX(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.M(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.mH(e[0],x)&D.i.eg(1,d)-1)>>>0},
ahs:function ahs(){this.b=this.a=0
this.c=null},
cXl(d){var x=new A.aht(C.c([],y.m))
x.a5S(d)
return x},
cXm(d){var x=A.d6(d,!1,null,0)
if(x.a9()!==20000630)return!1
if(x.cr()!==2)return!1
if((x.pV()&4294967289)>>>0!==0)return!1
return!0},
aht:function aht(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cEr(d,e,f){var x=new A.ak1(d,C.c([],y.Q),C.O(y.N,y.n),B.EC,e)
x.aEa(d,e,f)
return x},
X1:function X1(){},
aV6:function aV6(d,e){this.a=d
this.b=e},
ak1:function ak1(d,e,f,g,h){var _=this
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
b0d:function b0d(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aDy:function aDy(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b0e:function b0e(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b0f:function b0f(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
ak2:function ak2(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aV5:function aV5(){this.a=null},
cDE(d){var x=new Uint8Array(d*3)
return new A.XO(A.cYd(d),d,null,new A.tV(x,d,3))},
cYc(d){return new A.XO(d.a,d.b,d.c,A.cFR(d.d))},
cYd(d){var x
for(x=1;x<=8;++x)if(D.i.eg(1,x)>=d)return x
return 0},
XO:function XO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
XP:function XP(){},
ak3:function ak3(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
aiD:function aiD(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
aYq:function aYq(){var _=this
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
cDX(d){var x,w,v,u
if(d.ar()!==0)return null
x=d.ar()
if(x>=3)return null
if(B.alp[x]===B.Fi)return null
w=d.ar()
v=J.hk(w,y.Y)
for(u=0;u<w;++u){J.M(d.a,d.d++)
J.M(d.a,d.d++)
J.M(d.a,d.d++);++d.d
d.ar()
d.ar()
v[u]=new A.ajB(d.a9(),d.a9())}return new A.b_a(w,v)},
O3:function O3(d,e){this.a=d
this.b=e},
b_a:function b_a(d,e){this.d=d
this.e=e},
ajB:function ajB(d,e){this.d=d
this.e=e},
b_9:function b_9(d,e,f,g,h,i,j,k,l){var _=this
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
ajA:function ajA(){this.b=this.a=null},
adZ:function adZ(d,e,f){this.e=d
this.f=e
this.r=f},
GC:function GC(){},
GD:function GD(d){this.a=d},
Y4:function Y4(d){this.a=d},
b0B:function b0B(){this.d=null},
BU:function BU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b0E(){var x=C.c3(4,null,!1,y.a7),w=C.c([],y.j),v=y.bT,u=J.vW(0,v)
v=J.vW(0,v)
return new A.b0D(new A.Ny(C.O(y.N,y.P)),x,w,u,v,C.c([],y.E))},
b0D:function b0D(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b0F:function b0F(d,e){this.a=d
this.b=e},
Sm:function Sm(d){this.a=d
this.b=0},
akc:function akc(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b0H:function b0H(){this.b=this.a=0},
b0I:function b0I(){this.r=this.f=$},
akd:function akd(d,e,f,g,h,i,j,k){var _=this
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
OI:function OI(){},
Pz:function Pz(d,e){this.a=d
this.b=e},
a_J:function a_J(d,e){this.a=d
this.b=e},
a_L:function a_L(){},
ak4:function ak4(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cuP(){var x=y.N
return new A.b0g(C.O(x,x),C.c([],y.d),C.c([],y.t))},
Ct:function Ct(d,e){this.a=d
this.b=e},
b9X:function b9X(){},
b0g:function b0g(d,e,f){var _=this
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
a_K:function a_K(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
Cu:function Cu(d,e){this.a=d
this.b=e},
IM:function IM(d){this.b=this.a=0
this.e=d},
b9Y:function b9Y(d){this.b=this.a=null
this.c=d},
b9Z:function b9Z(){},
aoY:function aoY(){this.a=null},
aoZ:function aoZ(){this.a=null},
ws:function ws(){},
ap0:function ap0(){this.a=null},
ap1:function ap1(){this.a=null},
ap4:function ap4(){this.a=null},
ap5:function ap5(){this.a=null},
a_Y:function a_Y(d){this.b=d},
ap3:function ap3(){this.c=null},
baI:function baI(){var _=this
_.w=_.r=_.f=_.e=$},
PH:function PH(d){this.a=d
this.c=null},
cvE(d){var x=new A.baK(C.O(y.p,y.a2))
x.aEH(d)
return x},
cvI(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.I(D.k.aB((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
baL(d,e){if(e===0)return 0
return D.i.I(D.i.aB(D.k.I(255*(1-(1-d/255)/(e/255))),0,255))},
baN(d,e){return D.i.I(D.i.aB(d+e-255,0,255))},
cvK(d,e){return D.i.I(D.i.aB(255-(255-e)*(255-d),0,255))},
baM(d,e){if(e===255)return 255
return D.k.I(D.k.aB(d/255/(1-e/255)*255,0,255))},
cvL(d,e){var x=d/255,w=e/255,v=1-w
return D.k.ae(255*(v*w*x+w*(1-v*(1-x))))},
cvG(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.ae(510*x*w)
else return D.k.ae(255*(1-2*(1-x)*(1-w)))},
cvM(d,e){if(e<128)return A.baL(d,2*e)
else return A.baM(d,2*(e-128))},
cvH(d,e){var x
if(e<128)return A.baN(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cvJ(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cvF(d,e){return D.k.ae(e+d-2*e*d/255)},
pk(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cGr(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a7)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.i6(b2,b2,B.aJ,0,B.bQ,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cn("PSD: unsupported bit depth: "+C.H(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gad(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.A();){j=x.gU(x)
n+=t
switch(b4){case B.a2P:j.saz(0,A.pk(r.c,n,t))
j.saM(A.pk(q.c,n,t))
j.saN(0,A.pk(p.c,n,t))
j.saJ(0,v?A.pk(o.c,n,t):255)
if(j.gaJ(j)!==0){j.saz(0,(j.gaz(j)+j.gaJ(j)-255)*255/j.gaJ(j))
j.saM((j.gaM()+j.gaJ(j)-255)*255/j.gaJ(j))
j.saN(0,(j.gaN(j)+j.gaJ(j)-255)*255/j.gaJ(j))}break
case B.a2R:i=A.pk(r.c,n,t)
h=A.pk(q.c,n,t)
g=A.pk(p.c,n,t)
f=v?A.pk(o.c,n,t):255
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
j.saM(a7[1])
j.saN(0,a7[2])
j.saJ(0,f)
break
case B.a2O:a8=A.pk(r.c,n,t)
f=k?A.pk(o.c,n,t):255
j.saz(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saJ(0,f)
break
case B.a2Q:a9=A.pk(r.c,n,t)
b0=A.pk(q.c,n,t)
e=A.pk(p.c,n,t)
b1=A.pk(b3.h(0,l?-1:3).c,n,t)
f=m?A.pk(o.c,n,t):255
a7=A.cLy(255-a9,255-b0,255-e,255-b1)
j.saz(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saJ(0,f)
break
default:throw C.t(A.cn("Unhandled color mode: "+C.H(b4)))}}return s},
u1:function u1(d,e){this.a=d
this.b=e},
baK:function baK(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
ap_:function ap_(){},
ap2:function ap2(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d1x(d,e){var x,w
switch(d){case"lsct":x=new A.ap3()
w=e.c-e.d
e.a9()
if(w>=12){if(e.iB(4)!=="8BIM")C.aI(A.cn("Invalid key in layer additional data"))
x.c=e.iB(4)}if(w>=16)e.a9()
return x
default:return new A.a_Y(e)}},
PI:function PI(){},
baJ:function baJ(){this.a=null},
a0_:function a0_(){},
u2:function u2(d,e,f){this.a=d
this.b=e
this.c=f},
ll:function ll(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_Z:function a_Z(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
PJ:function PJ(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
ap6:function ap6(){this.y=this.b=this.a=0},
yY(d,e){return(B.r7[d>>>8]<<17|B.r7[e>>>8]<<16|B.r7[d&255]<<1|B.r7[e&255])>>>0},
ri:function ri(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
baP:function baP(){this.b=this.a=null},
asO:function asO(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oi:function oi(d,e){this.a=d
this.b=e},
bjv:function bjv(){this.a=null
this.b=$},
bjH:function bjH(d){this.a=d
this.c=this.b=0},
asQ:function asQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cwi(d,e,f){var x=new A.bjJ(e,d),w=y.s
x.e=C.c3(e,null,!1,w)
x.f=C.c3(e,null,!1,w)
return x},
bjJ:function bjJ(d,e){var _=this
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
asR:function asR(d,e,f,g){var _=this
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
Kg:function Kg(d,e){this.a=d
this.b=e},
kR:function kR(d,e){this.a=d
this.b=e},
rz:function rz(d,e){this.a=d
this.b=e},
bjK:function bjK(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cF3(){return new A.b2m(new Uint8Array(4096))},
b2m:function b2m(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bjI:function bjI(){this.b=this.a=null
this.c=$},
cwA(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c3(8,null,!1,y.ak),s=C.c3(4,null,!1,y.Z)
return new A.bkY(d,e,new A.bl3(),new A.bl7(),new A.bl_(x,w),new A.bl9(v,u),t,s,new Uint8Array(4))},
cIs(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bkY:function bkY(d,e,f,g,h,i,j,k,l){var _=this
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
_.bv=null
_.a5=_.D=$
_.a7=null
_.ap=$},
bla:function bla(){},
cIp(d){var x=new A.a3h(d)
x.b=254
x.c=0
x.d=-8
return x},
a3h:function a3h(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f6(d,e,f){return D.i.jW(D.i.Y(d+2*e+f+2,2),32)},
d4G(d){var x,w=C.c([A.f6(J.M(d.a,d.d+-33),J.M(d.a,d.d+-32),J.M(d.a,d.d+-31)),A.f6(J.M(d.a,d.d+-32),J.M(d.a,d.d+-31),J.M(d.a,d.d+-30)),A.f6(J.M(d.a,d.d+-31),J.M(d.a,d.d+-30),J.M(d.a,d.d+-29)),A.f6(J.M(d.a,d.d+-30),J.M(d.a,d.d+-29),J.M(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.x8(x*32,4,w)},
d4y(d){var x=J.M(d.a,d.d+-33),w=J.M(d.a,d.d+-1),v=J.M(d.a,d.d+31),u=J.M(d.a,d.d+63),t=J.M(d.a,d.d+95),s=A.cB(d,null,0),r=s.JJ(),q=A.f6(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JJ()
r=A.f6(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.JJ()
q=A.f6(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JJ()
r=A.f6(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d4w(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.M(d.a,d.d+(w-32))+J.M(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.uO(v,u,u+4,x)}},
cwB(d,e){var x,w,v,u,t,s=255-J.M(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.M(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.pK()[v+J.M(d.a,d.d+(-32+u))]
J.cy(d.a,d.d+(x+u),t)}x+=32}},
d4E(d){A.cwB(d,4)},
d4F(d){A.cwB(d,8)},
d4D(d){A.cwB(d,16)},
d4C(d){var x,w=J.M(d.a,d.d+-1),v=J.M(d.a,d.d+31),u=J.M(d.a,d.d+63),t=J.M(d.a,d.d+95),s=J.M(d.a,d.d+-33),r=J.M(d.a,d.d+-32),q=J.M(d.a,d.d+-31),p=J.M(d.a,d.d+-30),o=J.M(d.a,d.d+-29)
d.m(0,96,A.f6(v,u,t))
x=A.f6(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.f6(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.f6(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.f6(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.f6(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.f6(o,p,q))},
d4B(d){var x,w=J.M(d.a,d.d+-32),v=J.M(d.a,d.d+-31),u=J.M(d.a,d.d+-30),t=J.M(d.a,d.d+-29),s=J.M(d.a,d.d+-28),r=J.M(d.a,d.d+-27),q=J.M(d.a,d.d+-26),p=J.M(d.a,d.d+-25)
d.m(0,0,A.f6(w,v,u))
x=A.f6(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.f6(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.f6(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.f6(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.f6(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.f6(q,p,p))},
d4I(d){var x=J.M(d.a,d.d+-1),w=J.M(d.a,d.d+31),v=J.M(d.a,d.d+63),u=J.M(d.a,d.d+-33),t=J.M(d.a,d.d+-32),s=J.M(d.a,d.d+-31),r=J.M(d.a,d.d+-30),q=J.M(d.a,d.d+-29),p=D.i.jW(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.jW(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.jW(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.jW(D.i.Y(r+q+1,1),32))
d.m(0,96,A.f6(v,w,x))
d.m(0,64,A.f6(w,x,u))
p=A.f6(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.f6(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.f6(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.f6(s,r,q))},
d4H(d){var x,w=J.M(d.a,d.d+-32),v=J.M(d.a,d.d+-31),u=J.M(d.a,d.d+-30),t=J.M(d.a,d.d+-29),s=J.M(d.a,d.d+-28),r=J.M(d.a,d.d+-27),q=J.M(d.a,d.d+-26),p=J.M(d.a,d.d+-25)
d.m(0,0,D.i.jW(D.i.Y(w+v+1,1),32))
x=D.i.jW(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.jW(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.jW(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.f6(w,v,u))
x=A.f6(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.f6(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.f6(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.f6(s,r,q))
d.m(0,99,A.f6(r,q,p))},
d4z(d){var x,w=J.M(d.a,d.d+-1),v=J.M(d.a,d.d+31),u=J.M(d.a,d.d+63),t=J.M(d.a,d.d+95)
d.m(0,0,D.i.jW(D.i.Y(w+v+1,1),32))
x=D.i.jW(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.jW(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.f6(w,v,u))
x=A.f6(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.f6(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d4x(d){var x=J.M(d.a,d.d+-1),w=J.M(d.a,d.d+31),v=J.M(d.a,d.d+63),u=J.M(d.a,d.d+95),t=J.M(d.a,d.d+-33),s=J.M(d.a,d.d+-32),r=J.M(d.a,d.d+-31),q=J.M(d.a,d.d+-30),p=D.i.jW(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.jW(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.jW(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.jW(D.i.Y(u+v+1,1),32))
d.m(0,3,A.f6(s,r,q))
d.m(0,2,A.f6(t,s,r))
p=A.f6(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.f6(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.f6(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.f6(u,v,w))},
d4T(d){var x
for(x=0;x<16;++x)d.pO(x*32,16,d,-32)},
d4R(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.M(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.uO(u,t,t+16,v)
x+=32}},
bl1(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.uO(w,v,v+16,d)}},
d4J(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.M(d.a,d.d+(-1+w*32))+J.M(d.a,d.d+(w-32))
A.bl1(D.i.Y(x,5),d)},
d4L(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.M(d.a,d.d+(-1+w*32))
A.bl1(D.i.Y(x,4),d)},
d4K(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.M(d.a,d.d+(w-32))
A.bl1(D.i.Y(x,4),d)},
d4M(d){A.bl1(128,d)},
d4U(d){var x
for(x=0;x<8;++x)d.pO(x*32,8,d,-32)},
d4S(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.M(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.uO(u,t,t+8,v)
x+=32}},
bl2(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.uO(w,v,v+8,d)}},
d4N(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.M(d.a,d.d+(w-32))+J.M(d.a,d.d+(-1+w*32))
A.bl2(D.i.Y(x,4),d)},
d4O(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.M(d.a,d.d+(w-32))
A.bl2(D.i.Y(x,3),d)},
d4P(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.M(d.a,d.d+(-1+w*32))
A.bl2(D.i.Y(x,3),d)},
d4Q(d){A.bl2(128,d)},
Dp(d,e,f,g,h){var x=e+f+g*32,w=J.M(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bl0(d,e,f,g,h){A.Dp(d,0,0,e,f+g)
A.Dp(d,0,1,e,f+h)
A.Dp(d,0,2,e,f-h)
A.Dp(d,0,3,e,f-g)},
d4A(){var x,w,v,u
if(!$.cIq){for(x=-255;x<=255;++x){w=$.aLE()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.csj()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.csk()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.csl()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.pK()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cIq=!0}},
bkZ:function bkZ(){},
d4v(){var x,w=J.k5(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a3g(w)},
d58(){var x,w,v,u,t=new Uint8Array(3),s=J.k5(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.k5(8,x)
for(u=0;u<8;++u)v[u]=A.d4v()
s[w]=v}D.V.j4(t,0,3,255)
return new A.bl8(t,s)},
bl3:function bl3(){this.d=$},
bl7:function bl7(){},
bl9:function bl9(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a3g:function a3g(d){this.a=d},
bl8:function bl8(d,e){this.a=d
this.b=e},
bl_:function bl_(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
Ks:function Ks(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
att:function att(){this.b=this.a=0},
atv:function atv(d,e,f){this.a=d
this.b=e
this.c=f},
atu:function atu(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
atw:function atw(d,e,f){this.a=d
this.b=e
this.c=f},
cwC(d,e){var x,w=C.c([],y.A),v=C.c([],y.F),u=new Uint32Array(2),t=new A.atr(d,u)
u=t.d=J.dT(D.cs.gan(u),0,null)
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
return new A.a3i(t,e,w,v)},
Dq(d,e){return D.i.Y(d+D.i.eg(1,e)-1,e)},
a3i:function a3i(d,e,f,g){var _=this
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
ak5:function ak5(d,e,f,g){var _=this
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
atr:function atr(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bl4:function bl4(d,e){this.a=d
this.b=e},
bl5(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
zA(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
Ku(d){if(d<0)return 0
if(d>255)return 255
return d},
bl6(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d4V(d,e,f){return 4278190080},
d4W(d,e,f){return e},
d50(d,e,f){return d[f]},
d51(d,e,f){return d[f+1]},
d52(d,e,f){return d[f-1]},
d53(d,e,f){var x=d[f]
return A.zA(A.zA(e,d[f+1]),x)},
d54(d,e,f){return A.zA(e,d[f-1])},
d55(d,e,f){return A.zA(e,d[f])},
d56(d,e,f){return A.zA(d[f-1],d[f])},
d57(d,e,f){return A.zA(d[f],d[f+1])},
d4X(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.zA(A.zA(e,x),A.zA(w,v))},
d4Y(d,e,f){var x=d[f],w=d[f-1]
return A.bl6(x>>>24,e>>>24,w>>>24)+A.bl6(x>>>16&255,e>>>16&255,w>>>16&255)+A.bl6(x>>>8&255,e>>>8&255,w>>>8&255)+A.bl6(x&255,e&255,w&255)<=0?x:e},
d4Z(d,e,f){var x=d[f],w=d[f-1]
return(A.Ku((e>>>24)+(x>>>24)-(w>>>24))<<24|A.Ku((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.Ku((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.Ku((e&255)+(x&255)-(w&255)))>>>0},
d5_(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.zA(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.Ku(u+D.i.b6(u-(t>>>24),2))<<24|A.Ku(x+D.i.b6(x-(t>>>16&255),2))<<16|A.Ku(w+D.i.b6(w-(t>>>8&255),2))<<8|A.Ku(v+D.i.b6(v-(t&255),2)))>>>0},
Kt:function Kt(d,e){this.a=d
this.b=e},
ats:function ats(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
blR:function blR(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a3q:function a3q(){},
ak6:function ak6(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cDT(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.ajk(x,w,new Int16Array(128))
x.Z7(0)
return x},
cYp(){var x,w=J.k5(5,y.x)
for(x=0;x<5;++x)w[x]=A.cDT()
return new A.XV(w)},
ajk:function ajk(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
XV:function XV(d){this.a=d},
Rv:function Rv(d,e){this.a=d
this.b=e},
atO:function atO(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
ak7:function ak7(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
atN:function atN(){this.b=this.a=null},
cDW(d){return new A.Y6(d.a,d.b,D.V.jK(d.c,0))},
b_8:function b_8(d,e){this.a=d
this.b=e},
Y6:function Y6(d,e,f){this.a=d
this.b=e
this.c=f},
i6(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.mS(null,null,null,d,k,h,g,0)
x.gj5().push(x)
x.abq(o,i,e,f,j,l,m,n,p)
return x},
Ob(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.WW(t)
x=d.c
x=x==null?u:A.cDW(x)
w=d.w
v=d.r
t=new A.mS(u,x,t,u,v,w,d.y,d.z)
t.aEq(d,e,f,g)
return t},
By(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pn(0,f)
x=d.e
x=x==null?t:A.WW(x)
w=d.c
w=w==null?t:A.cDW(w)
v=d.w
u=d.r
s=new A.mS(s,w,x,t,u,v,d.y,d.z)
s.aEo(d,e,f)
return s},
ait:function ait(d,e){this.a=d
this.b=e},
mS:function mS(d,e,f,g,h,i,j,k){var _=this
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
b_W:function b_W(d,e){this.a=d
this.b=e},
b_V:function b_V(){},
mb:function mb(){},
cYY(d,e,f){return new A.Oe(new Uint16Array(d*e*f),d,e,f)},
Oe:function Oe(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
cYZ(d,e,f){return new A.Of(new Float32Array(d*e*f),d,e,f)},
Of:function Of(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yc:function Yc(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yd:function Yd(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ye:function Ye(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yf:function Yf(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Og:function Og(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Oh:function Oh(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Oi:function Oi(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cZ_(d,e,f){return new A.Oj(new Uint32Array(d*e*f),d,e,f)},
Oj:function Oj(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ok:function Ok(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cEb(d,e,f){return new A.Ol(new Uint8Array(d*e*f),null,d,e,f)},
Ol:function Ol(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
ak8:function ak8(d,e){this.a=d
this.b=e},
b8v:function b8v(){},
anZ:function anZ(d,e,f){this.c=d
this.a=e
this.b=f},
ao_:function ao_(d,e,f){this.c=d
this.a=e
this.b=f},
ao0:function ao0(d,e,f){this.c=d
this.a=e
this.b=f},
ao1:function ao1(d,e,f){this.c=d
this.a=e
this.b=f},
ao2:function ao2(d,e,f){this.c=d
this.a=e
this.b=f},
ao3:function ao3(d,e,f){this.c=d
this.a=e
this.b=f},
ao5:function ao5(d,e,f){this.c=d
this.a=e
this.b=f},
a_h:function a_h(d,e,f){this.c=d
this.a=e
this.b=f},
cFR(d){return new A.tV(new Uint8Array(C.ct(d.c)),d.a,d.b)},
tV:function tV(d,e,f){this.c=d
this.a=e
this.b=f},
cvp(d){return new A.Ix(-1,0,-d.c,d)},
Ix:function Ix(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvq(d){return new A.Iy(-1,0,-d.c,d)},
Iy:function Iy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvr(d){return new A.Iz(-1,0,-d.c,d)},
Iz:function Iz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvs(d){return new A.IA(-1,0,-d.c,d)},
IA:function IA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvt(d){return new A.IB(-1,0,-d.c,d)},
IB:function IB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvu(d){return new A.IC(-1,0,-d.c,d)},
IC:function IC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
tZ(d,e,f,g,h){d.fT(0,e-1,f)
return new A.b9z(d,e,e+g-1,f+h-1)},
b9z:function b9z(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a_D(d){return new A.ID(-1,0,0,-1,0,d)},
ID:function ID(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cvv(d){return new A.IE(-1,0,-d.c,d)},
IE:function IE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_E(d){return new A.IF(-1,0,0,-2,0,d)},
IF:function IF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cvw(d){return new A.IG(-1,0,-d.c,d)},
IG:function IG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_F(d){return new A.IH(-1,0,0,-(d.c<<2>>>0),d)},
IH:function IH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9A(d){return new A.II(-1,0,-d.c,d)},
II:function II(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fa:function fa(){},
dea(d,e){switch(e.a){case 0:A.aL9(d)
break
case 1:A.ded(d)
break
case 2:A.deb(d)
break}return d},
ded(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj5().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b6(q,2)
t=d.a
if((t==null?i:t.geD())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dR(m,n,i)
if(l==null)l=new A.fa()
t=u.a
k=t==null?i:t.dR(m,o,i)
if(k==null)k=new A.fa()
j=l.ge0(l)
l.se0(0,k.ge0(k))
k.se0(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dR(m,n,i)
if(l==null)l=new A.fa()
t=u.a
k=t==null?i:t.dR(m,o,i)
if(k==null)k=new A.fa()
j=l.gaz(l)
l.saz(0,k.gaz(k))
k.saz(0,j)
j=l.gaM()
l.saM(k.gaM())
k.saM(j)
j=l.gaN(l)
l.saN(0,k.gaN(k))
k.saN(0,j)
j=l.gaJ(l)
l.saJ(0,k.gaJ(k))
k.saJ(0,j)}}return d},
aL9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj5().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b6(r,2)
t=d.a
if((t==null?h:t.geD())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dR(l,n,h)
if(k==null)k=new A.fa()
t=u.a
j=t==null?h:t.dR(m,n,h)
if(j==null)j=new A.fa()
i=k.ge0(k)
k.se0(0,j.ge0(j))
j.se0(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dR(l,n,h)
if(k==null)k=new A.fa()
t=u.a
j=t==null?h:t.dR(m,n,h)
if(j==null)j=new A.fa()
i=k.gaz(k)
k.saz(0,j.gaz(j))
j.saz(0,i)
i=k.gaM()
k.saM(j.gaM())
j.saM(i)
i=k.gaN(k)
k.saN(0,j.gaN(j))
j.saN(0,i)
i=k.gaJ(k)
k.saJ(0,j.gaJ(j))
j.saJ(0,i)}}return d},
deb(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj5().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b6(q,2)
if((s?g:t.geD())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dR(k,m,g)
if(j==null)j=new A.fa()
t=u.a
i=t==null?g:t.dR(l,o,g)
if(i==null)i=new A.fa()
h=j.ge0(j)
j.se0(0,i.ge0(i))
i.se0(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dR(k,m,g)
if(j==null)j=new A.fa()
t=u.a
i=t==null?g:t.dR(l,o,g)
if(i==null)i=new A.fa()
h=j.gaz(j)
j.saz(0,i.gaz(i))
i.saz(0,h)
h=j.gaM()
j.saM(i.gaM())
i.saM(h)
h=j.gaN(j)
j.saN(0,i.gaN(i))
i.saN(0,h)
h=j.gaJ(j)
j.saJ(0,i.gaJ(i))
i.saJ(0,h)}}return d},
aWI:function aWI(d,e){this.a=d
this.b=e},
cn(d){return new A.Yg(d)},
Yg:function Yg(d){this.a=d},
d6(d,e,f,g){var x=J.am(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.mf(d,g,Math.min(w,x),g,e)},
cB(d,e,f){var x=d.a,w=d.d,v=J.bM(x),u=e==null?d.c:d.d+f+e
return new A.mf(x,d.b,Math.min(v,u),w+f,d.e)},
mf:function mf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qm(d,e){return new A.anK(d,new Uint8Array(e))},
anK:function anK(d,e){this.a=0
this.b=d
this.c=e},
PR:function PR(d,e){this.a=d
this.b=e},
cFv(d){return new Int8Array(d)},
d_S(d){return new Uint16Array(d)},
d4o(d){throw C.t(C.bq("Uint64List not supported on the web."))},
cZb(d,e,f){return J.csL(d,e,f)},
cI6(d,e){return J.oD(d,e,null)},
cXN(d){return J.csI(d,0,null)},
cXO(d){return d.Zq(0,0,null)},
den(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
xm(d,e){var x,w,v=J.am(d),u=v.gv(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hc[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hc[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hc[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hc[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hc[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hc[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hc[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hc[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hc[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cyc(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc0(0)
if(k==null)k=e.gbP(0)
if(h==null)h=d.gc0(0)<e.gc0(0)?d.gc0(0):e.gc0(0)
if(g==null)g=d.gbP(0)<e.gbP(0)?d.gbP(0):e.gbP(0)
x=f===B.uM
if(!x&&d.goG())d=d.a_8(d.gnT())
w=k/g
v=l/h
u=y.p
t=J.k5(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.I(s*w)
r=J.k5(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.I(q*v)
if(x)A.d8Y(e,d,i,j,h,g,r,t,null,B.CR)
else A.d8r(e,d,i,j,h,g,r,t,f,!1,null,B.CR)
return d},
d8Y(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dR(t,s,x)
if(x==null)x=new A.fa()
e.tI(f+u,v,x)}},
d8r(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dR(t,s,x)
if(x==null)x=new A.fa()
A.ddR(e,f+u,v,x,null,l,!1,n,o)}},
ddR(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.anc(a6,a7))return a5
if(b0===B.uM||a5.goG())if(a5.anc(a6,a7)){a5.mG(a6,a7).hC(0,a8)
return a5}x=a8.ghM()
w=a8.ghB()
v=a8.ghI()
u=a8.gv(a8)<4?1:a8.ghQ()
t=a9==null?u:a9
if(t===0)return a5
s=a5.mG(a6,a7)
r=s.ghM()
q=s.ghB()
p=s.ghI()
o=s.ghQ()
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
s.shM(x*t+r*o*a4)
s.shB(w*t+q*o*a4)
s.shI(v*t+p*o*a4)
s.shQ(t+o*a4)
return a5},
de3(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaJ(0)===0)return d
x=D.k.aB(Math.min(g,h),0,d.gc0(0)-1)
w=D.k.aB(Math.min(i,j),0,d.gbP(0)-1)
v=D.k.aB(Math.max(g,h),0,d.gc0(0)-1)-x+1
u=D.k.aB(Math.max(i,j),0,d.gbP(0)-1)-w+1
if(e)t=f.gaJ(0)===255
else t=!0
if(t){s=d.a.nZ(0,x,w,v,u)
for(t=s.a;s.A();)t.hC(0,f)}else{r=f.gaJ(0)/255
s=d.a.nZ(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.A();){l=m.gaz(m)
k=!D.V.gai(t)?t[0]:0
m.saz(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaJ(m)
m.saJ(0,k*(1-(p?t[3]:255)))}}return d},
cXn(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.X2(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.X2(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.X2(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.X2(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.X3(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.X3(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.X3(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.X3(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.X2(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.X3(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.X2(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.X3(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
X2(d,e,f){var x,w,v,u,t=$.oB()
t.$flags&2&&C.I(t)
t[0]=d
x=$.pL()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
X3(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cM7(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b0E().aqo(d))return new A.OI()
x=new A.a_K(A.cuP())
if(x.Di(d))return x
w=new A.aYq()
w.f=A.d6(d,!1,n,0)
w.a=new A.aiD(C.c([],y.b))
if(w.a9R())return w
v=new A.atN()
if(v.Di(d))return v
u=new A.bjI()
if(u.XH(A.d6(d,!1,n,0))!=null)return u
if(A.cvE(d).c===943870035)return new A.baJ()
if(A.cXm(d))return new A.aV5()
if(A.ctc(A.d6(d,!1,n,0)))return new A.V7(!1)
t=new A.bjv()
s=A.d6(d,!1,n,0)
r=t.a=new A.asO(B.tW)
r.mA(0,s)
if(r.anF())return t
q=new A.ajA()
r=A.d6(d,!1,n,0)
q.a=r
r=A.cDX(r)
q.b=r
if(r!=null)return q
p=new A.baP()
if(p.jZ(d)!=null)return p
o=new A.b9Y(C.c([],y.T))
if(o.Di(d))return o
return n},
com(d){var x=A.cM7(d)
return x==null?null:x.l7(0,d,null)},
dgv(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cxw==null){x=$.cxw=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cxw,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
der(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aK(0,274)){x=d8.h(0,d7).gfX(0)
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
r=A.i6(d6,d6,B.aJ,0,B.bQ,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.WW(d8)
r.gt2().h(0,d7).sfX(0,d6)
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
e=n[D.i.i7(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.i7(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eL(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eL(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eL(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eL(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eL(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eL(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eL(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eL(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.i7(g,l)
b2=D.i.i7(g,a8)
b3=D.i.i7(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.i7(d,m)
b7=D.i.i7(d,a7)
b8=D.i.i7(d,a9)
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
if(a0!=null)a0.eL(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eL(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eL(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eL(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eL(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eL(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eL(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eL(d,g,c1,c2,c3)}++d}++g}break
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
b1=D.i.i7(g,l)
b2=D.i.i7(g,a8)
b3=D.i.i7(g,b0)
c8=D.i.i7(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.i7(d,m)
b7=D.i.i7(d,a7)
b8=D.i.i7(d,a9)
d1=D.i.i7(d,c6)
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
if(d0!=null)d0.eL(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eL(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eL(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eL(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eL(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eL(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eL(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eL(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cn("Unsupported color mode"))}return r},
d5s(d,e,f,g,h,i){A.d5p(i,d,e,f,g,h,!0,i)},
d5t(d,e,f,g,h,i){A.d5q(i,d,e,f,g,h,!0,i)},
d5r(d,e,f,g,h,i){A.d5o(i,d,e,f,g,h,!0,i)},
Ru(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.M(d.a,d.d+x)
v=J.M(e.a,e.d+x)
J.cy(f.a,f.d+x,w+v)}},
d5p(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.d6(d,!1,v,u),r=A.d6(d,!1,v,u),q=A.cB(r,v,0)
if(h===0){r.m(0,0,J.M(s.a,s.d))
A.Ru(A.cB(s,v,1),q,A.cB(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Ru(s,A.cB(q,v,x),r,1,!0)
A.Ru(A.cB(s,v,1),q,A.cB(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d5q(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.d6(d,!1,x,w),t=A.d6(k,!1,x,w),s=A.cB(t,x,0)
if(h===0){t.m(0,0,J.M(u.a,u.d))
A.Ru(A.cB(u,x,1),s,A.cB(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.Ru(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d5o(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.d6(d,!1,s,r),o=A.d6(k,!1,s,r),n=A.cB(o,s,0)
if(h===0){o.m(0,0,J.M(p.a,p.d))
A.Ru(A.cB(p,s,1),n,A.cB(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Ru(p,A.cB(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.M(n.a,n.d+(w-1))+J.M(n.a,n.d+v)-J.M(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.M(p.a,p.d+w)
J.cy(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dcg(d){var x="ifd0",w=A.By(d,!1,!1)
if(!d.gt2().h(0,x).a.aK(0,274)||d.gt2().h(0,x).gfX(0)===1)return w
w.e=A.WW(d.gt2())
w.gt2().h(0,x).sfX(0,null)
switch(d.gt2().h(0,x).gfX(0)){case 2:return A.aL9(w)
case 3:return A.dea(w,B.ah6)
case 4:return A.aL9(A.LB(w,180))
case 5:return A.aL9(A.LB(w,90))
case 6:return A.LB(w,90)
case 7:return A.aL9(A.LB(w,-90))
case 8:return A.LB(w,-90)}return w},
cLG(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goG()
if(d.gt2().h(0,"ifd0").a.aK(0,274)&&d.gt2().h(0,"ifd0").gfX(0)!==1)d=A.dcg(d)
x=D.k.ae(e*(d.gbP(0)/d.gc0(0)))
if(e<=0)e=D.k.ae(x*(d.gc0(0)/d.gbP(0)))
w=x
if(e===d.gc0(0)&&x===d.gbP(0))return A.By(d,!1,!1)
v=new Int32Array(e)
u=d.gc0(0)/e
for(t=0;t<e;++t)v[t]=D.k.I(t*u)
s=d.gj5().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.c([],r):o)[p]
m=A.Ob(n,x,!0,e)
l=q==null
if(!l)q.ma(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geD())!=null)for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.mG(l,g)
l=D.k.I(l.ge0(l))}if(l==null)l=0
k=m.a
if(k!=null)k.ln(t,h,l)}}else for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dR(l,g,f)
m.tI(t,h,l==null?new A.fa():l)}}}q.toString
return q},
LB(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goG()
if(D.i.ah(a6,90)===0)switch(D.i.b6(a6,90)){case 1:return A.dbj(a7)
case 2:return A.dbh(a7)
case 3:return A.dbi(a7)
default:return A.By(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gc0(0)
t=a7.gc0(0)
s=a7.gbP(0)
r=a7.gbP(0)
q=0.5*a7.gc0(0)
p=0.5*a7.gbP(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gj5().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.c([],u):j)[k]
t=l==null
h=t?a5:l.BT()
if(h==null){g=D.k.I(s)
h=A.Ob(a7,D.k.I(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gad(t);t.A();){f=t.gU(t)
e=f.gi3(f)
d=f.gil(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.tI(e,d,i.avD(a1,a2,B.aku))}}l.toString
return l},
dbj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj5(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=v==null
r=s?k:v.BT()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Ob(t,q==null?0:q,!0,o)}if(s)v=r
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
s=s==null?k:s.dR(m,n-l,k)
r.tI(l,m,s==null?new A.fa():s);++l}++m}}v.toString
return v},
dbh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj5(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.BT()
if(n==null)n=A.By(t,!0,!0)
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
r=r==null?k:r.dR(p-l,s,k)
n.tI(l,m,r==null?new A.fa():r);++l}++m}}v.toString
return v},
dbi(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj5(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.BT()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Ob(t,p==null?0:p,!0,n)}if(s)v=q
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
p=p==null?k:p.dR(s,l,k)
q.tI(l,m,p==null?new A.fa():p);++l}++m}}v.toString
return v},
dcF(a8,a9,b0,b1,b2){var x,w=a8.gi3(a8)-a9,v=a8.gil(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gi3(a8)+1-a9,s=a8.gil(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gi3(a8)+1-a9,p=a8.gil(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gi3(a8)-a9,m=a8.gil(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gi3(a8)+0.5-a9,j=a8.gil(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gi3(a8)+0.5-a9,g=a8.gil(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gi3(a8)-a9,d=a8.gil(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gi3(a8)+1-a9,a2=a8.gil(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gi3(a8)+0.5-a9,a5=a8.gil(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cnn(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dhm(d){$.czI().m(0,0,d)
return $.cQL()[0]},
cNt(d,e,f,g){return(D.i.aB(d,0,255)|D.i.aB(e,0,255)<<8|D.i.aB(f,0,255)<<16|D.i.aB(g,0,255)<<24)>>>0},
uF(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gdq(),q=d.geD(),p=q==null?null:q.gdq()
if(p==null)p=d.gdq()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gj8():d.h(0,0)
e.m(0,0,A.aKY(C.kV(d.h(0,0))?D.k.eA(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aKY(d.h(0,v),p,r))
else if(x===2){u=A.aKY(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aKY(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aKY(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
pG(d,e,f,g,h){var x,w,v=d.geD(),u=v==null?null:v.gdq()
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
h.hC(0,d)
return h}switch(f.a){case 3:if(v)w=new A.xK(new Uint8Array(g))
else w=h
return A.uF(d,w,e)
case 0:return A.uF(d,v?new A.MH(g,0):h,e)
case 1:return A.uF(d,v?new A.MJ(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.ML(g,new Uint8Array(v))}else w=h
return A.uF(d,w,e)
case 4:if(v)w=new A.MI(new Uint16Array(g))
else w=h
return A.uF(d,w,e)
case 5:if(v)w=new A.MK(new Uint32Array(g))
else w=h
return A.uF(d,w,e)
case 6:if(v)w=new A.MF(new Int8Array(g))
else w=h
return A.uF(d,w,e)
case 7:if(v)w=new A.MD(new Int16Array(g))
else w=h
return A.uF(d,w,e)
case 8:if(v)w=new A.ME(new Int32Array(g))
else w=h
return A.uF(d,w,e)
case 9:if(v)w=new A.MA(new Uint16Array(g))
else w=h
return A.uF(d,w,e)
case 10:if(v)w=new A.MB(new Float32Array(g))
else w=h
return A.uF(d,w,e)
case 11:if(v)w=new A.MC(new Float64Array(g))
else w=h
return A.uF(d,w,e)}},
jU(d){return 0.299*d.gaz(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cLy(d,e,f,g){var x=1-g/255
return C.c([D.k.ae(255*(1-d/255)*x),D.k.ae(255*(1-e/255)*x),D.k.ae(255*(1-f/255)*x)],y.t)},
hg(d){var x,w,v,u=$.czH()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cQJ()[0]
if(d===0)return x>>>16
if($.i4==null)A.j1()
w=$.cDl.dm()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.cXL(x)},
cXL(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.mH(t+(D.i.ex(1,x-1)-1)+(D.i.fO(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
j1(){var x,w,v,u,t=$.i4
if(t!=null)return t
x=new Uint32Array(65536)
$.i4=J.csI(D.cs.gan(x),0,null)
t=new Uint16Array(512)
$.cDl.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.cXM(w)
t=$.i4
t.toString
return t},
cXM(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[72]
A=a.updateHolder(c[69],A)
B=c[73]
A.aZZ.prototype={
aEg(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.ex(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.bmi.prototype={}
A.ckA.prototype={
b9m(d,e,f,g){var x,w,v,u,t,s=null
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
return!1}if(s!=null)e.kY(s)
x=new A.anL(new Uint8Array(32768),B.ly)
new A.b03(d,x).aTa()
s=J.dT(D.V.gan(x.c),x.c.byteOffset,x.b)
d.a9()}if(s!=null)e.kY(s)
return!0}}
A.bmj.prototype={}
A.ckB.prototype={
ali(d,e){var x=A.cvh(B.jQ,32768)
this.alk(A.ajY(d,B.ly,null,null),x,e,!1,null)
return x.SW()},
alk(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.jQ
x=(D.i.aB(15,0,15)-8<<4|8)>>>0
e.ba(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.ba(u)
t=d.c
s=A.den(d)
d.c=t
u=f==null?6:f
A.cW4(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.jQ){e.ba(r)
e.ba(q)
e.ba(p)
e.ba(u)}else{e.ba(u)
e.ba(p)
e.ba(q)
e.ba(r)}}}
A.RU.prototype={
P(){return"_DeflateFlushMode."+this.b}}
A.aRI.prototype={
aKb(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aMR(d)
if(x==null)return!1
$.vo.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.eg(1,e)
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
u.c=$.cQt()
u=t.R8
u.a=w
u.c=$.cQs()
u=t.RG
u.a=v
u.c=$.cQr()
t.ak=t.ap=0
t.a7=8
t.aby()
t.ay=2*t.Q
D.du.j4(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aKa(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Vh()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.ud&&t.c!==666
else s=w}else s=w
if(s){switch($.vo.dm().e){case 0:v=t.aKe(d)
break
case 1:v=t.aKc(d)
break
case 2:v=t.aKd(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.bWO){t.kr(2,3)
t.BC(256,B.qW)
t.aiI()
s=t.a7
s===$&&C.a()
x=t.ak
x===$&&C.a()
if(1+s+10-x<9){t.kr(2,3)
t.BC(256,B.qW)
t.aiI()}t.a7=7}else{t.agk(0,0,!1)
if(d===B.bWP){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Vh()}}if(d!==B.nI)return 0
return 1},
aby(){var x=this,w=x.p1
w===$&&C.a()
D.du.j4(w,0,572,0)
w=x.p2
w===$&&C.a()
D.du.j4(w,0,60,0)
w=x.p3
w===$&&C.a()
D.du.j4(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a5=x.bv=x.D=0},
Xr(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cCf(d,v[t+1],v[t],r))++t
if(A.cCf(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
aew(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aGm(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.aew(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.aew(x,u)
v.RG.Uz(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.y4[w]*2+1]!==0)break}u=v.bv
u===$&&C.a()
v.bv=u+(3*(w+1)+5+5+4)
return w},
b0H(d,e,f){var x,w,v,u=this
u.kr(d-257,5)
x=e-1
u.kr(x,5)
u.kr(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kr(v[B.y4[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.af4(v,d-1)
v=u.p2
v===$&&C.a()
u.af4(v,x)},
af4(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kr(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kr(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kr(q[32]&65535,q[33]&65535)
n.kr(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kr(q[34]&65535,q[35]&65535)
n.kr(t-3,3)}else{q===$&&C.a()
n.kr(q[36]&65535,q[37]&65535)
n.kr(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aYU(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.V.ec(x,w,w+f,d,e)
v.x=v.x+f},
p6(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
BC(d,e){var x=d*2
this.kr(e[x]&65535,e[x+1]&65535)},
kr(d,e){var x,w=this,v=w.ak
v===$&&C.a()
x=w.ap
if(v>16-e){x===$&&C.a()
v=w.ap=(x|D.i.ex(d,v)&65535)>>>0
w.p6(v)
w.p6(A.pF(v,8))
w.ap=A.pF(d,16-w.ak)
w.ak=w.ak+(e-16)}else{x===$&&C.a()
w.ap=(x|D.i.ex(d,v)&65535)>>>0
w.ak=v+e}},
GF(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bO
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.pF(d,8)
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
r[x]=w+1}else{r=s.a5
r===$&&C.a()
s.a5=r+1
r=s.p1
r===$&&C.a()
x=(B.Nv[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cJ5(d-1)*2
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
u+=w[t*2]*(5+B.qR[t])}u=A.pF(u,3)
w=s.a5
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a7K(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.BC(u,d)
else{t=B.Nv[u]
r.BC(t+256+1,d)
s=B.Ke[t]
if(s!==0)r.kr(u-B.aE4[t],s);--v
t=A.cJ5(v)
r.BC(t,e)
s=B.qR[t]
if(s!==0)r.kr(v-B.b2p[t],s)}}while(x<r.y2)}r.BC(256,d)
r.a7=d[513]},
awE(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.pF(u,2)?0:1},
aiI(){var x=this,w=x.ak
w===$&&C.a()
if(w===16){w=x.ap
w===$&&C.a()
x.p6(w)
x.p6(A.pF(w,8))
x.ak=x.ap=0}else if(w>=8){w=x.ap
w===$&&C.a()
x.p6(w)
x.ap=A.pF(x.ap,8)
x.ak=x.ak-8}},
a6B(){var x=this,w=x.ak
w===$&&C.a()
if(w>8){w=x.ap
w===$&&C.a()
x.p6(w)
x.p6(A.pF(w,8))}else if(w>0){w=x.ap
w===$&&C.a()
x.p6(w)}x.ak=x.ap=0},
vV(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.awE()
s.p4.Uz(s)
s.R8.Uz(s)
v=s.aGm()
w=s.bv
w===$&&C.a()
u=A.pF(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.pF(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.agk(x,r,d)
else if(t===u){s.kr(2+(d?1:0),3)
s.a7K(B.qW,B.NV)}else{s.kr(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b0H(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a7K(x,r)}s.aby()
if(d)s.a6B()
s.fr=s.id
s.Vh()},
aKe(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.ud;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.VF()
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
s.vV(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.vV(!1)}r=d===B.nI
s.vV(r)
return r?3:1},
agk(d,e,f){var x,w=this
w.kr(f?1:0,3)
w.a6B()
w.a7=8
w.p6(e)
w.p6(A.pF(e,8))
x=(~e>>>0)+65536&65535
w.p6(x)
w.p6(A.pF(x,8))
x=w.ax
x===$&&C.a()
w.aYU(x,d,e)},
VF(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.V.ec(w,0,x,w,x)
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
r=n.aZj(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.ex(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aKc(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.ud,w=$.vo.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.VF()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.ex(u,t)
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
if(u!==2)m.fx=m.ac7(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.GF(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.vo.b
if(s===$.vo)C.aI(C.akp(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.ex(s,r)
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
r=D.i.ex(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.GF(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.vV(!1)}x=d===B.nI
m.vV(x)
return x?3:1},
aKd(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.ud,w=$.vo.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.VF()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.ex(u,t)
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
if(v!==0){s=$.vo.b
if(s===$.vo)C.aI(C.akp(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.ac7(v)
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
n=l.GF(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.ex(s,r)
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
if(n)l.vV(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.GF(0,u[t-1]&255))l.vV(!1)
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
l.GF(0,x[w-1]&255)
l.go=0}x=d===B.nI
l.vV(x)
return x?3:1},
ac7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.vo.dm().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.vo.dm().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.vo.dm().a)i=i>>>2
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
aZj(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iA(f)
u=v.gv(0)
if(u===0)return 0
t=v.h_()
s=t.length
if(u>s)u=s
D.V.hd(d,e,e+u,t)
r.e+=u
r.d=A.xm(t,r.d)
return u},
Vh(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.aqz(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aMR(d){switch(d){case 0:return new A.rN(0,0,0,0,0)
case 1:return new A.rN(4,4,8,4,1)
case 2:return new A.rN(4,5,16,8,1)
case 3:return new A.rN(4,6,32,32,1)
case 4:return new A.rN(4,4,16,16,2)
case 5:return new A.rN(8,16,32,32,2)
case 6:return new A.rN(8,16,128,128,2)
case 7:return new A.rN(8,32,128,256,2)
case 8:return new A.rN(32,128,258,1024,2)
case 9:return new A.rN(32,258,258,4096,2)}return null}}
A.rN.prototype={}
A.bLq.prototype={
aMA(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bv
o===$&&C.a()
a0.bv=o+h*(r+i)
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
if(o!==r){k=a0.bv
k===$&&C.a()
a0.bv=k+(r-o)*d[s]
d[p]=r}--l}}},
Uz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bv
l===$&&C.a()
d.bv=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b6(n,2);q>=1;--q)d.Xr(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.Xr(g,1)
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
d.Xr(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aMA(d)
A.d6n(g,p,d.rx)}}
A.cev.prototype={}
A.b03.prototype={
grA(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aTa(){var x,w,v=this
v.e=v.d=0
if(v.grA()==null)return
while(!0){x=v.grA()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.aXz())return}},
aXz(){var x,w,v,u=this,t=u.grA()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.p7(3)
switch(D.i.Y(v,1)){case 0:if(u.aXS()===-1)return!1
break
case 1:if(u.a8k($.cOt(),$.cOs())===-1)return!1
break
case 2:if(u.aXF()===-1)return!1
break
default:return!1}return(v&1)===0},
p7(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grA()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grA()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.ex(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.eg(1,d)
t.d=D.i.i7(w,d)
t.e=x-d
return(w&u-1)>>>0},
XF(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grA()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grA()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.ex(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.ex(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.i7(v,s)
r.e=w-s
return t&65535},
aXS(){var x,w,v=this
v.e=v.d=0
x=v.p7(16)
w=v.p7(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grA().gv(0))return-1
v.c.bk8(v.grA().iA(x))
return 0},
aXF(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.p7(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.p7(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.p7(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.p7(3)
if(t===-1)return-1
v[B.y4[u]]=t}s=A.ajj(v)
r=m+x
q=new Uint8Array(r)
p=J.dT(D.V.gan(q),0,m)
o=J.dT(D.V.gan(q),m,x)
if(n.aJq(r,s,q)===-1)return-1
return n.a8k(A.ajj(p),A.ajj(o))},
a8k(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.XF(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.ba(w&255)
continue}v=w-257
u=B.bei[v]+p.p7(B.bgk[v])
t=p.XF(e)
if(t<0||t>29)return-1
s=B.beu[t]+p.p7(B.qR[t])
for(r=-s;u>s;){x.kY(x.iq(r))
u-=s}if(u===s)x.kY(x.iq(r))
else x.kY(x.a4I(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grA()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.aB(r,0,q)}return 0},
aJq(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.XF(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.p7(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.p7(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.p7(7)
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
A.bmh.prototype={
z8(d){var x=A.cvh(B.ly,32768)
B.aag.b9m(A.ajY(d,B.jQ,null,null),x,!1,!1)
return x.SW()}}
A.avH.prototype={
alg(d,e,f){var x=A.cvh(B.jQ,32768)
B.v9.alk(A.ajY(d,B.ly,null,null),x,e,!1,null)
return x.SW()},
qE(d){return this.alg(d,null,15)}}
A.ad2.prototype={
P(){return"ByteOrder."+this.b}}
A.b09.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aye(d,e){var x=this.b
if(x==null)return A.ajY(C.c([],y.t),B.ly,null,null)
return A.ajY(x,this.a,d,e)},
cr(){var x=this.b
x.toString
return x[this.c++]},
h_(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dT(D.V.gan(t),u.b.byteOffset+u.c,x)}}
A.b0a.prototype={
a9(){var x=this,w=x.cr(),v=x.cr(),u=x.cr(),t=x.cr()
if(x.a===B.jQ)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iA(d){var x=this,w=x.aye(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.anL.prototype={
SW(){return J.dT(D.V.gan(this.c),this.c.byteOffset,this.b)},
ba(d){var x,w,v=this
if(v.b===v.c.length)v.aX1()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
aqz(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.X7(w-u)
D.V.hd(v,x,w,d)
t.b+=e},
kY(d){return this.aqz(d,null)},
bk8(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.X7(x+(v?0:w.length-d.c)-s)}if(!v)D.V.ec(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a4I(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dT(D.V.gan(x.c),x.c.byteOffset+d,e-d)},
iq(d){return this.a4I(d,null)},
X7(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.V.hd(u,0,v,w)
this.c=u},
aX1(){return this.X7(null)},
gv(d){return this.b}}
A.b7W.prototype={}
A.aPi.prototype={
P(){return"Channel."+this.b}}
A.ii.prototype={
A(){var x=this.b
return++this.a<x.gv(x)},
gU(d){return this.b.h(0,this.a)}}
A.MA.prototype={
e6(d){return new A.MA(new Uint16Array(C.ct(this.a)))},
gdq(){return B.h9},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hg(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){return this.gaz(0)},
gaz(d){var x,w=this.a
if(!D.du.gai(w)){w=w[0]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
gaJ(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.du.gai(v)){w=A.hg(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=A.hg(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=A.hg(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=A.hg(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MB.prototype={
e6(d){return new A.MB(new Float32Array(C.ct(this.a)))},
gdq(){return B.hL},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge0(d){var x=this.a
return!D.hf.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.hf.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hf.gai(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MC.prototype={
e6(d){return new A.MC(new Float64Array(C.ct(this.a)))},
gdq(){return B.iO},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge0(d){var x=this.a
return!D.hg.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.hg.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hg.gai(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MD.prototype={
e6(d){return new A.MD(new Int16Array(C.ct(this.a)))},
gdq(){return B.iQ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){var x=this.a
return!D.ji.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.ji.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.ji.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.ME.prototype={
e6(d){return new A.ME(new Int32Array(C.ct(this.a)))},
gdq(){return B.iR},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){var x=this.a
return!D.da.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.da.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.da.gai(v)){C.c8(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MF.prototype={
e6(d){return new A.MF(new Int8Array(C.ct(this.a)))},
gdq(){return B.iP},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){var x=this.a
return!D.jj.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jj.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jj.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MH.prototype={
e6(d){var x=this.b
x===$&&C.a()
return new A.MH(this.a,x)},
gdq(){return B.eE},
geD(){return null},
AY(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fO(x,7-d)&1}else x=0
return x},
Ff(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.ex(1,d))>>>0:(x&~(D.i.ex(1,d)&255))>>>0},
h(d,e){return this.AY(e)},
m(d,e,f){return this.Ff(e,f)},
ge0(d){return this.AY(0)},
gaz(d){return this.AY(0)},
gaM(){return this.AY(1)},
gaN(d){return this.AY(2)},
gaJ(d){return this.AY(3)},
gj8(){return A.jU(this)},
hC(d,e){this.hD(e.gaz(e),e.gaM(),e.gaN(e),e.gaJ(e))},
hD(d,e,f,g){var x=this
x.Ff(0,d)
x.Ff(1,e)
x.Ff(2,f)
x.Ff(3,g)},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1,
gv(d){return this.a}}
A.MI.prototype={
e6(d){return new A.MI(new Uint16Array(C.ct(this.a)))},
gdq(){return B.cQ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){var x=this.a
return!D.du.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.du.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.du.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MJ.prototype={
e6(d){var x=this.b
x===$&&C.a()
return new A.MJ(this.a,x)},
gdq(){return B.f6},
geD(){return null},
AZ(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fO(x,6-(d<<1>>>0))&3}else x=0
return x},
Fg(d,e){var x,w,v
if(d>=this.a)return
x=B.aSC[d]
w=D.k.I(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.ex(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.AZ(e)},
m(d,e,f){return this.Fg(e,f)},
ge0(d){return this.AZ(0)},
gaz(d){return this.AZ(0)},
gaM(){return this.AZ(1)},
gaN(d){return this.AZ(2)},
gaJ(d){return this.AZ(3)},
gj8(){return A.jU(this)},
hC(d,e){this.hD(e.gaz(e),e.gaM(),e.gaN(e),e.gaJ(e))},
hD(d,e,f,g){var x=this
x.Fg(0,d)
x.Fg(1,e)
x.Fg(2,f)
x.Fg(3,g)},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1,
gv(d){return this.a}}
A.MK.prototype={
e6(d){return new A.MK(new Uint32Array(C.ct(this.a)))},
gdq(){return B.hM},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){var x=this.a
return!D.cs.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.cs.gai(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hC(d,e){var x,w=e.gaz(e),v=this.a
if(!D.cs.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.ML.prototype={
e6(d){return new A.ML(this.a,new Uint8Array(C.ct(this.b)))},
gdq(){return B.f7},
geD(){return null},
Bc(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fO(x[0],4-(d<<2>>>0))&15:D.i.fO(x[1],4-((d&1)<<2))&15}return x},
Gy(d,e){var x,w,v,u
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
h(d,e){return this.Bc(e)},
m(d,e,f){return this.Gy(e,f)},
ge0(d){return this.Bc(0)},
gaz(d){return this.Bc(0)},
gaM(){return this.Bc(1)},
gaN(d){return this.Bc(2)},
gaJ(d){return this.Bc(3)},
gj8(){return A.jU(this)},
hC(d,e){this.hD(e.gaz(e),e.gaM(),e.gaN(e),e.gaJ(e))},
hD(d,e,f,g){var x=this
x.Gy(0,d)
x.Gy(1,e)
x.Gy(2,f)
x.Gy(3,g)},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1,
gv(d){return this.a}}
A.xK.prototype={
aE5(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
e6(d){return new A.xK(new Uint8Array(C.ct(this.a)))},
gdq(){return B.aJ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge0(d){var x=this.a
return!D.V.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.V.gai(x)?x[0]:0},
saz(d,e){var x,w=this.a
if(!D.V.gai(w)){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaM(){var x=this.a
return x.length>1?x[1]:0},
saM(d){var x,w=this.a
if(w.length>1){x=D.k.I(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
saN(d,e){var x,w=this.a
if(w.length>2){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[2]=x}},
gaJ(d){var x=this.a
return x.length>3?x[3]:255},
saJ(d,e){var x,w=this.a
if(w.length>3){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[3]=x}},
ghM(){var x=this.a
return(!D.V.gai(x)?x[0]:0)/255},
ghB(){return this.gaM()/255},
ghI(){return this.gaN(0)/255},
ghQ(){return this.gaJ(0)/255},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
gad(d){return new A.ii(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.adT.prototype={}
A.Ff.prototype={}
A.mO.prototype={
P(){return"Format."+this.b}}
A.acL.prototype={
P(){return"BlendMode."+this.b}}
A.Ny.prototype={
Kf(d){var x=$.csz()
if(!x.aK(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dm(x,x.r,x.e,C.F(x).i("dm<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.A();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dm(q,q.r,q.e,C.F(q).i("dm<1>"));q.A();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Kf(o)+"\n"):r+("\t"+j.Kf(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.dm(q,q.r,q.e,C.F(q).i("dm<1>"));o.A();){m=o.d
r+=m+"\n"
if(!q.aK(0,m))q.m(0,m,new A.q8(C.O(v,u),new A.tx(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dm(m,m.r,m.e,C.F(m).i("dm<1>"));m.A();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Kf(k)+"\n"):r+("\t"+j.Kf(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jv(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.jX(19789)
a4.jX(42)
a4.ik(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.q8(C.O(y.p,y.r),new A.tx(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.F(x),s=new C.dm(x,x.r,x.e,t.i("dm<1>")),r=y.r,q=y.P,p=8;s.A();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aK(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.vM(m))}else n.a.T(0,34665)
if(o.aK(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.vM(m))}else n.a.T(0,40965)
if(o.aK(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.vM(m))}else n.a.T(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d3(n,n.r,n.e,C.F(n).i("d3<2>"));n.A();){m=n.d
l=B.j5[m.gf8(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.dm(o,o.r,o.e,C.F(o).i("dm<1>"));n.A();){m=n.d
if(!o.aK(0,m))o.m(0,m,new A.q8(C.O(v,r),new A.tx(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d3(k,k.r,k.e,C.F(k).i("d3<2>"));m.A();){k=m.d
l=B.j5[k.gf8(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ce<1>"),o=i-1,t=t.i("cC<2>"),h=0;h<i;++h){g=new C.ce(x,s).dD(0,h)
f=new C.cC(x,t).dD(0,h)
n=f.b.a
if(n.aK(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.tH(k)}if(n.aK(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.tH(k)}if(n.aK(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.tH(k)}m=u.h(0,g)
m.toString
d.ahY(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ik(0)
else{m=u.h(0,new C.ce(x,s).dD(0,h+1))
m.toString
a4.ik(m)}d.ahZ(a4,f)
for(m=new C.dm(n,n.r,n.e,C.F(n).i("dm<1>"));m.A();){k=m.d
if(!n.aK(0,k))n.m(0,k,new A.q8(C.O(v,r),new A.tx(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.ahY(a4,e,k+2+12*e.a.a)
d.ahZ(a4,e)}}a4.b=a2},
ahY(d,e,f){var x,w,v,u,t,s,r=e.a
d.jX(r.a)
for(r=new C.dm(r,r.r,r.e,C.F(r).i("dm<1>"));r.A();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gf8(w)===B.hT?B.dp:w.gf8(w)
t=v&&w.gf8(w)===B.hT?1:w.gv(w)
d.jX(x)
d.jX(u.a)
d.ik(t)
s=B.j5[w.gf8(w).a]*w.gv(w)
if(s<=4){w.jv(0,d)
for(;s<4;){d.ba(0);++s}}else{d.ik(f)
f+=s}}return f},
ahZ(d,e){var x,w
for(x=e.a,x=new C.d3(x,x.r,x.e,C.F(x).i("d3<2>"));x.A();){w=x.d
if(B.j5[w.gf8(w).a]*w.gv(w)>4)w.jv(0,d)}},
mA(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.ar()
if(w===18761){a5.e=!1
if(a5.ar()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.ar()!==42){a5.e=a3
return!1}}else return!1
v=a5.a9()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.q8(C.O(s,r),new A.tx(C.O(q,p)))
k=a5.ar()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.adL(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a7)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.a9()
if(e===v)break}for(u=new C.d3(u,u.r,u.e,C.F(u).i("d3<2>"));u.A();){o=u.d
for(m=J.bO(B.yx.gep(B.yx)),f=o.a,d=o.b.a;m.A();){a0=m.gU(m)
if(f.aK(0,a0)){a5.d=x+o.h(0,a0).I(0)
l=new A.q8(C.O(s,r),new A.tx(C.O(q,p)))
k=a5.ar()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.adL(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a7)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.yx.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
adL(d,e){var x,w,v,u,t=d.ar(),s=d.ar(),r=d.a9(),q=new A.azq(t,null)
if(s>13)return q
x=B.O1[s]
w=r*B.j5[s]
v=d.d
if((w>4?d.d=d.a9()+e:v)+w>d.c)return q
u=d.iA(w)
switch(x.a){case 0:break
case 6:q.b=new A.Bw(new Int8Array(C.ct(J.csL(D.V.gan(u.h_()),0,r))))
break
case 1:q.b=new A.yo(new Uint8Array(C.ct(u.iA(r).h_())))
break
case 7:q.b=new A.O9(new Uint8Array(C.ct(u.iA(r).h_())))
break
case 2:q.b=new A.GR(r===0?"":u.iB(r-1))
break
case 3:q.b=A.cE7(u,r)
break
case 4:q.b=A.cE2(u,r)
break
case 5:q.b=A.cE3(u,r)
break
case 10:q.b=A.cE5(u,r)
break
case 8:q.b=A.cE6(u,r)
break
case 9:q.b=A.cE4(u,r)
break
case 11:q.b=A.cE8(u,r)
break
case 12:q.b=A.cE1(u,r)
break}d.d=v+4
return q}}
A.azq.prototype={}
A.ahi.prototype={}
A.tx.prototype={
aEh(d){d.a.b2(0,new A.b_d(this))},
gai(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d3(w,w.r,w.e,C.F(w).i("d3<2>"));w.A();){x=w.d
if(!(x.a.a===0&&x.b.gai(0)))return!1}return!0},
aK(d,e){return this.a.aK(0,e)},
h(d,e){var x=this.a
if(!x.aK(0,e))x.m(0,e,new A.q8(C.O(y.p,y.r),new A.tx(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.q8.prototype={
b7a(d){d.a.b2(0,new A.b_e(this))
d.b.a.b2(0,new A.b_f(this))},
aK(d,e){return this.a.aK(0,e)},
h(d,e){if(typeof e=="string")e=B.X9.h(0,e)
if(C.kV(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.X9.h(0,e)
if(!C.kV(e))return
if(f instanceof A.kl)this.a.m(0,e,f)
else{x=$.csz().h(0,e)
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
gfX(d){var x=this.a.h(0,274)
return x==null?null:x.I(0)},
sfX(d,e){this.a.T(0,274)}}
A.mR.prototype={
P(){return"IfdValueType."+this.b}}
A.kl.prototype={
iC(d,e){return 0},
I(d){return this.iC(0,0)},
r4(d){return 0},
r3(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kl&&x.gf8(x)===e.gf8(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
tH(d){}}
A.yo.prototype={
e6(d){return new A.yo(new Uint8Array(C.ct(this.a)))},
gf8(d){return B.G2},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.yo){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e]},
I(d){return this.iC(0,0)},
tH(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r3(){return this.a},
jv(d,e){e.kY(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.GR.prototype={
e6(d){return new A.GR(this.a)},
gf8(d){return B.cg},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GR){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
r3(){return new Uint8Array(C.ct(new C.cc(this.a)))},
jv(d,e){e.kY(new C.cc(this.a))
e.ba(0)},
k(d){return this.a}}
A.GW.prototype={
aEm(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ar()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.GW(new Uint16Array(C.ct(this.a)))},
gf8(d){return B.bW},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GW){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e]},
I(d){return this.iC(0,0)},
tH(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r3(){return J.ig(D.du.gan(this.a))},
jv(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.jX(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.vM.prototype={
aEj(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.vM(new Uint32Array(C.ct(this.a)))},
gf8(d){return B.dp},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vM){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e]},
I(d){return this.iC(0,0)},
tH(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r3(){return J.ig(D.cs.gan(this.a))},
jv(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ik(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.GS.prototype={
e6(d){return new A.GS(C.h0(this.a,!0,y.i))},
gf8(d){return B.eq},
gv(d){return this.a.length},
iC(d,e){return this.a[e].I(0)},
I(d){return this.iC(0,0)},
r4(d){return this.a[0].r4(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.GS){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jv(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
e.ik(u.a)
e.ik(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.Bw.prototype={
e6(d){return new A.Bw(new Int8Array(C.ct(this.a)))},
gf8(d){return B.G6},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Bw){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e]},
I(d){return this.iC(0,0)},
tH(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r3(){return J.ig(D.jj.gan(this.a))},
jv(d,e){e.kY(J.dT(D.jj.gan(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.GV.prototype={
aEl(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ar()
t=$.oB()
t.$flags&2&&C.I(t)
t[0]=u
u=$.pL()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.GV(new Int16Array(C.ct(this.a)))},
gf8(d){return B.G7},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GV){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e]},
I(d){return this.iC(0,0)},
tH(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r3(){return J.ig(D.ji.gan(this.a))},
jv(d,e){var x,w=new Int16Array(1),v=J.cAA(D.ji.gan(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.jX(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.GT.prototype={
aEk(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i0()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lB()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.GT(new Int32Array(C.ct(this.a)))},
gf8(d){return B.G8},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GT){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e]},
I(d){return this.iC(0,0)},
tH(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r3(){return J.ig(D.da.gan(this.a))},
jv(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aLG()
v.$flags&2&&C.I(v)
v[0]=w
e.ik($.cso()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.GU.prototype={
e6(d){return new A.GU(C.h0(this.a,!0,y.i))},
gf8(d){return B.G3},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.GU){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iC(d,e){return this.a[e].I(0)},
I(d){return this.iC(0,0)},
r4(d){return this.a[0].r4(0)},
jv(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
t=$.aLG()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cso()
e.ik(s[0])
t[0]=u.b
e.ik(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.O8.prototype={
aEn(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i0()
t.$flags&2&&C.I(t)
t[0]=u
u=$.Eo()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.O8(new Float32Array(C.ct(this.a)))},
gf8(d){return B.G4},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.O8){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
r3(){return J.ig(D.hf.gan(this.a))},
r4(d){return this.a[0]},
jv(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bk5(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.O7.prototype={
aEi(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.S2()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.O7(new Float64Array(C.ct(this.a)))},
gf8(d){return B.G5},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.O7){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
r4(d){return this.a[0]},
r3(){return J.ig(D.hg.gan(this.a))},
jv(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bk6(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.O9.prototype={
e6(d){return new A.O9(new Uint8Array(C.ct(this.a)))},
gf8(d){return B.hT},
gv(d){return this.a.length},
r3(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.O9){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jv(d,e){e.kY(this.a)},
k(d){return"<data>"}}
A.m4.prototype={
P(){return"BmpCompression."+this.b}}
A.aO5.prototype={}
A.EU.prototype={
a5Q(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.uO||x===B.uP}else x=!0
if(x){x=q.as=d.a9()
w=A.cnn(x)
q.CW=w
v=D.i.fO(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.a9()
u=A.cnn(w)
q.cy=u
t=D.i.fO(w,u)
q.db=x?255/t:0
w=q.ax=d.a9()
u=A.cnn(w)
q.dx=u
s=D.i.fO(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.uP){o=q.ay=d.a9()
x=A.cnn(o)
q.fr=x
r=D.i.fO(o,x)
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
if(q.f<=8)q.bhH(d)},
gIk(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbP(d){return Math.abs(this.c)},
bhH(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.eg(1,s.f)
s.ch=new A.tV(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.M(d.a,d.d++)
v=J.M(d.a,d.d++)
u=J.M(d.a,d.d++)
t=J.M(d.a,d.d++)
s.ch.KG(x,u,v,w,t)}},
b9l(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cr()
for(v=7;v>=0;--v)e.$4(D.i.mH(w,v)&1,0,0,0)
return}else if(x===2){w=d.cr()
for(v=6;v>=0;v-=2)e.$4(D.i.mH(w,v)&2,0,0,0)}else if(x===4){w=d.cr()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cr(),0,0,0)
return}}x=o.r
if(x===B.uO&&o.f===32){u=d.a9()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.I(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.I(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.I(t*x)
if(o.gIk())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.C0){q=d.cr()
r=d.cr()
s=d.cr()
p=d.cr()
return e.$4(s,r,q,o.gIk()?255:p)}else if(t===24){q=d.cr()
r=d.cr()
return e.$4(d.cr(),r,q,255)}else if(t===16){u=d.ar()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.I(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.I(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.I(t*x)
if(o.gIk())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cn("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gc0(d){return this.b}}
A.V7.prototype={
jZ(d){var x,w=null
if(!A.ctc(A.d6(d,!1,w,0)))return w
x=A.d6(d,!1,w,0)
this.a=x
return this.b=A.cU1(x,w)},
jl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.mS(f,f,f,f,0,B.bQ,0,0)
x=g.a
x===$&&C.a()
w=e.a.b
w===$&&C.a()
x.d=w
v=e.f
w=e.b
u=D.i.b6(w*v+31,32)*4
x=g.c
if(x)t=4
else if(v===1||v===4||v===8)t=1
else{s=v===32?4:3
t=s}if(x)r=B.aJ
else if(v===1)r=B.eE
else{if(v===2)s=B.f6
else if(v===4)s=B.f7
else s=B.aJ
r=s}q=x?f:e.ch
p=A.i6(f,f,r,0,B.bQ,e.gbP(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbP(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iq(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dR(0,m,f)
if(h==null)h=new A.fa()
for(;n.a<i;)e.b9l(k,new A.aO4(n,g,i,e,h))}return p},
l7(d,e,f){if(this.jZ(e)==null)return null
return this.jl(0)},
fz(d,e){return this.l7(0,e,null)}}
A.aRS.prototype={}
A.aRr.prototype={}
A.aRv.prototype={}
A.ahq.prototype={}
A.ak0.prototype={
IV(){return this.w},
pX(d,e,f,g,h){throw C.t(A.cn("B44 compression not yet supported."))},
Ec(d,e,f){return this.pX(d,e,f,null,null)},
k(d){return C.H(this.r)+" "+this.x}}
A.ND.prototype={
P(){return"ExrChannelType."+this.b}}
A.G_.prototype={
P(){return"ExrChannelName."+this.b}}
A.ahr.prototype={
gb9c(){var x=this.c
x===$&&C.a()
return x},
aE9(d){var x=this,w=d.Jr()
x.a=w
if(w.length===0)return
x.c=B.b5m[d.a9()]
d.cr()
d.d+=3
x.f=d.a9()
x.r=d.a9()
w=x.a
if(w==="R"){x.w=!0
x.b=B.agD}else if(w==="G"){x.w=!0
x.b=B.agE}else if(w==="B"){x.w=!0
x.b=B.agF}else if(w==="A"){x.w=!0
x.b=B.agG}else{x.w=!1
x.b=B.agH}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cn("EXR Invalid pixel type: "+x.gb9c().k(0)))}}}
A.tl.prototype={
P(){return"ExrCompressorType."+this.b}}
A.aV4.prototype={
pX(d,e,f,g,h){throw C.t(A.cn("Unsupported compression type"))},
Ec(d,e,f){return this.pX(d,e,f,null,null)}}
A.b0c.prototype={}
A.ahs.prototype={}
A.aht.prototype={
a5S(d){var x,w,v,u,t=this,s=A.d6(d,!1,null,0)
if(s.a9()!==20000630)throw C.t(A.cn("File is not an OpenEXR image file."))
x=t.d=s.cr()
if(x!==2)throw C.t(A.cn("Cannot read version "+x+" image files."))
x=t.e=s.pV()
if((x&4294967289)>>>0!==0)throw C.t(A.cn("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cEr(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cEr(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cn("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a7)(x),++u)x[u].bhG(s)
t.aZs(s)},
aZs(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.aZC(u,d)
else t.aZA(u,d)}},
aZC(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
if(x)if(u.a9()!==s)throw C.t(A.cn("Invalid Image Data"))
k=u.a9()
j=u.a9()
u.a9()
u.a9()
i=u.iq(u.a9())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.pX(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mf(h,0,f,0,!1)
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
a8=$.i4
a9=(a8!=null?a8:A.j1())[h]
break
case 2:a9=e.ar()
break
case 0:a9=e.a9()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dR(a6,g,b2)
if(b0==null)b0=new A.fa()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eL(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
aZA(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cB(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.a9()!==3.141592653589793)throw C.t(A.cn("Invalid Image Data"))
n=t.a9()
m=$.i0()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lB()
m[0]=t.a9()
l=t.iq(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.Ec(l,0,p)
m=n.length
k=new A.mf(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.i4
a1=(m!=null?m:A.j1())[n]
break
case 2:a1=k.ar()
break
case 0:a1=k.a9()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dR(a0,p,a4)
if(a2==null)a2=new A.fa()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eL(a0,p,a1,0,0)}}}++h;++p}}},
gc0(d){return this.a},
gbP(d){return this.b}}
A.X1.prototype={
aEa(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.h9;!0;){t=a6.Jr()
if(t.length===0)break
a6.Jr()
s=a6.a9()
r=a6.iq(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ahq(s))
switch(t){case"channels":for(;!0;){q=new A.ahr()
q.aE9(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.wu)u=B.h9
else u=p===B.wv?B.hL:B.hM}else{o=q.c
o===$&&C.a()
if(o===B.wu){o=a1.w
n=a1.x
a3.m(0,p,new A.Oe(new Uint16Array(o*n),o,n,1))}else if(o===B.wv){o=a1.w
n=a1.x
a3.m(0,p,new A.Of(new Float32Array(o*n),o,n,1))}else if(o===B.EB){o=a1.w
n=a1.x
a3.m(0,p,new A.Oj(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.a9()
n=$.i0()
n.$flags&2&&C.I(n)
n[0]=o
o=$.Eo()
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
case"compression":a1.ax=B.b8H[J.M(r.a,r.d++)]
break
case"dataWindow":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
p=$.lB()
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
$.lB()
o[0]=r.a9()
o[0]=r.a9()
o[0]=r.a9()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.Eo()
break
case"screenWindowCenter":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.Eo()
o[0]=r.a9()
break
case"screenWindowWidth":p=r.a9()
o=$.i0()
o.$flags&2&&C.I(o)
o[0]=p
$.Eo()
break
case"tiles":a1.dx=r.a9()
a1.dy=r.a9()
k=J.M(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.Jr()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cn("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.i6(a2,a2,u,0,B.bQ,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dm(a3,a3.r,a3.e,a3.$ti.i("dm<1>"));x.A();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.awJ(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aHs(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aHt(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a70(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a70(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aHp()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cCW(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.w5(v*w,new A.aV6(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fU(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ah(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cCW(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.IV()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fU(a1.x+x,x)
a1.ay=C.c([new Uint32Array(x-1)],y.w)}},
aHs(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.M3(w):u.Lv(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.M3(v):u.Lv(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
aHt(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.M3(w):u.Lv(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.M3(v):u.Lv(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
M3(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
Lv(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aHp(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a70(d,e,f,g,h){var x,w,v,u,t,s,r=J.k5(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.eg(1,v)
t=D.i.fU(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fU(s+g-1,g)}return r}}
A.ak1.prototype={
bhG(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a2i()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a2i()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b0d.prototype={
aEr(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.k5(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aDy()
u.y=s
w=u.w
w.toString
v=D.i.b6(w*u.x,2)
u.z=new Uint16Array(v)},
IV(){return this.x},
pX(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.i.fU(a5,v)
m=D.i.fU(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fU(a6,u)
m=D.i.fU(w,u)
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
if(j>=8192)throw C.t(A.cn("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iA(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.M(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b_z(i,d)
A.cXj(a4,a4.a9(),a3.z,r)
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
A.cXn(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aFX(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qm(!1,v*a3.x+73728)}v.a=0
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
v.jX(u[l])}}v=a3.r
return J.dT(D.V.gan(v.c),0,v.a)},
Ec(d,e,f){return this.pX(d,e,f,null,null)},
aFX(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b_z(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aDy.prototype={}
A.b0e.prototype={
IV(){return this.x},
pX(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iz.z8(a0.h_()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qm(!1,f.x*d)}d.a=0
x=C.c([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dT(D.cs.gan(w),0,null)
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
m=D.i.fU(a1,s)
l=D.i.fU(u,s)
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
return J.dT(D.V.gan(d.c),0,d.a)},
Ec(d,e,f){return this.pX(d,e,f,null,null)}}
A.b0f.prototype={
IV(){return 1},
pX(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qm(!1,(h-d.d)*2)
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
v=J.M(u,v)
u=$.oC()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pM()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.ba(J.M(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.ba(J.M(d.a,d.d++))}q=J.dT(D.V.gan(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.I(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b6(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.I(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
Ec(d,e,f){return this.pX(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.ak2.prototype={
IV(){return this.x},
pX(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iz.z8(d.h_())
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
u=D.i.b6(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.I(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
Ec(d,e,f){return this.pX(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.aV5.prototype={
jZ(d){var x=new A.aht(C.c([],y.m))
x.a5S(d)
return this.a=x},
jl(d){var x=this.a
if(x==null)return null
return x.c[d].b},
l7(d,e,f){this.a=A.cXl(e)
return this.jl(0)}}
A.XO.prototype={
bbf(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.lW(t)
r=w.lU(t)
q=w.lT(t)
p=w.na(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a3N(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.tV(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.lW(u)
s=x.lU(u)
r=x.lT(u)
v.KG(u,t,s,r,u===q.c?0:255)}return v}}
A.XP.prototype={
aEd(d){var x,w,v,u,t,s,r=this
r.a=d.ar()
r.b=d.ar()
r.c=d.ar()
r.d=d.ar()
x=d.cr()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cDE(D.i.eg(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.M(d.a,d.d++)
t=J.M(d.a,d.d++)
s=J.M(d.a,d.d++)
v.d.o0(w,u,t,s)}}r.x=d.d-d.b}}
A.ak3.prototype={}
A.aiD.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.aYq.prototype={
jZ(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.d6(d,!1,null,0)
n.a=new A.aiD(C.c([],y.b))
if(!n.a9R())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.M(s,t)
switch(x){case 44:w=n.afu()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.XO(t,s,r,new A.tV(new Uint8Array(C.ct(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.M(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iB(J.M(u.a,u.d++))==="NETSCAPE2.0"){q=J.M(u.a,u.d++)
p=J.M(u.a,u.d++)
if(q===3&&p===1)n.r=u.ar()}else n.NC()}else if(J.u(v,249)){u=n.f
u.toString
n.aZo(u)}else n.NC()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
aZo(d){var x,w,v,u=this
d.cr()
x=d.cr()
u.e=d.ar()
u.d=d.cr()
d.cr()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.L_(1,0)
if(J.M(w.a,w.d)===44){++d.d
v=u.afu()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.cYc(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jl(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aJG(v)},
l7(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.jZ(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jl(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jl(u)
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
if(t){v.ma(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.i6(a6,a6,B.aJ,0,B.bQ,r,a6,0,1,l.a3N(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.V.gai(t)?t[0]:0
r=l.d
j=r.lW(t)
i=r.lU(t)
h=r.lT(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mh(0,new A.xK(t))}else if(t!==3){t=a9.a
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
f=C.O(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bbf(t.lW(e),t.lU(e),t.lT(e),t.na(e)))
t=k.a
d=t==null?a6:J.ig(t.gan(t))
if(d==null){t=k.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.V.gan(new Uint8Array(0))
d=J.ig(t)}t=w.a
a0=t==null?a6:J.ig(t.gan(t))
if(a0==null){t=w.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.V.gan(new Uint8Array(0))
a0=J.ig(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gad(t);t.A();){a4=t.gU(t)
if(a4.gaJ(a4)!==0){r=a4.gi3(a4)
q=a9.a
q===$&&C.a()
p=a4.gil(a4)
o=a9.b
o===$&&C.a()
k.tI(r+q,p+o,a4)}}v.ma(k)
w=k}return v},
afu(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.ak3()
x.aEd(w);++this.f.d
this.NC()
return x},
aJG(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cr()
w=D.i.ex(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.ex(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.I(x)
x[0]=0
x=n.z
x.toString
D.cs.j4(x,0,4096,4098)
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
s=A.i6(m,m,B.aJ,0,B.bQ,w,m,0,1,t.a3N(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.alm[q];o<w;o+=B.b05[q],++p){if(!n.a9S(r))return s
n.ah1(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.a9S(r))return s
n.ah1(s,o,t,r)}return s},
ah1(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eL(x,e,w,0,0)}},
a9R(){var x,w,v,u,t,s=this,r=s.f.iB(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.ar()
x=s.a
x.toString
x.b=s.f.ar()
w=s.f.cr()
x=s.a
x.toString
x.c=new A.xK(new Uint8Array(C.ct(C.c([s.f.cr()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cDE(D.i.eg(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.M(x.a,x.d++)
x=s.f
t=J.M(x.a,x.d++)
x=s.f
w=J.M(x.a,x.d++)
s.a.e.d.o0(v,u,t,w)}}s.a.toString
return!0},
a9S(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aJT(d))return!1
if(x.as===0)x.NC()
return!0},
NC(){var x,w,v,u=this.f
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
x=J.M(v,w)}return!0},
aJT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aJS()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.I(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.ex(1,v)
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
t=l.W2(v,s,t)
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
v=l.W2(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.W2(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aJS(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aGi()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.ex(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b3O[w]
t.at=D.i.fO(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
W2(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aGi(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cr()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.V.hd(u,1,1+t,v.f.iA(t).h_())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.O3.prototype={
P(){return"IcoType."+this.b}}
A.b_a.prototype={
gc0(){return 0},
gbP(){return 0}}
A.ajB.prototype={}
A.b_9.prototype={
gbP(d){return D.i.b6(A.EU.prototype.gbP.call(this,0),2)},
gIk(){return!(this.d===40&&this.f===32)&&A.EU.prototype.gIk.call(this)}}
A.ajA.prototype={
jZ(d){var x=A.d6(d,!1,null,0)
this.a=x
return this.b=A.cDX(x)},
l7(d,e,f){var x,w,v,u=this
if(u.jZ(e)==null)return null
x=u.b.e.length
if(x===1)return u.jl(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jl(v)
if(f==null)continue
if(w==null){f.w=B.bQ
w=f}else w.ma(f)}return w},
jl(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aLT(x,a7,a7+v)
t=new A.a_K(A.cuP())
y.D.a(u)
if(t.Di(u))return t.fz(0,u)
s=A.qm(!1,14)
s.jX(19778)
s.ik(v)
s.ik(0)
s.ik(0)
a7=A.d6(u,!1,a6,0)
x=A.cBd(A.d6(J.dT(D.V.gan(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.a9()
q=a7.a9()
p=$.i0()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lB()
o=q[0]
p[0]=a7.a9()
q=q[0]
n=a7.ar()
m=a7.ar()
l=B.R1[a7.a9()]
a7.a9()
p[0]=a7.a9()
p[0]=a7.a9()
p=a7.a9()
a7.a9()
k=new A.b_9(x,o,q,r,n,m,l,p,v)
k.a5Q(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.eg(1,m):40+4*p
x.b=j
s.a-=4
s.ik(j)
i=A.d6(u,!1,a6,0)
h=new A.aRS(!0)
h.a=i
h.b=k
g=h.jl(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b6(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b6(A.EU.prototype.gbP.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iq(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dR(0,a0,a6)
if(a2==null)a2=new A.fa()
for(a3=0;a3<o;){a4=J.M(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.ex(1,a5))>>>0!==0)a2.saJ(0,0)
a2.A();++a3;--a5}}}return g}}
A.adZ.prototype={}
A.GC.prototype={}
A.GD.prototype={}
A.Y4.prototype={}
A.b0B.prototype={}
A.BU.prototype={}
A.b0D.prototype={
aqo(d){var x,w,v,u,t,s=this,r=A.d6(d,!0,null,0)
s.a=r
x=r.L_(2,0)
if(J.M(x.a,x.d)!==255||J.M(x.a,x.d+1)!==216)return!1
if(s.u0()!==216)return!1
w=s.u0()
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
break}w=s.u0()}return v&&u},
bhD(d){var x,w,v,u,t,s,r,q=this
q.a=A.d6(d,!0,null,0)
if(q.u0()!==216)return null
x=new A.b0H()
w=q.u0()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.ar()
if(s<2)C.aI(A.cn("Invalid Block"))
t=q.a
d=t.iq(s-2)
t.d=t.d+(d.c-d.d)
q.adM(w,d)
v=!0
break
case 218:q.aft()
u=!0
break
default:q.aft()
break}w=q.u0()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.au(q.x)
return v&&u?x:t},
mA(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.d6(e,!0,null,0)
p.aZh()
if(p.x.length!==1)throw C.t(A.cn("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aGo(u,t)
v=v===1&&s===2?1:0
x.push(new A.adZ(u,v,r===1&&q===2?1:0))}},
aZh(){var x,w,v,u,t,s=this
if(s.u0()!==216)throw C.t(A.cn("Start Of Image marker not found."))
x=s.u0()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.ar()
if(v<2)C.aI(A.cn("Invalid Block"))
w=s.a
u=w.iq(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.aZi(x,u)
break
case 219:s.aZm(u)
break
case 192:case 193:case 194:s.adM(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cn("Unhandled frame type "+D.i.jd(x,16)))
case 196:s.aZl(u)
break
case 221:s.e=u.ar()
break
case 218:s.aZz(u)
break
case 255:w=s.a
if(J.M(w.a,w.d)!==255)--s.a.d
break
default:w=s.a
t=!1
if(J.M(w.a,w.d+-3)===255){w=s.a
if(J.M(w.a,w.d+-2)>=192){w=s.a
w=J.M(w.a,w.d+-2)<=254}else w=t}else w=t
if(w){s.a.d-=3
break}if(x!==0)throw C.t(A.cn("Unknown JPEG marker "+D.i.jd(x,16)))
break}x=s.u0()}},
aft(){var x,w=this.a
w===$&&C.a()
x=w.ar()
if(x<2)throw C.t(A.cn("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
u0(){var x,w=this,v=w.a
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
aZn(d){if(d.a9()!==1165519206)return
if(d.ar()!==0)return
this.r.mA(0,d)},
aZi(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.M(x.a,x.d)===74){x=s
if(J.M(x.a,x.d+1)===70){x=s
if(J.M(x.a,x.d+2)===73){x=s
if(J.M(x.a,x.d+3)===70){x=s
x=J.M(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b0I()
w=s
J.M(w.a,w.d+5)
w=s
J.M(w.a,w.d+6)
w=s
J.M(w.a,w.d+7)
w=s
J.M(w.a,w.d+8)
w=s
J.M(w.a,w.d+9)
w=s
J.M(w.a,w.d+10)
w=s
J.M(w.a,w.d+11)
w=s
w=J.M(w.a,w.d+12)
x.f=w
v=s
v=J.M(v.a,v.d+13)
x.r=v
t.b=x
s.L_(14+3*w*v,14)}}else if(d===225)t.aZn(s)
else if(d===238){x=s
w=!1
if(J.M(x.a,x.d)===65){x=s
if(J.M(x.a,x.d+1)===100){x=s
if(J.M(x.a,x.d+2)===111){x=s
if(J.M(x.a,x.d+3)===98){x=s
if(J.M(x.a,x.d+4)===101){x=s
x=J.M(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b0B()
x=s
J.M(x.a,x.d+6)
t.c.toString
x=s
J.M(x.a,x.d+7)
x=s
J.M(x.a,x.d+8)
t.c.toString
x=s
J.M(x.a,x.d+9)
x=s
J.M(x.a,x.d+10)
x=t.c
x.toString
w=s
x.d=J.M(w.a,w.d+11)}}else if(d===254)try{s.bhK()}catch(u){C.bN(u)}},
aZm(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.M(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cn("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.ar():J.M(d.a,d.d++)
p=B.ry[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cn("Bad length for DQT block"))},
adM(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cn("Duplicate JPG frame data found."))
x=q.d=new A.akc(C.O(y.p,y.c),C.c([],y.t))
x.b=d===194
x.c=e.cr()
x=q.d
x.toString
x.d=e.ar()
x=q.d
x.toString
x.e=e.ar()
w=e.cr()
for(x=q.w,v=0;v<w;++v){u=J.M(e.a,e.d++)
t=J.M(e.a,e.d++)
s=D.i.Y(t,4)
r=J.M(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.BU(s&15,t&15,x,r))}q.d.n1()
q.x.push(q.d)},
aZl(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.M(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.M(d.a,d.d++)
q+=r[p]}o=d.iq(q)
d.d=d.d+(o.c-o.d)
n=o.h_()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aGv(r,n)}},
aZz(d){var x,w,v,u,t,s,r,q=this,p=d.cr()
if(p<1||p>4)throw C.t(A.cn("Invalid SOS block"))
x=C.w5(p,new A.b0F(q,d),!0,y.c)
w=d.cr()
v=d.cr()
u=d.cr()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.akd(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.mT(0)},
aGv(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.c([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Sm(C.c([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.Y4(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.c([],x)
p=new A.Sm(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.GD(s)}++v}++u
if(u<m){s=C.c([],x)
p=new A.Sm(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.GD(s)
w=p}}return n[0].a},
aGo(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.c3(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dgv(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.Sm.prototype={}
A.akc.prototype={
n1(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.F(x).i("dm<1>"),v=new C.dm(x,x.r,x.e,w);v.A();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hl(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hl(v/8/g.r)
for(w=new C.dm(x,x.r,x.e,w),v=y.k,t=y.q;w.A();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.hl(D.k.hl(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.hl(D.k.hl(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.k5(l,t)
for(j=0;j<l;++j){i=J.k5(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b0H.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b0I.prototype={}
A.akd.prototype={
mT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaJA():h.gaJC()
else x=h.at===0?h.gaJr():h.gaJt()
else x=h.gaJx()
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
p=D.i.fU(t,v)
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aJH(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.M(w.a,w.d)
i=J.M(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
yB(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.mH(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cr()
w.ay=x
if(x===255)if(v.cr()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
FW(d){var x,w=new A.GD(d)
for(;x=this.yB(),x!=null;){if(w instanceof A.GD)w=w.a[x]
if(w instanceof A.Y4)return w.a}return null},
XI(d){var x,w
for(x=0;d>0;){w=this.yB()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
Go(d){var x
if(d==null)return 0
if(d===1)return this.yB()===1?1:-1
x=this.XI(d)
if(x==null)return 0
if(x>=D.i.ex(1,d-1))return x
return x+D.i.eg(-1,d)+1},
aJy(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.FW(q)
w=x===0?0:r.Go(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.FW(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.Go(t)
e[B.ry[v]]=t;++v}},
aJB(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.FW(v)
w=x===0?0:D.i.eg(this.Go(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aJD(d,e){var x=e[0],w=this.yB()
w.toString
w=D.i.eg(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aJs(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.FW(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.XI(s)
o.toString
p.CW=o+D.i.eg(1,s)-1
break}x+=16
continue}x+=s
r=B.ry[x]
u=p.Go(t)
q=D.i.eg(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aJu(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.ry[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.FW(t)
if(s==null)throw C.t(A.cn("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.XI(v)
t.toString
p.CW=t+D.i.eg(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cn("invalid ACn encoding"))
p.cy=p.Go(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.yB()
t.toString
t=D.i.eg(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.yB()
q.toString
q=D.i.eg(q,x)
w&2&&C.I(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.eg(t,x)
w&2&&C.I(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.yB()
q.toString
q=D.i.eg(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aJH(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fU(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.OI.prototype={
jZ(d){A.d6(d,!0,null,0)
return A.b0E().bhD(d)},
l7(d,e,f){var x=A.b0E()
x.mA(0,e)
if(x.x.length!==1)throw C.t(A.cn("only single frame JPEGs supported"))
return A.der(x)},
fz(d,e){return this.l7(0,e,null)}}
A.Pz.prototype={
P(){return"PngDisposeMode."+this.b}}
A.a_J.prototype={
P(){return"PngBlendMode."+this.b}}
A.a_L.prototype={}
A.ak4.prototype={}
A.Ct.prototype={
P(){return"PngFilterType."+this.b}}
A.b9X.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b0g.prototype={}
A.a_K.prototype={
Di(d){var x,w=A.d6(d,!0,null,0).iA(8)
for(x=0;x<8;++x)if(J.M(w.a,w.d+x)!==B.Rh[x])return!1
return!0},
jZ(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.d6(b4,!0,b2,0)
b1.d=b3
x=b3.iA(8)
for(w=0;w<8;++w)if(J.M(x.a,x.d+w)!==B.Rh[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.a9()
n=b1.d.iB(4)
switch(n){case"tEXt":q=b1.d
m=q.iq(o)
q.d=q.d+(m.c-m.d)
l=m.h_()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.eg.fz(0,new Uint8Array(l.subarray(0,C.uE(0,w,k)))),D.eg.fz(0,new Uint8Array(l.subarray(q,C.uE(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iq(o)
q.d=q.d+(m.c-m.d)
j=A.cB(m,b2,0)
j.a9()
j.a9()
J.M(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iq(o)
q.d=q.d+(m.c-m.d)
i=A.cB(m,b2,0)
h=i.h_()
b3.a=i.a9()
b3.b=i.a9()
b3.c=J.M(i.a,i.d++)
b3.d=J.M(i.a,i.d++)
J.M(i.a,i.d++)
b3.f=J.M(i.a,i.d++)
b3.r=J.M(i.a,i.d++)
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
break}if(b1.d.a9()!==A.xm(h,A.xm(new C.cc(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iq(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h_()
if(b1.d.a9()!==A.xm(s.a(b3.w),A.xm(new C.cc(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iq(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h_()
g=b1.d.a9()
q=b3.x
q.toString
if(g!==A.xm(q,A.xm(new C.cc(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cn("Invalid gAMA chunk"))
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
a1=b1.d.ar()
a2=b1.d.ar()
q=b1.d
a3=J.M(q.a,q.d++)
q=b1.d
a4=J.M(q.a,q.d++)
q=B.aCY[a3]
a5=B.b7R[a4]
v.push(new A.ak4(C.c([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.a9()
D.h.gaQ(v).y.push(p)
q=b1.d
q.d=(q.d+=o-4)+4
break
case"bKGD":q=b3.d
if(q===3){q=b1.d
a6=J.M(q.a,q.d++);--o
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
b3.z=new A.Ff(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.adT(q)}}else if(q===0||q===4){b1.d.ar()
o-=2}else if(q===2||q===6){q=b1.d
q.ar()
q.ar()
q.ar()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Jr()
q=b1.d
J.M(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iq(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h_()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jl(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.c([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.a9()
r=a9.d.iB(4)
b6=a9.d
q=b6.iq(s)
b6.d=b6.d+(q.c-q.d)
p=q.h_()
u+=p.length
w.push(p)
if(a9.d.a9()!==A.xm(p,A.xm(new C.cc(r),0)))throw C.t(A.cn("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a7)(w),++n){p=w[n]
J.cAM(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cn("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.c([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.a9()
b6=a9.d
b6.iB(4)
b6.d+=4
b6=a9.d
q=b6.iq(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h_()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a7)(w),++n){p=w[n]
J.cAM(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iz.z8(b1)}catch(k){return b0}j=A.d6(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.tV(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.KG(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.ex(1,b5)
b6=new Uint8Array(h*4)
i=new A.tV(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.KG(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eE
else if(b5===2)a5=B.f6
else{if(b5===4)b6=B.f7
else b6=b5===16?B.cQ:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.i6(b0,b0,a5,0,B.bQ,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.yz(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.yz(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.yz(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.yz(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.yz(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.yz(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.yz(j,a6,0,1,1,2,b3,b4>>>1)}else a9.aYy(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.Y6(b2.Q,B.wP,b5)
b2=b2.ax
if(b2.a!==0)a6.b5w(b2)
return a6},
l7(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.jZ(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jl(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jl(s)
if(r==null)continue
if(t==null||u==null){t=r.a_8(r.gnT())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a2C}else o=!1
if(o){q=a0.f
r.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
t.ma(r)
u=r
continue}i=t.x
u=A.By((i===$?t.x=C.c([],v):i)[q],!1,!1)
h=p.w
if(h===B.a2E){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Ff(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.de3(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a2F&&s>1){i=t.x
if(i===$)i=t.x=C.c([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cyc(u,i[s-2],B.uN,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a2D?B.uN:B.uM
u=A.cyc(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.ma(u)}return t},
fz(d,e){return this.l7(0,e,null)},
yz(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.c([null,null],y.e)
s=C.c([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.Qy[J.M(a0.a,a0.d++)]
m=a0.iq(u)
a0.d=a0.d+(m.c-m.d)
d=m.h_()
t[o]=d
o=1-o
f.ags(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mf(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.adN(k,s)
l=a1.a
l=l==null?null:l.dR(j,q,null)
f.Y8(l==null?new A.fa():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.Y8(a1.jH(j+g,l),s)}}},
aYy(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c3(t,0,!1,y.p)
q=C.c([r,r],y.S)
p=C.c([0,0,0,0],y.t)
f=a0.a
o=f.gad(f)
o.A()
for(n=0,m=0;n<u;++n,m=j){l=B.Qy[J.M(d.a,d.d++)]
k=d.iq(t)
d.d=d.d+(k.c-k.d)
f=k.h_()
q[m]=f
j=1-m
g.ags(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mf(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.adN(i,p)
g.Y8(o.gU(o),p)
o.A()}}},
ags(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
default:throw C.t(A.cn("Invalid filter value: "+d.k(0)))}},
ql(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cr()
if(e===16)return d.ar()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cn("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.M(v,w)
w=s.c
s.b=D.i.ex(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fO(s.b,x)
s.c=x
return w&t},
adN(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.ql(d,w.c)
return
case 2:e[0]=x.ql(d,w.c)
e[1]=x.ql(d,w.c)
e[2]=x.ql(d,w.c)
return
case 3:e[0]=x.ql(d,w.c)
return
case 4:e[0]=x.ql(d,w.c)
e[1]=x.ql(d,w.c)
return
case 6:e[0]=x.ql(d,w.c)
e[1]=x.ql(d,w.c)
e[2]=x.ql(d,w.c)
e[3]=x.ql(d,w.c)
return}throw C.t(A.cn("Invalid color type: "+v+"."))},
Y8(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hD(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcg():0)
return}d.jJ(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hD(w,x,v,d.gcg())
return}}d.jJ(w,x,v)
return
case 3:d.se0(0,e[0])
return
case 4:d.jJ(e[0],e[1],0)
return
case 6:d.hD(e[0],e[1],e[2],e[3])
return}throw C.t(A.cn("Invalid color type: "+p+"."))}}
A.Cu.prototype={
P(){return"PnmFormat."+this.b}}
A.IM.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b9Y.prototype={
Di(d){var x
this.b=A.d6(d,!1,null,0)
x=this.Mg()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
l7(d,e,f){if(this.jZ(e)==null)return null
return this.jl(0)},
jZ(d){var x,w,v=this
v.b=A.d6(d,!1,null,0)
x=v.Mg()
if(x==="P1"){w=v.a=new A.IM(B.na)
w.e=B.a2G}else if(x==="P2"){w=v.a=new A.IM(B.na)
w.e=B.a2H}else if(x==="P5"){w=v.a=new A.IM(B.na)
w.e=B.zx}else if(x==="P3"){w=v.a=new A.IM(B.na)
w.e=B.a2I}else if(x==="P6"){w=v.a=new A.IM(B.na)
w.e=B.zy}else return v.b=null
w.a=v.Gi()
w=v.a
w.toString
w.b=v.Gi()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jl(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a2G){x=q.a
w=A.i6(r,r,B.eE,0,B.bQ,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gad(q);q.A();){v=q.gU(q)
if(s.Mg()==="1")v.jJ(1,1,1)
else v.jJ(0,0,0)}return w}else if(x===B.a2H||x===B.zx){u=s.Gi()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i6(r,r,s.alT(u),0,B.bQ,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gad(q);q.A();){v=q.gU(q)
t=s.Nd(s.a.e,u)
v.jJ(t,t,t)}return w}else if(x===B.a2I||x===B.zy){u=s.Gi()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i6(r,r,s.alT(u),0,B.bQ,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gad(q);q.A();)q.gU(q).jJ(s.Nd(s.a.e,u),s.Nd(s.a.e,u),s.Nd(s.a.e,u))
return w}return r},
alT(d){if(d>255)return B.cQ
if(d>15)return B.aJ
if(d>3)return B.f7
if(d>1)return B.f6
return B.eE},
Nd(d,e){if(d===B.zx||d===B.zy)return this.b.cr()
return this.Gi()},
Gi(){var x,w,v=this.Mg()
if(J.bM(v)===0)return 0
try{x=C.f7(v,null,null)
return x}catch(w){return 0}},
Mg(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.fZ(x,0)
w=D.p.fg(t.bhJ())
if(w.length===0)return""
for(;D.p.cN(w,"#");)w=D.p.fg(this.b.ap6(70))
t=y.U
v=C.a3(new C.b2(C.c(w.split(" "),y.T),new A.b9Z(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cN(v[u],"#")){D.h.sv(v,u)
break}D.h.G(x,v)
if(x.length===0)return""
return D.h.fZ(x,0)}}
A.aoY.prototype={}
A.aoZ.prototype={}
A.ws.prototype={}
A.ap0.prototype={}
A.ap1.prototype={}
A.ap4.prototype={}
A.ap5.prototype={}
A.a_Y.prototype={}
A.ap3.prototype={}
A.baI.prototype={
aEG(d){var x,w,v,u,t=this
d.ar()
d.ar()
d.ar()
d.ar()
x=D.i.b6(d.c-d.d,8)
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
A.PH.prototype={
ap5(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.ar()
switch(h){case 0:g.toString
this.aZy(d,e,f,g)
break
case 1:if(i==null)i=this.aZv(d,f)
g.toString
this.aZx(d,e,f,g,i,j)
break
default:throw C.t(A.cn("Unsupported compression: "+h))}},
bhI(d,e,f,g){return this.ap5(d,e,f,g,null,null,0)},
aZv(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.ar()
return w},
aZy(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.V.j4(x,0,w,255)
return}this.c=d.iA(w).h_()},
aZx(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.V.j4(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iq(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aJM(s,x,v)
v+=e}},
aJM(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.M(t,u)
t=$.oC()
t.$flags&2&&C.I(t)
t[0]=u
s=$.pM()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.M(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.I(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.M(d.a,d.d++)
w&2&&C.I(e)
e[f]=u}}}}}
A.u1.prototype={
P(){return"PsdColorMode."+this.b}}
A.baK.prototype={
aEH(d){var x,w,v=this
v.as=A.d6(d,!0,null,0)
v.aYQ()
if(v.c!==943870035)return
x=v.as.a9()
v.as.iA(x)
x=v.as.a9()
v.at=v.as.iA(x)
x=v.as.a9()
v.ax=v.as.iA(x)
w=v.as
v.ay=w.iA(w.c-w.d)},
mT(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.aZt()
w.aZu()
w.aZw()
w.ay=w.ax=w.at=w.as=null
return!0},
akq(){if(!this.mT(0))return null
return this.bii()},
bii(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.i6(e,e,B.aJ,0,B.bQ,f.b,e,0,4,e,B.aJ,d,!1)
f.y=d
d.au(0)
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
m=n==null?e:n.dR(o,r,e)
if(m==null)m=new A.fa()
l=D.k.I(m.gaz(m))
k=D.k.I(m.gaM())
j=D.k.I(m.gaN(m))
i=D.k.I(m.gaJ(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dR(n+o,q,e)
if(g==null)g=new A.fa()
f.aG6(D.k.I(g.gaz(g)),D.k.I(g.gaM()),D.k.I(g.gaN(g)),D.k.I(g.gaJ(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aG6(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.baL(d,h)
v=A.baL(e,i)
w=A.baL(f,j)
x=k
break
case 1818391150:u=A.baN(d,h)
v=A.baN(e,i)
w=A.baN(f,j)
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
case 1935897198:u=A.cvK(d,h)
v=A.cvK(e,i)
w=A.cvK(f,j)
x=k
break
case 1684633120:u=A.baM(d,h)
v=A.baM(e,i)
w=A.baM(f,j)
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
case 1870030194:u=A.cvI(d,h,g,k)
v=A.cvI(e,i,g,k)
w=A.cvI(f,j,g,k)
x=k
break
case 1934387572:u=A.cvL(d,h)
v=A.cvL(e,i)
w=A.cvL(f,j)
x=k
break
case 1749838196:u=A.cvG(d,h)
v=A.cvG(e,i)
w=A.cvG(f,j)
x=k
break
case 1984719220:u=A.cvM(d,h)
v=A.cvM(e,i)
w=A.cvM(f,j)
x=k
break
case 1816947060:u=A.cvH(d,h)
v=A.cvH(e,i)
w=A.cvH(f,j)
x=k
break
case 1884055924:u=A.cvJ(d,h)
v=A.cvJ(e,i)
w=A.cvJ(f,j)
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
case 1936553316:u=A.cvF(d,h)
v=A.cvF(e,i)
w=A.cvF(f,j)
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
n.saM(D.k.I(e*t+v*s))
n.saN(0,D.k.I(f*t+w*s))
n.saJ(0,D.k.I(g*t+x*s))},
aYQ(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.a9()
u=v.as.ar()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iA(6)
for(w=0;w<6;++w)if(J.M(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.ar()
v.b=v.as.a9()
v.a=v.as.a9()
v.f=v.as.ar()
v.r=B.bfZ[v.as.ar()]},
aZt(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.a9()
v=s.at.ar()
x=s.at
u=J.M(x.a,x.d++)
s.at.iB(u)
if((u&1)===0)++s.at.d
u=s.at.a9()
x=s.at
t=x.iq(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.ap_())}},
aZu(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.a9()
if((x&1)!==0)++x
w=o.ax.iA(x)
n=y.l
o.w=C.c([],n)
if(x>0){v=w.ar()
u=$.oB()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pL()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.ap2(C.O(v,u),C.c([],n),C.c([],s))
q.aEI(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bhC(w,o)
x=o.ax.a9()
p=o.ax.iA(x)
if(x>0){p.ar()
p.ar()
p.ar()
p.ar()
p.ar()
p.ar()
p.cr()}},
aZw(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.ar()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.ar()}else u=null
r.x=C.c([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.PH(s)
s.ap5(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cGr(r.r,r.f,r.a,r.b,r.x)},
gc0(d){return this.a},
gbP(d){return this.b}}
A.ap_.prototype={}
A.ap2.prototype={
aEI(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.a9(),a0=$.i0()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.lB()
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
x=a1.ar()
for(w=0;w<x;++w){d=a1.ar()
a0=$.oB()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.pL()[0]
a1.a9()
e.as.push(new A.PH(v))}u=a1.a9()
if(u!==943868237)throw C.t(A.cn("Invalid PSD layer signature: "+D.i.jd(u,16)))
e.r=a1.a9()
e.w=a1.cr()
a1.cr()
e.y=a1.cr()
if(a1.cr()!==0)throw C.t(A.cn("Invalid PSD layer data"))
t=a1.a9()
s=a1.iA(t)
if(t>0){t=s.a9()
if(t>0){r=s.iA(t)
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
if(t>0)new A.baI().aEG(s.iA(t))
t=s.cr()
s.iB(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.a9()
if(u!==943868237)throw C.t(A.cn("PSD invalid signature for layer additional data: "+D.i.jd(u,16)))
n=s.iB(4)
t=s.a9()
m=s.iq(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d1x(n,m))
if(n==="lrFX"){k=A.cB(o.a(a0.h(0,"lrFX")).b,null,0)
k.ar()
j=k.ar()
for(i=0;i<j;++i){k.iB(4)
h=k.iB(4)
g=k.a9()
if(h==="dsdw"){f=new A.aoZ()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.a9()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iB(8)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else if(h==="isdw"){f=new A.ap1()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.a9()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iB(8)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else if(h==="oglw"){f=new A.ap4()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iB(8)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
if(f.a===2){k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="iglw"){f=new A.ap0()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iB(8)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
if(f.a===2){J.M(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="bevl"){f=new A.aoY()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.iB(8)
k.iB(8)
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
J.M(k.a,k.d++)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
J.M(k.a,k.d++)
if(f.a===2){k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="sofi"){f=new A.ap5()
p.push(f)
f.a=k.a9()
k.iB(4)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
J.M(k.a,k.d++)
J.M(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else k.d+=g}}}}},
bhC(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bhI(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cGr(w,v,u,t,x)}}
A.PI.prototype={}
A.baJ.prototype={
l7(d,e,f){var x,w,v,u=null,t=A.cvE(e)
this.a=t
x=1
if(x===1){t=t.akq()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.akq()
if(f==null)continue
if(w==null){f.w=B.ahe
w=f}else w.ma(f)}return w},
jZ(d){return this.a=A.cvE(d)}}
A.a0_.prototype={}
A.u2.prototype={
aW(d,e){return new A.u2(this.a*e,this.b*e,this.c*e)},
al(d,e){return new A.u2(this.a+e.a,this.b+e.b,this.c+e.c)},
aG(d,e){return new A.u2(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.ll.prototype={
aW(d,e){var x=this
return new A.ll(x.a*e,x.b*e,x.c*e,x.d*e)},
al(d,e){var x=this
return new A.ll(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aG(d,e){var x=this
return new A.ll(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a_Z.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.PJ.prototype={
gbP(d){return this.f},
gc0(d){return this.r}}
A.ap6.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.ri.prototype={
sHr(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
K2(){var x=this.e,w=this.d
if(x)return new A.u2(B.fF[w>>>9],B.fF[w>>>4&31],B.eL[w&15])
else return new A.u2(B.eL[w>>>7&15],B.eL[w>>>3&15],B.ru[w&7])},
K4(){var x=this.e,w=this.d
if(x)return new A.ll(B.fF[w>>>9],B.fF[w>>>4&31],B.eL[w&15],255)
else return new A.ll(B.eL[w>>>7&15],B.eL[w>>>3&15],B.ru[w&7],B.ru[w>>>11&7])},
K3(){var x=this.r,w=this.f
if(x)return new A.u2(B.fF[w>>>10],B.fF[w>>>5&31],B.fF[w&31])
else return new A.u2(B.eL[w>>>8&15],B.eL[w>>>4&15],B.eL[w&15])},
K5(){var x=this.r,w=this.f
if(x)return new A.ll(B.fF[w>>>10],B.fF[w>>>5&31],B.fF[w&31],255)
else return new A.ll(B.eL[w>>>8&15],B.eL[w>>>4&15],B.eL[w&15],B.ru[w>>>12&7])},
FF(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
rG(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sHr(x.FF())
x.d=w>>>1&16383
x.sHr(x.FF())
x.e=(w>>>15&1)===1
x.sHr(x.FF())
x.f=w>>>16&32767
x.sHr(x.FF())
x.r=(w>>>31&1)===1
x.sHr(x.FF())}}
A.baP.prototype={
jZ(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aJw(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aJL(d)
if(x!=null){w.a=d
return w.b=x}x=w.aJJ(d)
if(x!=null){w.a=d
return w.b=x}return null},
aJL(d){var x,w,v=A.d6(d,!1,null,0)
if(v.a9()!==52)return null
if(v.a9()!==55727696)return null
x=C.c([0,0,0,0],y.t)
w=new A.PJ(x)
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
aJJ(d){var x,w,v=A.d6(d,!1,null,0)
if(v.a9()!==52)return null
x=new A.a_Z()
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
aJw(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.d6(d,!1,r,0)
if(p.a9()!==0)return r
x=new A.ap6()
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
if((D.i.eg(64,s)&q)>>>0!==0){u=D.i.eg(16,t)
v=1
break}if((D.i.eg(128,s)&q)>>>0!==0){u=D.i.eg(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jl(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.ap6){u=u.a
x=v.b
x=x.gbP(x)
w=v.a
w.toString
return v.Vg(u,x,w)}else if(u instanceof A.a_Z){u=v.a
u.toString
return v.aJI(u)}else if(u instanceof A.PJ){u=v.a
u.toString
return v.aJK(u)}return null},
l7(d,e,f){if(this.jZ(e)==null)return null
return this.jl(0)},
aJI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.d6(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
q=J.M(w.a,w.d++)
p=J.M(w.a,w.d++)
r.saz(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saJ(0,(q&15)<<4)}return s
case 17:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
o=w.ar()
n=(o&1)!==0?255:0
r.saz(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saJ(0,n)}return s
case 18:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
r.saz(0,J.M(w.a,w.d++))
r.saM(J.M(w.a,w.d++))
r.saN(0,J.M(w.a,w.d++))
r.saJ(0,J.M(w.a,w.d++))}return s
case 19:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
o=w.ar()
r.saz(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
o=w.ar()
r.saz(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
r.saz(0,J.M(w.a,w.d++))
r.saM(J.M(w.a,w.d++))
r.saN(0,J.M(w.a,w.d++))}return s
case 22:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();)x.gU(x).saz(0,J.M(w.a,w.d++))
return s
case 23:s=A.i6(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
n=J.M(w.a,w.d++)
m=J.M(w.a,w.d++)
r.saz(0,m)
r.saM(m)
r.saN(0,m)
r.saJ(0,n)}return s
case 24:return k
case 25:return x.y===0?l.a8n(u,t,w.h_()):l.Vg(u,t,w.h_())}return k},
aJK(d){var x,w,v,u=this
if(!(u.b instanceof A.PJ))return null
x=A.d6(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a8n(v.r,v.f,x.h_())
case 3:return u.Vg(v.r,v.f,x.h_())}return null},
a8n(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.i6(b5,b5,B.aJ,0,B.bQ,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.oD(D.V.gan(c7),0,null),c0=new A.ri(b9),c1=new A.ri(J.oD(D.V.gan(c7),0,null)),c2=new A.ri(J.oD(D.V.gan(c7),0,null)),c3=new A.ri(J.oD(D.V.gan(c7),0,null)),c4=new A.ri(J.oD(D.V.gan(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.yY(v,x)<<1>>>0
c0.rG(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.yY(l,p)<<1>>>0
c1.rG(0)
c2.b=A.yY(k,p)<<1>>>0
c2.rG(0)
c3.b=A.yY(l,o)<<1>>>0
c3.rG(0)
c4.b=A.yY(k,o)<<1>>>0
c4.rG(0)
j=c1.K2()
i=B.dD[r][0]
h=c2.K2()
g=B.dD[r][1]
f=c3.K2()
e=B.dD[r][2]
d=c4.K2()
a0=B.dD[r][3]
a1=c1.K3()
a2=B.dD[r][0]
a3=c2.K3()
a4=B.dD[r][1]
a5=c3.K3()
a6=B.dD[r][2]
a7=c4.K3()
a8=B.dD[r][3]
a9=B.Pt[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eL(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Vg(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.i6(a4,a4,B.aJ,0,B.bQ,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.oD(D.V.gan(b6),0,null),a9=new A.ri(a8),b0=new A.ri(J.oD(D.V.gan(b6),0,null)),b1=new A.ri(J.oD(D.V.gan(b6),0,null)),b2=new A.ri(J.oD(D.V.gan(b6),0,null)),b3=new A.ri(J.oD(D.V.gan(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.yY(v,x)<<1>>>0
a9.rG(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.yY(l,p)<<1>>>0
b0.rG(0)
b1.b=A.yY(k,p)<<1>>>0
b1.rG(0)
b2.b=A.yY(l,o)<<1>>>0
b2.rG(0)
b3.b=A.yY(k,o)<<1>>>0
b3.rG(0)
j=b0.K4()
i=B.dD[r][0]
h=b1.K4()
g=B.dD[r][1]
g=new A.ll(j.a*i,j.b*i,j.c*i,j.d*i).al(0,new A.ll(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.K4()
i=B.dD[r][2]
i=g.al(0,new A.ll(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.K4()
g=B.dD[r][3]
f=i.al(0,new A.ll(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.K5()
h=B.dD[r][0]
i=b1.K5()
j=B.dD[r][1]
j=new A.ll(g.a*h,g.b*h,g.c*h,g.d*h).al(0,new A.ll(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.K5()
h=B.dD[r][2]
h=j.al(0,new A.ll(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.K5()
j=B.dD[r][3]
e=h.al(0,new A.ll(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.Pt[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jI(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.asO.prototype={
mA(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cr()
w.b=e.cr()
x=e.cr()
w.c=x<12?B.b8X[x]:B.tW
e.ar()
w.e=e.ar()
w.f=e.cr()
e.ar()
e.ar()
w.x=e.ar()
w.y=e.ar()
w.z=e.cr()
w.Q=e.cr()},
anF(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.im||w===B.io){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc0(d){return this.x},
gbP(d){return this.y}}
A.oi.prototype={
P(){return"TgaImageType."+this.b}}
A.bjv.prototype={
l7(d,e,f){if(this.jZ(e)==null)return null
return this.jl(0)},
jZ(d){var x,w,v,u,t=this
t.a=new A.asO(B.tW)
x=A.d6(d,!1,null,0)
t.b=x
w=x.iA(18)
t.a.mA(0,w)
x=t.a
if(!x.anF())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.im||u===B.io)x.as=v.iA(x.e*D.i.Y(x.f,3)).h_()
x=t.a
x.ax=t.b.d
return x},
jl(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a4z)return x.a8m()
else if(w===B.a4y||w===B.io)return x.aJO()
else if(w===B.im)return x.a8m()
return null},
a8i(d,e){var x,w,v,u,t,s,r,q=this,p=A.d6(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.ar()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rk(s,w)
e.rj(s,v)
e.ri(s,u)
e.rh(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.M(p.a,p.d++)
v=J.M(p.a,p.d++)
w=J.M(p.a,p.d++)
t=r?J.M(p.a,p.d++):255
e.rk(s,w)
e.rj(s,v)
e.ri(s,u)
e.rh(s,t)}}},
aJO(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.i6(i,i,B.aJ,0,B.bQ,a0,i,0,a1,i,B.aJ,d,h===B.im||h===B.io)
h=x.a
if((h==null?i:h.geD())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geD()
d.toString
j.a8i(h,d)}w=x.gc0(0)
v=x.gbP(0)-1
h=g===8
u=0
while(!0){d=j.b
d===$&&C.a()
a0=d.d
if(!(a0<d.c&&v>=0))break
a1=d.a
d.d=a0+1
t=J.M(a1,a0)
s=(t&127)+1
r=0
if((t&128)!==0)if(h){d=j.b
q=J.M(d.a,d.d++)
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.ln(u,v,q)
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
if(d!=null)d.jI(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{l=J.M(d.a,d.d++)
d=j.b
m=J.M(d.a,d.d++)
d=j.b
q=J.M(d.a,d.d++)
if(e){d=j.b
k=J.M(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jI(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.M(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.ln(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.ar()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jI(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
d=j.b
if(d.d>=d.c){u=o
break}if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else for(p=0;p<s;++p){d=j.b
l=J.M(d.a,d.d++)
d=j.b
m=J.M(d.a,d.d++)
d=j.b
q=J.M(d.a,d.d++)
if(e){d=j.b
k=J.M(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.jI(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
a8m(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.im||u===B.io){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.i6(h,h,B.aJ,0,B.bQ,t,h,0,s,h,B.aJ,u,x===B.im||x===B.io)
x=i.a
u=x.c
if(u===B.im||u===B.io){x=x.as
x.toString
u=r.a
u=u==null?h:u.geD()
u.toString
i.a8i(x,u)}if(w===8)for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.M(g.a,g.d++)
g=r.a
if(g!=null)g.ln(p,q,o);++p}}else if(g)for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.ar()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jI(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
l=J.M(g.a,g.d++)
g=i.b
k=J.M(g.a,g.d++)
g=i.b
j=J.M(g.a,g.d++)
if(v){g=i.b
m=J.M(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.jI(p,q,j,k,l,m);++p}}return r}}
A.bjH.prototype={
iz(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cr()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.ex(w,v)+(t.b&B.my[v])
d-=v
t.c=8
t.b=J.M(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cr()}x=D.i.ex(w,d)
v=t.b
u=t.c-d
w=x+(D.i.mH(v,u)&B.my[d])
t.c=u}return w}}
A.asQ.prototype={
k(d){var x=this,w=x.a,v=$.csz().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
nV(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iA(x*(w!==B.az?B.j5[w.a]:0))
switch(w.a){case 1:return u.e=new A.yo(new Uint8Array(C.ct(v.iA(x).h_())))
case 2:return u.e=new A.GR(x===0?"":v.iB(x-1))
case 7:return u.e=new A.yo(new Uint8Array(C.ct(v.iA(x).h_())))
case 3:return u.e=A.cE7(v,x)
case 4:return u.e=A.cE2(v,x)
case 5:return u.e=A.cE3(v,x)
case 11:return u.e=A.cE8(v,x)
case 12:return u.e=A.cE1(v,x)
case 6:return u.e=new A.Bw(new Int8Array(C.ct(J.csL(D.V.gan(v.h_()),0,x))))
case 8:return u.e=A.cE6(v,x)
case 9:return u.e=A.cE4(v,x)
case 10:return u.e=A.cE5(v,x)
case 0:return null}}}
A.bjJ.prototype={
b9i(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b6(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Ve(d,w,f)
w+=x}},
Ve(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.w4(10)
u=B.PU[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.r8[(v<<2&12|p.no(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.ks(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.ks(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.KT[p.no(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Nj[p.w4(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.ks(5)
u=B.r8[p.no(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.og(d,e,f,r)
f+=r
p.ks(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{p.og(d,e,f,r)
f+=r
p.ks(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.KL[p.no(2)]
r=u>>>5&2047
p.og(d,e,f,r)
f+=r
p.ks(2-(u>>>1&15))
p.f[p.d++]=f}else{p.og(d,e,f,r)
f+=r
p.ks(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
b9j(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b6(x+7,8)
v=C.c3(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.adK()!==1)throw C.t(A.cn("TIFFFaxDecoder3"))
e.Ve(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.adK()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.a9X(q,p,v)
n=v[0]
m=v[1]
l=B.PF[e.no(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.og(d,u,r,m-r)}e.ks(7-j)
r=m
q=r}else if(k===1){e.ks(7-j)
i=o+1
h=i+1
if(p){r+=e.LK()
e.f[o]=r
g=e.LJ()
e.og(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.LJ()
e.og(d,u,r,g)
r+=g
e.f[o]=r
r+=e.LK()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.og(d,u,r,f-r)
e.ks(7-j)}else throw C.t(A.cn("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Ve(d,u,a1)
u+=w}},
b9n(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b6(x+7,8)
v=C.c3(2,null,!1,y.s)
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
a2.a9X(p,o,v)
m=v[0]
l=v[1]
k=B.PF[a2.no(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.og(a3,t,q,l-q)}a2.ks(7-i)
q=l
p=q}else if(j===1){a2.ks(7-i)
h=n+1
g=h+1
if(o){q+=a2.LK()
r[n]=q
f=a2.LJ()
a2.og(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.LJ()
a2.og(a3,t,q,f)
q+=f
r[n]=q
q+=a2.LK()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.og(a3,t,q,e-q)
a2.ks(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.no(3)!==7)throw C.t(A.cn("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.no(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.no(1)===0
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
a2.og(a3,t,q,1);++q
n=h}}}else throw C.t(A.cn("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
LK(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.w4(10)
u=B.PU[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.r8[(v<<2&12|r.no(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.ks(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.ks(10-t)
if((u&1)===0)w=!1}}return x},
LJ(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.KT[r.no(4)]
u=v>>>5&2047
if(u===100){v=B.Nj[r.w4(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.ks(5)
v=B.r8[r.no(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.ks(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{x+=s&2047
r.ks(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.KL[r.no(2)]
x+=v>>>5&2047
r.ks(2-(v>>>1&15))}else{x+=u
r.ks(4-(v>>>1&15))}w=!0}}return x},
adK(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.w4(12)!==1)throw C.t(A.cn("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.w4(x)!==0)throw C.t(A.cn(u))
if(x<4)if(v.w4(8)!==0)throw C.t(A.cn(u))
for(;w=v.w4(8),w!==1;)if(w!==0)throw C.t(A.cn(u))}if(v.at===0)return 1
else return v.no(1)},
a9X(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
og(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.ex(1,7-p)
w=J.M(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cy(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.M(d.a,d.d+q)
t=D.i.ex(1,7-(s&7))
J.cy(d.a,d.d+q,(v|t)>>>0);++s}},
w4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&C.a()
x=j.d
w=j.c-x-1
v=k.x
u=k.c
t=0
s=0
if(u===1){v.toString
r=J.M(j.a,x+v)
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=J.M(u,x+j)
else{t=J.M(u,x+j)
j=k.r
s=J.M(j.a,j.d+(v+2))}}}else if(u===2){v.toString
r=B.kI[J.M(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kI[J.M(u,x+j)&255]
else{t=B.kI[J.M(u,x+j)&255]
j=k.r
s=B.kI[J.M(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cn("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.ex(r&B.my[q],p)
l=D.i.fO(t&B.y7[n],8-n)
if(o!==0){l=D.i.ex(l,o)|D.i.fO(s&B.y7[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
no(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
m===$&&C.a()
x=m.d
w=m.c-x-1
v=n.x
u=n.c
t=0
if(u===1){v.toString
s=J.M(m.a,x+v)
if(!(v===w)){m=n.r
t=J.M(m.a,m.d+(v+1))}}else if(u===2){v.toString
s=B.kI[J.M(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kI[J.M(m.a,m.d+(v+1))&255]}}else throw C.t(A.cn("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fO(s&B.my[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.ex(s&B.my[r],-p)|D.i.fO(t&B.y7[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
ks(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.asR.prototype={
aES(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cB(d,g,0),e=d.ar()
for(x=h.a,w=0;w<e;++w){v=d.ar()
u=d.ar()
t=B.O1[u]
s=B.j5[u]
r=d.a9()
if(r*s>4)q=d.a9()
else{q=d.d
d.d=q+4}p=new A.asQ(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.nV(0)
o=o==null?g:o.I(0)
h.b=o==null?0:o}else if(v===257){o=p.nV(0)
o=o==null?g:o.I(0)
h.c=o==null?0:o}else if(v===262){n=p.nV(0)
m=n==null?g:n.I(0)
if(m==null)m=17
if(m<17)h.d=B.b6S[m]
else h.d=B.AI}else if(v===259){o=p.nV(0)
o=o==null?g:o.I(0)
h.e=o==null?0:o}else if(v===258){o=p.nV(0)
o=o==null?g:o.I(0)
h.f=o==null?0:o}else if(v===277){o=p.nV(0)
o=o==null?g:o.I(0)
h.r=o==null?0:o}else if(v===317){o=p.nV(0)
o=o==null?g:o.I(0)
h.z=o==null?0:o}else if(v===339){o=p.nV(0)
n=o==null?g:o.I(0)
h.w=B.b7W[n==null?0:n]}else if(v===320){n=p.nV(0)
if(n!=null){o=J.cSW(D.V.gan(n.r3()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.AJ)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.AH)h.y=!0
if(x.aK(0,324)){h.ax=h.Bq(322)
h.ay=h.Bq(323)
h.ch=h.Nc(324)
h.CW=h.Nc(325)}else{h.ax=h.Nb(322,h.b)
if(!x.aK(0,278))h.ay=h.Nb(323,h.c)
else{i=h.Bq(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Nc(273)
h.CW=h.Nc(279)}o=h.b
l=h.ax
h.cx=D.i.fU(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fU(l+o-1,o)
h.dx=h.Nb(266,1)
h.dy=h.Bq(292)
h.fr=h.Bq(293)
h.Bq(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.AG
else if(x===4&&h.r===1)h.x=B.bRy
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bRz
else if(x===2)h.x=B.bRA
else h.x=B.tY}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a4B
else if(x===4)h.x=B.bRC
else h.x=B.tY}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bRB
break
case 4:if(h.f===1&&h.r===1)h.x=B.AG
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a4B
else{if(x.aK(0,530)){n=x.h(0,530).nV(0)
h.Q=n.I(0)
x=h.as=n.iC(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.tY
else if(h.f===8&&h.r===3)h.x=B.bRD}break
default:if(D.i.ah(h.f,8)===0)h.x=B.tY
break}},
fz(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nC,a0=e===B.bT
e=g.f
if(e===1)x=B.eE
else if(e===2)x=B.f6
else{if(e===4)e=B.f7
else if(d&&e===16)e=B.h9
else if(d&&e===32)e=B.hL
else if(d&&e===64)e=B.iO
else if(a0&&e===8)e=B.iP
else if(a0&&e===16)e=B.iQ
else if(a0&&e===32)e=B.iR
else if(e===16)e=B.cQ
else e=e===32?B.hM:B.aJ
x=e}w=g.go!=null&&g.d===B.AJ
v=w?3:g.r
e=g.b
u=A.i6(f,f,x,0,B.bQ,g.c,f,0,v,f,x,e,w)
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
e.o0(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aJP(a2,u,h,j);++h;++i}++j}return u},
aJP(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.AG){a8.aJz(b0,b1,b2,b3)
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
else if(u===5){w=A.d6(new Uint8Array(p),!1,a9,0)
v=A.cF3()
try{J.cT0(v,A.cB(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.M(u.a,u.d+l)
j=w
i=a8.r
i=J.M(j.a,j.d+(l-i))
J.cy(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.d6(new Uint8Array(p),!1,a9,0)
a8.a8l(b0,p,w.a)}else if(u===32946)w=A.d6(B.iz.z8(b0.E9(0,0,x)),!1,a9,0)
else if(u===8)w=A.d6(B.iz.z8(b0.E9(0,0,x)),!1,a9,0)
else if(u===6){a8.aTX(new A.OI().fz(0,y.D.a(b0.E9(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cn("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nC){u=a8.f
if(u===32){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
d=$.Eo()[0]}else if(u===64)d=w.S2()
else if(u===16){u=w.ar()
r=$.i4
d=(r!=null?r:A.j1())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.ln(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pM()[0]}else{u=w
d=J.M(u.a,u.d++)}else if(r===16)if(u===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pL()[0]}else d=w.ar()
else if(r===32)if(u===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lB()[0]}else d=w.a9()
else d=0
if(a8.d===B.AH){u=b1.a
a0=u==null?a9:u.gcg()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.ln(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pM()[0]}else{u=w
a1=J.M(u.a,u.d++)}if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pM()[0]}else{u=w
a2=J.M(u.a,u.d++)}}else if(u===16){if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pL()[0]}else a1=w.ar()
if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pL()[0]}else a2=w.ar()}else if(u===32){if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lB()[0]}else a1=w.a9()
if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lB()[0]}else a2=w.a9()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eL(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nC){u=a8.f
if(u===32){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
u=$.Eo()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.S2()
else if(u===16){u=w.ar()
r=$.i4
a3=(r!=null?r:A.j1())[u]
u=w.ar()
r=$.i4
a4=(r!=null?r:A.j1())[u]
u=w.ar()
r=$.i4
a5=(r!=null?r:A.j1())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eL(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pM()[0]}else{u=w
a3=J.M(u.a,u.d++)}if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pM()[0]}else{u=w
a4=J.M(u.a,u.d++)}if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pM()[0]}else{u=w
a5=J.M(u.a,u.d++)}}else if(r===16){if(u===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pL()[0]}else a3=w.ar()
if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pL()[0]}else a4=w.ar()
if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pL()[0]}else a5=w.ar()}else if(r===32){if(u===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lB()[0]}else a3=w.a9()
if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lB()[0]}else a4=w.a9()
if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lB()[0]}else a5=w.a9()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eL(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nC){u=a8.f
if(u===32){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
u=$.Eo()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]
r[0]=w.a9()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.S2()
else if(u===16){u=w.ar()
r=$.i4
a3=(r!=null?r:A.j1())[u]
u=w.ar()
r=$.i4
a4=(r!=null?r:A.j1())[u]
u=w.ar()
r=$.i4
a5=(r!=null?r:A.j1())[u]
u=w.ar()
r=$.i4
a6=(r!=null?r:A.j1())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jI(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pM()[0]}else{u=w
a3=J.M(u.a,u.d++)}if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pM()[0]}else{u=w
a4=J.M(u.a,u.d++)}if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pM()[0]}else{u=w
a5=J.M(u.a,u.d++)}if(a8.w===B.bT){u=w
u=J.M(u.a,u.d++)
r=$.oC()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pM()[0]}else{u=w
a6=J.M(u.a,u.d++)}}else if(r===16){if(u===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pL()[0]}else a3=w.ar()
if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pL()[0]}else a4=w.ar()
if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pL()[0]}else a5=w.ar()
if(a8.w===B.bT){u=w.ar()
r=$.oB()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pL()[0]}else a6=w.ar()}else if(r===32){if(u===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lB()[0]}else a3=w.a9()
if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lB()[0]}else a4=w.a9()
if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lB()[0]}else a5=w.a9()
if(a8.w===B.bT){u=w.a9()
r=$.i0()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lB()[0]}else a6=w.a9()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a4C){a7=A.cLy(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcg()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jI(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cn("Unsupported bitsPerSample: "+u))},
aTX(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dR(v,x,null)
if(u==null)u=new A.fa()
e.tI(v+f,w,u)}},
aJz(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.ah(a2,8)===0?D.i.b6(a2,8)*u:(D.i.b6(a2,8)+1)*u
x=A.d6(new Uint8Array(a2*u),!1,a1,0)
a0.a8l(a3,q,x.a)}else if(r===5){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
A.cF3().akp(0,A.cB(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.M(a2.a,a2.d+n)
r=x
m=a0.r
m=J.M(r.a,r.d+(n-m))
J.cy(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
try{A.cwi(a0.dx,a0.ax,a0.ay).b9i(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
try{A.cwi(a0.dx,a0.ax,a0.ay).b9j(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
try{A.cwi(a0.dx,a0.ax,a0.ay).b9n(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.d6(B.iz.z8(a3.E9(0,0,s)),!1,a1,0)
else if(r===32946)x=A.d6(B.iz.z8(a3.E9(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cn("Unsupported Compression Type: "+r))
k=new A.bjH(x)
j=a4.gcg()
a2=a0.y
i=a2?j:0
h=a2?0:j
for(g=t,f=0;f<a0.ay;++f,++g){for(e=v,d=0;d<a0.ax;++d,++e){a2=a4.a
u=a2==null
r=u?a1:a2.b
if(g<(r==null?0:r)){a2=u?a1:a2.a
a2=e>=(a2==null?0:a2)}else a2=!0
if(a2)break
a2=k.iz(1)
u=a4.a
if(a2===0){if(u!=null)u.eL(e,g,i,0,0)}else if(u!=null)u.eL(e,g,h,0,0)}k.c=0}},
a8l(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e4(f),w=0,v=0;v<e;){u=w+1
t=J.M(d.a,d.d+w)
s=$.oC()
s.$flags&2&&C.I(s)
s[0]=t
r=$.pM()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.M(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.M(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Nb(d,e){var x=this.a
if(!x.aK(0,d))return e
x=x.h(0,d).nV(0)
x=x==null?null:x.I(0)
return x==null?0:x},
Bq(d){return this.Nb(d,0)},
Nc(d){var x,w=this.a
if(!w.aK(0,d))return null
x=w.h(0,d)
w=x.nV(0)
w.toString
return C.w5(x.c,w.gv5(w),!0,y.p)}}
A.Kg.prototype={
P(){return"TiffFormat."+this.b}}
A.kR.prototype={
P(){return"TiffPhotometricType."+this.b}}
A.rz.prototype={
P(){return"TiffImageType."+this.b}}
A.bjK.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b2m.prototype={
akp(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bM(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cn("Invalid LZW Data"))
r.abF()
r.d=r.c=0
v=r.W0()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.abF()
v=r.W0()
r.as=0
if(v===257)break
J.cy(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aae(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cy(r.r,r.w++,w[s])
r.a69(u,w[r.as-1])}else{r.aae(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cy(r.r,r.w++,w[s])
J.cy(r.r,r.w++,w[r.as-1])
r.a69(u,w[r.as-1])}u=v}v=r.W0()}},
a69(d,e){var x,w=this,v=w.y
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
aae(d){var x,w,v,u,t,s,r=this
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
W0(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fO(t.c,s)&B.aQt[w-9]},
abF(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cs.j4(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bjI.prototype={
jZ(d){var x=this,w=A.d6(d,!1,null,0)
x.c=w
w=x.XH(w)
x.a=w
if(w!=null)x.b=A.cu5(A.d6(d,!1,null,0))
return x.a},
jl(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.fz(0,x)
v=this.b
if(v!=null)w.e=v
return w},
l7(d,e,f){var x=this,w=A.d6(e,!1,null,0)
x.c=w
w=x.XH(w)
x.a=w
if(w==null)return null
return x.jl(0)},
XH(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.c([],y.R),m=new A.bjK(n),l=d.ar()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.ar()
m.d=v
if(v!==42)return o
u=d.a9()
t=A.cB(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.asR(C.O(v,s),B.AI,B.a4A,B.bRE)
r.aES(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.a9()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bkY.prototype={
HL(){var x,w=this.a,v=w.pV()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.pV()!==2752925)return!1
x=this.b
x.a=w.ar()
x.b=w.ar()
return!0},
mT(d){var x,w,v,u=this,t=null
if(!u.aNb())return t
x=u.b
w=x.a
u.d=A.i6(t,t,B.aJ,0,B.bQ,x.b,t,0,4,t,B.aJ,w,!1)
u.aTf()
if(!u.aXH())return t
x=x.w
if(x.length!==0){v=A.d6(new C.cc(x),!1,t,0)
x=u.d
x.toString
x.e=A.cu5(v)}return u.d},
aNb(){var x,w,v,u,t=this
if(!t.HL())return!1
t.fr=A.d58()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.atv(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cIp(x.iq(u))
t.c=u
x.d+=v.d
u.fw(1)
t.c.fw(1)
t.aXQ(t.x,t.fr)
t.aXG()
if(!t.aXM(x))return!1
t.aXO()
t.c.fw(1)
t.aXN()
return!0},
aXQ(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fw(1)!==0
d.a=t
if(t){d.b=u.c.fw(1)!==0
if(u.c.fw(1)!==0){d.c=u.c.fw(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fw(1)!==0){w=u.c
v=w.fw(7)
w=w.fw(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fw(1)!==0){w=u.c
v=w.fw(6)
w=w.fw(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fw(1)!==0?u.c.fw(8):255
t.$flags&2&&C.I(t)
t[x]=w}}else d.b=!1
return!0},
aXG(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fw(1)!==0
t.b=u.c.fw(6)
t.c=u.c.fw(3)
s=u.c.fw(1)!==0
t.d=s
if(s)if(u.c.fw(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fw(1)!==0){w=u.c
v=w.fw(6)
w=w.fw(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fw(1)!==0){w=u.c
v=w.fw(6)
w=w.fw(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bv=s
return!0},
aXM(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.eg(1,p.fw(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.L_(3,v)
s=w+((J.M(t.a,t.d)|J.M(t.a,t.d+1)<<8|J.M(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a3h(d.ya(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cIp(d.ya(q-w,d.d-d.b+w))
return w<q},
aXO(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fw(7)
w=i.c.fw(1)!==0?i.c.Ev(4):0
v=i.c.fw(1)!==0?i.c.Ev(4):0
u=i.c.fw(1)!==0?i.c.Ev(4):0
t=i.c.fw(1)!==0?i.c.Ev(4):0
s=i.c.fw(1)!==0?i.c.Ev(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.xR[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.xT[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.xR[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.xT[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.xR[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.xT[j]}},
aXN(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hO(B.bdN[x][w][v][u])!==0?r.c.fw(8):B.aPU[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fw(1)!==0
r.fx=t
if(t)r.fy=r.c.fw(8)},
aYJ(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bv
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
aTf(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.a7=j
x=J.k5(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.c([new A.Ks(),new A.Ks()],j)
m.D=x
j=m.at
j.toString
x=J.k5(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.atw(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bv
t.toString
s=B.x5[t]
r=s*u
q=(s/2|0)*j
m.p1=A.d6(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.d6(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.d6(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.d6(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.d6(new Uint8Array(p),!1,l,0)
m.ry=A.d6(new Uint8Array(p),!1,l,0)
k=m.bv
k.toString
o=B.x5[k]
if(k===2)m.ch=m.ay=0
else{k=m.y
k===$&&C.a()
k=D.i.b6(k-o,16)
m.ay=k
j=m.Q
j.toString
j=D.i.b6(j-o,16)
m.ch=j
if(k<0)m.ay=0
if(j<0)m.ch=0}k=m.as
k.toString
k=D.i.b6(k+15+o,16)
m.cx=k
j=m.z
j===$&&C.a()
j=D.i.b6(j+15+o,16)
m.CW=j
u=m.at
u.toString
if(j>u)m.CW=u
j=m.ax
j.toString
if(k>j)m.cx=j
n=u+1
x=J.k5(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.att()
m.k3=x
k=m.at
k.toString
x=J.k5(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.atu(j,new Uint8Array(16))}m.bO=x
k=m.at
k.toString
m.k4=C.c3(k,l,!1,y.B)
m.aYJ()
A.d4A()
m.e=new A.bkZ()
return!0},
aXH(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
u=u.hO(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hO(o.a[1]):2+t.hO(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hO(t)!==0}else n=!1
j.aXL()
if(!n)n=j.aXP(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bv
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
D.V.j4(x,0,4,0)
j.y1=0
j.aZL()
u=j.bv
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aMf(k))return!1
u=++j.y2}return!0},
aZL(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.d6(a5,!1,a3,40)
w=A.d6(a2.ok,!1,a3,584)
v=A.d6(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bO
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.pO(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.pO(q,4,w,t)
v.pO(q,4,v,t)}}else{for(r=0;r<16;++r)J.cy(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cy(w.a,w.d+t,129)
J.cy(v.a,v.d+t,129)}if(a5){J.cy(v.a,v.d+-33,129)
J.cy(w.a,w.d+-33,129)
J.cy(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.x8(-32,16,p.a)
w.x8(-32,8,p.b)
v.x8(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.uO(t,q,q+21,127)
q=w.a
t=w.d+-33
J.uO(q,t,t+9,127)
t=v.a
q=v.d+-33
J.uO(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cB(x,a3,-16)
l=m.JJ()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.uO(q,k,k+4,t)}else m.x8(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.RI[i])
B.b9Q[t[i]].$1(h)
n.toString
q=i*16
a2.a8Q(n,new A.mf(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cIs(u,a4,s.c[0])
t.toString
B.bfv[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.RI[i])
n.toString
t=i*16
a2.a8Q(n,new A.mf(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cIs(u,a4,s.d)
q.toString
B.NU[q].$1(w)
B.NU[q].$1(v)
q=Math.min(384,384)
g=new A.mf(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tz(g,w)
k.tz(A.cB(g,a3,16),A.cB(w,a3,4))
f=A.cB(g,a3,32)
e=A.cB(w,a3,128)
k.tz(f,e)
k.tz(A.cB(f,a3,16),A.cB(e,a3,4))}else{k===$&&C.a()
k.apZ(g,w)}}d=new A.mf(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tz(d,v)
q.tz(A.cB(d,a3,16),A.cB(v,a3,4))
t=A.cB(d,a3,32)
k=A.cB(v,a3,128)
q.tz(t,k)
q.tz(A.cB(t,a3,16),A.cB(k,a3,4))}else{q===$&&C.a()
q.apZ(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.V.ec(p.a,0,16,x.h_(),480)
D.V.ec(p.b,0,8,w.h_(),224)
D.V.ec(p.c,0,8,v.h_(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.pO(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.pO(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.pO(a1+r*t,8,v,k)}++u}},
a8Q(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bjt(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.M(e.a,e.d)+4
v=D.i.jW(D.i.Y(J.M(e.a,e.d+4)*35468,16),32)
u=D.i.jW(D.i.Y(J.M(e.a,e.d+4)*85627,16),32)
t=D.i.jW(D.i.Y(J.M(e.a,e.d+1)*35468,16),32)
s=D.i.jW(D.i.Y(J.M(e.a,e.d+1)*85627,16),32)
A.bl0(f,0,w+u,s,t)
A.bl0(f,1,w+v,s,t)
A.bl0(f,2,w-v,s,t)
A.bl0(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.JM(e,f)
break
default:break}},
aKO(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cB(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bv===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a4t(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.axO(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a4u(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.axP(w,k,u)}}else{t=m.R8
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
x.B8(w,1,k,16,s,v,p)
t.toString
x.B8(r,1,t,8,s,v,p)
x.B8(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bbJ(w,k,u,v,p)
t.toString
o=A.cB(r,l,4)
n=A.cB(q,l,4)
x.B7(o,1,t,8,u,v,p)
x.B7(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.B8(w,k,1,16,s,v,p)
t.toString
x.B8(r,t,1,8,s,v,p)
x.B8(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bjN(w,k,u,v,p)
t.toString
x=4*t
o=A.cB(r,l,x)
n=A.cB(q,l,x)
j.B7(o,t,1,8,u,v,p)
j.B7(n,t,1,8,u,v,p)}}},
aM2(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aKO(x,w.y2);++x}},
aMf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bv
e.toString
x=B.x5[e]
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
if(d)g.aM2()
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
if(g.a7!=null&&o<n){m=g.xr=g.aJR(o,n-o)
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
g.aYT(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.pO(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.pO(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.pO(s,v,q,8*m)}return!0},
aYT(d,e,f,g){if(f<=0||g<=0)return!1
this.aLw(e,f,g)
this.aLv(e,f,g)
return!0},
UR(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Oe(d,e,f,g){var x=19077*d
g.m(0,0,this.UR(x+26149*f+-3644112))
g.m(0,1,this.UR(x-6419*e-13320*f+2229552))
g.m(0,2,this.UR(x+33050*e+-4527440))},
NY(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bla(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.M(a7.a,a7.d),J.M(a8.a,a8.d)),a3=d.$2(J.M(a9.a,a9.d),J.M(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Oe(J.M(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.M(a6.a,a6.d)
b2.toString
f.Oe(w,a4&255,a4>>>16,b2)
b2.m(0,3,255)}for(v=1;v<=a1;++v,a3=t,a2=u){u=d.$2(J.M(a7.a,a7.d+v),J.M(a8.a,a8.d+v))
t=d.$2(J.M(a9.a,a9.d+v),J.M(b0.a,b0.d+v))
s=a2+u+a3+t+524296
r=D.i.Y(s+2*(u+a3),3)
q=D.i.Y(s+2*(a2+t),3)
a4=D.i.Y(r+a2,1)
p=D.i.Y(q+u,1)
w=2*v
o=w-1
n=J.M(a5.a,a5.d+o)
m=a4&255
l=a4>>>16
k=o*4
j=A.cB(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.cy(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cy(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cy(j.a,j.d+2,h)
J.cy(j.a,j.d+3,255)
n=J.M(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cB(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cy(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cy(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cy(i.a,i.d+2,h)
J.cy(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.M(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cB(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cy(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cy(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cy(k.a,k.d+2,h)
J.cy(k.a,k.d+3,255)
w=J.M(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cB(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cy(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cy(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cy(j.a,j.d+2,h)
J.cy(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.M(a5.a,a5.d+a0)
o=a0*4
n=A.cB(b1,e,o)
f.Oe(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.M(a6.a,a6.d+a0)
b2.toString
o=A.cB(b2,e,o)
f.Oe(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aLv(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cB(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.M(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dR(s,u,null);(q==null?new A.fa():q).saJ(0,r)}x.d=x.d+o.a}},
aLw(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.d6(J.dT(l.d.gan(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.NY(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.NY(j,x,r,q,w,v,A.cB(i,k,-s),i,e)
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
l.NY(A.cB(x,k,-n),x,r,q,w,v,A.cB(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.x8(0,e,x)
l.rx.x8(0,t,w)
l.ry.x8(0,t,v);--p}else if((u&1)===0)l.NY(x,k,w,v,w,v,A.cB(i,k,s),k,e)
return p},
aJR(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ap=new Uint8Array(n)
x=o.a7
w=new A.blR(x,m,l)
v=x.cr()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge1())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.atO(B.nF,C.c([],y.J))
t.a=m
t.b=l
n=C.c([],y.A)
u=C.c([],y.F)
s=new Uint32Array(2)
r=new A.atr(x,s)
s=r.d=J.dT(D.cs.gan(s),0,null)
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
u=new A.ak5(r,t,n,u)
u.db=m
w.x=u
u.Fo(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a5p&&n.aTH()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.oD(D.V.gan(x),0,null)}else{w.y=!1
w.x.a6k()}}else w.r=1
o.a5=w}n=o.a5
n===$&&C.a()
if(!n.w){x=o.ap
x===$&&C.a()
if(!n.HK(0,d,e,x))return null}n=o.ap
n===$&&C.a()
return A.d6(n,!1,null,d*m)},
aXP(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bO
a3===$&&C.a()
w=a3[a1.y1]
v=A.d6(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bf0(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.d6(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.VY(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b39(t,v)
else{q=D.i.Y(J.M(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cy(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.VY(a5,o,i+(m&1),x.a,n,v)
i=r>n?1:0
m=m>>>1|i<<7
a3=J.M(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=h<<2|a3
v.d+=16}m=m>>>4
l=l>>>1|i<<7
k=(k<<8|h)>>>0}f=l>>>4
for(e=m,d=0,a0=0;a0<4;a0+=2){a3=4+a0
m=D.i.i7(a4.a,a3)
l=D.i.i7(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.VY(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.M(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.eg(h,4*a0))>>>0
e=(e|D.i.eg(m<<4>>>0,a0))>>>0
f=(f|D.i.eg(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
b39(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
for(x=0;x<4;++x){w=12+x
v=J.M(d.a,d.d+x)+J.M(d.a,d.d+w)
u=4+x
t=8+x
s=J.M(d.a,d.d+u)+J.M(d.a,d.d+t)
r=J.M(d.a,d.d+u)-J.M(d.a,d.d+t)
q=J.M(d.a,d.d+x)-J.M(d.a,d.d+w)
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
J.cy(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cy(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cy(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cy(e.a,e.d+(p+48),u)
p+=64}},
aNf(d,e){var x,w,v,u,t,s
if(d.hO(e[3])===0)x=d.hO(e[4])===0?2:3+d.hO(e[5])
else if(d.hO(e[6])===0)x=d.hO(e[7])===0?5+d.hO(159):7+2*d.hO(165)+d.hO(145)
else{w=d.hO(e[8])
v=2*w+d.hO(e[9+w])
u=B.b09[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hO(u[s])
x+=3+D.i.eg(8,v)}return x},
VY(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hO(p[0])===0)return h
for(;d.hO(p[1])===0;){++h
p=e[B.Qu[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.Qu[x]].a
if(d.hO(p[2])===0){p=w[1]
v=1}else{v=this.aNf(d,p)
p=w[2]}u=B.b8D[h]
t=d.b
t===$&&C.a()
s=d.a6C(D.i.Y(t,1))
t=d.b
r=B.PM[t]
d.b=B.PI[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cy(i.a,i.d+u,t*q)}return 16},
aXL(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bO
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hO(145)===0
x.b=n
if(!n){if(o.c.hO(156)!==0)w=o.c.hO(128)!==0?1:3
else w=o.c.hO(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.V.j4(l,m,m+4,w)
D.V.j4(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.b8O[l[j]][w]
q=B.Ox[o.c.hO(r[0])]
for(;q>0;)q=B.Ox[2*q+o.c.hO(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.V.ec(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hO(142)===0)n=0
else if(o.c.hO(114)===0)n=2
else n=o.c.hO(183)!==0?1:3
x.d=n}}
A.a3h.prototype={
fw(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.ex(this.hO(128),w))>>>0
return x},
Ev(d){var x=this.fw(d)
return this.fw(1)===1?-x:x},
hO(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a6C(D.i.Y(v*d,8))
if(w.b<=126)w.b1_()
return x},
a6C(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.mH(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.ex(w,t)
return 1}else{s.b=d
return 0}},
b1_(){var x,w=this,v=w.b
v===$&&C.a()
x=B.PM[v]
w.b=B.PI[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bkZ.prototype={
a4u(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.acy(w,e,f))this.LQ(w,e)}},
a4t(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.acy(w,1,f))this.LQ(w,1)}},
axP(d,e,f){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a4u(v,e,f)}},
axO(d,e,f){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a4t(w,e,f)}},
bjN(d,e,f,g,h){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.B7(v,e,1,16,f,g,h)}},
bbJ(d,e,f,g,h){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.B7(w,1,e,16,f,g,h)}},
B8(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cB(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.acz(h,e,a0,a1))if(this.abk(h,e,a2))this.LQ(h,e)
else{s=J.M(h.a,h.d+x)
r=J.M(h.a,h.d+w)
q=J.M(h.a,h.d+v)
p=J.M(h.a,h.d)
o=J.M(h.a,h.d+e)
n=J.M(h.a,h.d+u)
m=$.csk()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.pK()[255+s+i]
J.cy(h.a,h.d+x,m)
m=$.pK()[255+r+j]
J.cy(h.a,h.d+w,m)
m=$.pK()[255+q+k]
J.cy(h.a,h.d+v,m)
m=$.pK()[255+p-k]
J.cy(h.a,h.d,m)
m=$.pK()[255+o-j]
J.cy(h.a,h.d+e,m)
m=$.pK()[255+n-i]
J.cy(h.a,h.d+u,m)}h.d+=f}},
B7(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cB(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.acz(k,e,h,i))if(this.abk(k,e,j))this.LQ(k,e)
else{u=J.M(k.a,k.d+x)
t=J.M(k.a,k.d+w)
s=J.M(k.a,k.d)
r=J.M(k.a,k.d+e)
q=3*(s-t)
p=$.csl()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.pK()[255+u+l]
J.cy(k.a,k.d+x,o)
o=$.pK()[255+t+m]
J.cy(k.a,k.d+w,o)
o=$.pK()[255+s-n]
J.cy(k.a,k.d,o)
o=$.pK()[255+r-l]
J.cy(k.a,k.d+e,o)}k.d+=f}},
LQ(d,e){var x=J.M(d.a,d.d+-2*e),w=-e,v=J.M(d.a,d.d+w),u=J.M(d.a,d.d),t=J.M(d.a,d.d+e),s=3*(u-v)+$.csk()[1020+x-t],r=$.csl(),q=r[112+D.i.jW(D.i.Y(s+4,3),32)],p=r[112+D.i.jW(D.i.Y(s+3,3),32)]
d.m(0,w,$.pK()[255+v+p])
d.m(0,0,$.pK()[255+u-q])},
abk(d,e,f){var x=J.M(d.a,d.d+-2*e),w=J.M(d.a,d.d+-e),v=J.M(d.a,d.d),u=J.M(d.a,d.d+e),t=$.aLE()
return t[255+x-w]>f||t[255+u-v]>f},
acy(d,e,f){var x=J.M(d.a,d.d+-2*e),w=J.M(d.a,d.d+-e),v=J.M(d.a,d.d),u=J.M(d.a,d.d+e)
return 2*$.aLE()[255+w-v]+$.csj()[255+x-u]<=f},
acz(d,e,f,g){var x=J.M(d.a,d.d+-4*e),w=J.M(d.a,d.d+-3*e),v=J.M(d.a,d.d+-2*e),u=J.M(d.a,d.d+-e),t=J.M(d.a,d.d),s=J.M(d.a,d.d+e),r=J.M(d.a,d.d+2*e),q=J.M(d.a,d.d+3*e),p=$.aLE(),o=255+v
if(2*p[255+u-t]+$.csj()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tz(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
for(x=0,w=0,v=0;v<4;++v){u=x+8
t=J.M(d.a,d.d+x)+J.M(d.a,d.d+u)
s=J.M(d.a,d.d+x)-J.M(d.a,d.d+u)
u=x+4
r=D.i.Y(J.M(d.a,d.d+u)*35468,16)
q=x+12
p=D.i.Y(J.M(d.a,d.d+q)*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.Y(J.M(d.a,d.d+u)*85627,16)
q=D.i.Y(J.M(d.a,d.d+q)*35468,16)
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
A.Dp(e,l,0,0,t+n)
A.Dp(e,l,1,0,s+o)
A.Dp(e,l,2,0,s-o)
A.Dp(e,l,3,0,t-n);++w
l+=32}},
bjt(d,e,f,g){this.tz(e,f)
if(g)this.tz(A.cB(e,null,16),A.cB(f,null,4))},
JM(d,e){var x,w,v=J.M(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.Dp(e,0,w,x,v)},
apZ(d,e){var x=this,w=null
if(J.M(d.a,d.d)!==0)x.JM(d,e)
if(J.M(d.a,d.d+16)!==0)x.JM(A.cB(d,w,16),A.cB(e,w,4))
if(J.M(d.a,d.d+32)!==0)x.JM(A.cB(d,w,32),A.cB(e,w,128))
if(J.M(d.a,d.d+48)!==0)x.JM(A.cB(d,w,48),A.cB(e,w,132))}}
A.bl3.prototype={}
A.bl7.prototype={}
A.bl9.prototype={}
A.a3g.prototype={}
A.bl8.prototype={}
A.bl_.prototype={}
A.Ks.prototype={}
A.att.prototype={}
A.atv.prototype={}
A.atu.prototype={}
A.atw.prototype={}
A.a3i.prototype={
HL(){var x,w=this.b
if(w.iz(8)!==47)return!1
x=this.c
x.f=B.u4
x.a=w.iz(14)+1
x.b=w.iz(14)+1
x.d=w.iz(1)!==0
if(w.iz(3)!==0)return!1
return!0},
mT(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.HL())return r
x=s.c
s.Fo(x.a,x.b,!0)
s.a6k()
w=x.a
s.d=A.i6(r,r,B.aJ,0,B.bQ,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Vd(w,v,u,u,s.gaYN()))return r
x=x.w
if(x.length!==0){t=A.d6(new C.cc(x),!1,r,0)
x=s.d
x.toString
x.e=A.cu5(t)}return s.d},
a6k(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dT(D.cs.gan(x),0,null)
w.cx=v
return!0},
aZD(d){var x,w,v,u=this,t=u.b,s=t.iz(2),r=u.ay,q=D.i.eg(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.ats(B.a5o)
u.ax.push(x)
r=B.beT[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iz(3)+2
x.e=t
x.d=u.Fo(A.Dq(x.b,t),A.Dq(x.c,x.e),!1)
break
case 3:w=t.iz(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.Dq(x.b,v)
x.e=v
x.d=u.Fo(w,1,!1)
u.aLO(w,x)
break
case 2:break
default:throw C.t(A.cn("Invalid WebP transform type: "+s))}return!0},
Fo(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iz(1)!==0;){t=C.c([u,v],w)
if(!p.aZD(t))throw C.t(A.cn("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iz(1)!==0){s=x.iz(4)
if(!(s>=1&&s<=11))throw C.t(A.cn("Invalid Color Cache"))}else s=0
if(!p.aZr(u,v,s,f))throw C.t(A.cn("Invalid Huffman Codes"))
if(s>0){x=D.i.eg(1,s)
p.r=x
p.w=new A.bl4(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.Dq(u,r)
p.x=r===0?4294967295:D.i.eg(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Vd(q,u,v,v,null))throw C.t(A.cn("Failed to decode image data."))
p.e=0
return q},
Vd(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fU(a1,a9),a3=D.i.ah(a1,a9),a4=a0.a9Q(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.FI(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.yI()
r=a4.a
o=r[0].xj(u)
n=0
if(o<256){m=r[1].xj(u)
if(u.a>=32)u.yI()
l=A.cNt(r[2].xj(u),o,m,r[3].xj(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fO(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.M9(o-256)
g=r[4].xj(u)
if(u.a>=32)u.yI()
f=a0.adr(a9,a0.M9(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.FI(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fO(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fO(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.I(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.I(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fO(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aTH(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aLU(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a6r(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.d6(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.M(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aJv(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fU(n,d),l=D.i.ah(n,d),k=o.a9Q(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.FI(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.yI()
x=k.a
v=x[0].xj(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.VD(m)
l=0}}else if(v<280){u=o.M9(v-256)
t=x[4].xj(n)
if(n.a>=32)n.yI()
s=o.adr(d,o.M9(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.VD(m)}if(j<h&&(l&g)>>>0!==0){w=o.FI(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.VD(m)
o.e=j
return!0},
VD(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.d6(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.d6(t,!1,null,r*w)
u.ax[0].b6Q(w,w+s,x,v)}u.f=d},
aYO(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a6r(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jI(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a6r(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cs.ec(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bdO(q,p,x,w,x,o)}},
aZr(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iz(1)!==0){x=l.b.iz(3)+2
w=A.Dq(d,x)
v=A.Dq(e,x)
u=w*v
t=l.Fo(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.k5(k,y.f)
for(p=0;p<k;++p)q[p]=A.cYp()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b4w[n]
if(n===0&&o)m+=D.i.eg(1,f)
if(!l.aZp(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
aZp(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iz(1)!==0){x=y.t
w=C.c([0,0],x)
v=C.c([0,0],x)
u=C.c([0,0],x)
t=o.iz(1)+1
w[0]=o.iz(o.iz(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iz(8)
v[1]=1
u[1]=x}s=e.b6a(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iz(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.b82[p]]=o.iz(3)
s=this.aZq(r,d,u)
if(s)s=e.aiQ(u,d)}return s},
aZq(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cDT()
if(!j.aiQ(d,19))return!1
x=this.b
if(x.iz(1)!==0){w=2+x.iz(2+2*x.iz(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.yI()
r=j.xj(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aE6[p]
n=B.aJM[p]
m=x.iz(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
M9(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.eg(2+(d&1),x)+this.b.iz(x)+1},
adr(d,e){var x,w
if(e>120)return e-120
else{x=B.b4T[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aLO(d,e){var x,w,v,u,t,s,r=D.i.eg(1,D.i.i7(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dT(D.cs.gan(p),0,null)
w=J.dT(D.cs.gan(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
FI(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
a9Q(d,e){var x=this,w=x.FI(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.ak5.prototype={
baZ(d){return this.aLU(d)}}
A.atr.prototype={
aoP(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fO(x[0],v)+((x[1]&B.y8[v])>>>0)*(B.y8[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fO(x[1],v-32)}return w},
iz(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.aoP()
x=B.y8[d]
w.a+=d
w.yI()
return(v&x)>>>0}else throw C.t(A.cn("Not enough data in input."))},
yI(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.M(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bl4.prototype={}
A.Kt.prototype={
P(){return"VP8LImageTransformType."+this.b}}
A.ats.prototype={
bdO(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b5j(h,i,i+(e-d)*s)
break
case 0:t.bhf(d,e,h,i)
if(e!==t.c){x=i-s
D.cs.ec(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.b6R(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.Dq(s,t.e)
u=i+w*s-v
D.cs.ec(h,u,u+v,f,i)
t.ajv(d,e,f,u,h,i)}else t.ajv(d,e,f,g,h,i)
break}},
b6Q(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.i7(8,r),p=this.b,o=this.d
if(q<8){x=D.i.eg(1,r)-1
w=D.i.eg(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.M(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cy(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.M(f.a,f.d);++f.d
r=o[s]
J.cy(g.a,g.d,r>>>8&255);++g.d}},
ajv(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.i7(8,p),n=this.b,m=this.d
if(o<8){x=D.i.eg(1,p)-1
w=D.i.eg(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.i7(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
b6R(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.eg(1,e)-1,a0=A.Dq(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.oC()
o.$flags&2&&C.I(o)
o[0]=p
p=$.pM()
n=p[0]
o[0]=q
m=p[0]
l=$.aLG()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cso()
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
bhf(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bl5(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bl5(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.eg(1,w)-1
u=A.Dq(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bl5(f,g,f[g-n])
r=t+1
q=$.cIr[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cIr[o.d[r]>>>8&15]
r=p}w=g+x
A.bl5(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b5j(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.blR.prototype={
ge1(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
HK(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge1())return!1
x=B.bfG[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.V.ec(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aJv(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Vd(s,t.a,t.b,w,u.gbaY())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aKh(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aKh(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a3q.prototype={
aEV(d,e){var x=this,w=d.cr()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.ak6.prototype={}
A.ajk.prototype={
Z7(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.V.j4(w.a,0,128,255)
return!0},
aiQ(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.Z7(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Um(w,0,0)}u=new Int32Array(e)
if(!s.aSV(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Um(v,u[v],t))return!1}return s.f===s.e},
b6a(d,e,f,g,h){var x,w,v,u=this
if(!u.Z7(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Um(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xj(d){var x,w,v=this,u=d.aoP(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.acC(x))
d.a=t
return v.d[x<<1>>>0]},
Um(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.aeo(e,f)
for(w=D.i.ex(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.ex(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.aeo(D.i.mH(e,f-7),7)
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
o+=t[s]+(D.i.mH(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.aVu(o))l.aVv(o,0)
else if(l.acC(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
aeo(d,e){return D.i.fO((B.RQ[d&15]<<4|B.RQ[D.i.Y(d,4)])>>>0,8-e)},
aVv(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
acC(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aVu(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aSV(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.XV.prototype={
h(d,e){return this.a[e]}}
A.Rv.prototype={
P(){return"WebPFormat."+this.b}}
A.atO.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.ak7.prototype={}
A.atN.prototype={
Di(d){var x=A.d6(d,!1,null,0)
this.b=x
if(!this.a9N(x))return!1
return!0},
jZ(d){var x,w=this,v=null,u=A.d6(d,!1,v,0)
w.b=u
if(!w.a9N(u))return v
u=new A.ak7(B.nF,C.c([],y.J))
w.a=u
x=w.b
x.toString
if(!w.ahO(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cwC(x,u).HL())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cwA(x,u).HL())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cn("Unknown format for WebP"))}},
jl(d){var x,w,v,u,t=this,s=t.b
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
return t.a8j(s.ya(x,w),d)}w=x.f
if(w===B.u4){u=s.ya(x.ch,x.ay)
s=t.a
s.toString
return A.cwC(u,s).mT(0)}else if(w===B.Bc){u=s.ya(x.ch,x.ay)
s=t.a
s.toString
return A.cwA(u,s).mT(0)}return null},
l7(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.jZ(e)==null)return o
x=p.a.e
if(!x)return p.jl(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jl(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.gnT()
q=t.a
q=q==null?o:q.gdq()
if(q==null)q=B.aJ
v=A.i6(o,o,q,t.y,B.bQ,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.By(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mh(0,o)}}A.cyc(w,t,B.uN,o,o,f.a,f.b,o,o,o,o)
v.ma(w)}return v},
a8j(d,e){var x,w,v,u=null,t=C.c([],y.J),s=new A.ak7(B.nF,t)
if(!this.ahO(d,s))return u
if(s.f===B.nF)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.a8j(d.ya(t,x),e)}else{v=d.ya(s.ch,s.ay)
t=s.f
if(t===B.u4)return A.cwC(v,s).mT(0)
else if(t===B.Bc)return A.cwA(v,s).mT(0)}return u},
a9N(d){if(d.iB(4)!=="RIFF")return!1
d.a9()
if(d.iB(4)!=="WEBP")return!1
return!0},
ahO(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iB(4)
u=d.a9()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aNL(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.Bc
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.u4
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.am(s)
o=p.gv(s)
p=p.gv(s)
s=new A.mf(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bUi
n=d.a9()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Ff(s)
d.ar()
break
case"ANMF":if(!this.aMI(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iq(u)
d.d=d.d+(m.c-m.d)
m.h_()
break
case"EXIF":e.toString
e.w=d.iB(u)
break
case"XMP ":e.toString
d.iB(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.nF},
aNL(d,e){var x,w,v,u,t=d.cr()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.pV()!==0)return!1
v=d.pV()
u=d.pV()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aMI(d,e,f){var x,w=d.pV(),v=d.pV()
d.pV()
d.pV()
x=new A.ak6(w*2,v*2,d.pV())
x.aEV(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b_8.prototype={
P(){return"IccProfileCompression."+this.b}}
A.Y6.prototype={
b6Z(){var x,w=this
if(w.b===B.wP)return w.c
x=B.v9.ali(w.c,null)
w.c=x
w.b=B.wP
return x}}
A.ait.prototype={
P(){return"FrameType."+this.b}}
A.mS.prototype={
gj5(){var x=this.x
return x===$?this.x=C.c([],y.g):x},
aEq(d,e,f,g){var x,w,v,u=this,t=d.gdq(),s=d.gnT(),r=d.a
u.a84(g,e,t,s,r==null?null:r.geD())
t=d.b
if(t!=null)u.b=C.k6(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.k6(t,s,s)}u.gj5().push(u)
if(!f){x=d.gj5().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.ma(A.Ob((v===$?d.x=C.c([],t):v)[w],e,!1,g))}}},
aEo(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.k6(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.k6(s,x,x)}t.gj5().push(t)
if(!e&&d.gj5().length>1){w=d.gj5().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.ma(A.By((u===$?d.x=C.c([],s):u)[v],!1,!1))}}},
aEp(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj5().push(i)
if(a6>4)throw C.t(A.cn("An Image can only have 1-4 channels."))
if(a6===3)a7=E.vf
else if(a6===4)a7=E.ve
else{x=a6===1?E.CQ:E.CP
a7=x}if(a6===1)a7=E.CQ
else if(a6===2)a7=E.CP
else if(a6===3){if(a7!==E.vf&&a7!==E.CO)a7=E.vf}else if(a6===4)if(a7!==E.CL&&a7!==E.ve&&a7!==E.CM&&a7!==E.CN)a7=E.ve
i.abq(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ig(x.gan(x))
v=J.dT(e,f,null)
if(h===B.eE)b0=D.k.hl(b2*a6/8)
else if(h===B.f6){x=D.k.hl(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.f7)x=D.k.hl(x/2)
else{u=E.bzH.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.goN()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.V.hd(w,r,o,C.at9(v,q,q+s))}if(a6===3&&a7===E.CO)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaz(n)
n.saz(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.CM)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaM()
k=n.gaN(n)
n.saz(0,n.gaJ(n))
n.saM(k)
n.saN(0,l)
n.saJ(0,m)}else if(x&&a7===E.CN)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaM()
k=n.gaN(n)
n.saz(0,n.gaJ(n))
n.saM(m)
n.saN(0,l)
n.saJ(0,k)}else if(x&&a7===E.CL)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaJ(n)
n.saz(0,k)
n.saM(l)
n.saN(0,m)
n.saJ(0,j)}}},
ma(d){var x=this
if(d==null)d=A.By(x,!0,!0)
d.z=x.gj5().length
if(D.h.gaQ(x.gj5())!==d)x.gj5().push(d)
return d},
BT(){return this.ma(null)},
abq(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.WW(f)
x=!1
if(j==null)if(l)x=w.gdq()===B.eE||w.gdq()===B.f6||w.gdq()===B.f7||w.gdq()===B.aJ||w.gdq()===B.cQ
w.a84(d,e,g,i,x?w.aJ2(g,k,i):j)},
a84(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hl(d*g/8)
w=new A.Og($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hl(d/8)
w=new A.Og($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hl(d*(g<<1>>>0)/8)
w=new A.Oi($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hl(d/4)
w=new A.Oi($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hl(d*1.5):D.k.hl(d/2)
w=new A.Ok($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hl(d/2)
w=new A.Ok($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cEb(d,e,g)
else v.a=new A.Ol(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Oh(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Oh(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.cZ_(d,e,g)
break
case 6:v.a=new A.Yf(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Yd(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Ye(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.cYY(d,e,g)
break
case 10:v.a=A.cYZ(d,e,g)
break
case 11:v.a=new A.Yc(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gc0(0)+", "+x.gbP(0)+", "+x.gdq().b+", "+x.gnT()+")"},
gc0(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbP(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdq(){var x=this.a
x=x==null?null:x.gdq()
return x==null?B.aJ:x},
gt2(){var x=this.e
return x==null?this.e=new A.Ny(C.O(y.N,y.P)):x},
awJ(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gad(d){var x=this.a
return x.gad(x)},
gan(d){var x=this.a
x=x==null?null:x.gan(x)
if(x==null)x=D.V.gan(new Uint8Array(0))
return x},
h_(){var x=this.a
x=x==null?null:J.ig(x.gan(x))
return x==null?J.ig(this.gan(0)):x},
gnT(){var x=this.a
x=x==null?null:x.geD()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goG(){var x=this.a
return(x==null?null:x.geD())!=null},
glz(){var x=this.a
x=x==null?null:x.glz()
return x==null?0:x},
anc(d,e){return d>=0&&e>=0&&d<this.gc0(0)&&e<this.gbP(0)},
mF(d,e,f,g){var x=this.a
x=x==null?null:x.mF(d,e,f,g)
if(x==null)x=new A.xK(new Uint8Array(0))
return x},
dR(d,e,f){var x=this.a
x=x==null?null:x.dR(d,e,f)
return x==null?new A.fa():x},
mG(d,e){return this.dR(d,e,null)},
jH(d,e){if(d<0||d>=this.gc0(0)||e<0||e>=this.gbP(0))return new A.fa()
return this.dR(d,e,null)},
avD(d,e,f){switch(f.a){case 0:return this.jH(D.k.I(d),D.k.I(e))
case 1:case 3:return this.avE(d,e)
case 2:return this.avC(d,e)}},
avE(d,e){var x,w,v,u,t,s,r=this,q=D.k.I(d),p=q-(d>=0?0:1),o=p+1
q=D.k.I(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b_W(d-p,e-x)
v=r.jH(p,x)
u=w>=r.gbP(0)?v:r.jH(p,w)
t=o>=r.gc0(0)?v:r.jH(o,x)
s=o>=r.gc0(0)||w>=r.gbP(0)?v:r.jH(o,w)
return r.mF(q.$4(v.gaz(v),t.gaz(t),u.gaz(u),s.gaz(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaJ(v),t.gaJ(t),u.gaJ(u),s.gaJ(s)))},
avC(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.I(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.I(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b_V()
r=c4.jH(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jH(c7,w)
n=q?r:c4.jH(c6,w)
m=w<0
l=m||c8>=c4.gc0(0)?r:c4.jH(c8,w)
k=c9>=c4.gc0(0)||m?r:c4.jH(c9,w)
j=c5.$5(t,o.gaz(o),n.gaz(n),l.gaz(l),k.gaz(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaJ(o),n.gaJ(n),l.gaJ(l),k.gaJ(k))
f=q?r:c4.jH(c7,x)
e=c8>=c4.gc0(0)?r:c4.jH(c8,x)
d=c9>=c4.gc0(0)?r:c4.jH(c9,x)
a0=c5.$5(t,f.gaz(f),r.gaz(r),e.gaz(e),d.gaz(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaJ(f),r.gaJ(r),e.gaJ(e),d.gaJ(d))
a4=!p||v>=c4.gbP(0)?r:c4.jH(c7,v)
a5=v>=c4.gbP(0)?r:c4.jH(c6,v)
a6=c8>=c4.gc0(0)||v>=c4.gbP(0)?r:c4.jH(c8,v)
a7=c9>=c4.gc0(0)||v>=c4.gbP(0)?r:c4.jH(c9,v)
a8=c5.$5(t,a4.gaz(a4),a5.gaz(a5),a6.gaz(a6),a7.gaz(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaJ(a4),a5.gaJ(a5),a6.gaJ(a6),a7.gaJ(a7))
b2=!p||u>=c4.gbP(0)?r:c4.jH(c7,u)
b3=u>=c4.gbP(0)?r:c4.jH(c6,u)
b4=c8>=c4.gc0(0)||u>=c4.gbP(0)?r:c4.jH(c8,u)
b5=c9>=c4.gc0(0)||u>=c4.gbP(0)?r:c4.jH(c9,u)
b6=c5.$5(t,b2.gaz(b2),b3.gaz(b3),b4.gaz(b4),b5.gaz(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaJ(b2),b3.gaJ(b3),b4.gaJ(b4),b5.gaJ(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.mF(D.k.I(c0),D.k.I(c1),D.k.I(c2),D.k.I(c3))},
tI(d,e,f){var x
if(y.C.b(f))if(f.geO(f).geD()!=null)if(this.goG()){x=this.a
if(x!=null)x.eL(d,e,f.ge0(f),0,0)
return}x=this.a
if(x!=null)x.jI(d,e,f.gaz(f),f.gaM(),f.gaN(f),f.gaJ(f))},
gcg(){var x=this.a
x=x==null?null:x.gcg()
return x==null?0:x},
mh(d,e){var x=this.a
return x==null?null:x.mh(0,e)},
au(d){return this.mh(0,null)},
a_a(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdq()
if(a6==null)a6=a2.gnT()
x=B.Z6.h(0,a4)
w=!1
if(a4===a2.gdq())if(a6===a2.gnT()){v=a2.a
w=(v==null?a3:v.geD())==null}if(w)return A.By(a2,!1,!1)
for(w=a2.gj5(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a7)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.WW(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.Y6(l,k,new Uint8Array(m.subarray(0,C.uE(0,a3,m.length))))}l=q.w
k=q.r
j=A.i6(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.k6(p,u,u):a3
if(s!=null)s.ma(j)
else s=j
p=j.a
i=p==null?a3:p.geD()
p=j.a
p=p==null?a3:p.geD()
h=p==null?a3:p.gdq()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dR(0,0,a3)
if(f==null)f=new A.fa()
for(p=j.a,p=p.gad(p),e=a3,d=0;p.A();){a0=p.gU(p)
a1=A.cNt(D.k.eA(f.ghM()*255),D.k.eA(f.ghB()*255),D.k.eA(f.ghI()*255),0)
if(g.aK(0,a1)){o=g.h(0,a1)
o.toString
a0.se0(0,o)}else{g.m(0,a1,d)
a0.se0(0,d)
e=A.pG(f,x,h,a6,e)
i.o0(d,e.gaz(e),e.gaM(),e.gaN(e));++d}f.A()}}else{f=p==null?a3:p.dR(0,0,a3)
if(f==null)f=new A.fa()
for(p=j.a,p=p.gad(p);p.A();){A.pG(f,x,a3,a3,p.gU(p))
f.A()}}if(a5)break}s.toString
return s},
mj(d){return this.a_a(d,!1,null)},
a_8(d){return this.a_a(null,!1,d)},
b5w(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dm(d,d.r,d.e,C.F(d).i("dm<1>"));x.A();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aJ2(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cQ?w:256
return new A.tV(new Uint8Array(x*f),x,f)
case 4:x=d===B.cQ?w:256
return new A.ao5(new Uint16Array(x*f),x,f)
case 5:x=d===B.cQ?w:256
return new A.a_h(new Uint32Array(x*f),x,f)
case 6:x=d===B.cQ?w:256
return new A.ao3(new Int8Array(x*f),x,f)
case 7:x=d===B.cQ?w:256
return new A.ao1(new Int16Array(x*f),x,f)
case 8:x=d===B.cQ?w:256
return new A.ao2(new Int32Array(x*f),x,f)
case 9:x=d===B.cQ?w:256
return new A.anZ(new Uint16Array(x*f),x,f)
case 10:x=d===B.cQ?w:256
return new A.ao_(new Float32Array(x*f),x,f)
case 11:x=d===B.cQ?w:256
return new A.ao0(new Float64Array(x*f),x,f)}}}
A.mb.prototype={
geD(){return null}}
A.Oe.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.ct(w))
return new A.Oe(w,x.a,x.b,x.c)},
gdq(){return B.h9},
gan(d){return D.du.gan(this.d)},
glz(){return 16},
goN(){return this.a*this.c*2},
gad(d){return A.cvp(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvp(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 1},
gpK(){return!0},
mF(d,e,f,g){var x=new Uint16Array(4),w=new A.MA(x)
x[0]=A.hg(d)
x[1]=A.hg(e)
x[2]=A.hg(f)
x[3]=A.hg(g)
x=w
return x},
dR(d,e,f){if(f==null||!(f instanceof A.Ix)||f.d!==this)f=A.cvp(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=A.hg(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hg(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hg(g)
if(x>2)v[w+2]=A.hg(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hg(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hg(g)
if(x>2){v[w+2]=A.hg(h)
if(x>3)v[w+3]=A.hg(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Of.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.ct(w))
return new A.Of(w,x.a,x.b,x.c)},
gdq(){return B.hL},
gan(d){return D.hf.gan(this.d)},
glz(){return 32},
gad(d){return A.cvq(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvq(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 1},
goN(){return this.a*this.c*4},
gpK(){return!0},
mF(d,e,f,g){var x=new Float32Array(4),w=new A.MB(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dR(d,e,f){if(f==null||!(f instanceof A.Iy)||f.d!==this)f=A.cvq(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Yc.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.ct(w))
return new A.Yc(w,x.a,x.b,x.c)},
gdq(){return B.iO},
gan(d){return D.hg.gan(this.d)},
gv(d){return this.d.byteLength},
glz(){return 64},
gad(d){return A.cvr(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvr(this),e,f,g,h)},
gcg(){return 1},
goN(){return this.a*this.c*8},
gpK(){return!0},
mF(d,e,f,g){var x=new Float64Array(4),w=new A.MC(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dR(d,e,f){if(f==null||!(f instanceof A.Iz)||f.d!==this)f=A.cvr(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Yd.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.ct(w))
return new A.Yd(w,x.a,x.b,x.c)},
gdq(){return B.iQ},
gan(d){return D.ji.gan(this.d)},
gad(d){return A.cvs(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvs(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 32767},
gpK(){return!0},
glz(){return 16},
goN(){return this.a*this.c*2},
mF(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int16Array(4),s=new A.MD(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IA)||f.d!==this)f=A.cvs(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Ye.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.ct(w))
return new A.Ye(w,x.a,x.b,x.c)},
gdq(){return B.iR},
gan(d){return D.da.gan(this.d)},
glz(){return 32},
goN(){return this.a*this.c*4},
gad(d){return A.cvt(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvt(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 2147483647},
gpK(){return!0},
mF(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int32Array(4),s=new A.ME(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IB)||f.d!==this)f=A.cvt(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Yf.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.ct(w))
return new A.Yf(w,x.a,x.b,x.c)},
gdq(){return B.iP},
gan(d){return D.jj.gan(this.d)},
goN(){return this.a*this.c},
gad(d){return A.cvu(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvu(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 127},
gpK(){return!0},
glz(){return 8},
mF(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int8Array(4),s=new A.MF(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IC)||f.d!==this)f=A.cvu(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Og.prototype={
bkd(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
pn(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.ct(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Og(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.eE},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?1:x},
gpK(){return!1},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
glz(){return 1},
gad(d){return A.a_D(this)},
nZ(d,e,f,g,h){return A.tZ(A.a_D(this),e,f,g,h)},
mF(d,e,f,g){var x=new A.MH(4,0)
x.hD(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dR(d,e,f){if(f==null||!(f instanceof A.ID)||f.f!==this)f=A.a_D(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_D(w):x).fT(0,d,e)
w.r.jN(0,f)},
eL(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_D(w):x).fT(0,d,e)
w.r.jJ(f,g,h)},
jI(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_D(w):x).fT(0,d,e)
w.r.hD(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){},
goN(){return this.e},
geD(){return this.f}}
A.Oh.prototype={
pn(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.ct(v))
x=w.e
x=x==null?null:x.e6(0)
return new A.Oh(v,x,w.a,w.b,w.c)},
gdq(){return B.cQ},
gan(d){return D.du.gan(this.d)},
glz(){return 16},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?65535:x},
goN(){return this.a*this.c*2},
gad(d){return A.cvv(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvv(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpK(){return!0},
mF(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint16Array(4),s=new A.MI(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IE)||f.d!==this)f=A.cvv(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){},
geD(){return this.e}}
A.Oi.prototype={
bke(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
pn(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.ct(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Oi(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.f6},
glz(){return 2},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
gad(d){return A.a_E(this)},
nZ(d,e,f,g,h){return A.tZ(A.a_E(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?3:x},
gpK(){return!1},
mF(d,e,f,g){var x=new A.MJ(4,0)
x.hD(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IF)||f.f!==this)f=A.a_E(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_E(w):x).fT(0,d,e)
w.r.jO(0,f)},
eL(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_E(w):x).fT(0,d,e)
w.r.jJ(f,g,h)},
jI(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_E(w):x).fT(0,d,e)
w.r.hD(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){},
goN(){return this.e},
geD(){return this.f}}
A.Oj.prototype={
pn(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.ct(w))
return new A.Oj(w,x.a,x.b,x.c)},
gdq(){return B.hM},
gan(d){return D.cs.gan(this.d)},
goN(){return this.a*this.c*4},
glz(){return 32},
gcg(){return 4294967295},
gad(d){return A.cvw(this)},
nZ(d,e,f,g,h){return A.tZ(A.cvw(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpK(){return!0},
mF(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint32Array(4),s=new A.MK(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IG)||f.d!==this)f=A.cvw(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){}}
A.Ok.prototype={
bkf(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
pn(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.ct(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Ok(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.f7},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
gad(d){return A.a_F(this)},
nZ(d,e,f,g,h){return A.tZ(A.a_F(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?15:x},
gpK(){return!1},
glz(){return 4},
mF(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new A.ML(4,new Uint8Array(2))
t.hD(x,w,v,u)
x=t
return x},
dR(d,e,f){if(f==null||!(f instanceof A.IH)||f.e!==this)f=A.a_F(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_F(w):x).fT(0,d,e)
w.r.jP(0,f)},
eL(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_F(w):x).fT(0,d,e)
w.r.jJ(f,g,h)},
jI(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_F(w):x).fT(0,d,e)
w.r.hD(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){},
goN(){return this.e},
geD(){return this.f}}
A.Ol.prototype={
pn(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.ct(v))
x=w.e
x=x==null?null:x.e6(0)
return new A.Ol(v,x,w.a,w.b,w.c)},
gdq(){return B.aJ},
gan(d){return D.V.gan(this.d)},
goN(){return this.a*this.c},
glz(){return 8},
gad(d){return A.b9A(this)},
nZ(d,e,f,g,h){return A.tZ(A.b9A(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?255:x},
gpK(){return!1},
mF(d,e,f,g){var x=A.cUZ(D.k.I(D.k.aB(d,0,255)),D.k.I(D.k.aB(e,0,255)),D.k.I(D.k.aB(f,0,255)),D.k.I(D.k.aB(g,0,255)))
return x},
dR(d,e,f){if(f==null||!(f instanceof A.II)||f.d!==this)f=A.b9A(this)
f.fT(0,d,e)
return f},
mG(d,e){return this.dR(d,e,null)},
ln(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eL(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jI(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mh(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.pG(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.aB(C.c8(k.gaz(k)),0,255)
j=m.d
D.V.j4(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.aB(C.c8(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.c8(k.gaM()),0,255)
v=J.cAA(D.V.gan(m.d),0,null)
D.du.j4(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.aB(C.c8(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.c8(k.gaM()),0,255)
u=j?0:D.i.aB(C.c8(k.gaN(k)),0,255)
t=j?0:D.i.aB(C.c8(k.gaJ(k)),0,255)
s=J.oD(D.V.gan(m.d),0,null)
D.cs.j4(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.aB(C.c8(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.c8(k.gaM()),0,255)
u=j?0:D.i.aB(C.c8(k.gaN(k)),0,255)
for(r=A.b9A(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.A();){if(q){o=r.c
n=D.k.I(D.i.aB(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geD(){return this.e}}
A.ak8.prototype={
P(){return"Interpolation."+this.b}}
A.b8v.prototype={}
A.anZ.prototype={
e6(d){return new A.anZ(new Uint16Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.du.gan(this.c)},
gdq(){return B.h9},
gcg(){return 1},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hg(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hg(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hg(f)
if(v>2)x[d+2]=A.hg(g)}},
nY(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
lW(d){var x=this.c[d*this.b],w=$.i4
return(w!=null?w:A.j1())[x]},
lU(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.i4
return(x!=null?x:A.j1())[w]},
lT(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.i4
return(x!=null?x:A.j1())[w]},
na(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.i4
return(x!=null?x:A.j1())[w]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.ao_.prototype={
e6(d){return new A.ao_(new Float32Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.hf.gan(this.c)},
gdq(){return B.hL},
gcg(){return 1},
eH(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o0(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.ao0.prototype={
e6(d){return new A.ao0(new Float64Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.hg.gan(this.c)},
gdq(){return B.iO},
gcg(){return 1},
eH(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o0(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.ao1.prototype={
e6(d){return new A.ao1(new Int16Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.ji.gan(this.c)},
gdq(){return B.iQ},
gcg(){return 32767},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.ao2.prototype={
e6(d){return new A.ao2(new Int32Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.da.gan(this.c)},
gdq(){return B.iR},
gcg(){return 2147483647},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.ao3.prototype={
e6(d){return new A.ao3(new Int8Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.jj.gan(this.c)},
gdq(){return B.iP},
gcg(){return 127},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.ao5.prototype={
e6(d){return new A.ao5(new Uint16Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.du.gan(this.c)},
gdq(){return B.cQ},
gcg(){return 65535},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.a_h.prototype={
e6(d){return new A.a_h(new Uint32Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.cs.gan(this.c)},
gdq(){return B.hM},
gcg(){return 4294967295},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){return this.c[d*this.b]},
lU(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lT(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
na(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.tV.prototype={
e6(d){return A.cFR(this)},
gan(d){return D.V.gan(this.c)},
gdq(){return B.aJ},
gcg(){return 255},
eH(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o0(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
KG(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.I(f)
if(v>2){x[d+2]=D.i.I(g)
if(v>3)x[d+3]=D.i.I(h)}}},
nY(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lW(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
lU(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
lT(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
na(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rk(d,e){return this.eH(0,d,0,e)},
rj(d,e){return this.eH(0,d,1,e)},
ri(d,e){return this.eH(0,d,2,e)},
rh(d,e){return this.eH(0,d,3,e)}}
A.Ix.prototype={
e6(d){var x=this
return new A.Ix(x.a,x.b,x.c,x.d)},
gdq(){return B.h9},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 1},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
w=(x!=null?x:A.j1())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hg(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hg(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hg(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hg(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.i4
w=(x!=null?x:A.j1())[w]}else w=0
return w},
saJ(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.hg(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghM(){return this.gaz(0)/1},
shM(d){this.saz(0,d)},
ghB(){return this.gaM()/1},
shB(d){this.saM(d)},
ghI(){return this.gaN(0)/1},
shI(d){this.saN(0,d)},
ghQ(){return this.gaJ(0)/1},
shQ(d){this.saJ(0,d)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
if(x.d.c>0){x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))}},
jJ(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hg(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hg(e)
if(t>2)u[v.c+2]=A.hg(f)}}},
hD(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hg(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hg(e)
if(t>2){u[v.c+2]=A.hg(f)
if(t>3)u[v.c+3]=A.hg(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ix){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.Iy.prototype={
e6(d){var x=this
return new A.Iy(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 1},
gdq(){return B.hL},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w=this.d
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
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saJ(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghM(){return this.gaz(0)/1},
shM(d){this.saz(0,d)},
ghB(){return this.gaM()/1},
shB(d){this.saM(d)},
ghI(){return this.gaN(0)/1},
shI(d){this.saN(0,d)},
ghQ(){return this.gaJ(0)/1},
shQ(d){this.saJ(0,d)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hD(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iy){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.Iz.prototype={
e6(d){var x=this
return new A.Iz(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 1},
gdq(){return B.iO},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w=this.d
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
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saJ(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghM(){return this.gaz(0)/1},
shM(d){this.saz(0,d)},
ghB(){return this.gaM()/1},
shB(d){this.saM(d)},
ghI(){return this.gaN(0)/1},
shI(d){this.saN(0,d)},
ghQ(){return this.gaJ(0)/1},
shQ(d){this.saJ(0,d)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hD(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iz){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.IA.prototype={
e6(d){var x=this
return new A.IA(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 32767},
gdq(){return B.iQ},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saJ(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghM(){return this.gaz(0)/32767},
shM(d){this.saz(0,d*32767)},
ghB(){return this.gaM()/32767},
shB(d){this.saM(d*32767)},
ghI(){return this.gaN(0)/32767},
shI(d){this.saN(0,d*32767)},
ghQ(){return this.gaJ(0)/32767},
shQ(d){this.saJ(0,d*32767)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hD(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IA){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.IB.prototype={
e6(d){var x=this
return new A.IB(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 2147483647},
gdq(){return B.iR},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saJ(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghM(){return this.gaz(0)/2147483647},
shM(d){this.saz(0,d*2147483647)},
ghB(){return this.gaM()/2147483647},
shB(d){this.saM(d*2147483647)},
ghI(){return this.gaN(0)/2147483647},
shI(d){this.saN(0,d*2147483647)},
ghQ(){return this.gaJ(0)/2147483647},
shQ(d){this.saJ(0,d*2147483647)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hD(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IB){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.IC.prototype={
e6(d){var x=this
return new A.IC(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 127},
gdq(){return B.iP},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saJ(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghM(){return this.gaz(0)/127},
shM(d){this.saz(0,d*127)},
ghB(){return this.gaM()/127},
shB(d){this.saM(d*127)},
ghI(){return this.gaN(0)/127},
shI(d){this.saN(0,d*127)},
ghQ(){return this.gaJ(0)/127},
shQ(d){this.saJ(0,d*127)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hD(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IC){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.b9z.prototype={
A(){var x=this,w=x.a
if(w.gi3(w)+1>x.d){w.fT(0,x.b,w.gil(w)+1)
return w.gil(w)<=x.e}return w.A()},
gU(d){return this.a}}
A.ID.prototype={
e6(d){var x=this
return new A.ID(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcg(){return this.f.gcg()},
gdq(){return B.eE},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
Xm(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fO(x[w],v)&1},
o8(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Xm(0,d):0
else x=w.nY(0,this.Xm(0,0),d)
return x},
jN(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,1)
s=B.b6n[w]
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.o8(e)},
m(d,e,f){return this.jN(e,f)},
ge0(d){return this.Xm(0,0)},
se0(d,e){this.jN(0,e)},
gaz(d){return this.o8(0)},
saz(d,e){this.jN(0,e)},
gaM(){return this.o8(1)},
saM(d){this.jN(1,d)},
gaN(d){return this.o8(2)},
saN(d,e){this.jN(2,e)},
gaJ(d){return this.o8(3)},
saJ(d,e){this.jN(3,e)},
ghM(){return this.o8(0)/this.f.gcg()},
shM(d){this.jN(0,d*this.f.gcg())},
ghB(){return this.o8(1)/this.f.gcg()},
shB(d){this.jN(1,d*this.f.gcg())},
ghI(){return this.o8(2)/this.f.gcg()},
shI(d){this.jN(2,d*this.f.gcg())},
ghQ(){return this.o8(3)/this.f.gcg()},
shQ(d){this.jN(3,d*this.f.gcg())},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.jN(0,e.gaz(e))
x.jN(1,e.gaM())
x.jN(2,e.gaN(e))
x.jN(3,e.gaJ(e))},
jJ(d,e,f){var x=this,w=x.f.c
if(w>0){x.jN(0,d)
if(w>1){x.jN(1,e)
if(w>2)x.jN(2,f)}}},
hD(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jN(0,d)
if(w>1){x.jN(1,e)
if(w>2){x.jN(2,f)
if(w>3)x.jN(3,g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.ID){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.o8(0)!==x.h(e,0))return!1
if(v>1){if(u.o8(1)!==x.h(e,1))return!1
if(v>2){if(u.o8(2)!==x.h(e,2))return!1
if(v>3)if(u.o8(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.f}}
A.IE.prototype={
e6(d){var x=this
return new A.IE(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcg(){return this.d.gcg()},
gdq(){return B.cQ},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
bZ(d,e){var x=this.d,w=x.e
if(w!=null)x=w.nY(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.lW(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.lU(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.lT(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.na(x.d[this.c])
return x},
saJ(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghM(){return this.gaz(0)/this.d.gcg()},
shM(d){this.saz(0,d*this.d.gcg())},
ghB(){return this.gaM()/this.d.gcg()},
shB(d){this.saM(d*this.d.gcg())},
ghI(){return this.gaN(0)/this.d.gcg()},
shI(d){this.saN(0,d*this.d.gcg())},
ghQ(){return this.gaJ(0)/this.d.gcg()},
shQ(d){this.saJ(0,d*this.d.gcg())},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hD(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IE){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.IF.prototype={
e6(d){var x=this
return new A.IF(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcg(){return this.f.gcg()},
gdq(){return B.f6},
gaiL(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gaiL()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaiL()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Xn(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fO(x[w],v)&3},
o9(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Xn(0,d):0
else x=w.nY(0,this.Xn(0,0),d)
return x},
jO(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,3)
s=B.aBA[D.i.Y(w,1)]
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.o9(e)},
m(d,e,f){return this.jO(e,f)},
ge0(d){return this.Xn(0,0)},
se0(d,e){this.jO(0,e)},
gaz(d){return this.o9(0)},
saz(d,e){this.jO(0,e)},
gaM(){return this.o9(1)},
saM(d){this.jO(1,d)},
gaN(d){return this.o9(2)},
saN(d,e){this.jO(2,e)},
gaJ(d){return this.o9(3)},
saJ(d,e){this.jO(3,e)},
ghM(){return this.o9(0)/this.f.gcg()},
shM(d){this.jO(0,d*this.f.gcg())},
ghB(){return this.o9(1)/this.f.gcg()},
shB(d){this.jO(1,d*this.f.gcg())},
ghI(){return this.o9(2)/this.f.gcg()},
shI(d){this.jO(2,d*this.f.gcg())},
ghQ(){return this.o9(3)/this.f.gcg()},
shQ(d){this.jO(3,d*this.f.gcg())},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.jO(0,e.gaz(e))
x.jO(1,e.gaM())
x.jO(2,e.gaN(e))
x.jO(3,e.gaJ(e))},
jJ(d,e,f){var x=this,w=x.f.c
if(w>0){x.jO(0,d)
if(w>1){x.jO(1,e)
if(w>2)x.jO(2,f)}}},
hD(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jO(0,d)
if(w>1){x.jO(1,e)
if(w>2){x.jO(2,f)
if(w>3)x.jO(3,g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IF){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.o9(0)!==x.h(e,0))return!1
if(v>1){if(u.o9(1)!==x.h(e,1))return!1
if(v>2){if(u.o9(2)!==x.h(e,2))return!1
if(v>3)if(u.o9(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.f}}
A.IG.prototype={
e6(d){var x=this
return new A.IG(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 4294967295},
gdq(){return B.hM},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
ge0(d){return this.gaz(0)},
se0(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saJ(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghM(){return this.gaz(0)/4294967295},
shM(d){this.saz(0,d*4294967295)},
ghB(){return this.gaM()/4294967295},
shB(d){this.saM(d*4294967295)},
ghI(){return this.gaN(0)/4294967295},
shI(d){this.saN(0,d*4294967295)},
ghQ(){return this.gaJ(0)/4294967295},
shQ(d){this.saJ(0,d*4294967295)},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jJ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hD(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IG){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.IH.prototype={
e6(d){var x=this
return new A.IH(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.e.f},
gcg(){return this.e.gcg()},
gdq(){return B.f7},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v,u=this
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
Xo(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fO(x[w],v)&15},
oa(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Xo(0,d):0
else x=w.nY(0,this.Xo(0,0),d)
return x},
jP(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,15)
s=w===4?15:240
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oa(e)},
m(d,e,f){return this.jP(e,f)},
ge0(d){return this.Xo(0,0)},
se0(d,e){this.jP(0,e)},
gaz(d){return this.oa(0)},
saz(d,e){this.jP(0,e)},
gaM(){return this.oa(1)},
saM(d){this.jP(1,d)},
gaN(d){return this.oa(2)},
saN(d,e){this.jP(2,e)},
gaJ(d){return this.oa(3)},
saJ(d,e){this.jP(3,e)},
ghM(){return this.oa(0)/this.e.gcg()},
shM(d){this.jP(0,d*this.e.gcg())},
ghB(){return this.oa(1)/this.e.gcg()},
shB(d){this.jP(1,d*this.e.gcg())},
ghI(){return this.oa(2)/this.e.gcg()},
shI(d){this.jP(2,d*this.e.gcg())},
ghQ(){return this.oa(3)/this.e.gcg()},
shQ(d){this.jP(3,d*this.e.gcg())},
gj8(){return A.jU(this)},
hC(d,e){var x=this
x.jP(0,e.gaz(e))
x.jP(1,e.gaM())
x.jP(2,e.gaN(e))
x.jP(3,e.gaJ(e))},
jJ(d,e,f){var x=this,w=x.e.c
if(w>0){x.jP(0,d)
if(w>1){x.jP(1,e)
if(w>2)x.jP(2,f)}}},
hD(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.jP(0,d)
if(w>1){x.jP(1,e)
if(w>2){x.jP(2,f)
if(w>3)x.jP(3,g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IH){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){v=u.e.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.oa(0)!==x.h(e,0))return!1
if(v>1){if(u.oa(1)!==x.h(e,1))return!1
if(v>2){if(u.oa(2)!==x.h(e,2))return!1
if(v>3)if(u.oa(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.e}}
A.II.prototype={
e6(d){var x=this
return new A.II(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcg(){return this.d.gcg()},
gdq(){return B.aJ},
gi3(d){return this.a},
gil(d){return this.b},
fT(d,e,f){var x,w,v=this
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
bZ(d,e){var x=this.d,w=x.e
if(w!=null)x=w.nY(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(D.k.aB(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge0(d){return this.d.d[this.c]},
se0(d,e){var x=this.d.d,w=this.c,v=D.k.I(D.k.aB(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaz(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.lW(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(D.k.aB(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.lU(w.d[x.c])
return w},
saM(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaN(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.lT(w.d[x.c])
return w},
saN(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaJ(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.na(w.d[x.c])
return w},
saJ(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghM(){return this.gaz(0)/this.d.gcg()},
shM(d){this.saz(0,d*this.d.gcg())},
ghB(){return this.gaM()/this.d.gcg()},
shB(d){this.saM(d*this.d.gcg())},
ghI(){return this.gaN(0)/this.d.gcg()},
shI(d){this.saN(0,d*this.d.gcg())},
ghQ(){return this.gaJ(0)/this.d.gcg()},
shQ(d){this.saJ(0,d*this.d.gcg())},
gj8(){return this.d.c===2?this.gaz(0):A.jU(this)},
hC(d,e){var x=this
if(x.d.e!=null)x.se0(0,e.ge0(e))
else{x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))}},
jJ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hD(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.ii(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.II){x=C.a3(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.a3(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.F(this).i("C.E"))
return C.bb(x)},
mj(d){return A.pG(this,null,d,null,null)},
$ie9:1,
$ie7:1,
geO(d){return this.d}}
A.fa.prototype={
e6(d){return new A.fa()},
geO(d){return $.cPa()},
gi3(d){return 0},
gil(d){return 0},
gv(d){return 0},
gcg(){return 0},
gdq(){return B.aJ},
geD(){return null},
h(d,e){return 0},
m(d,e,f){},
ge0(d){return 0},
se0(d,e){},
gaz(d){return 0},
saz(d,e){},
gaM(){return 0},
saM(d){},
gaN(d){return 0},
saN(d,e){},
gaJ(d){return 0},
saJ(d,e){},
ghM(){return 0},
shM(d){},
ghB(){return 0},
shB(d){},
ghI(){return 0},
shI(d){},
ghQ(){return 0},
shQ(d){},
gj8(){return 0},
hC(d,e){},
jJ(d,e,f){},
hD(d,e,f,g){},
fT(d,e,f){},
gU(d){return this},
A(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fa},
gu(d){return 0},
gad(d){return new A.ii(this)},
mj(d){return this},
$ie9:1,
$ie7:1}
A.aWI.prototype={
P(){return"FlipDirection."+this.b}}
A.Yg.prototype={
k(d){return"ImageException: "+this.a},
$icY:1}
A.mf.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.M(this.a,this.d+e)},
m(d,e,f){J.cy(this.a,this.d+e,f)
return f},
pO(d,e,f,g){var x=this.a,w=J.e4(x),v=this.d+d
if(f instanceof A.mf)w.ec(x,v,v+e,f.a,f.d+g)
else w.ec(x,v,v+e,y.L.a(f),g)},
x8(d,e,f){return this.pO(d,e,f,0)},
bf0(d,e,f){var x=this.a,w=this.d+d
J.uO(x,w,w+e,f)},
TT(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.d6(x.a,x.e,d,w+e)},
iq(d){return this.TT(d,0,null)},
ya(d,e){return this.TT(d,0,e)},
L_(d,e){return this.TT(d,e,null)},
cr(){return J.M(this.a,this.d++)},
iA(d){var x=this.iq(d)
this.d=this.d+(x.c-x.d)
return x},
iB(d){var x,w,v,u,t,s=this
if(d==null){x=C.c([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.M(u,v)
if(t===0)return C.hY(x,0,null)
x.push(t)}throw C.t(A.cn("EOF reached without finding string terminator (length: "+C.H(d)+")"))}return C.hY(s.iA(d).h_(),0,null)},
Jr(){return this.iB(null)},
ap6(d){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.M(v,w)
s.push(u)
if(u===10||s.length>=d)return C.hY(s,0,null)}return C.hY(s,0,null)},
bhJ(){return this.ap6(256)},
bhK(){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.M(v,w)
if(u===0)return new C.E3(!0).B1(s,0,null,!0)
s.push(u)}return D.be.a_r(0,s,!0)},
ar(){var x=this,w=J.M(x.a,x.d++)&255,v=J.M(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
pV(){var x=this,w=J.M(x.a,x.d++)&255,v=J.M(x.a,x.d++)&255,u=J.M(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
a9(){var x=this,w=J.M(x.a,x.d++)&255,v=J.M(x.a,x.d++)&255,u=J.M(x.a,x.d++)&255,t=J.M(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
S2(){return A.dhm(this.a2i())},
a2i(){var x=this,w=J.M(x.a,x.d++)&255,v=J.M(x.a,x.d++)&255,u=J.M(x.a,x.d++)&255,t=J.M(x.a,x.d++)&255,s=J.M(x.a,x.d++)&255,r=J.M(x.a,x.d++)&255,q=J.M(x.a,x.d++)&255,p=J.M(x.a,x.d++)&255
if(x.e)return(D.i.eg(w,56)|D.i.eg(v,48)|D.i.eg(u,40)|D.i.eg(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.eg(p,56)|D.i.eg(q,48)|D.i.eg(r,40)|D.i.eg(s,32)|t<<24|u<<16|v<<8|w)>>>0},
E9(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.apW(e,f)
x=w.b+w.d+e
return J.aLT(v,x,f<=0?w.c:x+f)},
dK(d){return this.E9(0,0,0)},
apW(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dT(D.V.gan(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aLT(u,x,x+v)
return new Uint8Array(C.ct(x))},
h_(){return this.apW(0,null)},
JJ(){var x=this.a
if(y.D.b(x))return J.oD(D.V.gan(x),x.byteOffset+this.d,null)
return J.oD(D.V.gan(this.h_()),0,null)}}
A.anK.prototype={
ba(d){var x,w,v=this
if(v.a===v.c.length)v.aLN()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
kY(d){var x,w,v,u,t=this,s=J.bM(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.a98(w-u)
D.V.hd(v,x,w,d)
t.a+=s},
jX(d){var x=this
if(x.b){x.ba(D.i.Y(d,8)&255)
x.ba(d&255)
return}x.ba(d&255)
x.ba(D.i.Y(d,8)&255)},
ik(d){var x=this
if(x.b){x.ba(D.i.Y(d,24)&255)
x.ba(D.i.Y(d,16)&255)
x.ba(D.i.Y(d,8)&255)
x.ba(d&255)
return}x.ba(d&255)
x.ba(D.i.Y(d,8)&255)
x.ba(D.i.Y(d,16)&255)
x.ba(D.i.Y(d,24)&255)},
bk5(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dT(D.hf.gan(v),0,null)
if(w.b){w.ba(x[3])
w.ba(x[2])
w.ba(x[1])
w.ba(x[0])
return}w.ba(x[0])
w.ba(x[1])
w.ba(x[2])
w.ba(x[3])},
bk6(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dT(D.hg.gan(v),0,null)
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
a98(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.V.hd(u,0,v,w)
this.c=u},
aLN(){return this.a98(null)},
gv(d){return this.a}}
A.PR.prototype={
I(d){var x=this.b
return x===0?0:D.i.fU(this.a,x)},
r4(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.PR&&this.a===e.a&&this.b===e.b},
gu(d){return C.aG(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mf)","z(qD,z,z)","z([z])","~(BU,B<z>)","~(z,z,z,z,z,dR)","~(r,q8)","~(z)","B<z>(B<z>{level:z?,windowBits:z})","~(z,kl)","BU(z)"])
A.b_d.prototype={
$2(d,e){var x=A.cE0(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b_e.prototype={
$2(d,e){var x=e.e6(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b_f.prototype={
$2(d,e){var x=A.cE0(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aO4.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hD(x.ch.lW(d),x.ch.lU(d),x.ch.lT(d),x.ch.na(d))}else w.hD(d,e,f,g)
w.A();++u.a}},
$S:932}
A.aV6.prototype={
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
$S:933}
A.b0F.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cr(),r=t.cr()
t=this.a
if(!t.d.y.aK(0,s))throw C.t(A.cn("Invalid Component in SOS block"))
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
A.b9Z.prototype={
$1(d){return d!==""},
$S:7}
A.bla.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:259}
A.b_W.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:934}
A.b_V.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:935};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.avH.prototype,"gbaz",0,1,null,["$3$level$windowBits","$1"],["alg","qE"],7,0,0)
x(A.kl.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.yo.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.GW.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.vM.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.GS.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.Bw.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.GV.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.GT.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
x(A.GU.prototype,"gv5",1,0,function(){return[0]},["$1","$0"],["iC","I"],2,0,0)
var s
w(s=A.akd.prototype,"gaJx","aJy",3)
w(s,"gaJA","aJB",3)
w(s,"gaJC","aJD",3)
w(s,"gaJr","aJs",3)
w(s,"gaJt","aJu",3)
v(A,"dhD","d4G",0)
v(A,"dhw","d4y",0)
v(A,"dhu","d4w",0)
v(A,"dhB","d4E",0)
v(A,"dhC","d4F",0)
v(A,"dhA","d4D",0)
v(A,"dhz","d4C",0)
v(A,"dhy","d4B",0)
v(A,"dhF","d4I",0)
v(A,"dhE","d4H",0)
v(A,"dhx","d4z",0)
v(A,"dhv","d4x",0)
v(A,"dhQ","d4T",0)
v(A,"dhO","d4R",0)
v(A,"dhG","d4J",0)
v(A,"dhI","d4L",0)
v(A,"dhH","d4K",0)
v(A,"dhJ","d4M",0)
v(A,"dhR","d4U",0)
v(A,"dhP","d4S",0)
v(A,"dhK","d4N",0)
v(A,"dhL","d4O",0)
v(A,"dhM","d4P",0)
v(A,"dhN","d4Q",0)
u(A.a3i.prototype,"gaYN","aYO",6)
u(A.ak5.prototype,"gbaY","baZ",6)
t(A,"cz7",3,null,["$3"],["d4V"],1,0)
t(A,"dhS",3,null,["$3"],["d4W"],1,0)
t(A,"dhX",3,null,["$3"],["d50"],1,0)
t(A,"dhY",3,null,["$3"],["d51"],1,0)
t(A,"dhZ",3,null,["$3"],["d52"],1,0)
t(A,"di_",3,null,["$3"],["d53"],1,0)
t(A,"di0",3,null,["$3"],["d54"],1,0)
t(A,"di1",3,null,["$3"],["d55"],1,0)
t(A,"di2",3,null,["$3"],["d56"],1,0)
t(A,"di3",3,null,["$3"],["d57"],1,0)
t(A,"dhT",3,null,["$3"],["d4X"],1,0)
t(A,"dhU",3,null,["$3"],["d4Y"],1,0)
t(A,"dhV",3,null,["$3"],["d4Z"],1,0)
t(A,"dhW",3,null,["$3"],["d5_"],1,0)
t(A,"di7",6,null,["$6"],["d5s"],4,0)
t(A,"di8",6,null,["$6"],["d5t"],4,0)
t(A,"di6",6,null,["$6"],["d5r"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.aZZ,A.bmi,A.bmj,A.aRI,A.rN,A.bLq,A.cev,A.b03,A.bmh,A.avH,A.b0a,A.b7W,A.ii,A.tx,A.azq,A.ahi,A.q8,A.kl,A.aO5,A.EU,A.aRv,A.aRr,A.ahq,A.aV4,A.ahr,A.ahs,A.aht,A.X1,A.aDy,A.XO,A.XP,A.aiD,A.b_a,A.ajB,A.adZ,A.GC,A.b0B,A.BU,A.b0D,A.Sm,A.akc,A.b0H,A.b0I,A.akd,A.a_L,A.b9X,A.ws,A.PI,A.baI,A.PH,A.baK,A.ap_,A.ap2,A.a0_,A.a_Z,A.PJ,A.ap6,A.ri,A.asO,A.bjH,A.asQ,A.bjJ,A.asR,A.bjK,A.b2m,A.bkY,A.a3h,A.bkZ,A.bl3,A.bl7,A.bl9,A.a3g,A.bl8,A.bl_,A.Ks,A.att,A.atv,A.atu,A.atw,A.a3i,A.atr,A.bl4,A.ats,A.blR,A.a3q,A.ajk,A.XV,A.atO,A.Y6,A.b8v,A.b9z,A.Yg,A.mf,A.anK,A.PR])
w(A.ckA,A.bmi)
w(A.ckB,A.bmj)
x(C.hZ,[A.RU,A.ad2,A.aPi,A.mO,A.acL,A.mR,A.m4,A.ND,A.G_,A.tl,A.O3,A.Pz,A.a_J,A.Ct,A.Cu,A.u1,A.oi,A.Kg,A.kR,A.rz,A.Kt,A.Rv,A.b_8,A.ait,A.ak8,A.aWI])
w(A.b09,A.b0a)
w(A.anL,A.b7W)
x(C.C,[A.MA,A.MB,A.MC,A.MD,A.ME,A.MF,A.MH,A.MI,A.MJ,A.MK,A.ML,A.xK,A.mS,A.mb,A.Ix,A.Iy,A.Iz,A.IA,A.IB,A.IC,A.ID,A.IE,A.IF,A.IG,A.IH,A.II,A.fa])
x(A.xK,[A.adT,A.Ff])
w(A.Ny,A.tx)
x(C.hA,[A.b_d,A.b_e,A.b_f,A.bla])
x(A.kl,[A.yo,A.GR,A.GW,A.vM,A.GS,A.Bw,A.GV,A.GT,A.GU,A.O8,A.O7,A.O9])
x(A.aRv,[A.V7,A.aV5,A.aYq,A.ajA,A.OI,A.a_K,A.b9Y,A.baJ,A.baP,A.bjv,A.bjI,A.atN])
x(C.eM,[A.aO4,A.aV6,A.b0F,A.b9Z,A.b_W,A.b_V])
w(A.aRS,A.V7)
w(A.b0c,A.aV4)
x(A.b0c,[A.ak0,A.b0d,A.b0e,A.b0f,A.ak2])
w(A.ak1,A.X1)
w(A.ak3,A.XP)
w(A.b_9,A.EU)
x(A.GC,[A.GD,A.Y4])
w(A.ak4,A.a_L)
w(A.b0g,A.b9X)
w(A.IM,A.aRr)
x(A.ws,[A.aoY,A.aoZ,A.ap0,A.ap1,A.ap4,A.ap5])
x(A.PI,[A.a_Y,A.ap3])
x(A.a0_,[A.u2,A.ll])
w(A.ak5,A.a3i)
w(A.ak6,A.a3q)
w(A.ak7,A.atO)
x(A.mb,[A.Oe,A.Of,A.Yc,A.Yd,A.Ye,A.Yf,A.Og,A.Oh,A.Oi,A.Oj,A.Ok,A.Ol])
x(A.b8v,[A.anZ,A.ao_,A.ao0,A.ao1,A.ao2,A.ao3,A.ao5,A.a_h,A.tV])})()
C.en(b.typeUniverse,JSON.parse('{"MA":{"e9":[],"C":["bA"],"C.E":"bA"},"MB":{"e9":[],"C":["bA"],"C.E":"bA"},"MC":{"e9":[],"C":["bA"],"C.E":"bA"},"MD":{"e9":[],"C":["bA"],"C.E":"bA"},"ME":{"e9":[],"C":["bA"],"C.E":"bA"},"MF":{"e9":[],"C":["bA"],"C.E":"bA"},"MH":{"e9":[],"C":["bA"],"C.E":"bA"},"MI":{"e9":[],"C":["bA"],"C.E":"bA"},"MJ":{"e9":[],"C":["bA"],"C.E":"bA"},"MK":{"e9":[],"C":["bA"],"C.E":"bA"},"ML":{"e9":[],"C":["bA"],"C.E":"bA"},"xK":{"e9":[],"C":["bA"],"C.E":"bA"},"adT":{"e9":[],"C":["bA"],"C.E":"bA"},"Ff":{"e9":[],"C":["bA"],"C.E":"bA"},"yo":{"kl":[]},"GR":{"kl":[]},"GW":{"kl":[]},"vM":{"kl":[]},"GS":{"kl":[]},"Bw":{"kl":[]},"GV":{"kl":[]},"GT":{"kl":[]},"GU":{"kl":[]},"O8":{"kl":[]},"O7":{"kl":[]},"O9":{"kl":[]},"ak1":{"X1":[]},"ak3":{"XP":[]},"GD":{"GC":[]},"Y4":{"GC":[]},"ak4":{"a_L":[]},"aoY":{"ws":[]},"aoZ":{"ws":[]},"ap0":{"ws":[]},"ap1":{"ws":[]},"ap4":{"ws":[]},"ap5":{"ws":[]},"a_Y":{"PI":[]},"ap3":{"PI":[]},"u2":{"a0_":["u2"]},"ll":{"a0_":["ll"]},"ak6":{"a3q":[]},"mS":{"C":["e7"],"C.E":"e7"},"mb":{"C":["e7"]},"Oe":{"mb":[],"C":["e7"],"C.E":"e7"},"Of":{"mb":[],"C":["e7"],"C.E":"e7"},"Yc":{"mb":[],"C":["e7"],"C.E":"e7"},"Yd":{"mb":[],"C":["e7"],"C.E":"e7"},"Ye":{"mb":[],"C":["e7"],"C.E":"e7"},"Yf":{"mb":[],"C":["e7"],"C.E":"e7"},"Og":{"mb":[],"C":["e7"],"C.E":"e7"},"Oh":{"mb":[],"C":["e7"],"C.E":"e7"},"Oi":{"mb":[],"C":["e7"],"C.E":"e7"},"Oj":{"mb":[],"C":["e7"],"C.E":"e7"},"Ok":{"mb":[],"C":["e7"],"C.E":"e7"},"Ol":{"mb":[],"C":["e7"],"C.E":"e7"},"Ix":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"Iy":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"Iz":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IA":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IB":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IC":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"ID":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IE":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IF":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IG":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"IH":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"II":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"fa":{"e7":[],"e9":[],"C":["bA"],"C.E":"bA"},"Yg":{"cY":[]},"e7":{"e9":[],"C":["bA"]}}'))
var y=(function rtii(){var x=C.a4
return{G:x("e9"),n:x("ahq"),W:x("ahs"),f:x("XV"),x:x("ajk"),Y:x("ajB"),P:x("q8"),r:x("kl"),I:x("mb"),k:x("Ys"),E:x("D<adZ>"),Q:x("D<ahr>"),m:x("D<X1>"),b:x("D<XP>"),A:x("D<XV>"),g:x("D<mS>"),M:x("D<B<B<B<z>>>>"),o:x("D<B<B<z>>>"),S:x("D<B<z>>"),d:x("D<a_L>"),X:x("D<PH>"),u:x("D<ws>"),l:x("D<ap2>"),T:x("D<r>"),R:x("D<asR>"),a:x("D<dR>"),h:x("D<Ks>"),F:x("D<ats>"),J:x("D<a3q>"),_:x("D<azq>"),H:x("D<Sm>"),t:x("D<z>"),v:x("D<GC?>"),j:x("D<akc?>"),w:x("D<qD?>"),e:x("D<dR?>"),y:x("D<~(mf)>"),c:x("BU"),q:x("B<Ys>"),z:x("B<a3g>"),K:x("B<Ks>"),L:x("B<z>"),C:x("e7"),aG:x("PH"),a2:x("ap_"),cK:x("a_Y"),O:x("PI"),ab:x("a_Z"),aM:x("PJ"),i:x("PR"),N:x("r"),aL:x("asQ"),bk:x("qD"),D:x("dR"),V:x("a3g"),bQ:x("att"),bl:x("atu"),bt:x("atw"),U:x("b2<r>"),bc:x("aDy"),p:x("z"),a7:x("ak_?"),bT:x("B<GC?>?"),ac:x("dR?"),ak:x("a3h?"),B:x("Ks?"),Z:x("atv?"),s:x("z?")}})();(function constants(){var x=a.makeConstList
B.uM=new A.acL(0,"direct")
B.uN=new A.acL(1,"alpha")
B.C0=new A.m4(0,"none")
B.uO=new A.m4(3,"bitfields")
B.uP=new A.m4(6,"alphaBitfields")
B.ly=new A.ad2(0,"littleEndian")
B.jQ=new A.ad2(1,"bigEndian")
B.iz=new A.bmh()
B.a9Y=new A.avH()
B.aag=new A.ckA()
B.v9=new A.ckB()
B.CR=new A.aPi(4,"luminance")
B.agD=new A.G_(0,"red")
B.agE=new A.G_(1,"green")
B.agF=new A.G_(2,"blue")
B.agG=new A.G_(3,"alpha")
B.agH=new A.G_(4,"other")
B.EB=new A.ND(0,"uint")
B.wu=new A.ND(1,"half")
B.wv=new A.ND(2,"float")
B.EC=new A.tl(0,"none")
B.ah6=new A.aWI(2,"both")
B.eE=new A.mO(0,"uint1")
B.f6=new A.mO(1,"uint2")
B.hL=new A.mO(10,"float32")
B.iO=new A.mO(11,"float64")
B.f7=new A.mO(2,"uint4")
B.aJ=new A.mO(3,"uint8")
B.cQ=new A.mO(4,"uint16")
B.hM=new A.mO(5,"uint32")
B.iP=new A.mO(6,"int8")
B.iQ=new A.mO(7,"int16")
B.iR=new A.mO(8,"int32")
B.h9=new A.mO(9,"float16")
B.ahe=new A.ait(1,"page")
B.bQ=new A.ait(2,"sequence")
B.wP=new A.b_8(1,"deflate")
B.Fi=new A.O3(2,"cur")
B.az=new A.mR(0,"none")
B.G2=new A.mR(1,"byte")
B.G3=new A.mR(10,"sRational")
B.G4=new A.mR(11,"single")
B.G5=new A.mR(12,"double")
B.cg=new A.mR(2,"ascii")
B.bW=new A.mR(3,"short")
B.dp=new A.mR(4,"long")
B.eq=new A.mR(5,"rational")
B.G6=new A.mR(6,"sByte")
B.hT=new A.mR(7,"undefined")
B.G7=new A.mR(8,"sShort")
B.G8=new A.mR(9,"sLong")
B.aku=new A.ak8(0,"nearest")
B.bYY=new A.ak8(1,"linear")
B.x5=x([0,2,8],y.t)
B.alm=x([0,4,2,1],y.t)
B.ahp=new A.O3(0,"invalid")
B.ahq=new A.O3(1,"ico")
B.alp=x([B.ahp,B.ahq,B.Fi],C.a4("D<O3>"))
B.Ke=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aBA=x([252,243,207,63],y.t)
B.bI9=new A.Pz(0,"none")
B.a2E=new A.Pz(1,"background")
B.a2F=new A.Pz(2,"previous")
B.aCY=x([B.bI9,B.a2E,B.a2F],C.a4("D<Pz>"))
B.KL=x([292,260,226,226],y.t)
B.aE4=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aE6=x([2,3,7],y.t)
B.KT=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aEa=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aJM=x([3,3,11],y.t)
B.y3=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.MO=x([B.y3,B.y3,B.y3],y.S)
B.b0_=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b5R=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b62=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.baq=x([B.b0_,B.b5R,B.b62],y.S)
B.baH=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aOi=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aJU=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bca=x([B.baH,B.aOi,B.aJU],y.S)
B.aXG=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.baw=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.beO=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.b9h=x([B.aXG,B.baw,B.beO],y.S)
B.b9B=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b_Y=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.b9P=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aU2=x([B.b9B,B.b_Y,B.b9P],y.S)
B.b6K=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bfI=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bfH=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b3Y=x([B.b6K,B.bfI,B.bfH],y.S)
B.aRH=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bfV=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.b8U=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bap=x([B.aRH,B.bfV,B.b8U],y.S)
B.Nf=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bbm=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.b8k=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bgv=x([B.Nf,B.bbm,B.b8k],y.S)
B.b3I=x([B.MO,B.baq,B.bca,B.b9h,B.aU2,B.b3Y,B.bap,B.bgv],y.o)
B.beX=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b_Z=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.beW=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.b7v=x([B.beX,B.b_Z,B.beW],y.S)
B.bcd=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bdh=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.b89=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bec=x([B.bcd,B.bdh,B.b89],y.S)
B.bdM=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bfu=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bas=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.b8t=x([B.bdM,B.bfu,B.bas],y.S)
B.b4R=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bdH=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aE3=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.ber=x([B.b4R,B.bdH,B.aE3],y.S)
B.aPS=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.alr=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bdR=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.b9x=x([B.aPS,B.alr,B.bdR],y.S)
B.bdg=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bad=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b5G=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b68=x([B.bdg,B.bad,B.b5G],y.S)
B.bgw=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b3C=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bdK=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aS5=x([B.bgw,B.b3C,B.bdK],y.S)
B.als=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aEd=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bdm=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aRR=x([B.als,B.aEd,B.bdm],y.S)
B.bcO=x([B.b7v,B.bec,B.b8t,B.ber,B.b9x,B.b68,B.aS5,B.aRR],y.o)
B.b4b=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bbn=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bgn=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bb4=x([B.b4b,B.bbn,B.bgn],y.S)
B.bcw=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.b8G=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.beN=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bdf=x([B.bcw,B.b8G,B.beN],y.S)
B.b6N=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bbZ=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.b8E=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bck=x([B.b6N,B.bbZ,B.b8E],y.S)
B.b5Z=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.b9O=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.baD=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bdL=x([B.b5Z,B.b9O,B.baD],y.S)
B.b7J=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b3z=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b02=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aPT=x([B.b7J,B.b3z,B.b02],y.S)
B.bav=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bb9=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.beL=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aJF=x([B.bav,B.bb9,B.beL],y.S)
B.beq=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bac=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bfQ=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bat=x([B.beq,B.bac,B.bfQ],y.S)
B.aXz=x([B.bb4,B.bdf,B.bck,B.bdL,B.aPT,B.aJF,B.bat,B.MO],y.o)
B.bae=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b_X=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aPV=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bcZ=x([B.bae,B.b_X,B.aPV],y.S)
B.b8T=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aS2=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.b9H=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bcQ=x([B.b8T,B.aS2,B.b9H],y.S)
B.b93=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b3V=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b5F=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bcP=x([B.b93,B.b3V,B.b5F],y.S)
B.b5B=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bfM=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bgI=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bfd=x([B.b5B,B.bfM,B.bgI],y.S)
B.bgL=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bdD=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.beG=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bdE=x([B.bgL,B.bdD,B.beG],y.S)
B.b83=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.ba8=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b5O=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b3m=x([B.b83,B.ba8,B.b5O],y.S)
B.b8_=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.b95=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.baX=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b6d=x([B.b8_,B.b95,B.baX],y.S)
B.bg4=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.alo=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bbe=x([B.Nf,B.bg4,B.alo],y.S)
B.axA=x([B.bcZ,B.bcQ,B.bcP,B.bfd,B.bdE,B.b3m,B.b6d,B.bbe],y.o)
B.aPU=x([B.b3I,B.bcO,B.aXz,B.axA],y.M)
B.aQt=x([511,1023,2047,4095],y.t)
B.aSC=x([63,207,243,252],y.t)
B.b05=x([8,8,4,2],y.t)
B.ax3=x([173,148,140],y.t)
B.ax7=x([176,155,140,135],y.t)
B.avR=x([180,157,141,134,130],y.t)
B.aEb=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b09=x([B.ax3,B.ax7,B.avR,B.aEb],y.S)
B.b2p=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b3r=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b3O=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.N2=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b4w=x([280,256,256,256,40],y.t)
B.Nj=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.xR=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b4T=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.xT=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.Nv=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b5m=x([B.EB,B.wu,B.wv],C.a4("D<ND>"))
B.qR=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b6n=x([254,253,251,247,239,223,191,127],y.t)
B.qW=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.NU=x([A.dhK(),A.dhC(),A.dhR(),A.dhP(),A.dhM(),A.dhL(),A.dhN()],y.y)
B.NV=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.O1=x([B.az,B.G2,B.cg,B.bW,B.dp,B.eq,B.G6,B.hT,B.G7,B.G8,B.G3,B.G4,B.G5],C.a4("D<mR>"))
B.AH=new A.kR(0,"whiteIsZero")
B.bRF=new A.kR(1,"blackIsZero")
B.bRM=new A.kR(2,"rgb")
B.AJ=new A.kR(3,"palette")
B.bRN=new A.kR(4,"transparencyMask")
B.a4C=new A.kR(5,"cmyk")
B.bRO=new A.kR(6,"yCbCr")
B.bRP=new A.kR(7,"reserved7")
B.bRQ=new A.kR(8,"cieLab")
B.bRR=new A.kR(9,"iccLab")
B.bRG=new A.kR(10,"ituLab")
B.bRH=new A.kR(11,"logL")
B.bRI=new A.kR(12,"logLuv")
B.bRJ=new A.kR(13,"colorFilterArray")
B.bRK=new A.kR(14,"linearRaw")
B.bRL=new A.kR(15,"depth")
B.AI=new A.kR(16,"unknown")
B.b6S=x([B.AH,B.bRF,B.bRM,B.AJ,B.bRN,B.a4C,B.bRO,B.bRP,B.bRQ,B.bRR,B.bRG,B.bRH,B.bRI,B.bRJ,B.bRK,B.bRL,B.AI],C.a4("D<kR>"))
B.a2C=new A.a_J(0,"source")
B.a2D=new A.a_J(1,"over")
B.b7R=x([B.a2C,B.a2D],C.a4("D<a_J>"))
B.bRx=new A.Kg(0,"invalid")
B.a4A=new A.Kg(1,"uint")
B.bT=new A.Kg(2,"int")
B.nC=new A.Kg(3,"float")
B.b7W=x([B.bRx,B.a4A,B.bT,B.nC],C.a4("D<Kg>"))
B.b82=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.Ox=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.b8D=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.agI=new A.tl(1,"rle")
B.agJ=new A.tl(2,"zips")
B.agK=new A.tl(3,"zip")
B.agL=new A.tl(4,"piz")
B.agM=new A.tl(5,"pxr24")
B.agN=new A.tl(6,"b44")
B.agO=new A.tl(7,"b44a")
B.b8H=x([B.EC,B.agI,B.agJ,B.agK,B.agL,B.agM,B.agN,B.agO],C.a4("D<tl>"))
B.baR=x([231,120,48,89,115,113,120,152,112],y.t)
B.axB=x([152,179,64,126,170,118,46,70,95],y.t)
B.b8C=x([175,69,143,80,85,82,72,155,103],y.t)
B.aPG=x([56,58,10,171,218,189,17,13,152],y.t)
B.b9C=x([114,26,17,163,44,195,21,10,173],y.t)
B.ba6=x([121,24,80,195,26,62,44,64,85],y.t)
B.b9v=x([144,71,10,38,171,213,144,34,26],y.t)
B.bdW=x([170,46,55,19,136,160,33,206,71],y.t)
B.b4X=x([63,20,8,114,114,208,12,9,226],y.t)
B.b6L=x([81,40,11,96,182,84,29,16,36],y.t)
B.alt=x([B.baR,B.axB,B.b8C,B.aPG,B.b9C,B.ba6,B.b9v,B.bdW,B.b4X,B.b6L],y.S)
B.b3y=x([134,183,89,137,98,101,106,165,148],y.t)
B.bdr=x([72,187,100,130,157,111,32,75,80],y.t)
B.ban=x([66,102,167,99,74,62,40,234,128],y.t)
B.aJE=x([41,53,9,178,241,141,26,8,107],y.t)
B.b6o=x([74,43,26,146,73,166,49,23,157],y.t)
B.b5j=x([65,38,105,160,51,52,31,115,128],y.t)
B.b5u=x([104,79,12,27,217,255,87,17,7],y.t)
B.b8z=x([87,68,71,44,114,51,15,186,23],y.t)
B.bcW=x([47,41,14,110,182,183,21,17,194],y.t)
B.bbl=x([66,45,25,102,197,189,23,18,22],y.t)
B.beH=x([B.b3y,B.bdr,B.ban,B.aJE,B.b6o,B.b5j,B.b5u,B.b8z,B.bcW,B.bbl],y.S)
B.baM=x([88,88,147,150,42,46,45,196,205],y.t)
B.b9J=x([43,97,183,117,85,38,35,179,61],y.t)
B.b5L=x([39,53,200,87,26,21,43,232,171],y.t)
B.b8f=x([56,34,51,104,114,102,29,93,77],y.t)
B.b9m=x([39,28,85,171,58,165,90,98,64],y.t)
B.b58=x([34,22,116,206,23,34,43,166,73],y.t)
B.alv=x([107,54,32,26,51,1,81,43,31],y.t)
B.be2=x([68,25,106,22,64,171,36,225,114],y.t)
B.b3x=x([34,19,21,102,132,188,16,76,124],y.t)
B.bf1=x([62,18,78,95,85,57,50,48,51],y.t)
B.b46=x([B.baM,B.b9J,B.b5L,B.b8f,B.b9m,B.b58,B.alv,B.be2,B.b3x,B.bf1],y.S)
B.b9f=x([193,101,35,159,215,111,89,46,111],y.t)
B.aXw=x([60,148,31,172,219,228,21,18,111],y.t)
B.aPQ=x([112,113,77,85,179,255,38,120,114],y.t)
B.beY=x([40,42,1,196,245,209,10,25,109],y.t)
B.b7S=x([88,43,29,140,166,213,37,43,154],y.t)
B.b5c=x([61,63,30,155,67,45,68,1,209],y.t)
B.b61=x([100,80,8,43,154,1,51,26,71],y.t)
B.aJJ=x([142,78,78,16,255,128,34,197,171],y.t)
B.b8Q=x([41,40,5,102,211,183,4,1,221],y.t)
B.b4r=x([51,50,17,168,209,192,23,25,82],y.t)
B.b4_=x([B.b9f,B.aXw,B.aPQ,B.beY,B.b7S,B.b5c,B.b61,B.aJJ,B.b8Q,B.b4r],y.S)
B.b5C=x([138,31,36,171,27,166,38,44,229],y.t)
B.b3W=x([67,87,58,169,82,115,26,59,179],y.t)
B.bc9=x([63,59,90,180,59,166,93,73,154],y.t)
B.beA=x([40,40,21,116,143,209,34,39,175],y.t)
B.aJR=x([47,15,16,183,34,223,49,45,183],y.t)
B.aZf=x([46,17,33,183,6,98,15,32,183],y.t)
B.bgM=x([57,46,22,24,128,1,54,17,37],y.t)
B.b67=x([65,32,73,115,28,128,23,128,205],y.t)
B.bam=x([40,3,9,115,51,192,18,6,223],y.t)
B.b6j=x([87,37,9,115,59,77,64,21,47],y.t)
B.b8P=x([B.b5C,B.b3W,B.bc9,B.beA,B.aJR,B.aZf,B.bgM,B.b67,B.bam,B.b6j],y.S)
B.bg3=x([104,55,44,218,9,54,53,130,226],y.t)
B.aS0=x([64,90,70,205,40,41,23,26,57],y.t)
B.bc8=x([54,57,112,184,5,41,38,166,213],y.t)
B.b5b=x([30,34,26,133,152,116,10,32,134],y.t)
B.bb5=x([39,19,53,221,26,114,32,73,255],y.t)
B.b4n=x([31,9,65,234,2,15,1,118,73],y.t)
B.b8N=x([75,32,12,51,192,255,160,43,51],y.t)
B.b5h=x([88,31,35,67,102,85,55,186,85],y.t)
B.b7_=x([56,21,23,111,59,205,45,37,192],y.t)
B.b7i=x([55,38,70,124,73,102,1,34,98],y.t)
B.bgi=x([B.bg3,B.aS0,B.bc8,B.b5b,B.bb5,B.b4n,B.b8N,B.b5h,B.b7_,B.b7i],y.S)
B.b6Y=x([125,98,42,88,104,85,117,175,82],y.t)
B.b5l=x([95,84,53,89,128,100,113,101,45],y.t)
B.b9R=x([75,79,123,47,51,128,81,171,1],y.t)
B.aRT=x([57,17,5,71,102,57,53,41,49],y.t)
B.bbT=x([38,33,13,121,57,73,26,1,85],y.t)
B.bfL=x([41,10,67,138,77,110,90,47,114],y.t)
B.b8I=x([115,21,2,10,102,255,166,23,6],y.t)
B.b3B=x([101,29,16,10,85,128,101,196,26],y.t)
B.b5X=x([57,18,10,102,102,213,34,20,43],y.t)
B.b7N=x([117,20,15,36,163,128,68,1,26],y.t)
B.b8x=x([B.b6Y,B.b5l,B.b9R,B.aRT,B.bbT,B.bfL,B.b8I,B.b3B,B.b5X,B.b7N],y.S)
B.b6g=x([102,61,71,37,34,53,31,243,192],y.t)
B.bfA=x([69,60,71,38,73,119,28,222,37],y.t)
B.b6l=x([68,45,128,34,1,47,11,245,171],y.t)
B.auk=x([62,17,19,70,146,85,55,62,70],y.t)
B.bgE=x([37,43,37,154,100,163,85,160,1],y.t)
B.bfg=x([63,9,92,136,28,64,32,201,85],y.t)
B.bdw=x([75,15,9,9,64,255,184,119,16],y.t)
B.b3T=x([86,6,28,5,64,255,25,248,1],y.t)
B.bbf=x([56,8,17,132,137,255,55,116,128],y.t)
B.aQP=x([58,15,20,82,135,57,26,121,40],y.t)
B.b9q=x([B.b6g,B.bfA,B.b6l,B.auk,B.bgE,B.bfg,B.bdw,B.b3T,B.bbf,B.aQP],y.S)
B.ba0=x([164,50,31,137,154,133,25,35,218],y.t)
B.b3Q=x([51,103,44,131,131,123,31,6,158],y.t)
B.bfb=x([86,40,64,135,148,224,45,183,128],y.t)
B.b8B=x([22,26,17,131,240,154,14,1,209],y.t)
B.aXD=x([45,16,21,91,64,222,7,1,197],y.t)
B.beB=x([56,21,39,155,60,138,23,102,213],y.t)
B.bgd=x([83,12,13,54,192,255,68,47,28],y.t)
B.bao=x([85,26,85,85,128,128,32,146,171],y.t)
B.b8l=x([18,11,7,63,144,171,4,4,246],y.t)
B.b47=x([35,27,10,146,174,171,12,26,128],y.t)
B.b84=x([B.ba0,B.b3Q,B.bfb,B.b8B,B.aXD,B.beB,B.bgd,B.bao,B.b8l,B.b47],y.S)
B.bcL=x([190,80,35,99,180,80,126,54,45],y.t)
B.bdV=x([85,126,47,87,176,51,41,20,32],y.t)
B.bc3=x([101,75,128,139,118,146,116,128,85],y.t)
B.bdo=x([56,41,15,176,236,85,37,9,62],y.t)
B.aRG=x([71,30,17,119,118,255,17,18,138],y.t)
B.b9p=x([101,38,60,138,55,70,43,26,142],y.t)
B.b8a=x([146,36,19,30,171,255,97,27,20],y.t)
B.baJ=x([138,45,61,62,219,1,81,188,64],y.t)
B.beZ=x([32,41,20,117,151,142,20,21,163],y.t)
B.bdY=x([112,19,12,61,195,128,48,4,24],y.t)
B.bcj=x([B.bcL,B.bdV,B.bc3,B.bdo,B.aRG,B.b9p,B.b8a,B.baJ,B.beZ,B.bdY],y.S)
B.b8O=x([B.alt,B.beH,B.b46,B.b4_,B.b8P,B.bgi,B.b8x,B.b9q,B.b84,B.bcj],y.o)
B.tW=new A.oi(0,"none")
B.im=new A.oi(1,"palette")
B.a4z=new A.oi(2,"rgb")
B.bRo=new A.oi(3,"gray")
B.bRp=new A.oi(4,"reserved4")
B.bRq=new A.oi(5,"reserved5")
B.bRr=new A.oi(6,"reserved6")
B.bRs=new A.oi(7,"reserved7")
B.bRt=new A.oi(8,"reserved8")
B.io=new A.oi(9,"paletteRle")
B.a4y=new A.oi(10,"rgbRle")
B.bRn=new A.oi(11,"grayRle")
B.b8X=x([B.tW,B.im,B.a4z,B.bRo,B.bRp,B.bRq,B.bRr,B.bRs,B.bRt,B.io,B.a4y,B.bRn],C.a4("D<oi>"))
B.b9Q=x([A.dhu(),A.dhB(),A.dhD(),A.dhw(),A.dhz(),A.dhF(),A.dhy(),A.dhE(),A.dhv(),A.dhx()],y.y)
B.xJ=x([8,0,8,0],y.t)
B.aRW=x([5,3,5,3],y.t)
B.aJO=x([3,5,3,5],y.t)
B.GB=x([0,8,0,8],y.t)
B.LV=x([4,4,4,4],y.t)
B.aPO=x([4,4,0,0],y.t)
B.Pt=x([B.xJ,B.aRW,B.aJO,B.GB,B.xJ,B.LV,B.aPO,B.GB],y.S)
B.PF=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.r7=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.PI=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.PM=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.r8=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.PU=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.Qu=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bIa=new A.Ct(0,"none")
B.bIb=new A.Ct(1,"sub")
B.bIc=new A.Ct(2,"up")
B.bId=new A.Ct(3,"average")
B.bIe=new A.Ct(4,"paeth")
B.Qy=x([B.bIa,B.bIb,B.bIc,B.bId,B.bIe],C.a4("D<Ct>"))
B.hc=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.my=x([0,1,3,7,15,31,63,127,255],y.t)
B.y4=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eJ=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kH=x([B.eJ,B.eJ,B.eJ],y.S)
B.b8e=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bfU=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b3f=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.b8L=x([B.b8e,B.bfU,B.b3f],y.S)
B.b6P=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b6a=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.Ro=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b3N=x([B.b6P,B.b6a,B.Ro],y.S)
B.bf8=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bb7=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.R0=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bds=x([B.bf8,B.bb7,B.R0],y.S)
B.NX=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b4L=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.ba5=x([B.NX,B.b4L,B.eJ],y.S)
B.xt=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.b9V=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b50=x([B.xt,B.b9V,B.R0],y.S)
B.aPB=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b6H=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rg=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7U=x([B.aPB,B.b6H,B.rg],y.S)
B.b5V=x([B.kH,B.b8L,B.b3N,B.bds,B.ba5,B.b50,B.b7U,B.kH],y.o)
B.axy=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.b87=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bc7=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bdZ=x([B.axy,B.b87,B.bc7],y.S)
B.yd=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b3o=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aXE=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bb2=x([B.yd,B.b3o,B.aXE],y.S)
B.b6i=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bf0=x([B.NX,B.b6i,B.eJ],y.S)
B.be7=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.b9T=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.b9y=x([B.be7,B.b9T,B.eJ],y.S)
B.aUf=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aJG=x([B.xt,B.aUf,B.eJ],y.S)
B.Rw=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aXC=x([B.Rw,B.Ro,B.eJ],y.S)
B.baW=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.O8=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aUc=x([B.baW,B.O8,B.rg],y.S)
B.aPI=x([B.bdZ,B.bb2,B.bf0,B.b9y,B.aJG,B.aXC,B.aUc,B.kH],y.o)
B.bcl=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b4u=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bdv=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b4Y=x([B.bcl,B.b4u,B.bdv],y.S)
B.b4P=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.baU=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.b7r=x([B.xt,B.b4P,B.baU],y.S)
B.bcJ=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b4H=x([B.Rw,B.bcJ,B.eJ],y.S)
B.bdG=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b4M=x([B.yd,B.bdG,B.rg],y.S)
B.Rx=x([B.eJ,B.rg,B.eJ],y.S)
B.aPF=x([B.b4Y,B.b7r,B.b4H,B.b4M,B.Rx,B.kH,B.kH,B.kH],y.o)
B.b6G=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b5k=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b4p=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.b7A=x([B.b6G,B.b5k,B.b4p],y.S)
B.aMq=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bep=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b5_=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.beo=x([B.aMq,B.bep,B.b5_],y.S)
B.bgx=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b4j=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aUb=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bah=x([B.bgx,B.b4j,B.aUb],y.S)
B.bg7=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.b9g=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.b9n=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b1W=x([B.bg7,B.b9g,B.b9n],y.S)
B.b3a=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b6X=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bd4=x([B.b3a,B.b6X,B.yd],y.S)
B.aU4=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bg_=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b5x=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.auj=x([B.aU4,B.bg_,B.b5x],y.S)
B.bgF=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b4K=x([B.bgF,B.O8,B.eJ],y.S)
B.aUa=x([B.b7A,B.beo,B.bah,B.b1W,B.bd4,B.auj,B.b4K,B.Rx],y.o)
B.bdN=x([B.b5V,B.aPI,B.aPF,B.aUa],y.M)
B.a6Z=new A.m4(1,"rle8")
B.a73=new A.m4(2,"rle4")
B.a74=new A.m4(4,"jpeg")
B.a75=new A.m4(5,"png")
B.a76=new A.m4(7,"reserved7")
B.a77=new A.m4(8,"reserved8")
B.a78=new A.m4(9,"reserved9")
B.a7_=new A.m4(10,"reserved10")
B.a70=new A.m4(11,"cmyk")
B.a71=new A.m4(12,"cmykRle8")
B.a72=new A.m4(13,"cmykRle4")
B.R1=x([B.C0,B.a6Z,B.a73,B.uO,B.a74,B.a75,B.uP,B.a76,B.a77,B.a78,B.a7_,B.a70,B.a71,B.a72],C.a4("D<m4>"))
B.y7=x([0,128,192,224,240,248,252,254,255],y.t)
B.Rh=x([137,80,78,71,13,10,26,10],y.t)
B.y8=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bei=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.beu=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a5o=new A.Kt(0,"predictor")
B.bTG=new A.Kt(1,"crossColor")
B.bTH=new A.Kt(2,"subtractGreen")
B.a5p=new A.Kt(3,"colorIndexing")
B.beT=x([B.a5o,B.bTG,B.bTH,B.a5p],C.a4("D<Kt>"))
B.eL=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bfv=x([A.dhG(),A.dhA(),A.dhQ(),A.dhO(),A.dhI(),A.dhH(),A.dhJ()],y.y)
B.RI=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bfG=x([null,A.di7(),A.di8(),A.di6()],C.a4("D<~(z,z,z,z,z,dR)?>"))
B.RQ=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.ru=x([0,36,72,109,145,182,218,255],y.t)
B.fF=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bfW=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.j5=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bIv=new A.u1(0,"bitmap")
B.a2O=new A.u1(1,"grayscale")
B.bIw=new A.u1(2,"indexed")
B.a2P=new A.u1(3,"rgb")
B.a2Q=new A.u1(4,"cmyk")
B.bIx=new A.u1(5,"multiChannel")
B.bIy=new A.u1(6,"duoTone")
B.a2R=new A.u1(7,"lab")
B.bfZ=x([B.bIv,B.a2O,B.bIw,B.a2P,B.a2Q,B.bIx,B.bIy,B.a2R],C.a4("D<u1>"))
B.bgk=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.ry=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aE7=x([2,6,2,6],y.t)
B.aU7=x([6,2,6,2],y.t)
B.aE5=x([2,2,6,6],y.t)
B.axw=x([1,3,3,9],y.t)
B.aPL=x([4,0,12,0],y.t)
B.aJL=x([3,1,9,3],y.t)
B.b04=x([8,8,0,0],y.t)
B.aPM=x([4,12,0,0],y.t)
B.ax_=x([16,0,0,0],y.t)
B.atN=x([12,4,0,0],y.t)
B.aU8=x([6,6,2,2],y.t)
B.aJP=x([3,9,1,3],y.t)
B.atM=x([12,0,4,0],y.t)
B.b3d=x([9,3,3,1],y.t)
B.dD=x([B.LV,B.aE7,B.xJ,B.aU7,B.aE5,B.axw,B.aPL,B.aJL,B.b04,B.aPM,B.ax_,B.atN,B.aU8,B.aJP,B.atM,B.b3d],y.S)
B.kI=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bAu={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.X9=new C.p(B.bAu,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.a4("p<r,z>"))
B.yx=new C.an([34665,"exif",40965,"interop",34853,"gps"],C.a4("an<z,r>"))
B.Z6=new C.an([B.eE,1,B.f6,3,B.f7,15,B.aJ,255,B.cQ,65535,B.hM,4294967295,B.iP,127,B.iQ,32767,B.iR,2147483647,B.h9,1,B.hL,1,B.iO,1],C.a4("an<mO,z>"))
B.na=new A.Cu(0,"invalid")
B.a2G=new A.Cu(1,"pbm")
B.a2H=new A.Cu(2,"pgm2")
B.zx=new A.Cu(3,"pgm5")
B.a2I=new A.Cu(4,"ppm3")
B.zy=new A.Cu(5,"ppm6")
B.AG=new A.rz(0,"bilevel")
B.bRy=new A.rz(1,"gray4bit")
B.bRz=new A.rz(2,"gray")
B.bRA=new A.rz(3,"grayAlpha")
B.bRB=new A.rz(4,"palette")
B.a4B=new A.rz(5,"rgb")
B.bRC=new A.rz(6,"rgba")
B.bRD=new A.rz(7,"yCbCrSub")
B.tY=new A.rz(8,"generic")
B.bRE=new A.rz(9,"invalid")
B.nF=new A.Rv(0,"undefined")
B.Bc=new A.Rv(1,"lossy")
B.u4=new A.Rv(2,"lossless")
B.bUi=new A.Rv(3,"animated")
B.ud=new A.RU(0,"none")
B.bWO=new A.RU(1,"partial")
B.bWP=new A.RU(2,"full")
B.nI=new A.RU(3,"finish")})();(function staticFields(){$.vo=C.cO()
$.cxw=null
$.cIq=!1
$.cIr=C.c([A.cz7(),A.dhS(),A.dhX(),A.dhY(),A.dhZ(),A.di_(),A.di0(),A.di1(),A.di2(),A.di3(),A.dhT(),A.dhU(),A.dhV(),A.dhW(),A.cz7(),A.cz7()],C.a4("D<z(qD,z,z)>"))
$.i4=null
$.cDl=C.cO()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dnm","cQt",()=>A.cxe(B.qW,B.Ke,257,286,15))
x($,"dnl","cQs",()=>A.cxe(B.NV,B.qR,0,30,15))
x($,"dnk","cQr",()=>A.cxe(null,B.aEa,0,19,7))
x($,"djV","cOt",()=>A.ajj(B.bfW))
x($,"djU","cOs",()=>A.ajj(B.b3r))
x($,"dqO","csz",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.b7("ProcessingSoftware",B.cg,v),254,A.b7("SubfileType",B.dp,1),255,A.b7("OldSubfileType",B.dp,1),256,A.b7("ImageWidth",B.dp,1),257,A.b7("ImageLength",B.dp,1),258,A.b7("BitsPerSample",B.bW,1),259,A.b7("Compression",B.bW,1),262,A.b7("PhotometricInterpretation",B.bW,1),263,A.b7("Thresholding",B.bW,1),264,A.b7("CellWidth",B.bW,1),265,A.b7("CellLength",B.bW,1),266,A.b7("FillOrder",B.bW,1),269,A.b7("DocumentName",B.cg,v),270,A.b7("ImageDescription",B.cg,v),271,A.b7("Make",B.cg,v),272,A.b7("Model",B.cg,v),273,A.b7("StripOffsets",B.dp,v),274,A.b7("Orientation",B.bW,1),277,A.b7("SamplesPerPixel",B.bW,1),278,A.b7("RowsPerStrip",B.dp,1),279,A.b7("StripByteCounts",B.dp,1),280,A.b7("MinSampleValue",B.bW,1),281,A.b7("MaxSampleValue",B.bW,1),282,A.b7("XResolution",B.eq,1),283,A.b7("YResolution",B.eq,1),284,A.b7("PlanarConfiguration",B.bW,1),285,A.b7("PageName",B.cg,v),286,A.b7("XPosition",B.eq,1),287,A.b7("YPosition",B.eq,1),290,A.b7("GrayResponseUnit",B.bW,1),291,A.b7("GrayResponseCurve",B.az,v),292,A.b7("T4Options",B.az,v),293,A.b7("T6Options",B.az,v),296,A.b7("ResolutionUnit",B.bW,1),297,A.b7("PageNumber",B.bW,2),300,A.b7("ColorResponseUnit",B.az,v),301,A.b7("TransferFunction",B.bW,768),305,A.b7("Software",B.cg,v),306,A.b7("DateTime",B.cg,v),315,A.b7("Artist",B.cg,v),316,A.b7("HostComputer",B.cg,v),317,A.b7("Predictor",B.bW,1),318,A.b7("WhitePoint",B.eq,2),319,A.b7("PrimaryChromaticities",B.eq,6),320,A.b7("ColorMap",B.bW,v),321,A.b7("HalftoneHints",B.bW,2),322,A.b7("TileWidth",B.dp,1),323,A.b7("TileLength",B.dp,1),324,A.b7("TileOffsets",B.dp,v),325,A.b7("TileByteCounts",B.az,v),326,A.b7("BadFaxLines",B.az,v),327,A.b7("CleanFaxData",B.az,v),328,A.b7("ConsecutiveBadFaxLines",B.az,v),332,A.b7("InkSet",B.az,v),333,A.b7("InkNames",B.az,v),334,A.b7("NumberofInks",B.az,v),336,A.b7("DotRange",B.az,v),337,A.b7("TargetPrinter",B.cg,v),338,A.b7("ExtraSamples",B.az,v),339,A.b7("SampleFormat",B.bW,1),340,A.b7("SMinSampleValue",B.az,v),341,A.b7("SMaxSampleValue",B.az,v),342,A.b7("TransferRange",B.az,v),343,A.b7("ClipPath",B.az,v),512,A.b7("JPEGProc",B.az,v),513,A.b7("JPEGInterchangeFormat",B.az,v),514,A.b7("JPEGInterchangeFormatLength",B.az,v),529,A.b7("YCbCrCoefficients",B.eq,3),530,A.b7("YCbCrSubSampling",B.bW,1),531,A.b7("YCbCrPositioning",B.bW,1),532,A.b7("ReferenceBlackWhite",B.eq,6),700,A.b7("ApplicationNotes",B.bW,1),18246,A.b7("Rating",B.bW,1),33421,A.b7("CFARepeatPatternDim",B.az,v),33422,A.b7("CFAPattern",B.az,v),33423,A.b7("BatteryLevel",B.az,v),33432,A.b7("Copyright",B.cg,v),33434,A.b7("ExposureTime",B.eq,1),33437,A.b7("FNumber",B.eq,v),33723,A.b7("IPTC-NAA",B.dp,1),34665,A.b7("ExifOffset",B.az,v),34675,A.b7("InterColorProfile",B.az,v),34850,A.b7("ExposureProgram",B.bW,1),34852,A.b7("SpectralSensitivity",B.cg,v),34853,A.b7("GPSOffset",B.az,v),34855,A.b7(u,B.dp,1),34856,A.b7("OECF",B.az,v),34864,A.b7("SensitivityType",B.bW,1),34866,A.b7("RecommendedExposureIndex",B.dp,1),34867,A.b7(u,B.dp,1),36864,A.b7("ExifVersion",B.hT,v),36867,A.b7("DateTimeOriginal",B.cg,v),36868,A.b7("DateTimeDigitized",B.cg,v),36880,A.b7("OffsetTime",B.cg,v),36881,A.b7("OffsetTimeOriginal",B.cg,v),36882,A.b7("OffsetTimeDigitized",B.cg,v),37121,A.b7("ComponentsConfiguration",B.hT,v),37122,A.b7("CompressedBitsPerPixel",B.az,v),37377,A.b7("ShutterSpeedValue",B.az,v),37378,A.b7("ApertureValue",B.az,v),37379,A.b7("BrightnessValue",B.az,v),37380,A.b7("ExposureBiasValue",B.az,v),37381,A.b7("MaxApertureValue",B.az,v),37382,A.b7("SubjectDistance",B.az,v),37383,A.b7("MeteringMode",B.az,v),37384,A.b7("LightSource",B.az,v),37385,A.b7("Flash",B.az,v),37386,A.b7("FocalLength",B.az,v),37396,A.b7("SubjectArea",B.az,v),37500,A.b7("MakerNote",B.hT,v),37510,A.b7("UserComment",B.hT,v),37520,A.b7("SubSecTime",B.az,v),37521,A.b7("SubSecTimeOriginal",B.az,v),37522,A.b7("SubSecTimeDigitized",B.az,v),40091,A.b7("XPTitle",B.az,v),40092,A.b7("XPComment",B.az,v),40093,A.b7("XPAuthor",B.az,v),40094,A.b7("XPKeywords",B.az,v),40095,A.b7("XPSubject",B.az,v),40960,A.b7("FlashPixVersion",B.az,v),40961,A.b7("ColorSpace",B.bW,1),40962,A.b7("ExifImageWidth",B.bW,1),40963,A.b7("ExifImageLength",B.bW,1),40964,A.b7("RelatedSoundFile",B.az,v),40965,A.b7("InteroperabilityOffset",B.az,v),41483,A.b7("FlashEnergy",B.az,v),41484,A.b7("SpatialFrequencyResponse",B.az,v),41486,A.b7("FocalPlaneXResolution",B.az,v),41487,A.b7("FocalPlaneYResolution",B.az,v),41488,A.b7("FocalPlaneResolutionUnit",B.az,v),41492,A.b7("SubjectLocation",B.az,v),41493,A.b7("ExposureIndex",B.az,v),41495,A.b7("SensingMethod",B.az,v),41728,A.b7("FileSource",B.az,v),41729,A.b7("SceneType",B.az,v),41730,A.b7("CVAPattern",B.az,v),41985,A.b7("CustomRendered",B.az,v),41986,A.b7("ExposureMode",B.az,v),41987,A.b7("WhiteBalance",B.az,v),41988,A.b7("DigitalZoomRatio",B.az,v),41989,A.b7("FocalLengthIn35mmFilm",B.az,v),41990,A.b7("SceneCaptureType",B.az,v),41991,A.b7("GainControl",B.az,v),41992,A.b7("Contrast",B.az,v),41993,A.b7("Saturation",B.az,v),41994,A.b7("Sharpness",B.az,v),41995,A.b7("DeviceSettingDescription",B.az,v),41996,A.b7("SubjectDistanceRange",B.az,v),42016,A.b7("ImageUniqueID",B.az,v),42032,A.b7("CameraOwnerName",B.cg,v),42033,A.b7("BodySerialNumber",B.cg,v),42034,A.b7("LensSpecification",B.az,v),42035,A.b7("LensMake",B.cg,v),42036,A.b7("LensModel",B.cg,v),42037,A.b7("LensSerialNumber",B.cg,v),42240,A.b7("Gamma",B.eq,1),50341,A.b7("PrintIM",B.az,v),59932,A.b7("Padding",B.az,v),59933,A.b7("OffsetSchema",B.az,v),65e3,A.b7("OwnerName",B.cg,v),65001,A.b7("SerialNumber",B.cg,v)],y.p,C.a4("ahi"))})
w($,"dmw","aLE",()=>C.HY(511))
w($,"dmx","csj",()=>C.HY(511))
w($,"dmz","csk",()=>A.cFv(2041))
w($,"dmA","csl",()=>A.cFv(225))
w($,"dmy","pK",()=>C.HY(766))
x($,"dla","cPa",()=>A.cEb(0,0,0))
x($,"dnQ","oC",()=>C.HY(1))
x($,"dnR","pM",()=>A.cZb(D.V.gan($.oC()),0,null))
x($,"dnJ","oB",()=>A.d_S(1))
x($,"dnK","pL",()=>J.cSV(D.du.gan($.oB()),0,null))
x($,"dnL","i0",()=>C.d_V(1))
x($,"dnN","lB",()=>J.csJ(D.cs.gan($.i0()),0,null))
x($,"dnM","Eo",()=>A.cXN(D.cs.gan($.i0())))
x($,"dnG","aLG",()=>C.cv9(1))
x($,"dnH","cso",()=>A.cI6(D.da.gan($.aLG()),0))
x($,"dnE","czH",()=>C.b77(1))
x($,"dnF","cQJ",()=>A.cI6(D.hf.gan($.czH()),0))
x($,"dnO","czI",()=>A.d4o(1))
x($,"dnP","cQL",()=>{var v=$.czI()
return A.cXO(v.gan(v))})})()};
(a=>{a["+W5AZ/t5S7T0UrTEpbR/yd4MiH0="]=a.current})($__dart_deferred_initializers__);