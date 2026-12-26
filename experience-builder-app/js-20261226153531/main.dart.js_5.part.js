/*! Experience Builder. Copyright (c) 2023-2026 Dlightning (https://dlightning.org). All rights reserved. See LICENSE.txt */((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
ao0(d){var x=new A.b75()
x.aKe(d)
return x},
b75:function b75(){this.a=$
this.b=0
this.c=2147483647},
bw3:function bw3(){},
cqL:function cqL(){},
bw4:function bw4(){},
cqM:function cqM(){},
d5Q(d,e,f,g){var x=A.cG5(),w=A.cG5(),v=A.cG5(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aZB(d,f,x,w,v,u,t,s)
x.aQH(e,g)
x.aQG(B.oC)
return x},
cLW(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cG5(){return new A.bUh()},
dhl(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dhm(r,s)
v&2&&C.J(d)
d[t]=r}},
dhm(d,e){var x,w=0
do{x=A.qI(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qI(w,1)},
cT2(d){return d<256?B.Qd[d]:B.Qd[256+A.qI(d,7)]},
cGl(d,e,f,g,h){return new A.clp(d,e,f,g,h)},
qI(d,e){if(d>=0)return D.i.nf(d,e)
else return D.i.nf(d,e)+D.i.ek(2,(~e>>>0)+65536&65535)},
UF:function UF(d,e){this.a=d
this.b=e},
aZB:function aZB(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.aq=_.af=_.a9=_.D=_.bW=_.bB=_.y2=_.y1=_.xr=$},
u5:function u5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bUh:function bUh(){this.c=this.b=this.a=$},
clp:function clp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b8g:function b8g(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bw2:function bw2(){},
aBn:function aBn(){},
ahF:function ahF(d,e){this.a=d
this.b=e},
aoH(d,e,f,g){var x,w,v=new A.b8m(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cH(d))
x=J.e1(D.W.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b8m:function b8m(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b8n:function b8n(){},
cEe(d,e){var x=e==null?32768:e
return new A.asG(new Uint8Array(x),d)},
asG:function asG(d,e){this.b=0
this.c=d
this.a=e},
bge:function bge(){},
aWH:function aWH(d,e){this.a=d
this.b=e},
iK:function iK(d){this.a=-1
this.b=d},
OP:function OP(d){this.a=d},
OQ:function OQ(d){this.a=d},
OR:function OR(d){this.a=d},
OS:function OS(d){this.a=d},
OT:function OT(d){this.a=d},
OU:function OU(d){this.a=d},
OW:function OW(d,e){this.a=d
this.b=e},
OX:function OX(d){this.a=d},
OY:function OY(d,e){this.a=d
this.b=e},
OZ:function OZ(d){this.a=d},
P_:function P_(d,e){this.a=d
this.b=e},
d4F(d,e,f,g){var x=new A.Hd(new Uint8Array(4))
x.aK4(d,e,f,g)
return x},
zy:function zy(d){this.a=d},
aiy:function aiy(d){this.a=d},
Hd:function Hd(d){this.a=d},
aS7(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a1s.h(0,f)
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
case 1:return D.i.a_(C.ch(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.a_(C.ch(d),6)
case 2:return D.i.a_(C.ch(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.a_(C.ch(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.a_(C.ch(d),14)
case 2:return D.i.a_(C.ch(d),12)
case 3:return D.i.a_(C.ch(d),8)
case 4:return d
case 5:return C.ch(d)<<8>>>0
case 6:return D.i.a_(C.ch(d),9)
case 7:return D.i.a_(C.ch(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.a_(C.ch(d),30)
case 2:return D.i.a_(C.ch(d),28)
case 3:return D.i.a_(C.ch(d),24)
case 4:return D.i.a_(C.ch(d),16)
case 5:return d
case 6:return D.i.a_(C.ch(d),25)
case 7:return D.i.a_(C.ch(d),17)
case 8:return D.i.a_(C.ch(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.a_(C.ch(d),5)
case 2:return d<=0?0:D.i.a_(C.ch(d),3)
case 3:return d<=0?0:C.ch(d)<<1>>>0
case 4:return d<=0?0:C.ch(d)*516
case 5:return d<=0?0:C.ch(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.a_(C.ch(d),15)
case 2:return d<=0?0:D.i.a_(C.ch(d),11)
case 3:return d<=0?0:D.i.a_(C.ch(d),7)
case 4:return d<=0?0:C.ch(d)<<1>>>0
case 5:return d<=0?0:C.ch(d)*131076
case 6:return D.i.a_(C.ch(d),8)
case 7:return d
case 8:return C.ch(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.a_(C.ch(d),29)
case 2:return d<=0?0:D.i.a_(C.ch(d),27)
case 3:return d<=0?0:D.i.a_(C.ch(d),23)
case 4:return d<=0?0:D.i.a_(C.ch(d),16)
case 5:return d<=0?0:C.ch(d)<<1>>>0
case 6:return D.i.a_(C.ch(d),24)
case 7:return D.i.a_(C.ch(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.j.I(D.j.ak(d,0,1)*3)
case 2:return D.j.I(D.j.ak(d,0,1)*15)
case 3:return D.j.I(D.j.ak(d,0,1)*255)
case 4:return D.j.I(D.j.ak(d,0,1)*65535)
case 5:return D.j.I(D.j.ak(d,0,1)*4294967295)
case 6:return D.j.I(d<0?D.j.ak(d,-1,1)*128:D.j.ak(d,-1,1)*127)
case 7:return D.j.I(d<0?D.j.ak(d,-1,1)*32768:D.j.ak(d,-1,1)*32767)
case 8:return D.j.I(d<0?D.j.ak(d,-1,1)*2147483648:D.j.ak(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nE:function nE(d,e){this.a=d
this.b=e},
ahm:function ahm(d,e){this.a=d
this.b=e},
a_4(d){var x=new A.PO(C.M(y.N,y.P))
x.aKf(d)
return x},
cCW(d){var x=new A.PO(C.M(y.N,y.P))
x.n6(0,d)
return x},
PO:function PO(d){this.a=d},
aFa:function aFa(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.am_(d,e)},
am_:function am_(d,e){this.a=d
this.b=e},
uV:function uV(d){this.a=d},
b7o:function b7o(d){this.a=d},
cNF(d){var x=new A.rc(C.M(y.p,y.r),new A.uV(C.M(y.N,y.P)))
x.bfM(d)
return x},
rc:function rc(d,e){this.a=d
this.b=e},
b7p:function b7p(d){this.a=d},
b7q:function b7q(d){this.a=d},
cNM(d,e){var x=new A.J_(new Uint16Array(e))
x.aKk(d,e)
return x},
cNH(d,e){var x=new A.xr(new Uint32Array(e))
x.aKh(d,e)
return x},
cNI(d,e){var x,w=J.hE(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Sr(d.ae(),d.ae())
return new A.IW(w)},
cNL(d,e){var x=new A.IZ(new Int16Array(e))
x.aKj(d,e)
return x},
cNJ(d,e){var x=new A.IX(new Int32Array(e))
x.aKi(d,e)
return x},
cNK(d,e){var x,w,v,u,t=J.hE(e,y.i)
for(x=0;x<e;++x){w=d.ae()
v=$.ir()
v.$flags&2&&C.J(v)
v[0]=w
w=$.mh()
u=w[0]
v[0]=d.ae()
t[x]=new A.Sr(u,w[0])}return new A.IY(t)},
cNN(d,e){var x=new A.Qs(new Float32Array(e))
x.aKl(d,e)
return x},
cNG(d,e){var x=new A.Qr(new Float64Array(e))
x.aKg(d,e)
return x},
nG:function nG(d,e){this.a=d
this.b=e},
kM:function kM(){},
A8:function A8(d){this.a=d},
IV:function IV(d){this.a=d},
J_:function J_(d){this.a=d},
xr:function xr(d){this.a=d},
IW:function IW(d){this.a=d},
Dv:function Dv(d){this.a=d},
IZ:function IZ(d){this.a=d},
IX:function IX(d){this.a=d},
IY:function IY(d){this.a=d},
Qs:function Qs(d){this.a=d},
Qr:function Qr(d){this.a=d},
Qt:function Qt(d){this.a=d},
cKS(d){var x,w,v=new A.aVr()
if(!A.cC0(d))C.aA(A.cs("Not a bitmap file."))
d.d+=2
x=d.ae()
w=$.ir()
w.$flags&2&&C.J(w)
w[0]=x
x=$.mh()
d.d+=4
w[0]=d.ae()
v.b=x[0]
return v},
cC0(d){if(d.c-d.d<2)return!1
return A.cB(d,null,0).az()===19778},
d3L(d,e){var x,w,v,u,t=e==null?A.cKS(d):e,s=d.d,r=d.ae(),q=d.ae(),p=$.ir()
p.$flags&2&&C.J(p)
p[0]=q
q=$.mh()
x=q[0]
p[0]=d.ae()
q=q[0]
w=d.az()
v=d.az()
u=B.Ui[d.ae()]
d.ae()
p[0]=d.ae()
p[0]=d.ae()
p=d.ae()
d.ae()
s=new A.GQ(t,x,q,r,w,v,u,p,s)
s.a9J(d,e)
return s},
mW:function mW(d,e){this.a=d
this.b=e},
aVr:function aVr(){this.b=$},
GQ:function GQ(d,e,f,g,h,i,j,k,l){var _=this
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
Y3:function Y3(d){this.a=$
this.b=null
this.c=d},
aVq:function aVq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aZL:function aZL(d){this.a=$
this.b=null
this.c=d},
aZj:function aZj(){},
aZn:function aZn(){},
am6:function am6(d){this.c=d},
aoK:function aoK(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
PS:function PS(d,e){this.a=d
this.b=e},
I0:function I0(d,e){this.a=d
this.b=e},
am7:function am7(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cMA(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b8t(f,e)
case 2:return new A.aoM(f,g==null?1:g,e)
case 3:return new A.aoM(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b8r(f,x,e)
w.aKq(e,f,x)
return w
case 5:return new A.b8s(f,g==null?16:g,e)
case 6:return new A.aoK(f,g==null?32:g,!1,e)
case 7:return new A.aoK(f,g==null?32:g,!0,e)
default:throw C.t(A.cs("Invalid compression type: "+d.k(0)))}},
uK:function uK(d,e){this.a=d
this.b=e},
b1Z:function b1Z(){},
b8q:function b8q(){},
d75(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cs("Incomplete huffman data"))
return}x=d.d
w=d.ae()
v=d.ae()
d.d+=4
u=d.ae()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cs("Invalid huffman table size"))
d.d+=4
s=C.cb(65537,0,!1,y.p)
r=J.kp(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.am8()
A.d76(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cs("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d72(s,w,v,r)
A.d74(s,r,d,u,v,g,f)},
d74(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b9(g+7,8)
for(x=0;f.d<n;){A.cCY(o,f)
for(;w=o[1],w>=14;){v=e[D.i.nf(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cCZ(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cs(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cCY(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.nf(o[0],w)&D.i.ek(1,s)-1)>>>0){o[1]=w
r=A.cCZ(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cs(p))}}}q=8-g&7
o[0]=D.i.a_(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eI(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cCZ(v.b,h,o,f,j,x,i)}else throw C.t(A.cs(p))}if(x!==i)throw C.t(A.cs("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cCZ(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cCY(f,g)
x=f[1]-8
f[1]=x
w=D.i.nf(f[0],x)&255
if(i+w>j)throw C.t(A.cs(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.J(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.J(h)
h[i]=d}else throw C.t(A.cs(s))
i=t}return i},
d72(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ik(u,t)!==0)throw C.t(A.cs(n))
if(t>14){s=g[D.i.fY(u,t-14)]
if(s.a!==0)throw C.t(A.cs(n))
v=++s.b
r=s.c
if(r!=null){v=C.cb(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eI(u,v)
for(p=D.i.eI(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cs(n))
s.a=t
s.b=e}}}},
d76(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cs(s))
w=A.cMB(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cs(s))
v=A.cMB(8,p,d)+6
if(f+v>x)throw C.t(A.cs(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cs(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d73(h)},
d73(d){var x,w,v,u,t,s=C.cb(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cCY(d,e){d[0]=((d[0]<<8|e.cv())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cMB(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.L(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.nf(e[0],x)&D.i.ek(1,d)-1)>>>0},
am8:function am8(){this.b=this.a=0
this.c=null},
d77(d){var x=new A.am9(C.b([],y.m))
x.a9L(d)
return x},
d78(d){var x=A.dg(d,!1,null,0)
if(x.ae()!==20000630)return!1
if(x.cv()!==2)return!1
if((x.qI()&4294967289)>>>0!==0)return!1
return!0},
am9:function am9(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cO5(d,e,f){var x=new A.aoL(d,C.b([],y.Q),C.M(y.N,y.n),B.HG,e)
x.aK9(d,e,f)
return x},
a_b:function a_b(){},
b20:function b20(d,e){this.a=d
this.b=e},
aoL:function aoL(d,e,f,g,h){var _=this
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
b8r:function b8r(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aJF:function aJF(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b8s:function b8s(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b8t:function b8t(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
aoM:function aoM(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b2_:function b2_(){this.a=null},
cNi(d){var x=new Uint8Array(d*3)
return new A.a00(A.d85(d),d,null,new A.vk(x,d,3))},
d84(d){return new A.a00(d.a,d.b,d.c,A.cPu(d.d))},
d85(d){var x
for(x=1;x<=8;++x)if(D.i.ek(1,x)>=d)return x
return 0},
a00:function a00(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a01:function a01(){},
aoN:function aoN(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
ank:function ank(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b5x:function b5x(){var _=this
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
cNC(d){var x,w,v,u
if(d.az()!==0)return null
x=d.az()
if(x>=3)return null
if(B.ar1[x]===B.Ip)return null
w=d.az()
v=J.hE(w,y.Y)
for(u=0;u<w;++u){J.L(d.a,d.d++)
J.L(d.a,d.d++)
J.L(d.a,d.d++);++d.d
d.az()
d.az()
v[u]=new A.aoj(d.ae(),d.ae())}return new A.b7i(w,v)},
Qo:function Qo(d,e){this.a=d
this.b=e},
b7i:function b7i(d,e){this.d=d
this.e=e},
aoj:function aoj(d,e){this.d=d
this.e=e},
b7h:function b7h(d,e,f,g,h,i,j,k,l){var _=this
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
aoi:function aoi(){this.b=this.a=null},
aiE:function aiE(d,e,f){this.e=d
this.f=e
this.r=f},
IF:function IF(){},
IG:function IG(d){this.a=d},
a0l:function a0l(d){this.a=d},
b8O:function b8O(){this.d=null},
DR:function DR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b8R(){var x=C.cb(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.xD(0,v)
v=J.xD(0,v)
return new A.b8Q(new A.PO(C.M(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b8Q:function b8Q(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b8S:function b8S(d,e){this.a=d
this.b=e},
Vb:function Vb(d){this.a=d
this.b=0},
aoX:function aoX(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b8U:function b8U(){this.b=this.a=0},
b8V:function b8V(){this.r=this.f=$},
aoY:function aoY(d,e,f,g,h,i,j,k){var _=this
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
R3:function R3(){},
S8:function S8(d,e){this.a=d
this.b=e},
a3e:function a3e(d,e){this.a=d
this.b=e},
a3g:function a3g(){},
aoO:function aoO(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cDH(){var x=y.N
return new A.b8u(C.M(x,x),C.b([],y.d),C.b([],y.t))},
Eq:function Eq(d,e){this.a=d
this.b=e},
bix:function bix(){},
b8u:function b8u(d,e,f){var _=this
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
a3f:function a3f(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
Er:function Er(d,e){this.a=d
this.b=e},
KQ:function KQ(d){this.b=this.a=0
this.e=d},
biy:function biy(d){this.b=this.a=null
this.c=d},
biz:function biz(){},
au3:function au3(){this.a=null},
au4:function au4(){this.a=null},
y7:function y7(){},
au6:function au6(){this.a=null},
au7:function au7(){this.a=null},
aua:function aua(){this.a=null},
aub:function aub(){this.a=null},
a3v:function a3v(d){this.b=d},
au9:function au9(){this.c=null},
bji:function bji(){var _=this
_.w=_.r=_.f=_.e=$},
Sh:function Sh(d){this.a=d
this.c=null},
cEB(d){var x=new A.bjk(C.M(y.p,y.a2))
x.aKI(d)
return x},
cEF(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.j.I(D.j.ak((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bjl(d,e){if(e===0)return 0
return D.i.I(D.i.ak(D.j.I(255*(1-(1-d/255)/(e/255))),0,255))},
bjn(d,e){return D.i.I(D.i.ak(d+e-255,0,255))},
cEH(d,e){return D.i.I(D.i.ak(255-(255-e)*(255-d),0,255))},
bjm(d,e){if(e===255)return 255
return D.j.I(D.j.ak(d/255/(1-e/255)*255,0,255))},
cEI(d,e){var x=d/255,w=e/255,v=1-w
return D.j.ad(255*(v*w*x+w*(1-v*(1-x))))},
cED(d,e){var x=e/255,w=d/255
if(w<0.5)return D.j.ad(510*x*w)
else return D.j.ad(255*(1-2*(1-x)*(1-w)))},
cEJ(d,e){if(e<128)return A.bjl(d,2*e)
else return A.bjm(d,2*(e-128))},
cEE(d,e){var x
if(e<128)return A.bjn(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cEG(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cEC(d,e){return D.j.ad(e+d-2*e*d/255)},
qg(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cQ7(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.M(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.Y)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.iA(b2,b2,B.aL,0,B.bU,b7,b2,0,v,b2,B.aL,b6,!1)
if(t===-1)throw C.t(A.cs("PSD: unsupported bit depth: "+C.A(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.ga5(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.u();){j=x.gN(x)
n+=t
switch(b4){case B.a6u:j.saC(0,A.qg(r.c,n,t))
j.saN(A.qg(q.c,n,t))
j.saO(0,A.qg(p.c,n,t))
j.saM(0,v?A.qg(o.c,n,t):255)
if(j.gaM(j)!==0){j.saC(0,(j.gaC(j)+j.gaM(j)-255)*255/j.gaM(j))
j.saN((j.gaN()+j.gaM(j)-255)*255/j.gaM(j))
j.saO(0,(j.gaO(j)+j.gaM(j)-255)*255/j.gaM(j))}break
case B.a6w:i=A.qg(r.c,n,t)
h=A.qg(q.c,n,t)
g=A.qg(p.c,n,t)
f=v?A.qg(o.c,n,t):255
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
a7=[D.j.I(D.j.ak(a4*255,0,255)),D.j.I(D.j.ak(a5*255,0,255)),D.j.I(D.j.ak(a6*255,0,255))]
j.saC(0,a7[0])
j.saN(a7[1])
j.saO(0,a7[2])
j.saM(0,f)
break
case B.a6t:a8=A.qg(r.c,n,t)
f=k?A.qg(o.c,n,t):255
j.saC(0,a8)
j.saN(a8)
j.saO(0,a8)
j.saM(0,f)
break
case B.a6v:a9=A.qg(r.c,n,t)
b0=A.qg(q.c,n,t)
e=A.qg(p.c,n,t)
b1=A.qg(b3.h(0,l?-1:3).c,n,t)
f=m?A.qg(o.c,n,t):255
a7=A.cVN(255-a9,255-b0,255-e,255-b1)
j.saC(0,a7[0])
j.saN(a7[1])
j.saO(0,a7[2])
j.saM(0,f)
break
default:throw C.t(A.cs("Unhandled color mode: "+C.A(b4)))}}return s},
vs:function vs(d,e){this.a=d
this.b=e},
bjk:function bjk(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
au5:function au5(){},
au8:function au8(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
dcx(d,e){var x,w
switch(d){case"lsct":x=new A.au9()
w=e.c-e.d
e.ae()
if(w>=12){if(e.iQ(4)!=="8BIM")C.aA(A.cs("Invalid key in layer additional data"))
x.c=e.iQ(4)}if(w>=16)e.ae()
return x
default:return new A.a3v(e)}},
Si:function Si(){},
bjj:function bjj(){this.a=null},
a3x:function a3x(){},
vt:function vt(d,e,f){this.a=d
this.b=e
this.c=f},
m_:function m_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3w:function a3w(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Sj:function Sj(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
auc:function auc(){this.y=this.b=this.a=0},
AM(d,e){return(B.th[d>>>8]<<17|B.th[e>>>8]<<16|B.th[d&255]<<1|B.th[e&255])>>>0},
tB:function tB(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bjp:function bjp(){this.b=this.a=null},
ay8:function ay8(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
p4:function p4(d,e){this.a=d
this.b=e},
bsF:function bsF(){this.a=null
this.b=$},
bsR:function bsR(d){this.a=d
this.c=this.b=0},
ayb:function ayb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cFo(d,e,f){var x=new A.bsT(e,d),w=y.s
x.e=C.cb(e,null,!1,w)
x.f=C.cb(e,null,!1,w)
return x},
bsT:function bsT(d,e){var _=this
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
ayc:function ayc(d,e,f,g){var _=this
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
Mh:function Mh(d,e){this.a=d
this.b=e},
lt:function lt(d,e){this.a=d
this.b=e},
tU:function tU(d,e){this.a=d
this.b=e},
bsU:function bsU(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cOE(){return new A.baD(new Uint8Array(4096))},
baD:function baD(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bsS:function bsS(){this.b=this.a=null
this.c=$},
cFF(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.cb(8,null,!1,y.ak),s=C.cb(4,null,!1,y.Z)
return new A.bu9(d,e,new A.buf(),new A.buj(),new A.bub(x,w),new A.bul(v,u),t,s,new Uint8Array(4))},
cSg(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bu9:function bu9(d,e,f,g,h,i,j,k,l){var _=this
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
_.bB=$
_.bW=null
_.a9=_.D=$
_.af=null
_.aq=$},
bum:function bum(){},
cSd(d){var x=new A.a6U(d)
x.b=254
x.c=0
x.d=-8
return x},
a6U:function a6U(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fr(d,e,f){return D.i.ki(D.i.a_(d+2*e+f+2,2),32)},
dfI(d){var x,w=C.b([A.fr(J.L(d.a,d.d+-33),J.L(d.a,d.d+-32),J.L(d.a,d.d+-31)),A.fr(J.L(d.a,d.d+-32),J.L(d.a,d.d+-31),J.L(d.a,d.d+-30)),A.fr(J.L(d.a,d.d+-31),J.L(d.a,d.d+-30),J.L(d.a,d.d+-29)),A.fr(J.L(d.a,d.d+-30),J.L(d.a,d.d+-29),J.L(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.ys(x*32,4,w)},
dfA(d){var x=J.L(d.a,d.d+-33),w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95),s=A.cB(d,null,0),r=s.LK(),q=A.fr(x,w,v)
r.$flags&2&&C.J(r)
r[0]=16843009*q
s.d+=32
q=s.LK()
r=A.fr(w,v,u)
q.$flags&2&&C.J(q)
q[0]=16843009*r
s.d+=32
r=s.LK()
q=A.fr(v,u,t)
r.$flags&2&&C.J(r)
r[0]=16843009*q
s.d+=32
q=s.LK()
r=A.fr(u,t,t)
q.$flags&2&&C.J(q)
q[0]=16843009*r},
dfy(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.L(d.a,d.d+(w-32))+J.L(d.a,d.d+(-1+w*32))
x=D.i.a_(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.wv(v,u,u+4,x)}},
cFG(d,e){var x,w,v,u,t,s=255-J.L(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.L(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qM()[v+J.L(d.a,d.d+(-32+u))]
J.c5(d.a,d.d+(x+u),t)}x+=32}},
dfG(d){A.cFG(d,4)},
dfH(d){A.cFG(d,8)},
dfF(d){A.cFG(d,16)},
dfE(d){var x,w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95),s=J.L(d.a,d.d+-33),r=J.L(d.a,d.d+-32),q=J.L(d.a,d.d+-31),p=J.L(d.a,d.d+-30),o=J.L(d.a,d.d+-29)
d.m(0,96,A.fr(v,u,t))
x=A.fr(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.fr(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.fr(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.fr(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.fr(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.fr(o,p,q))},
dfD(d){var x,w=J.L(d.a,d.d+-32),v=J.L(d.a,d.d+-31),u=J.L(d.a,d.d+-30),t=J.L(d.a,d.d+-29),s=J.L(d.a,d.d+-28),r=J.L(d.a,d.d+-27),q=J.L(d.a,d.d+-26),p=J.L(d.a,d.d+-25)
d.m(0,0,A.fr(w,v,u))
x=A.fr(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.fr(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.fr(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.fr(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.fr(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.fr(q,p,p))},
dfK(d){var x=J.L(d.a,d.d+-1),w=J.L(d.a,d.d+31),v=J.L(d.a,d.d+63),u=J.L(d.a,d.d+-33),t=J.L(d.a,d.d+-32),s=J.L(d.a,d.d+-31),r=J.L(d.a,d.d+-30),q=J.L(d.a,d.d+-29),p=D.i.ki(D.i.a_(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.ki(D.i.a_(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.ki(D.i.a_(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.ki(D.i.a_(r+q+1,1),32))
d.m(0,96,A.fr(v,w,x))
d.m(0,64,A.fr(w,x,u))
p=A.fr(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.fr(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.fr(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.fr(s,r,q))},
dfJ(d){var x,w=J.L(d.a,d.d+-32),v=J.L(d.a,d.d+-31),u=J.L(d.a,d.d+-30),t=J.L(d.a,d.d+-29),s=J.L(d.a,d.d+-28),r=J.L(d.a,d.d+-27),q=J.L(d.a,d.d+-26),p=J.L(d.a,d.d+-25)
d.m(0,0,D.i.ki(D.i.a_(w+v+1,1),32))
x=D.i.ki(D.i.a_(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.ki(D.i.a_(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.ki(D.i.a_(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.fr(w,v,u))
x=A.fr(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.fr(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.fr(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.fr(s,r,q))
d.m(0,99,A.fr(r,q,p))},
dfB(d){var x,w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95)
d.m(0,0,D.i.ki(D.i.a_(w+v+1,1),32))
x=D.i.ki(D.i.a_(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.ki(D.i.a_(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.fr(w,v,u))
x=A.fr(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.fr(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
dfz(d){var x=J.L(d.a,d.d+-1),w=J.L(d.a,d.d+31),v=J.L(d.a,d.d+63),u=J.L(d.a,d.d+95),t=J.L(d.a,d.d+-33),s=J.L(d.a,d.d+-32),r=J.L(d.a,d.d+-31),q=J.L(d.a,d.d+-30),p=D.i.ki(D.i.a_(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.ki(D.i.a_(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.ki(D.i.a_(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.ki(D.i.a_(u+v+1,1),32))
d.m(0,3,A.fr(s,r,q))
d.m(0,2,A.fr(t,s,r))
p=A.fr(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.fr(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.fr(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.fr(u,v,w))},
dfV(d){var x
for(x=0;x<16;++x)d.qB(x*32,16,d,-32)},
dfT(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.L(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.wv(u,t,t+16,v)
x+=32}},
bud(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.wv(w,v,v+16,d)}},
dfL(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.L(d.a,d.d+(-1+w*32))+J.L(d.a,d.d+(w-32))
A.bud(D.i.a_(x,5),d)},
dfN(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.L(d.a,d.d+(-1+w*32))
A.bud(D.i.a_(x,4),d)},
dfM(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.L(d.a,d.d+(w-32))
A.bud(D.i.a_(x,4),d)},
dfO(d){A.bud(128,d)},
dfW(d){var x
for(x=0;x<8;++x)d.qB(x*32,8,d,-32)},
dfU(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.L(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.wv(u,t,t+8,v)
x+=32}},
bue(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.wv(w,v,v+8,d)}},
dfP(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.L(d.a,d.d+(w-32))+J.L(d.a,d.d+(-1+w*32))
A.bue(D.i.a_(x,4),d)},
dfQ(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.L(d.a,d.d+(w-32))
A.bue(D.i.a_(x,3),d)},
dfR(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.L(d.a,d.d+(-1+w*32))
A.bue(D.i.a_(x,3),d)},
dfS(d){A.bue(128,d)},
Fh(d,e,f,g,h){var x=e+f+g*32,w=J.L(d.a,d.d+x)+D.i.a_(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
buc(d,e,f,g,h){A.Fh(d,0,0,e,f+g)
A.Fh(d,0,1,e,f+h)
A.Fh(d,0,2,e,f-h)
A.Fh(d,0,3,e,f-g)},
dfC(){var x,w,v,u
if(!$.cSe){for(x=-255;x<=255;++x){w=$.aT_()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.J(w)
w[v]=u
u=$.cAZ()
w=D.i.a_(w[v],1)
u.$flags&2&&C.J(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cB_()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.J(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cB0()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.J(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qM()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.J(w)
w[255+x]=v}$.cSe=!0}},
bua:function bua(){},
dfx(){var x,w=J.kp(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a6T(w)},
dga(){var x,w,v,u,t=new Uint8Array(3),s=J.kp(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kp(8,x)
for(u=0;u<8;++u)v[u]=A.dfx()
s[w]=v}D.W.iu(t,0,3,255)
return new A.buk(t,s)},
buf:function buf(){this.d=$},
buj:function buj(){},
bul:function bul(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a6T:function a6T(d){this.a=d},
buk:function buk(d,e){this.a=d
this.b=e},
bub:function bub(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
Mv:function Mv(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
ayQ:function ayQ(){this.b=this.a=0},
ayS:function ayS(d,e,f){this.a=d
this.b=e
this.c=f},
ayR:function ayR(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
ayT:function ayT(d,e,f){this.a=d
this.b=e
this.c=f},
cFH(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.ayO(d,u)
u=t.d=J.e1(D.cu.gal(u),0,null)
x=d.cv()
u.$flags&2&&C.J(u)
u[0]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[1]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[2]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[3]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[4]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[5]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[6]=x
x=d.cv()
u.$flags&2&&C.J(u)
u[7]=x
return new A.a6V(t,e,w,v)},
Fi(d,e){return D.i.a_(d+D.i.ek(1,e)-1,e)},
a6V:function a6V(d,e,f,g){var _=this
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
aoP:function aoP(d,e,f,g){var _=this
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
ayO:function ayO(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bug:function bug(d,e){this.a=d
this.b=e},
buh(d,e,f){var x=d[e]
d.$flags&2&&C.J(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
Bm(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
Mx(d){if(d<0)return 0
if(d>255)return 255
return d},
bui(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dfX(d,e,f){return 4278190080},
dfY(d,e,f){return e},
dg2(d,e,f){return d[f]},
dg3(d,e,f){return d[f+1]},
dg4(d,e,f){return d[f-1]},
dg5(d,e,f){var x=d[f]
return A.Bm(A.Bm(e,d[f+1]),x)},
dg6(d,e,f){return A.Bm(e,d[f-1])},
dg7(d,e,f){return A.Bm(e,d[f])},
dg8(d,e,f){return A.Bm(d[f-1],d[f])},
dg9(d,e,f){return A.Bm(d[f],d[f+1])},
dfZ(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.Bm(A.Bm(e,x),A.Bm(w,v))},
dg_(d,e,f){var x=d[f],w=d[f-1]
return A.bui(x>>>24,e>>>24,w>>>24)+A.bui(x>>>16&255,e>>>16&255,w>>>16&255)+A.bui(x>>>8&255,e>>>8&255,w>>>8&255)+A.bui(x&255,e&255,w&255)<=0?x:e},
dg0(d,e,f){var x=d[f],w=d[f-1]
return(A.Mx((e>>>24)+(x>>>24)-(w>>>24))<<24|A.Mx((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.Mx((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.Mx((e&255)+(x&255)-(w&255)))>>>0},
dg1(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.Bm(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.Mx(u+D.i.b9(u-(t>>>24),2))<<24|A.Mx(x+D.i.b9(x-(t>>>16&255),2))<<16|A.Mx(w+D.i.b9(w-(t>>>8&255),2))<<8|A.Mx(v+D.i.b9(v-(t&255),2)))>>>0},
Mw:function Mw(d,e){this.a=d
this.b=e},
ayP:function ayP(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bv3:function bv3(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a73:function a73(){},
aoQ:function aoQ(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cNy(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.ao1(x,w,new Int16Array(128))
x.a1k(0)
return x},
d8g(){var x,w=J.kp(5,y.x)
for(x=0;x<5;++x)w[x]=A.cNy()
return new A.a07(w)},
ao1:function ao1(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
a07:function a07(d){this.a=d},
U9:function U9(d,e){this.a=d
this.b=e},
aza:function aza(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
aoR:function aoR(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
az9:function az9(){this.b=this.a=null},
cNB(d){return new A.a0n(d.a,d.b,D.W.jx(d.c,0))},
b7g:function b7g(d,e){this.a=d
this.b=e},
a0n:function a0n(d,e,f){this.a=d
this.b=e
this.c=f},
iA(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nH(null,null,null,d,k,h,g,0)
x.gjg().push(x)
x.ag2(o,i,e,f,j,l,m,n,p)
return x},
Qv(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.a_4(t)
x=d.c
x=x==null?u:A.cNB(x)
w=d.w
v=d.r
t=new A.nH(u,x,t,u,v,w,d.y,d.z)
t.aKo(d,e,f,g)
return t},
Dw(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.q7(0,f)
x=d.e
x=x==null?t:A.a_4(x)
w=d.c
w=w==null?t:A.cNB(w)
v=d.w
u=d.r
s=new A.nH(s,w,x,t,u,v,d.y,d.z)
s.aKm(d,e,f)
return s},
ana:function ana(d,e){this.a=d
this.b=e},
nH:function nH(d,e,f,g,h,i,j,k){var _=this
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
b86:function b86(d,e){this.a=d
this.b=e},
b85:function b85(){},
n_:function n_(){},
d8O(d,e,f){return new A.QA(new Uint16Array(d*e*f),d,e,f)},
QA:function QA(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d8P(d,e,f){return new A.QB(new Float32Array(d*e*f),d,e,f)},
QB:function QB(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a0u:function a0u(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a0v:function a0v(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a0w:function a0w(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a0x:function a0x(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
QC:function QC(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
QD:function QD(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
QE:function QE(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d8Q(d,e,f){return new A.QF(new Uint32Array(d*e*f),d,e,f)},
QF:function QF(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
QG:function QG(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cNP(d,e,f){return new A.QH(new Uint8Array(d*e*f),null,d,e,f)},
QH:function QH(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
aoS:function aoS(d,e){this.a=d
this.b=e},
bh3:function bh3(){},
asW:function asW(d,e,f){this.c=d
this.a=e
this.b=f},
asX:function asX(d,e,f){this.c=d
this.a=e
this.b=f},
asY:function asY(d,e,f){this.c=d
this.a=e
this.b=f},
asZ:function asZ(d,e,f){this.c=d
this.a=e
this.b=f},
at_:function at_(d,e,f){this.c=d
this.a=e
this.b=f},
at0:function at0(d,e,f){this.c=d
this.a=e
this.b=f},
at2:function at2(d,e,f){this.c=d
this.a=e
this.b=f},
a2L:function a2L(d,e,f){this.c=d
this.a=e
this.b=f},
cPu(d){return new A.vk(new Uint8Array(C.cH(d.c)),d.a,d.b)},
vk:function vk(d,e,f){this.c=d
this.a=e
this.b=f},
cEm(d){return new A.Kz(-1,0,-d.c,d)},
Kz:function Kz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEn(d){return new A.KA(-1,0,-d.c,d)},
KA:function KA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEo(d){return new A.KB(-1,0,-d.c,d)},
KB:function KB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEp(d){return new A.KC(-1,0,-d.c,d)},
KC:function KC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEq(d){return new A.KD(-1,0,-d.c,d)},
KD:function KD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEr(d){return new A.KE(-1,0,-d.c,d)},
KE:function KE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vo(d,e,f,g,h){d.h4(0,e-1,f)
return new A.bi9(d,e,e+g-1,f+h-1)},
bi9:function bi9(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a3a(d){return new A.KF(-1,0,0,-1,0,d)},
KF:function KF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cEs(d){return new A.KG(-1,0,-d.c,d)},
KG:function KG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3b(d){return new A.KH(-1,0,0,-2,0,d)},
KH:function KH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cEt(d){return new A.KI(-1,0,-d.c,d)},
KI:function KI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3c(d){return new A.KJ(-1,0,0,-(d.c<<2>>>0),d)},
KJ:function KJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bia(d){return new A.KK(-1,0,-d.c,d)},
KK:function KK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fw:function fw(){},
dqb(d,e){switch(e.a){case 0:A.aSo(d)
break
case 1:A.dqe(d)
break
case 2:A.dqc(d)
break}return d},
dqe(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gjg().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b9(q,2)
t=d.a
if((t==null?i:t.geN())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dZ(m,n,i)
if(l==null)l=new A.fw()
t=u.a
k=t==null?i:t.dZ(m,o,i)
if(k==null)k=new A.fw()
j=l.ge5(l)
l.se5(0,k.ge5(k))
k.se5(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dZ(m,n,i)
if(l==null)l=new A.fw()
t=u.a
k=t==null?i:t.dZ(m,o,i)
if(k==null)k=new A.fw()
j=l.gaC(l)
l.saC(0,k.gaC(k))
k.saC(0,j)
j=l.gaN()
l.saN(k.gaN())
k.saN(j)
j=l.gaO(l)
l.saO(0,k.gaO(k))
k.saO(0,j)
j=l.gaM(l)
l.saM(0,k.gaM(k))
k.saM(0,j)}}return d},
aSo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gjg().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b9(r,2)
t=d.a
if((t==null?h:t.geN())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dZ(l,n,h)
if(k==null)k=new A.fw()
t=u.a
j=t==null?h:t.dZ(m,n,h)
if(j==null)j=new A.fw()
i=k.ge5(k)
k.se5(0,j.ge5(j))
j.se5(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dZ(l,n,h)
if(k==null)k=new A.fw()
t=u.a
j=t==null?h:t.dZ(m,n,h)
if(j==null)j=new A.fw()
i=k.gaC(k)
k.saC(0,j.gaC(j))
j.saC(0,i)
i=k.gaN()
k.saN(j.gaN())
j.saN(i)
i=k.gaO(k)
k.saO(0,j.gaO(j))
j.saO(0,i)
i=k.gaM(k)
k.saM(0,j.gaM(j))
j.saM(0,i)}}return d},
dqc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gjg().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b9(q,2)
if((s?g:t.geN())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dZ(k,m,g)
if(j==null)j=new A.fw()
t=u.a
i=t==null?g:t.dZ(l,o,g)
if(i==null)i=new A.fw()
h=j.ge5(j)
j.se5(0,i.ge5(i))
i.se5(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dZ(k,m,g)
if(j==null)j=new A.fw()
t=u.a
i=t==null?g:t.dZ(l,o,g)
if(i==null)i=new A.fw()
h=j.gaC(j)
j.saC(0,i.gaC(i))
i.saC(0,h)
h=j.gaN()
j.saN(i.gaN())
i.saN(h)
h=j.gaO(j)
j.saO(0,i.gaO(i))
i.saO(0,h)
h=j.gaM(j)
j.saM(0,i.gaM(i))
i.saM(0,h)}}return d},
b3O:function b3O(d,e){this.a=d
this.b=e},
cs(d){return new A.a0y(d)},
a0y:function a0y(d){this.a=d},
dg(d,e,f,g){var x=J.am(d),w=x.gB(d)
x=f==null?x.gB(d):g+f
return new A.n3(d,g,Math.min(w,x),g,e)},
cB(d,e,f){var x=d.a,w=d.d,v=J.bP(x),u=e==null?d.c:d.d+f+e
return new A.n3(x,d.b,Math.min(v,u),w+f,d.e)},
n3:function n3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rs(d,e){return new A.asF(d,new Uint8Array(e))},
asF:function asF(d,e){this.a=0
this.b=d
this.c=e},
Sr:function Sr(d,e){this.a=d
this.b=e},
cP9(d){return new Int8Array(d)},
daT(d){return new Uint16Array(d)},
dfp(d){throw C.t(C.bv("Uint64List not supported on the web."))},
d93(d,e,f){return J.cBw(d,e,f)},
cRW(d,e){return J.pr(d,e,null)},
d7E(d){return J.cBt(d,0,null)},
d7F(d){return d.a1G(0,0,null)},
dqp(d){var x,w,v,u,t=d.gB(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.aj(x,65521)
w=D.i.aj(w,65521)}return(w<<16|x)>>>0},
zc(d,e){var x,w,v=J.am(d),u=v.gB(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hy[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hy[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hy[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hy[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hy[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hy[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hy[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hy[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hy[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cHp(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbX(0)
if(k==null)k=e.gbw(0)
if(h==null)h=d.gbX(0)<e.gbX(0)?d.gbX(0):e.gbX(0)
if(g==null)g=d.gbw(0)<e.gbw(0)?d.gbw(0):e.gbw(0)
x=f===B.wA
if(!x&&d.gpj())d=d.a2t(d.gor())
w=k/g
v=l/h
u=y.p
t=J.kp(g,u)
for(s=0;s<g;++s)t[s]=n+D.j.I(s*w)
r=J.kp(h,u)
for(q=0;q<h;++q)r[q]=m+D.j.I(q*v)
if(x)A.djW(e,d,i,j,h,g,r,t,null,B.FB)
else A.djo(e,d,i,j,h,g,r,t,f,!1,null,B.FB)
return d},
djW(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dZ(t,s,x)
if(x==null)x=new A.fw()
e.uD(f+u,v,x)}},
djo(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dZ(t,s,x)
if(x==null)x=new A.fw()
A.dpH(e,f+u,v,x,null,l,!1,n,o)}},
dpH(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.asB(a6,a7))return a5
if(b0===B.wA||a5.gpj())if(a5.asB(a6,a7)){a5.nd(a6,a7).er(0,a8)
return a5}x=a8.ghX()
w=a8.ghO()
v=a8.ghU()
u=a8.gB(a8)<4?1:a8.gi1()
t=a9==null?u:a9
if(t===0)return a5
s=a5.nd(a6,a7)
r=s.ghX()
q=s.ghO()
p=s.ghU()
o=s.gi1()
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
l=D.j.ak(t,0.01,1)
m=t<0
h=m?0:1
g=D.j.ak(x/l*h,0,0.99)
h=D.j.ak(t,0.01,1)
l=m?0:1
f=D.j.ak(w/h*l,0,0.99)
l=D.j.ak(t,0.01,1)
m=m?0:1
e=D.j.ak(v/l*m,0,0.99)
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
s.shX(x*t+r*o*a4)
s.shO(w*t+q*o*a4)
s.shU(v*t+p*o*a4)
s.si1(t+o*a4)
return a5},
dq3(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaM(0)===0)return d
x=D.j.ak(Math.min(g,h),0,d.gbX(0)-1)
w=D.j.ak(Math.min(i,j),0,d.gbw(0)-1)
v=D.j.ak(Math.max(g,h),0,d.gbX(0)-1)-x+1
u=D.j.ak(Math.max(i,j),0,d.gbw(0)-1)-w+1
if(e)t=f.gaM(0)===255
else t=!0
if(t){s=d.a.oy(0,x,w,v,u)
for(t=s.a;s.u();)t.er(0,f)}else{r=f.gaM(0)/255
s=d.a.oy(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.u();){l=m.gaC(m)
k=!D.W.ga4(t)?t[0]:0
m.saC(0,l*o+k*r)
k=m.gaN()
l=q?t[1]:0
m.saN(k*o+l*r)
l=m.gaO(m)
k=n?t[2]:0
m.saO(0,l*o+k*r)
k=m.gaM(m)
m.saM(0,k*(1-(p?t[3]:255)))}}return d},
d79(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.a_c(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.a_c(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.a_c(f,d,v)
a1=v[0]
u&2&&C.J(a4)
a4[j]=a1
a4[i]=v[1]
A.a_c(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.a_d(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.a_d(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.a_d(f,d,v)
a1=v[0]
u&2&&C.J(a4)
a4[j]=a1
a4[i]=v[1]
A.a_d(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.a_c(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.J(a4)
a4[h]=a1}else{A.a_d(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.J(a4)
a4[h]=a1}u&2&&C.J(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.a_c(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.J(a4)
a4[i]=n}else{A.a_d(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.J(a4)
a4[i]=n}u&2&&C.J(a4)
a4[j]=f}}w=x>>>1}},
a_c(d,e,f){var x,w,v,u,t=$.pp()
t.$flags&2&&C.J(t)
t[0]=d
x=$.qN()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.a_(v,1)
f[0]=u
f[1]=u-v},
a_d(d,e,f){var x=d-D.i.a_(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cWq(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b8R().avZ(d))return new A.R3()
x=new A.a3f(A.cDH())
if(x.Fi(d))return x
w=new A.b5x()
w.f=A.dg(d,!1,n,0)
w.a=new A.ank(C.b([],y.b))
if(w.aek())return w
v=new A.az9()
if(v.Fi(d))return v
u=new A.bsS()
if(u.a_K(A.dg(d,!1,n,0))!=null)return u
if(A.cEB(d).c===943870035)return new A.bjj()
if(A.d78(d))return new A.b2_()
if(A.cC0(A.dg(d,!1,n,0)))return new A.Y3(!1)
t=new A.bsF()
s=A.dg(d,!1,n,0)
r=t.a=new A.ay8(B.vq)
r.n6(0,s)
if(r.at3())return t
q=new A.aoi()
r=A.dg(d,!1,n,0)
q.a=r
r=A.cNC(r)
q.b=r
if(r!=null)return q
p=new A.bjp()
if(p.km(d)!=null)return p
o=new A.biy(C.b([],y.T))
if(o.Fi(d))return o
return n},
aSe(d){var x=A.cWq(d)
return x==null?null:x.lx(0,d,null)},
dt5(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cGF==null){x=$.cGF=new Uint8Array(768)
for(w=-256;w<0;++w)x[256+w]=0
for(w=0;w<256;++w)x[256+w]=w
for(w=256;w<512;++w)x[256+w]=255}for(x=a6.$flags|0,w=0;w<64;++w){v=a4[w]
u=a3[w]
x&2&&C.J(a6)
a6[w]=v*u}for(t=0,w=0;w<8;++w,t+=8){v=1+t
u=a6[v]
if(u===0&&a6[2+t]===0&&a6[3+t]===0&&a6[4+t]===0&&a6[5+t]===0&&a6[6+t]===0&&a6[7+t]===0){v=D.i.a_(5793*a6[t]+512,10)
s=(v&2147483647)-((v&2147483648)>>>0)
x&2&&C.J(a6)
a6[t]=s
a6[t+1]=s
a6[t+2]=s
a6[t+3]=s
a6[t+4]=s
a6[t+5]=s
a6[t+6]=s
a6[t+7]=s
continue}r=D.i.a_(5793*a6[t]+128,8)
q=(r&2147483647)-((r&2147483648)>>>0)
r=4+t
p=D.i.a_(5793*a6[r]+128,8)
o=(p&2147483647)-((p&2147483648)>>>0)
p=2+t
n=a6[p]
m=6+t
l=a6[m]
k=7+t
j=a6[k]
i=D.i.a_(2896*(u-j)+128,8)
h=(i&2147483647)-((i&2147483648)>>>0)
j=D.i.a_(2896*(u+j)+128,8)
g=(j&2147483647)-((j&2147483648)>>>0)
j=3+t
u=a6[j]<<4
f=(u&2147483647)-((u&2147483648)>>>0)
u=5+t
i=a6[u]<<4
e=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(q-o+1,1)
s=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(q+o+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(n*3784+l*1567+128,8)
i=(i&2147483647)-((i&2147483648)>>>0)
d=D.i.a_(n*1567-l*3784+128,8)
n=(d&2147483647)-((d&2147483648)>>>0)
d=D.i.a_(h-e+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a0=D.i.a_(h+e+1,1)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.a_(g+f+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.i.a_(g-f+1,1)
f=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.i.a_(q-i+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
i=D.i.a_(q+i+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(s-n+1,1)
i=(i&2147483647)-((i&2147483648)>>>0)
a2=D.i.a_(s+n+1,1)
o=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.i.a_(h*2276+a0*3406+2048,12)
s=(a2&2147483647)-((a2&2147483648)>>>0)
a0=D.i.a_(h*3406-a0*2276+2048,12)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.a_(f*799+d*4017+2048,12)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
d=D.i.a_(f*4017-d*799+2048,12)
f=(d&2147483647)-((d&2147483648)>>>0)
x&2&&C.J(a6)
a6[t]=q+s
a6[k]=q-s
a6[v]=o+a0
a6[m]=o-a0
a6[p]=i+f
a6[u]=i-f
a6[j]=a1+h
a6[r]=a1-h}for(w=0;w<8;++w){v=8+w
u=a6[v]
if(u===0&&a6[16+w]===0&&a6[24+w]===0&&a6[32+w]===0&&a6[40+w]===0&&a6[48+w]===0&&a6[56+w]===0){u=D.i.a_(5793*a6[w]+8192,14)
s=(u&2147483647)-((u&2147483648)>>>0)
x&2&&C.J(a6)
a6[w]=s
a6[v]=s
a6[16+w]=s
a6[24+w]=s
a6[32+w]=s
a6[40+w]=s
a6[48+w]=s
a6[56+w]=s
continue}r=D.i.a_(5793*a6[w]+2048,12)
q=(r&2147483647)-((r&2147483648)>>>0)
r=32+w
p=D.i.a_(5793*a6[r]+2048,12)
o=(p&2147483647)-((p&2147483648)>>>0)
p=16+w
n=a6[p]
m=48+w
l=a6[m]
k=56+w
j=a6[k]
i=D.i.a_(2896*(u-j)+2048,12)
h=(i&2147483647)-((i&2147483648)>>>0)
j=D.i.a_(2896*(u+j)+2048,12)
g=(j&2147483647)-((j&2147483648)>>>0)
j=24+w
f=a6[j]
u=40+w
e=a6[u]
i=D.i.a_(q-o+1,1)
s=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(q+o+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(n*3784+l*1567+2048,12)
i=(i&2147483647)-((i&2147483648)>>>0)
d=D.i.a_(n*1567-l*3784+2048,12)
n=(d&2147483647)-((d&2147483648)>>>0)
d=D.i.a_(h-e+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a0=D.i.a_(h+e+1,1)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.a_(g+f+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.i.a_(g-f+1,1)
f=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.i.a_(q-i+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
i=D.i.a_(q+i+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.a_(s-n+1,1)
i=(i&2147483647)-((i&2147483648)>>>0)
a2=D.i.a_(s+n+1,1)
o=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.i.a_(h*2276+a0*3406+2048,12)
s=(a2&2147483647)-((a2&2147483648)>>>0)
a0=D.i.a_(h*3406-a0*2276+2048,12)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.a_(f*799+d*4017+2048,12)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
d=D.i.a_(f*4017-d*799+2048,12)
f=(d&2147483647)-((d&2147483648)>>>0)
x&2&&C.J(a6)
a6[w]=q+s
a6[k]=q-s
a6[v]=o+a0
a6[m]=o-a0
a6[p]=i+f
a6[u]=i-f
a6[j]=a1+h
a6[r]=a1-h}for(x=$.cGF,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.a_(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.J(a5)
a5[w]=u}},
dqt(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aF(0,274)){x=d8.h(0,d7).ghb(0)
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
r=A.iA(d6,d6,B.aL,0,B.bU,s,d6,0,3,d6,B.aL,t,!1)
r.e=A.a_4(d8)
r.gtR().h(0,d7).shb(0,d6)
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
if(a0!=null)a0.f4(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.f4(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.f4(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.f4(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.f4(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.f4(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.f4(g,p-d,a1,a1,a1)}else if(a0!=null)a0.f4(d,g,a1,a1,a1)}++d}++g}break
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
a0=D.i.a_(a1+359*c0+128,8)
c1=D.i.ak((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.a_(a1-88*b9-183*c0+128,8)
c2=D.i.ak((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.a_(a1+454*b9+128,8)
c3=D.i.ak((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.f4(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.f4(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.f4(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.f4(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.f4(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.f4(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.f4(g,p-d,c1,c2,c3)}else if(a0!=null)a0.f4(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.cs("Unsupported color mode (4 components)"))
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
d2=255-D.i.ak(D.j.I(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.j.I(D.j.ak(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.ak(D.j.I(a1+1.772*d5),0,255)}d0=D.i.a_(d2*d4,8)
c1=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.a_(d3*d4,8)
c2=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.a_(a1*d4,8)
c3=(d0&2147483647)-((d0&2147483648)>>>0)
if(f){d0=r.a
if(d0!=null)d0.f4(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.f4(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.f4(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.f4(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.f4(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.f4(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.f4(g,p-d,c1,c2,c3)}else if(d0!=null)d0.f4(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cs("Unsupported color mode"))}return r},
dgu(d,e,f,g,h,i){A.dgr(i,d,e,f,g,h,!0,i)},
dgv(d,e,f,g,h,i){A.dgs(i,d,e,f,g,h,!0,i)},
dgt(d,e,f,g,h,i){A.dgq(i,d,e,f,g,h,!0,i)},
U8(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.L(d.a,d.d+x)
v=J.L(e.a,e.d+x)
J.c5(f.a,f.d+x,w+v)}},
dgr(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dg(d,!1,v,u),r=A.dg(d,!1,v,u),q=A.cB(r,v,0)
if(h===0){r.m(0,0,J.L(s.a,s.d))
A.U8(A.cB(s,v,1),q,A.cB(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.U8(s,A.cB(q,v,x),r,1,!0)
A.U8(A.cB(s,v,1),q,A.cB(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dgs(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dg(d,!1,x,w),t=A.dg(k,!1,x,w),s=A.cB(t,x,0)
if(h===0){t.m(0,0,J.L(u.a,u.d))
A.U8(A.cB(u,x,1),s,A.cB(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.U8(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dgq(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dg(d,!1,s,r),o=A.dg(k,!1,s,r),n=A.cB(o,s,0)
if(h===0){o.m(0,0,J.L(p.a,p.d))
A.U8(A.cB(p,s,1),n,A.cB(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.U8(p,A.cB(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.L(n.a,n.d+(w-1))+J.L(n.a,n.d+v)-J.L(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.L(p.a,p.d+w)
J.c5(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dnW(d){var x="ifd0",w=A.Dw(d,!1,!1)
if(!d.gtR().h(0,x).a.aF(0,274)||d.gtR().h(0,x).ghb(0)===1)return w
w.e=A.a_4(d.gtR())
w.gtR().h(0,x).shb(0,null)
switch(d.gtR().h(0,x).ghb(0)){case 2:return A.aSo(w)
case 3:return A.dqb(w,B.amw)
case 4:return A.aSo(A.NF(w,180))
case 5:return A.aSo(A.NF(w,90))
case 6:return A.NF(w,90)
case 7:return A.aSo(A.NF(w,-90))
case 8:return A.NF(w,-90)}return w},
cVW(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.gpj()
if(d.gtR().h(0,"ifd0").a.aF(0,274)&&d.gtR().h(0,"ifd0").ghb(0)!==1)d=A.dnW(d)
x=D.j.ad(e*(d.gbw(0)/d.gbX(0)))
if(e<=0)e=D.j.ad(x*(d.gbX(0)/d.gbw(0)))
w=x
if(e===d.gbX(0)&&x===d.gbw(0))return A.Dw(d,!1,!1)
v=new Int32Array(e)
u=d.gbX(0)/e
for(t=0;t<e;++t)v[t]=D.j.I(t*u)
s=d.gjg().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.Qv(n,x,!0,e)
l=q==null
if(!l)q.mP(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geN())!=null)for(h=0;h<w;++h){g=D.j.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.nd(l,g)
l=D.j.I(l.ge5(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lW(t,h,l)}}else for(h=0;h<w;++h){g=D.j.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dZ(l,g,f)
m.uD(t,h,l==null?new A.fw():l)}}}q.toString
return q},
NF(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.aj(a8,360)
a7.gpj()
if(D.i.aj(a6,90)===0)switch(D.i.b9(a6,90)){case 1:return A.dmC(a7)
case 2:return A.dmA(a7)
case 3:return A.dmB(a7)
default:return A.Dw(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gbX(0)
t=a7.gbX(0)
s=a7.gbw(0)
r=a7.gbw(0)
q=0.5*a7.gbX(0)
p=0.5*a7.gbw(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gjg().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.DN()
if(h==null){g=D.j.I(s)
h=A.Qv(a7,D.j.I(r),!0,g)}if(t)l=h
for(t=h.a,t=t.ga5(t);t.u();){f=t.gN(t)
e=f.gie(f)
d=f.giz(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.uD(e,d,i.aB7(a1,a2,B.aq9))}}l.toString
return l},
dmC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjg(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.Y)(x),++u){t=x[u]
s=v==null
r=s?k:v.DN()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Qv(t,q==null?0:q,!0,o)}if(s)v=r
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
s=s==null?k:s.dZ(m,n-l,k)
r.uD(l,m,s==null?new A.fw():s);++l}++m}}v.toString
return v},
dmA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjg(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.Y)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.DN()
if(n==null)n=A.Dw(t,!0,!0)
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
r=r==null?k:r.dZ(p-l,s,k)
n.uD(l,m,r==null?new A.fw():r);++l}++m}}v.toString
return v},
dmB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjg(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.Y)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.DN()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Qv(t,p==null?0:p,!0,n)}if(s)v=q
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
p=p==null?k:p.dZ(s,l,k)
q.uD(l,m,p==null?new A.fw():p);++l}++m}}v.toString
return v},
don(a8,a9,b0,b1,b2){var x,w=a8.gie(a8)-a9,v=a8.giz(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gie(a8)+1-a9,s=a8.giz(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gie(a8)+1-a9,p=a8.giz(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gie(a8)-a9,m=a8.giz(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gie(a8)+0.5-a9,j=a8.giz(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gie(a8)+0.5-a9,g=a8.giz(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gie(a8)-a9,d=a8.giz(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gie(a8)+1-a9,a2=a8.giz(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gie(a8)+0.5-a9,a5=a8.giz(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cuv(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
du9(d){$.cJf().m(0,0,d)
return $.d0m()[0]},
cY_(d,e,f,g){return(D.i.ak(d,0,255)|D.i.ak(e,0,255)<<8|D.i.ak(f,0,255)<<16|D.i.ak(g,0,255)<<24)>>>0},
wj(d,e,f){var x,w,v,u,t,s=e.gB(e),r=e.gdC(),q=d.geN(),p=q==null?null:q.gdC()
if(p==null)p=d.gdC()
x=d.gB(d)
if(s===1){w=d.gB(d)>2?d.gjj():d.h(0,0)
e.m(0,0,A.aS7(C.l0(d.h(0,0))?D.j.eF(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aS7(d.h(0,v),p,r))
else if(x===2){u=A.aS7(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aS7(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aS7(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
qJ(d,e,f,g,h){var x,w,v=d.geN(),u=v==null?null:v.gdC()
if(u==null)u=d.gdC()
v=h==null
x=v?null:h.gdC()
f=x==null?f:x
if(f==null)f=d.gdC()
x=v?null:h.gB(h)
g=x==null?g:x
if(g==null)g=d.gB(d)
if(e==null)e=0
if(f===u&&g===d.gB(d)){if(v)return d.ef(0)
h.er(0,d)
return h}switch(f.a){case 3:if(v)w=new A.zy(new Uint8Array(g))
else w=h
return A.wj(d,w,e)
case 0:return A.wj(d,v?new A.OW(g,0):h,e)
case 1:return A.wj(d,v?new A.OY(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.P_(g,new Uint8Array(v))}else w=h
return A.wj(d,w,e)
case 4:if(v)w=new A.OX(new Uint16Array(g))
else w=h
return A.wj(d,w,e)
case 5:if(v)w=new A.OZ(new Uint32Array(g))
else w=h
return A.wj(d,w,e)
case 6:if(v)w=new A.OU(new Int8Array(g))
else w=h
return A.wj(d,w,e)
case 7:if(v)w=new A.OS(new Int16Array(g))
else w=h
return A.wj(d,w,e)
case 8:if(v)w=new A.OT(new Int32Array(g))
else w=h
return A.wj(d,w,e)
case 9:if(v)w=new A.OP(new Uint16Array(g))
else w=h
return A.wj(d,w,e)
case 10:if(v)w=new A.OQ(new Float32Array(g))
else w=h
return A.wj(d,w,e)
case 11:if(v)w=new A.OR(new Float64Array(g))
else w=h
return A.wj(d,w,e)}},
kh(d){return 0.299*d.gaC(d)+0.587*d.gaN()+0.114*d.gaO(d)},
cVN(d,e,f,g){var x=1-g/255
return C.b([D.j.ad(255*(1-d/255)*x),D.j.ad(255*(1-e/255)*x),D.j.ad(255*(1-f/255)*x)],y.t)},
hC(d){var x,w,v,u=$.cJe()
u.$flags&2&&C.J(u)
u[0]=d
x=$.d0k()[0]
if(d===0)return x>>>16
if($.iy==null)A.jk()
w=$.cN_.dq()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d7C(x)},
d7C(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.nf(t+(D.i.eI(1,x-1)-1)+(D.i.fY(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
jk(){var x,w,v,u,t=$.iy
if(t!=null)return t
x=new Uint32Array(65536)
$.iy=J.cBt(D.cu.gal(x),0,null)
t=new Uint16Array(512)
$.cN_.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d7D(w)
t=$.iy
t.toString
return t},
d7D(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[96]
A=a.updateHolder(c[92],A)
B=c[101]
A.b75.prototype={
aKe(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.eI(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.bw3.prototype={}
A.cqL.prototype={
bi8(d,e,f,g){var x,w,v,u,t,s=null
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
if(D.i.aj(u*256+t,31)!==0)return!1
if((t>>>5&1)!==0){d.ae()
return!1}if(s!=null)e.lo(s)
x=new A.asG(new Uint8Array(32768),B.m9)
new A.b8g(d,x).b_e()
s=J.e1(D.W.gal(x.c),x.c.byteOffset,x.b)
d.ae()}if(s!=null)e.lo(s)
return!0}}
A.bw4.prototype={}
A.cqM.prototype={
aqI(d,e){var x=A.cEe(B.kl,32768)
this.aqK(A.aoH(d,B.m9,null,null),x,e,!1,null)
return x.VB()},
aqK(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.kl
x=(D.i.ak(15,0,15)-8<<4|8)>>>0
e.bc(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.aj(w+u,31)!==0;)++v
e.bc(u)
t=d.c
s=A.dqp(d)
d.c=t
u=f==null?6:f
A.d5Q(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.kl){e.bc(r)
e.bc(q)
e.bc(p)
e.bc(u)}else{e.bc(u)
e.bc(p)
e.bc(q)
e.bc(r)}}}
A.UF.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.aZB.prototype={
aQH(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aTJ(d)
if(x==null)return!1
$.x3.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.ek(1,e)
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
t.bB=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.d04()
u=t.R8
u.a=w
u.c=$.d03()
u=t.RG
u.a=v
u.c=$.d02()
t.am=t.aq=0
t.af=8
t.aga()
t.ay=2*t.Q
D.dC.iu(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aQG(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Y4()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.vS&&t.c!==666
else s=w}else s=w
if(s){switch($.x3.dq().e){case 0:v=t.aQK(d)
break
case 1:v=t.aQI(d)
break
case 2:v=t.aQJ(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c7q){t.kH(2,3)
t.Du(256,B.t5)
t.ao9()
s=t.af
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kH(2,3)
t.Du(256,B.t5)
t.ao9()}t.af=7}else{t.alK(0,0,!1)
if(d===B.c7r){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.J(x)
x[u]=0}}}t.Y4()}}if(d!==B.oC)return 0
return 1},
aga(){var x=this,w=x.p1
w===$&&C.a()
D.dC.iu(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dC.iu(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dC.iu(w,0,38,0)
w=x.p1
w.$flags&2&&C.J(w)
w[512]=1
x.y2=x.a9=x.bW=x.D=0},
a_t(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cLW(d,v[t+1],v[t],r))++t
if(A.cLW(d,u,v[t],r))break
x=v[t]
s&2&&C.J(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.J(v)
v[e]=u},
ajD(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&C.J(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&C.a()
p=n*2
o=v[p]
v.$flags&2&&C.J(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&C.a()
p=n*2
o=v[p]
v.$flags&2&&C.J(v)
v[p]=o+1}v===$&&C.a()
p=v[32]
v.$flags&2&&C.J(v)
v[32]=p+1}else if(s<=10){v===$&&C.a()
p=v[34]
v.$flags&2&&C.J(v)
v[34]=p+1}else{v===$&&C.a()
p=v[36]
v.$flags&2&&C.J(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aMC(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.ajD(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.ajD(x,u)
v.RG.Xj(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.A8[w]*2+1]!==0)break}u=v.bW
u===$&&C.a()
v.bW=u+(3*(w+1)+5+5+4)
return w},
b8L(d,e,f){var x,w,v,u=this
u.kH(d-257,5)
x=e-1
u.kH(x,5)
u.kH(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kH(v[B.A8[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.akd(v,d-1)
v=u.p2
v===$&&C.a()
u.akd(v,x)},
akd(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kH(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kH(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kH(q[32]&65535,q[33]&65535)
n.kH(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kH(q[34]&65535,q[35]&65535)
n.kH(t-3,3)}else{q===$&&C.a()
n.kH(q[36]&65535,q[37]&65535)
n.kH(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b5E(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.W.dX(x,w,w+f,d,e)
v.x=v.x+f},
pO(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.J(w)
w[x]=d},
Du(d,e){var x=d*2
this.kH(e[x]&65535,e[x+1]&65535)},
kH(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.aq
if(v>16-e){x===$&&C.a()
v=w.aq=(x|D.i.eI(d,v)&65535)>>>0
w.pO(v)
w.pO(A.qI(v,8))
w.aq=A.qI(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.aq=(x|D.i.eI(d,v)&65535)>>>0
w.am=v+e}},
IP(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bB
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qI(d,8)
r.$flags&2&&C.J(r)
r[x+w*2]=v
v=s.f
w=s.bB
x=s.y2
v.$flags&2&&C.J(v)
v[w+x*2+1]=d
w=s.xr
w===$&&C.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&C.a()
x=e*2
w=r[x]
r.$flags&2&&C.J(r)
r[x]=w+1}else{r=s.a9
r===$&&C.a()
s.a9=r+1
r=s.p1
r===$&&C.a()
x=(B.QJ[e]+256+1)*2
w=r[x]
r.$flags&2&&C.J(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cT2(d-1)*2
r=w[x]
w.$flags&2&&C.J(w)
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
u+=w[t*2]*(5+B.t0[t])}u=A.qI(u,3)
w=s.a9
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
abW(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&C.a()
if(q!==0){x=0
do{q=r.f
q===$&&C.a()
w=r.bB
w===$&&C.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&C.a()
u=q[w+x]&255;++x
if(v===0)r.Du(u,d)
else{t=B.QJ[u]
r.Du(t+256+1,d)
s=B.Nq[t]
if(s!==0)r.kH(u-B.aJH[t],s);--v
t=A.cT2(v)
r.Du(t,e)
s=B.t0[t]
if(s!==0)r.kH(v-B.b82[t],s)}}while(x<r.y2)}r.Du(256,d)
r.af=d[513]},
aCe(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qI(u,2)?0:1},
ao9(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.aq
w===$&&C.a()
x.pO(w)
x.pO(A.qI(w,8))
x.am=x.aq=0}else if(w>=8){w=x.aq
w===$&&C.a()
x.pO(w)
x.aq=A.qI(x.aq,8)
x.am=x.am-8}},
aaB(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.aq
w===$&&C.a()
x.pO(w)
x.pO(A.qI(w,8))}else if(w>0){w=x.aq
w===$&&C.a()
x.pO(w)}x.am=x.aq=0},
wV(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.aCe()
s.p4.Xj(s)
s.R8.Xj(s)
v=s.aMC()
w=s.bW
w===$&&C.a()
u=A.qI(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.qI(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.alK(x,r,d)
else if(t===u){s.kH(2+(d?1:0),3)
s.abW(B.t5,B.R8)}else{s.kH(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b8L(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.abW(x,r)}s.aga()
if(d)s.aaB()
s.fr=s.id
s.Y4()},
aQK(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.vS;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.Yx()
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
s.wV(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wV(!1)}r=d===B.oC
s.wV(r)
return r?3:1},
alK(d,e,f){var x,w=this
w.kH(f?1:0,3)
w.aaB()
w.af=8
w.pO(e)
w.pO(A.qI(e,8))
x=(~e>>>0)+65536&65535
w.pO(x)
w.pO(A.qI(x,8))
x=w.ax
x===$&&C.a()
w.b5E(x,d,e)},
Yx(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.W.dX(w,0,x,w,x)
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
v&2&&C.J(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&C.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&C.J(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&C.a()
if(x>=w)return
x=n.ax
x===$&&C.a()
r=n.b66(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.eI(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aQI(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.vS,w=$.x3.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.Yx()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.eI(u,t)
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
q.$flags&2&&C.J(q)
q[(s&p)>>>0]=t
u.$flags&2&&C.J(u)
u[r]=s}if(v!==0){u=m.id
u===$&&C.a()
t=m.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&C.a()
if(u!==2)m.fx=m.agO(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.IP(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.x3.b
if(s===$.x3)C.aA(C.apb(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.eI(s,r)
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
p.$flags&2&&C.J(p)
p[(t&n)>>>0]=r
s.$flags&2&&C.J(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&C.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&C.a()
r=D.i.eI(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.IP(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wV(!1)}x=d===B.oC
m.wV(x)
return x?3:1},
aQJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.vS,w=$.x3.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.Yx()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.eI(u,t)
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
q.$flags&2&&C.J(q)
q[(s&p)>>>0]=t
u.$flags&2&&C.J(u)
u[r]=s}u=l.fx
u===$&&C.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.x3.b
if(s===$.x3)C.aA(C.apb(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.agO(v)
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
n=l.IP(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.eI(s,r)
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
p.$flags&2&&C.J(p)
p[(t&m)>>>0]=r
s.$flags&2&&C.J(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.wV(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.IP(0,u[t-1]&255))l.wV(!1)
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
l.IP(0,x[w-1]&255)
l.go=0}x=d===B.oC
l.wV(x)
return x?3:1},
agO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.x3.dq().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.x3.dq().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.x3.dq().a)i=i>>>2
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
b66(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iP(f)
u=v.gB(0)
if(u===0)return 0
t=v.hc()
s=t.length
if(u>s)u=s
D.W.h5(d,e,e+u,t)
r.e+=u
r.d=A.zc(t,r.d)
return u},
Y4(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.aw9(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aTJ(d){switch(d){case 0:return new A.u5(0,0,0,0,0)
case 1:return new A.u5(4,4,8,4,1)
case 2:return new A.u5(4,5,16,8,1)
case 3:return new A.u5(4,6,32,32,1)
case 4:return new A.u5(4,4,16,16,2)
case 5:return new A.u5(8,16,32,32,2)
case 6:return new A.u5(8,16,128,128,2)
case 7:return new A.u5(8,32,128,256,2)
case 8:return new A.u5(32,128,258,1024,2)
case 9:return new A.u5(32,258,258,4096,2)}return null}}
A.u5.prototype={}
A.bUh.prototype={
aTs(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&C.a()
x=e.c
x===$&&C.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&C.J(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&C.a()
o=q[p]
d.$flags&2&&C.J(d)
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
s&2&&C.J(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.bW
o===$&&C.a()
a0.bW=o+h*(r+i)
if(p){o=a0.D
o===$&&C.a()
a0.D=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&C.J(x)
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
if(o!==r){k=a0.bW
k===$&&C.a()
a0.bW=k+(r-o)*d[s]
d[p]=r}--l}}},
Xj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&C.a()
x=h.c
x===$&&C.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&C.J(u)
u[o]=q
r&2&&C.J(s)
s[q]=0
p=q}else{x&2&&C.J(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&C.J(u)
u[n]=m
n=m*2
x&2&&C.J(g)
g[n]=1
r&2&&C.J(s)
s[m]=0
l=d.bW
l===$&&C.a()
d.bW=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b9(n,2);q>=1;--q)d.a_t(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.J(u)
u[1]=o
d.a_t(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&C.J(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&C.J(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.a_t(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aTs(d)
A.dhl(g,p,d.rx)}}
A.clp.prototype={}
A.b8g.prototype={
gtm(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
b_e(){var x,w,v=this
v.e=v.d=0
if(v.gtm()==null)return
while(!0){x=v.gtm()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b4e())return}},
b4e(){var x,w,v,u=this,t=u.gtm()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pP(3)
switch(D.i.a_(v,1)){case 0:if(u.b4x()===-1)return!1
break
case 1:if(u.acz($.cZ8(),$.cZ7())===-1)return!1
break
case 2:if(u.b4k()===-1)return!1
break
default:return!1}return(v&1)===0},
pP(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.gtm()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.gtm()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eI(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ek(1,d)
t.d=D.i.ik(w,d)
t.e=x-d
return(w&u-1)>>>0},
a_I(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.gtm()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.gtm()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eI(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eI(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ik(v,s)
r.e=w-s
return t&65535},
b4x(){var x,w,v=this
v.e=v.d=0
x=v.pP(16)
w=v.pP(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gtm().gB(0))return-1
v.c.btF(v.gtm().iP(x))
return 0},
b4k(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pP(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pP(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pP(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pP(3)
if(t===-1)return-1
v[B.A8[u]]=t}s=A.ao0(v)
r=m+x
q=new Uint8Array(r)
p=J.e1(D.W.gal(q),0,m)
o=J.e1(D.W.gal(q),m,x)
if(n.aPV(r,s,q)===-1)return-1
return n.acz(A.ao0(p),A.ao0(o))},
acz(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.a_I(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bc(w&255)
continue}v=w-257
u=B.bks[v]+p.pP(B.bmG[v])
t=p.a_I(e)
if(t<0||t>29)return-1
s=B.bkE[t]+p.pP(B.t0[t])
for(r=-s;u>s;){x.lo(x.iD(r))
u-=s}if(u===s)x.lo(x.iD(r))
else x.lo(x.a8z(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gtm()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.ak(r,0,q)}return 0},
aPV(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.a_I(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pP(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=w}break
case 17:s=p.pP(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=0}w=t
break
case 18:s=p.pP(7)
if(s===-1)return-1
s+=11
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=0}w=t
break
default:if(u<0||u>15)return-1
q=v+1
x&2&&C.J(f)
f[v]=u
v=q
w=u
break}}return 0}}
A.bw2.prototype={
AK(d){var x=A.cEe(B.m9,32768)
B.aeE.bi8(A.aoH(d,B.kl,null,null),x,!1,!1)
return x.VB()}}
A.aBn.prototype={
aqG(d,e,f){var x=A.cEe(B.kl,32768)
B.wX.aqK(A.aoH(d,B.m9,null,null),x,e,!1,null)
return x.VB()},
rm(d){return this.aqG(d,null,15)}}
A.ahF.prototype={
L(){return"ByteOrder."+this.b}}
A.b8m.prototype={
gB(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aDZ(d,e){var x=this.b
if(x==null)return A.aoH(C.b([],y.t),B.m9,null,null)
return A.aoH(x,this.a,d,e)},
cv(){var x=this.b
x.toString
return x[this.c++]},
hc(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gB(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.e1(D.W.gal(t),u.b.byteOffset+u.c,x)}}
A.b8n.prototype={
ae(){var x=this,w=x.cv(),v=x.cv(),u=x.cv(),t=x.cv()
if(x.a===B.kl)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iP(d){var x=this,w=x.aDZ(d,x.c)
x.c=x.c+w.gB(0)
return w}}
A.asG.prototype={
VB(){return J.e1(D.W.gal(this.c),this.c.byteOffset,this.b)},
bc(d){var x,w,v=this
if(v.b===v.c.length)v.b3H()
x=v.c
w=v.b++
x.$flags&2&&C.J(x)
x[w]=d},
aw9(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.a_9(w-u)
D.W.h5(v,x,w,d)
t.b+=e},
lo(d){return this.aw9(d,null)},
btF(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.a_9(x+(v?0:w.length-d.c)-s)}if(!v)D.W.dX(t,x,x+d.gB(0),w,d.c)
r.b=r.b+d.gB(0)},
a8z(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.e1(D.W.gal(x.c),x.c.byteOffset+d,e-d)},
iD(d){return this.a8z(d,null)},
a_9(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.W.h5(u,0,v,w)
this.c=u},
b3H(){return this.a_9(null)},
gB(d){return this.b}}
A.bge.prototype={}
A.aWH.prototype={
L(){return"Channel."+this.b}}
A.iK.prototype={
u(){var x=this.b
return++this.a<x.gB(x)},
gN(d){return this.b.h(0,this.a)}}
A.OP.prototype={
ef(d){return new A.OP(new Uint16Array(C.cH(this.a)))},
gdC(){return B.hs},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hC(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){return this.gaC(0)},
gaC(d){var x,w=this.a
if(!D.dC.ga4(w)){w=w[0]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
gaN(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
gaO(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
gaM(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dC.ga4(v)){w=A.hC(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=A.hC(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=A.hC(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){w=A.hC(w)
v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OQ.prototype={
ef(d){return new A.OQ(new Float32Array(C.cH(this.a)))},
gdC(){return B.i8},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.J(x)
x[e]=f}},
ge5(d){var x=this.a
return!D.hC.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hC.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:1},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hC.ga4(v)){v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OR.prototype={
ef(d){return new A.OR(new Float64Array(C.cH(this.a)))},
gdC(){return B.jd},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.J(x)
x[e]=f}},
ge5(d){var x=this.a
return!D.hD.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hD.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:1},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hD.ga4(v)){v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OS.prototype={
ef(d){return new A.OS(new Int16Array(C.cH(this.a)))},
gdC(){return B.jf},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.j.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.jJ.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jJ.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:0},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jJ.ga4(v)){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OT.prototype={
ef(d){return new A.OT(new Int32Array(C.cH(this.a)))},
gdC(){return B.jg},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.j.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.dk.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.dk.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:0},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dk.ga4(v)){C.ch(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OU.prototype={
ef(d){return new A.OU(new Int8Array(C.cH(this.a)))},
gdC(){return B.je},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.j.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.jK.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jK.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:0},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jK.ga4(v)){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OW.prototype={
ef(d){var x=this.b
x===$&&C.a()
return new A.OW(this.a,x)},
gdC(){return B.f_},
geN(){return null},
CJ(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fY(x,7-d)&1}else x=0
return x},
H7(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eI(1,d))>>>0:(x&~(D.i.eI(1,d)&255))>>>0},
h(d,e){return this.CJ(e)},
m(d,e,f){return this.H7(e,f)},
ge5(d){return this.CJ(0)},
gaC(d){return this.CJ(0)},
gaN(){return this.CJ(1)},
gaO(d){return this.CJ(2)},
gaM(d){return this.CJ(3)},
gjj(){return A.kh(this)},
er(d,e){this.hP(e.gaC(e),e.gaN(),e.gaO(e),e.gaM(e))},
hP(d,e,f,g){var x=this
x.H7(0,d)
x.H7(1,e)
x.H7(2,f)
x.H7(3,g)},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1,
gB(d){return this.a}}
A.OX.prototype={
ef(d){return new A.OX(new Uint16Array(C.cH(this.a)))},
gdC(){return B.cW},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.j.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.dC.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.dC.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:0},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dC.ga4(v)){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.OY.prototype={
ef(d){var x=this.b
x===$&&C.a()
return new A.OY(this.a,x)},
gdC(){return B.fn},
geN(){return null},
CK(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fY(x,6-(d<<1>>>0))&3}else x=0
return x},
H8(d,e){var x,w,v
if(d>=this.a)return
x=B.aYf[d]
w=D.j.I(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eI(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.CK(e)},
m(d,e,f){return this.H8(e,f)},
ge5(d){return this.CK(0)},
gaC(d){return this.CK(0)},
gaN(){return this.CK(1)},
gaO(d){return this.CK(2)},
gaM(d){return this.CK(3)},
gjj(){return A.kh(this)},
er(d,e){this.hP(e.gaC(e),e.gaN(),e.gaO(e),e.gaM(e))},
hP(d,e,f,g){var x=this
x.H8(0,d)
x.H8(1,e)
x.H8(2,f)
x.H8(3,g)},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1,
gB(d){return this.a}}
A.OZ.prototype={
ef(d){return new A.OZ(new Uint32Array(C.cH(this.a)))},
gdC(){return B.i9},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.j.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.cu.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.cu.ga4(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaM(d){var x=this.a
return x.length>3?x[3]:0},
gjj(){return A.kh(this)},
er(d,e){var x,w=e.gaC(e),v=this.a
if(!D.cu.ga4(v)){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaM(e)
if(x>3){w=D.j.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.P_.prototype={
ef(d){return new A.P_(this.a,new Uint8Array(C.cH(this.b)))},
gdC(){return B.fo},
geN(){return null},
D0(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fY(x[0],4-(d<<2>>>0))&15:D.i.fY(x[1],4-((d&1)<<2))&15}return x},
IH(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.ak(D.j.I(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.J(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.J(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.D0(e)},
m(d,e,f){return this.IH(e,f)},
ge5(d){return this.D0(0)},
gaC(d){return this.D0(0)},
gaN(){return this.D0(1)},
gaO(d){return this.D0(2)},
gaM(d){return this.D0(3)},
gjj(){return A.kh(this)},
er(d,e){this.hP(e.gaC(e),e.gaN(),e.gaO(e),e.gaM(e))},
hP(d,e,f,g){var x=this
x.IH(0,d)
x.IH(1,e)
x.IH(2,f)
x.IH(3,g)},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1,
gB(d){return this.a}}
A.zy.prototype={
aK4(d,e,f,g){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ef(d){return new A.zy(new Uint8Array(C.cH(this.a)))},
gdC(){return B.aL},
gB(d){return this.a.length},
geN(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.j.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.W.ga4(x)?x[0]:0},
gaC(d){var x=this.a
return!D.W.ga4(x)?x[0]:0},
saC(d,e){var x,w=this.a
if(!D.W.ga4(w)){x=D.j.I(e)
w.$flags&2&&C.J(w)
w[0]=x}},
gaN(){var x=this.a
return x.length>1?x[1]:0},
saN(d){var x,w=this.a
if(w.length>1){x=D.j.I(d)
w.$flags&2&&C.J(w)
w[1]=x}},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
saO(d,e){var x,w=this.a
if(w.length>2){x=D.j.I(e)
w.$flags&2&&C.J(w)
w[2]=x}},
gaM(d){var x=this.a
return x.length>3?x[3]:255},
saM(d,e){var x,w=this.a
if(w.length>3){x=D.j.I(e)
w.$flags&2&&C.J(w)
w[3]=x}},
ghX(){var x=this.a
return(!D.W.ga4(x)?x[0]:0)/255},
ghO(){return this.gaN()/255},
ghU(){return this.gaO(0)/255},
gi1(){return this.gaM(0)/255},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
ga5(d){return new A.iK(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gv(e)
w=C.a_(this,C.H(this).i("E.E"))
x=x===C.be(w)}return x},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
$ies:1}
A.aiy.prototype={}
A.Hd.prototype={}
A.nE.prototype={
L(){return"Format."+this.b}}
A.ahm.prototype={
L(){return"BlendMode."+this.b}}
A.PO.prototype={
Mi(d){var x=$.cBi()
if(!x.aF(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dn(x,x.r,x.e,C.H(x).i("dn<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.u();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dn(q,q.r,q.e,C.H(q).i("dn<1>"));q.u();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Mi(o)+"\n"):r+("\t"+j.Mi(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.dn(q,q.r,q.e,C.H(q).i("dn<1>"));o.u();){m=o.d
r+=m+"\n"
if(!q.aF(0,m))q.m(0,m,new A.rc(C.M(v,u),new A.uV(C.M(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dn(m,m.r,m.e,C.H(m).i("dn<1>"));m.u();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Mi(k)+"\n"):r+("\t"+j.Mi(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
kj(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kk(19789)
a4.kk(42)
a4.iy(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.rc(C.M(y.p,y.r),new A.uV(C.M(y.N,y.P))))
w=y.N
v=y.p
u=C.M(w,v)
for(t=C.H(x),s=new C.dn(x,x.r,x.e,t.i("dn<1>")),r=y.r,q=y.P,p=8;s.u();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aF(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.xr(m))}else n.a.O(0,34665)
if(o.aF(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.xr(m))}else n.a.O(0,40965)
if(o.aF(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.xr(m))}else n.a.O(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.cY(n,n.r,n.e,C.H(n).i("cY<2>"));n.u();){m=n.d
l=B.jw[m.gf2(m).a]*m.gB(m)
if(l>4)p+=l}for(n=new C.dn(o,o.r,o.e,C.H(o).i("dn<1>"));n.u();){m=n.d
if(!o.aF(0,m))o.m(0,m,new A.rc(C.M(v,r),new A.uV(C.M(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.cY(k,k.r,k.e,C.H(k).i("cY<2>"));m.u();){k=m.d
l=B.jw[k.gf2(k).a]*k.gB(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("c7<1>"),o=i-1,t=t.i("co<2>"),h=0;h<i;++h){g=new C.c7(x,s).dM(0,h)
f=new C.co(x,t).dM(0,h)
n=f.b.a
if(n.aF(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.uC(k)}if(n.aF(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.uC(k)}if(n.aF(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.uC(k)}m=u.h(0,g)
m.toString
d.anp(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iy(0)
else{m=u.h(0,new C.c7(x,s).dM(0,h+1))
m.toString
a4.iy(m)}d.anq(a4,f)
for(m=new C.dn(n,n.r,n.e,C.H(n).i("dn<1>"));m.u();){k=m.d
if(!n.aF(0,k))n.m(0,k,new A.rc(C.M(v,r),new A.uV(C.M(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.anp(a4,e,k+2+12*e.a.a)
d.anq(a4,e)}}a4.b=a2},
anp(d,e,f){var x,w,v,u,t,s,r=e.a
d.kk(r.a)
for(r=new C.dn(r,r.r,r.e,C.H(r).i("dn<1>"));r.u();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gf2(w)===B.id?B.dx:w.gf2(w)
t=v&&w.gf2(w)===B.id?1:w.gB(w)
d.kk(x)
d.kk(u.a)
d.iy(t)
s=B.jw[w.gf2(w).a]*w.gB(w)
if(s<=4){w.kj(0,d)
for(;s<4;){d.bc(0);++s}}else{d.iy(f)
f+=s}}return f},
anq(d,e){var x,w
for(x=e.a,x=new C.cY(x,x.r,x.e,C.H(x).i("cY<2>"));x.u();){w=x.d
if(B.jw[w.gf2(w).a]*w.gB(w)>4)w.kj(0,d)}},
n6(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.az()
if(w===18761){a5.e=!1
if(a5.az()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.az()!==42){a5.e=a3
return!1}}else return!1
v=a5.ae()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.rc(C.M(s,r),new A.uV(C.M(q,p)))
k=a5.az()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.aiH(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.Y)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ae()
if(e===v)break}for(u=new C.cY(u,u.r,u.e,C.H(u).i("cY<2>"));u.u();){o=u.d
for(m=J.b4(B.AC.geo(B.AC)),f=o.a,d=o.b.a;m.u();){a0=m.gN(m)
if(f.aF(0,a0)){a5.d=x+o.h(0,a0).I(0)
l=new A.rc(C.M(s,r),new A.uV(C.M(q,p)))
k=a5.az()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.aiH(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.Y)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.AC.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
aiH(d,e){var x,w,v,u,t=d.az(),s=d.az(),r=d.ae(),q=new A.aFa(t,null)
if(s>13)return q
x=B.Rf[s]
w=r*B.jw[s]
v=d.d
if((w>4?d.d=d.ae()+e:v)+w>d.c)return q
u=d.iP(w)
switch(x.a){case 0:break
case 6:q.b=new A.Dv(new Int8Array(C.cH(J.cBw(D.W.gal(u.hc()),0,r))))
break
case 1:q.b=new A.A8(new Uint8Array(C.cH(u.iP(r).hc())))
break
case 7:q.b=new A.Qt(new Uint8Array(C.cH(u.iP(r).hc())))
break
case 2:q.b=new A.IV(r===0?"":u.iQ(r-1))
break
case 3:q.b=A.cNM(u,r)
break
case 4:q.b=A.cNH(u,r)
break
case 5:q.b=A.cNI(u,r)
break
case 10:q.b=A.cNK(u,r)
break
case 8:q.b=A.cNL(u,r)
break
case 9:q.b=A.cNJ(u,r)
break
case 11:q.b=A.cNN(u,r)
break
case 12:q.b=A.cNG(u,r)
break}d.d=v+4
return q}}
A.aFa.prototype={}
A.am_.prototype={}
A.uV.prototype={
aKf(d){d.a.aZ(0,new A.b7o(this))},
ga4(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.cY(w,w.r,w.e,C.H(w).i("cY<2>"));w.u();){x=w.d
if(!(x.a.a===0&&x.b.ga4(0)))return!1}return!0},
aF(d,e){return this.a.aF(0,e)},
h(d,e){var x=this.a
if(!x.aF(0,e))x.m(0,e,new A.rc(C.M(y.p,y.r),new A.uV(C.M(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.rc.prototype={
ga4(d){return this.a.a===0&&this.b.ga4(0)},
bfM(d){d.a.aZ(0,new A.b7p(this))
d.b.a.aZ(0,new A.b7q(this))},
aF(d,e){return this.a.aF(0,e)},
h(d,e){if(typeof e=="string")e=B.a_s.h(0,e)
if(C.l0(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.a_s.h(0,e)
if(!C.l0(e))return
if(f instanceof A.kM)this.a.m(0,e,f)
else{x=$.cBi().h(0,e)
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
ghb(d){var x=this.a.h(0,274)
return x==null?null:x.I(0)},
shb(d,e){this.a.O(0,274)}}
A.nG.prototype={
L(){return"IfdValueType."+this.b}}
A.kM.prototype={
iR(d,e){return 0},
I(d){return this.iR(0,0)},
rR(d){return 0},
rQ(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kM&&x.gf2(x)===e.gf2(e)&&x.gB(x)===e.gB(e)&&x.gv(x)===e.gv(e)},
gv(d){return 0},
uC(d){}}
A.A8.prototype={
ef(d){return new A.A8(new Uint8Array(C.cH(this.a)))},
gf2(d){return B.Jc},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.A8){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e]},
I(d){return this.iR(0,0)},
uC(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rQ(){return this.a},
kj(d,e){e.lo(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IV.prototype={
ef(d){return new A.IV(this.a)},
gf2(d){return B.cl},
gB(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IV){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gv(x)===D.p.gv(w)}else x=!1
return x},
gv(d){return D.p.gv(this.a)},
rQ(){return new Uint8Array(C.cH(new C.cd(this.a)))},
kj(d,e){e.lo(new C.cd(this.a))
e.bc(0)},
k(d){return this.a}}
A.J_.prototype={
aKk(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.az()
w&2&&C.J(x)
x[v]=u}},
ef(d){return new A.J_(new Uint16Array(C.cH(this.a)))},
gf2(d){return B.c0},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.J_){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e]},
I(d){return this.iR(0,0)},
uC(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rQ(){return J.is(D.dC.gal(this.a))},
kj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kk(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.xr.prototype={
aKh(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
w&2&&C.J(x)
x[v]=u}},
ef(d){return new A.xr(new Uint32Array(C.cH(this.a)))},
gf2(d){return B.dx},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.xr){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e]},
I(d){return this.iR(0,0)},
uC(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rQ(){return J.is(D.cu.gal(this.a))},
kj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iy(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IW.prototype={
ef(d){return new A.IW(C.h0(this.a,!0,y.i))},
gf2(d){return B.eG},
gB(d){return this.a.length},
iR(d,e){return this.a[e].I(0)},
I(d){return this.iR(0,0)},
rR(d){return this.a[0].rR(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.IW){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.be(x)===C.be(v)}else x=!1
return x},
gv(d){return C.be(this.a)},
kj(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.Y)(x),++v){u=x[v]
e.iy(u.a)
e.iy(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.A(x)}}
A.Dv.prototype={
ef(d){return new A.Dv(new Int8Array(C.cH(this.a)))},
gf2(d){return B.Jg},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Dv){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e]},
I(d){return this.iR(0,0)},
uC(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rQ(){return J.is(D.jK.gal(this.a))},
kj(d,e){e.lo(J.e1(D.jK.gal(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IZ.prototype={
aKj(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.az()
t=$.pp()
t.$flags&2&&C.J(t)
t[0]=u
u=$.qN()[0]
w&2&&C.J(x)
x[v]=u}},
ef(d){return new A.IZ(new Int16Array(C.cH(this.a)))},
gf2(d){return B.Jh},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IZ){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e]},
I(d){return this.iR(0,0)},
uC(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rQ(){return J.is(D.jJ.gal(this.a))},
kj(d,e){var x,w=new Int16Array(1),v=J.cKd(D.jJ.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kk(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IX.prototype={
aKi(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ir()
t.$flags&2&&C.J(t)
t[0]=u
u=$.mh()[0]
w&2&&C.J(x)
x[v]=u}},
ef(d){return new A.IX(new Int32Array(C.cH(this.a)))},
gf2(d){return B.Ji},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IX){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e]},
I(d){return this.iR(0,0)},
uC(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rQ(){return J.is(D.dk.gal(this.a))},
kj(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aT2()
v.$flags&2&&C.J(v)
v[0]=w
e.iy($.cB2()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IY.prototype={
ef(d){return new A.IY(C.h0(this.a,!0,y.i))},
gf2(d){return B.Jd},
gB(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.IY){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.be(x)===C.be(v)}else x=!1
return x},
gv(d){return C.be(this.a)},
iR(d,e){return this.a[e].I(0)},
I(d){return this.iR(0,0)},
rR(d){return this.a[0].rR(0)},
kj(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.Y)(x),++v){u=x[v]
t=$.aT2()
t.$flags&2&&C.J(t)
t[0]=u.a
s=$.cB2()
e.iy(s[0])
t[0]=u.b
e.iy(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.A(x)}}
A.Qs.prototype={
aKl(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ir()
t.$flags&2&&C.J(t)
t[0]=u
u=$.Gk()[0]
w&2&&C.J(x)
x[v]=u}},
ef(d){return new A.Qs(new Float32Array(C.cH(this.a)))},
gf2(d){return B.Je},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Qs){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
rQ(){return J.is(D.hC.gal(this.a))},
rR(d){return this.a[0]},
kj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.btD(w[x])},
k(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.Qr.prototype={
aKg(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.UE()
w&2&&C.J(x)
x[v]=u}},
ef(d){return new A.Qr(new Float64Array(C.cH(this.a)))},
gf2(d){return B.Jf},
gB(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Qr){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
rR(d){return this.a[0]},
rQ(){return J.is(D.hD.gal(this.a))},
kj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.btE(w[x])},
k(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.Qt.prototype={
ef(d){return new A.Qt(new Uint8Array(C.cH(this.a)))},
gf2(d){return B.id},
gB(d){return this.a.length},
rQ(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Qt){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gv(d){return C.be(this.a)},
kj(d,e){e.lo(this.a)},
k(d){return"<data>"}}
A.mW.prototype={
L(){return"BmpCompression."+this.b}}
A.aVr.prototype={}
A.GQ.prototype={
a9J(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.wC||x===B.wD}else x=!0
if(x){x=q.as=d.ae()
w=A.cuv(x)
q.CW=w
v=D.i.fY(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ae()
u=A.cuv(w)
q.cy=u
t=D.i.fY(w,u)
q.db=x?255/t:0
w=q.ax=d.ae()
u=A.cuv(w)
q.dx=u
s=D.i.fY(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.wD){o=q.ay=d.ae()
x=A.cuv(o)
q.fr=x
r=D.i.fY(o,x)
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
if(q.f<=8)q.br9(d)},
gKp(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbw(d){return Math.abs(this.c)},
br9(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ek(1,s.f)
s.ch=new A.vk(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.L(d.a,d.d++)
v=J.L(d.a,d.d++)
u=J.L(d.a,d.d++)
t=J.L(d.a,d.d++)
s.ch.MH(x,u,v,w,t)}},
bi7(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cv()
for(v=7;v>=0;--v)e.$4(D.i.nf(w,v)&1,0,0,0)
return}else if(x===2){w=d.cv()
for(v=6;v>=0;v-=2)e.$4(D.i.nf(w,v)&2,0,0,0)}else if(x===4){w=d.cv()
e.$4(D.i.a_(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cv(),0,0,0)
return}}x=o.r
if(x===B.wC&&o.f===32){u=d.ae()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.j.I(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.j.I(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.j.I(t*x)
if(o.gKp())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.j.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.EJ){q=d.cv()
r=d.cv()
s=d.cv()
p=d.cv()
return e.$4(s,r,q,o.gKp()?255:p)}else if(t===24){q=d.cv()
r=d.cv()
return e.$4(d.cv(),r,q,255)}else if(t===16){u=d.az()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.j.I(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.j.I(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.j.I(t*x)
if(o.gKp())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fY((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.j.I(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cs("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gbX(d){return this.b}}
A.Y3.prototype={
km(d){var x,w=null
if(!A.cC0(A.dg(d,!1,w,0)))return w
x=A.dg(d,!1,w,0)
this.a=x
return this.b=A.d3L(x,w)},
jC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nH(f,f,f,f,0,B.bU,0,0)
x=g.a
x===$&&C.a()
w=e.a.b
w===$&&C.a()
x.d=w
v=e.f
w=e.b
u=D.i.b9(w*v+31,32)*4
x=g.c
if(x)t=4
else if(v===1||v===4||v===8)t=1
else{s=v===32?4:3
t=s}if(x)r=B.aL
else if(v===1)r=B.f_
else{if(v===2)s=B.fn
else if(v===4)s=B.fo
else s=B.aL
r=s}q=x?f:e.ch
p=A.iA(f,f,r,0,B.bU,e.gbw(e),f,0,t,q,B.aL,w,!1)
for(o=p.gbw(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iD(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dZ(0,m,f)
if(h==null)h=new A.fw()
for(;n.a<i;)e.bi7(k,new A.aVq(n,g,i,e,h))}return p},
lx(d,e,f){if(this.km(e)==null)return null
return this.jC(0)},
h6(d,e){return this.lx(0,e,null)}}
A.aZL.prototype={}
A.aZj.prototype={}
A.aZn.prototype={}
A.am6.prototype={}
A.aoK.prototype={
KX(){return this.w},
qK(d,e,f,g,h){throw C.t(A.cs("B44 compression not yet supported."))},
G5(d,e,f){return this.qK(d,e,f,null,null)},
k(d){return C.A(this.r)+" "+this.x}}
A.PS.prototype={
L(){return"ExrChannelType."+this.b}}
A.I0.prototype={
L(){return"ExrChannelName."+this.b}}
A.am7.prototype={
gbhV(){var x=this.c
x===$&&C.a()
return x},
aK8(d){var x=this,w=d.Lu()
x.a=w
if(w.length===0)return
x.c=B.bb0[d.ae()]
d.cv()
d.d+=3
x.f=d.ae()
x.r=d.ae()
w=x.a
if(w==="R"){x.w=!0
x.b=B.am0}else if(w==="G"){x.w=!0
x.b=B.am1}else if(w==="B"){x.w=!0
x.b=B.am2}else if(w==="A"){x.w=!0
x.b=B.am3}else{x.w=!1
x.b=B.am4}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cs("EXR Invalid pixel type: "+x.gbhV().k(0)))}}}
A.uK.prototype={
L(){return"ExrCompressorType."+this.b}}
A.b1Z.prototype={
qK(d,e,f,g,h){throw C.t(A.cs("Unsupported compression type"))},
G5(d,e,f){return this.qK(d,e,f,null,null)}}
A.b8q.prototype={}
A.am8.prototype={}
A.am9.prototype={
a9L(d){var x,w,v,u,t=this,s=A.dg(d,!1,null,0)
if(s.ae()!==20000630)throw C.t(A.cs("File is not an OpenEXR image file."))
x=t.d=s.cv()
if(x!==2)throw C.t(A.cs("Cannot read version "+x+" image files."))
x=t.e=s.qI()
if((x&4294967289)>>>0!==0)throw C.t(A.cs("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cO5(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cO5(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cs("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.Y)(x),++u)x[u].br8(s)
t.b6f(s)},
b6f(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.Y)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b6p(u,d)
else t.b6n(u,d)}},
b6p(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
if(x)if(u.ae()!==s)throw C.t(A.cs("Invalid Image Data"))
k=u.ae()
j=u.ae()
u.ae()
u.ae()
i=u.iD(u.ae())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qK(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.n3(h,0,f,0,!1)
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
switch(h.a){case 1:h=e.az()
a8=$.iy
a9=(a8!=null?a8:A.jk())[h]
break
case 2:a9=e.az()
break
case 0:a9=e.ae()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dZ(a6,g,b2)
if(b0==null)b0=new A.fw()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.f4(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b6n(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cB(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ae()!==3.141592653589793)throw C.t(A.cs("Invalid Image Data"))
n=t.ae()
m=$.ir()
m.$flags&2&&C.J(m)
m[0]=n
n=$.mh()
m[0]=t.ae()
l=t.iD(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.G5(l,0,p)
m=n.length
k=new A.n3(n,0,Math.min(m,m),0,!1)}else k=l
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
switch(n.a){case 1:n=k.az()
m=$.iy
a1=(m!=null?m:A.jk())[n]
break
case 2:a1=k.az()
break
case 0:a1=k.ae()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dZ(a0,p,a4)
if(a2==null)a2=new A.fw()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.f4(a0,p,a1,0,0)}}}++h;++p}}},
gbX(d){return this.a},
gbw(d){return this.b}}
A.a_b.prototype={
aK9(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.M(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hs;!0;){t=a6.Lu()
if(t.length===0)break
a6.Lu()
s=a6.ae()
r=a6.iD(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.am6(s))
switch(t){case"channels":for(;!0;){q=new A.am7()
q.aK8(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.yn)u=B.hs
else u=p===B.yo?B.i8:B.i9}else{o=q.c
o===$&&C.a()
if(o===B.yn){o=a1.w
n=a1.x
a3.m(0,p,new A.QA(new Uint16Array(o*n),o,n,1))}else if(o===B.yo){o=a1.w
n=a1.x
a3.m(0,p,new A.QB(new Float32Array(o*n),o,n,1))}else if(o===B.HF){o=a1.w
n=a1.x
a3.m(0,p,new A.QF(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ae()
n=$.ir()
n.$flags&2&&C.J(n)
n[0]=o
o=$.Gk()
p[0]=o[0]
p=a1.at
n[0]=r.ae()
m=o[0]
p.$flags&2&&C.J(p)
p[1]=m
m=a1.at
n[0]=r.ae()
p=o[0]
m.$flags&2&&C.J(m)
m[2]=p
p=a1.at
n[0]=r.ae()
m=o[0]
p.$flags&2&&C.J(p)
p[3]=m
m=a1.at
n[0]=r.ae()
p=o[0]
m.$flags&2&&C.J(m)
m[4]=p
p=a1.at
n[0]=r.ae()
m=o[0]
p.$flags&2&&C.J(p)
p[5]=m
m=a1.at
n[0]=r.ae()
p=o[0]
m.$flags&2&&C.J(m)
m[6]=p
p=a1.at
n[0]=r.ae()
o=o[0]
p.$flags&2&&C.J(p)
p[7]=o
break
case"compression":a1.ax=B.bev[J.L(r.a,r.d++)]
break
case"dataWindow":p=r.ae()
o=$.ir()
o.$flags&2&&C.J(o)
o[0]=p
p=$.mh()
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
o=$.ir()
o.$flags&2&&C.J(o)
o[0]=p
$.mh()
o[0]=r.ae()
o[0]=r.ae()
o[0]=r.ae()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ae()
o=$.ir()
o.$flags&2&&C.J(o)
o[0]=p
$.Gk()
break
case"screenWindowCenter":p=r.ae()
o=$.ir()
o.$flags&2&&C.J(o)
o[0]=p
$.Gk()
o[0]=r.ae()
break
case"screenWindowWidth":p=r.ae()
o=$.ir()
o.$flags&2&&C.J(o)
o[0]=p
$.Gk()
break
case"tiles":a1.dx=r.ae()
a1.dy=r.ae()
k=J.L(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.a_(k,4)&15
break
case"type":j=r.Lu()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cs("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.iA(a2,a2,u,0,B.bU,a1.x,a2,0,a1.d,a2,B.aL,x,!1)
for(x=new C.dn(a3,a3.r,a3.e,a3.$ti.i("dn<1>"));x.u();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aCj(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aNM(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aNN(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.ab0(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.ab0(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aNJ()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cMA(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.Al(v*w,new A.b20(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fW(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.aj(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cMA(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.KX()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.aj(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fW(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aNM(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.O7(w):u.Nt(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.O7(v):u.Nt(v))+1
break
default:throw C.t(A.cs("Unknown LevelMode format."))}return x},
aNN(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.O7(w):u.Nt(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.O7(v):u.Nt(v))+1
break
default:throw C.t(A.cs("Unknown LevelMode format."))}return x},
O7(d){var x
for(x=0;d>1;){++x
d=D.i.a_(d,1)}return x},
Nt(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.a_(d,1)}return x+w},
aNJ(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
ab0(d,e,f,g,h){var x,w,v,u,t,s,r=J.kp(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ek(1,v)
t=D.i.fW(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fW(s+g-1,g)}return r}}
A.aoL.prototype={
br8(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a5Q()
v.$flags&2&&C.J(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a5Q()
v.$flags&2&&C.J(v)
v[x]=u}}}}
A.b8r.prototype={
aKq(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kp(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aJF()
u.y=s
w=u.w
w.toString
v=D.i.b9(w*u.x,2)
u.z=new Uint16Array(v)},
KX(){return this.x},
qK(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.i.fW(a5,v)
m=D.i.fW(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fW(a6,u)
m=D.i.fW(w,u)
l=n*u<a6?0:1
l=m-n+l
o.d=l
o.e=u
u=p.d
u===$&&C.a()
u=u/2|0
o.f=u
r+=v*l*u}k=a4.az()
j=a4.az()
if(j>=8192)throw C.t(A.cs("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iP(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.L(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b7w(i,d)
A.d75(a4,a4.ae(),a3.z,r)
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
A.d79(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aM8(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.rs(!1,v*a3.x+73728)}v.a=0
for(;a6<=w;++a6)for(q=0;q<s;++q){v=a3.y
v===$&&C.a()
o=v[q]
v=o.e
v===$&&C.a()
if(D.i.aj(a6,v)!==0)continue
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
v.kk(u[l])}}v=a3.r
return J.e1(D.W.gal(v.c),0,v.a)},
G5(d,e,f){return this.qK(d,e,f,null,null)},
aM8(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.J(e)
e[w]=v}},
b7w(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.J(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.J(e)
e[u]=0}return w-1}}
A.aJF.prototype={}
A.b8s.prototype={
KX(){return this.x},
qK(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.j1.AK(a0.hc()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.rs(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.e1(D.cu.gal(w),0,null)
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
if(D.i.aj(a2,s)!==0)continue
s=n.f
s===$&&C.a()
m=D.i.fW(a1,s)
l=D.i.fW(u,s)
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
return J.e1(D.W.gal(d.c),0,d.a)},
G5(d,e,f){return this.qK(d,e,f,null,null)}}
A.b8t.prototype={
KX(){return 1},
qK(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.rs(!1,(h-d.d)*2)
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
u=$.pq()
u.$flags&2&&C.J(u)
u[0]=v
t=$.qO()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bc(J.L(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bc(J.L(d.a,d.d++))}q=J.e1(D.W.gal(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.J(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b9(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.J(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
G5(d,e,f){return this.qK(d,e,f,null,null)},
k(d){return C.A(this.w)}}
A.aoM.prototype={
KX(){return this.x},
qK(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.j1.AK(d.hc())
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
v&2&&C.J(k)
k[s]=u+r-128}v=l.y
if(v==null||v.length!==t)v=l.y=new Uint8Array(t)
u=D.i.b9(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.J(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
G5(d,e,f){return this.qK(d,e,f,null,null)},
k(d){return C.A(this.w)}}
A.b2_.prototype={
km(d){var x=new A.am9(C.b([],y.m))
x.a9L(d)
return this.a=x},
jC(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lx(d,e,f){this.a=A.d77(e)
return this.jC(0)}}
A.a00.prototype={
bku(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mB(t)
r=w.mz(t)
q=w.my(t)
p=w.nK(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a7u(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.vk(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mB(u)
s=x.mz(u)
r=x.my(u)
v.MH(u,t,s,r,u===q.c?0:255)}return v}}
A.a01.prototype={
aKc(d){var x,w,v,u,t,s,r=this
r.a=d.az()
r.b=d.az()
r.c=d.az()
r.d=d.az()
x=d.cv()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cNi(D.i.ek(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.L(d.a,d.d++)
t=J.L(d.a,d.d++)
s=J.L(d.a,d.d++)
v.d.oB(w,u,t,s)}}r.x=d.d-d.b}}
A.aoN.prototype={}
A.ank.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.b5x.prototype={
km(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dg(d,!1,null,0)
n.a=new A.ank(C.b([],y.b))
if(!n.aek())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.L(s,t)
switch(x){case 44:w=n.akJ()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.a00(t,s,r,new A.vk(new Uint8Array(C.cH(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.L(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iQ(J.L(u.a,u.d++))==="NETSCAPE2.0"){q=J.L(u.a,u.d++)
p=J.L(u.a,u.d++)
if(q===3&&p===1)n.r=u.az()}else n.PM()}else if(J.u(v,249)){u=n.f
u.toString
n.b6b(u)}else n.PM()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b6b(d){var x,w,v,u=this
d.cv()
x=d.cv()
u.e=d.az()
u.d=d.cv()
d.cv()
u.c=D.i.a_(x,2)&7
u.b=x&1
w=d.MY(1,0)
if(J.L(w.a,w.d)===44){++d.d
v=u.akJ()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d84(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jC(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aQa(v)},
lx(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.km(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jC(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jC(u)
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
if(t){v.mP(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.iA(a6,a6,B.aL,0,B.bU,r,a6,0,1,l.a7u(),B.aL,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.W.ga4(t)?t[0]:0
r=l.d
j=r.mB(t)
i=r.mz(t)
h=r.my(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mU(0,new A.zy(t))}else if(t!==3){t=a9.a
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
t=t==null?a6:t.geN()
t.toString
f=C.M(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bku(t.mB(e),t.mz(e),t.my(e),t.nK(e)))
t=k.a
d=t==null?a6:J.is(t.gal(t))
if(d==null){t=k.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.W.gal(new Uint8Array(0))
d=J.is(t)}t=w.a
a0=t==null?a6:J.is(t.gal(t))
if(a0==null){t=w.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.W.gal(new Uint8Array(0))
a0=J.is(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.J(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.ga5(t);t.u();){a4=t.gN(t)
if(a4.gaM(a4)!==0){r=a4.gie(a4)
q=a9.a
q===$&&C.a()
p=a4.giz(a4)
o=a9.b
o===$&&C.a()
k.uD(r+q,p+o,a4)}}v.mP(k)
w=k}return v},
akJ(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.aoN()
x.aKc(w);++this.f.d
this.PM()
return x},
aQa(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cv()
w=D.i.eI(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.eI(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.J(x)
x[0]=0
x=n.z
x.toString
D.cu.iu(x,0,4096,4098)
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
s=A.iA(m,m,B.aL,0,B.bU,w,m,0,1,t.a7u(),B.aL,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.aqZ[q];o<w;o+=B.b5J[q],++p){if(!n.ael(r))return s
n.amt(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.ael(r))return s
n.amt(s,o,t,r)}return s},
amt(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.f4(x,e,w,0,0)}},
aek(){var x,w,v,u,t,s=this,r=s.f.iQ(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.az()
x=s.a
x.toString
x.b=s.f.az()
w=s.f.cv()
x=s.a
x.toString
x.c=new A.zy(new Uint8Array(C.cH(C.b([s.f.cv()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cNi(D.i.ek(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.L(x.a,x.d++)
x=s.f
t=J.L(x.a,x.d++)
x=s.f
w=J.L(x.a,x.d++)
s.a.e.d.oB(v,u,t,w)}}s.a.toString
return!0},
ael(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aQo(d))return!1
if(x.as===0)x.PM()
return!0},
PM(){var x,w,v,u=this.f
if(u.d>=u.c)return!0
x=u.cv()
while(!0){if(x!==0){u=this.f
u=u.d<u.c}else u=!1
if(!u)break
u=this.f
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.L(v,w)}return!0},
aQo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
v&2&&C.J(d)
d[w]=t
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aQn()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.J(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.eI(1,v)
l.CW=4098}else{if(s<t){u=w+1
k&2&&C.J(d)
d[w]=s
w=u}else{v=l.z
if(v[s]===4098){q=l.db-2
if(s===q){s=l.CW
p=l.y
p===$&&C.a()
o=l.x
o===$&&C.a()
n=l.ay++
t=l.YV(v,s,t)
o.$flags&2&&C.J(o)
o[n]=t
p.$flags&2&&C.J(p)
p[q]=t}else return!1}r=0
while(!0){m=r+1
if(!(r<=4095&&s>l.dy&&s<=4095))break
v=l.x
v===$&&C.a()
t=l.ay++
q=l.y
q===$&&C.a()
q=q[s]
v.$flags&2&&C.J(v)
v[t]=q
s=l.z[s]
r=m}if(m>=4095||s>4095)return!1
v=l.x
v===$&&C.a()
t=l.ay
q=l.ay=t+1
v.$flags&2&&C.J(v)
v[t]=s
t=q
while(!0){if(!(t!==0&&w<x))break
u=w+1
t=l.ay=t-1
q=v[t]
k&2&&C.J(d)
d[w]=q
w=u}}v=l.CW
if(v!==4098&&l.z[l.db-2]===4098){t=l.z
t.toString
q=l.db-2
t.$flags&2&&C.J(t)
t[q]=v
p=l.ch
o=l.y
n=l.dy
if(p===q){o===$&&C.a()
v=l.YV(t,v,n)
o.$flags&2&&C.J(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.YV(t,p,n)
o.$flags&2&&C.J(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aQn(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aMy()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eI(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b9s[w]
t.at=D.i.fY(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
YV(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aMy(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cv()
s&2&&C.J(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.W.h5(u,1,1+t,v.f.iP(t).hc())
u=v.w
x=u[1]
u.$flags&2&&C.J(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.J(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Qo.prototype={
L(){return"IcoType."+this.b}}
A.b7i.prototype={
gbX(){return 0},
gbw(){return 0}}
A.aoj.prototype={}
A.b7h.prototype={
gbw(d){return D.i.b9(A.GQ.prototype.gbw.call(this,0),2)},
gKp(){return!(this.d===40&&this.f===32)&&A.GQ.prototype.gKp.call(this)}}
A.aoi.prototype={
km(d){var x=A.dg(d,!1,null,0)
this.a=x
return this.b=A.cNC(x)},
lx(d,e,f){var x,w,v,u=this
if(u.km(e)==null)return null
x=u.b.e.length
if(x===1)return u.jC(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jC(v)
if(f==null)continue
if(w==null){f.w=B.bU
w=f}else w.mP(f)}return w},
jC(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aTe(x,a7,a7+v)
t=new A.a3f(A.cDH())
y.D.a(u)
if(t.Fi(u))return t.h6(0,u)
s=A.rs(!1,14)
s.kk(19778)
s.iy(v)
s.iy(0)
s.iy(0)
a7=A.dg(u,!1,a6,0)
x=A.cKS(A.dg(J.e1(D.W.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ae()
q=a7.ae()
p=$.ir()
p.$flags&2&&C.J(p)
p[0]=q
q=$.mh()
o=q[0]
p[0]=a7.ae()
q=q[0]
n=a7.az()
m=a7.az()
l=B.Ui[a7.ae()]
a7.ae()
p[0]=a7.ae()
p[0]=a7.ae()
p=a7.ae()
a7.ae()
k=new A.b7h(x,o,q,r,n,m,l,p,v)
k.a9J(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ek(1,m):40+4*p
x.b=j
s.a-=4
s.iy(j)
i=A.dg(u,!1,a6,0)
h=new A.aZL(!0)
h.a=i
h.b=k
g=h.jC(0)
if(m>=32)return g
f=32-D.i.aj(o,32)
e=D.i.b9(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b9(A.GQ.prototype.gbw.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iD(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dZ(0,a0,a6)
if(a2==null)a2=new A.fw()
for(a3=0;a3<o;){a4=J.L(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eI(1,a5))>>>0!==0)a2.saM(0,0)
a2.u();++a3;--a5}}}return g}}
A.aiE.prototype={}
A.IF.prototype={}
A.IG.prototype={}
A.a0l.prototype={}
A.b8O.prototype={}
A.DR.prototype={}
A.b8Q.prototype={
avZ(d){var x,w,v,u,t,s=this,r=A.dg(d,!0,null,0)
s.a=r
x=r.MY(2,0)
if(J.L(x.a,x.d)!==255||J.L(x.a,x.d+1)!==216)return!1
if(s.uW()!==216)return!1
w=s.uW()
v=!1
u=!1
while(!0){if(w!==217){r=s.a
r=r.d<r.c}else r=!1
if(!r)break
t=s.a.az()
if(t<2)break
r=s.a
r.d=r.d+(t-2)
switch(w){case 192:case 193:case 194:v=!0
break
case 218:u=!0
break}w=s.uW()}return v&&u},
br5(d){var x,w,v,u,t,s,r,q=this
q.a=A.dg(d,!0,null,0)
if(q.uW()!==216)return null
x=new A.b8U()
w=q.uW()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.az()
if(s<2)C.aA(A.cs("Invalid Block"))
t=q.a
d=t.iD(s-2)
t.d=t.d+(d.c-d.d)
q.aiI(w,d)
v=!0
break
case 218:q.akI()
u=!0
break
default:q.akI()
break}w=q.uW()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.f.aA(q.x)
return v&&u?x:t},
n6(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.dg(e,!0,null,0)
p.b64()
if(p.x.length!==1)throw C.t(A.cs("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aME(u,t)
v=v===1&&s===2?1:0
x.push(new A.aiE(u,v,r===1&&q===2?1:0))}},
b64(){var x,w,v,u,t,s=this
if(s.uW()!==216)throw C.t(A.cs("Start Of Image marker not found."))
x=s.uW()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.az()
if(v<2)C.aA(A.cs("Invalid Block"))
w=s.a
u=w.iD(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b65(x,u)
break
case 219:s.b69(u)
break
case 192:case 193:case 194:s.aiI(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cs("Unhandled frame type "+D.i.iS(x,16)))
case 196:s.b68(u)
break
case 221:s.e=u.az()
break
case 218:s.b6m(u)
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
break}if(x!==0)throw C.t(A.cs("Unknown JPEG marker "+D.i.iS(x,16)))
break}x=s.uW()}},
akI(){var x,w=this.a
w===$&&C.a()
x=w.az()
if(x<2)throw C.t(A.cs("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uW(){var x,w=this,v=w.a
v===$&&C.a()
if(v.d>=v.c)return 0
do{do{x=w.a.cv()
if(x!==255){v=w.a
v=v.d<v.c}else v=!1}while(v)
v=w.a
if(v.d>=v.c)return x
do{x=w.a.cv()
if(x===255){v=w.a
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.a
v=v.d<v.c}else v=!1}while(v)
return x},
b6a(d){if(d.ae()!==1165519206)return
if(d.az()!==0)return
this.r.n6(0,d)},
b65(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.L(x.a,x.d)===74){x=s
if(J.L(x.a,x.d+1)===70){x=s
if(J.L(x.a,x.d+2)===73){x=s
if(J.L(x.a,x.d+3)===70){x=s
x=J.L(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b8V()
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
s.MY(14+3*w*v,14)}}else if(d===225)t.b6a(s)
else if(d===238){x=s
w=!1
if(J.L(x.a,x.d)===65){x=s
if(J.L(x.a,x.d+1)===100){x=s
if(J.L(x.a,x.d+2)===111){x=s
if(J.L(x.a,x.d+3)===98){x=s
if(J.L(x.a,x.d+4)===101){x=s
x=J.L(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b8O()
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
x.d=J.L(w.a,w.d+11)}}else if(d===254)try{s.brc()}catch(u){C.bD(u)}},
b69(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.L(u,v)
s=D.i.a_(t,4)
t&=15
if(t>=4)throw C.t(A.cs("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.az():J.L(d.a,d.d++)
p=B.tK[r]
v.$flags&2&&C.J(v)
v[p]=q}}if(u)throw C.t(A.cs("Bad length for DQT block"))},
aiI(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cs("Duplicate JPG frame data found."))
x=q.d=new A.aoX(C.M(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.cv()
x=q.d
x.toString
x.d=e.az()
x=q.d
x.toString
x.e=e.az()
w=e.cv()
for(x=q.w,v=0;v<w;++v){u=J.L(e.a,e.d++)
t=J.L(e.a,e.d++)
s=D.i.a_(t,4)
r=J.L(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.DR(s&15,t&15,x,r))}q.d.jZ()
q.x.push(q.d)},
b68(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.L(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.L(d.a,d.d++)
q+=r[p]}o=d.iD(q)
d.d=d.d+(o.c-o.d)
n=o.hc()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.f.sB(m,s+1)
m[s]=this.aML(r,n)}},
b6m(d){var x,w,v,u,t,s,r,q=this,p=d.cv()
if(p<1||p>4)throw C.t(A.cs("Invalid SOS block"))
x=C.Al(p,new A.b8S(q,d),!0,y.c)
w=d.cv()
v=d.cv()
u=d.cv()
t=D.i.a_(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.aoY(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nt(0)},
aML(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Vb(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.f.sB(s,q+1)
s[w.b]=new A.a0l(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.Vb(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sB(r,o+1)
r[w.b]=new A.IG(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.Vb(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sB(r,o+1)
r[w.b]=new A.IG(s)
w=p}}return n[0].a},
aME(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.cb(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dt5(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.J(f)
f[i+n]=k}}}}return t}}
A.Vb.prototype={}
A.aoX.prototype={
jZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.H(x).i("dn<1>"),v=new C.dn(x,x.r,x.e,w);v.u();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.j.hA(v/8/g.f)
v=g.d
v.toString
g.x=D.j.hA(v/8/g.r)
for(w=new C.dn(x,x.r,x.e,w),v=y.k,t=y.q;w.u();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.j.hA(D.j.hA(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.j.hA(D.j.hA(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.kp(l,t)
for(j=0;j<l;++j){i=J.kp(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b8U.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.b8V.prototype={}
A.aoY.prototype={
nt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaQ4():h.gaQ6()
else x=h.at===0?h.gaPW():h.gaPY()
else x=h.gaQ1()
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
p=D.i.fW(t,v)
o=D.i.aj(t,v)
v=r.r
v===$&&C.a()
x.$2(r,v[p][o]);++t;++q}}else{q=0
while(!0){v=h.z
v.toString
if(!(q<v))break
for(s=0;s<f;++s){r=g[s]
n=r.a
m=r.b
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aQb(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.L(w.a,w.d)
i=J.L(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
A4(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.nf(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cv()
w.ay=x
if(x===255)if(v.cv()!==0)return null
w.ch=7
return D.i.a_(w.ay,7)&1},
HW(d){var x,w=new A.IG(d)
for(;x=this.A4(),x!=null;){if(w instanceof A.IG)w=w.a[x]
if(w instanceof A.a0l)return w.a}return null},
a_L(d){var x,w
for(x=0;d>0;){w=this.A4()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
Iu(d){var x
if(d==null)return 0
if(d===1)return this.A4()===1?1:-1
x=this.a_L(d)
if(x==null)return 0
if(x>=D.i.eI(1,d-1))return x
return x+D.i.ek(-1,d)+1},
aQ2(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.HW(q)
w=x===0?0:r.Iu(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.J(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.HW(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.Iu(t)
e[B.tK[v]]=t;++v}},
aQ5(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.HW(v)
w=x===0?0:D.i.ek(this.Iu(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.J(e)
e[0]=v},
aQ7(d,e){var x=e[0],w=this.A4()
w.toString
w=D.i.ek(w,this.ax)
e.$flags&2&&C.J(e)
e[0]=(x|w)>>>0},
aPX(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.HW(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.a_L(s)
o.toString
p.CW=o+D.i.ek(1,s)-1
break}x+=16
continue}x+=s
r=B.tK[x]
u=p.Iu(t)
q=D.i.ek(1,o)
v&2&&C.J(e)
e[r]=u*q;++x}},
aPZ(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.tK[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.HW(t)
if(s==null)throw C.t(A.cs("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.a_L(v)
t.toString
p.CW=t+D.i.ek(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cs("invalid ACn encoding"))
p.cy=p.Iu(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.A4()
t.toString
t=D.i.ek(t,x)
w&2&&C.J(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.A4()
q.toString
q=D.i.ek(q,x)
w&2&&C.J(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ek(t,x)
w&2&&C.J(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.A4()
q.toString
q=D.i.ek(q,x)
w&2&&C.J(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aQb(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fW(f,v)*d.b+g
w=D.i.aj(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.R3.prototype={
km(d){A.dg(d,!0,null,0)
return A.b8R().br5(d)},
lx(d,e,f){var x=A.b8R()
x.n6(0,e)
if(x.x.length!==1)throw C.t(A.cs("only single frame JPEGs supported"))
return A.dqt(x)},
h6(d,e){return this.lx(0,e,null)}}
A.S8.prototype={
L(){return"PngDisposeMode."+this.b}}
A.a3e.prototype={
L(){return"PngBlendMode."+this.b}}
A.a3g.prototype={}
A.aoO.prototype={}
A.Eq.prototype={
L(){return"PngFilterType."+this.b}}
A.bix.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.b8u.prototype={}
A.a3f.prototype={
Fi(d){var x,w=A.dg(d,!0,null,0).iP(8)
for(x=0;x<8;++x)if(J.L(w.a,w.d+x)!==B.Uy[x])return!1
return!0},
km(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dg(b4,!0,b2,0)
b1.d=b3
x=b3.iP(8)
for(w=0;w<8;++w)if(J.L(x.a,x.d+w)!==B.Uy[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ae()
n=b1.d.iQ(4)
switch(n){case"tEXt":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
l=m.hc()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.eA.h6(0,new Uint8Array(l.subarray(0,C.wi(0,w,k)))),D.eA.h6(0,new Uint8Array(l.subarray(q,C.wi(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
j=A.cB(m,b2,0)
j.ae()
j.ae()
J.L(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
i=A.cB(m,b2,0)
h=i.hc()
b3.a=i.ae()
b3.b=i.ae()
b3.c=J.L(i.a,i.d++)
b3.d=J.L(i.a,i.d++)
J.L(i.a,i.d++)
b3.f=J.L(i.a,i.d++)
b3.r=J.L(i.a,i.d++)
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
break}if(b1.d.ae()!==A.zc(h,A.zc(new C.cd(n),0)))throw C.t(A.cs("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
b3.w=m.hc()
if(b1.d.ae()!==A.zc(s.a(b3.w),A.zc(new C.cd(n),0)))throw C.t(A.cs("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
b3.x=m.hc()
g=b1.d.ae()
q=b3.x
q.toString
if(g!==A.zc(q,A.zc(new C.cd(n),0)))throw C.t(A.cs("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cs("Invalid gAMA chunk"))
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
a1=b1.d.az()
a2=b1.d.az()
q=b1.d
a3=J.L(q.a,q.d++)
q=b1.d
a4=J.L(q.a,q.d++)
q=B.aIA[a3]
a5=B.bdA[a4]
v.push(new A.aoO(C.b([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.ae()
D.f.gaG(v).y.push(p)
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
if(q!=null){q=D.W.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.Hd(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.aiy(q)}}else if(q===0||q===4){b1.d.az()
o-=2}else if(q===2||q===6){q=b1.d
q.az()
q.az()
q.az()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Lu()
q=b1.d
J.L(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iD(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.hc()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jC(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.b([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ae()
r=a9.d.iQ(4)
b6=a9.d
q=b6.iD(s)
b6.d=b6.d+(q.c-q.d)
p=q.hc()
u+=p.length
w.push(p)
if(a9.d.ae()!==A.zc(p,A.zc(new C.cd(r),0)))throw C.t(A.cs("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.Y)(w),++n){p=w[n]
J.cKr(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cs("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.b([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ae()
b6=a9.d
b6.iQ(4)
b6.d+=4
b6=a9.d
q=b6.iD(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.hc()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.Y)(w),++n){p=w[n]
J.cKr(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.j1.AK(b1)}catch(k){return b0}j=A.dg(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.vk(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.MH(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eI(1,b5)
b6=new Uint8Array(h*4)
i=new A.vk(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.MH(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.f_
else if(b5===2)a5=B.fn
else{if(b5===4)b6=B.fo
else b6=b5===16?B.cW:B.aL
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.iA(b0,b0,a5,0,B.bU,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aL,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.A2(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.A2(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.A2(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.A2(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.A2(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.A2(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.A2(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b5f(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.a0n(b2.Q,B.yJ,b5)
b2=b2.ax
if(b2.a!==0)a6.bdU(b2)
return a6},
lx(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.km(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jC(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jC(s)
if(r==null)continue
if(t==null||u==null){t=r.a2t(r.gor())
q=a0.f
t.y=D.j.I((q===0||a0.r===0?0:q/a0.r)*1000)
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a6g}else o=!1
if(o){q=a0.f
r.y=D.j.I((q===0||a0.r===0?0:q/a0.r)*1000)
t.mP(r)
u=r
continue}i=t.x
u=A.Dw((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a6i){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Hd(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dq3(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a6j&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cHp(u,i[s-2],B.wB,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.j.I((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a6h?B.wB:B.wA
u=A.cHp(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mP(u)}return t},
h6(d,e){return this.lx(0,e,null)},
A2(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.a_(w+7,3)
u=D.i.a_(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.TO[J.L(a0.a,a0.d++)]
m=a0.iD(u)
a0.d=a0.d+(m.c-m.d)
d=m.hc()
t[o]=d
o=1-o
f.alT(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.n3(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.aiJ(k,s)
l=a1.a
l=l==null?null:l.dZ(j,q,null)
f.a0j(l==null?new A.fw():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.a0j(a1.k0(j+g,l),s)}}},
b5f(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.a_(v*w+7,3)
s=D.i.a_(w+7,3)
r=C.cb(t,0,!1,y.p)
q=C.b([r,r],y.S)
p=C.b([0,0,0,0],y.t)
f=a0.a
o=f.ga5(f)
o.u()
for(n=0,m=0;n<u;++n,m=j){l=B.TO[J.L(d.a,d.d++)]
k=d.iD(t)
d.d=d.d+(k.c-k.d)
f=k.hc()
q[m]=f
j=1-m
g.alT(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.n3(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.aiJ(i,p)
g.a0j(o.gN(o),p)
o.u()}}},
alT(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
switch(d.a){case 0:break
case 1:for(x=e;x<l;++x)f[x]=f[x]+f[x-e]&255
break
case 2:for(w=g!=null,x=0;x<l;++x){v=w?g[x]:0
f[x]=f[x]+v&255}break
case 3:for(w=g!=null,x=0;x<l;++x){u=x<e?0:f[x-e]
v=w?g[x]:0
f[x]=f[x]+D.i.a_(u+v,1)&255}break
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
default:throw C.t(A.cs("Invalid filter value: "+d.k(0)))}},
r7(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cv()
if(e===16)return d.az()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cs("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.L(v,w)
w=s.c
s.b=D.i.eI(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fY(s.b,x)
s.c=x
return w&t},
aiJ(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.r7(d,w.c)
return
case 2:e[0]=x.r7(d,w.c)
e[1]=x.r7(d,w.c)
e[2]=x.r7(d,w.c)
return
case 3:e[0]=x.r7(d,w.c)
return
case 4:e[0]=x.r7(d,w.c)
e[1]=x.r7(d,w.c)
return
case 6:e[0]=x.r7(d,w.c)
e[1]=x.r7(d,w.c)
e[2]=x.r7(d,w.c)
e[3]=x.r7(d,w.c)
return}throw C.t(A.cs("Invalid color type: "+v+"."))},
a0j(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hP(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcg():0)
return}d.k7(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hP(w,x,v,d.gcg())
return}}d.k7(w,x,v)
return
case 3:d.se5(0,e[0])
return
case 4:d.k7(e[0],e[1],0)
return
case 6:d.hP(e[0],e[1],e[2],e[3])
return}throw C.t(A.cs("Invalid color type: "+p+"."))}}
A.Er.prototype={
L(){return"PnmFormat."+this.b}}
A.KQ.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.biy.prototype={
Fi(d){var x
this.b=A.dg(d,!1,null,0)
x=this.Oj()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lx(d,e,f){if(this.km(e)==null)return null
return this.jC(0)},
km(d){var x,w,v=this
v.b=A.dg(d,!1,null,0)
x=v.Oj()
if(x==="P1"){w=v.a=new A.KQ(B.o2)
w.e=B.a6k}else if(x==="P2"){w=v.a=new A.KQ(B.o2)
w.e=B.a6l}else if(x==="P5"){w=v.a=new A.KQ(B.o2)
w.e=B.BK}else if(x==="P3"){w=v.a=new A.KQ(B.o2)
w.e=B.a6m}else if(x==="P6"){w=v.a=new A.KQ(B.o2)
w.e=B.BL}else return v.b=null
w.a=v.Im()
w=v.a
w.toString
w.b=v.Im()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jC(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a6k){x=q.a
w=A.iA(r,r,B.f_,0,B.bU,q.b,r,0,1,r,B.aL,x,!1)
for(q=w.a,q=q.ga5(q);q.u();){v=q.gN(q)
if(s.Oj()==="1")v.k7(1,1,1)
else v.k7(0,0,0)}return w}else if(x===B.a6l||x===B.BK){u=s.Im()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.iA(r,r,s.ari(u),0,B.bU,q,r,0,1,r,B.aL,x,!1)
for(q=w.a,q=q.ga5(q);q.u();){v=q.gN(q)
t=s.Pm(s.a.e,u)
v.k7(t,t,t)}return w}else if(x===B.a6m||x===B.BL){u=s.Im()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.iA(r,r,s.ari(u),0,B.bU,q,r,0,3,r,B.aL,x,!1)
for(q=w.a,q=q.ga5(q);q.u();)q.gN(q).k7(s.Pm(s.a.e,u),s.Pm(s.a.e,u),s.Pm(s.a.e,u))
return w}return r},
ari(d){if(d>255)return B.cW
if(d>15)return B.aL
if(d>3)return B.fo
if(d>1)return B.fn
return B.f_},
Pm(d,e){if(d===B.BK||d===B.BL)return this.b.cv()
return this.Im()},
Im(){var x,w,v=this.Oj()
if(J.bP(v)===0)return 0
try{x=C.fD(v,null,null)
return x}catch(w){return 0}},
Oj(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.f.fH(x,0)
w=D.p.bU(t.brb())
if(w.length===0)return""
for(;D.p.cb(w,"#");)w=D.p.bU(this.b.auE(70))
t=y.U
v=C.a_(new C.aF(C.b(w.split(" "),y.T),new A.biz(),t),t.i("E.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cb(v[u],"#")){D.f.sB(v,u)
break}D.f.F(x,v)
if(x.length===0)return""
return D.f.fH(x,0)}}
A.au3.prototype={}
A.au4.prototype={}
A.y7.prototype={}
A.au6.prototype={}
A.au7.prototype={}
A.aua.prototype={}
A.aub.prototype={}
A.a3v.prototype={}
A.au9.prototype={}
A.bji.prototype={
aKH(d){var x,w,v,u,t=this
d.az()
d.az()
d.az()
d.az()
x=D.i.b9(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.az()
v.$flags&2&&C.J(v)
v[w]=u
u=t.f
v=d.az()
u.$flags&2&&C.J(u)
u[w]=v
v=t.r
u=d.az()
v.$flags&2&&C.J(v)
v[w]=u
u=t.w
v=d.az()
u.$flags&2&&C.J(u)
u[w]=v}}}}
A.Sh.prototype={
auD(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.az()
switch(h){case 0:g.toString
this.b6l(d,e,f,g)
break
case 1:if(i==null)i=this.b6i(d,f)
g.toString
this.b6k(d,e,f,g,i,j)
break
default:throw C.t(A.cs("Unsupported compression: "+h))}},
bra(d,e,f,g){return this.auD(d,e,f,g,null,null,0)},
b6i(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.az()
return w},
b6l(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.W.iu(x,0,w,255)
return}this.c=d.iP(w).hc()},
b6k(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.W.iu(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iD(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aQg(s,x,v)
v+=e}},
aQg(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.L(t,u)
t=$.pq()
t.$flags&2&&C.J(t)
t[0]=u
s=$.qO()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.L(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.J(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.L(d.a,d.d++)
w&2&&C.J(e)
e[f]=u}}}}}
A.vs.prototype={
L(){return"PsdColorMode."+this.b}}
A.bjk.prototype={
aKI(d){var x,w,v=this
v.as=A.dg(d,!0,null,0)
v.b5A()
if(v.c!==943870035)return
x=v.as.ae()
v.as.iP(x)
x=v.as.ae()
v.at=v.as.iP(x)
x=v.as.ae()
v.ax=v.as.iP(x)
w=v.as
v.ay=w.iP(w.c-w.d)},
nt(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b6g()
w.b6h()
w.b6j()
w.ay=w.ax=w.at=w.as=null
return!0},
apP(){if(!this.nt(0))return null
return this.brQ()},
brQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.iA(e,e,B.aL,0,B.bU,f.b,e,0,4,e,B.aL,d,!1)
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
m=n==null?e:n.dZ(o,r,e)
if(m==null)m=new A.fw()
l=D.j.I(m.gaC(m))
k=D.j.I(m.gaN())
j=D.j.I(m.gaO(m))
i=D.j.I(m.gaM(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dZ(n+o,q,e)
if(g==null)g=new A.fw()
f.aMl(D.j.I(g.gaC(g)),D.j.I(g.gaN()),D.j.I(g.gaO(g)),D.j.I(g.gaM(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aMl(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1836411936:u=D.i.a_(d*h,8)
v=D.i.a_(e*i,8)
w=D.i.a_(f*j,8)
x=k
break
case 1768188278:u=A.bjl(d,h)
v=A.bjl(e,i)
w=A.bjl(f,j)
x=k
break
case 1818391150:u=A.bjn(d,h)
v=A.bjn(e,i)
w=A.bjn(f,j)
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
case 1935897198:u=A.cEH(d,h)
v=A.cEH(e,i)
w=A.cEH(f,j)
x=k
break
case 1684633120:u=A.bjm(d,h)
v=A.bjm(e,i)
w=A.bjm(f,j)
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
case 1870030194:u=A.cEF(d,h,g,k)
v=A.cEF(e,i,g,k)
w=A.cEF(f,j,g,k)
x=k
break
case 1934387572:u=A.cEI(d,h)
v=A.cEI(e,i)
w=A.cEI(f,j)
x=k
break
case 1749838196:u=A.cED(d,h)
v=A.cED(e,i)
w=A.cED(f,j)
x=k
break
case 1984719220:u=A.cEJ(d,h)
v=A.cEJ(e,i)
w=A.cEJ(f,j)
x=k
break
case 1816947060:u=A.cEE(d,h)
v=A.cEE(e,i)
w=A.cEE(f,j)
x=k
break
case 1884055924:u=A.cEG(d,h)
v=A.cEG(e,i)
w=A.cEG(f,j)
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
case 1936553316:u=A.cEC(d,h)
v=A.cEC(e,i)
w=A.cEC(f,j)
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
n.saC(0,D.j.I(d*t+u*s))
n.saN(D.j.I(e*t+v*s))
n.saO(0,D.j.I(f*t+w*s))
n.saM(0,D.j.I(g*t+x*s))},
b5A(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ae()
u=v.as.az()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iP(6)
for(w=0;w<6;++w)if(J.L(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.az()
v.b=v.as.ae()
v.a=v.as.ae()
v.f=v.as.az()
v.r=B.bmk[v.as.az()]},
b6g(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ae()
v=s.at.az()
x=s.at
u=J.L(x.a,x.d++)
s.at.iQ(u)
if((u&1)===0)++s.at.d
u=s.at.ae()
x=s.at
t=x.iD(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.au5())}},
b6h(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ae()
if((x&1)!==0)++x
w=o.ax.iP(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.az()
u=$.pp()
u.$flags&2&&C.J(u)
u[0]=v
t=$.qN()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.au8(C.M(v,u),C.b([],n),C.b([],s))
q.aKJ(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].br4(w,o)
x=o.ax.ae()
p=o.ax.iP(x)
if(x>0){p.az()
p.az()
p.az()
p.az()
p.az()
p.az()
p.cv()}},
b6j(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.az()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.az()}else u=null
r.x=C.b([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.Sh(s)
s.auD(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cQ7(r.r,r.f,r.a,r.b,r.x)},
gbX(d){return this.a},
gbw(d){return this.b}}
A.au5.prototype={}
A.au8.prototype={
aKJ(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ae(),a0=$.ir()
a0.$flags&2&&C.J(a0)
a0[0]=d
d=$.mh()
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
x=a1.az()
for(w=0;w<x;++w){d=a1.az()
a0=$.pp()
a0.$flags&2&&C.J(a0)
a0[0]=d
v=$.qN()[0]
a1.ae()
e.as.push(new A.Sh(v))}u=a1.ae()
if(u!==943868237)throw C.t(A.cs("Invalid PSD layer signature: "+D.i.iS(u,16)))
e.r=a1.ae()
e.w=a1.cv()
a1.cv()
e.y=a1.cv()
if(a1.cv()!==0)throw C.t(A.cs("Invalid PSD layer data"))
t=a1.ae()
s=a1.iP(t)
if(t>0){t=s.ae()
if(t>0){r=s.iP(t)
d=r.d
r.ae()
r.ae()
r.ae()
r.ae()
r.cv()
r.cv()
if(r.c-d===20)r.d+=2
else{r.cv()
r.cv()
r.ae()
r.ae()
r.ae()
r.ae()}}t=s.ae()
if(t>0)new A.bji().aKH(s.iP(t))
t=s.cv()
s.iQ(t)
q=4-D.i.aj(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ae()
if(u!==943868237)throw C.t(A.cs("PSD invalid signature for layer additional data: "+D.i.iS(u,16)))
n=s.iQ(4)
t=s.ae()
m=s.iD(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.dcx(n,m))
if(n==="lrFX"){k=A.cB(o.a(a0.h(0,"lrFX")).b,null,0)
k.az()
j=k.az()
for(i=0;i<j;++i){k.iQ(4)
h=k.iQ(4)
g=k.ae()
if(h==="dsdw"){f=new A.au4()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.ae()
k.az()
k.az()
k.az()
k.az()
k.az()
k.iQ(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.az()
k.az()
k.az()
k.az()
k.az()}else if(h==="isdw"){f=new A.au7()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.ae()
k.az()
k.az()
k.az()
k.az()
k.az()
k.iQ(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.az()
k.az()
k.az()
k.az()
k.az()}else if(h==="oglw"){f=new A.aua()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.az()
k.az()
k.az()
k.az()
k.az()
k.iQ(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){k.az()
k.az()
k.az()
k.az()
k.az()}}else if(h==="iglw"){f=new A.au6()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.az()
k.az()
k.az()
k.az()
k.az()
k.iQ(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){J.L(k.a,k.d++)
k.az()
k.az()
k.az()
k.az()
k.az()}}else if(h==="bevl"){f=new A.au3()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.iQ(8)
k.iQ(8)
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()
k.az()}}else if(h==="sofi"){f=new A.aub()
p.push(f)
f.a=k.ae()
k.iQ(4)
k.az()
k.az()
k.az()
k.az()
k.az()
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.az()
k.az()
k.az()
k.az()
k.az()}else k.d+=g}}}}},
br4(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bra(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cQ7(w,v,u,t,x)}}
A.Si.prototype={}
A.bjj.prototype={
lx(d,e,f){var x,w,v,u=null,t=A.cEB(e)
this.a=t
x=1
if(x===1){t=t.apP()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.apP()
if(f==null)continue
if(w==null){f.w=B.amE
w=f}else w.mP(f)}return w},
km(d){return this.a=A.cEB(d)}}
A.a3x.prototype={}
A.vt.prototype={
aS(d,e){return new A.vt(this.a*e,this.b*e,this.c*e)},
ag(d,e){return new A.vt(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.vt(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.m_.prototype={
aS(d,e){var x=this
return new A.m_(x.a*e,x.b*e,x.c*e,x.d*e)},
ag(d,e){var x=this
return new A.m_(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.m_(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a3w.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.Sj.prototype={
gbw(d){return this.f},
gbX(d){return this.r}}
A.auc.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.tB.prototype={
sJz(d){var x=this.a,w=this.b
x.$flags&2&&C.J(x)
x[w+1]=d},
M6(){var x=this.e,w=this.d
if(x)return new A.vt(B.fX[w>>>9],B.fX[w>>>4&31],B.f3[w&15])
else return new A.vt(B.f3[w>>>7&15],B.f3[w>>>3&15],B.tG[w&7])},
M8(){var x=this.e,w=this.d
if(x)return new A.m_(B.fX[w>>>9],B.fX[w>>>4&31],B.f3[w&15],255)
else return new A.m_(B.f3[w>>>7&15],B.f3[w>>>3&15],B.tG[w&7],B.tG[w>>>11&7])},
M7(){var x=this.r,w=this.f
if(x)return new A.vt(B.fX[w>>>10],B.fX[w>>>5&31],B.fX[w&31])
else return new A.vt(B.f3[w>>>8&15],B.f3[w>>>4&15],B.f3[w&15])},
M9(){var x=this.r,w=this.f
if(x)return new A.m_(B.fX[w>>>10],B.fX[w>>>5&31],B.fX[w&31],255)
else return new A.m_(B.f3[w>>>8&15],B.f3[w>>>4&15],B.f3[w&15],B.tG[w>>>12&7])},
HB(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
tw(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sJz(x.HB())
x.d=w>>>1&16383
x.sJz(x.HB())
x.e=(w>>>15&1)===1
x.sJz(x.HB())
x.f=w>>>16&32767
x.sJz(x.HB())
x.r=(w>>>31&1)===1
x.sJz(x.HB())}}
A.bjp.prototype={
km(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aQ0(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aQf(d)
if(x!=null){w.a=d
return w.b=x}x=w.aQd(d)
if(x!=null){w.a=d
return w.b=x}return null},
aQf(d){var x,w,v=A.dg(d,!1,null,0)
if(v.ae()!==52)return null
if(v.ae()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.Sj(x)
v.ae()
w.b=v.ae()
x[0]=v.cv()
x[1]=v.cv()
x[2]=v.cv()
x[3]=v.cv()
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
aQd(d){var x,w,v=A.dg(d,!1,null,0)
if(v.ae()!==52)return null
x=new A.a3w()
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
aQ0(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dg(d,!1,r,0)
if(p.ae()!==0)return r
x=new A.auc()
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
if((D.i.ek(64,s)&q)>>>0!==0){u=D.i.ek(16,t)
v=1
break}if((D.i.ek(128,s)&q)>>>0!==0){u=D.i.ek(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jC(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.auc){u=u.a
x=v.b
x=x.gbw(x)
w=v.a
w.toString
return v.Y3(u,x,w)}else if(u instanceof A.a3w){u=v.a
u.toString
return v.aQc(u)}else if(u instanceof A.Sj){u=v.a
u.toString
return v.aQe(u)}return null},
lx(d,e,f){if(this.km(e)==null)return null
return this.jC(0)},
aQc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.dg(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,4,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
q=J.L(w.a,w.d++)
p=J.L(w.a,w.d++)
r.saC(0,p&240)
r.saN((p&15)<<4)
r.saO(0,q&240)
r.saM(0,(q&15)<<4)}return s
case 17:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,4,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
o=w.az()
n=(o&1)!==0?255:0
r.saC(0,o>>>8&248)
r.saN(o>>>3&248)
r.saO(0,(o&62)<<2)
r.saM(0,n)}return s
case 18:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,4,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
r.saC(0,J.L(w.a,w.d++))
r.saN(J.L(w.a,w.d++))
r.saO(0,J.L(w.a,w.d++))
r.saM(0,J.L(w.a,w.d++))}return s
case 19:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,3,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
o=w.az()
r.saC(0,o>>>8&248)
r.saN(o>>>3&252)
r.saO(0,(o&31)<<3)}return s
case 20:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,3,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
o=w.az()
r.saC(0,(o&31)<<3)
r.saN(o>>>2&248)
r.saO(0,o>>>7&248)}return s
case 21:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,3,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
r.saC(0,J.L(w.a,w.d++))
r.saN(J.L(w.a,w.d++))
r.saO(0,J.L(w.a,w.d++))}return s
case 22:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,1,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();)x.gN(x).saC(0,J.L(w.a,w.d++))
return s
case 23:s=A.iA(k,k,B.aL,0,B.bU,t,k,0,4,k,B.aL,u,!1)
for(x=s.a,x=x.ga5(x);x.u();){r=x.gN(x)
n=J.L(w.a,w.d++)
m=J.L(w.a,w.d++)
r.saC(0,m)
r.saN(m)
r.saO(0,m)
r.saM(0,n)}return s
case 24:return k
case 25:return x.y===0?l.acD(u,t,w.hc()):l.Y3(u,t,w.hc())}return k},
aQe(d){var x,w,v,u=this
if(!(u.b instanceof A.Sj))return null
x=A.dg(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.acD(v.r,v.f,x.hc())
case 3:return u.Y3(v.r,v.f,x.hc())}return null},
acD(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.iA(b5,b5,B.aL,0,B.bU,c6,b5,0,3,b5,B.aL,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pr(D.W.gal(c7),0,null),c0=new A.tB(b9),c1=new A.tB(J.pr(D.W.gal(c7),0,null)),c2=new A.tB(J.pr(D.W.gal(c7),0,null)),c3=new A.tB(J.pr(D.W.gal(c7),0,null)),c4=new A.tB(J.pr(D.W.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.AM(v,x)<<1>>>0
c0.tw(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.AM(l,p)<<1>>>0
c1.tw(0)
c2.b=A.AM(k,p)<<1>>>0
c2.tw(0)
c3.b=A.AM(l,o)<<1>>>0
c3.tw(0)
c4.b=A.AM(k,o)<<1>>>0
c4.tw(0)
j=c1.M6()
i=B.dO[r][0]
h=c2.M6()
g=B.dO[r][1]
f=c3.M6()
e=B.dO[r][2]
d=c4.M6()
a0=B.dO[r][3]
a1=c1.M7()
a2=B.dO[r][0]
a3=c2.M7()
a4=B.dO[r][1]
a5=c3.M7()
a6=B.dO[r][2]
a7=c4.M7()
a8=B.dO[r][3]
a9=B.SH[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.a_((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.a_((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.a_((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.f4(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Y3(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.iA(a4,a4,B.aL,0,B.bU,b5,a4,0,4,a4,B.aL,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pr(D.W.gal(b6),0,null),a9=new A.tB(a8),b0=new A.tB(J.pr(D.W.gal(b6),0,null)),b1=new A.tB(J.pr(D.W.gal(b6),0,null)),b2=new A.tB(J.pr(D.W.gal(b6),0,null)),b3=new A.tB(J.pr(D.W.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.AM(v,x)<<1>>>0
a9.tw(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.AM(l,p)<<1>>>0
b0.tw(0)
b1.b=A.AM(k,p)<<1>>>0
b1.tw(0)
b2.b=A.AM(l,o)<<1>>>0
b2.tw(0)
b3.b=A.AM(k,o)<<1>>>0
b3.tw(0)
j=b0.M8()
i=B.dO[r][0]
h=b1.M8()
g=B.dO[r][1]
g=new A.m_(j.a*i,j.b*i,j.c*i,j.d*i).ag(0,new A.m_(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.M8()
i=B.dO[r][2]
i=g.ag(0,new A.m_(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.M8()
g=B.dO[r][3]
f=i.ag(0,new A.m_(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.M9()
h=B.dO[r][0]
i=b1.M9()
j=B.dO[r][1]
j=new A.m_(g.a*h,g.b*h,g.c*h,g.d*h).ag(0,new A.m_(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.M9()
h=B.dO[r][2]
h=j.ag(0,new A.m_(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.M9()
j=B.dO[r][3]
e=h.ag(0,new A.m_(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.SH[s+t&3]
j=d[0]
i=d[1]
a0=D.i.a_(f.a*j+e.a*i,7)
a1=D.i.a_(f.b*j+e.b*i,7)
a2=D.i.a_(f.c*j+e.c*i,7)
a3=D.i.a_(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.k6(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.ay8.prototype={
n6(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cv()
w.b=e.cv()
x=e.cv()
w.c=x<12?B.beM[x]:B.vq
e.az()
w.e=e.az()
w.f=e.cv()
e.az()
e.az()
w.x=e.az()
w.y=e.az()
w.z=e.cv()
w.Q=e.cv()},
at3(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iN||w===B.iO){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbX(d){return this.x},
gbw(d){return this.y}}
A.p4.prototype={
L(){return"TgaImageType."+this.b}}
A.bsF.prototype={
lx(d,e,f){if(this.km(e)==null)return null
return this.jC(0)},
km(d){var x,w,v,u,t=this
t.a=new A.ay8(B.vq)
x=A.dg(d,!1,null,0)
t.b=x
w=x.iP(18)
t.a.n6(0,w)
x=t.a
if(!x.at3())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iN||u===B.iO)x.as=v.iP(x.e*D.i.a_(x.f,3)).hc()
x=t.a
x.ax=t.b.d
return x},
jC(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a8r)return x.acC()
else if(w===B.a8q||w===B.iO)return x.aQi()
else if(w===B.iN)return x.acC()
return null},
acx(d,e){var x,w,v,u,t,s,r,q=this,p=A.dg(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.az()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.t7(s,w)
e.t6(s,v)
e.t4(s,u)
e.t3(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.L(p.a,p.d++)
v=J.L(p.a,p.d++)
w=J.L(p.a,p.d++)
t=r?J.L(p.a,p.d++):255
e.t7(s,w)
e.t6(s,v)
e.t4(s,u)
e.t3(s,t)}}},
aQi(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.iA(i,i,B.aL,0,B.bU,a0,i,0,a1,i,B.aL,d,h===B.iN||h===B.iO)
h=x.a
if((h==null?i:h.geN())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geN()
d.toString
j.acx(h,d)}w=x.gbX(0)
v=x.gbw(0)-1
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
if(d!=null)d.lW(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.az()
q=n>>>7&248
m=n>>>2&248
l=(n&31)<<3
k=(n&32768)!==0?0:255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.k6(u,v,q,m,l,k)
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
if(d!=null)d.k6(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.L(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lW(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.az()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.k6(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.k6(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
acC(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.iN||u===B.iO){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.iA(h,h,B.aL,0,B.bU,t,h,0,s,h,B.aL,u,x===B.iN||x===B.iO)
x=i.a
u=x.c
if(u===B.iN||u===B.iO){x=x.as
x.toString
u=r.a
u=u==null?h:u.geN()
u.toString
i.acx(x,u)}if(w===8)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.L(g.a,g.d++)
g=r.a
if(g!=null)g.lW(p,q,o);++p}}else if(g)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.az()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.k6(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbw(0)-1;q>=0;--q){p=0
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
if(g!=null)g.k6(p,q,j,k,l,m);++p}}return r}}
A.bsR.prototype={
iO(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cv()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eI(w,v)+(t.b&B.nl[v])
d-=v
t.c=8
t.b=J.L(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cv()}x=D.i.eI(w,d)
v=t.b
u=t.c-d
w=x+(D.i.nf(v,u)&B.nl[d])
t.c=u}return w}}
A.ayb.prototype={
k(d){var x=this,w=x.a,v=$.cBi().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
os(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iP(x*(w!==B.ay?B.jw[w.a]:0))
switch(w.a){case 1:return u.e=new A.A8(new Uint8Array(C.cH(v.iP(x).hc())))
case 2:return u.e=new A.IV(x===0?"":v.iQ(x-1))
case 7:return u.e=new A.A8(new Uint8Array(C.cH(v.iP(x).hc())))
case 3:return u.e=A.cNM(v,x)
case 4:return u.e=A.cNH(v,x)
case 5:return u.e=A.cNI(v,x)
case 11:return u.e=A.cNN(v,x)
case 12:return u.e=A.cNG(v,x)
case 6:return u.e=new A.Dv(new Int8Array(C.cH(J.cBw(D.W.gal(v.hc()),0,x))))
case 8:return u.e=A.cNL(v,x)
case 9:return u.e=A.cNJ(v,x)
case 10:return u.e=A.cNK(v,x)
case 0:return null}}}
A.bsT.prototype={
bi3(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b9(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Y1(d,w,f)
w+=x}},
Y1(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.x6(10)
u=B.T9[v]
t=D.i.a_(u,1)&15
if(t===12){u=B.ti[(v<<2&12|p.nZ(2))>>>0]
s=D.i.a_(u,1)
f+=D.i.a_(u,4)&4095
p.kJ(4-(s&7))}else if(t===0)throw C.t(A.cs("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cs("TIFFFaxDecoder1"))
else{f+=D.i.a_(u,5)&2047
p.kJ(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.O4[p.nZ(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Qx[p.x6(9)]
t=D.i.a_(u,1)&15
r=D.i.a_(u,5)&2047
if(t===12){p.kJ(5)
u=B.ti[p.nZ(4)]
s=D.i.a_(u,1)
r=D.i.a_(u,4)&4095
p.oV(d,e,f,r)
f+=r
p.kJ(4-(s&7))}else if(t===15)throw C.t(A.cs("TIFFFaxDecoder2"))
else{p.oV(d,e,f,r)
f+=r
p.kJ(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.NX[p.nZ(2)]
r=u>>>5&2047
p.oV(d,e,f,r)
f+=r
p.kJ(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oV(d,e,f,r)
f+=r
p.kJ(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bi4(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b9(x+7,8)
v=C.cb(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.aiG()!==1)throw C.t(A.cs("TIFFFaxDecoder3"))
e.Y1(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.aiG()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.aer(q,p,v)
n=v[0]
m=v[1]
l=B.ST[e.nZ(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oV(d,u,r,m-r)}e.kJ(7-j)
r=m
q=r}else if(k===1){e.kJ(7-j)
i=o+1
h=i+1
if(p){r+=e.NN()
e.f[o]=r
g=e.NM()
e.oV(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.NM()
e.oV(d,u,r,g)
r+=g
e.f[o]=r
r+=e.NN()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oV(d,u,r,f-r)
e.kJ(7-j)}else throw C.t(A.cs("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Y1(d,u,a1)
u+=w}},
bi9(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b9(x+7,8)
v=C.cb(2,null,!1,y.s)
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
a2.aer(p,o,v)
m=v[0]
l=v[1]
k=B.ST[a2.nZ(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oV(a3,t,q,l-q)}a2.kJ(7-i)
q=l
p=q}else if(j===1){a2.kJ(7-i)
h=n+1
g=h+1
if(o){q+=a2.NN()
r[n]=q
f=a2.NM()
a2.oV(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.NM()
a2.oV(a3,t,q,f)
q+=f
r[n]=q
q+=a2.NN()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oV(a3,t,q,e-q)
a2.kJ(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nZ(3)!==7)throw C.t(A.cs("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nZ(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nZ(1)===0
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
a2.oV(a3,t,q,1);++q
n=h}}}else throw C.t(A.cs("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
NN(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.x6(10)
u=B.T9[v]
t=D.i.a_(u,1)&15
if(t===12){u=B.ti[(v<<2&12|r.nZ(2))>>>0]
s=D.i.a_(u,1)
x+=D.i.a_(u,4)&4095
r.kJ(4-(s&7))}else if(t===0)throw C.t(A.cs("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cs("TIFFFaxDecoder1"))
else{x+=D.i.a_(u,5)&2047
r.kJ(10-t)
if((u&1)===0)w=!1}}return x},
NM(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.O4[r.nZ(4)]
u=v>>>5&2047
if(u===100){v=B.Qx[r.x6(9)]
t=D.i.a_(v,1)&15
s=D.i.a_(v,5)
if(t===12){r.kJ(5)
v=B.ti[r.nZ(4)]
s=D.i.a_(v,1)
x+=D.i.a_(v,4)&4095
r.kJ(4-(s&7))}else if(t===15)throw C.t(A.cs("TIFFFaxDecoder2"))
else{x+=s&2047
r.kJ(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.NX[r.nZ(2)]
x+=v>>>5&2047
r.kJ(2-(v>>>1&15))}else{x+=u
r.kJ(4-(v>>>1&15))}w=!0}}return x},
aiG(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.x6(12)!==1)throw C.t(A.cs("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.x6(x)!==0)throw C.t(A.cs(u))
if(x<4)if(v.x6(8)!==0)throw C.t(A.cs(u))
for(;w=v.x6(8),w!==1;)if(w!==0)throw C.t(A.cs(u))}if(v.at===0)return 1
else return v.nZ(1)},
aer(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oV(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.a_(s,3),p=s&7
if(p>0){x=D.i.eI(1,7-p)
w=J.L(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.a_(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.c5(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.a_(s,3)
v=J.L(d.a,d.d+q)
t=D.i.eI(1,7-(s&7))
J.c5(d.a,d.d+q,(v|t)>>>0);++s}},
x6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.lb[J.L(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.lb[J.L(u,x+j)&255]
else{t=B.lb[J.L(u,x+j)&255]
j=k.r
s=B.lb[J.L(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cs("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eI(r&B.nl[q],p)
l=D.i.fY(t&B.Ab[n],8-n)
if(o!==0){l=D.i.eI(l,o)|D.i.fY(s&B.Ab[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nZ(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.lb[J.L(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.lb[J.L(m.a,m.d+(v+1))&255]}}else throw C.t(A.cs("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fY(s&B.nl[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eI(s&B.nl[r],-p)|D.i.fY(t&B.Ab[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kJ(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.ayc.prototype={
aKT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cB(d,g,0),e=d.az()
for(x=h.a,w=0;w<e;++w){v=d.az()
u=d.az()
t=B.Rf[u]
s=B.jw[u]
r=d.ae()
if(r*s>4)q=d.ae()
else{q=d.d
d.d=q+4}p=new A.ayb(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.os(0)
o=o==null?g:o.I(0)
h.b=o==null?0:o}else if(v===257){o=p.os(0)
o=o==null?g:o.I(0)
h.c=o==null?0:o}else if(v===262){n=p.os(0)
m=n==null?g:n.I(0)
if(m==null)m=17
if(m<17)h.d=B.bcB[m]
else h.d=B.D8}else if(v===259){o=p.os(0)
o=o==null?g:o.I(0)
h.e=o==null?0:o}else if(v===258){o=p.os(0)
o=o==null?g:o.I(0)
h.f=o==null?0:o}else if(v===277){o=p.os(0)
o=o==null?g:o.I(0)
h.r=o==null?0:o}else if(v===317){o=p.os(0)
o=o==null?g:o.I(0)
h.z=o==null?0:o}else if(v===339){o=p.os(0)
n=o==null?g:o.I(0)
h.w=B.bdF[n==null?0:n]}else if(v===320){n=p.os(0)
if(n!=null){o=J.d2G(D.W.gal(n.rQ()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.D9)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.J(o)
o[w]=j>>>8}}if(h.d===B.D7)h.y=!0
if(x.aF(0,324)){h.ax=h.Dh(322)
h.ay=h.Dh(323)
h.ch=h.Pl(324)
h.CW=h.Pl(325)}else{h.ax=h.Pk(322,h.b)
if(!x.aF(0,278))h.ay=h.Pk(323,h.c)
else{i=h.Dh(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Pl(273)
h.CW=h.Pl(279)}o=h.b
l=h.ax
h.cx=D.i.fW(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fW(l+o-1,o)
h.dx=h.Pk(266,1)
h.dy=h.Dh(292)
h.fr=h.Dh(293)
h.Dh(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.D6
else if(x===4&&h.r===1)h.x=B.c24
else if(D.i.aj(x,8)===0){x=h.r
if(x===1)h.x=B.c25
else if(x===2)h.x=B.c26
else h.x=B.vt}break
case 2:if(D.i.aj(h.f,8)===0){x=h.r
if(x===3)h.x=B.a8t
else if(x===4)h.x=B.c28
else h.x=B.vt}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c27
break
case 4:if(h.f===1&&h.r===1)h.x=B.D6
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a8t
else{if(x.aF(0,530)){n=x.h(0,530).os(0)
h.Q=n.I(0)
x=h.as=n.iR(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.vt
else if(h.f===8&&h.r===3)h.x=B.c29}break
default:if(D.i.aj(h.f,8)===0)h.x=B.vt
break}},
h6(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.ot,a0=e===B.bY
e=g.f
if(e===1)x=B.f_
else if(e===2)x=B.fn
else{if(e===4)e=B.fo
else if(d&&e===16)e=B.hs
else if(d&&e===32)e=B.i8
else if(d&&e===64)e=B.jd
else if(a0&&e===8)e=B.je
else if(a0&&e===16)e=B.jf
else if(a0&&e===32)e=B.jg
else if(e===16)e=B.cW
else e=e===32?B.i9:B.aL
x=e}w=g.go!=null&&g.d===B.D9
v=w?3:g.r
e=g.b
u=A.iA(f,f,x,0,B.bU,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geN()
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
e.oB(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aQj(a2,u,h,j);++h;++i}++j}return u},
aQj(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.D6){a8.aQ3(b0,b1,b2,b3)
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
else if(u===5){w=A.dg(new Uint8Array(p),!1,a9,0)
v=A.cOE()
try{J.d2K(v,A.cB(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.L(u.a,u.d+l)
j=w
i=a8.r
i=J.L(j.a,j.d+(l-i))
J.c5(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dg(new Uint8Array(p),!1,a9,0)
a8.acB(b0,p,w.a)}else if(u===32946)w=A.dg(B.j1.AK(b0.G1(0,0,x)),!1,a9,0)
else if(u===8)w=A.dg(B.j1.AK(b0.G1(0,0,x)),!1,a9,0)
else if(u===6){a8.b03(new A.R3().h6(0,y.D.a(b0.G1(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cs("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.ot){u=a8.f
if(u===32){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
d=$.Gk()[0]}else if(u===64)d=w.UE()
else if(u===16){u=w.az()
r=$.iy
d=(r!=null?r:A.jk())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lW(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
d=$.qO()[0]}else{u=w
d=J.L(u.a,u.d++)}else if(r===16)if(u===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
d=$.qN()[0]}else d=w.az()
else if(r===32)if(u===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
d=$.mh()[0]}else d=w.ae()
else d=0
if(a8.d===B.D7){u=b1.a
a0=u==null?a9:u.gcg()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lW(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.qO()[0]}else{u=w
a1=J.L(u.a,u.d++)}if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.qO()[0]}else{u=w
a2=J.L(u.a,u.d++)}}else if(u===16){if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.qN()[0]}else a1=w.az()
if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.qN()[0]}else a2=w.az()}else if(u===32){if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.mh()[0]}else a1=w.ae()
if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.mh()[0]}else a2=w.ae()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.f4(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.ot){u=a8.f
if(u===32){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
u=$.Gk()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.UE()
else if(u===16){u=w.az()
r=$.iy
a3=(r!=null?r:A.jk())[u]
u=w.az()
r=$.iy
a4=(r!=null?r:A.jk())[u]
u=w.az()
r=$.iy
a5=(r!=null?r:A.jk())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.f4(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.qO()[0]}else{u=w
a3=J.L(u.a,u.d++)}if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.qO()[0]}else{u=w
a4=J.L(u.a,u.d++)}if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.qO()[0]}else{u=w
a5=J.L(u.a,u.d++)}}else if(r===16){if(u===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.qN()[0]}else a3=w.az()
if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.qN()[0]}else a4=w.az()
if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.qN()[0]}else a5=w.az()}else if(r===32){if(u===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.mh()[0]}else a3=w.ae()
if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.mh()[0]}else a4=w.ae()
if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.mh()[0]}else a5=w.ae()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.f4(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.ot){u=a8.f
if(u===32){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
u=$.Gk()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]
r[0]=w.ae()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.UE()
else if(u===16){u=w.az()
r=$.iy
a3=(r!=null?r:A.jk())[u]
u=w.az()
r=$.iy
a4=(r!=null?r:A.jk())[u]
u=w.az()
r=$.iy
a5=(r!=null?r:A.jk())[u]
u=w.az()
r=$.iy
a6=(r!=null?r:A.jk())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k6(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.qO()[0]}else{u=w
a3=J.L(u.a,u.d++)}if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.qO()[0]}else{u=w
a4=J.L(u.a,u.d++)}if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.qO()[0]}else{u=w
a5=J.L(u.a,u.d++)}if(a8.w===B.bY){u=w
u=J.L(u.a,u.d++)
r=$.pq()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.qO()[0]}else{u=w
a6=J.L(u.a,u.d++)}}else if(r===16){if(u===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.qN()[0]}else a3=w.az()
if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.qN()[0]}else a4=w.az()
if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.qN()[0]}else a5=w.az()
if(a8.w===B.bY){u=w.az()
r=$.pp()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.qN()[0]}else a6=w.az()}else if(r===32){if(u===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.mh()[0]}else a3=w.ae()
if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.mh()[0]}else a4=w.ae()
if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.mh()[0]}else a5=w.ae()
if(a8.w===B.bY){u=w.ae()
r=$.ir()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.mh()[0]}else a6=w.ae()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a8u){a7=A.cVN(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcg()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k6(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cs("Unsupported bitsPerSample: "+u))},
b03(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dZ(v,x,null)
if(u==null)u=new A.fw()
e.uD(v+f,w,u)}},
aQ3(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.aj(a2,8)===0?D.i.b9(a2,8)*u:(D.i.b9(a2,8)+1)*u
x=A.dg(new Uint8Array(a2*u),!1,a1,0)
a0.acB(a3,q,x.a)}else if(r===5){x=A.dg(new Uint8Array(a2*u),!1,a1,0)
A.cOE().apO(0,A.cB(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.L(a2.a,a2.d+n)
r=x
m=a0.r
m=J.L(r.a,r.d+(n-m))
J.c5(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dg(new Uint8Array(a2*u),!1,a1,0)
try{A.cFo(a0.dx,a0.ax,a0.ay).bi3(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dg(new Uint8Array(a2*u),!1,a1,0)
try{A.cFo(a0.dx,a0.ax,a0.ay).bi4(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dg(new Uint8Array(a2*u),!1,a1,0)
try{A.cFo(a0.dx,a0.ax,a0.ay).bi9(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dg(B.j1.AK(a3.G1(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dg(B.j1.AK(a3.G1(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cs("Unsupported Compression Type: "+r))
k=new A.bsR(x)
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
a2=k.iO(1)
u=a4.a
if(a2===0){if(u!=null)u.f4(e,g,i,0,0)}else if(u!=null)u.f4(e,g,h,0,0)}k.c=0}},
acB(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e5(f),w=0,v=0;v<e;){u=w+1
t=J.L(d.a,d.d+w)
s=$.pq()
s.$flags&2&&C.J(s)
s[0]=t
r=$.qO()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.L(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.L(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Pk(d,e){var x=this.a
if(!x.aF(0,d))return e
x=x.h(0,d).os(0)
x=x==null?null:x.I(0)
return x==null?0:x},
Dh(d){return this.Pk(d,0)},
Pl(d){var x,w=this.a
if(!w.aF(0,d))return null
x=w.h(0,d)
w=x.os(0)
w.toString
return C.Al(x.c,w.gw3(w),!0,y.p)}}
A.Mh.prototype={
L(){return"TiffFormat."+this.b}}
A.lt.prototype={
L(){return"TiffPhotometricType."+this.b}}
A.tU.prototype={
L(){return"TiffImageType."+this.b}}
A.bsU.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.baD.prototype={
apO(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bP(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cs("Invalid LZW Data"))
r.agh()
r.d=r.c=0
v=r.YT()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.agh()
v=r.YT()
r.as=0
if(v===257)break
J.c5(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aeJ(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.c5(r.r,r.w++,w[s])
r.aa3(u,w[r.as-1])}else{r.aeJ(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.c5(r.r,r.w++,w[s])
J.c5(r.r,r.w++,w[r.as-1])
r.aa3(u,w[r.as-1])}u=v}v=r.YT()}},
aa3(d,e){var x,w=this,v=w.y
v===$&&C.a()
x=w.Q
x.toString
v.$flags&2&&C.J(v)
v[x]=e
v=w.z
v===$&&C.a()
v.$flags&2&&C.J(v)
v[x]=d
x=w.Q=x+1
if(x===511)w.a=10
else if(x===1023)w.a=11
else if(x===2047)w.a=12},
aeJ(d){var x,w,v,u,t,s,r=this
r.as=0
x=r.x
r.as=1
w=r.y
w===$&&C.a()
v=w[d]
x.$flags&2&&C.J(x)
x[0]=v
v=r.z
v===$&&C.a()
u=v[d]
for(t=1;u!==4098;t=s){s=t+1
r.as=s
x[t]=w[u]
u=v[u]}},
YT(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fY(t.c,s)&B.aW5[w-9]},
agh(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cu.iu(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.J(x)
x[w]=w}v.a=9
v.Q=258}}
A.bsS.prototype={
km(d){var x=this,w=A.dg(d,!1,null,0)
x.c=w
w=x.a_K(w)
x.a=w
if(w!=null)x.b=A.cCW(A.dg(d,!1,null,0))
return x.a},
jC(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.h6(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lx(d,e,f){var x=this,w=A.dg(e,!1,null,0)
x.c=w
w=x.a_K(w)
x.a=w
if(w==null)return null
return x.jC(0)},
a_K(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bsU(n),l=d.az()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.az()
m.d=v
if(v!==42)return o
u=d.ae()
t=A.cB(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.ayc(C.M(v,s),B.D8,B.a8s,B.c2a)
r.aKT(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ae()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bu9.prototype={
JR(){var x,w=this.a,v=w.qI()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qI()!==2752925)return!1
x=this.b
x.a=w.az()
x.b=w.az()
return!0},
nt(d){var x,w,v,u=this,t=null
if(!u.aU2())return t
x=u.b
w=x.a
u.d=A.iA(t,t,B.aL,0,B.bU,x.b,t,0,4,t,B.aL,w,!1)
u.b_j()
if(!u.b4m())return t
x=x.w
if(x.length!==0){v=A.dg(new C.cd(x),!1,t,0)
x=u.d
x.toString
x.e=A.cCW(v)}return u.d},
aU2(){var x,w,v,u,t=this
if(!t.JR())return!1
t.fr=A.dga()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.ayS(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cSd(x.iD(u))
t.c=u
x.d+=v.d
u.fI(1)
t.c.fI(1)
t.b4v(t.x,t.fr)
t.b4l()
if(!t.b4r(x))return!1
t.b4t()
t.c.fI(1)
t.b4s()
return!0},
b4v(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fI(1)!==0
d.a=t
if(t){d.b=u.c.fI(1)!==0
if(u.c.fI(1)!==0){d.c=u.c.fI(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fI(1)!==0){w=u.c
v=w.fI(7)
w=w.fI(1)===1?-v:v}else w=0
t.$flags&2&&C.J(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fI(1)!==0){w=u.c
v=w.fI(6)
w=w.fI(1)===1?-v:v}else w=0
t.$flags&2&&C.J(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fI(1)!==0?u.c.fI(8):255
t.$flags&2&&C.J(t)
t[x]=w}}else d.b=!1
return!0},
b4l(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fI(1)!==0
t.b=u.c.fI(6)
t.c=u.c.fI(3)
s=u.c.fI(1)!==0
t.d=s
if(s)if(u.c.fI(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fI(1)!==0){w=u.c
v=w.fI(6)
w=w.fI(1)===1?-v:v
s.$flags&2&&C.J(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fI(1)!==0){w=u.c
v=w.fI(6)
w=w.fI(1)===1?-v:v
s.$flags&2&&C.J(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bW=s
return!0},
b4r(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ek(1,p.fI(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.MY(3,v)
s=w+((J.L(t.a,t.d)|J.L(t.a,t.d+1)<<8|J.L(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a6U(d.zx(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cSd(d.zx(q-w,d.d-d.b+w))
return w<q},
b4t(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fI(7)
w=i.c.fI(1)!==0?i.c.Gj(4):0
v=i.c.fI(1)!==0?i.c.Gj(4):0
u=i.c.fI(1)!==0?i.c.Gj(4):0
t=i.c.fI(1)!==0?i.c.Gj(4):0
s=i.c.fI(1)!==0?i.c.Gj(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.zU[j]
k.$flags&2&&C.J(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.zW[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.zU[k]
j.$flags&2&&C.J(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.zW[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.zU[j]
k.$flags&2&&C.J(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.zW[j]}},
b4s(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.i_(B.bjV[x][w][v][u])!==0?r.c.fI(8):B.aVw[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.J(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fI(1)!==0
r.fx=t
if(t)r.fy=r.c.fI(8)},
b5p(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bW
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
if(r>0){n=r>4?D.i.a_(o,2):D.i.a_(o,1)
m=9-r
if(n>m)n=m}else n=o
if(n<1)n=1
p.b=n
p.a=2*o+n
if(o>=40)r=2
else r=o>=15?1:0
p.d=r}else p.a=0
p.c=q!==0}}}},
b_j(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.af=j
x=J.kp(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.Mv(),new A.Mv()],j)
m.D=x
j=m.at
j.toString
x=J.kp(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.ayT(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bW
t.toString
s=B.z8[t]
r=s*u
q=(s/2|0)*j
m.p1=A.dg(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.dg(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.dg(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.dg(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.dg(new Uint8Array(p),!1,l,0)
m.ry=A.dg(new Uint8Array(p),!1,l,0)
k=m.bW
k.toString
o=B.z8[k]
if(k===2)m.ch=m.ay=0
else{k=m.y
k===$&&C.a()
k=D.i.b9(k-o,16)
m.ay=k
j=m.Q
j.toString
j=D.i.b9(j-o,16)
m.ch=j
if(k<0)m.ay=0
if(j<0)m.ch=0}k=m.as
k.toString
k=D.i.b9(k+15+o,16)
m.cx=k
j=m.z
j===$&&C.a()
j=D.i.b9(j+15+o,16)
m.CW=j
u=m.at
u.toString
if(j>u)m.CW=u
j=m.ax
j.toString
if(k>j)m.cx=j
n=u+1
x=J.kp(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.ayQ()
m.k3=x
k=m.at
k.toString
x=J.kp(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.ayR(j,new Uint8Array(16))}m.bB=x
k=m.at
k.toString
m.k4=C.cb(k,l,!1,y.B)
m.b5p()
A.dfC()
m.e=new A.bua()
return!0},
b4m(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
t=j.bB
t===$&&C.a()
p=t[u]
if(w.b){u=j.c
u===$&&C.a()
u=u.i_(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.i_(o.a[1]):2+t.i_(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.i_(t)!==0}else n=!1
j.b4q()
if(!n)n=j.b4u(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bW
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
D.W.iu(x,0,4,0)
j.y1=0
j.b6y()
u=j.bW
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aT1(k))return!1
u=++j.y2}return!0},
b6y(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.dg(a5,!1,a3,40)
w=A.dg(a2.ok,!1,a3,584)
v=A.dg(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bB
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.qB(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qB(q,4,w,t)
v.qB(q,4,v,t)}}else{for(r=0;r<16;++r)J.c5(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.c5(w.a,w.d+t,129)
J.c5(v.a,v.d+t,129)}if(a5){J.c5(v.a,v.d+-33,129)
J.c5(w.a,w.d+-33,129)
J.c5(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.ys(-32,16,p.a)
w.ys(-32,8,p.b)
v.ys(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.wv(t,q,q+21,127)
q=w.a
t=w.d+-33
J.wv(q,t,t+9,127)
t=v.a
q=v.d+-33
J.wv(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cB(x,a3,-16)
l=m.LK()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.wv(q,k,k+4,t)}else m.ys(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.J(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.UZ[i])
B.bfH[t[i]].$1(h)
n.toString
q=i*16
a2.ad6(n,new A.n3(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cSg(u,a4,s.c[0])
t.toString
B.blP[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.UZ[i])
n.toString
t=i*16
a2.ad6(n,new A.n3(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cSg(u,a4,s.d)
q.toString
B.R7[q].$1(w)
B.R7[q].$1(v)
q=Math.min(384,384)
g=new A.n3(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.ut(g,w)
k.ut(A.cB(g,a3,16),A.cB(w,a3,4))
f=A.cB(g,a3,32)
e=A.cB(w,a3,128)
k.ut(f,e)
k.ut(A.cB(f,a3,16),A.cB(e,a3,4))}else{k===$&&C.a()
k.avA(g,w)}}d=new A.n3(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.ut(d,v)
q.ut(A.cB(d,a3,16),A.cB(v,a3,4))
t=A.cB(d,a3,32)
k=A.cB(v,a3,128)
q.ut(t,k)
q.ut(A.cB(t,a3,16),A.cB(k,a3,4))}else{q===$&&C.a()
q.avA(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.W.dX(p.a,0,16,x.hc(),480)
D.W.dX(p.b,0,8,w.hc(),224)
D.W.dX(p.c,0,8,v.hc(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.qB(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.qB(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.qB(a1+r*t,8,v,k)}++u}},
ad6(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bsY(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.L(e.a,e.d)+4
v=D.i.ki(D.i.a_(J.L(e.a,e.d+4)*35468,16),32)
u=D.i.ki(D.i.a_(J.L(e.a,e.d+4)*85627,16),32)
t=D.i.ki(D.i.a_(J.L(e.a,e.d+1)*35468,16),32)
s=D.i.ki(D.i.a_(J.L(e.a,e.d+1)*85627,16),32)
A.buc(f,0,w+u,s,t)
A.buc(f,1,w+v,s,t)
A.buc(f,2,w-v,s,t)
A.buc(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.LO(e,f)
break
default:break}},
aRm(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cB(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bW===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a8j(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aDr(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a8k(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aDs(w,k,u)}}else{t=m.R8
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
x.CX(w,1,k,16,s,v,p)
t.toString
x.CX(r,1,t,8,s,v,p)
x.CX(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bl0(w,k,u,v,p)
t.toString
o=A.cB(r,l,4)
n=A.cB(q,l,4)
x.CV(o,1,t,8,u,v,p)
x.CV(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.CX(w,k,1,16,s,v,p)
t.toString
x.CX(r,t,1,8,s,v,p)
x.CX(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.btg(w,k,u,v,p)
t.toString
x=4*t
o=A.cB(r,l,x)
n=A.cB(q,l,x)
j.CV(o,t,1,8,u,v,p)
j.CV(n,t,1,8,u,v,p)}}},
aSO(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aRm(x,w.y2);++x}},
aT1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bW
e.toString
x=B.z8[e]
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
if(d)g.aSO()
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
if(g.af!=null&&o<n){m=g.xr=g.aQm(o,n-o)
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
j*=D.i.a_(k,1)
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
g.b5D(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.qB(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.qB(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.qB(s,v,q,8*m)}return!0},
b5D(d,e,f,g){if(f<=0||g<=0)return!1
this.aS9(e,f,g)
this.aS8(e,f,g)
return!0},
XD(d){var x
if((d&-4194304)>>>0===0)x=D.i.a_(d,14)
else x=d<0?0:255
return x},
Qs(d,e,f,g){var x=19077*d
g.m(0,0,this.XD(x+26149*f+-3644112))
g.m(0,1,this.XD(x-6419*e-13320*f+2229552))
g.m(0,2,this.XD(x+33050*e+-4527440))},
Qb(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bum(),a0=b3-1,a1=D.i.a_(a0,1),a2=d.$2(J.L(a7.a,a7.d),J.L(a8.a,a8.d)),a3=d.$2(J.L(a9.a,a9.d),J.L(b0.a,b0.d)),a4=D.i.a_(3*a2+a3+131074,2)
f.Qs(J.L(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.a_(3*a3+a2+131074,2)
w=J.L(a6.a,a6.d)
b2.toString
f.Qs(w,a4&255,a4>>>16,b2)
b2.m(0,3,255)}for(v=1;v<=a1;++v,a3=t,a2=u){u=d.$2(J.L(a7.a,a7.d+v),J.L(a8.a,a8.d+v))
t=d.$2(J.L(a9.a,a9.d+v),J.L(b0.a,b0.d+v))
s=a2+u+a3+t+524296
r=D.i.a_(s+2*(u+a3),3)
q=D.i.a_(s+2*(a2+t),3)
a4=D.i.a_(r+a2,1)
p=D.i.a_(q+u,1)
w=2*v
o=w-1
n=J.L(a5.a,a5.d+o)
m=a4&255
l=a4>>>16
k=o*4
j=A.cB(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.a_(i,14)
else h=i<0?0:255
J.c5(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.a_(l,14)
else h=l<0?0:255
J.c5(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.a_(n,14)
else h=n<0?0:255
J.c5(j.a,j.d+2,h)
J.c5(j.a,j.d+3,255)
n=J.L(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cB(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.a_(g,14)
else h=g<0?0:255
J.c5(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.a_(l,14)
else h=l<0?0:255
J.c5(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.a_(n,14)
else h=n<0?0:255
J.c5(i.a,i.d+2,h)
J.c5(i.a,i.d+3,255)
if(x){a4=D.i.a_(q+a3,1)
p=D.i.a_(r+t,1)
o=J.L(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cB(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.a_(l,14)
else h=l<0?0:255
J.c5(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.a_(m,14)
else h=m<0?0:255
J.c5(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.a_(o,14)
else h=o<0?0:255
J.c5(k.a,k.d+2,h)
J.c5(k.a,k.d+3,255)
w=J.L(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cB(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.a_(m,14)
else h=m<0?0:255
J.c5(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.a_(n,14)
else h=n<0?0:255
J.c5(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.a_(w,14)
else h=w<0?0:255
J.c5(j.a,j.d+2,h)
J.c5(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.a_(3*a2+a3+131074,2)
w=J.L(a5.a,a5.d+a0)
o=a0*4
n=A.cB(b1,e,o)
f.Qs(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.a_(3*a3+a2+131074,2)
a0=J.L(a6.a,a6.d+a0)
b2.toString
o=A.cB(b2,e,o)
f.Qs(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aS8(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cB(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.L(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dZ(s,u,null);(q==null?new A.fw():q).saM(0,r)}x.d=x.d+o.a}},
aS9(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dg(J.e1(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cB(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cB(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cB(h,k,0)
u=d+f
t=D.i.a_(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cB(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cB(j,k,0)
if(d===0){l.Qb(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Qb(j,x,r,q,w,v,A.cB(i,k,-s),i,e)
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
l.Qb(A.cB(x,k,-n),x,r,q,w,v,A.cB(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.ys(0,e,x)
l.rx.ys(0,t,w)
l.ry.ys(0,t,v);--p}else if((u&1)===0)l.Qb(x,k,w,v,w,v,A.cB(i,k,s),k,e)
return p},
aQm(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.aq=new Uint8Array(n)
x=o.af
w=new A.bv3(x,m,l)
v=x.cv()
u=w.d=v&3
w.e=D.i.a_(v,2)&3
w.f=D.i.a_(v,4)&3
w.r=D.i.a_(v,6)&3
if(w.ge2())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.aza(B.oy,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.ayO(x,s)
s=r.d=J.e1(D.cu.gal(s),0,null)
q=x.cv()
s.$flags&2&&C.J(s)
s[0]=q
q=x.cv()
s.$flags&2&&C.J(s)
s[1]=q
q=x.cv()
s.$flags&2&&C.J(s)
s[2]=q
q=x.cv()
s.$flags&2&&C.J(s)
s[3]=q
q=x.cv()
s.$flags&2&&C.J(s)
s[4]=q
q=x.cv()
s.$flags&2&&C.J(s)
s[5]=q
q=x.cv()
s.$flags&2&&C.J(s)
s[6]=q
x=x.cv()
s.$flags&2&&C.J(s)
s[7]=x
u=new A.aoP(r,t,n,u)
u.db=m
w.x=u
u.Hi(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a99&&n.b_O()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.aj(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pr(D.W.gal(x),0,null)}else{w.y=!1
w.x.aaf()}}else w.r=1
o.a9=w}n=o.a9
n===$&&C.a()
if(!n.w){x=o.aq
x===$&&C.a()
if(!n.JQ(0,d,e,x))return null}n=o.aq
n===$&&C.a()
return A.dg(n,!1,null,d*m)},
b4u(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bB
a3===$&&C.a()
w=a3[a1.y1]
v=A.dg(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bok(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dg(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.YQ(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.bbl(t,v)
else{q=D.i.a_(J.L(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.c5(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.YQ(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.ik(a4.a,a3)
l=D.i.ik(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.YQ(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.L(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.ek(h,4*a0))>>>0
e=(e|D.i.ek(m<<4>>>0,a0))>>>0
f=(f|D.i.ek(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
bbl(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
u=D.i.a_(v+s,3)
J.c5(e.a,e.d+p,u)
u=D.i.a_(q+r,3)
J.c5(e.a,e.d+(p+16),u)
u=D.i.a_(v-s,3)
J.c5(e.a,e.d+(p+32),u)
u=D.i.a_(q-r,3)
J.c5(e.a,e.d+(p+48),u)
p+=64}},
aU7(d,e){var x,w,v,u,t,s
if(d.i_(e[3])===0)x=d.i_(e[4])===0?2:3+d.i_(e[5])
else if(d.i_(e[6])===0)x=d.i_(e[7])===0?5+d.i_(159):7+2*d.i_(165)+d.i_(145)
else{w=d.i_(e[8])
v=2*w+d.i_(e[9+w])
u=B.b5N[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.i_(u[s])
x+=3+D.i.ek(8,v)}return x},
YQ(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.i_(p[0])===0)return h
for(;d.i_(p[1])===0;){++h
p=e[B.TK[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.TK[x]].a
if(d.i_(p[2])===0){p=w[1]
v=1}else{v=this.aU7(d,p)
p=w[2]}u=B.beq[h]
t=d.b
t===$&&C.a()
s=d.aaC(D.i.a_(t,1))
t=d.b
r=B.T1[t]
d.b=B.SY[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.c5(i.a,i.d+u,t*q)}return 16},
b4q(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bB
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.i_(145)===0
x.b=n
if(!n){if(o.c.i_(156)!==0)w=o.c.i_(128)!==0?1:3
else w=o.c.i_(163)!==0?2:0
n=x.c
n.$flags&2&&C.J(n)
n[0]=w
l.toString
D.W.iu(l,m,m+4,w)
D.W.iu(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.beC[l[j]][w]
q=B.RL[o.c.i_(r[0])]
for(;q>0;)q=B.RL[2*q+o.c.i_(r[q])]
w=-q
l.$flags&2&&C.J(l)
l[j]=w}p=u+4
l.toString
D.W.dX(v,u,p,l,m)
n&2&&C.J(k)
k[t]=w}}if(o.c.i_(142)===0)n=0
else if(o.c.i_(114)===0)n=2
else n=o.c.i_(183)!==0?1:3
x.d=n}}
A.a6U.prototype={
fI(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eI(this.i_(128),w))>>>0
return x},
Gj(d){var x=this.fI(d)
return this.fI(1)===1?-x:x},
i_(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.aaC(D.i.a_(v*d,8))
if(w.b<=126)w.b94()
return x},
aaC(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.cv()
r=s.c
r===$&&C.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.cv()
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
if(D.i.nf(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eI(w,t)
return 1}else{s.b=d
return 0}},
b94(){var x,w=this,v=w.b
v===$&&C.a()
x=B.T1[v]
w.b=B.SY[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bua.prototype={
a8k(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.ahj(w,e,f))this.NV(w,e)}},
a8j(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.ahj(w,1,f))this.NV(w,1)}},
aDs(d,e,f){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a8k(v,e,f)}},
aDr(d,e,f){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a8j(w,e,f)}},
btg(d,e,f,g,h){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.CV(v,e,1,16,f,g,h)}},
bl0(d,e,f,g,h){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.CV(w,1,e,16,f,g,h)}},
CX(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cB(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.ahk(h,e,a0,a1))if(this.afS(h,e,a2))this.NV(h,e)
else{s=J.L(h.a,h.d+x)
r=J.L(h.a,h.d+w)
q=J.L(h.a,h.d+v)
p=J.L(h.a,h.d)
o=J.L(h.a,h.d+e)
n=J.L(h.a,h.d+u)
m=$.cB_()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.a_(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.a_(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.a_(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qM()[255+s+i]
J.c5(h.a,h.d+x,m)
m=$.qM()[255+r+j]
J.c5(h.a,h.d+w,m)
m=$.qM()[255+q+k]
J.c5(h.a,h.d+v,m)
m=$.qM()[255+p-k]
J.c5(h.a,h.d,m)
m=$.qM()[255+o-j]
J.c5(h.a,h.d+e,m)
m=$.qM()[255+n-i]
J.c5(h.a,h.d+u,m)}h.d+=f}},
CV(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cB(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.ahk(k,e,h,i))if(this.afS(k,e,j))this.NV(k,e)
else{u=J.L(k.a,k.d+x)
t=J.L(k.a,k.d+w)
s=J.L(k.a,k.d)
r=J.L(k.a,k.d+e)
q=3*(s-t)
p=$.cB0()
o=D.i.a_(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.a_(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.a_(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qM()[255+u+l]
J.c5(k.a,k.d+x,o)
o=$.qM()[255+t+m]
J.c5(k.a,k.d+w,o)
o=$.qM()[255+s-n]
J.c5(k.a,k.d,o)
o=$.qM()[255+r-l]
J.c5(k.a,k.d+e,o)}k.d+=f}},
NV(d,e){var x=J.L(d.a,d.d+-2*e),w=-e,v=J.L(d.a,d.d+w),u=J.L(d.a,d.d),t=J.L(d.a,d.d+e),s=3*(u-v)+$.cB_()[1020+x-t],r=$.cB0(),q=r[112+D.i.ki(D.i.a_(s+4,3),32)],p=r[112+D.i.ki(D.i.a_(s+3,3),32)]
d.m(0,w,$.qM()[255+v+p])
d.m(0,0,$.qM()[255+u-q])},
afS(d,e,f){var x=J.L(d.a,d.d+-2*e),w=J.L(d.a,d.d+-e),v=J.L(d.a,d.d),u=J.L(d.a,d.d+e),t=$.aT_()
return t[255+x-w]>f||t[255+u-v]>f},
ahj(d,e,f){var x=J.L(d.a,d.d+-2*e),w=J.L(d.a,d.d+-e),v=J.L(d.a,d.d),u=J.L(d.a,d.d+e)
return 2*$.aT_()[255+w-v]+$.cAZ()[255+x-u]<=f},
ahk(d,e,f,g){var x=J.L(d.a,d.d+-4*e),w=J.L(d.a,d.d+-3*e),v=J.L(d.a,d.d+-2*e),u=J.L(d.a,d.d+-e),t=J.L(d.a,d.d),s=J.L(d.a,d.d+e),r=J.L(d.a,d.d+2*e),q=J.L(d.a,d.d+3*e),p=$.aT_(),o=255+v
if(2*p[255+u-t]+$.cAZ()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
ut(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
for(x=0,w=0,v=0;v<4;++v){u=x+8
t=J.L(d.a,d.d+x)+J.L(d.a,d.d+u)
s=J.L(d.a,d.d+x)-J.L(d.a,d.d+u)
u=x+4
r=D.i.a_(J.L(d.a,d.d+u)*35468,16)
q=x+12
p=D.i.a_(J.L(d.a,d.d+q)*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.a_(J.L(d.a,d.d+u)*85627,16)
q=D.i.a_(J.L(d.a,d.d+q)*35468,16)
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
r=D.i.a_(u*35468,16)
q=j[w+12]
p=D.i.a_(q*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.a_(u*85627,16)
q=D.i.a_(q*35468,16)
n=(u&2147483647)-((u&2147483648)>>>0)+((q&2147483647)-((q&2147483648)>>>0))
A.Fh(e,l,0,0,t+n)
A.Fh(e,l,1,0,s+o)
A.Fh(e,l,2,0,s-o)
A.Fh(e,l,3,0,t-n);++w
l+=32}},
bsY(d,e,f,g){this.ut(e,f)
if(g)this.ut(A.cB(e,null,16),A.cB(f,null,4))},
LO(d,e){var x,w,v=J.L(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.Fh(e,0,w,x,v)},
avA(d,e){var x=this,w=null
if(J.L(d.a,d.d)!==0)x.LO(d,e)
if(J.L(d.a,d.d+16)!==0)x.LO(A.cB(d,w,16),A.cB(e,w,4))
if(J.L(d.a,d.d+32)!==0)x.LO(A.cB(d,w,32),A.cB(e,w,128))
if(J.L(d.a,d.d+48)!==0)x.LO(A.cB(d,w,48),A.cB(e,w,132))}}
A.buf.prototype={}
A.buj.prototype={}
A.bul.prototype={}
A.a6T.prototype={}
A.buk.prototype={}
A.bub.prototype={}
A.Mv.prototype={}
A.ayQ.prototype={}
A.ayS.prototype={}
A.ayR.prototype={}
A.ayT.prototype={}
A.a6V.prototype={
JR(){var x,w=this.b
if(w.iO(8)!==47)return!1
x=this.c
x.f=B.vC
x.a=w.iO(14)+1
x.b=w.iO(14)+1
x.d=w.iO(1)!==0
if(w.iO(3)!==0)return!1
return!0},
nt(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.JR())return r
x=s.c
s.Hi(x.a,x.b,!0)
s.aaf()
w=x.a
s.d=A.iA(r,r,B.aL,0,B.bU,x.b,r,0,4,r,B.aL,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Y0(w,v,u,u,s.gb5t()))return r
x=x.w
if(x.length!==0){t=A.dg(new C.cd(x),!1,r,0)
x=s.d
x.toString
x.e=A.cCW(t)}return s.d},
aaf(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.e1(D.cu.gal(x),0,null)
w.cx=v
return!0},
b6q(d){var x,w,v,u=this,t=u.b,s=t.iO(2),r=u.ay,q=D.i.ek(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.ayP(B.a98)
u.ax.push(x)
r=B.bl7[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iO(3)+2
x.e=t
x.d=u.Hi(A.Fi(x.b,t),A.Fi(x.c,x.e),!1)
break
case 3:w=t.iO(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.Fi(x.b,v)
x.e=v
x.d=u.Hi(w,1,!1)
u.aSr(w,x)
break
case 2:break
default:throw C.t(A.cs("Invalid WebP transform type: "+s))}return!0},
Hi(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iO(1)!==0;){t=C.b([u,v],w)
if(!p.b6q(t))throw C.t(A.cs("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iO(1)!==0){s=x.iO(4)
if(!(s>=1&&s<=11))throw C.t(A.cs("Invalid Color Cache"))}else s=0
if(!p.b6e(u,v,s,f))throw C.t(A.cs("Invalid Huffman Codes"))
if(s>0){x=D.i.ek(1,s)
p.r=x
p.w=new A.bug(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.Fi(u,r)
p.x=r===0?4294967295:D.i.ek(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Y0(q,u,v,v,null))throw C.t(A.cs("Failed to decode image data."))
p.e=0
return q},
Y0(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fW(a1,a9),a3=D.i.aj(a1,a9),a4=a0.aej(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.HE(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.Ac()
r=a4.a
o=r[0].yB(u)
n=0
if(o<256){m=r[1].yB(u)
if(u.a>=32)u.Ac()
l=A.cY_(r[2].yB(u),o,m,r[3].yB(u))
a1&2&&C.J(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.aj(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fY(j*506832829>>>0,r)
k&2&&C.J(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Od(o-256)
g=r[4].yB(u)
if(u.a>=32)u.Ac()
f=a0.aii(a9,a0.Od(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.J(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.aj(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.HE(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fY(j*506832829>>>0,r)
k&2&&C.J(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fY(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.J(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.J(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.aj(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fY(j*506832829>>>0,q)
k&2&&C.J(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
b_O(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aSx(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.aao(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.dg(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.a_(J.L(t.a,t.d+s),8)
q.$flags&2&&C.J(q)
q[u+s]=x&255}r.f=d},
aQ_(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fW(n,d),l=D.i.aj(n,d),k=o.aej(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.HE(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.Ac()
x=k.a
v=x[0].yB(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.J(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.aj(m,16)===0)o.Yu(m)
l=0}}else if(v<280){u=o.Od(v-256)
t=x[4].yB(n)
if(n.a>=32)n.Ac()
s=o.aii(d,o.Od(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.J(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.aj(m,16)===0)o.Yu(m)}if(j<h&&(l&g)>>>0!==0){w=o.HE(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.Yu(m)
o.e=j
return!0},
Yu(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dg(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dg(t,!1,null,r*w)
u.ax[0].bfs(w,w+s,x,v)}u.f=d},
b5u(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.aao(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.k6(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
aao(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cu.dX(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bn3(q,p,x,w,x,o)}},
b6e(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iO(1)!==0){x=l.b.iO(3)+2
w=A.Fi(d,x)
v=A.Fi(e,x)
u=w*v
t=l.Hi(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.J(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kp(k,y.f)
for(p=0;p<k;++p)q[p]=A.d8g()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.bab[n]
if(n===0&&o)m+=D.i.ek(1,f)
if(!l.b6c(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b6c(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iO(1)!==0){x=y.t
w=C.b([0,0],x)
v=C.b([0,0],x)
u=C.b([0,0],x)
t=o.iO(1)+1
w[0]=o.iO(o.iO(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iO(8)
v[1]=1
u[1]=x}s=e.beI(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iO(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bdM[p]]=o.iO(3)
s=this.b6d(r,d,u)
if(s)s=e.aof(u,d)}return s},
b6d(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cNy()
if(!j.aof(d,19))return!1
x=this.b
if(x.iO(1)!==0){w=2+x.iO(2+2*x.iO(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.Ac()
r=j.yB(x)
if(r<16){q=u+1
v&2&&C.J(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aJJ[p]
n=B.aPo[p]
m=x.iO(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.J(f)
f[u]=l}}}}return!0},
Od(d){var x
if(d<4)return d+1
x=D.i.a_(d-2,1)
return D.i.ek(2+(d&1),x)+this.b.iO(x)+1},
aii(d,e){var x,w
if(e>120)return e-120
else{x=B.bay[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aSr(d,e){var x,w,v,u,t,s,r=D.i.ek(1,D.i.ik(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.e1(D.cu.gal(p),0,null)
w=J.e1(D.cu.gal(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.J(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.J(w)
w[u]=0}e.d=q
return!0},
HE(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.a_(h,f)+D.i.a_(g,f)]},
aej(d,e){var x=this,w=x.HE(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.aoP.prototype={
bkd(d){return this.aSx(d)}}
A.ayO.prototype={
auj(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fY(x[0],v)+((x[1]&B.Ac[v])>>>0)*(B.Ac[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fY(x[1],v-32)}return w},
iO(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.auj()
x=B.Ac[d]
w.a+=d
w.Ac()
return(v&x)>>>0}else throw C.t(A.cs("Not enough data in input."))},
Ac(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.L(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.J(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bug.prototype={}
A.Mw.prototype={
L(){return"VP8LImageTransformType."+this.b}}
A.ayP.prototype={
bn3(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.bdH(h,i,i+(e-d)*s)
break
case 0:t.bqH(d,e,h,i)
if(e!==t.c){x=i-s
D.cu.dX(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bft(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.Fi(s,t.e)
u=i+w*s-v
D.cu.dX(h,u,u+v,f,i)
t.aoU(d,e,f,u,h,i)}else t.aoU(d,e,f,g,h,i)
break}},
bfs(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ik(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ek(1,r)-1
w=D.i.ek(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.L(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.c5(g.a,g.d,r>>>8&255);++g.d
u=D.i.a_(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.L(f.a,f.d);++f.d
r=o[s]
J.c5(g.a,g.d,r>>>8&255);++g.d}},
aoU(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ik(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ek(1,p)-1
w=D.i.ek(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.J(h)
h[i]=q
u=D.i.ik(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.J(h)
h[i]=q}},
bft(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ek(1,e)-1,a0=A.Fi(f,e),a1=D.i.a_(a2,g.e)*a0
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
o=$.pq()
o.$flags&2&&C.J(o)
o[0]=p
p=$.qO()
n=p[0]
o[0]=q
m=p[0]
l=$.aT2()
l.$flags&2&&C.J(l)
l[0]=n*m
k=$.cB2()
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
e&2&&C.J(a4)
a4[s]=(r&4278255360|j<<16|((r&255)+(i>>>5)>>>0)+(h>>>5)>>>0&255)>>>0}a5+=f;++x
if((x&d)>>>0===0)a1+=a0}},
bqH(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.buh(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.buh(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ek(1,w)-1
u=A.Fi(n,w)
t=D.i.a_(d,o.e)*u
for(s=d;s<e;){A.buh(f,g,f[g-n])
r=t+1
q=$.cSf[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cSf[o.d[r]>>>8&15]
r=p}w=g+x
A.buh(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
bdH(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.J(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bv3.prototype={
ge2(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
JQ(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge2())return!1
x=B.bm_[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.W.dX(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aQ_(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Y0(s,t.a,t.b,w,u.gbkc())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aQP(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aQP(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a73.prototype={
aKW(d,e){var x=this,w=d.cv()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.aoQ.prototype={}
A.ao1.prototype={
a1k(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.W.iu(w.a,0,128,255)
return!0},
aof(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a1k(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.X6(w,0,0)}u=new Int32Array(e)
if(!s.aZR(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.X6(v,u[v],t))return!1}return s.f===s.e},
beI(d,e,f,g,h){var x,w,v,u=this
if(!u.a1k(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.X6(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
yB(d){var x,w,v=this,u=d.auj(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.ahn(x))
d.a=t
return v.d[x<<1>>>0]},
X6(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.ajr(e,f)
for(w=D.i.eI(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eI(r,f))>>>0
u&2&&C.J(v)
v[q]=d
s&2&&C.J(t)
t[q]=f}}else x=l.ajr(D.i.nf(e,f-7),7)
for(w=l.c,v=w.$flags|0,p=7,o=0;n=f-1,f>0;f=n){u=l.e
if(o>=u)return!1
t=l.d
t===$&&C.a()
s=(o<<1>>>0)+1
m=t[s]
if(m<0){m=l.f
if(m===u)return!1
t.$flags&2&&C.J(t)
t[s]=m-o
l.f=m+2
t[(m<<1>>>0)+1]=-1
t[(m+1<<1>>>0)+1]=-1}else if(m===0)return!1
o+=t[s]+(D.i.nf(e,n)&1);--p
if(p===0){v&2&&C.J(w)
w[x]=o}}if(l.b1V(o))l.b1W(o,0)
else if(l.ahn(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.J(w)
w[o<<1>>>0]=d
return!0},
ajr(d,e){return D.i.fY((B.V7[d&15]<<4|B.V7[D.i.a_(d,4)])>>>0,8-e)},
b1W(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.J(x)
x[(d<<1>>>0)+1]=e},
ahn(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
b1V(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aZR(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
for(x=0,w=0;x<e;++x){v=d[x]
if(v>w)w=v}if(w>15)return!1
for(x=0;x<e;++x){u=d[x]
p[u]=p[u]+1}p[0]=0
o[0]=-1
for(t=1,s=0;t<=w;++t){s=s+p[t-1]<<1>>>0
o[t]=s}for(u=f.$flags|0,x=0;x<e;++x){r=d[x]
if(r>0){q=o[r]
o[r]=q+1
u&2&&C.J(f)
f[x]=q}else{u&2&&C.J(f)
f[x]=-1}}return!0}}
A.a07.prototype={
h(d,e){return this.a[e]}}
A.U9.prototype={
L(){return"WebPFormat."+this.b}}
A.aza.prototype={
gbX(d){return this.a},
gbw(d){return this.b}}
A.aoR.prototype={}
A.az9.prototype={
Fi(d){var x=A.dg(d,!1,null,0)
this.b=x
if(!this.aef(x))return!1
return!0},
km(d){var x,w=this,v=null,u=A.dg(d,!1,v,0)
w.b=u
if(!w.aef(u))return v
u=new A.aoR(B.oy,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.anf(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cFH(x,u).JR())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cFF(x,u).JR())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cs("Unknown format for WebP"))}},
jC(d){var x,w,v,u,t=this,s=t.b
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
return t.acy(s.zx(x,w),d)}w=x.f
if(w===B.vC){u=s.zx(x.ch,x.ay)
s=t.a
s.toString
return A.cFH(u,s).nt(0)}else if(w===B.DI){u=s.zx(x.ch,x.ay)
s=t.a
s.toString
return A.cFF(u,s).nt(0)}return null},
lx(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.km(e)==null)return o
x=p.a.e
if(!x)return p.jC(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jC(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.gor()
q=t.a
q=q==null?o:q.gdC()
if(q==null)q=B.aL
v=A.iA(o,o,q,t.y,B.bU,x,o,0,r,o,B.aL,s,!1)
w=v}else{w=A.Dw(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mU(0,o)}}A.cHp(w,t,B.wB,o,o,f.a,f.b,o,o,o,o)
v.mP(w)}return v},
acy(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.aoR(B.oy,t)
if(!this.anf(d,s))return u
if(s.f===B.oy)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.acy(d.zx(t,x),e)}else{v=d.zx(s.ch,s.ay)
t=s.f
if(t===B.vC)return A.cFH(v,s).nt(0)
else if(t===B.DI)return A.cFF(v,s).nt(0)}return u},
aef(d){if(d.iQ(4)!=="RIFF")return!1
d.ae()
if(d.iQ(4)!=="WEBP")return!1
return!0},
anf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iQ(4)
u=d.ae()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aUD(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.DI
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.vC
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.am(s)
o=p.gB(s)
p=p.gB(s)
s=new A.n3(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c4T
n=d.ae()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Hd(s)
d.az()
break
case"ANMF":if(!this.aTA(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iD(u)
d.d=d.d+(m.c-m.d)
m.hc()
break
case"EXIF":e.toString
e.w=d.iQ(u)
break
case"XMP ":e.toString
d.iQ(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.oy},
aUD(d,e){var x,w,v,u,t=d.cv()
if((t&192)!==0)return!1
x=D.i.a_(t,4)
w=D.i.a_(t,1)
if((t&1)!==0)return!1
if(d.qI()!==0)return!1
v=d.qI()
u=d.qI()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aTA(d,e,f){var x,w=d.qI(),v=d.qI()
d.qI()
d.qI()
x=new A.aoQ(w*2,v*2,d.qI())
x.aKW(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b7g.prototype={
L(){return"IccProfileCompression."+this.b}}
A.a0n.prototype={
bfB(){var x,w=this
if(w.b===B.yJ)return w.c
x=B.wX.aqI(w.c,null)
w.c=x
w.b=B.yJ
return x}}
A.ana.prototype={
L(){return"FrameType."+this.b}}
A.nH.prototype={
gjg(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aKo(d,e,f,g){var x,w,v,u=this,t=d.gdC(),s=d.gor(),r=d.a
u.ach(g,e,t,s,r==null?null:r.geN())
t=d.b
if(t!=null)u.b=C.jt(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jt(t,s,s)}u.gjg().push(u)
if(!f){x=d.gjg().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mP(A.Qv((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aKm(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jt(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jt(s,x,x)}t.gjg().push(t)
if(!e&&d.gjg().length>1){w=d.gjg().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mP(A.Dw((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aKn(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gjg().push(i)
if(a6>4)throw C.t(A.cs("An Image can only have 1-4 channels."))
if(a6===3)a7=E.x2
else if(a6===4)a7=E.x1
else{x=a6===1?E.FA:E.Fz
a7=x}if(a6===1)a7=E.FA
else if(a6===2)a7=E.Fz
else if(a6===3){if(a7!==E.x2&&a7!==E.Fy)a7=E.x2}else if(a6===4)if(a7!==E.Fv&&a7!==E.x1&&a7!==E.Fw&&a7!==E.Fx)a7=E.x1
i.ag2(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.is(x.gal(x))
v=J.e1(e,f,null)
if(h===B.f_)b0=D.j.hA(b2*a6/8)
else if(h===B.fn){x=D.j.hA(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fo)x=D.j.hA(x/2)
else{u=E.bGc.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpu()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.W.h5(w,r,o,C.ayv(v,q,q+s))}if(a6===3&&a7===E.Fy)for(x=i.a,x=x.ga5(x);x.u();){n=x.gN(x)
m=n.gaC(n)
n.saC(0,n.gaO(n))
n.saO(0,m)}else{x=a6===4
if(x&&a7===E.Fw)for(x=i.a,x=x.ga5(x);x.u();){n=x.gN(x)
m=n.gaC(n)
l=n.gaN()
k=n.gaO(n)
n.saC(0,n.gaM(n))
n.saN(k)
n.saO(0,l)
n.saM(0,m)}else if(x&&a7===E.Fx)for(x=i.a,x=x.ga5(x);x.u();){n=x.gN(x)
m=n.gaC(n)
l=n.gaN()
k=n.gaO(n)
n.saC(0,n.gaM(n))
n.saN(m)
n.saO(0,l)
n.saM(0,k)}else if(x&&a7===E.Fv)for(x=i.a,x=x.ga5(x);x.u();){n=x.gN(x)
m=n.gaC(n)
l=n.gaN()
k=n.gaO(n)
j=n.gaM(n)
n.saC(0,k)
n.saN(l)
n.saO(0,m)
n.saM(0,j)}}},
mP(d){var x=this
if(d==null)d=A.Dw(x,!0,!0)
d.z=x.gjg().length
if(D.f.gaG(x.gjg())!==d)x.gjg().push(d)
return d},
DN(){return this.mP(null)},
ag2(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.a_4(f)
x=!1
if(j==null)if(l)x=w.gdC()===B.f_||w.gdC()===B.fn||w.gdC()===B.fo||w.gdC()===B.aL||w.gdC()===B.cW
w.ach(d,e,g,i,x?w.aPw(g,k,i):j)},
ach(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.j.hA(d*g/8)
w=new A.QC($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.j.hA(d/8)
w=new A.QC($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.j.hA(d*(g<<1>>>0)/8)
w=new A.QE($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.j.hA(d/4)
w=new A.QE($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.j.hA(d*1.5):D.j.hA(d/2)
w=new A.QG($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.j.hA(d/2)
w=new A.QG($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cNP(d,e,g)
else v.a=new A.QH(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.QD(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.QD(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d8Q(d,e,g)
break
case 6:v.a=new A.a0x(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.a0v(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.a0w(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d8O(d,e,g)
break
case 10:v.a=A.d8P(d,e,g)
break
case 11:v.a=new A.a0u(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gbX(0)+", "+x.gbw(0)+", "+x.gdC().b+", "+x.gor()+")"},
gbX(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbw(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdC(){var x=this.a
x=x==null?null:x.gdC()
return x==null?B.aL:x},
gtR(){var x=this.e
return x==null?this.e=new A.PO(C.M(y.N,y.P)):x},
aCj(d,e){var x=this,w=x.b;(w==null?x.b=C.M(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
ga5(d){var x=this.a
return x.ga5(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.W.gal(new Uint8Array(0))
return x},
hc(){var x=this.a
x=x==null?null:J.is(x.gal(x))
return x==null?J.is(this.gal(0)):x},
gor(){var x=this.a
x=x==null?null:x.geN()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gpj(){var x=this.a
return(x==null?null:x.geN())!=null},
gm8(){var x=this.a
x=x==null?null:x.gm8()
return x==null?0:x},
asB(d,e){return d>=0&&e>=0&&d<this.gbX(0)&&e<this.gbw(0)},
nb(d,e,f,g){var x=this.a
x=x==null?null:x.nb(d,e,f,g)
if(x==null)x=new A.zy(new Uint8Array(0))
return x},
dZ(d,e,f){var x=this.a
x=x==null?null:x.dZ(d,e,f)
return x==null?new A.fw():x},
nd(d,e){return this.dZ(d,e,null)},
k0(d,e){if(d<0||d>=this.gbX(0)||e<0||e>=this.gbw(0))return new A.fw()
return this.dZ(d,e,null)},
aB7(d,e,f){switch(f.a){case 0:return this.k0(D.j.I(d),D.j.I(e))
case 1:case 3:return this.aB8(d,e)
case 2:return this.aB6(d,e)}},
aB8(d,e){var x,w,v,u,t,s,r=this,q=D.j.I(d),p=q-(d>=0?0:1),o=p+1
q=D.j.I(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b86(d-p,e-x)
v=r.k0(p,x)
u=w>=r.gbw(0)?v:r.k0(p,w)
t=o>=r.gbX(0)?v:r.k0(o,x)
s=o>=r.gbX(0)||w>=r.gbw(0)?v:r.k0(o,w)
return r.nb(q.$4(v.gaC(v),t.gaC(t),u.gaC(u),s.gaC(s)),q.$4(v.gaN(),t.gaN(),u.gaN(),s.gaN()),q.$4(v.gaO(v),t.gaO(t),u.gaO(u),s.gaO(s)),q.$4(v.gaM(v),t.gaM(t),u.gaM(u),s.gaM(s)))},
aB6(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.j.I(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.j.I(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b85()
r=c4.k0(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.k0(c7,w)
n=q?r:c4.k0(c6,w)
m=w<0
l=m||c8>=c4.gbX(0)?r:c4.k0(c8,w)
k=c9>=c4.gbX(0)||m?r:c4.k0(c9,w)
j=c5.$5(t,o.gaC(o),n.gaC(n),l.gaC(l),k.gaC(k))
i=c5.$5(t,o.gaN(),n.gaN(),l.gaN(),k.gaN())
h=c5.$5(t,o.gaO(o),n.gaO(n),l.gaO(l),k.gaO(k))
g=c5.$5(t,o.gaM(o),n.gaM(n),l.gaM(l),k.gaM(k))
f=q?r:c4.k0(c7,x)
e=c8>=c4.gbX(0)?r:c4.k0(c8,x)
d=c9>=c4.gbX(0)?r:c4.k0(c9,x)
a0=c5.$5(t,f.gaC(f),r.gaC(r),e.gaC(e),d.gaC(d))
a1=c5.$5(t,f.gaN(),r.gaN(),e.gaN(),d.gaN())
a2=c5.$5(t,f.gaO(f),r.gaO(r),e.gaO(e),d.gaO(d))
a3=c5.$5(t,f.gaM(f),r.gaM(r),e.gaM(e),d.gaM(d))
a4=!p||v>=c4.gbw(0)?r:c4.k0(c7,v)
a5=v>=c4.gbw(0)?r:c4.k0(c6,v)
a6=c8>=c4.gbX(0)||v>=c4.gbw(0)?r:c4.k0(c8,v)
a7=c9>=c4.gbX(0)||v>=c4.gbw(0)?r:c4.k0(c9,v)
a8=c5.$5(t,a4.gaC(a4),a5.gaC(a5),a6.gaC(a6),a7.gaC(a7))
a9=c5.$5(t,a4.gaN(),a5.gaN(),a6.gaN(),a7.gaN())
b0=c5.$5(t,a4.gaO(a4),a5.gaO(a5),a6.gaO(a6),a7.gaO(a7))
b1=c5.$5(t,a4.gaM(a4),a5.gaM(a5),a6.gaM(a6),a7.gaM(a7))
b2=!p||u>=c4.gbw(0)?r:c4.k0(c7,u)
b3=u>=c4.gbw(0)?r:c4.k0(c6,u)
b4=c8>=c4.gbX(0)||u>=c4.gbw(0)?r:c4.k0(c8,u)
b5=c9>=c4.gbX(0)||u>=c4.gbw(0)?r:c4.k0(c9,u)
b6=c5.$5(t,b2.gaC(b2),b3.gaC(b3),b4.gaC(b4),b5.gaC(b5))
b7=c5.$5(t,b2.gaN(),b3.gaN(),b4.gaN(),b5.gaN())
b8=c5.$5(t,b2.gaO(b2),b3.gaO(b3),b4.gaO(b4),b5.gaO(b5))
b9=c5.$5(t,b2.gaM(b2),b3.gaM(b3),b4.gaM(b4),b5.gaM(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.nb(D.j.I(c0),D.j.I(c1),D.j.I(c2),D.j.I(c3))},
uD(d,e,f){var x
if(y.C.b(f))if(f.geT(f).geN()!=null)if(this.gpj()){x=this.a
if(x!=null)x.f4(d,e,f.ge5(f),0,0)
return}x=this.a
if(x!=null)x.k6(d,e,f.gaC(f),f.gaN(),f.gaO(f),f.gaM(f))},
gcg(){var x=this.a
x=x==null?null:x.gcg()
return x==null?0:x},
mU(d,e){var x=this.a
return x==null?null:x.mU(0,e)},
aA(d){return this.mU(0,null)},
a2v(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdC()
if(a6==null)a6=a2.gor()
x=B.a1s.h(0,a4)
w=!1
if(a4===a2.gdC())if(a6===a2.gor()){v=a2.a
w=(v==null?a3:v.geN())==null}if(w)return A.Dw(a2,!1,!1)
for(w=a2.gjg(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.Y)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.a_4(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.a0n(l,k,new Uint8Array(m.subarray(0,C.wi(0,a3,m.length))))}l=q.w
k=q.r
j=A.iA(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aL,n,!1)
p=q.d
j.d=p!=null?C.jt(p,u,u):a3
if(s!=null)s.mP(j)
else s=j
p=j.a
i=p==null?a3:p.geN()
p=j.a
p=p==null?a3:p.geN()
h=p==null?a3:p.gdC()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.M(t,t)
f=p==null?a3:p.dZ(0,0,a3)
if(f==null)f=new A.fw()
for(p=j.a,p=p.ga5(p),e=a3,d=0;p.u();){a0=p.gN(p)
a1=A.cY_(D.j.eF(f.ghX()*255),D.j.eF(f.ghO()*255),D.j.eF(f.ghU()*255),0)
if(g.aF(0,a1)){o=g.h(0,a1)
o.toString
a0.se5(0,o)}else{g.m(0,a1,d)
a0.se5(0,d)
e=A.qJ(f,x,h,a6,e)
i.oB(d,e.gaC(e),e.gaN(),e.gaO(e));++d}f.u()}}else{f=p==null?a3:p.dZ(0,0,a3)
if(f==null)f=new A.fw()
for(p=j.a,p=p.ga5(p);p.u();){A.qJ(f,x,a3,a3,p.gN(p))
f.u()}}if(a5)break}s.toString
return s},
mV(d){return this.a2v(d,!1,null)},
a2t(d){return this.a2v(null,!1,d)},
bdU(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.M(x,x)}for(x=new C.dn(d,d.r,d.e,C.H(d).i("dn<1>"));x.u();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aPw(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cW?w:256
return new A.vk(new Uint8Array(x*f),x,f)
case 4:x=d===B.cW?w:256
return new A.at2(new Uint16Array(x*f),x,f)
case 5:x=d===B.cW?w:256
return new A.a2L(new Uint32Array(x*f),x,f)
case 6:x=d===B.cW?w:256
return new A.at0(new Int8Array(x*f),x,f)
case 7:x=d===B.cW?w:256
return new A.asZ(new Int16Array(x*f),x,f)
case 8:x=d===B.cW?w:256
return new A.at_(new Int32Array(x*f),x,f)
case 9:x=d===B.cW?w:256
return new A.asW(new Uint16Array(x*f),x,f)
case 10:x=d===B.cW?w:256
return new A.asX(new Float32Array(x*f),x,f)
case 11:x=d===B.cW?w:256
return new A.asY(new Float64Array(x*f),x,f)}}}
A.n_.prototype={
geN(){return null}}
A.QA.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cH(w))
return new A.QA(w,x.a,x.b,x.c)},
gdC(){return B.hs},
gal(d){return D.dC.gal(this.d)},
gm8(){return 16},
gpu(){return this.a*this.c*2},
ga5(d){return A.cEm(this)},
oy(d,e,f,g,h){return A.vo(A.cEm(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gcg(){return 1},
gqw(){return!0},
nb(d,e,f,g){var x=new Uint16Array(4),w=new A.OP(x)
x[0]=A.hC(d)
x[1]=A.hC(e)
x[2]=A.hC(f)
x[3]=A.hC(g)
x=w
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.Kz)||f.d!==this)f=A.cEm(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=A.hC(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hC(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=A.hC(g)
if(x>2)v[w+2]=A.hC(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hC(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=A.hC(g)
if(x>2){v[w+2]=A.hC(h)
if(x>3)v[w+3]=A.hC(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.QB.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cH(w))
return new A.QB(w,x.a,x.b,x.c)},
gdC(){return B.i8},
gal(d){return D.hC.gal(this.d)},
gm8(){return 32},
ga5(d){return A.cEn(this)},
oy(d,e,f,g,h){return A.vo(A.cEn(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gcg(){return 1},
gpu(){return this.a*this.c*4},
gqw(){return!0},
nb(d,e,f,g){var x=new Float32Array(4),w=new A.OQ(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KA)||f.d!==this)f=A.cEn(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=f},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.a0u.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cH(w))
return new A.a0u(w,x.a,x.b,x.c)},
gdC(){return B.jd},
gal(d){return D.hD.gal(this.d)},
gB(d){return this.d.byteLength},
gm8(){return 64},
ga5(d){return A.cEo(this)},
oy(d,e,f,g,h){return A.vo(A.cEo(this),e,f,g,h)},
gcg(){return 1},
gpu(){return this.a*this.c*8},
gqw(){return!0},
nb(d,e,f,g){var x=new Float64Array(4),w=new A.OR(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KB)||f.d!==this)f=A.cEo(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=f},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.a0v.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cH(w))
return new A.a0v(w,x.a,x.b,x.c)},
gdC(){return B.jf},
gal(d){return D.jJ.gal(this.d)},
ga5(d){return A.cEp(this)},
oy(d,e,f,g,h){return A.vo(A.cEp(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gcg(){return 32767},
gqw(){return!0},
gm8(){return 16},
gpu(){return this.a*this.c*2},
nb(d,e,f,g){var x=D.j.I(d),w=D.j.I(e),v=D.j.I(f),u=D.j.I(g),t=new Int16Array(4),s=new A.OS(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KC)||f.d!==this)f=A.cEp(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=D.j.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2)v[w+2]=D.j.I(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2){v[w+2]=D.j.I(h)
if(x>3)v[w+3]=D.j.I(i)}}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.a0w.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cH(w))
return new A.a0w(w,x.a,x.b,x.c)},
gdC(){return B.jg},
gal(d){return D.dk.gal(this.d)},
gm8(){return 32},
gpu(){return this.a*this.c*4},
ga5(d){return A.cEq(this)},
oy(d,e,f,g,h){return A.vo(A.cEq(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gcg(){return 2147483647},
gqw(){return!0},
nb(d,e,f,g){var x=D.j.I(d),w=D.j.I(e),v=D.j.I(f),u=D.j.I(g),t=new Int32Array(4),s=new A.OT(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KD)||f.d!==this)f=A.cEq(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=D.j.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2)v[w+2]=D.j.I(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2){v[w+2]=D.j.I(h)
if(x>3)v[w+3]=D.j.I(i)}}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.a0x.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cH(w))
return new A.a0x(w,x.a,x.b,x.c)},
gdC(){return B.je},
gal(d){return D.jK.gal(this.d)},
gpu(){return this.a*this.c},
ga5(d){return A.cEr(this)},
oy(d,e,f,g,h){return A.vo(A.cEr(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gcg(){return 127},
gqw(){return!0},
gm8(){return 8},
nb(d,e,f,g){var x=D.j.I(d),w=D.j.I(e),v=D.j.I(f),u=D.j.I(g),t=new Int8Array(4),s=new A.OU(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KE)||f.d!==this)f=A.cEr(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=D.j.I(f)
w.$flags&2&&C.J(w)
w[e*(this.a*x)+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2)v[w+2]=D.j.I(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2){v[w+2]=D.j.I(h)
if(x>3)v[w+3]=D.j.I(i)}}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.QC.prototype={
btJ(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cp()
this.d=x},
q7(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cH(v))}x=w.f
x=x==null?null:x.ef(0)
return new A.QC(v,w.e,x,w.a,w.b,w.c)},
gdC(){return B.f_},
gB(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?1:x},
gqw(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.W.gal(x)},
gm8(){return 1},
ga5(d){return A.a3a(this)},
oy(d,e,f,g,h){return A.vo(A.a3a(this),e,f,g,h)},
nb(d,e,f,g){var x=new A.OW(4,0)
x.hP(D.j.I(d),D.j.I(e),D.j.I(f),D.j.I(g))
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KF)||f.f!==this)f=A.a3a(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3a(w):x).h4(0,d,e)
w.r.k9(0,f)},
f4(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3a(w):x).h4(0,d,e)
w.r.k7(f,g,h)},
k6(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3a(w):x).h4(0,d,e)
w.r.hP(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){},
gpu(){return this.e},
geN(){return this.f}}
A.QD.prototype={
q7(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cH(v))
x=w.e
x=x==null?null:x.ef(0)
return new A.QD(v,x,w.a,w.b,w.c)},
gdC(){return B.cW},
gal(d){return D.dC.gal(this.d)},
gm8(){return 16},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?65535:x},
gpu(){return this.a*this.c*2},
ga5(d){return A.cEs(this)},
oy(d,e,f,g,h){return A.vo(A.cEs(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gqw(){return!0},
nb(d,e,f,g){var x=D.j.I(d),w=D.j.I(e),v=D.j.I(f),u=D.j.I(g),t=new Uint16Array(4),s=new A.OX(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KG)||f.d!==this)f=A.cEs(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=D.j.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2)v[w+2]=D.j.I(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2){v[w+2]=D.j.I(h)
if(x>3)v[w+3]=D.j.I(i)}}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){},
geN(){return this.e}}
A.QE.prototype={
btK(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cp()
this.d=x},
q7(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cH(v))}x=w.f
x=x==null?null:x.ef(0)
return new A.QE(v,w.e,x,w.a,w.b,w.c)},
gdC(){return B.fn},
gm8(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.W.gal(x)},
ga5(d){return A.a3b(this)},
oy(d,e,f,g,h){return A.vo(A.a3b(this),e,f,g,h)},
gB(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?3:x},
gqw(){return!1},
nb(d,e,f,g){var x=new A.OY(4,0)
x.hP(D.j.I(d),D.j.I(e),D.j.I(f),D.j.I(g))
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KH)||f.f!==this)f=A.a3b(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3b(w):x).h4(0,d,e)
w.r.ka(0,f)},
f4(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3b(w):x).h4(0,d,e)
w.r.k7(f,g,h)},
k6(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3b(w):x).h4(0,d,e)
w.r.hP(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){},
gpu(){return this.e},
geN(){return this.f}}
A.QF.prototype={
q7(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cH(w))
return new A.QF(w,x.a,x.b,x.c)},
gdC(){return B.i9},
gal(d){return D.cu.gal(this.d)},
gpu(){return this.a*this.c*4},
gm8(){return 32},
gcg(){return 4294967295},
ga5(d){return A.cEt(this)},
oy(d,e,f,g,h){return A.vo(A.cEt(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gqw(){return!0},
nb(d,e,f,g){var x=D.j.I(d),w=D.j.I(e),v=D.j.I(f),u=D.j.I(g),t=new Uint32Array(4),s=new A.OZ(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KI)||f.d!==this)f=A.cEt(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=D.j.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2)v[w+2]=D.j.I(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2){v[w+2]=D.j.I(h)
if(x>3)v[w+3]=D.j.I(i)}}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){}}
A.QG.prototype={
btL(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cp()
this.d=x},
q7(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cH(v))}x=w.f
x=x==null?null:x.ef(0)
return new A.QG(v,w.e,x,w.a,w.b,w.c)},
gdC(){return B.fo},
gal(d){var x=this.d
x===$&&C.a()
return D.W.gal(x)},
ga5(d){return A.a3c(this)},
oy(d,e,f,g,h){return A.vo(A.a3c(this),e,f,g,h)},
gB(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?15:x},
gqw(){return!1},
gm8(){return 4},
nb(d,e,f,g){var x=D.j.I(d),w=D.j.I(e),v=D.j.I(f),u=D.j.I(g),t=new A.P_(4,new Uint8Array(2))
t.hP(x,w,v,u)
x=t
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KJ)||f.e!==this)f=A.a3c(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3c(w):x).h4(0,d,e)
w.r.kb(0,f)},
f4(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3c(w):x).h4(0,d,e)
w.r.k7(f,g,h)},
k6(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a3c(w):x).h4(0,d,e)
w.r.hP(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){},
gpu(){return this.e},
geN(){return this.f}}
A.QH.prototype={
q7(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cH(v))
x=w.e
x=x==null?null:x.ef(0)
return new A.QH(v,x,w.a,w.b,w.c)},
gdC(){return B.aL},
gal(d){return D.W.gal(this.d)},
gpu(){return this.a*this.c},
gm8(){return 8},
ga5(d){return A.bia(this)},
oy(d,e,f,g,h){return A.vo(A.bia(this),e,f,g,h)},
gB(d){return this.d.byteLength},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?255:x},
gqw(){return!1},
nb(d,e,f,g){var x=A.d4F(D.j.I(D.j.ak(d,0,255)),D.j.I(D.j.ak(e,0,255)),D.j.I(D.j.ak(f,0,255)),D.j.I(D.j.ak(g,0,255)))
return x},
dZ(d,e,f){if(f==null||!(f instanceof A.KK)||f.d!==this)f=A.bia(this)
f.h4(0,d,e)
return f},
nd(d,e){return this.dZ(d,e,null)},
lW(d,e,f){var x=this.c,w=this.d,v=D.j.I(f)
w.$flags&2&&C.J(w)
w[e*(this.a*x)+d*x]=v},
f4(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2)v[w+2]=D.j.I(h)}},
k6(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.j.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.j.I(g)
if(x>2){v[w+2]=D.j.I(h)
if(x>3)v[w+3]=D.j.I(i)}}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mU(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qJ(e,l,B.aL,l,l),j=m.c
if(j===1){x=k==null?0:D.i.ak(C.ch(k.gaC(k)),0,255)
j=m.d
D.W.iu(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.ak(C.ch(k.gaC(k)),0,255)
w=j?0:D.i.ak(C.ch(k.gaN()),0,255)
v=J.cKd(D.W.gal(m.d),0,null)
D.dC.iu(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.ak(C.ch(k.gaC(k)),0,255)
w=j?0:D.i.ak(C.ch(k.gaN()),0,255)
u=j?0:D.i.ak(C.ch(k.gaO(k)),0,255)
t=j?0:D.i.ak(C.ch(k.gaM(k)),0,255)
s=J.pr(D.W.gal(m.d),0,null)
D.cu.iu(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.ak(C.ch(k.gaC(k)),0,255)
w=j?0:D.i.ak(C.ch(k.gaN()),0,255)
u=j?0:D.i.ak(C.ch(k.gaO(k)),0,255)
for(r=A.bia(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.u();){if(q){o=r.c
n=D.j.I(D.i.ak(x,0,255))
p&2&&C.J(j)
j[o]=n}r.saN(w)
r.saO(0,u)}}},
geN(){return this.e}}
A.aoS.prototype={
L(){return"Interpolation."+this.b}}
A.bh3.prototype={}
A.asW.prototype={
ef(d){return new A.asW(new Uint16Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.dC.gal(this.c)},
gdC(){return B.hs},
gcg(){return 1},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hC(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hC(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=A.hC(f)
if(v>2)x[d+2]=A.hC(g)}},
ox(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
mB(d){var x=this.c[d*this.b],w=$.iy
return(w!=null?w:A.jk())[x]},
mz(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.iy
return(x!=null?x:A.jk())[w]},
my(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.iy
return(x!=null?x:A.jk())[w]},
nK(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.iy
return(x!=null?x:A.jk())[w]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.asX.prototype={
ef(d){return new A.asX(new Float32Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.hC.gal(this.c)},
gdC(){return B.i8},
gcg(){return 1},
eA(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.J(x)
x[e*w+f]=g}},
oB(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.J(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.asY.prototype={
ef(d){return new A.asY(new Float64Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.hD.gal(this.c)},
gdC(){return B.jd},
gcg(){return 1},
eA(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.J(x)
x[e*w+f]=g}},
oB(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.J(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.asZ.prototype={
ef(d){return new A.asZ(new Int16Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.jJ.gal(this.c)},
gdC(){return B.jf},
gcg(){return 32767},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.j.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.j.I(f)
if(v>2)x[d+2]=D.j.I(g)}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.at_.prototype={
ef(d){return new A.at_(new Int32Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.dk.gal(this.c)},
gdC(){return B.jg},
gcg(){return 2147483647},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.j.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.j.I(f)
if(v>2)x[d+2]=D.j.I(g)}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.at0.prototype={
ef(d){return new A.at0(new Int8Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.jK.gal(this.c)},
gdC(){return B.je},
gcg(){return 127},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.j.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.j.I(f)
if(v>2)x[d+2]=D.j.I(g)}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.at2.prototype={
ef(d){return new A.at2(new Uint16Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.dC.gal(this.c)},
gdC(){return B.cW},
gcg(){return 65535},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.j.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.j.I(f)
if(v>2)x[d+2]=D.j.I(g)}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.a2L.prototype={
ef(d){return new A.a2L(new Uint32Array(C.cH(this.c)),this.a,this.b)},
gal(d){return D.cu.gal(this.c)},
gdC(){return B.i9},
gcg(){return 4294967295},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.j.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.j.I(f)
if(v>2)x[d+2]=D.j.I(g)}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){return this.c[d*this.b]},
mz(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
my(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nK(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.vk.prototype={
ef(d){return A.cPu(this)},
gal(d){return D.W.gal(this.c)},
gdC(){return B.aL},
gcg(){return 255},
eA(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
oB(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.j.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.j.I(f)
if(v>2)x[d+2]=D.j.I(g)}},
MH(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.i.I(f)
if(v>2){x[d+2]=D.i.I(g)
if(v>3)x[d+3]=D.i.I(h)}}},
ox(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mB(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
mz(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
my(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nK(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
t7(d,e){return this.eA(0,d,0,e)},
t6(d,e){return this.eA(0,d,1,e)},
t4(d,e){return this.eA(0,d,2,e)},
t3(d,e){return this.eA(0,d,3,e)}}
A.Kz.prototype={
ef(d){var x=this
return new A.Kz(x.a,x.b,x.c,x.d)},
gdC(){return B.hs},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 1},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hC(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hC(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hC(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaO(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hC(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaM(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.iy
w=(x!=null?x:A.jk())[w]}else w=0
return w},
saM(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaN()
u=u.d
w=this.c
v=A.hC(x)
u.$flags&2&&C.J(u)
u[w+3]=v}},
ghX(){return this.gaC(0)/1},
shX(d){this.saC(0,d)},
ghO(){return this.gaN()/1},
shO(d){this.saN(d)},
ghU(){return this.gaO(0)/1},
shU(d){this.saO(0,d)},
gi1(){return this.gaM(0)/1},
si1(d){this.saM(0,d)},
gjj(){return A.kh(this)},
er(d,e){var x=this
if(x.d.c>0){x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))}},
k7(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hC(d)
u.$flags&2&&C.J(u)
u[x]=w
if(t>1){u[v.c+1]=A.hC(e)
if(t>2)u[v.c+2]=A.hC(f)}}},
hP(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hC(d)
u.$flags&2&&C.J(u)
u[x]=w
if(t>1){u[v.c+1]=A.hC(e)
if(t>2){u[v.c+2]=A.hC(f)
if(t>3)u[v.c+3]=A.hC(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kz){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KA.prototype={
ef(d){var x=this
return new A.KA(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 1},
gdC(){return B.i8},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+e]=f}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x]=e}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+1]=d}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+2]=e}},
gaM(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saM(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+3]=e}},
ghX(){return this.gaC(0)/1},
shX(d){this.saC(0,d)},
ghO(){return this.gaN()/1},
shO(d){this.saN(d)},
ghU(){return this.gaO(0)/1},
shU(d){this.saO(0,d)},
gi1(){return this.gaM(0)/1},
si1(d){this.saM(0,d)},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hP(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KA){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KB.prototype={
ef(d){var x=this
return new A.KB(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 1},
gdC(){return B.jd},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+e]=f}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x]=e}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+1]=d}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+2]=e}},
gaM(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saM(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+3]=e}},
ghX(){return this.gaC(0)/1},
shX(d){this.saC(0,d)},
ghO(){return this.gaN()/1},
shO(d){this.saN(d)},
ghU(){return this.gaO(0)/1},
shU(d){this.saO(0,d)},
gi1(){return this.gaM(0)/1},
si1(d){this.saM(0,d)},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hP(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KB){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KC.prototype={
ef(d){var x=this
return new A.KC(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 32767},
gdC(){return B.jf},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.j.I(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaM(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saM(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghX(){return this.gaC(0)/32767},
shX(d){this.saC(0,d*32767)},
ghO(){return this.gaN()/32767},
shO(d){this.saN(d*32767)},
ghU(){return this.gaO(0)/32767},
shU(d){this.saO(0,d*32767)},
gi1(){return this.gaM(0)/32767},
si1(d){this.saM(0,d*32767)},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hP(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.j.I(e)
if(u>2){v[x+2]=D.j.I(f)
if(u>3)v[x+3]=D.j.I(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KC){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KD.prototype={
ef(d){var x=this
return new A.KD(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 2147483647},
gdC(){return B.jg},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.j.I(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaM(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saM(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghX(){return this.gaC(0)/2147483647},
shX(d){this.saC(0,d*2147483647)},
ghO(){return this.gaN()/2147483647},
shO(d){this.saN(d*2147483647)},
ghU(){return this.gaO(0)/2147483647},
shU(d){this.saO(0,d*2147483647)},
gi1(){return this.gaM(0)/2147483647},
si1(d){this.saM(0,d*2147483647)},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hP(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.j.I(e)
if(u>2){v[x+2]=D.j.I(f)
if(u>3)v[x+3]=D.j.I(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KD){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KE.prototype={
ef(d){var x=this
return new A.KE(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 127},
gdC(){return B.je},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.j.I(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaM(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saM(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghX(){return this.gaC(0)/127},
shX(d){this.saC(0,d*127)},
ghO(){return this.gaN()/127},
shO(d){this.saN(d*127)},
ghU(){return this.gaO(0)/127},
shU(d){this.saO(0,d*127)},
gi1(){return this.gaM(0)/127},
si1(d){this.saM(0,d*127)},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hP(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.j.I(e)
if(u>2){v[x+2]=D.j.I(f)
if(u>3)v[x+3]=D.j.I(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KE){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.bi9.prototype={
u(){var x=this,w=x.a
if(w.gie(w)+1>x.d){w.h4(0,x.b,w.giz(w)+1)
return w.giz(w)<=x.e}return w.u()},
gN(d){return this.a}}
A.KF.prototype={
ef(d){var x=this
return new A.KF(x.a,x.b,x.c,x.d,x.e,x.f)},
gB(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geN(){return this.f.f},
gcg(){return this.f.gcg()},
gdC(){return B.f_},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.f
w=f*x.e
v.e=w
x=e*x.c
v.c=w+D.i.a_(x,3)
v.d=x&7},
gN(d){return this},
u(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0;++w.c
w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+D.i.a_(v,3)}v=w.c
u=u.d
u===$&&C.a()
return v<u.byteLength},
a_o(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fY(x[w],v)&1},
oN(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.a_o(0,d):0
else x=w.ox(0,this.a_o(0,0),d)
return x},
k9(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ak(D.j.I(e),0,1)
s=B.bc5[w]
v=D.i.eI(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oN(e)},
m(d,e,f){return this.k9(e,f)},
ge5(d){return this.a_o(0,0)},
se5(d,e){this.k9(0,e)},
gaC(d){return this.oN(0)},
saC(d,e){this.k9(0,e)},
gaN(){return this.oN(1)},
saN(d){this.k9(1,d)},
gaO(d){return this.oN(2)},
saO(d,e){this.k9(2,e)},
gaM(d){return this.oN(3)},
saM(d,e){this.k9(3,e)},
ghX(){return this.oN(0)/this.f.gcg()},
shX(d){this.k9(0,d*this.f.gcg())},
ghO(){return this.oN(1)/this.f.gcg()},
shO(d){this.k9(1,d*this.f.gcg())},
ghU(){return this.oN(2)/this.f.gcg()},
shU(d){this.k9(2,d*this.f.gcg())},
gi1(){return this.oN(3)/this.f.gcg()},
si1(d){this.k9(3,d*this.f.gcg())},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.k9(0,e.gaC(e))
x.k9(1,e.gaN())
x.k9(2,e.gaO(e))
x.k9(3,e.gaM(e))},
k7(d,e,f){var x=this,w=x.f.c
if(w>0){x.k9(0,d)
if(w>1){x.k9(1,e)
if(w>2)x.k9(2,f)}}},
hP(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k9(0,d)
if(w>1){x.k9(1,e)
if(w>2){x.k9(2,f)
if(w>3)x.k9(3,g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KF){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gB(e)!==v)return!1
if(u.oN(0)!==x.h(e,0))return!1
if(v>1){if(u.oN(1)!==x.h(e,1))return!1
if(v>2){if(u.oN(2)!==x.h(e,2))return!1
if(v>3)if(u.oN(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.f}}
A.KG.prototype={
ef(d){var x=this
return new A.KG(x.a,x.b,x.c,x.d)},
gB(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geN(){return this.d.e},
gcg(){return this.d.gcg()},
gdC(){return B.cW},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
bY(d,e){var x=this.d,w=x.e
if(w!=null)x=w.ox(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bY(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.j.I(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mB(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mz(x.d[this.c])
return x},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaO(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.my(x.d[this.c])
return x},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaM(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nK(x.d[this.c])
return x},
saM(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghX(){return this.gaC(0)/this.d.gcg()},
shX(d){this.saC(0,d*this.d.gcg())},
ghO(){return this.gaN()/this.d.gcg()},
shO(d){this.saN(d*this.d.gcg())},
ghU(){return this.gaO(0)/this.d.gcg()},
shU(d){this.saO(0,d*this.d.gcg())},
gi1(){return this.gaM(0)/this.d.gcg()},
si1(d){this.saM(0,d*this.d.gcg())},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hP(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.j.I(e)
if(u>2){v[x+2]=D.j.I(f)
if(u>3)v[x+3]=D.j.I(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KG){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gB(e)!==v)return!1
if(u.bY(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bY(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bY(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bY(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KH.prototype={
ef(d){var x=this
return new A.KH(x.a,x.b,x.c,x.d,x.e,x.f)},
gB(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geN(){return this.f.f},
gcg(){return this.f.gcg()},
gdC(){return B.fn},
gaob(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gaob()
w=f*u.f.e
u.e=w
v=e*x
u.c=w+D.i.a_(v,3)
u.d=v&7},
gN(d){return this},
u(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0;++x.c
x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaob()
x.d=w&7
x.c=x.e+D.i.a_(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
a_p(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fY(x[w],v)&3},
oO(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.a_p(0,d):0
else x=w.ox(0,this.a_p(0,0),d)
return x},
ka(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ak(D.j.I(e),0,3)
s=B.aHc[D.i.a_(w,1)]
v=D.i.eI(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oO(e)},
m(d,e,f){return this.ka(e,f)},
ge5(d){return this.a_p(0,0)},
se5(d,e){this.ka(0,e)},
gaC(d){return this.oO(0)},
saC(d,e){this.ka(0,e)},
gaN(){return this.oO(1)},
saN(d){this.ka(1,d)},
gaO(d){return this.oO(2)},
saO(d,e){this.ka(2,e)},
gaM(d){return this.oO(3)},
saM(d,e){this.ka(3,e)},
ghX(){return this.oO(0)/this.f.gcg()},
shX(d){this.ka(0,d*this.f.gcg())},
ghO(){return this.oO(1)/this.f.gcg()},
shO(d){this.ka(1,d*this.f.gcg())},
ghU(){return this.oO(2)/this.f.gcg()},
shU(d){this.ka(2,d*this.f.gcg())},
gi1(){return this.oO(3)/this.f.gcg()},
si1(d){this.ka(3,d*this.f.gcg())},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.ka(0,e.gaC(e))
x.ka(1,e.gaN())
x.ka(2,e.gaO(e))
x.ka(3,e.gaM(e))},
k7(d,e,f){var x=this,w=x.f.c
if(w>0){x.ka(0,d)
if(w>1){x.ka(1,e)
if(w>2)x.ka(2,f)}}},
hP(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.ka(0,d)
if(w>1){x.ka(1,e)
if(w>2){x.ka(2,f)
if(w>3)x.ka(3,g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KH){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gB(e)!==v)return!1
if(u.oO(0)!==x.h(e,0))return!1
if(v>1){if(u.oO(1)!==x.h(e,1))return!1
if(v>2){if(u.oO(2)!==x.h(e,2))return!1
if(v>3)if(u.oO(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.f}}
A.KI.prototype={
ef(d){var x=this
return new A.KI(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
geN(){return null},
gcg(){return 4294967295},
gdC(){return B.i9},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.j.I(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.gaC(0)},
se5(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaM(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saM(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.j.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghX(){return this.gaC(0)/4294967295},
shX(d){this.saC(0,d*4294967295)},
ghO(){return this.gaN()/4294967295},
shO(d){this.saN(d*4294967295)},
ghU(){return this.gaO(0)/4294967295},
shU(d){this.saO(0,d*4294967295)},
gi1(){return this.gaM(0)/4294967295},
si1(d){this.saM(0,d*4294967295)},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))},
k7(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hP(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.j.I(e)
if(u>2){v[x+2]=D.j.I(f)
if(u>3)v[x+3]=D.j.I(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KI){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.KJ.prototype={
ef(d){var x=this
return new A.KJ(x.a,x.b,x.c,x.d,x.e)},
gB(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geN(){return this.e.f},
gcg(){return this.e.gcg()},
gdC(){return B.fo},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.e
w=x.c*4
v=x.e
if(w===4)x=f*v+D.i.a_(e,1)
else if(w===8)x=f*x.a+e
else{x=f*v
x=w===16?x+(e<<1>>>0):x+D.i.a_(e*w,3)}u.c=x
x=e*w
u.d=w>7?x&4:x&7},
gN(d){return this},
u(){var x,w,v,u=this,t=u.e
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
a_q(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fY(x[w],v)&15},
oP(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.a_q(0,d):0
else x=w.ox(0,this.a_q(0,0),d)
return x},
kb(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ak(D.j.I(e),0,15)
s=w===4?15:240
v=D.i.eI(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oP(e)},
m(d,e,f){return this.kb(e,f)},
ge5(d){return this.a_q(0,0)},
se5(d,e){this.kb(0,e)},
gaC(d){return this.oP(0)},
saC(d,e){this.kb(0,e)},
gaN(){return this.oP(1)},
saN(d){this.kb(1,d)},
gaO(d){return this.oP(2)},
saO(d,e){this.kb(2,e)},
gaM(d){return this.oP(3)},
saM(d,e){this.kb(3,e)},
ghX(){return this.oP(0)/this.e.gcg()},
shX(d){this.kb(0,d*this.e.gcg())},
ghO(){return this.oP(1)/this.e.gcg()},
shO(d){this.kb(1,d*this.e.gcg())},
ghU(){return this.oP(2)/this.e.gcg()},
shU(d){this.kb(2,d*this.e.gcg())},
gi1(){return this.oP(3)/this.e.gcg()},
si1(d){this.kb(3,d*this.e.gcg())},
gjj(){return A.kh(this)},
er(d,e){var x=this
x.kb(0,e.gaC(e))
x.kb(1,e.gaN())
x.kb(2,e.gaO(e))
x.kb(3,e.gaM(e))},
k7(d,e,f){var x=this,w=x.e.c
if(w>0){x.kb(0,d)
if(w>1){x.kb(1,e)
if(w>2)x.kb(2,f)}}},
hP(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.kb(0,d)
if(w>1){x.kb(1,e)
if(w>2){x.kb(2,f)
if(w>3)x.kb(3,g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KJ){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){v=u.e.c
x=J.am(e)
if(x.gB(e)!==v)return!1
if(u.oP(0)!==x.h(e,0))return!1
if(v>1){if(u.oP(1)!==x.h(e,1))return!1
if(v>2){if(u.oP(2)!==x.h(e,2))return!1
if(v>3)if(u.oP(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.e}}
A.KK.prototype={
ef(d){var x=this
return new A.KK(x.a,x.b,x.c,x.d)},
gB(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geN(){return this.d.e},
gcg(){return this.d.gcg()},
gdC(){return B.aL},
gie(d){return this.a},
giz(d){return this.b},
h4(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gN(d){return this},
u(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
bY(d,e){var x=this.d,w=x.e
if(w!=null)x=w.ox(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bY(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.j.I(D.j.ak(f,0,255))
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge5(d){return this.d.d[this.c]},
se5(d,e){var x=this.d.d,w=this.c,v=D.j.I(D.j.ak(e,0,255))
x.$flags&2&&C.J(x)
x[w]=v},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mB(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.j.I(D.j.ak(e,0,255))
v.$flags&2&&C.J(v)
v[x]=w}},
gaN(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mz(w.d[x.c])
return w},
saN(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.j.I(D.j.ak(d,0,255))
w.$flags&2&&C.J(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.j.I(D.j.ak(d,0,255))
w.$flags&2&&C.J(w)
w[v+1]=x}},
gaO(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.my(w.d[x.c])
return w},
saO(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.j.I(D.j.ak(e,0,255))
w.$flags&2&&C.J(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.j.I(D.j.ak(e,0,255))
w.$flags&2&&C.J(w)
w[v+2]=x}},
gaM(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nK(w.d[x.c])
return w},
saM(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.j.I(D.j.ak(e,0,255))
w.$flags&2&&C.J(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.j.I(D.j.ak(e,0,255))
w.$flags&2&&C.J(w)
w[v+3]=x}},
ghX(){return this.gaC(0)/this.d.gcg()},
shX(d){this.saC(0,d*this.d.gcg())},
ghO(){return this.gaN()/this.d.gcg()},
shO(d){this.saN(d*this.d.gcg())},
ghU(){return this.gaO(0)/this.d.gcg()},
shU(d){this.saO(0,d*this.d.gcg())},
gi1(){return this.gaM(0)/this.d.gcg()},
si1(d){this.saM(0,d*this.d.gcg())},
gjj(){return this.d.c===2?this.gaC(0):A.kh(this)},
er(d,e){var x=this
if(x.d.e!=null)x.se5(0,e.ge5(e))
else{x.saC(0,e.gaC(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saM(0,e.gaM(e))}},
k7(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hP(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.j.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.j.I(e)
if(u>2){v[x+2]=D.j.I(f)
if(u>3)v[x+3]=D.j.I(g)}}}},
ga5(d){return new A.iK(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.KK){x=C.a_(u,C.H(u).i("E.E"))
x=C.be(x)
w=C.a_(e,C.H(e).i("E.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gB(e)!==v)return!1
if(u.bY(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bY(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bY(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bY(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=C.a_(this,C.H(this).i("E.E"))
return C.be(x)},
mV(d){return A.qJ(this,null,d,null,null)},
$ies:1,
$ien:1,
geT(d){return this.d}}
A.fw.prototype={
ef(d){return new A.fw()},
geT(d){return $.cZP()},
gie(d){return 0},
giz(d){return 0},
gB(d){return 0},
gcg(){return 0},
gdC(){return B.aL},
geN(){return null},
h(d,e){return 0},
m(d,e,f){},
ge5(d){return 0},
se5(d,e){},
gaC(d){return 0},
saC(d,e){},
gaN(){return 0},
saN(d){},
gaO(d){return 0},
saO(d,e){},
gaM(d){return 0},
saM(d,e){},
ghX(){return 0},
shX(d){},
ghO(){return 0},
shO(d){},
ghU(){return 0},
shU(d){},
gi1(){return 0},
si1(d){},
gjj(){return 0},
er(d,e){},
k7(d,e,f){},
hP(d,e,f,g){},
h4(d,e,f){},
gN(d){return this},
u(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fw},
gv(d){return 0},
ga5(d){return new A.iK(this)},
mV(d){return this},
$ies:1,
$ien:1}
A.b3O.prototype={
L(){return"FlipDirection."+this.b}}
A.a0y.prototype={
k(d){return"ImageException: "+this.a},
$icX:1}
A.n3.prototype={
gB(d){return this.c-this.d},
h(d,e){return J.L(this.a,this.d+e)},
m(d,e,f){J.c5(this.a,this.d+e,f)
return f},
qB(d,e,f,g){var x=this.a,w=J.e5(x),v=this.d+d
if(f instanceof A.n3)w.dX(x,v,v+e,f.a,f.d+g)
else w.dX(x,v,v+e,y.L.a(f),g)},
ys(d,e,f){return this.qB(d,e,f,0)},
bok(d,e,f){var x=this.a,w=this.d+d
J.wv(x,w,w+e,f)},
WA(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dg(x.a,x.e,d,w+e)},
iD(d){return this.WA(d,0,null)},
zx(d,e){return this.WA(d,0,e)},
MY(d,e){return this.WA(d,e,null)},
cv(){return J.L(this.a,this.d++)},
iP(d){var x=this.iD(d)
this.d=this.d+(x.c-x.d)
return x},
iQ(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.L(u,v)
if(t===0)return C.i3(x,0,null)
x.push(t)}throw C.t(A.cs("EOF reached without finding string terminator (length: "+C.A(d)+")"))}return C.i3(s.iP(d).hc(),0,null)},
Lu(){return this.iQ(null)},
auE(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.L(v,w)
s.push(u)
if(u===10||s.length>=d)return C.i3(s,0,null)}return C.i3(s,0,null)},
brb(){return this.auE(256)},
brc(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.L(v,w)
if(u===0)return new C.FZ(!0).CM(s,0,null,!0)
s.push(u)}return D.bg.a2S(0,s,!0)},
az(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qI(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ae(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255,t=J.L(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
UE(){return A.du9(this.a5Q())},
a5Q(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255,t=J.L(x.a,x.d++)&255,s=J.L(x.a,x.d++)&255,r=J.L(x.a,x.d++)&255,q=J.L(x.a,x.d++)&255,p=J.L(x.a,x.d++)&255
if(x.e)return(D.i.ek(w,56)|D.i.ek(v,48)|D.i.ek(u,40)|D.i.ek(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ek(p,56)|D.i.ek(q,48)|D.i.ek(r,40)|D.i.ek(s,32)|t<<24|u<<16|v<<8|w)>>>0},
G1(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.avw(e,f)
x=w.b+w.d+e
return J.aTe(v,x,f<=0?w.c:x+f)},
dS(d){return this.G1(0,0,0)},
avw(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.e1(D.W.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aTe(u,x,x+v)
return new Uint8Array(C.cH(x))},
hc(){return this.avw(0,null)},
LK(){var x=this.a
if(y.D.b(x))return J.pr(D.W.gal(x),x.byteOffset+this.d,null)
return J.pr(D.W.gal(this.hc()),0,null)}}
A.asF.prototype={
bc(d){var x,w,v=this
if(v.a===v.c.length)v.aSq()
x=v.c
w=v.a++
x.$flags&2&&C.J(x)
x[w]=d&255},
lo(d){var x,w,v,u,t=this,s=J.bP(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.adw(w-u)
D.W.h5(v,x,w,d)
t.a+=s},
kk(d){var x=this
if(x.b){x.bc(D.i.a_(d,8)&255)
x.bc(d&255)
return}x.bc(d&255)
x.bc(D.i.a_(d,8)&255)},
iy(d){var x=this
if(x.b){x.bc(D.i.a_(d,24)&255)
x.bc(D.i.a_(d,16)&255)
x.bc(D.i.a_(d,8)&255)
x.bc(d&255)
return}x.bc(d&255)
x.bc(D.i.a_(d,8)&255)
x.bc(D.i.a_(d,16)&255)
x.bc(D.i.a_(d,24)&255)},
btD(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.e1(D.hC.gal(v),0,null)
if(w.b){w.bc(x[3])
w.bc(x[2])
w.bc(x[1])
w.bc(x[0])
return}w.bc(x[0])
w.bc(x[1])
w.bc(x[2])
w.bc(x[3])},
btE(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.e1(D.hD.gal(v),0,null)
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
adw(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.W.h5(u,0,v,w)
this.c=u},
aSq(){return this.adw(null)},
gB(d){return this.a}}
A.Sr.prototype={
I(d){var x=this.b
return x===0?0:D.i.fW(this.a,x)},
rR(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Sr&&this.a===e.a&&this.b===e.b},
gv(d){return C.aE(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(n3)","y(rI,y,y)","y([y])","~(DR,x<y>)","~(y,y,y,y,y,dP)","~(f,rc)","~(y)","x<y>(x<y>{level:y?,windowBits:y})","~(y,kM)","DR(y)"])
A.b7o.prototype={
$2(d,e){var x=A.cNF(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b7p.prototype={
$2(d,e){var x=e.ef(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b7q.prototype={
$2(d,e){var x=A.cNF(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aVq.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hP(x.ch.mB(d),x.ch.mz(d),x.ch.my(d),x.ch.nK(d))}else w.hP(d,e,f,g)
w.u();++u.a}},
$S:993}
A.b20.prototype={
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
$S:994}
A.b8S.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cv(),r=t.cv()
t=this.a
if(!t.d.y.aF(0,s))throw C.t(A.cs("Invalid Component in SOS block"))
x=t.d.y.h(0,s)
x.toString
w=D.i.a_(r,4)&15
v=r&15
u=t.z
if(w<u.length){u=u[w]
u.toString
x.w=u}t=t.y
if(v<t.length){t=t[v]
t.toString
x.x=t}return x},
$S:z+9}
A.biz.prototype={
$1(d){return d!==""},
$S:8}
A.bum.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:117}
A.b86.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:995}
A.b85.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:996};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.aBn.prototype,"gbjJ",0,1,null,["$3$level$windowBits","$1"],["aqG","rm"],7,0,0)
x(A.kM.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.A8.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.J_.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.xr.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.IW.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.Dv.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.IZ.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.IX.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
x(A.IY.prototype,"gw3",1,0,function(){return[0]},["$1","$0"],["iR","I"],2,0,0)
var s
w(s=A.aoY.prototype,"gaQ1","aQ2",3)
w(s,"gaQ4","aQ5",3)
w(s,"gaQ6","aQ7",3)
w(s,"gaPW","aPX",3)
w(s,"gaPY","aPZ",3)
v(A,"duu","dfI",0)
v(A,"dun","dfA",0)
v(A,"dul","dfy",0)
v(A,"dus","dfG",0)
v(A,"dut","dfH",0)
v(A,"dur","dfF",0)
v(A,"duq","dfE",0)
v(A,"dup","dfD",0)
v(A,"duw","dfK",0)
v(A,"duv","dfJ",0)
v(A,"duo","dfB",0)
v(A,"dum","dfz",0)
v(A,"duH","dfV",0)
v(A,"duF","dfT",0)
v(A,"dux","dfL",0)
v(A,"duz","dfN",0)
v(A,"duy","dfM",0)
v(A,"duA","dfO",0)
v(A,"duI","dfW",0)
v(A,"duG","dfU",0)
v(A,"duB","dfP",0)
v(A,"duC","dfQ",0)
v(A,"duD","dfR",0)
v(A,"duE","dfS",0)
u(A.a6V.prototype,"gb5t","b5u",6)
u(A.aoP.prototype,"gbkc","bkd",6)
t(A,"cIA",3,null,["$3"],["dfX"],1,0)
t(A,"duJ",3,null,["$3"],["dfY"],1,0)
t(A,"duO",3,null,["$3"],["dg2"],1,0)
t(A,"duP",3,null,["$3"],["dg3"],1,0)
t(A,"duQ",3,null,["$3"],["dg4"],1,0)
t(A,"duR",3,null,["$3"],["dg5"],1,0)
t(A,"duS",3,null,["$3"],["dg6"],1,0)
t(A,"duT",3,null,["$3"],["dg7"],1,0)
t(A,"duU",3,null,["$3"],["dg8"],1,0)
t(A,"duV",3,null,["$3"],["dg9"],1,0)
t(A,"duK",3,null,["$3"],["dfZ"],1,0)
t(A,"duL",3,null,["$3"],["dg_"],1,0)
t(A,"duM",3,null,["$3"],["dg0"],1,0)
t(A,"duN",3,null,["$3"],["dg1"],1,0)
t(A,"dv0",6,null,["$6"],["dgu"],4,0)
t(A,"dv1",6,null,["$6"],["dgv"],4,0)
t(A,"dv_",6,null,["$6"],["dgt"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.v,[A.b75,A.bw3,A.bw4,A.aZB,A.u5,A.bUh,A.clp,A.b8g,A.bw2,A.aBn,A.b8n,A.bge,A.iK,A.uV,A.aFa,A.am_,A.rc,A.kM,A.aVr,A.GQ,A.aZn,A.aZj,A.am6,A.b1Z,A.am7,A.am8,A.am9,A.a_b,A.aJF,A.a00,A.a01,A.ank,A.b7i,A.aoj,A.aiE,A.IF,A.b8O,A.DR,A.b8Q,A.Vb,A.aoX,A.b8U,A.b8V,A.aoY,A.a3g,A.bix,A.y7,A.Si,A.bji,A.Sh,A.bjk,A.au5,A.au8,A.a3x,A.a3w,A.Sj,A.auc,A.tB,A.ay8,A.bsR,A.ayb,A.bsT,A.ayc,A.bsU,A.baD,A.bu9,A.a6U,A.bua,A.buf,A.buj,A.bul,A.a6T,A.buk,A.bub,A.Mv,A.ayQ,A.ayS,A.ayR,A.ayT,A.a6V,A.ayO,A.bug,A.ayP,A.bv3,A.a73,A.ao1,A.a07,A.aza,A.a0n,A.bh3,A.bi9,A.a0y,A.n3,A.asF,A.Sr])
w(A.cqL,A.bw3)
w(A.cqM,A.bw4)
x(C.hb,[A.UF,A.ahF,A.aWH,A.nE,A.ahm,A.nG,A.mW,A.PS,A.I0,A.uK,A.Qo,A.S8,A.a3e,A.Eq,A.Er,A.vs,A.p4,A.Mh,A.lt,A.tU,A.Mw,A.U9,A.b7g,A.ana,A.aoS,A.b3O])
w(A.b8m,A.b8n)
w(A.asG,A.bge)
x(C.E,[A.OP,A.OQ,A.OR,A.OS,A.OT,A.OU,A.OW,A.OX,A.OY,A.OZ,A.P_,A.zy,A.nH,A.n_,A.Kz,A.KA,A.KB,A.KC,A.KD,A.KE,A.KF,A.KG,A.KH,A.KI,A.KJ,A.KK,A.fw])
x(A.zy,[A.aiy,A.Hd])
w(A.PO,A.uV)
x(C.fd,[A.b7o,A.b7p,A.b7q,A.bum])
x(A.kM,[A.A8,A.IV,A.J_,A.xr,A.IW,A.Dv,A.IZ,A.IX,A.IY,A.Qs,A.Qr,A.Qt])
x(A.aZn,[A.Y3,A.b2_,A.b5x,A.aoi,A.R3,A.a3f,A.biy,A.bjj,A.bjp,A.bsF,A.bsS,A.az9])
x(C.dI,[A.aVq,A.b20,A.b8S,A.biz,A.b86,A.b85])
w(A.aZL,A.Y3)
w(A.b8q,A.b1Z)
x(A.b8q,[A.aoK,A.b8r,A.b8s,A.b8t,A.aoM])
w(A.aoL,A.a_b)
w(A.aoN,A.a01)
w(A.b7h,A.GQ)
x(A.IF,[A.IG,A.a0l])
w(A.aoO,A.a3g)
w(A.b8u,A.bix)
w(A.KQ,A.aZj)
x(A.y7,[A.au3,A.au4,A.au6,A.au7,A.aua,A.aub])
x(A.Si,[A.a3v,A.au9])
x(A.a3x,[A.vt,A.m_])
w(A.aoP,A.a6V)
w(A.aoQ,A.a73)
w(A.aoR,A.aza)
x(A.n_,[A.QA,A.QB,A.a0u,A.a0v,A.a0w,A.a0x,A.QC,A.QD,A.QE,A.QF,A.QG,A.QH])
x(A.bh3,[A.asW,A.asX,A.asY,A.asZ,A.at_,A.at0,A.at2,A.a2L,A.vk])})()
C.dM(b.typeUniverse,JSON.parse('{"OP":{"es":[],"E":["bq"],"E.E":"bq"},"OQ":{"es":[],"E":["bq"],"E.E":"bq"},"OR":{"es":[],"E":["bq"],"E.E":"bq"},"OS":{"es":[],"E":["bq"],"E.E":"bq"},"OT":{"es":[],"E":["bq"],"E.E":"bq"},"OU":{"es":[],"E":["bq"],"E.E":"bq"},"OW":{"es":[],"E":["bq"],"E.E":"bq"},"OX":{"es":[],"E":["bq"],"E.E":"bq"},"OY":{"es":[],"E":["bq"],"E.E":"bq"},"OZ":{"es":[],"E":["bq"],"E.E":"bq"},"P_":{"es":[],"E":["bq"],"E.E":"bq"},"zy":{"es":[],"E":["bq"],"E.E":"bq"},"aiy":{"es":[],"E":["bq"],"E.E":"bq"},"Hd":{"es":[],"E":["bq"],"E.E":"bq"},"A8":{"kM":[]},"IV":{"kM":[]},"J_":{"kM":[]},"xr":{"kM":[]},"IW":{"kM":[]},"Dv":{"kM":[]},"IZ":{"kM":[]},"IX":{"kM":[]},"IY":{"kM":[]},"Qs":{"kM":[]},"Qr":{"kM":[]},"Qt":{"kM":[]},"aoL":{"a_b":[]},"aoN":{"a01":[]},"IG":{"IF":[]},"a0l":{"IF":[]},"aoO":{"a3g":[]},"au3":{"y7":[]},"au4":{"y7":[]},"au6":{"y7":[]},"au7":{"y7":[]},"aua":{"y7":[]},"aub":{"y7":[]},"a3v":{"Si":[]},"au9":{"Si":[]},"vt":{"a3x":["vt"]},"m_":{"a3x":["m_"]},"aoQ":{"a73":[]},"nH":{"E":["en"],"E.E":"en"},"n_":{"E":["en"]},"QA":{"n_":[],"E":["en"],"E.E":"en"},"QB":{"n_":[],"E":["en"],"E.E":"en"},"a0u":{"n_":[],"E":["en"],"E.E":"en"},"a0v":{"n_":[],"E":["en"],"E.E":"en"},"a0w":{"n_":[],"E":["en"],"E.E":"en"},"a0x":{"n_":[],"E":["en"],"E.E":"en"},"QC":{"n_":[],"E":["en"],"E.E":"en"},"QD":{"n_":[],"E":["en"],"E.E":"en"},"QE":{"n_":[],"E":["en"],"E.E":"en"},"QF":{"n_":[],"E":["en"],"E.E":"en"},"QG":{"n_":[],"E":["en"],"E.E":"en"},"QH":{"n_":[],"E":["en"],"E.E":"en"},"Kz":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KA":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KB":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KC":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KD":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KE":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KF":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KG":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KH":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KI":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KJ":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"KK":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"fw":{"en":[],"es":[],"E":["bq"],"E.E":"bq"},"a0y":{"cX":[]},"en":{"es":[],"E":["bq"]}}'))
var y=(function rtii(){var x=C.Q
return{G:x("es"),n:x("am6"),W:x("am8"),f:x("a07"),x:x("ao1"),Y:x("aoj"),P:x("rc"),r:x("kM"),I:x("n_"),k:x("a0M"),E:x("B<aiE>"),Q:x("B<am7>"),m:x("B<a_b>"),b:x("B<a01>"),A:x("B<a07>"),g:x("B<nH>"),M:x("B<x<x<x<y>>>>"),o:x("B<x<x<y>>>"),S:x("B<x<y>>"),d:x("B<a3g>"),X:x("B<Sh>"),u:x("B<y7>"),l:x("B<au8>"),T:x("B<f>"),R:x("B<ayc>"),a:x("B<dP>"),h:x("B<Mv>"),F:x("B<ayP>"),J:x("B<a73>"),_:x("B<aFa>"),H:x("B<Vb>"),t:x("B<y>"),v:x("B<IF?>"),j:x("B<aoX?>"),w:x("B<rI?>"),e:x("B<dP?>"),y:x("B<~(n3)>"),c:x("DR"),q:x("x<a0M>"),z:x("x<a6T>"),K:x("x<Mv>"),L:x("x<y>"),C:x("en"),aG:x("Sh"),a2:x("au5"),cK:x("a3v"),O:x("Si"),ab:x("a3w"),aM:x("Sj"),i:x("Sr"),N:x("f"),aL:x("ayb"),bk:x("rI"),D:x("dP"),V:x("a6T"),bQ:x("ayQ"),bl:x("ayR"),bt:x("ayT"),U:x("aF<f>"),bc:x("aJF"),p:x("y"),a7:x("aoJ?"),bT:x("x<IF?>?"),ac:x("dP?"),ak:x("a6U?"),B:x("Mv?"),Z:x("ayS?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.wA=new A.ahm(0,"direct")
B.wB=new A.ahm(1,"alpha")
B.EJ=new A.mW(0,"none")
B.wC=new A.mW(3,"bitfields")
B.wD=new A.mW(6,"alphaBitfields")
B.m9=new A.ahF(0,"littleEndian")
B.kl=new A.ahF(1,"bigEndian")
B.j1=new A.bw2()
B.aek=new A.aBn()
B.aeE=new A.cqL()
B.wX=new A.cqM()
B.FB=new A.aWH(4,"luminance")
B.am0=new A.I0(0,"red")
B.am1=new A.I0(1,"green")
B.am2=new A.I0(2,"blue")
B.am3=new A.I0(3,"alpha")
B.am4=new A.I0(4,"other")
B.HF=new A.PS(0,"uint")
B.yn=new A.PS(1,"half")
B.yo=new A.PS(2,"float")
B.HG=new A.uK(0,"none")
B.amw=new A.b3O(2,"both")
B.f_=new A.nE(0,"uint1")
B.fn=new A.nE(1,"uint2")
B.i8=new A.nE(10,"float32")
B.jd=new A.nE(11,"float64")
B.fo=new A.nE(2,"uint4")
B.aL=new A.nE(3,"uint8")
B.cW=new A.nE(4,"uint16")
B.i9=new A.nE(5,"uint32")
B.je=new A.nE(6,"int8")
B.jf=new A.nE(7,"int16")
B.jg=new A.nE(8,"int32")
B.hs=new A.nE(9,"float16")
B.amE=new A.ana(1,"page")
B.bU=new A.ana(2,"sequence")
B.yJ=new A.b7g(1,"deflate")
B.Ip=new A.Qo(2,"cur")
B.ay=new A.nG(0,"none")
B.Jc=new A.nG(1,"byte")
B.Jd=new A.nG(10,"sRational")
B.Je=new A.nG(11,"single")
B.Jf=new A.nG(12,"double")
B.cl=new A.nG(2,"ascii")
B.c0=new A.nG(3,"short")
B.dx=new A.nG(4,"long")
B.eG=new A.nG(5,"rational")
B.Jg=new A.nG(6,"sByte")
B.id=new A.nG(7,"undefined")
B.Jh=new A.nG(8,"sShort")
B.Ji=new A.nG(9,"sLong")
B.aq9=new A.aoS(0,"nearest")
B.c9Q=new A.aoS(1,"linear")
B.z8=x([0,2,8],y.t)
B.aqZ=x([0,4,2,1],y.t)
B.amU=new A.Qo(0,"invalid")
B.amV=new A.Qo(1,"ico")
B.ar1=x([B.amU,B.amV,B.Ip],C.Q("B<Qo>"))
B.Nq=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aHc=x([252,243,207,63],y.t)
B.bRQ=new A.S8(0,"none")
B.a6i=new A.S8(1,"background")
B.a6j=new A.S8(2,"previous")
B.aIA=x([B.bRQ,B.a6i,B.a6j],C.Q("B<S8>"))
B.NX=x([292,260,226,226],y.t)
B.aJH=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aJJ=x([2,3,7],y.t)
B.O4=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aJN=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aPo=x([3,3,11],y.t)
B.A7=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.PZ=x([B.A7,B.A7,B.A7],y.S)
B.b5D=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.bbx=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.bbJ=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bgj=x([B.b5D,B.bbx,B.bbJ],y.S)
B.bgA=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aTV=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aPw=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bi9=x([B.bgA,B.aTV,B.aPw],y.S)
B.b2j=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bgp=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bl1=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bf7=x([B.b2j,B.bgp,B.bl1],y.S)
B.bfs=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b5B=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bfG=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aZG=x([B.bfs,B.b5B,B.bfG],y.S)
B.bct=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bm1=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bm0=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b9C=x([B.bct,B.bm1,B.bm0],y.S)
B.aXk=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bmg=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.beI=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bgi=x([B.aXk,B.bmg,B.beI],y.S)
B.Qs=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bhg=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.be4=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bmR=x([B.Qs,B.bhg,B.be4],y.S)
B.b9m=x([B.PZ,B.bgj,B.bi9,B.bf7,B.aZG,B.b9C,B.bgi,B.bmR],y.o)
B.blb=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b5C=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bla=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bde=x([B.blb,B.b5C,B.bla],y.S)
B.bic=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bjo=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bdT=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bkm=x([B.bic,B.bjo,B.bdT],y.S)
B.bjU=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.blO=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bgl=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bee=x([B.bjU,B.blO,B.bgl],y.S)
B.baw=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bjP=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aJG=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bkB=x([B.baw,B.bjP,B.aJG],y.S)
B.aVu=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.ar3=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bjZ=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bfo=x([B.aVu,B.ar3,B.bjZ],y.S)
B.bjn=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bg5=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.bbm=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.bbQ=x([B.bjn,B.bg5,B.bbm],y.S)
B.bmT=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b9g=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bjS=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aXJ=x([B.bmT,B.b9g,B.bjS],y.S)
B.ar4=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aJQ=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bjt=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aXu=x([B.ar4,B.aJQ,B.bjt],y.S)
B.biU=x([B.bde,B.bkm,B.bee,B.bkB,B.bfo,B.bbQ,B.aXJ,B.aXu],y.o)
B.b9Q=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bhh=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bmJ=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bgY=x([B.b9Q,B.bhh,B.bmJ],y.S)
B.biw=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.beu=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bl0=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bjm=x([B.biw,B.beu,B.bl0],y.S)
B.bcw=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bhW=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.ber=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bij=x([B.bcw,B.bhW,B.ber],y.S)
B.bbF=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bfF=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bgw=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bjT=x([B.bbF,B.bfF,B.bgw],y.S)
B.bds=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b9d=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b5G=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aVv=x([B.bds,B.b9d,B.b5G],y.S)
B.bgo=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bh2=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bkZ=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aPh=x([B.bgo,B.bh2,B.bkZ],y.S)
B.bkA=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bg4=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bm9=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bgm=x([B.bkA,B.bg4,B.bm9],y.S)
B.b2c=x([B.bgY,B.bjm,B.bij,B.bjT,B.aVv,B.aPh,B.bgm,B.PZ],y.o)
B.bg6=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b5A=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aVx=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bj5=x([B.bg6,B.b5A,B.aVx],y.S)
B.beH=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aXG=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bfy=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.biW=x([B.beH,B.aXG,B.bfy],y.S)
B.beT=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b9z=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.bbl=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.biV=x([B.beT,B.b9z,B.bbl],y.S)
B.bbh=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bm5=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bn4=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.blv=x([B.bbh,B.bm5,B.bn4],y.S)
B.bn7=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bjL=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bkS=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bjM=x([B.bn7,B.bjL,B.bkS],y.S)
B.bdN=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bg_=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.bbu=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b90=x([B.bdN,B.bg_,B.bbu],y.S)
B.bdJ=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.beV=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bgQ=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.bbV=x([B.bdJ,B.beV,B.bgQ],y.S)
B.bmq=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.ar0=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bh7=x([B.Qs,B.bmq,B.ar0],y.S)
B.aDc=x([B.bj5,B.biW,B.biV,B.blv,B.bjM,B.b90,B.bbV,B.bh7],y.o)
B.aVw=x([B.b9m,B.biU,B.b2c,B.aDc],y.M)
B.aW5=x([511,1023,2047,4095],y.t)
B.aYf=x([63,207,243,252],y.t)
B.b5J=x([8,8,4,2],y.t)
B.aCG=x([173,148,140],y.t)
B.aCK=x([176,155,140,135],y.t)
B.aBt=x([180,157,141,134,130],y.t)
B.aJO=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b5N=x([B.aCG,B.aCK,B.aBt,B.aJO],y.S)
B.b82=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b95=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b9s=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Qd=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.bab=x([280,256,256,256,40],y.t)
B.Qx=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.zU=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.bay=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.zW=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.QJ=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.bb0=x([B.HF,B.yn,B.yo],C.Q("B<PS>"))
B.t0=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.bc5=x([254,253,251,247,239,223,191,127],y.t)
B.t5=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.R7=x([A.duB(),A.dut(),A.duI(),A.duG(),A.duD(),A.duC(),A.duE()],y.y)
B.R8=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Rf=x([B.ay,B.Jc,B.cl,B.c0,B.dx,B.eG,B.Jg,B.id,B.Jh,B.Ji,B.Jd,B.Je,B.Jf],C.Q("B<nG>"))
B.D7=new A.lt(0,"whiteIsZero")
B.c2b=new A.lt(1,"blackIsZero")
B.c2i=new A.lt(2,"rgb")
B.D9=new A.lt(3,"palette")
B.c2j=new A.lt(4,"transparencyMask")
B.a8u=new A.lt(5,"cmyk")
B.c2k=new A.lt(6,"yCbCr")
B.c2l=new A.lt(7,"reserved7")
B.c2m=new A.lt(8,"cieLab")
B.c2n=new A.lt(9,"iccLab")
B.c2c=new A.lt(10,"ituLab")
B.c2d=new A.lt(11,"logL")
B.c2e=new A.lt(12,"logLuv")
B.c2f=new A.lt(13,"colorFilterArray")
B.c2g=new A.lt(14,"linearRaw")
B.c2h=new A.lt(15,"depth")
B.D8=new A.lt(16,"unknown")
B.bcB=x([B.D7,B.c2b,B.c2i,B.D9,B.c2j,B.a8u,B.c2k,B.c2l,B.c2m,B.c2n,B.c2c,B.c2d,B.c2e,B.c2f,B.c2g,B.c2h,B.D8],C.Q("B<lt>"))
B.a6g=new A.a3e(0,"source")
B.a6h=new A.a3e(1,"over")
B.bdA=x([B.a6g,B.a6h],C.Q("B<a3e>"))
B.c23=new A.Mh(0,"invalid")
B.a8s=new A.Mh(1,"uint")
B.bY=new A.Mh(2,"int")
B.ot=new A.Mh(3,"float")
B.bdF=x([B.c23,B.a8s,B.bY,B.ot],C.Q("B<Mh>"))
B.bdM=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.RL=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.beq=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.am5=new A.uK(1,"rle")
B.am6=new A.uK(2,"zips")
B.am7=new A.uK(3,"zip")
B.am8=new A.uK(4,"piz")
B.am9=new A.uK(5,"pxr24")
B.ama=new A.uK(6,"b44")
B.amb=new A.uK(7,"b44a")
B.bev=x([B.HG,B.am5,B.am6,B.am7,B.am8,B.am9,B.ama,B.amb],C.Q("B<uK>"))
B.bgK=x([231,120,48,89,115,113,120,152,112],y.t)
B.aDd=x([152,179,64,126,170,118,46,70,95],y.t)
B.bep=x([175,69,143,80,85,82,72,155,103],y.t)
B.aVi=x([56,58,10,171,218,189,17,13,152],y.t)
B.bft=x([114,26,17,163,44,195,21,10,173],y.t)
B.bfY=x([121,24,80,195,26,62,44,64,85],y.t)
B.bfm=x([144,71,10,38,171,213,144,34,26],y.t)
B.bk3=x([170,46,55,19,136,160,33,206,71],y.t)
B.baC=x([63,20,8,114,114,208,12,9,226],y.t)
B.bcu=x([81,40,11,96,182,84,29,16,36],y.t)
B.ar5=x([B.bgK,B.aDd,B.bep,B.aVi,B.bft,B.bfY,B.bfm,B.bk3,B.baC,B.bcu],y.S)
B.b9c=x([134,183,89,137,98,101,106,165,148],y.t)
B.bjy=x([72,187,100,130,157,111,32,75,80],y.t)
B.bgg=x([66,102,167,99,74,62,40,234,128],y.t)
B.aPg=x([41,53,9,178,241,141,26,8,107],y.t)
B.bc6=x([74,43,26,146,73,166,49,23,157],y.t)
B.baY=x([65,38,105,160,51,52,31,115,128],y.t)
B.bba=x([104,79,12,27,217,255,87,17,7],y.t)
B.bem=x([87,68,71,44,114,51,15,186,23],y.t)
B.bj1=x([47,41,14,110,182,183,21,17,194],y.t)
B.bhf=x([66,45,25,102,197,189,23,18,22],y.t)
B.bkT=x([B.b9c,B.bjy,B.bgg,B.aPg,B.bc6,B.baY,B.bba,B.bem,B.bj1,B.bhf],y.S)
B.bgF=x([88,88,147,150,42,46,45,196,205],y.t)
B.bfA=x([43,97,183,117,85,38,35,179,61],y.t)
B.bbr=x([39,53,200,87,26,21,43,232,171],y.t)
B.bdZ=x([56,34,51,104,114,102,29,93,77],y.t)
B.bfd=x([39,28,85,171,58,165,90,98,64],y.t)
B.baO=x([34,22,116,206,23,34,43,166,73],y.t)
B.ar7=x([107,54,32,26,51,1,81,43,31],y.t)
B.bka=x([68,25,106,22,64,171,36,225,114],y.t)
B.b9b=x([34,19,21,102,132,188,16,76,124],y.t)
B.blg=x([62,18,78,95,85,57,50,48,51],y.t)
B.b9L=x([B.bgF,B.bfA,B.bbr,B.bdZ,B.bfd,B.baO,B.ar7,B.bka,B.b9b,B.blg],y.S)
B.bf5=x([193,101,35,159,215,111,89,46,111],y.t)
B.b29=x([60,148,31,172,219,228,21,18,111],y.t)
B.aVs=x([112,113,77,85,179,255,38,120,114],y.t)
B.blc=x([40,42,1,196,245,209,10,25,109],y.t)
B.bdB=x([88,43,29,140,166,213,37,43,154],y.t)
B.baR=x([61,63,30,155,67,45,68,1,209],y.t)
B.bbI=x([100,80,8,43,154,1,51,26,71],y.t)
B.aPl=x([142,78,78,16,255,128,34,197,171],y.t)
B.beE=x([41,40,5,102,211,183,4,1,221],y.t)
B.ba6=x([51,50,17,168,209,192,23,25,82],y.t)
B.b9E=x([B.bf5,B.b29,B.aVs,B.blc,B.bdB,B.baR,B.bbI,B.aPl,B.beE,B.ba6],y.S)
B.bbi=x([138,31,36,171,27,166,38,44,229],y.t)
B.b9A=x([67,87,58,169,82,115,26,59,179],y.t)
B.bi8=x([63,59,90,180,59,166,93,73,154],y.t)
B.bkL=x([40,40,21,116,143,209,34,39,175],y.t)
B.aPt=x([47,15,16,183,34,223,49,45,183],y.t)
B.b3T=x([46,17,33,183,6,98,15,32,183],y.t)
B.bn8=x([57,46,22,24,128,1,54,17,37],y.t)
B.bbO=x([65,32,73,115,28,128,23,128,205],y.t)
B.bgf=x([40,3,9,115,51,192,18,6,223],y.t)
B.bc1=x([87,37,9,115,59,77,64,21,47],y.t)
B.beD=x([B.bbi,B.b9A,B.bi8,B.bkL,B.aPt,B.b3T,B.bn8,B.bbO,B.bgf,B.bc1],y.S)
B.bmp=x([104,55,44,218,9,54,53,130,226],y.t)
B.aXE=x([64,90,70,205,40,41,23,26,57],y.t)
B.bi7=x([54,57,112,184,5,41,38,166,213],y.t)
B.baQ=x([30,34,26,133,152,116,10,32,134],y.t)
B.bgZ=x([39,19,53,221,26,114,32,73,255],y.t)
B.ba2=x([31,9,65,234,2,15,1,118,73],y.t)
B.beB=x([75,32,12,51,192,255,160,43,51],y.t)
B.baW=x([88,31,35,67,102,85,55,186,85],y.t)
B.bcJ=x([56,21,23,111,59,205,45,37,192],y.t)
B.bd1=x([55,38,70,124,73,102,1,34,98],y.t)
B.bmE=x([B.bmp,B.aXE,B.bi7,B.baQ,B.bgZ,B.ba2,B.beB,B.baW,B.bcJ,B.bd1],y.S)
B.bcH=x([125,98,42,88,104,85,117,175,82],y.t)
B.bb_=x([95,84,53,89,128,100,113,101,45],y.t)
B.bfI=x([75,79,123,47,51,128,81,171,1],y.t)
B.aXw=x([57,17,5,71,102,57,53,41,49],y.t)
B.bhQ=x([38,33,13,121,57,73,26,1,85],y.t)
B.bm4=x([41,10,67,138,77,110,90,47,114],y.t)
B.bew=x([115,21,2,10,102,255,166,23,6],y.t)
B.b9f=x([101,29,16,10,85,128,101,196,26],y.t)
B.bbD=x([57,18,10,102,102,213,34,20,43],y.t)
B.bdw=x([117,20,15,36,163,128,68,1,26],y.t)
B.bej=x([B.bcH,B.bb_,B.bfI,B.aXw,B.bhQ,B.bm4,B.bew,B.b9f,B.bbD,B.bdw],y.S)
B.bbZ=x([102,61,71,37,34,53,31,243,192],y.t)
B.blU=x([69,60,71,38,73,119,28,222,37],y.t)
B.bc3=x([68,45,128,34,1,47,11,245,171],y.t)
B.azX=x([62,17,19,70,146,85,55,62,70],y.t)
B.bn0=x([37,43,37,154,100,163,85,160,1],y.t)
B.blz=x([63,9,92,136,28,64,32,201,85],y.t)
B.bjE=x([75,15,9,9,64,255,184,119,16],y.t)
B.b9x=x([86,6,28,5,64,255,25,248,1],y.t)
B.bh8=x([56,8,17,132,137,255,55,116,128],y.t)
B.aWr=x([58,15,20,82,135,57,26,121,40],y.t)
B.bfh=x([B.bbZ,B.blU,B.bc3,B.azX,B.bn0,B.blz,B.bjE,B.b9x,B.bh8,B.aWr],y.S)
B.bfS=x([164,50,31,137,154,133,25,35,218],y.t)
B.b9u=x([51,103,44,131,131,123,31,6,158],y.t)
B.blt=x([86,40,64,135,148,224,45,183,128],y.t)
B.beo=x([22,26,17,131,240,154,14,1,209],y.t)
B.b2g=x([45,16,21,91,64,222,7,1,197],y.t)
B.bkM=x([56,21,39,155,60,138,23,102,213],y.t)
B.bmz=x([83,12,13,54,192,255,68,47,28],y.t)
B.bgh=x([85,26,85,85,128,128,32,146,171],y.t)
B.be5=x([18,11,7,63,144,171,4,4,246],y.t)
B.b9M=x([35,27,10,146,174,171,12,26,128],y.t)
B.bdO=x([B.bfS,B.b9u,B.blt,B.beo,B.b2g,B.bkM,B.bmz,B.bgh,B.be5,B.b9M],y.S)
B.biR=x([190,80,35,99,180,80,126,54,45],y.t)
B.bk2=x([85,126,47,87,176,51,41,20,32],y.t)
B.bi0=x([101,75,128,139,118,146,116,128,85],y.t)
B.bjv=x([56,41,15,176,236,85,37,9,62],y.t)
B.aXj=x([71,30,17,119,118,255,17,18,138],y.t)
B.bfg=x([101,38,60,138,55,70,43,26,142],y.t)
B.bdU=x([146,36,19,30,171,255,97,27,20],y.t)
B.bgC=x([138,45,61,62,219,1,81,188,64],y.t)
B.bld=x([32,41,20,117,151,142,20,21,163],y.t)
B.bk5=x([112,19,12,61,195,128,48,4,24],y.t)
B.bii=x([B.biR,B.bk2,B.bi0,B.bjv,B.aXj,B.bfg,B.bdU,B.bgC,B.bld,B.bk5],y.S)
B.beC=x([B.ar5,B.bkT,B.b9L,B.b9E,B.beD,B.bmE,B.bej,B.bfh,B.bdO,B.bii],y.o)
B.vq=new A.p4(0,"none")
B.iN=new A.p4(1,"palette")
B.a8r=new A.p4(2,"rgb")
B.c1V=new A.p4(3,"gray")
B.c1W=new A.p4(4,"reserved4")
B.c1X=new A.p4(5,"reserved5")
B.c1Y=new A.p4(6,"reserved6")
B.c1Z=new A.p4(7,"reserved7")
B.c2_=new A.p4(8,"reserved8")
B.iO=new A.p4(9,"paletteRle")
B.a8q=new A.p4(10,"rgbRle")
B.c1U=new A.p4(11,"grayRle")
B.beM=x([B.vq,B.iN,B.a8r,B.c1V,B.c1W,B.c1X,B.c1Y,B.c1Z,B.c2_,B.iO,B.a8q,B.c1U],C.Q("B<p4>"))
B.bfH=x([A.dul(),A.dus(),A.duu(),A.dun(),A.duq(),A.duw(),A.dup(),A.duv(),A.dum(),A.duo()],y.y)
B.zM=x([8,0,8,0],y.t)
B.aXz=x([5,3,5,3],y.t)
B.aPq=x([3,5,3,5],y.t)
B.JN=x([0,8,0,8],y.t)
B.P6=x([4,4,4,4],y.t)
B.aVq=x([4,4,0,0],y.t)
B.SH=x([B.zM,B.aXz,B.aPq,B.JN,B.zM,B.P6,B.aVq,B.JN],y.S)
B.ST=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.th=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.SY=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.T1=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.ti=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.T9=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.TK=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bRR=new A.Eq(0,"none")
B.bRS=new A.Eq(1,"sub")
B.bRT=new A.Eq(2,"up")
B.bRU=new A.Eq(3,"average")
B.bRV=new A.Eq(4,"paeth")
B.TO=x([B.bRR,B.bRS,B.bRT,B.bRU,B.bRV],C.Q("B<Eq>"))
B.hy=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.nl=x([0,1,3,7,15,31,63,127,255],y.t)
B.A8=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.f2=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.la=x([B.f2,B.f2,B.f2],y.S)
B.bdY=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bmf=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b8U=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bez=x([B.bdY,B.bmf,B.b8U],y.S)
B.bcy=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.bbS=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.UF=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9r=x([B.bcy,B.bbS,B.UF],y.S)
B.bln=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bh0=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Uh=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bjA=x([B.bln,B.bh0,B.Uh],y.S)
B.Ra=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.baq=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bfX=x([B.Ra,B.baq,B.f2],y.S)
B.zw=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bfM=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.baG=x([B.zw,B.bfM,B.Uh],y.S)
B.aVd=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.bcq=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.tr=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bdD=x([B.aVd,B.bcq,B.tr],y.S)
B.bbB=x([B.la,B.bez,B.b9r,B.bjA,B.bfX,B.baG,B.bdD,B.la],y.o)
B.aDa=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bdR=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bi6=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bk6=x([B.aDa,B.bdR,B.bi6],y.S)
B.Ah=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b92=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b2h=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bgW=x([B.Ah,B.b92,B.b2h],y.S)
B.bc0=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.blf=x([B.Ra,B.bc0,B.f2],y.S)
B.bkg=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bfK=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bfp=x([B.bkg,B.bfK,B.f2],y.S)
B.aZT=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aPi=x([B.zw,B.aZT,B.f2],y.S)
B.UN=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b2f=x([B.UN,B.UF,B.f2],y.S)
B.bgP=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Rm=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aZQ=x([B.bgP,B.Rm,B.tr],y.S)
B.aVk=x([B.bk6,B.bgW,B.blf,B.bfp,B.aPi,B.b2f,B.aZQ,B.la],y.o)
B.bik=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.ba9=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bjD=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.baD=x([B.bik,B.ba9,B.bjD],y.S)
B.bau=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bgN=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bda=x([B.zw,B.bau,B.bgN],y.S)
B.biO=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.bam=x([B.UN,B.biO,B.f2],y.S)
B.bjO=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.bar=x([B.Ah,B.bjO,B.tr],y.S)
B.UO=x([B.f2,B.tr,B.f2],y.S)
B.aVh=x([B.baD,B.bda,B.bam,B.bar,B.UO,B.la,B.la,B.la],y.o)
B.bcp=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.baZ=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.ba4=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bdj=x([B.bcp,B.baZ,B.ba4],y.S)
B.aS2=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bkz=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.baF=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bky=x([B.aS2,B.bkz,B.baF],y.S)
B.bmU=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b9Z=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aZP=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bga=x([B.bmU,B.b9Z,B.aZP],y.S)
B.bmt=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bf6=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bfe=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b7z=x([B.bmt,B.bf6,B.bfe],y.S)
B.b8P=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.bcG=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bjb=x([B.b8P,B.bcG,B.Ah],y.S)
B.aZI=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bml=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.bbd=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.azW=x([B.aZI,B.bml,B.bbd],y.S)
B.bn1=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.bap=x([B.bn1,B.Rm,B.f2],y.S)
B.aZO=x([B.bdj,B.bky,B.bga,B.b7z,B.bjb,B.azW,B.bap,B.UO],y.o)
B.bjV=x([B.bbB,B.aVk,B.aVh,B.aZO],y.M)
B.ab8=new A.mW(1,"rle8")
B.abd=new A.mW(2,"rle4")
B.abe=new A.mW(4,"jpeg")
B.abf=new A.mW(5,"png")
B.abg=new A.mW(7,"reserved7")
B.abh=new A.mW(8,"reserved8")
B.abi=new A.mW(9,"reserved9")
B.ab9=new A.mW(10,"reserved10")
B.aba=new A.mW(11,"cmyk")
B.abb=new A.mW(12,"cmykRle8")
B.abc=new A.mW(13,"cmykRle4")
B.Ui=x([B.EJ,B.ab8,B.abd,B.wC,B.abe,B.abf,B.wD,B.abg,B.abh,B.abi,B.ab9,B.aba,B.abb,B.abc],C.Q("B<mW>"))
B.Ab=x([0,128,192,224,240,248,252,254,255],y.t)
B.Uy=x([137,80,78,71,13,10,26,10],y.t)
B.Ac=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bks=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bkE=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a98=new A.Mw(0,"predictor")
B.c4c=new A.Mw(1,"crossColor")
B.c4d=new A.Mw(2,"subtractGreen")
B.a99=new A.Mw(3,"colorIndexing")
B.bl7=x([B.a98,B.c4c,B.c4d,B.a99],C.Q("B<Mw>"))
B.f3=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.blP=x([A.dux(),A.dur(),A.duH(),A.duF(),A.duz(),A.duy(),A.duA()],y.y)
B.UZ=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bm_=x([null,A.dv0(),A.dv1(),A.dv_()],C.Q("B<~(y,y,y,y,y,dP)?>"))
B.V7=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.tG=x([0,36,72,109,145,182,218,255],y.t)
B.fX=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bmh=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jw=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bS6=new A.vs(0,"bitmap")
B.a6t=new A.vs(1,"grayscale")
B.bS7=new A.vs(2,"indexed")
B.a6u=new A.vs(3,"rgb")
B.a6v=new A.vs(4,"cmyk")
B.bS8=new A.vs(5,"multiChannel")
B.bS9=new A.vs(6,"duoTone")
B.a6w=new A.vs(7,"lab")
B.bmk=x([B.bS6,B.a6t,B.bS7,B.a6u,B.a6v,B.bS8,B.bS9,B.a6w],C.Q("B<vs>"))
B.bmG=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.tK=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aJK=x([2,6,2,6],y.t)
B.aZL=x([6,2,6,2],y.t)
B.aJI=x([2,2,6,6],y.t)
B.aD8=x([1,3,3,9],y.t)
B.aVn=x([4,0,12,0],y.t)
B.aPn=x([3,1,9,3],y.t)
B.b5I=x([8,8,0,0],y.t)
B.aVo=x([4,12,0,0],y.t)
B.aCC=x([16,0,0,0],y.t)
B.azp=x([12,4,0,0],y.t)
B.aZM=x([6,6,2,2],y.t)
B.aPr=x([3,9,1,3],y.t)
B.azo=x([12,0,4,0],y.t)
B.b8S=x([9,3,3,1],y.t)
B.dO=x([B.P6,B.aJK,B.zM,B.aZL,B.aJI,B.aD8,B.aVn,B.aPn,B.b5I,B.aVo,B.aCC,B.azp,B.aZM,B.aPr,B.azo,B.b8S],y.S)
B.lb=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bHE={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.a_s=new C.q(B.bHE,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.Q("q<f,y>"))
B.AC=new C.aj([34665,"exif",40965,"interop",34853,"gps"],C.Q("aj<y,f>"))
B.a1s=new C.aj([B.f_,1,B.fn,3,B.fo,15,B.aL,255,B.cW,65535,B.i9,4294967295,B.je,127,B.jf,32767,B.jg,2147483647,B.hs,1,B.i8,1,B.jd,1],C.Q("aj<nE,y>"))
B.o2=new A.Er(0,"invalid")
B.a6k=new A.Er(1,"pbm")
B.a6l=new A.Er(2,"pgm2")
B.BK=new A.Er(3,"pgm5")
B.a6m=new A.Er(4,"ppm3")
B.BL=new A.Er(5,"ppm6")
B.D6=new A.tU(0,"bilevel")
B.c24=new A.tU(1,"gray4bit")
B.c25=new A.tU(2,"gray")
B.c26=new A.tU(3,"grayAlpha")
B.c27=new A.tU(4,"palette")
B.a8t=new A.tU(5,"rgb")
B.c28=new A.tU(6,"rgba")
B.c29=new A.tU(7,"yCbCrSub")
B.vt=new A.tU(8,"generic")
B.c2a=new A.tU(9,"invalid")
B.oy=new A.U9(0,"undefined")
B.DI=new A.U9(1,"lossy")
B.vC=new A.U9(2,"lossless")
B.c4T=new A.U9(3,"animated")
B.vS=new A.UF(0,"none")
B.c7q=new A.UF(1,"partial")
B.c7r=new A.UF(2,"full")
B.oC=new A.UF(3,"finish")})();(function staticFields(){$.x3=C.cL()
$.cGF=null
$.cSe=!1
$.cSf=C.b([A.cIA(),A.duJ(),A.duO(),A.duP(),A.duQ(),A.duR(),A.duS(),A.duT(),A.duU(),A.duV(),A.duK(),A.duL(),A.duM(),A.duN(),A.cIA(),A.cIA()],C.Q("B<y(rI,y,y)>"))
$.iy=null
$.cN_=C.cL()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dAn","d04",()=>A.cGl(B.t5,B.Nq,257,286,15))
x($,"dAm","d03",()=>A.cGl(B.R8,B.t0,0,30,15))
x($,"dAl","d02",()=>A.cGl(null,B.aJN,0,19,7))
x($,"dwT","cZ8",()=>A.ao0(B.bmh))
x($,"dwS","cZ7",()=>A.ao0(B.b95))
x($,"dEb","cBi",()=>{var v=null,u="ISOSpeed"
return C.F([11,A.b7("ProcessingSoftware",B.cl,v),254,A.b7("SubfileType",B.dx,1),255,A.b7("OldSubfileType",B.dx,1),256,A.b7("ImageWidth",B.dx,1),257,A.b7("ImageLength",B.dx,1),258,A.b7("BitsPerSample",B.c0,1),259,A.b7("Compression",B.c0,1),262,A.b7("PhotometricInterpretation",B.c0,1),263,A.b7("Thresholding",B.c0,1),264,A.b7("CellWidth",B.c0,1),265,A.b7("CellLength",B.c0,1),266,A.b7("FillOrder",B.c0,1),269,A.b7("DocumentName",B.cl,v),270,A.b7("ImageDescription",B.cl,v),271,A.b7("Make",B.cl,v),272,A.b7("Model",B.cl,v),273,A.b7("StripOffsets",B.dx,v),274,A.b7("Orientation",B.c0,1),277,A.b7("SamplesPerPixel",B.c0,1),278,A.b7("RowsPerStrip",B.dx,1),279,A.b7("StripByteCounts",B.dx,1),280,A.b7("MinSampleValue",B.c0,1),281,A.b7("MaxSampleValue",B.c0,1),282,A.b7("XResolution",B.eG,1),283,A.b7("YResolution",B.eG,1),284,A.b7("PlanarConfiguration",B.c0,1),285,A.b7("PageName",B.cl,v),286,A.b7("XPosition",B.eG,1),287,A.b7("YPosition",B.eG,1),290,A.b7("GrayResponseUnit",B.c0,1),291,A.b7("GrayResponseCurve",B.ay,v),292,A.b7("T4Options",B.ay,v),293,A.b7("T6Options",B.ay,v),296,A.b7("ResolutionUnit",B.c0,1),297,A.b7("PageNumber",B.c0,2),300,A.b7("ColorResponseUnit",B.ay,v),301,A.b7("TransferFunction",B.c0,768),305,A.b7("Software",B.cl,v),306,A.b7("DateTime",B.cl,v),315,A.b7("Artist",B.cl,v),316,A.b7("HostComputer",B.cl,v),317,A.b7("Predictor",B.c0,1),318,A.b7("WhitePoint",B.eG,2),319,A.b7("PrimaryChromaticities",B.eG,6),320,A.b7("ColorMap",B.c0,v),321,A.b7("HalftoneHints",B.c0,2),322,A.b7("TileWidth",B.dx,1),323,A.b7("TileLength",B.dx,1),324,A.b7("TileOffsets",B.dx,v),325,A.b7("TileByteCounts",B.ay,v),326,A.b7("BadFaxLines",B.ay,v),327,A.b7("CleanFaxData",B.ay,v),328,A.b7("ConsecutiveBadFaxLines",B.ay,v),332,A.b7("InkSet",B.ay,v),333,A.b7("InkNames",B.ay,v),334,A.b7("NumberofInks",B.ay,v),336,A.b7("DotRange",B.ay,v),337,A.b7("TargetPrinter",B.cl,v),338,A.b7("ExtraSamples",B.ay,v),339,A.b7("SampleFormat",B.c0,1),340,A.b7("SMinSampleValue",B.ay,v),341,A.b7("SMaxSampleValue",B.ay,v),342,A.b7("TransferRange",B.ay,v),343,A.b7("ClipPath",B.ay,v),512,A.b7("JPEGProc",B.ay,v),513,A.b7("JPEGInterchangeFormat",B.ay,v),514,A.b7("JPEGInterchangeFormatLength",B.ay,v),529,A.b7("YCbCrCoefficients",B.eG,3),530,A.b7("YCbCrSubSampling",B.c0,1),531,A.b7("YCbCrPositioning",B.c0,1),532,A.b7("ReferenceBlackWhite",B.eG,6),700,A.b7("ApplicationNotes",B.c0,1),18246,A.b7("Rating",B.c0,1),33421,A.b7("CFARepeatPatternDim",B.ay,v),33422,A.b7("CFAPattern",B.ay,v),33423,A.b7("BatteryLevel",B.ay,v),33432,A.b7("Copyright",B.cl,v),33434,A.b7("ExposureTime",B.eG,1),33437,A.b7("FNumber",B.eG,v),33723,A.b7("IPTC-NAA",B.dx,1),34665,A.b7("ExifOffset",B.ay,v),34675,A.b7("InterColorProfile",B.ay,v),34850,A.b7("ExposureProgram",B.c0,1),34852,A.b7("SpectralSensitivity",B.cl,v),34853,A.b7("GPSOffset",B.ay,v),34855,A.b7(u,B.dx,1),34856,A.b7("OECF",B.ay,v),34864,A.b7("SensitivityType",B.c0,1),34866,A.b7("RecommendedExposureIndex",B.dx,1),34867,A.b7(u,B.dx,1),36864,A.b7("ExifVersion",B.id,v),36867,A.b7("DateTimeOriginal",B.cl,v),36868,A.b7("DateTimeDigitized",B.cl,v),36880,A.b7("OffsetTime",B.cl,v),36881,A.b7("OffsetTimeOriginal",B.cl,v),36882,A.b7("OffsetTimeDigitized",B.cl,v),37121,A.b7("ComponentsConfiguration",B.id,v),37122,A.b7("CompressedBitsPerPixel",B.ay,v),37377,A.b7("ShutterSpeedValue",B.ay,v),37378,A.b7("ApertureValue",B.ay,v),37379,A.b7("BrightnessValue",B.ay,v),37380,A.b7("ExposureBiasValue",B.ay,v),37381,A.b7("MaxApertureValue",B.ay,v),37382,A.b7("SubjectDistance",B.ay,v),37383,A.b7("MeteringMode",B.ay,v),37384,A.b7("LightSource",B.ay,v),37385,A.b7("Flash",B.ay,v),37386,A.b7("FocalLength",B.ay,v),37396,A.b7("SubjectArea",B.ay,v),37500,A.b7("MakerNote",B.id,v),37510,A.b7("UserComment",B.id,v),37520,A.b7("SubSecTime",B.ay,v),37521,A.b7("SubSecTimeOriginal",B.ay,v),37522,A.b7("SubSecTimeDigitized",B.ay,v),40091,A.b7("XPTitle",B.ay,v),40092,A.b7("XPComment",B.ay,v),40093,A.b7("XPAuthor",B.ay,v),40094,A.b7("XPKeywords",B.ay,v),40095,A.b7("XPSubject",B.ay,v),40960,A.b7("FlashPixVersion",B.ay,v),40961,A.b7("ColorSpace",B.c0,1),40962,A.b7("ExifImageWidth",B.c0,1),40963,A.b7("ExifImageLength",B.c0,1),40964,A.b7("RelatedSoundFile",B.ay,v),40965,A.b7("InteroperabilityOffset",B.ay,v),41483,A.b7("FlashEnergy",B.ay,v),41484,A.b7("SpatialFrequencyResponse",B.ay,v),41486,A.b7("FocalPlaneXResolution",B.ay,v),41487,A.b7("FocalPlaneYResolution",B.ay,v),41488,A.b7("FocalPlaneResolutionUnit",B.ay,v),41492,A.b7("SubjectLocation",B.ay,v),41493,A.b7("ExposureIndex",B.ay,v),41495,A.b7("SensingMethod",B.ay,v),41728,A.b7("FileSource",B.ay,v),41729,A.b7("SceneType",B.ay,v),41730,A.b7("CVAPattern",B.ay,v),41985,A.b7("CustomRendered",B.ay,v),41986,A.b7("ExposureMode",B.ay,v),41987,A.b7("WhiteBalance",B.ay,v),41988,A.b7("DigitalZoomRatio",B.ay,v),41989,A.b7("FocalLengthIn35mmFilm",B.ay,v),41990,A.b7("SceneCaptureType",B.ay,v),41991,A.b7("GainControl",B.ay,v),41992,A.b7("Contrast",B.ay,v),41993,A.b7("Saturation",B.ay,v),41994,A.b7("Sharpness",B.ay,v),41995,A.b7("DeviceSettingDescription",B.ay,v),41996,A.b7("SubjectDistanceRange",B.ay,v),42016,A.b7("ImageUniqueID",B.ay,v),42032,A.b7("CameraOwnerName",B.cl,v),42033,A.b7("BodySerialNumber",B.cl,v),42034,A.b7("LensSpecification",B.ay,v),42035,A.b7("LensMake",B.cl,v),42036,A.b7("LensModel",B.cl,v),42037,A.b7("LensSerialNumber",B.cl,v),42240,A.b7("Gamma",B.eG,1),50341,A.b7("PrintIM",B.ay,v),59932,A.b7("Padding",B.ay,v),59933,A.b7("OffsetSchema",B.ay,v),65e3,A.b7("OwnerName",B.cl,v),65001,A.b7("SerialNumber",B.cl,v)],y.p,C.Q("am_"))})
w($,"dzz","aT_",()=>C.K2(511))
w($,"dzA","cAZ",()=>C.K2(511))
w($,"dzC","cB_",()=>A.cP9(2041))
w($,"dzD","cB0",()=>A.cP9(225))
w($,"dzB","qM",()=>C.K2(766))
x($,"dya","cZP",()=>A.cNP(0,0,0))
x($,"dAR","pq",()=>C.K2(1))
x($,"dAS","qO",()=>A.d93(D.W.gal($.pq()),0,null))
x($,"dAK","pp",()=>A.daT(1))
x($,"dAL","qN",()=>J.d2F(D.dC.gal($.pp()),0,null))
x($,"dAM","ir",()=>C.daW(1))
x($,"dAO","mh",()=>J.cBu(D.cu.gal($.ir()),0,null))
x($,"dAN","Gk",()=>A.d7E(D.cu.gal($.ir())))
x($,"dAH","aT2",()=>C.cE5(1))
x($,"dAI","cB2",()=>A.cRW(D.dk.gal($.aT2()),0))
x($,"dAF","cJe",()=>C.bfp(1))
x($,"dAG","d0k",()=>A.cRW(D.hC.gal($.cJe()),0))
x($,"dAP","cJf",()=>A.dfp(1))
x($,"dAQ","d0m",()=>{var v=$.cJf()
return A.d7F(v.gal(v))})})()};
(a=>{a["X1mumvqWFwTMmGunEEp+jYYbO9c="]=a.current})($__dart_deferred_initializers__);