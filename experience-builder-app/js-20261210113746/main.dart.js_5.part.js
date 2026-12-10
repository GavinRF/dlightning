((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
amj(d){var x=new A.b4w()
x.aIb(d)
return x},
b4w:function b4w(){this.a=$
this.b=0
this.c=2147483647},
bte:function bte(){},
cmr:function cmr(){},
btf:function btf(){},
cms:function cms(){},
d0d(d,e,f,g){var x=A.cAK(),w=A.cAK(),v=A.cAK(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aXe(d,f,x,w,v,u,t,s)
x.aOj(e,g)
x.aOi(B.of)
return x},
cGu(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cAK(){return new A.bQE()},
dbG(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dbH(r,s)
v&2&&C.I(d)
d[t]=r}},
dbH(d,e){var x,w=0
do{x=A.qq(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qq(w,1)},
cNH(d){return d<256?B.Pf[d]:B.Pf[256+A.qq(d,7)]},
cB0(d,e,f,g,h){return new A.cha(d,e,f,g,h)},
qq(d,e){if(d>=0)return D.i.n5(d,e)
else return D.i.n5(d,e)+D.i.ei(2,(~e>>>0)+65536&65535)},
TN:function TN(d,e){this.a=d
this.b=e},
aXe:function aXe(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ao=_.ab=_.a6=_.C=_.bA=_.bN=_.y2=_.y1=_.xr=$},
tD:function tD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bQE:function bQE(){this.c=this.b=this.a=$},
cha:function cha(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b5D:function b5D(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
btd:function btd(){},
azv:function azv(){},
afZ:function afZ(d,e){this.a=d
this.b=e},
amZ(d,e,f,g){var x,w,v=new A.b5J(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cD(d))
x=J.dV(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b5J:function b5J(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b5K:function b5K(){},
cyX(d,e){var x=e==null?32768:e
return new A.aqS(new Uint8Array(x),d)},
aqS:function aqS(d,e){this.b=0
this.c=d
this.a=e},
bdB:function bdB(){},
aUk:function aUk(d,e){this.a=d
this.b=e},
iE:function iE(d){this.a=-1
this.b=d},
Od:function Od(d){this.a=d},
Oe:function Oe(d){this.a=d},
Of:function Of(d){this.a=d},
Og:function Og(d){this.a=d},
Oh:function Oh(d){this.a=d},
Oi:function Oi(d){this.a=d},
Ok:function Ok(d,e){this.a=d
this.b=e},
Ol:function Ol(d){this.a=d},
Om:function Om(d,e){this.a=d
this.b=e},
On:function On(d){this.a=d},
Oo:function Oo(d,e){this.a=d
this.b=e},
d_3(d,e,f,g){var x=new A.GI(new Uint8Array(4))
x.aI1(d,e,f,g)
return x},
z3:function z3(d){this.a=d},
agR:function agR(d){this.a=d},
GI:function GI(d){this.a=d},
aPR(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0q.h(0,f)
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
case 1:return D.k.F(D.k.ap(d,0,1)*3)
case 2:return D.k.F(D.k.ap(d,0,1)*15)
case 3:return D.k.F(D.k.ap(d,0,1)*255)
case 4:return D.k.F(D.k.ap(d,0,1)*65535)
case 5:return D.k.F(D.k.ap(d,0,1)*4294967295)
case 6:return D.k.F(d<0?D.k.ap(d,-1,1)*128:D.k.ap(d,-1,1)*127)
case 7:return D.k.F(d<0?D.k.ap(d,-1,1)*32768:D.k.ap(d,-1,1)*32767)
case 8:return D.k.F(d<0?D.k.ap(d,-1,1)*2147483648:D.k.ap(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nm:function nm(d,e){this.a=d
this.b=e},
afH:function afH(d,e){this.a=d
this.b=e},
YZ(d){var x=new A.Pd(C.O(y.N,y.P))
x.aIc(d)
return x},
cxK(d){var x=new A.Pd(C.O(y.N,y.P))
x.mX(0,d)
return x},
Pd:function Pd(d){this.a=d},
aDi:function aDi(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.akh(d,e)},
akh:function akh(d,e){this.a=d
this.b=e},
uq:function uq(d){this.a=d},
b4L:function b4L(d){this.a=d},
cIh(d){var x=new A.qO(C.O(y.p,y.r),new A.uq(C.O(y.N,y.P)))
x.bcw(d)
return x},
qO:function qO(d,e){this.a=d
this.b=e},
b4M:function b4M(d){this.a=d},
b4N:function b4N(d){this.a=d},
cIo(d,e){var x=new A.Is(new Uint16Array(e))
x.aIh(d,e)
return x},
cIj(d,e){var x=new A.wU(new Uint32Array(e))
x.aIe(d,e)
return x},
cIk(d,e){var x,w=J.hu(e,y.i)
for(x=0;x<e;++x)w[x]=new A.RF(d.ad(),d.ad())
return new A.Io(w)},
cIn(d,e){var x=new A.Ir(new Int16Array(e))
x.aIg(d,e)
return x},
cIl(d,e){var x=new A.Ip(new Int32Array(e))
x.aIf(d,e)
return x},
cIm(d,e){var x,w,v,u,t=J.hu(e,y.i)
for(x=0;x<e;++x){w=d.ad()
v=$.im()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lZ()
u=w[0]
v[0]=d.ad()
t[x]=new A.RF(u,w[0])}return new A.Iq(t)},
cIp(d,e){var x=new A.PL(new Float32Array(e))
x.aIi(d,e)
return x},
cIi(d,e){var x=new A.PK(new Float64Array(e))
x.aId(d,e)
return x},
np:function np(d,e){this.a=d
this.b=e},
kB:function kB(){},
zH:function zH(d){this.a=d},
In:function In(d){this.a=d},
Is:function Is(d){this.a=d},
wU:function wU(d){this.a=d},
Io:function Io(d){this.a=d},
D1:function D1(d){this.a=d},
Ir:function Ir(d){this.a=d},
Ip:function Ip(d){this.a=d},
Iq:function Iq(d){this.a=d},
PL:function PL(d){this.a=d},
PK:function PK(d){this.a=d},
PM:function PM(d){this.a=d},
cFq(d){var x,w,v=new A.aT4()
if(!A.cwQ(d))C.aA(A.cn("Not a bitmap file."))
d.d+=2
x=d.ad()
w=$.im()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lZ()
d.d+=4
w[0]=d.ad()
v.b=x[0]
return v},
cwQ(d){if(d.c-d.d<2)return!1
return A.cA(d,null,0).au()===19778},
cZ8(d,e){var x,w,v,u,t=e==null?A.cFq(d):e,s=d.d,r=d.ad(),q=d.ad(),p=$.im()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lZ()
x=q[0]
p[0]=d.ad()
q=q[0]
w=d.au()
v=d.au()
u=B.Th[d.ad()]
d.ad()
p[0]=d.ad()
p[0]=d.ad()
p=d.ad()
d.ad()
s=new A.Gl(t,x,q,r,w,v,u,p,s)
s.a8k(d,e)
return s},
mG:function mG(d,e){this.a=d
this.b=e},
aT4:function aT4(){this.b=$},
Gl:function Gl(d,e,f,g,h,i,j,k,l){var _=this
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
X1:function X1(d){this.a=$
this.b=null
this.c=d},
aT3:function aT3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXo:function aXo(d){this.a=$
this.b=null
this.c=d},
aWX:function aWX(){},
aX0:function aX0(){},
akp:function akp(d){this.c=d},
an1:function an1(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
Ph:function Ph(d,e){this.a=d
this.b=e},
Hv:function Hv(d,e){this.a=d
this.b=e},
akq:function akq(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cH8(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b5P(f,e)
case 2:return new A.an3(f,g==null?1:g,e)
case 3:return new A.an3(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b5N(f,x,e)
w.aIn(e,f,x)
return w
case 5:return new A.b5O(f,g==null?16:g,e)
case 6:return new A.an1(f,g==null?32:g,!1,e)
case 7:return new A.an1(f,g==null?32:g,!0,e)
default:throw C.t(A.cn("Invalid compression type: "+d.j(0)))}},
uf:function uf(d,e){this.a=d
this.b=e},
b_A:function b_A(){},
b5M:function b5M(){},
d1s(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cn("Incomplete huffman data"))
return}x=d.d
w=d.ad()
v=d.ad()
d.d+=4
u=d.ad()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cn("Invalid huffman table size"))
d.d+=4
s=C.c9(65537,0,!1,y.p)
r=J.ke(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.akr()
A.d1t(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cn("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d1p(s,w,v,r)
A.d1r(s,r,d,u,v,g,f)},
d1r(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b6(g+7,8)
for(x=0;f.d<n;){A.cxM(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n5(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cxN(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cn(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cxM(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n5(o[0],w)&D.i.ei(1,s)-1)>>>0){o[1]=w
r=A.cxN(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cn(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eC(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cxN(v.b,h,o,f,j,x,i)}else throw C.t(A.cn(p))}if(x!==i)throw C.t(A.cn("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cxN(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cxM(f,g)
x=f[1]-8
f[1]=x
w=D.i.n5(f[0],x)&255
if(i+w>j)throw C.t(A.cn(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cn(s))
i=t}return i},
d1p(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ik(u,t)!==0)throw C.t(A.cn(n))
if(t>14){s=g[D.i.fS(u,t-14)]
if(s.a!==0)throw C.t(A.cn(n))
v=++s.b
r=s.c
if(r!=null){v=C.c9(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eC(u,v)
for(p=D.i.eC(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cn(n))
s.a=t
s.b=e}}}},
d1t(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cn(s))
w=A.cH9(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cn(s))
v=A.cH9(8,p,d)+6
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d1q(h)},
d1q(d){var x,w,v,u,t,s=C.c9(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cxM(d,e){d[0]=((d[0]<<8|e.cs())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cH9(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n5(e[0],x)&D.i.ei(1,d)-1)>>>0},
akr:function akr(){this.b=this.a=0
this.c=null},
d1u(d){var x=new A.aks(C.b([],y.m))
x.a8m(d)
return x},
d1v(d){var x=A.dd(d,!1,null,0)
if(x.ad()!==20000630)return!1
if(x.cs()!==2)return!1
if((x.ql()&4294967289)>>>0!==0)return!1
return!0},
aks:function aks(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cIH(d,e,f){var x=new A.an2(d,C.b([],y.Q),C.O(y.N,y.n),B.GR,e)
x.aI6(d,e,f)
return x},
Z4:function Z4(){},
b_C:function b_C(d,e){this.a=d
this.b=e},
an2:function an2(d,e,f,g,h){var _=this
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
b5N:function b5N(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aHB:function aHB(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b5O:function b5O(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b5P:function b5P(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
an3:function an3(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b_B:function b_B(){this.a=null},
cHU(d){var x=new Uint8Array(d*3)
return new A.ZR(A.d2p(d),d,null,new A.uO(x,d,3))},
d2o(d){return new A.ZR(d.a,d.b,d.c,A.cK9(d.d))},
d2p(d){var x
for(x=1;x<=8;++x)if(D.i.ei(1,x)>=d)return x
return 0},
ZR:function ZR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZS:function ZS(){},
an4:function an4(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
alD:function alD(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b30:function b30(){var _=this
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
cId(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.aph[x]===B.Hy)return null
w=d.au()
v=J.hu(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.amB(d.ad(),d.ad())}return new A.b4H(w,v)},
PI:function PI(d,e){this.a=d
this.b=e},
b4H:function b4H(d,e){this.d=d
this.e=e},
amB:function amB(d,e){this.d=d
this.e=e},
b4G:function b4G(d,e,f,g,h,i,j,k,l){var _=this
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
amA:function amA(){this.b=this.a=null},
agX:function agX(d,e,f){this.e=d
this.f=e
this.r=f},
I7:function I7(){},
I8:function I8(d){this.a=d},
a_b:function a_b(d){this.a=d},
b69:function b69(){this.d=null},
Do:function Do(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b6c(){var x=C.c9(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.x5(0,v)
v=J.x5(0,v)
return new A.b6b(new A.Pd(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b6b:function b6b(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b6d:function b6d(d,e){this.a=d
this.b=e},
Ug:function Ug(d){this.a=d
this.b=0},
ane:function ane(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b6f:function b6f(){this.b=this.a=0},
b6g:function b6g(){this.r=this.f=$},
anf:function anf(d,e,f,g,h,i,j,k){var _=this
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
Qk:function Qk(){},
Rl:function Rl(d,e){this.a=d
this.b=e},
a1X:function a1X(d,e){this.a=d
this.b=e},
a1Z:function a1Z(){},
an5:function an5(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cyt(){var x=y.N
return new A.b5Q(C.O(x,x),C.b([],y.d),C.b([],y.t))},
DT:function DT(d,e){this.a=d
this.b=e},
bfK:function bfK(){},
b5Q:function b5Q(d,e,f){var _=this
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
a1Y:function a1Y(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
DU:function DU(d,e){this.a=d
this.b=e},
Kh:function Kh(d){this.b=this.a=0
this.e=d},
bfL:function bfL(d){this.b=this.a=null
this.c=d},
bfM:function bfM(){},
asd:function asd(){this.a=null},
ase:function ase(){this.a=null},
xA:function xA(){},
asg:function asg(){this.a=null},
ash:function ash(){this.a=null},
ask:function ask(){this.a=null},
asl:function asl(){this.a=null},
a2c:function a2c(d){this.b=d},
asj:function asj(){this.c=null},
bgu:function bgu(){var _=this
_.w=_.r=_.f=_.e=$},
Ru:function Ru(d){this.a=d
this.c=null},
czj(d){var x=new A.bgw(C.O(y.p,y.a2))
x.aIE(d)
return x},
czn(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.F(D.k.ap((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bgx(d,e){if(e===0)return 0
return D.i.F(D.i.ap(D.k.F(255*(1-(1-d/255)/(e/255))),0,255))},
bgz(d,e){return D.i.F(D.i.ap(d+e-255,0,255))},
czp(d,e){return D.i.F(D.i.ap(255-(255-e)*(255-d),0,255))},
bgy(d,e){if(e===255)return 255
return D.k.F(D.k.ap(d/255/(1-e/255)*255,0,255))},
czq(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
czl(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
czr(d,e){if(e<128)return A.bgx(d,2*e)
else return A.bgy(d,2*(e-128))},
czm(d,e){var x
if(e<128)return A.bgz(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
czo(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
czk(d,e){return D.k.af(e+d-2*e*d/255)},
q_(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cKM(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a2)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.it(b2,b2,B.aI,0,B.bS,b7,b2,0,v,b2,B.aI,b6,!1)
if(t===-1)throw C.t(A.cn("PSD: unsupported bit depth: "+C.A(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.ga7(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gP(x)
n+=t
switch(b4){case B.a5r:j.saA(0,A.q_(r.c,n,t))
j.saM(A.q_(q.c,n,t))
j.saN(0,A.q_(p.c,n,t))
j.saL(0,v?A.q_(o.c,n,t):255)
if(j.gaL(j)!==0){j.saA(0,(j.gaA(j)+j.gaL(j)-255)*255/j.gaL(j))
j.saM((j.gaM()+j.gaL(j)-255)*255/j.gaL(j))
j.saN(0,(j.gaN(j)+j.gaL(j)-255)*255/j.gaL(j))}break
case B.a5t:i=A.q_(r.c,n,t)
h=A.q_(q.c,n,t)
g=A.q_(p.c,n,t)
f=v?A.q_(o.c,n,t):255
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
j.saA(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
case B.a5q:a8=A.q_(r.c,n,t)
f=k?A.q_(o.c,n,t):255
j.saA(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saL(0,f)
break
case B.a5s:a9=A.q_(r.c,n,t)
b0=A.q_(q.c,n,t)
e=A.q_(p.c,n,t)
b1=A.q_(b3.h(0,l?-1:3).c,n,t)
f=m?A.q_(o.c,n,t):255
a7=A.cQk(255-a9,255-b0,255-e,255-b1)
j.saA(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
default:throw C.t(A.cn("Unhandled color mode: "+C.A(b4)))}}return s},
uX:function uX(d,e){this.a=d
this.b=e},
bgw:function bgw(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
asf:function asf(){},
asi:function asi(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d6P(d,e){var x,w
switch(d){case"lsct":x=new A.asj()
w=e.c-e.d
e.ad()
if(w>=12){if(e.iJ(4)!=="8BIM")C.aA(A.cn("Invalid key in layer additional data"))
x.c=e.iJ(4)}if(w>=16)e.ad()
return x
default:return new A.a2c(e)}},
Rv:function Rv(){},
bgv:function bgv(){this.a=null},
a2e:function a2e(){},
uY:function uY(d,e,f){this.a=d
this.b=e
this.c=f},
lK:function lK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2d:function a2d(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Rw:function Rw(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
asm:function asm(){this.y=this.b=this.a=0},
An(d,e){return(B.rN[d>>>8]<<17|B.rN[e>>>8]<<16|B.rN[d&255]<<1|B.rN[e&255])>>>0},
t9:function t9(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bgB:function bgB(){this.b=this.a=null},
awh:function awh(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oQ:function oQ(d,e){this.a=d
this.b=e},
bpQ:function bpQ(){this.a=null
this.b=$},
bq1:function bq1(d){this.a=d
this.c=this.b=0},
awk:function awk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cA3(d,e,f){var x=new A.bq3(e,d),w=y.s
x.e=C.c9(e,null,!1,w)
x.f=C.c9(e,null,!1,w)
return x},
bq3:function bq3(d,e){var _=this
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
awl:function awl(d,e,f,g){var _=this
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
LI:function LI(d,e){this.a=d
this.b=e},
lb:function lb(d,e){this.a=d
this.b=e},
tr:function tr(d,e){this.a=d
this.b=e},
bq4:function bq4(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cJi(){return new A.b7W(new Uint8Array(4096))},
b7W:function b7W(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bq2:function bq2(){this.b=this.a=null
this.c=$},
cAk(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c9(8,null,!1,y.ak),s=C.c9(4,null,!1,y.Z)
return new A.brk(d,e,new A.brq(),new A.bru(),new A.brm(x,w),new A.brw(v,u),t,s,new Uint8Array(4))},
cMW(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
brk:function brk(d,e,f,g,h,i,j,k,l){var _=this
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
_.a6=_.C=$
_.ab=null
_.ao=$},
brx:function brx(){},
cMT(d){var x=new A.a5z(d)
x.b=254
x.c=0
x.d=-8
return x},
a5z:function a5z(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fb(d,e,f){return D.i.ke(D.i.Y(d+2*e+f+2,2),32)},
da1(d){var x,w=C.b([A.fb(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.fb(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.fb(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.fb(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xV(x*32,4,w)},
d9U(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cA(d,null,0),r=s.KW(),q=A.fb(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KW()
r=A.fb(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.KW()
q=A.fb(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KW()
r=A.fb(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d9S(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.vX(v,u,u+4,x)}},
cAl(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qt()[v+J.K(d.a,d.d+(-32+u))]
J.cf(d.a,d.d+(x+u),t)}x+=32}},
da_(d){A.cAl(d,4)},
da0(d){A.cAl(d,8)},
d9Z(d){A.cAl(d,16)},
d9Y(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.fb(v,u,t))
x=A.fb(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.fb(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.fb(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.fb(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.fb(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.fb(o,p,q))},
d9X(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.fb(w,v,u))
x=A.fb(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.fb(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.fb(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.fb(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.fb(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.fb(q,p,p))},
da3(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.ke(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.ke(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.ke(D.i.Y(r+q+1,1),32))
d.m(0,96,A.fb(v,w,x))
d.m(0,64,A.fb(w,x,u))
p=A.fb(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.fb(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.fb(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.fb(s,r,q))},
da2(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,D.i.ke(D.i.Y(w+v+1,1),32))
x=D.i.ke(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.ke(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.fb(w,v,u))
x=A.fb(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.fb(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.fb(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.fb(s,r,q))
d.m(0,99,A.fb(r,q,p))},
d9V(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.ke(D.i.Y(w+v+1,1),32))
x=D.i.ke(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.fb(w,v,u))
x=A.fb(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.fb(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d9T(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.ke(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.ke(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.ke(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.ke(D.i.Y(u+v+1,1),32))
d.m(0,3,A.fb(s,r,q))
d.m(0,2,A.fb(t,s,r))
p=A.fb(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.fb(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.fb(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.fb(u,v,w))},
dae(d){var x
for(x=0;x<16;++x)d.qe(x*32,16,d,-32)},
dac(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vX(u,t,t+16,v)
x+=32}},
bro(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.vX(w,v,v+16,d)}},
da4(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bro(D.i.Y(x,5),d)},
da6(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bro(D.i.Y(x,4),d)},
da5(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bro(D.i.Y(x,4),d)},
da7(d){A.bro(128,d)},
daf(d){var x
for(x=0;x<8;++x)d.qe(x*32,8,d,-32)},
dad(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vX(u,t,t+8,v)
x+=32}},
brp(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.vX(w,v,v+8,d)}},
da8(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.brp(D.i.Y(x,4),d)},
da9(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.brp(D.i.Y(x,3),d)},
daa(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.brp(D.i.Y(x,3),d)},
dab(d){A.brp(128,d)},
EM(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
brn(d,e,f,g,h){A.EM(d,0,0,e,f+g)
A.EM(d,0,1,e,f+h)
A.EM(d,0,2,e,f-h)
A.EM(d,0,3,e,f-g)},
d9W(){var x,w,v,u
if(!$.cMU){for(x=-255;x<=255;++x){w=$.aQF()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cvR()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cvS()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cvT()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qt()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cMU=!0}},
brl:function brl(){},
d9R(){var x,w=J.ke(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a5y(w)},
dau(){var x,w,v,u,t=new Uint8Array(3),s=J.ke(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.ke(8,x)
for(u=0;u<8;++u)v[u]=A.d9R()
s[w]=v}D.T.it(t,0,3,255)
return new A.brv(t,s)},
brq:function brq(){this.d=$},
bru:function bru(){},
brw:function brw(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a5y:function a5y(d){this.a=d},
brv:function brv(d,e){this.a=d
this.b=e},
brm:function brm(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
LW:function LW(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
awY:function awY(){this.b=this.a=0},
ax_:function ax_(d,e,f){this.a=d
this.b=e
this.c=f},
awZ:function awZ(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
ax0:function ax0(d,e,f){this.a=d
this.b=e
this.c=f},
cAm(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.awW(d,u)
u=t.d=J.dV(D.ct.gal(u),0,null)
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
return new A.a5A(t,e,w,v)},
EN(d,e){return D.i.Y(d+D.i.ei(1,e)-1,e)},
a5A:function a5A(d,e,f,g){var _=this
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
an6:function an6(d,e,f,g){var _=this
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
awW:function awW(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
brr:function brr(d,e){this.a=d
this.b=e},
brs(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
B0(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
LY(d){if(d<0)return 0
if(d>255)return 255
return d},
brt(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dag(d,e,f){return 4278190080},
dah(d,e,f){return e},
dam(d,e,f){return d[f]},
dan(d,e,f){return d[f+1]},
dao(d,e,f){return d[f-1]},
dap(d,e,f){var x=d[f]
return A.B0(A.B0(e,d[f+1]),x)},
daq(d,e,f){return A.B0(e,d[f-1])},
dar(d,e,f){return A.B0(e,d[f])},
das(d,e,f){return A.B0(d[f-1],d[f])},
dat(d,e,f){return A.B0(d[f],d[f+1])},
dai(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.B0(A.B0(e,x),A.B0(w,v))},
daj(d,e,f){var x=d[f],w=d[f-1]
return A.brt(x>>>24,e>>>24,w>>>24)+A.brt(x>>>16&255,e>>>16&255,w>>>16&255)+A.brt(x>>>8&255,e>>>8&255,w>>>8&255)+A.brt(x&255,e&255,w&255)<=0?x:e},
dak(d,e,f){var x=d[f],w=d[f-1]
return(A.LY((e>>>24)+(x>>>24)-(w>>>24))<<24|A.LY((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.LY((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.LY((e&255)+(x&255)-(w&255)))>>>0},
dal(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.B0(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.LY(u+D.i.b6(u-(t>>>24),2))<<24|A.LY(x+D.i.b6(x-(t>>>16&255),2))<<16|A.LY(w+D.i.b6(w-(t>>>8&255),2))<<8|A.LY(v+D.i.b6(v-(t&255),2)))>>>0},
LX:function LX(d,e){this.a=d
this.b=e},
awX:function awX(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bse:function bse(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a5J:function a5J(){},
an7:function an7(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cI9(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.amk(x,w,new Int16Array(128))
x.a01(0)
return x},
d2A(){var x,w=J.ke(5,y.x)
for(x=0;x<5;++x)w[x]=A.cI9()
return new A.ZZ(w)},
amk:function amk(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
ZZ:function ZZ(d){this.a=d},
Ti:function Ti(d,e){this.a=d
this.b=e},
axi:function axi(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
an8:function an8(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
axh:function axh(){this.b=this.a=null},
cIc(d){return new A.a_d(d.a,d.b,D.T.js(d.c,0))},
b4F:function b4F(d,e){this.a=d
this.b=e},
a_d:function a_d(d,e,f){this.a=d
this.b=e
this.c=f},
it(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nq(null,null,null,d,k,h,g,0)
x.gj9().push(x)
x.ael(o,i,e,f,j,l,m,n,p)
return x},
PO(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.YZ(t)
x=d.c
x=x==null?u:A.cIc(x)
w=d.w
v=d.r
t=new A.nq(u,x,t,u,v,w,d.y,d.z)
t.aIl(d,e,f,g)
return t},
D2(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pN(0,f)
x=d.e
x=x==null?t:A.YZ(x)
w=d.c
w=w==null?t:A.cIc(w)
v=d.w
u=d.r
s=new A.nq(s,w,x,t,u,v,d.y,d.z)
s.aIj(d,e,f)
return s},
alt:function alt(d,e){this.a=d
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
b5t:function b5t(d,e){this.a=d
this.b=e},
b5s:function b5s(){},
mK:function mK(){},
d38(d,e,f){return new A.PR(new Uint16Array(d*e*f),d,e,f)},
PR:function PR(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d39(d,e,f){return new A.PS(new Float32Array(d*e*f),d,e,f)},
PS:function PS(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_j:function a_j(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_k:function a_k(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_l:function a_l(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_m:function a_m(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
PT:function PT(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
PU:function PU(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
PV:function PV(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d3a(d,e,f){return new A.PW(new Uint32Array(d*e*f),d,e,f)},
PW:function PW(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
PX:function PX(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cIr(d,e,f){return new A.PY(new Uint8Array(d*e*f),null,d,e,f)},
PY:function PY(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
an9:function an9(d,e){this.a=d
this.b=e},
bei:function bei(){},
ar5:function ar5(d,e,f){this.c=d
this.a=e
this.b=f},
ar6:function ar6(d,e,f){this.c=d
this.a=e
this.b=f},
ar7:function ar7(d,e,f){this.c=d
this.a=e
this.b=f},
ar8:function ar8(d,e,f){this.c=d
this.a=e
this.b=f},
ar9:function ar9(d,e,f){this.c=d
this.a=e
this.b=f},
ara:function ara(d,e,f){this.c=d
this.a=e
this.b=f},
arc:function arc(d,e,f){this.c=d
this.a=e
this.b=f},
a1t:function a1t(d,e,f){this.c=d
this.a=e
this.b=f},
cK9(d){return new A.uO(new Uint8Array(C.cD(d.c)),d.a,d.b)},
uO:function uO(d,e,f){this.c=d
this.a=e
this.b=f},
cz4(d){return new A.K0(-1,0,-d.c,d)},
K0:function K0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cz5(d){return new A.K1(-1,0,-d.c,d)},
K1:function K1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cz6(d){return new A.K2(-1,0,-d.c,d)},
K2:function K2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cz7(d){return new A.K3(-1,0,-d.c,d)},
K3:function K3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cz8(d){return new A.K4(-1,0,-d.c,d)},
K4:function K4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cz9(d){return new A.K5(-1,0,-d.c,d)},
K5:function K5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uT(d,e,f,g,h){d.fX(0,e-1,f)
return new A.bfn(d,e,e+g-1,f+h-1)},
bfn:function bfn(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a1T(d){return new A.K6(-1,0,0,-1,0,d)},
K6:function K6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cza(d){return new A.K7(-1,0,-d.c,d)},
K7:function K7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1U(d){return new A.K8(-1,0,0,-2,0,d)},
K8:function K8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
czb(d){return new A.K9(-1,0,-d.c,d)},
K9:function K9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1V(d){return new A.Ka(-1,0,0,-(d.c<<2>>>0),d)},
Ka:function Ka(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bfo(d){return new A.Kb(-1,0,-d.c,d)},
Kb:function Kb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fg:function fg(){},
dkh(d,e){switch(e.a){case 0:A.aQ6(d)
break
case 1:A.dkk(d)
break
case 2:A.dki(d)
break}return d},
dkk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj9().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b6(q,2)
t=d.a
if((t==null?i:t.geI())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dV(m,n,i)
if(l==null)l=new A.fg()
t=u.a
k=t==null?i:t.dV(m,o,i)
if(k==null)k=new A.fg()
j=l.ge3(l)
l.se3(0,k.ge3(k))
k.se3(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dV(m,n,i)
if(l==null)l=new A.fg()
t=u.a
k=t==null?i:t.dV(m,o,i)
if(k==null)k=new A.fg()
j=l.gaA(l)
l.saA(0,k.gaA(k))
k.saA(0,j)
j=l.gaM()
l.saM(k.gaM())
k.saM(j)
j=l.gaN(l)
l.saN(0,k.gaN(k))
k.saN(0,j)
j=l.gaL(l)
l.saL(0,k.gaL(k))
k.saL(0,j)}}return d},
aQ6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj9().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b6(r,2)
t=d.a
if((t==null?h:t.geI())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dV(l,n,h)
if(k==null)k=new A.fg()
t=u.a
j=t==null?h:t.dV(m,n,h)
if(j==null)j=new A.fg()
i=k.ge3(k)
k.se3(0,j.ge3(j))
j.se3(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dV(l,n,h)
if(k==null)k=new A.fg()
t=u.a
j=t==null?h:t.dV(m,n,h)
if(j==null)j=new A.fg()
i=k.gaA(k)
k.saA(0,j.gaA(j))
j.saA(0,i)
i=k.gaM()
k.saM(j.gaM())
j.saM(i)
i=k.gaN(k)
k.saN(0,j.gaN(j))
j.saN(0,i)
i=k.gaL(k)
k.saL(0,j.gaL(j))
j.saL(0,i)}}return d},
dki(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj9().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b6(q,2)
if((s?g:t.geI())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dV(k,m,g)
if(j==null)j=new A.fg()
t=u.a
i=t==null?g:t.dV(l,o,g)
if(i==null)i=new A.fg()
h=j.ge3(j)
j.se3(0,i.ge3(i))
i.se3(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dV(k,m,g)
if(j==null)j=new A.fg()
t=u.a
i=t==null?g:t.dV(l,o,g)
if(i==null)i=new A.fg()
h=j.gaA(j)
j.saA(0,i.gaA(i))
i.saA(0,h)
h=j.gaM()
j.saM(i.gaM())
i.saM(h)
h=j.gaN(j)
j.saN(0,i.gaN(i))
i.saN(0,h)
h=j.gaL(j)
j.saL(0,i.gaL(i))
i.saL(0,h)}}return d},
b1j:function b1j(d,e){this.a=d
this.b=e},
cn(d){return new A.a_n(d)},
a_n:function a_n(d){this.a=d},
dd(d,e,f,g){var x=J.am(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mO(d,g,Math.min(w,x),g,e)},
cA(d,e,f){var x=d.a,w=d.d,v=J.bT(x),u=e==null?d.c:d.d+f+e
return new A.mO(x,d.b,Math.min(v,u),w+f,d.e)},
mO:function mO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
r6(d,e){return new A.aqR(d,new Uint8Array(e))},
aqR:function aqR(d,e){this.a=0
this.b=d
this.c=e},
RF:function RF(d,e){this.a=d
this.b=e},
cJO(d){return new Int8Array(d)},
d5b(d){return new Uint16Array(d)},
d9I(d){throw C.t(C.bs("Uint64List not supported on the web."))},
d3m(d,e,f){return J.cwi(d,e,f)},
cMC(d,e){return J.pf(d,e,null)},
d1Z(d){return J.cwf(d,0,null)},
d2_(d){return d.a0n(0,0,null)},
dku(d){var x,w,v,u,t=d.gA(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ag(x,65521)
w=D.i.ag(w,65521)}return(w<<16|x)>>>0},
yG(d,e){var x,w,v=J.am(d),u=v.gA(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hj[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hj[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hj[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hj[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hj[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hj[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hj[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hj[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hj[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cC1(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbY(0)
if(k==null)k=e.gbw(0)
if(h==null)h=d.gbY(0)<e.gbY(0)?d.gbY(0):e.gbY(0)
if(g==null)g=d.gbw(0)<e.gbw(0)?d.gbw(0):e.gbw(0)
x=f===B.vP
if(!x&&d.goX())d=d.a18(d.go7())
w=k/g
v=l/h
u=y.p
t=J.ke(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.F(s*w)
r=J.ke(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.F(q*v)
if(x)A.def(e,d,i,j,h,g,r,t,null,B.EQ)
else A.ddJ(e,d,i,j,h,g,r,t,f,!1,null,B.EQ)
return d},
def(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dV(t,s,x)
if(x==null)x=new A.fg()
e.ue(f+u,v,x)}},
ddJ(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dV(t,s,x)
if(x==null)x=new A.fg()
A.djQ(e,f+u,v,x,null,l,!1,n,o)}},
djQ(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.aqB(a6,a7))return a5
if(b0===B.vP||a5.goX())if(a5.aqB(a6,a7)){a5.n3(a6,a7).eq(0,a8)
return a5}x=a8.ghV()
w=a8.ghI()
v=a8.ghR()
u=a8.gA(a8)<4?1:a8.gi0()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n3(a6,a7)
r=s.ghV()
q=s.ghI()
p=s.ghR()
o=s.gi0()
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
s.shV(x*t+r*o*a4)
s.shI(w*t+q*o*a4)
s.shR(v*t+p*o*a4)
s.si0(t+o*a4)
return a5},
dk9(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaL(0)===0)return d
x=D.k.ap(Math.min(g,h),0,d.gbY(0)-1)
w=D.k.ap(Math.min(i,j),0,d.gbw(0)-1)
v=D.k.ap(Math.max(g,h),0,d.gbY(0)-1)-x+1
u=D.k.ap(Math.max(i,j),0,d.gbw(0)-1)-w+1
if(e)t=f.gaL(0)===255
else t=!0
if(t){s=d.a.oe(0,x,w,v,u)
for(t=s.a;s.v();)t.eq(0,f)}else{r=f.gaL(0)/255
s=d.a.oe(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.v();){l=m.gaA(m)
k=!D.T.gae(t)?t[0]:0
m.saA(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaL(m)
m.saL(0,k*(1-(p?t[3]:255)))}}return d},
d1w(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.Z5(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Z5(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Z5(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Z5(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Z6(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Z6(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Z6(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Z6(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Z5(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Z6(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Z5(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Z6(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Z5(d,e,f){var x,w,v,u,t=$.pd()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qu()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Z6(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cQW(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b6c().au0(d))return new A.Qk()
x=new A.a1Y(A.cyt())
if(x.EG(d))return x
w=new A.b30()
w.f=A.dd(d,!1,n,0)
w.a=new A.alD(C.b([],y.b))
if(w.acG())return w
v=new A.axh()
if(v.EG(d))return v
u=new A.bq2()
if(u.Zt(A.dd(d,!1,n,0))!=null)return u
if(A.czj(d).c===943870035)return new A.bgv()
if(A.d1v(d))return new A.b_B()
if(A.cwQ(A.dd(d,!1,n,0)))return new A.X1(!1)
t=new A.bpQ()
s=A.dd(d,!1,n,0)
r=t.a=new A.awh(B.uO)
r.mX(0,s)
if(r.ar2())return t
q=new A.amA()
r=A.dd(d,!1,n,0)
q.a=r
r=A.cId(r)
q.b=r
if(r!=null)return q
p=new A.bgB()
if(p.kh(d)!=null)return p
o=new A.bfL(C.b([],y.T))
if(o.EG(d))return o
return n},
aPY(d){var x=A.cQW(d)
return x==null?null:x.lt(0,d,null)},
dmZ(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cBj==null){x=$.cBj=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cBj,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dky(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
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
r=A.it(d6,d6,B.aI,0,B.bS,s,d6,0,3,d6,B.aI,t,!1)
r.e=A.YZ(d8)
r.gtu().h(0,d7).sh3(0,d6)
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
e=n[D.i.ik(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.ik(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eY(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eY(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eY(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eY(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eY(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eY(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eY(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eY(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.ik(g,l)
b2=D.i.ik(g,a8)
b3=D.i.ik(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.ik(d,m)
b7=D.i.ik(d,a7)
b8=D.i.ik(d,a9)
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
if(a0!=null)a0.eY(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eY(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eY(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eY(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eY(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eY(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eY(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eY(d,g,c1,c2,c3)}++d}++g}break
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
b1=D.i.ik(g,l)
b2=D.i.ik(g,a8)
b3=D.i.ik(g,b0)
c8=D.i.ik(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.ik(d,m)
b7=D.i.ik(d,a7)
b8=D.i.ik(d,a9)
d1=D.i.ik(d,c6)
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
if(d0!=null)d0.eY(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eY(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eY(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eY(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eY(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eY(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eY(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eY(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cn("Unsupported color mode"))}return r},
daO(d,e,f,g,h,i){A.daL(i,d,e,f,g,h,!0,i)},
daP(d,e,f,g,h,i){A.daM(i,d,e,f,g,h,!0,i)},
daN(d,e,f,g,h,i){A.daK(i,d,e,f,g,h,!0,i)},
Th(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cf(f.a,f.d+x,w+v)}},
daL(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dd(d,!1,v,u),r=A.dd(d,!1,v,u),q=A.cA(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.Th(A.cA(s,v,1),q,A.cA(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Th(s,A.cA(q,v,x),r,1,!0)
A.Th(A.cA(s,v,1),q,A.cA(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
daM(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dd(d,!1,x,w),t=A.dd(k,!1,x,w),s=A.cA(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.Th(A.cA(u,x,1),s,A.cA(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.Th(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
daK(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dd(d,!1,s,r),o=A.dd(k,!1,s,r),n=A.cA(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.Th(A.cA(p,s,1),n,A.cA(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Th(p,A.cA(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cf(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
di8(d){var x="ifd0",w=A.D2(d,!1,!1)
if(!d.gtu().h(0,x).a.aE(0,274)||d.gtu().h(0,x).gh3(0)===1)return w
w.e=A.YZ(d.gtu())
w.gtu().h(0,x).sh3(0,null)
switch(d.gtu().h(0,x).gh3(0)){case 2:return A.aQ6(w)
case 3:return A.dkh(w,B.akR)
case 4:return A.aQ6(A.N5(w,180))
case 5:return A.aQ6(A.N5(w,90))
case 6:return A.N5(w,90)
case 7:return A.aQ6(A.N5(w,-90))
case 8:return A.N5(w,-90)}return w},
cQt(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goX()
if(d.gtu().h(0,"ifd0").a.aE(0,274)&&d.gtu().h(0,"ifd0").gh3(0)!==1)d=A.di8(d)
x=D.k.af(e*(d.gbw(0)/d.gbY(0)))
if(e<=0)e=D.k.af(x*(d.gbY(0)/d.gbw(0)))
w=x
if(e===d.gbY(0)&&x===d.gbw(0))return A.D2(d,!1,!1)
v=new Int32Array(e)
u=d.gbY(0)/e
for(t=0;t<e;++t)v[t]=D.k.F(t*u)
s=d.gj9().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.PO(n,x,!0,e)
l=q==null
if(!l)q.mE(m)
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
l=D.k.F(l.ge3(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lM(t,h,l)}}else for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dV(l,g,f)
m.ue(t,h,l==null?new A.fg():l)}}}q.toString
return q},
N5(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ag(a8,360)
a7.goX()
if(D.i.ag(a6,90)===0)switch(D.i.b6(a6,90)){case 1:return A.dgR(a7)
case 2:return A.dgP(a7)
case 3:return A.dgQ(a7)
default:return A.D2(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gbY(0)
t=a7.gbY(0)
s=a7.gbw(0)
r=a7.gbw(0)
q=0.5*a7.gbY(0)
p=0.5*a7.gbw(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gj9().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.Da()
if(h==null){g=D.k.F(s)
h=A.PO(a7,D.k.F(r),!0,g)}if(t)l=h
for(t=h.a,t=t.ga7(t);t.v();){f=t.gP(t)
e=f.gic(f)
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
g=a2<(g==null?0:g)}}if(g)h.ue(e,d,i.azj(a1,a2,B.aon))}}l.toString
return l},
dgR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj9(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=v==null
r=s?k:v.Da()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.PO(t,q==null?0:q,!0,o)}if(s)v=r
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
s=s==null?k:s.dV(m,n-l,k)
r.ue(l,m,s==null?new A.fg():s);++l}++m}}v.toString
return v},
dgP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj9(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.Da()
if(n==null)n=A.D2(t,!0,!0)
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
r=r==null?k:r.dV(p-l,s,k)
n.ue(l,m,r==null?new A.fg():r);++l}++m}}v.toString
return v},
dgQ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj9(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.Da()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.PO(t,p==null?0:p,!0,n)}if(s)v=q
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
p=p==null?k:p.dV(s,l,k)
q.ue(l,m,p==null?new A.fg():p);++l}++m}}v.toString
return v},
diz(a8,a9,b0,b1,b2){var x,w=a8.gic(a8)-a9,v=a8.gix(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gic(a8)+1-a9,s=a8.gix(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gic(a8)+1-a9,p=a8.gix(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gic(a8)-a9,m=a8.gix(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gic(a8)+0.5-a9,j=a8.gix(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gic(a8)+0.5-a9,g=a8.gix(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gic(a8)-a9,d=a8.gix(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gic(a8)+1-a9,a2=a8.gix(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gic(a8)+0.5-a9,a5=a8.gix(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cpS(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
do0(d){$.cDK().m(0,0,d)
return $.cVO()[0]},
cSn(d,e,f,g){return(D.i.ap(d,0,255)|D.i.ap(e,0,255)<<8|D.i.ap(f,0,255)<<16|D.i.ap(g,0,255)<<24)>>>0},
vL(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdv(),q=d.geI(),p=q==null?null:q.gdv()
if(p==null)p=d.gdv()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gjc():d.h(0,0)
e.m(0,0,A.aPR(C.kQ(d.h(0,0))?D.k.eE(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aPR(d.h(0,v),p,r))
else if(x===2){u=A.aPR(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aPR(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aPR(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
qr(d,e,f,g,h){var x,w,v=d.geI(),u=v==null?null:v.gdv()
if(u==null)u=d.gdv()
v=h==null
x=v?null:h.gdv()
f=x==null?f:x
if(f==null)f=d.gdv()
x=v?null:h.gA(h)
g=x==null?g:x
if(g==null)g=d.gA(d)
if(e==null)e=0
if(f===u&&g===d.gA(d)){if(v)return d.e8(0)
h.eq(0,d)
return h}switch(f.a){case 3:if(v)w=new A.z3(new Uint8Array(g))
else w=h
return A.vL(d,w,e)
case 0:return A.vL(d,v?new A.Ok(g,0):h,e)
case 1:return A.vL(d,v?new A.Om(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Oo(g,new Uint8Array(v))}else w=h
return A.vL(d,w,e)
case 4:if(v)w=new A.Ol(new Uint16Array(g))
else w=h
return A.vL(d,w,e)
case 5:if(v)w=new A.On(new Uint32Array(g))
else w=h
return A.vL(d,w,e)
case 6:if(v)w=new A.Oi(new Int8Array(g))
else w=h
return A.vL(d,w,e)
case 7:if(v)w=new A.Og(new Int16Array(g))
else w=h
return A.vL(d,w,e)
case 8:if(v)w=new A.Oh(new Int32Array(g))
else w=h
return A.vL(d,w,e)
case 9:if(v)w=new A.Od(new Uint16Array(g))
else w=h
return A.vL(d,w,e)
case 10:if(v)w=new A.Oe(new Float32Array(g))
else w=h
return A.vL(d,w,e)
case 11:if(v)w=new A.Of(new Float64Array(g))
else w=h
return A.vL(d,w,e)}},
k4(d){return 0.299*d.gaA(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cQk(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hp(d){var x,w,v,u=$.cDJ()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cVM()[0]
if(d===0)return x>>>16
if($.ir==null)A.jc()
w=$.cHB.dk()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d1X(x)},
d1X(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n5(t+(D.i.eC(1,x-1)-1)+(D.i.fS(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
jc(){var x,w,v,u,t=$.ir
if(t!=null)return t
x=new Uint32Array(65536)
$.ir=J.cwf(D.ct.gal(x),0,null)
t=new Uint16Array(512)
$.cHB.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d1Y(w)
t=$.ir
t.toString
return t},
d1Y(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[80]
A=a.updateHolder(c[77],A)
B=c[83]
A.b4w.prototype={
aIb(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.eC(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.bte.prototype={}
A.cmr.prototype={
beP(d,e,f,g){var x,w,v,u,t,s=null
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
if(D.i.ag(u*256+t,31)!==0)return!1
if((t>>>5&1)!==0){d.ad()
return!1}if(s!=null)e.lj(s)
x=new A.aqS(new Uint8Array(32768),B.lR)
new A.b5D(d,x).aXu()
s=J.dV(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ad()}if(s!=null)e.lj(s)
return!0}}
A.btf.prototype={}
A.cms.prototype={
aoH(d,e){var x=A.cyX(B.k4,32768)
this.aoJ(A.amZ(d,B.lR,null,null),x,e,!1,null)
return x.Uu()},
aoJ(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k4
x=(D.i.ap(15,0,15)-8<<4|8)>>>0
e.bc(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ag(w+u,31)!==0;)++v
e.bc(u)
t=d.c
s=A.dku(d)
d.c=t
u=f==null?6:f
A.d0d(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k4){e.bc(r)
e.bc(q)
e.bc(p)
e.bc(u)}else{e.bc(u)
e.bc(p)
e.bc(q)
e.bc(r)}}}
A.TN.prototype={
J(){return"_DeflateFlushMode."+this.b}}
A.aXe.prototype={
aOj(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aR7(d)
if(x==null)return!1
$.wv.b=x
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
t.bN=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cVw()
u=t.R8
u.a=w
u.c=$.cVv()
u=t.RG
u.a=v
u.c=$.cVu()
t.am=t.ao=0
t.ab=8
t.aes()
t.ay=2*t.Q
D.dx.it(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aOi(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.WV()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.vg&&t.c!==666
else s=w}else s=w
if(s){switch($.wv.dk().e){case 0:v=t.aOm(d)
break
case 1:v=t.aOk(d)
break
case 2:v=t.aOl(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c4z){t.kB(2,3)
t.CU(256,B.rB)
t.am6()
s=t.ab
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kB(2,3)
t.CU(256,B.rB)
t.am6()}t.ab=7}else{t.ajG(0,0,!1)
if(d===B.c4A){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.WV()}}if(d!==B.of)return 0
return 1},
aes(){var x=this,w=x.p1
w===$&&C.a()
D.dx.it(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dx.it(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dx.it(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a6=x.bA=x.C=0},
Zb(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cGu(d,v[t+1],v[t],r))++t
if(A.cGu(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
ahH(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aKp(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.ahH(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.ahH(x,u)
v.RG.Wa(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.zj[w]*2+1]!==0)break}u=v.bA
u===$&&C.a()
v.bA=u+(3*(w+1)+5+5+4)
return w},
b5A(d,e,f){var x,w,v,u=this
u.kB(d-257,5)
x=e-1
u.kB(x,5)
u.kB(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kB(v[B.zj[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.aif(v,d-1)
v=u.p2
v===$&&C.a()
u.aif(v,x)},
aif(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kB(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kB(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kB(q[32]&65535,q[33]&65535)
n.kB(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kB(q[34]&65535,q[35]&65535)
n.kB(t-3,3)}else{q===$&&C.a()
n.kB(q[36]&65535,q[37]&65535)
n.kB(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b2E(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dW(x,w,w+f,d,e)
v.x=v.x+f},
pt(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
CU(d,e){var x=d*2
this.kB(e[x]&65535,e[x+1]&65535)},
kB(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.eC(d,v)&65535)>>>0
w.pt(v)
w.pt(A.qq(v,8))
w.ao=A.qq(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.eC(d,v)&65535)>>>0
w.am=v+e}},
HY(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bN
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qq(d,8)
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
r[x]=w+1}else{r=s.a6
r===$&&C.a()
s.a6=r+1
r=s.p1
r===$&&C.a()
x=(B.PJ[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cNH(d-1)*2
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
u+=w[t*2]*(5+B.rw[t])}u=A.qq(u,3)
w=s.a6
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
aar(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.CU(u,d)
else{t=B.PJ[u]
r.CU(t+256+1,d)
s=B.Ms[t]
if(s!==0)r.kB(u-B.aHX[t],s);--v
t=A.cNH(v)
r.CU(t,e)
s=B.rw[t]
if(s!==0)r.kB(v-B.b6j[t],s)}}while(x<r.y2)}r.CU(256,d)
r.ab=d[513]},
aAo(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qq(u,2)?0:1},
am6(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pt(w)
x.pt(A.qq(w,8))
x.am=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pt(w)
x.ao=A.qq(x.ao,8)
x.am=x.am-8}},
a9b(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pt(w)
x.pt(A.qq(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pt(w)}x.am=x.ao=0},
ww(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.aAo()
s.p4.Wa(s)
s.R8.Wa(s)
v=s.aKp()
w=s.bA
w===$&&C.a()
u=A.qq(w+3+7,3)
w=s.C
w===$&&C.a()
t=A.qq(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.ajG(x,r,d)
else if(t===u){s.kB(2+(d?1:0),3)
s.aar(B.rB,B.Q8)}else{s.kB(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b5A(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.aar(x,r)}s.aes()
if(d)s.a9b()
s.fr=s.id
s.WV()},
aOm(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.vg;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.Xl()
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
s.ww(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.ww(!1)}r=d===B.of
s.ww(r)
return r?3:1},
ajG(d,e,f){var x,w=this
w.kB(f?1:0,3)
w.a9b()
w.ab=8
w.pt(e)
w.pt(A.qq(e,8))
x=(~e>>>0)+65536&65535
w.pt(x)
w.pt(A.qq(x,8))
x=w.ax
x===$&&C.a()
w.b2E(x,d,e)},
Xl(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.T.dW(w,0,x,w,x)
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
r=n.b35(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.eC(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aOk(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.vg,w=$.wv.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.Xl()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.eC(u,t)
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
if(u!==2)m.fx=m.af4(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.HY(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wv.b
if(s===$.wv)C.aA(C.ans(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.eC(s,r)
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
r=D.i.eC(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.HY(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.ww(!1)}x=d===B.of
m.ww(x)
return x?3:1},
aOl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.vg,w=$.wv.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.Xl()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.eC(u,t)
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
if(v!==0){s=$.wv.b
if(s===$.wv)C.aA(C.ans(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.af4(v)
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
n=l.HY(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.eC(s,r)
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
if(n)l.ww(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.HY(0,u[t-1]&255))l.ww(!1)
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
l.HY(0,x[w-1]&255)
l.go=0}x=d===B.of
l.ww(x)
return x?3:1},
af4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wv.dk().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wv.dk().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wv.dk().a)i=i>>>2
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
b35(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iI(f)
u=v.gA(0)
if(u===0)return 0
t=v.h6()
s=t.length
if(u>s)u=s
D.T.hn(d,e,e+u,t)
r.e+=u
r.d=A.yG(t,r.d)
return u},
WV(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.aub(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aR7(d){switch(d){case 0:return new A.tD(0,0,0,0,0)
case 1:return new A.tD(4,4,8,4,1)
case 2:return new A.tD(4,5,16,8,1)
case 3:return new A.tD(4,6,32,32,1)
case 4:return new A.tD(4,4,16,16,2)
case 5:return new A.tD(8,16,32,32,2)
case 6:return new A.tD(8,16,128,128,2)
case 7:return new A.tD(8,32,128,256,2)
case 8:return new A.tD(32,128,258,1024,2)
case 9:return new A.tD(32,258,258,4096,2)}return null}}
A.tD.prototype={}
A.bQE.prototype={
aQR(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
Wa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=D.i.b6(n,2);q>=1;--q)d.Zb(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.Zb(g,1)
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
d.Zb(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aQR(d)
A.dbG(g,p,d.rx)}}
A.cha.prototype={}
A.b5D.prototype={
gt0(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aXu(){var x,w,v=this
v.e=v.d=0
if(v.gt0()==null)return
while(!0){x=v.gt0()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b1d())return}},
b1d(){var x,w,v,u=this,t=u.gt0()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pu(3)
switch(D.i.Y(v,1)){case 0:if(u.b1w()===-1)return!1
break
case 1:if(u.ab2($.cTx(),$.cTw())===-1)return!1
break
case 2:if(u.b1j()===-1)return!1
break
default:return!1}return(v&1)===0},
pu(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.gt0()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.gt0()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eC(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ei(1,d)
t.d=D.i.ik(w,d)
t.e=x-d
return(w&u-1)>>>0},
Zr(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.gt0()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.gt0()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eC(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eC(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ik(v,s)
r.e=w-s
return t&65535},
b1w(){var x,w,v=this
v.e=v.d=0
x=v.pu(16)
w=v.pu(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gt0().gA(0))return-1
v.c.bqm(v.gt0().iI(x))
return 0},
b1j(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pu(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pu(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pu(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pu(3)
if(t===-1)return-1
v[B.zj[u]]=t}s=A.amj(v)
r=m+x
q=new Uint8Array(r)
p=J.dV(D.T.gal(q),0,m)
o=J.dV(D.T.gal(q),m,x)
if(n.aNz(r,s,q)===-1)return-1
return n.ab2(A.amj(p),A.amj(o))},
ab2(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.Zr(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bc(w&255)
continue}v=w-257
u=B.biz[v]+p.pu(B.bkJ[v])
t=p.Zr(e)
if(t<0||t>29)return-1
s=B.biL[t]+p.pu(B.rw[t])
for(r=-s;u>s;){x.lj(x.iz(r))
u-=s}if(u===s)x.lj(x.iz(r))
else x.lj(x.a7d(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gt0()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.ap(r,0,q)}return 0},
aNz(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.Zr(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pu(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pu(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pu(7)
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
A.btd.prototype={
Ac(d){var x=A.cyX(B.lR,32768)
B.ado.beP(A.amZ(d,B.k4,null,null),x,!1,!1)
return x.Uu()}}
A.azv.prototype={
aoE(d,e,f){var x=A.cyX(B.k4,32768)
B.we.aoJ(A.amZ(d,B.lR,null,null),x,e,!1,null)
return x.Uu()},
r_(d){return this.aoE(d,null,15)}}
A.afZ.prototype={
J(){return"ByteOrder."+this.b}}
A.b5J.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aC6(d,e){var x=this.b
if(x==null)return A.amZ(C.b([],y.t),B.lR,null,null)
return A.amZ(x,this.a,d,e)},
cs(){var x=this.b
x.toString
return x[this.c++]},
h6(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gA(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dV(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b5K.prototype={
ad(){var x=this,w=x.cs(),v=x.cs(),u=x.cs(),t=x.cs()
if(x.a===B.k4)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iI(d){var x=this,w=x.aC6(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.aqS.prototype={
Uu(){return J.dV(D.T.gal(this.c),this.c.byteOffset,this.b)},
bc(d){var x,w,v=this
if(v.b===v.c.length)v.b0B()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
aub(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.YR(w-u)
D.T.hn(v,x,w,d)
t.b+=e},
lj(d){return this.aub(d,null)},
bqm(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.YR(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dW(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a7d(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dV(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iz(d){return this.a7d(d,null)},
YR(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hn(u,0,v,w)
this.c=u},
b0B(){return this.YR(null)},
gA(d){return this.b}}
A.bdB.prototype={}
A.aUk.prototype={
J(){return"Channel."+this.b}}
A.iE.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gP(d){return this.b.h(0,this.a)}}
A.Od.prototype={
e8(d){return new A.Od(new Uint16Array(C.cD(this.a)))},
gdv(){return B.he},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hp(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){return this.gaA(0)},
gaA(d){var x,w=this.a
if(!D.dx.gae(w)){w=w[0]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gaL(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dx.gae(v)){w=A.hp(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=A.hp(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=A.hp(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=A.hp(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Oe.prototype={
e8(d){return new A.Oe(new Float32Array(C.cD(this.a)))},
gdv(){return B.hU},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge3(d){var x=this.a
return!D.hm.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hm.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hm.gae(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Of.prototype={
e8(d){return new A.Of(new Float64Array(C.cD(this.a)))},
gdv(){return B.iX},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge3(d){var x=this.a
return!D.hn.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hn.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hn.gae(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Og.prototype={
e8(d){return new A.Og(new Int16Array(C.cD(this.a)))},
gdv(){return B.iZ},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){var x=this.a
return!D.ju.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ju.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ju.gae(v)){w=D.k.F(w)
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
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Oh.prototype={
e8(d){return new A.Oh(new Int32Array(C.cD(this.a)))},
gdv(){return B.j_},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){var x=this.a
return!D.de.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.de.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.de.gae(v)){C.c8(w)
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
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Oi.prototype={
e8(d){return new A.Oi(new Int8Array(C.cD(this.a)))},
gdv(){return B.iY},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jv.gae(v)){w=D.k.F(w)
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
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Ok.prototype={
e8(d){var x=this.b
x===$&&C.a()
return new A.Ok(this.a,x)},
gdv(){return B.eP},
geI(){return null},
Ca(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fS(x,7-d)&1}else x=0
return x},
Gq(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eC(1,d))>>>0:(x&~(D.i.eC(1,d)&255))>>>0},
h(d,e){return this.Ca(e)},
m(d,e,f){return this.Gq(e,f)},
ge3(d){return this.Ca(0)},
gaA(d){return this.Ca(0)},
gaM(){return this.Ca(1)},
gaN(d){return this.Ca(2)},
gaL(d){return this.Ca(3)},
gjc(){return A.k4(this)},
eq(d,e){this.hK(e.gaA(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.Gq(0,d)
x.Gq(1,e)
x.Gq(2,f)
x.Gq(3,g)},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1,
gA(d){return this.a}}
A.Ol.prototype={
e8(d){return new A.Ol(new Uint16Array(C.cD(this.a)))},
gdv(){return B.cS},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){var x=this.a
return!D.dx.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.dx.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dx.gae(v)){w=D.k.F(w)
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
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Om.prototype={
e8(d){var x=this.b
x===$&&C.a()
return new A.Om(this.a,x)},
gdv(){return B.fd},
geI(){return null},
Cb(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fS(x,6-(d<<1>>>0))&3}else x=0
return x},
Gr(d,e){var x,w,v
if(d>=this.a)return
x=B.aWv[d]
w=D.k.F(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eC(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.Cb(e)},
m(d,e,f){return this.Gr(e,f)},
ge3(d){return this.Cb(0)},
gaA(d){return this.Cb(0)},
gaM(){return this.Cb(1)},
gaN(d){return this.Cb(2)},
gaL(d){return this.Cb(3)},
gjc(){return A.k4(this)},
eq(d,e){this.hK(e.gaA(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.Gr(0,d)
x.Gr(1,e)
x.Gr(2,f)
x.Gr(3,g)},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1,
gA(d){return this.a}}
A.On.prototype={
e8(d){return new A.On(new Uint32Array(C.cD(this.a)))},
gdv(){return B.hV},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){var x=this.a
return!D.ct.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ct.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjc(){return A.k4(this)},
eq(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ct.gae(v)){w=D.k.F(w)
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
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.Oo.prototype={
e8(d){return new A.Oo(this.a,new Uint8Array(C.cD(this.b)))},
gdv(){return B.fe},
geI(){return null},
Cr(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fS(x[0],4-(d<<2>>>0))&15:D.i.fS(x[1],4-((d&1)<<2))&15}return x},
HR(d,e){var x,w,v,u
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
h(d,e){return this.Cr(e)},
m(d,e,f){return this.HR(e,f)},
ge3(d){return this.Cr(0)},
gaA(d){return this.Cr(0)},
gaM(){return this.Cr(1)},
gaN(d){return this.Cr(2)},
gaL(d){return this.Cr(3)},
gjc(){return A.k4(this)},
eq(d,e){this.hK(e.gaA(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.HR(0,d)
x.HR(1,e)
x.HR(2,f)
x.HR(3,g)},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1,
gA(d){return this.a}}
A.z3.prototype={
aI1(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
e8(d){return new A.z3(new Uint8Array(C.cD(this.a)))},
gdv(){return B.aI},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge3(d){var x=this.a
return!D.T.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.T.gae(x)?x[0]:0},
saA(d,e){var x,w=this.a
if(!D.T.gae(w)){x=D.k.F(e)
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
ghV(){var x=this.a
return(!D.T.gae(x)?x[0]:0)/255},
ghI(){return this.gaM()/255},
ghR(){return this.gaN(0)/255},
gi0(){return this.gaL(0)/255},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
ga7(d){return new A.iE(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
$iem:1}
A.agR.prototype={}
A.GI.prototype={}
A.nm.prototype={
J(){return"Format."+this.b}}
A.afH.prototype={
J(){return"BlendMode."+this.b}}
A.Pd.prototype={
Ls(d){var x=$.cw5()
if(!x.aE(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dj(x,x.r,x.e,C.F(x).i("dj<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Ls(o)+"\n"):r+("\t"+j.Ls(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aE(0,m))q.m(0,m,new A.qO(C.O(v,u),new A.uq(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dj(m,m.r,m.e,C.F(m).i("dj<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Ls(k)+"\n"):r+("\t"+j.Ls(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jl(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kf(19789)
a4.kf(42)
a4.iw(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qO(C.O(y.p,y.r),new A.uq(C.O(y.N,y.P))))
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
n.m(0,34665,new A.wU(m))}else n.a.R(0,34665)
if(o.aE(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.wU(m))}else n.a.R(0,40965)
if(o.aE(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.wU(m))}else n.a.R(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d_(n,n.r,n.e,C.F(n).i("d_<2>"));n.v();){m=n.d
l=B.jh[m.gfi(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.dj(o,o.r,o.e,C.F(o).i("dj<1>"));n.v();){m=n.d
if(!o.aE(0,m))o.m(0,m,new A.qO(C.O(v,r),new A.uq(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d_(k,k.r,k.e,C.F(k).i("d_<2>"));m.v();){k=m.d
l=B.jh[k.gfi(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("c4<1>"),o=i-1,t=t.i("cy<2>"),h=0;h<i;++h){g=new C.c4(x,s).dH(0,h)
f=new C.cy(x,t).dH(0,h)
n=f.b.a
if(n.aE(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.uc(k)}if(n.aE(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.uc(k)}if(n.aE(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.uc(k)}m=u.h(0,g)
m.toString
d.alk(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iw(0)
else{m=u.h(0,new C.c4(x,s).dH(0,h+1))
m.toString
a4.iw(m)}d.alm(a4,f)
for(m=new C.dj(n,n.r,n.e,C.F(n).i("dj<1>"));m.v();){k=m.d
if(!n.aE(0,k))n.m(0,k,new A.qO(C.O(v,r),new A.uq(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.alk(a4,e,k+2+12*e.a.a)
d.alm(a4,e)}}a4.b=a2},
alk(d,e,f){var x,w,v,u,t,s,r=e.a
d.kf(r.a)
for(r=new C.dj(r,r.r,r.e,C.F(r).i("dj<1>"));r.v();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfi(w)===B.i_?B.dr:w.gfi(w)
t=v&&w.gfi(w)===B.i_?1:w.gA(w)
d.kf(x)
d.kf(u.a)
d.iw(t)
s=B.jh[w.gfi(w).a]*w.gA(w)
if(s<=4){w.jl(0,d)
for(;s<4;){d.bc(0);++s}}else{d.iw(f)
f+=s}}return f},
alm(d,e){var x,w
for(x=e.a,x=new C.d_(x,x.r,x.e,C.F(x).i("d_<2>"));x.v();){w=x.d
if(B.jh[w.gfi(w).a]*w.gA(w)>4)w.jl(0,d)}},
mX(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.au()
if(w===18761){a5.e=!1
if(a5.au()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.au()!==42){a5.e=a3
return!1}}else return!1
v=a5.ad()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qO(C.O(s,r),new A.uq(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.agO(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a2)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ad()
if(e===v)break}for(u=new C.d_(u,u.r,u.e,C.F(u).i("d_<2>"));u.v();){o=u.d
for(m=J.b9(B.zN.gen(B.zN)),f=o.a,d=o.b.a;m.v();){a0=m.gP(m)
if(f.aE(0,a0)){a5.d=x+o.h(0,a0).F(0)
l=new A.qO(C.O(s,r),new A.uq(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.agO(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a2)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zN.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
agO(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.ad(),q=new A.aDi(t,null)
if(s>13)return q
x=B.Qf[s]
w=r*B.jh[s]
v=d.d
if((w>4?d.d=d.ad()+e:v)+w>d.c)return q
u=d.iI(w)
switch(x.a){case 0:break
case 6:q.b=new A.D1(new Int8Array(C.cD(J.cwi(D.T.gal(u.h6()),0,r))))
break
case 1:q.b=new A.zH(new Uint8Array(C.cD(u.iI(r).h6())))
break
case 7:q.b=new A.PM(new Uint8Array(C.cD(u.iI(r).h6())))
break
case 2:q.b=new A.In(r===0?"":u.iJ(r-1))
break
case 3:q.b=A.cIo(u,r)
break
case 4:q.b=A.cIj(u,r)
break
case 5:q.b=A.cIk(u,r)
break
case 10:q.b=A.cIm(u,r)
break
case 8:q.b=A.cIn(u,r)
break
case 9:q.b=A.cIl(u,r)
break
case 11:q.b=A.cIp(u,r)
break
case 12:q.b=A.cIi(u,r)
break}d.d=v+4
return q}}
A.aDi.prototype={}
A.akh.prototype={}
A.uq.prototype={
aIc(d){d.a.aZ(0,new A.b4L(this))},
gae(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d_(w,w.r,w.e,C.F(w).i("d_<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.gae(0)))return!1}return!0},
aE(d,e){return this.a.aE(0,e)},
h(d,e){var x=this.a
if(!x.aE(0,e))x.m(0,e,new A.qO(C.O(y.p,y.r),new A.uq(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qO.prototype={
bcw(d){d.a.aZ(0,new A.b4M(this))
d.b.a.aZ(0,new A.b4N(this))},
aE(d,e){return this.a.aE(0,e)},
h(d,e){if(typeof e=="string")e=B.Zq.h(0,e)
if(C.kQ(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Zq.h(0,e)
if(!C.kQ(e))return
if(f instanceof A.kB)this.a.m(0,e,f)
else{x=$.cw5().h(0,e)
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
J(){return"IfdValueType."+this.b}}
A.kB.prototype={
iK(d,e){return 0},
F(d){return this.iK(0,0)},
rz(d){return 0},
rw(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kB&&x.gfi(x)===e.gfi(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
uc(d){}}
A.zH.prototype={
e8(d){return new A.zH(new Uint8Array(C.cD(this.a)))},
gfi(d){return B.Ig},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zH){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e]},
F(d){return this.iK(0,0)},
uc(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rw(){return this.a},
jl(d,e){e.lj(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.In.prototype={
e8(d){return new A.In(this.a)},
gfi(d){return B.ch},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.In){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rw(){return new Uint8Array(C.cD(new C.bQ(this.a)))},
jl(d,e){e.lj(new C.bQ(this.a))
e.bc(0)},
j(d){return this.a}}
A.Is.prototype={
aIh(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
e8(d){return new A.Is(new Uint16Array(C.cD(this.a)))},
gfi(d){return B.bZ},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Is){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e]},
F(d){return this.iK(0,0)},
uc(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rw(){return J.io(D.dx.gal(this.a))},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kf(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.wU.prototype={
aIe(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ad()
w&2&&C.I(x)
x[v]=u}},
e8(d){return new A.wU(new Uint32Array(C.cD(this.a)))},
gfi(d){return B.dr},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.wU){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e]},
F(d){return this.iK(0,0)},
uc(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rw(){return J.io(D.ct.gal(this.a))},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iw(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Io.prototype={
e8(d){return new A.Io(C.fU(this.a,!0,y.i))},
gfi(d){return B.ez},
gA(d){return this.a.length},
iK(d,e){return this.a[e].F(0)},
F(d){return this.iK(0,0)},
rz(d){return this.a[0].rz(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Io){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jl(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
e.iw(u.a)
e.iw(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.D1.prototype={
e8(d){return new A.D1(new Int8Array(C.cD(this.a)))},
gfi(d){return B.Ik},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.D1){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e]},
F(d){return this.iK(0,0)},
uc(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rw(){return J.io(D.jv.gal(this.a))},
jl(d,e){e.lj(J.dV(D.jv.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Ir.prototype={
aIg(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.pd()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qu()[0]
w&2&&C.I(x)
x[v]=u}},
e8(d){return new A.Ir(new Int16Array(C.cD(this.a)))},
gfi(d){return B.Il},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ir){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e]},
F(d){return this.iK(0,0)},
uc(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rw(){return J.io(D.ju.gal(this.a))},
jl(d,e){var x,w=new Int16Array(1),v=J.cEL(D.ju.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kf(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Ip.prototype={
aIf(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ad()
t=$.im()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lZ()[0]
w&2&&C.I(x)
x[v]=u}},
e8(d){return new A.Ip(new Int32Array(C.cD(this.a)))},
gfi(d){return B.Im},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ip){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e]},
F(d){return this.iK(0,0)},
uc(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rw(){return J.io(D.de.gal(this.a))},
jl(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aQI()
v.$flags&2&&C.I(v)
v[0]=w
e.iw($.cvV()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iq.prototype={
e8(d){return new A.Iq(C.fU(this.a,!0,y.i))},
gfi(d){return B.Ih},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Iq){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iK(d,e){return this.a[e].F(0)},
F(d){return this.iK(0,0)},
rz(d){return this.a[0].rz(0)},
jl(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t=$.aQI()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cvV()
e.iw(s[0])
t[0]=u.b
e.iw(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.PL.prototype={
aIi(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ad()
t=$.im()
t.$flags&2&&C.I(t)
t[0]=u
u=$.FT()[0]
w&2&&C.I(x)
x[v]=u}},
e8(d){return new A.PL(new Float32Array(C.cD(this.a)))},
gfi(d){return B.Ii},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PL){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rw(){return J.io(D.hm.gal(this.a))},
rz(d){return this.a[0]},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bqj(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PK.prototype={
aId(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Ty()
w&2&&C.I(x)
x[v]=u}},
e8(d){return new A.PK(new Float64Array(C.cD(this.a)))},
gfi(d){return B.Ij},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PK){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rz(d){return this.a[0]},
rw(){return J.io(D.hn.gal(this.a))},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bqk(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PM.prototype={
e8(d){return new A.PM(new Uint8Array(C.cD(this.a)))},
gfi(d){return B.i_},
gA(d){return this.a.length},
rw(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PM){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jl(d,e){e.lj(this.a)},
j(d){return"<data>"}}
A.mG.prototype={
J(){return"BmpCompression."+this.b}}
A.aT4.prototype={}
A.Gl.prototype={
a8k(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vR||x===B.vS}else x=!0
if(x){x=q.as=d.ad()
w=A.cpS(x)
q.CW=w
v=D.i.fS(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ad()
u=A.cpS(w)
q.cy=u
t=D.i.fS(w,u)
q.db=x?255/t:0
w=q.ax=d.ad()
u=A.cpS(w)
q.dx=u
s=D.i.fS(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vS){o=q.ay=d.ad()
x=A.cpS(o)
q.fr=x
r=D.i.fS(o,x)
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
if(q.f<=8)q.bnQ(d)},
gJz(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbw(d){return Math.abs(this.c)},
bnQ(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ei(1,s.f)
s.ch=new A.uO(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.LS(x,u,v,w,t)}},
beO(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cs()
for(v=7;v>=0;--v)e.$4(D.i.n5(w,v)&1,0,0,0)
return}else if(x===2){w=d.cs()
for(v=6;v>=0;v-=2)e.$4(D.i.n5(w,v)&2,0,0,0)}else if(x===4){w=d.cs()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cs(),0,0,0)
return}}x=o.r
if(x===B.vR&&o.f===32){u=d.ad()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJz())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.E0){q=d.cs()
r=d.cs()
s=d.cs()
p=d.cs()
return e.$4(s,r,q,o.gJz()?255:p)}else if(t===24){q=d.cs()
r=d.cs()
return e.$4(d.cs(),r,q,255)}else if(t===16){u=d.au()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJz())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fS((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cn("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gbY(d){return this.b}}
A.X1.prototype={
kh(d){var x,w=null
if(!A.cwQ(A.dd(d,!1,w,0)))return w
x=A.dd(d,!1,w,0)
this.a=x
return this.b=A.cZ8(x,w)},
jy(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nq(f,f,f,f,0,B.bS,0,0)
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
t=s}if(x)r=B.aI
else if(v===1)r=B.eP
else{if(v===2)s=B.fd
else if(v===4)s=B.fe
else s=B.aI
r=s}q=x?f:e.ch
p=A.it(f,f,r,0,B.bS,e.gbw(e),f,0,t,q,B.aI,w,!1)
for(o=p.gbw(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iz(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dV(0,m,f)
if(h==null)h=new A.fg()
for(;n.a<i;)e.beO(k,new A.aT3(n,g,i,e,h))}return p},
lt(d,e,f){if(this.kh(e)==null)return null
return this.jy(0)},
fZ(d,e){return this.lt(0,e,null)}}
A.aXo.prototype={}
A.aWX.prototype={}
A.aX0.prototype={}
A.akp.prototype={}
A.an1.prototype={
K6(){return this.w},
qn(d,e,f,g,h){throw C.t(A.cn("B44 compression not yet supported."))},
Ft(d,e,f){return this.qn(d,e,f,null,null)},
j(d){return C.A(this.r)+" "+this.x}}
A.Ph.prototype={
J(){return"ExrChannelType."+this.b}}
A.Hv.prototype={
J(){return"ExrChannelName."+this.b}}
A.akq.prototype={
gbeB(){var x=this.c
x===$&&C.a()
return x},
aI5(d){var x=this,w=d.KF()
x.a=w
if(w.length===0)return
x.c=B.b9i[d.ad()]
d.cs()
d.d+=3
x.f=d.ad()
x.r=d.ad()
w=x.a
if(w==="R"){x.w=!0
x.b=B.akn}else if(w==="G"){x.w=!0
x.b=B.ako}else if(w==="B"){x.w=!0
x.b=B.akp}else if(w==="A"){x.w=!0
x.b=B.akq}else{x.w=!1
x.b=B.akr}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cn("EXR Invalid pixel type: "+x.gbeB().j(0)))}}}
A.uf.prototype={
J(){return"ExrCompressorType."+this.b}}
A.b_A.prototype={
qn(d,e,f,g,h){throw C.t(A.cn("Unsupported compression type"))},
Ft(d,e,f){return this.qn(d,e,f,null,null)}}
A.b5M.prototype={}
A.akr.prototype={}
A.aks.prototype={
a8m(d){var x,w,v,u,t=this,s=A.dd(d,!1,null,0)
if(s.ad()!==20000630)throw C.t(A.cn("File is not an OpenEXR image file."))
x=t.d=s.cs()
if(x!==2)throw C.t(A.cn("Cannot read version "+x+" image files."))
x=t.e=s.ql()
if((x&4294967289)>>>0!==0)throw C.t(A.cn("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cIH(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cIH(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cn("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a2)(x),++u)x[u].bnP(s)
t.b3e(s)},
b3e(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b3o(u,d)
else t.b3m(u,d)}},
b3o(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
if(x)if(u.ad()!==s)throw C.t(A.cn("Invalid Image Data"))
k=u.ad()
j=u.ad()
u.ad()
u.ad()
i=u.iz(u.ad())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qn(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mO(h,0,f,0,!1)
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
a8=$.ir
a9=(a8!=null?a8:A.jc())[h]
break
case 2:a9=e.au()
break
case 0:a9=e.ad()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dV(a6,g,b2)
if(b0==null)b0=new A.fg()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eY(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b3m(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cA(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ad()!==3.141592653589793)throw C.t(A.cn("Invalid Image Data"))
n=t.ad()
m=$.im()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lZ()
m[0]=t.ad()
l=t.iz(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.Ft(l,0,p)
m=n.length
k=new A.mO(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.ir
a1=(m!=null?m:A.jc())[n]
break
case 2:a1=k.au()
break
case 0:a1=k.ad()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dV(a0,p,a4)
if(a2==null)a2=new A.fg()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eY(a0,p,a1,0,0)}}}++h;++p}}},
gbY(d){return this.a},
gbw(d){return this.b}}
A.Z4.prototype={
aI6(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.he;!0;){t=a6.KF()
if(t.length===0)break
a6.KF()
s=a6.ad()
r=a6.iz(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.akp(s))
switch(t){case"channels":for(;!0;){q=new A.akq()
q.aI5(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xB)u=B.he
else u=p===B.xC?B.hU:B.hV}else{o=q.c
o===$&&C.a()
if(o===B.xB){o=a1.w
n=a1.x
a3.m(0,p,new A.PR(new Uint16Array(o*n),o,n,1))}else if(o===B.xC){o=a1.w
n=a1.x
a3.m(0,p,new A.PS(new Float32Array(o*n),o,n,1))}else if(o===B.GQ){o=a1.w
n=a1.x
a3.m(0,p,new A.PW(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ad()
n=$.im()
n.$flags&2&&C.I(n)
n[0]=o
o=$.FT()
p[0]=o[0]
p=a1.at
n[0]=r.ad()
m=o[0]
p.$flags&2&&C.I(p)
p[1]=m
m=a1.at
n[0]=r.ad()
p=o[0]
m.$flags&2&&C.I(m)
m[2]=p
p=a1.at
n[0]=r.ad()
m=o[0]
p.$flags&2&&C.I(p)
p[3]=m
m=a1.at
n[0]=r.ad()
p=o[0]
m.$flags&2&&C.I(m)
m[4]=p
p=a1.at
n[0]=r.ad()
m=o[0]
p.$flags&2&&C.I(p)
p[5]=m
m=a1.at
n[0]=r.ad()
p=o[0]
m.$flags&2&&C.I(m)
m[6]=p
p=a1.at
n[0]=r.ad()
o=o[0]
p.$flags&2&&C.I(p)
p[7]=o
break
case"compression":a1.ax=B.bcH[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ad()
o=$.im()
o.$flags&2&&C.I(o)
o[0]=p
p=$.lZ()
n=p[0]
o[0]=r.ad()
m=p[0]
o[0]=r.ad()
l=p[0]
o[0]=r.ad()
p=a1.r=C.b([n,m,l,p[0]],w)
a1.w=p[2]-p[0]+1
a1.x=p[3]-p[1]+1
break
case"displayWindow":p=r.ad()
o=$.im()
o.$flags&2&&C.I(o)
o[0]=p
$.lZ()
o[0]=r.ad()
o[0]=r.ad()
o[0]=r.ad()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ad()
o=$.im()
o.$flags&2&&C.I(o)
o[0]=p
$.FT()
break
case"screenWindowCenter":p=r.ad()
o=$.im()
o.$flags&2&&C.I(o)
o[0]=p
$.FT()
o[0]=r.ad()
break
case"screenWindowWidth":p=r.ad()
o=$.im()
o.$flags&2&&C.I(o)
o[0]=p
$.FT()
break
case"tiles":a1.dx=r.ad()
a1.dy=r.ad()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.KF()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cn("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.it(a2,a2,u,0,B.bS,a1.x,a2,0,a1.d,a2,B.aI,x,!1)
for(x=new C.dj(a3,a3.r,a3.e,a3.$ti.i("dj<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aAt(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aLx(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aLy(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a9A(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a9A(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aLu()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cH8(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.zV(v*w,new A.b_C(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fQ(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ag(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cH8(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.K6()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ag(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fQ(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aLx(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nj(w):u.ME(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Nj(v):u.ME(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
aLy(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nj(w):u.ME(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Nj(v):u.ME(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
Nj(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
ME(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aLu(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a9A(d,e,f,g,h){var x,w,v,u,t,s,r=J.ke(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ei(1,v)
t=D.i.fQ(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fQ(s+g-1,g)}return r}}
A.an2.prototype={
bnP(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a4u()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a4u()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b5N.prototype={
aIn(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.ke(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aHB()
u.y=s
w=u.w
w.toString
v=D.i.b6(w*u.x,2)
u.z=new Uint16Array(v)},
K6(){return this.x},
qn(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.i.fQ(a5,v)
m=D.i.fQ(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fQ(a6,u)
m=D.i.fQ(w,u)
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
if(j>=8192)throw C.t(A.cn("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iI(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b4s(i,d)
A.d1s(a4,a4.ad(),a3.z,r)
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
A.d1w(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aJZ(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.r6(!1,v*a3.x+73728)}v.a=0
for(;a6<=w;++a6)for(q=0;q<s;++q){v=a3.y
v===$&&C.a()
o=v[q]
v=o.e
v===$&&C.a()
if(D.i.ag(a6,v)!==0)continue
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
v.kf(u[l])}}v=a3.r
return J.dV(D.T.gal(v.c),0,v.a)},
Ft(d,e,f){return this.qn(d,e,f,null,null)},
aJZ(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b4s(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aHB.prototype={}
A.b5O.prototype={
K6(){return this.x},
qn(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iK.Ac(a0.h6()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.r6(!1,f.x*d)}d.a=0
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
if(D.i.ag(a2,s)!==0)continue
s=n.f
s===$&&C.a()
m=D.i.fQ(a1,s)
l=D.i.fQ(u,s)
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
for(g=0;g<4;++g)f.y.bc(v[g])}break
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
for(g=0;g<2;++g)f.y.bc(v[g])}break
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
for(g=0;g<4;++g)f.y.bc(v[g])}break}}d=f.y
return J.dV(D.T.gal(d.c),0,d.a)},
Ft(d,e,f){return this.qn(d,e,f,null,null)}}
A.b5P.prototype={
K6(){return 1},
qn(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.r6(!1,(h-d.d)*2)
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
u=$.pe()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qv()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bc(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bc(J.K(d.a,d.d++))}q=J.dV(D.T.gal(g.c),0,g.a)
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
Ft(d,e,f){return this.qn(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.an3.prototype={
K6(){return this.x},
qn(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iK.Ac(d.h6())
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
Ft(d,e,f){return this.qn(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.b_B.prototype={
kh(d){var x=new A.aks(C.b([],y.m))
x.a8m(d)
return this.a=x},
jy(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lt(d,e,f){this.a=A.d1u(e)
return this.jy(0)}}
A.ZR.prototype={
bh8(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mq(t)
r=w.mo(t)
q=w.mn(t)
p=w.nz(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a68(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uO(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mq(u)
s=x.mo(u)
r=x.mn(u)
v.LS(u,t,s,r,u===q.c?0:255)}return v}}
A.ZS.prototype={
aI9(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cs()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cHU(D.i.ei(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.oh(w,u,t,s)}}r.x=d.d-d.b}}
A.an4.prototype={}
A.alD.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.b30.prototype={
kh(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dd(d,!1,null,0)
n.a=new A.alD(C.b([],y.b))
if(!n.acG())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.aiK()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.ZR(t,s,r,new A.uO(new Uint8Array(C.cD(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iJ(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.OT()}else if(J.u(v,249)){u=n.f
u.toString
n.b3a(u)}else n.OT()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b3a(d){var x,w,v,u=this
d.cs()
x=d.cs()
u.e=d.au()
u.d=d.cs()
d.cs()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.M8(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.aiK()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d2o(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jy(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aNP(v)},
lt(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.kh(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jy(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jy(u)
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
if(t){v.mE(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.it(a6,a6,B.aI,0,B.bS,r,a6,0,1,l.a68(),B.aI,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.gae(t)?t[0]:0
r=l.d
j=r.mq(t)
i=r.mo(t)
h=r.mn(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mI(0,new A.z3(t))}else if(t!==3){t=a9.a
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bh8(t.mq(e),t.mo(e),t.mn(e),t.nz(e)))
t=k.a
d=t==null?a6:J.io(t.gal(t))
if(d==null){t=k.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
d=J.io(t)}t=w.a
a0=t==null?a6:J.io(t.gal(t))
if(a0==null){t=w.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
a0=J.io(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.ga7(t);t.v();){a4=t.gP(t)
if(a4.gaL(a4)!==0){r=a4.gic(a4)
q=a9.a
q===$&&C.a()
p=a4.gix(a4)
o=a9.b
o===$&&C.a()
k.ue(r+q,p+o,a4)}}v.mE(k)
w=k}return v},
aiK(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.an4()
x.aI9(w);++this.f.d
this.OT()
return x},
aNP(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cs()
w=D.i.eC(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.eC(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.I(x)
x[0]=0
x=n.z
x.toString
D.ct.it(x,0,4096,4098)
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
s=A.it(m,m,B.aI,0,B.bS,w,m,0,1,t.a68(),B.aI,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.ape[q];o<w;o+=B.b4_[q],++p){if(!n.acH(r))return s
n.ako(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.acH(r))return s
n.ako(s,o,t,r)}return s},
ako(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eY(x,e,w,0,0)}},
acG(){var x,w,v,u,t,s=this,r=s.f.iJ(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.au()
x=s.a
x.toString
x.b=s.f.au()
w=s.f.cs()
x=s.a
x.toString
x.c=new A.z3(new Uint8Array(C.cD(C.b([s.f.cs()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cHU(D.i.ei(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.oh(v,u,t,w)}}s.a.toString
return!0},
acH(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aO2(d))return!1
if(x.as===0)x.OT()
return!0},
OT(){var x,w,v,u=this.f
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
aO2(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aO1()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.I(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.eC(1,v)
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
t=l.XJ(v,s,t)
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
v=l.XJ(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.XJ(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aO1(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aKl()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eC(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b7L[w]
t.at=D.i.fS(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
XJ(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aKl(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cs()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.hn(u,1,1+t,v.f.iI(t).h6())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.PI.prototype={
J(){return"IcoType."+this.b}}
A.b4H.prototype={
gbY(){return 0},
gbw(){return 0}}
A.amB.prototype={}
A.b4G.prototype={
gbw(d){return D.i.b6(A.Gl.prototype.gbw.call(this,0),2)},
gJz(){return!(this.d===40&&this.f===32)&&A.Gl.prototype.gJz.call(this)}}
A.amA.prototype={
kh(d){var x=A.dd(d,!1,null,0)
this.a=x
return this.b=A.cId(x)},
lt(d,e,f){var x,w,v,u=this
if(u.kh(e)==null)return null
x=u.b.e.length
if(x===1)return u.jy(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jy(v)
if(f==null)continue
if(w==null){f.w=B.bS
w=f}else w.mE(f)}return w},
jy(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aQS(x,a7,a7+v)
t=new A.a1Y(A.cyt())
y.D.a(u)
if(t.EG(u))return t.fZ(0,u)
s=A.r6(!1,14)
s.kf(19778)
s.iw(v)
s.iw(0)
s.iw(0)
a7=A.dd(u,!1,a6,0)
x=A.cFq(A.dd(J.dV(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ad()
q=a7.ad()
p=$.im()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lZ()
o=q[0]
p[0]=a7.ad()
q=q[0]
n=a7.au()
m=a7.au()
l=B.Th[a7.ad()]
a7.ad()
p[0]=a7.ad()
p[0]=a7.ad()
p=a7.ad()
a7.ad()
k=new A.b4G(x,o,q,r,n,m,l,p,v)
k.a8k(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ei(1,m):40+4*p
x.b=j
s.a-=4
s.iw(j)
i=A.dd(u,!1,a6,0)
h=new A.aXo(!0)
h.a=i
h.b=k
g=h.jy(0)
if(m>=32)return g
f=32-D.i.ag(o,32)
e=D.i.b6(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b6(A.Gl.prototype.gbw.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iz(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dV(0,a0,a6)
if(a2==null)a2=new A.fg()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eC(1,a5))>>>0!==0)a2.saL(0,0)
a2.v();++a3;--a5}}}return g}}
A.agX.prototype={}
A.I7.prototype={}
A.I8.prototype={}
A.a_b.prototype={}
A.b69.prototype={}
A.Do.prototype={}
A.b6b.prototype={
au0(d){var x,w,v,u,t,s=this,r=A.dd(d,!0,null,0)
s.a=r
x=r.M8(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uA()!==216)return!1
w=s.uA()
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
break}w=s.uA()}return v&&u},
bnM(d){var x,w,v,u,t,s,r,q=this
q.a=A.dd(d,!0,null,0)
if(q.uA()!==216)return null
x=new A.b6f()
w=q.uA()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aA(A.cn("Invalid Block"))
t=q.a
d=t.iz(s-2)
t.d=t.d+(d.c-d.d)
q.agP(w,d)
v=!0
break
case 218:q.aiJ()
u=!0
break
default:q.aiJ()
break}w=q.uA()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.f.aw(q.x)
return v&&u?x:t},
mX(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.dd(e,!0,null,0)
p.b33()
if(p.x.length!==1)throw C.t(A.cn("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aKr(u,t)
v=v===1&&s===2?1:0
x.push(new A.agX(u,v,r===1&&q===2?1:0))}},
b33(){var x,w,v,u,t,s=this
if(s.uA()!==216)throw C.t(A.cn("Start Of Image marker not found."))
x=s.uA()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aA(A.cn("Invalid Block"))
w=s.a
u=w.iz(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b34(x,u)
break
case 219:s.b38(u)
break
case 192:case 193:case 194:s.agP(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cn("Unhandled frame type "+D.i.iL(x,16)))
case 196:s.b37(u)
break
case 221:s.e=u.au()
break
case 218:s.b3l(u)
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
break}if(x!==0)throw C.t(A.cn("Unknown JPEG marker "+D.i.iL(x,16)))
break}x=s.uA()}},
aiJ(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cn("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uA(){var x,w=this,v=w.a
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
b39(d){if(d.ad()!==1165519206)return
if(d.au()!==0)return
this.r.mX(0,d)},
b34(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b6g()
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
s.M8(14+3*w*v,14)}}else if(d===225)t.b39(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b69()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.bnT()}catch(u){C.bD(u)}},
b38(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cn("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.tf[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cn("Bad length for DQT block"))},
agP(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cn("Duplicate JPG frame data found."))
x=q.d=new A.ane(C.O(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.cs()
x=q.d
x.toString
x.d=e.au()
x=q.d
x.toString
x.e=e.au()
w=e.cs()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.Do(s&15,t&15,x,r))}q.d.jS()
q.x.push(q.d)},
b37(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iz(q)
d.d=d.d+(o.c-o.d)
n=o.h6()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.f.sA(m,s+1)
m[s]=this.aKy(r,n)}},
b3l(d){var x,w,v,u,t,s,r,q=this,p=d.cs()
if(p<1||p>4)throw C.t(A.cn("Invalid SOS block"))
x=C.zV(p,new A.b6d(q,d),!0,y.c)
w=d.cs()
v=d.cs()
u=d.cs()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.anf(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.ni(0)},
aKy(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Ug(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.f.sA(s,q+1)
s[w.b]=new A.a_b(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.Ug(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.I8(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.Ug(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.I8(s)
w=p}}return n[0].a},
aKr(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.c9(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dmZ(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.Ug.prototype={}
A.ane.prototype={
jS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.F(x).i("dj<1>"),v=new C.dj(x,x.r,x.e,w);v.v();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hr(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hr(v/8/g.r)
for(w=new C.dj(x,x.r,x.e,w),v=y.k,t=y.q;w.v();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.hr(D.k.hr(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.hr(D.k.hr(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.ke(l,t)
for(j=0;j<l;++j){i=J.ke(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b6f.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.b6g.prototype={}
A.anf.prototype={
ni(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaNJ():h.gaNL()
else x=h.at===0?h.gaNA():h.gaNC()
else x=h.gaNG()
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
p=D.i.fQ(t,v)
o=D.i.ag(t,v)
v=r.r
v===$&&C.a()
x.$2(r,v[p][o]);++t;++q}}else{q=0
while(!0){v=h.z
v.toString
if(!(q<v))break
for(s=0;s<f;++s){r=g[s]
n=r.a
m=r.b
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aNQ(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zu(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n5(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cs()
w.ay=x
if(x===255)if(v.cs()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
H7(d){var x,w=new A.I8(d)
for(;x=this.zu(),x!=null;){if(w instanceof A.I8)w=w.a[x]
if(w instanceof A.a_b)return w.a}return null},
Zu(d){var x,w
for(x=0;d>0;){w=this.zu()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
HF(d){var x
if(d==null)return 0
if(d===1)return this.zu()===1?1:-1
x=this.Zu(d)
if(x==null)return 0
if(x>=D.i.eC(1,d-1))return x
return x+D.i.ei(-1,d)+1},
aNH(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.H7(q)
w=x===0?0:r.HF(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.H7(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.HF(t)
e[B.tf[v]]=t;++v}},
aNK(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.H7(v)
w=x===0?0:D.i.ei(this.HF(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aNM(d,e){var x=e[0],w=this.zu()
w.toString
w=D.i.ei(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aNB(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.H7(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Zu(s)
o.toString
p.CW=o+D.i.ei(1,s)-1
break}x+=16
continue}x+=s
r=B.tf[x]
u=p.HF(t)
q=D.i.ei(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aND(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.tf[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.H7(t)
if(s==null)throw C.t(A.cn("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Zu(v)
t.toString
p.CW=t+D.i.ei(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cn("invalid ACn encoding"))
p.cy=p.HF(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.zu()
t.toString
t=D.i.ei(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.zu()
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
if(t!==0){q=p.zu()
q.toString
q=D.i.ei(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aNQ(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fQ(f,v)*d.b+g
w=D.i.ag(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.Qk.prototype={
kh(d){A.dd(d,!0,null,0)
return A.b6c().bnM(d)},
lt(d,e,f){var x=A.b6c()
x.mX(0,e)
if(x.x.length!==1)throw C.t(A.cn("only single frame JPEGs supported"))
return A.dky(x)},
fZ(d,e){return this.lt(0,e,null)}}
A.Rl.prototype={
J(){return"PngDisposeMode."+this.b}}
A.a1X.prototype={
J(){return"PngBlendMode."+this.b}}
A.a1Z.prototype={}
A.an5.prototype={}
A.DT.prototype={
J(){return"PngFilterType."+this.b}}
A.bfK.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.b5Q.prototype={}
A.a1Y.prototype={
EG(d){var x,w=A.dd(d,!0,null,0).iI(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.Tx[x])return!1
return!0},
kh(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dd(b4,!0,b2,0)
b1.d=b3
x=b3.iI(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.Tx[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ad()
n=b1.d.iJ(4)
switch(n){case"tEXt":q=b1.d
m=q.iz(o)
q.d=q.d+(m.c-m.d)
l=m.h6()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.er.fZ(0,new Uint8Array(l.subarray(0,C.vK(0,w,k)))),D.er.fZ(0,new Uint8Array(l.subarray(q,C.vK(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iz(o)
q.d=q.d+(m.c-m.d)
j=A.cA(m,b2,0)
j.ad()
j.ad()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iz(o)
q.d=q.d+(m.c-m.d)
i=A.cA(m,b2,0)
h=i.h6()
b3.a=i.ad()
b3.b=i.ad()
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
break}if(b1.d.ad()!==A.yG(h,A.yG(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iz(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h6()
if(b1.d.ad()!==A.yG(s.a(b3.w),A.yG(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iz(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h6()
g=b1.d.ad()
q=b3.x
q.toString
if(g!==A.yG(q,A.yG(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cn("Invalid gAMA chunk"))
b1.d.ad()
b1.d.d+=4
break
case"IDAT":t.push(p)
q=b1.d
q.d=(q.d+=o)+4
break
case"acTL":b3.ch=b1.d.ad()
b1.d.ad()
b1.d.d+=4
break
case"fcTL":b1.d.ad()
f=b1.d.ad()
e=b1.d.ad()
d=b1.d.ad()
a0=b1.d.ad()
a1=b1.d.au()
a2=b1.d.au()
q=b1.d
a3=J.K(q.a,q.d++)
q=b1.d
a4=J.K(q.a,q.d++)
q=B.aGQ[a3]
a5=B.bbP[a4]
v.push(new A.an5(C.b([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.ad()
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
b3.z=new A.GI(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.agR(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.KF()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iz(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h6()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jy(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.b([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ad()
r=a9.d.iJ(4)
b6=a9.d
q=b6.iz(s)
b6.d=b6.d+(q.c-q.d)
p=q.h6()
u+=p.length
w.push(p)
if(a9.d.ad()!==A.yG(p,A.yG(new C.bQ(r),0)))throw C.t(A.cn("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cEY(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cn("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.b([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ad()
b6=a9.d
b6.iJ(4)
b6.d+=4
b6=a9.d
q=b6.iz(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h6()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cEY(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iK.Ac(b1)}catch(k){return b0}j=A.dd(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uO(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.LS(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eC(1,b5)
b6=new Uint8Array(h*4)
i=new A.uO(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.LS(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eP
else if(b5===2)a5=B.fd
else{if(b5===4)b6=B.fe
else b6=b5===16?B.cS:B.aI
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.it(b0,b0,a5,0,B.bS,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aI,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.zs(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.zs(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.zs(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.zs(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.zs(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.zs(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.zs(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b2c(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.a_d(b2.Q,B.xX,b5)
b2=b2.ax
if(b2.a!==0)a6.baB(b2)
return a6},
lt(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.kh(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jy(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jy(s)
if(r==null)continue
if(t==null||u==null){t=r.a18(r.go7())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a5d}else o=!1
if(o){q=a0.f
r.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
t.mE(r)
u=r
continue}i=t.x
u=A.D2((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a5f){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.GI(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dk9(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a5g&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cC1(u,i[s-2],B.vQ,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a5e?B.vQ:B.vP
u=A.cC1(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mE(u)}return t},
fZ(d,e){return this.lt(0,e,null)},
zs(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.SN[J.K(a0.a,a0.d++)]
m=a0.iz(u)
a0.d=a0.d+(m.c-m.d)
d=m.h6()
t[o]=d
o=1-o
f.ajO(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mO(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.agQ(k,s)
l=a1.a
l=l==null?null:l.dV(j,q,null)
f.a_0(l==null?new A.fg():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.a_0(a1.jV(j+g,l),s)}}},
b2c(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c9(t,0,!1,y.p)
q=C.b([r,r],y.S)
p=C.b([0,0,0,0],y.t)
f=a0.a
o=f.ga7(f)
o.v()
for(n=0,m=0;n<u;++n,m=j){l=B.SN[J.K(d.a,d.d++)]
k=d.iz(t)
d.d=d.d+(k.c-k.d)
f=k.h6()
q[m]=f
j=1-m
g.ajO(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mO(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.agQ(i,p)
g.a_0(o.gP(o),p)
o.v()}}},
ajO(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
qJ(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cs()
if(e===16)return d.au()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cn("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.K(v,w)
w=s.c
s.b=D.i.eC(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fS(s.b,x)
s.c=x
return w&t},
agQ(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qJ(d,w.c)
return
case 2:e[0]=x.qJ(d,w.c)
e[1]=x.qJ(d,w.c)
e[2]=x.qJ(d,w.c)
return
case 3:e[0]=x.qJ(d,w.c)
return
case 4:e[0]=x.qJ(d,w.c)
e[1]=x.qJ(d,w.c)
return
case 6:e[0]=x.qJ(d,w.c)
e[1]=x.qJ(d,w.c)
e[2]=x.qJ(d,w.c)
e[3]=x.qJ(d,w.c)
return}throw C.t(A.cn("Invalid color type: "+v+"."))},
a_0(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hK(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcf():0)
return}d.jY(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hK(w,x,v,d.gcf())
return}}d.jY(w,x,v)
return
case 3:d.se3(0,e[0])
return
case 4:d.jY(e[0],e[1],0)
return
case 6:d.hK(e[0],e[1],e[2],e[3])
return}throw C.t(A.cn("Invalid color type: "+p+"."))}}
A.DU.prototype={
J(){return"PnmFormat."+this.b}}
A.Kh.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.bfL.prototype={
EG(d){var x
this.b=A.dd(d,!1,null,0)
x=this.Nu()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lt(d,e,f){if(this.kh(e)==null)return null
return this.jy(0)},
kh(d){var x,w,v=this
v.b=A.dd(d,!1,null,0)
x=v.Nu()
if(x==="P1"){w=v.a=new A.Kh(B.nG)
w.e=B.a5h}else if(x==="P2"){w=v.a=new A.Kh(B.nG)
w.e=B.a5i}else if(x==="P5"){w=v.a=new A.Kh(B.nG)
w.e=B.AR}else if(x==="P3"){w=v.a=new A.Kh(B.nG)
w.e=B.a5j}else if(x==="P6"){w=v.a=new A.Kh(B.nG)
w.e=B.AS}else return v.b=null
w.a=v.Hx()
w=v.a
w.toString
w.b=v.Hx()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jy(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a5h){x=q.a
w=A.it(r,r,B.eP,0,B.bS,q.b,r,0,1,r,B.aI,x,!1)
for(q=w.a,q=q.ga7(q);q.v();){v=q.gP(q)
if(s.Nu()==="1")v.jY(1,1,1)
else v.jY(0,0,0)}return w}else if(x===B.a5i||x===B.AR){u=s.Hx()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.it(r,r,s.apg(u),0,B.bS,q,r,0,1,r,B.aI,x,!1)
for(q=w.a,q=q.ga7(q);q.v();){v=q.gP(q)
t=s.Ot(s.a.e,u)
v.jY(t,t,t)}return w}else if(x===B.a5j||x===B.AS){u=s.Hx()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.it(r,r,s.apg(u),0,B.bS,q,r,0,3,r,B.aI,x,!1)
for(q=w.a,q=q.ga7(q);q.v();)q.gP(q).jY(s.Ot(s.a.e,u),s.Ot(s.a.e,u),s.Ot(s.a.e,u))
return w}return r},
apg(d){if(d>255)return B.cS
if(d>15)return B.aI
if(d>3)return B.fe
if(d>1)return B.fd
return B.eP},
Ot(d,e){if(d===B.AR||d===B.AS)return this.b.cs()
return this.Hx()},
Hx(){var x,w,v=this.Nu()
if(J.bT(v)===0)return 0
try{x=C.fm(v,null,null)
return x}catch(w){return 0}},
Nu(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.f.fJ(x,0)
w=D.p.dF(t.bnS())
if(w.length===0)return""
for(;D.p.ca(w,"#");)w=D.p.dF(this.b.asF(70))
t=y.U
v=C.Z(new C.aT(C.b(w.split(" "),y.T),new A.bfM(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.ca(v[u],"#")){D.f.sA(v,u)
break}D.f.G(x,v)
if(x.length===0)return""
return D.f.fJ(x,0)}}
A.asd.prototype={}
A.ase.prototype={}
A.xA.prototype={}
A.asg.prototype={}
A.ash.prototype={}
A.ask.prototype={}
A.asl.prototype={}
A.a2c.prototype={}
A.asj.prototype={}
A.bgu.prototype={
aID(d){var x,w,v,u,t=this
d.au()
d.au()
d.au()
d.au()
x=D.i.b6(d.c-d.d,8)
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
A.Ru.prototype={
asE(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b3k(d,e,f,g)
break
case 1:if(i==null)i=this.b3h(d,f)
g.toString
this.b3j(d,e,f,g,i,j)
break
default:throw C.t(A.cn("Unsupported compression: "+h))}},
bnR(d,e,f,g){return this.asE(d,e,f,g,null,null,0)},
b3h(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b3k(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.it(x,0,w,255)
return}this.c=d.iI(w).h6()},
b3j(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.it(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iz(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aNV(s,x,v)
v+=e}},
aNV(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.pe()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qv()[0]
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
A.uX.prototype={
J(){return"PsdColorMode."+this.b}}
A.bgw.prototype={
aIE(d){var x,w,v=this
v.as=A.dd(d,!0,null,0)
v.b2A()
if(v.c!==943870035)return
x=v.as.ad()
v.as.iI(x)
x=v.as.ad()
v.at=v.as.iI(x)
x=v.as.ad()
v.ax=v.as.iI(x)
w=v.as
v.ay=w.iI(w.c-w.d)},
ni(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b3f()
w.b3g()
w.b3i()
w.ay=w.ax=w.at=w.as=null
return!0},
anM(){if(!this.ni(0))return null
return this.bou()},
bou(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.it(e,e,B.aI,0,B.bS,f.b,e,0,4,e,B.aI,d,!1)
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
m=n==null?e:n.dV(o,r,e)
if(m==null)m=new A.fg()
l=D.k.F(m.gaA(m))
k=D.k.F(m.gaM())
j=D.k.F(m.gaN(m))
i=D.k.F(m.gaL(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dV(n+o,q,e)
if(g==null)g=new A.fg()
f.aK9(D.k.F(g.gaA(g)),D.k.F(g.gaM()),D.k.F(g.gaN(g)),D.k.F(g.gaL(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aK9(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bgx(d,h)
v=A.bgx(e,i)
w=A.bgx(f,j)
x=k
break
case 1818391150:u=A.bgz(d,h)
v=A.bgz(e,i)
w=A.bgz(f,j)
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
case 1935897198:u=A.czp(d,h)
v=A.czp(e,i)
w=A.czp(f,j)
x=k
break
case 1684633120:u=A.bgy(d,h)
v=A.bgy(e,i)
w=A.bgy(f,j)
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
case 1870030194:u=A.czn(d,h,g,k)
v=A.czn(e,i,g,k)
w=A.czn(f,j,g,k)
x=k
break
case 1934387572:u=A.czq(d,h)
v=A.czq(e,i)
w=A.czq(f,j)
x=k
break
case 1749838196:u=A.czl(d,h)
v=A.czl(e,i)
w=A.czl(f,j)
x=k
break
case 1984719220:u=A.czr(d,h)
v=A.czr(e,i)
w=A.czr(f,j)
x=k
break
case 1816947060:u=A.czm(d,h)
v=A.czm(e,i)
w=A.czm(f,j)
x=k
break
case 1884055924:u=A.czo(d,h)
v=A.czo(e,i)
w=A.czo(f,j)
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
case 1936553316:u=A.czk(d,h)
v=A.czk(e,i)
w=A.czk(f,j)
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
n.saM(D.k.F(e*t+v*s))
n.saN(0,D.k.F(f*t+w*s))
n.saL(0,D.k.F(g*t+x*s))},
b2A(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ad()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iI(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.ad()
v.a=v.as.ad()
v.f=v.as.au()
v.r=B.bkn[v.as.au()]},
b3f(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ad()
v=s.at.au()
x=s.at
u=J.K(x.a,x.d++)
s.at.iJ(u)
if((u&1)===0)++s.at.d
u=s.at.ad()
x=s.at
t=x.iz(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.asf())}},
b3g(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ad()
if((x&1)!==0)++x
w=o.ax.iI(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.au()
u=$.pd()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qu()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.asi(C.O(v,u),C.b([],n),C.b([],s))
q.aIF(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bnL(w,o)
x=o.ax.ad()
p=o.ax.iI(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cs()}},
b3i(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.au()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.au()}else u=null
r.x=C.b([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.Ru(s)
s.asE(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cKM(r.r,r.f,r.a,r.b,r.x)},
gbY(d){return this.a},
gbw(d){return this.b}}
A.asf.prototype={}
A.asi.prototype={
aIF(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ad(),a0=$.im()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.lZ()
e.a=d[0]
a0[0]=a1.ad()
e.b=d[0]
a0[0]=a1.ad()
e.c=d[0]
a0[0]=a1.ad()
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
x=a1.au()
for(w=0;w<x;++w){d=a1.au()
a0=$.pd()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qu()[0]
a1.ad()
e.as.push(new A.Ru(v))}u=a1.ad()
if(u!==943868237)throw C.t(A.cn("Invalid PSD layer signature: "+D.i.iL(u,16)))
e.r=a1.ad()
e.w=a1.cs()
a1.cs()
e.y=a1.cs()
if(a1.cs()!==0)throw C.t(A.cn("Invalid PSD layer data"))
t=a1.ad()
s=a1.iI(t)
if(t>0){t=s.ad()
if(t>0){r=s.iI(t)
d=r.d
r.ad()
r.ad()
r.ad()
r.ad()
r.cs()
r.cs()
if(r.c-d===20)r.d+=2
else{r.cs()
r.cs()
r.ad()
r.ad()
r.ad()
r.ad()}}t=s.ad()
if(t>0)new A.bgu().aID(s.iI(t))
t=s.cs()
s.iJ(t)
q=4-D.i.ag(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ad()
if(u!==943868237)throw C.t(A.cn("PSD invalid signature for layer additional data: "+D.i.iL(u,16)))
n=s.iJ(4)
t=s.ad()
m=s.iz(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d6P(n,m))
if(n==="lrFX"){k=A.cA(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iJ(4)
h=k.iJ(4)
g=k.ad()
if(h==="dsdw"){f=new A.ase()
p.push(f)
f.a=k.ad()
k.ad()
k.ad()
k.ad()
k.ad()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iJ(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.ash()
p.push(f)
f.a=k.ad()
k.ad()
k.ad()
k.ad()
k.ad()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iJ(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.ask()
p.push(f)
f.a=k.ad()
k.ad()
k.ad()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iJ(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="iglw"){f=new A.asg()
p.push(f)
f.a=k.ad()
k.ad()
k.ad()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iJ(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="bevl"){f=new A.asd()
p.push(f)
f.a=k.ad()
k.ad()
k.ad()
k.ad()
k.iJ(8)
k.iJ(8)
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
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="sofi"){f=new A.asl()
p.push(f)
f.a=k.ad()
k.iJ(4)
k.au()
k.au()
k.au()
k.au()
k.au()
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else k.d+=g}}}}},
bnL(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bnR(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cKM(w,v,u,t,x)}}
A.Rv.prototype={}
A.bgv.prototype={
lt(d,e,f){var x,w,v,u=null,t=A.czj(e)
this.a=t
x=1
if(x===1){t=t.anM()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.anM()
if(f==null)continue
if(w==null){f.w=B.akZ
w=f}else w.mE(f)}return w},
kh(d){return this.a=A.czj(d)}}
A.a2e.prototype={}
A.uY.prototype={
aT(d,e){return new A.uY(this.a*e,this.b*e,this.c*e)},
aj(d,e){return new A.uY(this.a+e.a,this.b+e.b,this.c+e.c)},
aF(d,e){return new A.uY(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lK.prototype={
aT(d,e){var x=this
return new A.lK(x.a*e,x.b*e,x.c*e,x.d*e)},
aj(d,e){var x=this
return new A.lK(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aF(d,e){var x=this
return new A.lK(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a2d.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.Rw.prototype={
gbw(d){return this.f},
gbY(d){return this.r}}
A.asm.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.t9.prototype={
sII(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
Lf(){var x=this.e,w=this.d
if(x)return new A.uY(B.fK[w>>>9],B.fK[w>>>4&31],B.eT[w&15])
else return new A.uY(B.eT[w>>>7&15],B.eT[w>>>3&15],B.tb[w&7])},
Lh(){var x=this.e,w=this.d
if(x)return new A.lK(B.fK[w>>>9],B.fK[w>>>4&31],B.eT[w&15],255)
else return new A.lK(B.eT[w>>>7&15],B.eT[w>>>3&15],B.tb[w&7],B.tb[w>>>11&7])},
Lg(){var x=this.r,w=this.f
if(x)return new A.uY(B.fK[w>>>10],B.fK[w>>>5&31],B.fK[w&31])
else return new A.uY(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15])},
Li(){var x=this.r,w=this.f
if(x)return new A.lK(B.fK[w>>>10],B.fK[w>>>5&31],B.fK[w&31],255)
else return new A.lK(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15],B.tb[w>>>12&7])},
GR(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
t8(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sII(x.GR())
x.d=w>>>1&16383
x.sII(x.GR())
x.e=(w>>>15&1)===1
x.sII(x.GR())
x.f=w>>>16&32767
x.sII(x.GR())
x.r=(w>>>31&1)===1
x.sII(x.GR())}}
A.bgB.prototype={
kh(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aNF(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aNU(d)
if(x!=null){w.a=d
return w.b=x}x=w.aNS(d)
if(x!=null){w.a=d
return w.b=x}return null},
aNU(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ad()!==52)return null
if(v.ad()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.Rw(x)
v.ad()
w.b=v.ad()
x[0]=v.cs()
x[1]=v.cs()
x[2]=v.cs()
x[3]=v.cs()
v.ad()
v.ad()
w.f=v.ad()
w.r=v.ad()
v.ad()
v.ad()
v.ad()
v.ad()
w.Q=v.ad()
return w},
aNS(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ad()!==52)return null
x=new A.a2d()
x.b=v.ad()
x.a=v.ad()
v.ad()
x.d=v.ad()
v.ad()
x.f=v.ad()
v.ad()
v.ad()
v.ad()
x.y=v.ad()
w=v.ad()
x.z=w
x.Q=v.ad()
if(w!==559044176)return null
return x},
aNF(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dd(d,!1,r,0)
if(p.ad()!==0)return r
x=new A.asm()
x.b=p.ad()
x.a=p.ad()
p.ad()
p.ad()
p.ad()
p.ad()
p.ad()
p.ad()
p.ad()
w=p.ad()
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
jy(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.asm){u=u.a
x=v.b
x=x.gbw(x)
w=v.a
w.toString
return v.WU(u,x,w)}else if(u instanceof A.a2d){u=v.a
u.toString
return v.aNR(u)}else if(u instanceof A.Rw){u=v.a
u.toString
return v.aNT(u)}return null},
lt(d,e,f){if(this.kh(e)==null)return null
return this.jy(0)},
aNR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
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
switch(x.d&255){case 16:s=A.it(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saA(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saL(0,(q&15)<<4)}return s
case 17:s=A.it(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
o=w.au()
n=(o&1)!==0?255:0
r.saA(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saL(0,n)}return s
case 18:s=A.it(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
r.saA(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saL(0,J.K(w.a,w.d++))}return s
case 19:s=A.it(k,k,B.aI,0,B.bS,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
o=w.au()
r.saA(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.it(k,k,B.aI,0,B.bS,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
o=w.au()
r.saA(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.it(k,k,B.aI,0,B.bS,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
r.saA(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.it(k,k,B.aI,0,B.bS,t,k,0,1,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();)x.gP(x).saA(0,J.K(w.a,w.d++))
return s
case 23:s=A.it(k,k,B.aI,0,B.bS,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga7(x);x.v();){r=x.gP(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saA(0,m)
r.saM(m)
r.saN(0,m)
r.saL(0,n)}return s
case 24:return k
case 25:return x.y===0?l.ab6(u,t,w.h6()):l.WU(u,t,w.h6())}return k},
aNT(d){var x,w,v,u=this
if(!(u.b instanceof A.Rw))return null
x=A.dd(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.ab6(v.r,v.f,x.h6())
case 3:return u.WU(v.r,v.f,x.h6())}return null},
ab6(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.it(b5,b5,B.aI,0,B.bS,c6,b5,0,3,b5,B.aI,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pf(D.T.gal(c7),0,null),c0=new A.t9(b9),c1=new A.t9(J.pf(D.T.gal(c7),0,null)),c2=new A.t9(J.pf(D.T.gal(c7),0,null)),c3=new A.t9(J.pf(D.T.gal(c7),0,null)),c4=new A.t9(J.pf(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.An(v,x)<<1>>>0
c0.t8(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.An(l,p)<<1>>>0
c1.t8(0)
c2.b=A.An(k,p)<<1>>>0
c2.t8(0)
c3.b=A.An(l,o)<<1>>>0
c3.t8(0)
c4.b=A.An(k,o)<<1>>>0
c4.t8(0)
j=c1.Lf()
i=B.dL[r][0]
h=c2.Lf()
g=B.dL[r][1]
f=c3.Lf()
e=B.dL[r][2]
d=c4.Lf()
a0=B.dL[r][3]
a1=c1.Lg()
a2=B.dL[r][0]
a3=c2.Lg()
a4=B.dL[r][1]
a5=c3.Lg()
a6=B.dL[r][2]
a7=c4.Lg()
a8=B.dL[r][3]
a9=B.RH[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eY(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
WU(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.it(a4,a4,B.aI,0,B.bS,b5,a4,0,4,a4,B.aI,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pf(D.T.gal(b6),0,null),a9=new A.t9(a8),b0=new A.t9(J.pf(D.T.gal(b6),0,null)),b1=new A.t9(J.pf(D.T.gal(b6),0,null)),b2=new A.t9(J.pf(D.T.gal(b6),0,null)),b3=new A.t9(J.pf(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.An(v,x)<<1>>>0
a9.t8(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.An(l,p)<<1>>>0
b0.t8(0)
b1.b=A.An(k,p)<<1>>>0
b1.t8(0)
b2.b=A.An(l,o)<<1>>>0
b2.t8(0)
b3.b=A.An(k,o)<<1>>>0
b3.t8(0)
j=b0.Lh()
i=B.dL[r][0]
h=b1.Lh()
g=B.dL[r][1]
g=new A.lK(j.a*i,j.b*i,j.c*i,j.d*i).aj(0,new A.lK(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.Lh()
i=B.dL[r][2]
i=g.aj(0,new A.lK(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.Lh()
g=B.dL[r][3]
f=i.aj(0,new A.lK(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.Li()
h=B.dL[r][0]
i=b1.Li()
j=B.dL[r][1]
j=new A.lK(g.a*h,g.b*h,g.c*h,g.d*h).aj(0,new A.lK(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.Li()
h=B.dL[r][2]
h=j.aj(0,new A.lK(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.Li()
j=B.dL[r][3]
e=h.aj(0,new A.lK(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.RH[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jX(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.awh.prototype={
mX(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cs()
w.b=e.cs()
x=e.cs()
w.c=x<12?B.bcY[x]:B.uO
e.au()
w.e=e.au()
w.f=e.cs()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cs()
w.Q=e.cs()},
ar2(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.ix||w===B.iy){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbY(d){return this.x},
gbw(d){return this.y}}
A.oQ.prototype={
J(){return"TgaImageType."+this.b}}
A.bpQ.prototype={
lt(d,e,f){if(this.kh(e)==null)return null
return this.jy(0)},
kh(d){var x,w,v,u,t=this
t.a=new A.awh(B.uO)
x=A.dd(d,!1,null,0)
t.b=x
w=x.iI(18)
t.a.mX(0,w)
x=t.a
if(!x.ar2())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.ix||u===B.iy)x.as=v.iI(x.e*D.i.Y(x.f,3)).h6()
x=t.a
x.ax=t.b.d
return x},
jy(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a7j)return x.ab5()
else if(w===B.a7i||w===B.iy)return x.aNX()
else if(w===B.ix)return x.ab5()
return null},
ab0(d,e){var x,w,v,u,t,s,r,q=this,p=A.dd(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.au()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rP(s,w)
e.rO(s,v)
e.rN(s,u)
e.rM(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rP(s,w)
e.rO(s,v)
e.rN(s,u)
e.rM(s,t)}}},
aNX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.it(i,i,B.aI,0,B.bS,a0,i,0,a1,i,B.aI,d,h===B.ix||h===B.iy)
h=x.a
if((h==null?i:h.geI())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geI()
d.toString
j.ab0(h,d)}w=x.gbY(0)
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
if(d!=null)d.lM(u,v,q)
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
if(d!=null)d.jX(u,v,q,m,l,k)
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
if(d!=null)d.jX(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lM(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.au()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jX(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.jX(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
ab5(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.ix||u===B.iy){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.it(h,h,B.aI,0,B.bS,t,h,0,s,h,B.aI,u,x===B.ix||x===B.iy)
x=i.a
u=x.c
if(u===B.ix||u===B.iy){x=x.as
x.toString
u=r.a
u=u==null?h:u.geI()
u.toString
i.ab0(x,u)}if(w===8)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lM(p,q,o);++p}}else if(g)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.au()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jX(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbw(0)-1;q>=0;--q){p=0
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
if(g!=null)g.jX(p,q,j,k,l,m);++p}}return r}}
A.bq1.prototype={
iH(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cs()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eC(w,v)+(t.b&B.mY[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cs()}x=D.i.eC(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n5(v,u)&B.mY[d])
t.c=u}return w}}
A.awk.prototype={
j(d){var x=this,w=x.a,v=$.cw5().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
o9(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iI(x*(w!==B.ay?B.jh[w.a]:0))
switch(w.a){case 1:return u.e=new A.zH(new Uint8Array(C.cD(v.iI(x).h6())))
case 2:return u.e=new A.In(x===0?"":v.iJ(x-1))
case 7:return u.e=new A.zH(new Uint8Array(C.cD(v.iI(x).h6())))
case 3:return u.e=A.cIo(v,x)
case 4:return u.e=A.cIj(v,x)
case 5:return u.e=A.cIk(v,x)
case 11:return u.e=A.cIp(v,x)
case 12:return u.e=A.cIi(v,x)
case 6:return u.e=new A.D1(new Int8Array(C.cD(J.cwi(D.T.gal(v.h6()),0,x))))
case 8:return u.e=A.cIn(v,x)
case 9:return u.e=A.cIl(v,x)
case 10:return u.e=A.cIm(v,x)
case 0:return null}}}
A.bq3.prototype={
beK(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b6(u.a+7,8)
for(w=0,v=0;v<g;++v){u.WS(d,w,f)
w+=x}},
WS(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wH(10)
u=B.S7[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rO[(v<<2&12|p.nK(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kC(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kC(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.N6[p.nK(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Px[p.wH(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kC(5)
u=B.rO[p.nK(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oA(d,e,f,r)
f+=r
p.kC(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{p.oA(d,e,f,r)
f+=r
p.kC(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.MZ[p.nK(2)]
r=u>>>5&2047
p.oA(d,e,f,r)
f+=r
p.kC(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oA(d,e,f,r)
f+=r
p.kC(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
beL(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b6(x+7,8)
v=C.c9(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.agN()!==1)throw C.t(A.cn("TIFFFaxDecoder3"))
e.WS(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.agN()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.acN(q,p,v)
n=v[0]
m=v[1]
l=B.RT[e.nK(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oA(d,u,r,m-r)}e.kC(7-j)
r=m
q=r}else if(k===1){e.kC(7-j)
i=o+1
h=i+1
if(p){r+=e.MZ()
e.f[o]=r
g=e.MY()
e.oA(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.MY()
e.oA(d,u,r,g)
r+=g
e.f[o]=r
r+=e.MZ()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oA(d,u,r,f-r)
e.kC(7-j)}else throw C.t(A.cn("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.WS(d,u,a1)
u+=w}},
beQ(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b6(x+7,8)
v=C.c9(2,null,!1,y.s)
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
a2.acN(p,o,v)
m=v[0]
l=v[1]
k=B.RT[a2.nK(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oA(a3,t,q,l-q)}a2.kC(7-i)
q=l
p=q}else if(j===1){a2.kC(7-i)
h=n+1
g=h+1
if(o){q+=a2.MZ()
r[n]=q
f=a2.MY()
a2.oA(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.MY()
a2.oA(a3,t,q,f)
q+=f
r[n]=q
q+=a2.MZ()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oA(a3,t,q,e-q)
a2.kC(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nK(3)!==7)throw C.t(A.cn("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nK(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nK(1)===0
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
a2.oA(a3,t,q,1);++q
n=h}}}else throw C.t(A.cn("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
MZ(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wH(10)
u=B.S7[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rO[(v<<2&12|r.nK(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kC(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kC(10-t)
if((u&1)===0)w=!1}}return x},
MY(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.N6[r.nK(4)]
u=v>>>5&2047
if(u===100){v=B.Px[r.wH(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kC(5)
v=B.rO[r.nK(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kC(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{x+=s&2047
r.kC(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.MZ[r.nK(2)]
x+=v>>>5&2047
r.kC(2-(v>>>1&15))}else{x+=u
r.kC(4-(v>>>1&15))}w=!0}}return x},
agN(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wH(12)!==1)throw C.t(A.cn("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wH(x)!==0)throw C.t(A.cn(u))
if(x<4)if(v.wH(8)!==0)throw C.t(A.cn(u))
for(;w=v.wH(8),w!==1;)if(w!==0)throw C.t(A.cn(u))}if(v.at===0)return 1
else return v.nK(1)},
acN(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oA(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.eC(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cf(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.eC(1,7-(s&7))
J.cf(d.a,d.d+q,(v|t)>>>0);++s}},
wH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kW[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kW[J.K(u,x+j)&255]
else{t=B.kW[J.K(u,x+j)&255]
j=k.r
s=B.kW[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cn("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eC(r&B.mY[q],p)
l=D.i.fS(t&B.zm[n],8-n)
if(o!==0){l=D.i.eC(l,o)|D.i.fS(s&B.zm[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nK(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.kW[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kW[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cn("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fS(s&B.mY[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eC(s&B.mY[r],-p)|D.i.fS(t&B.zm[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kC(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.awl.prototype={
aIP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cA(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Qf[u]
s=B.jh[u]
r=d.ad()
if(r*s>4)q=d.ad()
else{q=d.d
d.d=q+4}p=new A.awk(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.o9(0)
o=o==null?g:o.F(0)
h.b=o==null?0:o}else if(v===257){o=p.o9(0)
o=o==null?g:o.F(0)
h.c=o==null?0:o}else if(v===262){n=p.o9(0)
m=n==null?g:n.F(0)
if(m==null)m=17
if(m<17)h.d=B.baQ[m]
else h.d=B.Cm}else if(v===259){o=p.o9(0)
o=o==null?g:o.F(0)
h.e=o==null?0:o}else if(v===258){o=p.o9(0)
o=o==null?g:o.F(0)
h.f=o==null?0:o}else if(v===277){o=p.o9(0)
o=o==null?g:o.F(0)
h.r=o==null?0:o}else if(v===317){o=p.o9(0)
o=o==null?g:o.F(0)
h.z=o==null?0:o}else if(v===339){o=p.o9(0)
n=o==null?g:o.F(0)
h.w=B.bbU[n==null?0:n]}else if(v===320){n=p.o9(0)
if(n!=null){o=J.cY4(D.T.gal(n.rw()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Cn)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.Cl)h.y=!0
if(x.aE(0,324)){h.ax=h.CH(322)
h.ay=h.CH(323)
h.ch=h.Os(324)
h.CW=h.Os(325)}else{h.ax=h.Or(322,h.b)
if(!x.aE(0,278))h.ay=h.Or(323,h.c)
else{i=h.CH(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Os(273)
h.CW=h.Os(279)}o=h.b
l=h.ax
h.cx=D.i.fQ(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fQ(l+o-1,o)
h.dx=h.Or(266,1)
h.dy=h.CH(292)
h.fr=h.CH(293)
h.CH(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Ck
else if(x===4&&h.r===1)h.x=B.c_f
else if(D.i.ag(x,8)===0){x=h.r
if(x===1)h.x=B.c_g
else if(x===2)h.x=B.c_h
else h.x=B.uR}break
case 2:if(D.i.ag(h.f,8)===0){x=h.r
if(x===3)h.x=B.a7l
else if(x===4)h.x=B.c_j
else h.x=B.uR}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c_i
break
case 4:if(h.f===1&&h.r===1)h.x=B.Ck
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a7l
else{if(x.aE(0,530)){n=x.h(0,530).o9(0)
h.Q=n.F(0)
x=h.as=n.iK(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uR
else if(h.f===8&&h.r===3)h.x=B.c_k}break
default:if(D.i.ag(h.f,8)===0)h.x=B.uR
break}},
fZ(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o6,a0=e===B.bW
e=g.f
if(e===1)x=B.eP
else if(e===2)x=B.fd
else{if(e===4)e=B.fe
else if(d&&e===16)e=B.he
else if(d&&e===32)e=B.hU
else if(d&&e===64)e=B.iX
else if(a0&&e===8)e=B.iY
else if(a0&&e===16)e=B.iZ
else if(a0&&e===32)e=B.j_
else if(e===16)e=B.cS
else e=e===32?B.hV:B.aI
x=e}w=g.go!=null&&g.d===B.Cn
v=w?3:g.r
e=g.b
u=A.it(f,f,x,0,B.bS,g.c,f,0,v,f,x,e,w)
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
e.oh(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aNY(a2,u,h,j);++h;++i}++j}return u},
aNY(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Ck){a8.aNI(b0,b1,b2,b3)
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
v=A.cJi()
try{J.cY8(v,A.cA(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cf(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dd(new Uint8Array(p),!1,a9,0)
a8.ab4(b0,p,w.a)}else if(u===32946)w=A.dd(B.iK.Ac(b0.Fq(0,0,x)),!1,a9,0)
else if(u===8)w=A.dd(B.iK.Ac(b0.Fq(0,0,x)),!1,a9,0)
else if(u===6){a8.aYh(new A.Qk().fZ(0,y.D.a(b0.Fq(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cn("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
d=$.FT()[0]}else if(u===64)d=w.Ty()
else if(u===16){u=w.au()
r=$.ir
d=(r!=null?r:A.jc())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lM(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qv()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qu()[0]}else d=w.au()
else if(r===32)if(u===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lZ()[0]}else d=w.ad()
else d=0
if(a8.d===B.Cl){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lM(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qv()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qv()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qu()[0]}else a1=w.au()
if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qu()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lZ()[0]}else a1=w.ad()
if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lZ()[0]}else a2=w.ad()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eY(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FT()
a3=u[0]
r[0]=w.ad()
a4=u[0]
r[0]=w.ad()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Ty()
else if(u===16){u=w.au()
r=$.ir
a3=(r!=null?r:A.jc())[u]
u=w.au()
r=$.ir
a4=(r!=null?r:A.jc())[u]
u=w.au()
r=$.ir
a5=(r!=null?r:A.jc())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eY(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qv()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qv()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qv()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qu()[0]}else a3=w.au()
if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qu()[0]}else a4=w.au()
if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qu()[0]}else a5=w.au()}else if(r===32){if(u===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lZ()[0]}else a3=w.ad()
if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lZ()[0]}else a4=w.ad()
if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lZ()[0]}else a5=w.ad()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eY(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FT()
a3=u[0]
r[0]=w.ad()
a4=u[0]
r[0]=w.ad()
a5=u[0]
r[0]=w.ad()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Ty()
else if(u===16){u=w.au()
r=$.ir
a3=(r!=null?r:A.jc())[u]
u=w.au()
r=$.ir
a4=(r!=null?r:A.jc())[u]
u=w.au()
r=$.ir
a5=(r!=null?r:A.jc())[u]
u=w.au()
r=$.ir
a6=(r!=null?r:A.jc())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jX(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qv()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qv()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qv()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qv()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qu()[0]}else a3=w.au()
if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qu()[0]}else a4=w.au()
if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qu()[0]}else a5=w.au()
if(a8.w===B.bW){u=w.au()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qu()[0]}else a6=w.au()}else if(r===32){if(u===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lZ()[0]}else a3=w.ad()
if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lZ()[0]}else a4=w.ad()
if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lZ()[0]}else a5=w.ad()
if(a8.w===B.bW){u=w.ad()
r=$.im()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lZ()[0]}else a6=w.ad()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a7m){a7=A.cQk(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jX(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cn("Unsupported bitsPerSample: "+u))},
aYh(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dV(v,x,null)
if(u==null)u=new A.fg()
e.ue(v+f,w,u)}},
aNI(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.ag(a2,8)===0?D.i.b6(a2,8)*u:(D.i.b6(a2,8)+1)*u
x=A.dd(new Uint8Array(a2*u),!1,a1,0)
a0.ab4(a3,q,x.a)}else if(r===5){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
A.cJi().anL(0,A.cA(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cf(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cA3(a0.dx,a0.ax,a0.ay).beK(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cA3(a0.dx,a0.ax,a0.ay).beL(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cA3(a0.dx,a0.ax,a0.ay).beQ(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dd(B.iK.Ac(a3.Fq(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dd(B.iK.Ac(a3.Fq(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cn("Unsupported Compression Type: "+r))
k=new A.bq1(x)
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
a2=k.iH(1)
u=a4.a
if(a2===0){if(u!=null)u.eY(e,g,i,0,0)}else if(u!=null)u.eY(e,g,h,0,0)}k.c=0}},
ab4(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.ed(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.pe()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qv()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Or(d,e){var x=this.a
if(!x.aE(0,d))return e
x=x.h(0,d).o9(0)
x=x==null?null:x.F(0)
return x==null?0:x},
CH(d){return this.Or(d,0)},
Os(d){var x,w=this.a
if(!w.aE(0,d))return null
x=w.h(0,d)
w=x.o9(0)
w.toString
return C.zV(x.c,w.gvL(w),!0,y.p)}}
A.LI.prototype={
J(){return"TiffFormat."+this.b}}
A.lb.prototype={
J(){return"TiffPhotometricType."+this.b}}
A.tr.prototype={
J(){return"TiffImageType."+this.b}}
A.bq4.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.b7W.prototype={
anL(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bT(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cn("Invalid LZW Data"))
r.aez()
r.d=r.c=0
v=r.XH()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.aez()
v=r.XH()
r.as=0
if(v===257)break
J.cf(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.ad4(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cf(r.r,r.w++,w[s])
r.a8F(u,w[r.as-1])}else{r.ad4(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cf(r.r,r.w++,w[s])
J.cf(r.r,r.w++,w[r.as-1])
r.a8F(u,w[r.as-1])}u=v}v=r.XH()}},
a8F(d,e){var x,w=this,v=w.y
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
ad4(d){var x,w,v,u,t,s,r=this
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
XH(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fS(t.c,s)&B.aUl[w-9]},
aez(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.ct.it(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bq2.prototype={
kh(d){var x=this,w=A.dd(d,!1,null,0)
x.c=w
w=x.Zt(w)
x.a=w
if(w!=null)x.b=A.cxK(A.dd(d,!1,null,0))
return x.a},
jy(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.fZ(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lt(d,e,f){var x=this,w=A.dd(e,!1,null,0)
x.c=w
w=x.Zt(w)
x.a=w
if(w==null)return null
return x.jy(0)},
Zt(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bq4(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.ad()
t=A.cA(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.awl(C.O(v,s),B.Cm,B.a7k,B.c_l)
r.aIP(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ad()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.brk.prototype={
J_(){var x,w=this.a,v=w.ql()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.ql()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
ni(d){var x,w,v,u=this,t=null
if(!u.aRs())return t
x=u.b
w=x.a
u.d=A.it(t,t,B.aI,0,B.bS,x.b,t,0,4,t,B.aI,w,!1)
u.aXz()
if(!u.b1l())return t
x=x.w
if(x.length!==0){v=A.dd(new C.bQ(x),!1,t,0)
x=u.d
x.toString
x.e=A.cxK(v)}return u.d},
aRs(){var x,w,v,u,t=this
if(!t.J_())return!1
t.fr=A.dau()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.ax_(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cMT(x.iz(u))
t.c=u
x.d+=v.d
u.fE(1)
t.c.fE(1)
t.b1u(t.x,t.fr)
t.b1k()
if(!t.b1q(x))return!1
t.b1s()
t.c.fE(1)
t.b1r()
return!0},
b1u(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fE(1)!==0
d.a=t
if(t){d.b=u.c.fE(1)!==0
if(u.c.fE(1)!==0){d.c=u.c.fE(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fE(1)!==0){w=u.c
v=w.fE(7)
w=w.fE(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fE(1)!==0){w=u.c
v=w.fE(6)
w=w.fE(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fE(1)!==0?u.c.fE(8):255
t.$flags&2&&C.I(t)
t[x]=w}}else d.b=!1
return!0},
b1k(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fE(1)!==0
t.b=u.c.fE(6)
t.c=u.c.fE(3)
s=u.c.fE(1)!==0
t.d=s
if(s)if(u.c.fE(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fE(1)!==0){w=u.c
v=w.fE(6)
w=w.fE(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fE(1)!==0){w=u.c
v=w.fE(6)
w=w.fE(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bA=s
return!0},
b1q(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ei(1,p.fE(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.M8(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a5z(d.z_(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cMT(d.z_(q-w,d.d-d.b+w))
return w<q},
b1s(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fE(7)
w=i.c.fE(1)!==0?i.c.FI(4):0
v=i.c.fE(1)!==0?i.c.FI(4):0
u=i.c.fE(1)!==0?i.c.FI(4):0
t=i.c.fE(1)!==0?i.c.FI(4):0
s=i.c.fE(1)!==0?i.c.FI(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.z4[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.z6[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.z4[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.z6[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.z4[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.z6[j]}},
b1r(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hZ(B.bi1[x][w][v][u])!==0?r.c.fE(8):B.aTM[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fE(1)!==0
r.fx=t
if(t)r.fy=r.c.fE(8)},
b2n(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bA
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
aXz(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ab=j
x=J.ke(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.LW(),new A.LW()],j)
m.C=x
j=m.at
j.toString
x=J.ke(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.ax0(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bA
t.toString
s=B.yj[t]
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
k=m.bA
k.toString
o=B.yj[k]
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
x=J.ke(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.awY()
m.k3=x
k=m.at
k.toString
x=J.ke(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.awZ(j,new Uint8Array(16))}m.bN=x
k=m.at
k.toString
m.k4=C.c9(k,l,!1,y.B)
m.b2n()
A.d9W()
m.e=new A.brl()
return!0},
b1l(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
u=u.hZ(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hZ(o.a[1]):2+t.hZ(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hZ(t)!==0}else n=!1
j.b1p()
if(!n)n=j.b1t(q,s)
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
D.T.it(x,0,4,0)
j.y1=0
j.b3x()
u=j.bA
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aQt(k))return!1
u=++j.y2}return!0},
b3x(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.dd(a5,!1,a3,40)
w=A.dd(a2.ok,!1,a3,584)
v=A.dd(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bN
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.qe(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qe(q,4,w,t)
v.qe(q,4,v,t)}}else{for(r=0;r<16;++r)J.cf(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cf(w.a,w.d+t,129)
J.cf(v.a,v.d+t,129)}if(a5){J.cf(v.a,v.d+-33,129)
J.cf(w.a,w.d+-33,129)
J.cf(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xV(-32,16,p.a)
w.xV(-32,8,p.b)
v.xV(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.vX(t,q,q+21,127)
q=w.a
t=w.d+-33
J.vX(q,t,t+9,127)
t=v.a
q=v.d+-33
J.vX(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cA(x,a3,-16)
l=m.KW()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.vX(q,k,k+4,t)}else m.xV(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cA(x,a3,B.TY[i])
B.bdS[t[i]].$1(h)
n.toString
q=i*16
a2.abz(n,new A.mO(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cMW(u,a4,s.c[0])
t.toString
B.bjS[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cA(x,a3,B.TY[i])
n.toString
t=i*16
a2.abz(n,new A.mO(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cMW(u,a4,s.d)
q.toString
B.Q7[q].$1(w)
B.Q7[q].$1(v)
q=Math.min(384,384)
g=new A.mO(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.u1(g,w)
k.u1(A.cA(g,a3,16),A.cA(w,a3,4))
f=A.cA(g,a3,32)
e=A.cA(w,a3,128)
k.u1(f,e)
k.u1(A.cA(f,a3,16),A.cA(e,a3,4))}else{k===$&&C.a()
k.atB(g,w)}}d=new A.mO(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.u1(d,v)
q.u1(A.cA(d,a3,16),A.cA(v,a3,4))
t=A.cA(d,a3,32)
k=A.cA(v,a3,128)
q.u1(t,k)
q.u1(A.cA(t,a3,16),A.cA(k,a3,4))}else{q===$&&C.a()
q.atB(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dW(p.a,0,16,x.h6(),480)
D.T.dW(p.b,0,8,w.h6(),224)
D.T.dW(p.c,0,8,v.h6(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.qe(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.qe(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.qe(a1+r*t,8,v,k)}++u}},
abz(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bpC(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.brn(f,0,w+u,s,t)
A.brn(f,1,w+v,s,t)
A.brn(f,2,w-v,s,t)
A.brn(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.KZ(e,f)
break
default:break}},
aOY(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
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
x.a6Z(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aBB(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a7_(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aBC(w,k,u)}}else{t=m.R8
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
x.Cm(w,1,k,16,s,v,p)
t.toString
x.Cm(r,1,t,8,s,v,p)
x.Cm(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bhE(w,k,u,v,p)
t.toString
o=A.cA(r,l,4)
n=A.cA(q,l,4)
x.Cl(o,1,t,8,u,v,p)
x.Cl(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Cm(w,k,1,16,s,v,p)
t.toString
x.Cm(r,t,1,8,s,v,p)
x.Cm(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bpV(w,k,u,v,p)
t.toString
x=4*t
o=A.cA(r,l,x)
n=A.cA(q,l,x)
j.Cl(o,t,1,8,u,v,p)
j.Cl(n,t,1,8,u,v,p)}}},
aQf(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aOY(x,w.y2);++x}},
aQt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bA
e.toString
x=B.yj[e]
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
if(d)g.aQf()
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
if(g.ab!=null&&o<n){m=g.xr=g.aO0(o,n-o)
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
g.b2D(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.qe(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.qe(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.qe(s,v,q,8*m)}return!0},
b2D(d,e,f,g){if(f<=0||g<=0)return!1
this.aPK(e,f,g)
this.aPJ(e,f,g)
return!0},
Wt(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Py(d,e,f,g){var x=19077*d
g.m(0,0,this.Wt(x+26149*f+-3644112))
g.m(0,1,this.Wt(x-6419*e-13320*f+2229552))
g.m(0,2,this.Wt(x+33050*e+-4527440))},
Ph(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.brx(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Py(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.Py(w,a4&255,a4>>>16,b2)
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
J.cf(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cf(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cf(j.a,j.d+2,h)
J.cf(j.a,j.d+3,255)
n=J.K(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cA(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cf(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cf(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cf(i.a,i.d+2,h)
J.cf(i.a,i.d+3,255)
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
J.cf(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cf(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cf(k.a,k.d+2,h)
J.cf(k.a,k.d+3,255)
w=J.K(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cA(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cf(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cf(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cf(j.a,j.d+2,h)
J.cf(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cA(b1,e,o)
f.Py(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cA(b2,e,o)
f.Py(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aPJ(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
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
q=q==null?null:q.dV(s,u,null);(q==null?new A.fg():q).saL(0,r)}x.d=x.d+o.a}},
aPK(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dd(J.dV(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.Ph(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Ph(j,x,r,q,w,v,A.cA(i,k,-s),i,e)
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
l.Ph(A.cA(x,k,-n),x,r,q,w,v,A.cA(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xV(0,e,x)
l.rx.xV(0,t,w)
l.ry.xV(0,t,v);--p}else if((u&1)===0)l.Ph(x,k,w,v,w,v,A.cA(i,k,s),k,e)
return p},
aO0(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.ab
w=new A.bse(x,m,l)
v=x.cs()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge4())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.axi(B.oa,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.awW(x,s)
s=r.d=J.dV(D.ct.gal(s),0,null)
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
u=new A.an6(r,t,n,u)
u.db=m
w.x=u
u.GA(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a81&&n.aY1()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ag(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pf(D.T.gal(x),0,null)}else{w.y=!1
w.x.a8Q()}}else w.r=1
o.a6=w}n=o.a6
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.IZ(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.dd(n,!1,null,d*m)},
b1t(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bN
a3===$&&C.a()
w=a3[a1.y1]
v=A.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bkX(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.XE(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b86(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cf(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.XE(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.ik(a4.a,a3)
l=D.i.ik(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.XE(a5,a2[2],i+(m&1),x.c,0,v)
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
b86(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.cf(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cf(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cf(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cf(e.a,e.d+(p+48),u)
p+=64}},
aRx(d,e){var x,w,v,u,t,s
if(d.hZ(e[3])===0)x=d.hZ(e[4])===0?2:3+d.hZ(e[5])
else if(d.hZ(e[6])===0)x=d.hZ(e[7])===0?5+d.hZ(159):7+2*d.hZ(165)+d.hZ(145)
else{w=d.hZ(e[8])
v=2*w+d.hZ(e[9+w])
u=B.b43[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hZ(u[s])
x+=3+D.i.ei(8,v)}return x},
XE(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hZ(p[0])===0)return h
for(;d.hZ(p[1])===0;){++h
p=e[B.SJ[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.SJ[x]].a
if(d.hZ(p[2])===0){p=w[1]
v=1}else{v=this.aRx(d,p)
p=w[2]}u=B.bcC[h]
t=d.b
t===$&&C.a()
s=d.a9c(D.i.Y(t,1))
t=d.b
r=B.S_[t]
d.b=B.RW[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cf(i.a,i.d+u,t*q)}return 16},
b1p(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bN
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hZ(145)===0
x.b=n
if(!n){if(o.c.hZ(156)!==0)w=o.c.hZ(128)!==0?1:3
else w=o.c.hZ(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.T.it(l,m,m+4,w)
D.T.it(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bcP[l[j]][w]
q=B.QL[o.c.hZ(r[0])]
for(;q>0;)q=B.QL[2*q+o.c.hZ(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.T.dW(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hZ(142)===0)n=0
else if(o.c.hZ(114)===0)n=2
else n=o.c.hZ(183)!==0?1:3
x.d=n}}
A.a5z.prototype={
fE(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eC(this.hZ(128),w))>>>0
return x},
FI(d){var x=this.fE(d)
return this.fE(1)===1?-x:x},
hZ(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a9c(D.i.Y(v*d,8))
if(w.b<=126)w.b5U()
return x},
a9c(d){var x,w,v,u,t,s=this,r=s.d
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
s.c=r-D.i.eC(w,t)
return 1}else{s.b=d
return 0}},
b5U(){var x,w=this,v=w.b
v===$&&C.a()
x=B.S_[v]
w.b=B.RW[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.brl.prototype={
a7_(d,e,f){var x,w=A.cA(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.afy(w,e,f))this.N6(w,e)}},
a6Z(d,e,f){var x,w=A.cA(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.afy(w,1,f))this.N6(w,1)}},
aBC(d,e,f){var x,w,v=A.cA(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a7_(v,e,f)}},
aBB(d,e,f){var x,w=A.cA(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a6Z(w,e,f)}},
bpV(d,e,f,g,h){var x,w,v=A.cA(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Cl(v,e,1,16,f,g,h)}},
bhE(d,e,f,g,h){var x,w=A.cA(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Cl(w,1,e,16,f,g,h)}},
Cm(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cA(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.afz(h,e,a0,a1))if(this.aeb(h,e,a2))this.N6(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cvS()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qt()[255+s+i]
J.cf(h.a,h.d+x,m)
m=$.qt()[255+r+j]
J.cf(h.a,h.d+w,m)
m=$.qt()[255+q+k]
J.cf(h.a,h.d+v,m)
m=$.qt()[255+p-k]
J.cf(h.a,h.d,m)
m=$.qt()[255+o-j]
J.cf(h.a,h.d+e,m)
m=$.qt()[255+n-i]
J.cf(h.a,h.d+u,m)}h.d+=f}},
Cl(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cA(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.afz(k,e,h,i))if(this.aeb(k,e,j))this.N6(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cvT()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qt()[255+u+l]
J.cf(k.a,k.d+x,o)
o=$.qt()[255+t+m]
J.cf(k.a,k.d+w,o)
o=$.qt()[255+s-n]
J.cf(k.a,k.d,o)
o=$.qt()[255+r-l]
J.cf(k.a,k.d+e,o)}k.d+=f}},
N6(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cvS()[1020+x-t],r=$.cvT(),q=r[112+D.i.ke(D.i.Y(s+4,3),32)],p=r[112+D.i.ke(D.i.Y(s+3,3),32)]
d.m(0,w,$.qt()[255+v+p])
d.m(0,0,$.qt()[255+u-q])},
aeb(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aQF()
return t[255+x-w]>f||t[255+u-v]>f},
afy(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aQF()[255+w-v]+$.cvR()[255+x-u]<=f},
afz(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aQF(),o=255+v
if(2*p[255+u-t]+$.cvR()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
u1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.EM(e,l,0,0,t+n)
A.EM(e,l,1,0,s+o)
A.EM(e,l,2,0,s-o)
A.EM(e,l,3,0,t-n);++w
l+=32}},
bpC(d,e,f,g){this.u1(e,f)
if(g)this.u1(A.cA(e,null,16),A.cA(f,null,4))},
KZ(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.EM(e,0,w,x,v)},
atB(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.KZ(d,e)
if(J.K(d.a,d.d+16)!==0)x.KZ(A.cA(d,w,16),A.cA(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.KZ(A.cA(d,w,32),A.cA(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.KZ(A.cA(d,w,48),A.cA(e,w,132))}}
A.brq.prototype={}
A.bru.prototype={}
A.brw.prototype={}
A.a5y.prototype={}
A.brv.prototype={}
A.brm.prototype={}
A.LW.prototype={}
A.awY.prototype={}
A.ax_.prototype={}
A.awZ.prototype={}
A.ax0.prototype={}
A.a5A.prototype={
J_(){var x,w=this.b
if(w.iH(8)!==47)return!1
x=this.c
x.f=B.v0
x.a=w.iH(14)+1
x.b=w.iH(14)+1
x.d=w.iH(1)!==0
if(w.iH(3)!==0)return!1
return!0},
ni(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.J_())return r
x=s.c
s.GA(x.a,x.b,!0)
s.a8Q()
w=x.a
s.d=A.it(r,r,B.aI,0,B.bS,x.b,r,0,4,r,B.aI,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.WR(w,v,u,u,s.gb2t()))return r
x=x.w
if(x.length!==0){t=A.dd(new C.bQ(x),!1,r,0)
x=s.d
x.toString
x.e=A.cxK(t)}return s.d},
a8Q(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dV(D.ct.gal(x),0,null)
w.cx=v
return!0},
b3p(d){var x,w,v,u=this,t=u.b,s=t.iH(2),r=u.ay,q=D.i.ei(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.awX(B.a80)
u.ax.push(x)
r=B.bjc[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iH(3)+2
x.e=t
x.d=u.GA(A.EN(x.b,t),A.EN(x.c,x.e),!1)
break
case 3:w=t.iH(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.EN(x.b,v)
x.e=v
x.d=u.GA(w,1,!1)
u.aQ0(w,x)
break
case 2:break
default:throw C.t(A.cn("Invalid WebP transform type: "+s))}return!0},
GA(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iH(1)!==0;){t=C.b([u,v],w)
if(!p.b3p(t))throw C.t(A.cn("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iH(1)!==0){s=x.iH(4)
if(!(s>=1&&s<=11))throw C.t(A.cn("Invalid Color Cache"))}else s=0
if(!p.b3d(u,v,s,f))throw C.t(A.cn("Invalid Huffman Codes"))
if(s>0){x=D.i.ei(1,s)
p.r=x
p.w=new A.brr(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.EN(u,r)
p.x=r===0?4294967295:D.i.ei(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.WR(q,u,v,v,null))throw C.t(A.cn("Failed to decode image data."))
p.e=0
return q},
WR(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fQ(a1,a9),a3=D.i.ag(a1,a9),a4=a0.acF(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.GU(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zB()
r=a4.a
o=r[0].y5(u)
n=0
if(o<256){m=r[1].y5(u)
if(u.a>=32)u.zB()
l=A.cSn(r[2].y5(u),o,m,r[3].y5(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ag(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fS(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Np(o-256)
g=r[4].y5(u)
if(u.a>=32)u.zB()
f=a0.ags(a9,a0.Np(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ag(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.GU(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fS(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fS(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.I(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.I(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ag(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fS(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aY1(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aQ6(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a8Z(p,x.a*q)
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
aNE(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fQ(n,d),l=D.i.ag(n,d),k=o.acF(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.GU(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zB()
x=k.a
v=x[0].y5(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ag(m,16)===0)o.Xj(m)
l=0}}else if(v<280){u=o.Np(v-256)
t=x[4].y5(n)
if(n.a>=32)n.zB()
s=o.ags(d,o.Np(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ag(m,16)===0)o.Xj(m)}if(j<h&&(l&g)>>>0!==0){w=o.GU(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.Xj(m)
o.e=j
return!0},
Xj(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dd(t,!1,null,r*w)
u.ax[0].bcb(w,w+s,x,v)}u.f=d},
b2u(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a8Z(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jX(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a8Z(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.ct.dW(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bjI(q,p,x,w,x,o)}},
b3d(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iH(1)!==0){x=l.b.iH(3)+2
w=A.EN(d,x)
v=A.EN(e,x)
u=w*v
t=l.GA(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.ke(k,y.f)
for(p=0;p<k;++p)q[p]=A.d2A()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b8t[n]
if(n===0&&o)m+=D.i.ei(1,f)
if(!l.b3b(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b3b(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iH(1)!==0){x=y.t
w=C.b([0,0],x)
v=C.b([0,0],x)
u=C.b([0,0],x)
t=o.iH(1)+1
w[0]=o.iH(o.iH(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iH(8)
v[1]=1
u[1]=x}s=e.bbp(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iH(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bc0[p]]=o.iH(3)
s=this.b3c(r,d,u)
if(s)s=e.amc(u,d)}return s},
b3c(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cI9()
if(!j.amc(d,19))return!1
x=this.b
if(x.iH(1)!==0){w=2+x.iH(2+2*x.iH(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zB()
r=j.y5(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aHZ[p]
n=B.aNE[p]
m=x.iH(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Np(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ei(2+(d&1),x)+this.b.iH(x)+1},
ags(d,e){var x,w
if(e>120)return e-120
else{x=B.b8Q[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aQ0(d,e){var x,w,v,u,t,s,r=D.i.ei(1,D.i.ik(8,e.e)),q=new Uint32Array(r),p=e.d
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
GU(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
acF(d,e){var x=this,w=x.GU(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.an6.prototype={
bgS(d){return this.aQ6(d)}}
A.awW.prototype={
ask(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fS(x[0],v)+((x[1]&B.zn[v])>>>0)*(B.zn[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fS(x[1],v-32)}return w},
iH(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.ask()
x=B.zn[d]
w.a+=d
w.zB()
return(v&x)>>>0}else throw C.t(A.cn("Not enough data in input."))},
zB(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.brr.prototype={}
A.LX.prototype={
J(){return"VP8LImageTransformType."+this.b}}
A.awX.prototype={
bjI(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.bao(h,i,i+(e-d)*s)
break
case 0:t.bnm(d,e,h,i)
if(e!==t.c){x=i-s
D.ct.dW(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bcc(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.EN(s,t.e)
u=i+w*s-v
D.ct.dW(h,u,u+v,f,i)
t.amQ(d,e,f,u,h,i)}else t.amQ(d,e,f,g,h,i)
break}},
bcb(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ik(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ei(1,r)-1
w=D.i.ei(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cf(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cf(g.a,g.d,r>>>8&255);++g.d}},
amQ(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ik(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ei(1,p)-1
w=D.i.ei(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.ik(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
bcc(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ei(1,e)-1,a0=A.EN(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.pe()
o.$flags&2&&C.I(o)
o[0]=p
p=$.qv()
n=p[0]
o[0]=q
m=p[0]
l=$.aQI()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cvV()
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
bnm(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.brs(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.brs(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ei(1,w)-1
u=A.EN(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.brs(f,g,f[g-n])
r=t+1
q=$.cMV[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cMV[o.d[r]>>>8&15]
r=p}w=g+x
A.brs(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
bao(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bse.prototype={
ge4(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
IZ(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge4())return!1
x=B.bk2[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dW(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aNE(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.WR(s,t.a,t.b,w,u.gbgR())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aOr(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aOr(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a5J.prototype={
aIS(d,e){var x=this,w=d.cs()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.an7.prototype={}
A.amk.prototype={
a01(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.it(w.a,0,128,255)
return!0},
amc(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a01(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.VY(w,0,0)}u=new Int32Array(e)
if(!s.aXd(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.VY(v,u[v],t))return!1}return s.f===s.e},
bbp(d,e,f,g,h){var x,w,v,u=this
if(!u.a01(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.VY(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
y5(d){var x,w,v=this,u=d.ask(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.afB(x))
d.a=t
return v.d[x<<1>>>0]},
VY(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.ahx(e,f)
for(w=D.i.eC(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eC(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.ahx(D.i.n5(e,f-7),7)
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
w[x]=o}}if(l.b_0(o))l.b_1(o,0)
else if(l.afB(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
ahx(d,e){return D.i.fS((B.U6[d&15]<<4|B.U6[D.i.Y(d,4)])>>>0,8-e)},
b_1(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
afB(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
b_0(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aXd(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.ZZ.prototype={
h(d,e){return this.a[e]}}
A.Ti.prototype={
J(){return"WebPFormat."+this.b}}
A.axi.prototype={
gbY(d){return this.a},
gbw(d){return this.b}}
A.an8.prototype={}
A.axh.prototype={
EG(d){var x=A.dd(d,!1,null,0)
this.b=x
if(!this.acB(x))return!1
return!0},
kh(d){var x,w=this,v=null,u=A.dd(d,!1,v,0)
w.b=u
if(!w.acB(u))return v
u=new A.an8(B.oa,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.ala(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cAm(x,u).J_())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cAk(x,u).J_())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cn("Unknown format for WebP"))}},
jy(d){var x,w,v,u,t=this,s=t.b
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
return t.ab1(s.z_(x,w),d)}w=x.f
if(w===B.v0){u=s.z_(x.ch,x.ay)
s=t.a
s.toString
return A.cAm(u,s).ni(0)}else if(w===B.CW){u=s.z_(x.ch,x.ay)
s=t.a
s.toString
return A.cAk(u,s).ni(0)}return null},
lt(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.kh(e)==null)return o
x=p.a.e
if(!x)return p.jy(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jy(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.go7()
q=t.a
q=q==null?o:q.gdv()
if(q==null)q=B.aI
v=A.it(o,o,q,t.y,B.bS,x,o,0,r,o,B.aI,s,!1)
w=v}else{w=A.D2(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mI(0,o)}}A.cC1(w,t,B.vQ,o,o,f.a,f.b,o,o,o,o)
v.mE(w)}return v},
ab1(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.an8(B.oa,t)
if(!this.ala(d,s))return u
if(s.f===B.oa)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.ab1(d.z_(t,x),e)}else{v=d.z_(s.ch,s.ay)
t=s.f
if(t===B.v0)return A.cAm(v,s).ni(0)
else if(t===B.CW)return A.cAk(v,s).ni(0)}return u},
acB(d){if(d.iJ(4)!=="RIFF")return!1
d.ad()
if(d.iJ(4)!=="WEBP")return!1
return!0},
ala(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iJ(4)
u=d.ad()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aS2(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.CW
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.v0
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.am(s)
o=p.gA(s)
p=p.gA(s)
s=new A.mO(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c21
n=d.ad()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.GI(s)
d.au()
break
case"ANMF":if(!this.aQZ(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iz(u)
d.d=d.d+(m.c-m.d)
m.h6()
break
case"EXIF":e.toString
e.w=d.iJ(u)
break
case"XMP ":e.toString
d.iJ(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.oa},
aS2(d,e){var x,w,v,u,t=d.cs()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.ql()!==0)return!1
v=d.ql()
u=d.ql()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aQZ(d,e,f){var x,w=d.ql(),v=d.ql()
d.ql()
d.ql()
x=new A.an7(w*2,v*2,d.ql())
x.aIS(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b4F.prototype={
J(){return"IccProfileCompression."+this.b}}
A.a_d.prototype={
bcl(){var x,w=this
if(w.b===B.xX)return w.c
x=B.we.aoH(w.c,null)
w.c=x
w.b=B.xX
return x}}
A.alt.prototype={
J(){return"FrameType."+this.b}}
A.nq.prototype={
gj9(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aIl(d,e,f,g){var x,w,v,u=this,t=d.gdv(),s=d.go7(),r=d.a
u.aaN(g,e,t,s,r==null?null:r.geI())
t=d.b
if(t!=null)u.b=C.ji(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.ji(t,s,s)}u.gj9().push(u)
if(!f){x=d.gj9().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mE(A.PO((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aIj(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.ji(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.ji(s,x,x)}t.gj9().push(t)
if(!e&&d.gj9().length>1){w=d.gj9().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mE(A.D2((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aIk(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj9().push(i)
if(a6>4)throw C.t(A.cn("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wk
else if(a6===4)a7=E.wj
else{x=a6===1?E.EP:E.EO
a7=x}if(a6===1)a7=E.EP
else if(a6===2)a7=E.EO
else if(a6===3){if(a7!==E.wk&&a7!==E.EN)a7=E.wk}else if(a6===4)if(a7!==E.EK&&a7!==E.wj&&a7!==E.EL&&a7!==E.EM)a7=E.wj
i.ael(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.io(x.gal(x))
v=J.dV(e,f,null)
if(h===B.eP)b0=D.k.hr(b2*a6/8)
else if(h===B.fd){x=D.k.hr(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fe)x=D.k.hr(x/2)
else{u=E.bEe.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpa()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hn(w,r,o,C.awE(v,q,q+s))}if(a6===3&&a7===E.EN)for(x=i.a,x=x.ga7(x);x.v();){n=x.gP(x)
m=n.gaA(n)
n.saA(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.EL)for(x=i.a,x=x.ga7(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
n.saA(0,n.gaL(n))
n.saM(k)
n.saN(0,l)
n.saL(0,m)}else if(x&&a7===E.EM)for(x=i.a,x=x.ga7(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
n.saA(0,n.gaL(n))
n.saM(m)
n.saN(0,l)
n.saL(0,k)}else if(x&&a7===E.EK)for(x=i.a,x=x.ga7(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaL(n)
n.saA(0,k)
n.saM(l)
n.saN(0,m)
n.saL(0,j)}}},
mE(d){var x=this
if(d==null)d=A.D2(x,!0,!0)
d.z=x.gj9().length
if(D.f.gaI(x.gj9())!==d)x.gj9().push(d)
return d},
Da(){return this.mE(null)},
ael(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.YZ(f)
x=!1
if(j==null)if(l)x=w.gdv()===B.eP||w.gdv()===B.fd||w.gdv()===B.fe||w.gdv()===B.aI||w.gdv()===B.cS
w.aaN(d,e,g,i,x?w.aN9(g,k,i):j)},
aaN(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hr(d*g/8)
w=new A.PT($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hr(d/8)
w=new A.PT($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hr(d*(g<<1>>>0)/8)
w=new A.PV($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hr(d/4)
w=new A.PV($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hr(d*1.5):D.k.hr(d/2)
w=new A.PX($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hr(d/2)
w=new A.PX($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cIr(d,e,g)
else v.a=new A.PY(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.PU(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.PU(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d3a(d,e,g)
break
case 6:v.a=new A.a_m(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.a_k(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.a_l(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d38(d,e,g)
break
case 10:v.a=A.d39(d,e,g)
break
case 11:v.a=new A.a_j(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gbY(0)+", "+x.gbw(0)+", "+x.gdv().b+", "+x.go7()+")"},
gbY(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbw(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdv(){var x=this.a
x=x==null?null:x.gdv()
return x==null?B.aI:x},
gtu(){var x=this.e
return x==null?this.e=new A.Pd(C.O(y.N,y.P)):x},
aAt(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
ga7(d){var x=this.a
return x.ga7(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h6(){var x=this.a
x=x==null?null:J.io(x.gal(x))
return x==null?J.io(this.gal(0)):x},
go7(){var x=this.a
x=x==null?null:x.geI()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goX(){var x=this.a
return(x==null?null:x.geI())!=null},
glY(){var x=this.a
x=x==null?null:x.glY()
return x==null?0:x},
aqB(d,e){return d>=0&&e>=0&&d<this.gbY(0)&&e<this.gbw(0)},
n1(d,e,f,g){var x=this.a
x=x==null?null:x.n1(d,e,f,g)
if(x==null)x=new A.z3(new Uint8Array(0))
return x},
dV(d,e,f){var x=this.a
x=x==null?null:x.dV(d,e,f)
return x==null?new A.fg():x},
n3(d,e){return this.dV(d,e,null)},
jV(d,e){if(d<0||d>=this.gbY(0)||e<0||e>=this.gbw(0))return new A.fg()
return this.dV(d,e,null)},
azj(d,e,f){switch(f.a){case 0:return this.jV(D.k.F(d),D.k.F(e))
case 1:case 3:return this.azk(d,e)
case 2:return this.azi(d,e)}},
azk(d,e){var x,w,v,u,t,s,r=this,q=D.k.F(d),p=q-(d>=0?0:1),o=p+1
q=D.k.F(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b5t(d-p,e-x)
v=r.jV(p,x)
u=w>=r.gbw(0)?v:r.jV(p,w)
t=o>=r.gbY(0)?v:r.jV(o,x)
s=o>=r.gbY(0)||w>=r.gbw(0)?v:r.jV(o,w)
return r.n1(q.$4(v.gaA(v),t.gaA(t),u.gaA(u),s.gaA(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)))},
azi(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.F(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.F(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b5s()
r=c4.jV(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jV(c7,w)
n=q?r:c4.jV(c6,w)
m=w<0
l=m||c8>=c4.gbY(0)?r:c4.jV(c8,w)
k=c9>=c4.gbY(0)||m?r:c4.jV(c9,w)
j=c5.$5(t,o.gaA(o),n.gaA(n),l.gaA(l),k.gaA(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaL(o),n.gaL(n),l.gaL(l),k.gaL(k))
f=q?r:c4.jV(c7,x)
e=c8>=c4.gbY(0)?r:c4.jV(c8,x)
d=c9>=c4.gbY(0)?r:c4.jV(c9,x)
a0=c5.$5(t,f.gaA(f),r.gaA(r),e.gaA(e),d.gaA(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaL(f),r.gaL(r),e.gaL(e),d.gaL(d))
a4=!p||v>=c4.gbw(0)?r:c4.jV(c7,v)
a5=v>=c4.gbw(0)?r:c4.jV(c6,v)
a6=c8>=c4.gbY(0)||v>=c4.gbw(0)?r:c4.jV(c8,v)
a7=c9>=c4.gbY(0)||v>=c4.gbw(0)?r:c4.jV(c9,v)
a8=c5.$5(t,a4.gaA(a4),a5.gaA(a5),a6.gaA(a6),a7.gaA(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaL(a4),a5.gaL(a5),a6.gaL(a6),a7.gaL(a7))
b2=!p||u>=c4.gbw(0)?r:c4.jV(c7,u)
b3=u>=c4.gbw(0)?r:c4.jV(c6,u)
b4=c8>=c4.gbY(0)||u>=c4.gbw(0)?r:c4.jV(c8,u)
b5=c9>=c4.gbY(0)||u>=c4.gbw(0)?r:c4.jV(c9,u)
b6=c5.$5(t,b2.gaA(b2),b3.gaA(b3),b4.gaA(b4),b5.gaA(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaL(b2),b3.gaL(b3),b4.gaL(b4),b5.gaL(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n1(D.k.F(c0),D.k.F(c1),D.k.F(c2),D.k.F(c3))},
ue(d,e,f){var x
if(y.C.b(f))if(f.geP(f).geI()!=null)if(this.goX()){x=this.a
if(x!=null)x.eY(d,e,f.ge3(f),0,0)
return}x=this.a
if(x!=null)x.jX(d,e,f.gaA(f),f.gaM(),f.gaN(f),f.gaL(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mI(d,e){var x=this.a
return x==null?null:x.mI(0,e)},
aw(d){return this.mI(0,null)},
a1a(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdv()
if(a6==null)a6=a2.go7()
x=B.a0q.h(0,a4)
w=!1
if(a4===a2.gdv())if(a6===a2.go7()){v=a2.a
w=(v==null?a3:v.geI())==null}if(w)return A.D2(a2,!1,!1)
for(w=a2.gj9(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a2)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.YZ(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.a_d(l,k,new Uint8Array(m.subarray(0,C.vK(0,a3,m.length))))}l=q.w
k=q.r
j=A.it(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aI,n,!1)
p=q.d
j.d=p!=null?C.ji(p,u,u):a3
if(s!=null)s.mE(j)
else s=j
p=j.a
i=p==null?a3:p.geI()
p=j.a
p=p==null?a3:p.geI()
h=p==null?a3:p.gdv()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dV(0,0,a3)
if(f==null)f=new A.fg()
for(p=j.a,p=p.ga7(p),e=a3,d=0;p.v();){a0=p.gP(p)
a1=A.cSn(D.k.eE(f.ghV()*255),D.k.eE(f.ghI()*255),D.k.eE(f.ghR()*255),0)
if(g.aE(0,a1)){o=g.h(0,a1)
o.toString
a0.se3(0,o)}else{g.m(0,a1,d)
a0.se3(0,d)
e=A.qr(f,x,h,a6,e)
i.oh(d,e.gaA(e),e.gaM(),e.gaN(e));++d}f.v()}}else{f=p==null?a3:p.dV(0,0,a3)
if(f==null)f=new A.fg()
for(p=j.a,p=p.ga7(p);p.v();){A.qr(f,x,a3,a3,p.gP(p))
f.v()}}if(a5)break}s.toString
return s},
mK(d){return this.a1a(d,!1,null)},
a18(d){return this.a1a(null,!1,d)},
baB(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dj(d,d.r,d.e,C.F(d).i("dj<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aN9(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cS?w:256
return new A.uO(new Uint8Array(x*f),x,f)
case 4:x=d===B.cS?w:256
return new A.arc(new Uint16Array(x*f),x,f)
case 5:x=d===B.cS?w:256
return new A.a1t(new Uint32Array(x*f),x,f)
case 6:x=d===B.cS?w:256
return new A.ara(new Int8Array(x*f),x,f)
case 7:x=d===B.cS?w:256
return new A.ar8(new Int16Array(x*f),x,f)
case 8:x=d===B.cS?w:256
return new A.ar9(new Int32Array(x*f),x,f)
case 9:x=d===B.cS?w:256
return new A.ar5(new Uint16Array(x*f),x,f)
case 10:x=d===B.cS?w:256
return new A.ar6(new Float32Array(x*f),x,f)
case 11:x=d===B.cS?w:256
return new A.ar7(new Float64Array(x*f),x,f)}}}
A.mK.prototype={
geI(){return null}}
A.PR.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cD(w))
return new A.PR(w,x.a,x.b,x.c)},
gdv(){return B.he},
gal(d){return D.dx.gal(this.d)},
glY(){return 16},
gpa(){return this.a*this.c*2},
ga7(d){return A.cz4(this)},
oe(d,e,f,g,h){return A.uT(A.cz4(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gqa(){return!0},
n1(d,e,f,g){var x=new Uint16Array(4),w=new A.Od(x)
x[0]=A.hp(d)
x[1]=A.hp(e)
x[2]=A.hp(f)
x[3]=A.hp(g)
x=w
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K0)||f.d!==this)f=A.cz4(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=A.hp(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hp(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hp(g)
if(x>2)v[w+2]=A.hp(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hp(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hp(g)
if(x>2){v[w+2]=A.hp(h)
if(x>3)v[w+3]=A.hp(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.PS.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cD(w))
return new A.PS(w,x.a,x.b,x.c)},
gdv(){return B.hU},
gal(d){return D.hm.gal(this.d)},
glY(){return 32},
ga7(d){return A.cz5(this)},
oe(d,e,f,g,h){return A.uT(A.cz5(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gpa(){return this.a*this.c*4},
gqa(){return!0},
n1(d,e,f,g){var x=new Float32Array(4),w=new A.Oe(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K1)||f.d!==this)f=A.cz5(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.a_j.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cD(w))
return new A.a_j(w,x.a,x.b,x.c)},
gdv(){return B.iX},
gal(d){return D.hn.gal(this.d)},
gA(d){return this.d.byteLength},
glY(){return 64},
ga7(d){return A.cz6(this)},
oe(d,e,f,g,h){return A.uT(A.cz6(this),e,f,g,h)},
gcf(){return 1},
gpa(){return this.a*this.c*8},
gqa(){return!0},
n1(d,e,f,g){var x=new Float64Array(4),w=new A.Of(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K2)||f.d!==this)f=A.cz6(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.a_k.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cD(w))
return new A.a_k(w,x.a,x.b,x.c)},
gdv(){return B.iZ},
gal(d){return D.ju.gal(this.d)},
ga7(d){return A.cz7(this)},
oe(d,e,f,g,h){return A.uT(A.cz7(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 32767},
gqa(){return!0},
glY(){return 16},
gpa(){return this.a*this.c*2},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int16Array(4),s=new A.Og(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K3)||f.d!==this)f=A.cz7(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.a_l.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cD(w))
return new A.a_l(w,x.a,x.b,x.c)},
gdv(){return B.j_},
gal(d){return D.de.gal(this.d)},
glY(){return 32},
gpa(){return this.a*this.c*4},
ga7(d){return A.cz8(this)},
oe(d,e,f,g,h){return A.uT(A.cz8(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 2147483647},
gqa(){return!0},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int32Array(4),s=new A.Oh(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K4)||f.d!==this)f=A.cz8(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.a_m.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cD(w))
return new A.a_m(w,x.a,x.b,x.c)},
gdv(){return B.iY},
gal(d){return D.jv.gal(this.d)},
gpa(){return this.a*this.c},
ga7(d){return A.cz9(this)},
oe(d,e,f,g,h){return A.uT(A.cz9(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 127},
gqa(){return!0},
glY(){return 8},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int8Array(4),s=new A.Oi(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K5)||f.d!==this)f=A.cz9(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.PT.prototype={
bqr(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cm()
this.d=x},
pN(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cD(v))}x=w.f
x=x==null?null:x.e8(0)
return new A.PT(v,w.e,x,w.a,w.b,w.c)},
gdv(){return B.eP},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gqa(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glY(){return 1},
ga7(d){return A.a1T(this)},
oe(d,e,f,g,h){return A.uT(A.a1T(this),e,f,g,h)},
n1(d,e,f,g){var x=new A.Ok(4,0)
x.hK(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K6)||f.f!==this)f=A.a1T(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1T(w):x).fX(0,d,e)
w.r.k0(0,f)},
eY(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1T(w):x).fX(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1T(w):x).fX(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.PU.prototype={
pN(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cD(v))
x=w.e
x=x==null?null:x.e8(0)
return new A.PU(v,x,w.a,w.b,w.c)},
gdv(){return B.cS},
gal(d){return D.dx.gal(this.d)},
glY(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
gpa(){return this.a*this.c*2},
ga7(d){return A.cza(this)},
oe(d,e,f,g,h){return A.uT(A.cza(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqa(){return!0},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint16Array(4),s=new A.Ol(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K7)||f.d!==this)f=A.cza(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
geI(){return this.e}}
A.PV.prototype={
bqs(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cm()
this.d=x},
pN(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cD(v))}x=w.f
x=x==null?null:x.e8(0)
return new A.PV(v,w.e,x,w.a,w.b,w.c)},
gdv(){return B.fd},
glY(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga7(d){return A.a1U(this)},
oe(d,e,f,g,h){return A.uT(A.a1U(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gqa(){return!1},
n1(d,e,f,g){var x=new A.Om(4,0)
x.hK(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K8)||f.f!==this)f=A.a1U(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1U(w):x).fX(0,d,e)
w.r.k5(0,f)},
eY(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1U(w):x).fX(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1U(w):x).fX(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.PW.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cD(w))
return new A.PW(w,x.a,x.b,x.c)},
gdv(){return B.hV},
gal(d){return D.ct.gal(this.d)},
gpa(){return this.a*this.c*4},
glY(){return 32},
gcf(){return 4294967295},
ga7(d){return A.czb(this)},
oe(d,e,f,g,h){return A.uT(A.czb(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqa(){return!0},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint32Array(4),s=new A.On(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dV(d,e,f){if(f==null||!(f instanceof A.K9)||f.d!==this)f=A.czb(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.PX.prototype={
bqt(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cm()
this.d=x},
pN(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cD(v))}x=w.f
x=x==null?null:x.e8(0)
return new A.PX(v,w.e,x,w.a,w.b,w.c)},
gdv(){return B.fe},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga7(d){return A.a1V(this)},
oe(d,e,f,g,h){return A.uT(A.a1V(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gqa(){return!1},
glY(){return 4},
n1(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new A.Oo(4,new Uint8Array(2))
t.hK(x,w,v,u)
x=t
return x},
dV(d,e,f){if(f==null||!(f instanceof A.Ka)||f.e!==this)f=A.a1V(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1V(w):x).fX(0,d,e)
w.r.k6(0,f)},
eY(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1V(w):x).fX(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1V(w):x).fX(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.PY.prototype={
pN(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cD(v))
x=w.e
x=x==null?null:x.e8(0)
return new A.PY(v,x,w.a,w.b,w.c)},
gdv(){return B.aI},
gal(d){return D.T.gal(this.d)},
gpa(){return this.a*this.c},
glY(){return 8},
ga7(d){return A.bfo(this)},
oe(d,e,f,g,h){return A.uT(A.bfo(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gqa(){return!1},
n1(d,e,f,g){var x=A.d_3(D.k.F(D.k.ap(d,0,255)),D.k.F(D.k.ap(e,0,255)),D.k.F(D.k.ap(f,0,255)),D.k.F(D.k.ap(g,0,255)))
return x},
dV(d,e,f){if(f==null||!(f instanceof A.Kb)||f.d!==this)f=A.bfo(this)
f.fX(0,d,e)
return f},
n3(d,e){return this.dV(d,e,null)},
lM(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qr(e,l,B.aI,l,l),j=m.c
if(j===1){x=k==null?0:D.i.ap(C.c8(k.gaA(k)),0,255)
j=m.d
D.T.it(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.ap(C.c8(k.gaA(k)),0,255)
w=j?0:D.i.ap(C.c8(k.gaM()),0,255)
v=J.cEL(D.T.gal(m.d),0,null)
D.dx.it(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.ap(C.c8(k.gaA(k)),0,255)
w=j?0:D.i.ap(C.c8(k.gaM()),0,255)
u=j?0:D.i.ap(C.c8(k.gaN(k)),0,255)
t=j?0:D.i.ap(C.c8(k.gaL(k)),0,255)
s=J.pf(D.T.gal(m.d),0,null)
D.ct.it(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.ap(C.c8(k.gaA(k)),0,255)
w=j?0:D.i.ap(C.c8(k.gaM()),0,255)
u=j?0:D.i.ap(C.c8(k.gaN(k)),0,255)
for(r=A.bfo(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.F(D.i.ap(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geI(){return this.e}}
A.an9.prototype={
J(){return"Interpolation."+this.b}}
A.bei.prototype={}
A.ar5.prototype={
e8(d){return new A.ar5(new Uint16Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdv(){return B.he},
gcf(){return 1},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hp(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hp(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hp(f)
if(v>2)x[d+2]=A.hp(g)}},
od(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
mq(d){var x=this.c[d*this.b],w=$.ir
return(w!=null?w:A.jc())[x]},
mo(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.ir
return(x!=null?x:A.jc())[w]},
mn(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.ir
return(x!=null?x:A.jc())[w]},
nz(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.ir
return(x!=null?x:A.jc())[w]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.ar6.prototype={
e8(d){return new A.ar6(new Float32Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.hm.gal(this.c)},
gdv(){return B.hU},
gcf(){return 1},
ev(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oh(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.ar7.prototype={
e8(d){return new A.ar7(new Float64Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.hn.gal(this.c)},
gdv(){return B.iX},
gcf(){return 1},
ev(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oh(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.ar8.prototype={
e8(d){return new A.ar8(new Int16Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.ju.gal(this.c)},
gdv(){return B.iZ},
gcf(){return 32767},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.ar9.prototype={
e8(d){return new A.ar9(new Int32Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.de.gal(this.c)},
gdv(){return B.j_},
gcf(){return 2147483647},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.ara.prototype={
e8(d){return new A.ara(new Int8Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.jv.gal(this.c)},
gdv(){return B.iY},
gcf(){return 127},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.arc.prototype={
e8(d){return new A.arc(new Uint16Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdv(){return B.cS},
gcf(){return 65535},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.a1t.prototype={
e8(d){return new A.a1t(new Uint32Array(C.cD(this.c)),this.a,this.b)},
gal(d){return D.ct.gal(this.c)},
gdv(){return B.hV},
gcf(){return 4294967295},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nz(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.uO.prototype={
e8(d){return A.cK9(this)},
gal(d){return D.T.gal(this.c)},
gdv(){return B.aI},
gcf(){return 255},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
LS(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.F(f)
if(v>2){x[d+2]=D.i.F(g)
if(v>3)x[d+3]=D.i.F(h)}}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
mo(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
mn(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nz(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rP(d,e){return this.ev(0,d,0,e)},
rO(d,e){return this.ev(0,d,1,e)},
rN(d,e){return this.ev(0,d,2,e)},
rM(d,e){return this.ev(0,d,3,e)}}
A.K0.prototype={
e8(d){var x=this
return new A.K0(x.a,x.b,x.c,x.d)},
gdv(){return B.he},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 1},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hp(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hp(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hp(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hp(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.ir
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saL(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.hp(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghV(){return this.gaA(0)/1},
shV(d){this.saA(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi0(){return this.gaL(0)/1},
si0(d){this.saL(0,d)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
if(x.d.c>0){x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
jY(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hp(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hp(e)
if(t>2)u[v.c+2]=A.hp(f)}}},
hK(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hp(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hp(e)
if(t>2){u[v.c+2]=A.hp(f)
if(t>3)u[v.c+3]=A.hp(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K0){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.K1.prototype={
e8(d){var x=this
return new A.K1(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 1},
gdv(){return B.hU},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w=this.d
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
ghV(){return this.gaA(0)/1},
shV(d){this.saA(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi0(){return this.gaL(0)/1},
si0(d){this.saL(0,d)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hK(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K1){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.K2.prototype={
e8(d){var x=this
return new A.K2(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 1},
gdv(){return B.iX},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w=this.d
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
ghV(){return this.gaA(0)/1},
shV(d){this.saA(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi0(){return this.gaL(0)/1},
si0(d){this.saL(0,d)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hK(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K2){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.K3.prototype={
e8(d){var x=this
return new A.K3(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 32767},
gdv(){return B.iZ},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghV(){return this.gaA(0)/32767},
shV(d){this.saA(0,d*32767)},
ghI(){return this.gaM()/32767},
shI(d){this.saM(d*32767)},
ghR(){return this.gaN(0)/32767},
shR(d){this.saN(0,d*32767)},
gi0(){return this.gaL(0)/32767},
si0(d){this.saL(0,d*32767)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K3){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.K4.prototype={
e8(d){var x=this
return new A.K4(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 2147483647},
gdv(){return B.j_},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghV(){return this.gaA(0)/2147483647},
shV(d){this.saA(0,d*2147483647)},
ghI(){return this.gaM()/2147483647},
shI(d){this.saM(d*2147483647)},
ghR(){return this.gaN(0)/2147483647},
shR(d){this.saN(0,d*2147483647)},
gi0(){return this.gaL(0)/2147483647},
si0(d){this.saL(0,d*2147483647)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K4){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.K5.prototype={
e8(d){var x=this
return new A.K5(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 127},
gdv(){return B.iY},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghV(){return this.gaA(0)/127},
shV(d){this.saA(0,d*127)},
ghI(){return this.gaM()/127},
shI(d){this.saM(d*127)},
ghR(){return this.gaN(0)/127},
shR(d){this.saN(0,d*127)},
gi0(){return this.gaL(0)/127},
si0(d){this.saL(0,d*127)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K5){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.bfn.prototype={
v(){var x=this,w=x.a
if(w.gic(w)+1>x.d){w.fX(0,x.b,w.gix(w)+1)
return w.gix(w)<=x.e}return w.v()},
gP(d){return this.a}}
A.K6.prototype={
e8(d){var x=this
return new A.K6(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.f.f},
gcf(){return this.f.gcf()},
gdv(){return B.eP},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
Z6(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fS(x[w],v)&1},
os(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Z6(0,d):0
else x=w.od(0,this.Z6(0,0),d)
return x},
k0(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ap(D.k.F(e),0,1)
s=B.bal[w]
v=D.i.eC(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.os(e)},
m(d,e,f){return this.k0(e,f)},
ge3(d){return this.Z6(0,0)},
se3(d,e){this.k0(0,e)},
gaA(d){return this.os(0)},
saA(d,e){this.k0(0,e)},
gaM(){return this.os(1)},
saM(d){this.k0(1,d)},
gaN(d){return this.os(2)},
saN(d,e){this.k0(2,e)},
gaL(d){return this.os(3)},
saL(d,e){this.k0(3,e)},
ghV(){return this.os(0)/this.f.gcf()},
shV(d){this.k0(0,d*this.f.gcf())},
ghI(){return this.os(1)/this.f.gcf()},
shI(d){this.k0(1,d*this.f.gcf())},
ghR(){return this.os(2)/this.f.gcf()},
shR(d){this.k0(2,d*this.f.gcf())},
gi0(){return this.os(3)/this.f.gcf()},
si0(d){this.k0(3,d*this.f.gcf())},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.k0(0,e.gaA(e))
x.k0(1,e.gaM())
x.k0(2,e.gaN(e))
x.k0(3,e.gaL(e))},
jY(d,e,f){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2)x.k0(2,f)}}},
hK(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2){x.k0(2,f)
if(w>3)x.k0(3,g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K6){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gA(e)!==v)return!1
if(u.os(0)!==x.h(e,0))return!1
if(v>1){if(u.os(1)!==x.h(e,1))return!1
if(v>2){if(u.os(2)!==x.h(e,2))return!1
if(v>3)if(u.os(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.f}}
A.K7.prototype={
e8(d){var x=this
return new A.K7(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.d.e},
gcf(){return this.d.gcf()},
gdv(){return B.cS},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
c0(d,e){var x=this.d,w=x.e
if(w!=null)x=w.od(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c0(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mq(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mo(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mn(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nz(x.d[this.c])
return x},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaA(0)/this.d.gcf()},
shV(d){this.saA(0,d*this.d.gcf())},
ghI(){return this.gaM()/this.d.gcf()},
shI(d){this.saM(d*this.d.gcf())},
ghR(){return this.gaN(0)/this.d.gcf()},
shR(d){this.saN(0,d*this.d.gcf())},
gi0(){return this.gaL(0)/this.d.gcf()},
si0(d){this.saL(0,d*this.d.gcf())},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K7){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gA(e)!==v)return!1
if(u.c0(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c0(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c0(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c0(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.K8.prototype={
e8(d){var x=this
return new A.K8(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.f.f},
gcf(){return this.f.gcf()},
gdv(){return B.fd},
gam8(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gam8()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gam8()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Z7(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fS(x[w],v)&3},
ot(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Z7(0,d):0
else x=w.od(0,this.Z7(0,0),d)
return x},
k5(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ap(D.k.F(e),0,3)
s=B.aFs[D.i.Y(w,1)]
v=D.i.eC(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ot(e)},
m(d,e,f){return this.k5(e,f)},
ge3(d){return this.Z7(0,0)},
se3(d,e){this.k5(0,e)},
gaA(d){return this.ot(0)},
saA(d,e){this.k5(0,e)},
gaM(){return this.ot(1)},
saM(d){this.k5(1,d)},
gaN(d){return this.ot(2)},
saN(d,e){this.k5(2,e)},
gaL(d){return this.ot(3)},
saL(d,e){this.k5(3,e)},
ghV(){return this.ot(0)/this.f.gcf()},
shV(d){this.k5(0,d*this.f.gcf())},
ghI(){return this.ot(1)/this.f.gcf()},
shI(d){this.k5(1,d*this.f.gcf())},
ghR(){return this.ot(2)/this.f.gcf()},
shR(d){this.k5(2,d*this.f.gcf())},
gi0(){return this.ot(3)/this.f.gcf()},
si0(d){this.k5(3,d*this.f.gcf())},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.k5(0,e.gaA(e))
x.k5(1,e.gaM())
x.k5(2,e.gaN(e))
x.k5(3,e.gaL(e))},
jY(d,e,f){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2)x.k5(2,f)}}},
hK(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2){x.k5(2,f)
if(w>3)x.k5(3,g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K8){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gA(e)!==v)return!1
if(u.ot(0)!==x.h(e,0))return!1
if(v>1){if(u.ot(1)!==x.h(e,1))return!1
if(v>2){if(u.ot(2)!==x.h(e,2))return!1
if(v>3)if(u.ot(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.f}}
A.K9.prototype={
e8(d){var x=this
return new A.K9(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 4294967295},
gdv(){return B.hV},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
ge3(d){return this.gaA(0)},
se3(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghV(){return this.gaA(0)/4294967295},
shV(d){this.saA(0,d*4294967295)},
ghI(){return this.gaM()/4294967295},
shI(d){this.saM(d*4294967295)},
ghR(){return this.gaN(0)/4294967295},
shR(d){this.saN(0,d*4294967295)},
gi0(){return this.gaL(0)/4294967295},
si0(d){this.saL(0,d*4294967295)},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K9){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.am(e)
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
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.Ka.prototype={
e8(d){var x=this
return new A.Ka(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.e.f},
gcf(){return this.e.gcf()},
gdv(){return B.fe},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v,u=this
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
Z8(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fS(x[w],v)&15},
ou(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Z8(0,d):0
else x=w.od(0,this.Z8(0,0),d)
return x},
k6(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ap(D.k.F(e),0,15)
s=w===4?15:240
v=D.i.eC(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ou(e)},
m(d,e,f){return this.k6(e,f)},
ge3(d){return this.Z8(0,0)},
se3(d,e){this.k6(0,e)},
gaA(d){return this.ou(0)},
saA(d,e){this.k6(0,e)},
gaM(){return this.ou(1)},
saM(d){this.k6(1,d)},
gaN(d){return this.ou(2)},
saN(d,e){this.k6(2,e)},
gaL(d){return this.ou(3)},
saL(d,e){this.k6(3,e)},
ghV(){return this.ou(0)/this.e.gcf()},
shV(d){this.k6(0,d*this.e.gcf())},
ghI(){return this.ou(1)/this.e.gcf()},
shI(d){this.k6(1,d*this.e.gcf())},
ghR(){return this.ou(2)/this.e.gcf()},
shR(d){this.k6(2,d*this.e.gcf())},
gi0(){return this.ou(3)/this.e.gcf()},
si0(d){this.k6(3,d*this.e.gcf())},
gjc(){return A.k4(this)},
eq(d,e){var x=this
x.k6(0,e.gaA(e))
x.k6(1,e.gaM())
x.k6(2,e.gaN(e))
x.k6(3,e.gaL(e))},
jY(d,e,f){var x=this,w=x.e.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2)x.k6(2,f)}}},
hK(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2){x.k6(2,f)
if(w>3)x.k6(3,g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ka){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){v=u.e.c
x=J.am(e)
if(x.gA(e)!==v)return!1
if(u.ou(0)!==x.h(e,0))return!1
if(v>1){if(u.ou(1)!==x.h(e,1))return!1
if(v>2){if(u.ou(2)!==x.h(e,2))return!1
if(v>3)if(u.ou(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.e}}
A.Kb.prototype={
e8(d){var x=this
return new A.Kb(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.d.e},
gcf(){return this.d.gcf()},
gdv(){return B.aI},
gic(d){return this.a},
gix(d){return this.b},
fX(d,e,f){var x,w,v=this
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
c0(d,e){var x=this.d,w=x.e
if(w!=null)x=w.od(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c0(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(D.k.ap(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge3(d){return this.d.d[this.c]},
se3(d,e){var x=this.d.d,w=this.c,v=D.k.F(D.k.ap(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mq(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(D.k.ap(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mo(w.d[x.c])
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
else w=v>2?w.d[x.c+2]:0}else w=v.mn(w.d[x.c])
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
else w=v>3?w.d[x.c+3]:255}else w=v.nz(w.d[x.c])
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
ghV(){return this.gaA(0)/this.d.gcf()},
shV(d){this.saA(0,d*this.d.gcf())},
ghI(){return this.gaM()/this.d.gcf()},
shI(d){this.saM(d*this.d.gcf())},
ghR(){return this.gaN(0)/this.d.gcf()},
shR(d){this.saN(0,d*this.d.gcf())},
gi0(){return this.gaL(0)/this.d.gcf()},
si0(d){this.saL(0,d*this.d.gcf())},
gjc(){return this.d.c===2?this.gaA(0):A.k4(this)},
eq(d,e){var x=this
if(x.d.e!=null)x.se3(0,e.ge3(e))
else{x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.F(e)
if(u>2)v[x+2]=D.i.F(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.F(e)
if(u>2){v[x+2]=D.k.F(f)
if(u>3)v[x+3]=D.k.F(g)}}}},
ga7(d){return new A.iE(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kb){x=C.Z(u,C.F(u).i("C.E"))
x=C.bd(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gA(e)!==v)return!1
if(u.c0(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c0(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c0(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c0(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bd(x)},
mK(d){return A.qr(this,null,d,null,null)},
$iem:1,
$ieh:1,
geP(d){return this.d}}
A.fg.prototype={
e8(d){return new A.fg()},
geP(d){return $.cUf()},
gic(d){return 0},
gix(d){return 0},
gA(d){return 0},
gcf(){return 0},
gdv(){return B.aI},
geI(){return null},
h(d,e){return 0},
m(d,e,f){},
ge3(d){return 0},
se3(d,e){},
gaA(d){return 0},
saA(d,e){},
gaM(){return 0},
saM(d){},
gaN(d){return 0},
saN(d,e){},
gaL(d){return 0},
saL(d,e){},
ghV(){return 0},
shV(d){},
ghI(){return 0},
shI(d){},
ghR(){return 0},
shR(d){},
gi0(){return 0},
si0(d){},
gjc(){return 0},
eq(d,e){},
jY(d,e,f){},
hK(d,e,f,g){},
fX(d,e,f){},
gP(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fg},
gu(d){return 0},
ga7(d){return new A.iE(this)},
mK(d){return this},
$iem:1,
$ieh:1}
A.b1j.prototype={
J(){return"FlipDirection."+this.b}}
A.a_n.prototype={
j(d){return"ImageException: "+this.a},
$icU:1}
A.mO.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cf(this.a,this.d+e,f)
return f},
qe(d,e,f,g){var x=this.a,w=J.ed(x),v=this.d+d
if(f instanceof A.mO)w.dW(x,v,v+e,f.a,f.d+g)
else w.dW(x,v,v+e,y.L.a(f),g)},
xV(d,e,f){return this.qe(d,e,f,0)},
bkX(d,e,f){var x=this.a,w=this.d+d
J.vX(x,w,w+e,f)},
Vs(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dd(x.a,x.e,d,w+e)},
iz(d){return this.Vs(d,0,null)},
z_(d,e){return this.Vs(d,0,e)},
M8(d,e){return this.Vs(d,e,null)},
cs(){return J.K(this.a,this.d++)},
iI(d){var x=this.iz(d)
this.d=this.d+(x.c-x.d)
return x},
iJ(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.ii(x,0,null)
x.push(t)}throw C.t(A.cn("EOF reached without finding string terminator (length: "+C.A(d)+")"))}return C.ii(s.iI(d).h6(),0,null)},
KF(){return this.iJ(null)},
asF(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.ii(s,0,null)}return C.ii(s,0,null)},
bnS(){return this.asF(256)},
bnT(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Ft(!0).Cd(s,0,null,!0)
s.push(u)}return D.be.a1w(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
ql(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ad(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Ty(){return A.do0(this.a4u())},
a4u(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ei(w,56)|D.i.ei(v,48)|D.i.ei(u,40)|D.i.ei(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ei(p,56)|D.i.ei(q,48)|D.i.ei(r,40)|D.i.ei(s,32)|t<<24|u<<16|v<<8|w)>>>0},
Fq(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.atx(e,f)
x=w.b+w.d+e
return J.aQS(v,x,f<=0?w.c:x+f)},
dK(d){return this.Fq(0,0,0)},
atx(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dV(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aQS(u,x,x+v)
return new Uint8Array(C.cD(x))},
h6(){return this.atx(0,null)},
KW(){var x=this.a
if(y.D.b(x))return J.pf(D.T.gal(x),x.byteOffset+this.d,null)
return J.pf(D.T.gal(this.h6()),0,null)}}
A.aqR.prototype={
bc(d){var x,w,v=this
if(v.a===v.c.length)v.aQ_()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
lj(d){var x,w,v,u,t=this,s=J.bT(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.abV(w-u)
D.T.hn(v,x,w,d)
t.a+=s},
kf(d){var x=this
if(x.b){x.bc(D.i.Y(d,8)&255)
x.bc(d&255)
return}x.bc(d&255)
x.bc(D.i.Y(d,8)&255)},
iw(d){var x=this
if(x.b){x.bc(D.i.Y(d,24)&255)
x.bc(D.i.Y(d,16)&255)
x.bc(D.i.Y(d,8)&255)
x.bc(d&255)
return}x.bc(d&255)
x.bc(D.i.Y(d,8)&255)
x.bc(D.i.Y(d,16)&255)
x.bc(D.i.Y(d,24)&255)},
bqj(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dV(D.hm.gal(v),0,null)
if(w.b){w.bc(x[3])
w.bc(x[2])
w.bc(x[1])
w.bc(x[0])
return}w.bc(x[0])
w.bc(x[1])
w.bc(x[2])
w.bc(x[3])},
bqk(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dV(D.hn.gal(v),0,null)
if(w.b){w.bc(x[7])
w.bc(x[6])
w.bc(x[5])
w.bc(x[4])
w.bc(x[3])
w.bc(x[2])
w.bc(x[1])
w.bc(x[0])
return}w.bc(x[0])
w.bc(x[1])
w.bc(x[2])
w.bc(x[3])
w.bc(x[4])
w.bc(x[5])
w.bc(x[6])
w.bc(x[7])},
abV(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hn(u,0,v,w)
this.c=u},
aQ_(){return this.abV(null)},
gA(d){return this.a}}
A.RF.prototype={
F(d){var x=this.b
return x===0?0:D.i.fQ(this.a,x)},
rz(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.RF&&this.a===e.a&&this.b===e.b},
gu(d){return C.aD(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mO)","y(ro,y,y)","y([y])","~(Do,x<y>)","~(y,y,y,y,y,dN)","~(m,qO)","~(y)","x<y>(x<y>{level:y?,windowBits:y})","~(y,kB)","Do(y)"])
A.b4L.prototype={
$2(d,e){var x=A.cIh(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b4M.prototype={
$2(d,e){var x=e.e8(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b4N.prototype={
$2(d,e){var x=A.cIh(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aT3.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hK(x.ch.mq(d),x.ch.mo(d),x.ch.mn(d),x.ch.nz(d))}else w.hK(d,e,f,g)
w.v();++u.a}},
$S:973}
A.b_C.prototype={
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
$S:974}
A.b6d.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cs(),r=t.cs()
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
A.bfM.prototype={
$1(d){return d!==""},
$S:7}
A.brx.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:104}
A.b5t.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:975}
A.b5s.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:976};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.azv.prototype,"gbgn",0,1,null,["$3$level$windowBits","$1"],["aoE","r_"],7,0,0)
x(A.kB.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.zH.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.Is.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.wU.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.Io.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.D1.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.Ir.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.Ip.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
x(A.Iq.prototype,"gvL",1,0,function(){return[0]},["$1","$0"],["iK","F"],2,0,0)
var s
w(s=A.anf.prototype,"gaNG","aNH",3)
w(s,"gaNJ","aNK",3)
w(s,"gaNL","aNM",3)
w(s,"gaNA","aNB",3)
w(s,"gaNC","aND",3)
v(A,"dok","da1",0)
v(A,"dod","d9U",0)
v(A,"dob","d9S",0)
v(A,"doi","da_",0)
v(A,"doj","da0",0)
v(A,"doh","d9Z",0)
v(A,"dog","d9Y",0)
v(A,"dof","d9X",0)
v(A,"dom","da3",0)
v(A,"dol","da2",0)
v(A,"doe","d9V",0)
v(A,"doc","d9T",0)
v(A,"dox","dae",0)
v(A,"dov","dac",0)
v(A,"don","da4",0)
v(A,"dop","da6",0)
v(A,"doo","da5",0)
v(A,"doq","da7",0)
v(A,"doy","daf",0)
v(A,"dow","dad",0)
v(A,"dor","da8",0)
v(A,"dos","da9",0)
v(A,"dot","daa",0)
v(A,"dou","dab",0)
u(A.a5A.prototype,"gb2t","b2u",6)
u(A.an6.prototype,"gbgR","bgS",6)
t(A,"cD5",3,null,["$3"],["dag"],1,0)
t(A,"doz",3,null,["$3"],["dah"],1,0)
t(A,"doE",3,null,["$3"],["dam"],1,0)
t(A,"doF",3,null,["$3"],["dan"],1,0)
t(A,"doG",3,null,["$3"],["dao"],1,0)
t(A,"doH",3,null,["$3"],["dap"],1,0)
t(A,"doI",3,null,["$3"],["daq"],1,0)
t(A,"doJ",3,null,["$3"],["dar"],1,0)
t(A,"doK",3,null,["$3"],["das"],1,0)
t(A,"doL",3,null,["$3"],["dat"],1,0)
t(A,"doA",3,null,["$3"],["dai"],1,0)
t(A,"doB",3,null,["$3"],["daj"],1,0)
t(A,"doC",3,null,["$3"],["dak"],1,0)
t(A,"doD",3,null,["$3"],["dal"],1,0)
t(A,"doQ",6,null,["$6"],["daO"],4,0)
t(A,"doR",6,null,["$6"],["daP"],4,0)
t(A,"doP",6,null,["$6"],["daN"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.v,[A.b4w,A.bte,A.btf,A.aXe,A.tD,A.bQE,A.cha,A.b5D,A.btd,A.azv,A.b5K,A.bdB,A.iE,A.uq,A.aDi,A.akh,A.qO,A.kB,A.aT4,A.Gl,A.aX0,A.aWX,A.akp,A.b_A,A.akq,A.akr,A.aks,A.Z4,A.aHB,A.ZR,A.ZS,A.alD,A.b4H,A.amB,A.agX,A.I7,A.b69,A.Do,A.b6b,A.Ug,A.ane,A.b6f,A.b6g,A.anf,A.a1Z,A.bfK,A.xA,A.Rv,A.bgu,A.Ru,A.bgw,A.asf,A.asi,A.a2e,A.a2d,A.Rw,A.asm,A.t9,A.awh,A.bq1,A.awk,A.bq3,A.awl,A.bq4,A.b7W,A.brk,A.a5z,A.brl,A.brq,A.bru,A.brw,A.a5y,A.brv,A.brm,A.LW,A.awY,A.ax_,A.awZ,A.ax0,A.a5A,A.awW,A.brr,A.awX,A.bse,A.a5J,A.amk,A.ZZ,A.axi,A.a_d,A.bei,A.bfn,A.a_n,A.mO,A.aqR,A.RF])
w(A.cmr,A.bte)
w(A.cms,A.btf)
x(C.hL,[A.TN,A.afZ,A.aUk,A.nm,A.afH,A.np,A.mG,A.Ph,A.Hv,A.uf,A.PI,A.Rl,A.a1X,A.DT,A.DU,A.uX,A.oQ,A.LI,A.lb,A.tr,A.LX,A.Ti,A.b4F,A.alt,A.an9,A.b1j])
w(A.b5J,A.b5K)
w(A.aqS,A.bdB)
x(C.C,[A.Od,A.Oe,A.Of,A.Og,A.Oh,A.Oi,A.Ok,A.Ol,A.Om,A.On,A.Oo,A.z3,A.nq,A.mK,A.K0,A.K1,A.K2,A.K3,A.K4,A.K5,A.K6,A.K7,A.K8,A.K9,A.Ka,A.Kb,A.fg])
x(A.z3,[A.agR,A.GI])
w(A.Pd,A.uq)
x(C.fO,[A.b4L,A.b4M,A.b4N,A.brx])
x(A.kB,[A.zH,A.In,A.Is,A.wU,A.Io,A.D1,A.Ir,A.Ip,A.Iq,A.PL,A.PK,A.PM])
x(A.aX0,[A.X1,A.b_B,A.b30,A.amA,A.Qk,A.a1Y,A.bfL,A.bgv,A.bgB,A.bpQ,A.bq2,A.axh])
x(C.dZ,[A.aT3,A.b_C,A.b6d,A.bfM,A.b5t,A.b5s])
w(A.aXo,A.X1)
w(A.b5M,A.b_A)
x(A.b5M,[A.an1,A.b5N,A.b5O,A.b5P,A.an3])
w(A.an2,A.Z4)
w(A.an4,A.ZS)
w(A.b4G,A.Gl)
x(A.I7,[A.I8,A.a_b])
w(A.an5,A.a1Z)
w(A.b5Q,A.bfK)
w(A.Kh,A.aWX)
x(A.xA,[A.asd,A.ase,A.asg,A.ash,A.ask,A.asl])
x(A.Rv,[A.a2c,A.asj])
x(A.a2e,[A.uY,A.lK])
w(A.an6,A.a5A)
w(A.an7,A.a5J)
w(A.an8,A.axi)
x(A.mK,[A.PR,A.PS,A.a_j,A.a_k,A.a_l,A.a_m,A.PT,A.PU,A.PV,A.PW,A.PX,A.PY])
x(A.bei,[A.ar5,A.ar6,A.ar7,A.ar8,A.ar9,A.ara,A.arc,A.a1t,A.uO])})()
C.e0(b.typeUniverse,JSON.parse('{"Od":{"em":[],"C":["bE"],"C.E":"bE"},"Oe":{"em":[],"C":["bE"],"C.E":"bE"},"Of":{"em":[],"C":["bE"],"C.E":"bE"},"Og":{"em":[],"C":["bE"],"C.E":"bE"},"Oh":{"em":[],"C":["bE"],"C.E":"bE"},"Oi":{"em":[],"C":["bE"],"C.E":"bE"},"Ok":{"em":[],"C":["bE"],"C.E":"bE"},"Ol":{"em":[],"C":["bE"],"C.E":"bE"},"Om":{"em":[],"C":["bE"],"C.E":"bE"},"On":{"em":[],"C":["bE"],"C.E":"bE"},"Oo":{"em":[],"C":["bE"],"C.E":"bE"},"z3":{"em":[],"C":["bE"],"C.E":"bE"},"agR":{"em":[],"C":["bE"],"C.E":"bE"},"GI":{"em":[],"C":["bE"],"C.E":"bE"},"zH":{"kB":[]},"In":{"kB":[]},"Is":{"kB":[]},"wU":{"kB":[]},"Io":{"kB":[]},"D1":{"kB":[]},"Ir":{"kB":[]},"Ip":{"kB":[]},"Iq":{"kB":[]},"PL":{"kB":[]},"PK":{"kB":[]},"PM":{"kB":[]},"an2":{"Z4":[]},"an4":{"ZS":[]},"I8":{"I7":[]},"a_b":{"I7":[]},"an5":{"a1Z":[]},"asd":{"xA":[]},"ase":{"xA":[]},"asg":{"xA":[]},"ash":{"xA":[]},"ask":{"xA":[]},"asl":{"xA":[]},"a2c":{"Rv":[]},"asj":{"Rv":[]},"uY":{"a2e":["uY"]},"lK":{"a2e":["lK"]},"an7":{"a5J":[]},"nq":{"C":["eh"],"C.E":"eh"},"mK":{"C":["eh"]},"PR":{"mK":[],"C":["eh"],"C.E":"eh"},"PS":{"mK":[],"C":["eh"],"C.E":"eh"},"a_j":{"mK":[],"C":["eh"],"C.E":"eh"},"a_k":{"mK":[],"C":["eh"],"C.E":"eh"},"a_l":{"mK":[],"C":["eh"],"C.E":"eh"},"a_m":{"mK":[],"C":["eh"],"C.E":"eh"},"PT":{"mK":[],"C":["eh"],"C.E":"eh"},"PU":{"mK":[],"C":["eh"],"C.E":"eh"},"PV":{"mK":[],"C":["eh"],"C.E":"eh"},"PW":{"mK":[],"C":["eh"],"C.E":"eh"},"PX":{"mK":[],"C":["eh"],"C.E":"eh"},"PY":{"mK":[],"C":["eh"],"C.E":"eh"},"K0":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K1":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K2":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K3":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K4":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K5":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K6":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K7":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K8":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"K9":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"Ka":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"Kb":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"fg":{"eh":[],"em":[],"C":["bE"],"C.E":"bE"},"a_n":{"cU":[]},"eh":{"em":[],"C":["bE"]}}'))
var y=(function rtii(){var x=C.S
return{G:x("em"),n:x("akp"),W:x("akr"),f:x("ZZ"),x:x("amk"),Y:x("amB"),P:x("qO"),r:x("kB"),I:x("mK"),k:x("a_y"),E:x("E<agX>"),Q:x("E<akq>"),m:x("E<Z4>"),b:x("E<ZS>"),A:x("E<ZZ>"),g:x("E<nq>"),M:x("E<x<x<x<y>>>>"),o:x("E<x<x<y>>>"),S:x("E<x<y>>"),d:x("E<a1Z>"),X:x("E<Ru>"),u:x("E<xA>"),l:x("E<asi>"),T:x("E<m>"),R:x("E<awl>"),a:x("E<dN>"),h:x("E<LW>"),F:x("E<awX>"),J:x("E<a5J>"),_:x("E<aDi>"),H:x("E<Ug>"),t:x("E<y>"),v:x("E<I7?>"),j:x("E<ane?>"),w:x("E<ro?>"),e:x("E<dN?>"),y:x("E<~(mO)>"),c:x("Do"),q:x("x<a_y>"),z:x("x<a5y>"),K:x("x<LW>"),L:x("x<y>"),C:x("eh"),aG:x("Ru"),a2:x("asf"),cK:x("a2c"),O:x("Rv"),ab:x("a2d"),aM:x("Rw"),i:x("RF"),N:x("m"),aL:x("awk"),bk:x("ro"),D:x("dN"),V:x("a5y"),bQ:x("awY"),bl:x("awZ"),bt:x("ax0"),U:x("aT<m>"),bc:x("aHB"),p:x("y"),a7:x("an0?"),bT:x("x<I7?>?"),ac:x("dN?"),ak:x("a5z?"),B:x("LW?"),Z:x("ax_?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.vP=new A.afH(0,"direct")
B.vQ=new A.afH(1,"alpha")
B.E0=new A.mG(0,"none")
B.vR=new A.mG(3,"bitfields")
B.vS=new A.mG(6,"alphaBitfields")
B.lR=new A.afZ(0,"littleEndian")
B.k4=new A.afZ(1,"bigEndian")
B.iK=new A.btd()
B.ad4=new A.azv()
B.ado=new A.cmr()
B.we=new A.cms()
B.EQ=new A.aUk(4,"luminance")
B.akn=new A.Hv(0,"red")
B.ako=new A.Hv(1,"green")
B.akp=new A.Hv(2,"blue")
B.akq=new A.Hv(3,"alpha")
B.akr=new A.Hv(4,"other")
B.GQ=new A.Ph(0,"uint")
B.xB=new A.Ph(1,"half")
B.xC=new A.Ph(2,"float")
B.GR=new A.uf(0,"none")
B.akR=new A.b1j(2,"both")
B.eP=new A.nm(0,"uint1")
B.fd=new A.nm(1,"uint2")
B.hU=new A.nm(10,"float32")
B.iX=new A.nm(11,"float64")
B.fe=new A.nm(2,"uint4")
B.aI=new A.nm(3,"uint8")
B.cS=new A.nm(4,"uint16")
B.hV=new A.nm(5,"uint32")
B.iY=new A.nm(6,"int8")
B.iZ=new A.nm(7,"int16")
B.j_=new A.nm(8,"int32")
B.he=new A.nm(9,"float16")
B.akZ=new A.alt(1,"page")
B.bS=new A.alt(2,"sequence")
B.xX=new A.b4F(1,"deflate")
B.Hy=new A.PI(2,"cur")
B.ay=new A.np(0,"none")
B.Ig=new A.np(1,"byte")
B.Ih=new A.np(10,"sRational")
B.Ii=new A.np(11,"single")
B.Ij=new A.np(12,"double")
B.ch=new A.np(2,"ascii")
B.bZ=new A.np(3,"short")
B.dr=new A.np(4,"long")
B.ez=new A.np(5,"rational")
B.Ik=new A.np(6,"sByte")
B.i_=new A.np(7,"undefined")
B.Il=new A.np(8,"sShort")
B.Im=new A.np(9,"sLong")
B.aon=new A.an9(0,"nearest")
B.c6X=new A.an9(1,"linear")
B.yj=x([0,2,8],y.t)
B.ape=x([0,4,2,1],y.t)
B.ala=new A.PI(0,"invalid")
B.alb=new A.PI(1,"ico")
B.aph=x([B.ala,B.alb,B.Hy],C.S("E<PI>"))
B.Ms=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFs=x([252,243,207,63],y.t)
B.bPL=new A.Rl(0,"none")
B.a5f=new A.Rl(1,"background")
B.a5g=new A.Rl(2,"previous")
B.aGQ=x([B.bPL,B.a5f,B.a5g],C.S("E<Rl>"))
B.MZ=x([292,260,226,226],y.t)
B.aHX=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aHZ=x([2,3,7],y.t)
B.N6=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aI2=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aNE=x([3,3,11],y.t)
B.zi=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.P0=x([B.zi,B.zi,B.zi],y.S)
B.b3U=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b9O=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.ba_=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bet=x([B.b3U,B.b9O,B.ba_],y.S)
B.beK=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aSa=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aNM=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bgj=x([B.beK,B.aSa,B.aNM],y.S)
B.b0z=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bez=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bj7=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bdi=x([B.b0z,B.bez,B.bj7],y.S)
B.bdD=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b3R=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bdR=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aXW=x([B.bdD,B.b3R,B.bdR],y.S)
B.baI=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bk4=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bk3=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b7V=x([B.baI,B.bk4,B.bk3],y.S)
B.aVA=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bkj=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bcV=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bes=x([B.aVA,B.bkj,B.bcV],y.S)
B.Pt=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfq=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bci=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bkU=x([B.Pt,B.bfq,B.bci],y.S)
B.b7F=x([B.P0,B.bet,B.bgj,B.bdi,B.aXW,B.b7V,B.bes,B.bkU],y.o)
B.bjg=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b3T=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bjf=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bbt=x([B.bjg,B.b3T,B.bjf],y.S)
B.bgm=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bhv=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bc7=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bit=x([B.bgm,B.bhv,B.bc7],y.S)
B.bi0=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bjR=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bev=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bcr=x([B.bi0,B.bjR,B.bev],y.S)
B.b8O=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bhW=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aHW=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.biI=x([B.b8O,B.bhW,B.aHW],y.S)
B.aTK=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.apj=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bi5=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdz=x([B.aTK,B.apj,B.bi5],y.S)
B.bhu=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.beg=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b9D=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.ba5=x([B.bhu,B.beg,B.b9D],y.S)
B.bkV=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7y=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bhZ=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aVZ=x([B.bkV,B.b7y,B.bhZ],y.S)
B.apk=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aI5=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bhA=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aVK=x([B.apk,B.aI5,B.bhA],y.S)
B.bh0=x([B.bbt,B.bit,B.bcr,B.biI,B.bdz,B.ba5,B.aVZ,B.aVK],y.o)
B.b88=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bfr=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bkM=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bf7=x([B.b88,B.bfr,B.bkM],y.S)
B.bgF=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bcG=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bj6=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bht=x([B.bgF,B.bcG,B.bj6],y.S)
B.baL=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bg5=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bcD=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bgt=x([B.baL,B.bg5,B.bcD],y.S)
B.b9W=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bdQ=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.beG=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bi_=x([B.b9W,B.bdQ,B.beG],y.S)
B.bbH=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7v=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b3X=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aTL=x([B.bbH,B.b7v,B.b3X],y.S)
B.bey=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bfc=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bj4=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNx=x([B.bey,B.bfc,B.bj4],y.S)
B.biH=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bef=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bkc=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bew=x([B.biH,B.bef,B.bkc],y.S)
B.b0s=x([B.bf7,B.bht,B.bgt,B.bi_,B.aTL,B.aNx,B.bew,B.P0],y.o)
B.beh=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b3Q=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aTN=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bhc=x([B.beh,B.b3Q,B.aTN],y.S)
B.bcU=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aVW=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bdJ=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bh2=x([B.bcU,B.aVW,B.bdJ],y.S)
B.bd4=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b7S=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b9C=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bh1=x([B.bd4,B.b7S,B.b9C],y.S)
B.b9y=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bk8=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bl6=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bjz=x([B.b9y,B.bk8,B.bl6],y.S)
B.bl9=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bhS=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.biY=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bhT=x([B.bl9,B.bhS,B.biY],y.S)
B.bc1=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bea=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b9L=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b7i=x([B.bc1,B.bea,B.b9L],y.S)
B.bbY=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bd6=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bf_=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.baa=x([B.bbY,B.bd6,B.bf_],y.S)
B.bkt=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.apg=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfh=x([B.Pt,B.bkt,B.apg],y.S)
B.aBs=x([B.bhc,B.bh2,B.bh1,B.bjz,B.bhT,B.b7i,B.baa,B.bfh],y.o)
B.aTM=x([B.b7F,B.bh0,B.b0s,B.aBs],y.M)
B.aUl=x([511,1023,2047,4095],y.t)
B.aWv=x([63,207,243,252],y.t)
B.b4_=x([8,8,4,2],y.t)
B.aAW=x([173,148,140],y.t)
B.aB_=x([176,155,140,135],y.t)
B.azJ=x([180,157,141,134,130],y.t)
B.aI3=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b43=x([B.aAW,B.aB_,B.azJ,B.aI3],y.S)
B.b6j=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b7n=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b7L=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Pf=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b8t=x([280,256,256,256,40],y.t)
B.Px=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.z4=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b8Q=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.z6=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.PJ=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b9i=x([B.GQ,B.xB,B.xC],C.S("E<Ph>"))
B.rw=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.bal=x([254,253,251,247,239,223,191,127],y.t)
B.rB=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Q7=x([A.dor(),A.doj(),A.doy(),A.dow(),A.dot(),A.dos(),A.dou()],y.y)
B.Q8=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Qf=x([B.ay,B.Ig,B.ch,B.bZ,B.dr,B.ez,B.Ik,B.i_,B.Il,B.Im,B.Ih,B.Ii,B.Ij],C.S("E<np>"))
B.Cl=new A.lb(0,"whiteIsZero")
B.c_m=new A.lb(1,"blackIsZero")
B.c_t=new A.lb(2,"rgb")
B.Cn=new A.lb(3,"palette")
B.c_u=new A.lb(4,"transparencyMask")
B.a7m=new A.lb(5,"cmyk")
B.c_v=new A.lb(6,"yCbCr")
B.c_w=new A.lb(7,"reserved7")
B.c_x=new A.lb(8,"cieLab")
B.c_y=new A.lb(9,"iccLab")
B.c_n=new A.lb(10,"ituLab")
B.c_o=new A.lb(11,"logL")
B.c_p=new A.lb(12,"logLuv")
B.c_q=new A.lb(13,"colorFilterArray")
B.c_r=new A.lb(14,"linearRaw")
B.c_s=new A.lb(15,"depth")
B.Cm=new A.lb(16,"unknown")
B.baQ=x([B.Cl,B.c_m,B.c_t,B.Cn,B.c_u,B.a7m,B.c_v,B.c_w,B.c_x,B.c_y,B.c_n,B.c_o,B.c_p,B.c_q,B.c_r,B.c_s,B.Cm],C.S("E<lb>"))
B.a5d=new A.a1X(0,"source")
B.a5e=new A.a1X(1,"over")
B.bbP=x([B.a5d,B.a5e],C.S("E<a1X>"))
B.c_e=new A.LI(0,"invalid")
B.a7k=new A.LI(1,"uint")
B.bW=new A.LI(2,"int")
B.o6=new A.LI(3,"float")
B.bbU=x([B.c_e,B.a7k,B.bW,B.o6],C.S("E<LI>"))
B.bc0=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.QL=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bcC=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.aks=new A.uf(1,"rle")
B.akt=new A.uf(2,"zips")
B.aku=new A.uf(3,"zip")
B.akv=new A.uf(4,"piz")
B.akw=new A.uf(5,"pxr24")
B.akx=new A.uf(6,"b44")
B.aky=new A.uf(7,"b44a")
B.bcH=x([B.GR,B.aks,B.akt,B.aku,B.akv,B.akw,B.akx,B.aky],C.S("E<uf>"))
B.beU=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBt=x([152,179,64,126,170,118,46,70,95],y.t)
B.bcB=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTy=x([56,58,10,171,218,189,17,13,152],y.t)
B.bdE=x([114,26,17,163,44,195,21,10,173],y.t)
B.be8=x([121,24,80,195,26,62,44,64,85],y.t)
B.bdx=x([144,71,10,38,171,213,144,34,26],y.t)
B.bia=x([170,46,55,19,136,160,33,206,71],y.t)
B.b8U=x([63,20,8,114,114,208,12,9,226],y.t)
B.baJ=x([81,40,11,96,182,84,29,16,36],y.t)
B.apl=x([B.beU,B.aBt,B.bcB,B.aTy,B.bdE,B.be8,B.bdx,B.bia,B.b8U,B.baJ],y.S)
B.b7u=x([134,183,89,137,98,101,106,165,148],y.t)
B.bhG=x([72,187,100,130,157,111,32,75,80],y.t)
B.beq=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNw=x([41,53,9,178,241,141,26,8,107],y.t)
B.bam=x([74,43,26,146,73,166,49,23,157],y.t)
B.b9f=x([65,38,105,160,51,52,31,115,128],y.t)
B.b9r=x([104,79,12,27,217,255,87,17,7],y.t)
B.bcy=x([87,68,71,44,114,51,15,186,23],y.t)
B.bh8=x([47,41,14,110,182,183,21,17,194],y.t)
B.bfp=x([66,45,25,102,197,189,23,18,22],y.t)
B.biZ=x([B.b7u,B.bhG,B.beq,B.aNw,B.bam,B.b9f,B.b9r,B.bcy,B.bh8,B.bfp],y.S)
B.beP=x([88,88,147,150,42,46,45,196,205],y.t)
B.bdL=x([43,97,183,117,85,38,35,179,61],y.t)
B.b9I=x([39,53,200,87,26,21,43,232,171],y.t)
B.bcd=x([56,34,51,104,114,102,29,93,77],y.t)
B.bdo=x([39,28,85,171,58,165,90,98,64],y.t)
B.b95=x([34,22,116,206,23,34,43,166,73],y.t)
B.apn=x([107,54,32,26,51,1,81,43,31],y.t)
B.bih=x([68,25,106,22,64,171,36,225,114],y.t)
B.b7t=x([34,19,21,102,132,188,16,76,124],y.t)
B.bjl=x([62,18,78,95,85,57,50,48,51],y.t)
B.b83=x([B.beP,B.bdL,B.b9I,B.bcd,B.bdo,B.b95,B.apn,B.bih,B.b7t,B.bjl],y.S)
B.bdg=x([193,101,35,159,215,111,89,46,111],y.t)
B.b0p=x([60,148,31,172,219,228,21,18,111],y.t)
B.aTI=x([112,113,77,85,179,255,38,120,114],y.t)
B.bjh=x([40,42,1,196,245,209,10,25,109],y.t)
B.bbQ=x([88,43,29,140,166,213,37,43,154],y.t)
B.b98=x([61,63,30,155,67,45,68,1,209],y.t)
B.b9Z=x([100,80,8,43,154,1,51,26,71],y.t)
B.aNB=x([142,78,78,16,255,128,34,197,171],y.t)
B.bcR=x([41,40,5,102,211,183,4,1,221],y.t)
B.b8o=x([51,50,17,168,209,192,23,25,82],y.t)
B.b7X=x([B.bdg,B.b0p,B.aTI,B.bjh,B.bbQ,B.b98,B.b9Z,B.aNB,B.bcR,B.b8o],y.S)
B.b9z=x([138,31,36,171,27,166,38,44,229],y.t)
B.b7T=x([67,87,58,169,82,115,26,59,179],y.t)
B.bgi=x([63,59,90,180,59,166,93,73,154],y.t)
B.biR=x([40,40,21,116,143,209,34,39,175],y.t)
B.aNJ=x([47,15,16,183,34,223,49,45,183],y.t)
B.b28=x([46,17,33,183,6,98,15,32,183],y.t)
B.bla=x([57,46,22,24,128,1,54,17,37],y.t)
B.ba4=x([65,32,73,115,28,128,23,128,205],y.t)
B.bep=x([40,3,9,115,51,192,18,6,223],y.t)
B.bah=x([87,37,9,115,59,77,64,21,47],y.t)
B.bcQ=x([B.b9z,B.b7T,B.bgi,B.biR,B.aNJ,B.b28,B.bla,B.ba4,B.bep,B.bah],y.S)
B.bks=x([104,55,44,218,9,54,53,130,226],y.t)
B.aVU=x([64,90,70,205,40,41,23,26,57],y.t)
B.bgh=x([54,57,112,184,5,41,38,166,213],y.t)
B.b97=x([30,34,26,133,152,116,10,32,134],y.t)
B.bf8=x([39,19,53,221,26,114,32,73,255],y.t)
B.b8k=x([31,9,65,234,2,15,1,118,73],y.t)
B.bcN=x([75,32,12,51,192,255,160,43,51],y.t)
B.b9d=x([88,31,35,67,102,85,55,186,85],y.t)
B.baY=x([56,21,23,111,59,205,45,37,192],y.t)
B.bbg=x([55,38,70,124,73,102,1,34,98],y.t)
B.bkH=x([B.bks,B.aVU,B.bgh,B.b97,B.bf8,B.b8k,B.bcN,B.b9d,B.baY,B.bbg],y.S)
B.baW=x([125,98,42,88,104,85,117,175,82],y.t)
B.b9h=x([95,84,53,89,128,100,113,101,45],y.t)
B.bdT=x([75,79,123,47,51,128,81,171,1],y.t)
B.aVM=x([57,17,5,71,102,57,53,41,49],y.t)
B.bg_=x([38,33,13,121,57,73,26,1,85],y.t)
B.bk7=x([41,10,67,138,77,110,90,47,114],y.t)
B.bcI=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7x=x([101,29,16,10,85,128,101,196,26],y.t)
B.b9U=x([57,18,10,102,102,213,34,20,43],y.t)
B.bbL=x([117,20,15,36,163,128,68,1,26],y.t)
B.bcv=x([B.baW,B.b9h,B.bdT,B.aVM,B.bg_,B.bk7,B.bcI,B.b7x,B.b9U,B.bbL],y.S)
B.bae=x([102,61,71,37,34,53,31,243,192],y.t)
B.bjX=x([69,60,71,38,73,119,28,222,37],y.t)
B.baj=x([68,45,128,34,1,47,11,245,171],y.t)
B.ayc=x([62,17,19,70,146,85,55,62,70],y.t)
B.bl2=x([37,43,37,154,100,163,85,160,1],y.t)
B.bjC=x([63,9,92,136,28,64,32,201,85],y.t)
B.bhL=x([75,15,9,9,64,255,184,119,16],y.t)
B.b7Q=x([86,6,28,5,64,255,25,248,1],y.t)
B.bfi=x([56,8,17,132,137,255,55,116,128],y.t)
B.aUH=x([58,15,20,82,135,57,26,121,40],y.t)
B.bds=x([B.bae,B.bjX,B.baj,B.ayc,B.bl2,B.bjC,B.bhL,B.b7Q,B.bfi,B.aUH],y.S)
B.be2=x([164,50,31,137,154,133,25,35,218],y.t)
B.b7N=x([51,103,44,131,131,123,31,6,158],y.t)
B.bjx=x([86,40,64,135,148,224,45,183,128],y.t)
B.bcA=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0w=x([45,16,21,91,64,222,7,1,197],y.t)
B.biS=x([56,21,39,155,60,138,23,102,213],y.t)
B.bkC=x([83,12,13,54,192,255,68,47,28],y.t)
B.ber=x([85,26,85,85,128,128,32,146,171],y.t)
B.bcj=x([18,11,7,63,144,171,4,4,246],y.t)
B.b84=x([35,27,10,146,174,171,12,26,128],y.t)
B.bc2=x([B.be2,B.b7N,B.bjx,B.bcA,B.b0w,B.biS,B.bkC,B.ber,B.bcj,B.b84],y.S)
B.bgY=x([190,80,35,99,180,80,126,54,45],y.t)
B.bi9=x([85,126,47,87,176,51,41,20,32],y.t)
B.bga=x([101,75,128,139,118,146,116,128,85],y.t)
B.bhC=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVz=x([71,30,17,119,118,255,17,18,138],y.t)
B.bdr=x([101,38,60,138,55,70,43,26,142],y.t)
B.bc8=x([146,36,19,30,171,255,97,27,20],y.t)
B.beM=x([138,45,61,62,219,1,81,188,64],y.t)
B.bji=x([32,41,20,117,151,142,20,21,163],y.t)
B.bic=x([112,19,12,61,195,128,48,4,24],y.t)
B.bgs=x([B.bgY,B.bi9,B.bga,B.bhC,B.aVz,B.bdr,B.bc8,B.beM,B.bji,B.bic],y.S)
B.bcP=x([B.apl,B.biZ,B.b83,B.b7X,B.bcQ,B.bkH,B.bcv,B.bds,B.bc2,B.bgs],y.o)
B.uO=new A.oQ(0,"none")
B.ix=new A.oQ(1,"palette")
B.a7j=new A.oQ(2,"rgb")
B.c_5=new A.oQ(3,"gray")
B.c_6=new A.oQ(4,"reserved4")
B.c_7=new A.oQ(5,"reserved5")
B.c_8=new A.oQ(6,"reserved6")
B.c_9=new A.oQ(7,"reserved7")
B.c_a=new A.oQ(8,"reserved8")
B.iy=new A.oQ(9,"paletteRle")
B.a7i=new A.oQ(10,"rgbRle")
B.c_4=new A.oQ(11,"grayRle")
B.bcY=x([B.uO,B.ix,B.a7j,B.c_5,B.c_6,B.c_7,B.c_8,B.c_9,B.c_a,B.iy,B.a7i,B.c_4],C.S("E<oQ>"))
B.bdS=x([A.dob(),A.doi(),A.dok(),A.dod(),A.dog(),A.dom(),A.dof(),A.dol(),A.doc(),A.doe()],y.y)
B.yX=x([8,0,8,0],y.t)
B.aVP=x([5,3,5,3],y.t)
B.aNG=x([3,5,3,5],y.t)
B.IP=x([0,8,0,8],y.t)
B.O8=x([4,4,4,4],y.t)
B.aTG=x([4,4,0,0],y.t)
B.RH=x([B.yX,B.aVP,B.aNG,B.IP,B.yX,B.O8,B.aTG,B.IP],y.S)
B.RT=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rN=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.RW=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.S_=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rO=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.S7=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.SJ=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bPM=new A.DT(0,"none")
B.bPN=new A.DT(1,"sub")
B.bPO=new A.DT(2,"up")
B.bPP=new A.DT(3,"average")
B.bPQ=new A.DT(4,"paeth")
B.SN=x([B.bPM,B.bPN,B.bPO,B.bPP,B.bPQ],C.S("E<DT>"))
B.hj=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mY=x([0,1,3,7,15,31,63,127,255],y.t)
B.zj=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eS=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kV=x([B.eS,B.eS,B.eS],y.S)
B.bcc=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bki=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b7b=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bcL=x([B.bcc,B.bki,B.b7b],y.S)
B.baN=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.ba7=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.TE=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7K=x([B.baN,B.ba7,B.TE],y.S)
B.bjs=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bfa=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Tg=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bhH=x([B.bjs,B.bfa,B.Tg],y.S)
B.Qa=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b8I=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.be7=x([B.Qa,B.b8I,B.eS],y.S)
B.yH=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bdX=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8Y=x([B.yH,B.bdX,B.Tg],y.S)
B.aTt=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.baF=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rX=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbS=x([B.aTt,B.baF,B.rX],y.S)
B.b9S=x([B.kV,B.bcL,B.b7K,B.bhH,B.be7,B.b8Y,B.bbS,B.kV],y.o)
B.aBq=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bc5=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bgg=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bid=x([B.aBq,B.bc5,B.bgg],y.S)
B.zs=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b7k=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0x=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bf5=x([B.zs,B.b7k,B.b0x],y.S)
B.bag=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bjk=x([B.Qa,B.bag,B.eS],y.S)
B.bin=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bdV=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdA=x([B.bin,B.bdV,B.eS],y.S)
B.aY8=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNy=x([B.yH,B.aY8,B.eS],y.S)
B.TM=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0v=x([B.TM,B.TE,B.eS],y.S)
B.beZ=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Qm=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aY5=x([B.beZ,B.Qm,B.rX],y.S)
B.aTA=x([B.bid,B.bf5,B.bjk,B.bdA,B.aNy,B.b0v,B.aY5,B.kV],y.o)
B.bgu=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b8r=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bhK=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b8V=x([B.bgu,B.b8r,B.bhK],y.S)
B.b8M=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.beX=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bbp=x([B.yH,B.b8M,B.beX],y.S)
B.bgV=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8E=x([B.TM,B.bgV,B.eS],y.S)
B.bhV=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8J=x([B.zs,B.bhV,B.rX],y.S)
B.TN=x([B.eS,B.rX,B.eS],y.S)
B.aTx=x([B.b8V,B.bbp,B.b8E,B.b8J,B.TN,B.kV,B.kV,B.kV],y.o)
B.baE=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9g=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b8m=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bby=x([B.baE,B.b9g,B.b8m],y.S)
B.aQi=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.biG=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b8X=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.biF=x([B.aQi,B.biG,B.b8X],y.S)
B.bkW=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b8g=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aY4=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bek=x([B.bkW,B.b8g,B.aY4],y.S)
B.bkw=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdh=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdp=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b5Q=x([B.bkw,B.bdh,B.bdp],y.S)
B.b76=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.baV=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bhi=x([B.b76,B.baV,B.zs],y.S)
B.aXY=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bko=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b9u=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.ayb=x([B.aXY,B.bko,B.b9u],y.S)
B.bl3=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b8H=x([B.bl3,B.Qm,B.eS],y.S)
B.aY3=x([B.bby,B.biF,B.bek,B.b5Q,B.bhi,B.ayb,B.b8H,B.TN],y.o)
B.bi1=x([B.b9S,B.aTA,B.aTx,B.aY3],y.M)
B.aa1=new A.mG(1,"rle8")
B.aa6=new A.mG(2,"rle4")
B.aa7=new A.mG(4,"jpeg")
B.aa8=new A.mG(5,"png")
B.aa9=new A.mG(7,"reserved7")
B.aaa=new A.mG(8,"reserved8")
B.aab=new A.mG(9,"reserved9")
B.aa2=new A.mG(10,"reserved10")
B.aa3=new A.mG(11,"cmyk")
B.aa4=new A.mG(12,"cmykRle8")
B.aa5=new A.mG(13,"cmykRle4")
B.Th=x([B.E0,B.aa1,B.aa6,B.vR,B.aa7,B.aa8,B.vS,B.aa9,B.aaa,B.aab,B.aa2,B.aa3,B.aa4,B.aa5],C.S("E<mG>"))
B.zm=x([0,128,192,224,240,248,252,254,255],y.t)
B.Tx=x([137,80,78,71,13,10,26,10],y.t)
B.zn=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.biz=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.biL=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a80=new A.LX(0,"predictor")
B.c1m=new A.LX(1,"crossColor")
B.c1n=new A.LX(2,"subtractGreen")
B.a81=new A.LX(3,"colorIndexing")
B.bjc=x([B.a80,B.c1m,B.c1n,B.a81],C.S("E<LX>"))
B.eT=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bjS=x([A.don(),A.doh(),A.dox(),A.dov(),A.dop(),A.doo(),A.doq()],y.y)
B.TY=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bk2=x([null,A.doQ(),A.doR(),A.doP()],C.S("E<~(y,y,y,y,y,dN)?>"))
B.U6=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.tb=x([0,36,72,109,145,182,218,255],y.t)
B.fK=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bkk=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jh=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bQ1=new A.uX(0,"bitmap")
B.a5q=new A.uX(1,"grayscale")
B.bQ2=new A.uX(2,"indexed")
B.a5r=new A.uX(3,"rgb")
B.a5s=new A.uX(4,"cmyk")
B.bQ3=new A.uX(5,"multiChannel")
B.bQ4=new A.uX(6,"duoTone")
B.a5t=new A.uX(7,"lab")
B.bkn=x([B.bQ1,B.a5q,B.bQ2,B.a5r,B.a5s,B.bQ3,B.bQ4,B.a5t],C.S("E<uX>"))
B.bkJ=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.tf=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aI_=x([2,6,2,6],y.t)
B.aY0=x([6,2,6,2],y.t)
B.aHY=x([2,2,6,6],y.t)
B.aBo=x([1,3,3,9],y.t)
B.aTD=x([4,0,12,0],y.t)
B.aND=x([3,1,9,3],y.t)
B.b3Z=x([8,8,0,0],y.t)
B.aTE=x([4,12,0,0],y.t)
B.aAS=x([16,0,0,0],y.t)
B.axF=x([12,4,0,0],y.t)
B.aY1=x([6,6,2,2],y.t)
B.aNH=x([3,9,1,3],y.t)
B.axE=x([12,0,4,0],y.t)
B.b79=x([9,3,3,1],y.t)
B.dL=x([B.O8,B.aI_,B.yX,B.aY0,B.aHY,B.aBo,B.aTD,B.aND,B.b3Z,B.aTE,B.aAS,B.axF,B.aY1,B.aNH,B.axE,B.b79],y.S)
B.kW=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bFD={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Zq=new C.q(B.bFD,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.S("q<m,y>"))
B.zN=new C.ak([34665,"exif",40965,"interop",34853,"gps"],C.S("ak<y,m>"))
B.a0q=new C.ak([B.eP,1,B.fd,3,B.fe,15,B.aI,255,B.cS,65535,B.hV,4294967295,B.iY,127,B.iZ,32767,B.j_,2147483647,B.he,1,B.hU,1,B.iX,1],C.S("ak<nm,y>"))
B.nG=new A.DU(0,"invalid")
B.a5h=new A.DU(1,"pbm")
B.a5i=new A.DU(2,"pgm2")
B.AR=new A.DU(3,"pgm5")
B.a5j=new A.DU(4,"ppm3")
B.AS=new A.DU(5,"ppm6")
B.Ck=new A.tr(0,"bilevel")
B.c_f=new A.tr(1,"gray4bit")
B.c_g=new A.tr(2,"gray")
B.c_h=new A.tr(3,"grayAlpha")
B.c_i=new A.tr(4,"palette")
B.a7l=new A.tr(5,"rgb")
B.c_j=new A.tr(6,"rgba")
B.c_k=new A.tr(7,"yCbCrSub")
B.uR=new A.tr(8,"generic")
B.c_l=new A.tr(9,"invalid")
B.oa=new A.Ti(0,"undefined")
B.CW=new A.Ti(1,"lossy")
B.v0=new A.Ti(2,"lossless")
B.c21=new A.Ti(3,"animated")
B.vg=new A.TN(0,"none")
B.c4z=new A.TN(1,"partial")
B.c4A=new A.TN(2,"full")
B.of=new A.TN(3,"finish")})();(function staticFields(){$.wv=C.cN()
$.cBj=null
$.cMU=!1
$.cMV=C.b([A.cD5(),A.doz(),A.doE(),A.doF(),A.doG(),A.doH(),A.doI(),A.doJ(),A.doK(),A.doL(),A.doA(),A.doB(),A.doC(),A.doD(),A.cD5(),A.cD5()],C.S("E<y(ro,y,y)>"))
$.ir=null
$.cHB=C.cN()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"duf","cVw",()=>A.cB0(B.rB,B.Ms,257,286,15))
x($,"due","cVv",()=>A.cB0(B.Q8,B.rw,0,30,15))
x($,"dud","cVu",()=>A.cB0(null,B.aI2,0,19,7))
x($,"dqH","cTx",()=>A.amj(B.bkk))
x($,"dqG","cTw",()=>A.amj(B.b7n))
x($,"dxZ","cw5",()=>{var v=null,u="ISOSpeed"
return C.H([11,A.b7("ProcessingSoftware",B.ch,v),254,A.b7("SubfileType",B.dr,1),255,A.b7("OldSubfileType",B.dr,1),256,A.b7("ImageWidth",B.dr,1),257,A.b7("ImageLength",B.dr,1),258,A.b7("BitsPerSample",B.bZ,1),259,A.b7("Compression",B.bZ,1),262,A.b7("PhotometricInterpretation",B.bZ,1),263,A.b7("Thresholding",B.bZ,1),264,A.b7("CellWidth",B.bZ,1),265,A.b7("CellLength",B.bZ,1),266,A.b7("FillOrder",B.bZ,1),269,A.b7("DocumentName",B.ch,v),270,A.b7("ImageDescription",B.ch,v),271,A.b7("Make",B.ch,v),272,A.b7("Model",B.ch,v),273,A.b7("StripOffsets",B.dr,v),274,A.b7("Orientation",B.bZ,1),277,A.b7("SamplesPerPixel",B.bZ,1),278,A.b7("RowsPerStrip",B.dr,1),279,A.b7("StripByteCounts",B.dr,1),280,A.b7("MinSampleValue",B.bZ,1),281,A.b7("MaxSampleValue",B.bZ,1),282,A.b7("XResolution",B.ez,1),283,A.b7("YResolution",B.ez,1),284,A.b7("PlanarConfiguration",B.bZ,1),285,A.b7("PageName",B.ch,v),286,A.b7("XPosition",B.ez,1),287,A.b7("YPosition",B.ez,1),290,A.b7("GrayResponseUnit",B.bZ,1),291,A.b7("GrayResponseCurve",B.ay,v),292,A.b7("T4Options",B.ay,v),293,A.b7("T6Options",B.ay,v),296,A.b7("ResolutionUnit",B.bZ,1),297,A.b7("PageNumber",B.bZ,2),300,A.b7("ColorResponseUnit",B.ay,v),301,A.b7("TransferFunction",B.bZ,768),305,A.b7("Software",B.ch,v),306,A.b7("DateTime",B.ch,v),315,A.b7("Artist",B.ch,v),316,A.b7("HostComputer",B.ch,v),317,A.b7("Predictor",B.bZ,1),318,A.b7("WhitePoint",B.ez,2),319,A.b7("PrimaryChromaticities",B.ez,6),320,A.b7("ColorMap",B.bZ,v),321,A.b7("HalftoneHints",B.bZ,2),322,A.b7("TileWidth",B.dr,1),323,A.b7("TileLength",B.dr,1),324,A.b7("TileOffsets",B.dr,v),325,A.b7("TileByteCounts",B.ay,v),326,A.b7("BadFaxLines",B.ay,v),327,A.b7("CleanFaxData",B.ay,v),328,A.b7("ConsecutiveBadFaxLines",B.ay,v),332,A.b7("InkSet",B.ay,v),333,A.b7("InkNames",B.ay,v),334,A.b7("NumberofInks",B.ay,v),336,A.b7("DotRange",B.ay,v),337,A.b7("TargetPrinter",B.ch,v),338,A.b7("ExtraSamples",B.ay,v),339,A.b7("SampleFormat",B.bZ,1),340,A.b7("SMinSampleValue",B.ay,v),341,A.b7("SMaxSampleValue",B.ay,v),342,A.b7("TransferRange",B.ay,v),343,A.b7("ClipPath",B.ay,v),512,A.b7("JPEGProc",B.ay,v),513,A.b7("JPEGInterchangeFormat",B.ay,v),514,A.b7("JPEGInterchangeFormatLength",B.ay,v),529,A.b7("YCbCrCoefficients",B.ez,3),530,A.b7("YCbCrSubSampling",B.bZ,1),531,A.b7("YCbCrPositioning",B.bZ,1),532,A.b7("ReferenceBlackWhite",B.ez,6),700,A.b7("ApplicationNotes",B.bZ,1),18246,A.b7("Rating",B.bZ,1),33421,A.b7("CFARepeatPatternDim",B.ay,v),33422,A.b7("CFAPattern",B.ay,v),33423,A.b7("BatteryLevel",B.ay,v),33432,A.b7("Copyright",B.ch,v),33434,A.b7("ExposureTime",B.ez,1),33437,A.b7("FNumber",B.ez,v),33723,A.b7("IPTC-NAA",B.dr,1),34665,A.b7("ExifOffset",B.ay,v),34675,A.b7("InterColorProfile",B.ay,v),34850,A.b7("ExposureProgram",B.bZ,1),34852,A.b7("SpectralSensitivity",B.ch,v),34853,A.b7("GPSOffset",B.ay,v),34855,A.b7(u,B.dr,1),34856,A.b7("OECF",B.ay,v),34864,A.b7("SensitivityType",B.bZ,1),34866,A.b7("RecommendedExposureIndex",B.dr,1),34867,A.b7(u,B.dr,1),36864,A.b7("ExifVersion",B.i_,v),36867,A.b7("DateTimeOriginal",B.ch,v),36868,A.b7("DateTimeDigitized",B.ch,v),36880,A.b7("OffsetTime",B.ch,v),36881,A.b7("OffsetTimeOriginal",B.ch,v),36882,A.b7("OffsetTimeDigitized",B.ch,v),37121,A.b7("ComponentsConfiguration",B.i_,v),37122,A.b7("CompressedBitsPerPixel",B.ay,v),37377,A.b7("ShutterSpeedValue",B.ay,v),37378,A.b7("ApertureValue",B.ay,v),37379,A.b7("BrightnessValue",B.ay,v),37380,A.b7("ExposureBiasValue",B.ay,v),37381,A.b7("MaxApertureValue",B.ay,v),37382,A.b7("SubjectDistance",B.ay,v),37383,A.b7("MeteringMode",B.ay,v),37384,A.b7("LightSource",B.ay,v),37385,A.b7("Flash",B.ay,v),37386,A.b7("FocalLength",B.ay,v),37396,A.b7("SubjectArea",B.ay,v),37500,A.b7("MakerNote",B.i_,v),37510,A.b7("UserComment",B.i_,v),37520,A.b7("SubSecTime",B.ay,v),37521,A.b7("SubSecTimeOriginal",B.ay,v),37522,A.b7("SubSecTimeDigitized",B.ay,v),40091,A.b7("XPTitle",B.ay,v),40092,A.b7("XPComment",B.ay,v),40093,A.b7("XPAuthor",B.ay,v),40094,A.b7("XPKeywords",B.ay,v),40095,A.b7("XPSubject",B.ay,v),40960,A.b7("FlashPixVersion",B.ay,v),40961,A.b7("ColorSpace",B.bZ,1),40962,A.b7("ExifImageWidth",B.bZ,1),40963,A.b7("ExifImageLength",B.bZ,1),40964,A.b7("RelatedSoundFile",B.ay,v),40965,A.b7("InteroperabilityOffset",B.ay,v),41483,A.b7("FlashEnergy",B.ay,v),41484,A.b7("SpatialFrequencyResponse",B.ay,v),41486,A.b7("FocalPlaneXResolution",B.ay,v),41487,A.b7("FocalPlaneYResolution",B.ay,v),41488,A.b7("FocalPlaneResolutionUnit",B.ay,v),41492,A.b7("SubjectLocation",B.ay,v),41493,A.b7("ExposureIndex",B.ay,v),41495,A.b7("SensingMethod",B.ay,v),41728,A.b7("FileSource",B.ay,v),41729,A.b7("SceneType",B.ay,v),41730,A.b7("CVAPattern",B.ay,v),41985,A.b7("CustomRendered",B.ay,v),41986,A.b7("ExposureMode",B.ay,v),41987,A.b7("WhiteBalance",B.ay,v),41988,A.b7("DigitalZoomRatio",B.ay,v),41989,A.b7("FocalLengthIn35mmFilm",B.ay,v),41990,A.b7("SceneCaptureType",B.ay,v),41991,A.b7("GainControl",B.ay,v),41992,A.b7("Contrast",B.ay,v),41993,A.b7("Saturation",B.ay,v),41994,A.b7("Sharpness",B.ay,v),41995,A.b7("DeviceSettingDescription",B.ay,v),41996,A.b7("SubjectDistanceRange",B.ay,v),42016,A.b7("ImageUniqueID",B.ay,v),42032,A.b7("CameraOwnerName",B.ch,v),42033,A.b7("BodySerialNumber",B.ch,v),42034,A.b7("LensSpecification",B.ay,v),42035,A.b7("LensMake",B.ch,v),42036,A.b7("LensModel",B.ch,v),42037,A.b7("LensSerialNumber",B.ch,v),42240,A.b7("Gamma",B.ez,1),50341,A.b7("PrintIM",B.ay,v),59932,A.b7("Padding",B.ay,v),59933,A.b7("OffsetSchema",B.ay,v),65e3,A.b7("OwnerName",B.ch,v),65001,A.b7("SerialNumber",B.ch,v)],y.p,C.S("akh"))})
w($,"dto","aQF",()=>C.Ju(511))
w($,"dtp","cvR",()=>C.Ju(511))
w($,"dtr","cvS",()=>A.cJO(2041))
w($,"dts","cvT",()=>A.cJO(225))
w($,"dtq","qt",()=>C.Ju(766))
x($,"ds_","cUf",()=>A.cIr(0,0,0))
x($,"duJ","pe",()=>C.Ju(1))
x($,"duK","qv",()=>A.d3m(D.T.gal($.pe()),0,null))
x($,"duC","pd",()=>A.d5b(1))
x($,"duD","qu",()=>J.cY3(D.dx.gal($.pd()),0,null))
x($,"duE","im",()=>C.d5e(1))
x($,"duG","lZ",()=>J.cwg(D.ct.gal($.im()),0,null))
x($,"duF","FT",()=>A.d1Z(D.ct.gal($.im())))
x($,"duz","aQI",()=>C.cyN(1))
x($,"duA","cvV",()=>A.cMC(D.de.gal($.aQI()),0))
x($,"dux","cDJ",()=>C.bcJ(1))
x($,"duy","cVM",()=>A.cMC(D.hm.gal($.cDJ()),0))
x($,"duH","cDK",()=>A.d9I(1))
x($,"duI","cVO",()=>{var v=$.cDK()
return A.d2_(v.gal(v))})})()};
(a=>{a["iFG2yPm48GVF9Ywnztxf2Iw7Jso="]=a.current})($__dart_deferred_initializers__);