((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
ak5(d){var x=new A.b0w()
x.aES(d)
return x},
b0w:function b0w(){this.a=$
this.b=0
this.c=2147483647},
bnO:function bnO(){},
clJ:function clJ(){},
bnP:function bnP(){},
clK:function clK(){},
cY6(d,e,f,g){var x=A.cyE(),w=A.cyE(),v=A.cyE(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aTc(d,f,x,w,v,u,t,s)
x.aKX(e,g)
x.aKW(B.nU)
return x},
cEa(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cyE(){return new A.bMO()},
d8o(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d8p(r,s)
v&2&&C.J(d)
d[t]=r}},
d8p(d,e){var x,w=0
do{x=A.q_(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.q_(w,1)},
cKX(d){return d<256?B.NJ[d]:B.NJ[256+A.q_(d,7)]},
cyV(d,e,f,g,h){return new A.cfK(d,e,f,g,h)},
q_(d,e){if(d>=0)return D.i.mR(d,e)
else return D.i.mR(d,e)+D.i.ee(2,(~e>>>0)+65536&65535)},
Su:function Su(d,e){this.a=d
this.b=e},
aTc:function aTc(d,e,f,g,h,i,j,k){var _=this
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
_.ak=_.ao=_.a8=_.a4=_.D=_.bB=_.bP=_.y2=_.y1=_.xr=$},
t4:function t4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bMO:function bMO(){this.c=this.b=this.a=$},
cfK:function cfK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1C:function b1C(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bnN:function bnN(){},
awz:function awz(){},
adR:function adR(d,e){this.a=d
this.b=e},
akK(d,e,f,g){var x,w,v=new A.b1I(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cu(d))
x=J.dN(D.U.gan(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b1I:function b1I(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b1J:function b1J(){},
cwX(d,e){var x=e==null?32768:e
return new A.aoE(new Uint8Array(x),d)},
aoE:function aoE(d,e){this.b=0
this.c=d
this.a=e},
b9s:function b9s(){},
aQu:function aQu(d,e){this.a=d
this.b=e},
il:function il(d){this.a=-1
this.b=d},
N_:function N_(d){this.a=d},
N0:function N0(d){this.a=d},
N1:function N1(d){this.a=d},
N2:function N2(d){this.a=d},
N3:function N3(d){this.a=d},
N4:function N4(d){this.a=d},
N6:function N6(d,e){this.a=d
this.b=e},
N7:function N7(d){this.a=d},
N8:function N8(d,e){this.a=d
this.b=e},
N9:function N9(d){this.a=d},
Na:function Na(d,e){this.a=d
this.b=e},
cX_(d,e,f,g){var x=new A.FJ(new Uint8Array(4))
x.aEI(d,e,f,g)
return x},
y2:function y2(d){this.a=d},
aeH:function aeH(d){this.a=d},
FJ:function FJ(d){this.a=d},
aM4(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.ZO.h(0,f)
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
case 1:return D.k.I(D.k.aB(d,0,1)*3)
case 2:return D.k.I(D.k.aB(d,0,1)*15)
case 3:return D.k.I(D.k.aB(d,0,1)*255)
case 4:return D.k.I(D.k.aB(d,0,1)*65535)
case 5:return D.k.I(D.k.aB(d,0,1)*4294967295)
case 6:return D.k.I(d<0?D.k.aB(d,-1,1)*128:D.k.aB(d,-1,1)*127)
case 7:return D.k.I(d<0?D.k.aB(d,-1,1)*32768:D.k.aB(d,-1,1)*32767)
case 8:return D.k.I(d<0?D.k.aB(d,-1,1)*2147483648:D.k.aB(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
ne:function ne(d,e){this.a=d
this.b=e},
adz:function adz(d,e){this.a=d
this.b=e},
Xz(d){var x=new A.NY(C.P(y.N,y.P))
x.aET(d)
return x},
cvN(d){var x=new A.NY(C.P(y.N,y.P))
x.mJ(0,d)
return x},
NY:function NY(d){this.a=d},
aAl:function aAl(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ai5(d,e)},
ai5:function ai5(d,e){this.a=d
this.b=e},
tQ:function tQ(d){this.a=d},
b0L:function b0L(d){this.a=d},
cFY(d){var x=new A.qp(C.P(y.p,y.r),new A.tQ(C.P(y.N,y.P)))
x.b8t(d)
return x},
qp:function qp(d,e){this.a=d
this.b=e},
b0M:function b0M(d){this.a=d},
b0N:function b0N(d){this.a=d},
cG4(d,e){var x=new A.Hn(new Uint16Array(e))
x.aEY(d,e)
return x},
cG_(d,e){var x=new A.w2(new Uint32Array(e))
x.aEV(d,e)
return x},
cG0(d,e){var x,w=J.ht(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Qm(d.aa(),d.aa())
return new A.Hj(w)},
cG3(d,e){var x=new A.Hm(new Int16Array(e))
x.aEX(d,e)
return x},
cG1(d,e){var x=new A.Hk(new Int32Array(e))
x.aEW(d,e)
return x},
cG2(d,e){var x,w,v,u,t=J.ht(e,y.i)
for(x=0;x<e;++x){w=d.aa()
v=$.i2()
v.$flags&2&&C.J(v)
v[0]=w
w=$.lO()
u=w[0]
v[0]=d.aa()
t[x]=new A.Qm(u,w[0])}return new A.Hl(t)},
cG5(d,e){var x=new A.Ox(new Float32Array(e))
x.aEZ(d,e)
return x},
cFZ(d,e){var x=new A.Ow(new Float64Array(e))
x.aEU(d,e)
return x},
nh:function nh(d,e){this.a=d
this.b=e},
kr:function kr(){},
yG:function yG(d){this.a=d},
Hi:function Hi(d){this.a=d},
Hn:function Hn(d){this.a=d},
w2:function w2(d){this.a=d},
Hj:function Hj(d){this.a=d},
C2:function C2(d){this.a=d},
Hm:function Hm(d){this.a=d},
Hk:function Hk(d){this.a=d},
Hl:function Hl(d){this.a=d},
Ox:function Ox(d){this.a=d},
Ow:function Ow(d){this.a=d},
Oy:function Oy(d){this.a=d},
cD6(d){var x,w,v=new A.aPf()
if(!A.cuV(d))C.aK(A.ck("Not a bitmap file."))
d.d+=2
x=d.aa()
w=$.i2()
w.$flags&2&&C.J(w)
w[0]=x
x=$.lO()
d.d+=4
w[0]=d.aa()
v.b=x[0]
return v},
cuV(d){if(d.c-d.d<2)return!1
return A.cC(d,null,0).au()===19778},
cW2(d,e){var x,w,v,u,t=e==null?A.cD6(d):e,s=d.d,r=d.aa(),q=d.aa(),p=$.i2()
p.$flags&2&&C.J(p)
p[0]=q
q=$.lO()
x=q[0]
p[0]=d.aa()
q=q[0]
w=d.au()
v=d.au()
u=B.RJ[d.aa()]
d.aa()
p[0]=d.aa()
p[0]=d.aa()
p=d.aa()
d.aa()
s=new A.Fm(t,x,q,r,w,v,u,p,s)
s.a6m(d,e)
return s},
mk:function mk(d,e){this.a=d
this.b=e},
aPf:function aPf(){this.b=$},
Fm:function Fm(d,e,f,g,h,i,j,k,l){var _=this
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
VF:function VF(d){this.a=$
this.b=null
this.c=d},
aPe:function aPe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aTm:function aTm(d){this.a=$
this.b=null
this.c=d},
aSV:function aSV(){},
aSZ:function aSZ(){},
aid:function aid(d){this.c=d},
akN:function akN(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
O1:function O1(d,e){this.a=d
this.b=e},
Gt:function Gt(d,e){this.a=d
this.b=e},
aie:function aie(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cER(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b1O(f,e)
case 2:return new A.akP(f,g==null?1:g,e)
case 3:return new A.akP(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b1M(f,x,e)
w.aF3(e,f,x)
return w
case 5:return new A.b1N(f,g==null?16:g,e)
case 6:return new A.akN(f,g==null?32:g,!1,e)
case 7:return new A.akN(f,g==null?32:g,!0,e)
default:throw C.t(A.ck("Invalid compression type: "+d.k(0)))}},
tG:function tG(d,e){this.a=d
this.b=e},
aWA:function aWA(){},
b1L:function b1L(){},
cZl(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.ck("Incomplete huffman data"))
return}x=d.d
w=d.aa()
v=d.aa()
d.d+=4
u=d.aa()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.ck("Invalid huffman table size"))
d.d+=4
s=C.c9(65537,0,!1,y.p)
r=J.k3(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.aif()
A.cZm(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.ck("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cZi(s,w,v,r)
A.cZk(s,r,d,u,v,g,f)},
cZk(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.c([0,0],y.t),n=f.d+D.i.b6(g+7,8)
for(x=0;f.d<n;){A.cvP(o,f)
for(;w=o[1],w>=14;){v=e[D.i.mR(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cvQ(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.ck(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cvP(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.mR(o[0],w)&D.i.ee(1,s)-1)>>>0){o[1]=w
r=A.cvQ(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.ck(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.ew(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cvQ(v.b,h,o,f,j,x,i)}else throw C.t(A.ck(p))}if(x!==i)throw C.t(A.ck("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cvQ(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cvP(f,g)
x=f[1]-8
f[1]=x
w=D.i.mR(f[0],x)&255
if(i+w>j)throw C.t(A.ck(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.J(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.J(h)
h[i]=d}else throw C.t(A.ck(s))
i=t}return i},
cZi(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ie(u,t)!==0)throw C.t(A.ck(n))
if(t>14){s=g[D.i.fN(u,t-14)]
if(s.a!==0)throw C.t(A.ck(n))
v=++s.b
r=s.c
if(r!=null){v=C.c9(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.c([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.ew(u,v)
for(p=D.i.ew(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.ck(n))
s.a=t
s.b=e}}}},
cZm(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.c([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.ck(s))
w=A.cES(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.ck(s))
v=A.cES(8,p,d)+6
if(f+v>x)throw C.t(A.ck(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.ck(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cZj(h)},
cZj(d){var x,w,v,u,t,s=C.c9(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cvP(d,e){d[0]=((d[0]<<8|e.cr())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cES(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.mR(e[0],x)&D.i.ee(1,d)-1)>>>0},
aif:function aif(){this.b=this.a=0
this.c=null},
cZn(d){var x=new A.aig(C.c([],y.m))
x.a6o(d)
return x},
cZo(d){var x=A.d9(d,!1,null,0)
if(x.aa()!==20000630)return!1
if(x.cr()!==2)return!1
if((x.q7()&4294967289)>>>0!==0)return!1
return!0},
aig:function aig(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cGn(d,e,f){var x=new A.akO(d,C.c([],y.Q),C.P(y.N,y.n),B.Fg,e)
x.aEN(d,e,f)
return x},
XF:function XF(){},
aWC:function aWC(d,e){this.a=d
this.b=e},
akO:function akO(d,e,f,g,h){var _=this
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
b1M:function b1M(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aEv:function aEv(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b1N:function b1N(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b1O:function b1O(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
akP:function akP(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aWB:function aWB(){this.a=null},
cFA(d){var x=new Uint8Array(d*3)
return new A.Yq(A.d_h(d),d,null,new A.ub(x,d,3))},
d_g(d){return new A.Yq(d.a,d.b,d.c,A.cHO(d.d))},
d_h(d){var x
for(x=1;x<=8;++x)if(D.i.ee(1,x)>=d)return x
return 0},
Yq:function Yq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Yr:function Yr(){},
akQ:function akQ(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
ajq:function ajq(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b__:function b__(){var _=this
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
cFU(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.an3[x]===B.FY)return null
w=d.au()
v=J.ht(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.akn(d.aa(),d.aa())}return new A.b0I(w,v)},
Os:function Os(d,e){this.a=d
this.b=e},
b0I:function b0I(d,e){this.d=d
this.e=e},
akn:function akn(d,e){this.d=d
this.e=e},
b0H:function b0H(d,e,f,g,h,i,j,k,l){var _=this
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
akm:function akm(){this.b=this.a=null},
aeN:function aeN(d,e,f){this.e=d
this.f=e
this.r=f},
H4:function H4(){},
H5:function H5(d){this.a=d},
YJ:function YJ(d){this.a=d},
b29:function b29(){this.d=null},
Cr:function Cr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b2c(){var x=C.c9(4,null,!1,y.a7),w=C.c([],y.j),v=y.bT,u=J.wd(0,v)
v=J.wd(0,v)
return new A.b2b(new A.NY(C.P(y.N,y.P)),x,w,u,v,C.c([],y.E))},
b2b:function b2b(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b2d:function b2d(d,e){this.a=d
this.b=e},
SZ:function SZ(d){this.a=d
this.b=0},
al_:function al_(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b2f:function b2f(){this.b=this.a=0},
b2g:function b2g(){this.r=this.f=$},
al0:function al0(d,e,f,g,h,i,j,k){var _=this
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
P7:function P7(){},
Q3:function Q3(d,e){this.a=d
this.b=e},
a0p:function a0p(d,e){this.a=d
this.b=e},
a0r:function a0r(){},
akR:function akR(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cwv(){var x=y.N
return new A.b1P(C.P(x,x),C.c([],y.d),C.c([],y.t))},
CY:function CY(d,e){this.a=d
this.b=e},
bbx:function bbx(){},
b1P:function b1P(d,e,f){var _=this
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
a0q:function a0q(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
CZ:function CZ(d,e){this.a=d
this.b=e},
Jb:function Jb(d){this.b=this.a=0
this.e=d},
bby:function bby(d){this.b=this.a=null
this.c=d},
bbz:function bbz(){},
apR:function apR(){this.a=null},
apS:function apS(){this.a=null},
wI:function wI(){},
apU:function apU(){this.a=null},
apV:function apV(){this.a=null},
apY:function apY(){this.a=null},
apZ:function apZ(){this.a=null},
a0D:function a0D(d){this.b=d},
apX:function apX(){this.c=null},
bcg:function bcg(){var _=this
_.w=_.r=_.f=_.e=$},
Qc:function Qc(d){this.a=d
this.c=null},
cxj(d){var x=new A.bci(C.P(y.p,y.a2))
x.aFk(d)
return x},
cxn(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.I(D.k.aB((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bcj(d,e){if(e===0)return 0
return D.i.I(D.i.aB(D.k.I(255*(1-(1-d/255)/(e/255))),0,255))},
bcl(d,e){return D.i.I(D.i.aB(d+e-255,0,255))},
cxp(d,e){return D.i.I(D.i.aB(255-(255-e)*(255-d),0,255))},
bck(d,e){if(e===255)return 255
return D.k.I(D.k.aB(d/255/(1-e/255)*255,0,255))},
cxq(d,e){var x=d/255,w=e/255,v=1-w
return D.k.ad(255*(v*w*x+w*(1-v*(1-x))))},
cxl(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.ad(510*x*w)
else return D.k.ad(255*(1-2*(1-x)*(1-w)))},
cxr(d,e){if(e<128)return A.bcj(d,2*e)
else return A.bck(d,2*(e-128))},
cxm(d,e){var x
if(e<128)return A.bcl(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cxo(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cxk(d,e){return D.k.ad(e+d-2*e*d/255)},
pE(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cIn(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.P(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a6)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.i8(b2,b2,B.aJ,0,B.bP,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.ck("PSD: unsupported bit depth: "+C.H(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gab(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.A();){j=x.gU(x)
n+=t
switch(b4){case B.a3w:j.saz(0,A.pE(r.c,n,t))
j.saM(A.pE(q.c,n,t))
j.saN(0,A.pE(p.c,n,t))
j.saK(0,v?A.pE(o.c,n,t):255)
if(j.gaK(j)!==0){j.saz(0,(j.gaz(j)+j.gaK(j)-255)*255/j.gaK(j))
j.saM((j.gaM()+j.gaK(j)-255)*255/j.gaK(j))
j.saN(0,(j.gaN(j)+j.gaK(j)-255)*255/j.gaK(j))}break
case B.a3y:i=A.pE(r.c,n,t)
h=A.pE(q.c,n,t)
g=A.pE(p.c,n,t)
f=v?A.pE(o.c,n,t):255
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
j.saK(0,f)
break
case B.a3v:a8=A.pE(r.c,n,t)
f=k?A.pE(o.c,n,t):255
j.saz(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saK(0,f)
break
case B.a3x:a9=A.pE(r.c,n,t)
b0=A.pE(q.c,n,t)
e=A.pE(p.c,n,t)
b1=A.pE(b3.h(0,l?-1:3).c,n,t)
f=m?A.pE(o.c,n,t):255
a7=A.cNt(255-a9,255-b0,255-e,255-b1)
j.saz(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saK(0,f)
break
default:throw C.t(A.ck("Unhandled color mode: "+C.H(b4)))}}return s},
ui:function ui(d,e){this.a=d
this.b=e},
bci:function bci(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
apT:function apT(){},
apW:function apW(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d3F(d,e){var x,w
switch(d){case"lsct":x=new A.apX()
w=e.c-e.d
e.aa()
if(w>=12){if(e.iG(4)!=="8BIM")C.aK(A.ck("Invalid key in layer additional data"))
x.c=e.iG(4)}if(w>=16)e.aa()
return x
default:return new A.a0D(e)}},
Qd:function Qd(){},
bch:function bch(){this.a=null},
a0F:function a0F(){},
uj:function uj(d,e,f){this.a=d
this.b=e
this.c=f},
ly:function ly(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0E:function a0E(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Qe:function Qe(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
aq_:function aq_(){this.y=this.b=this.a=0},
zn(d,e){return(B.rl[d>>>8]<<17|B.rl[e>>>8]<<16|B.rl[d&255]<<1|B.rl[e&255])>>>0},
rB:function rB(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bcn:function bcn(){this.b=this.a=null},
atF:function atF(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oF:function oF(d,e){this.a=d
this.b=e},
bkY:function bkY(){this.a=null
this.b=$},
bl9:function bl9(d){this.a=d
this.c=this.b=0},
atI:function atI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cy_(d,e,f){var x=new A.blb(e,d),w=y.s
x.e=C.c9(e,null,!1,w)
x.f=C.c9(e,null,!1,w)
return x},
blb:function blb(d,e){var _=this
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
atJ:function atJ(d,e,f,g){var _=this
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
Kz:function Kz(d,e){this.a=d
this.b=e},
l3:function l3(d,e){this.a=d
this.b=e},
rR:function rR(d,e){this.a=d
this.b=e},
blc:function blc(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cH_(){return new A.b3V(new Uint8Array(4096))},
b3V:function b3V(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bla:function bla(){this.b=this.a=null
this.c=$},
cyi(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c9(8,null,!1,y.ak),s=C.c9(4,null,!1,y.Z)
return new A.bmr(d,e,new A.bmx(),new A.bmB(),new A.bmt(x,w),new A.bmD(v,u),t,s,new Uint8Array(4))},
cKm(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bmr:function bmr(d,e,f,g,h,i,j,k,l){var _=this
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
_.bB=null
_.a4=_.D=$
_.a8=null
_.ao=$},
bmE:function bmE(){},
cKj(d){var x=new A.a3W(d)
x.b=254
x.c=0
x.d=-8
return x},
a3W:function a3W(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f6(d,e,f){return D.i.jZ(D.i.Y(d+2*e+f+2,2),32)},
d6R(d){var x,w=C.c([A.f6(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.f6(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.f6(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.f6(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xk(x*32,4,w)},
d6J(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cC(d,null,0),r=s.JU(),q=A.f6(x,w,v)
r.$flags&2&&C.J(r)
r[0]=16843009*q
s.d+=32
q=s.JU()
r=A.f6(w,v,u)
q.$flags&2&&C.J(q)
q[0]=16843009*r
s.d+=32
r=s.JU()
q=A.f6(v,u,t)
r.$flags&2&&C.J(r)
r[0]=16843009*q
s.d+=32
q=s.JU()
r=A.f6(u,t,t)
q.$flags&2&&C.J(q)
q[0]=16843009*r},
d6H(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.v3(v,u,u+4,x)}},
cyj(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.q4()[v+J.K(d.a,d.d+(-32+u))]
J.cA(d.a,d.d+(x+u),t)}x+=32}},
d6P(d){A.cyj(d,4)},
d6Q(d){A.cyj(d,8)},
d6O(d){A.cyj(d,16)},
d6N(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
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
d6M(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
d6T(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.jZ(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.jZ(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.jZ(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.jZ(D.i.Y(r+q+1,1),32))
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
d6S(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
d6K(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.jZ(D.i.Y(w+v+1,1),32))
x=D.i.jZ(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.jZ(D.i.Y(u+t+1,1),32)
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
d6I(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.jZ(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.jZ(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.jZ(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.jZ(D.i.Y(u+v+1,1),32))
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
d73(d){var x
for(x=0;x<16;++x)d.q_(x*32,16,d,-32)},
d71(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v3(u,t,t+16,v)
x+=32}},
bmv(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.v3(w,v,v+16,d)}},
d6U(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bmv(D.i.Y(x,5),d)},
d6W(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bmv(D.i.Y(x,4),d)},
d6V(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bmv(D.i.Y(x,4),d)},
d6X(d){A.bmv(128,d)},
d74(d){var x
for(x=0;x<8;++x)d.q_(x*32,8,d,-32)},
d72(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v3(u,t,t+8,v)
x+=32}},
bmw(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.v3(w,v,v+8,d)}},
d6Y(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bmw(D.i.Y(x,4),d)},
d6Z(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bmw(D.i.Y(x,3),d)},
d7_(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bmw(D.i.Y(x,3),d)},
d70(d){A.bmw(128,d)},
DV(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bmu(d,e,f,g,h){A.DV(d,0,0,e,f+g)
A.DV(d,0,1,e,f+h)
A.DV(d,0,2,e,f-h)
A.DV(d,0,3,e,f-g)},
d6L(){var x,w,v,u
if(!$.cKk){for(x=-255;x<=255;++x){w=$.aMP()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.J(w)
w[v]=u
u=$.ctY()
w=D.i.Y(w[v],1)
u.$flags&2&&C.J(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.ctZ()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.J(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cu_()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.J(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.q4()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.J(w)
w[255+x]=v}$.cKk=!0}},
bms:function bms(){},
d6G(){var x,w=J.k3(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a3V(w)},
d7j(){var x,w,v,u,t=new Uint8Array(3),s=J.k3(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.k3(8,x)
for(u=0;u<8;++u)v[u]=A.d6G()
s[w]=v}D.U.j4(t,0,3,255)
return new A.bmC(t,s)},
bmx:function bmx(){this.d=$},
bmB:function bmB(){},
bmD:function bmD(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a3V:function a3V(d){this.a=d},
bmC:function bmC(d,e){this.a=d
this.b=e},
bmt:function bmt(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
KM:function KM(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
aul:function aul(){this.b=this.a=0},
aun:function aun(d,e,f){this.a=d
this.b=e
this.c=f},
aum:function aum(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
auo:function auo(d,e,f){this.a=d
this.b=e
this.c=f},
cyk(d,e){var x,w=C.c([],y.A),v=C.c([],y.F),u=new Uint32Array(2),t=new A.auj(d,u)
u=t.d=J.dN(D.cs.gan(u),0,null)
x=d.cr()
u.$flags&2&&C.J(u)
u[0]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[1]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[2]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[3]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[4]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[5]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[6]=x
x=d.cr()
u.$flags&2&&C.J(u)
u[7]=x
return new A.a3X(t,e,w,v)},
DW(d,e){return D.i.Y(d+D.i.ee(1,e)-1,e)},
a3X:function a3X(d,e,f,g){var _=this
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
akS:function akS(d,e,f,g){var _=this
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
auj:function auj(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bmy:function bmy(d,e){this.a=d
this.b=e},
bmz(d,e,f){var x=d[e]
d.$flags&2&&C.J(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
A0(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
KO(d){if(d<0)return 0
if(d>255)return 255
return d},
bmA(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d75(d,e,f){return 4278190080},
d76(d,e,f){return e},
d7b(d,e,f){return d[f]},
d7c(d,e,f){return d[f+1]},
d7d(d,e,f){return d[f-1]},
d7e(d,e,f){var x=d[f]
return A.A0(A.A0(e,d[f+1]),x)},
d7f(d,e,f){return A.A0(e,d[f-1])},
d7g(d,e,f){return A.A0(e,d[f])},
d7h(d,e,f){return A.A0(d[f-1],d[f])},
d7i(d,e,f){return A.A0(d[f],d[f+1])},
d77(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.A0(A.A0(e,x),A.A0(w,v))},
d78(d,e,f){var x=d[f],w=d[f-1]
return A.bmA(x>>>24,e>>>24,w>>>24)+A.bmA(x>>>16&255,e>>>16&255,w>>>16&255)+A.bmA(x>>>8&255,e>>>8&255,w>>>8&255)+A.bmA(x&255,e&255,w&255)<=0?x:e},
d79(d,e,f){var x=d[f],w=d[f-1]
return(A.KO((e>>>24)+(x>>>24)-(w>>>24))<<24|A.KO((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.KO((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.KO((e&255)+(x&255)-(w&255)))>>>0},
d7a(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.A0(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.KO(u+D.i.b6(u-(t>>>24),2))<<24|A.KO(x+D.i.b6(x-(t>>>16&255),2))<<16|A.KO(w+D.i.b6(w-(t>>>8&255),2))<<8|A.KO(v+D.i.b6(v-(t&255),2)))>>>0},
KN:function KN(d,e){this.a=d
this.b=e},
auk:function auk(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bnm:function bnm(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a45:function a45(){},
akT:function akT(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cFQ(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.ak6(x,w,new Int16Array(128))
x.Zy(0)
return x},
d_s(){var x,w=J.k3(5,y.x)
for(x=0;x<5;++x)w[x]=A.cFQ()
return new A.Yx(w)},
ak6:function ak6(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Yx:function Yx(d){this.a=d},
S5:function S5(d,e){this.a=d
this.b=e},
auG:function auG(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
akU:function akU(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
auF:function auF(){this.b=this.a=null},
cFT(d){return new A.YL(d.a,d.b,D.U.jO(d.c,0))},
b0G:function b0G(d,e){this.a=d
this.b=e},
YL:function YL(d,e,f){this.a=d
this.b=e
this.c=f},
i8(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.ni(null,null,null,d,k,h,g,0)
x.gj5().push(x)
x.ac5(o,i,e,f,j,l,m,n,p)
return x},
OA(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Xz(t)
x=d.c
x=x==null?u:A.cFT(x)
w=d.w
v=d.r
t=new A.ni(u,x,t,u,v,w,d.y,d.z)
t.aF1(d,e,f,g)
return t},
C3(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.px(0,f)
x=d.e
x=x==null?t:A.Xz(x)
w=d.c
w=w==null?t:A.cFT(w)
v=d.w
u=d.r
s=new A.ni(s,w,x,t,u,v,d.y,d.z)
s.aF_(d,e,f)
return s},
ajg:function ajg(d,e){this.a=d
this.b=e},
ni:function ni(d,e,f,g,h,i,j,k){var _=this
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
b1t:function b1t(d,e){this.a=d
this.b=e},
b1s:function b1s(){},
mp:function mp(){},
d00(d,e,f){return new A.OD(new Uint16Array(d*e*f),d,e,f)},
OD:function OD(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d01(d,e,f){return new A.OE(new Float32Array(d*e*f),d,e,f)},
OE:function OE(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YR:function YR(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YS:function YS(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YT:function YT(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YU:function YU(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
OF:function OF(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
OG:function OG(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
OH:function OH(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d02(d,e,f){return new A.OI(new Uint32Array(d*e*f),d,e,f)},
OI:function OI(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
OJ:function OJ(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cG7(d,e,f){return new A.OK(new Uint8Array(d*e*f),null,d,e,f)},
OK:function OK(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
akV:function akV(d,e){this.a=d
this.b=e},
ba1:function ba1(){},
aoR:function aoR(d,e,f){this.c=d
this.a=e
this.b=f},
aoS:function aoS(d,e,f){this.c=d
this.a=e
this.b=f},
aoT:function aoT(d,e,f){this.c=d
this.a=e
this.b=f},
aoU:function aoU(d,e,f){this.c=d
this.a=e
this.b=f},
aoV:function aoV(d,e,f){this.c=d
this.a=e
this.b=f},
aoW:function aoW(d,e,f){this.c=d
this.a=e
this.b=f},
aoY:function aoY(d,e,f){this.c=d
this.a=e
this.b=f},
a_Z:function a_Z(d,e,f){this.c=d
this.a=e
this.b=f},
cHO(d){return new A.ub(new Uint8Array(C.cu(d.c)),d.a,d.b)},
ub:function ub(d,e,f){this.c=d
this.a=e
this.b=f},
cx4(d){return new A.IV(-1,0,-d.c,d)},
IV:function IV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cx5(d){return new A.IW(-1,0,-d.c,d)},
IW:function IW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cx6(d){return new A.IX(-1,0,-d.c,d)},
IX:function IX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cx7(d){return new A.IY(-1,0,-d.c,d)},
IY:function IY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cx8(d){return new A.IZ(-1,0,-d.c,d)},
IZ:function IZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cx9(d){return new A.J_(-1,0,-d.c,d)},
J_:function J_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uf(d,e,f,g,h){d.fU(0,e-1,f)
return new A.bba(d,e,e+g-1,f+h-1)},
bba:function bba(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a0l(d){return new A.J0(-1,0,0,-1,0,d)},
J0:function J0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cxa(d){return new A.J1(-1,0,-d.c,d)},
J1:function J1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0m(d){return new A.J2(-1,0,0,-2,0,d)},
J2:function J2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cxb(d){return new A.J3(-1,0,-d.c,d)},
J3:function J3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0n(d){return new A.J4(-1,0,0,-(d.c<<2>>>0),d)},
J4:function J4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bbb(d){return new A.J5(-1,0,-d.c,d)},
J5:function J5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fa:function fa(){},
dgj(d,e){switch(e.a){case 0:A.aMh(d)
break
case 1:A.dgm(d)
break
case 2:A.dgk(d)
break}return d},
dgm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj5().length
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
if((t==null?i:t.geE())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dU(m,n,i)
if(l==null)l=new A.fa()
t=u.a
k=t==null?i:t.dU(m,o,i)
if(k==null)k=new A.fa()
j=l.ge_(l)
l.se_(0,k.ge_(k))
k.se_(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dU(m,n,i)
if(l==null)l=new A.fa()
t=u.a
k=t==null?i:t.dU(m,o,i)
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
j=l.gaK(l)
l.saK(0,k.gaK(k))
k.saK(0,j)}}return d},
aMh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj5().length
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
if((t==null?h:t.geE())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dU(l,n,h)
if(k==null)k=new A.fa()
t=u.a
j=t==null?h:t.dU(m,n,h)
if(j==null)j=new A.fa()
i=k.ge_(k)
k.se_(0,j.ge_(j))
j.se_(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dU(l,n,h)
if(k==null)k=new A.fa()
t=u.a
j=t==null?h:t.dU(m,n,h)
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
i=k.gaK(k)
k.saK(0,j.gaK(j))
j.saK(0,i)}}return d},
dgk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj5().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b6(q,2)
if((s?g:t.geE())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dU(k,m,g)
if(j==null)j=new A.fa()
t=u.a
i=t==null?g:t.dU(l,o,g)
if(i==null)i=new A.fa()
h=j.ge_(j)
j.se_(0,i.ge_(i))
i.se_(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dU(k,m,g)
if(j==null)j=new A.fa()
t=u.a
i=t==null?g:t.dU(l,o,g)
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
h=j.gaK(j)
j.saK(0,i.gaK(i))
i.saK(0,h)}}return d},
aYh:function aYh(d,e){this.a=d
this.b=e},
ck(d){return new A.YV(d)},
YV:function YV(d){this.a=d},
d9(d,e,f,g){var x=J.ar(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.mu(d,g,Math.min(w,x),g,e)},
cC(d,e,f){var x=d.a,w=d.d,v=J.bQ(x),u=e==null?d.c:d.d+f+e
return new A.mu(x,d.b,Math.min(v,u),w+f,d.e)},
mu:function mu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qG(d,e){return new A.aoD(d,new Uint8Array(e))},
aoD:function aoD(d,e){this.a=0
this.b=d
this.c=e},
Qm:function Qm(d,e){this.a=d
this.b=e},
cHr(d){return new Int8Array(d)},
d20(d){return new Uint16Array(d)},
d6y(d){throw C.t(C.bs("Uint64List not supported on the web."))},
d0e(d,e,f){return J.cup(d,e,f)},
cK1(d,e){return J.p_(d,e,null)},
cZR(d){return J.cum(d,0,null)},
cZS(d){return d.ZR(0,0,null)},
dgw(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
xH(d,e){var x,w,v=J.ar(d),u=v.gv(d)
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
czV(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc_(0)
if(k==null)k=e.gbC(0)
if(h==null)h=d.gc_(0)<e.gc_(0)?d.gc_(0):e.gc_(0)
if(g==null)g=d.gbC(0)<e.gbC(0)?d.gbC(0):e.gbC(0)
x=f===B.vd
if(!x&&d.goN())d=d.a_z(d.go1())
w=k/g
v=l/h
u=y.p
t=J.k3(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.I(s*w)
r=J.k3(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.I(q*v)
if(x)A.daX(e,d,i,j,h,g,r,t,null,B.Dn)
else A.dap(e,d,i,j,h,g,r,t,f,!1,null,B.Dn)
return d},
daX(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dU(t,s,x)
if(x==null)x=new A.fa()
e.tR(f+u,v,x)}},
dap(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dU(t,s,x)
if(x==null)x=new A.fa()
A.dfY(e,f+u,v,x,null,l,!1,n,o)}},
dfY(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.ao_(a6,a7))return a5
if(b0===B.vd||a5.goN())if(a5.ao_(a6,a7)){a5.mQ(a6,a7).hF(0,a8)
return a5}x=a8.ghO()
w=a8.ghE()
v=a8.ghL()
u=a8.gv(a8)<4?1:a8.ghS()
t=a9==null?u:a9
if(t===0)return a5
s=a5.mQ(a6,a7)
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
dgc(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaK(0)===0)return d
x=D.k.aB(Math.min(g,h),0,d.gc_(0)-1)
w=D.k.aB(Math.min(i,j),0,d.gbC(0)-1)
v=D.k.aB(Math.max(g,h),0,d.gc_(0)-1)-x+1
u=D.k.aB(Math.max(i,j),0,d.gbC(0)-1)-w+1
if(e)t=f.gaK(0)===255
else t=!0
if(t){s=d.a.o7(0,x,w,v,u)
for(t=s.a;s.A();)t.hF(0,f)}else{r=f.gaK(0)/255
s=d.a.o7(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.A();){l=m.gaz(m)
k=!D.U.gaj(t)?t[0]:0
m.saz(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaK(m)
m.saK(0,k*(1-(p?t[3]:255)))}}return d},
cZp(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.XG(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.XG(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.XG(f,d,v)
a1=v[0]
u&2&&C.J(a4)
a4[j]=a1
a4[i]=v[1]
A.XG(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.XH(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.XH(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.XH(f,d,v)
a1=v[0]
u&2&&C.J(a4)
a4[j]=a1
a4[i]=v[1]
A.XH(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.XG(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.J(a4)
a4[h]=a1}else{A.XH(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.J(a4)
a4[h]=a1}u&2&&C.J(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.XG(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.J(a4)
a4[i]=n}else{A.XH(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.J(a4)
a4[i]=n}u&2&&C.J(a4)
a4[j]=f}}w=x>>>1}},
XG(d,e,f){var x,w,v,u,t=$.oY()
t.$flags&2&&C.J(t)
t[0]=d
x=$.q5()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
XH(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cO2(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b2c().arg(d))return new A.P7()
x=new A.a0q(A.cwv())
if(x.DC(d))return x
w=new A.b__()
w.f=A.d9(d,!1,n,0)
w.a=new A.ajq(C.c([],y.b))
if(w.aau())return w
v=new A.auF()
if(v.DC(d))return v
u=new A.bla()
if(u.Y5(A.d9(d,!1,n,0))!=null)return u
if(A.cxj(d).c===943870035)return new A.bch()
if(A.cZo(d))return new A.aWB()
if(A.cuV(A.d9(d,!1,n,0)))return new A.VF(!1)
t=new A.bkY()
s=A.d9(d,!1,n,0)
r=t.a=new A.atF(B.uj)
r.mJ(0,s)
if(r.aos())return t
q=new A.akm()
r=A.d9(d,!1,n,0)
q.a=r
r=A.cFU(r)
q.b=r
if(r!=null)return q
p=new A.bcn()
if(p.k0(d)!=null)return p
o=new A.bby(C.c([],y.T))
if(o.DC(d))return o
return n},
cpL(d){var x=A.cO2(d)
return x==null?null:x.lc(0,d,null)},
diN(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.czb==null){x=$.czb=new Uint8Array(768)
for(w=-256;w<0;++w)x[256+w]=0
for(w=0;w<256;++w)x[256+w]=w
for(w=256;w<512;++w)x[256+w]=255}for(x=a6.$flags|0,w=0;w<64;++w){v=a4[w]
u=a3[w]
x&2&&C.J(a6)
a6[w]=v*u}for(t=0,w=0;w<8;++w,t+=8){v=1+t
u=a6[v]
if(u===0&&a6[2+t]===0&&a6[3+t]===0&&a6[4+t]===0&&a6[5+t]===0&&a6[6+t]===0&&a6[7+t]===0){v=D.i.Y(5793*a6[t]+512,10)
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
if(u===0&&a6[16+w]===0&&a6[24+w]===0&&a6[32+w]===0&&a6[40+w]===0&&a6[48+w]===0&&a6[56+w]===0){u=D.i.Y(5793*a6[w]+8192,14)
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
x&2&&C.J(a6)
a6[w]=q+s
a6[k]=q-s
a6[v]=o+a0
a6[m]=o-a0
a6[p]=i+f
a6[u]=i-f
a6[j]=a1+h
a6[r]=a1-h}for(x=$.czb,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.J(a5)
a5[w]=u}},
dgA(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aI(0,274)){x=d8.h(0,d7).gfZ(0)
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
r=A.i8(d6,d6,B.aJ,0,B.bP,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Xz(d8)
r.gt9().h(0,d7).sfZ(0,d6)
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
e=n[D.i.ie(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.ie(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eO(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eO(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eO(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eO(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eO(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eO(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eO(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eO(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.ie(g,l)
b2=D.i.ie(g,a8)
b3=D.i.ie(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.ie(d,m)
b7=D.i.ie(d,a7)
b8=D.i.ie(d,a9)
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
if(a0!=null)a0.eO(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eO(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eO(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eO(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eO(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eO(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eO(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eO(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.ck("Unsupported color mode (4 components)"))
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
b1=D.i.ie(g,l)
b2=D.i.ie(g,a8)
b3=D.i.ie(g,b0)
c8=D.i.ie(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.ie(d,m)
b7=D.i.ie(d,a7)
b8=D.i.ie(d,a9)
d1=D.i.ie(d,c6)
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
if(d0!=null)d0.eO(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eO(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eO(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eO(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eO(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eO(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eO(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eO(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.ck("Unsupported color mode"))}return r},
d7D(d,e,f,g,h,i){A.d7A(i,d,e,f,g,h,!0,i)},
d7E(d,e,f,g,h,i){A.d7B(i,d,e,f,g,h,!0,i)},
d7C(d,e,f,g,h,i){A.d7z(i,d,e,f,g,h,!0,i)},
S4(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cA(f.a,f.d+x,w+v)}},
d7A(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.d9(d,!1,v,u),r=A.d9(d,!1,v,u),q=A.cC(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.S4(A.cC(s,v,1),q,A.cC(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.S4(s,A.cC(q,v,x),r,1,!0)
A.S4(A.cC(s,v,1),q,A.cC(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d7B(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.d9(d,!1,x,w),t=A.d9(k,!1,x,w),s=A.cC(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.S4(A.cC(u,x,1),s,A.cC(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.S4(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d7z(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.d9(d,!1,s,r),o=A.d9(k,!1,s,r),n=A.cC(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.S4(A.cC(p,s,1),n,A.cC(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.S4(p,A.cC(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cA(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dem(d){var x="ifd0",w=A.C3(d,!1,!1)
if(!d.gt9().h(0,x).a.aI(0,274)||d.gt9().h(0,x).gfZ(0)===1)return w
w.e=A.Xz(d.gt9())
w.gt9().h(0,x).sfZ(0,null)
switch(d.gt9().h(0,x).gfZ(0)){case 2:return A.aMh(w)
case 3:return A.dgj(w,B.aiB)
case 4:return A.aMh(A.LP(w,180))
case 5:return A.aMh(A.LP(w,90))
case 6:return A.LP(w,90)
case 7:return A.aMh(A.LP(w,-90))
case 8:return A.LP(w,-90)}return w},
cNB(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goN()
if(d.gt9().h(0,"ifd0").a.aI(0,274)&&d.gt9().h(0,"ifd0").gfZ(0)!==1)d=A.dem(d)
x=D.k.ad(e*(d.gbC(0)/d.gc_(0)))
if(e<=0)e=D.k.ad(x*(d.gc_(0)/d.gbC(0)))
w=x
if(e===d.gc_(0)&&x===d.gbC(0))return A.C3(d,!1,!1)
v=new Int32Array(e)
u=d.gc_(0)/e
for(t=0;t<e;++t)v[t]=D.k.I(t*u)
s=d.gj5().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.c([],r):o)[p]
m=A.OA(n,x,!0,e)
l=q==null
if(!l)q.mk(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geE())!=null)for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.mQ(l,g)
l=D.k.I(l.ge_(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lw(t,h,l)}}else for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dU(l,g,f)
m.tR(t,h,l==null?new A.fa():l)}}}q.toString
return q},
LP(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goN()
if(D.i.ah(a6,90)===0)switch(D.i.b6(a6,90)){case 1:return A.ddm(a7)
case 2:return A.ddk(a7)
case 3:return A.ddl(a7)
default:return A.C3(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gc_(0)
t=a7.gc_(0)
s=a7.gbC(0)
r=a7.gbC(0)
q=0.5*a7.gc_(0)
p=0.5*a7.gbC(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gj5().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.c([],u):j)[k]
t=l==null
h=t?a5:l.C8()
if(h==null){g=D.k.I(s)
h=A.OA(a7,D.k.I(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gab(t);t.A();){f=t.gU(t)
e=f.gi8(f)
d=f.gis(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.tR(e,d,i.awe(a1,a2,B.am4))}}l.toString
return l},
ddm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj5(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a6)(x),++u){t=x[u]
s=v==null
r=s?k:v.C8()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.OA(t,q==null?0:q,!0,o)}if(s)v=r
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
s=s==null?k:s.dU(m,n-l,k)
r.tR(l,m,s==null?new A.fa():s);++l}++m}}v.toString
return v},
ddk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj5(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a6)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.C8()
if(n==null)n=A.C3(t,!0,!0)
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
r=r==null?k:r.dU(p-l,s,k)
n.tR(l,m,r==null?new A.fa():r);++l}++m}}v.toString
return v},
ddl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj5(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a6)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.C8()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.OA(t,p==null?0:p,!0,n)}if(s)v=q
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
p=p==null?k:p.dU(s,l,k)
q.tR(l,m,p==null?new A.fa():p);++l}++m}}v.toString
return v},
deL(a8,a9,b0,b1,b2){var x,w=a8.gi8(a8)-a9,v=a8.gis(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gi8(a8)+1-a9,s=a8.gis(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gi8(a8)+1-a9,p=a8.gis(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gi8(a8)-a9,m=a8.gis(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gi8(a8)+0.5-a9,j=a8.gis(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gi8(a8)+0.5-a9,g=a8.gis(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gi8(a8)-a9,d=a8.gis(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gi8(a8)+1-a9,a2=a8.gis(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gi8(a8)+0.5-a9,a5=a8.gis(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
coL(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
djI(d){$.cBx().m(0,0,d)
return $.cSP()[0]},
cPv(d,e,f,g){return(D.i.aB(d,0,255)|D.i.aB(e,0,255)<<8|D.i.aB(f,0,255)<<16|D.i.aB(g,0,255)<<24)>>>0},
uW(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gdq(),q=d.geE(),p=q==null?null:q.gdq()
if(p==null)p=d.gdq()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gj8():d.h(0,0)
e.m(0,0,A.aM4(C.l8(d.h(0,0))?D.k.ez(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aM4(d.h(0,v),p,r))
else if(x===2){u=A.aM4(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aM4(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aM4(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
q0(d,e,f,g,h){var x,w,v=d.geE(),u=v==null?null:v.gdq()
if(u==null)u=d.gdq()
v=h==null
x=v?null:h.gdq()
f=x==null?f:x
if(f==null)f=d.gdq()
x=v?null:h.gv(h)
g=x==null?g:x
if(g==null)g=d.gv(d)
if(e==null)e=0
if(f===u&&g===d.gv(d)){if(v)return d.e8(0)
h.hF(0,d)
return h}switch(f.a){case 3:if(v)w=new A.y2(new Uint8Array(g))
else w=h
return A.uW(d,w,e)
case 0:return A.uW(d,v?new A.N6(g,0):h,e)
case 1:return A.uW(d,v?new A.N8(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Na(g,new Uint8Array(v))}else w=h
return A.uW(d,w,e)
case 4:if(v)w=new A.N7(new Uint16Array(g))
else w=h
return A.uW(d,w,e)
case 5:if(v)w=new A.N9(new Uint32Array(g))
else w=h
return A.uW(d,w,e)
case 6:if(v)w=new A.N4(new Int8Array(g))
else w=h
return A.uW(d,w,e)
case 7:if(v)w=new A.N2(new Int16Array(g))
else w=h
return A.uW(d,w,e)
case 8:if(v)w=new A.N3(new Int32Array(g))
else w=h
return A.uW(d,w,e)
case 9:if(v)w=new A.N_(new Uint16Array(g))
else w=h
return A.uW(d,w,e)
case 10:if(v)w=new A.N0(new Float32Array(g))
else w=h
return A.uW(d,w,e)
case 11:if(v)w=new A.N1(new Float64Array(g))
else w=h
return A.uW(d,w,e)}},
jU(d){return 0.299*d.gaz(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cNt(d,e,f,g){var x=1-g/255
return C.c([D.k.ad(255*(1-d/255)*x),D.k.ad(255*(1-e/255)*x),D.k.ad(255*(1-f/255)*x)],y.t)},
hg(d){var x,w,v,u=$.cBw()
u.$flags&2&&C.J(u)
u[0]=d
x=$.cSN()[0]
if(d===0)return x>>>16
if($.i5==null)A.iW()
w=$.cFi.dg()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.cZP(x)},
cZP(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.mR(t+(D.i.ew(1,x-1)-1)+(D.i.fN(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
iW(){var x,w,v,u,t=$.i5
if(t!=null)return t
x=new Uint32Array(65536)
$.i5=J.cum(D.cs.gan(x),0,null)
t=new Uint16Array(512)
$.cFi.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.cZQ(w)
t=$.i5
t.toString
return t},
cZQ(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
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
B=c[83]
A.b0w.prototype={
aES(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.ew(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.bnO.prototype={}
A.clJ.prototype={
baG(d,e,f,g){var x,w,v,u,t,s=null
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
if((t>>>5&1)!==0){d.aa()
return!1}if(s!=null)e.l3(s)
x=new A.aoE(new Uint8Array(32768),B.lM)
new A.b1C(d,x).aU6()
s=J.dN(D.U.gan(x.c),x.c.byteOffset,x.b)
d.aa()}if(s!=null)e.l3(s)
return!0}}
A.bnP.prototype={}
A.clK.prototype={
am7(d,e){var x=A.cwX(B.k_,32768)
this.am9(A.akK(d,B.lM,null,null),x,e,!1,null)
return x.Tg()},
am9(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k_
x=(D.i.aB(15,0,15)-8<<4|8)>>>0
e.bb(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bb(u)
t=d.c
s=A.dgw(d)
d.c=t
u=f==null?6:f
A.cY6(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k_){e.bb(r)
e.bb(q)
e.bb(p)
e.bb(u)}else{e.bb(u)
e.bb(p)
e.bb(q)
e.bb(r)}}}
A.Su.prototype={
N(){return"_DeflateFlushMode."+this.b}}
A.aTc.prototype={
aKX(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aNI(d)
if(x==null)return!1
$.vD.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.ee(1,e)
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
u.c=$.cSx()
u=t.R8
u.a=w
u.c=$.cSw()
u=t.RG
u.a=v
u.c=$.cSv()
t.ak=t.ao=0
t.a8=8
t.acd()
t.ay=2*t.Q
D.dv.j4(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aKW(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.VD()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.uF&&t.c!==666
else s=w}else s=w
if(s){switch($.vD.dg().e){case 0:v=t.aL_(d)
break
case 1:v=t.aKY(d)
break
case 2:v=t.aKZ(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.bZ3){t.ks(2,3)
t.BT(256,B.r9)
t.ajv()
s=t.a8
s===$&&C.a()
x=t.ak
x===$&&C.a()
if(1+s+10-x<9){t.ks(2,3)
t.BT(256,B.r9)
t.ajv()}t.a8=7}else{t.ah6(0,0,!1)
if(d===B.bZ4){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.J(x)
x[u]=0}}}t.VD()}}if(d!==B.nU)return 0
return 1},
acd(){var x=this,w=x.p1
w===$&&C.a()
D.dv.j4(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dv.j4(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dv.j4(w,0,38,0)
w=x.p1
w.$flags&2&&C.J(w)
w[512]=1
x.y2=x.a4=x.bB=x.D=0},
XP(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cEa(d,v[t+1],v[t],r))++t
if(A.cEa(d,u,v[t],r))break
x=v[t]
s&2&&C.J(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.J(v)
v[e]=u},
afb(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aH2(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.afb(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.afb(x,u)
v.RG.UU(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.yD[w]*2+1]!==0)break}u=v.bB
u===$&&C.a()
v.bB=u+(3*(w+1)+5+5+4)
return w},
b1W(d,e,f){var x,w,v,u=this
u.ks(d-257,5)
x=e-1
u.ks(x,5)
u.ks(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.ks(v[B.yD[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.afL(v,d-1)
v=u.p2
v===$&&C.a()
u.afL(v,x)},
afL(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.ks(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.ks(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.ks(q[32]&65535,q[33]&65535)
n.ks(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.ks(q[34]&65535,q[35]&65535)
n.ks(t-3,3)}else{q===$&&C.a()
n.ks(q[36]&65535,q[37]&65535)
n.ks(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b_2(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.U.e4(x,w,w+f,d,e)
v.x=v.x+f},
pe(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.J(w)
w[x]=d},
BT(d,e){var x=d*2
this.ks(e[x]&65535,e[x+1]&65535)},
ks(d,e){var x,w=this,v=w.ak
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.ew(d,v)&65535)>>>0
w.pe(v)
w.pe(A.q_(v,8))
w.ao=A.q_(d,16-w.ak)
w.ak=w.ak+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.ew(d,v)&65535)>>>0
w.ak=v+e}},
GU(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bP
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.q_(d,8)
r.$flags&2&&C.J(r)
r[x+w*2]=v
v=s.f
w=s.bP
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
r[x]=w+1}else{r=s.a4
r===$&&C.a()
s.a4=r+1
r=s.p1
r===$&&C.a()
x=(B.Oc[e]+256+1)*2
w=r[x]
r.$flags&2&&C.J(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cKX(d-1)*2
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
u+=w[t*2]*(5+B.r4[t])}u=A.q_(u,3)
w=s.a4
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a8m(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.BT(u,d)
else{t=B.Oc[u]
r.BT(t+256+1,d)
s=B.KW[t]
if(s!==0)r.ks(u-B.aFJ[t],s);--v
t=A.cKX(v)
r.BT(t,e)
s=B.r4[t]
if(s!==0)r.ks(v-B.b44[t],s)}}while(x<r.y2)}r.BT(256,d)
r.a8=d[513]},
axe(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.q_(u,2)?0:1},
ajv(){var x=this,w=x.ak
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pe(w)
x.pe(A.q_(w,8))
x.ak=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pe(w)
x.ao=A.q_(x.ao,8)
x.ak=x.ak-8}},
a7a(){var x=this,w=x.ak
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pe(w)
x.pe(A.q_(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pe(w)}x.ak=x.ao=0},
w4(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.axe()
s.p4.UU(s)
s.R8.UU(s)
v=s.aH2()
w=s.bB
w===$&&C.a()
u=A.q_(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.q_(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.ah6(x,r,d)
else if(t===u){s.ks(2+(d?1:0),3)
s.a8m(B.r9,B.OC)}else{s.ks(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b1W(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a8m(x,r)}s.acd()
if(d)s.a7a()
s.fr=s.id
s.VD()},
aL_(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.uF;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.W0()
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
s.w4(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.w4(!1)}r=d===B.nU
s.w4(r)
return r?3:1},
ah6(d,e,f){var x,w=this
w.ks(f?1:0,3)
w.a7a()
w.a8=8
w.pe(e)
w.pe(A.q_(e,8))
x=(~e>>>0)+65536&65535
w.pe(x)
w.pe(A.q_(x,8))
x=w.ax
x===$&&C.a()
w.b_2(x,d,e)},
W0(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.U.e4(w,0,x,w,x)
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
r=n.b_u(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.ew(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aKY(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.uF,w=$.vD.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.W0()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.ew(u,t)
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
if(u!==2)m.fx=m.acO(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.GU(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.vD.b
if(s===$.vD)C.aK(C.ald(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.ew(s,r)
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
r=D.i.ew(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.GU(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.w4(!1)}x=d===B.nU
m.w4(x)
return x?3:1},
aKZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.uF,w=$.vD.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.W0()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.ew(u,t)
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
if(v!==0){s=$.vD.b
if(s===$.vD)C.aK(C.ald(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.acO(v)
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
n=l.GU(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&C.a()
r=l.dy
r===$&&C.a()
r=D.i.ew(s,r)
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
if(n)l.w4(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.GU(0,u[t-1]&255))l.w4(!1)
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
l.GU(0,x[w-1]&255)
l.go=0}x=d===B.nU
l.w4(x)
return x?3:1},
acO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.vD.dg().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.vD.dg().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.vD.dg().a)i=i>>>2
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
b_u(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iF(f)
u=v.gv(0)
if(u===0)return 0
t=v.h1()
s=t.length
if(u>s)u=s
D.U.hj(d,e,e+u,t)
r.e+=u
r.d=A.xH(t,r.d)
return u},
VD(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.ars(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aNI(d){switch(d){case 0:return new A.t4(0,0,0,0,0)
case 1:return new A.t4(4,4,8,4,1)
case 2:return new A.t4(4,5,16,8,1)
case 3:return new A.t4(4,6,32,32,1)
case 4:return new A.t4(4,4,16,16,2)
case 5:return new A.t4(8,16,32,32,2)
case 6:return new A.t4(8,16,128,128,2)
case 7:return new A.t4(8,32,128,256,2)
case 8:return new A.t4(32,128,258,1024,2)
case 9:return new A.t4(32,258,258,4096,2)}return null}}
A.t4.prototype={}
A.bMO.prototype={
aNr(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bB
o===$&&C.a()
a0.bB=o+h*(r+i)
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
if(o!==r){k=a0.bB
k===$&&C.a()
a0.bB=k+(r-o)*d[s]
d[p]=r}--l}}},
UU(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bB
l===$&&C.a()
d.bB=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b6(n,2);q>=1;--q)d.XP(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.J(u)
u[1]=o
d.XP(g,1)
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
d.XP(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aNr(d)
A.d8o(g,p,d.rx)}}
A.cfK.prototype={}
A.b1C.prototype={
grK(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aU6(){var x,w,v=this
v.e=v.d=0
if(v.grK()==null)return
while(!0){x=v.grK()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.aYC())return}},
aYC(){var x,w,v,u=this,t=u.grK()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pf(3)
switch(D.i.Y(v,1)){case 0:if(u.aYV()===-1)return!1
break
case 1:if(u.a8X($.cQz(),$.cQy())===-1)return!1
break
case 2:if(u.aYI()===-1)return!1
break
default:return!1}return(v&1)===0},
pf(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grK()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grK()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.ew(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ee(1,d)
t.d=D.i.ie(w,d)
t.e=x-d
return(w&u-1)>>>0},
Y3(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grK()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grK()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.ew(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.ew(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ie(v,s)
r.e=w-s
return t&65535},
aYV(){var x,w,v=this
v.e=v.d=0
x=v.pf(16)
w=v.pf(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grK().gv(0))return-1
v.c.blx(v.grK().iF(x))
return 0},
aYI(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pf(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pf(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pf(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pf(3)
if(t===-1)return-1
v[B.yD[u]]=t}s=A.ak5(v)
r=m+x
q=new Uint8Array(r)
p=J.dN(D.U.gan(q),0,m)
o=J.dN(D.U.gan(q),m,x)
if(n.aKb(r,s,q)===-1)return-1
return n.a8X(A.ak5(p),A.ak5(o))},
a8X(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.Y3(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bb(w&255)
continue}v=w-257
u=B.bg4[v]+p.pf(B.bib[v])
t=p.Y3(e)
if(t<0||t>29)return-1
s=B.bgg[t]+p.pf(B.r4[t])
for(r=-s;u>s;){x.l3(x.iw(r))
u-=s}if(u===s)x.l3(x.iw(r))
else x.l3(x.a5e(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grK()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.aB(r,0,q)}return 0},
aKb(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.Y3(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pf(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=w}break
case 17:s=p.pf(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=0}w=t
break
case 18:s=p.pf(7)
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
A.bnN.prototype={
zl(d){var x=A.cwX(B.lM,32768)
B.abz.baG(A.akK(d,B.k_,null,null),x,!1,!1)
return x.Tg()}}
A.awz.prototype={
am5(d,e,f){var x=A.cwX(B.k_,32768)
B.vB.am9(A.akK(d,B.lM,null,null),x,e,!1,null)
return x.Tg()},
qT(d){return this.am5(d,null,15)}}
A.adR.prototype={
N(){return"ByteOrder."+this.b}}
A.b1I.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
ayR(d,e){var x=this.b
if(x==null)return A.akK(C.c([],y.t),B.lM,null,null)
return A.akK(x,this.a,d,e)},
cr(){var x=this.b
x.toString
return x[this.c++]},
h1(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dN(D.U.gan(t),u.b.byteOffset+u.c,x)}}
A.b1J.prototype={
aa(){var x=this,w=x.cr(),v=x.cr(),u=x.cr(),t=x.cr()
if(x.a===B.k_)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iF(d){var x=this,w=x.ayR(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.aoE.prototype={
Tg(){return J.dN(D.U.gan(this.c),this.c.byteOffset,this.b)},
bb(d){var x,w,v=this
if(v.b===v.c.length)v.aY3()
x=v.c
w=v.b++
x.$flags&2&&C.J(x)
x[w]=d},
ars(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Xx(w-u)
D.U.hj(v,x,w,d)
t.b+=e},
l3(d){return this.ars(d,null)},
blx(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Xx(x+(v?0:w.length-d.c)-s)}if(!v)D.U.e4(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a5e(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dN(D.U.gan(x.c),x.c.byteOffset+d,e-d)},
iw(d){return this.a5e(d,null)},
Xx(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.U.hj(u,0,v,w)
this.c=u},
aY3(){return this.Xx(null)},
gv(d){return this.b}}
A.b9s.prototype={}
A.aQu.prototype={
N(){return"Channel."+this.b}}
A.il.prototype={
A(){var x=this.b
return++this.a<x.gv(x)},
gU(d){return this.b.h(0,this.a)}}
A.N_.prototype={
e8(d){return new A.N_(new Uint16Array(C.cu(this.a)))},
gdq(){return B.hf},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hg(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){return this.gaz(0)},
gaz(d){var x,w=this.a
if(!D.dv.gaj(w)){w=w[0]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
gaK(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dv.gaj(v)){w=A.hg(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=A.hg(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=A.hg(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=A.hg(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N0.prototype={
e8(d){return new A.N0(new Float32Array(C.cu(this.a)))},
gdq(){return B.hW},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.J(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.hn.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.hn.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hn.gaj(v)){v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N1.prototype={
e8(d){return new A.N1(new Float64Array(C.cu(this.a)))},
gdq(){return B.iV},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.J(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.ho.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.ho.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.ho.gaj(v)){v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N2.prototype={
e8(d){return new A.N2(new Int16Array(C.cu(this.a)))},
gdq(){return B.iX},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jq.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jq.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jq.gaj(v)){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N3.prototype={
e8(d){return new A.N3(new Int32Array(C.cu(this.a)))},
gdq(){return B.iY},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.dc.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.dc.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dc.gaj(v)){C.cc(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N4.prototype={
e8(d){return new A.N4(new Int8Array(C.cu(this.a)))},
gdq(){return B.iW},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jr.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jr.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jr.gaj(v)){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N6.prototype={
e8(d){var x=this.b
x===$&&C.a()
return new A.N6(this.a,x)},
gdq(){return B.eJ},
geE(){return null},
Bc(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,7-d)&1}else x=0
return x},
Fw(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.ew(1,d))>>>0:(x&~(D.i.ew(1,d)&255))>>>0},
h(d,e){return this.Bc(e)},
m(d,e,f){return this.Fw(e,f)},
ge_(d){return this.Bc(0)},
gaz(d){return this.Bc(0)},
gaM(){return this.Bc(1)},
gaN(d){return this.Bc(2)},
gaK(d){return this.Bc(3)},
gj8(){return A.jU(this)},
hF(d,e){this.hG(e.gaz(e),e.gaM(),e.gaN(e),e.gaK(e))},
hG(d,e,f,g){var x=this
x.Fw(0,d)
x.Fw(1,e)
x.Fw(2,f)
x.Fw(3,g)},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1,
gv(d){return this.a}}
A.N7.prototype={
e8(d){return new A.N7(new Uint16Array(C.cu(this.a)))},
gdq(){return B.cS},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.dv.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.dv.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dv.gaj(v)){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N8.prototype={
e8(d){var x=this.b
x===$&&C.a()
return new A.N8(this.a,x)},
gdq(){return B.fd},
geE(){return null},
Bd(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,6-(d<<1>>>0))&3}else x=0
return x},
Fx(d,e){var x,w,v
if(d>=this.a)return
x=B.aUg[d]
w=D.k.I(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.ew(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.Bd(e)},
m(d,e,f){return this.Fx(e,f)},
ge_(d){return this.Bd(0)},
gaz(d){return this.Bd(0)},
gaM(){return this.Bd(1)},
gaN(d){return this.Bd(2)},
gaK(d){return this.Bd(3)},
gj8(){return A.jU(this)},
hF(d,e){this.hG(e.gaz(e),e.gaM(),e.gaN(e),e.gaK(e))},
hG(d,e,f,g){var x=this
x.Fx(0,d)
x.Fx(1,e)
x.Fx(2,f)
x.Fx(3,g)},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1,
gv(d){return this.a}}
A.N9.prototype={
e8(d){return new A.N9(new Uint32Array(C.cu(this.a)))},
gdq(){return B.hX},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.cs.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.cs.gaj(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jU(this)},
hF(d,e){var x,w=e.gaz(e),v=this.a
if(!D.cs.gaj(v)){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaK(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.Na.prototype={
e8(d){return new A.Na(this.a,new Uint8Array(C.cu(this.b)))},
gdq(){return B.fe},
geE(){return null},
Bs(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fN(x[0],4-(d<<2>>>0))&15:D.i.fN(x[1],4-((d&1)<<2))&15}return x},
GN(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.aB(D.k.I(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.J(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.J(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.Bs(e)},
m(d,e,f){return this.GN(e,f)},
ge_(d){return this.Bs(0)},
gaz(d){return this.Bs(0)},
gaM(){return this.Bs(1)},
gaN(d){return this.Bs(2)},
gaK(d){return this.Bs(3)},
gj8(){return A.jU(this)},
hF(d,e){this.hG(e.gaz(e),e.gaM(),e.gaN(e),e.gaK(e))},
hG(d,e,f,g){var x=this
x.GN(0,d)
x.GN(1,e)
x.GN(2,f)
x.GN(3,g)},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1,
gv(d){return this.a}}
A.y2.prototype={
aEI(d,e,f,g){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
e8(d){return new A.y2(new Uint8Array(C.cu(this.a)))},
gdq(){return B.aJ},
gv(d){return this.a.length},
geE(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.U.gaj(x)?x[0]:0},
gaz(d){var x=this.a
return!D.U.gaj(x)?x[0]:0},
saz(d,e){var x,w=this.a
if(!D.U.gaj(w)){x=D.k.I(e)
w.$flags&2&&C.J(w)
w[0]=x}},
gaM(){var x=this.a
return x.length>1?x[1]:0},
saM(d){var x,w=this.a
if(w.length>1){x=D.k.I(d)
w.$flags&2&&C.J(w)
w[1]=x}},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
saN(d,e){var x,w=this.a
if(w.length>2){x=D.k.I(e)
w.$flags&2&&C.J(w)
w[2]=x}},
gaK(d){var x=this.a
return x.length>3?x[3]:255},
saK(d,e){var x,w=this.a
if(w.length>3){x=D.k.I(e)
w.$flags&2&&C.J(w)
w[3]=x}},
ghO(){var x=this.a
return(!D.U.gaj(x)?x[0]:0)/255},
ghE(){return this.gaM()/255},
ghL(){return this.gaN(0)/255},
ghS(){return this.gaK(0)/255},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
gab(d){return new A.il(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.aeH.prototype={}
A.FJ.prototype={}
A.ne.prototype={
N(){return"Format."+this.b}}
A.adz.prototype={
N(){return"BlendMode."+this.b}}
A.NY.prototype={
Kp(d){var x=$.cud()
if(!x.aI(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dg(x,x.r,x.e,C.G(x).i("dg<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.A();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dg(q,q.r,q.e,C.G(q).i("dg<1>"));q.A();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Kp(o)+"\n"):r+("\t"+j.Kp(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.dg(q,q.r,q.e,C.G(q).i("dg<1>"));o.A();){m=o.d
r+=m+"\n"
if(!q.aI(0,m))q.m(0,m,new A.qp(C.P(v,u),new A.tQ(C.P(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dg(m,m.r,m.e,C.G(m).i("dg<1>"));m.A();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Kp(k)+"\n"):r+("\t"+j.Kp(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jw(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.k_(19789)
a4.k_(42)
a4.ir(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qp(C.P(y.p,y.r),new A.tQ(C.P(y.N,y.P))))
w=y.N
v=y.p
u=C.P(w,v)
for(t=C.G(x),s=new C.dg(x,x.r,x.e,t.i("dg<1>")),r=y.r,q=y.P,p=8;s.A();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aI(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.w2(m))}else n.a.S(0,34665)
if(o.aI(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.w2(m))}else n.a.S(0,40965)
if(o.aI(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.w2(m))}else n.a.S(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d3(n,n.r,n.e,C.G(n).i("d3<2>"));n.A();){m=n.d
l=B.jd[m.gfc(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.dg(o,o.r,o.e,C.G(o).i("dg<1>"));n.A();){m=n.d
if(!o.aI(0,m))o.m(0,m,new A.qp(C.P(v,r),new A.tQ(C.P(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d3(k,k.r,k.e,C.G(k).i("d3<2>"));m.A();){k=m.d
l=B.jd[k.gfc(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ce<1>"),o=i-1,t=t.i("cx<2>"),h=0;h<i;++h){g=new C.ce(x,s).dD(0,h)
f=new C.cx(x,t).dD(0,h)
n=f.b.a
if(n.aI(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.tQ(k)}if(n.aI(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.tQ(k)}if(n.aI(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.tQ(k)}m=u.h(0,g)
m.toString
d.aiM(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ir(0)
else{m=u.h(0,new C.ce(x,s).dD(0,h+1))
m.toString
a4.ir(m)}d.aiN(a4,f)
for(m=new C.dg(n,n.r,n.e,C.G(n).i("dg<1>"));m.A();){k=m.d
if(!n.aI(0,k))n.m(0,k,new A.qp(C.P(v,r),new A.tQ(C.P(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.aiM(a4,e,k+2+12*e.a.a)
d.aiN(a4,e)}}a4.b=a2},
aiM(d,e,f){var x,w,v,u,t,s,r=e.a
d.k_(r.a)
for(r=new C.dg(r,r.r,r.e,C.G(r).i("dg<1>"));r.A();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfc(w)===B.i2?B.dp:w.gfc(w)
t=v&&w.gfc(w)===B.i2?1:w.gv(w)
d.k_(x)
d.k_(u.a)
d.ir(t)
s=B.jd[w.gfc(w).a]*w.gv(w)
if(s<=4){w.jw(0,d)
for(;s<4;){d.bb(0);++s}}else{d.ir(f)
f+=s}}return f},
aiN(d,e){var x,w
for(x=e.a,x=new C.d3(x,x.r,x.e,C.G(x).i("d3<2>"));x.A();){w=x.d
if(B.jd[w.gfc(w).a]*w.gv(w)>4)w.jw(0,d)}},
mJ(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.au()
if(w===18761){a5.e=!1
if(a5.au()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.au()!==42){a5.e=a3
return!1}}else return!1
v=a5.aa()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qp(C.P(s,r),new A.tQ(C.P(q,p)))
k=a5.au()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.aer(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a6)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.aa()
if(e===v)break}for(u=new C.d3(u,u.r,u.e,C.G(u).i("d3<2>"));u.A();){o=u.d
for(m=J.bH(B.z5.geo(B.z5)),f=o.a,d=o.b.a;m.A();){a0=m.gU(m)
if(f.aI(0,a0)){a5.d=x+o.h(0,a0).I(0)
l=new A.qp(C.P(s,r),new A.tQ(C.P(q,p)))
k=a5.au()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.aer(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a6)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.z5.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
aer(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.aa(),q=new A.aAl(t,null)
if(s>13)return q
x=B.OJ[s]
w=r*B.jd[s]
v=d.d
if((w>4?d.d=d.aa()+e:v)+w>d.c)return q
u=d.iF(w)
switch(x.a){case 0:break
case 6:q.b=new A.C2(new Int8Array(C.cu(J.cup(D.U.gan(u.h1()),0,r))))
break
case 1:q.b=new A.yG(new Uint8Array(C.cu(u.iF(r).h1())))
break
case 7:q.b=new A.Oy(new Uint8Array(C.cu(u.iF(r).h1())))
break
case 2:q.b=new A.Hi(r===0?"":u.iG(r-1))
break
case 3:q.b=A.cG4(u,r)
break
case 4:q.b=A.cG_(u,r)
break
case 5:q.b=A.cG0(u,r)
break
case 10:q.b=A.cG2(u,r)
break
case 8:q.b=A.cG3(u,r)
break
case 9:q.b=A.cG1(u,r)
break
case 11:q.b=A.cG5(u,r)
break
case 12:q.b=A.cFZ(u,r)
break}d.d=v+4
return q}}
A.aAl.prototype={}
A.ai5.prototype={}
A.tQ.prototype={
aET(d){d.a.b2(0,new A.b0L(this))},
gaj(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d3(w,w.r,w.e,C.G(w).i("d3<2>"));w.A();){x=w.d
if(!(x.a.a===0&&x.b.gaj(0)))return!1}return!0},
aI(d,e){return this.a.aI(0,e)},
h(d,e){var x=this.a
if(!x.aI(0,e))x.m(0,e,new A.qp(C.P(y.p,y.r),new A.tQ(C.P(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qp.prototype={
b8t(d){d.a.b2(0,new A.b0M(this))
d.b.a.b2(0,new A.b0N(this))},
aI(d,e){return this.a.aI(0,e)},
h(d,e){if(typeof e=="string")e=B.XR.h(0,e)
if(C.l8(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.XR.h(0,e)
if(!C.l8(e))return
if(f instanceof A.kr)this.a.m(0,e,f)
else{x=$.cud().h(0,e)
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
gfZ(d){var x=this.a.h(0,274)
return x==null?null:x.I(0)},
sfZ(d,e){this.a.S(0,274)}}
A.nh.prototype={
N(){return"IfdValueType."+this.b}}
A.kr.prototype={
iH(d,e){return 0},
I(d){return this.iH(0,0)},
rg(d){return 0},
rf(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kr&&x.gfc(x)===e.gfc(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
tQ(d){}}
A.yG.prototype={
e8(d){return new A.yG(new Uint8Array(C.cu(this.a)))},
gfc(d){return B.GJ},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.yG){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e]},
I(d){return this.iH(0,0)},
tQ(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rf(){return this.a},
jw(d,e){e.l3(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hi.prototype={
e8(d){return new A.Hi(this.a)},
gfc(d){return B.ch},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hi){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.q.gu(x)===D.q.gu(w)}else x=!1
return x},
gu(d){return D.q.gu(this.a)},
rf(){return new Uint8Array(C.cu(new C.c2(this.a)))},
jw(d,e){e.l3(new C.c2(this.a))
e.bb(0)},
k(d){return this.a}}
A.Hn.prototype={
aEY(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.J(x)
x[v]=u}},
e8(d){return new A.Hn(new Uint16Array(C.cu(this.a)))},
gfc(d){return B.bW},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hn){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e]},
I(d){return this.iH(0,0)},
tQ(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rf(){return J.ij(D.dv.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.k_(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.w2.prototype={
aEV(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aa()
w&2&&C.J(x)
x[v]=u}},
e8(d){return new A.w2(new Uint32Array(C.cu(this.a)))},
gfc(d){return B.dp},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.w2){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e]},
I(d){return this.iH(0,0)},
tQ(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rf(){return J.ij(D.cs.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ir(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hj.prototype={
e8(d){return new A.Hj(C.fZ(this.a,!0,y.i))},
gfc(d){return B.et},
gv(d){return this.a.length},
iH(d,e){return this.a[e].I(0)},
I(d){return this.iH(0,0)},
rg(d){return this.a[0].rg(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Hj){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bc(x)===C.bc(v)}else x=!1
return x},
gu(d){return C.bc(this.a)},
jw(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a6)(x),++v){u=x[v]
e.ir(u.a)
e.ir(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.C2.prototype={
e8(d){return new A.C2(new Int8Array(C.cu(this.a)))},
gfc(d){return B.GN},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.C2){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e]},
I(d){return this.iH(0,0)},
tQ(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rf(){return J.ij(D.jr.gan(this.a))},
jw(d,e){e.l3(J.dN(D.jr.gan(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hm.prototype={
aEX(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.oY()
t.$flags&2&&C.J(t)
t[0]=u
u=$.q5()[0]
w&2&&C.J(x)
x[v]=u}},
e8(d){return new A.Hm(new Int16Array(C.cu(this.a)))},
gfc(d){return B.GO},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hm){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e]},
I(d){return this.iH(0,0)},
tQ(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rf(){return J.ij(D.jq.gan(this.a))},
jw(d,e){var x,w=new Int16Array(1),v=J.cCu(D.jq.gan(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.k_(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hk.prototype={
aEW(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aa()
t=$.i2()
t.$flags&2&&C.J(t)
t[0]=u
u=$.lO()[0]
w&2&&C.J(x)
x[v]=u}},
e8(d){return new A.Hk(new Int32Array(C.cu(this.a)))},
gfc(d){return B.GP},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hk){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e]},
I(d){return this.iH(0,0)},
tQ(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
rf(){return J.ij(D.dc.gan(this.a))},
jw(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aMR()
v.$flags&2&&C.J(v)
v[0]=w
e.ir($.cu2()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Hl.prototype={
e8(d){return new A.Hl(C.fZ(this.a,!0,y.i))},
gfc(d){return B.GK},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Hl){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bc(x)===C.bc(v)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iH(d,e){return this.a[e].I(0)},
I(d){return this.iH(0,0)},
rg(d){return this.a[0].rg(0)},
jw(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a6)(x),++v){u=x[v]
t=$.aMR()
t.$flags&2&&C.J(t)
t[0]=u.a
s=$.cu2()
e.ir(s[0])
t[0]=u.b
e.ir(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.Ox.prototype={
aEZ(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aa()
t=$.i2()
t.$flags&2&&C.J(t)
t[0]=u
u=$.EU()[0]
w&2&&C.J(x)
x[v]=u}},
e8(d){return new A.Ox(new Float32Array(C.cu(this.a)))},
gfc(d){return B.GL},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ox){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
rf(){return J.ij(D.hn.gan(this.a))},
rg(d){return this.a[0]},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.blu(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.Ow.prototype={
aEU(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.So()
w&2&&C.J(x)
x[v]=u}},
e8(d){return new A.Ow(new Float64Array(C.cu(this.a)))},
gfc(d){return B.GM},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ow){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
rg(d){return this.a[0]},
rf(){return J.ij(D.ho.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.blv(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.Oy.prototype={
e8(d){return new A.Oy(new Uint8Array(C.cu(this.a)))},
gfc(d){return B.i2},
gv(d){return this.a.length},
rf(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Oy){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
jw(d,e){e.l3(this.a)},
k(d){return"<data>"}}
A.mk.prototype={
N(){return"BmpCompression."+this.b}}
A.aPf.prototype={}
A.Fm.prototype={
a6m(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vf||x===B.vg}else x=!0
if(x){x=q.as=d.aa()
w=A.coL(x)
q.CW=w
v=D.i.fN(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.aa()
u=A.coL(w)
q.cy=u
t=D.i.fN(w,u)
q.db=x?255/t:0
w=q.ax=d.aa()
u=A.coL(w)
q.dx=u
s=D.i.fN(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vg){o=q.ay=d.aa()
x=A.coL(o)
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
if(q.f<=8)q.bj2(d)},
gIt(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbC(d){return Math.abs(this.c)},
bj2(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ee(1,s.f)
s.ch=new A.ub(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.KQ(x,u,v,w,t)}},
baF(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cr()
for(v=7;v>=0;--v)e.$4(D.i.mR(w,v)&1,0,0,0)
return}else if(x===2){w=d.cr()
for(v=6;v>=0;v-=2)e.$4(D.i.mR(w,v)&2,0,0,0)}else if(x===4){w=d.cr()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cr(),0,0,0)
return}}x=o.r
if(x===B.vf&&o.f===32){u=d.aa()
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
if(o.gIt())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.Cw){q=d.cr()
r=d.cr()
s=d.cr()
p=d.cr()
return e.$4(s,r,q,o.gIt()?255:p)}else if(t===24){q=d.cr()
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
if(o.gIt())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.ck("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gc_(d){return this.b}}
A.VF.prototype={
k0(d){var x,w=null
if(!A.cuV(A.d9(d,!1,w,0)))return w
x=A.d9(d,!1,w,0)
this.a=x
return this.b=A.cW2(x,w)},
jn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.ni(f,f,f,f,0,B.bP,0,0)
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
else if(v===1)r=B.eJ
else{if(v===2)s=B.fd
else if(v===4)s=B.fe
else s=B.aJ
r=s}q=x?f:e.ch
p=A.i8(f,f,r,0,B.bP,e.gbC(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbC(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iw(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dU(0,m,f)
if(h==null)h=new A.fa()
for(;n.a<i;)e.baF(k,new A.aPe(n,g,i,e,h))}return p},
lc(d,e,f){if(this.k0(e)==null)return null
return this.jn(0)},
hq(d,e){return this.lc(0,e,null)}}
A.aTm.prototype={}
A.aSV.prototype={}
A.aSZ.prototype={}
A.aid.prototype={}
A.akN.prototype={
J3(){return this.w},
q9(d,e,f,g,h){throw C.t(A.ck("B44 compression not yet supported."))},
Eu(d,e,f){return this.q9(d,e,f,null,null)},
k(d){return C.H(this.r)+" "+this.x}}
A.O1.prototype={
N(){return"ExrChannelType."+this.b}}
A.Gt.prototype={
N(){return"ExrChannelName."+this.b}}
A.aie.prototype={
gbaw(){var x=this.c
x===$&&C.a()
return x},
aEM(d){var x=this,w=d.JB()
x.a=w
if(w.length===0)return
x.c=B.b70[d.aa()]
d.cr()
d.d+=3
x.f=d.aa()
x.r=d.aa()
w=x.a
if(w==="R"){x.w=!0
x.b=B.ai7}else if(w==="G"){x.w=!0
x.b=B.ai8}else if(w==="B"){x.w=!0
x.b=B.ai9}else if(w==="A"){x.w=!0
x.b=B.aia}else{x.w=!1
x.b=B.aib}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.ck("EXR Invalid pixel type: "+x.gbaw().k(0)))}}}
A.tG.prototype={
N(){return"ExrCompressorType."+this.b}}
A.aWA.prototype={
q9(d,e,f,g,h){throw C.t(A.ck("Unsupported compression type"))},
Eu(d,e,f){return this.q9(d,e,f,null,null)}}
A.b1L.prototype={}
A.aif.prototype={}
A.aig.prototype={
a6o(d){var x,w,v,u,t=this,s=A.d9(d,!1,null,0)
if(s.aa()!==20000630)throw C.t(A.ck("File is not an OpenEXR image file."))
x=t.d=s.cr()
if(x!==2)throw C.t(A.ck("Cannot read version "+x+" image files."))
x=t.e=s.q7()
if((x&4294967289)>>>0!==0)throw C.t(A.ck("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cGn(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cGn(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.ck("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a6)(x),++u)x[u].bj1(s)
t.b_D(s)},
b_D(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a6)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b_N(u,d)
else t.b_L(u,d)}},
b_N(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
if(x)if(u.aa()!==s)throw C.t(A.ck("Invalid Image Data"))
k=u.aa()
j=u.aa()
u.aa()
u.aa()
i=u.iw(u.aa())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.q9(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mu(h,0,f,0,!1)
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
a8=$.i5
a9=(a8!=null?a8:A.iW())[h]
break
case 2:a9=e.au()
break
case 0:a9=e.aa()
break
default:a9=b2}h=a5.d
h===$&&C.a()
a2+=h
h=a5.w
h===$&&C.a()
if(h){h=b3.a
b0=h==null?b2:h.dU(a6,g,b2)
if(b0==null)b0=new A.fa()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eO(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b_L(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cC(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.aa()!==3.141592653589793)throw C.t(A.ck("Invalid Image Data"))
n=t.aa()
m=$.i2()
m.$flags&2&&C.J(m)
m[0]=n
n=$.lO()
m[0]=t.aa()
l=t.iw(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.Eu(l,0,p)
m=n.length
k=new A.mu(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.i5
a1=(m!=null?m:A.iW())[n]
break
case 2:a1=k.au()
break
case 0:a1=k.aa()
break
default:a1=a4}n=e.d
n===$&&C.a()
g+=n
n=e.w
n===$&&C.a()
if(n){n=a5.a
a2=n==null?a4:n.dU(a0,p,a4)
if(a2==null)a2=new A.fa()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eO(a0,p,a1,0,0)}}}++h;++p}}},
gc_(d){return this.a},
gbC(d){return this.b}}
A.XF.prototype={
aEN(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.P(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hf;!0;){t=a6.JB()
if(t.length===0)break
a6.JB()
s=a6.aa()
r=a6.iw(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.aid(s))
switch(t){case"channels":for(;!0;){q=new A.aie()
q.aEM(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.wX)u=B.hf
else u=p===B.wY?B.hW:B.hX}else{o=q.c
o===$&&C.a()
if(o===B.wX){o=a1.w
n=a1.x
a3.m(0,p,new A.OD(new Uint16Array(o*n),o,n,1))}else if(o===B.wY){o=a1.w
n=a1.x
a3.m(0,p,new A.OE(new Float32Array(o*n),o,n,1))}else if(o===B.Ff){o=a1.w
n=a1.x
a3.m(0,p,new A.OI(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.aa()
n=$.i2()
n.$flags&2&&C.J(n)
n[0]=o
o=$.EU()
p[0]=o[0]
p=a1.at
n[0]=r.aa()
m=o[0]
p.$flags&2&&C.J(p)
p[1]=m
m=a1.at
n[0]=r.aa()
p=o[0]
m.$flags&2&&C.J(m)
m[2]=p
p=a1.at
n[0]=r.aa()
m=o[0]
p.$flags&2&&C.J(p)
p[3]=m
m=a1.at
n[0]=r.aa()
p=o[0]
m.$flags&2&&C.J(m)
m[4]=p
p=a1.at
n[0]=r.aa()
m=o[0]
p.$flags&2&&C.J(p)
p[5]=m
m=a1.at
n[0]=r.aa()
p=o[0]
m.$flags&2&&C.J(m)
m[6]=p
p=a1.at
n[0]=r.aa()
o=o[0]
p.$flags&2&&C.J(p)
p[7]=o
break
case"compression":a1.ax=B.bal[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.aa()
o=$.i2()
o.$flags&2&&C.J(o)
o[0]=p
p=$.lO()
n=p[0]
o[0]=r.aa()
m=p[0]
o[0]=r.aa()
l=p[0]
o[0]=r.aa()
p=a1.r=C.c([n,m,l,p[0]],w)
a1.w=p[2]-p[0]+1
a1.x=p[3]-p[1]+1
break
case"displayWindow":p=r.aa()
o=$.i2()
o.$flags&2&&C.J(o)
o[0]=p
$.lO()
o[0]=r.aa()
o[0]=r.aa()
o[0]=r.aa()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.aa()
o=$.i2()
o.$flags&2&&C.J(o)
o[0]=p
$.EU()
break
case"screenWindowCenter":p=r.aa()
o=$.i2()
o.$flags&2&&C.J(o)
o[0]=p
$.EU()
o[0]=r.aa()
break
case"screenWindowWidth":p=r.aa()
o=$.i2()
o.$flags&2&&C.J(o)
o[0]=p
$.EU()
break
case"tiles":a1.dx=r.aa()
a1.dy=r.aa()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.JB()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.ck("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.i8(a2,a2,u,0,B.bP,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dg(a3,a3.r,a3.e,a3.$ti.i("dg<1>"));x.A();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.axj(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aI9(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aIa(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a7z(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a7z(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aI6()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cER(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.yV(v*w,new A.aWC(x,a1),!0,y.bk)}else{x=a1.x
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
x=A.cER(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.J3()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fV(a1.x+x,x)
a1.ay=C.c([new Uint32Array(x-1)],y.w)}},
aI9(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Mi(w):u.LE(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Mi(v):u.LE(v))+1
break
default:throw C.t(A.ck("Unknown LevelMode format."))}return x},
aIa(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Mi(w):u.LE(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Mi(v):u.LE(v))+1
break
default:throw C.t(A.ck("Unknown LevelMode format."))}return x},
Mi(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
LE(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aI6(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a7z(d,e,f,g,h){var x,w,v,u,t,s,r=J.k3(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ee(1,v)
t=D.i.fV(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fV(s+g-1,g)}return r}}
A.akO.prototype={
bj1(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a2M()
v.$flags&2&&C.J(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a2M()
v.$flags&2&&C.J(v)
v[x]=u}}}}
A.b1M.prototype={
aF3(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.k3(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aEv()
u.y=s
w=u.w
w.toString
v=D.i.b6(w*u.x,2)
u.z=new Uint16Array(v)},
J3(){return this.x},
q9(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
if(j>=8192)throw C.t(A.ck("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iF(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b0M(i,d)
A.cZl(a4,a4.aa(),a3.z,r)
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
A.cZp(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aGD(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qG(!1,v*a3.x+73728)}v.a=0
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
return J.dN(D.U.gan(v.c),0,v.a)},
Eu(d,e,f){return this.q9(d,e,f,null,null)},
aGD(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.J(e)
e[w]=v}},
b0M(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.J(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.J(e)
e[u]=0}return w-1}}
A.aEv.prototype={}
A.b1N.prototype={
J3(){return this.x},
q9(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iL.zl(a0.h1()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qG(!1,f.x*d)}d.a=0
x=C.c([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dN(D.cs.gan(w),0,null)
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
return J.dN(D.U.gan(d.c),0,d.a)},
Eu(d,e,f){return this.q9(d,e,f,null,null)}}
A.b1O.prototype={
J3(){return 1},
q9(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qG(!1,(h-d.d)*2)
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
u=$.oZ()
u.$flags&2&&C.J(u)
u[0]=v
t=$.q6()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bb(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bb(J.K(d.a,d.d++))}q=J.dN(D.U.gan(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.J(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b6(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.J(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
Eu(d,e,f){return this.q9(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.akP.prototype={
J3(){return this.x},
q9(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iL.zl(d.h1())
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
u=D.i.b6(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.J(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
Eu(d,e,f){return this.q9(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.aWB.prototype={
k0(d){var x=new A.aig(C.c([],y.m))
x.a6o(d)
return this.a=x},
jn(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lc(d,e,f){this.a=A.cZn(e)
return this.jn(0)}}
A.Yq.prototype={
bcz(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.m6(t)
r=w.m4(t)
q=w.m3(t)
p=w.nk(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a4f(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.ub(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.m6(u)
s=x.m4(u)
r=x.m3(u)
v.KQ(u,t,s,r,u===q.c?0:255)}return v}}
A.Yr.prototype={
aEQ(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cr()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cFA(D.i.ee(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.o9(w,u,t,s)}}r.x=d.d-d.b}}
A.akQ.prototype={}
A.ajq.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.b__.prototype={
k0(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.d9(d,!1,null,0)
n.a=new A.ajq(C.c([],y.b))
if(!n.aau())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.age()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Yq(t,s,r,new A.ub(new Uint8Array(C.cu(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iG(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.NU()}else if(J.u(v,249)){u=n.f
u.toString
n.b_z(u)}else n.NU()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b_z(d){var x,w,v,u=this
d.cr()
x=d.cr()
u.e=d.au()
u.d=d.cr()
d.cr()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.L8(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.age()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d_g(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jn(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aKr(v)},
lc(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.k0(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jn(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jn(u)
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
if(t){v.mk(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.i8(a6,a6,B.aJ,0,B.bP,r,a6,0,1,l.a4f(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.U.gaj(t)?t[0]:0
r=l.d
j=r.m6(t)
i=r.m4(t)
h=r.m3(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mr(0,new A.y2(t))}else if(t!==3){t=a9.a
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
t=t==null?a6:t.geE()
t.toString
f=C.P(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bcz(t.m6(e),t.m4(e),t.m3(e),t.nk(e)))
t=k.a
d=t==null?a6:J.ij(t.gan(t))
if(d==null){t=k.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.U.gan(new Uint8Array(0))
d=J.ij(t)}t=w.a
a0=t==null?a6:J.ij(t.gan(t))
if(a0==null){t=w.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.U.gan(new Uint8Array(0))
a0=J.ij(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.J(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gab(t);t.A();){a4=t.gU(t)
if(a4.gaK(a4)!==0){r=a4.gi8(a4)
q=a9.a
q===$&&C.a()
p=a4.gis(a4)
o=a9.b
o===$&&C.a()
k.tR(r+q,p+o,a4)}}v.mk(k)
w=k}return v},
age(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.akQ()
x.aEQ(w);++this.f.d
this.NU()
return x},
aKr(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cr()
w=D.i.ew(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.ew(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.J(x)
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
s=A.i8(m,m,B.aJ,0,B.bP,w,m,0,1,t.a4f(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.an0[q];o<w;o+=B.b1L[q],++p){if(!n.aav(r))return s
n.ahO(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.aav(r))return s
n.ahO(s,o,t,r)}return s},
ahO(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eO(x,e,w,0,0)}},
aau(){var x,w,v,u,t,s=this,r=s.f.iG(6)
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
x.c=new A.y2(new Uint8Array(C.cu(C.c([s.f.cr()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cFA(D.i.ee(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.o9(v,u,t,w)}}s.a.toString
return!0},
aav(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aKE(d))return!1
if(x.as===0)x.NU()
return!0},
NU(){var x,w,v,u=this.f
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
x=J.K(v,w)}return!0},
aKE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aKD()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.J(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.ew(1,v)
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
t=l.Wo(v,s,t)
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
v=l.Wo(t,v,n)
o.$flags&2&&C.J(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Wo(t,p,n)
o.$flags&2&&C.J(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aKD(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aGZ()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.ew(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b5t[w]
t.at=D.i.fN(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Wo(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aGZ(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cr()
s&2&&C.J(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.U.hj(u,1,1+t,v.f.iF(t).h1())
u=v.w
x=u[1]
u.$flags&2&&C.J(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.J(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Os.prototype={
N(){return"IcoType."+this.b}}
A.b0I.prototype={
gc_(){return 0},
gbC(){return 0}}
A.akn.prototype={}
A.b0H.prototype={
gbC(d){return D.i.b6(A.Fm.prototype.gbC.call(this,0),2)},
gIt(){return!(this.d===40&&this.f===32)&&A.Fm.prototype.gIt.call(this)}}
A.akm.prototype={
k0(d){var x=A.d9(d,!1,null,0)
this.a=x
return this.b=A.cFU(x)},
lc(d,e,f){var x,w,v,u=this
if(u.k0(e)==null)return null
x=u.b.e.length
if(x===1)return u.jn(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jn(v)
if(f==null)continue
if(w==null){f.w=B.bP
w=f}else w.mk(f)}return w},
jn(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aN1(x,a7,a7+v)
t=new A.a0q(A.cwv())
y.D.a(u)
if(t.DC(u))return t.hq(0,u)
s=A.qG(!1,14)
s.k_(19778)
s.ir(v)
s.ir(0)
s.ir(0)
a7=A.d9(u,!1,a6,0)
x=A.cD6(A.d9(J.dN(D.U.gan(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.aa()
q=a7.aa()
p=$.i2()
p.$flags&2&&C.J(p)
p[0]=q
q=$.lO()
o=q[0]
p[0]=a7.aa()
q=q[0]
n=a7.au()
m=a7.au()
l=B.RJ[a7.aa()]
a7.aa()
p[0]=a7.aa()
p[0]=a7.aa()
p=a7.aa()
a7.aa()
k=new A.b0H(x,o,q,r,n,m,l,p,v)
k.a6m(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ee(1,m):40+4*p
x.b=j
s.a-=4
s.ir(j)
i=A.d9(u,!1,a6,0)
h=new A.aTm(!0)
h.a=i
h.b=k
g=h.jn(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b6(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b6(A.Fm.prototype.gbC.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iw(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dU(0,a0,a6)
if(a2==null)a2=new A.fa()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.ew(1,a5))>>>0!==0)a2.saK(0,0)
a2.A();++a3;--a5}}}return g}}
A.aeN.prototype={}
A.H4.prototype={}
A.H5.prototype={}
A.YJ.prototype={}
A.b29.prototype={}
A.Cr.prototype={}
A.b2b.prototype={
arg(d){var x,w,v,u,t,s=this,r=A.d9(d,!0,null,0)
s.a=r
x=r.L8(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.ua()!==216)return!1
w=s.ua()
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
break}w=s.ua()}return v&&u},
biZ(d){var x,w,v,u,t,s,r,q=this
q.a=A.d9(d,!0,null,0)
if(q.ua()!==216)return null
x=new A.b2f()
w=q.ua()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aK(A.ck("Invalid Block"))
t=q.a
d=t.iw(s-2)
t.d=t.d+(d.c-d.d)
q.aes(w,d)
v=!0
break
case 218:q.agd()
u=!0
break
default:q.agd()
break}w=q.ua()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.av(q.x)
return v&&u?x:t},
mJ(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.d9(e,!0,null,0)
p.b_s()
if(p.x.length!==1)throw C.t(A.ck("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aH4(u,t)
v=v===1&&s===2?1:0
x.push(new A.aeN(u,v,r===1&&q===2?1:0))}},
b_s(){var x,w,v,u,t,s=this
if(s.ua()!==216)throw C.t(A.ck("Start Of Image marker not found."))
x=s.ua()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aK(A.ck("Invalid Block"))
w=s.a
u=w.iw(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b_t(x,u)
break
case 219:s.b_x(u)
break
case 192:case 193:case 194:s.aes(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.ck("Unhandled frame type "+D.i.jv(x,16)))
case 196:s.b_w(u)
break
case 221:s.e=u.au()
break
case 218:s.b_K(u)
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
break}if(x!==0)throw C.t(A.ck("Unknown JPEG marker "+D.i.jv(x,16)))
break}x=s.ua()}},
agd(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.ck("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
ua(){var x,w=this,v=w.a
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
b_y(d){if(d.aa()!==1165519206)return
if(d.au()!==0)return
this.r.mJ(0,d)},
b_t(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b2g()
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
s.L8(14+3*w*v,14)}}else if(d===225)t.b_y(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b29()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.bj5()}catch(u){C.bP(u)}},
b_x(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.ck("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.rN[r]
v.$flags&2&&C.J(v)
v[p]=q}}if(u)throw C.t(A.ck("Bad length for DQT block"))},
aes(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.ck("Duplicate JPG frame data found."))
x=q.d=new A.al_(C.P(y.p,y.c),C.c([],y.t))
x.b=d===194
x.c=e.cr()
x=q.d
x.toString
x.d=e.au()
x=q.d
x.toString
x.e=e.au()
w=e.cr()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.Cr(s&15,t&15,x,r))}q.d.mH()
q.x.push(q.d)},
b_w(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iw(q)
d.d=d.d+(o.c-o.d)
n=o.h1()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aHb(r,n)}},
b_K(d){var x,w,v,u,t,s,r,q=this,p=d.cr()
if(p<1||p>4)throw C.t(A.ck("Invalid SOS block"))
x=C.yV(p,new A.b2d(q,d),!0,y.c)
w=d.cr()
v=d.cr()
u=d.cr()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.al0(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.n1(0)},
aHb(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.c([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.SZ(C.c([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.YJ(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.c([],x)
p=new A.SZ(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.H5(s)}++v}++u
if(u<m){s=C.c([],x)
p=new A.SZ(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.H5(s)
w=p}}return n[0].a},
aH4(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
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
A.diN(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.J(f)
f[i+n]=k}}}}return t}}
A.SZ.prototype={}
A.al_.prototype={
mH(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.G(x).i("dg<1>"),v=new C.dg(x,x.r,x.e,w);v.A();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.ho(v/8/g.f)
v=g.d
v.toString
g.x=D.k.ho(v/8/g.r)
for(w=new C.dg(x,x.r,x.e,w),v=y.k,t=y.q;w.A();){s=x.h(0,w.d)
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
k=J.k3(l,t)
for(j=0;j<l;++j){i=J.k3(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b2f.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.b2g.prototype={}
A.al0.prototype={
n1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaKl():h.gaKn()
else x=h.at===0?h.gaKc():h.gaKe()
else x=h.gaKi()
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aKs(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
yN(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.mR(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cr()
w.ay=x
if(x===255)if(v.cr()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
Gb(d){var x,w=new A.H5(d)
for(;x=this.yN(),x!=null;){if(w instanceof A.H5)w=w.a[x]
if(w instanceof A.YJ)return w.a}return null},
Y6(d){var x,w
for(x=0;d>0;){w=this.yN()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
GD(d){var x
if(d==null)return 0
if(d===1)return this.yN()===1?1:-1
x=this.Y6(d)
if(x==null)return 0
if(x>=D.i.ew(1,d-1))return x
return x+D.i.ee(-1,d)+1},
aKj(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.Gb(q)
w=x===0?0:r.GD(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.J(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.Gb(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.GD(t)
e[B.rN[v]]=t;++v}},
aKm(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.Gb(v)
w=x===0?0:D.i.ee(this.GD(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.J(e)
e[0]=v},
aKo(d,e){var x=e[0],w=this.yN()
w.toString
w=D.i.ee(w,this.ax)
e.$flags&2&&C.J(e)
e[0]=(x|w)>>>0},
aKd(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.Gb(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Y6(s)
o.toString
p.CW=o+D.i.ee(1,s)-1
break}x+=16
continue}x+=s
r=B.rN[x]
u=p.GD(t)
q=D.i.ee(1,o)
v&2&&C.J(e)
e[r]=u*q;++x}},
aKf(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.rN[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.Gb(t)
if(s==null)throw C.t(A.ck("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Y6(v)
t.toString
p.CW=t+D.i.ee(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.ck("invalid ACn encoding"))
p.cy=p.GD(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.yN()
t.toString
t=D.i.ee(t,x)
w&2&&C.J(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.yN()
q.toString
q=D.i.ee(q,x)
w&2&&C.J(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ee(t,x)
w&2&&C.J(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.yN()
q.toString
q=D.i.ee(q,x)
w&2&&C.J(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aKs(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fV(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.P7.prototype={
k0(d){A.d9(d,!0,null,0)
return A.b2c().biZ(d)},
lc(d,e,f){var x=A.b2c()
x.mJ(0,e)
if(x.x.length!==1)throw C.t(A.ck("only single frame JPEGs supported"))
return A.dgA(x)},
hq(d,e){return this.lc(0,e,null)}}
A.Q3.prototype={
N(){return"PngDisposeMode."+this.b}}
A.a0p.prototype={
N(){return"PngBlendMode."+this.b}}
A.a0r.prototype={}
A.akR.prototype={}
A.CY.prototype={
N(){return"PngFilterType."+this.b}}
A.bbx.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.b1P.prototype={}
A.a0q.prototype={
DC(d){var x,w=A.d9(d,!0,null,0).iF(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.RZ[x])return!1
return!0},
k0(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.d9(b4,!0,b2,0)
b1.d=b3
x=b3.iF(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.RZ[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.aa()
n=b1.d.iG(4)
switch(n){case"tEXt":q=b1.d
m=q.iw(o)
q.d=q.d+(m.c-m.d)
l=m.h1()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.el.hq(0,new Uint8Array(l.subarray(0,C.uV(0,w,k)))),D.el.hq(0,new Uint8Array(l.subarray(q,C.uV(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iw(o)
q.d=q.d+(m.c-m.d)
j=A.cC(m,b2,0)
j.aa()
j.aa()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iw(o)
q.d=q.d+(m.c-m.d)
i=A.cC(m,b2,0)
h=i.h1()
b3.a=i.aa()
b3.b=i.aa()
b3.c=J.K(i.a,i.d++)
b3.d=J.K(i.a,i.d++)
J.K(i.a,i.d++)
b3.f=J.K(i.a,i.d++)
b3.r=J.K(i.a,i.d++)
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
break}if(b1.d.aa()!==A.xH(h,A.xH(new C.c2(n),0)))throw C.t(A.ck("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iw(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h1()
if(b1.d.aa()!==A.xH(s.a(b3.w),A.xH(new C.c2(n),0)))throw C.t(A.ck("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iw(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h1()
g=b1.d.aa()
q=b3.x
q.toString
if(g!==A.xH(q,A.xH(new C.c2(n),0)))throw C.t(A.ck("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.ck("Invalid gAMA chunk"))
b1.d.aa()
b1.d.d+=4
break
case"IDAT":t.push(p)
q=b1.d
q.d=(q.d+=o)+4
break
case"acTL":b3.ch=b1.d.aa()
b1.d.aa()
b1.d.d+=4
break
case"fcTL":b1.d.aa()
f=b1.d.aa()
e=b1.d.aa()
d=b1.d.aa()
a0=b1.d.aa()
a1=b1.d.au()
a2=b1.d.au()
q=b1.d
a3=J.K(q.a,q.d++)
q=b1.d
a4=J.K(q.a,q.d++)
q=B.aEC[a3]
a5=B.b9v[a4]
v.push(new A.akR(C.c([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.aa()
D.h.gaQ(v).y.push(p)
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
if(q!=null){q=D.U.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.FJ(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.aeH(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.JB()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iw(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h1()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jn(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.c([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.aa()
r=a9.d.iG(4)
b6=a9.d
q=b6.iw(s)
b6.d=b6.d+(q.c-q.d)
p=q.h1()
u+=p.length
w.push(p)
if(a9.d.aa()!==A.xH(p,A.xH(new C.c2(r),0)))throw C.t(A.ck("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a6)(w),++n){p=w[n]
J.cCE(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.ck("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.c([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.aa()
b6=a9.d
b6.iG(4)
b6.d+=4
b6=a9.d
q=b6.iw(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h1()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a6)(w),++n){p=w[n]
J.cCE(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iL.zl(b1)}catch(k){return b0}j=A.d9(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.ub(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.KQ(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.ew(1,b5)
b6=new Uint8Array(h*4)
i=new A.ub(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.KQ(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eJ
else if(b5===2)a5=B.fd
else{if(b5===4)b6=B.fe
else b6=b5===16?B.cS:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.i8(b0,b0,a5,0,B.bP,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.yL(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.yL(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.yL(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.yL(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.yL(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.yL(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.yL(j,a6,0,1,1,2,b3,b4>>>1)}else a9.aZB(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.YL(b2.Q,B.xh,b5)
b2=b2.ax
if(b2.a!==0)a6.b6R(b2)
return a6},
lc(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.k0(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jn(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jn(s)
if(r==null)continue
if(t==null||u==null){t=r.a_z(r.go1())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a3j}else o=!1
if(o){q=a0.f
r.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
t.mk(r)
u=r
continue}i=t.x
u=A.C3((i===$?t.x=C.c([],v):i)[q],!1,!1)
h=p.w
if(h===B.a3l){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.FJ(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dgc(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a3m&&s>1){i=t.x
if(i===$)i=t.x=C.c([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.czV(u,i[s-2],B.ve,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a3k?B.ve:B.vd
u=A.czV(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mk(u)}return t},
hq(d,e){return this.lc(0,e,null)},
yL(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.c([null,null],y.e)
s=C.c([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.Rf[J.K(a0.a,a0.d++)]
m=a0.iw(u)
a0.d=a0.d+(m.c-m.d)
d=m.h1()
t[o]=d
o=1-o
f.ahe(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mu(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.aet(k,s)
l=a1.a
l=l==null?null:l.dU(j,q,null)
f.Yz(l==null?new A.fa():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.Yz(a1.jL(j+g,l),s)}}},
aZB(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c9(t,0,!1,y.p)
q=C.c([r,r],y.S)
p=C.c([0,0,0,0],y.t)
f=a0.a
o=f.gab(f)
o.A()
for(n=0,m=0;n<u;++n,m=j){l=B.Rf[J.K(d.a,d.d++)]
k=d.iw(t)
d.d=d.d+(k.c-k.d)
f=k.h1()
q[m]=f
j=1-m
g.ahe(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mu(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.aet(i,p)
g.Yz(o.gU(o),p)
o.A()}}},
ahe(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
default:throw C.t(A.ck("Invalid filter value: "+d.k(0)))}},
qA(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cr()
if(e===16)return d.au()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.ck("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.K(v,w)
w=s.c
s.b=D.i.ew(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fN(s.b,x)
s.c=x
return w&t},
aet(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qA(d,w.c)
return
case 2:e[0]=x.qA(d,w.c)
e[1]=x.qA(d,w.c)
e[2]=x.qA(d,w.c)
return
case 3:e[0]=x.qA(d,w.c)
return
case 4:e[0]=x.qA(d,w.c)
e[1]=x.qA(d,w.c)
return
case 6:e[0]=x.qA(d,w.c)
e[1]=x.qA(d,w.c)
e[2]=x.qA(d,w.c)
e[3]=x.qA(d,w.c)
return}throw C.t(A.ck("Invalid color type: "+v+"."))},
Yz(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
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
return}throw C.t(A.ck("Invalid color type: "+p+"."))}}
A.CZ.prototype={
N(){return"PnmFormat."+this.b}}
A.Jb.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.bby.prototype={
DC(d){var x
this.b=A.d9(d,!1,null,0)
x=this.Mt()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lc(d,e,f){if(this.k0(e)==null)return null
return this.jn(0)},
k0(d){var x,w,v=this
v.b=A.d9(d,!1,null,0)
x=v.Mt()
if(x==="P1"){w=v.a=new A.Jb(B.no)
w.e=B.a3n}else if(x==="P2"){w=v.a=new A.Jb(B.no)
w.e=B.a3o}else if(x==="P5"){w=v.a=new A.Jb(B.no)
w.e=B.A6}else if(x==="P3"){w=v.a=new A.Jb(B.no)
w.e=B.a3p}else if(x==="P6"){w=v.a=new A.Jb(B.no)
w.e=B.A7}else return v.b=null
w.a=v.Gy()
w=v.a
w.toString
w.b=v.Gy()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jn(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a3n){x=q.a
w=A.i8(r,r,B.eJ,0,B.bP,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gab(q);q.A();){v=q.gU(q)
if(s.Mt()==="1")v.jN(1,1,1)
else v.jN(0,0,0)}return w}else if(x===B.a3o||x===B.A6){u=s.Gy()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i8(r,r,s.amG(u),0,B.bP,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gab(q);q.A();){v=q.gU(q)
t=s.Nv(s.a.e,u)
v.jN(t,t,t)}return w}else if(x===B.a3p||x===B.A7){u=s.Gy()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i8(r,r,s.amG(u),0,B.bP,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gab(q);q.A();)q.gU(q).jN(s.Nv(s.a.e,u),s.Nv(s.a.e,u),s.Nv(s.a.e,u))
return w}return r},
amG(d){if(d>255)return B.cS
if(d>15)return B.aJ
if(d>3)return B.fe
if(d>1)return B.fd
return B.eJ},
Nv(d,e){if(d===B.A6||d===B.A7)return this.b.cr()
return this.Gy()},
Gy(){var x,w,v=this.Mt()
if(J.bQ(v)===0)return 0
try{x=C.ff(v,null,null)
return x}catch(w){return 0}},
Mt(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.h_(x,0)
w=D.q.ei(t.bj4())
if(w.length===0)return""
for(;D.q.cJ(w,"#");)w=D.q.ei(this.b.apX(70))
t=y.U
v=C.a5(new C.b2(C.c(w.split(" "),y.T),new A.bbz(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.q.cJ(v[u],"#")){D.h.sv(v,u)
break}D.h.H(x,v)
if(x.length===0)return""
return D.h.h_(x,0)}}
A.apR.prototype={}
A.apS.prototype={}
A.wI.prototype={}
A.apU.prototype={}
A.apV.prototype={}
A.apY.prototype={}
A.apZ.prototype={}
A.a0D.prototype={}
A.apX.prototype={}
A.bcg.prototype={
aFj(d){var x,w,v,u,t=this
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
v.$flags&2&&C.J(v)
v[w]=u
u=t.f
v=d.au()
u.$flags&2&&C.J(u)
u[w]=v
v=t.r
u=d.au()
v.$flags&2&&C.J(v)
v[w]=u
u=t.w
v=d.au()
u.$flags&2&&C.J(u)
u[w]=v}}}}
A.Qc.prototype={
apW(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b_J(d,e,f,g)
break
case 1:if(i==null)i=this.b_G(d,f)
g.toString
this.b_I(d,e,f,g,i,j)
break
default:throw C.t(A.ck("Unsupported compression: "+h))}},
bj3(d,e,f,g){return this.apW(d,e,f,g,null,null,0)},
b_G(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b_J(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.U.j4(x,0,w,255)
return}this.c=d.iF(w).h1()},
b_I(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.U.j4(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iw(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aKx(s,x,v)
v+=e}},
aKx(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.oZ()
t.$flags&2&&C.J(t)
t[0]=u
s=$.q6()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.K(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.J(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.K(d.a,d.d++)
w&2&&C.J(e)
e[f]=u}}}}}
A.ui.prototype={
N(){return"PsdColorMode."+this.b}}
A.bci.prototype={
aFk(d){var x,w,v=this
v.as=A.d9(d,!0,null,0)
v.aZZ()
if(v.c!==943870035)return
x=v.as.aa()
v.as.iF(x)
x=v.as.aa()
v.at=v.as.iF(x)
x=v.as.aa()
v.ax=v.as.iF(x)
w=v.as
v.ay=w.iF(w.c-w.d)},
n1(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b_E()
w.b_F()
w.b_H()
w.ay=w.ax=w.at=w.as=null
return!0},
ald(){if(!this.n1(0))return null
return this.bjG()},
bjG(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.i8(e,e,B.aJ,0,B.bP,f.b,e,0,4,e,B.aJ,d,!1)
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
m=n==null?e:n.dU(o,r,e)
if(m==null)m=new A.fa()
l=D.k.I(m.gaz(m))
k=D.k.I(m.gaM())
j=D.k.I(m.gaN(m))
i=D.k.I(m.gaK(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dU(n+o,q,e)
if(g==null)g=new A.fa()
f.aGN(D.k.I(g.gaz(g)),D.k.I(g.gaM()),D.k.I(g.gaN(g)),D.k.I(g.gaK(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aGN(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bcj(d,h)
v=A.bcj(e,i)
w=A.bcj(f,j)
x=k
break
case 1818391150:u=A.bcl(d,h)
v=A.bcl(e,i)
w=A.bcl(f,j)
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
case 1935897198:u=A.cxp(d,h)
v=A.cxp(e,i)
w=A.cxp(f,j)
x=k
break
case 1684633120:u=A.bck(d,h)
v=A.bck(e,i)
w=A.bck(f,j)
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
case 1870030194:u=A.cxn(d,h,g,k)
v=A.cxn(e,i,g,k)
w=A.cxn(f,j,g,k)
x=k
break
case 1934387572:u=A.cxq(d,h)
v=A.cxq(e,i)
w=A.cxq(f,j)
x=k
break
case 1749838196:u=A.cxl(d,h)
v=A.cxl(e,i)
w=A.cxl(f,j)
x=k
break
case 1984719220:u=A.cxr(d,h)
v=A.cxr(e,i)
w=A.cxr(f,j)
x=k
break
case 1816947060:u=A.cxm(d,h)
v=A.cxm(e,i)
w=A.cxm(f,j)
x=k
break
case 1884055924:u=A.cxo(d,h)
v=A.cxo(e,i)
w=A.cxo(f,j)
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
case 1936553316:u=A.cxk(d,h)
v=A.cxk(e,i)
w=A.cxk(f,j)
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
n.saK(0,D.k.I(g*t+x*s))},
aZZ(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.aa()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iF(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.aa()
v.a=v.as.aa()
v.f=v.as.au()
v.r=B.bhQ[v.as.au()]},
b_E(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.aa()
v=s.at.au()
x=s.at
u=J.K(x.a,x.d++)
s.at.iG(u)
if((u&1)===0)++s.at.d
u=s.at.aa()
x=s.at
t=x.iw(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.apT())}},
b_F(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.aa()
if((x&1)!==0)++x
w=o.ax.iF(x)
n=y.l
o.w=C.c([],n)
if(x>0){v=w.au()
u=$.oY()
u.$flags&2&&C.J(u)
u[0]=v
t=$.q5()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.apW(C.P(v,u),C.c([],n),C.c([],s))
q.aFl(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].biY(w,o)
x=o.ax.aa()
p=o.ax.iF(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cr()}},
b_H(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.Qc(s)
s.apW(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cIn(r.r,r.f,r.a,r.b,r.x)},
gc_(d){return this.a},
gbC(d){return this.b}}
A.apT.prototype={}
A.apW.prototype={
aFl(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.aa(),a0=$.i2()
a0.$flags&2&&C.J(a0)
a0[0]=d
d=$.lO()
e.a=d[0]
a0[0]=a1.aa()
e.b=d[0]
a0[0]=a1.aa()
e.c=d[0]
a0[0]=a1.aa()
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
a0=$.oY()
a0.$flags&2&&C.J(a0)
a0[0]=d
v=$.q5()[0]
a1.aa()
e.as.push(new A.Qc(v))}u=a1.aa()
if(u!==943868237)throw C.t(A.ck("Invalid PSD layer signature: "+D.i.jv(u,16)))
e.r=a1.aa()
e.w=a1.cr()
a1.cr()
e.y=a1.cr()
if(a1.cr()!==0)throw C.t(A.ck("Invalid PSD layer data"))
t=a1.aa()
s=a1.iF(t)
if(t>0){t=s.aa()
if(t>0){r=s.iF(t)
d=r.d
r.aa()
r.aa()
r.aa()
r.aa()
r.cr()
r.cr()
if(r.c-d===20)r.d+=2
else{r.cr()
r.cr()
r.aa()
r.aa()
r.aa()
r.aa()}}t=s.aa()
if(t>0)new A.bcg().aFj(s.iF(t))
t=s.cr()
s.iG(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.aa()
if(u!==943868237)throw C.t(A.ck("PSD invalid signature for layer additional data: "+D.i.jv(u,16)))
n=s.iG(4)
t=s.aa()
m=s.iw(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d3F(n,m))
if(n==="lrFX"){k=A.cC(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iG(4)
h=k.iG(4)
g=k.aa()
if(h==="dsdw"){f=new A.apS()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iG(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.apV()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.aa()
k.aa()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iG(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.apY()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iG(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="iglw"){f=new A.apU()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iG(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="bevl"){f=new A.apR()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.aa()
k.iG(8)
k.iG(8)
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
k.au()}}else if(h==="sofi"){f=new A.apZ()
p.push(f)
f.a=k.aa()
k.iG(4)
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
biY(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bj3(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cIn(w,v,u,t,x)}}
A.Qd.prototype={}
A.bch.prototype={
lc(d,e,f){var x,w,v,u=null,t=A.cxj(e)
this.a=t
x=1
if(x===1){t=t.ald()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.ald()
if(f==null)continue
if(w==null){f.w=B.aiJ
w=f}else w.mk(f)}return w},
k0(d){return this.a=A.cxj(d)}}
A.a0F.prototype={}
A.uj.prototype={
aX(d,e){return new A.uj(this.a*e,this.b*e,this.c*e)},
al(d,e){return new A.uj(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.uj(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.ly.prototype={
aX(d,e){var x=this
return new A.ly(x.a*e,x.b*e,x.c*e,x.d*e)},
al(d,e){var x=this
return new A.ly(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.ly(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a0E.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.Qe.prototype={
gbC(d){return this.f},
gc_(d){return this.r}}
A.aq_.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.rB.prototype={
sHG(d){var x=this.a,w=this.b
x.$flags&2&&C.J(x)
x[w+1]=d},
Kd(){var x=this.e,w=this.d
if(x)return new A.uj(B.fJ[w>>>9],B.fJ[w>>>4&31],B.eQ[w&15])
else return new A.uj(B.eQ[w>>>7&15],B.eQ[w>>>3&15],B.rJ[w&7])},
Kf(){var x=this.e,w=this.d
if(x)return new A.ly(B.fJ[w>>>9],B.fJ[w>>>4&31],B.eQ[w&15],255)
else return new A.ly(B.eQ[w>>>7&15],B.eQ[w>>>3&15],B.rJ[w&7],B.rJ[w>>>11&7])},
Ke(){var x=this.r,w=this.f
if(x)return new A.uj(B.fJ[w>>>10],B.fJ[w>>>5&31],B.fJ[w&31])
else return new A.uj(B.eQ[w>>>8&15],B.eQ[w>>>4&15],B.eQ[w&15])},
Kg(){var x=this.r,w=this.f
if(x)return new A.ly(B.fJ[w>>>10],B.fJ[w>>>5&31],B.fJ[w&31],255)
else return new A.ly(B.eQ[w>>>8&15],B.eQ[w>>>4&15],B.eQ[w&15],B.rJ[w>>>12&7])},
FW(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
rP(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sHG(x.FW())
x.d=w>>>1&16383
x.sHG(x.FW())
x.e=(w>>>15&1)===1
x.sHG(x.FW())
x.f=w>>>16&32767
x.sHG(x.FW())
x.r=(w>>>31&1)===1
x.sHG(x.FW())}}
A.bcn.prototype={
k0(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aKh(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aKw(d)
if(x!=null){w.a=d
return w.b=x}x=w.aKu(d)
if(x!=null){w.a=d
return w.b=x}return null},
aKw(d){var x,w,v=A.d9(d,!1,null,0)
if(v.aa()!==52)return null
if(v.aa()!==55727696)return null
x=C.c([0,0,0,0],y.t)
w=new A.Qe(x)
v.aa()
w.b=v.aa()
x[0]=v.cr()
x[1]=v.cr()
x[2]=v.cr()
x[3]=v.cr()
v.aa()
v.aa()
w.f=v.aa()
w.r=v.aa()
v.aa()
v.aa()
v.aa()
v.aa()
w.Q=v.aa()
return w},
aKu(d){var x,w,v=A.d9(d,!1,null,0)
if(v.aa()!==52)return null
x=new A.a0E()
x.b=v.aa()
x.a=v.aa()
v.aa()
x.d=v.aa()
v.aa()
x.f=v.aa()
v.aa()
v.aa()
v.aa()
x.y=v.aa()
w=v.aa()
x.z=w
x.Q=v.aa()
if(w!==559044176)return null
return x},
aKh(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.d9(d,!1,r,0)
if(p.aa()!==0)return r
x=new A.aq_()
x.b=p.aa()
x.a=p.aa()
p.aa()
p.aa()
p.aa()
p.aa()
p.aa()
p.aa()
p.aa()
w=p.aa()
x.y=w
if(w===559044176)return r
v=0
u=8
if(!(q===32)){t=0
while(!0){if(!(t<10)){v=1
break}s=t<<1>>>0
if((D.i.ee(64,s)&q)>>>0!==0){u=D.i.ee(16,t)
v=1
break}if((D.i.ee(128,s)&q)>>>0!==0){u=D.i.ee(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jn(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.aq_){u=u.a
x=v.b
x=x.gbC(x)
w=v.a
w.toString
return v.VC(u,x,w)}else if(u instanceof A.a0E){u=v.a
u.toString
return v.aKt(u)}else if(u instanceof A.Qe){u=v.a
u.toString
return v.aKv(u)}return null},
lc(d,e,f){if(this.k0(e)==null)return null
return this.jn(0)},
aKt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.d9(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saz(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saK(0,(q&15)<<4)}return s
case 17:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
o=w.au()
n=(o&1)!==0?255:0
r.saz(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saK(0,n)}return s
case 18:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
r.saz(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saK(0,J.K(w.a,w.d++))}return s
case 19:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
o=w.au()
r.saz(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
o=w.au()
r.saz(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
r.saz(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();)x.gU(x).saz(0,J.K(w.a,w.d++))
return s
case 23:s=A.i8(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saz(0,m)
r.saM(m)
r.saN(0,m)
r.saK(0,n)}return s
case 24:return k
case 25:return x.y===0?l.a9_(u,t,w.h1()):l.VC(u,t,w.h1())}return k},
aKv(d){var x,w,v,u=this
if(!(u.b instanceof A.Qe))return null
x=A.d9(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a9_(v.r,v.f,x.h1())
case 3:return u.VC(v.r,v.f,x.h1())}return null},
a9_(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.i8(b5,b5,B.aJ,0,B.bP,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.p_(D.U.gan(c7),0,null),c0=new A.rB(b9),c1=new A.rB(J.p_(D.U.gan(c7),0,null)),c2=new A.rB(J.p_(D.U.gan(c7),0,null)),c3=new A.rB(J.p_(D.U.gan(c7),0,null)),c4=new A.rB(J.p_(D.U.gan(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.zn(v,x)<<1>>>0
c0.rP(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.zn(l,p)<<1>>>0
c1.rP(0)
c2.b=A.zn(k,p)<<1>>>0
c2.rP(0)
c3.b=A.zn(l,o)<<1>>>0
c3.rP(0)
c4.b=A.zn(k,o)<<1>>>0
c4.rP(0)
j=c1.Kd()
i=B.dE[r][0]
h=c2.Kd()
g=B.dE[r][1]
f=c3.Kd()
e=B.dE[r][2]
d=c4.Kd()
a0=B.dE[r][3]
a1=c1.Ke()
a2=B.dE[r][0]
a3=c2.Ke()
a4=B.dE[r][1]
a5=c3.Ke()
a6=B.dE[r][2]
a7=c4.Ke()
a8=B.dE[r][3]
a9=B.Qa[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eO(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
VC(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.i8(a4,a4,B.aJ,0,B.bP,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.p_(D.U.gan(b6),0,null),a9=new A.rB(a8),b0=new A.rB(J.p_(D.U.gan(b6),0,null)),b1=new A.rB(J.p_(D.U.gan(b6),0,null)),b2=new A.rB(J.p_(D.U.gan(b6),0,null)),b3=new A.rB(J.p_(D.U.gan(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.zn(v,x)<<1>>>0
a9.rP(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.zn(l,p)<<1>>>0
b0.rP(0)
b1.b=A.zn(k,p)<<1>>>0
b1.rP(0)
b2.b=A.zn(l,o)<<1>>>0
b2.rP(0)
b3.b=A.zn(k,o)<<1>>>0
b3.rP(0)
j=b0.Kf()
i=B.dE[r][0]
h=b1.Kf()
g=B.dE[r][1]
g=new A.ly(j.a*i,j.b*i,j.c*i,j.d*i).al(0,new A.ly(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.Kf()
i=B.dE[r][2]
i=g.al(0,new A.ly(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.Kf()
g=B.dE[r][3]
f=i.al(0,new A.ly(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.Kg()
h=B.dE[r][0]
i=b1.Kg()
j=B.dE[r][1]
j=new A.ly(g.a*h,g.b*h,g.c*h,g.d*h).al(0,new A.ly(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.Kg()
h=B.dE[r][2]
h=j.al(0,new A.ly(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.Kg()
j=B.dE[r][3]
e=h.al(0,new A.ly(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.Qa[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jM(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.atF.prototype={
mJ(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cr()
w.b=e.cr()
x=e.cr()
w.c=x<12?B.baB[x]:B.uj
e.au()
w.e=e.au()
w.f=e.cr()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cr()
w.Q=e.cr()},
aos(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iw||w===B.ix){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc_(d){return this.x},
gbC(d){return this.y}}
A.oF.prototype={
N(){return"TgaImageType."+this.b}}
A.bkY.prototype={
lc(d,e,f){if(this.k0(e)==null)return null
return this.jn(0)},
k0(d){var x,w,v,u,t=this
t.a=new A.atF(B.uj)
x=A.d9(d,!1,null,0)
t.b=x
w=x.iF(18)
t.a.mJ(0,w)
x=t.a
if(!x.aos())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iw||u===B.ix)x.as=v.iF(x.e*D.i.Y(x.f,3)).h1()
x=t.a
x.ax=t.b.d
return x},
jn(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a5t)return x.a8Z()
else if(w===B.a5s||w===B.ix)return x.aKz()
else if(w===B.iw)return x.a8Z()
return null},
a8V(d,e){var x,w,v,u,t,s,r,q=this,p=A.d9(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.au()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rz(s,w)
e.rw(s,v)
e.rv(s,u)
e.ru(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rz(s,w)
e.rw(s,v)
e.rv(s,u)
e.ru(s,t)}}},
aKz(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.i8(i,i,B.aJ,0,B.bP,a0,i,0,a1,i,B.aJ,d,h===B.iw||h===B.ix)
h=x.a
if((h==null?i:h.geE())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geE()
d.toString
j.a8V(h,d)}w=x.gc_(0)
v=x.gbC(0)-1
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
if(d!=null)d.lw(u,v,q)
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
break}u=0}else u=o}}else{l=J.K(d.a,d.d++)
d=j.b
m=J.K(d.a,d.d++)
d=j.b
q=J.K(d.a,d.d++)
if(e){d=j.b
k=J.K(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jM(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lw(u,v,q)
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
l=J.K(d.a,d.d++)
d=j.b
m=J.K(d.a,d.d++)
d=j.b
q=J.K(d.a,d.d++)
if(e){d=j.b
k=J.K(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.jM(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
a8Z(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.iw||u===B.ix){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.i8(h,h,B.aJ,0,B.bP,t,h,0,s,h,B.aJ,u,x===B.iw||x===B.ix)
x=i.a
u=x.c
if(u===B.iw||u===B.ix){x=x.as
x.toString
u=r.a
u=u==null?h:u.geE()
u.toString
i.a8V(x,u)}if(w===8)for(q=r.gbC(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lw(p,q,o);++p}}else if(g)for(q=r.gbC(0)-1;q>=0;--q){p=0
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
l=J.K(g.a,g.d++)
g=i.b
k=J.K(g.a,g.d++)
g=i.b
j=J.K(g.a,g.d++)
if(v){g=i.b
m=J.K(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.jM(p,q,j,k,l,m);++p}}return r}}
A.bl9.prototype={
iE(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cr()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.ew(w,v)+(t.b&B.mL[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cr()}x=D.i.ew(w,d)
v=t.b
u=t.c-d
w=x+(D.i.mR(v,u)&B.mL[d])
t.c=u}return w}}
A.atI.prototype={
k(d){var x=this,w=x.a,v=$.cud().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
o3(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iF(x*(w!==B.aA?B.jd[w.a]:0))
switch(w.a){case 1:return u.e=new A.yG(new Uint8Array(C.cu(v.iF(x).h1())))
case 2:return u.e=new A.Hi(x===0?"":v.iG(x-1))
case 7:return u.e=new A.yG(new Uint8Array(C.cu(v.iF(x).h1())))
case 3:return u.e=A.cG4(v,x)
case 4:return u.e=A.cG_(v,x)
case 5:return u.e=A.cG0(v,x)
case 11:return u.e=A.cG5(v,x)
case 12:return u.e=A.cFZ(v,x)
case 6:return u.e=new A.C2(new Int8Array(C.cu(J.cup(D.U.gan(v.h1()),0,x))))
case 8:return u.e=A.cG3(v,x)
case 9:return u.e=A.cG1(v,x)
case 10:return u.e=A.cG2(v,x)
case 0:return null}}}
A.blb.prototype={
baC(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b6(u.a+7,8)
for(w=0,v=0;v<g;++v){u.VA(d,w,f)
w+=x}},
VA(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.we(10)
u=B.QB[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rm[(v<<2&12|p.nx(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kt(4-(s&7))}else if(t===0)throw C.t(A.ck("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.ck("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kt(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.LA[p.nx(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.O0[p.we(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kt(5)
u=B.rm[p.nx(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.ot(d,e,f,r)
f+=r
p.kt(4-(s&7))}else if(t===15)throw C.t(A.ck("TIFFFaxDecoder2"))
else{p.ot(d,e,f,r)
f+=r
p.kt(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.Ls[p.nx(2)]
r=u>>>5&2047
p.ot(d,e,f,r)
f+=r
p.kt(2-(u>>>1&15))
p.f[p.d++]=f}else{p.ot(d,e,f,r)
f+=r
p.kt(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
baD(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b6(x+7,8)
v=C.c9(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.aeq()!==1)throw C.t(A.ck("TIFFFaxDecoder3"))
e.VA(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.aeq()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.aaA(q,p,v)
n=v[0]
m=v[1]
l=B.Qm[e.nx(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.ot(d,u,r,m-r)}e.kt(7-j)
r=m
q=r}else if(k===1){e.kt(7-j)
i=o+1
h=i+1
if(p){r+=e.LY()
e.f[o]=r
g=e.LX()
e.ot(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.LX()
e.ot(d,u,r,g)
r+=g
e.f[o]=r
r+=e.LY()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.ot(d,u,r,f-r)
e.kt(7-j)}else throw C.t(A.ck("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.VA(d,u,a1)
u+=w}},
baH(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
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
a2.aaA(p,o,v)
m=v[0]
l=v[1]
k=B.Qm[a2.nx(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.ot(a3,t,q,l-q)}a2.kt(7-i)
q=l
p=q}else if(j===1){a2.kt(7-i)
h=n+1
g=h+1
if(o){q+=a2.LY()
r[n]=q
f=a2.LX()
a2.ot(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.LX()
a2.ot(a3,t,q,f)
q+=f
r[n]=q
q+=a2.LY()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.ot(a3,t,q,e-q)
a2.kt(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nx(3)!==7)throw C.t(A.ck("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nx(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nx(1)===0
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
a2.ot(a3,t,q,1);++q
n=h}}}else throw C.t(A.ck("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
LY(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.we(10)
u=B.QB[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rm[(v<<2&12|r.nx(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kt(4-(s&7))}else if(t===0)throw C.t(A.ck("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.ck("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kt(10-t)
if((u&1)===0)w=!1}}return x},
LX(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.LA[r.nx(4)]
u=v>>>5&2047
if(u===100){v=B.O0[r.we(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kt(5)
v=B.rm[r.nx(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kt(4-(s&7))}else if(t===15)throw C.t(A.ck("TIFFFaxDecoder2"))
else{x+=s&2047
r.kt(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.Ls[r.nx(2)]
x+=v>>>5&2047
r.kt(2-(v>>>1&15))}else{x+=u
r.kt(4-(v>>>1&15))}w=!0}}return x},
aeq(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.we(12)!==1)throw C.t(A.ck("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.we(x)!==0)throw C.t(A.ck(u))
if(x<4)if(v.we(8)!==0)throw C.t(A.ck(u))
for(;w=v.we(8),w!==1;)if(w!==0)throw C.t(A.ck(u))}if(v.at===0)return 1
else return v.nx(1)},
aaA(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
ot(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.ew(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cA(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.ew(1,7-(s&7))
J.cA(d.a,d.d+q,(v|t)>>>0);++s}},
we(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kT[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kT[J.K(u,x+j)&255]
else{t=B.kT[J.K(u,x+j)&255]
j=k.r
s=B.kT[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.ck("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.ew(r&B.mL[q],p)
l=D.i.fN(t&B.yG[n],8-n)
if(o!==0){l=D.i.ew(l,o)|D.i.fN(s&B.yG[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nx(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.kT[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kT[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.ck("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fN(s&B.mL[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.ew(s&B.mL[r],-p)|D.i.fN(t&B.yG[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kt(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.atJ.prototype={
aFv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cC(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.OJ[u]
s=B.jd[u]
r=d.aa()
if(r*s>4)q=d.aa()
else{q=d.d
d.d=q+4}p=new A.atI(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.o3(0)
o=o==null?g:o.I(0)
h.b=o==null?0:o}else if(v===257){o=p.o3(0)
o=o==null?g:o.I(0)
h.c=o==null?0:o}else if(v===262){n=p.o3(0)
m=n==null?g:n.I(0)
if(m==null)m=17
if(m<17)h.d=B.b8w[m]
else h.d=B.Bf}else if(v===259){o=p.o3(0)
o=o==null?g:o.I(0)
h.e=o==null?0:o}else if(v===258){o=p.o3(0)
o=o==null?g:o.I(0)
h.f=o==null?0:o}else if(v===277){o=p.o3(0)
o=o==null?g:o.I(0)
h.r=o==null?0:o}else if(v===317){o=p.o3(0)
o=o==null?g:o.I(0)
h.z=o==null?0:o}else if(v===339){o=p.o3(0)
n=o==null?g:o.I(0)
h.w=B.b9A[n==null?0:n]}else if(v===320){n=p.o3(0)
if(n!=null){o=J.cV_(D.U.gan(n.rf()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Bg)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.J(o)
o[w]=j>>>8}}if(h.d===B.Be)h.y=!0
if(x.aI(0,324)){h.ax=h.BG(322)
h.ay=h.BG(323)
h.ch=h.Nu(324)
h.CW=h.Nu(325)}else{h.ax=h.Nt(322,h.b)
if(!x.aI(0,278))h.ay=h.Nt(323,h.c)
else{i=h.BG(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Nu(273)
h.CW=h.Nu(279)}o=h.b
l=h.ax
h.cx=D.i.fV(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fV(l+o-1,o)
h.dx=h.Nt(266,1)
h.dy=h.BG(292)
h.fr=h.BG(293)
h.BG(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Bd
else if(x===4&&h.r===1)h.x=B.bTL
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bTM
else if(x===2)h.x=B.bTN
else h.x=B.um}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a5v
else if(x===4)h.x=B.bTP
else h.x=B.um}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bTO
break
case 4:if(h.f===1&&h.r===1)h.x=B.Bd
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a5v
else{if(x.aI(0,530)){n=x.h(0,530).o3(0)
h.Q=n.I(0)
x=h.as=n.iH(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.um
else if(h.f===8&&h.r===3)h.x=B.bTQ}break
default:if(D.i.ah(h.f,8)===0)h.x=B.um
break}},
hq(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nO,a0=e===B.bS
e=g.f
if(e===1)x=B.eJ
else if(e===2)x=B.fd
else{if(e===4)e=B.fe
else if(d&&e===16)e=B.hf
else if(d&&e===32)e=B.hW
else if(d&&e===64)e=B.iV
else if(a0&&e===8)e=B.iW
else if(a0&&e===16)e=B.iX
else if(a0&&e===32)e=B.iY
else if(e===16)e=B.cS
else e=e===32?B.hX:B.aJ
x=e}w=g.go!=null&&g.d===B.Bg
v=w?3:g.r
e=g.b
u=A.i8(f,f,x,0,B.bP,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geE()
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
g.aKA(a2,u,h,j);++h;++i}++j}return u},
aKA(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Bd){a8.aKk(b0,b1,b2,b3)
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
else if(u===5){w=A.d9(new Uint8Array(p),!1,a9,0)
v=A.cH_()
try{J.cV3(v,A.cC(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cA(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.d9(new Uint8Array(p),!1,a9,0)
a8.a8Y(b0,p,w.a)}else if(u===32946)w=A.d9(B.iL.zl(b0.Er(0,0,x)),!1,a9,0)
else if(u===8)w=A.d9(B.iL.zl(b0.Er(0,0,x)),!1,a9,0)
else if(u===6){a8.aUT(new A.P7().hq(0,y.D.a(b0.Er(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.ck("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nO){u=a8.f
if(u===32){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
d=$.EU()[0]}else if(u===64)d=w.So()
else if(u===16){u=w.au()
r=$.i5
d=(r!=null?r:A.iW())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lw(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
d=$.q6()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
d=$.q5()[0]}else d=w.au()
else if(r===32)if(u===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
d=$.lO()[0]}else d=w.aa()
else d=0
if(a8.d===B.Be){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lw(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.q6()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.q6()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.q5()[0]}else a1=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.q5()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.lO()[0]}else a1=w.aa()
if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.lO()[0]}else a2=w.aa()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eO(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nO){u=a8.f
if(u===32){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
u=$.EU()
a3=u[0]
r[0]=w.aa()
a4=u[0]
r[0]=w.aa()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.So()
else if(u===16){u=w.au()
r=$.i5
a3=(r!=null?r:A.iW())[u]
u=w.au()
r=$.i5
a4=(r!=null?r:A.iW())[u]
u=w.au()
r=$.i5
a5=(r!=null?r:A.iW())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eO(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.q6()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.q6()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.q6()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.q5()[0]}else a3=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.q5()[0]}else a4=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.q5()[0]}else a5=w.au()}else if(r===32){if(u===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.lO()[0]}else a3=w.aa()
if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.lO()[0]}else a4=w.aa()
if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.lO()[0]}else a5=w.aa()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eO(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nO){u=a8.f
if(u===32){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
u=$.EU()
a3=u[0]
r[0]=w.aa()
a4=u[0]
r[0]=w.aa()
a5=u[0]
r[0]=w.aa()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.So()
else if(u===16){u=w.au()
r=$.i5
a3=(r!=null?r:A.iW())[u]
u=w.au()
r=$.i5
a4=(r!=null?r:A.iW())[u]
u=w.au()
r=$.i5
a5=(r!=null?r:A.iW())[u]
u=w.au()
r=$.i5
a6=(r!=null?r:A.iW())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jM(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.q6()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.q6()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.q6()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.K(u.a,u.d++)
r=$.oZ()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.q6()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.q5()[0]}else a3=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.q5()[0]}else a4=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.q5()[0]}else a5=w.au()
if(a8.w===B.bS){u=w.au()
r=$.oY()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.q5()[0]}else a6=w.au()}else if(r===32){if(u===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.lO()[0]}else a3=w.aa()
if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.lO()[0]}else a4=w.aa()
if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.lO()[0]}else a5=w.aa()
if(a8.w===B.bS){u=w.aa()
r=$.i2()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.lO()[0]}else a6=w.aa()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a5w){a7=A.cNt(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jM(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.ck("Unsupported bitsPerSample: "+u))},
aUT(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dU(v,x,null)
if(u==null)u=new A.fa()
e.tR(v+f,w,u)}},
aKk(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
x=A.d9(new Uint8Array(a2*u),!1,a1,0)
a0.a8Y(a3,q,x.a)}else if(r===5){x=A.d9(new Uint8Array(a2*u),!1,a1,0)
A.cH_().alc(0,A.cC(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cA(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.d9(new Uint8Array(a2*u),!1,a1,0)
try{A.cy_(a0.dx,a0.ax,a0.ay).baC(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.d9(new Uint8Array(a2*u),!1,a1,0)
try{A.cy_(a0.dx,a0.ax,a0.ay).baD(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.d9(new Uint8Array(a2*u),!1,a1,0)
try{A.cy_(a0.dx,a0.ax,a0.ay).baH(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.d9(B.iL.zl(a3.Er(0,0,s)),!1,a1,0)
else if(r===32946)x=A.d9(B.iL.zl(a3.Er(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.ck("Unsupported Compression Type: "+r))
k=new A.bl9(x)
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
a2=k.iE(1)
u=a4.a
if(a2===0){if(u!=null)u.eO(e,g,i,0,0)}else if(u!=null)u.eO(e,g,h,0,0)}k.c=0}},
a8Y(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e_(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.oZ()
s.$flags&2&&C.J(s)
s[0]=t
r=$.q6()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Nt(d,e){var x=this.a
if(!x.aI(0,d))return e
x=x.h(0,d).o3(0)
x=x==null?null:x.I(0)
return x==null?0:x},
BG(d){return this.Nt(d,0)},
Nu(d){var x,w=this.a
if(!w.aI(0,d))return null
x=w.h(0,d)
w=x.o3(0)
w.toString
return C.yV(x.c,w.gve(w),!0,y.p)}}
A.Kz.prototype={
N(){return"TiffFormat."+this.b}}
A.l3.prototype={
N(){return"TiffPhotometricType."+this.b}}
A.rR.prototype={
N(){return"TiffImageType."+this.b}}
A.blc.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.b3V.prototype={
alc(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bQ(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.ck("Invalid LZW Data"))
r.ack()
r.d=r.c=0
v=r.Wm()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.ack()
v=r.Wm()
r.as=0
if(v===257)break
J.cA(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aaS(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cA(r.r,r.w++,w[s])
r.a6G(u,w[r.as-1])}else{r.aaS(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cA(r.r,r.w++,w[s])
J.cA(r.r,r.w++,w[r.as-1])
r.a6G(u,w[r.as-1])}u=v}v=r.Wm()}},
a6G(d,e){var x,w=this,v=w.y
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
aaS(d){var x,w,v,u,t,s,r=this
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
Wm(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fN(t.c,s)&B.aS7[w-9]},
ack(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cs.j4(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.J(x)
x[w]=w}v.a=9
v.Q=258}}
A.bla.prototype={
k0(d){var x=this,w=A.d9(d,!1,null,0)
x.c=w
w=x.Y5(w)
x.a=w
if(w!=null)x.b=A.cvN(A.d9(d,!1,null,0))
return x.a},
jn(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.hq(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lc(d,e,f){var x=this,w=A.d9(e,!1,null,0)
x.c=w
w=x.Y5(w)
x.a=w
if(w==null)return null
return x.jn(0)},
Y5(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.c([],y.R),m=new A.blc(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.aa()
t=A.cC(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.atJ(C.P(v,s),B.Bf,B.a5u,B.bTR)
r.aFv(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.aa()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bmr.prototype={
HX(){var x,w=this.a,v=w.q7()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.q7()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
n1(d){var x,w,v,u=this,t=null
if(!u.aO2())return t
x=u.b
w=x.a
u.d=A.i8(t,t,B.aJ,0,B.bP,x.b,t,0,4,t,B.aJ,w,!1)
u.aUb()
if(!u.aYK())return t
x=x.w
if(x.length!==0){v=A.d9(new C.c2(x),!1,t,0)
x=u.d
x.toString
x.e=A.cvN(v)}return u.d},
aO2(){var x,w,v,u,t=this
if(!t.HX())return!1
t.fr=A.d7j()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.aun(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cKj(x.iw(u))
t.c=u
x.d+=v.d
u.fv(1)
t.c.fv(1)
t.aYT(t.x,t.fr)
t.aYJ()
if(!t.aYP(x))return!1
t.aYR()
t.c.fv(1)
t.aYQ()
return!0},
aYT(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fv(1)!==0
d.a=t
if(t){d.b=u.c.fv(1)!==0
if(u.c.fv(1)!==0){d.c=u.c.fv(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fv(1)!==0){w=u.c
v=w.fv(7)
w=w.fv(1)===1?-v:v}else w=0
t.$flags&2&&C.J(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fv(1)!==0){w=u.c
v=w.fv(6)
w=w.fv(1)===1?-v:v}else w=0
t.$flags&2&&C.J(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fv(1)!==0?u.c.fv(8):255
t.$flags&2&&C.J(t)
t[x]=w}}else d.b=!1
return!0},
aYJ(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fv(1)!==0
t.b=u.c.fv(6)
t.c=u.c.fv(3)
s=u.c.fv(1)!==0
t.d=s
if(s)if(u.c.fv(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fv(1)!==0){w=u.c
v=w.fv(6)
w=w.fv(1)===1?-v:v
s.$flags&2&&C.J(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fv(1)!==0){w=u.c
v=w.fv(6)
w=w.fv(1)===1?-v:v
s.$flags&2&&C.J(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bB=s
return!0},
aYP(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ee(1,p.fv(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.L8(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a3W(d.yo(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cKj(d.yo(q-w,d.d-d.b+w))
return w<q},
aYR(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fv(7)
w=i.c.fv(1)!==0?i.c.EL(4):0
v=i.c.fv(1)!==0?i.c.EL(4):0
u=i.c.fv(1)!==0?i.c.EL(4):0
t=i.c.fv(1)!==0?i.c.EL(4):0
s=i.c.fv(1)!==0?i.c.EL(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.yn[j]
k.$flags&2&&C.J(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.yp[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.yn[k]
j.$flags&2&&C.J(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.yp[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.yn[j]
k.$flags&2&&C.J(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.yp[j]}},
aYQ(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hQ(B.bfy[x][w][v][u])!==0?r.c.fv(8):B.aRy[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.J(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fv(1)!==0
r.fx=t
if(t)r.fy=r.c.fv(8)},
aZM(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bB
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
aUb(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.a8=j
x=J.k3(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.c([new A.KM(),new A.KM()],j)
m.D=x
j=m.at
j.toString
x=J.k3(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.auo(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bB
t.toString
s=B.xC[t]
r=s*u
q=(s/2|0)*j
m.p1=A.d9(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.d9(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.d9(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.d9(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.d9(new Uint8Array(p),!1,l,0)
m.ry=A.d9(new Uint8Array(p),!1,l,0)
k=m.bB
k.toString
o=B.xC[k]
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
x=J.k3(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.aul()
m.k3=x
k=m.at
k.toString
x=J.k3(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.aum(j,new Uint8Array(16))}m.bP=x
k=m.at
k.toString
m.k4=C.c9(k,l,!1,y.B)
m.aZM()
A.d6L()
m.e=new A.bms()
return!0},
aYK(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
j.aYO()
if(!n)n=j.aYS(q,s)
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
D.U.j4(x,0,4,0)
j.y1=0
j.b_W()
u=j.bB
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aN3(k))return!1
u=++j.y2}return!0},
b_W(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.d9(a5,!1,a3,40)
w=A.d9(a2.ok,!1,a3,584)
v=A.d9(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bP
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.q_(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.q_(q,4,w,t)
v.q_(q,4,v,t)}}else{for(r=0;r<16;++r)J.cA(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cA(w.a,w.d+t,129)
J.cA(v.a,v.d+t,129)}if(a5){J.cA(v.a,v.d+-33,129)
J.cA(w.a,w.d+-33,129)
J.cA(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xk(-32,16,p.a)
w.xk(-32,8,p.b)
v.xk(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.v3(t,q,q+21,127)
q=w.a
t=w.d+-33
J.v3(q,t,t+9,127)
t=v.a
q=v.d+-33
J.v3(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cC(x,a3,-16)
l=m.JU()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.v3(q,k,k+4,t)}else m.xk(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.J(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cC(x,a3,B.Sp[i])
B.bbu[t[i]].$1(h)
n.toString
q=i*16
a2.a9s(n,new A.mu(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cKm(u,a4,s.c[0])
t.toString
B.bhl[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cC(x,a3,B.Sp[i])
n.toString
t=i*16
a2.a9s(n,new A.mu(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cKm(u,a4,s.d)
q.toString
B.OB[q].$1(w)
B.OB[q].$1(v)
q=Math.min(384,384)
g=new A.mu(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tH(g,w)
k.tH(A.cC(g,a3,16),A.cC(w,a3,4))
f=A.cC(g,a3,32)
e=A.cC(w,a3,128)
k.tH(f,e)
k.tH(A.cC(f,a3,16),A.cC(e,a3,4))}else{k===$&&C.a()
k.aqQ(g,w)}}d=new A.mu(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tH(d,v)
q.tH(A.cC(d,a3,16),A.cC(v,a3,4))
t=A.cC(d,a3,32)
k=A.cC(v,a3,128)
q.tH(t,k)
q.tH(A.cC(t,a3,16),A.cC(k,a3,4))}else{q===$&&C.a()
q.aqQ(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.U.e4(p.a,0,16,x.h1(),480)
D.U.e4(p.b,0,8,w.h1(),224)
D.U.e4(p.c,0,8,v.h1(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.q_(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.q_(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.q_(a1+r*t,8,v,k)}++u}},
a9s(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bkS(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.jZ(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.jZ(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.jZ(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.jZ(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bmu(f,0,w+u,s,t)
A.bmu(f,1,w+v,s,t)
A.bmu(f,2,w-v,s,t)
A.bmu(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.JX(e,f)
break
default:break}},
aLA(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cC(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bB===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a4Z(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.ayq(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a5_(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.ayr(w,k,u)}}else{t=m.R8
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
x.Bo(w,1,k,16,s,v,p)
t.toString
x.Bo(r,1,t,8,s,v,p)
x.Bo(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bd3(w,k,u,v,p)
t.toString
o=A.cC(r,l,4)
n=A.cC(q,l,4)
x.Bn(o,1,t,8,u,v,p)
x.Bn(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Bo(w,k,1,16,s,v,p)
t.toString
x.Bo(r,t,1,8,s,v,p)
x.Bo(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.blb(w,k,u,v,p)
t.toString
x=4*t
o=A.cC(r,l,x)
n=A.cC(q,l,x)
j.Bn(o,t,1,8,u,v,p)
j.Bn(n,t,1,8,u,v,p)}}},
aMR(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aLA(x,w.y2);++x}},
aN3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bB
e.toString
x=B.xC[e]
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
if(d)g.aMR()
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
if(g.a8!=null&&o<n){m=g.xr=g.aKC(o,n-o)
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
g.b_1(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.q_(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.q_(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.q_(s,v,q,8*m)}return!0},
b_1(d,e,f,g){if(f<=0||g<=0)return!1
this.aMk(e,f,g)
this.aMj(e,f,g)
return!0},
Vb(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Ow(d,e,f,g){var x=19077*d
g.m(0,0,this.Vb(x+26149*f+-3644112))
g.m(0,1,this.Vb(x-6419*e-13320*f+2229552))
g.m(0,2,this.Vb(x+33050*e+-4527440))},
Og(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bmE(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Ow(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.Ow(w,a4&255,a4>>>16,b2)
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
j=A.cC(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.cA(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cA(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cA(j.a,j.d+2,h)
J.cA(j.a,j.d+3,255)
n=J.K(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cC(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cA(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cA(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cA(i.a,i.d+2,h)
J.cA(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.K(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cC(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cA(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cA(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cA(k.a,k.d+2,h)
J.cA(k.a,k.d+3,255)
w=J.K(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cC(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cA(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cA(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cA(j.a,j.d+2,h)
J.cA(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cC(b1,e,o)
f.Ow(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cC(b2,e,o)
f.Ow(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aMj(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cC(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.K(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dU(s,u,null);(q==null?new A.fa():q).saK(0,r)}x.d=x.d+o.a}},
aMk(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.d9(J.dN(l.d.gan(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.Og(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Og(j,x,r,q,w,v,A.cC(i,k,-s),i,e)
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
l.Og(A.cC(x,k,-n),x,r,q,w,v,A.cC(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xk(0,e,x)
l.rx.xk(0,t,w)
l.ry.xk(0,t,v);--p}else if((u&1)===0)l.Og(x,k,w,v,w,v,A.cC(i,k,s),k,e)
return p},
aKC(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.a8
w=new A.bnm(x,m,l)
v=x.cr()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge0())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.auG(B.nR,C.c([],y.J))
t.a=m
t.b=l
n=C.c([],y.A)
u=C.c([],y.F)
s=new Uint32Array(2)
r=new A.auj(x,s)
s=r.d=J.dN(D.cs.gan(s),0,null)
q=x.cr()
s.$flags&2&&C.J(s)
s[0]=q
q=x.cr()
s.$flags&2&&C.J(s)
s[1]=q
q=x.cr()
s.$flags&2&&C.J(s)
s[2]=q
q=x.cr()
s.$flags&2&&C.J(s)
s[3]=q
q=x.cr()
s.$flags&2&&C.J(s)
s[4]=q
q=x.cr()
s.$flags&2&&C.J(s)
s[5]=q
q=x.cr()
s.$flags&2&&C.J(s)
s[6]=q
x=x.cr()
s.$flags&2&&C.J(s)
s[7]=x
u=new A.akS(r,t,n,u)
u.db=m
w.x=u
u.FE(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a6j&&n.aUD()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.p_(D.U.gan(x),0,null)}else{w.y=!1
w.x.a6R()}}else w.r=1
o.a4=w}n=o.a4
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.HW(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.d9(n,!1,null,d*m)},
aYS(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bP
a3===$&&C.a()
w=a3[a1.y1]
v=A.d9(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bgm(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.d9(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Wj(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b4r(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cA(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Wj(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.ie(a4.a,a3)
l=D.i.ie(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Wj(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.K(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.ee(h,4*a0))>>>0
e=(e|D.i.ee(m<<4>>>0,a0))>>>0
f=(f|D.i.ee(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
b4r(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.cA(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cA(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cA(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cA(e.a,e.d+(p+48),u)
p+=64}},
aO6(d,e){var x,w,v,u,t,s
if(d.hQ(e[3])===0)x=d.hQ(e[4])===0?2:3+d.hQ(e[5])
else if(d.hQ(e[6])===0)x=d.hQ(e[7])===0?5+d.hQ(159):7+2*d.hQ(165)+d.hQ(145)
else{w=d.hQ(e[8])
v=2*w+d.hQ(e[9+w])
u=B.b1P[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hQ(u[s])
x+=3+D.i.ee(8,v)}return x},
Wj(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hQ(p[0])===0)return h
for(;d.hQ(p[1])===0;){++h
p=e[B.Rb[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.Rb[x]].a
if(d.hQ(p[2])===0){p=w[1]
v=1}else{v=this.aO6(d,p)
p=w[2]}u=B.bah[h]
t=d.b
t===$&&C.a()
s=d.a7b(D.i.Y(t,1))
t=d.b
r=B.Qt[t]
d.b=B.Qp[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cA(i.a,i.d+u,t*q)}return 16},
aYO(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bP
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hQ(145)===0
x.b=n
if(!n){if(o.c.hQ(156)!==0)w=o.c.hQ(128)!==0?1:3
else w=o.c.hQ(163)!==0?2:0
n=x.c
n.$flags&2&&C.J(n)
n[0]=w
l.toString
D.U.j4(l,m,m+4,w)
D.U.j4(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bas[l[j]][w]
q=B.Pe[o.c.hQ(r[0])]
for(;q>0;)q=B.Pe[2*q+o.c.hQ(r[q])]
w=-q
l.$flags&2&&C.J(l)
l[j]=w}p=u+4
l.toString
D.U.e4(v,u,p,l,m)
n&2&&C.J(k)
k[t]=w}}if(o.c.hQ(142)===0)n=0
else if(o.c.hQ(114)===0)n=2
else n=o.c.hQ(183)!==0?1:3
x.d=n}}
A.a3W.prototype={
fv(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.ew(this.hQ(128),w))>>>0
return x},
EL(d){var x=this.fv(d)
return this.fv(1)===1?-x:x},
hQ(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a7b(D.i.Y(v*d,8))
if(w.b<=126)w.b2e()
return x},
a7b(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.mR(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.ew(w,t)
return 1}else{s.b=d
return 0}},
b2e(){var x,w=this,v=w.b
v===$&&C.a()
x=B.Qt[v]
w.b=B.Qp[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bms.prototype={
a5_(d,e,f){var x,w=A.cC(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.adf(w,e,f))this.M4(w,e)}},
a4Z(d,e,f){var x,w=A.cC(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.adf(w,1,f))this.M4(w,1)}},
ayr(d,e,f){var x,w,v=A.cC(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a5_(v,e,f)}},
ayq(d,e,f){var x,w=A.cC(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a4Z(w,e,f)}},
blb(d,e,f,g,h){var x,w,v=A.cC(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Bn(v,e,1,16,f,g,h)}},
bd3(d,e,f,g,h){var x,w=A.cC(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Bn(w,1,e,16,f,g,h)}},
Bo(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cC(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.adg(h,e,a0,a1))if(this.abZ(h,e,a2))this.M4(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.ctZ()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.q4()[255+s+i]
J.cA(h.a,h.d+x,m)
m=$.q4()[255+r+j]
J.cA(h.a,h.d+w,m)
m=$.q4()[255+q+k]
J.cA(h.a,h.d+v,m)
m=$.q4()[255+p-k]
J.cA(h.a,h.d,m)
m=$.q4()[255+o-j]
J.cA(h.a,h.d+e,m)
m=$.q4()[255+n-i]
J.cA(h.a,h.d+u,m)}h.d+=f}},
Bn(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cC(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.adg(k,e,h,i))if(this.abZ(k,e,j))this.M4(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cu_()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.q4()[255+u+l]
J.cA(k.a,k.d+x,o)
o=$.q4()[255+t+m]
J.cA(k.a,k.d+w,o)
o=$.q4()[255+s-n]
J.cA(k.a,k.d,o)
o=$.q4()[255+r-l]
J.cA(k.a,k.d+e,o)}k.d+=f}},
M4(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.ctZ()[1020+x-t],r=$.cu_(),q=r[112+D.i.jZ(D.i.Y(s+4,3),32)],p=r[112+D.i.jZ(D.i.Y(s+3,3),32)]
d.m(0,w,$.q4()[255+v+p])
d.m(0,0,$.q4()[255+u-q])},
abZ(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aMP()
return t[255+x-w]>f||t[255+u-v]>f},
adf(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aMP()[255+w-v]+$.ctY()[255+x-u]<=f},
adg(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aMP(),o=255+v
if(2*p[255+u-t]+$.ctY()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tH(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.DV(e,l,0,0,t+n)
A.DV(e,l,1,0,s+o)
A.DV(e,l,2,0,s-o)
A.DV(e,l,3,0,t-n);++w
l+=32}},
bkS(d,e,f,g){this.tH(e,f)
if(g)this.tH(A.cC(e,null,16),A.cC(f,null,4))},
JX(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.DV(e,0,w,x,v)},
aqQ(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.JX(d,e)
if(J.K(d.a,d.d+16)!==0)x.JX(A.cC(d,w,16),A.cC(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.JX(A.cC(d,w,32),A.cC(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.JX(A.cC(d,w,48),A.cC(e,w,132))}}
A.bmx.prototype={}
A.bmB.prototype={}
A.bmD.prototype={}
A.a3V.prototype={}
A.bmC.prototype={}
A.bmt.prototype={}
A.KM.prototype={}
A.aul.prototype={}
A.aun.prototype={}
A.aum.prototype={}
A.auo.prototype={}
A.a3X.prototype={
HX(){var x,w=this.b
if(w.iE(8)!==47)return!1
x=this.c
x.f=B.uu
x.a=w.iE(14)+1
x.b=w.iE(14)+1
x.d=w.iE(1)!==0
if(w.iE(3)!==0)return!1
return!0},
n1(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.HX())return r
x=s.c
s.FE(x.a,x.b,!0)
s.a6R()
w=x.a
s.d=A.i8(r,r,B.aJ,0,B.bP,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Vz(w,v,u,u,s.gaZS()))return r
x=x.w
if(x.length!==0){t=A.d9(new C.c2(x),!1,r,0)
x=s.d
x.toString
x.e=A.cvN(t)}return s.d},
a6R(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dN(D.cs.gan(x),0,null)
w.cx=v
return!0},
b_O(d){var x,w,v,u=this,t=u.b,s=t.iE(2),r=u.ay,q=D.i.ee(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.auk(B.a6i)
u.ax.push(x)
r=B.bgI[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iE(3)+2
x.e=t
x.d=u.FE(A.DW(x.b,t),A.DW(x.c,x.e),!1)
break
case 3:w=t.iE(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.DW(x.b,v)
x.e=v
x.d=u.FE(w,1,!1)
u.aMC(w,x)
break
case 2:break
default:throw C.t(A.ck("Invalid WebP transform type: "+s))}return!0},
FE(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iE(1)!==0;){t=C.c([u,v],w)
if(!p.b_O(t))throw C.t(A.ck("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iE(1)!==0){s=x.iE(4)
if(!(s>=1&&s<=11))throw C.t(A.ck("Invalid Color Cache"))}else s=0
if(!p.b_C(u,v,s,f))throw C.t(A.ck("Invalid Huffman Codes"))
if(s>0){x=D.i.ee(1,s)
p.r=x
p.w=new A.bmy(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.DW(u,r)
p.x=r===0?4294967295:D.i.ee(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Vz(q,u,v,v,null))throw C.t(A.ck("Failed to decode image data."))
p.e=0
return q},
Vz(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fV(a1,a9),a3=D.i.ah(a1,a9),a4=a0.aat(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.FZ(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.yU()
r=a4.a
o=r[0].xw(u)
n=0
if(o<256){m=r[1].xw(u)
if(u.a>=32)u.yU()
l=A.cPv(r[2].xw(u),o,m,r[3].xw(u))
a1&2&&C.J(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,r)
k&2&&C.J(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Mo(o-256)
g=r[4].xw(u)
if(u.a>=32)u.yU()
f=a0.ae7(a9,a0.Mo(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.J(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.FZ(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,r)
k&2&&C.J(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fN(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.J(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.J(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,q)
k&2&&C.J(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aUD(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aMI(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a6Z(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.d9(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.K(t.a,t.d+s),8)
q.$flags&2&&C.J(q)
q[u+s]=x&255}r.f=d},
aKg(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fV(n,d),l=D.i.ah(n,d),k=o.aat(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.FZ(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.yU()
x=k.a
v=x[0].xw(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.J(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.VZ(m)
l=0}}else if(v<280){u=o.Mo(v-256)
t=x[4].xw(n)
if(n.a>=32)n.yU()
s=o.ae7(d,o.Mo(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.J(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.VZ(m)}if(j<h&&(l&g)>>>0!==0){w=o.FZ(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.VZ(m)
o.e=j
return!0},
VZ(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.d9(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.d9(t,!1,null,r*w)
u.ax[0].b88(w,w+s,x,v)}u.f=d},
aZT(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a6Z(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jM(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a6Z(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cs.e4(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bf7(q,p,x,w,x,o)}},
b_C(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iE(1)!==0){x=l.b.iE(3)+2
w=A.DW(d,x)
v=A.DW(e,x)
u=w*v
t=l.FE(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.J(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.k3(k,y.f)
for(p=0;p<k;++p)q[p]=A.d_s()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b6b[n]
if(n===0&&o)m+=D.i.ee(1,f)
if(!l.b_A(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b_A(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iE(1)!==0){x=y.t
w=C.c([0,0],x)
v=C.c([0,0],x)
u=C.c([0,0],x)
t=o.iE(1)+1
w[0]=o.iE(o.iE(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iE(8)
v[1]=1
u[1]=x}s=e.b7t(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iE(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.b9H[p]]=o.iE(3)
s=this.b_B(r,d,u)
if(s)s=e.ajC(u,d)}return s},
b_B(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cFQ()
if(!j.ajC(d,19))return!1
x=this.b
if(x.iE(1)!==0){w=2+x.iE(2+2*x.iE(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.yU()
r=j.xw(x)
if(r<16){q=u+1
v&2&&C.J(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aFL[p]
n=B.aLq[p]
m=x.iE(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.J(f)
f[u]=l}}}}return!0},
Mo(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ee(2+(d&1),x)+this.b.iE(x)+1},
ae7(d,e){var x,w
if(e>120)return e-120
else{x=B.b6y[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aMC(d,e){var x,w,v,u,t,s,r=D.i.ee(1,D.i.ie(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dN(D.cs.gan(p),0,null)
w=J.dN(D.cs.gan(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.J(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.J(w)
w[u]=0}e.d=q
return!0},
FZ(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
aat(d,e){var x=this,w=x.FZ(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.akS.prototype={
bci(d){return this.aMI(d)}}
A.auj.prototype={
apF(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fN(x[0],v)+((x[1]&B.yH[v])>>>0)*(B.yH[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fN(x[1],v-32)}return w},
iE(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.apF()
x=B.yH[d]
w.a+=d
w.yU()
return(v&x)>>>0}else throw C.t(A.ck("Not enough data in input."))},
yU(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.J(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bmy.prototype={}
A.KN.prototype={
N(){return"VP8LImageTransformType."+this.b}}
A.auk.prototype={
bf7(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b6E(h,i,i+(e-d)*s)
break
case 0:t.biC(d,e,h,i)
if(e!==t.c){x=i-s
D.cs.e4(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.b89(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.DW(s,t.e)
u=i+w*s-v
D.cs.e4(h,u,u+v,f,i)
t.akg(d,e,f,u,h,i)}else t.akg(d,e,f,g,h,i)
break}},
b88(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ie(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ee(1,r)-1
w=D.i.ee(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cA(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cA(g.a,g.d,r>>>8&255);++g.d}},
akg(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ie(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ee(1,p)-1
w=D.i.ee(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.J(h)
h[i]=q
u=D.i.ie(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.J(h)
h[i]=q}},
b89(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ee(1,e)-1,a0=A.DW(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.oZ()
o.$flags&2&&C.J(o)
o[0]=p
p=$.q6()
n=p[0]
o[0]=q
m=p[0]
l=$.aMR()
l.$flags&2&&C.J(l)
l[0]=n*m
k=$.cu2()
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
biC(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bmz(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bmz(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ee(1,w)-1
u=A.DW(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bmz(f,g,f[g-n])
r=t+1
q=$.cKl[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cKl[o.d[r]>>>8&15]
r=p}w=g+x
A.bmz(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b6E(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.J(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bnm.prototype={
ge0(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
HW(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge0())return!1
x=B.bhw[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.U.e4(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aKg(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Vz(s,t.a,t.b,w,u.gbch())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aL2(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aL2(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a45.prototype={
aFy(d,e){var x=this,w=d.cr()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.akT.prototype={}
A.ak6.prototype={
Zy(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.U.j4(w.a,0,128,255)
return!0},
ajC(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.Zy(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.UH(w,0,0)}u=new Int32Array(e)
if(!s.aTP(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.UH(v,u[v],t))return!1}return s.f===s.e},
b7t(d,e,f,g,h){var x,w,v,u=this
if(!u.Zy(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.UH(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xw(d){var x,w,v=this,u=d.apF(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.adi(x))
d.a=t
return v.d[x<<1>>>0]},
UH(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.af4(e,f)
for(w=D.i.ew(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.ew(r,f))>>>0
u&2&&C.J(v)
v[q]=d
s&2&&C.J(t)
t[q]=f}}else x=l.af4(D.i.mR(e,f-7),7)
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
o+=t[s]+(D.i.mR(e,n)&1);--p
if(p===0){v&2&&C.J(w)
w[x]=o}}if(l.aWx(o))l.aWy(o,0)
else if(l.adi(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.J(w)
w[o<<1>>>0]=d
return!0},
af4(d,e){return D.i.fN((B.Sy[d&15]<<4|B.Sy[D.i.Y(d,4)])>>>0,8-e)},
aWy(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.J(x)
x[(d<<1>>>0)+1]=e},
adi(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aWx(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aTP(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.Yx.prototype={
h(d,e){return this.a[e]}}
A.S5.prototype={
N(){return"WebPFormat."+this.b}}
A.auG.prototype={
gc_(d){return this.a},
gbC(d){return this.b}}
A.akU.prototype={}
A.auF.prototype={
DC(d){var x=A.d9(d,!1,null,0)
this.b=x
if(!this.aap(x))return!1
return!0},
k0(d){var x,w=this,v=null,u=A.d9(d,!1,v,0)
w.b=u
if(!w.aap(u))return v
u=new A.akU(B.nR,C.c([],y.J))
w.a=u
x=w.b
x.toString
if(!w.aiB(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cyk(x,u).HX())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cyi(x,u).HX())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.ck("Unknown format for WebP"))}},
jn(d){var x,w,v,u,t=this,s=t.b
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
return t.a8W(s.yo(x,w),d)}w=x.f
if(w===B.uu){u=s.yo(x.ch,x.ay)
s=t.a
s.toString
return A.cyk(u,s).n1(0)}else if(w===B.BJ){u=s.yo(x.ch,x.ay)
s=t.a
s.toString
return A.cyi(u,s).n1(0)}return null},
lc(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.k0(e)==null)return o
x=p.a.e
if(!x)return p.jn(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jn(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.go1()
q=t.a
q=q==null?o:q.gdq()
if(q==null)q=B.aJ
v=A.i8(o,o,q,t.y,B.bP,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.C3(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mr(0,o)}}A.czV(w,t,B.ve,o,o,f.a,f.b,o,o,o,o)
v.mk(w)}return v},
a8W(d,e){var x,w,v,u=null,t=C.c([],y.J),s=new A.akU(B.nR,t)
if(!this.aiB(d,s))return u
if(s.f===B.nR)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.a8W(d.yo(t,x),e)}else{v=d.yo(s.ch,s.ay)
t=s.f
if(t===B.uu)return A.cyk(v,s).n1(0)
else if(t===B.BJ)return A.cyi(v,s).n1(0)}return u},
aap(d){if(d.iG(4)!=="RIFF")return!1
d.aa()
if(d.iG(4)!=="WEBP")return!1
return!0},
aiB(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iG(4)
u=d.aa()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aOC(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.BJ
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.uu
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ar(s)
o=p.gv(s)
p=p.gv(s)
s=new A.mu(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bWy
n=d.aa()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.FJ(s)
d.au()
break
case"ANMF":if(!this.aNz(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iw(u)
d.d=d.d+(m.c-m.d)
m.h1()
break
case"EXIF":e.toString
e.w=d.iG(u)
break
case"XMP ":e.toString
d.iG(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.nR},
aOC(d,e){var x,w,v,u,t=d.cr()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.q7()!==0)return!1
v=d.q7()
u=d.q7()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aNz(d,e,f){var x,w=d.q7(),v=d.q7()
d.q7()
d.q7()
x=new A.akT(w*2,v*2,d.q7())
x.aFy(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b0G.prototype={
N(){return"IccProfileCompression."+this.b}}
A.YL.prototype={
b8i(){var x,w=this
if(w.b===B.xh)return w.c
x=B.vB.am7(w.c,null)
w.c=x
w.b=B.xh
return x}}
A.ajg.prototype={
N(){return"FrameType."+this.b}}
A.ni.prototype={
gj5(){var x=this.x
return x===$?this.x=C.c([],y.g):x},
aF1(d,e,f,g){var x,w,v,u=this,t=d.gdq(),s=d.go1(),r=d.a
u.a8H(g,e,t,s,r==null?null:r.geE())
t=d.b
if(t!=null)u.b=C.k6(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.k6(t,s,s)}u.gj5().push(u)
if(!f){x=d.gj5().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mk(A.OA((v===$?d.x=C.c([],t):v)[w],e,!1,g))}}},
aF_(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.k6(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.k6(s,x,x)}t.gj5().push(t)
if(!e&&d.gj5().length>1){w=d.gj5().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mk(A.C3((u===$?d.x=C.c([],s):u)[v],!1,!1))}}},
aF0(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj5().push(i)
if(a6>4)throw C.t(A.ck("An Image can only have 1-4 channels."))
if(a6===3)a7=E.vH
else if(a6===4)a7=E.vG
else{x=a6===1?E.Dm:E.Dl
a7=x}if(a6===1)a7=E.Dm
else if(a6===2)a7=E.Dl
else if(a6===3){if(a7!==E.vH&&a7!==E.Dk)a7=E.vH}else if(a6===4)if(a7!==E.Dh&&a7!==E.vG&&a7!==E.Di&&a7!==E.Dj)a7=E.vG
i.ac5(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ij(x.gan(x))
v=J.dN(e,f,null)
if(h===B.eJ)b0=D.k.ho(b2*a6/8)
else if(h===B.fd){x=D.k.ho(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fe)x=D.k.ho(x/2)
else{u=E.bBy.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.goV()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.U.hj(w,r,o,C.au1(v,q,q+s))}if(a6===3&&a7===E.Dk)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
n.saz(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.Di)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaM()
k=n.gaN(n)
n.saz(0,n.gaK(n))
n.saM(k)
n.saN(0,l)
n.saK(0,m)}else if(x&&a7===E.Dj)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaM()
k=n.gaN(n)
n.saz(0,n.gaK(n))
n.saM(m)
n.saN(0,l)
n.saK(0,k)}else if(x&&a7===E.Dh)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaK(n)
n.saz(0,k)
n.saM(l)
n.saN(0,m)
n.saK(0,j)}}},
mk(d){var x=this
if(d==null)d=A.C3(x,!0,!0)
d.z=x.gj5().length
if(D.h.gaQ(x.gj5())!==d)x.gj5().push(d)
return d},
C8(){return this.mk(null)},
ac5(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Xz(f)
x=!1
if(j==null)if(l)x=w.gdq()===B.eJ||w.gdq()===B.fd||w.gdq()===B.fe||w.gdq()===B.aJ||w.gdq()===B.cS
w.a8H(d,e,g,i,x?w.aJN(g,k,i):j)},
a8H(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ho(d*g/8)
w=new A.OF($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/8)
w=new A.OF($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ho(d*(g<<1>>>0)/8)
w=new A.OH($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/4)
w=new A.OH($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ho(d*1.5):D.k.ho(d/2)
w=new A.OJ($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/2)
w=new A.OJ($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cG7(d,e,g)
else v.a=new A.OK(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.OG(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.OG(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d02(d,e,g)
break
case 6:v.a=new A.YU(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.YS(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.YT(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d00(d,e,g)
break
case 10:v.a=A.d01(d,e,g)
break
case 11:v.a=new A.YR(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gc_(0)+", "+x.gbC(0)+", "+x.gdq().b+", "+x.go1()+")"},
gc_(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbC(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdq(){var x=this.a
x=x==null?null:x.gdq()
return x==null?B.aJ:x},
gt9(){var x=this.e
return x==null?this.e=new A.NY(C.P(y.N,y.P)):x},
axj(d,e){var x=this,w=x.b;(w==null?x.b=C.P(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gab(d){var x=this.a
return x.gab(x)},
gan(d){var x=this.a
x=x==null?null:x.gan(x)
if(x==null)x=D.U.gan(new Uint8Array(0))
return x},
h1(){var x=this.a
x=x==null?null:J.ij(x.gan(x))
return x==null?J.ij(this.gan(0)):x},
go1(){var x=this.a
x=x==null?null:x.geE()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goN(){var x=this.a
return(x==null?null:x.geE())!=null},
glG(){var x=this.a
x=x==null?null:x.glG()
return x==null?0:x},
ao_(d,e){return d>=0&&e>=0&&d<this.gc_(0)&&e<this.gbC(0)},
mO(d,e,f,g){var x=this.a
x=x==null?null:x.mO(d,e,f,g)
if(x==null)x=new A.y2(new Uint8Array(0))
return x},
dU(d,e,f){var x=this.a
x=x==null?null:x.dU(d,e,f)
return x==null?new A.fa():x},
mQ(d,e){return this.dU(d,e,null)},
jL(d,e){if(d<0||d>=this.gc_(0)||e<0||e>=this.gbC(0))return new A.fa()
return this.dU(d,e,null)},
awe(d,e,f){switch(f.a){case 0:return this.jL(D.k.I(d),D.k.I(e))
case 1:case 3:return this.awf(d,e)
case 2:return this.awd(d,e)}},
awf(d,e){var x,w,v,u,t,s,r=this,q=D.k.I(d),p=q-(d>=0?0:1),o=p+1
q=D.k.I(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b1t(d-p,e-x)
v=r.jL(p,x)
u=w>=r.gbC(0)?v:r.jL(p,w)
t=o>=r.gc_(0)?v:r.jL(o,x)
s=o>=r.gc_(0)||w>=r.gbC(0)?v:r.jL(o,w)
return r.mO(q.$4(v.gaz(v),t.gaz(t),u.gaz(u),s.gaz(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaK(v),t.gaK(t),u.gaK(u),s.gaK(s)))},
awd(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.I(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.I(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b1s()
r=c4.jL(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jL(c7,w)
n=q?r:c4.jL(c6,w)
m=w<0
l=m||c8>=c4.gc_(0)?r:c4.jL(c8,w)
k=c9>=c4.gc_(0)||m?r:c4.jL(c9,w)
j=c5.$5(t,o.gaz(o),n.gaz(n),l.gaz(l),k.gaz(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaK(o),n.gaK(n),l.gaK(l),k.gaK(k))
f=q?r:c4.jL(c7,x)
e=c8>=c4.gc_(0)?r:c4.jL(c8,x)
d=c9>=c4.gc_(0)?r:c4.jL(c9,x)
a0=c5.$5(t,f.gaz(f),r.gaz(r),e.gaz(e),d.gaz(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaK(f),r.gaK(r),e.gaK(e),d.gaK(d))
a4=!p||v>=c4.gbC(0)?r:c4.jL(c7,v)
a5=v>=c4.gbC(0)?r:c4.jL(c6,v)
a6=c8>=c4.gc_(0)||v>=c4.gbC(0)?r:c4.jL(c8,v)
a7=c9>=c4.gc_(0)||v>=c4.gbC(0)?r:c4.jL(c9,v)
a8=c5.$5(t,a4.gaz(a4),a5.gaz(a5),a6.gaz(a6),a7.gaz(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaK(a4),a5.gaK(a5),a6.gaK(a6),a7.gaK(a7))
b2=!p||u>=c4.gbC(0)?r:c4.jL(c7,u)
b3=u>=c4.gbC(0)?r:c4.jL(c6,u)
b4=c8>=c4.gc_(0)||u>=c4.gbC(0)?r:c4.jL(c8,u)
b5=c9>=c4.gc_(0)||u>=c4.gbC(0)?r:c4.jL(c9,u)
b6=c5.$5(t,b2.gaz(b2),b3.gaz(b3),b4.gaz(b4),b5.gaz(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaK(b2),b3.gaK(b3),b4.gaK(b4),b5.gaK(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.mO(D.k.I(c0),D.k.I(c1),D.k.I(c2),D.k.I(c3))},
tR(d,e,f){var x
if(y.C.b(f))if(f.geL(f).geE()!=null)if(this.goN()){x=this.a
if(x!=null)x.eO(d,e,f.ge_(f),0,0)
return}x=this.a
if(x!=null)x.jM(d,e,f.gaz(f),f.gaM(),f.gaN(f),f.gaK(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mr(d,e){var x=this.a
return x==null?null:x.mr(0,e)},
av(d){return this.mr(0,null)},
a_B(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdq()
if(a6==null)a6=a2.go1()
x=B.ZO.h(0,a4)
w=!1
if(a4===a2.gdq())if(a6===a2.go1()){v=a2.a
w=(v==null?a3:v.geE())==null}if(w)return A.C3(a2,!1,!1)
for(w=a2.gj5(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a6)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Xz(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.YL(l,k,new Uint8Array(m.subarray(0,C.uV(0,a3,m.length))))}l=q.w
k=q.r
j=A.i8(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.k6(p,u,u):a3
if(s!=null)s.mk(j)
else s=j
p=j.a
i=p==null?a3:p.geE()
p=j.a
p=p==null?a3:p.geE()
h=p==null?a3:p.gdq()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.P(t,t)
f=p==null?a3:p.dU(0,0,a3)
if(f==null)f=new A.fa()
for(p=j.a,p=p.gab(p),e=a3,d=0;p.A();){a0=p.gU(p)
a1=A.cPv(D.k.ez(f.ghO()*255),D.k.ez(f.ghE()*255),D.k.ez(f.ghL()*255),0)
if(g.aI(0,a1)){o=g.h(0,a1)
o.toString
a0.se_(0,o)}else{g.m(0,a1,d)
a0.se_(0,d)
e=A.q0(f,x,h,a6,e)
i.o9(d,e.gaz(e),e.gaM(),e.gaN(e));++d}f.A()}}else{f=p==null?a3:p.dU(0,0,a3)
if(f==null)f=new A.fa()
for(p=j.a,p=p.gab(p);p.A();){A.q0(f,x,a3,a3,p.gU(p))
f.A()}}if(a5)break}s.toString
return s},
mt(d){return this.a_B(d,!1,null)},
a_z(d){return this.a_B(null,!1,d)},
b6R(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.P(x,x)}for(x=new C.dg(d,d.r,d.e,C.G(d).i("dg<1>"));x.A();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aJN(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cS?w:256
return new A.ub(new Uint8Array(x*f),x,f)
case 4:x=d===B.cS?w:256
return new A.aoY(new Uint16Array(x*f),x,f)
case 5:x=d===B.cS?w:256
return new A.a_Z(new Uint32Array(x*f),x,f)
case 6:x=d===B.cS?w:256
return new A.aoW(new Int8Array(x*f),x,f)
case 7:x=d===B.cS?w:256
return new A.aoU(new Int16Array(x*f),x,f)
case 8:x=d===B.cS?w:256
return new A.aoV(new Int32Array(x*f),x,f)
case 9:x=d===B.cS?w:256
return new A.aoR(new Uint16Array(x*f),x,f)
case 10:x=d===B.cS?w:256
return new A.aoS(new Float32Array(x*f),x,f)
case 11:x=d===B.cS?w:256
return new A.aoT(new Float64Array(x*f),x,f)}}}
A.mp.prototype={
geE(){return null}}
A.OD.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cu(w))
return new A.OD(w,x.a,x.b,x.c)},
gdq(){return B.hf},
gan(d){return D.dv.gan(this.d)},
glG(){return 16},
goV(){return this.a*this.c*2},
gab(d){return A.cx4(this)},
o7(d,e,f,g,h){return A.uf(A.cx4(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 1},
gpW(){return!0},
mO(d,e,f,g){var x=new Uint16Array(4),w=new A.N_(x)
x[0]=A.hg(d)
x[1]=A.hg(e)
x[2]=A.hg(f)
x[3]=A.hg(g)
x=w
return x},
dU(d,e,f){if(f==null||!(f instanceof A.IV)||f.d!==this)f=A.cx4(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=A.hg(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hg(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=A.hg(g)
if(x>2)v[w+2]=A.hg(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hg(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=A.hg(g)
if(x>2){v[w+2]=A.hg(h)
if(x>3)v[w+3]=A.hg(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.OE.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cu(w))
return new A.OE(w,x.a,x.b,x.c)},
gdq(){return B.hW},
gan(d){return D.hn.gan(this.d)},
glG(){return 32},
gab(d){return A.cx5(this)},
o7(d,e,f,g,h){return A.uf(A.cx5(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 1},
goV(){return this.a*this.c*4},
gpW(){return!0},
mO(d,e,f,g){var x=new Float32Array(4),w=new A.N0(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dU(d,e,f){if(f==null||!(f instanceof A.IW)||f.d!==this)f=A.cx5(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=f},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.YR.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cu(w))
return new A.YR(w,x.a,x.b,x.c)},
gdq(){return B.iV},
gan(d){return D.ho.gan(this.d)},
gv(d){return this.d.byteLength},
glG(){return 64},
gab(d){return A.cx6(this)},
o7(d,e,f,g,h){return A.uf(A.cx6(this),e,f,g,h)},
gcf(){return 1},
goV(){return this.a*this.c*8},
gpW(){return!0},
mO(d,e,f,g){var x=new Float64Array(4),w=new A.N1(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dU(d,e,f){if(f==null||!(f instanceof A.IX)||f.d!==this)f=A.cx6(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=f},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.YS.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cu(w))
return new A.YS(w,x.a,x.b,x.c)},
gdq(){return B.iX},
gan(d){return D.jq.gan(this.d)},
gab(d){return A.cx7(this)},
o7(d,e,f,g,h){return A.uf(A.cx7(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 32767},
gpW(){return!0},
glG(){return 16},
goV(){return this.a*this.c*2},
mO(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int16Array(4),s=new A.N2(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dU(d,e,f){if(f==null||!(f instanceof A.IY)||f.d!==this)f=A.cx7(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.YT.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cu(w))
return new A.YT(w,x.a,x.b,x.c)},
gdq(){return B.iY},
gan(d){return D.dc.gan(this.d)},
glG(){return 32},
goV(){return this.a*this.c*4},
gab(d){return A.cx8(this)},
o7(d,e,f,g,h){return A.uf(A.cx8(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 2147483647},
gpW(){return!0},
mO(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int32Array(4),s=new A.N3(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dU(d,e,f){if(f==null||!(f instanceof A.IZ)||f.d!==this)f=A.cx8(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.YU.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cu(w))
return new A.YU(w,x.a,x.b,x.c)},
gdq(){return B.iW},
gan(d){return D.jr.gan(this.d)},
goV(){return this.a*this.c},
gab(d){return A.cx9(this)},
o7(d,e,f,g,h){return A.uf(A.cx9(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 127},
gpW(){return!0},
glG(){return 8},
mO(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int8Array(4),s=new A.N4(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J_)||f.d!==this)f=A.cx9(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.J(w)
w[e*(this.a*x)+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.OF.prototype={
blC(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cJ()
this.d=x},
px(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cu(v))}x=w.f
x=x==null?null:x.e8(0)
return new A.OF(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.eJ},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gpW(){return!1},
gan(d){var x=this.d
x===$&&C.a()
return D.U.gan(x)},
glG(){return 1},
gab(d){return A.a0l(this)},
o7(d,e,f,g,h){return A.uf(A.a0l(this),e,f,g,h)},
mO(d,e,f,g){var x=new A.N6(4,0)
x.hG(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J0)||f.f!==this)f=A.a0l(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0l(w):x).fU(0,d,e)
w.r.jR(0,f)},
eO(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0l(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0l(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){},
goV(){return this.e},
geE(){return this.f}}
A.OG.prototype={
px(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cu(v))
x=w.e
x=x==null?null:x.e8(0)
return new A.OG(v,x,w.a,w.b,w.c)},
gdq(){return B.cS},
gan(d){return D.dv.gan(this.d)},
glG(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
goV(){return this.a*this.c*2},
gab(d){return A.cxa(this)},
o7(d,e,f,g,h){return A.uf(A.cxa(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpW(){return!0},
mO(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint16Array(4),s=new A.N7(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J1)||f.d!==this)f=A.cxa(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){},
geE(){return this.e}}
A.OH.prototype={
blD(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cJ()
this.d=x},
px(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cu(v))}x=w.f
x=x==null?null:x.e8(0)
return new A.OH(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.fd},
glG(){return 2},
gan(d){var x=this.d
x===$&&C.a()
return D.U.gan(x)},
gab(d){return A.a0m(this)},
o7(d,e,f,g,h){return A.uf(A.a0m(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gpW(){return!1},
mO(d,e,f,g){var x=new A.N8(4,0)
x.hG(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J2)||f.f!==this)f=A.a0m(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0m(w):x).fU(0,d,e)
w.r.jS(0,f)},
eO(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0m(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0m(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){},
goV(){return this.e},
geE(){return this.f}}
A.OI.prototype={
px(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cu(w))
return new A.OI(w,x.a,x.b,x.c)},
gdq(){return B.hX},
gan(d){return D.cs.gan(this.d)},
goV(){return this.a*this.c*4},
glG(){return 32},
gcf(){return 4294967295},
gab(d){return A.cxb(this)},
o7(d,e,f,g,h){return A.uf(A.cxb(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpW(){return!0},
mO(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint32Array(4),s=new A.N9(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J3)||f.d!==this)f=A.cxb(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){}}
A.OJ.prototype={
blE(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cJ()
this.d=x},
px(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cu(v))}x=w.f
x=x==null?null:x.e8(0)
return new A.OJ(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.fe},
gan(d){var x=this.d
x===$&&C.a()
return D.U.gan(x)},
gab(d){return A.a0n(this)},
o7(d,e,f,g,h){return A.uf(A.a0n(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gpW(){return!1},
glG(){return 4},
mO(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new A.Na(4,new Uint8Array(2))
t.hG(x,w,v,u)
x=t
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J4)||f.e!==this)f=A.a0n(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0n(w):x).fU(0,d,e)
w.r.jT(0,f)},
eO(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0n(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a0n(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){},
goV(){return this.e},
geE(){return this.f}}
A.OK.prototype={
px(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cu(v))
x=w.e
x=x==null?null:x.e8(0)
return new A.OK(v,x,w.a,w.b,w.c)},
gdq(){return B.aJ},
gan(d){return D.U.gan(this.d)},
goV(){return this.a*this.c},
glG(){return 8},
gab(d){return A.bbb(this)},
o7(d,e,f,g,h){return A.uf(A.bbb(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gpW(){return!1},
mO(d,e,f,g){var x=A.cX_(D.k.I(D.k.aB(d,0,255)),D.k.I(D.k.aB(e,0,255)),D.k.I(D.k.aB(f,0,255)),D.k.I(D.k.aB(g,0,255)))
return x},
dU(d,e,f){if(f==null||!(f instanceof A.J5)||f.d!==this)f=A.bbb(this)
f.fU(0,d,e)
return f},
mQ(d,e){return this.dU(d,e,null)},
lw(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.J(w)
w[e*(this.a*x)+d*x]=v},
eO(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mr(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.q0(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.aB(C.cc(k.gaz(k)),0,255)
j=m.d
D.U.j4(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.aB(C.cc(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cc(k.gaM()),0,255)
v=J.cCu(D.U.gan(m.d),0,null)
D.dv.j4(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.aB(C.cc(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cc(k.gaM()),0,255)
u=j?0:D.i.aB(C.cc(k.gaN(k)),0,255)
t=j?0:D.i.aB(C.cc(k.gaK(k)),0,255)
s=J.p_(D.U.gan(m.d),0,null)
D.cs.j4(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.aB(C.cc(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cc(k.gaM()),0,255)
u=j?0:D.i.aB(C.cc(k.gaN(k)),0,255)
for(r=A.bbb(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.A();){if(q){o=r.c
n=D.k.I(D.i.aB(x,0,255))
p&2&&C.J(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geE(){return this.e}}
A.akV.prototype={
N(){return"Interpolation."+this.b}}
A.ba1.prototype={}
A.aoR.prototype={
e8(d){return new A.aoR(new Uint16Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.dv.gan(this.c)},
gdq(){return B.hf},
gcf(){return 1},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hg(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hg(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=A.hg(f)
if(v>2)x[d+2]=A.hg(g)}},
o6(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
m6(d){var x=this.c[d*this.b],w=$.i5
return(w!=null?w:A.iW())[x]},
m4(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.i5
return(x!=null?x:A.iW())[w]},
m3(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.i5
return(x!=null?x:A.iW())[w]},
nk(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.i5
return(x!=null?x:A.iW())[w]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.aoS.prototype={
e8(d){return new A.aoS(new Float32Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.hn.gan(this.c)},
gdq(){return B.hW},
gcf(){return 1},
eq(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.J(x)
x[e*w+f]=g}},
o9(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.J(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.aoT.prototype={
e8(d){return new A.aoT(new Float64Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.ho.gan(this.c)},
gdq(){return B.iV},
gcf(){return 1},
eq(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.J(x)
x[e*w+f]=g}},
o9(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.J(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.aoU.prototype={
e8(d){return new A.aoU(new Int16Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.jq.gan(this.c)},
gdq(){return B.iX},
gcf(){return 32767},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.aoV.prototype={
e8(d){return new A.aoV(new Int32Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.dc.gan(this.c)},
gdq(){return B.iY},
gcf(){return 2147483647},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.aoW.prototype={
e8(d){return new A.aoW(new Int8Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.jr.gan(this.c)},
gdq(){return B.iW},
gcf(){return 127},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.aoY.prototype={
e8(d){return new A.aoY(new Uint16Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.dv.gan(this.c)},
gdq(){return B.cS},
gcf(){return 65535},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.a_Z.prototype={
e8(d){return new A.a_Z(new Uint32Array(C.cu(this.c)),this.a,this.b)},
gan(d){return D.cs.gan(this.c)},
gdq(){return B.hX},
gcf(){return 4294967295},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){return this.c[d*this.b]},
m4(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m3(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nk(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.ub.prototype={
e8(d){return A.cHO(this)},
gan(d){return D.U.gan(this.c)},
gdq(){return B.aJ},
gcf(){return 255},
eq(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
o9(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
KQ(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.I(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.i.I(f)
if(v>2){x[d+2]=D.i.I(g)
if(v>3)x[d+3]=D.i.I(h)}}},
o6(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m6(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
m4(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
m3(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nk(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rz(d,e){return this.eq(0,d,0,e)},
rw(d,e){return this.eq(0,d,1,e)},
rv(d,e){return this.eq(0,d,2,e)},
ru(d,e){return this.eq(0,d,3,e)}}
A.IV.prototype={
e8(d){var x=this
return new A.IV(x.a,x.b,x.c,x.d)},
gdq(){return B.hf},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 1},
gi8(d){return this.a},
gis(d){return this.b},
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
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hg(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hg(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hg(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hg(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaK(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.i5
w=(x!=null?x:A.iW())[w]}else w=0
return w},
saK(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.hg(x)
u.$flags&2&&C.J(u)
u[w+3]=v}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghE(){return this.gaM()/1},
shE(d){this.saM(d)},
ghL(){return this.gaN(0)/1},
shL(d){this.saN(0,d)},
ghS(){return this.gaK(0)/1},
shS(d){this.saK(0,d)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
if(x.d.c>0){x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))}},
jN(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hg(d)
u.$flags&2&&C.J(u)
u[x]=w
if(t>1){u[v.c+1]=A.hg(e)
if(t>2)u[v.c+2]=A.hg(f)}}},
hG(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hg(d)
u.$flags&2&&C.J(u)
u[x]=w
if(t>1){u[v.c+1]=A.hg(e)
if(t>2){u[v.c+2]=A.hg(f)
if(t>3)u[v.c+3]=A.hg(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IV){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.IW.prototype={
e8(d){var x=this
return new A.IW(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 1},
gdq(){return B.hW},
gi8(d){return this.a},
gis(d){return this.b},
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
w.$flags&2&&C.J(w)
w[x+e]=f}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x]=e}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+1]=d}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+2]=e}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saK(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+3]=e}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghE(){return this.gaM()/1},
shE(d){this.saM(d)},
ghL(){return this.gaN(0)/1},
shL(d){this.saN(0,d)},
ghS(){return this.gaK(0)/1},
shS(d){this.saK(0,d)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hG(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IW){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.IX.prototype={
e8(d){var x=this
return new A.IX(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 1},
gdq(){return B.iV},
gi8(d){return this.a},
gis(d){return this.b},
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
w.$flags&2&&C.J(w)
w[x+e]=f}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x]=e}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+1]=d}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+2]=e}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+3]=e}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghE(){return this.gaM()/1},
shE(d){this.saM(d)},
ghL(){return this.gaN(0)/1},
shL(d){this.saN(0,d)},
ghS(){return this.gaK(0)/1},
shS(d){this.saK(0,d)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hG(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IX){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.IY.prototype={
e8(d){var x=this
return new A.IY(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 32767},
gdq(){return B.iX},
gi8(d){return this.a},
gis(d){return this.b},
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/32767},
shO(d){this.saz(0,d*32767)},
ghE(){return this.gaM()/32767},
shE(d){this.saM(d*32767)},
ghL(){return this.gaN(0)/32767},
shL(d){this.saN(0,d*32767)},
ghS(){return this.gaK(0)/32767},
shS(d){this.saK(0,d*32767)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IY){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.IZ.prototype={
e8(d){var x=this
return new A.IZ(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 2147483647},
gdq(){return B.iY},
gi8(d){return this.a},
gis(d){return this.b},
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/2147483647},
shO(d){this.saz(0,d*2147483647)},
ghE(){return this.gaM()/2147483647},
shE(d){this.saM(d*2147483647)},
ghL(){return this.gaN(0)/2147483647},
shL(d){this.saN(0,d*2147483647)},
ghS(){return this.gaK(0)/2147483647},
shS(d){this.saK(0,d*2147483647)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IZ){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.J_.prototype={
e8(d){var x=this
return new A.J_(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 127},
gdq(){return B.iW},
gi8(d){return this.a},
gis(d){return this.b},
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/127},
shO(d){this.saz(0,d*127)},
ghE(){return this.gaM()/127},
shE(d){this.saM(d*127)},
ghL(){return this.gaN(0)/127},
shL(d){this.saN(0,d*127)},
ghS(){return this.gaK(0)/127},
shS(d){this.saK(0,d*127)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J_){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.bba.prototype={
A(){var x=this,w=x.a
if(w.gi8(w)+1>x.d){w.fU(0,x.b,w.gis(w)+1)
return w.gis(w)<=x.e}return w.A()},
gU(d){return this.a}}
A.J0.prototype={
e8(d){var x=this
return new A.J0(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geE(){return this.f.f},
gcf(){return this.f.gcf()},
gdq(){return B.eJ},
gi8(d){return this.a},
gis(d){return this.b},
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
XK(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fN(x[w],v)&1},
ol(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.XK(0,d):0
else x=w.o6(0,this.XK(0,0),d)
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
s=B.b81[w]
v=D.i.ew(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ol(e)},
m(d,e,f){return this.jR(e,f)},
ge_(d){return this.XK(0,0)},
se_(d,e){this.jR(0,e)},
gaz(d){return this.ol(0)},
saz(d,e){this.jR(0,e)},
gaM(){return this.ol(1)},
saM(d){this.jR(1,d)},
gaN(d){return this.ol(2)},
saN(d,e){this.jR(2,e)},
gaK(d){return this.ol(3)},
saK(d,e){this.jR(3,e)},
ghO(){return this.ol(0)/this.f.gcf()},
shO(d){this.jR(0,d*this.f.gcf())},
ghE(){return this.ol(1)/this.f.gcf()},
shE(d){this.jR(1,d*this.f.gcf())},
ghL(){return this.ol(2)/this.f.gcf()},
shL(d){this.jR(2,d*this.f.gcf())},
ghS(){return this.ol(3)/this.f.gcf()},
shS(d){this.jR(3,d*this.f.gcf())},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.jR(0,e.gaz(e))
x.jR(1,e.gaM())
x.jR(2,e.gaN(e))
x.jR(3,e.gaK(e))},
jN(d,e,f){var x=this,w=x.f.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2)x.jR(2,f)}}},
hG(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2){x.jR(2,f)
if(w>3)x.jR(3,g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J0){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.ol(0)!==x.h(e,0))return!1
if(v>1){if(u.ol(1)!==x.h(e,1))return!1
if(v>2){if(u.ol(2)!==x.h(e,2))return!1
if(v>3)if(u.ol(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.f}}
A.J1.prototype={
e8(d){var x=this
return new A.J1(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geE(){return this.d.e},
gcf(){return this.d.gcf()},
gdq(){return B.cS},
gi8(d){return this.a},
gis(d){return this.b},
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
c0(d,e){var x=this.d,w=x.e
if(w!=null)x=w.o6(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c0(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.m6(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.m4(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.m3(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaK(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nk(x.d[this.c])
return x},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/this.d.gcf()},
shO(d){this.saz(0,d*this.d.gcf())},
ghE(){return this.gaM()/this.d.gcf()},
shE(d){this.saM(d*this.d.gcf())},
ghL(){return this.gaN(0)/this.d.gcf()},
shL(d){this.saN(0,d*this.d.gcf())},
ghS(){return this.gaK(0)/this.d.gcf()},
shS(d){this.saK(0,d*this.d.gcf())},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J1){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.c0(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c0(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c0(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c0(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.J2.prototype={
e8(d){var x=this
return new A.J2(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geE(){return this.f.f},
gcf(){return this.f.gcf()},
gdq(){return B.fd},
gajy(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gi8(d){return this.a},
gis(d){return this.b},
fU(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gajy()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gajy()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
XL(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fN(x[w],v)&3},
om(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.XL(0,d):0
else x=w.o6(0,this.XL(0,0),d)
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
s=B.aDe[D.i.Y(w,1)]
v=D.i.ew(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.om(e)},
m(d,e,f){return this.jS(e,f)},
ge_(d){return this.XL(0,0)},
se_(d,e){this.jS(0,e)},
gaz(d){return this.om(0)},
saz(d,e){this.jS(0,e)},
gaM(){return this.om(1)},
saM(d){this.jS(1,d)},
gaN(d){return this.om(2)},
saN(d,e){this.jS(2,e)},
gaK(d){return this.om(3)},
saK(d,e){this.jS(3,e)},
ghO(){return this.om(0)/this.f.gcf()},
shO(d){this.jS(0,d*this.f.gcf())},
ghE(){return this.om(1)/this.f.gcf()},
shE(d){this.jS(1,d*this.f.gcf())},
ghL(){return this.om(2)/this.f.gcf()},
shL(d){this.jS(2,d*this.f.gcf())},
ghS(){return this.om(3)/this.f.gcf()},
shS(d){this.jS(3,d*this.f.gcf())},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.jS(0,e.gaz(e))
x.jS(1,e.gaM())
x.jS(2,e.gaN(e))
x.jS(3,e.gaK(e))},
jN(d,e,f){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2)x.jS(2,f)}}},
hG(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2){x.jS(2,f)
if(w>3)x.jS(3,g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J2){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.om(0)!==x.h(e,0))return!1
if(v>1){if(u.om(1)!==x.h(e,1))return!1
if(v>2){if(u.om(2)!==x.h(e,2))return!1
if(v>3)if(u.om(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.f}}
A.J3.prototype={
e8(d){var x=this
return new A.J3(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geE(){return null},
gcf(){return 4294967295},
gdq(){return B.hX},
gi8(d){return this.a},
gis(d){return this.b},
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaK(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/4294967295},
shO(d){this.saz(0,d*4294967295)},
ghE(){return this.gaM()/4294967295},
shE(d){this.saM(d*4294967295)},
ghL(){return this.gaN(0)/4294967295},
shL(d){this.saN(0,d*4294967295)},
ghS(){return this.gaK(0)/4294967295},
shS(d){this.saK(0,d*4294967295)},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J3){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.J4.prototype={
e8(d){var x=this
return new A.J4(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geE(){return this.e.f},
gcf(){return this.e.gcf()},
gdq(){return B.fe},
gi8(d){return this.a},
gis(d){return this.b},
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
XM(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fN(x[w],v)&15},
on(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.XM(0,d):0
else x=w.o6(0,this.XM(0,0),d)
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
v=D.i.ew(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.on(e)},
m(d,e,f){return this.jT(e,f)},
ge_(d){return this.XM(0,0)},
se_(d,e){this.jT(0,e)},
gaz(d){return this.on(0)},
saz(d,e){this.jT(0,e)},
gaM(){return this.on(1)},
saM(d){this.jT(1,d)},
gaN(d){return this.on(2)},
saN(d,e){this.jT(2,e)},
gaK(d){return this.on(3)},
saK(d,e){this.jT(3,e)},
ghO(){return this.on(0)/this.e.gcf()},
shO(d){this.jT(0,d*this.e.gcf())},
ghE(){return this.on(1)/this.e.gcf()},
shE(d){this.jT(1,d*this.e.gcf())},
ghL(){return this.on(2)/this.e.gcf()},
shL(d){this.jT(2,d*this.e.gcf())},
ghS(){return this.on(3)/this.e.gcf()},
shS(d){this.jT(3,d*this.e.gcf())},
gj8(){return A.jU(this)},
hF(d,e){var x=this
x.jT(0,e.gaz(e))
x.jT(1,e.gaM())
x.jT(2,e.gaN(e))
x.jT(3,e.gaK(e))},
jN(d,e,f){var x=this,w=x.e.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2)x.jT(2,f)}}},
hG(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2){x.jT(2,f)
if(w>3)x.jT(3,g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J4){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){v=u.e.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.on(0)!==x.h(e,0))return!1
if(v>1){if(u.on(1)!==x.h(e,1))return!1
if(v>2){if(u.on(2)!==x.h(e,2))return!1
if(v>3)if(u.on(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.e}}
A.J5.prototype={
e8(d){var x=this
return new A.J5(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geE(){return this.d.e},
gcf(){return this.d.gcf()},
gdq(){return B.aJ},
gi8(d){return this.a},
gis(d){return this.b},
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
c0(d,e){var x=this.d,w=x.e
if(w!=null)x=w.o6(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c0(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(D.k.aB(f,0,255))
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge_(d){return this.d.d[this.c]},
se_(d,e){var x=this.d.d,w=this.c,v=D.k.I(D.k.aB(e,0,255))
x.$flags&2&&C.J(x)
x[w]=v},
gaz(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.m6(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(D.k.aB(e,0,255))
v.$flags&2&&C.J(v)
v[x]=w}},
gaM(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.m4(w.d[x.c])
return w},
saM(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.J(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.J(w)
w[v+1]=x}},
gaN(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.m3(w.d[x.c])
return w},
saN(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.J(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.J(w)
w[v+2]=x}},
gaK(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nk(w.d[x.c])
return w},
saK(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.J(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.I(D.k.aB(e,0,255))
w.$flags&2&&C.J(w)
w[v+3]=x}},
ghO(){return this.gaz(0)/this.d.gcf()},
shO(d){this.saz(0,d*this.d.gcf())},
ghE(){return this.gaM()/this.d.gcf()},
shE(d){this.saM(d*this.d.gcf())},
ghL(){return this.gaN(0)/this.d.gcf()},
shL(d){this.saN(0,d*this.d.gcf())},
ghS(){return this.gaK(0)/this.d.gcf()},
shS(d){this.saK(0,d*this.d.gcf())},
gj8(){return this.d.c===2?this.gaz(0):A.jU(this)},
hF(d,e){var x=this
if(x.d.e!=null)x.se_(0,e.ge_(e))
else{x.saz(0,e.gaz(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saK(0,e.gaK(e))}},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.il(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J5){x=C.a5(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.c0(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c0(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c0(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c0(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bc(x)},
mt(d){return A.q0(this,null,d,null,null)},
$ieb:1,
$ie3:1,
geL(d){return this.d}}
A.fa.prototype={
e8(d){return new A.fa()},
geL(d){return $.cRh()},
gi8(d){return 0},
gis(d){return 0},
gv(d){return 0},
gcf(){return 0},
gdq(){return B.aJ},
geE(){return null},
h(d,e){return 0},
m(d,e,f){},
ge_(d){return 0},
se_(d,e){},
gaz(d){return 0},
saz(d,e){},
gaM(){return 0},
saM(d){},
gaN(d){return 0},
saN(d,e){},
gaK(d){return 0},
saK(d,e){},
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
return e instanceof A.fa},
gu(d){return 0},
gab(d){return new A.il(this)},
mt(d){return this},
$ieb:1,
$ie3:1}
A.aYh.prototype={
N(){return"FlipDirection."+this.b}}
A.YV.prototype={
k(d){return"ImageException: "+this.a},
$id2:1}
A.mu.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cA(this.a,this.d+e,f)
return f},
q_(d,e,f,g){var x=this.a,w=J.e_(x),v=this.d+d
if(f instanceof A.mu)w.e4(x,v,v+e,f.a,f.d+g)
else w.e4(x,v,v+e,y.L.a(f),g)},
xk(d,e,f){return this.q_(d,e,f,0)},
bgm(d,e,f){var x=this.a,w=this.d+d
J.v3(x,w,w+e,f)},
Ub(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.d9(x.a,x.e,d,w+e)},
iw(d){return this.Ub(d,0,null)},
yo(d,e){return this.Ub(d,0,e)},
L8(d,e){return this.Ub(d,e,null)},
cr(){return J.K(this.a,this.d++)},
iF(d){var x=this.iw(d)
this.d=this.d+(x.c-x.d)
return x},
iG(d){var x,w,v,u,t,s=this
if(d==null){x=C.c([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.i_(x,0,null)
x.push(t)}throw C.t(A.ck("EOF reached without finding string terminator (length: "+C.H(d)+")"))}return C.i_(s.iF(d).h1(),0,null)},
JB(){return this.iG(null)},
apX(d){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.i_(s,0,null)}return C.i_(s,0,null)},
bj4(){return this.apX(256)},
bj5(){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Ez(!0).Bf(s,0,null,!0)
s.push(u)}return D.bc.a_T(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
q7(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
aa(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
So(){return A.djI(this.a2M())},
a2M(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ee(w,56)|D.i.ee(v,48)|D.i.ee(u,40)|D.i.ee(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ee(p,56)|D.i.ee(q,48)|D.i.ee(r,40)|D.i.ee(s,32)|t<<24|u<<16|v<<8|w)>>>0},
Er(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.aqN(e,f)
x=w.b+w.d+e
return J.aN1(v,x,f<=0?w.c:x+f)},
dM(d){return this.Er(0,0,0)},
aqN(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dN(D.U.gan(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aN1(u,x,x+v)
return new Uint8Array(C.cu(x))},
h1(){return this.aqN(0,null)},
JU(){var x=this.a
if(y.D.b(x))return J.p_(D.U.gan(x),x.byteOffset+this.d,null)
return J.p_(D.U.gan(this.h1()),0,null)}}
A.aoD.prototype={
bb(d){var x,w,v=this
if(v.a===v.c.length)v.aMB()
x=v.c
w=v.a++
x.$flags&2&&C.J(x)
x[w]=d&255},
l3(d){var x,w,v,u,t=this,s=J.bQ(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.a9L(w-u)
D.U.hj(v,x,w,d)
t.a+=s},
k_(d){var x=this
if(x.b){x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)},
ir(d){var x=this
if(x.b){x.bb(D.i.Y(d,24)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,24)&255)},
blu(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dN(D.hn.gan(v),0,null)
if(w.b){w.bb(x[3])
w.bb(x[2])
w.bb(x[1])
w.bb(x[0])
return}w.bb(x[0])
w.bb(x[1])
w.bb(x[2])
w.bb(x[3])},
blv(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dN(D.ho.gan(v),0,null)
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
a9L(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.U.hj(u,0,v,w)
this.c=u},
aMB(){return this.a9L(null)},
gv(d){return this.a}}
A.Qm.prototype={
I(d){var x=this.b
return x===0?0:D.i.fV(this.a,x)},
rg(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Qm&&this.a===e.a&&this.b===e.b},
gu(d){return C.aH(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mu)","z(qX,z,z)","z([z])","~(Cr,A<z>)","~(z,z,z,z,z,dL)","~(p,qp)","~(z)","A<z>(A<z>{level:z?,windowBits:z})","~(z,kr)","Cr(z)"])
A.b0L.prototype={
$2(d,e){var x=A.cFY(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b0M.prototype={
$2(d,e){var x=e.e8(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b0N.prototype={
$2(d,e){var x=A.cFY(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aPe.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hG(x.ch.m6(d),x.ch.m4(d),x.ch.m3(d),x.ch.nk(d))}else w.hG(d,e,f,g)
w.A();++u.a}},
$S:958}
A.aWC.prototype={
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
$S:959}
A.b2d.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cr(),r=t.cr()
t=this.a
if(!t.d.y.aI(0,s))throw C.t(A.ck("Invalid Component in SOS block"))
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
A.bbz.prototype={
$1(d){return d!==""},
$S:7}
A.bmE.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:149}
A.b1t.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:960}
A.b1s.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:961};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.awz.prototype,"gbbT",0,1,null,["$3$level$windowBits","$1"],["am5","qT"],7,0,0)
x(A.kr.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.yG.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.Hn.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.w2.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.Hj.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.C2.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.Hm.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.Hk.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
x(A.Hl.prototype,"gve",1,0,function(){return[0]},["$1","$0"],["iH","I"],2,0,0)
var s
w(s=A.al0.prototype,"gaKi","aKj",3)
w(s,"gaKl","aKm",3)
w(s,"gaKn","aKo",3)
w(s,"gaKc","aKd",3)
w(s,"gaKe","aKf",3)
v(A,"dk_","d6R",0)
v(A,"djT","d6J",0)
v(A,"djR","d6H",0)
v(A,"djY","d6P",0)
v(A,"djZ","d6Q",0)
v(A,"djX","d6O",0)
v(A,"djW","d6N",0)
v(A,"djV","d6M",0)
v(A,"dk1","d6T",0)
v(A,"dk0","d6S",0)
v(A,"djU","d6K",0)
v(A,"djS","d6I",0)
v(A,"dkc","d73",0)
v(A,"dka","d71",0)
v(A,"dk2","d6U",0)
v(A,"dk4","d6W",0)
v(A,"dk3","d6V",0)
v(A,"dk5","d6X",0)
v(A,"dkd","d74",0)
v(A,"dkb","d72",0)
v(A,"dk6","d6Y",0)
v(A,"dk7","d6Z",0)
v(A,"dk8","d7_",0)
v(A,"dk9","d70",0)
u(A.a3X.prototype,"gaZS","aZT",6)
u(A.akS.prototype,"gbch","bci",6)
t(A,"cAV",3,null,["$3"],["d75"],1,0)
t(A,"dke",3,null,["$3"],["d76"],1,0)
t(A,"dkj",3,null,["$3"],["d7b"],1,0)
t(A,"dkk",3,null,["$3"],["d7c"],1,0)
t(A,"dkl",3,null,["$3"],["d7d"],1,0)
t(A,"dkm",3,null,["$3"],["d7e"],1,0)
t(A,"dkn",3,null,["$3"],["d7f"],1,0)
t(A,"dko",3,null,["$3"],["d7g"],1,0)
t(A,"dkp",3,null,["$3"],["d7h"],1,0)
t(A,"dkq",3,null,["$3"],["d7i"],1,0)
t(A,"dkf",3,null,["$3"],["d77"],1,0)
t(A,"dkg",3,null,["$3"],["d78"],1,0)
t(A,"dkh",3,null,["$3"],["d79"],1,0)
t(A,"dki",3,null,["$3"],["d7a"],1,0)
t(A,"dku",6,null,["$6"],["d7D"],4,0)
t(A,"dkv",6,null,["$6"],["d7E"],4,0)
t(A,"dkt",6,null,["$6"],["d7C"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.b0w,A.bnO,A.bnP,A.aTc,A.t4,A.bMO,A.cfK,A.b1C,A.bnN,A.awz,A.b1J,A.b9s,A.il,A.tQ,A.aAl,A.ai5,A.qp,A.kr,A.aPf,A.Fm,A.aSZ,A.aSV,A.aid,A.aWA,A.aie,A.aif,A.aig,A.XF,A.aEv,A.Yq,A.Yr,A.ajq,A.b0I,A.akn,A.aeN,A.H4,A.b29,A.Cr,A.b2b,A.SZ,A.al_,A.b2f,A.b2g,A.al0,A.a0r,A.bbx,A.wI,A.Qd,A.bcg,A.Qc,A.bci,A.apT,A.apW,A.a0F,A.a0E,A.Qe,A.aq_,A.rB,A.atF,A.bl9,A.atI,A.blb,A.atJ,A.blc,A.b3V,A.bmr,A.a3W,A.bms,A.bmx,A.bmB,A.bmD,A.a3V,A.bmC,A.bmt,A.KM,A.aul,A.aun,A.aum,A.auo,A.a3X,A.auj,A.bmy,A.auk,A.bnm,A.a45,A.ak6,A.Yx,A.auG,A.YL,A.ba1,A.bba,A.YV,A.mu,A.aoD,A.Qm])
w(A.clJ,A.bnO)
w(A.clK,A.bnP)
x(C.hn,[A.Su,A.adR,A.aQu,A.ne,A.adz,A.nh,A.mk,A.O1,A.Gt,A.tG,A.Os,A.Q3,A.a0p,A.CY,A.CZ,A.ui,A.oF,A.Kz,A.l3,A.rR,A.KN,A.S5,A.b0G,A.ajg,A.akV,A.aYh])
w(A.b1I,A.b1J)
w(A.aoE,A.b9s)
x(C.C,[A.N_,A.N0,A.N1,A.N2,A.N3,A.N4,A.N6,A.N7,A.N8,A.N9,A.Na,A.y2,A.ni,A.mp,A.IV,A.IW,A.IX,A.IY,A.IZ,A.J_,A.J0,A.J1,A.J2,A.J3,A.J4,A.J5,A.fa])
x(A.y2,[A.aeH,A.FJ])
w(A.NY,A.tQ)
x(C.hp,[A.b0L,A.b0M,A.b0N,A.bmE])
x(A.kr,[A.yG,A.Hi,A.Hn,A.w2,A.Hj,A.C2,A.Hm,A.Hk,A.Hl,A.Ox,A.Ow,A.Oy])
x(A.aSZ,[A.VF,A.aWB,A.b__,A.akm,A.P7,A.a0q,A.bby,A.bch,A.bcn,A.bkY,A.bla,A.auF])
x(C.ea,[A.aPe,A.aWC,A.b2d,A.bbz,A.b1t,A.b1s])
w(A.aTm,A.VF)
w(A.b1L,A.aWA)
x(A.b1L,[A.akN,A.b1M,A.b1N,A.b1O,A.akP])
w(A.akO,A.XF)
w(A.akQ,A.Yr)
w(A.b0H,A.Fm)
x(A.H4,[A.H5,A.YJ])
w(A.akR,A.a0r)
w(A.b1P,A.bbx)
w(A.Jb,A.aSV)
x(A.wI,[A.apR,A.apS,A.apU,A.apV,A.apY,A.apZ])
x(A.Qd,[A.a0D,A.apX])
x(A.a0F,[A.uj,A.ly])
w(A.akS,A.a3X)
w(A.akT,A.a45)
w(A.akU,A.auG)
x(A.mp,[A.OD,A.OE,A.YR,A.YS,A.YT,A.YU,A.OF,A.OG,A.OH,A.OI,A.OJ,A.OK])
x(A.ba1,[A.aoR,A.aoS,A.aoT,A.aoU,A.aoV,A.aoW,A.aoY,A.a_Z,A.ub])})()
C.e6(b.typeUniverse,JSON.parse('{"N_":{"eb":[],"C":["bC"],"C.E":"bC"},"N0":{"eb":[],"C":["bC"],"C.E":"bC"},"N1":{"eb":[],"C":["bC"],"C.E":"bC"},"N2":{"eb":[],"C":["bC"],"C.E":"bC"},"N3":{"eb":[],"C":["bC"],"C.E":"bC"},"N4":{"eb":[],"C":["bC"],"C.E":"bC"},"N6":{"eb":[],"C":["bC"],"C.E":"bC"},"N7":{"eb":[],"C":["bC"],"C.E":"bC"},"N8":{"eb":[],"C":["bC"],"C.E":"bC"},"N9":{"eb":[],"C":["bC"],"C.E":"bC"},"Na":{"eb":[],"C":["bC"],"C.E":"bC"},"y2":{"eb":[],"C":["bC"],"C.E":"bC"},"aeH":{"eb":[],"C":["bC"],"C.E":"bC"},"FJ":{"eb":[],"C":["bC"],"C.E":"bC"},"yG":{"kr":[]},"Hi":{"kr":[]},"Hn":{"kr":[]},"w2":{"kr":[]},"Hj":{"kr":[]},"C2":{"kr":[]},"Hm":{"kr":[]},"Hk":{"kr":[]},"Hl":{"kr":[]},"Ox":{"kr":[]},"Ow":{"kr":[]},"Oy":{"kr":[]},"akO":{"XF":[]},"akQ":{"Yr":[]},"H5":{"H4":[]},"YJ":{"H4":[]},"akR":{"a0r":[]},"apR":{"wI":[]},"apS":{"wI":[]},"apU":{"wI":[]},"apV":{"wI":[]},"apY":{"wI":[]},"apZ":{"wI":[]},"a0D":{"Qd":[]},"apX":{"Qd":[]},"uj":{"a0F":["uj"]},"ly":{"a0F":["ly"]},"akT":{"a45":[]},"ni":{"C":["e3"],"C.E":"e3"},"mp":{"C":["e3"]},"OD":{"mp":[],"C":["e3"],"C.E":"e3"},"OE":{"mp":[],"C":["e3"],"C.E":"e3"},"YR":{"mp":[],"C":["e3"],"C.E":"e3"},"YS":{"mp":[],"C":["e3"],"C.E":"e3"},"YT":{"mp":[],"C":["e3"],"C.E":"e3"},"YU":{"mp":[],"C":["e3"],"C.E":"e3"},"OF":{"mp":[],"C":["e3"],"C.E":"e3"},"OG":{"mp":[],"C":["e3"],"C.E":"e3"},"OH":{"mp":[],"C":["e3"],"C.E":"e3"},"OI":{"mp":[],"C":["e3"],"C.E":"e3"},"OJ":{"mp":[],"C":["e3"],"C.E":"e3"},"OK":{"mp":[],"C":["e3"],"C.E":"e3"},"IV":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"IW":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"IX":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"IY":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"IZ":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J_":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J0":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J1":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J2":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J3":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J4":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"J5":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"fa":{"e3":[],"eb":[],"C":["bC"],"C.E":"bC"},"YV":{"d2":[]},"e3":{"eb":[],"C":["bC"]}}'))
var y=(function rtii(){var x=C.X
return{G:x("eb"),n:x("aid"),W:x("aif"),f:x("Yx"),x:x("ak6"),Y:x("akn"),P:x("qp"),r:x("kr"),I:x("mp"),k:x("Z5"),E:x("D<aeN>"),Q:x("D<aie>"),m:x("D<XF>"),b:x("D<Yr>"),A:x("D<Yx>"),g:x("D<ni>"),M:x("D<A<A<A<z>>>>"),o:x("D<A<A<z>>>"),S:x("D<A<z>>"),d:x("D<a0r>"),X:x("D<Qc>"),u:x("D<wI>"),l:x("D<apW>"),T:x("D<p>"),R:x("D<atJ>"),a:x("D<dL>"),h:x("D<KM>"),F:x("D<auk>"),J:x("D<a45>"),_:x("D<aAl>"),H:x("D<SZ>"),t:x("D<z>"),v:x("D<H4?>"),j:x("D<al_?>"),w:x("D<qX?>"),e:x("D<dL?>"),y:x("D<~(mu)>"),c:x("Cr"),q:x("A<Z5>"),z:x("A<a3V>"),K:x("A<KM>"),L:x("A<z>"),C:x("e3"),aG:x("Qc"),a2:x("apT"),cK:x("a0D"),O:x("Qd"),ab:x("a0E"),aM:x("Qe"),i:x("Qm"),N:x("p"),aL:x("atI"),bk:x("qX"),D:x("dL"),V:x("a3V"),bQ:x("aul"),bl:x("aum"),bt:x("auo"),U:x("b2<p>"),bc:x("aEv"),p:x("z"),a7:x("akM?"),bT:x("A<H4?>?"),ac:x("dL?"),ak:x("a3W?"),B:x("KM?"),Z:x("aun?"),s:x("z?")}})();(function constants(){var x=a.makeConstList
B.vd=new A.adz(0,"direct")
B.ve=new A.adz(1,"alpha")
B.Cw=new A.mk(0,"none")
B.vf=new A.mk(3,"bitfields")
B.vg=new A.mk(6,"alphaBitfields")
B.lM=new A.adR(0,"littleEndian")
B.k_=new A.adR(1,"bigEndian")
B.iL=new A.bnN()
B.abf=new A.awz()
B.abz=new A.clJ()
B.vB=new A.clK()
B.Dn=new A.aQu(4,"luminance")
B.ai7=new A.Gt(0,"red")
B.ai8=new A.Gt(1,"green")
B.ai9=new A.Gt(2,"blue")
B.aia=new A.Gt(3,"alpha")
B.aib=new A.Gt(4,"other")
B.Ff=new A.O1(0,"uint")
B.wX=new A.O1(1,"half")
B.wY=new A.O1(2,"float")
B.Fg=new A.tG(0,"none")
B.aiB=new A.aYh(2,"both")
B.eJ=new A.ne(0,"uint1")
B.fd=new A.ne(1,"uint2")
B.hW=new A.ne(10,"float32")
B.iV=new A.ne(11,"float64")
B.fe=new A.ne(2,"uint4")
B.aJ=new A.ne(3,"uint8")
B.cS=new A.ne(4,"uint16")
B.hX=new A.ne(5,"uint32")
B.iW=new A.ne(6,"int8")
B.iX=new A.ne(7,"int16")
B.iY=new A.ne(8,"int32")
B.hf=new A.ne(9,"float16")
B.aiJ=new A.ajg(1,"page")
B.bP=new A.ajg(2,"sequence")
B.xh=new A.b0G(1,"deflate")
B.FY=new A.Os(2,"cur")
B.aA=new A.nh(0,"none")
B.GJ=new A.nh(1,"byte")
B.GK=new A.nh(10,"sRational")
B.GL=new A.nh(11,"single")
B.GM=new A.nh(12,"double")
B.ch=new A.nh(2,"ascii")
B.bW=new A.nh(3,"short")
B.dp=new A.nh(4,"long")
B.et=new A.nh(5,"rational")
B.GN=new A.nh(6,"sByte")
B.i2=new A.nh(7,"undefined")
B.GO=new A.nh(8,"sShort")
B.GP=new A.nh(9,"sLong")
B.am4=new A.akV(0,"nearest")
B.c0d=new A.akV(1,"linear")
B.xC=x([0,2,8],y.t)
B.an0=x([0,4,2,1],y.t)
B.aiU=new A.Os(0,"invalid")
B.aiV=new A.Os(1,"ico")
B.an3=x([B.aiU,B.aiV,B.FY],C.X("D<Os>"))
B.KW=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aDe=x([252,243,207,63],y.t)
B.bK8=new A.Q3(0,"none")
B.a3l=new A.Q3(1,"background")
B.a3m=new A.Q3(2,"previous")
B.aEC=x([B.bK8,B.a3l,B.a3m],C.X("D<Q3>"))
B.Ls=x([292,260,226,226],y.t)
B.aFJ=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aFL=x([2,3,7],y.t)
B.LA=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aFP=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aLq=x([3,3,11],y.t)
B.yC=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.Nu=x([B.yC,B.yC,B.yC],y.S)
B.b1F=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b7v=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b7H=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bc4=x([B.b1F,B.b7v,B.b7H],y.S)
B.bcl=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aPX=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aLy=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bdS=x([B.bcl,B.aPX,B.aLy],y.S)
B.aZk=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bca=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bgD=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.baW=x([B.aZk,B.bca,B.bgD],y.S)
B.bbf=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b1C=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bbt=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aVH=x([B.bbf,B.b1C,B.bbt],y.S)
B.b8o=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bhy=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bhx=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b5D=x([B.b8o,B.bhy,B.bhx],y.S)
B.aTl=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bhM=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bay=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bc3=x([B.aTl,B.bhM,B.bay],y.S)
B.NX=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bd1=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.b9Z=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bim=x([B.NX,B.bd1,B.b9Z],y.S)
B.b5n=x([B.Nu,B.bc4,B.bdS,B.baW,B.aVH,B.b5D,B.bc3,B.bim],y.o)
B.bgM=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b1E=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bgL=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.b99=x([B.bgM,B.b1E,B.bgL],y.S)
B.bdV=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bf2=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.b9O=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bfZ=x([B.bdV,B.bf2,B.b9O],y.S)
B.bfx=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bhk=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bc6=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.ba7=x([B.bfx,B.bhk,B.bc6],y.S)
B.b6w=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bfs=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aFI=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bgd=x([B.b6w,B.bfs,B.aFI],y.S)
B.aRw=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.an5=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bfC=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bbb=x([B.aRw,B.an5,B.bfC],y.S)
B.bf1=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bbS=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b7k=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b7N=x([B.bf1,B.bbS,B.b7k],y.S)
B.bin=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b5h=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bfv=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aTK=x([B.bin,B.b5h,B.bfv],y.S)
B.an6=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aFS=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bf7=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aTv=x([B.an6,B.aFS,B.bf7],y.S)
B.bey=x([B.b99,B.bfZ,B.ba7,B.bgd,B.bbb,B.b7N,B.aTK,B.aTv],y.o)
B.b5R=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bd2=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bie=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bcJ=x([B.b5R,B.bd2,B.bie],y.S)
B.bed=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bak=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bgC=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bf0=x([B.bed,B.bak,B.bgC],y.S)
B.b8r=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bdF=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bai=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.be1=x([B.b8r,B.bdF,B.bai],y.S)
B.b7D=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bbs=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bch=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bfw=x([B.b7D,B.bbs,B.bch],y.S)
B.b9n=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b5e=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b1I=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aRx=x([B.b9n,B.b5e,B.b1I],y.S)
B.bc9=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bcO=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bgA=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aLj=x([B.bc9,B.bcO,B.bgA],y.S)
B.bgc=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bbR=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bhG=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bc7=x([B.bgc,B.bbR,B.bhG],y.S)
B.aZd=x([B.bcJ,B.bf0,B.be1,B.bfw,B.aRx,B.aLj,B.bc7,B.Nu],y.o)
B.bbT=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b1B=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aRz=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.beJ=x([B.bbT,B.b1B,B.aRz],y.S)
B.bax=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aTH=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bbl=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.beA=x([B.bax,B.aTH,B.bbl],y.S)
B.baI=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b5A=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b7j=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bez=x([B.baI,B.b5A,B.b7j],y.S)
B.b7f=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bhC=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.biz=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bh3=x([B.b7f,B.bhC,B.biz],y.S)
B.biC=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bfo=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bgt=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bfp=x([B.biC,B.bfo,B.bgt],y.S)
B.b9I=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bbN=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b7s=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b51=x([B.b9I,B.bbN,B.b7s],y.S)
B.b9E=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.baK=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bcB=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b7S=x([B.b9E,B.baK,B.bcB],y.S)
B.bhW=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.an2=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcT=x([B.NX,B.bhW,B.an2],y.S)
B.aze=x([B.beJ,B.beA,B.bez,B.bh3,B.bfp,B.b51,B.b7S,B.bcT],y.o)
B.aRy=x([B.b5n,B.bey,B.aZd,B.aze],y.M)
B.aS7=x([511,1023,2047,4095],y.t)
B.aUg=x([63,207,243,252],y.t)
B.b1L=x([8,8,4,2],y.t)
B.ayI=x([173,148,140],y.t)
B.ayM=x([176,155,140,135],y.t)
B.axv=x([180,157,141,134,130],y.t)
B.aFQ=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b1P=x([B.ayI,B.ayM,B.axv,B.aFQ],y.S)
B.b44=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b56=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b5t=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.NJ=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b6b=x([280,256,256,256,40],y.t)
B.O0=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.yn=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b6y=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.yp=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.Oc=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b70=x([B.Ff,B.wX,B.wY],C.X("D<O1>"))
B.r4=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b81=x([254,253,251,247,239,223,191,127],y.t)
B.r9=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.OB=x([A.dk6(),A.djZ(),A.dkd(),A.dkb(),A.dk8(),A.dk7(),A.dk9()],y.y)
B.OC=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.OJ=x([B.aA,B.GJ,B.ch,B.bW,B.dp,B.et,B.GN,B.i2,B.GO,B.GP,B.GK,B.GL,B.GM],C.X("D<nh>"))
B.Be=new A.l3(0,"whiteIsZero")
B.bTS=new A.l3(1,"blackIsZero")
B.bTZ=new A.l3(2,"rgb")
B.Bg=new A.l3(3,"palette")
B.bU_=new A.l3(4,"transparencyMask")
B.a5w=new A.l3(5,"cmyk")
B.bU0=new A.l3(6,"yCbCr")
B.bU1=new A.l3(7,"reserved7")
B.bU2=new A.l3(8,"cieLab")
B.bU3=new A.l3(9,"iccLab")
B.bTT=new A.l3(10,"ituLab")
B.bTU=new A.l3(11,"logL")
B.bTV=new A.l3(12,"logLuv")
B.bTW=new A.l3(13,"colorFilterArray")
B.bTX=new A.l3(14,"linearRaw")
B.bTY=new A.l3(15,"depth")
B.Bf=new A.l3(16,"unknown")
B.b8w=x([B.Be,B.bTS,B.bTZ,B.Bg,B.bU_,B.a5w,B.bU0,B.bU1,B.bU2,B.bU3,B.bTT,B.bTU,B.bTV,B.bTW,B.bTX,B.bTY,B.Bf],C.X("D<l3>"))
B.a3j=new A.a0p(0,"source")
B.a3k=new A.a0p(1,"over")
B.b9v=x([B.a3j,B.a3k],C.X("D<a0p>"))
B.bTK=new A.Kz(0,"invalid")
B.a5u=new A.Kz(1,"uint")
B.bS=new A.Kz(2,"int")
B.nO=new A.Kz(3,"float")
B.b9A=x([B.bTK,B.a5u,B.bS,B.nO],C.X("D<Kz>"))
B.b9H=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.Pe=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bah=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.aic=new A.tG(1,"rle")
B.aid=new A.tG(2,"zips")
B.aie=new A.tG(3,"zip")
B.aif=new A.tG(4,"piz")
B.aig=new A.tG(5,"pxr24")
B.aih=new A.tG(6,"b44")
B.aii=new A.tG(7,"b44a")
B.bal=x([B.Fg,B.aic,B.aid,B.aie,B.aif,B.aig,B.aih,B.aii],C.X("D<tG>"))
B.bcv=x([231,120,48,89,115,113,120,152,112],y.t)
B.azf=x([152,179,64,126,170,118,46,70,95],y.t)
B.bag=x([175,69,143,80,85,82,72,155,103],y.t)
B.aRk=x([56,58,10,171,218,189,17,13,152],y.t)
B.bbg=x([114,26,17,163,44,195,21,10,173],y.t)
B.bbL=x([121,24,80,195,26,62,44,64,85],y.t)
B.bb9=x([144,71,10,38,171,213,144,34,26],y.t)
B.bfH=x([170,46,55,19,136,160,33,206,71],y.t)
B.b6C=x([63,20,8,114,114,208,12,9,226],y.t)
B.b8p=x([81,40,11,96,182,84,29,16,36],y.t)
B.an7=x([B.bcv,B.azf,B.bag,B.aRk,B.bbg,B.bbL,B.bb9,B.bfH,B.b6C,B.b8p],y.S)
B.b5d=x([134,183,89,137,98,101,106,165,148],y.t)
B.bfc=x([72,187,100,130,157,111,32,75,80],y.t)
B.bc1=x([66,102,167,99,74,62,40,234,128],y.t)
B.aLi=x([41,53,9,178,241,141,26,8,107],y.t)
B.b82=x([74,43,26,146,73,166,49,23,157],y.t)
B.b6Y=x([65,38,105,160,51,52,31,115,128],y.t)
B.b78=x([104,79,12,27,217,255,87,17,7],y.t)
B.bad=x([87,68,71,44,114,51,15,186,23],y.t)
B.beG=x([47,41,14,110,182,183,21,17,194],y.t)
B.bd0=x([66,45,25,102,197,189,23,18,22],y.t)
B.bgu=x([B.b5d,B.bfc,B.bc1,B.aLi,B.b82,B.b6Y,B.b78,B.bad,B.beG,B.bd0],y.S)
B.bcq=x([88,88,147,150,42,46,45,196,205],y.t)
B.bbn=x([43,97,183,117,85,38,35,179,61],y.t)
B.b7p=x([39,53,200,87,26,21,43,232,171],y.t)
B.b9U=x([56,34,51,104,114,102,29,93,77],y.t)
B.bb0=x([39,28,85,171,58,165,90,98,64],y.t)
B.b6O=x([34,22,116,206,23,34,43,166,73],y.t)
B.an9=x([107,54,32,26,51,1,81,43,31],y.t)
B.bfO=x([68,25,106,22,64,171,36,225,114],y.t)
B.b5c=x([34,19,21,102,132,188,16,76,124],y.t)
B.bgR=x([62,18,78,95,85,57,50,48,51],y.t)
B.b5M=x([B.bcq,B.bbn,B.b7p,B.b9U,B.bb0,B.b6O,B.an9,B.bfO,B.b5c,B.bgR],y.S)
B.baU=x([193,101,35,159,215,111,89,46,111],y.t)
B.aZa=x([60,148,31,172,219,228,21,18,111],y.t)
B.aRu=x([112,113,77,85,179,255,38,120,114],y.t)
B.bgN=x([40,42,1,196,245,209,10,25,109],y.t)
B.b9w=x([88,43,29,140,166,213,37,43,154],y.t)
B.b6R=x([61,63,30,155,67,45,68,1,209],y.t)
B.b7G=x([100,80,8,43,154,1,51,26,71],y.t)
B.aLn=x([142,78,78,16,255,128,34,197,171],y.t)
B.bau=x([41,40,5,102,211,183,4,1,221],y.t)
B.b66=x([51,50,17,168,209,192,23,25,82],y.t)
B.b5F=x([B.baU,B.aZa,B.aRu,B.bgN,B.b9w,B.b6R,B.b7G,B.aLn,B.bau,B.b66],y.S)
B.b7g=x([138,31,36,171,27,166,38,44,229],y.t)
B.b5B=x([67,87,58,169,82,115,26,59,179],y.t)
B.bdR=x([63,59,90,180,59,166,93,73,154],y.t)
B.bgm=x([40,40,21,116,143,209,34,39,175],y.t)
B.aLv=x([47,15,16,183,34,223,49,45,183],y.t)
B.b_U=x([46,17,33,183,6,98,15,32,183],y.t)
B.biD=x([57,46,22,24,128,1,54,17,37],y.t)
B.b7M=x([65,32,73,115,28,128,23,128,205],y.t)
B.bc0=x([40,3,9,115,51,192,18,6,223],y.t)
B.b7Y=x([87,37,9,115,59,77,64,21,47],y.t)
B.bat=x([B.b7g,B.b5B,B.bdR,B.bgm,B.aLv,B.b_U,B.biD,B.b7M,B.bc0,B.b7Y],y.S)
B.bhV=x([104,55,44,218,9,54,53,130,226],y.t)
B.aTF=x([64,90,70,205,40,41,23,26,57],y.t)
B.bdQ=x([54,57,112,184,5,41,38,166,213],y.t)
B.b6Q=x([30,34,26,133,152,116,10,32,134],y.t)
B.bcK=x([39,19,53,221,26,114,32,73,255],y.t)
B.b62=x([31,9,65,234,2,15,1,118,73],y.t)
B.bar=x([75,32,12,51,192,255,160,43,51],y.t)
B.b6W=x([88,31,35,67,102,85,55,186,85],y.t)
B.b8E=x([56,21,23,111,59,205,45,37,192],y.t)
B.b8X=x([55,38,70,124,73,102,1,34,98],y.t)
B.bi9=x([B.bhV,B.aTF,B.bdQ,B.b6Q,B.bcK,B.b62,B.bar,B.b6W,B.b8E,B.b8X],y.S)
B.b8C=x([125,98,42,88,104,85,117,175,82],y.t)
B.b7_=x([95,84,53,89,128,100,113,101,45],y.t)
B.bbv=x([75,79,123,47,51,128,81,171,1],y.t)
B.aTx=x([57,17,5,71,102,57,53,41,49],y.t)
B.bdz=x([38,33,13,121,57,73,26,1,85],y.t)
B.bhB=x([41,10,67,138,77,110,90,47,114],y.t)
B.bam=x([115,21,2,10,102,255,166,23,6],y.t)
B.b5g=x([101,29,16,10,85,128,101,196,26],y.t)
B.b7B=x([57,18,10,102,102,213,34,20,43],y.t)
B.b9r=x([117,20,15,36,163,128,68,1,26],y.t)
B.bab=x([B.b8C,B.b7_,B.bbv,B.aTx,B.bdz,B.bhB,B.bam,B.b5g,B.b7B,B.b9r],y.S)
B.b7V=x([102,61,71,37,34,53,31,243,192],y.t)
B.bhq=x([69,60,71,38,73,119,28,222,37],y.t)
B.b8_=x([68,45,128,34,1,47,11,245,171],y.t)
B.avZ=x([62,17,19,70,146,85,55,62,70],y.t)
B.biv=x([37,43,37,154,100,163,85,160,1],y.t)
B.bh6=x([63,9,92,136,28,64,32,201,85],y.t)
B.bfh=x([75,15,9,9,64,255,184,119,16],y.t)
B.b5y=x([86,6,28,5,64,255,25,248,1],y.t)
B.bcU=x([56,8,17,132,137,255,55,116,128],y.t)
B.aSt=x([58,15,20,82,135,57,26,121,40],y.t)
B.bb4=x([B.b7V,B.bhq,B.b8_,B.avZ,B.biv,B.bh6,B.bfh,B.b5y,B.bcU,B.aSt],y.S)
B.bbF=x([164,50,31,137,154,133,25,35,218],y.t)
B.b5v=x([51,103,44,131,131,123,31,6,158],y.t)
B.bh1=x([86,40,64,135,148,224,45,183,128],y.t)
B.baf=x([22,26,17,131,240,154,14,1,209],y.t)
B.aZh=x([45,16,21,91,64,222,7,1,197],y.t)
B.bgn=x([56,21,39,155,60,138,23,102,213],y.t)
B.bi4=x([83,12,13,54,192,255,68,47,28],y.t)
B.bc2=x([85,26,85,85,128,128,32,146,171],y.t)
B.ba_=x([18,11,7,63,144,171,4,4,246],y.t)
B.b5N=x([35,27,10,146,174,171,12,26,128],y.t)
B.b9J=x([B.bbF,B.b5v,B.bh1,B.baf,B.aZh,B.bgn,B.bi4,B.bc2,B.ba_,B.b5N],y.S)
B.bev=x([190,80,35,99,180,80,126,54,45],y.t)
B.bfG=x([85,126,47,87,176,51,41,20,32],y.t)
B.bdK=x([101,75,128,139,118,146,116,128,85],y.t)
B.bf9=x([56,41,15,176,236,85,37,9,62],y.t)
B.aTk=x([71,30,17,119,118,255,17,18,138],y.t)
B.bb3=x([101,38,60,138,55,70,43,26,142],y.t)
B.b9P=x([146,36,19,30,171,255,97,27,20],y.t)
B.bcn=x([138,45,61,62,219,1,81,188,64],y.t)
B.bgO=x([32,41,20,117,151,142,20,21,163],y.t)
B.bfJ=x([112,19,12,61,195,128,48,4,24],y.t)
B.be0=x([B.bev,B.bfG,B.bdK,B.bf9,B.aTk,B.bb3,B.b9P,B.bcn,B.bgO,B.bfJ],y.S)
B.bas=x([B.an7,B.bgu,B.b5M,B.b5F,B.bat,B.bi9,B.bab,B.bb4,B.b9J,B.be0],y.o)
B.uj=new A.oF(0,"none")
B.iw=new A.oF(1,"palette")
B.a5t=new A.oF(2,"rgb")
B.bTB=new A.oF(3,"gray")
B.bTC=new A.oF(4,"reserved4")
B.bTD=new A.oF(5,"reserved5")
B.bTE=new A.oF(6,"reserved6")
B.bTF=new A.oF(7,"reserved7")
B.bTG=new A.oF(8,"reserved8")
B.ix=new A.oF(9,"paletteRle")
B.a5s=new A.oF(10,"rgbRle")
B.bTA=new A.oF(11,"grayRle")
B.baB=x([B.uj,B.iw,B.a5t,B.bTB,B.bTC,B.bTD,B.bTE,B.bTF,B.bTG,B.ix,B.a5s,B.bTA],C.X("D<oF>"))
B.bbu=x([A.djR(),A.djY(),A.dk_(),A.djT(),A.djW(),A.dk1(),A.djV(),A.dk0(),A.djS(),A.djU()],y.y)
B.yf=x([8,0,8,0],y.t)
B.aTA=x([5,3,5,3],y.t)
B.aLs=x([3,5,3,5],y.t)
B.Hi=x([0,8,0,8],y.t)
B.MC=x([4,4,4,4],y.t)
B.aRs=x([4,4,0,0],y.t)
B.Qa=x([B.yf,B.aTA,B.aLs,B.Hi,B.yf,B.MC,B.aRs,B.Hi],y.S)
B.Qm=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rl=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.Qp=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Qt=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rm=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.QB=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.Rb=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bK9=new A.CY(0,"none")
B.bKa=new A.CY(1,"sub")
B.bKb=new A.CY(2,"up")
B.bKc=new A.CY(3,"average")
B.bKd=new A.CY(4,"paeth")
B.Rf=x([B.bK9,B.bKa,B.bKb,B.bKc,B.bKd],C.X("D<CY>"))
B.hk=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mL=x([0,1,3,7,15,31,63,127,255],y.t)
B.yD=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eO=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kS=x([B.eO,B.eO,B.eO],y.S)
B.b9T=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bhL=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b4V=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bap=x([B.b9T,B.bhL,B.b4V],y.S)
B.b8t=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b7P=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.S5=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b5s=x([B.b8t,B.b7P,B.S5],y.S)
B.bgY=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bcM=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.RI=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bfd=x([B.bgY,B.bcM,B.RI],y.S)
B.OE=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b6q=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bbK=x([B.OE,B.b6q,B.eO],y.S)
B.y_=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bbz=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b6G=x([B.y_,B.bbz,B.RI],y.S)
B.aRf=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b8l=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rv=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9y=x([B.aRf,B.b8l,B.rv],y.S)
B.b7z=x([B.kS,B.bap,B.b5s,B.bfd,B.bbK,B.b6G,B.b9y,B.kS],y.o)
B.azc=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9M=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bdP=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bfK=x([B.azc,B.b9M,B.bdP],y.S)
B.yM=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b53=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aZi=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bcH=x([B.yM,B.b53,B.aZi],y.S)
B.b7X=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bgQ=x([B.OE,B.b7X,B.eO],y.S)
B.bfU=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bbx=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bbc=x([B.bfU,B.bbx,B.eO],y.S)
B.aVU=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aLk=x([B.y_,B.aVU,B.eO],y.S)
B.Sd=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aZg=x([B.Sd,B.S5,B.eO],y.S)
B.bcA=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.OQ=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aVR=x([B.bcA,B.OQ,B.rv],y.S)
B.aRm=x([B.bfK,B.bcH,B.bgQ,B.bbc,B.aLk,B.aZg,B.aVR,B.kS],y.o)
B.be2=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b69=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bfg=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b6D=x([B.be2,B.b69,B.bfg],y.S)
B.b6u=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bcy=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.b95=x([B.y_,B.b6u,B.bcy],y.S)
B.bes=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b6m=x([B.Sd,B.bes,B.eO],y.S)
B.bfr=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b6r=x([B.yM,B.bfr,B.rv],y.S)
B.Se=x([B.eO,B.rv,B.eO],y.S)
B.aRj=x([B.b6D,B.b95,B.b6m,B.b6r,B.Se,B.kS,B.kS,B.kS],y.o)
B.b8k=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b6Z=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b64=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.b9e=x([B.b8k,B.b6Z,B.b64],y.S)
B.aO4=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bgb=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b6F=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bga=x([B.aO4,B.bgb,B.b6F],y.S)
B.bio=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b5Z=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aVQ=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bbW=x([B.bio,B.b5Z,B.aVQ],y.S)
B.bhZ=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.baV=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bb1=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b3B=x([B.bhZ,B.baV,B.bb1],y.S)
B.b4Q=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b8B=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.beP=x([B.b4Q,B.b8B,B.yM],y.S)
B.aVJ=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bhR=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b7b=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.avY=x([B.aVJ,B.bhR,B.b7b],y.S)
B.biw=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b6p=x([B.biw,B.OQ,B.eO],y.S)
B.aVP=x([B.b9e,B.bga,B.bbW,B.b3B,B.beP,B.avY,B.b6p,B.Se],y.o)
B.bfy=x([B.b7z,B.aRm,B.aRj,B.aVP],y.M)
B.a8a=new A.mk(1,"rle8")
B.a8f=new A.mk(2,"rle4")
B.a8g=new A.mk(4,"jpeg")
B.a8h=new A.mk(5,"png")
B.a8i=new A.mk(7,"reserved7")
B.a8j=new A.mk(8,"reserved8")
B.a8k=new A.mk(9,"reserved9")
B.a8b=new A.mk(10,"reserved10")
B.a8c=new A.mk(11,"cmyk")
B.a8d=new A.mk(12,"cmykRle8")
B.a8e=new A.mk(13,"cmykRle4")
B.RJ=x([B.Cw,B.a8a,B.a8f,B.vf,B.a8g,B.a8h,B.vg,B.a8i,B.a8j,B.a8k,B.a8b,B.a8c,B.a8d,B.a8e],C.X("D<mk>"))
B.yG=x([0,128,192,224,240,248,252,254,255],y.t)
B.RZ=x([137,80,78,71,13,10,26,10],y.t)
B.yH=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bg4=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bgg=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a6i=new A.KN(0,"predictor")
B.bVT=new A.KN(1,"crossColor")
B.bVU=new A.KN(2,"subtractGreen")
B.a6j=new A.KN(3,"colorIndexing")
B.bgI=x([B.a6i,B.bVT,B.bVU,B.a6j],C.X("D<KN>"))
B.eQ=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bhl=x([A.dk2(),A.djX(),A.dkc(),A.dka(),A.dk4(),A.dk3(),A.dk5()],y.y)
B.Sp=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bhw=x([null,A.dku(),A.dkv(),A.dkt()],C.X("D<~(z,z,z,z,z,dL)?>"))
B.Sy=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.rJ=x([0,36,72,109,145,182,218,255],y.t)
B.fJ=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bhN=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jd=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bKp=new A.ui(0,"bitmap")
B.a3v=new A.ui(1,"grayscale")
B.bKq=new A.ui(2,"indexed")
B.a3w=new A.ui(3,"rgb")
B.a3x=new A.ui(4,"cmyk")
B.bKr=new A.ui(5,"multiChannel")
B.bKs=new A.ui(6,"duoTone")
B.a3y=new A.ui(7,"lab")
B.bhQ=x([B.bKp,B.a3v,B.bKq,B.a3w,B.a3x,B.bKr,B.bKs,B.a3y],C.X("D<ui>"))
B.bib=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.rN=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aFM=x([2,6,2,6],y.t)
B.aVM=x([6,2,6,2],y.t)
B.aFK=x([2,2,6,6],y.t)
B.aza=x([1,3,3,9],y.t)
B.aRp=x([4,0,12,0],y.t)
B.aLp=x([3,1,9,3],y.t)
B.b1K=x([8,8,0,0],y.t)
B.aRq=x([4,12,0,0],y.t)
B.ayE=x([16,0,0,0],y.t)
B.avr=x([12,4,0,0],y.t)
B.aVN=x([6,6,2,2],y.t)
B.aLt=x([3,9,1,3],y.t)
B.avq=x([12,0,4,0],y.t)
B.b4T=x([9,3,3,1],y.t)
B.dE=x([B.MC,B.aFM,B.yf,B.aVM,B.aFK,B.aza,B.aRp,B.aLp,B.b1K,B.aRq,B.ayE,B.avr,B.aVN,B.aLt,B.avq,B.b4T],y.S)
B.kT=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bCp={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.XR=new C.q(B.bCp,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.X("q<p,z>"))
B.z5=new C.an([34665,"exif",40965,"interop",34853,"gps"],C.X("an<z,p>"))
B.ZO=new C.an([B.eJ,1,B.fd,3,B.fe,15,B.aJ,255,B.cS,65535,B.hX,4294967295,B.iW,127,B.iX,32767,B.iY,2147483647,B.hf,1,B.hW,1,B.iV,1],C.X("an<ne,z>"))
B.no=new A.CZ(0,"invalid")
B.a3n=new A.CZ(1,"pbm")
B.a3o=new A.CZ(2,"pgm2")
B.A6=new A.CZ(3,"pgm5")
B.a3p=new A.CZ(4,"ppm3")
B.A7=new A.CZ(5,"ppm6")
B.Bd=new A.rR(0,"bilevel")
B.bTL=new A.rR(1,"gray4bit")
B.bTM=new A.rR(2,"gray")
B.bTN=new A.rR(3,"grayAlpha")
B.bTO=new A.rR(4,"palette")
B.a5v=new A.rR(5,"rgb")
B.bTP=new A.rR(6,"rgba")
B.bTQ=new A.rR(7,"yCbCrSub")
B.um=new A.rR(8,"generic")
B.bTR=new A.rR(9,"invalid")
B.nR=new A.S5(0,"undefined")
B.BJ=new A.S5(1,"lossy")
B.uu=new A.S5(2,"lossless")
B.bWy=new A.S5(3,"animated")
B.uF=new A.Su(0,"none")
B.bZ3=new A.Su(1,"partial")
B.bZ4=new A.Su(2,"full")
B.nU=new A.Su(3,"finish")})();(function staticFields(){$.vD=C.cP()
$.czb=null
$.cKk=!1
$.cKl=C.c([A.cAV(),A.dke(),A.dkj(),A.dkk(),A.dkl(),A.dkm(),A.dkn(),A.dko(),A.dkp(),A.dkq(),A.dkf(),A.dkg(),A.dkh(),A.dki(),A.cAV(),A.cAV()],C.X("D<z(qX,z,z)>"))
$.i5=null
$.cFi=C.cP()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dpI","cSx",()=>A.cyV(B.r9,B.KW,257,286,15))
x($,"dpH","cSw",()=>A.cyV(B.OC,B.r4,0,30,15))
x($,"dpG","cSv",()=>A.cyV(null,B.aFP,0,19,7))
x($,"dmf","cQz",()=>A.ak5(B.bhN))
x($,"dme","cQy",()=>A.ak5(B.b56))
x($,"dtg","cud",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.b7("ProcessingSoftware",B.ch,v),254,A.b7("SubfileType",B.dp,1),255,A.b7("OldSubfileType",B.dp,1),256,A.b7("ImageWidth",B.dp,1),257,A.b7("ImageLength",B.dp,1),258,A.b7("BitsPerSample",B.bW,1),259,A.b7("Compression",B.bW,1),262,A.b7("PhotometricInterpretation",B.bW,1),263,A.b7("Thresholding",B.bW,1),264,A.b7("CellWidth",B.bW,1),265,A.b7("CellLength",B.bW,1),266,A.b7("FillOrder",B.bW,1),269,A.b7("DocumentName",B.ch,v),270,A.b7("ImageDescription",B.ch,v),271,A.b7("Make",B.ch,v),272,A.b7("Model",B.ch,v),273,A.b7("StripOffsets",B.dp,v),274,A.b7("Orientation",B.bW,1),277,A.b7("SamplesPerPixel",B.bW,1),278,A.b7("RowsPerStrip",B.dp,1),279,A.b7("StripByteCounts",B.dp,1),280,A.b7("MinSampleValue",B.bW,1),281,A.b7("MaxSampleValue",B.bW,1),282,A.b7("XResolution",B.et,1),283,A.b7("YResolution",B.et,1),284,A.b7("PlanarConfiguration",B.bW,1),285,A.b7("PageName",B.ch,v),286,A.b7("XPosition",B.et,1),287,A.b7("YPosition",B.et,1),290,A.b7("GrayResponseUnit",B.bW,1),291,A.b7("GrayResponseCurve",B.aA,v),292,A.b7("T4Options",B.aA,v),293,A.b7("T6Options",B.aA,v),296,A.b7("ResolutionUnit",B.bW,1),297,A.b7("PageNumber",B.bW,2),300,A.b7("ColorResponseUnit",B.aA,v),301,A.b7("TransferFunction",B.bW,768),305,A.b7("Software",B.ch,v),306,A.b7("DateTime",B.ch,v),315,A.b7("Artist",B.ch,v),316,A.b7("HostComputer",B.ch,v),317,A.b7("Predictor",B.bW,1),318,A.b7("WhitePoint",B.et,2),319,A.b7("PrimaryChromaticities",B.et,6),320,A.b7("ColorMap",B.bW,v),321,A.b7("HalftoneHints",B.bW,2),322,A.b7("TileWidth",B.dp,1),323,A.b7("TileLength",B.dp,1),324,A.b7("TileOffsets",B.dp,v),325,A.b7("TileByteCounts",B.aA,v),326,A.b7("BadFaxLines",B.aA,v),327,A.b7("CleanFaxData",B.aA,v),328,A.b7("ConsecutiveBadFaxLines",B.aA,v),332,A.b7("InkSet",B.aA,v),333,A.b7("InkNames",B.aA,v),334,A.b7("NumberofInks",B.aA,v),336,A.b7("DotRange",B.aA,v),337,A.b7("TargetPrinter",B.ch,v),338,A.b7("ExtraSamples",B.aA,v),339,A.b7("SampleFormat",B.bW,1),340,A.b7("SMinSampleValue",B.aA,v),341,A.b7("SMaxSampleValue",B.aA,v),342,A.b7("TransferRange",B.aA,v),343,A.b7("ClipPath",B.aA,v),512,A.b7("JPEGProc",B.aA,v),513,A.b7("JPEGInterchangeFormat",B.aA,v),514,A.b7("JPEGInterchangeFormatLength",B.aA,v),529,A.b7("YCbCrCoefficients",B.et,3),530,A.b7("YCbCrSubSampling",B.bW,1),531,A.b7("YCbCrPositioning",B.bW,1),532,A.b7("ReferenceBlackWhite",B.et,6),700,A.b7("ApplicationNotes",B.bW,1),18246,A.b7("Rating",B.bW,1),33421,A.b7("CFARepeatPatternDim",B.aA,v),33422,A.b7("CFAPattern",B.aA,v),33423,A.b7("BatteryLevel",B.aA,v),33432,A.b7("Copyright",B.ch,v),33434,A.b7("ExposureTime",B.et,1),33437,A.b7("FNumber",B.et,v),33723,A.b7("IPTC-NAA",B.dp,1),34665,A.b7("ExifOffset",B.aA,v),34675,A.b7("InterColorProfile",B.aA,v),34850,A.b7("ExposureProgram",B.bW,1),34852,A.b7("SpectralSensitivity",B.ch,v),34853,A.b7("GPSOffset",B.aA,v),34855,A.b7(u,B.dp,1),34856,A.b7("OECF",B.aA,v),34864,A.b7("SensitivityType",B.bW,1),34866,A.b7("RecommendedExposureIndex",B.dp,1),34867,A.b7(u,B.dp,1),36864,A.b7("ExifVersion",B.i2,v),36867,A.b7("DateTimeOriginal",B.ch,v),36868,A.b7("DateTimeDigitized",B.ch,v),36880,A.b7("OffsetTime",B.ch,v),36881,A.b7("OffsetTimeOriginal",B.ch,v),36882,A.b7("OffsetTimeDigitized",B.ch,v),37121,A.b7("ComponentsConfiguration",B.i2,v),37122,A.b7("CompressedBitsPerPixel",B.aA,v),37377,A.b7("ShutterSpeedValue",B.aA,v),37378,A.b7("ApertureValue",B.aA,v),37379,A.b7("BrightnessValue",B.aA,v),37380,A.b7("ExposureBiasValue",B.aA,v),37381,A.b7("MaxApertureValue",B.aA,v),37382,A.b7("SubjectDistance",B.aA,v),37383,A.b7("MeteringMode",B.aA,v),37384,A.b7("LightSource",B.aA,v),37385,A.b7("Flash",B.aA,v),37386,A.b7("FocalLength",B.aA,v),37396,A.b7("SubjectArea",B.aA,v),37500,A.b7("MakerNote",B.i2,v),37510,A.b7("UserComment",B.i2,v),37520,A.b7("SubSecTime",B.aA,v),37521,A.b7("SubSecTimeOriginal",B.aA,v),37522,A.b7("SubSecTimeDigitized",B.aA,v),40091,A.b7("XPTitle",B.aA,v),40092,A.b7("XPComment",B.aA,v),40093,A.b7("XPAuthor",B.aA,v),40094,A.b7("XPKeywords",B.aA,v),40095,A.b7("XPSubject",B.aA,v),40960,A.b7("FlashPixVersion",B.aA,v),40961,A.b7("ColorSpace",B.bW,1),40962,A.b7("ExifImageWidth",B.bW,1),40963,A.b7("ExifImageLength",B.bW,1),40964,A.b7("RelatedSoundFile",B.aA,v),40965,A.b7("InteroperabilityOffset",B.aA,v),41483,A.b7("FlashEnergy",B.aA,v),41484,A.b7("SpatialFrequencyResponse",B.aA,v),41486,A.b7("FocalPlaneXResolution",B.aA,v),41487,A.b7("FocalPlaneYResolution",B.aA,v),41488,A.b7("FocalPlaneResolutionUnit",B.aA,v),41492,A.b7("SubjectLocation",B.aA,v),41493,A.b7("ExposureIndex",B.aA,v),41495,A.b7("SensingMethod",B.aA,v),41728,A.b7("FileSource",B.aA,v),41729,A.b7("SceneType",B.aA,v),41730,A.b7("CVAPattern",B.aA,v),41985,A.b7("CustomRendered",B.aA,v),41986,A.b7("ExposureMode",B.aA,v),41987,A.b7("WhiteBalance",B.aA,v),41988,A.b7("DigitalZoomRatio",B.aA,v),41989,A.b7("FocalLengthIn35mmFilm",B.aA,v),41990,A.b7("SceneCaptureType",B.aA,v),41991,A.b7("GainControl",B.aA,v),41992,A.b7("Contrast",B.aA,v),41993,A.b7("Saturation",B.aA,v),41994,A.b7("Sharpness",B.aA,v),41995,A.b7("DeviceSettingDescription",B.aA,v),41996,A.b7("SubjectDistanceRange",B.aA,v),42016,A.b7("ImageUniqueID",B.aA,v),42032,A.b7("CameraOwnerName",B.ch,v),42033,A.b7("BodySerialNumber",B.ch,v),42034,A.b7("LensSpecification",B.aA,v),42035,A.b7("LensMake",B.ch,v),42036,A.b7("LensModel",B.ch,v),42037,A.b7("LensSerialNumber",B.ch,v),42240,A.b7("Gamma",B.et,1),50341,A.b7("PrintIM",B.aA,v),59932,A.b7("Padding",B.aA,v),59933,A.b7("OffsetSchema",B.aA,v),65e3,A.b7("OwnerName",B.ch,v),65001,A.b7("SerialNumber",B.ch,v)],y.p,C.X("ai5"))})
w($,"doU","aMP",()=>C.Iq(511))
w($,"doV","ctY",()=>C.Iq(511))
w($,"doX","ctZ",()=>A.cHr(2041))
w($,"doY","cu_",()=>A.cHr(225))
w($,"doW","q4",()=>C.Iq(766))
x($,"dny","cRh",()=>A.cG7(0,0,0))
x($,"dqb","oZ",()=>C.Iq(1))
x($,"dqc","q6",()=>A.d0e(D.U.gan($.oZ()),0,null))
x($,"dq4","oY",()=>A.d20(1))
x($,"dq5","q5",()=>J.cUZ(D.dv.gan($.oY()),0,null))
x($,"dq6","i2",()=>C.d23(1))
x($,"dq8","lO",()=>J.cun(D.cs.gan($.i2()),0,null))
x($,"dq7","EU",()=>A.cZR(D.cs.gan($.i2())))
x($,"dq1","aMR",()=>C.cwP(1))
x($,"dq2","cu2",()=>A.cK1(D.dc.gan($.aMR()),0))
x($,"dq_","cBw",()=>C.b8E(1))
x($,"dq0","cSN",()=>A.cK1(D.hn.gan($.cBw()),0))
x($,"dq9","cBx",()=>A.d6y(1))
x($,"dqa","cSP",()=>{var v=$.cBx()
return A.cZS(v.gan(v))})})()};
(a=>{a["43Rv2gT4VjbTEr3OWrGxglon+xU="]=a.current})($__dart_deferred_initializers__);