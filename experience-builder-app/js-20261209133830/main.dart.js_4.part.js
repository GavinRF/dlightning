((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
alt(d){var x=new A.b3m()
x.aGv(d)
return x},
b3m:function b3m(){this.a=$
this.b=0
this.c=2147483647},
brC:function brC(){},
cnp:function cnp(){},
brD:function brD(){},
cnq:function cnq(){},
d07(d,e,f,g){var x=A.cAQ(),w=A.cAQ(),v=A.cAQ(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aW6(d,f,x,w,v,u,t,s)
x.aMy(e,g)
x.aMx(B.oe)
return x},
cGr(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cAQ(){return new A.bPH()},
dbt(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dbu(r,s)
v&2&&C.I(d)
d[t]=r}},
dbu(d,e){var x,w=0
do{x=A.qk(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qk(w,1)},
cNH(d){return d<256?B.OS[d]:B.OS[256+A.qk(d,7)]},
cB6(d,e,f,g,h){return new A.chQ(d,e,f,g,h)},
qk(d,e){if(d>=0)return D.i.n7(d,e)
else return D.i.n7(d,e)+D.i.ej(2,(~e>>>0)+65536&65535)},
Tj:function Tj(d,e){this.a=d
this.b=e},
aW6:function aW6(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ao=_.ab=_.a3=_.D=_.bB=_.bO=_.y2=_.y1=_.xr=$},
tu:function tu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bPH:function bPH(){this.c=this.b=this.a=$},
chQ:function chQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b4u:function b4u(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
brB:function brB(){},
ayC:function ayC(){},
afb:function afb(d,e){this.a=d
this.b=e},
am8(d,e,f,g){var x,w,v=new A.b4A(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cG(d))
x=J.dV(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b4A:function b4A(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b4B:function b4B(){},
cz3(d,e){var x=e==null?32768:e
return new A.aq2(new Uint8Array(x),d)},
aq2:function aq2(d,e){this.b=0
this.c=d
this.a=e},
bcj:function bcj(){},
aTk:function aTk(d,e){this.a=d
this.b=e},
iA:function iA(d){this.a=-1
this.b=d},
NO:function NO(d){this.a=d},
NP:function NP(d){this.a=d},
NQ:function NQ(d){this.a=d},
NR:function NR(d){this.a=d},
NS:function NS(d){this.a=d},
NT:function NT(d){this.a=d},
NV:function NV(d,e){this.a=d
this.b=e},
NW:function NW(d){this.a=d},
NX:function NX(d,e){this.a=d
this.b=e},
NY:function NY(d){this.a=d},
NZ:function NZ(d,e){this.a=d
this.b=e},
d__(d,e,f,g){var x=new A.Gq(new Uint8Array(4))
x.aGl(d,e,f,g)
return x},
yH:function yH(d){this.a=d},
ag1:function ag1(d){this.a=d},
Gq:function Gq(d){this.a=d},
aOP(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0_.h(0,f)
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
case 1:return D.i.Y(C.cf(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cf(d),6)
case 2:return D.i.Y(C.cf(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.cf(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cf(d),14)
case 2:return D.i.Y(C.cf(d),12)
case 3:return D.i.Y(C.cf(d),8)
case 4:return d
case 5:return C.cf(d)<<8>>>0
case 6:return D.i.Y(C.cf(d),9)
case 7:return D.i.Y(C.cf(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cf(d),30)
case 2:return D.i.Y(C.cf(d),28)
case 3:return D.i.Y(C.cf(d),24)
case 4:return D.i.Y(C.cf(d),16)
case 5:return d
case 6:return D.i.Y(C.cf(d),25)
case 7:return D.i.Y(C.cf(d),17)
case 8:return D.i.Y(C.cf(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cf(d),5)
case 2:return d<=0?0:D.i.Y(C.cf(d),3)
case 3:return d<=0?0:C.cf(d)<<1>>>0
case 4:return d<=0?0:C.cf(d)*516
case 5:return d<=0?0:C.cf(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cf(d),15)
case 2:return d<=0?0:D.i.Y(C.cf(d),11)
case 3:return d<=0?0:D.i.Y(C.cf(d),7)
case 4:return d<=0?0:C.cf(d)<<1>>>0
case 5:return d<=0?0:C.cf(d)*131076
case 6:return D.i.Y(C.cf(d),8)
case 7:return d
case 8:return C.cf(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cf(d),29)
case 2:return d<=0?0:D.i.Y(C.cf(d),27)
case 3:return d<=0?0:D.i.Y(C.cf(d),23)
case 4:return d<=0?0:D.i.Y(C.cf(d),16)
case 5:return d<=0?0:C.cf(d)<<1>>>0
case 6:return D.i.Y(C.cf(d),24)
case 7:return D.i.Y(C.cf(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.H(D.k.au(d,0,1)*3)
case 2:return D.k.H(D.k.au(d,0,1)*15)
case 3:return D.k.H(D.k.au(d,0,1)*255)
case 4:return D.k.H(D.k.au(d,0,1)*65535)
case 5:return D.k.H(D.k.au(d,0,1)*4294967295)
case 6:return D.k.H(d<0?D.k.au(d,-1,1)*128:D.k.au(d,-1,1)*127)
case 7:return D.k.H(d<0?D.k.au(d,-1,1)*32768:D.k.au(d,-1,1)*32767)
case 8:return D.k.H(d<0?D.k.au(d,-1,1)*2147483648:D.k.au(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nv:function nv(d,e){this.a=d
this.b=e},
aeU:function aeU(d,e){this.a=d
this.b=e},
Yu(d){var x=new A.OO(C.O(y.N,y.P))
x.aGw(d)
return x},
cxW(d){var x=new A.OO(C.O(y.N,y.P))
x.mY(0,d)
return x},
OO:function OO(d){this.a=d},
aCn:function aCn(d,e){this.a=d
this.b=e},
b8(d,e,f){return new A.ajq(d,e)},
ajq:function ajq(d,e){this.a=d
this.b=e},
uf:function uf(d){this.a=d},
b3C:function b3C(d){this.a=d},
cIg(d){var x=new A.qM(C.O(y.p,y.r),new A.uf(C.O(y.N,y.P)))
x.baC(d)
return x},
qM:function qM(d,e){this.a=d
this.b=e},
b3D:function b3D(d){this.a=d},
b3E:function b3E(d){this.a=d},
cIn(d,e){var x=new A.I6(new Uint16Array(e))
x.aGB(d,e)
return x},
cIi(d,e){var x=new A.wH(new Uint32Array(e))
x.aGy(d,e)
return x},
cIj(d,e){var x,w=J.ht(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Ra(d.ac(),d.ac())
return new A.I2(w)},
cIm(d,e){var x=new A.I5(new Int16Array(e))
x.aGA(d,e)
return x},
cIk(d,e){var x=new A.I3(new Int32Array(e))
x.aGz(d,e)
return x},
cIl(d,e){var x,w,v,u,t=J.ht(e,y.i)
for(x=0;x<e;++x){w=d.ac()
v=$.ih()
v.$flags&2&&C.I(v)
v[0]=w
w=$.m3()
u=w[0]
v[0]=d.ac()
t[x]=new A.Ra(u,w[0])}return new A.I4(t)},
cIo(d,e){var x=new A.Pj(new Float32Array(e))
x.aGC(d,e)
return x},
cIh(d,e){var x=new A.Pi(new Float64Array(e))
x.aGx(d,e)
return x},
ny:function ny(d,e){this.a=d
this.b=e},
kH:function kH(){},
zi:function zi(d){this.a=d},
I1:function I1(d){this.a=d},
I6:function I6(d){this.a=d},
wH:function wH(d){this.a=d},
I2:function I2(d){this.a=d},
CE:function CE(d){this.a=d},
I5:function I5(d){this.a=d},
I3:function I3(d){this.a=d},
I4:function I4(d){this.a=d},
Pj:function Pj(d){this.a=d},
Pi:function Pi(d){this.a=d},
Pk:function Pk(d){this.a=d},
cFo(d){var x,w,v=new A.aS4()
if(!A.cx3(d))C.aG(A.cq("Not a bitmap file."))
d.d+=2
x=d.ac()
w=$.ih()
w.$flags&2&&C.I(w)
w[0]=x
x=$.m3()
d.d+=4
w[0]=d.ac()
v.b=x[0]
return v},
cx3(d){if(d.c-d.d<2)return!1
return A.cE(d,null,0).ar()===19778},
cZ3(d,e){var x,w,v,u,t=e==null?A.cFo(d):e,s=d.d,r=d.ac(),q=d.ac(),p=$.ih()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m3()
x=q[0]
p[0]=d.ac()
q=q[0]
w=d.ar()
v=d.ar()
u=B.SU[d.ac()]
d.ac()
p[0]=d.ac()
p[0]=d.ac()
p=d.ac()
d.ac()
s=new A.G2(t,x,q,r,w,v,u,p,s)
s.a7G(d,e)
return s},
mD:function mD(d,e){this.a=d
this.b=e},
aS4:function aS4(){this.b=$},
G2:function G2(d,e,f,g,h,i,j,k,l){var _=this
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
WB:function WB(d){this.a=$
this.b=null
this.c=d},
aS3:function aS3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWg:function aWg(d){this.a=$
this.b=null
this.c=d},
aVP:function aVP(){},
aVT:function aVT(){},
ajy:function ajy(d){this.c=d},
amb:function amb(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
OS:function OS(d,e){this.a=d
this.b=e},
Ha:function Ha(d,e){this.a=d
this.b=e},
ajz:function ajz(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cH7(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b4G(f,e)
case 2:return new A.amd(f,g==null?1:g,e)
case 3:return new A.amd(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b4E(f,x,e)
w.aGH(e,f,x)
return w
case 5:return new A.b4F(f,g==null?16:g,e)
case 6:return new A.amb(f,g==null?32:g,!1,e)
case 7:return new A.amb(f,g==null?32:g,!0,e)
default:throw C.t(A.cq("Invalid compression type: "+d.j(0)))}},
u4:function u4(d,e){this.a=d
this.b=e},
aZu:function aZu(){},
b4D:function b4D(){},
d1m(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cq("Incomplete huffman data"))
return}x=d.d
w=d.ac()
v=d.ac()
d.d+=4
u=d.ac()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cq("Invalid huffman table size"))
d.d+=4
s=C.cb(65537,0,!1,y.p)
r=J.kh(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ajA()
A.d1n(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cq("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d1j(s,w,v,r)
A.d1l(s,r,d,u,v,g,f)},
d1l(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b4(g+7,8)
for(x=0;f.d<n;){A.cxY(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n7(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cxZ(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cq(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cxY(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n7(o[0],w)&D.i.ej(1,s)-1)>>>0){o[1]=w
r=A.cxZ(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cq(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eA(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cxZ(v.b,h,o,f,j,x,i)}else throw C.t(A.cq(p))}if(x!==i)throw C.t(A.cq("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cxZ(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cxY(f,g)
x=f[1]-8
f[1]=x
w=D.i.n7(f[0],x)&255
if(i+w>j)throw C.t(A.cq(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cq(s))
i=t}return i},
d1j(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.il(u,t)!==0)throw C.t(A.cq(n))
if(t>14){s=g[D.i.fU(u,t-14)]
if(s.a!==0)throw C.t(A.cq(n))
v=++s.b
r=s.c
if(r!=null){v=C.cb(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eA(u,v)
for(p=D.i.eA(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cq(n))
s.a=t
s.b=e}}}},
d1n(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cq(s))
w=A.cH8(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cq(s))
v=A.cH8(8,p,d)+6
if(f+v>x)throw C.t(A.cq(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cq(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d1k(h)},
d1k(d){var x,w,v,u,t,s=C.cb(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cxY(d,e){d[0]=((d[0]<<8|e.cu())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cH8(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n7(e[0],x)&D.i.ej(1,d)-1)>>>0},
ajA:function ajA(){this.b=this.a=0
this.c=null},
d1o(d){var x=new A.ajB(C.b([],y.m))
x.a7I(d)
return x},
d1p(d){var x=A.df(d,!1,null,0)
if(x.ac()!==20000630)return!1
if(x.cu()!==2)return!1
if((x.qg()&4294967289)>>>0!==0)return!1
return!0},
ajB:function ajB(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cIG(d,e,f){var x=new A.amc(d,C.b([],y.Q),C.O(y.N,y.n),B.Gs,e)
x.aGq(d,e,f)
return x},
YA:function YA(){},
aZw:function aZw(d,e){this.a=d
this.b=e},
amc:function amc(d,e,f,g,h){var _=this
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
b4E:function b4E(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aGD:function aGD(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b4F:function b4F(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b4G:function b4G(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
amd:function amd(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aZv:function aZv(){this.a=null},
cHS(d){var x=new Uint8Array(d*3)
return new A.Zm(A.d2i(d),d,null,new A.uE(x,d,3))},
d2h(d){return new A.Zm(d.a,d.b,d.c,A.cK6(d.d))},
d2i(d){var x
for(x=1;x<=8;++x)if(D.i.ej(1,x)>=d)return x
return 0},
Zm:function Zm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Zn:function Zn(){},
ame:function ame(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
akM:function akM(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b1T:function b1T(){var _=this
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
cIc(d){var x,w,v,u
if(d.ar()!==0)return null
x=d.ar()
if(x>=3)return null
if(B.ap0[x]===B.H9)return null
w=d.ar()
v=J.ht(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.ar()
d.ar()
v[u]=new A.alL(d.ac(),d.ac())}return new A.b3y(w,v)},
Pg:function Pg(d,e){this.a=d
this.b=e},
b3y:function b3y(d,e){this.d=d
this.e=e},
alL:function alL(d,e){this.d=d
this.e=e},
b3x:function b3x(d,e,f,g,h,i,j,k,l){var _=this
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
alK:function alK(){this.b=this.a=null},
ag7:function ag7(d,e,f){this.e=d
this.f=e
this.r=f},
HN:function HN(){},
HO:function HO(d){this.a=d},
ZG:function ZG(d){this.a=d},
b50:function b50(){this.d=null},
D_:function D_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b53(){var x=C.cb(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.wT(0,v)
v=J.wT(0,v)
return new A.b52(new A.OO(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b52:function b52(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b54:function b54(d,e){this.a=d
this.b=e},
TO:function TO(d){this.a=d
this.b=0},
amo:function amo(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b56:function b56(){this.b=this.a=0},
b57:function b57(){this.r=this.f=$},
amp:function amp(d,e,f,g,h,i,j,k){var _=this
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
a1q:function a1q(d,e){this.a=d
this.b=e},
a1s:function a1s(){},
amf:function amf(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cyC(){var x=y.N
return new A.b4H(C.O(x,x),C.b([],y.d),C.b([],y.t))},
Dv:function Dv(d,e){this.a=d
this.b=e},
bem:function bem(){},
b4H:function b4H(d,e,f){var _=this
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
a1r:function a1r(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
Dw:function Dw(d,e){this.a=d
this.b=e},
JV:function JV(d){this.b=this.a=0
this.e=d},
ben:function ben(d){this.b=this.a=null
this.c=d},
beo:function beo(){},
aro:function aro(){this.a=null},
arp:function arp(){this.a=null},
xl:function xl(){},
arr:function arr(){this.a=null},
ars:function ars(){this.a=null},
arv:function arv(){this.a=null},
arw:function arw(){this.a=null},
a1E:function a1E(d){this.b=d},
aru:function aru(){this.c=null},
bf4:function bf4(){var _=this
_.w=_.r=_.f=_.e=$},
R1:function R1(d){this.a=d
this.c=null},
czr(d){var x=new A.bf6(C.O(y.p,y.a2))
x.aGX(d)
return x},
czv(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.H(D.k.au((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bf7(d,e){if(e===0)return 0
return D.i.H(D.i.au(D.k.H(255*(1-(1-d/255)/(e/255))),0,255))},
bf9(d,e){return D.i.H(D.i.au(d+e-255,0,255))},
czx(d,e){return D.i.H(D.i.au(255-(255-e)*(255-d),0,255))},
bf8(d,e){if(e===255)return 255
return D.k.H(D.k.au(d/255/(1-e/255)*255,0,255))},
czy(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
czt(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
czz(d,e){if(e<128)return A.bf7(d,2*e)
else return A.bf8(d,2*(e-128))},
czu(d,e){var x
if(e<128)return A.bf9(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
czw(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
czs(d,e){return D.k.af(e+d-2*e*d/255)},
pX(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cKN(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a5)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.iq(b2,b2,B.aJ,0,B.bS,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cq("PSD: unsupported bit depth: "+C.D(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gaa(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gR(x)
n+=t
switch(b4){case B.a4Z:j.saA(0,A.pX(r.c,n,t))
j.saM(A.pX(q.c,n,t))
j.saN(0,A.pX(p.c,n,t))
j.saL(0,v?A.pX(o.c,n,t):255)
if(j.gaL(j)!==0){j.saA(0,(j.gaA(j)+j.gaL(j)-255)*255/j.gaL(j))
j.saM((j.gaM()+j.gaL(j)-255)*255/j.gaL(j))
j.saN(0,(j.gaN(j)+j.gaL(j)-255)*255/j.gaL(j))}break
case B.a50:i=A.pX(r.c,n,t)
h=A.pX(q.c,n,t)
g=A.pX(p.c,n,t)
f=v?A.pX(o.c,n,t):255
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
a7=[D.k.H(D.k.au(a4*255,0,255)),D.k.H(D.k.au(a5*255,0,255)),D.k.H(D.k.au(a6*255,0,255))]
j.saA(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
case B.a4Y:a8=A.pX(r.c,n,t)
f=k?A.pX(o.c,n,t):255
j.saA(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saL(0,f)
break
case B.a5_:a9=A.pX(r.c,n,t)
b0=A.pX(q.c,n,t)
e=A.pX(p.c,n,t)
b1=A.pX(b3.h(0,l?-1:3).c,n,t)
f=m?A.pX(o.c,n,t):255
a7=A.cQh(255-a9,255-b0,255-e,255-b1)
j.saA(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
default:throw C.t(A.cq("Unhandled color mode: "+C.D(b4)))}}return s},
uM:function uM(d,e){this.a=d
this.b=e},
bf6:function bf6(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
arq:function arq(){},
art:function art(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d6G(d,e){var x,w
switch(d){case"lsct":x=new A.aru()
w=e.c-e.d
e.ac()
if(w>=12){if(e.iK(4)!=="8BIM")C.aG(A.cq("Invalid key in layer additional data"))
x.c=e.iK(4)}if(w>=16)e.ac()
return x
default:return new A.a1E(e)}},
R2:function R2(){},
bf5:function bf5(){this.a=null},
a1G:function a1G(){},
uN:function uN(d,e,f){this.a=d
this.b=e
this.c=f},
lM:function lM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1F:function a1F(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
R3:function R3(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
arx:function arx(){this.y=this.b=this.a=0},
A0(d,e){return(B.rK[d>>>8]<<17|B.rK[e>>>8]<<16|B.rK[d&255]<<1|B.rK[e&255])>>>0},
t1:function t1(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bfb:function bfb(){this.b=this.a=null},
avo:function avo(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oU:function oU(d,e){this.a=d
this.b=e},
bod:function bod(){this.a=null
this.b=$},
bop:function bop(d){this.a=d
this.c=this.b=0},
avr:function avr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cA9(d,e,f){var x=new A.bor(e,d),w=y.s
x.e=C.cb(e,null,!1,w)
x.f=C.cb(e,null,!1,w)
return x},
bor:function bor(d,e){var _=this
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
avs:function avs(d,e,f,g){var _=this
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
lc:function lc(d,e){this.a=d
this.b=e},
ti:function ti(d,e){this.a=d
this.b=e},
bos:function bos(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cJj(){return new A.b6M(new Uint8Array(4096))},
b6M:function b6M(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
boq:function boq(){this.b=this.a=null
this.c=$},
cAr(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.cb(8,null,!1,y.ak),s=C.cb(4,null,!1,y.Z)
return new A.bpH(d,e,new A.bpN(),new A.bpR(),new A.bpJ(x,w),new A.bpT(v,u),t,s,new Uint8Array(4))},
cN_(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bpH:function bpH(d,e,f,g,h,i,j,k,l){var _=this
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
_.a3=_.D=$
_.ab=null
_.ao=$},
bpU:function bpU(){},
cMX(d){var x=new A.a4Z(d)
x.b=254
x.c=0
x.d=-8
return x},
a4Z:function a4Z(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fa(d,e,f){return D.i.kf(D.i.Y(d+2*e+f+2,2),32)},
d9U(d){var x,w=C.b([A.fa(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.fa(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.fa(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.fa(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xE(x*32,4,w)},
d9M(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cE(d,null,0),r=s.KJ(),q=A.fa(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KJ()
r=A.fa(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.KJ()
q=A.fa(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KJ()
r=A.fa(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d9K(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.vI(v,u,u+4,x)}},
cAs(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qq()[v+J.K(d.a,d.d+(-32+u))]
J.cp(d.a,d.d+(x+u),t)}x+=32}},
d9S(d){A.cAs(d,4)},
d9T(d){A.cAs(d,8)},
d9R(d){A.cAs(d,16)},
d9Q(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.fa(v,u,t))
x=A.fa(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.fa(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.fa(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.fa(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.fa(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.fa(o,p,q))},
d9P(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.fa(w,v,u))
x=A.fa(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.fa(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.fa(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.fa(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.fa(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.fa(q,p,p))},
d9W(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.kf(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.kf(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.kf(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.kf(D.i.Y(r+q+1,1),32))
d.m(0,96,A.fa(v,w,x))
d.m(0,64,A.fa(w,x,u))
p=A.fa(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.fa(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.fa(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.fa(s,r,q))},
d9V(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,D.i.kf(D.i.Y(w+v+1,1),32))
x=D.i.kf(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.kf(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.kf(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.fa(w,v,u))
x=A.fa(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.fa(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.fa(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.fa(s,r,q))
d.m(0,99,A.fa(r,q,p))},
d9N(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.kf(D.i.Y(w+v+1,1),32))
x=D.i.kf(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.kf(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.fa(w,v,u))
x=A.fa(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.fa(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d9L(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.kf(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.kf(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.kf(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.kf(D.i.Y(u+v+1,1),32))
d.m(0,3,A.fa(s,r,q))
d.m(0,2,A.fa(t,s,r))
p=A.fa(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.fa(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.fa(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.fa(u,v,w))},
da6(d){var x
for(x=0;x<16;++x)d.q9(x*32,16,d,-32)},
da4(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vI(u,t,t+16,v)
x+=32}},
bpL(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.vI(w,v,v+16,d)}},
d9X(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bpL(D.i.Y(x,5),d)},
d9Z(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bpL(D.i.Y(x,4),d)},
d9Y(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bpL(D.i.Y(x,4),d)},
da_(d){A.bpL(128,d)},
da7(d){var x
for(x=0;x<8;++x)d.q9(x*32,8,d,-32)},
da5(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vI(u,t,t+8,v)
x+=32}},
bpM(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.vI(w,v,v+8,d)}},
da0(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bpM(D.i.Y(x,4),d)},
da1(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bpM(D.i.Y(x,3),d)},
da2(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bpM(D.i.Y(x,3),d)},
da3(d){A.bpM(128,d)},
Eu(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bpK(d,e,f,g,h){A.Eu(d,0,0,e,f+g)
A.Eu(d,0,1,e,f+h)
A.Eu(d,0,2,e,f-h)
A.Eu(d,0,3,e,f-g)},
d9O(){var x,w,v,u
if(!$.cMY){for(x=-255;x<=255;++x){w=$.aPE()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cw7()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cw8()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cw9()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qq()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cMY=!0}},
bpI:function bpI(){},
d9J(){var x,w=J.kh(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a4Y(w)},
dam(){var x,w,v,u,t=new Uint8Array(3),s=J.kh(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kh(8,x)
for(u=0;u<8;++u)v[u]=A.d9J()
s[w]=v}D.T.iu(t,0,3,255)
return new A.bpS(t,s)},
bpN:function bpN(){this.d=$},
bpR:function bpR(){},
bpT:function bpT(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a4Y:function a4Y(d){this.a=d},
bpS:function bpS(d,e){this.a=d
this.b=e},
bpJ:function bpJ(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
LC:function LC(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
aw4:function aw4(){this.b=this.a=0},
aw6:function aw6(d,e,f){this.a=d
this.b=e
this.c=f},
aw5:function aw5(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
aw7:function aw7(d,e,f){this.a=d
this.b=e
this.c=f},
cAt(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.aw2(d,u)
u=t.d=J.dV(D.cu.gal(u),0,null)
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
return new A.a5_(t,e,w,v)},
Ev(d,e){return D.i.Y(d+D.i.ej(1,e)-1,e)},
a5_:function a5_(d,e,f,g){var _=this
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
amg:function amg(d,e,f,g){var _=this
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
aw2:function aw2(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bpO:function bpO(d,e){this.a=d
this.b=e},
bpP(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
AC(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
LE(d){if(d<0)return 0
if(d>255)return 255
return d},
bpQ(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
da8(d,e,f){return 4278190080},
da9(d,e,f){return e},
dae(d,e,f){return d[f]},
daf(d,e,f){return d[f+1]},
dag(d,e,f){return d[f-1]},
dah(d,e,f){var x=d[f]
return A.AC(A.AC(e,d[f+1]),x)},
dai(d,e,f){return A.AC(e,d[f-1])},
daj(d,e,f){return A.AC(e,d[f])},
dak(d,e,f){return A.AC(d[f-1],d[f])},
dal(d,e,f){return A.AC(d[f],d[f+1])},
daa(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.AC(A.AC(e,x),A.AC(w,v))},
dab(d,e,f){var x=d[f],w=d[f-1]
return A.bpQ(x>>>24,e>>>24,w>>>24)+A.bpQ(x>>>16&255,e>>>16&255,w>>>16&255)+A.bpQ(x>>>8&255,e>>>8&255,w>>>8&255)+A.bpQ(x&255,e&255,w&255)<=0?x:e},
dac(d,e,f){var x=d[f],w=d[f-1]
return(A.LE((e>>>24)+(x>>>24)-(w>>>24))<<24|A.LE((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.LE((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.LE((e&255)+(x&255)-(w&255)))>>>0},
dad(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.AC(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.LE(u+D.i.b4(u-(t>>>24),2))<<24|A.LE(x+D.i.b4(x-(t>>>16&255),2))<<16|A.LE(w+D.i.b4(w-(t>>>8&255),2))<<8|A.LE(v+D.i.b4(v-(t&255),2)))>>>0},
LD:function LD(d,e){this.a=d
this.b=e},
aw3:function aw3(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bqC:function bqC(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a58:function a58(){},
amh:function amh(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cI8(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.alu(x,w,new Int16Array(128))
x.a_x(0)
return x},
d2t(){var x,w=J.kh(5,y.x)
for(x=0;x<5;++x)w[x]=A.cI8()
return new A.Zu(w)},
alu:function alu(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Zu:function Zu(d){this.a=d},
SP:function SP(d,e){this.a=d
this.b=e},
awp:function awp(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
ami:function ami(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
awo:function awo(){this.b=this.a=null},
cIb(d){return new A.ZI(d.a,d.b,D.T.jr(d.c,0))},
b3w:function b3w(d,e){this.a=d
this.b=e},
ZI:function ZI(d,e,f){this.a=d
this.b=e
this.c=f},
iq(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nz(null,null,null,d,k,h,g,0)
x.gja().push(x)
x.adA(o,i,e,f,j,l,m,n,p)
return x},
Pm(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Yu(t)
x=d.c
x=x==null?u:A.cIb(x)
w=d.w
v=d.r
t=new A.nz(u,x,t,u,v,w,d.y,d.z)
t.aGF(d,e,f,g)
return t},
CF(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pK(0,f)
x=d.e
x=x==null?t:A.Yu(x)
w=d.c
w=w==null?t:A.cIb(w)
v=d.w
u=d.r
s=new A.nz(s,w,x,t,u,v,d.y,d.z)
s.aGD(d,e,f)
return s},
akC:function akC(d,e){this.a=d
this.b=e},
nz:function nz(d,e,f,g,h,i,j,k){var _=this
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
b4k:function b4k(d,e){this.a=d
this.b=e},
b4j:function b4j(){},
mI:function mI(){},
d31(d,e,f){return new A.Pp(new Uint16Array(d*e*f),d,e,f)},
Pp:function Pp(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d32(d,e,f){return new A.Pq(new Float32Array(d*e*f),d,e,f)},
Pq:function Pq(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZO:function ZO(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZP:function ZP(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZQ:function ZQ(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZR:function ZR(d,e,f,g){var _=this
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
d33(d,e,f){return new A.Pu(new Uint32Array(d*e*f),d,e,f)},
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
cIq(d,e,f){return new A.Pw(new Uint8Array(d*e*f),null,d,e,f)},
Pw:function Pw(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
amj:function amj(d,e){this.a=d
this.b=e},
bcT:function bcT(){},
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
aqk:function aqk(d,e,f){this.c=d
this.a=e
this.b=f},
aql:function aql(d,e,f){this.c=d
this.a=e
this.b=f},
aqn:function aqn(d,e,f){this.c=d
this.a=e
this.b=f},
a0X:function a0X(d,e,f){this.c=d
this.a=e
this.b=f},
cK6(d){return new A.uE(new Uint8Array(C.cG(d.c)),d.a,d.b)},
uE:function uE(d,e,f){this.c=d
this.a=e
this.b=f},
czb(d){return new A.JE(-1,0,-d.c,d)},
JE:function JE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czc(d){return new A.JF(-1,0,-d.c,d)},
JF:function JF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czd(d){return new A.JG(-1,0,-d.c,d)},
JG:function JG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cze(d){return new A.JH(-1,0,-d.c,d)},
JH:function JH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czf(d){return new A.JI(-1,0,-d.c,d)},
JI:function JI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czg(d){return new A.JJ(-1,0,-d.c,d)},
JJ:function JJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uJ(d,e,f,g,h){d.fZ(0,e-1,f)
return new A.be_(d,e,e+g-1,f+h-1)},
be_:function be_(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a1m(d){return new A.JK(-1,0,0,-1,0,d)},
JK:function JK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
czh(d){return new A.JL(-1,0,-d.c,d)},
JL:function JL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1n(d){return new A.JM(-1,0,0,-2,0,d)},
JM:function JM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
czi(d){return new A.JN(-1,0,-d.c,d)},
JN:function JN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1o(d){return new A.JO(-1,0,0,-(d.c<<2>>>0),d)},
JO:function JO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
be0(d){return new A.JP(-1,0,-d.c,d)},
JP:function JP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fd:function fd(){},
djB(d,e){switch(e.a){case 0:A.aP2(d)
break
case 1:A.djE(d)
break
case 2:A.djC(d)
break}return d},
djE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gja().length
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
if((t==null?i:t.geJ())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dX(m,n,i)
if(l==null)l=new A.fd()
t=u.a
k=t==null?i:t.dX(m,o,i)
if(k==null)k=new A.fd()
j=l.ge5(l)
l.se5(0,k.ge5(k))
k.se5(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dX(m,n,i)
if(l==null)l=new A.fd()
t=u.a
k=t==null?i:t.dX(m,o,i)
if(k==null)k=new A.fd()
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
aP2(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gja().length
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
if((t==null?h:t.geJ())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dX(l,n,h)
if(k==null)k=new A.fd()
t=u.a
j=t==null?h:t.dX(m,n,h)
if(j==null)j=new A.fd()
i=k.ge5(k)
k.se5(0,j.ge5(j))
j.se5(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dX(l,n,h)
if(k==null)k=new A.fd()
t=u.a
j=t==null?h:t.dX(m,n,h)
if(j==null)j=new A.fd()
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
djC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gja().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b4(q,2)
if((s?g:t.geJ())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dX(k,m,g)
if(j==null)j=new A.fd()
t=u.a
i=t==null?g:t.dX(l,o,g)
if(i==null)i=new A.fd()
h=j.ge5(j)
j.se5(0,i.ge5(i))
i.se5(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dX(k,m,g)
if(j==null)j=new A.fd()
t=u.a
i=t==null?g:t.dX(l,o,g)
if(i==null)i=new A.fd()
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
b0a:function b0a(d,e){this.a=d
this.b=e},
cq(d){return new A.ZS(d)},
ZS:function ZS(d){this.a=d},
df(d,e,f,g){var x=J.ar(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mM(d,g,Math.min(w,x),g,e)},
cE(d,e,f){var x=d.a,w=d.d,v=J.bY(x),u=e==null?d.c:d.d+f+e
return new A.mM(x,d.b,Math.min(v,u),w+f,d.e)},
mM:function mM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
r2(d,e){return new A.aq1(d,new Uint8Array(e))},
aq1:function aq1(d,e){this.a=0
this.b=d
this.c=e},
Ra:function Ra(d,e){this.a=d
this.b=e},
cJM(d){return new Int8Array(d)},
d52(d){return new Uint16Array(d)},
d9A(d){throw C.t(C.bt("Uint64List not supported on the web."))},
d3f(d,e,f){return J.cwy(d,e,f)},
cMG(d,e){return J.pf(d,e,null)},
d1S(d){return J.cwv(d,0,null)},
d1T(d){return d.a_S(0,0,null)},
djO(d){var x,w,v,u,t=d.gA(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
yk(d,e){var x,w,v=J.ar(d),u=v.gA(d)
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
cC5(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbZ(0)
if(k==null)k=e.gbx(0)
if(h==null)h=d.gbZ(0)<e.gbZ(0)?d.gbZ(0):e.gbZ(0)
if(g==null)g=d.gbx(0)<e.gbx(0)?d.gbx(0):e.gbx(0)
x=f===B.vJ
if(!x&&d.goZ())d=d.a0C(d.go8())
w=k/g
v=l/h
u=y.p
t=J.kh(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.H(s*w)
r=J.kh(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.H(q*v)
if(x)A.de1(e,d,i,j,h,g,r,t,null,B.Ev)
else A.ddv(e,d,i,j,h,g,r,t,f,!1,null,B.Ev)
return d},
de1(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fd()
e.u8(f+u,v,x)}},
ddv(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fd()
A.djd(e,f+u,v,x,null,l,!1,n,o)}},
djd(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.apt(a6,a7))return a5
if(b0===B.vJ||a5.goZ())if(a5.apt(a6,a7)){a5.n5(a6,a7).hJ(0,a8)
return a5}x=a8.ghU()
w=a8.ghI()
v=a8.ghR()
u=a8.gA(a8)<4?1:a8.gi_()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n5(a6,a7)
r=s.ghU()
q=s.ghI()
p=s.ghR()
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
s.shU(x*t+r*o*a4)
s.shI(w*t+q*o*a4)
s.shR(v*t+p*o*a4)
s.si_(t+o*a4)
return a5},
dju(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaL(0)===0)return d
x=D.k.au(Math.min(g,h),0,d.gbZ(0)-1)
w=D.k.au(Math.min(i,j),0,d.gbx(0)-1)
v=D.k.au(Math.max(g,h),0,d.gbZ(0)-1)-x+1
u=D.k.au(Math.max(i,j),0,d.gbx(0)-1)-w+1
if(e)t=f.gaL(0)===255
else t=!0
if(t){s=d.a.oe(0,x,w,v,u)
for(t=s.a;s.v();)t.hJ(0,f)}else{r=f.gaL(0)/255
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
d1q(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.YB(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.YB(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.YB(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.YB(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.YC(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.YC(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.YC(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.YC(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.YB(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.YC(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.YB(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.YC(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
YB(d,e,f){var x,w,v,u,t=$.pd()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qr()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
YC(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cQT(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b53().asU(d))return new A.PT()
x=new A.a1r(A.cyC())
if(x.Eg(d))return x
w=new A.b1T()
w.f=A.df(d,!1,n,0)
w.a=new A.akM(C.b([],y.b))
if(w.abU())return w
v=new A.awo()
if(v.Eg(d))return v
u=new A.boq()
if(u.Z3(A.df(d,!1,n,0))!=null)return u
if(A.czr(d).c===943870035)return new A.bf5()
if(A.d1p(d))return new A.aZv()
if(A.cx3(A.df(d,!1,n,0)))return new A.WB(!1)
t=new A.bod()
s=A.df(d,!1,n,0)
r=t.a=new A.avo(B.uI)
r.mY(0,s)
if(r.apV())return t
q=new A.alK()
r=A.df(d,!1,n,0)
q.a=r
r=A.cIc(r)
q.b=r
if(r!=null)return q
p=new A.bfb()
if(p.ki(d)!=null)return p
o=new A.ben(C.b([],y.T))
if(o.Eg(d))return o
return n},
aOV(d){var x=A.cQT(d)
return x==null?null:x.lu(0,d,null)},
dm5(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cBo==null){x=$.cBo=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cBo,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
djS(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aJ(0,274)){x=d8.h(0,d7).gh5(0)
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
r=A.iq(d6,d6,B.aJ,0,B.bS,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Yu(d8)
r.gtq().h(0,d7).sh5(0,d6)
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
e=n[D.i.il(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.il(d,m)]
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
b1=D.i.il(g,l)
b2=D.i.il(g,a8)
b3=D.i.il(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.il(d,m)
b7=D.i.il(d,a7)
b8=D.i.il(d,a9)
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
if(x==null)throw C.t(A.cq("Unsupported color mode (4 components)"))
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
b1=D.i.il(g,l)
b2=D.i.il(g,a8)
b3=D.i.il(g,b0)
c8=D.i.il(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.il(d,m)
b7=D.i.il(d,a7)
b8=D.i.il(d,a9)
d1=D.i.il(d,c6)
if(x){d2=e[b6]
d3=b4[b7]
a1=b5[b8]
d4=c9[d1]}else{a1=e[b6]
b9=b4[b7]
c0=b5[b8]
d4=c9[d1]
d0=c0-128
d2=255-D.i.au(D.k.H(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.H(D.k.au(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.au(D.k.H(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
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
default:throw C.t(A.cq("Unsupported color mode"))}return r},
daG(d,e,f,g,h,i){A.daD(i,d,e,f,g,h,!0,i)},
daH(d,e,f,g,h,i){A.daE(i,d,e,f,g,h,!0,i)},
daF(d,e,f,g,h,i){A.daC(i,d,e,f,g,h,!0,i)},
SO(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cp(f.a,f.d+x,w+v)}},
daD(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.df(d,!1,v,u),r=A.df(d,!1,v,u),q=A.cE(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.SO(A.cE(s,v,1),q,A.cE(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.SO(s,A.cE(q,v,x),r,1,!0)
A.SO(A.cE(s,v,1),q,A.cE(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
daE(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.df(d,!1,x,w),t=A.df(k,!1,x,w),s=A.cE(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.SO(A.cE(u,x,1),s,A.cE(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.SO(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
daC(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.df(d,!1,s,r),o=A.df(k,!1,s,r),n=A.cE(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.SO(A.cE(p,s,1),n,A.cE(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.SO(p,A.cE(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cp(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dhx(d){var x="ifd0",w=A.CF(d,!1,!1)
if(!d.gtq().h(0,x).a.aJ(0,274)||d.gtq().h(0,x).gh5(0)===1)return w
w.e=A.Yu(d.gtq())
w.gtq().h(0,x).sh5(0,null)
switch(d.gtq().h(0,x).gh5(0)){case 2:return A.aP2(w)
case 3:return A.djB(w,B.aku)
case 4:return A.aP2(A.MG(w,180))
case 5:return A.aP2(A.MG(w,90))
case 6:return A.MG(w,90)
case 7:return A.aP2(A.MG(w,-90))
case 8:return A.MG(w,-90)}return w},
cQp(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goZ()
if(d.gtq().h(0,"ifd0").a.aJ(0,274)&&d.gtq().h(0,"ifd0").gh5(0)!==1)d=A.dhx(d)
x=D.k.af(e*(d.gbx(0)/d.gbZ(0)))
if(e<=0)e=D.k.af(x*(d.gbZ(0)/d.gbx(0)))
w=x
if(e===d.gbZ(0)&&x===d.gbx(0))return A.CF(d,!1,!1)
v=new Int32Array(e)
u=d.gbZ(0)/e
for(t=0;t<e;++t)v[t]=D.k.H(t*u)
s=d.gja().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.Pm(n,x,!0,e)
l=q==null
if(!l)q.mE(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geJ())!=null)for(h=0;h<w;++h){g=D.k.H(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.n5(l,g)
l=D.k.H(l.ge5(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lN(t,h,l)}}else for(h=0;h<w;++h){g=D.k.H(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dX(l,g,f)
m.u8(t,h,l==null?new A.fd():l)}}}q.toString
return q},
MG(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goZ()
if(D.i.ah(a6,90)===0)switch(D.i.b4(a6,90)){case 1:return A.dgv(a7)
case 2:return A.dgt(a7)
case 3:return A.dgu(a7)
default:return A.CF(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gbZ(0)
t=a7.gbZ(0)
s=a7.gbx(0)
r=a7.gbx(0)
q=0.5*a7.gbZ(0)
p=0.5*a7.gbx(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gja().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.CL()
if(h==null){g=D.k.H(s)
h=A.Pm(a7,D.k.H(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gaa(t);t.v();){f=t.gR(t)
e=f.gie(f)
d=f.giy(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.u8(e,d,i.axH(a1,a2,B.anY))}}l.toString
return l},
dgv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gja(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a5)(x),++u){t=x[u]
s=v==null
r=s?k:v.CL()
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
r.u8(l,m,s==null?new A.fd():s);++l}++m}}v.toString
return v},
dgt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gja(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a5)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.CL()
if(n==null)n=A.CF(t,!0,!0)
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
n.u8(l,m,r==null?new A.fd():r);++l}++m}}v.toString
return v},
dgu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gja(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a5)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.CL()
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
q.u8(l,m,p==null?new A.fd():p);++l}++m}}v.toString
return v},
dhX(a8,a9,b0,b1,b2){var x,w=a8.gie(a8)-a9,v=a8.giy(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gie(a8)+1-a9,s=a8.giy(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gie(a8)+1-a9,p=a8.giy(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gie(a8)-a9,m=a8.giy(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gie(a8)+0.5-a9,j=a8.giy(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gie(a8)+0.5-a9,g=a8.giy(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gie(a8)-a9,d=a8.giy(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gie(a8)+1-a9,a2=a8.giy(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gie(a8)+0.5-a9,a5=a8.giy(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cqu(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dn3(d){$.cDL().m(0,0,d)
return $.cVM()[0]},
cSp(d,e,f,g){return(D.i.au(d,0,255)|D.i.au(e,0,255)<<8|D.i.au(f,0,255)<<16|D.i.au(g,0,255)<<24)>>>0},
vy(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdv(),q=d.geJ(),p=q==null?null:q.gdv()
if(p==null)p=d.gdv()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gjd():d.h(0,0)
e.m(0,0,A.aOP(C.li(d.h(0,0))?D.k.eE(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aOP(d.h(0,v),p,r))
else if(x===2){u=A.aOP(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aOP(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aOP(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
ql(d,e,f,g,h){var x,w,v=d.geJ(),u=v==null?null:v.gdv()
if(u==null)u=d.gdv()
v=h==null
x=v?null:h.gdv()
f=x==null?f:x
if(f==null)f=d.gdv()
x=v?null:h.gA(h)
g=x==null?g:x
if(g==null)g=d.gA(d)
if(e==null)e=0
if(f===u&&g===d.gA(d)){if(v)return d.eb(0)
h.hJ(0,d)
return h}switch(f.a){case 3:if(v)w=new A.yH(new Uint8Array(g))
else w=h
return A.vy(d,w,e)
case 0:return A.vy(d,v?new A.NV(g,0):h,e)
case 1:return A.vy(d,v?new A.NX(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.NZ(g,new Uint8Array(v))}else w=h
return A.vy(d,w,e)
case 4:if(v)w=new A.NW(new Uint16Array(g))
else w=h
return A.vy(d,w,e)
case 5:if(v)w=new A.NY(new Uint32Array(g))
else w=h
return A.vy(d,w,e)
case 6:if(v)w=new A.NT(new Int8Array(g))
else w=h
return A.vy(d,w,e)
case 7:if(v)w=new A.NR(new Int16Array(g))
else w=h
return A.vy(d,w,e)
case 8:if(v)w=new A.NS(new Int32Array(g))
else w=h
return A.vy(d,w,e)
case 9:if(v)w=new A.NO(new Uint16Array(g))
else w=h
return A.vy(d,w,e)
case 10:if(v)w=new A.NP(new Float32Array(g))
else w=h
return A.vy(d,w,e)
case 11:if(v)w=new A.NQ(new Float64Array(g))
else w=h
return A.vy(d,w,e)}},
k8(d){return 0.299*d.gaA(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cQh(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hr(d){var x,w,v,u=$.cDK()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cVK()[0]
if(d===0)return x>>>16
if($.io==null)A.jg()
w=$.cHz.dk()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d1Q(x)},
d1Q(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n7(t+(D.i.eA(1,x-1)-1)+(D.i.fU(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
jg(){var x,w,v,u,t=$.io
if(t!=null)return t
x=new Uint32Array(65536)
$.io=J.cwv(D.cu.gal(x),0,null)
t=new Uint16Array(512)
$.cHz.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d1R(w)
t=$.io
t.toString
return t},
d1R(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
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
B=c[84]
A.b3m.prototype={
aGv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
for(x=0;x<k;++x){w=d[x]
if(w>l.b)l.b=w
if(w<l.c)l.c=w}w=l.b
v=D.i.eA(1,w)
u=new Uint32Array(v)
l.a=u
for(t=1,s=0,r=2;t<=w;){for(q=t<<16,x=0;x<k;++x)if(d[x]===t){for(p=s,o=0,n=0;n<t;++n){o=(o<<1|p&1)>>>0
p=p>>>1}for(m=(q|x)>>>0,n=o;n<v;n+=r)u[n]=m;++s}++t
s=s<<1>>>0
r=r<<1>>>0}}}
A.brC.prototype={}
A.cnp.prototype={
bcU(d,e,f,g){var x,w,v,u,t,s=null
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
return!1}if(s!=null)e.ll(s)
x=new A.aq2(new Uint8Array(32768),B.lR)
new A.b4u(d,x).aVK()
s=J.dV(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ac()}if(s!=null)e.ll(s)
return!0}}
A.brD.prototype={}
A.cnq.prototype={
anE(d,e){var x=A.cz3(B.k6,32768)
this.anG(A.am8(d,B.lR,null,null),x,e,!1,null)
return x.U6()},
anG(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k6
x=(D.i.au(15,0,15)-8<<4|8)>>>0
e.bb(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bb(u)
t=d.c
s=A.djO(d)
d.c=t
u=f==null?6:f
A.d07(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k6){e.bb(r)
e.bb(q)
e.bb(p)
e.bb(u)}else{e.bb(u)
e.bb(p)
e.bb(q)
e.bb(r)}}}
A.Tj.prototype={
M(){return"_DeflateFlushMode."+this.b}}
A.aW6.prototype={
aMy(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aPm(d)
if(x==null)return!1
$.wi.b=x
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
t.bO=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cVu()
u=t.R8
u.a=w
u.c=$.cVt()
u=t.RG
u.a=v
u.c=$.cVs()
t.am=t.ao=0
t.ab=8
t.adI()
t.ay=2*t.Q
D.dx.iu(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aMx(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Wy()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.va&&t.c!==666
else s=w}else s=w
if(s){switch($.wi.dk().e){case 0:v=t.aMB(d)
break
case 1:v=t.aMz(d)
break
case 2:v=t.aMA(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c3D){t.kD(2,3)
t.Cu(256,B.ry)
t.al1()
s=t.ab
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kD(2,3)
t.Cu(256,B.ry)
t.al1()}t.ab=7}else{t.aiE(0,0,!1)
if(d===B.c3E){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Wy()}}if(d!==B.oe)return 0
return 1},
adI(){var x=this,w=x.p1
w===$&&C.a()
D.dx.iu(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dx.iu(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dx.iu(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a3=x.bB=x.D=0},
YN(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cGr(d,v[t+1],v[t],r))++t
if(A.cGr(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
agI(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aIF(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.agI(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.agI(x,u)
v.RG.VN(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.ze[w]*2+1]!==0)break}u=v.bB
u===$&&C.a()
v.bB=u+(3*(w+1)+5+5+4)
return w},
b3I(d,e,f){var x,w,v,u=this
u.kD(d-257,5)
x=e-1
u.kD(x,5)
u.kD(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kD(v[B.ze[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.ahg(v,d-1)
v=u.p2
v===$&&C.a()
u.ahg(v,x)},
ahg(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
b0N(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dY(x,w,w+f,d,e)
v.x=v.x+f},
pq(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
Cu(d,e){var x=d*2
this.kD(e[x]&65535,e[x+1]&65535)},
kD(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.eA(d,v)&65535)>>>0
w.pq(v)
w.pq(A.qk(v,8))
w.ao=A.qk(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.eA(d,v)&65535)>>>0
w.am=v+e}},
HF(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bO
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qk(d,8)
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
r[x]=w+1}else{r=s.a3
r===$&&C.a()
s.a3=r+1
r=s.p1
r===$&&C.a()
x=(B.Pl[e]+256+1)*2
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
u+=w[t*2]*(5+B.rt[t])}u=A.qk(u,3)
w=s.a3
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a9L(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.Cu(u,d)
else{t=B.Pl[u]
r.Cu(t+256+1,d)
s=B.M4[t]
if(s!==0)r.kD(u-B.aHG[t],s);--v
t=A.cNH(v)
r.Cu(t,e)
s=B.rt[t]
if(s!==0)r.kD(v-B.b61[t],s)}}while(x<r.y2)}r.Cu(256,d)
r.ab=d[513]},
ayI(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qk(u,2)?0:1},
al1(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pq(w)
x.pq(A.qk(w,8))
x.am=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pq(w)
x.ao=A.qk(x.ao,8)
x.am=x.am-8}},
a8w(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pq(w)
x.pq(A.qk(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pq(w)}x.am=x.ao=0},
wn(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.ayI()
s.p4.VN(s)
s.R8.VN(s)
v=s.aIF()
w=s.bB
w===$&&C.a()
u=A.qk(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.qk(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.aiE(x,r,d)
else if(t===u){s.kD(2+(d?1:0),3)
s.a9L(B.ry,B.PL)}else{s.kD(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b3I(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a9L(x,r)}s.adI()
if(d)s.a8w()
s.fr=s.id
s.Wy()},
aMB(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.va;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.WY()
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
s.wn(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wn(!1)}r=d===B.oe
s.wn(r)
return r?3:1},
aiE(d,e,f){var x,w=this
w.kD(f?1:0,3)
w.a8w()
w.ab=8
w.pq(e)
w.pq(A.qk(e,8))
x=(~e>>>0)+65536&65535
w.pq(x)
w.pq(A.qk(x,8))
x=w.ax
x===$&&C.a()
w.b0N(x,d,e)},
WY(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.b1e(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&C.a()
o=D.i.eA(p,o)
v=w[v+1]
w=n.dx
w===$&&C.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aMz(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.va,w=$.wi.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.WY()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&C.a()
t=m.dy
t===$&&C.a()
t=D.i.eA(u,t)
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
if(u!==2)m.fx=m.aek(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.HF(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wi.b
if(s===$.wi)C.aG(C.amC(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&C.a()
r=m.dy
r===$&&C.a()
r=D.i.eA(s,r)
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
r=D.i.eA(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.HF(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wn(!1)}x=d===B.oe
m.wn(x)
return x?3:1},
aMA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.va,w=$.wi.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.WY()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&C.a()
t=l.dy
t===$&&C.a()
t=D.i.eA(u,t)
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
if(v!==0){s=$.wi.b
if(s===$.wi)C.aG(C.amC(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.aek(v)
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
r=D.i.eA(s,r)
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
if(n)l.wn(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.HF(0,u[t-1]&255))l.wn(!1)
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
l.wn(x)
return x?3:1},
aek(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wi.dk().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wi.dk().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wi.dk().a)i=i>>>2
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
b1e(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iJ(f)
u=v.gA(0)
if(u===0)return 0
t=v.h8()
s=t.length
if(u>s)u=s
D.T.ho(d,e,e+u,t)
r.e+=u
r.d=A.yk(t,r.d)
return u},
Wy(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.at5(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aPm(d){switch(d){case 0:return new A.tu(0,0,0,0,0)
case 1:return new A.tu(4,4,8,4,1)
case 2:return new A.tu(4,5,16,8,1)
case 3:return new A.tu(4,6,32,32,1)
case 4:return new A.tu(4,4,16,16,2)
case 5:return new A.tu(8,16,32,32,2)
case 6:return new A.tu(8,16,128,128,2)
case 7:return new A.tu(8,32,128,256,2)
case 8:return new A.tu(32,128,258,1024,2)
case 9:return new A.tu(32,258,258,4096,2)}return null}}
A.tu.prototype={}
A.bPH.prototype={
aP5(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
VN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=D.i.b4(n,2);q>=1;--q)d.YN(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.YN(g,1)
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
d.YN(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aP5(d)
A.dbt(g,p,d.rx)}}
A.chQ.prototype={}
A.b4u.prototype={
grY(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aVK(){var x,w,v=this
v.e=v.d=0
if(v.grY()==null)return
while(!0){x=v.grY()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b_l())return}},
b_l(){var x,w,v,u=this,t=u.grY()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pr(3)
switch(D.i.Y(v,1)){case 0:if(u.b_E()===-1)return!1
break
case 1:if(u.aak($.cTw(),$.cTv())===-1)return!1
break
case 2:if(u.b_r()===-1)return!1
break
default:return!1}return(v&1)===0},
pr(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grY()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grY()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eA(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ej(1,d)
t.d=D.i.il(w,d)
t.e=x-d
return(w&u-1)>>>0},
Z1(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grY()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grY()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eA(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eA(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.il(v,s)
r.e=w-s
return t&65535},
b_E(){var x,w,v=this
v.e=v.d=0
x=v.pr(16)
w=v.pr(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grY().gA(0))return-1
v.c.boq(v.grY().iJ(x))
return 0},
b_r(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pr(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pr(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pr(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pr(3)
if(t===-1)return-1
v[B.ze[u]]=t}s=A.alt(v)
r=m+x
q=new Uint8Array(r)
p=J.dV(D.T.gal(q),0,m)
o=J.dV(D.T.gal(q),m,x)
if(n.aLO(r,s,q)===-1)return-1
return n.aak(A.alt(p),A.alt(o))},
aak(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.Z1(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bb(w&255)
continue}v=w-257
u=B.bi6[v]+p.pr(B.bke[v])
t=p.Z1(e)
if(t<0||t>29)return-1
s=B.bii[t]+p.pr(B.rt[t])
for(r=-s;u>s;){x.ll(x.iA(r))
u-=s}if(u===s)x.ll(x.iA(r))
else x.ll(x.a6z(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grY()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.au(r,0,q)}return 0},
aLO(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.Z1(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pr(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pr(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pr(7)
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
A.brB.prototype={
zR(d){var x=A.cz3(B.lR,32768)
B.add.bcU(A.am8(d,B.k6,null,null),x,!1,!1)
return x.U6()}}
A.ayC.prototype={
anB(d,e,f){var x=A.cz3(B.k6,32768)
B.w9.anG(A.am8(d,B.lR,null,null),x,e,!1,null)
return x.U6()},
qX(d){return this.anB(d,null,15)}}
A.afb.prototype={
M(){return"ByteOrder."+this.b}}
A.b4A.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aAq(d,e){var x=this.b
if(x==null)return A.am8(C.b([],y.t),B.lR,null,null)
return A.am8(x,this.a,d,e)},
cu(){var x=this.b
x.toString
return x[this.c++]},
h8(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gA(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dV(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b4B.prototype={
ac(){var x=this,w=x.cu(),v=x.cu(),u=x.cu(),t=x.cu()
if(x.a===B.k6)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iJ(d){var x=this,w=x.aAq(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.aq2.prototype={
U6(){return J.dV(D.T.gal(this.c),this.c.byteOffset,this.b)},
bb(d){var x,w,v=this
if(v.b===v.c.length)v.aZL()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
at5(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Yu(w-u)
D.T.ho(v,x,w,d)
t.b+=e},
ll(d){return this.at5(d,null)},
boq(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Yu(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dY(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a6z(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dV(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iA(d){return this.a6z(d,null)},
Yu(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.ho(u,0,v,w)
this.c=u},
aZL(){return this.Yu(null)},
gA(d){return this.b}}
A.bcj.prototype={}
A.aTk.prototype={
M(){return"Channel."+this.b}}
A.iA.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gR(d){return this.b.h(0,this.a)}}
A.NO.prototype={
eb(d){return new A.NO(new Uint16Array(C.cG(this.a)))},
gdv(){return B.hf},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hr(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){return this.gaA(0)},
gaA(d){var x,w=this.a
if(!D.dx.gae(w)){w=w[0]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
gaL(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dx.gae(v)){w=A.hr(w)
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
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NP.prototype={
eb(d){return new A.NP(new Float32Array(C.cG(this.a)))},
gdv(){return B.hV},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge5(d){var x=this.a
return!D.hn.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hn.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hn.gae(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NQ.prototype={
eb(d){return new A.NQ(new Float64Array(C.cG(this.a)))},
gdv(){return B.iZ},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge5(d){var x=this.a
return!D.ho.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ho.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ho.gae(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NR.prototype={
eb(d){return new A.NR(new Int16Array(C.cG(this.a)))},
gdv(){return B.j0},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jv.gae(v)){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NS.prototype={
eb(d){return new A.NS(new Int32Array(C.cG(this.a)))},
gdv(){return B.j1},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.df.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.df.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.df.gae(v)){C.cf(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NT.prototype={
eb(d){return new A.NT(new Int8Array(C.cG(this.a)))},
gdv(){return B.j_},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.jw.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jw.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jw.gae(v)){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NV.prototype={
eb(d){var x=this.b
x===$&&C.a()
return new A.NV(this.a,x)},
gdv(){return B.eO},
geJ(){return null},
BM(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fU(x,7-d)&1}else x=0
return x},
Gb(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eA(1,d))>>>0:(x&~(D.i.eA(1,d)&255))>>>0},
h(d,e){return this.BM(e)},
m(d,e,f){return this.Gb(e,f)},
ge5(d){return this.BM(0)},
gaA(d){return this.BM(0)},
gaM(){return this.BM(1)},
gaN(d){return this.BM(2)},
gaL(d){return this.BM(3)},
gjd(){return A.k8(this)},
hJ(d,e){this.hK(e.gaA(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.Gb(0,d)
x.Gb(1,e)
x.Gb(2,f)
x.Gb(3,g)},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1,
gA(d){return this.a}}
A.NW.prototype={
eb(d){return new A.NW(new Uint16Array(C.cG(this.a)))},
gdv(){return B.cT},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.dx.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.dx.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dx.gae(v)){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NX.prototype={
eb(d){var x=this.b
x===$&&C.a()
return new A.NX(this.a,x)},
gdv(){return B.fd},
geJ(){return null},
BN(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fU(x,6-(d<<1>>>0))&3}else x=0
return x},
Gc(d,e){var x,w,v
if(d>=this.a)return
x=B.aWd[d]
w=D.k.H(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eA(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.BN(e)},
m(d,e,f){return this.Gc(e,f)},
ge5(d){return this.BN(0)},
gaA(d){return this.BN(0)},
gaM(){return this.BN(1)},
gaN(d){return this.BN(2)},
gaL(d){return this.BN(3)},
gjd(){return A.k8(this)},
hJ(d,e){this.hK(e.gaA(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.Gc(0,d)
x.Gc(1,e)
x.Gc(2,f)
x.Gc(3,g)},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1,
gA(d){return this.a}}
A.NY.prototype={
eb(d){return new A.NY(new Uint32Array(C.cG(this.a)))},
gdv(){return B.hW},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.cu.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.cu.gae(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjd(){return A.k8(this)},
hJ(d,e){var x,w=e.gaA(e),v=this.a
if(!D.cu.gae(v)){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.NZ.prototype={
eb(d){return new A.NZ(this.a,new Uint8Array(C.cG(this.b)))},
gdv(){return B.fe},
geJ(){return null},
C1(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fU(x[0],4-(d<<2>>>0))&15:D.i.fU(x[1],4-((d&1)<<2))&15}return x},
Hx(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.au(D.k.H(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.C1(e)},
m(d,e,f){return this.Hx(e,f)},
ge5(d){return this.C1(0)},
gaA(d){return this.C1(0)},
gaM(){return this.C1(1)},
gaN(d){return this.C1(2)},
gaL(d){return this.C1(3)},
gjd(){return A.k8(this)},
hJ(d,e){this.hK(e.gaA(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.Hx(0,d)
x.Hx(1,e)
x.Hx(2,f)
x.Hx(3,g)},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1,
gA(d){return this.a}}
A.yH.prototype={
aGl(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
eb(d){return new A.yH(new Uint8Array(C.cG(this.a)))},
gdv(){return B.aJ},
gA(d){return this.a.length},
geJ(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){var x=this.a
return!D.T.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.T.gae(x)?x[0]:0},
saA(d,e){var x,w=this.a
if(!D.T.gae(w)){x=D.k.H(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaM(){var x=this.a
return x.length>1?x[1]:0},
saM(d){var x,w=this.a
if(w.length>1){x=D.k.H(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
saN(d,e){var x,w=this.a
if(w.length>2){x=D.k.H(e)
w.$flags&2&&C.I(w)
w[2]=x}},
gaL(d){var x=this.a
return x.length>3?x[3]:255},
saL(d,e){var x,w=this.a
if(w.length>3){x=D.k.H(e)
w.$flags&2&&C.I(w)
w[3]=x}},
ghU(){var x=this.a
return(!D.T.gae(x)?x[0]:0)/255},
ghI(){return this.gaM()/255},
ghR(){return this.gaN(0)/255},
gi_(){return this.gaL(0)/255},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
gaa(d){return new A.iA(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a1(this,C.G(this).i("C.E"))
x=x===C.be(w)}return x},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
$iej:1}
A.ag1.prototype={}
A.Gq.prototype={}
A.nv.prototype={
M(){return"Format."+this.b}}
A.aeU.prototype={
M(){return"BlendMode."+this.b}}
A.OO.prototype={
Lf(d){var x=$.cwm()
if(!x.aJ(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dj(x,x.r,x.e,C.G(x).i("dj<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dj(q,q.r,q.e,C.G(q).i("dj<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Lf(o)+"\n"):r+("\t"+j.Lf(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.dj(q,q.r,q.e,C.G(q).i("dj<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aJ(0,m))q.m(0,m,new A.qM(C.O(v,u),new A.uf(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dj(m,m.r,m.e,C.G(m).i("dj<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Lf(k)+"\n"):r+("\t"+j.Lf(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jl(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kg(19789)
a4.kg(42)
a4.ix(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qM(C.O(y.p,y.r),new A.uf(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.G(x),s=new C.dj(x,x.r,x.e,t.i("dj<1>")),r=y.r,q=y.P,p=8;s.v();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aJ(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.wH(m))}else n.a.S(0,34665)
if(o.aJ(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.wH(m))}else n.a.S(0,40965)
if(o.aJ(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.wH(m))}else n.a.S(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d1(n,n.r,n.e,C.G(n).i("d1<2>"));n.v();){m=n.d
l=B.ji[m.gfk(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.dj(o,o.r,o.e,C.G(o).i("dj<1>"));n.v();){m=n.d
if(!o.aJ(0,m))o.m(0,m,new A.qM(C.O(v,r),new A.uf(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d1(k,k.r,k.e,C.G(k).i("d1<2>"));m.v();){k=m.d
l=B.ji[k.gfk(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ca<1>"),o=i-1,t=t.i("cC<2>"),h=0;h<i;++h){g=new C.ca(x,s).dH(0,h)
f=new C.cC(x,t).dH(0,h)
n=f.b.a
if(n.aJ(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.u6(k)}if(n.aJ(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.u6(k)}if(n.aJ(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.u6(k)}m=u.h(0,g)
m.toString
d.aki(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ix(0)
else{m=u.h(0,new C.ca(x,s).dH(0,h+1))
m.toString
a4.ix(m)}d.akj(a4,f)
for(m=new C.dj(n,n.r,n.e,C.G(n).i("dj<1>"));m.v();){k=m.d
if(!n.aJ(0,k))n.m(0,k,new A.qM(C.O(v,r),new A.uf(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.aki(a4,e,k+2+12*e.a.a)
d.akj(a4,e)}}a4.b=a2},
aki(d,e,f){var x,w,v,u,t,s,r=e.a
d.kg(r.a)
for(r=new C.dj(r,r.r,r.e,C.G(r).i("dj<1>"));r.v();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfk(w)===B.i0?B.ds:w.gfk(w)
t=v&&w.gfk(w)===B.i0?1:w.gA(w)
d.kg(x)
d.kg(u.a)
d.ix(t)
s=B.ji[w.gfk(w).a]*w.gA(w)
if(s<=4){w.jl(0,d)
for(;s<4;){d.bb(0);++s}}else{d.ix(f)
f+=s}}return f},
akj(d,e){var x,w
for(x=e.a,x=new C.d1(x,x.r,x.e,C.G(x).i("d1<2>"));x.v();){w=x.d
if(B.ji[w.gfk(w).a]*w.gA(w)>4)w.jl(0,d)}},
mY(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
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
l=new A.qM(C.O(s,r),new A.uf(C.O(q,p)))
k=a5.ar()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.afY(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a5)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ac()
if(e===v)break}for(u=new C.d1(u,u.r,u.e,C.G(u).i("d1<2>"));u.v();){o=u.d
for(m=J.bb(B.zH.gev(B.zH)),f=o.a,d=o.b.a;m.v();){a0=m.gR(m)
if(f.aJ(0,a0)){a5.d=x+o.h(0,a0).H(0)
l=new A.qM(C.O(s,r),new A.uf(C.O(q,p)))
k=a5.ar()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.afY(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a5)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zH.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
afY(d,e){var x,w,v,u,t=d.ar(),s=d.ar(),r=d.ac(),q=new A.aCn(t,null)
if(s>13)return q
x=B.PS[s]
w=r*B.ji[s]
v=d.d
if((w>4?d.d=d.ac()+e:v)+w>d.c)return q
u=d.iJ(w)
switch(x.a){case 0:break
case 6:q.b=new A.CE(new Int8Array(C.cG(J.cwy(D.T.gal(u.h8()),0,r))))
break
case 1:q.b=new A.zi(new Uint8Array(C.cG(u.iJ(r).h8())))
break
case 7:q.b=new A.Pk(new Uint8Array(C.cG(u.iJ(r).h8())))
break
case 2:q.b=new A.I1(r===0?"":u.iK(r-1))
break
case 3:q.b=A.cIn(u,r)
break
case 4:q.b=A.cIi(u,r)
break
case 5:q.b=A.cIj(u,r)
break
case 10:q.b=A.cIl(u,r)
break
case 8:q.b=A.cIm(u,r)
break
case 9:q.b=A.cIk(u,r)
break
case 11:q.b=A.cIo(u,r)
break
case 12:q.b=A.cIh(u,r)
break}d.d=v+4
return q}}
A.aCn.prototype={}
A.ajq.prototype={}
A.uf.prototype={
aGw(d){d.a.b1(0,new A.b3C(this))},
gae(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d1(w,w.r,w.e,C.G(w).i("d1<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.gae(0)))return!1}return!0},
aJ(d,e){return this.a.aJ(0,e)},
h(d,e){var x=this.a
if(!x.aJ(0,e))x.m(0,e,new A.qM(C.O(y.p,y.r),new A.uf(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qM.prototype={
baC(d){d.a.b1(0,new A.b3D(this))
d.b.a.b1(0,new A.b3E(this))},
aJ(d,e){return this.a.aJ(0,e)},
h(d,e){if(typeof e=="string")e=B.Z1.h(0,e)
if(C.li(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Z1.h(0,e)
if(!C.li(e))return
if(f instanceof A.kH)this.a.m(0,e,f)
else{x=$.cwm().h(0,e)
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
gh5(d){var x=this.a.h(0,274)
return x==null?null:x.H(0)},
sh5(d,e){this.a.S(0,274)}}
A.ny.prototype={
M(){return"IfdValueType."+this.b}}
A.kH.prototype={
iL(d,e){return 0},
H(d){return this.iL(0,0)},
ru(d){return 0},
rt(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kH&&x.gfk(x)===e.gfk(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
u6(d){}}
A.zi.prototype={
eb(d){return new A.zi(new Uint8Array(C.cG(this.a)))},
gfk(d){return B.HT},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zi){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e]},
H(d){return this.iL(0,0)},
u6(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rt(){return this.a},
jl(d,e){e.ll(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I1.prototype={
eb(d){return new A.I1(this.a)},
gfk(d){return B.ci},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I1){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rt(){return new Uint8Array(C.cG(new C.bU(this.a)))},
jl(d,e){e.ll(new C.bU(this.a))
e.bb(0)},
j(d){return this.a}}
A.I6.prototype={
aGB(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ar()
w&2&&C.I(x)
x[v]=u}},
eb(d){return new A.I6(new Uint16Array(C.cG(this.a)))},
gfk(d){return B.c_},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I6){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e]},
H(d){return this.iL(0,0)},
u6(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rt(){return J.ii(D.dx.gal(this.a))},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kg(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.wH.prototype={
aGy(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
w&2&&C.I(x)
x[v]=u}},
eb(d){return new A.wH(new Uint32Array(C.cG(this.a)))},
gfk(d){return B.ds},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.wH){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e]},
H(d){return this.iL(0,0)},
u6(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rt(){return J.ii(D.cu.gal(this.a))},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ix(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I2.prototype={
eb(d){return new A.I2(C.fY(this.a,!0,y.i))},
gfk(d){return B.ew},
gA(d){return this.a.length},
iL(d,e){return this.a[e].H(0)},
H(d){return this.iL(0,0)},
ru(d){return this.a[0].ru(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.I2){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.be(x)===C.be(v)}else x=!1
return x},
gu(d){return C.be(this.a)},
jl(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a5)(x),++v){u=x[v]
e.ix(u.a)
e.ix(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.D(x)}}
A.CE.prototype={
eb(d){return new A.CE(new Int8Array(C.cG(this.a)))},
gfk(d){return B.HX},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.CE){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e]},
H(d){return this.iL(0,0)},
u6(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rt(){return J.ii(D.jw.gal(this.a))},
jl(d,e){e.ll(J.dV(D.jw.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I5.prototype={
aGA(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ar()
t=$.pd()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qr()[0]
w&2&&C.I(x)
x[v]=u}},
eb(d){return new A.I5(new Int16Array(C.cG(this.a)))},
gfk(d){return B.HY},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I5){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e]},
H(d){return this.iL(0,0)},
u6(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rt(){return J.ii(D.jv.gal(this.a))},
jl(d,e){var x,w=new Int16Array(1),v=J.cEK(D.jv.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kg(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I3.prototype={
aGz(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.ih()
t.$flags&2&&C.I(t)
t[0]=u
u=$.m3()[0]
w&2&&C.I(x)
x[v]=u}},
eb(d){return new A.I3(new Int32Array(C.cG(this.a)))},
gfk(d){return B.HZ},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I3){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e]},
H(d){return this.iL(0,0)},
u6(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rt(){return J.ii(D.df.gal(this.a))},
jl(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aPH()
v.$flags&2&&C.I(v)
v[0]=w
e.ix($.cwb()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I4.prototype={
eb(d){return new A.I4(C.fY(this.a,!0,y.i))},
gfk(d){return B.HU},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.I4){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.be(x)===C.be(v)}else x=!1
return x},
gu(d){return C.be(this.a)},
iL(d,e){return this.a[e].H(0)},
H(d){return this.iL(0,0)},
ru(d){return this.a[0].ru(0)},
jl(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a5)(x),++v){u=x[v]
t=$.aPH()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cwb()
e.ix(s[0])
t[0]=u.b
e.ix(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.D(x)}}
A.Pj.prototype={
aGC(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.ih()
t.$flags&2&&C.I(t)
t[0]=u
u=$.Fz()[0]
w&2&&C.I(x)
x[v]=u}},
eb(d){return new A.Pj(new Float32Array(C.cG(this.a)))},
gfk(d){return B.HV},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pj){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
rt(){return J.ii(D.hn.gal(this.a))},
ru(d){return this.a[0]},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bon(w[x])},
j(d){var x=this.a
return x.length===1?C.D(x[0]):C.D(x)}}
A.Pi.prototype={
aGx(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Td()
w&2&&C.I(x)
x[v]=u}},
eb(d){return new A.Pi(new Float64Array(C.cG(this.a)))},
gfk(d){return B.HW},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pi){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
ru(d){return this.a[0]},
rt(){return J.ii(D.ho.gal(this.a))},
jl(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.boo(w[x])},
j(d){var x=this.a
return x.length===1?C.D(x[0]):C.D(x)}}
A.Pk.prototype={
eb(d){return new A.Pk(new Uint8Array(C.cG(this.a)))},
gfk(d){return B.i0},
gA(d){return this.a.length},
rt(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pk){x=this.a
w=e.a
x=x.length===w.length&&C.be(x)===C.be(w)}else x=!1
return x},
gu(d){return C.be(this.a)},
jl(d,e){e.ll(this.a)},
j(d){return"<data>"}}
A.mD.prototype={
M(){return"BmpCompression."+this.b}}
A.aS4.prototype={}
A.G2.prototype={
a7G(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vL||x===B.vM}else x=!0
if(x){x=q.as=d.ac()
w=A.cqu(x)
q.CW=w
v=D.i.fU(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ac()
u=A.cqu(w)
q.cy=u
t=D.i.fU(w,u)
q.db=x?255/t:0
w=q.ax=d.ac()
u=A.cqu(w)
q.dx=u
s=D.i.fU(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vM){o=q.ay=d.ac()
x=A.cqu(o)
q.fr=x
r=D.i.fU(o,x)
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
if(q.f<=8)q.blO(d)},
gJk(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbx(d){return Math.abs(this.c)},
blO(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ej(1,s.f)
s.ch=new A.uE(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.LI(x,u,v,w,t)}},
bcT(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cu()
for(v=7;v>=0;--v)e.$4(D.i.n7(w,v)&1,0,0,0)
return}else if(x===2){w=d.cu()
for(v=6;v>=0;v-=2)e.$4(D.i.n7(w,v)&2,0,0,0)}else if(x===4){w=d.cu()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cu(),0,0,0)
return}}x=o.r
if(x===B.vL&&o.f===32){u=d.ac()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.H(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.H(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.H(t*x)
if(o.gJk())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.H(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.DG){q=d.cu()
r=d.cu()
s=d.cu()
p=d.cu()
return e.$4(s,r,q,o.gJk()?255:p)}else if(t===24){q=d.cu()
r=d.cu()
return e.$4(d.cu(),r,q,255)}else if(t===16){u=d.ar()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.H(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.H(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.H(t*x)
if(o.gJk())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.H(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cq("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gbZ(d){return this.b}}
A.WB.prototype={
ki(d){var x,w=null
if(!A.cx3(A.df(d,!1,w,0)))return w
x=A.df(d,!1,w,0)
this.a=x
return this.b=A.cZ3(x,w)},
jw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nz(f,f,f,f,0,B.bS,0,0)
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
t=s}if(x)r=B.aJ
else if(v===1)r=B.eO
else{if(v===2)s=B.fd
else if(v===4)s=B.fe
else s=B.aJ
r=s}q=x?f:e.ch
p=A.iq(f,f,r,0,B.bS,e.gbx(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbx(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iA(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dX(0,m,f)
if(h==null)h=new A.fd()
for(;n.a<i;)e.bcT(k,new A.aS3(n,g,i,e,h))}return p},
lu(d,e,f){if(this.ki(e)==null)return null
return this.jw(0)},
h_(d,e){return this.lu(0,e,null)}}
A.aWg.prototype={}
A.aVP.prototype={}
A.aVT.prototype={}
A.ajy.prototype={}
A.amb.prototype={
JU(){return this.w},
qh(d,e,f,g,h){throw C.t(A.cq("B44 compression not yet supported."))},
F8(d,e,f){return this.qh(d,e,f,null,null)},
j(d){return C.D(this.r)+" "+this.x}}
A.OS.prototype={
M(){return"ExrChannelType."+this.b}}
A.Ha.prototype={
M(){return"ExrChannelName."+this.b}}
A.ajz.prototype={
gbcH(){var x=this.c
x===$&&C.a()
return x},
aGp(d){var x=this,w=d.Kq()
x.a=w
if(w.length===0)return
x.c=B.b8Y[d.ac()]
d.cu()
d.d+=3
x.f=d.ac()
x.r=d.ac()
w=x.a
if(w==="R"){x.w=!0
x.b=B.ak0}else if(w==="G"){x.w=!0
x.b=B.ak1}else if(w==="B"){x.w=!0
x.b=B.ak2}else if(w==="A"){x.w=!0
x.b=B.ak3}else{x.w=!1
x.b=B.ak4}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cq("EXR Invalid pixel type: "+x.gbcH().j(0)))}}}
A.u4.prototype={
M(){return"ExrCompressorType."+this.b}}
A.aZu.prototype={
qh(d,e,f,g,h){throw C.t(A.cq("Unsupported compression type"))},
F8(d,e,f){return this.qh(d,e,f,null,null)}}
A.b4D.prototype={}
A.ajA.prototype={}
A.ajB.prototype={
a7I(d){var x,w,v,u,t=this,s=A.df(d,!1,null,0)
if(s.ac()!==20000630)throw C.t(A.cq("File is not an OpenEXR image file."))
x=t.d=s.cu()
if(x!==2)throw C.t(A.cq("Cannot read version "+x+" image files."))
x=t.e=s.qg()
if((x&4294967289)>>>0!==0)throw C.t(A.cq("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cIG(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cIG(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cq("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a5)(x),++u)x[u].blN(s)
t.b1n(s)},
b1n(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a5)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b1x(u,d)
else t.b1v(u,d)}},
b1x(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.a()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.cE(b5,b2,0)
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
if(x)if(u.ac()!==s)throw C.t(A.cq("Invalid Image Data"))
k=u.ac()
j=u.ac()
u.ac()
u.ac()
i=u.iA(u.ac())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qh(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mM(h,0,f,0,!1)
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
a8=$.io
a9=(a8!=null?a8:A.jg())[h]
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
if(b0==null)b0=new A.fd()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eX(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b1v(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cE(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ac()!==3.141592653589793)throw C.t(A.cq("Invalid Image Data"))
n=t.ac()
m=$.ih()
m.$flags&2&&C.I(m)
m[0]=n
n=$.m3()
m[0]=t.ac()
l=t.iA(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.F8(l,0,p)
m=n.length
k=new A.mM(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.io
a1=(m!=null?m:A.jg())[n]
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
if(a2==null)a2=new A.fd()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eX(a0,p,a1,0,0)}}}++h;++p}}},
gbZ(d){return this.a},
gbx(d){return this.b}}
A.YA.prototype={
aGq(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hf;!0;){t=a6.Kq()
if(t.length===0)break
a6.Kq()
s=a6.ac()
r=a6.iA(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ajy(s))
switch(t){case"channels":for(;!0;){q=new A.ajz()
q.aGp(r)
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
a3.m(0,p,new A.Pq(new Float32Array(o*n),o,n,1))}else if(o===B.Gr){o=a1.w
n=a1.x
a3.m(0,p,new A.Pu(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ac()
n=$.ih()
n.$flags&2&&C.I(n)
n[0]=o
o=$.Fz()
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
case"compression":a1.ax=B.bcl[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ac()
o=$.ih()
o.$flags&2&&C.I(o)
o[0]=p
p=$.m3()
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
o=$.ih()
o.$flags&2&&C.I(o)
o[0]=p
$.m3()
o[0]=r.ac()
o[0]=r.ac()
o[0]=r.ac()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ac()
o=$.ih()
o.$flags&2&&C.I(o)
o[0]=p
$.Fz()
break
case"screenWindowCenter":p=r.ac()
o=$.ih()
o.$flags&2&&C.I(o)
o[0]=p
$.Fz()
o[0]=r.ac()
break
case"screenWindowWidth":p=r.ac()
o=$.ih()
o.$flags&2&&C.I(o)
o[0]=p
$.Fz()
break
case"tiles":a1.dx=r.ac()
a1.dy=r.ac()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.Kq()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cq("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.iq(a2,a2,u,0,B.bS,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dj(a3,a3.r,a3.e,a3.$ti.i("dj<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.ayN(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aJN(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aJO(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a8V(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a8V(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aJK()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cH7(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.zw(v*w,new A.aZw(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fS(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ah(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cH7(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.JU()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fS(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aJN(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.N7(w):u.Mu(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.N7(v):u.Mu(v))+1
break
default:throw C.t(A.cq("Unknown LevelMode format."))}return x},
aJO(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.N7(w):u.Mu(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.N7(v):u.Mu(v))+1
break
default:throw C.t(A.cq("Unknown LevelMode format."))}return x},
N7(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
Mu(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aJK(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a8V(d,e,f,g,h){var x,w,v,u,t,s,r=J.kh(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ej(1,v)
t=D.i.fS(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fS(s+g-1,g)}return r}}
A.amc.prototype={
blN(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a3Y()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a3Y()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b4E.prototype={
aGH(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kh(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aGD()
u.y=s
w=u.w
w.toString
v=D.i.b4(w*u.x,2)
u.z=new Uint16Array(v)},
JU(){return this.x},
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
n=D.i.fS(a5,v)
m=D.i.fS(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fS(a6,u)
m=D.i.fS(w,u)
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
if(j>=8192)throw C.t(A.cq("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iJ(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b2z(i,d)
A.d1m(a4,a4.ac(),a3.z,r)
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
A.d1q(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aIe(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.r2(!1,v*a3.x+73728)}v.a=0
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
v.kg(u[l])}}v=a3.r
return J.dV(D.T.gal(v.c),0,v.a)},
F8(d,e,f){return this.qh(d,e,f,null,null)},
aIe(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b2z(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aGD.prototype={}
A.b4F.prototype={
JU(){return this.x},
qh(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iN.zR(a0.h8()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.r2(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dV(D.cu.gal(w),0,null)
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
m=D.i.fS(a1,s)
l=D.i.fS(u,s)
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
return J.dV(D.T.gal(d.c),0,d.a)},
F8(d,e,f){return this.qh(d,e,f,null,null)}}
A.b4G.prototype={
JU(){return 1},
qh(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.r2(!1,(h-d.d)*2)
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
t=$.qs()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bb(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bb(J.K(d.a,d.d++))}q=J.dV(D.T.gal(g.c),0,g.a)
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
j(d){return C.D(this.w)}}
A.amd.prototype={
JU(){return this.x},
qh(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iN.zR(d.h8())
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
j(d){return C.D(this.w)}}
A.aZv.prototype={
ki(d){var x=new A.ajB(C.b([],y.m))
x.a7I(d)
return this.a=x},
jw(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lu(d,e,f){this.a=A.d1o(e)
return this.jw(0)}}
A.Zm.prototype={
bfb(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mr(t)
r=w.mp(t)
q=w.mo(t)
p=w.nA(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a5z(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uE(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mr(u)
s=x.mp(u)
r=x.mo(u)
v.LI(u,t,s,r,u===q.c?0:255)}return v}}
A.Zn.prototype={
aGt(d){var x,w,v,u,t,s,r=this
r.a=d.ar()
r.b=d.ar()
r.c=d.ar()
r.d=d.ar()
x=d.cu()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cHS(D.i.ej(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.oh(w,u,t,s)}}r.x=d.d-d.b}}
A.ame.prototype={}
A.akM.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b1T.prototype={
ki(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.df(d,!1,null,0)
n.a=new A.akM(C.b([],y.b))
if(!n.abU())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.ahI()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Zm(t,s,r,new A.uE(new Uint8Array(C.cG(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iK(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.ar()}else n.OJ()}else if(J.u(v,249)){u=n.f
u.toString
n.b1j(u)}else n.OJ()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b1j(d){var x,w,v,u=this
d.cu()
x=d.cu()
u.e=d.ar()
u.d=d.cu()
d.cu()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.LZ(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.ahI()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d2h(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jw(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aM3(v)},
lu(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.ki(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jw(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jw(u)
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
k=A.iq(a6,a6,B.aJ,0,B.bS,r,a6,0,1,l.a5z(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.gae(t)?t[0]:0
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
if(r!=null)r.mI(0,new A.yH(t))}else if(t!==3){t=a9.a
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
t=t==null?a6:t.geJ()
t.toString
f=C.O(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bfb(t.mr(e),t.mp(e),t.mo(e),t.nA(e)))
t=k.a
d=t==null?a6:J.ii(t.gal(t))
if(d==null){t=k.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
d=J.ii(t)}t=w.a
a0=t==null?a6:J.ii(t.gal(t))
if(a0==null){t=w.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
a0=J.ii(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gaa(t);t.v();){a4=t.gR(t)
if(a4.gaL(a4)!==0){r=a4.gie(a4)
q=a9.a
q===$&&C.a()
p=a4.giy(a4)
o=a9.b
o===$&&C.a()
k.u8(r+q,p+o,a4)}}v.mE(k)
w=k}return v},
ahI(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.ame()
x.aGt(w);++this.f.d
this.OJ()
return x},
aM3(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cu()
w=D.i.eA(1,x)
n.dy=w;++w
n.dx=w
n.db=w+1;++x
n.cy=x
n.cx=D.i.eA(1,x)
n.ay=0
n.CW=4098
n.at=n.ax=0
x=n.w
x.toString
x.$flags&2&&C.I(x)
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
s=A.iq(m,m,B.aJ,0,B.bS,w,m,0,1,t.a5z(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.aoY[q];o<w;o+=B.b3I[q],++p){if(!n.abV(r))return s
n.ajl(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.abV(r))return s
n.ajl(s,o,t,r)}return s},
ajl(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eX(x,e,w,0,0)}},
abU(){var x,w,v,u,t,s=this,r=s.f.iK(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.ar()
x=s.a
x.toString
x.b=s.f.ar()
w=s.f.cu()
x=s.a
x.toString
x.c=new A.yH(new Uint8Array(C.cG(C.b([s.f.cu()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cHS(D.i.ej(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.oh(v,u,t,w)}}s.a.toString
return!0},
abV(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aMh(d))return!1
if(x.as===0)x.OJ()
return!0},
OJ(){var x,w,v,u=this.f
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
aMh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aMg()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.I(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.eA(1,v)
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
t=l.Xl(v,s,t)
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
v=l.Xl(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Xl(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aMg(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aIB()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eA(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b7q[w]
t.at=D.i.fU(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Xl(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aIB(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cu()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.ho(u,1,1+t,v.f.iJ(t).h8())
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
M(){return"IcoType."+this.b}}
A.b3y.prototype={
gbZ(){return 0},
gbx(){return 0}}
A.alL.prototype={}
A.b3x.prototype={
gbx(d){return D.i.b4(A.G2.prototype.gbx.call(this,0),2)},
gJk(){return!(this.d===40&&this.f===32)&&A.G2.prototype.gJk.call(this)}}
A.alK.prototype={
ki(d){var x=A.df(d,!1,null,0)
this.a=x
return this.b=A.cIc(x)},
lu(d,e,f){var x,w,v,u=this
if(u.ki(e)==null)return null
x=u.b.e.length
if(x===1)return u.jw(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jw(v)
if(f==null)continue
if(w==null){f.w=B.bS
w=f}else w.mE(f)}return w},
jw(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aPS(x,a7,a7+v)
t=new A.a1r(A.cyC())
y.D.a(u)
if(t.Eg(u))return t.h_(0,u)
s=A.r2(!1,14)
s.kg(19778)
s.ix(v)
s.ix(0)
s.ix(0)
a7=A.df(u,!1,a6,0)
x=A.cFo(A.df(J.dV(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ac()
q=a7.ac()
p=$.ih()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m3()
o=q[0]
p[0]=a7.ac()
q=q[0]
n=a7.ar()
m=a7.ar()
l=B.SU[a7.ac()]
a7.ac()
p[0]=a7.ac()
p[0]=a7.ac()
p=a7.ac()
a7.ac()
k=new A.b3x(x,o,q,r,n,m,l,p,v)
k.a7G(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ej(1,m):40+4*p
x.b=j
s.a-=4
s.ix(j)
i=A.df(u,!1,a6,0)
h=new A.aWg(!0)
h.a=i
h.b=k
g=h.jw(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b4(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b4(A.G2.prototype.gbx.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iA(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dX(0,a0,a6)
if(a2==null)a2=new A.fd()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eA(1,a5))>>>0!==0)a2.saL(0,0)
a2.v();++a3;--a5}}}return g}}
A.ag7.prototype={}
A.HN.prototype={}
A.HO.prototype={}
A.ZG.prototype={}
A.b50.prototype={}
A.D_.prototype={}
A.b52.prototype={
asU(d){var x,w,v,u,t,s=this,r=A.df(d,!0,null,0)
s.a=r
x=r.LZ(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uv()!==216)return!1
w=s.uv()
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
break}w=s.uv()}return v&&u},
blK(d){var x,w,v,u,t,s,r,q=this
q.a=A.df(d,!0,null,0)
if(q.uv()!==216)return null
x=new A.b56()
w=q.uv()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.ar()
if(s<2)C.aG(A.cq("Invalid Block"))
t=q.a
d=t.iA(s-2)
t.d=t.d+(d.c-d.d)
q.afZ(w,d)
v=!0
break
case 218:q.ahH()
u=!0
break
default:q.ahH()
break}w=q.uv()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.aw(q.x)
return v&&u?x:t},
mY(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.df(e,!0,null,0)
p.b1c()
if(p.x.length!==1)throw C.t(A.cq("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aIH(u,t)
v=v===1&&s===2?1:0
x.push(new A.ag7(u,v,r===1&&q===2?1:0))}},
b1c(){var x,w,v,u,t,s=this
if(s.uv()!==216)throw C.t(A.cq("Start Of Image marker not found."))
x=s.uv()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.ar()
if(v<2)C.aG(A.cq("Invalid Block"))
w=s.a
u=w.iA(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b1d(x,u)
break
case 219:s.b1h(u)
break
case 192:case 193:case 194:s.afZ(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cq("Unhandled frame type "+D.i.iM(x,16)))
case 196:s.b1g(u)
break
case 221:s.e=u.ar()
break
case 218:s.b1u(u)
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
break}if(x!==0)throw C.t(A.cq("Unknown JPEG marker "+D.i.iM(x,16)))
break}x=s.uv()}},
ahH(){var x,w=this.a
w===$&&C.a()
x=w.ar()
if(x<2)throw C.t(A.cq("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uv(){var x,w=this,v=w.a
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
b1i(d){if(d.ac()!==1165519206)return
if(d.ar()!==0)return
this.r.mY(0,d)},
b1d(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b57()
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
s.LZ(14+3*w*v,14)}}else if(d===225)t.b1i(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b50()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.blR()}catch(u){C.bR(u)}},
b1h(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cq("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.ar():J.K(d.a,d.d++)
p=B.ta[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cq("Bad length for DQT block"))},
afZ(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cq("Duplicate JPG frame data found."))
x=q.d=new A.amo(C.O(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.cu()
x=q.d
x.toString
x.d=e.ar()
x=q.d
x.toString
x.e=e.ar()
w=e.cu()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.D_(s&15,t&15,x,r))}q.d.jT()
q.x.push(q.d)},
b1g(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iA(q)
d.d=d.d+(o.c-o.d)
n=o.h8()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sA(m,s+1)
m[s]=this.aIO(r,n)}},
b1u(d){var x,w,v,u,t,s,r,q=this,p=d.cu()
if(p<1||p>4)throw C.t(A.cq("Invalid SOS block"))
x=C.zw(p,new A.b54(q,d),!0,y.c)
w=d.cu()
v=d.cu()
u=d.cu()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.amp(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nj(0)},
aIO(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.TO(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sA(s,q+1)
s[w.b]=new A.ZG(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.TO(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sA(r,o+1)
r[w.b]=new A.HO(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.TO(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sA(r,o+1)
r[w.b]=new A.HO(s)
w=p}}return n[0].a},
aIH(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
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
A.dm5(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.TO.prototype={}
A.amo.prototype={
jT(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.G(x).i("dj<1>"),v=new C.dj(x,x.r,x.e,w);v.v();){u=x.h(0,v.d)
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
k=J.kh(l,t)
for(j=0;j<l;++j){i=J.kh(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b56.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b57.prototype={}
A.amp.prototype={
nj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaLY():h.gaM_()
else x=h.at===0?h.gaLP():h.gaLR()
else x=h.gaLV()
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
p=D.i.fS(t,v)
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aM4(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zb(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n7(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cu()
w.ay=x
if(x===255)if(v.cu()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
GT(d){var x,w=new A.HO(d)
for(;x=this.zb(),x!=null;){if(w instanceof A.HO)w=w.a[x]
if(w instanceof A.ZG)return w.a}return null},
Z4(d){var x,w
for(x=0;d>0;){w=this.zb()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
Hm(d){var x
if(d==null)return 0
if(d===1)return this.zb()===1?1:-1
x=this.Z4(d)
if(x==null)return 0
if(x>=D.i.eA(1,d-1))return x
return x+D.i.ej(-1,d)+1},
aLW(d,e){var x,w,v,u,t,s,r=this,q=d.w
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
aLZ(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.GT(v)
w=x===0?0:D.i.ej(this.Hm(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aM0(d,e){var x=e[0],w=this.zb()
w.toString
w=D.i.ej(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aLQ(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.GT(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Z4(s)
o.toString
p.CW=o+D.i.ej(1,s)-1
break}x+=16
continue}x+=s
r=B.ta[x]
u=p.Hm(t)
q=D.i.ej(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aLS(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.ta[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.GT(t)
if(s==null)throw C.t(A.cq("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Z4(v)
t.toString
p.CW=t+D.i.ej(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cq("invalid ACn encoding"))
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
aM4(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fS(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.PT.prototype={
ki(d){A.df(d,!0,null,0)
return A.b53().blK(d)},
lu(d,e,f){var x=A.b53()
x.mY(0,e)
if(x.x.length!==1)throw C.t(A.cq("only single frame JPEGs supported"))
return A.djS(x)},
h_(d,e){return this.lu(0,e,null)}}
A.QS.prototype={
M(){return"PngDisposeMode."+this.b}}
A.a1q.prototype={
M(){return"PngBlendMode."+this.b}}
A.a1s.prototype={}
A.amf.prototype={}
A.Dv.prototype={
M(){return"PngFilterType."+this.b}}
A.bem.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b4H.prototype={}
A.a1r.prototype={
Eg(d){var x,w=A.df(d,!0,null,0).iJ(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.T9[x])return!1
return!0},
ki(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.df(b4,!0,b2,0)
b1.d=b3
x=b3.iJ(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.T9[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ac()
n=b1.d.iK(4)
switch(n){case"tEXt":q=b1.d
m=q.iA(o)
q.d=q.d+(m.c-m.d)
l=m.h8()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.eq.h_(0,new Uint8Array(l.subarray(0,C.vx(0,w,k)))),D.eq.h_(0,new Uint8Array(l.subarray(q,C.vx(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iA(o)
q.d=q.d+(m.c-m.d)
j=A.cE(m,b2,0)
j.ac()
j.ac()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iA(o)
q.d=q.d+(m.c-m.d)
i=A.cE(m,b2,0)
h=i.h8()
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
break}if(b1.d.ac()!==A.yk(h,A.yk(new C.bU(n),0)))throw C.t(A.cq("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iA(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h8()
if(b1.d.ac()!==A.yk(s.a(b3.w),A.yk(new C.bU(n),0)))throw C.t(A.cq("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iA(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h8()
g=b1.d.ac()
q=b3.x
q.toString
if(g!==A.yk(q,A.yk(new C.bU(n),0)))throw C.t(A.cq("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cq("Invalid gAMA chunk"))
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
q=B.aGz[a3]
a5=B.bbu[a4]
v.push(new A.amf(C.b([],u),f,e,d,a0,a1,a2,q,a5))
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
b3.z=new A.Gq(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ag1(q)}}else if(q===0||q===4){b1.d.ar()
o-=2}else if(q===2||q===6){q=b1.d
q.ar()
q.ar()
q.ar()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Kq()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iA(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h8()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jw(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.b([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ac()
r=a9.d.iK(4)
b6=a9.d
q=b6.iA(s)
b6.d=b6.d+(q.c-q.d)
p=q.h8()
u+=p.length
w.push(p)
if(a9.d.ac()!==A.yk(p,A.yk(new C.bU(r),0)))throw C.t(A.cq("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a5)(w),++n){p=w[n]
J.cEW(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cq("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.b([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ac()
b6=a9.d
b6.iK(4)
b6.d+=4
b6=a9.d
q=b6.iA(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h8()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a5)(w),++n){p=w[n]
J.cEW(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iN.zR(b1)}catch(k){return b0}j=A.df(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uE(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.LI(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eA(1,b5)
b6=new Uint8Array(h*4)
i=new A.uE(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.LI(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eO
else if(b5===2)a5=B.fd
else{if(b5===4)b6=B.fe
else b6=b5===16?B.cT:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.iq(b0,b0,a5,0,B.bS,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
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
a9.z9(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b0l(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.ZI(b2.Q,B.xS,b5)
b2=b2.ax
if(b2.a!==0)a6.b8F(b2)
return a6},
lu(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.ki(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jw(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jw(s)
if(r==null)continue
if(t==null||u==null){t=r.a0C(r.go8())
q=a0.f
t.y=D.k.H((q===0||a0.r===0?0:q/a0.r)*1000)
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a4M}else o=!1
if(o){q=a0.f
r.y=D.k.H((q===0||a0.r===0?0:q/a0.r)*1000)
t.mE(r)
u=r
continue}i=t.x
u=A.CF((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a4O){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Gq(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dju(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a4P&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cC5(u,i[s-2],B.vK,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.H((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a4N?B.vK:B.vJ
u=A.cC5(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mE(u)}return t},
h_(d,e){return this.lu(0,e,null)},
z9(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.Sp[J.K(a0.a,a0.d++)]
m=a0.iA(u)
a0.d=a0.d+(m.c-m.d)
d=m.h8()
t[o]=d
o=1-o
f.aiM(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mM(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ag_(k,s)
l=a1.a
l=l==null?null:l.dX(j,q,null)
f.Zx(l==null?new A.fd():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.Zx(a1.jW(j+g,l),s)}}},
b0l(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.cb(t,0,!1,y.p)
q=C.b([r,r],y.S)
p=C.b([0,0,0,0],y.t)
f=a0.a
o=f.gaa(f)
o.v()
for(n=0,m=0;n<u;++n,m=j){l=B.Sp[J.K(d.a,d.d++)]
k=d.iA(t)
d.d=d.d+(k.c-k.d)
f=k.h8()
q[m]=f
j=1-m
g.aiM(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mM(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ag_(i,p)
g.Zx(o.gR(o),p)
o.v()}}},
aiM(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
default:throw C.t(A.cq("Invalid filter value: "+d.j(0)))}},
qE(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cu()
if(e===16)return d.ar()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cq("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.K(v,w)
w=s.c
s.b=D.i.eA(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fU(s.b,x)
s.c=x
return w&t},
ag_(d,e){var x=this,w=x.a,v=w.d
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
return}throw C.t(A.cq("Invalid color type: "+v+"."))},
Zx(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hK(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gci():0)
return}d.jZ(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hK(w,x,v,d.gci())
return}}d.jZ(w,x,v)
return
case 3:d.se5(0,e[0])
return
case 4:d.jZ(e[0],e[1],0)
return
case 6:d.hK(e[0],e[1],e[2],e[3])
return}throw C.t(A.cq("Invalid color type: "+p+"."))}}
A.Dw.prototype={
M(){return"PnmFormat."+this.b}}
A.JV.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.ben.prototype={
Eg(d){var x
this.b=A.df(d,!1,null,0)
x=this.Ni()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lu(d,e,f){if(this.ki(e)==null)return null
return this.jw(0)},
ki(d){var x,w,v=this
v.b=A.df(d,!1,null,0)
x=v.Ni()
if(x==="P1"){w=v.a=new A.JV(B.nE)
w.e=B.a4Q}else if(x==="P2"){w=v.a=new A.JV(B.nE)
w.e=B.a4R}else if(x==="P5"){w=v.a=new A.JV(B.nE)
w.e=B.AJ}else if(x==="P3"){w=v.a=new A.JV(B.nE)
w.e=B.a4S}else if(x==="P6"){w=v.a=new A.JV(B.nE)
w.e=B.AK}else return v.b=null
w.a=v.Hg()
w=v.a
w.toString
w.b=v.Hg()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jw(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a4Q){x=q.a
w=A.iq(r,r,B.eO,0,B.bS,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();){v=q.gR(q)
if(s.Ni()==="1")v.jZ(1,1,1)
else v.jZ(0,0,0)}return w}else if(x===B.a4R||x===B.AJ){u=s.Hg()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.iq(r,r,s.aob(u),0,B.bS,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();){v=q.gR(q)
t=s.Oj(s.a.e,u)
v.jZ(t,t,t)}return w}else if(x===B.a4S||x===B.AK){u=s.Hg()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.iq(r,r,s.aob(u),0,B.bS,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();)q.gR(q).jZ(s.Oj(s.a.e,u),s.Oj(s.a.e,u),s.Oj(s.a.e,u))
return w}return r},
aob(d){if(d>255)return B.cT
if(d>15)return B.aJ
if(d>3)return B.fe
if(d>1)return B.fd
return B.eO},
Oj(d,e){if(d===B.AJ||d===B.AK)return this.b.cu()
return this.Hg()},
Hg(){var x,w,v=this.Ni()
if(J.bY(v)===0)return 0
try{x=C.fi(v,null,null)
return x}catch(w){return 0}},
Ni(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.h7(x,0)
w=D.p.dG(t.blQ())
if(w.length===0)return""
for(;D.p.ce(w,"#");)w=D.p.dG(this.b.arv(70))
t=y.U
v=C.a1(new C.b3(C.b(w.split(" "),y.T),new A.beo(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.ce(v[u],"#")){D.h.sA(v,u)
break}D.h.G(x,v)
if(x.length===0)return""
return D.h.h7(x,0)}}
A.aro.prototype={}
A.arp.prototype={}
A.xl.prototype={}
A.arr.prototype={}
A.ars.prototype={}
A.arv.prototype={}
A.arw.prototype={}
A.a1E.prototype={}
A.aru.prototype={}
A.bf4.prototype={
aGW(d){var x,w,v,u,t=this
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
A.R1.prototype={
aru(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.ar()
switch(h){case 0:g.toString
this.b1t(d,e,f,g)
break
case 1:if(i==null)i=this.b1q(d,f)
g.toString
this.b1s(d,e,f,g,i,j)
break
default:throw C.t(A.cq("Unsupported compression: "+h))}},
blP(d,e,f,g){return this.aru(d,e,f,g,null,null,0)},
b1q(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.ar()
return w},
b1t(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.iu(x,0,w,255)
return}this.c=d.iJ(w).h8()},
b1s(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.iu(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iA(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aM9(s,x,v)
v+=e}},
aM9(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.pe()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qs()[0]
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
A.uM.prototype={
M(){return"PsdColorMode."+this.b}}
A.bf6.prototype={
aGX(d){var x,w,v=this
v.as=A.df(d,!0,null,0)
v.b0J()
if(v.c!==943870035)return
x=v.as.ac()
v.as.iJ(x)
x=v.as.ac()
v.at=v.as.iJ(x)
x=v.as.ac()
v.ax=v.as.iJ(x)
w=v.as
v.ay=w.iJ(w.c-w.d)},
nj(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b1o()
w.b1p()
w.b1r()
w.ay=w.ax=w.at=w.as=null
return!0},
amJ(){if(!this.nj(0))return null
return this.bmt()},
bmt(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.iq(e,e,B.aJ,0,B.bS,f.b,e,0,4,e,B.aJ,d,!1)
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
if(m==null)m=new A.fd()
l=D.k.H(m.gaA(m))
k=D.k.H(m.gaM())
j=D.k.H(m.gaN(m))
i=D.k.H(m.gaL(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dX(n+o,q,e)
if(g==null)g=new A.fd()
f.aIp(D.k.H(g.gaA(g)),D.k.H(g.gaM()),D.k.H(g.gaN(g)),D.k.H(g.gaL(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aIp(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bf7(d,h)
v=A.bf7(e,i)
w=A.bf7(f,j)
x=k
break
case 1818391150:u=A.bf9(d,h)
v=A.bf9(e,i)
w=A.bf9(f,j)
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
case 1935897198:u=A.czx(d,h)
v=A.czx(e,i)
w=A.czx(f,j)
x=k
break
case 1684633120:u=A.bf8(d,h)
v=A.bf8(e,i)
w=A.bf8(f,j)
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
case 1870030194:u=A.czv(d,h,g,k)
v=A.czv(e,i,g,k)
w=A.czv(f,j,g,k)
x=k
break
case 1934387572:u=A.czy(d,h)
v=A.czy(e,i)
w=A.czy(f,j)
x=k
break
case 1749838196:u=A.czt(d,h)
v=A.czt(e,i)
w=A.czt(f,j)
x=k
break
case 1984719220:u=A.czz(d,h)
v=A.czz(e,i)
w=A.czz(f,j)
x=k
break
case 1816947060:u=A.czu(d,h)
v=A.czu(e,i)
w=A.czu(f,j)
x=k
break
case 1884055924:u=A.czw(d,h)
v=A.czw(e,i)
w=A.czw(f,j)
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
case 1936553316:u=A.czs(d,h)
v=A.czs(e,i)
w=A.czs(f,j)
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
n.saA(0,D.k.H(d*t+u*s))
n.saM(D.k.H(e*t+v*s))
n.saN(0,D.k.H(f*t+w*s))
n.saL(0,D.k.H(g*t+x*s))},
b0J(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ac()
u=v.as.ar()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iJ(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.ar()
v.b=v.as.ac()
v.a=v.as.ac()
v.f=v.as.ar()
v.r=B.bjT[v.as.ar()]},
b1o(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ac()
v=s.at.ar()
x=s.at
u=J.K(x.a,x.d++)
s.at.iK(u)
if((u&1)===0)++s.at.d
u=s.at.ac()
x=s.at
t=x.iA(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.arq())}},
b1p(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ac()
if((x&1)!==0)++x
w=o.ax.iJ(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.ar()
u=$.pd()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qr()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.art(C.O(v,u),C.b([],n),C.b([],s))
q.aGY(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].blJ(w,o)
x=o.ax.ac()
p=o.ax.iJ(x)
if(x>0){p.ar()
p.ar()
p.ar()
p.ar()
p.ar()
p.ar()
p.cu()}},
b1r(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.R1(s)
s.aru(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cKN(r.r,r.f,r.a,r.b,r.x)},
gbZ(d){return this.a},
gbx(d){return this.b}}
A.arq.prototype={}
A.art.prototype={
aGY(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ac(),a0=$.ih()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.m3()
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
a0=$.pd()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qr()[0]
a1.ac()
e.as.push(new A.R1(v))}u=a1.ac()
if(u!==943868237)throw C.t(A.cq("Invalid PSD layer signature: "+D.i.iM(u,16)))
e.r=a1.ac()
e.w=a1.cu()
a1.cu()
e.y=a1.cu()
if(a1.cu()!==0)throw C.t(A.cq("Invalid PSD layer data"))
t=a1.ac()
s=a1.iJ(t)
if(t>0){t=s.ac()
if(t>0){r=s.iJ(t)
d=r.d
r.ac()
r.ac()
r.ac()
r.ac()
r.cu()
r.cu()
if(r.c-d===20)r.d+=2
else{r.cu()
r.cu()
r.ac()
r.ac()
r.ac()
r.ac()}}t=s.ac()
if(t>0)new A.bf4().aGW(s.iJ(t))
t=s.cu()
s.iK(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ac()
if(u!==943868237)throw C.t(A.cq("PSD invalid signature for layer additional data: "+D.i.iM(u,16)))
n=s.iK(4)
t=s.ac()
m=s.iA(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d6G(n,m))
if(n==="lrFX"){k=A.cE(o.a(a0.h(0,"lrFX")).b,null,0)
k.ar()
j=k.ar()
for(i=0;i<j;++i){k.iK(4)
h=k.iK(4)
g=k.ac()
if(h==="dsdw"){f=new A.arp()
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
k.iK(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else if(h==="isdw"){f=new A.ars()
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
k.iK(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}else if(h==="oglw"){f=new A.arv()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iK(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="iglw"){f=new A.arr()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()
k.iK(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.ar()
k.ar()
k.ar()
k.ar()
k.ar()}}else if(h==="bevl"){f=new A.aro()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.iK(8)
k.iK(8)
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
k.ar()}}else if(h==="sofi"){f=new A.arw()
p.push(f)
f.a=k.ac()
k.iK(4)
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
blJ(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.blP(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cKN(w,v,u,t,x)}}
A.R2.prototype={}
A.bf5.prototype={
lu(d,e,f){var x,w,v,u=null,t=A.czr(e)
this.a=t
x=1
if(x===1){t=t.amJ()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.amJ()
if(f==null)continue
if(w==null){f.w=B.akC
w=f}else w.mE(f)}return w},
ki(d){return this.a=A.czr(d)}}
A.a1G.prototype={}
A.uN.prototype={
aU(d,e){return new A.uN(this.a*e,this.b*e,this.c*e)},
ak(d,e){return new A.uN(this.a+e.a,this.b+e.b,this.c+e.c)},
aE(d,e){return new A.uN(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lM.prototype={
aU(d,e){var x=this
return new A.lM(x.a*e,x.b*e,x.c*e,x.d*e)},
ak(d,e){var x=this
return new A.lM(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aE(d,e){var x=this
return new A.lM(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a1F.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.R3.prototype={
gbx(d){return this.f},
gbZ(d){return this.r}}
A.arx.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.t1.prototype={
sIt(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
L2(){var x=this.e,w=this.d
if(x)return new A.uN(B.fL[w>>>9],B.fL[w>>>4&31],B.eT[w&15])
else return new A.uN(B.eT[w>>>7&15],B.eT[w>>>3&15],B.t6[w&7])},
L4(){var x=this.e,w=this.d
if(x)return new A.lM(B.fL[w>>>9],B.fL[w>>>4&31],B.eT[w&15],255)
else return new A.lM(B.eT[w>>>7&15],B.eT[w>>>3&15],B.t6[w&7],B.t6[w>>>11&7])},
L3(){var x=this.r,w=this.f
if(x)return new A.uN(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31])
else return new A.uN(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15])},
L5(){var x=this.r,w=this.f
if(x)return new A.lM(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31],255)
else return new A.lM(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15],B.t6[w>>>12&7])},
GC(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
t5(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sIt(x.GC())
x.d=w>>>1&16383
x.sIt(x.GC())
x.e=(w>>>15&1)===1
x.sIt(x.GC())
x.f=w>>>16&32767
x.sIt(x.GC())
x.r=(w>>>31&1)===1
x.sIt(x.GC())}}
A.bfb.prototype={
ki(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aLU(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aM8(d)
if(x!=null){w.a=d
return w.b=x}x=w.aM6(d)
if(x!=null){w.a=d
return w.b=x}return null},
aM8(d){var x,w,v=A.df(d,!1,null,0)
if(v.ac()!==52)return null
if(v.ac()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.R3(x)
v.ac()
w.b=v.ac()
x[0]=v.cu()
x[1]=v.cu()
x[2]=v.cu()
x[3]=v.cu()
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
aM6(d){var x,w,v=A.df(d,!1,null,0)
if(v.ac()!==52)return null
x=new A.a1F()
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
aLU(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.df(d,!1,r,0)
if(p.ac()!==0)return r
x=new A.arx()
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
jw(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.arx){u=u.a
x=v.b
x=x.gbx(x)
w=v.a
w.toString
return v.Wx(u,x,w)}else if(u instanceof A.a1F){u=v.a
u.toString
return v.aM5(u)}else if(u instanceof A.R3){u=v.a
u.toString
return v.aM7(u)}return null},
lu(d,e,f){if(this.ki(e)==null)return null
return this.jw(0)},
aM5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.df(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saA(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saL(0,(q&15)<<4)}return s
case 17:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
o=w.ar()
n=(o&1)!==0?255:0
r.saA(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saL(0,n)}return s
case 18:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
r.saA(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saL(0,J.K(w.a,w.d++))}return s
case 19:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
o=w.ar()
r.saA(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
o=w.ar()
r.saA(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
r.saA(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();)x.gR(x).saA(0,J.K(w.a,w.d++))
return s
case 23:s=A.iq(k,k,B.aJ,0,B.bS,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gR(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saA(0,m)
r.saM(m)
r.saN(0,m)
r.saL(0,n)}return s
case 24:return k
case 25:return x.y===0?l.aao(u,t,w.h8()):l.Wx(u,t,w.h8())}return k},
aM7(d){var x,w,v,u=this
if(!(u.b instanceof A.R3))return null
x=A.df(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.aao(v.r,v.f,x.h8())
case 3:return u.Wx(v.r,v.f,x.h8())}return null},
aao(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.iq(b5,b5,B.aJ,0,B.bS,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pf(D.T.gal(c7),0,null),c0=new A.t1(b9),c1=new A.t1(J.pf(D.T.gal(c7),0,null)),c2=new A.t1(J.pf(D.T.gal(c7),0,null)),c3=new A.t1(J.pf(D.T.gal(c7),0,null)),c4=new A.t1(J.pf(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.A0(v,x)<<1>>>0
c0.t5(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.A0(l,p)<<1>>>0
c1.t5(0)
c2.b=A.A0(k,p)<<1>>>0
c2.t5(0)
c3.b=A.A0(l,o)<<1>>>0
c3.t5(0)
c4.b=A.A0(k,o)<<1>>>0
c4.t5(0)
j=c1.L2()
i=B.dI[r][0]
h=c2.L2()
g=B.dI[r][1]
f=c3.L2()
e=B.dI[r][2]
d=c4.L2()
a0=B.dI[r][3]
a1=c1.L3()
a2=B.dI[r][0]
a3=c2.L3()
a4=B.dI[r][1]
a5=c3.L3()
a6=B.dI[r][2]
a7=c4.L3()
a8=B.dI[r][3]
a9=B.Rj[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eX(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Wx(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.iq(a4,a4,B.aJ,0,B.bS,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pf(D.T.gal(b6),0,null),a9=new A.t1(a8),b0=new A.t1(J.pf(D.T.gal(b6),0,null)),b1=new A.t1(J.pf(D.T.gal(b6),0,null)),b2=new A.t1(J.pf(D.T.gal(b6),0,null)),b3=new A.t1(J.pf(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.A0(v,x)<<1>>>0
a9.t5(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.A0(l,p)<<1>>>0
b0.t5(0)
b1.b=A.A0(k,p)<<1>>>0
b1.t5(0)
b2.b=A.A0(l,o)<<1>>>0
b2.t5(0)
b3.b=A.A0(k,o)<<1>>>0
b3.t5(0)
j=b0.L4()
i=B.dI[r][0]
h=b1.L4()
g=B.dI[r][1]
g=new A.lM(j.a*i,j.b*i,j.c*i,j.d*i).ak(0,new A.lM(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.L4()
i=B.dI[r][2]
i=g.ak(0,new A.lM(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.L4()
g=B.dI[r][3]
f=i.ak(0,new A.lM(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.L5()
h=B.dI[r][0]
i=b1.L5()
j=B.dI[r][1]
j=new A.lM(g.a*h,g.b*h,g.c*h,g.d*h).ak(0,new A.lM(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.L5()
h=B.dI[r][2]
h=j.ak(0,new A.lM(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.L5()
j=B.dI[r][3]
e=h.ak(0,new A.lM(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.Rj[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jY(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.avo.prototype={
mY(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cu()
w.b=e.cu()
x=e.cu()
w.c=x<12?B.bcB[x]:B.uI
e.ar()
w.e=e.ar()
w.f=e.cu()
e.ar()
e.ar()
w.x=e.ar()
w.y=e.ar()
w.z=e.cu()
w.Q=e.cu()},
apV(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iz||w===B.iA){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbZ(d){return this.x},
gbx(d){return this.y}}
A.oU.prototype={
M(){return"TgaImageType."+this.b}}
A.bod.prototype={
lu(d,e,f){if(this.ki(e)==null)return null
return this.jw(0)},
ki(d){var x,w,v,u,t=this
t.a=new A.avo(B.uI)
x=A.df(d,!1,null,0)
t.b=x
w=x.iJ(18)
t.a.mY(0,w)
x=t.a
if(!x.apV())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iz||u===B.iA)x.as=v.iJ(x.e*D.i.Y(x.f,3)).h8()
x=t.a
x.ax=t.b.d
return x},
jw(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a70)return x.aan()
else if(w===B.a7_||w===B.iA)return x.aMb()
else if(w===B.iz)return x.aan()
return null},
aai(d,e){var x,w,v,u,t,s,r,q=this,p=A.df(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.ar()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rN(s,w)
e.rM(s,v)
e.rL(s,u)
e.rK(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rN(s,w)
e.rM(s,v)
e.rL(s,u)
e.rK(s,t)}}},
aMb(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.iq(i,i,B.aJ,0,B.bS,a0,i,0,a1,i,B.aJ,d,h===B.iz||h===B.iA)
h=x.a
if((h==null?i:h.geJ())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geJ()
d.toString
j.aai(h,d)}w=x.gbZ(0)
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
if(d!=null)d.lN(u,v,q)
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
if(d!=null)d.jY(u,v,q,m,l,k)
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
if(d!=null)d.jY(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lN(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.ar()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jY(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.jY(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
aan(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.iz||u===B.iA){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.iq(h,h,B.aJ,0,B.bS,t,h,0,s,h,B.aJ,u,x===B.iz||x===B.iA)
x=i.a
u=x.c
if(u===B.iz||u===B.iA){x=x.as
x.toString
u=r.a
u=u==null?h:u.geJ()
u.toString
i.aai(x,u)}if(w===8)for(q=r.gbx(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lN(p,q,o);++p}}else if(g)for(q=r.gbx(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.ar()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jY(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbx(0)-1;q>=0;--q){p=0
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
if(g!=null)g.jY(p,q,j,k,l,m);++p}}return r}}
A.bop.prototype={
iI(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cu()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eA(w,v)+(t.b&B.mX[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cu()}x=D.i.eA(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n7(v,u)&B.mX[d])
t.c=u}return w}}
A.avr.prototype={
j(d){var x=this,w=x.a,v=$.cwm().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
oa(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iJ(x*(w!==B.aA?B.ji[w.a]:0))
switch(w.a){case 1:return u.e=new A.zi(new Uint8Array(C.cG(v.iJ(x).h8())))
case 2:return u.e=new A.I1(x===0?"":v.iK(x-1))
case 7:return u.e=new A.zi(new Uint8Array(C.cG(v.iJ(x).h8())))
case 3:return u.e=A.cIn(v,x)
case 4:return u.e=A.cIi(v,x)
case 5:return u.e=A.cIj(v,x)
case 11:return u.e=A.cIo(v,x)
case 12:return u.e=A.cIh(v,x)
case 6:return u.e=new A.CE(new Int8Array(C.cG(J.cwy(D.T.gal(v.h8()),0,x))))
case 8:return u.e=A.cIm(v,x)
case 9:return u.e=A.cIk(v,x)
case 10:return u.e=A.cIl(v,x)
case 0:return null}}}
A.bor.prototype={
bcP(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b4(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Wv(d,w,f)
w+=x}},
Wv(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wx(10)
u=B.RK[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rL[(v<<2&12|p.nK(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kE(4-(s&7))}else if(t===0)throw C.t(A.cq("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cq("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kE(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.MJ[p.nK(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.P9[p.wx(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kE(5)
u=B.rL[p.nK(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oB(d,e,f,r)
f+=r
p.kE(4-(s&7))}else if(t===15)throw C.t(A.cq("TIFFFaxDecoder2"))
else{p.oB(d,e,f,r)
f+=r
p.kE(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.MB[p.nK(2)]
r=u>>>5&2047
p.oB(d,e,f,r)
f+=r
p.kE(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oB(d,e,f,r)
f+=r
p.kE(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bcQ(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b4(x+7,8)
v=C.cb(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.afX()!==1)throw C.t(A.cq("TIFFFaxDecoder3"))
e.Wv(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.afX()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.ac0(q,p,v)
n=v[0]
m=v[1]
l=B.Rv[e.nK(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oB(d,u,r,m-r)}e.kE(7-j)
r=m
q=r}else if(k===1){e.kE(7-j)
i=o+1
h=i+1
if(p){r+=e.MO()
e.f[o]=r
g=e.MN()
e.oB(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.MN()
e.oB(d,u,r,g)
r+=g
e.f[o]=r
r+=e.MO()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oB(d,u,r,f-r)
e.kE(7-j)}else throw C.t(A.cq("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Wv(d,u,a1)
u+=w}},
bcV(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b4(x+7,8)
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
a2.ac0(p,o,v)
m=v[0]
l=v[1]
k=B.Rv[a2.nK(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oB(a3,t,q,l-q)}a2.kE(7-i)
q=l
p=q}else if(j===1){a2.kE(7-i)
h=n+1
g=h+1
if(o){q+=a2.MO()
r[n]=q
f=a2.MN()
a2.oB(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.MN()
a2.oB(a3,t,q,f)
q+=f
r[n]=q
q+=a2.MO()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oB(a3,t,q,e-q)
a2.kE(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nK(3)!==7)throw C.t(A.cq("TIFFFaxDecoder5"))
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
a2.oB(a3,t,q,1);++q
n=h}}}else throw C.t(A.cq("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
MO(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wx(10)
u=B.RK[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rL[(v<<2&12|r.nK(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kE(4-(s&7))}else if(t===0)throw C.t(A.cq("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cq("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kE(10-t)
if((u&1)===0)w=!1}}return x},
MN(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.MJ[r.nK(4)]
u=v>>>5&2047
if(u===100){v=B.P9[r.wx(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kE(5)
v=B.rL[r.nK(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kE(4-(s&7))}else if(t===15)throw C.t(A.cq("TIFFFaxDecoder2"))
else{x+=s&2047
r.kE(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.MB[r.nK(2)]
x+=v>>>5&2047
r.kE(2-(v>>>1&15))}else{x+=u
r.kE(4-(v>>>1&15))}w=!0}}return x},
afX(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wx(12)!==1)throw C.t(A.cq("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wx(x)!==0)throw C.t(A.cq(u))
if(x<4)if(v.wx(8)!==0)throw C.t(A.cq(u))
for(;w=v.wx(8),w!==1;)if(w!==0)throw C.t(A.cq(u))}if(v.at===0)return 1
else return v.nK(1)},
ac0(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oB(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.eA(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cp(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.eA(1,7-(s&7))
J.cp(d.a,d.d+q,(v|t)>>>0);++s}},
wx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kY[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kY[J.K(u,x+j)&255]
else{t=B.kY[J.K(u,x+j)&255]
j=k.r
s=B.kY[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cq("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eA(r&B.mX[q],p)
l=D.i.fU(t&B.zh[n],8-n)
if(o!==0){l=D.i.eA(l,o)|D.i.fU(s&B.zh[o],8-o)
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
s=B.kY[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kY[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cq("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fU(s&B.mX[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eA(s&B.mX[r],-p)|D.i.fU(t&B.zh[q],8-q))>>>0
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
A.avs.prototype={
aH7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cE(d,g,0),e=d.ar()
for(x=h.a,w=0;w<e;++w){v=d.ar()
u=d.ar()
t=B.PS[u]
s=B.ji[u]
r=d.ac()
if(r*s>4)q=d.ac()
else{q=d.d
d.d=q+4}p=new A.avr(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.oa(0)
o=o==null?g:o.H(0)
h.b=o==null?0:o}else if(v===257){o=p.oa(0)
o=o==null?g:o.H(0)
h.c=o==null?0:o}else if(v===262){n=p.oa(0)
m=n==null?g:n.H(0)
if(m==null)m=17
if(m<17)h.d=B.bau[m]
else h.d=B.C3}else if(v===259){o=p.oa(0)
o=o==null?g:o.H(0)
h.e=o==null?0:o}else if(v===258){o=p.oa(0)
o=o==null?g:o.H(0)
h.f=o==null?0:o}else if(v===277){o=p.oa(0)
o=o==null?g:o.H(0)
h.r=o==null?0:o}else if(v===317){o=p.oa(0)
o=o==null?g:o.H(0)
h.z=o==null?0:o}else if(v===339){o=p.oa(0)
n=o==null?g:o.H(0)
h.w=B.bbz[n==null?0:n]}else if(v===320){n=p.oa(0)
if(n!=null){o=J.cY_(D.T.gal(n.rt()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.C4)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.C2)h.y=!0
if(x.aJ(0,324)){h.ax=h.Ch(322)
h.ay=h.Ch(323)
h.ch=h.Oi(324)
h.CW=h.Oi(325)}else{h.ax=h.Oh(322,h.b)
if(!x.aJ(0,278))h.ay=h.Oh(323,h.c)
else{i=h.Ch(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Oi(273)
h.CW=h.Oi(279)}o=h.b
l=h.ax
h.cx=D.i.fS(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fS(l+o-1,o)
h.dx=h.Oh(266,1)
h.dy=h.Ch(292)
h.fr=h.Ch(293)
h.Ch(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.C1
else if(x===4&&h.r===1)h.x=B.bZi
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bZj
else if(x===2)h.x=B.bZk
else h.x=B.uL}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a72
else if(x===4)h.x=B.bZm
else h.x=B.uL}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bZl
break
case 4:if(h.f===1&&h.r===1)h.x=B.C1
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a72
else{if(x.aJ(0,530)){n=x.h(0,530).oa(0)
h.Q=n.H(0)
x=h.as=n.iL(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uL
else if(h.f===8&&h.r===3)h.x=B.bZn}break
default:if(D.i.ah(h.f,8)===0)h.x=B.uL
break}},
h_(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o5,a0=e===B.bW
e=g.f
if(e===1)x=B.eO
else if(e===2)x=B.fd
else{if(e===4)e=B.fe
else if(d&&e===16)e=B.hf
else if(d&&e===32)e=B.hV
else if(d&&e===64)e=B.iZ
else if(a0&&e===8)e=B.j_
else if(a0&&e===16)e=B.j0
else if(a0&&e===32)e=B.j1
else if(e===16)e=B.cT
else e=e===32?B.hW:B.aJ
x=e}w=g.go!=null&&g.d===B.C4
v=w?3:g.r
e=g.b
u=A.iq(f,f,x,0,B.bS,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geJ()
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
g.aMc(a2,u,h,j);++h;++i}++j}return u},
aMc(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.C1){a8.aLX(b0,b1,b2,b3)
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
else if(u===5){w=A.df(new Uint8Array(p),!1,a9,0)
v=A.cJj()
try{J.cY3(v,A.cE(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cp(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.df(new Uint8Array(p),!1,a9,0)
a8.aam(b0,p,w.a)}else if(u===32946)w=A.df(B.iN.zR(b0.F5(0,0,x)),!1,a9,0)
else if(u===8)w=A.df(B.iN.zR(b0.F5(0,0,x)),!1,a9,0)
else if(u===6){a8.aWx(new A.PT().h_(0,y.D.a(b0.F5(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cq("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.o5){u=a8.f
if(u===32){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
d=$.Fz()[0]}else if(u===64)d=w.Td()
else if(u===16){u=w.ar()
r=$.io
d=(r!=null?r:A.jg())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lN(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qs()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qr()[0]}else d=w.ar()
else if(r===32)if(u===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
d=$.m3()[0]}else d=w.ac()
else d=0
if(a8.d===B.C2){u=b1.a
a0=u==null?a9:u.gci()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lN(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qs()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qs()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qr()[0]}else a1=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qr()[0]}else a2=w.ar()}else if(u===32){if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.m3()[0]}else a1=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.m3()[0]}else a2=w.ac()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o5){u=a8.f
if(u===32){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
u=$.Fz()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Td()
else if(u===16){u=w.ar()
r=$.io
a3=(r!=null?r:A.jg())[u]
u=w.ar()
r=$.io
a4=(r!=null?r:A.jg())[u]
u=w.ar()
r=$.io
a5=(r!=null?r:A.jg())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qs()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qs()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qs()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qr()[0]}else a3=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qr()[0]}else a4=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qr()[0]}else a5=w.ar()}else if(r===32){if(u===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m3()[0]}else a3=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m3()[0]}else a4=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m3()[0]}else a5=w.ac()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o5){u=a8.f
if(u===32){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
u=$.Fz()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]
r[0]=w.ac()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Td()
else if(u===16){u=w.ar()
r=$.io
a3=(r!=null?r:A.jg())[u]
u=w.ar()
r=$.io
a4=(r!=null?r:A.jg())[u]
u=w.ar()
r=$.io
a5=(r!=null?r:A.jg())[u]
u=w.ar()
r=$.io
a6=(r!=null?r:A.jg())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jY(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qs()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qs()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qs()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.K(u.a,u.d++)
r=$.pe()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qs()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qr()[0]}else a3=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qr()[0]}else a4=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qr()[0]}else a5=w.ar()
if(a8.w===B.bW){u=w.ar()
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qr()[0]}else a6=w.ar()}else if(r===32){if(u===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m3()[0]}else a3=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m3()[0]}else a4=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m3()[0]}else a5=w.ac()
if(a8.w===B.bW){u=w.ac()
r=$.ih()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.m3()[0]}else a6=w.ac()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a73){a7=A.cQh(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gci()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jY(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cq("Unsupported bitsPerSample: "+u))},
aWx(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dX(v,x,null)
if(u==null)u=new A.fd()
e.u8(v+f,w,u)}},
aLX(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
x=A.df(new Uint8Array(a2*u),!1,a1,0)
a0.aam(a3,q,x.a)}else if(r===5){x=A.df(new Uint8Array(a2*u),!1,a1,0)
A.cJj().amI(0,A.cE(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cp(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.df(new Uint8Array(a2*u),!1,a1,0)
try{A.cA9(a0.dx,a0.ax,a0.ay).bcP(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.df(new Uint8Array(a2*u),!1,a1,0)
try{A.cA9(a0.dx,a0.ax,a0.ay).bcQ(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.df(new Uint8Array(a2*u),!1,a1,0)
try{A.cA9(a0.dx,a0.ax,a0.ay).bcV(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.df(B.iN.zR(a3.F5(0,0,s)),!1,a1,0)
else if(r===32946)x=A.df(B.iN.zR(a3.F5(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cq("Unsupported Compression Type: "+r))
k=new A.bop(x)
j=a4.gci()
a2=a0.y
i=a2?j:0
h=a2?0:j
for(g=t,f=0;f<a0.ay;++f,++g){for(e=v,d=0;d<a0.ax;++d,++e){a2=a4.a
u=a2==null
r=u?a1:a2.b
if(g<(r==null?0:r)){a2=u?a1:a2.a
a2=e>=(a2==null?0:a2)}else a2=!0
if(a2)break
a2=k.iI(1)
u=a4.a
if(a2===0){if(u!=null)u.eX(e,g,i,0,0)}else if(u!=null)u.eX(e,g,h,0,0)}k.c=0}},
aam(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e6(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.pe()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qs()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Oh(d,e){var x=this.a
if(!x.aJ(0,d))return e
x=x.h(0,d).oa(0)
x=x==null?null:x.H(0)
return x==null?0:x},
Ch(d){return this.Oh(d,0)},
Oi(d){var x,w=this.a
if(!w.aJ(0,d))return null
x=w.h(0,d)
w=x.oa(0)
w.toString
return C.zw(x.c,w.gvD(w),!0,y.p)}}
A.Lo.prototype={
M(){return"TiffFormat."+this.b}}
A.lc.prototype={
M(){return"TiffPhotometricType."+this.b}}
A.ti.prototype={
M(){return"TiffImageType."+this.b}}
A.bos.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b6M.prototype={
amI(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bY(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cq("Invalid LZW Data"))
r.adP()
r.d=r.c=0
v=r.Xj()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.adP()
v=r.Xj()
r.as=0
if(v===257)break
J.cp(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aci(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cp(r.r,r.w++,w[s])
r.a81(u,w[r.as-1])}else{r.aci(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cp(r.r,r.w++,w[s])
J.cp(r.r,r.w++,w[r.as-1])
r.a81(u,w[r.as-1])}u=v}v=r.Xj()}},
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
aci(d){var x,w,v,u,t,s,r=this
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
Xj(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fU(t.c,s)&B.aU4[w-9]},
adP(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cu.iu(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.boq.prototype={
ki(d){var x=this,w=A.df(d,!1,null,0)
x.c=w
w=x.Z3(w)
x.a=w
if(w!=null)x.b=A.cxW(A.df(d,!1,null,0))
return x.a},
jw(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.h_(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lu(d,e,f){var x=this,w=A.df(e,!1,null,0)
x.c=w
w=x.Z3(w)
x.a=w
if(w==null)return null
return x.jw(0)},
Z3(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bos(n),l=d.ar()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.ar()
m.d=v
if(v!==42)return o
u=d.ac()
t=A.cE(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.avs(C.O(v,s),B.C3,B.a71,B.bZo)
r.aH7(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ac()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bpH.prototype={
IL(){var x,w=this.a,v=w.qg()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qg()!==2752925)return!1
x=this.b
x.a=w.ar()
x.b=w.ar()
return!0},
nj(d){var x,w,v,u=this,t=null
if(!u.aPH())return t
x=u.b
w=x.a
u.d=A.iq(t,t,B.aJ,0,B.bS,x.b,t,0,4,t,B.aJ,w,!1)
u.aVP()
if(!u.b_t())return t
x=x.w
if(x.length!==0){v=A.df(new C.bU(x),!1,t,0)
x=u.d
x.toString
x.e=A.cxW(v)}return u.d},
aPH(){var x,w,v,u,t=this
if(!t.IL())return!1
t.fr=A.dam()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.aw6(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cMX(x.iA(u))
t.c=u
x.d+=v.d
u.fE(1)
t.c.fE(1)
t.b_C(t.x,t.fr)
t.b_s()
if(!t.b_y(x))return!1
t.b_A()
t.c.fE(1)
t.b_z()
return!0},
b_C(d,e){var x,w,v,u=this,t=u.c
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
b_s(){var x,w,v,u=this,t=u.w,s=u.c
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
u.bB=s
return!0},
b_y(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ej(1,p.fE(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.LZ(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a4Z(d.yK(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cMX(d.yK(q-w,d.d-d.b+w))
return w<q},
b_A(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fE(7)
w=i.c.fE(1)!==0?i.c.Fo(4):0
v=i.c.fE(1)!==0?i.c.Fo(4):0
u=i.c.fE(1)!==0?i.c.Fo(4):0
t=i.c.fE(1)!==0?i.c.Fo(4):0
s=i.c.fE(1)!==0?i.c.Fo(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.z_[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.z1[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.z_[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.z1[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.z_[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.z1[j]}},
b_z(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hY(B.bhA[x][w][v][u])!==0?r.c.fE(8):B.aTv[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fE(1)!==0
r.fx=t
if(t)r.fy=r.c.fE(8)},
b0w(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bB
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
aVP(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ab=j
x=J.kh(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.LC(),new A.LC()],j)
m.D=x
j=m.at
j.toString
x=J.kh(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.aw7(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bB
t.toString
s=B.ye[t]
r=s*u
q=(s/2|0)*j
m.p1=A.df(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.df(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.df(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.df(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.df(new Uint8Array(p),!1,l,0)
m.ry=A.df(new Uint8Array(p),!1,l,0)
k=m.bB
k.toString
o=B.ye[k]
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
x=J.kh(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.aw4()
m.k3=x
k=m.at
k.toString
x=J.kh(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.aw5(j,new Uint8Array(16))}m.bO=x
k=m.at
k.toString
m.k4=C.cb(k,l,!1,y.B)
m.b0w()
A.d9O()
m.e=new A.bpI()
return!0},
b_t(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
j.b_x()
if(!n)n=j.b_B(q,s)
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
D.T.iu(x,0,4,0)
j.y1=0
j.b1G()
u=j.bB
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aOI(k))return!1
u=++j.y2}return!0},
b1G(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.df(a5,!1,a3,40)
w=A.df(a2.ok,!1,a3,584)
v=A.df(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bO
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.q9(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.q9(q,4,w,t)
v.q9(q,4,v,t)}}else{for(r=0;r<16;++r)J.cp(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cp(w.a,w.d+t,129)
J.cp(v.a,v.d+t,129)}if(a5){J.cp(v.a,v.d+-33,129)
J.cp(w.a,w.d+-33,129)
J.cp(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xE(-32,16,p.a)
w.xE(-32,8,p.b)
v.xE(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.vI(t,q,q+21,127)
q=w.a
t=w.d+-33
J.vI(q,t,t+9,127)
t=v.a
q=v.d+-33
J.vI(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cE(x,a3,-16)
l=m.KJ()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.vI(q,k,k+4,t)}else m.xE(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cE(x,a3,B.TA[i])
B.bdv[t[i]].$1(h)
n.toString
q=i*16
a2.aaR(n,new A.mM(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cN_(u,a4,s.c[0])
t.toString
B.bjn[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cE(x,a3,B.TA[i])
n.toString
t=i*16
a2.aaR(n,new A.mM(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cN_(u,a4,s.d)
q.toString
B.PK[q].$1(w)
B.PK[q].$1(v)
q=Math.min(384,384)
g=new A.mM(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tX(g,w)
k.tX(A.cE(g,a3,16),A.cE(w,a3,4))
f=A.cE(g,a3,32)
e=A.cE(w,a3,128)
k.tX(f,e)
k.tX(A.cE(f,a3,16),A.cE(e,a3,4))}else{k===$&&C.a()
k.ast(g,w)}}d=new A.mM(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tX(d,v)
q.tX(A.cE(d,a3,16),A.cE(v,a3,4))
t=A.cE(d,a3,32)
k=A.cE(v,a3,128)
q.tX(t,k)
q.tX(A.cE(t,a3,16),A.cE(k,a3,4))}else{q===$&&C.a()
q.ast(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dY(p.a,0,16,x.h8(),480)
D.T.dY(p.b,0,8,w.h8(),224)
D.T.dY(p.c,0,8,v.h8(),224)}a0=u*16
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
aaR(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bnG(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.kf(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.kf(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.kf(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.kf(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bpK(f,0,w+u,s,t)
A.bpK(f,1,w+v,s,t)
A.bpK(f,2,w-v,s,t)
A.bpK(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.KM(e,f)
break
default:break}},
aNd(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cE(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bB===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a6k(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.azV(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a6l(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.azW(w,k,u)}}else{t=m.R8
x=m.p2
x===$&&C.a()
s=d*8
r=A.cE(x,l,s)
x=m.p3
x===$&&C.a()
q=A.cE(x,l,s)
p=j.d
if(d>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.BY(w,1,k,16,s,v,p)
t.toString
x.BY(r,1,t,8,s,v,p)
x.BY(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bfG(w,k,u,v,p)
t.toString
o=A.cE(r,l,4)
n=A.cE(q,l,4)
x.BX(o,1,t,8,u,v,p)
x.BX(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.BY(w,k,1,16,s,v,p)
t.toString
x.BY(r,t,1,8,s,v,p)
x.BY(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bnZ(w,k,u,v,p)
t.toString
x=4*t
o=A.cE(r,l,x)
n=A.cE(q,l,x)
j.BX(o,t,1,8,u,v,p)
j.BX(n,t,1,8,u,v,p)}}},
aOu(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aNd(x,w.y2);++x}},
aOI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bB
e.toString
x=B.ye[e]
e=g.p4
e.toString
w=x*e
e=g.R8
e.toString
v=(x/2|0)*e
e=g.p1
e===$&&C.a()
u=-w
t=A.cE(e,f,u)
e=g.p2
e===$&&C.a()
s=-v
r=A.cE(e,f,s)
e=g.p3
e===$&&C.a()
q=A.cE(e,f,s)
p=g.y2
e=g.cx
e.toString
o=p*16
n=(p+1)*16
if(d)g.aOu()
if(p!==0){o-=x
g.to=A.cE(t,f,0)
g.x1=A.cE(r,f,0)
g.x2=A.cE(q,f,0)}else{g.to=A.cE(g.p1,f,0)
g.x1=A.cE(g.p2,f,0)
g.x2=A.cE(g.p3,f,0)}e=p<e-1
if(e)n-=x
m=g.as
m.toString
if(n>m)n=m
g.xr=null
if(g.ab!=null&&o<n){m=g.xr=g.aMf(o,n-o)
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
g.b0M(0,o-l,m-h,n-o)}if(e){e=g.p1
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
b0M(d,e,f,g){if(f<=0||g<=0)return!1
this.aNY(e,f,g)
this.aNX(e,f,g)
return!0},
W5(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Pn(d,e,f,g){var x=19077*d
g.m(0,0,this.W5(x+26149*f+-3644112))
g.m(0,1,this.W5(x-6419*e-13320*f+2229552))
g.m(0,2,this.W5(x+33050*e+-4527440))},
P7(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bpU(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Pn(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.Pn(w,a4&255,a4>>>16,b2)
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
j=A.cE(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.cp(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cp(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cp(j.a,j.d+2,h)
J.cp(j.a,j.d+3,255)
n=J.K(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cE(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cp(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cp(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cp(i.a,i.d+2,h)
J.cp(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.K(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cE(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cp(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cp(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cp(k.a,k.d+2,h)
J.cp(k.a,k.d+3,255)
w=J.K(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cE(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cp(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cp(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cp(j.a,j.d+2,h)
J.cp(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cE(b1,e,o)
f.Pn(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cE(b2,e,o)
f.Pn(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aNX(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cE(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.K(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dX(s,u,null);(q==null?new A.fd():q).saL(0,r)}x.d=x.d+o.a}},
aNY(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.df(J.dV(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cE(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cE(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cE(h,k,0)
u=d+f
t=D.i.Y(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cE(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cE(j,k,0)
if(d===0){l.P7(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.P7(j,x,r,q,w,v,A.cE(i,k,-s),i,e)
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
l.P7(A.cE(x,k,-n),x,r,q,w,v,A.cE(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xE(0,e,x)
l.rx.xE(0,t,w)
l.ry.xE(0,t,v);--p}else if((u&1)===0)l.P7(x,k,w,v,w,v,A.cE(i,k,s),k,e)
return p},
aMf(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.ab
w=new A.bqC(x,m,l)
v=x.cu()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge6())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.awp(B.o9,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.aw2(x,s)
s=r.d=J.dV(D.cu.gal(s),0,null)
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
u=new A.amg(r,t,n,u)
u.db=m
w.x=u
u.Gk(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a7J&&n.aWh()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pf(D.T.gal(x),0,null)}else{w.y=!1
w.x.a8c()}}else w.r=1
o.a3=w}n=o.a3
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.IK(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.df(n,!1,null,d*m)},
b_B(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bO
a3===$&&C.a()
w=a3[a1.y1]
v=A.df(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bj0(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.df(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Xg(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b6e(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cp(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Xg(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.il(a4.a,a3)
l=D.i.il(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Xg(a5,a2[2],i+(m&1),x.c,0,v)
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
b6e(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.cp(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cp(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cp(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cp(e.a,e.d+(p+48),u)
p+=64}},
aPM(d,e){var x,w,v,u,t,s
if(d.hY(e[3])===0)x=d.hY(e[4])===0?2:3+d.hY(e[5])
else if(d.hY(e[6])===0)x=d.hY(e[7])===0?5+d.hY(159):7+2*d.hY(165)+d.hY(145)
else{w=d.hY(e[8])
v=2*w+d.hY(e[9+w])
u=B.b3M[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hY(u[s])
x+=3+D.i.ej(8,v)}return x},
Xg(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hY(p[0])===0)return h
for(;d.hY(p[1])===0;){++h
p=e[B.Sl[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.Sl[x]].a
if(d.hY(p[2])===0){p=w[1]
v=1}else{v=this.aPM(d,p)
p=w[2]}u=B.bcg[h]
t=d.b
t===$&&C.a()
s=d.a8x(D.i.Y(t,1))
t=d.b
r=B.RC[t]
d.b=B.Ry[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cp(i.a,i.d+u,t*q)}return 16},
b_x(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bO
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
D.T.iu(l,m,m+4,w)
D.T.iu(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bcs[l[j]][w]
q=B.Qn[o.c.hY(r[0])]
for(;q>0;)q=B.Qn[2*q+o.c.hY(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.T.dY(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hY(142)===0)n=0
else if(o.c.hY(114)===0)n=2
else n=o.c.hY(183)!==0?1:3
x.d=n}}
A.a4Z.prototype={
fE(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eA(this.hY(128),w))>>>0
return x},
Fo(d){var x=this.fE(d)
return this.fE(1)===1?-x:x},
hY(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a8x(D.i.Y(v*d,8))
if(w.b<=126)w.b40()
return x},
a8x(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.n7(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eA(w,t)
return 1}else{s.b=d
return 0}},
b40(){var x,w=this,v=w.b
v===$&&C.a()
x=B.RC[v]
w.b=B.Ry[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bpI.prototype={
a6l(d,e,f){var x,w=A.cE(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.aeM(w,e,f))this.MV(w,e)}},
a6k(d,e,f){var x,w=A.cE(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.aeM(w,1,f))this.MV(w,1)}},
azW(d,e,f){var x,w,v=A.cE(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a6l(v,e,f)}},
azV(d,e,f){var x,w=A.cE(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a6k(w,e,f)}},
bnZ(d,e,f,g,h){var x,w,v=A.cE(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.BX(v,e,1,16,f,g,h)}},
bfG(d,e,f,g,h){var x,w=A.cE(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.BX(w,1,e,16,f,g,h)}},
BY(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cE(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.aeN(h,e,a0,a1))if(this.adq(h,e,a2))this.MV(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cw8()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qq()[255+s+i]
J.cp(h.a,h.d+x,m)
m=$.qq()[255+r+j]
J.cp(h.a,h.d+w,m)
m=$.qq()[255+q+k]
J.cp(h.a,h.d+v,m)
m=$.qq()[255+p-k]
J.cp(h.a,h.d,m)
m=$.qq()[255+o-j]
J.cp(h.a,h.d+e,m)
m=$.qq()[255+n-i]
J.cp(h.a,h.d+u,m)}h.d+=f}},
BX(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cE(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.aeN(k,e,h,i))if(this.adq(k,e,j))this.MV(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cw9()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qq()[255+u+l]
J.cp(k.a,k.d+x,o)
o=$.qq()[255+t+m]
J.cp(k.a,k.d+w,o)
o=$.qq()[255+s-n]
J.cp(k.a,k.d,o)
o=$.qq()[255+r-l]
J.cp(k.a,k.d+e,o)}k.d+=f}},
MV(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cw8()[1020+x-t],r=$.cw9(),q=r[112+D.i.kf(D.i.Y(s+4,3),32)],p=r[112+D.i.kf(D.i.Y(s+3,3),32)]
d.m(0,w,$.qq()[255+v+p])
d.m(0,0,$.qq()[255+u-q])},
adq(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aPE()
return t[255+x-w]>f||t[255+u-v]>f},
aeM(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aPE()[255+w-v]+$.cw7()[255+x-u]<=f},
aeN(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aPE(),o=255+v
if(2*p[255+u-t]+$.cw7()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tX(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.Eu(e,l,0,0,t+n)
A.Eu(e,l,1,0,s+o)
A.Eu(e,l,2,0,s-o)
A.Eu(e,l,3,0,t-n);++w
l+=32}},
bnG(d,e,f,g){this.tX(e,f)
if(g)this.tX(A.cE(e,null,16),A.cE(f,null,4))},
KM(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.Eu(e,0,w,x,v)},
ast(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.KM(d,e)
if(J.K(d.a,d.d+16)!==0)x.KM(A.cE(d,w,16),A.cE(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.KM(A.cE(d,w,32),A.cE(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.KM(A.cE(d,w,48),A.cE(e,w,132))}}
A.bpN.prototype={}
A.bpR.prototype={}
A.bpT.prototype={}
A.a4Y.prototype={}
A.bpS.prototype={}
A.bpJ.prototype={}
A.LC.prototype={}
A.aw4.prototype={}
A.aw6.prototype={}
A.aw5.prototype={}
A.aw7.prototype={}
A.a5_.prototype={
IL(){var x,w=this.b
if(w.iI(8)!==47)return!1
x=this.c
x.f=B.uV
x.a=w.iI(14)+1
x.b=w.iI(14)+1
x.d=w.iI(1)!==0
if(w.iI(3)!==0)return!1
return!0},
nj(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.IL())return r
x=s.c
s.Gk(x.a,x.b,!0)
s.a8c()
w=x.a
s.d=A.iq(r,r,B.aJ,0,B.bS,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Wu(w,v,u,u,s.gb0C()))return r
x=x.w
if(x.length!==0){t=A.df(new C.bU(x),!1,r,0)
x=s.d
x.toString
x.e=A.cxW(t)}return s.d},
a8c(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dV(D.cu.gal(x),0,null)
w.cx=v
return!0},
b1y(d){var x,w,v,u=this,t=u.b,s=t.iI(2),r=u.ay,q=D.i.ej(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.aw3(B.a7I)
u.ax.push(x)
r=B.biK[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iI(3)+2
x.e=t
x.d=u.Gk(A.Ev(x.b,t),A.Ev(x.c,x.e),!1)
break
case 3:w=t.iI(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.Ev(x.b,v)
x.e=v
x.d=u.Gk(w,1,!1)
u.aOf(w,x)
break
case 2:break
default:throw C.t(A.cq("Invalid WebP transform type: "+s))}return!0},
Gk(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iI(1)!==0;){t=C.b([u,v],w)
if(!p.b1y(t))throw C.t(A.cq("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iI(1)!==0){s=x.iI(4)
if(!(s>=1&&s<=11))throw C.t(A.cq("Invalid Color Cache"))}else s=0
if(!p.b1m(u,v,s,f))throw C.t(A.cq("Invalid Huffman Codes"))
if(s>0){x=D.i.ej(1,s)
p.r=x
p.w=new A.bpO(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.Ev(u,r)
p.x=r===0?4294967295:D.i.ej(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Wu(q,u,v,v,null))throw C.t(A.cq("Failed to decode image data."))
p.e=0
return q},
Wu(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fS(a1,a9),a3=D.i.ah(a1,a9),a4=a0.abT(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
l=A.cSp(r[2].xQ(u),o,m,r[3].xQ(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fU(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Nd(o-256)
g=r[4].xQ(u)
if(u.a>=32)u.zi()
f=a0.afE(a9,a0.Nd(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.GF(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fU(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}}}else if(o<x){for(;s<a5;){r=a8[s]
i=D.i.fU(r*506832829>>>0,w.b)
q=w.a
q.$flags&2&&C.I(q)
q[i]=r;++s}r=w.a
q=r[o-280]
a1&2&&C.I(a8)
a8[a5]=q;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fU(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aWh(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aOl(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a8k(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.df(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.K(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aLT(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fS(n,d),l=D.i.ah(n,d),k=o.abT(l,m),j=o.e,i=d*e,h=d*f,g=o.x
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
if(D.i.ah(m,16)===0)o.WW(m)
l=0}}else if(v<280){u=o.Nd(v-256)
t=x[4].xQ(n)
if(n.a>=32)n.zi()
s=o.afE(d,o.Nd(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.WW(m)}if(j<h&&(l&g)>>>0!==0){w=o.GF(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.WW(m)
o.e=j
return!0},
WW(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.df(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.df(t,!1,null,r*w)
u.ax[0].bag(w,w+s,x,v)}u.f=d},
b0D(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a8k(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jY(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a8k(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cu.dY(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bhK(q,p,x,w,x,o)}},
b1m(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iI(1)!==0){x=l.b.iI(3)+2
w=A.Ev(d,x)
v=A.Ev(e,x)
u=w*v
t=l.Gk(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kh(k,y.f)
for(p=0;p<k;++p)q[p]=A.d2t()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b88[n]
if(n===0&&o)m+=D.i.ej(1,f)
if(!l.b1k(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b1k(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iI(1)!==0){x=y.t
w=C.b([0,0],x)
v=C.b([0,0],x)
u=C.b([0,0],x)
t=o.iI(1)+1
w[0]=o.iI(o.iI(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iI(8)
v[1]=1
u[1]=x}s=e.b9v(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iI(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bbG[p]]=o.iI(3)
s=this.b1l(r,d,u)
if(s)s=e.al8(u,d)}return s},
b1l(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cI8()
if(!j.al8(d,19))return!1
x=this.b
if(x.iI(1)!==0){w=2+x.iI(2+2*x.iI(3))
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
o=B.aHI[p]
n=B.aNn[p]
m=x.iI(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Nd(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ej(2+(d&1),x)+this.b.iI(x)+1},
afE(d,e){var x,w
if(e>120)return e-120
else{x=B.b8v[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aOf(d,e){var x,w,v,u,t,s,r=D.i.ej(1,D.i.il(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dV(D.cu.gal(p),0,null)
w=J.dV(D.cu.gal(q),0,null)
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
abT(d,e){var x=this,w=x.GF(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.amg.prototype={
beV(d){return this.aOl(d)}}
A.aw2.prototype={
ara(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fU(x[0],v)+((x[1]&B.zi[v])>>>0)*(B.zi[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fU(x[1],v-32)}return w},
iI(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.ara()
x=B.zi[d]
w.a+=d
w.zi()
return(v&x)>>>0}else throw C.t(A.cq("Not enough data in input."))},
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
A.bpO.prototype={}
A.LD.prototype={
M(){return"VP8LImageTransformType."+this.b}}
A.aw3.prototype={
bhK(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b8s(h,i,i+(e-d)*s)
break
case 0:t.bll(d,e,h,i)
if(e!==t.c){x=i-s
D.cu.dY(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bah(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.Ev(s,t.e)
u=i+w*s-v
D.cu.dY(h,u,u+v,f,i)
t.alN(d,e,f,u,h,i)}else t.alN(d,e,f,g,h,i)
break}},
bag(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.il(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ej(1,r)-1
w=D.i.ej(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cp(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cp(g.a,g.d,r>>>8&255);++g.d}},
alN(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.il(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ej(1,p)-1
w=D.i.ej(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.il(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
bah(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ej(1,e)-1,a0=A.Ev(f,e),a1=D.i.Y(a2,g.e)*a0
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
p=$.qs()
n=p[0]
o[0]=q
m=p[0]
l=$.aPH()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cwb()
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
bll(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bpP(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bpP(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ej(1,w)-1
u=A.Ev(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bpP(f,g,f[g-n])
r=t+1
q=$.cMZ[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cMZ[o.d[r]>>>8&15]
r=p}w=g+x
A.bpP(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b8s(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bqC.prototype={
ge6(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
IK(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge6())return!1
x=B.bjy[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dY(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aLT(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Wu(s,t.a,t.b,w,u.gbeU())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aMG(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aMG(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a58.prototype={
aHa(d,e){var x=this,w=d.cu()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.amh.prototype={}
A.alu.prototype={
a_x(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.iu(w.a,0,128,255)
return!0},
al8(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a_x(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.VA(w,0,0)}u=new Int32Array(e)
if(!s.aVs(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.VA(v,u[v],t))return!1}return s.f===s.e},
b9v(d,e,f,g,h){var x,w,v,u=this
if(!u.a_x(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.VA(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xQ(d){var x,w,v=this,u=d.ara(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.aeP(x))
d.a=t
return v.d[x<<1>>>0]},
VA(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.agB(e,f)
for(w=D.i.eA(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eA(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.agB(D.i.n7(e,f-7),7)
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
o+=t[s]+(D.i.n7(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.aYd(o))l.aYe(o,0)
else if(l.aeP(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
agB(d,e){return D.i.fU((B.TJ[d&15]<<4|B.TJ[D.i.Y(d,4)])>>>0,8-e)},
aYe(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
aeP(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aYd(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aVs(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.Zu.prototype={
h(d,e){return this.a[e]}}
A.SP.prototype={
M(){return"WebPFormat."+this.b}}
A.awp.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.ami.prototype={}
A.awo.prototype={
Eg(d){var x=A.df(d,!1,null,0)
this.b=x
if(!this.abP(x))return!1
return!0},
ki(d){var x,w=this,v=null,u=A.df(d,!1,v,0)
w.b=u
if(!w.abP(u))return v
u=new A.ami(B.o9,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.ak7(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cAt(x,u).IL())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cAr(x,u).IL())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cq("Unknown format for WebP"))}},
jw(d){var x,w,v,u,t=this,s=t.b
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
return t.aaj(s.yK(x,w),d)}w=x.f
if(w===B.uV){u=s.yK(x.ch,x.ay)
s=t.a
s.toString
return A.cAt(u,s).nj(0)}else if(w===B.CC){u=s.yK(x.ch,x.ay)
s=t.a
s.toString
return A.cAr(u,s).nj(0)}return null},
lu(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.ki(e)==null)return o
x=p.a.e
if(!x)return p.jw(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jw(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.go8()
q=t.a
q=q==null?o:q.gdv()
if(q==null)q=B.aJ
v=A.iq(o,o,q,t.y,B.bS,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.CF(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mI(0,o)}}A.cC5(w,t,B.vK,o,o,f.a,f.b,o,o,o,o)
v.mE(w)}return v},
aaj(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.ami(B.o9,t)
if(!this.ak7(d,s))return u
if(s.f===B.o9)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.aaj(d.yK(t,x),e)}else{v=d.yK(s.ch,s.ay)
t=s.f
if(t===B.uV)return A.cAt(v,s).nj(0)
else if(t===B.CC)return A.cAr(v,s).nj(0)}return u},
abP(d){if(d.iK(4)!=="RIFF")return!1
d.ac()
if(d.iK(4)!=="WEBP")return!1
return!0},
ak7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iK(4)
u=d.ac()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aQg(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.CC
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.uV
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ar(s)
o=p.gA(s)
p=p.gA(s)
s=new A.mM(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c15
n=d.ac()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Gq(s)
d.ar()
break
case"ANMF":if(!this.aPd(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iA(u)
d.d=d.d+(m.c-m.d)
m.h8()
break
case"EXIF":e.toString
e.w=d.iK(u)
break
case"XMP ":e.toString
d.iK(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.o9},
aQg(d,e){var x,w,v,u,t=d.cu()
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
aPd(d,e,f){var x,w=d.qg(),v=d.qg()
d.qg()
d.qg()
x=new A.amh(w*2,v*2,d.qg())
x.aHa(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b3w.prototype={
M(){return"IccProfileCompression."+this.b}}
A.ZI.prototype={
bar(){var x,w=this
if(w.b===B.xS)return w.c
x=B.w9.anE(w.c,null)
w.c=x
w.b=B.xS
return x}}
A.akC.prototype={
M(){return"FrameType."+this.b}}
A.nz.prototype={
gja(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aGF(d,e,f,g){var x,w,v,u=this,t=d.gdv(),s=d.go8(),r=d.a
u.aa6(g,e,t,s,r==null?null:r.geJ())
t=d.b
if(t!=null)u.b=C.jW(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jW(t,s,s)}u.gja().push(u)
if(!f){x=d.gja().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mE(A.Pm((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aGD(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jW(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jW(s,x,x)}t.gja().push(t)
if(!e&&d.gja().length>1){w=d.gja().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mE(A.CF((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aGE(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gja().push(i)
if(a6>4)throw C.t(A.cq("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wf
else if(a6===4)a7=E.we
else{x=a6===1?E.Eu:E.Et
a7=x}if(a6===1)a7=E.Eu
else if(a6===2)a7=E.Et
else if(a6===3){if(a7!==E.wf&&a7!==E.Es)a7=E.wf}else if(a6===4)if(a7!==E.Ep&&a7!==E.we&&a7!==E.Eq&&a7!==E.Er)a7=E.we
i.adA(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ii(x.gal(x))
v=J.dV(e,f,null)
if(h===B.eO)b0=D.k.ht(b2*a6/8)
else if(h===B.fd){x=D.k.ht(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fe)x=D.k.ht(x/2)
else{u=E.bDJ.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpb()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.ho(w,r,o,C.avL(v,q,q+s))}if(a6===3&&a7===E.Es)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaA(n)
n.saA(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.Eq)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
n.saA(0,n.gaL(n))
n.saM(k)
n.saN(0,l)
n.saL(0,m)}else if(x&&a7===E.Er)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
n.saA(0,n.gaL(n))
n.saM(m)
n.saN(0,l)
n.saL(0,k)}else if(x&&a7===E.Ep)for(x=i.a,x=x.gaa(x);x.v();){n=x.gR(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaL(n)
n.saA(0,k)
n.saM(l)
n.saN(0,m)
n.saL(0,j)}}},
mE(d){var x=this
if(d==null)d=A.CF(x,!0,!0)
d.z=x.gja().length
if(D.h.gaG(x.gja())!==d)x.gja().push(d)
return d},
CL(){return this.mE(null)},
adA(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Yu(f)
x=!1
if(j==null)if(l)x=w.gdv()===B.eO||w.gdv()===B.fd||w.gdv()===B.fe||w.gdv()===B.aJ||w.gdv()===B.cT
w.aa6(d,e,g,i,x?w.aLp(g,k,i):j)},
aa6(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ht(d*g/8)
w=new A.Pr($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/8)
w=new A.Pr($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ht(d*(g<<1>>>0)/8)
w=new A.Pt($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/4)
w=new A.Pt($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ht(d*1.5):D.k.ht(d/2)
w=new A.Pv($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/2)
w=new A.Pv($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cIq(d,e,g)
else v.a=new A.Pw(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Ps(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Ps(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d33(d,e,g)
break
case 6:v.a=new A.ZR(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.ZP(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.ZQ(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d31(d,e,g)
break
case 10:v.a=A.d32(d,e,g)
break
case 11:v.a=new A.ZO(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gbZ(0)+", "+x.gbx(0)+", "+x.gdv().b+", "+x.go8()+")"},
gbZ(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbx(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdv(){var x=this.a
x=x==null?null:x.gdv()
return x==null?B.aJ:x},
gtq(){var x=this.e
return x==null?this.e=new A.OO(C.O(y.N,y.P)):x},
ayN(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gaa(d){var x=this.a
return x.gaa(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h8(){var x=this.a
x=x==null?null:J.ii(x.gal(x))
return x==null?J.ii(this.gal(0)):x},
go8(){var x=this.a
x=x==null?null:x.geJ()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goZ(){var x=this.a
return(x==null?null:x.geJ())!=null},
glZ(){var x=this.a
x=x==null?null:x.glZ()
return x==null?0:x},
apt(d,e){return d>=0&&e>=0&&d<this.gbZ(0)&&e<this.gbx(0)},
n3(d,e,f,g){var x=this.a
x=x==null?null:x.n3(d,e,f,g)
if(x==null)x=new A.yH(new Uint8Array(0))
return x},
dX(d,e,f){var x=this.a
x=x==null?null:x.dX(d,e,f)
return x==null?new A.fd():x},
n5(d,e){return this.dX(d,e,null)},
jW(d,e){if(d<0||d>=this.gbZ(0)||e<0||e>=this.gbx(0))return new A.fd()
return this.dX(d,e,null)},
axH(d,e,f){switch(f.a){case 0:return this.jW(D.k.H(d),D.k.H(e))
case 1:case 3:return this.axI(d,e)
case 2:return this.axG(d,e)}},
axI(d,e){var x,w,v,u,t,s,r=this,q=D.k.H(d),p=q-(d>=0?0:1),o=p+1
q=D.k.H(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b4k(d-p,e-x)
v=r.jW(p,x)
u=w>=r.gbx(0)?v:r.jW(p,w)
t=o>=r.gbZ(0)?v:r.jW(o,x)
s=o>=r.gbZ(0)||w>=r.gbx(0)?v:r.jW(o,w)
return r.n3(q.$4(v.gaA(v),t.gaA(t),u.gaA(u),s.gaA(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)))},
axG(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.H(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.H(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b4j()
r=c4.jW(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jW(c7,w)
n=q?r:c4.jW(c6,w)
m=w<0
l=m||c8>=c4.gbZ(0)?r:c4.jW(c8,w)
k=c9>=c4.gbZ(0)||m?r:c4.jW(c9,w)
j=c5.$5(t,o.gaA(o),n.gaA(n),l.gaA(l),k.gaA(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaL(o),n.gaL(n),l.gaL(l),k.gaL(k))
f=q?r:c4.jW(c7,x)
e=c8>=c4.gbZ(0)?r:c4.jW(c8,x)
d=c9>=c4.gbZ(0)?r:c4.jW(c9,x)
a0=c5.$5(t,f.gaA(f),r.gaA(r),e.gaA(e),d.gaA(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaL(f),r.gaL(r),e.gaL(e),d.gaL(d))
a4=!p||v>=c4.gbx(0)?r:c4.jW(c7,v)
a5=v>=c4.gbx(0)?r:c4.jW(c6,v)
a6=c8>=c4.gbZ(0)||v>=c4.gbx(0)?r:c4.jW(c8,v)
a7=c9>=c4.gbZ(0)||v>=c4.gbx(0)?r:c4.jW(c9,v)
a8=c5.$5(t,a4.gaA(a4),a5.gaA(a5),a6.gaA(a6),a7.gaA(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaL(a4),a5.gaL(a5),a6.gaL(a6),a7.gaL(a7))
b2=!p||u>=c4.gbx(0)?r:c4.jW(c7,u)
b3=u>=c4.gbx(0)?r:c4.jW(c6,u)
b4=c8>=c4.gbZ(0)||u>=c4.gbx(0)?r:c4.jW(c8,u)
b5=c9>=c4.gbZ(0)||u>=c4.gbx(0)?r:c4.jW(c9,u)
b6=c5.$5(t,b2.gaA(b2),b3.gaA(b3),b4.gaA(b4),b5.gaA(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaL(b2),b3.gaL(b3),b4.gaL(b4),b5.gaL(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n3(D.k.H(c0),D.k.H(c1),D.k.H(c2),D.k.H(c3))},
u8(d,e,f){var x
if(y.C.b(f))if(f.geR(f).geJ()!=null)if(this.goZ()){x=this.a
if(x!=null)x.eX(d,e,f.ge5(f),0,0)
return}x=this.a
if(x!=null)x.jY(d,e,f.gaA(f),f.gaM(),f.gaN(f),f.gaL(f))},
gci(){var x=this.a
x=x==null?null:x.gci()
return x==null?0:x},
mI(d,e){var x=this.a
return x==null?null:x.mI(0,e)},
aw(d){return this.mI(0,null)},
a0E(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdv()
if(a6==null)a6=a2.go8()
x=B.a0_.h(0,a4)
w=!1
if(a4===a2.gdv())if(a6===a2.go8()){v=a2.a
w=(v==null?a3:v.geJ())==null}if(w)return A.CF(a2,!1,!1)
for(w=a2.gja(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a5)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Yu(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.ZI(l,k,new Uint8Array(m.subarray(0,C.vx(0,a3,m.length))))}l=q.w
k=q.r
j=A.iq(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.jW(p,u,u):a3
if(s!=null)s.mE(j)
else s=j
p=j.a
i=p==null?a3:p.geJ()
p=j.a
p=p==null?a3:p.geJ()
h=p==null?a3:p.gdv()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fd()
for(p=j.a,p=p.gaa(p),e=a3,d=0;p.v();){a0=p.gR(p)
a1=A.cSp(D.k.eE(f.ghU()*255),D.k.eE(f.ghI()*255),D.k.eE(f.ghR()*255),0)
if(g.aJ(0,a1)){o=g.h(0,a1)
o.toString
a0.se5(0,o)}else{g.m(0,a1,d)
a0.se5(0,d)
e=A.ql(f,x,h,a6,e)
i.oh(d,e.gaA(e),e.gaM(),e.gaN(e));++d}f.v()}}else{f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fd()
for(p=j.a,p=p.gaa(p);p.v();){A.ql(f,x,a3,a3,p.gR(p))
f.v()}}if(a5)break}s.toString
return s},
mK(d){return this.a0E(d,!1,null)},
a0C(d){return this.a0E(null,!1,d)},
b8F(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dj(d,d.r,d.e,C.G(d).i("dj<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aLp(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cT?w:256
return new A.uE(new Uint8Array(x*f),x,f)
case 4:x=d===B.cT?w:256
return new A.aqn(new Uint16Array(x*f),x,f)
case 5:x=d===B.cT?w:256
return new A.a0X(new Uint32Array(x*f),x,f)
case 6:x=d===B.cT?w:256
return new A.aql(new Int8Array(x*f),x,f)
case 7:x=d===B.cT?w:256
return new A.aqj(new Int16Array(x*f),x,f)
case 8:x=d===B.cT?w:256
return new A.aqk(new Int32Array(x*f),x,f)
case 9:x=d===B.cT?w:256
return new A.aqg(new Uint16Array(x*f),x,f)
case 10:x=d===B.cT?w:256
return new A.aqh(new Float32Array(x*f),x,f)
case 11:x=d===B.cT?w:256
return new A.aqi(new Float64Array(x*f),x,f)}}}
A.mI.prototype={
geJ(){return null}}
A.Pp.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cG(w))
return new A.Pp(w,x.a,x.b,x.c)},
gdv(){return B.hf},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gpb(){return this.a*this.c*2},
gaa(d){return A.czb(this)},
oe(d,e,f,g,h){return A.uJ(A.czb(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gci(){return 1},
gq5(){return!0},
n3(d,e,f,g){var x=new Uint16Array(4),w=new A.NO(x)
x[0]=A.hr(d)
x[1]=A.hr(e)
x[2]=A.hr(f)
x[3]=A.hr(g)
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JE)||f.d!==this)f=A.czb(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=A.hr(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hr(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hr(g)
if(x>2)v[w+2]=A.hr(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hr(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hr(g)
if(x>2){v[w+2]=A.hr(h)
if(x>3)v[w+3]=A.hr(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.Pq.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cG(w))
return new A.Pq(w,x.a,x.b,x.c)},
gdv(){return B.hV},
gal(d){return D.hn.gal(this.d)},
glZ(){return 32},
gaa(d){return A.czc(this)},
oe(d,e,f,g,h){return A.uJ(A.czc(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gci(){return 1},
gpb(){return this.a*this.c*4},
gq5(){return!0},
n3(d,e,f,g){var x=new Float32Array(4),w=new A.NP(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JF)||f.d!==this)f=A.czc(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.ZO.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cG(w))
return new A.ZO(w,x.a,x.b,x.c)},
gdv(){return B.iZ},
gal(d){return D.ho.gal(this.d)},
gA(d){return this.d.byteLength},
glZ(){return 64},
gaa(d){return A.czd(this)},
oe(d,e,f,g,h){return A.uJ(A.czd(this),e,f,g,h)},
gci(){return 1},
gpb(){return this.a*this.c*8},
gq5(){return!0},
n3(d,e,f,g){var x=new Float64Array(4),w=new A.NQ(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JG)||f.d!==this)f=A.czd(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.ZP.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cG(w))
return new A.ZP(w,x.a,x.b,x.c)},
gdv(){return B.j0},
gal(d){return D.jv.gal(this.d)},
gaa(d){return A.cze(this)},
oe(d,e,f,g,h){return A.uJ(A.cze(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gci(){return 32767},
gq5(){return!0},
glZ(){return 16},
gpb(){return this.a*this.c*2},
n3(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Int16Array(4),s=new A.NR(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JH)||f.d!==this)f=A.cze(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
j(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.ZQ.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cG(w))
return new A.ZQ(w,x.a,x.b,x.c)},
gdv(){return B.j1},
gal(d){return D.df.gal(this.d)},
glZ(){return 32},
gpb(){return this.a*this.c*4},
gaa(d){return A.czf(this)},
oe(d,e,f,g,h){return A.uJ(A.czf(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gci(){return 2147483647},
gq5(){return!0},
n3(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Int32Array(4),s=new A.NS(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JI)||f.d!==this)f=A.czf(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
j(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.ZR.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cG(w))
return new A.ZR(w,x.a,x.b,x.c)},
gdv(){return B.j_},
gal(d){return D.jw.gal(this.d)},
gpb(){return this.a*this.c},
gaa(d){return A.czg(this)},
oe(d,e,f,g,h){return A.uJ(A.czg(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gci(){return 127},
gq5(){return!0},
glZ(){return 8},
n3(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Int8Array(4),s=new A.NT(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JJ)||f.d!==this)f=A.czg(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
j(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.Pr.prototype={
bov(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.co()
this.d=x},
pK(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cG(v))}x=w.f
x=x==null?null:x.eb(0)
return new A.Pr(v,w.e,x,w.a,w.b,w.c)},
gdv(){return B.eO},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gci(){var x=this.f
x=x==null?null:x.gci()
return x==null?1:x},
gq5(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glZ(){return 1},
gaa(d){return A.a1m(this)},
oe(d,e,f,g,h){return A.uJ(A.a1m(this),e,f,g,h)},
n3(d,e,f,g){var x=new A.NV(4,0)
x.hK(D.k.H(d),D.k.H(e),D.k.H(f),D.k.H(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JK)||f.f!==this)f=A.a1m(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1m(w):x).fZ(0,d,e)
w.r.k5(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1m(w):x).fZ(0,d,e)
w.r.jZ(f,g,h)},
jY(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1m(w):x).fZ(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
gpb(){return this.e},
geJ(){return this.f}}
A.Ps.prototype={
pK(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cG(v))
x=w.e
x=x==null?null:x.eb(0)
return new A.Ps(v,x,w.a,w.b,w.c)},
gdv(){return B.cT},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gci(){var x=this.e
x=x==null?null:x.gci()
return x==null?65535:x},
gpb(){return this.a*this.c*2},
gaa(d){return A.czh(this)},
oe(d,e,f,g,h){return A.uJ(A.czh(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gq5(){return!0},
n3(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Uint16Array(4),s=new A.NW(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JL)||f.d!==this)f=A.czh(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
j(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
geJ(){return this.e}}
A.Pt.prototype={
bow(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.co()
this.d=x},
pK(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cG(v))}x=w.f
x=x==null?null:x.eb(0)
return new A.Pt(v,w.e,x,w.a,w.b,w.c)},
gdv(){return B.fd},
glZ(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
gaa(d){return A.a1n(this)},
oe(d,e,f,g,h){return A.uJ(A.a1n(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gci(){var x=this.f
x=x==null?null:x.gci()
return x==null?3:x},
gq5(){return!1},
n3(d,e,f,g){var x=new A.NX(4,0)
x.hK(D.k.H(d),D.k.H(e),D.k.H(f),D.k.H(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JM)||f.f!==this)f=A.a1n(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1n(w):x).fZ(0,d,e)
w.r.k6(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1n(w):x).fZ(0,d,e)
w.r.jZ(f,g,h)},
jY(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1n(w):x).fZ(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
gpb(){return this.e},
geJ(){return this.f}}
A.Pu.prototype={
pK(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cG(w))
return new A.Pu(w,x.a,x.b,x.c)},
gdv(){return B.hW},
gal(d){return D.cu.gal(this.d)},
gpb(){return this.a*this.c*4},
glZ(){return 32},
gci(){return 4294967295},
gaa(d){return A.czi(this)},
oe(d,e,f,g,h){return A.uJ(A.czi(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gq5(){return!0},
n3(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Uint32Array(4),s=new A.NY(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JN)||f.d!==this)f=A.czi(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
j(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){}}
A.Pv.prototype={
box(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.co()
this.d=x},
pK(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cG(v))}x=w.f
x=x==null?null:x.eb(0)
return new A.Pv(v,w.e,x,w.a,w.b,w.c)},
gdv(){return B.fe},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
gaa(d){return A.a1o(this)},
oe(d,e,f,g,h){return A.uJ(A.a1o(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gci(){var x=this.f
x=x==null?null:x.gci()
return x==null?15:x},
gq5(){return!1},
glZ(){return 4},
n3(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new A.NZ(4,new Uint8Array(2))
t.hK(x,w,v,u)
x=t
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JO)||f.e!==this)f=A.a1o(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1o(w):x).fZ(0,d,e)
w.r.k7(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1o(w):x).fZ(0,d,e)
w.r.jZ(f,g,h)},
jY(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1o(w):x).fZ(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){},
gpb(){return this.e},
geJ(){return this.f}}
A.Pw.prototype={
pK(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cG(v))
x=w.e
x=x==null?null:x.eb(0)
return new A.Pw(v,x,w.a,w.b,w.c)},
gdv(){return B.aJ},
gal(d){return D.T.gal(this.d)},
gpb(){return this.a*this.c},
glZ(){return 8},
gaa(d){return A.be0(this)},
oe(d,e,f,g,h){return A.uJ(A.be0(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gci(){var x=this.e
x=x==null?null:x.gci()
return x==null?255:x},
gq5(){return!1},
n3(d,e,f,g){var x=A.d__(D.k.H(D.k.au(d,0,255)),D.k.H(D.k.au(e,0,255)),D.k.H(D.k.au(f,0,255)),D.k.H(D.k.au(g,0,255)))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JP)||f.d!==this)f=A.be0(this)
f.fZ(0,d,e)
return f},
n5(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jY(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
j(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mI(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.ql(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.au(C.cf(k.gaA(k)),0,255)
j=m.d
D.T.iu(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.au(C.cf(k.gaA(k)),0,255)
w=j?0:D.i.au(C.cf(k.gaM()),0,255)
v=J.cEK(D.T.gal(m.d),0,null)
D.dx.iu(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.au(C.cf(k.gaA(k)),0,255)
w=j?0:D.i.au(C.cf(k.gaM()),0,255)
u=j?0:D.i.au(C.cf(k.gaN(k)),0,255)
t=j?0:D.i.au(C.cf(k.gaL(k)),0,255)
s=J.pf(D.T.gal(m.d),0,null)
D.cu.iu(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.au(C.cf(k.gaA(k)),0,255)
w=j?0:D.i.au(C.cf(k.gaM()),0,255)
u=j?0:D.i.au(C.cf(k.gaN(k)),0,255)
for(r=A.be0(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.H(D.i.au(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geJ(){return this.e}}
A.amj.prototype={
M(){return"Interpolation."+this.b}}
A.bcT.prototype={}
A.aqg.prototype={
eb(d){return new A.aqg(new Uint16Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdv(){return B.hf},
gci(){return 1},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hr(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hr(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hr(f)
if(v>2)x[d+2]=A.hr(g)}},
od(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
mr(d){var x=this.c[d*this.b],w=$.io
return(w!=null?w:A.jg())[x]},
mp(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.io
return(x!=null?x:A.jg())[w]},
mo(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.io
return(x!=null?x:A.jg())[w]},
nA(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.io
return(x!=null?x:A.jg())[w]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.aqh.prototype={
eb(d){return new A.aqh(new Float32Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.hn.gal(this.c)},
gdv(){return B.hV},
gci(){return 1},
ew(d,e,f,g){var x,w=this.b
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
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.aqi.prototype={
eb(d){return new A.aqi(new Float64Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.ho.gal(this.c)},
gdv(){return B.iZ},
gci(){return 1},
ew(d,e,f,g){var x,w=this.b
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
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.aqj.prototype={
eb(d){return new A.aqj(new Int16Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.jv.gal(this.c)},
gdv(){return B.j0},
gci(){return 32767},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.aqk.prototype={
eb(d){return new A.aqk(new Int32Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.df.gal(this.c)},
gdv(){return B.j1},
gci(){return 2147483647},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.aql.prototype={
eb(d){return new A.aql(new Int8Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.jw.gal(this.c)},
gdv(){return B.j_},
gci(){return 127},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.aqn.prototype={
eb(d){return new A.aqn(new Uint16Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdv(){return B.cT},
gci(){return 65535},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.a0X.prototype={
eb(d){return new A.a0X(new Uint32Array(C.cG(this.c)),this.a,this.b)},
gal(d){return D.cu.gal(this.c)},
gdv(){return B.hW},
gci(){return 4294967295},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
od(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mr(d){return this.c[d*this.b]},
mp(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mo(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nA(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.uE.prototype={
eb(d){return A.cK6(this)},
gal(d){return D.T.gal(this.c)},
gdv(){return B.aJ},
gci(){return 255},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oh(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
LI(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.H(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.H(f)
if(v>2){x[d+2]=D.i.H(g)
if(v>3)x[d+3]=D.i.H(h)}}},
od(d,e,f){var x=this.b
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
nA(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rN(d,e){return this.ew(0,d,0,e)},
rM(d,e){return this.ew(0,d,1,e)},
rL(d,e){return this.ew(0,d,2,e)},
rK(d,e){return this.ew(0,d,3,e)}}
A.JE.prototype={
eb(d){var x=this
return new A.JE(x.a,x.b,x.c,x.d)},
gdv(){return B.hf},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 1},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hr(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hr(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hr(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hr(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.io
w=(x!=null?x:A.jg())[w]}else w=0
return w},
saL(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.hr(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghU(){return this.gaA(0)/1},
shU(d){this.saA(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi_(){return this.gaL(0)/1},
si_(d){this.saL(0,d)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
if(x.d.c>0){x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
jZ(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hr(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hr(e)
if(t>2)u[v.c+2]=A.hr(f)}}},
hK(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hr(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hr(e)
if(t>2){u[v.c+2]=A.hr(f)
if(t>3)u[v.c+3]=A.hr(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JE){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JF.prototype={
eb(d){var x=this
return new A.JF(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 1},
gdv(){return B.hV},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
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
ghU(){return this.gaA(0)/1},
shU(d){this.saA(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi_(){return this.gaL(0)/1},
si_(d){this.saL(0,d)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x=this.d,w=x.d,v=this.c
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
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JF){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JG.prototype={
eb(d){var x=this
return new A.JG(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 1},
gdv(){return B.iZ},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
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
ghU(){return this.gaA(0)/1},
shU(d){this.saA(0,d)},
ghI(){return this.gaM()/1},
shI(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi_(){return this.gaL(0)/1},
si_(d){this.saL(0,d)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x=this.d,w=x.d,v=this.c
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
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JG){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JH.prototype={
eb(d){var x=this
return new A.JH(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 32767},
gdv(){return B.j0},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
w=D.k.H(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghU(){return this.gaA(0)/32767},
shU(d){this.saA(0,d*32767)},
ghI(){return this.gaM()/32767},
shI(d){this.saM(d*32767)},
ghR(){return this.gaN(0)/32767},
shR(d){this.saN(0,d*32767)},
gi_(){return this.gaL(0)/32767},
si_(d){this.saL(0,d*32767)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JH){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JI.prototype={
eb(d){var x=this
return new A.JI(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 2147483647},
gdv(){return B.j1},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
w=D.k.H(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghU(){return this.gaA(0)/2147483647},
shU(d){this.saA(0,d*2147483647)},
ghI(){return this.gaM()/2147483647},
shI(d){this.saM(d*2147483647)},
ghR(){return this.gaN(0)/2147483647},
shR(d){this.saN(0,d*2147483647)},
gi_(){return this.gaL(0)/2147483647},
si_(d){this.saL(0,d*2147483647)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JI){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JJ.prototype={
eb(d){var x=this
return new A.JJ(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 127},
gdv(){return B.j_},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
w=D.k.H(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghU(){return this.gaA(0)/127},
shU(d){this.saA(0,d*127)},
ghI(){return this.gaM()/127},
shI(d){this.saM(d*127)},
ghR(){return this.gaN(0)/127},
shR(d){this.saN(0,d*127)},
gi_(){return this.gaL(0)/127},
si_(d){this.saL(0,d*127)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JJ){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.be_.prototype={
v(){var x=this,w=x.a
if(w.gie(w)+1>x.d){w.fZ(0,x.b,w.giy(w)+1)
return w.giy(w)<=x.e}return w.v()},
gR(d){return this.a}}
A.JK.prototype={
eb(d){var x=this
return new A.JK(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geJ(){return this.f.f},
gci(){return this.f.gci()},
gdv(){return B.eO},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
YI(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fU(x[w],v)&1},
ot(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.YI(0,d):0
else x=w.od(0,this.YI(0,0),d)
return x},
k5(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.au(D.k.H(e),0,1)
s=B.ba_[w]
v=D.i.eA(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ot(e)},
m(d,e,f){return this.k5(e,f)},
ge5(d){return this.YI(0,0)},
se5(d,e){this.k5(0,e)},
gaA(d){return this.ot(0)},
saA(d,e){this.k5(0,e)},
gaM(){return this.ot(1)},
saM(d){this.k5(1,d)},
gaN(d){return this.ot(2)},
saN(d,e){this.k5(2,e)},
gaL(d){return this.ot(3)},
saL(d,e){this.k5(3,e)},
ghU(){return this.ot(0)/this.f.gci()},
shU(d){this.k5(0,d*this.f.gci())},
ghI(){return this.ot(1)/this.f.gci()},
shI(d){this.k5(1,d*this.f.gci())},
ghR(){return this.ot(2)/this.f.gci()},
shR(d){this.k5(2,d*this.f.gci())},
gi_(){return this.ot(3)/this.f.gci()},
si_(d){this.k5(3,d*this.f.gci())},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.k5(0,e.gaA(e))
x.k5(1,e.gaM())
x.k5(2,e.gaN(e))
x.k5(3,e.gaL(e))},
jZ(d,e,f){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2)x.k5(2,f)}}},
hK(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2){x.k5(2,f)
if(w>3)x.k5(3,g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JK){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gA(e)!==v)return!1
if(u.ot(0)!==x.h(e,0))return!1
if(v>1){if(u.ot(1)!==x.h(e,1))return!1
if(v>2){if(u.ot(2)!==x.h(e,2))return!1
if(v>3)if(u.ot(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.f}}
A.JL.prototype={
eb(d){var x=this
return new A.JL(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geJ(){return this.d.e},
gci(){return this.d.gci()},
gdv(){return B.cT},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
c1(d,e){var x=this.d,w=x.e
if(w!=null)x=w.od(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c1(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.H(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mr(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mp(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mo(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nA(x.d[this.c])
return x},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghU(){return this.gaA(0)/this.d.gci()},
shU(d){this.saA(0,d*this.d.gci())},
ghI(){return this.gaM()/this.d.gci()},
shI(d){this.saM(d*this.d.gci())},
ghR(){return this.gaN(0)/this.d.gci()},
shR(d){this.saN(0,d*this.d.gci())},
gi_(){return this.gaL(0)/this.d.gci()},
si_(d){this.saL(0,d*this.d.gci())},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JL){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gA(e)!==v)return!1
if(u.c1(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c1(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c1(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c1(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JM.prototype={
eb(d){var x=this
return new A.JM(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geJ(){return this.f.f},
gci(){return this.f.gci()},
gdv(){return B.fd},
gal4(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gal4()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gal4()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
YJ(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fU(x[w],v)&3},
ou(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.YJ(0,d):0
else x=w.od(0,this.YJ(0,0),d)
return x},
k6(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.au(D.k.H(e),0,3)
s=B.aFb[D.i.Y(w,1)]
v=D.i.eA(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ou(e)},
m(d,e,f){return this.k6(e,f)},
ge5(d){return this.YJ(0,0)},
se5(d,e){this.k6(0,e)},
gaA(d){return this.ou(0)},
saA(d,e){this.k6(0,e)},
gaM(){return this.ou(1)},
saM(d){this.k6(1,d)},
gaN(d){return this.ou(2)},
saN(d,e){this.k6(2,e)},
gaL(d){return this.ou(3)},
saL(d,e){this.k6(3,e)},
ghU(){return this.ou(0)/this.f.gci()},
shU(d){this.k6(0,d*this.f.gci())},
ghI(){return this.ou(1)/this.f.gci()},
shI(d){this.k6(1,d*this.f.gci())},
ghR(){return this.ou(2)/this.f.gci()},
shR(d){this.k6(2,d*this.f.gci())},
gi_(){return this.ou(3)/this.f.gci()},
si_(d){this.k6(3,d*this.f.gci())},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.k6(0,e.gaA(e))
x.k6(1,e.gaM())
x.k6(2,e.gaN(e))
x.k6(3,e.gaL(e))},
jZ(d,e,f){var x=this,w=x.f.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2)x.k6(2,f)}}},
hK(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2){x.k6(2,f)
if(w>3)x.k6(3,g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JM){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gA(e)!==v)return!1
if(u.ou(0)!==x.h(e,0))return!1
if(v>1){if(u.ou(1)!==x.h(e,1))return!1
if(v>2){if(u.ou(2)!==x.h(e,2))return!1
if(v>3)if(u.ou(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.f}}
A.JN.prototype={
eb(d){var x=this
return new A.JN(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geJ(){return null},
gci(){return 4294967295},
gdv(){return B.hW},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
w=D.k.H(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.gaA(0)},
se5(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghU(){return this.gaA(0)/4294967295},
shU(d){this.saA(0,d*4294967295)},
ghI(){return this.gaM()/4294967295},
shI(d){this.saM(d*4294967295)},
ghR(){return this.gaN(0)/4294967295},
shR(d){this.saN(0,d*4294967295)},
gi_(){return this.gaL(0)/4294967295},
si_(d){this.saL(0,d*4294967295)},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
jZ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JN){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.JO.prototype={
eb(d){var x=this
return new A.JO(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geJ(){return this.e.f},
gci(){return this.e.gci()},
gdv(){return B.fe},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v,u=this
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
YK(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fU(x[w],v)&15},
ov(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.YK(0,d):0
else x=w.od(0,this.YK(0,0),d)
return x},
k7(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.au(D.k.H(e),0,15)
s=w===4?15:240
v=D.i.eA(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ov(e)},
m(d,e,f){return this.k7(e,f)},
ge5(d){return this.YK(0,0)},
se5(d,e){this.k7(0,e)},
gaA(d){return this.ov(0)},
saA(d,e){this.k7(0,e)},
gaM(){return this.ov(1)},
saM(d){this.k7(1,d)},
gaN(d){return this.ov(2)},
saN(d,e){this.k7(2,e)},
gaL(d){return this.ov(3)},
saL(d,e){this.k7(3,e)},
ghU(){return this.ov(0)/this.e.gci()},
shU(d){this.k7(0,d*this.e.gci())},
ghI(){return this.ov(1)/this.e.gci()},
shI(d){this.k7(1,d*this.e.gci())},
ghR(){return this.ov(2)/this.e.gci()},
shR(d){this.k7(2,d*this.e.gci())},
gi_(){return this.ov(3)/this.e.gci()},
si_(d){this.k7(3,d*this.e.gci())},
gjd(){return A.k8(this)},
hJ(d,e){var x=this
x.k7(0,e.gaA(e))
x.k7(1,e.gaM())
x.k7(2,e.gaN(e))
x.k7(3,e.gaL(e))},
jZ(d,e,f){var x=this,w=x.e.c
if(w>0){x.k7(0,d)
if(w>1){x.k7(1,e)
if(w>2)x.k7(2,f)}}},
hK(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k7(0,d)
if(w>1){x.k7(1,e)
if(w>2){x.k7(2,f)
if(w>3)x.k7(3,g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JO){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){v=u.e.c
x=J.ar(e)
if(x.gA(e)!==v)return!1
if(u.ov(0)!==x.h(e,0))return!1
if(v>1){if(u.ov(1)!==x.h(e,1))return!1
if(v>2){if(u.ov(2)!==x.h(e,2))return!1
if(v>3)if(u.ov(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.e}}
A.JP.prototype={
eb(d){var x=this
return new A.JP(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geJ(){return this.d.e},
gci(){return this.d.gci()},
gdv(){return B.aJ},
gie(d){return this.a},
giy(d){return this.b},
fZ(d,e,f){var x,w,v=this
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
c1(d,e){var x=this.d,w=x.e
if(w!=null)x=w.od(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c1(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.H(D.k.au(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.d.d[this.c]},
se5(d,e){var x=this.d.d,w=this.c,v=D.k.H(D.k.au(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mr(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(D.k.au(e,0,255))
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
x=D.k.H(D.k.au(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.H(D.k.au(d,0,255))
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
x=D.k.H(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.H(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaL(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nA(w.d[x.c])
return w},
saL(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.H(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.H(D.k.au(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghU(){return this.gaA(0)/this.d.gci()},
shU(d){this.saA(0,d*this.d.gci())},
ghI(){return this.gaM()/this.d.gci()},
shI(d){this.saM(d*this.d.gci())},
ghR(){return this.gaN(0)/this.d.gci()},
shR(d){this.saN(0,d*this.d.gci())},
gi_(){return this.gaL(0)/this.d.gci()},
si_(d){this.saL(0,d*this.d.gci())},
gjd(){return this.d.c===2?this.gaA(0):A.k8(this)},
hJ(d,e){var x=this
if(x.d.e!=null)x.se5(0,e.ge5(e))
else{x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
jZ(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hK(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gaa(d){return new A.iA(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JP){x=C.a1(u,C.G(u).i("C.E"))
x=C.be(x)
w=C.a1(e,C.G(e).i("C.E"))
return x===C.be(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gA(e)!==v)return!1
if(u.c1(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c1(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c1(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c1(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a1(this,C.G(this).i("C.E"))
return C.be(x)},
mK(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geR(d){return this.d}}
A.fd.prototype={
eb(d){return new A.fd()},
geR(d){return $.cUe()},
gie(d){return 0},
giy(d){return 0},
gA(d){return 0},
gci(){return 0},
gdv(){return B.aJ},
geJ(){return null},
h(d,e){return 0},
m(d,e,f){},
ge5(d){return 0},
se5(d,e){},
gaA(d){return 0},
saA(d,e){},
gaM(){return 0},
saM(d){},
gaN(d){return 0},
saN(d,e){},
gaL(d){return 0},
saL(d,e){},
ghU(){return 0},
shU(d){},
ghI(){return 0},
shI(d){},
ghR(){return 0},
shR(d){},
gi_(){return 0},
si_(d){},
gjd(){return 0},
hJ(d,e){},
jZ(d,e,f){},
hK(d,e,f,g){},
fZ(d,e,f){},
gR(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fd},
gu(d){return 0},
gaa(d){return new A.iA(this)},
mK(d){return this},
$iej:1,
$iee:1}
A.b0a.prototype={
M(){return"FlipDirection."+this.b}}
A.ZS.prototype={
j(d){return"ImageException: "+this.a},
$icW:1}
A.mM.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cp(this.a,this.d+e,f)
return f},
q9(d,e,f,g){var x=this.a,w=J.e6(x),v=this.d+d
if(f instanceof A.mM)w.dY(x,v,v+e,f.a,f.d+g)
else w.dY(x,v,v+e,y.L.a(f),g)},
xE(d,e,f){return this.q9(d,e,f,0)},
bj0(d,e,f){var x=this.a,w=this.d+d
J.vI(x,w,w+e,f)},
V4(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.df(x.a,x.e,d,w+e)},
iA(d){return this.V4(d,0,null)},
yK(d,e){return this.V4(d,0,e)},
LZ(d,e){return this.V4(d,e,null)},
cu(){return J.K(this.a,this.d++)},
iJ(d){var x=this.iA(d)
this.d=this.d+(x.c-x.d)
return x},
iK(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.ic(x,0,null)
x.push(t)}throw C.t(A.cq("EOF reached without finding string terminator (length: "+C.D(d)+")"))}return C.ic(s.iJ(d).h8(),0,null)},
Kq(){return this.iK(null)},
arv(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.ic(s,0,null)}return C.ic(s,0,null)},
blQ(){return this.arv(256)},
blR(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Fc(!0).BP(s,0,null,!0)
s.push(u)}return D.bf.a0Y(0,s,!0)},
ar(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qg(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ac(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Td(){return A.dn3(this.a3Y())},
a3Y(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ej(w,56)|D.i.ej(v,48)|D.i.ej(u,40)|D.i.ej(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ej(p,56)|D.i.ej(q,48)|D.i.ej(r,40)|D.i.ej(s,32)|t<<24|u<<16|v<<8|w)>>>0},
F5(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.asp(e,f)
x=w.b+w.d+e
return J.aPS(v,x,f<=0?w.c:x+f)},
dW(d){return this.F5(0,0,0)},
asp(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dV(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aPS(u,x,x+v)
return new Uint8Array(C.cG(x))},
h8(){return this.asp(0,null)},
KJ(){var x=this.a
if(y.D.b(x))return J.pf(D.T.gal(x),x.byteOffset+this.d,null)
return J.pf(D.T.gal(this.h8()),0,null)}}
A.aq1.prototype={
bb(d){var x,w,v=this
if(v.a===v.c.length)v.aOe()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
ll(d){var x,w,v,u,t=this,s=J.bY(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.ab9(w-u)
D.T.ho(v,x,w,d)
t.a+=s},
kg(d){var x=this
if(x.b){x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)},
ix(d){var x=this
if(x.b){x.bb(D.i.Y(d,24)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,24)&255)},
bon(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dV(D.hn.gal(v),0,null)
if(w.b){w.bb(x[3])
w.bb(x[2])
w.bb(x[1])
w.bb(x[0])
return}w.bb(x[0])
w.bb(x[1])
w.bb(x[2])
w.bb(x[3])},
boo(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dV(D.ho.gal(v),0,null)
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
ab9(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.ho(u,0,v,w)
this.c=u},
aOe(){return this.ab9(null)},
gA(d){return this.a}}
A.Ra.prototype={
H(d){var x=this.b
return x===0?0:D.i.fS(this.a,x)},
ru(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Ra&&this.a===e.a&&this.b===e.b},
gu(d){return C.aH(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mM)","A(rl,A,A)","A([A])","~(D_,w<A>)","~(A,A,A,A,A,dX)","~(o,qM)","~(A)","w<A>(w<A>{level:A?,windowBits:A})","~(A,kH)","D_(A)"])
A.b3C.prototype={
$2(d,e){var x=A.cIg(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b3D.prototype={
$2(d,e){var x=e.eb(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b3E.prototype={
$2(d,e){var x=A.cIg(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aS3.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hK(x.ch.mr(d),x.ch.mp(d),x.ch.mo(d),x.ch.nA(d))}else w.hK(d,e,f,g)
w.v();++u.a}},
$S:962}
A.aZw.prototype={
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
$S:963}
A.b54.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cu(),r=t.cu()
t=this.a
if(!t.d.y.aJ(0,s))throw C.t(A.cq("Invalid Component in SOS block"))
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
A.beo.prototype={
$1(d){return d!==""},
$S:7}
A.bpU.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:138}
A.b4k.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:964}
A.b4j.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:965};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.ayC.prototype,"gber",0,1,null,["$3$level$windowBits","$1"],["anB","qX"],7,0,0)
x(A.kH.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.zi.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.I6.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.wH.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.I2.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.CE.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.I5.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.I3.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
x(A.I4.prototype,"gvD",1,0,function(){return[0]},["$1","$0"],["iL","H"],2,0,0)
var s
w(s=A.amp.prototype,"gaLV","aLW",3)
w(s,"gaLY","aLZ",3)
w(s,"gaM_","aM0",3)
w(s,"gaLP","aLQ",3)
w(s,"gaLR","aLS",3)
v(A,"dnm","d9U",0)
v(A,"dnf","d9M",0)
v(A,"dnd","d9K",0)
v(A,"dnk","d9S",0)
v(A,"dnl","d9T",0)
v(A,"dnj","d9R",0)
v(A,"dni","d9Q",0)
v(A,"dnh","d9P",0)
v(A,"dno","d9W",0)
v(A,"dnn","d9V",0)
v(A,"dng","d9N",0)
v(A,"dne","d9L",0)
v(A,"dnz","da6",0)
v(A,"dnx","da4",0)
v(A,"dnp","d9X",0)
v(A,"dnr","d9Z",0)
v(A,"dnq","d9Y",0)
v(A,"dns","da_",0)
v(A,"dnA","da7",0)
v(A,"dny","da5",0)
v(A,"dnt","da0",0)
v(A,"dnu","da1",0)
v(A,"dnv","da2",0)
v(A,"dnw","da3",0)
u(A.a5_.prototype,"gb0C","b0D",6)
u(A.amg.prototype,"gbeU","beV",6)
t(A,"cD7",3,null,["$3"],["da8"],1,0)
t(A,"dnB",3,null,["$3"],["da9"],1,0)
t(A,"dnG",3,null,["$3"],["dae"],1,0)
t(A,"dnH",3,null,["$3"],["daf"],1,0)
t(A,"dnI",3,null,["$3"],["dag"],1,0)
t(A,"dnJ",3,null,["$3"],["dah"],1,0)
t(A,"dnK",3,null,["$3"],["dai"],1,0)
t(A,"dnL",3,null,["$3"],["daj"],1,0)
t(A,"dnM",3,null,["$3"],["dak"],1,0)
t(A,"dnN",3,null,["$3"],["dal"],1,0)
t(A,"dnC",3,null,["$3"],["daa"],1,0)
t(A,"dnD",3,null,["$3"],["dab"],1,0)
t(A,"dnE",3,null,["$3"],["dac"],1,0)
t(A,"dnF",3,null,["$3"],["dad"],1,0)
t(A,"dnR",6,null,["$6"],["daG"],4,0)
t(A,"dnS",6,null,["$6"],["daH"],4,0)
t(A,"dnQ",6,null,["$6"],["daF"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.b3m,A.brC,A.brD,A.aW6,A.tu,A.bPH,A.chQ,A.b4u,A.brB,A.ayC,A.b4B,A.bcj,A.iA,A.uf,A.aCn,A.ajq,A.qM,A.kH,A.aS4,A.G2,A.aVT,A.aVP,A.ajy,A.aZu,A.ajz,A.ajA,A.ajB,A.YA,A.aGD,A.Zm,A.Zn,A.akM,A.b3y,A.alL,A.ag7,A.HN,A.b50,A.D_,A.b52,A.TO,A.amo,A.b56,A.b57,A.amp,A.a1s,A.bem,A.xl,A.R2,A.bf4,A.R1,A.bf6,A.arq,A.art,A.a1G,A.a1F,A.R3,A.arx,A.t1,A.avo,A.bop,A.avr,A.bor,A.avs,A.bos,A.b6M,A.bpH,A.a4Z,A.bpI,A.bpN,A.bpR,A.bpT,A.a4Y,A.bpS,A.bpJ,A.LC,A.aw4,A.aw6,A.aw5,A.aw7,A.a5_,A.aw2,A.bpO,A.aw3,A.bqC,A.a58,A.alu,A.Zu,A.awp,A.ZI,A.bcT,A.be_,A.ZS,A.mM,A.aq1,A.Ra])
w(A.cnp,A.brC)
w(A.cnq,A.brD)
x(C.hA,[A.Tj,A.afb,A.aTk,A.nv,A.aeU,A.ny,A.mD,A.OS,A.Ha,A.u4,A.Pg,A.QS,A.a1q,A.Dv,A.Dw,A.uM,A.oU,A.Lo,A.lc,A.ti,A.LD,A.SP,A.b3w,A.akC,A.amj,A.b0a])
w(A.b4A,A.b4B)
w(A.aq2,A.bcj)
x(C.C,[A.NO,A.NP,A.NQ,A.NR,A.NS,A.NT,A.NV,A.NW,A.NX,A.NY,A.NZ,A.yH,A.nz,A.mI,A.JE,A.JF,A.JG,A.JH,A.JI,A.JJ,A.JK,A.JL,A.JM,A.JN,A.JO,A.JP,A.fd])
x(A.yH,[A.ag1,A.Gq])
w(A.OO,A.uf)
x(C.hb,[A.b3C,A.b3D,A.b3E,A.bpU])
x(A.kH,[A.zi,A.I1,A.I6,A.wH,A.I2,A.CE,A.I5,A.I3,A.I4,A.Pj,A.Pi,A.Pk])
x(A.aVT,[A.WB,A.aZv,A.b1T,A.alK,A.PT,A.a1r,A.ben,A.bf5,A.bfb,A.bod,A.boq,A.awo])
x(C.e_,[A.aS3,A.aZw,A.b54,A.beo,A.b4k,A.b4j])
w(A.aWg,A.WB)
w(A.b4D,A.aZu)
x(A.b4D,[A.amb,A.b4E,A.b4F,A.b4G,A.amd])
w(A.amc,A.YA)
w(A.ame,A.Zn)
w(A.b3x,A.G2)
x(A.HN,[A.HO,A.ZG])
w(A.amf,A.a1s)
w(A.b4H,A.bem)
w(A.JV,A.aVP)
x(A.xl,[A.aro,A.arp,A.arr,A.ars,A.arv,A.arw])
x(A.R2,[A.a1E,A.aru])
x(A.a1G,[A.uN,A.lM])
w(A.amg,A.a5_)
w(A.amh,A.a58)
w(A.ami,A.awp)
x(A.mI,[A.Pp,A.Pq,A.ZO,A.ZP,A.ZQ,A.ZR,A.Pr,A.Ps,A.Pt,A.Pu,A.Pv,A.Pw])
x(A.bcT,[A.aqg,A.aqh,A.aqi,A.aqj,A.aqk,A.aql,A.aqn,A.a0X,A.uE])})()
C.e4(b.typeUniverse,JSON.parse('{"NO":{"ej":[],"C":["bG"],"C.E":"bG"},"NP":{"ej":[],"C":["bG"],"C.E":"bG"},"NQ":{"ej":[],"C":["bG"],"C.E":"bG"},"NR":{"ej":[],"C":["bG"],"C.E":"bG"},"NS":{"ej":[],"C":["bG"],"C.E":"bG"},"NT":{"ej":[],"C":["bG"],"C.E":"bG"},"NV":{"ej":[],"C":["bG"],"C.E":"bG"},"NW":{"ej":[],"C":["bG"],"C.E":"bG"},"NX":{"ej":[],"C":["bG"],"C.E":"bG"},"NY":{"ej":[],"C":["bG"],"C.E":"bG"},"NZ":{"ej":[],"C":["bG"],"C.E":"bG"},"yH":{"ej":[],"C":["bG"],"C.E":"bG"},"ag1":{"ej":[],"C":["bG"],"C.E":"bG"},"Gq":{"ej":[],"C":["bG"],"C.E":"bG"},"zi":{"kH":[]},"I1":{"kH":[]},"I6":{"kH":[]},"wH":{"kH":[]},"I2":{"kH":[]},"CE":{"kH":[]},"I5":{"kH":[]},"I3":{"kH":[]},"I4":{"kH":[]},"Pj":{"kH":[]},"Pi":{"kH":[]},"Pk":{"kH":[]},"amc":{"YA":[]},"ame":{"Zn":[]},"HO":{"HN":[]},"ZG":{"HN":[]},"amf":{"a1s":[]},"aro":{"xl":[]},"arp":{"xl":[]},"arr":{"xl":[]},"ars":{"xl":[]},"arv":{"xl":[]},"arw":{"xl":[]},"a1E":{"R2":[]},"aru":{"R2":[]},"uN":{"a1G":["uN"]},"lM":{"a1G":["lM"]},"amh":{"a58":[]},"nz":{"C":["ee"],"C.E":"ee"},"mI":{"C":["ee"]},"Pp":{"mI":[],"C":["ee"],"C.E":"ee"},"Pq":{"mI":[],"C":["ee"],"C.E":"ee"},"ZO":{"mI":[],"C":["ee"],"C.E":"ee"},"ZP":{"mI":[],"C":["ee"],"C.E":"ee"},"ZQ":{"mI":[],"C":["ee"],"C.E":"ee"},"ZR":{"mI":[],"C":["ee"],"C.E":"ee"},"Pr":{"mI":[],"C":["ee"],"C.E":"ee"},"Ps":{"mI":[],"C":["ee"],"C.E":"ee"},"Pt":{"mI":[],"C":["ee"],"C.E":"ee"},"Pu":{"mI":[],"C":["ee"],"C.E":"ee"},"Pv":{"mI":[],"C":["ee"],"C.E":"ee"},"Pw":{"mI":[],"C":["ee"],"C.E":"ee"},"JE":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JF":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JG":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JH":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JI":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JJ":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JK":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JL":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JM":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JN":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JO":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"JP":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"fd":{"ee":[],"ej":[],"C":["bG"],"C.E":"bG"},"ZS":{"cW":[]},"ee":{"ej":[],"C":["bG"]}}'))
var y=(function rtii(){var x=C.U
return{G:x("ej"),n:x("ajy"),W:x("ajA"),f:x("Zu"),x:x("alu"),Y:x("alL"),P:x("qM"),r:x("kH"),I:x("mI"),k:x("a_2"),E:x("E<ag7>"),Q:x("E<ajz>"),m:x("E<YA>"),b:x("E<Zn>"),A:x("E<Zu>"),g:x("E<nz>"),M:x("E<w<w<w<A>>>>"),o:x("E<w<w<A>>>"),S:x("E<w<A>>"),d:x("E<a1s>"),X:x("E<R1>"),u:x("E<xl>"),l:x("E<art>"),T:x("E<o>"),R:x("E<avs>"),a:x("E<dX>"),h:x("E<LC>"),F:x("E<aw3>"),J:x("E<a58>"),_:x("E<aCn>"),H:x("E<TO>"),t:x("E<A>"),v:x("E<HN?>"),j:x("E<amo?>"),w:x("E<rl?>"),e:x("E<dX?>"),y:x("E<~(mM)>"),c:x("D_"),q:x("w<a_2>"),z:x("w<a4Y>"),K:x("w<LC>"),L:x("w<A>"),C:x("ee"),aG:x("R1"),a2:x("arq"),cK:x("a1E"),O:x("R2"),ab:x("a1F"),aM:x("R3"),i:x("Ra"),N:x("o"),aL:x("avr"),bk:x("rl"),D:x("dX"),V:x("a4Y"),bQ:x("aw4"),bl:x("aw5"),bt:x("aw7"),U:x("b3<o>"),bc:x("aGD"),p:x("A"),a7:x("ama?"),bT:x("w<HN?>?"),ac:x("dX?"),ak:x("a4Z?"),B:x("LC?"),Z:x("aw6?"),s:x("A?")}})();(function constants(){var x=a.makeConstList
B.vJ=new A.aeU(0,"direct")
B.vK=new A.aeU(1,"alpha")
B.DG=new A.mD(0,"none")
B.vL=new A.mD(3,"bitfields")
B.vM=new A.mD(6,"alphaBitfields")
B.lR=new A.afb(0,"littleEndian")
B.k6=new A.afb(1,"bigEndian")
B.iN=new A.brB()
B.acU=new A.ayC()
B.add=new A.cnp()
B.w9=new A.cnq()
B.Ev=new A.aTk(4,"luminance")
B.ak0=new A.Ha(0,"red")
B.ak1=new A.Ha(1,"green")
B.ak2=new A.Ha(2,"blue")
B.ak3=new A.Ha(3,"alpha")
B.ak4=new A.Ha(4,"other")
B.Gr=new A.OS(0,"uint")
B.xw=new A.OS(1,"half")
B.xx=new A.OS(2,"float")
B.Gs=new A.u4(0,"none")
B.aku=new A.b0a(2,"both")
B.eO=new A.nv(0,"uint1")
B.fd=new A.nv(1,"uint2")
B.hV=new A.nv(10,"float32")
B.iZ=new A.nv(11,"float64")
B.fe=new A.nv(2,"uint4")
B.aJ=new A.nv(3,"uint8")
B.cT=new A.nv(4,"uint16")
B.hW=new A.nv(5,"uint32")
B.j_=new A.nv(6,"int8")
B.j0=new A.nv(7,"int16")
B.j1=new A.nv(8,"int32")
B.hf=new A.nv(9,"float16")
B.akC=new A.akC(1,"page")
B.bS=new A.akC(2,"sequence")
B.xS=new A.b3w(1,"deflate")
B.H9=new A.Pg(2,"cur")
B.aA=new A.ny(0,"none")
B.HT=new A.ny(1,"byte")
B.HU=new A.ny(10,"sRational")
B.HV=new A.ny(11,"single")
B.HW=new A.ny(12,"double")
B.ci=new A.ny(2,"ascii")
B.c_=new A.ny(3,"short")
B.ds=new A.ny(4,"long")
B.ew=new A.ny(5,"rational")
B.HX=new A.ny(6,"sByte")
B.i0=new A.ny(7,"undefined")
B.HY=new A.ny(8,"sShort")
B.HZ=new A.ny(9,"sLong")
B.anY=new A.amj(0,"nearest")
B.c5N=new A.amj(1,"linear")
B.ye=x([0,2,8],y.t)
B.aoY=x([0,4,2,1],y.t)
B.akN=new A.Pg(0,"invalid")
B.akO=new A.Pg(1,"ico")
B.ap0=x([B.akN,B.akO,B.H9],C.U("E<Pg>"))
B.M4=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFb=x([252,243,207,63],y.t)
B.bPg=new A.QS(0,"none")
B.a4O=new A.QS(1,"background")
B.a4P=new A.QS(2,"previous")
B.aGz=x([B.bPg,B.a4O,B.a4P],C.U("E<QS>"))
B.MB=x([292,260,226,226],y.t)
B.aHG=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aHI=x([2,3,7],y.t)
B.MJ=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aHM=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aNn=x([3,3,11],y.t)
B.zd=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.OD=x([B.zd,B.zd,B.zd],y.S)
B.b3C=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b9t=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b9F=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.be5=x([B.b3C,B.b9t,B.b9F],y.S)
B.bem=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aRU=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aNv=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bfU=x([B.bem,B.aRU,B.aNv],y.S)
B.b0h=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.beb=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.biF=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bcW=x([B.b0h,B.beb,B.biF],y.S)
B.bdg=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b3z=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bdu=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aXE=x([B.bdg,B.b3z,B.bdu],y.S)
B.bam=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bjA=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bjz=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b7A=x([B.bam,B.bjA,B.bjz],y.S)
B.aVi=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bjP=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bcy=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.be4=x([B.aVi,B.bjP,B.bcy],y.S)
B.P5=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bf2=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bbY=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bkp=x([B.P5,B.bf2,B.bbY],y.S)
B.b7k=x([B.OD,B.be5,B.bfU,B.bcW,B.aXE,B.b7A,B.be4,B.bkp],y.o)
B.biO=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b3B=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.biN=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bb7=x([B.biO,B.b3B,B.biN],y.S)
B.bfX=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bh4=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bbN=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bi0=x([B.bfX,B.bh4,B.bbN],y.S)
B.bhz=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bjm=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.be7=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bc6=x([B.bhz,B.bjm,B.be7],y.S)
B.b8t=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bhu=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aHF=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bif=x([B.b8t,B.bhu,B.aHF],y.S)
B.aTt=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.ap2=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bhE=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdc=x([B.aTt,B.ap2,B.bhE],y.S)
B.bh3=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bdT=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b9i=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b9L=x([B.bh3,B.bdT,B.b9i],y.S)
B.bkq=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7e=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bhx=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aVH=x([B.bkq,B.b7e,B.bhx],y.S)
B.ap3=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aHP=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bh9=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aVs=x([B.ap3,B.aHP,B.bh9],y.S)
B.bgB=x([B.bb7,B.bi0,B.bc6,B.bif,B.bdc,B.b9L,B.aVH,B.aVs],y.o)
B.b7O=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bf3=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bkh=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.beK=x([B.b7O,B.bf3,B.bkh],y.S)
B.bgf=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bck=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.biE=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bh2=x([B.bgf,B.bck,B.biE],y.S)
B.bap=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bfH=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bch=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bg3=x([B.bap,B.bfH,B.bch],y.S)
B.b9B=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bdt=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bei=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bhy=x([B.b9B,B.bdt,B.bei],y.S)
B.bbm=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7b=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b3F=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aTu=x([B.bbm,B.b7b,B.b3F],y.S)
B.bea=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.beP=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.biC=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNg=x([B.bea,B.beP,B.biC],y.S)
B.bie=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bdS=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bjI=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.be8=x([B.bie,B.bdS,B.bjI],y.S)
B.b0a=x([B.beK,B.bh2,B.bg3,B.bhy,B.aTu,B.aNg,B.be8,B.OD],y.o)
B.bdU=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b3y=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aTw=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bgM=x([B.bdU,B.b3y,B.aTw],y.S)
B.bcx=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aVE=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bdm=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bgD=x([B.bcx,B.aVE,B.bdm],y.S)
B.bcI=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b7x=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b9h=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bgC=x([B.bcI,B.b7x,B.b9h],y.S)
B.b9d=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bjE=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bkC=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bj5=x([B.b9d,B.bjE,B.bkC],y.S)
B.bkF=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bhq=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.biv=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bhr=x([B.bkF,B.bhq,B.biv],y.S)
B.bbH=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bdO=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b9q=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b6Z=x([B.bbH,B.bdO,B.b9q],y.S)
B.bbD=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bcK=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.beC=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b9Q=x([B.bbD,B.bcK,B.beC],y.S)
B.bjZ=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.ap_=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.beU=x([B.P5,B.bjZ,B.ap_],y.S)
B.aBb=x([B.bgM,B.bgD,B.bgC,B.bj5,B.bhr,B.b6Z,B.b9Q,B.beU],y.o)
B.aTv=x([B.b7k,B.bgB,B.b0a,B.aBb],y.M)
B.aU4=x([511,1023,2047,4095],y.t)
B.aWd=x([63,207,243,252],y.t)
B.b3I=x([8,8,4,2],y.t)
B.aAF=x([173,148,140],y.t)
B.aAJ=x([176,155,140,135],y.t)
B.azs=x([180,157,141,134,130],y.t)
B.aHN=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b3M=x([B.aAF,B.aAJ,B.azs,B.aHN],y.S)
B.b61=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b73=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b7q=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.OS=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b88=x([280,256,256,256,40],y.t)
B.P9=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.z_=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b8v=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.z1=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.Pl=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b8Y=x([B.Gr,B.xw,B.xx],C.U("E<OS>"))
B.rt=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.ba_=x([254,253,251,247,239,223,191,127],y.t)
B.ry=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.PK=x([A.dnt(),A.dnl(),A.dnA(),A.dny(),A.dnv(),A.dnu(),A.dnw()],y.y)
B.PL=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.PS=x([B.aA,B.HT,B.ci,B.c_,B.ds,B.ew,B.HX,B.i0,B.HY,B.HZ,B.HU,B.HV,B.HW],C.U("E<ny>"))
B.C2=new A.lc(0,"whiteIsZero")
B.bZp=new A.lc(1,"blackIsZero")
B.bZw=new A.lc(2,"rgb")
B.C4=new A.lc(3,"palette")
B.bZx=new A.lc(4,"transparencyMask")
B.a73=new A.lc(5,"cmyk")
B.bZy=new A.lc(6,"yCbCr")
B.bZz=new A.lc(7,"reserved7")
B.bZA=new A.lc(8,"cieLab")
B.bZB=new A.lc(9,"iccLab")
B.bZq=new A.lc(10,"ituLab")
B.bZr=new A.lc(11,"logL")
B.bZs=new A.lc(12,"logLuv")
B.bZt=new A.lc(13,"colorFilterArray")
B.bZu=new A.lc(14,"linearRaw")
B.bZv=new A.lc(15,"depth")
B.C3=new A.lc(16,"unknown")
B.bau=x([B.C2,B.bZp,B.bZw,B.C4,B.bZx,B.a73,B.bZy,B.bZz,B.bZA,B.bZB,B.bZq,B.bZr,B.bZs,B.bZt,B.bZu,B.bZv,B.C3],C.U("E<lc>"))
B.a4M=new A.a1q(0,"source")
B.a4N=new A.a1q(1,"over")
B.bbu=x([B.a4M,B.a4N],C.U("E<a1q>"))
B.bZh=new A.Lo(0,"invalid")
B.a71=new A.Lo(1,"uint")
B.bW=new A.Lo(2,"int")
B.o5=new A.Lo(3,"float")
B.bbz=x([B.bZh,B.a71,B.bW,B.o5],C.U("E<Lo>"))
B.bbG=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.Qn=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bcg=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.ak5=new A.u4(1,"rle")
B.ak6=new A.u4(2,"zips")
B.ak7=new A.u4(3,"zip")
B.ak8=new A.u4(4,"piz")
B.ak9=new A.u4(5,"pxr24")
B.aka=new A.u4(6,"b44")
B.akb=new A.u4(7,"b44a")
B.bcl=x([B.Gs,B.ak5,B.ak6,B.ak7,B.ak8,B.ak9,B.aka,B.akb],C.U("E<u4>"))
B.bew=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBc=x([152,179,64,126,170,118,46,70,95],y.t)
B.bcf=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTh=x([56,58,10,171,218,189,17,13,152],y.t)
B.bdh=x([114,26,17,163,44,195,21,10,173],y.t)
B.bdM=x([121,24,80,195,26,62,44,64,85],y.t)
B.bda=x([144,71,10,38,171,213,144,34,26],y.t)
B.bhJ=x([170,46,55,19,136,160,33,206,71],y.t)
B.b8z=x([63,20,8,114,114,208,12,9,226],y.t)
B.ban=x([81,40,11,96,182,84,29,16,36],y.t)
B.ap4=x([B.bew,B.aBc,B.bcf,B.aTh,B.bdh,B.bdM,B.bda,B.bhJ,B.b8z,B.ban],y.S)
B.b7a=x([134,183,89,137,98,101,106,165,148],y.t)
B.bhe=x([72,187,100,130,157,111,32,75,80],y.t)
B.be2=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNf=x([41,53,9,178,241,141,26,8,107],y.t)
B.ba0=x([74,43,26,146,73,166,49,23,157],y.t)
B.b8V=x([65,38,105,160,51,52,31,115,128],y.t)
B.b96=x([104,79,12,27,217,255,87,17,7],y.t)
B.bcc=x([87,68,71,44,114,51,15,186,23],y.t)
B.bgJ=x([47,41,14,110,182,183,21,17,194],y.t)
B.bf1=x([66,45,25,102,197,189,23,18,22],y.t)
B.biw=x([B.b7a,B.bhe,B.be2,B.aNf,B.ba0,B.b8V,B.b96,B.bcc,B.bgJ,B.bf1],y.S)
B.ber=x([88,88,147,150,42,46,45,196,205],y.t)
B.bdo=x([43,97,183,117,85,38,35,179,61],y.t)
B.b9n=x([39,53,200,87,26,21,43,232,171],y.t)
B.bbT=x([56,34,51,104,114,102,29,93,77],y.t)
B.bd1=x([39,28,85,171,58,165,90,98,64],y.t)
B.b8L=x([34,22,116,206,23,34,43,166,73],y.t)
B.ap6=x([107,54,32,26,51,1,81,43,31],y.t)
B.bhQ=x([68,25,106,22,64,171,36,225,114],y.t)
B.b79=x([34,19,21,102,132,188,16,76,124],y.t)
B.biT=x([62,18,78,95,85,57,50,48,51],y.t)
B.b7J=x([B.ber,B.bdo,B.b9n,B.bbT,B.bd1,B.b8L,B.ap6,B.bhQ,B.b79,B.biT],y.S)
B.bcU=x([193,101,35,159,215,111,89,46,111],y.t)
B.b07=x([60,148,31,172,219,228,21,18,111],y.t)
B.aTr=x([112,113,77,85,179,255,38,120,114],y.t)
B.biP=x([40,42,1,196,245,209,10,25,109],y.t)
B.bbv=x([88,43,29,140,166,213,37,43,154],y.t)
B.b8O=x([61,63,30,155,67,45,68,1,209],y.t)
B.b9E=x([100,80,8,43,154,1,51,26,71],y.t)
B.aNk=x([142,78,78,16,255,128,34,197,171],y.t)
B.bcu=x([41,40,5,102,211,183,4,1,221],y.t)
B.b83=x([51,50,17,168,209,192,23,25,82],y.t)
B.b7C=x([B.bcU,B.b07,B.aTr,B.biP,B.bbv,B.b8O,B.b9E,B.aNk,B.bcu,B.b83],y.S)
B.b9e=x([138,31,36,171,27,166,38,44,229],y.t)
B.b7y=x([67,87,58,169,82,115,26,59,179],y.t)
B.bfT=x([63,59,90,180,59,166,93,73,154],y.t)
B.bio=x([40,40,21,116,143,209,34,39,175],y.t)
B.aNs=x([47,15,16,183,34,223,49,45,183],y.t)
B.b1R=x([46,17,33,183,6,98,15,32,183],y.t)
B.bkG=x([57,46,22,24,128,1,54,17,37],y.t)
B.b9K=x([65,32,73,115,28,128,23,128,205],y.t)
B.be1=x([40,3,9,115,51,192,18,6,223],y.t)
B.b9W=x([87,37,9,115,59,77,64,21,47],y.t)
B.bct=x([B.b9e,B.b7y,B.bfT,B.bio,B.aNs,B.b1R,B.bkG,B.b9K,B.be1,B.b9W],y.S)
B.bjY=x([104,55,44,218,9,54,53,130,226],y.t)
B.aVC=x([64,90,70,205,40,41,23,26,57],y.t)
B.bfS=x([54,57,112,184,5,41,38,166,213],y.t)
B.b8N=x([30,34,26,133,152,116,10,32,134],y.t)
B.beL=x([39,19,53,221,26,114,32,73,255],y.t)
B.b8_=x([31,9,65,234,2,15,1,118,73],y.t)
B.bcr=x([75,32,12,51,192,255,160,43,51],y.t)
B.b8T=x([88,31,35,67,102,85,55,186,85],y.t)
B.baC=x([56,21,23,111,59,205,45,37,192],y.t)
B.baV=x([55,38,70,124,73,102,1,34,98],y.t)
B.bkc=x([B.bjY,B.aVC,B.bfS,B.b8N,B.beL,B.b8_,B.bcr,B.b8T,B.baC,B.baV],y.S)
B.baA=x([125,98,42,88,104,85,117,175,82],y.t)
B.b8X=x([95,84,53,89,128,100,113,101,45],y.t)
B.bdw=x([75,79,123,47,51,128,81,171,1],y.t)
B.aVu=x([57,17,5,71,102,57,53,41,49],y.t)
B.bfB=x([38,33,13,121,57,73,26,1,85],y.t)
B.bjD=x([41,10,67,138,77,110,90,47,114],y.t)
B.bcm=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7d=x([101,29,16,10,85,128,101,196,26],y.t)
B.b9z=x([57,18,10,102,102,213,34,20,43],y.t)
B.bbq=x([117,20,15,36,163,128,68,1,26],y.t)
B.bca=x([B.baA,B.b8X,B.bdw,B.aVu,B.bfB,B.bjD,B.bcm,B.b7d,B.b9z,B.bbq],y.S)
B.b9T=x([102,61,71,37,34,53,31,243,192],y.t)
B.bjs=x([69,60,71,38,73,119,28,222,37],y.t)
B.b9Y=x([68,45,128,34,1,47,11,245,171],y.t)
B.axW=x([62,17,19,70,146,85,55,62,70],y.t)
B.bky=x([37,43,37,154,100,163,85,160,1],y.t)
B.bj8=x([63,9,92,136,28,64,32,201,85],y.t)
B.bhj=x([75,15,9,9,64,255,184,119,16],y.t)
B.b7v=x([86,6,28,5,64,255,25,248,1],y.t)
B.beV=x([56,8,17,132,137,255,55,116,128],y.t)
B.aUq=x([58,15,20,82,135,57,26,121,40],y.t)
B.bd5=x([B.b9T,B.bjs,B.b9Y,B.axW,B.bky,B.bj8,B.bhj,B.b7v,B.beV,B.aUq],y.S)
B.bdG=x([164,50,31,137,154,133,25,35,218],y.t)
B.b7s=x([51,103,44,131,131,123,31,6,158],y.t)
B.bj3=x([86,40,64,135,148,224,45,183,128],y.t)
B.bce=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0e=x([45,16,21,91,64,222,7,1,197],y.t)
B.bip=x([56,21,39,155,60,138,23,102,213],y.t)
B.bk7=x([83,12,13,54,192,255,68,47,28],y.t)
B.be3=x([85,26,85,85,128,128,32,146,171],y.t)
B.bbZ=x([18,11,7,63,144,171,4,4,246],y.t)
B.b7K=x([35,27,10,146,174,171,12,26,128],y.t)
B.bbI=x([B.bdG,B.b7s,B.bj3,B.bce,B.b0e,B.bip,B.bk7,B.be3,B.bbZ,B.b7K],y.S)
B.bgy=x([190,80,35,99,180,80,126,54,45],y.t)
B.bhI=x([85,126,47,87,176,51,41,20,32],y.t)
B.bfM=x([101,75,128,139,118,146,116,128,85],y.t)
B.bhb=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVh=x([71,30,17,119,118,255,17,18,138],y.t)
B.bd4=x([101,38,60,138,55,70,43,26,142],y.t)
B.bbO=x([146,36,19,30,171,255,97,27,20],y.t)
B.beo=x([138,45,61,62,219,1,81,188,64],y.t)
B.biQ=x([32,41,20,117,151,142,20,21,163],y.t)
B.bhL=x([112,19,12,61,195,128,48,4,24],y.t)
B.bg2=x([B.bgy,B.bhI,B.bfM,B.bhb,B.aVh,B.bd4,B.bbO,B.beo,B.biQ,B.bhL],y.S)
B.bcs=x([B.ap4,B.biw,B.b7J,B.b7C,B.bct,B.bkc,B.bca,B.bd5,B.bbI,B.bg2],y.o)
B.uI=new A.oU(0,"none")
B.iz=new A.oU(1,"palette")
B.a70=new A.oU(2,"rgb")
B.bZ8=new A.oU(3,"gray")
B.bZ9=new A.oU(4,"reserved4")
B.bZa=new A.oU(5,"reserved5")
B.bZb=new A.oU(6,"reserved6")
B.bZc=new A.oU(7,"reserved7")
B.bZd=new A.oU(8,"reserved8")
B.iA=new A.oU(9,"paletteRle")
B.a7_=new A.oU(10,"rgbRle")
B.bZ7=new A.oU(11,"grayRle")
B.bcB=x([B.uI,B.iz,B.a70,B.bZ8,B.bZ9,B.bZa,B.bZb,B.bZc,B.bZd,B.iA,B.a7_,B.bZ7],C.U("E<oU>"))
B.bdv=x([A.dnd(),A.dnk(),A.dnm(),A.dnf(),A.dni(),A.dno(),A.dnh(),A.dnn(),A.dne(),A.dng()],y.y)
B.yS=x([8,0,8,0],y.t)
B.aVx=x([5,3,5,3],y.t)
B.aNp=x([3,5,3,5],y.t)
B.Ir=x([0,8,0,8],y.t)
B.NL=x([4,4,4,4],y.t)
B.aTp=x([4,4,0,0],y.t)
B.Rj=x([B.yS,B.aVx,B.aNp,B.Ir,B.yS,B.NL,B.aTp,B.Ir],y.S)
B.Rv=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rK=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.Ry=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.RC=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rL=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.RK=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.Sl=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bPh=new A.Dv(0,"none")
B.bPi=new A.Dv(1,"sub")
B.bPj=new A.Dv(2,"up")
B.bPk=new A.Dv(3,"average")
B.bPl=new A.Dv(4,"paeth")
B.Sp=x([B.bPh,B.bPi,B.bPj,B.bPk,B.bPl],C.U("E<Dv>"))
B.hk=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mX=x([0,1,3,7,15,31,63,127,255],y.t)
B.ze=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eS=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kX=x([B.eS,B.eS,B.eS],y.S)
B.bbS=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bjO=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b6S=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bcp=x([B.bbS,B.bjO,B.b6S],y.S)
B.bar=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b9N=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.Tg=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7p=x([B.bar,B.b9N,B.Tg],y.S)
B.bj_=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.beN=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.ST=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bhf=x([B.bj_,B.beN,B.ST],y.S)
B.PN=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b8n=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bdL=x([B.PN,B.b8n,B.eS],y.S)
B.yC=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bdA=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8D=x([B.yC,B.bdA,B.ST],y.S)
B.aTc=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.baj=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rS=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbx=x([B.aTc,B.baj,B.rS],y.S)
B.b9x=x([B.kX,B.bcp,B.b7p,B.bhf,B.bdL,B.b8D,B.bbx,B.kX],y.o)
B.aB9=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbL=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bfR=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bhM=x([B.aB9,B.bbL,B.bfR],y.S)
B.zn=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b70=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0f=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.beI=x([B.zn,B.b70,B.b0f],y.S)
B.b9V=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.biS=x([B.PN,B.b9V,B.eS],y.S)
B.bhW=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bdy=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdd=x([B.bhW,B.bdy,B.eS],y.S)
B.aXR=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNh=x([B.yC,B.aXR,B.eS],y.S)
B.To=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0d=x([B.To,B.Tg,B.eS],y.S)
B.beB=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.PZ=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aXO=x([B.beB,B.PZ,B.rS],y.S)
B.aTj=x([B.bhM,B.beI,B.biS,B.bdd,B.aNh,B.b0d,B.aXO,B.kX],y.o)
B.bg4=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b86=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bhi=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b8A=x([B.bg4,B.b86,B.bhi],y.S)
B.b8r=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bez=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bb3=x([B.yC,B.b8r,B.bez],y.S)
B.bgv=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8j=x([B.To,B.bgv,B.eS],y.S)
B.bht=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8o=x([B.zn,B.bht,B.rS],y.S)
B.Tp=x([B.eS,B.rS,B.eS],y.S)
B.aTg=x([B.b8A,B.bb3,B.b8j,B.b8o,B.Tp,B.kX,B.kX,B.kX],y.o)
B.bai=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b8W=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b81=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bbd=x([B.bai,B.b8W,B.b81],y.S)
B.aQ1=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bid=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b8C=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bic=x([B.aQ1,B.bid,B.b8C],y.S)
B.bkr=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b7W=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aXN=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bdX=x([B.bkr,B.b7W,B.aXN],y.S)
B.bk1=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bcV=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bd2=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b5y=x([B.bk1,B.bcV,B.bd2],y.S)
B.b6N=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.baz=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bgS=x([B.b6N,B.baz,B.zn],y.S)
B.aXG=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bjU=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b99=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.axV=x([B.aXG,B.bjU,B.b99],y.S)
B.bkz=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b8m=x([B.bkz,B.PZ,B.eS],y.S)
B.aXM=x([B.bbd,B.bic,B.bdX,B.b5y,B.bgS,B.axV,B.b8m,B.Tp],y.o)
B.bhA=x([B.b9x,B.aTj,B.aTg,B.aXM],y.M)
B.a9K=new A.mD(1,"rle8")
B.a9P=new A.mD(2,"rle4")
B.a9Q=new A.mD(4,"jpeg")
B.a9R=new A.mD(5,"png")
B.a9S=new A.mD(7,"reserved7")
B.a9T=new A.mD(8,"reserved8")
B.a9U=new A.mD(9,"reserved9")
B.a9L=new A.mD(10,"reserved10")
B.a9M=new A.mD(11,"cmyk")
B.a9N=new A.mD(12,"cmykRle8")
B.a9O=new A.mD(13,"cmykRle4")
B.SU=x([B.DG,B.a9K,B.a9P,B.vL,B.a9Q,B.a9R,B.vM,B.a9S,B.a9T,B.a9U,B.a9L,B.a9M,B.a9N,B.a9O],C.U("E<mD>"))
B.zh=x([0,128,192,224,240,248,252,254,255],y.t)
B.T9=x([137,80,78,71,13,10,26,10],y.t)
B.zi=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bi6=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bii=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a7I=new A.LD(0,"predictor")
B.c0q=new A.LD(1,"crossColor")
B.c0r=new A.LD(2,"subtractGreen")
B.a7J=new A.LD(3,"colorIndexing")
B.biK=x([B.a7I,B.c0q,B.c0r,B.a7J],C.U("E<LD>"))
B.eT=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bjn=x([A.dnp(),A.dnj(),A.dnz(),A.dnx(),A.dnr(),A.dnq(),A.dns()],y.y)
B.TA=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bjy=x([null,A.dnR(),A.dnS(),A.dnQ()],C.U("E<~(A,A,A,A,A,dX)?>"))
B.TJ=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.t6=x([0,36,72,109,145,182,218,255],y.t)
B.fL=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bjQ=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.ji=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bPx=new A.uM(0,"bitmap")
B.a4Y=new A.uM(1,"grayscale")
B.bPy=new A.uM(2,"indexed")
B.a4Z=new A.uM(3,"rgb")
B.a5_=new A.uM(4,"cmyk")
B.bPz=new A.uM(5,"multiChannel")
B.bPA=new A.uM(6,"duoTone")
B.a50=new A.uM(7,"lab")
B.bjT=x([B.bPx,B.a4Y,B.bPy,B.a4Z,B.a5_,B.bPz,B.bPA,B.a50],C.U("E<uM>"))
B.bke=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.ta=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aHJ=x([2,6,2,6],y.t)
B.aXJ=x([6,2,6,2],y.t)
B.aHH=x([2,2,6,6],y.t)
B.aB7=x([1,3,3,9],y.t)
B.aTm=x([4,0,12,0],y.t)
B.aNm=x([3,1,9,3],y.t)
B.b3H=x([8,8,0,0],y.t)
B.aTn=x([4,12,0,0],y.t)
B.aAB=x([16,0,0,0],y.t)
B.axo=x([12,4,0,0],y.t)
B.aXK=x([6,6,2,2],y.t)
B.aNq=x([3,9,1,3],y.t)
B.axn=x([12,0,4,0],y.t)
B.b6Q=x([9,3,3,1],y.t)
B.dI=x([B.NL,B.aHJ,B.yS,B.aXJ,B.aHH,B.aB7,B.aTm,B.aNm,B.b3H,B.aTn,B.aAB,B.axo,B.aXK,B.aNq,B.axn,B.b6Q],y.S)
B.kY=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bFa={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Z1=new C.q(B.bFa,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.U("q<o,A>"))
B.zH=new C.am([34665,"exif",40965,"interop",34853,"gps"],C.U("am<A,o>"))
B.a0_=new C.am([B.eO,1,B.fd,3,B.fe,15,B.aJ,255,B.cT,65535,B.hW,4294967295,B.j_,127,B.j0,32767,B.j1,2147483647,B.hf,1,B.hV,1,B.iZ,1],C.U("am<nv,A>"))
B.nE=new A.Dw(0,"invalid")
B.a4Q=new A.Dw(1,"pbm")
B.a4R=new A.Dw(2,"pgm2")
B.AJ=new A.Dw(3,"pgm5")
B.a4S=new A.Dw(4,"ppm3")
B.AK=new A.Dw(5,"ppm6")
B.C1=new A.ti(0,"bilevel")
B.bZi=new A.ti(1,"gray4bit")
B.bZj=new A.ti(2,"gray")
B.bZk=new A.ti(3,"grayAlpha")
B.bZl=new A.ti(4,"palette")
B.a72=new A.ti(5,"rgb")
B.bZm=new A.ti(6,"rgba")
B.bZn=new A.ti(7,"yCbCrSub")
B.uL=new A.ti(8,"generic")
B.bZo=new A.ti(9,"invalid")
B.o9=new A.SP(0,"undefined")
B.CC=new A.SP(1,"lossy")
B.uV=new A.SP(2,"lossless")
B.c15=new A.SP(3,"animated")
B.va=new A.Tj(0,"none")
B.c3D=new A.Tj(1,"partial")
B.c3E=new A.Tj(2,"full")
B.oe=new A.Tj(3,"finish")})();(function staticFields(){$.wi=C.cU()
$.cBo=null
$.cMY=!1
$.cMZ=C.b([A.cD7(),A.dnB(),A.dnG(),A.dnH(),A.dnI(),A.dnJ(),A.dnK(),A.dnL(),A.dnM(),A.dnN(),A.dnC(),A.dnD(),A.dnE(),A.dnF(),A.cD7(),A.cD7()],C.U("E<A(rl,A,A)>"))
$.io=null
$.cHz=C.cU()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dt4","cVu",()=>A.cB6(B.ry,B.M4,257,286,15))
x($,"dt3","cVt",()=>A.cB6(B.PL,B.rt,0,30,15))
x($,"dt2","cVs",()=>A.cB6(null,B.aHM,0,19,7))
x($,"dpC","cTw",()=>A.alt(B.bjQ))
x($,"dpB","cTv",()=>A.alt(B.b73))
x($,"dwJ","cwm",()=>{var v=null,u="ISOSpeed"
return C.y([11,A.b8("ProcessingSoftware",B.ci,v),254,A.b8("SubfileType",B.ds,1),255,A.b8("OldSubfileType",B.ds,1),256,A.b8("ImageWidth",B.ds,1),257,A.b8("ImageLength",B.ds,1),258,A.b8("BitsPerSample",B.c_,1),259,A.b8("Compression",B.c_,1),262,A.b8("PhotometricInterpretation",B.c_,1),263,A.b8("Thresholding",B.c_,1),264,A.b8("CellWidth",B.c_,1),265,A.b8("CellLength",B.c_,1),266,A.b8("FillOrder",B.c_,1),269,A.b8("DocumentName",B.ci,v),270,A.b8("ImageDescription",B.ci,v),271,A.b8("Make",B.ci,v),272,A.b8("Model",B.ci,v),273,A.b8("StripOffsets",B.ds,v),274,A.b8("Orientation",B.c_,1),277,A.b8("SamplesPerPixel",B.c_,1),278,A.b8("RowsPerStrip",B.ds,1),279,A.b8("StripByteCounts",B.ds,1),280,A.b8("MinSampleValue",B.c_,1),281,A.b8("MaxSampleValue",B.c_,1),282,A.b8("XResolution",B.ew,1),283,A.b8("YResolution",B.ew,1),284,A.b8("PlanarConfiguration",B.c_,1),285,A.b8("PageName",B.ci,v),286,A.b8("XPosition",B.ew,1),287,A.b8("YPosition",B.ew,1),290,A.b8("GrayResponseUnit",B.c_,1),291,A.b8("GrayResponseCurve",B.aA,v),292,A.b8("T4Options",B.aA,v),293,A.b8("T6Options",B.aA,v),296,A.b8("ResolutionUnit",B.c_,1),297,A.b8("PageNumber",B.c_,2),300,A.b8("ColorResponseUnit",B.aA,v),301,A.b8("TransferFunction",B.c_,768),305,A.b8("Software",B.ci,v),306,A.b8("DateTime",B.ci,v),315,A.b8("Artist",B.ci,v),316,A.b8("HostComputer",B.ci,v),317,A.b8("Predictor",B.c_,1),318,A.b8("WhitePoint",B.ew,2),319,A.b8("PrimaryChromaticities",B.ew,6),320,A.b8("ColorMap",B.c_,v),321,A.b8("HalftoneHints",B.c_,2),322,A.b8("TileWidth",B.ds,1),323,A.b8("TileLength",B.ds,1),324,A.b8("TileOffsets",B.ds,v),325,A.b8("TileByteCounts",B.aA,v),326,A.b8("BadFaxLines",B.aA,v),327,A.b8("CleanFaxData",B.aA,v),328,A.b8("ConsecutiveBadFaxLines",B.aA,v),332,A.b8("InkSet",B.aA,v),333,A.b8("InkNames",B.aA,v),334,A.b8("NumberofInks",B.aA,v),336,A.b8("DotRange",B.aA,v),337,A.b8("TargetPrinter",B.ci,v),338,A.b8("ExtraSamples",B.aA,v),339,A.b8("SampleFormat",B.c_,1),340,A.b8("SMinSampleValue",B.aA,v),341,A.b8("SMaxSampleValue",B.aA,v),342,A.b8("TransferRange",B.aA,v),343,A.b8("ClipPath",B.aA,v),512,A.b8("JPEGProc",B.aA,v),513,A.b8("JPEGInterchangeFormat",B.aA,v),514,A.b8("JPEGInterchangeFormatLength",B.aA,v),529,A.b8("YCbCrCoefficients",B.ew,3),530,A.b8("YCbCrSubSampling",B.c_,1),531,A.b8("YCbCrPositioning",B.c_,1),532,A.b8("ReferenceBlackWhite",B.ew,6),700,A.b8("ApplicationNotes",B.c_,1),18246,A.b8("Rating",B.c_,1),33421,A.b8("CFARepeatPatternDim",B.aA,v),33422,A.b8("CFAPattern",B.aA,v),33423,A.b8("BatteryLevel",B.aA,v),33432,A.b8("Copyright",B.ci,v),33434,A.b8("ExposureTime",B.ew,1),33437,A.b8("FNumber",B.ew,v),33723,A.b8("IPTC-NAA",B.ds,1),34665,A.b8("ExifOffset",B.aA,v),34675,A.b8("InterColorProfile",B.aA,v),34850,A.b8("ExposureProgram",B.c_,1),34852,A.b8("SpectralSensitivity",B.ci,v),34853,A.b8("GPSOffset",B.aA,v),34855,A.b8(u,B.ds,1),34856,A.b8("OECF",B.aA,v),34864,A.b8("SensitivityType",B.c_,1),34866,A.b8("RecommendedExposureIndex",B.ds,1),34867,A.b8(u,B.ds,1),36864,A.b8("ExifVersion",B.i0,v),36867,A.b8("DateTimeOriginal",B.ci,v),36868,A.b8("DateTimeDigitized",B.ci,v),36880,A.b8("OffsetTime",B.ci,v),36881,A.b8("OffsetTimeOriginal",B.ci,v),36882,A.b8("OffsetTimeDigitized",B.ci,v),37121,A.b8("ComponentsConfiguration",B.i0,v),37122,A.b8("CompressedBitsPerPixel",B.aA,v),37377,A.b8("ShutterSpeedValue",B.aA,v),37378,A.b8("ApertureValue",B.aA,v),37379,A.b8("BrightnessValue",B.aA,v),37380,A.b8("ExposureBiasValue",B.aA,v),37381,A.b8("MaxApertureValue",B.aA,v),37382,A.b8("SubjectDistance",B.aA,v),37383,A.b8("MeteringMode",B.aA,v),37384,A.b8("LightSource",B.aA,v),37385,A.b8("Flash",B.aA,v),37386,A.b8("FocalLength",B.aA,v),37396,A.b8("SubjectArea",B.aA,v),37500,A.b8("MakerNote",B.i0,v),37510,A.b8("UserComment",B.i0,v),37520,A.b8("SubSecTime",B.aA,v),37521,A.b8("SubSecTimeOriginal",B.aA,v),37522,A.b8("SubSecTimeDigitized",B.aA,v),40091,A.b8("XPTitle",B.aA,v),40092,A.b8("XPComment",B.aA,v),40093,A.b8("XPAuthor",B.aA,v),40094,A.b8("XPKeywords",B.aA,v),40095,A.b8("XPSubject",B.aA,v),40960,A.b8("FlashPixVersion",B.aA,v),40961,A.b8("ColorSpace",B.c_,1),40962,A.b8("ExifImageWidth",B.c_,1),40963,A.b8("ExifImageLength",B.c_,1),40964,A.b8("RelatedSoundFile",B.aA,v),40965,A.b8("InteroperabilityOffset",B.aA,v),41483,A.b8("FlashEnergy",B.aA,v),41484,A.b8("SpatialFrequencyResponse",B.aA,v),41486,A.b8("FocalPlaneXResolution",B.aA,v),41487,A.b8("FocalPlaneYResolution",B.aA,v),41488,A.b8("FocalPlaneResolutionUnit",B.aA,v),41492,A.b8("SubjectLocation",B.aA,v),41493,A.b8("ExposureIndex",B.aA,v),41495,A.b8("SensingMethod",B.aA,v),41728,A.b8("FileSource",B.aA,v),41729,A.b8("SceneType",B.aA,v),41730,A.b8("CVAPattern",B.aA,v),41985,A.b8("CustomRendered",B.aA,v),41986,A.b8("ExposureMode",B.aA,v),41987,A.b8("WhiteBalance",B.aA,v),41988,A.b8("DigitalZoomRatio",B.aA,v),41989,A.b8("FocalLengthIn35mmFilm",B.aA,v),41990,A.b8("SceneCaptureType",B.aA,v),41991,A.b8("GainControl",B.aA,v),41992,A.b8("Contrast",B.aA,v),41993,A.b8("Saturation",B.aA,v),41994,A.b8("Sharpness",B.aA,v),41995,A.b8("DeviceSettingDescription",B.aA,v),41996,A.b8("SubjectDistanceRange",B.aA,v),42016,A.b8("ImageUniqueID",B.aA,v),42032,A.b8("CameraOwnerName",B.ci,v),42033,A.b8("BodySerialNumber",B.ci,v),42034,A.b8("LensSpecification",B.aA,v),42035,A.b8("LensMake",B.ci,v),42036,A.b8("LensModel",B.ci,v),42037,A.b8("LensSerialNumber",B.ci,v),42240,A.b8("Gamma",B.ew,1),50341,A.b8("PrintIM",B.aA,v),59932,A.b8("Padding",B.aA,v),59933,A.b8("OffsetSchema",B.aA,v),65e3,A.b8("OwnerName",B.ci,v),65001,A.b8("SerialNumber",B.ci,v)],y.p,C.U("ajq"))})
w($,"dsg","aPE",()=>C.J8(511))
w($,"dsh","cw7",()=>C.J8(511))
w($,"dsj","cw8",()=>A.cJM(2041))
w($,"dsk","cw9",()=>A.cJM(225))
w($,"dsi","qq",()=>C.J8(766))
x($,"dqU","cUe",()=>A.cIq(0,0,0))
x($,"dty","pe",()=>C.J8(1))
x($,"dtz","qs",()=>A.d3f(D.T.gal($.pe()),0,null))
x($,"dtr","pd",()=>A.d52(1))
x($,"dts","qr",()=>J.cXZ(D.dx.gal($.pd()),0,null))
x($,"dtt","ih",()=>C.d55(1))
x($,"dtv","m3",()=>J.cww(D.cu.gal($.ih()),0,null))
x($,"dtu","Fz",()=>A.d1S(D.cu.gal($.ih())))
x($,"dto","aPH",()=>C.cyV(1))
x($,"dtp","cwb",()=>A.cMG(D.df.gal($.aPH()),0))
x($,"dtm","cDK",()=>C.bbu(1))
x($,"dtn","cVK",()=>A.cMG(D.hn.gal($.cDK()),0))
x($,"dtw","cDL",()=>A.d9A(1))
x($,"dtx","cVM",()=>{var v=$.cDL()
return A.d1T(v.gal(v))})})()};
(a=>{a["wHOLYiBck0eIL+ShfdJTgYCPDsI="]=a.current})($__dart_deferred_initializers__);