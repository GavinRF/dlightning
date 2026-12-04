((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,A={
aj1(d){var x=new A.aZy()
x.aDy(d)
return x},
aZy:function aZy(){this.a=$
this.b=0
this.c=2147483647},
blP:function blP(){},
ciW:function ciW(){},
blQ:function blQ(){},
ciX:function ciX(){},
cUp(d,e,f,g){var x=A.cvi(),w=A.cvi(),v=A.cvi(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aRi(d,f,x,w,v,u,t,s)
x.aJq(e,g)
x.aJp(B.nz)
return x},
cAC(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cvi(){return new A.bKF()},
d4H(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d4I(r,s)
v&2&&C.J(d)
d[t]=r}},
d4I(d,e){var x,w=0
do{x=A.pJ(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.pJ(w,1)},
cHs(d){return d<256?B.MI[d]:B.MI[256+A.pJ(d,7)]},
cvA(d,e,f,g,h){return new A.ccR(d,e,f,g,h)},
pJ(d,e){if(d>=0)return D.i.mE(d,e)
else return D.i.mE(d,e)+D.i.ef(2,(~e>>>0)+65536&65535)},
RL:function RL(d,e){this.a=d
this.b=e},
aRi:function aRi(d,e,f,g,h,i,j,k){var _=this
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
_.ak=_.an=_.a8=_.a5=_.D=_.bv=_.bO=_.y2=_.y1=_.xr=$},
rV:function rV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bKF:function bKF(){this.c=this.b=this.a=$},
ccR:function ccR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b_F:function b_F(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
blO:function blO(){},
avn:function avn(){},
acN:function acN(d,e){this.a=d
this.b=e},
ajF(d,e,f,g){var x,w,v=new A.b_L(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cv(d))
x=J.dX(D.Y.gar(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b_L:function b_L(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b_M:function b_M(){},
ctF(d,e){var x=e==null?32768:e
return new A.anu(new Uint8Array(x),d)},
anu:function anu(d,e){this.b=0
this.c=d
this.a=e},
b7y:function b7y(){},
aOT:function aOT(d,e){this.a=d
this.b=e},
io:function io(d){this.a=-1
this.b=d},
Mv:function Mv(d){this.a=d},
Mw:function Mw(d){this.a=d},
Mx:function Mx(d){this.a=d},
My:function My(d){this.a=d},
Mz:function Mz(d){this.a=d},
MA:function MA(d){this.a=d},
MC:function MC(d,e){this.a=d
this.b=e},
MD:function MD(d){this.a=d},
ME:function ME(d,e){this.a=d
this.b=e},
MF:function MF(d){this.a=d},
MG:function MG(d,e){this.a=d
this.b=e},
cTk(d,e,f,g){var x=new A.Fd(new Uint8Array(4))
x.aDn(d,e,f,g)
return x},
xG:function xG(d){this.a=d},
adD:function adD(d){this.a=d},
Fd:function Fd(d){this.a=d},
aKz(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.YL.h(0,f)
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
case 1:return D.i.Z(C.ca(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Z(C.ca(d),6)
case 2:return D.i.Z(C.ca(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Z(C.ca(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Z(C.ca(d),14)
case 2:return D.i.Z(C.ca(d),12)
case 3:return D.i.Z(C.ca(d),8)
case 4:return d
case 5:return C.ca(d)<<8>>>0
case 6:return D.i.Z(C.ca(d),9)
case 7:return D.i.Z(C.ca(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Z(C.ca(d),30)
case 2:return D.i.Z(C.ca(d),28)
case 3:return D.i.Z(C.ca(d),24)
case 4:return D.i.Z(C.ca(d),16)
case 5:return d
case 6:return D.i.Z(C.ca(d),25)
case 7:return D.i.Z(C.ca(d),17)
case 8:return D.i.Z(C.ca(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Z(C.ca(d),5)
case 2:return d<=0?0:D.i.Z(C.ca(d),3)
case 3:return d<=0?0:C.ca(d)<<1>>>0
case 4:return d<=0?0:C.ca(d)*516
case 5:return d<=0?0:C.ca(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Z(C.ca(d),15)
case 2:return d<=0?0:D.i.Z(C.ca(d),11)
case 3:return d<=0?0:D.i.Z(C.ca(d),7)
case 4:return d<=0?0:C.ca(d)<<1>>>0
case 5:return d<=0?0:C.ca(d)*131076
case 6:return D.i.Z(C.ca(d),8)
case 7:return d
case 8:return C.ca(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Z(C.ca(d),29)
case 2:return d<=0?0:D.i.Z(C.ca(d),27)
case 3:return d<=0?0:D.i.Z(C.ca(d),23)
case 4:return d<=0?0:D.i.Z(C.ca(d),16)
case 5:return d<=0?0:C.ca(d)<<1>>>0
case 6:return D.i.Z(C.ca(d),24)
case 7:return D.i.Z(C.ca(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.H(D.k.aQ(d,0,1)*3)
case 2:return D.k.H(D.k.aQ(d,0,1)*15)
case 3:return D.k.H(D.k.aQ(d,0,1)*255)
case 4:return D.k.H(D.k.aQ(d,0,1)*65535)
case 5:return D.k.H(D.k.aQ(d,0,1)*4294967295)
case 6:return D.k.H(d<0?D.k.aQ(d,-1,1)*128:D.k.aQ(d,-1,1)*127)
case 7:return D.k.H(d<0?D.k.aQ(d,-1,1)*32768:D.k.aQ(d,-1,1)*32767)
case 8:return D.k.H(d<0?D.k.aQ(d,-1,1)*2147483648:D.k.aQ(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nM:function nM(d,e){this.a=d
this.b=e},
act:function act(d,e){this.a=d
this.b=e},
WG(d){var x=new A.Nr(C.O(y.N,y.P))
x.aDz(d)
return x},
csu(d){var x=new A.Nr(C.O(y.N,y.P))
x.mx(0,d)
return x},
Nr:function Nr(d){this.a=d},
az6:function az6(d,e){this.a=d
this.b=e},
ba(d,e,f){return new A.ah1(d,e)},
ah1:function ah1(d,e){this.a=d
this.b=e},
tE:function tE(d){this.a=d},
aZN:function aZN(d){this.a=d},
cCn(d){var x=new A.qe(C.O(y.p,y.r),new A.tE(C.O(y.N,y.P)))
x.b5W(d)
return x},
qe:function qe(d,e){this.a=d
this.b=e},
aZO:function aZO(d){this.a=d},
aZP:function aZP(d){this.a=d},
cCu(d,e){var x=new A.GS(new Uint16Array(e))
x.aDE(d,e)
return x},
cCp(d,e){var x=new A.vT(new Uint32Array(e))
x.aDB(d,e)
return x},
cCq(d,e){var x,w=J.hu(e,y.i)
for(x=0;x<e;++x)w[x]=new A.PM(d.a9(),d.a9())
return new A.GO(w)},
cCt(d,e){var x=new A.GR(new Int16Array(e))
x.aDD(d,e)
return x},
cCr(d,e){var x=new A.GP(new Int32Array(e))
x.aDC(d,e)
return x},
cCs(d,e){var x,w,v,u,t=J.hu(e,y.i)
for(x=0;x<e;++x){w=d.a9()
v=$.i5()
v.$flags&2&&C.J(v)
v[0]=w
w=$.lG()
u=w[0]
v[0]=d.a9()
t[x]=new A.PM(u,w[0])}return new A.GQ(t)},
cCv(d,e){var x=new A.O0(new Float32Array(e))
x.aDF(d,e)
return x},
cCo(d,e){var x=new A.O_(new Float64Array(e))
x.aDA(d,e)
return x},
n_:function n_(d,e){this.a=d
this.b=e},
kr:function kr(){},
yk:function yk(d){this.a=d},
GN:function GN(d){this.a=d},
GS:function GS(d){this.a=d},
vT:function vT(d){this.a=d},
GO:function GO(d){this.a=d},
Bs:function Bs(d){this.a=d},
GR:function GR(d){this.a=d},
GP:function GP(d){this.a=d},
GQ:function GQ(d){this.a=d},
O0:function O0(d){this.a=d},
O_:function O_(d){this.a=d},
O1:function O1(d){this.a=d},
czz(d){var x,w,v=new A.aNF()
if(!A.crz(d))C.aL(A.cr("Not a bitmap file."))
d.d+=2
x=d.a9()
w=$.i5()
w.$flags&2&&C.J(w)
w[0]=x
x=$.lG()
d.d+=4
w[0]=d.a9()
v.b=x[0]
return v},
crz(d){if(d.c-d.d<2)return!1
return A.cD(d,null,0).aq()===19778},
cSo(d,e){var x,w,v,u,t=e==null?A.czz(d):e,s=d.d,r=d.a9(),q=d.a9(),p=$.i5()
p.$flags&2&&C.J(p)
p[0]=q
q=$.lG()
x=q[0]
p[0]=d.a9()
q=q[0]
w=d.aq()
v=d.aq()
u=B.QF[d.a9()]
d.a9()
p[0]=d.a9()
p[0]=d.a9()
p=d.a9()
d.a9()
s=new A.ES(t,x,q,r,w,v,u,p,s)
s.a5h(d,e)
return s},
ma:function ma(d,e){this.a=d
this.b=e},
aNF:function aNF(){this.b=$},
ES:function ES(d,e,f,g,h,i,j,k,l){var _=this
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
US:function US(d){this.a=$
this.b=null
this.c=d},
aNE:function aNE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aRs:function aRs(d){this.a=$
this.b=null
this.c=d},
aR1:function aR1(){},
aR5:function aR5(){},
ah9:function ah9(d){this.c=d},
ajI:function ajI(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
Nw:function Nw(d,e){this.a=d
this.b=e},
FV:function FV(d,e){this.a=d
this.b=e},
aha:function aha(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cBj(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b_R(f,e)
case 2:return new A.ajK(f,g==null?1:g,e)
case 3:return new A.ajK(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b_P(f,x,e)
w.aDI(e,f,x)
return w
case 5:return new A.b_Q(f,g==null?16:g,e)
case 6:return new A.ajI(f,g==null?32:g,!1,e)
case 7:return new A.ajI(f,g==null?32:g,!0,e)
default:throw C.t(A.cr("Invalid compression type: "+d.k(0)))}},
tr:function tr(d,e){this.a=d
this.b=e},
aUE:function aUE(){},
b_O:function b_O(){},
cVE(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cr("Incomplete huffman data"))
return}x=d.d
w=d.a9()
v=d.a9()
d.d+=4
u=d.a9()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cr("Invalid huffman table size"))
d.d+=4
s=C.cc(65537,0,!1,y.p)
r=J.kc(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ahb()
A.cVF(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cr("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cVB(s,w,v,r)
A.cVD(s,r,d,u,v,g,f)},
cVD(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.c([0,0],y.t),n=f.d+D.i.b7(g+7,8)
for(x=0;f.d<n;){A.csw(o,f)
for(;w=o[1],w>=14;){v=e[D.i.mE(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.csx(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cr(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.csw(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.mE(o[0],w)&D.i.ef(1,s)-1)>>>0){o[1]=w
r=A.csx(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cr(p))}}}q=8-g&7
o[0]=D.i.Z(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.ex(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.csx(v.b,h,o,f,j,x,i)}else throw C.t(A.cr(p))}if(x!==i)throw C.t(A.cr("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
csx(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.csw(f,g)
x=f[1]-8
f[1]=x
w=D.i.mE(f[0],x)&255
if(i+w>j)throw C.t(A.cr(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.J(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.J(h)
h[i]=d}else throw C.t(A.cr(s))
i=t}return i},
cVB(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.i5(u,t)!==0)throw C.t(A.cr(n))
if(t>14){s=g[D.i.fN(u,t-14)]
if(s.a!==0)throw C.t(A.cr(n))
v=++s.b
r=s.c
if(r!=null){v=C.cc(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.c([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.ex(u,v)
for(p=D.i.ex(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cr(n))
s.a=t
s.b=e}}}},
cVF(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.c([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cr(s))
w=A.cBk(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cr(s))
v=A.cBk(8,p,d)+6
if(f+v>x)throw C.t(A.cr(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cr(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cVC(h)},
cVC(d){var x,w,v,u,t,s=C.cc(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
csw(d,e){d[0]=((d[0]<<8|e.cq())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cBk(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.B(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.mE(e[0],x)&D.i.ef(1,d)-1)>>>0},
ahb:function ahb(){this.b=this.a=0
this.c=null},
cVG(d){var x=new A.ahc(C.c([],y.m))
x.a5j(d)
return x},
cVH(d){var x=A.dc(d,!1,null,0)
if(x.a9()!==20000630)return!1
if(x.cq()!==2)return!1
if((x.pR()&4294967289)>>>0!==0)return!1
return!0},
ahc:function ahc(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cCP(d,e,f){var x=new A.ajJ(d,C.c([],y.Q),C.O(y.N,y.n),B.Ej,e)
x.aDs(d,e,f)
return x},
WM:function WM(){},
aUG:function aUG(d,e){this.a=d
this.b=e},
ajJ:function ajJ(d,e,f,g,h){var _=this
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
b_P:function b_P(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aDf:function aDf(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b_Q:function b_Q(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b_R:function b_R(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
ajK:function ajK(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aUF:function aUF(){this.a=null},
cC0(d){var x=new Uint8Array(d*3)
return new A.Xy(A.cWz(d),d,null,new A.tY(x,d,3))},
cWy(d){return new A.Xy(d.a,d.b,d.c,A.cEd(d.d))},
cWz(d){var x
for(x=1;x<=8;++x)if(D.i.ef(1,x)>=d)return x
return 0},
Xy:function Xy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xz:function Xz(){},
ajL:function ajL(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
aim:function aim(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
aXZ:function aXZ(){var _=this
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
cCj(d){var x,w,v,u
if(d.aq()!==0)return null
x=d.aq()
if(x>=3)return null
if(B.ak8[x]===B.F0)return null
w=d.aq()
v=J.hu(w,y.Y)
for(u=0;u<w;++u){J.B(d.a,d.d++)
J.B(d.a,d.d++)
J.B(d.a,d.d++);++d.d
d.aq()
d.aq()
v[u]=new A.ajj(d.a9(),d.a9())}return new A.aZK(w,v)},
NW:function NW(d,e){this.a=d
this.b=e},
aZK:function aZK(d,e){this.d=d
this.e=e},
ajj:function ajj(d,e){this.d=d
this.e=e},
aZJ:function aZJ(d,e,f,g,h,i,j,k,l){var _=this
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
aji:function aji(){this.b=this.a=null},
adI:function adI(d,e,f){this.e=d
this.f=e
this.r=f},
Gy:function Gy(){},
Gz:function Gz(d){this.a=d},
XP:function XP(d){this.a=d},
b0c:function b0c(){this.d=null},
BP:function BP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b0f(){var x=C.cc(4,null,!1,y.a7),w=C.c([],y.j),v=y.bT,u=J.w3(0,v)
v=J.w3(0,v)
return new A.b0e(new A.Nr(C.O(y.N,y.P)),x,w,u,v,C.c([],y.E))},
b0e:function b0e(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b0g:function b0g(d,e){this.a=d
this.b=e},
Sd:function Sd(d){this.a=d
this.b=0},
ajU:function ajU(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b0i:function b0i(){this.b=this.a=0},
b0j:function b0j(){this.r=this.f=$},
ajV:function ajV(d,e,f,g,h,i,j,k){var _=this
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
OB:function OB(){},
Pu:function Pu(d,e){this.a=d
this.b=e},
a_t:function a_t(d,e){this.a=d
this.b=e},
a_v:function a_v(){},
ajM:function ajM(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
ctc(){var x=y.N
return new A.b_S(C.O(x,x),C.c([],y.d),C.c([],y.t))},
Cq:function Cq(d,e){this.a=d
this.b=e},
b9q:function b9q(){},
b_S:function b_S(d,e,f){var _=this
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
a_u:function a_u(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
Cr:function Cr(d,e){this.a=d
this.b=e},
II:function II(d){this.b=this.a=0
this.e=d},
b9r:function b9r(d){this.b=this.a=null
this.c=d},
b9s:function b9s(){},
aoI:function aoI(){this.a=null},
aoJ:function aoJ(){this.a=null},
wu:function wu(){},
aoL:function aoL(){this.a=null},
aoM:function aoM(){this.a=null},
aoP:function aoP(){this.a=null},
aoQ:function aoQ(){this.a=null},
a_H:function a_H(d){this.b=d},
aoO:function aoO(){this.c=null},
baf:function baf(){var _=this
_.w=_.r=_.f=_.e=$},
PD:function PD(d){this.a=d
this.c=null},
cu1(d){var x=new A.bah(C.O(y.p,y.a2))
x.aDY(d)
return x},
cu5(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.H(D.k.aQ((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bai(d,e){if(e===0)return 0
return D.i.H(D.i.aQ(D.k.H(255*(1-(1-d/255)/(e/255))),0,255))},
bak(d,e){return D.i.H(D.i.aQ(d+e-255,0,255))},
cu7(d,e){return D.i.H(D.i.aQ(255-(255-e)*(255-d),0,255))},
baj(d,e){if(e===255)return 255
return D.k.H(D.k.aQ(d/255/(1-e/255)*255,0,255))},
cu8(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
cu3(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
cu9(d,e){if(e<128)return A.bai(d,2*e)
else return A.baj(d,2*(e-128))},
cu4(d,e){var x
if(e<128)return A.bak(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cu6(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cu2(d,e){return D.k.af(e+d-2*e*d/255)},
pq(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cEQ(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.ag)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.ic(b2,b2,B.aM,0,B.c2,b7,b2,0,v,b2,B.aM,b6,!1)
if(t===-1)throw C.t(A.cr("PSD: unsupported bit depth: "+C.C(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gae(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.B();){j=x.gW(x)
n+=t
switch(b4){case B.a2s:j.saC(0,A.pq(r.c,n,t))
j.saS(A.pq(q.c,n,t))
j.saT(0,A.pq(p.c,n,t))
j.saP(0,v?A.pq(o.c,n,t):255)
if(j.gaP(j)!==0){j.saC(0,(j.gaC(j)+j.gaP(j)-255)*255/j.gaP(j))
j.saS((j.gaS()+j.gaP(j)-255)*255/j.gaP(j))
j.saT(0,(j.gaT(j)+j.gaP(j)-255)*255/j.gaP(j))}break
case B.a2u:i=A.pq(r.c,n,t)
h=A.pq(q.c,n,t)
g=A.pq(p.c,n,t)
f=v?A.pq(o.c,n,t):255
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
a7=[D.k.H(D.k.aQ(a4*255,0,255)),D.k.H(D.k.aQ(a5*255,0,255)),D.k.H(D.k.aQ(a6*255,0,255))]
j.saC(0,a7[0])
j.saS(a7[1])
j.saT(0,a7[2])
j.saP(0,f)
break
case B.a2r:a8=A.pq(r.c,n,t)
f=k?A.pq(o.c,n,t):255
j.saC(0,a8)
j.saS(a8)
j.saT(0,a8)
j.saP(0,f)
break
case B.a2t:a9=A.pq(r.c,n,t)
b0=A.pq(q.c,n,t)
e=A.pq(p.c,n,t)
b1=A.pq(b3.h(0,l?-1:3).c,n,t)
f=m?A.pq(o.c,n,t):255
a7=A.cJV(255-a9,255-b0,255-e,255-b1)
j.saC(0,a7[0])
j.saS(a7[1])
j.saT(0,a7[2])
j.saP(0,f)
break
default:throw C.t(A.cr("Unhandled color mode: "+C.C(b4)))}}return s},
u5:function u5(d,e){this.a=d
this.b=e},
bah:function bah(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
aoK:function aoK(){},
aoN:function aoN(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d_S(d,e){var x,w
switch(d){case"lsct":x=new A.aoO()
w=e.c-e.d
e.a9()
if(w>=12){if(e.iA(4)!=="8BIM")C.aL(A.cr("Invalid key in layer additional data"))
x.c=e.iA(4)}if(w>=16)e.a9()
return x
default:return new A.a_H(e)}},
PE:function PE(){},
bag:function bag(){this.a=null},
a_J:function a_J(){},
u6:function u6(d,e,f){this.a=d
this.b=e
this.c=f},
ls:function ls(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_I:function a_I(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
PF:function PF(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
aoR:function aoR(){this.y=this.b=this.a=0},
yW(d,e){return(B.qW[d>>>8]<<17|B.qW[e>>>8]<<16|B.qW[d&255]<<1|B.qW[e&255])>>>0},
rr:function rr(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bam:function bam(){this.b=this.a=null},
asy:function asy(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
om:function om(d,e){this.a=d
this.b=e},
bj1:function bj1(){this.a=null
this.b=$},
bje:function bje(d){this.a=d
this.c=this.b=0},
asA:function asA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cuD(d,e,f){var x=new A.bjg(e,d),w=y.s
x.e=C.cc(e,null,!1,w)
x.f=C.cc(e,null,!1,w)
return x},
bjg:function bjg(d,e){var _=this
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
asB:function asB(d,e,f,g){var _=this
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
Kb:function Kb(d,e){this.a=d
this.b=e},
kX:function kX(d,e){this.a=d
this.b=e},
rI:function rI(d,e){this.a=d
this.b=e},
bjh:function bjh(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cDq(){return new A.b1Y(new Uint8Array(4096))},
b1Y:function b1Y(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bjf:function bjf(){this.b=this.a=null
this.c=$},
cuW(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.cc(8,null,!1,y.ak),s=C.cc(4,null,!1,y.Z)
return new A.bkw(d,e,new A.bkC(),new A.bkG(),new A.bky(x,w),new A.bkI(v,u),t,s,new Uint8Array(4))},
cGR(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bkw:function bkw(d,e,f,g,h,i,j,k,l){var _=this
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
_.a8=null
_.an=$},
bkJ:function bkJ(){},
cGO(d){var x=new A.a30(d)
x.b=254
x.c=0
x.d=-8
return x},
a30:function a30(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f4(d,e,f){return D.i.k_(D.i.Z(d+2*e+f+2,2),32)},
d2Z(d){var x,w=C.c([A.f4(J.B(d.a,d.d+-33),J.B(d.a,d.d+-32),J.B(d.a,d.d+-31)),A.f4(J.B(d.a,d.d+-32),J.B(d.a,d.d+-31),J.B(d.a,d.d+-30)),A.f4(J.B(d.a,d.d+-31),J.B(d.a,d.d+-30),J.B(d.a,d.d+-29)),A.f4(J.B(d.a,d.d+-30),J.B(d.a,d.d+-29),J.B(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.wX(x*32,4,w)},
d2R(d){var x=J.B(d.a,d.d+-33),w=J.B(d.a,d.d+-1),v=J.B(d.a,d.d+31),u=J.B(d.a,d.d+63),t=J.B(d.a,d.d+95),s=A.cD(d,null,0),r=s.Jt(),q=A.f4(x,w,v)
r.$flags&2&&C.J(r)
r[0]=16843009*q
s.d+=32
q=s.Jt()
r=A.f4(w,v,u)
q.$flags&2&&C.J(q)
q[0]=16843009*r
s.d+=32
r=s.Jt()
q=A.f4(v,u,t)
r.$flags&2&&C.J(r)
r[0]=16843009*q
s.d+=32
q=s.Jt()
r=A.f4(u,t,t)
q.$flags&2&&C.J(q)
q[0]=16843009*r},
d2P(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.B(d.a,d.d+(w-32))+J.B(d.a,d.d+(-1+w*32))
x=D.i.Z(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.uU(v,u,u+4,x)}},
cuX(d,e){var x,w,v,u,t,s=255-J.B(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.B(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.pP()[v+J.B(d.a,d.d+(-32+u))]
J.cG(d.a,d.d+(x+u),t)}x+=32}},
d2X(d){A.cuX(d,4)},
d2Y(d){A.cuX(d,8)},
d2W(d){A.cuX(d,16)},
d2V(d){var x,w=J.B(d.a,d.d+-1),v=J.B(d.a,d.d+31),u=J.B(d.a,d.d+63),t=J.B(d.a,d.d+95),s=J.B(d.a,d.d+-33),r=J.B(d.a,d.d+-32),q=J.B(d.a,d.d+-31),p=J.B(d.a,d.d+-30),o=J.B(d.a,d.d+-29)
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
d2U(d){var x,w=J.B(d.a,d.d+-32),v=J.B(d.a,d.d+-31),u=J.B(d.a,d.d+-30),t=J.B(d.a,d.d+-29),s=J.B(d.a,d.d+-28),r=J.B(d.a,d.d+-27),q=J.B(d.a,d.d+-26),p=J.B(d.a,d.d+-25)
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
d30(d){var x=J.B(d.a,d.d+-1),w=J.B(d.a,d.d+31),v=J.B(d.a,d.d+63),u=J.B(d.a,d.d+-33),t=J.B(d.a,d.d+-32),s=J.B(d.a,d.d+-31),r=J.B(d.a,d.d+-30),q=J.B(d.a,d.d+-29),p=D.i.k_(D.i.Z(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.k_(D.i.Z(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.k_(D.i.Z(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.k_(D.i.Z(r+q+1,1),32))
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
d3_(d){var x,w=J.B(d.a,d.d+-32),v=J.B(d.a,d.d+-31),u=J.B(d.a,d.d+-30),t=J.B(d.a,d.d+-29),s=J.B(d.a,d.d+-28),r=J.B(d.a,d.d+-27),q=J.B(d.a,d.d+-26),p=J.B(d.a,d.d+-25)
d.m(0,0,D.i.k_(D.i.Z(w+v+1,1),32))
x=D.i.k_(D.i.Z(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.k_(D.i.Z(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.k_(D.i.Z(t+s+1,1),32)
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
d2S(d){var x,w=J.B(d.a,d.d+-1),v=J.B(d.a,d.d+31),u=J.B(d.a,d.d+63),t=J.B(d.a,d.d+95)
d.m(0,0,D.i.k_(D.i.Z(w+v+1,1),32))
x=D.i.k_(D.i.Z(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.k_(D.i.Z(u+t+1,1),32)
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
d2Q(d){var x=J.B(d.a,d.d+-1),w=J.B(d.a,d.d+31),v=J.B(d.a,d.d+63),u=J.B(d.a,d.d+95),t=J.B(d.a,d.d+-33),s=J.B(d.a,d.d+-32),r=J.B(d.a,d.d+-31),q=J.B(d.a,d.d+-30),p=D.i.k_(D.i.Z(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.k_(D.i.Z(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.k_(D.i.Z(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.k_(D.i.Z(u+v+1,1),32))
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
d3b(d){var x
for(x=0;x<16;++x)d.pK(x*32,16,d,-32)},
d39(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.B(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.uU(u,t,t+16,v)
x+=32}},
bkA(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.uU(w,v,v+16,d)}},
d31(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.B(d.a,d.d+(-1+w*32))+J.B(d.a,d.d+(w-32))
A.bkA(D.i.Z(x,5),d)},
d33(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.B(d.a,d.d+(-1+w*32))
A.bkA(D.i.Z(x,4),d)},
d32(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.B(d.a,d.d+(w-32))
A.bkA(D.i.Z(x,4),d)},
d34(d){A.bkA(128,d)},
d3c(d){var x
for(x=0;x<8;++x)d.pK(x*32,8,d,-32)},
d3a(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.B(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.uU(u,t,t+8,v)
x+=32}},
bkB(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.uU(w,v,v+8,d)}},
d35(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.B(d.a,d.d+(w-32))+J.B(d.a,d.d+(-1+w*32))
A.bkB(D.i.Z(x,4),d)},
d36(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.B(d.a,d.d+(w-32))
A.bkB(D.i.Z(x,3),d)},
d37(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.B(d.a,d.d+(-1+w*32))
A.bkB(D.i.Z(x,3),d)},
d38(d){A.bkB(128,d)},
Dm(d,e,f,g,h){var x=e+f+g*32,w=J.B(d.a,d.d+x)+D.i.Z(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bkz(d,e,f,g,h){A.Dm(d,0,0,e,f+g)
A.Dm(d,0,1,e,f+h)
A.Dm(d,0,2,e,f-h)
A.Dm(d,0,3,e,f-g)},
d2T(){var x,w,v,u
if(!$.cGP){for(x=-255;x<=255;++x){w=$.aLd()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.J(w)
w[v]=u
u=$.cqH()
w=D.i.Z(w[v],1)
u.$flags&2&&C.J(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cqI()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.J(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cqJ()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.J(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.pP()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.J(w)
w[255+x]=v}$.cGP=!0}},
bkx:function bkx(){},
d2O(){var x,w=J.kc(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a3_(w)},
d3r(){var x,w,v,u,t=new Uint8Array(3),s=J.kc(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kc(8,x)
for(u=0;u<8;++u)v[u]=A.d2O()
s[w]=v}D.Y.j3(t,0,3,255)
return new A.bkH(t,s)},
bkC:function bkC(){this.d=$},
bkG:function bkG(){},
bkI:function bkI(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a3_:function a3_(d){this.a=d},
bkH:function bkH(d,e){this.a=d
this.b=e},
bky:function bky(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
Kn:function Kn(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
atb:function atb(){this.b=this.a=0},
atd:function atd(d,e,f){this.a=d
this.b=e
this.c=f},
atc:function atc(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
ate:function ate(d,e,f){this.a=d
this.b=e
this.c=f},
cuY(d,e){var x,w=C.c([],y.A),v=C.c([],y.F),u=new Uint32Array(2),t=new A.at9(d,u)
u=t.d=J.dX(D.cx.gar(u),0,null)
x=d.cq()
u.$flags&2&&C.J(u)
u[0]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[1]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[2]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[3]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[4]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[5]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[6]=x
x=d.cq()
u.$flags&2&&C.J(u)
u[7]=x
return new A.a31(t,e,w,v)},
Dn(d,e){return D.i.Z(d+D.i.ef(1,e)-1,e)},
a31:function a31(d,e,f,g){var _=this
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
ajN:function ajN(d,e,f,g){var _=this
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
at9:function at9(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bkD:function bkD(d,e){this.a=d
this.b=e},
bkE(d,e,f){var x=d[e]
d.$flags&2&&C.J(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
zz(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
Kp(d){if(d<0)return 0
if(d>255)return 255
return d},
bkF(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d3d(d,e,f){return 4278190080},
d3e(d,e,f){return e},
d3j(d,e,f){return d[f]},
d3k(d,e,f){return d[f+1]},
d3l(d,e,f){return d[f-1]},
d3m(d,e,f){var x=d[f]
return A.zz(A.zz(e,d[f+1]),x)},
d3n(d,e,f){return A.zz(e,d[f-1])},
d3o(d,e,f){return A.zz(e,d[f])},
d3p(d,e,f){return A.zz(d[f-1],d[f])},
d3q(d,e,f){return A.zz(d[f],d[f+1])},
d3f(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.zz(A.zz(e,x),A.zz(w,v))},
d3g(d,e,f){var x=d[f],w=d[f-1]
return A.bkF(x>>>24,e>>>24,w>>>24)+A.bkF(x>>>16&255,e>>>16&255,w>>>16&255)+A.bkF(x>>>8&255,e>>>8&255,w>>>8&255)+A.bkF(x&255,e&255,w&255)<=0?x:e},
d3h(d,e,f){var x=d[f],w=d[f-1]
return(A.Kp((e>>>24)+(x>>>24)-(w>>>24))<<24|A.Kp((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.Kp((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.Kp((e&255)+(x&255)-(w&255)))>>>0},
d3i(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.zz(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.Kp(u+D.i.b7(u-(t>>>24),2))<<24|A.Kp(x+D.i.b7(x-(t>>>16&255),2))<<16|A.Kp(w+D.i.b7(w-(t>>>8&255),2))<<8|A.Kp(v+D.i.b7(v-(t&255),2)))>>>0},
Ko:function Ko(d,e){this.a=d
this.b=e},
ata:function ata(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
blq:function blq(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a39:function a39(){},
ajO:function ajO(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cCf(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.aj2(x,w,new Int16Array(128))
x.Yz(0)
return x},
cWL(){var x,w=J.kc(5,y.x)
for(x=0;x<5;++x)w[x]=A.cCf()
return new A.XF(w)},
aj2:function aj2(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
XF:function XF(d){this.a=d},
Rn:function Rn(d,e){this.a=d
this.b=e},
atv:function atv(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
ajP:function ajP(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
atu:function atu(){this.b=this.a=null},
cCi(d){return new A.XR(d.a,d.b,D.Y.ko(d.c,0))},
aZI:function aZI(d,e){this.a=d
this.b=e},
XR:function XR(d,e,f){this.a=d
this.b=e
this.c=f},
ic(d,e,f,g,h,i,j,k,l,m,n,o,p){var x,w=new A.nP(null,null,null,d,k,h,g,0)
w.gjo().push(w)
w.c=j
if(e!=null)w.e=A.WG(e)
x=!1
if(m==null)if(p)x=w.gdq()===B.fA||w.gdq()===B.h8||w.gdq()===B.h9||w.gdq()===B.aM||w.gdq()===B.d4
w.a7v(o,i,f,l,x?w.aIh(f,n,l):m)
return w},
O3(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.WG(t)
x=d.c
x=x==null?u:A.cCi(x)
w=d.w
v=d.r
t=new A.nP(u,x,t,u,v,w,d.y,d.z)
t.aDH(d,e,f,g)
return t},
Bu(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pi(0,f)
x=d.e
x=x==null?t:A.WG(x)
w=d.c
w=w==null?t:A.cCi(w)
v=d.w
u=d.r
s=new A.nP(s,w,x,t,u,v,d.y,d.z)
s.aDG(d,e,f)
return s},
aic:function aic(d,e){this.a=d
this.b=e},
nP:function nP(d,e,f,g,h,i,j,k){var _=this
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
b_x:function b_x(d,e){this.a=d
this.b=e},
b_w:function b_w(){},
mi:function mi(){},
cXj(d,e,f){return new A.O5(new Uint16Array(d*e*f),d,e,f)},
O5:function O5(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
cXk(d,e,f){return new A.O6(new Float32Array(d*e*f),d,e,f)},
O6:function O6(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
XX:function XX(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
XY:function XY(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
XZ:function XZ(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Y_:function Y_(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
O7:function O7(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
O8:function O8(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
O9:function O9(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cXl(d,e,f){return new A.Oa(new Uint32Array(d*e*f),d,e,f)},
Oa:function Oa(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ob:function Ob(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cCz(d,e,f){return new A.Oc(new Uint8Array(d*e*f),null,d,e,f)},
Oc:function Oc(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
ajQ:function ajQ(d,e){this.a=d
this.b=e},
b85:function b85(){},
anH:function anH(d,e,f){this.c=d
this.a=e
this.b=f},
anI:function anI(d,e,f){this.c=d
this.a=e
this.b=f},
anJ:function anJ(d,e,f){this.c=d
this.a=e
this.b=f},
anK:function anK(d,e,f){this.c=d
this.a=e
this.b=f},
anL:function anL(d,e,f){this.c=d
this.a=e
this.b=f},
anM:function anM(d,e,f){this.c=d
this.a=e
this.b=f},
anO:function anO(d,e,f){this.c=d
this.a=e
this.b=f},
a_2:function a_2(d,e,f){this.c=d
this.a=e
this.b=f},
cEd(d){return new A.tY(new Uint8Array(C.cv(d.c)),d.a,d.b)},
tY:function tY(d,e,f){this.c=d
this.a=e
this.b=f},
ctN(d){return new A.It(-1,0,-d.c,d)},
It:function It(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctO(d){return new A.Iu(-1,0,-d.c,d)},
Iu:function Iu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctP(d){return new A.Iv(-1,0,-d.c,d)},
Iv:function Iv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctQ(d){return new A.Iw(-1,0,-d.c,d)},
Iw:function Iw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctR(d){return new A.Ix(-1,0,-d.c,d)},
Ix:function Ix(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctS(d){return new A.Iy(-1,0,-d.c,d)},
Iy:function Iy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
u2(d,e,f,g,h){d.fS(0,e-1,f)
return new A.b92(d,e,e+g-1,f+h-1)},
b92:function b92(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a_n(d){return new A.Iz(-1,0,0,-1,0,d)},
Iz:function Iz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ctT(d){return new A.IA(-1,0,-d.c,d)},
IA:function IA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_o(d){return new A.IB(-1,0,0,-2,0,d)},
IB:function IB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ctU(d){return new A.IC(-1,0,-d.c,d)},
IC:function IC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_p(d){return new A.ID(-1,0,0,-(d.c<<2>>>0),d)},
ID:function ID(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b93(d){return new A.IE(-1,0,-d.c,d)},
IE:function IE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fa:function fa(){},
dcp(d,e){switch(e.a){case 0:A.aKL(d)
break
case 1:A.dcs(d)
break
case 2:A.dcq(d)
break}return d},
dcs(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gjo().length
for(x=y.g,w=0;w<h;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?i:t.a
if(r==null)r=0
q=s?i:t.b
if(q==null)q=0
p=D.i.b7(q,2)
t=d.a
if((t==null?i:t.geC())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.fa()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.fa()
j=l.ge1(l)
l.se1(0,k.ge1(k))
k.se1(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.fa()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.fa()
j=l.gaC(l)
l.saC(0,k.gaC(k))
k.saC(0,j)
j=l.gaS()
l.saS(k.gaS())
k.saS(j)
j=l.gaT(l)
l.saT(0,k.gaT(k))
k.saT(0,j)
j=l.gaP(l)
l.saP(0,k.gaP(k))
k.saP(0,j)}}return d},
aKL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gjo().length
for(x=y.g,w=0;w<g;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?h:t.a
if(r==null)r=0
q=s?h:t.b
if(q==null)q=0
p=D.i.b7(r,2)
t=d.a
if((t==null?h:t.geC())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.fa()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.fa()
i=k.ge1(k)
k.se1(0,j.ge1(j))
j.se1(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.fa()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.fa()
i=k.gaC(k)
k.saC(0,j.gaC(j))
j.saC(0,i)
i=k.gaS()
k.saS(j.gaS())
j.saS(i)
i=k.gaT(k)
k.saT(0,j.gaT(j))
j.saT(0,i)
i=k.gaP(k)
k.saP(0,j.gaP(j))
j.saP(0,i)}}return d},
dcq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gjo().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.c([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b7(q,2)
if((s?g:t.geC())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.fa()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.fa()
h=j.ge1(j)
j.se1(0,i.ge1(i))
i.se1(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.fa()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.fa()
h=j.gaC(j)
j.saC(0,i.gaC(i))
i.saC(0,h)
h=j.gaS()
j.saS(i.gaS())
i.saS(h)
h=j.gaT(j)
j.saT(0,i.gaT(i))
i.saT(0,h)
h=j.gaP(j)
j.saP(0,i.gaP(i))
i.saP(0,h)}}return d},
aWh:function aWh(d,e){this.a=d
this.b=e},
cr(d){return new A.Y0(d)},
Y0:function Y0(d){this.a=d},
dc(d,e,f,g){var x=J.av(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.mm(d,g,Math.min(w,x),g,e)},
cD(d,e,f){var x=d.a,w=d.d,v=J.aY(x),u=e==null?d.c:d.d+f+e
return new A.mm(x,d.b,Math.min(v,u),w+f,d.e)},
mm:function mm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qs(d,e){return new A.ant(d,new Uint8Array(e))},
ant:function ant(d,e){this.a=0
this.b=d
this.c=e},
PM:function PM(d,e){this.a=d
this.b=e},
cDS(d){return new Int8Array(d)},
cZe(d){return new Uint16Array(d)},
d2H(d){throw C.t(C.bt("Uint64List not supported on the web."))},
cXx(d,e,f){return J.cr7(d,e,f)},
cGv(d,e){return J.oH(d,e,null)},
cW8(d){return J.cr4(d,0,null)},
cW9(d){return d.YS(0,0,null)},
dcC(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
xl(d,e){var x,w,v=J.av(d),u=v.gv(d)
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
cwu(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbZ(0)
if(k==null)k=e.gbP(0)
if(h==null)h=d.gbZ(0)<e.gbZ(0)?d.gbZ(0):e.gbZ(0)
if(g==null)g=d.gbP(0)<e.gbP(0)?d.gbP(0):e.gbP(0)
x=f===B.uw
if(!x&&d.goB())d=d.ZC(d.gnQ())
w=k/g
v=l/h
u=y.p
t=J.kc(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.H(s*w)
r=J.kc(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.H(q*v)
if(x)A.d7e(e,d,i,j,h,g,r,t,null,B.CA)
else A.d6J(e,d,i,j,h,g,r,t,f,!1,null,B.CA)
return d},
d7e(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.fa()
e.tC(f+u,v,x)}},
d6J(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.fa()
A.dc3(e,f+u,v,x,null,l,!1,n,o)}},
dc3(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.amp(a6,a7))return a5
if(b0===B.uw||a5.goB())if(a5.amp(a6,a7)){a5.mD(a6,a7).hz(0,a8)
return a5}x=a8.ghJ()
w=a8.ghy()
v=a8.ghF()
u=a8.gv(a8)<4?1:a8.ghO()
t=a9==null?u:a9
if(t===0)return a5
s=a5.mD(a6,a7)
r=s.ghJ()
q=s.ghy()
p=s.ghF()
o=s.ghO()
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
l=D.k.aQ(t,0.01,1)
m=t<0
h=m?0:1
g=D.k.aQ(x/l*h,0,0.99)
h=D.k.aQ(t,0.01,1)
l=m?0:1
f=D.k.aQ(w/h*l,0,0.99)
l=D.k.aQ(t,0.01,1)
m=m?0:1
e=D.k.aQ(v/l*m,0,0.99)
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
s.shJ(x*t+r*o*a4)
s.shy(w*t+q*o*a4)
s.shF(v*t+p*o*a4)
s.shO(t+o*a4)
return a5},
dci(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaP(0)===0)return d
x=D.k.aQ(Math.min(g,h),0,d.gbZ(0)-1)
w=D.k.aQ(Math.min(i,j),0,d.gbP(0)-1)
v=D.k.aQ(Math.max(g,h),0,d.gbZ(0)-1)-x+1
u=D.k.aQ(Math.max(i,j),0,d.gbP(0)-1)-w+1
if(e)t=f.gaP(0)===255
else t=!0
if(t){s=d.a.nW(0,x,w,v,u)
for(t=s.a;s.B();)t.hz(0,f)}else{r=f.gaP(0)/255
s=d.a.nW(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.B();){l=m.gaC(m)
k=!D.Y.gai(t)?t[0]:0
m.saC(0,l*o+k*r)
k=m.gaS()
l=q?t[1]:0
m.saS(k*o+l*r)
l=m.gaT(m)
k=n?t[2]:0
m.saT(0,l*o+k*r)
k=m.gaP(m)
m.saP(0,k*(1-(p?t[3]:255)))}}return d},
cVI(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.WN(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.WN(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.WN(f,d,v)
a1=v[0]
u&2&&C.J(a4)
a4[j]=a1
a4[i]=v[1]
A.WN(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.WO(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.WO(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.WO(f,d,v)
a1=v[0]
u&2&&C.J(a4)
a4[j]=a1
a4[i]=v[1]
A.WO(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.WN(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.J(a4)
a4[h]=a1}else{A.WO(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.J(a4)
a4[h]=a1}u&2&&C.J(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.WN(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.J(a4)
a4[i]=n}else{A.WO(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.J(a4)
a4[i]=n}u&2&&C.J(a4)
a4[j]=f}}w=x>>>1}},
WN(d,e,f){var x,w,v,u,t=$.oF()
t.$flags&2&&C.J(t)
t[0]=d
x=$.pQ()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Z(v,1)
f[0]=u
f[1]=u-v},
WO(d,e,f){var x=d-D.i.Z(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cKv(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b0f().apA(d))return new A.OB()
x=new A.a_u(A.ctc())
if(x.D6(d))return x
w=new A.aXZ()
w.f=A.dc(d,!1,n,0)
w.a=new A.aim(C.c([],y.b))
if(w.a9h())return w
v=new A.atu()
if(v.D6(d))return v
u=new A.bjf()
if(u.X9(A.dc(d,!1,n,0))!=null)return u
if(A.cu1(d).c===943870035)return new A.bag()
if(A.cVH(d))return new A.aUF()
if(A.crz(A.dc(d,!1,n,0)))return new A.US(!1)
t=new A.bj1()
s=A.dc(d,!1,n,0)
r=t.a=new A.asy(B.tG)
r.mx(0,s)
if(r.amS())return t
q=new A.aji()
r=A.dc(d,!1,n,0)
q.a=r
r=A.cCj(r)
q.b=r
if(r!=null)return q
p=new A.bam()
if(p.k5(d)!=null)return p
o=new A.b9r(C.c([],y.T))
if(o.D6(d))return o
return n},
aKD(d){var x=A.cKv(d)
return x==null?null:x.l6(0,d,null)},
deI(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cvS==null){x=$.cvS=new Uint8Array(768)
for(w=-256;w<0;++w)x[256+w]=0
for(w=0;w<256;++w)x[256+w]=w
for(w=256;w<512;++w)x[256+w]=255}for(x=a6.$flags|0,w=0;w<64;++w){v=a4[w]
u=a3[w]
x&2&&C.J(a6)
a6[w]=v*u}for(t=0,w=0;w<8;++w,t+=8){v=1+t
u=a6[v]
if(u===0&&a6[2+t]===0&&a6[3+t]===0&&a6[4+t]===0&&a6[5+t]===0&&a6[6+t]===0&&a6[7+t]===0){v=D.i.Z(5793*a6[t]+512,10)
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
continue}r=D.i.Z(5793*a6[t]+128,8)
q=(r&2147483647)-((r&2147483648)>>>0)
r=4+t
p=D.i.Z(5793*a6[r]+128,8)
o=(p&2147483647)-((p&2147483648)>>>0)
p=2+t
n=a6[p]
m=6+t
l=a6[m]
k=7+t
j=a6[k]
i=D.i.Z(2896*(u-j)+128,8)
h=(i&2147483647)-((i&2147483648)>>>0)
j=D.i.Z(2896*(u+j)+128,8)
g=(j&2147483647)-((j&2147483648)>>>0)
j=3+t
u=a6[j]<<4
f=(u&2147483647)-((u&2147483648)>>>0)
u=5+t
i=a6[u]<<4
e=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(q-o+1,1)
s=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(q+o+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(n*3784+l*1567+128,8)
i=(i&2147483647)-((i&2147483648)>>>0)
d=D.i.Z(n*1567-l*3784+128,8)
n=(d&2147483647)-((d&2147483648)>>>0)
d=D.i.Z(h-e+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a0=D.i.Z(h+e+1,1)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Z(g+f+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.i.Z(g-f+1,1)
f=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.i.Z(q-i+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
i=D.i.Z(q+i+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(s-n+1,1)
i=(i&2147483647)-((i&2147483648)>>>0)
a2=D.i.Z(s+n+1,1)
o=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.i.Z(h*2276+a0*3406+2048,12)
s=(a2&2147483647)-((a2&2147483648)>>>0)
a0=D.i.Z(h*3406-a0*2276+2048,12)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Z(f*799+d*4017+2048,12)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
d=D.i.Z(f*4017-d*799+2048,12)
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
if(u===0&&a6[16+w]===0&&a6[24+w]===0&&a6[32+w]===0&&a6[40+w]===0&&a6[48+w]===0&&a6[56+w]===0){u=D.i.Z(5793*a6[w]+8192,14)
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
continue}r=D.i.Z(5793*a6[w]+2048,12)
q=(r&2147483647)-((r&2147483648)>>>0)
r=32+w
p=D.i.Z(5793*a6[r]+2048,12)
o=(p&2147483647)-((p&2147483648)>>>0)
p=16+w
n=a6[p]
m=48+w
l=a6[m]
k=56+w
j=a6[k]
i=D.i.Z(2896*(u-j)+2048,12)
h=(i&2147483647)-((i&2147483648)>>>0)
j=D.i.Z(2896*(u+j)+2048,12)
g=(j&2147483647)-((j&2147483648)>>>0)
j=24+w
f=a6[j]
u=40+w
e=a6[u]
i=D.i.Z(q-o+1,1)
s=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(q+o+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(n*3784+l*1567+2048,12)
i=(i&2147483647)-((i&2147483648)>>>0)
d=D.i.Z(n*1567-l*3784+2048,12)
n=(d&2147483647)-((d&2147483648)>>>0)
d=D.i.Z(h-e+1,1)
d=(d&2147483647)-((d&2147483648)>>>0)
a0=D.i.Z(h+e+1,1)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Z(g+f+1,1)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
a1=D.i.Z(g-f+1,1)
f=(a1&2147483647)-((a1&2147483648)>>>0)
a1=D.i.Z(q-i+1,1)
a1=(a1&2147483647)-((a1&2147483648)>>>0)
i=D.i.Z(q+i+1,1)
q=(i&2147483647)-((i&2147483648)>>>0)
i=D.i.Z(s-n+1,1)
i=(i&2147483647)-((i&2147483648)>>>0)
a2=D.i.Z(s+n+1,1)
o=(a2&2147483647)-((a2&2147483648)>>>0)
a2=D.i.Z(h*2276+a0*3406+2048,12)
s=(a2&2147483647)-((a2&2147483648)>>>0)
a0=D.i.Z(h*3406-a0*2276+2048,12)
h=(a0&2147483647)-((a0&2147483648)>>>0)
a0=D.i.Z(f*799+d*4017+2048,12)
a0=(a0&2147483647)-((a0&2147483648)>>>0)
d=D.i.Z(f*4017-d*799+2048,12)
f=(d&2147483647)-((d&2147483648)>>>0)
x&2&&C.J(a6)
a6[w]=q+s
a6[k]=q-s
a6[v]=o+a0
a6[m]=o-a0
a6[p]=i+f
a6[u]=i-f
a6[j]=a1+h
a6[r]=a1-h}for(x=$.cvS,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Z(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.J(a5)
a5[w]=u}},
dcG(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aI(0,274)){x=d8.h(0,d7).gfV(0)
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
r=A.ic(d6,d6,B.aM,0,B.c2,s,d6,0,3,d6,B.aM,t,!1)
r.e=A.WG(d8)
r.grV().h(0,d7).sfV(0,d6)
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
e=n[D.i.i5(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.i5(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eK(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eK(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eK(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eK(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eK(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eK(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eK(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eK(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.i5(g,l)
b2=D.i.i5(g,a8)
b3=D.i.i5(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.i5(d,m)
b7=D.i.i5(d,a7)
b8=D.i.i5(d,a9)
a1=e[b6]<<8>>>0
b9=b4[b7]-128
c0=b5[b8]-128
a0=D.i.Z(a1+359*c0+128,8)
c1=D.i.aQ((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Z(a1-88*b9-183*c0+128,8)
c2=D.i.aQ((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Z(a1+454*b9+128,8)
c3=D.i.aQ((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.eK(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eK(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eK(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eK(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eK(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eK(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eK(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eK(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.cr("Unsupported color mode (4 components)"))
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
b1=D.i.i5(g,l)
b2=D.i.i5(g,a8)
b3=D.i.i5(g,b0)
c8=D.i.i5(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.i5(d,m)
b7=D.i.i5(d,a7)
b8=D.i.i5(d,a9)
d1=D.i.i5(d,c6)
if(x){d2=e[b6]
d3=b4[b7]
a1=b5[b8]
d4=c9[d1]}else{a1=e[b6]
b9=b4[b7]
c0=b5[b8]
d4=c9[d1]
d0=c0-128
d2=255-D.i.aQ(D.k.H(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.H(D.k.aQ(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.aQ(D.k.H(a1+1.772*d5),0,255)}d0=D.i.Z(d2*d4,8)
c1=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Z(d3*d4,8)
c2=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Z(a1*d4,8)
c3=(d0&2147483647)-((d0&2147483648)>>>0)
if(f){d0=r.a
if(d0!=null)d0.eK(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eK(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eK(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eK(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eK(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eK(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eK(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eK(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cr("Unsupported color mode"))}return r},
d3L(d,e,f,g,h,i){A.d3I(i,d,e,f,g,h,!0,i)},
d3M(d,e,f,g,h,i){A.d3J(i,d,e,f,g,h,!0,i)},
d3K(d,e,f,g,h,i){A.d3H(i,d,e,f,g,h,!0,i)},
Rm(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.B(d.a,d.d+x)
v=J.B(e.a,e.d+x)
J.cG(f.a,f.d+x,w+v)}},
d3I(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dc(d,!1,v,u),r=A.dc(d,!1,v,u),q=A.cD(r,v,0)
if(h===0){r.m(0,0,J.B(s.a,s.d))
A.Rm(A.cD(s,v,1),q,A.cD(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Rm(s,A.cD(q,v,x),r,1,!0)
A.Rm(A.cD(s,v,1),q,A.cD(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d3J(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dc(d,!1,x,w),t=A.dc(k,!1,x,w),s=A.cD(t,x,0)
if(h===0){t.m(0,0,J.B(u.a,u.d))
A.Rm(A.cD(u,x,1),s,A.cD(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.Rm(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d3H(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dc(d,!1,s,r),o=A.dc(k,!1,s,r),n=A.cD(o,s,0)
if(h===0){o.m(0,0,J.B(p.a,p.d))
A.Rm(A.cD(p,s,1),n,A.cD(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Rm(p,A.cD(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.B(n.a,n.d+(w-1))+J.B(n.a,n.d+v)-J.B(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.B(p.a,p.d+w)
J.cG(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dau(d){var x="ifd0",w=A.Bu(d,!1,!1)
if(!d.grV().h(0,x).a.aI(0,274)||d.grV().h(0,x).gfV(0)===1)return w
w.e=A.WG(d.grV())
w.grV().h(0,x).sfV(0,null)
switch(d.grV().h(0,x).gfV(0)){case 2:return A.aKL(w)
case 3:return A.dcp(w,B.afR)
case 4:return A.aKL(A.Lv(w,180))
case 5:return A.aKL(A.Lv(w,90))
case 6:return A.Lv(w,90)
case 7:return A.aKL(A.Lv(w,-90))
case 8:return A.Lv(w,-90)}return w},
cww(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goB()
if(d.grV().h(0,"ifd0").a.aI(0,274)&&d.grV().h(0,"ifd0").gfV(0)!==1)d=A.dau(d)
x=D.k.af(e*(d.gbP(0)/d.gbZ(0)))
if(e<=0)e=D.k.af(x*(d.gbZ(0)/d.gbP(0)))
w=x
if(e===d.gbZ(0)&&x===d.gbP(0))return A.Bu(d,!1,!1)
v=new Int32Array(e)
u=d.gbZ(0)/e
for(t=0;t<e;++t)v[t]=D.k.H(t*u)
s=d.gjo().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.c([],r):o)[p]
m=A.O3(n,x,!0,e)
l=q==null
if(!l)q.m9(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geC())!=null)for(h=0;h<w;++h){g=D.k.H(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.mD(l,g)
l=D.k.H(l.ge1(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lo(t,h,l)}}else for(h=0;h<w;++h){g=D.k.H(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dS(l,g,f)
m.tC(t,h,l==null?new A.fa():l)}}}q.toString
return q},
Lv(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goB()
if(D.i.ah(a6,90)===0)switch(D.i.b7(a6,90)){case 1:return A.d9y(a7)
case 2:return A.d9w(a7)
case 3:return A.d9x(a7)
default:return A.Bu(a7,!1,!1)}x=a6*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a7.gbZ(0)
t=a7.gbZ(0)
s=a7.gbP(0)
r=a7.gbP(0)
q=0.5*a7.gbZ(0)
p=0.5*a7.gbP(0)
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a7.gjo().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.c([],u):j)[k]
t=l==null
h=t?a5:l.BD()
if(h==null){g=D.k.H(s)
h=A.O3(a7,D.k.H(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gae(t);t.B();){f=t.gW(t)
e=f.gi0(f)
d=f.gik(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.tC(e,d,i.auV(a1,a2,B.ajd))}}l.toString
return l},
d9y(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjo(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.ag)(x),++u){t=x[u]
s=v==null
r=s?k:v.BD()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.O3(t,q==null?0:q,!0,o)}if(s)v=r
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
r.tC(l,m,s==null?new A.fa():s);++l}++m}}v.toString
return v},
d9w(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjo(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.ag)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.BD()
if(n==null)n=A.Bu(t,!0,!0)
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
n.tC(l,m,r==null?new A.fa():r);++l}++m}}v.toString
return v},
d9x(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjo(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.ag)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.BD()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.O3(t,p==null?0:p,!0,n)}if(s)v=q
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
q.tC(l,m,p==null?new A.fa():p);++l}++m}}v.toString
return v},
daT(a8,a9,b0,b1,b2){var x,w=a8.gi0(a8)-a9,v=a8.gik(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gi0(a8)+1-a9,s=a8.gik(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gi0(a8)+1-a9,p=a8.gik(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gi0(a8)-a9,m=a8.gik(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gi0(a8)+0.5-a9,j=a8.gik(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gi0(a8)+0.5-a9,g=a8.gik(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gi0(a8)-a9,d=a8.gik(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gi0(a8)+1-a9,a2=a8.gik(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gi0(a8)+0.5-a9,a5=a8.gik(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
clI(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dfv(d){$.cy0().m(0,0,d)
return $.cP8()[0]},
cLR(d,e,f,g){return(D.i.aQ(d,0,255)|D.i.aQ(e,0,255)<<8|D.i.aQ(f,0,255)<<16|D.i.aQ(g,0,255)<<24)>>>0},
uJ(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gdq(),q=d.geC(),p=q==null?null:q.gdq()
if(p==null)p=d.gdq()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gj5():d.h(0,0)
e.m(0,0,A.aKz(C.l0(d.h(0,0))?D.k.ez(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aKz(d.h(0,v),p,r))
else if(x===2){u=A.aKz(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aKz(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aKz(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
pK(d,e,f,g,h){var x,w,v=d.geC(),u=v==null?null:v.gdq()
if(u==null)u=d.gdq()
v=h==null
x=v?null:h.gdq()
f=x==null?f:x
if(f==null)f=d.gdq()
x=v?null:h.gv(h)
g=x==null?g:x
if(g==null)g=d.gv(d)
if(e==null)e=0
if(f===u&&g===d.gv(d)){if(v)return d.dT(0)
h.hz(0,d)
return h}switch(f.a){case 3:if(v)w=new A.xG(new Uint8Array(g))
else w=h
return A.uJ(d,w,e)
case 0:return A.uJ(d,v?new A.MC(g,0):h,e)
case 1:return A.uJ(d,v?new A.ME(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.MG(g,new Uint8Array(v))}else w=h
return A.uJ(d,w,e)
case 4:if(v)w=new A.MD(new Uint16Array(g))
else w=h
return A.uJ(d,w,e)
case 5:if(v)w=new A.MF(new Uint32Array(g))
else w=h
return A.uJ(d,w,e)
case 6:if(v)w=new A.MA(new Int8Array(g))
else w=h
return A.uJ(d,w,e)
case 7:if(v)w=new A.My(new Int16Array(g))
else w=h
return A.uJ(d,w,e)
case 8:if(v)w=new A.Mz(new Int32Array(g))
else w=h
return A.uJ(d,w,e)
case 9:if(v)w=new A.Mv(new Uint16Array(g))
else w=h
return A.uJ(d,w,e)
case 10:if(v)w=new A.Mw(new Float32Array(g))
else w=h
return A.uJ(d,w,e)
case 11:if(v)w=new A.Mx(new Float64Array(g))
else w=h
return A.uJ(d,w,e)}},
jZ(d){return 0.299*d.gaC(d)+0.587*d.gaS()+0.114*d.gaT(d)},
cJV(d,e,f,g){var x=1-g/255
return C.c([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hl(d){var x,w,v,u=$.cy_()
u.$flags&2&&C.J(u)
u[0]=d
x=$.cP6()[0]
if(d===0)return x>>>16
if($.i9==null)A.j8()
w=$.cBJ.dF()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.cW6(x)},
cW6(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.mE(t+(D.i.ex(1,x-1)-1)+(D.i.fN(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
j8(){var x,w,v,u,t=$.i9
if(t!=null)return t
x=new Uint32Array(65536)
$.i9=J.cr4(D.cx.gar(x),0,null)
t=new Uint16Array(512)
$.cBJ.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.cW7(w)
t=$.i9
t.toString
return t},
cW7(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
A=a.updateHolder(c[65],A)
B=c[69]
A.aZy.prototype={
aDy(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.blP.prototype={}
A.ciW.prototype={
b89(d,e,f,g){var x,w,v,u,t,s=null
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
return!1}if(s!=null)e.kW(s)
x=new A.anu(new Uint8Array(32768),B.ls)
new A.b_F(d,x).aSm()
s=J.dX(D.Y.gar(x.c),x.c.byteOffset,x.b)
d.a9()}if(s!=null)e.kW(s)
return!0}}
A.blQ.prototype={}
A.ciX.prototype={
akv(d,e){var x=A.ctF(B.jJ,32768)
this.akx(A.ajF(d,B.ls,null,null),x,e,!1,null)
return x.Sz()},
akx(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.jJ
x=(D.i.aQ(15,0,15)-8<<4|8)>>>0
e.ba(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.ba(u)
t=d.c
s=A.dcC(d)
d.c=t
u=f==null?6:f
A.cUp(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.jJ){e.ba(r)
e.ba(q)
e.ba(p)
e.ba(u)}else{e.ba(u)
e.ba(p)
e.ba(q)
e.ba(r)}}}
A.RL.prototype={
P(){return"_DeflateFlushMode."+this.b}}
A.aRi.prototype={
aJq(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aM4(d)
if(x==null)return!1
$.vu.b=x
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
t.bO=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cOR()
u=t.R8
u.a=w
u.c=$.cOQ()
u=t.RG
u.a=v
u.c=$.cOP()
t.ak=t.an=0
t.a8=8
t.aaX()
t.ay=2*t.Q
D.dy.j3(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aJp(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.UU()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.tY&&t.c!==666
else s=w}else s=w
if(s){switch($.vu.dF().e){case 0:v=t.aJt(d)
break
case 1:v=t.aJr(d)
break
case 2:v=t.aJs(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.bV1){t.kq(2,3)
t.Bm(256,B.qK)
t.ahT()
s=t.a8
s===$&&C.a()
x=t.ak
x===$&&C.a()
if(1+s+10-x<9){t.kq(2,3)
t.Bm(256,B.qK)
t.ahT()}t.a8=7}else{t.afA(0,0,!1)
if(d===B.bV2){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.J(x)
x[u]=0}}}t.UU()}}if(d!==B.nz)return 0
return 1},
aaX(){var x=this,w=x.p1
w===$&&C.a()
D.dy.j3(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dy.j3(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dy.j3(w,0,38,0)
w=x.p1
w.$flags&2&&C.J(w)
w[512]=1
x.y2=x.a5=x.bv=x.D=0},
WW(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cAC(d,v[t+1],v[t],r))++t
if(A.cAC(d,u,v[t],r))break
x=v[t]
s&2&&C.J(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.J(v)
v[e]=u},
adM(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aFC(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.adM(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.adM(x,u)
v.RG.Uc(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.xN[w]*2+1]!==0)break}u=v.bv
u===$&&C.a()
v.bv=u+(3*(w+1)+5+5+4)
return w},
b_F(d,e,f){var x,w,v,u=this
u.kq(d-257,5)
x=e-1
u.kq(x,5)
u.kq(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kq(v[B.xN[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.aek(v,d-1)
v=u.p2
v===$&&C.a()
u.aek(v,x)},
aek(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
aXR(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.Y.eb(x,w,w+f,d,e)
v.x=v.x+f},
oY(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.J(w)
w[x]=d},
Bm(d,e){var x=d*2
this.kq(e[x]&65535,e[x+1]&65535)},
kq(d,e){var x,w=this,v=w.ak
v===$&&C.a()
x=w.an
if(v>16-e){x===$&&C.a()
v=w.an=(x|D.i.ex(d,v)&65535)>>>0
w.oY(v)
w.oY(A.pJ(v,8))
w.an=A.pJ(d,16-w.ak)
w.ak=w.ak+(e-16)}else{x===$&&C.a()
w.an=(x|D.i.ex(d,v)&65535)>>>0
w.ak=v+e}},
Go(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bO
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.pJ(d,8)
r.$flags&2&&C.J(r)
r[x+w*2]=v
v=s.f
w=s.bO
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
r[x]=w+1}else{r=s.a5
r===$&&C.a()
s.a5=r+1
r=s.p1
r===$&&C.a()
x=(B.Na[e]+256+1)*2
w=r[x]
r.$flags&2&&C.J(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cHs(d-1)*2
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
u+=w[t*2]*(5+B.qF[t])}u=A.pJ(u,3)
w=s.a5
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a7a(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.Bm(u,d)
else{t=B.Na[u]
r.Bm(t+256+1,d)
s=B.JV[t]
if(s!==0)r.kq(u-B.aCO[t],s);--v
t=A.cHs(v)
r.Bm(t,e)
s=B.qF[t]
if(s!==0)r.kq(v-B.b17[t],s)}}while(x<r.y2)}r.Bm(256,d)
r.a8=d[513]},
avX(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.pJ(u,2)?0:1},
ahT(){var x=this,w=x.ak
w===$&&C.a()
if(w===16){w=x.an
w===$&&C.a()
x.oY(w)
x.oY(A.pJ(w,8))
x.ak=x.an=0}else if(w>=8){w=x.an
w===$&&C.a()
x.oY(w)
x.an=A.pJ(x.an,8)
x.ak=x.ak-8}},
a63(){var x=this,w=x.ak
w===$&&C.a()
if(w>8){w=x.an
w===$&&C.a()
x.oY(w)
x.oY(A.pJ(w,8))}else if(w>0){w=x.an
w===$&&C.a()
x.oY(w)}x.ak=x.an=0},
vQ(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.avX()
s.p4.Uc(s)
s.R8.Uc(s)
v=s.aFC()
w=s.bv
w===$&&C.a()
u=A.pJ(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.pJ(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.afA(x,r,d)
else if(t===u){s.kq(2+(d?1:0),3)
s.a7a(B.qK,B.NA)}else{s.kq(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b_F(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a7a(x,r)}s.aaX()
if(d)s.a63()
s.fr=s.id
s.UU()},
aJt(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.tY;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.Vg()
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
s.vQ(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.vQ(!1)}r=d===B.nz
s.vQ(r)
return r?3:1},
afA(d,e,f){var x,w=this
w.kq(f?1:0,3)
w.a63()
w.a8=8
w.oY(e)
w.oY(A.pJ(e,8))
x=(~e>>>0)+65536&65535
w.oY(x)
w.oY(A.pJ(x,8))
x=w.ax
x===$&&C.a()
w.aXR(x,d,e)},
Vg(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.Y.eb(w,0,x,w,x)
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
r=n.aYi(x,n.id+n.k2,u)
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
aJr(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.tY,w=$.vu.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.Vg()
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
if(u!==2)m.fx=m.abt(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.Go(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.vu.b
if(s===$.vu)C.aL(C.ak6(w))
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
r=D.i.ex(s,r)
u=t[u+1]
t=m.dx
t===$&&C.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&C.a()
t===$&&C.a()
o=m.Go(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.vQ(!1)}x=d===B.nz
m.vQ(x)
return x?3:1},
aJs(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.tY,w=$.vu.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.Vg()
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
q.$flags&2&&C.J(q)
q[(s&p)>>>0]=t
u.$flags&2&&C.J(u)
u[r]=s}u=l.fx
u===$&&C.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.vu.b
if(s===$.vu)C.aL(C.ak6(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.abt(v)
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
n=l.Go(u-1-l.fy,t-3)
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
p.$flags&2&&C.J(p)
p[(t&m)>>>0]=r
s.$flags&2&&C.J(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.vQ(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.Go(0,u[t-1]&255))l.vQ(!1)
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
l.Go(0,x[w-1]&255)
l.go=0}x=d===B.nz
l.vQ(x)
return x?3:1},
abt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.vu.dF().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.vu.dF().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.vu.dF().a)i=i>>>2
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
aYi(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iz(f)
u=v.gv(0)
if(u===0)return 0
t=v.fY()
s=t.length
if(u>s)u=s
D.Y.hq(d,e,e+u,t)
r.e+=u
r.d=A.xl(t,r.d)
return u},
UU(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.apM(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aM4(d){switch(d){case 0:return new A.rV(0,0,0,0,0)
case 1:return new A.rV(4,4,8,4,1)
case 2:return new A.rV(4,5,16,8,1)
case 3:return new A.rV(4,6,32,32,1)
case 4:return new A.rV(4,4,16,16,2)
case 5:return new A.rV(8,16,32,32,2)
case 6:return new A.rV(8,16,128,128,2)
case 7:return new A.rV(8,32,128,256,2)
case 8:return new A.rV(32,128,258,1024,2)
case 9:return new A.rV(32,258,258,4096,2)}return null}}
A.rV.prototype={}
A.bKF.prototype={
aLO(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bv
o===$&&C.a()
a0.bv=o+h*(r+i)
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
if(o!==r){k=a0.bv
k===$&&C.a()
a0.bv=k+(r-o)*d[s]
d[p]=r}--l}}},
Uc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bv
l===$&&C.a()
d.bv=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b7(n,2);q>=1;--q)d.WW(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.J(u)
u[1]=o
d.WW(g,1)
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
d.WW(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aLO(d)
A.d4H(g,p,d.rx)}}
A.ccR.prototype={}
A.b_F.prototype={
grq(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aSm(){var x,w,v=this
v.e=v.d=0
if(v.grq()==null)return
while(!0){x=v.grq()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.aWA())return}},
aWA(){var x,w,v,u=this,t=u.grq()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.oZ(3)
switch(D.i.Z(v,1)){case 0:if(u.aWT()===-1)return!1
break
case 1:if(u.a7L($.cMR(),$.cMQ())===-1)return!1
break
case 2:if(u.aWG()===-1)return!1
break
default:return!1}return(v&1)===0},
oZ(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grq()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grq()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.ex(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ef(1,d)
t.d=D.i.i5(w,d)
t.e=x-d
return(w&u-1)>>>0},
X7(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grq()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grq()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.ex(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.ex(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.i5(v,s)
r.e=w-s
return t&65535},
aWT(){var x,w,v=this
v.e=v.d=0
x=v.oZ(16)
w=v.oZ(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grq().gv(0))return-1
v.c.bj_(v.grq().iz(x))
return 0},
aWG(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.oZ(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.oZ(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.oZ(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.oZ(3)
if(t===-1)return-1
v[B.xN[u]]=t}s=A.aj1(v)
r=m+x
q=new Uint8Array(r)
p=J.dX(D.Y.gar(q),0,m)
o=J.dX(D.Y.gar(q),m,x)
if(n.aIF(r,s,q)===-1)return-1
return n.a7L(A.aj1(p),A.aj1(o))},
a7L(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.X7(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.ba(w&255)
continue}v=w-257
u=B.bcX[v]+p.oZ(B.beY[v])
t=p.X7(e)
if(t<0||t>29)return-1
s=B.bd8[t]+p.oZ(B.qF[t])
for(r=-s;u>s;){x.kW(x.ip(r))
u-=s}if(u===s)x.kW(x.ip(r))
else x.kW(x.a49(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grq()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.aQ(r,0,q)}return 0},
aIF(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.X7(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.oZ(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=w}break
case 17:s=p.oZ(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.J(f)
f[v]=0}w=t
break
case 18:s=p.oZ(7)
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
A.blO.prototype={
yS(d){var x=A.ctF(B.ls,32768)
B.a9Q.b89(A.ajF(d,B.jJ,null,null),x,!1,!1)
return x.Sz()}}
A.avn.prototype={
akt(d,e,f){var x=A.ctF(B.jJ,32768)
B.uV.akx(A.ajF(d,B.ls,null,null),x,e,!1,null)
return x.Sz()},
qw(d){return this.akt(d,null,15)}}
A.acN.prototype={
P(){return"ByteOrder."+this.b}}
A.b_L.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
axw(d,e){var x=this.b
if(x==null)return A.ajF(C.c([],y.t),B.ls,null,null)
return A.ajF(x,this.a,d,e)},
cq(){var x=this.b
x.toString
return x[this.c++]},
fY(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dX(D.Y.gar(t),u.b.byteOffset+u.c,x)}}
A.b_M.prototype={
a9(){var x=this,w=x.cq(),v=x.cq(),u=x.cq(),t=x.cq()
if(x.a===B.jJ)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iz(d){var x=this,w=x.axw(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.anu.prototype={
Sz(){return J.dX(D.Y.gar(this.c),this.c.byteOffset,this.b)},
ba(d){var x,w,v=this
if(v.b===v.c.length)v.aW8()
x=v.c
w=v.b++
x.$flags&2&&C.J(x)
x[w]=d},
apM(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.WH(w-u)
D.Y.hq(v,x,w,d)
t.b+=e},
kW(d){return this.apM(d,null)},
bj_(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.WH(x+(v?0:w.length-d.c)-s)}if(!v)D.Y.eb(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a49(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dX(D.Y.gar(x.c),x.c.byteOffset+d,e-d)},
ip(d){return this.a49(d,null)},
WH(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.Y.hq(u,0,v,w)
this.c=u},
aW8(){return this.WH(null)},
gv(d){return this.b}}
A.b7y.prototype={}
A.aOT.prototype={
P(){return"Channel."+this.b}}
A.io.prototype={
B(){var x=this.b
return++this.a<x.gv(x)},
gW(d){return this.b.h(0,this.a)}}
A.Mv.prototype={
dT(d){return new A.Mv(new Uint16Array(C.cv(this.a)))},
gdq(){return B.hK},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hl(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){return this.gaC(0)},
gaC(d){var x,w=this.a
if(!D.dy.gai(w)){w=w[0]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gaS(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gaT(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gaP(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dy.gai(v)){w=A.hl(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){w=A.hl(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){w=A.hl(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){w=A.hl(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.Mw.prototype={
dT(d){return new A.Mw(new Float32Array(C.cv(this.a)))},
gdq(){return B.iJ},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.J(x)
x[e]=f}},
ge1(d){var x=this.a
return!D.hf.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hf.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:1},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hf.gai(v)){v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.Mx.prototype={
dT(d){return new A.Mx(new Float64Array(C.cv(this.a)))},
gdq(){return B.k8},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.J(x)
x[e]=f}},
ge1(d){var x=this.a
return!D.hg.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hg.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:1},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hg.gai(v)){v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.My.prototype={
dT(d){return new A.My(new Int16Array(C.cv(this.a)))},
gdq(){return B.ka},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){var x=this.a
return!D.jb.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jb.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:0},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jb.gai(v)){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.Mz.prototype={
dT(d){return new A.Mz(new Int32Array(C.cv(this.a)))},
gdq(){return B.kb},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){var x=this.a
return!D.df.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.df.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:0},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.df.gai(v)){C.ca(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.MA.prototype={
dT(d){return new A.MA(new Int8Array(C.cv(this.a)))},
gdq(){return B.k9},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){var x=this.a
return!D.jc.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jc.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:0},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jc.gai(v)){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.MC.prototype={
dT(d){var x=this.b
x===$&&C.a()
return new A.MC(this.a,x)},
gdq(){return B.fA},
geC(){return null},
AI(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,7-d)&1}else x=0
return x},
F0(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.ex(1,d))>>>0:(x&~(D.i.ex(1,d)&255))>>>0},
h(d,e){return this.AI(e)},
m(d,e,f){return this.F0(e,f)},
ge1(d){return this.AI(0)},
gaC(d){return this.AI(0)},
gaS(){return this.AI(1)},
gaT(d){return this.AI(2)},
gaP(d){return this.AI(3)},
gj5(){return A.jZ(this)},
hz(d,e){this.hA(e.gaC(e),e.gaS(),e.gaT(e),e.gaP(e))},
hA(d,e,f,g){var x=this
x.F0(0,d)
x.F0(1,e)
x.F0(2,f)
x.F0(3,g)},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1,
gv(d){return this.a}}
A.MD.prototype={
dT(d){return new A.MD(new Uint16Array(C.cv(this.a)))},
gdq(){return B.d4},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){var x=this.a
return!D.dy.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.dy.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:0},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dy.gai(v)){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.ME.prototype={
dT(d){var x=this.b
x===$&&C.a()
return new A.ME(this.a,x)},
gdq(){return B.h8},
geC(){return null},
AJ(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fN(x,6-(d<<1>>>0))&3}else x=0
return x},
F1(d,e){var x,w,v
if(d>=this.a)return
x=B.aRl[d]
w=D.k.H(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.ex(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.AJ(e)},
m(d,e,f){return this.F1(e,f)},
ge1(d){return this.AJ(0)},
gaC(d){return this.AJ(0)},
gaS(){return this.AJ(1)},
gaT(d){return this.AJ(2)},
gaP(d){return this.AJ(3)},
gj5(){return A.jZ(this)},
hz(d,e){this.hA(e.gaC(e),e.gaS(),e.gaT(e),e.gaP(e))},
hA(d,e,f,g){var x=this
x.F1(0,d)
x.F1(1,e)
x.F1(2,f)
x.F1(3,g)},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1,
gv(d){return this.a}}
A.MF.prototype={
dT(d){return new A.MF(new Uint32Array(C.cv(this.a)))},
gdq(){return B.iK},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){var x=this.a
return!D.cx.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.cx.gai(x)?x[0]:0},
gaS(){var x=this.a
return x.length>1?x[1]:0},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
gaP(d){var x=this.a
return x.length>3?x[3]:0},
gj5(){return A.jZ(this)},
hz(d,e){var x,w=e.gaC(e),v=this.a
if(!D.cx.gai(v)){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[0]=w}w=e.gaS()
x=v.length
if(x>1){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[1]=w}w=e.gaT(e)
if(x>2){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[2]=w}w=e.gaP(e)
if(x>3){w=D.k.H(w)
v.$flags&2&&C.J(v)
v[3]=w}},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.MG.prototype={
dT(d){return new A.MG(this.a,new Uint8Array(C.cv(this.b)))},
gdq(){return B.h9},
geC(){return null},
AX(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fN(x[0],4-(d<<2>>>0))&15:D.i.fN(x[1],4-((d&1)<<2))&15}return x},
Gh(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.aQ(D.k.H(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.J(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.J(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.AX(e)},
m(d,e,f){return this.Gh(e,f)},
ge1(d){return this.AX(0)},
gaC(d){return this.AX(0)},
gaS(){return this.AX(1)},
gaT(d){return this.AX(2)},
gaP(d){return this.AX(3)},
gj5(){return A.jZ(this)},
hz(d,e){this.hA(e.gaC(e),e.gaS(),e.gaT(e),e.gaP(e))},
hA(d,e,f,g){var x=this
x.Gh(0,d)
x.Gh(1,e)
x.Gh(2,f)
x.Gh(3,g)},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1,
gv(d){return this.a}}
A.xG.prototype={
aDn(d,e,f,g){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
dT(d){return new A.xG(new Uint8Array(C.cv(this.a)))},
gdq(){return B.aM},
gv(d){return this.a.length},
geC(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.H(f)
w.$flags&2&&C.J(w)
w[e]=x}},
ge1(d){var x=this.a
return!D.Y.gai(x)?x[0]:0},
gaC(d){var x=this.a
return!D.Y.gai(x)?x[0]:0},
saC(d,e){var x,w=this.a
if(!D.Y.gai(w)){x=D.k.H(e)
w.$flags&2&&C.J(w)
w[0]=x}},
gaS(){var x=this.a
return x.length>1?x[1]:0},
saS(d){var x,w=this.a
if(w.length>1){x=D.k.H(d)
w.$flags&2&&C.J(w)
w[1]=x}},
gaT(d){var x=this.a
return x.length>2?x[2]:0},
saT(d,e){var x,w=this.a
if(w.length>2){x=D.k.H(e)
w.$flags&2&&C.J(w)
w[2]=x}},
gaP(d){var x=this.a
return x.length>3?x[3]:255},
saP(d,e){var x,w=this.a
if(w.length>3){x=D.k.H(e)
w.$flags&2&&C.J(w)
w[3]=x}},
ghJ(){var x=this.a
return(!D.Y.gai(x)?x[0]:0)/255},
ghy(){return this.gaS()/255},
ghF(){return this.gaT(0)/255},
ghO(){return this.gaP(0)/255},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
gae(d){return new A.io(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a4(this,C.I(this).i("D.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
$iec:1}
A.adD.prototype={}
A.Fd.prototype={}
A.nM.prototype={
P(){return"Format."+this.b}}
A.act.prototype={
P(){return"BlendMode."+this.b}}
A.Nr.prototype={
K0(d){var x=$.cqW()
if(!x.aI(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dq(x,x.r,x.e,C.I(x).i("dq<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.B();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dq(q,q.r,q.e,C.I(q).i("dq<1>"));q.B();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.K0(o)+"\n"):r+("\t"+j.K0(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.dq(q,q.r,q.e,C.I(q).i("dq<1>"));o.B();){m=o.d
r+=m+"\n"
if(!q.aI(0,m))q.m(0,m,new A.qe(C.O(v,u),new A.tE(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dq(m,m.r,m.e,C.I(m).i("dq<1>"));m.B();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.K0(k)+"\n"):r+("\t"+j.K0(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jw(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.k0(19789)
a4.k0(42)
a4.ij(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qe(C.O(y.p,y.r),new A.tE(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.I(x),s=new C.dq(x,x.r,x.e,t.i("dq<1>")),r=y.r,q=y.P,p=8;s.B();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aI(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.vT(m))}else n.a.T(0,34665)
if(o.aI(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.vT(m))}else n.a.T(0,40965)
if(o.aI(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.vT(m))}else n.a.T(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d8(n,n.r,n.e,C.I(n).i("d8<2>"));n.B();){m=n.d
l=B.j_[m.gf7(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.dq(o,o.r,o.e,C.I(o).i("dq<1>"));n.B();){m=n.d
if(!o.aI(0,m))o.m(0,m,new A.qe(C.O(v,r),new A.tE(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d8(k,k.r,k.e,C.I(k).i("d8<2>"));m.B();){k=m.d
l=B.j_[k.gf7(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("cg<1>"),o=i-1,t=t.i("cH<2>"),h=0;h<i;++h){g=new C.cg(x,s).dD(0,h)
f=new C.cH(x,t).dD(0,h)
n=f.b.a
if(n.aI(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.tA(k)}if(n.aI(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.tA(k)}if(n.aI(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.tA(k)}m=u.h(0,g)
m.toString
d.ahb(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ij(0)
else{m=u.h(0,new C.cg(x,s).dD(0,h+1))
m.toString
a4.ij(m)}d.ahc(a4,f)
for(m=new C.dq(n,n.r,n.e,C.I(n).i("dq<1>"));m.B();){k=m.d
if(!n.aI(0,k))n.m(0,k,new A.qe(C.O(v,r),new A.tE(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.ahb(a4,e,k+2+12*e.a.a)
d.ahc(a4,e)}}a4.b=a2},
ahb(d,e,f){var x,w,v,u,t,s,r=e.a
d.k0(r.a)
for(r=new C.dq(r,r.r,r.e,C.I(r).i("dq<1>"));r.B();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gf7(w)===B.hQ?B.dt:w.gf7(w)
t=v&&w.gf7(w)===B.hQ?1:w.gv(w)
d.k0(x)
d.k0(u.a)
d.ij(t)
s=B.j_[w.gf7(w).a]*w.gv(w)
if(s<=4){w.jw(0,d)
for(;s<4;){d.ba(0);++s}}else{d.ij(f)
f+=s}}return f},
ahc(d,e){var x,w
for(x=e.a,x=new C.d8(x,x.r,x.e,C.I(x).i("d8<2>"));x.B();){w=x.d
if(B.j_[w.gf7(w).a]*w.gv(w)>4)w.jw(0,d)}},
mx(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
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
l=new A.qe(C.O(s,r),new A.tE(C.O(q,p)))
k=a5.aq()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ad0(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.ag)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.a9()
if(e===v)break}for(u=new C.d8(u,u.r,u.e,C.I(u).i("d8<2>"));u.B();){o=u.d
for(m=J.c4(B.yf.geo(B.yf)),f=o.a,d=o.b.a;m.B();){a0=m.gW(m)
if(f.aI(0,a0)){a5.d=x+o.h(0,a0).H(0)
l=new A.qe(C.O(s,r),new A.tE(C.O(q,p)))
k=a5.aq()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ad0(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.ag)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.yf.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
ad0(d,e){var x,w,v,u,t=d.aq(),s=d.aq(),r=d.a9(),q=new A.az6(t,null)
if(s>13)return q
x=B.NH[s]
w=r*B.j_[s]
v=d.d
if((w>4?d.d=d.a9()+e:v)+w>d.c)return q
u=d.iz(w)
switch(x.a){case 0:break
case 6:q.b=new A.Bs(new Int8Array(C.cv(J.cr7(D.Y.gar(u.fY()),0,r))))
break
case 1:q.b=new A.yk(new Uint8Array(C.cv(u.iz(r).fY())))
break
case 7:q.b=new A.O1(new Uint8Array(C.cv(u.iz(r).fY())))
break
case 2:q.b=new A.GN(r===0?"":u.iA(r-1))
break
case 3:q.b=A.cCu(u,r)
break
case 4:q.b=A.cCp(u,r)
break
case 5:q.b=A.cCq(u,r)
break
case 10:q.b=A.cCs(u,r)
break
case 8:q.b=A.cCt(u,r)
break
case 9:q.b=A.cCr(u,r)
break
case 11:q.b=A.cCv(u,r)
break
case 12:q.b=A.cCo(u,r)
break}d.d=v+4
return q}}
A.az6.prototype={}
A.ah1.prototype={}
A.tE.prototype={
aDz(d){d.a.b4(0,new A.aZN(this))},
gai(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d8(w,w.r,w.e,C.I(w).i("d8<2>"));w.B();){x=w.d
if(!(x.a.a===0&&x.b.gai(0)))return!1}return!0},
aI(d,e){return this.a.aI(0,e)},
h(d,e){var x=this.a
if(!x.aI(0,e))x.m(0,e,new A.qe(C.O(y.p,y.r),new A.tE(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qe.prototype={
b5W(d){d.a.b4(0,new A.aZO(this))
d.b.a.b4(0,new A.aZP(this))},
aI(d,e){return this.a.aI(0,e)},
h(d,e){if(typeof e=="string")e=B.WO.h(0,e)
if(C.l0(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.WO.h(0,e)
if(!C.l0(e))return
if(f instanceof A.kr)this.a.m(0,e,f)
else{x=$.cqW().h(0,e)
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
gfV(d){var x=this.a.h(0,274)
return x==null?null:x.H(0)},
sfV(d,e){this.a.T(0,274)}}
A.n_.prototype={
P(){return"IfdValueType."+this.b}}
A.kr.prototype={
iB(d,e){return 0},
H(d){return this.iB(0,0)},
qX(d){return 0},
qW(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kr&&x.gf7(x)===e.gf7(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
tA(d){}}
A.yk.prototype={
dT(d){return new A.yk(new Uint8Array(C.cv(this.a)))},
gf7(d){return B.FL},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.yk){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e]},
H(d){return this.iB(0,0)},
tA(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
qW(){return this.a},
jw(d,e){e.kW(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.GN.prototype={
dT(d){return new A.GN(this.a)},
gf7(d){return B.cl},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GN){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.u.gu(x)===D.u.gu(w)}else x=!1
return x},
gu(d){return D.u.gu(this.a)},
qW(){return new Uint8Array(C.cv(new C.ch(this.a)))},
jw(d,e){e.kW(new C.ch(this.a))
e.ba(0)},
k(d){return this.a}}
A.GS.prototype={
aDE(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aq()
w&2&&C.J(x)
x[v]=u}},
dT(d){return new A.GS(new Uint16Array(C.cv(this.a)))},
gf7(d){return B.bZ},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GS){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e]},
H(d){return this.iB(0,0)},
tA(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
qW(){return J.jn(D.dy.gar(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.k0(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.vT.prototype={
aDB(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
w&2&&C.J(x)
x[v]=u}},
dT(d){return new A.vT(new Uint32Array(C.cv(this.a)))},
gf7(d){return B.dt},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.vT){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e]},
H(d){return this.iB(0,0)},
tA(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
qW(){return J.jn(D.cx.gar(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ij(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.GO.prototype={
dT(d){return new A.GO(C.h1(this.a,!0,y.i))},
gf7(d){return B.eu},
gv(d){return this.a.length},
iB(d,e){return this.a[e].H(0)},
H(d){return this.iB(0,0)},
qX(d){return this.a[0].qX(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.GO){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jw(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.ag)(x),++v){u=x[v]
e.ij(u.a)
e.ij(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.C(x)}}
A.Bs.prototype={
dT(d){return new A.Bs(new Int8Array(C.cv(this.a)))},
gf7(d){return B.FP},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Bs){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e]},
H(d){return this.iB(0,0)},
tA(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
qW(){return J.jn(D.jc.gar(this.a))},
jw(d,e){e.kW(J.dX(D.jc.gar(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.GR.prototype={
aDD(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aq()
t=$.oF()
t.$flags&2&&C.J(t)
t[0]=u
u=$.pQ()[0]
w&2&&C.J(x)
x[v]=u}},
dT(d){return new A.GR(new Int16Array(C.cv(this.a)))},
gf7(d){return B.FQ},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GR){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e]},
H(d){return this.iB(0,0)},
tA(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
qW(){return J.jn(D.jb.gar(this.a))},
jw(d,e){var x,w=new Int16Array(1),v=J.cyU(D.jb.gar(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.k0(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.GP.prototype={
aDC(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i5()
t.$flags&2&&C.J(t)
t[0]=u
u=$.lG()[0]
w&2&&C.J(x)
x[v]=u}},
dT(d){return new A.GP(new Int32Array(C.cv(this.a)))},
gf7(d){return B.FR},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.GP){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e]},
H(d){return this.iB(0,0)},
tA(d){var x=this.a
x.$flags&2&&C.J(x)
x[0]=d},
qW(){return J.jn(D.df.gar(this.a))},
jw(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aLf()
v.$flags&2&&C.J(v)
v[0]=w
e.ij($.cqM()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.GQ.prototype={
dT(d){return new A.GQ(C.h1(this.a,!0,y.i))},
gf7(d){return B.FM},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.GQ){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iB(d,e){return this.a[e].H(0)},
H(d){return this.iB(0,0)},
qX(d){return this.a[0].qX(0)},
jw(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.ag)(x),++v){u=x[v]
t=$.aLf()
t.$flags&2&&C.J(t)
t[0]=u.a
s=$.cqM()
e.ij(s[0])
t[0]=u.b
e.ij(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.C(x)}}
A.O0.prototype={
aDF(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.a9()
t=$.i5()
t.$flags&2&&C.J(t)
t[0]=u
u=$.Em()[0]
w&2&&C.J(x)
x[v]=u}},
dT(d){return new A.O0(new Float32Array(C.cv(this.a)))},
gf7(d){return B.FN},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.O0){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
qW(){return J.jn(D.hf.gar(this.a))},
qX(d){return this.a[0]},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.biX(w[x])},
k(d){var x=this.a
return x.length===1?C.C(x[0]):C.C(x)}}
A.O_.prototype={
aDA(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.RJ()
w&2&&C.J(x)
x[v]=u}},
dT(d){return new A.O_(new Float64Array(C.cv(this.a)))},
gf7(d){return B.FO},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.O_){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
qX(d){return this.a[0]},
qW(){return J.jn(D.hg.gar(this.a))},
jw(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.biY(w[x])},
k(d){var x=this.a
return x.length===1?C.C(x[0]):C.C(x)}}
A.O1.prototype={
dT(d){return new A.O1(new Uint8Array(C.cv(this.a)))},
gf7(d){return B.hQ},
gv(d){return this.a.length},
qW(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.O1){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jw(d,e){e.kW(this.a)},
k(d){return"<data>"}}
A.ma.prototype={
P(){return"BmpCompression."+this.b}}
A.aNF.prototype={}
A.ES.prototype={
a5h(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.uy||x===B.uz}else x=!0
if(x){x=q.as=d.a9()
w=A.clI(x)
q.CW=w
v=D.i.fN(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.a9()
u=A.clI(w)
q.cy=u
t=D.i.fN(w,u)
q.db=x?255/t:0
w=q.ax=d.a9()
u=A.clI(w)
q.dx=u
s=D.i.fN(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.uz){o=q.ay=d.a9()
x=A.clI(o)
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
if(q.f<=8)q.bgA(d)},
gI2(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbP(d){return Math.abs(this.c)},
bgA(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ef(1,s.f)
s.ch=new A.tY(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.B(d.a,d.d++)
v=J.B(d.a,d.d++)
u=J.B(d.a,d.d++)
t=J.B(d.a,d.d++)
s.ch.Ks(x,u,v,w,t)}},
b88(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cq()
for(v=7;v>=0;--v)e.$4(D.i.mE(w,v)&1,0,0,0)
return}else if(x===2){w=d.cq()
for(v=6;v>=0;v-=2)e.$4(D.i.mE(w,v)&2,0,0,0)}else if(x===4){w=d.cq()
e.$4(D.i.Z(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cq(),0,0,0)
return}}x=o.r
if(x===B.uy&&o.f===32){u=d.a9()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.H(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.H(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.H(t*x)
if(o.gI2())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.H(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.BN){q=d.cq()
r=d.cq()
s=d.cq()
p=d.cq()
return e.$4(s,r,q,o.gI2()?255:p)}else if(t===24){q=d.cq()
r=d.cq()
return e.$4(d.cq(),r,q,255)}else if(t===16){u=d.aq()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.H(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.H(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.H(t*x)
if(o.gI2())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fN((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.H(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cr("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gbZ(d){return this.b}}
A.US.prototype={
k5(d){var x,w=null
if(!A.crz(A.dc(d,!1,w,0)))return w
x=A.dc(d,!1,w,0)
this.a=x
return this.b=A.cSo(x,w)},
jk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nP(f,f,f,f,0,B.c2,0,0)
x=g.a
x===$&&C.a()
w=e.a.b
w===$&&C.a()
x.d=w
v=e.f
w=e.b
u=D.i.b7(w*v+31,32)*4
x=g.c
if(x)t=4
else if(v===1||v===4||v===8)t=1
else{s=v===32?4:3
t=s}if(x)r=B.aM
else if(v===1)r=B.fA
else{if(v===2)s=B.h8
else if(v===4)s=B.h9
else s=B.aM
r=s}q=x?f:e.ch
p=A.ic(f,f,r,0,B.c2,e.gbP(e),f,0,t,q,B.aM,w,!1)
for(o=p.gbP(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.ip(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dS(0,m,f)
if(h==null)h=new A.fa()
for(;n.a<i;)e.b88(k,new A.aNE(n,g,i,e,h))}return p},
l6(d,e,f){if(this.k5(e)==null)return null
return this.jk(0)},
fu(d,e){return this.l6(0,e,null)}}
A.aRs.prototype={}
A.aR1.prototype={}
A.aR5.prototype={}
A.ah9.prototype={}
A.ajI.prototype={
ID(){return this.w},
pU(d,e,f,g,h){throw C.t(A.cr("B44 compression not yet supported."))},
DZ(d,e,f){return this.pU(d,e,f,null,null)},
k(d){return C.C(this.r)+" "+this.x}}
A.Nw.prototype={
P(){return"ExrChannelType."+this.b}}
A.FV.prototype={
P(){return"ExrChannelName."+this.b}}
A.aha.prototype={
gb8_(){var x=this.c
x===$&&C.a()
return x},
aDr(d){var x=this,w=d.Jb()
x.a=w
if(w.length===0)return
x.c=B.b43[d.a9()]
d.cq()
d.d+=3
x.f=d.a9()
x.r=d.a9()
w=x.a
if(w==="R"){x.w=!0
x.b=B.afo}else if(w==="G"){x.w=!0
x.b=B.afp}else if(w==="B"){x.w=!0
x.b=B.afq}else if(w==="A"){x.w=!0
x.b=B.afr}else{x.w=!1
x.b=B.afs}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cr("EXR Invalid pixel type: "+x.gb8_().k(0)))}}}
A.tr.prototype={
P(){return"ExrCompressorType."+this.b}}
A.aUE.prototype={
pU(d,e,f,g,h){throw C.t(A.cr("Unsupported compression type"))},
DZ(d,e,f){return this.pU(d,e,f,null,null)}}
A.b_O.prototype={}
A.ahb.prototype={}
A.ahc.prototype={
a5j(d){var x,w,v,u,t=this,s=A.dc(d,!1,null,0)
if(s.a9()!==20000630)throw C.t(A.cr("File is not an OpenEXR image file."))
x=t.d=s.cq()
if(x!==2)throw C.t(A.cr("Cannot read version "+x+" image files."))
x=t.e=s.pR()
if((x&4294967289)>>>0!==0)throw C.t(A.cr("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cCP(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cCP(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cr("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.ag)(x),++u)x[u].bgz(s)
t.aYr(s)},
aYr(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.ag)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.aYB(u,d)
else t.aYz(u,d)}},
aYB(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.a()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.cD(b5,b2,0)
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
if(x)if(u.a9()!==s)throw C.t(A.cr("Invalid Image Data"))
k=u.a9()
j=u.a9()
u.a9()
u.a9()
i=u.ip(u.a9())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.pU(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mm(h,0,f,0,!1)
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
a8=$.i9
a9=(a8!=null?a8:A.j8())[h]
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
if(b0==null)b0=new A.fa()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eK(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
aYz(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cD(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.a9()!==3.141592653589793)throw C.t(A.cr("Invalid Image Data"))
n=t.a9()
m=$.i5()
m.$flags&2&&C.J(m)
m[0]=n
n=$.lG()
m[0]=t.a9()
l=t.ip(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.DZ(l,0,p)
m=n.length
k=new A.mm(n,0,Math.min(m,m),0,!1)}else k=l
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
m=$.i9
a1=(m!=null?m:A.j8())[n]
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
if(a2==null)a2=new A.fa()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eK(a0,p,a1,0,0)}}}++h;++p}}},
gbZ(d){return this.a},
gbP(d){return this.b}}
A.WM.prototype={
aDs(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hK;!0;){t=a6.Jb()
if(t.length===0)break
a6.Jb()
s=a6.a9()
r=a6.ip(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ah9(s))
switch(t){case"channels":for(;!0;){q=new A.aha()
q.aDr(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.wb)u=B.hK
else u=p===B.wc?B.iJ:B.iK}else{o=q.c
o===$&&C.a()
if(o===B.wb){o=a1.w
n=a1.x
a3.m(0,p,new A.O5(new Uint16Array(o*n),o,n,1))}else if(o===B.wc){o=a1.w
n=a1.x
a3.m(0,p,new A.O6(new Float32Array(o*n),o,n,1))}else if(o===B.Ei){o=a1.w
n=a1.x
a3.m(0,p,new A.Oa(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.a9()
n=$.i5()
n.$flags&2&&C.J(n)
n[0]=o
o=$.Em()
p[0]=o[0]
p=a1.at
n[0]=r.a9()
m=o[0]
p.$flags&2&&C.J(p)
p[1]=m
m=a1.at
n[0]=r.a9()
p=o[0]
m.$flags&2&&C.J(m)
m[2]=p
p=a1.at
n[0]=r.a9()
m=o[0]
p.$flags&2&&C.J(p)
p[3]=m
m=a1.at
n[0]=r.a9()
p=o[0]
m.$flags&2&&C.J(m)
m[4]=p
p=a1.at
n[0]=r.a9()
m=o[0]
p.$flags&2&&C.J(p)
p[5]=m
m=a1.at
n[0]=r.a9()
p=o[0]
m.$flags&2&&C.J(m)
m[6]=p
p=a1.at
n[0]=r.a9()
o=o[0]
p.$flags&2&&C.J(p)
p[7]=o
break
case"compression":a1.ax=B.b7m[J.B(r.a,r.d++)]
break
case"dataWindow":p=r.a9()
o=$.i5()
o.$flags&2&&C.J(o)
o[0]=p
p=$.lG()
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
o=$.i5()
o.$flags&2&&C.J(o)
o[0]=p
$.lG()
o[0]=r.a9()
o[0]=r.a9()
o[0]=r.a9()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.a9()
o=$.i5()
o.$flags&2&&C.J(o)
o[0]=p
$.Em()
break
case"screenWindowCenter":p=r.a9()
o=$.i5()
o.$flags&2&&C.J(o)
o[0]=p
$.Em()
o[0]=r.a9()
break
case"screenWindowWidth":p=r.a9()
o=$.i5()
o.$flags&2&&C.J(o)
o[0]=p
$.Em()
break
case"tiles":a1.dx=r.a9()
a1.dy=r.a9()
k=J.B(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Z(k,4)&15
break
case"type":j=r.Jb()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cr("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.ic(a2,a2,u,0,B.c2,a1.x,a2,0,a1.d,a2,B.aM,x,!1)
for(x=new C.dq(a3,a3.r,a3.e,a3.$ti.i("dq<1>"));x.B();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aw1(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aGI(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aGJ(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a6s(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a6s(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aGF()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cBj(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.rf(v*w,new A.aUG(x,a1),!0,y.bk)}else{x=a1.x
w=a1.ch=new Uint32Array(x+1)
for(p=v.length,o=a1.r,n=a1.w,i=0;i<p;++i){h=v[i]
m=h.d
m===$&&C.a()
l=h.f
l===$&&C.a()
g=D.i.fL(m*n,l)
for(m=h.r,f=0;f<x;++f){o===$&&C.a()
l=o[1]
m===$&&C.a()
if(D.i.ah(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cBj(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.ID()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fL(a1.x+x,x)
a1.ay=C.c([new Uint32Array(x-1)],y.w)}},
aGI(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.LP(w):u.Lg(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.LP(v):u.Lg(v))+1
break
default:throw C.t(A.cr("Unknown LevelMode format."))}return x},
aGJ(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.LP(w):u.Lg(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.LP(v):u.Lg(v))+1
break
default:throw C.t(A.cr("Unknown LevelMode format."))}return x},
LP(d){var x
for(x=0;d>1;){++x
d=D.i.Z(d,1)}return x},
Lg(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Z(d,1)}return x+w},
aGF(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a6s(d,e,f,g,h){var x,w,v,u,t,s,r=J.kc(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ef(1,v)
t=D.i.fL(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fL(s+g-1,g)}return r}}
A.ajJ.prototype={
bgz(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a1J()
v.$flags&2&&C.J(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a1J()
v.$flags&2&&C.J(v)
v[x]=u}}}}
A.b_P.prototype={
aDI(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kc(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aDf()
u.y=s
w=u.w
w.toString
v=D.i.b7(w*u.x,2)
u.z=new Uint16Array(v)},
ID(){return this.x},
pU(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
n=D.i.fL(a5,v)
m=D.i.fL(x,v)
v=n*v<a5?0:1
v=m-n+v
o.c=v
u=p.r
u===$&&C.a()
n=D.i.fL(a6,u)
m=D.i.fL(w,u)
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
if(j>=8192)throw C.t(A.cr("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iz(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.B(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.aZx(i,d)
A.cVE(a4,a4.a9(),a3.z,r)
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
A.cVI(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aFd(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qs(!1,v*a3.x+73728)}v.a=0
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
v.k0(u[l])}}v=a3.r
return J.dX(D.Y.gar(v.c),0,v.a)},
DZ(d,e,f){return this.pU(d,e,f,null,null)},
aFd(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.J(e)
e[w]=v}},
aZx(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.J(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.J(e)
e[u]=0}return w-1}}
A.aDf.prototype={}
A.b_Q.prototype={
ID(){return this.x},
pU(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iv.yS(a0.fY()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qs(!1,f.x*d)}d.a=0
x=C.c([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dX(D.cx.gar(w),0,null)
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
m=D.i.fL(a1,s)
l=D.i.fL(u,s)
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
return J.dX(D.Y.gar(d.c),0,d.a)},
DZ(d,e,f){return this.pU(d,e,f,null,null)}}
A.b_R.prototype={
ID(){return 1},
pU(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qs(!1,(h-d.d)*2)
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
v=J.B(u,v)
u=$.oG()
u.$flags&2&&C.J(u)
u[0]=v
t=$.pR()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.ba(J.B(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.ba(J.B(d.a,d.d++))}q=J.dX(D.Y.gar(g.c),0,g.a)
p=q.length
for(h=q.$flags|0,o=1;o<p;++o){v=q[o-1]
u=q[o]
h&2&&C.J(q)
q[o]=v+u-128}h=i.r
if(h==null||h.length!==p)h=i.r=new Uint8Array(p)
v=D.i.b7(p+1,2)
for(n=0,m=0;!0;v=j,n=k){if(m<p){l=m+1
k=n+1
u=q[n]
h.$flags&2&&C.J(h)
h[m]=u}else break
if(l<p){m=l+1
j=v+1
h[l]=q[v]}else break}return h},
DZ(d,e,f){return this.pU(d,e,f,null,null)},
k(d){return C.C(this.w)}}
A.ajK.prototype={
ID(){return this.x},
pU(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iv.yS(d.fY())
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
u=D.i.b7(t+1,2)
for(q=0,p=0;!0;u=m,q=n){if(p<t){o=p+1
n=q+1
r=k[q]
v.$flags&2&&C.J(v)
v[p]=r}else break
if(o<t){p=o+1
m=u+1
v[o]=k[u]}else break}return v},
DZ(d,e,f){return this.pU(d,e,f,null,null)},
k(d){return C.C(this.w)}}
A.aUF.prototype={
k5(d){var x=new A.ahc(C.c([],y.m))
x.a5j(d)
return this.a=x},
jk(d){var x=this.a
if(x==null)return null
return x.c[d].b},
l6(d,e,f){this.a=A.cVG(e)
return this.jk(0)}}
A.Xy.prototype={
ba3(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.lV(t)
r=w.lT(t)
q=w.lS(t)
p=w.n5(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a3d(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.tY(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.lV(u)
s=x.lT(u)
r=x.lS(u)
v.Ks(u,t,s,r,u===q.c?0:255)}return v}}
A.Xz.prototype={
aDv(d){var x,w,v,u,t,s,r=this
r.a=d.aq()
r.b=d.aq()
r.c=d.aq()
r.d=d.aq()
x=d.cq()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cC0(D.i.ef(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.B(d.a,d.d++)
t=J.B(d.a,d.d++)
s=J.B(d.a,d.d++)
v.d.nY(w,u,t,s)}}r.x=d.d-d.b}}
A.ajL.prototype={}
A.aim.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.aXZ.prototype={
k5(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dc(d,!1,null,0)
n.a=new A.aim(C.c([],y.b))
if(!n.a9h())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.B(s,t)
switch(x){case 44:w=n.aeK()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Xy(t,s,r,new A.tY(new Uint8Array(C.cv(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.B(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iA(J.B(u.a,u.d++))==="NETSCAPE2.0"){q=J.B(u.a,u.d++)
p=J.B(u.a,u.d++)
if(q===3&&p===1)n.r=u.aq()}else n.Nk()}else if(J.u(v,249)){u=n.f
u.toString
n.aYn(u)}else n.Nk()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
aYn(d){var x,w,v,u=this
d.cq()
x=d.cq()
u.e=d.aq()
u.d=d.cq()
d.cq()
u.c=D.i.Z(x,2)&7
u.b=x&1
w=d.KL(1,0)
if(J.B(w.a,w.d)===44){++d.d
v=u.aeK()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.cWy(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jk(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aIV(v)},
l6(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.k5(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jk(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jk(u)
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
if(t){v.m9(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.ic(a6,a6,B.aM,0,B.c2,r,a6,0,1,l.a3d(),B.aM,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.Y.gai(t)?t[0]:0
r=l.d
j=r.lV(t)
i=r.lT(t)
h=r.lS(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mf(0,new A.xG(t))}else if(t!==3){t=a9.a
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
t=t==null?a6:t.geC()
t.toString
f=C.O(x,x)
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.ba3(t.lV(e),t.lT(e),t.lS(e),t.n5(e)))
t=k.a
d=t==null?a6:J.jn(t.gar(t))
if(d==null){t=k.a
t=t==null?a6:t.gar(t)
if(t==null)t=D.Y.gar(new Uint8Array(0))
d=J.jn(t)}t=w.a
a0=t==null?a6:J.jn(t.gar(t))
if(a0==null){t=w.a
t=t==null?a6:t.gar(t)
if(t==null)t=D.Y.gar(new Uint8Array(0))
a0=J.jn(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.J(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gae(t);t.B();){a4=t.gW(t)
if(a4.gaP(a4)!==0){r=a4.gi0(a4)
q=a9.a
q===$&&C.a()
p=a4.gik(a4)
o=a9.b
o===$&&C.a()
k.tC(r+q,p+o,a4)}}v.m9(k)
w=k}return v},
aeK(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.ajL()
x.aDv(w);++this.f.d
this.Nk()
return x},
aIV(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cq()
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
x.$flags&2&&C.J(x)
x[0]=0
x=n.z
x.toString
D.cx.j3(x,0,4096,4098)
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
s=A.ic(m,m,B.aM,0,B.c2,w,m,0,1,t.a3d(),B.aM,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.ak5[q];o<w;o+=B.aZO[q],++p){if(!n.a9i(r))return s
n.agh(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.a9i(r))return s
n.agh(s,o,t,r)}return s},
agh(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eK(x,e,w,0,0)}},
a9h(){var x,w,v,u,t,s=this,r=s.f.iA(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.aq()
x=s.a
x.toString
x.b=s.f.aq()
w=s.f.cq()
x=s.a
x.toString
x.c=new A.xG(new Uint8Array(C.cv(C.c([s.f.cq()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cC0(D.i.ef(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.B(x.a,x.d++)
x=s.f
t=J.B(x.a,x.d++)
x=s.f
w=J.B(x.a,x.d++)
s.a.e.d.nY(v,u,t,w)}}s.a.toString
return!0},
a9i(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aJ7(d))return!1
if(x.as===0)x.Nk()
return!0},
Nk(){var x,w,v,u=this.f
if(u.d>=u.c)return!0
x=u.cq()
while(!0){if(x!==0){u=this.f
u=u.d<u.c}else u=!1
if(!u)break
u=this.f
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.B(v,w)}return!0},
aJ7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aJ6()
if(s==null)return!1
v=l.dx
if(s===v)return!1
t=l.dy
if(s===t){for(t=l.z,r=0;r<=4095;++r){t.toString
t.$flags&2&&C.J(t)
t[r]=4098}l.db=v+1
v=l.Q+1
l.cy=v
l.cx=D.i.ex(1,v)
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
t=l.VC(v,s,t)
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
v=l.VC(t,v,n)
o.$flags&2&&C.J(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.VC(t,p,n)
o.$flags&2&&C.J(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aJ6(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aFy()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.ex(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b2w[w]
t.at=D.i.fN(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
VC(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aFy(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cq()
s&2&&C.J(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.Y.hq(u,1,1+t,v.f.iz(t).fY())
u=v.w
x=u[1]
u.$flags&2&&C.J(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.J(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.NW.prototype={
P(){return"IcoType."+this.b}}
A.aZK.prototype={
gbZ(){return 0},
gbP(){return 0}}
A.ajj.prototype={}
A.aZJ.prototype={
gbP(d){return D.i.b7(A.ES.prototype.gbP.call(this,0),2)},
gI2(){return!(this.d===40&&this.f===32)&&A.ES.prototype.gI2.call(this)}}
A.aji.prototype={
k5(d){var x=A.dc(d,!1,null,0)
this.a=x
return this.b=A.cCj(x)},
l6(d,e,f){var x,w,v,u=this
if(u.k5(e)==null)return null
x=u.b.e.length
if(x===1)return u.jk(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jk(v)
if(f==null)continue
if(w==null){f.w=B.c2
w=f}else w.m9(f)}return w},
jk(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.crg(x,a7,a7+v)
t=new A.a_u(A.ctc())
y.D.a(u)
if(t.D6(u))return t.fu(0,u)
s=A.qs(!1,14)
s.k0(19778)
s.ij(v)
s.ij(0)
s.ij(0)
a7=A.dc(u,!1,a6,0)
x=A.czz(A.dc(J.dX(D.Y.gar(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.a9()
q=a7.a9()
p=$.i5()
p.$flags&2&&C.J(p)
p[0]=q
q=$.lG()
o=q[0]
p[0]=a7.a9()
q=q[0]
n=a7.aq()
m=a7.aq()
l=B.QF[a7.a9()]
a7.a9()
p[0]=a7.a9()
p[0]=a7.a9()
p=a7.a9()
a7.a9()
k=new A.aZJ(x,o,q,r,n,m,l,p,v)
k.a5h(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ef(1,m):40+4*p
x.b=j
s.a-=4
s.ij(j)
i=A.dc(u,!1,a6,0)
h=new A.aRs(!0)
h.a=i
h.b=k
g=h.jk(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b7(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b7(A.ES.prototype.gbP.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.ip(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dS(0,a0,a6)
if(a2==null)a2=new A.fa()
for(a3=0;a3<o;){a4=J.B(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.ex(1,a5))>>>0!==0)a2.saP(0,0)
a2.B();++a3;--a5}}}return g}}
A.adI.prototype={}
A.Gy.prototype={}
A.Gz.prototype={}
A.XP.prototype={}
A.b0c.prototype={}
A.BP.prototype={}
A.b0e.prototype={
apA(d){var x,w,v,u,t,s=this,r=A.dc(d,!0,null,0)
s.a=r
x=r.KL(2,0)
if(J.B(x.a,x.d)!==255||J.B(x.a,x.d+1)!==216)return!1
if(s.tV()!==216)return!1
w=s.tV()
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
break}w=s.tV()}return v&&u},
bgw(d){var x,w,v,u,t,s,r,q=this
q.a=A.dc(d,!0,null,0)
if(q.tV()!==216)return null
x=new A.b0i()
w=q.tV()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.aq()
if(s<2)C.aL(A.cr("Invalid Block"))
t=q.a
d=t.ip(s-2)
t.d=t.d+(d.c-d.d)
q.ad1(w,d)
v=!0
break
case 218:q.aeJ()
u=!0
break
default:q.aeJ()
break}w=q.tV()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.au(q.x)
return v&&u?x:t},
mx(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.dc(e,!0,null,0)
p.aYg()
if(p.x.length!==1)throw C.t(A.cr("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aFE(u,t)
v=v===1&&s===2?1:0
x.push(new A.adI(u,v,r===1&&q===2?1:0))}},
aYg(){var x,w,v,u,t,s=this
if(s.tV()!==216)throw C.t(A.cr("Start Of Image marker not found."))
x=s.tV()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.aq()
if(v<2)C.aL(A.cr("Invalid Block"))
w=s.a
u=w.ip(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.aYh(x,u)
break
case 219:s.aYl(u)
break
case 192:case 193:case 194:s.ad1(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cr("Unhandled frame type "+D.i.jc(x,16)))
case 196:s.aYk(u)
break
case 221:s.e=u.aq()
break
case 218:s.aYy(u)
break
case 255:w=s.a
if(J.B(w.a,w.d)!==255)--s.a.d
break
default:w=s.a
t=!1
if(J.B(w.a,w.d+-3)===255){w=s.a
if(J.B(w.a,w.d+-2)>=192){w=s.a
w=J.B(w.a,w.d+-2)<=254}else w=t}else w=t
if(w){s.a.d-=3
break}if(x!==0)throw C.t(A.cr("Unknown JPEG marker "+D.i.jc(x,16)))
break}x=s.tV()}},
aeJ(){var x,w=this.a
w===$&&C.a()
x=w.aq()
if(x<2)throw C.t(A.cr("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
tV(){var x,w=this,v=w.a
v===$&&C.a()
if(v.d>=v.c)return 0
do{do{x=w.a.cq()
if(x!==255){v=w.a
v=v.d<v.c}else v=!1}while(v)
v=w.a
if(v.d>=v.c)return x
do{x=w.a.cq()
if(x===255){v=w.a
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.a
v=v.d<v.c}else v=!1}while(v)
return x},
aYm(d){if(d.a9()!==1165519206)return
if(d.aq()!==0)return
this.r.mx(0,d)},
aYh(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.B(x.a,x.d)===74){x=s
if(J.B(x.a,x.d+1)===70){x=s
if(J.B(x.a,x.d+2)===73){x=s
if(J.B(x.a,x.d+3)===70){x=s
x=J.B(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b0j()
w=s
J.B(w.a,w.d+5)
w=s
J.B(w.a,w.d+6)
w=s
J.B(w.a,w.d+7)
w=s
J.B(w.a,w.d+8)
w=s
J.B(w.a,w.d+9)
w=s
J.B(w.a,w.d+10)
w=s
J.B(w.a,w.d+11)
w=s
w=J.B(w.a,w.d+12)
x.f=w
v=s
v=J.B(v.a,v.d+13)
x.r=v
t.b=x
s.KL(14+3*w*v,14)}}else if(d===225)t.aYm(s)
else if(d===238){x=s
w=!1
if(J.B(x.a,x.d)===65){x=s
if(J.B(x.a,x.d+1)===100){x=s
if(J.B(x.a,x.d+2)===111){x=s
if(J.B(x.a,x.d+3)===98){x=s
if(J.B(x.a,x.d+4)===101){x=s
x=J.B(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b0c()
x=s
J.B(x.a,x.d+6)
t.c.toString
x=s
J.B(x.a,x.d+7)
x=s
J.B(x.a,x.d+8)
t.c.toString
x=s
J.B(x.a,x.d+9)
x=s
J.B(x.a,x.d+10)
x=t.c
x.toString
w=s
x.d=J.B(w.a,w.d+11)}}else if(d===254)try{s.bgD()}catch(u){C.bO(u)}},
aYl(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.B(u,v)
s=D.i.Z(t,4)
t&=15
if(t>=4)throw C.t(A.cr("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.aq():J.B(d.a,d.d++)
p=B.rl[r]
v.$flags&2&&C.J(v)
v[p]=q}}if(u)throw C.t(A.cr("Bad length for DQT block"))},
ad1(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cr("Duplicate JPG frame data found."))
x=q.d=new A.ajU(C.O(y.p,y.c),C.c([],y.t))
x.b=d===194
x.c=e.cq()
x=q.d
x.toString
x.d=e.aq()
x=q.d
x.toString
x.e=e.aq()
w=e.cq()
for(x=q.w,v=0;v<w;++v){u=J.B(e.a,e.d++)
t=J.B(e.a,e.d++)
s=D.i.Z(t,4)
r=J.B(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.BP(s&15,t&15,x,r))}q.d.mY()
q.x.push(q.d)},
aYk(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.B(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.B(d.a,d.d++)
q+=r[p]}o=d.ip(q)
d.d=d.d+(o.c-o.d)
n=o.fY()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aFL(r,n)}},
aYy(d){var x,w,v,u,t,s,r,q=this,p=d.cq()
if(p<1||p>4)throw C.t(A.cr("Invalid SOS block"))
x=C.rf(p,new A.b0g(q,d),!0,y.c)
w=d.cq()
v=d.cq()
u=d.cq()
t=D.i.Z(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.ajV(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.mQ(0)},
aFL(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.c([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Sd(C.c([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.XP(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.c([],x)
p=new A.Sd(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.Gz(s)}++v}++u
if(u<m){s=C.c([],x)
p=new A.Sd(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.Gz(s)
w=p}}return n[0].a},
aFE(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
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
A.deI(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.J(f)
f[i+n]=k}}}}return t}}
A.Sd.prototype={}
A.ajU.prototype={
mY(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.I(x).i("dq<1>"),v=new C.dq(x,x.r,x.e,w);v.B();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hG(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hG(v/8/g.r)
for(w=new C.dq(x,x.r,x.e,w),v=y.k,t=y.q;w.B();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.hG(D.k.hG(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.hG(D.k.hG(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.kc(l,t)
for(j=0;j<l;++j){i=J.kc(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b0i.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.b0j.prototype={}
A.ajV.prototype={
mQ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaIP():h.gaIR()
else x=h.at===0?h.gaIG():h.gaII()
else x=h.gaIM()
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
p=D.i.fL(t,v)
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aIW(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.B(w.a,w.d)
i=J.B(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
yl(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.mE(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cq()
w.ay=x
if(x===255)if(v.cq()!==0)return null
w.ch=7
return D.i.Z(w.ay,7)&1},
FG(d){var x,w=new A.Gz(d)
for(;x=this.yl(),x!=null;){if(w instanceof A.Gz)w=w.a[x]
if(w instanceof A.XP)return w.a}return null},
Xa(d){var x,w
for(x=0;d>0;){w=this.yl()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
G7(d){var x
if(d==null)return 0
if(d===1)return this.yl()===1?1:-1
x=this.Xa(d)
if(x==null)return 0
if(x>=D.i.ex(1,d-1))return x
return x+D.i.ef(-1,d)+1},
aIN(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.FG(q)
w=x===0?0:r.G7(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.J(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.FG(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.G7(t)
e[B.rl[v]]=t;++v}},
aIQ(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.FG(v)
w=x===0?0:D.i.ef(this.G7(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.J(e)
e[0]=v},
aIS(d,e){var x=e[0],w=this.yl()
w.toString
w=D.i.ef(w,this.ax)
e.$flags&2&&C.J(e)
e[0]=(x|w)>>>0},
aIH(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.FG(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Xa(s)
o.toString
p.CW=o+D.i.ef(1,s)-1
break}x+=16
continue}x+=s
r=B.rl[x]
u=p.G7(t)
q=D.i.ef(1,o)
v&2&&C.J(e)
e[r]=u*q;++x}},
aIJ(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.rl[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.FG(t)
if(s==null)throw C.t(A.cr("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Xa(v)
t.toString
p.CW=t+D.i.ef(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cr("invalid ACn encoding"))
p.cy=p.G7(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.yl()
t.toString
t=D.i.ef(t,x)
w&2&&C.J(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.yl()
q.toString
q=D.i.ef(q,x)
w&2&&C.J(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ef(t,x)
w&2&&C.J(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.yl()
q.toString
q=D.i.ef(q,x)
w&2&&C.J(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aIW(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fL(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.OB.prototype={
k5(d){A.dc(d,!0,null,0)
return A.b0f().bgw(d)},
l6(d,e,f){var x=A.b0f()
x.mx(0,e)
if(x.x.length!==1)throw C.t(A.cr("only single frame JPEGs supported"))
return A.dcG(x)},
fu(d,e){return this.l6(0,e,null)}}
A.Pu.prototype={
P(){return"PngDisposeMode."+this.b}}
A.a_t.prototype={
P(){return"PngBlendMode."+this.b}}
A.a_v.prototype={}
A.ajM.prototype={}
A.Cq.prototype={
P(){return"PngFilterType."+this.b}}
A.b9q.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.b_S.prototype={}
A.a_u.prototype={
D6(d){var x,w=A.dc(d,!0,null,0).iz(8)
for(x=0;x<8;++x)if(J.B(w.a,w.d+x)!==B.QV[x])return!1
return!0},
k5(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dc(b4,!0,b2,0)
b1.d=b3
x=b3.iz(8)
for(w=0;w<8;++w)if(J.B(x.a,x.d+w)!==B.QV[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.a9()
n=b1.d.iA(4)
switch(n){case"tEXt":q=b1.d
m=q.ip(o)
q.d=q.d+(m.c-m.d)
l=m.fY()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.ek.fu(0,new Uint8Array(l.subarray(0,C.uI(0,w,k)))),D.ek.fu(0,new Uint8Array(l.subarray(q,C.uI(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.ip(o)
q.d=q.d+(m.c-m.d)
j=A.cD(m,b2,0)
j.a9()
j.a9()
J.B(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.ip(o)
q.d=q.d+(m.c-m.d)
i=A.cD(m,b2,0)
h=i.fY()
b3.a=i.a9()
b3.b=i.a9()
b3.c=J.B(i.a,i.d++)
b3.d=J.B(i.a,i.d++)
J.B(i.a,i.d++)
b3.f=J.B(i.a,i.d++)
b3.r=J.B(i.a,i.d++)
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
break}if(b1.d.a9()!==A.xl(h,A.xl(new C.ch(n),0)))throw C.t(A.cr("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.ip(o)
q.d=q.d+(m.c-m.d)
b3.w=m.fY()
if(b1.d.a9()!==A.xl(s.a(b3.w),A.xl(new C.ch(n),0)))throw C.t(A.cr("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.ip(o)
q.d=q.d+(m.c-m.d)
b3.x=m.fY()
g=b1.d.a9()
q=b3.x
q.toString
if(g!==A.xl(q,A.xl(new C.ch(n),0)))throw C.t(A.cr("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cr("Invalid gAMA chunk"))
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
a3=J.B(q.a,q.d++)
q=b1.d
a4=J.B(q.a,q.d++)
q=B.aBH[a3]
a5=B.b6w[a4]
v.push(new A.ajM(C.c([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.a9()
D.h.gaK(v).y.push(p)
q=b1.d
q.d=(q.d+=o-4)+4
break
case"bKGD":q=b3.d
if(q===3){q=b1.d
a6=J.B(q.a,q.d++);--o
a7=a6*3
q=b3.w
a8=q[a7]
a9=q[a7+1]
b0=q[a7+2]
q=b3.x
if(q!=null){q=D.Y.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.Fd(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.adD(q)}}else if(q===0||q===4){b1.d.aq()
o-=2}else if(q===2||q===6){q=b1.d
q.aq()
q.aq()
q.aq()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Jb()
q=b1.d
J.B(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.ip(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.fY()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jk(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.c([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.a9()
r=a9.d.iA(4)
b6=a9.d
q=b6.ip(s)
b6.d=b6.d+(q.c-q.d)
p=q.fY()
u+=p.length
w.push(p)
if(a9.d.a9()!==A.xl(p,A.xl(new C.ch(r),0)))throw C.t(A.cr("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.ag)(w),++n){p=w[n]
J.cz7(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cr("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.c([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.a9()
b6=a9.d
b6.iA(4)
b6.d+=4
b6=a9.d
q=b6.ip(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.fY()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.ag)(w),++n){p=w[n]
J.cz7(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iv.yS(b1)}catch(k){return b0}j=A.dc(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.tY(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.Ks(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.ex(1,b5)
b6=new Uint8Array(h*4)
i=new A.tY(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.Ks(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.fA
else if(b5===2)a5=B.h8
else{if(b5===4)b6=B.h9
else b6=b5===16?B.d4:B.aM
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.ic(b0,b0,a5,0,B.c2,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aM,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.yj(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.yj(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.yj(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.yj(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.yj(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.yj(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.yj(j,a6,0,1,1,2,b3,b4>>>1)}else a9.aXw(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.XR(b2.Q,B.ww,b5)
b2=b2.ax
if(b2.a!==0)a6.b4h(b2)
return a6},
l6(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.k5(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jk(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jk(s)
if(r==null)continue
if(t==null||u==null){t=r.ZC(r.gnQ())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a2f}else o=!1
if(o){q=a0.f
r.y=D.k.H((q===0||a0.r===0?0:q/a0.r)*1000)
t.m9(r)
u=r
continue}i=t.x
u=A.Bu((i===$?t.x=C.c([],v):i)[q],!1,!1)
h=p.w
if(h===B.a2h){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Fd(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dci(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a2i&&s>1){i=t.x
if(i===$)i=t.x=C.c([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cwu(u,i[s-2],B.ux,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.H((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a2g?B.ux:B.uw
u=A.cwu(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.m9(u)}return t},
fu(d,e){return this.l6(0,e,null)},
yj(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Z(w+7,3)
u=D.i.Z(w*a6+7,3)
t=C.c([null,null],y.e)
s=C.c([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.Qb[J.B(a0.a,a0.d++)]
m=a0.ip(u)
a0.d=a0.d+(m.c-m.d)
d=m.fY()
t[o]=d
o=1-o
f.afI(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mm(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ad2(k,s)
l=a1.a
l=l==null?null:l.dS(j,q,null)
f.XB(l==null?new A.fa():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.XB(a1.jJ(j+g,l),s)}}},
aXw(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Z(v*w+7,3)
s=D.i.Z(w+7,3)
r=C.cc(t,0,!1,y.p)
q=C.c([r,r],y.S)
p=C.c([0,0,0,0],y.t)
f=a0.a
o=f.gae(f)
o.B()
for(n=0,m=0;n<u;++n,m=j){l=B.Qb[J.B(d.a,d.d++)]
k=d.ip(t)
d.d=d.d+(k.c-k.d)
f=k.fY()
q[m]=f
j=1-m
g.afI(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mm(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ad2(i,p)
g.XB(o.gW(o),p)
o.B()}}},
afI(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
switch(d.a){case 0:break
case 1:for(x=e;x<l;++x)f[x]=f[x]+f[x-e]&255
break
case 2:for(w=g!=null,x=0;x<l;++x){v=w?g[x]:0
f[x]=f[x]+v&255}break
case 3:for(w=g!=null,x=0;x<l;++x){u=x<e?0:f[x-e]
v=w?g[x]:0
f[x]=f[x]+D.i.Z(u+v,1)&255}break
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
default:throw C.t(A.cr("Invalid filter value: "+d.k(0)))}},
qf(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cq()
if(e===16)return d.aq()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cr("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.B(v,w)
w=s.c
s.b=D.i.ex(u,w)
s.c=w+8}if(e===1)t=1
else if(e===2)t=3
else{if(e===4)x=15
else x=0
t=x}x=w-e
w=D.i.fN(s.b,x)
s.c=x
return w&t},
ad2(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qf(d,w.c)
return
case 2:e[0]=x.qf(d,w.c)
e[1]=x.qf(d,w.c)
e[2]=x.qf(d,w.c)
return
case 3:e[0]=x.qf(d,w.c)
return
case 4:e[0]=x.qf(d,w.c)
e[1]=x.qf(d,w.c)
return
case 6:e[0]=x.qf(d,w.c)
e[1]=x.qf(d,w.c)
e[2]=x.qf(d,w.c)
e[3]=x.qf(d,w.c)
return}throw C.t(A.cr("Invalid color type: "+v+"."))},
XB(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hA(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcg():0)
return}d.jM(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hA(w,x,v,d.gcg())
return}}d.jM(w,x,v)
return
case 3:d.se1(0,e[0])
return
case 4:d.jM(e[0],e[1],0)
return
case 6:d.hA(e[0],e[1],e[2],e[3])
return}throw C.t(A.cr("Invalid color type: "+p+"."))}}
A.Cr.prototype={
P(){return"PnmFormat."+this.b}}
A.II.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.b9r.prototype={
D6(d){var x
this.b=A.dc(d,!1,null,0)
x=this.M1()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
l6(d,e,f){if(this.k5(e)==null)return null
return this.jk(0)},
k5(d){var x,w,v=this
v.b=A.dc(d,!1,null,0)
x=v.M1()
if(x==="P1"){w=v.a=new A.II(B.n2)
w.e=B.a2j}else if(x==="P2"){w=v.a=new A.II(B.n2)
w.e=B.a2k}else if(x==="P5"){w=v.a=new A.II(B.n2)
w.e=B.zh}else if(x==="P3"){w=v.a=new A.II(B.n2)
w.e=B.a2l}else if(x==="P6"){w=v.a=new A.II(B.n2)
w.e=B.zi}else return v.b=null
w.a=v.G1()
w=v.a
w.toString
w.b=v.G1()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jk(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a2j){x=q.a
w=A.ic(r,r,B.fA,0,B.c2,q.b,r,0,1,r,B.aM,x,!1)
for(q=w.a,q=q.gae(q);q.B();){v=q.gW(q)
if(s.M1()==="1")v.jM(1,1,1)
else v.jM(0,0,0)}return w}else if(x===B.a2k||x===B.zh){u=s.G1()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.ic(r,r,s.al3(u),0,B.c2,q,r,0,1,r,B.aM,x,!1)
for(q=w.a,q=q.gae(q);q.B();){v=q.gW(q)
t=s.MX(s.a.e,u)
v.jM(t,t,t)}return w}else if(x===B.a2l||x===B.zi){u=s.G1()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.ic(r,r,s.al3(u),0,B.c2,q,r,0,3,r,B.aM,x,!1)
for(q=w.a,q=q.gae(q);q.B();)q.gW(q).jM(s.MX(s.a.e,u),s.MX(s.a.e,u),s.MX(s.a.e,u))
return w}return r},
al3(d){if(d>255)return B.d4
if(d>15)return B.aM
if(d>3)return B.h9
if(d>1)return B.h8
return B.fA},
MX(d,e){if(d===B.zh||d===B.zi)return this.b.cq()
return this.G1()},
G1(){var x,w,v=this.M1()
if(J.aY(v)===0)return 0
try{x=C.fd(v,null,null)
return x}catch(w){return 0}},
M1(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.fX(x,0)
w=D.u.jH(t.bgC())
if(w.length===0)return""
for(;D.u.cY(w,"#");)w=D.u.jH(this.b.aoh(70))
t=y.U
v=C.a4(new C.b3(C.c(w.split(" "),y.T),new A.b9s(),t),t.i("D.E"))
for(t=v.length,u=0;u<t;++u)if(D.u.cY(v[u],"#")){D.h.sv(v,u)
break}D.h.N(x,v)
if(x.length===0)return""
return D.h.fX(x,0)}}
A.aoI.prototype={}
A.aoJ.prototype={}
A.wu.prototype={}
A.aoL.prototype={}
A.aoM.prototype={}
A.aoP.prototype={}
A.aoQ.prototype={}
A.a_H.prototype={}
A.aoO.prototype={}
A.baf.prototype={
aDX(d){var x,w,v,u,t=this
d.aq()
d.aq()
d.aq()
d.aq()
x=D.i.b7(d.c-d.d,8)
if(x>0){t.e=new Uint16Array(x)
t.f=new Uint16Array(x)
t.r=new Uint16Array(x)
t.w=new Uint16Array(x)
for(w=0;w<x;++w){v=t.e
u=d.aq()
v.$flags&2&&C.J(v)
v[w]=u
u=t.f
v=d.aq()
u.$flags&2&&C.J(u)
u[w]=v
v=t.r
u=d.aq()
v.$flags&2&&C.J(v)
v[w]=u
u=t.w
v=d.aq()
u.$flags&2&&C.J(u)
u[w]=v}}}}
A.PD.prototype={
aog(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.aq()
switch(h){case 0:g.toString
this.aYx(d,e,f,g)
break
case 1:if(i==null)i=this.aYu(d,f)
g.toString
this.aYw(d,e,f,g,i,j)
break
default:throw C.t(A.cr("Unsupported compression: "+h))}},
bgB(d,e,f,g){return this.aog(d,e,f,g,null,null,0)},
aYu(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.aq()
return w},
aYx(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.Y.j3(x,0,w,255)
return}this.c=d.iz(w).fY()},
aYw(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.Y.j3(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.ip(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aJ0(s,x,v)
v+=e}},
aJ0(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.B(t,u)
t=$.oG()
t.$flags&2&&C.J(t)
t[0]=u
s=$.pR()[0]
if(s<0){s=1-s
u=d.d
if(u>=x)break
t=d.a
d.d=u+1
r=J.B(t,u)
if(f+s>v)s=v-f
for(q=0;q<s;++q,f=p){p=f+1
w&2&&C.J(e)
e[f]=r}}else{++s
if(f+s>v)s=v-f
s=Math.min(s,x-d.d)
for(q=0;q<s;++q,f=p){p=f+1
u=J.B(d.a,d.d++)
w&2&&C.J(e)
e[f]=u}}}}}
A.u5.prototype={
P(){return"PsdColorMode."+this.b}}
A.bah.prototype={
aDY(d){var x,w,v=this
v.as=A.dc(d,!0,null,0)
v.aXN()
if(v.c!==943870035)return
x=v.as.a9()
v.as.iz(x)
x=v.as.a9()
v.at=v.as.iz(x)
x=v.as.a9()
v.ax=v.as.iz(x)
w=v.as
v.ay=w.iz(w.c-w.d)},
mQ(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.aYs()
w.aYt()
w.aYv()
w.ay=w.ax=w.at=w.as=null
return!0},
ajC(){if(!this.mQ(0))return null
return this.bha()},
bha(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.ic(e,e,B.aM,0,B.c2,f.b,e,0,4,e,B.aM,d,!1)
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
m=n==null?e:n.dS(o,r,e)
if(m==null)m=new A.fa()
l=D.k.H(m.gaC(m))
k=D.k.H(m.gaS())
j=D.k.H(m.gaT(m))
i=D.k.H(m.gaP(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dS(n+o,q,e)
if(g==null)g=new A.fa()
f.aFn(D.k.H(g.gaC(g)),D.k.H(g.gaS()),D.k.H(g.gaT(g)),D.k.H(g.gaP(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aFn(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1836411936:u=D.i.Z(d*h,8)
v=D.i.Z(e*i,8)
w=D.i.Z(f*j,8)
x=k
break
case 1768188278:u=A.bai(d,h)
v=A.bai(e,i)
w=A.bai(f,j)
x=k
break
case 1818391150:u=A.bak(d,h)
v=A.bak(e,i)
w=A.bak(f,j)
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
case 1935897198:u=A.cu7(d,h)
v=A.cu7(e,i)
w=A.cu7(f,j)
x=k
break
case 1684633120:u=A.baj(d,h)
v=A.baj(e,i)
w=A.baj(f,j)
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
case 1870030194:u=A.cu5(d,h,g,k)
v=A.cu5(e,i,g,k)
w=A.cu5(f,j,g,k)
x=k
break
case 1934387572:u=A.cu8(d,h)
v=A.cu8(e,i)
w=A.cu8(f,j)
x=k
break
case 1749838196:u=A.cu3(d,h)
v=A.cu3(e,i)
w=A.cu3(f,j)
x=k
break
case 1984719220:u=A.cu9(d,h)
v=A.cu9(e,i)
w=A.cu9(f,j)
x=k
break
case 1816947060:u=A.cu4(d,h)
v=A.cu4(e,i)
w=A.cu4(f,j)
x=k
break
case 1884055924:u=A.cu6(d,h)
v=A.cu6(e,i)
w=A.cu6(f,j)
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
case 1936553316:u=A.cu2(d,h)
v=A.cu2(e,i)
w=A.cu2(f,j)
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
n.saC(0,D.k.H(d*t+u*s))
n.saS(D.k.H(e*t+v*s))
n.saT(0,D.k.H(f*t+w*s))
n.saP(0,D.k.H(g*t+x*s))},
aXN(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.a9()
u=v.as.aq()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iz(6)
for(w=0;w<6;++w)if(J.B(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.aq()
v.b=v.as.a9()
v.a=v.as.a9()
v.f=v.as.aq()
v.r=B.beC[v.as.aq()]},
aYs(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.a9()
v=s.at.aq()
x=s.at
u=J.B(x.a,x.d++)
s.at.iA(u)
if((u&1)===0)++s.at.d
u=s.at.a9()
x=s.at
t=x.ip(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.aoK())}},
aYt(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.a9()
if((x&1)!==0)++x
w=o.ax.iz(x)
n=y.l
o.w=C.c([],n)
if(x>0){v=w.aq()
u=$.oF()
u.$flags&2&&C.J(u)
u[0]=v
t=$.pQ()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.aoN(C.O(v,u),C.c([],n),C.c([],s))
q.aDZ(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bgv(w,o)
x=o.ax.a9()
p=o.ax.iz(x)
if(x>0){p.aq()
p.aq()
p.aq()
p.aq()
p.aq()
p.aq()
p.cq()}},
aYv(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.PD(s)
s.aog(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cEQ(r.r,r.f,r.a,r.b,r.x)},
gbZ(d){return this.a},
gbP(d){return this.b}}
A.aoK.prototype={}
A.aoN.prototype={
aDZ(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.a9(),a0=$.i5()
a0.$flags&2&&C.J(a0)
a0[0]=d
d=$.lG()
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
a0=$.oF()
a0.$flags&2&&C.J(a0)
a0[0]=d
v=$.pQ()[0]
a1.a9()
e.as.push(new A.PD(v))}u=a1.a9()
if(u!==943868237)throw C.t(A.cr("Invalid PSD layer signature: "+D.i.jc(u,16)))
e.r=a1.a9()
e.w=a1.cq()
a1.cq()
e.y=a1.cq()
if(a1.cq()!==0)throw C.t(A.cr("Invalid PSD layer data"))
t=a1.a9()
s=a1.iz(t)
if(t>0){t=s.a9()
if(t>0){r=s.iz(t)
d=r.d
r.a9()
r.a9()
r.a9()
r.a9()
r.cq()
r.cq()
if(r.c-d===20)r.d+=2
else{r.cq()
r.cq()
r.a9()
r.a9()
r.a9()
r.a9()}}t=s.a9()
if(t>0)new A.baf().aDX(s.iz(t))
t=s.cq()
s.iA(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.a9()
if(u!==943868237)throw C.t(A.cr("PSD invalid signature for layer additional data: "+D.i.jc(u,16)))
n=s.iA(4)
t=s.a9()
m=s.ip(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d_S(n,m))
if(n==="lrFX"){k=A.cD(o.a(a0.h(0,"lrFX")).b,null,0)
k.aq()
j=k.aq()
for(i=0;i<j;++i){k.iA(4)
h=k.iA(4)
g=k.a9()
if(h==="dsdw"){f=new A.aoJ()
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
k.iA(8)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}else if(h==="isdw"){f=new A.aoM()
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
k.iA(8)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}else if(h==="oglw"){f=new A.aoP()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.iA(8)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
if(f.a===2){k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}}else if(h==="iglw"){f=new A.aoL()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.iA(8)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
if(f.a===2){J.B(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}}else if(h==="bevl"){f=new A.aoI()
p.push(f)
f.a=k.a9()
k.a9()
k.a9()
k.a9()
k.iA(8)
k.iA(8)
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
J.B(k.a,k.d++)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
J.B(k.a,k.d++)
if(f.a===2){k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}}else if(h==="sofi"){f=new A.aoQ()
p.push(f)
f.a=k.a9()
k.iA(4)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()
J.B(k.a,k.d++)
J.B(k.a,k.d++)
k.aq()
k.aq()
k.aq()
k.aq()
k.aq()}else k.d+=g}}}}},
bgv(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bgB(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cEQ(w,v,u,t,x)}}
A.PE.prototype={}
A.bag.prototype={
l6(d,e,f){var x,w,v,u=null,t=A.cu1(e)
this.a=t
x=1
if(x===1){t=t.ajC()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.ajC()
if(f==null)continue
if(w==null){f.w=B.afZ
w=f}else w.m9(f)}return w},
k5(d){return this.a=A.cu1(d)}}
A.a_J.prototype={}
A.u6.prototype={
aW(d,e){return new A.u6(this.a*e,this.b*e,this.c*e)},
al(d,e){return new A.u6(this.a+e.a,this.b+e.b,this.c+e.c)},
aE(d,e){return new A.u6(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.ls.prototype={
aW(d,e){var x=this
return new A.ls(x.a*e,x.b*e,x.c*e,x.d*e)},
al(d,e){var x=this
return new A.ls(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aE(d,e){var x=this
return new A.ls(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a_I.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.PF.prototype={
gbP(d){return this.f},
gbZ(d){return this.r}}
A.aoR.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.rr.prototype={
sH8(d){var x=this.a,w=this.b
x.$flags&2&&C.J(x)
x[w+1]=d},
JO(){var x=this.e,w=this.d
if(x)return new A.u6(B.fF[w>>>9],B.fF[w>>>4&31],B.eN[w&15])
else return new A.u6(B.eN[w>>>7&15],B.eN[w>>>3&15],B.rh[w&7])},
JQ(){var x=this.e,w=this.d
if(x)return new A.ls(B.fF[w>>>9],B.fF[w>>>4&31],B.eN[w&15],255)
else return new A.ls(B.eN[w>>>7&15],B.eN[w>>>3&15],B.rh[w&7],B.rh[w>>>11&7])},
JP(){var x=this.r,w=this.f
if(x)return new A.u6(B.fF[w>>>10],B.fF[w>>>5&31],B.fF[w&31])
else return new A.u6(B.eN[w>>>8&15],B.eN[w>>>4&15],B.eN[w&15])},
JR(){var x=this.r,w=this.f
if(x)return new A.ls(B.fF[w>>>10],B.fF[w>>>5&31],B.fF[w&31],255)
else return new A.ls(B.eN[w>>>8&15],B.eN[w>>>4&15],B.eN[w&15],B.rh[w>>>12&7])},
Fp(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
rv(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sH8(x.Fp())
x.d=w>>>1&16383
x.sH8(x.Fp())
x.e=(w>>>15&1)===1
x.sH8(x.Fp())
x.f=w>>>16&32767
x.sH8(x.Fp())
x.r=(w>>>31&1)===1
x.sH8(x.Fp())}}
A.bam.prototype={
k5(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aIL(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aJ_(d)
if(x!=null){w.a=d
return w.b=x}x=w.aIY(d)
if(x!=null){w.a=d
return w.b=x}return null},
aJ_(d){var x,w,v=A.dc(d,!1,null,0)
if(v.a9()!==52)return null
if(v.a9()!==55727696)return null
x=C.c([0,0,0,0],y.t)
w=new A.PF(x)
v.a9()
w.b=v.a9()
x[0]=v.cq()
x[1]=v.cq()
x[2]=v.cq()
x[3]=v.cq()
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
aIY(d){var x,w,v=A.dc(d,!1,null,0)
if(v.a9()!==52)return null
x=new A.a_I()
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
aIL(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dc(d,!1,r,0)
if(p.a9()!==0)return r
x=new A.aoR()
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
jk(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.aoR){u=u.a
x=v.b
x=x.gbP(x)
w=v.a
w.toString
return v.UT(u,x,w)}else if(u instanceof A.a_I){u=v.a
u.toString
return v.aIX(u)}else if(u instanceof A.PF){u=v.a
u.toString
return v.aIZ(u)}return null},
l6(d,e,f){if(this.k5(e)==null)return null
return this.jk(0)},
aIX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.dc(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,4,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
q=J.B(w.a,w.d++)
p=J.B(w.a,w.d++)
r.saC(0,p&240)
r.saS((p&15)<<4)
r.saT(0,q&240)
r.saP(0,(q&15)<<4)}return s
case 17:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,4,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
o=w.aq()
n=(o&1)!==0?255:0
r.saC(0,o>>>8&248)
r.saS(o>>>3&248)
r.saT(0,(o&62)<<2)
r.saP(0,n)}return s
case 18:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,4,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
r.saC(0,J.B(w.a,w.d++))
r.saS(J.B(w.a,w.d++))
r.saT(0,J.B(w.a,w.d++))
r.saP(0,J.B(w.a,w.d++))}return s
case 19:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,3,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
o=w.aq()
r.saC(0,o>>>8&248)
r.saS(o>>>3&252)
r.saT(0,(o&31)<<3)}return s
case 20:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,3,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
o=w.aq()
r.saC(0,(o&31)<<3)
r.saS(o>>>2&248)
r.saT(0,o>>>7&248)}return s
case 21:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,3,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
r.saC(0,J.B(w.a,w.d++))
r.saS(J.B(w.a,w.d++))
r.saT(0,J.B(w.a,w.d++))}return s
case 22:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,1,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();)x.gW(x).saC(0,J.B(w.a,w.d++))
return s
case 23:s=A.ic(k,k,B.aM,0,B.c2,t,k,0,4,k,B.aM,u,!1)
for(x=s.a,x=x.gae(x);x.B();){r=x.gW(x)
n=J.B(w.a,w.d++)
m=J.B(w.a,w.d++)
r.saC(0,m)
r.saS(m)
r.saT(0,m)
r.saP(0,n)}return s
case 24:return k
case 25:return x.y===0?l.a7O(u,t,w.fY()):l.UT(u,t,w.fY())}return k},
aIZ(d){var x,w,v,u=this
if(!(u.b instanceof A.PF))return null
x=A.dc(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a7O(v.r,v.f,x.fY())
case 3:return u.UT(v.r,v.f,x.fY())}return null},
a7O(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.ic(b5,b5,B.aM,0,B.c2,c6,b5,0,3,b5,B.aM,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.oH(D.Y.gar(c7),0,null),c0=new A.rr(b9),c1=new A.rr(J.oH(D.Y.gar(c7),0,null)),c2=new A.rr(J.oH(D.Y.gar(c7),0,null)),c3=new A.rr(J.oH(D.Y.gar(c7),0,null)),c4=new A.rr(J.oH(D.Y.gar(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.yW(v,x)<<1>>>0
c0.rv(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.yW(l,p)<<1>>>0
c1.rv(0)
c2.b=A.yW(k,p)<<1>>>0
c2.rv(0)
c3.b=A.yW(l,o)<<1>>>0
c3.rv(0)
c4.b=A.yW(k,o)<<1>>>0
c4.rv(0)
j=c1.JO()
i=B.dJ[r][0]
h=c2.JO()
g=B.dJ[r][1]
f=c3.JO()
e=B.dJ[r][2]
d=c4.JO()
a0=B.dJ[r][3]
a1=c1.JP()
a2=B.dJ[r][0]
a3=c2.JP()
a4=B.dJ[r][1]
a5=c3.JP()
a6=B.dJ[r][2]
a7=c4.JP()
a8=B.dJ[r][3]
a9=B.P8[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Z((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Z((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Z((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eK(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
UT(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.ic(a4,a4,B.aM,0,B.c2,b5,a4,0,4,a4,B.aM,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.oH(D.Y.gar(b6),0,null),a9=new A.rr(a8),b0=new A.rr(J.oH(D.Y.gar(b6),0,null)),b1=new A.rr(J.oH(D.Y.gar(b6),0,null)),b2=new A.rr(J.oH(D.Y.gar(b6),0,null)),b3=new A.rr(J.oH(D.Y.gar(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.yW(v,x)<<1>>>0
a9.rv(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.yW(l,p)<<1>>>0
b0.rv(0)
b1.b=A.yW(k,p)<<1>>>0
b1.rv(0)
b2.b=A.yW(l,o)<<1>>>0
b2.rv(0)
b3.b=A.yW(k,o)<<1>>>0
b3.rv(0)
j=b0.JQ()
i=B.dJ[r][0]
h=b1.JQ()
g=B.dJ[r][1]
g=new A.ls(j.a*i,j.b*i,j.c*i,j.d*i).al(0,new A.ls(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.JQ()
i=B.dJ[r][2]
i=g.al(0,new A.ls(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.JQ()
g=B.dJ[r][3]
f=i.al(0,new A.ls(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.JR()
h=B.dJ[r][0]
i=b1.JR()
j=B.dJ[r][1]
j=new A.ls(g.a*h,g.b*h,g.c*h,g.d*h).al(0,new A.ls(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.JR()
h=B.dJ[r][2]
h=j.al(0,new A.ls(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.JR()
j=B.dJ[r][3]
e=h.al(0,new A.ls(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.P8[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Z(f.a*j+e.a*i,7)
a1=D.i.Z(f.b*j+e.b*i,7)
a2=D.i.Z(f.c*j+e.c*i,7)
a3=D.i.Z(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jL(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.asy.prototype={
mx(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cq()
w.b=e.cq()
x=e.cq()
w.c=x<12?B.b7C[x]:B.tG
e.aq()
w.e=e.aq()
w.f=e.cq()
e.aq()
e.aq()
w.x=e.aq()
w.y=e.aq()
w.z=e.cq()
w.Q=e.cq()},
amS(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.ij||w===B.ik){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbZ(d){return this.x},
gbP(d){return this.y}}
A.om.prototype={
P(){return"TgaImageType."+this.b}}
A.bj1.prototype={
l6(d,e,f){if(this.k5(e)==null)return null
return this.jk(0)},
k5(d){var x,w,v,u,t=this
t.a=new A.asy(B.tG)
x=A.dc(d,!1,null,0)
t.b=x
w=x.iz(18)
t.a.mx(0,w)
x=t.a
if(!x.amS())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.ij||u===B.ik)x.as=v.iz(x.e*D.i.Z(x.f,3)).fY()
x=t.a
x.ax=t.b.d
return x},
jk(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a4a)return x.a7N()
else if(w===B.a49||w===B.ik)return x.aJ2()
else if(w===B.ij)return x.a7N()
return null},
a7J(d,e){var x,w,v,u,t,s,r,q=this,p=A.dc(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.aq()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rd(s,w)
e.rb(s,v)
e.ra(s,u)
e.r9(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.B(p.a,p.d++)
v=J.B(p.a,p.d++)
w=J.B(p.a,p.d++)
t=r?J.B(p.a,p.d++):255
e.rd(s,w)
e.rb(s,v)
e.ra(s,u)
e.r9(s,t)}}},
aJ2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.ic(i,i,B.aM,0,B.c2,a0,i,0,a1,i,B.aM,d,h===B.ij||h===B.ik)
h=x.a
if((h==null?i:h.geC())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geC()
d.toString
j.a7J(h,d)}w=x.gbZ(0)
v=x.gbP(0)-1
h=g===8
u=0
while(!0){d=j.b
d===$&&C.a()
a0=d.d
if(!(a0<d.c&&v>=0))break
a1=d.a
d.d=a0+1
t=J.B(a1,a0)
s=(t&127)+1
r=0
if((t&128)!==0)if(h){d=j.b
q=J.B(d.a,d.d++)
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.lo(u,v,q)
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
if(d!=null)d.jL(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}else{l=J.B(d.a,d.d++)
d=j.b
m=J.B(d.a,d.d++)
d=j.b
q=J.B(d.a,d.d++)
if(e){d=j.b
k=J.B(d.a,d.d++)}else k=255
for(p=0;p<s;++p){o=u+1
d=x.a
if(d!=null)d.jL(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.B(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lo(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.aq()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jL(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
d=j.b
if(d.d>=d.c){u=o
break}if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else for(p=0;p<s;++p){d=j.b
l=J.B(d.a,d.d++)
d=j.b
m=J.B(d.a,d.d++)
d=j.b
q=J.B(d.a,d.d++)
if(e){d=j.b
k=J.B(d.a,d.d++)}else k=255
o=u+1
d=x.a
if(d!=null)d.jL(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}if(u>=w){--v
if(v<0)break
u=0}}return x},
a7N(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
g===$&&C.a()
x=i.a
g.d=x.ax
w=x.z
g=w===16
v=!0
if(!g)if(w!==32){u=x.c
if(u===B.ij||u===B.ik){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.ic(h,h,B.aM,0,B.c2,t,h,0,s,h,B.aM,u,x===B.ij||x===B.ik)
x=i.a
u=x.c
if(u===B.ij||u===B.ik){x=x.as
x.toString
u=r.a
u=u==null?h:u.geC()
u.toString
i.a7J(x,u)}if(w===8)for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.B(g.a,g.d++)
g=r.a
if(g!=null)g.lo(p,q,o);++p}}else if(g)for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.aq()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jL(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
l=J.B(g.a,g.d++)
g=i.b
k=J.B(g.a,g.d++)
g=i.b
j=J.B(g.a,g.d++)
if(v){g=i.b
m=J.B(g.a,g.d++)}else m=255
g=r.a
if(g!=null)g.jL(p,q,j,k,l,m);++p}}return r}}
A.bje.prototype={
iy(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cq()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.ex(w,v)+(t.b&B.ms[v])
d-=v
t.c=8
t.b=J.B(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cq()}x=D.i.ex(w,d)
v=t.b
u=t.c-d
w=x+(D.i.mE(v,u)&B.ms[d])
t.c=u}return w}}
A.asA.prototype={
k(d){var x=this,w=x.a,v=$.cqW().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
nS(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iz(x*(w!==B.az?B.j_[w.a]:0))
switch(w.a){case 1:return u.e=new A.yk(new Uint8Array(C.cv(v.iz(x).fY())))
case 2:return u.e=new A.GN(x===0?"":v.iA(x-1))
case 7:return u.e=new A.yk(new Uint8Array(C.cv(v.iz(x).fY())))
case 3:return u.e=A.cCu(v,x)
case 4:return u.e=A.cCp(v,x)
case 5:return u.e=A.cCq(v,x)
case 11:return u.e=A.cCv(v,x)
case 12:return u.e=A.cCo(v,x)
case 6:return u.e=new A.Bs(new Int8Array(C.cv(J.cr7(D.Y.gar(v.fY()),0,x))))
case 8:return u.e=A.cCt(v,x)
case 9:return u.e=A.cCr(v,x)
case 10:return u.e=A.cCs(v,x)
case 0:return null}}}
A.bjg.prototype={
b85(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b7(u.a+7,8)
for(w=0,v=0;v<g;++v){u.UR(d,w,f)
w+=x}},
UR(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.w_(10)
u=B.Pz[v]
t=D.i.Z(u,1)&15
if(t===12){u=B.qX[(v<<2&12|p.nk(2))>>>0]
s=D.i.Z(u,1)
f+=D.i.Z(u,4)&4095
p.kr(4-(s&7))}else if(t===0)throw C.t(A.cr("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cr("TIFFFaxDecoder1"))
else{f+=D.i.Z(u,5)&2047
p.kr(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.Kz[p.nk(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.MZ[p.w_(9)]
t=D.i.Z(u,1)&15
r=D.i.Z(u,5)&2047
if(t===12){p.kr(5)
u=B.qX[p.nk(4)]
s=D.i.Z(u,1)
r=D.i.Z(u,4)&4095
p.od(d,e,f,r)
f+=r
p.kr(4-(s&7))}else if(t===15)throw C.t(A.cr("TIFFFaxDecoder2"))
else{p.od(d,e,f,r)
f+=r
p.kr(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.Kr[p.nk(2)]
r=u>>>5&2047
p.od(d,e,f,r)
f+=r
p.kr(2-(u>>>1&15))
p.f[p.d++]=f}else{p.od(d,e,f,r)
f+=r
p.kr(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
b86(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b7(x+7,8)
v=C.cc(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.ad_()!==1)throw C.t(A.cr("TIFFFaxDecoder3"))
e.UR(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.ad_()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.a9n(q,p,v)
n=v[0]
m=v[1]
l=B.Pk[e.nk(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.od(d,u,r,m-r)}e.kr(7-j)
r=m
q=r}else if(k===1){e.kr(7-j)
i=o+1
h=i+1
if(p){r+=e.Lw()
e.f[o]=r
g=e.Lv()
e.od(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.Lv()
e.od(d,u,r,g)
r+=g
e.f[o]=r
r+=e.Lw()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.od(d,u,r,f-r)
e.kr(7-j)}else throw C.t(A.cr("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.UR(d,u,a1)
u+=w}},
b8a(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b7(x+7,8)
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
a2.a9n(p,o,v)
m=v[0]
l=v[1]
k=B.Pk[a2.nk(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.od(a3,t,q,l-q)}a2.kr(7-i)
q=l
p=q}else if(j===1){a2.kr(7-i)
h=n+1
g=h+1
if(o){q+=a2.Lw()
r[n]=q
f=a2.Lv()
a2.od(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.Lv()
a2.od(a3,t,q,f)
q+=f
r[n]=q
q+=a2.Lw()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.od(a3,t,q,e-q)
a2.kr(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nk(3)!==7)throw C.t(A.cr("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nk(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nk(1)===0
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
a2.od(a3,t,q,1);++q
n=h}}}else throw C.t(A.cr("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
Lw(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.w_(10)
u=B.Pz[v]
t=D.i.Z(u,1)&15
if(t===12){u=B.qX[(v<<2&12|r.nk(2))>>>0]
s=D.i.Z(u,1)
x+=D.i.Z(u,4)&4095
r.kr(4-(s&7))}else if(t===0)throw C.t(A.cr("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cr("TIFFFaxDecoder1"))
else{x+=D.i.Z(u,5)&2047
r.kr(10-t)
if((u&1)===0)w=!1}}return x},
Lv(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.Kz[r.nk(4)]
u=v>>>5&2047
if(u===100){v=B.MZ[r.w_(9)]
t=D.i.Z(v,1)&15
s=D.i.Z(v,5)
if(t===12){r.kr(5)
v=B.qX[r.nk(4)]
s=D.i.Z(v,1)
x+=D.i.Z(v,4)&4095
r.kr(4-(s&7))}else if(t===15)throw C.t(A.cr("TIFFFaxDecoder2"))
else{x+=s&2047
r.kr(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.Kr[r.nk(2)]
x+=v>>>5&2047
r.kr(2-(v>>>1&15))}else{x+=u
r.kr(4-(v>>>1&15))}w=!0}}return x},
ad_(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.w_(12)!==1)throw C.t(A.cr("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.w_(x)!==0)throw C.t(A.cr(u))
if(x<4)if(v.w_(8)!==0)throw C.t(A.cr(u))
for(;w=v.w_(8),w!==1;)if(w!==0)throw C.t(A.cr(u))}if(v.at===0)return 1
else return v.nk(1)},
a9n(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
od(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Z(s,3),p=s&7
if(p>0){x=D.i.ex(1,7-p)
w=J.B(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Z(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cG(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Z(s,3)
v=J.B(d.a,d.d+q)
t=D.i.ex(1,7-(s&7))
J.cG(d.a,d.d+q,(v|t)>>>0);++s}},
w_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&C.a()
x=j.d
w=j.c-x-1
v=k.x
u=k.c
t=0
s=0
if(u===1){v.toString
r=J.B(j.a,x+v)
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=J.B(u,x+j)
else{t=J.B(u,x+j)
j=k.r
s=J.B(j.a,j.d+(v+2))}}}else if(u===2){v.toString
r=B.kD[J.B(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kD[J.B(u,x+j)&255]
else{t=B.kD[J.B(u,x+j)&255]
j=k.r
s=B.kD[J.B(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cr("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.ex(r&B.ms[q],p)
l=D.i.fN(t&B.xQ[n],8-n)
if(o!==0){l=D.i.ex(l,o)|D.i.fN(s&B.xQ[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nk(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
m===$&&C.a()
x=m.d
w=m.c-x-1
v=n.x
u=n.c
t=0
if(u===1){v.toString
s=J.B(m.a,x+v)
if(!(v===w)){m=n.r
t=J.B(m.a,m.d+(v+1))}}else if(u===2){v.toString
s=B.kD[J.B(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kD[J.B(m.a,m.d+(v+1))&255]}}else throw C.t(A.cr("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fN(s&B.ms[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.ex(s&B.ms[r],-p)|D.i.fN(t&B.xQ[q],8-q))>>>0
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
A.asB.prototype={
aE8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cD(d,g,0),e=d.aq()
for(x=h.a,w=0;w<e;++w){v=d.aq()
u=d.aq()
t=B.NH[u]
s=B.j_[u]
r=d.a9()
if(r*s>4)q=d.a9()
else{q=d.d
d.d=q+4}p=new A.asA(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.nS(0)
o=o==null?g:o.H(0)
h.b=o==null?0:o}else if(v===257){o=p.nS(0)
o=o==null?g:o.H(0)
h.c=o==null?0:o}else if(v===262){n=p.nS(0)
m=n==null?g:n.H(0)
if(m==null)m=17
if(m<17)h.d=B.b5x[m]
else h.d=B.Av}else if(v===259){o=p.nS(0)
o=o==null?g:o.H(0)
h.e=o==null?0:o}else if(v===258){o=p.nS(0)
o=o==null?g:o.H(0)
h.f=o==null?0:o}else if(v===277){o=p.nS(0)
o=o==null?g:o.H(0)
h.r=o==null?0:o}else if(v===317){o=p.nS(0)
o=o==null?g:o.H(0)
h.z=o==null?0:o}else if(v===339){o=p.nS(0)
n=o==null?g:o.H(0)
h.w=B.b6B[n==null?0:n]}else if(v===320){n=p.nS(0)
if(n!=null){o=J.cRh(D.Y.gar(n.qW()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Aw)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.J(o)
o[w]=j>>>8}}if(h.d===B.Au)h.y=!0
if(x.aI(0,324)){h.ax=h.Ba(322)
h.ay=h.Ba(323)
h.ch=h.MW(324)
h.CW=h.MW(325)}else{h.ax=h.MV(322,h.b)
if(!x.aI(0,278))h.ay=h.MV(323,h.c)
else{i=h.Ba(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.MW(273)
h.CW=h.MW(279)}o=h.b
l=h.ax
h.cx=D.i.fL(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fL(l+o-1,o)
h.dx=h.MV(266,1)
h.dy=h.Ba(292)
h.fr=h.Ba(293)
h.Ba(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.At
else if(x===4&&h.r===1)h.x=B.bPM
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.bPN
else if(x===2)h.x=B.bPO
else h.x=B.tI}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a4c
else if(x===4)h.x=B.bPQ
else h.x=B.tI}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bPP
break
case 4:if(h.f===1&&h.r===1)h.x=B.At
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a4c
else{if(x.aI(0,530)){n=x.h(0,530).nS(0)
h.Q=n.H(0)
x=h.as=n.iB(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.tI
else if(h.f===8&&h.r===3)h.x=B.bPR}break
default:if(D.i.ah(h.f,8)===0)h.x=B.tI
break}},
fu(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nt,a0=e===B.bW
e=g.f
if(e===1)x=B.fA
else if(e===2)x=B.h8
else{if(e===4)e=B.h9
else if(d&&e===16)e=B.hK
else if(d&&e===32)e=B.iJ
else if(d&&e===64)e=B.k8
else if(a0&&e===8)e=B.k9
else if(a0&&e===16)e=B.ka
else if(a0&&e===32)e=B.kb
else if(e===16)e=B.d4
else e=e===32?B.iK:B.aM
x=e}w=g.go!=null&&g.d===B.Aw
v=w?3:g.r
e=g.b
u=A.ic(f,f,x,0,B.c2,g.c,f,0,v,f,x,e,w)
if(w){e=u.a
e=e==null?f:e.geC()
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
e.nY(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aJ3(a2,u,h,j);++h;++i}++j}return u},
aJ3(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.At){a8.aIO(b0,b1,b2,b3)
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
else if(u===5){w=A.dc(new Uint8Array(p),!1,a9,0)
v=A.cDq()
try{J.cRm(v,A.cD(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.B(u.a,u.d+l)
j=w
i=a8.r
i=J.B(j.a,j.d+(l-i))
J.cG(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dc(new Uint8Array(p),!1,a9,0)
a8.a7M(b0,p,w.a)}else if(u===32946)w=A.dc(B.iv.yS(b0.DV(0,0,x)),!1,a9,0)
else if(u===8)w=A.dc(B.iv.yS(b0.DV(0,0,x)),!1,a9,0)
else if(u===6){a8.aT3(new A.OB().fu(0,y.D.a(b0.DV(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cr("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nt){u=a8.f
if(u===32){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
d=$.Em()[0]}else if(u===64)d=w.RJ()
else if(u===16){u=w.aq()
r=$.i9
d=(r!=null?r:A.j8())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lo(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
d=$.pR()[0]}else{u=w
d=J.B(u.a,u.d++)}else if(r===16)if(u===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
d=$.pQ()[0]}else d=w.aq()
else if(r===32)if(u===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
d=$.lG()[0]}else d=w.a9()
else d=0
if(a8.d===B.Au){u=b1.a
a0=u==null?a9:u.gcg()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lo(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.pR()[0]}else{u=w
a1=J.B(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.pR()[0]}else{u=w
a2=J.B(u.a,u.d++)}}else if(u===16){if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.pQ()[0]}else a1=w.aq()
if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.pQ()[0]}else a2=w.aq()}else if(u===32){if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a1=$.lG()[0]}else a1=w.a9()
if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a2=$.lG()[0]}else a2=w.a9()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eK(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nt){u=a8.f
if(u===32){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
u=$.Em()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.RJ()
else if(u===16){u=w.aq()
r=$.i9
a3=(r!=null?r:A.j8())[u]
u=w.aq()
r=$.i9
a4=(r!=null?r:A.j8())[u]
u=w.aq()
r=$.i9
a5=(r!=null?r:A.j8())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eK(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.pR()[0]}else{u=w
a3=J.B(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.pR()[0]}else{u=w
a4=J.B(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.pR()[0]}else{u=w
a5=J.B(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.pQ()[0]}else a3=w.aq()
if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.pQ()[0]}else a4=w.aq()
if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.pQ()[0]}else a5=w.aq()}else if(r===32){if(u===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.lG()[0]}else a3=w.a9()
if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.lG()[0]}else a4=w.a9()
if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.lG()[0]}else a5=w.a9()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eK(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nt){u=a8.f
if(u===32){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
u=$.Em()
a3=u[0]
r[0]=w.a9()
a4=u[0]
r[0]=w.a9()
a5=u[0]
r[0]=w.a9()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.RJ()
else if(u===16){u=w.aq()
r=$.i9
a3=(r!=null?r:A.j8())[u]
u=w.aq()
r=$.i9
a4=(r!=null?r:A.j8())[u]
u=w.aq()
r=$.i9
a5=(r!=null?r:A.j8())[u]
u=w.aq()
r=$.i9
a6=(r!=null?r:A.j8())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jL(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.pR()[0]}else{u=w
a3=J.B(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.pR()[0]}else{u=w
a4=J.B(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.pR()[0]}else{u=w
a5=J.B(u.a,u.d++)}if(a8.w===B.bW){u=w
u=J.B(u.a,u.d++)
r=$.oG()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.pR()[0]}else{u=w
a6=J.B(u.a,u.d++)}}else if(r===16){if(u===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.pQ()[0]}else a3=w.aq()
if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.pQ()[0]}else a4=w.aq()
if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.pQ()[0]}else a5=w.aq()
if(a8.w===B.bW){u=w.aq()
r=$.oF()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.pQ()[0]}else a6=w.aq()}else if(r===32){if(u===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a3=$.lG()[0]}else a3=w.a9()
if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a4=$.lG()[0]}else a4=w.a9()
if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a5=$.lG()[0]}else a5=w.a9()
if(a8.w===B.bW){u=w.a9()
r=$.i5()
r.$flags&2&&C.J(r)
r[0]=u
a6=$.lG()[0]}else a6=w.a9()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a4d){a7=A.cJV(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcg()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jL(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cr("Unsupported bitsPerSample: "+u))},
aT3(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dS(v,x,null)
if(u==null)u=new A.fa()
e.tC(v+f,w,u)}},
aIO(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.ah(a2,8)===0?D.i.b7(a2,8)*u:(D.i.b7(a2,8)+1)*u
x=A.dc(new Uint8Array(a2*u),!1,a1,0)
a0.a7M(a3,q,x.a)}else if(r===5){x=A.dc(new Uint8Array(a2*u),!1,a1,0)
A.cDq().ajB(0,A.cD(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.B(a2.a,a2.d+n)
r=x
m=a0.r
m=J.B(r.a,r.d+(n-m))
J.cG(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dc(new Uint8Array(a2*u),!1,a1,0)
try{A.cuD(a0.dx,a0.ax,a0.ay).b85(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dc(new Uint8Array(a2*u),!1,a1,0)
try{A.cuD(a0.dx,a0.ax,a0.ay).b86(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dc(new Uint8Array(a2*u),!1,a1,0)
try{A.cuD(a0.dx,a0.ax,a0.ay).b8a(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dc(B.iv.yS(a3.DV(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dc(B.iv.yS(a3.DV(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cr("Unsupported Compression Type: "+r))
k=new A.bje(x)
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
a2=k.iy(1)
u=a4.a
if(a2===0){if(u!=null)u.eK(e,g,i,0,0)}else if(u!=null)u.eK(e,g,h,0,0)}k.c=0}},
a7M(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e6(f),w=0,v=0;v<e;){u=w+1
t=J.B(d.a,d.d+w)
s=$.oG()
s.$flags&2&&C.J(s)
s[0]=t
r=$.pR()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.B(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.B(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
MV(d,e){var x=this.a
if(!x.aI(0,d))return e
x=x.h(0,d).nS(0)
x=x==null?null:x.H(0)
return x==null?0:x},
Ba(d){return this.MV(d,0)},
MW(d){var x,w=this.a
if(!w.aI(0,d))return null
x=w.h(0,d)
w=x.nS(0)
w.toString
return C.rf(x.c,w.gv1(w),!0,y.p)}}
A.Kb.prototype={
P(){return"TiffFormat."+this.b}}
A.kX.prototype={
P(){return"TiffPhotometricType."+this.b}}
A.rI.prototype={
P(){return"TiffImageType."+this.b}}
A.bjh.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.b1Y.prototype={
ajB(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.aY(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cr("Invalid LZW Data"))
r.ab3()
r.d=r.c=0
v=r.VB()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.ab3()
v=r.VB()
r.as=0
if(v===257)break
J.cG(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.a9F(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cG(r.r,r.w++,w[s])
r.a5B(u,w[r.as-1])}else{r.a9F(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cG(r.r,r.w++,w[s])
J.cG(r.r,r.w++,w[r.as-1])
r.a5B(u,w[r.as-1])}u=v}v=r.VB()}},
a5B(d,e){var x,w=this,v=w.y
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
a9F(d){var x,w,v,u,t,s,r=this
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
VB(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fN(t.c,s)&B.aPc[w-9]},
ab3(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cx.j3(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.J(x)
x[w]=w}v.a=9
v.Q=258}}
A.bjf.prototype={
k5(d){var x=this,w=A.dc(d,!1,null,0)
x.c=w
w=x.X9(w)
x.a=w
if(w!=null)x.b=A.csu(A.dc(d,!1,null,0))
return x.a},
jk(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.fu(0,x)
v=this.b
if(v!=null)w.e=v
return w},
l6(d,e,f){var x=this,w=A.dc(e,!1,null,0)
x.c=w
w=x.X9(w)
x.a=w
if(w==null)return null
return x.jk(0)},
X9(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.c([],y.R),m=new A.bjh(n),l=d.aq()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.aq()
m.d=v
if(v!==42)return o
u=d.a9()
t=A.cD(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.asB(C.O(v,s),B.Av,B.a4b,B.bPS)
r.aE8(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.a9()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bkw.prototype={
Hu(){var x,w=this.a,v=w.pR()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.pR()!==2752925)return!1
x=this.b
x.a=w.aq()
x.b=w.aq()
return!0},
mQ(d){var x,w,v,u=this,t=null
if(!u.aMp())return t
x=u.b
w=x.a
u.d=A.ic(t,t,B.aM,0,B.c2,x.b,t,0,4,t,B.aM,w,!1)
u.aSr()
if(!u.aWI())return t
x=x.w
if(x.length!==0){v=A.dc(new C.ch(x),!1,t,0)
x=u.d
x.toString
x.e=A.csu(v)}return u.d},
aMp(){var x,w,v,u,t=this
if(!t.Hu())return!1
t.fr=A.d3r()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.atd(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cGO(x.ip(u))
t.c=u
x.d+=v.d
u.ft(1)
t.c.ft(1)
t.aWR(t.x,t.fr)
t.aWH()
if(!t.aWN(x))return!1
t.aWP()
t.c.ft(1)
t.aWO()
return!0},
aWR(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.ft(1)!==0
d.a=t
if(t){d.b=u.c.ft(1)!==0
if(u.c.ft(1)!==0){d.c=u.c.ft(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.ft(1)!==0){w=u.c
v=w.ft(7)
w=w.ft(1)===1?-v:v}else w=0
t.$flags&2&&C.J(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.ft(1)!==0){w=u.c
v=w.ft(6)
w=w.ft(1)===1?-v:v}else w=0
t.$flags&2&&C.J(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.ft(1)!==0?u.c.ft(8):255
t.$flags&2&&C.J(t)
t[x]=w}}else d.b=!1
return!0},
aWH(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.ft(1)!==0
t.b=u.c.ft(6)
t.c=u.c.ft(3)
s=u.c.ft(1)!==0
t.d=s
if(s)if(u.c.ft(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.ft(1)!==0){w=u.c
v=w.ft(6)
w=w.ft(1)===1?-v:v
s.$flags&2&&C.J(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.ft(1)!==0){w=u.c
v=w.ft(6)
w=w.ft(1)===1?-v:v
s.$flags&2&&C.J(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bv=s
return!0},
aWN(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ef(1,p.ft(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.KL(3,v)
s=w+((J.B(t.a,t.d)|J.B(t.a,t.d+1)<<8|J.B(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a30(d.xW(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cGO(d.xW(q-w,d.d-d.b+w))
return w<q},
aWP(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.ft(7)
w=i.c.ft(1)!==0?i.c.Eh(4):0
v=i.c.ft(1)!==0?i.c.Eh(4):0
u=i.c.ft(1)!==0?i.c.Eh(4):0
t=i.c.ft(1)!==0?i.c.Eh(4):0
s=i.c.ft(1)!==0?i.c.Eh(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.xy[j]
k.$flags&2&&C.J(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.xA[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.xy[k]
j.$flags&2&&C.J(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.xA[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.xy[j]
k.$flags&2&&C.J(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.xA[j]}},
aWO(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hL(B.bcr[x][w][v][u])!==0?r.c.ft(8):B.aOD[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.J(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.ft(1)!==0
r.fx=t
if(t)r.fy=r.c.ft(8)},
aXH(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bv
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
if(r>0){n=r>4?D.i.Z(o,2):D.i.Z(o,1)
m=9-r
if(n>m)n=m}else n=o
if(n<1)n=1
p.b=n
p.a=2*o+n
if(o>=40)r=2
else r=o>=15?1:0
p.d=r}else p.a=0
p.c=q!==0}}}},
aSr(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.a8=j
x=J.kc(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.c([new A.Kn(),new A.Kn()],j)
m.D=x
j=m.at
j.toString
x=J.kc(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.ate(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bv
t.toString
s=B.wN[t]
r=s*u
q=(s/2|0)*j
m.p1=A.dc(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.dc(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.dc(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.dc(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.dc(new Uint8Array(p),!1,l,0)
m.ry=A.dc(new Uint8Array(p),!1,l,0)
k=m.bv
k.toString
o=B.wN[k]
if(k===2)m.ch=m.ay=0
else{k=m.y
k===$&&C.a()
k=D.i.b7(k-o,16)
m.ay=k
j=m.Q
j.toString
j=D.i.b7(j-o,16)
m.ch=j
if(k<0)m.ay=0
if(j<0)m.ch=0}k=m.as
k.toString
k=D.i.b7(k+15+o,16)
m.cx=k
j=m.z
j===$&&C.a()
j=D.i.b7(j+15+o,16)
m.CW=j
u=m.at
u.toString
if(j>u)m.CW=u
j=m.ax
j.toString
if(k>j)m.cx=j
n=u+1
x=J.kc(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.atb()
m.k3=x
k=m.at
k.toString
x=J.kc(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.atc(j,new Uint8Array(16))}m.bO=x
k=m.at
k.toString
m.k4=C.cc(k,l,!1,y.B)
m.aXH()
A.d2T()
m.e=new A.bkx()
return!0},
aWI(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
u=u.hL(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hL(o.a[1]):2+t.hL(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hL(t)!==0}else n=!1
j.aWM()
if(!n)n=j.aWQ(q,s)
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
D.Y.j3(x,0,4,0)
j.y1=0
j.aYK()
u=j.bv
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aLt(k))return!1
u=++j.y2}return!0},
aYK(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.dc(a5,!1,a3,40)
w=A.dc(a2.ok,!1,a3,584)
v=A.dc(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bO
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.pK(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.pK(q,4,w,t)
v.pK(q,4,v,t)}}else{for(r=0;r<16;++r)J.cG(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cG(w.a,w.d+t,129)
J.cG(v.a,v.d+t,129)}if(a5){J.cG(v.a,v.d+-33,129)
J.cG(w.a,w.d+-33,129)
J.cG(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.wX(-32,16,p.a)
w.wX(-32,8,p.b)
v.wX(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.uU(t,q,q+21,127)
q=w.a
t=w.d+-33
J.uU(q,t,t+9,127)
t=v.a
q=v.d+-33
J.uU(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cD(x,a3,-16)
l=m.Jt()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.uU(q,k,k+4,t)}else m.wX(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.J(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cD(x,a3,B.Rl[i])
B.b8v[t[i]].$1(h)
n.toString
q=i*16
a2.a8g(n,new A.mm(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cGR(u,a4,s.c[0])
t.toString
B.be9[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cD(x,a3,B.Rl[i])
n.toString
t=i*16
a2.a8g(n,new A.mm(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cGR(u,a4,s.d)
q.toString
B.Nz[q].$1(w)
B.Nz[q].$1(v)
q=Math.min(384,384)
g=new A.mm(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tr(g,w)
k.tr(A.cD(g,a3,16),A.cD(w,a3,4))
f=A.cD(g,a3,32)
e=A.cD(w,a3,128)
k.tr(f,e)
k.tr(A.cD(f,a3,16),A.cD(e,a3,4))}else{k===$&&C.a()
k.ap9(g,w)}}d=new A.mm(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tr(d,v)
q.tr(A.cD(d,a3,16),A.cD(v,a3,4))
t=A.cD(d,a3,32)
k=A.cD(v,a3,128)
q.tr(t,k)
q.tr(A.cD(t,a3,16),A.cD(k,a3,4))}else{q===$&&C.a()
q.ap9(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.Y.eb(p.a,0,16,x.fY(),480)
D.Y.eb(p.b,0,8,w.fY(),224)
D.Y.eb(p.c,0,8,v.fY(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.pK(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.pK(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.pK(a1+r*t,8,v,k)}++u}},
a8g(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bim(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.B(e.a,e.d)+4
v=D.i.k_(D.i.Z(J.B(e.a,e.d+4)*35468,16),32)
u=D.i.k_(D.i.Z(J.B(e.a,e.d+4)*85627,16),32)
t=D.i.k_(D.i.Z(J.B(e.a,e.d+1)*35468,16),32)
s=D.i.k_(D.i.Z(J.B(e.a,e.d+1)*85627,16),32)
A.bkz(f,0,w+u,s,t)
A.bkz(f,1,w+v,s,t)
A.bkz(f,2,w-v,s,t)
A.bkz(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.Jx(e,f)
break
default:break}},
aK1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cD(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bv===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a3W(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.ax4(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a3X(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.ax5(w,k,u)}}else{t=m.R8
x=m.p2
x===$&&C.a()
s=d*8
r=A.cD(x,l,s)
x=m.p3
x===$&&C.a()
q=A.cD(x,l,s)
p=j.d
if(d>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.AT(w,1,k,16,s,v,p)
t.toString
x.AT(r,1,t,8,s,v,p)
x.AT(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bax(w,k,u,v,p)
t.toString
o=A.cD(r,l,4)
n=A.cD(q,l,4)
x.AS(o,1,t,8,u,v,p)
x.AS(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.AT(w,k,1,16,s,v,p)
t.toString
x.AT(r,t,1,8,s,v,p)
x.AT(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.biF(w,k,u,v,p)
t.toString
x=4*t
o=A.cD(r,l,x)
n=A.cD(q,l,x)
j.AS(o,t,1,8,u,v,p)
j.AS(n,t,1,8,u,v,p)}}},
aLg(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aK1(x,w.y2);++x}},
aLt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bv
e.toString
x=B.wN[e]
e=g.p4
e.toString
w=x*e
e=g.R8
e.toString
v=(x/2|0)*e
e=g.p1
e===$&&C.a()
u=-w
t=A.cD(e,f,u)
e=g.p2
e===$&&C.a()
s=-v
r=A.cD(e,f,s)
e=g.p3
e===$&&C.a()
q=A.cD(e,f,s)
p=g.y2
e=g.cx
e.toString
o=p*16
n=(p+1)*16
if(d)g.aLg()
if(p!==0){o-=x
g.to=A.cD(t,f,0)
g.x1=A.cD(r,f,0)
g.x2=A.cD(q,f,0)}else{g.to=A.cD(g.p1,f,0)
g.x1=A.cD(g.p2,f,0)
g.x2=A.cD(g.p3,f,0)}e=p<e-1
if(e)n-=x
m=g.as
m.toString
if(n>m)n=m
g.xr=null
if(g.a8!=null&&o<n){m=g.xr=g.aJ5(o,n-o)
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
j*=D.i.Z(k,1)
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
g.aXQ(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.pK(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.pK(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.pK(s,v,q,8*m)}return!0},
aXQ(d,e,f,g){if(f<=0||g<=0)return!1
this.aKK(e,f,g)
this.aKJ(e,f,g)
return!0},
Ut(d){var x
if((d&-4194304)>>>0===0)x=D.i.Z(d,14)
else x=d<0?0:255
return x},
NV(d,e,f,g){var x=19077*d
g.m(0,0,this.Ut(x+26149*f+-3644112))
g.m(0,1,this.Ut(x-6419*e-13320*f+2229552))
g.m(0,2,this.Ut(x+33050*e+-4527440))},
NE(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bkJ(),a0=b3-1,a1=D.i.Z(a0,1),a2=d.$2(J.B(a7.a,a7.d),J.B(a8.a,a8.d)),a3=d.$2(J.B(a9.a,a9.d),J.B(b0.a,b0.d)),a4=D.i.Z(3*a2+a3+131074,2)
f.NV(J.B(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Z(3*a3+a2+131074,2)
w=J.B(a6.a,a6.d)
b2.toString
f.NV(w,a4&255,a4>>>16,b2)
b2.m(0,3,255)}for(v=1;v<=a1;++v,a3=t,a2=u){u=d.$2(J.B(a7.a,a7.d+v),J.B(a8.a,a8.d+v))
t=d.$2(J.B(a9.a,a9.d+v),J.B(b0.a,b0.d+v))
s=a2+u+a3+t+524296
r=D.i.Z(s+2*(u+a3),3)
q=D.i.Z(s+2*(a2+t),3)
a4=D.i.Z(r+a2,1)
p=D.i.Z(q+u,1)
w=2*v
o=w-1
n=J.B(a5.a,a5.d+o)
m=a4&255
l=a4>>>16
k=o*4
j=A.cD(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Z(i,14)
else h=i<0?0:255
J.cG(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Z(l,14)
else h=l<0?0:255
J.cG(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Z(n,14)
else h=n<0?0:255
J.cG(j.a,j.d+2,h)
J.cG(j.a,j.d+3,255)
n=J.B(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cD(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Z(g,14)
else h=g<0?0:255
J.cG(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Z(l,14)
else h=l<0?0:255
J.cG(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Z(n,14)
else h=n<0?0:255
J.cG(i.a,i.d+2,h)
J.cG(i.a,i.d+3,255)
if(x){a4=D.i.Z(q+a3,1)
p=D.i.Z(r+t,1)
o=J.B(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cD(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Z(l,14)
else h=l<0?0:255
J.cG(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Z(m,14)
else h=m<0?0:255
J.cG(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Z(o,14)
else h=o<0?0:255
J.cG(k.a,k.d+2,h)
J.cG(k.a,k.d+3,255)
w=J.B(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cD(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Z(m,14)
else h=m<0?0:255
J.cG(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Z(n,14)
else h=n<0?0:255
J.cG(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Z(w,14)
else h=w<0?0:255
J.cG(j.a,j.d+2,h)
J.cG(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Z(3*a2+a3+131074,2)
w=J.B(a5.a,a5.d+a0)
o=a0*4
n=A.cD(b1,e,o)
f.NV(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Z(3*a3+a2+131074,2)
a0=J.B(a6.a,a6.d+a0)
b2.toString
o=A.cD(b2,e,o)
f.NV(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aKJ(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cD(o,null,0)
if(d===0){w=f-1
v=d}else{v=d-1
x.d=x.d-p.b.a
w=f}o=p.Q
o.toString
u=p.as
if(o+d+f===u){u.toString
w=u-o-v}for(o=p.b,t=0;t<w;++t){for(u=t+v,s=0;s<e;++s){r=J.B(x.a,x.d+s)
q=p.d.a
q=q==null?null:q.dS(s,u,null);(q==null?new A.fa():q).saP(0,r)}x.d=x.d+o.a}},
aKK(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dc(J.dX(l.d.gar(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cD(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cD(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cD(h,k,0)
u=d+f
t=D.i.Z(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cD(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cD(j,k,0)
if(d===0){l.NE(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.NE(j,x,r,q,w,v,A.cD(i,k,-s),i,e)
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
l.NE(A.cD(x,k,-n),x,r,q,w,v,A.cD(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.wX(0,e,x)
l.rx.wX(0,t,w)
l.ry.wX(0,t,v);--p}else if((u&1)===0)l.NE(x,k,w,v,w,v,A.cD(i,k,s),k,e)
return p},
aJ5(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.an=new Uint8Array(n)
x=o.a8
w=new A.blq(x,m,l)
v=x.cq()
u=w.d=v&3
w.e=D.i.Z(v,2)&3
w.f=D.i.Z(v,4)&3
w.r=D.i.Z(v,6)&3
if(w.gea())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.atv(B.nw,C.c([],y.J))
t.a=m
t.b=l
n=C.c([],y.A)
u=C.c([],y.F)
s=new Uint32Array(2)
r=new A.at9(x,s)
s=r.d=J.dX(D.cx.gar(s),0,null)
q=x.cq()
s.$flags&2&&C.J(s)
s[0]=q
q=x.cq()
s.$flags&2&&C.J(s)
s[1]=q
q=x.cq()
s.$flags&2&&C.J(s)
s[2]=q
q=x.cq()
s.$flags&2&&C.J(s)
s[3]=q
q=x.cq()
s.$flags&2&&C.J(s)
s[4]=q
q=x.cq()
s.$flags&2&&C.J(s)
s[5]=q
q=x.cq()
s.$flags&2&&C.J(s)
s[6]=q
x=x.cq()
s.$flags&2&&C.J(s)
s[7]=x
u=new A.ajN(r,t,n,u)
u.db=m
w.x=u
u.F8(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a50&&n.aSR()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.oH(D.Y.gar(x),0,null)}else{w.y=!1
w.x.a5M()}}else w.r=1
o.a5=w}n=o.a5
n===$&&C.a()
if(!n.w){x=o.an
x===$&&C.a()
if(!n.Ht(0,d,e,x))return null}n=o.an
n===$&&C.a()
return A.dc(n,!1,null,d*m)},
aWQ(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bO
a3===$&&C.a()
w=a3[a1.y1]
v=A.dc(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bdR(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dc(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Vy(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b20(t,v)
else{q=D.i.Z(J.B(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cG(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Vy(a5,o,i+(m&1),x.a,n,v)
i=r>n?1:0
m=m>>>1|i<<7
a3=J.B(v.a,v.d)!==0?1:0
if(r>3)a3=3
else if(r>1)a3=2
h=h<<2|a3
v.d+=16}m=m>>>4
l=l>>>1|i<<7
k=(k<<8|h)>>>0}f=l>>>4
for(e=m,d=0,a0=0;a0<4;a0+=2){a3=4+a0
m=D.i.i5(a4.a,a3)
l=D.i.i5(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Vy(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.B(v.a,v.d)!==0?1:0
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
b20(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
for(x=0;x<4;++x){w=12+x
v=J.B(d.a,d.d+x)+J.B(d.a,d.d+w)
u=4+x
t=8+x
s=J.B(d.a,d.d+u)+J.B(d.a,d.d+t)
r=J.B(d.a,d.d+u)-J.B(d.a,d.d+t)
q=J.B(d.a,d.d+x)-J.B(d.a,d.d+w)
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
u=D.i.Z(v+s,3)
J.cG(e.a,e.d+p,u)
u=D.i.Z(q+r,3)
J.cG(e.a,e.d+(p+16),u)
u=D.i.Z(v-s,3)
J.cG(e.a,e.d+(p+32),u)
u=D.i.Z(q-r,3)
J.cG(e.a,e.d+(p+48),u)
p+=64}},
aMt(d,e){var x,w,v,u,t,s
if(d.hL(e[3])===0)x=d.hL(e[4])===0?2:3+d.hL(e[5])
else if(d.hL(e[6])===0)x=d.hL(e[7])===0?5+d.hL(159):7+2*d.hL(165)+d.hL(145)
else{w=d.hL(e[8])
v=2*w+d.hL(e[9+w])
u=B.aZS[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hL(u[s])
x+=3+D.i.ef(8,v)}return x},
Vy(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hL(p[0])===0)return h
for(;d.hL(p[1])===0;){++h
p=e[B.Q7[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.Q7[x]].a
if(d.hL(p[2])===0){p=w[1]
v=1}else{v=this.aMt(d,p)
p=w[2]}u=B.b7i[h]
t=d.b
t===$&&C.a()
s=d.a64(D.i.Z(t,1))
t=d.b
r=B.Pr[t]
d.b=B.Pn[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cG(i.a,i.d+u,t*q)}return 16},
aWM(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bO
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hL(145)===0
x.b=n
if(!n){if(o.c.hL(156)!==0)w=o.c.hL(128)!==0?1:3
else w=o.c.hL(163)!==0?2:0
n=x.c
n.$flags&2&&C.J(n)
n[0]=w
l.toString
D.Y.j3(l,m,m+4,w)
D.Y.j3(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.b7t[l[j]][w]
q=B.Oc[o.c.hL(r[0])]
for(;q>0;)q=B.Oc[2*q+o.c.hL(r[q])]
w=-q
l.$flags&2&&C.J(l)
l[j]=w}p=u+4
l.toString
D.Y.eb(v,u,p,l,m)
n&2&&C.J(k)
k[t]=w}}if(o.c.hL(142)===0)n=0
else if(o.c.hL(114)===0)n=2
else n=o.c.hL(183)!==0?1:3
x.d=n}}
A.a30.prototype={
ft(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.ex(this.hL(128),w))>>>0
return x},
Eh(d){var x=this.ft(d)
return this.ft(1)===1?-x:x},
hL(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a64(D.i.Z(v*d,8))
if(w.b<=126)w.b_Y()
return x},
a64(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.cq()
r=s.c
r===$&&C.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.cq()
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
if(D.i.mE(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.ex(w,t)
return 1}else{s.b=d
return 0}},
b_Y(){var x,w=this,v=w.b
v===$&&C.a()
x=B.Pr[v]
w.b=B.Pn[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bkx.prototype={
a3X(d,e,f){var x,w=A.cD(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.abU(w,e,f))this.LC(w,e)}},
a3W(d,e,f){var x,w=A.cD(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.abU(w,1,f))this.LC(w,1)}},
ax5(d,e,f){var x,w,v=A.cD(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a3X(v,e,f)}},
ax4(d,e,f){var x,w=A.cD(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a3W(w,e,f)}},
biF(d,e,f,g,h){var x,w,v=A.cD(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.AS(v,e,1,16,f,g,h)}},
bax(d,e,f,g,h){var x,w=A.cD(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.AS(w,1,e,16,f,g,h)}},
AT(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cD(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.abV(h,e,a0,a1))if(this.aaL(h,e,a2))this.LC(h,e)
else{s=J.B(h.a,h.d+x)
r=J.B(h.a,h.d+w)
q=J.B(h.a,h.d+v)
p=J.B(h.a,h.d)
o=J.B(h.a,h.d+e)
n=J.B(h.a,h.d+u)
m=$.cqI()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Z(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Z(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Z(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.pP()[255+s+i]
J.cG(h.a,h.d+x,m)
m=$.pP()[255+r+j]
J.cG(h.a,h.d+w,m)
m=$.pP()[255+q+k]
J.cG(h.a,h.d+v,m)
m=$.pP()[255+p-k]
J.cG(h.a,h.d,m)
m=$.pP()[255+o-j]
J.cG(h.a,h.d+e,m)
m=$.pP()[255+n-i]
J.cG(h.a,h.d+u,m)}h.d+=f}},
AS(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cD(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.abV(k,e,h,i))if(this.aaL(k,e,j))this.LC(k,e)
else{u=J.B(k.a,k.d+x)
t=J.B(k.a,k.d+w)
s=J.B(k.a,k.d)
r=J.B(k.a,k.d+e)
q=3*(s-t)
p=$.cqJ()
o=D.i.Z(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Z(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Z(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.pP()[255+u+l]
J.cG(k.a,k.d+x,o)
o=$.pP()[255+t+m]
J.cG(k.a,k.d+w,o)
o=$.pP()[255+s-n]
J.cG(k.a,k.d,o)
o=$.pP()[255+r-l]
J.cG(k.a,k.d+e,o)}k.d+=f}},
LC(d,e){var x=J.B(d.a,d.d+-2*e),w=-e,v=J.B(d.a,d.d+w),u=J.B(d.a,d.d),t=J.B(d.a,d.d+e),s=3*(u-v)+$.cqI()[1020+x-t],r=$.cqJ(),q=r[112+D.i.k_(D.i.Z(s+4,3),32)],p=r[112+D.i.k_(D.i.Z(s+3,3),32)]
d.m(0,w,$.pP()[255+v+p])
d.m(0,0,$.pP()[255+u-q])},
aaL(d,e,f){var x=J.B(d.a,d.d+-2*e),w=J.B(d.a,d.d+-e),v=J.B(d.a,d.d),u=J.B(d.a,d.d+e),t=$.aLd()
return t[255+x-w]>f||t[255+u-v]>f},
abU(d,e,f){var x=J.B(d.a,d.d+-2*e),w=J.B(d.a,d.d+-e),v=J.B(d.a,d.d),u=J.B(d.a,d.d+e)
return 2*$.aLd()[255+w-v]+$.cqH()[255+x-u]<=f},
abV(d,e,f,g){var x=J.B(d.a,d.d+-4*e),w=J.B(d.a,d.d+-3*e),v=J.B(d.a,d.d+-2*e),u=J.B(d.a,d.d+-e),t=J.B(d.a,d.d),s=J.B(d.a,d.d+e),r=J.B(d.a,d.d+2*e),q=J.B(d.a,d.d+3*e),p=$.aLd(),o=255+v
if(2*p[255+u-t]+$.cqH()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tr(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
for(x=0,w=0,v=0;v<4;++v){u=x+8
t=J.B(d.a,d.d+x)+J.B(d.a,d.d+u)
s=J.B(d.a,d.d+x)-J.B(d.a,d.d+u)
u=x+4
r=D.i.Z(J.B(d.a,d.d+u)*35468,16)
q=x+12
p=D.i.Z(J.B(d.a,d.d+q)*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.Z(J.B(d.a,d.d+u)*85627,16)
q=D.i.Z(J.B(d.a,d.d+q)*35468,16)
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
r=D.i.Z(u*35468,16)
q=j[w+12]
p=D.i.Z(q*85627,16)
o=(r&2147483647)-((r&2147483648)>>>0)-((p&2147483647)-((p&2147483648)>>>0))
u=D.i.Z(u*85627,16)
q=D.i.Z(q*35468,16)
n=(u&2147483647)-((u&2147483648)>>>0)+((q&2147483647)-((q&2147483648)>>>0))
A.Dm(e,l,0,0,t+n)
A.Dm(e,l,1,0,s+o)
A.Dm(e,l,2,0,s-o)
A.Dm(e,l,3,0,t-n);++w
l+=32}},
bim(d,e,f,g){this.tr(e,f)
if(g)this.tr(A.cD(e,null,16),A.cD(f,null,4))},
Jx(d,e){var x,w,v=J.B(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.Dm(e,0,w,x,v)},
ap9(d,e){var x=this,w=null
if(J.B(d.a,d.d)!==0)x.Jx(d,e)
if(J.B(d.a,d.d+16)!==0)x.Jx(A.cD(d,w,16),A.cD(e,w,4))
if(J.B(d.a,d.d+32)!==0)x.Jx(A.cD(d,w,32),A.cD(e,w,128))
if(J.B(d.a,d.d+48)!==0)x.Jx(A.cD(d,w,48),A.cD(e,w,132))}}
A.bkC.prototype={}
A.bkG.prototype={}
A.bkI.prototype={}
A.a3_.prototype={}
A.bkH.prototype={}
A.bky.prototype={}
A.Kn.prototype={}
A.atb.prototype={}
A.atd.prototype={}
A.atc.prototype={}
A.ate.prototype={}
A.a31.prototype={
Hu(){var x,w=this.b
if(w.iy(8)!==47)return!1
x=this.c
x.f=B.tP
x.a=w.iy(14)+1
x.b=w.iy(14)+1
x.d=w.iy(1)!==0
if(w.iy(3)!==0)return!1
return!0},
mQ(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.Hu())return r
x=s.c
s.F8(x.a,x.b,!0)
s.a5M()
w=x.a
s.d=A.ic(r,r,B.aM,0,B.c2,x.b,r,0,4,r,B.aM,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.UQ(w,v,u,u,s.gaXL()))return r
x=x.w
if(x.length!==0){t=A.dc(new C.ch(x),!1,r,0)
x=s.d
x.toString
x.e=A.csu(t)}return s.d},
a5M(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dX(D.cx.gar(x),0,null)
w.cx=v
return!0},
aYC(d){var x,w,v,u=this,t=u.b,s=t.iy(2),r=u.ay,q=D.i.ef(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.ata(B.a5_)
u.ax.push(x)
r=B.bdx[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iy(3)+2
x.e=t
x.d=u.F8(A.Dn(x.b,t),A.Dn(x.c,x.e),!1)
break
case 3:w=t.iy(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.Dn(x.b,v)
x.e=v
x.d=u.F8(w,1,!1)
u.aL1(w,x)
break
case 2:break
default:throw C.t(A.cr("Invalid WebP transform type: "+s))}return!0},
F8(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iy(1)!==0;){t=C.c([u,v],w)
if(!p.aYC(t))throw C.t(A.cr("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iy(1)!==0){s=x.iy(4)
if(!(s>=1&&s<=11))throw C.t(A.cr("Invalid Color Cache"))}else s=0
if(!p.aYq(u,v,s,f))throw C.t(A.cr("Invalid Huffman Codes"))
if(s>0){x=D.i.ef(1,s)
p.r=x
p.w=new A.bkD(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.Dn(u,r)
p.x=r===0?4294967295:D.i.ef(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.UQ(q,u,v,v,null))throw C.t(A.cr("Failed to decode image data."))
p.e=0
return q},
UQ(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fL(a1,a9),a3=D.i.ah(a1,a9),a4=a0.a9g(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.Fs(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.ys()
r=a4.a
o=r[0].x8(u)
n=0
if(o<256){m=r[1].x8(u)
if(u.a>=32)u.ys()
l=A.cLR(r[2].x8(u),o,m,r[3].x8(u))
a1&2&&C.J(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fN(j*506832829>>>0,r)
k&2&&C.J(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.LV(o-256)
g=r[4].x8(u)
if(u.a>=32)u.ys()
f=a0.acH(a9,a0.LV(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.J(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.Fs(a0.Q,a0.z,a0.y,a3,a2)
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
aSR(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aL7(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a5T(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.dc(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Z(J.B(t.a,t.d+s),8)
q.$flags&2&&C.J(q)
q[u+s]=x&255}r.f=d},
aIK(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fL(n,d),l=D.i.ah(n,d),k=o.a9g(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.Fs(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.ys()
x=k.a
v=x[0].x8(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.J(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.Ve(m)
l=0}}else if(v<280){u=o.LV(v-256)
t=x[4].x8(n)
if(n.a>=32)n.ys()
s=o.acH(d,o.LV(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.J(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.Ve(m)}if(j<h&&(l&g)>>>0!==0){w=o.Fs(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.Ve(m)
o.e=j
return!0},
Ve(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dc(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dc(t,!1,null,r*w)
u.ax[0].b5A(w,w+s,x,v)}u.f=d},
aXM(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a5T(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jL(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a5T(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cx.eb(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bcC(q,p,x,w,x,o)}},
aYq(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iy(1)!==0){x=l.b.iy(3)+2
w=A.Dn(d,x)
v=A.Dn(e,x)
u=w*v
t=l.F8(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.J(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kc(k,y.f)
for(p=0;p<k;++p)q[p]=A.cWL()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b3e[n]
if(n===0&&o)m+=D.i.ef(1,f)
if(!l.aYo(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
aYo(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iy(1)!==0){x=y.t
w=C.c([0,0],x)
v=C.c([0,0],x)
u=C.c([0,0],x)
t=o.iy(1)+1
w[0]=o.iy(o.iy(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iy(8)
v[1]=1
u[1]=x}s=e.b4W(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iy(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.b6I[p]]=o.iy(3)
s=this.aYp(r,d,u)
if(s)s=e.ai0(u,d)}return s},
aYp(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cCf()
if(!j.ai0(d,19))return!1
x=this.b
if(x.iy(1)!==0){w=2+x.iy(2+2*x.iy(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.ys()
r=j.x8(x)
if(r<16){q=u+1
v&2&&C.J(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aCQ[p]
n=B.aIv[p]
m=x.iy(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.J(f)
f[u]=l}}}}return!0},
LV(d){var x
if(d<4)return d+1
x=D.i.Z(d-2,1)
return D.i.ef(2+(d&1),x)+this.b.iy(x)+1},
acH(d,e){var x,w
if(e>120)return e-120
else{x=B.b3B[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aL1(d,e){var x,w,v,u,t,s,r=D.i.ef(1,D.i.i5(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dX(D.cx.gar(p),0,null)
w=J.dX(D.cx.gar(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.J(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.J(w)
w[u]=0}e.d=q
return!0},
Fs(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Z(h,f)+D.i.Z(g,f)]},
a9g(d,e){var x=this,w=x.Fs(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.ajN.prototype={
b9N(d){return this.aL7(d)}}
A.at9.prototype={
ao_(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fN(x[0],v)+((x[1]&B.xR[v])>>>0)*(B.xR[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fN(x[1],v-32)}return w},
iy(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.ao_()
x=B.xR[d]
w.a+=d
w.ys()
return(v&x)>>>0}else throw C.t(A.cr("Not enough data in input."))},
ys(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.B(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.J(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bkD.prototype={}
A.Ko.prototype={
P(){return"VP8LImageTransformType."+this.b}}
A.ata.prototype={
bcC(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b44(h,i,i+(e-d)*s)
break
case 0:t.bg8(d,e,h,i)
if(e!==t.c){x=i-s
D.cx.eb(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.b5B(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.Dn(s,t.e)
u=i+w*s-v
D.cx.eb(h,u,u+v,f,i)
t.aiF(d,e,f,u,h,i)}else t.aiF(d,e,f,g,h,i)
break}},
b5A(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.i5(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ef(1,r)-1
w=D.i.ef(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.B(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cG(g.a,g.d,r>>>8&255);++g.d
u=D.i.Z(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.B(f.a,f.d);++f.d
r=o[s]
J.cG(g.a,g.d,r>>>8&255);++g.d}},
aiF(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.i5(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ef(1,p)-1
w=D.i.ef(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.J(h)
h[i]=q
u=D.i.i5(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.J(h)
h[i]=q}},
b5B(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ef(1,e)-1,a0=A.Dn(f,e),a1=D.i.Z(a2,g.e)*a0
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
o=$.oG()
o.$flags&2&&C.J(o)
o[0]=p
p=$.pR()
n=p[0]
o[0]=q
m=p[0]
l=$.aLf()
l.$flags&2&&C.J(l)
l[0]=n*m
k=$.cqM()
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
bg8(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bkE(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bkE(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ef(1,w)-1
u=A.Dn(n,w)
t=D.i.Z(d,o.e)*u
for(s=d;s<e;){A.bkE(f,g,f[g-n])
r=t+1
q=$.cGQ[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cGQ[o.d[r]>>>8&15]
r=p}w=g+x
A.bkE(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b44(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.J(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.blq.prototype={
gea(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
Ht(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.gea())return!1
x=B.bek[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.Y.eb(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aIK(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.UQ(s,t.a,t.b,w,u.gb9M())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aJw(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aJw(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a39.prototype={
aEb(d,e){var x=this,w=d.cq()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.ajO.prototype={}
A.aj2.prototype={
Yz(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.Y.j3(w.a,0,128,255)
return!0},
ai0(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.Yz(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.U_(w,0,0)}u=new Int32Array(e)
if(!s.aS8(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.U_(v,u[v],t))return!1}return s.f===s.e},
b4W(d,e,f,g,h){var x,w,v,u=this
if(!u.Yz(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.U_(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
x8(d){var x,w,v=this,u=d.ao_(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.abY(x))
d.a=t
return v.d[x<<1>>>0]},
U_(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.adE(e,f)
for(w=D.i.ex(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.ex(r,f))>>>0
u&2&&C.J(v)
v[q]=d
s&2&&C.J(t)
t[q]=f}}else x=l.adE(D.i.mE(e,f-7),7)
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
o+=t[s]+(D.i.mE(e,n)&1);--p
if(p===0){v&2&&C.J(w)
w[x]=o}}if(l.aUB(o))l.aUC(o,0)
else if(l.abY(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.J(w)
w[o<<1>>>0]=d
return!0},
adE(d,e){return D.i.fN((B.Rt[d&15]<<4|B.Rt[D.i.Z(d,4)])>>>0,8-e)},
aUC(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.J(x)
x[(d<<1>>>0)+1]=e},
abY(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aUB(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aS8(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.XF.prototype={
h(d,e){return this.a[e]}}
A.Rn.prototype={
P(){return"WebPFormat."+this.b}}
A.atv.prototype={
gbZ(d){return this.a},
gbP(d){return this.b}}
A.ajP.prototype={}
A.atu.prototype={
D6(d){var x=A.dc(d,!1,null,0)
this.b=x
if(!this.a9d(x))return!1
return!0},
k5(d){var x,w=this,v=null,u=A.dc(d,!1,v,0)
w.b=u
if(!w.a9d(u))return v
u=new A.ajP(B.nw,C.c([],y.J))
w.a=u
x=w.b
x.toString
if(!w.ah3(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cuY(x,u).Hu())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cuW(x,u).Hu())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cr("Unknown format for WebP"))}},
jk(d){var x,w,v,u,t=this,s=t.b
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
return t.a7K(s.xW(x,w),d)}w=x.f
if(w===B.tP){u=s.xW(x.ch,x.ay)
s=t.a
s.toString
return A.cuY(u,s).mQ(0)}else if(w===B.B_){u=s.xW(x.ch,x.ay)
s=t.a
s.toString
return A.cuW(u,s).mQ(0)}return null},
l6(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.k5(e)==null)return o
x=p.a.e
if(!x)return p.jk(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jk(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.gnQ()
q=t.a
q=q==null?o:q.gdq()
if(q==null)q=B.aM
v=A.ic(o,o,q,t.y,B.c2,x,o,0,r,o,B.aM,s,!1)
w=v}else{w=A.Bu(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mf(0,o)}}A.cwu(w,t,B.ux,o,o,f.a,f.b,o,o,o,o)
v.m9(w)}return v},
a7K(d,e){var x,w,v,u=null,t=C.c([],y.J),s=new A.ajP(B.nw,t)
if(!this.ah3(d,s))return u
if(s.f===B.nw)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.a7K(d.xW(t,x),e)}else{v=d.xW(s.ch,s.ay)
t=s.f
if(t===B.tP)return A.cuY(v,s).mQ(0)
else if(t===B.B_)return A.cuW(v,s).mQ(0)}return u},
a9d(d){if(d.iA(4)!=="RIFF")return!1
d.a9()
if(d.iA(4)!=="WEBP")return!1
return!0},
ah3(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iA(4)
u=d.a9()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aMZ(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.B_
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.tP
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.av(s)
o=p.gv(s)
p=p.gv(s)
s=new A.mm(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bSw
n=d.a9()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Fd(s)
d.aq()
break
case"ANMF":if(!this.aLW(d,e,u))return!1
break
case"ICCP":e.toString
m=d.ip(u)
d.d=d.d+(m.c-m.d)
m.fY()
break
case"EXIF":e.toString
e.w=d.iA(u)
break
case"XMP ":e.toString
d.iA(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.nw},
aMZ(d,e){var x,w,v,u,t=d.cq()
if((t&192)!==0)return!1
x=D.i.Z(t,4)
w=D.i.Z(t,1)
if((t&1)!==0)return!1
if(d.pR()!==0)return!1
v=d.pR()
u=d.pR()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aLW(d,e,f){var x,w=d.pR(),v=d.pR()
d.pR()
d.pR()
x=new A.ajO(w*2,v*2,d.pR())
x.aEb(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.aZI.prototype={
P(){return"IccProfileCompression."+this.b}}
A.XR.prototype={
b5J(){var x,w=this
if(w.b===B.ww)return w.c
x=B.uV.akv(w.c,null)
w.c=x
w.b=B.ww
return x}}
A.aic.prototype={
P(){return"FrameType."+this.b}}
A.nP.prototype={
gjo(){var x=this.x
return x===$?this.x=C.c([],y.g):x},
aDH(d,e,f,g){var x,w,v,u=this,t=d.gdq(),s=d.gnQ(),r=d.a
u.a7v(g,e,t,s,r==null?null:r.geC())
t=d.b
if(t!=null)u.b=C.kd(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.kd(t,s,s)}u.gjo().push(u)
if(!f){x=d.gjo().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.m9(A.O3((v===$?d.x=C.c([],t):v)[w],e,!1,g))}}},
aDG(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.kd(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.kd(s,x,x)}t.gjo().push(t)
if(!e&&d.gjo().length>1){w=d.gjo().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.m9(A.Bu((u===$?d.x=C.c([],s):u)[v],!1,!1))}}},
m9(d){var x=this
if(d==null)d=A.Bu(x,!0,!0)
d.z=x.gjo().length
if(D.h.gaK(x.gjo())!==d)x.gjo().push(d)
return d},
BD(){return this.m9(null)},
a7v(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hG(d*g/8)
w=new A.O7($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hG(d/8)
w=new A.O7($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hG(d*(g<<1>>>0)/8)
w=new A.O9($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hG(d/4)
w=new A.O9($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hG(d*1.5):D.k.hG(d/2)
w=new A.Ob($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hG(d/2)
w=new A.Ob($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cCz(d,e,g)
else v.a=new A.Oc(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.O8(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.O8(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.cXl(d,e,g)
break
case 6:v.a=new A.Y_(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.XY(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.XZ(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.cXj(d,e,g)
break
case 10:v.a=A.cXk(d,e,g)
break
case 11:v.a=new A.XX(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gbZ(0)+", "+x.gbP(0)+", "+x.gdq().b+", "+x.gnQ()+")"},
gbZ(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbP(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdq(){var x=this.a
x=x==null?null:x.gdq()
return x==null?B.aM:x},
grV(){var x=this.e
return x==null?this.e=new A.Nr(C.O(y.N,y.P)):x},
aw1(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gae(d){var x=this.a
return x.gae(x)},
gar(d){var x=this.a
x=x==null?null:x.gar(x)
if(x==null)x=D.Y.gar(new Uint8Array(0))
return x},
fY(){var x=this.a
x=x==null?null:J.jn(x.gar(x))
return x==null?J.jn(this.gar(0)):x},
gnQ(){var x=this.a
x=x==null?null:x.geC()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goB(){var x=this.a
return(x==null?null:x.geC())!=null},
glx(){var x=this.a
x=x==null?null:x.glx()
return x==null?0:x},
amp(d,e){return d>=0&&e>=0&&d<this.gbZ(0)&&e<this.gbP(0)},
mC(d,e,f,g){var x=this.a
x=x==null?null:x.mC(d,e,f,g)
if(x==null)x=new A.xG(new Uint8Array(0))
return x},
dS(d,e,f){var x=this.a
x=x==null?null:x.dS(d,e,f)
return x==null?new A.fa():x},
mD(d,e){return this.dS(d,e,null)},
jJ(d,e){if(d<0||d>=this.gbZ(0)||e<0||e>=this.gbP(0))return new A.fa()
return this.dS(d,e,null)},
auV(d,e,f){switch(f.a){case 0:return this.jJ(D.k.H(d),D.k.H(e))
case 1:case 3:return this.auW(d,e)
case 2:return this.auU(d,e)}},
auW(d,e){var x,w,v,u,t,s,r=this,q=D.k.H(d),p=q-(d>=0?0:1),o=p+1
q=D.k.H(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b_x(d-p,e-x)
v=r.jJ(p,x)
u=w>=r.gbP(0)?v:r.jJ(p,w)
t=o>=r.gbZ(0)?v:r.jJ(o,x)
s=o>=r.gbZ(0)||w>=r.gbP(0)?v:r.jJ(o,w)
return r.mC(q.$4(v.gaC(v),t.gaC(t),u.gaC(u),s.gaC(s)),q.$4(v.gaS(),t.gaS(),u.gaS(),s.gaS()),q.$4(v.gaT(v),t.gaT(t),u.gaT(u),s.gaT(s)),q.$4(v.gaP(v),t.gaP(t),u.gaP(u),s.gaP(s)))},
auU(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.H(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.H(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b_w()
r=c4.jJ(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jJ(c7,w)
n=q?r:c4.jJ(c6,w)
m=w<0
l=m||c8>=c4.gbZ(0)?r:c4.jJ(c8,w)
k=c9>=c4.gbZ(0)||m?r:c4.jJ(c9,w)
j=c5.$5(t,o.gaC(o),n.gaC(n),l.gaC(l),k.gaC(k))
i=c5.$5(t,o.gaS(),n.gaS(),l.gaS(),k.gaS())
h=c5.$5(t,o.gaT(o),n.gaT(n),l.gaT(l),k.gaT(k))
g=c5.$5(t,o.gaP(o),n.gaP(n),l.gaP(l),k.gaP(k))
f=q?r:c4.jJ(c7,x)
e=c8>=c4.gbZ(0)?r:c4.jJ(c8,x)
d=c9>=c4.gbZ(0)?r:c4.jJ(c9,x)
a0=c5.$5(t,f.gaC(f),r.gaC(r),e.gaC(e),d.gaC(d))
a1=c5.$5(t,f.gaS(),r.gaS(),e.gaS(),d.gaS())
a2=c5.$5(t,f.gaT(f),r.gaT(r),e.gaT(e),d.gaT(d))
a3=c5.$5(t,f.gaP(f),r.gaP(r),e.gaP(e),d.gaP(d))
a4=!p||v>=c4.gbP(0)?r:c4.jJ(c7,v)
a5=v>=c4.gbP(0)?r:c4.jJ(c6,v)
a6=c8>=c4.gbZ(0)||v>=c4.gbP(0)?r:c4.jJ(c8,v)
a7=c9>=c4.gbZ(0)||v>=c4.gbP(0)?r:c4.jJ(c9,v)
a8=c5.$5(t,a4.gaC(a4),a5.gaC(a5),a6.gaC(a6),a7.gaC(a7))
a9=c5.$5(t,a4.gaS(),a5.gaS(),a6.gaS(),a7.gaS())
b0=c5.$5(t,a4.gaT(a4),a5.gaT(a5),a6.gaT(a6),a7.gaT(a7))
b1=c5.$5(t,a4.gaP(a4),a5.gaP(a5),a6.gaP(a6),a7.gaP(a7))
b2=!p||u>=c4.gbP(0)?r:c4.jJ(c7,u)
b3=u>=c4.gbP(0)?r:c4.jJ(c6,u)
b4=c8>=c4.gbZ(0)||u>=c4.gbP(0)?r:c4.jJ(c8,u)
b5=c9>=c4.gbZ(0)||u>=c4.gbP(0)?r:c4.jJ(c9,u)
b6=c5.$5(t,b2.gaC(b2),b3.gaC(b3),b4.gaC(b4),b5.gaC(b5))
b7=c5.$5(t,b2.gaS(),b3.gaS(),b4.gaS(),b5.gaS())
b8=c5.$5(t,b2.gaT(b2),b3.gaT(b3),b4.gaT(b4),b5.gaT(b5))
b9=c5.$5(t,b2.gaP(b2),b3.gaP(b3),b4.gaP(b4),b5.gaP(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.mC(D.k.H(c0),D.k.H(c1),D.k.H(c2),D.k.H(c3))},
tC(d,e,f){var x
if(y.C.b(f))if(f.geO(f).geC()!=null)if(this.goB()){x=this.a
if(x!=null)x.eK(d,e,f.ge1(f),0,0)
return}x=this.a
if(x!=null)x.jL(d,e,f.gaC(f),f.gaS(),f.gaT(f),f.gaP(f))},
gcg(){var x=this.a
x=x==null?null:x.gcg()
return x==null?0:x},
mf(d,e){var x=this.a
return x==null?null:x.mf(0,e)},
au(d){return this.mf(0,null)},
ZE(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdq()
if(a6==null)a6=a2.gnQ()
x=B.YL.h(0,a4)
w=!1
if(a4===a2.gdq())if(a6===a2.gnQ()){v=a2.a
w=(v==null?a3:v.geC())==null}if(w)return A.Bu(a2,!1,!1)
for(w=a2.gjo(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.ag)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.WG(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.XR(l,k,new Uint8Array(m.subarray(0,C.uI(0,a3,m.length))))}l=q.w
k=q.r
j=A.ic(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aM,n,!1)
p=q.d
j.d=p!=null?C.kd(p,u,u):a3
if(s!=null)s.m9(j)
else s=j
p=j.a
i=p==null?a3:p.geC()
p=j.a
p=p==null?a3:p.geC()
h=p==null?a3:p.gdq()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.fa()
for(p=j.a,p=p.gae(p),e=a3,d=0;p.B();){a0=p.gW(p)
a1=A.cLR(D.k.ez(f.ghJ()*255),D.k.ez(f.ghy()*255),D.k.ez(f.ghF()*255),0)
if(g.aI(0,a1)){o=g.h(0,a1)
o.toString
a0.se1(0,o)}else{g.m(0,a1,d)
a0.se1(0,d)
e=A.pK(f,x,h,a6,e)
i.nY(d,e.gaC(e),e.gaS(),e.gaT(e));++d}f.B()}}else{f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.fa()
for(p=j.a,p=p.gae(p);p.B();){A.pK(f,x,a3,a3,p.gW(p))
f.B()}}if(a5)break}s.toString
return s},
mg(d){return this.ZE(d,!1,null)},
ZC(d){return this.ZE(null,!1,d)},
b4h(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dq(d,d.r,d.e,C.I(d).i("dq<1>"));x.B();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aIh(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.d4?w:256
return new A.tY(new Uint8Array(x*f),x,f)
case 4:x=d===B.d4?w:256
return new A.anO(new Uint16Array(x*f),x,f)
case 5:x=d===B.d4?w:256
return new A.a_2(new Uint32Array(x*f),x,f)
case 6:x=d===B.d4?w:256
return new A.anM(new Int8Array(x*f),x,f)
case 7:x=d===B.d4?w:256
return new A.anK(new Int16Array(x*f),x,f)
case 8:x=d===B.d4?w:256
return new A.anL(new Int32Array(x*f),x,f)
case 9:x=d===B.d4?w:256
return new A.anH(new Uint16Array(x*f),x,f)
case 10:x=d===B.d4?w:256
return new A.anI(new Float32Array(x*f),x,f)
case 11:x=d===B.d4?w:256
return new A.anJ(new Float64Array(x*f),x,f)}}}
A.mi.prototype={
geC(){return null}}
A.O5.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cv(w))
return new A.O5(w,x.a,x.b,x.c)},
gdq(){return B.hK},
gar(d){return D.dy.gar(this.d)},
glx(){return 16},
gpS(){return this.a*this.c*2},
gae(d){return A.ctN(this)},
nW(d,e,f,g,h){return A.u2(A.ctN(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 1},
gpG(){return!0},
mC(d,e,f,g){var x=new Uint16Array(4),w=new A.Mv(x)
x[0]=A.hl(d)
x[1]=A.hl(e)
x[2]=A.hl(f)
x[3]=A.hl(g)
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.It)||f.d!==this)f=A.ctN(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=A.hl(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hl(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=A.hl(g)
if(x>2)v[w+2]=A.hl(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hl(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=A.hl(g)
if(x>2){v[w+2]=A.hl(h)
if(x>3)v[w+3]=A.hl(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.O6.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cv(w))
return new A.O6(w,x.a,x.b,x.c)},
gdq(){return B.iJ},
gar(d){return D.hf.gar(this.d)},
glx(){return 32},
gae(d){return A.ctO(this)},
nW(d,e,f,g,h){return A.u2(A.ctO(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 1},
gpS(){return this.a*this.c*4},
gpG(){return!0},
mC(d,e,f,g){var x=new Float32Array(4),w=new A.Mw(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.Iu)||f.d!==this)f=A.ctO(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=f},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.XX.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cv(w))
return new A.XX(w,x.a,x.b,x.c)},
gdq(){return B.k8},
gar(d){return D.hg.gar(this.d)},
gv(d){return this.d.byteLength},
glx(){return 64},
gae(d){return A.ctP(this)},
nW(d,e,f,g,h){return A.u2(A.ctP(this),e,f,g,h)},
gcg(){return 1},
gpS(){return this.a*this.c*8},
gpG(){return!0},
mC(d,e,f,g){var x=new Float64Array(4),w=new A.Mx(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.Iv)||f.d!==this)f=A.ctP(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=f},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.J(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.XY.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cv(w))
return new A.XY(w,x.a,x.b,x.c)},
gdq(){return B.ka},
gar(d){return D.jb.gar(this.d)},
gae(d){return A.ctQ(this)},
nW(d,e,f,g,h){return A.u2(A.ctQ(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 32767},
gpG(){return!0},
glx(){return 16},
gpS(){return this.a*this.c*2},
mC(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Int16Array(4),s=new A.My(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.Iw)||f.d!==this)f=A.ctQ(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.XZ.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cv(w))
return new A.XZ(w,x.a,x.b,x.c)},
gdq(){return B.kb},
gar(d){return D.df.gar(this.d)},
glx(){return 32},
gpS(){return this.a*this.c*4},
gae(d){return A.ctR(this)},
nW(d,e,f,g,h){return A.u2(A.ctR(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 2147483647},
gpG(){return!0},
mC(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Int32Array(4),s=new A.Mz(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.Ix)||f.d!==this)f=A.ctR(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.Y_.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cv(w))
return new A.Y_(w,x.a,x.b,x.c)},
gdq(){return B.k9},
gar(d){return D.jc.gar(this.d)},
gpS(){return this.a*this.c},
gae(d){return A.ctS(this)},
nW(d,e,f,g,h){return A.u2(A.ctS(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 127},
gpG(){return!0},
glx(){return 8},
mC(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Int8Array(4),s=new A.MA(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.Iy)||f.d!==this)f=A.ctS(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.J(w)
w[e*(this.a*x)+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.O7.prototype={
bj4(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cQ()
this.d=x},
pi(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cv(v))}x=w.f
x=x==null?null:x.dT(0)
return new A.O7(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.fA},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?1:x},
gpG(){return!1},
gar(d){var x=this.d
x===$&&C.a()
return D.Y.gar(x)},
glx(){return 1},
gae(d){return A.a_n(this)},
nW(d,e,f,g,h){return A.u2(A.a_n(this),e,f,g,h)},
mC(d,e,f,g){var x=new A.MC(4,0)
x.hA(D.k.H(d),D.k.H(e),D.k.H(f),D.k.H(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.Iz)||f.f!==this)f=A.a_n(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_n(w):x).fS(0,d,e)
w.r.jP(0,f)},
eK(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_n(w):x).fS(0,d,e)
w.r.jM(f,g,h)},
jL(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_n(w):x).fS(0,d,e)
w.r.hA(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){},
gpS(){return this.e},
geC(){return this.f}}
A.O8.prototype={
pi(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cv(v))
x=w.e
x=x==null?null:x.dT(0)
return new A.O8(v,x,w.a,w.b,w.c)},
gdq(){return B.d4},
gar(d){return D.dy.gar(this.d)},
glx(){return 16},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?65535:x},
gpS(){return this.a*this.c*2},
gae(d){return A.ctT(this)},
nW(d,e,f,g,h){return A.u2(A.ctT(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpG(){return!0},
mC(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Uint16Array(4),s=new A.MD(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IA)||f.d!==this)f=A.ctT(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){},
geC(){return this.e}}
A.O9.prototype={
bj5(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cQ()
this.d=x},
pi(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cv(v))}x=w.f
x=x==null?null:x.dT(0)
return new A.O9(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.h8},
glx(){return 2},
gar(d){var x=this.d
x===$&&C.a()
return D.Y.gar(x)},
gae(d){return A.a_o(this)},
nW(d,e,f,g,h){return A.u2(A.a_o(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?3:x},
gpG(){return!1},
mC(d,e,f,g){var x=new A.ME(4,0)
x.hA(D.k.H(d),D.k.H(e),D.k.H(f),D.k.H(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IB)||f.f!==this)f=A.a_o(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_o(w):x).fS(0,d,e)
w.r.jQ(0,f)},
eK(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_o(w):x).fS(0,d,e)
w.r.jM(f,g,h)},
jL(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_o(w):x).fS(0,d,e)
w.r.hA(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){},
gpS(){return this.e},
geC(){return this.f}}
A.Oa.prototype={
pi(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cv(w))
return new A.Oa(w,x.a,x.b,x.c)},
gdq(){return B.iK},
gar(d){return D.cx.gar(this.d)},
gpS(){return this.a*this.c*4},
glx(){return 32},
gcg(){return 4294967295},
gae(d){return A.ctU(this)},
nW(d,e,f,g,h){return A.u2(A.ctU(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpG(){return!0},
mC(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new Uint32Array(4),s=new A.MF(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IC)||f.d!==this)f=A.ctU(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.J(w)
w[e*this.a*x+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){}}
A.Ob.prototype={
bj6(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cQ()
this.d=x},
pi(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cv(v))}x=w.f
x=x==null?null:x.dT(0)
return new A.Ob(v,w.e,x,w.a,w.b,w.c)},
gdq(){return B.h9},
gar(d){var x=this.d
x===$&&C.a()
return D.Y.gar(x)},
gae(d){return A.a_p(this)},
nW(d,e,f,g,h){return A.u2(A.a_p(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?15:x},
gpG(){return!1},
glx(){return 4},
mC(d,e,f,g){var x=D.k.H(d),w=D.k.H(e),v=D.k.H(f),u=D.k.H(g),t=new A.MG(4,new Uint8Array(2))
t.hA(x,w,v,u)
x=t
return x},
dS(d,e,f){if(f==null||!(f instanceof A.ID)||f.e!==this)f=A.a_p(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_p(w):x).fS(0,d,e)
w.r.jR(0,f)},
eK(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_p(w):x).fS(0,d,e)
w.r.jM(f,g,h)},
jL(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a_p(w):x).fS(0,d,e)
w.r.hA(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){},
gpS(){return this.e},
geC(){return this.f}}
A.Oc.prototype={
pi(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cv(v))
x=w.e
x=x==null?null:x.dT(0)
return new A.Oc(v,x,w.a,w.b,w.c)},
gdq(){return B.aM},
gar(d){return D.Y.gar(this.d)},
gpS(){return this.a*this.c},
glx(){return 8},
gae(d){return A.b93(this)},
nW(d,e,f,g,h){return A.u2(A.b93(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?255:x},
gpG(){return!1},
mC(d,e,f,g){var x=A.cTk(D.k.H(D.k.aQ(d,0,255)),D.k.H(D.k.aQ(e,0,255)),D.k.H(D.k.aQ(f,0,255)),D.k.H(D.k.aQ(g,0,255)))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IE)||f.d!==this)f=A.b93(this)
f.fS(0,d,e)
return f},
mD(d,e){return this.dS(d,e,null)},
lo(d,e,f){var x=this.c,w=this.d,v=D.k.H(f)
w.$flags&2&&C.J(w)
w[e*(this.a*x)+d*x]=v},
eK(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2)v[w+2]=D.k.H(h)}},
jL(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.H(f)
v.$flags&2&&C.J(v)
v[w]=u
if(x>1){v[w+1]=D.k.H(g)
if(x>2){v[w+2]=D.k.H(h)
if(x>3)v[w+3]=D.k.H(i)}}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.pK(e,l,B.aM,l,l),j=m.c
if(j===1){x=k==null?0:D.i.aQ(C.ca(k.gaC(k)),0,255)
j=m.d
D.Y.j3(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.aQ(C.ca(k.gaC(k)),0,255)
w=j?0:D.i.aQ(C.ca(k.gaS()),0,255)
v=J.cyU(D.Y.gar(m.d),0,null)
D.dy.j3(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.aQ(C.ca(k.gaC(k)),0,255)
w=j?0:D.i.aQ(C.ca(k.gaS()),0,255)
u=j?0:D.i.aQ(C.ca(k.gaT(k)),0,255)
t=j?0:D.i.aQ(C.ca(k.gaP(k)),0,255)
s=J.oH(D.Y.gar(m.d),0,null)
D.cx.j3(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.aQ(C.ca(k.gaC(k)),0,255)
w=j?0:D.i.aQ(C.ca(k.gaS()),0,255)
u=j?0:D.i.aQ(C.ca(k.gaT(k)),0,255)
for(r=A.b93(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.B();){if(q){o=r.c
n=D.k.H(D.i.aQ(x,0,255))
p&2&&C.J(j)
j[o]=n}r.saS(w)
r.saT(0,u)}}},
geC(){return this.e}}
A.ajQ.prototype={
P(){return"Interpolation."+this.b}}
A.b85.prototype={}
A.anH.prototype={
dT(d){return new A.anH(new Uint16Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.dy.gar(this.c)},
gdq(){return B.hK},
gcg(){return 1},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hl(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hl(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=A.hl(f)
if(v>2)x[d+2]=A.hl(g)}},
nV(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
lV(d){var x=this.c[d*this.b],w=$.i9
return(w!=null?w:A.j8())[x]},
lT(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.i9
return(x!=null?x:A.j8())[w]},
lS(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.i9
return(x!=null?x:A.j8())[w]},
n5(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.i9
return(x!=null?x:A.j8())[w]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.anI.prototype={
dT(d){return new A.anI(new Float32Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.hf.gar(this.c)},
gdq(){return B.iJ},
gcg(){return 1},
eG(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.J(x)
x[e*w+f]=g}},
nY(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.J(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.anJ.prototype={
dT(d){return new A.anJ(new Float64Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.hg.gar(this.c)},
gdq(){return B.k8},
gcg(){return 1},
eG(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.J(x)
x[e*w+f]=g}},
nY(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.J(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.anK.prototype={
dT(d){return new A.anK(new Int16Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.jb.gar(this.c)},
gdq(){return B.ka},
gcg(){return 32767},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.anL.prototype={
dT(d){return new A.anL(new Int32Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.df.gar(this.c)},
gdq(){return B.kb},
gcg(){return 2147483647},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.anM.prototype={
dT(d){return new A.anM(new Int8Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.jc.gar(this.c)},
gdq(){return B.k9},
gcg(){return 127},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.anO.prototype={
dT(d){return new A.anO(new Uint16Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.dy.gar(this.c)},
gdq(){return B.d4},
gcg(){return 65535},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.a_2.prototype={
dT(d){return new A.a_2(new Uint32Array(C.cv(this.c)),this.a,this.b)},
gar(d){return D.cx.gar(this.c)},
gdq(){return B.iK},
gcg(){return 4294967295},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){return this.c[d*this.b]},
lT(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
lS(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
n5(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.tY.prototype={
dT(d){return A.cEd(this)},
gar(d){return D.Y.gar(this.c)},
gdq(){return B.aM},
gcg(){return 255},
eG(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.H(g)
x.$flags&2&&C.J(x)
x[e*v+f]=w}},
nY(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.k.H(f)
if(v>2)x[d+2]=D.k.H(g)}},
Ks(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.H(e)
x.$flags&2&&C.J(x)
x[d]=w
if(v>1){x[d+1]=D.i.H(f)
if(v>2){x[d+2]=D.i.H(g)
if(v>3)x[d+3]=D.i.H(h)}}},
nV(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
lV(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
lT(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
lS(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
n5(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rd(d,e){return this.eG(0,d,0,e)},
rb(d,e){return this.eG(0,d,1,e)},
ra(d,e){return this.eG(0,d,2,e)},
r9(d,e){return this.eG(0,d,3,e)}}
A.It.prototype={
dT(d){var x=this
return new A.It(x.a,x.b,x.c,x.d)},
gdq(){return B.hK},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 1},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hl(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hl(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saS(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hl(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaT(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saT(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hl(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaP(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.i9
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saP(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaS()
u=u.d
w=this.c
v=A.hl(x)
u.$flags&2&&C.J(u)
u[w+3]=v}},
ghJ(){return this.gaC(0)/1},
shJ(d){this.saC(0,d)},
ghy(){return this.gaS()/1},
shy(d){this.saS(d)},
ghF(){return this.gaT(0)/1},
shF(d){this.saT(0,d)},
ghO(){return this.gaP(0)/1},
shO(d){this.saP(0,d)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
if(x.d.c>0){x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))}},
jM(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hl(d)
u.$flags&2&&C.J(u)
u[x]=w
if(t>1){u[v.c+1]=A.hl(e)
if(t>2)u[v.c+2]=A.hl(f)}}},
hA(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hl(d)
u.$flags&2&&C.J(u)
u[x]=w
if(t>1){u[v.c+1]=A.hl(e)
if(t>2){u[v.c+2]=A.hl(f)
if(t>3)u[v.c+3]=A.hl(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.It){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.Iu.prototype={
dT(d){var x=this
return new A.Iu(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 1},
gdq(){return B.iJ},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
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
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x]=e}},
gaS(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saS(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+1]=d}},
gaT(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saT(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+2]=e}},
gaP(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saP(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+3]=e}},
ghJ(){return this.gaC(0)/1},
shJ(d){this.saC(0,d)},
ghy(){return this.gaS()/1},
shy(d){this.saS(d)},
ghF(){return this.gaT(0)/1},
shF(d){this.saT(0,d)},
ghO(){return this.gaP(0)/1},
shO(d){this.saP(0,d)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hA(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iu){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.Iv.prototype={
dT(d){var x=this
return new A.Iv(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 1},
gdq(){return B.k8},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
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
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x]=e}},
gaS(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saS(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+1]=d}},
gaT(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saT(d,e){var x,w=this.d
if(w.c>2){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+2]=e}},
gaP(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saP(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.J(w)
w[x+3]=e}},
ghJ(){return this.gaC(0)/1},
shJ(d){this.saC(0,d)},
ghy(){return this.gaS()/1},
shy(d){this.saS(d)},
ghF(){return this.gaT(0)/1},
shF(d){this.saT(0,d)},
ghO(){return this.gaP(0)/1},
shO(d){this.saP(0,d)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hA(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.J(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iv){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.Iw.prototype={
dT(d){var x=this
return new A.Iw(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 32767},
gdq(){return B.ka},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saS(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaT(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saT(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaP(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saP(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghJ(){return this.gaC(0)/32767},
shJ(d){this.saC(0,d*32767)},
ghy(){return this.gaS()/32767},
shy(d){this.saS(d*32767)},
ghF(){return this.gaT(0)/32767},
shF(d){this.saT(0,d*32767)},
ghO(){return this.gaP(0)/32767},
shO(d){this.saP(0,d*32767)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hA(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iw){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.Ix.prototype={
dT(d){var x=this
return new A.Ix(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 2147483647},
gdq(){return B.kb},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saS(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaT(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saT(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaP(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saP(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghJ(){return this.gaC(0)/2147483647},
shJ(d){this.saC(0,d*2147483647)},
ghy(){return this.gaS()/2147483647},
shy(d){this.saS(d*2147483647)},
ghF(){return this.gaT(0)/2147483647},
shF(d){this.saT(0,d*2147483647)},
ghO(){return this.gaP(0)/2147483647},
shO(d){this.saP(0,d*2147483647)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hA(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ix){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.Iy.prototype={
dT(d){var x=this
return new A.Iy(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 127},
gdq(){return B.k9},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saS(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaT(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saT(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaP(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saP(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghJ(){return this.gaC(0)/127},
shJ(d){this.saC(0,d*127)},
ghy(){return this.gaS()/127},
shy(d){this.saS(d*127)},
ghF(){return this.gaT(0)/127},
shF(d){this.saT(0,d*127)},
ghO(){return this.gaP(0)/127},
shO(d){this.saP(0,d*127)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hA(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iy){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.b92.prototype={
B(){var x=this,w=x.a
if(w.gi0(w)+1>x.d){w.fS(0,x.b,w.gik(w)+1)
return w.gik(w)<=x.e}return w.B()},
gW(d){return this.a}}
A.Iz.prototype={
dT(d){var x=this
return new A.Iz(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geC(){return this.f.f},
gcg(){return this.f.gcg()},
gdq(){return B.fA},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.f
w=f*x.e
v.e=w
x=e*x.c
v.c=w+D.i.Z(x,3)
v.d=x&7},
gW(d){return this},
B(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0;++w.c
w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+D.i.Z(v,3)}v=w.c
u=u.d
u===$&&C.a()
return v<u.byteLength},
WR(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fN(x[w],v)&1},
o5(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.WR(0,d):0
else x=w.nV(0,this.WR(0,0),d)
return x},
jP(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aQ(D.k.H(e),0,1)
s=B.b53[w]
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.o5(e)},
m(d,e,f){return this.jP(e,f)},
ge1(d){return this.WR(0,0)},
se1(d,e){this.jP(0,e)},
gaC(d){return this.o5(0)},
saC(d,e){this.jP(0,e)},
gaS(){return this.o5(1)},
saS(d){this.jP(1,d)},
gaT(d){return this.o5(2)},
saT(d,e){this.jP(2,e)},
gaP(d){return this.o5(3)},
saP(d,e){this.jP(3,e)},
ghJ(){return this.o5(0)/this.f.gcg()},
shJ(d){this.jP(0,d*this.f.gcg())},
ghy(){return this.o5(1)/this.f.gcg()},
shy(d){this.jP(1,d*this.f.gcg())},
ghF(){return this.o5(2)/this.f.gcg()},
shF(d){this.jP(2,d*this.f.gcg())},
ghO(){return this.o5(3)/this.f.gcg()},
shO(d){this.jP(3,d*this.f.gcg())},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.jP(0,e.gaC(e))
x.jP(1,e.gaS())
x.jP(2,e.gaT(e))
x.jP(3,e.gaP(e))},
jM(d,e,f){var x=this,w=x.f.c
if(w>0){x.jP(0,d)
if(w>1){x.jP(1,e)
if(w>2)x.jP(2,f)}}},
hA(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jP(0,d)
if(w>1){x.jP(1,e)
if(w>2){x.jP(2,f)
if(w>3)x.jP(3,g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Iz){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.av(e)
if(x.gv(e)!==v)return!1
if(u.o5(0)!==x.h(e,0))return!1
if(v>1){if(u.o5(1)!==x.h(e,1))return!1
if(v>2){if(u.o5(2)!==x.h(e,2))return!1
if(v>3)if(u.o5(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.f}}
A.IA.prototype={
dT(d){var x=this
return new A.IA(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geC(){return this.d.e},
gcg(){return this.d.gcg()},
gdq(){return B.d4},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
c_(d,e){var x=this.d,w=x.e
if(w!=null)x=w.nV(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c_(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.H(f)
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.lV(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.lT(x.d[this.c])
return x},
saS(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaT(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.lS(x.d[this.c])
return x},
saT(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaP(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.n5(x.d[this.c])
return x},
saP(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghJ(){return this.gaC(0)/this.d.gcg()},
shJ(d){this.saC(0,d*this.d.gcg())},
ghy(){return this.gaS()/this.d.gcg()},
shy(d){this.saS(d*this.d.gcg())},
ghF(){return this.gaT(0)/this.d.gcg()},
shF(d){this.saT(0,d*this.d.gcg())},
ghO(){return this.gaP(0)/this.d.gcg()},
shO(d){this.saP(0,d*this.d.gcg())},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hA(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IA){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.av(e)
if(x.gv(e)!==v)return!1
if(u.c_(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c_(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c_(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c_(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.IB.prototype={
dT(d){var x=this
return new A.IB(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geC(){return this.f.f},
gcg(){return this.f.gcg()},
gdq(){return B.h8},
gahW(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gahW()
w=f*u.f.e
u.e=w
v=e*x
u.c=w+D.i.Z(v,3)
u.d=v&7},
gW(d){return this},
B(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0;++x.c
x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gahW()
x.d=w&7
x.c=x.e+D.i.Z(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
WS(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fN(x[w],v)&3},
o6(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.WS(0,d):0
else x=w.nV(0,this.WS(0,0),d)
return x},
jQ(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aQ(D.k.H(e),0,3)
s=B.aAj[D.i.Z(w,1)]
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.o6(e)},
m(d,e,f){return this.jQ(e,f)},
ge1(d){return this.WS(0,0)},
se1(d,e){this.jQ(0,e)},
gaC(d){return this.o6(0)},
saC(d,e){this.jQ(0,e)},
gaS(){return this.o6(1)},
saS(d){this.jQ(1,d)},
gaT(d){return this.o6(2)},
saT(d,e){this.jQ(2,e)},
gaP(d){return this.o6(3)},
saP(d,e){this.jQ(3,e)},
ghJ(){return this.o6(0)/this.f.gcg()},
shJ(d){this.jQ(0,d*this.f.gcg())},
ghy(){return this.o6(1)/this.f.gcg()},
shy(d){this.jQ(1,d*this.f.gcg())},
ghF(){return this.o6(2)/this.f.gcg()},
shF(d){this.jQ(2,d*this.f.gcg())},
ghO(){return this.o6(3)/this.f.gcg()},
shO(d){this.jQ(3,d*this.f.gcg())},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.jQ(0,e.gaC(e))
x.jQ(1,e.gaS())
x.jQ(2,e.gaT(e))
x.jQ(3,e.gaP(e))},
jM(d,e,f){var x=this,w=x.f.c
if(w>0){x.jQ(0,d)
if(w>1){x.jQ(1,e)
if(w>2)x.jQ(2,f)}}},
hA(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jQ(0,d)
if(w>1){x.jQ(1,e)
if(w>2){x.jQ(2,f)
if(w>3)x.jQ(3,g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IB){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.av(e)
if(x.gv(e)!==v)return!1
if(u.o6(0)!==x.h(e,0))return!1
if(v>1){if(u.o6(1)!==x.h(e,1))return!1
if(v>2){if(u.o6(2)!==x.h(e,2))return!1
if(v>3)if(u.o6(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.f}}
A.IC.prototype={
dT(d){var x=this
return new A.IC(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geC(){return null},
gcg(){return 4294967295},
gdq(){return B.iK},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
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
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.gaC(0)},
se1(d,e){this.saC(0,e)},
gaC(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saS(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x+1]=w}},
gaT(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saT(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+2]=w}},
gaP(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saP(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.H(e)
v.$flags&2&&C.J(v)
v[x+3]=w}},
ghJ(){return this.gaC(0)/4294967295},
shJ(d){this.saC(0,d*4294967295)},
ghy(){return this.gaS()/4294967295},
shy(d){this.saS(d*4294967295)},
ghF(){return this.gaT(0)/4294967295},
shF(d){this.saT(0,d*4294967295)},
ghO(){return this.gaP(0)/4294967295},
shO(d){this.saP(0,d*4294967295)},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))},
jM(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hA(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IC){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.av(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.ID.prototype={
dT(d){var x=this
return new A.ID(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geC(){return this.e.f},
gcg(){return this.e.gcg()},
gdq(){return B.h9},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.e
w=x.c*4
v=x.e
if(w===4)x=f*v+D.i.Z(e,1)
else if(w===8)x=f*x.a+e
else{x=f*v
x=w===16?x+(e<<1>>>0):x+D.i.Z(e*w,3)}u.c=x
x=e*w
u.d=w>7?x&4:x&7},
gW(d){return this},
B(){var x,w,v,u=this,t=u.e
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
WT(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fN(x[w],v)&15},
o7(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.WT(0,d):0
else x=w.nV(0,this.WT(0,0),d)
return x},
jR(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aQ(D.k.H(e),0,15)
s=w===4?15:240
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.J(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.o7(e)},
m(d,e,f){return this.jR(e,f)},
ge1(d){return this.WT(0,0)},
se1(d,e){this.jR(0,e)},
gaC(d){return this.o7(0)},
saC(d,e){this.jR(0,e)},
gaS(){return this.o7(1)},
saS(d){this.jR(1,d)},
gaT(d){return this.o7(2)},
saT(d,e){this.jR(2,e)},
gaP(d){return this.o7(3)},
saP(d,e){this.jR(3,e)},
ghJ(){return this.o7(0)/this.e.gcg()},
shJ(d){this.jR(0,d*this.e.gcg())},
ghy(){return this.o7(1)/this.e.gcg()},
shy(d){this.jR(1,d*this.e.gcg())},
ghF(){return this.o7(2)/this.e.gcg()},
shF(d){this.jR(2,d*this.e.gcg())},
ghO(){return this.o7(3)/this.e.gcg()},
shO(d){this.jR(3,d*this.e.gcg())},
gj5(){return A.jZ(this)},
hz(d,e){var x=this
x.jR(0,e.gaC(e))
x.jR(1,e.gaS())
x.jR(2,e.gaT(e))
x.jR(3,e.gaP(e))},
jM(d,e,f){var x=this,w=x.e.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2)x.jR(2,f)}}},
hA(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.jR(0,d)
if(w>1){x.jR(1,e)
if(w>2){x.jR(2,f)
if(w>3)x.jR(3,g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.ID){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){v=u.e.c
x=J.av(e)
if(x.gv(e)!==v)return!1
if(u.o7(0)!==x.h(e,0))return!1
if(v>1){if(u.o7(1)!==x.h(e,1))return!1
if(v>2){if(u.o7(2)!==x.h(e,2))return!1
if(v>3)if(u.o7(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.e}}
A.IE.prototype={
dT(d){var x=this
return new A.IE(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geC(){return this.d.e},
gcg(){return this.d.gcg()},
gdq(){return B.aM},
gi0(d){return this.a},
gik(d){return this.b},
fS(d,e,f){var x,w,v=this
v.a=e
v.b=f
x=v.d
w=x.c
v.c=f*x.a*w+e*w},
gW(d){return this},
B(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
c_(d,e){var x=this.d,w=x.e
if(w!=null)x=w.nV(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c_(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.H(D.k.aQ(f,0,255))
v.$flags&2&&C.J(v)
v[x+e]=w}},
ge1(d){return this.d.d[this.c]},
se1(d,e){var x=this.d.d,w=this.c,v=D.k.H(D.k.aQ(e,0,255))
x.$flags&2&&C.J(x)
x[w]=v},
gaC(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.lV(x.d[this.c])
return x},
saC(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.H(D.k.aQ(e,0,255))
v.$flags&2&&C.J(v)
v[x]=w}},
gaS(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.lT(w.d[x.c])
return w},
saS(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.H(D.k.aQ(d,0,255))
w.$flags&2&&C.J(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.H(D.k.aQ(d,0,255))
w.$flags&2&&C.J(w)
w[v+1]=x}},
gaT(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.lS(w.d[x.c])
return w},
saT(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.H(D.k.aQ(e,0,255))
w.$flags&2&&C.J(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.H(D.k.aQ(e,0,255))
w.$flags&2&&C.J(w)
w[v+2]=x}},
gaP(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.n5(w.d[x.c])
return w},
saP(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.H(D.k.aQ(e,0,255))
w.$flags&2&&C.J(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.H(D.k.aQ(e,0,255))
w.$flags&2&&C.J(w)
w[v+3]=x}},
ghJ(){return this.gaC(0)/this.d.gcg()},
shJ(d){this.saC(0,d*this.d.gcg())},
ghy(){return this.gaS()/this.d.gcg()},
shy(d){this.saS(d*this.d.gcg())},
ghF(){return this.gaT(0)/this.d.gcg()},
shF(d){this.saT(0,d*this.d.gcg())},
ghO(){return this.gaP(0)/this.d.gcg()},
shO(d){this.saP(0,d*this.d.gcg())},
gj5(){return this.d.c===2?this.gaC(0):A.jZ(this)},
hz(d,e){var x=this
if(x.d.e!=null)x.se1(0,e.ge1(e))
else{x.saC(0,e.gaC(e))
x.saS(e.gaS())
x.saT(0,e.gaT(e))
x.saP(0,e.gaP(e))}},
jM(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.i.H(e)
if(u>2)v[x+2]=D.i.H(f)}}},
hA(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.H(d)
v.$flags&2&&C.J(v)
v[x]=w
if(u>1){v[x+1]=D.k.H(e)
if(u>2){v[x+2]=D.k.H(f)
if(u>3)v[x+3]=D.k.H(g)}}}},
gae(d){return new A.io(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IE){x=C.a4(u,C.I(u).i("D.E"))
x=C.bd(x)
w=C.a4(e,C.I(e).i("D.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.av(e)
if(x.gv(e)!==v)return!1
if(u.c_(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c_(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c_(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c_(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a4(this,C.I(this).i("D.E"))
return C.bd(x)},
mg(d){return A.pK(this,null,d,null,null)},
$iec:1,
$ie9:1,
geO(d){return this.d}}
A.fa.prototype={
dT(d){return new A.fa()},
geO(d){return $.cNy()},
gi0(d){return 0},
gik(d){return 0},
gv(d){return 0},
gcg(){return 0},
gdq(){return B.aM},
geC(){return null},
h(d,e){return 0},
m(d,e,f){},
ge1(d){return 0},
se1(d,e){},
gaC(d){return 0},
saC(d,e){},
gaS(){return 0},
saS(d){},
gaT(d){return 0},
saT(d,e){},
gaP(d){return 0},
saP(d,e){},
ghJ(){return 0},
shJ(d){},
ghy(){return 0},
shy(d){},
ghF(){return 0},
shF(d){},
ghO(){return 0},
shO(d){},
gj5(){return 0},
hz(d,e){},
jM(d,e,f){},
hA(d,e,f,g){},
fS(d,e,f){},
gW(d){return this},
B(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fa},
gu(d){return 0},
gae(d){return new A.io(this)},
mg(d){return this},
$iec:1,
$ie9:1}
A.aWh.prototype={
P(){return"FlipDirection."+this.b}}
A.Y0.prototype={
k(d){return"ImageException: "+this.a},
$id7:1}
A.mm.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.B(this.a,this.d+e)},
m(d,e,f){J.cG(this.a,this.d+e,f)
return f},
pK(d,e,f,g){var x=this.a,w=J.e6(x),v=this.d+d
if(f instanceof A.mm)w.eb(x,v,v+e,f.a,f.d+g)
else w.eb(x,v,v+e,y.L.a(f),g)},
wX(d,e,f){return this.pK(d,e,f,0)},
bdR(d,e,f){var x=this.a,w=this.d+d
J.uU(x,w,w+e,f)},
Tw(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dc(x.a,x.e,d,w+e)},
ip(d){return this.Tw(d,0,null)},
xW(d,e){return this.Tw(d,0,e)},
KL(d,e){return this.Tw(d,e,null)},
cq(){return J.B(this.a,this.d++)},
iz(d){var x=this.ip(d)
this.d=this.d+(x.c-x.d)
return x},
iA(d){var x,w,v,u,t,s=this
if(d==null){x=C.c([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.B(u,v)
if(t===0)return C.i0(x,0,null)
x.push(t)}throw C.t(A.cr("EOF reached without finding string terminator (length: "+C.C(d)+")"))}return C.i0(s.iz(d).fY(),0,null)},
Jb(){return this.iA(null)},
aoh(d){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.B(v,w)
s.push(u)
if(u===10||s.length>=d)return C.i0(s,0,null)}return C.i0(s,0,null)},
bgC(){return this.aoh(256)},
bgD(){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.B(v,w)
if(u===0)return new C.E_(!0).AM(s,0,null,!0)
s.push(u)}return D.bh.ZV(0,s,!0)},
aq(){var x=this,w=J.B(x.a,x.d++)&255,v=J.B(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
pR(){var x=this,w=J.B(x.a,x.d++)&255,v=J.B(x.a,x.d++)&255,u=J.B(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
a9(){var x=this,w=J.B(x.a,x.d++)&255,v=J.B(x.a,x.d++)&255,u=J.B(x.a,x.d++)&255,t=J.B(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
RJ(){return A.dfv(this.a1J())},
a1J(){var x=this,w=J.B(x.a,x.d++)&255,v=J.B(x.a,x.d++)&255,u=J.B(x.a,x.d++)&255,t=J.B(x.a,x.d++)&255,s=J.B(x.a,x.d++)&255,r=J.B(x.a,x.d++)&255,q=J.B(x.a,x.d++)&255,p=J.B(x.a,x.d++)&255
if(x.e)return(D.i.ef(w,56)|D.i.ef(v,48)|D.i.ef(u,40)|D.i.ef(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ef(p,56)|D.i.ef(q,48)|D.i.ef(r,40)|D.i.ef(s,32)|t<<24|u<<16|v<<8|w)>>>0},
DV(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.ap7(e,f)
x=w.b+w.d+e
return J.crg(v,x,f<=0?w.c:x+f)},
dR(d){return this.DV(0,0,0)},
ap7(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dX(D.Y.gar(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.crg(u,x,x+v)
return new Uint8Array(C.cv(x))},
fY(){return this.ap7(0,null)},
Jt(){var x=this.a
if(y.D.b(x))return J.oH(D.Y.gar(x),x.byteOffset+this.d,null)
return J.oH(D.Y.gar(this.fY()),0,null)}}
A.ant.prototype={
ba(d){var x,w,v=this
if(v.a===v.c.length)v.aL0()
x=v.c
w=v.a++
x.$flags&2&&C.J(x)
x[w]=d&255},
kW(d){var x,w,v,u,t=this,s=J.aY(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.a8A(w-u)
D.Y.hq(v,x,w,d)
t.a+=s},
k0(d){var x=this
if(x.b){x.ba(D.i.Z(d,8)&255)
x.ba(d&255)
return}x.ba(d&255)
x.ba(D.i.Z(d,8)&255)},
ij(d){var x=this
if(x.b){x.ba(D.i.Z(d,24)&255)
x.ba(D.i.Z(d,16)&255)
x.ba(D.i.Z(d,8)&255)
x.ba(d&255)
return}x.ba(d&255)
x.ba(D.i.Z(d,8)&255)
x.ba(D.i.Z(d,16)&255)
x.ba(D.i.Z(d,24)&255)},
biX(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dX(D.hf.gar(v),0,null)
if(w.b){w.ba(x[3])
w.ba(x[2])
w.ba(x[1])
w.ba(x[0])
return}w.ba(x[0])
w.ba(x[1])
w.ba(x[2])
w.ba(x[3])},
biY(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dX(D.hg.gar(v),0,null)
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
a8A(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.Y.hq(u,0,v,w)
this.c=u},
aL0(){return this.a8A(null)},
gv(d){return this.a}}
A.PM.prototype={
H(d){var x=this.b
return x===0?0:D.i.fL(this.a,x)},
qX(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.PM&&this.a===e.a&&this.b===e.b},
gu(d){return C.aG(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mm)","z(qL,z,z)","z([z])","~(BP,E<z>)","~(z,z,z,z,z,dU)","~(r,qe)","~(z)","E<z>(E<z>{level:z?,windowBits:z})","~(z,kr)","BP(z)"])
A.aZN.prototype={
$2(d,e){var x=A.cCn(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.aZO.prototype={
$2(d,e){var x=e.dT(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.aZP.prototype={
$2(d,e){var x=A.cCn(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aNE.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hA(x.ch.lV(d),x.ch.lT(d),x.ch.lS(d),x.ch.n5(d))}else w.hA(d,e,f,g)
w.B();++u.a}},
$S:926}
A.aUG.prototype={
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
$S:927}
A.b0g.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cq(),r=t.cq()
t=this.a
if(!t.d.y.aI(0,s))throw C.t(A.cr("Invalid Component in SOS block"))
x=t.d.y.h(0,s)
x.toString
w=D.i.Z(r,4)&15
v=r&15
u=t.z
if(w<u.length){u=u[w]
u.toString
x.w=u}t=t.y
if(v<t.length){t=t[v]
t.toString
x.x=t}return x},
$S:z+9}
A.b9s.prototype={
$1(d){return d!==""},
$S:8}
A.bkJ.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:230}
A.b_x.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:928}
A.b_w.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:929};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.avn.prototype,"gb9n",0,1,null,["$3$level$windowBits","$1"],["akt","qw"],7,0,0)
x(A.kr.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.yk.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.GS.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.vT.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.GO.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.Bs.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.GR.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.GP.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
x(A.GQ.prototype,"gv1",1,0,function(){return[0]},["$1","$0"],["iB","H"],2,0,0)
var s
w(s=A.ajV.prototype,"gaIM","aIN",3)
w(s,"gaIP","aIQ",3)
w(s,"gaIR","aIS",3)
w(s,"gaIG","aIH",3)
w(s,"gaII","aIJ",3)
v(A,"dfM","d2Z",0)
v(A,"dfF","d2R",0)
v(A,"dfD","d2P",0)
v(A,"dfK","d2X",0)
v(A,"dfL","d2Y",0)
v(A,"dfJ","d2W",0)
v(A,"dfI","d2V",0)
v(A,"dfH","d2U",0)
v(A,"dfO","d30",0)
v(A,"dfN","d3_",0)
v(A,"dfG","d2S",0)
v(A,"dfE","d2Q",0)
v(A,"dfZ","d3b",0)
v(A,"dfX","d39",0)
v(A,"dfP","d31",0)
v(A,"dfR","d33",0)
v(A,"dfQ","d32",0)
v(A,"dfS","d34",0)
v(A,"dg_","d3c",0)
v(A,"dfY","d3a",0)
v(A,"dfT","d35",0)
v(A,"dfU","d36",0)
v(A,"dfV","d37",0)
v(A,"dfW","d38",0)
u(A.a31.prototype,"gaXL","aXM",6)
u(A.ajN.prototype,"gb9M","b9N",6)
t(A,"cxp",3,null,["$3"],["d3d"],1,0)
t(A,"dg0",3,null,["$3"],["d3e"],1,0)
t(A,"dg5",3,null,["$3"],["d3j"],1,0)
t(A,"dg6",3,null,["$3"],["d3k"],1,0)
t(A,"dg7",3,null,["$3"],["d3l"],1,0)
t(A,"dg8",3,null,["$3"],["d3m"],1,0)
t(A,"dg9",3,null,["$3"],["d3n"],1,0)
t(A,"dga",3,null,["$3"],["d3o"],1,0)
t(A,"dgb",3,null,["$3"],["d3p"],1,0)
t(A,"dgc",3,null,["$3"],["d3q"],1,0)
t(A,"dg1",3,null,["$3"],["d3f"],1,0)
t(A,"dg2",3,null,["$3"],["d3g"],1,0)
t(A,"dg3",3,null,["$3"],["d3h"],1,0)
t(A,"dg4",3,null,["$3"],["d3i"],1,0)
t(A,"dgg",6,null,["$6"],["d3L"],4,0)
t(A,"dgh",6,null,["$6"],["d3M"],4,0)
t(A,"dgf",6,null,["$6"],["d3K"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.aZy,A.blP,A.blQ,A.aRi,A.rV,A.bKF,A.ccR,A.b_F,A.blO,A.avn,A.b_M,A.b7y,A.io,A.tE,A.az6,A.ah1,A.qe,A.kr,A.aNF,A.ES,A.aR5,A.aR1,A.ah9,A.aUE,A.aha,A.ahb,A.ahc,A.WM,A.aDf,A.Xy,A.Xz,A.aim,A.aZK,A.ajj,A.adI,A.Gy,A.b0c,A.BP,A.b0e,A.Sd,A.ajU,A.b0i,A.b0j,A.ajV,A.a_v,A.b9q,A.wu,A.PE,A.baf,A.PD,A.bah,A.aoK,A.aoN,A.a_J,A.a_I,A.PF,A.aoR,A.rr,A.asy,A.bje,A.asA,A.bjg,A.asB,A.bjh,A.b1Y,A.bkw,A.a30,A.bkx,A.bkC,A.bkG,A.bkI,A.a3_,A.bkH,A.bky,A.Kn,A.atb,A.atd,A.atc,A.ate,A.a31,A.at9,A.bkD,A.ata,A.blq,A.a39,A.aj2,A.XF,A.atv,A.XR,A.b85,A.b92,A.Y0,A.mm,A.ant,A.PM])
w(A.ciW,A.blP)
w(A.ciX,A.blQ)
x(C.i2,[A.RL,A.acN,A.aOT,A.nM,A.act,A.n_,A.ma,A.Nw,A.FV,A.tr,A.NW,A.Pu,A.a_t,A.Cq,A.Cr,A.u5,A.om,A.Kb,A.kX,A.rI,A.Ko,A.Rn,A.aZI,A.aic,A.ajQ,A.aWh])
w(A.b_L,A.b_M)
w(A.anu,A.b7y)
x(C.D,[A.Mv,A.Mw,A.Mx,A.My,A.Mz,A.MA,A.MC,A.MD,A.ME,A.MF,A.MG,A.xG,A.nP,A.mi,A.It,A.Iu,A.Iv,A.Iw,A.Ix,A.Iy,A.Iz,A.IA,A.IB,A.IC,A.ID,A.IE,A.fa])
x(A.xG,[A.adD,A.Fd])
w(A.Nr,A.tE)
x(C.hD,[A.aZN,A.aZO,A.aZP,A.bkJ])
x(A.kr,[A.yk,A.GN,A.GS,A.vT,A.GO,A.Bs,A.GR,A.GP,A.GQ,A.O0,A.O_,A.O1])
x(A.aR5,[A.US,A.aUF,A.aXZ,A.aji,A.OB,A.a_u,A.b9r,A.bag,A.bam,A.bj1,A.bjf,A.atu])
x(C.eS,[A.aNE,A.aUG,A.b0g,A.b9s,A.b_x,A.b_w])
w(A.aRs,A.US)
w(A.b_O,A.aUE)
x(A.b_O,[A.ajI,A.b_P,A.b_Q,A.b_R,A.ajK])
w(A.ajJ,A.WM)
w(A.ajL,A.Xz)
w(A.aZJ,A.ES)
x(A.Gy,[A.Gz,A.XP])
w(A.ajM,A.a_v)
w(A.b_S,A.b9q)
w(A.II,A.aR1)
x(A.wu,[A.aoI,A.aoJ,A.aoL,A.aoM,A.aoP,A.aoQ])
x(A.PE,[A.a_H,A.aoO])
x(A.a_J,[A.u6,A.ls])
w(A.ajN,A.a31)
w(A.ajO,A.a39)
w(A.ajP,A.atv)
x(A.mi,[A.O5,A.O6,A.XX,A.XY,A.XZ,A.Y_,A.O7,A.O8,A.O9,A.Oa,A.Ob,A.Oc])
x(A.b85,[A.anH,A.anI,A.anJ,A.anK,A.anL,A.anM,A.anO,A.a_2,A.tY])})()
C.er(b.typeUniverse,JSON.parse('{"Mv":{"ec":[],"D":["bC"],"D.E":"bC"},"Mw":{"ec":[],"D":["bC"],"D.E":"bC"},"Mx":{"ec":[],"D":["bC"],"D.E":"bC"},"My":{"ec":[],"D":["bC"],"D.E":"bC"},"Mz":{"ec":[],"D":["bC"],"D.E":"bC"},"MA":{"ec":[],"D":["bC"],"D.E":"bC"},"MC":{"ec":[],"D":["bC"],"D.E":"bC"},"MD":{"ec":[],"D":["bC"],"D.E":"bC"},"ME":{"ec":[],"D":["bC"],"D.E":"bC"},"MF":{"ec":[],"D":["bC"],"D.E":"bC"},"MG":{"ec":[],"D":["bC"],"D.E":"bC"},"xG":{"ec":[],"D":["bC"],"D.E":"bC"},"adD":{"ec":[],"D":["bC"],"D.E":"bC"},"Fd":{"ec":[],"D":["bC"],"D.E":"bC"},"yk":{"kr":[]},"GN":{"kr":[]},"GS":{"kr":[]},"vT":{"kr":[]},"GO":{"kr":[]},"Bs":{"kr":[]},"GR":{"kr":[]},"GP":{"kr":[]},"GQ":{"kr":[]},"O0":{"kr":[]},"O_":{"kr":[]},"O1":{"kr":[]},"ajJ":{"WM":[]},"ajL":{"Xz":[]},"Gz":{"Gy":[]},"XP":{"Gy":[]},"ajM":{"a_v":[]},"aoI":{"wu":[]},"aoJ":{"wu":[]},"aoL":{"wu":[]},"aoM":{"wu":[]},"aoP":{"wu":[]},"aoQ":{"wu":[]},"a_H":{"PE":[]},"aoO":{"PE":[]},"u6":{"a_J":["u6"]},"ls":{"a_J":["ls"]},"ajO":{"a39":[]},"nP":{"D":["e9"],"D.E":"e9"},"mi":{"D":["e9"]},"O5":{"mi":[],"D":["e9"],"D.E":"e9"},"O6":{"mi":[],"D":["e9"],"D.E":"e9"},"XX":{"mi":[],"D":["e9"],"D.E":"e9"},"XY":{"mi":[],"D":["e9"],"D.E":"e9"},"XZ":{"mi":[],"D":["e9"],"D.E":"e9"},"Y_":{"mi":[],"D":["e9"],"D.E":"e9"},"O7":{"mi":[],"D":["e9"],"D.E":"e9"},"O8":{"mi":[],"D":["e9"],"D.E":"e9"},"O9":{"mi":[],"D":["e9"],"D.E":"e9"},"Oa":{"mi":[],"D":["e9"],"D.E":"e9"},"Ob":{"mi":[],"D":["e9"],"D.E":"e9"},"Oc":{"mi":[],"D":["e9"],"D.E":"e9"},"It":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Iu":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Iv":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Iw":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Ix":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Iy":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Iz":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"IA":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"IB":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"IC":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"ID":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"IE":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"fa":{"e9":[],"ec":[],"D":["bC"],"D.E":"bC"},"Y0":{"d7":[]},"e9":{"ec":[],"D":["bC"]}}'))
var y=(function rtii(){var x=C.a5
return{G:x("ec"),n:x("ah9"),W:x("ahb"),f:x("XF"),x:x("aj2"),Y:x("ajj"),P:x("qe"),r:x("kr"),I:x("mi"),k:x("Yc"),E:x("G<adI>"),Q:x("G<aha>"),m:x("G<WM>"),b:x("G<Xz>"),A:x("G<XF>"),g:x("G<nP>"),M:x("G<E<E<E<z>>>>"),o:x("G<E<E<z>>>"),S:x("G<E<z>>"),d:x("G<a_v>"),X:x("G<PD>"),u:x("G<wu>"),l:x("G<aoN>"),T:x("G<r>"),R:x("G<asB>"),a:x("G<dU>"),h:x("G<Kn>"),F:x("G<ata>"),J:x("G<a39>"),_:x("G<az6>"),H:x("G<Sd>"),t:x("G<z>"),v:x("G<Gy?>"),j:x("G<ajU?>"),w:x("G<qL?>"),e:x("G<dU?>"),y:x("G<~(mm)>"),c:x("BP"),q:x("E<Yc>"),z:x("E<a3_>"),K:x("E<Kn>"),L:x("E<z>"),C:x("e9"),aG:x("PD"),a2:x("aoK"),cK:x("a_H"),O:x("PE"),ab:x("a_I"),aM:x("PF"),i:x("PM"),N:x("r"),aL:x("asA"),bk:x("qL"),D:x("dU"),V:x("a3_"),bQ:x("atb"),bl:x("atc"),bt:x("ate"),U:x("b3<r>"),bc:x("aDf"),p:x("z"),a7:x("ajH?"),bT:x("E<Gy?>?"),ac:x("dU?"),ak:x("a30?"),B:x("Kn?"),Z:x("atd?"),s:x("z?")}})();(function constants(){var x=a.makeConstList
B.uw=new A.act(0,"direct")
B.ux=new A.act(1,"alpha")
B.BN=new A.ma(0,"none")
B.uy=new A.ma(3,"bitfields")
B.uz=new A.ma(6,"alphaBitfields")
B.ls=new A.acN(0,"littleEndian")
B.jJ=new A.acN(1,"bigEndian")
B.iv=new A.blO()
B.a9x=new A.avn()
B.a9Q=new A.ciW()
B.uV=new A.ciX()
B.CA=new A.aOT(4,"luminance")
B.afo=new A.FV(0,"red")
B.afp=new A.FV(1,"green")
B.afq=new A.FV(2,"blue")
B.afr=new A.FV(3,"alpha")
B.afs=new A.FV(4,"other")
B.Ei=new A.Nw(0,"uint")
B.wb=new A.Nw(1,"half")
B.wc=new A.Nw(2,"float")
B.Ej=new A.tr(0,"none")
B.afR=new A.aWh(2,"both")
B.fA=new A.nM(0,"uint1")
B.h8=new A.nM(1,"uint2")
B.iJ=new A.nM(10,"float32")
B.k8=new A.nM(11,"float64")
B.h9=new A.nM(2,"uint4")
B.aM=new A.nM(3,"uint8")
B.d4=new A.nM(4,"uint16")
B.iK=new A.nM(5,"uint32")
B.k9=new A.nM(6,"int8")
B.ka=new A.nM(7,"int16")
B.kb=new A.nM(8,"int32")
B.hK=new A.nM(9,"float16")
B.afZ=new A.aic(1,"page")
B.c2=new A.aic(2,"sequence")
B.ww=new A.aZI(1,"deflate")
B.F0=new A.NW(2,"cur")
B.az=new A.n_(0,"none")
B.FL=new A.n_(1,"byte")
B.FM=new A.n_(10,"sRational")
B.FN=new A.n_(11,"single")
B.FO=new A.n_(12,"double")
B.cl=new A.n_(2,"ascii")
B.bZ=new A.n_(3,"short")
B.dt=new A.n_(4,"long")
B.eu=new A.n_(5,"rational")
B.FP=new A.n_(6,"sByte")
B.hQ=new A.n_(7,"undefined")
B.FQ=new A.n_(8,"sShort")
B.FR=new A.n_(9,"sLong")
B.ajd=new A.ajQ(0,"nearest")
B.bXa=new A.ajQ(1,"linear")
B.wN=x([0,2,8],y.t)
B.ak5=x([0,4,2,1],y.t)
B.ag9=new A.NW(0,"invalid")
B.aga=new A.NW(1,"ico")
B.ak8=x([B.ag9,B.aga,B.F0],C.a5("G<NW>"))
B.JV=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aAj=x([252,243,207,63],y.t)
B.bGt=new A.Pu(0,"none")
B.a2h=new A.Pu(1,"background")
B.a2i=new A.Pu(2,"previous")
B.aBH=x([B.bGt,B.a2h,B.a2i],C.a5("G<Pu>"))
B.Kr=x([292,260,226,226],y.t)
B.aCO=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aCQ=x([2,3,7],y.t)
B.Kz=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aCU=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aIv=x([3,3,11],y.t)
B.xM=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.Mt=x([B.xM,B.xM,B.xM],y.S)
B.aZJ=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b4x=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b4J=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.b95=x([B.aZJ,B.b4x,B.b4J],y.S)
B.b9m=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aN1=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aID=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.baP=x([B.b9m,B.aN1,B.aID],y.S)
B.aWp=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.b9b=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bds=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.b7X=x([B.aWp,B.b9b,B.bds],y.S)
B.b8g=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.aZH=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.b8u=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aSM=x([B.b8g,B.aZH,B.b8u],y.S)
B.b5p=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bem=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bel=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b2G=x([B.b5p,B.bem,B.bel],y.S)
B.aQq=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bey=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.b7z=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.b94=x([B.aQq,B.bey,B.b7z],y.S)
B.MV=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.ba0=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.b7_=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bf8=x([B.MV,B.ba0,B.b7_],y.S)
B.b2q=x([B.Mt,B.b95,B.baP,B.b7X,B.aSM,B.b2G,B.b94,B.bf8],y.o)
B.bdB=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.aZI=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bdA=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.b6a=x([B.bdB,B.aZI,B.bdA],y.S)
B.baS=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bbW=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.b6P=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bcR=x([B.baS,B.bbW,B.b6P],y.S)
B.bcq=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.be8=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.b97=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.b78=x([B.bcq,B.be8,B.b97],y.S)
B.b3z=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bcl=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aCN=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bd5=x([B.b3z,B.bcl,B.aCN],y.S)
B.aOB=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.aka=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bcv=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.b8c=x([B.aOB,B.aka,B.bcv],y.S)
B.bbV=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.b8T=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b4m=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b4P=x([B.bbV,B.b8T,B.b4m],y.S)
B.bf9=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b2k=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bco=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aQP=x([B.bf9,B.b2k,B.bco],y.S)
B.akb=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aCX=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bc0=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aQA=x([B.akb,B.aCX,B.bc0],y.S)
B.bbs=x([B.b6a,B.bcR,B.b78,B.bd5,B.b8c,B.b4P,B.aQP,B.aQA],y.o)
B.b2U=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.ba1=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bf0=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.b9J=x([B.b2U,B.ba1,B.bf0],y.S)
B.bba=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.b7l=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bdr=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bbU=x([B.bba,B.b7l,B.bdr],y.S)
B.b5s=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.baD=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.b7j=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.baZ=x([B.b5s,B.baD,B.b7j],y.S)
B.b4F=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.b8t=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.b9i=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bcp=x([B.b4F,B.b8t,B.b9i],y.S)
B.b6o=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b2h=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.aZL=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aOC=x([B.b6o,B.b2h,B.aZL],y.S)
B.b9a=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.b9O=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bdp=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aIo=x([B.b9a,B.b9O,B.bdp],y.S)
B.bd4=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.b8S=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bet=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.b98=x([B.bd4,B.b8S,B.bet],y.S)
B.aWi=x([B.b9J,B.bbU,B.baZ,B.bcp,B.aOC,B.aIo,B.b98,B.Mt],y.o)
B.b8U=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.aZG=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aOE=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bbD=x([B.b8U,B.aZG,B.aOE],y.S)
B.b7y=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aQM=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.b8m=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bbu=x([B.b7y,B.aQM,B.b8m],y.S)
B.b7J=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b2D=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b4l=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bbt=x([B.b7J,B.b2D,B.b4l],y.S)
B.b4h=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.beq=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bfl=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bdS=x([B.b4h,B.beq,B.bfl],y.S)
B.bfo=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bch=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bdk=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bci=x([B.bfo,B.bch,B.bdk],y.S)
B.b6J=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.b8O=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b4u=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b24=x([B.b6J,B.b8O,B.b4u],y.S)
B.b6F=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.b7L=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.b9C=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b4U=x([B.b6F,B.b7L,B.b9C],y.S)
B.beI=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.ak7=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.b9T=x([B.MV,B.beI,B.ak7],y.S)
B.awj=x([B.bbD,B.bbu,B.bbt,B.bdS,B.bci,B.b24,B.b4U,B.b9T],y.o)
B.aOD=x([B.b2q,B.bbs,B.aWi,B.awj],y.M)
B.aPc=x([511,1023,2047,4095],y.t)
B.aRl=x([63,207,243,252],y.t)
B.aZO=x([8,8,4,2],y.t)
B.avN=x([173,148,140],y.t)
B.avR=x([176,155,140,135],y.t)
B.auA=x([180,157,141,134,130],y.t)
B.aCV=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.aZS=x([B.avN,B.avR,B.auA,B.aCV],y.S)
B.b17=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b29=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b2w=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.MI=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b3e=x([280,256,256,256,40],y.t)
B.MZ=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.xy=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b3B=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.xA=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.Na=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b43=x([B.Ei,B.wb,B.wc],C.a5("G<Nw>"))
B.qF=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b53=x([254,253,251,247,239,223,191,127],y.t)
B.qK=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Nz=x([A.dfT(),A.dfL(),A.dg_(),A.dfY(),A.dfV(),A.dfU(),A.dfW()],y.y)
B.NA=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.NH=x([B.az,B.FL,B.cl,B.bZ,B.dt,B.eu,B.FP,B.hQ,B.FQ,B.FR,B.FM,B.FN,B.FO],C.a5("G<n_>"))
B.Au=new A.kX(0,"whiteIsZero")
B.bPT=new A.kX(1,"blackIsZero")
B.bQ_=new A.kX(2,"rgb")
B.Aw=new A.kX(3,"palette")
B.bQ0=new A.kX(4,"transparencyMask")
B.a4d=new A.kX(5,"cmyk")
B.bQ1=new A.kX(6,"yCbCr")
B.bQ2=new A.kX(7,"reserved7")
B.bQ3=new A.kX(8,"cieLab")
B.bQ4=new A.kX(9,"iccLab")
B.bPU=new A.kX(10,"ituLab")
B.bPV=new A.kX(11,"logL")
B.bPW=new A.kX(12,"logLuv")
B.bPX=new A.kX(13,"colorFilterArray")
B.bPY=new A.kX(14,"linearRaw")
B.bPZ=new A.kX(15,"depth")
B.Av=new A.kX(16,"unknown")
B.b5x=x([B.Au,B.bPT,B.bQ_,B.Aw,B.bQ0,B.a4d,B.bQ1,B.bQ2,B.bQ3,B.bQ4,B.bPU,B.bPV,B.bPW,B.bPX,B.bPY,B.bPZ,B.Av],C.a5("G<kX>"))
B.a2f=new A.a_t(0,"source")
B.a2g=new A.a_t(1,"over")
B.b6w=x([B.a2f,B.a2g],C.a5("G<a_t>"))
B.bPL=new A.Kb(0,"invalid")
B.a4b=new A.Kb(1,"uint")
B.bW=new A.Kb(2,"int")
B.nt=new A.Kb(3,"float")
B.b6B=x([B.bPL,B.a4b,B.bW,B.nt],C.a5("G<Kb>"))
B.b6I=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.Oc=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.b7i=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.aft=new A.tr(1,"rle")
B.afu=new A.tr(2,"zips")
B.afv=new A.tr(3,"zip")
B.afw=new A.tr(4,"piz")
B.afx=new A.tr(5,"pxr24")
B.afy=new A.tr(6,"b44")
B.afz=new A.tr(7,"b44a")
B.b7m=x([B.Ej,B.aft,B.afu,B.afv,B.afw,B.afx,B.afy,B.afz],C.a5("G<tr>"))
B.b9w=x([231,120,48,89,115,113,120,152,112],y.t)
B.awk=x([152,179,64,126,170,118,46,70,95],y.t)
B.b7h=x([175,69,143,80,85,82,72,155,103],y.t)
B.aOp=x([56,58,10,171,218,189,17,13,152],y.t)
B.b8h=x([114,26,17,163,44,195,21,10,173],y.t)
B.b8M=x([121,24,80,195,26,62,44,64,85],y.t)
B.b8a=x([144,71,10,38,171,213,144,34,26],y.t)
B.bcA=x([170,46,55,19,136,160,33,206,71],y.t)
B.b3F=x([63,20,8,114,114,208,12,9,226],y.t)
B.b5q=x([81,40,11,96,182,84,29,16,36],y.t)
B.akc=x([B.b9w,B.awk,B.b7h,B.aOp,B.b8h,B.b8M,B.b8a,B.bcA,B.b3F,B.b5q],y.S)
B.b2g=x([134,183,89,137,98,101,106,165,148],y.t)
B.bc5=x([72,187,100,130,157,111,32,75,80],y.t)
B.b92=x([66,102,167,99,74,62,40,234,128],y.t)
B.aIn=x([41,53,9,178,241,141,26,8,107],y.t)
B.b54=x([74,43,26,146,73,166,49,23,157],y.t)
B.b40=x([65,38,105,160,51,52,31,115,128],y.t)
B.b4b=x([104,79,12,27,217,255,87,17,7],y.t)
B.b7e=x([87,68,71,44,114,51,15,186,23],y.t)
B.bbA=x([47,41,14,110,182,183,21,17,194],y.t)
B.ba_=x([66,45,25,102,197,189,23,18,22],y.t)
B.bdl=x([B.b2g,B.bc5,B.b92,B.aIn,B.b54,B.b40,B.b4b,B.b7e,B.bbA,B.ba_],y.S)
B.b9r=x([88,88,147,150,42,46,45,196,205],y.t)
B.b8o=x([43,97,183,117,85,38,35,179,61],y.t)
B.b4r=x([39,53,200,87,26,21,43,232,171],y.t)
B.b6V=x([56,34,51,104,114,102,29,93,77],y.t)
B.b81=x([39,28,85,171,58,165,90,98,64],y.t)
B.b3R=x([34,22,116,206,23,34,43,166,73],y.t)
B.ake=x([107,54,32,26,51,1,81,43,31],y.t)
B.bcH=x([68,25,106,22,64,171,36,225,114],y.t)
B.b2f=x([34,19,21,102,132,188,16,76,124],y.t)
B.bdG=x([62,18,78,95,85,57,50,48,51],y.t)
B.b2P=x([B.b9r,B.b8o,B.b4r,B.b6V,B.b81,B.b3R,B.ake,B.bcH,B.b2f,B.bdG],y.S)
B.b7V=x([193,101,35,159,215,111,89,46,111],y.t)
B.aWf=x([60,148,31,172,219,228,21,18,111],y.t)
B.aOz=x([112,113,77,85,179,255,38,120,114],y.t)
B.bdC=x([40,42,1,196,245,209,10,25,109],y.t)
B.b6x=x([88,43,29,140,166,213,37,43,154],y.t)
B.b3U=x([61,63,30,155,67,45,68,1,209],y.t)
B.b4I=x([100,80,8,43,154,1,51,26,71],y.t)
B.aIs=x([142,78,78,16,255,128,34,197,171],y.t)
B.b7v=x([41,40,5,102,211,183,4,1,221],y.t)
B.b39=x([51,50,17,168,209,192,23,25,82],y.t)
B.b2I=x([B.b7V,B.aWf,B.aOz,B.bdC,B.b6x,B.b3U,B.b4I,B.aIs,B.b7v,B.b39],y.S)
B.b4i=x([138,31,36,171,27,166,38,44,229],y.t)
B.b2E=x([67,87,58,169,82,115,26,59,179],y.t)
B.baO=x([63,59,90,180,59,166,93,73,154],y.t)
B.bde=x([40,40,21,116,143,209,34,39,175],y.t)
B.aIA=x([47,15,16,183,34,223,49,45,183],y.t)
B.aXZ=x([46,17,33,183,6,98,15,32,183],y.t)
B.bfp=x([57,46,22,24,128,1,54,17,37],y.t)
B.b4O=x([65,32,73,115,28,128,23,128,205],y.t)
B.b91=x([40,3,9,115,51,192,18,6,223],y.t)
B.b5_=x([87,37,9,115,59,77,64,21,47],y.t)
B.b7u=x([B.b4i,B.b2E,B.baO,B.bde,B.aIA,B.aXZ,B.bfp,B.b4O,B.b91,B.b5_],y.S)
B.beH=x([104,55,44,218,9,54,53,130,226],y.t)
B.aQK=x([64,90,70,205,40,41,23,26,57],y.t)
B.baN=x([54,57,112,184,5,41,38,166,213],y.t)
B.b3T=x([30,34,26,133,152,116,10,32,134],y.t)
B.b9K=x([39,19,53,221,26,114,32,73,255],y.t)
B.b35=x([31,9,65,234,2,15,1,118,73],y.t)
B.b7s=x([75,32,12,51,192,255,160,43,51],y.t)
B.b3Z=x([88,31,35,67,102,85,55,186,85],y.t)
B.b5F=x([56,21,23,111,59,205,45,37,192],y.t)
B.b5Y=x([55,38,70,124,73,102,1,34,98],y.t)
B.beW=x([B.beH,B.aQK,B.baN,B.b3T,B.b9K,B.b35,B.b7s,B.b3Z,B.b5F,B.b5Y],y.S)
B.b5D=x([125,98,42,88,104,85,117,175,82],y.t)
B.b42=x([95,84,53,89,128,100,113,101,45],y.t)
B.b8w=x([75,79,123,47,51,128,81,171,1],y.t)
B.aQC=x([57,17,5,71,102,57,53,41,49],y.t)
B.bax=x([38,33,13,121,57,73,26,1,85],y.t)
B.bep=x([41,10,67,138,77,110,90,47,114],y.t)
B.b7n=x([115,21,2,10,102,255,166,23,6],y.t)
B.b2j=x([101,29,16,10,85,128,101,196,26],y.t)
B.b4D=x([57,18,10,102,102,213,34,20,43],y.t)
B.b6s=x([117,20,15,36,163,128,68,1,26],y.t)
B.b7c=x([B.b5D,B.b42,B.b8w,B.aQC,B.bax,B.bep,B.b7n,B.b2j,B.b4D,B.b6s],y.S)
B.b4X=x([102,61,71,37,34,53,31,243,192],y.t)
B.bee=x([69,60,71,38,73,119,28,222,37],y.t)
B.b51=x([68,45,128,34,1,47,11,245,171],y.t)
B.at3=x([62,17,19,70,146,85,55,62,70],y.t)
B.bfh=x([37,43,37,154,100,163,85,160,1],y.t)
B.bdV=x([63,9,92,136,28,64,32,201,85],y.t)
B.bca=x([75,15,9,9,64,255,184,119,16],y.t)
B.b2B=x([86,6,28,5,64,255,25,248,1],y.t)
B.b9U=x([56,8,17,132,137,255,55,116,128],y.t)
B.aPy=x([58,15,20,82,135,57,26,121,40],y.t)
B.b85=x([B.b4X,B.bee,B.b51,B.at3,B.bfh,B.bdV,B.bca,B.b2B,B.b9U,B.aPy],y.S)
B.b8G=x([164,50,31,137,154,133,25,35,218],y.t)
B.b2y=x([51,103,44,131,131,123,31,6,158],y.t)
B.bdQ=x([86,40,64,135,148,224,45,183,128],y.t)
B.b7g=x([22,26,17,131,240,154,14,1,209],y.t)
B.aWm=x([45,16,21,91,64,222,7,1,197],y.t)
B.bdf=x([56,21,39,155,60,138,23,102,213],y.t)
B.beR=x([83,12,13,54,192,255,68,47,28],y.t)
B.b93=x([85,26,85,85,128,128,32,146,171],y.t)
B.b70=x([18,11,7,63,144,171,4,4,246],y.t)
B.b2Q=x([35,27,10,146,174,171,12,26,128],y.t)
B.b6K=x([B.b8G,B.b2y,B.bdQ,B.b7g,B.aWm,B.bdf,B.beR,B.b93,B.b70,B.b2Q],y.S)
B.bbp=x([190,80,35,99,180,80,126,54,45],y.t)
B.bcz=x([85,126,47,87,176,51,41,20,32],y.t)
B.baI=x([101,75,128,139,118,146,116,128,85],y.t)
B.bc2=x([56,41,15,176,236,85,37,9,62],y.t)
B.aQp=x([71,30,17,119,118,255,17,18,138],y.t)
B.b84=x([101,38,60,138,55,70,43,26,142],y.t)
B.b6Q=x([146,36,19,30,171,255,97,27,20],y.t)
B.b9o=x([138,45,61,62,219,1,81,188,64],y.t)
B.bdD=x([32,41,20,117,151,142,20,21,163],y.t)
B.bcC=x([112,19,12,61,195,128,48,4,24],y.t)
B.baY=x([B.bbp,B.bcz,B.baI,B.bc2,B.aQp,B.b84,B.b6Q,B.b9o,B.bdD,B.bcC],y.S)
B.b7t=x([B.akc,B.bdl,B.b2P,B.b2I,B.b7u,B.beW,B.b7c,B.b85,B.b6K,B.baY],y.o)
B.tG=new A.om(0,"none")
B.ij=new A.om(1,"palette")
B.a4a=new A.om(2,"rgb")
B.bPC=new A.om(3,"gray")
B.bPD=new A.om(4,"reserved4")
B.bPE=new A.om(5,"reserved5")
B.bPF=new A.om(6,"reserved6")
B.bPG=new A.om(7,"reserved7")
B.bPH=new A.om(8,"reserved8")
B.ik=new A.om(9,"paletteRle")
B.a49=new A.om(10,"rgbRle")
B.bPB=new A.om(11,"grayRle")
B.b7C=x([B.tG,B.ij,B.a4a,B.bPC,B.bPD,B.bPE,B.bPF,B.bPG,B.bPH,B.ik,B.a49,B.bPB],C.a5("G<om>"))
B.b8v=x([A.dfD(),A.dfK(),A.dfM(),A.dfF(),A.dfI(),A.dfO(),A.dfH(),A.dfN(),A.dfE(),A.dfG()],y.y)
B.xq=x([8,0,8,0],y.t)
B.aQF=x([5,3,5,3],y.t)
B.aIx=x([3,5,3,5],y.t)
B.Gh=x([0,8,0,8],y.t)
B.LB=x([4,4,4,4],y.t)
B.aOx=x([4,4,0,0],y.t)
B.P8=x([B.xq,B.aQF,B.aIx,B.Gh,B.xq,B.LB,B.aOx,B.Gh],y.S)
B.Pk=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.qW=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.Pn=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Pr=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.qX=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Pz=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.Q7=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bGu=new A.Cq(0,"none")
B.bGv=new A.Cq(1,"sub")
B.bGw=new A.Cq(2,"up")
B.bGx=new A.Cq(3,"average")
B.bGy=new A.Cq(4,"paeth")
B.Qb=x([B.bGu,B.bGv,B.bGw,B.bGx,B.bGy],C.a5("G<Cq>"))
B.hc=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.ms=x([0,1,3,7,15,31,63,127,255],y.t)
B.xN=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eL=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kC=x([B.eL,B.eL,B.eL],y.S)
B.b6U=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bex=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b1Y=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.b7q=x([B.b6U,B.bex,B.b1Y],y.S)
B.b5u=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b4R=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.R1=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b2v=x([B.b5u,B.b4R,B.R1],y.S)
B.bdN=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.b9M=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.QE=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bc6=x([B.bdN,B.b9M,B.QE],y.S)
B.NC=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b3t=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.b8L=x([B.NC,B.b3t,B.eL],y.S)
B.xa=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.b8A=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b3J=x([B.xa,B.b8A,B.QE],y.S)
B.aOk=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b5m=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.r3=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.b6z=x([B.aOk,B.b5m,B.r3],y.S)
B.b4B=x([B.kC,B.b7q,B.b2v,B.bc6,B.b8L,B.b3J,B.b6z,B.kC],y.o)
B.awh=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.b6N=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.baM=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bcD=x([B.awh,B.b6N,B.baM],y.S)
B.xW=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b26=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aWn=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.b9H=x([B.xW,B.b26,B.aWn],y.S)
B.b4Z=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdF=x([B.NC,B.b4Z,B.eL],y.S)
B.bcM=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.b8y=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8d=x([B.bcM,B.b8y,B.eL],y.S)
B.aSZ=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aIp=x([B.xa,B.aSZ,B.eL],y.S)
B.R9=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aWl=x([B.R9,B.R1,B.eL],y.S)
B.b9B=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.NO=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aSW=x([B.b9B,B.NO,B.r3],y.S)
B.aOr=x([B.bcD,B.b9H,B.bdF,B.b8d,B.aIp,B.aWl,B.aSW,B.kC],y.o)
B.bb_=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b3c=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bc9=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b3G=x([B.bb_,B.b3c,B.bc9],y.S)
B.b3x=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.b9z=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.b66=x([B.xa,B.b3x,B.b9z],y.S)
B.bbn=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b3p=x([B.R9,B.bbn,B.eL],y.S)
B.bck=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b3u=x([B.xW,B.bck,B.r3],y.S)
B.Ra=x([B.eL,B.r3,B.eL],y.S)
B.aOo=x([B.b3G,B.b66,B.b3p,B.b3u,B.Ra,B.kC,B.kC,B.kC],y.o)
B.b5l=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b41=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b37=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.b6f=x([B.b5l,B.b41,B.b37],y.S)
B.aL9=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bd3=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b3I=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bd2=x([B.aL9,B.bd3,B.b3I],y.S)
B.bfa=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b31=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aSV=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.b8X=x([B.bfa,B.b31,B.aSV],y.S)
B.beL=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.b7W=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.b82=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b0E=x([B.beL,B.b7W,B.b82],y.S)
B.b1T=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b5C=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bbJ=x([B.b1T,B.b5C,B.xW],y.S)
B.aSO=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.beD=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b4e=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.at2=x([B.aSO,B.beD,B.b4e],y.S)
B.bfi=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b3s=x([B.bfi,B.NO,B.eL],y.S)
B.aSU=x([B.b6f,B.bd2,B.b8X,B.b0E,B.bbJ,B.at2,B.b3s,B.Ra],y.o)
B.bcr=x([B.b4B,B.aOr,B.aOo,B.aSU],y.M)
B.a6A=new A.ma(1,"rle8")
B.a6F=new A.ma(2,"rle4")
B.a6G=new A.ma(4,"jpeg")
B.a6H=new A.ma(5,"png")
B.a6I=new A.ma(7,"reserved7")
B.a6J=new A.ma(8,"reserved8")
B.a6K=new A.ma(9,"reserved9")
B.a6B=new A.ma(10,"reserved10")
B.a6C=new A.ma(11,"cmyk")
B.a6D=new A.ma(12,"cmykRle8")
B.a6E=new A.ma(13,"cmykRle4")
B.QF=x([B.BN,B.a6A,B.a6F,B.uy,B.a6G,B.a6H,B.uz,B.a6I,B.a6J,B.a6K,B.a6B,B.a6C,B.a6D,B.a6E],C.a5("G<ma>"))
B.xQ=x([0,128,192,224,240,248,252,254,255],y.t)
B.QV=x([137,80,78,71,13,10,26,10],y.t)
B.xR=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bcX=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bd8=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a5_=new A.Ko(0,"predictor")
B.bRU=new A.Ko(1,"crossColor")
B.bRV=new A.Ko(2,"subtractGreen")
B.a50=new A.Ko(3,"colorIndexing")
B.bdx=x([B.a5_,B.bRU,B.bRV,B.a50],C.a5("G<Ko>"))
B.eN=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.be9=x([A.dfP(),A.dfJ(),A.dfZ(),A.dfX(),A.dfR(),A.dfQ(),A.dfS()],y.y)
B.Rl=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bek=x([null,A.dgg(),A.dgh(),A.dgf()],C.a5("G<~(z,z,z,z,z,dU)?>"))
B.Rt=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.rh=x([0,36,72,109,145,182,218,255],y.t)
B.fF=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bez=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.j_=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bGP=new A.u5(0,"bitmap")
B.a2r=new A.u5(1,"grayscale")
B.bGQ=new A.u5(2,"indexed")
B.a2s=new A.u5(3,"rgb")
B.a2t=new A.u5(4,"cmyk")
B.bGR=new A.u5(5,"multiChannel")
B.bGS=new A.u5(6,"duoTone")
B.a2u=new A.u5(7,"lab")
B.beC=x([B.bGP,B.a2r,B.bGQ,B.a2s,B.a2t,B.bGR,B.bGS,B.a2u],C.a5("G<u5>"))
B.beY=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.rl=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aCR=x([2,6,2,6],y.t)
B.aSR=x([6,2,6,2],y.t)
B.aCP=x([2,2,6,6],y.t)
B.awf=x([1,3,3,9],y.t)
B.aOu=x([4,0,12,0],y.t)
B.aIu=x([3,1,9,3],y.t)
B.aZN=x([8,8,0,0],y.t)
B.aOv=x([4,12,0,0],y.t)
B.avJ=x([16,0,0,0],y.t)
B.asw=x([12,4,0,0],y.t)
B.aSS=x([6,6,2,2],y.t)
B.aIy=x([3,9,1,3],y.t)
B.asv=x([12,0,4,0],y.t)
B.b1W=x([9,3,3,1],y.t)
B.dJ=x([B.LB,B.aCR,B.xq,B.aSR,B.aCP,B.awf,B.aOu,B.aIu,B.aZN,B.aOv,B.avJ,B.asw,B.aSS,B.aIy,B.asv,B.b1W],y.S)
B.kD=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bz3={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.WO=new C.p(B.bz3,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.a5("p<r,z>"))
B.yf=new C.ao([34665,"exif",40965,"interop",34853,"gps"],C.a5("ao<z,r>"))
B.YL=new C.ao([B.fA,1,B.h8,3,B.h9,15,B.aM,255,B.d4,65535,B.iK,4294967295,B.k9,127,B.ka,32767,B.kb,2147483647,B.hK,1,B.iJ,1,B.k8,1],C.a5("ao<nM,z>"))
B.n2=new A.Cr(0,"invalid")
B.a2j=new A.Cr(1,"pbm")
B.a2k=new A.Cr(2,"pgm2")
B.zh=new A.Cr(3,"pgm5")
B.a2l=new A.Cr(4,"ppm3")
B.zi=new A.Cr(5,"ppm6")
B.At=new A.rI(0,"bilevel")
B.bPM=new A.rI(1,"gray4bit")
B.bPN=new A.rI(2,"gray")
B.bPO=new A.rI(3,"grayAlpha")
B.bPP=new A.rI(4,"palette")
B.a4c=new A.rI(5,"rgb")
B.bPQ=new A.rI(6,"rgba")
B.bPR=new A.rI(7,"yCbCrSub")
B.tI=new A.rI(8,"generic")
B.bPS=new A.rI(9,"invalid")
B.nw=new A.Rn(0,"undefined")
B.B_=new A.Rn(1,"lossy")
B.tP=new A.Rn(2,"lossless")
B.bSw=new A.Rn(3,"animated")
B.tY=new A.RL(0,"none")
B.bV1=new A.RL(1,"partial")
B.bV2=new A.RL(2,"full")
B.nz=new A.RL(3,"finish")})();(function staticFields(){$.vu=C.cL()
$.cvS=null
$.cGP=!1
$.cGQ=C.c([A.cxp(),A.dg0(),A.dg5(),A.dg6(),A.dg7(),A.dg8(),A.dg9(),A.dga(),A.dgb(),A.dgc(),A.dg1(),A.dg2(),A.dg3(),A.dg4(),A.cxp(),A.cxp()],C.a5("G<z(qL,z,z)>"))
$.i9=null
$.cBJ=C.cL()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dlu","cOR",()=>A.cvA(B.qK,B.JV,257,286,15))
x($,"dlt","cOQ",()=>A.cvA(B.NA,B.qF,0,30,15))
x($,"dls","cOP",()=>A.cvA(null,B.aCU,0,19,7))
x($,"di3","cMR",()=>A.aj1(B.bez))
x($,"di2","cMQ",()=>A.aj1(B.b29))
x($,"doW","cqW",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.ba("ProcessingSoftware",B.cl,v),254,A.ba("SubfileType",B.dt,1),255,A.ba("OldSubfileType",B.dt,1),256,A.ba("ImageWidth",B.dt,1),257,A.ba("ImageLength",B.dt,1),258,A.ba("BitsPerSample",B.bZ,1),259,A.ba("Compression",B.bZ,1),262,A.ba("PhotometricInterpretation",B.bZ,1),263,A.ba("Thresholding",B.bZ,1),264,A.ba("CellWidth",B.bZ,1),265,A.ba("CellLength",B.bZ,1),266,A.ba("FillOrder",B.bZ,1),269,A.ba("DocumentName",B.cl,v),270,A.ba("ImageDescription",B.cl,v),271,A.ba("Make",B.cl,v),272,A.ba("Model",B.cl,v),273,A.ba("StripOffsets",B.dt,v),274,A.ba("Orientation",B.bZ,1),277,A.ba("SamplesPerPixel",B.bZ,1),278,A.ba("RowsPerStrip",B.dt,1),279,A.ba("StripByteCounts",B.dt,1),280,A.ba("MinSampleValue",B.bZ,1),281,A.ba("MaxSampleValue",B.bZ,1),282,A.ba("XResolution",B.eu,1),283,A.ba("YResolution",B.eu,1),284,A.ba("PlanarConfiguration",B.bZ,1),285,A.ba("PageName",B.cl,v),286,A.ba("XPosition",B.eu,1),287,A.ba("YPosition",B.eu,1),290,A.ba("GrayResponseUnit",B.bZ,1),291,A.ba("GrayResponseCurve",B.az,v),292,A.ba("T4Options",B.az,v),293,A.ba("T6Options",B.az,v),296,A.ba("ResolutionUnit",B.bZ,1),297,A.ba("PageNumber",B.bZ,2),300,A.ba("ColorResponseUnit",B.az,v),301,A.ba("TransferFunction",B.bZ,768),305,A.ba("Software",B.cl,v),306,A.ba("DateTime",B.cl,v),315,A.ba("Artist",B.cl,v),316,A.ba("HostComputer",B.cl,v),317,A.ba("Predictor",B.bZ,1),318,A.ba("WhitePoint",B.eu,2),319,A.ba("PrimaryChromaticities",B.eu,6),320,A.ba("ColorMap",B.bZ,v),321,A.ba("HalftoneHints",B.bZ,2),322,A.ba("TileWidth",B.dt,1),323,A.ba("TileLength",B.dt,1),324,A.ba("TileOffsets",B.dt,v),325,A.ba("TileByteCounts",B.az,v),326,A.ba("BadFaxLines",B.az,v),327,A.ba("CleanFaxData",B.az,v),328,A.ba("ConsecutiveBadFaxLines",B.az,v),332,A.ba("InkSet",B.az,v),333,A.ba("InkNames",B.az,v),334,A.ba("NumberofInks",B.az,v),336,A.ba("DotRange",B.az,v),337,A.ba("TargetPrinter",B.cl,v),338,A.ba("ExtraSamples",B.az,v),339,A.ba("SampleFormat",B.bZ,1),340,A.ba("SMinSampleValue",B.az,v),341,A.ba("SMaxSampleValue",B.az,v),342,A.ba("TransferRange",B.az,v),343,A.ba("ClipPath",B.az,v),512,A.ba("JPEGProc",B.az,v),513,A.ba("JPEGInterchangeFormat",B.az,v),514,A.ba("JPEGInterchangeFormatLength",B.az,v),529,A.ba("YCbCrCoefficients",B.eu,3),530,A.ba("YCbCrSubSampling",B.bZ,1),531,A.ba("YCbCrPositioning",B.bZ,1),532,A.ba("ReferenceBlackWhite",B.eu,6),700,A.ba("ApplicationNotes",B.bZ,1),18246,A.ba("Rating",B.bZ,1),33421,A.ba("CFARepeatPatternDim",B.az,v),33422,A.ba("CFAPattern",B.az,v),33423,A.ba("BatteryLevel",B.az,v),33432,A.ba("Copyright",B.cl,v),33434,A.ba("ExposureTime",B.eu,1),33437,A.ba("FNumber",B.eu,v),33723,A.ba("IPTC-NAA",B.dt,1),34665,A.ba("ExifOffset",B.az,v),34675,A.ba("InterColorProfile",B.az,v),34850,A.ba("ExposureProgram",B.bZ,1),34852,A.ba("SpectralSensitivity",B.cl,v),34853,A.ba("GPSOffset",B.az,v),34855,A.ba(u,B.dt,1),34856,A.ba("OECF",B.az,v),34864,A.ba("SensitivityType",B.bZ,1),34866,A.ba("RecommendedExposureIndex",B.dt,1),34867,A.ba(u,B.dt,1),36864,A.ba("ExifVersion",B.hQ,v),36867,A.ba("DateTimeOriginal",B.cl,v),36868,A.ba("DateTimeDigitized",B.cl,v),36880,A.ba("OffsetTime",B.cl,v),36881,A.ba("OffsetTimeOriginal",B.cl,v),36882,A.ba("OffsetTimeDigitized",B.cl,v),37121,A.ba("ComponentsConfiguration",B.hQ,v),37122,A.ba("CompressedBitsPerPixel",B.az,v),37377,A.ba("ShutterSpeedValue",B.az,v),37378,A.ba("ApertureValue",B.az,v),37379,A.ba("BrightnessValue",B.az,v),37380,A.ba("ExposureBiasValue",B.az,v),37381,A.ba("MaxApertureValue",B.az,v),37382,A.ba("SubjectDistance",B.az,v),37383,A.ba("MeteringMode",B.az,v),37384,A.ba("LightSource",B.az,v),37385,A.ba("Flash",B.az,v),37386,A.ba("FocalLength",B.az,v),37396,A.ba("SubjectArea",B.az,v),37500,A.ba("MakerNote",B.hQ,v),37510,A.ba("UserComment",B.hQ,v),37520,A.ba("SubSecTime",B.az,v),37521,A.ba("SubSecTimeOriginal",B.az,v),37522,A.ba("SubSecTimeDigitized",B.az,v),40091,A.ba("XPTitle",B.az,v),40092,A.ba("XPComment",B.az,v),40093,A.ba("XPAuthor",B.az,v),40094,A.ba("XPKeywords",B.az,v),40095,A.ba("XPSubject",B.az,v),40960,A.ba("FlashPixVersion",B.az,v),40961,A.ba("ColorSpace",B.bZ,1),40962,A.ba("ExifImageWidth",B.bZ,1),40963,A.ba("ExifImageLength",B.bZ,1),40964,A.ba("RelatedSoundFile",B.az,v),40965,A.ba("InteroperabilityOffset",B.az,v),41483,A.ba("FlashEnergy",B.az,v),41484,A.ba("SpatialFrequencyResponse",B.az,v),41486,A.ba("FocalPlaneXResolution",B.az,v),41487,A.ba("FocalPlaneYResolution",B.az,v),41488,A.ba("FocalPlaneResolutionUnit",B.az,v),41492,A.ba("SubjectLocation",B.az,v),41493,A.ba("ExposureIndex",B.az,v),41495,A.ba("SensingMethod",B.az,v),41728,A.ba("FileSource",B.az,v),41729,A.ba("SceneType",B.az,v),41730,A.ba("CVAPattern",B.az,v),41985,A.ba("CustomRendered",B.az,v),41986,A.ba("ExposureMode",B.az,v),41987,A.ba("WhiteBalance",B.az,v),41988,A.ba("DigitalZoomRatio",B.az,v),41989,A.ba("FocalLengthIn35mmFilm",B.az,v),41990,A.ba("SceneCaptureType",B.az,v),41991,A.ba("GainControl",B.az,v),41992,A.ba("Contrast",B.az,v),41993,A.ba("Saturation",B.az,v),41994,A.ba("Sharpness",B.az,v),41995,A.ba("DeviceSettingDescription",B.az,v),41996,A.ba("SubjectDistanceRange",B.az,v),42016,A.ba("ImageUniqueID",B.az,v),42032,A.ba("CameraOwnerName",B.cl,v),42033,A.ba("BodySerialNumber",B.cl,v),42034,A.ba("LensSpecification",B.az,v),42035,A.ba("LensMake",B.cl,v),42036,A.ba("LensModel",B.cl,v),42037,A.ba("LensSerialNumber",B.cl,v),42240,A.ba("Gamma",B.eu,1),50341,A.ba("PrintIM",B.az,v),59932,A.ba("Padding",B.az,v),59933,A.ba("OffsetSchema",B.az,v),65e3,A.ba("OwnerName",B.cl,v),65001,A.ba("SerialNumber",B.cl,v)],y.p,C.a5("ah1"))})
w($,"dkE","aLd",()=>C.HU(511))
w($,"dkF","cqH",()=>C.HU(511))
w($,"dkH","cqI",()=>A.cDS(2041))
w($,"dkI","cqJ",()=>A.cDS(225))
w($,"dkG","pP",()=>C.HU(766))
x($,"djj","cNy",()=>A.cCz(0,0,0))
x($,"dlY","oG",()=>C.HU(1))
x($,"dlZ","pR",()=>A.cXx(D.Y.gar($.oG()),0,null))
x($,"dlR","oF",()=>A.cZe(1))
x($,"dlS","pQ",()=>J.cRg(D.dy.gar($.oF()),0,null))
x($,"dlT","i5",()=>C.cZh(1))
x($,"dlV","lG",()=>J.cr5(D.cx.gar($.i5()),0,null))
x($,"dlU","Em",()=>A.cW8(D.cx.gar($.i5())))
x($,"dlO","aLf",()=>C.ctx(1))
x($,"dlP","cqM",()=>A.cGv(D.df.gar($.aLf()),0))
x($,"dlM","cy_",()=>C.b6J(1))
x($,"dlN","cP6",()=>A.cGv(D.hf.gar($.cy_()),0))
x($,"dlW","cy0",()=>A.d2H(1))
x($,"dlX","cP8",()=>{var v=$.cy0()
return A.cW9(v.gar(v))})})()};
(a=>{a["a16iWcvpIKMmVHCox1JzYJbeaKI="]=a.current})($__dart_deferred_initializers__);