((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
ajK(d){var x=new A.b_H()
x.aEM(d)
return x},
b_H:function b_H(){this.a=$
this.b=0
this.c=2147483647},
bn3:function bn3(){},
cln:function cln(){},
bn4:function bn4(){},
clo:function clo(){},
cX6(d,e,f,g){var x=A.cxS(),w=A.cxS(),v=A.cxS(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aSk(d,f,x,w,v,u,t,s)
x.aKN(e,g)
x.aKM(B.nK)
return x},
cDe(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cxS(){return new A.bMv()},
d7s(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.d7t(r,s)
v&2&&C.I(d)
d[t]=r}},
d7t(d,e){var x,w=0
do{x=A.pO(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.pO(w,1)},
cK5(d){return d<256?B.Ni[d]:B.Ni[256+A.pO(d,7)]},
cy9(d,e,f,g,h){return new A.cfq(d,e,f,g,h)},
pO(d,e){if(d>=0)return D.i.mN(d,e)
else return D.i.mN(d,e)+D.i.eg(2,(~e>>>0)+65536&65535)},
Sb:function Sb(d,e){this.a=d
this.b=e},
aSk:function aSk(d,e,f,g,h,i,j,k){var _=this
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
_.ak=_.aq=_.a7=_.a5=_.D=_.bv=_.bO=_.y2=_.y1=_.xr=$},
t1:function t1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bMv:function bMv(){this.c=this.b=this.a=$},
cfq:function cfq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0M:function b0M(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bn2:function bn2(){},
aw8:function aw8(){},
adt:function adt(d,e){this.a=d
this.b=e},
ako(d,e,f,g){var x,w,v=new A.b0S(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.ct(d))
x=J.dR(D.V.gan(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b0S:function b0S(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b0T:function b0T(){},
cwb(d,e){var x=e==null?32768:e
return new A.aoe(new Uint8Array(x),d)},
aoe:function aoe(d,e){this.b=0
this.c=d
this.a=e},
b8H:function b8H(){},
aPT:function aPT(d,e){this.a=d
this.b=e},
im:function im(d){this.a=-1
this.b=d},
MV:function MV(d){this.a=d},
MW:function MW(d){this.a=d},
MX:function MX(d){this.a=d},
MY:function MY(d){this.a=d},
MZ:function MZ(d){this.a=d},
N_:function N_(d){this.a=d},
N1:function N1(d,e){this.a=d
this.b=e},
N2:function N2(d){this.a=d},
N3:function N3(d,e){this.a=d
this.b=e},
N4:function N4(d){this.a=d},
N5:function N5(d,e){this.a=d
this.b=e},
cW0(d,e,f,g){var x=new A.FD(new Uint8Array(4))
x.aEB(d,e,f,g)
return x},
y0:function y0(d){this.a=d},
aej:function aej(d){this.a=d},
FD:function FD(d){this.a=d},
aLu(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.Zn.h(0,f)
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
case 1:return D.k.I(D.k.aB(d,0,1)*3)
case 2:return D.k.I(D.k.aB(d,0,1)*15)
case 3:return D.k.I(D.k.aB(d,0,1)*255)
case 4:return D.k.I(D.k.aB(d,0,1)*65535)
case 5:return D.k.I(D.k.aB(d,0,1)*4294967295)
case 6:return D.k.I(d<0?D.k.aB(d,-1,1)*128:D.k.aB(d,-1,1)*127)
case 7:return D.k.I(d<0?D.k.aB(d,-1,1)*32768:D.k.aB(d,-1,1)*32767)
case 8:return D.k.I(d<0?D.k.aB(d,-1,1)*2147483648:D.k.aB(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
n5:function n5(d,e){this.a=d
this.b=e},
adc:function adc(d,e){this.a=d
this.b=e},
Xj(d){var x=new A.NT(C.P(y.N,y.P))
x.aEN(d)
return x},
cv1(d){var x=new A.NT(C.P(y.N,y.P))
x.mG(0,d)
return x},
NT:function NT(d){this.a=d},
azU:function azU(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.ahI(d,e)},
ahI:function ahI(d,e){this.a=d
this.b=e},
tM:function tM(d){this.a=d},
b_W:function b_W(d){this.a=d},
cF0(d){var x=new A.qh(C.P(y.p,y.r),new A.tM(C.P(y.N,y.P)))
x.b8d(d)
return x},
qh:function qh(d,e){this.a=d
this.b=e},
b_X:function b_X(d){this.a=d},
b_Y:function b_Y(d){this.a=d},
cF7(d,e){var x=new A.Hi(new Uint16Array(e))
x.aES(d,e)
return x},
cF2(d,e){var x=new A.w_(new Uint32Array(e))
x.aEP(d,e)
return x},
cF3(d,e){var x,w=J.hi(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Q8(d.aa(),d.aa())
return new A.He(w)},
cF6(d,e){var x=new A.Hh(new Int16Array(e))
x.aER(d,e)
return x},
cF4(d,e){var x=new A.Hf(new Int32Array(e))
x.aEQ(d,e)
return x},
cF5(d,e){var x,w,v,u,t=J.hi(e,y.i)
for(x=0;x<e;++x){w=d.aa()
v=$.i1()
v.$flags&2&&C.I(v)
v[0]=w
w=$.lJ()
u=w[0]
v[0]=d.aa()
t[x]=new A.Q8(u,w[0])}return new A.Hg(t)},
cF8(d,e){var x=new A.Or(new Float32Array(e))
x.aET(d,e)
return x},
cF1(d,e){var x=new A.Oq(new Float64Array(e))
x.aEO(d,e)
return x},
n8:function n8(d,e){this.a=d
this.b=e},
km:function km(){},
yF:function yF(d){this.a=d},
Hd:function Hd(d){this.a=d},
Hi:function Hi(d){this.a=d},
w_:function w_(d){this.a=d},
He:function He(d){this.a=d},
BW:function BW(d){this.a=d},
Hh:function Hh(d){this.a=d},
Hf:function Hf(d){this.a=d},
Hg:function Hg(d){this.a=d},
Or:function Or(d){this.a=d},
Oq:function Oq(d){this.a=d},
Os:function Os(d){this.a=d},
cCc(d){var x,w,v=new A.aOF()
if(!A.cu9(d))C.aJ(A.cl("Not a bitmap file."))
d.d+=2
x=d.aa()
w=$.i1()
w.$flags&2&&C.I(w)
w[0]=x
x=$.lJ()
d.d+=4
w[0]=d.aa()
v.b=x[0]
return v},
cu9(d){if(d.c-d.d<2)return!1
return A.cB(d,null,0).au()===19778},
cV3(d,e){var x,w,v,u,t=e==null?A.cCc(d):e,s=d.d,r=d.aa(),q=d.aa(),p=$.i1()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lJ()
x=q[0]
p[0]=d.aa()
q=q[0]
w=d.au()
v=d.au()
u=B.Ri[d.aa()]
d.aa()
p[0]=d.aa()
p[0]=d.aa()
p=d.aa()
d.aa()
s=new A.Fg(t,x,q,r,w,v,u,p,s)
s.a6n(d,e)
return s},
mb:function mb(d,e){this.a=d
this.b=e},
aOF:function aOF(){this.b=$},
Fg:function Fg(d,e,f,g,h,i,j,k,l){var _=this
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
Vs:function Vs(d){this.a=$
this.b=null
this.c=d},
aOE:function aOE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aSu:function aSu(d){this.a=$
this.b=null
this.c=d},
aS3:function aS3(){},
aS7:function aS7(){},
ahQ:function ahQ(d){this.c=d},
akr:function akr(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
NY:function NY(d,e){this.a=d
this.b=e},
Gn:function Gn(d,e){this.a=d
this.b=e},
ahR:function ahR(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cDW(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b0Y(f,e)
case 2:return new A.akt(f,g==null?1:g,e)
case 3:return new A.akt(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b0W(f,x,e)
w.aEX(e,f,x)
return w
case 5:return new A.b0X(f,g==null?16:g,e)
case 6:return new A.akr(f,g==null?32:g,!1,e)
case 7:return new A.akr(f,g==null?32:g,!0,e)
default:throw C.t(A.cl("Invalid compression type: "+d.k(0)))}},
tC:function tC(d,e){this.a=d
this.b=e},
aVH:function aVH(){},
b0V:function b0V(){},
cYl(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cl("Incomplete huffman data"))
return}x=d.d
w=d.aa()
v=d.aa()
d.d+=4
u=d.aa()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cl("Invalid huffman table size"))
d.d+=4
s=C.c6(65537,0,!1,y.p)
r=J.k6(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ahS()
A.cYm(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cl("Error in header for Huffman-encoded data (invalid number of bits)."))
A.cYi(s,w,v,r)
A.cYk(s,r,d,u,v,g,f)},
cYk(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.c([0,0],y.t),n=f.d+D.i.b6(g+7,8)
for(x=0;f.d<n;){A.cv3(o,f)
for(;w=o[1],w>=14;){v=e[D.i.mN(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cv4(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cl(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cv3(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.mN(o[0],w)&D.i.eg(1,s)-1)>>>0){o[1]=w
r=A.cv4(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cl(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.ex(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cv4(v.b,h,o,f,j,x,i)}else throw C.t(A.cl(p))}if(x!==i)throw C.t(A.cl("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cv4(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cv3(f,g)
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
cYi(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ib(u,t)!==0)throw C.t(A.cl(n))
if(t>14){s=g[D.i.fO(u,t-14)]
if(s.a!==0)throw C.t(A.cl(n))
v=++s.b
r=s.c
if(r!=null){v=C.c6(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.c([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.ex(u,v)
for(p=D.i.ex(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cl(n))
s.a=t
s.b=e}}}},
cYm(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.c([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cl(s))
w=A.cDX(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cl(s))
v=A.cDX(8,p,d)+6
if(f+v>x)throw C.t(A.cl(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cl(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.cYj(h)},
cYj(d){var x,w,v,u,t,s=C.c6(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cv3(d,e){d[0]=((d[0]<<8|e.cs())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cDX(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.mN(e[0],x)&D.i.eg(1,d)-1)>>>0},
ahS:function ahS(){this.b=this.a=0
this.c=null},
cYn(d){var x=new A.ahT(C.c([],y.m))
x.a6p(d)
return x},
cYo(d){var x=A.d8(d,!1,null,0)
if(x.aa()!==20000630)return!1
if(x.cs()!==2)return!1
if((x.q1()&4294967289)>>>0!==0)return!1
return!0},
ahT:function ahT(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cFr(d,e,f){var x=new A.aks(d,C.c([],y.Q),C.P(y.N,y.n),B.ER,e)
x.aEG(d,e,f)
return x},
Xp:function Xp(){},
aVJ:function aVJ(d,e){this.a=d
this.b=e},
aks:function aks(d,e,f,g,h){var _=this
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
b0W:function b0W(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aE2:function aE2(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b0X:function b0X(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b0Y:function b0Y(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
akt:function akt(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aVI:function aVI(){this.a=null},
cEE(d){var x=new Uint8Array(d*3)
return new A.Yb(A.cZg(d),d,null,new A.u8(x,d,3))},
cZf(d){return new A.Yb(d.a,d.b,d.c,A.cGS(d.d))},
cZg(d){var x
for(x=1;x<=8;++x)if(D.i.eg(1,x)>=d)return x
return 0},
Yb:function Yb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Yc:function Yc(){},
aku:function aku(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
aj3:function aj3(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
aZ7:function aZ7(){var _=this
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
cEX(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.amn[x]===B.Fx)return null
w=d.au()
v=J.hi(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.ak1(d.aa(),d.aa())}return new A.b_T(w,v)},
Om:function Om(d,e){this.a=d
this.b=e},
b_T:function b_T(d,e){this.d=d
this.e=e},
ak1:function ak1(d,e){this.d=d
this.e=e},
b_S:function b_S(d,e,f,g,h,i,j,k,l){var _=this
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
ak0:function ak0(){this.b=this.a=null},
aep:function aep(d,e,f){this.e=d
this.f=e
this.r=f},
H_:function H_(){},
H0:function H0(d){this.a=d},
Yu:function Yu(d){this.a=d},
b1j:function b1j(){this.d=null},
Cj:function Cj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b1m(){var x=C.c6(4,null,!1,y.a7),w=C.c([],y.j),v=y.bT,u=J.w9(0,v)
v=J.w9(0,v)
return new A.b1l(new A.NT(C.P(y.N,y.P)),x,w,u,v,C.c([],y.E))},
b1l:function b1l(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b1n:function b1n(d,e){this.a=d
this.b=e},
SG:function SG(d){this.a=d
this.b=0},
akD:function akD(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b1p:function b1p(){this.b=this.a=0},
b1q:function b1q(){this.r=this.f=$},
akE:function akE(d,e,f,g,h,i,j,k){var _=this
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
P2:function P2(){},
PS:function PS(d,e){this.a=d
this.b=e},
a09:function a09(d,e){this.a=d
this.b=e},
a0b:function a0b(){},
akv:function akv(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cvL(){var x=y.N
return new A.b0Z(C.P(x,x),C.c([],y.d),C.c([],y.t))},
CS:function CS(d,e){this.a=d
this.b=e},
baJ:function baJ(){},
b0Z:function b0Z(d,e,f){var _=this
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
a0a:function a0a(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
CT:function CT(d,e){this.a=d
this.b=e},
J7:function J7(d){this.b=this.a=0
this.e=d},
baK:function baK(d){this.b=this.a=null
this.c=d},
baL:function baL(){},
apr:function apr(){this.a=null},
aps:function aps(){this.a=null},
wG:function wG(){},
apu:function apu(){this.a=null},
apv:function apv(){this.a=null},
apy:function apy(){this.a=null},
apz:function apz(){this.a=null},
a0o:function a0o(d){this.b=d},
apx:function apx(){this.c=null},
bbt:function bbt(){var _=this
_.w=_.r=_.f=_.e=$},
Q_:function Q_(d){this.a=d
this.c=null},
cwz(d){var x=new A.bbv(C.P(y.p,y.a2))
x.aFc(d)
return x},
cwD(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.I(D.k.aB((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bbw(d,e){if(e===0)return 0
return D.i.I(D.i.aB(D.k.I(255*(1-(1-d/255)/(e/255))),0,255))},
bby(d,e){return D.i.I(D.i.aB(d+e-255,0,255))},
cwF(d,e){return D.i.I(D.i.aB(255-(255-e)*(255-d),0,255))},
bbx(d,e){if(e===255)return 255
return D.k.I(D.k.aB(d/255/(1-e/255)*255,0,255))},
cwG(d,e){var x=d/255,w=e/255,v=1-w
return D.k.ae(255*(v*w*x+w*(1-v*(1-x))))},
cwB(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.ae(510*x*w)
else return D.k.ae(255*(1-2*(1-x)*(1-w)))},
cwH(d,e){if(e<128)return A.bbw(d,2*e)
else return A.bbx(d,2*(e-128))},
cwC(d,e){var x
if(e<128)return A.bby(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cwE(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cwA(d,e){return D.k.ae(e+d-2*e*d/255)},
pr(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cHr(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.P(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a8)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.i8(b2,b2,B.aJ,0,B.bQ,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cl("PSD: unsupported bit depth: "+C.F(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.gad(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.A();){j=x.gU(x)
n+=t
switch(b4){case B.a35:j.saA(0,A.pr(r.c,n,t))
j.saM(A.pr(q.c,n,t))
j.saN(0,A.pr(p.c,n,t))
j.saJ(0,v?A.pr(o.c,n,t):255)
if(j.gaJ(j)!==0){j.saA(0,(j.gaA(j)+j.gaJ(j)-255)*255/j.gaJ(j))
j.saM((j.gaM()+j.gaJ(j)-255)*255/j.gaJ(j))
j.saN(0,(j.gaN(j)+j.gaJ(j)-255)*255/j.gaJ(j))}break
case B.a37:i=A.pr(r.c,n,t)
h=A.pr(q.c,n,t)
g=A.pr(p.c,n,t)
f=v?A.pr(o.c,n,t):255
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
j.saA(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saJ(0,f)
break
case B.a34:a8=A.pr(r.c,n,t)
f=k?A.pr(o.c,n,t):255
j.saA(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saJ(0,f)
break
case B.a36:a9=A.pr(r.c,n,t)
b0=A.pr(q.c,n,t)
e=A.pr(p.c,n,t)
b1=A.pr(b3.h(0,l?-1:3).c,n,t)
f=m?A.pr(o.c,n,t):255
a7=A.cMz(255-a9,255-b0,255-e,255-b1)
j.saA(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saJ(0,f)
break
default:throw C.t(A.cl("Unhandled color mode: "+C.F(b4)))}}return s},
uf:function uf(d,e){this.a=d
this.b=e},
bbv:function bbv(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
apt:function apt(){},
apw:function apw(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d2B(d,e){var x,w
switch(d){case"lsct":x=new A.apx()
w=e.c-e.d
e.aa()
if(w>=12){if(e.iF(4)!=="8BIM")C.aJ(A.cl("Invalid key in layer additional data"))
x.c=e.iF(4)}if(w>=16)e.aa()
return x
default:return new A.a0o(e)}},
Q0:function Q0(){},
bbu:function bbu(){this.a=null},
a0q:function a0q(){},
ug:function ug(d,e,f){this.a=d
this.b=e
this.c=f},
lu:function lu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0p:function a0p(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
Q1:function Q1(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
apA:function apA(){this.y=this.b=this.a=0},
zj(d,e){return(B.r8[d>>>8]<<17|B.r8[e>>>8]<<16|B.r8[d&255]<<1|B.r8[e&255])>>>0},
rx:function rx(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bbA:function bbA(){this.b=this.a=null},
atf:function atf(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
or:function or(d,e){this.a=d
this.b=e},
bkg:function bkg(){this.a=null
this.b=$},
bks:function bks(d){this.a=d
this.c=this.b=0},
ath:function ath(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cxd(d,e,f){var x=new A.bku(e,d),w=y.s
x.e=C.c6(e,null,!1,w)
x.f=C.c6(e,null,!1,w)
return x},
bku:function bku(d,e){var _=this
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
ati:function ati(d,e,f,g){var _=this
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
KC:function KC(d,e){this.a=d
this.b=e},
kZ:function kZ(d,e){this.a=d
this.b=e},
rO:function rO(d,e){this.a=d
this.b=e},
bkv:function bkv(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cG3(){return new A.b35(new Uint8Array(4096))},
b35:function b35(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bkt:function bkt(){this.b=this.a=null
this.c=$},
cxv(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c6(8,null,!1,y.ak),s=C.c6(4,null,!1,y.Z)
return new A.blJ(d,e,new A.blP(),new A.blT(),new A.blL(x,w),new A.blV(v,u),t,s,new Uint8Array(4))},
cJs(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
blJ:function blJ(d,e,f,g,h,i,j,k,l){var _=this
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
_.aq=$},
blW:function blW(){},
cJp(d){var x=new A.a3I(d)
x.b=254
x.c=0
x.d=-8
return x},
a3I:function a3I(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
f5(d,e,f){return D.i.k_(D.i.Y(d+2*e+f+2,2),32)},
d5L(d){var x,w=C.c([A.f5(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.f5(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.f5(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.f5(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xf(x*32,4,w)},
d5D(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cB(d,null,0),r=s.JZ(),q=A.f5(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JZ()
r=A.f5(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.JZ()
q=A.f5(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.JZ()
r=A.f5(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
d5B(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.v1(v,u,u+4,x)}},
cxw(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.pT()[v+J.K(d.a,d.d+(-32+u))]
J.cz(d.a,d.d+(x+u),t)}x+=32}},
d5J(d){A.cxw(d,4)},
d5K(d){A.cxw(d,8)},
d5I(d){A.cxw(d,16)},
d5H(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
d.m(0,96,A.f5(v,u,t))
x=A.f5(w,v,u)
d.m(0,97,x)
d.m(0,64,x)
x=A.f5(s,w,v)
d.m(0,98,x)
d.m(0,65,x)
d.m(0,32,x)
x=A.f5(r,s,w)
d.m(0,99,x)
d.m(0,66,x)
d.m(0,33,x)
d.m(0,0,x)
x=A.f5(q,r,s)
d.m(0,67,x)
d.m(0,34,x)
d.m(0,1,x)
x=A.f5(p,q,r)
d.m(0,35,x)
d.m(0,2,x)
d.m(0,3,A.f5(o,p,q))},
d5G(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,A.f5(w,v,u))
x=A.f5(v,u,t)
d.m(0,32,x)
d.m(0,1,x)
x=A.f5(u,t,s)
d.m(0,64,x)
d.m(0,33,x)
d.m(0,2,x)
x=A.f5(t,s,r)
d.m(0,96,x)
d.m(0,65,x)
d.m(0,34,x)
d.m(0,3,x)
x=A.f5(s,r,q)
d.m(0,97,x)
d.m(0,66,x)
d.m(0,35,x)
x=A.f5(r,q,p)
d.m(0,98,x)
d.m(0,67,x)
d.m(0,99,A.f5(q,p,p))},
d5N(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.k_(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.k_(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.k_(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.k_(D.i.Y(r+q+1,1),32))
d.m(0,96,A.f5(v,w,x))
d.m(0,64,A.f5(w,x,u))
p=A.f5(x,u,t)
d.m(0,97,p)
d.m(0,32,p)
p=A.f5(u,t,s)
d.m(0,98,p)
d.m(0,33,p)
p=A.f5(t,s,r)
d.m(0,99,p)
d.m(0,34,p)
d.m(0,35,A.f5(s,r,q))},
d5M(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,D.i.k_(D.i.Y(w+v+1,1),32))
x=D.i.k_(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.k_(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.k_(D.i.Y(t+s+1,1),32)
d.m(0,66,x)
d.m(0,3,x)
d.m(0,32,A.f5(w,v,u))
x=A.f5(v,u,t)
d.m(0,96,x)
d.m(0,33,x)
x=A.f5(u,t,s)
d.m(0,97,x)
d.m(0,34,x)
x=A.f5(t,s,r)
d.m(0,98,x)
d.m(0,35,x)
d.m(0,67,A.f5(s,r,q))
d.m(0,99,A.f5(r,q,p))},
d5E(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.k_(D.i.Y(w+v+1,1),32))
x=D.i.k_(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.k_(D.i.Y(u+t+1,1),32)
d.m(0,64,x)
d.m(0,34,x)
d.m(0,1,A.f5(w,v,u))
x=A.f5(v,u,t)
d.m(0,33,x)
d.m(0,3,x)
x=A.f5(u,t,t)
d.m(0,65,x)
d.m(0,35,x)
d.m(0,99,t)
d.m(0,98,t)
d.m(0,97,t)
d.m(0,96,t)
d.m(0,66,t)
d.m(0,67,t)},
d5C(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.k_(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.k_(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.k_(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.k_(D.i.Y(u+v+1,1),32))
d.m(0,3,A.f5(s,r,q))
d.m(0,2,A.f5(t,s,r))
p=A.f5(x,t,s)
d.m(0,35,p)
d.m(0,1,p)
p=A.f5(w,x,t)
d.m(0,67,p)
d.m(0,33,p)
p=A.f5(v,w,x)
d.m(0,99,p)
d.m(0,65,p)
d.m(0,97,A.f5(u,v,w))},
d5Y(d){var x
for(x=0;x<16;++x)d.pV(x*32,16,d,-32)},
d5W(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v1(u,t,t+16,v)
x+=32}},
blN(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.v1(w,v,v+16,d)}},
d5O(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.blN(D.i.Y(x,5),d)},
d5Q(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.blN(D.i.Y(x,4),d)},
d5P(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.blN(D.i.Y(x,4),d)},
d5R(d){A.blN(128,d)},
d5Z(d){var x
for(x=0;x<8;++x)d.pV(x*32,8,d,-32)},
d5X(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.v1(u,t,t+8,v)
x+=32}},
blO(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.v1(w,v,v+8,d)}},
d5S(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.blO(D.i.Y(x,4),d)},
d5T(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.blO(D.i.Y(x,3),d)},
d5U(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.blO(D.i.Y(x,3),d)},
d5V(d){A.blO(128,d)},
DN(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
blM(d,e,f,g,h){A.DN(d,0,0,e,f+g)
A.DN(d,0,1,e,f+h)
A.DN(d,0,2,e,f-h)
A.DN(d,0,3,e,f-g)},
d5F(){var x,w,v,u
if(!$.cJq){for(x=-255;x<=255;++x){w=$.aMc()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cte()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.ctf()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.ctg()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.pT()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cJq=!0}},
blK:function blK(){},
d5A(){var x,w=J.k6(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a3H(w)},
d6d(){var x,w,v,u,t=new Uint8Array(3),s=J.k6(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.k6(8,x)
for(u=0;u<8;++u)v[u]=A.d5A()
s[w]=v}D.V.j6(t,0,3,255)
return new A.blU(t,s)},
blP:function blP(){this.d=$},
blT:function blT(){},
blV:function blV(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a3H:function a3H(d){this.a=d},
blU:function blU(d,e){this.a=d
this.b=e},
blL:function blL(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
KO:function KO(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
atV:function atV(){this.b=this.a=0},
atX:function atX(d,e,f){this.a=d
this.b=e
this.c=f},
atW:function atW(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
atY:function atY(d,e,f){this.a=d
this.b=e
this.c=f},
cxx(d,e){var x,w=C.c([],y.A),v=C.c([],y.F),u=new Uint32Array(2),t=new A.atT(d,u)
u=t.d=J.dR(D.ct.gan(u),0,null)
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
return new A.a3J(t,e,w,v)},
DO(d,e){return D.i.Y(d+D.i.eg(1,e)-1,e)},
a3J:function a3J(d,e,f,g){var _=this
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
akw:function akw(d,e,f,g){var _=this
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
atT:function atT(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
blQ:function blQ(d,e){this.a=d
this.b=e},
blR(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
zX(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
KQ(d){if(d<0)return 0
if(d>255)return 255
return d},
blS(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
d6_(d,e,f){return 4278190080},
d60(d,e,f){return e},
d65(d,e,f){return d[f]},
d66(d,e,f){return d[f+1]},
d67(d,e,f){return d[f-1]},
d68(d,e,f){var x=d[f]
return A.zX(A.zX(e,d[f+1]),x)},
d69(d,e,f){return A.zX(e,d[f-1])},
d6a(d,e,f){return A.zX(e,d[f])},
d6b(d,e,f){return A.zX(d[f-1],d[f])},
d6c(d,e,f){return A.zX(d[f],d[f+1])},
d61(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.zX(A.zX(e,x),A.zX(w,v))},
d62(d,e,f){var x=d[f],w=d[f-1]
return A.blS(x>>>24,e>>>24,w>>>24)+A.blS(x>>>16&255,e>>>16&255,w>>>16&255)+A.blS(x>>>8&255,e>>>8&255,w>>>8&255)+A.blS(x&255,e&255,w&255)<=0?x:e},
d63(d,e,f){var x=d[f],w=d[f-1]
return(A.KQ((e>>>24)+(x>>>24)-(w>>>24))<<24|A.KQ((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.KQ((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.KQ((e&255)+(x&255)-(w&255)))>>>0},
d64(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.zX(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.KQ(u+D.i.b6(u-(t>>>24),2))<<24|A.KQ(x+D.i.b6(x-(t>>>16&255),2))<<16|A.KQ(w+D.i.b6(w-(t>>>8&255),2))<<8|A.KQ(v+D.i.b6(v-(t&255),2)))>>>0},
KP:function KP(d,e){this.a=d
this.b=e},
atU:function atU(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bmC:function bmC(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a3R:function a3R(){},
akx:function akx(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cET(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.ajL(x,w,new Int16Array(128))
x.ZB(0)
return x},
cZs(){var x,w=J.k6(5,y.x)
for(x=0;x<5;++x)w[x]=A.cET()
return new A.Yi(w)},
ajL:function ajL(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Yi:function Yi(d){this.a=d},
RN:function RN(d,e){this.a=d
this.b=e},
auf:function auf(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
aky:function aky(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
aue:function aue(){this.b=this.a=null},
cEW(d){return new A.Yw(d.a,d.b,D.V.jP(d.c,0))},
b_R:function b_R(d,e){this.a=d
this.b=e},
Yw:function Yw(d,e,f){this.a=d
this.b=e
this.c=f},
i8(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.n9(null,null,null,d,k,h,g,0)
x.gj7().push(x)
x.ac4(o,i,e,f,j,l,m,n,p)
return x},
Ou(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Xj(t)
x=d.c
x=x==null?u:A.cEW(x)
w=d.w
v=d.r
t=new A.n9(u,x,t,u,v,w,d.y,d.z)
t.aEW(d,e,f,g)
return t},
BX(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pt(0,f)
x=d.e
x=x==null?t:A.Xj(x)
w=d.c
w=w==null?t:A.cEW(w)
v=d.w
u=d.r
s=new A.n9(s,w,x,t,u,v,d.y,d.z)
s.aEU(d,e,f)
return s},
aiU:function aiU(d,e){this.a=d
this.b=e},
n9:function n9(d,e,f,g,h,i,j,k){var _=this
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
b0E:function b0E(d,e){this.a=d
this.b=e},
b0D:function b0D(){},
mg:function mg(){},
d_0(d,e,f){return new A.Ox(new Uint16Array(d*e*f),d,e,f)},
Ox:function Ox(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d_1(d,e,f){return new A.Oy(new Float32Array(d*e*f),d,e,f)},
Oy:function Oy(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YC:function YC(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YD:function YD(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YE:function YE(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
YF:function YF(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Oz:function Oz(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
OA:function OA(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
OB:function OB(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d_2(d,e,f){return new A.OC(new Uint32Array(d*e*f),d,e,f)},
OC:function OC(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
OD:function OD(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cFb(d,e,f){return new A.OE(new Uint8Array(d*e*f),null,d,e,f)},
OE:function OE(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
akz:function akz(d,e){this.a=d
this.b=e},
b9g:function b9g(){},
aos:function aos(d,e,f){this.c=d
this.a=e
this.b=f},
aot:function aot(d,e,f){this.c=d
this.a=e
this.b=f},
aou:function aou(d,e,f){this.c=d
this.a=e
this.b=f},
aov:function aov(d,e,f){this.c=d
this.a=e
this.b=f},
aow:function aow(d,e,f){this.c=d
this.a=e
this.b=f},
aox:function aox(d,e,f){this.c=d
this.a=e
this.b=f},
aoz:function aoz(d,e,f){this.c=d
this.a=e
this.b=f},
a_I:function a_I(d,e,f){this.c=d
this.a=e
this.b=f},
cGS(d){return new A.u8(new Uint8Array(C.ct(d.c)),d.a,d.b)},
u8:function u8(d,e,f){this.c=d
this.a=e
this.b=f},
cwj(d){return new A.IT(-1,0,-d.c,d)},
IT:function IT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwk(d){return new A.IU(-1,0,-d.c,d)},
IU:function IU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwl(d){return new A.IV(-1,0,-d.c,d)},
IV:function IV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwm(d){return new A.IW(-1,0,-d.c,d)},
IW:function IW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwn(d){return new A.IX(-1,0,-d.c,d)},
IX:function IX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwo(d){return new A.IY(-1,0,-d.c,d)},
IY:function IY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uc(d,e,f,g,h){d.fU(0,e-1,f)
return new A.bal(d,e,e+g-1,f+h-1)},
bal:function bal(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a03(d){return new A.IZ(-1,0,0,-1,0,d)},
IZ:function IZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cwp(d){return new A.J_(-1,0,-d.c,d)},
J_:function J_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a04(d){return new A.J0(-1,0,0,-2,0,d)},
J0:function J0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cwq(d){return new A.J1(-1,0,-d.c,d)},
J1:function J1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a05(d){return new A.J2(-1,0,0,-(d.c<<2>>>0),d)},
J2:function J2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bam(d){return new A.J3(-1,0,-d.c,d)},
J3:function J3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fb:function fb(){},
dfj(d,e){switch(e.a){case 0:A.aLG(d)
break
case 1:A.dfm(d)
break
case 2:A.dfk(d)
break}return d},
dfm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gj7().length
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
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.fb()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.fb()
j=l.ge_(l)
l.se_(0,k.ge_(k))
k.se_(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dS(m,n,i)
if(l==null)l=new A.fb()
t=u.a
k=t==null?i:t.dS(m,o,i)
if(k==null)k=new A.fb()
j=l.gaA(l)
l.saA(0,k.gaA(k))
k.saA(0,j)
j=l.gaM()
l.saM(k.gaM())
k.saM(j)
j=l.gaN(l)
l.saN(0,k.gaN(k))
k.saN(0,j)
j=l.gaJ(l)
l.saJ(0,k.gaJ(k))
k.saJ(0,j)}}return d},
aLG(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gj7().length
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
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.fb()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.fb()
i=k.ge_(k)
k.se_(0,j.ge_(j))
j.se_(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dS(l,n,h)
if(k==null)k=new A.fb()
t=u.a
j=t==null?h:t.dS(m,n,h)
if(j==null)j=new A.fb()
i=k.gaA(k)
k.saA(0,j.gaA(j))
j.saA(0,i)
i=k.gaM()
k.saM(j.gaM())
j.saM(i)
i=k.gaN(k)
k.saN(0,j.gaN(j))
j.saN(0,i)
i=k.gaJ(k)
k.saJ(0,j.gaJ(j))
j.saJ(0,i)}}return d},
dfk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gj7().length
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
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.fb()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.fb()
h=j.ge_(j)
j.se_(0,i.ge_(i))
i.se_(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dS(k,m,g)
if(j==null)j=new A.fb()
t=u.a
i=t==null?g:t.dS(l,o,g)
if(i==null)i=new A.fb()
h=j.gaA(j)
j.saA(0,i.gaA(i))
i.saA(0,h)
h=j.gaM()
j.saM(i.gaM())
i.saM(h)
h=j.gaN(j)
j.saN(0,i.gaN(i))
i.saN(0,h)
h=j.gaJ(j)
j.saJ(0,i.gaJ(i))
i.saJ(0,h)}}return d},
aXo:function aXo(d,e){this.a=d
this.b=e},
cl(d){return new A.YG(d)},
YG:function YG(d){this.a=d},
d8(d,e,f,g){var x=J.am(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.ml(d,g,Math.min(w,x),g,e)},
cB(d,e,f){var x=d.a,w=d.d,v=J.bM(x),u=e==null?d.c:d.d+f+e
return new A.ml(x,d.b,Math.min(v,u),w+f,d.e)},
ml:function ml(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
qw(d,e){return new A.aod(d,new Uint8Array(e))},
aod:function aod(d,e){this.a=0
this.b=d
this.c=e},
Q8:function Q8(d,e){this.a=d
this.b=e},
cGv(d){return new Int8Array(d)},
d0W(d){return new Uint16Array(d)},
d5t(d){throw C.t(C.bq("Uint64List not supported on the web."))},
d_e(d,e,f){return J.ctH(d,e,f)},
cJ6(d,e){return J.oN(d,e,null)},
cYQ(d){return J.ctE(d,0,null)},
cYR(d){return d.ZU(0,0,null)},
dfw(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ai(x,65521)
w=D.i.ai(w,65521)}return(w<<16|x)>>>0},
xD(d,e){var x,w,v=J.am(d),u=v.gv(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hg[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hg[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hg[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hg[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hg[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hg[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hg[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hg[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hg[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cz7(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc0(0)
if(k==null)k=e.gbP(0)
if(h==null)h=d.gc0(0)<e.gc0(0)?d.gc0(0):e.gc0(0)
if(g==null)g=d.gbP(0)<e.gbP(0)?d.gbP(0):e.gbP(0)
x=f===B.uX
if(!x&&d.goM())d=d.a_C(d.gnZ())
w=k/g
v=l/h
u=y.p
t=J.k6(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.I(s*w)
r=J.k6(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.I(q*v)
if(x)A.da2(e,d,i,j,h,g,r,t,null,B.D4)
else A.d9w(e,d,i,j,h,g,r,t,f,!1,null,B.D4)
return d},
da2(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.fb()
e.tP(f+u,v,x)}},
d9w(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dS(t,s,x)
if(x==null)x=new A.fb()
A.df_(e,f+u,v,x,null,l,!1,n,o)}},
df_(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.anX(a6,a7))return a5
if(b0===B.uX||a5.goM())if(a5.anX(a6,a7)){a5.mM(a6,a7).hF(0,a8)
return a5}x=a8.ghQ()
w=a8.ghE()
v=a8.ghL()
u=a8.gv(a8)<4?1:a8.ghV()
t=a9==null?u:a9
if(t===0)return a5
s=a5.mM(a6,a7)
r=s.ghQ()
q=s.ghE()
p=s.ghL()
o=s.ghV()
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
s.shQ(x*t+r*o*a4)
s.shE(w*t+q*o*a4)
s.shL(v*t+p*o*a4)
s.shV(t+o*a4)
return a5},
dfc(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaJ(0)===0)return d
x=D.k.aB(Math.min(g,h),0,d.gc0(0)-1)
w=D.k.aB(Math.min(i,j),0,d.gbP(0)-1)
v=D.k.aB(Math.max(g,h),0,d.gc0(0)-1)-x+1
u=D.k.aB(Math.max(i,j),0,d.gbP(0)-1)-w+1
if(e)t=f.gaJ(0)===255
else t=!0
if(t){s=d.a.o5(0,x,w,v,u)
for(t=s.a;s.A();)t.hF(0,f)}else{r=f.gaJ(0)/255
s=d.a.o5(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.A();){l=m.gaA(m)
k=!D.V.gah(t)?t[0]:0
m.saA(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaJ(m)
m.saJ(0,k*(1-(p?t[3]:255)))}}return d},
cYp(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.Xq(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Xq(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Xq(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Xq(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Xr(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Xr(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Xr(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Xr(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Xq(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Xr(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Xq(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Xr(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Xq(d,e,f){var x,w,v,u,t=$.oL()
t.$flags&2&&C.I(t)
t[0]=d
x=$.pU()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Xr(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cN8(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b1m().ar6(d))return new A.P2()
x=new A.a0a(A.cvL())
if(x.Dt(d))return x
w=new A.aZ7()
w.f=A.d8(d,!1,n,0)
w.a=new A.aj3(C.c([],y.b))
if(w.aat())return w
v=new A.aue()
if(v.Dt(d))return v
u=new A.bkt()
if(u.Y9(A.d8(d,!1,n,0))!=null)return u
if(A.cwz(d).c===943870035)return new A.bbu()
if(A.cYo(d))return new A.aVI()
if(A.cu9(A.d8(d,!1,n,0)))return new A.Vs(!1)
t=new A.bkg()
s=A.d8(d,!1,n,0)
r=t.a=new A.atf(B.u3)
r.mG(0,s)
if(r.aoo())return t
q=new A.ak0()
r=A.d8(d,!1,n,0)
q.a=r
r=A.cEX(r)
q.b=r
if(r!=null)return q
p=new A.bbA()
if(p.k5(d)!=null)return p
o=new A.baK(C.c([],y.T))
if(o.Dt(d))return o
return n},
cpb(d){var x=A.cN8(d)
return x==null?null:x.lb(0,d,null)},
dhH(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cyr==null){x=$.cyr=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cyr,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dfA(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aK(0,274)){x=d8.h(0,d7).gfZ(0)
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
r=A.i8(d6,d6,B.aJ,0,B.bQ,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Xj(d8)
r.gt7().h(0,d7).sfZ(0,d6)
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
if(a0!=null)a0.eP(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eP(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eP(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eP(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eP(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eP(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eP(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eP(d,g,a1,a1,a1)}++d}++g}break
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
if(a0!=null)a0.eP(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eP(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eP(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eP(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eP(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eP(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eP(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eP(d,g,c1,c2,c3)}++d}++g}break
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
if(d0!=null)d0.eP(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eP(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eP(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eP(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eP(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eP(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eP(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eP(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cl("Unsupported color mode"))}return r},
d6x(d,e,f,g,h,i){A.d6u(i,d,e,f,g,h,!0,i)},
d6y(d,e,f,g,h,i){A.d6v(i,d,e,f,g,h,!0,i)},
d6w(d,e,f,g,h,i){A.d6t(i,d,e,f,g,h,!0,i)},
RM(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cz(f.a,f.d+x,w+v)}},
d6u(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.d8(d,!1,v,u),r=A.d8(d,!1,v,u),q=A.cB(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.RM(A.cB(s,v,1),q,A.cB(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.RM(s,A.cB(q,v,x),r,1,!0)
A.RM(A.cB(s,v,1),q,A.cB(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
d6v(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.d8(d,!1,x,w),t=A.d8(k,!1,x,w),s=A.cB(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.RM(A.cB(u,x,1),s,A.cB(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.RM(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
d6t(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.d8(d,!1,s,r),o=A.d8(k,!1,s,r),n=A.cB(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.RM(A.cB(p,s,1),n,A.cB(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.RM(p,A.cB(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cz(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
ddp(d){var x="ifd0",w=A.BX(d,!1,!1)
if(!d.gt7().h(0,x).a.aK(0,274)||d.gt7().h(0,x).gfZ(0)===1)return w
w.e=A.Xj(d.gt7())
w.gt7().h(0,x).sfZ(0,null)
switch(d.gt7().h(0,x).gfZ(0)){case 2:return A.aLG(w)
case 3:return A.dfj(w,B.ahU)
case 4:return A.aLG(A.LS(w,180))
case 5:return A.aLG(A.LS(w,90))
case 6:return A.LS(w,90)
case 7:return A.aLG(A.LS(w,-90))
case 8:return A.LS(w,-90)}return w},
cMH(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.goM()
if(d.gt7().h(0,"ifd0").a.aK(0,274)&&d.gt7().h(0,"ifd0").gfZ(0)!==1)d=A.ddp(d)
x=D.k.ae(e*(d.gbP(0)/d.gc0(0)))
if(e<=0)e=D.k.ae(x*(d.gc0(0)/d.gbP(0)))
w=x
if(e===d.gc0(0)&&x===d.gbP(0))return A.BX(d,!1,!1)
v=new Int32Array(e)
u=d.gc0(0)/e
for(t=0;t<e;++t)v[t]=D.k.I(t*u)
s=d.gj7().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.c([],r):o)[p]
m=A.Ou(n,x,!0,e)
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
if(k!=null)k.lt(t,h,l)}}else for(h=0;h<w;++h){g=D.k.I(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dS(l,g,f)
m.tP(t,h,l==null?new A.fb():l)}}}q.toString
return q},
LS(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ai(a8,360)
a7.goM()
if(D.i.ai(a6,90)===0)switch(D.i.b6(a6,90)){case 1:return A.dcp(a7)
case 2:return A.dcn(a7)
case 3:return A.dco(a7)
default:return A.BX(a7,!1,!1)}x=a6*3.141592653589793/180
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
m=a7.gj7().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.c([],u):j)[k]
t=l==null
h=t?a5:l.C3()
if(h==null){g=D.k.I(s)
h=A.Ou(a7,D.k.I(r),!0,g)}if(t)l=h
for(t=h.a,t=t.gad(t);t.A();){f=t.gU(t)
e=f.gi7(f)
d=f.gir(f)
g=e-o
a0=d-n
a1=q+g*w+a0*v
a2=p-g*v+a0*w
g=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?a5:a0.a
if(a1<(a4==null?0:a4)){g=a3?a5:a0.b
g=a2<(g==null?0:g)}}if(g)h.tP(e,d,i.aw6(a1,a2,B.alm))}}l.toString
return l},
dcp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a8)(x),++u){t=x[u]
s=v==null
r=s?k:v.C3()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Ou(t,q==null?0:q,!0,o)}if(s)v=r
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
r.tP(l,m,s==null?new A.fb():s);++l}++m}}v.toString
return v},
dcn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a8)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.C3()
if(n==null)n=A.BX(t,!0,!0)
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
n.tP(l,m,r==null?new A.fb():r);++l}++m}}v.toString
return v},
dco(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gj7(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a8)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.C3()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Ou(t,p==null?0:p,!0,n)}if(s)v=q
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
q.tP(l,m,p==null?new A.fb():p);++l}++m}}v.toString
return v},
ddO(a8,a9,b0,b1,b2){var x,w=a8.gi7(a8)-a9,v=a8.gir(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gi7(a8)+1-a9,s=a8.gir(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gi7(a8)+1-a9,p=a8.gir(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gi7(a8)-a9,m=a8.gir(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gi7(a8)+0.5-a9,j=a8.gir(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gi7(a8)+0.5-a9,g=a8.gir(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gi7(a8)-a9,d=a8.gir(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gi7(a8)+1-a9,a2=a8.gir(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gi7(a8)+0.5-a9,a5=a8.gir(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cob(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
diA(d){$.cAE().m(0,0,d)
return $.cRO()[0]},
cOw(d,e,f,g){return(D.i.aB(d,0,255)|D.i.aB(e,0,255)<<8|D.i.aB(f,0,255)<<16|D.i.aB(g,0,255)<<24)>>>0},
uS(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gds(),q=d.geD(),p=q==null?null:q.gds()
if(p==null)p=d.gds()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gja():d.h(0,0)
e.m(0,0,A.aLu(C.l3(d.h(0,0))?D.k.eA(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aLu(d.h(0,v),p,r))
else if(x===2){u=A.aLu(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aLu(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aLu(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
pP(d,e,f,g,h){var x,w,v=d.geD(),u=v==null?null:v.gds()
if(u==null)u=d.gds()
v=h==null
x=v?null:h.gds()
f=x==null?f:x
if(f==null)f=d.gds()
x=v?null:h.gv(h)
g=x==null?g:x
if(g==null)g=d.gv(d)
if(e==null)e=0
if(f===u&&g===d.gv(d)){if(v)return d.e7(0)
h.hF(0,d)
return h}switch(f.a){case 3:if(v)w=new A.y0(new Uint8Array(g))
else w=h
return A.uS(d,w,e)
case 0:return A.uS(d,v?new A.N1(g,0):h,e)
case 1:return A.uS(d,v?new A.N3(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.N5(g,new Uint8Array(v))}else w=h
return A.uS(d,w,e)
case 4:if(v)w=new A.N2(new Uint16Array(g))
else w=h
return A.uS(d,w,e)
case 5:if(v)w=new A.N4(new Uint32Array(g))
else w=h
return A.uS(d,w,e)
case 6:if(v)w=new A.N_(new Int8Array(g))
else w=h
return A.uS(d,w,e)
case 7:if(v)w=new A.MY(new Int16Array(g))
else w=h
return A.uS(d,w,e)
case 8:if(v)w=new A.MZ(new Int32Array(g))
else w=h
return A.uS(d,w,e)
case 9:if(v)w=new A.MV(new Uint16Array(g))
else w=h
return A.uS(d,w,e)
case 10:if(v)w=new A.MW(new Float32Array(g))
else w=h
return A.uS(d,w,e)
case 11:if(v)w=new A.MX(new Float64Array(g))
else w=h
return A.uS(d,w,e)}},
jU(d){return 0.299*d.gaA(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cMz(d,e,f,g){var x=1-g/255
return C.c([D.k.ae(255*(1-d/255)*x),D.k.ae(255*(1-e/255)*x),D.k.ae(255*(1-f/255)*x)],y.t)},
he(d){var x,w,v,u=$.cAD()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cRM()[0]
if(d===0)return x>>>16
if($.i5==null)A.j2()
w=$.cEl.dh()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.cYO(x)},
cYO(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.mN(t+(D.i.ex(1,x-1)-1)+(D.i.fO(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
j2(){var x,w,v,u,t=$.i5
if(t!=null)return t
x=new Uint32Array(65536)
$.i5=J.ctE(D.ct.gan(x),0,null)
t=new Uint16Array(512)
$.cEl.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.cYP(w)
t=$.i5
t.toString
return t},
cYP(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{for(;(u&1024)===0;){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0}},B
J=c[1]
C=c[0]
D=c[2]
E=c[74]
A=a.updateHolder(c[71],A)
B=c[75]
A.b_H.prototype={
aEM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.bn3.prototype={}
A.cln.prototype={
bap(d,e,f,g){var x,w,v,u,t,s=null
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
if(D.i.ai(u*256+t,31)!==0)return!1
if((t>>>5&1)!==0){d.aa()
return!1}if(s!=null)e.l1(s)
x=new A.aoe(new Uint8Array(32768),B.lF)
new A.b0M(d,x).aTT()
s=J.dR(D.V.gan(x.c),x.c.byteOffset,x.b)
d.aa()}if(s!=null)e.l1(s)
return!0}}
A.bn4.prototype={}
A.clo.prototype={
am3(d,e){var x=A.cwb(B.jX,32768)
this.am5(A.ako(d,B.lF,null,null),x,e,!1,null)
return x.Ti()},
am5(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.jX
x=(D.i.aB(15,0,15)-8<<4|8)>>>0
e.bb(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ai(w+u,31)!==0;)++v
e.bb(u)
t=d.c
s=A.dfw(d)
d.c=t
u=f==null?6:f
A.cX6(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.jX){e.bb(r)
e.bb(q)
e.bb(p)
e.bb(u)}else{e.bb(u)
e.bb(p)
e.bb(q)
e.bb(r)}}}
A.Sb.prototype={
P(){return"_DeflateFlushMode."+this.b}}
A.aSk.prototype={
aKN(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aNv(d)
if(x==null)return!1
$.vB.b=x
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
u.c=$.cRw()
u=t.R8
u.a=w
u.c=$.cRv()
u=t.RG
u.a=v
u.c=$.cRu()
t.ak=t.aq=0
t.a7=8
t.acc()
t.ay=2*t.Q
D.du.j6(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aKM(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.VG()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.uo&&t.c!==666
else s=w}else s=w
if(s){switch($.vB.dh().e){case 0:v=t.aKQ(d)
break
case 1:v=t.aKO(d)
break
case 2:v=t.aKP(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.bXV){t.kt(2,3)
t.BN(256,B.qX)
t.ajs()
s=t.a7
s===$&&C.a()
x=t.ak
x===$&&C.a()
if(1+s+10-x<9){t.kt(2,3)
t.BN(256,B.qX)
t.ajs()}t.a7=7}else{t.ah4(0,0,!1)
if(d===B.bXW){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.VG()}}if(d!==B.nK)return 0
return 1},
acc(){var x=this,w=x.p1
w===$&&C.a()
D.du.j6(w,0,572,0)
w=x.p2
w===$&&C.a()
D.du.j6(w,0,60,0)
w=x.p3
w===$&&C.a()
D.du.j6(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a5=x.bv=x.D=0},
XT(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cDe(d,v[t+1],v[t],r))++t
if(A.cDe(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
afc(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aGU(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.afc(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.afc(x,u)
v.RG.UX(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.yj[w]*2+1]!==0)break}u=v.bv
u===$&&C.a()
v.bv=u+(3*(w+1)+5+5+4)
return w},
b1E(d,e,f){var x,w,v,u=this
u.kt(d-257,5)
x=e-1
u.kt(x,5)
u.kt(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kt(v[B.yj[w]*2+1],3)}v=u.p1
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
n.kt(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kt(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kt(q[32]&65535,q[33]&65535)
n.kt(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kt(q[34]&65535,q[35]&65535)
n.kt(t-3,3)}else{q===$&&C.a()
n.kt(q[36]&65535,q[37]&65535)
n.kt(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aZL(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.V.ec(x,w,w+f,d,e)
v.x=v.x+f},
pc(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
BN(d,e){var x=d*2
this.kt(e[x]&65535,e[x+1]&65535)},
kt(d,e){var x,w=this,v=w.ak
v===$&&C.a()
x=w.aq
if(v>16-e){x===$&&C.a()
v=w.aq=(x|D.i.ex(d,v)&65535)>>>0
w.pc(v)
w.pc(A.pO(v,8))
w.aq=A.pO(d,16-w.ak)
w.ak=w.ak+(e-16)}else{x===$&&C.a()
w.aq=(x|D.i.ex(d,v)&65535)>>>0
w.ak=v+e}},
GT(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bO
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.pO(d,8)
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
x=(B.NL[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cK5(d-1)*2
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
u+=w[t*2]*(5+B.qS[t])}u=A.pO(u,3)
w=s.a5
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
w=r.bO
w===$&&C.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&C.a()
u=q[w+x]&255;++x
if(v===0)r.BN(u,d)
else{t=B.NL[u]
r.BN(t+256+1,d)
s=B.Ku[t]
if(s!==0)r.kt(u-B.aF2[t],s);--v
t=A.cK5(v)
r.BN(t,e)
s=B.qS[t]
if(s!==0)r.kt(v-B.b3n[t],s)}}while(x<r.y2)}r.BN(256,d)
r.a7=d[513]},
ax7(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.pO(u,2)?0:1},
ajs(){var x=this,w=x.ak
w===$&&C.a()
if(w===16){w=x.aq
w===$&&C.a()
x.pc(w)
x.pc(A.pO(w,8))
x.ak=x.aq=0}else if(w>=8){w=x.aq
w===$&&C.a()
x.pc(w)
x.aq=A.pO(x.aq,8)
x.ak=x.ak-8}},
a7b(){var x=this,w=x.ak
w===$&&C.a()
if(w>8){w=x.aq
w===$&&C.a()
x.pc(w)
x.pc(A.pO(w,8))}else if(w>0){w=x.aq
w===$&&C.a()
x.pc(w)}x.ak=x.aq=0},
w0(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.ax7()
s.p4.UX(s)
s.R8.UX(s)
v=s.aGU()
w=s.bv
w===$&&C.a()
u=A.pO(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.pO(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.ah4(x,r,d)
else if(t===u){s.kt(2+(d?1:0),3)
s.a8m(B.qX,B.Oa)}else{s.kt(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b1E(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a8m(x,r)}s.acc()
if(d)s.a7b()
s.fr=s.id
s.VG()},
aKQ(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.uo;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.W3()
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
s.w0(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.w0(!1)}r=d===B.nK
s.w0(r)
return r?3:1},
ah4(d,e,f){var x,w=this
w.kt(f?1:0,3)
w.a7b()
w.a7=8
w.pc(e)
w.pc(A.pO(e,8))
x=(~e>>>0)+65536&65535
w.pc(x)
w.pc(A.pO(x,8))
x=w.ax
x===$&&C.a()
w.aZL(x,d,e)},
W3(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.b_c(x,n.id+n.k2,u)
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
aKO(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.uo,w=$.vB.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.W3()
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
if(u!==2)m.fx=m.acN(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.GT(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.vB.b
if(s===$.vB)C.aJ(C.akQ(w))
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
o=m.GT(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.w0(!1)}x=d===B.nK
m.w0(x)
return x?3:1},
aKP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.uo,w=$.vB.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.W3()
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
if(v!==0){s=$.vB.b
if(s===$.vB)C.aJ(C.akQ(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.acN(v)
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
n=l.GT(u-1-l.fy,t-3)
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
if(n)l.w0(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.GT(0,u[t-1]&255))l.w0(!1)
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
l.GT(0,x[w-1]&255)
l.go=0}x=d===B.nK
l.w0(x)
return x?3:1},
acN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.vB.dh().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.vB.dh().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.vB.dh().a)i=i>>>2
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
b_c(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iE(f)
u=v.gv(0)
if(u===0)return 0
t=v.h1()
s=t.length
if(u>s)u=s
D.V.hj(d,e,e+u,t)
r.e+=u
r.d=A.xD(t,r.d)
return u},
VG(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.ari(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aNv(d){switch(d){case 0:return new A.t1(0,0,0,0,0)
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
A.bMv.prototype={
aNe(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
UX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=D.i.b6(n,2);q>=1;--q)d.XT(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.XT(g,1)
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
d.XT(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aNe(d)
A.d7s(g,p,d.rx)}}
A.cfq.prototype={}
A.b0M.prototype={
grF(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aTT(){var x,w,v=this
v.e=v.d=0
if(v.grF()==null)return
while(!0){x=v.grF()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.aYm())return}},
aYm(){var x,w,v,u=this,t=u.grF()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pd(3)
switch(D.i.Y(v,1)){case 0:if(u.aYF()===-1)return!1
break
case 1:if(u.a8X($.cPw(),$.cPv())===-1)return!1
break
case 2:if(u.aYs()===-1)return!1
break
default:return!1}return(v&1)===0},
pd(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.grF()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.grF()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.ex(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.eg(1,d)
t.d=D.i.ib(w,d)
t.e=x-d
return(w&u-1)>>>0},
Y7(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.grF()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.grF()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.ex(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.ex(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ib(v,s)
r.e=w-s
return t&65535},
aYF(){var x,w,v=this
v.e=v.d=0
x=v.pd(16)
w=v.pd(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.grF().gv(0))return-1
v.c.blc(v.grF().iE(x))
return 0},
aYs(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pd(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pd(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pd(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pd(3)
if(t===-1)return-1
v[B.yj[u]]=t}s=A.ajK(v)
r=m+x
q=new Uint8Array(r)
p=J.dR(D.V.gan(q),0,m)
o=J.dR(D.V.gan(q),m,x)
if(n.aK1(r,s,q)===-1)return-1
return n.a8X(A.ajK(p),A.ajK(o))},
a8X(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.Y7(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bb(w&255)
continue}v=w-257
u=B.bfg[v]+p.pd(B.bhi[v])
t=p.Y7(e)
if(t<0||t>29)return-1
s=B.bfs[t]+p.pd(B.qS[t])
for(r=-s;u>s;){x.l1(x.iu(r))
u-=s}if(u===s)x.l1(x.iu(r))
else x.l1(x.a5f(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.grF()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.aB(r,0,q)}return 0},
aK1(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.Y7(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pd(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pd(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pd(7)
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
A.bn2.prototype={
zf(d){var x=A.cwb(B.lF,32768)
B.aaT.bap(A.ako(d,B.jX,null,null),x,!1,!1)
return x.Ti()}}
A.aw8.prototype={
am1(d,e,f){var x=A.cwb(B.jX,32768)
B.vk.am5(A.ako(d,B.lF,null,null),x,e,!1,null)
return x.Ti()},
qL(d){return this.am1(d,null,15)}}
A.adt.prototype={
P(){return"ByteOrder."+this.b}}
A.b0S.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
ayK(d,e){var x=this.b
if(x==null)return A.ako(C.c([],y.t),B.lF,null,null)
return A.ako(x,this.a,d,e)},
cs(){var x=this.b
x.toString
return x[this.c++]},
h1(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dR(D.V.gan(t),u.b.byteOffset+u.c,x)}}
A.b0T.prototype={
aa(){var x=this,w=x.cs(),v=x.cs(),u=x.cs(),t=x.cs()
if(x.a===B.jX)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iE(d){var x=this,w=x.ayK(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.aoe.prototype={
Ti(){return J.dR(D.V.gan(this.c),this.c.byteOffset,this.b)},
bb(d){var x,w,v=this
if(v.b===v.c.length)v.aXO()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
ari(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.XA(w-u)
D.V.hj(v,x,w,d)
t.b+=e},
l1(d){return this.ari(d,null)},
blc(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.XA(x+(v?0:w.length-d.c)-s)}if(!v)D.V.ec(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a5f(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dR(D.V.gan(x.c),x.c.byteOffset+d,e-d)},
iu(d){return this.a5f(d,null)},
XA(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.V.hj(u,0,v,w)
this.c=u},
aXO(){return this.XA(null)},
gv(d){return this.b}}
A.b8H.prototype={}
A.aPT.prototype={
P(){return"Channel."+this.b}}
A.im.prototype={
A(){var x=this.b
return++this.a<x.gv(x)},
gU(d){return this.b.h(0,this.a)}}
A.MV.prototype={
e7(d){return new A.MV(new Uint16Array(C.ct(this.a)))},
gds(){return B.hc},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.he(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){return this.gaA(0)},
gaA(d){var x,w=this.a
if(!D.du.gah(w)){w=w[0]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
gaM(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
gaN(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
gaJ(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.du.gah(v)){w=A.he(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){w=A.he(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){w=A.he(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){w=A.he(w)
v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.MW.prototype={
e7(d){return new A.MW(new Float32Array(C.ct(this.a)))},
gds(){return B.hQ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.hj.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hj.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:1},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hj.gah(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.MX.prototype={
e7(d){return new A.MX(new Float64Array(C.ct(this.a)))},
gds(){return B.iR},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge_(d){var x=this.a
return!D.hk.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hk.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:1},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hk.gah(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaJ(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.MY.prototype={
e7(d){return new A.MY(new Int16Array(C.ct(this.a)))},
gds(){return B.iT},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jn.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jn.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jn.gah(v)){w=D.k.I(w)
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
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.MZ.prototype={
e7(d){return new A.MZ(new Int32Array(C.ct(this.a)))},
gds(){return B.iU},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.db.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.db.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.db.gah(v)){C.ca(w)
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
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N_.prototype={
e7(d){return new A.N_(new Int8Array(C.ct(this.a)))},
gds(){return B.iS},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.jo.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jo.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jo.gah(v)){w=D.k.I(w)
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
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N1.prototype={
e7(d){var x=this.b
x===$&&C.a()
return new A.N1(this.a,x)},
gds(){return B.eH},
geD(){return null},
B6(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fO(x,7-d)&1}else x=0
return x},
Fs(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.ex(1,d))>>>0:(x&~(D.i.ex(1,d)&255))>>>0},
h(d,e){return this.B6(e)},
m(d,e,f){return this.Fs(e,f)},
ge_(d){return this.B6(0)},
gaA(d){return this.B6(0)},
gaM(){return this.B6(1)},
gaN(d){return this.B6(2)},
gaJ(d){return this.B6(3)},
gja(){return A.jU(this)},
hF(d,e){this.hG(e.gaA(e),e.gaM(),e.gaN(e),e.gaJ(e))},
hG(d,e,f,g){var x=this
x.Fs(0,d)
x.Fs(1,e)
x.Fs(2,f)
x.Fs(3,g)},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1,
gv(d){return this.a}}
A.N2.prototype={
e7(d){return new A.N2(new Uint16Array(C.ct(this.a)))},
gds(){return B.cT},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.du.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.du.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.du.gah(v)){w=D.k.I(w)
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
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N3.prototype={
e7(d){var x=this.b
x===$&&C.a()
return new A.N3(this.a,x)},
gds(){return B.f8},
geD(){return null},
B7(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fO(x,6-(d<<1>>>0))&3}else x=0
return x},
Ft(d,e){var x,w,v
if(d>=this.a)return
x=B.aTA[d]
w=D.k.I(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.ex(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.B7(e)},
m(d,e,f){return this.Ft(e,f)},
ge_(d){return this.B7(0)},
gaA(d){return this.B7(0)},
gaM(){return this.B7(1)},
gaN(d){return this.B7(2)},
gaJ(d){return this.B7(3)},
gja(){return A.jU(this)},
hF(d,e){this.hG(e.gaA(e),e.gaM(),e.gaN(e),e.gaJ(e))},
hG(d,e,f,g){var x=this
x.Ft(0,d)
x.Ft(1,e)
x.Ft(2,f)
x.Ft(3,g)},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1,
gv(d){return this.a}}
A.N4.prototype={
e7(d){return new A.N4(new Uint32Array(C.ct(this.a)))},
gds(){return B.hR},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.ct.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ct.gah(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaJ(d){var x=this.a
return x.length>3?x[3]:0},
gja(){return A.jU(this)},
hF(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ct.gah(v)){w=D.k.I(w)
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
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.N5.prototype={
e7(d){return new A.N5(this.a,new Uint8Array(C.ct(this.b)))},
gds(){return B.f9},
geD(){return null},
Bm(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fO(x[0],4-(d<<2>>>0))&15:D.i.fO(x[1],4-((d&1)<<2))&15}return x},
GM(d,e){var x,w,v,u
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
h(d,e){return this.Bm(e)},
m(d,e,f){return this.GM(e,f)},
ge_(d){return this.Bm(0)},
gaA(d){return this.Bm(0)},
gaM(){return this.Bm(1)},
gaN(d){return this.Bm(2)},
gaJ(d){return this.Bm(3)},
gja(){return A.jU(this)},
hF(d,e){this.hG(e.gaA(e),e.gaM(),e.gaN(e),e.gaJ(e))},
hG(d,e,f,g){var x=this
x.GM(0,d)
x.GM(1,e)
x.GM(2,f)
x.GM(3,g)},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1,
gv(d){return this.a}}
A.y0.prototype={
aEB(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
e7(d){return new A.y0(new Uint8Array(C.ct(this.a)))},
gds(){return B.aJ},
gv(d){return this.a.length},
geD(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.I(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge_(d){var x=this.a
return!D.V.gah(x)?x[0]:0},
gaA(d){var x=this.a
return!D.V.gah(x)?x[0]:0},
saA(d,e){var x,w=this.a
if(!D.V.gah(w)){x=D.k.I(e)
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
ghQ(){var x=this.a
return(!D.V.gah(x)?x[0]:0)/255},
ghE(){return this.gaM()/255},
ghL(){return this.gaN(0)/255},
ghV(){return this.gaJ(0)/255},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
gad(d){return new A.im(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bc(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
$ieb:1}
A.aej.prototype={}
A.FD.prototype={}
A.n5.prototype={
P(){return"Format."+this.b}}
A.adc.prototype={
P(){return"BlendMode."+this.b}}
A.NT.prototype={
Kv(d){var x=$.ctv()
if(!x.aK(0,d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.di(x,x.r,x.e,C.G(x).i("di<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.A();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.di(q,q.r,q.e,C.G(q).i("di<1>"));q.A();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Kv(o)+"\n"):r+("\t"+j.Kv(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new C.di(q,q.r,q.e,C.G(q).i("di<1>"));o.A();){m=o.d
r+=m+"\n"
if(!q.aK(0,m))q.m(0,m,new A.qh(C.P(v,u),new A.tM(C.P(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.di(m,m.r,m.e,C.G(m).i("di<1>"));m.A();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Kv(k)+"\n"):r+("\t"+j.Kv(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jy(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.k0(19789)
a4.k0(42)
a4.iq(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qh(C.P(y.p,y.r),new A.tM(C.P(y.N,y.P))))
w=y.N
v=y.p
u=C.P(w,v)
for(t=C.G(x),s=new C.di(x,x.r,x.e,t.i("di<1>")),r=y.r,q=y.P,p=8;s.A();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aK(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.w_(m))}else n.a.T(0,34665)
if(o.aK(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.w_(m))}else n.a.T(0,40965)
if(o.aK(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.w_(m))}else n.a.T(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d3(n,n.r,n.e,C.G(n).i("d3<2>"));n.A();){m=n.d
l=B.ja[m.gfb(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.di(o,o.r,o.e,C.G(o).i("di<1>"));n.A();){m=n.d
if(!o.aK(0,m))o.m(0,m,new A.qh(C.P(v,r),new A.tM(C.P(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d3(k,k.r,k.e,C.G(k).i("d3<2>"));m.A();){k=m.d
l=B.ja[k.gfb(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ce<1>"),o=i-1,t=t.i("cy<2>"),h=0;h<i;++h){g=new C.ce(x,s).dD(0,h)
f=new C.cy(x,t).dD(0,h)
n=f.b.a
if(n.aK(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.tO(k)}if(n.aK(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.tO(k)}if(n.aK(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.tO(k)}m=u.h(0,g)
m.toString
d.aiJ(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iq(0)
else{m=u.h(0,new C.ce(x,s).dD(0,h+1))
m.toString
a4.iq(m)}d.aiK(a4,f)
for(m=new C.di(n,n.r,n.e,C.G(n).i("di<1>"));m.A();){k=m.d
if(!n.aK(0,k))n.m(0,k,new A.qh(C.P(v,r),new A.tM(C.P(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.aiJ(a4,e,k+2+12*e.a.a)
d.aiK(a4,e)}}a4.b=a2},
aiJ(d,e,f){var x,w,v,u,t,s,r=e.a
d.k0(r.a)
for(r=new C.di(r,r.r,r.e,C.G(r).i("di<1>"));r.A();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfb(w)===B.hX?B.dp:w.gfb(w)
t=v&&w.gfb(w)===B.hX?1:w.gv(w)
d.k0(x)
d.k0(u.a)
d.iq(t)
s=B.ja[w.gfb(w).a]*w.gv(w)
if(s<=4){w.jy(0,d)
for(;s<4;){d.bb(0);++s}}else{d.iq(f)
f+=s}}return f},
aiK(d,e){var x,w
for(x=e.a,x=new C.d3(x,x.r,x.e,C.G(x).i("d3<2>"));x.A();){w=x.d
if(B.ja[w.gfb(w).a]*w.gv(w)>4)w.jy(0,d)}},
mG(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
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
l=new A.qh(C.P(s,r),new A.tM(C.P(q,p)))
k=a5.au()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.aes(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a8)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.aa()
if(e===v)break}for(u=new C.d3(u,u.r,u.e,C.G(u).i("d3<2>"));u.A();){o=u.d
for(m=J.bP(B.yM.geq(B.yM)),f=o.a,d=o.b.a;m.A();){a0=m.gU(m)
if(f.aK(0,a0)){a5.d=x+o.h(0,a0).I(0)
l=new A.qh(C.P(s,r),new A.tM(C.P(q,p)))
k=a5.au()
j=C.c(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.aes(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a8)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.yM.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
aes(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.aa(),q=new A.azU(t,null)
if(s>13)return q
x=B.Oh[s]
w=r*B.ja[s]
v=d.d
if((w>4?d.d=d.aa()+e:v)+w>d.c)return q
u=d.iE(w)
switch(x.a){case 0:break
case 6:q.b=new A.BW(new Int8Array(C.ct(J.ctH(D.V.gan(u.h1()),0,r))))
break
case 1:q.b=new A.yF(new Uint8Array(C.ct(u.iE(r).h1())))
break
case 7:q.b=new A.Os(new Uint8Array(C.ct(u.iE(r).h1())))
break
case 2:q.b=new A.Hd(r===0?"":u.iF(r-1))
break
case 3:q.b=A.cF7(u,r)
break
case 4:q.b=A.cF2(u,r)
break
case 5:q.b=A.cF3(u,r)
break
case 10:q.b=A.cF5(u,r)
break
case 8:q.b=A.cF6(u,r)
break
case 9:q.b=A.cF4(u,r)
break
case 11:q.b=A.cF8(u,r)
break
case 12:q.b=A.cF1(u,r)
break}d.d=v+4
return q}}
A.azU.prototype={}
A.ahI.prototype={}
A.tM.prototype={
aEN(d){d.a.b2(0,new A.b_W(this))},
gah(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d3(w,w.r,w.e,C.G(w).i("d3<2>"));w.A();){x=w.d
if(!(x.a.a===0&&x.b.gah(0)))return!1}return!0},
aK(d,e){return this.a.aK(0,e)},
h(d,e){var x=this.a
if(!x.aK(0,e))x.m(0,e,new A.qh(C.P(y.p,y.r),new A.tM(C.P(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qh.prototype={
b8d(d){d.a.b2(0,new A.b_X(this))
d.b.a.b2(0,new A.b_Y(this))},
aK(d,e){return this.a.aK(0,e)},
h(d,e){if(typeof e=="string")e=B.Xq.h(0,e)
if(C.l3(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Xq.h(0,e)
if(!C.l3(e))return
if(f instanceof A.km)this.a.m(0,e,f)
else{x=$.ctv().h(0,e)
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
sfZ(d,e){this.a.T(0,274)}}
A.n8.prototype={
P(){return"IfdValueType."+this.b}}
A.km.prototype={
iG(d,e){return 0},
I(d){return this.iG(0,0)},
r9(d){return 0},
r8(){return new Uint8Array(0)},
k(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.km&&x.gfb(x)===e.gfb(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
tO(d){}}
A.yF.prototype={
e7(d){return new A.yF(new Uint8Array(C.ct(this.a)))},
gfb(d){return B.Gi},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.yF){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r8(){return this.a},
jy(d,e){e.l1(this.a)},
k(d){var x=this.a
return x.length===1?""+x[0]:C.F(x)}}
A.Hd.prototype={
e7(d){return new A.Hd(this.a)},
gfb(d){return B.cg},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hd){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
r8(){return new Uint8Array(C.ct(new C.cc(this.a)))},
jy(d,e){e.l1(new C.cc(this.a))
e.bb(0)},
k(d){return this.a}}
A.Hi.prototype={
aES(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
e7(d){return new A.Hi(new Uint16Array(C.ct(this.a)))},
gfb(d){return B.bX},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hi){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r8(){return J.ij(D.du.gan(this.a))},
jy(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.k0(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.F(x)}}
A.w_.prototype={
aEP(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aa()
w&2&&C.I(x)
x[v]=u}},
e7(d){return new A.w_(new Uint32Array(C.ct(this.a)))},
gfb(d){return B.dp},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.w_){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r8(){return J.ij(D.ct.gan(this.a))},
jy(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iq(w[x])},
k(d){var x=this.a
return x.length===1?""+x[0]:C.F(x)}}
A.He.prototype={
e7(d){return new A.He(C.h0(this.a,!0,y.i))},
gfb(d){return B.eu},
gv(d){return this.a.length},
iG(d,e){return this.a[e].I(0)},
I(d){return this.iG(0,0)},
r9(d){return this.a[0].r9(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.He){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bc(x)===C.bc(v)}else x=!1
return x},
gu(d){return C.bc(this.a)},
jy(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a8)(x),++v){u=x[v]
e.iq(u.a)
e.iq(u.b)}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.F(x)}}
A.BW.prototype={
e7(d){return new A.BW(new Int8Array(C.ct(this.a)))},
gfb(d){return B.Gm},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.BW){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r8(){return J.ij(D.jo.gan(this.a))},
jy(d,e){e.l1(J.dR(D.jo.gan(this.a),0,null))},
k(d){var x=this.a
return x.length===1?""+x[0]:C.F(x)}}
A.Hh.prototype={
aER(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.oL()
t.$flags&2&&C.I(t)
t[0]=u
u=$.pU()[0]
w&2&&C.I(x)
x[v]=u}},
e7(d){return new A.Hh(new Int16Array(C.ct(this.a)))},
gfb(d){return B.Gn},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hh){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r8(){return J.ij(D.jn.gan(this.a))},
jy(d,e){var x,w=new Int16Array(1),v=J.cBA(D.jn.gan(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.k0(v[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.F(x)}}
A.Hf.prototype={
aEQ(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aa()
t=$.i1()
t.$flags&2&&C.I(t)
t[0]=u
u=$.lJ()[0]
w&2&&C.I(x)
x[v]=u}},
e7(d){return new A.Hf(new Int32Array(C.ct(this.a)))},
gfb(d){return B.Go},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Hf){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e]},
I(d){return this.iG(0,0)},
tO(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
r8(){return J.ij(D.db.gan(this.a))},
jy(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aMe()
v.$flags&2&&C.I(v)
v[0]=w
e.iq($.ctj()[0])}},
k(d){var x=this.a
return x.length===1?""+x[0]:C.F(x)}}
A.Hg.prototype={
e7(d){return new A.Hg(C.h0(this.a,!0,y.i))},
gfb(d){return B.Gj},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Hg){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bc(x)===C.bc(v)}else x=!1
return x},
gu(d){return C.bc(this.a)},
iG(d,e){return this.a[e].I(0)},
I(d){return this.iG(0,0)},
r9(d){return this.a[0].r9(0)},
jy(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a8)(x),++v){u=x[v]
t=$.aMe()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.ctj()
e.iq(s[0])
t[0]=u.b
e.iq(s[0])}},
k(d){var x=this.a
return x.length===1?x[0].k(0):C.F(x)}}
A.Or.prototype={
aET(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.aa()
t=$.i1()
t.$flags&2&&C.I(t)
t[0]=u
u=$.EN()[0]
w&2&&C.I(x)
x[v]=u}},
e7(d){return new A.Or(new Float32Array(C.ct(this.a)))},
gfb(d){return B.Gk},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Or){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
r8(){return J.ij(D.hj.gan(this.a))},
r9(d){return this.a[0]},
jy(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bl9(w[x])},
k(d){var x=this.a
return x.length===1?C.F(x[0]):C.F(x)}}
A.Oq.prototype={
aEO(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.Sq()
w&2&&C.I(x)
x[v]=u}},
e7(d){return new A.Oq(new Float64Array(C.ct(this.a)))},
gfb(d){return B.Gl},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Oq){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
r9(d){return this.a[0]},
r8(){return J.ij(D.hk.gan(this.a))},
jy(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bla(w[x])},
k(d){var x=this.a
return x.length===1?C.F(x[0]):C.F(x)}}
A.Os.prototype={
e7(d){return new A.Os(new Uint8Array(C.ct(this.a)))},
gfb(d){return B.hX},
gv(d){return this.a.length},
r8(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Os){x=this.a
w=e.a
x=x.length===w.length&&C.bc(x)===C.bc(w)}else x=!1
return x},
gu(d){return C.bc(this.a)},
jy(d,e){e.l1(this.a)},
k(d){return"<data>"}}
A.mb.prototype={
P(){return"BmpCompression."+this.b}}
A.aOF.prototype={}
A.Fg.prototype={
a6n(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.uZ||x===B.v_}else x=!0
if(x){x=q.as=d.aa()
w=A.cob(x)
q.CW=w
v=D.i.fO(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.aa()
u=A.cob(w)
q.cy=u
t=D.i.fO(w,u)
q.db=x?255/t:0
w=q.ax=d.aa()
u=A.cob(w)
q.dx=u
s=D.i.fO(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.v_){o=q.ay=d.aa()
x=A.cob(o)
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
if(q.f<=8)q.biK(d)},
gIx(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbP(d){return Math.abs(this.c)},
biK(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.eg(1,s.f)
s.ch=new A.u8(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.KW(x,u,v,w,t)}},
bao(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cs()
for(v=7;v>=0;--v)e.$4(D.i.mN(w,v)&1,0,0,0)
return}else if(x===2){w=d.cs()
for(v=6;v>=0;v-=2)e.$4(D.i.mN(w,v)&2,0,0,0)}else if(x===4){w=d.cs()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cs(),0,0,0)
return}}x=o.r
if(x===B.uZ&&o.f===32){u=d.aa()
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
if(o.gIx())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.Ce){q=d.cs()
r=d.cs()
s=d.cs()
p=d.cs()
return e.$4(s,r,q,o.gIx()?255:p)}else if(t===24){q=d.cs()
r=d.cs()
return e.$4(d.cs(),r,q,255)}else if(t===16){u=d.au()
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
if(o.gIx())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fO((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.I(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cl("Unsupported bitsPerPixel ("+t+") or compression ("+x.k(0)+")."))}},
gc0(d){return this.b}}
A.Vs.prototype={
k5(d){var x,w=null
if(!A.cu9(A.d8(d,!1,w,0)))return w
x=A.d8(d,!1,w,0)
this.a=x
return this.b=A.cV3(x,w)},
jp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.n9(f,f,f,f,0,B.bQ,0,0)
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
else if(v===1)r=B.eH
else{if(v===2)s=B.f8
else if(v===4)s=B.f9
else s=B.aJ
r=s}q=x?f:e.ch
p=A.i8(f,f,r,0,B.bQ,e.gbP(e),f,0,t,q,B.aJ,w,!1)
for(o=p.gbP(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
if(!(x?w:s))m=o
else{l=p.a
l=l==null?f:l.b
m=(l==null?0:l)-1-o}l=g.a
k=l.iu(u)
l.d=l.d+(k.c-k.d)
l=p.a
j=l==null
i=j?f:l.a
if(i==null)i=0
n.a=0
h=j?f:l.dS(0,m,f)
if(h==null)h=new A.fb()
for(;n.a<i;)e.bao(k,new A.aOE(n,g,i,e,h))}return p},
lb(d,e,f){if(this.k5(e)==null)return null
return this.jp(0)},
fw(d,e){return this.lb(0,e,null)}}
A.aSu.prototype={}
A.aS3.prototype={}
A.aS7.prototype={}
A.ahQ.prototype={}
A.akr.prototype={
J8(){return this.w},
q3(d,e,f,g,h){throw C.t(A.cl("B44 compression not yet supported."))},
En(d,e,f){return this.q3(d,e,f,null,null)},
k(d){return C.F(this.r)+" "+this.x}}
A.NY.prototype={
P(){return"ExrChannelType."+this.b}}
A.Gn.prototype={
P(){return"ExrChannelName."+this.b}}
A.ahR.prototype={
gbaf(){var x=this.c
x===$&&C.a()
return x},
aEF(d){var x=this,w=d.JG()
x.a=w
if(w.length===0)return
x.c=B.b6k[d.aa()]
d.cs()
d.d+=3
x.f=d.aa()
x.r=d.aa()
w=x.a
if(w==="R"){x.w=!0
x.b=B.ahq}else if(w==="G"){x.w=!0
x.b=B.ahr}else if(w==="B"){x.w=!0
x.b=B.ahs}else if(w==="A"){x.w=!0
x.b=B.aht}else{x.w=!1
x.b=B.ahu}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cl("EXR Invalid pixel type: "+x.gbaf().k(0)))}}}
A.tC.prototype={
P(){return"ExrCompressorType."+this.b}}
A.aVH.prototype={
q3(d,e,f,g,h){throw C.t(A.cl("Unsupported compression type"))},
En(d,e,f){return this.q3(d,e,f,null,null)}}
A.b0V.prototype={}
A.ahS.prototype={}
A.ahT.prototype={
a6p(d){var x,w,v,u,t=this,s=A.d8(d,!1,null,0)
if(s.aa()!==20000630)throw C.t(A.cl("File is not an OpenEXR image file."))
x=t.d=s.cs()
if(x!==2)throw C.t(A.cl("Cannot read version "+x+" image files."))
x=t.e=s.q1()
if((x&4294967289)>>>0!==0)throw C.t(A.cl("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cFr(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cFr(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cl("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a8)(x),++u)x[u].biJ(s)
t.b_l(s)},
b_l(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a8)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b_v(u,d)
else t.b_t(u,d)}},
b_v(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
if(x)if(u.aa()!==s)throw C.t(A.cl("Invalid Image Data"))
k=u.aa()
j=u.aa()
u.aa()
u.aa()
i=u.iu(u.aa())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.q3(i,k*f,g,f,h)
f=h.length
f=Math.min(f,f)
e=new A.ml(h,0,f,0,!1)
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
a9=(a8!=null?a8:A.j2())[h]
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
b0=h==null?b2:h.dS(a6,g,b2)
if(b0==null)b0=new A.fb()
h=a5.b
h===$&&C.a()
b0.m(0,h.a,a9)}else{h=a5.a
h===$&&C.a()
a8=b3.b
b1=a8!=null?a8.h(0,h):b2
if(b1!=null)b1.eP(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b_t(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cB(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.aa()!==3.141592653589793)throw C.t(A.cl("Invalid Image Data"))
n=t.aa()
m=$.i1()
m.$flags&2&&C.I(m)
m[0]=n
n=$.lJ()
m[0]=t.aa()
l=t.iu(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.En(l,0,p)
m=n.length
k=new A.ml(n,0,Math.min(m,m),0,!1)}else k=l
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
a1=(m!=null?m:A.j2())[n]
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
a2=n==null?a4:n.dS(a0,p,a4)
if(a2==null)a2=new A.fb()
n=e.b
n===$&&C.a()
a2.m(0,n.a,a1)}else{n=e.a
n===$&&C.a()
m=a5.b
a3=m!=null?m.h(0,n):a4
if(a3!=null)a3.eP(a0,p,a1,0,0)}}}++h;++p}}},
gc0(d){return this.a},
gbP(d){return this.b}}
A.Xp.prototype={
aEG(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.P(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hc;!0;){t=a6.JG()
if(t.length===0)break
a6.JG()
s=a6.aa()
r=a6.iu(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ahQ(s))
switch(t){case"channels":for(;!0;){q=new A.ahR()
q.aEF(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.wH)u=B.hc
else u=p===B.wI?B.hQ:B.hR}else{o=q.c
o===$&&C.a()
if(o===B.wH){o=a1.w
n=a1.x
a3.m(0,p,new A.Ox(new Uint16Array(o*n),o,n,1))}else if(o===B.wI){o=a1.w
n=a1.x
a3.m(0,p,new A.Oy(new Float32Array(o*n),o,n,1))}else if(o===B.EQ){o=a1.w
n=a1.x
a3.m(0,p,new A.OC(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.aa()
n=$.i1()
n.$flags&2&&C.I(n)
n[0]=o
o=$.EN()
p[0]=o[0]
p=a1.at
n[0]=r.aa()
m=o[0]
p.$flags&2&&C.I(p)
p[1]=m
m=a1.at
n[0]=r.aa()
p=o[0]
m.$flags&2&&C.I(m)
m[2]=p
p=a1.at
n[0]=r.aa()
m=o[0]
p.$flags&2&&C.I(p)
p[3]=m
m=a1.at
n[0]=r.aa()
p=o[0]
m.$flags&2&&C.I(m)
m[4]=p
p=a1.at
n[0]=r.aa()
m=o[0]
p.$flags&2&&C.I(p)
p[5]=m
m=a1.at
n[0]=r.aa()
p=o[0]
m.$flags&2&&C.I(m)
m[6]=p
p=a1.at
n[0]=r.aa()
o=o[0]
p.$flags&2&&C.I(p)
p[7]=o
break
case"compression":a1.ax=B.b9F[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.aa()
o=$.i1()
o.$flags&2&&C.I(o)
o[0]=p
p=$.lJ()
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
o=$.i1()
o.$flags&2&&C.I(o)
o[0]=p
$.lJ()
o[0]=r.aa()
o[0]=r.aa()
o[0]=r.aa()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.aa()
o=$.i1()
o.$flags&2&&C.I(o)
o[0]=p
$.EN()
break
case"screenWindowCenter":p=r.aa()
o=$.i1()
o.$flags&2&&C.I(o)
o[0]=p
$.EN()
o[0]=r.aa()
break
case"screenWindowWidth":p=r.aa()
o=$.i1()
o.$flags&2&&C.I(o)
o[0]=p
$.EN()
break
case"tiles":a1.dx=r.aa()
a1.dy=r.aa()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.JG()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cl("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.i8(a2,a2,u,0,B.bQ,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.di(a3,a3.r,a3.e,a3.$ti.i("di<1>"));x.A();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.axc(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aI_(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aI0(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a7C(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a7C(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aHX()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cDW(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.wi(v*w,new A.aVJ(x,a1),!0,y.bk)}else{x=a1.x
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
if(D.i.ai(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cDW(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.J8()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ai(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fV(a1.x+x,x)
a1.ay=C.c([new Uint32Array(x-1)],y.w)}},
aI_(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Mn(w):u.LL(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Mn(v):u.LL(v))+1
break
default:throw C.t(A.cl("Unknown LevelMode format."))}return x},
aI0(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Mn(w):u.LL(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.Mn(v):u.LL(v))+1
break
default:throw C.t(A.cl("Unknown LevelMode format."))}return x},
Mn(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
LL(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aHX(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a7C(d,e,f,g,h){var x,w,v,u,t,s,r=J.k6(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.eg(1,v)
t=D.i.fV(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fV(s+g-1,g)}return r}}
A.aks.prototype={
biJ(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a2P()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a2P()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b0W.prototype={
aEX(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.k6(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aE2()
u.y=s
w=u.w
w.toString
v=D.i.b6(w*u.x,2)
u.z=new Uint16Array(v)},
J8(){return this.x},
q3(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
if(j>=8192)throw C.t(A.cl("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iE(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b0u(i,d)
A.cYl(a4,a4.aa(),a3.z,r)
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
A.cYp(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aGu(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.qw(!1,v*a3.x+73728)}v.a=0
for(;a6<=w;++a6)for(q=0;q<s;++q){v=a3.y
v===$&&C.a()
o=v[q]
v=o.e
v===$&&C.a()
if(D.i.ai(a6,v)!==0)continue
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
return J.dR(D.V.gan(v.c),0,v.a)},
En(d,e,f){return this.q3(d,e,f,null,null)},
aGu(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b0u(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aE2.prototype={}
A.b0X.prototype={
J8(){return this.x},
q3(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iC.zf(a0.h1()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.qw(!1,f.x*d)}d.a=0
x=C.c([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dR(D.ct.gan(w),0,null)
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
if(D.i.ai(a2,s)!==0)continue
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
return J.dR(D.V.gan(d.c),0,d.a)},
En(d,e,f){return this.q3(d,e,f,null,null)}}
A.b0Y.prototype={
J8(){return 1},
q3(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.qw(!1,(h-d.d)*2)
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
u=$.oM()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pV()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bb(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bb(J.K(d.a,d.d++))}q=J.dR(D.V.gan(g.c),0,g.a)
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
En(d,e,f){return this.q3(d,e,f,null,null)},
k(d){return C.F(this.w)}}
A.akt.prototype={
J8(){return this.x},
q3(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iC.zf(d.h1())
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
En(d,e,f){return this.q3(d,e,f,null,null)},
k(d){return C.F(this.w)}}
A.aVI.prototype={
k5(d){var x=new A.ahT(C.c([],y.m))
x.a6p(d)
return this.a=x},
jp(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lb(d,e,f){this.a=A.cYn(e)
return this.jp(0)}}
A.Yb.prototype={
bci(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.m4(t)
r=w.m2(t)
q=w.m1(t)
p=w.nj(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a4j(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.u8(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.m4(u)
s=x.m2(u)
r=x.m1(u)
v.KW(u,t,s,r,u===q.c?0:255)}return v}}
A.Yc.prototype={
aEJ(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cs()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cEE(D.i.eg(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.o7(w,u,t,s)}}r.x=d.d-d.b}}
A.aku.prototype={}
A.aj3.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.aZ7.prototype={
k5(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.d8(d,!1,null,0)
n.a=new A.aj3(C.c([],y.b))
if(!n.aat())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.agd()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Yb(t,s,r,new A.u8(new Uint8Array(C.ct(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iF(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.O0()}else if(J.u(v,249)){u=n.f
u.toString
n.b_h(u)}else n.O0()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b_h(d){var x,w,v,u=this
d.cs()
x=d.cs()
u.e=d.au()
u.d=d.cs()
d.cs()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.Le(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.agd()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.cZf(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jp(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aKh(v)},
lb(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.k5(a8)==null)return a6
x=a5.a.r.length
if(x===1)return a5.jp(0)
for(x=y.p,w=a6,v=w,u=0;t=a5.a.r,u<t.length;++u){a9=t[u]
s=a5.jp(u)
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
k=A.i8(a6,a6,B.aJ,0,B.bQ,r,a6,0,1,l.a4j(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.V.gah(t)?t[0]:0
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
if(r!=null)r.mp(0,new A.y0(t))}else if(t!==3){t=a9.a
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bci(t.m4(e),t.m2(e),t.m1(e),t.nj(e)))
t=k.a
d=t==null?a6:J.ij(t.gan(t))
if(d==null){t=k.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.V.gan(new Uint8Array(0))
d=J.ij(t)}t=w.a
a0=t==null?a6:J.ij(t.gan(t))
if(a0==null){t=w.a
t=t==null?a6:t.gan(t)
if(t==null)t=D.V.gan(new Uint8Array(0))
a0=J.ij(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.gad(t);t.A();){a4=t.gU(t)
if(a4.gaJ(a4)!==0){r=a4.gi7(a4)
q=a9.a
q===$&&C.a()
p=a4.gir(a4)
o=a9.b
o===$&&C.a()
k.tP(r+q,p+o,a4)}}v.mi(k)
w=k}return v},
agd(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.aku()
x.aEJ(w);++this.f.d
this.O0()
return x},
aKh(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.cs()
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
D.ct.j6(x,0,4096,4098)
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
s=A.i8(m,m,B.aJ,0,B.bQ,w,m,0,1,t.a4j(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.amk[q];o<w;o+=B.b13[q],++p){if(!n.aau(r))return s
n.ahM(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.aau(r))return s
n.ahM(s,o,t,r)}return s},
ahM(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eP(x,e,w,0,0)}},
aat(){var x,w,v,u,t,s=this,r=s.f.iF(6)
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
x.c=new A.y0(new Uint8Array(C.ct(C.c([s.f.cs()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cEE(D.i.eg(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.o7(v,u,t,w)}}s.a.toString
return!0},
aau(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aKu(d))return!1
if(x.as===0)x.O0()
return!0},
O0(){var x,w,v,u=this.f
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
aKu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aKt()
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
t=l.Wr(v,s,t)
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
v=l.Wr(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Wr(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aKt(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aGQ()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.ex(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b4M[w]
t.at=D.i.fO(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Wr(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aGQ(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.cs()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.V.hj(u,1,1+t,v.f.iE(t).h1())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Om.prototype={
P(){return"IcoType."+this.b}}
A.b_T.prototype={
gc0(){return 0},
gbP(){return 0}}
A.ak1.prototype={}
A.b_S.prototype={
gbP(d){return D.i.b6(A.Fg.prototype.gbP.call(this,0),2)},
gIx(){return!(this.d===40&&this.f===32)&&A.Fg.prototype.gIx.call(this)}}
A.ak0.prototype={
k5(d){var x=A.d8(d,!1,null,0)
this.a=x
return this.b=A.cEX(x)},
lb(d,e,f){var x,w,v,u=this
if(u.k5(e)==null)return null
x=u.b.e.length
if(x===1)return u.jp(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jp(v)
if(f==null)continue
if(w==null){f.w=B.bQ
w=f}else w.mi(f)}return w},
jp(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aMr(x,a7,a7+v)
t=new A.a0a(A.cvL())
y.D.a(u)
if(t.Dt(u))return t.fw(0,u)
s=A.qw(!1,14)
s.k0(19778)
s.iq(v)
s.iq(0)
s.iq(0)
a7=A.d8(u,!1,a6,0)
x=A.cCc(A.d8(J.dR(D.V.gan(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.aa()
q=a7.aa()
p=$.i1()
p.$flags&2&&C.I(p)
p[0]=q
q=$.lJ()
o=q[0]
p[0]=a7.aa()
q=q[0]
n=a7.au()
m=a7.au()
l=B.Ri[a7.aa()]
a7.aa()
p[0]=a7.aa()
p[0]=a7.aa()
p=a7.aa()
a7.aa()
k=new A.b_S(x,o,q,r,n,m,l,p,v)
k.a6n(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.eg(1,m):40+4*p
x.b=j
s.a-=4
s.iq(j)
i=A.d8(u,!1,a6,0)
h=new A.aSu(!0)
h.a=i
h.b=k
g=h.jp(0)
if(m>=32)return g
f=32-D.i.ai(o,32)
e=D.i.b6(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b6(A.Fg.prototype.gbP.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iu(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dS(0,a0,a6)
if(a2==null)a2=new A.fb()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.ex(1,a5))>>>0!==0)a2.saJ(0,0)
a2.A();++a3;--a5}}}return g}}
A.aep.prototype={}
A.H_.prototype={}
A.H0.prototype={}
A.Yu.prototype={}
A.b1j.prototype={}
A.Cj.prototype={}
A.b1l.prototype={
ar6(d){var x,w,v,u,t,s=this,r=A.d8(d,!0,null,0)
s.a=r
x=r.Le(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.u7()!==216)return!1
w=s.u7()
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
break}w=s.u7()}return v&&u},
biG(d){var x,w,v,u,t,s,r,q=this
q.a=A.d8(d,!0,null,0)
if(q.u7()!==216)return null
x=new A.b1p()
w=q.u7()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aJ(A.cl("Invalid Block"))
t=q.a
d=t.iu(s-2)
t.d=t.d+(d.c-d.d)
q.aet(w,d)
v=!0
break
case 218:q.agc()
u=!0
break
default:q.agc()
break}w=q.u7()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.av(q.x)
return v&&u?x:t},
mG(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.d8(e,!0,null,0)
p.b_a()
if(p.x.length!==1)throw C.t(A.cl("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aGW(u,t)
v=v===1&&s===2?1:0
x.push(new A.aep(u,v,r===1&&q===2?1:0))}},
b_a(){var x,w,v,u,t,s=this
if(s.u7()!==216)throw C.t(A.cl("Start Of Image marker not found."))
x=s.u7()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aJ(A.cl("Invalid Block"))
w=s.a
u=w.iu(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b_b(x,u)
break
case 219:s.b_f(u)
break
case 192:case 193:case 194:s.aet(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cl("Unhandled frame type "+D.i.jg(x,16)))
case 196:s.b_e(u)
break
case 221:s.e=u.au()
break
case 218:s.b_s(u)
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
break}if(x!==0)throw C.t(A.cl("Unknown JPEG marker "+D.i.jg(x,16)))
break}x=s.u7()}},
agc(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cl("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
u7(){var x,w=this,v=w.a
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
b_g(d){if(d.aa()!==1165519206)return
if(d.au()!==0)return
this.r.mG(0,d)},
b_b(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b1q()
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
s.Le(14+3*w*v,14)}}else if(d===225)t.b_g(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b1j()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.biN()}catch(u){C.bO(u)}},
b_f(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cl("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.rA[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cl("Bad length for DQT block"))},
aet(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cl("Duplicate JPG frame data found."))
x=q.d=new A.akD(C.P(y.p,y.c),C.c([],y.t))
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
q.d.y.m(0,u,new A.Cj(s&15,t&15,x,r))}q.d.na()
q.x.push(q.d)},
b_e(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iu(q)
d.d=d.d+(o.c-o.d)
n=o.h1()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aH2(r,n)}},
b_s(d){var x,w,v,u,t,s,r,q=this,p=d.cs()
if(p<1||p>4)throw C.t(A.cl("Invalid SOS block"))
x=C.wi(p,new A.b1n(q,d),!0,y.c)
w=d.cs()
v=d.cs()
u=d.cs()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.akE(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.n_(0)},
aH2(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.c([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.SG(C.c([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.Yu(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.c([],x)
p=new A.SG(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.H0(s)}++v}++u
if(u<m){s=C.c([],x)
p=new A.SG(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.H0(s)
w=p}}return n[0].a},
aGW(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
d===$&&C.a()
x=a1.f
x===$&&C.a()
w=d<<3>>>0
v=new Int32Array(64)
u=new Uint8Array(64)
t=C.c6(x*8,null,!1,y.ac)
for(s=a1.c,r=a1.d,q=0,p=0;p<x;++p){o=p<<3>>>0
for(n=0;n<8;++n,q=m){m=q+1
t[q]=new Uint8Array(w)}for(l=0;l<d;++l){k=s[r]
k.toString
j=a1.r
j===$&&C.a()
A.dhH(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.SG.prototype={}
A.akD.prototype={
na(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.G(x).i("di<1>"),v=new C.di(x,x.r,x.e,w);v.A();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hq(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hq(v/8/g.r)
for(w=new C.di(x,x.r,x.e,w),v=y.k,t=y.q;w.A();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.hq(D.k.hq(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.hq(D.k.hq(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.k6(l,t)
for(j=0;j<l;++j){i=J.k6(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b1p.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b1q.prototype={}
A.akE.prototype={
n_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaKb():h.gaKd()
else x=h.at===0?h.gaK2():h.gaK4()
else x=h.gaK8()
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
o=D.i.ai(t,v)
v=r.r
v===$&&C.a()
x.$2(r,v[p][o]);++t;++q}}else{q=0
while(!0){v=h.z
v.toString
if(!(q<v))break
for(s=0;s<f;++s){r=g[s]
n=r.a
m=r.b
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aKi(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
yI(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.mN(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cs()
w.ay=x
if(x===255)if(v.cs()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
G8(d){var x,w=new A.H0(d)
for(;x=this.yI(),x!=null;){if(w instanceof A.H0)w=w.a[x]
if(w instanceof A.Yu)return w.a}return null},
Ya(d){var x,w
for(x=0;d>0;){w=this.yI()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
GB(d){var x
if(d==null)return 0
if(d===1)return this.yI()===1?1:-1
x=this.Ya(d)
if(x==null)return 0
if(x>=D.i.ex(1,d-1))return x
return x+D.i.eg(-1,d)+1},
aK9(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.G8(q)
w=x===0?0:r.GB(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.G8(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.GB(t)
e[B.rA[v]]=t;++v}},
aKc(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.G8(v)
w=x===0?0:D.i.eg(this.GB(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aKe(d,e){var x=e[0],w=this.yI()
w.toString
w=D.i.eg(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aK3(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.G8(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.Ya(s)
o.toString
p.CW=o+D.i.eg(1,s)-1
break}x+=16
continue}x+=s
r=B.rA[x]
u=p.GB(t)
q=D.i.eg(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aK5(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.rA[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.G8(t)
if(s==null)throw C.t(A.cl("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.Ya(v)
t.toString
p.CW=t+D.i.eg(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cl("invalid ACn encoding"))
p.cy=p.GB(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.yI()
t.toString
t=D.i.eg(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.yI()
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
if(t!==0){q=p.yI()
q.toString
q=D.i.eg(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aKi(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fV(f,v)*d.b+g
w=D.i.ai(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.P2.prototype={
k5(d){A.d8(d,!0,null,0)
return A.b1m().biG(d)},
lb(d,e,f){var x=A.b1m()
x.mG(0,e)
if(x.x.length!==1)throw C.t(A.cl("only single frame JPEGs supported"))
return A.dfA(x)},
fw(d,e){return this.lb(0,e,null)}}
A.PS.prototype={
P(){return"PngDisposeMode."+this.b}}
A.a09.prototype={
P(){return"PngBlendMode."+this.b}}
A.a0b.prototype={}
A.akv.prototype={}
A.CS.prototype={
P(){return"PngFilterType."+this.b}}
A.baJ.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b0Z.prototype={}
A.a0a.prototype={
Dt(d){var x,w=A.d8(d,!0,null,0).iE(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.Ry[x])return!1
return!0},
k5(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.d8(b4,!0,b2,0)
b1.d=b3
x=b3.iE(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.Ry[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.aa()
n=b1.d.iF(4)
switch(n){case"tEXt":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
l=m.h1()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.ek.fw(0,new Uint8Array(l.subarray(0,C.uR(0,w,k)))),D.ek.fw(0,new Uint8Array(l.subarray(q,C.uR(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
j=A.cB(m,b2,0)
j.aa()
j.aa()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
i=A.cB(m,b2,0)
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
break}if(b1.d.aa()!==A.xD(h,A.xD(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
b3.w=m.h1()
if(b1.d.aa()!==A.xD(s.a(b3.w),A.xD(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iu(o)
q.d=q.d+(m.c-m.d)
b3.x=m.h1()
g=b1.d.aa()
q=b3.x
q.toString
if(g!==A.xD(q,A.xD(new C.cc(n),0)))throw C.t(A.cl("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cl("Invalid gAMA chunk"))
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
q=B.aDW[a3]
a5=B.b8P[a4]
v.push(new A.akv(C.c([],u),f,e,d,a0,a1,a2,q,a5))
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
if(q!=null){q=D.V.n(q,a6)?0:255
a5=new Uint8Array(4)
a5[0]=a8
a5[1]=a9
a5[2]=b0
a5[3]=q
b3.z=new A.FD(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.aej(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.JG()
q=b1.d
J.K(q.a,q.d++)
q=b3.Q
a5=b1.d
m=a5.iu(o-(q.length+2))
a5.d=a5.d+(m.c-m.d)
b3.at=m.h1()
b1.d.d+=4
break
default:q=b1.d
q.d=(q.d+=o)+4
break}if(n==="IEND")break
q=b1.d
if(q.d>=q.c)return b2}return b3},
jp(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.c([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.aa()
r=a9.d.iF(4)
b6=a9.d
q=b6.iu(s)
b6.d=b6.d+(q.c-q.d)
p=q.h1()
u+=p.length
w.push(p)
if(a9.d.aa()!==A.xD(p,A.xD(new C.cc(r),0)))throw C.t(A.cl("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a8)(w),++n){p=w[n]
J.cBL(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cl("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.c([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.aa()
b6=a9.d
b6.iF(4)
b6.d+=4
b6=a9.d
q=b6.iu(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.h1()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a8)(w),++n){p=w[n]
J.cBL(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iC.zf(b1)}catch(k){return b0}j=A.d8(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.u8(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.KW(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.ex(1,b5)
b6=new Uint8Array(h*4)
i=new A.u8(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.KW(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eH
else if(b5===2)a5=B.f8
else{if(b5===4)b6=B.f9
else b6=b5===16?B.cT:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.i8(b0,b0,a5,0,B.bQ,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.yG(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.yG(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.yG(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.yG(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.yG(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.yG(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.yG(j,a6,0,1,1,2,b3,b4>>>1)}else a9.aZl(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.Yw(b2.Q,B.x1,b5)
b2=b2.ax
if(b2.a!==0)a6.b6z(b2)
return a6},
lb(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.k5(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jp(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jp(s)
if(r==null)continue
if(t==null||u==null){t=r.a_C(r.gnZ())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a2T}else o=!1
if(o){q=a0.f
r.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
t.mi(r)
u=r
continue}i=t.x
u=A.BX((i===$?t.x=C.c([],v):i)[q],!1,!1)
h=p.w
if(h===B.a2V){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.FD(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dfc(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a2W&&s>1){i=t.x
if(i===$)i=t.x=C.c([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cz7(u,i[s-2],B.uY,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.I((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a2U?B.uY:B.uX
u=A.cz7(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mi(u)}return t},
fw(d,e){return this.lb(0,e,null)},
yG(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.c([null,null],y.e)
s=C.c([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.QP[J.K(a0.a,a0.d++)]
m=a0.iu(u)
a0.d=a0.d+(m.c-m.d)
d=m.h1()
t[o]=d
o=1-o
f.ahc(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.ml(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.aeu(k,s)
l=a1.a
l=l==null?null:l.dS(j,q,null)
f.YC(l==null?new A.fb():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.YC(a1.jM(j+g,l),s)}}},
aZl(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
if(e===4)x=2
else if(e===2)x=3
else{e=e===6?4:1
x=e}w=x*f.c
v=f.a
u=f.b
t=D.i.Y(v*w+7,3)
s=D.i.Y(w+7,3)
r=C.c6(t,0,!1,y.p)
q=C.c([r,r],y.S)
p=C.c([0,0,0,0],y.t)
f=a0.a
o=f.gad(f)
o.A()
for(n=0,m=0;n<u;++n,m=j){l=B.QP[J.K(d.a,d.d++)]
k=d.iu(t)
d.d=d.d+(k.c-k.d)
f=k.h1()
q[m]=f
j=1-m
g.ahc(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.ml(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.aeu(i,p)
g.YC(o.gU(o),p)
o.A()}}},
ahc(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
qs(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.cs()
if(e===16)return d.au()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cl("Invalid PNG data."))
v=d.a
d.d=w+1
u=J.K(v,w)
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
aeu(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qs(d,w.c)
return
case 2:e[0]=x.qs(d,w.c)
e[1]=x.qs(d,w.c)
e[2]=x.qs(d,w.c)
return
case 3:e[0]=x.qs(d,w.c)
return
case 4:e[0]=x.qs(d,w.c)
e[1]=x.qs(d,w.c)
return
case 6:e[0]=x.qs(d,w.c)
e[1]=x.qs(d,w.c)
e[2]=x.qs(d,w.c)
e[3]=x.qs(d,w.c)
return}throw C.t(A.cl("Invalid color type: "+v+"."))},
YC(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hG(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gcg():0)
return}d.jO(e[0],0,0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hG(w,x,v,d.gcg())
return}}d.jO(w,x,v)
return
case 3:d.se_(0,e[0])
return
case 4:d.jO(e[0],e[1],0)
return
case 6:d.hG(e[0],e[1],e[2],e[3])
return}throw C.t(A.cl("Invalid color type: "+p+"."))}}
A.CT.prototype={
P(){return"PnmFormat."+this.b}}
A.J7.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.baK.prototype={
Dt(d){var x
this.b=A.d8(d,!1,null,0)
x=this.MA()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lb(d,e,f){if(this.k5(e)==null)return null
return this.jp(0)},
k5(d){var x,w,v=this
v.b=A.d8(d,!1,null,0)
x=v.MA()
if(x==="P1"){w=v.a=new A.J7(B.ne)
w.e=B.a2X}else if(x==="P2"){w=v.a=new A.J7(B.ne)
w.e=B.a2Y}else if(x==="P5"){w=v.a=new A.J7(B.ne)
w.e=B.zO}else if(x==="P3"){w=v.a=new A.J7(B.ne)
w.e=B.a2Z}else if(x==="P6"){w=v.a=new A.J7(B.ne)
w.e=B.zP}else return v.b=null
w.a=v.Gv()
w=v.a
w.toString
w.b=v.Gv()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jp(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a2X){x=q.a
w=A.i8(r,r,B.eH,0,B.bQ,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gad(q);q.A();){v=q.gU(q)
if(s.MA()==="1")v.jO(1,1,1)
else v.jO(0,0,0)}return w}else if(x===B.a2Y||x===B.zO){u=s.Gv()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i8(r,r,s.amC(u),0,B.bQ,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.gad(q);q.A();){v=q.gU(q)
t=s.NB(s.a.e,u)
v.jO(t,t,t)}return w}else if(x===B.a2Z||x===B.zP){u=s.Gv()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.i8(r,r,s.amC(u),0,B.bQ,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.gad(q);q.A();)q.gU(q).jO(s.NB(s.a.e,u),s.NB(s.a.e,u),s.NB(s.a.e,u))
return w}return r},
amC(d){if(d>255)return B.cT
if(d>15)return B.aJ
if(d>3)return B.f9
if(d>1)return B.f8
return B.eH},
NB(d,e){if(d===B.zO||d===B.zP)return this.b.cs()
return this.Gv()},
Gv(){var x,w,v=this.MA()
if(J.bM(v)===0)return 0
try{x=C.f6(v,null,null)
return x}catch(w){return 0}},
MA(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.h_(x,0)
w=D.p.fa(t.biM())
if(w.length===0)return""
for(;D.p.cO(w,"#");)w=D.p.fa(this.b.apP(70))
t=y.U
v=C.a3(new C.b2(C.c(w.split(" "),y.T),new A.baL(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cO(v[u],"#")){D.h.sv(v,u)
break}D.h.H(x,v)
if(x.length===0)return""
return D.h.h_(x,0)}}
A.apr.prototype={}
A.aps.prototype={}
A.wG.prototype={}
A.apu.prototype={}
A.apv.prototype={}
A.apy.prototype={}
A.apz.prototype={}
A.a0o.prototype={}
A.apx.prototype={}
A.bbt.prototype={
aFb(d){var x,w,v,u,t=this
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
A.Q_.prototype={
apO(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b_r(d,e,f,g)
break
case 1:if(i==null)i=this.b_o(d,f)
g.toString
this.b_q(d,e,f,g,i,j)
break
default:throw C.t(A.cl("Unsupported compression: "+h))}},
biL(d,e,f,g){return this.apO(d,e,f,g,null,null,0)},
b_o(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b_r(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.V.j6(x,0,w,255)
return}this.c=d.iE(w).h1()},
b_q(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.V.j6(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iu(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aKn(s,x,v)
v+=e}},
aKn(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.oM()
t.$flags&2&&C.I(t)
t[0]=u
s=$.pV()[0]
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
A.uf.prototype={
P(){return"PsdColorMode."+this.b}}
A.bbv.prototype={
aFc(d){var x,w,v=this
v.as=A.d8(d,!0,null,0)
v.aZH()
if(v.c!==943870035)return
x=v.as.aa()
v.as.iE(x)
x=v.as.aa()
v.at=v.as.iE(x)
x=v.as.aa()
v.ax=v.as.iE(x)
w=v.as
v.ay=w.iE(w.c-w.d)},
n_(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b_m()
w.b_n()
w.b_p()
w.ay=w.ax=w.at=w.as=null
return!0},
al9(){if(!this.n_(0))return null
return this.bjm()},
bjm(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.i8(e,e,B.aJ,0,B.bQ,f.b,e,0,4,e,B.aJ,d,!1)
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
if(m==null)m=new A.fb()
l=D.k.I(m.gaA(m))
k=D.k.I(m.gaM())
j=D.k.I(m.gaN(m))
i=D.k.I(m.gaJ(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dS(n+o,q,e)
if(g==null)g=new A.fb()
f.aGE(D.k.I(g.gaA(g)),D.k.I(g.gaM()),D.k.I(g.gaN(g)),D.k.I(g.gaJ(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aGE(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bbw(d,h)
v=A.bbw(e,i)
w=A.bbw(f,j)
x=k
break
case 1818391150:u=A.bby(d,h)
v=A.bby(e,i)
w=A.bby(f,j)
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
case 1935897198:u=A.cwF(d,h)
v=A.cwF(e,i)
w=A.cwF(f,j)
x=k
break
case 1684633120:u=A.bbx(d,h)
v=A.bbx(e,i)
w=A.bbx(f,j)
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
case 1870030194:u=A.cwD(d,h,g,k)
v=A.cwD(e,i,g,k)
w=A.cwD(f,j,g,k)
x=k
break
case 1934387572:u=A.cwG(d,h)
v=A.cwG(e,i)
w=A.cwG(f,j)
x=k
break
case 1749838196:u=A.cwB(d,h)
v=A.cwB(e,i)
w=A.cwB(f,j)
x=k
break
case 1984719220:u=A.cwH(d,h)
v=A.cwH(e,i)
w=A.cwH(f,j)
x=k
break
case 1816947060:u=A.cwC(d,h)
v=A.cwC(e,i)
w=A.cwC(f,j)
x=k
break
case 1884055924:u=A.cwE(d,h)
v=A.cwE(e,i)
w=A.cwE(f,j)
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
case 1936553316:u=A.cwA(d,h)
v=A.cwA(e,i)
w=A.cwA(f,j)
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
n.saA(0,D.k.I(d*t+u*s))
n.saM(D.k.I(e*t+v*s))
n.saN(0,D.k.I(f*t+w*s))
n.saJ(0,D.k.I(g*t+x*s))},
aZH(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.aa()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iE(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.aa()
v.a=v.as.aa()
v.f=v.as.au()
v.r=B.bgX[v.as.au()]},
b_m(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.aa()
v=s.at.au()
x=s.at
u=J.K(x.a,x.d++)
s.at.iF(u)
if((u&1)===0)++s.at.d
u=s.at.aa()
x=s.at
t=x.iu(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.apt())}},
b_n(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.aa()
if((x&1)!==0)++x
w=o.ax.iE(x)
n=y.l
o.w=C.c([],n)
if(x>0){v=w.au()
u=$.oL()
u.$flags&2&&C.I(u)
u[0]=v
t=$.pU()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.apw(C.P(v,u),C.c([],n),C.c([],s))
q.aFd(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].biF(w,o)
x=o.ax.aa()
p=o.ax.iE(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cs()}},
b_p(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.Q_(s)
s.apO(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cHr(r.r,r.f,r.a,r.b,r.x)},
gc0(d){return this.a},
gbP(d){return this.b}}
A.apt.prototype={}
A.apw.prototype={
aFd(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.aa(),a0=$.i1()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.lJ()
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
a0=$.oL()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.pU()[0]
a1.aa()
e.as.push(new A.Q_(v))}u=a1.aa()
if(u!==943868237)throw C.t(A.cl("Invalid PSD layer signature: "+D.i.jg(u,16)))
e.r=a1.aa()
e.w=a1.cs()
a1.cs()
e.y=a1.cs()
if(a1.cs()!==0)throw C.t(A.cl("Invalid PSD layer data"))
t=a1.aa()
s=a1.iE(t)
if(t>0){t=s.aa()
if(t>0){r=s.iE(t)
d=r.d
r.aa()
r.aa()
r.aa()
r.aa()
r.cs()
r.cs()
if(r.c-d===20)r.d+=2
else{r.cs()
r.cs()
r.aa()
r.aa()
r.aa()
r.aa()}}t=s.aa()
if(t>0)new A.bbt().aFb(s.iE(t))
t=s.cs()
s.iF(t)
q=4-D.i.ai(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.aa()
if(u!==943868237)throw C.t(A.cl("PSD invalid signature for layer additional data: "+D.i.jg(u,16)))
n=s.iF(4)
t=s.aa()
m=s.iu(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d2B(n,m))
if(n==="lrFX"){k=A.cB(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iF(4)
h=k.iF(4)
g=k.aa()
if(h==="dsdw"){f=new A.aps()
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
k.iF(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.apv()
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
k.iF(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.apy()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iF(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="iglw"){f=new A.apu()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.au()
k.au()
k.au()
k.au()
k.au()
k.iF(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
if(f.a===2){J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}}else if(h==="bevl"){f=new A.apr()
p.push(f)
f.a=k.aa()
k.aa()
k.aa()
k.aa()
k.iF(8)
k.iF(8)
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
k.au()}}else if(h==="sofi"){f=new A.apz()
p.push(f)
f.a=k.aa()
k.iF(4)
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
biF(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.biL(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cHr(w,v,u,t,x)}}
A.Q0.prototype={}
A.bbu.prototype={
lb(d,e,f){var x,w,v,u=null,t=A.cwz(e)
this.a=t
x=1
if(x===1){t=t.al9()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.al9()
if(f==null)continue
if(w==null){f.w=B.ai1
w=f}else w.mi(f)}return w},
k5(d){return this.a=A.cwz(d)}}
A.a0q.prototype={}
A.ug.prototype={
aX(d,e){return new A.ug(this.a*e,this.b*e,this.c*e)},
al(d,e){return new A.ug(this.a+e.a,this.b+e.b,this.c+e.c)},
aH(d,e){return new A.ug(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lu.prototype={
aX(d,e){var x=this
return new A.lu(x.a*e,x.b*e,x.c*e,x.d*e)},
al(d,e){var x=this
return new A.lu(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aH(d,e){var x=this
return new A.lu(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a0p.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.Q1.prototype={
gbP(d){return this.f},
gc0(d){return this.r}}
A.apA.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.rx.prototype={
sHF(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
Ki(){var x=this.e,w=this.d
if(x)return new A.ug(B.fF[w>>>9],B.fF[w>>>4&31],B.eO[w&15])
else return new A.ug(B.eO[w>>>7&15],B.eO[w>>>3&15],B.rw[w&7])},
Kk(){var x=this.e,w=this.d
if(x)return new A.lu(B.fF[w>>>9],B.fF[w>>>4&31],B.eO[w&15],255)
else return new A.lu(B.eO[w>>>7&15],B.eO[w>>>3&15],B.rw[w&7],B.rw[w>>>11&7])},
Kj(){var x=this.r,w=this.f
if(x)return new A.ug(B.fF[w>>>10],B.fF[w>>>5&31],B.fF[w&31])
else return new A.ug(B.eO[w>>>8&15],B.eO[w>>>4&15],B.eO[w&15])},
Kl(){var x=this.r,w=this.f
if(x)return new A.lu(B.fF[w>>>10],B.fF[w>>>5&31],B.fF[w&31],255)
else return new A.lu(B.eO[w>>>8&15],B.eO[w>>>4&15],B.eO[w&15],B.rw[w>>>12&7])},
FS(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
rL(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sHF(x.FS())
x.d=w>>>1&16383
x.sHF(x.FS())
x.e=(w>>>15&1)===1
x.sHF(x.FS())
x.f=w>>>16&32767
x.sHF(x.FS())
x.r=(w>>>31&1)===1
x.sHF(x.FS())}}
A.bbA.prototype={
k5(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aK7(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aKm(d)
if(x!=null){w.a=d
return w.b=x}x=w.aKk(d)
if(x!=null){w.a=d
return w.b=x}return null},
aKm(d){var x,w,v=A.d8(d,!1,null,0)
if(v.aa()!==52)return null
if(v.aa()!==55727696)return null
x=C.c([0,0,0,0],y.t)
w=new A.Q1(x)
v.aa()
w.b=v.aa()
x[0]=v.cs()
x[1]=v.cs()
x[2]=v.cs()
x[3]=v.cs()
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
aKk(d){var x,w,v=A.d8(d,!1,null,0)
if(v.aa()!==52)return null
x=new A.a0p()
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
aK7(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.d8(d,!1,r,0)
if(p.aa()!==0)return r
x=new A.apA()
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
if((D.i.eg(64,s)&q)>>>0!==0){u=D.i.eg(16,t)
v=1
break}if((D.i.eg(128,s)&q)>>>0!==0){u=D.i.eg(16,t)
break}++t}if(t===10)return r}if((v+1)*2===4)return r
x.b=x.a=u
return x},
jp(d){var x,w,v=this,u=v.b
if(u==null||v.a==null)return null
if(u instanceof A.apA){u=u.a
x=v.b
x=x.gbP(x)
w=v.a
w.toString
return v.VF(u,x,w)}else if(u instanceof A.a0p){u=v.a
u.toString
return v.aKj(u)}else if(u instanceof A.Q1){u=v.a
u.toString
return v.aKl(u)}return null},
lb(d,e,f){if(this.k5(e)==null)return null
return this.jp(0)},
aKj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
if(j<52||l.b==null)return k
x=l.b
x.toString
y.ab.a(x)
w=A.d8(d,!1,k,0)
w.d+=52
v=x.Q
if(v<1)v=(x.d&4096)!==0?6:1
if(v!==1)return k
u=x.a
t=x.b
if(u*t*x.f/8>j-52)return k
switch(x.d&255){case 16:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saA(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saJ(0,(q&15)<<4)}return s
case 17:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
o=w.au()
n=(o&1)!==0?255:0
r.saA(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saJ(0,n)}return s
case 18:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
r.saA(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saJ(0,J.K(w.a,w.d++))}return s
case 19:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
o=w.au()
r.saA(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
o=w.au()
r.saA(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
r.saA(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();)x.gU(x).saA(0,J.K(w.a,w.d++))
return s
case 23:s=A.i8(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.gad(x);x.A();){r=x.gU(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saA(0,m)
r.saM(m)
r.saN(0,m)
r.saJ(0,n)}return s
case 24:return k
case 25:return x.y===0?l.a9_(u,t,w.h1()):l.VF(u,t,w.h1())}return k},
aKl(d){var x,w,v,u=this
if(!(u.b instanceof A.Q1))return null
x=A.d8(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.a9_(v.r,v.f,x.h1())
case 3:return u.VF(v.r,v.f,x.h1())}return null},
a9_(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.i8(b5,b5,B.aJ,0,B.bQ,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.oN(D.V.gan(c7),0,null),c0=new A.rx(b9),c1=new A.rx(J.oN(D.V.gan(c7),0,null)),c2=new A.rx(J.oN(D.V.gan(c7),0,null)),c3=new A.rx(J.oN(D.V.gan(c7),0,null)),c4=new A.rx(J.oN(D.V.gan(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.zj(v,x)<<1>>>0
c0.rL(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.zj(l,p)<<1>>>0
c1.rL(0)
c2.b=A.zj(k,p)<<1>>>0
c2.rL(0)
c3.b=A.zj(l,o)<<1>>>0
c3.rL(0)
c4.b=A.zj(k,o)<<1>>>0
c4.rL(0)
j=c1.Ki()
i=B.dD[r][0]
h=c2.Ki()
g=B.dD[r][1]
f=c3.Ki()
e=B.dD[r][2]
d=c4.Ki()
a0=B.dD[r][3]
a1=c1.Kj()
a2=B.dD[r][0]
a3=c2.Kj()
a4=B.dD[r][1]
a5=c3.Kj()
a6=B.dD[r][2]
a7=c4.Kj()
a8=B.dD[r][3]
a9=B.PJ[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eP(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
VF(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.i8(a4,a4,B.aJ,0,B.bQ,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.oN(D.V.gan(b6),0,null),a9=new A.rx(a8),b0=new A.rx(J.oN(D.V.gan(b6),0,null)),b1=new A.rx(J.oN(D.V.gan(b6),0,null)),b2=new A.rx(J.oN(D.V.gan(b6),0,null)),b3=new A.rx(J.oN(D.V.gan(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.zj(v,x)<<1>>>0
a9.rL(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.zj(l,p)<<1>>>0
b0.rL(0)
b1.b=A.zj(k,p)<<1>>>0
b1.rL(0)
b2.b=A.zj(l,o)<<1>>>0
b2.rL(0)
b3.b=A.zj(k,o)<<1>>>0
b3.rL(0)
j=b0.Kk()
i=B.dD[r][0]
h=b1.Kk()
g=B.dD[r][1]
g=new A.lu(j.a*i,j.b*i,j.c*i,j.d*i).al(0,new A.lu(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.Kk()
i=B.dD[r][2]
i=g.al(0,new A.lu(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.Kk()
g=B.dD[r][3]
f=i.al(0,new A.lu(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.Kl()
h=B.dD[r][0]
i=b1.Kl()
j=B.dD[r][1]
j=new A.lu(g.a*h,g.b*h,g.c*h,g.d*h).al(0,new A.lu(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.Kl()
h=B.dD[r][2]
h=j.al(0,new A.lu(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.Kl()
j=B.dD[r][3]
e=h.al(0,new A.lu(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.PJ[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jN(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.atf.prototype={
mG(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cs()
w.b=e.cs()
x=e.cs()
w.c=x<12?B.b9V[x]:B.u3
e.au()
w.e=e.au()
w.f=e.cs()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cs()
w.Q=e.cs()},
aoo(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.io||w===B.ip){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc0(d){return this.x},
gbP(d){return this.y}}
A.or.prototype={
P(){return"TgaImageType."+this.b}}
A.bkg.prototype={
lb(d,e,f){if(this.k5(e)==null)return null
return this.jp(0)},
k5(d){var x,w,v,u,t=this
t.a=new A.atf(B.u3)
x=A.d8(d,!1,null,0)
t.b=x
w=x.iE(18)
t.a.mG(0,w)
x=t.a
if(!x.aoo())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.io||u===B.ip)x.as=v.iE(x.e*D.i.Y(x.f,3)).h1()
x=t.a
x.ax=t.b.d
return x},
jp(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a4Q)return x.a8Z()
else if(w===B.a4P||w===B.ip)return x.aKp()
else if(w===B.io)return x.a8Z()
return null},
a8V(d,e){var x,w,v,u,t,s,r,q=this,p=A.d8(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.au()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rq(s,w)
e.rp(s,v)
e.ro(s,u)
e.rn(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rq(s,w)
e.rp(s,v)
e.ro(s,u)
e.rn(s,t)}}},
aKp(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.i8(i,i,B.aJ,0,B.bQ,a0,i,0,a1,i,B.aJ,d,h===B.io||h===B.ip)
h=x.a
if((h==null?i:h.geD())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geD()
d.toString
j.a8V(h,d)}w=x.gc0(0)
v=x.gbP(0)-1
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
if(d!=null)d.lt(u,v,q)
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
if(d!=null)d.jN(u,v,q,m,l,k)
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
if(d!=null)d.jN(u,v,q,m,l,k)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}}}else if(h)for(p=0;p<s;++p){d=j.b
q=J.K(d.a,d.d++)
o=u+1
d=x.a
if(d!=null)d.lt(u,v,q)
if(o>=w){--v
if(v<0){u=r
break}u=0}else u=o}else if(f)for(p=0;p<s;++p){n=j.b.au()
k=(n&32768)!==0?0:255
o=u+1
d=x.a
if(d!=null)d.jN(u,v,n>>>7&248,n>>>2&248,(n&31)<<3,k)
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
if(d!=null)d.jN(u,v,q,m,l,k)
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
if(u===B.io||u===B.ip){u=x.f
u=u===16||u===32}else u=!1
v=u}u=x.x
t=x.y
s=v?4:3
x=x.c
r=A.i8(h,h,B.aJ,0,B.bQ,t,h,0,s,h,B.aJ,u,x===B.io||x===B.ip)
x=i.a
u=x.c
if(u===B.io||u===B.ip){x=x.as
x.toString
u=r.a
u=u==null?h:u.geD()
u.toString
i.a8V(x,u)}if(w===8)for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
g=i.b
o=J.K(g.a,g.d++)
g=r.a
if(g!=null)g.lt(p,q,o);++p}}else if(g)for(q=r.gbP(0)-1;q>=0;--q){p=0
while(!0){g=r.a
g=g==null?h:g.a
if(!(p<(g==null?0:g)))break
n=i.b.au()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jN(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbP(0)-1;q>=0;--q){p=0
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
if(g!=null)g.jN(p,q,j,k,l,m);++p}}return r}}
A.bks.prototype={
iD(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cs()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.ex(w,v)+(t.b&B.mB[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cs()}x=D.i.ex(w,d)
v=t.b
u=t.c-d
w=x+(D.i.mN(v,u)&B.mB[d])
t.c=u}return w}}
A.ath.prototype={
k(d){var x=this,w=x.a,v=$.ctv().h(0,w)
if(v!=null)return v.a+": "+x.b.k(0)+" "+x.c
return"<"+w+">: "+x.b.k(0)+" "+x.c},
o0(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iE(x*(w!==B.aA?B.ja[w.a]:0))
switch(w.a){case 1:return u.e=new A.yF(new Uint8Array(C.ct(v.iE(x).h1())))
case 2:return u.e=new A.Hd(x===0?"":v.iF(x-1))
case 7:return u.e=new A.yF(new Uint8Array(C.ct(v.iE(x).h1())))
case 3:return u.e=A.cF7(v,x)
case 4:return u.e=A.cF2(v,x)
case 5:return u.e=A.cF3(v,x)
case 11:return u.e=A.cF8(v,x)
case 12:return u.e=A.cF1(v,x)
case 6:return u.e=new A.BW(new Int8Array(C.ct(J.ctH(D.V.gan(v.h1()),0,x))))
case 8:return u.e=A.cF6(v,x)
case 9:return u.e=A.cF4(v,x)
case 10:return u.e=A.cF5(v,x)
case 0:return null}}}
A.bku.prototype={
bal(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b6(u.a+7,8)
for(w=0,v=0;v<g;++v){u.VD(d,w,f)
w+=x}},
VD(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wa(10)
u=B.Q9[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.r9[(v<<2&12|p.nw(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.ku(4-(s&7))}else if(t===0)throw C.t(A.cl("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cl("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.ku(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.L8[p.nw(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.Nz[p.wa(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.ku(5)
u=B.r9[p.nw(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.op(d,e,f,r)
f+=r
p.ku(4-(s&7))}else if(t===15)throw C.t(A.cl("TIFFFaxDecoder2"))
else{p.op(d,e,f,r)
f+=r
p.ku(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.L0[p.nw(2)]
r=u>>>5&2047
p.op(d,e,f,r)
f+=r
p.ku(2-(u>>>1&15))
p.f[p.d++]=f}else{p.op(d,e,f,r)
f+=r
p.ku(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bam(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b6(x+7,8)
v=C.c6(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.aer()!==1)throw C.t(A.cl("TIFFFaxDecoder3"))
e.VD(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.aer()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.aaz(q,p,v)
n=v[0]
m=v[1]
l=B.PV[e.nw(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.op(d,u,r,m-r)}e.ku(7-j)
r=m
q=r}else if(k===1){e.ku(7-j)
i=o+1
h=i+1
if(p){r+=e.M2()
e.f[o]=r
g=e.M1()
e.op(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.M1()
e.op(d,u,r,g)
r+=g
e.f[o]=r
r+=e.M2()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.op(d,u,r,f-r)
e.ku(7-j)}else throw C.t(A.cl("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.VD(d,u,a1)
u+=w}},
baq(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b6(x+7,8)
v=C.c6(2,null,!1,y.s)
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
a2.aaz(p,o,v)
m=v[0]
l=v[1]
k=B.PV[a2.nw(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.op(a3,t,q,l-q)}a2.ku(7-i)
q=l
p=q}else if(j===1){a2.ku(7-i)
h=n+1
g=h+1
if(o){q+=a2.M2()
r[n]=q
f=a2.M1()
a2.op(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.M1()
a2.op(a3,t,q,f)
q+=f
r[n]=q
q+=a2.M2()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.op(a3,t,q,e-q)
a2.ku(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nw(3)!==7)throw C.t(A.cl("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nw(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nw(1)===0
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
a2.op(a3,t,q,1);++q
n=h}}}else throw C.t(A.cl("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
M2(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wa(10)
u=B.Q9[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.r9[(v<<2&12|r.nw(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.ku(4-(s&7))}else if(t===0)throw C.t(A.cl("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cl("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.ku(10-t)
if((u&1)===0)w=!1}}return x},
M1(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.L8[r.nw(4)]
u=v>>>5&2047
if(u===100){v=B.Nz[r.wa(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.ku(5)
v=B.r9[r.nw(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.ku(4-(s&7))}else if(t===15)throw C.t(A.cl("TIFFFaxDecoder2"))
else{x+=s&2047
r.ku(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.L0[r.nw(2)]
x+=v>>>5&2047
r.ku(2-(v>>>1&15))}else{x+=u
r.ku(4-(v>>>1&15))}w=!0}}return x},
aer(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wa(12)!==1)throw C.t(A.cl("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wa(x)!==0)throw C.t(A.cl(u))
if(x<4)if(v.wa(8)!==0)throw C.t(A.cl(u))
for(;w=v.wa(8),w!==1;)if(w!==0)throw C.t(A.cl(u))}if(v.at===0)return 1
else return v.nw(1)},
aaz(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
op(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.ex(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cz(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.ex(1,7-(s&7))
J.cz(d.a,d.d+q,(v|t)>>>0);++s}},
wa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kQ[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kQ[J.K(u,x+j)&255]
else{t=B.kQ[J.K(u,x+j)&255]
j=k.r
s=B.kQ[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cl("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.ex(r&B.mB[q],p)
l=D.i.fO(t&B.ym[n],8-n)
if(o!==0){l=D.i.ex(l,o)|D.i.fO(s&B.ym[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nw(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.kQ[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kQ[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cl("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fO(s&B.mB[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.ex(s&B.mB[r],-p)|D.i.fO(t&B.ym[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
ku(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.ati.prototype={
aFn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cB(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Oh[u]
s=B.ja[u]
r=d.aa()
if(r*s>4)q=d.aa()
else{q=d.d
d.d=q+4}p=new A.ath(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.o0(0)
o=o==null?g:o.I(0)
h.b=o==null?0:o}else if(v===257){o=p.o0(0)
o=o==null?g:o.I(0)
h.c=o==null?0:o}else if(v===262){n=p.o0(0)
m=n==null?g:n.I(0)
if(m==null)m=17
if(m<17)h.d=B.b7Q[m]
else h.d=B.AX}else if(v===259){o=p.o0(0)
o=o==null?g:o.I(0)
h.e=o==null?0:o}else if(v===258){o=p.o0(0)
o=o==null?g:o.I(0)
h.f=o==null?0:o}else if(v===277){o=p.o0(0)
o=o==null?g:o.I(0)
h.r=o==null?0:o}else if(v===317){o=p.o0(0)
o=o==null?g:o.I(0)
h.z=o==null?0:o}else if(v===339){o=p.o0(0)
n=o==null?g:o.I(0)
h.w=B.b8U[n==null?0:n]}else if(v===320){n=p.o0(0)
if(n!=null){o=J.cTY(D.V.gan(n.r8()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.AY)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.AW)h.y=!0
if(x.aK(0,324)){h.ax=h.BA(322)
h.ay=h.BA(323)
h.ch=h.NA(324)
h.CW=h.NA(325)}else{h.ax=h.Nz(322,h.b)
if(!x.aK(0,278))h.ay=h.Nz(323,h.c)
else{i=h.BA(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.NA(273)
h.CW=h.NA(279)}o=h.b
l=h.ax
h.cx=D.i.fV(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fV(l+o-1,o)
h.dx=h.Nz(266,1)
h.dy=h.BA(292)
h.fr=h.BA(293)
h.BA(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.AV
else if(x===4&&h.r===1)h.x=B.bSB
else if(D.i.ai(x,8)===0){x=h.r
if(x===1)h.x=B.bSC
else if(x===2)h.x=B.bSD
else h.x=B.u6}break
case 2:if(D.i.ai(h.f,8)===0){x=h.r
if(x===3)h.x=B.a4S
else if(x===4)h.x=B.bSF
else h.x=B.u6}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bSE
break
case 4:if(h.f===1&&h.r===1)h.x=B.AV
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a4S
else{if(x.aK(0,530)){n=x.h(0,530).o0(0)
h.Q=n.I(0)
x=h.as=n.iG(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.u6
else if(h.f===8&&h.r===3)h.x=B.bSG}break
default:if(D.i.ai(h.f,8)===0)h.x=B.u6
break}},
fw(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nE,a0=e===B.bU
e=g.f
if(e===1)x=B.eH
else if(e===2)x=B.f8
else{if(e===4)e=B.f9
else if(d&&e===16)e=B.hc
else if(d&&e===32)e=B.hQ
else if(d&&e===64)e=B.iR
else if(a0&&e===8)e=B.iS
else if(a0&&e===16)e=B.iT
else if(a0&&e===32)e=B.iU
else if(e===16)e=B.cT
else e=e===32?B.hR:B.aJ
x=e}w=g.go!=null&&g.d===B.AY
v=w?3:g.r
e=g.b
u=A.i8(f,f,x,0,B.bQ,g.c,f,0,v,f,x,e,w)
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
e.o7(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aKq(a2,u,h,j);++h;++i}++j}return u},
aKq(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.AV){a8.aKa(b0,b1,b2,b3)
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
else if(u===5){w=A.d8(new Uint8Array(p),!1,a9,0)
v=A.cG3()
try{J.cU2(v,A.cB(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cz(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.d8(new Uint8Array(p),!1,a9,0)
a8.a8Y(b0,p,w.a)}else if(u===32946)w=A.d8(B.iC.zf(b0.Ek(0,0,x)),!1,a9,0)
else if(u===8)w=A.d8(B.iC.zf(b0.Ek(0,0,x)),!1,a9,0)
else if(u===6){a8.aUF(new A.P2().fw(0,y.D.a(b0.Ek(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cl("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nE){u=a8.f
if(u===32){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
d=$.EN()[0]}else if(u===64)d=w.Sq()
else if(u===16){u=w.au()
r=$.i5
d=(r!=null?r:A.j2())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lt(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pV()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
d=$.pU()[0]}else d=w.au()
else if(r===32)if(u===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
d=$.lJ()[0]}else d=w.aa()
else d=0
if(a8.d===B.AW){u=b1.a
a0=u==null?a9:u.gcg()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lt(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pV()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pV()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.pU()[0]}else a1=w.au()
if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.pU()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.lJ()[0]}else a1=w.aa()
if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.lJ()[0]}else a2=w.aa()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eP(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nE){u=a8.f
if(u===32){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
u=$.EN()
a3=u[0]
r[0]=w.aa()
a4=u[0]
r[0]=w.aa()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.Sq()
else if(u===16){u=w.au()
r=$.i5
a3=(r!=null?r:A.j2())[u]
u=w.au()
r=$.i5
a4=(r!=null?r:A.j2())[u]
u=w.au()
r=$.i5
a5=(r!=null?r:A.j2())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eP(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pV()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pV()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pV()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pU()[0]}else a3=w.au()
if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pU()[0]}else a4=w.au()
if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pU()[0]}else a5=w.au()}else if(r===32){if(u===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lJ()[0]}else a3=w.aa()
if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lJ()[0]}else a4=w.aa()
if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lJ()[0]}else a5=w.aa()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eP(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nE){u=a8.f
if(u===32){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
u=$.EN()
a3=u[0]
r[0]=w.aa()
a4=u[0]
r[0]=w.aa()
a5=u[0]
r[0]=w.aa()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.Sq()
else if(u===16){u=w.au()
r=$.i5
a3=(r!=null?r:A.j2())[u]
u=w.au()
r=$.i5
a4=(r!=null?r:A.j2())[u]
u=w.au()
r=$.i5
a5=(r!=null?r:A.j2())[u]
u=w.au()
r=$.i5
a6=(r!=null?r:A.j2())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jN(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pV()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pV()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pV()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.oM()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pV()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.pU()[0]}else a3=w.au()
if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.pU()[0]}else a4=w.au()
if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.pU()[0]}else a5=w.au()
if(a8.w===B.bU){u=w.au()
r=$.oL()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.pU()[0]}else a6=w.au()}else if(r===32){if(u===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.lJ()[0]}else a3=w.aa()
if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.lJ()[0]}else a4=w.aa()
if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.lJ()[0]}else a5=w.aa()
if(a8.w===B.bU){u=w.aa()
r=$.i1()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.lJ()[0]}else a6=w.aa()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a4T){a7=A.cMz(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcg()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jN(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cl("Unsupported bitsPerSample: "+u))},
aUF(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dS(v,x,null)
if(u==null)u=new A.fb()
e.tP(v+f,w,u)}},
aKa(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
if(r===32773){q=D.i.ai(a2,8)===0?D.i.b6(a2,8)*u:(D.i.b6(a2,8)+1)*u
x=A.d8(new Uint8Array(a2*u),!1,a1,0)
a0.a8Y(a3,q,x.a)}else if(r===5){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
A.cG3().al8(0,A.cB(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cz(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
try{A.cxd(a0.dx,a0.ax,a0.ay).bal(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
try{A.cxd(a0.dx,a0.ax,a0.ay).bam(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.d8(new Uint8Array(a2*u),!1,a1,0)
try{A.cxd(a0.dx,a0.ax,a0.ay).baq(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.d8(B.iC.zf(a3.Ek(0,0,s)),!1,a1,0)
else if(r===32946)x=A.d8(B.iC.zf(a3.Ek(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cl("Unsupported Compression Type: "+r))
k=new A.bks(x)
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
a2=k.iD(1)
u=a4.a
if(a2===0){if(u!=null)u.eP(e,g,i,0,0)}else if(u!=null)u.eP(e,g,h,0,0)}k.c=0}},
a8Y(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e2(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.oM()
s.$flags&2&&C.I(s)
s[0]=t
r=$.pV()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
Nz(d,e){var x=this.a
if(!x.aK(0,d))return e
x=x.h(0,d).o0(0)
x=x==null?null:x.I(0)
return x==null?0:x},
BA(d){return this.Nz(d,0)},
NA(d){var x,w=this.a
if(!w.aK(0,d))return null
x=w.h(0,d)
w=x.o0(0)
w.toString
return C.wi(x.c,w.gvc(w),!0,y.p)}}
A.KC.prototype={
P(){return"TiffFormat."+this.b}}
A.kZ.prototype={
P(){return"TiffPhotometricType."+this.b}}
A.rO.prototype={
P(){return"TiffImageType."+this.b}}
A.bkv.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.b35.prototype={
al8(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bM(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cl("Invalid LZW Data"))
r.acj()
r.d=r.c=0
v=r.Wp()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.acj()
v=r.Wp()
r.as=0
if(v===257)break
J.cz(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.aaR(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cz(r.r,r.w++,w[s])
r.a6H(u,w[r.as-1])}else{r.aaR(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cz(r.r,r.w++,w[s])
J.cz(r.r,r.w++,w[r.as-1])
r.a6H(u,w[r.as-1])}u=v}v=r.Wp()}},
a6H(d,e){var x,w=this,v=w.y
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
aaR(d){var x,w,v,u,t,s,r=this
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
Wp(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fO(t.c,s)&B.aRr[w-9]},
acj(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.ct.j6(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bkt.prototype={
k5(d){var x=this,w=A.d8(d,!1,null,0)
x.c=w
w=x.Y9(w)
x.a=w
if(w!=null)x.b=A.cv1(A.d8(d,!1,null,0))
return x.a},
jp(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.fw(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lb(d,e,f){var x=this,w=A.d8(e,!1,null,0)
x.c=w
w=x.Y9(w)
x.a=w
if(w==null)return null
return x.jp(0)},
Y9(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.c([],y.R),m=new A.bkv(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.aa()
t=A.cB(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.ati(C.P(v,s),B.AX,B.a4R,B.bSH)
r.aFn(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.aa()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.blJ.prototype={
HY(){var x,w=this.a,v=w.q1()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.q1()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
n_(d){var x,w,v,u=this,t=null
if(!u.aNQ())return t
x=u.b
w=x.a
u.d=A.i8(t,t,B.aJ,0,B.bQ,x.b,t,0,4,t,B.aJ,w,!1)
u.aTY()
if(!u.aYu())return t
x=x.w
if(x.length!==0){v=A.d8(new C.cc(x),!1,t,0)
x=u.d
x.toString
x.e=A.cv1(v)}return u.d},
aNQ(){var x,w,v,u,t=this
if(!t.HY())return!1
t.fr=A.d6d()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.atX(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cJp(x.iu(u))
t.c=u
x.d+=v.d
u.fu(1)
t.c.fu(1)
t.aYD(t.x,t.fr)
t.aYt()
if(!t.aYz(x))return!1
t.aYB()
t.c.fu(1)
t.aYA()
return!0},
aYD(d,e){var x,w,v,u=this,t=u.c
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
aYt(){var x,w,v,u=this,t=u.w,s=u.c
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
u.bv=s
return!0},
aYz(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.eg(1,p.fu(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.Le(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a3I(d.yh(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cJp(d.yh(q-w,d.d-d.b+w))
return w<q},
aYB(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fu(7)
w=i.c.fu(1)!==0?i.c.EG(4):0
v=i.c.fu(1)!==0?i.c.EG(4):0
u=i.c.fu(1)!==0?i.c.EG(4):0
t=i.c.fu(1)!==0?i.c.EG(4):0
s=i.c.fu(1)!==0?i.c.EG(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.y5[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.y7[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.y5[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.y7[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.y5[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.y7[j]}},
aYA(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hS(B.beL[x][w][v][u])!==0?r.c.fu(8):B.aQS[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fu(1)!==0
r.fx=t
if(t)r.fy=r.c.fu(8)},
aZw(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bv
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
aTY(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.a7=j
x=J.k6(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.c([new A.KO(),new A.KO()],j)
m.D=x
j=m.at
j.toString
x=J.k6(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.atY(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bv
t.toString
s=B.xk[t]
r=s*u
q=(s/2|0)*j
m.p1=A.d8(new Uint8Array(16*u+r),!1,l,r)
j=m.R8
j.toString
m.p2=A.d8(new Uint8Array(8*j+q),!1,l,q)
j=m.R8
j.toString
m.p3=A.d8(new Uint8Array(8*j+q),!1,l,q)
j=k.a
m.RG=A.d8(new Uint8Array(j),!1,l,0)
p=k.a+1>>>1
m.rx=A.d8(new Uint8Array(p),!1,l,0)
m.ry=A.d8(new Uint8Array(p),!1,l,0)
k=m.bv
k.toString
o=B.xk[k]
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
x=J.k6(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.atV()
m.k3=x
k=m.at
k.toString
x=J.k6(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.atW(j,new Uint8Array(16))}m.bO=x
k=m.at
k.toString
m.k4=C.c6(k,l,!1,y.B)
m.aZw()
A.d5F()
m.e=new A.blK()
return!0},
aYu(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
u=u.hS(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hS(o.a[1]):2+t.hS(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hS(t)!==0}else n=!1
j.aYy()
if(!n)n=j.aYC(q,s)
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
D.V.j6(x,0,4,0)
j.y1=0
j.b_E()
u=j.bv
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aMS(k))return!1
u=++j.y2}return!0},
b_E(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.d8(a5,!1,a3,40)
w=A.d8(a2.ok,!1,a3,584)
v=A.d8(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bO
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.pV(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.pV(q,4,w,t)
v.pV(q,4,v,t)}}else{for(r=0;r<16;++r)J.cz(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cz(w.a,w.d+t,129)
J.cz(v.a,v.d+t,129)}if(a5){J.cz(v.a,v.d+-33,129)
J.cz(w.a,w.d+-33,129)
J.cz(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xf(-32,16,p.a)
w.xf(-32,8,p.b)
v.xf(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.v1(t,q,q+21,127)
q=w.a
t=w.d+-33
J.v1(q,t,t+9,127)
t=v.a
q=v.d+-33
J.v1(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cB(x,a3,-16)
l=m.JZ()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.v1(q,k,k+4,t)}else m.xf(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.RZ[i])
B.baO[t[i]].$1(h)
n.toString
q=i*16
a2.a9s(n,new A.ml(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cJs(u,a4,s.c[0])
t.toString
B.bgt[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.RZ[i])
n.toString
t=i*16
a2.a9s(n,new A.ml(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cJs(u,a4,s.d)
q.toString
B.O9[q].$1(w)
B.O9[q].$1(v)
q=Math.min(384,384)
g=new A.ml(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.tF(g,w)
k.tF(A.cB(g,a3,16),A.cB(w,a3,4))
f=A.cB(g,a3,32)
e=A.cB(w,a3,128)
k.tF(f,e)
k.tF(A.cB(f,a3,16),A.cB(e,a3,4))}else{k===$&&C.a()
k.aqH(g,w)}}d=new A.ml(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.tF(d,v)
q.tF(A.cB(d,a3,16),A.cB(v,a3,4))
t=A.cB(d,a3,32)
k=A.cB(v,a3,128)
q.tF(t,k)
q.tF(A.cB(t,a3,16),A.cB(k,a3,4))}else{q===$&&C.a()
q.aqH(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.V.ec(p.a,0,16,x.h1(),480)
D.V.ec(p.b,0,8,w.h1(),224)
D.V.ec(p.c,0,8,v.h1(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.pV(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.pV(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.pV(a1+r*t,8,v,k)}++u}},
a9s(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bkx(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.k_(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.k_(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.k_(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.k_(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.blM(f,0,w+u,s,t)
A.blM(f,1,w+v,s,t)
A.blM(f,2,w-v,s,t)
A.blM(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.K1(e,f)
break
default:break}},
aLq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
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
x.a50(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.ayj(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a51(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.ayk(w,k,u)}}else{t=m.R8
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
x.Bi(w,1,k,16,s,v,p)
t.toString
x.Bi(r,1,t,8,s,v,p)
x.Bi(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bcM(w,k,u,v,p)
t.toString
o=A.cB(r,l,4)
n=A.cB(q,l,4)
x.Bh(o,1,t,8,u,v,p)
x.Bh(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Bi(w,k,1,16,s,v,p)
t.toString
x.Bi(r,t,1,8,s,v,p)
x.Bi(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bkR(w,k,u,v,p)
t.toString
x=4*t
o=A.cB(r,l,x)
n=A.cB(q,l,x)
j.Bh(o,t,1,8,u,v,p)
j.Bh(n,t,1,8,u,v,p)}}},
aMF(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aLq(x,w.y2);++x}},
aMS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bv
e.toString
x=B.xk[e]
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
if(d)g.aMF()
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
if(g.a7!=null&&o<n){m=g.xr=g.aKs(o,n-o)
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
g.aZK(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.pV(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.pV(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.pV(s,v,q,8*m)}return!0},
aZK(d,e,f,g){if(f<=0||g<=0)return!1
this.aM8(e,f,g)
this.aM7(e,f,g)
return!0},
Vf(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
OC(d,e,f,g){var x=19077*d
g.m(0,0,this.Vf(x+26149*f+-3644112))
g.m(0,1,this.Vf(x-6419*e-13320*f+2229552))
g.m(0,2,this.Vf(x+33050*e+-4527440))},
Om(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.blW(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.OC(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.OC(w,a4&255,a4>>>16,b2)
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
n=J.K(a5.a,a5.d+w)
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
o=J.K(a6.a,a6.d+o)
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
w=J.K(a6.a,a6.d+w)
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
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cB(b1,e,o)
f.OC(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cB(b2,e,o)
f.OC(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aM7(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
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
q=q==null?null:q.dS(s,u,null);(q==null?new A.fb():q).saJ(0,r)}x.d=x.d+o.a}},
aM8(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.d8(J.dR(l.d.gan(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.Om(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Om(j,x,r,q,w,v,A.cB(i,k,-s),i,e)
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
l.Om(A.cB(x,k,-n),x,r,q,w,v,A.cB(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xf(0,e,x)
l.rx.xf(0,t,w)
l.ry.xf(0,t,v);--p}else if((u&1)===0)l.Om(x,k,w,v,w,v,A.cB(i,k,s),k,e)
return p},
aKs(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.aq=new Uint8Array(n)
x=o.a7
w=new A.bmC(x,m,l)
v=x.cs()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge0())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.auf(B.nH,C.c([],y.J))
t.a=m
t.b=l
n=C.c([],y.A)
u=C.c([],y.F)
s=new Uint32Array(2)
r=new A.atT(x,s)
s=r.d=J.dR(D.ct.gan(s),0,null)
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
u=new A.akw(r,t,n,u)
u.db=m
w.x=u
u.FA(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a5G&&n.aUp()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ai(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.oN(D.V.gan(x),0,null)}else{w.y=!1
w.x.a6S()}}else w.r=1
o.a5=w}n=o.a5
n===$&&C.a()
if(!n.w){x=o.aq
x===$&&C.a()
if(!n.HX(0,d,e,x))return null}n=o.aq
n===$&&C.a()
return A.d8(n,!1,null,d*m)},
aYC(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bO
a3===$&&C.a()
w=a3[a1.y1]
v=A.d8(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.bg2(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.d8(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Wm(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b49(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cz(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Wm(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.ib(a4.a,a3)
l=D.i.ib(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Wm(a5,a2[2],i+(m&1),x.c,0,v)
i=r>0?1:0
m=m>>>1|i<<3
a3=J.K(v.a,v.d)!==0?1:0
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
b49(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.cz(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cz(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cz(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cz(e.a,e.d+(p+48),u)
p+=64}},
aNU(d,e){var x,w,v,u,t,s
if(d.hS(e[3])===0)x=d.hS(e[4])===0?2:3+d.hS(e[5])
else if(d.hS(e[6])===0)x=d.hS(e[7])===0?5+d.hS(159):7+2*d.hS(165)+d.hS(145)
else{w=d.hS(e[8])
v=2*w+d.hS(e[9+w])
u=B.b17[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hS(u[s])
x+=3+D.i.eg(8,v)}return x},
Wm(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hS(p[0])===0)return h
for(;d.hS(p[1])===0;){++h
p=e[B.QL[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.QL[x]].a
if(d.hS(p[2])===0){p=w[1]
v=1}else{v=this.aNU(d,p)
p=w[2]}u=B.b9B[h]
t=d.b
t===$&&C.a()
s=d.a7c(D.i.Y(t,1))
t=d.b
r=B.Q1[t]
d.b=B.PY[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cz(i.a,i.d+u,t*q)}return 16},
aYy(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bO
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hS(145)===0
x.b=n
if(!n){if(o.c.hS(156)!==0)w=o.c.hS(128)!==0?1:3
else w=o.c.hS(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.V.j6(l,m,m+4,w)
D.V.j6(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.b9M[l[j]][w]
q=B.ON[o.c.hS(r[0])]
for(;q>0;)q=B.ON[2*q+o.c.hS(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.V.ec(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hS(142)===0)n=0
else if(o.c.hS(114)===0)n=2
else n=o.c.hS(183)!==0?1:3
x.d=n}}
A.a3I.prototype={
fu(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.ex(this.hS(128),w))>>>0
return x},
EG(d){var x=this.fu(d)
return this.fu(1)===1?-x:x},
hS(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a7c(D.i.Y(v*d,8))
if(w.b<=126)w.b1X()
return x},
a7c(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.mN(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.ex(w,t)
return 1}else{s.b=d
return 0}},
b1X(){var x,w=this,v=w.b
v===$&&C.a()
x=B.Q1[v]
w.b=B.PY[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.blK.prototype={
a51(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.ade(w,e,f))this.M9(w,e)}},
a50(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.ade(w,1,f))this.M9(w,1)}},
ayk(d,e,f){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a51(v,e,f)}},
ayj(d,e,f){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a50(w,e,f)}},
bkR(d,e,f,g,h){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Bh(v,e,1,16,f,g,h)}},
bcM(d,e,f,g,h){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Bh(w,1,e,16,f,g,h)}},
Bi(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cB(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.adf(h,e,a0,a1))if(this.abY(h,e,a2))this.M9(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.ctf()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.pT()[255+s+i]
J.cz(h.a,h.d+x,m)
m=$.pT()[255+r+j]
J.cz(h.a,h.d+w,m)
m=$.pT()[255+q+k]
J.cz(h.a,h.d+v,m)
m=$.pT()[255+p-k]
J.cz(h.a,h.d,m)
m=$.pT()[255+o-j]
J.cz(h.a,h.d+e,m)
m=$.pT()[255+n-i]
J.cz(h.a,h.d+u,m)}h.d+=f}},
Bh(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cB(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.adf(k,e,h,i))if(this.abY(k,e,j))this.M9(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.ctg()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.pT()[255+u+l]
J.cz(k.a,k.d+x,o)
o=$.pT()[255+t+m]
J.cz(k.a,k.d+w,o)
o=$.pT()[255+s-n]
J.cz(k.a,k.d,o)
o=$.pT()[255+r-l]
J.cz(k.a,k.d+e,o)}k.d+=f}},
M9(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.ctf()[1020+x-t],r=$.ctg(),q=r[112+D.i.k_(D.i.Y(s+4,3),32)],p=r[112+D.i.k_(D.i.Y(s+3,3),32)]
d.m(0,w,$.pT()[255+v+p])
d.m(0,0,$.pT()[255+u-q])},
abY(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aMc()
return t[255+x-w]>f||t[255+u-v]>f},
ade(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aMc()[255+w-v]+$.cte()[255+x-u]<=f},
adf(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aMc(),o=255+v
if(2*p[255+u-t]+$.cte()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
tF(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.DN(e,l,0,0,t+n)
A.DN(e,l,1,0,s+o)
A.DN(e,l,2,0,s-o)
A.DN(e,l,3,0,t-n);++w
l+=32}},
bkx(d,e,f,g){this.tF(e,f)
if(g)this.tF(A.cB(e,null,16),A.cB(f,null,4))},
K1(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.DN(e,0,w,x,v)},
aqH(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.K1(d,e)
if(J.K(d.a,d.d+16)!==0)x.K1(A.cB(d,w,16),A.cB(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.K1(A.cB(d,w,32),A.cB(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.K1(A.cB(d,w,48),A.cB(e,w,132))}}
A.blP.prototype={}
A.blT.prototype={}
A.blV.prototype={}
A.a3H.prototype={}
A.blU.prototype={}
A.blL.prototype={}
A.KO.prototype={}
A.atV.prototype={}
A.atX.prototype={}
A.atW.prototype={}
A.atY.prototype={}
A.a3J.prototype={
HY(){var x,w=this.b
if(w.iD(8)!==47)return!1
x=this.c
x.f=B.ud
x.a=w.iD(14)+1
x.b=w.iD(14)+1
x.d=w.iD(1)!==0
if(w.iD(3)!==0)return!1
return!0},
n_(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.HY())return r
x=s.c
s.FA(x.a,x.b,!0)
s.a6S()
w=x.a
s.d=A.i8(r,r,B.aJ,0,B.bQ,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.VC(w,v,u,u,s.gaZC()))return r
x=x.w
if(x.length!==0){t=A.d8(new C.cc(x),!1,r,0)
x=s.d
x.toString
x.e=A.cv1(t)}return s.d},
a6S(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dR(D.ct.gan(x),0,null)
w.cx=v
return!0},
b_w(d){var x,w,v,u=this,t=u.b,s=t.iD(2),r=u.ay,q=D.i.eg(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.atU(B.a5F)
u.ax.push(x)
r=B.bfR[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iD(3)+2
x.e=t
x.d=u.FA(A.DO(x.b,t),A.DO(x.c,x.e),!1)
break
case 3:w=t.iD(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.DO(x.b,v)
x.e=v
x.d=u.FA(w,1,!1)
u.aMq(w,x)
break
case 2:break
default:throw C.t(A.cl("Invalid WebP transform type: "+s))}return!0},
FA(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iD(1)!==0;){t=C.c([u,v],w)
if(!p.b_w(t))throw C.t(A.cl("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iD(1)!==0){s=x.iD(4)
if(!(s>=1&&s<=11))throw C.t(A.cl("Invalid Color Cache"))}else s=0
if(!p.b_k(u,v,s,f))throw C.t(A.cl("Invalid Huffman Codes"))
if(s>0){x=D.i.eg(1,s)
p.r=x
p.w=new A.blQ(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.DO(u,r)
p.x=r===0?4294967295:D.i.eg(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.VC(q,u,v,v,null))throw C.t(A.cl("Failed to decode image data."))
p.e=0
return q},
VC(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fV(a1,a9),a3=D.i.ai(a1,a9),a4=a0.aas(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.FV(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.yP()
r=a4.a
o=r[0].xq(u)
n=0
if(o<256){m=r[1].xq(u)
if(u.a>=32)u.yP()
l=A.cOw(r[2].xq(u),o,m,r[3].xq(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ai(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fO(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.Mt(o-256)
g=r[4].xq(u)
if(u.a>=32)u.yP()
f=a0.ae8(a9,a0.Mt(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ai(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.FV(a0.Q,a0.z,a0.y,a3,a2)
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
if(D.i.ai(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fO(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aUp(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aMw(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a7_(p,x.a*q)
w=x.a
v=w*p
u=w*r.f
x=r.ch
x.toString
q=r.cx
q.toString
t=A.d8(x,!1,null,q)
for(s=0;s<v;++s){q=r.cy
q.toString
x=D.i.Y(J.K(t.a,t.d+s),8)
q.$flags&2&&C.I(q)
q[u+s]=x&255}r.f=d},
aK6(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fV(n,d),l=D.i.ai(n,d),k=o.aas(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.FV(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.yP()
x=k.a
v=x[0].xq(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ai(m,16)===0)o.W1(m)
l=0}}else if(v<280){u=o.Mt(v-256)
t=x[4].xq(n)
if(n.a>=32)n.yP()
s=o.ae8(d,o.Mt(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ai(m,16)===0)o.W1(m)}if(j<h&&(l&g)>>>0!==0){w=o.FV(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.W1(m)
o.e=j
return!0},
W1(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.d8(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.d8(t,!1,null,r*w)
u.ax[0].b7T(w,w+s,x,v)}u.f=d},
aZD(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a7_(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jN(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a7_(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.ct.ec(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.beQ(q,p,x,w,x,o)}},
b_k(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iD(1)!==0){x=l.b.iD(3)+2
w=A.DO(d,x)
v=A.DO(e,x)
u=w*v
t=l.FA(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.k6(k,y.f)
for(p=0;p<k;++p)q[p]=A.cZs()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b5u[n]
if(n===0&&o)m+=D.i.eg(1,f)
if(!l.b_i(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b_i(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
if(o.iD(1)!==0){x=y.t
w=C.c([0,0],x)
v=C.c([0,0],x)
u=C.c([0,0],x)
t=o.iD(1)+1
w[0]=o.iD(o.iD(1)===0?1:8)
v[0]=0
x=t-1
u[0]=x
if(t===2){w[1]=o.iD(8)
v[1]=1
u[1]=x}s=e.b7d(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iD(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.b90[p]]=o.iD(3)
s=this.b_j(r,d,u)
if(s)s=e.ajA(u,d)}return s},
b_j(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cET()
if(!j.ajA(d,19))return!1
x=this.b
if(x.iD(1)!==0){w=2+x.iD(2+2*x.iD(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.yP()
r=j.xq(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aF4[p]
n=B.aKK[p]
m=x.iD(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
Mt(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.eg(2+(d&1),x)+this.b.iD(x)+1},
ae8(d,e){var x,w
if(e>120)return e-120
else{x=B.b5R[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aMq(d,e){var x,w,v,u,t,s,r=D.i.eg(1,D.i.ib(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dR(D.ct.gan(p),0,null)
w=J.dR(D.ct.gan(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
FV(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
aas(d,e){var x=this,w=x.FV(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.akw.prototype={
bc1(d){return this.aMw(d)}}
A.atT.prototype={
apx(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fO(x[0],v)+((x[1]&B.yn[v])>>>0)*(B.yn[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fO(x[1],v-32)}return w},
iD(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.apx()
x=B.yn[d]
w.a+=d
w.yP()
return(v&x)>>>0}else throw C.t(A.cl("Not enough data in input."))},
yP(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.blQ.prototype={}
A.KP.prototype={
P(){return"VP8LImageTransformType."+this.b}}
A.atU.prototype={
beQ(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b6m(h,i,i+(e-d)*s)
break
case 0:t.bii(d,e,h,i)
if(e!==t.c){x=i-s
D.ct.ec(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.b7U(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.DO(s,t.e)
u=i+w*s-v
D.ct.ec(h,u,u+v,f,i)
t.ake(d,e,f,u,h,i)}else t.ake(d,e,f,g,h,i)
break}},
b7T(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ib(8,r),p=this.b,o=this.d
if(q<8){x=D.i.eg(1,r)-1
w=D.i.eg(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cz(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cz(g.a,g.d,r>>>8&255);++g.d}},
ake(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ib(8,p),n=this.b,m=this.d
if(o<8){x=D.i.eg(1,p)-1
w=D.i.eg(1,o)-1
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
b7U(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.eg(1,e)-1,a0=A.DO(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.oM()
o.$flags&2&&C.I(o)
o[0]=p
p=$.pV()
n=p[0]
o[0]=q
m=p[0]
l=$.aMe()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.ctj()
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
bii(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.blR(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.blR(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.eg(1,w)-1
u=A.DO(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.blR(f,g,f[g-n])
r=t+1
q=$.cJr[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cJr[o.d[r]>>>8&15]
r=p}w=g+x
A.blR(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b6m(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bmC.prototype={
ge0(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
HX(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge0())return!1
x=B.bgE[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.V.ec(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aK6(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.VC(s,t.a,t.b,w,u.gbc0())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aKT(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aKT(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a3R.prototype={
aFq(d,e){var x=this,w=d.cs()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.akx.prototype={}
A.ajL.prototype={
ZB(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.V.j6(w.a,0,128,255)
return!0},
ajA(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.ZB(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.UK(w,0,0)}u=new Int32Array(e)
if(!s.aTB(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.UK(v,u[v],t))return!1}return s.f===s.e},
b7d(d,e,f,g,h){var x,w,v,u=this
if(!u.ZB(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.UK(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xq(d){var x,w,v=this,u=d.apx(),t=d.a,s=u&127,r=v.a[s]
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
UK(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.af5(e,f)
for(w=D.i.ex(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.ex(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.af5(D.i.mN(e,f-7),7)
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
w[x]=o}}if(l.aWg(o))l.aWh(o,0)
else if(l.adi(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
af5(d,e){return D.i.fO((B.S7[d&15]<<4|B.S7[D.i.Y(d,4)])>>>0,8-e)},
aWh(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
adi(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aWg(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aTB(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.Yi.prototype={
h(d,e){return this.a[e]}}
A.RN.prototype={
P(){return"WebPFormat."+this.b}}
A.auf.prototype={
gc0(d){return this.a},
gbP(d){return this.b}}
A.aky.prototype={}
A.aue.prototype={
Dt(d){var x=A.d8(d,!1,null,0)
this.b=x
if(!this.aap(x))return!1
return!0},
k5(d){var x,w=this,v=null,u=A.d8(d,!1,v,0)
w.b=u
if(!w.aap(u))return v
u=new A.aky(B.nH,C.c([],y.J))
w.a=u
x=w.b
x.toString
if(!w.aiz(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cxx(x,u).HY())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cxv(x,u).HY())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cl("Unknown format for WebP"))}},
jp(d){var x,w,v,u,t=this,s=t.b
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
return t.a8W(s.yh(x,w),d)}w=x.f
if(w===B.ud){u=s.yh(x.ch,x.ay)
s=t.a
s.toString
return A.cxx(u,s).n_(0)}else if(w===B.Br){u=s.yh(x.ch,x.ay)
s=t.a
s.toString
return A.cxv(u,s).n_(0)}return null},
lb(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.k5(e)==null)return o
x=p.a.e
if(!x)return p.jp(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jp(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.gnZ()
q=t.a
q=q==null?o:q.gds()
if(q==null)q=B.aJ
v=A.i8(o,o,q,t.y,B.bQ,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.BX(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mp(0,o)}}A.cz7(w,t,B.uY,o,o,f.a,f.b,o,o,o,o)
v.mi(w)}return v},
a8W(d,e){var x,w,v,u=null,t=C.c([],y.J),s=new A.aky(B.nH,t)
if(!this.aiz(d,s))return u
if(s.f===B.nH)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.a8W(d.yh(t,x),e)}else{v=d.yh(s.ch,s.ay)
t=s.f
if(t===B.ud)return A.cxx(v,s).n_(0)
else if(t===B.Br)return A.cxv(v,s).n_(0)}return u},
aap(d){if(d.iF(4)!=="RIFF")return!1
d.aa()
if(d.iF(4)!=="WEBP")return!1
return!0},
aiz(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iF(4)
u=d.aa()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aOp(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.Br
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.ud
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.am(s)
o=p.gv(s)
p=p.gv(s)
s=new A.ml(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.bVp
n=d.aa()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.FD(s)
d.au()
break
case"ANMF":if(!this.aNm(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iu(u)
d.d=d.d+(m.c-m.d)
m.h1()
break
case"EXIF":e.toString
e.w=d.iF(u)
break
case"XMP ":e.toString
d.iF(u)
break
default:d.d=s+t
break}s=d.d
l=t-(s-w-r)
if(l>0)d.d=s+l}if(!e.d)e.d=e.at!=null
return e.f!==B.nH},
aOp(d,e){var x,w,v,u,t=d.cs()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.q1()!==0)return!1
v=d.q1()
u=d.q1()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aNm(d,e,f){var x,w=d.q1(),v=d.q1()
d.q1()
d.q1()
x=new A.akx(w*2,v*2,d.q1())
x.aFq(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b_R.prototype={
P(){return"IccProfileCompression."+this.b}}
A.Yw.prototype={
b81(){var x,w=this
if(w.b===B.x1)return w.c
x=B.vk.am3(w.c,null)
w.c=x
w.b=B.x1
return x}}
A.aiU.prototype={
P(){return"FrameType."+this.b}}
A.n9.prototype={
gj7(){var x=this.x
return x===$?this.x=C.c([],y.g):x},
aEW(d,e,f,g){var x,w,v,u=this,t=d.gds(),s=d.gnZ(),r=d.a
u.a8H(g,e,t,s,r==null?null:r.geD())
t=d.b
if(t!=null)u.b=C.k7(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.k7(t,s,s)}u.gj7().push(u)
if(!f){x=d.gj7().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mi(A.Ou((v===$?d.x=C.c([],t):v)[w],e,!1,g))}}},
aEU(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.k7(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.k7(s,x,x)}t.gj7().push(t)
if(!e&&d.gj7().length>1){w=d.gj7().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mi(A.BX((u===$?d.x=C.c([],s):u)[v],!1,!1))}}},
aEV(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gj7().push(i)
if(a6>4)throw C.t(A.cl("An Image can only have 1-4 channels."))
if(a6===3)a7=E.vq
else if(a6===4)a7=E.vp
else{x=a6===1?E.D3:E.D2
a7=x}if(a6===1)a7=E.D3
else if(a6===2)a7=E.D2
else if(a6===3){if(a7!==E.vq&&a7!==E.D1)a7=E.vq}else if(a6===4)if(a7!==E.CZ&&a7!==E.vp&&a7!==E.D_&&a7!==E.D0)a7=E.vp
i.ac4(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ij(x.gan(x))
v=J.dR(e,f,null)
if(h===B.eH)b0=D.k.hq(b2*a6/8)
else if(h===B.f8){x=D.k.hq(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.f9)x=D.k.hq(x/2)
else{u=E.bAF.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.goT()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.V.hj(w,r,o,C.atB(v,q,q+s))}if(a6===3&&a7===E.D1)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaA(n)
n.saA(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.D_)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
n.saA(0,n.gaJ(n))
n.saM(k)
n.saN(0,l)
n.saJ(0,m)}else if(x&&a7===E.D0)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
n.saA(0,n.gaJ(n))
n.saM(m)
n.saN(0,l)
n.saJ(0,k)}else if(x&&a7===E.CZ)for(x=i.a,x=x.gad(x);x.A();){n=x.gU(x)
m=n.gaA(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaJ(n)
n.saA(0,k)
n.saM(l)
n.saN(0,m)
n.saJ(0,j)}}},
mi(d){var x=this
if(d==null)d=A.BX(x,!0,!0)
d.z=x.gj7().length
if(D.h.gaQ(x.gj7())!==d)x.gj7().push(d)
return d},
C3(){return this.mi(null)},
ac4(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Xj(f)
x=!1
if(j==null)if(l)x=w.gds()===B.eH||w.gds()===B.f8||w.gds()===B.f9||w.gds()===B.aJ||w.gds()===B.cT
w.a8H(d,e,g,i,x?w.aJC(g,k,i):j)},
a8H(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hq(d*g/8)
w=new A.Oz($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hq(d/8)
w=new A.Oz($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hq(d*(g<<1>>>0)/8)
w=new A.OB($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hq(d/4)
w=new A.OB($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hq(d*1.5):D.k.hq(d/2)
w=new A.OD($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hq(d/2)
w=new A.OD($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cFb(d,e,g)
else v.a=new A.OE(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.OA(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.OA(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d_2(d,e,g)
break
case 6:v.a=new A.YF(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.YD(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.YE(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d_0(d,e,g)
break
case 10:v.a=A.d_1(d,e,g)
break
case 11:v.a=new A.YC(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gc0(0)+", "+x.gbP(0)+", "+x.gds().b+", "+x.gnZ()+")"},
gc0(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbP(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gds(){var x=this.a
x=x==null?null:x.gds()
return x==null?B.aJ:x},
gt7(){var x=this.e
return x==null?this.e=new A.NT(C.P(y.N,y.P)):x},
axc(d,e){var x=this,w=x.b;(w==null?x.b=C.P(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
gad(d){var x=this.a
return x.gad(x)},
gan(d){var x=this.a
x=x==null?null:x.gan(x)
if(x==null)x=D.V.gan(new Uint8Array(0))
return x},
h1(){var x=this.a
x=x==null?null:J.ij(x.gan(x))
return x==null?J.ij(this.gan(0)):x},
gnZ(){var x=this.a
x=x==null?null:x.geD()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
goM(){var x=this.a
return(x==null?null:x.geD())!=null},
glG(){var x=this.a
x=x==null?null:x.glG()
return x==null?0:x},
anX(d,e){return d>=0&&e>=0&&d<this.gc0(0)&&e<this.gbP(0)},
mK(d,e,f,g){var x=this.a
x=x==null?null:x.mK(d,e,f,g)
if(x==null)x=new A.y0(new Uint8Array(0))
return x},
dS(d,e,f){var x=this.a
x=x==null?null:x.dS(d,e,f)
return x==null?new A.fb():x},
mM(d,e){return this.dS(d,e,null)},
jM(d,e){if(d<0||d>=this.gc0(0)||e<0||e>=this.gbP(0))return new A.fb()
return this.dS(d,e,null)},
aw6(d,e,f){switch(f.a){case 0:return this.jM(D.k.I(d),D.k.I(e))
case 1:case 3:return this.aw7(d,e)
case 2:return this.aw5(d,e)}},
aw7(d,e){var x,w,v,u,t,s,r=this,q=D.k.I(d),p=q-(d>=0?0:1),o=p+1
q=D.k.I(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b0E(d-p,e-x)
v=r.jM(p,x)
u=w>=r.gbP(0)?v:r.jM(p,w)
t=o>=r.gc0(0)?v:r.jM(o,x)
s=o>=r.gc0(0)||w>=r.gbP(0)?v:r.jM(o,w)
return r.mK(q.$4(v.gaA(v),t.gaA(t),u.gaA(u),s.gaA(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaJ(v),t.gaJ(t),u.gaJ(u),s.gaJ(s)))},
aw5(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.I(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.I(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b0D()
r=c4.jM(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jM(c7,w)
n=q?r:c4.jM(c6,w)
m=w<0
l=m||c8>=c4.gc0(0)?r:c4.jM(c8,w)
k=c9>=c4.gc0(0)||m?r:c4.jM(c9,w)
j=c5.$5(t,o.gaA(o),n.gaA(n),l.gaA(l),k.gaA(k))
i=c5.$5(t,o.gaM(),n.gaM(),l.gaM(),k.gaM())
h=c5.$5(t,o.gaN(o),n.gaN(n),l.gaN(l),k.gaN(k))
g=c5.$5(t,o.gaJ(o),n.gaJ(n),l.gaJ(l),k.gaJ(k))
f=q?r:c4.jM(c7,x)
e=c8>=c4.gc0(0)?r:c4.jM(c8,x)
d=c9>=c4.gc0(0)?r:c4.jM(c9,x)
a0=c5.$5(t,f.gaA(f),r.gaA(r),e.gaA(e),d.gaA(d))
a1=c5.$5(t,f.gaM(),r.gaM(),e.gaM(),d.gaM())
a2=c5.$5(t,f.gaN(f),r.gaN(r),e.gaN(e),d.gaN(d))
a3=c5.$5(t,f.gaJ(f),r.gaJ(r),e.gaJ(e),d.gaJ(d))
a4=!p||v>=c4.gbP(0)?r:c4.jM(c7,v)
a5=v>=c4.gbP(0)?r:c4.jM(c6,v)
a6=c8>=c4.gc0(0)||v>=c4.gbP(0)?r:c4.jM(c8,v)
a7=c9>=c4.gc0(0)||v>=c4.gbP(0)?r:c4.jM(c9,v)
a8=c5.$5(t,a4.gaA(a4),a5.gaA(a5),a6.gaA(a6),a7.gaA(a7))
a9=c5.$5(t,a4.gaM(),a5.gaM(),a6.gaM(),a7.gaM())
b0=c5.$5(t,a4.gaN(a4),a5.gaN(a5),a6.gaN(a6),a7.gaN(a7))
b1=c5.$5(t,a4.gaJ(a4),a5.gaJ(a5),a6.gaJ(a6),a7.gaJ(a7))
b2=!p||u>=c4.gbP(0)?r:c4.jM(c7,u)
b3=u>=c4.gbP(0)?r:c4.jM(c6,u)
b4=c8>=c4.gc0(0)||u>=c4.gbP(0)?r:c4.jM(c8,u)
b5=c9>=c4.gc0(0)||u>=c4.gbP(0)?r:c4.jM(c9,u)
b6=c5.$5(t,b2.gaA(b2),b3.gaA(b3),b4.gaA(b4),b5.gaA(b5))
b7=c5.$5(t,b2.gaM(),b3.gaM(),b4.gaM(),b5.gaM())
b8=c5.$5(t,b2.gaN(b2),b3.gaN(b3),b4.gaN(b4),b5.gaN(b5))
b9=c5.$5(t,b2.gaJ(b2),b3.gaJ(b3),b4.gaJ(b4),b5.gaJ(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.mK(D.k.I(c0),D.k.I(c1),D.k.I(c2),D.k.I(c3))},
tP(d,e,f){var x
if(y.C.b(f))if(f.geM(f).geD()!=null)if(this.goM()){x=this.a
if(x!=null)x.eP(d,e,f.ge_(f),0,0)
return}x=this.a
if(x!=null)x.jN(d,e,f.gaA(f),f.gaM(),f.gaN(f),f.gaJ(f))},
gcg(){var x=this.a
x=x==null?null:x.gcg()
return x==null?0:x},
mp(d,e){var x=this.a
return x==null?null:x.mp(0,e)},
av(d){return this.mp(0,null)},
a_E(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gds()
if(a6==null)a6=a2.gnZ()
x=B.Zn.h(0,a4)
w=!1
if(a4===a2.gds())if(a6===a2.gnZ()){v=a2.a
w=(v==null?a3:v.geD())==null}if(w)return A.BX(a2,!1,!1)
for(w=a2.gj7(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a8)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Xj(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.Yw(l,k,new Uint8Array(m.subarray(0,C.uR(0,a3,m.length))))}l=q.w
k=q.r
j=A.i8(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.k7(p,u,u):a3
if(s!=null)s.mi(j)
else s=j
p=j.a
i=p==null?a3:p.geD()
p=j.a
p=p==null?a3:p.geD()
h=p==null?a3:p.gds()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.P(t,t)
f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.fb()
for(p=j.a,p=p.gad(p),e=a3,d=0;p.A();){a0=p.gU(p)
a1=A.cOw(D.k.eA(f.ghQ()*255),D.k.eA(f.ghE()*255),D.k.eA(f.ghL()*255),0)
if(g.aK(0,a1)){o=g.h(0,a1)
o.toString
a0.se_(0,o)}else{g.m(0,a1,d)
a0.se_(0,d)
e=A.pP(f,x,h,a6,e)
i.o7(d,e.gaA(e),e.gaM(),e.gaN(e));++d}f.A()}}else{f=p==null?a3:p.dS(0,0,a3)
if(f==null)f=new A.fb()
for(p=j.a,p=p.gad(p);p.A();){A.pP(f,x,a3,a3,p.gU(p))
f.A()}}if(a5)break}s.toString
return s},
mr(d){return this.a_E(d,!1,null)},
a_C(d){return this.a_E(null,!1,d)},
b6z(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.P(x,x)}for(x=new C.di(d,d.r,d.e,C.G(d).i("di<1>"));x.A();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aJC(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cT?w:256
return new A.u8(new Uint8Array(x*f),x,f)
case 4:x=d===B.cT?w:256
return new A.aoz(new Uint16Array(x*f),x,f)
case 5:x=d===B.cT?w:256
return new A.a_I(new Uint32Array(x*f),x,f)
case 6:x=d===B.cT?w:256
return new A.aox(new Int8Array(x*f),x,f)
case 7:x=d===B.cT?w:256
return new A.aov(new Int16Array(x*f),x,f)
case 8:x=d===B.cT?w:256
return new A.aow(new Int32Array(x*f),x,f)
case 9:x=d===B.cT?w:256
return new A.aos(new Uint16Array(x*f),x,f)
case 10:x=d===B.cT?w:256
return new A.aot(new Float32Array(x*f),x,f)
case 11:x=d===B.cT?w:256
return new A.aou(new Float64Array(x*f),x,f)}}}
A.mg.prototype={
geD(){return null}}
A.Ox.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.ct(w))
return new A.Ox(w,x.a,x.b,x.c)},
gds(){return B.hc},
gan(d){return D.du.gan(this.d)},
glG(){return 16},
goT(){return this.a*this.c*2},
gad(d){return A.cwj(this)},
o5(d,e,f,g,h){return A.uc(A.cwj(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 1},
gpR(){return!0},
mK(d,e,f,g){var x=new Uint16Array(4),w=new A.MV(x)
x[0]=A.he(d)
x[1]=A.he(e)
x[2]=A.he(f)
x[3]=A.he(g)
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IT)||f.d!==this)f=A.cwj(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=A.he(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.he(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.he(g)
if(x>2)v[w+2]=A.he(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.he(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.he(g)
if(x>2){v[w+2]=A.he(h)
if(x>3)v[w+3]=A.he(i)}}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.Oy.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.ct(w))
return new A.Oy(w,x.a,x.b,x.c)},
gds(){return B.hQ},
gan(d){return D.hj.gan(this.d)},
glG(){return 32},
gad(d){return A.cwk(this)},
o5(d,e,f,g,h){return A.uc(A.cwk(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 1},
goT(){return this.a*this.c*4},
gpR(){return!0},
mK(d,e,f,g){var x=new Float32Array(4),w=new A.MW(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IU)||f.d!==this)f=A.cwk(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.YC.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.ct(w))
return new A.YC(w,x.a,x.b,x.c)},
gds(){return B.iR},
gan(d){return D.hk.gan(this.d)},
gv(d){return this.d.byteLength},
glG(){return 64},
gad(d){return A.cwl(this)},
o5(d,e,f,g,h){return A.uc(A.cwl(this),e,f,g,h)},
gcg(){return 1},
goT(){return this.a*this.c*8},
gpR(){return!0},
mK(d,e,f,g){var x=new Float64Array(4),w=new A.MX(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IV)||f.d!==this)f=A.cwl(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2)v[w+2]=h}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&C.I(v)
v[w]=f
if(x>1){v[w+1]=g
if(x>2){v[w+2]=h
if(x>3)v[w+3]=i}}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.YD.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.ct(w))
return new A.YD(w,x.a,x.b,x.c)},
gds(){return B.iT},
gan(d){return D.jn.gan(this.d)},
gad(d){return A.cwm(this)},
o5(d,e,f,g,h){return A.uc(A.cwm(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 32767},
gpR(){return!0},
glG(){return 16},
goT(){return this.a*this.c*2},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int16Array(4),s=new A.MY(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IW)||f.d!==this)f=A.cwm(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.YE.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.ct(w))
return new A.YE(w,x.a,x.b,x.c)},
gds(){return B.iU},
gan(d){return D.db.gan(this.d)},
glG(){return 32},
goT(){return this.a*this.c*4},
gad(d){return A.cwn(this)},
o5(d,e,f,g,h){return A.uc(A.cwn(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 2147483647},
gpR(){return!0},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int32Array(4),s=new A.MZ(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IX)||f.d!==this)f=A.cwn(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.YF.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.ct(w))
return new A.YF(w,x.a,x.b,x.c)},
gds(){return B.iS},
gan(d){return D.jo.gan(this.d)},
goT(){return this.a*this.c},
gad(d){return A.cwo(this)},
o5(d,e,f,g,h){return A.uc(A.cwo(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){return 127},
gpR(){return!0},
glG(){return 8},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Int8Array(4),s=new A.N_(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IY)||f.d!==this)f=A.cwo(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.Oz.prototype={
blh(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
pt(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.ct(v))}x=w.f
x=x==null?null:x.e7(0)
return new A.Oz(v,w.e,x,w.a,w.b,w.c)},
gds(){return B.eH},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?1:x},
gpR(){return!1},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
glG(){return 1},
gad(d){return A.a03(this)},
o5(d,e,f,g,h){return A.uc(A.a03(this),e,f,g,h)},
mK(d,e,f,g){var x=new A.N1(4,0)
x.hG(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.IZ)||f.f!==this)f=A.a03(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a03(w):x).fU(0,d,e)
w.r.jS(0,f)},
eP(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a03(w):x).fU(0,d,e)
w.r.jO(f,g,h)},
jN(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a03(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){},
goT(){return this.e},
geD(){return this.f}}
A.OA.prototype={
pt(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.ct(v))
x=w.e
x=x==null?null:x.e7(0)
return new A.OA(v,x,w.a,w.b,w.c)},
gds(){return B.cT},
gan(d){return D.du.gan(this.d)},
glG(){return 16},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?65535:x},
goT(){return this.a*this.c*2},
gad(d){return A.cwp(this)},
o5(d,e,f,g,h){return A.uc(A.cwp(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpR(){return!0},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint16Array(4),s=new A.N2(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.J_)||f.d!==this)f=A.cwp(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){},
geD(){return this.e}}
A.OB.prototype={
bli(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
pt(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.ct(v))}x=w.f
x=x==null?null:x.e7(0)
return new A.OB(v,w.e,x,w.a,w.b,w.c)},
gds(){return B.f8},
glG(){return 2},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
gad(d){return A.a04(this)},
o5(d,e,f,g,h){return A.uc(A.a04(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?3:x},
gpR(){return!1},
mK(d,e,f,g){var x=new A.N3(4,0)
x.hG(D.k.I(d),D.k.I(e),D.k.I(f),D.k.I(g))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.J0)||f.f!==this)f=A.a04(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a04(w):x).fU(0,d,e)
w.r.jT(0,f)},
eP(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a04(w):x).fU(0,d,e)
w.r.jO(f,g,h)},
jN(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a04(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){},
goT(){return this.e},
geD(){return this.f}}
A.OC.prototype={
pt(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.ct(w))
return new A.OC(w,x.a,x.b,x.c)},
gds(){return B.hR},
gan(d){return D.ct.gan(this.d)},
goT(){return this.a*this.c*4},
glG(){return 32},
gcg(){return 4294967295},
gad(d){return A.cwq(this)},
o5(d,e,f,g,h){return A.uc(A.cwq(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gpR(){return!0},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new Uint32Array(4),s=new A.N4(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dS(d,e,f){if(f==null||!(f instanceof A.J1)||f.d!==this)f=A.cwq(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){}}
A.OD.prototype={
blj(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cL()
this.d=x},
pt(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.ct(v))}x=w.f
x=x==null?null:x.e7(0)
return new A.OD(v,w.e,x,w.a,w.b,w.c)},
gds(){return B.f9},
gan(d){var x=this.d
x===$&&C.a()
return D.V.gan(x)},
gad(d){return A.a05(this)},
o5(d,e,f,g,h){return A.uc(A.a05(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcg(){var x=this.f
x=x==null?null:x.gcg()
return x==null?15:x},
gpR(){return!1},
glG(){return 4},
mK(d,e,f,g){var x=D.k.I(d),w=D.k.I(e),v=D.k.I(f),u=D.k.I(g),t=new A.N5(4,new Uint8Array(2))
t.hG(x,w,v,u)
x=t
return x},
dS(d,e,f){if(f==null||!(f instanceof A.J2)||f.e!==this)f=A.a05(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a05(w):x).fU(0,d,e)
w.r.jU(0,f)},
eP(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a05(w):x).fU(0,d,e)
w.r.jO(f,g,h)},
jN(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a05(w):x).fU(0,d,e)
w.r.hG(f,g,h,i)},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){},
goT(){return this.e},
geD(){return this.f}}
A.OE.prototype={
pt(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.ct(v))
x=w.e
x=x==null?null:x.e7(0)
return new A.OE(v,x,w.a,w.b,w.c)},
gds(){return B.aJ},
gan(d){return D.V.gan(this.d)},
goT(){return this.a*this.c},
glG(){return 8},
gad(d){return A.bam(this)},
o5(d,e,f,g,h){return A.uc(A.bam(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gcg(){var x=this.e
x=x==null?null:x.gcg()
return x==null?255:x},
gpR(){return!1},
mK(d,e,f,g){var x=A.cW0(D.k.I(D.k.aB(d,0,255)),D.k.I(D.k.aB(e,0,255)),D.k.I(D.k.aB(f,0,255)),D.k.I(D.k.aB(g,0,255)))
return x},
dS(d,e,f){if(f==null||!(f instanceof A.J3)||f.d!==this)f=A.bam(this)
f.fU(0,d,e)
return f},
mM(d,e){return this.dS(d,e,null)},
lt(d,e,f){var x=this.c,w=this.d,v=D.k.I(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eP(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2)v[w+2]=D.k.I(h)}},
jN(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.I(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.I(g)
if(x>2){v[w+2]=D.k.I(h)
if(x>3)v[w+3]=D.k.I(i)}}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mp(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.pP(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.aB(C.ca(k.gaA(k)),0,255)
j=m.d
D.V.j6(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.aB(C.ca(k.gaA(k)),0,255)
w=j?0:D.i.aB(C.ca(k.gaM()),0,255)
v=J.cBA(D.V.gan(m.d),0,null)
D.du.j6(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.aB(C.ca(k.gaA(k)),0,255)
w=j?0:D.i.aB(C.ca(k.gaM()),0,255)
u=j?0:D.i.aB(C.ca(k.gaN(k)),0,255)
t=j?0:D.i.aB(C.ca(k.gaJ(k)),0,255)
s=J.oN(D.V.gan(m.d),0,null)
D.ct.j6(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.aB(C.ca(k.gaA(k)),0,255)
w=j?0:D.i.aB(C.ca(k.gaM()),0,255)
u=j?0:D.i.aB(C.ca(k.gaN(k)),0,255)
for(r=A.bam(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.A();){if(q){o=r.c
n=D.k.I(D.i.aB(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geD(){return this.e}}
A.akz.prototype={
P(){return"Interpolation."+this.b}}
A.b9g.prototype={}
A.aos.prototype={
e7(d){return new A.aos(new Uint16Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.du.gan(this.c)},
gds(){return B.hc},
gcg(){return 1},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.he(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.he(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.he(f)
if(v>2)x[d+2]=A.he(g)}},
o4(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
m4(d){var x=this.c[d*this.b],w=$.i5
return(w!=null?w:A.j2())[x]},
m2(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.i5
return(x!=null?x:A.j2())[w]},
m1(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.i5
return(x!=null?x:A.j2())[w]},
nj(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.i5
return(x!=null?x:A.j2())[w]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.aot.prototype={
e7(d){return new A.aot(new Float32Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.hj.gan(this.c)},
gds(){return B.hQ},
gcg(){return 1},
eK(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o7(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.aou.prototype={
e7(d){return new A.aou(new Float64Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.hk.gan(this.c)},
gds(){return B.iR},
gcg(){return 1},
eK(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
o7(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.aov.prototype={
e7(d){return new A.aov(new Int16Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.jn.gan(this.c)},
gds(){return B.iT},
gcg(){return 32767},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.aow.prototype={
e7(d){return new A.aow(new Int32Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.db.gan(this.c)},
gds(){return B.iU},
gcg(){return 2147483647},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.aox.prototype={
e7(d){return new A.aox(new Int8Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.jo.gan(this.c)},
gds(){return B.iS},
gcg(){return 127},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.aoz.prototype={
e7(d){return new A.aoz(new Uint16Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.du.gan(this.c)},
gds(){return B.cT},
gcg(){return 65535},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.a_I.prototype={
e7(d){return new A.a_I(new Uint32Array(C.ct(this.c)),this.a,this.b)},
gan(d){return D.ct.gan(this.c)},
gds(){return B.hR},
gcg(){return 4294967295},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
o4(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
m4(d){return this.c[d*this.b]},
m2(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
m1(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nj(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.u8.prototype={
e7(d){return A.cGS(this)},
gan(d){return D.V.gan(this.c)},
gds(){return B.aJ},
gcg(){return 255},
eK(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.I(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
o7(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.I(f)
if(v>2)x[d+2]=D.k.I(g)}},
KW(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.I(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.I(f)
if(v>2){x[d+2]=D.i.I(g)
if(v>3)x[d+3]=D.i.I(h)}}},
o4(d,e,f){var x=this.b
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
nj(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rq(d,e){return this.eK(0,d,0,e)},
rp(d,e){return this.eK(0,d,1,e)},
ro(d,e){return this.eK(0,d,2,e)},
rn(d,e){return this.eK(0,d,3,e)}}
A.IT.prototype={
e7(d){var x=this
return new A.IT(x.a,x.b,x.c,x.d)},
gds(){return B.hc},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 1},
gi7(d){return this.a},
gir(d){return this.b},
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
w=(x!=null?x:A.j2())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.he(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
gaA(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.he(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.he(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.he(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.i5
w=(x!=null?x:A.j2())[w]}else w=0
return w},
saJ(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaM()
u=u.d
w=this.c
v=A.he(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghQ(){return this.gaA(0)/1},
shQ(d){this.saA(0,d)},
ghE(){return this.gaM()/1},
shE(d){this.saM(d)},
ghL(){return this.gaN(0)/1},
shL(d){this.saN(0,d)},
ghV(){return this.gaJ(0)/1},
shV(d){this.saJ(0,d)},
gja(){return A.jU(this)},
hF(d,e){var x=this
if(x.d.c>0){x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))}},
jO(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.he(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.he(e)
if(t>2)u[v.c+2]=A.he(f)}}},
hG(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.he(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.he(e)
if(t>2){u[v.c+2]=A.he(f)
if(t>3)u[v.c+3]=A.he(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IT){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.IU.prototype={
e7(d){var x=this
return new A.IU(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 1},
gds(){return B.hQ},
gi7(d){return this.a},
gir(d){return this.b},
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
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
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
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:1},
saJ(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghQ(){return this.gaA(0)/1},
shQ(d){this.saA(0,d)},
ghE(){return this.gaM()/1},
shE(d){this.saM(d)},
ghL(){return this.gaN(0)/1},
shL(d){this.saN(0,d)},
ghV(){return this.gaJ(0)/1},
shV(d){this.saJ(0,d)},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hG(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IU){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.IV.prototype={
e7(d){var x=this
return new A.IV(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 1},
gds(){return B.iR},
gi7(d){return this.a},
gir(d){return this.b},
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
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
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
gaJ(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saJ(d,e){var x,w=this.d
if(w.c>3){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+3]=e}},
ghQ(){return this.gaA(0)/1},
shQ(d){this.saA(0,d)},
ghE(){return this.gaM()/1},
shE(d){this.saM(d)},
ghL(){return this.gaN(0)/1},
shL(d){this.saN(0,d)},
ghV(){return this.gaJ(0)/1},
shV(d){this.saJ(0,d)},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hG(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IV){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.IW.prototype={
e7(d){var x=this
return new A.IW(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 32767},
gds(){return B.iT},
gi7(d){return this.a},
gir(d){return this.b},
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
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghQ(){return this.gaA(0)/32767},
shQ(d){this.saA(0,d*32767)},
ghE(){return this.gaM()/32767},
shE(d){this.saM(d*32767)},
ghL(){return this.gaN(0)/32767},
shL(d){this.saN(0,d*32767)},
ghV(){return this.gaJ(0)/32767},
shV(d){this.saJ(0,d*32767)},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IW){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.IX.prototype={
e7(d){var x=this
return new A.IX(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 2147483647},
gds(){return B.iU},
gi7(d){return this.a},
gir(d){return this.b},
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
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghQ(){return this.gaA(0)/2147483647},
shQ(d){this.saA(0,d*2147483647)},
ghE(){return this.gaM()/2147483647},
shE(d){this.saM(d*2147483647)},
ghL(){return this.gaN(0)/2147483647},
shL(d){this.saN(0,d*2147483647)},
ghV(){return this.gaJ(0)/2147483647},
shV(d){this.saJ(0,d*2147483647)},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IX){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.IY.prototype={
e7(d){var x=this
return new A.IY(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 127},
gds(){return B.iS},
gi7(d){return this.a},
gir(d){return this.b},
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
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghQ(){return this.gaA(0)/127},
shQ(d){this.saA(0,d*127)},
ghE(){return this.gaM()/127},
shE(d){this.saM(d*127)},
ghL(){return this.gaN(0)/127},
shL(d){this.saN(0,d*127)},
ghV(){return this.gaJ(0)/127},
shV(d){this.saJ(0,d*127)},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IY){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.bal.prototype={
A(){var x=this,w=x.a
if(w.gi7(w)+1>x.d){w.fU(0,x.b,w.gir(w)+1)
return w.gir(w)<=x.e}return w.A()},
gU(d){return this.a}}
A.IZ.prototype={
e7(d){var x=this
return new A.IZ(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcg(){return this.f.gcg()},
gds(){return B.eH},
gi7(d){return this.a},
gir(d){return this.b},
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
XO(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fO(x[w],v)&1},
og(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.XO(0,d):0
else x=w.o4(0,this.XO(0,0),d)
return x},
jS(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,1)
s=B.b7l[w]
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.og(e)},
m(d,e,f){return this.jS(e,f)},
ge_(d){return this.XO(0,0)},
se_(d,e){this.jS(0,e)},
gaA(d){return this.og(0)},
saA(d,e){this.jS(0,e)},
gaM(){return this.og(1)},
saM(d){this.jS(1,d)},
gaN(d){return this.og(2)},
saN(d,e){this.jS(2,e)},
gaJ(d){return this.og(3)},
saJ(d,e){this.jS(3,e)},
ghQ(){return this.og(0)/this.f.gcg()},
shQ(d){this.jS(0,d*this.f.gcg())},
ghE(){return this.og(1)/this.f.gcg()},
shE(d){this.jS(1,d*this.f.gcg())},
ghL(){return this.og(2)/this.f.gcg()},
shL(d){this.jS(2,d*this.f.gcg())},
ghV(){return this.og(3)/this.f.gcg()},
shV(d){this.jS(3,d*this.f.gcg())},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.jS(0,e.gaA(e))
x.jS(1,e.gaM())
x.jS(2,e.gaN(e))
x.jS(3,e.gaJ(e))},
jO(d,e,f){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2)x.jS(2,f)}}},
hG(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jS(0,d)
if(w>1){x.jS(1,e)
if(w>2){x.jS(2,f)
if(w>3)x.jS(3,g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.IZ){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.og(0)!==x.h(e,0))return!1
if(v>1){if(u.og(1)!==x.h(e,1))return!1
if(v>2){if(u.og(2)!==x.h(e,2))return!1
if(v>3)if(u.og(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.f}}
A.J_.prototype={
e7(d){var x=this
return new A.J_(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcg(){return this.d.gcg()},
gds(){return B.cT},
gi7(d){return this.a},
gir(d){return this.b},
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
if(w!=null)x=w.o4(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.bZ(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.I(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.m4(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.m2(x.d[this.c])
return x},
saM(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaN(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.m1(x.d[this.c])
return x},
saN(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaJ(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nj(x.d[this.c])
return x},
saJ(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.I(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghQ(){return this.gaA(0)/this.d.gcg()},
shQ(d){this.saA(0,d*this.d.gcg())},
ghE(){return this.gaM()/this.d.gcg()},
shE(d){this.saM(d*this.d.gcg())},
ghL(){return this.gaN(0)/this.d.gcg()},
shL(d){this.saN(0,d*this.d.gcg())},
ghV(){return this.gaJ(0)/this.d.gcg()},
shV(d){this.saJ(0,d*this.d.gcg())},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J_){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.J0.prototype={
e7(d){var x=this
return new A.J0(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.f.f},
gcg(){return this.f.gcg()},
gds(){return B.f8},
gajv(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gi7(d){return this.a},
gir(d){return this.b},
fU(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gajv()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gajv()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
XP(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fO(x[w],v)&3},
oh(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.XP(0,d):0
else x=w.o4(0,this.XP(0,0),d)
return x},
jT(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.aB(D.k.I(e),0,3)
s=B.aCy[D.i.Y(w,1)]
v=D.i.ex(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oh(e)},
m(d,e,f){return this.jT(e,f)},
ge_(d){return this.XP(0,0)},
se_(d,e){this.jT(0,e)},
gaA(d){return this.oh(0)},
saA(d,e){this.jT(0,e)},
gaM(){return this.oh(1)},
saM(d){this.jT(1,d)},
gaN(d){return this.oh(2)},
saN(d,e){this.jT(2,e)},
gaJ(d){return this.oh(3)},
saJ(d,e){this.jT(3,e)},
ghQ(){return this.oh(0)/this.f.gcg()},
shQ(d){this.jT(0,d*this.f.gcg())},
ghE(){return this.oh(1)/this.f.gcg()},
shE(d){this.jT(1,d*this.f.gcg())},
ghL(){return this.oh(2)/this.f.gcg()},
shL(d){this.jT(2,d*this.f.gcg())},
ghV(){return this.oh(3)/this.f.gcg()},
shV(d){this.jT(3,d*this.f.gcg())},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.jT(0,e.gaA(e))
x.jT(1,e.gaM())
x.jT(2,e.gaN(e))
x.jT(3,e.gaJ(e))},
jO(d,e,f){var x=this,w=x.f.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2)x.jT(2,f)}}},
hG(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.jT(0,d)
if(w>1){x.jT(1,e)
if(w>2){x.jT(2,f)
if(w>3)x.jT(3,g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J0){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.oh(0)!==x.h(e,0))return!1
if(v>1){if(u.oh(1)!==x.h(e,1))return!1
if(v>2){if(u.oh(2)!==x.h(e,2))return!1
if(v>3)if(u.oh(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.f}}
A.J1.prototype={
e7(d){var x=this
return new A.J1(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geD(){return null},
gcg(){return 4294967295},
gds(){return B.hR},
gi7(d){return this.a},
gir(d){return this.b},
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
ge_(d){return this.gaA(0)},
se_(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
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
ghQ(){return this.gaA(0)/4294967295},
shQ(d){this.saA(0,d*4294967295)},
ghE(){return this.gaM()/4294967295},
shE(d){this.saM(d*4294967295)},
ghL(){return this.gaN(0)/4294967295},
shL(d){this.saN(0,d*4294967295)},
ghV(){return this.gaJ(0)/4294967295},
shV(d){this.saJ(0,d*4294967295)},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))},
jO(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J1){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=J.am(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.J2.prototype={
e7(d){var x=this
return new A.J2(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.e.f},
gcg(){return this.e.gcg()},
gds(){return B.f9},
gi7(d){return this.a},
gir(d){return this.b},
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
XQ(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fO(x[w],v)&15},
oi(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.XQ(0,d):0
else x=w.o4(0,this.XQ(0,0),d)
return x},
jU(d,e){var x,w,v,u,t,s,r=this.e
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
h(d,e){return this.oi(e)},
m(d,e,f){return this.jU(e,f)},
ge_(d){return this.XQ(0,0)},
se_(d,e){this.jU(0,e)},
gaA(d){return this.oi(0)},
saA(d,e){this.jU(0,e)},
gaM(){return this.oi(1)},
saM(d){this.jU(1,d)},
gaN(d){return this.oi(2)},
saN(d,e){this.jU(2,e)},
gaJ(d){return this.oi(3)},
saJ(d,e){this.jU(3,e)},
ghQ(){return this.oi(0)/this.e.gcg()},
shQ(d){this.jU(0,d*this.e.gcg())},
ghE(){return this.oi(1)/this.e.gcg()},
shE(d){this.jU(1,d*this.e.gcg())},
ghL(){return this.oi(2)/this.e.gcg()},
shL(d){this.jU(2,d*this.e.gcg())},
ghV(){return this.oi(3)/this.e.gcg()},
shV(d){this.jU(3,d*this.e.gcg())},
gja(){return A.jU(this)},
hF(d,e){var x=this
x.jU(0,e.gaA(e))
x.jU(1,e.gaM())
x.jU(2,e.gaN(e))
x.jU(3,e.gaJ(e))},
jO(d,e,f){var x=this,w=x.e.c
if(w>0){x.jU(0,d)
if(w>1){x.jU(1,e)
if(w>2)x.jU(2,f)}}},
hG(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.jU(0,d)
if(w>1){x.jU(1,e)
if(w>2){x.jU(2,f)
if(w>3)x.jU(3,g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J2){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){v=u.e.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.oi(0)!==x.h(e,0))return!1
if(v>1){if(u.oi(1)!==x.h(e,1))return!1
if(v>2){if(u.oi(2)!==x.h(e,2))return!1
if(v>3)if(u.oi(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.e}}
A.J3.prototype={
e7(d){var x=this
return new A.J3(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geD(){return this.d.e},
gcg(){return this.d.gcg()},
gds(){return B.aJ},
gi7(d){return this.a},
gir(d){return this.b},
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
if(w!=null)x=w.o4(0,x.d[this.c],e)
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
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.m4(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.I(D.k.aB(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaM(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.m2(w.d[x.c])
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
else w=v>2?w.d[x.c+2]:0}else w=v.m1(w.d[x.c])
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
else w=v>3?w.d[x.c+3]:255}else w=v.nj(w.d[x.c])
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
ghQ(){return this.gaA(0)/this.d.gcg()},
shQ(d){this.saA(0,d*this.d.gcg())},
ghE(){return this.gaM()/this.d.gcg()},
shE(d){this.saM(d*this.d.gcg())},
ghL(){return this.gaN(0)/this.d.gcg()},
shL(d){this.saN(0,d*this.d.gcg())},
ghV(){return this.gaJ(0)/this.d.gcg()},
shV(d){this.saJ(0,d*this.d.gcg())},
gja(){return this.d.c===2?this.gaA(0):A.jU(this)},
hF(d,e){var x=this
if(x.d.e!=null)x.se_(0,e.ge_(e))
else{x.saA(0,e.gaA(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saJ(0,e.gaJ(e))}},
jO(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.I(e)
if(u>2)v[x+2]=D.i.I(f)}}},
hG(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.I(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.I(e)
if(u>2){v[x+2]=D.k.I(f)
if(u>3)v[x+3]=D.k.I(g)}}}},
gad(d){return new A.im(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.J3){x=C.a3(u,C.G(u).i("C.E"))
x=C.bc(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bc(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.am(e)
if(x.gv(e)!==v)return!1
if(u.bZ(0,0)!==x.h(e,0))return!1
if(v>1){if(u.bZ(0,1)!==x.h(e,1))return!1
if(v>2){if(u.bZ(0,2)!==x.h(e,2))return!1
if(v>3)if(u.bZ(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bc(x)},
mr(d){return A.pP(this,null,d,null,null)},
$ieb:1,
$ie5:1,
geM(d){return this.d}}
A.fb.prototype={
e7(d){return new A.fb()},
geM(d){return $.cQd()},
gi7(d){return 0},
gir(d){return 0},
gv(d){return 0},
gcg(){return 0},
gds(){return B.aJ},
geD(){return null},
h(d,e){return 0},
m(d,e,f){},
ge_(d){return 0},
se_(d,e){},
gaA(d){return 0},
saA(d,e){},
gaM(){return 0},
saM(d){},
gaN(d){return 0},
saN(d,e){},
gaJ(d){return 0},
saJ(d,e){},
ghQ(){return 0},
shQ(d){},
ghE(){return 0},
shE(d){},
ghL(){return 0},
shL(d){},
ghV(){return 0},
shV(d){},
gja(){return 0},
hF(d,e){},
jO(d,e,f){},
hG(d,e,f,g){},
fU(d,e,f){},
gU(d){return this},
A(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fb},
gu(d){return 0},
gad(d){return new A.im(this)},
mr(d){return this},
$ieb:1,
$ie5:1}
A.aXo.prototype={
P(){return"FlipDirection."+this.b}}
A.YG.prototype={
k(d){return"ImageException: "+this.a},
$id_:1}
A.ml.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cz(this.a,this.d+e,f)
return f},
pV(d,e,f,g){var x=this.a,w=J.e2(x),v=this.d+d
if(f instanceof A.ml)w.ec(x,v,v+e,f.a,f.d+g)
else w.ec(x,v,v+e,y.L.a(f),g)},
xf(d,e,f){return this.pV(d,e,f,0)},
bg2(d,e,f){var x=this.a,w=this.d+d
J.v1(x,w,w+e,f)},
Ug(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.d8(x.a,x.e,d,w+e)},
iu(d){return this.Ug(d,0,null)},
yh(d,e){return this.Ug(d,0,e)},
Le(d,e){return this.Ug(d,e,null)},
cs(){return J.K(this.a,this.d++)},
iE(d){var x=this.iu(d)
this.d=this.d+(x.c-x.d)
return x},
iF(d){var x,w,v,u,t,s=this
if(d==null){x=C.c([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.hZ(x,0,null)
x.push(t)}throw C.t(A.cl("EOF reached without finding string terminator (length: "+C.F(d)+")"))}return C.hZ(s.iE(d).h1(),0,null)},
JG(){return this.iF(null)},
apP(d){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.hZ(s,0,null)}return C.hZ(s,0,null)},
biM(){return this.apP(256)},
biN(){var x,w,v,u,t=this,s=C.c([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Er(!0).Ba(s,0,null,!0)
s.push(u)}return D.bd.a_V(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
q1(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
aa(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
Sq(){return A.diA(this.a2P())},
a2P(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.eg(w,56)|D.i.eg(v,48)|D.i.eg(u,40)|D.i.eg(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.eg(p,56)|D.i.eg(q,48)|D.i.eg(r,40)|D.i.eg(s,32)|t<<24|u<<16|v<<8|w)>>>0},
Ek(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.aqE(e,f)
x=w.b+w.d+e
return J.aMr(v,x,f<=0?w.c:x+f)},
dL(d){return this.Ek(0,0,0)},
aqE(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dR(D.V.gan(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aMr(u,x,x+v)
return new Uint8Array(C.ct(x))},
h1(){return this.aqE(0,null)},
JZ(){var x=this.a
if(y.D.b(x))return J.oN(D.V.gan(x),x.byteOffset+this.d,null)
return J.oN(D.V.gan(this.h1()),0,null)}}
A.aod.prototype={
bb(d){var x,w,v=this
if(v.a===v.c.length)v.aMp()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
l1(d){var x,w,v,u,t=this,s=J.bM(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.a9L(w-u)
D.V.hj(v,x,w,d)
t.a+=s},
k0(d){var x=this
if(x.b){x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)},
iq(d){var x=this
if(x.b){x.bb(D.i.Y(d,24)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,24)&255)},
bl9(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dR(D.hj.gan(v),0,null)
if(w.b){w.bb(x[3])
w.bb(x[2])
w.bb(x[1])
w.bb(x[0])
return}w.bb(x[0])
w.bb(x[1])
w.bb(x[2])
w.bb(x[3])},
bla(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dR(D.hk.gan(v),0,null)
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
D.V.hj(u,0,v,w)
this.c=u},
aMp(){return this.a9L(null)},
gv(d){return this.a}}
A.Q8.prototype={
I(d){var x=this.b
return x===0?0:D.i.fV(this.a,x)},
r9(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Q8&&this.a===e.a&&this.b===e.b},
gu(d){return C.aH(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
k(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(ml)","z(qP,z,z)","z([z])","~(Cj,B<z>)","~(z,z,z,z,z,dP)","~(q,qh)","~(z)","B<z>(B<z>{level:z?,windowBits:z})","~(z,km)","Cj(z)"])
A.b_W.prototype={
$2(d,e){var x=A.cF0(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b_X.prototype={
$2(d,e){var x=e.e7(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b_Y.prototype={
$2(d,e){var x=A.cF0(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aOE.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hG(x.ch.m4(d),x.ch.m2(d),x.ch.m1(d),x.ch.nj(d))}else w.hG(d,e,f,g)
w.A();++u.a}},
$S:948}
A.aVJ.prototype={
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
$S:1203}
A.b1n.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.cs(),r=t.cs()
t=this.a
if(!t.d.y.aK(0,s))throw C.t(A.cl("Invalid Component in SOS block"))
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
A.baL.prototype={
$1(d){return d!==""},
$S:7}
A.blW.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:180}
A.b0E.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:950}
A.b0D.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:951};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.aw8.prototype,"gbbC",0,1,null,["$3$level$windowBits","$1"],["am1","qL"],7,0,0)
x(A.km.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.yF.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hi.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.w_.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.He.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.BW.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hh.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hf.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
x(A.Hg.prototype,"gvc",1,0,function(){return[0]},["$1","$0"],["iG","I"],2,0,0)
var s
w(s=A.akE.prototype,"gaK8","aK9",3)
w(s,"gaKb","aKc",3)
w(s,"gaKd","aKe",3)
w(s,"gaK2","aK3",3)
w(s,"gaK4","aK5",3)
v(A,"diR","d5L",0)
v(A,"diK","d5D",0)
v(A,"diI","d5B",0)
v(A,"diP","d5J",0)
v(A,"diQ","d5K",0)
v(A,"diO","d5I",0)
v(A,"diN","d5H",0)
v(A,"diM","d5G",0)
v(A,"diT","d5N",0)
v(A,"diS","d5M",0)
v(A,"diL","d5E",0)
v(A,"diJ","d5C",0)
v(A,"dj3","d5Y",0)
v(A,"dj1","d5W",0)
v(A,"diU","d5O",0)
v(A,"diW","d5Q",0)
v(A,"diV","d5P",0)
v(A,"diX","d5R",0)
v(A,"dj4","d5Z",0)
v(A,"dj2","d5X",0)
v(A,"diY","d5S",0)
v(A,"diZ","d5T",0)
v(A,"dj_","d5U",0)
v(A,"dj0","d5V",0)
u(A.a3J.prototype,"gaZC","aZD",6)
u(A.akw.prototype,"gbc0","bc1",6)
t(A,"cA3",3,null,["$3"],["d6_"],1,0)
t(A,"dj5",3,null,["$3"],["d60"],1,0)
t(A,"dja",3,null,["$3"],["d65"],1,0)
t(A,"djb",3,null,["$3"],["d66"],1,0)
t(A,"djc",3,null,["$3"],["d67"],1,0)
t(A,"djd",3,null,["$3"],["d68"],1,0)
t(A,"dje",3,null,["$3"],["d69"],1,0)
t(A,"djf",3,null,["$3"],["d6a"],1,0)
t(A,"djg",3,null,["$3"],["d6b"],1,0)
t(A,"djh",3,null,["$3"],["d6c"],1,0)
t(A,"dj6",3,null,["$3"],["d61"],1,0)
t(A,"dj7",3,null,["$3"],["d62"],1,0)
t(A,"dj8",3,null,["$3"],["d63"],1,0)
t(A,"dj9",3,null,["$3"],["d64"],1,0)
t(A,"djl",6,null,["$6"],["d6x"],4,0)
t(A,"djm",6,null,["$6"],["d6y"],4,0)
t(A,"djk",6,null,["$6"],["d6w"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.b_H,A.bn3,A.bn4,A.aSk,A.t1,A.bMv,A.cfq,A.b0M,A.bn2,A.aw8,A.b0T,A.b8H,A.im,A.tM,A.azU,A.ahI,A.qh,A.km,A.aOF,A.Fg,A.aS7,A.aS3,A.ahQ,A.aVH,A.ahR,A.ahS,A.ahT,A.Xp,A.aE2,A.Yb,A.Yc,A.aj3,A.b_T,A.ak1,A.aep,A.H_,A.b1j,A.Cj,A.b1l,A.SG,A.akD,A.b1p,A.b1q,A.akE,A.a0b,A.baJ,A.wG,A.Q0,A.bbt,A.Q_,A.bbv,A.apt,A.apw,A.a0q,A.a0p,A.Q1,A.apA,A.rx,A.atf,A.bks,A.ath,A.bku,A.ati,A.bkv,A.b35,A.blJ,A.a3I,A.blK,A.blP,A.blT,A.blV,A.a3H,A.blU,A.blL,A.KO,A.atV,A.atX,A.atW,A.atY,A.a3J,A.atT,A.blQ,A.atU,A.bmC,A.a3R,A.ajL,A.Yi,A.auf,A.Yw,A.b9g,A.bal,A.YG,A.ml,A.aod,A.Q8])
w(A.cln,A.bn3)
w(A.clo,A.bn4)
x(C.i_,[A.Sb,A.adt,A.aPT,A.n5,A.adc,A.n8,A.mb,A.NY,A.Gn,A.tC,A.Om,A.PS,A.a09,A.CS,A.CT,A.uf,A.or,A.KC,A.kZ,A.rO,A.KP,A.RN,A.b_R,A.aiU,A.akz,A.aXo])
w(A.b0S,A.b0T)
w(A.aoe,A.b8H)
x(C.C,[A.MV,A.MW,A.MX,A.MY,A.MZ,A.N_,A.N1,A.N2,A.N3,A.N4,A.N5,A.y0,A.n9,A.mg,A.IT,A.IU,A.IV,A.IW,A.IX,A.IY,A.IZ,A.J_,A.J0,A.J1,A.J2,A.J3,A.fb])
x(A.y0,[A.aej,A.FD])
w(A.NT,A.tM)
x(C.ho,[A.b_W,A.b_X,A.b_Y,A.blW])
x(A.km,[A.yF,A.Hd,A.Hi,A.w_,A.He,A.BW,A.Hh,A.Hf,A.Hg,A.Or,A.Oq,A.Os])
x(A.aS7,[A.Vs,A.aVI,A.aZ7,A.ak0,A.P2,A.a0a,A.baK,A.bbu,A.bbA,A.bkg,A.bkt,A.aue])
x(C.eA,[A.aOE,A.aVJ,A.b1n,A.baL,A.b0E,A.b0D])
w(A.aSu,A.Vs)
w(A.b0V,A.aVH)
x(A.b0V,[A.akr,A.b0W,A.b0X,A.b0Y,A.akt])
w(A.aks,A.Xp)
w(A.aku,A.Yc)
w(A.b_S,A.Fg)
x(A.H_,[A.H0,A.Yu])
w(A.akv,A.a0b)
w(A.b0Z,A.baJ)
w(A.J7,A.aS3)
x(A.wG,[A.apr,A.aps,A.apu,A.apv,A.apy,A.apz])
x(A.Q0,[A.a0o,A.apx])
x(A.a0q,[A.ug,A.lu])
w(A.akw,A.a3J)
w(A.akx,A.a3R)
w(A.aky,A.auf)
x(A.mg,[A.Ox,A.Oy,A.YC,A.YD,A.YE,A.YF,A.Oz,A.OA,A.OB,A.OC,A.OD,A.OE])
x(A.b9g,[A.aos,A.aot,A.aou,A.aov,A.aow,A.aox,A.aoz,A.a_I,A.u8])})()
C.ef(b.typeUniverse,JSON.parse('{"MV":{"eb":[],"C":["bC"],"C.E":"bC"},"MW":{"eb":[],"C":["bC"],"C.E":"bC"},"MX":{"eb":[],"C":["bC"],"C.E":"bC"},"MY":{"eb":[],"C":["bC"],"C.E":"bC"},"MZ":{"eb":[],"C":["bC"],"C.E":"bC"},"N_":{"eb":[],"C":["bC"],"C.E":"bC"},"N1":{"eb":[],"C":["bC"],"C.E":"bC"},"N2":{"eb":[],"C":["bC"],"C.E":"bC"},"N3":{"eb":[],"C":["bC"],"C.E":"bC"},"N4":{"eb":[],"C":["bC"],"C.E":"bC"},"N5":{"eb":[],"C":["bC"],"C.E":"bC"},"y0":{"eb":[],"C":["bC"],"C.E":"bC"},"aej":{"eb":[],"C":["bC"],"C.E":"bC"},"FD":{"eb":[],"C":["bC"],"C.E":"bC"},"yF":{"km":[]},"Hd":{"km":[]},"Hi":{"km":[]},"w_":{"km":[]},"He":{"km":[]},"BW":{"km":[]},"Hh":{"km":[]},"Hf":{"km":[]},"Hg":{"km":[]},"Or":{"km":[]},"Oq":{"km":[]},"Os":{"km":[]},"aks":{"Xp":[]},"aku":{"Yc":[]},"H0":{"H_":[]},"Yu":{"H_":[]},"akv":{"a0b":[]},"apr":{"wG":[]},"aps":{"wG":[]},"apu":{"wG":[]},"apv":{"wG":[]},"apy":{"wG":[]},"apz":{"wG":[]},"a0o":{"Q0":[]},"apx":{"Q0":[]},"ug":{"a0q":["ug"]},"lu":{"a0q":["lu"]},"akx":{"a3R":[]},"n9":{"C":["e5"],"C.E":"e5"},"mg":{"C":["e5"]},"Ox":{"mg":[],"C":["e5"],"C.E":"e5"},"Oy":{"mg":[],"C":["e5"],"C.E":"e5"},"YC":{"mg":[],"C":["e5"],"C.E":"e5"},"YD":{"mg":[],"C":["e5"],"C.E":"e5"},"YE":{"mg":[],"C":["e5"],"C.E":"e5"},"YF":{"mg":[],"C":["e5"],"C.E":"e5"},"Oz":{"mg":[],"C":["e5"],"C.E":"e5"},"OA":{"mg":[],"C":["e5"],"C.E":"e5"},"OB":{"mg":[],"C":["e5"],"C.E":"e5"},"OC":{"mg":[],"C":["e5"],"C.E":"e5"},"OD":{"mg":[],"C":["e5"],"C.E":"e5"},"OE":{"mg":[],"C":["e5"],"C.E":"e5"},"IT":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"IU":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"IV":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"IW":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"IX":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"IY":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"IZ":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"J_":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"J0":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"J1":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"J2":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"J3":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"fb":{"e5":[],"eb":[],"C":["bC"],"C.E":"bC"},"YG":{"d_":[]},"e5":{"eb":[],"C":["bC"]}}'))
var y=(function rtii(){var x=C.a4
return{G:x("eb"),n:x("ahQ"),W:x("ahS"),f:x("Yi"),x:x("ajL"),Y:x("ak1"),P:x("qh"),r:x("km"),I:x("mg"),k:x("YR"),E:x("D<aep>"),Q:x("D<ahR>"),m:x("D<Xp>"),b:x("D<Yc>"),A:x("D<Yi>"),g:x("D<n9>"),M:x("D<B<B<B<z>>>>"),o:x("D<B<B<z>>>"),S:x("D<B<z>>"),d:x("D<a0b>"),X:x("D<Q_>"),u:x("D<wG>"),l:x("D<apw>"),T:x("D<q>"),R:x("D<ati>"),a:x("D<dP>"),h:x("D<KO>"),F:x("D<atU>"),J:x("D<a3R>"),_:x("D<azU>"),H:x("D<SG>"),t:x("D<z>"),v:x("D<H_?>"),j:x("D<akD?>"),w:x("D<qP?>"),e:x("D<dP?>"),y:x("D<~(ml)>"),c:x("Cj"),q:x("B<YR>"),z:x("B<a3H>"),K:x("B<KO>"),L:x("B<z>"),C:x("e5"),aG:x("Q_"),a2:x("apt"),cK:x("a0o"),O:x("Q0"),ab:x("a0p"),aM:x("Q1"),i:x("Q8"),N:x("q"),aL:x("ath"),bk:x("qP"),D:x("dP"),V:x("a3H"),bQ:x("atV"),bl:x("atW"),bt:x("atY"),U:x("b2<q>"),bc:x("aE2"),p:x("z"),a7:x("akq?"),bT:x("B<H_?>?"),ac:x("dP?"),ak:x("a3I?"),B:x("KO?"),Z:x("atX?"),s:x("z?")}})();(function constants(){var x=a.makeConstList
B.uX=new A.adc(0,"direct")
B.uY=new A.adc(1,"alpha")
B.Ce=new A.mb(0,"none")
B.uZ=new A.mb(3,"bitfields")
B.v_=new A.mb(6,"alphaBitfields")
B.lF=new A.adt(0,"littleEndian")
B.jX=new A.adt(1,"bigEndian")
B.iC=new A.bn2()
B.aaz=new A.aw8()
B.aaT=new A.cln()
B.vk=new A.clo()
B.D4=new A.aPT(4,"luminance")
B.ahq=new A.Gn(0,"red")
B.ahr=new A.Gn(1,"green")
B.ahs=new A.Gn(2,"blue")
B.aht=new A.Gn(3,"alpha")
B.ahu=new A.Gn(4,"other")
B.EQ=new A.NY(0,"uint")
B.wH=new A.NY(1,"half")
B.wI=new A.NY(2,"float")
B.ER=new A.tC(0,"none")
B.ahU=new A.aXo(2,"both")
B.eH=new A.n5(0,"uint1")
B.f8=new A.n5(1,"uint2")
B.hQ=new A.n5(10,"float32")
B.iR=new A.n5(11,"float64")
B.f9=new A.n5(2,"uint4")
B.aJ=new A.n5(3,"uint8")
B.cT=new A.n5(4,"uint16")
B.hR=new A.n5(5,"uint32")
B.iS=new A.n5(6,"int8")
B.iT=new A.n5(7,"int16")
B.iU=new A.n5(8,"int32")
B.hc=new A.n5(9,"float16")
B.ai1=new A.aiU(1,"page")
B.bQ=new A.aiU(2,"sequence")
B.x1=new A.b_R(1,"deflate")
B.Fx=new A.Om(2,"cur")
B.aA=new A.n8(0,"none")
B.Gi=new A.n8(1,"byte")
B.Gj=new A.n8(10,"sRational")
B.Gk=new A.n8(11,"single")
B.Gl=new A.n8(12,"double")
B.cg=new A.n8(2,"ascii")
B.bX=new A.n8(3,"short")
B.dp=new A.n8(4,"long")
B.eu=new A.n8(5,"rational")
B.Gm=new A.n8(6,"sByte")
B.hX=new A.n8(7,"undefined")
B.Gn=new A.n8(8,"sShort")
B.Go=new A.n8(9,"sLong")
B.alm=new A.akz(0,"nearest")
B.c_4=new A.akz(1,"linear")
B.xk=x([0,2,8],y.t)
B.amk=x([0,4,2,1],y.t)
B.aic=new A.Om(0,"invalid")
B.aid=new A.Om(1,"ico")
B.amn=x([B.aic,B.aid,B.Fx],C.a4("D<Om>"))
B.Ku=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aCy=x([252,243,207,63],y.t)
B.bJ9=new A.PS(0,"none")
B.a2V=new A.PS(1,"background")
B.a2W=new A.PS(2,"previous")
B.aDW=x([B.bJ9,B.a2V,B.a2W],C.a4("D<PS>"))
B.L0=x([292,260,226,226],y.t)
B.aF2=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aF4=x([2,3,7],y.t)
B.L8=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aF8=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aKK=x([3,3,11],y.t)
B.yi=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.N3=x([B.yi,B.yi,B.yi],y.S)
B.b0Y=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b6P=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b70=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bbo=x([B.b0Y,B.b6P,B.b70],y.S)
B.bbF=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aPg=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aKS=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bd8=x([B.bbF,B.aPg,B.aKS],y.S)
B.aYE=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bbu=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bfM=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.baf=x([B.aYE,B.bbu,B.bfM],y.S)
B.baz=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b0W=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.baN=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aV0=x([B.baz,B.b0W,B.baN],y.S)
B.b7I=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bgG=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bgF=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b4W=x([B.b7I,B.bgG,B.bgF],y.S)
B.aSF=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bgT=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.b9S=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bbn=x([B.aSF,B.bgT,B.b9S],y.S)
B.Nv=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bck=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.b9i=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bht=x([B.Nv,B.bck,B.b9i],y.S)
B.b4G=x([B.N3,B.bbo,B.bd8,B.baf,B.aV0,B.b4W,B.bbn,B.bht],y.o)
B.bfV=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b0X=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bfU=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.b8t=x([B.bfV,B.b0X,B.bfU],y.S)
B.bdb=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bef=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.b97=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bfa=x([B.bdb,B.bef,B.b97],y.S)
B.beK=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bgs=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bbq=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.b9r=x([B.beK,B.bgs,B.bbq],y.S)
B.b5P=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.beF=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aF1=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bfp=x([B.b5P,B.beF,B.aF1],y.S)
B.aQQ=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.amp=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.beP=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bav=x([B.aQQ,B.amp,B.beP],y.S)
B.bee=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bbb=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b6E=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b76=x([B.bee,B.bbb,B.b6E],y.S)
B.bhu=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b4A=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.beI=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aT3=x([B.bhu,B.b4A,B.beI],y.S)
B.amq=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aFb=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bek=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aSP=x([B.amq,B.aFb,B.bek],y.S)
B.bdM=x([B.b8t,B.bfa,B.b9r,B.bfp,B.bav,B.b76,B.aT3,B.aSP],y.o)
B.b59=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bcl=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bhl=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bc2=x([B.b59,B.bcl,B.bhl],y.S)
B.bdu=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.b9E=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bfL=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bed=x([B.bdu,B.b9E,B.bfL],y.S)
B.b7L=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bcX=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.b9C=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bdi=x([B.b7L,B.bcX,B.b9C],y.S)
B.b6X=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.baM=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bbB=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.beJ=x([B.b6X,B.baM,B.bbB],y.S)
B.b8H=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b4x=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b10=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aQR=x([B.b8H,B.b4x,B.b10],y.S)
B.bbt=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bc7=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bfJ=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aKD=x([B.bbt,B.bc7,B.bfJ],y.S)
B.bfo=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bba=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bgO=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bbr=x([B.bfo,B.bba,B.bgO],y.S)
B.aYx=x([B.bc2,B.bed,B.bdi,B.beJ,B.aQR,B.aKD,B.bbr,B.N3],y.o)
B.bbc=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b0V=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aQT=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bdX=x([B.bbc,B.b0V,B.aQT],y.S)
B.b9R=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aT0=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.baF=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bdO=x([B.b9R,B.aT0,B.baF],y.S)
B.ba1=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b4T=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b6D=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bdN=x([B.ba1,B.b4T,B.b6D],y.S)
B.b6z=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bgK=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bhG=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bgb=x([B.b6z,B.bgK,B.bhG],y.S)
B.bhJ=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.beB=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bfE=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.beC=x([B.bhJ,B.beB,B.bfE],y.S)
B.b91=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bb6=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b6M=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b4k=x([B.b91,B.bb6,B.b6M],y.S)
B.b8Y=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.ba3=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bbV=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b7b=x([B.b8Y,B.ba3,B.bbV],y.S)
B.bh2=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.amm=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcc=x([B.Nv,B.bh2,B.amm],y.S)
B.ayy=x([B.bdX,B.bdO,B.bdN,B.bgb,B.beC,B.b4k,B.b7b,B.bcc],y.o)
B.aQS=x([B.b4G,B.bdM,B.aYx,B.ayy],y.M)
B.aRr=x([511,1023,2047,4095],y.t)
B.aTA=x([63,207,243,252],y.t)
B.b13=x([8,8,4,2],y.t)
B.ay1=x([173,148,140],y.t)
B.ay5=x([176,155,140,135],y.t)
B.awP=x([180,157,141,134,130],y.t)
B.aF9=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b17=x([B.ay1,B.ay5,B.awP,B.aF9],y.S)
B.b3n=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b4p=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b4M=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Ni=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b5u=x([280,256,256,256,40],y.t)
B.Nz=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.y5=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b5R=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.y7=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.NL=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b6k=x([B.EQ,B.wH,B.wI],C.a4("D<NY>"))
B.qS=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b7l=x([254,253,251,247,239,223,191,127],y.t)
B.qX=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.O9=x([A.diY(),A.diQ(),A.dj4(),A.dj2(),A.dj_(),A.diZ(),A.dj0()],y.y)
B.Oa=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Oh=x([B.aA,B.Gi,B.cg,B.bX,B.dp,B.eu,B.Gm,B.hX,B.Gn,B.Go,B.Gj,B.Gk,B.Gl],C.a4("D<n8>"))
B.AW=new A.kZ(0,"whiteIsZero")
B.bSI=new A.kZ(1,"blackIsZero")
B.bSP=new A.kZ(2,"rgb")
B.AY=new A.kZ(3,"palette")
B.bSQ=new A.kZ(4,"transparencyMask")
B.a4T=new A.kZ(5,"cmyk")
B.bSR=new A.kZ(6,"yCbCr")
B.bSS=new A.kZ(7,"reserved7")
B.bST=new A.kZ(8,"cieLab")
B.bSU=new A.kZ(9,"iccLab")
B.bSJ=new A.kZ(10,"ituLab")
B.bSK=new A.kZ(11,"logL")
B.bSL=new A.kZ(12,"logLuv")
B.bSM=new A.kZ(13,"colorFilterArray")
B.bSN=new A.kZ(14,"linearRaw")
B.bSO=new A.kZ(15,"depth")
B.AX=new A.kZ(16,"unknown")
B.b7Q=x([B.AW,B.bSI,B.bSP,B.AY,B.bSQ,B.a4T,B.bSR,B.bSS,B.bST,B.bSU,B.bSJ,B.bSK,B.bSL,B.bSM,B.bSN,B.bSO,B.AX],C.a4("D<kZ>"))
B.a2T=new A.a09(0,"source")
B.a2U=new A.a09(1,"over")
B.b8P=x([B.a2T,B.a2U],C.a4("D<a09>"))
B.bSA=new A.KC(0,"invalid")
B.a4R=new A.KC(1,"uint")
B.bU=new A.KC(2,"int")
B.nE=new A.KC(3,"float")
B.b8U=x([B.bSA,B.a4R,B.bU,B.nE],C.a4("D<KC>"))
B.b90=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.ON=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.b9B=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.ahv=new A.tC(1,"rle")
B.ahw=new A.tC(2,"zips")
B.ahx=new A.tC(3,"zip")
B.ahy=new A.tC(4,"piz")
B.ahz=new A.tC(5,"pxr24")
B.ahA=new A.tC(6,"b44")
B.ahB=new A.tC(7,"b44a")
B.b9F=x([B.ER,B.ahv,B.ahw,B.ahx,B.ahy,B.ahz,B.ahA,B.ahB],C.a4("D<tC>"))
B.bbP=x([231,120,48,89,115,113,120,152,112],y.t)
B.ayz=x([152,179,64,126,170,118,46,70,95],y.t)
B.b9A=x([175,69,143,80,85,82,72,155,103],y.t)
B.aQE=x([56,58,10,171,218,189,17,13,152],y.t)
B.baA=x([114,26,17,163,44,195,21,10,173],y.t)
B.bb4=x([121,24,80,195,26,62,44,64,85],y.t)
B.bat=x([144,71,10,38,171,213,144,34,26],y.t)
B.beU=x([170,46,55,19,136,160,33,206,71],y.t)
B.b5V=x([63,20,8,114,114,208,12,9,226],y.t)
B.b7J=x([81,40,11,96,182,84,29,16,36],y.t)
B.amr=x([B.bbP,B.ayz,B.b9A,B.aQE,B.baA,B.bb4,B.bat,B.beU,B.b5V,B.b7J],y.S)
B.b4w=x([134,183,89,137,98,101,106,165,148],y.t)
B.bep=x([72,187,100,130,157,111,32,75,80],y.t)
B.bbl=x([66,102,167,99,74,62,40,234,128],y.t)
B.aKC=x([41,53,9,178,241,141,26,8,107],y.t)
B.b7m=x([74,43,26,146,73,166,49,23,157],y.t)
B.b6h=x([65,38,105,160,51,52,31,115,128],y.t)
B.b6s=x([104,79,12,27,217,255,87,17,7],y.t)
B.b9x=x([87,68,71,44,114,51,15,186,23],y.t)
B.bdU=x([47,41,14,110,182,183,21,17,194],y.t)
B.bcj=x([66,45,25,102,197,189,23,18,22],y.t)
B.bfF=x([B.b4w,B.bep,B.bbl,B.aKC,B.b7m,B.b6h,B.b6s,B.b9x,B.bdU,B.bcj],y.S)
B.bbK=x([88,88,147,150,42,46,45,196,205],y.t)
B.baH=x([43,97,183,117,85,38,35,179,61],y.t)
B.b6J=x([39,53,200,87,26,21,43,232,171],y.t)
B.b9d=x([56,34,51,104,114,102,29,93,77],y.t)
B.bak=x([39,28,85,171,58,165,90,98,64],y.t)
B.b66=x([34,22,116,206,23,34,43,166,73],y.t)
B.amt=x([107,54,32,26,51,1,81,43,31],y.t)
B.bf0=x([68,25,106,22,64,171,36,225,114],y.t)
B.b4v=x([34,19,21,102,132,188,16,76,124],y.t)
B.bg_=x([62,18,78,95,85,57,50,48,51],y.t)
B.b54=x([B.bbK,B.baH,B.b6J,B.b9d,B.bak,B.b66,B.amt,B.bf0,B.b4v,B.bg_],y.S)
B.bad=x([193,101,35,159,215,111,89,46,111],y.t)
B.aYu=x([60,148,31,172,219,228,21,18,111],y.t)
B.aQO=x([112,113,77,85,179,255,38,120,114],y.t)
B.bfW=x([40,42,1,196,245,209,10,25,109],y.t)
B.b8Q=x([88,43,29,140,166,213,37,43,154],y.t)
B.b6a=x([61,63,30,155,67,45,68,1,209],y.t)
B.b7_=x([100,80,8,43,154,1,51,26,71],y.t)
B.aKH=x([142,78,78,16,255,128,34,197,171],y.t)
B.b9O=x([41,40,5,102,211,183,4,1,221],y.t)
B.b5p=x([51,50,17,168,209,192,23,25,82],y.t)
B.b4Y=x([B.bad,B.aYu,B.aQO,B.bfW,B.b8Q,B.b6a,B.b7_,B.aKH,B.b9O,B.b5p],y.S)
B.b6A=x([138,31,36,171,27,166,38,44,229],y.t)
B.b4U=x([67,87,58,169,82,115,26,59,179],y.t)
B.bd7=x([63,59,90,180,59,166,93,73,154],y.t)
B.bfy=x([40,40,21,116,143,209,34,39,175],y.t)
B.aKP=x([47,15,16,183,34,223,49,45,183],y.t)
B.b_d=x([46,17,33,183,6,98,15,32,183],y.t)
B.bhK=x([57,46,22,24,128,1,54,17,37],y.t)
B.b75=x([65,32,73,115,28,128,23,128,205],y.t)
B.bbk=x([40,3,9,115,51,192,18,6,223],y.t)
B.b7h=x([87,37,9,115,59,77,64,21,47],y.t)
B.b9N=x([B.b6A,B.b4U,B.bd7,B.bfy,B.aKP,B.b_d,B.bhK,B.b75,B.bbk,B.b7h],y.S)
B.bh1=x([104,55,44,218,9,54,53,130,226],y.t)
B.aSZ=x([64,90,70,205,40,41,23,26,57],y.t)
B.bd6=x([54,57,112,184,5,41,38,166,213],y.t)
B.b69=x([30,34,26,133,152,116,10,32,134],y.t)
B.bc3=x([39,19,53,221,26,114,32,73,255],y.t)
B.b5l=x([31,9,65,234,2,15,1,118,73],y.t)
B.b9L=x([75,32,12,51,192,255,160,43,51],y.t)
B.b6f=x([88,31,35,67,102,85,55,186,85],y.t)
B.b7Y=x([56,21,23,111,59,205,45,37,192],y.t)
B.b8g=x([55,38,70,124,73,102,1,34,98],y.t)
B.bhg=x([B.bh1,B.aSZ,B.bd6,B.b69,B.bc3,B.b5l,B.b9L,B.b6f,B.b7Y,B.b8g],y.S)
B.b7W=x([125,98,42,88,104,85,117,175,82],y.t)
B.b6j=x([95,84,53,89,128,100,113,101,45],y.t)
B.baP=x([75,79,123,47,51,128,81,171,1],y.t)
B.aSR=x([57,17,5,71,102,57,53,41,49],y.t)
B.bcR=x([38,33,13,121,57,73,26,1,85],y.t)
B.bgJ=x([41,10,67,138,77,110,90,47,114],y.t)
B.b9G=x([115,21,2,10,102,255,166,23,6],y.t)
B.b4z=x([101,29,16,10,85,128,101,196,26],y.t)
B.b6V=x([57,18,10,102,102,213,34,20,43],y.t)
B.b8L=x([117,20,15,36,163,128,68,1,26],y.t)
B.b9v=x([B.b7W,B.b6j,B.baP,B.aSR,B.bcR,B.bgJ,B.b9G,B.b4z,B.b6V,B.b8L],y.S)
B.b7e=x([102,61,71,37,34,53,31,243,192],y.t)
B.bgy=x([69,60,71,38,73,119,28,222,37],y.t)
B.b7j=x([68,45,128,34,1,47,11,245,171],y.t)
B.avi=x([62,17,19,70,146,85,55,62,70],y.t)
B.bhC=x([37,43,37,154,100,163,85,160,1],y.t)
B.bge=x([63,9,92,136,28,64,32,201,85],y.t)
B.beu=x([75,15,9,9,64,255,184,119,16],y.t)
B.b4R=x([86,6,28,5,64,255,25,248,1],y.t)
B.bcd=x([56,8,17,132,137,255,55,116,128],y.t)
B.aRN=x([58,15,20,82,135,57,26,121,40],y.t)
B.bao=x([B.b7e,B.bgy,B.b7j,B.avi,B.bhC,B.bge,B.beu,B.b4R,B.bcd,B.aRN],y.S)
B.baZ=x([164,50,31,137,154,133,25,35,218],y.t)
B.b4O=x([51,103,44,131,131,123,31,6,158],y.t)
B.bg9=x([86,40,64,135,148,224,45,183,128],y.t)
B.b9z=x([22,26,17,131,240,154,14,1,209],y.t)
B.aYB=x([45,16,21,91,64,222,7,1,197],y.t)
B.bfz=x([56,21,39,155,60,138,23,102,213],y.t)
B.bhb=x([83,12,13,54,192,255,68,47,28],y.t)
B.bbm=x([85,26,85,85,128,128,32,146,171],y.t)
B.b9j=x([18,11,7,63,144,171,4,4,246],y.t)
B.b55=x([35,27,10,146,174,171,12,26,128],y.t)
B.b92=x([B.baZ,B.b4O,B.bg9,B.b9z,B.aYB,B.bfz,B.bhb,B.bbm,B.b9j,B.b55],y.S)
B.bdJ=x([190,80,35,99,180,80,126,54,45],y.t)
B.beT=x([85,126,47,87,176,51,41,20,32],y.t)
B.bd1=x([101,75,128,139,118,146,116,128,85],y.t)
B.bem=x([56,41,15,176,236,85,37,9,62],y.t)
B.aSE=x([71,30,17,119,118,255,17,18,138],y.t)
B.ban=x([101,38,60,138,55,70,43,26,142],y.t)
B.b98=x([146,36,19,30,171,255,97,27,20],y.t)
B.bbH=x([138,45,61,62,219,1,81,188,64],y.t)
B.bfX=x([32,41,20,117,151,142,20,21,163],y.t)
B.beW=x([112,19,12,61,195,128,48,4,24],y.t)
B.bdh=x([B.bdJ,B.beT,B.bd1,B.bem,B.aSE,B.ban,B.b98,B.bbH,B.bfX,B.beW],y.S)
B.b9M=x([B.amr,B.bfF,B.b54,B.b4Y,B.b9N,B.bhg,B.b9v,B.bao,B.b92,B.bdh],y.o)
B.u3=new A.or(0,"none")
B.io=new A.or(1,"palette")
B.a4Q=new A.or(2,"rgb")
B.bSr=new A.or(3,"gray")
B.bSs=new A.or(4,"reserved4")
B.bSt=new A.or(5,"reserved5")
B.bSu=new A.or(6,"reserved6")
B.bSv=new A.or(7,"reserved7")
B.bSw=new A.or(8,"reserved8")
B.ip=new A.or(9,"paletteRle")
B.a4P=new A.or(10,"rgbRle")
B.bSq=new A.or(11,"grayRle")
B.b9V=x([B.u3,B.io,B.a4Q,B.bSr,B.bSs,B.bSt,B.bSu,B.bSv,B.bSw,B.ip,B.a4P,B.bSq],C.a4("D<or>"))
B.baO=x([A.diI(),A.diP(),A.diR(),A.diK(),A.diN(),A.diT(),A.diM(),A.diS(),A.diJ(),A.diL()],y.y)
B.xY=x([8,0,8,0],y.t)
B.aSU=x([5,3,5,3],y.t)
B.aKM=x([3,5,3,5],y.t)
B.GR=x([0,8,0,8],y.t)
B.Ma=x([4,4,4,4],y.t)
B.aQM=x([4,4,0,0],y.t)
B.PJ=x([B.xY,B.aSU,B.aKM,B.GR,B.xY,B.Ma,B.aQM,B.GR],y.S)
B.PV=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.r8=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.PY=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.Q1=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.r9=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Q9=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.QL=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bJa=new A.CS(0,"none")
B.bJb=new A.CS(1,"sub")
B.bJc=new A.CS(2,"up")
B.bJd=new A.CS(3,"average")
B.bJe=new A.CS(4,"paeth")
B.QP=x([B.bJa,B.bJb,B.bJc,B.bJd,B.bJe],C.a4("D<CS>"))
B.hg=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mB=x([0,1,3,7,15,31,63,127,255],y.t)
B.yj=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eM=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kP=x([B.eM,B.eM,B.eM],y.S)
B.b9c=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bgS=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b4d=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.b9J=x([B.b9c,B.bgS,B.b4d],y.S)
B.b7N=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b78=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.RF=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b4L=x([B.b7N,B.b78,B.RF],y.S)
B.bg6=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bc5=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Rh=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.beq=x([B.bg6,B.bc5,B.Rh],y.S)
B.Oc=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b5J=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bb3=x([B.Oc,B.b5J,B.eM],y.S)
B.xI=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.baT=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b5Z=x([B.xI,B.baT,B.Rh],y.S)
B.aQz=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b7F=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.ri=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.b8S=x([B.aQz,B.b7F,B.ri],y.S)
B.b6T=x([B.kP,B.b9J,B.b4L,B.beq,B.bb3,B.b5Z,B.b8S,B.kP],y.o)
B.ayw=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.b95=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bd5=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.beX=x([B.ayw,B.b95,B.bd5],y.S)
B.ys=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b4m=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.aYC=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bc0=x([B.ys,B.b4m,B.aYC],y.S)
B.b7g=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bfZ=x([B.Oc,B.b7g,B.eM],y.S)
B.bf5=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.baR=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.baw=x([B.bf5,B.baR,B.eM],y.S)
B.aVd=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aKE=x([B.xI,B.aVd,B.eM],y.S)
B.RN=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.aYA=x([B.RN,B.RF,B.eM],y.S)
B.bbU=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Oo=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aVa=x([B.bbU,B.Oo,B.ri],y.S)
B.aQG=x([B.beX,B.bc0,B.bfZ,B.baw,B.aKE,B.aYA,B.aVa,B.kP],y.o)
B.bdj=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b5s=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bet=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b5W=x([B.bdj,B.b5s,B.bet],y.S)
B.b5N=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bbS=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.b8p=x([B.xI,B.b5N,B.bbS],y.S)
B.bdH=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b5F=x([B.RN,B.bdH,B.eM],y.S)
B.beE=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b5K=x([B.ys,B.beE,B.ri],y.S)
B.RO=x([B.eM,B.ri,B.eM],y.S)
B.aQD=x([B.b5W,B.b8p,B.b5F,B.b5K,B.RO,B.kP,B.kP,B.kP],y.o)
B.b7E=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b6i=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b5n=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.b8y=x([B.b7E,B.b6i,B.b5n],y.S)
B.aNo=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bfn=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b5Y=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bfm=x([B.aNo,B.bfn,B.b5Y],y.S)
B.bhv=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b5h=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aV9=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bbf=x([B.bhv,B.b5h,B.aV9],y.S)
B.bh5=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bae=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bal=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b2U=x([B.bh5,B.bae,B.bal],y.S)
B.b48=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b7V=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.be2=x([B.b48,B.b7V,B.ys],y.S)
B.aV2=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bgY=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b6v=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.avh=x([B.aV2,B.bgY,B.b6v],y.S)
B.bhD=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b5I=x([B.bhD,B.Oo,B.eM],y.S)
B.aV8=x([B.b8y,B.bfm,B.bbf,B.b2U,B.be2,B.avh,B.b5I,B.RO],y.o)
B.beL=x([B.b6T,B.aQG,B.aQD,B.aV8],y.M)
B.a7y=new A.mb(1,"rle8")
B.a7D=new A.mb(2,"rle4")
B.a7E=new A.mb(4,"jpeg")
B.a7F=new A.mb(5,"png")
B.a7G=new A.mb(7,"reserved7")
B.a7H=new A.mb(8,"reserved8")
B.a7I=new A.mb(9,"reserved9")
B.a7z=new A.mb(10,"reserved10")
B.a7A=new A.mb(11,"cmyk")
B.a7B=new A.mb(12,"cmykRle8")
B.a7C=new A.mb(13,"cmykRle4")
B.Ri=x([B.Ce,B.a7y,B.a7D,B.uZ,B.a7E,B.a7F,B.v_,B.a7G,B.a7H,B.a7I,B.a7z,B.a7A,B.a7B,B.a7C],C.a4("D<mb>"))
B.ym=x([0,128,192,224,240,248,252,254,255],y.t)
B.Ry=x([137,80,78,71,13,10,26,10],y.t)
B.yn=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bfg=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bfs=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a5F=new A.KP(0,"predictor")
B.bUJ=new A.KP(1,"crossColor")
B.bUK=new A.KP(2,"subtractGreen")
B.a5G=new A.KP(3,"colorIndexing")
B.bfR=x([B.a5F,B.bUJ,B.bUK,B.a5G],C.a4("D<KP>"))
B.eO=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bgt=x([A.diU(),A.diO(),A.dj3(),A.dj1(),A.diW(),A.diV(),A.diX()],y.y)
B.RZ=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bgE=x([null,A.djl(),A.djm(),A.djk()],C.a4("D<~(z,z,z,z,z,dP)?>"))
B.S7=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.rw=x([0,36,72,109,145,182,218,255],y.t)
B.fF=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bgU=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.ja=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bJv=new A.uf(0,"bitmap")
B.a34=new A.uf(1,"grayscale")
B.bJw=new A.uf(2,"indexed")
B.a35=new A.uf(3,"rgb")
B.a36=new A.uf(4,"cmyk")
B.bJx=new A.uf(5,"multiChannel")
B.bJy=new A.uf(6,"duoTone")
B.a37=new A.uf(7,"lab")
B.bgX=x([B.bJv,B.a34,B.bJw,B.a35,B.a36,B.bJx,B.bJy,B.a37],C.a4("D<uf>"))
B.bhi=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.rA=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aF5=x([2,6,2,6],y.t)
B.aV5=x([6,2,6,2],y.t)
B.aF3=x([2,2,6,6],y.t)
B.ayu=x([1,3,3,9],y.t)
B.aQJ=x([4,0,12,0],y.t)
B.aKJ=x([3,1,9,3],y.t)
B.b12=x([8,8,0,0],y.t)
B.aQK=x([4,12,0,0],y.t)
B.axY=x([16,0,0,0],y.t)
B.auL=x([12,4,0,0],y.t)
B.aV6=x([6,6,2,2],y.t)
B.aKN=x([3,9,1,3],y.t)
B.auK=x([12,0,4,0],y.t)
B.b4b=x([9,3,3,1],y.t)
B.dD=x([B.Ma,B.aF5,B.xY,B.aV5,B.aF3,B.ayu,B.aQJ,B.aKJ,B.b12,B.aQK,B.axY,B.auL,B.aV6,B.aKN,B.auK,B.b4b],y.S)
B.kQ=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bBt={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Xq=new C.p(B.bBt,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.a4("p<q,z>"))
B.yM=new C.ao([34665,"exif",40965,"interop",34853,"gps"],C.a4("ao<z,q>"))
B.Zn=new C.ao([B.eH,1,B.f8,3,B.f9,15,B.aJ,255,B.cT,65535,B.hR,4294967295,B.iS,127,B.iT,32767,B.iU,2147483647,B.hc,1,B.hQ,1,B.iR,1],C.a4("ao<n5,z>"))
B.ne=new A.CT(0,"invalid")
B.a2X=new A.CT(1,"pbm")
B.a2Y=new A.CT(2,"pgm2")
B.zO=new A.CT(3,"pgm5")
B.a2Z=new A.CT(4,"ppm3")
B.zP=new A.CT(5,"ppm6")
B.AV=new A.rO(0,"bilevel")
B.bSB=new A.rO(1,"gray4bit")
B.bSC=new A.rO(2,"gray")
B.bSD=new A.rO(3,"grayAlpha")
B.bSE=new A.rO(4,"palette")
B.a4S=new A.rO(5,"rgb")
B.bSF=new A.rO(6,"rgba")
B.bSG=new A.rO(7,"yCbCrSub")
B.u6=new A.rO(8,"generic")
B.bSH=new A.rO(9,"invalid")
B.nH=new A.RN(0,"undefined")
B.Br=new A.RN(1,"lossy")
B.ud=new A.RN(2,"lossless")
B.bVp=new A.RN(3,"animated")
B.uo=new A.Sb(0,"none")
B.bXV=new A.Sb(1,"partial")
B.bXW=new A.Sb(2,"full")
B.nK=new A.Sb(3,"finish")})();(function staticFields(){$.vB=C.cR()
$.cyr=null
$.cJq=!1
$.cJr=C.c([A.cA3(),A.dj5(),A.dja(),A.djb(),A.djc(),A.djd(),A.dje(),A.djf(),A.djg(),A.djh(),A.dj6(),A.dj7(),A.dj8(),A.dj9(),A.cA3(),A.cA3()],C.a4("D<z(qP,z,z)>"))
$.i5=null
$.cEl=C.cR()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"doA","cRw",()=>A.cy9(B.qX,B.Ku,257,286,15))
x($,"doz","cRv",()=>A.cy9(B.Oa,B.qS,0,30,15))
x($,"doy","cRu",()=>A.cy9(null,B.aF8,0,19,7))
x($,"dl8","cPw",()=>A.ajK(B.bgU))
x($,"dl7","cPv",()=>A.ajK(B.b4p))
x($,"ds5","ctv",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.b7("ProcessingSoftware",B.cg,v),254,A.b7("SubfileType",B.dp,1),255,A.b7("OldSubfileType",B.dp,1),256,A.b7("ImageWidth",B.dp,1),257,A.b7("ImageLength",B.dp,1),258,A.b7("BitsPerSample",B.bX,1),259,A.b7("Compression",B.bX,1),262,A.b7("PhotometricInterpretation",B.bX,1),263,A.b7("Thresholding",B.bX,1),264,A.b7("CellWidth",B.bX,1),265,A.b7("CellLength",B.bX,1),266,A.b7("FillOrder",B.bX,1),269,A.b7("DocumentName",B.cg,v),270,A.b7("ImageDescription",B.cg,v),271,A.b7("Make",B.cg,v),272,A.b7("Model",B.cg,v),273,A.b7("StripOffsets",B.dp,v),274,A.b7("Orientation",B.bX,1),277,A.b7("SamplesPerPixel",B.bX,1),278,A.b7("RowsPerStrip",B.dp,1),279,A.b7("StripByteCounts",B.dp,1),280,A.b7("MinSampleValue",B.bX,1),281,A.b7("MaxSampleValue",B.bX,1),282,A.b7("XResolution",B.eu,1),283,A.b7("YResolution",B.eu,1),284,A.b7("PlanarConfiguration",B.bX,1),285,A.b7("PageName",B.cg,v),286,A.b7("XPosition",B.eu,1),287,A.b7("YPosition",B.eu,1),290,A.b7("GrayResponseUnit",B.bX,1),291,A.b7("GrayResponseCurve",B.aA,v),292,A.b7("T4Options",B.aA,v),293,A.b7("T6Options",B.aA,v),296,A.b7("ResolutionUnit",B.bX,1),297,A.b7("PageNumber",B.bX,2),300,A.b7("ColorResponseUnit",B.aA,v),301,A.b7("TransferFunction",B.bX,768),305,A.b7("Software",B.cg,v),306,A.b7("DateTime",B.cg,v),315,A.b7("Artist",B.cg,v),316,A.b7("HostComputer",B.cg,v),317,A.b7("Predictor",B.bX,1),318,A.b7("WhitePoint",B.eu,2),319,A.b7("PrimaryChromaticities",B.eu,6),320,A.b7("ColorMap",B.bX,v),321,A.b7("HalftoneHints",B.bX,2),322,A.b7("TileWidth",B.dp,1),323,A.b7("TileLength",B.dp,1),324,A.b7("TileOffsets",B.dp,v),325,A.b7("TileByteCounts",B.aA,v),326,A.b7("BadFaxLines",B.aA,v),327,A.b7("CleanFaxData",B.aA,v),328,A.b7("ConsecutiveBadFaxLines",B.aA,v),332,A.b7("InkSet",B.aA,v),333,A.b7("InkNames",B.aA,v),334,A.b7("NumberofInks",B.aA,v),336,A.b7("DotRange",B.aA,v),337,A.b7("TargetPrinter",B.cg,v),338,A.b7("ExtraSamples",B.aA,v),339,A.b7("SampleFormat",B.bX,1),340,A.b7("SMinSampleValue",B.aA,v),341,A.b7("SMaxSampleValue",B.aA,v),342,A.b7("TransferRange",B.aA,v),343,A.b7("ClipPath",B.aA,v),512,A.b7("JPEGProc",B.aA,v),513,A.b7("JPEGInterchangeFormat",B.aA,v),514,A.b7("JPEGInterchangeFormatLength",B.aA,v),529,A.b7("YCbCrCoefficients",B.eu,3),530,A.b7("YCbCrSubSampling",B.bX,1),531,A.b7("YCbCrPositioning",B.bX,1),532,A.b7("ReferenceBlackWhite",B.eu,6),700,A.b7("ApplicationNotes",B.bX,1),18246,A.b7("Rating",B.bX,1),33421,A.b7("CFARepeatPatternDim",B.aA,v),33422,A.b7("CFAPattern",B.aA,v),33423,A.b7("BatteryLevel",B.aA,v),33432,A.b7("Copyright",B.cg,v),33434,A.b7("ExposureTime",B.eu,1),33437,A.b7("FNumber",B.eu,v),33723,A.b7("IPTC-NAA",B.dp,1),34665,A.b7("ExifOffset",B.aA,v),34675,A.b7("InterColorProfile",B.aA,v),34850,A.b7("ExposureProgram",B.bX,1),34852,A.b7("SpectralSensitivity",B.cg,v),34853,A.b7("GPSOffset",B.aA,v),34855,A.b7(u,B.dp,1),34856,A.b7("OECF",B.aA,v),34864,A.b7("SensitivityType",B.bX,1),34866,A.b7("RecommendedExposureIndex",B.dp,1),34867,A.b7(u,B.dp,1),36864,A.b7("ExifVersion",B.hX,v),36867,A.b7("DateTimeOriginal",B.cg,v),36868,A.b7("DateTimeDigitized",B.cg,v),36880,A.b7("OffsetTime",B.cg,v),36881,A.b7("OffsetTimeOriginal",B.cg,v),36882,A.b7("OffsetTimeDigitized",B.cg,v),37121,A.b7("ComponentsConfiguration",B.hX,v),37122,A.b7("CompressedBitsPerPixel",B.aA,v),37377,A.b7("ShutterSpeedValue",B.aA,v),37378,A.b7("ApertureValue",B.aA,v),37379,A.b7("BrightnessValue",B.aA,v),37380,A.b7("ExposureBiasValue",B.aA,v),37381,A.b7("MaxApertureValue",B.aA,v),37382,A.b7("SubjectDistance",B.aA,v),37383,A.b7("MeteringMode",B.aA,v),37384,A.b7("LightSource",B.aA,v),37385,A.b7("Flash",B.aA,v),37386,A.b7("FocalLength",B.aA,v),37396,A.b7("SubjectArea",B.aA,v),37500,A.b7("MakerNote",B.hX,v),37510,A.b7("UserComment",B.hX,v),37520,A.b7("SubSecTime",B.aA,v),37521,A.b7("SubSecTimeOriginal",B.aA,v),37522,A.b7("SubSecTimeDigitized",B.aA,v),40091,A.b7("XPTitle",B.aA,v),40092,A.b7("XPComment",B.aA,v),40093,A.b7("XPAuthor",B.aA,v),40094,A.b7("XPKeywords",B.aA,v),40095,A.b7("XPSubject",B.aA,v),40960,A.b7("FlashPixVersion",B.aA,v),40961,A.b7("ColorSpace",B.bX,1),40962,A.b7("ExifImageWidth",B.bX,1),40963,A.b7("ExifImageLength",B.bX,1),40964,A.b7("RelatedSoundFile",B.aA,v),40965,A.b7("InteroperabilityOffset",B.aA,v),41483,A.b7("FlashEnergy",B.aA,v),41484,A.b7("SpatialFrequencyResponse",B.aA,v),41486,A.b7("FocalPlaneXResolution",B.aA,v),41487,A.b7("FocalPlaneYResolution",B.aA,v),41488,A.b7("FocalPlaneResolutionUnit",B.aA,v),41492,A.b7("SubjectLocation",B.aA,v),41493,A.b7("ExposureIndex",B.aA,v),41495,A.b7("SensingMethod",B.aA,v),41728,A.b7("FileSource",B.aA,v),41729,A.b7("SceneType",B.aA,v),41730,A.b7("CVAPattern",B.aA,v),41985,A.b7("CustomRendered",B.aA,v),41986,A.b7("ExposureMode",B.aA,v),41987,A.b7("WhiteBalance",B.aA,v),41988,A.b7("DigitalZoomRatio",B.aA,v),41989,A.b7("FocalLengthIn35mmFilm",B.aA,v),41990,A.b7("SceneCaptureType",B.aA,v),41991,A.b7("GainControl",B.aA,v),41992,A.b7("Contrast",B.aA,v),41993,A.b7("Saturation",B.aA,v),41994,A.b7("Sharpness",B.aA,v),41995,A.b7("DeviceSettingDescription",B.aA,v),41996,A.b7("SubjectDistanceRange",B.aA,v),42016,A.b7("ImageUniqueID",B.aA,v),42032,A.b7("CameraOwnerName",B.cg,v),42033,A.b7("BodySerialNumber",B.cg,v),42034,A.b7("LensSpecification",B.aA,v),42035,A.b7("LensMake",B.cg,v),42036,A.b7("LensModel",B.cg,v),42037,A.b7("LensSerialNumber",B.cg,v),42240,A.b7("Gamma",B.eu,1),50341,A.b7("PrintIM",B.aA,v),59932,A.b7("Padding",B.aA,v),59933,A.b7("OffsetSchema",B.aA,v),65e3,A.b7("OwnerName",B.cg,v),65001,A.b7("SerialNumber",B.cg,v)],y.p,C.a4("ahI"))})
w($,"dnK","aMc",()=>C.Il(511))
w($,"dnL","cte",()=>C.Il(511))
w($,"dnN","ctf",()=>A.cGv(2041))
w($,"dnO","ctg",()=>A.cGv(225))
w($,"dnM","pT",()=>C.Il(766))
x($,"dmo","cQd",()=>A.cFb(0,0,0))
x($,"dp3","oM",()=>C.Il(1))
x($,"dp4","pV",()=>A.d_e(D.V.gan($.oM()),0,null))
x($,"doX","oL",()=>A.d0W(1))
x($,"doY","pU",()=>J.cTX(D.du.gan($.oL()),0,null))
x($,"doZ","i1",()=>C.d0Z(1))
x($,"dp0","lJ",()=>J.ctF(D.ct.gan($.i1()),0,null))
x($,"dp_","EN",()=>A.cYQ(D.ct.gan($.i1())))
x($,"doU","aMe",()=>C.cw3(1))
x($,"doV","ctj",()=>A.cJ6(D.db.gan($.aMe()),0))
x($,"doS","cAD",()=>C.b7R(1))
x($,"doT","cRM",()=>A.cJ6(D.hj.gan($.cAD()),0))
x($,"dp1","cAE",()=>A.d5t(1))
x($,"dp2","cRO",()=>{var v=$.cAE()
return A.cYR(v.gan(v))})})()};
(a=>{a["tQR0Y6OaoBz8TiZIF5mBVlCM3lw="]=a.current})($__dart_deferred_initializers__);