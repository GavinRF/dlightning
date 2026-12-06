((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
ajv(d){var x=new A.b_j()
x.aEm(d)
return x},
b_j:function b_j(){this.a=$
this.b=0
this.c=2147483647},
bmt:function bmt(){},
ck8:function ck8(){},
bmu:function bmu(){},
ck9:function ck9(){},
cVE(d,e,f,g){var x=A.cwE(),w=A.cwE(),v=A.cwE(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aS0(d,f,x,w,v,u,t,s)
x.aKm(e,g)
x.aKl(B.nK)
return x},
cBZ(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cwE(){return new A.bLC()},
d5Q(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d5R(r,s)
v&2&&C.I(d)
d[t]=r}},
d5R(d,e){var x,w=0
do{x=A.pP(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.pP(w,1)},
cIL(d){return d<256?B.Nd[d]:B.Nd[256+A.pP(d,7)]},
cwV(d,e,f,g,h){return new A.ceb(d,e,f,g,h)},
pP(d,e){if(d>=0)return D.i.mN(d,e)
else return D.i.mN(d,e)+D.i.ef(2,(~e>>>0)+65536&65535)},
S4:function S4(d,e){this.a=d
this.b=e},
aS0:function aS0(d,e,f,g,h,i,j,k){var _=this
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
_.ak=_.ap=_.a7=_.a4=_.D=_.bz=_.bN=_.y2=_.y1=_.xr=$},
t1:function t1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bLC:function bLC(){this.c=this.b=this.a=$},
ceb:function ceb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0o:function b0o(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bms:function bms(){},
avT:function avT(){},
adf:function adf(d,e){this.a=d
this.b=e},
ak9(d,e,f,g){var x,w,v=new A.b0u(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cs(d))
x=J.dO(D.U.gan(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b0u:function b0u(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b0v:function b0v(){},
cv0(d,e){var x=e==null?32768:e
return new A.anZ(new Uint8Array(x),d)},
anZ:function anZ(d,e){this.b=0
this.c=d
this.a=e},
b8e:function b8e(){},
aPz:function aPz(d,e){this.a=d
this.b=e},
ih:function ih(d){this.a=-1
this.b=d},
MJ:function MJ(d){this.a=d},
MK:function MK(d){this.a=d},
ML:function ML(d){this.a=d},
MM:function MM(d){this.a=d},
MN:function MN(d){this.a=d},
MO:function MO(d){this.a=d},
MQ:function MQ(d,e){this.a=d
this.b=e},
MR:function MR(d){this.a=d},
MS:function MS(d,e){this.a=d
this.b=e},
MT:function MT(d){this.a=d},
MU:function MU(d,e){this.a=d
this.b=e},
cUy(d,e,f,g){var x=new A.Fw(new Uint8Array(4))
x.aEc(d,e,f,g)
return x},
y_:function y_(d){this.a=d},
ae5:function ae5(d){this.a=d},
Fw:function Fw(d){this.a=d},
aLb(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.Zg.h(0,f)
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
n6:function n6(d,e){this.a=d
this.b=e},
acZ:function acZ(d,e){this.a=d
this.b=e},
Xc(d){var x=new A.NG(C.P(y.N,y.P))
x.aEn(d)
return x},
ctS(d){var x=new A.NG(C.P(y.N,y.P))
x.mG(0,d)
return x},
NG:function NG(d){this.a=d},
azE:function azE(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ahu(d,e)},
ahu:function ahu(d,e){this.a=d
this.b=e},
tM:function tM(d){this.a=d},
b_y:function b_y(d){this.a=d},
cDK(d){var x=new A.qh(C.P(y.p,y.r),new A.tM(C.P(y.N,y.P)))
x.b7K(d)
return x},
qh:function qh(d,e){this.a=d
this.b=e},
b_z:function b_z(d){this.a=d},
b_A:function b_A(d){this.a=d},
cDR(d,e){var x=new A.Hb(new Uint16Array(e))
x.aEs(d,e)
return x},
cDM(d,e){var x=new A.vY(new Uint32Array(e))
x.aEp(d,e)
return x},
cDN(d,e){var x,w=J.hn(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Q_(d.a9(),d.a9())
return new A.H7(w)},
cDQ(d,e){var x=new A.Ha(new Int16Array(e))
x.aEr(d,e)
return x},
cDO(d,e){var x=new A.H8(new Int32Array(e))
x.aEq(d,e)
return x},
cDP(d,e){var x,w,v,u,t=J.hn(e,y.i)
for(x=0;x<e;++x){w=d.a9()
v=$.i_()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lK()
u=w[0]
v[0]=d.a9()
t[x]=new A.Q_(u,w[0])}return new A.H9(t)},
cDS(d,e){var x=new A.Of(new Float32Array(e))
x.aEt(d,e)
return x},
cDL(d,e){var x=new A.Oe(new Float64Array(e))
x.aEo(d,e)
return x},
n9:function n9(d,e){this.a=d
this.b=e},
ko:function ko(){},
yE:function yE(d){this.a=d},
H6:function H6(d){this.a=d},
Hb:function Hb(d){this.a=d},
vY:function vY(d){this.a=d},
H7:function H7(d){this.a=d},
BT:function BT(d){this.a=d},
Ha:function Ha(d){this.a=d},
H8:function H8(d){this.a=d},
H9:function H9(d){this.a=d},
Of:function Of(d){this.a=d},
Oe:function Oe(d){this.a=d},
Og:function Og(d){this.a=d},
cAX(d){var x,w,v=new A.aOm()
if(!A.ct_(d))C.aK(A.cl("Not a bitmap file."))
d.d+=2
x=d.a9()
w=$.i_()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lK()
d.d+=4
w[0]=d.a9()
v.b=x[0]
return v},
ct_(d){if(d.c-d.d<2)return!1
return A.cB(d,null,0).aq()===19778},
cTB(d,e){var x,w,v,u,t=e==null?A.cAX(d):e,s=d.d,r=d.a9(),q=d.a9(),p=$.i_()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lK()
x=q[0]
p[0]=d.a9()
q=q[0]
w=d.aq()
v=d.aq()
u=B.Rc[d.a9()]
d.a9()
p[0]=d.a9()
p[0]=d.a9()
p=d.a9()
d.a9()
s=new A.Fa(t,x,q,r,w,v,u,p,s)
s.a64(d,e)
return s},
md:function md(d,e){this.a=d
this.b=e},
aOm:function aOm(){this.b=$},
Fa:function Fa(d,e,f,g,h,i,j,k,l){var _=this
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
Vk:function Vk(d){this.a=$
this.b=null
this.c=d},
aOl:function aOl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aSa:function aSa(d){this.a=$
this.b=null
this.c=d},
aRK:function aRK(){},
aRO:function aRO(){},
ahC:function ahC(d){this.c=d},
akc:function akc(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
NL:function NL(d,e){this.a=d
this.b=e},
Gg:function Gg(d,e){this.a=d
this.b=e},
ahD:function ahD(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cCG(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b0A(f,e)
case 2:return new A.ake(f,g==null?1:g,e)
case 3:return new A.ake(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b0y(f,x,e)
w.aEx(e,f,x)
return w
case 5:return new A.b0z(f,g==null?16:g,e)
case 6:return new A.akc(f,g==null?32:g,!1,e)
case 7:return new A.akc(f,g==null?32:g,!0,e)
default:throw C.t(A.cl("Invalid compression type: "+d.k(0)))}},
tC:function tC(d,e){this.a=d
this.b=e},
aVn:function aVn(){},
b0x:function b0x(){},
cWT(d,e,f,g){var x,w,v,u,t,s,r,q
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
s=C.c5(65537,0,!1,y.p)
r=J.k2(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ahE()
A.cWU(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cl("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cWQ(s,w,v,r)
A.cWS(s,r,d,u,v,g,f)},
cWS(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.c([0,0],y.t),n=f.d+D.i.b5(g+7,8)
for(x=0;f.d<n;){A.ctU(o,f)
for(;w=o[1],w>=14;){v=e[D.i.mN(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.ctV(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cl(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.ctU(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.mN(o[0],w)&D.i.ef(1,s)-1)>>>0){o[1]=w
r=A.ctV(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cl(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.ev(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.ctV(v.b,h,o,f,j,x,i)}else throw C.t(A.cl(p))}if(x!==i)throw C.t(A.cl("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
ctV(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.ctU(f,g)
x=f[1]-8
f[1]=x
w=D.i.mN(f[0],x)&255
if(i+w>j)throw C.t(A.cl(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cl(s))
i=t}return i},
cWQ(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ib(u,t)!==0)throw C.t(A.cl(n))
if(t>14){s=g[D.i.fN(u,t-14)]
if(s.a!==0)throw C.t(A.cl(n))
v=++s.b
r=s.c
if(r!=null){v=C.c5(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.c([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.ev(u,v)
for(p=D.i.ev(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cl(n))
s.a=t
s.b=e}}}},
cWU(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.c([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cl(s))
w=A.cCH(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cl(s))
v=A.cCH(8,p,d)+6
if(f+v>x)throw C.t(A.cl(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cl(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cWR(h)},
cWR(d){var x,w,v,u,t,s=C.c5(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
ctU(d,e){d[0]=((d[0]<<8|e.cr())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cCH(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.L(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.mN(e[0],x)&D.i.ef(1,d)-1)>>>0},
ahE:function ahE(){this.b=this.a=0
this.c=null},
cWV(d){var x=new A.ahF(C.c([],y.m))
x.a66(d)
return x},
cWW(d){var x=A.d6(d,!1,null,0)
if(x.a9()!==20000630)return!1
if(x.cr()!==2)return!1
if((x.q_()&4294967289)>>>0!==0)return!1
return!0},
ahF:function ahF(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cE9(d,e,f){var x=new A.akd(d,C.c([],y.Q),C.P(y.N,y.n),B.EN,e)
x.aEh(d,e,f)
return x},
Xi:function Xi(){},
aVp:function aVp(d,e){this.a=d
this.b=e},
akd:function akd(d,e,f,g,h){var _=this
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
b0y:function b0y(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aDL:function aDL(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b0z:function b0z(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b0A:function b0A(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
ake:function ake(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aVo:function aVo(){this.a=null},
cDn(d){var x=new Uint8Array(d*3)
return new A.Y3(A.cXO(d),d,null,new A.u7(x,d,3))},
cXN(d){return new A.Y3(d.a,d.b,d.c,A.cFz(d.d))},
cXO(d){var x
for(x=1;x<=8;++x)if(D.i.ef(1,x)>=d)return x
return 0},
Y3:function Y3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Y4:function Y4(){},
akf:function akf(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
aiQ:function aiQ(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
aYN:function aYN(){var _=this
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
cDG(d){var x,w,v,u
if(d.aq()!==0)return null
x=d.aq()
if(x>=3)return null
if(B.ama[x]===B.Ft)return null
w=d.aq()
v=J.hn(w,y.Y)
for(u=0;u<w;++u){J.L(d.a,d.d++)
J.L(d.a,d.d++)
J.L(d.a,d.d++);++d.d
d.aq()
d.aq()
v[u]=new A.ajN(d.a9(),d.a9())}return new A.b_v(w,v)},
Oa:function Oa(d,e){this.a=d
this.b=e},
b_v:function b_v(d,e){this.d=d
this.e=e},
ajN:function ajN(d,e){this.d=d
this.e=e},
b_u:function b_u(d,e,f,g,h,i,j,k,l){var _=this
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
ajM:function ajM(){this.b=this.a=null},
aeb:function aeb(d,e,f){this.e=d
this.f=e
this.r=f},
GT:function GT(){},
GU:function GU(d){this.a=d},
Ym:function Ym(d){this.a=d},
b0W:function b0W(){this.d=null},
Ci:function Ci(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b0Z(){var x=C.c5(4,null,!1,y.a7),w=C.c([],y.j),v=y.bT,u=J.w7(0,v)
v=J.w7(0,v)
return new A.b0Y(new A.NG(C.P(y.N,y.P)),x,w,u,v,C.c([],y.E))},
b0Y:function b0Y(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b1_:function b1_(d,e){this.a=d
this.b=e},
Sz:function Sz(d){this.a=d
this.b=0},
ako:function ako(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b11:function b11(){this.b=this.a=0},
b12:function b12(){this.r=this.f=$},
akp:function akp(d,e,f,g,h,i,j,k){var _=this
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
OR:function OR(){},
PI:function PI(d,e){this.a=d
this.b=e},
a01:function a01(d,e){this.a=d
this.b=e},
a03:function a03(){},
akg:function akg(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cuA(){var x=y.N
return new A.b0B(C.P(x,x),C.c([],y.d),C.c([],y.t))},
CP:function CP(d,e){this.a=d
this.b=e},
baf:function baf(){},
b0B:function b0B(d,e,f){var _=this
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
a02:function a02(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
CQ:function CQ(d,e){this.a=d
this.b=e},
IZ:function IZ(d){this.b=this.a=0
this.e=d},
bag:function bag(d){this.b=this.a=null
this.c=d},
bah:function bah(){},
apa:function apa(){this.a=null},
apb:function apb(){this.a=null},
wD:function wD(){},
apd:function apd(){this.a=null},
ape:function ape(){this.a=null},
aph:function aph(){this.a=null},
api:function api(){this.a=null},
a0f:function a0f(d){this.b=d},
apg:function apg(){this.c=null},
bb_:function bb_(){var _=this
_.w=_.r=_.f=_.e=$},
PR:function PR(d){this.a=d
this.c=null},
cvn(d){var x=new A.bb1(C.P(y.p,y.a2))
x.aEN(d)
return x},
cvr(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.I(D.k.aB((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bb2(d,e){if(e===0)return 0
return D.i.I(D.i.aB(D.k.I(255*(1-(1-d/255)/(e/255))),0,255))},
bb4(d,e){return D.i.I(D.i.aB(d+e-255,0,255))},
cvt(d,e){return D.i.I(D.i.aB(255-(255-e)*(255-d),0,255))},
bb3(d,e){if(e===255)return 255
return D.k.I(D.k.aB(d/255/(1-e/255)*255,0,255))},
cvu(d,e){var x=d/255,w=e/255,v=1-w
return D.k.ac(255*(v*w*x+w*(1-v*(1-x))))},
cvp(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.ac(510*x*w)
else return D.k.ac(255*(1-2*(1-x)*(1-w)))},
cvv(d,e){if(e<128)return A.bb2(d,2*e)
else return A.bb3(d,2*(e-128))},
cvq(d,e){var x
if(e<128)return A.bb4(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cvs(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cvo(d,e){return D.k.ac(e+d-2*e*d/255)},
pt(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cG9(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.P(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a7)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.i5(b2,b2,B.aJ,0,B.bP,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cl("PSD: unsupported bit depth: "+C.H(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gab(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.A();){j=x.gU(x)
n+=t
switch(b4){case B.a2Z:j.saz(0,A.pt(r.c,n,t))
j.saK(A.pt(q.c,n,t))
j.saL(0,A.pt(p.c,n,t))
j.saI(0,v?A.pt(o.c,n,t):255)
if(j.gaI(j)!==0){j.saz(0,(j.gaz(j)+j.gaI(j)-255)*255/j.gaI(j))
j.saK((j.gaK()+j.gaI(j)-255)*255/j.gaI(j))
j.saL(0,(j.gaL(j)+j.gaI(j)-255)*255/j.gaI(j))}break
case B.a30:i=A.pt(r.c,n,t)
h=A.pt(q.c,n,t)
g=A.pt(p.c,n,t)
f=v?A.pt(o.c,n,t):255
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
j.saK(a7[1])
j.saL(0,a7[2])
j.saI(0,f)
break
case B.a2Y:a8=A.pt(r.c,n,t)
f=k?A.pt(o.c,n,t):255
j.saz(0,a8)
j.saK(a8)
j.saL(0,a8)
j.saI(0,f)
break
case B.a3_:a9=A.pt(r.c,n,t)
b0=A.pt(q.c,n,t)
e=A.pt(p.c,n,t)
b1=A.pt(b3.h(0,l?-1:3).c,n,t)
f=m?A.pt(o.c,n,t):255
a7=A.cLa(255-a9,255-b0,255-e,255-b1)
j.saz(0,a7[0])
j.saK(a7[1])
j.saL(0,a7[2])
j.saI(0,f)
break
default:throw C.t(A.cl("Unhandled color mode: "+C.H(b4)))}}return s},
ue:function ue(d,e){this.a=d
this.b=e},
bb1:function bb1(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
apc:function apc(){},
apf:function apf(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d16(d,e){var x,w
switch(d){case"lsct":x=new A.apg()
w=e.c-e.d
e.a9()
if(w>=12){if(e.iE(4)!=="8BIM")C.aK(A.cl("Invalid key in layer additional data"))
x.c=e.iE(4)}if(w>=16)e.a9()
return x
default:return new A.a0f(e)}},
PS:function PS(){},
bb0:function bb0(){this.a=null},
a0h:function a0h(){},
uf:function uf(d,e,f){this.a=d
this.b=e
this.c=f},
lt:function lt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0g:function a0g(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
PT:function PT(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
apj:function apj(){this.y=this.b=this.a=0},
zh(d,e){return(B.r8[d>>>8]<<17|B.r8[e>>>8]<<16|B.r8[d&255]<<1|B.r8[e&255])>>>0},
rx:function rx(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bb6:function bb6(){this.b=this.a=null},
asZ:function asZ(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
ov:function ov(d,e){this.a=d
this.b=e},
bjG:function bjG(){this.a=null
this.b=$},
bjS:function bjS(d){this.a=d
this.c=this.b=0},
at1:function at1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cw0(d,e,f){var x=new A.bjU(e,d),w=y.s
x.e=C.c5(e,null,!1,w)
x.f=C.c5(e,null,!1,w)
return x},
bjU:function bjU(d,e){var _=this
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
at2:function at2(d,e,f,g){var _=this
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
Kp:function Kp(d,e){this.a=d
this.b=e},
kZ:function kZ(d,e){this.a=d
this.b=e},
rO:function rO(d,e){this.a=d
this.b=e},
bjV:function bjV(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cEL(){return new A.b2H(new Uint8Array(4096))},
b2H:function b2H(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bjT:function bjT(){this.b=this.a=null
this.c=$},
cwi(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c5(8,null,!1,y.ak),s=C.c5(4,null,!1,y.Z)
return new A.bl8(d,e,new A.ble(),new A.bli(),new A.bla(x,w),new A.blk(v,u),t,s,new Uint8Array(4))},
cIa(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bl8:function bl8(d,e,f,g,h,i,j,k,l){var _=this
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
_.bz=null
_.a4=_.D=$
_.a7=null
_.ap=$},
bll:function bll(){},
cI7(d){var x=new A.a3w(d)
x.b=254
x.c=0
x.d=-8
return x},
a3w:function a3w(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f4(d,e,f){return D.i.jZ(D.i.Y(d+2*e+f+2,2),32)},
d4i(d){var x,w=C.c([A.f4(J.L(d.a,d.d+-33),J.L(d.a,d.d+-32),J.L(d.a,d.d+-31)),A.f4(J.L(d.a,d.d+-32),J.L(d.a,d.d+-31),J.L(d.a,d.d+-30)),A.f4(J.L(d.a,d.d+-31),J.L(d.a,d.d+-30),J.L(d.a,d.d+-29)),A.f4(J.L(d.a,d.d+-30),J.L(d.a,d.d+-29),J.L(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xd(x*32,4,w)},
d4a(d){var x=J.L(d.a,d.d+-33),w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95),s=A.cB(d,null,0),r=s.JM(),q=A.f4(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JM()
r=A.f4(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.JM()
q=A.f4(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JM()
r=A.f4(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d48(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.L(d.a,d.d+(w-32))+J.L(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.v0(v,u,u+4,x)}},
cwj(d,e){var x,w,v,u,t,s=255-J.L(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.L(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.pU()[v+J.L(d.a,d.d+(-32+u))]
J.cz(d.a,d.d+(x+u),t)}x+=32}},
d4g(d){A.cwj(d,4)},
d4h(d){A.cwj(d,8)},
d4f(d){A.cwj(d,16)},
d4e(d){var x,w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95),s=J.L(d.a,d.d+-33),r=J.L(d.a,d.d+-32),q=J.L(d.a,d.d+-31),p=J.L(d.a,d.d+-30),o=J.L(d.a,d.d+-29)
d.m(0,96,A.f4(v,u,t))
x=A.f4(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.f4(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.f4(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.f4(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.f4(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.f4(o,p,q))},
d4d(d){var x,w=J.L(d.a,d.d+-32),v=J.L(d.a,d.d+-31),u=J.L(d.a,d.d+-30),t=J.L(d.a,d.d+-29),s=J.L(d.a,d.d+-28),r=J.L(d.a,d.d+-27),q=J.L(d.a,d.d+-26),p=J.L(d.a,d.d+-25)
d.m(0,0,A.f4(w,v,u))
x=A.f4(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.f4(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.f4(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.f4(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.f4(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.f4(q,p,p))},
d4k(d){var x=J.L(d.a,d.d+-1),w=J.L(d.a,d.d+31),v=J.L(d.a,d.d+63),u=J.L(d.a,d.d+-33),t=J.L(d.a,d.d+-32),s=J.L(d.a,d.d+-31),r=J.L(d.a,d.d+-30),q=J.L(d.a,d.d+-29),p=D.i.jZ(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.jZ(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.jZ(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.jZ(D.i.Y(r+q+1,1),32))
d.m(0,96,A.f4(v,w,x))
d.m(0,64,A.f4(w,x,u))
p=A.f4(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.f4(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.f4(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.f4(s,r,q))},
d4j(d){var x,w=J.L(d.a,d.d+-32),v=J.L(d.a,d.d+-31),u=J.L(d.a,d.d+-30),t=J.L(d.a,d.d+-29),s=J.L(d.a,d.d+-28),r=J.L(d.a,d.d+-27),q=J.L(d.a,d.d+-26),p=J.L(d.a,d.d+-25)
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
d.m(0,32,A.f4(w,v,u))
x=A.f4(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.f4(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.f4(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.f4(s,r,q))
d.m(0,99,A.f4(r,q,p))},
d4b(d){var x,w=J.L(d.a,d.d+-1),v=J.L(d.a,d.d+31),u=J.L(d.a,d.d+63),t=J.L(d.a,d.d+95)
d.m(0,0,D.i.jZ(D.i.Y(w+v+1,1),32))
x=D.i.jZ(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.jZ(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.f4(w,v,u))
x=A.f4(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.f4(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d49(d){var x=J.L(d.a,d.d+-1),w=J.L(d.a,d.d+31),v=J.L(d.a,d.d+63),u=J.L(d.a,d.d+95),t=J.L(d.a,d.d+-33),s=J.L(d.a,d.d+-32),r=J.L(d.a,d.d+-31),q=J.L(d.a,d.d+-30),p=D.i.jZ(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.jZ(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.jZ(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.jZ(D.i.Y(u+v+1,1),32))
d.m(0,3,A.f4(s,r,q))
d.m(0,2,A.f4(t,s,r))
p=A.f4(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.f4(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.f4(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.f4(u,v,w))},
d4v(d){var x
for(x=0;x<16;++x)d.pT(x*32,16,d,-32)},
d4t(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.L(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v0(u,t,t+16,v)
x+=32}},
blc(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.v0(w,v,v+16,d)}},
d4l(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.L(d.a,d.d+(-1+w*32))+J.L(d.a,d.d+(w-32))
A.blc(D.i.Y(x,5),d)},
d4n(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.L(d.a,d.d+(-1+w*32))
A.blc(D.i.Y(x,4),d)},
d4m(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.L(d.a,d.d+(w-32))
A.blc(D.i.Y(x,4),d)},
d4o(d){A.blc(128,d)},
d4w(d){var x
for(x=0;x<8;++x)d.pT(x*32,8,d,-32)},
d4u(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.L(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v0(u,t,t+8,v)
x+=32}},
bld(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.v0(w,v,v+8,d)}},
d4p(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.L(d.a,d.d+(w-32))+J.L(d.a,d.d+(-1+w*32))
A.bld(D.i.Y(x,4),d)},
d4q(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.L(d.a,d.d+(w-32))
A.bld(D.i.Y(x,3),d)},
d4r(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.L(d.a,d.d+(-1+w*32))
A.bld(D.i.Y(x,3),d)},
d4s(d){A.bld(128,d)},
DK(d,e,f,g,h){var x=e+f+g*32,w=J.L(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
blb(d,e,f,g,h){A.DK(d,0,0,e,f+g)
A.DK(d,0,1,e,f+h)
A.DK(d,0,2,e,f-h)
A.DK(d,0,3,e,f-g)},
d4c(){var x,w,v,u
if(!$.cI8){for(x=-255;x<=255;++x){w=$.aLV()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cs1()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cs2()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cs3()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.pU()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cI8=!0}},
bl9:function bl9(){},
d47(){var x,w=J.k2(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a3v(w)},
d4L(){var x,w,v,u,t=new Uint8Array(3),s=J.k2(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.k2(8,x)
for(u=0;u<8;++u)v[u]=A.d47()
s[w]=v}D.U.j3(t,0,3,255)
return new A.blj(t,s)},
ble:function ble(){this.d=$},
bli:function bli(){},
blk:function blk(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a3v:function a3v(d){this.a=d},
blj:function blj(d,e){this.a=d
this.b=e},
bla:function bla(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
KB:function KB(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
atF:function atF(){this.b=this.a=0},
atH:function atH(d,e,f){this.a=d
this.b=e
this.c=f},
atG:function atG(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
atI:function atI(d,e,f){this.a=d
this.b=e
this.c=f},
cwk(d,e){var x,w=C.c([],y.A),v=C.c([],y.F),u=new Uint32Array(2),t=new A.atD(d,u)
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
return new A.a3x(t,e,w,v)},
DL(d,e){return D.i.Y(d+D.i.ef(1,e)-1,e)},
a3x:function a3x(d,e,f,g){var _=this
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
akh:function akh(d,e,f,g){var _=this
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
atD:function atD(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
blf:function blf(d,e){this.a=d
this.b=e},
blg(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
zU(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
KD(d){if(d<0)return 0
if(d>255)return 255
return d},
blh(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d4x(d,e,f){return 4278190080},
d4y(d,e,f){return e},
d4D(d,e,f){return d[f]},
d4E(d,e,f){return d[f+1]},
d4F(d,e,f){return d[f-1]},
d4G(d,e,f){var x=d[f]
return A.zU(A.zU(e,d[f+1]),x)},
d4H(d,e,f){return A.zU(e,d[f-1])},
d4I(d,e,f){return A.zU(e,d[f])},
d4J(d,e,f){return A.zU(d[f-1],d[f])},
d4K(d,e,f){return A.zU(d[f],d[f+1])},
d4z(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.zU(A.zU(e,x),A.zU(w,v))},
d4A(d,e,f){var x=d[f],w=d[f-1]
return A.blh(x>>>24,e>>>24,w>>>24)+A.blh(x>>>16&255,e>>>16&255,w>>>16&255)+A.blh(x>>>8&255,e>>>8&255,w>>>8&255)+A.blh(x&255,e&255,w&255)<=0?x:e},
d4B(d,e,f){var x=d[f],w=d[f-1]
return(A.KD((e>>>24)+(x>>>24)-(w>>>24))<<24|A.KD((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.KD((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.KD((e&255)+(x&255)-(w&255)))>>>0},
d4C(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.zU(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.KD(u+D.i.b5(u-(t>>>24),2))<<24|A.KD(x+D.i.b5(x-(t>>>16&255),2))<<16|A.KD(w+D.i.b5(w-(t>>>8&255),2))<<8|A.KD(v+D.i.b5(v-(t&255),2)))>>>0},
KC:function KC(d,e){this.a=d
this.b=e},
atE:function atE(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bm1:function bm1(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a3F:function a3F(){},
aki:function aki(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cDC(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.ajw(x,w,new Int16Array(128))
x.Zi(0)
return x},
cXZ(){var x,w=J.k2(5,y.x)
for(x=0;x<5;++x)w[x]=A.cDC()
return new A.Ya(w)},
ajw:function ajw(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Ya:function Ya(d){this.a=d},
RG:function RG(d,e){this.a=d
this.b=e},
au_:function au_(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
akj:function akj(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
atZ:function atZ(){this.b=this.a=null},
cDF(d){return new A.Yo(d.a,d.b,D.U.jO(d.c,0))},
b_t:function b_t(d,e){this.a=d
this.b=e},
Yo:function Yo(d,e,f){this.a=d
this.b=e
this.c=f},
i5(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.na(null,null,null,d,k,h,g,0)
x.gj4().push(x)
x.abL(o,i,e,f,j,l,m,n,p)
return x},
Oi(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Xc(t)
x=d.c
x=x==null?u:A.cDF(x)
w=d.w
v=d.r
t=new A.na(u,x,t,u,v,w,d.y,d.z)
t.aEw(d,e,f,g)
return t},
BU(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pr(0,f)
x=d.e
x=x==null?t:A.Xc(x)
w=d.c
w=w==null?t:A.cDF(w)
v=d.w
u=d.r
s=new A.na(s,w,x,t,u,v,d.y,d.z)
s.aEu(d,e,f)
return s},
aiG:function aiG(d,e){this.a=d
this.b=e},
na:function na(d,e,f,g,h,i,j,k){var _=this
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
b0g:function b0g(d,e){this.a=d
this.b=e},
b0f:function b0f(){},
mi:function mi(){},
cYx(d,e,f){return new A.Ol(new Uint16Array(d*e*f),d,e,f)},
Ol:function Ol(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
cYy(d,e,f){return new A.Om(new Float32Array(d*e*f),d,e,f)},
Om:function Om(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yu:function Yu(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yv:function Yv(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yw:function Yw(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Yx:function Yx(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
On:function On(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Oo:function Oo(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Op:function Op(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cYz(d,e,f){return new A.Oq(new Uint32Array(d*e*f),d,e,f)},
Oq:function Oq(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Or:function Or(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cDU(d,e,f){return new A.Os(new Uint8Array(d*e*f),null,d,e,f)},
Os:function Os(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
akk:function akk(d,e){this.a=d
this.b=e},
b8O:function b8O(){},
aoc:function aoc(d,e,f){this.c=d
this.a=e
this.b=f},
aod:function aod(d,e,f){this.c=d
this.a=e
this.b=f},
aoe:function aoe(d,e,f){this.c=d
this.a=e
this.b=f},
aof:function aof(d,e,f){this.c=d
this.a=e
this.b=f},
aog:function aog(d,e,f){this.c=d
this.a=e
this.b=f},
aoh:function aoh(d,e,f){this.c=d
this.a=e
this.b=f},
aoj:function aoj(d,e,f){this.c=d
this.a=e
this.b=f},
a_z:function a_z(d,e,f){this.c=d
this.a=e
this.b=f},
cFz(d){return new A.u7(new Uint8Array(C.cs(d.c)),d.a,d.b)},
u7:function u7(d,e,f){this.c=d
this.a=e
this.b=f},
cv8(d){return new A.IK(-1,0,-d.c,d)},
IK:function IK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cv9(d){return new A.IL(-1,0,-d.c,d)},
IL:function IL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cva(d){return new A.IM(-1,0,-d.c,d)},
IM:function IM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvb(d){return new A.IN(-1,0,-d.c,d)},
IN:function IN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvc(d){return new A.IO(-1,0,-d.c,d)},
IO:function IO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvd(d){return new A.IP(-1,0,-d.c,d)},
IP:function IP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ub(d,e,f,g,h){d.fU(0,e-1,f)
return new A.b9T(d,e,e+g-1,f+h-1)},
b9T:function b9T(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a_W(d){return new A.IQ(-1,0,0,-1,0,d)},
IQ:function IQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cve(d){return new A.IR(-1,0,-d.c,d)},
IR:function IR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_X(d){return new A.IS(-1,0,0,-2,0,d)},
IS:function IS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cvf(d){return new A.IT(-1,0,-d.c,d)},
IT:function IT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_Y(d){return new A.IU(-1,0,0,-(d.c<<2>>>0),d)},
IU:function IU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9U(d){return new A.IV(-1,0,-d.c,d)},
IV:function IV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f8:function f8(){},
ddG(d,e){switch(e.a){case 0:A.aLn(d)
break
case 1:A.ddJ(d)
break
case 2:A.ddH(d)
break}return d},
ddJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj4().length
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
if(l==null)l=new A.f8()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.f8()
j=l.ge_(l)
l.se_(0,k.ge_(k))
k.se_(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.f8()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.f8()
j=l.gaz(l)
l.saz(0,k.gaz(k))
k.saz(0,j)
j=l.gaK()
l.saK(k.gaK())
k.saK(j)
j=l.gaL(l)
l.saL(0,k.gaL(k))
k.saL(0,j)
j=l.gaI(l)
l.saI(0,k.gaI(k))
k.saI(0,j)}}return d},
aLn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj4().length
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
if(k==null)k=new A.f8()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.f8()
i=k.ge_(k)
k.se_(0,j.ge_(j))
j.se_(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.f8()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.f8()
i=k.gaz(k)
k.saz(0,j.gaz(j))
j.saz(0,i)
i=k.gaK()
k.saK(j.gaK())
j.saK(i)
i=k.gaL(k)
k.saL(0,j.gaL(j))
j.saL(0,i)
i=k.gaI(k)
k.saI(0,j.gaI(j))
j.saI(0,i)}}return d},
ddH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj4().length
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
if(j==null)j=new A.f8()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.f8()
h=j.ge_(j)
j.se_(0,i.ge_(i))
i.se_(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.f8()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.f8()
h=j.gaz(j)
j.saz(0,i.gaz(i))
i.saz(0,h)
h=j.gaK()
j.saK(i.gaK())
i.saK(h)
h=j.gaL(j)
j.saL(0,i.gaL(i))
i.saL(0,h)
h=j.gaI(j)
j.saI(0,i.gaI(i))
i.saI(0,h)}}return d},
aX4:function aX4(d,e){this.a=d
this.b=e},
cl(d){return new A.Yy(d)},
Yy:function Yy(d){this.a=d},
d6(d,e,f,g){var x=J.au(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.mn(d,g,Math.min(w,x),g,e)},
cB(d,e,f){var x=d.a,w=d.d,v=J.bL(x),u=e==null?d.c:d.d+f+e
return new A.mn(x,d.b,Math.min(v,u),w+f,d.e)},
mn:function mn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qx(d,e){return new A.anY(d,new Uint8Array(e))},
anY:function anY(d,e){this.a=0
this.b=d
this.c=e},
Q_:function Q_(d,e){this.a=d
this.b=e},
cFc(d){return new Int8Array(d)},
d_s(d){return new Uint16Array(d)},
d4_(d){throw C.t(C.bp("Uint64List not supported on the web."))},
cYL(d,e,f){return J.csu(d,e,f)},
cHQ(d,e){return J.oS(d,e,null)},
cXn(d){return J.csr(d,0,null)},
cXo(d){return d.ZB(0,0,null)},
ddT(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
xC(d,e){var x,w,v=J.au(d),u=v.gv(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hd[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hd[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hd[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hd[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hd[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hd[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hd[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hd[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hd[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cxS(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc_(0)
if(k==null)k=e.gbO(0)
if(h==null)h=d.gc_(0)<e.gc_(0)?d.gc_(0):e.gc_(0)
if(g==null)g=d.gbO(0)<e.gbO(0)?d.gbO(0):e.gbO(0)
x=f===B.uW
if(!x&&d.goK())d=d.a_j(d.gnX())
w=k/g
v=l/h
u=y.p
t=J.k2(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.I(s*w)
r=J.k2(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.I(q*v)
if(x)A.d8o(e,d,i,j,h,g,r,t,null,B.D1)
else A.d7R(e,d,i,j,h,g,r,t,f,!1,null,B.D1)
return d},
d8o(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.f8()
e.tO(f+u,v,x)}},
d7R(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.f8()
A.ddl(e,f+u,v,x,null,l,!1,n,o)}},
ddl(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.anD(a6,a7))return a5
if(b0===B.uW||a5.goK())if(a5.anD(a6,a7)){a5.mM(a6,a7).hE(0,a8)
return a5}x=a8.ghO()
w=a8.ghD()
v=a8.ghK()
u=a8.gv(a8)<4?1:a8.ghS()
t=a9==null?u:a9
if(t===0)return a5
s=a5.mM(a6,a7)
r=s.ghO()
q=s.ghD()
p=s.ghK()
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
s.shD(w*t+q*o*a4)
s.shK(v*t+p*o*a4)
s.shS(t+o*a4)
return a5},
ddz(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaI(0)===0)return d
x=D.k.aB(Math.min(g,h),0,d.gc_(0)-1)
w=D.k.aB(Math.min(i,j),0,d.gbO(0)-1)
v=D.k.aB(Math.max(g,h),0,d.gc_(0)-1)-x+1
u=D.k.aB(Math.max(i,j),0,d.gbO(0)-1)-w+1
if(e)t=f.gaI(0)===255
else t=!0
if(t){s=d.a.o3(0,x,w,v,u)
for(t=s.a;s.A();)t.hE(0,f)}else{r=f.gaI(0)/255
s=d.a.o3(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.A();){l=m.gaz(m)
k=!D.U.gai(t)?t[0]:0
m.saz(0,l*o+k*r)
k=m.gaK()
l=q?t[1]:0
m.saK(k*o+l*r)
l=m.gaL(m)
k=n?t[2]:0
m.saL(0,l*o+k*r)
k=m.gaI(m)
m.saI(0,k*(1-(p?t[3]:255)))}}return d},
cWX(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.Xj(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Xj(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Xj(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Xj(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Xk(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Xk(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Xk(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Xk(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Xj(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Xk(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Xj(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Xk(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Xj(d,e,f){var x,w,v,u,t=$.oQ()
t.$flags&2&&C.I(t)
t[0]=d
x=$.pV()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Xk(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cLK(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b0Z().aqP(d))return new A.OR()
x=new A.a02(A.cuA())
if(x.Dn(d))return x
w=new A.aYN()
w.f=A.d6(d,!1,n,0)
w.a=new A.aiQ(C.c([],y.b))
if(w.aaa())return w
v=new A.atZ()
if(v.Dn(d))return v
u=new A.bjT()
if(u.XR(A.d6(d,!1,n,0))!=null)return u
if(A.cvn(d).c===943870035)return new A.bb0()
if(A.cWW(d))return new A.aVo()
if(A.ct_(A.d6(d,!1,n,0)))return new A.Vk(!1)
t=new A.bjG()
s=A.d6(d,!1,n,0)
r=t.a=new A.asZ(B.u2)
r.mG(0,s)
if(r.ao5())return t
q=new A.ajM()
r=A.d6(d,!1,n,0)
q.a=r
r=A.cDG(r)
q.b=r
if(r!=null)return q
p=new A.bb6()
if(p.k0(d)!=null)return p
o=new A.bag(C.c([],y.T))
if(o.Dn(d))return o
return n},
cnY(d){var x=A.cLK(d)
return x==null?null:x.la(0,d,null)},
dg3(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cxb==null){x=$.cxb=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cxb,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
ddX(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aM(0,274)){x=d8.h(0,d7).gh_(0)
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
r=A.i5(d6,d6,B.aJ,0,B.bP,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Xc(d8)
r.gt6().h(0,d7).sh_(0,d6)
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
e=n[D.i.ib(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.ib(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eM(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eM(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eM(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eM(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eM(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eM(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eM(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eM(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.ib(g,l)
b2=D.i.ib(g,a8)
b3=D.i.ib(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.ib(d,m)
b7=D.i.ib(d,a7)
b8=D.i.ib(d,a9)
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
if(a0!=null)a0.eM(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eM(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eM(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eM(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eM(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eM(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eM(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eM(d,g,c1,c2,c3)}++d}++g}break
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
b1=D.i.ib(g,l)
b2=D.i.ib(g,a8)
b3=D.i.ib(g,b0)
c8=D.i.ib(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.ib(d,m)
b7=D.i.ib(d,a7)
b8=D.i.ib(d,a9)
d1=D.i.ib(d,c6)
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
if(d0!=null)d0.eM(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eM(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eM(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eM(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eM(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eM(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eM(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eM(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cl("Unsupported color mode"))}return r},
d54(d,e,f,g,h,i){A.d51(i,d,e,f,g,h,!0,i)},
d55(d,e,f,g,h,i){A.d52(i,d,e,f,g,h,!0,i)},
d53(d,e,f,g,h,i){A.d50(i,d,e,f,g,h,!0,i)},
RF(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.L(d.a,d.d+x)
v=J.L(e.a,e.d+x)
J.cz(f.a,f.d+x,w+v)}},
d51(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.d6(d,!1,v,u),r=A.d6(d,!1,v,u),q=A.cB(r,v,0)
if(h===0){r.m(0,0,J.L(s.a,s.d))
A.RF(A.cB(s,v,1),q,A.cB(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.RF(s,A.cB(q,v,x),r,1,!0)
A.RF(A.cB(s,v,1),q,A.cB(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d52(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.d6(d,!1,x,w),t=A.d6(k,!1,x,w),s=A.cB(t,x,0)
if(h===0){t.m(0,0,J.L(u.a,u.d))
A.RF(A.cB(u,x,1),s,A.cB(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.RF(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d50(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.d6(d,!1,s,r),o=A.d6(k,!1,s,r),n=A.cB(o,s,0)
if(h===0){o.m(0,0,J.L(p.a,p.d))
A.RF(A.cB(p,s,1),n,A.cB(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.RF(p,A.cB(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.L(n.a,n.d+(w-1))+J.L(n.a,n.d+v)-J.L(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.L(p.a,p.d+w)
J.cz(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dbL(d){var x="ifd0",w=A.BU(d,!1,!1)
if(!d.gt6().h(0,x).a.aM(0,274)||d.gt6().h(0,x).gh_(0)===1)return w
w.e=A.Xc(d.gt6())
w.gt6().h(0,x).sh_(0,null)
switch(d.gt6().h(0,x).gh_(0)){case 2:return A.aLn(w)
case 3:return A.ddG(w,B.ahQ)
case 4:return A.aLn(A.LC(w,180))
case 5:return A.aLn(A.LC(w,90))
case 6:return A.LC(w,90)
case 7:return A.aLn(A.LC(w,-90))
case 8:return A.LC(w,-90)}return w},
cLi(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goK()
if(d.gt6().h(0,"ifd0").a.aM(0,274)&&d.gt6().h(0,"ifd0").gh_(0)!==1)d=A.dbL(d)
x=D.k.ac(e*(d.gbO(0)/d.gc_(0)))
if(e<=0)e=D.k.ac(x*(d.gc_(0)/d.gbO(0)))
w=x
if(e===d.gc_(0)&&x===d.gbO(0))return A.BU(d,!1,!1)
v=new Int32Array(e)
u=d.gc_(0)/e
for(t=0;t<e;++t)v[t]=D.k.I(t*u)
s=d.gj4().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.c([],r):o)[p]
m=A.Oi(n,x,!0,e)
l=q==null
if(!l)q.mi(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geD())!=null)for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.mM(l,g)
l=D.k.I(l.ge_(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lu(t,h,l)}}else for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dS(l,g,f)
m.tO(t,h,l==null?new A.f8():l)}}}q.toString
return q},
LC(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goK()
if(D.i.ah(a6,90)===0)switch(D.i.b5(a6,90)){case 1:return A.daL(a7)
case 2:return A.daJ(a7)
case 3:return A.daK(a7)
default:return A.BU(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gc_(0)
t=a7.gc_(0)
s=a7.gbO(0)
r=a7.gbO(0)
q=0.5*a7.gc_(0)
p=0.5*a7.gbO(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gj4().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.c([],u):j)[k]
t=l==null
h=t?a5:l.BY()
if(h==null){g=D.k.I(s)
h=A.Oi(a7,D.k.I(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gab(t);t.A();){f=t.gU(t)
e=f.gi6(f)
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
g=a2<(g==null?0:g)}}if(g)h.tO(e,d,i.avM(a1,a2,B.ale))}}l.toString
return l},
daL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj4(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=v==null
r=s?k:v.BY()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Oi(t,q==null?0:q,!0,o)}if(s)v=r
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
r.tO(l,m,s==null?new A.f8():s);++l}++m}}v.toString
return v},
daJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj4(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.BY()
if(n==null)n=A.BU(t,!0,!0)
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
n.tO(l,m,r==null?new A.f8():r);++l}++m}}v.toString
return v},
daK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj4(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a7)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.BY()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Oi(t,p==null?0:p,!0,n)}if(s)v=q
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
q.tO(l,m,p==null?new A.f8():p);++l}++m}}v.toString
return v},
dc9(a8,a9,b0,b1,b2){var x,w=a8.gi6(a8)-a9,v=a8.giq(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gi6(a8)+1-a9,s=a8.giq(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gi6(a8)+1-a9,p=a8.giq(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gi6(a8)-a9,m=a8.giq(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gi6(a8)+0.5-a9,j=a8.giq(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gi6(a8)+0.5-a9,g=a8.giq(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gi6(a8)-a9,d=a8.giq(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gi6(a8)+1-a9,a2=a8.giq(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gi6(a8)+0.5-a9,a5=a8.giq(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cmY(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dgY(d){$.czp().m(0,0,d)
return $.cQo()[0]},
cN6(d,e,f,g){return(D.i.aB(d,0,255)|D.i.aB(e,0,255)<<8|D.i.aB(f,0,255)<<16|D.i.aB(g,0,255)<<24)>>>0},
uS(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gdq(),q=d.geD(),p=q==null?null:q.gdq()
if(p==null)p=d.gdq()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gj8():d.h(0,0)
e.m(0,0,A.aLb(C.l3(d.h(0,0))?D.k.ez(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aLb(d.h(0,v),p,r))
else if(x===2){u=A.aLb(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aLb(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aLb(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
pQ(d,e,f,g,h){var x,w,v=d.geD(),u=v==null?null:v.gdq()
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
h.hE(0,d)
return h}switch(f.a){case 3:if(v)w=new A.y_(new Uint8Array(g))
else w=h
return A.uS(d,w,e)
case 0:return A.uS(d,v?new A.MQ(g,0):h,e)
case 1:return A.uS(d,v?new A.MS(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.MU(g,new Uint8Array(v))}else w=h
return A.uS(d,w,e)
case 4:if(v)w=new A.MR(new Uint16Array(g))
else w=h
return A.uS(d,w,e)
case 5:if(v)w=new A.MT(new Uint32Array(g))
else w=h
return A.uS(d,w,e)
case 6:if(v)w=new A.MO(new Int8Array(g))
else w=h
return A.uS(d,w,e)
case 7:if(v)w=new A.MM(new Int16Array(g))
else w=h
return A.uS(d,w,e)
case 8:if(v)w=new A.MN(new Int32Array(g))
else w=h
return A.uS(d,w,e)
case 9:if(v)w=new A.MJ(new Uint16Array(g))
else w=h
return A.uS(d,w,e)
case 10:if(v)w=new A.MK(new Float32Array(g))
else w=h
return A.uS(d,w,e)
case 11:if(v)w=new A.ML(new Float64Array(g))
else w=h
return A.uS(d,w,e)}},
jS(d){return 0.299*d.gaz(d)+0.587*d.gaK()+0.114*d.gaL(d)},
cLa(d,e,f,g){var x=1-g/255
return C.c([D.k.ac(255*(1-d/255)*x),D.k.ac(255*(1-e/255)*x),D.k.ac(255*(1-f/255)*x)],y.t)},
hc(d){var x,w,v,u=$.czo()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cQm()[0]
if(d===0)return x>>>16
if($.i3==null)A.iX()
w=$.cD5.dg()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.cXl(x)},
cXl(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.mN(t+(D.i.ev(1,x-1)-1)+(D.i.fN(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
iX(){var x,w,v,u,t=$.i3
if(t!=null)return t
x=new Uint32Array(65536)
$.i3=J.csr(D.cs.gan(x),0,null)
t=new Uint16Array(512)
$.cD5.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.cXm(w)
t=$.i3
t.toString
return t},
cXm(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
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
A.b_j.prototype={
aEm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.bmt.prototype={}
A.ck8.prototype={
b9W(d,e,f,g){var x,w,v,u,t,s=null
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
x=new A.anZ(new Uint8Array(32768),B.lC)
new A.b0o(d,x).aTs()
s=J.dO(D.U.gan(x.c),x.c.byteOffset,x.b)
d.a9()}if(s!=null)e.l_(s)
return!0}}
A.bmu.prototype={}
A.ck9.prototype={
alK(d,e){var x=A.cv0(B.jW,32768)
this.alM(A.ak9(d,B.lC,null,null),x,e,!1,null)
return x.T2()},
alM(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.jW
x=(D.i.aB(15,0,15)-8<<4|8)>>>0
e.b9(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.b9(u)
t=d.c
s=A.ddT(d)
d.c=t
u=f==null?6:f
A.cVE(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.jW){e.b9(r)
e.b9(q)
e.b9(p)
e.b9(u)}else{e.b9(u)
e.b9(p)
e.b9(q)
e.b9(r)}}}
A.S4.prototype={
P(){return"_DeflateFlushMode."+this.b}}
A.aS0.prototype={
aKm(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aN4(d)
if(x==null)return!1
$.vz.b=x
s=new Uint16Array(1146)
t.p1=s
w=new Uint16Array(122)
t.p2=w
v=new Uint16Array(78)
t.p3=v
t.as=e
u=t.Q=D.i.ef(1,e)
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
u.c=$.cQ6()
u=t.R8
u.a=w
u.c=$.cQ5()
u=t.RG
u.a=v
u.c=$.cQ4()
t.ak=t.ap=0
t.a7=8
t.abT()
t.ay=2*t.Q
D.dt.j3(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aKl(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Vn()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.un&&t.c!==666
else s=w}else s=w
if(s){switch($.vz.dg().e){case 0:v=t.aKp(d)
break
case 1:v=t.aKn(d)
break
case 2:v=t.aKo(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.bXU){t.kq(2,3)
t.BI(256,B.qX)
t.aj7()
s=t.a7
s===$&&C.a()
x=t.ak
x===$&&C.a()
if(1+s+10-x<9){t.kq(2,3)
t.BI(256,B.qX)
t.aj7()}t.a7=7}else{t.agK(0,0,!1)
if(d===B.bXV){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Vn()}}if(d!==B.nK)return 0
return 1},
abT(){var x=this,w=x.p1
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
XA(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cBZ(d,v[t+1],v[t],r))++t
if(A.cBZ(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
aeR(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aGu(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.aeR(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.aeR(x,u)
v.RG.UE(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.yg[w]*2+1]!==0)break}u=v.bz
u===$&&C.a()
v.bz=u+(3*(w+1)+5+5+4)
return w},
b1c(d,e,f){var x,w,v,u=this
u.kq(d-257,5)
x=e-1
u.kq(x,5)
u.kq(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kq(v[B.yg[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.afp(v,d-1)
v=u.p2
v===$&&C.a()
u.afp(v,x)},
afp(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
aZl(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.U.ea(x,w,w+f,d,e)
v.x=v.x+f},
pa(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
BI(d,e){var x=d*2
this.kq(e[x]&65535,e[x+1]&65535)},
kq(d,e){var x,w=this,v=w.ak
v===$&&C.a()
x=w.ap
if(v>16-e){x===$&&C.a()
v=w.ap=(x|D.i.ev(d,v)&65535)>>>0
w.pa(v)
w.pa(A.pP(v,8))
w.ap=A.pP(d,16-w.ak)
w.ak=w.ak+(e-16)}else{x===$&&C.a()
w.ap=(x|D.i.ev(d,v)&65535)>>>0
w.ak=v+e}},
GG(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bN
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.pP(d,8)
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
r[x]=w+1}else{r=s.a4
r===$&&C.a()
s.a4=r+1
r=s.p1
r===$&&C.a()
x=(B.NG[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cIL(d-1)*2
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
u+=w[t*2]*(5+B.qS[t])}u=A.pP(u,3)
w=s.a4
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a83(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.BI(u,d)
else{t=B.NG[u]
r.BI(t+256+1,d)
s=B.Kp[t]
if(s!==0)r.kq(u-B.aEQ[t],s);--v
t=A.cIL(v)
r.BI(t,e)
s=B.qS[t]
if(s!==0)r.kq(v-B.b3b[t],s)}}while(x<r.y2)}r.BI(256,d)
r.a7=d[513]},
awM(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.pP(u,2)?0:1},
aj7(){var x=this,w=x.ak
w===$&&C.a()
if(w===16){w=x.ap
w===$&&C.a()
x.pa(w)
x.pa(A.pP(w,8))
x.ak=x.ap=0}else if(w>=8){w=x.ap
w===$&&C.a()
x.pa(w)
x.ap=A.pP(x.ap,8)
x.ak=x.ak-8}},
a6T(){var x=this,w=x.ak
w===$&&C.a()
if(w>8){w=x.ap
w===$&&C.a()
x.pa(w)
x.pa(A.pP(w,8))}else if(w>0){w=x.ap
w===$&&C.a()
x.pa(w)}x.ak=x.ap=0},
w_(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.awM()
s.p4.UE(s)
s.R8.UE(s)
v=s.aGu()
w=s.bz
w===$&&C.a()
u=A.pP(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.pP(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.agK(x,r,d)
else if(t===u){s.kq(2+(d?1:0),3)
s.a83(B.qX,B.O5)}else{s.kq(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b1c(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a83(x,r)}s.abT()
if(d)s.a6T()
s.fr=s.id
s.Vn()},
aKp(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.un;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.VL()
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
s.w_(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.w_(!1)}r=d===B.nK
s.w_(r)
return r?3:1},
agK(d,e,f){var x,w=this
w.kq(f?1:0,3)
w.a6T()
w.a7=8
w.pa(e)
w.pa(A.pP(e,8))
x=(~e>>>0)+65536&65535
w.pa(x)
w.pa(A.pP(x,8))
x=w.ax
x===$&&C.a()
w.aZl(x,d,e)},
VL(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.U.ea(w,0,x,w,x)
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
r=n.aZN(x,n.id+n.k2,u)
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
aKn(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.un,w=$.vz.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.VL()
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
if(u!==2)m.fx=m.act(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.GG(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.vz.b
if(s===$.vz)C.aK(C.akB(w))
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
o=m.GG(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.w_(!1)}x=d===B.nK
m.w_(x)
return x?3:1},
aKo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.un,w=$.vz.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.VL()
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
if(v!==0){s=$.vz.b
if(s===$.vz)C.aK(C.akB(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.act(v)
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
n=l.GG(u-1-l.fy,t-3)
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
if(n)l.w_(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.GG(0,u[t-1]&255))l.w_(!1)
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
l.GG(0,x[w-1]&255)
l.go=0}x=d===B.nK
l.w_(x)
return x?3:1},
act(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.vz.dg().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.vz.dg().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.vz.dg().a)i=i>>>2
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
aZN(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iD(f)
u=v.gv(0)
if(u===0)return 0
t=v.h2()
s=t.length
if(u>s)u=s
D.U.hi(d,e,e+u,t)
r.e+=u
r.d=A.xC(t,r.d)
return u},
Vn(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.ar_(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aN4(d){switch(d){case 0:return new A.t1(0,0,0,0,0)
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
A.bLC.prototype={
aMO(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
UE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=D.i.b5(n,2);q>=1;--q)d.XA(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.XA(g,1)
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
d.XA(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aMO(d)
A.d5Q(g,p,d.rx)}}
A.ceb.prototype={}
A.b0o.prototype={
grE(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aTs(){var x,w,v=this
v.e=v.d=0
if(v.grE()==null)return
while(!0){x=v.grE()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.aXV())return}},
aXV(){var x,w,v,u=this,t=u.grE()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pb(3)
switch(D.i.Y(v,1)){case 0:if(u.aYd()===-1)return!1
break
case 1:if(u.a8E($.cO7(),$.cO6())===-1)return!1
break
case 2:if(u.aY0()===-1)return!1
break
default:return!1}return(v&1)===0},
pb(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grE()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grE()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.ev(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ef(1,d)
t.d=D.i.ib(w,d)
t.e=x-d
return(w&u-1)>>>0},
XP(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grE()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grE()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.ev(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.ev(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ib(v,s)
r.e=w-s
return t&65535},
aYd(){var x,w,v=this
v.e=v.d=0
x=v.pb(16)
w=v.pb(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grE().gv(0))return-1
v.c.bkG(v.grE().iD(x))
return 0},
aY0(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pb(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pb(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pb(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pb(3)
if(t===-1)return-1
v[B.yg[u]]=t}s=A.ajv(v)
r=m+x
q=new Uint8Array(r)
p=J.dO(D.U.gan(q),0,m)
o=J.dO(D.U.gan(q),m,x)
if(n.aJB(r,s,q)===-1)return-1
return n.a8E(A.ajv(p),A.ajv(o))},
a8E(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.XP(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.b9(w&255)
continue}v=w-257
u=B.bfb[v]+p.pb(B.bhi[v])
t=p.XP(e)
if(t<0||t>29)return-1
s=B.bfn[t]+p.pb(B.qS[t])
for(r=-s;u>s;){x.l_(x.it(r))
u-=s}if(u===s)x.l_(x.it(r))
else x.l_(x.a4X(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grE()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.aB(r,0,q)}return 0},
aJB(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.XP(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pb(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pb(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pb(7)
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
A.bms.prototype={
zd(d){var x=A.cv0(B.lC,32768)
B.aaT.b9W(A.ak9(d,B.jW,null,null),x,!1,!1)
return x.T2()}}
A.avT.prototype={
alI(d,e,f){var x=A.cv0(B.jW,32768)
B.vi.alM(A.ak9(d,B.lC,null,null),x,e,!1,null)
return x.T2()},
qJ(d){return this.alI(d,null,15)}}
A.adf.prototype={
P(){return"ByteOrder."+this.b}}
A.b0u.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
ayo(d,e){var x=this.b
if(x==null)return A.ak9(C.c([],y.t),B.lC,null,null)
return A.ak9(x,this.a,d,e)},
cr(){var x=this.b
x.toString
return x[this.c++]},
h2(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dO(D.U.gan(t),u.b.byteOffset+u.c,x)}}
A.b0v.prototype={
a9(){var x=this,w=x.cr(),v=x.cr(),u=x.cr(),t=x.cr()
if(x.a===B.jW)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iD(d){var x=this,w=x.ayo(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.anZ.prototype={
T2(){return J.dO(D.U.gan(this.c),this.c.byteOffset,this.b)},
b9(d){var x,w,v=this
if(v.b===v.c.length)v.aXm()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
ar_(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Xh(w-u)
D.U.hi(v,x,w,d)
t.b+=e},
l_(d){return this.ar_(d,null)},
bkG(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Xh(x+(v?0:w.length-d.c)-s)}if(!v)D.U.ea(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a4X(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dO(D.U.gan(x.c),x.c.byteOffset+d,e-d)},
it(d){return this.a4X(d,null)},
Xh(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.U.hi(u,0,v,w)
this.c=u},
aXm(){return this.Xh(null)},
gv(d){return this.b}}
A.b8e.prototype={}
A.aPz.prototype={
P(){return"Channel."+this.b}}
A.ih.prototype={
A(){var x=this.b
return++this.a<x.gv(x)},
gU(d){return this.b.h(0,this.a)}}
A.MJ.prototype={
e6(d){return new A.MJ(new Uint16Array(C.cs(this.a)))},
gdq(){return B.h9},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hc(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){return this.gaz(0)},
gaz(d){var x,w=this.a
if(!D.dt.gai(w)){w=w[0]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gaK(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gaL(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gaI(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dt.gai(v)){w=A.hc(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){w=A.hc(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){w=A.hc(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=A.hc(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MK.prototype={
e6(d){return new A.MK(new Float32Array(C.cs(this.a)))},
gdq(){return B.hP},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.hg.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.hg.gai(x)?x[0]:0},
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hg.gai(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.ML.prototype={
e6(d){return new A.ML(new Float64Array(C.cs(this.a)))},
gdq(){return B.iQ},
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
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:1},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.hh.gai(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MM.prototype={
e6(d){return new A.MM(new Int16Array(C.cs(this.a)))},
gdq(){return B.iS},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jm.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jm.gai(x)?x[0]:0},
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jm.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.MN.prototype={
e6(d){return new A.MN(new Int32Array(C.cs(this.a)))},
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
return!D.db.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.db.gai(x)?x[0]:0},
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.db.gai(v)){C.cb(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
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
e6(d){return new A.MO(new Int8Array(C.cs(this.a)))},
gdq(){return B.iR},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jn.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.jn.gai(x)?x[0]:0},
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.jn.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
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
e6(d){var x=this.b
x===$&&C.a()
return new A.MQ(this.a,x)},
gdq(){return B.eH},
geD(){return null},
B2(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,7-d)&1}else x=0
return x},
Fj(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.ev(1,d))>>>0:(x&~(D.i.ev(1,d)&255))>>>0},
h(d,e){return this.B2(e)},
m(d,e,f){return this.Fj(e,f)},
ge_(d){return this.B2(0)},
gaz(d){return this.B2(0)},
gaK(){return this.B2(1)},
gaL(d){return this.B2(2)},
gaI(d){return this.B2(3)},
gj8(){return A.jS(this)},
hE(d,e){this.hF(e.gaz(e),e.gaK(),e.gaL(e),e.gaI(e))},
hF(d,e,f,g){var x=this
x.Fj(0,d)
x.Fj(1,e)
x.Fj(2,f)
x.Fj(3,g)},
gab(d){return new A.ih(this)},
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
A.MR.prototype={
e6(d){return new A.MR(new Uint16Array(C.cs(this.a)))},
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
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.dt.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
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
e6(d){var x=this.b
x===$&&C.a()
return new A.MS(this.a,x)},
gdq(){return B.f7},
geD(){return null},
B3(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,6-(d<<1>>>0))&3}else x=0
return x},
Fk(d,e){var x,w,v
if(d>=this.a)return
x=B.aTn[d]
w=D.k.I(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.ev(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.B3(e)},
m(d,e,f){return this.Fk(e,f)},
ge_(d){return this.B3(0)},
gaz(d){return this.B3(0)},
gaK(){return this.B3(1)},
gaL(d){return this.B3(2)},
gaI(d){return this.B3(3)},
gj8(){return A.jS(this)},
hE(d,e){this.hF(e.gaz(e),e.gaK(),e.gaL(e),e.gaI(e))},
hF(d,e,f,g){var x=this
x.Fk(0,d)
x.Fk(1,e)
x.Fk(2,f)
x.Fk(3,g)},
gab(d){return new A.ih(this)},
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
A.MT.prototype={
e6(d){return new A.MT(new Uint32Array(C.cs(this.a)))},
gdq(){return B.hQ},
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
gaK(){var x=this.a
return x.length>1?x[1]:0},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
gaI(d){var x=this.a
return x.length>3?x[3]:0},
gj8(){return A.jS(this)},
hE(d,e){var x,w=e.gaz(e),v=this.a
if(!D.cs.gai(v)){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaK()
x=v.length
if(x>1){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaL(e)
if(x>2){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaI(e)
if(x>3){w=D.k.I(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gab(d){return new A.ih(this)},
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
e6(d){return new A.MU(this.a,new Uint8Array(C.cs(this.b)))},
gdq(){return B.f8},
geD(){return null},
Bh(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fN(x[0],4-(d<<2>>>0))&15:D.i.fN(x[1],4-((d&1)<<2))&15}return x},
Gz(d,e){var x,w,v,u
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
h(d,e){return this.Bh(e)},
m(d,e,f){return this.Gz(e,f)},
ge_(d){return this.Bh(0)},
gaz(d){return this.Bh(0)},
gaK(){return this.Bh(1)},
gaL(d){return this.Bh(2)},
gaI(d){return this.Bh(3)},
gj8(){return A.jS(this)},
hE(d,e){this.hF(e.gaz(e),e.gaK(),e.gaL(e),e.gaI(e))},
hF(d,e,f,g){var x=this
x.Gz(0,d)
x.Gz(1,e)
x.Gz(2,f)
x.Gz(3,g)},
gab(d){return new A.ih(this)},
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
A.y_.prototype={
aEc(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
e6(d){return new A.y_(new Uint8Array(C.cs(this.a)))},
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
return!D.U.gai(x)?x[0]:0},
gaz(d){var x=this.a
return!D.U.gai(x)?x[0]:0},
saz(d,e){var x,w=this.a
if(!D.U.gai(w)){x=D.k.I(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaK(){var x=this.a
return x.length>1?x[1]:0},
saK(d){var x,w=this.a
if(w.length>1){x=D.k.I(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaL(d){var x=this.a
return x.length>2?x[2]:0},
saL(d,e){var x,w=this.a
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
return(!D.U.gai(x)?x[0]:0)/255},
ghD(){return this.gaK()/255},
ghK(){return this.gaL(0)/255},
ghS(){return this.gaI(0)/255},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
gab(d){return new A.ih(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a5(this,C.G(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
$ie9:1}
A.ae5.prototype={}
A.Fw.prototype={}
A.n6.prototype={
P(){return"Format."+this.b}}
A.acZ.prototype={
P(){return"BlendMode."+this.b}}
A.NG.prototype={
Kh(d){var x=$.csi()
if(!x.aM(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.df(x,x.r,x.e,C.G(x).i("df<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.A();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.df(q,q.r,q.e,C.G(q).i("df<1>"));q.A();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Kh(o)+"\n"):r+("\t"+j.Kh(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.df(q,q.r,q.e,C.G(q).i("df<1>"));o.A();){m=o.d
r+=m+"\n"
if(!q.aM(0,m))q.m(0,m,new A.qh(C.P(v,u),new A.tM(C.P(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.df(m,m.r,m.e,C.G(m).i("df<1>"));m.A();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Kh(k)+"\n"):r+("\t"+j.Kh(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jw(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.k_(19789)
a4.k_(42)
a4.ip(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qh(C.P(y.p,y.r),new A.tM(C.P(y.N,y.P))))
w=y.N
v=y.p
u=C.P(w,v)
for(t=C.G(x),s=new C.df(x,x.r,x.e,t.i("df<1>")),r=y.r,q=y.P,p=8;s.A();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aM(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.vY(m))}else n.a.T(0,34665)
if(o.aM(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.vY(m))}else n.a.T(0,40965)
if(o.aM(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.vY(m))}else n.a.T(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d3(n,n.r,n.e,C.G(n).i("d3<2>"));n.A();){m=n.d
l=B.j9[m.gfa(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.df(o,o.r,o.e,C.G(o).i("df<1>"));n.A();){m=n.d
if(!o.aM(0,m))o.m(0,m,new A.qh(C.P(v,r),new A.tM(C.P(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d3(k,k.r,k.e,C.G(k).i("d3<2>"));m.A();){k=m.d
l=B.j9[k.gfa(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ce<1>"),o=i-1,t=t.i("cx<2>"),h=0;h<i;++h){g=new C.ce(x,s).dB(0,h)
f=new C.cx(x,t).dB(0,h)
n=f.b.a
if(n.aM(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.tN(k)}if(n.aM(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.tN(k)}if(n.aM(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.tN(k)}m=u.h(0,g)
m.toString
d.aio(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ip(0)
else{m=u.h(0,new C.ce(x,s).dB(0,h+1))
m.toString
a4.ip(m)}d.aip(a4,f)
for(m=new C.df(n,n.r,n.e,C.G(n).i("df<1>"));m.A();){k=m.d
if(!n.aM(0,k))n.m(0,k,new A.qh(C.P(v,r),new A.tM(C.P(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.aio(a4,e,k+2+12*e.a.a)
d.aip(a4,e)}}a4.b=a2},
aio(d,e,f){var x,w,v,u,t,s,r=e.a
d.k_(r.a)
for(r=new C.df(r,r.r,r.e,C.G(r).i("df<1>"));r.A();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfa(w)===B.hW?B.dn:w.gfa(w)
t=v&&w.gfa(w)===B.hW?1:w.gv(w)
d.k_(x)
d.k_(u.a)
d.ip(t)
s=B.j9[w.gfa(w).a]*w.gv(w)
if(s<=4){w.jw(0,d)
for(;s<4;){d.b9(0);++s}}else{d.ip(f)
f+=s}}return f},
aip(d,e){var x,w
for(x=e.a,x=new C.d3(x,x.r,x.e,C.G(x).i("d3<2>"));x.A();){w=x.d
if(B.j9[w.gfa(w).a]*w.gv(w)>4)w.jw(0,d)}},
mG(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.aq()
if(w===18761){a5.e=!1
if(a5.aq()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.aq()!==42){a5.e=a3
return!1}}else return!1
v=a5.a9()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qh(C.P(s,r),new A.tM(C.P(q,p)))
k=a5.aq()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ae6(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a7)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.a9()
if(e===v)break}for(u=new C.d3(u,u.r,u.e,C.G(u).i("d3<2>"));u.A();){o=u.d
for(m=J.bP(B.yJ.gem(B.yJ)),f=o.a,d=o.b.a;m.A();){a0=m.gU(m)
if(f.aM(0,a0)){a5.d=x+o.h(0,a0).I(0)
l=new A.qh(C.P(s,r),new A.tM(C.P(q,p)))
k=a5.aq()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ae6(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a7)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.yJ.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
ae6(d,e){var x,w,v,u,t=d.aq(),s=d.aq(),r=d.a9(),q=new A.azE(t,null)
if(s>13)return q
x=B.Oc[s]
w=r*B.j9[s]
v=d.d
if((w>4?d.d=d.a9()+e:v)+w>d.c)return q
u=d.iD(w)
switch(x.a){case 0:break
case 6:q.b=new A.BT(new Int8Array(C.cs(J.csu(D.U.gan(u.h2()),0,r))))
break
case 1:q.b=new A.yE(new Uint8Array(C.cs(u.iD(r).h2())))
break
case 7:q.b=new A.Og(new Uint8Array(C.cs(u.iD(r).h2())))
break
case 2:q.b=new A.H6(r===0?"":u.iE(r-1))
break
case 3:q.b=A.cDR(u,r)
break
case 4:q.b=A.cDM(u,r)
break
case 5:q.b=A.cDN(u,r)
break
case 10:q.b=A.cDP(u,r)
break
case 8:q.b=A.cDQ(u,r)
break
case 9:q.b=A.cDO(u,r)
break
case 11:q.b=A.cDS(u,r)
break
case 12:q.b=A.cDL(u,r)
break}d.d=v+4
return q}}
A.azE.prototype={}
A.ahu.prototype={}
A.tM.prototype={
aEn(d){d.a.b1(0,new A.b_y(this))},
gai(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d3(w,w.r,w.e,C.G(w).i("d3<2>"));w.A();){x=w.d
if(!(x.a.a===0&&x.b.gai(0)))return!1}return!0},
aM(d,e){return this.a.aM(0,e)},
h(d,e){var x=this.a
if(!x.aM(0,e))x.m(0,e,new A.qh(C.P(y.p,y.r),new A.tM(C.P(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qh.prototype={
b7K(d){d.a.b1(0,new A.b_z(this))
d.b.a.b1(0,new A.b_A(this))},
aM(d,e){return this.a.aM(0,e)},
h(d,e){if(typeof e=="string")e=B.Xk.h(0,e)
if(C.l3(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Xk.h(0,e)
if(!C.l3(e))return
if(f instanceof A.ko)this.a.m(0,e,f)
else{x=$.csi().h(0,e)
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
A.n9.prototype={
P(){return"IfdValueType."+this.b}}
A.ko.prototype={
iF(d,e){return 0},
I(d){return this.iF(0,0)},
r7(d){return 0},
r6(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.ko&&x.gfa(x)===e.gfa(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
tN(d){}}
A.yE.prototype={
e6(d){return new A.yE(new Uint8Array(C.cs(this.a)))},
gfa(d){return B.Gd},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.yE){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e]},
I(d){return this.iF(0,0)},
tN(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r6(){return this.a},
jw(d,e){e.l_(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.H6.prototype={
e6(d){return new A.H6(this.a)},
gfa(d){return B.cf},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.H6){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.q.gu(x)===D.q.gu(w)}else x=!1
return x},
gu(d){return D.q.gu(this.a)},
r6(){return new Uint8Array(C.cs(new C.cc(this.a)))},
jw(d,e){e.l_(new C.cc(this.a))
e.b9(0)},
k(d){return this.a}}
A.Hb.prototype={
aEs(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aq()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Hb(new Uint16Array(C.cs(this.a)))},
gfa(d){return B.bW},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hb){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e]},
I(d){return this.iF(0,0)},
tN(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r6(){return J.ie(D.dt.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.k_(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.vY.prototype={
aEp(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.vY(new Uint32Array(C.cs(this.a)))},
gfa(d){return B.dn},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vY){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e]},
I(d){return this.iF(0,0)},
tN(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r6(){return J.ie(D.cs.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ip(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.H7.prototype={
e6(d){return new A.H7(C.fX(this.a,!0,y.i))},
gfa(d){return B.et},
gv(d){return this.a.length},
iF(d,e){return this.a[e].I(0)},
I(d){return this.iF(0,0)},
r7(d){return this.a[0].r7(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.H7){x=this.a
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
A.BT.prototype={
e6(d){return new A.BT(new Int8Array(C.cs(this.a)))},
gfa(d){return B.Gh},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.BT){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e]},
I(d){return this.iF(0,0)},
tN(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r6(){return J.ie(D.jn.gan(this.a))},
jw(d,e){e.l_(J.dO(D.jn.gan(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.Ha.prototype={
aEr(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aq()
t=$.oQ()
t.$flags&2&&C.I(t)
t[0]=u
u=$.pV()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Ha(new Int16Array(C.cs(this.a)))},
gfa(d){return B.Gi},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ha){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e]},
I(d){return this.iF(0,0)},
tN(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r6(){return J.ie(D.jm.gan(this.a))},
jw(d,e){var x,w=new Int16Array(1),v=J.cAl(D.jm.gan(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.k_(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.H8.prototype={
aEq(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i_()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lK()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.H8(new Int32Array(C.cs(this.a)))},
gfa(d){return B.Gj},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.H8){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e]},
I(d){return this.iF(0,0)},
tN(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r6(){return J.ie(D.db.gan(this.a))},
jw(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aLX()
v.$flags&2&&C.I(v)
v[0]=w
e.ip($.cs6()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.H(x)}}
A.H9.prototype={
e6(d){return new A.H9(C.fX(this.a,!0,y.i))},
gfa(d){return B.Ge},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.H9){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iF(d,e){return this.a[e].I(0)},
I(d){return this.iF(0,0)},
r7(d){return this.a[0].r7(0)},
jw(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
t=$.aLX()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cs6()
e.ip(s[0])
t[0]=u.b
e.ip(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.H(x)}}
A.Of.prototype={
aEt(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i_()
t.$flags&2&&C.I(t)
t[0]=u
u=$.EJ()[0]
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Of(new Float32Array(C.cs(this.a)))},
gfa(d){return B.Gf},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Of){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
r6(){return J.ie(D.hg.gan(this.a))},
r7(d){return this.a[0]},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bkD(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.Oe.prototype={
aEo(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Sb()
w&2&&C.I(x)
x[v]=u}},
e6(d){return new A.Oe(new Float64Array(C.cs(this.a)))},
gfa(d){return B.Gg},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Oe){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
r7(d){return this.a[0]},
r6(){return J.ie(D.hh.gan(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bkE(w[x])},
k(d){var x=this.a
return x.length===1?C.H(x[0]):C.H(x)}}
A.Og.prototype={
e6(d){return new A.Og(new Uint8Array(C.cs(this.a)))},
gfa(d){return B.hW},
gv(d){return this.a.length},
r6(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Og){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jw(d,e){e.l_(this.a)},
k(d){return"<data>"}}
A.md.prototype={
P(){return"BmpCompression."+this.b}}
A.aOm.prototype={}
A.Fa.prototype={
a64(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.uY||x===B.uZ}else x=!0
if(x){x=q.as=d.a9()
w=A.cmY(x)
q.CW=w
v=D.i.fN(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.a9()
u=A.cmY(w)
q.cy=u
t=D.i.fN(w,u)
q.db=x?255/t:0
w=q.ax=d.a9()
u=A.cmY(w)
q.dx=u
s=D.i.fN(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.uZ){o=q.ay=d.a9()
x=A.cmY(o)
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
if(q.f<=8)q.bic(d)},
gIj(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbO(d){return Math.abs(this.c)},
bic(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ef(1,s.f)
s.ch=new A.u7(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.L(d.a,d.d++)
v=J.L(d.a,d.d++)
u=J.L(d.a,d.d++)
t=J.L(d.a,d.d++)
s.ch.KI(x,u,v,w,t)}},
b9V(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cr()
for(v=7;v>=0;--v)e.$4(D.i.mN(w,v)&1,0,0,0)
return}else if(x===2){w=d.cr()
for(v=6;v>=0;v-=2)e.$4(D.i.mN(w,v)&2,0,0,0)}else if(x===4){w=d.cr()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cr(),0,0,0)
return}}x=o.r
if(x===B.uY&&o.f===32){u=d.a9()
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
if(o.gIj())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.Cb){q=d.cr()
r=d.cr()
s=d.cr()
p=d.cr()
return e.$4(s,r,q,o.gIj()?255:p)}else if(t===24){q=d.cr()
r=d.cr()
return e.$4(d.cr(),r,q,255)}else if(t===16){u=d.aq()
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
if(o.gIj())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cl("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gc_(d){return this.b}}
A.Vk.prototype={
k0(d){var x,w=null
if(!A.ct_(A.d6(d,!1,w,0)))return w
x=A.d6(d,!1,w,0)
this.a=x
return this.b=A.cTB(x,w)},
jm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.na(f,f,f,f,0,B.bP,0,0)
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
else{if(v===2)s=B.f7
else if(v===4)s=B.f8
else s=B.aJ
r=s}q=x?f:e.ch
p=A.i5(f,f,r,0,B.bP,e.gbO(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbO(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.it(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dS(0,m,f)
if(h==null)h=new A.f8()
for(;n.a<i;)e.b9V(k,new A.aOl(n,g,i,e,h))}return p},
la(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
hq(d,e){return this.la(0,e,null)}}
A.aSa.prototype={}
A.aRK.prototype={}
A.aRO.prototype={}
A.ahC.prototype={}
A.akc.prototype={
IV(){return this.w},
q1(d,e,f,g,h){throw C.t(A.cl("B44 compression not yet supported."))},
Ef(d,e,f){return this.q1(d,e,f,null,null)},
k(d){return C.H(this.r)+" "+this.x}}
A.NL.prototype={
P(){return"ExrChannelType."+this.b}}
A.Gg.prototype={
P(){return"ExrChannelName."+this.b}}
A.ahD.prototype={
gb9M(){var x=this.c
x===$&&C.a()
return x},
aEg(d){var x=this,w=d.Js()
x.a=w
if(w.length===0)return
x.c=B.b68[d.a9()]
d.cr()
d.d+=3
x.f=d.a9()
x.r=d.a9()
w=x.a
if(w==="R"){x.w=!0
x.b=B.ahm}else if(w==="G"){x.w=!0
x.b=B.ahn}else if(w==="B"){x.w=!0
x.b=B.aho}else if(w==="A"){x.w=!0
x.b=B.ahp}else{x.w=!1
x.b=B.ahq}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cl("EXR Invalid pixel type: "+x.gb9M().k(0)))}}}
A.tC.prototype={
P(){return"ExrCompressorType."+this.b}}
A.aVn.prototype={
q1(d,e,f,g,h){throw C.t(A.cl("Unsupported compression type"))},
Ef(d,e,f){return this.q1(d,e,f,null,null)}}
A.b0x.prototype={}
A.ahE.prototype={}
A.ahF.prototype={
a66(d){var x,w,v,u,t=this,s=A.d6(d,!1,null,0)
if(s.a9()!==20000630)throw C.t(A.cl("File is not an OpenEXR image file."))
x=t.d=s.cr()
if(x!==2)throw C.t(A.cl("Cannot read version "+x+" image files."))
x=t.e=s.q_()
if((x&4294967289)>>>0!==0)throw C.t(A.cl("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cE9(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cE9(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cl("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a7)(x),++u)x[u].bib(s)
t.aZW(s)},
aZW(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a7)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b_5(u,d)
else t.b_3(u,d)}},
b_5(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
if(x)if(u.a9()!==s)throw C.t(A.cl("Invalid Image Data"))
k=u.a9()
j=u.a9()
u.a9()
u.a9()
i=u.it(u.a9())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.q1(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mn(h,0,f,0,!1)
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
switch(h.a){case 1:h=e.aq()
a8=$.i3
a9=(a8!=null?a8:A.iX())[h]
break
case 2:a9=e.aq()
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
if(b0==null)b0=new A.f8()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eM(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b_3(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cB(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.a9()!==3.141592653589793)throw C.t(A.cl("Invalid Image Data"))
n=t.a9()
m=$.i_()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lK()
m[0]=t.a9()
l=t.it(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.Ef(l,0,p)
m=n.length
k=new A.mn(n,0,Math.min(m,m),0,!1)}else k=l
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
switch(n.a){case 1:n=k.aq()
m=$.i3
a1=(m!=null?m:A.iX())[n]
break
case 2:a1=k.aq()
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
if(a2==null)a2=new A.f8()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eM(a0,p,a1,0,0)}}}++h;++p}}},
gc_(d){return this.a},
gbO(d){return this.b}}
A.Xi.prototype={
aEh(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.P(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.h9;!0;){t=a6.Js()
if(t.length===0)break
a6.Js()
s=a6.a9()
r=a6.it(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ahC(s))
switch(t){case"channels":for(;!0;){q=new A.ahD()
q.aEg(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.wF)u=B.h9
else u=p===B.wG?B.hP:B.hQ}else{o=q.c
o===$&&C.a()
if(o===B.wF){o=a1.w
n=a1.x
a3.m(0,p,new A.Ol(new Uint16Array(o*n),o,n,1))}else if(o===B.wG){o=a1.w
n=a1.x
a3.m(0,p,new A.Om(new Float32Array(o*n),o,n,1))}else if(o===B.EM){o=a1.w
n=a1.x
a3.m(0,p,new A.Oq(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.a9()
n=$.i_()
n.$flags&2&&C.I(n)
n[0]=o
o=$.EJ()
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
case"compression":a1.ax=B.b9t[J.L(r.a,r.d++)]
break
case"dataWindow":p=r.a9()
o=$.i_()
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
o=$.i_()
o.$flags&2&&C.I(o)
o[0]=p
$.lK()
o[0]=r.a9()
o[0]=r.a9()
o[0]=r.a9()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.a9()
o=$.i_()
o.$flags&2&&C.I(o)
o[0]=p
$.EJ()
break
case"screenWindowCenter":p=r.a9()
o=$.i_()
o.$flags&2&&C.I(o)
o[0]=p
$.EJ()
o[0]=r.a9()
break
case"screenWindowWidth":p=r.a9()
o=$.i_()
o.$flags&2&&C.I(o)
o[0]=p
$.EJ()
break
case"tiles":a1.dx=r.a9()
a1.dy=r.a9()
k=J.L(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.Js()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cl("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.i5(a2,a2,u,0,B.bP,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.df(a3,a3.r,a3.e,a3.$ti.i("df<1>"));x.A();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.awR(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aHA(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aHB(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a7h(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a7h(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aHx()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cCG(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.wf(v*w,new A.aVp(x,a1),!0,y.bk)}else{x=a1.x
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
x=A.cCG(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.IV()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fV(a1.x+x,x)
a1.ay=C.c([new Uint32Array(x-1)],y.w)}},
aHA(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Ma(w):u.Lx(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Ma(v):u.Lx(v))+1
break
default:throw C.t(A.cl("Unknown LevelMode format."))}return x},
aHB(d,e,f,g){var x,w,v,u=this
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
aHx(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a7h(d,e,f,g,h){var x,w,v,u,t,s,r=J.k2(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ef(1,v)
t=D.i.fV(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fV(s+g-1,g)}return r}}
A.akd.prototype={
bib(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a2w()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a2w()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b0y.prototype={
aEx(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.k2(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aDL()
u.y=s
w=u.w
w.toString
v=D.i.b5(w*u.x,2)
u.z=new Uint16Array(v)},
IV(){return this.x},
q1(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
r+=v*l*u}k=a4.aq()
j=a4.aq()
if(j>=8192)throw C.t(A.cl("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iD(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.L(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b04(i,d)
A.cWT(a4,a4.a9(),a3.z,r)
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
A.cWX(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aG4(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qx(!1,v*a3.x+73728)}v.a=0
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
return J.dO(D.U.gan(v.c),0,v.a)},
Ef(d,e,f){return this.q1(d,e,f,null,null)},
aG4(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b04(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aDL.prototype={}
A.b0z.prototype={
IV(){return this.x},
q1(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iC.zd(a0.h2()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qx(!1,f.x*d)}d.a=0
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
for(g=0;g<4;++g)f.y.b9(v[g])}break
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
for(g=0;g<2;++g)f.y.b9(v[g])}break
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
for(g=0;g<4;++g)f.y.b9(v[g])}break}}d=f.y
return J.dO(D.U.gan(d.c),0,d.a)},
Ef(d,e,f){return this.q1(d,e,f,null,null)}}
A.b0A.prototype={
IV(){return 1},
q1(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qx(!1,(h-d.d)*2)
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
u=$.oR()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pW()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.b9(J.L(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.b9(J.L(d.a,d.d++))}q=J.dO(D.U.gan(g.c),0,g.a)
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
Ef(d,e,f){return this.q1(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.ake.prototype={
IV(){return this.x},
q1(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iC.zd(d.h2())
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
Ef(d,e,f){return this.q1(d,e,f,null,null)},
k(d){return C.H(this.w)}}
A.aVo.prototype={
k0(d){var x=new A.ahF(C.c([],y.m))
x.a66(d)
return this.a=x},
jm(d){var x=this.a
if(x==null)return null
return x.c[d].b},
la(d,e,f){this.a=A.cWV(e)
return this.jm(0)}}
A.Y3.prototype={
bbO(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.m4(t)
r=w.m2(t)
q=w.m1(t)
p=w.nh(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a4_(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.u7(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.m4(u)
s=x.m2(u)
r=x.m1(u)
v.KI(u,t,s,r,u===q.c?0:255)}return v}}
A.Y4.prototype={
aEk(d){var x,w,v,u,t,s,r=this
r.a=d.aq()
r.b=d.aq()
r.c=d.aq()
r.d=d.aq()
x=d.cr()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cDn(D.i.ef(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.L(d.a,d.d++)
t=J.L(d.a,d.d++)
s=J.L(d.a,d.d++)
v.d.o5(w,u,t,s)}}r.x=d.d-d.b}}
A.akf.prototype={}
A.aiQ.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.aYN.prototype={
k0(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.d6(d,!1,null,0)
n.a=new A.aiQ(C.c([],y.b))
if(!n.aaa())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.L(s,t)
switch(x){case 44:w=n.afT()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Y3(t,s,r,new A.u7(new Uint8Array(C.cs(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.L(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iE(J.L(u.a,u.d++))==="NETSCAPE2.0"){q=J.L(u.a,u.d++)
p=J.L(u.a,u.d++)
if(q===3&&p===1)n.r=u.aq()}else n.NL()}else if(J.u(v,249)){u=n.f
u.toString
n.aZS(u)}else n.NL()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
aZS(d){var x,w,v,u=this
d.cr()
x=d.cr()
u.e=d.aq()
u.d=d.cr()
d.cr()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.L0(1,0)
if(J.L(w.a,w.d)===44){++d.d
v=u.afT()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.cXN(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jm(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aJR(v)},
la(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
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
if(t){v.mi(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.i5(a6,a6,B.aJ,0,B.bP,r,a6,0,1,l.a4_(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.U.gai(t)?t[0]:0
r=l.d
j=r.m4(t)
i=r.m2(t)
h=r.m1(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mq(0,new A.y_(t))}else if(t!==3){t=a9.a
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bbO(t.m4(e),t.m2(e),t.m1(e),t.nh(e)))
t=k.a
d=t==null?a6:J.ie(t.gan(t))
if(d==null){t=k.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.U.gan(new Uint8Array(0))
d=J.ie(t)}t=w.a
a0=t==null?a6:J.ie(t.gan(t))
if(a0==null){t=w.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.U.gan(new Uint8Array(0))
a0=J.ie(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gab(t);t.A();){a4=t.gU(t)
if(a4.gaI(a4)!==0){r=a4.gi6(a4)
q=a9.a
q===$&&C.a()
p=a4.giq(a4)
o=a9.b
o===$&&C.a()
k.tO(r+q,p+o,a4)}}v.mi(k)
w=k}return v},
afT(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.akf()
x.aEk(w);++this.f.d
this.NL()
return x},
aJR(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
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
s=A.i5(m,m,B.aJ,0,B.bP,w,m,0,1,t.a4_(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.am7[q];o<w;o+=B.b0S[q],++p){if(!n.aab(r))return s
n.ahr(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.aab(r))return s
n.ahr(s,o,t,r)}return s},
ahr(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eM(x,e,w,0,0)}},
aaa(){var x,w,v,u,t,s=this,r=s.f.iE(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.aq()
x=s.a
x.toString
x.b=s.f.aq()
w=s.f.cr()
x=s.a
x.toString
x.c=new A.y_(new Uint8Array(C.cs(C.c([s.f.cr()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cDn(D.i.ef(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.L(x.a,x.d++)
x=s.f
t=J.L(x.a,x.d++)
x=s.f
w=J.L(x.a,x.d++)
s.a.e.d.o5(v,u,t,w)}}s.a.toString
return!0},
aab(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aK3(d))return!1
if(x.as===0)x.NL()
return!0},
NL(){var x,w,v,u=this.f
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
aK3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aK2()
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
t=l.W8(v,s,t)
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
v=l.W8(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.W8(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aK2(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aGq()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.ev(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b4A[w]
t.at=D.i.fN(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
W8(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aGq(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cr()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.U.hi(u,1,1+t,v.f.iD(t).h2())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Oa.prototype={
P(){return"IcoType."+this.b}}
A.b_v.prototype={
gc_(){return 0},
gbO(){return 0}}
A.ajN.prototype={}
A.b_u.prototype={
gbO(d){return D.i.b5(A.Fa.prototype.gbO.call(this,0),2)},
gIj(){return!(this.d===40&&this.f===32)&&A.Fa.prototype.gIj.call(this)}}
A.ajM.prototype={
k0(d){var x=A.d6(d,!1,null,0)
this.a=x
return this.b=A.cDG(x)},
la(d,e,f){var x,w,v,u=this
if(u.k0(e)==null)return null
x=u.b.e.length
if(x===1)return u.jm(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jm(v)
if(f==null)continue
if(w==null){f.w=B.bP
w=f}else w.mi(f)}return w},
jm(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aM8(x,a7,a7+v)
t=new A.a02(A.cuA())
y.D.a(u)
if(t.Dn(u))return t.hq(0,u)
s=A.qx(!1,14)
s.k_(19778)
s.ip(v)
s.ip(0)
s.ip(0)
a7=A.d6(u,!1,a6,0)
x=A.cAX(A.d6(J.dO(D.U.gan(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.a9()
q=a7.a9()
p=$.i_()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lK()
o=q[0]
p[0]=a7.a9()
q=q[0]
n=a7.aq()
m=a7.aq()
l=B.Rc[a7.a9()]
a7.a9()
p[0]=a7.a9()
p[0]=a7.a9()
p=a7.a9()
a7.a9()
k=new A.b_u(x,o,q,r,n,m,l,p,v)
k.a64(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ef(1,m):40+4*p
x.b=j
s.a-=4
s.ip(j)
i=A.d6(u,!1,a6,0)
h=new A.aSa(!0)
h.a=i
h.b=k
g=h.jm(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b5(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b5(A.Fa.prototype.gbO.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.it(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dS(0,a0,a6)
if(a2==null)a2=new A.f8()
for(a3=0;a3<o;){a4=J.L(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.ev(1,a5))>>>0!==0)a2.saI(0,0)
a2.A();++a3;--a5}}}return g}}
A.aeb.prototype={}
A.GT.prototype={}
A.GU.prototype={}
A.Ym.prototype={}
A.b0W.prototype={}
A.Ci.prototype={}
A.b0Y.prototype={
aqP(d){var x,w,v,u,t,s=this,r=A.d6(d,!0,null,0)
s.a=r
x=r.L0(2,0)
if(J.L(x.a,x.d)!==255||J.L(x.a,x.d+1)!==216)return!1
if(s.u6()!==216)return!1
w=s.u6()
v=!1
u=!1
while(!0){if(w!==217){r=s.a
r=r.d<r.c}else r=!1
if(!r)break
t=s.a.aq()
if(t<2)break
r=s.a
r.d=r.d+(t-2)
switch(w){case 192:case 193:case 194:v=!0
break
case 218:u=!0
break}w=s.u6()}return v&&u},
bi8(d){var x,w,v,u,t,s,r,q=this
q.a=A.d6(d,!0,null,0)
if(q.u6()!==216)return null
x=new A.b11()
w=q.u6()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.aq()
if(s<2)C.aK(A.cl("Invalid Block"))
t=q.a
d=t.it(s-2)
t.d=t.d+(d.c-d.d)
q.ae7(w,d)
v=!0
break
case 218:q.afS()
u=!0
break
default:q.afS()
break}w=q.u6()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.av(q.x)
return v&&u?x:t},
mG(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.d6(e,!0,null,0)
p.aZL()
if(p.x.length!==1)throw C.t(A.cl("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aGw(u,t)
v=v===1&&s===2?1:0
x.push(new A.aeb(u,v,r===1&&q===2?1:0))}},
aZL(){var x,w,v,u,t,s=this
if(s.u6()!==216)throw C.t(A.cl("Start Of Image marker not found."))
x=s.u6()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.aq()
if(v<2)C.aK(A.cl("Invalid Block"))
w=s.a
u=w.it(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.aZM(x,u)
break
case 219:s.aZQ(u)
break
case 192:case 193:case 194:s.ae7(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cl("Unhandled frame type "+D.i.jv(x,16)))
case 196:s.aZP(u)
break
case 221:s.e=u.aq()
break
case 218:s.b_2(u)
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
break}x=s.u6()}},
afS(){var x,w=this.a
w===$&&C.a()
x=w.aq()
if(x<2)throw C.t(A.cl("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
u6(){var x,w=this,v=w.a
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
aZR(d){if(d.a9()!==1165519206)return
if(d.aq()!==0)return
this.r.mG(0,d)},
aZM(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.L(x.a,x.d)===74){x=s
if(J.L(x.a,x.d+1)===70){x=s
if(J.L(x.a,x.d+2)===73){x=s
if(J.L(x.a,x.d+3)===70){x=s
x=J.L(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b12()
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
s.L0(14+3*w*v,14)}}else if(d===225)t.aZR(s)
else if(d===238){x=s
w=!1
if(J.L(x.a,x.d)===65){x=s
if(J.L(x.a,x.d+1)===100){x=s
if(J.L(x.a,x.d+2)===111){x=s
if(J.L(x.a,x.d+3)===98){x=s
if(J.L(x.a,x.d+4)===101){x=s
x=J.L(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b0W()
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
x.d=J.L(w.a,w.d+11)}}else if(d===254)try{s.bif()}catch(u){C.bO(u)}},
aZQ(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.L(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cl("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.aq():J.L(d.a,d.d++)
p=B.rA[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cl("Bad length for DQT block"))},
ae7(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cl("Duplicate JPG frame data found."))
x=q.d=new A.ako(C.P(y.p,y.c),C.c([],y.t))
x.b=d===194
x.c=e.cr()
x=q.d
x.toString
x.d=e.aq()
x=q.d
x.toString
x.e=e.aq()
w=e.cr()
for(x=q.w,v=0;v<w;++v){u=J.L(e.a,e.d++)
t=J.L(e.a,e.d++)
s=D.i.Y(t,4)
r=J.L(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.Ci(s&15,t&15,x,r))}q.d.n8()
q.x.push(q.d)},
aZP(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.L(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.L(d.a,d.d++)
q+=r[p]}o=d.it(q)
d.d=d.d+(o.c-o.d)
n=o.h2()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aGD(r,n)}},
b_2(d){var x,w,v,u,t,s,r,q=this,p=d.cr()
if(p<1||p>4)throw C.t(A.cl("Invalid SOS block"))
x=C.wf(p,new A.b1_(q,d),!0,y.c)
w=d.cr()
v=d.cr()
u=d.cr()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.akp(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.mZ(0)},
aGD(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.c([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Sz(C.c([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.Ym(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.c([],x)
p=new A.Sz(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.GU(s)}++v}++u
if(u<m){s=C.c([],x)
p=new A.Sz(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.GU(s)
w=p}}return n[0].a},
aGw(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.c5(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dg3(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.Sz.prototype={}
A.ako.prototype={
n8(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.G(x).i("df<1>"),v=new C.df(x,x.r,x.e,w);v.A();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.ho(v/8/g.f)
v=g.d
v.toString
g.x=D.k.ho(v/8/g.r)
for(w=new C.df(x,x.r,x.e,w),v=y.k,t=y.q;w.A();){s=x.h(0,w.d)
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
A.b11.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.b12.prototype={}
A.akp.prototype={
mZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaJL():h.gaJN()
else x=h.at===0?h.gaJC():h.gaJE()
else x=h.gaJI()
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aJS(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.L(w.a,w.d)
i=J.L(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
yG(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.mN(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cr()
w.ay=x
if(x===255)if(v.cr()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
FZ(d){var x,w=new A.GU(d)
for(;x=this.yG(),x!=null;){if(w instanceof A.GU)w=w.a[x]
if(w instanceof A.Ym)return w.a}return null},
XS(d){var x,w
for(x=0;d>0;){w=this.yG()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
Gp(d){var x
if(d==null)return 0
if(d===1)return this.yG()===1?1:-1
x=this.XS(d)
if(x==null)return 0
if(x>=D.i.ev(1,d-1))return x
return x+D.i.ef(-1,d)+1},
aJJ(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.FZ(q)
w=x===0?0:r.Gp(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.FZ(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.Gp(t)
e[B.rA[v]]=t;++v}},
aJM(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.FZ(v)
w=x===0?0:D.i.ef(this.Gp(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aJO(d,e){var x=e[0],w=this.yG()
w.toString
w=D.i.ef(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aJD(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.FZ(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.XS(s)
o.toString
p.CW=o+D.i.ef(1,s)-1
break}x+=16
continue}x+=s
r=B.rA[x]
u=p.Gp(t)
q=D.i.ef(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aJF(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.rA[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.FZ(t)
if(s==null)throw C.t(A.cl("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.XS(v)
t.toString
p.CW=t+D.i.ef(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cl("invalid ACn encoding"))
p.cy=p.Gp(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.yG()
t.toString
t=D.i.ef(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.yG()
q.toString
q=D.i.ef(q,x)
w&2&&C.I(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ef(t,x)
w&2&&C.I(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.yG()
q.toString
q=D.i.ef(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aJS(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fV(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.OR.prototype={
k0(d){A.d6(d,!0,null,0)
return A.b0Z().bi8(d)},
la(d,e,f){var x=A.b0Z()
x.mG(0,e)
if(x.x.length!==1)throw C.t(A.cl("only single frame JPEGs supported"))
return A.ddX(x)},
hq(d,e){return this.la(0,e,null)}}
A.PI.prototype={
P(){return"PngDisposeMode."+this.b}}
A.a01.prototype={
P(){return"PngBlendMode."+this.b}}
A.a03.prototype={}
A.akg.prototype={}
A.CP.prototype={
P(){return"PngFilterType."+this.b}}
A.baf.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.b0B.prototype={}
A.a02.prototype={
Dn(d){var x,w=A.d6(d,!0,null,0).iD(8)
for(x=0;x<8;++x)if(J.L(w.a,w.d+x)!==B.Rs[x])return!1
return!0},
k0(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.d6(b4,!0,b2,0)
b1.d=b3
x=b3.iD(8)
for(w=0;w<8;++w)if(J.L(x.a,x.d+w)!==B.Rs[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.a9()
n=b1.d.iE(4)
switch(n){case"tEXt":q=b1.d
m=q.it(o)
q.d=q.d+(m.c-m.d)
l=m.h2()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.ek.hq(0,new Uint8Array(l.subarray(0,C.uR(0,w,k)))),D.ek.hq(0,new Uint8Array(l.subarray(q,C.uR(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.it(o)
q.d=q.d+(m.c-m.d)
j=A.cB(m,b2,0)
j.a9()
j.a9()
J.L(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.it(o)
q.d=q.d+(m.c-m.d)
i=A.cB(m,b2,0)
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
break}if(b1.d.a9()!==A.xC(h,A.xC(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.it(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h2()
if(b1.d.a9()!==A.xC(s.a(b3.w),A.xC(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.it(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h2()
g=b1.d.a9()
q=b3.x
q.toString
if(g!==A.xC(q,A.xC(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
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
a1=b1.d.aq()
a2=b1.d.aq()
q=b1.d
a3=J.L(q.a,q.d++)
q=b1.d
a4=J.L(q.a,q.d++)
q=B.aDJ[a3]
a5=B.b8D[a4]
v.push(new A.akg(C.c([],u),f,e,d,a0,a1,a2,q,a5))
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
if(q!=null){q=D.U.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.Fw(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ae5(q)}}else if(q===0||q===4){b1.d.aq()
o-=2}else if(q===2||q===6){q=b1.d
q.aq()
q.aq()
q.aq()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Js()
q=b1.d
J.L(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.it(o-(q.length+2))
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
r=a9.d.iE(4)
b6=a9.d
q=b6.it(s)
b6.d=b6.d+(q.c-q.d)
p=q.h2()
u+=p.length
w.push(p)
if(a9.d.a9()!==A.xC(p,A.xC(new C.cc(r),0)))throw C.t(A.cl("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a7)(w),++n){p=w[n]
J.cAv(b1,o,p)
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
b6.iE(4)
b6.d+=4
b6=a9.d
q=b6.it(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h2()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a7)(w),++n){p=w[n]
J.cAv(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iC.zd(b1)}catch(k){return b0}j=A.d6(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.u7(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.KI(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.ev(1,b5)
b6=new Uint8Array(h*4)
i=new A.u7(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.KI(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eH
else if(b5===2)a5=B.f7
else{if(b5===4)b6=B.f8
else b6=b5===16?B.cR:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.i5(b0,b0,a5,0,B.bP,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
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
a9.yE(j,a6,0,1,1,2,b3,b4>>>1)}else a9.aYU(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.Yo(b2.Q,B.x_,b5)
b2=b2.ax
if(b2.a!==0)a6.b67(b2)
return a6},
la(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.k0(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jm(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jm(s)
if(r==null)continue
if(t==null||u==null){t=r.a_j(r.gnX())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a2M}else o=!1
if(o){q=a0.f
r.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
t.mi(r)
u=r
continue}i=t.x
u=A.BU((i===$?t.x=C.c([],v):i)[q],!1,!1)
h=p.w
if(h===B.a2O){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Fw(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.ddz(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a2P&&s>1){i=t.x
if(i===$)i=t.x=C.c([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cxS(u,i[s-2],B.uX,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a2N?B.uX:B.uW
u=A.cxS(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mi(u)}return t},
hq(d,e){return this.la(0,e,null)},
yE(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.c([null,null],y.e)
s=C.c([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.QJ[J.L(a0.a,a0.d++)]
m=a0.it(u)
a0.d=a0.d+(m.c-m.d)
d=m.h2()
t[o]=d
o=1-o
f.agS(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mn(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ae8(k,s)
l=a1.a
l=l==null?null:l.dS(j,q,null)
f.Yj(l==null?new A.f8():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.Yj(a1.jL(j+g,l),s)}}},
aYU(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c5(t,0,!1,y.p)
q=C.c([r,r],y.S)
p=C.c([0,0,0,0],y.t)
f=a0.a
o=f.gab(f)
o.A()
for(n=0,m=0;n<u;++n,m=j){l=B.QJ[J.L(d.a,d.d++)]
k=d.it(t)
d.d=d.d+(k.c-k.d)
f=k.h2()
q[m]=f
j=1-m
g.agS(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mn(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ae8(i,p)
g.Yj(o.gU(o),p)
o.A()}}},
agS(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
if(e===16)return d.aq()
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
ae8(d,e){var x=this,w=x.a,v=w.d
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
Yj(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hF(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcf():0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hF(w,x,v,d.gcf())
return}}d.jN(w,x,v)
return
case 3:d.se_(0,e[0])
return
case 4:d.jN(e[0],e[1],0)
return
case 6:d.hF(e[0],e[1],e[2],e[3])
return}throw C.t(A.cl("Invalid color type: "+p+"."))}}
A.CQ.prototype={
P(){return"PnmFormat."+this.b}}
A.IZ.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.bag.prototype={
Dn(d){var x
this.b=A.d6(d,!1,null,0)
x=this.Ml()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
la(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
k0(d){var x,w,v=this
v.b=A.d6(d,!1,null,0)
x=v.Ml()
if(x==="P1"){w=v.a=new A.IZ(B.nd)
w.e=B.a2Q}else if(x==="P2"){w=v.a=new A.IZ(B.nd)
w.e=B.a2R}else if(x==="P5"){w=v.a=new A.IZ(B.nd)
w.e=B.zL}else if(x==="P3"){w=v.a=new A.IZ(B.nd)
w.e=B.a2S}else if(x==="P6"){w=v.a=new A.IZ(B.nd)
w.e=B.zM}else return v.b=null
w.a=v.Gk()
w=v.a
w.toString
w.b=v.Gk()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jm(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a2Q){x=q.a
w=A.i5(r,r,B.eH,0,B.bP,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gab(q);q.A();){v=q.gU(q)
if(s.Ml()==="1")v.jN(1,1,1)
else v.jN(0,0,0)}return w}else if(x===B.a2R||x===B.zL){u=s.Gk()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i5(r,r,s.ami(u),0,B.bP,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gab(q);q.A();){v=q.gU(q)
t=s.Nm(s.a.e,u)
v.jN(t,t,t)}return w}else if(x===B.a2S||x===B.zM){u=s.Gk()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i5(r,r,s.ami(u),0,B.bP,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gab(q);q.A();)q.gU(q).jN(s.Nm(s.a.e,u),s.Nm(s.a.e,u),s.Nm(s.a.e,u))
return w}return r},
ami(d){if(d>255)return B.cR
if(d>15)return B.aJ
if(d>3)return B.f8
if(d>1)return B.f7
return B.eH},
Nm(d,e){if(d===B.zL||d===B.zM)return this.b.cr()
return this.Gk()},
Gk(){var x,w,v=this.Ml()
if(J.bL(v)===0)return 0
try{x=C.fc(v,null,null)
return x}catch(w){return 0}},
Ml(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.h0(x,0)
w=D.q.f1(t.bie())
if(w.length===0)return""
for(;D.q.cO(w,"#");)w=D.q.f1(this.b.apw(70))
t=y.U
v=C.a5(new C.b2(C.c(w.split(" "),y.T),new A.bah(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.q.cO(v[u],"#")){D.h.sv(v,u)
break}D.h.H(x,v)
if(x.length===0)return""
return D.h.h0(x,0)}}
A.apa.prototype={}
A.apb.prototype={}
A.wD.prototype={}
A.apd.prototype={}
A.ape.prototype={}
A.aph.prototype={}
A.api.prototype={}
A.a0f.prototype={}
A.apg.prototype={}
A.bb_.prototype={
aEM(d){var x,w,v,u,t=this
d.aq()
d.aq()
d.aq()
d.aq()
x=D.i.b5(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.aq()
v.$flags&2&&C.I(v)
v[w]=u
u=t.f
v=d.aq()
u.$flags&2&&C.I(u)
u[w]=v
v=t.r
u=d.aq()
v.$flags&2&&C.I(v)
v[w]=u
u=t.w
v=d.aq()
u.$flags&2&&C.I(u)
u[w]=v}}}}
A.PR.prototype={
apv(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.aq()
switch(h){case 0:g.toString
this.b_1(d,e,f,g)
break
case 1:if(i==null)i=this.aZZ(d,f)
g.toString
this.b_0(d,e,f,g,i,j)
break
default:throw C.t(A.cl("Unsupported compression: "+h))}},
bid(d,e,f,g){return this.apv(d,e,f,g,null,null,0)},
aZZ(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.aq()
return w},
b_1(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.U.j3(x,0,w,255)
return}this.c=d.iD(w).h2()},
b_0(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.U.j3(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.it(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aJX(s,x,v)
v+=e}},
aJX(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.L(t,u)
t=$.oR()
t.$flags&2&&C.I(t)
t[0]=u
s=$.pW()[0]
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
A.ue.prototype={
P(){return"PsdColorMode."+this.b}}
A.bb1.prototype={
aEN(d){var x,w,v=this
v.as=A.d6(d,!0,null,0)
v.aZh()
if(v.c!==943870035)return
x=v.as.a9()
v.as.iD(x)
x=v.as.a9()
v.at=v.as.iD(x)
x=v.as.a9()
v.ax=v.as.iD(x)
w=v.as
v.ay=w.iD(w.c-w.d)},
mZ(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.aZX()
w.aZY()
w.b__()
w.ay=w.ax=w.at=w.as=null
return!0},
akP(){if(!this.mZ(0))return null
return this.biQ()},
biQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.i5(e,e,B.aJ,0,B.bP,f.b,e,0,4,e,B.aJ,d,!1)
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
if(m==null)m=new A.f8()
l=D.k.I(m.gaz(m))
k=D.k.I(m.gaK())
j=D.k.I(m.gaL(m))
i=D.k.I(m.gaI(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dS(n+o,q,e)
if(g==null)g=new A.f8()
f.aGe(D.k.I(g.gaz(g)),D.k.I(g.gaK()),D.k.I(g.gaL(g)),D.k.I(g.gaI(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aGe(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bb2(d,h)
v=A.bb2(e,i)
w=A.bb2(f,j)
x=k
break
case 1818391150:u=A.bb4(d,h)
v=A.bb4(e,i)
w=A.bb4(f,j)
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
case 1935897198:u=A.cvt(d,h)
v=A.cvt(e,i)
w=A.cvt(f,j)
x=k
break
case 1684633120:u=A.bb3(d,h)
v=A.bb3(e,i)
w=A.bb3(f,j)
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
case 1870030194:u=A.cvr(d,h,g,k)
v=A.cvr(e,i,g,k)
w=A.cvr(f,j,g,k)
x=k
break
case 1934387572:u=A.cvu(d,h)
v=A.cvu(e,i)
w=A.cvu(f,j)
x=k
break
case 1749838196:u=A.cvp(d,h)
v=A.cvp(e,i)
w=A.cvp(f,j)
x=k
break
case 1984719220:u=A.cvv(d,h)
v=A.cvv(e,i)
w=A.cvv(f,j)
x=k
break
case 1816947060:u=A.cvq(d,h)
v=A.cvq(e,i)
w=A.cvq(f,j)
x=k
break
case 1884055924:u=A.cvs(d,h)
v=A.cvs(e,i)
w=A.cvs(f,j)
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
case 1936553316:u=A.cvo(d,h)
v=A.cvo(e,i)
w=A.cvo(f,j)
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
n.saK(D.k.I(e*t+v*s))
n.saL(0,D.k.I(f*t+w*s))
n.saI(0,D.k.I(g*t+x*s))},
aZh(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.a9()
u=v.as.aq()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iD(6)
for(w=0;w<6;++w)if(J.L(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.aq()
v.b=v.as.a9()
v.a=v.as.a9()
v.f=v.as.aq()
v.r=B.bgX[v.as.aq()]},
aZX(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.a9()
v=s.at.aq()
x=s.at
u=J.L(x.a,x.d++)
s.at.iE(u)
if((u&1)===0)++s.at.d
u=s.at.a9()
x=s.at
t=x.it(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.apc())}},
aZY(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.a9()
if((x&1)!==0)++x
w=o.ax.iD(x)
n=y.l
o.w=C.c([],n)
if(x>0){v=w.aq()
u=$.oQ()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pV()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.apf(C.P(v,u),C.c([],n),C.c([],s))
q.aEO(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bi7(w,o)
x=o.ax.a9()
p=o.ax.iD(x)
if(x>0){p.aq()
p.aq()
p.aq()
p.aq()
p.aq()
p.aq()
p.cr()}},
b__(){var x,w,v,u,t,s,r=this,q=r.ay
q.d=q.b
x=q.aq()
if(x===1){q=r.b
w=r.e
w===$&&C.a()
v=q*w
u=new Uint16Array(v)
for(t=0;t<v;++t)u[t]=r.ay.aq()}else u=null
r.x=C.c([],y.X)
t=0
while(!0){q=r.e
q===$&&C.a()
if(!(t<q))break
q=r.x
w=r.ay
w.toString
s=t===3?-1:t
s=new A.PR(s)
s.apv(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cG9(r.r,r.f,r.a,r.b,r.x)},
gc_(d){return this.a},
gbO(d){return this.b}}
A.apc.prototype={}
A.apf.prototype={
aEO(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.a9(),a0=$.i_()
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
x=a1.aq()
for(w=0;w<x;++w){d=a1.aq()
a0=$.oQ()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.pV()[0]
a1.a9()
e.as.push(new A.PR(v))}u=a1.a9()
if(u!==943868237)throw C.t(A.cl("Invalid PSD layer signature: "+D.i.jv(u,16)))
e.r=a1.a9()
e.w=a1.cr()
a1.cr()
e.y=a1.cr()
if(a1.cr()!==0)throw C.t(A.cl("Invalid PSD layer data"))
t=a1.a9()
s=a1.iD(t)
if(t>0){t=s.a9()
if(t>0){r=s.iD(t)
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
if(t>0)new A.bb_().aEM(s.iD(t))
t=s.cr()
s.iE(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.a9()
if(u!==943868237)throw C.t(A.cl("PSD invalid signature for layer additional data: "+D.i.jv(u,16)))
n=s.iE(4)
t=s.a9()
m=s.it(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d16(n,m))
if(n==="lrFX"){k=A.cB(o.a(a0.h(0,"lrFX")).b,null,0)
k.aq()
j=k.aq()
for(i=0;i<j;++i){k.iE(4)
h=k.iE(4)
g=k.a9()
if(h==="dsdw"){f=new A.apb()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.a9()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.iE(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}else if(h==="isdw"){f=new A.ape()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.a9()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.iE(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}else if(h==="oglw"){f=new A.aph()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.iE(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}}else if(h==="iglw"){f=new A.apd()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.iE(8)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){J.L(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}}else if(h==="bevl"){f=new A.apa()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.iE(8)
k.iE(8)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
J.L(k.a,k.d++)
if(f.a===2){k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}}else if(h==="sofi"){f=new A.api()
p.push(f)
f.a=k.a9()
k.iE(4)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
J.L(k.a,k.d++)
J.L(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}else k.d+=g}}}}},
bi7(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bid(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cG9(w,v,u,t,x)}}
A.PS.prototype={}
A.bb0.prototype={
la(d,e,f){var x,w,v,u=null,t=A.cvn(e)
this.a=t
x=1
if(x===1){t=t.akP()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.akP()
if(f==null)continue
if(w==null){f.w=B.ahX
w=f}else w.mi(f)}return w},
k0(d){return this.a=A.cvn(d)}}
A.a0h.prototype={}
A.uf.prototype={
aX(d,e){return new A.uf(this.a*e,this.b*e,this.c*e)},
al(d,e){return new A.uf(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.uf(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lt.prototype={
aX(d,e){var x=this
return new A.lt(x.a*e,x.b*e,x.c*e,x.d*e)},
al(d,e){var x=this
return new A.lt(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.lt(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a0g.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.PT.prototype={
gbO(d){return this.f},
gc_(d){return this.r}}
A.apj.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.rx.prototype={
sHs(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
K5(){var x=this.e,w=this.d
if(x)return new A.uf(B.fD[w>>>9],B.fD[w>>>4&31],B.eO[w&15])
else return new A.uf(B.eO[w>>>7&15],B.eO[w>>>3&15],B.rw[w&7])},
K7(){var x=this.e,w=this.d
if(x)return new A.lt(B.fD[w>>>9],B.fD[w>>>4&31],B.eO[w&15],255)
else return new A.lt(B.eO[w>>>7&15],B.eO[w>>>3&15],B.rw[w&7],B.rw[w>>>11&7])},
K6(){var x=this.r,w=this.f
if(x)return new A.uf(B.fD[w>>>10],B.fD[w>>>5&31],B.fD[w&31])
else return new A.uf(B.eO[w>>>8&15],B.eO[w>>>4&15],B.eO[w&15])},
K8(){var x=this.r,w=this.f
if(x)return new A.lt(B.fD[w>>>10],B.fD[w>>>5&31],B.fD[w&31],255)
else return new A.lt(B.eO[w>>>8&15],B.eO[w>>>4&15],B.eO[w&15],B.rw[w>>>12&7])},
FJ(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
rK(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sHs(x.FJ())
x.d=w>>>1&16383
x.sHs(x.FJ())
x.e=(w>>>15&1)===1
x.sHs(x.FJ())
x.f=w>>>16&32767
x.sHs(x.FJ())
x.r=(w>>>31&1)===1
x.sHs(x.FJ())}}
A.bb6.prototype={
k0(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aJH(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aJW(d)
if(x!=null){w.a=d
return w.b=x}x=w.aJU(d)
if(x!=null){w.a=d
return w.b=x}return null},
aJW(d){var x,w,v=A.d6(d,!1,null,0)
if(v.a9()!==52)return null
if(v.a9()!==55727696)return null
x=C.c([0,0,0,0],y.t)
w=new A.PT(x)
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
aJU(d){var x,w,v=A.d6(d,!1,null,0)
if(v.a9()!==52)return null
x=new A.a0g()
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
aJH(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.d6(d,!1,r,0)
if(p.a9()!==0)return r
x=new A.apj()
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
if((D.i.ef(64,s)&q)>>>0!==0){u=D.i.ef(16,t)
v=1
break}if((D.i.ef(128,s)&q)>>>0!==0){u=D.i.ef(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jm(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.apj){u=u.a
x=v.b
x=x.gbO(x)
w=v.a
w.toString
return v.Vm(u,x,w)}else if(u instanceof A.a0g){u=v.a
u.toString
return v.aJT(u)}else if(u instanceof A.PT){u=v.a
u.toString
return v.aJV(u)}return null},
la(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
aJT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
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
switch(x.d&255){case 16:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
q=J.L(w.a,w.d++)
p=J.L(w.a,w.d++)
r.saz(0,p&240)
r.saK((p&15)<<4)
r.saL(0,q&240)
r.saI(0,(q&15)<<4)}return s
case 17:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
o=w.aq()
n=(o&1)!==0?255:0
r.saz(0,o>>>8&248)
r.saK(o>>>3&248)
r.saL(0,(o&62)<<2)
r.saI(0,n)}return s
case 18:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
r.saz(0,J.L(w.a,w.d++))
r.saK(J.L(w.a,w.d++))
r.saL(0,J.L(w.a,w.d++))
r.saI(0,J.L(w.a,w.d++))}return s
case 19:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
o=w.aq()
r.saz(0,o>>>8&248)
r.saK(o>>>3&252)
r.saL(0,(o&31)<<3)}return s
case 20:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
o=w.aq()
r.saz(0,(o&31)<<3)
r.saK(o>>>2&248)
r.saL(0,o>>>7&248)}return s
case 21:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
r.saz(0,J.L(w.a,w.d++))
r.saK(J.L(w.a,w.d++))
r.saL(0,J.L(w.a,w.d++))}return s
case 22:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();)x.gU(x).saz(0,J.L(w.a,w.d++))
return s
case 23:s=A.i5(k,k,B.aJ,0,B.bP,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gab(x);x.A();){r=x.gU(x)
n=J.L(w.a,w.d++)
m=J.L(w.a,w.d++)
r.saz(0,m)
r.saK(m)
r.saL(0,m)
r.saI(0,n)}return s
case 24:return k
case 25:return x.y===0?l.a8H(u,t,w.h2()):l.Vm(u,t,w.h2())}return k},
aJV(d){var x,w,v,u=this
if(!(u.b instanceof A.PT))return null
x=A.d6(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a8H(v.r,v.f,x.h2())
case 3:return u.Vm(v.r,v.f,x.h2())}return null},
a8H(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.i5(b5,b5,B.aJ,0,B.bP,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.oS(D.U.gan(c7),0,null),c0=new A.rx(b9),c1=new A.rx(J.oS(D.U.gan(c7),0,null)),c2=new A.rx(J.oS(D.U.gan(c7),0,null)),c3=new A.rx(J.oS(D.U.gan(c7),0,null)),c4=new A.rx(J.oS(D.U.gan(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.zh(v,x)<<1>>>0
c0.rK(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.zh(l,p)<<1>>>0
c1.rK(0)
c2.b=A.zh(k,p)<<1>>>0
c2.rK(0)
c3.b=A.zh(l,o)<<1>>>0
c3.rK(0)
c4.b=A.zh(k,o)<<1>>>0
c4.rK(0)
j=c1.K5()
i=B.dD[r][0]
h=c2.K5()
g=B.dD[r][1]
f=c3.K5()
e=B.dD[r][2]
d=c4.K5()
a0=B.dD[r][3]
a1=c1.K6()
a2=B.dD[r][0]
a3=c2.K6()
a4=B.dD[r][1]
a5=c3.K6()
a6=B.dD[r][2]
a7=c4.K6()
a8=B.dD[r][3]
a9=B.PE[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eM(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Vm(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.i5(a4,a4,B.aJ,0,B.bP,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.oS(D.U.gan(b6),0,null),a9=new A.rx(a8),b0=new A.rx(J.oS(D.U.gan(b6),0,null)),b1=new A.rx(J.oS(D.U.gan(b6),0,null)),b2=new A.rx(J.oS(D.U.gan(b6),0,null)),b3=new A.rx(J.oS(D.U.gan(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.zh(v,x)<<1>>>0
a9.rK(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.zh(l,p)<<1>>>0
b0.rK(0)
b1.b=A.zh(k,p)<<1>>>0
b1.rK(0)
b2.b=A.zh(l,o)<<1>>>0
b2.rK(0)
b3.b=A.zh(k,o)<<1>>>0
b3.rK(0)
j=b0.K7()
i=B.dD[r][0]
h=b1.K7()
g=B.dD[r][1]
g=new A.lt(j.a*i,j.b*i,j.c*i,j.d*i).al(0,new A.lt(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.K7()
i=B.dD[r][2]
i=g.al(0,new A.lt(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.K7()
g=B.dD[r][3]
f=i.al(0,new A.lt(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.K8()
h=B.dD[r][0]
i=b1.K8()
j=B.dD[r][1]
j=new A.lt(g.a*h,g.b*h,g.c*h,g.d*h).al(0,new A.lt(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.K8()
h=B.dD[r][2]
h=j.al(0,new A.lt(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.K8()
j=B.dD[r][3]
e=h.al(0,new A.lt(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.PE[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jM(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.asZ.prototype={
mG(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cr()
w.b=e.cr()
x=e.cr()
w.c=x<12?B.b9J[x]:B.u2
e.aq()
w.e=e.aq()
w.f=e.cr()
e.aq()
e.aq()
w.x=e.aq()
w.y=e.aq()
w.z=e.cr()
w.Q=e.cr()},
ao5(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.io||w===B.ip){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc_(d){return this.x},
gbO(d){return this.y}}
A.ov.prototype={
P(){return"TgaImageType."+this.b}}
A.bjG.prototype={
la(d,e,f){if(this.k0(e)==null)return null
return this.jm(0)},
k0(d){var x,w,v,u,t=this
t.a=new A.asZ(B.u2)
x=A.d6(d,!1,null,0)
t.b=x
w=x.iD(18)
t.a.mG(0,w)
x=t.a
if(!x.ao5())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.io||u===B.ip)x.as=v.iD(x.e*D.i.Y(x.f,3)).h2()
x=t.a
x.ax=t.b.d
return x},
jm(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a4U)return x.a8G()
else if(w===B.a4T||w===B.ip)return x.aJZ()
else if(w===B.io)return x.a8G()
return null},
a8C(d,e){var x,w,v,u,t,s,r,q=this,p=A.d6(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.aq()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rp(s,w)
e.ro(s,v)
e.rn(s,u)
e.rm(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.L(p.a,p.d++)
v=J.L(p.a,p.d++)
w=J.L(p.a,p.d++)
t=r?J.L(p.a,p.d++):255
e.rp(s,w)
e.ro(s,v)
e.rn(s,u)
e.rm(s,t)}}},
aJZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.i5(i,i,B.aJ,0,B.bP,a0,i,0,a1,i,B.aJ,d,h===B.io||h===B.ip)
h=x.a
if((h==null?i:h.geD())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geD()
d.toString
j.a8C(h,d)}w=x.gc_(0)
v=x.gbO(0)-1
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
if(d!=null)d.lu(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{d=j.b
if(f){n=d.aq()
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
if(d!=null)d.lu(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.aq()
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
a8G(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.io||u===B.ip){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.i5(h,h,B.aJ,0,B.bP,t,h,0,s,h,B.aJ,u,x===B.io||x===B.ip)
x=i.a
u=x.c
if(u===B.io||u===B.ip){x=x.as
x.toString
u=r.a
u=u==null?h:u.geD()
u.toString
i.a8C(x,u)}if(w===8)for(q=r.gbO(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.L(g.a,g.d++)
g=r.a
if(g!=null)g.lu(p,q,o);++p}}else if(g)for(q=r.gbO(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.aq()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jM(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbO(0)-1;q>=0;--q){p=0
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
A.bjS.prototype={
iC(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cr()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.ev(w,v)+(t.b&B.mA[v])
d-=v
t.c=8
t.b=J.L(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cr()}x=D.i.ev(w,d)
v=t.b
u=t.c-d
w=x+(D.i.mN(v,u)&B.mA[d])
t.c=u}return w}}
A.at1.prototype={
k(d){var x=this,w=x.a,v=$.csi().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
nZ(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iD(x*(w!==B.aA?B.j9[w.a]:0))
switch(w.a){case 1:return u.e=new A.yE(new Uint8Array(C.cs(v.iD(x).h2())))
case 2:return u.e=new A.H6(x===0?"":v.iE(x-1))
case 7:return u.e=new A.yE(new Uint8Array(C.cs(v.iD(x).h2())))
case 3:return u.e=A.cDR(v,x)
case 4:return u.e=A.cDM(v,x)
case 5:return u.e=A.cDN(v,x)
case 11:return u.e=A.cDS(v,x)
case 12:return u.e=A.cDL(v,x)
case 6:return u.e=new A.BT(new Int8Array(C.cs(J.csu(D.U.gan(v.h2()),0,x))))
case 8:return u.e=A.cDQ(v,x)
case 9:return u.e=A.cDO(v,x)
case 10:return u.e=A.cDP(v,x)
case 0:return null}}}
A.bjU.prototype={
b9S(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b5(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Vk(d,w,f)
w+=x}},
Vk(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.w9(10)
u=B.Q4[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.r9[(v<<2&12|p.nu(2))>>>0]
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
p.w=0}break}for(;!w;){u=B.L3[p.nu(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Nu[p.w9(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kr(5)
u=B.r9[p.nu(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.on(d,e,f,r)
f+=r
p.kr(4-(s&7))}else if(t===15)throw C.t(A.cl("TIFFFaxDecoder2"))
else{p.on(d,e,f,r)
f+=r
p.kr(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.KW[p.nu(2)]
r=u>>>5&2047
p.on(d,e,f,r)
f+=r
p.kr(2-(u>>>1&15))
p.f[p.d++]=f}else{p.on(d,e,f,r)
f+=r
p.kr(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
b9T(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b5(x+7,8)
v=C.c5(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.ae5()!==1)throw C.t(A.cl("TIFFFaxDecoder3"))
e.Vk(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.ae5()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.aag(q,p,v)
n=v[0]
m=v[1]
l=B.PQ[e.nu(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.on(d,u,r,m-r)}e.kr(7-j)
r=m
q=r}else if(k===1){e.kr(7-j)
i=o+1
h=i+1
if(p){r+=e.LQ()
e.f[o]=r
g=e.LP()
e.on(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.LP()
e.on(d,u,r,g)
r+=g
e.f[o]=r
r+=e.LQ()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.on(d,u,r,f-r)
e.kr(7-j)}else throw C.t(A.cl("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Vk(d,u,a1)
u+=w}},
b9X(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b5(x+7,8)
v=C.c5(2,null,!1,y.s)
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
a2.aag(p,o,v)
m=v[0]
l=v[1]
k=B.PQ[a2.nu(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.on(a3,t,q,l-q)}a2.kr(7-i)
q=l
p=q}else if(j===1){a2.kr(7-i)
h=n+1
g=h+1
if(o){q+=a2.LQ()
r[n]=q
f=a2.LP()
a2.on(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.LP()
a2.on(a3,t,q,f)
q+=f
r[n]=q
q+=a2.LQ()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.on(a3,t,q,e-q)
a2.kr(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nu(3)!==7)throw C.t(A.cl("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nu(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nu(1)===0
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
a2.on(a3,t,q,1);++q
n=h}}}else throw C.t(A.cl("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
LQ(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.w9(10)
u=B.Q4[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.r9[(v<<2&12|r.nu(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kr(4-(s&7))}else if(t===0)throw C.t(A.cl("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cl("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kr(10-t)
if((u&1)===0)w=!1}}return x},
LP(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.L3[r.nu(4)]
u=v>>>5&2047
if(u===100){v=B.Nu[r.w9(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kr(5)
v=B.r9[r.nu(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kr(4-(s&7))}else if(t===15)throw C.t(A.cl("TIFFFaxDecoder2"))
else{x+=s&2047
r.kr(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.KW[r.nu(2)]
x+=v>>>5&2047
r.kr(2-(v>>>1&15))}else{x+=u
r.kr(4-(v>>>1&15))}w=!0}}return x},
ae5(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.w9(12)!==1)throw C.t(A.cl("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.w9(x)!==0)throw C.t(A.cl(u))
if(x<4)if(v.w9(8)!==0)throw C.t(A.cl(u))
for(;w=v.w9(8),w!==1;)if(w!==0)throw C.t(A.cl(u))}if(v.at===0)return 1
else return v.nu(1)},
aag(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
on(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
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
w9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kN[J.L(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kN[J.L(u,x+j)&255]
else{t=B.kN[J.L(u,x+j)&255]
j=k.r
s=B.kN[J.L(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cl("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.ev(r&B.mA[q],p)
l=D.i.fN(t&B.yj[n],8-n)
if(o!==0){l=D.i.ev(l,o)|D.i.fN(s&B.yj[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nu(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.kN[J.L(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kN[J.L(m.a,m.d+(v+1))&255]}}else throw C.t(A.cl("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fN(s&B.mA[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.ev(s&B.mA[r],-p)|D.i.fN(t&B.yj[q],8-q))>>>0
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
A.at2.prototype={
aEY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cB(d,g,0),e=d.aq()
for(x=h.a,w=0;w<e;++w){v=d.aq()
u=d.aq()
t=B.Oc[u]
s=B.j9[u]
r=d.a9()
if(r*s>4)q=d.a9()
else{q=d.d
d.d=q+4}p=new A.at1(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.nZ(0)
o=o==null?g:o.I(0)
h.b=o==null?0:o}else if(v===257){o=p.nZ(0)
o=o==null?g:o.I(0)
h.c=o==null?0:o}else if(v===262){n=p.nZ(0)
m=n==null?g:n.I(0)
if(m==null)m=17
if(m<17)h.d=B.b7E[m]
else h.d=B.AU}else if(v===259){o=p.nZ(0)
o=o==null?g:o.I(0)
h.e=o==null?0:o}else if(v===258){o=p.nZ(0)
o=o==null?g:o.I(0)
h.f=o==null?0:o}else if(v===277){o=p.nZ(0)
o=o==null?g:o.I(0)
h.r=o==null?0:o}else if(v===317){o=p.nZ(0)
o=o==null?g:o.I(0)
h.z=o==null?0:o}else if(v===339){o=p.nZ(0)
n=o==null?g:o.I(0)
h.w=B.b8I[n==null?0:n]}else if(v===320){n=p.nZ(0)
if(n!=null){o=J.cSx(D.U.gan(n.r6()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.AV)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.AT)h.y=!0
if(x.aM(0,324)){h.ax=h.Bv(322)
h.ay=h.Bv(323)
h.ch=h.Nl(324)
h.CW=h.Nl(325)}else{h.ax=h.Nk(322,h.b)
if(!x.aM(0,278))h.ay=h.Nk(323,h.c)
else{i=h.Bv(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Nl(273)
h.CW=h.Nl(279)}o=h.b
l=h.ax
h.cx=D.i.fV(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fV(l+o-1,o)
h.dx=h.Nk(266,1)
h.dy=h.Bv(292)
h.fr=h.Bv(293)
h.Bv(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.AS
else if(x===4&&h.r===1)h.x=B.bSA
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bSB
else if(x===2)h.x=B.bSC
else h.x=B.u5}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a4W
else if(x===4)h.x=B.bSE
else h.x=B.u5}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bSD
break
case 4:if(h.f===1&&h.r===1)h.x=B.AS
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a4W
else{if(x.aM(0,530)){n=x.h(0,530).nZ(0)
h.Q=n.I(0)
x=h.as=n.iF(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.u5
else if(h.f===8&&h.r===3)h.x=B.bSF}break
default:if(D.i.ah(h.f,8)===0)h.x=B.u5
break}},
hq(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nE,a0=e===B.bS
e=g.f
if(e===1)x=B.eH
else if(e===2)x=B.f7
else{if(e===4)e=B.f8
else if(d&&e===16)e=B.h9
else if(d&&e===32)e=B.hP
else if(d&&e===64)e=B.iQ
else if(a0&&e===8)e=B.iR
else if(a0&&e===16)e=B.iS
else if(a0&&e===32)e=B.iT
else if(e===16)e=B.cR
else e=e===32?B.hQ:B.aJ
x=e}w=g.go!=null&&g.d===B.AV
v=w?3:g.r
e=g.b
u=A.i5(f,f,x,0,B.bP,g.c,f,0,v,f,x,e,w)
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
e.o5(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aK_(a2,u,h,j);++h;++i}++j}return u},
aK_(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.AS){a8.aJK(b0,b1,b2,b3)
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
v=A.cEL()
try{J.cSB(v,A.cB(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.L(u.a,u.d+l)
j=w
i=a8.r
i=J.L(j.a,j.d+(l-i))
J.cz(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.d6(new Uint8Array(p),!1,a9,0)
a8.a8F(b0,p,w.a)}else if(u===32946)w=A.d6(B.iC.zd(b0.Ec(0,0,x)),!1,a9,0)
else if(u===8)w=A.d6(B.iC.zd(b0.Ec(0,0,x)),!1,a9,0)
else if(u===6){a8.aUe(new A.OR().hq(0,y.D.a(b0.Ec(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cl("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nE){u=a8.f
if(u===32){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
d=$.EJ()[0]}else if(u===64)d=w.Sb()
else if(u===16){u=w.aq()
r=$.i3
d=(r!=null?r:A.iX())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lu(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pW()[0]}else{u=w
d=J.L(u.a,u.d++)}else if(r===16)if(u===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pV()[0]}else d=w.aq()
else if(r===32)if(u===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lK()[0]}else d=w.a9()
else d=0
if(a8.d===B.AT){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lu(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pW()[0]}else{u=w
a1=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pW()[0]}else{u=w
a2=J.L(u.a,u.d++)}}else if(u===16){if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pV()[0]}else a1=w.aq()
if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pV()[0]}else a2=w.aq()}else if(u===32){if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lK()[0]}else a1=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lK()[0]}else a2=w.a9()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eM(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nE){u=a8.f
if(u===32){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
u=$.EJ()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Sb()
else if(u===16){u=w.aq()
r=$.i3
a3=(r!=null?r:A.iX())[u]
u=w.aq()
r=$.i3
a4=(r!=null?r:A.iX())[u]
u=w.aq()
r=$.i3
a5=(r!=null?r:A.iX())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eM(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pW()[0]}else{u=w
a3=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pW()[0]}else{u=w
a4=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pW()[0]}else{u=w
a5=J.L(u.a,u.d++)}}else if(r===16){if(u===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pV()[0]}else a3=w.aq()
if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pV()[0]}else a4=w.aq()
if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pV()[0]}else a5=w.aq()}else if(r===32){if(u===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lK()[0]}else a3=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lK()[0]}else a4=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lK()[0]}else a5=w.a9()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eM(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nE){u=a8.f
if(u===32){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
u=$.EJ()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]
r[0]=w.a9()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Sb()
else if(u===16){u=w.aq()
r=$.i3
a3=(r!=null?r:A.iX())[u]
u=w.aq()
r=$.i3
a4=(r!=null?r:A.iX())[u]
u=w.aq()
r=$.i3
a5=(r!=null?r:A.iX())[u]
u=w.aq()
r=$.i3
a6=(r!=null?r:A.iX())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jM(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pW()[0]}else{u=w
a3=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pW()[0]}else{u=w
a4=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pW()[0]}else{u=w
a5=J.L(u.a,u.d++)}if(a8.w===B.bS){u=w
u=J.L(u.a,u.d++)
r=$.oR()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pW()[0]}else{u=w
a6=J.L(u.a,u.d++)}}else if(r===16){if(u===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pV()[0]}else a3=w.aq()
if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pV()[0]}else a4=w.aq()
if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pV()[0]}else a5=w.aq()
if(a8.w===B.bS){u=w.aq()
r=$.oQ()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pV()[0]}else a6=w.aq()}else if(r===32){if(u===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lK()[0]}else a3=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lK()[0]}else a4=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lK()[0]}else a5=w.a9()
if(a8.w===B.bS){u=w.a9()
r=$.i_()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lK()[0]}else a6=w.a9()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a4X){a7=A.cLa(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jM(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cl("Unsupported bitsPerSample: "+u))},
aUe(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dS(v,x,null)
if(u==null)u=new A.f8()
e.tO(v+f,w,u)}},
aJK(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
x=A.d6(new Uint8Array(a2*u),!1,a1,0)
a0.a8F(a3,q,x.a)}else if(r===5){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
A.cEL().akO(0,A.cB(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.L(a2.a,a2.d+n)
r=x
m=a0.r
m=J.L(r.a,r.d+(n-m))
J.cz(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
try{A.cw0(a0.dx,a0.ax,a0.ay).b9S(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
try{A.cw0(a0.dx,a0.ax,a0.ay).b9T(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.d6(new Uint8Array(a2*u),!1,a1,0)
try{A.cw0(a0.dx,a0.ax,a0.ay).b9X(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.d6(B.iC.zd(a3.Ec(0,0,s)),!1,a1,0)
else if(r===32946)x=A.d6(B.iC.zd(a3.Ec(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cl("Unsupported Compression Type: "+r))
k=new A.bjS(x)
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
a2=k.iC(1)
u=a4.a
if(a2===0){if(u!=null)u.eM(e,g,i,0,0)}else if(u!=null)u.eM(e,g,h,0,0)}k.c=0}},
a8F(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e0(f),w=0,v=0;v<e;){u=w+1
t=J.L(d.a,d.d+w)
s=$.oR()
s.$flags&2&&C.I(s)
s[0]=t
r=$.pW()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.L(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.L(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Nk(d,e){var x=this.a
if(!x.aM(0,d))return e
x=x.h(0,d).nZ(0)
x=x==null?null:x.I(0)
return x==null?0:x},
Bv(d){return this.Nk(d,0)},
Nl(d){var x,w=this.a
if(!w.aM(0,d))return null
x=w.h(0,d)
w=x.nZ(0)
w.toString
return C.wf(x.c,w.gvb(w),!0,y.p)}}
A.Kp.prototype={
P(){return"TiffFormat."+this.b}}
A.kZ.prototype={
P(){return"TiffPhotometricType."+this.b}}
A.rO.prototype={
P(){return"TiffImageType."+this.b}}
A.bjV.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.b2H.prototype={
akO(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bL(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cl("Invalid LZW Data"))
r.ac_()
r.d=r.c=0
v=r.W6()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.ac_()
v=r.W6()
r.as=0
if(v===257)break
J.cz(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aay(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cz(r.r,r.w++,w[s])
r.a6o(u,w[r.as-1])}else{r.aay(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cz(r.r,r.w++,w[s])
J.cz(r.r,r.w++,w[r.as-1])
r.a6o(u,w[r.as-1])}u=v}v=r.W6()}},
a6o(d,e){var x,w=this,v=w.y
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
aay(d){var x,w,v,u,t,s,r=this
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
W6(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fN(t.c,s)&B.aRe[w-9]},
ac_(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cs.j3(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bjT.prototype={
k0(d){var x=this,w=A.d6(d,!1,null,0)
x.c=w
w=x.XR(w)
x.a=w
if(w!=null)x.b=A.ctS(A.d6(d,!1,null,0))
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
la(d,e,f){var x=this,w=A.d6(e,!1,null,0)
x.c=w
w=x.XR(w)
x.a=w
if(w==null)return null
return x.jm(0)},
XR(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.c([],y.R),m=new A.bjV(n),l=d.aq()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.aq()
m.d=v
if(v!==42)return o
u=d.a9()
t=A.cB(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.at2(C.P(v,s),B.AU,B.a4V,B.bSG)
r.aEY(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.a9()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bl8.prototype={
HL(){var x,w=this.a,v=w.q_()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.q_()!==2752925)return!1
x=this.b
x.a=w.aq()
x.b=w.aq()
return!0},
mZ(d){var x,w,v,u=this,t=null
if(!u.aNp())return t
x=u.b
w=x.a
u.d=A.i5(t,t,B.aJ,0,B.bP,x.b,t,0,4,t,B.aJ,w,!1)
u.aTx()
if(!u.aY2())return t
x=x.w
if(x.length!==0){v=A.d6(new C.cc(x),!1,t,0)
x=u.d
x.toString
x.e=A.ctS(v)}return u.d},
aNp(){var x,w,v,u,t=this
if(!t.HL())return!1
t.fr=A.d4L()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.atH(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cI7(x.it(u))
t.c=u
x.d+=v.d
u.fu(1)
t.c.fu(1)
t.aYb(t.x,t.fr)
t.aY1()
if(!t.aY7(x))return!1
t.aY9()
t.c.fu(1)
t.aY8()
return!0},
aYb(d,e){var x,w,v,u=this,t=u.c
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
aY1(){var x,w,v,u=this,t=u.w,s=u.c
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
aY7(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ef(1,p.fu(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.L0(3,v)
s=w+((J.L(t.a,t.d)|J.L(t.a,t.d+1)<<8|J.L(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a3w(d.yf(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cI7(d.yf(q-w,d.d-d.b+w))
return w<q},
aY9(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fu(7)
w=i.c.fu(1)!==0?i.c.Ey(4):0
v=i.c.fu(1)!==0?i.c.Ey(4):0
u=i.c.fu(1)!==0?i.c.Ey(4):0
t=i.c.fu(1)!==0?i.c.Ey(4):0
s=i.c.fu(1)!==0?i.c.Ey(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.y2[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.y4[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.y2[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.y4[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.y2[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.y4[j]}},
aY8(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hQ(B.beG[x][w][v][u])!==0?r.c.fu(8):B.aQF[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fu(1)!==0
r.fx=t
if(t)r.fy=r.c.fu(8)},
aZ4(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bz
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
aTx(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.a7=j
x=J.k2(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.c([new A.KB(),new A.KB()],j)
m.D=x
j=m.at
j.toString
x=J.k2(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.atI(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bz
t.toString
s=B.xh[t]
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
k=m.bz
k.toString
o=B.xh[k]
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
for(v=0;v<n;++v)x[v]=new A.atF()
m.k3=x
k=m.at
k.toString
x=J.k2(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.atG(j,new Uint8Array(16))}m.bN=x
k=m.at
k.toString
m.k4=C.c5(k,l,!1,y.B)
m.aZ4()
A.d4c()
m.e=new A.bl9()
return!0},
aY2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
j.aY6()
if(!n)n=j.aYa(q,s)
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
D.U.j3(x,0,4,0)
j.y1=0
j.b_e()
u=j.bz
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aMr(k))return!1
u=++j.y2}return!0},
b_e(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.d6(a5,!1,a3,40)
w=A.d6(a2.ok,!1,a3,584)
v=A.d6(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bN
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.pT(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.pT(q,4,w,t)
v.pT(q,4,v,t)}}else{for(r=0;r<16;++r)J.cz(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cz(w.a,w.d+t,129)
J.cz(v.a,v.d+t,129)}if(a5){J.cz(v.a,v.d+-33,129)
J.cz(w.a,w.d+-33,129)
J.cz(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xd(-32,16,p.a)
w.xd(-32,8,p.b)
v.xd(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.v0(t,q,q+21,127)
q=w.a
t=w.d+-33
J.v0(q,t,t+9,127)
t=v.a
q=v.d+-33
J.v0(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cB(x,a3,-16)
l=m.JM()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.v0(q,k,k+4,t)}else m.xd(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.RT[i])
B.baC[t[i]].$1(h)
n.toString
q=i*16
a2.a99(n,new A.mn(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cIa(u,a4,s.c[0])
t.toString
B.bgs[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.RT[i])
n.toString
t=i*16
a2.a99(n,new A.mn(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cIa(u,a4,s.d)
q.toString
B.O4[q].$1(w)
B.O4[q].$1(v)
q=Math.min(384,384)
g=new A.mn(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tE(g,w)
k.tE(A.cB(g,a3,16),A.cB(w,a3,4))
f=A.cB(g,a3,32)
e=A.cB(w,a3,128)
k.tE(f,e)
k.tE(A.cB(f,a3,16),A.cB(e,a3,4))}else{k===$&&C.a()
k.aqp(g,w)}}d=new A.mn(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tE(d,v)
q.tE(A.cB(d,a3,16),A.cB(v,a3,4))
t=A.cB(d,a3,32)
k=A.cB(v,a3,128)
q.tE(t,k)
q.tE(A.cB(t,a3,16),A.cB(k,a3,4))}else{q===$&&C.a()
q.aqp(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.U.ea(p.a,0,16,x.h2(),480)
D.U.ea(p.b,0,8,w.h2(),224)
D.U.ea(p.c,0,8,v.h2(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.pT(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.pT(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.pT(a1+r*t,8,v,k)}++u}},
a99(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bk0(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.L(e.a,e.d)+4
v=D.i.jZ(D.i.Y(J.L(e.a,e.d+4)*35468,16),32)
u=D.i.jZ(D.i.Y(J.L(e.a,e.d+4)*85627,16),32)
t=D.i.jZ(D.i.Y(J.L(e.a,e.d+1)*35468,16),32)
s=D.i.jZ(D.i.Y(J.L(e.a,e.d+1)*85627,16),32)
A.blb(f,0,w+u,s,t)
A.blb(f,1,w+v,s,t)
A.blb(f,2,w-v,s,t)
A.blb(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.JP(e,f)
break
default:break}},
aL_(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cB(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bz===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a4H(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.axY(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a4I(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.axZ(w,k,u)}}else{t=m.R8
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
x.Bd(w,1,k,16,s,v,p)
t.toString
x.Bd(r,1,t,8,s,v,p)
x.Bd(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bch(w,k,u,v,p)
t.toString
o=A.cB(r,l,4)
n=A.cB(q,l,4)
x.Bc(o,1,t,8,u,v,p)
x.Bc(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Bd(w,k,1,16,s,v,p)
t.toString
x.Bd(r,t,1,8,s,v,p)
x.Bd(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bkk(w,k,u,v,p)
t.toString
x=4*t
o=A.cB(r,l,x)
n=A.cB(q,l,x)
j.Bc(o,t,1,8,u,v,p)
j.Bc(n,t,1,8,u,v,p)}}},
aMe(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aL_(x,w.y2);++x}},
aMr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bz
e.toString
x=B.xh[e]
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
if(d)g.aMe()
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
if(g.a7!=null&&o<n){m=g.xr=g.aK1(o,n-o)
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
g.aZk(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.pT(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.pT(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.pT(s,v,q,8*m)}return!0},
aZk(d,e,f,g){if(f<=0||g<=0)return!1
this.aLI(e,f,g)
this.aLH(e,f,g)
return!0},
UW(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Om(d,e,f,g){var x=19077*d
g.m(0,0,this.UW(x+26149*f+-3644112))
g.m(0,1,this.UW(x-6419*e-13320*f+2229552))
g.m(0,2,this.UW(x+33050*e+-4527440))},
O6(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bll(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.L(a7.a,a7.d),J.L(a8.a,a8.d)),a3=d.$2(J.L(a9.a,a9.d),J.L(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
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
j=A.cB(b1,e,k)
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
i=A.cB(b1,e,j)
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
k=A.cB(b2,e,k)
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
j=A.cB(b2,e,j)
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
n=A.cB(b1,e,o)
f.Om(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.L(a6.a,a6.d+a0)
b2.toString
o=A.cB(b2,e,o)
f.Om(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aLH(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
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
q=q==null?null:q.dS(s,u,null);(q==null?new A.f8():q).saI(0,r)}x.d=x.d+o.a}},
aLI(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.d6(J.dO(l.d.gan(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.O6(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.O6(j,x,r,q,w,v,A.cB(i,k,-s),i,e)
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
l.O6(A.cB(x,k,-n),x,r,q,w,v,A.cB(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xd(0,e,x)
l.rx.xd(0,t,w)
l.ry.xd(0,t,v);--p}else if((u&1)===0)l.O6(x,k,w,v,w,v,A.cB(i,k,s),k,e)
return p},
aK1(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ap=new Uint8Array(n)
x=o.a7
w=new A.bm1(x,m,l)
v=x.cr()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge0())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.au_(B.nH,C.c([],y.J))
t.a=m
t.b=l
n=C.c([],y.A)
u=C.c([],y.F)
s=new Uint32Array(2)
r=new A.atD(x,s)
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
u=new A.akh(r,t,n,u)
u.db=m
w.x=u
u.Fr(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a5K&&n.aTZ()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.oS(D.U.gan(x),0,null)}else{w.y=!1
w.x.a6z()}}else w.r=1
o.a4=w}n=o.a4
n===$&&C.a()
if(!n.w){x=o.ap
x===$&&C.a()
if(!n.HK(0,d,e,x))return null}n=o.ap
n===$&&C.a()
return A.d6(n,!1,null,d*m)},
aYa(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bN
a3===$&&C.a()
w=a3[a1.y1]
v=A.d6(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bfx(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.d6(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.W3(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b3I(t,v)
else{q=D.i.Y(J.L(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cz(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.W3(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.ib(a4.a,a3)
l=D.i.ib(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.W3(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.L(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=(h<<2|a3)>>>0
v.d+=16}m=m>>>2
l=l>>>1|i<<5}d=(d|D.i.ef(h,4*a0))>>>0
e=(e|D.i.ef(m<<4>>>0,a0))>>>0
f=(f|D.i.ef(l&240,a0))>>>0}a4.a=e
u.a=f
w.e=k
w.f=d
if((d&43690)===0)x.toString
return(k|d)>>>0===0},
b3I(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
aNt(d,e){var x,w,v,u,t,s
if(d.hQ(e[3])===0)x=d.hQ(e[4])===0?2:3+d.hQ(e[5])
else if(d.hQ(e[6])===0)x=d.hQ(e[7])===0?5+d.hQ(159):7+2*d.hQ(165)+d.hQ(145)
else{w=d.hQ(e[8])
v=2*w+d.hQ(e[9+w])
u=B.b0W[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hQ(u[s])
x+=3+D.i.ef(8,v)}return x},
W3(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hQ(p[0])===0)return h
for(;d.hQ(p[1])===0;){++h
p=e[B.QF[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.QF[x]].a
if(d.hQ(p[2])===0){p=w[1]
v=1}else{v=this.aNt(d,p)
p=w[2]}u=B.b9p[h]
t=d.b
t===$&&C.a()
s=d.a6U(D.i.Y(t,1))
t=d.b
r=B.PX[t]
d.b=B.PT[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cz(i.a,i.d+u,t*q)}return 16},
aY6(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bN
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
D.U.j3(l,m,m+4,w)
D.U.j3(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.b9A[l[j]][w]
q=B.OI[o.c.hQ(r[0])]
for(;q>0;)q=B.OI[2*q+o.c.hQ(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.U.ea(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hQ(142)===0)n=0
else if(o.c.hQ(114)===0)n=2
else n=o.c.hQ(183)!==0?1:3
x.d=n}}
A.a3w.prototype={
fu(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.ev(this.hQ(128),w))>>>0
return x},
Ey(d){var x=this.fu(d)
return this.fu(1)===1?-x:x},
hQ(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a6U(D.i.Y(v*d,8))
if(w.b<=126)w.b1v()
return x},
a6U(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.mN(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.ev(w,t)
return 1}else{s.b=d
return 0}},
b1v(){var x,w=this,v=w.b
v===$&&C.a()
x=B.PX[v]
w.b=B.PT[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bl9.prototype={
a4I(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.acU(w,e,f))this.LX(w,e)}},
a4H(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.acU(w,1,f))this.LX(w,1)}},
axZ(d,e,f){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a4I(v,e,f)}},
axY(d,e,f){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a4H(w,e,f)}},
bkk(d,e,f,g,h){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Bc(v,e,1,16,f,g,h)}},
bch(d,e,f,g,h){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Bc(w,1,e,16,f,g,h)}},
Bd(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cB(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.acV(h,e,a0,a1))if(this.abE(h,e,a2))this.LX(h,e)
else{s=J.L(h.a,h.d+x)
r=J.L(h.a,h.d+w)
q=J.L(h.a,h.d+v)
p=J.L(h.a,h.d)
o=J.L(h.a,h.d+e)
n=J.L(h.a,h.d+u)
m=$.cs2()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.pU()[255+s+i]
J.cz(h.a,h.d+x,m)
m=$.pU()[255+r+j]
J.cz(h.a,h.d+w,m)
m=$.pU()[255+q+k]
J.cz(h.a,h.d+v,m)
m=$.pU()[255+p-k]
J.cz(h.a,h.d,m)
m=$.pU()[255+o-j]
J.cz(h.a,h.d+e,m)
m=$.pU()[255+n-i]
J.cz(h.a,h.d+u,m)}h.d+=f}},
Bc(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cB(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.acV(k,e,h,i))if(this.abE(k,e,j))this.LX(k,e)
else{u=J.L(k.a,k.d+x)
t=J.L(k.a,k.d+w)
s=J.L(k.a,k.d)
r=J.L(k.a,k.d+e)
q=3*(s-t)
p=$.cs3()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.pU()[255+u+l]
J.cz(k.a,k.d+x,o)
o=$.pU()[255+t+m]
J.cz(k.a,k.d+w,o)
o=$.pU()[255+s-n]
J.cz(k.a,k.d,o)
o=$.pU()[255+r-l]
J.cz(k.a,k.d+e,o)}k.d+=f}},
LX(d,e){var x=J.L(d.a,d.d+-2*e),w=-e,v=J.L(d.a,d.d+w),u=J.L(d.a,d.d),t=J.L(d.a,d.d+e),s=3*(u-v)+$.cs2()[1020+x-t],r=$.cs3(),q=r[112+D.i.jZ(D.i.Y(s+4,3),32)],p=r[112+D.i.jZ(D.i.Y(s+3,3),32)]
d.m(0,w,$.pU()[255+v+p])
d.m(0,0,$.pU()[255+u-q])},
abE(d,e,f){var x=J.L(d.a,d.d+-2*e),w=J.L(d.a,d.d+-e),v=J.L(d.a,d.d),u=J.L(d.a,d.d+e),t=$.aLV()
return t[255+x-w]>f||t[255+u-v]>f},
acU(d,e,f){var x=J.L(d.a,d.d+-2*e),w=J.L(d.a,d.d+-e),v=J.L(d.a,d.d),u=J.L(d.a,d.d+e)
return 2*$.aLV()[255+w-v]+$.cs1()[255+x-u]<=f},
acV(d,e,f,g){var x=J.L(d.a,d.d+-4*e),w=J.L(d.a,d.d+-3*e),v=J.L(d.a,d.d+-2*e),u=J.L(d.a,d.d+-e),t=J.L(d.a,d.d),s=J.L(d.a,d.d+e),r=J.L(d.a,d.d+2*e),q=J.L(d.a,d.d+3*e),p=$.aLV(),o=255+v
if(2*p[255+u-t]+$.cs1()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tE(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.DK(e,l,0,0,t+n)
A.DK(e,l,1,0,s+o)
A.DK(e,l,2,0,s-o)
A.DK(e,l,3,0,t-n);++w
l+=32}},
bk0(d,e,f,g){this.tE(e,f)
if(g)this.tE(A.cB(e,null,16),A.cB(f,null,4))},
JP(d,e){var x,w,v=J.L(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.DK(e,0,w,x,v)},
aqp(d,e){var x=this,w=null
if(J.L(d.a,d.d)!==0)x.JP(d,e)
if(J.L(d.a,d.d+16)!==0)x.JP(A.cB(d,w,16),A.cB(e,w,4))
if(J.L(d.a,d.d+32)!==0)x.JP(A.cB(d,w,32),A.cB(e,w,128))
if(J.L(d.a,d.d+48)!==0)x.JP(A.cB(d,w,48),A.cB(e,w,132))}}
A.ble.prototype={}
A.bli.prototype={}
A.blk.prototype={}
A.a3v.prototype={}
A.blj.prototype={}
A.bla.prototype={}
A.KB.prototype={}
A.atF.prototype={}
A.atH.prototype={}
A.atG.prototype={}
A.atI.prototype={}
A.a3x.prototype={
HL(){var x,w=this.b
if(w.iC(8)!==47)return!1
x=this.c
x.f=B.uc
x.a=w.iC(14)+1
x.b=w.iC(14)+1
x.d=w.iC(1)!==0
if(w.iC(3)!==0)return!1
return!0},
mZ(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.HL())return r
x=s.c
s.Fr(x.a,x.b,!0)
s.a6z()
w=x.a
s.d=A.i5(r,r,B.aJ,0,B.bP,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Vj(w,v,u,u,s.gaZa()))return r
x=x.w
if(x.length!==0){t=A.d6(new C.cc(x),!1,r,0)
x=s.d
x.toString
x.e=A.ctS(t)}return s.d},
a6z(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dO(D.cs.gan(x),0,null)
w.cx=v
return!0},
b_6(d){var x,w,v,u=this,t=u.b,s=t.iC(2),r=u.ay,q=D.i.ef(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.atE(B.a5J)
u.ax.push(x)
r=B.bfP[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iC(3)+2
x.e=t
x.d=u.Fr(A.DL(x.b,t),A.DL(x.c,x.e),!1)
break
case 3:w=t.iC(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.DL(x.b,v)
x.e=v
x.d=u.Fr(w,1,!1)
u.aM_(w,x)
break
case 2:break
default:throw C.t(A.cl("Invalid WebP transform type: "+s))}return!0},
Fr(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iC(1)!==0;){t=C.c([u,v],w)
if(!p.b_6(t))throw C.t(A.cl("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iC(1)!==0){s=x.iC(4)
if(!(s>=1&&s<=11))throw C.t(A.cl("Invalid Color Cache"))}else s=0
if(!p.aZV(u,v,s,f))throw C.t(A.cl("Invalid Huffman Codes"))
if(s>0){x=D.i.ef(1,s)
p.r=x
p.w=new A.blf(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.DL(u,r)
p.x=r===0?4294967295:D.i.ef(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Vj(q,u,v,v,null))throw C.t(A.cl("Failed to decode image data."))
p.e=0
return q},
Vj(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fV(a1,a9),a3=D.i.ah(a1,a9),a4=a0.aa9(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.FM(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.yN()
r=a4.a
o=r[0].xo(u)
n=0
if(o<256){m=r[1].xo(u)
if(u.a>=32)u.yN()
l=A.cN6(r[2].xo(u),o,m,r[3].xo(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Mg(o-256)
g=r[4].xo(u)
if(u.a>=32)u.yN()
f=a0.adN(a9,a0.Mg(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.FM(a0.Q,a0.z,a0.y,a3,a2)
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
aTZ(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aM5(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a6H(p,x.a*q)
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
x=D.i.Y(J.L(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aJG(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fV(n,d),l=D.i.ah(n,d),k=o.aa9(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.FM(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.yN()
x=k.a
v=x[0].xo(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.VJ(m)
l=0}}else if(v<280){u=o.Mg(v-256)
t=x[4].xo(n)
if(n.a>=32)n.yN()
s=o.adN(d,o.Mg(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.VJ(m)}if(j<h&&(l&g)>>>0!==0){w=o.FM(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.VJ(m)
o.e=j
return!0},
VJ(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.d6(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.d6(t,!1,null,r*w)
u.ax[0].b7q(w,w+s,x,v)}u.f=d},
aZb(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a6H(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jM(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a6H(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cs.ea(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bel(q,p,x,w,x,o)}},
aZV(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iC(1)!==0){x=l.b.iC(3)+2
w=A.DL(d,x)
v=A.DL(e,x)
u=w*v
t=l.Fr(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.k2(k,y.f)
for(p=0;p<k;++p)q[p]=A.cXZ()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b5i[n]
if(n===0&&o)m+=D.i.ef(1,f)
if(!l.aZT(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
aZT(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iC(1)!==0){x=y.t
w=C.c([0,0],x)
v=C.c([0,0],x)
u=C.c([0,0],x)
t=o.iC(1)+1
w[0]=o.iC(o.iC(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iC(8)
v[1]=1
u[1]=x}s=e.b6L(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iC(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.b8P[p]]=o.iC(3)
s=this.aZU(r,d,u)
if(s)s=e.aje(u,d)}return s},
aZU(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cDC()
if(!j.aje(d,19))return!1
x=this.b
if(x.iC(1)!==0){w=2+x.iC(2+2*x.iC(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.yN()
r=j.xo(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aES[p]
n=B.aKx[p]
m=x.iC(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Mg(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ef(2+(d&1),x)+this.b.iC(x)+1},
adN(d,e){var x,w
if(e>120)return e-120
else{x=B.b5F[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aM_(d,e){var x,w,v,u,t,s,r=D.i.ef(1,D.i.ib(8,e.e)),q=new Uint32Array(r),p=e.d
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
FM(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
aa9(d,e){var x=this,w=x.FM(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.akh.prototype={
bbx(d){return this.aM5(d)}}
A.atD.prototype={
ape(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fN(x[0],v)+((x[1]&B.yk[v])>>>0)*(B.yk[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fN(x[1],v-32)}return w},
iC(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.ape()
x=B.yk[d]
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
A.blf.prototype={}
A.KC.prototype={
P(){return"VP8LImageTransformType."+this.b}}
A.atE.prototype={
bel(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b5V(h,i,i+(e-d)*s)
break
case 0:t.bhL(d,e,h,i)
if(e!==t.c){x=i-s
D.cs.ea(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.b7r(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.DL(s,t.e)
u=i+w*s-v
D.cs.ea(h,u,u+v,f,i)
t.ajT(d,e,f,u,h,i)}else t.ajT(d,e,f,g,h,i)
break}},
b7q(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ib(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ef(1,r)-1
w=D.i.ef(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.L(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cz(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.L(f.a,f.d);++f.d
r=o[s]
J.cz(g.a,g.d,r>>>8&255);++g.d}},
ajT(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ib(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ef(1,p)-1
w=D.i.ef(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.ib(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
b7r(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ef(1,e)-1,a0=A.DL(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.oR()
o.$flags&2&&C.I(o)
o[0]=p
p=$.pW()
n=p[0]
o[0]=q
m=p[0]
l=$.aLX()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cs6()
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
bhL(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.blg(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.blg(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ef(1,w)-1
u=A.DL(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.blg(f,g,f[g-n])
r=t+1
q=$.cI9[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cI9[o.d[r]>>>8&15]
r=p}w=g+x
A.blg(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b5V(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bm1.prototype={
ge0(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
HK(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge0())return!1
x=B.bgD[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.U.ea(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aJG(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Vj(s,t.a,t.b,w,u.gbbw())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aKs(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aKs(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a3F.prototype={
aF0(d,e){var x=this,w=d.cr()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.aki.prototype={}
A.ajw.prototype={
Zi(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.U.j3(w.a,0,128,255)
return!0},
aje(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.Zi(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Ur(w,0,0)}u=new Int32Array(e)
if(!s.aTa(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Ur(v,u[v],t))return!1}return s.f===s.e},
b6L(d,e,f,g,h){var x,w,v,u=this
if(!u.Zi(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Ur(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xo(d){var x,w,v=this,u=d.ape(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.acX(x))
d.a=t
return v.d[x<<1>>>0]},
Ur(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.aeK(e,f)
for(w=D.i.ev(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.ev(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.aeK(D.i.mN(e,f-7),7)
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
o+=t[s]+(D.i.mN(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.aVQ(o))l.aVR(o,0)
else if(l.acX(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
aeK(d,e){return D.i.fN((B.S1[d&15]<<4|B.S1[D.i.Y(d,4)])>>>0,8-e)},
aVR(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
acX(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aVQ(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aTa(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.Ya.prototype={
h(d,e){return this.a[e]}}
A.RG.prototype={
P(){return"WebPFormat."+this.b}}
A.au_.prototype={
gc_(d){return this.a},
gbO(d){return this.b}}
A.akj.prototype={}
A.atZ.prototype={
Dn(d){var x=A.d6(d,!1,null,0)
this.b=x
if(!this.aa6(x))return!1
return!0},
k0(d){var x,w=this,v=null,u=A.d6(d,!1,v,0)
w.b=u
if(!w.aa6(u))return v
u=new A.akj(B.nH,C.c([],y.J))
w.a=u
x=w.b
x.toString
if(!w.aid(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cwk(x,u).HL())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cwi(x,u).HL())return v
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
return t.a8D(s.yf(x,w),d)}w=x.f
if(w===B.uc){u=s.yf(x.ch,x.ay)
s=t.a
s.toString
return A.cwk(u,s).mZ(0)}else if(w===B.Bo){u=s.yf(x.ch,x.ay)
s=t.a
s.toString
return A.cwi(u,s).mZ(0)}return null},
la(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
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
r=t.gnX()
q=t.a
q=q==null?o:q.gdq()
if(q==null)q=B.aJ
v=A.i5(o,o,q,t.y,B.bP,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.BU(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mq(0,o)}}A.cxS(w,t,B.uX,o,o,f.a,f.b,o,o,o,o)
v.mi(w)}return v},
a8D(d,e){var x,w,v,u=null,t=C.c([],y.J),s=new A.akj(B.nH,t)
if(!this.aid(d,s))return u
if(s.f===B.nH)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.a8D(d.yf(t,x),e)}else{v=d.yf(s.ch,s.ay)
t=s.f
if(t===B.uc)return A.cwk(v,s).mZ(0)
else if(t===B.Bo)return A.cwi(v,s).mZ(0)}return u},
aa6(d){if(d.iE(4)!=="RIFF")return!1
d.a9()
if(d.iE(4)!=="WEBP")return!1
return!0},
aid(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iE(4)
u=d.a9()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aNZ(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.Bo
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.uc
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.au(s)
o=p.gv(s)
p=p.gv(s)
s=new A.mn(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bVo
n=d.a9()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Fw(s)
d.aq()
break
case"ANMF":if(!this.aMW(d,e,u))return!1
break
case"ICCP":e.toString
m=d.it(u)
d.d=d.d+(m.c-m.d)
m.h2()
break
case"EXIF":e.toString
e.w=d.iE(u)
break
case"XMP ":e.toString
d.iE(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.nH},
aNZ(d,e){var x,w,v,u,t=d.cr()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.q_()!==0)return!1
v=d.q_()
u=d.q_()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aMW(d,e,f){var x,w=d.q_(),v=d.q_()
d.q_()
d.q_()
x=new A.aki(w*2,v*2,d.q_())
x.aF0(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b_t.prototype={
P(){return"IccProfileCompression."+this.b}}
A.Yo.prototype={
b7z(){var x,w=this
if(w.b===B.x_)return w.c
x=B.vi.alK(w.c,null)
w.c=x
w.b=B.x_
return x}}
A.aiG.prototype={
P(){return"FrameType."+this.b}}
A.na.prototype={
gj4(){var x=this.x
return x===$?this.x=C.c([],y.g):x},
aEw(d,e,f,g){var x,w,v,u=this,t=d.gdq(),s=d.gnX(),r=d.a
u.a8o(g,e,t,s,r==null?null:r.geD())
t=d.b
if(t!=null)u.b=C.k5(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.k5(t,s,s)}u.gj4().push(u)
if(!f){x=d.gj4().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mi(A.Oi((v===$?d.x=C.c([],t):v)[w],e,!1,g))}}},
aEu(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.k5(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.k5(s,x,x)}t.gj4().push(t)
if(!e&&d.gj4().length>1){w=d.gj4().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mi(A.BU((u===$?d.x=C.c([],s):u)[v],!1,!1))}}},
aEv(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj4().push(i)
if(a6>4)throw C.t(A.cl("An Image can only have 1-4 channels."))
if(a6===3)a7=E.vo
else if(a6===4)a7=E.vn
else{x=a6===1?E.D0:E.D_
a7=x}if(a6===1)a7=E.D0
else if(a6===2)a7=E.D_
else if(a6===3){if(a7!==E.vo&&a7!==E.CZ)a7=E.vo}else if(a6===4)if(a7!==E.CW&&a7!==E.vn&&a7!==E.CX&&a7!==E.CY)a7=E.vn
i.abL(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ie(x.gan(x))
v=J.dO(e,f,null)
if(h===B.eH)b0=D.k.ho(b2*a6/8)
else if(h===B.f7){x=D.k.ho(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.f8)x=D.k.ho(x/2)
else{u=E.bAF.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.goS()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.U.hi(w,r,o,C.atl(v,q,q+s))}if(a6===3&&a7===E.CZ)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
n.saz(0,n.gaL(n))
n.saL(0,m)}else{x=a6===4
if(x&&a7===E.CX)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaK()
k=n.gaL(n)
n.saz(0,n.gaI(n))
n.saK(k)
n.saL(0,l)
n.saI(0,m)}else if(x&&a7===E.CY)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaK()
k=n.gaL(n)
n.saz(0,n.gaI(n))
n.saK(m)
n.saL(0,l)
n.saI(0,k)}else if(x&&a7===E.CW)for(x=i.a,x=x.gab(x);x.A();){n=x.gU(x)
m=n.gaz(n)
l=n.gaK()
k=n.gaL(n)
j=n.gaI(n)
n.saz(0,k)
n.saK(l)
n.saL(0,m)
n.saI(0,j)}}},
mi(d){var x=this
if(d==null)d=A.BU(x,!0,!0)
d.z=x.gj4().length
if(D.h.gaP(x.gj4())!==d)x.gj4().push(d)
return d},
BY(){return this.mi(null)},
abL(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Xc(f)
x=!1
if(j==null)if(l)x=w.gdq()===B.eH||w.gdq()===B.f7||w.gdq()===B.f8||w.gdq()===B.aJ||w.gdq()===B.cR
w.a8o(d,e,g,i,x?w.aJc(g,k,i):j)},
a8o(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ho(d*g/8)
w=new A.On($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/8)
w=new A.On($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ho(d*(g<<1>>>0)/8)
w=new A.Op($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/4)
w=new A.Op($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ho(d*1.5):D.k.ho(d/2)
w=new A.Or($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ho(d/2)
w=new A.Or($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cDU(d,e,g)
else v.a=new A.Os(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Oo(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Oo(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.cYz(d,e,g)
break
case 6:v.a=new A.Yx(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Yv(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Yw(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.cYx(d,e,g)
break
case 10:v.a=A.cYy(d,e,g)
break
case 11:v.a=new A.Yu(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gc_(0)+", "+x.gbO(0)+", "+x.gdq().b+", "+x.gnX()+")"},
gc_(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbO(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdq(){var x=this.a
x=x==null?null:x.gdq()
return x==null?B.aJ:x},
gt6(){var x=this.e
return x==null?this.e=new A.NG(C.P(y.N,y.P)):x},
awR(d,e){var x=this,w=x.b;(w==null?x.b=C.P(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gab(d){var x=this.a
return x.gab(x)},
gan(d){var x=this.a
x=x==null?null:x.gan(x)
if(x==null)x=D.U.gan(new Uint8Array(0))
return x},
h2(){var x=this.a
x=x==null?null:J.ie(x.gan(x))
return x==null?J.ie(this.gan(0)):x},
gnX(){var x=this.a
x=x==null?null:x.geD()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goK(){var x=this.a
return(x==null?null:x.geD())!=null},
glG(){var x=this.a
x=x==null?null:x.glG()
return x==null?0:x},
anD(d,e){return d>=0&&e>=0&&d<this.gc_(0)&&e<this.gbO(0)},
mK(d,e,f,g){var x=this.a
x=x==null?null:x.mK(d,e,f,g)
if(x==null)x=new A.y_(new Uint8Array(0))
return x},
dS(d,e,f){var x=this.a
x=x==null?null:x.dS(d,e,f)
return x==null?new A.f8():x},
mM(d,e){return this.dS(d,e,null)},
jL(d,e){if(d<0||d>=this.gc_(0)||e<0||e>=this.gbO(0))return new A.f8()
return this.dS(d,e,null)},
avM(d,e,f){switch(f.a){case 0:return this.jL(D.k.I(d),D.k.I(e))
case 1:case 3:return this.avN(d,e)
case 2:return this.avL(d,e)}},
avN(d,e){var x,w,v,u,t,s,r=this,q=D.k.I(d),p=q-(d>=0?0:1),o=p+1
q=D.k.I(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b0g(d-p,e-x)
v=r.jL(p,x)
u=w>=r.gbO(0)?v:r.jL(p,w)
t=o>=r.gc_(0)?v:r.jL(o,x)
s=o>=r.gc_(0)||w>=r.gbO(0)?v:r.jL(o,w)
return r.mK(q.$4(v.gaz(v),t.gaz(t),u.gaz(u),s.gaz(s)),q.$4(v.gaK(),t.gaK(),u.gaK(),s.gaK()),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)),q.$4(v.gaI(v),t.gaI(t),u.gaI(u),s.gaI(s)))},
avL(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.I(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.I(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b0f()
r=c4.jL(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jL(c7,w)
n=q?r:c4.jL(c6,w)
m=w<0
l=m||c8>=c4.gc_(0)?r:c4.jL(c8,w)
k=c9>=c4.gc_(0)||m?r:c4.jL(c9,w)
j=c5.$5(t,o.gaz(o),n.gaz(n),l.gaz(l),k.gaz(k))
i=c5.$5(t,o.gaK(),n.gaK(),l.gaK(),k.gaK())
h=c5.$5(t,o.gaL(o),n.gaL(n),l.gaL(l),k.gaL(k))
g=c5.$5(t,o.gaI(o),n.gaI(n),l.gaI(l),k.gaI(k))
f=q?r:c4.jL(c7,x)
e=c8>=c4.gc_(0)?r:c4.jL(c8,x)
d=c9>=c4.gc_(0)?r:c4.jL(c9,x)
a0=c5.$5(t,f.gaz(f),r.gaz(r),e.gaz(e),d.gaz(d))
a1=c5.$5(t,f.gaK(),r.gaK(),e.gaK(),d.gaK())
a2=c5.$5(t,f.gaL(f),r.gaL(r),e.gaL(e),d.gaL(d))
a3=c5.$5(t,f.gaI(f),r.gaI(r),e.gaI(e),d.gaI(d))
a4=!p||v>=c4.gbO(0)?r:c4.jL(c7,v)
a5=v>=c4.gbO(0)?r:c4.jL(c6,v)
a6=c8>=c4.gc_(0)||v>=c4.gbO(0)?r:c4.jL(c8,v)
a7=c9>=c4.gc_(0)||v>=c4.gbO(0)?r:c4.jL(c9,v)
a8=c5.$5(t,a4.gaz(a4),a5.gaz(a5),a6.gaz(a6),a7.gaz(a7))
a9=c5.$5(t,a4.gaK(),a5.gaK(),a6.gaK(),a7.gaK())
b0=c5.$5(t,a4.gaL(a4),a5.gaL(a5),a6.gaL(a6),a7.gaL(a7))
b1=c5.$5(t,a4.gaI(a4),a5.gaI(a5),a6.gaI(a6),a7.gaI(a7))
b2=!p||u>=c4.gbO(0)?r:c4.jL(c7,u)
b3=u>=c4.gbO(0)?r:c4.jL(c6,u)
b4=c8>=c4.gc_(0)||u>=c4.gbO(0)?r:c4.jL(c8,u)
b5=c9>=c4.gc_(0)||u>=c4.gbO(0)?r:c4.jL(c9,u)
b6=c5.$5(t,b2.gaz(b2),b3.gaz(b3),b4.gaz(b4),b5.gaz(b5))
b7=c5.$5(t,b2.gaK(),b3.gaK(),b4.gaK(),b5.gaK())
b8=c5.$5(t,b2.gaL(b2),b3.gaL(b3),b4.gaL(b4),b5.gaL(b5))
b9=c5.$5(t,b2.gaI(b2),b3.gaI(b3),b4.gaI(b4),b5.gaI(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.mK(D.k.I(c0),D.k.I(c1),D.k.I(c2),D.k.I(c3))},
tO(d,e,f){var x
if(y.C.b(f))if(f.geK(f).geD()!=null)if(this.goK()){x=this.a
if(x!=null)x.eM(d,e,f.ge_(f),0,0)
return}x=this.a
if(x!=null)x.jM(d,e,f.gaz(f),f.gaK(),f.gaL(f),f.gaI(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mq(d,e){var x=this.a
return x==null?null:x.mq(0,e)},
av(d){return this.mq(0,null)},
a_l(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdq()
if(a6==null)a6=a2.gnX()
x=B.Zg.h(0,a4)
w=!1
if(a4===a2.gdq())if(a6===a2.gnX()){v=a2.a
w=(v==null?a3:v.geD())==null}if(w)return A.BU(a2,!1,!1)
for(w=a2.gj4(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a7)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Xc(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.Yo(l,k,new Uint8Array(m.subarray(0,C.uR(0,a3,m.length))))}l=q.w
k=q.r
j=A.i5(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.k5(p,u,u):a3
if(s!=null)s.mi(j)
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
if(f==null)f=new A.f8()
for(p=j.a,p=p.gab(p),e=a3,d=0;p.A();){a0=p.gU(p)
a1=A.cN6(D.k.ez(f.ghO()*255),D.k.ez(f.ghD()*255),D.k.ez(f.ghK()*255),0)
if(g.aM(0,a1)){o=g.h(0,a1)
o.toString
a0.se_(0,o)}else{g.m(0,a1,d)
a0.se_(0,d)
e=A.pQ(f,x,h,a6,e)
i.o5(d,e.gaz(e),e.gaK(),e.gaL(e));++d}f.A()}}else{f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.f8()
for(p=j.a,p=p.gab(p);p.A();){A.pQ(f,x,a3,a3,p.gU(p))
f.A()}}if(a5)break}s.toString
return s},
ms(d){return this.a_l(d,!1,null)},
a_j(d){return this.a_l(null,!1,d)},
b67(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.P(x,x)}for(x=new C.df(d,d.r,d.e,C.G(d).i("df<1>"));x.A();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aJc(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cR?w:256
return new A.u7(new Uint8Array(x*f),x,f)
case 4:x=d===B.cR?w:256
return new A.aoj(new Uint16Array(x*f),x,f)
case 5:x=d===B.cR?w:256
return new A.a_z(new Uint32Array(x*f),x,f)
case 6:x=d===B.cR?w:256
return new A.aoh(new Int8Array(x*f),x,f)
case 7:x=d===B.cR?w:256
return new A.aof(new Int16Array(x*f),x,f)
case 8:x=d===B.cR?w:256
return new A.aog(new Int32Array(x*f),x,f)
case 9:x=d===B.cR?w:256
return new A.aoc(new Uint16Array(x*f),x,f)
case 10:x=d===B.cR?w:256
return new A.aod(new Float32Array(x*f),x,f)
case 11:x=d===B.cR?w:256
return new A.aoe(new Float64Array(x*f),x,f)}}}
A.mi.prototype={
geD(){return null}}
A.Ol.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cs(w))
return new A.Ol(w,x.a,x.b,x.c)},
gdq(){return B.h9},
gan(d){return D.dt.gan(this.d)},
glG(){return 16},
goS(){return this.a*this.c*2},
gab(d){return A.cv8(this)},
o3(d,e,f,g,h){return A.ub(A.cv8(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 1},
gpP(){return!0},
mK(d,e,f,g){var x=new Uint16Array(4),w=new A.MJ(x)
x[0]=A.hc(d)
x[1]=A.hc(e)
x[2]=A.hc(f)
x[3]=A.hc(g)
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IK)||f.d!==this)f=A.cv8(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=A.hc(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hc(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hc(g)
if(x>2)v[w+2]=A.hc(h)}},
jM(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hc(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hc(g)
if(x>2){v[w+2]=A.hc(h)
if(x>3)v[w+3]=A.hc(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){}}
A.Om.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cs(w))
return new A.Om(w,x.a,x.b,x.c)},
gdq(){return B.hP},
gan(d){return D.hg.gan(this.d)},
glG(){return 32},
gab(d){return A.cv9(this)},
o3(d,e,f,g,h){return A.ub(A.cv9(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 1},
goS(){return this.a*this.c*4},
gpP(){return!0},
mK(d,e,f,g){var x=new Float32Array(4),w=new A.MK(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IL)||f.d!==this)f=A.cv9(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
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
A.Yu.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cs(w))
return new A.Yu(w,x.a,x.b,x.c)},
gdq(){return B.iQ},
gan(d){return D.hh.gan(this.d)},
gv(d){return this.d.byteLength},
glG(){return 64},
gab(d){return A.cva(this)},
o3(d,e,f,g,h){return A.ub(A.cva(this),e,f,g,h)},
gcf(){return 1},
goS(){return this.a*this.c*8},
gpP(){return!0},
mK(d,e,f,g){var x=new Float64Array(4),w=new A.ML(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IM)||f.d!==this)f=A.cva(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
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
A.Yv.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cs(w))
return new A.Yv(w,x.a,x.b,x.c)},
gdq(){return B.iS},
gan(d){return D.jm.gan(this.d)},
gab(d){return A.cvb(this)},
o3(d,e,f,g,h){return A.ub(A.cvb(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 32767},
gpP(){return!0},
glG(){return 16},
goS(){return this.a*this.c*2},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int16Array(4),s=new A.MM(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IN)||f.d!==this)f=A.cvb(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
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
A.Yw.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cs(w))
return new A.Yw(w,x.a,x.b,x.c)},
gdq(){return B.iT},
gan(d){return D.db.gan(this.d)},
glG(){return 32},
goS(){return this.a*this.c*4},
gab(d){return A.cvc(this)},
o3(d,e,f,g,h){return A.ub(A.cvc(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 2147483647},
gpP(){return!0},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int32Array(4),s=new A.MN(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IO)||f.d!==this)f=A.cvc(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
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
A.Yx.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cs(w))
return new A.Yx(w,x.a,x.b,x.c)},
gdq(){return B.iR},
gan(d){return D.jn.gan(this.d)},
goS(){return this.a*this.c},
gab(d){return A.cvd(this)},
o3(d,e,f,g,h){return A.ub(A.cvd(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){return 127},
gpP(){return!0},
glG(){return 8},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int8Array(4),s=new A.MO(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IP)||f.d!==this)f=A.cvd(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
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
A.On.prototype={
bkL(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cM()
this.d=x},
pr(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cs(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.On(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.eH},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gpP(){return!1},
gan(d){var x=this.d
x===$&&C.a()
return D.U.gan(x)},
glG(){return 1},
gab(d){return A.a_W(this)},
o3(d,e,f,g,h){return A.ub(A.a_W(this),e,f,g,h)},
mK(d,e,f,g){var x=new A.MQ(4,0)
x.hF(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IQ)||f.f!==this)f=A.a_W(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_W(w):x).fU(0,d,e)
w.r.jR(0,f)},
eM(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_W(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_W(w):x).fU(0,d,e)
w.r.hF(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
goS(){return this.e},
geD(){return this.f}}
A.Oo.prototype={
pr(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cs(v))
x=w.e
x=x==null?null:x.e6(0)
return new A.Oo(v,x,w.a,w.b,w.c)},
gdq(){return B.cR},
gan(d){return D.dt.gan(this.d)},
glG(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
goS(){return this.a*this.c*2},
gab(d){return A.cve(this)},
o3(d,e,f,g,h){return A.ub(A.cve(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpP(){return!0},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint16Array(4),s=new A.MR(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IR)||f.d!==this)f=A.cve(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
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
A.Op.prototype={
bkM(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cM()
this.d=x},
pr(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cs(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Op(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.f7},
glG(){return 2},
gan(d){var x=this.d
x===$&&C.a()
return D.U.gan(x)},
gab(d){return A.a_X(this)},
o3(d,e,f,g,h){return A.ub(A.a_X(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gpP(){return!1},
mK(d,e,f,g){var x=new A.MS(4,0)
x.hF(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IS)||f.f!==this)f=A.a_X(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_X(w):x).fU(0,d,e)
w.r.jS(0,f)},
eM(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_X(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_X(w):x).fU(0,d,e)
w.r.hF(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
goS(){return this.e},
geD(){return this.f}}
A.Oq.prototype={
pr(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cs(w))
return new A.Oq(w,x.a,x.b,x.c)},
gdq(){return B.hQ},
gan(d){return D.cs.gan(this.d)},
goS(){return this.a*this.c*4},
glG(){return 32},
gcf(){return 4294967295},
gab(d){return A.cvf(this)},
o3(d,e,f,g,h){return A.ub(A.cvf(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpP(){return!0},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint32Array(4),s=new A.MT(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IT)||f.d!==this)f=A.cvf(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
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
A.Or.prototype={
bkN(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cM()
this.d=x},
pr(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cs(v))}x=w.f
x=x==null?null:x.e6(0)
return new A.Or(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.f8},
gan(d){var x=this.d
x===$&&C.a()
return D.U.gan(x)},
gab(d){return A.a_Y(this)},
o3(d,e,f,g,h){return A.ub(A.a_Y(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gpP(){return!1},
glG(){return 4},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new A.MU(4,new Uint8Array(2))
t.hF(x,w,v,u)
x=t
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IU)||f.e!==this)f=A.a_Y(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_Y(w):x).fU(0,d,e)
w.r.jT(0,f)},
eM(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_Y(w):x).fU(0,d,e)
w.r.jN(f,g,h)},
jM(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_Y(w):x).fU(0,d,e)
w.r.hF(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mq(d,e){},
goS(){return this.e},
geD(){return this.f}}
A.Os.prototype={
pr(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cs(v))
x=w.e
x=x==null?null:x.e6(0)
return new A.Os(v,x,w.a,w.b,w.c)},
gdq(){return B.aJ},
gan(d){return D.U.gan(this.d)},
goS(){return this.a*this.c},
glG(){return 8},
gab(d){return A.b9U(this)},
o3(d,e,f,g,h){return A.ub(A.b9U(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gpP(){return!1},
mK(d,e,f,g){var x=A.cUy(D.k.I(D.k.aB(d,0,255)),D.k.I(D.k.aB(e,0,255)),D.k.I(D.k.aB(f,0,255)),D.k.I(D.k.aB(g,0,255)))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IV)||f.d!==this)f=A.b9U(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lu(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eM(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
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
mq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.pQ(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.aB(C.cb(k.gaz(k)),0,255)
j=m.d
D.U.j3(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.aB(C.cb(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cb(k.gaK()),0,255)
v=J.cAl(D.U.gan(m.d),0,null)
D.dt.j3(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.aB(C.cb(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cb(k.gaK()),0,255)
u=j?0:D.i.aB(C.cb(k.gaL(k)),0,255)
t=j?0:D.i.aB(C.cb(k.gaI(k)),0,255)
s=J.oS(D.U.gan(m.d),0,null)
D.cs.j3(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.aB(C.cb(k.gaz(k)),0,255)
w=j?0:D.i.aB(C.cb(k.gaK()),0,255)
u=j?0:D.i.aB(C.cb(k.gaL(k)),0,255)
for(r=A.b9U(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.A();){if(q){o=r.c
n=D.k.I(D.i.aB(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saK(w)
r.saL(0,u)}}},
geD(){return this.e}}
A.akk.prototype={
P(){return"Interpolation."+this.b}}
A.b8O.prototype={}
A.aoc.prototype={
e6(d){return new A.aoc(new Uint16Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.dt.gan(this.c)},
gdq(){return B.h9},
gcf(){return 1},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hc(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hc(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hc(f)
if(v>2)x[d+2]=A.hc(g)}},
o2(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
m4(d){var x=this.c[d*this.b],w=$.i3
return(w!=null?w:A.iX())[x]},
m2(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.i3
return(x!=null?x:A.iX())[w]},
m1(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.i3
return(x!=null?x:A.iX())[w]},
nh(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.i3
return(x!=null?x:A.iX())[w]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.aod.prototype={
e6(d){return new A.aod(new Float32Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.hg.gan(this.c)},
gdq(){return B.hP},
gcf(){return 1},
eI(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o5(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.aoe.prototype={
e6(d){return new A.aoe(new Float64Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.hh.gan(this.c)},
gdq(){return B.iQ},
gcf(){return 1},
eI(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o5(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.aof.prototype={
e6(d){return new A.aof(new Int16Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.jm.gan(this.c)},
gdq(){return B.iS},
gcf(){return 32767},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.aog.prototype={
e6(d){return new A.aog(new Int32Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.db.gan(this.c)},
gdq(){return B.iT},
gcf(){return 2147483647},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.aoh.prototype={
e6(d){return new A.aoh(new Int8Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.jn.gan(this.c)},
gdq(){return B.iR},
gcf(){return 127},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.aoj.prototype={
e6(d){return new A.aoj(new Uint16Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.dt.gan(this.c)},
gdq(){return B.cR},
gcf(){return 65535},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.a_z.prototype={
e6(d){return new A.a_z(new Uint32Array(C.cs(this.c)),this.a,this.b)},
gan(d){return D.cs.gan(this.c)},
gdq(){return B.hQ},
gcf(){return 4294967295},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nh(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.u7.prototype={
e6(d){return A.cFz(this)},
gan(d){return D.U.gan(this.c)},
gdq(){return B.aJ},
gcf(){return 255},
eI(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o5(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
KI(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.I(f)
if(v>2){x[d+2]=D.i.I(g)
if(v>3)x[d+3]=D.i.I(h)}}},
o2(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
m2(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
m1(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nh(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rp(d,e){return this.eI(0,d,0,e)},
ro(d,e){return this.eI(0,d,1,e)},
rn(d,e){return this.eI(0,d,2,e)},
rm(d,e){return this.eI(0,d,3,e)}}
A.IK.prototype={
e6(d){var x=this
return new A.IK(x.a,x.b,x.c,x.d)},
gdq(){return B.h9},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 1},
gi6(d){return this.a},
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
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hc(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaz(0)},
se_(d,e){this.saz(0,e)},
gaz(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hc(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaK(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saK(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hc(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaL(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saL(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hc(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.i3
w=(x!=null?x:A.iX())[w]}else w=0
return w},
saI(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaK()
u=u.d
w=this.c
v=A.hc(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghO(){return this.gaz(0)/1},
shO(d){this.saz(0,d)},
ghD(){return this.gaK()/1},
shD(d){this.saK(d)},
ghK(){return this.gaL(0)/1},
shK(d){this.saL(0,d)},
ghS(){return this.gaI(0)/1},
shS(d){this.saI(0,d)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
if(x.d.c>0){x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))}},
jN(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hc(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hc(e)
if(t>2)u[v.c+2]=A.hc(f)}}},
hF(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hc(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hc(e)
if(t>2){u[v.c+2]=A.hc(f)
if(t>3)u[v.c+3]=A.hc(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IK){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IL.prototype={
e6(d){var x=this
return new A.IL(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 1},
gdq(){return B.hP},
gi6(d){return this.a},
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
gaK(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saK(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaL(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saL(d,e){var x,w=this.d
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
ghD(){return this.gaK()/1},
shD(d){this.saK(d)},
ghK(){return this.gaL(0)/1},
shK(d){this.saL(0,d)},
ghS(){return this.gaI(0)/1},
shS(d){this.saI(0,d)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hF(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IL){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IM.prototype={
e6(d){var x=this
return new A.IM(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 1},
gdq(){return B.iQ},
gi6(d){return this.a},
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
gaK(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saK(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaL(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saL(d,e){var x,w=this.d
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
ghD(){return this.gaK()/1},
shD(d){this.saK(d)},
ghK(){return this.gaL(0)/1},
shK(d){this.saL(0,d)},
ghS(){return this.gaI(0)/1},
shS(d){this.saI(0,d)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hF(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IM){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IN.prototype={
e6(d){var x=this
return new A.IN(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 32767},
gdq(){return B.iS},
gi6(d){return this.a},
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
gaK(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saK(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaL(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saL(d,e){var x,w,v=this.d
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
ghD(){return this.gaK()/32767},
shD(d){this.saK(d*32767)},
ghK(){return this.gaL(0)/32767},
shK(d){this.saL(0,d*32767)},
ghS(){return this.gaI(0)/32767},
shS(d){this.saI(0,d*32767)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hF(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IN){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IO.prototype={
e6(d){var x=this
return new A.IO(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 2147483647},
gdq(){return B.iT},
gi6(d){return this.a},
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
gaK(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saK(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaL(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saL(d,e){var x,w,v=this.d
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
ghD(){return this.gaK()/2147483647},
shD(d){this.saK(d*2147483647)},
ghK(){return this.gaL(0)/2147483647},
shK(d){this.saL(0,d*2147483647)},
ghS(){return this.gaI(0)/2147483647},
shS(d){this.saI(0,d*2147483647)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hF(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IO){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IP.prototype={
e6(d){var x=this
return new A.IP(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 127},
gdq(){return B.iR},
gi6(d){return this.a},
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
gaK(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saK(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaL(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saL(d,e){var x,w,v=this.d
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
ghD(){return this.gaK()/127},
shD(d){this.saK(d*127)},
ghK(){return this.gaL(0)/127},
shK(d){this.saL(0,d*127)},
ghS(){return this.gaI(0)/127},
shS(d){this.saI(0,d*127)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hF(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IP){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.b9T.prototype={
A(){var x=this,w=x.a
if(w.gi6(w)+1>x.d){w.fU(0,x.b,w.giq(w)+1)
return w.giq(w)<=x.e}return w.A()},
gU(d){return this.a}}
A.IQ.prototype={
e6(d){var x=this
return new A.IQ(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcf(){return this.f.gcf()},
gdq(){return B.eH},
gi6(d){return this.a},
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
Xv(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fN(x[w],v)&1},
oe(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Xv(0,d):0
else x=w.o2(0,this.Xv(0,0),d)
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
s=B.b79[w]
v=D.i.ev(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oe(e)},
m(d,e,f){return this.jR(e,f)},
ge_(d){return this.Xv(0,0)},
se_(d,e){this.jR(0,e)},
gaz(d){return this.oe(0)},
saz(d,e){this.jR(0,e)},
gaK(){return this.oe(1)},
saK(d){this.jR(1,d)},
gaL(d){return this.oe(2)},
saL(d,e){this.jR(2,e)},
gaI(d){return this.oe(3)},
saI(d,e){this.jR(3,e)},
ghO(){return this.oe(0)/this.f.gcf()},
shO(d){this.jR(0,d*this.f.gcf())},
ghD(){return this.oe(1)/this.f.gcf()},
shD(d){this.jR(1,d*this.f.gcf())},
ghK(){return this.oe(2)/this.f.gcf()},
shK(d){this.jR(2,d*this.f.gcf())},
ghS(){return this.oe(3)/this.f.gcf()},
shS(d){this.jR(3,d*this.f.gcf())},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.jR(0,e.gaz(e))
x.jR(1,e.gaK())
x.jR(2,e.gaL(e))
x.jR(3,e.gaI(e))},
jN(d,e,f){var x=this,w=x.f.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2)x.jR(2,f)}}},
hF(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2){x.jR(2,f)
if(w>3)x.jR(3,g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IQ){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.au(e)
if(x.gv(e)!==v)return!1
if(u.oe(0)!==x.h(e,0))return!1
if(v>1){if(u.oe(1)!==x.h(e,1))return!1
if(v>2){if(u.oe(2)!==x.h(e,2))return!1
if(v>3)if(u.oe(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.f}}
A.IR.prototype={
e6(d){var x=this
return new A.IR(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcf(){return this.d.gcf()},
gdq(){return B.cR},
gi6(d){return this.a},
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
bZ(d,e){var x=this.d,w=x.e
if(w!=null)x=w.o2(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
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
else x=w.m4(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaK(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.m2(x.d[this.c])
return x},
saK(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaL(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.m1(x.d[this.c])
return x},
saL(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaI(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nh(x.d[this.c])
return x},
saI(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghO(){return this.gaz(0)/this.d.gcf()},
shO(d){this.saz(0,d*this.d.gcf())},
ghD(){return this.gaK()/this.d.gcf()},
shD(d){this.saK(d*this.d.gcf())},
ghK(){return this.gaL(0)/this.d.gcf()},
shK(d){this.saL(0,d*this.d.gcf())},
ghS(){return this.gaI(0)/this.d.gcf()},
shS(d){this.saI(0,d*this.d.gcf())},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hF(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IR){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.au(e)
if(x.gv(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IS.prototype={
e6(d){var x=this
return new A.IS(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcf(){return this.f.gcf()},
gdq(){return B.f7},
gaja(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gi6(d){return this.a},
giq(d){return this.b},
fU(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gaja()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaja()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Xw(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fN(x[w],v)&3},
of(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Xw(0,d):0
else x=w.o2(0,this.Xw(0,0),d)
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
s=B.aCl[D.i.Y(w,1)]
v=D.i.ev(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.of(e)},
m(d,e,f){return this.jS(e,f)},
ge_(d){return this.Xw(0,0)},
se_(d,e){this.jS(0,e)},
gaz(d){return this.of(0)},
saz(d,e){this.jS(0,e)},
gaK(){return this.of(1)},
saK(d){this.jS(1,d)},
gaL(d){return this.of(2)},
saL(d,e){this.jS(2,e)},
gaI(d){return this.of(3)},
saI(d,e){this.jS(3,e)},
ghO(){return this.of(0)/this.f.gcf()},
shO(d){this.jS(0,d*this.f.gcf())},
ghD(){return this.of(1)/this.f.gcf()},
shD(d){this.jS(1,d*this.f.gcf())},
ghK(){return this.of(2)/this.f.gcf()},
shK(d){this.jS(2,d*this.f.gcf())},
ghS(){return this.of(3)/this.f.gcf()},
shS(d){this.jS(3,d*this.f.gcf())},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.jS(0,e.gaz(e))
x.jS(1,e.gaK())
x.jS(2,e.gaL(e))
x.jS(3,e.gaI(e))},
jN(d,e,f){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2)x.jS(2,f)}}},
hF(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2){x.jS(2,f)
if(w>3)x.jS(3,g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IS){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.au(e)
if(x.gv(e)!==v)return!1
if(u.of(0)!==x.h(e,0))return!1
if(v>1){if(u.of(1)!==x.h(e,1))return!1
if(v>2){if(u.of(2)!==x.h(e,2))return!1
if(v>3)if(u.of(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.f}}
A.IT.prototype={
e6(d){var x=this
return new A.IT(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcf(){return 4294967295},
gdq(){return B.hQ},
gi6(d){return this.a},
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
gaK(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saK(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaL(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saL(d,e){var x,w,v=this.d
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
ghD(){return this.gaK()/4294967295},
shD(d){this.saK(d*4294967295)},
ghK(){return this.gaL(0)/4294967295},
shK(d){this.saL(0,d*4294967295)},
ghS(){return this.gaI(0)/4294967295},
shS(d){this.saI(0,d*4294967295)},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hF(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IT){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=J.au(e)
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
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.IU.prototype={
e6(d){var x=this
return new A.IU(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.e.f},
gcf(){return this.e.gcf()},
gdq(){return B.f8},
gi6(d){return this.a},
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
Xx(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fN(x[w],v)&15},
og(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Xx(0,d):0
else x=w.o2(0,this.Xx(0,0),d)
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
h(d,e){return this.og(e)},
m(d,e,f){return this.jT(e,f)},
ge_(d){return this.Xx(0,0)},
se_(d,e){this.jT(0,e)},
gaz(d){return this.og(0)},
saz(d,e){this.jT(0,e)},
gaK(){return this.og(1)},
saK(d){this.jT(1,d)},
gaL(d){return this.og(2)},
saL(d,e){this.jT(2,e)},
gaI(d){return this.og(3)},
saI(d,e){this.jT(3,e)},
ghO(){return this.og(0)/this.e.gcf()},
shO(d){this.jT(0,d*this.e.gcf())},
ghD(){return this.og(1)/this.e.gcf()},
shD(d){this.jT(1,d*this.e.gcf())},
ghK(){return this.og(2)/this.e.gcf()},
shK(d){this.jT(2,d*this.e.gcf())},
ghS(){return this.og(3)/this.e.gcf()},
shS(d){this.jT(3,d*this.e.gcf())},
gj8(){return A.jS(this)},
hE(d,e){var x=this
x.jT(0,e.gaz(e))
x.jT(1,e.gaK())
x.jT(2,e.gaL(e))
x.jT(3,e.gaI(e))},
jN(d,e,f){var x=this,w=x.e.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2)x.jT(2,f)}}},
hF(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2){x.jT(2,f)
if(w>3)x.jT(3,g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IU){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){v=u.e.c
x=J.au(e)
if(x.gv(e)!==v)return!1
if(u.og(0)!==x.h(e,0))return!1
if(v>1){if(u.og(1)!==x.h(e,1))return!1
if(v>2){if(u.og(2)!==x.h(e,2))return!1
if(v>3)if(u.og(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.e}}
A.IV.prototype={
e6(d){var x=this
return new A.IV(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcf(){return this.d.gcf()},
gdq(){return B.aJ},
gi6(d){return this.a},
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
bZ(d,e){var x=this.d,w=x.e
if(w!=null)x=w.o2(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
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
else x=w.m4(x.d[this.c])
return x},
saz(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(D.k.aB(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaK(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.m2(w.d[x.c])
return w},
saK(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.I(D.k.aB(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaL(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.m1(w.d[x.c])
return w},
saL(d,e){var x,w=this.d,v=w.c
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
else w=v>3?w.d[x.c+3]:255}else w=v.nh(w.d[x.c])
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
ghD(){return this.gaK()/this.d.gcf()},
shD(d){this.saK(d*this.d.gcf())},
ghK(){return this.gaL(0)/this.d.gcf()},
shK(d){this.saL(0,d*this.d.gcf())},
ghS(){return this.gaI(0)/this.d.gcf()},
shS(d){this.saI(0,d*this.d.gcf())},
gj8(){return this.d.c===2?this.gaz(0):A.jS(this)},
hE(d,e){var x=this
if(x.d.e!=null)x.se_(0,e.ge_(e))
else{x.saz(0,e.gaz(e))
x.saK(e.gaK())
x.saL(0,e.gaL(e))
x.saI(0,e.gaI(e))}},
jN(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hF(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gab(d){return new A.ih(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IV){x=C.a5(u,C.G(u).i("C.E"))
x=C.bb(x)
w=C.a5(e,C.G(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.au(e)
if(x.gv(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a5(this,C.G(this).i("C.E"))
return C.bb(x)},
ms(d){return A.pQ(this,null,d,null,null)},
$ie9:1,
$ie2:1,
geK(d){return this.d}}
A.f8.prototype={
e6(d){return new A.f8()},
geK(d){return $.cOQ()},
gi6(d){return 0},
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
gaK(){return 0},
saK(d){},
gaL(d){return 0},
saL(d,e){},
gaI(d){return 0},
saI(d,e){},
ghO(){return 0},
shO(d){},
ghD(){return 0},
shD(d){},
ghK(){return 0},
shK(d){},
ghS(){return 0},
shS(d){},
gj8(){return 0},
hE(d,e){},
jN(d,e,f){},
hF(d,e,f,g){},
fU(d,e,f){},
gU(d){return this},
A(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.f8},
gu(d){return 0},
gab(d){return new A.ih(this)},
ms(d){return this},
$ie9:1,
$ie2:1}
A.aX4.prototype={
P(){return"FlipDirection."+this.b}}
A.Yy.prototype={
k(d){return"ImageException: "+this.a},
$id2:1}
A.mn.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.L(this.a,this.d+e)},
m(d,e,f){J.cz(this.a,this.d+e,f)
return f},
pT(d,e,f,g){var x=this.a,w=J.e0(x),v=this.d+d
if(f instanceof A.mn)w.ea(x,v,v+e,f.a,f.d+g)
else w.ea(x,v,v+e,y.L.a(f),g)},
xd(d,e,f){return this.pT(d,e,f,0)},
bfx(d,e,f){var x=this.a,w=this.d+d
J.v0(x,w,w+e,f)},
TY(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.d6(x.a,x.e,d,w+e)},
it(d){return this.TY(d,0,null)},
yf(d,e){return this.TY(d,0,e)},
L0(d,e){return this.TY(d,e,null)},
cr(){return J.L(this.a,this.d++)},
iD(d){var x=this.it(d)
this.d=this.d+(x.c-x.d)
return x},
iE(d){var x,w,v,u,t,s=this
if(d==null){x=C.c([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.L(u,v)
if(t===0)return C.hW(x,0,null)
x.push(t)}throw C.t(A.cl("EOF reached without finding string terminator (length: "+C.H(d)+")"))}return C.hW(s.iD(d).h2(),0,null)},
Js(){return this.iE(null)},
apw(d){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.L(v,w)
s.push(u)
if(u===10||s.length>=d)return C.hW(s,0,null)}return C.hW(s,0,null)},
bie(){return this.apw(256)},
bif(){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.L(v,w)
if(u===0)return new C.Eo(!0).B5(s,0,null,!0)
s.push(u)}return D.bg.a_C(0,s,!0)},
aq(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
q_(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
a9(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255,t=J.L(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Sb(){return A.dgY(this.a2w())},
a2w(){var x=this,w=J.L(x.a,x.d++)&255,v=J.L(x.a,x.d++)&255,u=J.L(x.a,x.d++)&255,t=J.L(x.a,x.d++)&255,s=J.L(x.a,x.d++)&255,r=J.L(x.a,x.d++)&255,q=J.L(x.a,x.d++)&255,p=J.L(x.a,x.d++)&255
if(x.e)return(D.i.ef(w,56)|D.i.ef(v,48)|D.i.ef(u,40)|D.i.ef(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ef(p,56)|D.i.ef(q,48)|D.i.ef(r,40)|D.i.ef(s,32)|t<<24|u<<16|v<<8|w)>>>0},
Ec(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.aqm(e,f)
x=w.b+w.d+e
return J.aM8(v,x,f<=0?w.c:x+f)},
dJ(d){return this.Ec(0,0,0)},
aqm(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dO(D.U.gan(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aM8(u,x,x+v)
return new Uint8Array(C.cs(x))},
h2(){return this.aqm(0,null)},
JM(){var x=this.a
if(y.D.b(x))return J.oS(D.U.gan(x),x.byteOffset+this.d,null)
return J.oS(D.U.gan(this.h2()),0,null)}}
A.anY.prototype={
b9(d){var x,w,v=this
if(v.a===v.c.length)v.aLZ()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
l_(d){var x,w,v,u,t=this,s=J.bL(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.a9s(w-u)
D.U.hi(v,x,w,d)
t.a+=s},
k_(d){var x=this
if(x.b){x.b9(D.i.Y(d,8)&255)
x.b9(d&255)
return}x.b9(d&255)
x.b9(D.i.Y(d,8)&255)},
ip(d){var x=this
if(x.b){x.b9(D.i.Y(d,24)&255)
x.b9(D.i.Y(d,16)&255)
x.b9(D.i.Y(d,8)&255)
x.b9(d&255)
return}x.b9(d&255)
x.b9(D.i.Y(d,8)&255)
x.b9(D.i.Y(d,16)&255)
x.b9(D.i.Y(d,24)&255)},
bkD(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dO(D.hg.gan(v),0,null)
if(w.b){w.b9(x[3])
w.b9(x[2])
w.b9(x[1])
w.b9(x[0])
return}w.b9(x[0])
w.b9(x[1])
w.b9(x[2])
w.b9(x[3])},
bkE(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dO(D.hh.gan(v),0,null)
if(w.b){w.b9(x[7])
w.b9(x[6])
w.b9(x[5])
w.b9(x[4])
w.b9(x[3])
w.b9(x[2])
w.b9(x[1])
w.b9(x[0])
return}w.b9(x[0])
w.b9(x[1])
w.b9(x[2])
w.b9(x[3])
w.b9(x[4])
w.b9(x[5])
w.b9(x[6])
w.b9(x[7])},
a9s(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.U.hi(u,0,v,w)
this.c=u},
aLZ(){return this.a9s(null)},
gv(d){return this.a}}
A.Q_.prototype={
I(d){var x=this.b
return x===0?0:D.i.fV(this.a,x)},
r7(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Q_&&this.a===e.a&&this.b===e.b},
gu(d){return C.aH(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mn)","y(qQ,y,y)","y([y])","~(Ci,B<y>)","~(y,y,y,y,y,dM)","~(q,qh)","~(y)","B<y>(B<y>{level:y?,windowBits:y})","~(y,ko)","Ci(y)"])
A.b_y.prototype={
$2(d,e){var x=A.cDK(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b_z.prototype={
$2(d,e){var x=e.e6(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b_A.prototype={
$2(d,e){var x=A.cDK(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aOl.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hF(x.ch.m4(d),x.ch.m2(d),x.ch.m1(d),x.ch.nh(d))}else w.hF(d,e,f,g)
w.A();++u.a}},
$S:952}
A.aVp.prototype={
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
$S:953}
A.b1_.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cr(),r=t.cr()
t=this.a
if(!t.d.y.aM(0,s))throw C.t(A.cl("Invalid Component in SOS block"))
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
A.bah.prototype={
$1(d){return d!==""},
$S:7}
A.bll.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:162}
A.b0g.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:954}
A.b0f.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:955};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.avT.prototype,"gbb7",0,1,null,["$3$level$windowBits","$1"],["alI","qJ"],7,0,0)
x(A.ko.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.yE.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.Hb.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.vY.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.H7.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.BT.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.Ha.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.H8.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
x(A.H9.prototype,"gvb",1,0,function(){return[0]},["$1","$0"],["iF","I"],2,0,0)
var s
w(s=A.akp.prototype,"gaJI","aJJ",3)
w(s,"gaJL","aJM",3)
w(s,"gaJN","aJO",3)
w(s,"gaJC","aJD",3)
w(s,"gaJE","aJF",3)
v(A,"dhe","d4i",0)
v(A,"dh7","d4a",0)
v(A,"dh5","d48",0)
v(A,"dhc","d4g",0)
v(A,"dhd","d4h",0)
v(A,"dhb","d4f",0)
v(A,"dha","d4e",0)
v(A,"dh9","d4d",0)
v(A,"dhg","d4k",0)
v(A,"dhf","d4j",0)
v(A,"dh8","d4b",0)
v(A,"dh6","d49",0)
v(A,"dhr","d4v",0)
v(A,"dhp","d4t",0)
v(A,"dhh","d4l",0)
v(A,"dhj","d4n",0)
v(A,"dhi","d4m",0)
v(A,"dhk","d4o",0)
v(A,"dhs","d4w",0)
v(A,"dhq","d4u",0)
v(A,"dhl","d4p",0)
v(A,"dhm","d4q",0)
v(A,"dhn","d4r",0)
v(A,"dho","d4s",0)
u(A.a3x.prototype,"gaZa","aZb",6)
u(A.akh.prototype,"gbbw","bbx",6)
t(A,"cyQ",3,null,["$3"],["d4x"],1,0)
t(A,"dht",3,null,["$3"],["d4y"],1,0)
t(A,"dhy",3,null,["$3"],["d4D"],1,0)
t(A,"dhz",3,null,["$3"],["d4E"],1,0)
t(A,"dhA",3,null,["$3"],["d4F"],1,0)
t(A,"dhB",3,null,["$3"],["d4G"],1,0)
t(A,"dhC",3,null,["$3"],["d4H"],1,0)
t(A,"dhD",3,null,["$3"],["d4I"],1,0)
t(A,"dhE",3,null,["$3"],["d4J"],1,0)
t(A,"dhF",3,null,["$3"],["d4K"],1,0)
t(A,"dhu",3,null,["$3"],["d4z"],1,0)
t(A,"dhv",3,null,["$3"],["d4A"],1,0)
t(A,"dhw",3,null,["$3"],["d4B"],1,0)
t(A,"dhx",3,null,["$3"],["d4C"],1,0)
t(A,"dhJ",6,null,["$6"],["d54"],4,0)
t(A,"dhK",6,null,["$6"],["d55"],4,0)
t(A,"dhI",6,null,["$6"],["d53"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.b_j,A.bmt,A.bmu,A.aS0,A.t1,A.bLC,A.ceb,A.b0o,A.bms,A.avT,A.b0v,A.b8e,A.ih,A.tM,A.azE,A.ahu,A.qh,A.ko,A.aOm,A.Fa,A.aRO,A.aRK,A.ahC,A.aVn,A.ahD,A.ahE,A.ahF,A.Xi,A.aDL,A.Y3,A.Y4,A.aiQ,A.b_v,A.ajN,A.aeb,A.GT,A.b0W,A.Ci,A.b0Y,A.Sz,A.ako,A.b11,A.b12,A.akp,A.a03,A.baf,A.wD,A.PS,A.bb_,A.PR,A.bb1,A.apc,A.apf,A.a0h,A.a0g,A.PT,A.apj,A.rx,A.asZ,A.bjS,A.at1,A.bjU,A.at2,A.bjV,A.b2H,A.bl8,A.a3w,A.bl9,A.ble,A.bli,A.blk,A.a3v,A.blj,A.bla,A.KB,A.atF,A.atH,A.atG,A.atI,A.a3x,A.atD,A.blf,A.atE,A.bm1,A.a3F,A.ajw,A.Ya,A.au_,A.Yo,A.b8O,A.b9T,A.Yy,A.mn,A.anY,A.Q_])
w(A.ck8,A.bmt)
w(A.ck9,A.bmu)
x(C.hY,[A.S4,A.adf,A.aPz,A.n6,A.acZ,A.n9,A.md,A.NL,A.Gg,A.tC,A.Oa,A.PI,A.a01,A.CP,A.CQ,A.ue,A.ov,A.Kp,A.kZ,A.rO,A.KC,A.RG,A.b_t,A.aiG,A.akk,A.aX4])
w(A.b0u,A.b0v)
w(A.anZ,A.b8e)
x(C.C,[A.MJ,A.MK,A.ML,A.MM,A.MN,A.MO,A.MQ,A.MR,A.MS,A.MT,A.MU,A.y_,A.na,A.mi,A.IK,A.IL,A.IM,A.IN,A.IO,A.IP,A.IQ,A.IR,A.IS,A.IT,A.IU,A.IV,A.f8])
x(A.y_,[A.ae5,A.Fw])
w(A.NG,A.tM)
x(C.hL,[A.b_y,A.b_z,A.b_A,A.bll])
x(A.ko,[A.yE,A.H6,A.Hb,A.vY,A.H7,A.BT,A.Ha,A.H8,A.H9,A.Of,A.Oe,A.Og])
x(A.aRO,[A.Vk,A.aVo,A.aYN,A.ajM,A.OR,A.a02,A.bag,A.bb0,A.bb6,A.bjG,A.bjT,A.atZ])
x(C.ek,[A.aOl,A.aVp,A.b1_,A.bah,A.b0g,A.b0f])
w(A.aSa,A.Vk)
w(A.b0x,A.aVn)
x(A.b0x,[A.akc,A.b0y,A.b0z,A.b0A,A.ake])
w(A.akd,A.Xi)
w(A.akf,A.Y4)
w(A.b_u,A.Fa)
x(A.GT,[A.GU,A.Ym])
w(A.akg,A.a03)
w(A.b0B,A.baf)
w(A.IZ,A.aRK)
x(A.wD,[A.apa,A.apb,A.apd,A.ape,A.aph,A.api])
x(A.PS,[A.a0f,A.apg])
x(A.a0h,[A.uf,A.lt])
w(A.akh,A.a3x)
w(A.aki,A.a3F)
w(A.akj,A.au_)
x(A.mi,[A.Ol,A.Om,A.Yu,A.Yv,A.Yw,A.Yx,A.On,A.Oo,A.Op,A.Oq,A.Or,A.Os])
x(A.b8O,[A.aoc,A.aod,A.aoe,A.aof,A.aog,A.aoh,A.aoj,A.a_z,A.u7])})()
C.eh(b.typeUniverse,JSON.parse('{"MJ":{"e9":[],"C":["bC"],"C.E":"bC"},"MK":{"e9":[],"C":["bC"],"C.E":"bC"},"ML":{"e9":[],"C":["bC"],"C.E":"bC"},"MM":{"e9":[],"C":["bC"],"C.E":"bC"},"MN":{"e9":[],"C":["bC"],"C.E":"bC"},"MO":{"e9":[],"C":["bC"],"C.E":"bC"},"MQ":{"e9":[],"C":["bC"],"C.E":"bC"},"MR":{"e9":[],"C":["bC"],"C.E":"bC"},"MS":{"e9":[],"C":["bC"],"C.E":"bC"},"MT":{"e9":[],"C":["bC"],"C.E":"bC"},"MU":{"e9":[],"C":["bC"],"C.E":"bC"},"y_":{"e9":[],"C":["bC"],"C.E":"bC"},"ae5":{"e9":[],"C":["bC"],"C.E":"bC"},"Fw":{"e9":[],"C":["bC"],"C.E":"bC"},"yE":{"ko":[]},"H6":{"ko":[]},"Hb":{"ko":[]},"vY":{"ko":[]},"H7":{"ko":[]},"BT":{"ko":[]},"Ha":{"ko":[]},"H8":{"ko":[]},"H9":{"ko":[]},"Of":{"ko":[]},"Oe":{"ko":[]},"Og":{"ko":[]},"akd":{"Xi":[]},"akf":{"Y4":[]},"GU":{"GT":[]},"Ym":{"GT":[]},"akg":{"a03":[]},"apa":{"wD":[]},"apb":{"wD":[]},"apd":{"wD":[]},"ape":{"wD":[]},"aph":{"wD":[]},"api":{"wD":[]},"a0f":{"PS":[]},"apg":{"PS":[]},"uf":{"a0h":["uf"]},"lt":{"a0h":["lt"]},"aki":{"a3F":[]},"na":{"C":["e2"],"C.E":"e2"},"mi":{"C":["e2"]},"Ol":{"mi":[],"C":["e2"],"C.E":"e2"},"Om":{"mi":[],"C":["e2"],"C.E":"e2"},"Yu":{"mi":[],"C":["e2"],"C.E":"e2"},"Yv":{"mi":[],"C":["e2"],"C.E":"e2"},"Yw":{"mi":[],"C":["e2"],"C.E":"e2"},"Yx":{"mi":[],"C":["e2"],"C.E":"e2"},"On":{"mi":[],"C":["e2"],"C.E":"e2"},"Oo":{"mi":[],"C":["e2"],"C.E":"e2"},"Op":{"mi":[],"C":["e2"],"C.E":"e2"},"Oq":{"mi":[],"C":["e2"],"C.E":"e2"},"Or":{"mi":[],"C":["e2"],"C.E":"e2"},"Os":{"mi":[],"C":["e2"],"C.E":"e2"},"IK":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IL":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IM":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IN":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IO":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IP":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IQ":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IR":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IS":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IT":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IU":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"IV":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"f8":{"e2":[],"e9":[],"C":["bC"],"C.E":"bC"},"Yy":{"d2":[]},"e2":{"e9":[],"C":["bC"]}}'))
var y=(function rtii(){var x=C.a_
return{G:x("e9"),n:x("ahC"),W:x("ahE"),f:x("Ya"),x:x("ajw"),Y:x("ajN"),P:x("qh"),r:x("ko"),I:x("mi"),k:x("YJ"),E:x("D<aeb>"),Q:x("D<ahD>"),m:x("D<Xi>"),b:x("D<Y4>"),A:x("D<Ya>"),g:x("D<na>"),M:x("D<B<B<B<y>>>>"),o:x("D<B<B<y>>>"),S:x("D<B<y>>"),d:x("D<a03>"),X:x("D<PR>"),u:x("D<wD>"),l:x("D<apf>"),T:x("D<q>"),R:x("D<at2>"),a:x("D<dM>"),h:x("D<KB>"),F:x("D<atE>"),J:x("D<a3F>"),_:x("D<azE>"),H:x("D<Sz>"),t:x("D<y>"),v:x("D<GT?>"),j:x("D<ako?>"),w:x("D<qQ?>"),e:x("D<dM?>"),y:x("D<~(mn)>"),c:x("Ci"),q:x("B<YJ>"),z:x("B<a3v>"),K:x("B<KB>"),L:x("B<y>"),C:x("e2"),aG:x("PR"),a2:x("apc"),cK:x("a0f"),O:x("PS"),ab:x("a0g"),aM:x("PT"),i:x("Q_"),N:x("q"),aL:x("at1"),bk:x("qQ"),D:x("dM"),V:x("a3v"),bQ:x("atF"),bl:x("atG"),bt:x("atI"),U:x("b2<q>"),bc:x("aDL"),p:x("y"),a7:x("akb?"),bT:x("B<GT?>?"),ac:x("dM?"),ak:x("a3w?"),B:x("KB?"),Z:x("atH?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.uW=new A.acZ(0,"direct")
B.uX=new A.acZ(1,"alpha")
B.Cb=new A.md(0,"none")
B.uY=new A.md(3,"bitfields")
B.uZ=new A.md(6,"alphaBitfields")
B.lC=new A.adf(0,"littleEndian")
B.jW=new A.adf(1,"bigEndian")
B.iC=new A.bms()
B.aaz=new A.avT()
B.aaT=new A.ck8()
B.vi=new A.ck9()
B.D1=new A.aPz(4,"luminance")
B.ahm=new A.Gg(0,"red")
B.ahn=new A.Gg(1,"green")
B.aho=new A.Gg(2,"blue")
B.ahp=new A.Gg(3,"alpha")
B.ahq=new A.Gg(4,"other")
B.EM=new A.NL(0,"uint")
B.wF=new A.NL(1,"half")
B.wG=new A.NL(2,"float")
B.EN=new A.tC(0,"none")
B.ahQ=new A.aX4(2,"both")
B.eH=new A.n6(0,"uint1")
B.f7=new A.n6(1,"uint2")
B.hP=new A.n6(10,"float32")
B.iQ=new A.n6(11,"float64")
B.f8=new A.n6(2,"uint4")
B.aJ=new A.n6(3,"uint8")
B.cR=new A.n6(4,"uint16")
B.hQ=new A.n6(5,"uint32")
B.iR=new A.n6(6,"int8")
B.iS=new A.n6(7,"int16")
B.iT=new A.n6(8,"int32")
B.h9=new A.n6(9,"float16")
B.ahX=new A.aiG(1,"page")
B.bP=new A.aiG(2,"sequence")
B.x_=new A.b_t(1,"deflate")
B.Ft=new A.Oa(2,"cur")
B.aA=new A.n9(0,"none")
B.Gd=new A.n9(1,"byte")
B.Ge=new A.n9(10,"sRational")
B.Gf=new A.n9(11,"single")
B.Gg=new A.n9(12,"double")
B.cf=new A.n9(2,"ascii")
B.bW=new A.n9(3,"short")
B.dn=new A.n9(4,"long")
B.et=new A.n9(5,"rational")
B.Gh=new A.n9(6,"sByte")
B.hW=new A.n9(7,"undefined")
B.Gi=new A.n9(8,"sShort")
B.Gj=new A.n9(9,"sLong")
B.ale=new A.akk(0,"nearest")
B.c_2=new A.akk(1,"linear")
B.xh=x([0,2,8],y.t)
B.am7=x([0,4,2,1],y.t)
B.ai7=new A.Oa(0,"invalid")
B.ai8=new A.Oa(1,"ico")
B.ama=x([B.ai7,B.ai8,B.Ft],C.a_("D<Oa>"))
B.Kp=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aCl=x([252,243,207,63],y.t)
B.bJb=new A.PI(0,"none")
B.a2O=new A.PI(1,"background")
B.a2P=new A.PI(2,"previous")
B.aDJ=x([B.bJb,B.a2O,B.a2P],C.a_("D<PI>"))
B.KW=x([292,260,226,226],y.t)
B.aEQ=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aES=x([2,3,7],y.t)
B.L3=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aEW=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aKx=x([3,3,11],y.t)
B.yf=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.MZ=x([B.yf,B.yf,B.yf],y.S)
B.b0M=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b6D=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b6P=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bbc=x([B.b0M,B.b6D,B.b6P],y.S)
B.bbt=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aP3=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aKF=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bd_=x([B.bbt,B.aP3,B.aKF],y.S)
B.aYr=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bbi=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bfK=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.ba3=x([B.aYr,B.bbi,B.bfK],y.S)
B.ban=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b0J=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.baB=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aUO=x([B.ban,B.b0J,B.baB],y.S)
B.b7w=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bgF=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bgE=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b4K=x([B.b7w,B.bgF,B.bgE],y.S)
B.aSs=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bgT=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.b9G=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bbb=x([B.aSs,B.bgT,B.b9G],y.S)
B.Nq=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bc9=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.b96=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bht=x([B.Nq,B.bc9,B.b96],y.S)
B.b4u=x([B.MZ,B.bbc,B.bd_,B.ba3,B.aUO,B.b4K,B.bbb,B.bht],y.o)
B.bfT=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b0L=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bfS=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.b8h=x([B.bfT,B.b0L,B.bfS],y.S)
B.bd2=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bea=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.b8W=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bf5=x([B.bd2,B.bea,B.b8W],y.S)
B.beF=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bgr=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bbe=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.b9f=x([B.beF,B.bgr,B.bbe],y.S)
B.b5D=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.beA=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aEP=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bfk=x([B.b5D,B.beA,B.aEP],y.S)
B.aQD=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.amc=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.beK=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.baj=x([B.aQD,B.amc,B.beK],y.S)
B.be9=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bb_=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b6s=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b6V=x([B.be9,B.bb_,B.b6s],y.S)
B.bhu=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b4o=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.beD=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aSR=x([B.bhu,B.b4o,B.beD],y.S)
B.amd=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aEZ=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bef=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aSC=x([B.amd,B.aEZ,B.bef],y.S)
B.bdG=x([B.b8h,B.bf5,B.b9f,B.bfk,B.baj,B.b6V,B.aSR,B.aSC],y.o)
B.b4Y=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bca=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bhl=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bbR=x([B.b4Y,B.bca,B.bhl],y.S)
B.bdl=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.b9s=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bfJ=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.be8=x([B.bdl,B.b9s,B.bfJ],y.S)
B.b7z=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bcN=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.b9q=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bd9=x([B.b7z,B.bcN,B.b9q],y.S)
B.b6L=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.baA=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bbp=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.beE=x([B.b6L,B.baA,B.bbp],y.S)
B.b8v=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b4l=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b0P=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aQE=x([B.b8v,B.b4l,B.b0P],y.S)
B.bbh=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bbW=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bfH=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aKq=x([B.bbh,B.bbW,B.bfH],y.S)
B.bfj=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.baZ=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bgN=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bbf=x([B.bfj,B.baZ,B.bgN],y.S)
B.aYk=x([B.bbR,B.be8,B.bd9,B.beE,B.aQE,B.aKq,B.bbf,B.MZ],y.o)
B.bb0=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b0I=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aQG=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bdR=x([B.bb0,B.b0I,B.aQG],y.S)
B.b9F=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aSO=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bat=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bdI=x([B.b9F,B.aSO,B.bat],y.S)
B.b9Q=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b4H=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b6r=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bdH=x([B.b9Q,B.b4H,B.b6r],y.S)
B.b6n=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bgJ=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bhG=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bga=x([B.b6n,B.bgJ,B.bhG],y.S)
B.bhJ=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bew=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bfA=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bex=x([B.bhJ,B.bew,B.bfA],y.S)
B.b8Q=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.baV=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b6A=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b48=x([B.b8Q,B.baV,B.b6A],y.S)
B.b8M=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.b9S=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bbJ=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b7_=x([B.b8M,B.b9S,B.bbJ],y.S)
B.bh2=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.am9=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bc0=x([B.Nq,B.bh2,B.am9],y.S)
B.ayl=x([B.bdR,B.bdI,B.bdH,B.bga,B.bex,B.b48,B.b7_,B.bc0],y.o)
B.aQF=x([B.b4u,B.bdG,B.aYk,B.ayl],y.M)
B.aRe=x([511,1023,2047,4095],y.t)
B.aTn=x([63,207,243,252],y.t)
B.b0S=x([8,8,4,2],y.t)
B.axP=x([173,148,140],y.t)
B.axT=x([176,155,140,135],y.t)
B.awC=x([180,157,141,134,130],y.t)
B.aEX=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b0W=x([B.axP,B.axT,B.awC,B.aEX],y.S)
B.b3b=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b4d=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b4A=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Nd=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b5i=x([280,256,256,256,40],y.t)
B.Nu=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.y2=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b5F=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.y4=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.NG=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b68=x([B.EM,B.wF,B.wG],C.a_("D<NL>"))
B.qS=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b79=x([254,253,251,247,239,223,191,127],y.t)
B.qX=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.O4=x([A.dhl(),A.dhd(),A.dhs(),A.dhq(),A.dhn(),A.dhm(),A.dho()],y.y)
B.O5=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Oc=x([B.aA,B.Gd,B.cf,B.bW,B.dn,B.et,B.Gh,B.hW,B.Gi,B.Gj,B.Ge,B.Gf,B.Gg],C.a_("D<n9>"))
B.AT=new A.kZ(0,"whiteIsZero")
B.bSH=new A.kZ(1,"blackIsZero")
B.bSO=new A.kZ(2,"rgb")
B.AV=new A.kZ(3,"palette")
B.bSP=new A.kZ(4,"transparencyMask")
B.a4X=new A.kZ(5,"cmyk")
B.bSQ=new A.kZ(6,"yCbCr")
B.bSR=new A.kZ(7,"reserved7")
B.bSS=new A.kZ(8,"cieLab")
B.bST=new A.kZ(9,"iccLab")
B.bSI=new A.kZ(10,"ituLab")
B.bSJ=new A.kZ(11,"logL")
B.bSK=new A.kZ(12,"logLuv")
B.bSL=new A.kZ(13,"colorFilterArray")
B.bSM=new A.kZ(14,"linearRaw")
B.bSN=new A.kZ(15,"depth")
B.AU=new A.kZ(16,"unknown")
B.b7E=x([B.AT,B.bSH,B.bSO,B.AV,B.bSP,B.a4X,B.bSQ,B.bSR,B.bSS,B.bST,B.bSI,B.bSJ,B.bSK,B.bSL,B.bSM,B.bSN,B.AU],C.a_("D<kZ>"))
B.a2M=new A.a01(0,"source")
B.a2N=new A.a01(1,"over")
B.b8D=x([B.a2M,B.a2N],C.a_("D<a01>"))
B.bSz=new A.Kp(0,"invalid")
B.a4V=new A.Kp(1,"uint")
B.bS=new A.Kp(2,"int")
B.nE=new A.Kp(3,"float")
B.b8I=x([B.bSz,B.a4V,B.bS,B.nE],C.a_("D<Kp>"))
B.b8P=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.OI=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.b9p=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.ahr=new A.tC(1,"rle")
B.ahs=new A.tC(2,"zips")
B.aht=new A.tC(3,"zip")
B.ahu=new A.tC(4,"piz")
B.ahv=new A.tC(5,"pxr24")
B.ahw=new A.tC(6,"b44")
B.ahx=new A.tC(7,"b44a")
B.b9t=x([B.EN,B.ahr,B.ahs,B.aht,B.ahu,B.ahv,B.ahw,B.ahx],C.a_("D<tC>"))
B.bbD=x([231,120,48,89,115,113,120,152,112],y.t)
B.aym=x([152,179,64,126,170,118,46,70,95],y.t)
B.b9o=x([175,69,143,80,85,82,72,155,103],y.t)
B.aQr=x([56,58,10,171,218,189,17,13,152],y.t)
B.bao=x([114,26,17,163,44,195,21,10,173],y.t)
B.baT=x([121,24,80,195,26,62,44,64,85],y.t)
B.bah=x([144,71,10,38,171,213,144,34,26],y.t)
B.beP=x([170,46,55,19,136,160,33,206,71],y.t)
B.b5J=x([63,20,8,114,114,208,12,9,226],y.t)
B.b7x=x([81,40,11,96,182,84,29,16,36],y.t)
B.ame=x([B.bbD,B.aym,B.b9o,B.aQr,B.bao,B.baT,B.bah,B.beP,B.b5J,B.b7x],y.S)
B.b4k=x([134,183,89,137,98,101,106,165,148],y.t)
B.bek=x([72,187,100,130,157,111,32,75,80],y.t)
B.bb9=x([66,102,167,99,74,62,40,234,128],y.t)
B.aKp=x([41,53,9,178,241,141,26,8,107],y.t)
B.b7a=x([74,43,26,146,73,166,49,23,157],y.t)
B.b65=x([65,38,105,160,51,52,31,115,128],y.t)
B.b6g=x([104,79,12,27,217,255,87,17,7],y.t)
B.b9l=x([87,68,71,44,114,51,15,186,23],y.t)
B.bdO=x([47,41,14,110,182,183,21,17,194],y.t)
B.bc8=x([66,45,25,102,197,189,23,18,22],y.t)
B.bfB=x([B.b4k,B.bek,B.bb9,B.aKp,B.b7a,B.b65,B.b6g,B.b9l,B.bdO,B.bc8],y.S)
B.bby=x([88,88,147,150,42,46,45,196,205],y.t)
B.bav=x([43,97,183,117,85,38,35,179,61],y.t)
B.b6x=x([39,53,200,87,26,21,43,232,171],y.t)
B.b91=x([56,34,51,104,114,102,29,93,77],y.t)
B.ba8=x([39,28,85,171,58,165,90,98,64],y.t)
B.b5V=x([34,22,116,206,23,34,43,166,73],y.t)
B.amg=x([107,54,32,26,51,1,81,43,31],y.t)
B.beW=x([68,25,106,22,64,171,36,225,114],y.t)
B.b4j=x([34,19,21,102,132,188,16,76,124],y.t)
B.bfY=x([62,18,78,95,85,57,50,48,51],y.t)
B.b4T=x([B.bby,B.bav,B.b6x,B.b91,B.ba8,B.b5V,B.amg,B.beW,B.b4j,B.bfY],y.S)
B.ba1=x([193,101,35,159,215,111,89,46,111],y.t)
B.aYh=x([60,148,31,172,219,228,21,18,111],y.t)
B.aQB=x([112,113,77,85,179,255,38,120,114],y.t)
B.bfU=x([40,42,1,196,245,209,10,25,109],y.t)
B.b8E=x([88,43,29,140,166,213,37,43,154],y.t)
B.b5Z=x([61,63,30,155,67,45,68,1,209],y.t)
B.b6O=x([100,80,8,43,154,1,51,26,71],y.t)
B.aKu=x([142,78,78,16,255,128,34,197,171],y.t)
B.b9C=x([41,40,5,102,211,183,4,1,221],y.t)
B.b5d=x([51,50,17,168,209,192,23,25,82],y.t)
B.b4M=x([B.ba1,B.aYh,B.aQB,B.bfU,B.b8E,B.b5Z,B.b6O,B.aKu,B.b9C,B.b5d],y.S)
B.b6o=x([138,31,36,171,27,166,38,44,229],y.t)
B.b4I=x([67,87,58,169,82,115,26,59,179],y.t)
B.bcZ=x([63,59,90,180,59,166,93,73,154],y.t)
B.bft=x([40,40,21,116,143,209,34,39,175],y.t)
B.aKC=x([47,15,16,183,34,223,49,45,183],y.t)
B.b_0=x([46,17,33,183,6,98,15,32,183],y.t)
B.bhK=x([57,46,22,24,128,1,54,17,37],y.t)
B.b6U=x([65,32,73,115,28,128,23,128,205],y.t)
B.bb8=x([40,3,9,115,51,192,18,6,223],y.t)
B.b75=x([87,37,9,115,59,77,64,21,47],y.t)
B.b9B=x([B.b6o,B.b4I,B.bcZ,B.bft,B.aKC,B.b_0,B.bhK,B.b6U,B.bb8,B.b75],y.S)
B.bh1=x([104,55,44,218,9,54,53,130,226],y.t)
B.aSM=x([64,90,70,205,40,41,23,26,57],y.t)
B.bcY=x([54,57,112,184,5,41,38,166,213],y.t)
B.b5Y=x([30,34,26,133,152,116,10,32,134],y.t)
B.bbS=x([39,19,53,221,26,114,32,73,255],y.t)
B.b59=x([31,9,65,234,2,15,1,118,73],y.t)
B.b9z=x([75,32,12,51,192,255,160,43,51],y.t)
B.b63=x([88,31,35,67,102,85,55,186,85],y.t)
B.b7M=x([56,21,23,111,59,205,45,37,192],y.t)
B.b84=x([55,38,70,124,73,102,1,34,98],y.t)
B.bhg=x([B.bh1,B.aSM,B.bcY,B.b5Y,B.bbS,B.b59,B.b9z,B.b63,B.b7M,B.b84],y.S)
B.b7K=x([125,98,42,88,104,85,117,175,82],y.t)
B.b67=x([95,84,53,89,128,100,113,101,45],y.t)
B.baD=x([75,79,123,47,51,128,81,171,1],y.t)
B.aSE=x([57,17,5,71,102,57,53,41,49],y.t)
B.bcH=x([38,33,13,121,57,73,26,1,85],y.t)
B.bgI=x([41,10,67,138,77,110,90,47,114],y.t)
B.b9u=x([115,21,2,10,102,255,166,23,6],y.t)
B.b4n=x([101,29,16,10,85,128,101,196,26],y.t)
B.b6J=x([57,18,10,102,102,213,34,20,43],y.t)
B.b8z=x([117,20,15,36,163,128,68,1,26],y.t)
B.b9j=x([B.b7K,B.b67,B.baD,B.aSE,B.bcH,B.bgI,B.b9u,B.b4n,B.b6J,B.b8z],y.S)
B.b72=x([102,61,71,37,34,53,31,243,192],y.t)
B.bgx=x([69,60,71,38,73,119,28,222,37],y.t)
B.b77=x([68,45,128,34,1,47,11,245,171],y.t)
B.av5=x([62,17,19,70,146,85,55,62,70],y.t)
B.bhC=x([37,43,37,154,100,163,85,160,1],y.t)
B.bgd=x([63,9,92,136,28,64,32,201,85],y.t)
B.bep=x([75,15,9,9,64,255,184,119,16],y.t)
B.b4F=x([86,6,28,5,64,255,25,248,1],y.t)
B.bc1=x([56,8,17,132,137,255,55,116,128],y.t)
B.aRA=x([58,15,20,82,135,57,26,121,40],y.t)
B.bac=x([B.b72,B.bgx,B.b77,B.av5,B.bhC,B.bgd,B.bep,B.b4F,B.bc1,B.aRA],y.S)
B.baN=x([164,50,31,137,154,133,25,35,218],y.t)
B.b4C=x([51,103,44,131,131,123,31,6,158],y.t)
B.bg8=x([86,40,64,135,148,224,45,183,128],y.t)
B.b9n=x([22,26,17,131,240,154,14,1,209],y.t)
B.aYo=x([45,16,21,91,64,222,7,1,197],y.t)
B.bfu=x([56,21,39,155,60,138,23,102,213],y.t)
B.bhb=x([83,12,13,54,192,255,68,47,28],y.t)
B.bba=x([85,26,85,85,128,128,32,146,171],y.t)
B.b97=x([18,11,7,63,144,171,4,4,246],y.t)
B.b4U=x([35,27,10,146,174,171,12,26,128],y.t)
B.b8R=x([B.baN,B.b4C,B.bg8,B.b9n,B.aYo,B.bfu,B.bhb,B.bba,B.b97,B.b4U],y.S)
B.bdD=x([190,80,35,99,180,80,126,54,45],y.t)
B.beO=x([85,126,47,87,176,51,41,20,32],y.t)
B.bcS=x([101,75,128,139,118,146,116,128,85],y.t)
B.beh=x([56,41,15,176,236,85,37,9,62],y.t)
B.aSr=x([71,30,17,119,118,255,17,18,138],y.t)
B.bab=x([101,38,60,138,55,70,43,26,142],y.t)
B.b8X=x([146,36,19,30,171,255,97,27,20],y.t)
B.bbv=x([138,45,61,62,219,1,81,188,64],y.t)
B.bfV=x([32,41,20,117,151,142,20,21,163],y.t)
B.beR=x([112,19,12,61,195,128,48,4,24],y.t)
B.bd8=x([B.bdD,B.beO,B.bcS,B.beh,B.aSr,B.bab,B.b8X,B.bbv,B.bfV,B.beR],y.S)
B.b9A=x([B.ame,B.bfB,B.b4T,B.b4M,B.b9B,B.bhg,B.b9j,B.bac,B.b8R,B.bd8],y.o)
B.u2=new A.ov(0,"none")
B.io=new A.ov(1,"palette")
B.a4U=new A.ov(2,"rgb")
B.bSq=new A.ov(3,"gray")
B.bSr=new A.ov(4,"reserved4")
B.bSs=new A.ov(5,"reserved5")
B.bSt=new A.ov(6,"reserved6")
B.bSu=new A.ov(7,"reserved7")
B.bSv=new A.ov(8,"reserved8")
B.ip=new A.ov(9,"paletteRle")
B.a4T=new A.ov(10,"rgbRle")
B.bSp=new A.ov(11,"grayRle")
B.b9J=x([B.u2,B.io,B.a4U,B.bSq,B.bSr,B.bSs,B.bSt,B.bSu,B.bSv,B.ip,B.a4T,B.bSp],C.a_("D<ov>"))
B.baC=x([A.dh5(),A.dhc(),A.dhe(),A.dh7(),A.dha(),A.dhg(),A.dh9(),A.dhf(),A.dh6(),A.dh8()],y.y)
B.xV=x([8,0,8,0],y.t)
B.aSH=x([5,3,5,3],y.t)
B.aKz=x([3,5,3,5],y.t)
B.GM=x([0,8,0,8],y.t)
B.M5=x([4,4,4,4],y.t)
B.aQz=x([4,4,0,0],y.t)
B.PE=x([B.xV,B.aSH,B.aKz,B.GM,B.xV,B.M5,B.aQz,B.GM],y.S)
B.PQ=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.r8=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.PT=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.PX=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.r9=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Q4=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.QF=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bJc=new A.CP(0,"none")
B.bJd=new A.CP(1,"sub")
B.bJe=new A.CP(2,"up")
B.bJf=new A.CP(3,"average")
B.bJg=new A.CP(4,"paeth")
B.QJ=x([B.bJc,B.bJd,B.bJe,B.bJf,B.bJg],C.a_("D<CP>"))
B.hd=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mA=x([0,1,3,7,15,31,63,127,255],y.t)
B.yg=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eM=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kM=x([B.eM,B.eM,B.eM],y.S)
B.b90=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bgS=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b41=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.b9x=x([B.b90,B.bgS,B.b41],y.S)
B.b7B=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b6X=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.Rz=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b4z=x([B.b7B,B.b6X,B.Rz],y.S)
B.bg4=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bbU=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Rb=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bel=x([B.bg4,B.bbU,B.Rb],y.S)
B.O7=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b5x=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.baS=x([B.O7,B.b5x,B.eM],y.S)
B.xF=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.baH=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b5N=x([B.xF,B.baH,B.Rb],y.S)
B.aQm=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b7t=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.ri=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.b8G=x([B.aQm,B.b7t,B.ri],y.S)
B.b6H=x([B.kM,B.b9x,B.b4z,B.bel,B.baS,B.b5N,B.b8G,B.kM],y.o)
B.ayj=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.b8U=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bcX=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.beS=x([B.ayj,B.b8U,B.bcX],y.S)
B.yp=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b4a=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aYp=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bbP=x([B.yp,B.b4a,B.aYp],y.S)
B.b74=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bfX=x([B.O7,B.b74,B.eM],y.S)
B.bf0=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.baF=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bak=x([B.bf0,B.baF,B.eM],y.S)
B.aV0=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aKr=x([B.xF,B.aV0,B.eM],y.S)
B.RH=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aYn=x([B.RH,B.Rz,B.eM],y.S)
B.bbI=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Oj=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aUY=x([B.bbI,B.Oj,B.ri],y.S)
B.aQt=x([B.beS,B.bbP,B.bfX,B.bak,B.aKr,B.aYn,B.aUY,B.kM],y.o)
B.bda=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b5g=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.beo=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b5K=x([B.bda,B.b5g,B.beo],y.S)
B.b5B=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bbG=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.b8d=x([B.xF,B.b5B,B.bbG],y.S)
B.bdA=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b5t=x([B.RH,B.bdA,B.eM],y.S)
B.bez=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b5y=x([B.yp,B.bez,B.ri],y.S)
B.RI=x([B.eM,B.ri,B.eM],y.S)
B.aQq=x([B.b5K,B.b8d,B.b5t,B.b5y,B.RI,B.kM,B.kM,B.kM],y.o)
B.b7s=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b66=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b5b=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.b8m=x([B.b7s,B.b66,B.b5b],y.S)
B.aNb=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bfi=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b5M=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bfh=x([B.aNb,B.bfi,B.b5M],y.S)
B.bhv=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b55=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aUX=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bb3=x([B.bhv,B.b55,B.aUX],y.S)
B.bh5=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.ba2=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.ba9=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b2I=x([B.bh5,B.ba2,B.ba9],y.S)
B.b3X=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b7J=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bdX=x([B.b3X,B.b7J,B.yp],y.S)
B.aUQ=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bgY=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b6j=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.av4=x([B.aUQ,B.bgY,B.b6j],y.S)
B.bhD=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b5w=x([B.bhD,B.Oj,B.eM],y.S)
B.aUW=x([B.b8m,B.bfh,B.bb3,B.b2I,B.bdX,B.av4,B.b5w,B.RI],y.o)
B.beG=x([B.b6H,B.aQt,B.aQq,B.aUW],y.M)
B.a7B=new A.md(1,"rle8")
B.a7G=new A.md(2,"rle4")
B.a7H=new A.md(4,"jpeg")
B.a7I=new A.md(5,"png")
B.a7J=new A.md(7,"reserved7")
B.a7K=new A.md(8,"reserved8")
B.a7L=new A.md(9,"reserved9")
B.a7C=new A.md(10,"reserved10")
B.a7D=new A.md(11,"cmyk")
B.a7E=new A.md(12,"cmykRle8")
B.a7F=new A.md(13,"cmykRle4")
B.Rc=x([B.Cb,B.a7B,B.a7G,B.uY,B.a7H,B.a7I,B.uZ,B.a7J,B.a7K,B.a7L,B.a7C,B.a7D,B.a7E,B.a7F],C.a_("D<md>"))
B.yj=x([0,128,192,224,240,248,252,254,255],y.t)
B.Rs=x([137,80,78,71,13,10,26,10],y.t)
B.yk=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bfb=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bfn=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a5J=new A.KC(0,"predictor")
B.bUI=new A.KC(1,"crossColor")
B.bUJ=new A.KC(2,"subtractGreen")
B.a5K=new A.KC(3,"colorIndexing")
B.bfP=x([B.a5J,B.bUI,B.bUJ,B.a5K],C.a_("D<KC>"))
B.eO=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bgs=x([A.dhh(),A.dhb(),A.dhr(),A.dhp(),A.dhj(),A.dhi(),A.dhk()],y.y)
B.RT=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bgD=x([null,A.dhJ(),A.dhK(),A.dhI()],C.a_("D<~(y,y,y,y,y,dM)?>"))
B.S1=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.rw=x([0,36,72,109,145,182,218,255],y.t)
B.fD=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bgU=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.j9=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bJs=new A.ue(0,"bitmap")
B.a2Y=new A.ue(1,"grayscale")
B.bJt=new A.ue(2,"indexed")
B.a2Z=new A.ue(3,"rgb")
B.a3_=new A.ue(4,"cmyk")
B.bJu=new A.ue(5,"multiChannel")
B.bJv=new A.ue(6,"duoTone")
B.a30=new A.ue(7,"lab")
B.bgX=x([B.bJs,B.a2Y,B.bJt,B.a2Z,B.a3_,B.bJu,B.bJv,B.a30],C.a_("D<ue>"))
B.bhi=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.rA=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aET=x([2,6,2,6],y.t)
B.aUT=x([6,2,6,2],y.t)
B.aER=x([2,2,6,6],y.t)
B.ayh=x([1,3,3,9],y.t)
B.aQw=x([4,0,12,0],y.t)
B.aKw=x([3,1,9,3],y.t)
B.b0R=x([8,8,0,0],y.t)
B.aQx=x([4,12,0,0],y.t)
B.axL=x([16,0,0,0],y.t)
B.auy=x([12,4,0,0],y.t)
B.aUU=x([6,6,2,2],y.t)
B.aKA=x([3,9,1,3],y.t)
B.aux=x([12,0,4,0],y.t)
B.b4_=x([9,3,3,1],y.t)
B.dD=x([B.M5,B.aET,B.xV,B.aUT,B.aER,B.ayh,B.aQw,B.aKw,B.b0R,B.aQx,B.axL,B.auy,B.aUU,B.aKA,B.aux,B.b4_],y.S)
B.kN=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bBu={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Xk=new C.p(B.bBu,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.a_("p<q,y>"))
B.yJ=new C.an([34665,"exif",40965,"interop",34853,"gps"],C.a_("an<y,q>"))
B.Zg=new C.an([B.eH,1,B.f7,3,B.f8,15,B.aJ,255,B.cR,65535,B.hQ,4294967295,B.iR,127,B.iS,32767,B.iT,2147483647,B.h9,1,B.hP,1,B.iQ,1],C.a_("an<n6,y>"))
B.nd=new A.CQ(0,"invalid")
B.a2Q=new A.CQ(1,"pbm")
B.a2R=new A.CQ(2,"pgm2")
B.zL=new A.CQ(3,"pgm5")
B.a2S=new A.CQ(4,"ppm3")
B.zM=new A.CQ(5,"ppm6")
B.AS=new A.rO(0,"bilevel")
B.bSA=new A.rO(1,"gray4bit")
B.bSB=new A.rO(2,"gray")
B.bSC=new A.rO(3,"grayAlpha")
B.bSD=new A.rO(4,"palette")
B.a4W=new A.rO(5,"rgb")
B.bSE=new A.rO(6,"rgba")
B.bSF=new A.rO(7,"yCbCrSub")
B.u5=new A.rO(8,"generic")
B.bSG=new A.rO(9,"invalid")
B.nH=new A.RG(0,"undefined")
B.Bo=new A.RG(1,"lossy")
B.uc=new A.RG(2,"lossless")
B.bVo=new A.RG(3,"animated")
B.un=new A.S4(0,"none")
B.bXU=new A.S4(1,"partial")
B.bXV=new A.S4(2,"full")
B.nK=new A.S4(3,"finish")})();(function staticFields(){$.vz=C.cQ()
$.cxb=null
$.cI8=!1
$.cI9=C.c([A.cyQ(),A.dht(),A.dhy(),A.dhz(),A.dhA(),A.dhB(),A.dhC(),A.dhD(),A.dhE(),A.dhF(),A.dhu(),A.dhv(),A.dhw(),A.dhx(),A.cyQ(),A.cyQ()],C.a_("D<y(qQ,y,y)>"))
$.i3=null
$.cD5=C.cQ()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dmU","cQ6",()=>A.cwV(B.qX,B.Kp,257,286,15))
x($,"dmT","cQ5",()=>A.cwV(B.O5,B.qS,0,30,15))
x($,"dmS","cQ4",()=>A.cwV(null,B.aEW,0,19,7))
x($,"dju","cO7",()=>A.ajv(B.bgU))
x($,"djt","cO6",()=>A.ajv(B.b4d))
x($,"dqq","csi",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.b7("ProcessingSoftware",B.cf,v),254,A.b7("SubfileType",B.dn,1),255,A.b7("OldSubfileType",B.dn,1),256,A.b7("ImageWidth",B.dn,1),257,A.b7("ImageLength",B.dn,1),258,A.b7("BitsPerSample",B.bW,1),259,A.b7("Compression",B.bW,1),262,A.b7("PhotometricInterpretation",B.bW,1),263,A.b7("Thresholding",B.bW,1),264,A.b7("CellWidth",B.bW,1),265,A.b7("CellLength",B.bW,1),266,A.b7("FillOrder",B.bW,1),269,A.b7("DocumentName",B.cf,v),270,A.b7("ImageDescription",B.cf,v),271,A.b7("Make",B.cf,v),272,A.b7("Model",B.cf,v),273,A.b7("StripOffsets",B.dn,v),274,A.b7("Orientation",B.bW,1),277,A.b7("SamplesPerPixel",B.bW,1),278,A.b7("RowsPerStrip",B.dn,1),279,A.b7("StripByteCounts",B.dn,1),280,A.b7("MinSampleValue",B.bW,1),281,A.b7("MaxSampleValue",B.bW,1),282,A.b7("XResolution",B.et,1),283,A.b7("YResolution",B.et,1),284,A.b7("PlanarConfiguration",B.bW,1),285,A.b7("PageName",B.cf,v),286,A.b7("XPosition",B.et,1),287,A.b7("YPosition",B.et,1),290,A.b7("GrayResponseUnit",B.bW,1),291,A.b7("GrayResponseCurve",B.aA,v),292,A.b7("T4Options",B.aA,v),293,A.b7("T6Options",B.aA,v),296,A.b7("ResolutionUnit",B.bW,1),297,A.b7("PageNumber",B.bW,2),300,A.b7("ColorResponseUnit",B.aA,v),301,A.b7("TransferFunction",B.bW,768),305,A.b7("Software",B.cf,v),306,A.b7("DateTime",B.cf,v),315,A.b7("Artist",B.cf,v),316,A.b7("HostComputer",B.cf,v),317,A.b7("Predictor",B.bW,1),318,A.b7("WhitePoint",B.et,2),319,A.b7("PrimaryChromaticities",B.et,6),320,A.b7("ColorMap",B.bW,v),321,A.b7("HalftoneHints",B.bW,2),322,A.b7("TileWidth",B.dn,1),323,A.b7("TileLength",B.dn,1),324,A.b7("TileOffsets",B.dn,v),325,A.b7("TileByteCounts",B.aA,v),326,A.b7("BadFaxLines",B.aA,v),327,A.b7("CleanFaxData",B.aA,v),328,A.b7("ConsecutiveBadFaxLines",B.aA,v),332,A.b7("InkSet",B.aA,v),333,A.b7("InkNames",B.aA,v),334,A.b7("NumberofInks",B.aA,v),336,A.b7("DotRange",B.aA,v),337,A.b7("TargetPrinter",B.cf,v),338,A.b7("ExtraSamples",B.aA,v),339,A.b7("SampleFormat",B.bW,1),340,A.b7("SMinSampleValue",B.aA,v),341,A.b7("SMaxSampleValue",B.aA,v),342,A.b7("TransferRange",B.aA,v),343,A.b7("ClipPath",B.aA,v),512,A.b7("JPEGProc",B.aA,v),513,A.b7("JPEGInterchangeFormat",B.aA,v),514,A.b7("JPEGInterchangeFormatLength",B.aA,v),529,A.b7("YCbCrCoefficients",B.et,3),530,A.b7("YCbCrSubSampling",B.bW,1),531,A.b7("YCbCrPositioning",B.bW,1),532,A.b7("ReferenceBlackWhite",B.et,6),700,A.b7("ApplicationNotes",B.bW,1),18246,A.b7("Rating",B.bW,1),33421,A.b7("CFARepeatPatternDim",B.aA,v),33422,A.b7("CFAPattern",B.aA,v),33423,A.b7("BatteryLevel",B.aA,v),33432,A.b7("Copyright",B.cf,v),33434,A.b7("ExposureTime",B.et,1),33437,A.b7("FNumber",B.et,v),33723,A.b7("IPTC-NAA",B.dn,1),34665,A.b7("ExifOffset",B.aA,v),34675,A.b7("InterColorProfile",B.aA,v),34850,A.b7("ExposureProgram",B.bW,1),34852,A.b7("SpectralSensitivity",B.cf,v),34853,A.b7("GPSOffset",B.aA,v),34855,A.b7(u,B.dn,1),34856,A.b7("OECF",B.aA,v),34864,A.b7("SensitivityType",B.bW,1),34866,A.b7("RecommendedExposureIndex",B.dn,1),34867,A.b7(u,B.dn,1),36864,A.b7("ExifVersion",B.hW,v),36867,A.b7("DateTimeOriginal",B.cf,v),36868,A.b7("DateTimeDigitized",B.cf,v),36880,A.b7("OffsetTime",B.cf,v),36881,A.b7("OffsetTimeOriginal",B.cf,v),36882,A.b7("OffsetTimeDigitized",B.cf,v),37121,A.b7("ComponentsConfiguration",B.hW,v),37122,A.b7("CompressedBitsPerPixel",B.aA,v),37377,A.b7("ShutterSpeedValue",B.aA,v),37378,A.b7("ApertureValue",B.aA,v),37379,A.b7("BrightnessValue",B.aA,v),37380,A.b7("ExposureBiasValue",B.aA,v),37381,A.b7("MaxApertureValue",B.aA,v),37382,A.b7("SubjectDistance",B.aA,v),37383,A.b7("MeteringMode",B.aA,v),37384,A.b7("LightSource",B.aA,v),37385,A.b7("Flash",B.aA,v),37386,A.b7("FocalLength",B.aA,v),37396,A.b7("SubjectArea",B.aA,v),37500,A.b7("MakerNote",B.hW,v),37510,A.b7("UserComment",B.hW,v),37520,A.b7("SubSecTime",B.aA,v),37521,A.b7("SubSecTimeOriginal",B.aA,v),37522,A.b7("SubSecTimeDigitized",B.aA,v),40091,A.b7("XPTitle",B.aA,v),40092,A.b7("XPComment",B.aA,v),40093,A.b7("XPAuthor",B.aA,v),40094,A.b7("XPKeywords",B.aA,v),40095,A.b7("XPSubject",B.aA,v),40960,A.b7("FlashPixVersion",B.aA,v),40961,A.b7("ColorSpace",B.bW,1),40962,A.b7("ExifImageWidth",B.bW,1),40963,A.b7("ExifImageLength",B.bW,1),40964,A.b7("RelatedSoundFile",B.aA,v),40965,A.b7("InteroperabilityOffset",B.aA,v),41483,A.b7("FlashEnergy",B.aA,v),41484,A.b7("SpatialFrequencyResponse",B.aA,v),41486,A.b7("FocalPlaneXResolution",B.aA,v),41487,A.b7("FocalPlaneYResolution",B.aA,v),41488,A.b7("FocalPlaneResolutionUnit",B.aA,v),41492,A.b7("SubjectLocation",B.aA,v),41493,A.b7("ExposureIndex",B.aA,v),41495,A.b7("SensingMethod",B.aA,v),41728,A.b7("FileSource",B.aA,v),41729,A.b7("SceneType",B.aA,v),41730,A.b7("CVAPattern",B.aA,v),41985,A.b7("CustomRendered",B.aA,v),41986,A.b7("ExposureMode",B.aA,v),41987,A.b7("WhiteBalance",B.aA,v),41988,A.b7("DigitalZoomRatio",B.aA,v),41989,A.b7("FocalLengthIn35mmFilm",B.aA,v),41990,A.b7("SceneCaptureType",B.aA,v),41991,A.b7("GainControl",B.aA,v),41992,A.b7("Contrast",B.aA,v),41993,A.b7("Saturation",B.aA,v),41994,A.b7("Sharpness",B.aA,v),41995,A.b7("DeviceSettingDescription",B.aA,v),41996,A.b7("SubjectDistanceRange",B.aA,v),42016,A.b7("ImageUniqueID",B.aA,v),42032,A.b7("CameraOwnerName",B.cf,v),42033,A.b7("BodySerialNumber",B.cf,v),42034,A.b7("LensSpecification",B.aA,v),42035,A.b7("LensMake",B.cf,v),42036,A.b7("LensModel",B.cf,v),42037,A.b7("LensSerialNumber",B.cf,v),42240,A.b7("Gamma",B.et,1),50341,A.b7("PrintIM",B.aA,v),59932,A.b7("Padding",B.aA,v),59933,A.b7("OffsetSchema",B.aA,v),65e3,A.b7("OwnerName",B.cf,v),65001,A.b7("SerialNumber",B.cf,v)],y.p,C.a_("ahu"))})
w($,"dm5","aLV",()=>C.Ie(511))
w($,"dm6","cs1",()=>C.Ie(511))
w($,"dm8","cs2",()=>A.cFc(2041))
w($,"dm9","cs3",()=>A.cFc(225))
w($,"dm7","pU",()=>C.Ie(766))
x($,"dkK","cOQ",()=>A.cDU(0,0,0))
x($,"dnn","oR",()=>C.Ie(1))
x($,"dno","pW",()=>A.cYL(D.U.gan($.oR()),0,null))
x($,"dng","oQ",()=>A.d_s(1))
x($,"dnh","pV",()=>J.cSw(D.dt.gan($.oQ()),0,null))
x($,"dni","i_",()=>C.d_v(1))
x($,"dnk","lK",()=>J.css(D.cs.gan($.i_()),0,null))
x($,"dnj","EJ",()=>A.cXn(D.cs.gan($.i_())))
x($,"dnd","aLX",()=>C.cuT(1))
x($,"dne","cs6",()=>A.cHQ(D.db.gan($.aLX()),0))
x($,"dnb","czo",()=>C.b7q(1))
x($,"dnc","cQm",()=>A.cHQ(D.hg.gan($.czo()),0))
x($,"dnl","czp",()=>A.d4_(1))
x($,"dnm","cQo",()=>{var v=$.czp()
return A.cXo(v.gan(v))})})()};
(a=>{a["hUF/QEVITrsNAwbSA69HPXYBEXI="]=a.current})($__dart_deferred_initializers__);