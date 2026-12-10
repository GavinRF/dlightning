((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
alM(d){var x=new A.b3L()
x.aHP(d)
return x},
b3L:function b3L(){this.a=$
this.b=0
this.c=2147483647},
bs3:function bs3(){},
clu:function clu(){},
bs4:function bs4(){},
clv:function clv(){},
cZN(d,e,f,g){var x=A.czs(),w=A.czs(),v=A.czs(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aWu(d,f,x,w,v,u,t,s)
x.aNW(e,g)
x.aNV(B.of)
return x},
cFc(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
czs(){return new A.bPO()},
dab(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dac(r,s)
v&2&&C.I(d)
d[t]=r}},
dac(d,e){var x,w=0
do{x=A.qk(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qk(w,1)},
cMm(d){return d<256?B.Pc[d]:B.Pc[256+A.qk(d,7)]},
czJ(d,e,f,g,h){return new A.cgb(d,e,f,g,h)},
qk(d,e){if(d>=0)return D.i.n4(d,e)
else return D.i.n4(d,e)+D.i.ek(2,(~e>>>0)+65536&65535)},
To:function To(d,e){this.a=d
this.b=e},
aWu:function aWu(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ao=_.ab=_.a4=_.C=_.bA=_.bN=_.y2=_.y1=_.xr=$},
tw:function tw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bPO:function bPO(){this.c=this.b=this.a=$},
cgb:function cgb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b4T:function b4T(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bs2:function bs2(){},
ayW:function ayW(){},
afw:function afw(d,e){this.a=d
this.b=e},
amr(d,e,f,g){var x,w,v=new A.b4Z(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cC(d))
x=J.dU(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b4Z:function b4Z(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b5_:function b5_(){},
cxF(d,e){var x=e==null?32768:e
return new A.aqj(new Uint8Array(x),d)},
aqj:function aqj(d,e){this.b=0
this.c=d
this.a=e},
bcI:function bcI(){},
aTJ:function aTJ(d,e){this.a=d
this.b=e},
iC:function iC(d){this.a=-1
this.b=d},
NW:function NW(d){this.a=d},
NX:function NX(d){this.a=d},
NY:function NY(d){this.a=d},
NZ:function NZ(d){this.a=d},
O_:function O_(d){this.a=d},
O0:function O0(d){this.a=d},
O2:function O2(d,e){this.a=d
this.b=e},
O3:function O3(d){this.a=d},
O4:function O4(d,e){this.a=d
this.b=e},
O5:function O5(d){this.a=d},
O6:function O6(d,e){this.a=d
this.b=e},
cYG(d,e,f,g){var x=new A.Gz(new Uint8Array(4))
x.aHF(d,e,f,g)
return x},
yQ:function yQ(d){this.a=d},
ago:function ago(d){this.a=d},
Gz:function Gz(d){this.a=d},
aPe(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0k.h(0,f)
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
case 1:return D.i.Y(C.cd(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cd(d),6)
case 2:return D.i.Y(C.cd(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.cd(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cd(d),14)
case 2:return D.i.Y(C.cd(d),12)
case 3:return D.i.Y(C.cd(d),8)
case 4:return d
case 5:return C.cd(d)<<8>>>0
case 6:return D.i.Y(C.cd(d),9)
case 7:return D.i.Y(C.cd(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cd(d),30)
case 2:return D.i.Y(C.cd(d),28)
case 3:return D.i.Y(C.cd(d),24)
case 4:return D.i.Y(C.cd(d),16)
case 5:return d
case 6:return D.i.Y(C.cd(d),25)
case 7:return D.i.Y(C.cd(d),17)
case 8:return D.i.Y(C.cd(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cd(d),5)
case 2:return d<=0?0:D.i.Y(C.cd(d),3)
case 3:return d<=0?0:C.cd(d)<<1>>>0
case 4:return d<=0?0:C.cd(d)*516
case 5:return d<=0?0:C.cd(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cd(d),15)
case 2:return d<=0?0:D.i.Y(C.cd(d),11)
case 3:return d<=0?0:D.i.Y(C.cd(d),7)
case 4:return d<=0?0:C.cd(d)<<1>>>0
case 5:return d<=0?0:C.cd(d)*131076
case 6:return D.i.Y(C.cd(d),8)
case 7:return d
case 8:return C.cd(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cd(d),29)
case 2:return d<=0?0:D.i.Y(C.cd(d),27)
case 3:return d<=0?0:D.i.Y(C.cd(d),23)
case 4:return d<=0?0:D.i.Y(C.cd(d),16)
case 5:return d<=0?0:C.cd(d)<<1>>>0
case 6:return D.i.Y(C.cd(d),24)
case 7:return D.i.Y(C.cd(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.F(D.k.av(d,0,1)*3)
case 2:return D.k.F(D.k.av(d,0,1)*15)
case 3:return D.k.F(D.k.av(d,0,1)*255)
case 4:return D.k.F(D.k.av(d,0,1)*65535)
case 5:return D.k.F(D.k.av(d,0,1)*4294967295)
case 6:return D.k.F(d<0?D.k.av(d,-1,1)*128:D.k.av(d,-1,1)*127)
case 7:return D.k.F(d<0?D.k.av(d,-1,1)*32768:D.k.av(d,-1,1)*32767)
case 8:return D.k.F(d<0?D.k.av(d,-1,1)*2147483648:D.k.av(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
no:function no(d,e){this.a=d
this.b=e},
afe:function afe(d,e){this.a=d
this.b=e},
YA(d){var x=new A.OU(C.O(y.N,y.P))
x.aHQ(d)
return x},
cww(d){var x=new A.OU(C.O(y.N,y.P))
x.mW(0,d)
return x},
OU:function OU(d){this.a=d},
aCI:function aCI(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ajN(d,e)},
ajN:function ajN(d,e){this.a=d
this.b=e},
uj:function uj(d){this.a=d},
b40:function b40(d){this.a=d},
cGZ(d){var x=new A.qL(C.O(y.p,y.r),new A.uj(C.O(y.N,y.P)))
x.bc_(d)
return x},
qL:function qL(d,e){this.a=d
this.b=e},
b41:function b41(d){this.a=d},
b42:function b42(d){this.a=d},
cH5(d,e){var x=new A.Ig(new Uint16Array(e))
x.aHV(d,e)
return x},
cH0(d,e){var x=new A.wL(new Uint32Array(e))
x.aHS(d,e)
return x},
cH1(d,e){var x,w=J.ht(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Rg(d.ac(),d.ac())
return new A.Ic(w)},
cH4(d,e){var x=new A.If(new Int16Array(e))
x.aHU(d,e)
return x},
cH2(d,e){var x=new A.Id(new Int32Array(e))
x.aHT(d,e)
return x},
cH3(d,e){var x,w,v,u,t=J.ht(e,y.i)
for(x=0;x<e;++x){w=d.ac()
v=$.ik()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lY()
u=w[0]
v[0]=d.ac()
t[x]=new A.Rg(u,w[0])}return new A.Ie(t)},
cH6(d,e){var x=new A.Pp(new Float32Array(e))
x.aHW(d,e)
return x},
cH_(d,e){var x=new A.Po(new Float64Array(e))
x.aHR(d,e)
return x},
ns:function ns(d,e){this.a=d
this.b=e},
kC:function kC(){},
zs:function zs(d){this.a=d},
Ib:function Ib(d){this.a=d},
Ig:function Ig(d){this.a=d},
wL:function wL(d){this.a=d},
Ic:function Ic(d){this.a=d},
CR:function CR(d){this.a=d},
If:function If(d){this.a=d},
Id:function Id(d){this.a=d},
Ie:function Ie(d){this.a=d},
Pp:function Pp(d){this.a=d},
Po:function Po(d){this.a=d},
Pq:function Pq(d){this.a=d},
cE9(d){var x,w,v=new A.aSt()
if(!A.cvD(d))C.aA(A.cm("Not a bitmap file."))
d.d+=2
x=d.ac()
w=$.ik()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lY()
d.d+=4
w[0]=d.ac()
v.b=x[0]
return v},
cvD(d){if(d.c-d.d<2)return!1
return A.cA(d,null,0).au()===19778},
cXK(d,e){var x,w,v,u,t=e==null?A.cE9(d):e,s=d.d,r=d.ac(),q=d.ac(),p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lY()
x=q[0]
p[0]=d.ac()
q=q[0]
w=d.au()
v=d.au()
u=B.Te[d.ac()]
d.ac()
p[0]=d.ac()
p[0]=d.ac()
p=d.ac()
d.ac()
s=new A.Gb(t,x,q,r,w,v,u,p,s)
s.a89(d,e)
return s},
mC:function mC(d,e){this.a=d
this.b=e},
aSt:function aSt(){this.b=$},
Gb:function Gb(d,e,f,g,h,i,j,k,l){var _=this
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
WF:function WF(d){this.a=$
this.b=null
this.c=d},
aSs:function aSs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWE:function aWE(d){this.a=$
this.b=null
this.c=d},
aWc:function aWc(){},
aWg:function aWg(){},
ajV:function ajV(d){this.c=d},
amu:function amu(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
OY:function OY(d,e){this.a=d
this.b=e},
Hk:function Hk(d,e){this.a=d
this.b=e},
ajW:function ajW(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cFR(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b54(f,e)
case 2:return new A.amw(f,g==null?1:g,e)
case 3:return new A.amw(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b52(f,x,e)
w.aI0(e,f,x)
return w
case 5:return new A.b53(f,g==null?16:g,e)
case 6:return new A.amu(f,g==null?32:g,!1,e)
case 7:return new A.amu(f,g==null?32:g,!0,e)
default:throw C.t(A.cm("Invalid compression type: "+d.j(0)))}},
u8:function u8(d,e){this.a=d
this.b=e},
aZS:function aZS(){},
b51:function b51(){},
d01(d,e,f,g){var x,w,v,u,t,s,r,q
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
r=J.ka(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ajX()
A.d02(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cm("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d_Z(s,w,v,r)
A.d00(s,r,d,u,v,g,f)},
d00(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b4(g+7,8)
for(x=0;f.d<n;){A.cwy(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n4(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cwz(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cm(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cwy(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n4(o[0],w)&D.i.ek(1,s)-1)>>>0){o[1]=w
r=A.cwz(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cm(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eB(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cwz(v.b,h,o,f,j,x,i)}else throw C.t(A.cm(p))}if(x!==i)throw C.t(A.cm("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cwz(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cwy(f,g)
x=f[1]-8
f[1]=x
w=D.i.n4(f[0],x)&255
if(i+w>j)throw C.t(A.cm(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cm(s))
i=t}return i},
d_Z(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ij(u,t)!==0)throw C.t(A.cm(n))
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
d02(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cm(s))
w=A.cFS(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cm(s))
v=A.cFS(8,p,d)+6
if(f+v>x)throw C.t(A.cm(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cm(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d0_(h)},
d0_(d){var x,w,v,u,t,s=C.c8(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cwy(d,e){d[0]=((d[0]<<8|e.cs())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cFS(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n4(e[0],x)&D.i.ek(1,d)-1)>>>0},
ajX:function ajX(){this.b=this.a=0
this.c=null},
d03(d){var x=new A.ajY(C.b([],y.m))
x.a8b(d)
return x},
d04(d){var x=A.dd(d,!1,null,0)
if(x.ac()!==20000630)return!1
if(x.cs()!==2)return!1
if((x.qj()&4294967289)>>>0!==0)return!1
return!0},
ajY:function ajY(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cHo(d,e,f){var x=new A.amv(d,C.b([],y.Q),C.O(y.N,y.n),B.GN,e)
x.aHK(d,e,f)
return x},
YG:function YG(){},
aZU:function aZU(d,e){this.a=d
this.b=e},
amv:function amv(d,e,f,g,h){var _=this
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
b52:function b52(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aH0:function aH0(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b53:function b53(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b54:function b54(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
amw:function amw(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aZT:function aZT(){this.a=null},
cGB(d){var x=new Uint8Array(d*3)
return new A.Zt(A.d0Y(d),d,null,new A.uI(x,d,3))},
d0X(d){return new A.Zt(d.a,d.b,d.c,A.cIO(d.d))},
d0Y(d){var x
for(x=1;x<=8;++x)if(D.i.ek(1,x)>=d)return x
return 0},
Zt:function Zt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Zu:function Zu(){},
amx:function amx(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
al6:function al6(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b2h:function b2h(){var _=this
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
cGV(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.apc[x]===B.Hu)return null
w=d.au()
v=J.ht(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.am3(d.ac(),d.ac())}return new A.b3X(w,v)},
Pm:function Pm(d,e){this.a=d
this.b=e},
b3X:function b3X(d,e){this.d=d
this.e=e},
am3:function am3(d,e){this.d=d
this.e=e},
b3W:function b3W(d,e,f,g,h,i,j,k,l){var _=this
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
am2:function am2(){this.b=this.a=null},
agu:function agu(d,e,f){this.e=d
this.f=e
this.r=f},
HX:function HX(){},
HY:function HY(d){this.a=d},
ZP:function ZP(d){this.a=d},
b5p:function b5p(){this.d=null},
Dc:function Dc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b5s(){var x=C.c8(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.wX(0,v)
v=J.wX(0,v)
return new A.b5r(new A.OU(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b5r:function b5r(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b5t:function b5t(d,e){this.a=d
this.b=e},
TT:function TT(d){this.a=d
this.b=0},
amH:function amH(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b5v:function b5v(){this.b=this.a=0},
b5w:function b5w(){this.r=this.f=$},
amI:function amI(d,e,f,g,h,i,j,k){var _=this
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
PZ:function PZ(){},
QZ:function QZ(d,e){this.a=d
this.b=e},
a1z:function a1z(d,e){this.a=d
this.b=e},
a1B:function a1B(){},
amy:function amy(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cxd(){var x=y.N
return new A.b55(C.O(x,x),C.b([],y.d),C.b([],y.t))},
DI:function DI(d,e){this.a=d
this.b=e},
beK:function beK(){},
b55:function b55(d,e,f){var _=this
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
a1A:function a1A(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
DJ:function DJ(d,e){this.a=d
this.b=e},
K5:function K5(d){this.b=this.a=0
this.e=d},
beL:function beL(d){this.b=this.a=null
this.c=d},
beM:function beM(){},
arF:function arF(){this.a=null},
arG:function arG(){this.a=null},
xs:function xs(){},
arI:function arI(){this.a=null},
arJ:function arJ(){this.a=null},
arM:function arM(){this.a=null},
arN:function arN(){this.a=null},
a1Q:function a1Q(d){this.b=d},
arL:function arL(){this.c=null},
bfu:function bfu(){var _=this
_.w=_.r=_.f=_.e=$},
R7:function R7(d){this.a=d
this.c=null},
cy2(d){var x=new A.bfw(C.O(y.p,y.a2))
x.aIg(d)
return x},
cy6(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.F(D.k.av((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bfx(d,e){if(e===0)return 0
return D.i.F(D.i.av(D.k.F(255*(1-(1-d/255)/(e/255))),0,255))},
bfz(d,e){return D.i.F(D.i.av(d+e-255,0,255))},
cy8(d,e){return D.i.F(D.i.av(255-(255-e)*(255-d),0,255))},
bfy(d,e){if(e===255)return 255
return D.k.F(D.k.av(d/255/(1-e/255)*255,0,255))},
cy9(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
cy4(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
cya(d,e){if(e<128)return A.bfx(d,2*e)
else return A.bfy(d,2*(e-128))},
cy5(d,e){var x
if(e<128)return A.bfz(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cy7(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cy3(d,e){return D.k.af(e+d-2*e*d/255)},
pV(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cJq(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a2)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.is(b2,b2,B.aI,0,B.bT,b7,b2,0,v,b2,B.aI,b6,!1)
if(t===-1)throw C.t(A.cm("PSD: unsupported bit depth: "+C.C(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.ga9(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gP(x)
n+=t
switch(b4){case B.a5k:j.saA(0,A.pV(r.c,n,t))
j.saL(A.pV(q.c,n,t))
j.saM(0,A.pV(p.c,n,t))
j.saK(0,v?A.pV(o.c,n,t):255)
if(j.gaK(j)!==0){j.saA(0,(j.gaA(j)+j.gaK(j)-255)*255/j.gaK(j))
j.saL((j.gaL()+j.gaK(j)-255)*255/j.gaK(j))
j.saM(0,(j.gaM(j)+j.gaK(j)-255)*255/j.gaK(j))}break
case B.a5m:i=A.pV(r.c,n,t)
h=A.pV(q.c,n,t)
g=A.pV(p.c,n,t)
f=v?A.pV(o.c,n,t):255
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
a7=[D.k.F(D.k.av(a4*255,0,255)),D.k.F(D.k.av(a5*255,0,255)),D.k.F(D.k.av(a6*255,0,255))]
j.saA(0,a7[0])
j.saL(a7[1])
j.saM(0,a7[2])
j.saK(0,f)
break
case B.a5j:a8=A.pV(r.c,n,t)
f=k?A.pV(o.c,n,t):255
j.saA(0,a8)
j.saL(a8)
j.saM(0,a8)
j.saK(0,f)
break
case B.a5l:a9=A.pV(r.c,n,t)
b0=A.pV(q.c,n,t)
e=A.pV(p.c,n,t)
b1=A.pV(b3.h(0,l?-1:3).c,n,t)
f=m?A.pV(o.c,n,t):255
a7=A.cP0(255-a9,255-b0,255-e,255-b1)
j.saA(0,a7[0])
j.saL(a7[1])
j.saM(0,a7[2])
j.saK(0,f)
break
default:throw C.t(A.cm("Unhandled color mode: "+C.C(b4)))}}return s},
uQ:function uQ(d,e){this.a=d
this.b=e},
bfw:function bfw(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
arH:function arH(){},
arK:function arK(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d5k(d,e){var x,w
switch(d){case"lsct":x=new A.arL()
w=e.c-e.d
e.ac()
if(w>=12){if(e.iI(4)!=="8BIM")C.aA(A.cm("Invalid key in layer additional data"))
x.c=e.iI(4)}if(w>=16)e.ac()
return x
default:return new A.a1Q(e)}},
R8:function R8(){},
bfv:function bfv(){this.a=null},
a1S:function a1S(){},
uR:function uR(d,e,f){this.a=d
this.b=e
this.c=f},
lI:function lI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1R:function a1R(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
R9:function R9(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
arO:function arO(){this.y=this.b=this.a=0},
A8(d,e){return(B.rN[d>>>8]<<17|B.rN[e>>>8]<<16|B.rN[d&255]<<1|B.rN[e&255])>>>0},
t2:function t2(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bfB:function bfB(){this.b=this.a=null},
avI:function avI(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oP:function oP(d,e){this.a=d
this.b=e},
boE:function boE(){this.a=null
this.b=$},
boQ:function boQ(d){this.a=d
this.c=this.b=0},
avL:function avL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cyL(d,e,f){var x=new A.boS(e,d),w=y.s
x.e=C.c8(e,null,!1,w)
x.f=C.c8(e,null,!1,w)
return x},
boS:function boS(d,e){var _=this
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
avM:function avM(d,e,f,g){var _=this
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
Ly:function Ly(d,e){this.a=d
this.b=e},
l9:function l9(d,e){this.a=d
this.b=e},
tk:function tk(d,e){this.a=d
this.b=e},
boT:function boT(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cI_(){return new A.b7a(new Uint8Array(4096))},
b7a:function b7a(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
boR:function boR(){this.b=this.a=null
this.c=$},
cz1(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c8(8,null,!1,y.ak),s=C.c8(4,null,!1,y.Z)
return new A.bq8(d,e,new A.bqe(),new A.bqi(),new A.bqa(x,w),new A.bqk(v,u),t,s,new Uint8Array(4))},
cLC(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bq8:function bq8(d,e,f,g,h,i,j,k,l){var _=this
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
_.a4=_.C=$
_.ab=null
_.ao=$},
bql:function bql(){},
cLz(d){var x=new A.a59(d)
x.b=254
x.c=0
x.d=-8
return x},
a59:function a59(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f9(d,e,f){return D.i.ke(D.i.Y(d+2*e+f+2,2),32)},
d8x(d){var x,w=C.b([A.f9(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.f9(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.f9(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.f9(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xR(x*32,4,w)},
d8p(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cA(d,null,0),r=s.KX(),q=A.f9(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KX()
r=A.f9(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.KX()
q=A.f9(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.KX()
r=A.f9(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d8n(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.vO(v,u,u+4,x)}},
cz2(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qo()[v+J.K(d.a,d.d+(-32+u))]
J.cj(d.a,d.d+(x+u),t)}x+=32}},
d8v(d){A.cz2(d,4)},
d8w(d){A.cz2(d,8)},
d8u(d){A.cz2(d,16)},
d8t(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.f9(v,u,t))
x=A.f9(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.f9(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.f9(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.f9(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.f9(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.f9(o,p,q))},
d8s(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.f9(w,v,u))
x=A.f9(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.f9(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.f9(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.f9(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.f9(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.f9(q,p,p))},
d8z(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.ke(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.ke(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.ke(D.i.Y(r+q+1,1),32))
d.m(0,96,A.f9(v,w,x))
d.m(0,64,A.f9(w,x,u))
p=A.f9(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.f9(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.f9(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.f9(s,r,q))},
d8y(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
d.m(0,32,A.f9(w,v,u))
x=A.f9(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.f9(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.f9(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.f9(s,r,q))
d.m(0,99,A.f9(r,q,p))},
d8q(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.ke(D.i.Y(w+v+1,1),32))
x=D.i.ke(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.ke(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.f9(w,v,u))
x=A.f9(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.f9(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d8o(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.ke(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.ke(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.ke(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.ke(D.i.Y(u+v+1,1),32))
d.m(0,3,A.f9(s,r,q))
d.m(0,2,A.f9(t,s,r))
p=A.f9(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.f9(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.f9(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.f9(u,v,w))},
d8K(d){var x
for(x=0;x<16;++x)d.qc(x*32,16,d,-32)},
d8I(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vO(u,t,t+16,v)
x+=32}},
bqc(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.vO(w,v,v+16,d)}},
d8A(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bqc(D.i.Y(x,5),d)},
d8C(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bqc(D.i.Y(x,4),d)},
d8B(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bqc(D.i.Y(x,4),d)},
d8D(d){A.bqc(128,d)},
d8L(d){var x
for(x=0;x<8;++x)d.qc(x*32,8,d,-32)},
d8J(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vO(u,t,t+8,v)
x+=32}},
bqd(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.vO(w,v,v+8,d)}},
d8E(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bqd(D.i.Y(x,4),d)},
d8F(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bqd(D.i.Y(x,3),d)},
d8G(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bqd(D.i.Y(x,3),d)},
d8H(d){A.bqd(128,d)},
EB(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bqb(d,e,f,g,h){A.EB(d,0,0,e,f+g)
A.EB(d,0,1,e,f+h)
A.EB(d,0,2,e,f-h)
A.EB(d,0,3,e,f-g)},
d8r(){var x,w,v,u
if(!$.cLA){for(x=-255;x<=255;++x){w=$.aQ2()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cuF()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cuG()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cuH()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qo()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cLA=!0}},
bq9:function bq9(){},
d8m(){var x,w=J.ka(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a58(w)},
d9_(){var x,w,v,u,t=new Uint8Array(3),s=J.ka(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.ka(8,x)
for(u=0;u<8;++u)v[u]=A.d8m()
s[w]=v}D.T.is(t,0,3,255)
return new A.bqj(t,s)},
bqe:function bqe(){this.d=$},
bqi:function bqi(){},
bqk:function bqk(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a58:function a58(d){this.a=d},
bqj:function bqj(d,e){this.a=d
this.b=e},
bqa:function bqa(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
LL:function LL(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
awo:function awo(){this.b=this.a=0},
awq:function awq(d,e,f){this.a=d
this.b=e
this.c=f},
awp:function awp(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
awr:function awr(d,e,f){this.a=d
this.b=e
this.c=f},
cz3(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.awm(d,u)
u=t.d=J.dU(D.cu.gal(u),0,null)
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
return new A.a5a(t,e,w,v)},
EC(d,e){return D.i.Y(d+D.i.ek(1,e)-1,e)},
a5a:function a5a(d,e,f,g){var _=this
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
amz:function amz(d,e,f,g){var _=this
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
awm:function awm(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bqf:function bqf(d,e){this.a=d
this.b=e},
bqg(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
AM(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
LN(d){if(d<0)return 0
if(d>255)return 255
return d},
bqh(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d8M(d,e,f){return 4278190080},
d8N(d,e,f){return e},
d8S(d,e,f){return d[f]},
d8T(d,e,f){return d[f+1]},
d8U(d,e,f){return d[f-1]},
d8V(d,e,f){var x=d[f]
return A.AM(A.AM(e,d[f+1]),x)},
d8W(d,e,f){return A.AM(e,d[f-1])},
d8X(d,e,f){return A.AM(e,d[f])},
d8Y(d,e,f){return A.AM(d[f-1],d[f])},
d8Z(d,e,f){return A.AM(d[f],d[f+1])},
d8O(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.AM(A.AM(e,x),A.AM(w,v))},
d8P(d,e,f){var x=d[f],w=d[f-1]
return A.bqh(x>>>24,e>>>24,w>>>24)+A.bqh(x>>>16&255,e>>>16&255,w>>>16&255)+A.bqh(x>>>8&255,e>>>8&255,w>>>8&255)+A.bqh(x&255,e&255,w&255)<=0?x:e},
d8Q(d,e,f){var x=d[f],w=d[f-1]
return(A.LN((e>>>24)+(x>>>24)-(w>>>24))<<24|A.LN((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.LN((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.LN((e&255)+(x&255)-(w&255)))>>>0},
d8R(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.AM(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.LN(u+D.i.b4(u-(t>>>24),2))<<24|A.LN(x+D.i.b4(x-(t>>>16&255),2))<<16|A.LN(w+D.i.b4(w-(t>>>8&255),2))<<8|A.LN(v+D.i.b4(v-(t&255),2)))>>>0},
LM:function LM(d,e){this.a=d
this.b=e},
awn:function awn(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
br3:function br3(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a5j:function a5j(){},
amA:function amA(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cGR(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.alN(x,w,new Int16Array(128))
x.a_X(0)
return x},
d18(){var x,w=J.ka(5,y.x)
for(x=0;x<5;++x)w[x]=A.cGR()
return new A.ZB(w)},
alN:function alN(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
ZB:function ZB(d){this.a=d},
SU:function SU(d,e){this.a=d
this.b=e},
awJ:function awJ(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
amB:function amB(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
awI:function awI(){this.b=this.a=null},
cGU(d){return new A.ZR(d.a,d.b,D.T.jq(d.c,0))},
b3V:function b3V(d,e){this.a=d
this.b=e},
ZR:function ZR(d,e,f){this.a=d
this.b=e
this.c=f},
is(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nt(null,null,null,d,k,h,g,0)
x.gj7().push(x)
x.aeb(o,i,e,f,j,l,m,n,p)
return x},
Ps(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.YA(t)
x=d.c
x=x==null?u:A.cGU(x)
w=d.w
v=d.r
t=new A.nt(u,x,t,u,v,w,d.y,d.z)
t.aHZ(d,e,f,g)
return t},
CS(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pL(0,f)
x=d.e
x=x==null?t:A.YA(x)
w=d.c
w=w==null?t:A.cGU(w)
v=d.w
u=d.r
s=new A.nt(s,w,x,t,u,v,d.y,d.z)
s.aHX(d,e,f)
return s},
akX:function akX(d,e){this.a=d
this.b=e},
nt:function nt(d,e,f,g,h,i,j,k){var _=this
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
b4J:function b4J(d,e){this.a=d
this.b=e},
b4I:function b4I(){},
mH:function mH(){},
d1H(d,e,f){return new A.Pv(new Uint16Array(d*e*f),d,e,f)},
Pv:function Pv(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d1I(d,e,f){return new A.Pw(new Float32Array(d*e*f),d,e,f)},
Pw:function Pw(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZX:function ZX(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZY:function ZY(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZZ:function ZZ(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a__:function a__(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Px:function Px(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Py:function Py(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Pz:function Pz(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d1J(d,e,f){return new A.PA(new Uint32Array(d*e*f),d,e,f)},
PA:function PA(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
PB:function PB(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cH8(d,e,f){return new A.PC(new Uint8Array(d*e*f),null,d,e,f)},
PC:function PC(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
amC:function amC(d,e){this.a=d
this.b=e},
bdh:function bdh(){},
aqx:function aqx(d,e,f){this.c=d
this.a=e
this.b=f},
aqy:function aqy(d,e,f){this.c=d
this.a=e
this.b=f},
aqz:function aqz(d,e,f){this.c=d
this.a=e
this.b=f},
aqA:function aqA(d,e,f){this.c=d
this.a=e
this.b=f},
aqB:function aqB(d,e,f){this.c=d
this.a=e
this.b=f},
aqC:function aqC(d,e,f){this.c=d
this.a=e
this.b=f},
aqE:function aqE(d,e,f){this.c=d
this.a=e
this.b=f},
a15:function a15(d,e,f){this.c=d
this.a=e
this.b=f},
cIO(d){return new A.uI(new Uint8Array(C.cC(d.c)),d.a,d.b)},
uI:function uI(d,e,f){this.c=d
this.a=e
this.b=f},
cxN(d){return new A.JP(-1,0,-d.c,d)},
JP:function JP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxO(d){return new A.JQ(-1,0,-d.c,d)},
JQ:function JQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxP(d){return new A.JR(-1,0,-d.c,d)},
JR:function JR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxQ(d){return new A.JS(-1,0,-d.c,d)},
JS:function JS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxR(d){return new A.JT(-1,0,-d.c,d)},
JT:function JT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxS(d){return new A.JU(-1,0,-d.c,d)},
JU:function JU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uN(d,e,f,g,h){d.fY(0,e-1,f)
return new A.ben(d,e,e+g-1,f+h-1)},
ben:function ben(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a1v(d){return new A.JV(-1,0,0,-1,0,d)},
JV:function JV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cxT(d){return new A.JW(-1,0,-d.c,d)},
JW:function JW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1w(d){return new A.JX(-1,0,0,-2,0,d)},
JX:function JX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cxU(d){return new A.JY(-1,0,-d.c,d)},
JY:function JY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1x(d){return new A.JZ(-1,0,0,-(d.c<<2>>>0),d)},
JZ:function JZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
beo(d){return new A.K_(-1,0,-d.c,d)},
K_:function K_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fd:function fd(){},
diL(d,e){switch(e.a){case 0:A.aPu(d)
break
case 1:A.diO(d)
break
case 2:A.diM(d)
break}return d},
diO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj7().length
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
j=l.gaL()
l.saL(k.gaL())
k.saL(j)
j=l.gaM(l)
l.saM(0,k.gaM(k))
k.saM(0,j)
j=l.gaK(l)
l.saK(0,k.gaK(k))
k.saK(0,j)}}return d},
aPu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj7().length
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
i=k.gaL()
k.saL(j.gaL())
j.saL(i)
i=k.gaM(k)
k.saM(0,j.gaM(j))
j.saM(0,i)
i=k.gaK(k)
k.saK(0,j.gaK(j))
j.saK(0,i)}}return d},
diM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj7().length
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
h=j.gaL()
j.saL(i.gaL())
i.saL(h)
h=j.gaM(j)
j.saM(0,i.gaM(i))
i.saM(0,h)
h=j.gaK(j)
j.saK(0,i.gaK(i))
i.saK(0,h)}}return d},
b0A:function b0A(d,e){this.a=d
this.b=e},
cm(d){return new A.a_0(d)},
a_0:function a_0(d){this.a=d},
dd(d,e,f,g){var x=J.ap(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mL(d,g,Math.min(w,x),g,e)},
cA(d,e,f){var x=d.a,w=d.d,v=J.bV(x),u=e==null?d.c:d.d+f+e
return new A.mL(x,d.b,Math.min(v,u),w+f,d.e)},
mL:function mL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
r2(d,e){return new A.aqi(d,new Uint8Array(e))},
aqi:function aqi(d,e){this.a=0
this.b=d
this.c=e},
Rg:function Rg(d,e){this.a=d
this.b=e},
cIt(d){return new Int8Array(d)},
d3H(d){return new Uint16Array(d)},
d8d(d){throw C.t(C.bq("Uint64List not supported on the web."))},
d1V(d,e,f){return J.cv6(d,e,f)},
cLi(d,e){return J.pe(d,e,null)},
d0x(d){return J.cv3(d,0,null)},
d0y(d){return d.a0i(0,0,null)},
diY(d){var x,w,v,u,t=d.gA(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ah(x,65521)
w=D.i.ah(w,65521)}return(w<<16|x)>>>0},
ys(d,e){var x,w,v=J.ap(d),u=v.gA(d)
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
cAL(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbW(0)
if(k==null)k=e.gbw(0)
if(h==null)h=d.gbW(0)<e.gbW(0)?d.gbW(0):e.gbW(0)
if(g==null)g=d.gbw(0)<e.gbw(0)?d.gbw(0):e.gbw(0)
x=f===B.vO
if(!x&&d.goW())d=d.a13(d.go5())
w=k/g
v=l/h
u=y.p
t=J.ka(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.F(s*w)
r=J.ka(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.F(q*v)
if(x)A.dcK(e,d,i,j,h,g,r,t,null,B.EP)
else A.dcd(e,d,i,j,h,g,r,t,f,!1,null,B.EP)
return d},
dcK(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fd()
e.uc(f+u,v,x)}},
dcd(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fd()
A.dil(e,f+u,v,x,null,l,!1,n,o)}},
dil(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.aqi(a6,a7))return a5
if(b0===B.vO||a5.goW())if(a5.aqi(a6,a7)){a5.n2(a6,a7).hH(0,a8)
return a5}x=a8.ghS()
w=a8.ghG()
v=a8.ghP()
u=a8.gA(a8)<4?1:a8.gi_()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n2(a6,a7)
r=s.ghS()
q=s.ghG()
p=s.ghP()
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
l=D.k.av(t,0.01,1)
m=t<0
h=m?0:1
g=D.k.av(x/l*h,0,0.99)
h=D.k.av(t,0.01,1)
l=m?0:1
f=D.k.av(w/h*l,0,0.99)
l=D.k.av(t,0.01,1)
m=m?0:1
e=D.k.av(v/l*m,0,0.99)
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
s.si_(t+o*a4)
return a5},
diE(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaK(0)===0)return d
x=D.k.av(Math.min(g,h),0,d.gbW(0)-1)
w=D.k.av(Math.min(i,j),0,d.gbw(0)-1)
v=D.k.av(Math.max(g,h),0,d.gbW(0)-1)-x+1
u=D.k.av(Math.max(i,j),0,d.gbw(0)-1)-w+1
if(e)t=f.gaK(0)===255
else t=!0
if(t){s=d.a.oc(0,x,w,v,u)
for(t=s.a;s.v();)t.hH(0,f)}else{r=f.gaK(0)/255
s=d.a.oc(0,x,w,v,u)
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
d05(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.YH(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.YH(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.YH(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.YH(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.YI(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.YI(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.YI(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.YI(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.YH(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.YI(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.YH(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.YI(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
YH(d,e,f){var x,w,v,u,t=$.pc()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qp()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
YI(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cPA(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b5s().atI(d))return new A.PZ()
x=new A.a1A(A.cxd())
if(x.Ey(d))return x
w=new A.b2h()
w.f=A.dd(d,!1,n,0)
w.a=new A.al6(C.b([],y.b))
if(w.acv())return w
v=new A.awI()
if(v.Ey(d))return v
u=new A.boR()
if(u.Zr(A.dd(d,!1,n,0))!=null)return u
if(A.cy2(d).c===943870035)return new A.bfv()
if(A.d04(d))return new A.aZT()
if(A.cvD(A.dd(d,!1,n,0)))return new A.WF(!1)
t=new A.boE()
s=A.dd(d,!1,n,0)
r=t.a=new A.avI(B.uN)
r.mW(0,s)
if(r.aqK())return t
q=new A.am2()
r=A.dd(d,!1,n,0)
q.a=r
r=A.cGV(r)
q.b=r
if(r!=null)return q
p=new A.bfB()
if(p.kh(d)!=null)return p
o=new A.beL(C.b([],y.T))
if(o.Ey(d))return o
return n},
aPl(d){var x=A.cPA(d)
return x==null?null:x.lt(0,d,null)},
dlr(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cA1==null){x=$.cA1=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cA1,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dj1(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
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
r=A.is(d6,d6,B.aI,0,B.bT,s,d6,0,3,d6,B.aI,t,!1)
r.e=A.YA(d8)
r.gtt().h(0,d7).sh3(0,d6)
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
e=n[D.i.ij(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.ij(d,m)]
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
b1=D.i.ij(g,l)
b2=D.i.ij(g,a8)
b3=D.i.ij(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.ij(d,m)
b7=D.i.ij(d,a7)
b8=D.i.ij(d,a9)
a1=e[b6]<<8>>>0
b9=b4[b7]-128
c0=b5[b8]-128
a0=D.i.Y(a1+359*c0+128,8)
c1=D.i.av((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1-88*b9-183*c0+128,8)
c2=D.i.av((a0&2147483647)-((a0&2147483648)>>>0),0,255)
a0=D.i.Y(a1+454*b9+128,8)
c3=D.i.av((a0&2147483647)-((a0&2147483648)>>>0),0,255)
if(h){a0=r.a
if(a0!=null)a0.eY(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eY(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eY(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eY(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eY(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eY(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eY(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eY(d,g,c1,c2,c3)}++d}++g}break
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
b1=D.i.ij(g,l)
b2=D.i.ij(g,a8)
b3=D.i.ij(g,b0)
c8=D.i.ij(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.ij(d,m)
b7=D.i.ij(d,a7)
b8=D.i.ij(d,a9)
d1=D.i.ij(d,c6)
if(x){d2=e[b6]
d3=b4[b7]
a1=b5[b8]
d4=c9[d1]}else{a1=e[b6]
b9=b4[b7]
c0=b5[b8]
d4=c9[d1]
d0=c0-128
d2=255-D.i.av(D.k.F(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.F(D.k.av(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.av(D.k.F(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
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
default:throw C.t(A.cm("Unsupported color mode"))}return r},
d9j(d,e,f,g,h,i){A.d9g(i,d,e,f,g,h,!0,i)},
d9k(d,e,f,g,h,i){A.d9h(i,d,e,f,g,h,!0,i)},
d9i(d,e,f,g,h,i){A.d9f(i,d,e,f,g,h,!0,i)},
ST(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cj(f.a,f.d+x,w+v)}},
d9g(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dd(d,!1,v,u),r=A.dd(d,!1,v,u),q=A.cA(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.ST(A.cA(s,v,1),q,A.cA(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.ST(s,A.cA(q,v,x),r,1,!0)
A.ST(A.cA(s,v,1),q,A.cA(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d9h(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dd(d,!1,x,w),t=A.dd(k,!1,x,w),s=A.cA(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.ST(A.cA(u,x,1),s,A.cA(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.ST(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d9f(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dd(d,!1,s,r),o=A.dd(k,!1,s,r),n=A.cA(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.ST(A.cA(p,s,1),n,A.cA(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.ST(p,A.cA(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cj(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
dgD(d){var x="ifd0",w=A.CS(d,!1,!1)
if(!d.gtt().h(0,x).a.aE(0,274)||d.gtt().h(0,x).gh3(0)===1)return w
w.e=A.YA(d.gtt())
w.gtt().h(0,x).sh3(0,null)
switch(d.gtt().h(0,x).gh3(0)){case 2:return A.aPu(w)
case 3:return A.diL(w,B.akF)
case 4:return A.aPu(A.MQ(w,180))
case 5:return A.aPu(A.MQ(w,90))
case 6:return A.MQ(w,90)
case 7:return A.aPu(A.MQ(w,-90))
case 8:return A.MQ(w,-90)}return w},
cP8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goW()
if(d.gtt().h(0,"ifd0").a.aE(0,274)&&d.gtt().h(0,"ifd0").gh3(0)!==1)d=A.dgD(d)
x=D.k.af(e*(d.gbw(0)/d.gbW(0)))
if(e<=0)e=D.k.af(x*(d.gbW(0)/d.gbw(0)))
w=x
if(e===d.gbW(0)&&x===d.gbw(0))return A.CS(d,!1,!1)
v=new Int32Array(e)
u=d.gbW(0)/e
for(t=0;t<e;++t)v[t]=D.k.F(t*u)
s=d.gj7().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.Ps(n,x,!0,e)
l=q==null
if(!l)q.mD(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geI())!=null)for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.n2(l,g)
l=D.k.F(l.ge5(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lL(t,h,l)}}else for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dX(l,g,f)
m.uc(t,h,l==null?new A.fd():l)}}}q.toString
return q},
MQ(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.goW()
if(D.i.ah(a6,90)===0)switch(D.i.b4(a6,90)){case 1:return A.dfl(a7)
case 2:return A.dfj(a7)
case 3:return A.dfk(a7)
default:return A.CS(a7,!1,!1)}x=a6*3.141592653589793/180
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
h=t?a5:l.D3()
if(h==null){g=D.k.F(s)
h=A.Ps(a7,D.k.F(r),!0,g)}if(t)l=h
for(t=h.a,t=t.ga9(t);t.v();){f=t.gP(t)
e=f.gib(f)
d=f.giw(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.uc(e,d,i.az0(a1,a2,B.ao9))}}l.toString
return l},
dfl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=v==null
r=s?k:v.D3()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Ps(t,q==null?0:q,!0,o)}if(s)v=r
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
r.uc(l,m,s==null?new A.fd():s);++l}++m}}v.toString
return v},
dfj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.D3()
if(n==null)n=A.CS(t,!0,!0)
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
n.uc(l,m,r==null?new A.fd():r);++l}++m}}v.toString
return v},
dfk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.D3()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Ps(t,p==null?0:p,!0,n)}if(s)v=q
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
q.uc(l,m,p==null?new A.fd():p);++l}++m}}v.toString
return v},
dh3(a8,a9,b0,b1,b2){var x,w=a8.gib(a8)-a9,v=a8.giw(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gib(a8)+1-a9,s=a8.giw(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gib(a8)+1-a9,p=a8.giw(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gib(a8)-a9,m=a8.giw(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gib(a8)+0.5-a9,j=a8.giw(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gib(a8)+0.5-a9,g=a8.giw(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gib(a8)-a9,d=a8.giw(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gib(a8)+1-a9,a2=a8.giw(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gib(a8)+0.5-a9,a5=a8.giw(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
coR(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
dmu(d){$.cCt().m(0,0,d)
return $.cUp()[0]},
cR1(d,e,f,g){return(D.i.av(d,0,255)|D.i.av(e,0,255)<<8|D.i.av(f,0,255)<<16|D.i.av(g,0,255)<<24)>>>0},
vE(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdw(),q=d.geI(),p=q==null?null:q.gdw()
if(p==null)p=d.gdw()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gja():d.h(0,0)
e.m(0,0,A.aPe(C.lf(d.h(0,0))?D.k.eE(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aPe(d.h(0,v),p,r))
else if(x===2){u=A.aPe(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aPe(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aPe(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
ql(d,e,f,g,h){var x,w,v=d.geI(),u=v==null?null:v.gdw()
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
return h}switch(f.a){case 3:if(v)w=new A.yQ(new Uint8Array(g))
else w=h
return A.vE(d,w,e)
case 0:return A.vE(d,v?new A.O2(g,0):h,e)
case 1:return A.vE(d,v?new A.O4(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.O6(g,new Uint8Array(v))}else w=h
return A.vE(d,w,e)
case 4:if(v)w=new A.O3(new Uint16Array(g))
else w=h
return A.vE(d,w,e)
case 5:if(v)w=new A.O5(new Uint32Array(g))
else w=h
return A.vE(d,w,e)
case 6:if(v)w=new A.O0(new Int8Array(g))
else w=h
return A.vE(d,w,e)
case 7:if(v)w=new A.NZ(new Int16Array(g))
else w=h
return A.vE(d,w,e)
case 8:if(v)w=new A.O_(new Int32Array(g))
else w=h
return A.vE(d,w,e)
case 9:if(v)w=new A.NW(new Uint16Array(g))
else w=h
return A.vE(d,w,e)
case 10:if(v)w=new A.NX(new Float32Array(g))
else w=h
return A.vE(d,w,e)
case 11:if(v)w=new A.NY(new Float64Array(g))
else w=h
return A.vE(d,w,e)}},
k0(d){return 0.299*d.gaA(d)+0.587*d.gaL()+0.114*d.gaM(d)},
cP0(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hq(d){var x,w,v,u=$.cCs()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cUn()[0]
if(d===0)return x>>>16
if($.iq==null)A.j8()
w=$.cGi.dj()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d0v(x)},
d0v(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n4(t+(D.i.eB(1,x-1)-1)+(D.i.fT(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
j8(){var x,w,v,u,t=$.iq
if(t!=null)return t
x=new Uint32Array(65536)
$.iq=J.cv3(D.cu.gal(x),0,null)
t=new Uint16Array(512)
$.cGi.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d0w(w)
t=$.iq
t.toString
return t},
d0w(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[78]
A=a.updateHolder(c[75],A)
B=c[81]
A.b3L.prototype={
aHP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.bs3.prototype={}
A.clu.prototype={
beh(d,e,f,g){var x,w,v,u,t,s=null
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
return!1}if(s!=null)e.lj(s)
x=new A.aqj(new Uint8Array(32768),B.lT)
new A.b4T(d,x).aX7()
s=J.dU(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ac()}if(s!=null)e.lj(s)
return!0}}
A.bs4.prototype={}
A.clv.prototype={
aoq(d,e){var x=A.cxF(B.k6,32768)
this.aos(A.amr(d,B.lT,null,null),x,e,!1,null)
return x.Ur()},
aos(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k6
x=(D.i.av(15,0,15)-8<<4|8)>>>0
e.bc(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bc(u)
t=d.c
s=A.diY(d)
d.c=t
u=f==null?6:f
A.cZN(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k6){e.bc(r)
e.bc(q)
e.bc(p)
e.bc(u)}else{e.bc(u)
e.bc(p)
e.bc(q)
e.bc(r)}}}
A.To.prototype={
K(){return"_DeflateFlushMode."+this.b}}
A.aWu.prototype={
aNW(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aQK(d)
if(x==null)return!1
$.wm.b=x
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
t.bN=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cU7()
u=t.R8
u.a=w
u.c=$.cU6()
u=t.RG
u.a=v
u.c=$.cU5()
t.am=t.ao=0
t.ab=8
t.aei()
t.ay=2*t.Q
D.dx.is(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aNV(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.WS()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.vf&&t.c!==666
else s=w}else s=w
if(s){switch($.wm.dj().e){case 0:v=t.aNZ(d)
break
case 1:v=t.aNX(d)
break
case 2:v=t.aNY(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c4p){t.kD(2,3)
t.CN(256,B.rB)
t.alR()
s=t.ab
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kD(2,3)
t.CN(256,B.rB)
t.alR()}t.ab=7}else{t.ajq(0,0,!1)
if(d===B.c4q){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.WS()}}if(d!==B.of)return 0
return 1},
aei(){var x=this,w=x.p1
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
x.y2=x.a4=x.bA=x.C=0},
Z9(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cFc(d,v[t+1],v[t],r))++t
if(A.cFc(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
ahr(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aK1(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.ahr(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.ahr(x,u)
v.RG.W7(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.zi[w]*2+1]!==0)break}u=v.bA
u===$&&C.a()
v.bA=u+(3*(w+1)+5+5+4)
return w},
b55(d,e,f){var x,w,v,u=this
u.kD(d-257,5)
x=e-1
u.kD(x,5)
u.kD(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kD(v[B.zi[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.ai_(v,d-1)
v=u.p2
v===$&&C.a()
u.ai_(v,x)},
ai_(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
b2c(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dY(x,w,w+f,d,e)
v.x=v.x+f},
pr(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
CN(d,e){var x=d*2
this.kD(e[x]&65535,e[x+1]&65535)},
kD(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.eB(d,v)&65535)>>>0
w.pr(v)
w.pr(A.qk(v,8))
w.ao=A.qk(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.eB(d,v)&65535)>>>0
w.am=v+e}},
HV(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bN
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qk(d,8)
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
x=(B.PG[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cMm(d-1)*2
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
u+=w[t*2]*(5+B.rw[t])}u=A.qk(u,3)
w=s.a4
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
aag(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.CN(u,d)
else{t=B.PG[u]
r.CN(t+256+1,d)
s=B.Mp[t]
if(s!==0)r.kD(u-B.aHS[t],s);--v
t=A.cMm(v)
r.CN(t,e)
s=B.rw[t]
if(s!==0)r.kD(v-B.b6e[t],s)}}while(x<r.y2)}r.CN(256,d)
r.ab=d[513]},
aA1(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qk(u,2)?0:1},
alR(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pr(w)
x.pr(A.qk(w,8))
x.am=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pr(w)
x.ao=A.qk(x.ao,8)
x.am=x.am-8}},
a90(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pr(w)
x.pr(A.qk(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pr(w)}x.am=x.ao=0},
wu(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.aA1()
s.p4.W7(s)
s.R8.W7(s)
v=s.aK1()
w=s.bA
w===$&&C.a()
u=A.qk(w+3+7,3)
w=s.C
w===$&&C.a()
t=A.qk(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.ajq(x,r,d)
else if(t===u){s.kD(2+(d?1:0),3)
s.aag(B.rB,B.Q5)}else{s.kD(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b55(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.aag(x,r)}s.aei()
if(d)s.a90()
s.fr=s.id
s.WS()},
aNZ(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.vf;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.Xi()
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
s.wu(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wu(!1)}r=d===B.of
s.wu(r)
return r?3:1},
ajq(d,e,f){var x,w=this
w.kD(f?1:0,3)
w.a90()
w.ab=8
w.pr(e)
w.pr(A.qk(e,8))
x=(~e>>>0)+65536&65535
w.pr(x)
w.pr(A.qk(x,8))
x=w.ax
x===$&&C.a()
w.b2c(x,d,e)},
Xi(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.b2E(x,n.id+n.k2,u)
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
aNX(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.vf,w=$.wm.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.Xi()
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
if(u!==2)m.fx=m.aeV(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.HV(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wm.b
if(s===$.wm)C.aA(C.amV(w))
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
o=m.HV(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wu(!1)}x=d===B.of
m.wu(x)
return x?3:1},
aNY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.vf,w=$.wm.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.Xi()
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
if(v!==0){s=$.wm.b
if(s===$.wm)C.aA(C.amV(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.aeV(v)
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
n=l.HV(u-1-l.fy,t-3)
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
if(n)l.wu(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.HV(0,u[t-1]&255))l.wu(!1)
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
l.HV(0,x[w-1]&255)
l.go=0}x=d===B.of
l.wu(x)
return x?3:1},
aeV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wm.dj().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wm.dj().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wm.dj().a)i=i>>>2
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
b2E(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iH(f)
u=v.gA(0)
if(u===0)return 0
t=v.h6()
s=t.length
if(u>s)u=s
D.T.hn(d,e,e+u,t)
r.e+=u
r.d=A.ys(t,r.d)
return u},
WS(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.atT(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aQK(d){switch(d){case 0:return new A.tw(0,0,0,0,0)
case 1:return new A.tw(4,4,8,4,1)
case 2:return new A.tw(4,5,16,8,1)
case 3:return new A.tw(4,6,32,32,1)
case 4:return new A.tw(4,4,16,16,2)
case 5:return new A.tw(8,16,32,32,2)
case 6:return new A.tw(8,16,128,128,2)
case 7:return new A.tw(8,32,128,256,2)
case 8:return new A.tw(32,128,258,1024,2)
case 9:return new A.tw(32,258,258,4096,2)}return null}}
A.tw.prototype={}
A.bPO.prototype={
aQt(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
W7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=D.i.b4(n,2);q>=1;--q)d.Z9(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.Z9(g,1)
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
d.Z9(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aQt(d)
A.dab(g,p,d.rx)}}
A.cgb.prototype={}
A.b4T.prototype={
gt0(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aX7(){var x,w,v=this
v.e=v.d=0
if(v.gt0()==null)return
while(!0){x=v.gt0()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b0M())return}},
b0M(){var x,w,v,u=this,t=u.gt0()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.ps(3)
switch(D.i.Y(v,1)){case 0:if(u.b14()===-1)return!1
break
case 1:if(u.aaS($.cS8(),$.cS7())===-1)return!1
break
case 2:if(u.b0S()===-1)return!1
break
default:return!1}return(v&1)===0},
ps(d){var x,w,v,u,t=this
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
t.d=(x|D.i.eB(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ek(1,d)
t.d=D.i.ij(w,d)
t.e=x-d
return(w&u-1)>>>0},
Zp(d){var x,w,v,u,t,s,r=this,q=d.a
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
r.d=(w|D.i.eB(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eB(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ij(v,s)
r.e=w-s
return t&65535},
b14(){var x,w,v=this
v.e=v.d=0
x=v.ps(16)
w=v.ps(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gt0().gA(0))return-1
v.c.bpI(v.gt0().iH(x))
return 0},
b0S(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.ps(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.ps(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.ps(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.ps(3)
if(t===-1)return-1
v[B.zi[u]]=t}s=A.alM(v)
r=m+x
q=new Uint8Array(r)
p=J.dU(D.T.gal(q),0,m)
o=J.dU(D.T.gal(q),m,x)
if(n.aNb(r,s,q)===-1)return-1
return n.aaS(A.alM(p),A.alM(o))},
aaS(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.Zp(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bc(w&255)
continue}v=w-257
u=B.bis[v]+p.ps(B.bkC[v])
t=p.Zp(e)
if(t<0||t>29)return-1
s=B.biE[t]+p.ps(B.rw[t])
for(r=-s;u>s;){x.lj(x.iy(r))
u-=s}if(u===s)x.lj(x.iy(r))
else x.lj(x.a72(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gt0()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.av(r,0,q)}return 0},
aNb(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.Zp(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.ps(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.ps(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.ps(7)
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
A.bs2.prototype={
A4(d){var x=A.cxF(B.lT,32768)
B.adp.beh(A.amr(d,B.k6,null,null),x,!1,!1)
return x.Ur()}}
A.ayW.prototype={
aon(d,e,f){var x=A.cxF(B.k6,32768)
B.wd.aos(A.amr(d,B.lT,null,null),x,e,!1,null)
return x.Ur()},
r0(d){return this.aon(d,null,15)}}
A.afw.prototype={
K(){return"ByteOrder."+this.b}}
A.b4Z.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aBK(d,e){var x=this.b
if(x==null)return A.amr(C.b([],y.t),B.lT,null,null)
return A.amr(x,this.a,d,e)},
cs(){var x=this.b
x.toString
return x[this.c++]},
h6(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gA(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dU(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b5_.prototype={
ac(){var x=this,w=x.cs(),v=x.cs(),u=x.cs(),t=x.cs()
if(x.a===B.k6)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iH(d){var x=this,w=x.aBK(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.aqj.prototype={
Ur(){return J.dU(D.T.gal(this.c),this.c.byteOffset,this.b)},
bc(d){var x,w,v=this
if(v.b===v.c.length)v.b0b()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
atT(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.YQ(w-u)
D.T.hn(v,x,w,d)
t.b+=e},
lj(d){return this.atT(d,null)},
bpI(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.YQ(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dY(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a72(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dU(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iy(d){return this.a72(d,null)},
YQ(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hn(u,0,v,w)
this.c=u},
b0b(){return this.YQ(null)},
gA(d){return this.b}}
A.bcI.prototype={}
A.aTJ.prototype={
K(){return"Channel."+this.b}}
A.iC.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gP(d){return this.b.h(0,this.a)}}
A.NW.prototype={
ea(d){return new A.NW(new Uint16Array(C.cC(this.a)))},
gdw(){return B.hf},
gA(d){return this.a.length},
geI(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hq(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge5(d){return this.gaA(0)},
gaA(d){var x,w=this.a
if(!D.dx.gae(w)){w=w[0]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gaL(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gaM(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gaK(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
gja(){return A.k0(this)},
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.NX.prototype={
ea(d){return new A.NX(new Float32Array(C.cC(this.a)))},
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
gja(){return A.k0(this)},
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.NY.prototype={
ea(d){return new A.NY(new Float64Array(C.cC(this.a)))},
gdw(){return B.iZ},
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
gja(){return A.k0(this)},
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.NZ.prototype={
ea(d){return new A.NZ(new Int16Array(C.cC(this.a)))},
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
return!D.jv.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jv.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.k0(this)},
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.O_.prototype={
ea(d){return new A.O_(new Int32Array(C.cC(this.a)))},
gdw(){return B.j1},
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
gja(){return A.k0(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.df.gae(v)){C.cd(w)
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.O0.prototype={
ea(d){return new A.O0(new Int8Array(C.cC(this.a)))},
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
return!D.jw.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jw.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.k0(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jw.gae(v)){w=D.k.F(w)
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.O2.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.O2(this.a,x)},
gdw(){return B.eP},
geI(){return null},
C3(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fT(x,7-d)&1}else x=0
return x},
Gp(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eB(1,d))>>>0:(x&~(D.i.eB(1,d)&255))>>>0},
h(d,e){return this.C3(e)},
m(d,e,f){return this.Gp(e,f)},
ge5(d){return this.C3(0)},
gaA(d){return this.C3(0)},
gaL(){return this.C3(1)},
gaM(d){return this.C3(2)},
gaK(d){return this.C3(3)},
gja(){return A.k0(this)},
hH(d,e){this.hI(e.gaA(e),e.gaL(),e.gaM(e),e.gaK(e))},
hI(d,e,f,g){var x=this
x.Gp(0,d)
x.Gp(1,e)
x.Gp(2,f)
x.Gp(3,g)},
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1,
gA(d){return this.a}}
A.O3.prototype={
ea(d){return new A.O3(new Uint16Array(C.cC(this.a)))},
gdw(){return B.cS},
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
gja(){return A.k0(this)},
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.O4.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.O4(this.a,x)},
gdw(){return B.fe},
geI(){return null},
C4(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fT(x,6-(d<<1>>>0))&3}else x=0
return x},
Gq(d,e){var x,w,v
if(d>=this.a)return
x=B.aWq[d]
w=D.k.F(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eB(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.C4(e)},
m(d,e,f){return this.Gq(e,f)},
ge5(d){return this.C4(0)},
gaA(d){return this.C4(0)},
gaL(){return this.C4(1)},
gaM(d){return this.C4(2)},
gaK(d){return this.C4(3)},
gja(){return A.k0(this)},
hH(d,e){this.hI(e.gaA(e),e.gaL(),e.gaM(e),e.gaK(e))},
hI(d,e,f,g){var x=this
x.Gq(0,d)
x.Gq(1,e)
x.Gq(2,f)
x.Gq(3,g)},
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1,
gA(d){return this.a}}
A.O5.prototype={
ea(d){return new A.O5(new Uint32Array(C.cC(this.a)))},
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
return!D.cu.gae(x)?x[0]:0},
gaA(d){var x=this.a
return!D.cu.gae(x)?x[0]:0},
gaL(){var x=this.a
return x.length>1?x[1]:0},
gaM(d){var x=this.a
return x.length>2?x[2]:0},
gaK(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.k0(this)},
hH(d,e){var x,w=e.gaA(e),v=this.a
if(!D.cu.gae(v)){w=D.k.F(w)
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.O6.prototype={
ea(d){return new A.O6(this.a,new Uint8Array(C.cC(this.b)))},
gdw(){return B.ff},
geI(){return null},
Cj(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fT(x[0],4-(d<<2>>>0))&15:D.i.fT(x[1],4-((d&1)<<2))&15}return x},
HO(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.av(D.k.F(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.Cj(e)},
m(d,e,f){return this.HO(e,f)},
ge5(d){return this.Cj(0)},
gaA(d){return this.Cj(0)},
gaL(){return this.Cj(1)},
gaM(d){return this.Cj(2)},
gaK(d){return this.Cj(3)},
gja(){return A.k0(this)},
hH(d,e){this.hI(e.gaA(e),e.gaL(),e.gaM(e),e.gaK(e))},
hI(d,e,f,g){var x=this
x.HO(0,d)
x.HO(1,e)
x.HO(2,f)
x.HO(3,g)},
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1,
gA(d){return this.a}}
A.yQ.prototype={
aHF(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ea(d){return new A.yQ(new Uint8Array(C.cC(this.a)))},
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
gi_(){return this.gaK(0)/255},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
ga9(d){return new A.iC(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.a0(this,C.F(this).i("B.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a0(this,C.F(this).i("B.E"))
return C.bd(x)},
$iej:1}
A.ago.prototype={}
A.Gz.prototype={}
A.no.prototype={
K(){return"Format."+this.b}}
A.afe.prototype={
K(){return"BlendMode."+this.b}}
A.OU.prototype={
Lt(d){var x=$.cuU()
if(!x.aE(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.di(x,x.r,x.e,C.F(x).i("di<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.di(q,q.r,q.e,C.F(q).i("di<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Lt(o)+"\n"):r+("\t"+j.Lt(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.di(q,q.r,q.e,C.F(q).i("di<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aE(0,m))q.m(0,m,new A.qL(C.O(v,u),new A.uj(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.di(m,m.r,m.e,C.F(m).i("di<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Lt(k)+"\n"):r+("\t"+j.Lt(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jj(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kf(19789)
a4.kf(42)
a4.iv(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qL(C.O(y.p,y.r),new A.uj(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.F(x),s=new C.di(x,x.r,x.e,t.i("di<1>")),r=y.r,q=y.P,p=8;s.v();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aE(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.wL(m))}else n.a.R(0,34665)
if(o.aE(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.wL(m))}else n.a.R(0,40965)
if(o.aE(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.wL(m))}else n.a.R(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.cZ(n,n.r,n.e,C.F(n).i("cZ<2>"));n.v();){m=n.d
l=B.ji[m.gfj(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.di(o,o.r,o.e,C.F(o).i("di<1>"));n.v();){m=n.d
if(!o.aE(0,m))o.m(0,m,new A.qL(C.O(v,r),new A.uj(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.cZ(k,k.r,k.e,C.F(k).i("cZ<2>"));m.v();){k=m.d
l=B.ji[k.gfj(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("c4<1>"),o=i-1,t=t.i("cy<2>"),h=0;h<i;++h){g=new C.c4(x,s).dI(0,h)
f=new C.cy(x,t).dI(0,h)
n=f.b.a
if(n.aE(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.u9(k)}if(n.aE(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.u9(k)}if(n.aE(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.u9(k)}m=u.h(0,g)
m.toString
d.al5(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iv(0)
else{m=u.h(0,new C.c4(x,s).dI(0,h+1))
m.toString
a4.iv(m)}d.al6(a4,f)
for(m=new C.di(n,n.r,n.e,C.F(n).i("di<1>"));m.v();){k=m.d
if(!n.aE(0,k))n.m(0,k,new A.qL(C.O(v,r),new A.uj(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.al5(a4,e,k+2+12*e.a.a)
d.al6(a4,e)}}a4.b=a2},
al5(d,e,f){var x,w,v,u,t,s,r=e.a
d.kf(r.a)
for(r=new C.di(r,r.r,r.e,C.F(r).i("di<1>"));r.v();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfj(w)===B.i0?B.ds:w.gfj(w)
t=v&&w.gfj(w)===B.i0?1:w.gA(w)
d.kf(x)
d.kf(u.a)
d.iv(t)
s=B.ji[w.gfj(w).a]*w.gA(w)
if(s<=4){w.jj(0,d)
for(;s<4;){d.bc(0);++s}}else{d.iv(f)
f+=s}}return f},
al6(d,e){var x,w
for(x=e.a,x=new C.cZ(x,x.r,x.e,C.F(x).i("cZ<2>"));x.v();){w=x.d
if(B.ji[w.gfj(w).a]*w.gA(w)>4)w.jj(0,d)}},
mW(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
a5.e=!0
x=a5.d
w=a5.au()
if(w===18761){a5.e=!1
if(a5.au()!==42){a5.e=a3
return!1}}else if(w===19789){a5.e=!0
if(a5.au()!==42){a5.e=a3
return!1}}else return!1
v=a5.ac()
for(u=this.a,t=y._,s=y.p,r=y.r,q=y.N,p=y.P,o=a5.c,n=0;v>0;v=e){m=x+v
a5.d=m
if(o-m<2)break
l=new A.qL(C.O(s,r),new A.uj(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.agB(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a2)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ac()
if(e===v)break}for(u=new C.cZ(u,u.r,u.e,C.F(u).i("cZ<2>"));u.v();){o=u.d
for(m=J.b9(B.zM.geo(B.zM)),f=o.a,d=o.b.a;m.v();){a0=m.gP(m)
if(f.aE(0,a0)){a5.d=x+o.h(0,a0).F(0)
l=new A.qL(C.O(s,r),new A.uj(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.agB(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a2)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zM.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
agB(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.ac(),q=new A.aCI(t,null)
if(s>13)return q
x=B.Qc[s]
w=r*B.ji[s]
v=d.d
if((w>4?d.d=d.ac()+e:v)+w>d.c)return q
u=d.iH(w)
switch(x.a){case 0:break
case 6:q.b=new A.CR(new Int8Array(C.cC(J.cv6(D.T.gal(u.h6()),0,r))))
break
case 1:q.b=new A.zs(new Uint8Array(C.cC(u.iH(r).h6())))
break
case 7:q.b=new A.Pq(new Uint8Array(C.cC(u.iH(r).h6())))
break
case 2:q.b=new A.Ib(r===0?"":u.iI(r-1))
break
case 3:q.b=A.cH5(u,r)
break
case 4:q.b=A.cH0(u,r)
break
case 5:q.b=A.cH1(u,r)
break
case 10:q.b=A.cH3(u,r)
break
case 8:q.b=A.cH4(u,r)
break
case 9:q.b=A.cH2(u,r)
break
case 11:q.b=A.cH6(u,r)
break
case 12:q.b=A.cH_(u,r)
break}d.d=v+4
return q}}
A.aCI.prototype={}
A.ajN.prototype={}
A.uj.prototype={
aHQ(d){d.a.aY(0,new A.b40(this))},
gae(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.cZ(w,w.r,w.e,C.F(w).i("cZ<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.gae(0)))return!1}return!0},
aE(d,e){return this.a.aE(0,e)},
h(d,e){var x=this.a
if(!x.aE(0,e))x.m(0,e,new A.qL(C.O(y.p,y.r),new A.uj(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qL.prototype={
bc_(d){d.a.aY(0,new A.b41(this))
d.b.a.aY(0,new A.b42(this))},
aE(d,e){return this.a.aE(0,e)},
h(d,e){if(typeof e=="string")e=B.Zm.h(0,e)
if(C.lf(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Zm.h(0,e)
if(!C.lf(e))return
if(f instanceof A.kC)this.a.m(0,e,f)
else{x=$.cuU().h(0,e)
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
A.ns.prototype={
K(){return"IfdValueType."+this.b}}
A.kC.prototype={
iJ(d,e){return 0},
F(d){return this.iJ(0,0)},
rw(d){return 0},
rv(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kC&&x.gfj(x)===e.gfj(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
u9(d){}}
A.zs.prototype={
ea(d){return new A.zs(new Uint8Array(C.cC(this.a)))},
gfj(d){return B.Id},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zs){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e]},
F(d){return this.iJ(0,0)},
u9(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return this.a},
jj(d,e){e.lj(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.Ib.prototype={
ea(d){return new A.Ib(this.a)},
gfj(d){return B.ci},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ib){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rv(){return new Uint8Array(C.cC(new C.bT(this.a)))},
jj(d,e){e.lj(new C.bT(this.a))
e.bc(0)},
j(d){return this.a}}
A.Ig.prototype={
aHV(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Ig(new Uint16Array(C.cC(this.a)))},
gfj(d){return B.c_},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ig){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e]},
F(d){return this.iJ(0,0)},
u9(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.il(D.dx.gal(this.a))},
jj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kf(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.wL.prototype={
aHS(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.wL(new Uint32Array(C.cC(this.a)))},
gfj(d){return B.ds},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.wL){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e]},
F(d){return this.iJ(0,0)},
u9(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.il(D.cu.gal(this.a))},
jj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iv(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.Ic.prototype={
ea(d){return new A.Ic(C.fZ(this.a,!0,y.i))},
gfj(d){return B.eA},
gA(d){return this.a.length},
iJ(d,e){return this.a[e].F(0)},
F(d){return this.iJ(0,0)},
rw(d){return this.a[0].rw(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Ic){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jj(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
e.iv(u.a)
e.iv(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.C(x)}}
A.CR.prototype={
ea(d){return new A.CR(new Int8Array(C.cC(this.a)))},
gfj(d){return B.Ih},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.CR){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e]},
F(d){return this.iJ(0,0)},
u9(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.il(D.jw.gal(this.a))},
jj(d,e){e.lj(J.dU(D.jw.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.If.prototype={
aHU(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.pc()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qp()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.If(new Int16Array(C.cC(this.a)))},
gfj(d){return B.Ii},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.If){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e]},
F(d){return this.iJ(0,0)},
u9(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.il(D.jv.gal(this.a))},
jj(d,e){var x,w=new Int16Array(1),v=J.cDu(D.jv.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kf(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.Id.prototype={
aHT(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lY()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Id(new Int32Array(C.cC(this.a)))},
gfj(d){return B.Ij},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Id){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e]},
F(d){return this.iJ(0,0)},
u9(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.il(D.df.gal(this.a))},
jj(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aQ5()
v.$flags&2&&C.I(v)
v[0]=w
e.iv($.cuJ()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.C(x)}}
A.Ie.prototype={
ea(d){return new A.Ie(C.fZ(this.a,!0,y.i))},
gfj(d){return B.Ie},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Ie){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iJ(d,e){return this.a[e].F(0)},
F(d){return this.iJ(0,0)},
rw(d){return this.a[0].rw(0)},
jj(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t=$.aQ5()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cuJ()
e.iv(s[0])
t[0]=u.b
e.iv(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.C(x)}}
A.Pp.prototype={
aHW(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.FI()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Pp(new Float32Array(C.cC(this.a)))},
gfj(d){return B.If},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pp){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rv(){return J.il(D.hn.gal(this.a))},
rw(d){return this.a[0]},
jj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bpF(w[x])},
j(d){var x=this.a
return x.length===1?C.C(x[0]):C.C(x)}}
A.Po.prototype={
aHR(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Tx()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Po(new Float64Array(C.cC(this.a)))},
gfj(d){return B.Ig},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Po){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rw(d){return this.a[0]},
rv(){return J.il(D.ho.gal(this.a))},
jj(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bpG(w[x])},
j(d){var x=this.a
return x.length===1?C.C(x[0]):C.C(x)}}
A.Pq.prototype={
ea(d){return new A.Pq(new Uint8Array(C.cC(this.a)))},
gfj(d){return B.i0},
gA(d){return this.a.length},
rv(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pq){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jj(d,e){e.lj(this.a)},
j(d){return"<data>"}}
A.mC.prototype={
K(){return"BmpCompression."+this.b}}
A.aSt.prototype={}
A.Gb.prototype={
a89(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vQ||x===B.vR}else x=!0
if(x){x=q.as=d.ac()
w=A.coR(x)
q.CW=w
v=D.i.fT(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ac()
u=A.coR(w)
q.cy=u
t=D.i.fT(w,u)
q.db=x?255/t:0
w=q.ax=d.ac()
u=A.coR(w)
q.dx=u
s=D.i.fT(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vR){o=q.ay=d.ac()
x=A.coR(o)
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
if(q.f<=8)q.bnb(d)},
gJz(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbw(d){return Math.abs(this.c)},
bnb(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ek(1,s.f)
s.ch=new A.uI(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.LW(x,u,v,w,t)}},
beg(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cs()
for(v=7;v>=0;--v)e.$4(D.i.n4(w,v)&1,0,0,0)
return}else if(x===2){w=d.cs()
for(v=6;v>=0;v-=2)e.$4(D.i.n4(w,v)&2,0,0,0)}else if(x===4){w=d.cs()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cs(),0,0,0)
return}}x=o.r
if(x===B.vQ&&o.f===32){u=d.ac()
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
if(o.gJz())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.E_){q=d.cs()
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
if(o.gJz())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fT((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cm("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gbW(d){return this.b}}
A.WF.prototype={
kh(d){var x,w=null
if(!A.cvD(A.dd(d,!1,w,0)))return w
x=A.dd(d,!1,w,0)
this.a=x
return this.b=A.cXK(x,w)},
jw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nt(f,f,f,f,0,B.bT,0,0)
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
else if(v===1)r=B.eP
else{if(v===2)s=B.fe
else if(v===4)s=B.ff
else s=B.aI
r=s}q=x?f:e.ch
p=A.is(f,f,r,0,B.bT,e.gbw(e),f,0,t,q,B.aI,w,!1)
for(o=p.gbw(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iy(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dX(0,m,f)
if(h==null)h=new A.fd()
for(;n.a<i;)e.beg(k,new A.aSs(n,g,i,e,h))}return p},
lt(d,e,f){if(this.kh(e)==null)return null
return this.jw(0)},
fZ(d,e){return this.lt(0,e,null)}}
A.aWE.prototype={}
A.aWc.prototype={}
A.aWg.prototype={}
A.ajV.prototype={}
A.amu.prototype={
K8(){return this.w},
qm(d,e,f,g,h){throw C.t(A.cm("B44 compression not yet supported."))},
Fm(d,e,f){return this.qm(d,e,f,null,null)},
j(d){return C.C(this.r)+" "+this.x}}
A.OY.prototype={
K(){return"ExrChannelType."+this.b}}
A.Hk.prototype={
K(){return"ExrChannelName."+this.b}}
A.ajW.prototype={
gbe4(){var x=this.c
x===$&&C.a()
return x},
aHJ(d){var x=this,w=d.KG()
x.a=w
if(w.length===0)return
x.c=B.b9d[d.ac()]
d.cs()
d.d+=3
x.f=d.ac()
x.r=d.ac()
w=x.a
if(w==="R"){x.w=!0
x.b=B.akb}else if(w==="G"){x.w=!0
x.b=B.akc}else if(w==="B"){x.w=!0
x.b=B.akd}else if(w==="A"){x.w=!0
x.b=B.ake}else{x.w=!1
x.b=B.akf}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cm("EXR Invalid pixel type: "+x.gbe4().j(0)))}}}
A.u8.prototype={
K(){return"ExrCompressorType."+this.b}}
A.aZS.prototype={
qm(d,e,f,g,h){throw C.t(A.cm("Unsupported compression type"))},
Fm(d,e,f){return this.qm(d,e,f,null,null)}}
A.b51.prototype={}
A.ajX.prototype={}
A.ajY.prototype={
a8b(d){var x,w,v,u,t=this,s=A.dd(d,!1,null,0)
if(s.ac()!==20000630)throw C.t(A.cm("File is not an OpenEXR image file."))
x=t.d=s.cs()
if(x!==2)throw C.t(A.cm("Cannot read version "+x+" image files."))
x=t.e=s.qj()
if((x&4294967289)>>>0!==0)throw C.t(A.cm("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cHo(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cHo(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cm("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a2)(x),++u)x[u].bna(s)
t.b2N(s)},
b2N(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b2X(u,d)
else t.b2V(u,d)}},
b2X(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
i=u.iy(u.ac())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qm(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.mL(h,0,f,0,!1)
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
a9=(a8!=null?a8:A.j8())[h]
break
case 2:a9=e.au()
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
if(b1!=null)b1.eY(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b2V(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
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
m=$.ik()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lY()
m[0]=t.ac()
l=t.iy(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.Fm(l,0,p)
m=n.length
k=new A.mL(n,0,Math.min(m,m),0,!1)}else k=l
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
a1=(m!=null?m:A.j8())[n]
break
case 2:a1=k.au()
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
if(a3!=null)a3.eY(a0,p,a1,0,0)}}}++h;++p}}},
gbW(d){return this.a},
gbw(d){return this.b}}
A.YG.prototype={
aHK(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hf;!0;){t=a6.KG()
if(t.length===0)break
a6.KG()
s=a6.ac()
r=a6.iy(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ajV(s))
switch(t){case"channels":for(;!0;){q=new A.ajW()
q.aHJ(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xA)u=B.hf
else u=p===B.xB?B.hV:B.hW}else{o=q.c
o===$&&C.a()
if(o===B.xA){o=a1.w
n=a1.x
a3.m(0,p,new A.Pv(new Uint16Array(o*n),o,n,1))}else if(o===B.xB){o=a1.w
n=a1.x
a3.m(0,p,new A.Pw(new Float32Array(o*n),o,n,1))}else if(o===B.GM){o=a1.w
n=a1.x
a3.m(0,p,new A.PA(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ac()
n=$.ik()
n.$flags&2&&C.I(n)
n[0]=o
o=$.FI()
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
case"compression":a1.ax=B.bcB[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ac()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
p=$.lY()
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
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.lY()
o[0]=r.ac()
o[0]=r.ac()
o[0]=r.ac()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ac()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FI()
break
case"screenWindowCenter":p=r.ac()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FI()
o[0]=r.ac()
break
case"screenWindowWidth":p=r.ac()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FI()
break
case"tiles":a1.dx=r.ac()
a1.dy=r.ac()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.KG()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cm("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.is(a2,a2,u,0,B.bT,a1.x,a2,0,a1.d,a2,B.aI,x,!1)
for(x=new C.di(a3,a3.r,a3.e,a3.$ti.i("di<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aA6(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aL9(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aLa(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a9p(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a9p(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aL6()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cFR(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.zG(v*w,new A.aZU(x,a1),!0,y.bk)}else{x=a1.x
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
x=A.cFR(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.K8()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fR(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aL9(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nn(w):u.MI(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Nn(v):u.MI(v))+1
break
default:throw C.t(A.cm("Unknown LevelMode format."))}return x},
aLa(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nn(w):u.MI(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Nn(v):u.MI(v))+1
break
default:throw C.t(A.cm("Unknown LevelMode format."))}return x},
Nn(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
MI(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aL6(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a9p(d,e,f,g,h){var x,w,v,u,t,s,r=J.ka(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ek(1,v)
t=D.i.fR(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fR(s+g-1,g)}return r}}
A.amv.prototype={
bna(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a4p()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a4p()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b52.prototype={
aI0(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.ka(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aH0()
u.y=s
w=u.w
w.toString
v=D.i.b4(w*u.x,2)
u.z=new Uint16Array(v)},
K8(){return this.x},
qm(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
r+=v*l*u}k=a4.au()
j=a4.au()
if(j>=8192)throw C.t(A.cm("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iH(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b3Y(i,d)
A.d01(a4,a4.ac(),a3.z,r)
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
A.d05(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aJB(d,v,r)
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
v.kf(u[l])}}v=a3.r
return J.dU(D.T.gal(v.c),0,v.a)},
Fm(d,e,f){return this.qm(d,e,f,null,null)},
aJB(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b3Y(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aH0.prototype={}
A.b53.prototype={
K8(){return this.x},
qm(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iN.A4(a0.h6()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.r2(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dU(D.cu.gal(w),0,null)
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
return J.dU(D.T.gal(d.c),0,d.a)},
Fm(d,e,f){return this.qm(d,e,f,null,null)}}
A.b54.prototype={
K8(){return 1},
qm(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.r2(!1,(h-d.d)*2)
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
u=$.pd()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qq()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bc(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bc(J.K(d.a,d.d++))}q=J.dU(D.T.gal(g.c),0,g.a)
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
Fm(d,e,f){return this.qm(d,e,f,null,null)},
j(d){return C.C(this.w)}}
A.amw.prototype={
K8(){return this.x},
qm(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iN.A4(d.h6())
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
Fm(d,e,f){return this.qm(d,e,f,null,null)},
j(d){return C.C(this.w)}}
A.aZT.prototype={
kh(d){var x=new A.ajY(C.b([],y.m))
x.a8b(d)
return this.a=x},
jw(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lt(d,e,f){this.a=A.d03(e)
return this.jw(0)}}
A.Zt.prototype={
bgz(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mq(t)
r=w.mo(t)
q=w.mn(t)
p=w.ny(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a61(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uI(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mq(u)
s=x.mo(u)
r=x.mn(u)
v.LW(u,t,s,r,u===q.c?0:255)}return v}}
A.Zu.prototype={
aHN(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cs()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cGB(D.i.ek(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.of(w,u,t,s)}}r.x=d.d-d.b}}
A.amx.prototype={}
A.al6.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b2h.prototype={
kh(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dd(d,!1,null,0)
n.a=new A.al6(C.b([],y.b))
if(!n.acv())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.aiu()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Zt(t,s,r,new A.uI(new Uint8Array(C.cC(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iI(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.OX()}else if(J.u(v,249)){u=n.f
u.toString
n.b2J(u)}else n.OX()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b2J(d){var x,w,v,u=this
d.cs()
x=d.cs()
u.e=d.au()
u.d=d.cs()
d.cs()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.Mc(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.aiu()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d0X(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jw(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aNr(v)},
lt(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.kh(a8)==null)return a6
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
if(t){v.mD(s)
w=s
continue}l=a9.f
if(!(l!=null)){t=a5.a.e
t.toString
l=t}t=o?a6:p.a
if(t==null)t=0
r=o?a6:p.b
if(r==null)r=0
k=A.is(a6,a6,B.aI,0,B.bT,r,a6,0,1,l.a61(),B.aI,t,!1)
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
if(r!=null)r.mH(0,new A.yQ(t))}else if(t!==3){t=a9.a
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bgz(t.mq(e),t.mo(e),t.mn(e),t.ny(e)))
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
for(t=s.a,t=t.ga9(t);t.v();){a4=t.gP(t)
if(a4.gaK(a4)!==0){r=a4.gib(a4)
q=a9.a
q===$&&C.a()
p=a4.giw(a4)
o=a9.b
o===$&&C.a()
k.uc(r+q,p+o,a4)}}v.mD(k)
w=k}return v},
aiu(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.amx()
x.aHN(w);++this.f.d
this.OX()
return x},
aNr(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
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
D.cu.is(x,0,4096,4098)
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
s=A.is(m,m,B.aI,0,B.bT,w,m,0,1,t.a61(),B.aI,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.ap9[q];o<w;o+=B.b3V[q],++p){if(!n.acw(r))return s
n.ak8(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.acw(r))return s
n.ak8(s,o,t,r)}return s},
ak8(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eY(x,e,w,0,0)}},
acv(){var x,w,v,u,t,s=this,r=s.f.iI(6)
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
x.c=new A.yQ(new Uint8Array(C.cC(C.b([s.f.cs()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cGB(D.i.ek(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.of(v,u,t,w)}}s.a.toString
return!0},
acw(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aNF(d))return!1
if(x.as===0)x.OX()
return!0},
OX(){var x,w,v,u=this.f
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
aNF(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aNE()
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
t=l.XG(v,s,t)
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
v=l.XG(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.XG(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aNE(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aJY()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eB(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b7G[w]
t.at=D.i.fT(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
XG(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aJY(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cs()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.hn(u,1,1+t,v.f.iH(t).h6())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Pm.prototype={
K(){return"IcoType."+this.b}}
A.b3X.prototype={
gbW(){return 0},
gbw(){return 0}}
A.am3.prototype={}
A.b3W.prototype={
gbw(d){return D.i.b4(A.Gb.prototype.gbw.call(this,0),2)},
gJz(){return!(this.d===40&&this.f===32)&&A.Gb.prototype.gJz.call(this)}}
A.am2.prototype={
kh(d){var x=A.dd(d,!1,null,0)
this.a=x
return this.b=A.cGV(x)},
lt(d,e,f){var x,w,v,u=this
if(u.kh(e)==null)return null
x=u.b.e.length
if(x===1)return u.jw(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jw(v)
if(f==null)continue
if(w==null){f.w=B.bT
w=f}else w.mD(f)}return w},
jw(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aQg(x,a7,a7+v)
t=new A.a1A(A.cxd())
y.D.a(u)
if(t.Ey(u))return t.fZ(0,u)
s=A.r2(!1,14)
s.kf(19778)
s.iv(v)
s.iv(0)
s.iv(0)
a7=A.dd(u,!1,a6,0)
x=A.cE9(A.dd(J.dU(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ac()
q=a7.ac()
p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lY()
o=q[0]
p[0]=a7.ac()
q=q[0]
n=a7.au()
m=a7.au()
l=B.Te[a7.ac()]
a7.ac()
p[0]=a7.ac()
p[0]=a7.ac()
p=a7.ac()
a7.ac()
k=new A.b3W(x,o,q,r,n,m,l,p,v)
k.a89(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ek(1,m):40+4*p
x.b=j
s.a-=4
s.iv(j)
i=A.dd(u,!1,a6,0)
h=new A.aWE(!0)
h.a=i
h.b=k
g=h.jw(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b4(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b4(A.Gb.prototype.gbw.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iy(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dX(0,a0,a6)
if(a2==null)a2=new A.fd()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eB(1,a5))>>>0!==0)a2.saK(0,0)
a2.v();++a3;--a5}}}return g}}
A.agu.prototype={}
A.HX.prototype={}
A.HY.prototype={}
A.ZP.prototype={}
A.b5p.prototype={}
A.Dc.prototype={}
A.b5r.prototype={
atI(d){var x,w,v,u,t,s=this,r=A.dd(d,!0,null,0)
s.a=r
x=r.Mc(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uy()!==216)return!1
w=s.uy()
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
break}w=s.uy()}return v&&u},
bn7(d){var x,w,v,u,t,s,r,q=this
q.a=A.dd(d,!0,null,0)
if(q.uy()!==216)return null
x=new A.b5v()
w=q.uy()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aA(A.cm("Invalid Block"))
t=q.a
d=t.iy(s-2)
t.d=t.d+(d.c-d.d)
q.agC(w,d)
v=!0
break
case 218:q.ait()
u=!0
break
default:q.ait()
break}w=q.uy()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.aw(q.x)
return v&&u?x:t},
mW(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.dd(e,!0,null,0)
p.b2C()
if(p.x.length!==1)throw C.t(A.cm("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aK3(u,t)
v=v===1&&s===2?1:0
x.push(new A.agu(u,v,r===1&&q===2?1:0))}},
b2C(){var x,w,v,u,t,s=this
if(s.uy()!==216)throw C.t(A.cm("Start Of Image marker not found."))
x=s.uy()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aA(A.cm("Invalid Block"))
w=s.a
u=w.iy(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b2D(x,u)
break
case 219:s.b2H(u)
break
case 192:case 193:case 194:s.agC(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cm("Unhandled frame type "+D.i.iK(x,16)))
case 196:s.b2G(u)
break
case 221:s.e=u.au()
break
case 218:s.b2U(u)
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
break}if(x!==0)throw C.t(A.cm("Unknown JPEG marker "+D.i.iK(x,16)))
break}x=s.uy()}},
ait(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cm("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uy(){var x,w=this,v=w.a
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
b2I(d){if(d.ac()!==1165519206)return
if(d.au()!==0)return
this.r.mW(0,d)},
b2D(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b5w()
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
s.Mc(14+3*w*v,14)}}else if(d===225)t.b2I(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b5p()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.bne()}catch(u){C.bN(u)}},
b2H(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cm("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.te[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cm("Bad length for DQT block"))},
agC(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cm("Duplicate JPG frame data found."))
x=q.d=new A.amH(C.O(y.p,y.c),C.b([],y.t))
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
q.d.y.m(0,u,new A.Dc(s&15,t&15,x,r))}q.d.jS()
q.x.push(q.d)},
b2G(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iy(q)
d.d=d.d+(o.c-o.d)
n=o.h6()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sA(m,s+1)
m[s]=this.aKa(r,n)}},
b2U(d){var x,w,v,u,t,s,r,q=this,p=d.cs()
if(p<1||p>4)throw C.t(A.cm("Invalid SOS block"))
x=C.zG(p,new A.b5t(q,d),!0,y.c)
w=d.cs()
v=d.cs()
u=d.cs()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.amI(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.ni(0)},
aKa(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.TT(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sA(s,q+1)
s[w.b]=new A.ZP(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.TT(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sA(r,o+1)
r[w.b]=new A.HY(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.TT(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sA(r,o+1)
r[w.b]=new A.HY(s)
w=p}}return n[0].a},
aK3(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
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
A.dlr(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.TT.prototype={}
A.amH.prototype={
jS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.F(x).i("di<1>"),v=new C.di(x,x.r,x.e,w);v.v();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hr(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hr(v/8/g.r)
for(w=new C.di(x,x.r,x.e,w),v=y.k,t=y.q;w.v();){s=x.h(0,w.d)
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
k=J.ka(l,t)
for(j=0;j<l;++j){i=J.ka(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b5v.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b5w.prototype={}
A.amI.prototype={
ni(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaNl():h.gaNn()
else x=h.at===0?h.gaNc():h.gaNe()
else x=h.gaNi()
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aNs(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zo(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n4(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cs()
w.ay=x
if(x===255)if(v.cs()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
H6(d){var x,w=new A.HY(d)
for(;x=this.zo(),x!=null;){if(w instanceof A.HY)w=w.a[x]
if(w instanceof A.ZP)return w.a}return null},
Zs(d){var x,w
for(x=0;d>0;){w=this.zo()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
HC(d){var x
if(d==null)return 0
if(d===1)return this.zo()===1?1:-1
x=this.Zs(d)
if(x==null)return 0
if(x>=D.i.eB(1,d-1))return x
return x+D.i.ek(-1,d)+1},
aNj(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.H6(q)
w=x===0?0:r.HC(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.H6(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.HC(t)
e[B.te[v]]=t;++v}},
aNm(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.H6(v)
w=x===0?0:D.i.ek(this.HC(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aNo(d,e){var x=e[0],w=this.zo()
w.toString
w=D.i.ek(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aNd(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.H6(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Zs(s)
o.toString
p.CW=o+D.i.ek(1,s)-1
break}x+=16
continue}x+=s
r=B.te[x]
u=p.HC(t)
q=D.i.ek(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aNf(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.te[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.H6(t)
if(s==null)throw C.t(A.cm("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Zs(v)
t.toString
p.CW=t+D.i.ek(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cm("invalid ACn encoding"))
p.cy=p.HC(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.zo()
t.toString
t=D.i.ek(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.zo()
q.toString
q=D.i.ek(q,x)
w&2&&C.I(e)
e[u]=t+q}else{t=p.cy
t===$&&C.a()
t=D.i.ek(t,x)
w&2&&C.I(e)
e[u]=t
p.cx=0}break
case 4:t=e[u]
if(t!==0){q=p.zo()
q.toString
q=D.i.ek(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aNs(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fR(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.PZ.prototype={
kh(d){A.dd(d,!0,null,0)
return A.b5s().bn7(d)},
lt(d,e,f){var x=A.b5s()
x.mW(0,e)
if(x.x.length!==1)throw C.t(A.cm("only single frame JPEGs supported"))
return A.dj1(x)},
fZ(d,e){return this.lt(0,e,null)}}
A.QZ.prototype={
K(){return"PngDisposeMode."+this.b}}
A.a1z.prototype={
K(){return"PngBlendMode."+this.b}}
A.a1B.prototype={}
A.amy.prototype={}
A.DI.prototype={
K(){return"PngFilterType."+this.b}}
A.beK.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b55.prototype={}
A.a1A.prototype={
Ey(d){var x,w=A.dd(d,!0,null,0).iH(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.Tu[x])return!1
return!0},
kh(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dd(b4,!0,b2,0)
b1.d=b3
x=b3.iH(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.Tu[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ac()
n=b1.d.iI(4)
switch(n){case"tEXt":q=b1.d
m=q.iy(o)
q.d=q.d+(m.c-m.d)
l=m.h6()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.es.fZ(0,new Uint8Array(l.subarray(0,C.vD(0,w,k)))),D.es.fZ(0,new Uint8Array(l.subarray(q,C.vD(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iy(o)
q.d=q.d+(m.c-m.d)
j=A.cA(m,b2,0)
j.ac()
j.ac()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iy(o)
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
break}if(b1.d.ac()!==A.ys(h,A.ys(new C.bT(n),0)))throw C.t(A.cm("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iy(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h6()
if(b1.d.ac()!==A.ys(s.a(b3.w),A.ys(new C.bT(n),0)))throw C.t(A.cm("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iy(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h6()
g=b1.d.ac()
q=b3.x
q.toString
if(g!==A.ys(q,A.ys(new C.bT(n),0)))throw C.t(A.cm("Invalid "+n+" checksum"))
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
a1=b1.d.au()
a2=b1.d.au()
q=b1.d
a3=J.K(q.a,q.d++)
q=b1.d
a4=J.K(q.a,q.d++)
q=B.aGL[a3]
a5=B.bbK[a4]
v.push(new A.amy(C.b([],u),f,e,d,a0,a1,a2,q,a5))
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
b3.z=new A.Gz(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ago(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.KG()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iy(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h6()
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
r=a9.d.iI(4)
b6=a9.d
q=b6.iy(s)
b6.d=b6.d+(q.c-q.d)
p=q.h6()
u+=p.length
w.push(p)
if(a9.d.ac()!==A.ys(p,A.ys(new C.bT(r),0)))throw C.t(A.cm("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cDG(b1,o,p)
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
b6.iI(4)
b6.d+=4
b6=a9.d
q=b6.iy(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h6()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a2)(w),++n){p=w[n]
J.cDG(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iN.A4(b1)}catch(k){return b0}j=A.dd(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uI(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.LW(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eB(1,b5)
b6=new Uint8Array(h*4)
i=new A.uI(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.LW(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eP
else if(b5===2)a5=B.fe
else{if(b5===4)b6=B.ff
else b6=b5===16?B.cS:B.aI
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.is(b0,b0,a5,0,B.bT,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aI,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.zm(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.zm(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.zm(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.zm(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.zm(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.zm(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.zm(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b1L(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.ZR(b2.Q,B.xW,b5)
b2=b2.ax
if(b2.a!==0)a6.ba5(b2)
return a6},
lt(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.kh(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jw(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jw(s)
if(r==null)continue
if(t==null||u==null){t=r.a13(r.go5())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a57}else o=!1
if(o){q=a0.f
r.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
t.mD(r)
u=r
continue}i=t.x
u=A.CS((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a59){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Gz(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.diE(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a5a&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cAL(u,i[s-2],B.vP,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a58?B.vP:B.vO
u=A.cAL(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mD(u)}return t},
fZ(d,e){return this.lt(0,e,null)},
zm(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.SK[J.K(a0.a,a0.d++)]
m=a0.iy(u)
a0.d=a0.d+(m.c-m.d)
d=m.h6()
t[o]=d
o=1-o
f.ajy(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mL(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.agD(k,s)
l=a1.a
l=l==null?null:l.dX(j,q,null)
f.ZW(l==null?new A.fd():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.ZW(a1.jV(j+g,l),s)}}},
b1L(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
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
for(n=0,m=0;n<u;++n,m=j){l=B.SK[J.K(d.a,d.d++)]
k=d.iy(t)
d.d=d.d+(k.c-k.d)
f=k.h6()
q[m]=f
j=1-m
g.ajy(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mL(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.agD(i,p)
g.ZW(o.gP(o),p)
o.v()}}},
ajy(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
qI(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cs()
if(e===16)return d.au()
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
agD(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qI(d,w.c)
return
case 2:e[0]=x.qI(d,w.c)
e[1]=x.qI(d,w.c)
e[2]=x.qI(d,w.c)
return
case 3:e[0]=x.qI(d,w.c)
return
case 4:e[0]=x.qI(d,w.c)
e[1]=x.qI(d,w.c)
return
case 6:e[0]=x.qI(d,w.c)
e[1]=x.qI(d,w.c)
e[2]=x.qI(d,w.c)
e[3]=x.qI(d,w.c)
return}throw C.t(A.cm("Invalid color type: "+v+"."))},
ZW(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hI(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcf():0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hI(w,x,v,d.gcf())
return}}d.jY(w,x,v)
return
case 3:d.se5(0,e[0])
return
case 4:d.jY(e[0],e[1],0)
return
case 6:d.hI(e[0],e[1],e[2],e[3])
return}throw C.t(A.cm("Invalid color type: "+p+"."))}}
A.DJ.prototype={
K(){return"PnmFormat."+this.b}}
A.K5.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.beL.prototype={
Ey(d){var x
this.b=A.dd(d,!1,null,0)
x=this.Ny()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lt(d,e,f){if(this.kh(e)==null)return null
return this.jw(0)},
kh(d){var x,w,v=this
v.b=A.dd(d,!1,null,0)
x=v.Ny()
if(x==="P1"){w=v.a=new A.K5(B.nF)
w.e=B.a5b}else if(x==="P2"){w=v.a=new A.K5(B.nF)
w.e=B.a5c}else if(x==="P5"){w=v.a=new A.K5(B.nF)
w.e=B.AQ}else if(x==="P3"){w=v.a=new A.K5(B.nF)
w.e=B.a5d}else if(x==="P6"){w=v.a=new A.K5(B.nF)
w.e=B.AR}else return v.b=null
w.a=v.Hu()
w=v.a
w.toString
w.b=v.Hu()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jw(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a5b){x=q.a
w=A.is(r,r,B.eP,0,B.bT,q.b,r,0,1,r,B.aI,x,!1)
for(q=w.a,q=q.ga9(q);q.v();){v=q.gP(q)
if(s.Ny()==="1")v.jY(1,1,1)
else v.jY(0,0,0)}return w}else if(x===B.a5c||x===B.AQ){u=s.Hu()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.ap_(u),0,B.bT,q,r,0,1,r,B.aI,x,!1)
for(q=w.a,q=q.ga9(q);q.v();){v=q.gP(q)
t=s.Oy(s.a.e,u)
v.jY(t,t,t)}return w}else if(x===B.a5d||x===B.AR){u=s.Hu()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.ap_(u),0,B.bT,q,r,0,3,r,B.aI,x,!1)
for(q=w.a,q=q.ga9(q);q.v();)q.gP(q).jY(s.Oy(s.a.e,u),s.Oy(s.a.e,u),s.Oy(s.a.e,u))
return w}return r},
ap_(d){if(d>255)return B.cS
if(d>15)return B.aI
if(d>3)return B.ff
if(d>1)return B.fe
return B.eP},
Oy(d,e){if(d===B.AQ||d===B.AR)return this.b.cs()
return this.Hu()},
Hu(){var x,w,v=this.Ny()
if(J.bV(v)===0)return 0
try{x=C.fi(v,null,null)
return x}catch(w){return 0}},
Ny(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.fK(x,0)
w=D.p.dK(t.bnd())
if(w.length===0)return""
for(;D.p.ca(w,"#");)w=D.p.dK(this.b.asl(70))
t=y.U
v=C.a0(new C.aX(C.b(w.split(" "),y.T),new A.beM(),t),t.i("B.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.ca(v[u],"#")){D.h.sA(v,u)
break}D.h.I(x,v)
if(x.length===0)return""
return D.h.fK(x,0)}}
A.arF.prototype={}
A.arG.prototype={}
A.xs.prototype={}
A.arI.prototype={}
A.arJ.prototype={}
A.arM.prototype={}
A.arN.prototype={}
A.a1Q.prototype={}
A.arL.prototype={}
A.bfu.prototype={
aIf(d){var x,w,v,u,t=this
d.au()
d.au()
d.au()
d.au()
x=D.i.b4(d.c-d.d,8)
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
A.R7.prototype={
ask(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b2T(d,e,f,g)
break
case 1:if(i==null)i=this.b2Q(d,f)
g.toString
this.b2S(d,e,f,g,i,j)
break
default:throw C.t(A.cm("Unsupported compression: "+h))}},
bnc(d,e,f,g){return this.ask(d,e,f,g,null,null,0)},
b2Q(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b2T(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.is(x,0,w,255)
return}this.c=d.iH(w).h6()},
b2S(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.is(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iy(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aNx(s,x,v)
v+=e}},
aNx(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.pd()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qq()[0]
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
A.uQ.prototype={
K(){return"PsdColorMode."+this.b}}
A.bfw.prototype={
aIg(d){var x,w,v=this
v.as=A.dd(d,!0,null,0)
v.b28()
if(v.c!==943870035)return
x=v.as.ac()
v.as.iH(x)
x=v.as.ac()
v.at=v.as.iH(x)
x=v.as.ac()
v.ax=v.as.iH(x)
w=v.as
v.ay=w.iH(w.c-w.d)},
ni(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b2O()
w.b2P()
w.b2R()
w.ay=w.ax=w.at=w.as=null
return!0},
anw(){if(!this.ni(0))return null
return this.bnQ()},
bnQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.is(e,e,B.aI,0,B.bT,f.b,e,0,4,e,B.aI,d,!1)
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
l=D.k.F(m.gaA(m))
k=D.k.F(m.gaL())
j=D.k.F(m.gaM(m))
i=D.k.F(m.gaK(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dX(n+o,q,e)
if(g==null)g=new A.fd()
f.aJM(D.k.F(g.gaA(g)),D.k.F(g.gaL()),D.k.F(g.gaM(g)),D.k.F(g.gaK(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aJM(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bfx(d,h)
v=A.bfx(e,i)
w=A.bfx(f,j)
x=k
break
case 1818391150:u=A.bfz(d,h)
v=A.bfz(e,i)
w=A.bfz(f,j)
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
case 1935897198:u=A.cy8(d,h)
v=A.cy8(e,i)
w=A.cy8(f,j)
x=k
break
case 1684633120:u=A.bfy(d,h)
v=A.bfy(e,i)
w=A.bfy(f,j)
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
case 1870030194:u=A.cy6(d,h,g,k)
v=A.cy6(e,i,g,k)
w=A.cy6(f,j,g,k)
x=k
break
case 1934387572:u=A.cy9(d,h)
v=A.cy9(e,i)
w=A.cy9(f,j)
x=k
break
case 1749838196:u=A.cy4(d,h)
v=A.cy4(e,i)
w=A.cy4(f,j)
x=k
break
case 1984719220:u=A.cya(d,h)
v=A.cya(e,i)
w=A.cya(f,j)
x=k
break
case 1816947060:u=A.cy5(d,h)
v=A.cy5(e,i)
w=A.cy5(f,j)
x=k
break
case 1884055924:u=A.cy7(d,h)
v=A.cy7(e,i)
w=A.cy7(f,j)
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
case 1936553316:u=A.cy3(d,h)
v=A.cy3(e,i)
w=A.cy3(f,j)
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
b28(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ac()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iH(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.ac()
v.a=v.as.ac()
v.f=v.as.au()
v.r=B.bkg[v.as.au()]},
b2O(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ac()
v=s.at.au()
x=s.at
u=J.K(x.a,x.d++)
s.at.iI(u)
if((u&1)===0)++s.at.d
u=s.at.ac()
x=s.at
t=x.iy(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.arH())}},
b2P(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ac()
if((x&1)!==0)++x
w=o.ax.iH(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.au()
u=$.pc()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qp()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.arK(C.O(v,u),C.b([],n),C.b([],s))
q.aIh(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].bn6(w,o)
x=o.ax.ac()
p=o.ax.iH(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cs()}},
b2R(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.R7(s)
s.ask(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cJq(r.r,r.f,r.a,r.b,r.x)},
gbW(d){return this.a},
gbw(d){return this.b}}
A.arH.prototype={}
A.arK.prototype={
aIh(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ac(),a0=$.ik()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.lY()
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
x=a1.au()
for(w=0;w<x;++w){d=a1.au()
a0=$.pc()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qp()[0]
a1.ac()
e.as.push(new A.R7(v))}u=a1.ac()
if(u!==943868237)throw C.t(A.cm("Invalid PSD layer signature: "+D.i.iK(u,16)))
e.r=a1.ac()
e.w=a1.cs()
a1.cs()
e.y=a1.cs()
if(a1.cs()!==0)throw C.t(A.cm("Invalid PSD layer data"))
t=a1.ac()
s=a1.iH(t)
if(t>0){t=s.ac()
if(t>0){r=s.iH(t)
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
if(t>0)new A.bfu().aIf(s.iH(t))
t=s.cs()
s.iI(t)
q=4-D.i.ah(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ac()
if(u!==943868237)throw C.t(A.cm("PSD invalid signature for layer additional data: "+D.i.iK(u,16)))
n=s.iI(4)
t=s.ac()
m=s.iy(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d5k(n,m))
if(n==="lrFX"){k=A.cA(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iI(4)
h=k.iI(4)
g=k.ac()
if(h==="dsdw"){f=new A.arG()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.ac()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iI(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.arJ()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.ac()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iI(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.arM()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iI(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="iglw"){f=new A.arI()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iI(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="bevl"){f=new A.arF()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
k.iI(8)
k.iI(8)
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
k.au()}}else if(h==="sofi"){f=new A.arN()
p.push(f)
f.a=k.ac()
k.iI(4)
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
bn6(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.bnc(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cJq(w,v,u,t,x)}}
A.R8.prototype={}
A.bfv.prototype={
lt(d,e,f){var x,w,v,u=null,t=A.cy2(e)
this.a=t
x=1
if(x===1){t=t.anw()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.anw()
if(f==null)continue
if(w==null){f.w=B.akN
w=f}else w.mD(f)}return w},
kh(d){return this.a=A.cy2(d)}}
A.a1S.prototype={}
A.uR.prototype={
aT(d,e){return new A.uR(this.a*e,this.b*e,this.c*e)},
aj(d,e){return new A.uR(this.a+e.a,this.b+e.b,this.c+e.c)},
aD(d,e){return new A.uR(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lI.prototype={
aT(d,e){var x=this
return new A.lI(x.a*e,x.b*e,x.c*e,x.d*e)},
aj(d,e){var x=this
return new A.lI(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aD(d,e){var x=this
return new A.lI(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a1R.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.R9.prototype={
gbw(d){return this.f},
gbW(d){return this.r}}
A.arO.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.t2.prototype={
sIH(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
Lg(){var x=this.e,w=this.d
if(x)return new A.uR(B.fL[w>>>9],B.fL[w>>>4&31],B.eT[w&15])
else return new A.uR(B.eT[w>>>7&15],B.eT[w>>>3&15],B.ta[w&7])},
Li(){var x=this.e,w=this.d
if(x)return new A.lI(B.fL[w>>>9],B.fL[w>>>4&31],B.eT[w&15],255)
else return new A.lI(B.eT[w>>>7&15],B.eT[w>>>3&15],B.ta[w&7],B.ta[w>>>11&7])},
Lh(){var x=this.r,w=this.f
if(x)return new A.uR(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31])
else return new A.uR(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15])},
Lj(){var x=this.r,w=this.f
if(x)return new A.lI(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31],255)
else return new A.lI(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15],B.ta[w>>>12&7])},
GQ(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
t8(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sIH(x.GQ())
x.d=w>>>1&16383
x.sIH(x.GQ())
x.e=(w>>>15&1)===1
x.sIH(x.GQ())
x.f=w>>>16&32767
x.sIH(x.GQ())
x.r=(w>>>31&1)===1
x.sIH(x.GQ())}}
A.bfB.prototype={
kh(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aNh(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aNw(d)
if(x!=null){w.a=d
return w.b=x}x=w.aNu(d)
if(x!=null){w.a=d
return w.b=x}return null},
aNw(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ac()!==52)return null
if(v.ac()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.R9(x)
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
aNu(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ac()!==52)return null
x=new A.a1R()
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
aNh(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dd(d,!1,r,0)
if(p.ac()!==0)return r
x=new A.arO()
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
if((D.i.ek(64,s)&q)>>>0!==0){u=D.i.ek(16,t)
v=1
break}if((D.i.ek(128,s)&q)>>>0!==0){u=D.i.ek(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jw(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.arO){u=u.a
x=v.b
x=x.gbw(x)
w=v.a
w.toString
return v.WR(u,x,w)}else if(u instanceof A.a1R){u=v.a
u.toString
return v.aNt(u)}else if(u instanceof A.R9){u=v.a
u.toString
return v.aNv(u)}return null},
lt(d,e,f){if(this.kh(e)==null)return null
return this.jw(0)},
aNt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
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
switch(x.d&255){case 16:s=A.is(k,k,B.aI,0,B.bT,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saA(0,p&240)
r.saL((p&15)<<4)
r.saM(0,q&240)
r.saK(0,(q&15)<<4)}return s
case 17:s=A.is(k,k,B.aI,0,B.bT,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.au()
n=(o&1)!==0?255:0
r.saA(0,o>>>8&248)
r.saL(o>>>3&248)
r.saM(0,(o&62)<<2)
r.saK(0,n)}return s
case 18:s=A.is(k,k,B.aI,0,B.bT,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
r.saA(0,J.K(w.a,w.d++))
r.saL(J.K(w.a,w.d++))
r.saM(0,J.K(w.a,w.d++))
r.saK(0,J.K(w.a,w.d++))}return s
case 19:s=A.is(k,k,B.aI,0,B.bT,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.au()
r.saA(0,o>>>8&248)
r.saL(o>>>3&252)
r.saM(0,(o&31)<<3)}return s
case 20:s=A.is(k,k,B.aI,0,B.bT,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.au()
r.saA(0,(o&31)<<3)
r.saL(o>>>2&248)
r.saM(0,o>>>7&248)}return s
case 21:s=A.is(k,k,B.aI,0,B.bT,t,k,0,3,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
r.saA(0,J.K(w.a,w.d++))
r.saL(J.K(w.a,w.d++))
r.saM(0,J.K(w.a,w.d++))}return s
case 22:s=A.is(k,k,B.aI,0,B.bT,t,k,0,1,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();)x.gP(x).saA(0,J.K(w.a,w.d++))
return s
case 23:s=A.is(k,k,B.aI,0,B.bT,t,k,0,4,k,B.aI,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saA(0,m)
r.saL(m)
r.saM(0,m)
r.saK(0,n)}return s
case 24:return k
case 25:return x.y===0?l.aaW(u,t,w.h6()):l.WR(u,t,w.h6())}return k},
aNv(d){var x,w,v,u=this
if(!(u.b instanceof A.R9))return null
x=A.dd(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.aaW(v.r,v.f,x.h6())
case 3:return u.WR(v.r,v.f,x.h6())}return null},
aaW(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.is(b5,b5,B.aI,0,B.bT,c6,b5,0,3,b5,B.aI,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pe(D.T.gal(c7),0,null),c0=new A.t2(b9),c1=new A.t2(J.pe(D.T.gal(c7),0,null)),c2=new A.t2(J.pe(D.T.gal(c7),0,null)),c3=new A.t2(J.pe(D.T.gal(c7),0,null)),c4=new A.t2(J.pe(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.A8(v,x)<<1>>>0
c0.t8(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.A8(l,p)<<1>>>0
c1.t8(0)
c2.b=A.A8(k,p)<<1>>>0
c2.t8(0)
c3.b=A.A8(l,o)<<1>>>0
c3.t8(0)
c4.b=A.A8(k,o)<<1>>>0
c4.t8(0)
j=c1.Lg()
i=B.dJ[r][0]
h=c2.Lg()
g=B.dJ[r][1]
f=c3.Lg()
e=B.dJ[r][2]
d=c4.Lg()
a0=B.dJ[r][3]
a1=c1.Lh()
a2=B.dJ[r][0]
a3=c2.Lh()
a4=B.dJ[r][1]
a5=c3.Lh()
a6=B.dJ[r][2]
a7=c4.Lh()
a8=B.dJ[r][3]
a9=B.RE[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eY(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
WR(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.is(a4,a4,B.aI,0,B.bT,b5,a4,0,4,a4,B.aI,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pe(D.T.gal(b6),0,null),a9=new A.t2(a8),b0=new A.t2(J.pe(D.T.gal(b6),0,null)),b1=new A.t2(J.pe(D.T.gal(b6),0,null)),b2=new A.t2(J.pe(D.T.gal(b6),0,null)),b3=new A.t2(J.pe(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.A8(v,x)<<1>>>0
a9.t8(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.A8(l,p)<<1>>>0
b0.t8(0)
b1.b=A.A8(k,p)<<1>>>0
b1.t8(0)
b2.b=A.A8(l,o)<<1>>>0
b2.t8(0)
b3.b=A.A8(k,o)<<1>>>0
b3.t8(0)
j=b0.Li()
i=B.dJ[r][0]
h=b1.Li()
g=B.dJ[r][1]
g=new A.lI(j.a*i,j.b*i,j.c*i,j.d*i).aj(0,new A.lI(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.Li()
i=B.dJ[r][2]
i=g.aj(0,new A.lI(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.Li()
g=B.dJ[r][3]
f=i.aj(0,new A.lI(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.Lj()
h=B.dJ[r][0]
i=b1.Lj()
j=B.dJ[r][1]
j=new A.lI(g.a*h,g.b*h,g.c*h,g.d*h).aj(0,new A.lI(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.Lj()
h=B.dJ[r][2]
h=j.aj(0,new A.lI(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.Lj()
j=B.dJ[r][3]
e=h.aj(0,new A.lI(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.RE[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jX(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.avI.prototype={
mW(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cs()
w.b=e.cs()
x=e.cs()
w.c=x<12?B.bcS[x]:B.uN
e.au()
w.e=e.au()
w.f=e.cs()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cs()
w.Q=e.cs()},
aqK(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iz||w===B.iA){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbW(d){return this.x},
gbw(d){return this.y}}
A.oP.prototype={
K(){return"TgaImageType."+this.b}}
A.boE.prototype={
lt(d,e,f){if(this.kh(e)==null)return null
return this.jw(0)},
kh(d){var x,w,v,u,t=this
t.a=new A.avI(B.uN)
x=A.dd(d,!1,null,0)
t.b=x
w=x.iH(18)
t.a.mW(0,w)
x=t.a
if(!x.aqK())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iz||u===B.iA)x.as=v.iH(x.e*D.i.Y(x.f,3)).h6()
x=t.a
x.ax=t.b.d
return x},
jw(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a7c)return x.aaV()
else if(w===B.a7b||w===B.iA)return x.aNz()
else if(w===B.iz)return x.aaV()
return null},
aaQ(d,e){var x,w,v,u,t,s,r,q=this,p=A.dd(d,!1,null,0),o=q.a.f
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
aNz(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.is(i,i,B.aI,0,B.bT,a0,i,0,a1,i,B.aI,d,h===B.iz||h===B.iA)
h=x.a
if((h==null?i:h.geI())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geI()
d.toString
j.aaQ(h,d)}w=x.gbW(0)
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
if(d!=null)d.lL(u,v,q)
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
if(d!=null)d.lL(u,v,q)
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
aaV(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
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
r=A.is(h,h,B.aI,0,B.bT,t,h,0,s,h,B.aI,u,x===B.iz||x===B.iA)
x=i.a
u=x.c
if(u===B.iz||u===B.iA){x=x.as
x.toString
u=r.a
u=u==null?h:u.geI()
u.toString
i.aaQ(x,u)}if(w===8)for(q=r.gbw(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lL(p,q,o);++p}}else if(g)for(q=r.gbw(0)-1;q>=0;--q){p=0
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
A.boQ.prototype={
iG(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cs()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eB(w,v)+(t.b&B.mX[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cs()}x=D.i.eB(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n4(v,u)&B.mX[d])
t.c=u}return w}}
A.avL.prototype={
j(d){var x=this,w=x.a,v=$.cuU().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
o7(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iH(x*(w!==B.az?B.ji[w.a]:0))
switch(w.a){case 1:return u.e=new A.zs(new Uint8Array(C.cC(v.iH(x).h6())))
case 2:return u.e=new A.Ib(x===0?"":v.iI(x-1))
case 7:return u.e=new A.zs(new Uint8Array(C.cC(v.iH(x).h6())))
case 3:return u.e=A.cH5(v,x)
case 4:return u.e=A.cH0(v,x)
case 5:return u.e=A.cH1(v,x)
case 11:return u.e=A.cH6(v,x)
case 12:return u.e=A.cH_(v,x)
case 6:return u.e=new A.CR(new Int8Array(C.cC(J.cv6(D.T.gal(v.h6()),0,x))))
case 8:return u.e=A.cH4(v,x)
case 9:return u.e=A.cH2(v,x)
case 10:return u.e=A.cH3(v,x)
case 0:return null}}}
A.boS.prototype={
bec(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b4(u.a+7,8)
for(w=0,v=0;v<g;++v){u.WP(d,w,f)
w+=x}},
WP(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wE(10)
u=B.S4[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rO[(v<<2&12|p.nI(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kE(4-(s&7))}else if(t===0)throw C.t(A.cm("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cm("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kE(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.N3[p.nI(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Pu[p.wE(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kE(5)
u=B.rO[p.nI(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oy(d,e,f,r)
f+=r
p.kE(4-(s&7))}else if(t===15)throw C.t(A.cm("TIFFFaxDecoder2"))
else{p.oy(d,e,f,r)
f+=r
p.kE(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.MW[p.nI(2)]
r=u>>>5&2047
p.oy(d,e,f,r)
f+=r
p.kE(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oy(d,e,f,r)
f+=r
p.kE(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bed(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b4(x+7,8)
v=C.c8(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.agA()!==1)throw C.t(A.cm("TIFFFaxDecoder3"))
e.WP(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.agA()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.acC(q,p,v)
n=v[0]
m=v[1]
l=B.RQ[e.nI(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oy(d,u,r,m-r)}e.kE(7-j)
r=m
q=r}else if(k===1){e.kE(7-j)
i=o+1
h=i+1
if(p){r+=e.N2()
e.f[o]=r
g=e.N1()
e.oy(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.N1()
e.oy(d,u,r,g)
r+=g
e.f[o]=r
r+=e.N2()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oy(d,u,r,f-r)
e.kE(7-j)}else throw C.t(A.cm("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.WP(d,u,a1)
u+=w}},
bei(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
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
a2.acC(p,o,v)
m=v[0]
l=v[1]
k=B.RQ[a2.nI(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oy(a3,t,q,l-q)}a2.kE(7-i)
q=l
p=q}else if(j===1){a2.kE(7-i)
h=n+1
g=h+1
if(o){q+=a2.N2()
r[n]=q
f=a2.N1()
a2.oy(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.N1()
a2.oy(a3,t,q,f)
q+=f
r[n]=q
q+=a2.N2()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oy(a3,t,q,e-q)
a2.kE(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nI(3)!==7)throw C.t(A.cm("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nI(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nI(1)===0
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
N2(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wE(10)
u=B.S4[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rO[(v<<2&12|r.nI(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kE(4-(s&7))}else if(t===0)throw C.t(A.cm("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cm("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kE(10-t)
if((u&1)===0)w=!1}}return x},
N1(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.N3[r.nI(4)]
u=v>>>5&2047
if(u===100){v=B.Pu[r.wE(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kE(5)
v=B.rO[r.nI(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kE(4-(s&7))}else if(t===15)throw C.t(A.cm("TIFFFaxDecoder2"))
else{x+=s&2047
r.kE(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.MW[r.nI(2)]
x+=v>>>5&2047
r.kE(2-(v>>>1&15))}else{x+=u
r.kE(4-(v>>>1&15))}w=!0}}return x},
agA(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wE(12)!==1)throw C.t(A.cm("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wE(x)!==0)throw C.t(A.cm(u))
if(x<4)if(v.wE(8)!==0)throw C.t(A.cm(u))
for(;w=v.wE(8),w!==1;)if(w!==0)throw C.t(A.cm(u))}if(v.at===0)return 1
else return v.nI(1)},
acC(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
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
wE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
s=B.kY[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cm("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eB(r&B.mX[q],p)
l=D.i.fT(t&B.zl[n],8-n)
if(o!==0){l=D.i.eB(l,o)|D.i.fT(s&B.zl[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nI(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
t=B.kY[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cm("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fT(s&B.mX[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eB(s&B.mX[r],-p)|D.i.fT(t&B.zl[q],8-q))>>>0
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
A.avM.prototype={
aIr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cA(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Qc[u]
s=B.ji[u]
r=d.ac()
if(r*s>4)q=d.ac()
else{q=d.d
d.d=q+4}p=new A.avL(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.o7(0)
o=o==null?g:o.F(0)
h.b=o==null?0:o}else if(v===257){o=p.o7(0)
o=o==null?g:o.F(0)
h.c=o==null?0:o}else if(v===262){n=p.o7(0)
m=n==null?g:n.F(0)
if(m==null)m=17
if(m<17)h.d=B.baL[m]
else h.d=B.Cm}else if(v===259){o=p.o7(0)
o=o==null?g:o.F(0)
h.e=o==null?0:o}else if(v===258){o=p.o7(0)
o=o==null?g:o.F(0)
h.f=o==null?0:o}else if(v===277){o=p.o7(0)
o=o==null?g:o.F(0)
h.r=o==null?0:o}else if(v===317){o=p.o7(0)
o=o==null?g:o.F(0)
h.z=o==null?0:o}else if(v===339){o=p.o7(0)
n=o==null?g:o.F(0)
h.w=B.bbP[n==null?0:n]}else if(v===320){n=p.o7(0)
if(n!=null){o=J.cWF(D.T.gal(n.rv()))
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
if(x.aE(0,324)){h.ax=h.CA(322)
h.ay=h.CA(323)
h.ch=h.Ox(324)
h.CW=h.Ox(325)}else{h.ax=h.Ow(322,h.b)
if(!x.aE(0,278))h.ay=h.Ow(323,h.c)
else{i=h.CA(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.Ox(273)
h.CW=h.Ox(279)}o=h.b
l=h.ax
h.cx=D.i.fR(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fR(l+o-1,o)
h.dx=h.Ow(266,1)
h.dy=h.CA(292)
h.fr=h.CA(293)
h.CA(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Ck
else if(x===4&&h.r===1)h.x=B.c_5
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.c_6
else if(x===2)h.x=B.c_7
else h.x=B.uQ}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a7e
else if(x===4)h.x=B.c_9
else h.x=B.uQ}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c_8
break
case 4:if(h.f===1&&h.r===1)h.x=B.Ck
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a7e
else{if(x.aE(0,530)){n=x.h(0,530).o7(0)
h.Q=n.F(0)
x=h.as=n.iJ(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uQ
else if(h.f===8&&h.r===3)h.x=B.c_a}break
default:if(D.i.ah(h.f,8)===0)h.x=B.uQ
break}},
fZ(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o6,a0=e===B.bX
e=g.f
if(e===1)x=B.eP
else if(e===2)x=B.fe
else{if(e===4)e=B.ff
else if(d&&e===16)e=B.hf
else if(d&&e===32)e=B.hV
else if(d&&e===64)e=B.iZ
else if(a0&&e===8)e=B.j_
else if(a0&&e===16)e=B.j0
else if(a0&&e===32)e=B.j1
else if(e===16)e=B.cS
else e=e===32?B.hW:B.aI
x=e}w=g.go!=null&&g.d===B.Cn
v=w?3:g.r
e=g.b
u=A.is(f,f,x,0,B.bT,g.c,f,0,v,f,x,e,w)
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
e.of(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aNA(a2,u,h,j);++h;++i}++j}return u},
aNA(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Ck){a8.aNk(b0,b1,b2,b3)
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
v=A.cI_()
try{J.cWJ(v,A.cA(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cj(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dd(new Uint8Array(p),!1,a9,0)
a8.aaU(b0,p,w.a)}else if(u===32946)w=A.dd(B.iN.A4(b0.Fj(0,0,x)),!1,a9,0)
else if(u===8)w=A.dd(B.iN.A4(b0.Fj(0,0,x)),!1,a9,0)
else if(u===6){a8.aXV(new A.PZ().fZ(0,y.D.a(b0.Fj(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cm("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.FI()[0]}else if(u===64)d=w.Tx()
else if(u===16){u=w.au()
r=$.iq
d=(r!=null?r:A.j8())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lL(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qq()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qp()[0]}else d=w.au()
else if(r===32)if(u===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lY()[0]}else d=w.ac()
else d=0
if(a8.d===B.Cl){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lL(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qq()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qq()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qp()[0]}else a1=w.au()
if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qp()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lY()[0]}else a1=w.ac()
if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lY()[0]}else a2=w.ac()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eY(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FI()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Tx()
else if(u===16){u=w.au()
r=$.iq
a3=(r!=null?r:A.j8())[u]
u=w.au()
r=$.iq
a4=(r!=null?r:A.j8())[u]
u=w.au()
r=$.iq
a5=(r!=null?r:A.j8())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eY(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qq()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qq()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qq()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qp()[0]}else a3=w.au()
if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qp()[0]}else a4=w.au()
if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qp()[0]}else a5=w.au()}else if(r===32){if(u===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lY()[0]}else a3=w.ac()
if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lY()[0]}else a4=w.ac()
if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lY()[0]}else a5=w.ac()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eY(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FI()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]
r[0]=w.ac()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Tx()
else if(u===16){u=w.au()
r=$.iq
a3=(r!=null?r:A.j8())[u]
u=w.au()
r=$.iq
a4=(r!=null?r:A.j8())[u]
u=w.au()
r=$.iq
a5=(r!=null?r:A.j8())[u]
u=w.au()
r=$.iq
a6=(r!=null?r:A.j8())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jX(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qq()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qq()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qq()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bX){u=w
u=J.K(u.a,u.d++)
r=$.pd()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qq()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qp()[0]}else a3=w.au()
if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qp()[0]}else a4=w.au()
if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qp()[0]}else a5=w.au()
if(a8.w===B.bX){u=w.au()
r=$.pc()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qp()[0]}else a6=w.au()}else if(r===32){if(u===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lY()[0]}else a3=w.ac()
if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lY()[0]}else a4=w.ac()
if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lY()[0]}else a5=w.ac()
if(a8.w===B.bX){u=w.ac()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lY()[0]}else a6=w.ac()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a7f){a7=A.cP0(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jX(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cm("Unsupported bitsPerSample: "+u))},
aXV(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dX(v,x,null)
if(u==null)u=new A.fd()
e.uc(v+f,w,u)}},
aNk(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
x=A.dd(new Uint8Array(a2*u),!1,a1,0)
a0.aaU(a3,q,x.a)}else if(r===5){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
A.cI_().anv(0,A.cA(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cj(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cyL(a0.dx,a0.ax,a0.ay).bec(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cyL(a0.dx,a0.ax,a0.ay).bed(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cyL(a0.dx,a0.ax,a0.ay).bei(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dd(B.iN.A4(a3.Fj(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dd(B.iN.A4(a3.Fj(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cm("Unsupported Compression Type: "+r))
k=new A.boQ(x)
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
a2=k.iG(1)
u=a4.a
if(a2===0){if(u!=null)u.eY(e,g,i,0,0)}else if(u!=null)u.eY(e,g,h,0,0)}k.c=0}},
aaU(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.ea(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.pd()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qq()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Ow(d,e){var x=this.a
if(!x.aE(0,d))return e
x=x.h(0,d).o7(0)
x=x==null?null:x.F(0)
return x==null?0:x},
CA(d){return this.Ow(d,0)},
Ox(d){var x,w=this.a
if(!w.aE(0,d))return null
x=w.h(0,d)
w=x.o7(0)
w.toString
return C.zG(x.c,w.gvJ(w),!0,y.p)}}
A.Ly.prototype={
K(){return"TiffFormat."+this.b}}
A.l9.prototype={
K(){return"TiffPhotometricType."+this.b}}
A.tk.prototype={
K(){return"TiffImageType."+this.b}}
A.boT.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.b7a.prototype={
anv(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bV(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cm("Invalid LZW Data"))
r.aep()
r.d=r.c=0
v=r.XE()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.aep()
v=r.XE()
r.as=0
if(v===257)break
J.cj(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.acU(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cj(r.r,r.w++,w[s])
r.a8u(u,w[r.as-1])}else{r.acU(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cj(r.r,r.w++,w[s])
J.cj(r.r,r.w++,w[r.as-1])
r.a8u(u,w[r.as-1])}u=v}v=r.XE()}},
a8u(d,e){var x,w=this,v=w.y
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
acU(d){var x,w,v,u,t,s,r=this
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
XE(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fT(t.c,s)&B.aUg[w-9]},
aep(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cu.is(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.boR.prototype={
kh(d){var x=this,w=A.dd(d,!1,null,0)
x.c=w
w=x.Zr(w)
x.a=w
if(w!=null)x.b=A.cww(A.dd(d,!1,null,0))
return x.a},
jw(d){var x,w,v=this.a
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
w=x.Zr(w)
x.a=w
if(w==null)return null
return x.jw(0)},
Zr(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.boT(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.ac()
t=A.cA(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.avM(C.O(v,s),B.Cm,B.a7d,B.c_b)
r.aIr(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ac()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bq8.prototype={
IZ(){var x,w=this.a,v=w.qj()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qj()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
ni(d){var x,w,v,u=this,t=null
if(!u.aR4())return t
x=u.b
w=x.a
u.d=A.is(t,t,B.aI,0,B.bT,x.b,t,0,4,t,B.aI,w,!1)
u.aXc()
if(!u.b0U())return t
x=x.w
if(x.length!==0){v=A.dd(new C.bT(x),!1,t,0)
x=u.d
x.toString
x.e=A.cww(v)}return u.d},
aR4(){var x,w,v,u,t=this
if(!t.IZ())return!1
t.fr=A.d9_()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.awq(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cLz(x.iy(u))
t.c=u
x.d+=v.d
u.fF(1)
t.c.fF(1)
t.b12(t.x,t.fr)
t.b0T()
if(!t.b0Z(x))return!1
t.b10()
t.c.fF(1)
t.b1_()
return!0},
b12(d,e){var x,w,v,u=this,t=u.c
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
b0T(){var x,w,v,u=this,t=u.w,s=u.c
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
b0Z(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ek(1,p.fF(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.Mc(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a59(d.yW(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cLz(d.yW(q-w,d.d-d.b+w))
return w<q},
b10(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fF(7)
w=i.c.fF(1)!==0?i.c.FC(4):0
v=i.c.fF(1)!==0?i.c.FC(4):0
u=i.c.fF(1)!==0?i.c.FC(4):0
t=i.c.fF(1)!==0?i.c.FC(4):0
s=i.c.fF(1)!==0?i.c.FC(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.z3[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.z5[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.z3[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.z5[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.z3[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.z5[j]}},
b1_(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hY(B.bhV[x][w][v][u])!==0?r.c.fF(8):B.aTH[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fF(1)!==0
r.fx=t
if(t)r.fy=r.c.fF(8)},
b1W(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bA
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
aXc(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ab=j
x=J.ka(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.LL(),new A.LL()],j)
m.C=x
j=m.at
j.toString
x=J.ka(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.awr(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bA
t.toString
s=B.yi[t]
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
o=B.yi[k]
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
x=J.ka(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.awo()
m.k3=x
k=m.at
k.toString
x=J.ka(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.awp(j,new Uint8Array(16))}m.bN=x
k=m.at
k.toString
m.k4=C.c8(k,l,!1,y.B)
m.b1W()
A.d8r()
m.e=new A.bq9()
return!0},
b0U(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
j.b0Y()
if(!n)n=j.b11(q,s)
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
D.T.is(x,0,4,0)
j.y1=0
j.b35()
u=j.bA
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aQ5(k))return!1
u=++j.y2}return!0},
b35(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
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
x.qc(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qc(q,4,w,t)
v.qc(q,4,v,t)}}else{for(r=0;r<16;++r)J.cj(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cj(w.a,w.d+t,129)
J.cj(v.a,v.d+t,129)}if(a5){J.cj(v.a,v.d+-33,129)
J.cj(w.a,w.d+-33,129)
J.cj(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xR(-32,16,p.a)
w.xR(-32,8,p.b)
v.xR(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.vO(t,q,q+21,127)
q=w.a
t=w.d+-33
J.vO(q,t,t+9,127)
t=v.a
q=v.d+-33
J.vO(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cA(x,a3,-16)
l=m.KX()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.vO(q,k,k+4,t)}else m.xR(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cA(x,a3,B.TV[i])
B.bdM[t[i]].$1(h)
n.toString
q=i*16
a2.abo(n,new A.mL(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cLC(u,a4,s.c[0])
t.toString
B.bjL[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cA(x,a3,B.TV[i])
n.toString
t=i*16
a2.abo(n,new A.mL(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cLC(u,a4,s.d)
q.toString
B.Q4[q].$1(w)
B.Q4[q].$1(v)
q=Math.min(384,384)
g=new A.mL(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.u_(g,w)
k.u_(A.cA(g,a3,16),A.cA(w,a3,4))
f=A.cA(g,a3,32)
e=A.cA(w,a3,128)
k.u_(f,e)
k.u_(A.cA(f,a3,16),A.cA(e,a3,4))}else{k===$&&C.a()
k.ati(g,w)}}d=new A.mL(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.u_(d,v)
q.u_(A.cA(d,a3,16),A.cA(v,a3,4))
t=A.cA(d,a3,32)
k=A.cA(v,a3,128)
q.u_(t,k)
q.u_(A.cA(t,a3,16),A.cA(k,a3,4))}else{q===$&&C.a()
q.ati(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dY(p.a,0,16,x.h6(),480)
D.T.dY(p.b,0,8,w.h6(),224)
D.T.dY(p.c,0,8,v.h6(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.qc(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.qc(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.qc(a1+r*t,8,v,k)}++u}},
abo(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.boY(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bqb(f,0,w+u,s,t)
A.bqb(f,1,w+v,s,t)
A.bqb(f,2,w-v,s,t)
A.bqb(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.L_(e,f)
break
default:break}},
aOA(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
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
x.a6O(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aBe(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a6P(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aBf(w,k,u)}}else{t=m.R8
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
x.Cf(w,1,k,16,s,v,p)
t.toString
x.Cf(r,1,t,8,s,v,p)
x.Cf(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bh3(w,k,u,v,p)
t.toString
o=A.cA(r,l,4)
n=A.cA(q,l,4)
x.Ce(o,1,t,8,u,v,p)
x.Ce(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Cf(w,k,1,16,s,v,p)
t.toString
x.Cf(r,t,1,8,s,v,p)
x.Cf(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bpg(w,k,u,v,p)
t.toString
x=4*t
o=A.cA(r,l,x)
n=A.cA(q,l,x)
j.Ce(o,t,1,8,u,v,p)
j.Ce(n,t,1,8,u,v,p)}}},
aPS(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aOA(x,w.y2);++x}},
aQ5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bA
e.toString
x=B.yi[e]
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
if(d)g.aPS()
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
if(g.ab!=null&&o<n){m=g.xr=g.aND(o,n-o)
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
g.b2b(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.qc(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.qc(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.qc(s,v,q,8*m)}return!0},
b2b(d,e,f,g){if(f<=0||g<=0)return!1
this.aPm(e,f,g)
this.aPl(e,f,g)
return!0},
Wq(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
PC(d,e,f,g){var x=19077*d
g.m(0,0,this.Wq(x+26149*f+-3644112))
g.m(0,1,this.Wq(x-6419*e-13320*f+2229552))
g.m(0,2,this.Wq(x+33050*e+-4527440))},
Pl(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bql(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.PC(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.PC(w,a4&255,a4>>>16,b2)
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
f.PC(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cA(b2,e,o)
f.PC(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aPl(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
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
q=q==null?null:q.dX(s,u,null);(q==null?new A.fd():q).saK(0,r)}x.d=x.d+o.a}},
aPm(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dd(J.dU(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.Pl(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Pl(j,x,r,q,w,v,A.cA(i,k,-s),i,e)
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
l.Pl(A.cA(x,k,-n),x,r,q,w,v,A.cA(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xR(0,e,x)
l.rx.xR(0,t,w)
l.ry.xR(0,t,v);--p}else if((u&1)===0)l.Pl(x,k,w,v,w,v,A.cA(i,k,s),k,e)
return p},
aND(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.ab
w=new A.br3(x,m,l)
v=x.cs()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge6())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.awJ(B.oa,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.awm(x,s)
s=r.d=J.dU(D.cu.gal(s),0,null)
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
u=new A.amz(r,t,n,u)
u.db=m
w.x=u
u.Gy(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a7V&&n.aXF()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pe(D.T.gal(x),0,null)}else{w.y=!1
w.x.a8F()}}else w.r=1
o.a4=w}n=o.a4
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.IY(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.dd(n,!1,null,d*m)},
b11(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bN
a3===$&&C.a()
w=a3[a1.y1]
v=A.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bkn(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.XB(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b7C(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cj(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.XB(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.ij(a4.a,a3)
l=D.i.ij(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.XB(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.K(v.a,v.d)!==0?1:0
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
b7C(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
aR9(d,e){var x,w,v,u,t,s
if(d.hY(e[3])===0)x=d.hY(e[4])===0?2:3+d.hY(e[5])
else if(d.hY(e[6])===0)x=d.hY(e[7])===0?5+d.hY(159):7+2*d.hY(165)+d.hY(145)
else{w=d.hY(e[8])
v=2*w+d.hY(e[9+w])
u=B.b3Z[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hY(u[s])
x+=3+D.i.ek(8,v)}return x},
XB(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hY(p[0])===0)return h
for(;d.hY(p[1])===0;){++h
p=e[B.SG[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.SG[x]].a
if(d.hY(p[2])===0){p=w[1]
v=1}else{v=this.aR9(d,p)
p=w[2]}u=B.bcw[h]
t=d.b
t===$&&C.a()
s=d.a91(D.i.Y(t,1))
t=d.b
r=B.RX[t]
d.b=B.RT[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cj(i.a,i.d+u,t*q)}return 16},
b0Y(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bN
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
r=B.bcJ[l[j]][w]
q=B.QI[o.c.hY(r[0])]
for(;q>0;)q=B.QI[2*q+o.c.hY(r[q])]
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
A.a59.prototype={
fF(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eB(this.hY(128),w))>>>0
return x},
FC(d){var x=this.fF(d)
return this.fF(1)===1?-x:x},
hY(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a91(D.i.Y(v*d,8))
if(w.b<=126)w.b5p()
return x},
a91(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.n4(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eB(w,t)
return 1}else{s.b=d
return 0}},
b5p(){var x,w=this,v=w.b
v===$&&C.a()
x=B.RX[v]
w.b=B.RT[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bq9.prototype={
a6P(d,e,f){var x,w=A.cA(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.afn(w,e,f))this.Na(w,e)}},
a6O(d,e,f){var x,w=A.cA(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.afn(w,1,f))this.Na(w,1)}},
aBf(d,e,f){var x,w,v=A.cA(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a6P(v,e,f)}},
aBe(d,e,f){var x,w=A.cA(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a6O(w,e,f)}},
bpg(d,e,f,g,h){var x,w,v=A.cA(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Ce(v,e,1,16,f,g,h)}},
bh3(d,e,f,g,h){var x,w=A.cA(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Ce(w,1,e,16,f,g,h)}},
Cf(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cA(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.afo(h,e,a0,a1))if(this.ae1(h,e,a2))this.Na(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cuG()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qo()[255+s+i]
J.cj(h.a,h.d+x,m)
m=$.qo()[255+r+j]
J.cj(h.a,h.d+w,m)
m=$.qo()[255+q+k]
J.cj(h.a,h.d+v,m)
m=$.qo()[255+p-k]
J.cj(h.a,h.d,m)
m=$.qo()[255+o-j]
J.cj(h.a,h.d+e,m)
m=$.qo()[255+n-i]
J.cj(h.a,h.d+u,m)}h.d+=f}},
Ce(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cA(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.afo(k,e,h,i))if(this.ae1(k,e,j))this.Na(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cuH()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qo()[255+u+l]
J.cj(k.a,k.d+x,o)
o=$.qo()[255+t+m]
J.cj(k.a,k.d+w,o)
o=$.qo()[255+s-n]
J.cj(k.a,k.d,o)
o=$.qo()[255+r-l]
J.cj(k.a,k.d+e,o)}k.d+=f}},
Na(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cuG()[1020+x-t],r=$.cuH(),q=r[112+D.i.ke(D.i.Y(s+4,3),32)],p=r[112+D.i.ke(D.i.Y(s+3,3),32)]
d.m(0,w,$.qo()[255+v+p])
d.m(0,0,$.qo()[255+u-q])},
ae1(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aQ2()
return t[255+x-w]>f||t[255+u-v]>f},
afn(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aQ2()[255+w-v]+$.cuF()[255+x-u]<=f},
afo(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aQ2(),o=255+v
if(2*p[255+u-t]+$.cuF()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
u_(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.EB(e,l,0,0,t+n)
A.EB(e,l,1,0,s+o)
A.EB(e,l,2,0,s-o)
A.EB(e,l,3,0,t-n);++w
l+=32}},
boY(d,e,f,g){this.u_(e,f)
if(g)this.u_(A.cA(e,null,16),A.cA(f,null,4))},
L_(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.EB(e,0,w,x,v)},
ati(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.L_(d,e)
if(J.K(d.a,d.d+16)!==0)x.L_(A.cA(d,w,16),A.cA(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.L_(A.cA(d,w,32),A.cA(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.L_(A.cA(d,w,48),A.cA(e,w,132))}}
A.bqe.prototype={}
A.bqi.prototype={}
A.bqk.prototype={}
A.a58.prototype={}
A.bqj.prototype={}
A.bqa.prototype={}
A.LL.prototype={}
A.awo.prototype={}
A.awq.prototype={}
A.awp.prototype={}
A.awr.prototype={}
A.a5a.prototype={
IZ(){var x,w=this.b
if(w.iG(8)!==47)return!1
x=this.c
x.f=B.v_
x.a=w.iG(14)+1
x.b=w.iG(14)+1
x.d=w.iG(1)!==0
if(w.iG(3)!==0)return!1
return!0},
ni(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.IZ())return r
x=s.c
s.Gy(x.a,x.b,!0)
s.a8F()
w=x.a
s.d=A.is(r,r,B.aI,0,B.bT,x.b,r,0,4,r,B.aI,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.WO(w,v,u,u,s.gb21()))return r
x=x.w
if(x.length!==0){t=A.dd(new C.bT(x),!1,r,0)
x=s.d
x.toString
x.e=A.cww(t)}return s.d},
a8F(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dU(D.cu.gal(x),0,null)
w.cx=v
return!0},
b2Y(d){var x,w,v,u=this,t=u.b,s=t.iG(2),r=u.ay,q=D.i.ek(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.awn(B.a7U)
u.ax.push(x)
r=B.bj5[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iG(3)+2
x.e=t
x.d=u.Gy(A.EC(x.b,t),A.EC(x.c,x.e),!1)
break
case 3:w=t.iG(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.EC(x.b,v)
x.e=v
x.d=u.Gy(w,1,!1)
u.aPD(w,x)
break
case 2:break
default:throw C.t(A.cm("Invalid WebP transform type: "+s))}return!0},
Gy(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iG(1)!==0;){t=C.b([u,v],w)
if(!p.b2Y(t))throw C.t(A.cm("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iG(1)!==0){s=x.iG(4)
if(!(s>=1&&s<=11))throw C.t(A.cm("Invalid Color Cache"))}else s=0
if(!p.b2M(u,v,s,f))throw C.t(A.cm("Invalid Huffman Codes"))
if(s>0){x=D.i.ek(1,s)
p.r=x
p.w=new A.bqf(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.EC(u,r)
p.x=r===0?4294967295:D.i.ek(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.WO(q,u,v,v,null))throw C.t(A.cm("Failed to decode image data."))
p.e=0
return q},
WO(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fR(a1,a9),a3=D.i.ah(a1,a9),a4=a0.acu(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.GT(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zv()
r=a4.a
o=r[0].y0(u)
n=0
if(o<256){m=r[1].y0(u)
if(u.a>=32)u.zv()
l=A.cR1(r[2].y0(u),o,m,r[3].y0(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fT(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Nt(o-256)
g=r[4].y0(u)
if(u.a>=32)u.zv()
f=a0.agg(a9,a0.Nt(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.GT(a0.Q,a0.z,a0.y,a3,a2)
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
aXF(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aPJ(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a8O(p,x.a*q)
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
aNg(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fR(n,d),l=D.i.ah(n,d),k=o.acu(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.GT(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zv()
x=k.a
v=x[0].y0(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.Xg(m)
l=0}}else if(v<280){u=o.Nt(v-256)
t=x[4].y0(n)
if(n.a>=32)n.zv()
s=o.agg(d,o.Nt(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.Xg(m)}if(j<h&&(l&g)>>>0!==0){w=o.GT(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.Xg(m)
o.e=j
return!0},
Xg(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dd(t,!1,null,r*w)
u.ax[0].bbF(w,w+s,x,v)}u.f=d},
b22(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a8O(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jX(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a8O(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cu.dY(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bj7(q,p,x,w,x,o)}},
b2M(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iG(1)!==0){x=l.b.iG(3)+2
w=A.EC(d,x)
v=A.EC(e,x)
u=w*v
t=l.Gy(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.ka(k,y.f)
for(p=0;p<k;++p)q[p]=A.d18()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b8o[n]
if(n===0&&o)m+=D.i.ek(1,f)
if(!l.b2K(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b2K(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iG(1)!==0){x=y.t
w=C.b([0,0],x)
v=C.b([0,0],x)
u=C.b([0,0],x)
t=o.iG(1)+1
w[0]=o.iG(o.iG(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iG(8)
v[1]=1
u[1]=x}s=e.baU(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iG(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bbW[p]]=o.iG(3)
s=this.b2L(r,d,u)
if(s)s=e.alX(u,d)}return s},
b2L(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cGR()
if(!j.alX(d,19))return!1
x=this.b
if(x.iG(1)!==0){w=2+x.iG(2+2*x.iG(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zv()
r=j.y0(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aHU[p]
n=B.aNz[p]
m=x.iG(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Nt(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ek(2+(d&1),x)+this.b.iG(x)+1},
agg(d,e){var x,w
if(e>120)return e-120
else{x=B.b8L[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aPD(d,e){var x,w,v,u,t,s,r=D.i.ek(1,D.i.ij(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dU(D.cu.gal(p),0,null)
w=J.dU(D.cu.gal(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
GT(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
acu(d,e){var x=this,w=x.GT(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.amz.prototype={
bgi(d){return this.aPJ(d)}}
A.awm.prototype={
as0(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fT(x[0],v)+((x[1]&B.zm[v])>>>0)*(B.zm[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fT(x[1],v-32)}return w},
iG(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.as0()
x=B.zm[d]
w.a+=d
w.zv()
return(v&x)>>>0}else throw C.t(A.cm("Not enough data in input."))},
zv(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bqf.prototype={}
A.LM.prototype={
K(){return"VP8LImageTransformType."+this.b}}
A.awn.prototype={
bj7(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b9T(h,i,i+(e-d)*s)
break
case 0:t.bmJ(d,e,h,i)
if(e!==t.c){x=i-s
D.cu.dY(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bbG(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.EC(s,t.e)
u=i+w*s-v
D.cu.dY(h,u,u+v,f,i)
t.amA(d,e,f,u,h,i)}else t.amA(d,e,f,g,h,i)
break}},
bbF(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ij(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ek(1,r)-1
w=D.i.ek(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cj(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cj(g.a,g.d,r>>>8&255);++g.d}},
amA(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ij(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ek(1,p)-1
w=D.i.ek(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.ij(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
bbG(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ek(1,e)-1,a0=A.EC(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.pd()
o.$flags&2&&C.I(o)
o[0]=p
p=$.qq()
n=p[0]
o[0]=q
m=p[0]
l=$.aQ5()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cuJ()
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
bmJ(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bqg(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bqg(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ek(1,w)-1
u=A.EC(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bqg(f,g,f[g-n])
r=t+1
q=$.cLB[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cLB[o.d[r]>>>8&15]
r=p}w=g+x
A.bqg(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b9T(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.br3.prototype={
ge6(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
IY(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge6())return!1
x=B.bjW[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dY(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aNg(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.WO(s,t.a,t.b,w,u.gbgh())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aO3(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aO3(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a5j.prototype={
aIu(d,e){var x=this,w=d.cs()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.amA.prototype={}
A.alN.prototype={
a_X(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.is(w.a,0,128,255)
return!0},
alX(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a_X(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.VV(w,0,0)}u=new Int32Array(e)
if(!s.aWR(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.VV(v,u[v],t))return!1}return s.f===s.e},
baU(d,e,f,g,h){var x,w,v,u=this
if(!u.a_X(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.VV(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
y0(d){var x,w,v=this,u=d.as0(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.afq(x))
d.a=t
return v.d[x<<1>>>0]},
VV(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.ahh(e,f)
for(w=D.i.eB(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eB(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.ahh(D.i.n4(e,f-7),7)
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
o+=t[s]+(D.i.n4(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.aZD(o))l.aZE(o,0)
else if(l.afq(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
ahh(d,e){return D.i.fT((B.U3[d&15]<<4|B.U3[D.i.Y(d,4)])>>>0,8-e)},
aZE(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
afq(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aZD(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aWR(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.ZB.prototype={
h(d,e){return this.a[e]}}
A.SU.prototype={
K(){return"WebPFormat."+this.b}}
A.awJ.prototype={
gbW(d){return this.a},
gbw(d){return this.b}}
A.amB.prototype={}
A.awI.prototype={
Ey(d){var x=A.dd(d,!1,null,0)
this.b=x
if(!this.acq(x))return!1
return!0},
kh(d){var x,w=this,v=null,u=A.dd(d,!1,v,0)
w.b=u
if(!w.acq(u))return v
u=new A.amB(B.oa,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.akV(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cz3(x,u).IZ())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cz1(x,u).IZ())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cm("Unknown format for WebP"))}},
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
return t.aaR(s.yW(x,w),d)}w=x.f
if(w===B.v_){u=s.yW(x.ch,x.ay)
s=t.a
s.toString
return A.cz3(u,s).ni(0)}else if(w===B.CW){u=s.yW(x.ch,x.ay)
s=t.a
s.toString
return A.cz1(u,s).ni(0)}return null},
lt(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.kh(e)==null)return o
x=p.a.e
if(!x)return p.jw(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jw(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.go5()
q=t.a
q=q==null?o:q.gdw()
if(q==null)q=B.aI
v=A.is(o,o,q,t.y,B.bT,x,o,0,r,o,B.aI,s,!1)
w=v}else{w=A.CS(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mH(0,o)}}A.cAL(w,t,B.vP,o,o,f.a,f.b,o,o,o,o)
v.mD(w)}return v},
aaR(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.amB(B.oa,t)
if(!this.akV(d,s))return u
if(s.f===B.oa)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.aaR(d.yW(t,x),e)}else{v=d.yW(s.ch,s.ay)
t=s.f
if(t===B.v_)return A.cz3(v,s).ni(0)
else if(t===B.CW)return A.cz1(v,s).ni(0)}return u},
acq(d){if(d.iI(4)!=="RIFF")return!1
d.ac()
if(d.iI(4)!=="WEBP")return!1
return!0},
akV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iI(4)
u=d.ac()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aRE(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.CW
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.v_
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ap(s)
o=p.gA(s)
p=p.gA(s)
s=new A.mL(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c1S
n=d.ac()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Gz(s)
d.au()
break
case"ANMF":if(!this.aQB(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iy(u)
d.d=d.d+(m.c-m.d)
m.h6()
break
case"EXIF":e.toString
e.w=d.iI(u)
break
case"XMP ":e.toString
d.iI(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.oa},
aRE(d,e){var x,w,v,u,t=d.cs()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.qj()!==0)return!1
v=d.qj()
u=d.qj()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aQB(d,e,f){var x,w=d.qj(),v=d.qj()
d.qj()
d.qj()
x=new A.amA(w*2,v*2,d.qj())
x.aIu(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b3V.prototype={
K(){return"IccProfileCompression."+this.b}}
A.ZR.prototype={
bbP(){var x,w=this
if(w.b===B.xW)return w.c
x=B.wd.aoq(w.c,null)
w.c=x
w.b=B.xW
return x}}
A.akX.prototype={
K(){return"FrameType."+this.b}}
A.nt.prototype={
gj7(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aHZ(d,e,f,g){var x,w,v,u=this,t=d.gdw(),s=d.go5(),r=d.a
u.aaC(g,e,t,s,r==null?null:r.geI())
t=d.b
if(t!=null)u.b=C.jM(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jM(t,s,s)}u.gj7().push(u)
if(!f){x=d.gj7().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mD(A.Ps((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aHX(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jM(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jM(s,x,x)}t.gj7().push(t)
if(!e&&d.gj7().length>1){w=d.gj7().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mD(A.CS((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aHY(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj7().push(i)
if(a6>4)throw C.t(A.cm("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wj
else if(a6===4)a7=E.wi
else{x=a6===1?E.EO:E.EN
a7=x}if(a6===1)a7=E.EO
else if(a6===2)a7=E.EN
else if(a6===3){if(a7!==E.wj&&a7!==E.EM)a7=E.wj}else if(a6===4)if(a7!==E.EJ&&a7!==E.wi&&a7!==E.EK&&a7!==E.EL)a7=E.wi
i.aeb(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.il(x.gal(x))
v=J.dU(e,f,null)
if(h===B.eP)b0=D.k.hr(b2*a6/8)
else if(h===B.fe){x=D.k.hr(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.ff)x=D.k.hr(x/2)
else{u=E.bE7.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpa()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hn(w,r,o,C.aw4(v,q,q+s))}if(a6===3&&a7===E.EM)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
n.saA(0,n.gaM(n))
n.saM(0,m)}else{x=a6===4
if(x&&a7===E.EK)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaL()
k=n.gaM(n)
n.saA(0,n.gaK(n))
n.saL(k)
n.saM(0,l)
n.saK(0,m)}else if(x&&a7===E.EL)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaL()
k=n.gaM(n)
n.saA(0,n.gaK(n))
n.saL(m)
n.saM(0,l)
n.saK(0,k)}else if(x&&a7===E.EJ)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaA(n)
l=n.gaL()
k=n.gaM(n)
j=n.gaK(n)
n.saA(0,k)
n.saL(l)
n.saM(0,m)
n.saK(0,j)}}},
mD(d){var x=this
if(d==null)d=A.CS(x,!0,!0)
d.z=x.gj7().length
if(D.h.gaG(x.gj7())!==d)x.gj7().push(d)
return d},
D3(){return this.mD(null)},
aeb(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.YA(f)
x=!1
if(j==null)if(l)x=w.gdw()===B.eP||w.gdw()===B.fe||w.gdw()===B.ff||w.gdw()===B.aI||w.gdw()===B.cS
w.aaC(d,e,g,i,x?w.aMM(g,k,i):j)},
aaC(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hr(d*g/8)
w=new A.Px($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hr(d/8)
w=new A.Px($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hr(d*(g<<1>>>0)/8)
w=new A.Pz($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hr(d/4)
w=new A.Pz($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hr(d*1.5):D.k.hr(d/2)
w=new A.PB($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hr(d/2)
w=new A.PB($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cH8(d,e,g)
else v.a=new A.PC(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Py(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Py(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d1J(d,e,g)
break
case 6:v.a=new A.a__(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.ZY(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.ZZ(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d1H(d,e,g)
break
case 10:v.a=A.d1I(d,e,g)
break
case 11:v.a=new A.ZX(new Float64Array(d*e*4*g),d,e,g)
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
gtt(){var x=this.e
return x==null?this.e=new A.OU(C.O(y.N,y.P)):x},
aA6(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
ga9(d){var x=this.a
return x.ga9(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h6(){var x=this.a
x=x==null?null:J.il(x.gal(x))
return x==null?J.il(this.gal(0)):x},
go5(){var x=this.a
x=x==null?null:x.geI()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goW(){var x=this.a
return(x==null?null:x.geI())!=null},
glX(){var x=this.a
x=x==null?null:x.glX()
return x==null?0:x},
aqi(d,e){return d>=0&&e>=0&&d<this.gbW(0)&&e<this.gbw(0)},
n0(d,e,f,g){var x=this.a
x=x==null?null:x.n0(d,e,f,g)
if(x==null)x=new A.yQ(new Uint8Array(0))
return x},
dX(d,e,f){var x=this.a
x=x==null?null:x.dX(d,e,f)
return x==null?new A.fd():x},
n2(d,e){return this.dX(d,e,null)},
jV(d,e){if(d<0||d>=this.gbW(0)||e<0||e>=this.gbw(0))return new A.fd()
return this.dX(d,e,null)},
az0(d,e,f){switch(f.a){case 0:return this.jV(D.k.F(d),D.k.F(e))
case 1:case 3:return this.az1(d,e)
case 2:return this.az_(d,e)}},
az1(d,e){var x,w,v,u,t,s,r=this,q=D.k.F(d),p=q-(d>=0?0:1),o=p+1
q=D.k.F(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b4J(d-p,e-x)
v=r.jV(p,x)
u=w>=r.gbw(0)?v:r.jV(p,w)
t=o>=r.gbW(0)?v:r.jV(o,x)
s=o>=r.gbW(0)||w>=r.gbw(0)?v:r.jV(o,w)
return r.n0(q.$4(v.gaA(v),t.gaA(t),u.gaA(u),s.gaA(s)),q.$4(v.gaL(),t.gaL(),u.gaL(),s.gaL()),q.$4(v.gaM(v),t.gaM(t),u.gaM(u),s.gaM(s)),q.$4(v.gaK(v),t.gaK(t),u.gaK(u),s.gaK(s)))},
az_(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.F(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.F(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b4I()
r=c4.jV(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jV(c7,w)
n=q?r:c4.jV(c6,w)
m=w<0
l=m||c8>=c4.gbW(0)?r:c4.jV(c8,w)
k=c9>=c4.gbW(0)||m?r:c4.jV(c9,w)
j=c5.$5(t,o.gaA(o),n.gaA(n),l.gaA(l),k.gaA(k))
i=c5.$5(t,o.gaL(),n.gaL(),l.gaL(),k.gaL())
h=c5.$5(t,o.gaM(o),n.gaM(n),l.gaM(l),k.gaM(k))
g=c5.$5(t,o.gaK(o),n.gaK(n),l.gaK(l),k.gaK(k))
f=q?r:c4.jV(c7,x)
e=c8>=c4.gbW(0)?r:c4.jV(c8,x)
d=c9>=c4.gbW(0)?r:c4.jV(c9,x)
a0=c5.$5(t,f.gaA(f),r.gaA(r),e.gaA(e),d.gaA(d))
a1=c5.$5(t,f.gaL(),r.gaL(),e.gaL(),d.gaL())
a2=c5.$5(t,f.gaM(f),r.gaM(r),e.gaM(e),d.gaM(d))
a3=c5.$5(t,f.gaK(f),r.gaK(r),e.gaK(e),d.gaK(d))
a4=!p||v>=c4.gbw(0)?r:c4.jV(c7,v)
a5=v>=c4.gbw(0)?r:c4.jV(c6,v)
a6=c8>=c4.gbW(0)||v>=c4.gbw(0)?r:c4.jV(c8,v)
a7=c9>=c4.gbW(0)||v>=c4.gbw(0)?r:c4.jV(c9,v)
a8=c5.$5(t,a4.gaA(a4),a5.gaA(a5),a6.gaA(a6),a7.gaA(a7))
a9=c5.$5(t,a4.gaL(),a5.gaL(),a6.gaL(),a7.gaL())
b0=c5.$5(t,a4.gaM(a4),a5.gaM(a5),a6.gaM(a6),a7.gaM(a7))
b1=c5.$5(t,a4.gaK(a4),a5.gaK(a5),a6.gaK(a6),a7.gaK(a7))
b2=!p||u>=c4.gbw(0)?r:c4.jV(c7,u)
b3=u>=c4.gbw(0)?r:c4.jV(c6,u)
b4=c8>=c4.gbW(0)||u>=c4.gbw(0)?r:c4.jV(c8,u)
b5=c9>=c4.gbW(0)||u>=c4.gbw(0)?r:c4.jV(c9,u)
b6=c5.$5(t,b2.gaA(b2),b3.gaA(b3),b4.gaA(b4),b5.gaA(b5))
b7=c5.$5(t,b2.gaL(),b3.gaL(),b4.gaL(),b5.gaL())
b8=c5.$5(t,b2.gaM(b2),b3.gaM(b3),b4.gaM(b4),b5.gaM(b5))
b9=c5.$5(t,b2.gaK(b2),b3.gaK(b3),b4.gaK(b4),b5.gaK(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n0(D.k.F(c0),D.k.F(c1),D.k.F(c2),D.k.F(c3))},
uc(d,e,f){var x
if(y.C.b(f))if(f.geN(f).geI()!=null)if(this.goW()){x=this.a
if(x!=null)x.eY(d,e,f.ge5(f),0,0)
return}x=this.a
if(x!=null)x.jX(d,e,f.gaA(f),f.gaL(),f.gaM(f),f.gaK(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mH(d,e){var x=this.a
return x==null?null:x.mH(0,e)},
aw(d){return this.mH(0,null)},
a15(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdw()
if(a6==null)a6=a2.go5()
x=B.a0k.h(0,a4)
w=!1
if(a4===a2.gdw())if(a6===a2.go5()){v=a2.a
w=(v==null?a3:v.geI())==null}if(w)return A.CS(a2,!1,!1)
for(w=a2.gj7(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a2)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.YA(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.ZR(l,k,new Uint8Array(m.subarray(0,C.vD(0,a3,m.length))))}l=q.w
k=q.r
j=A.is(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aI,n,!1)
p=q.d
j.d=p!=null?C.jM(p,u,u):a3
if(s!=null)s.mD(j)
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
if(f==null)f=new A.fd()
for(p=j.a,p=p.ga9(p),e=a3,d=0;p.v();){a0=p.gP(p)
a1=A.cR1(D.k.eE(f.ghS()*255),D.k.eE(f.ghG()*255),D.k.eE(f.ghP()*255),0)
if(g.aE(0,a1)){o=g.h(0,a1)
o.toString
a0.se5(0,o)}else{g.m(0,a1,d)
a0.se5(0,d)
e=A.ql(f,x,h,a6,e)
i.of(d,e.gaA(e),e.gaL(),e.gaM(e));++d}f.v()}}else{f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fd()
for(p=j.a,p=p.ga9(p);p.v();){A.ql(f,x,a3,a3,p.gP(p))
f.v()}}if(a5)break}s.toString
return s},
mJ(d){return this.a15(d,!1,null)},
a13(d){return this.a15(null,!1,d)},
ba5(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.di(d,d.r,d.e,C.F(d).i("di<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aMM(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cS?w:256
return new A.uI(new Uint8Array(x*f),x,f)
case 4:x=d===B.cS?w:256
return new A.aqE(new Uint16Array(x*f),x,f)
case 5:x=d===B.cS?w:256
return new A.a15(new Uint32Array(x*f),x,f)
case 6:x=d===B.cS?w:256
return new A.aqC(new Int8Array(x*f),x,f)
case 7:x=d===B.cS?w:256
return new A.aqA(new Int16Array(x*f),x,f)
case 8:x=d===B.cS?w:256
return new A.aqB(new Int32Array(x*f),x,f)
case 9:x=d===B.cS?w:256
return new A.aqx(new Uint16Array(x*f),x,f)
case 10:x=d===B.cS?w:256
return new A.aqy(new Float32Array(x*f),x,f)
case 11:x=d===B.cS?w:256
return new A.aqz(new Float64Array(x*f),x,f)}}}
A.mH.prototype={
geI(){return null}}
A.Pv.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cC(w))
return new A.Pv(w,x.a,x.b,x.c)},
gdw(){return B.hf},
gal(d){return D.dx.gal(this.d)},
glX(){return 16},
gpa(){return this.a*this.c*2},
ga9(d){return A.cxN(this)},
oc(d,e,f,g,h){return A.uN(A.cxN(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gq8(){return!0},
n0(d,e,f,g){var x=new Uint16Array(4),w=new A.NW(x)
x[0]=A.hq(d)
x[1]=A.hq(e)
x[2]=A.hq(f)
x[3]=A.hq(g)
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JP)||f.d!==this)f=A.cxN(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=A.hq(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eY(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hq(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hq(g)
if(x>2)v[w+2]=A.hq(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hq(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hq(g)
if(x>2){v[w+2]=A.hq(h)
if(x>3)v[w+3]=A.hq(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mH(d,e){}}
A.Pw.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cC(w))
return new A.Pw(w,x.a,x.b,x.c)},
gdw(){return B.hV},
gal(d){return D.hn.gal(this.d)},
glX(){return 32},
ga9(d){return A.cxO(this)},
oc(d,e,f,g,h){return A.uN(A.cxO(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gpa(){return this.a*this.c*4},
gq8(){return!0},
n0(d,e,f,g){var x=new Float32Array(4),w=new A.NX(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JQ)||f.d!==this)f=A.cxO(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d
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
mH(d,e){}}
A.ZX.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cC(w))
return new A.ZX(w,x.a,x.b,x.c)},
gdw(){return B.iZ},
gal(d){return D.ho.gal(this.d)},
gA(d){return this.d.byteLength},
glX(){return 64},
ga9(d){return A.cxP(this)},
oc(d,e,f,g,h){return A.uN(A.cxP(this),e,f,g,h)},
gcf(){return 1},
gpa(){return this.a*this.c*8},
gq8(){return!0},
n0(d,e,f,g){var x=new Float64Array(4),w=new A.NY(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JR)||f.d!==this)f=A.cxP(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d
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
mH(d,e){}}
A.ZY.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cC(w))
return new A.ZY(w,x.a,x.b,x.c)},
gdw(){return B.j0},
gal(d){return D.jv.gal(this.d)},
ga9(d){return A.cxQ(this)},
oc(d,e,f,g,h){return A.uN(A.cxQ(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 32767},
gq8(){return!0},
glX(){return 16},
gpa(){return this.a*this.c*2},
n0(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int16Array(4),s=new A.NZ(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JS)||f.d!==this)f=A.cxQ(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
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
mH(d,e){}}
A.ZZ.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cC(w))
return new A.ZZ(w,x.a,x.b,x.c)},
gdw(){return B.j1},
gal(d){return D.df.gal(this.d)},
glX(){return 32},
gpa(){return this.a*this.c*4},
ga9(d){return A.cxR(this)},
oc(d,e,f,g,h){return A.uN(A.cxR(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 2147483647},
gq8(){return!0},
n0(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int32Array(4),s=new A.O_(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JT)||f.d!==this)f=A.cxR(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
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
mH(d,e){}}
A.a__.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cC(w))
return new A.a__(w,x.a,x.b,x.c)},
gdw(){return B.j_},
gal(d){return D.jw.gal(this.d)},
gpa(){return this.a*this.c},
ga9(d){return A.cxS(this)},
oc(d,e,f,g,h){return A.uN(A.cxS(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 127},
gq8(){return!0},
glX(){return 8},
n0(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int8Array(4),s=new A.O0(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JU)||f.d!==this)f=A.cxS(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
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
mH(d,e){}}
A.Px.prototype={
bpN(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.ck()
this.d=x},
pL(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cC(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Px(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.eP},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gq8(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glX(){return 1},
ga9(d){return A.a1v(this)},
oc(d,e,f,g,h){return A.uN(A.a1v(this),e,f,g,h)},
n0(d,e,f,g){var x=new A.O2(4,0)
x.hI(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JV)||f.f!==this)f=A.a1v(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1v(w):x).fY(0,d,e)
w.r.k0(0,f)},
eY(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1v(w):x).fY(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1v(w):x).fY(0,d,e)
w.r.hI(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mH(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.Py.prototype={
pL(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cC(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Py(v,x,w.a,w.b,w.c)},
gdw(){return B.cS},
gal(d){return D.dx.gal(this.d)},
glX(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
gpa(){return this.a*this.c*2},
ga9(d){return A.cxT(this)},
oc(d,e,f,g,h){return A.uN(A.cxT(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gq8(){return!0},
n0(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint16Array(4),s=new A.O3(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JW)||f.d!==this)f=A.cxT(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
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
mH(d,e){},
geI(){return this.e}}
A.Pz.prototype={
bpO(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.ck()
this.d=x},
pL(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cC(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Pz(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fe},
glX(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a1w(this)},
oc(d,e,f,g,h){return A.uN(A.a1w(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gq8(){return!1},
n0(d,e,f,g){var x=new A.O4(4,0)
x.hI(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JX)||f.f!==this)f=A.a1w(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1w(w):x).fY(0,d,e)
w.r.k5(0,f)},
eY(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1w(w):x).fY(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1w(w):x).fY(0,d,e)
w.r.hI(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mH(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.PA.prototype={
pL(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cC(w))
return new A.PA(w,x.a,x.b,x.c)},
gdw(){return B.hW},
gal(d){return D.cu.gal(this.d)},
gpa(){return this.a*this.c*4},
glX(){return 32},
gcf(){return 4294967295},
ga9(d){return A.cxU(this)},
oc(d,e,f,g,h){return A.uN(A.cxU(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gq8(){return!0},
n0(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint32Array(4),s=new A.O5(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JY)||f.d!==this)f=A.cxU(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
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
mH(d,e){}}
A.PB.prototype={
bpP(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.ck()
this.d=x},
pL(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cC(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.PB(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.ff},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a1x(this)},
oc(d,e,f,g,h){return A.uN(A.a1x(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gq8(){return!1},
glX(){return 4},
n0(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new A.O6(4,new Uint8Array(2))
t.hI(x,w,v,u)
x=t
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JZ)||f.e!==this)f=A.a1x(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1x(w):x).fY(0,d,e)
w.r.k6(0,f)},
eY(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1x(w):x).fY(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1x(w):x).fY(0,d,e)
w.r.hI(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mH(d,e){},
gpa(){return this.e},
geI(){return this.f}}
A.PC.prototype={
pL(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cC(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.PC(v,x,w.a,w.b,w.c)},
gdw(){return B.aI},
gal(d){return D.T.gal(this.d)},
gpa(){return this.a*this.c},
glX(){return 8},
ga9(d){return A.beo(this)},
oc(d,e,f,g,h){return A.uN(A.beo(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gq8(){return!1},
n0(d,e,f,g){var x=A.cYG(D.k.F(D.k.av(d,0,255)),D.k.F(D.k.av(e,0,255)),D.k.F(D.k.av(f,0,255)),D.k.F(D.k.av(g,0,255)))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.K_)||f.d!==this)f=A.beo(this)
f.fY(0,d,e)
return f},
n2(d,e){return this.dX(d,e,null)},
lL(d,e,f){var x=this.c,w=this.d,v=D.k.F(f)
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
mH(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.ql(e,l,B.aI,l,l),j=m.c
if(j===1){x=k==null?0:D.i.av(C.cd(k.gaA(k)),0,255)
j=m.d
D.T.is(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.av(C.cd(k.gaA(k)),0,255)
w=j?0:D.i.av(C.cd(k.gaL()),0,255)
v=J.cDu(D.T.gal(m.d),0,null)
D.dx.is(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.av(C.cd(k.gaA(k)),0,255)
w=j?0:D.i.av(C.cd(k.gaL()),0,255)
u=j?0:D.i.av(C.cd(k.gaM(k)),0,255)
t=j?0:D.i.av(C.cd(k.gaK(k)),0,255)
s=J.pe(D.T.gal(m.d),0,null)
D.cu.is(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.av(C.cd(k.gaA(k)),0,255)
w=j?0:D.i.av(C.cd(k.gaL()),0,255)
u=j?0:D.i.av(C.cd(k.gaM(k)),0,255)
for(r=A.beo(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.F(D.i.av(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saL(w)
r.saM(0,u)}}},
geI(){return this.e}}
A.amC.prototype={
K(){return"Interpolation."+this.b}}
A.bdh.prototype={}
A.aqx.prototype={
ea(d){return new A.aqx(new Uint16Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.hf},
gcf(){return 1},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hq(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hq(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hq(f)
if(v>2)x[d+2]=A.hq(g)}},
ob(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
mq(d){var x=this.c[d*this.b],w=$.iq
return(w!=null?w:A.j8())[x]},
mo(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.iq
return(x!=null?x:A.j8())[w]},
mn(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.iq
return(x!=null?x:A.j8())[w]},
ny(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.iq
return(x!=null?x:A.j8())[w]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqy.prototype={
ea(d){return new A.aqy(new Float32Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.hn.gal(this.c)},
gdw(){return B.hV},
gcf(){return 1},
ew(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
of(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqz.prototype={
ea(d){return new A.aqz(new Float64Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.ho.gal(this.c)},
gdw(){return B.iZ},
gcf(){return 1},
ew(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
of(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqA.prototype={
ea(d){return new A.aqA(new Int16Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.jv.gal(this.c)},
gdw(){return B.j0},
gcf(){return 32767},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqB.prototype={
ea(d){return new A.aqB(new Int32Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.df.gal(this.c)},
gdw(){return B.j1},
gcf(){return 2147483647},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqC.prototype={
ea(d){return new A.aqC(new Int8Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.jw.gal(this.c)},
gdw(){return B.j_},
gcf(){return 127},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqE.prototype={
ea(d){return new A.aqE(new Uint16Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdw(){return B.cS},
gcf(){return 65535},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.a15.prototype={
ea(d){return new A.a15(new Uint32Array(C.cC(this.c)),this.a,this.b)},
gal(d){return D.cu.gal(this.c)},
gdw(){return B.hW},
gcf(){return 4294967295},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
ob(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mq(d){return this.c[d*this.b]},
mo(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mn(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
ny(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.uI.prototype={
ea(d){return A.cIO(this)},
gal(d){return D.T.gal(this.c)},
gdw(){return B.aI},
gcf(){return 255},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
of(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
LW(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.F(f)
if(v>2){x[d+2]=D.i.F(g)
if(v>3)x[d+3]=D.i.F(h)}}},
ob(d,e,f){var x=this.b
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
ny(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.JP.prototype={
ea(d){var x=this
return new A.JP(x.a,x.b,x.c,x.d)},
gdw(){return B.hf},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 1},
gib(d){return this.a},
giw(d){return this.b},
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
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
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
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hq(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hq(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
return w},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hq(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.iq
w=(x!=null?x:A.j8())[w]}else w=0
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
gi_(){return this.gaK(0)/1},
si_(d){this.saK(0,d)},
gja(){return A.k0(this)},
hH(d,e){var x=this
if(x.d.c>0){x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))}},
jY(d,e,f){var x,w,v=this,u=v.d,t=u.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JP){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JQ.prototype={
ea(d){var x=this
return new A.JQ(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 1},
gdw(){return B.hV},
gib(d){return this.a},
giw(d){return this.b},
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
gi_(){return this.gaK(0)/1},
si_(d){this.saK(0,d)},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x=this.d,w=x.d,v=this.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JQ){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JR.prototype={
ea(d){var x=this
return new A.JR(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 1},
gdw(){return B.iZ},
gib(d){return this.a},
giw(d){return this.b},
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
gi_(){return this.gaK(0)/1},
si_(d){this.saK(0,d)},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x=this.d,w=x.d,v=this.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JR){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JS.prototype={
ea(d){var x=this
return new A.JS(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 32767},
gdw(){return B.j0},
gib(d){return this.a},
giw(d){return this.b},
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
gi_(){return this.gaK(0)/32767},
si_(d){this.saK(0,d*32767)},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JS){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JT.prototype={
ea(d){var x=this
return new A.JT(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 2147483647},
gdw(){return B.j1},
gib(d){return this.a},
giw(d){return this.b},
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
gi_(){return this.gaK(0)/2147483647},
si_(d){this.saK(0,d*2147483647)},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JT){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JU.prototype={
ea(d){var x=this
return new A.JU(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 127},
gdw(){return B.j_},
gib(d){return this.a},
giw(d){return this.b},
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
gi_(){return this.gaK(0)/127},
si_(d){this.saK(0,d*127)},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JU){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.ben.prototype={
v(){var x=this,w=x.a
if(w.gib(w)+1>x.d){w.fY(0,x.b,w.giw(w)+1)
return w.giw(w)<=x.e}return w.v()},
gP(d){return this.a}}
A.JV.prototype={
ea(d){var x=this
return new A.JV(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.f.f},
gcf(){return this.f.gcf()},
gdw(){return B.eP},
gib(d){return this.a},
giw(d){return this.b},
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
Z4(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fT(x[w],v)&1},
oq(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Z4(0,d):0
else x=w.ob(0,this.Z4(0,0),d)
return x},
k0(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.av(D.k.F(e),0,1)
s=B.bag[w]
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oq(e)},
m(d,e,f){return this.k0(e,f)},
ge5(d){return this.Z4(0,0)},
se5(d,e){this.k0(0,e)},
gaA(d){return this.oq(0)},
saA(d,e){this.k0(0,e)},
gaL(){return this.oq(1)},
saL(d){this.k0(1,d)},
gaM(d){return this.oq(2)},
saM(d,e){this.k0(2,e)},
gaK(d){return this.oq(3)},
saK(d,e){this.k0(3,e)},
ghS(){return this.oq(0)/this.f.gcf()},
shS(d){this.k0(0,d*this.f.gcf())},
ghG(){return this.oq(1)/this.f.gcf()},
shG(d){this.k0(1,d*this.f.gcf())},
ghP(){return this.oq(2)/this.f.gcf()},
shP(d){this.k0(2,d*this.f.gcf())},
gi_(){return this.oq(3)/this.f.gcf()},
si_(d){this.k0(3,d*this.f.gcf())},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.k0(0,e.gaA(e))
x.k0(1,e.gaL())
x.k0(2,e.gaM(e))
x.k0(3,e.gaK(e))},
jY(d,e,f){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2)x.k0(2,f)}}},
hI(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2){x.k0(2,f)
if(w>3)x.k0(3,g)}}}},
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JV){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.f}}
A.JW.prototype={
ea(d){var x=this
return new A.JW(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.d.e},
gcf(){return this.d.gcf()},
gdw(){return B.cS},
gib(d){return this.a},
giw(d){return this.b},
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
if(w!=null)x=w.ob(0,x.d[this.c],e)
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
else x=w.mq(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mo(x.d[this.c])
return x},
saL(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.F(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaM(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mn(x.d[this.c])
return x},
saM(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaK(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.ny(x.d[this.c])
return x},
saK(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.F(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghS(){return this.gaA(0)/this.d.gcf()},
shS(d){this.saA(0,d*this.d.gcf())},
ghG(){return this.gaL()/this.d.gcf()},
shG(d){this.saL(d*this.d.gcf())},
ghP(){return this.gaM(0)/this.d.gcf()},
shP(d){this.saM(0,d*this.d.gcf())},
gi_(){return this.gaK(0)/this.d.gcf()},
si_(d){this.saK(0,d*this.d.gcf())},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JW){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JX.prototype={
ea(d){var x=this
return new A.JX(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.f.f},
gcf(){return this.f.gcf()},
gdw(){return B.fe},
galT(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gib(d){return this.a},
giw(d){return this.b},
fY(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.galT()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.galT()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Z5(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fT(x[w],v)&3},
or(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Z5(0,d):0
else x=w.ob(0,this.Z5(0,0),d)
return x},
k5(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.av(D.k.F(e),0,3)
s=B.aFn[D.i.Y(w,1)]
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.or(e)},
m(d,e,f){return this.k5(e,f)},
ge5(d){return this.Z5(0,0)},
se5(d,e){this.k5(0,e)},
gaA(d){return this.or(0)},
saA(d,e){this.k5(0,e)},
gaL(){return this.or(1)},
saL(d){this.k5(1,d)},
gaM(d){return this.or(2)},
saM(d,e){this.k5(2,e)},
gaK(d){return this.or(3)},
saK(d,e){this.k5(3,e)},
ghS(){return this.or(0)/this.f.gcf()},
shS(d){this.k5(0,d*this.f.gcf())},
ghG(){return this.or(1)/this.f.gcf()},
shG(d){this.k5(1,d*this.f.gcf())},
ghP(){return this.or(2)/this.f.gcf()},
shP(d){this.k5(2,d*this.f.gcf())},
gi_(){return this.or(3)/this.f.gcf()},
si_(d){this.k5(3,d*this.f.gcf())},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.k5(0,e.gaA(e))
x.k5(1,e.gaL())
x.k5(2,e.gaM(e))
x.k5(3,e.gaK(e))},
jY(d,e,f){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2)x.k5(2,f)}}},
hI(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2){x.k5(2,f)
if(w>3)x.k5(3,g)}}}},
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JX){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.f}}
A.JY.prototype={
ea(d){var x=this
return new A.JY(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geI(){return null},
gcf(){return 4294967295},
gdw(){return B.hW},
gib(d){return this.a},
giw(d){return this.b},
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
gi_(){return this.gaK(0)/4294967295},
si_(d){this.saK(0,d*4294967295)},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JY){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.JZ.prototype={
ea(d){var x=this
return new A.JZ(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.e.f},
gcf(){return this.e.gcf()},
gdw(){return B.ff},
gib(d){return this.a},
giw(d){return this.b},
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
Z6(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fT(x[w],v)&15},
os(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Z6(0,d):0
else x=w.ob(0,this.Z6(0,0),d)
return x},
k6(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.av(D.k.F(e),0,15)
s=w===4?15:240
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.os(e)},
m(d,e,f){return this.k6(e,f)},
ge5(d){return this.Z6(0,0)},
se5(d,e){this.k6(0,e)},
gaA(d){return this.os(0)},
saA(d,e){this.k6(0,e)},
gaL(){return this.os(1)},
saL(d){this.k6(1,d)},
gaM(d){return this.os(2)},
saM(d,e){this.k6(2,e)},
gaK(d){return this.os(3)},
saK(d,e){this.k6(3,e)},
ghS(){return this.os(0)/this.e.gcf()},
shS(d){this.k6(0,d*this.e.gcf())},
ghG(){return this.os(1)/this.e.gcf()},
shG(d){this.k6(1,d*this.e.gcf())},
ghP(){return this.os(2)/this.e.gcf()},
shP(d){this.k6(2,d*this.e.gcf())},
gi_(){return this.os(3)/this.e.gcf()},
si_(d){this.k6(3,d*this.e.gcf())},
gja(){return A.k0(this)},
hH(d,e){var x=this
x.k6(0,e.gaA(e))
x.k6(1,e.gaL())
x.k6(2,e.gaM(e))
x.k6(3,e.gaK(e))},
jY(d,e,f){var x=this,w=x.e.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2)x.k6(2,f)}}},
hI(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2){x.k6(2,f)
if(w>3)x.k6(3,g)}}}},
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JZ){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.e}}
A.K_.prototype={
ea(d){var x=this
return new A.K_(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geI(){return this.d.e},
gcf(){return this.d.gcf()},
gdw(){return B.aI},
gib(d){return this.a},
giw(d){return this.b},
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
if(w!=null)x=w.ob(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.F(D.k.av(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge5(d){return this.d.d[this.c]},
se5(d,e){var x=this.d.d,w=this.c,v=D.k.F(D.k.av(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mq(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.F(D.k.av(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaL(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mo(w.d[x.c])
return w},
saL(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.av(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.F(D.k.av(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaM(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.mn(w.d[x.c])
return w},
saM(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.F(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaK(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.ny(w.d[x.c])
return w},
saK(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.F(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.F(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghS(){return this.gaA(0)/this.d.gcf()},
shS(d){this.saA(0,d*this.d.gcf())},
ghG(){return this.gaL()/this.d.gcf()},
shG(d){this.saL(d*this.d.gcf())},
ghP(){return this.gaM(0)/this.d.gcf()},
shP(d){this.saM(0,d*this.d.gcf())},
gi_(){return this.gaK(0)/this.d.gcf()},
si_(d){this.saK(0,d*this.d.gcf())},
gja(){return this.d.c===2?this.gaA(0):A.k0(this)},
hH(d,e){var x=this
if(x.d.e!=null)x.se5(0,e.ge5(e))
else{x.saA(0,e.gaA(e))
x.saL(e.gaL())
x.saM(0,e.gaM(e))
x.saK(0,e.gaK(e))}},
jY(d,e,f){var x,w,v=this.d,u=v.c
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
ga9(d){return new A.iC(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K_){x=C.a0(u,C.F(u).i("B.E"))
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
mJ(d){return A.ql(this,null,d,null,null)},
$iej:1,
$iee:1,
geN(d){return this.d}}
A.fd.prototype={
ea(d){return new A.fd()},
geN(d){return $.cSR()},
gib(d){return 0},
giw(d){return 0},
gA(d){return 0},
gcf(){return 0},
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
gi_(){return 0},
si_(d){},
gja(){return 0},
hH(d,e){},
jY(d,e,f){},
hI(d,e,f,g){},
fY(d,e,f){},
gP(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fd},
gu(d){return 0},
ga9(d){return new A.iC(this)},
mJ(d){return this},
$iej:1,
$iee:1}
A.b0A.prototype={
K(){return"FlipDirection."+this.b}}
A.a_0.prototype={
j(d){return"ImageException: "+this.a},
$icT:1}
A.mL.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cj(this.a,this.d+e,f)
return f},
qc(d,e,f,g){var x=this.a,w=J.ea(x),v=this.d+d
if(f instanceof A.mL)w.dY(x,v,v+e,f.a,f.d+g)
else w.dY(x,v,v+e,y.L.a(f),g)},
xR(d,e,f){return this.qc(d,e,f,0)},
bkn(d,e,f){var x=this.a,w=this.d+d
J.vO(x,w,w+e,f)},
Vp(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dd(x.a,x.e,d,w+e)},
iy(d){return this.Vp(d,0,null)},
yW(d,e){return this.Vp(d,0,e)},
Mc(d,e){return this.Vp(d,e,null)},
cs(){return J.K(this.a,this.d++)},
iH(d){var x=this.iy(d)
this.d=this.d+(x.c-x.d)
return x},
iI(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.id(x,0,null)
x.push(t)}throw C.t(A.cm("EOF reached without finding string terminator (length: "+C.C(d)+")"))}return C.id(s.iH(d).h6(),0,null)},
KG(){return this.iI(null)},
asl(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.id(s,0,null)}return C.id(s,0,null)},
bnd(){return this.asl(256)},
bne(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Fi(!0).C6(s,0,null,!0)
s.push(u)}return D.bf.a1r(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qj(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ac(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Tx(){return A.dmu(this.a4p())},
a4p(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ek(w,56)|D.i.ek(v,48)|D.i.ek(u,40)|D.i.ek(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ek(p,56)|D.i.ek(q,48)|D.i.ek(r,40)|D.i.ek(s,32)|t<<24|u<<16|v<<8|w)>>>0},
Fj(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.ate(e,f)
x=w.b+w.d+e
return J.aQg(v,x,f<=0?w.c:x+f)},
dW(d){return this.Fj(0,0,0)},
ate(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dU(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aQg(u,x,x+v)
return new Uint8Array(C.cC(x))},
h6(){return this.ate(0,null)},
KX(){var x=this.a
if(y.D.b(x))return J.pe(D.T.gal(x),x.byteOffset+this.d,null)
return J.pe(D.T.gal(this.h6()),0,null)}}
A.aqi.prototype={
bc(d){var x,w,v=this
if(v.a===v.c.length)v.aPC()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
lj(d){var x,w,v,u,t=this,s=J.bV(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.abK(w-u)
D.T.hn(v,x,w,d)
t.a+=s},
kf(d){var x=this
if(x.b){x.bc(D.i.Y(d,8)&255)
x.bc(d&255)
return}x.bc(d&255)
x.bc(D.i.Y(d,8)&255)},
iv(d){var x=this
if(x.b){x.bc(D.i.Y(d,24)&255)
x.bc(D.i.Y(d,16)&255)
x.bc(D.i.Y(d,8)&255)
x.bc(d&255)
return}x.bc(d&255)
x.bc(D.i.Y(d,8)&255)
x.bc(D.i.Y(d,16)&255)
x.bc(D.i.Y(d,24)&255)},
bpF(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dU(D.hn.gal(v),0,null)
if(w.b){w.bc(x[3])
w.bc(x[2])
w.bc(x[1])
w.bc(x[0])
return}w.bc(x[0])
w.bc(x[1])
w.bc(x[2])
w.bc(x[3])},
bpG(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dU(D.ho.gal(v),0,null)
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
abK(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hn(u,0,v,w)
this.c=u},
aPC(){return this.abK(null)},
gA(d){return this.a}}
A.Rg.prototype={
F(d){var x=this.b
return x===0?0:D.i.fR(this.a,x)},
rw(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Rg&&this.a===e.a&&this.b===e.b},
gu(d){return C.aD(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mL)","y(rk,y,y)","y([y])","~(Dc,w<y>)","~(y,y,y,y,y,dL)","~(n,qL)","~(y)","w<y>(w<y>{level:y?,windowBits:y})","~(y,kC)","Dc(y)"])
A.b40.prototype={
$2(d,e){var x=A.cGZ(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b41.prototype={
$2(d,e){var x=e.ea(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b42.prototype={
$2(d,e){var x=A.cGZ(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aSs.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hI(x.ch.mq(d),x.ch.mo(d),x.ch.mn(d),x.ch.ny(d))}else w.hI(d,e,f,g)
w.v();++u.a}},
$S:963}
A.aZU.prototype={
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
$S:964}
A.b5t.prototype={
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
A.beM.prototype={
$1(d){return d!==""},
$S:7}
A.bql.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:138}
A.b4J.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:965}
A.b4I.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:966};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.ayW.prototype,"gbfP",0,1,null,["$3$level$windowBits","$1"],["aon","r0"],7,0,0)
x(A.kC.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.zs.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.Ig.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.wL.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.Ic.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.CR.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.If.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.Id.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
x(A.Ie.prototype,"gvJ",1,0,function(){return[0]},["$1","$0"],["iJ","F"],2,0,0)
var s
w(s=A.amI.prototype,"gaNi","aNj",3)
w(s,"gaNl","aNm",3)
w(s,"gaNn","aNo",3)
w(s,"gaNc","aNd",3)
w(s,"gaNe","aNf",3)
v(A,"dmN","d8x",0)
v(A,"dmG","d8p",0)
v(A,"dmE","d8n",0)
v(A,"dmL","d8v",0)
v(A,"dmM","d8w",0)
v(A,"dmK","d8u",0)
v(A,"dmJ","d8t",0)
v(A,"dmI","d8s",0)
v(A,"dmP","d8z",0)
v(A,"dmO","d8y",0)
v(A,"dmH","d8q",0)
v(A,"dmF","d8o",0)
v(A,"dn_","d8K",0)
v(A,"dmY","d8I",0)
v(A,"dmQ","d8A",0)
v(A,"dmS","d8C",0)
v(A,"dmR","d8B",0)
v(A,"dmT","d8D",0)
v(A,"dn0","d8L",0)
v(A,"dmZ","d8J",0)
v(A,"dmU","d8E",0)
v(A,"dmV","d8F",0)
v(A,"dmW","d8G",0)
v(A,"dmX","d8H",0)
u(A.a5a.prototype,"gb21","b22",6)
u(A.amz.prototype,"gbgh","bgi",6)
t(A,"cBQ",3,null,["$3"],["d8M"],1,0)
t(A,"dn1",3,null,["$3"],["d8N"],1,0)
t(A,"dn6",3,null,["$3"],["d8S"],1,0)
t(A,"dn7",3,null,["$3"],["d8T"],1,0)
t(A,"dn8",3,null,["$3"],["d8U"],1,0)
t(A,"dn9",3,null,["$3"],["d8V"],1,0)
t(A,"dna",3,null,["$3"],["d8W"],1,0)
t(A,"dnb",3,null,["$3"],["d8X"],1,0)
t(A,"dnc",3,null,["$3"],["d8Y"],1,0)
t(A,"dnd",3,null,["$3"],["d8Z"],1,0)
t(A,"dn2",3,null,["$3"],["d8O"],1,0)
t(A,"dn3",3,null,["$3"],["d8P"],1,0)
t(A,"dn4",3,null,["$3"],["d8Q"],1,0)
t(A,"dn5",3,null,["$3"],["d8R"],1,0)
t(A,"dnh",6,null,["$6"],["d9j"],4,0)
t(A,"dni",6,null,["$6"],["d9k"],4,0)
t(A,"dng",6,null,["$6"],["d9i"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.v,[A.b3L,A.bs3,A.bs4,A.aWu,A.tw,A.bPO,A.cgb,A.b4T,A.bs2,A.ayW,A.b5_,A.bcI,A.iC,A.uj,A.aCI,A.ajN,A.qL,A.kC,A.aSt,A.Gb,A.aWg,A.aWc,A.ajV,A.aZS,A.ajW,A.ajX,A.ajY,A.YG,A.aH0,A.Zt,A.Zu,A.al6,A.b3X,A.am3,A.agu,A.HX,A.b5p,A.Dc,A.b5r,A.TT,A.amH,A.b5v,A.b5w,A.amI,A.a1B,A.beK,A.xs,A.R8,A.bfu,A.R7,A.bfw,A.arH,A.arK,A.a1S,A.a1R,A.R9,A.arO,A.t2,A.avI,A.boQ,A.avL,A.boS,A.avM,A.boT,A.b7a,A.bq8,A.a59,A.bq9,A.bqe,A.bqi,A.bqk,A.a58,A.bqj,A.bqa,A.LL,A.awo,A.awq,A.awp,A.awr,A.a5a,A.awm,A.bqf,A.awn,A.br3,A.a5j,A.alN,A.ZB,A.awJ,A.ZR,A.bdh,A.ben,A.a_0,A.mL,A.aqi,A.Rg])
w(A.clu,A.bs3)
w(A.clv,A.bs4)
x(C.hJ,[A.To,A.afw,A.aTJ,A.no,A.afe,A.ns,A.mC,A.OY,A.Hk,A.u8,A.Pm,A.QZ,A.a1z,A.DI,A.DJ,A.uQ,A.oP,A.Ly,A.l9,A.tk,A.LM,A.SU,A.b3V,A.akX,A.amC,A.b0A])
w(A.b4Z,A.b5_)
w(A.aqj,A.bcI)
x(C.B,[A.NW,A.NX,A.NY,A.NZ,A.O_,A.O0,A.O2,A.O3,A.O4,A.O5,A.O6,A.yQ,A.nt,A.mH,A.JP,A.JQ,A.JR,A.JS,A.JT,A.JU,A.JV,A.JW,A.JX,A.JY,A.JZ,A.K_,A.fd])
x(A.yQ,[A.ago,A.Gz])
w(A.OU,A.uj)
x(C.h5,[A.b40,A.b41,A.b42,A.bql])
x(A.kC,[A.zs,A.Ib,A.Ig,A.wL,A.Ic,A.CR,A.If,A.Id,A.Ie,A.Pp,A.Po,A.Pq])
x(A.aWg,[A.WF,A.aZT,A.b2h,A.am2,A.PZ,A.a1A,A.beL,A.bfv,A.bfB,A.boE,A.boR,A.awI])
x(C.e1,[A.aSs,A.aZU,A.b5t,A.beM,A.b4J,A.b4I])
w(A.aWE,A.WF)
w(A.b51,A.aZS)
x(A.b51,[A.amu,A.b52,A.b53,A.b54,A.amw])
w(A.amv,A.YG)
w(A.amx,A.Zu)
w(A.b3W,A.Gb)
x(A.HX,[A.HY,A.ZP])
w(A.amy,A.a1B)
w(A.b55,A.beK)
w(A.K5,A.aWc)
x(A.xs,[A.arF,A.arG,A.arI,A.arJ,A.arM,A.arN])
x(A.R8,[A.a1Q,A.arL])
x(A.a1S,[A.uR,A.lI])
w(A.amz,A.a5a)
w(A.amA,A.a5j)
w(A.amB,A.awJ)
x(A.mH,[A.Pv,A.Pw,A.ZX,A.ZY,A.ZZ,A.a__,A.Px,A.Py,A.Pz,A.PA,A.PB,A.PC])
x(A.bdh,[A.aqx,A.aqy,A.aqz,A.aqA,A.aqB,A.aqC,A.aqE,A.a15,A.uI])})()
C.e9(b.typeUniverse,JSON.parse('{"NW":{"ej":[],"B":["bC"],"B.E":"bC"},"NX":{"ej":[],"B":["bC"],"B.E":"bC"},"NY":{"ej":[],"B":["bC"],"B.E":"bC"},"NZ":{"ej":[],"B":["bC"],"B.E":"bC"},"O_":{"ej":[],"B":["bC"],"B.E":"bC"},"O0":{"ej":[],"B":["bC"],"B.E":"bC"},"O2":{"ej":[],"B":["bC"],"B.E":"bC"},"O3":{"ej":[],"B":["bC"],"B.E":"bC"},"O4":{"ej":[],"B":["bC"],"B.E":"bC"},"O5":{"ej":[],"B":["bC"],"B.E":"bC"},"O6":{"ej":[],"B":["bC"],"B.E":"bC"},"yQ":{"ej":[],"B":["bC"],"B.E":"bC"},"ago":{"ej":[],"B":["bC"],"B.E":"bC"},"Gz":{"ej":[],"B":["bC"],"B.E":"bC"},"zs":{"kC":[]},"Ib":{"kC":[]},"Ig":{"kC":[]},"wL":{"kC":[]},"Ic":{"kC":[]},"CR":{"kC":[]},"If":{"kC":[]},"Id":{"kC":[]},"Ie":{"kC":[]},"Pp":{"kC":[]},"Po":{"kC":[]},"Pq":{"kC":[]},"amv":{"YG":[]},"amx":{"Zu":[]},"HY":{"HX":[]},"ZP":{"HX":[]},"amy":{"a1B":[]},"arF":{"xs":[]},"arG":{"xs":[]},"arI":{"xs":[]},"arJ":{"xs":[]},"arM":{"xs":[]},"arN":{"xs":[]},"a1Q":{"R8":[]},"arL":{"R8":[]},"uR":{"a1S":["uR"]},"lI":{"a1S":["lI"]},"amA":{"a5j":[]},"nt":{"B":["ee"],"B.E":"ee"},"mH":{"B":["ee"]},"Pv":{"mH":[],"B":["ee"],"B.E":"ee"},"Pw":{"mH":[],"B":["ee"],"B.E":"ee"},"ZX":{"mH":[],"B":["ee"],"B.E":"ee"},"ZY":{"mH":[],"B":["ee"],"B.E":"ee"},"ZZ":{"mH":[],"B":["ee"],"B.E":"ee"},"a__":{"mH":[],"B":["ee"],"B.E":"ee"},"Px":{"mH":[],"B":["ee"],"B.E":"ee"},"Py":{"mH":[],"B":["ee"],"B.E":"ee"},"Pz":{"mH":[],"B":["ee"],"B.E":"ee"},"PA":{"mH":[],"B":["ee"],"B.E":"ee"},"PB":{"mH":[],"B":["ee"],"B.E":"ee"},"PC":{"mH":[],"B":["ee"],"B.E":"ee"},"JP":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JQ":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JR":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JS":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JT":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JU":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JV":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JW":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JX":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JY":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"JZ":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"K_":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"fd":{"ee":[],"ej":[],"B":["bC"],"B.E":"bC"},"a_0":{"cT":[]},"ee":{"ej":[],"B":["bC"]}}'))
var y=(function rtii(){var x=C.T
return{G:x("ej"),n:x("ajV"),W:x("ajX"),f:x("ZB"),x:x("alN"),Y:x("am3"),P:x("qL"),r:x("kC"),I:x("mH"),k:x("a_b"),E:x("D<agu>"),Q:x("D<ajW>"),m:x("D<YG>"),b:x("D<Zu>"),A:x("D<ZB>"),g:x("D<nt>"),M:x("D<w<w<w<y>>>>"),o:x("D<w<w<y>>>"),S:x("D<w<y>>"),d:x("D<a1B>"),X:x("D<R7>"),u:x("D<xs>"),l:x("D<arK>"),T:x("D<n>"),R:x("D<avM>"),a:x("D<dL>"),h:x("D<LL>"),F:x("D<awn>"),J:x("D<a5j>"),_:x("D<aCI>"),H:x("D<TT>"),t:x("D<y>"),v:x("D<HX?>"),j:x("D<amH?>"),w:x("D<rk?>"),e:x("D<dL?>"),y:x("D<~(mL)>"),c:x("Dc"),q:x("w<a_b>"),z:x("w<a58>"),K:x("w<LL>"),L:x("w<y>"),C:x("ee"),aG:x("R7"),a2:x("arH"),cK:x("a1Q"),O:x("R8"),ab:x("a1R"),aM:x("R9"),i:x("Rg"),N:x("n"),aL:x("avL"),bk:x("rk"),D:x("dL"),V:x("a58"),bQ:x("awo"),bl:x("awp"),bt:x("awr"),U:x("aX<n>"),bc:x("aH0"),p:x("y"),a7:x("amt?"),bT:x("w<HX?>?"),ac:x("dL?"),ak:x("a59?"),B:x("LL?"),Z:x("awq?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.vO=new A.afe(0,"direct")
B.vP=new A.afe(1,"alpha")
B.E_=new A.mC(0,"none")
B.vQ=new A.mC(3,"bitfields")
B.vR=new A.mC(6,"alphaBitfields")
B.lT=new A.afw(0,"littleEndian")
B.k6=new A.afw(1,"bigEndian")
B.iN=new A.bs2()
B.ad5=new A.ayW()
B.adp=new A.clu()
B.wd=new A.clv()
B.EP=new A.aTJ(4,"luminance")
B.akb=new A.Hk(0,"red")
B.akc=new A.Hk(1,"green")
B.akd=new A.Hk(2,"blue")
B.ake=new A.Hk(3,"alpha")
B.akf=new A.Hk(4,"other")
B.GM=new A.OY(0,"uint")
B.xA=new A.OY(1,"half")
B.xB=new A.OY(2,"float")
B.GN=new A.u8(0,"none")
B.akF=new A.b0A(2,"both")
B.eP=new A.no(0,"uint1")
B.fe=new A.no(1,"uint2")
B.hV=new A.no(10,"float32")
B.iZ=new A.no(11,"float64")
B.ff=new A.no(2,"uint4")
B.aI=new A.no(3,"uint8")
B.cS=new A.no(4,"uint16")
B.hW=new A.no(5,"uint32")
B.j_=new A.no(6,"int8")
B.j0=new A.no(7,"int16")
B.j1=new A.no(8,"int32")
B.hf=new A.no(9,"float16")
B.akN=new A.akX(1,"page")
B.bT=new A.akX(2,"sequence")
B.xW=new A.b3V(1,"deflate")
B.Hu=new A.Pm(2,"cur")
B.az=new A.ns(0,"none")
B.Id=new A.ns(1,"byte")
B.Ie=new A.ns(10,"sRational")
B.If=new A.ns(11,"single")
B.Ig=new A.ns(12,"double")
B.ci=new A.ns(2,"ascii")
B.c_=new A.ns(3,"short")
B.ds=new A.ns(4,"long")
B.eA=new A.ns(5,"rational")
B.Ih=new A.ns(6,"sByte")
B.i0=new A.ns(7,"undefined")
B.Ii=new A.ns(8,"sShort")
B.Ij=new A.ns(9,"sLong")
B.ao9=new A.amC(0,"nearest")
B.c6N=new A.amC(1,"linear")
B.yi=x([0,2,8],y.t)
B.ap9=x([0,4,2,1],y.t)
B.akY=new A.Pm(0,"invalid")
B.akZ=new A.Pm(1,"ico")
B.apc=x([B.akY,B.akZ,B.Hu],C.T("D<Pm>"))
B.Mp=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFn=x([252,243,207,63],y.t)
B.bPD=new A.QZ(0,"none")
B.a59=new A.QZ(1,"background")
B.a5a=new A.QZ(2,"previous")
B.aGL=x([B.bPD,B.a59,B.a5a],C.T("D<QZ>"))
B.MW=x([292,260,226,226],y.t)
B.aHS=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aHU=x([2,3,7],y.t)
B.N3=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aHY=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aNz=x([3,3,11],y.t)
B.zh=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.OY=x([B.zh,B.zh,B.zh],y.S)
B.b3P=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b9J=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b9V=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bem=x([B.b3P,B.b9J,B.b9V],y.S)
B.beD=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aS5=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aNH=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bgc=x([B.beD,B.aS5,B.aNH],y.S)
B.b0u=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bes=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bj0=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bdc=x([B.b0u,B.bes,B.bj0],y.S)
B.bdx=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b3M=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bdL=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aXR=x([B.bdx,B.b3M,B.bdL],y.S)
B.baD=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bjY=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bjX=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b7Q=x([B.baD,B.bjY,B.bjX],y.S)
B.aVv=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bkc=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bcP=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bel=x([B.aVv,B.bkc,B.bcP],y.S)
B.Pq=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfj=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcd=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bkN=x([B.Pq,B.bfj,B.bcd],y.S)
B.b7A=x([B.OY,B.bem,B.bgc,B.bdc,B.aXR,B.b7Q,B.bel,B.bkN],y.o)
B.bj9=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b3O=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bj8=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bbo=x([B.bj9,B.b3O,B.bj8],y.S)
B.bgf=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bho=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bc2=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bim=x([B.bgf,B.bho,B.bc2],y.S)
B.bhU=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bjK=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.beo=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bcm=x([B.bhU,B.bjK,B.beo],y.S)
B.b8J=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bhP=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aHR=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.biB=x([B.b8J,B.bhP,B.aHR],y.S)
B.aTF=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.ape=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bhZ=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdt=x([B.aTF,B.ape,B.bhZ],y.S)
B.bhn=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.be9=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b9y=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.ba0=x([B.bhn,B.be9,B.b9y],y.S)
B.bkO=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7t=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bhS=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aVU=x([B.bkO,B.b7t,B.bhS],y.S)
B.apf=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aI0=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bht=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aVF=x([B.apf,B.aI0,B.bht],y.S)
B.bgU=x([B.bbo,B.bim,B.bcm,B.biB,B.bdt,B.ba0,B.aVU,B.aVF],y.o)
B.b83=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bfk=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bkF=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bf0=x([B.b83,B.bfk,B.bkF],y.S)
B.bgy=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bcA=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bj_=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bhm=x([B.bgy,B.bcA,B.bj_],y.S)
B.baG=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bfZ=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bcx=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bgm=x([B.baG,B.bfZ,B.bcx],y.S)
B.b9R=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bdK=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bez=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bhT=x([B.b9R,B.bdK,B.bez],y.S)
B.bbC=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7q=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b3S=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aTG=x([B.bbC,B.b7q,B.b3S],y.S)
B.ber=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bf5=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.biY=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNs=x([B.ber,B.bf5,B.biY],y.S)
B.biA=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.be8=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bk5=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bep=x([B.biA,B.be8,B.bk5],y.S)
B.b0n=x([B.bf0,B.bhm,B.bgm,B.bhT,B.aTG,B.aNs,B.bep,B.OY],y.o)
B.bea=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b3L=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aTI=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bh5=x([B.bea,B.b3L,B.aTI],y.S)
B.bcO=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aVR=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bdD=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bgW=x([B.bcO,B.aVR,B.bdD],y.S)
B.bcZ=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b7N=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b9x=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bgV=x([B.bcZ,B.b7N,B.b9x],y.S)
B.b9t=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bk1=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bl_=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bjs=x([B.b9t,B.bk1,B.bl_],y.S)
B.bl2=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bhL=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.biR=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bhM=x([B.bl2,B.bhL,B.biR],y.S)
B.bbX=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.be4=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b9G=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b7d=x([B.bbX,B.be4,B.b9G],y.S)
B.bbT=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bd0=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.beT=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.ba5=x([B.bbT,B.bd0,B.beT],y.S)
B.bkm=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.apb=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfa=x([B.Pq,B.bkm,B.apb],y.S)
B.aBn=x([B.bh5,B.bgW,B.bgV,B.bjs,B.bhM,B.b7d,B.ba5,B.bfa],y.o)
B.aTH=x([B.b7A,B.bgU,B.b0n,B.aBn],y.M)
B.aUg=x([511,1023,2047,4095],y.t)
B.aWq=x([63,207,243,252],y.t)
B.b3V=x([8,8,4,2],y.t)
B.aAR=x([173,148,140],y.t)
B.aAV=x([176,155,140,135],y.t)
B.azE=x([180,157,141,134,130],y.t)
B.aHZ=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b3Z=x([B.aAR,B.aAV,B.azE,B.aHZ],y.S)
B.b6e=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b7i=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b7G=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Pc=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b8o=x([280,256,256,256,40],y.t)
B.Pu=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.z3=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b8L=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.z5=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.PG=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b9d=x([B.GM,B.xA,B.xB],C.T("D<OY>"))
B.rw=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.bag=x([254,253,251,247,239,223,191,127],y.t)
B.rB=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Q4=x([A.dmU(),A.dmM(),A.dn0(),A.dmZ(),A.dmW(),A.dmV(),A.dmX()],y.y)
B.Q5=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Qc=x([B.az,B.Id,B.ci,B.c_,B.ds,B.eA,B.Ih,B.i0,B.Ii,B.Ij,B.Ie,B.If,B.Ig],C.T("D<ns>"))
B.Cl=new A.l9(0,"whiteIsZero")
B.c_c=new A.l9(1,"blackIsZero")
B.c_j=new A.l9(2,"rgb")
B.Cn=new A.l9(3,"palette")
B.c_k=new A.l9(4,"transparencyMask")
B.a7f=new A.l9(5,"cmyk")
B.c_l=new A.l9(6,"yCbCr")
B.c_m=new A.l9(7,"reserved7")
B.c_n=new A.l9(8,"cieLab")
B.c_o=new A.l9(9,"iccLab")
B.c_d=new A.l9(10,"ituLab")
B.c_e=new A.l9(11,"logL")
B.c_f=new A.l9(12,"logLuv")
B.c_g=new A.l9(13,"colorFilterArray")
B.c_h=new A.l9(14,"linearRaw")
B.c_i=new A.l9(15,"depth")
B.Cm=new A.l9(16,"unknown")
B.baL=x([B.Cl,B.c_c,B.c_j,B.Cn,B.c_k,B.a7f,B.c_l,B.c_m,B.c_n,B.c_o,B.c_d,B.c_e,B.c_f,B.c_g,B.c_h,B.c_i,B.Cm],C.T("D<l9>"))
B.a57=new A.a1z(0,"source")
B.a58=new A.a1z(1,"over")
B.bbK=x([B.a57,B.a58],C.T("D<a1z>"))
B.c_4=new A.Ly(0,"invalid")
B.a7d=new A.Ly(1,"uint")
B.bX=new A.Ly(2,"int")
B.o6=new A.Ly(3,"float")
B.bbP=x([B.c_4,B.a7d,B.bX,B.o6],C.T("D<Ly>"))
B.bbW=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.QI=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bcw=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.akg=new A.u8(1,"rle")
B.akh=new A.u8(2,"zips")
B.aki=new A.u8(3,"zip")
B.akj=new A.u8(4,"piz")
B.akk=new A.u8(5,"pxr24")
B.akl=new A.u8(6,"b44")
B.akm=new A.u8(7,"b44a")
B.bcB=x([B.GN,B.akg,B.akh,B.aki,B.akj,B.akk,B.akl,B.akm],C.T("D<u8>"))
B.beN=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBo=x([152,179,64,126,170,118,46,70,95],y.t)
B.bcv=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTt=x([56,58,10,171,218,189,17,13,152],y.t)
B.bdy=x([114,26,17,163,44,195,21,10,173],y.t)
B.be2=x([121,24,80,195,26,62,44,64,85],y.t)
B.bdr=x([144,71,10,38,171,213,144,34,26],y.t)
B.bi3=x([170,46,55,19,136,160,33,206,71],y.t)
B.b8P=x([63,20,8,114,114,208,12,9,226],y.t)
B.baE=x([81,40,11,96,182,84,29,16,36],y.t)
B.apg=x([B.beN,B.aBo,B.bcv,B.aTt,B.bdy,B.be2,B.bdr,B.bi3,B.b8P,B.baE],y.S)
B.b7p=x([134,183,89,137,98,101,106,165,148],y.t)
B.bhz=x([72,187,100,130,157,111,32,75,80],y.t)
B.bej=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNr=x([41,53,9,178,241,141,26,8,107],y.t)
B.bah=x([74,43,26,146,73,166,49,23,157],y.t)
B.b9a=x([65,38,105,160,51,52,31,115,128],y.t)
B.b9m=x([104,79,12,27,217,255,87,17,7],y.t)
B.bcs=x([87,68,71,44,114,51,15,186,23],y.t)
B.bh1=x([47,41,14,110,182,183,21,17,194],y.t)
B.bfi=x([66,45,25,102,197,189,23,18,22],y.t)
B.biS=x([B.b7p,B.bhz,B.bej,B.aNr,B.bah,B.b9a,B.b9m,B.bcs,B.bh1,B.bfi],y.S)
B.beI=x([88,88,147,150,42,46,45,196,205],y.t)
B.bdF=x([43,97,183,117,85,38,35,179,61],y.t)
B.b9D=x([39,53,200,87,26,21,43,232,171],y.t)
B.bc8=x([56,34,51,104,114,102,29,93,77],y.t)
B.bdi=x([39,28,85,171,58,165,90,98,64],y.t)
B.b90=x([34,22,116,206,23,34,43,166,73],y.t)
B.api=x([107,54,32,26,51,1,81,43,31],y.t)
B.bia=x([68,25,106,22,64,171,36,225,114],y.t)
B.b7o=x([34,19,21,102,132,188,16,76,124],y.t)
B.bje=x([62,18,78,95,85,57,50,48,51],y.t)
B.b7Z=x([B.beI,B.bdF,B.b9D,B.bc8,B.bdi,B.b90,B.api,B.bia,B.b7o,B.bje],y.S)
B.bda=x([193,101,35,159,215,111,89,46,111],y.t)
B.b0k=x([60,148,31,172,219,228,21,18,111],y.t)
B.aTD=x([112,113,77,85,179,255,38,120,114],y.t)
B.bja=x([40,42,1,196,245,209,10,25,109],y.t)
B.bbL=x([88,43,29,140,166,213,37,43,154],y.t)
B.b93=x([61,63,30,155,67,45,68,1,209],y.t)
B.b9U=x([100,80,8,43,154,1,51,26,71],y.t)
B.aNw=x([142,78,78,16,255,128,34,197,171],y.t)
B.bcL=x([41,40,5,102,211,183,4,1,221],y.t)
B.b8j=x([51,50,17,168,209,192,23,25,82],y.t)
B.b7S=x([B.bda,B.b0k,B.aTD,B.bja,B.bbL,B.b93,B.b9U,B.aNw,B.bcL,B.b8j],y.S)
B.b9u=x([138,31,36,171,27,166,38,44,229],y.t)
B.b7O=x([67,87,58,169,82,115,26,59,179],y.t)
B.bgb=x([63,59,90,180,59,166,93,73,154],y.t)
B.biK=x([40,40,21,116,143,209,34,39,175],y.t)
B.aNE=x([47,15,16,183,34,223,49,45,183],y.t)
B.b23=x([46,17,33,183,6,98,15,32,183],y.t)
B.bl3=x([57,46,22,24,128,1,54,17,37],y.t)
B.ba_=x([65,32,73,115,28,128,23,128,205],y.t)
B.bei=x([40,3,9,115,51,192,18,6,223],y.t)
B.bac=x([87,37,9,115,59,77,64,21,47],y.t)
B.bcK=x([B.b9u,B.b7O,B.bgb,B.biK,B.aNE,B.b23,B.bl3,B.ba_,B.bei,B.bac],y.S)
B.bkl=x([104,55,44,218,9,54,53,130,226],y.t)
B.aVP=x([64,90,70,205,40,41,23,26,57],y.t)
B.bga=x([54,57,112,184,5,41,38,166,213],y.t)
B.b92=x([30,34,26,133,152,116,10,32,134],y.t)
B.bf1=x([39,19,53,221,26,114,32,73,255],y.t)
B.b8f=x([31,9,65,234,2,15,1,118,73],y.t)
B.bcH=x([75,32,12,51,192,255,160,43,51],y.t)
B.b98=x([88,31,35,67,102,85,55,186,85],y.t)
B.baT=x([56,21,23,111,59,205,45,37,192],y.t)
B.bbb=x([55,38,70,124,73,102,1,34,98],y.t)
B.bkA=x([B.bkl,B.aVP,B.bga,B.b92,B.bf1,B.b8f,B.bcH,B.b98,B.baT,B.bbb],y.S)
B.baR=x([125,98,42,88,104,85,117,175,82],y.t)
B.b9c=x([95,84,53,89,128,100,113,101,45],y.t)
B.bdN=x([75,79,123,47,51,128,81,171,1],y.t)
B.aVH=x([57,17,5,71,102,57,53,41,49],y.t)
B.bfT=x([38,33,13,121,57,73,26,1,85],y.t)
B.bk0=x([41,10,67,138,77,110,90,47,114],y.t)
B.bcC=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7s=x([101,29,16,10,85,128,101,196,26],y.t)
B.b9P=x([57,18,10,102,102,213,34,20,43],y.t)
B.bbG=x([117,20,15,36,163,128,68,1,26],y.t)
B.bcq=x([B.baR,B.b9c,B.bdN,B.aVH,B.bfT,B.bk0,B.bcC,B.b7s,B.b9P,B.bbG],y.S)
B.ba9=x([102,61,71,37,34,53,31,243,192],y.t)
B.bjQ=x([69,60,71,38,73,119,28,222,37],y.t)
B.bae=x([68,45,128,34,1,47,11,245,171],y.t)
B.ay7=x([62,17,19,70,146,85,55,62,70],y.t)
B.bkW=x([37,43,37,154,100,163,85,160,1],y.t)
B.bjv=x([63,9,92,136,28,64,32,201,85],y.t)
B.bhE=x([75,15,9,9,64,255,184,119,16],y.t)
B.b7L=x([86,6,28,5,64,255,25,248,1],y.t)
B.bfb=x([56,8,17,132,137,255,55,116,128],y.t)
B.aUC=x([58,15,20,82,135,57,26,121,40],y.t)
B.bdm=x([B.ba9,B.bjQ,B.bae,B.ay7,B.bkW,B.bjv,B.bhE,B.b7L,B.bfb,B.aUC],y.S)
B.bdX=x([164,50,31,137,154,133,25,35,218],y.t)
B.b7I=x([51,103,44,131,131,123,31,6,158],y.t)
B.bjq=x([86,40,64,135,148,224,45,183,128],y.t)
B.bcu=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0r=x([45,16,21,91,64,222,7,1,197],y.t)
B.biL=x([56,21,39,155,60,138,23,102,213],y.t)
B.bkv=x([83,12,13,54,192,255,68,47,28],y.t)
B.bek=x([85,26,85,85,128,128,32,146,171],y.t)
B.bce=x([18,11,7,63,144,171,4,4,246],y.t)
B.b8_=x([35,27,10,146,174,171,12,26,128],y.t)
B.bbY=x([B.bdX,B.b7I,B.bjq,B.bcu,B.b0r,B.biL,B.bkv,B.bek,B.bce,B.b8_],y.S)
B.bgR=x([190,80,35,99,180,80,126,54,45],y.t)
B.bi2=x([85,126,47,87,176,51,41,20,32],y.t)
B.bg3=x([101,75,128,139,118,146,116,128,85],y.t)
B.bhv=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVu=x([71,30,17,119,118,255,17,18,138],y.t)
B.bdl=x([101,38,60,138,55,70,43,26,142],y.t)
B.bc3=x([146,36,19,30,171,255,97,27,20],y.t)
B.beF=x([138,45,61,62,219,1,81,188,64],y.t)
B.bjb=x([32,41,20,117,151,142,20,21,163],y.t)
B.bi5=x([112,19,12,61,195,128,48,4,24],y.t)
B.bgl=x([B.bgR,B.bi2,B.bg3,B.bhv,B.aVu,B.bdl,B.bc3,B.beF,B.bjb,B.bi5],y.S)
B.bcJ=x([B.apg,B.biS,B.b7Z,B.b7S,B.bcK,B.bkA,B.bcq,B.bdm,B.bbY,B.bgl],y.o)
B.uN=new A.oP(0,"none")
B.iz=new A.oP(1,"palette")
B.a7c=new A.oP(2,"rgb")
B.bZW=new A.oP(3,"gray")
B.bZX=new A.oP(4,"reserved4")
B.bZY=new A.oP(5,"reserved5")
B.bZZ=new A.oP(6,"reserved6")
B.c__=new A.oP(7,"reserved7")
B.c_0=new A.oP(8,"reserved8")
B.iA=new A.oP(9,"paletteRle")
B.a7b=new A.oP(10,"rgbRle")
B.bZV=new A.oP(11,"grayRle")
B.bcS=x([B.uN,B.iz,B.a7c,B.bZW,B.bZX,B.bZY,B.bZZ,B.c__,B.c_0,B.iA,B.a7b,B.bZV],C.T("D<oP>"))
B.bdM=x([A.dmE(),A.dmL(),A.dmN(),A.dmG(),A.dmJ(),A.dmP(),A.dmI(),A.dmO(),A.dmF(),A.dmH()],y.y)
B.yW=x([8,0,8,0],y.t)
B.aVK=x([5,3,5,3],y.t)
B.aNB=x([3,5,3,5],y.t)
B.IM=x([0,8,0,8],y.t)
B.O5=x([4,4,4,4],y.t)
B.aTB=x([4,4,0,0],y.t)
B.RE=x([B.yW,B.aVK,B.aNB,B.IM,B.yW,B.O5,B.aTB,B.IM],y.S)
B.RQ=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rN=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.RT=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.RX=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rO=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.S4=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.SG=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bPE=new A.DI(0,"none")
B.bPF=new A.DI(1,"sub")
B.bPG=new A.DI(2,"up")
B.bPH=new A.DI(3,"average")
B.bPI=new A.DI(4,"paeth")
B.SK=x([B.bPE,B.bPF,B.bPG,B.bPH,B.bPI],C.T("D<DI>"))
B.hk=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mX=x([0,1,3,7,15,31,63,127,255],y.t)
B.zi=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eS=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kX=x([B.eS,B.eS,B.eS],y.S)
B.bc7=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bkb=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b76=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bcF=x([B.bc7,B.bkb,B.b76],y.S)
B.baI=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.ba2=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.TB=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7F=x([B.baI,B.ba2,B.TB],y.S)
B.bjl=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bf3=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Td=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bhA=x([B.bjl,B.bf3,B.Td],y.S)
B.Q7=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b8D=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.be1=x([B.Q7,B.b8D,B.eS],y.S)
B.yG=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bdR=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8T=x([B.yG,B.bdR,B.Td],y.S)
B.aTo=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.baA=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rW=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbN=x([B.aTo,B.baA,B.rW],y.S)
B.b9N=x([B.kX,B.bcF,B.b7F,B.bhA,B.be1,B.b8T,B.bbN,B.kX],y.o)
B.aBl=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bc0=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bg9=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bi6=x([B.aBl,B.bc0,B.bg9],y.S)
B.zr=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b7f=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0s=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.beZ=x([B.zr,B.b7f,B.b0s],y.S)
B.bab=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bjd=x([B.Q7,B.bab,B.eS],y.S)
B.big=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bdP=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdu=x([B.big,B.bdP,B.eS],y.S)
B.aY3=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNt=x([B.yG,B.aY3,B.eS],y.S)
B.TJ=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0q=x([B.TJ,B.TB,B.eS],y.S)
B.beS=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Qj=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aY0=x([B.beS,B.Qj,B.rW],y.S)
B.aTv=x([B.bi6,B.beZ,B.bjd,B.bdu,B.aNt,B.b0q,B.aY0,B.kX],y.o)
B.bgn=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b8m=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bhD=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b8Q=x([B.bgn,B.b8m,B.bhD],y.S)
B.b8H=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.beQ=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bbk=x([B.yG,B.b8H,B.beQ],y.S)
B.bgO=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8z=x([B.TJ,B.bgO,B.eS],y.S)
B.bhO=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8E=x([B.zr,B.bhO,B.rW],y.S)
B.TK=x([B.eS,B.rW,B.eS],y.S)
B.aTs=x([B.b8Q,B.bbk,B.b8z,B.b8E,B.TK,B.kX,B.kX,B.kX],y.o)
B.baz=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9b=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b8h=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bbt=x([B.baz,B.b9b,B.b8h],y.S)
B.aQd=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.biz=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b8S=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.biy=x([B.aQd,B.biz,B.b8S],y.S)
B.bkP=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b8b=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aY_=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bed=x([B.bkP,B.b8b,B.aY_],y.S)
B.bkp=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdb=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdj=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b5L=x([B.bkp,B.bdb,B.bdj],y.S)
B.b71=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.baQ=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bhb=x([B.b71,B.baQ,B.zr],y.S)
B.aXT=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bkh=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b9p=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.ay6=x([B.aXT,B.bkh,B.b9p],y.S)
B.bkX=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b8C=x([B.bkX,B.Qj,B.eS],y.S)
B.aXZ=x([B.bbt,B.biy,B.bed,B.b5L,B.bhb,B.ay6,B.b8C,B.TK],y.o)
B.bhV=x([B.b9N,B.aTv,B.aTs,B.aXZ],y.M)
B.a9W=new A.mC(1,"rle8")
B.aa0=new A.mC(2,"rle4")
B.aa1=new A.mC(4,"jpeg")
B.aa2=new A.mC(5,"png")
B.aa3=new A.mC(7,"reserved7")
B.aa4=new A.mC(8,"reserved8")
B.aa5=new A.mC(9,"reserved9")
B.a9X=new A.mC(10,"reserved10")
B.a9Y=new A.mC(11,"cmyk")
B.a9Z=new A.mC(12,"cmykRle8")
B.aa_=new A.mC(13,"cmykRle4")
B.Te=x([B.E_,B.a9W,B.aa0,B.vQ,B.aa1,B.aa2,B.vR,B.aa3,B.aa4,B.aa5,B.a9X,B.a9Y,B.a9Z,B.aa_],C.T("D<mC>"))
B.zl=x([0,128,192,224,240,248,252,254,255],y.t)
B.Tu=x([137,80,78,71,13,10,26,10],y.t)
B.zm=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bis=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.biE=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a7U=new A.LM(0,"predictor")
B.c1c=new A.LM(1,"crossColor")
B.c1d=new A.LM(2,"subtractGreen")
B.a7V=new A.LM(3,"colorIndexing")
B.bj5=x([B.a7U,B.c1c,B.c1d,B.a7V],C.T("D<LM>"))
B.eT=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bjL=x([A.dmQ(),A.dmK(),A.dn_(),A.dmY(),A.dmS(),A.dmR(),A.dmT()],y.y)
B.TV=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bjW=x([null,A.dnh(),A.dni(),A.dng()],C.T("D<~(y,y,y,y,y,dL)?>"))
B.U3=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.ta=x([0,36,72,109,145,182,218,255],y.t)
B.fL=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bkd=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.ji=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bPU=new A.uQ(0,"bitmap")
B.a5j=new A.uQ(1,"grayscale")
B.bPV=new A.uQ(2,"indexed")
B.a5k=new A.uQ(3,"rgb")
B.a5l=new A.uQ(4,"cmyk")
B.bPW=new A.uQ(5,"multiChannel")
B.bPX=new A.uQ(6,"duoTone")
B.a5m=new A.uQ(7,"lab")
B.bkg=x([B.bPU,B.a5j,B.bPV,B.a5k,B.a5l,B.bPW,B.bPX,B.a5m],C.T("D<uQ>"))
B.bkC=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.te=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aHV=x([2,6,2,6],y.t)
B.aXW=x([6,2,6,2],y.t)
B.aHT=x([2,2,6,6],y.t)
B.aBj=x([1,3,3,9],y.t)
B.aTy=x([4,0,12,0],y.t)
B.aNy=x([3,1,9,3],y.t)
B.b3U=x([8,8,0,0],y.t)
B.aTz=x([4,12,0,0],y.t)
B.aAN=x([16,0,0,0],y.t)
B.axA=x([12,4,0,0],y.t)
B.aXX=x([6,6,2,2],y.t)
B.aNC=x([3,9,1,3],y.t)
B.axz=x([12,0,4,0],y.t)
B.b74=x([9,3,3,1],y.t)
B.dJ=x([B.O5,B.aHV,B.yW,B.aXW,B.aHT,B.aBj,B.aTy,B.aNy,B.b3U,B.aTz,B.aAN,B.axA,B.aXX,B.aNC,B.axz,B.b74],y.S)
B.kY=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bFw={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Zm=new C.q(B.bFw,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.T("q<n,y>"))
B.zM=new C.ak([34665,"exif",40965,"interop",34853,"gps"],C.T("ak<y,n>"))
B.a0k=new C.ak([B.eP,1,B.fe,3,B.ff,15,B.aI,255,B.cS,65535,B.hW,4294967295,B.j_,127,B.j0,32767,B.j1,2147483647,B.hf,1,B.hV,1,B.iZ,1],C.T("ak<no,y>"))
B.nF=new A.DJ(0,"invalid")
B.a5b=new A.DJ(1,"pbm")
B.a5c=new A.DJ(2,"pgm2")
B.AQ=new A.DJ(3,"pgm5")
B.a5d=new A.DJ(4,"ppm3")
B.AR=new A.DJ(5,"ppm6")
B.Ck=new A.tk(0,"bilevel")
B.c_5=new A.tk(1,"gray4bit")
B.c_6=new A.tk(2,"gray")
B.c_7=new A.tk(3,"grayAlpha")
B.c_8=new A.tk(4,"palette")
B.a7e=new A.tk(5,"rgb")
B.c_9=new A.tk(6,"rgba")
B.c_a=new A.tk(7,"yCbCrSub")
B.uQ=new A.tk(8,"generic")
B.c_b=new A.tk(9,"invalid")
B.oa=new A.SU(0,"undefined")
B.CW=new A.SU(1,"lossy")
B.v_=new A.SU(2,"lossless")
B.c1S=new A.SU(3,"animated")
B.vf=new A.To(0,"none")
B.c4p=new A.To(1,"partial")
B.c4q=new A.To(2,"full")
B.of=new A.To(3,"finish")})();(function staticFields(){$.wm=C.cR()
$.cA1=null
$.cLA=!1
$.cLB=C.b([A.cBQ(),A.dn1(),A.dn6(),A.dn7(),A.dn8(),A.dn9(),A.dna(),A.dnb(),A.dnc(),A.dnd(),A.dn2(),A.dn3(),A.dn4(),A.dn5(),A.cBQ(),A.cBQ()],C.T("D<y(rk,y,y)>"))
$.iq=null
$.cGi=C.cR()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dsy","cU7",()=>A.czJ(B.rB,B.Mp,257,286,15))
x($,"dsx","cU6",()=>A.czJ(B.Q5,B.rw,0,30,15))
x($,"dsw","cU5",()=>A.czJ(null,B.aHY,0,19,7))
x($,"dp2","cS8",()=>A.alM(B.bkd))
x($,"dp1","cS7",()=>A.alM(B.b7i))
x($,"dwe","cuU",()=>{var v=null,u="ISOSpeed"
return C.H([11,A.b7("ProcessingSoftware",B.ci,v),254,A.b7("SubfileType",B.ds,1),255,A.b7("OldSubfileType",B.ds,1),256,A.b7("ImageWidth",B.ds,1),257,A.b7("ImageLength",B.ds,1),258,A.b7("BitsPerSample",B.c_,1),259,A.b7("Compression",B.c_,1),262,A.b7("PhotometricInterpretation",B.c_,1),263,A.b7("Thresholding",B.c_,1),264,A.b7("CellWidth",B.c_,1),265,A.b7("CellLength",B.c_,1),266,A.b7("FillOrder",B.c_,1),269,A.b7("DocumentName",B.ci,v),270,A.b7("ImageDescription",B.ci,v),271,A.b7("Make",B.ci,v),272,A.b7("Model",B.ci,v),273,A.b7("StripOffsets",B.ds,v),274,A.b7("Orientation",B.c_,1),277,A.b7("SamplesPerPixel",B.c_,1),278,A.b7("RowsPerStrip",B.ds,1),279,A.b7("StripByteCounts",B.ds,1),280,A.b7("MinSampleValue",B.c_,1),281,A.b7("MaxSampleValue",B.c_,1),282,A.b7("XResolution",B.eA,1),283,A.b7("YResolution",B.eA,1),284,A.b7("PlanarConfiguration",B.c_,1),285,A.b7("PageName",B.ci,v),286,A.b7("XPosition",B.eA,1),287,A.b7("YPosition",B.eA,1),290,A.b7("GrayResponseUnit",B.c_,1),291,A.b7("GrayResponseCurve",B.az,v),292,A.b7("T4Options",B.az,v),293,A.b7("T6Options",B.az,v),296,A.b7("ResolutionUnit",B.c_,1),297,A.b7("PageNumber",B.c_,2),300,A.b7("ColorResponseUnit",B.az,v),301,A.b7("TransferFunction",B.c_,768),305,A.b7("Software",B.ci,v),306,A.b7("DateTime",B.ci,v),315,A.b7("Artist",B.ci,v),316,A.b7("HostComputer",B.ci,v),317,A.b7("Predictor",B.c_,1),318,A.b7("WhitePoint",B.eA,2),319,A.b7("PrimaryChromaticities",B.eA,6),320,A.b7("ColorMap",B.c_,v),321,A.b7("HalftoneHints",B.c_,2),322,A.b7("TileWidth",B.ds,1),323,A.b7("TileLength",B.ds,1),324,A.b7("TileOffsets",B.ds,v),325,A.b7("TileByteCounts",B.az,v),326,A.b7("BadFaxLines",B.az,v),327,A.b7("CleanFaxData",B.az,v),328,A.b7("ConsecutiveBadFaxLines",B.az,v),332,A.b7("InkSet",B.az,v),333,A.b7("InkNames",B.az,v),334,A.b7("NumberofInks",B.az,v),336,A.b7("DotRange",B.az,v),337,A.b7("TargetPrinter",B.ci,v),338,A.b7("ExtraSamples",B.az,v),339,A.b7("SampleFormat",B.c_,1),340,A.b7("SMinSampleValue",B.az,v),341,A.b7("SMaxSampleValue",B.az,v),342,A.b7("TransferRange",B.az,v),343,A.b7("ClipPath",B.az,v),512,A.b7("JPEGProc",B.az,v),513,A.b7("JPEGInterchangeFormat",B.az,v),514,A.b7("JPEGInterchangeFormatLength",B.az,v),529,A.b7("YCbCrCoefficients",B.eA,3),530,A.b7("YCbCrSubSampling",B.c_,1),531,A.b7("YCbCrPositioning",B.c_,1),532,A.b7("ReferenceBlackWhite",B.eA,6),700,A.b7("ApplicationNotes",B.c_,1),18246,A.b7("Rating",B.c_,1),33421,A.b7("CFARepeatPatternDim",B.az,v),33422,A.b7("CFAPattern",B.az,v),33423,A.b7("BatteryLevel",B.az,v),33432,A.b7("Copyright",B.ci,v),33434,A.b7("ExposureTime",B.eA,1),33437,A.b7("FNumber",B.eA,v),33723,A.b7("IPTC-NAA",B.ds,1),34665,A.b7("ExifOffset",B.az,v),34675,A.b7("InterColorProfile",B.az,v),34850,A.b7("ExposureProgram",B.c_,1),34852,A.b7("SpectralSensitivity",B.ci,v),34853,A.b7("GPSOffset",B.az,v),34855,A.b7(u,B.ds,1),34856,A.b7("OECF",B.az,v),34864,A.b7("SensitivityType",B.c_,1),34866,A.b7("RecommendedExposureIndex",B.ds,1),34867,A.b7(u,B.ds,1),36864,A.b7("ExifVersion",B.i0,v),36867,A.b7("DateTimeOriginal",B.ci,v),36868,A.b7("DateTimeDigitized",B.ci,v),36880,A.b7("OffsetTime",B.ci,v),36881,A.b7("OffsetTimeOriginal",B.ci,v),36882,A.b7("OffsetTimeDigitized",B.ci,v),37121,A.b7("ComponentsConfiguration",B.i0,v),37122,A.b7("CompressedBitsPerPixel",B.az,v),37377,A.b7("ShutterSpeedValue",B.az,v),37378,A.b7("ApertureValue",B.az,v),37379,A.b7("BrightnessValue",B.az,v),37380,A.b7("ExposureBiasValue",B.az,v),37381,A.b7("MaxApertureValue",B.az,v),37382,A.b7("SubjectDistance",B.az,v),37383,A.b7("MeteringMode",B.az,v),37384,A.b7("LightSource",B.az,v),37385,A.b7("Flash",B.az,v),37386,A.b7("FocalLength",B.az,v),37396,A.b7("SubjectArea",B.az,v),37500,A.b7("MakerNote",B.i0,v),37510,A.b7("UserComment",B.i0,v),37520,A.b7("SubSecTime",B.az,v),37521,A.b7("SubSecTimeOriginal",B.az,v),37522,A.b7("SubSecTimeDigitized",B.az,v),40091,A.b7("XPTitle",B.az,v),40092,A.b7("XPComment",B.az,v),40093,A.b7("XPAuthor",B.az,v),40094,A.b7("XPKeywords",B.az,v),40095,A.b7("XPSubject",B.az,v),40960,A.b7("FlashPixVersion",B.az,v),40961,A.b7("ColorSpace",B.c_,1),40962,A.b7("ExifImageWidth",B.c_,1),40963,A.b7("ExifImageLength",B.c_,1),40964,A.b7("RelatedSoundFile",B.az,v),40965,A.b7("InteroperabilityOffset",B.az,v),41483,A.b7("FlashEnergy",B.az,v),41484,A.b7("SpatialFrequencyResponse",B.az,v),41486,A.b7("FocalPlaneXResolution",B.az,v),41487,A.b7("FocalPlaneYResolution",B.az,v),41488,A.b7("FocalPlaneResolutionUnit",B.az,v),41492,A.b7("SubjectLocation",B.az,v),41493,A.b7("ExposureIndex",B.az,v),41495,A.b7("SensingMethod",B.az,v),41728,A.b7("FileSource",B.az,v),41729,A.b7("SceneType",B.az,v),41730,A.b7("CVAPattern",B.az,v),41985,A.b7("CustomRendered",B.az,v),41986,A.b7("ExposureMode",B.az,v),41987,A.b7("WhiteBalance",B.az,v),41988,A.b7("DigitalZoomRatio",B.az,v),41989,A.b7("FocalLengthIn35mmFilm",B.az,v),41990,A.b7("SceneCaptureType",B.az,v),41991,A.b7("GainControl",B.az,v),41992,A.b7("Contrast",B.az,v),41993,A.b7("Saturation",B.az,v),41994,A.b7("Sharpness",B.az,v),41995,A.b7("DeviceSettingDescription",B.az,v),41996,A.b7("SubjectDistanceRange",B.az,v),42016,A.b7("ImageUniqueID",B.az,v),42032,A.b7("CameraOwnerName",B.ci,v),42033,A.b7("BodySerialNumber",B.ci,v),42034,A.b7("LensSpecification",B.az,v),42035,A.b7("LensMake",B.ci,v),42036,A.b7("LensModel",B.ci,v),42037,A.b7("LensSerialNumber",B.ci,v),42240,A.b7("Gamma",B.eA,1),50341,A.b7("PrintIM",B.az,v),59932,A.b7("Padding",B.az,v),59933,A.b7("OffsetSchema",B.az,v),65e3,A.b7("OwnerName",B.ci,v),65001,A.b7("SerialNumber",B.ci,v)],y.p,C.T("ajN"))})
w($,"drH","aQ2",()=>C.Ji(511))
w($,"drI","cuF",()=>C.Ji(511))
w($,"drK","cuG",()=>A.cIt(2041))
w($,"drL","cuH",()=>A.cIt(225))
w($,"drJ","qo",()=>C.Ji(766))
x($,"dqk","cSR",()=>A.cH8(0,0,0))
x($,"dt1","pd",()=>C.Ji(1))
x($,"dt2","qq",()=>A.d1V(D.T.gal($.pd()),0,null))
x($,"dsV","pc",()=>A.d3H(1))
x($,"dsW","qp",()=>J.cWE(D.dx.gal($.pc()),0,null))
x($,"dsX","ik",()=>C.d3K(1))
x($,"dsZ","lY",()=>J.cv4(D.cu.gal($.ik()),0,null))
x($,"dsY","FI",()=>A.d0x(D.cu.gal($.ik())))
x($,"dsS","aQ5",()=>C.cxw(1))
x($,"dsT","cuJ",()=>A.cLi(D.df.gal($.aQ5()),0))
x($,"dsQ","cCs",()=>C.bbT(1))
x($,"dsR","cUn",()=>A.cLi(D.hn.gal($.cCs()),0))
x($,"dt_","cCt",()=>A.d8d(1))
x($,"dt0","cUp",()=>{var v=$.cCt()
return A.d0y(v.gal(v))})})()};
(a=>{a["++o1RE2PHBhNqZHe539WztyJmyM="]=a.current})($__dart_deferred_initializers__);