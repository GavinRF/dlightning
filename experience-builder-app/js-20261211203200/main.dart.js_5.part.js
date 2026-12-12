((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
amN(d){var x=new A.b56()
x.aIM(d)
return x},
b56:function b56(){this.a=$
this.b=0
this.c=2147483647},
bu0:function bu0(){},
cnj:function cnj(){},
bu1:function bu1(){},
cnk:function cnk(){},
d16(d,e,f,g){var x=A.cBC(),w=A.cBC(),v=A.cBC(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aXM(d,f,x,w,v,u,t,s)
x.aP3(e,g)
x.aP2(B.oh)
return x},
cHp(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cBC(){return new A.bRu()},
dcA(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dcB(r,s)
v&2&&C.I(d)
d[t]=r}},
dcB(d,e){var x,w=0
do{x=A.qw(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qw(w,1)},
cOy(d){return d<256?B.Pn[d]:B.Pn[256+A.qw(d,7)]},
cBS(d,e,f,g,h){return new A.ci2(d,e,f,g,h)},
qw(d,e){if(d>=0)return D.i.n9(d,e)
else return D.i.n9(d,e)+D.i.ei(2,(~e>>>0)+65536&65535)},
U1:function U1(d,e){this.a=d
this.b=e},
aXM:function aXM(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ap=_.ad=_.a9=_.D=_.bA=_.bN=_.y2=_.y1=_.xr=$},
tJ:function tJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bRu:function bRu(){this.c=this.b=this.a=$},
ci2:function ci2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b6d:function b6d(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bu_:function bu_(){},
azY:function azY(){},
ags:function ags(d,e){this.a=d
this.b=e},
ans(d,e,f,g){var x,w,v=new A.b6j(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cE(d))
x=J.dW(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b6j:function b6j(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b6k:function b6k(){},
czQ(d,e){var x=e==null?32768:e
return new A.arl(new Uint8Array(x),d)},
arl:function arl(d,e){this.b=0
this.c=d
this.a=e},
beb:function beb(){},
aUT:function aUT(d,e){this.a=d
this.b=e},
iD:function iD(d){this.a=-1
this.b=d},
Ok:function Ok(d){this.a=d},
Ol:function Ol(d){this.a=d},
Om:function Om(d){this.a=d},
On:function On(d){this.a=d},
Oo:function Oo(d){this.a=d},
Op:function Op(d){this.a=d},
Or:function Or(d,e){this.a=d
this.b=e},
Os:function Os(d){this.a=d},
Ot:function Ot(d,e){this.a=d
this.b=e},
Ou:function Ou(d){this.a=d},
Ov:function Ov(d,e){this.a=d
this.b=e},
d_X(d,e,f,g){var x=new A.GQ(new Uint8Array(4))
x.aIC(d,e,f,g)
return x},
zc:function zc(d){this.a=d},
ahl:function ahl(d){this.a=d},
GQ:function GQ(d){this.a=d},
aQl(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0x.h(0,f)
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
case 1:return D.k.F(D.k.ao(d,0,1)*3)
case 2:return D.k.F(D.k.ao(d,0,1)*15)
case 3:return D.k.F(D.k.ao(d,0,1)*255)
case 4:return D.k.F(D.k.ao(d,0,1)*65535)
case 5:return D.k.F(D.k.ao(d,0,1)*4294967295)
case 6:return D.k.F(d<0?D.k.ao(d,-1,1)*128:D.k.ao(d,-1,1)*127)
case 7:return D.k.F(d<0?D.k.ao(d,-1,1)*32768:D.k.ao(d,-1,1)*32767)
case 8:return D.k.F(d<0?D.k.ao(d,-1,1)*2147483648:D.k.ao(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nq:function nq(d,e){this.a=d
this.b=e},
aga:function aga(d,e){this.a=d
this.b=e},
Zh(d){var x=new A.Pk(C.O(y.N,y.P))
x.aIN(d)
return x},
cyC(d){var x=new A.Pk(C.O(y.N,y.P))
x.n_(0,d)
return x},
Pk:function Pk(d){this.a=d},
aDL:function aDL(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.akM(d,e)},
akM:function akM(d,e){this.a=d
this.b=e},
uw:function uw(d){this.a=d},
b5l:function b5l(d){this.a=d},
cJc(d){var x=new A.qW(C.O(y.p,y.r),new A.uw(C.O(y.N,y.P)))
x.bdE(d)
return x},
qW:function qW(d,e){this.a=d
this.b=e},
b5m:function b5m(d){this.a=d},
b5n:function b5n(d){this.a=d},
cJj(d,e){var x=new A.IC(new Uint16Array(e))
x.aIS(d,e)
return x},
cJe(d,e){var x=new A.wZ(new Uint32Array(e))
x.aIP(d,e)
return x},
cJf(d,e){var x,w=J.hu(e,y.i)
for(x=0;x<e;++x)w[x]=new A.RO(d.ae(),d.ae())
return new A.Iy(w)},
cJi(d,e){var x=new A.IB(new Int16Array(e))
x.aIR(d,e)
return x},
cJg(d,e){var x=new A.Iz(new Int32Array(e))
x.aIQ(d,e)
return x},
cJh(d,e){var x,w,v,u,t=J.hu(e,y.i)
for(x=0;x<e;++x){w=d.ae()
v=$.ik()
v.$flags&2&&C.I(v)
v[0]=w
w=$.m2()
u=w[0]
v[0]=d.ae()
t[x]=new A.RO(u,w[0])}return new A.IA(t)},
cJk(d,e){var x=new A.PS(new Float32Array(e))
x.aIT(d,e)
return x},
cJd(d,e){var x=new A.PR(new Float64Array(e))
x.aIO(d,e)
return x},
nt:function nt(d,e){this.a=d
this.b=e},
kG:function kG(){},
zO:function zO(d){this.a=d},
Ix:function Ix(d){this.a=d},
IC:function IC(d){this.a=d},
wZ:function wZ(d){this.a=d},
Iy:function Iy(d){this.a=d},
D8:function D8(d){this.a=d},
IB:function IB(d){this.a=d},
Iz:function Iz(d){this.a=d},
IA:function IA(d){this.a=d},
PS:function PS(d){this.a=d},
PR:function PR(d){this.a=d},
PT:function PT(d){this.a=d},
cGl(d){var x,w,v=new A.aTD()
if(!A.cxJ(d))C.aA(A.cn("Not a bitmap file."))
d.d+=2
x=d.ae()
w=$.ik()
w.$flags&2&&C.I(w)
w[0]=x
x=$.m2()
d.d+=4
w[0]=d.ae()
v.b=x[0]
return v},
cxJ(d){if(d.c-d.d<2)return!1
return A.cC(d,null,0).au()===19778},
d_1(d,e){var x,w,v,u,t=e==null?A.cGl(d):e,s=d.d,r=d.ae(),q=d.ae(),p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m2()
x=q[0]
p[0]=d.ae()
q=q[0]
w=d.au()
v=d.au()
u=B.To[d.ae()]
d.ae()
p[0]=d.ae()
p[0]=d.ae()
p=d.ae()
d.ae()
s=new A.Gt(t,x,q,r,w,v,u,p,s)
s.a8K(d,e)
return s},
mG:function mG(d,e){this.a=d
this.b=e},
aTD:function aTD(){this.b=$},
Gt:function Gt(d,e,f,g,h,i,j,k,l){var _=this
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
Xk:function Xk(d){this.a=$
this.b=null
this.c=d},
aTC:function aTC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXW:function aXW(d){this.a=$
this.b=null
this.c=d},
aXu:function aXu(){},
aXy:function aXy(){},
akT:function akT(d){this.c=d},
anv:function anv(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
Po:function Po(d,e){this.a=d
this.b=e},
HE:function HE(d,e){this.a=d
this.b=e},
akU:function akU(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cI3(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b6p(f,e)
case 2:return new A.anx(f,g==null?1:g,e)
case 3:return new A.anx(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b6n(f,x,e)
w.aIY(e,f,x)
return w
case 5:return new A.b6o(f,g==null?16:g,e)
case 6:return new A.anv(f,g==null?32:g,!1,e)
case 7:return new A.anv(f,g==null?32:g,!0,e)
default:throw C.t(A.cn("Invalid compression type: "+d.j(0)))}},
ul:function ul(d,e){this.a=d
this.b=e},
b07:function b07(){},
b6m:function b6m(){},
d2l(d,e,f,g){var x,w,v,u,t,s,r,q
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
s=C.ca(65537,0,!1,y.p)
r=J.kg(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.akV()
A.d2m(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cn("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d2i(s,w,v,r)
A.d2k(s,r,d,u,v,g,f)},
d2k(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b8(g+7,8)
for(x=0;f.d<n;){A.cyE(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n9(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cyF(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cn(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cyE(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n9(o[0],w)&D.i.ei(1,s)-1)>>>0){o[1]=w
r=A.cyF(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cn(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eD(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cyF(v.b,h,o,f,j,x,i)}else throw C.t(A.cn(p))}if(x!==i)throw C.t(A.cn("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cyF(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cyE(f,g)
x=f[1]-8
f[1]=x
w=D.i.n9(f[0],x)&255
if(i+w>j)throw C.t(A.cn(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cn(s))
i=t}return i},
d2i(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ik(u,t)!==0)throw C.t(A.cn(n))
if(t>14){s=g[D.i.fV(u,t-14)]
if(s.a!==0)throw C.t(A.cn(n))
v=++s.b
r=s.c
if(r!=null){v=C.ca(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eD(u,v)
for(p=D.i.eD(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cn(n))
s.a=t
s.b=e}}}},
d2m(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cn(s))
w=A.cI4(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cn(s))
v=A.cI4(8,p,d)+6
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d2j(h)},
d2j(d){var x,w,v,u,t,s=C.ca(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cyE(d,e){d[0]=((d[0]<<8|e.cu())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cI4(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n9(e[0],x)&D.i.ei(1,d)-1)>>>0},
akV:function akV(){this.b=this.a=0
this.c=null},
d2n(d){var x=new A.akW(C.b([],y.m))
x.a8M(d)
return x},
d2o(d){var x=A.dd(d,!1,null,0)
if(x.ae()!==20000630)return!1
if(x.cu()!==2)return!1
if((x.qo()&4294967289)>>>0!==0)return!1
return!0},
akW:function akW(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cJC(d,e,f){var x=new A.anw(d,C.b([],y.Q),C.O(y.N,y.n),B.GV,e)
x.aIH(d,e,f)
return x},
Zo:function Zo(){},
b09:function b09(d,e){this.a=d
this.b=e},
anw:function anw(d,e,f,g,h){var _=this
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
b6n:function b6n(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aI4:function aI4(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b6o:function b6o(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b6p:function b6p(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
anx:function anx(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b08:function b08(){this.a=null},
cIP(d){var x=new Uint8Array(d*3)
return new A.a_a(A.d3k(d),d,null,new A.uT(x,d,3))},
d3j(d){return new A.a_a(d.a,d.b,d.c,A.cL0(d.d))},
d3k(d){var x
for(x=1;x<=8;++x)if(D.i.ei(1,x)>=d)return x
return 0},
a_a:function a_a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_b:function a_b(){},
any:function any(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
am6:function am6(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b3z:function b3z(){var _=this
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
cJ8(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.apv[x]===B.HC)return null
w=d.au()
v=J.hu(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.an4(d.ae(),d.ae())}return new A.b5h(w,v)},
PP:function PP(d,e){this.a=d
this.b=e},
b5h:function b5h(d,e){this.d=d
this.e=e},
an4:function an4(d,e){this.d=d
this.e=e},
b5g:function b5g(d,e,f,g,h,i,j,k,l){var _=this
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
an3:function an3(){this.b=this.a=null},
ahr:function ahr(d,e,f){this.e=d
this.f=e
this.r=f},
Ih:function Ih(){},
Ii:function Ii(d){this.a=d},
a_v:function a_v(d){this.a=d},
b6K:function b6K(){this.d=null},
Dv:function Dv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b6N(){var x=C.ca(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.xa(0,v)
v=J.xa(0,v)
return new A.b6M(new A.Pk(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b6M:function b6M(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b6O:function b6O(d,e){this.a=d
this.b=e},
Ux:function Ux(d){this.a=d
this.b=0},
anI:function anI(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b6Q:function b6Q(){this.b=this.a=0},
b6R:function b6R(){this.r=this.f=$},
anJ:function anJ(d,e,f,g,h,i,j,k){var _=this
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
Qr:function Qr(){},
Ru:function Ru(d,e){this.a=d
this.b=e},
a2j:function a2j(d,e){this.a=d
this.b=e},
a2l:function a2l(){},
anz:function anz(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
czl(){var x=y.N
return new A.b6q(C.O(x,x),C.b([],y.d),C.b([],y.t))},
E1:function E1(d,e){this.a=d
this.b=e},
bgt:function bgt(){},
b6q:function b6q(d,e,f){var _=this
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
a2k:function a2k(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
E2:function E2(d,e){this.a=d
this.b=e},
Kr:function Kr(d){this.b=this.a=0
this.e=d},
bgu:function bgu(d){this.b=this.a=null
this.c=d},
bgv:function bgv(){},
asH:function asH(){this.a=null},
asI:function asI(){this.a=null},
xG:function xG(){},
asK:function asK(){this.a=null},
asL:function asL(){this.a=null},
asO:function asO(){this.a=null},
asP:function asP(){this.a=null},
a2A:function a2A(d){this.b=d},
asN:function asN(){this.c=null},
bhe:function bhe(){var _=this
_.w=_.r=_.f=_.e=$},
RD:function RD(d){this.a=d
this.c=null},
cAc(d){var x=new A.bhg(C.O(y.p,y.a2))
x.aJf(d)
return x},
cAg(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.F(D.k.ao((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bhh(d,e){if(e===0)return 0
return D.i.F(D.i.ao(D.k.F(255*(1-(1-d/255)/(e/255))),0,255))},
bhj(d,e){return D.i.F(D.i.ao(d+e-255,0,255))},
cAi(d,e){return D.i.F(D.i.ao(255-(255-e)*(255-d),0,255))},
bhi(d,e){if(e===255)return 255
return D.k.F(D.k.ao(d/255/(1-e/255)*255,0,255))},
cAj(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
cAe(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
cAk(d,e){if(e<128)return A.bhh(d,2*e)
else return A.bhi(d,2*(e-128))},
cAf(d,e){var x
if(e<128)return A.bhj(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cAh(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cAd(d,e){return D.k.af(e+d-2*e*d/255)},
q4(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cLD(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a2)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.is(b2,b2,B.aJ,0,B.bR,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cn("PSD: unsupported bit depth: "+C.A(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gaa(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gP(x)
n+=t
switch(b4){case B.a5y:j.saC(0,A.q4(r.c,n,t))
j.saM(A.q4(q.c,n,t))
j.saN(0,A.q4(p.c,n,t))
j.saL(0,v?A.q4(o.c,n,t):255)
if(j.gaL(j)!==0){j.saC(0,(j.gaC(j)+j.gaL(j)-255)*255/j.gaL(j))
j.saM((j.gaM()+j.gaL(j)-255)*255/j.gaL(j))
j.saN(0,(j.gaN(j)+j.gaL(j)-255)*255/j.gaL(j))}break
case B.a5A:i=A.q4(r.c,n,t)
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
a7=[D.k.F(D.k.ao(a4*255,0,255)),D.k.F(D.k.ao(a5*255,0,255)),D.k.F(D.k.ao(a6*255,0,255))]
j.saC(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
case B.a5x:a8=A.q4(r.c,n,t)
f=k?A.q4(o.c,n,t):255
j.saC(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saL(0,f)
break
case B.a5z:a9=A.q4(r.c,n,t)
b0=A.q4(q.c,n,t)
e=A.q4(p.c,n,t)
b1=A.q4(b3.h(0,l?-1:3).c,n,t)
f=m?A.q4(o.c,n,t):255
a7=A.cRc(255-a9,255-b0,255-e,255-b1)
j.saC(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
default:throw C.t(A.cn("Unhandled color mode: "+C.A(b4)))}}return s},
v1:function v1(d,e){this.a=d
this.b=e},
bhg:function bhg(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
asJ:function asJ(){},
asM:function asM(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d7K(d,e){var x,w
switch(d){case"lsct":x=new A.asN()
w=e.c-e.d
e.ae()
if(w>=12){if(e.iM(4)!=="8BIM")C.aA(A.cn("Invalid key in layer additional data"))
x.c=e.iM(4)}if(w>=16)e.ae()
return x
default:return new A.a2A(e)}},
RE:function RE(){},
bhf:function bhf(){this.a=null},
a2C:function a2C(){},
v2:function v2(d,e,f){this.a=d
this.b=e
this.c=f},
lN:function lN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2B:function a2B(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
RF:function RF(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
asQ:function asQ(){this.y=this.b=this.a=0},
Au(d,e){return(B.rS[d>>>8]<<17|B.rS[e>>>8]<<16|B.rS[d&255]<<1|B.rS[e&255])>>>0},
tg:function tg(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bhl:function bhl(){this.b=this.a=null},
awK:function awK(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oV:function oV(d,e){this.a=d
this.b=e},
bqC:function bqC(){this.a=null
this.b=$},
bqO:function bqO(d){this.a=d
this.c=this.b=0},
awN:function awN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cAX(d,e,f){var x=new A.bqQ(e,d),w=y.s
x.e=C.ca(e,null,!1,w)
x.f=C.ca(e,null,!1,w)
return x},
bqQ:function bqQ(d,e){var _=this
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
awO:function awO(d,e,f,g){var _=this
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
LT:function LT(d,e){this.a=d
this.b=e},
le:function le(d,e){this.a=d
this.b=e},
tx:function tx(d,e){this.a=d
this.b=e},
bqR:function bqR(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cKb(){return new A.b8w(new Uint8Array(4096))},
b8w:function b8w(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bqP:function bqP(){this.b=this.a=null
this.c=$},
cBd(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.ca(8,null,!1,y.ak),s=C.ca(4,null,!1,y.Z)
return new A.bs6(d,e,new A.bsc(),new A.bsg(),new A.bs8(x,w),new A.bsi(v,u),t,s,new Uint8Array(4))},
cNN(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bs6:function bs6(d,e,f,g,h,i,j,k,l){var _=this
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
_.a9=_.D=$
_.ad=null
_.ap=$},
bsj:function bsj(){},
cNK(d){var x=new A.a5X(d)
x.b=254
x.c=0
x.d=-8
return x},
a5X:function a5X(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fd(d,e,f){return D.i.ke(D.i.Y(d+2*e+f+2,2),32)},
daW(d){var x,w=C.b([A.fd(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.fd(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.fd(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.fd(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.y_(x*32,4,w)},
daO(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cC(d,null,0),r=s.Lb(),q=A.fd(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.Lb()
r=A.fd(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.Lb()
q=A.fd(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.Lb()
r=A.fd(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
daM(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.w0(v,u,u+4,x)}},
cBe(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qz()[v+J.K(d.a,d.d+(-32+u))]
J.cf(d.a,d.d+(x+u),t)}x+=32}},
daU(d){A.cBe(d,4)},
daV(d){A.cBe(d,8)},
daT(d){A.cBe(d,16)},
daS(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.fd(v,u,t))
x=A.fd(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.fd(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.fd(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.fd(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.fd(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.fd(o,p,q))},
daR(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.fd(w,v,u))
x=A.fd(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.fd(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.fd(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.fd(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.fd(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.fd(q,p,p))},
daY(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.ke(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.ke(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.ke(D.i.Y(r+q+1,1),32))
d.m(0,96,A.fd(v,w,x))
d.m(0,64,A.fd(w,x,u))
p=A.fd(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.fd(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.fd(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.fd(s,r,q))},
daX(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
d.m(0,32,A.fd(w,v,u))
x=A.fd(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.fd(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.fd(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.fd(s,r,q))
d.m(0,99,A.fd(r,q,p))},
daP(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.ke(D.i.Y(w+v+1,1),32))
x=D.i.ke(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.fd(w,v,u))
x=A.fd(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.fd(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
daN(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.ke(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.ke(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.ke(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.ke(D.i.Y(u+v+1,1),32))
d.m(0,3,A.fd(s,r,q))
d.m(0,2,A.fd(t,s,r))
p=A.fd(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.fd(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.fd(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.fd(u,v,w))},
db8(d){var x
for(x=0;x<16;++x)d.qh(x*32,16,d,-32)},
db6(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.w0(u,t,t+16,v)
x+=32}},
bsa(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.w0(w,v,v+16,d)}},
daZ(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bsa(D.i.Y(x,5),d)},
db0(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bsa(D.i.Y(x,4),d)},
db_(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bsa(D.i.Y(x,4),d)},
db1(d){A.bsa(128,d)},
db9(d){var x
for(x=0;x<8;++x)d.qh(x*32,8,d,-32)},
db7(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.w0(u,t,t+8,v)
x+=32}},
bsb(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.w0(w,v,v+8,d)}},
db2(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bsb(D.i.Y(x,4),d)},
db3(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bsb(D.i.Y(x,3),d)},
db4(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bsb(D.i.Y(x,3),d)},
db5(d){A.bsb(128,d)},
EU(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bs9(d,e,f,g,h){A.EU(d,0,0,e,f+g)
A.EU(d,0,1,e,f+h)
A.EU(d,0,2,e,f-h)
A.EU(d,0,3,e,f-g)},
daQ(){var x,w,v,u
if(!$.cNL){for(x=-255;x<=255;++x){w=$.aRd()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cwJ()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cwK()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cwL()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qz()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cNL=!0}},
bs7:function bs7(){},
daL(){var x,w=J.kg(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a5W(w)},
dbo(){var x,w,v,u,t=new Uint8Array(3),s=J.kg(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kg(8,x)
for(u=0;u<8;++u)v[u]=A.daL()
s[w]=v}D.T.it(t,0,3,255)
return new A.bsh(t,s)},
bsc:function bsc(){this.d=$},
bsg:function bsg(){},
bsi:function bsi(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a5W:function a5W(d){this.a=d},
bsh:function bsh(d,e){this.a=d
this.b=e},
bs8:function bs8(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
M6:function M6(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
axq:function axq(){this.b=this.a=0},
axs:function axs(d,e,f){this.a=d
this.b=e
this.c=f},
axr:function axr(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
axt:function axt(d,e,f){this.a=d
this.b=e
this.c=f},
cBf(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.axo(d,u)
u=t.d=J.dW(D.cs.gal(u),0,null)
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
return new A.a5Y(t,e,w,v)},
EV(d,e){return D.i.Y(d+D.i.ei(1,e)-1,e)},
a5Y:function a5Y(d,e,f,g){var _=this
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
anA:function anA(d,e,f,g){var _=this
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
axo:function axo(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bsd:function bsd(d,e){this.a=d
this.b=e},
bse(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
B5(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
M8(d){if(d<0)return 0
if(d>255)return 255
return d},
bsf(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dba(d,e,f){return 4278190080},
dbb(d,e,f){return e},
dbg(d,e,f){return d[f]},
dbh(d,e,f){return d[f+1]},
dbi(d,e,f){return d[f-1]},
dbj(d,e,f){var x=d[f]
return A.B5(A.B5(e,d[f+1]),x)},
dbk(d,e,f){return A.B5(e,d[f-1])},
dbl(d,e,f){return A.B5(e,d[f])},
dbm(d,e,f){return A.B5(d[f-1],d[f])},
dbn(d,e,f){return A.B5(d[f],d[f+1])},
dbc(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.B5(A.B5(e,x),A.B5(w,v))},
dbd(d,e,f){var x=d[f],w=d[f-1]
return A.bsf(x>>>24,e>>>24,w>>>24)+A.bsf(x>>>16&255,e>>>16&255,w>>>16&255)+A.bsf(x>>>8&255,e>>>8&255,w>>>8&255)+A.bsf(x&255,e&255,w&255)<=0?x:e},
dbe(d,e,f){var x=d[f],w=d[f-1]
return(A.M8((e>>>24)+(x>>>24)-(w>>>24))<<24|A.M8((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.M8((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.M8((e&255)+(x&255)-(w&255)))>>>0},
dbf(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.B5(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.M8(u+D.i.b8(u-(t>>>24),2))<<24|A.M8(x+D.i.b8(x-(t>>>16&255),2))<<16|A.M8(w+D.i.b8(w-(t>>>8&255),2))<<8|A.M8(v+D.i.b8(v-(t&255),2)))>>>0},
M7:function M7(d,e){this.a=d
this.b=e},
axp:function axp(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bt0:function bt0(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a66:function a66(){},
anB:function anB(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cJ4(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.amO(x,w,new Int16Array(128))
x.a0o(0)
return x},
d3v(){var x,w=J.kg(5,y.x)
for(x=0;x<5;++x)w[x]=A.cJ4()
return new A.a_h(w)},
amO:function amO(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
a_h:function a_h(d){this.a=d},
Tv:function Tv(d,e){this.a=d
this.b=e},
axL:function axL(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
anC:function anC(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
axK:function axK(){this.b=this.a=null},
cJ7(d){return new A.a_x(d.a,d.b,D.T.ju(d.c,0))},
b5f:function b5f(d,e){this.a=d
this.b=e},
a_x:function a_x(d,e,f){this.a=d
this.b=e
this.c=f},
is(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nu(null,null,null,d,k,h,g,0)
x.gjc().push(x)
x.aeP(o,i,e,f,j,l,m,n,p)
return x},
PV(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Zh(t)
x=d.c
x=x==null?u:A.cJ7(x)
w=d.w
v=d.r
t=new A.nu(u,x,t,u,v,w,d.y,d.z)
t.aIW(d,e,f,g)
return t},
D9(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pP(0,f)
x=d.e
x=x==null?t:A.Zh(x)
w=d.c
w=w==null?t:A.cJ7(w)
v=d.w
u=d.r
s=new A.nu(s,w,x,t,u,v,d.y,d.z)
s.aIU(d,e,f)
return s},
alX:function alX(d,e){this.a=d
this.b=e},
nu:function nu(d,e,f,g,h,i,j,k){var _=this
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
b63:function b63(d,e){this.a=d
this.b=e},
b62:function b62(){},
mL:function mL(){},
d43(d,e,f){return new A.PY(new Uint16Array(d*e*f),d,e,f)},
PY:function PY(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d44(d,e,f){return new A.PZ(new Float32Array(d*e*f),d,e,f)},
PZ:function PZ(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_D:function a_D(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_E:function a_E(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_F:function a_F(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_G:function a_G(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Q_:function Q_(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Q0:function Q0(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Q1:function Q1(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d45(d,e,f){return new A.Q2(new Uint32Array(d*e*f),d,e,f)},
Q2:function Q2(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Q3:function Q3(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cJm(d,e,f){return new A.Q4(new Uint8Array(d*e*f),null,d,e,f)},
Q4:function Q4(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
anD:function anD(d,e){this.a=d
this.b=e},
bf1:function bf1(){},
arz:function arz(d,e,f){this.c=d
this.a=e
this.b=f},
arA:function arA(d,e,f){this.c=d
this.a=e
this.b=f},
arB:function arB(d,e,f){this.c=d
this.a=e
this.b=f},
arC:function arC(d,e,f){this.c=d
this.a=e
this.b=f},
arD:function arD(d,e,f){this.c=d
this.a=e
this.b=f},
arE:function arE(d,e,f){this.c=d
this.a=e
this.b=f},
arG:function arG(d,e,f){this.c=d
this.a=e
this.b=f},
a1Q:function a1Q(d,e,f){this.c=d
this.a=e
this.b=f},
cL0(d){return new A.uT(new Uint8Array(C.cE(d.c)),d.a,d.b)},
uT:function uT(d,e,f){this.c=d
this.a=e
this.b=f},
czY(d){return new A.Ka(-1,0,-d.c,d)},
Ka:function Ka(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czZ(d){return new A.Kb(-1,0,-d.c,d)},
Kb:function Kb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cA_(d){return new A.Kc(-1,0,-d.c,d)},
Kc:function Kc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cA0(d){return new A.Kd(-1,0,-d.c,d)},
Kd:function Kd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cA1(d){return new A.Ke(-1,0,-d.c,d)},
Ke:function Ke(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cA2(d){return new A.Kf(-1,0,-d.c,d)},
Kf:function Kf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uY(d,e,f,g,h){d.h0(0,e-1,f)
return new A.bg6(d,e,e+g-1,f+h-1)},
bg6:function bg6(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a2f(d){return new A.Kg(-1,0,0,-1,0,d)},
Kg:function Kg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cA3(d){return new A.Kh(-1,0,-d.c,d)},
Kh:function Kh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2g(d){return new A.Ki(-1,0,0,-2,0,d)},
Ki:function Ki(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cA4(d){return new A.Kj(-1,0,-d.c,d)},
Kj:function Kj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2h(d){return new A.Kk(-1,0,0,-(d.c<<2>>>0),d)},
Kk:function Kk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bg7(d){return new A.Kl(-1,0,-d.c,d)},
Kl:function Kl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fk:function fk(){},
dle(d,e){switch(e.a){case 0:A.aQC(d)
break
case 1:A.dlh(d)
break
case 2:A.dlf(d)
break}return d},
dlh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gjc().length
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
if(l==null)l=new A.fk()
t=u.a
k=t==null?i:t.dW(m,o,i)
if(k==null)k=new A.fk()
j=l.ge4(l)
l.se4(0,k.ge4(k))
k.se4(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dW(m,n,i)
if(l==null)l=new A.fk()
t=u.a
k=t==null?i:t.dW(m,o,i)
if(k==null)k=new A.fk()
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
aQC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gjc().length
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
if(k==null)k=new A.fk()
t=u.a
j=t==null?h:t.dW(m,n,h)
if(j==null)j=new A.fk()
i=k.ge4(k)
k.se4(0,j.ge4(j))
j.se4(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dW(l,n,h)
if(k==null)k=new A.fk()
t=u.a
j=t==null?h:t.dW(m,n,h)
if(j==null)j=new A.fk()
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
dlf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gjc().length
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
if(j==null)j=new A.fk()
t=u.a
i=t==null?g:t.dW(l,o,g)
if(i==null)i=new A.fk()
h=j.ge4(j)
j.se4(0,i.ge4(i))
i.se4(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dW(k,m,g)
if(j==null)j=new A.fk()
t=u.a
i=t==null?g:t.dW(l,o,g)
if(i==null)i=new A.fk()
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
b1R:function b1R(d,e){this.a=d
this.b=e},
cn(d){return new A.a_H(d)},
a_H:function a_H(d){this.a=d},
dd(d,e,f,g){var x=J.ao(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mP(d,g,Math.min(w,x),g,e)},
cC(d,e,f){var x=d.a,w=d.d,v=J.bU(x),u=e==null?d.c:d.d+f+e
return new A.mP(x,d.b,Math.min(v,u),w+f,d.e)},
mP:function mP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
re(d,e){return new A.ark(d,new Uint8Array(e))},
ark:function ark(d,e){this.a=0
this.b=d
this.c=e},
RO:function RO(d,e){this.a=d
this.b=e},
cKH(d){return new Int8Array(d)},
d66(d){return new Uint16Array(d)},
daC(d){throw C.t(C.bs("Uint64List not supported on the web."))},
d4h(d,e,f){return J.cxb(d,e,f)},
cNt(d,e){return J.pk(d,e,null)},
d2S(d){return J.cx8(d,0,null)},
d2T(d){return d.a0K(0,0,null)},
dlr(d){var x,w,v,u,t=d.gA(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
yN(d,e){var x,w,v=J.ao(d),u=v.gA(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hl[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hl[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hl[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hl[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hl[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hl[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hl[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hl[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hl[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cCT(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc0(0)
if(k==null)k=e.gbw(0)
if(h==null)h=d.gc0(0)<e.gc0(0)?d.gc0(0):e.gc0(0)
if(g==null)g=d.gbw(0)<e.gbw(0)?d.gbw(0):e.gbw(0)
x=f===B.vU
if(!x&&d.gp6())d=d.a1v(d.gof())
w=k/g
v=l/h
u=y.p
t=J.kg(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.F(s*w)
r=J.kg(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.F(q*v)
if(x)A.dfa(e,d,i,j,h,g,r,t,null,B.EV)
else A.deD(e,d,i,j,h,g,r,t,f,!1,null,B.EV)
return d},
dfa(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dW(t,s,x)
if(x==null)x=new A.fk()
e.uk(f+u,v,x)}},
deD(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dW(t,s,x)
if(x==null)x=new A.fk()
A.dkM(e,f+u,v,x,null,l,!1,n,o)}},
dkM(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.ar8(a6,a7))return a5
if(b0===B.vU||a5.gp6())if(a5.ar8(a6,a7)){a5.n7(a6,a7).eq(0,a8)
return a5}x=a8.ghV()
w=a8.ghJ()
v=a8.ghR()
u=a8.gA(a8)<4?1:a8.gi0()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n7(a6,a7)
r=s.ghV()
q=s.ghJ()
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
l=D.k.ao(t,0.01,1)
m=t<0
h=m?0:1
g=D.k.ao(x/l*h,0,0.99)
h=D.k.ao(t,0.01,1)
l=m?0:1
f=D.k.ao(w/h*l,0,0.99)
l=D.k.ao(t,0.01,1)
m=m?0:1
e=D.k.ao(v/l*m,0,0.99)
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
s.shJ(w*t+q*o*a4)
s.shR(v*t+p*o*a4)
s.si0(t+o*a4)
return a5},
dl6(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaL(0)===0)return d
x=D.k.ao(Math.min(g,h),0,d.gc0(0)-1)
w=D.k.ao(Math.min(i,j),0,d.gbw(0)-1)
v=D.k.ao(Math.max(g,h),0,d.gc0(0)-1)-x+1
u=D.k.ao(Math.max(i,j),0,d.gbw(0)-1)-w+1
if(e)t=f.gaL(0)===255
else t=!0
if(t){s=d.a.om(0,x,w,v,u)
for(t=s.a;s.v();)t.eq(0,f)}else{r=f.gaL(0)/255
s=d.a.om(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.v();){l=m.gaC(m)
k=!D.T.ga2(t)?t[0]:0
m.saC(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaL(m)
m.saL(0,k*(1-(p?t[3]:255)))}}return d},
d2p(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.Zp(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Zp(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Zp(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Zp(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Zq(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Zq(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Zq(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Zq(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Zp(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Zq(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Zp(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Zq(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Zp(d,e,f){var x,w,v,u,t=$.pi()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qA()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Zq(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cRP(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b6N().auz(d))return new A.Qr()
x=new A.a2k(A.czl())
if(x.ES(d))return x
w=new A.b3z()
w.f=A.dd(d,!1,n,0)
w.a=new A.am6(C.b([],y.b))
if(w.ad9())return w
v=new A.axK()
if(v.ES(d))return v
u=new A.bqP()
if(u.ZP(A.dd(d,!1,n,0))!=null)return u
if(A.cAc(d).c===943870035)return new A.bhf()
if(A.d2o(d))return new A.b08()
if(A.cxJ(A.dd(d,!1,n,0)))return new A.Xk(!1)
t=new A.bqC()
s=A.dd(d,!1,n,0)
r=t.a=new A.awK(B.uS)
r.n_(0,s)
if(r.arC())return t
q=new A.an3()
r=A.dd(d,!1,n,0)
q.a=r
r=A.cJ8(r)
q.b=r
if(r!=null)return q
p=new A.bhl()
if(p.kh(d)!=null)return p
o=new A.bgu(C.b([],y.T))
if(o.ES(d))return o
return n},
aQs(d){var x=A.cRP(d)
return x==null?null:x.lu(0,d,null)},
do0(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cCa==null){x=$.cCa=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cCa,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dlv(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aE(0,274)){x=d8.h(0,d7).gh6(0)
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
r.e=A.Zh(d8)
r.gtA().h(0,d7).sh6(0,d6)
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
c1=D.i.ao((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1-88*b9-183*c0+128,8)
c2=D.i.ao((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1+454*b9+128,8)
c3=D.i.ao((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.eX(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eX(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eX(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eX(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eX(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eX(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eX(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eX(d,g,c1,c2,c3)}++d}++g}break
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
d2=255-D.i.ao(D.k.F(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.F(D.k.ao(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.ao(D.k.F(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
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
default:throw C.t(A.cn("Unsupported color mode"))}return r},
dbI(d,e,f,g,h,i){A.dbF(i,d,e,f,g,h,!0,i)},
dbJ(d,e,f,g,h,i){A.dbG(i,d,e,f,g,h,!0,i)},
dbH(d,e,f,g,h,i){A.dbE(i,d,e,f,g,h,!0,i)},
Tu(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cf(f.a,f.d+x,w+v)}},
dbF(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dd(d,!1,v,u),r=A.dd(d,!1,v,u),q=A.cC(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.Tu(A.cC(s,v,1),q,A.cC(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Tu(s,A.cC(q,v,x),r,1,!0)
A.Tu(A.cC(s,v,1),q,A.cC(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dbG(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dd(d,!1,x,w),t=A.dd(k,!1,x,w),s=A.cC(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.Tu(A.cC(u,x,1),s,A.cC(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.Tu(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dbE(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dd(d,!1,s,r),o=A.dd(k,!1,s,r),n=A.cC(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.Tu(A.cC(p,s,1),n,A.cC(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Tu(p,A.cC(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cf(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dj4(d){var x="ifd0",w=A.D9(d,!1,!1)
if(!d.gtA().h(0,x).a.aE(0,274)||d.gtA().h(0,x).gh6(0)===1)return w
w.e=A.Zh(d.gtA())
w.gtA().h(0,x).sh6(0,null)
switch(d.gtA().h(0,x).gh6(0)){case 2:return A.aQC(w)
case 3:return A.dle(w,B.al4)
case 4:return A.aQC(A.Ne(w,180))
case 5:return A.aQC(A.Ne(w,90))
case 6:return A.Ne(w,90)
case 7:return A.aQC(A.Ne(w,-90))
case 8:return A.Ne(w,-90)}return w},
cRl(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.gp6()
if(d.gtA().h(0,"ifd0").a.aE(0,274)&&d.gtA().h(0,"ifd0").gh6(0)!==1)d=A.dj4(d)
x=D.k.af(e*(d.gbw(0)/d.gc0(0)))
if(e<=0)e=D.k.af(x*(d.gc0(0)/d.gbw(0)))
w=x
if(e===d.gc0(0)&&x===d.gbw(0))return A.D9(d,!1,!1)
v=new Int32Array(e)
u=d.gc0(0)/e
for(t=0;t<e;++t)v[t]=D.k.F(t*u)
s=d.gjc().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.PV(n,x,!0,e)
l=q==null
if(!l)q.mG(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geK())!=null)for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.n7(l,g)
l=D.k.F(l.ge4(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lO(t,h,l)}}else for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dW(l,g,f)
m.uk(t,h,l==null?new A.fk():l)}}}q.toString
return q},
Ne(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.gp6()
if(D.i.ah(a6,90)===0)switch(D.i.b8(a6,90)){case 1:return A.dhN(a7)
case 2:return A.dhL(a7)
case 3:return A.dhM(a7)
default:return A.D9(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gc0(0)
t=a7.gc0(0)
s=a7.gbw(0)
r=a7.gbw(0)
q=0.5*a7.gc0(0)
p=0.5*a7.gbw(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gjc().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.Dl()
if(h==null){g=D.k.F(s)
h=A.PV(a7,D.k.F(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gaa(t);t.v();){f=t.gP(t)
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
g=a2<(g==null?0:g)}}if(g)h.uk(e,d,i.azR(a1,a2,B.aoB))}}l.toString
return l},
dhN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjc(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=v==null
r=s?k:v.Dl()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.PV(t,q==null?0:q,!0,o)}if(s)v=r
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
r.uk(l,m,s==null?new A.fk():s);++l}++m}}v.toString
return v},
dhL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjc(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.Dl()
if(n==null)n=A.D9(t,!0,!0)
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
n.uk(l,m,r==null?new A.fk():r);++l}++m}}v.toString
return v},
dhM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjc(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.Dl()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.PV(t,p==null?0:p,!0,n)}if(s)v=q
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
q.uk(l,m,p==null?new A.fk():p);++l}++m}}v.toString
return v},
djv(a8,a9,b0,b1,b2){var x,w=a8.gie(a8)-a9,v=a8.giy(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gie(a8)+1-a9,s=a8.giy(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gie(a8)+1-a9,p=a8.giy(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gie(a8)-a9,m=a8.giy(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gie(a8)+0.5-a9,j=a8.giy(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gie(a8)+0.5-a9,g=a8.giy(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gie(a8)-a9,d=a8.giy(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gie(a8)+1-a9,a2=a8.giy(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gie(a8)+0.5-a9,a5=a8.giy(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cqM(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dp2(d){$.cEF().m(0,0,d)
return $.cWF()[0]},
cTf(d,e,f,g){return(D.i.ao(d,0,255)|D.i.ao(e,0,255)<<8|D.i.ao(f,0,255)<<16|D.i.ao(g,0,255)<<24)>>>0},
vP(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdw(),q=d.geK(),p=q==null?null:q.gdw()
if(p==null)p=d.gdw()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gjf():d.h(0,0)
e.m(0,0,A.aQl(C.kV(d.h(0,0))?D.k.eH(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aQl(d.h(0,v),p,r))
else if(x===2){u=A.aQl(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aQl(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aQl(d.h(0,v),p,r))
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
h.eq(0,d)
return h}switch(f.a){case 3:if(v)w=new A.zc(new Uint8Array(g))
else w=h
return A.vP(d,w,e)
case 0:return A.vP(d,v?new A.Or(g,0):h,e)
case 1:return A.vP(d,v?new A.Ot(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Ov(g,new Uint8Array(v))}else w=h
return A.vP(d,w,e)
case 4:if(v)w=new A.Os(new Uint16Array(g))
else w=h
return A.vP(d,w,e)
case 5:if(v)w=new A.Ou(new Uint32Array(g))
else w=h
return A.vP(d,w,e)
case 6:if(v)w=new A.Op(new Int8Array(g))
else w=h
return A.vP(d,w,e)
case 7:if(v)w=new A.On(new Int16Array(g))
else w=h
return A.vP(d,w,e)
case 8:if(v)w=new A.Oo(new Int32Array(g))
else w=h
return A.vP(d,w,e)
case 9:if(v)w=new A.Ok(new Uint16Array(g))
else w=h
return A.vP(d,w,e)
case 10:if(v)w=new A.Ol(new Float32Array(g))
else w=h
return A.vP(d,w,e)
case 11:if(v)w=new A.Om(new Float64Array(g))
else w=h
return A.vP(d,w,e)}},
k5(d){return 0.299*d.gaC(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cRc(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hq(d){var x,w,v,u=$.cEE()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cWD()[0]
if(d===0)return x>>>16
if($.iq==null)A.jc()
w=$.cIw.dm()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d2Q(x)},
d2Q(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n9(t+(D.i.eD(1,x-1)-1)+(D.i.fV(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
jc(){var x,w,v,u,t=$.iq
if(t!=null)return t
x=new Uint32Array(65536)
$.iq=J.cx8(D.cs.gal(x),0,null)
t=new Uint16Array(512)
$.cIw.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d2R(w)
t=$.iq
t.toString
return t},
d2R(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[82]
A=a.updateHolder(c[79],A)
B=c[85]
A.b56.prototype={
aIM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.bu0.prototype={}
A.cnj.prototype={
bfY(d,e,f,g){var x,w,v,u,t,s=null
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
return!1}if(s!=null)e.lj(s)
x=new A.arl(new Uint8Array(32768),B.lS)
new A.b6d(d,x).aYf()
s=J.dW(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ae()}if(s!=null)e.lj(s)
return!0}}
A.bu1.prototype={}
A.cnk.prototype={
apf(d,e){var x=A.czQ(B.k8,32768)
this.aph(A.ans(d,B.lS,null,null),x,e,!1,null)
return x.UN()},
aph(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k8
x=(D.i.ao(15,0,15)-8<<4|8)>>>0
e.bd(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bd(u)
t=d.c
s=A.dlr(d)
d.c=t
u=f==null?6:f
A.d16(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k8){e.bd(r)
e.bd(q)
e.bd(p)
e.bd(u)}else{e.bd(u)
e.bd(p)
e.bd(q)
e.bd(r)}}}
A.U1.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.aXM.prototype={
aP3(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aRU(d)
if(x==null)return!1
$.wz.b=x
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
u.c=$.cWn()
u=t.R8
u.a=w
u.c=$.cWm()
u=t.RG
u.a=v
u.c=$.cWl()
t.am=t.ap=0
t.ad=8
t.aeW()
t.ay=2*t.Q
D.dx.it(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aP2(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Xf()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.vk&&t.c!==666
else s=w}else s=w
if(s){switch($.wz.dm().e){case 0:v=t.aP6(d)
break
case 1:v=t.aP4(d)
break
case 2:v=t.aP5(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c4Y){t.kD(2,3)
t.D3(256,B.rG)
t.amH()
s=t.ad
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kD(2,3)
t.D3(256,B.rG)
t.amH()}t.ad=7}else{t.akf(0,0,!1)
if(d===B.c4Z){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Xf()}}if(d!==B.oh)return 0
return 1},
aeW(){var x=this,w=x.p1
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
x.y2=x.a9=x.bA=x.D=0},
Zy(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cHp(d,v[t+1],v[t],r))++t
if(A.cHp(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
aif(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aL4(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.aif(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.aif(x,u)
v.RG.Wu(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.zq[w]*2+1]!==0)break}u=v.bA
u===$&&C.a()
v.bA=u+(3*(w+1)+5+5+4)
return w},
b6F(d,e,f){var x,w,v,u=this
u.kD(d-257,5)
x=e-1
u.kD(x,5)
u.kD(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kD(v[B.zq[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.aiP(v,d-1)
v=u.p2
v===$&&C.a()
u.aiP(v,x)},
aiP(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
b3E(d,e,f){var x,w,v=this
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
D3(d,e){var x=d*2
this.kD(e[x]&65535,e[x+1]&65535)},
kD(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ap
if(v>16-e){x===$&&C.a()
v=w.ap=(x|D.i.eD(d,v)&65535)>>>0
w.pv(v)
w.pv(A.qw(v,8))
w.ap=A.qw(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ap=(x|D.i.eD(d,v)&65535)>>>0
w.am=v+e}},
Ie(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bN
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qw(d,8)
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
r[x]=w+1}else{r=s.a9
r===$&&C.a()
s.a9=r+1
r=s.p1
r===$&&C.a()
x=(B.PR[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cOy(d-1)*2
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
u+=w[t*2]*(5+B.rB[t])}u=A.qw(u,3)
w=s.a9
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
aaT(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.D3(u,d)
else{t=B.PR[u]
r.D3(t+256+1,d)
s=B.Mz[t]
if(s!==0)r.kD(u-B.aIa[t],s);--v
t=A.cOy(v)
r.D3(t,e)
s=B.rB[t]
if(s!==0)r.kD(v-B.b6w[t],s)}}while(x<r.y2)}r.D3(256,d)
r.ad=d[513]},
aAW(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qw(u,2)?0:1},
amH(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ap
w===$&&C.a()
x.pv(w)
x.pv(A.qw(w,8))
x.am=x.ap=0}else if(w>=8){w=x.ap
w===$&&C.a()
x.pv(w)
x.ap=A.qw(x.ap,8)
x.am=x.am-8}},
a9A(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ap
w===$&&C.a()
x.pv(w)
x.pv(A.qw(w,8))}else if(w>0){w=x.ap
w===$&&C.a()
x.pv(w)}x.am=x.ap=0},
wC(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.aAW()
s.p4.Wu(s)
s.R8.Wu(s)
v=s.aL4()
w=s.bA
w===$&&C.a()
u=A.qw(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.qw(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.akf(x,r,d)
else if(t===u){s.kD(2+(d?1:0),3)
s.aaT(B.rG,B.Qg)}else{s.kD(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b6F(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.aaT(x,r)}s.aeW()
if(d)s.a9A()
s.fr=s.id
s.Xf()},
aP6(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.vk;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.XG()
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
s.wC(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wC(!1)}r=d===B.oh
s.wC(r)
return r?3:1},
akf(d,e,f){var x,w=this
w.kD(f?1:0,3)
w.a9A()
w.ad=8
w.pv(e)
w.pv(A.qw(e,8))
x=(~e>>>0)+65536&65535
w.pv(x)
w.pv(A.qw(x,8))
x=w.ax
x===$&&C.a()
w.b3E(x,d,e)},
XG(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.b46(x,n.id+n.k2,u)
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
aP4(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.vk,w=$.wz.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.XG()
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
if(u!==2)m.fx=m.afy(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.Ie(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wz.b
if(s===$.wz)C.aA(C.anW(w))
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
o=m.Ie(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wC(!1)}x=d===B.oh
m.wC(x)
return x?3:1},
aP5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.vk,w=$.wz.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.XG()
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
if(v!==0){s=$.wz.b
if(s===$.wz)C.aA(C.anW(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.afy(v)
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
n=l.Ie(u-1-l.fy,t-3)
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
if(n)l.wC(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.Ie(0,u[t-1]&255))l.wC(!1)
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
l.Ie(0,x[w-1]&255)
l.go=0}x=d===B.oh
l.wC(x)
return x?3:1},
afy(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wz.dm().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wz.dm().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wz.dm().a)i=i>>>2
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
b46(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iL(f)
u=v.gA(0)
if(u===0)return 0
t=v.h8()
s=t.length
if(u>s)u=s
D.T.hp(d,e,e+u,t)
r.e+=u
r.d=A.yN(t,r.d)
return u},
Xf(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.auK(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aRU(d){switch(d){case 0:return new A.tJ(0,0,0,0,0)
case 1:return new A.tJ(4,4,8,4,1)
case 2:return new A.tJ(4,5,16,8,1)
case 3:return new A.tJ(4,6,32,32,1)
case 4:return new A.tJ(4,4,16,16,2)
case 5:return new A.tJ(8,16,32,32,2)
case 6:return new A.tJ(8,16,128,128,2)
case 7:return new A.tJ(8,32,128,256,2)
case 8:return new A.tJ(32,128,258,1024,2)
case 9:return new A.tJ(32,258,258,4096,2)}return null}}
A.tJ.prototype={}
A.bRu.prototype={
aRD(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
if(o!==r){k=a0.bA
k===$&&C.a()
a0.bA=k+(r-o)*d[s]
d[p]=r}--l}}},
Wu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b8(n,2);q>=1;--q)d.Zy(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.Zy(g,1)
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
d.Zy(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aRD(d)
A.dcA(g,p,d.rx)}}
A.ci2.prototype={}
A.b6d.prototype={
gt6(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aYf(){var x,w,v=this
v.e=v.d=0
if(v.gt6()==null)return
while(!0){x=v.gt6()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b2b())return}},
b2b(){var x,w,v,u=this,t=u.gt6()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pw(3)
switch(D.i.Y(v,1)){case 0:if(u.b2u()===-1)return!1
break
case 1:if(u.abv($.cUo(),$.cUn())===-1)return!1
break
case 2:if(u.b2h()===-1)return!1
break
default:return!1}return(v&1)===0},
pw(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.gt6()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.gt6()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eD(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ei(1,d)
t.d=D.i.ik(w,d)
t.e=x-d
return(w&u-1)>>>0},
ZN(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.gt6()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.gt6()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eD(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eD(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ik(v,s)
r.e=w-s
return t&65535},
b2u(){var x,w,v=this
v.e=v.d=0
x=v.pw(16)
w=v.pw(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gt6().gA(0))return-1
v.c.bry(v.gt6().iL(x))
return 0},
b2h(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pw(5)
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
v[B.zq[u]]=t}s=A.amN(v)
r=m+x
q=new Uint8Array(r)
p=J.dW(D.T.gal(q),0,m)
o=J.dW(D.T.gal(q),m,x)
if(n.aOj(r,s,q)===-1)return-1
return n.abv(A.amN(p),A.amN(o))},
abv(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.ZN(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bd(w&255)
continue}v=w-257
u=B.biN[v]+p.pw(B.bkX[v])
t=p.ZN(e)
if(t<0||t>29)return-1
s=B.biZ[t]+p.pw(B.rB[t])
for(r=-s;u>s;){x.lj(x.iB(r))
u-=s}if(u===s)x.lj(x.iB(r))
else x.lj(x.a7D(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gt6()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.ao(r,0,q)}return 0},
aOj(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.ZN(e)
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
A.bu_.prototype={
Aj(d){var x=A.czQ(B.lS,32768)
B.adx.bfY(A.ans(d,B.k8,null,null),x,!1,!1)
return x.UN()}}
A.azY.prototype={
apc(d,e,f){var x=A.czQ(B.k8,32768)
B.wi.aph(A.ans(d,B.lS,null,null),x,e,!1,null)
return x.UN()},
r2(d){return this.apc(d,null,15)}}
A.ags.prototype={
L(){return"ByteOrder."+this.b}}
A.b6j.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aCF(d,e){var x=this.b
if(x==null)return A.ans(C.b([],y.t),B.lS,null,null)
return A.ans(x,this.a,d,e)},
cu(){var x=this.b
x.toString
return x[this.c++]},
h8(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gA(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dW(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b6k.prototype={
ae(){var x=this,w=x.cu(),v=x.cu(),u=x.cu(),t=x.cu()
if(x.a===B.k8)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iL(d){var x=this,w=x.aCF(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.arl.prototype={
UN(){return J.dW(D.T.gal(this.c),this.c.byteOffset,this.b)},
bd(d){var x,w,v=this
if(v.b===v.c.length)v.b1z()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
auK(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Zd(w-u)
D.T.hp(v,x,w,d)
t.b+=e},
lj(d){return this.auK(d,null)},
bry(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Zd(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dX(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a7D(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dW(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iB(d){return this.a7D(d,null)},
Zd(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hp(u,0,v,w)
this.c=u},
b1z(){return this.Zd(null)},
gA(d){return this.b}}
A.beb.prototype={}
A.aUT.prototype={
L(){return"Channel."+this.b}}
A.iD.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gP(d){return this.b.h(0,this.a)}}
A.Ok.prototype={
ea(d){return new A.Ok(new Uint16Array(C.cE(this.a)))},
gdw(){return B.hg},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hq(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){return this.gaC(0)},
gaC(d){var x,w=this.a
if(!D.dx.ga2(w)){w=w[0]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gaL(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dx.ga2(v)){w=A.hq(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=A.hq(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=A.hq(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=A.hq(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Ol.prototype={
ea(d){return new A.Ol(new Float32Array(C.cE(this.a)))},
gdw(){return B.hW},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge4(d){var x=this.a
return!D.ho.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.ho.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.ho.ga2(v)){v.$flags&2&&C.I(v)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Om.prototype={
ea(d){return new A.Om(new Float64Array(C.cE(this.a)))},
gdw(){return B.iZ},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge4(d){var x=this.a
return!D.hp.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hp.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hp.ga2(v)){v.$flags&2&&C.I(v)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.On.prototype={
ea(d){return new A.On(new Int16Array(C.cE(this.a)))},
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
return!D.jx.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jx.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jx.ga2(v)){w=D.k.F(w)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Oo.prototype={
ea(d){return new A.Oo(new Int32Array(C.cE(this.a)))},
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
return!D.de.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.de.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.de.ga2(v)){C.c8(w)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Op.prototype={
ea(d){return new A.Op(new Int8Array(C.cE(this.a)))},
gdw(){return B.j_},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.jy.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jy.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jy.ga2(v)){w=D.k.F(w)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Or.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.Or(this.a,x)},
gdw(){return B.eP},
geK(){return null},
Cj(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fV(x,7-d)&1}else x=0
return x},
GF(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eD(1,d))>>>0:(x&~(D.i.eD(1,d)&255))>>>0},
h(d,e){return this.Cj(e)},
m(d,e,f){return this.GF(e,f)},
ge4(d){return this.Cj(0)},
gaC(d){return this.Cj(0)},
gaM(){return this.Cj(1)},
gaN(d){return this.Cj(2)},
gaL(d){return this.Cj(3)},
gjf(){return A.k5(this)},
eq(d,e){this.hK(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.GF(0,d)
x.GF(1,e)
x.GF(2,f)
x.GF(3,g)},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1,
gA(d){return this.a}}
A.Os.prototype={
ea(d){return new A.Os(new Uint16Array(C.cE(this.a)))},
gdw(){return B.cR},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.dx.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.dx.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dx.ga2(v)){w=D.k.F(w)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Ot.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.Ot(this.a,x)},
gdw(){return B.fc},
geK(){return null},
Ck(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fV(x,6-(d<<1>>>0))&3}else x=0
return x},
GG(d,e){var x,w,v
if(d>=this.a)return
x=B.aWJ[d]
w=D.k.F(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eD(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.Ck(e)},
m(d,e,f){return this.GG(e,f)},
ge4(d){return this.Ck(0)},
gaC(d){return this.Ck(0)},
gaM(){return this.Ck(1)},
gaN(d){return this.Ck(2)},
gaL(d){return this.Ck(3)},
gjf(){return A.k5(this)},
eq(d,e){this.hK(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.GG(0,d)
x.GG(1,e)
x.GG(2,f)
x.GG(3,g)},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1,
gA(d){return this.a}}
A.Ou.prototype={
ea(d){return new A.Ou(new Uint32Array(C.cE(this.a)))},
gdw(){return B.hX},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.cs.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.cs.ga2(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.cs.ga2(v)){w=D.k.F(w)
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Ov.prototype={
ea(d){return new A.Ov(this.a,new Uint8Array(C.cE(this.b)))},
gdw(){return B.fd},
geK(){return null},
CA(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fV(x[0],4-(d<<2>>>0))&15:D.i.fV(x[1],4-((d&1)<<2))&15}return x},
I7(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.ao(D.k.F(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.CA(e)},
m(d,e,f){return this.I7(e,f)},
ge4(d){return this.CA(0)},
gaC(d){return this.CA(0)},
gaM(){return this.CA(1)},
gaN(d){return this.CA(2)},
gaL(d){return this.CA(3)},
gjf(){return A.k5(this)},
eq(d,e){this.hK(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.I7(0,d)
x.I7(1,e)
x.I7(2,f)
x.I7(3,g)},
gaa(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1,
gA(d){return this.a}}
A.zc.prototype={
aIC(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ea(d){return new A.zc(new Uint8Array(C.cE(this.a)))},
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
return!D.T.ga2(x)?x[0]:0},
gaC(d){var x=this.a
return!D.T.ga2(x)?x[0]:0},
saC(d,e){var x,w=this.a
if(!D.T.ga2(w)){x=D.k.F(e)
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
return(!D.T.ga2(x)?x[0]:0)/255},
ghJ(){return this.gaM()/255},
ghR(){return this.gaN(0)/255},
gi0(){return this.gaL(0)/255},
gjf(){return A.k5(this)},
eq(d,e){var x=this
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
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.ahl.prototype={}
A.GQ.prototype={}
A.nq.prototype={
L(){return"Format."+this.b}}
A.aga.prototype={
L(){return"BlendMode."+this.b}}
A.Pk.prototype={
LI(d){var x=$.cwZ()
if(!x.aE(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dj(x,x.r,x.e,C.F(x).i("dj<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.LI(o)+"\n"):r+("\t"+j.LI(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aE(0,m))q.m(0,m,new A.qW(C.O(v,u),new A.uw(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dj(m,m.r,m.e,C.F(m).i("dj<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.LI(k)+"\n"):r+("\t"+j.LI(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jo(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kf(19789)
a4.kf(42)
a4.ix(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qW(C.O(y.p,y.r),new A.uw(C.O(y.N,y.P))))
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
n.m(0,34665,new A.wZ(m))}else n.a.R(0,34665)
if(o.aE(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.wZ(m))}else n.a.R(0,40965)
if(o.aE(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.wZ(m))}else n.a.R(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.cY(n,n.r,n.e,C.F(n).i("cY<2>"));n.v();){m=n.d
l=B.jk[m.gfk(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.dj(o,o.r,o.e,C.F(o).i("dj<1>"));n.v();){m=n.d
if(!o.aE(0,m))o.m(0,m,new A.qW(C.O(v,r),new A.uw(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.cY(k,k.r,k.e,C.F(k).i("cY<2>"));m.v();){k=m.d
l=B.jk[k.gfk(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("c9<1>"),o=i-1,t=t.i("ct<2>"),h=0;h<i;++h){g=new C.c9(x,s).dH(0,h)
f=new C.ct(x,t).dH(0,h)
n=f.b.a
if(n.aE(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.ui(k)}if(n.aE(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.ui(k)}if(n.aE(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.ui(k)}m=u.h(0,g)
m.toString
d.alX(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ix(0)
else{m=u.h(0,new C.c9(x,s).dH(0,h+1))
m.toString
a4.ix(m)}d.alY(a4,f)
for(m=new C.dj(n,n.r,n.e,C.F(n).i("dj<1>"));m.v();){k=m.d
if(!n.aE(0,k))n.m(0,k,new A.qW(C.O(v,r),new A.uw(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.alX(a4,e,k+2+12*e.a.a)
d.alY(a4,e)}}a4.b=a2},
alX(d,e,f){var x,w,v,u,t,s,r=e.a
d.kf(r.a)
for(r=new C.dj(r,r.r,r.e,C.F(r).i("dj<1>"));r.v();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfk(w)===B.i1?B.dr:w.gfk(w)
t=v&&w.gfk(w)===B.i1?1:w.gA(w)
d.kf(x)
d.kf(u.a)
d.ix(t)
s=B.jk[w.gfk(w).a]*w.gA(w)
if(s<=4){w.jo(0,d)
for(;s<4;){d.bd(0);++s}}else{d.ix(f)
f+=s}}return f},
alY(d,e){var x,w
for(x=e.a,x=new C.cY(x,x.r,x.e,C.F(x).i("cY<2>"));x.v();){w=x.d
if(B.jk[w.gfk(w).a]*w.gA(w)>4)w.jo(0,d)}},
n_(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.au()
if(w===18761){a5.e=!1
if(a5.au()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.au()!==42){a5.e=a3
return!1}}else return!1
v=a5.ae()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qW(C.O(s,r),new A.uw(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ahl(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a2)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ae()
if(e===v)break}for(u=new C.cY(u,u.r,u.e,C.F(u).i("cY<2>"));u.v();){o=u.d
for(m=J.b8(B.zU.gej(B.zU)),f=o.a,d=o.b.a;m.v();){a0=m.gP(m)
if(f.aE(0,a0)){a5.d=x+o.h(0,a0).F(0)
l=new A.qW(C.O(s,r),new A.uw(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ahl(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a2)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zU.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
ahl(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.ae(),q=new A.aDL(t,null)
if(s>13)return q
x=B.Qn[s]
w=r*B.jk[s]
v=d.d
if((w>4?d.d=d.ae()+e:v)+w>d.c)return q
u=d.iL(w)
switch(x.a){case 0:break
case 6:q.b=new A.D8(new Int8Array(C.cE(J.cxb(D.T.gal(u.h8()),0,r))))
break
case 1:q.b=new A.zO(new Uint8Array(C.cE(u.iL(r).h8())))
break
case 7:q.b=new A.PT(new Uint8Array(C.cE(u.iL(r).h8())))
break
case 2:q.b=new A.Ix(r===0?"":u.iM(r-1))
break
case 3:q.b=A.cJj(u,r)
break
case 4:q.b=A.cJe(u,r)
break
case 5:q.b=A.cJf(u,r)
break
case 10:q.b=A.cJh(u,r)
break
case 8:q.b=A.cJi(u,r)
break
case 9:q.b=A.cJg(u,r)
break
case 11:q.b=A.cJk(u,r)
break
case 12:q.b=A.cJd(u,r)
break}d.d=v+4
return q}}
A.aDL.prototype={}
A.akM.prototype={}
A.uw.prototype={
aIN(d){d.a.aZ(0,new A.b5l(this))},
ga2(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.cY(w,w.r,w.e,C.F(w).i("cY<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.ga2(0)))return!1}return!0},
aE(d,e){return this.a.aE(0,e)},
h(d,e){var x=this.a
if(!x.aE(0,e))x.m(0,e,new A.qW(C.O(y.p,y.r),new A.uw(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qW.prototype={
ga2(d){return this.a.a===0&&this.b.ga2(0)},
bdE(d){d.a.aZ(0,new A.b5m(this))
d.b.a.aZ(0,new A.b5n(this))},
aE(d,e){return this.a.aE(0,e)},
h(d,e){if(typeof e=="string")e=B.Zx.h(0,e)
if(C.kV(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Zx.h(0,e)
if(!C.kV(e))return
if(f instanceof A.kG)this.a.m(0,e,f)
else{x=$.cwZ().h(0,e)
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
gh6(d){var x=this.a.h(0,274)
return x==null?null:x.F(0)},
sh6(d,e){this.a.R(0,274)}}
A.nt.prototype={
L(){return"IfdValueType."+this.b}}
A.kG.prototype={
iN(d,e){return 0},
F(d){return this.iN(0,0)},
rE(d){return 0},
rD(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kG&&x.gfk(x)===e.gfk(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
ui(d){}}
A.zO.prototype={
ea(d){return new A.zO(new Uint8Array(C.cE(this.a)))},
gfk(d){return B.In},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zO){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
ui(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return this.a},
jo(d,e){e.lj(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Ix.prototype={
ea(d){return new A.Ix(this.a)},
gfk(d){return B.cg},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ix){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rD(){return new Uint8Array(C.cE(new C.bQ(this.a)))},
jo(d,e){e.lj(new C.bQ(this.a))
e.bd(0)},
j(d){return this.a}}
A.IC.prototype={
aIS(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.IC(new Uint16Array(C.cE(this.a)))},
gfk(d){return B.bY},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IC){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
ui(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.dx.gal(this.a))},
jo(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kf(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.wZ.prototype={
aIP(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.wZ(new Uint32Array(C.cE(this.a)))},
gfk(d){return B.dr},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.wZ){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
ui(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.cs.gal(this.a))},
jo(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ix(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iy.prototype={
ea(d){return new A.Iy(C.fO(this.a,!0,y.i))},
gfk(d){return B.ez},
gA(d){return this.a.length},
iN(d,e){return this.a[e].F(0)},
F(d){return this.iN(0,0)},
rE(d){return this.a[0].rE(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Iy){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jo(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
e.ix(u.a)
e.ix(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.D8.prototype={
ea(d){return new A.D8(new Int8Array(C.cE(this.a)))},
gfk(d){return B.Ir},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.D8){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
ui(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.jy.gal(this.a))},
jo(d,e){e.lj(J.dW(D.jy.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IB.prototype={
aIR(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.pi()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qA()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.IB(new Int16Array(C.cE(this.a)))},
gfk(d){return B.Is},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IB){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
ui(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.jx.gal(this.a))},
jo(d,e){var x,w=new Int16Array(1),v=J.cFG(D.jx.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kf(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iz.prototype={
aIQ(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.m2()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Iz(new Int32Array(C.cE(this.a)))},
gfk(d){return B.It},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Iz){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
ui(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rD(){return J.il(D.de.gal(this.a))},
jo(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aRg()
v.$flags&2&&C.I(v)
v[0]=w
e.ix($.cwN()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.IA.prototype={
ea(d){return new A.IA(C.fO(this.a,!0,y.i))},
gfk(d){return B.Io},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.IA){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e].F(0)},
F(d){return this.iN(0,0)},
rE(d){return this.a[0].rE(0)},
jo(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t=$.aRg()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cwN()
e.ix(s[0])
t[0]=u.b
e.ix(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.PS.prototype={
aIT(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.G0()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.PS(new Float32Array(C.cE(this.a)))},
gfk(d){return B.Ip},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PS){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
rD(){return J.il(D.ho.gal(this.a))},
rE(d){return this.a[0]},
jo(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.brv(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PR.prototype={
aIO(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.TQ()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.PR(new Float64Array(C.cE(this.a)))},
gfk(d){return B.Iq},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PR){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
rE(d){return this.a[0]},
rD(){return J.il(D.hp.gal(this.a))},
jo(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.brw(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PT.prototype={
ea(d){return new A.PT(new Uint8Array(C.cE(this.a)))},
gfk(d){return B.i1},
gA(d){return this.a.length},
rD(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PT){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jo(d,e){e.lj(this.a)},
j(d){return"<data>"}}
A.mG.prototype={
L(){return"BmpCompression."+this.b}}
A.aTD.prototype={}
A.Gt.prototype={
a8K(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vW||x===B.vX}else x=!0
if(x){x=q.as=d.ae()
w=A.cqM(x)
q.CW=w
v=D.i.fV(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ae()
u=A.cqM(w)
q.cy=u
t=D.i.fV(w,u)
q.db=x?255/t:0
w=q.ax=d.ae()
u=A.cqM(w)
q.dx=u
s=D.i.fV(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vX){o=q.ay=d.ae()
x=A.cqM(o)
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
if(q.f<=8)q.bp0(d)},
gJP(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbw(d){return Math.abs(this.c)},
bp0(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ei(1,s.f)
s.ch=new A.uT(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.M7(x,u,v,w,t)}},
bfX(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cu()
for(v=7;v>=0;--v)e.$4(D.i.n9(w,v)&1,0,0,0)
return}else if(x===2){w=d.cu()
for(v=6;v>=0;v-=2)e.$4(D.i.n9(w,v)&2,0,0,0)}else if(x===4){w=d.cu()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cu(),0,0,0)
return}}x=o.r
if(x===B.vW&&o.f===32){u=d.ae()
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
if(o.gJP())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.E5){q=d.cu()
r=d.cu()
s=d.cu()
p=d.cu()
return e.$4(s,r,q,o.gJP()?255:p)}else if(t===24){q=d.cu()
r=d.cu()
return e.$4(d.cu(),r,q,255)}else if(t===16){u=d.au()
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
if(o.gJP())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cn("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gc0(d){return this.b}}
A.Xk.prototype={
kh(d){var x,w=null
if(!A.cxJ(A.dd(d,!1,w,0)))return w
x=A.dd(d,!1,w,0)
this.a=x
return this.b=A.d_1(x,w)},
jz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nu(f,f,f,f,0,B.bR,0,0)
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
else if(v===1)r=B.eP
else{if(v===2)s=B.fc
else if(v===4)s=B.fd
else s=B.aJ
r=s}q=x?f:e.ch
p=A.is(f,f,r,0,B.bR,e.gbw(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbw(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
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
if(h==null)h=new A.fk()
for(;n.a<i;)e.bfX(k,new A.aTC(n,g,i,e,h))}return p},
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
h1(d,e){return this.lu(0,e,null)}}
A.aXW.prototype={}
A.aXu.prototype={}
A.aXy.prototype={}
A.akT.prototype={}
A.anv.prototype={
Km(){return this.w},
qq(d,e,f,g,h){throw C.t(A.cn("B44 compression not yet supported."))},
FE(d,e,f){return this.qq(d,e,f,null,null)},
j(d){return C.A(this.r)+" "+this.x}}
A.Po.prototype={
L(){return"ExrChannelType."+this.b}}
A.HE.prototype={
L(){return"ExrChannelName."+this.b}}
A.akU.prototype={
gbfK(){var x=this.c
x===$&&C.a()
return x},
aIG(d){var x=this,w=d.KV()
x.a=w
if(w.length===0)return
x.c=B.b9v[d.ae()]
d.cu()
d.d+=3
x.f=d.ae()
x.r=d.ae()
w=x.a
if(w==="R"){x.w=!0
x.b=B.akB}else if(w==="G"){x.w=!0
x.b=B.akC}else if(w==="B"){x.w=!0
x.b=B.akD}else if(w==="A"){x.w=!0
x.b=B.akE}else{x.w=!1
x.b=B.akF}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cn("EXR Invalid pixel type: "+x.gbfK().j(0)))}}}
A.ul.prototype={
L(){return"ExrCompressorType."+this.b}}
A.b07.prototype={
qq(d,e,f,g,h){throw C.t(A.cn("Unsupported compression type"))},
FE(d,e,f){return this.qq(d,e,f,null,null)}}
A.b6m.prototype={}
A.akV.prototype={}
A.akW.prototype={
a8M(d){var x,w,v,u,t=this,s=A.dd(d,!1,null,0)
if(s.ae()!==20000630)throw C.t(A.cn("File is not an OpenEXR image file."))
x=t.d=s.cu()
if(x!==2)throw C.t(A.cn("Cannot read version "+x+" image files."))
x=t.e=s.qo()
if((x&4294967289)>>>0!==0)throw C.t(A.cn("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cJC(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cJC(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cn("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a2)(x),++u)x[u].bp_(s)
t.b4f(s)},
b4f(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b4p(u,d)
else t.b4n(u,d)}},
b4p(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
e=new A.mP(h,0,f,0,!1)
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
a8=$.iq
a9=(a8!=null?a8:A.jc())[h]
break
case 2:a9=e.au()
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
if(b0==null)b0=new A.fk()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eX(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b4n(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cC(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ae()!==3.141592653589793)throw C.t(A.cn("Invalid Image Data"))
n=t.ae()
m=$.ik()
m.$flags&2&&C.I(m)
m[0]=n
n=$.m2()
m[0]=t.ae()
l=t.iB(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.FE(l,0,p)
m=n.length
k=new A.mP(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.iq
a1=(m!=null?m:A.jc())[n]
break
case 2:a1=k.au()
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
if(a2==null)a2=new A.fk()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eX(a0,p,a1,0,0)}}}++h;++p}}},
gc0(d){return this.a},
gbw(d){return this.b}}
A.Zo.prototype={
aIH(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hg;!0;){t=a6.KV()
if(t.length===0)break
a6.KV()
s=a6.ae()
r=a6.iB(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.akT(s))
switch(t){case"channels":for(;!0;){q=new A.akU()
q.aIG(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xH)u=B.hg
else u=p===B.xI?B.hW:B.hX}else{o=q.c
o===$&&C.a()
if(o===B.xH){o=a1.w
n=a1.x
a3.m(0,p,new A.PY(new Uint16Array(o*n),o,n,1))}else if(o===B.xI){o=a1.w
n=a1.x
a3.m(0,p,new A.PZ(new Float32Array(o*n),o,n,1))}else if(o===B.GU){o=a1.w
n=a1.x
a3.m(0,p,new A.Q2(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ae()
n=$.ik()
n.$flags&2&&C.I(n)
n[0]=o
o=$.G0()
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
case"compression":a1.ax=B.bcU[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
p=$.m2()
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
$.m2()
o[0]=r.ae()
o[0]=r.ae()
o[0]=r.ae()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.G0()
break
case"screenWindowCenter":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.G0()
o[0]=r.ae()
break
case"screenWindowWidth":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.G0()
break
case"tiles":a1.dx=r.ae()
a1.dy=r.ae()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.KV()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cn("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.is(a2,a2,u,0,B.bR,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dj(a3,a3.r,a3.e,a3.$ti.i("dj<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aB0(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aMd(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aMe(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.aa_(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.aa_(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aMa()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cI3(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.A1(v*w,new A.b09(x,a1),!0,y.bk)}else{x=a1.x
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
x=A.cI3(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.Km()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fT(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aMd(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nw(w):u.MU(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Nw(v):u.MU(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
aMe(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nw(w):u.MU(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Nw(v):u.MU(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
Nw(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
MU(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aMa(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
aa_(d,e,f,g,h){var x,w,v,u,t,s,r=J.kg(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ei(1,v)
t=D.i.fT(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fT(s+g-1,g)}return r}}
A.anw.prototype={
bp_(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a4T()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a4T()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b6n.prototype={
aIY(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kg(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aI4()
u.y=s
w=u.w
w.toString
v=D.i.b8(w*u.x,2)
u.z=new Uint16Array(v)},
Km(){return this.x},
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
r+=v*l*u}k=a4.au()
j=a4.au()
if(j>=8192)throw C.t(A.cn("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iL(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b5u(i,d)
A.d2l(a4,a4.ae(),a3.z,r)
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
A.d2p(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aKC(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.re(!1,v*a3.x+73728)}v.a=0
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
v.kf(u[l])}}v=a3.r
return J.dW(D.T.gal(v.c),0,v.a)},
FE(d,e,f){return this.qq(d,e,f,null,null)},
aKC(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b5u(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aI4.prototype={}
A.b6o.prototype={
Km(){return this.x},
qq(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iL.Aj(a0.h8()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.re(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dW(D.cs.gal(w),0,null)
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
return J.dW(D.T.gal(d.c),0,d.a)},
FE(d,e,f){return this.qq(d,e,f,null,null)}}
A.b6p.prototype={
Km(){return 1},
qq(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.re(!1,(h-d.d)*2)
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
u=$.pj()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qB()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bd(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bd(J.K(d.a,d.d++))}q=J.dW(D.T.gal(g.c),0,g.a)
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
FE(d,e,f){return this.qq(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.anx.prototype={
Km(){return this.x},
qq(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iL.Aj(d.h8())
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
FE(d,e,f){return this.qq(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.b08.prototype={
kh(d){var x=new A.akW(C.b([],y.m))
x.a8M(d)
return this.a=x},
jz(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lu(d,e,f){this.a=A.d2n(e)
return this.jz(0)}}
A.a_a.prototype={
bii(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.ms(t)
r=w.mq(t)
q=w.mp(t)
p=w.nD(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a6x(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uT(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.ms(u)
s=x.mq(u)
r=x.mp(u)
v.M7(u,t,s,r,u===q.c?0:255)}return v}}
A.a_b.prototype={
aIK(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cu()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cIP(D.i.ei(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.op(w,u,t,s)}}r.x=d.d-d.b}}
A.any.prototype={}
A.am6.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b3z.prototype={
kh(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dd(d,!1,null,0)
n.a=new A.am6(C.b([],y.b))
if(!n.ad9())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.ajj()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.a_a(t,s,r,new A.uT(new Uint8Array(C.cE(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iM(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.P9()}else if(J.u(v,249)){u=n.f
u.toString
n.b4b(u)}else n.P9()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b4b(d){var x,w,v,u=this
d.cu()
x=d.cu()
u.e=d.au()
u.d=d.cu()
d.cu()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.Mo(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.ajj()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d3j(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jz(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aOz(v)},
lu(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.kh(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jz(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jz(u)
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
if(t){v.mG(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.is(a6,a6,B.aJ,0,B.bR,r,a6,0,1,l.a6x(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.ga2(t)?t[0]:0
r=l.d
j=r.ms(t)
i=r.mq(t)
h=r.mp(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mK(0,new A.zc(t))}else if(t!==3){t=a9.a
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bii(t.ms(e),t.mq(e),t.mp(e),t.nD(e)))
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
for(t=s.a,t=t.gaa(t);t.v();){a4=t.gP(t)
if(a4.gaL(a4)!==0){r=a4.gie(a4)
q=a9.a
q===$&&C.a()
p=a4.giy(a4)
o=a9.b
o===$&&C.a()
k.uk(r+q,p+o,a4)}}v.mG(k)
w=k}return v},
ajj(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.any()
x.aIK(w);++this.f.d
this.P9()
return x},
aOz(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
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
D.cs.it(x,0,4096,4098)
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
s=A.is(m,m,B.aJ,0,B.bR,w,m,0,1,t.a6x(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.aps[q];o<w;o+=B.b4c[q],++p){if(!n.ada(r))return s
n.akZ(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.ada(r))return s
n.akZ(s,o,t,r)}return s},
akZ(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eX(x,e,w,0,0)}},
ad9(){var x,w,v,u,t,s=this,r=s.f.iM(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.au()
x=s.a
x.toString
x.b=s.f.au()
w=s.f.cu()
x=s.a
x.toString
x.c=new A.zc(new Uint8Array(C.cE(C.b([s.f.cu()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cIP(D.i.ei(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.op(v,u,t,w)}}s.a.toString
return!0},
ada(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aON(d))return!1
if(x.as===0)x.P9()
return!0},
P9(){var x,w,v,u=this.f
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
aON(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aOM()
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
t=l.Y3(v,s,t)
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
v=l.Y3(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Y3(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aOM(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aL0()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eD(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b7Y[w]
t.at=D.i.fV(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Y3(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aL0(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cu()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.hp(u,1,1+t,v.f.iL(t).h8())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.PP.prototype={
L(){return"IcoType."+this.b}}
A.b5h.prototype={
gc0(){return 0},
gbw(){return 0}}
A.an4.prototype={}
A.b5g.prototype={
gbw(d){return D.i.b8(A.Gt.prototype.gbw.call(this,0),2)},
gJP(){return!(this.d===40&&this.f===32)&&A.Gt.prototype.gJP.call(this)}}
A.an3.prototype={
kh(d){var x=A.dd(d,!1,null,0)
this.a=x
return this.b=A.cJ8(x)},
lu(d,e,f){var x,w,v,u=this
if(u.kh(e)==null)return null
x=u.b.e.length
if(x===1)return u.jz(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jz(v)
if(f==null)continue
if(w==null){f.w=B.bR
w=f}else w.mG(f)}return w},
jz(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aRs(x,a7,a7+v)
t=new A.a2k(A.czl())
y.D.a(u)
if(t.ES(u))return t.h1(0,u)
s=A.re(!1,14)
s.kf(19778)
s.ix(v)
s.ix(0)
s.ix(0)
a7=A.dd(u,!1,a6,0)
x=A.cGl(A.dd(J.dW(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ae()
q=a7.ae()
p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m2()
o=q[0]
p[0]=a7.ae()
q=q[0]
n=a7.au()
m=a7.au()
l=B.To[a7.ae()]
a7.ae()
p[0]=a7.ae()
p[0]=a7.ae()
p=a7.ae()
a7.ae()
k=new A.b5g(x,o,q,r,n,m,l,p,v)
k.a8K(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ei(1,m):40+4*p
x.b=j
s.a-=4
s.ix(j)
i=A.dd(u,!1,a6,0)
h=new A.aXW(!0)
h.a=i
h.b=k
g=h.jz(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b8(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b8(A.Gt.prototype.gbw.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iB(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dW(0,a0,a6)
if(a2==null)a2=new A.fk()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eD(1,a5))>>>0!==0)a2.saL(0,0)
a2.v();++a3;--a5}}}return g}}
A.ahr.prototype={}
A.Ih.prototype={}
A.Ii.prototype={}
A.a_v.prototype={}
A.b6K.prototype={}
A.Dv.prototype={}
A.b6M.prototype={
auz(d){var x,w,v,u,t,s=this,r=A.dd(d,!0,null,0)
s.a=r
x=r.Mo(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uG()!==216)return!1
w=s.uG()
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
break}w=s.uG()}return v&&u},
boX(d){var x,w,v,u,t,s,r,q=this
q.a=A.dd(d,!0,null,0)
if(q.uG()!==216)return null
x=new A.b6Q()
w=q.uG()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aA(A.cn("Invalid Block"))
t=q.a
d=t.iB(s-2)
t.d=t.d+(d.c-d.d)
q.ahm(w,d)
v=!0
break
case 218:q.aji()
u=!0
break
default:q.aji()
break}w=q.uG()}t=q.d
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
p.b44()
if(p.x.length!==1)throw C.t(A.cn("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aL6(u,t)
v=v===1&&s===2?1:0
x.push(new A.ahr(u,v,r===1&&q===2?1:0))}},
b44(){var x,w,v,u,t,s=this
if(s.uG()!==216)throw C.t(A.cn("Start Of Image marker not found."))
x=s.uG()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aA(A.cn("Invalid Block"))
w=s.a
u=w.iB(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b45(x,u)
break
case 219:s.b49(u)
break
case 192:case 193:case 194:s.ahm(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cn("Unhandled frame type "+D.i.iO(x,16)))
case 196:s.b48(u)
break
case 221:s.e=u.au()
break
case 218:s.b4m(u)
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
break}x=s.uG()}},
aji(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cn("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uG(){var x,w=this,v=w.a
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
b4a(d){if(d.ae()!==1165519206)return
if(d.au()!==0)return
this.r.n_(0,d)},
b45(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b6R()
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
s.Mo(14+3*w*v,14)}}else if(d===225)t.b4a(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b6K()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.bp3()}catch(u){C.bD(u)}},
b49(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cn("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.tk[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cn("Bad length for DQT block"))},
ahm(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cn("Duplicate JPG frame data found."))
x=q.d=new A.anI(C.O(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.cu()
x=q.d
x.toString
x.d=e.au()
x=q.d
x.toString
x.e=e.au()
w=e.cu()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.Dv(s&15,t&15,x,r))}q.d.jV()
q.x.push(q.d)},
b48(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iB(q)
d.d=d.d+(o.c-o.d)
n=o.h8()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.f.sA(m,s+1)
m[s]=this.aLd(r,n)}},
b4m(d){var x,w,v,u,t,s,r,q=this,p=d.cu()
if(p<1||p>4)throw C.t(A.cn("Invalid SOS block"))
x=C.A1(p,new A.b6O(q,d),!0,y.c)
w=d.cu()
v=d.cu()
u=d.cu()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.anJ(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nm(0)},
aLd(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Ux(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.f.sA(s,q+1)
s[w.b]=new A.a_v(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.Ux(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.Ii(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.Ux(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.Ii(s)
w=p}}return n[0].a},
aL6(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.ca(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.do0(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.Ux.prototype={}
A.anI.prototype={
jV(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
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
k=J.kg(l,t)
for(j=0;j<l;++j){i=J.kg(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b6Q.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b6R.prototype={}
A.anJ.prototype={
nm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaOt():h.gaOv()
else x=h.at===0?h.gaOk():h.gaOm()
else x=h.gaOq()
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aOA(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zB(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n9(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cu()
w.ay=x
if(x===255)if(v.cu()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
Ho(d){var x,w=new A.Ii(d)
for(;x=this.zB(),x!=null;){if(w instanceof A.Ii)w=w.a[x]
if(w instanceof A.a_v)return w.a}return null},
ZQ(d){var x,w
for(x=0;d>0;){w=this.zB()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
HW(d){var x
if(d==null)return 0
if(d===1)return this.zB()===1?1:-1
x=this.ZQ(d)
if(x==null)return 0
if(x>=D.i.eD(1,d-1))return x
return x+D.i.ei(-1,d)+1},
aOr(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.Ho(q)
w=x===0?0:r.HW(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.Ho(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.HW(t)
e[B.tk[v]]=t;++v}},
aOu(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.Ho(v)
w=x===0?0:D.i.ei(this.HW(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aOw(d,e){var x=e[0],w=this.zB()
w.toString
w=D.i.ei(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aOl(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.Ho(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.ZQ(s)
o.toString
p.CW=o+D.i.ei(1,s)-1
break}x+=16
continue}x+=s
r=B.tk[x]
u=p.HW(t)
q=D.i.ei(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aOn(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.tk[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.Ho(t)
if(s==null)throw C.t(A.cn("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.ZQ(v)
t.toString
p.CW=t+D.i.ei(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cn("invalid ACn encoding"))
p.cy=p.HW(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.zB()
t.toString
t=D.i.ei(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.zB()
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
if(t!==0){q=p.zB()
q.toString
q=D.i.ei(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aOA(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fT(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.Qr.prototype={
kh(d){A.dd(d,!0,null,0)
return A.b6N().boX(d)},
lu(d,e,f){var x=A.b6N()
x.n_(0,e)
if(x.x.length!==1)throw C.t(A.cn("only single frame JPEGs supported"))
return A.dlv(x)},
h1(d,e){return this.lu(0,e,null)}}
A.Ru.prototype={
L(){return"PngDisposeMode."+this.b}}
A.a2j.prototype={
L(){return"PngBlendMode."+this.b}}
A.a2l.prototype={}
A.anz.prototype={}
A.E1.prototype={
L(){return"PngFilterType."+this.b}}
A.bgt.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b6q.prototype={}
A.a2k.prototype={
ES(d){var x,w=A.dd(d,!0,null,0).iL(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.TE[x])return!1
return!0},
kh(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dd(b4,!0,b2,0)
b1.d=b3
x=b3.iL(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.TE[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ae()
n=b1.d.iM(4)
switch(n){case"tEXt":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
l=m.h8()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.er.h1(0,new Uint8Array(l.subarray(0,C.vO(0,w,k)))),D.er.h1(0,new Uint8Array(l.subarray(q,C.vO(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
j=A.cC(m,b2,0)
j.ae()
j.ae()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
i=A.cC(m,b2,0)
h=i.h8()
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
break}if(b1.d.ae()!==A.yN(h,A.yN(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h8()
if(b1.d.ae()!==A.yN(s.a(b3.w),A.yN(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h8()
g=b1.d.ae()
q=b3.x
q.toString
if(g!==A.yN(q,A.yN(new C.bQ(n),0)))throw C.t(A.cn("Invalid "+n+" checksum"))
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
a1=b1.d.au()
a2=b1.d.au()
q=b1.d
a3=J.K(q.a,q.d++)
q=b1.d
a4=J.K(q.a,q.d++)
q=B.aH3[a3]
a5=B.bc1[a4]
v.push(new A.anz(C.b([],u),f,e,d,a0,a1,a2,q,a5))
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
b3.z=new A.GQ(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ahl(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.KV()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iB(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h8()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jz(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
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
p=q.h8()
u+=p.length
w.push(p)
if(a9.d.ae()!==A.yN(p,A.yN(new C.bQ(r),0)))throw C.t(A.cn("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cFU(b1,o,p)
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
p=q.h8()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cFU(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iL.Aj(b1)}catch(k){return b0}j=A.dd(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uT(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.M7(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eD(1,b5)
b6=new Uint8Array(h*4)
i=new A.uT(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.M7(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eP
else if(b5===2)a5=B.fc
else{if(b5===4)b6=B.fd
else b6=b5===16?B.cR:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.is(b0,b0,a5,0,B.bR,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.zz(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.zz(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.zz(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.zz(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.zz(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.zz(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.zz(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b3c(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.a_x(b2.Q,B.y2,b5)
b2=b2.ax
if(b2.a!==0)a6.bbJ(b2)
return a6},
lu(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.kh(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jz(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jz(s)
if(r==null)continue
if(t==null||u==null){t=r.a1v(r.gof())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a5k}else o=!1
if(o){q=a0.f
r.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
t.mG(r)
u=r
continue}i=t.x
u=A.D9((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a5m){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.GQ(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dl6(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a5n&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cCT(u,i[s-2],B.vV,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a5l?B.vV:B.vU
u=A.cCT(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mG(u)}return t},
h1(d,e){return this.lu(0,e,null)},
zz(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.SU[J.K(a0.a,a0.d++)]
m=a0.iB(u)
a0.d=a0.d+(m.c-m.d)
d=m.h8()
t[o]=d
o=1-o
f.ako(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mP(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ahn(k,s)
l=a1.a
l=l==null?null:l.dW(j,q,null)
f.a_m(l==null?new A.fk():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.a_m(a1.jY(j+g,l),s)}}},
b3c(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.ca(t,0,!1,y.p)
q=C.b([r,r],y.S)
p=C.b([0,0,0,0],y.t)
f=a0.a
o=f.gaa(f)
o.v()
for(n=0,m=0;n<u;++n,m=j){l=B.SU[J.K(d.a,d.d++)]
k=d.iB(t)
d.d=d.d+(k.c-k.d)
f=k.h8()
q[m]=f
j=1-m
g.ako(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mP(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ahn(i,p)
g.a_m(o.gP(o),p)
o.v()}}},
ako(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
qM(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cu()
if(e===16)return d.au()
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
ahn(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qM(d,w.c)
return
case 2:e[0]=x.qM(d,w.c)
e[1]=x.qM(d,w.c)
e[2]=x.qM(d,w.c)
return
case 3:e[0]=x.qM(d,w.c)
return
case 4:e[0]=x.qM(d,w.c)
e[1]=x.qM(d,w.c)
return
case 6:e[0]=x.qM(d,w.c)
e[1]=x.qM(d,w.c)
e[2]=x.qM(d,w.c)
e[3]=x.qM(d,w.c)
return}throw C.t(A.cn("Invalid color type: "+v+"."))},
a_m(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hK(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcf():0)
return}d.k0(e[0],0,0)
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
return}}d.k0(w,x,v)
return
case 3:d.se4(0,e[0])
return
case 4:d.k0(e[0],e[1],0)
return
case 6:d.hK(e[0],e[1],e[2],e[3])
return}throw C.t(A.cn("Invalid color type: "+p+"."))}}
A.E2.prototype={
L(){return"PnmFormat."+this.b}}
A.Kr.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.bgu.prototype={
ES(d){var x
this.b=A.dd(d,!1,null,0)
x=this.NI()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
kh(d){var x,w,v=this
v.b=A.dd(d,!1,null,0)
x=v.NI()
if(x==="P1"){w=v.a=new A.Kr(B.nH)
w.e=B.a5o}else if(x==="P2"){w=v.a=new A.Kr(B.nH)
w.e=B.a5p}else if(x==="P5"){w=v.a=new A.Kr(B.nH)
w.e=B.AX}else if(x==="P3"){w=v.a=new A.Kr(B.nH)
w.e=B.a5q}else if(x==="P6"){w=v.a=new A.Kr(B.nH)
w.e=B.AY}else return v.b=null
w.a=v.HO()
w=v.a
w.toString
w.b=v.HO()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jz(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a5o){x=q.a
w=A.is(r,r,B.eP,0,B.bR,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();){v=q.gP(q)
if(s.NI()==="1")v.k0(1,1,1)
else v.k0(0,0,0)}return w}else if(x===B.a5p||x===B.AX){u=s.HO()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.apP(u),0,B.bR,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();){v=q.gP(q)
t=s.OK(s.a.e,u)
v.k0(t,t,t)}return w}else if(x===B.a5q||x===B.AY){u=s.HO()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.apP(u),0,B.bR,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gaa(q);q.v();)q.gP(q).k0(s.OK(s.a.e,u),s.OK(s.a.e,u),s.OK(s.a.e,u))
return w}return r},
apP(d){if(d>255)return B.cR
if(d>15)return B.aJ
if(d>3)return B.fd
if(d>1)return B.fc
return B.eP},
OK(d,e){if(d===B.AX||d===B.AY)return this.b.cu()
return this.HO()},
HO(){var x,w,v=this.NI()
if(J.bU(v)===0)return 0
try{x=C.fr(v,null,null)
return x}catch(w){return 0}},
NI(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.f.fJ(x,0)
w=D.p.df(t.bp2())
if(w.length===0)return""
for(;D.p.cb(w,"#");)w=D.p.df(this.b.atd(70))
t=y.U
v=C.Z(new C.aH(C.b(w.split(" "),y.T),new A.bgv(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cb(v[u],"#")){D.f.sA(v,u)
break}D.f.H(x,v)
if(x.length===0)return""
return D.f.fJ(x,0)}}
A.asH.prototype={}
A.asI.prototype={}
A.xG.prototype={}
A.asK.prototype={}
A.asL.prototype={}
A.asO.prototype={}
A.asP.prototype={}
A.a2A.prototype={}
A.asN.prototype={}
A.bhe.prototype={
aJe(d){var x,w,v,u,t=this
d.au()
d.au()
d.au()
d.au()
x=D.i.b8(d.c-d.d,8)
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
A.RD.prototype={
atc(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b4l(d,e,f,g)
break
case 1:if(i==null)i=this.b4i(d,f)
g.toString
this.b4k(d,e,f,g,i,j)
break
default:throw C.t(A.cn("Unsupported compression: "+h))}},
bp1(d,e,f,g){return this.atc(d,e,f,g,null,null,0)},
b4i(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b4l(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.it(x,0,w,255)
return}this.c=d.iL(w).h8()},
b4k(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.it(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iB(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aOF(s,x,v)
v+=e}},
aOF(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.pj()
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
A.v1.prototype={
L(){return"PsdColorMode."+this.b}}
A.bhg.prototype={
aJf(d){var x,w,v=this
v.as=A.dd(d,!0,null,0)
v.b3A()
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
w.b4g()
w.b4h()
w.b4j()
w.ay=w.ax=w.at=w.as=null
return!0},
aok(){if(!this.nm(0))return null
return this.bpG()},
bpG(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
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
if(m==null)m=new A.fk()
l=D.k.F(m.gaC(m))
k=D.k.F(m.gaM())
j=D.k.F(m.gaN(m))
i=D.k.F(m.gaL(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dW(n+o,q,e)
if(g==null)g=new A.fk()
f.aKP(D.k.F(g.gaC(g)),D.k.F(g.gaM()),D.k.F(g.gaN(g)),D.k.F(g.gaL(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aKP(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bhh(d,h)
v=A.bhh(e,i)
w=A.bhh(f,j)
x=k
break
case 1818391150:u=A.bhj(d,h)
v=A.bhj(e,i)
w=A.bhj(f,j)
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
case 1935897198:u=A.cAi(d,h)
v=A.cAi(e,i)
w=A.cAi(f,j)
x=k
break
case 1684633120:u=A.bhi(d,h)
v=A.bhi(e,i)
w=A.bhi(f,j)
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
case 1870030194:u=A.cAg(d,h,g,k)
v=A.cAg(e,i,g,k)
w=A.cAg(f,j,g,k)
x=k
break
case 1934387572:u=A.cAj(d,h)
v=A.cAj(e,i)
w=A.cAj(f,j)
x=k
break
case 1749838196:u=A.cAe(d,h)
v=A.cAe(e,i)
w=A.cAe(f,j)
x=k
break
case 1984719220:u=A.cAk(d,h)
v=A.cAk(e,i)
w=A.cAk(f,j)
x=k
break
case 1816947060:u=A.cAf(d,h)
v=A.cAf(e,i)
w=A.cAf(f,j)
x=k
break
case 1884055924:u=A.cAh(d,h)
v=A.cAh(e,i)
w=A.cAh(f,j)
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
case 1936553316:u=A.cAd(d,h)
v=A.cAd(e,i)
w=A.cAd(f,j)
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
b3A(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ae()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iL(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.ae()
v.a=v.as.ae()
v.f=v.as.au()
v.r=B.bkB[v.as.au()]},
b4g(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ae()
v=s.at.au()
x=s.at
u=J.K(x.a,x.d++)
s.at.iM(u)
if((u&1)===0)++s.at.d
u=s.at.ae()
x=s.at
t=x.iB(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.asJ())}},
b4h(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ae()
if((x&1)!==0)++x
w=o.ax.iL(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.au()
u=$.pi()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qA()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.asM(C.O(v,u),C.b([],n),C.b([],s))
q.aJg(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].boW(w,o)
x=o.ax.ae()
p=o.ax.iL(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cu()}},
b4j(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.RD(s)
s.atc(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cLD(r.r,r.f,r.a,r.b,r.x)},
gc0(d){return this.a},
gbw(d){return this.b}}
A.asJ.prototype={}
A.asM.prototype={
aJg(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ae(),a0=$.ik()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.m2()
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
x=a1.au()
for(w=0;w<x;++w){d=a1.au()
a0=$.pi()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qA()[0]
a1.ae()
e.as.push(new A.RD(v))}u=a1.ae()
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
if(t>0)new A.bhe().aJe(s.iL(t))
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
a0.m(0,n,A.d7K(n,m))
if(n==="lrFX"){k=A.cC(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iM(4)
h=k.iM(4)
g=k.ae()
if(h==="dsdw"){f=new A.asI()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.ae()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.asL()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.ae()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.asO()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="iglw"){f=new A.asK()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="bevl"){f=new A.asH()
p.push(f)
f.a=k.ae()
k.ae()
k.ae()
k.ae()
k.iM(8)
k.iM(8)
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
k.au()}}else if(h==="sofi"){f=new A.asP()
p.push(f)
f.a=k.ae()
k.iM(4)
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
boW(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bp1(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cLD(w,v,u,t,x)}}
A.RE.prototype={}
A.bhf.prototype={
lu(d,e,f){var x,w,v,u=null,t=A.cAc(e)
this.a=t
x=1
if(x===1){t=t.aok()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.aok()
if(f==null)continue
if(w==null){f.w=B.alc
w=f}else w.mG(f)}return w},
kh(d){return this.a=A.cAc(d)}}
A.a2C.prototype={}
A.v2.prototype={
aT(d,e){return new A.v2(this.a*e,this.b*e,this.c*e)},
aj(d,e){return new A.v2(this.a+e.a,this.b+e.b,this.c+e.c)},
aG(d,e){return new A.v2(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lN.prototype={
aT(d,e){var x=this
return new A.lN(x.a*e,x.b*e,x.c*e,x.d*e)},
aj(d,e){var x=this
return new A.lN(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aG(d,e){var x=this
return new A.lN(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a2B.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.RF.prototype={
gbw(d){return this.f},
gc0(d){return this.r}}
A.asQ.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.tg.prototype={
sIZ(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
Lw(){var x=this.e,w=this.d
if(x)return new A.v2(B.fM[w>>>9],B.fM[w>>>4&31],B.eT[w&15])
else return new A.v2(B.eT[w>>>7&15],B.eT[w>>>3&15],B.tg[w&7])},
Ly(){var x=this.e,w=this.d
if(x)return new A.lN(B.fM[w>>>9],B.fM[w>>>4&31],B.eT[w&15],255)
else return new A.lN(B.eT[w>>>7&15],B.eT[w>>>3&15],B.tg[w&7],B.tg[w>>>11&7])},
Lx(){var x=this.r,w=this.f
if(x)return new A.v2(B.fM[w>>>10],B.fM[w>>>5&31],B.fM[w&31])
else return new A.v2(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15])},
Lz(){var x=this.r,w=this.f
if(x)return new A.lN(B.fM[w>>>10],B.fM[w>>>5&31],B.fM[w&31],255)
else return new A.lN(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15],B.tg[w>>>12&7])},
H7(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
te(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sIZ(x.H7())
x.d=w>>>1&16383
x.sIZ(x.H7())
x.e=(w>>>15&1)===1
x.sIZ(x.H7())
x.f=w>>>16&32767
x.sIZ(x.H7())
x.r=(w>>>31&1)===1
x.sIZ(x.H7())}}
A.bhl.prototype={
kh(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aOp(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aOE(d)
if(x!=null){w.a=d
return w.b=x}x=w.aOC(d)
if(x!=null){w.a=d
return w.b=x}return null},
aOE(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ae()!==52)return null
if(v.ae()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.RF(x)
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
aOC(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ae()!==52)return null
x=new A.a2B()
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
aOp(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dd(d,!1,r,0)
if(p.ae()!==0)return r
x=new A.asQ()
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
jz(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.asQ){u=u.a
x=v.b
x=x.gbw(x)
w=v.a
w.toString
return v.Xe(u,x,w)}else if(u instanceof A.a2B){u=v.a
u.toString
return v.aOB(u)}else if(u instanceof A.RF){u=v.a
u.toString
return v.aOD(u)}return null},
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
aOB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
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
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saC(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saL(0,(q&15)<<4)}return s
case 17:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
o=w.au()
n=(o&1)!==0?255:0
r.saC(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saL(0,n)}return s
case 18:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
r.saC(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saL(0,J.K(w.a,w.d++))}return s
case 19:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
o=w.au()
r.saC(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
o=w.au()
r.saC(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
r.saC(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();)x.gP(x).saC(0,J.K(w.a,w.d++))
return s
case 23:s=A.is(k,k,B.aJ,0,B.bR,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gaa(x);x.v();){r=x.gP(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saC(0,m)
r.saM(m)
r.saN(0,m)
r.saL(0,n)}return s
case 24:return k
case 25:return x.y===0?l.abz(u,t,w.h8()):l.Xe(u,t,w.h8())}return k},
aOD(d){var x,w,v,u=this
if(!(u.b instanceof A.RF))return null
x=A.dd(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.abz(v.r,v.f,x.h8())
case 3:return u.Xe(v.r,v.f,x.h8())}return null},
abz(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.is(b5,b5,B.aJ,0,B.bR,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pk(D.T.gal(c7),0,null),c0=new A.tg(b9),c1=new A.tg(J.pk(D.T.gal(c7),0,null)),c2=new A.tg(J.pk(D.T.gal(c7),0,null)),c3=new A.tg(J.pk(D.T.gal(c7),0,null)),c4=new A.tg(J.pk(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.Au(v,x)<<1>>>0
c0.te(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.Au(l,p)<<1>>>0
c1.te(0)
c2.b=A.Au(k,p)<<1>>>0
c2.te(0)
c3.b=A.Au(l,o)<<1>>>0
c3.te(0)
c4.b=A.Au(k,o)<<1>>>0
c4.te(0)
j=c1.Lw()
i=B.dJ[r][0]
h=c2.Lw()
g=B.dJ[r][1]
f=c3.Lw()
e=B.dJ[r][2]
d=c4.Lw()
a0=B.dJ[r][3]
a1=c1.Lx()
a2=B.dJ[r][0]
a3=c2.Lx()
a4=B.dJ[r][1]
a5=c3.Lx()
a6=B.dJ[r][2]
a7=c4.Lx()
a8=B.dJ[r][3]
a9=B.RP[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eX(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Xe(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.is(a4,a4,B.aJ,0,B.bR,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pk(D.T.gal(b6),0,null),a9=new A.tg(a8),b0=new A.tg(J.pk(D.T.gal(b6),0,null)),b1=new A.tg(J.pk(D.T.gal(b6),0,null)),b2=new A.tg(J.pk(D.T.gal(b6),0,null)),b3=new A.tg(J.pk(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.Au(v,x)<<1>>>0
a9.te(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.Au(l,p)<<1>>>0
b0.te(0)
b1.b=A.Au(k,p)<<1>>>0
b1.te(0)
b2.b=A.Au(l,o)<<1>>>0
b2.te(0)
b3.b=A.Au(k,o)<<1>>>0
b3.te(0)
j=b0.Ly()
i=B.dJ[r][0]
h=b1.Ly()
g=B.dJ[r][1]
g=new A.lN(j.a*i,j.b*i,j.c*i,j.d*i).aj(0,new A.lN(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.Ly()
i=B.dJ[r][2]
i=g.aj(0,new A.lN(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.Ly()
g=B.dJ[r][3]
f=i.aj(0,new A.lN(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.Lz()
h=B.dJ[r][0]
i=b1.Lz()
j=B.dJ[r][1]
j=new A.lN(g.a*h,g.b*h,g.c*h,g.d*h).aj(0,new A.lN(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.Lz()
h=B.dJ[r][2]
h=j.aj(0,new A.lN(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.Lz()
j=B.dJ[r][3]
e=h.aj(0,new A.lN(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.RP[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.k_(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.awK.prototype={
n_(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cu()
w.b=e.cu()
x=e.cu()
w.c=x<12?B.bda[x]:B.uS
e.au()
w.e=e.au()
w.f=e.cu()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cu()
w.Q=e.cu()},
arC(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iy||w===B.iz){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc0(d){return this.x},
gbw(d){return this.y}}
A.oV.prototype={
L(){return"TgaImageType."+this.b}}
A.bqC.prototype={
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
kh(d){var x,w,v,u,t=this
t.a=new A.awK(B.uS)
x=A.dd(d,!1,null,0)
t.b=x
w=x.iL(18)
t.a.n_(0,w)
x=t.a
if(!x.arC())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iy||u===B.iz)x.as=v.iL(x.e*D.i.Y(x.f,3)).h8()
x=t.a
x.ax=t.b.d
return x},
jz(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a7q)return x.aby()
else if(w===B.a7p||w===B.iz)return x.aOH()
else if(w===B.iy)return x.aby()
return null},
abt(d,e){var x,w,v,u,t,s,r,q=this,p=A.dd(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.au()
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
aOH(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.is(i,i,B.aJ,0,B.bR,a0,i,0,a1,i,B.aJ,d,h===B.iy||h===B.iz)
h=x.a
if((h==null?i:h.geK())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geK()
d.toString
j.abt(h,d)}w=x.gc0(0)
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
if(d!=null)d.lO(u,v,q)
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
if(d!=null)d.k_(u,v,q,m,l,k)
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
if(d!=null)d.k_(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lO(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.au()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.k_(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.k_(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
aby(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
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
r=A.is(h,h,B.aJ,0,B.bR,t,h,0,s,h,B.aJ,u,x===B.iy||x===B.iz)
x=i.a
u=x.c
if(u===B.iy||u===B.iz){x=x.as
x.toString
u=r.a
u=u==null?h:u.geK()
u.toString
i.abt(x,u)}if(w===8)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lO(p,q,o);++p}}else if(g)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.au()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.k_(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbw(0)-1;q>=0;--q){p=0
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
if(g!=null)g.k_(p,q,j,k,l,m);++p}}return r}}
A.bqO.prototype={
iK(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cu()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eD(w,v)+(t.b&B.mY[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cu()}x=D.i.eD(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n9(v,u)&B.mY[d])
t.c=u}return w}}
A.awN.prototype={
j(d){var x=this,w=x.a,v=$.cwZ().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
og(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iL(x*(w!==B.ay?B.jk[w.a]:0))
switch(w.a){case 1:return u.e=new A.zO(new Uint8Array(C.cE(v.iL(x).h8())))
case 2:return u.e=new A.Ix(x===0?"":v.iM(x-1))
case 7:return u.e=new A.zO(new Uint8Array(C.cE(v.iL(x).h8())))
case 3:return u.e=A.cJj(v,x)
case 4:return u.e=A.cJe(v,x)
case 5:return u.e=A.cJf(v,x)
case 11:return u.e=A.cJk(v,x)
case 12:return u.e=A.cJd(v,x)
case 6:return u.e=new A.D8(new Int8Array(C.cE(J.cxb(D.T.gal(v.h8()),0,x))))
case 8:return u.e=A.cJi(v,x)
case 9:return u.e=A.cJg(v,x)
case 10:return u.e=A.cJh(v,x)
case 0:return null}}}
A.bqQ.prototype={
bfT(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b8(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Xc(d,w,f)
w+=x}},
Xc(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wM(10)
u=B.Sf[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rT[(v<<2&12|p.nO(2))>>>0]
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
p.w=0}break}for(;!w;){u=B.Nd[p.nO(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.PF[p.wM(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kE(5)
u=B.rT[p.nO(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oI(d,e,f,r)
f+=r
p.kE(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{p.oI(d,e,f,r)
f+=r
p.kE(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.N5[p.nO(2)]
r=u>>>5&2047
p.oI(d,e,f,r)
f+=r
p.kE(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oI(d,e,f,r)
f+=r
p.kE(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bfU(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b8(x+7,8)
v=C.ca(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.ahk()!==1)throw C.t(A.cn("TIFFFaxDecoder3"))
e.Xc(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.ahk()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.adh(q,p,v)
n=v[0]
m=v[1]
l=B.S0[e.nO(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oI(d,u,r,m-r)}e.kE(7-j)
r=m
q=r}else if(k===1){e.kE(7-j)
i=o+1
h=i+1
if(p){r+=e.Nc()
e.f[o]=r
g=e.Nb()
e.oI(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.Nb()
e.oI(d,u,r,g)
r+=g
e.f[o]=r
r+=e.Nc()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oI(d,u,r,f-r)
e.kE(7-j)}else throw C.t(A.cn("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Xc(d,u,a1)
u+=w}},
bfZ(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b8(x+7,8)
v=C.ca(2,null,!1,y.s)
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
a2.adh(p,o,v)
m=v[0]
l=v[1]
k=B.S0[a2.nO(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oI(a3,t,q,l-q)}a2.kE(7-i)
q=l
p=q}else if(j===1){a2.kE(7-i)
h=n+1
g=h+1
if(o){q+=a2.Nc()
r[n]=q
f=a2.Nb()
a2.oI(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.Nb()
a2.oI(a3,t,q,f)
q+=f
r[n]=q
q+=a2.Nc()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oI(a3,t,q,e-q)
a2.kE(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nO(3)!==7)throw C.t(A.cn("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nO(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nO(1)===0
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
a2.oI(a3,t,q,1);++q
n=h}}}else throw C.t(A.cn("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
Nc(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wM(10)
u=B.Sf[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rT[(v<<2&12|r.nO(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kE(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kE(10-t)
if((u&1)===0)w=!1}}return x},
Nb(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.Nd[r.nO(4)]
u=v>>>5&2047
if(u===100){v=B.PF[r.wM(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kE(5)
v=B.rT[r.nO(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kE(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{x+=s&2047
r.kE(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.N5[r.nO(2)]
x+=v>>>5&2047
r.kE(2-(v>>>1&15))}else{x+=u
r.kE(4-(v>>>1&15))}w=!0}}return x},
ahk(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wM(12)!==1)throw C.t(A.cn("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wM(x)!==0)throw C.t(A.cn(u))
if(x<4)if(v.wM(8)!==0)throw C.t(A.cn(u))
for(;w=v.wM(8),w!==1;)if(w!==0)throw C.t(A.cn(u))}if(v.at===0)return 1
else return v.nO(1)},
adh(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oI(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.eD(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cf(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.eD(1,7-(s&7))
J.cf(d.a,d.d+q,(v|t)>>>0);++s}},
wM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kZ[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kZ[J.K(u,x+j)&255]
else{t=B.kZ[J.K(u,x+j)&255]
j=k.r
s=B.kZ[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cn("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eD(r&B.mY[q],p)
l=D.i.fV(t&B.zt[n],8-n)
if(o!==0){l=D.i.eD(l,o)|D.i.fV(s&B.zt[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nO(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.kZ[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kZ[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cn("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fV(s&B.mY[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eD(s&B.mY[r],-p)|D.i.fV(t&B.zt[q],8-q))>>>0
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
A.awO.prototype={
aJq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cC(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Qn[u]
s=B.jk[u]
r=d.ae()
if(r*s>4)q=d.ae()
else{q=d.d
d.d=q+4}p=new A.awN(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.og(0)
o=o==null?g:o.F(0)
h.b=o==null?0:o}else if(v===257){o=p.og(0)
o=o==null?g:o.F(0)
h.c=o==null?0:o}else if(v===262){n=p.og(0)
m=n==null?g:n.F(0)
if(m==null)m=17
if(m<17)h.d=B.bb2[m]
else h.d=B.Cs}else if(v===259){o=p.og(0)
o=o==null?g:o.F(0)
h.e=o==null?0:o}else if(v===258){o=p.og(0)
o=o==null?g:o.F(0)
h.f=o==null?0:o}else if(v===277){o=p.og(0)
o=o==null?g:o.F(0)
h.r=o==null?0:o}else if(v===317){o=p.og(0)
o=o==null?g:o.F(0)
h.z=o==null?0:o}else if(v===339){o=p.og(0)
n=o==null?g:o.F(0)
h.w=B.bc6[n==null?0:n]}else if(v===320){n=p.og(0)
if(n!=null){o=J.cYW(D.T.gal(n.rD()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Ct)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.Cr)h.y=!0
if(x.aE(0,324)){h.ax=h.CR(322)
h.ay=h.CR(323)
h.ch=h.OJ(324)
h.CW=h.OJ(325)}else{h.ax=h.OI(322,h.b)
if(!x.aE(0,278))h.ay=h.OI(323,h.c)
else{i=h.CR(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.OJ(273)
h.CW=h.OJ(279)}o=h.b
l=h.ax
h.cx=D.i.fT(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fT(l+o-1,o)
h.dx=h.OI(266,1)
h.dy=h.CR(292)
h.fr=h.CR(293)
h.CR(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Cq
else if(x===4&&h.r===1)h.x=B.c_C
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.c_D
else if(x===2)h.x=B.c_E
else h.x=B.uV}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a7s
else if(x===4)h.x=B.c_G
else h.x=B.uV}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c_F
break
case 4:if(h.f===1&&h.r===1)h.x=B.Cq
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a7s
else{if(x.aE(0,530)){n=x.h(0,530).og(0)
h.Q=n.F(0)
x=h.as=n.iN(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uV
else if(h.f===8&&h.r===3)h.x=B.c_H}break
default:if(D.i.ah(h.f,8)===0)h.x=B.uV
break}},
h1(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o8,a0=e===B.bV
e=g.f
if(e===1)x=B.eP
else if(e===2)x=B.fc
else{if(e===4)e=B.fd
else if(d&&e===16)e=B.hg
else if(d&&e===32)e=B.hW
else if(d&&e===64)e=B.iZ
else if(a0&&e===8)e=B.j_
else if(a0&&e===16)e=B.j0
else if(a0&&e===32)e=B.j1
else if(e===16)e=B.cR
else e=e===32?B.hX:B.aJ
x=e}w=g.go!=null&&g.d===B.Ct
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
e.op(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aOI(a2,u,h,j);++h;++i}++j}return u},
aOI(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Cq){a8.aOs(b0,b1,b2,b3)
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
v=A.cKb()
try{J.cZ_(v,A.cC(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cf(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dd(new Uint8Array(p),!1,a9,0)
a8.abx(b0,p,w.a)}else if(u===32946)w=A.dd(B.iL.Aj(b0.FB(0,0,x)),!1,a9,0)
else if(u===8)w=A.dd(B.iL.Aj(b0.FB(0,0,x)),!1,a9,0)
else if(u===6){a8.aZ2(new A.Qr().h1(0,y.D.a(b0.FB(0,0,x))),b1,s,q,a8.ax,a8.ay)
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
d=$.G0()[0]}else if(u===64)d=w.TQ()
else if(u===16){u=w.au()
r=$.iq
d=(r!=null?r:A.jc())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lO(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qB()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qA()[0]}else d=w.au()
else if(r===32)if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.m2()[0]}else d=w.ae()
else d=0
if(a8.d===B.Cr){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lO(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qB()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qB()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qA()[0]}else a1=w.au()
if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qA()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.m2()[0]}else a1=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.m2()[0]}else a2=w.ae()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o8){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.G0()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.TQ()
else if(u===16){u=w.au()
r=$.iq
a3=(r!=null?r:A.jc())[u]
u=w.au()
r=$.iq
a4=(r!=null?r:A.jc())[u]
u=w.au()
r=$.iq
a5=(r!=null?r:A.jc())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qB()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qB()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qB()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qA()[0]}else a3=w.au()
if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qA()[0]}else a4=w.au()
if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qA()[0]}else a5=w.au()}else if(r===32){if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m2()[0]}else a3=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m2()[0]}else a4=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m2()[0]}else a5=w.ae()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o8){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.G0()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]
r[0]=w.ae()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.TQ()
else if(u===16){u=w.au()
r=$.iq
a3=(r!=null?r:A.jc())[u]
u=w.au()
r=$.iq
a4=(r!=null?r:A.jc())[u]
u=w.au()
r=$.iq
a5=(r!=null?r:A.jc())[u]
u=w.au()
r=$.iq
a6=(r!=null?r:A.jc())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k_(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qB()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qB()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qB()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pj()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qB()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qA()[0]}else a3=w.au()
if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qA()[0]}else a4=w.au()
if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qA()[0]}else a5=w.au()
if(a8.w===B.bV){u=w.au()
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qA()[0]}else a6=w.au()}else if(r===32){if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m2()[0]}else a3=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m2()[0]}else a4=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m2()[0]}else a5=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.m2()[0]}else a6=w.ae()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a7t){a7=A.cRc(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k_(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cn("Unsupported bitsPerSample: "+u))},
aZ2(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dW(v,x,null)
if(u==null)u=new A.fk()
e.uk(v+f,w,u)}},
aOs(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
a0.abx(a3,q,x.a)}else if(r===5){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
A.cKb().aoj(0,A.cC(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cf(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cAX(a0.dx,a0.ax,a0.ay).bfT(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cAX(a0.dx,a0.ax,a0.ay).bfU(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cAX(a0.dx,a0.ax,a0.ay).bfZ(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dd(B.iL.Aj(a3.FB(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dd(B.iL.Aj(a3.FB(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cn("Unsupported Compression Type: "+r))
k=new A.bqO(x)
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
if(a2===0){if(u!=null)u.eX(e,g,i,0,0)}else if(u!=null)u.eX(e,g,h,0,0)}k.c=0}},
abx(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.ej(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.pj()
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
OI(d,e){var x=this.a
if(!x.aE(0,d))return e
x=x.h(0,d).og(0)
x=x==null?null:x.F(0)
return x==null?0:x},
CR(d){return this.OI(d,0)},
OJ(d){var x,w=this.a
if(!w.aE(0,d))return null
x=w.h(0,d)
w=x.og(0)
w.toString
return C.A1(x.c,w.gvR(w),!0,y.p)}}
A.LT.prototype={
L(){return"TiffFormat."+this.b}}
A.le.prototype={
L(){return"TiffPhotometricType."+this.b}}
A.tx.prototype={
L(){return"TiffImageType."+this.b}}
A.bqR.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b8w.prototype={
aoj(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bU(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cn("Invalid LZW Data"))
r.af2()
r.d=r.c=0
v=r.Y1()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.af2()
v=r.Y1()
r.as=0
if(v===257)break
J.cf(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.adz(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cf(r.r,r.w++,w[s])
r.a93(u,w[r.as-1])}else{r.adz(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cf(r.r,r.w++,w[s])
J.cf(r.r,r.w++,w[r.as-1])
r.a93(u,w[r.as-1])}u=v}v=r.Y1()}},
a93(d,e){var x,w=this,v=w.y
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
adz(d){var x,w,v,u,t,s,r=this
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
Y1(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fV(t.c,s)&B.aUz[w-9]},
af2(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cs.it(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bqP.prototype={
kh(d){var x=this,w=A.dd(d,!1,null,0)
x.c=w
w=x.ZP(w)
x.a=w
if(w!=null)x.b=A.cyC(A.dd(d,!1,null,0))
return x.a},
jz(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.h1(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lu(d,e,f){var x=this,w=A.dd(e,!1,null,0)
x.c=w
w=x.ZP(w)
x.a=w
if(w==null)return null
return x.jz(0)},
ZP(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bqR(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.ae()
t=A.cC(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.awO(C.O(v,s),B.Cs,B.a7r,B.c_I)
r.aJq(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ae()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bs6.prototype={
Jg(){var x,w=this.a,v=w.qo()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qo()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
nm(d){var x,w,v,u=this,t=null
if(!u.aSd())return t
x=u.b
w=x.a
u.d=A.is(t,t,B.aJ,0,B.bR,x.b,t,0,4,t,B.aJ,w,!1)
u.aYk()
if(!u.b2j())return t
x=x.w
if(x.length!==0){v=A.dd(new C.bQ(x),!1,t,0)
x=u.d
x.toString
x.e=A.cyC(v)}return u.d},
aSd(){var x,w,v,u,t=this
if(!t.Jg())return!1
t.fr=A.dbo()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.axs(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cNK(x.iB(u))
t.c=u
x.d+=v.d
u.fE(1)
t.c.fE(1)
t.b2s(t.x,t.fr)
t.b2i()
if(!t.b2o(x))return!1
t.b2q()
t.c.fE(1)
t.b2p()
return!0},
b2s(d,e){var x,w,v,u=this,t=u.c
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
b2i(){var x,w,v,u=this,t=u.w,s=u.c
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
b2o(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ei(1,p.fE(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.Mo(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a5X(d.z5(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cNK(d.z5(q-w,d.d-d.b+w))
return w<q},
b2q(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fE(7)
w=i.c.fE(1)!==0?i.c.FU(4):0
v=i.c.fE(1)!==0?i.c.FU(4):0
u=i.c.fE(1)!==0?i.c.FU(4):0
t=i.c.fE(1)!==0?i.c.FU(4):0
s=i.c.fE(1)!==0?i.c.FU(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.zb[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.zd[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.zb[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.zd[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.zb[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.zd[j]}},
b2p(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hZ(B.bif[x][w][v][u])!==0?r.c.fE(8):B.aU_[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fE(1)!==0
r.fx=t
if(t)r.fy=r.c.fE(8)},
b3n(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bA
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
aYk(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ad=j
x=J.kg(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.M6(),new A.M6()],j)
m.D=x
j=m.at
j.toString
x=J.kg(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.axt(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bA
t.toString
s=B.yq[t]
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
o=B.yq[k]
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
x=J.kg(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.axq()
m.k3=x
k=m.at
k.toString
x=J.kg(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.axr(j,new Uint8Array(16))}m.bN=x
k=m.at
k.toString
m.k4=C.ca(k,l,!1,y.B)
m.b3n()
A.daQ()
m.e=new A.bs7()
return!0},
b2j(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
j.b2n()
if(!n)n=j.b2r(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bA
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
D.T.it(x,0,4,0)
j.y1=0
j.b4y()
u=j.bA
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aRd(k))return!1
u=++j.y2}return!0},
b4y(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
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
x.qh(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qh(q,4,w,t)
v.qh(q,4,v,t)}}else{for(r=0;r<16;++r)J.cf(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cf(w.a,w.d+t,129)
J.cf(v.a,v.d+t,129)}if(a5){J.cf(v.a,v.d+-33,129)
J.cf(w.a,w.d+-33,129)
J.cf(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.y_(-32,16,p.a)
w.y_(-32,8,p.b)
v.y_(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.w0(t,q,q+21,127)
q=w.a
t=w.d+-33
J.w0(q,t,t+9,127)
t=v.a
q=v.d+-33
J.w0(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cC(x,a3,-16)
l=m.Lb()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.w0(q,k,k+4,t)}else m.y_(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cC(x,a3,B.U4[i])
B.be4[t[i]].$1(h)
n.toString
q=i*16
a2.ac1(n,new A.mP(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cNN(u,a4,s.c[0])
t.toString
B.bk5[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cC(x,a3,B.U4[i])
n.toString
t=i*16
a2.ac1(n,new A.mP(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cNN(u,a4,s.d)
q.toString
B.Qf[q].$1(w)
B.Qf[q].$1(v)
q=Math.min(384,384)
g=new A.mP(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.u7(g,w)
k.u7(A.cC(g,a3,16),A.cC(w,a3,4))
f=A.cC(g,a3,32)
e=A.cC(w,a3,128)
k.u7(f,e)
k.u7(A.cC(f,a3,16),A.cC(e,a3,4))}else{k===$&&C.a()
k.aua(g,w)}}d=new A.mP(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.u7(d,v)
q.u7(A.cC(d,a3,16),A.cC(v,a3,4))
t=A.cC(d,a3,32)
k=A.cC(v,a3,128)
q.u7(t,k)
q.u7(A.cC(t,a3,16),A.cC(k,a3,4))}else{q===$&&C.a()
q.aua(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dX(p.a,0,16,x.h8(),480)
D.T.dX(p.b,0,8,w.h8(),224)
D.T.dX(p.c,0,8,v.h8(),224)}a0=u*16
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
ac1(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bqO(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bs9(f,0,w+u,s,t)
A.bs9(f,1,w+v,s,t)
A.bs9(f,2,w-v,s,t)
A.bs9(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.Lf(e,f)
break
default:break}},
aPI(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cC(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bA===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a7n(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aC8(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a7o(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aC9(w,k,u)}}else{t=m.R8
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
x.Cv(w,1,k,16,s,v,p)
t.toString
x.Cv(r,1,t,8,s,v,p)
x.Cv(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.biO(w,k,u,v,p)
t.toString
o=A.cC(r,l,4)
n=A.cC(q,l,4)
x.Cu(o,1,t,8,u,v,p)
x.Cu(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Cv(w,k,1,16,s,v,p)
t.toString
x.Cv(r,t,1,8,s,v,p)
x.Cv(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.br6(w,k,u,v,p)
t.toString
x=4*t
o=A.cC(r,l,x)
n=A.cC(q,l,x)
j.Cu(o,t,1,8,u,v,p)
j.Cu(n,t,1,8,u,v,p)}}},
aR_(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aPI(x,w.y2);++x}},
aRd(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bA
e.toString
x=B.yq[e]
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
if(d)g.aR_()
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
if(g.ad!=null&&o<n){m=g.xr=g.aOL(o,n-o)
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
g.b3D(0,o-l,m-h,n-o)}if(e){e=g.p1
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
b3D(d,e,f,g){if(f<=0||g<=0)return!1
this.aQu(e,f,g)
this.aQt(e,f,g)
return!0},
WO(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
PP(d,e,f,g){var x=19077*d
g.m(0,0,this.WO(x+26149*f+-3644112))
g.m(0,1,this.WO(x-6419*e-13320*f+2229552))
g.m(0,2,this.WO(x+33050*e+-4527440))},
Py(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bsj(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.PP(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.PP(w,a4&255,a4>>>16,b2)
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
i=A.cC(b1,e,j)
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
k=A.cC(b2,e,k)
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
j=A.cC(b2,e,j)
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
n=A.cC(b1,e,o)
f.PP(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cC(b2,e,o)
f.PP(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aQt(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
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
q=q==null?null:q.dW(s,u,null);(q==null?new A.fk():q).saL(0,r)}x.d=x.d+o.a}},
aQu(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dd(J.dW(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.Py(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Py(j,x,r,q,w,v,A.cC(i,k,-s),i,e)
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
l.Py(A.cC(x,k,-n),x,r,q,w,v,A.cC(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.y_(0,e,x)
l.rx.y_(0,t,w)
l.ry.y_(0,t,v);--p}else if((u&1)===0)l.Py(x,k,w,v,w,v,A.cC(i,k,s),k,e)
return p},
aOL(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ap=new Uint8Array(n)
x=o.ad
w=new A.bt0(x,m,l)
v=x.cu()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge5())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.axL(B.oc,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.axo(x,s)
s=r.d=J.dW(D.cs.gal(s),0,null)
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
u=new A.anA(r,t,n,u)
u.db=m
w.x=u
u.GQ(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a88&&n.aYN()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pk(D.T.gal(x),0,null)}else{w.y=!1
w.x.a9e()}}else w.r=1
o.a9=w}n=o.a9
n===$&&C.a()
if(!n.w){x=o.ap
x===$&&C.a()
if(!n.Jf(0,d,e,x))return null}n=o.ap
n===$&&C.a()
return A.dd(n,!1,null,d*m)},
b2r(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bN
a3===$&&C.a()
w=a3[a1.y1]
v=A.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bm7(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.XZ(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b9c(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cf(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.XZ(a5,o,i+(m&1),x.a,n,v)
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
for(g=0;g<2;++g){r=a1.XZ(a5,a2[2],i+(m&1),x.c,0,v)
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
b9c(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
aSi(d,e){var x,w,v,u,t,s
if(d.hZ(e[3])===0)x=d.hZ(e[4])===0?2:3+d.hZ(e[5])
else if(d.hZ(e[6])===0)x=d.hZ(e[7])===0?5+d.hZ(159):7+2*d.hZ(165)+d.hZ(145)
else{w=d.hZ(e[8])
v=2*w+d.hZ(e[9+w])
u=B.b4g[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hZ(u[s])
x+=3+D.i.ei(8,v)}return x},
XZ(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hZ(p[0])===0)return h
for(;d.hZ(p[1])===0;){++h
p=e[B.SQ[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.SQ[x]].a
if(d.hZ(p[2])===0){p=w[1]
v=1}else{v=this.aSi(d,p)
p=w[2]}u=B.bcP[h]
t=d.b
t===$&&C.a()
s=d.a9B(D.i.Y(t,1))
t=d.b
r=B.S7[t]
d.b=B.S3[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cf(i.a,i.d+u,t*q)}return 16},
b2n(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bN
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
r=B.bd1[l[j]][w]
q=B.QT[o.c.hZ(r[0])]
for(;q>0;)q=B.QT[2*q+o.c.hZ(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.T.dX(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hZ(142)===0)n=0
else if(o.c.hZ(114)===0)n=2
else n=o.c.hZ(183)!==0?1:3
x.d=n}}
A.a5X.prototype={
fE(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eD(this.hZ(128),w))>>>0
return x},
FU(d){var x=this.fE(d)
return this.fE(1)===1?-x:x},
hZ(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a9B(D.i.Y(v*d,8))
if(w.b<=126)w.b6Z()
return x},
a9B(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.n9(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eD(w,t)
return 1}else{s.b=d
return 0}},
b6Z(){var x,w=this,v=w.b
v===$&&C.a()
x=B.S7[v]
w.b=B.S3[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bs7.prototype={
a7o(d,e,f){var x,w=A.cC(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.ag3(w,e,f))this.Nk(w,e)}},
a7n(d,e,f){var x,w=A.cC(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.ag3(w,1,f))this.Nk(w,1)}},
aC9(d,e,f){var x,w,v=A.cC(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a7o(v,e,f)}},
aC8(d,e,f){var x,w=A.cC(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a7n(w,e,f)}},
br6(d,e,f,g,h){var x,w,v=A.cC(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Cu(v,e,1,16,f,g,h)}},
biO(d,e,f,g,h){var x,w=A.cC(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Cu(w,1,e,16,f,g,h)}},
Cv(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cC(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.ag4(h,e,a0,a1))if(this.aeF(h,e,a2))this.Nk(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cwK()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qz()[255+s+i]
J.cf(h.a,h.d+x,m)
m=$.qz()[255+r+j]
J.cf(h.a,h.d+w,m)
m=$.qz()[255+q+k]
J.cf(h.a,h.d+v,m)
m=$.qz()[255+p-k]
J.cf(h.a,h.d,m)
m=$.qz()[255+o-j]
J.cf(h.a,h.d+e,m)
m=$.qz()[255+n-i]
J.cf(h.a,h.d+u,m)}h.d+=f}},
Cu(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cC(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.ag4(k,e,h,i))if(this.aeF(k,e,j))this.Nk(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cwL()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qz()[255+u+l]
J.cf(k.a,k.d+x,o)
o=$.qz()[255+t+m]
J.cf(k.a,k.d+w,o)
o=$.qz()[255+s-n]
J.cf(k.a,k.d,o)
o=$.qz()[255+r-l]
J.cf(k.a,k.d+e,o)}k.d+=f}},
Nk(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cwK()[1020+x-t],r=$.cwL(),q=r[112+D.i.ke(D.i.Y(s+4,3),32)],p=r[112+D.i.ke(D.i.Y(s+3,3),32)]
d.m(0,w,$.qz()[255+v+p])
d.m(0,0,$.qz()[255+u-q])},
aeF(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aRd()
return t[255+x-w]>f||t[255+u-v]>f},
ag3(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aRd()[255+w-v]+$.cwJ()[255+x-u]<=f},
ag4(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aRd(),o=255+v
if(2*p[255+u-t]+$.cwJ()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
u7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.EU(e,l,0,0,t+n)
A.EU(e,l,1,0,s+o)
A.EU(e,l,2,0,s-o)
A.EU(e,l,3,0,t-n);++w
l+=32}},
bqO(d,e,f,g){this.u7(e,f)
if(g)this.u7(A.cC(e,null,16),A.cC(f,null,4))},
Lf(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.EU(e,0,w,x,v)},
aua(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.Lf(d,e)
if(J.K(d.a,d.d+16)!==0)x.Lf(A.cC(d,w,16),A.cC(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.Lf(A.cC(d,w,32),A.cC(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.Lf(A.cC(d,w,48),A.cC(e,w,132))}}
A.bsc.prototype={}
A.bsg.prototype={}
A.bsi.prototype={}
A.a5W.prototype={}
A.bsh.prototype={}
A.bs8.prototype={}
A.M6.prototype={}
A.axq.prototype={}
A.axs.prototype={}
A.axr.prototype={}
A.axt.prototype={}
A.a5Y.prototype={
Jg(){var x,w=this.b
if(w.iK(8)!==47)return!1
x=this.c
x.f=B.v4
x.a=w.iK(14)+1
x.b=w.iK(14)+1
x.d=w.iK(1)!==0
if(w.iK(3)!==0)return!1
return!0},
nm(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.Jg())return r
x=s.c
s.GQ(x.a,x.b,!0)
s.a9e()
w=x.a
s.d=A.is(r,r,B.aJ,0,B.bR,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Xb(w,v,u,u,s.gb3t()))return r
x=x.w
if(x.length!==0){t=A.dd(new C.bQ(x),!1,r,0)
x=s.d
x.toString
x.e=A.cyC(t)}return s.d},
a9e(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dW(D.cs.gal(x),0,null)
w.cx=v
return!0},
b4q(d){var x,w,v,u=this,t=u.b,s=t.iK(2),r=u.ay,q=D.i.ei(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.axp(B.a87)
u.ax.push(x)
r=B.bjq[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iK(3)+2
x.e=t
x.d=u.GQ(A.EV(x.b,t),A.EV(x.c,x.e),!1)
break
case 3:w=t.iK(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.EV(x.b,v)
x.e=v
x.d=u.GQ(w,1,!1)
u.aQL(w,x)
break
case 2:break
default:throw C.t(A.cn("Invalid WebP transform type: "+s))}return!0},
GQ(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iK(1)!==0;){t=C.b([u,v],w)
if(!p.b4q(t))throw C.t(A.cn("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iK(1)!==0){s=x.iK(4)
if(!(s>=1&&s<=11))throw C.t(A.cn("Invalid Color Cache"))}else s=0
if(!p.b4e(u,v,s,f))throw C.t(A.cn("Invalid Huffman Codes"))
if(s>0){x=D.i.ei(1,s)
p.r=x
p.w=new A.bsd(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.EV(u,r)
p.x=r===0?4294967295:D.i.ei(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Xb(q,u,v,v,null))throw C.t(A.cn("Failed to decode image data."))
p.e=0
return q},
Xb(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fT(a1,a9),a3=D.i.ah(a1,a9),a4=a0.ad8(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.Ha(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zJ()
r=a4.a
o=r[0].ya(u)
n=0
if(o<256){m=r[1].ya(u)
if(u.a>=32)u.zJ()
l=A.cTf(r[2].ya(u),o,m,r[3].ya(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fV(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.NC(o-256)
g=r[4].ya(u)
if(u.a>=32)u.zJ()
f=a0.agZ(a9,a0.NC(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.Ha(a0.Q,a0.z,a0.y,a3,a2)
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
aYN(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aQR(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a9n(p,x.a*q)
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
aOo(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fT(n,d),l=D.i.ah(n,d),k=o.ad8(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.Ha(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zJ()
x=k.a
v=x[0].ya(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.XE(m)
l=0}}else if(v<280){u=o.NC(v-256)
t=x[4].ya(n)
if(n.a>=32)n.zJ()
s=o.agZ(d,o.NC(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.XE(m)}if(j<h&&(l&g)>>>0!==0){w=o.Ha(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.XE(m)
o.e=j
return!0},
XE(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dd(t,!1,null,r*w)
u.ax[0].bdj(w,w+s,x,v)}u.f=d},
b3u(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a9n(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.k_(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a9n(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cs.dX(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bkR(q,p,x,w,x,o)}},
b4e(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iK(1)!==0){x=l.b.iK(3)+2
w=A.EV(d,x)
v=A.EV(e,x)
u=w*v
t=l.GQ(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kg(k,y.f)
for(p=0;p<k;++p)q[p]=A.d3v()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b8G[n]
if(n===0&&o)m+=D.i.ei(1,f)
if(!l.b4c(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b4c(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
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
u[1]=x}s=e.bcx(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iK(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bcd[p]]=o.iK(3)
s=this.b4d(r,d,u)
if(s)s=e.amN(u,d)}return s},
b4d(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cJ4()
if(!j.amN(d,19))return!1
x=this.b
if(x.iK(1)!==0){w=2+x.iK(2+2*x.iK(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zJ()
r=j.ya(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aIc[p]
n=B.aNS[p]
m=x.iK(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
NC(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ei(2+(d&1),x)+this.b.iK(x)+1},
agZ(d,e){var x,w
if(e>120)return e-120
else{x=B.b92[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aQL(d,e){var x,w,v,u,t,s,r=D.i.ei(1,D.i.ik(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dW(D.cs.gal(p),0,null)
w=J.dW(D.cs.gal(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
Ha(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
ad8(d,e){var x=this,w=x.Ha(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.anA.prototype={
bi0(d){return this.aQR(d)}}
A.axo.prototype={
asT(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fV(x[0],v)+((x[1]&B.zu[v])>>>0)*(B.zu[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fV(x[1],v-32)}return w},
iK(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.asT()
x=B.zu[d]
w.a+=d
w.zJ()
return(v&x)>>>0}else throw C.t(A.cn("Not enough data in input."))},
zJ(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bsd.prototype={}
A.M7.prototype={
L(){return"VP8LImageTransformType."+this.b}}
A.axp.prototype={
bkR(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.bbw(h,i,i+(e-d)*s)
break
case 0:t.box(d,e,h,i)
if(e!==t.c){x=i-s
D.cs.dX(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bdk(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.EV(s,t.e)
u=i+w*s-v
D.cs.dX(h,u,u+v,f,i)
t.anp(d,e,f,u,h,i)}else t.anp(d,e,f,g,h,i)
break}},
bdj(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ik(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ei(1,r)-1
w=D.i.ei(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cf(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cf(g.a,g.d,r>>>8&255);++g.d}},
anp(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ik(8,p),n=this.b,m=this.d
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
bdk(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ei(1,e)-1,a0=A.EV(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.pj()
o.$flags&2&&C.I(o)
o[0]=p
p=$.qB()
n=p[0]
o[0]=q
m=p[0]
l=$.aRg()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cwN()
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
box(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bse(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bse(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ei(1,w)-1
u=A.EV(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bse(f,g,f[g-n])
r=t+1
q=$.cNM[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cNM[o.d[r]>>>8&15]
r=p}w=g+x
A.bse(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
bbw(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bt0.prototype={
ge5(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
Jf(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge5())return!1
x=B.bkg[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dX(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aOo(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Xb(s,t.a,t.b,w,u.gbi_())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aPb(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aPb(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a66.prototype={
aJt(d,e){var x=this,w=d.cu()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.anB.prototype={}
A.amO.prototype={
a0o(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.it(w.a,0,128,255)
return!0},
amN(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a0o(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Wh(w,0,0)}u=new Int32Array(e)
if(!s.aXZ(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Wh(v,u[v],t))return!1}return s.f===s.e},
bcx(d,e,f,g,h){var x,w,v,u=this
if(!u.a0o(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Wh(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
ya(d){var x,w,v=this,u=d.asT(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.ag7(x))
d.a=t
return v.d[x<<1>>>0]},
Wh(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.ai5(e,f)
for(w=D.i.eD(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eD(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.ai5(D.i.n9(e,f-7),7)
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
o+=t[s]+(D.i.n9(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.b_R(o))l.b_S(o,0)
else if(l.ag7(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
ai5(d,e){return D.i.fV((B.Ud[d&15]<<4|B.Ud[D.i.Y(d,4)])>>>0,8-e)},
b_S(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
ag7(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
b_R(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aXZ(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.a_h.prototype={
h(d,e){return this.a[e]}}
A.Tv.prototype={
L(){return"WebPFormat."+this.b}}
A.axL.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.anC.prototype={}
A.axK.prototype={
ES(d){var x=A.dd(d,!1,null,0)
this.b=x
if(!this.ad4(x))return!1
return!0},
kh(d){var x,w=this,v=null,u=A.dd(d,!1,v,0)
w.b=u
if(!w.ad4(u))return v
u=new A.anC(B.oc,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.alN(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cBf(x,u).Jg())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cBd(x,u).Jg())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cn("Unknown format for WebP"))}},
jz(d){var x,w,v,u,t=this,s=t.b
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
return t.abu(s.z5(x,w),d)}w=x.f
if(w===B.v4){u=s.z5(x.ch,x.ay)
s=t.a
s.toString
return A.cBf(u,s).nm(0)}else if(w===B.D1){u=s.z5(x.ch,x.ay)
s=t.a
s.toString
return A.cBd(u,s).nm(0)}return null},
lu(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.kh(e)==null)return o
x=p.a.e
if(!x)return p.jz(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jz(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.gof()
q=t.a
q=q==null?o:q.gdw()
if(q==null)q=B.aJ
v=A.is(o,o,q,t.y,B.bR,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.D9(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mK(0,o)}}A.cCT(w,t,B.vV,o,o,f.a,f.b,o,o,o,o)
v.mG(w)}return v},
abu(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.anC(B.oc,t)
if(!this.alN(d,s))return u
if(s.f===B.oc)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.abu(d.z5(t,x),e)}else{v=d.z5(s.ch,s.ay)
t=s.f
if(t===B.v4)return A.cBf(v,s).nm(0)
else if(t===B.D1)return A.cBd(v,s).nm(0)}return u},
ad4(d){if(d.iM(4)!=="RIFF")return!1
d.ae()
if(d.iM(4)!=="WEBP")return!1
return!0},
alN(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iM(4)
u=d.ae()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aSO(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.D1
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.v4
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ao(s)
o=p.gA(s)
p=p.gA(s)
s=new A.mP(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c2q
n=d.ae()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.GQ(s)
d.au()
break
case"ANMF":if(!this.aRL(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iB(u)
d.d=d.d+(m.c-m.d)
m.h8()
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
aSO(d,e){var x,w,v,u,t=d.cu()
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
aRL(d,e,f){var x,w=d.qo(),v=d.qo()
d.qo()
d.qo()
x=new A.anB(w*2,v*2,d.qo())
x.aJt(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b5f.prototype={
L(){return"IccProfileCompression."+this.b}}
A.a_x.prototype={
bdt(){var x,w=this
if(w.b===B.y2)return w.c
x=B.wi.apf(w.c,null)
w.c=x
w.b=B.y2
return x}}
A.alX.prototype={
L(){return"FrameType."+this.b}}
A.nu.prototype={
gjc(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aIW(d,e,f,g){var x,w,v,u=this,t=d.gdw(),s=d.gof(),r=d.a
u.abe(g,e,t,s,r==null?null:r.geK())
t=d.b
if(t!=null)u.b=C.jk(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jk(t,s,s)}u.gjc().push(u)
if(!f){x=d.gjc().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mG(A.PV((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aIU(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jk(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jk(s,x,x)}t.gjc().push(t)
if(!e&&d.gjc().length>1){w=d.gjc().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mG(A.D9((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aIV(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gjc().push(i)
if(a6>4)throw C.t(A.cn("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wo
else if(a6===4)a7=E.wn
else{x=a6===1?E.EU:E.ET
a7=x}if(a6===1)a7=E.EU
else if(a6===2)a7=E.ET
else if(a6===3){if(a7!==E.wo&&a7!==E.ES)a7=E.wo}else if(a6===4)if(a7!==E.EP&&a7!==E.wn&&a7!==E.EQ&&a7!==E.ER)a7=E.wn
i.aeP(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.il(x.gal(x))
v=J.dW(e,f,null)
if(h===B.eP)b0=D.k.ht(b2*a6/8)
else if(h===B.fc){x=D.k.ht(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fd)x=D.k.ht(x/2)
else{u=E.bEs.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpe()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hp(w,r,o,C.ax6(v,q,q+s))}if(a6===3&&a7===E.ES)for(x=i.a,x=x.gaa(x);x.v();){n=x.gP(x)
m=n.gaC(n)
n.saC(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.EQ)for(x=i.a,x=x.gaa(x);x.v();){n=x.gP(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
n.saC(0,n.gaL(n))
n.saM(k)
n.saN(0,l)
n.saL(0,m)}else if(x&&a7===E.ER)for(x=i.a,x=x.gaa(x);x.v();){n=x.gP(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
n.saC(0,n.gaL(n))
n.saM(m)
n.saN(0,l)
n.saL(0,k)}else if(x&&a7===E.EP)for(x=i.a,x=x.gaa(x);x.v();){n=x.gP(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaL(n)
n.saC(0,k)
n.saM(l)
n.saN(0,m)
n.saL(0,j)}}},
mG(d){var x=this
if(d==null)d=A.D9(x,!0,!0)
d.z=x.gjc().length
if(D.f.gaI(x.gjc())!==d)x.gjc().push(d)
return d},
Dl(){return this.mG(null)},
aeP(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Zh(f)
x=!1
if(j==null)if(l)x=w.gdw()===B.eP||w.gdw()===B.fc||w.gdw()===B.fd||w.gdw()===B.aJ||w.gdw()===B.cR
w.abe(d,e,g,i,x?w.aNU(g,k,i):j)},
abe(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ht(d*g/8)
w=new A.Q_($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/8)
w=new A.Q_($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ht(d*(g<<1>>>0)/8)
w=new A.Q1($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/4)
w=new A.Q1($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ht(d*1.5):D.k.ht(d/2)
w=new A.Q3($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/2)
w=new A.Q3($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cJm(d,e,g)
else v.a=new A.Q4(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Q0(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Q0(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d45(d,e,g)
break
case 6:v.a=new A.a_G(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.a_E(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.a_F(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d43(d,e,g)
break
case 10:v.a=A.d44(d,e,g)
break
case 11:v.a=new A.a_D(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gc0(0)+", "+x.gbw(0)+", "+x.gdw().b+", "+x.gof()+")"},
gc0(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbw(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdw(){var x=this.a
x=x==null?null:x.gdw()
return x==null?B.aJ:x},
gtA(){var x=this.e
return x==null?this.e=new A.Pk(C.O(y.N,y.P)):x},
aB0(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gaa(d){var x=this.a
return x.gaa(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h8(){var x=this.a
x=x==null?null:J.il(x.gal(x))
return x==null?J.il(this.gal(0)):x},
gof(){var x=this.a
x=x==null?null:x.geK()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gp6(){var x=this.a
return(x==null?null:x.geK())!=null},
glZ(){var x=this.a
x=x==null?null:x.glZ()
return x==null?0:x},
ar8(d,e){return d>=0&&e>=0&&d<this.gc0(0)&&e<this.gbw(0)},
n5(d,e,f,g){var x=this.a
x=x==null?null:x.n5(d,e,f,g)
if(x==null)x=new A.zc(new Uint8Array(0))
return x},
dW(d,e,f){var x=this.a
x=x==null?null:x.dW(d,e,f)
return x==null?new A.fk():x},
n7(d,e){return this.dW(d,e,null)},
jY(d,e){if(d<0||d>=this.gc0(0)||e<0||e>=this.gbw(0))return new A.fk()
return this.dW(d,e,null)},
azR(d,e,f){switch(f.a){case 0:return this.jY(D.k.F(d),D.k.F(e))
case 1:case 3:return this.azS(d,e)
case 2:return this.azQ(d,e)}},
azS(d,e){var x,w,v,u,t,s,r=this,q=D.k.F(d),p=q-(d>=0?0:1),o=p+1
q=D.k.F(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b63(d-p,e-x)
v=r.jY(p,x)
u=w>=r.gbw(0)?v:r.jY(p,w)
t=o>=r.gc0(0)?v:r.jY(o,x)
s=o>=r.gc0(0)||w>=r.gbw(0)?v:r.jY(o,w)
return r.n5(q.$4(v.gaC(v),t.gaC(t),u.gaC(u),s.gaC(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)))},
azQ(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.F(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.F(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b62()
r=c4.jY(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jY(c7,w)
n=q?r:c4.jY(c6,w)
m=w<0
l=m||c8>=c4.gc0(0)?r:c4.jY(c8,w)
k=c9>=c4.gc0(0)||m?r:c4.jY(c9,w)
j=c5.$5(t,o.gaC(o),n.gaC(n),l.gaC(l),k.gaC(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaL(o),n.gaL(n),l.gaL(l),k.gaL(k))
f=q?r:c4.jY(c7,x)
e=c8>=c4.gc0(0)?r:c4.jY(c8,x)
d=c9>=c4.gc0(0)?r:c4.jY(c9,x)
a0=c5.$5(t,f.gaC(f),r.gaC(r),e.gaC(e),d.gaC(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaL(f),r.gaL(r),e.gaL(e),d.gaL(d))
a4=!p||v>=c4.gbw(0)?r:c4.jY(c7,v)
a5=v>=c4.gbw(0)?r:c4.jY(c6,v)
a6=c8>=c4.gc0(0)||v>=c4.gbw(0)?r:c4.jY(c8,v)
a7=c9>=c4.gc0(0)||v>=c4.gbw(0)?r:c4.jY(c9,v)
a8=c5.$5(t,a4.gaC(a4),a5.gaC(a5),a6.gaC(a6),a7.gaC(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaL(a4),a5.gaL(a5),a6.gaL(a6),a7.gaL(a7))
b2=!p||u>=c4.gbw(0)?r:c4.jY(c7,u)
b3=u>=c4.gbw(0)?r:c4.jY(c6,u)
b4=c8>=c4.gc0(0)||u>=c4.gbw(0)?r:c4.jY(c8,u)
b5=c9>=c4.gc0(0)||u>=c4.gbw(0)?r:c4.jY(c9,u)
b6=c5.$5(t,b2.gaC(b2),b3.gaC(b3),b4.gaC(b4),b5.gaC(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaL(b2),b3.gaL(b3),b4.gaL(b4),b5.gaL(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n5(D.k.F(c0),D.k.F(c1),D.k.F(c2),D.k.F(c3))},
uk(d,e,f){var x
if(y.C.b(f))if(f.geP(f).geK()!=null)if(this.gp6()){x=this.a
if(x!=null)x.eX(d,e,f.ge4(f),0,0)
return}x=this.a
if(x!=null)x.k_(d,e,f.gaC(f),f.gaM(),f.gaN(f),f.gaL(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mK(d,e){var x=this.a
return x==null?null:x.mK(0,e)},
aA(d){return this.mK(0,null)},
a1x(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdw()
if(a6==null)a6=a2.gof()
x=B.a0x.h(0,a4)
w=!1
if(a4===a2.gdw())if(a6===a2.gof()){v=a2.a
w=(v==null?a3:v.geK())==null}if(w)return A.D9(a2,!1,!1)
for(w=a2.gjc(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a2)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Zh(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.a_x(l,k,new Uint8Array(m.subarray(0,C.vO(0,a3,m.length))))}l=q.w
k=q.r
j=A.is(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.jk(p,u,u):a3
if(s!=null)s.mG(j)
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
if(f==null)f=new A.fk()
for(p=j.a,p=p.gaa(p),e=a3,d=0;p.v();){a0=p.gP(p)
a1=A.cTf(D.k.eH(f.ghV()*255),D.k.eH(f.ghJ()*255),D.k.eH(f.ghR()*255),0)
if(g.aE(0,a1)){o=g.h(0,a1)
o.toString
a0.se4(0,o)}else{g.m(0,a1,d)
a0.se4(0,d)
e=A.qx(f,x,h,a6,e)
i.op(d,e.gaC(e),e.gaM(),e.gaN(e));++d}f.v()}}else{f=p==null?a3:p.dW(0,0,a3)
if(f==null)f=new A.fk()
for(p=j.a,p=p.gaa(p);p.v();){A.qx(f,x,a3,a3,p.gP(p))
f.v()}}if(a5)break}s.toString
return s},
mL(d){return this.a1x(d,!1,null)},
a1v(d){return this.a1x(null,!1,d)},
bbJ(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dj(d,d.r,d.e,C.F(d).i("dj<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aNU(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cR?w:256
return new A.uT(new Uint8Array(x*f),x,f)
case 4:x=d===B.cR?w:256
return new A.arG(new Uint16Array(x*f),x,f)
case 5:x=d===B.cR?w:256
return new A.a1Q(new Uint32Array(x*f),x,f)
case 6:x=d===B.cR?w:256
return new A.arE(new Int8Array(x*f),x,f)
case 7:x=d===B.cR?w:256
return new A.arC(new Int16Array(x*f),x,f)
case 8:x=d===B.cR?w:256
return new A.arD(new Int32Array(x*f),x,f)
case 9:x=d===B.cR?w:256
return new A.arz(new Uint16Array(x*f),x,f)
case 10:x=d===B.cR?w:256
return new A.arA(new Float32Array(x*f),x,f)
case 11:x=d===B.cR?w:256
return new A.arB(new Float64Array(x*f),x,f)}}}
A.mL.prototype={
geK(){return null}}
A.PY.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cE(w))
return new A.PY(w,x.a,x.b,x.c)},
gdw(){return B.hg},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gpe(){return this.a*this.c*2},
gaa(d){return A.czY(this)},
om(d,e,f,g,h){return A.uY(A.czY(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gqd(){return!0},
n5(d,e,f,g){var x=new Uint16Array(4),w=new A.Ok(x)
x[0]=A.hq(d)
x[1]=A.hq(e)
x[2]=A.hq(f)
x[3]=A.hq(g)
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ka)||f.d!==this)f=A.czY(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=A.hq(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hq(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hq(g)
if(x>2)v[w+2]=A.hq(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hq(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hq(g)
if(x>2){v[w+2]=A.hq(h)
if(x>3)v[w+3]=A.hq(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.PZ.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cE(w))
return new A.PZ(w,x.a,x.b,x.c)},
gdw(){return B.hW},
gal(d){return D.ho.gal(this.d)},
glZ(){return 32},
gaa(d){return A.czZ(this)},
om(d,e,f,g,h){return A.uY(A.czZ(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gpe(){return this.a*this.c*4},
gqd(){return!0},
n5(d,e,f,g){var x=new Float32Array(4),w=new A.Ol(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kb)||f.d!==this)f=A.czZ(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.a_D.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cE(w))
return new A.a_D(w,x.a,x.b,x.c)},
gdw(){return B.iZ},
gal(d){return D.hp.gal(this.d)},
gA(d){return this.d.byteLength},
glZ(){return 64},
gaa(d){return A.cA_(this)},
om(d,e,f,g,h){return A.uY(A.cA_(this),e,f,g,h)},
gcf(){return 1},
gpe(){return this.a*this.c*8},
gqd(){return!0},
n5(d,e,f,g){var x=new Float64Array(4),w=new A.Om(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kc)||f.d!==this)f=A.cA_(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
j(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.a_E.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cE(w))
return new A.a_E(w,x.a,x.b,x.c)},
gdw(){return B.j0},
gal(d){return D.jx.gal(this.d)},
gaa(d){return A.cA0(this)},
om(d,e,f,g,h){return A.uY(A.cA0(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 32767},
gqd(){return!0},
glZ(){return 16},
gpe(){return this.a*this.c*2},
n5(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int16Array(4),s=new A.On(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kd)||f.d!==this)f=A.cA0(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.a_F.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cE(w))
return new A.a_F(w,x.a,x.b,x.c)},
gdw(){return B.j1},
gal(d){return D.de.gal(this.d)},
glZ(){return 32},
gpe(){return this.a*this.c*4},
gaa(d){return A.cA1(this)},
om(d,e,f,g,h){return A.uY(A.cA1(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 2147483647},
gqd(){return!0},
n5(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int32Array(4),s=new A.Oo(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ke)||f.d!==this)f=A.cA1(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.a_G.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cE(w))
return new A.a_G(w,x.a,x.b,x.c)},
gdw(){return B.j_},
gal(d){return D.jy.gal(this.d)},
gpe(){return this.a*this.c},
gaa(d){return A.cA2(this)},
om(d,e,f,g,h){return A.uY(A.cA2(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 127},
gqd(){return!0},
glZ(){return 8},
n5(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int8Array(4),s=new A.Op(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kf)||f.d!==this)f=A.cA2(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.Q_.prototype={
brD(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pP(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cE(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q_(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.eP},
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
gaa(d){return A.a2f(this)},
om(d,e,f,g,h){return A.uY(A.a2f(this),e,f,g,h)},
n5(d,e,f,g){var x=new A.Or(4,0)
x.hK(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kg)||f.f!==this)f=A.a2f(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2f(w):x).h0(0,d,e)
w.r.k6(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2f(w):x).h0(0,d,e)
w.r.k0(f,g,h)},
k_(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2f(w):x).h0(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
gpe(){return this.e},
geK(){return this.f}}
A.Q0.prototype={
pP(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cE(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Q0(v,x,w.a,w.b,w.c)},
gdw(){return B.cR},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
gpe(){return this.a*this.c*2},
gaa(d){return A.cA3(this)},
om(d,e,f,g,h){return A.uY(A.cA3(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqd(){return!0},
n5(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint16Array(4),s=new A.Os(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kh)||f.d!==this)f=A.cA3(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
geK(){return this.e}}
A.Q1.prototype={
brE(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pP(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cE(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q1(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fc},
glZ(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
gaa(d){return A.a2g(this)},
om(d,e,f,g,h){return A.uY(A.a2g(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gqd(){return!1},
n5(d,e,f,g){var x=new A.Ot(4,0)
x.hK(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ki)||f.f!==this)f=A.a2g(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2g(w):x).h0(0,d,e)
w.r.k7(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2g(w):x).h0(0,d,e)
w.r.k0(f,g,h)},
k_(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2g(w):x).h0(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
gpe(){return this.e},
geK(){return this.f}}
A.Q2.prototype={
pP(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cE(w))
return new A.Q2(w,x.a,x.b,x.c)},
gdw(){return B.hX},
gal(d){return D.cs.gal(this.d)},
gpe(){return this.a*this.c*4},
glZ(){return 32},
gcf(){return 4294967295},
gaa(d){return A.cA4(this)},
om(d,e,f,g,h){return A.uY(A.cA4(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqd(){return!0},
n5(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint32Array(4),s=new A.Ou(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kj)||f.d!==this)f=A.cA4(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.Q3.prototype={
brF(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pP(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cE(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q3(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fd},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
gaa(d){return A.a2h(this)},
om(d,e,f,g,h){return A.uY(A.a2h(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gqd(){return!1},
glZ(){return 4},
n5(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new A.Ov(4,new Uint8Array(2))
t.hK(x,w,v,u)
x=t
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kk)||f.e!==this)f=A.a2h(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2h(w):x).h0(0,d,e)
w.r.k8(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2h(w):x).h0(0,d,e)
w.r.k0(f,g,h)},
k_(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2h(w):x).h0(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
gpe(){return this.e},
geK(){return this.f}}
A.Q4.prototype={
pP(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cE(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Q4(v,x,w.a,w.b,w.c)},
gdw(){return B.aJ},
gal(d){return D.T.gal(this.d)},
gpe(){return this.a*this.c},
glZ(){return 8},
gaa(d){return A.bg7(this)},
om(d,e,f,g,h){return A.uY(A.bg7(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gqd(){return!1},
n5(d,e,f,g){var x=A.d_X(D.k.F(D.k.ao(d,0,255)),D.k.F(D.k.ao(e,0,255)),D.k.F(D.k.ao(f,0,255)),D.k.F(D.k.ao(g,0,255)))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kl)||f.d!==this)f=A.bg7(this)
f.h0(0,d,e)
return f},
n7(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2)v[w+2]=D.k.F(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.F(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.F(g)
if(x>2){v[w+2]=D.k.F(h)
if(x>3)v[w+3]=D.k.F(i)}}},
j(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qx(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.ao(C.c8(k.gaC(k)),0,255)
j=m.d
D.T.it(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.ao(C.c8(k.gaC(k)),0,255)
w=j?0:D.i.ao(C.c8(k.gaM()),0,255)
v=J.cFG(D.T.gal(m.d),0,null)
D.dx.it(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.ao(C.c8(k.gaC(k)),0,255)
w=j?0:D.i.ao(C.c8(k.gaM()),0,255)
u=j?0:D.i.ao(C.c8(k.gaN(k)),0,255)
t=j?0:D.i.ao(C.c8(k.gaL(k)),0,255)
s=J.pk(D.T.gal(m.d),0,null)
D.cs.it(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.ao(C.c8(k.gaC(k)),0,255)
w=j?0:D.i.ao(C.c8(k.gaM()),0,255)
u=j?0:D.i.ao(C.c8(k.gaN(k)),0,255)
for(r=A.bg7(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.F(D.i.ao(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geK(){return this.e}}
A.anD.prototype={
L(){return"Interpolation."+this.b}}
A.bf1.prototype={}
A.arz.prototype={
ea(d){return new A.arz(new Uint16Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.hg},
gcf(){return 1},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hq(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hq(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hq(f)
if(v>2)x[d+2]=A.hq(g)}},
ol(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
ms(d){var x=this.c[d*this.b],w=$.iq
return(w!=null?w:A.jc())[x]},
mq(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.iq
return(x!=null?x:A.jc())[w]},
mp(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.iq
return(x!=null?x:A.jc())[w]},
nD(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.iq
return(x!=null?x:A.jc())[w]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.arA.prototype={
ea(d){return new A.arA(new Float32Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.ho.gal(this.c)},
gdw(){return B.hW},
gcf(){return 1},
ev(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
op(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.arB.prototype={
ea(d){return new A.arB(new Float64Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.hp.gal(this.c)},
gdw(){return B.iZ},
gcf(){return 1},
ev(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
op(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.arC.prototype={
ea(d){return new A.arC(new Int16Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.jx.gal(this.c)},
gdw(){return B.j0},
gcf(){return 32767},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.arD.prototype={
ea(d){return new A.arD(new Int32Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.de.gal(this.c)},
gdw(){return B.j1},
gcf(){return 2147483647},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.arE.prototype={
ea(d){return new A.arE(new Int8Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.jy.gal(this.c)},
gdw(){return B.j_},
gcf(){return 127},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.arG.prototype={
ea(d){return new A.arG(new Uint16Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.cR},
gcf(){return 65535},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.a1Q.prototype={
ea(d){return new A.a1Q(new Uint32Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.cs.gal(this.c)},
gdw(){return B.hX},
gcf(){return 4294967295},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nD(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.uT.prototype={
ea(d){return A.cL0(this)},
gal(d){return D.T.gal(this.c)},
gdw(){return B.aJ},
gcf(){return 255},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
op(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
M7(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.F(f)
if(v>2){x[d+2]=D.i.F(g)
if(v>3)x[d+3]=D.i.F(h)}}},
ol(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
mq(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
mp(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nD(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rU(d,e){return this.ev(0,d,0,e)},
rT(d,e){return this.ev(0,d,1,e)},
rS(d,e){return this.ev(0,d,2,e)},
rR(d,e){return this.ev(0,d,3,e)}}
A.Ka.prototype={
ea(d){var x=this
return new A.Ka(x.a,x.b,x.c,x.d)},
gdw(){return B.hg},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hq(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge4(d){return this.gaC(0)},
se4(d,e){this.saC(0,e)},
gaC(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hq(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hq(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hq(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
saL(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.hq(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghV(){return this.gaC(0)/1},
shV(d){this.saC(0,d)},
ghJ(){return this.gaM()/1},
shJ(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi0(){return this.gaL(0)/1},
si0(d){this.saL(0,d)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
if(x.d.c>0){x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
k0(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hq(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hq(e)
if(t>2)u[v.c+2]=A.hq(f)}}},
hK(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hq(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hq(e)
if(t>2){u[v.c+2]=A.hq(f)
if(t>3)u[v.c+3]=A.hq(g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ka){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kb.prototype={
ea(d){var x=this
return new A.Kb(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gdw(){return B.hW},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
ghV(){return this.gaC(0)/1},
shV(d){this.saC(0,d)},
ghJ(){return this.gaM()/1},
shJ(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi0(){return this.gaL(0)/1},
si0(d){this.saL(0,d)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x=this.d,w=x.d,v=this.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kb){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kc.prototype={
ea(d){var x=this
return new A.Kc(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gdw(){return B.iZ},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
ghV(){return this.gaC(0)/1},
shV(d){this.saC(0,d)},
ghJ(){return this.gaM()/1},
shJ(d){this.saM(d)},
ghR(){return this.gaN(0)/1},
shR(d){this.saN(0,d)},
gi0(){return this.gaL(0)/1},
si0(d){this.saL(0,d)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x=this.d,w=x.d,v=this.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kc){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kd.prototype={
ea(d){var x=this
return new A.Kd(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 32767},
gdw(){return B.j0},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
ghV(){return this.gaC(0)/32767},
shV(d){this.saC(0,d*32767)},
ghJ(){return this.gaM()/32767},
shJ(d){this.saM(d*32767)},
ghR(){return this.gaN(0)/32767},
shR(d){this.saN(0,d*32767)},
gi0(){return this.gaL(0)/32767},
si0(d){this.saL(0,d*32767)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x,w,v=this.d,u=v.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kd){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Ke.prototype={
ea(d){var x=this
return new A.Ke(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 2147483647},
gdw(){return B.j1},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
ghV(){return this.gaC(0)/2147483647},
shV(d){this.saC(0,d*2147483647)},
ghJ(){return this.gaM()/2147483647},
shJ(d){this.saM(d*2147483647)},
ghR(){return this.gaN(0)/2147483647},
shR(d){this.saN(0,d*2147483647)},
gi0(){return this.gaL(0)/2147483647},
si0(d){this.saL(0,d*2147483647)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x,w,v=this.d,u=v.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ke){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kf.prototype={
ea(d){var x=this
return new A.Kf(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 127},
gdw(){return B.j_},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
ghV(){return this.gaC(0)/127},
shV(d){this.saC(0,d*127)},
ghJ(){return this.gaM()/127},
shJ(d){this.saM(d*127)},
ghR(){return this.gaN(0)/127},
shR(d){this.saN(0,d*127)},
gi0(){return this.gaL(0)/127},
si0(d){this.saL(0,d*127)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x,w,v=this.d,u=v.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kf){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.bg6.prototype={
v(){var x=this,w=x.a
if(w.gie(w)+1>x.d){w.h0(0,x.b,w.giy(w)+1)
return w.giy(w)<=x.e}return w.v()},
gP(d){return this.a}}
A.Kg.prototype={
ea(d){var x=this
return new A.Kg(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gcf(){return this.f.gcf()},
gdw(){return B.eP},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
Zt(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fV(x[w],v)&1},
oA(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Zt(0,d):0
else x=w.ol(0,this.Zt(0,0),d)
return x},
k6(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ao(D.k.F(e),0,1)
s=B.bay[w]
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oA(e)},
m(d,e,f){return this.k6(e,f)},
ge4(d){return this.Zt(0,0)},
se4(d,e){this.k6(0,e)},
gaC(d){return this.oA(0)},
saC(d,e){this.k6(0,e)},
gaM(){return this.oA(1)},
saM(d){this.k6(1,d)},
gaN(d){return this.oA(2)},
saN(d,e){this.k6(2,e)},
gaL(d){return this.oA(3)},
saL(d,e){this.k6(3,e)},
ghV(){return this.oA(0)/this.f.gcf()},
shV(d){this.k6(0,d*this.f.gcf())},
ghJ(){return this.oA(1)/this.f.gcf()},
shJ(d){this.k6(1,d*this.f.gcf())},
ghR(){return this.oA(2)/this.f.gcf()},
shR(d){this.k6(2,d*this.f.gcf())},
gi0(){return this.oA(3)/this.f.gcf()},
si0(d){this.k6(3,d*this.f.gcf())},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.k6(0,e.gaC(e))
x.k6(1,e.gaM())
x.k6(2,e.gaN(e))
x.k6(3,e.gaL(e))},
k0(d,e,f){var x=this,w=x.f.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2)x.k6(2,f)}}},
hK(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2){x.k6(2,f)
if(w>3)x.k6(3,g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kg){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oA(0)!==x.h(e,0))return!1
if(v>1){if(u.oA(1)!==x.h(e,1))return!1
if(v>2){if(u.oA(2)!==x.h(e,2))return!1
if(v>3)if(u.oA(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.f}}
A.Kh.prototype={
ea(d){var x=this
return new A.Kh(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gcf(){return this.d.gcf()},
gdw(){return B.cR},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
bX(d,e){var x=this.d,w=x.e
if(w!=null)x=w.ol(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bX(0,e)},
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
else x=w.ms(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mq(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mp(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nD(x.d[this.c])
return x},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaC(0)/this.d.gcf()},
shV(d){this.saC(0,d*this.d.gcf())},
ghJ(){return this.gaM()/this.d.gcf()},
shJ(d){this.saM(d*this.d.gcf())},
ghR(){return this.gaN(0)/this.d.gcf()},
shR(d){this.saN(0,d*this.d.gcf())},
gi0(){return this.gaL(0)/this.d.gcf()},
si0(d){this.saL(0,d*this.d.gcf())},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x,w,v=this.d,u=v.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kh){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.bX(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bX(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bX(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bX(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Ki.prototype={
ea(d){var x=this
return new A.Ki(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gcf(){return this.f.gcf()},
gdw(){return B.fc},
gamJ(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gamJ()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gamJ()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Zu(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fV(x[w],v)&3},
oB(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Zu(0,d):0
else x=w.ol(0,this.Zu(0,0),d)
return x},
k7(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ao(D.k.F(e),0,3)
s=B.aFG[D.i.Y(w,1)]
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oB(e)},
m(d,e,f){return this.k7(e,f)},
ge4(d){return this.Zu(0,0)},
se4(d,e){this.k7(0,e)},
gaC(d){return this.oB(0)},
saC(d,e){this.k7(0,e)},
gaM(){return this.oB(1)},
saM(d){this.k7(1,d)},
gaN(d){return this.oB(2)},
saN(d,e){this.k7(2,e)},
gaL(d){return this.oB(3)},
saL(d,e){this.k7(3,e)},
ghV(){return this.oB(0)/this.f.gcf()},
shV(d){this.k7(0,d*this.f.gcf())},
ghJ(){return this.oB(1)/this.f.gcf()},
shJ(d){this.k7(1,d*this.f.gcf())},
ghR(){return this.oB(2)/this.f.gcf()},
shR(d){this.k7(2,d*this.f.gcf())},
gi0(){return this.oB(3)/this.f.gcf()},
si0(d){this.k7(3,d*this.f.gcf())},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.k7(0,e.gaC(e))
x.k7(1,e.gaM())
x.k7(2,e.gaN(e))
x.k7(3,e.gaL(e))},
k0(d,e,f){var x=this,w=x.f.c
if(w>0){x.k7(0,d)
if(w>1){x.k7(1,e)
if(w>2)x.k7(2,f)}}},
hK(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k7(0,d)
if(w>1){x.k7(1,e)
if(w>2){x.k7(2,f)
if(w>3)x.k7(3,g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ki){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oB(0)!==x.h(e,0))return!1
if(v>1){if(u.oB(1)!==x.h(e,1))return!1
if(v>2){if(u.oB(2)!==x.h(e,2))return!1
if(v>3)if(u.oB(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.f}}
A.Kj.prototype={
ea(d){var x=this
return new A.Kj(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 4294967295},
gdw(){return B.hX},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
ghV(){return this.gaC(0)/4294967295},
shV(d){this.saC(0,d*4294967295)},
ghJ(){return this.gaM()/4294967295},
shJ(d){this.saM(d*4294967295)},
ghR(){return this.gaN(0)/4294967295},
shR(d){this.saN(0,d*4294967295)},
gi0(){return this.gaL(0)/4294967295},
si0(d){this.saL(0,d*4294967295)},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
k0(d,e,f){var x,w,v=this.d,u=v.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kj){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.ao(e)
w=u.d
v=w.c
if(x.gA(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kk.prototype={
ea(d){var x=this
return new A.Kk(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.e.f},
gcf(){return this.e.gcf()},
gdw(){return B.fd},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v,u=this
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
Zv(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fV(x[w],v)&15},
oC(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Zv(0,d):0
else x=w.ol(0,this.Zv(0,0),d)
return x},
k8(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.ao(D.k.F(e),0,15)
s=w===4?15:240
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oC(e)},
m(d,e,f){return this.k8(e,f)},
ge4(d){return this.Zv(0,0)},
se4(d,e){this.k8(0,e)},
gaC(d){return this.oC(0)},
saC(d,e){this.k8(0,e)},
gaM(){return this.oC(1)},
saM(d){this.k8(1,d)},
gaN(d){return this.oC(2)},
saN(d,e){this.k8(2,e)},
gaL(d){return this.oC(3)},
saL(d,e){this.k8(3,e)},
ghV(){return this.oC(0)/this.e.gcf()},
shV(d){this.k8(0,d*this.e.gcf())},
ghJ(){return this.oC(1)/this.e.gcf()},
shJ(d){this.k8(1,d*this.e.gcf())},
ghR(){return this.oC(2)/this.e.gcf()},
shR(d){this.k8(2,d*this.e.gcf())},
gi0(){return this.oC(3)/this.e.gcf()},
si0(d){this.k8(3,d*this.e.gcf())},
gjf(){return A.k5(this)},
eq(d,e){var x=this
x.k8(0,e.gaC(e))
x.k8(1,e.gaM())
x.k8(2,e.gaN(e))
x.k8(3,e.gaL(e))},
k0(d,e,f){var x=this,w=x.e.c
if(w>0){x.k8(0,d)
if(w>1){x.k8(1,e)
if(w>2)x.k8(2,f)}}},
hK(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k8(0,d)
if(w>1){x.k8(1,e)
if(w>2){x.k8(2,f)
if(w>3)x.k8(3,g)}}}},
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kk){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){v=u.e.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oC(0)!==x.h(e,0))return!1
if(v>1){if(u.oC(1)!==x.h(e,1))return!1
if(v>2){if(u.oC(2)!==x.h(e,2))return!1
if(v>3)if(u.oC(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.e}}
A.Kl.prototype={
ea(d){var x=this
return new A.Kl(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gcf(){return this.d.gcf()},
gdw(){return B.aJ},
gie(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v=this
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
bX(d,e){var x=this.d,w=x.e
if(w!=null)x=w.ol(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bX(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(D.k.ao(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge4(d){return this.d.d[this.c]},
se4(d,e){var x=this.d.d,w=this.c,v=D.k.F(D.k.ao(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.ms(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(D.k.ao(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mq(w.d[x.c])
return w},
saM(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.ao(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.F(D.k.ao(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaN(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.mp(w.d[x.c])
return w},
saN(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.ao(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.F(D.k.ao(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaL(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nD(w.d[x.c])
return w},
saL(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.ao(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.F(D.k.ao(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghV(){return this.gaC(0)/this.d.gcf()},
shV(d){this.saC(0,d*this.d.gcf())},
ghJ(){return this.gaM()/this.d.gcf()},
shJ(d){this.saM(d*this.d.gcf())},
ghR(){return this.gaN(0)/this.d.gcf()},
shR(d){this.saN(0,d*this.d.gcf())},
gi0(){return this.gaL(0)/this.d.gcf()},
si0(d){this.saL(0,d*this.d.gcf())},
gjf(){return this.d.c===2?this.gaC(0):A.k5(this)},
eq(d,e){var x=this
if(x.d.e!=null)x.se4(0,e.ge4(e))
else{x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
k0(d,e,f){var x,w,v=this.d,u=v.c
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
gaa(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kl){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.bX(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bX(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bX(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bX(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qx(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.fk.prototype={
ea(d){return new A.fk()},
geP(d){return $.cV6()},
gie(d){return 0},
giy(d){return 0},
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
ghV(){return 0},
shV(d){},
ghJ(){return 0},
shJ(d){},
ghR(){return 0},
shR(d){},
gi0(){return 0},
si0(d){},
gjf(){return 0},
eq(d,e){},
k0(d,e,f){},
hK(d,e,f,g){},
h0(d,e,f){},
gP(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fk},
gu(d){return 0},
gaa(d){return new A.iD(this)},
mL(d){return this},
$iel:1,
$ieh:1}
A.b1R.prototype={
L(){return"FlipDirection."+this.b}}
A.a_H.prototype={
j(d){return"ImageException: "+this.a},
$icU:1}
A.mP.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cf(this.a,this.d+e,f)
return f},
qh(d,e,f,g){var x=this.a,w=J.ej(x),v=this.d+d
if(f instanceof A.mP)w.dX(x,v,v+e,f.a,f.d+g)
else w.dX(x,v,v+e,y.L.a(f),g)},
y_(d,e,f){return this.qh(d,e,f,0)},
bm7(d,e,f){var x=this.a,w=this.d+d
J.w0(x,w,w+e,f)},
VL(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dd(x.a,x.e,d,w+e)},
iB(d){return this.VL(d,0,null)},
z5(d,e){return this.VL(d,0,e)},
Mo(d,e){return this.VL(d,e,null)},
cu(){return J.K(this.a,this.d++)},
iL(d){var x=this.iB(d)
this.d=this.d+(x.c-x.d)
return x},
iM(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.ie(x,0,null)
x.push(t)}throw C.t(A.cn("EOF reached without finding string terminator (length: "+C.A(d)+")"))}return C.ie(s.iL(d).h8(),0,null)},
KV(){return this.iM(null)},
atd(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.ie(s,0,null)}return C.ie(s,0,null)},
bp2(){return this.atd(256)},
bp3(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.FB(!0).Cm(s,0,null,!0)
s.push(u)}return D.be.a1U(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qo(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ae(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
TQ(){return A.dp2(this.a4T())},
a4T(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ei(w,56)|D.i.ei(v,48)|D.i.ei(u,40)|D.i.ei(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ei(p,56)|D.i.ei(q,48)|D.i.ei(r,40)|D.i.ei(s,32)|t<<24|u<<16|v<<8|w)>>>0},
FB(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.au6(e,f)
x=w.b+w.d+e
return J.aRs(v,x,f<=0?w.c:x+f)},
dR(d){return this.FB(0,0,0)},
au6(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dW(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aRs(u,x,x+v)
return new Uint8Array(C.cE(x))},
h8(){return this.au6(0,null)},
Lb(){var x=this.a
if(y.D.b(x))return J.pk(D.T.gal(x),x.byteOffset+this.d,null)
return J.pk(D.T.gal(this.h8()),0,null)}}
A.ark.prototype={
bd(d){var x,w,v=this
if(v.a===v.c.length)v.aQK()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
lj(d){var x,w,v,u,t=this,s=J.bU(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.acn(w-u)
D.T.hp(v,x,w,d)
t.a+=s},
kf(d){var x=this
if(x.b){x.bd(D.i.Y(d,8)&255)
x.bd(d&255)
return}x.bd(d&255)
x.bd(D.i.Y(d,8)&255)},
ix(d){var x=this
if(x.b){x.bd(D.i.Y(d,24)&255)
x.bd(D.i.Y(d,16)&255)
x.bd(D.i.Y(d,8)&255)
x.bd(d&255)
return}x.bd(d&255)
x.bd(D.i.Y(d,8)&255)
x.bd(D.i.Y(d,16)&255)
x.bd(D.i.Y(d,24)&255)},
brv(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dW(D.ho.gal(v),0,null)
if(w.b){w.bd(x[3])
w.bd(x[2])
w.bd(x[1])
w.bd(x[0])
return}w.bd(x[0])
w.bd(x[1])
w.bd(x[2])
w.bd(x[3])},
brw(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dW(D.hp.gal(v),0,null)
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
acn(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hp(u,0,v,w)
this.c=u},
aQK(){return this.acn(null)},
gA(d){return this.a}}
A.RO.prototype={
F(d){var x=this.b
return x===0?0:D.i.fT(this.a,x)},
rE(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.RO&&this.a===e.a&&this.b===e.b},
gu(d){return C.aB(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mP)","y(rv,y,y)","y([y])","~(Dv,x<y>)","~(y,y,y,y,y,dM)","~(i,qW)","~(y)","x<y>(x<y>{level:y?,windowBits:y})","~(y,kG)","Dv(y)"])
A.b5l.prototype={
$2(d,e){var x=A.cJc(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b5m.prototype={
$2(d,e){var x=e.ea(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b5n.prototype={
$2(d,e){var x=A.cJc(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aTC.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hK(x.ch.ms(d),x.ch.mq(d),x.ch.mp(d),x.ch.nD(d))}else w.hK(d,e,f,g)
w.v();++u.a}},
$S:982}
A.b09.prototype={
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
$S:983}
A.b6O.prototype={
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
A.bgv.prototype={
$1(d){return d!==""},
$S:7}
A.bsj.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:116}
A.b63.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:984}
A.b62.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:985};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.azY.prototype,"gbhw",0,1,null,["$3$level$windowBits","$1"],["apc","r2"],7,0,0)
x(A.kG.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.zO.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IC.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.wZ.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Iy.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.D8.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IB.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Iz.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IA.prototype,"gvR",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
var s
w(s=A.anJ.prototype,"gaOq","aOr",3)
w(s,"gaOt","aOu",3)
w(s,"gaOv","aOw",3)
w(s,"gaOk","aOl",3)
w(s,"gaOm","aOn",3)
v(A,"dpm","daW",0)
v(A,"dpf","daO",0)
v(A,"dpd","daM",0)
v(A,"dpk","daU",0)
v(A,"dpl","daV",0)
v(A,"dpj","daT",0)
v(A,"dpi","daS",0)
v(A,"dph","daR",0)
v(A,"dpo","daY",0)
v(A,"dpn","daX",0)
v(A,"dpg","daP",0)
v(A,"dpe","daN",0)
v(A,"dpz","db8",0)
v(A,"dpx","db6",0)
v(A,"dpp","daZ",0)
v(A,"dpr","db0",0)
v(A,"dpq","db_",0)
v(A,"dps","db1",0)
v(A,"dpA","db9",0)
v(A,"dpy","db7",0)
v(A,"dpt","db2",0)
v(A,"dpu","db3",0)
v(A,"dpv","db4",0)
v(A,"dpw","db5",0)
u(A.a5Y.prototype,"gb3t","b3u",6)
u(A.anA.prototype,"gbi_","bi0",6)
t(A,"cE_",3,null,["$3"],["dba"],1,0)
t(A,"dpB",3,null,["$3"],["dbb"],1,0)
t(A,"dpG",3,null,["$3"],["dbg"],1,0)
t(A,"dpH",3,null,["$3"],["dbh"],1,0)
t(A,"dpI",3,null,["$3"],["dbi"],1,0)
t(A,"dpJ",3,null,["$3"],["dbj"],1,0)
t(A,"dpK",3,null,["$3"],["dbk"],1,0)
t(A,"dpL",3,null,["$3"],["dbl"],1,0)
t(A,"dpM",3,null,["$3"],["dbm"],1,0)
t(A,"dpN",3,null,["$3"],["dbn"],1,0)
t(A,"dpC",3,null,["$3"],["dbc"],1,0)
t(A,"dpD",3,null,["$3"],["dbd"],1,0)
t(A,"dpE",3,null,["$3"],["dbe"],1,0)
t(A,"dpF",3,null,["$3"],["dbf"],1,0)
t(A,"dpT",6,null,["$6"],["dbI"],4,0)
t(A,"dpU",6,null,["$6"],["dbJ"],4,0)
t(A,"dpS",6,null,["$6"],["dbH"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.v,[A.b56,A.bu0,A.bu1,A.aXM,A.tJ,A.bRu,A.ci2,A.b6d,A.bu_,A.azY,A.b6k,A.beb,A.iD,A.uw,A.aDL,A.akM,A.qW,A.kG,A.aTD,A.Gt,A.aXy,A.aXu,A.akT,A.b07,A.akU,A.akV,A.akW,A.Zo,A.aI4,A.a_a,A.a_b,A.am6,A.b5h,A.an4,A.ahr,A.Ih,A.b6K,A.Dv,A.b6M,A.Ux,A.anI,A.b6Q,A.b6R,A.anJ,A.a2l,A.bgt,A.xG,A.RE,A.bhe,A.RD,A.bhg,A.asJ,A.asM,A.a2C,A.a2B,A.RF,A.asQ,A.tg,A.awK,A.bqO,A.awN,A.bqQ,A.awO,A.bqR,A.b8w,A.bs6,A.a5X,A.bs7,A.bsc,A.bsg,A.bsi,A.a5W,A.bsh,A.bs8,A.M6,A.axq,A.axs,A.axr,A.axt,A.a5Y,A.axo,A.bsd,A.axp,A.bt0,A.a66,A.amO,A.a_h,A.axL,A.a_x,A.bf1,A.bg6,A.a_H,A.mP,A.ark,A.RO])
w(A.cnj,A.bu0)
w(A.cnk,A.bu1)
x(C.hM,[A.U1,A.ags,A.aUT,A.nq,A.aga,A.nt,A.mG,A.Po,A.HE,A.ul,A.PP,A.Ru,A.a2j,A.E1,A.E2,A.v1,A.oV,A.LT,A.le,A.tx,A.M7,A.Tv,A.b5f,A.alX,A.anD,A.b1R])
w(A.b6j,A.b6k)
w(A.arl,A.beb)
x(C.C,[A.Ok,A.Ol,A.Om,A.On,A.Oo,A.Op,A.Or,A.Os,A.Ot,A.Ou,A.Ov,A.zc,A.nu,A.mL,A.Ka,A.Kb,A.Kc,A.Kd,A.Ke,A.Kf,A.Kg,A.Kh,A.Ki,A.Kj,A.Kk,A.Kl,A.fk])
x(A.zc,[A.ahl,A.GQ])
w(A.Pk,A.uw)
x(C.fS,[A.b5l,A.b5m,A.b5n,A.bsj])
x(A.kG,[A.zO,A.Ix,A.IC,A.wZ,A.Iy,A.D8,A.IB,A.Iz,A.IA,A.PS,A.PR,A.PT])
x(A.aXy,[A.Xk,A.b08,A.b3z,A.an3,A.Qr,A.a2k,A.bgu,A.bhf,A.bhl,A.bqC,A.bqP,A.axK])
x(C.dX,[A.aTC,A.b09,A.b6O,A.bgv,A.b63,A.b62])
w(A.aXW,A.Xk)
w(A.b6m,A.b07)
x(A.b6m,[A.anv,A.b6n,A.b6o,A.b6p,A.anx])
w(A.anw,A.Zo)
w(A.any,A.a_b)
w(A.b5g,A.Gt)
x(A.Ih,[A.Ii,A.a_v])
w(A.anz,A.a2l)
w(A.b6q,A.bgt)
w(A.Kr,A.aXu)
x(A.xG,[A.asH,A.asI,A.asK,A.asL,A.asO,A.asP])
x(A.RE,[A.a2A,A.asN])
x(A.a2C,[A.v2,A.lN])
w(A.anA,A.a5Y)
w(A.anB,A.a66)
w(A.anC,A.axL)
x(A.mL,[A.PY,A.PZ,A.a_D,A.a_E,A.a_F,A.a_G,A.Q_,A.Q0,A.Q1,A.Q2,A.Q3,A.Q4])
x(A.bf1,[A.arz,A.arA,A.arB,A.arC,A.arD,A.arE,A.arG,A.a1Q,A.uT])})()
C.e5(b.typeUniverse,JSON.parse('{"Ok":{"el":[],"C":["bA"],"C.E":"bA"},"Ol":{"el":[],"C":["bA"],"C.E":"bA"},"Om":{"el":[],"C":["bA"],"C.E":"bA"},"On":{"el":[],"C":["bA"],"C.E":"bA"},"Oo":{"el":[],"C":["bA"],"C.E":"bA"},"Op":{"el":[],"C":["bA"],"C.E":"bA"},"Or":{"el":[],"C":["bA"],"C.E":"bA"},"Os":{"el":[],"C":["bA"],"C.E":"bA"},"Ot":{"el":[],"C":["bA"],"C.E":"bA"},"Ou":{"el":[],"C":["bA"],"C.E":"bA"},"Ov":{"el":[],"C":["bA"],"C.E":"bA"},"zc":{"el":[],"C":["bA"],"C.E":"bA"},"ahl":{"el":[],"C":["bA"],"C.E":"bA"},"GQ":{"el":[],"C":["bA"],"C.E":"bA"},"zO":{"kG":[]},"Ix":{"kG":[]},"IC":{"kG":[]},"wZ":{"kG":[]},"Iy":{"kG":[]},"D8":{"kG":[]},"IB":{"kG":[]},"Iz":{"kG":[]},"IA":{"kG":[]},"PS":{"kG":[]},"PR":{"kG":[]},"PT":{"kG":[]},"anw":{"Zo":[]},"any":{"a_b":[]},"Ii":{"Ih":[]},"a_v":{"Ih":[]},"anz":{"a2l":[]},"asH":{"xG":[]},"asI":{"xG":[]},"asK":{"xG":[]},"asL":{"xG":[]},"asO":{"xG":[]},"asP":{"xG":[]},"a2A":{"RE":[]},"asN":{"RE":[]},"v2":{"a2C":["v2"]},"lN":{"a2C":["lN"]},"anB":{"a66":[]},"nu":{"C":["eh"],"C.E":"eh"},"mL":{"C":["eh"]},"PY":{"mL":[],"C":["eh"],"C.E":"eh"},"PZ":{"mL":[],"C":["eh"],"C.E":"eh"},"a_D":{"mL":[],"C":["eh"],"C.E":"eh"},"a_E":{"mL":[],"C":["eh"],"C.E":"eh"},"a_F":{"mL":[],"C":["eh"],"C.E":"eh"},"a_G":{"mL":[],"C":["eh"],"C.E":"eh"},"Q_":{"mL":[],"C":["eh"],"C.E":"eh"},"Q0":{"mL":[],"C":["eh"],"C.E":"eh"},"Q1":{"mL":[],"C":["eh"],"C.E":"eh"},"Q2":{"mL":[],"C":["eh"],"C.E":"eh"},"Q3":{"mL":[],"C":["eh"],"C.E":"eh"},"Q4":{"mL":[],"C":["eh"],"C.E":"eh"},"Ka":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kb":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kc":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kd":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ke":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kf":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kg":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kh":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ki":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kj":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kk":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kl":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"fk":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"a_H":{"cU":[]},"eh":{"el":[],"C":["bA"]}}'))
var y=(function rtii(){var x=C.S
return{G:x("el"),n:x("akT"),W:x("akV"),f:x("a_h"),x:x("amO"),Y:x("an4"),P:x("qW"),r:x("kG"),I:x("mL"),k:x("a_S"),E:x("D<ahr>"),Q:x("D<akU>"),m:x("D<Zo>"),b:x("D<a_b>"),A:x("D<a_h>"),g:x("D<nu>"),M:x("D<x<x<x<y>>>>"),o:x("D<x<x<y>>>"),S:x("D<x<y>>"),d:x("D<a2l>"),X:x("D<RD>"),u:x("D<xG>"),l:x("D<asM>"),T:x("D<i>"),R:x("D<awO>"),a:x("D<dM>"),h:x("D<M6>"),F:x("D<axp>"),J:x("D<a66>"),_:x("D<aDL>"),H:x("D<Ux>"),t:x("D<y>"),v:x("D<Ih?>"),j:x("D<anI?>"),w:x("D<rv?>"),e:x("D<dM?>"),y:x("D<~(mP)>"),c:x("Dv"),q:x("x<a_S>"),z:x("x<a5W>"),K:x("x<M6>"),L:x("x<y>"),C:x("eh"),aG:x("RD"),a2:x("asJ"),cK:x("a2A"),O:x("RE"),ab:x("a2B"),aM:x("RF"),i:x("RO"),N:x("i"),aL:x("awN"),bk:x("rv"),D:x("dM"),V:x("a5W"),bQ:x("axq"),bl:x("axr"),bt:x("axt"),U:x("aH<i>"),bc:x("aI4"),p:x("y"),a7:x("anu?"),bT:x("x<Ih?>?"),ac:x("dM?"),ak:x("a5X?"),B:x("M6?"),Z:x("axs?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.vU=new A.aga(0,"direct")
B.vV=new A.aga(1,"alpha")
B.E5=new A.mG(0,"none")
B.vW=new A.mG(3,"bitfields")
B.vX=new A.mG(6,"alphaBitfields")
B.lS=new A.ags(0,"littleEndian")
B.k8=new A.ags(1,"bigEndian")
B.iL=new A.bu_()
B.add=new A.azY()
B.adx=new A.cnj()
B.wi=new A.cnk()
B.EV=new A.aUT(4,"luminance")
B.akB=new A.HE(0,"red")
B.akC=new A.HE(1,"green")
B.akD=new A.HE(2,"blue")
B.akE=new A.HE(3,"alpha")
B.akF=new A.HE(4,"other")
B.GU=new A.Po(0,"uint")
B.xH=new A.Po(1,"half")
B.xI=new A.Po(2,"float")
B.GV=new A.ul(0,"none")
B.al4=new A.b1R(2,"both")
B.eP=new A.nq(0,"uint1")
B.fc=new A.nq(1,"uint2")
B.hW=new A.nq(10,"float32")
B.iZ=new A.nq(11,"float64")
B.fd=new A.nq(2,"uint4")
B.aJ=new A.nq(3,"uint8")
B.cR=new A.nq(4,"uint16")
B.hX=new A.nq(5,"uint32")
B.j_=new A.nq(6,"int8")
B.j0=new A.nq(7,"int16")
B.j1=new A.nq(8,"int32")
B.hg=new A.nq(9,"float16")
B.alc=new A.alX(1,"page")
B.bR=new A.alX(2,"sequence")
B.y2=new A.b5f(1,"deflate")
B.HC=new A.PP(2,"cur")
B.ay=new A.nt(0,"none")
B.In=new A.nt(1,"byte")
B.Io=new A.nt(10,"sRational")
B.Ip=new A.nt(11,"single")
B.Iq=new A.nt(12,"double")
B.cg=new A.nt(2,"ascii")
B.bY=new A.nt(3,"short")
B.dr=new A.nt(4,"long")
B.ez=new A.nt(5,"rational")
B.Ir=new A.nt(6,"sByte")
B.i1=new A.nt(7,"undefined")
B.Is=new A.nt(8,"sShort")
B.It=new A.nt(9,"sLong")
B.aoB=new A.anD(0,"nearest")
B.c7l=new A.anD(1,"linear")
B.yq=x([0,2,8],y.t)
B.aps=x([0,4,2,1],y.t)
B.alo=new A.PP(0,"invalid")
B.alp=new A.PP(1,"ico")
B.apv=x([B.alo,B.alp,B.HC],C.S("D<PP>"))
B.Mz=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFG=x([252,243,207,63],y.t)
B.bQ0=new A.Ru(0,"none")
B.a5m=new A.Ru(1,"background")
B.a5n=new A.Ru(2,"previous")
B.aH3=x([B.bQ0,B.a5m,B.a5n],C.S("D<Ru>"))
B.N5=x([292,260,226,226],y.t)
B.aIa=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aIc=x([2,3,7],y.t)
B.Nd=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aIg=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aNS=x([3,3,11],y.t)
B.zp=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.P8=x([B.zp,B.zp,B.zp],y.S)
B.b46=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.ba0=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.bac=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.beG=x([B.b46,B.ba0,B.bac],y.S)
B.beX=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aSo=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aO_=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bgx=x([B.beX,B.aSo,B.aO_],y.S)
B.b0N=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.beM=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bjl=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bdv=x([B.b0N,B.beM,B.bjl],y.S)
B.bdQ=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b44=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.be3=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aY9=x([B.bdQ,B.b44,B.be3],y.S)
B.baV=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bki=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bkh=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b87=x([B.baV,B.bki,B.bkh],y.S)
B.aVO=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bkx=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bd7=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.beF=x([B.aVO,B.bkx,B.bd7],y.S)
B.PB=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfD=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcv=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bl7=x([B.PB,B.bfD,B.bcv],y.S)
B.b7S=x([B.P8,B.beG,B.bgx,B.bdv,B.aY9,B.b87,B.beF,B.bl7],y.o)
B.bju=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b45=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bjt=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bbG=x([B.bju,B.b45,B.bjt],y.S)
B.bgA=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bhJ=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bck=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.biH=x([B.bgA,B.bhJ,B.bck],y.S)
B.bie=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bk4=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.beI=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bcE=x([B.bie,B.bk4,B.beI],y.S)
B.b90=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bi9=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aI9=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.biW=x([B.b90,B.bi9,B.aI9],y.S)
B.aTY=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.apx=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bij=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdM=x([B.aTY,B.apx,B.bij],y.S)
B.bhI=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bet=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b9Q=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.bai=x([B.bhI,B.bet,B.b9Q],y.S)
B.bl8=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7L=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bic=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aWc=x([B.bl8,B.b7L,B.bic],y.S)
B.apy=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aIj=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bhO=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aVY=x([B.apy,B.aIj,B.bhO],y.S)
B.bhe=x([B.bbG,B.biH,B.bcE,B.biW,B.bdM,B.bai,B.aWc,B.aVY],y.o)
B.b8l=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bfE=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bl_=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bfk=x([B.b8l,B.bfE,B.bl_],y.S)
B.bgT=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bcT=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bjk=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bhH=x([B.bgT,B.bcT,B.bjk],y.S)
B.baY=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bgj=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bcQ=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bgH=x([B.baY,B.bgj,B.bcQ],y.S)
B.ba8=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.be2=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.beT=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bid=x([B.ba8,B.be2,B.beT],y.S)
B.bbU=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7I=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b49=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aTZ=x([B.bbU,B.b7I,B.b49],y.S)
B.beL=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bfp=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bji=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNL=x([B.beL,B.bfp,B.bji],y.S)
B.biV=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bes=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bkq=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.beJ=x([B.biV,B.bes,B.bkq],y.S)
B.b0G=x([B.bfk,B.bhH,B.bgH,B.bid,B.aTZ,B.aNL,B.beJ,B.P8],y.o)
B.beu=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b43=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aU0=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bhq=x([B.beu,B.b43,B.aU0],y.S)
B.bd6=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aW9=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bdW=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bhg=x([B.bd6,B.aW9,B.bdW],y.S)
B.bdh=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b84=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b9P=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bhf=x([B.bdh,B.b84,B.b9P],y.S)
B.b9L=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bkm=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.blk=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bjN=x([B.b9L,B.bkm,B.blk],y.S)
B.bln=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bi5=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bjb=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bi6=x([B.bln,B.bi5,B.bjb],y.S)
B.bce=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.ben=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b9Y=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b7v=x([B.bce,B.ben,B.b9Y],y.S)
B.bca=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bdj=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bfc=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.ban=x([B.bca,B.bdj,B.bfc],y.S)
B.bkH=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.apu=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfu=x([B.PB,B.bkH,B.apu],y.S)
B.aBG=x([B.bhq,B.bhg,B.bhf,B.bjN,B.bi6,B.b7v,B.ban,B.bfu],y.o)
B.aU_=x([B.b7S,B.bhe,B.b0G,B.aBG],y.M)
B.aUz=x([511,1023,2047,4095],y.t)
B.aWJ=x([63,207,243,252],y.t)
B.b4c=x([8,8,4,2],y.t)
B.aB9=x([173,148,140],y.t)
B.aBd=x([176,155,140,135],y.t)
B.azX=x([180,157,141,134,130],y.t)
B.aIh=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b4g=x([B.aB9,B.aBd,B.azX,B.aIh],y.S)
B.b6w=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b7A=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b7Y=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Pn=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b8G=x([280,256,256,256,40],y.t)
B.PF=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.zb=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b92=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.zd=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.PR=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b9v=x([B.GU,B.xH,B.xI],C.S("D<Po>"))
B.rB=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.bay=x([254,253,251,247,239,223,191,127],y.t)
B.rG=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Qf=x([A.dpt(),A.dpl(),A.dpA(),A.dpy(),A.dpv(),A.dpu(),A.dpw()],y.y)
B.Qg=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Qn=x([B.ay,B.In,B.cg,B.bY,B.dr,B.ez,B.Ir,B.i1,B.Is,B.It,B.Io,B.Ip,B.Iq],C.S("D<nt>"))
B.Cr=new A.le(0,"whiteIsZero")
B.c_J=new A.le(1,"blackIsZero")
B.c_Q=new A.le(2,"rgb")
B.Ct=new A.le(3,"palette")
B.c_R=new A.le(4,"transparencyMask")
B.a7t=new A.le(5,"cmyk")
B.c_S=new A.le(6,"yCbCr")
B.c_T=new A.le(7,"reserved7")
B.c_U=new A.le(8,"cieLab")
B.c_V=new A.le(9,"iccLab")
B.c_K=new A.le(10,"ituLab")
B.c_L=new A.le(11,"logL")
B.c_M=new A.le(12,"logLuv")
B.c_N=new A.le(13,"colorFilterArray")
B.c_O=new A.le(14,"linearRaw")
B.c_P=new A.le(15,"depth")
B.Cs=new A.le(16,"unknown")
B.bb2=x([B.Cr,B.c_J,B.c_Q,B.Ct,B.c_R,B.a7t,B.c_S,B.c_T,B.c_U,B.c_V,B.c_K,B.c_L,B.c_M,B.c_N,B.c_O,B.c_P,B.Cs],C.S("D<le>"))
B.a5k=new A.a2j(0,"source")
B.a5l=new A.a2j(1,"over")
B.bc1=x([B.a5k,B.a5l],C.S("D<a2j>"))
B.c_B=new A.LT(0,"invalid")
B.a7r=new A.LT(1,"uint")
B.bV=new A.LT(2,"int")
B.o8=new A.LT(3,"float")
B.bc6=x([B.c_B,B.a7r,B.bV,B.o8],C.S("D<LT>"))
B.bcd=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.QT=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bcP=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.akG=new A.ul(1,"rle")
B.akH=new A.ul(2,"zips")
B.akI=new A.ul(3,"zip")
B.akJ=new A.ul(4,"piz")
B.akK=new A.ul(5,"pxr24")
B.akL=new A.ul(6,"b44")
B.akM=new A.ul(7,"b44a")
B.bcU=x([B.GV,B.akG,B.akH,B.akI,B.akJ,B.akK,B.akL,B.akM],C.S("D<ul>"))
B.bf6=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBH=x([152,179,64,126,170,118,46,70,95],y.t)
B.bcO=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTM=x([56,58,10,171,218,189,17,13,152],y.t)
B.bdR=x([114,26,17,163,44,195,21,10,173],y.t)
B.bel=x([121,24,80,195,26,62,44,64,85],y.t)
B.bdK=x([144,71,10,38,171,213,144,34,26],y.t)
B.bio=x([170,46,55,19,136,160,33,206,71],y.t)
B.b96=x([63,20,8,114,114,208,12,9,226],y.t)
B.baW=x([81,40,11,96,182,84,29,16,36],y.t)
B.apz=x([B.bf6,B.aBH,B.bcO,B.aTM,B.bdR,B.bel,B.bdK,B.bio,B.b96,B.baW],y.S)
B.b7H=x([134,183,89,137,98,101,106,165,148],y.t)
B.bhU=x([72,187,100,130,157,111,32,75,80],y.t)
B.beD=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNK=x([41,53,9,178,241,141,26,8,107],y.t)
B.baz=x([74,43,26,146,73,166,49,23,157],y.t)
B.b9s=x([65,38,105,160,51,52,31,115,128],y.t)
B.b9E=x([104,79,12,27,217,255,87,17,7],y.t)
B.bcL=x([87,68,71,44,114,51,15,186,23],y.t)
B.bhm=x([47,41,14,110,182,183,21,17,194],y.t)
B.bfC=x([66,45,25,102,197,189,23,18,22],y.t)
B.bjc=x([B.b7H,B.bhU,B.beD,B.aNK,B.baz,B.b9s,B.b9E,B.bcL,B.bhm,B.bfC],y.S)
B.bf1=x([88,88,147,150,42,46,45,196,205],y.t)
B.bdY=x([43,97,183,117,85,38,35,179,61],y.t)
B.b9V=x([39,53,200,87,26,21,43,232,171],y.t)
B.bcq=x([56,34,51,104,114,102,29,93,77],y.t)
B.bdB=x([39,28,85,171,58,165,90,98,64],y.t)
B.b9i=x([34,22,116,206,23,34,43,166,73],y.t)
B.apB=x([107,54,32,26,51,1,81,43,31],y.t)
B.biv=x([68,25,106,22,64,171,36,225,114],y.t)
B.b7G=x([34,19,21,102,132,188,16,76,124],y.t)
B.bjz=x([62,18,78,95,85,57,50,48,51],y.t)
B.b8g=x([B.bf1,B.bdY,B.b9V,B.bcq,B.bdB,B.b9i,B.apB,B.biv,B.b7G,B.bjz],y.S)
B.bdt=x([193,101,35,159,215,111,89,46,111],y.t)
B.b0D=x([60,148,31,172,219,228,21,18,111],y.t)
B.aTW=x([112,113,77,85,179,255,38,120,114],y.t)
B.bjv=x([40,42,1,196,245,209,10,25,109],y.t)
B.bc2=x([88,43,29,140,166,213,37,43,154],y.t)
B.b9l=x([61,63,30,155,67,45,68,1,209],y.t)
B.bab=x([100,80,8,43,154,1,51,26,71],y.t)
B.aNP=x([142,78,78,16,255,128,34,197,171],y.t)
B.bd3=x([41,40,5,102,211,183,4,1,221],y.t)
B.b8B=x([51,50,17,168,209,192,23,25,82],y.t)
B.b89=x([B.bdt,B.b0D,B.aTW,B.bjv,B.bc2,B.b9l,B.bab,B.aNP,B.bd3,B.b8B],y.S)
B.b9M=x([138,31,36,171,27,166,38,44,229],y.t)
B.b85=x([67,87,58,169,82,115,26,59,179],y.t)
B.bgw=x([63,59,90,180,59,166,93,73,154],y.t)
B.bj4=x([40,40,21,116,143,209,34,39,175],y.t)
B.aNX=x([47,15,16,183,34,223,49,45,183],y.t)
B.b2m=x([46,17,33,183,6,98,15,32,183],y.t)
B.blo=x([57,46,22,24,128,1,54,17,37],y.t)
B.bah=x([65,32,73,115,28,128,23,128,205],y.t)
B.beC=x([40,3,9,115,51,192,18,6,223],y.t)
B.bau=x([87,37,9,115,59,77,64,21,47],y.t)
B.bd2=x([B.b9M,B.b85,B.bgw,B.bj4,B.aNX,B.b2m,B.blo,B.bah,B.beC,B.bau],y.S)
B.bkG=x([104,55,44,218,9,54,53,130,226],y.t)
B.aW7=x([64,90,70,205,40,41,23,26,57],y.t)
B.bgv=x([54,57,112,184,5,41,38,166,213],y.t)
B.b9k=x([30,34,26,133,152,116,10,32,134],y.t)
B.bfl=x([39,19,53,221,26,114,32,73,255],y.t)
B.b8x=x([31,9,65,234,2,15,1,118,73],y.t)
B.bd_=x([75,32,12,51,192,255,160,43,51],y.t)
B.b9q=x([88,31,35,67,102,85,55,186,85],y.t)
B.bba=x([56,21,23,111,59,205,45,37,192],y.t)
B.bbt=x([55,38,70,124,73,102,1,34,98],y.t)
B.bkV=x([B.bkG,B.aW7,B.bgv,B.b9k,B.bfl,B.b8x,B.bd_,B.b9q,B.bba,B.bbt],y.S)
B.bb8=x([125,98,42,88,104,85,117,175,82],y.t)
B.b9u=x([95,84,53,89,128,100,113,101,45],y.t)
B.be5=x([75,79,123,47,51,128,81,171,1],y.t)
B.aW_=x([57,17,5,71,102,57,53,41,49],y.t)
B.bgd=x([38,33,13,121,57,73,26,1,85],y.t)
B.bkl=x([41,10,67,138,77,110,90,47,114],y.t)
B.bcV=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7K=x([101,29,16,10,85,128,101,196,26],y.t)
B.ba6=x([57,18,10,102,102,213,34,20,43],y.t)
B.bbY=x([117,20,15,36,163,128,68,1,26],y.t)
B.bcI=x([B.bb8,B.b9u,B.be5,B.aW_,B.bgd,B.bkl,B.bcV,B.b7K,B.ba6,B.bbY],y.S)
B.bar=x([102,61,71,37,34,53,31,243,192],y.t)
B.bka=x([69,60,71,38,73,119,28,222,37],y.t)
B.baw=x([68,45,128,34,1,47,11,245,171],y.t)
B.ayq=x([62,17,19,70,146,85,55,62,70],y.t)
B.blg=x([37,43,37,154,100,163,85,160,1],y.t)
B.bjQ=x([63,9,92,136,28,64,32,201,85],y.t)
B.bhZ=x([75,15,9,9,64,255,184,119,16],y.t)
B.b82=x([86,6,28,5,64,255,25,248,1],y.t)
B.bfv=x([56,8,17,132,137,255,55,116,128],y.t)
B.aUV=x([58,15,20,82,135,57,26,121,40],y.t)
B.bdF=x([B.bar,B.bka,B.baw,B.ayq,B.blg,B.bjQ,B.bhZ,B.b82,B.bfv,B.aUV],y.S)
B.bef=x([164,50,31,137,154,133,25,35,218],y.t)
B.b8_=x([51,103,44,131,131,123,31,6,158],y.t)
B.bjL=x([86,40,64,135,148,224,45,183,128],y.t)
B.bcN=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0K=x([45,16,21,91,64,222,7,1,197],y.t)
B.bj5=x([56,21,39,155,60,138,23,102,213],y.t)
B.bkQ=x([83,12,13,54,192,255,68,47,28],y.t)
B.beE=x([85,26,85,85,128,128,32,146,171],y.t)
B.bcw=x([18,11,7,63,144,171,4,4,246],y.t)
B.b8h=x([35,27,10,146,174,171,12,26,128],y.t)
B.bcf=x([B.bef,B.b8_,B.bjL,B.bcN,B.b0K,B.bj5,B.bkQ,B.beE,B.bcw,B.b8h],y.S)
B.bhb=x([190,80,35,99,180,80,126,54,45],y.t)
B.bin=x([85,126,47,87,176,51,41,20,32],y.t)
B.bgo=x([101,75,128,139,118,146,116,128,85],y.t)
B.bhQ=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVN=x([71,30,17,119,118,255,17,18,138],y.t)
B.bdE=x([101,38,60,138,55,70,43,26,142],y.t)
B.bcl=x([146,36,19,30,171,255,97,27,20],y.t)
B.beZ=x([138,45,61,62,219,1,81,188,64],y.t)
B.bjw=x([32,41,20,117,151,142,20,21,163],y.t)
B.biq=x([112,19,12,61,195,128,48,4,24],y.t)
B.bgG=x([B.bhb,B.bin,B.bgo,B.bhQ,B.aVN,B.bdE,B.bcl,B.beZ,B.bjw,B.biq],y.S)
B.bd1=x([B.apz,B.bjc,B.b8g,B.b89,B.bd2,B.bkV,B.bcI,B.bdF,B.bcf,B.bgG],y.o)
B.uS=new A.oV(0,"none")
B.iy=new A.oV(1,"palette")
B.a7q=new A.oV(2,"rgb")
B.c_s=new A.oV(3,"gray")
B.c_t=new A.oV(4,"reserved4")
B.c_u=new A.oV(5,"reserved5")
B.c_v=new A.oV(6,"reserved6")
B.c_w=new A.oV(7,"reserved7")
B.c_x=new A.oV(8,"reserved8")
B.iz=new A.oV(9,"paletteRle")
B.a7p=new A.oV(10,"rgbRle")
B.c_r=new A.oV(11,"grayRle")
B.bda=x([B.uS,B.iy,B.a7q,B.c_s,B.c_t,B.c_u,B.c_v,B.c_w,B.c_x,B.iz,B.a7p,B.c_r],C.S("D<oV>"))
B.be4=x([A.dpd(),A.dpk(),A.dpm(),A.dpf(),A.dpi(),A.dpo(),A.dph(),A.dpn(),A.dpe(),A.dpg()],y.y)
B.z3=x([8,0,8,0],y.t)
B.aW2=x([5,3,5,3],y.t)
B.aNU=x([3,5,3,5],y.t)
B.IW=x([0,8,0,8],y.t)
B.Of=x([4,4,4,4],y.t)
B.aTU=x([4,4,0,0],y.t)
B.RP=x([B.z3,B.aW2,B.aNU,B.IW,B.z3,B.Of,B.aTU,B.IW],y.S)
B.S0=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rS=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.S3=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.S7=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rT=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Sf=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.SQ=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bQ1=new A.E1(0,"none")
B.bQ2=new A.E1(1,"sub")
B.bQ3=new A.E1(2,"up")
B.bQ4=new A.E1(3,"average")
B.bQ5=new A.E1(4,"paeth")
B.SU=x([B.bQ1,B.bQ2,B.bQ3,B.bQ4,B.bQ5],C.S("D<E1>"))
B.hl=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mY=x([0,1,3,7,15,31,63,127,255],y.t)
B.zq=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eS=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kY=x([B.eS,B.eS,B.eS],y.S)
B.bcp=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bkw=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b7o=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bcY=x([B.bcp,B.bkw,B.b7o],y.S)
B.bb_=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.bak=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.TL=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7X=x([B.bb_,B.bak,B.TL],y.S)
B.bjG=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bfn=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Tn=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bhV=x([B.bjG,B.bfn,B.Tn],y.S)
B.Qi=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b8V=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bek=x([B.Qi,B.b8V,B.eS],y.S)
B.yO=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.be9=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b9a=x([B.yO,B.be9,B.Tn],y.S)
B.aTH=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.baS=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.t1=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bc4=x([B.aTH,B.baS,B.t1],y.S)
B.ba4=x([B.kY,B.bcY,B.b7X,B.bhV,B.bek,B.b9a,B.bc4,B.kY],y.o)
B.aBE=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bci=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bgu=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bir=x([B.aBE,B.bci,B.bgu],y.S)
B.zz=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b7x=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0L=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bfi=x([B.zz,B.b7x,B.b0L],y.S)
B.bat=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bjy=x([B.Qi,B.bat,B.eS],y.S)
B.biB=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.be7=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdN=x([B.biB,B.be7,B.eS],y.S)
B.aYm=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNM=x([B.yO,B.aYm,B.eS],y.S)
B.TT=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0J=x([B.TT,B.TL,B.eS],y.S)
B.bfb=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Qu=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aYj=x([B.bfb,B.Qu,B.t1],y.S)
B.aTO=x([B.bir,B.bfi,B.bjy,B.bdN,B.aNM,B.b0J,B.aYj,B.kY],y.o)
B.bgI=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b8E=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bhY=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b97=x([B.bgI,B.b8E,B.bhY],y.S)
B.b8Z=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bf9=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bbC=x([B.yO,B.b8Z,B.bf9],y.S)
B.bh8=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8R=x([B.TT,B.bh8,B.eS],y.S)
B.bi8=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8W=x([B.zz,B.bi8,B.t1],y.S)
B.TU=x([B.eS,B.t1,B.eS],y.S)
B.aTL=x([B.b97,B.bbC,B.b8R,B.b8W,B.TU,B.kY,B.kY,B.kY],y.o)
B.baR=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9t=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b8z=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bbL=x([B.baR,B.b9t,B.b8z],y.S)
B.aQw=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.biU=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b99=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.biT=x([B.aQw,B.biU,B.b99],y.S)
B.bl9=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b8t=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aYi=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bex=x([B.bl9,B.b8t,B.aYi],y.S)
B.bkK=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdu=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdC=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b62=x([B.bkK,B.bdu,B.bdC],y.S)
B.b7j=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.bb7=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bhw=x([B.b7j,B.bb7,B.zz],y.S)
B.aYb=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bkC=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b9H=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.ayp=x([B.aYb,B.bkC,B.b9H],y.S)
B.blh=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b8U=x([B.blh,B.Qu,B.eS],y.S)
B.aYh=x([B.bbL,B.biT,B.bex,B.b62,B.bhw,B.ayp,B.b8U,B.TU],y.o)
B.bif=x([B.ba4,B.aTO,B.aTL,B.aYh],y.M)
B.aa8=new A.mG(1,"rle8")
B.aad=new A.mG(2,"rle4")
B.aae=new A.mG(4,"jpeg")
B.aaf=new A.mG(5,"png")
B.aag=new A.mG(7,"reserved7")
B.aah=new A.mG(8,"reserved8")
B.aai=new A.mG(9,"reserved9")
B.aa9=new A.mG(10,"reserved10")
B.aaa=new A.mG(11,"cmyk")
B.aab=new A.mG(12,"cmykRle8")
B.aac=new A.mG(13,"cmykRle4")
B.To=x([B.E5,B.aa8,B.aad,B.vW,B.aae,B.aaf,B.vX,B.aag,B.aah,B.aai,B.aa9,B.aaa,B.aab,B.aac],C.S("D<mG>"))
B.zt=x([0,128,192,224,240,248,252,254,255],y.t)
B.TE=x([137,80,78,71,13,10,26,10],y.t)
B.zu=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.biN=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.biZ=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a87=new A.M7(0,"predictor")
B.c1K=new A.M7(1,"crossColor")
B.c1L=new A.M7(2,"subtractGreen")
B.a88=new A.M7(3,"colorIndexing")
B.bjq=x([B.a87,B.c1K,B.c1L,B.a88],C.S("D<M7>"))
B.eT=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bk5=x([A.dpp(),A.dpj(),A.dpz(),A.dpx(),A.dpr(),A.dpq(),A.dps()],y.y)
B.U4=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bkg=x([null,A.dpT(),A.dpU(),A.dpS()],C.S("D<~(y,y,y,y,y,dM)?>"))
B.Ud=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.tg=x([0,36,72,109,145,182,218,255],y.t)
B.fM=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bky=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jk=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bQh=new A.v1(0,"bitmap")
B.a5x=new A.v1(1,"grayscale")
B.bQi=new A.v1(2,"indexed")
B.a5y=new A.v1(3,"rgb")
B.a5z=new A.v1(4,"cmyk")
B.bQj=new A.v1(5,"multiChannel")
B.bQk=new A.v1(6,"duoTone")
B.a5A=new A.v1(7,"lab")
B.bkB=x([B.bQh,B.a5x,B.bQi,B.a5y,B.a5z,B.bQj,B.bQk,B.a5A],C.S("D<v1>"))
B.bkX=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.tk=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aId=x([2,6,2,6],y.t)
B.aYe=x([6,2,6,2],y.t)
B.aIb=x([2,2,6,6],y.t)
B.aBC=x([1,3,3,9],y.t)
B.aTR=x([4,0,12,0],y.t)
B.aNR=x([3,1,9,3],y.t)
B.b4b=x([8,8,0,0],y.t)
B.aTS=x([4,12,0,0],y.t)
B.aB5=x([16,0,0,0],y.t)
B.axT=x([12,4,0,0],y.t)
B.aYf=x([6,6,2,2],y.t)
B.aNV=x([3,9,1,3],y.t)
B.axS=x([12,0,4,0],y.t)
B.b7m=x([9,3,3,1],y.t)
B.dJ=x([B.Of,B.aId,B.z3,B.aYe,B.aIb,B.aBC,B.aTR,B.aNR,B.b4b,B.aTS,B.aB5,B.axT,B.aYf,B.aNV,B.axS,B.b7m],y.S)
B.kZ=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bFR={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Zx=new C.q(B.bFR,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.S("q<i,y>"))
B.zU=new C.ak([34665,"exif",40965,"interop",34853,"gps"],C.S("ak<y,i>"))
B.a0x=new C.ak([B.eP,1,B.fc,3,B.fd,15,B.aJ,255,B.cR,65535,B.hX,4294967295,B.j_,127,B.j0,32767,B.j1,2147483647,B.hg,1,B.hW,1,B.iZ,1],C.S("ak<nq,y>"))
B.nH=new A.E2(0,"invalid")
B.a5o=new A.E2(1,"pbm")
B.a5p=new A.E2(2,"pgm2")
B.AX=new A.E2(3,"pgm5")
B.a5q=new A.E2(4,"ppm3")
B.AY=new A.E2(5,"ppm6")
B.Cq=new A.tx(0,"bilevel")
B.c_C=new A.tx(1,"gray4bit")
B.c_D=new A.tx(2,"gray")
B.c_E=new A.tx(3,"grayAlpha")
B.c_F=new A.tx(4,"palette")
B.a7s=new A.tx(5,"rgb")
B.c_G=new A.tx(6,"rgba")
B.c_H=new A.tx(7,"yCbCrSub")
B.uV=new A.tx(8,"generic")
B.c_I=new A.tx(9,"invalid")
B.oc=new A.Tv(0,"undefined")
B.D1=new A.Tv(1,"lossy")
B.v4=new A.Tv(2,"lossless")
B.c2q=new A.Tv(3,"animated")
B.vk=new A.U1(0,"none")
B.c4Y=new A.U1(1,"partial")
B.c4Z=new A.U1(2,"full")
B.oh=new A.U1(3,"finish")})();(function staticFields(){$.wz=C.cJ()
$.cCa=null
$.cNL=!1
$.cNM=C.b([A.cE_(),A.dpB(),A.dpG(),A.dpH(),A.dpI(),A.dpJ(),A.dpK(),A.dpL(),A.dpM(),A.dpN(),A.dpC(),A.dpD(),A.dpE(),A.dpF(),A.cE_(),A.cE_()],C.S("D<y(rv,y,y)>"))
$.iq=null
$.cIw=C.cJ()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dvi","cWn",()=>A.cBS(B.rG,B.Mz,257,286,15))
x($,"dvh","cWm",()=>A.cBS(B.Qg,B.rB,0,30,15))
x($,"dvg","cWl",()=>A.cBS(null,B.aIg,0,19,7))
x($,"drK","cUo",()=>A.amN(B.bky))
x($,"drJ","cUn",()=>A.amN(B.b7A))
x($,"dz3","cwZ",()=>{var v=null,u="ISOSpeed"
return C.H([11,A.b7("ProcessingSoftware",B.cg,v),254,A.b7("SubfileType",B.dr,1),255,A.b7("OldSubfileType",B.dr,1),256,A.b7("ImageWidth",B.dr,1),257,A.b7("ImageLength",B.dr,1),258,A.b7("BitsPerSample",B.bY,1),259,A.b7("Compression",B.bY,1),262,A.b7("PhotometricInterpretation",B.bY,1),263,A.b7("Thresholding",B.bY,1),264,A.b7("CellWidth",B.bY,1),265,A.b7("CellLength",B.bY,1),266,A.b7("FillOrder",B.bY,1),269,A.b7("DocumentName",B.cg,v),270,A.b7("ImageDescription",B.cg,v),271,A.b7("Make",B.cg,v),272,A.b7("Model",B.cg,v),273,A.b7("StripOffsets",B.dr,v),274,A.b7("Orientation",B.bY,1),277,A.b7("SamplesPerPixel",B.bY,1),278,A.b7("RowsPerStrip",B.dr,1),279,A.b7("StripByteCounts",B.dr,1),280,A.b7("MinSampleValue",B.bY,1),281,A.b7("MaxSampleValue",B.bY,1),282,A.b7("XResolution",B.ez,1),283,A.b7("YResolution",B.ez,1),284,A.b7("PlanarConfiguration",B.bY,1),285,A.b7("PageName",B.cg,v),286,A.b7("XPosition",B.ez,1),287,A.b7("YPosition",B.ez,1),290,A.b7("GrayResponseUnit",B.bY,1),291,A.b7("GrayResponseCurve",B.ay,v),292,A.b7("T4Options",B.ay,v),293,A.b7("T6Options",B.ay,v),296,A.b7("ResolutionUnit",B.bY,1),297,A.b7("PageNumber",B.bY,2),300,A.b7("ColorResponseUnit",B.ay,v),301,A.b7("TransferFunction",B.bY,768),305,A.b7("Software",B.cg,v),306,A.b7("DateTime",B.cg,v),315,A.b7("Artist",B.cg,v),316,A.b7("HostComputer",B.cg,v),317,A.b7("Predictor",B.bY,1),318,A.b7("WhitePoint",B.ez,2),319,A.b7("PrimaryChromaticities",B.ez,6),320,A.b7("ColorMap",B.bY,v),321,A.b7("HalftoneHints",B.bY,2),322,A.b7("TileWidth",B.dr,1),323,A.b7("TileLength",B.dr,1),324,A.b7("TileOffsets",B.dr,v),325,A.b7("TileByteCounts",B.ay,v),326,A.b7("BadFaxLines",B.ay,v),327,A.b7("CleanFaxData",B.ay,v),328,A.b7("ConsecutiveBadFaxLines",B.ay,v),332,A.b7("InkSet",B.ay,v),333,A.b7("InkNames",B.ay,v),334,A.b7("NumberofInks",B.ay,v),336,A.b7("DotRange",B.ay,v),337,A.b7("TargetPrinter",B.cg,v),338,A.b7("ExtraSamples",B.ay,v),339,A.b7("SampleFormat",B.bY,1),340,A.b7("SMinSampleValue",B.ay,v),341,A.b7("SMaxSampleValue",B.ay,v),342,A.b7("TransferRange",B.ay,v),343,A.b7("ClipPath",B.ay,v),512,A.b7("JPEGProc",B.ay,v),513,A.b7("JPEGInterchangeFormat",B.ay,v),514,A.b7("JPEGInterchangeFormatLength",B.ay,v),529,A.b7("YCbCrCoefficients",B.ez,3),530,A.b7("YCbCrSubSampling",B.bY,1),531,A.b7("YCbCrPositioning",B.bY,1),532,A.b7("ReferenceBlackWhite",B.ez,6),700,A.b7("ApplicationNotes",B.bY,1),18246,A.b7("Rating",B.bY,1),33421,A.b7("CFARepeatPatternDim",B.ay,v),33422,A.b7("CFAPattern",B.ay,v),33423,A.b7("BatteryLevel",B.ay,v),33432,A.b7("Copyright",B.cg,v),33434,A.b7("ExposureTime",B.ez,1),33437,A.b7("FNumber",B.ez,v),33723,A.b7("IPTC-NAA",B.dr,1),34665,A.b7("ExifOffset",B.ay,v),34675,A.b7("InterColorProfile",B.ay,v),34850,A.b7("ExposureProgram",B.bY,1),34852,A.b7("SpectralSensitivity",B.cg,v),34853,A.b7("GPSOffset",B.ay,v),34855,A.b7(u,B.dr,1),34856,A.b7("OECF",B.ay,v),34864,A.b7("SensitivityType",B.bY,1),34866,A.b7("RecommendedExposureIndex",B.dr,1),34867,A.b7(u,B.dr,1),36864,A.b7("ExifVersion",B.i1,v),36867,A.b7("DateTimeOriginal",B.cg,v),36868,A.b7("DateTimeDigitized",B.cg,v),36880,A.b7("OffsetTime",B.cg,v),36881,A.b7("OffsetTimeOriginal",B.cg,v),36882,A.b7("OffsetTimeDigitized",B.cg,v),37121,A.b7("ComponentsConfiguration",B.i1,v),37122,A.b7("CompressedBitsPerPixel",B.ay,v),37377,A.b7("ShutterSpeedValue",B.ay,v),37378,A.b7("ApertureValue",B.ay,v),37379,A.b7("BrightnessValue",B.ay,v),37380,A.b7("ExposureBiasValue",B.ay,v),37381,A.b7("MaxApertureValue",B.ay,v),37382,A.b7("SubjectDistance",B.ay,v),37383,A.b7("MeteringMode",B.ay,v),37384,A.b7("LightSource",B.ay,v),37385,A.b7("Flash",B.ay,v),37386,A.b7("FocalLength",B.ay,v),37396,A.b7("SubjectArea",B.ay,v),37500,A.b7("MakerNote",B.i1,v),37510,A.b7("UserComment",B.i1,v),37520,A.b7("SubSecTime",B.ay,v),37521,A.b7("SubSecTimeOriginal",B.ay,v),37522,A.b7("SubSecTimeDigitized",B.ay,v),40091,A.b7("XPTitle",B.ay,v),40092,A.b7("XPComment",B.ay,v),40093,A.b7("XPAuthor",B.ay,v),40094,A.b7("XPKeywords",B.ay,v),40095,A.b7("XPSubject",B.ay,v),40960,A.b7("FlashPixVersion",B.ay,v),40961,A.b7("ColorSpace",B.bY,1),40962,A.b7("ExifImageWidth",B.bY,1),40963,A.b7("ExifImageLength",B.bY,1),40964,A.b7("RelatedSoundFile",B.ay,v),40965,A.b7("InteroperabilityOffset",B.ay,v),41483,A.b7("FlashEnergy",B.ay,v),41484,A.b7("SpatialFrequencyResponse",B.ay,v),41486,A.b7("FocalPlaneXResolution",B.ay,v),41487,A.b7("FocalPlaneYResolution",B.ay,v),41488,A.b7("FocalPlaneResolutionUnit",B.ay,v),41492,A.b7("SubjectLocation",B.ay,v),41493,A.b7("ExposureIndex",B.ay,v),41495,A.b7("SensingMethod",B.ay,v),41728,A.b7("FileSource",B.ay,v),41729,A.b7("SceneType",B.ay,v),41730,A.b7("CVAPattern",B.ay,v),41985,A.b7("CustomRendered",B.ay,v),41986,A.b7("ExposureMode",B.ay,v),41987,A.b7("WhiteBalance",B.ay,v),41988,A.b7("DigitalZoomRatio",B.ay,v),41989,A.b7("FocalLengthIn35mmFilm",B.ay,v),41990,A.b7("SceneCaptureType",B.ay,v),41991,A.b7("GainControl",B.ay,v),41992,A.b7("Contrast",B.ay,v),41993,A.b7("Saturation",B.ay,v),41994,A.b7("Sharpness",B.ay,v),41995,A.b7("DeviceSettingDescription",B.ay,v),41996,A.b7("SubjectDistanceRange",B.ay,v),42016,A.b7("ImageUniqueID",B.ay,v),42032,A.b7("CameraOwnerName",B.cg,v),42033,A.b7("BodySerialNumber",B.cg,v),42034,A.b7("LensSpecification",B.ay,v),42035,A.b7("LensMake",B.cg,v),42036,A.b7("LensModel",B.cg,v),42037,A.b7("LensSerialNumber",B.cg,v),42240,A.b7("Gamma",B.ez,1),50341,A.b7("PrintIM",B.ay,v),59932,A.b7("Padding",B.ay,v),59933,A.b7("OffsetSchema",B.ay,v),65e3,A.b7("OwnerName",B.cg,v),65001,A.b7("SerialNumber",B.cg,v)],y.p,C.S("akM"))})
w($,"dur","aRd",()=>C.JE(511))
w($,"dus","cwJ",()=>C.JE(511))
w($,"duu","cwK",()=>A.cKH(2041))
w($,"duv","cwL",()=>A.cKH(225))
w($,"dut","qz",()=>C.JE(766))
x($,"dt2","cV6",()=>A.cJm(0,0,0))
x($,"dvM","pj",()=>C.JE(1))
x($,"dvN","qB",()=>A.d4h(D.T.gal($.pj()),0,null))
x($,"dvF","pi",()=>A.d66(1))
x($,"dvG","qA",()=>J.cYV(D.dx.gal($.pi()),0,null))
x($,"dvH","ik",()=>C.d69(1))
x($,"dvJ","m2",()=>J.cx9(D.cs.gal($.ik()),0,null))
x($,"dvI","G0",()=>A.d2S(D.cs.gal($.ik())))
x($,"dvC","aRg",()=>C.czG(1))
x($,"dvD","cwN",()=>A.cNt(D.de.gal($.aRg()),0))
x($,"dvA","cEE",()=>C.bdj(1))
x($,"dvB","cWD",()=>A.cNt(D.ho.gal($.cEE()),0))
x($,"dvK","cEF",()=>A.daC(1))
x($,"dvL","cWF",()=>{var v=$.cEF()
return A.d2T(v.gal(v))})})()};
(a=>{a["xdojxfX6REn3yW3oi6r9YdLdbi4="]=a.current})($__dart_deferred_initializers__);