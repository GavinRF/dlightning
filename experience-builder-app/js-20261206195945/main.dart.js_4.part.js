((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
alj(d){var x=new A.b30()
x.aGr(d)
return x},
b30:function b30(){this.a=$
this.b=0
this.c=2147483647},
brj:function brj(){},
cpg:function cpg(){},
brk:function brk(){},
cph:function cph(){},
d1q(d,e,f,g){var x=A.cCo(),w=A.cCo(),v=A.cCo(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aVH(d,f,x,w,v,u,t,s)
x.aMv(e,g)
x.aMu(B.o5)
return x},
cHW(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cCo(){return new A.bQj()},
dcN(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dcO(r,s)
v&2&&C.I(d)
d[t]=r}},
dcO(d,e){var x,w=0
do{x=A.qn(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qn(w,1)},
cP7(d){return d<256?B.On[d]:B.On[256+A.qn(d,7)]},
cCF(d,e,f,g,h){return new A.cjf(d,e,f,g,h)},
qn(d,e){if(d>=0)return D.i.n9(d,e)
else return D.i.n9(d,e)+D.i.ej(2,(~e>>>0)+65536&65535)},
Tq:function Tq(d,e){this.a=d
this.b=e},
aVH:function aVH(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ao=_.ab=_.a5=_.D=_.bE=_.bQ=_.y2=_.y1=_.xr=$},
tA:function tA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bQj:function bQj(){this.c=this.b=this.a=$},
cjf:function cjf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b47:function b47(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
bri:function bri(){},
ayq:function ayq(){},
af5:function af5(d,e){this.a=d
this.b=e},
alY(d,e,f,g){var x,w,v=new A.b4d(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cy(d))
x=J.dX(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b4d:function b4d(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b4e:function b4e(){},
cAD(d,e){var x=e==null?32768:e
return new A.apT(new Uint8Array(x),d)},
apT:function apT(d,e){this.b=0
this.c=d
this.a=e},
bbX:function bbX(){},
aSX:function aSX(d,e){this.a=d
this.b=e},
iv:function iv(d){this.a=-1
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
d0j(d,e,f,g){var x=new A.Gq(new Uint8Array(4))
x.aGh(d,e,f,g)
return x},
yE:function yE(d){this.a=d},
afU:function afU(d){this.a=d},
Gq:function Gq(d){this.a=d},
aOv(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a_v.h(0,f)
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
case 1:return D.i.Y(C.cg(d),1)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8
case 7:return d*2184
case 8:return d*143165576
case 9:case 10:case 11:return d/3}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cg(d),6)
case 2:return D.i.Y(C.cg(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.i.Y(C.cg(d),1)
case 7:return d*128
case 8:return d*8421504
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cg(d),14)
case 2:return D.i.Y(C.cg(d),12)
case 3:return D.i.Y(C.cg(d),8)
case 4:return d
case 5:return C.cg(d)<<8>>>0
case 6:return D.i.Y(C.cg(d),9)
case 7:return D.i.Y(C.cg(d),1)
case 8:return d*524296
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.i.Y(C.cg(d),30)
case 2:return D.i.Y(C.cg(d),28)
case 3:return D.i.Y(C.cg(d),24)
case 4:return D.i.Y(C.cg(d),16)
case 5:return d
case 6:return D.i.Y(C.cg(d),25)
case 7:return D.i.Y(C.cg(d),17)
case 8:return D.i.Y(C.cg(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cg(d),5)
case 2:return d<=0?0:D.i.Y(C.cg(d),3)
case 3:return d<=0?0:C.cg(d)<<1>>>0
case 4:return d<=0?0:C.cg(d)*516
case 5:return d<=0?0:C.cg(d)*33818640
case 6:return d
case 7:return d*258
case 8:return d*16909320
case 9:case 10:case 11:return d/127}break
case 7:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cg(d),15)
case 2:return d<=0?0:D.i.Y(C.cg(d),11)
case 3:return d<=0?0:D.i.Y(C.cg(d),7)
case 4:return d<=0?0:C.cg(d)<<1>>>0
case 5:return d<=0?0:C.cg(d)*131076
case 6:return D.i.Y(C.cg(d),8)
case 7:return d
case 8:return C.cg(d)*65538
case 9:case 10:case 11:return d/32767}break
case 8:switch(f.a){case 0:return d===0?0:1
case 1:return d<=0?0:D.i.Y(C.cg(d),29)
case 2:return d<=0?0:D.i.Y(C.cg(d),27)
case 3:return d<=0?0:D.i.Y(C.cg(d),23)
case 4:return d<=0?0:D.i.Y(C.cg(d),16)
case 5:return d<=0?0:C.cg(d)<<1>>>0
case 6:return D.i.Y(C.cg(d),24)
case 7:return D.i.Y(C.cg(d),16)
case 8:return d
case 9:case 10:case 11:return d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d===0?0:1
case 1:return D.k.J(D.k.av(d,0,1)*3)
case 2:return D.k.J(D.k.av(d,0,1)*15)
case 3:return D.k.J(D.k.av(d,0,1)*255)
case 4:return D.k.J(D.k.av(d,0,1)*65535)
case 5:return D.k.J(D.k.av(d,0,1)*4294967295)
case 6:return D.k.J(d<0?D.k.av(d,-1,1)*128:D.k.av(d,-1,1)*127)
case 7:return D.k.J(d<0?D.k.av(d,-1,1)*32768:D.k.av(d,-1,1)*32767)
case 8:return D.k.J(d<0?D.k.av(d,-1,1)*2147483648:D.k.av(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
nw:function nw(d,e){this.a=d
this.b=e},
aeO:function aeO(d,e){this.a=d
this.b=e},
Yv(d){var x=new A.OO(C.O(y.N,y.P))
x.aGs(d)
return x},
czu(d){var x=new A.OO(C.O(y.N,y.P))
x.n_(0,d)
return x},
OO:function OO(d){this.a=d},
aCc:function aCc(d,e){this.a=d
this.b=e},
b9(d,e,f){return new A.aji(d,e)},
aji:function aji(d,e){this.a=d
this.b=e},
uj:function uj(d){this.a=d},
b3f:function b3f(d){this.a=d},
cJJ(d){var x=new A.qO(C.O(y.p,y.r),new A.uj(C.O(y.N,y.P)))
x.bap(d)
return x},
qO:function qO(d,e){this.a=d
this.b=e},
b3g:function b3g(d){this.a=d},
b3h:function b3h(d){this.a=d},
cJQ(d,e){var x=new A.I6(new Uint16Array(e))
x.aGx(d,e)
return x},
cJL(d,e){var x=new A.wF(new Uint32Array(e))
x.aGu(d,e)
return x},
cJM(d,e){var x,w=J.ht(e,y.i)
for(x=0;x<e;++x)w[x]=new A.Rd(d.ac(),d.ac())
return new A.I2(w)},
cJP(d,e){var x=new A.I5(new Int16Array(e))
x.aGw(d,e)
return x},
cJN(d,e){var x=new A.I3(new Int32Array(e))
x.aGv(d,e)
return x},
cJO(d,e){var x,w,v,u,t=J.ht(e,y.i)
for(x=0;x<e;++x){w=d.ac()
v=$.id()
v.$flags&2&&C.I(v)
v[0]=w
w=$.m4()
u=w[0]
v[0]=d.ac()
t[x]=new A.Rd(u,w[0])}return new A.I4(t)},
cJR(d,e){var x=new A.Pn(new Float32Array(e))
x.aGy(d,e)
return x},
cJK(d,e){var x=new A.Pm(new Float64Array(e))
x.aGt(d,e)
return x},
nz:function nz(d,e){this.a=d
this.b=e},
kF:function kF(){},
zg:function zg(d){this.a=d},
I1:function I1(d){this.a=d},
I6:function I6(d){this.a=d},
wF:function wF(d){this.a=d},
I2:function I2(d){this.a=d},
CG:function CG(d){this.a=d},
I5:function I5(d){this.a=d},
I3:function I3(d){this.a=d},
I4:function I4(d){this.a=d},
Pn:function Pn(d){this.a=d},
Pm:function Pm(d){this.a=d},
Po:function Po(d){this.a=d},
cGT(d){var x,w,v=new A.aRH()
if(!A.cyC(d))C.aH(A.cp("Not a bitmap file."))
d.d+=2
x=d.ac()
w=$.id()
w.$flags&2&&C.I(w)
w[0]=x
x=$.m4()
d.d+=4
w[0]=d.ac()
v.b=x[0]
return v},
cyC(d){if(d.c-d.d<2)return!1
return A.cG(d,null,0).au()===19778},
d_m(d,e){var x,w,v,u,t=e==null?A.cGT(d):e,s=d.d,r=d.ac(),q=d.ac(),p=$.id()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m4()
x=q[0]
p[0]=d.ac()
q=q[0]
w=d.au()
v=d.au()
u=B.Sp[d.ac()]
d.ac()
p[0]=d.ac()
p[0]=d.ac()
p=d.ac()
d.ac()
s=new A.G3(t,x,q,r,w,v,u,p,s)
s.a7s(d,e)
return s},
mC:function mC(d,e){this.a=d
this.b=e},
aRH:function aRH(){this.b=$},
G3:function G3(d,e,f,g,h,i,j,k,l){var _=this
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
WC:function WC(d){this.a=$
this.b=null
this.c=d},
aRG:function aRG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aVR:function aVR(d){this.a=$
this.b=null
this.c=d},
aVp:function aVp(){},
aVt:function aVt(){},
ajq:function ajq(d){this.c=d},
am0:function am0(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
OS:function OS(d,e){this.a=d
this.b=e},
Ha:function Ha(d,e){this.a=d
this.b=e},
ajr:function ajr(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cIC(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b4j(f,e)
case 2:return new A.am2(f,g==null?1:g,e)
case 3:return new A.am2(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b4h(f,x,e)
w.aGD(e,f,x)
return w
case 5:return new A.b4i(f,g==null?16:g,e)
case 6:return new A.am0(f,g==null?32:g,!1,e)
case 7:return new A.am0(f,g==null?32:g,!0,e)
default:throw C.t(A.cp("Invalid compression type: "+d.j(0)))}},
u9:function u9(d,e){this.a=d
this.b=e},
aZ4:function aZ4(){},
b4g:function b4g(){},
d2F(d,e,f,g){var x,w,v,u,t,s,r,q
if(e===0){if(g!==0)throw C.t(A.cp("Incomplete huffman data"))
return}x=d.d
w=d.ac()
v=d.ac()
d.d+=4
u=d.ac()
t=!0
if(w<65537)t=v>=65537
if(t)throw C.t(A.cp("Invalid huffman table size"))
d.d+=4
s=C.c8(65537,0,!1,y.p)
r=J.kf(16384,y.W)
for(q=0;q<16384;++q)r[q]=new A.ajs()
A.d2G(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cp("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d2C(s,w,v,r)
A.d2E(s,r,d,u,v,g,f)},
d2E(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b6(g+7,8)
for(x=0;f.d<n;){A.czw(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n9(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.czx(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cp(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.czw(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n9(o[0],w)&D.i.ej(1,s)-1)>>>0){o[1]=w
r=A.czx(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cp(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eB(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.czx(v.b,h,o,f,j,x,i)}else throw C.t(A.cp(p))}if(x!==i)throw C.t(A.cp("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
czx(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.czw(f,g)
x=f[1]-8
f[1]=x
w=D.i.n9(f[0],x)&255
if(i+w>j)throw C.t(A.cp(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cp(s))
i=t}return i},
d2C(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.im(u,t)!==0)throw C.t(A.cp(n))
if(t>14){s=g[D.i.fV(u,t-14)]
if(s.a!==0)throw C.t(A.cp(n))
v=++s.b
r=s.c
if(r!=null){v=C.c8(v,0,!1,w)
s.c=v
for(q=s.b-1,p=0;p<q;++p)v[p]=r[p]}else s.c=C.b([0],x)
s.c[s.b-1]=e}else if(t!==0){v=14-t
o=D.i.eB(u,v)
for(p=D.i.eB(1,v);p>0;--p,++o){s=g[o]
if(s.a!==0||s.c!=null)throw C.t(A.cp(n))
s.a=t
s.b=e}}}},
d2G(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cp(s))
w=A.cID(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cp(s))
v=A.cID(8,p,d)+6
if(f+v>x)throw C.t(A.cp(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cp(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d2D(h)},
d2D(d){var x,w,v,u,t,s=C.c8(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
czw(d,e){d[0]=((d[0]<<8|e.ct())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cID(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n9(e[0],x)&D.i.ej(1,d)-1)>>>0},
ajs:function ajs(){this.b=this.a=0
this.c=null},
d2H(d){var x=new A.ajt(C.b([],y.m))
x.a7u(d)
return x},
d2I(d){var x=A.dd(d,!1,null,0)
if(x.ac()!==20000630)return!1
if(x.ct()!==2)return!1
if((x.qm()&4294967289)>>>0!==0)return!1
return!0},
ajt:function ajt(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cK8(d,e,f){var x=new A.am1(d,C.b([],y.Q),C.O(y.N,y.n),B.FU,e)
x.aGm(d,e,f)
return x},
YB:function YB(){},
aZ6:function aZ6(d,e){this.a=d
this.b=e},
am1:function am1(d,e,f,g,h){var _=this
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
b4h:function b4h(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aGn:function aGn(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b4i:function b4i(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b4j:function b4j(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
am2:function am2(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
aZ5:function aZ5(){this.a=null},
cJl(d){var x=new Uint8Array(d*3)
return new A.Zm(A.d3B(d),d,null,new A.uE(x,d,3))},
d3A(d){return new A.Zm(d.a,d.b,d.c,A.cLz(d.d))},
d3B(d){var x
for(x=1;x<=8;++x)if(D.i.ej(1,x)>=d)return x
return 0},
Zm:function Zm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Zn:function Zn(){},
am3:function am3(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
akD:function akD(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b1u:function b1u(){var _=this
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
cJF(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.ao6[x]===B.GC)return null
w=d.au()
v=J.ht(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.alB(d.ac(),d.ac())}return new A.b3c(w,v)},
Pi:function Pi(d,e){this.a=d
this.b=e},
b3c:function b3c(d,e){this.d=d
this.e=e},
alB:function alB(d,e){this.d=d
this.e=e},
b3b:function b3b(d,e,f,g,h,i,j,k,l){var _=this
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
alA:function alA(){this.b=this.a=null},
ag_:function ag_(d,e,f){this.e=d
this.f=e
this.r=f},
HO:function HO(){},
HP:function HP(d){this.a=d},
ZF:function ZF(d){this.a=d},
b4F:function b4F(){this.d=null},
D2:function D2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b4I(){var x=C.c8(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.wR(0,v)
v=J.wR(0,v)
return new A.b4H(new A.OO(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b4H:function b4H(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b4J:function b4J(d,e){this.a=d
this.b=e},
TV:function TV(d){this.a=d
this.b=0},
amd:function amd(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b4L:function b4L(){this.b=this.a=0},
b4M:function b4M(){this.r=this.f=$},
ame:function ame(d,e,f,g,h,i,j,k){var _=this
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
PY:function PY(){},
QW:function QW(d,e){this.a=d
this.b=e},
a1o:function a1o(d,e){this.a=d
this.b=e},
a1q:function a1q(){},
am4:function am4(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cAb(){var x=y.N
return new A.b4k(C.O(x,x),C.b([],y.d),C.b([],y.t))},
Dy:function Dy(d,e){this.a=d
this.b=e},
be_:function be_(){},
b4k:function b4k(d,e,f){var _=this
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
a1p:function a1p(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
Dz:function Dz(d,e){this.a=d
this.b=e},
JV:function JV(d){this.b=this.a=0
this.e=d},
be0:function be0(d){this.b=this.a=null
this.c=d},
be1:function be1(){},
arf:function arf(){this.a=null},
arg:function arg(){this.a=null},
xj:function xj(){},
ari:function ari(){this.a=null},
arj:function arj(){this.a=null},
arm:function arm(){this.a=null},
arn:function arn(){this.a=null},
a1C:function a1C(d){this.b=d},
arl:function arl(){this.c=null},
beJ:function beJ(){var _=this
_.w=_.r=_.f=_.e=$},
R4:function R4(d){this.a=d
this.c=null},
cB_(d){var x=new A.beL(C.O(y.p,y.a2))
x.aGT(d)
return x},
cB3(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.J(D.k.av((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
beM(d,e){if(e===0)return 0
return D.i.J(D.i.av(D.k.J(255*(1-(1-d/255)/(e/255))),0,255))},
beO(d,e){return D.i.J(D.i.av(d+e-255,0,255))},
cB5(d,e){return D.i.J(D.i.av(255-(255-e)*(255-d),0,255))},
beN(d,e){if(e===255)return 255
return D.k.J(D.k.av(d/255/(1-e/255)*255,0,255))},
cB6(d,e){var x=d/255,w=e/255,v=1-w
return D.k.ae(255*(v*w*x+w*(1-v*(1-x))))},
cB1(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.ae(510*x*w)
else return D.k.ae(255*(1-2*(1-x)*(1-w)))},
cB7(d,e){if(e<128)return A.beM(d,2*e)
else return A.beN(d,2*(e-128))},
cB2(d,e){var x
if(e<128)return A.beO(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cB4(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cB0(d,e){return D.k.ae(e+d-2*e*d/255)},
q_(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cMf(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a6)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.ik(b2,b2,B.aK,0,B.bR,b7,b2,0,v,b2,B.aK,b6,!1)
if(t===-1)throw C.t(A.cp("PSD: unsupported bit depth: "+C.D(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.ga9(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.A();){j=x.gU(x)
n+=t
switch(b4){case B.a4s:j.saA(0,A.q_(r.c,n,t))
j.saN(A.q_(q.c,n,t))
j.saO(0,A.q_(p.c,n,t))
j.saL(0,v?A.q_(o.c,n,t):255)
if(j.gaL(j)!==0){j.saA(0,(j.gaA(j)+j.gaL(j)-255)*255/j.gaL(j))
j.saN((j.gaN()+j.gaL(j)-255)*255/j.gaL(j))
j.saO(0,(j.gaO(j)+j.gaL(j)-255)*255/j.gaL(j))}break
case B.a4u:i=A.q_(r.c,n,t)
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
a7=[D.k.J(D.k.av(a4*255,0,255)),D.k.J(D.k.av(a5*255,0,255)),D.k.J(D.k.av(a6*255,0,255))]
j.saA(0,a7[0])
j.saN(a7[1])
j.saO(0,a7[2])
j.saL(0,f)
break
case B.a4r:a8=A.q_(r.c,n,t)
f=k?A.q_(o.c,n,t):255
j.saA(0,a8)
j.saN(a8)
j.saO(0,a8)
j.saL(0,f)
break
case B.a4t:a9=A.q_(r.c,n,t)
b0=A.q_(q.c,n,t)
e=A.q_(p.c,n,t)
b1=A.q_(b3.h(0,l?-1:3).c,n,t)
f=m?A.q_(o.c,n,t):255
a7=A.cRF(255-a9,255-b0,255-e,255-b1)
j.saA(0,a7[0])
j.saN(a7[1])
j.saO(0,a7[2])
j.saL(0,f)
break
default:throw C.t(A.cp("Unhandled color mode: "+C.D(b4)))}}return s},
uM:function uM(d,e){this.a=d
this.b=e},
beL:function beL(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
arh:function arh(){},
ark:function ark(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d7Z(d,e){var x,w
switch(d){case"lsct":x=new A.arl()
w=e.c-e.d
e.ac()
if(w>=12){if(e.iM(4)!=="8BIM")C.aH(A.cp("Invalid key in layer additional data"))
x.c=e.iM(4)}if(w>=16)e.ac()
return x
default:return new A.a1C(e)}},
R5:function R5(){},
beK:function beK(){this.a=null},
a1E:function a1E(){},
uN:function uN(d,e,f){this.a=d
this.b=e
this.c=f},
lQ:function lQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1D:function a1D(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
R6:function R6(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
aro:function aro(){this.y=this.b=this.a=0},
A_(d,e){return(B.rx[d>>>8]<<17|B.rx[e>>>8]<<16|B.rx[d&255]<<1|B.rx[e&255])>>>0},
t5:function t5(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
beQ:function beQ(){this.b=this.a=null},
avc:function avc(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oW:function oW(d,e){this.a=d
this.b=e},
bnU:function bnU(){this.a=null
this.b=$},
bo5:function bo5(d){this.a=d
this.c=this.b=0},
avf:function avf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cBJ(d,e,f){var x=new A.bo7(e,d),w=y.s
x.e=C.c8(e,null,!1,w)
x.f=C.c8(e,null,!1,w)
return x},
bo7:function bo7(d,e){var _=this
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
avg:function avg(d,e,f,g){var _=this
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
Lm:function Lm(d,e){this.a=d
this.b=e},
lh:function lh(d,e){this.a=d
this.b=e},
tm:function tm(d,e){this.a=d
this.b=e},
bo8:function bo8(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cKL(){return new A.b6q(new Uint8Array(4096))},
b6q:function b6q(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bo6:function bo6(){this.b=this.a=null
this.c=$},
cC1(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.c8(8,null,!1,y.ak),s=C.c8(4,null,!1,y.Z)
return new A.bpn(d,e,new A.bpt(),new A.bpx(),new A.bpp(x,w),new A.bpz(v,u),t,s,new Uint8Array(4))},
cOp(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bpn:function bpn(d,e,f,g,h,i,j,k,l){var _=this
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
_.bQ=$
_.bE=null
_.a5=_.D=$
_.ab=null
_.ao=$},
bpA:function bpA(){},
cOm(d){var x=new A.a4Z(d)
x.b=254
x.c=0
x.d=-8
return x},
a4Z:function a4Z(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fa(d,e,f){return D.i.kd(D.i.Y(d+2*e+f+2,2),32)},
dbc(d){var x,w=C.b([A.fa(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.fa(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.fa(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.fa(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xI(x*32,4,w)},
db4(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cG(d,null,0),r=s.Kz(),q=A.fa(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.Kz()
r=A.fa(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.Kz()
q=A.fa(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.Kz()
r=A.fa(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
db2(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.vG(v,u,u+4,x)}},
cC2(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qs()[v+J.K(d.a,d.d+(-32+u))]
J.cE(d.a,d.d+(x+u),t)}x+=32}},
dba(d){A.cC2(d,4)},
dbb(d){A.cC2(d,8)},
db9(d){A.cC2(d,16)},
db8(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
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
db7(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
dbe(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.kd(D.i.Y(u+t+1,1),32)
d.m(0,65,p)
d.m(0,0,p)
p=D.i.kd(D.i.Y(t+s+1,1),32)
d.m(0,66,p)
d.m(0,1,p)
p=D.i.kd(D.i.Y(s+r+1,1),32)
d.m(0,67,p)
d.m(0,2,p)
d.m(0,3,D.i.kd(D.i.Y(r+q+1,1),32))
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
dbd(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
d.m(0,0,D.i.kd(D.i.Y(w+v+1,1),32))
x=D.i.kd(D.i.Y(v+u+1,1),32)
d.m(0,64,x)
d.m(0,1,x)
x=D.i.kd(D.i.Y(u+t+1,1),32)
d.m(0,65,x)
d.m(0,2,x)
x=D.i.kd(D.i.Y(t+s+1,1),32)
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
db5(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
d.m(0,0,D.i.kd(D.i.Y(w+v+1,1),32))
x=D.i.kd(D.i.Y(v+u+1,1),32)
d.m(0,32,x)
d.m(0,2,x)
x=D.i.kd(D.i.Y(u+t+1,1),32)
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
db3(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.kd(D.i.Y(x+t+1,1),32)
d.m(0,34,p)
d.m(0,0,p)
p=D.i.kd(D.i.Y(w+x+1,1),32)
d.m(0,66,p)
d.m(0,32,p)
p=D.i.kd(D.i.Y(v+w+1,1),32)
d.m(0,98,p)
d.m(0,64,p)
d.m(0,96,D.i.kd(D.i.Y(u+v+1,1),32))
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
dbp(d){var x
for(x=0;x<16;++x)d.qf(x*32,16,d,-32)},
dbn(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vG(u,t,t+16,v)
x+=32}},
bpr(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.vG(w,v,v+16,d)}},
dbf(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bpr(D.i.Y(x,5),d)},
dbh(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bpr(D.i.Y(x,4),d)},
dbg(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bpr(D.i.Y(x,4),d)},
dbi(d){A.bpr(128,d)},
dbq(d){var x
for(x=0;x<8;++x)d.qf(x*32,8,d,-32)},
dbo(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.vG(u,t,t+8,v)
x+=32}},
bps(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.vG(w,v,v+8,d)}},
dbj(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bps(D.i.Y(x,4),d)},
dbk(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bps(D.i.Y(x,3),d)},
dbl(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bps(D.i.Y(x,3),d)},
dbm(d){A.bps(128,d)},
Ev(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bpq(d,e,f,g,h){A.Ev(d,0,0,e,f+g)
A.Ev(d,0,1,e,f+h)
A.Ev(d,0,2,e,f-h)
A.Ev(d,0,3,e,f-g)},
db6(){var x,w,v,u
if(!$.cOn){for(x=-255;x<=255;++x){w=$.aPg()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cxF()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cxG()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cxH()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qs()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cOn=!0}},
bpo:function bpo(){},
db1(){var x,w=J.kf(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a4Y(w)},
dbF(){var x,w,v,u,t=new Uint8Array(3),s=J.kf(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kf(8,x)
for(u=0;u<8;++u)v[u]=A.db1()
s[w]=v}D.T.iv(t,0,3,255)
return new A.bpy(t,s)},
bpt:function bpt(){this.d=$},
bpx:function bpx(){},
bpz:function bpz(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a4Y:function a4Y(d){this.a=d},
bpy:function bpy(d,e){this.a=d
this.b=e},
bpp:function bpp(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
LA:function LA(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
avT:function avT(){this.b=this.a=0},
avV:function avV(d,e,f){this.a=d
this.b=e
this.c=f},
avU:function avU(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
avW:function avW(d,e,f){this.a=d
this.b=e
this.c=f},
cC3(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.avR(d,u)
u=t.d=J.dX(D.ct.gal(u),0,null)
x=d.ct()
u.$flags&2&&C.I(u)
u[0]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[1]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[2]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[3]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[4]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[5]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[6]=x
x=d.ct()
u.$flags&2&&C.I(u)
u[7]=x
return new A.a5_(t,e,w,v)},
Ew(d,e){return D.i.Y(d+D.i.ej(1,e)-1,e)},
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
am5:function am5(d,e,f,g){var _=this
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
avR:function avR(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bpu:function bpu(d,e){this.a=d
this.b=e},
bpv(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
AD(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
LC(d){if(d<0)return 0
if(d>255)return 255
return d},
bpw(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
dbr(d,e,f){return 4278190080},
dbs(d,e,f){return e},
dbx(d,e,f){return d[f]},
dby(d,e,f){return d[f+1]},
dbz(d,e,f){return d[f-1]},
dbA(d,e,f){var x=d[f]
return A.AD(A.AD(e,d[f+1]),x)},
dbB(d,e,f){return A.AD(e,d[f-1])},
dbC(d,e,f){return A.AD(e,d[f])},
dbD(d,e,f){return A.AD(d[f-1],d[f])},
dbE(d,e,f){return A.AD(d[f],d[f+1])},
dbt(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.AD(A.AD(e,x),A.AD(w,v))},
dbu(d,e,f){var x=d[f],w=d[f-1]
return A.bpw(x>>>24,e>>>24,w>>>24)+A.bpw(x>>>16&255,e>>>16&255,w>>>16&255)+A.bpw(x>>>8&255,e>>>8&255,w>>>8&255)+A.bpw(x&255,e&255,w&255)<=0?x:e},
dbv(d,e,f){var x=d[f],w=d[f-1]
return(A.LC((e>>>24)+(x>>>24)-(w>>>24))<<24|A.LC((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.LC((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.LC((e&255)+(x&255)-(w&255)))>>>0},
dbw(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.AD(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.LC(u+D.i.b6(u-(t>>>24),2))<<24|A.LC(x+D.i.b6(x-(t>>>16&255),2))<<16|A.LC(w+D.i.b6(w-(t>>>8&255),2))<<8|A.LC(v+D.i.b6(v-(t&255),2)))>>>0},
LB:function LB(d,e){this.a=d
this.b=e},
avS:function avS(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bqi:function bqi(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a58:function a58(){},
am6:function am6(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cJB(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.alk(x,w,new Int16Array(128))
x.a_q(0)
return x},
d3M(){var x,w=J.kf(5,y.x)
for(x=0;x<5;++x)w[x]=A.cJB()
return new A.Zt(w)},
alk:function alk(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
Zt:function Zt(d){this.a=d},
SW:function SW(d,e){this.a=d
this.b=e},
awd:function awd(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
am7:function am7(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
awc:function awc(){this.b=this.a=null},
cJE(d){return new A.ZH(d.a,d.b,D.T.js(d.c,0))},
b3a:function b3a(d,e){this.a=d
this.b=e},
ZH:function ZH(d,e,f){this.a=d
this.b=e
this.c=f},
ik(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nA(null,null,null,d,k,h,g,0)
x.gjc().push(x)
x.ade(o,i,e,f,j,l,m,n,p)
return x},
Pq(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Yv(t)
x=d.c
x=x==null?u:A.cJE(x)
w=d.w
v=d.r
t=new A.nA(u,x,t,u,v,w,d.y,d.z)
t.aGB(d,e,f,g)
return t},
CH(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pN(0,f)
x=d.e
x=x==null?t:A.Yv(x)
w=d.c
w=w==null?t:A.cJE(w)
v=d.w
u=d.r
s=new A.nA(s,w,x,t,u,v,d.y,d.z)
s.aGz(d,e,f)
return s},
akt:function akt(d,e){this.a=d
this.b=e},
nA:function nA(d,e,f,g,h,i,j,k){var _=this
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
b3Y:function b3Y(d,e){this.a=d
this.b=e},
b3X:function b3X(){},
mH:function mH(){},
d4k(d,e,f){return new A.Pt(new Uint16Array(d*e*f),d,e,f)},
Pt:function Pt(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d4l(d,e,f){return new A.Pu(new Float32Array(d*e*f),d,e,f)},
Pu:function Pu(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
ZN:function ZN(d,e,f,g){var _=this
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
Pv:function Pv(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Pw:function Pw(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Px:function Px(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d4m(d,e,f){return new A.Py(new Uint32Array(d*e*f),d,e,f)},
Py:function Py(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Pz:function Pz(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cJT(d,e,f){return new A.PA(new Uint8Array(d*e*f),null,d,e,f)},
PA:function PA(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
am8:function am8(d,e){this.a=d
this.b=e},
bcw:function bcw(){},
aq6:function aq6(d,e,f){this.c=d
this.a=e
this.b=f},
aq7:function aq7(d,e,f){this.c=d
this.a=e
this.b=f},
aq8:function aq8(d,e,f){this.c=d
this.a=e
this.b=f},
aq9:function aq9(d,e,f){this.c=d
this.a=e
this.b=f},
aqa:function aqa(d,e,f){this.c=d
this.a=e
this.b=f},
aqb:function aqb(d,e,f){this.c=d
this.a=e
this.b=f},
aqd:function aqd(d,e,f){this.c=d
this.a=e
this.b=f},
a0V:function a0V(d,e,f){this.c=d
this.a=e
this.b=f},
cLz(d){return new A.uE(new Uint8Array(C.cy(d.c)),d.a,d.b)},
uE:function uE(d,e,f){this.c=d
this.a=e
this.b=f},
cAL(d){return new A.JE(-1,0,-d.c,d)},
JE:function JE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAM(d){return new A.JF(-1,0,-d.c,d)},
JF:function JF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAN(d){return new A.JG(-1,0,-d.c,d)},
JG:function JG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAO(d){return new A.JH(-1,0,-d.c,d)},
JH:function JH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAP(d){return new A.JI(-1,0,-d.c,d)},
JI:function JI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAQ(d){return new A.JJ(-1,0,-d.c,d)},
JJ:function JJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uJ(d,e,f,g,h){d.h2(0,e-1,f)
return new A.bdD(d,e,e+g-1,f+h-1)},
bdD:function bdD(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a1k(d){return new A.JK(-1,0,0,-1,0,d)},
JK:function JK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cAR(d){return new A.JL(-1,0,-d.c,d)},
JL:function JL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1l(d){return new A.JM(-1,0,0,-2,0,d)},
JM:function JM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cAS(d){return new A.JN(-1,0,-d.c,d)},
JN:function JN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1m(d){return new A.JO(-1,0,0,-(d.c<<2>>>0),d)},
JO:function JO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdE(d){return new A.JP(-1,0,-d.c,d)},
JP:function JP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fd:function fd(){},
dkQ(d,e){switch(e.a){case 0:A.aOJ(d)
break
case 1:A.dkT(d)
break
case 2:A.dkR(d)
break}return d},
dkT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gjc().length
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
if((t==null?i:t.geK())!=null)for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dX(m,n,i)
if(l==null)l=new A.fd()
t=u.a
k=t==null?i:t.dX(m,o,i)
if(k==null)k=new A.fd()
j=l.ge2(l)
l.se2(0,k.ge2(k))
k.se2(0,j)}else for(o=q-1,n=0;n<p;++n,--o)for(m=0;m<r;++m){t=u.a
l=t==null?i:t.dX(m,n,i)
if(l==null)l=new A.fd()
t=u.a
k=t==null?i:t.dX(m,o,i)
if(k==null)k=new A.fd()
j=l.gaA(l)
l.saA(0,k.gaA(k))
k.saA(0,j)
j=l.gaN()
l.saN(k.gaN())
k.saN(j)
j=l.gaO(l)
l.saO(0,k.gaO(k))
k.saO(0,j)
j=l.gaL(l)
l.saL(0,k.gaL(k))
k.saL(0,j)}}return d},
aOJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gjc().length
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
if((t==null?h:t.geK())!=null)for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dX(l,n,h)
if(k==null)k=new A.fd()
t=u.a
j=t==null?h:t.dX(m,n,h)
if(j==null)j=new A.fd()
i=k.ge2(k)
k.se2(0,j.ge2(j))
j.se2(0,i)}else for(o=r-1,n=0;n<q;++n)for(m=o,l=0;l<p;++l,--m){t=u.a
k=t==null?h:t.dX(l,n,h)
if(k==null)k=new A.fd()
t=u.a
j=t==null?h:t.dX(m,n,h)
if(j==null)j=new A.fd()
i=k.gaA(k)
k.saA(0,j.gaA(j))
j.saA(0,i)
i=k.gaN()
k.saN(j.gaN())
j.saN(i)
i=k.gaO(k)
k.saO(0,j.gaO(j))
j.saO(0,i)
i=k.gaL(k)
k.saL(0,j.gaL(j))
j.saL(0,i)}}return d},
dkR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gjc().length
for(x=y.g,w=0;w<f;++w){v=d.x
u=(v===$?d.x=C.b([],x):v)[w]
t=u.a
s=t==null
r=s?g:t.a
if(r==null)r=0
q=s?g:t.b
if(q==null)q=0
p=D.i.b6(q,2)
if((s?g:t.geK())!=null)for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dX(k,m,g)
if(j==null)j=new A.fd()
t=u.a
i=t==null?g:t.dX(l,o,g)
if(i==null)i=new A.fd()
h=j.ge2(j)
j.se2(0,i.ge2(i))
i.se2(0,h)}else for(o=q-1,n=r-1,m=0;m<p;++m,--o)for(l=n,k=0;k<r;++k,--l){t=u.a
j=t==null?g:t.dX(k,m,g)
if(j==null)j=new A.fd()
t=u.a
i=t==null?g:t.dX(l,o,g)
if(i==null)i=new A.fd()
h=j.gaA(j)
j.saA(0,i.gaA(i))
i.saA(0,h)
h=j.gaN()
j.saN(i.gaN())
i.saN(h)
h=j.gaO(j)
j.saO(0,i.gaO(i))
i.saO(0,h)
h=j.gaL(j)
j.saL(0,i.gaL(i))
i.saL(0,h)}}return d},
b_M:function b_M(d,e){this.a=d
this.b=e},
cp(d){return new A.ZR(d)},
ZR:function ZR(d){this.a=d},
dd(d,e,f,g){var x=J.ar(d),w=x.gv(d)
x=f==null?x.gv(d):g+f
return new A.mM(d,g,Math.min(w,x),g,e)},
cG(d,e,f){var x=d.a,w=d.d,v=J.bT(x),u=e==null?d.c:d.d+f+e
return new A.mM(x,d.b,Math.min(v,u),w+f,d.e)},
mM:function mM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
r4(d,e){return new A.apS(d,new Uint8Array(e))},
apS:function apS(d,e){this.a=0
this.b=d
this.c=e},
Rd:function Rd(d,e){this.a=d
this.b=e},
cLc(d){return new Int8Array(d)},
d6l(d){return new Uint16Array(d)},
daU(d){throw C.t(C.bs("Uint64List not supported on the web."))},
d4y(d,e,f){return J.cy6(d,e,f)},
cO4(d,e){return J.pj(d,e,null)},
d3a(d){return J.cy3(d,0,null)},
d3b(d){return d.a_K(0,0,null)},
dl2(d){var x,w,v,u,t=d.gv(0)
for(x=1,w=0;t>0;){v=3800>t?t:3800
t-=v
for(;--v,v>=0;){u=d.b
u.toString
x+=u[d.c++]
w+=x}x=D.i.ai(x,65521)
w=D.i.ai(w,65521)}return(w<<16|x)>>>0},
yj(d,e){var x,w,v=J.ar(d),u=v.gv(d)
e^=4294967295
for(x=0;u>=8;){w=x+1
e=B.hm[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hm[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hm[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hm[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hm[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hm[(e^v.h(d,w))&255]^e>>>8
w=x+1
e=B.hm[(e^v.h(d,x))&255]^e>>>8
x=w+1
e=B.hm[(e^v.h(d,w))&255]^e>>>8
u-=8}if(u>0)do{w=x+1
e=B.hm[(e^v.h(d,x))&255]^e>>>8
if(--u,u>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
cDF(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gbZ(0)
if(k==null)k=e.gbx(0)
if(h==null)h=d.gbZ(0)<e.gbZ(0)?d.gbZ(0):e.gbZ(0)
if(g==null)g=d.gbx(0)<e.gbx(0)?d.gbx(0):e.gbx(0)
x=f===B.vx
if(!x&&d.gp6())d=d.a0u(d.goe())
w=k/g
v=l/h
u=y.p
t=J.kf(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.J(s*w)
r=J.kf(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.J(q*v)
if(x)A.dfk(e,d,i,j,h,g,r,t,null,B.E1)
else A.deO(e,d,i,j,h,g,r,t,f,!1,null,B.E1)
return d},
dfk(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fd()
e.ud(f+u,v,x)}},
deO(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dX(t,s,x)
if(x==null)x=new A.fd()
A.dks(e,f+u,v,x,null,l,!1,n,o)}},
dks(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.apa(a6,a7))return a5
if(b0===B.vx||a5.gp6())if(a5.apa(a6,a7)){a5.n8(a6,a7).hM(0,a8)
return a5}x=a8.ghV()
w=a8.ghL()
v=a8.ghS()
u=a8.gv(a8)<4?1:a8.ghZ()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n8(a6,a7)
r=s.ghV()
q=s.ghL()
p=s.ghS()
o=s.ghZ()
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
s.shV(x*t+r*o*a4)
s.shL(w*t+q*o*a4)
s.shS(v*t+p*o*a4)
s.shZ(t+o*a4)
return a5},
dkJ(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaL(0)===0)return d
x=D.k.av(Math.min(g,h),0,d.gbZ(0)-1)
w=D.k.av(Math.min(i,j),0,d.gbx(0)-1)
v=D.k.av(Math.max(g,h),0,d.gbZ(0)-1)-x+1
u=D.k.av(Math.max(i,j),0,d.gbx(0)-1)-w+1
if(e)t=f.gaL(0)===255
else t=!0
if(t){s=d.a.ol(0,x,w,v,u)
for(t=s.a;s.A();)t.hM(0,f)}else{r=f.gaL(0)/255
s=d.a.ol(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.A();){l=m.gaA(m)
k=!D.T.gaf(t)?t[0]:0
m.saA(0,l*o+k*r)
k=m.gaN()
l=q?t[1]:0
m.saN(k*o+l*r)
l=m.gaO(m)
k=n?t[2]:0
m.saO(0,l*o+k*r)
k=m.gaL(m)
m.saL(0,k*(1-(p?t[3]:255)))}}return d},
d2J(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.YC(a4[j],a4[h],v)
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
a4[g]=v[1]}else{A.YD(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.YD(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.YD(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.YD(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.YC(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.YD(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.YC(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.YD(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
YC(d,e,f){var x,w,v,u,t=$.ph()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qt()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
YD(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cSf(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b4I().asx(d))return new A.PY()
x=new A.a1p(A.cAb())
if(x.Eb(d))return x
w=new A.b1u()
w.f=A.dd(d,!1,n,0)
w.a=new A.akD(C.b([],y.b))
if(w.abC())return w
v=new A.awc()
if(v.Eb(d))return v
u=new A.bo6()
if(u.YY(A.dd(d,!1,n,0))!=null)return u
if(A.cB_(d).c===943870035)return new A.beK()
if(A.d2I(d))return new A.aZ5()
if(A.cyC(A.dd(d,!1,n,0)))return new A.WC(!1)
t=new A.bnU()
s=A.dd(d,!1,n,0)
r=t.a=new A.avc(B.uw)
r.n_(0,s)
if(r.apD())return t
q=new A.alA()
r=A.dd(d,!1,n,0)
q.a=r
r=A.cJF(r)
q.b=r
if(r!=null)return q
p=new A.beQ()
if(p.kg(d)!=null)return p
o=new A.be0(C.b([],y.T))
if(o.Eb(d))return o
return n},
aOB(d){var x=A.cSf(d)
return x==null?null:x.lu(0,d,null)},
dnl(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cCX==null){x=$.cCX=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cCX,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dl6(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
if(d8.h(0,d7).a.aI(0,274)){x=d8.h(0,d7).gh9(0)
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
r=A.ik(d6,d6,B.aK,0,B.bR,s,d6,0,3,d6,B.aK,t,!1)
r.e=A.Yv(d8)
r.gtt().h(0,d7).sh9(0,d6)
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
e=n[D.i.im(g,l)]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
a1=e[D.i.im(d,m)]
if(h){a0=r.a
if(a0!=null)a0.eW(p-d,g,a1,a1,a1)}else if(i){a0=r.a
if(a0!=null)a0.eW(p-d,f,a1,a1,a1)}else if(j){a0=r.a
if(a0!=null)a0.eW(d,f,a1,a1,a1)}else if(k){a0=r.a
if(a0!=null)a0.eW(g,d,a1,a1,a1)}else if(v){a0=r.a
if(a0!=null)a0.eW(f,d,a1,a1,a1)}else if(x){a0=r.a
if(a0!=null)a0.eW(f,p-d,a1,a1,a1)}else{a0=r.a
if(d8){if(a0!=null)a0.eW(g,p-d,a1,a1,a1)}else if(a0!=null)a0.eW(d,g,a1,a1,a1)}++d}++g}break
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
b1=D.i.im(g,l)
b2=D.i.im(g,a8)
b3=D.i.im(g,b0)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
f=q-g
d=0
while(!0){a0=d9.d.e
a0.toString
if(!(d<a0))break
b6=D.i.im(d,m)
b7=D.i.im(d,a7)
b8=D.i.im(d,a9)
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
if(a0!=null)a0.eW(p-d,g,c1,c2,c3)}else if(i){a0=r.a
if(a0!=null)a0.eW(p-d,f,c1,c2,c3)}else if(j){a0=r.a
if(a0!=null)a0.eW(d,f,c1,c2,c3)}else if(k){a0=r.a
if(a0!=null)a0.eW(g,d,c1,c2,c3)}else if(v){a0=r.a
if(a0!=null)a0.eW(f,d,c1,c2,c3)}else if(x){a0=r.a
if(a0!=null)a0.eW(f,p-d,c1,c2,c3)}else{a0=r.a
if(d8){if(a0!=null)a0.eW(g,p-d,c1,c2,c3)}else if(a0!=null)a0.eW(d,g,c1,c2,c3)}++d}++g}break
case 4:x=d9.c
if(x==null)throw C.t(A.cp("Unsupported color mode (4 components)"))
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
b1=D.i.im(g,l)
b2=D.i.im(g,a8)
b3=D.i.im(g,b0)
c8=D.i.im(g,c7)
e=a4[b1]
b4=a5[b2]
b5=a6[b3]
c9=c5[c8]
a0=q-g
d=0
while(!0){d0=d9.d.e
d0.toString
if(!(d<d0))break
b6=D.i.im(d,m)
b7=D.i.im(d,a7)
b8=D.i.im(d,a9)
d1=D.i.im(d,c6)
if(x){d2=e[b6]
d3=b4[b7]
a1=b5[b8]
d4=c9[d1]}else{a1=e[b6]
b9=b4[b7]
c0=b5[b8]
d4=c9[d1]
d0=c0-128
d2=255-D.i.av(D.k.J(a1+1.402*d0),0,255)
d5=b9-128
d3=255-D.k.J(D.k.av(a1-0.3441363*d5-0.71413636*d0,0,255))
a1=255-D.i.av(D.k.J(a1+1.772*d5),0,255)}d0=D.i.Y(d2*d4,8)
c1=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(d3*d4,8)
c2=(d0&2147483647)-((d0&2147483648)>>>0)
d0=D.i.Y(a1*d4,8)
c3=(d0&2147483647)-((d0&2147483648)>>>0)
if(f){d0=r.a
if(d0!=null)d0.eW(p-d,g,c1,c2,c3)}else if(h){d0=r.a
if(d0!=null)d0.eW(p-d,a0,c1,c2,c3)}else if(i){d0=r.a
if(d0!=null)d0.eW(d,a0,c1,c2,c3)}else if(j){d0=r.a
if(d0!=null)d0.eW(g,d,c1,c2,c3)}else if(k){d0=r.a
if(d0!=null)d0.eW(a0,d,c1,c2,c3)}else if(v){d0=r.a
if(d0!=null)d0.eW(a0,p-d,c1,c2,c3)}else{d0=r.a
if(d8){if(d0!=null)d0.eW(g,p-d,c1,c2,c3)}else if(d0!=null)d0.eW(d,g,c1,c2,c3)}++d}++g}break
default:throw C.t(A.cp("Unsupported color mode"))}return r},
dbZ(d,e,f,g,h,i){A.dbW(i,d,e,f,g,h,!0,i)},
dc_(d,e,f,g,h,i){A.dbX(i,d,e,f,g,h,!0,i)},
dbY(d,e,f,g,h,i){A.dbV(i,d,e,f,g,h,!0,i)},
SV(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cE(f.a,f.d+x,w+v)}},
dbW(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dd(d,!1,v,u),r=A.dd(d,!1,v,u),q=A.cG(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.SV(A.cG(s,v,1),q,A.cG(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.SV(s,A.cG(q,v,x),r,1,!0)
A.SV(A.cG(s,v,1),q,A.cG(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dbX(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dd(d,!1,x,w),t=A.dd(k,!1,x,w),s=A.cG(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.SV(A.cG(u,x,1),s,A.cG(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.SV(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dbV(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dd(d,!1,s,r),o=A.dd(k,!1,s,r),n=A.cG(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.SV(A.cG(p,s,1),n,A.cG(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.SV(p,A.cG(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cE(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
diN(d){var x="ifd0",w=A.CH(d,!1,!1)
if(!d.gtt().h(0,x).a.aI(0,274)||d.gtt().h(0,x).gh9(0)===1)return w
w.e=A.Yv(d.gtt())
w.gtt().h(0,x).sh9(0,null)
switch(d.gtt().h(0,x).gh9(0)){case 2:return A.aOJ(w)
case 3:return A.dkQ(w,B.ajC)
case 4:return A.aOJ(A.ME(w,180))
case 5:return A.aOJ(A.ME(w,90))
case 6:return A.ME(w,90)
case 7:return A.aOJ(A.ME(w,-90))
case 8:return A.ME(w,-90)}return w},
cRN(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.gp6()
if(d.gtt().h(0,"ifd0").a.aI(0,274)&&d.gtt().h(0,"ifd0").gh9(0)!==1)d=A.diN(d)
x=D.k.ae(e*(d.gbx(0)/d.gbZ(0)))
if(e<=0)e=D.k.ae(x*(d.gbZ(0)/d.gbx(0)))
w=x
if(e===d.gbZ(0)&&x===d.gbx(0))return A.CH(d,!1,!1)
v=new Int32Array(e)
u=d.gbZ(0)/e
for(t=0;t<e;++t)v[t]=D.k.J(t*u)
s=d.gjc().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.Pq(n,x,!0,e)
l=q==null
if(!l)q.mD(m)
if(l)q=m
l=n.a
k=l==null
j=k?f:l.b
i=(j==null?0:j)/w
if((k?f:l.geK())!=null)for(h=0;h<w;++h){g=D.k.J(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
if(k==null)l=f
else{l=k.n8(l,g)
l=D.k.J(l.ge2(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lN(t,h,l)}}else for(h=0;h<w;++h){g=D.k.J(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dX(l,g,f)
m.ud(t,h,l==null?new A.fd():l)}}}q.toString
return q},
ME(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ai(a8,360)
a7.gp6()
if(D.i.ai(a6,90)===0)switch(D.i.b6(a6,90)){case 1:return A.dhL(a7)
case 2:return A.dhJ(a7)
case 3:return A.dhK(a7)
default:return A.CH(a7,!1,!1)}x=a6*3.141592653589793/180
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
m=a7.gjc().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.CG()
if(h==null){g=D.k.J(s)
h=A.Pq(a7,D.k.J(r),!0,g)}if(t)l=h
for(t=h.a,t=t.ga9(t);t.A();){f=t.gU(t)
e=f.gig(f)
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
g=a2<(g==null?0:g)}}if(g)h.ud(e,d,i.axz(a1,a2,B.an5))}}l.toString
return l},
dhL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjc(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a6)(x),++u){t=x[u]
s=v==null
r=s?k:v.CG()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.Pq(t,q==null?0:q,!0,o)}if(s)v=r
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
r.ud(l,m,s==null?new A.fd():s);++l}++m}}v.toString
return v},
dhJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjc(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a6)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.CG()
if(n==null)n=A.CH(t,!0,!0)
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
n.ud(l,m,r==null?new A.fd():r);++l}++m}}v.toString
return v},
dhK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjc(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a6)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.CG()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.Pq(t,p==null?0:p,!0,n)}if(s)v=q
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
q.ud(l,m,p==null?new A.fd():p);++l}++m}}v.toString
return v},
djb(a8,a9,b0,b1,b2){var x,w=a8.gig(a8)-a9,v=a8.giz(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gig(a8)+1-a9,s=a8.giz(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gig(a8)+1-a9,p=a8.giz(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gig(a8)-a9,m=a8.giz(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gig(a8)+0.5-a9,j=a8.giz(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gig(a8)+0.5-a9,g=a8.giz(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gig(a8)-a9,d=a8.giz(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gig(a8)+1-a9,a2=a8.giz(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gig(a8)+0.5-a9,a5=a8.giz(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
csk(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
doi(d){$.cFh().m(0,0,d)
return $.cX3()[0]},
cTI(d,e,f,g){return(D.i.av(d,0,255)|D.i.av(e,0,255)<<8|D.i.av(f,0,255)<<16|D.i.av(g,0,255)<<24)>>>0},
vx(d,e,f){var x,w,v,u,t,s=e.gv(e),r=e.gdw(),q=d.geK(),p=q==null?null:q.gdw()
if(p==null)p=d.gdw()
x=d.gv(d)
if(s===1){w=d.gv(d)>2?d.gjf():d.h(0,0)
e.m(0,0,A.aOv(C.ln(d.h(0,0))?D.k.eE(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aOv(d.h(0,v),p,r))
else if(x===2){u=A.aOv(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aOv(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aOv(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
qo(d,e,f,g,h){var x,w,v=d.geK(),u=v==null?null:v.gdw()
if(u==null)u=d.gdw()
v=h==null
x=v?null:h.gdw()
f=x==null?f:x
if(f==null)f=d.gdw()
x=v?null:h.gv(h)
g=x==null?g:x
if(g==null)g=d.gv(d)
if(e==null)e=0
if(f===u&&g===d.gv(d)){if(v)return d.ea(0)
h.hM(0,d)
return h}switch(f.a){case 3:if(v)w=new A.yE(new Uint8Array(g))
else w=h
return A.vx(d,w,e)
case 0:return A.vx(d,v?new A.NV(g,0):h,e)
case 1:return A.vx(d,v?new A.NX(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.NZ(g,new Uint8Array(v))}else w=h
return A.vx(d,w,e)
case 4:if(v)w=new A.NW(new Uint16Array(g))
else w=h
return A.vx(d,w,e)
case 5:if(v)w=new A.NY(new Uint32Array(g))
else w=h
return A.vx(d,w,e)
case 6:if(v)w=new A.NT(new Int8Array(g))
else w=h
return A.vx(d,w,e)
case 7:if(v)w=new A.NR(new Int16Array(g))
else w=h
return A.vx(d,w,e)
case 8:if(v)w=new A.NS(new Int32Array(g))
else w=h
return A.vx(d,w,e)
case 9:if(v)w=new A.NO(new Uint16Array(g))
else w=h
return A.vx(d,w,e)
case 10:if(v)w=new A.NP(new Float32Array(g))
else w=h
return A.vx(d,w,e)
case 11:if(v)w=new A.NQ(new Float64Array(g))
else w=h
return A.vx(d,w,e)}},
k5(d){return 0.299*d.gaA(d)+0.587*d.gaN()+0.114*d.gaO(d)},
cRF(d,e,f,g){var x=1-g/255
return C.b([D.k.ae(255*(1-d/255)*x),D.k.ae(255*(1-e/255)*x),D.k.ae(255*(1-f/255)*x)],y.t)},
hr(d){var x,w,v,u=$.cFg()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cX1()[0]
if(d===0)return x>>>16
if($.ii==null)A.j9()
w=$.cJ3.dl()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d38(x)},
d38(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n9(t+(D.i.eB(1,x-1)-1)+(D.i.fV(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
j9(){var x,w,v,u,t=$.ii
if(t!=null)return t
x=new Uint32Array(65536)
$.ii=J.cy3(D.ct.gal(x),0,null)
t=new Uint16Array(512)
$.cJ3.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d39(w)
t=$.ii
t.toString
return t},
d39(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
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
A.b30.prototype={
aGr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.brj.prototype={}
A.cpg.prototype={
bcH(d,e,f,g){var x,w,v,u,t,s=null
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
if((t>>>5&1)!==0){d.ac()
return!1}if(s!=null)e.ll(s)
x=new A.apT(new Uint8Array(32768),B.lR)
new A.b47(d,x).aVG()
s=J.dX(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ac()}if(s!=null)e.ll(s)
return!0}}
A.brk.prototype={}
A.cph.prototype={
ank(d,e){var x=A.cAD(B.k3,32768)
this.anm(A.alY(d,B.lR,null,null),x,e,!1,null)
return x.U1()},
anm(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k3
x=(D.i.av(15,0,15)-8<<4|8)>>>0
e.bb(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ai(w+u,31)!==0;)++v
e.bb(u)
t=d.c
s=A.dl2(d)
d.c=t
u=f==null?6:f
A.d1q(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k3){e.bb(r)
e.bb(q)
e.bb(p)
e.bb(u)}else{e.bb(u)
e.bb(p)
e.bb(q)
e.bb(r)}}}
A.Tq.prototype={
M(){return"_DeflateFlushMode."+this.b}}
A.aVH.prototype={
aMv(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aPh(d)
if(x==null)return!1
$.wf.b=x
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
t.bQ=16384
t.xr=49152
t.k4=d
t.w=t.x=t.ok=0
t.c=113
t.d=0
u=t.p4
u.a=s
u.c=$.cWM()
u=t.R8
u.a=w
u.c=$.cWL()
u=t.RG
u.a=v
u.c=$.cWK()
t.am=t.ao=0
t.ab=8
t.adm()
t.ay=2*t.Q
D.dy.iv(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aMu(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Wu()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.uZ&&t.c!==666
else s=w}else s=w
if(s){switch($.wf.dl().e){case 0:v=t.aMy(d)
break
case 1:v=t.aMw(d)
break
case 2:v=t.aMx(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c26){t.kE(2,3)
t.Cp(256,B.rl)
t.akG()
s=t.ab
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kE(2,3)
t.Cp(256,B.rl)
t.akG()}t.ab=7}else{t.aii(0,0,!1)
if(d===B.c27){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Wu()}}if(d!==B.o5)return 0
return 1},
adm(){var x=this,w=x.p1
w===$&&C.a()
D.dy.iv(w,0,572,0)
w=x.p2
w===$&&C.a()
D.dy.iv(w,0,60,0)
w=x.p3
w===$&&C.a()
D.dy.iv(w,0,38,0)
w=x.p1
w.$flags&2&&C.I(w)
w[512]=1
x.y2=x.a5=x.bE=x.D=0},
YH(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cHW(d,v[t+1],v[t],r))++t
if(A.cHW(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
agl(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aIA(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.agl(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.agl(x,u)
v.RG.VK(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.yZ[w]*2+1]!==0)break}u=v.bE
u===$&&C.a()
v.bE=u+(3*(w+1)+5+5+4)
return w},
b3y(d,e,f){var x,w,v,u=this
u.kE(d-257,5)
x=e-1
u.kE(x,5)
u.kE(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kE(v[B.yZ[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.agV(v,d-1)
v=u.p2
v===$&&C.a()
u.agV(v,x)},
agV(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kE(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kE(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kE(q[32]&65535,q[33]&65535)
n.kE(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kE(q[34]&65535,q[35]&65535)
n.kE(t-3,3)}else{q===$&&C.a()
n.kE(q[36]&65535,q[37]&65535)
n.kE(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b0E(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dY(x,w,w+f,d,e)
v.x=v.x+f},
pt(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
Cp(d,e){var x=d*2
this.kE(e[x]&65535,e[x+1]&65535)},
kE(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ao
if(v>16-e){x===$&&C.a()
v=w.ao=(x|D.i.eB(d,v)&65535)>>>0
w.pt(v)
w.pt(A.qn(v,8))
w.ao=A.qn(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ao=(x|D.i.eB(d,v)&65535)>>>0
w.am=v+e}},
Hx(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bQ
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qn(d,8)
r.$flags&2&&C.I(r)
r[x+w*2]=v
v=s.f
w=s.bQ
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
x=(B.OR[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cP7(d-1)*2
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
u+=w[t*2]*(5+B.rg[t])}u=A.qn(u,3)
w=s.a5
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
a9s(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&C.a()
if(q!==0){x=0
do{q=r.f
q===$&&C.a()
w=r.bQ
w===$&&C.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&C.a()
u=q[w+x]&255;++x
if(v===0)r.Cp(u,d)
else{t=B.OR[u]
r.Cp(t+256+1,d)
s=B.LA[t]
if(s!==0)r.kE(u-B.aGM[t],s);--v
t=A.cP7(v)
r.Cp(t,e)
s=B.rg[t]
if(s!==0)r.kE(v-B.b57[t],s)}}while(x<r.y2)}r.Cp(256,d)
r.ab=d[513]},
ayz(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qn(u,2)?0:1},
akG(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ao
w===$&&C.a()
x.pt(w)
x.pt(A.qn(w,8))
x.am=x.ao=0}else if(w>=8){w=x.ao
w===$&&C.a()
x.pt(w)
x.ao=A.qn(x.ao,8)
x.am=x.am-8}},
a8h(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ao
w===$&&C.a()
x.pt(w)
x.pt(A.qn(w,8))}else if(w>0){w=x.ao
w===$&&C.a()
x.pt(w)}x.am=x.ao=0},
wq(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.ayz()
s.p4.VK(s)
s.R8.VK(s)
v=s.aIA()
w=s.bE
w===$&&C.a()
u=A.qn(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.qn(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.aii(x,r,d)
else if(t===u){s.kE(2+(d?1:0),3)
s.a9s(B.rl,B.Pg)}else{s.kE(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b3y(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.a9s(x,r)}s.adm()
if(d)s.a8h()
s.fr=s.id
s.Wu()},
aMy(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.uZ;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.WS()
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
s.wq(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wq(!1)}r=d===B.o5
s.wq(r)
return r?3:1},
aii(d,e,f){var x,w=this
w.kE(f?1:0,3)
w.a8h()
w.ab=8
w.pt(e)
w.pt(A.qn(e,8))
x=(~e>>>0)+65536&65535
w.pt(x)
w.pt(A.qn(x,8))
x=w.ax
x===$&&C.a()
w.b0E(x,d,e)},
WS(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.b15(x,n.id+n.k2,u)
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
aMw(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.uZ,w=$.wf.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.WS()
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
if(u!==2)m.fx=m.adY(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.Hx(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wf.b
if(s===$.wf)C.aH(C.amr(w))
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
o=m.Hx(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wq(!1)}x=d===B.o5
m.wq(x)
return x?3:1},
aMx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.uZ,w=$.wf.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.WS()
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
if(v!==0){s=$.wf.b
if(s===$.wf)C.aH(C.amr(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.adY(v)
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
n=l.Hx(u-1-l.fy,t-3)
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
if(n)l.wq(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.Hx(0,u[t-1]&255))l.wq(!1)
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
l.Hx(0,x[w-1]&255)
l.go=0}x=d===B.o5
l.wq(x)
return x?3:1},
adY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wf.dl().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wf.dl().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wf.dl().a)i=i>>>2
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
b15(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&C.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.iL(f)
u=v.gv(0)
if(u===0)return 0
t=v.hc()
s=t.length
if(u>s)u=s
D.T.hs(d,e,e+u,t)
r.e+=u
r.d=A.yj(t,r.d)
return u},
Wu(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.asK(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aPh(d){switch(d){case 0:return new A.tA(0,0,0,0,0)
case 1:return new A.tA(4,4,8,4,1)
case 2:return new A.tA(4,5,16,8,1)
case 3:return new A.tA(4,6,32,32,1)
case 4:return new A.tA(4,4,16,16,2)
case 5:return new A.tA(8,16,32,32,2)
case 6:return new A.tA(8,16,128,128,2)
case 7:return new A.tA(8,32,128,256,2)
case 8:return new A.tA(32,128,258,1024,2)
case 9:return new A.tA(32,258,258,4096,2)}return null}}
A.tA.prototype={}
A.bQj.prototype={
aP0(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bE
o===$&&C.a()
a0.bE=o+h*(r+i)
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
if(o!==r){k=a0.bE
k===$&&C.a()
a0.bE=k+(r-o)*d[s]
d[p]=r}--l}}},
VK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bE
l===$&&C.a()
d.bE=l-1
if(o){l=d.D
l===$&&C.a()
d.D=l-w[n+1]}}h.b=p
for(q=D.i.b6(n,2);q>=1;--q)d.YH(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.YH(g,1)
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
d.YH(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aP0(d)
A.dcN(g,p,d.rx)}}
A.cjf.prototype={}
A.b47.prototype={
gt_(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aVG(){var x,w,v=this
v.e=v.d=0
if(v.gt_()==null)return
while(!0){x=v.gt_()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b_d())return}},
b_d(){var x,w,v,u=this,t=u.gt_()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pu(3)
switch(D.i.Y(v,1)){case 0:if(u.b_w()===-1)return!1
break
case 1:if(u.aa2($.cUN(),$.cUM())===-1)return!1
break
case 2:if(u.b_j()===-1)return!1
break
default:return!1}return(v&1)===0},
pu(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.gt_()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.gt_()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eB(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ej(1,d)
t.d=D.i.im(w,d)
t.e=x-d
return(w&u-1)>>>0},
YW(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.gt_()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.gt_()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eB(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eB(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.im(v,s)
r.e=w-s
return t&65535},
b_w(){var x,w,v=this
v.e=v.d=0
x=v.pu(16)
w=v.pu(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gt_().gv(0))return-1
v.c.boa(v.gt_().iL(x))
return 0},
b_j(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pu(5)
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
v[B.yZ[u]]=t}s=A.alj(v)
r=m+x
q=new Uint8Array(r)
p=J.dX(D.T.gal(q),0,m)
o=J.dX(D.T.gal(q),m,x)
if(n.aLJ(r,s,q)===-1)return-1
return n.aa2(A.alj(p),A.alj(o))},
aa2(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.YW(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bb(w&255)
continue}v=w-257
u=B.bh8[v]+p.pu(B.bjf[v])
t=p.YW(e)
if(t<0||t>29)return-1
s=B.bhk[t]+p.pu(B.rg[t])
for(r=-s;u>s;){x.ll(x.iD(r))
u-=s}if(u===s)x.ll(x.iD(r))
else x.ll(x.a6l(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gt_()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.av(r,0,q)}return 0},
aLJ(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.YW(e)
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
A.bri.prototype={
zN(d){var x=A.cAD(B.lR,32768)
B.acx.bcH(A.alY(d,B.k3,null,null),x,!1,!1)
return x.U1()}}
A.ayq.prototype={
anh(d,e,f){var x=A.cAD(B.k3,32768)
B.vZ.anm(A.alY(d,B.lR,null,null),x,e,!1,null)
return x.U1()},
r4(d){return this.anh(d,null,15)}}
A.af5.prototype={
M(){return"ByteOrder."+this.b}}
A.b4d.prototype={
gv(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aAi(d,e){var x=this.b
if(x==null)return A.alY(C.b([],y.t),B.lR,null,null)
return A.alY(x,this.a,d,e)},
ct(){var x=this.b
x.toString
return x[this.c++]},
hc(){var x,w,v,u=this,t=u.b
if(t==null)return new Uint8Array(0)
x=u.gv(0)
w=u.c
v=t.length
if(w+x>v)x=v-w
return J.dX(D.T.gal(t),u.b.byteOffset+u.c,x)}}
A.b4e.prototype={
ac(){var x=this,w=x.ct(),v=x.ct(),u=x.ct(),t=x.ct()
if(x.a===B.k3)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iL(d){var x=this,w=x.aAi(d,x.c)
x.c=x.c+w.gv(0)
return w}}
A.apT.prototype={
U1(){return J.dX(D.T.gal(this.c),this.c.byteOffset,this.b)},
bb(d){var x,w,v=this
if(v.b===v.c.length)v.aZG()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
asK(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Yo(w-u)
D.T.hs(v,x,w,d)
t.b+=e},
ll(d){return this.asK(d,null)},
boa(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Yo(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dY(t,x,x+d.gv(0),w,d.c)
r.b=r.b+d.gv(0)},
a6l(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dX(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iD(d){return this.a6l(d,null)},
Yo(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hs(u,0,v,w)
this.c=u},
aZG(){return this.Yo(null)},
gv(d){return this.b}}
A.bbX.prototype={}
A.aSX.prototype={
M(){return"Channel."+this.b}}
A.iv.prototype={
A(){var x=this.b
return++this.a<x.gv(x)},
gU(d){return this.b.h(0,this.a)}}
A.NO.prototype={
ea(d){return new A.NO(new Uint16Array(C.cy(this.a)))},
gdw(){return B.hh},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hr(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){return this.gaA(0)},
gaA(d){var x,w=this.a
if(!D.dy.gaf(w)){w=w[0]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
gaN(){var x,w=this.a
if(w.length>1){w=w[1]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
gaO(d){var x,w=this.a
if(w.length>2){w=w[2]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
gaL(d){var x,w=this.a
if(w.length>3){w=w[3]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dy.gaf(v)){w=A.hr(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=A.hr(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=A.hr(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=A.hr(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NP.prototype={
ea(d){return new A.NP(new Float32Array(C.cy(this.a)))},
gdw(){return B.hX},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge2(d){var x=this.a
return!D.hp.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hp.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hp.gaf(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NQ.prototype={
ea(d){return new A.NQ(new Float64Array(C.cy(this.a)))},
gdw(){return B.iY},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge2(d){var x=this.a
return!D.hq.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.hq.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.hq.gaf(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NR.prototype={
ea(d){return new A.NR(new Int16Array(C.cy(this.a)))},
gdw(){return B.j_},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.J(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){var x=this.a
return!D.js.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.js.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.js.gaf(v)){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NS.prototype={
ea(d){return new A.NS(new Int32Array(C.cy(this.a)))},
gdw(){return B.j0},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.J(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){var x=this.a
return!D.de.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.de.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.de.gaf(v)){C.cg(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NT.prototype={
ea(d){return new A.NT(new Int8Array(C.cy(this.a)))},
gdw(){return B.iZ},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.J(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){var x=this.a
return!D.jt.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.jt.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.jt.gaf(v)){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NV.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.NV(this.a,x)},
gdw(){return B.eL},
geK(){return null},
BH(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fV(x,7-d)&1}else x=0
return x},
G6(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eB(1,d))>>>0:(x&~(D.i.eB(1,d)&255))>>>0},
h(d,e){return this.BH(e)},
m(d,e,f){return this.G6(e,f)},
ge2(d){return this.BH(0)},
gaA(d){return this.BH(0)},
gaN(){return this.BH(1)},
gaO(d){return this.BH(2)},
gaL(d){return this.BH(3)},
gjf(){return A.k5(this)},
hM(d,e){this.hN(e.gaA(e),e.gaN(),e.gaO(e),e.gaL(e))},
hN(d,e,f,g){var x=this
x.G6(0,d)
x.G6(1,e)
x.G6(2,f)
x.G6(3,g)},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1,
gv(d){return this.a}}
A.NW.prototype={
ea(d){return new A.NW(new Uint16Array(C.cy(this.a)))},
gdw(){return B.cU},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.J(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){var x=this.a
return!D.dy.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.dy.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.dy.gaf(v)){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NX.prototype={
ea(d){var x=this.b
x===$&&C.a()
return new A.NX(this.a,x)},
gdw(){return B.fd},
geK(){return null},
BI(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fV(x,6-(d<<1>>>0))&3}else x=0
return x},
G7(d,e){var x,w,v
if(d>=this.a)return
x=B.aVj[d]
w=D.k.J(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eB(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.BI(e)},
m(d,e,f){return this.G7(e,f)},
ge2(d){return this.BI(0)},
gaA(d){return this.BI(0)},
gaN(){return this.BI(1)},
gaO(d){return this.BI(2)},
gaL(d){return this.BI(3)},
gjf(){return A.k5(this)},
hM(d,e){this.hN(e.gaA(e),e.gaN(),e.gaO(e),e.gaL(e))},
hN(d,e,f,g){var x=this
x.G7(0,d)
x.G7(1,e)
x.G7(2,f)
x.G7(3,g)},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1,
gv(d){return this.a}}
A.NY.prototype={
ea(d){return new A.NY(new Uint32Array(C.cy(this.a)))},
gdw(){return B.hY},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.J(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){var x=this.a
return!D.ct.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.ct.gaf(x)?x[0]:0},
gaN(){var x=this.a
return x.length>1?x[1]:0},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gjf(){return A.k5(this)},
hM(d,e){var x,w=e.gaA(e),v=this.a
if(!D.ct.gaf(v)){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[0]=w}w=e.gaN()
x=v.length
if(x>1){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[1]=w}w=e.gaO(e)
if(x>2){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){w=D.k.J(w)
v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.NZ.prototype={
ea(d){return new A.NZ(this.a,new Uint8Array(C.cy(this.b)))},
gdw(){return B.fe},
geK(){return null},
BX(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fV(x[0],4-(d<<2>>>0))&15:D.i.fV(x[1],4-((d&1)<<2))&15}return x},
Hp(d,e){var x,w,v,u
if(d>=this.a)return
x=D.i.av(D.k.J(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&C.I(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.BX(e)},
m(d,e,f){return this.Hp(e,f)},
ge2(d){return this.BX(0)},
gaA(d){return this.BX(0)},
gaN(){return this.BX(1)},
gaO(d){return this.BX(2)},
gaL(d){return this.BX(3)},
gjf(){return A.k5(this)},
hM(d,e){this.hN(e.gaA(e),e.gaN(),e.gaO(e),e.gaL(e))},
hN(d,e,f,g){var x=this
x.Hp(0,d)
x.Hp(1,e)
x.Hp(2,f)
x.Hp(3,g)},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1,
gv(d){return this.a}}
A.yE.prototype={
aGh(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ea(d){return new A.yE(new Uint8Array(C.cy(this.a)))},
gdw(){return B.aK},
gv(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.J(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge2(d){var x=this.a
return!D.T.gaf(x)?x[0]:0},
gaA(d){var x=this.a
return!D.T.gaf(x)?x[0]:0},
saA(d,e){var x,w=this.a
if(!D.T.gaf(w)){x=D.k.J(e)
w.$flags&2&&C.I(w)
w[0]=x}},
gaN(){var x=this.a
return x.length>1?x[1]:0},
saN(d){var x,w=this.a
if(w.length>1){x=D.k.J(d)
w.$flags&2&&C.I(w)
w[1]=x}},
gaO(d){var x=this.a
return x.length>2?x[2]:0},
saO(d,e){var x,w=this.a
if(w.length>2){x=D.k.J(e)
w.$flags&2&&C.I(w)
w[2]=x}},
gaL(d){var x=this.a
return x.length>3?x[3]:255},
saL(d,e){var x,w=this.a
if(w.length>3){x=D.k.J(e)
w.$flags&2&&C.I(w)
w[3]=x}},
ghV(){var x=this.a
return(!D.T.gaf(x)?x[0]:0)/255},
ghL(){return this.gaN()/255},
ghS(){return this.gaO(0)/255},
ghZ(){return this.gaL(0)/255},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
ga9(d){return new A.iv(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gv(e)===this.a.length){x=e.gu(e)
w=C.a3(this,C.G(this).i("C.E"))
x=x===C.bd(w)}return x},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
$iei:1}
A.afU.prototype={}
A.Gq.prototype={}
A.nw.prototype={
M(){return"Format."+this.b}}
A.aeO.prototype={
M(){return"BlendMode."+this.b}}
A.OO.prototype={
L5(d){var x=$.cxV()
if(!x.aI(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dl(x,x.r,x.e,C.G(x).i("dl<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.A();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dl(q,q.r,q.e,C.G(q).i("dl<1>"));q.A();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.L5(o)+"\n"):r+("\t"+j.L5(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.dl(q,q.r,q.e,C.G(q).i("dl<1>"));o.A();){m=o.d
r+=m+"\n"
if(!q.aI(0,m))q.m(0,m,new A.qO(C.O(v,u),new A.uj(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dl(m,m.r,m.e,C.G(m).i("dl<1>"));m.A();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.L5(k)+"\n"):r+("\t"+j.L5(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jn(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.ke(19789)
a4.ke(42)
a4.iy(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qO(C.O(y.p,y.r),new A.uj(C.O(y.N,y.P))))
w=y.N
v=y.p
u=C.O(w,v)
for(t=C.G(x),s=new C.dl(x,x.r,x.e,t.i("dl<1>")),r=y.r,q=y.P,p=8;s.A();){o=s.d
n=x.h(0,o)
n.toString
u.m(0,o,p)
o=n.b.a
if(o.aI(0,a0)){m=new Uint32Array(1)
m[0]=0
n.m(0,34665,new A.wF(m))}else n.a.R(0,34665)
if(o.aI(0,a1)){m=new Uint32Array(1)
m[0]=0
n.m(0,40965,new A.wF(m))}else n.a.R(0,40965)
if(o.aI(0,"gps")){m=new Uint32Array(1)
m[0]=0
n.m(0,34853,new A.wF(m))}else n.a.R(0,34853)
n=n.a
p+=2+12*n.a+4
for(n=new C.d8(n,n.r,n.e,C.G(n).i("d8<2>"));n.A();){m=n.d
l=B.jf[m.gfi(m).a]*m.gv(m)
if(l>4)p+=l}for(n=new C.dl(o,o.r,o.e,C.G(o).i("dl<1>"));n.A();){m=n.d
if(!o.aI(0,m))o.m(0,m,new A.qO(C.O(v,r),new A.uj(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.d8(k,k.r,k.e,C.G(k).i("d8<2>"));m.A();){k=m.d
l=B.jf[k.gfi(k).a]*k.gv(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("ch<1>"),o=i-1,t=t.i("cC<2>"),h=0;h<i;++h){g=new C.ch(x,s).dG(0,h)
f=new C.cC(x,t).dG(0,h)
n=f.b.a
if(n.aI(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.ua(k)}if(n.aI(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.ua(k)}if(n.aI(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.ua(k)}m=u.h(0,g)
m.toString
d.ajX(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.iy(0)
else{m=u.h(0,new C.ch(x,s).dG(0,h+1))
m.toString
a4.iy(m)}d.ajY(a4,f)
for(m=new C.dl(n,n.r,n.e,C.G(n).i("dl<1>"));m.A();){k=m.d
if(!n.aI(0,k))n.m(0,k,new A.qO(C.O(v,r),new A.uj(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.ajX(a4,e,k+2+12*e.a.a)
d.ajY(a4,e)}}a4.b=a2},
ajX(d,e,f){var x,w,v,u,t,s,r=e.a
d.ke(r.a)
for(r=new C.dl(r,r.r,r.e,C.G(r).i("dl<1>"));r.A();){x=r.d
w=e.h(0,x)
w.toString
v=x===273
u=v&&w.gfi(w)===B.i3?B.dt:w.gfi(w)
t=v&&w.gfi(w)===B.i3?1:w.gv(w)
d.ke(x)
d.ke(u.a)
d.iy(t)
s=B.jf[w.gfi(w).a]*w.gv(w)
if(s<=4){w.jn(0,d)
for(;s<4;){d.bb(0);++s}}else{d.iy(f)
f+=s}}return f},
ajY(d,e){var x,w
for(x=e.a,x=new C.d8(x,x.r,x.e,C.G(x).i("d8<2>"));x.A();){w=x.d
if(B.jf[w.gfi(w).a]*w.gv(w)>4)w.jn(0,d)}},
n_(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=a5.e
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
l=new A.qO(C.O(s,r),new A.uj(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.afB(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a6)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ac()
if(e===v)break}for(u=new C.d8(u,u.r,u.e,C.G(u).i("d8<2>"));u.A();){o=u.d
for(m=J.bp(B.zr.gev(B.zr)),f=o.a,d=o.b.a;m.A();){a0=m.gU(m)
if(f.aI(0,a0)){a5.d=x+o.h(0,a0).J(0)
l=new A.qO(C.O(s,r),new A.uj(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.afB(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a6)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zr.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
afB(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.ac(),q=new A.aCc(t,null)
if(s>13)return q
x=B.Pn[s]
w=r*B.jf[s]
v=d.d
if((w>4?d.d=d.ac()+e:v)+w>d.c)return q
u=d.iL(w)
switch(x.a){case 0:break
case 6:q.b=new A.CG(new Int8Array(C.cy(J.cy6(D.T.gal(u.hc()),0,r))))
break
case 1:q.b=new A.zg(new Uint8Array(C.cy(u.iL(r).hc())))
break
case 7:q.b=new A.Po(new Uint8Array(C.cy(u.iL(r).hc())))
break
case 2:q.b=new A.I1(r===0?"":u.iM(r-1))
break
case 3:q.b=A.cJQ(u,r)
break
case 4:q.b=A.cJL(u,r)
break
case 5:q.b=A.cJM(u,r)
break
case 10:q.b=A.cJO(u,r)
break
case 8:q.b=A.cJP(u,r)
break
case 9:q.b=A.cJN(u,r)
break
case 11:q.b=A.cJR(u,r)
break
case 12:q.b=A.cJK(u,r)
break}d.d=v+4
return q}}
A.aCc.prototype={}
A.aji.prototype={}
A.uj.prototype={
aGs(d){d.a.b0(0,new A.b3f(this))},
gaf(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.d8(w,w.r,w.e,C.G(w).i("d8<2>"));w.A();){x=w.d
if(!(x.a.a===0&&x.b.gaf(0)))return!1}return!0},
aI(d,e){return this.a.aI(0,e)},
h(d,e){var x=this.a
if(!x.aI(0,e))x.m(0,e,new A.qO(C.O(y.p,y.r),new A.uj(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qO.prototype={
bap(d){d.a.b0(0,new A.b3g(this))
d.b.a.b0(0,new A.b3h(this))},
aI(d,e){return this.a.aI(0,e)},
h(d,e){if(typeof e=="string")e=B.Yx.h(0,e)
if(C.ln(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Yx.h(0,e)
if(!C.ln(e))return
if(f instanceof A.kF)this.a.m(0,e,f)
else{x=$.cxV().h(0,e)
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
gh9(d){var x=this.a.h(0,274)
return x==null?null:x.J(0)},
sh9(d,e){this.a.R(0,274)}}
A.nz.prototype={
M(){return"IfdValueType."+this.b}}
A.kF.prototype={
iN(d,e){return 0},
J(d){return this.iN(0,0)},
rw(d){return 0},
rv(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kF&&x.gfi(x)===e.gfi(e)&&x.gv(x)===e.gv(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
ua(d){}}
A.zg.prototype={
ea(d){return new A.zg(new Uint8Array(C.cy(this.a)))},
gfi(d){return B.Hn},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.zg){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
J(d){return this.iN(0,0)},
ua(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return this.a},
jn(d,e){e.ll(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I1.prototype={
ea(d){return new A.I1(this.a)},
gfi(d){return B.ci},
gv(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I1){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rv(){return new Uint8Array(C.cy(new C.bW(this.a)))},
jn(d,e){e.ll(new C.bW(this.a))
e.bb(0)},
j(d){return this.a}}
A.I6.prototype={
aGx(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.I6(new Uint16Array(C.cy(this.a)))},
gfi(d){return B.bY},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I6){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
J(d){return this.iN(0,0)},
ua(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.ie(D.dy.gal(this.a))},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ke(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.wF.prototype={
aGu(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.wF(new Uint32Array(C.cy(this.a)))},
gfi(d){return B.dt},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.wF){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
J(d){return this.iN(0,0)},
ua(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.ie(D.ct.gal(this.a))},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.iy(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I2.prototype={
ea(d){return new A.I2(C.fU(this.a,!0,y.i))},
gfi(d){return B.ex},
gv(d){return this.a.length},
iN(d,e){return this.a[e].J(0)},
J(d){return this.iN(0,0)},
rw(d){return this.a[0].rw(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.I2){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jn(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a6)(x),++v){u=x[v]
e.iy(u.a)
e.iy(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.D(x)}}
A.CG.prototype={
ea(d){return new A.CG(new Int8Array(C.cy(this.a)))},
gfi(d){return B.Hr},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.CG){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
J(d){return this.iN(0,0)},
ua(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.ie(D.jt.gal(this.a))},
jn(d,e){e.ll(J.dX(D.jt.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I5.prototype={
aGw(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.ph()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qt()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.I5(new Int16Array(C.cy(this.a)))},
gfi(d){return B.Hs},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I5){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
J(d){return this.iN(0,0)},
ua(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.ie(D.js.gal(this.a))},
jn(d,e){var x,w=new Int16Array(1),v=J.cGf(D.js.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.ke(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I3.prototype={
aGv(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.id()
t.$flags&2&&C.I(t)
t[0]=u
u=$.m4()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.I3(new Int32Array(C.cy(this.a)))},
gfi(d){return B.Ht},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.I3){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e]},
J(d){return this.iN(0,0)},
ua(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rv(){return J.ie(D.de.gal(this.a))},
jn(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aPi()
v.$flags&2&&C.I(v)
v[0]=w
e.iy($.cxK()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.D(x)}}
A.I4.prototype={
ea(d){return new A.I4(C.fU(this.a,!0,y.i))},
gfi(d){return B.Ho},
gv(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.I4){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bd(x)===C.bd(v)}else x=!1
return x},
gu(d){return C.bd(this.a)},
iN(d,e){return this.a[e].J(0)},
J(d){return this.iN(0,0)},
rw(d){return this.a[0].rw(0)},
jn(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a6)(x),++v){u=x[v]
t=$.aPi()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cxK()
e.iy(s[0])
t[0]=u.b
e.iy(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.D(x)}}
A.Pn.prototype={
aGy(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ac()
t=$.id()
t.$flags&2&&C.I(t)
t[0]=u
u=$.FA()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Pn(new Float32Array(C.cy(this.a)))},
gfi(d){return B.Hp},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pn){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rv(){return J.ie(D.hp.gal(this.a))},
rw(d){return this.a[0]},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bo7(w[x])},
j(d){var x=this.a
return x.length===1?C.D(x[0]):C.D(x)}}
A.Pm.prototype={
aGt(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.T7()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Pm(new Float64Array(C.cy(this.a)))},
gfi(d){return B.Hq},
gv(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Pm){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
rw(d){return this.a[0]},
rv(){return J.ie(D.hq.gal(this.a))},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.bo8(w[x])},
j(d){var x=this.a
return x.length===1?C.D(x[0]):C.D(x)}}
A.Po.prototype={
ea(d){return new A.Po(new Uint8Array(C.cy(this.a)))},
gfi(d){return B.i3},
gv(d){return this.a.length},
rv(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Po){x=this.a
w=e.a
x=x.length===w.length&&C.bd(x)===C.bd(w)}else x=!1
return x},
gu(d){return C.bd(this.a)},
jn(d,e){e.ll(this.a)},
j(d){return"<data>"}}
A.mC.prototype={
M(){return"BmpCompression."+this.b}}
A.aRH.prototype={}
A.G3.prototype={
a7s(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vz||x===B.vA}else x=!0
if(x){x=q.as=d.ac()
w=A.csk(x)
q.CW=w
v=D.i.fV(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ac()
u=A.csk(w)
q.cy=u
t=D.i.fV(w,u)
q.db=x?255/t:0
w=q.ax=d.ac()
u=A.csk(w)
q.dx=u
s=D.i.fV(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vA){o=q.ay=d.ac()
x=A.csk(o)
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
if(q.f<=8)q.blB(d)},
gJ9(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbx(d){return Math.abs(this.c)},
blB(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ej(1,s.f)
s.ch=new A.uE(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.Ly(x,u,v,w,t)}},
bcG(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.ct()
for(v=7;v>=0;--v)e.$4(D.i.n9(w,v)&1,0,0,0)
return}else if(x===2){w=d.ct()
for(v=6;v>=0;v-=2)e.$4(D.i.n9(w,v)&2,0,0,0)}else if(x===4){w=d.ct()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.ct(),0,0,0)
return}}x=o.r
if(x===B.vz&&o.f===32){u=d.ac()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.J(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.J(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.J(t*x)
if(o.gJ9())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.J(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.Dc){q=d.ct()
r=d.ct()
s=d.ct()
p=d.ct()
return e.$4(s,r,q,o.gJ9()?255:p)}else if(t===24){q=d.ct()
r=d.ct()
return e.$4(d.ct(),r,q,255)}else if(t===16){u=d.au()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.J(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.J(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.J(t*x)
if(o.gJ9())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fV((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.J(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cp("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gbZ(d){return this.b}}
A.WC.prototype={
kg(d){var x,w=null
if(!A.cyC(A.dd(d,!1,w,0)))return w
x=A.dd(d,!1,w,0)
this.a=x
return this.b=A.d_m(x,w)},
jw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nA(f,f,f,f,0,B.bR,0,0)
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
t=s}if(x)r=B.aK
else if(v===1)r=B.eL
else{if(v===2)s=B.fd
else if(v===4)s=B.fe
else s=B.aK
r=s}q=x?f:e.ch
p=A.ik(f,f,r,0,B.bR,e.gbx(e),f,0,t,q,B.aK,w,!1)
for(o=p.gbx(0)-1,x=e.c,w=1/x<0,s=x<0,x=x===0;o>=0;--o){n={}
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
h=j?f:l.dX(0,m,f)
if(h==null)h=new A.fd()
for(;n.a<i;)e.bcG(k,new A.aRG(n,g,i,e,h))}return p},
lu(d,e,f){if(this.kg(e)==null)return null
return this.jw(0)},
h4(d,e){return this.lu(0,e,null)}}
A.aVR.prototype={}
A.aVp.prototype={}
A.aVt.prototype={}
A.ajq.prototype={}
A.am0.prototype={
JJ(){return this.w},
qn(d,e,f,g,h){throw C.t(A.cp("B44 compression not yet supported."))},
F3(d,e,f){return this.qn(d,e,f,null,null)},
j(d){return C.D(this.r)+" "+this.x}}
A.OS.prototype={
M(){return"ExrChannelType."+this.b}}
A.Ha.prototype={
M(){return"ExrChannelName."+this.b}}
A.ajr.prototype={
gbcu(){var x=this.c
x===$&&C.a()
return x},
aGl(d){var x=this,w=d.Kg()
x.a=w
if(w.length===0)return
x.c=B.b83[d.ac()]
d.ct()
d.d+=3
x.f=d.ac()
x.r=d.ac()
w=x.a
if(w==="R"){x.w=!0
x.b=B.aj8}else if(w==="G"){x.w=!0
x.b=B.aj9}else if(w==="B"){x.w=!0
x.b=B.aja}else if(w==="A"){x.w=!0
x.b=B.ajb}else{x.w=!1
x.b=B.ajc}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cp("EXR Invalid pixel type: "+x.gbcu().j(0)))}}}
A.u9.prototype={
M(){return"ExrCompressorType."+this.b}}
A.aZ4.prototype={
qn(d,e,f,g,h){throw C.t(A.cp("Unsupported compression type"))},
F3(d,e,f){return this.qn(d,e,f,null,null)}}
A.b4g.prototype={}
A.ajs.prototype={}
A.ajt.prototype={
a7u(d){var x,w,v,u,t=this,s=A.dd(d,!1,null,0)
if(s.ac()!==20000630)throw C.t(A.cp("File is not an OpenEXR image file."))
x=t.d=s.ct()
if(x!==2)throw C.t(A.cp("Cannot read version "+x+" image files."))
x=t.e=s.qm()
if((x&4294967289)>>>0!==0)throw C.t(A.cp("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cK8(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cK8(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cp("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a6)(x),++u)x[u].blA(s)
t.b1e(s)},
b1e(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a6)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b1o(u,d)
else t.b1m(u,d)}},
b1o(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
b3===$&&C.a()
x=(b3&16)!==0
b3=b4.b
b3.toString
w=b4.CW
v=b4.ay
u=A.cG(b5,b2,0)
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
if(x)if(u.ac()!==s)throw C.t(A.cp("Invalid Image Data"))
k=u.ac()
j=u.ac()
u.ac()
u.ac()
i=u.iD(u.ac())
u.d=u.d+(i.c-i.d)
h=b4.dy
h.toString
g=j*h
f=b4.dx
f.toString
h=w.qn(i,k*f,g,f,h)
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
switch(h.a){case 1:h=e.au()
a8=$.ii
a9=(a8!=null?a8:A.j9())[h]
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
if(b1!=null)b1.eW(a6,g,a9,0,0)}}}++a3;++g}}++o;++q}++r}},
b1m(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cG(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ac()!==3.141592653589793)throw C.t(A.cp("Invalid Image Data"))
n=t.ac()
m=$.id()
m.$flags&2&&C.I(m)
m[0]=n
n=$.m4()
m[0]=t.ac()
l=t.iD(n[0])
t.d=t.d+(l.c-l.d)
if(q){n=w.F3(l,0,p)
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
switch(n.a){case 1:n=k.au()
m=$.ii
a1=(m!=null?m:A.j9())[n]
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
if(a3!=null)a3.eW(a0,p,a1,0,0)}}}++h;++p}}},
gbZ(d){return this.a},
gbx(d){return this.b}}
A.YB.prototype={
aGm(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hh;!0;){t=a6.Kg()
if(t.length===0)break
a6.Kg()
s=a6.ac()
r=a6.iD(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.ajq(s))
switch(t){case"channels":for(;!0;){q=new A.ajr()
q.aGl(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xk)u=B.hh
else u=p===B.xl?B.hX:B.hY}else{o=q.c
o===$&&C.a()
if(o===B.xk){o=a1.w
n=a1.x
a3.m(0,p,new A.Pt(new Uint16Array(o*n),o,n,1))}else if(o===B.xl){o=a1.w
n=a1.x
a3.m(0,p,new A.Pu(new Float32Array(o*n),o,n,1))}else if(o===B.FT){o=a1.w
n=a1.x
a3.m(0,p,new A.Py(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ac()
n=$.id()
n.$flags&2&&C.I(n)
n[0]=o
o=$.FA()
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
case"compression":a1.ax=B.bbp[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ac()
o=$.id()
o.$flags&2&&C.I(o)
o[0]=p
p=$.m4()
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
o=$.id()
o.$flags&2&&C.I(o)
o[0]=p
$.m4()
o[0]=r.ac()
o[0]=r.ac()
o[0]=r.ac()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ac()
o=$.id()
o.$flags&2&&C.I(o)
o[0]=p
$.FA()
break
case"screenWindowCenter":p=r.ac()
o=$.id()
o.$flags&2&&C.I(o)
o[0]=p
$.FA()
o[0]=r.ac()
break
case"screenWindowWidth":p=r.ac()
o=$.id()
o.$flags&2&&C.I(o)
o[0]=p
$.FA()
break
case"tiles":a1.dx=r.ac()
a1.dy=r.ac()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.Kg()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cp("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.ik(a2,a2,u,0,B.bR,a1.x,a2,0,a1.d,a2,B.aK,x,!1)
for(x=new C.dl(a3,a3.r,a3.e,a3.$ti.i("dl<1>"));x.A();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.ayE(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aJH(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aJI(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a8G(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a8G(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aJE()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cIC(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.zu(v*w,new A.aZ6(x,a1),!0,y.bk)}else{x=a1.x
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
if(D.i.ai(f+l,m)===0)w[f]=w[f]+g}}for(e=0,f=0;f<x;++f)e=Math.max(e,w[f])
x=A.cIC(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.JJ()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ai(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fT(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aJH(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.MY(w):u.Mk(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.MY(v):u.Mk(v))+1
break
default:throw C.t(A.cp("Unknown LevelMode format."))}return x},
aJI(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.MY(w):u.Mk(w))+1
break
case 2:v=g-f+1
x=(u.fx===0?u.MY(v):u.Mk(v))+1
break
default:throw C.t(A.cp("Unknown LevelMode format."))}return x},
MY(d){var x
for(x=0;d>1;){++x
d=D.i.Y(d,1)}return x},
Mk(d){var x,w
for(x=0,w=0;d>1;){if((d&1)!==0)w=1;++x
d=D.i.Y(d,1)}return x+w},
aJE(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a8G(d,e,f,g,h){var x,w,v,u,t,s,r=J.kf(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ej(1,v)
t=D.i.fT(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fT(s+g-1,g)}return r}}
A.am1.prototype={
blA(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a3M()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a3M()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b4h.prototype={
aGD(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kf(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aGn()
u.y=s
w=u.w
w.toString
v=D.i.b6(w*u.x,2)
u.z=new Uint16Array(v)},
JJ(){return this.x},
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
if(j>=8192)throw C.t(A.cp("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iL(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b2o(i,d)
A.d2F(a4,a4.ac(),a3.z,r)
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
A.d2J(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aIa(d,v,r)
v=a3.r
if(v==null){v=a3.w
v.toString
v=a3.r=A.r4(!1,v*a3.x+73728)}v.a=0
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
v.ke(u[l])}}v=a3.r
return J.dX(D.T.gal(v.c),0,v.a)},
F3(d,e,f){return this.qn(d,e,f,null,null)},
aIa(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b2o(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aGn.prototype={}
A.b4i.prototype={
JJ(){return this.x},
qn(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iO.zN(a0.hc()),d=f.y
if(d==null){d=f.w
d.toString
d=f.y=A.r4(!1,f.x*d)}d.a=0
x=C.b([0,0,0,0],y.t)
w=new Uint32Array(1)
v=J.dX(D.ct.gal(w),0,null)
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
return J.dX(D.T.gal(d.c),0,d.a)},
F3(d,e,f){return this.qn(d,e,f,null,null)}}
A.b4j.prototype={
JJ(){return 1},
qn(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.r4(!1,(h-d.d)*2)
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
u=$.pi()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qu()[0]
if(t<0){s=-t
for(;r=s-1,s>0;s=r)g.bb(J.K(d.a,d.d++))}else for(s=t;r=s-1,s>=0;s=r)g.bb(J.K(d.a,d.d++))}q=J.dX(D.T.gal(g.c),0,g.a)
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
F3(d,e,f){return this.qn(d,e,f,null,null)},
j(d){return C.D(this.w)}}
A.am2.prototype={
JJ(){return this.x},
qn(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iO.zN(d.hc())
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
F3(d,e,f){return this.qn(d,e,f,null,null)},
j(d){return C.D(this.w)}}
A.aZ5.prototype={
kg(d){var x=new A.ajt(C.b([],y.m))
x.a7u(d)
return this.a=x},
jw(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lu(d,e,f){this.a=A.d2H(e)
return this.jw(0)}}
A.Zm.prototype={
beZ(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.mp(t)
r=w.mn(t)
q=w.mm(t)
p=w.nC(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a5m(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uE(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.mp(u)
s=x.mn(u)
r=x.mm(u)
v.Ly(u,t,s,r,u===q.c?0:255)}return v}}
A.Zn.prototype={
aGp(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.ct()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cJl(D.i.ej(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.oo(w,u,t,s)}}r.x=d.d-d.b}}
A.am3.prototype={}
A.akD.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b1u.prototype={
kg(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dd(d,!1,null,0)
n.a=new A.akD(C.b([],y.b))
if(!n.abC())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.aho()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.Zm(t,s,r,new A.uE(new Uint8Array(C.cy(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iM(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.Oy()}else if(J.u(v,249)){u=n.f
u.toString
n.b1a(u)}else n.Oy()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b1a(d){var x,w,v,u=this
d.ct()
x=d.ct()
u.e=d.au()
u.d=d.ct()
d.ct()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.LQ(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.aho()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d3A(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jw(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aLZ(v)},
lu(a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null
if(a5.kg(a8)==null)return a6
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
k=A.ik(a6,a6,B.aK,0,B.bR,r,a6,0,1,l.a5m(),B.aK,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.gaf(t)?t[0]:0
r=l.d
j=r.mp(t)
i=r.mn(t)
h=r.mm(t)
g=t===l.c?0:255
t=new Uint8Array(4)
t[0]=j
t[1]=i
t[2]=h
t[3]=g
r=k.a
if(r!=null)r.mJ(0,new A.yE(t))}else if(t!==3){t=a9.a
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.beZ(t.mp(e),t.mn(e),t.mm(e),t.nC(e)))
t=k.a
d=t==null?a6:J.ie(t.gal(t))
if(d==null){t=k.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
d=J.ie(t)}t=w.a
a0=t==null?a6:J.ie(t.gal(t))
if(a0==null){t=w.a
t=t==null?a6:t.gal(t)
if(t==null)t=D.T.gal(new Uint8Array(0))
a0=J.ie(t)}for(a1=d.length,t=d.$flags|0,a2=0;a2<a1;++a2){a3=f.h(0,a0[a2])
if(a3!==-1){a3.toString
t&2&&C.I(d)
d[a2]=a3}}}}k.y=s.y
for(t=s.a,t=t.ga9(t);t.A();){a4=t.gU(t)
if(a4.gaL(a4)!==0){r=a4.gig(a4)
q=a9.a
q===$&&C.a()
p=a4.giz(a4)
o=a9.b
o===$&&C.a()
k.ud(r+q,p+o,a4)}}v.mD(k)
w=k}return v},
aho(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.am3()
x.aGp(w);++this.f.d
this.Oy()
return x},
aLZ(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.w==null){n.w=new Uint8Array(256)
n.x=new Uint8Array(4095)
n.y=new Uint8Array(4096)
n.z=new Uint32Array(4096)}x=n.Q=n.f.ct()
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
D.ct.iv(x,0,4096,4098)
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
s=A.ik(m,m,B.aK,0,B.bR,w,m,0,1,t.a5m(),B.aK,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.ao3[q];o<w;o+=B.b2O[q],++p){if(!n.abD(r))return s
n.aj0(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.abD(r))return s
n.aj0(s,o,t,r)}return s},
aj0(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eW(x,e,w,0,0)}},
abC(){var x,w,v,u,t,s=this,r=s.f.iM(6)
if(r!=="GIF87a"&&r!=="GIF89a")return!1
x=s.a
x.toString
x.a=s.f.au()
x=s.a
x.toString
x.b=s.f.au()
w=s.f.ct()
x=s.a
x.toString
x.c=new A.yE(new Uint8Array(C.cy(C.b([s.f.ct()],y.t))));++s.f.d
if((w&128)!==0){x=s.a
x.toString
x.e=A.cJl(D.i.ej(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.oo(v,u,t,w)}}s.a.toString
return!0},
abD(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aMc(d))return!1
if(x.as===0)x.Oy()
return!0},
Oy(){var x,w,v,u=this.f
if(u.d>=u.c)return!0
x=u.ct()
while(!0){if(x!==0){u=this.f
u=u.d<u.c}else u=!1
if(!u)break
u=this.f
w=u.d+=x
if(w>=u.c)return!0
v=u.a
u.d=w+1
x=J.K(v,w)}return!0},
aMc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aMb()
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
t=l.Xf(v,s,t)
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
v=l.Xf(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Xf(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aMb(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aIw()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eB(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b6w[w]
t.at=D.i.fV(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Xf(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aIw(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
if(t===0){t=v.f.ct()
s&2&&C.I(u)
u[0]=t
u=v.w
t=u[0]
if(t===0)return null
D.T.hs(u,1,1+t,v.f.iL(t).hc())
u=v.w
x=u[1]
u.$flags&2&&C.I(u)
u[1]=2
u[0]=u[0]-1}else{w=u[1]
s&2&&C.I(u)
u[1]=w+1
x=u[w]
u[0]=t-1}return x}}
A.Pi.prototype={
M(){return"IcoType."+this.b}}
A.b3c.prototype={
gbZ(){return 0},
gbx(){return 0}}
A.alB.prototype={}
A.b3b.prototype={
gbx(d){return D.i.b6(A.G3.prototype.gbx.call(this,0),2)},
gJ9(){return!(this.d===40&&this.f===32)&&A.G3.prototype.gJ9.call(this)}}
A.alA.prototype={
kg(d){var x=A.dd(d,!1,null,0)
this.a=x
return this.b=A.cJF(x)},
lu(d,e,f){var x,w,v,u=this
if(u.kg(e)==null)return null
x=u.b.e.length
if(x===1)return u.jw(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jw(v)
if(f==null)continue
if(w==null){f.w=B.bR
w=f}else w.mD(f)}return w},
jw(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aPt(x,a7,a7+v)
t=new A.a1p(A.cAb())
y.D.a(u)
if(t.Eb(u))return t.h4(0,u)
s=A.r4(!1,14)
s.ke(19778)
s.iy(v)
s.iy(0)
s.iy(0)
a7=A.dd(u,!1,a6,0)
x=A.cGT(A.dd(J.dX(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ac()
q=a7.ac()
p=$.id()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m4()
o=q[0]
p[0]=a7.ac()
q=q[0]
n=a7.au()
m=a7.au()
l=B.Sp[a7.ac()]
a7.ac()
p[0]=a7.ac()
p[0]=a7.ac()
p=a7.ac()
a7.ac()
k=new A.b3b(x,o,q,r,n,m,l,p,v)
k.a7s(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ej(1,m):40+4*p
x.b=j
s.a-=4
s.iy(j)
i=A.dd(u,!1,a6,0)
h=new A.aVR(!0)
h.a=i
h.b=k
g=h.jw(0)
if(m>=32)return g
f=32-D.i.ai(o,32)
e=D.i.b6(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b6(A.G3.prototype.gbx.call(k,0),2);++d){if(!(x?q:a7))a0=d
else{v=g.a
v=v==null?a6:v.b
a0=(v==null?0:v)-1-d}a1=i.iD(e)
i.d=i.d+(a1.c-a1.d)
v=g.a
a2=v==null?a6:v.dX(0,a0,a6)
if(a2==null)a2=new A.fd()
for(a3=0;a3<o;){a4=J.K(a1.a,a1.d++)
a5=7
while(!0){if(!(a5>-1&&a3<o))break
if((a4&D.i.eB(1,a5))>>>0!==0)a2.saL(0,0)
a2.A();++a3;--a5}}}return g}}
A.ag_.prototype={}
A.HO.prototype={}
A.HP.prototype={}
A.ZF.prototype={}
A.b4F.prototype={}
A.D2.prototype={}
A.b4H.prototype={
asx(d){var x,w,v,u,t,s=this,r=A.dd(d,!0,null,0)
s.a=r
x=r.LQ(2,0)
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
blx(d){var x,w,v,u,t,s,r,q=this
q.a=A.dd(d,!0,null,0)
if(q.uy()!==216)return null
x=new A.b4L()
w=q.uy()
v=!1
u=!1
while(!0){if(w!==217){t=q.a
t=t.d<t.c}else t=!1
if(!t)break
switch(w){case 192:case 193:case 194:s=q.a.au()
if(s<2)C.aH(A.cp("Invalid Block"))
t=q.a
d=t.iD(s-2)
t.d=t.d+(d.c-d.d)
q.afC(w,d)
v=!0
break
case 218:q.ahn()
u=!0
break
default:q.ahn()
break}w=q.uy()}t=q.d
if(t!=null){r=t.e
r.toString
x.a=r
t=t.d
t.toString
x.b=t}t=q.d=null
D.h.aw(q.x)
return v&&u?x:t},
n_(d,e){var x,w,v,u,t,s,r,q,p=this
p.a=A.dd(e,!0,null,0)
p.b13()
if(p.x.length!==1)throw C.t(A.cp("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aIC(u,t)
v=v===1&&s===2?1:0
x.push(new A.ag_(u,v,r===1&&q===2?1:0))}},
b13(){var x,w,v,u,t,s=this
if(s.uy()!==216)throw C.t(A.cp("Start Of Image marker not found."))
x=s.uy()
while(!0){if(x!==217){w=s.a
w===$&&C.a()
w=w.d<w.c}else w=!1
if(!w)break
w=s.a
w===$&&C.a()
v=w.au()
if(v<2)C.aH(A.cp("Invalid Block"))
w=s.a
u=w.iD(v-2)
w.d=w.d+(u.c-u.d)
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b14(x,u)
break
case 219:s.b18(u)
break
case 192:case 193:case 194:s.afC(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cp("Unhandled frame type "+D.i.iO(x,16)))
case 196:s.b17(u)
break
case 221:s.e=u.au()
break
case 218:s.b1l(u)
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
break}if(x!==0)throw C.t(A.cp("Unknown JPEG marker "+D.i.iO(x,16)))
break}x=s.uy()}},
ahn(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cp("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uy(){var x,w=this,v=w.a
v===$&&C.a()
if(v.d>=v.c)return 0
do{do{x=w.a.ct()
if(x!==255){v=w.a
v=v.d<v.c}else v=!1}while(v)
v=w.a
if(v.d>=v.c)return x
do{x=w.a.ct()
if(x===255){v=w.a
v=v.d<v.c}else v=!1}while(v)
if(x===0){v=w.a
v=v.d<v.c}else v=!1}while(v)
return x},
b19(d){if(d.ac()!==1165519206)return
if(d.au()!==0)return
this.r.n_(0,d)},
b14(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b4M()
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
s.LQ(14+3*w*v,14)}}else if(d===225)t.b19(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b4F()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.blE()}catch(u){C.bS(u)}},
b18(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cp("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.rY[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cp("Bad length for DQT block"))},
afC(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cp("Duplicate JPG frame data found."))
x=q.d=new A.amd(C.O(y.p,y.c),C.b([],y.t))
x.b=d===194
x.c=e.ct()
x=q.d
x.toString
x.d=e.au()
x=q.d
x.toString
x.e=e.au()
w=e.ct()
for(x=q.w,v=0;v<w;++v){u=J.K(e.a,e.d++)
t=J.K(e.a,e.d++)
s=D.i.Y(t,4)
r=J.K(e.a,e.d++)
q.d.z.push(u)
q.d.y.m(0,u,new A.D2(s&15,t&15,x,r))}q.d.jS()
q.x.push(q.d)},
b17(d){var x,w,v,u,t,s,r,q,p,o,n,m
for(x=d.c,w=this.z,v=this.y;u=d.d,u<x;){t=d.a
d.d=u+1
s=J.K(t,u)
r=new Uint8Array(16)
for(q=0,p=0;p<16;++p){r[p]=J.K(d.a,d.d++)
q+=r[p]}o=d.iD(q)
d.d=d.d+(o.c-o.d)
n=o.hc()
if((s&16)!==0){s-=16
m=v}else m=w
if(m.length<=s)D.h.sv(m,s+1)
m[s]=this.aIJ(r,n)}},
b1l(d){var x,w,v,u,t,s,r,q=this,p=d.ct()
if(p<1||p>4)throw C.t(A.cp("Invalid SOS block"))
x=C.zu(p,new A.b4J(q,d),!0,y.c)
w=d.ct()
v=d.ct()
u=d.ct()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.ame(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nl(0)},
aIJ(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.TV(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.h.sv(s,q+1)
s[w.b]=new A.ZF(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.TV(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.HP(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.TV(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.h.sv(r,o+1)
r[w.b]=new A.HP(s)
w=p}}return n[0].a},
aIC(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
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
A.dnl(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.TV.prototype={}
A.amd.prototype={
jS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(x=g.y,w=C.G(x).i("dl<1>"),v=new C.dl(x,x.r,x.e,w);v.A();){u=x.h(0,v.d)
g.f=Math.max(g.f,u.a)
g.r=Math.max(g.r,u.b)}v=g.e
v.toString
g.w=D.k.hm(v/8/g.f)
v=g.d
v.toString
g.x=D.k.hm(v/8/g.r)
for(w=new C.dl(x,x.r,x.e,w),v=y.k,t=y.q;w.A();){s=x.h(0,w.d)
s.toString
r=g.e
r.toString
q=s.a
p=D.k.hm(D.k.hm(r/8)*q/g.f)
r=g.d
r.toString
o=s.b
n=D.k.hm(D.k.hm(r/8)*o/g.r)
m=g.w*q
l=g.x*o
k=J.kf(l,t)
for(j=0;j<l;++j){i=J.kf(m,v)
for(h=0;h<m;++h)i[h]=new Int32Array(64)
k[j]=i}s.e=p
s.f=n
s.r=k}}}
A.b4L.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b4M.prototype={}
A.ame.prototype={
nl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaLT():h.gaLV()
else x=h.at===0?h.gaLK():h.gaLM()
else x=h.gaLQ()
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aM_(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zb(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n9(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.ct()
w.ay=x
if(x===255)if(v.ct()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
GN(d){var x,w=new A.HP(d)
for(;x=this.zb(),x!=null;){if(w instanceof A.HP)w=w.a[x]
if(w instanceof A.ZF)return w.a}return null},
YZ(d){var x,w
for(x=0;d>0;){w=this.zb()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
He(d){var x
if(d==null)return 0
if(d===1)return this.zb()===1?1:-1
x=this.YZ(d)
if(x==null)return 0
if(x>=D.i.eB(1,d-1))return x
return x+D.i.ej(-1,d)+1},
aLR(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.GN(q)
w=x===0?0:r.He(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.GN(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.He(t)
e[B.rY[v]]=t;++v}},
aLU(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.GN(v)
w=x===0?0:D.i.ej(this.He(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aLW(d,e){var x=e[0],w=this.zb()
w.toString
w=D.i.ej(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aLL(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.GN(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.YZ(s)
o.toString
p.CW=o+D.i.ej(1,s)-1
break}x+=16
continue}x+=s
r=B.rY[x]
u=p.He(t)
q=D.i.ej(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aLN(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.rY[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.GN(t)
if(s==null)throw C.t(A.cp("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.YZ(v)
t.toString
p.CW=t+D.i.ej(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cp("invalid ACn encoding"))
p.cy=p.He(r)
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
aM_(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fT(f,v)*d.b+g
w=D.i.ai(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.PY.prototype={
kg(d){A.dd(d,!0,null,0)
return A.b4I().blx(d)},
lu(d,e,f){var x=A.b4I()
x.n_(0,e)
if(x.x.length!==1)throw C.t(A.cp("only single frame JPEGs supported"))
return A.dl6(x)},
h4(d,e){return this.lu(0,e,null)}}
A.QW.prototype={
M(){return"PngDisposeMode."+this.b}}
A.a1o.prototype={
M(){return"PngBlendMode."+this.b}}
A.a1q.prototype={}
A.am4.prototype={}
A.Dy.prototype={
M(){return"PngFilterType."+this.b}}
A.be_.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b4k.prototype={}
A.a1p.prototype={
Eb(d){var x,w=A.dd(d,!0,null,0).iL(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.SF[x])return!1
return!0},
kg(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dd(b4,!0,b2,0)
b1.d=b3
x=b3.iL(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.SF[w])return b2
for(b3=b1.a,v=b3.cx,u=y.t,t=b3.cy,s=y.L,r=b3.ax;!0;){q=b1.d
p=q.d-q.b
o=q.ac()
n=b1.d.iM(4)
switch(n){case"tEXt":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
l=m.hc()
k=l.length
for(w=0;w<k;++w)if(l[w]===0){q=w+1
r.m(0,D.ep.h4(0,new Uint8Array(l.subarray(0,C.vw(0,w,k)))),D.ep.h4(0,new Uint8Array(l.subarray(q,C.vw(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
j=A.cG(m,b2,0)
j.ac()
j.ac()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
i=A.cG(m,b2,0)
h=i.hc()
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
break}if(b1.d.ac()!==A.yj(h,A.yj(new C.bW(n),0)))throw C.t(A.cp("Invalid "+n+" checksum"))
break
case"PLTE":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
b3.w=m.hc()
if(b1.d.ac()!==A.yj(s.a(b3.w),A.yj(new C.bW(n),0)))throw C.t(A.cp("Invalid "+n+" checksum"))
break
case"tRNS":q=b1.d
m=q.iD(o)
q.d=q.d+(m.c-m.d)
b3.x=m.hc()
g=b1.d.ac()
q=b3.x
q.toString
if(g!==A.yj(q,A.yj(new C.bW(n),0)))throw C.t(A.cp("Invalid "+n+" checksum"))
break
case"IEND":b1.d.d+=4
break
case"gAMA":if(o!==4)throw C.t(A.cp("Invalid gAMA chunk"))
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
q=B.aFF[a3]
a5=B.baz[a4]
v.push(new A.am4(C.b([],u),f,e,d,a0,a1,a2,q,a5))
b1.d.d+=4
break
case"fdAT":b1.d.ac()
D.h.gaJ(v).y.push(p)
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
b3.z=new A.afU(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.Kg()
q=b1.d
J.K(q.a,q.d++)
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
jw(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=null,b2=a9.a,b3=b2.a,b4=b2.b,b5=b2.cx,b6=b5.length
if(b6===0||b7===0){w=C.b([],y.a)
b5=b2.cy
v=b5.length
for(u=0,t=0;t<v;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ac()
r=a9.d.iM(4)
b6=a9.d
q=b6.iD(s)
b6.d=b6.d+(q.c-q.d)
p=q.hc()
u+=p.length
w.push(p)
if(a9.d.ac()!==A.yj(p,A.yj(new C.bW(r),0)))throw C.t(A.cp("Invalid "+r+" checksum"))}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a6)(w),++n){p=w[n]
J.cGq(b1,o,p)
o+=p.length}}else{if(b7>=b6)throw C.t(A.cp("Invalid Frame Number: "+b7))
m=b5[b7]
b3=m.b
b4=m.c
w=C.b([],y.a)
for(b5=m.y,u=0,t=0;t<b5.length;++t){b6=a9.d
b6===$&&C.a()
b6.d=b5[t]
s=b6.ac()
b6=a9.d
b6.iM(4)
b6.d+=4
b6=a9.d
q=b6.iD(s-4)
b6.d=b6.d+(q.c-q.d)
p=q.hc()
u+=p.length
w.push(p)}b1=new Uint8Array(u)
for(b5=w.length,o=0,n=0;n<w.length;w.length===b5||(0,C.a6)(w),++n){p=w[n]
J.cGq(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iO.zN(b1)}catch(k){return b0}j=A.dd(x,!0,b0,0)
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
i.Ly(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eB(1,b5)
b6=new Uint8Array(h*4)
i=new A.uE(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.Ly(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eL
else if(b5===2)a5=B.fd
else{if(b5===4)b6=B.fe
else b6=b5===16?B.cU:B.aK
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.ik(b0,b0,a5,0,B.bR,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aK,b3,!1)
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
a9.z9(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b0c(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.ZH(b2.Q,B.xF,b5)
b2=b2.ax
if(b2.a!==0)a6.b8u(b2)
return a6},
lu(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.kg(e)==null)return f
x=g.a
w=x.cx
v=w.length
if(v===0){x=g.jw(0)
x.toString
return x}for(v=y.g,u=f,t=u,s=0;s<x.ch;++s){a0=w[s]
r=g.jw(s)
if(r==null)continue
if(t==null||u==null){t=r.a0u(r.goe())
q=a0.f
t.y=D.k.J((q===0||a0.r===0?0:q/a0.r)*1000)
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a4f}else o=!1
if(o){q=a0.f
r.y=D.k.J((q===0||a0.r===0?0:q/a0.r)*1000)
t.mD(r)
u=r
continue}i=t.x
u=A.CH((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a4h){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.Gq(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dkJ(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a4i&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cDF(u,i[s-2],B.vy,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.J((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a4g?B.vy:B.vx
u=A.cDF(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mD(u)}return t},
h4(d,e){return this.lu(0,e,null)},
z9(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.RV[J.K(a0.a,a0.d++)]
m=a0.iD(u)
a0.d=a0.d+(m.c-m.d)
d=m.hc()
t[o]=d
o=1-o
f.air(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mM(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.afD(k,s)
l=a1.a
l=l==null?null:l.dX(j,q,null)
f.Zr(l==null?new A.fd():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.Zr(a1.jV(j+g,l),s)}}},
b0c(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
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
o.A()
for(n=0,m=0;n<u;++n,m=j){l=B.RV[J.K(d.a,d.d++)]
k=d.iD(t)
d.d=d.d+(k.c-k.d)
f=k.hc()
q[m]=f
j=1-m
g.air(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mM(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.afD(i,p)
g.Zr(o.gU(o),p)
o.A()}}},
air(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
default:throw C.t(A.cp("Invalid filter value: "+d.j(0)))}},
qM(d,e){var x,w,v,u,t,s=this
if(e===0)return 0
if(e===8)return d.ct()
if(e===16)return d.au()
for(x=d.c;w=s.c,w<e;){w=d.d
if(w>=x)throw C.t(A.cp("Invalid PNG data."))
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
w=D.i.fV(s.b,x)
s.c=x
return w&t},
afD(d,e){var x=this,w=x.a,v=w.d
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
return}throw C.t(A.cp("Invalid color type: "+v+"."))},
Zr(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
switch(p){case 0:p=q.x
if(p!=null&&q.c>8){q=p[0]
p=p[1]
x=e[0]
d.hN(x,x,x,x!==((q&255)<<24|p&255)>>>0?d.gci():0)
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
if(w!==((p&255)<<8|u&255)||x!==((t&255)<<8|s&255)||v!==((r&255)<<8|q&255)){d.hN(w,x,v,d.gci())
return}}d.jY(w,x,v)
return
case 3:d.se2(0,e[0])
return
case 4:d.jY(e[0],e[1],0)
return
case 6:d.hN(e[0],e[1],e[2],e[3])
return}throw C.t(A.cp("Invalid color type: "+p+"."))}}
A.Dz.prototype={
M(){return"PnmFormat."+this.b}}
A.JV.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.be0.prototype={
Eb(d){var x
this.b=A.dd(d,!1,null,0)
x=this.N8()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lu(d,e,f){if(this.kg(e)==null)return null
return this.jw(0)},
kg(d){var x,w,v=this
v.b=A.dd(d,!1,null,0)
x=v.N8()
if(x==="P1"){w=v.a=new A.JV(B.nz)
w.e=B.a4j}else if(x==="P2"){w=v.a=new A.JV(B.nz)
w.e=B.a4k}else if(x==="P5"){w=v.a=new A.JV(B.nz)
w.e=B.At}else if(x==="P3"){w=v.a=new A.JV(B.nz)
w.e=B.a4l}else if(x==="P6"){w=v.a=new A.JV(B.nz)
w.e=B.Au}else return v.b=null
w.a=v.H9()
w=v.a
w.toString
w.b=v.H9()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jw(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a4j){x=q.a
w=A.ik(r,r,B.eL,0,B.bR,q.b,r,0,1,r,B.aK,x,!1)
for(q=w.a,q=q.ga9(q);q.A();){v=q.gU(q)
if(s.N8()==="1")v.jY(1,1,1)
else v.jY(0,0,0)}return w}else if(x===B.a4k||x===B.At){u=s.H9()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.ik(r,r,s.anS(u),0,B.bR,q,r,0,1,r,B.aK,x,!1)
for(q=w.a,q=q.ga9(q);q.A();){v=q.gU(q)
t=s.O9(s.a.e,u)
v.jY(t,t,t)}return w}else if(x===B.a4l||x===B.Au){u=s.H9()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.ik(r,r,s.anS(u),0,B.bR,q,r,0,3,r,B.aK,x,!1)
for(q=w.a,q=q.ga9(q);q.A();)q.gU(q).jY(s.O9(s.a.e,u),s.O9(s.a.e,u),s.O9(s.a.e,u))
return w}return r},
anS(d){if(d>255)return B.cU
if(d>15)return B.aK
if(d>3)return B.fe
if(d>1)return B.fd
return B.eL},
O9(d,e){if(d===B.At||d===B.Au)return this.b.ct()
return this.H9()},
H9(){var x,w,v=this.N8()
if(J.bT(v)===0)return 0
try{x=C.fi(v,null,null)
return x}catch(w){return 0}},
N8(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.h.ha(x,0)
w=D.p.ec(t.blD())
if(w.length===0)return""
for(;D.p.c8(w,"#");)w=D.p.ec(this.b.arb(70))
t=y.U
v=C.a3(new C.b0(C.b(w.split(" "),y.T),new A.be1(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.c8(v[u],"#")){D.h.sv(v,u)
break}D.h.H(x,v)
if(x.length===0)return""
return D.h.ha(x,0)}}
A.arf.prototype={}
A.arg.prototype={}
A.xj.prototype={}
A.ari.prototype={}
A.arj.prototype={}
A.arm.prototype={}
A.arn.prototype={}
A.a1C.prototype={}
A.arl.prototype={}
A.beJ.prototype={
aGS(d){var x,w,v,u,t=this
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
A.R4.prototype={
ara(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b1k(d,e,f,g)
break
case 1:if(i==null)i=this.b1h(d,f)
g.toString
this.b1j(d,e,f,g,i,j)
break
default:throw C.t(A.cp("Unsupported compression: "+h))}},
blC(d,e,f,g){return this.ara(d,e,f,g,null,null,0)},
b1h(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b1k(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.iv(x,0,w,255)
return}this.c=d.iL(w).hc()},
b1j(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.iv(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iD(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aM4(s,x,v)
v+=e}},
aM4(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.pi()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qu()[0]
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
A.beL.prototype={
aGT(d){var x,w,v=this
v.as=A.dd(d,!0,null,0)
v.b0A()
if(v.c!==943870035)return
x=v.as.ac()
v.as.iL(x)
x=v.as.ac()
v.at=v.as.iL(x)
x=v.as.ac()
v.ax=v.as.iL(x)
w=v.as
v.ay=w.iL(w.c-w.d)},
nl(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b1f()
w.b1g()
w.b1i()
w.ay=w.ax=w.at=w.as=null
return!0},
amp(){if(!this.nl(0))return null
return this.bme()},
bme(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.ik(e,e,B.aK,0,B.bR,f.b,e,0,4,e,B.aK,d,!1)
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
l=D.k.J(m.gaA(m))
k=D.k.J(m.gaN())
j=D.k.J(m.gaO(m))
i=D.k.J(m.gaL(m))
p.toString
if(p>=0&&p<f.a&&d&&s<f.b){n=w.b
n.toString
h=f.y.a
g=h==null?e:h.dX(n+o,q,e)
if(g==null)g=new A.fd()
f.aIk(D.k.J(g.gaA(g)),D.k.J(g.gaN()),D.k.J(g.gaO(g)),D.k.J(g.gaL(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aIk(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.beM(d,h)
v=A.beM(e,i)
w=A.beM(f,j)
x=k
break
case 1818391150:u=A.beO(d,h)
v=A.beO(e,i)
w=A.beO(f,j)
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
case 1935897198:u=A.cB5(d,h)
v=A.cB5(e,i)
w=A.cB5(f,j)
x=k
break
case 1684633120:u=A.beN(d,h)
v=A.beN(e,i)
w=A.beN(f,j)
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
case 1870030194:u=A.cB3(d,h,g,k)
v=A.cB3(e,i,g,k)
w=A.cB3(f,j,g,k)
x=k
break
case 1934387572:u=A.cB6(d,h)
v=A.cB6(e,i)
w=A.cB6(f,j)
x=k
break
case 1749838196:u=A.cB1(d,h)
v=A.cB1(e,i)
w=A.cB1(f,j)
x=k
break
case 1984719220:u=A.cB7(d,h)
v=A.cB7(e,i)
w=A.cB7(f,j)
x=k
break
case 1816947060:u=A.cB2(d,h)
v=A.cB2(e,i)
w=A.cB2(f,j)
x=k
break
case 1884055924:u=A.cB4(d,h)
v=A.cB4(e,i)
w=A.cB4(f,j)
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
case 1936553316:u=A.cB0(d,h)
v=A.cB0(e,i)
w=A.cB0(f,j)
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
n.saA(0,D.k.J(d*t+u*s))
n.saN(D.k.J(e*t+v*s))
n.saO(0,D.k.J(f*t+w*s))
n.saL(0,D.k.J(g*t+x*s))},
b0A(){var x,w,v=this,u=v.as
u===$&&C.a()
v.c=u.ac()
u=v.as.au()
v.d=u
if(u!==1){v.c=0
return}x=v.as.iL(6)
for(w=0;w<6;++w)if(J.K(x.a,x.d+w)!==0){v.c=0
return}v.e=v.as.au()
v.b=v.as.ac()
v.a=v.as.ac()
v.f=v.as.au()
v.r=B.biU[v.as.au()]},
b1f(){var x,w,v,u,t,s=this,r=s.at
r.d=r.b
for(r=s.z;x=s.at,x.d<x.c;){w=x.ac()
v=s.at.au()
x=s.at
u=J.K(x.a,x.d++)
s.at.iM(u)
if((u&1)===0)++s.at.d
u=s.at.ac()
x=s.at
t=x.iD(u)
x.d=x.d+(t.c-t.d)
if((u&1)===1)++s.at.d
if(w===943868237)r.m(0,v,new A.arh())}},
b1g(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ac()
if((x&1)!==0)++x
w=o.ax.iL(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.au()
u=$.ph()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qt()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.ark(C.O(v,u),C.b([],n),C.b([],s))
q.aGU(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].blw(w,o)
x=o.ax.ac()
p=o.ax.iL(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.ct()}},
b1i(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.R4(s)
s.ara(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cMf(r.r,r.f,r.a,r.b,r.x)},
gbZ(d){return this.a},
gbx(d){return this.b}}
A.arh.prototype={}
A.ark.prototype={
aGU(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ac(),a0=$.id()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.m4()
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
a0=$.ph()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qt()[0]
a1.ac()
e.as.push(new A.R4(v))}u=a1.ac()
if(u!==943868237)throw C.t(A.cp("Invalid PSD layer signature: "+D.i.iO(u,16)))
e.r=a1.ac()
e.w=a1.ct()
a1.ct()
e.y=a1.ct()
if(a1.ct()!==0)throw C.t(A.cp("Invalid PSD layer data"))
t=a1.ac()
s=a1.iL(t)
if(t>0){t=s.ac()
if(t>0){r=s.iL(t)
d=r.d
r.ac()
r.ac()
r.ac()
r.ac()
r.ct()
r.ct()
if(r.c-d===20)r.d+=2
else{r.ct()
r.ct()
r.ac()
r.ac()
r.ac()
r.ac()}}t=s.ac()
if(t>0)new A.beJ().aGS(s.iL(t))
t=s.ct()
s.iM(t)
q=4-D.i.ai(t,4)-1
if(q>0)s.d+=q
for(d=s.c,a0=e.ay,p=e.cy,o=y.cK;s.d<d;){u=s.ac()
if(u!==943868237)throw C.t(A.cp("PSD invalid signature for layer additional data: "+D.i.iO(u,16)))
n=s.iM(4)
t=s.ac()
m=s.iD(t)
l=s.d+(m.c-m.d)
s.d=l
if((t&1)===1)s.d=l+1
a0.m(0,n,A.d7Z(n,m))
if(n==="lrFX"){k=A.cG(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iM(4)
h=k.iM(4)
g=k.ac()
if(h==="dsdw"){f=new A.arg()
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
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="isdw"){f=new A.arj()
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
k.iM(8)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
J.K(k.a,k.d++)
k.au()
k.au()
k.au()
k.au()
k.au()}else if(h==="oglw"){f=new A.arm()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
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
k.au()}}else if(h==="iglw"){f=new A.ari()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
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
k.au()}}else if(h==="bevl"){f=new A.arf()
p.push(f)
f.a=k.ac()
k.ac()
k.ac()
k.ac()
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
k.au()}}else if(h==="sofi"){f=new A.arn()
p.push(f)
f.a=k.ac()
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
blw(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.blC(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cMf(w,v,u,t,x)}}
A.R5.prototype={}
A.beK.prototype={
lu(d,e,f){var x,w,v,u=null,t=A.cB_(e)
this.a=t
x=1
if(x===1){t=t.amp()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.amp()
if(f==null)continue
if(w==null){f.w=B.ajK
w=f}else w.mD(f)}return w},
kg(d){return this.a=A.cB_(d)}}
A.a1E.prototype={}
A.uN.prototype={
aU(d,e){return new A.uN(this.a*e,this.b*e,this.c*e)},
ak(d,e){return new A.uN(this.a+e.a,this.b+e.b,this.c+e.c)},
aF(d,e){return new A.uN(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lQ.prototype={
aU(d,e){var x=this
return new A.lQ(x.a*e,x.b*e,x.c*e,x.d*e)},
ak(d,e){var x=this
return new A.lQ(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aF(d,e){var x=this
return new A.lQ(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a1D.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.R6.prototype={
gbx(d){return this.f},
gbZ(d){return this.r}}
A.aro.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.t5.prototype={
sIl(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
KU(){var x=this.e,w=this.d
if(x)return new A.uN(B.fL[w>>>9],B.fL[w>>>4&31],B.eS[w&15])
else return new A.uN(B.eS[w>>>7&15],B.eS[w>>>3&15],B.rU[w&7])},
KW(){var x=this.e,w=this.d
if(x)return new A.lQ(B.fL[w>>>9],B.fL[w>>>4&31],B.eS[w&15],255)
else return new A.lQ(B.eS[w>>>7&15],B.eS[w>>>3&15],B.rU[w&7],B.rU[w>>>11&7])},
KV(){var x=this.r,w=this.f
if(x)return new A.uN(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31])
else return new A.uN(B.eS[w>>>8&15],B.eS[w>>>4&15],B.eS[w&15])},
KX(){var x=this.r,w=this.f
if(x)return new A.lQ(B.fL[w>>>10],B.fL[w>>>5&31],B.fL[w&31],255)
else return new A.lQ(B.eS[w>>>8&15],B.eS[w>>>4&15],B.eS[w&15],B.rU[w>>>12&7])},
Gx(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
t7(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sIl(x.Gx())
x.d=w>>>1&16383
x.sIl(x.Gx())
x.e=(w>>>15&1)===1
x.sIl(x.Gx())
x.f=w>>>16&32767
x.sIl(x.Gx())
x.r=(w>>>31&1)===1
x.sIl(x.Gx())}}
A.beQ.prototype={
kg(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aLP(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aM3(d)
if(x!=null){w.a=d
return w.b=x}x=w.aM1(d)
if(x!=null){w.a=d
return w.b=x}return null},
aM3(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ac()!==52)return null
if(v.ac()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.R6(x)
v.ac()
w.b=v.ac()
x[0]=v.ct()
x[1]=v.ct()
x[2]=v.ct()
x[3]=v.ct()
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
aM1(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ac()!==52)return null
x=new A.a1D()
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
aLP(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dd(d,!1,r,0)
if(p.ac()!==0)return r
x=new A.aro()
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
if(u instanceof A.aro){u=u.a
x=v.b
x=x.gbx(x)
w=v.a
w.toString
return v.Wt(u,x,w)}else if(u instanceof A.a1D){u=v.a
u.toString
return v.aM0(u)}else if(u instanceof A.R6){u=v.a
u.toString
return v.aM2(u)}return null},
lu(d,e,f){if(this.kg(e)==null)return null
return this.jw(0)},
aM0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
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
switch(x.d&255){case 16:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,4,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saA(0,p&240)
r.saN((p&15)<<4)
r.saO(0,q&240)
r.saL(0,(q&15)<<4)}return s
case 17:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,4,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
o=w.au()
n=(o&1)!==0?255:0
r.saA(0,o>>>8&248)
r.saN(o>>>3&248)
r.saO(0,(o&62)<<2)
r.saL(0,n)}return s
case 18:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,4,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
r.saA(0,J.K(w.a,w.d++))
r.saN(J.K(w.a,w.d++))
r.saO(0,J.K(w.a,w.d++))
r.saL(0,J.K(w.a,w.d++))}return s
case 19:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,3,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
o=w.au()
r.saA(0,o>>>8&248)
r.saN(o>>>3&252)
r.saO(0,(o&31)<<3)}return s
case 20:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,3,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
o=w.au()
r.saA(0,(o&31)<<3)
r.saN(o>>>2&248)
r.saO(0,o>>>7&248)}return s
case 21:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,3,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
r.saA(0,J.K(w.a,w.d++))
r.saN(J.K(w.a,w.d++))
r.saO(0,J.K(w.a,w.d++))}return s
case 22:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,1,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();)x.gU(x).saA(0,J.K(w.a,w.d++))
return s
case 23:s=A.ik(k,k,B.aK,0,B.bR,t,k,0,4,k,B.aK,u,!1)
for(x=s.a,x=x.ga9(x);x.A();){r=x.gU(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saA(0,m)
r.saN(m)
r.saO(0,m)
r.saL(0,n)}return s
case 24:return k
case 25:return x.y===0?l.aa6(u,t,w.hc()):l.Wt(u,t,w.hc())}return k},
aM2(d){var x,w,v,u=this
if(!(u.b instanceof A.R6))return null
x=A.dd(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.aa6(v.r,v.f,x.hc())
case 3:return u.Wt(v.r,v.f,x.hc())}return null},
aa6(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.ik(b5,b5,B.aK,0,B.bR,c6,b5,0,3,b5,B.aK,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pj(D.T.gal(c7),0,null),c0=new A.t5(b9),c1=new A.t5(J.pj(D.T.gal(c7),0,null)),c2=new A.t5(J.pj(D.T.gal(c7),0,null)),c3=new A.t5(J.pj(D.T.gal(c7),0,null)),c4=new A.t5(J.pj(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.A_(v,x)<<1>>>0
c0.t7(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.A_(l,p)<<1>>>0
c1.t7(0)
c2.b=A.A_(k,p)<<1>>>0
c2.t7(0)
c3.b=A.A_(l,o)<<1>>>0
c3.t7(0)
c4.b=A.A_(k,o)<<1>>>0
c4.t7(0)
j=c1.KU()
i=B.dI[r][0]
h=c2.KU()
g=B.dI[r][1]
f=c3.KU()
e=B.dI[r][2]
d=c4.KU()
a0=B.dI[r][3]
a1=c1.KV()
a2=B.dI[r][0]
a3=c2.KV()
a4=B.dI[r][1]
a5=c3.KV()
a6=B.dI[r][2]
a7=c4.KV()
a8=B.dI[r][3]
a9=B.QP[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eW(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Wt(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.ik(a4,a4,B.aK,0,B.bR,b5,a4,0,4,a4,B.aK,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pj(D.T.gal(b6),0,null),a9=new A.t5(a8),b0=new A.t5(J.pj(D.T.gal(b6),0,null)),b1=new A.t5(J.pj(D.T.gal(b6),0,null)),b2=new A.t5(J.pj(D.T.gal(b6),0,null)),b3=new A.t5(J.pj(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.A_(v,x)<<1>>>0
a9.t7(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.A_(l,p)<<1>>>0
b0.t7(0)
b1.b=A.A_(k,p)<<1>>>0
b1.t7(0)
b2.b=A.A_(l,o)<<1>>>0
b2.t7(0)
b3.b=A.A_(k,o)<<1>>>0
b3.t7(0)
j=b0.KW()
i=B.dI[r][0]
h=b1.KW()
g=B.dI[r][1]
g=new A.lQ(j.a*i,j.b*i,j.c*i,j.d*i).ak(0,new A.lQ(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.KW()
i=B.dI[r][2]
i=g.ak(0,new A.lQ(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.KW()
g=B.dI[r][3]
f=i.ak(0,new A.lQ(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.KX()
h=B.dI[r][0]
i=b1.KX()
j=B.dI[r][1]
j=new A.lQ(g.a*h,g.b*h,g.c*h,g.d*h).ak(0,new A.lQ(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.KX()
h=B.dI[r][2]
h=j.ak(0,new A.lQ(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.KX()
j=B.dI[r][3]
e=h.ak(0,new A.lQ(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.QP[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.jX(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.avc.prototype={
n_(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.ct()
w.b=e.ct()
x=e.ct()
w.c=x<12?B.bbF[x]:B.uw
e.au()
w.e=e.au()
w.f=e.ct()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.ct()
w.Q=e.ct()},
apD(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iz||w===B.iA){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gbZ(d){return this.x},
gbx(d){return this.y}}
A.oW.prototype={
M(){return"TgaImageType."+this.b}}
A.bnU.prototype={
lu(d,e,f){if(this.kg(e)==null)return null
return this.jw(0)},
kg(d){var x,w,v,u,t=this
t.a=new A.avc(B.uw)
x=A.dd(d,!1,null,0)
t.b=x
w=x.iL(18)
t.a.n_(0,w)
x=t.a
if(!x.apD())return null
v=t.b
v.d+=x.a
u=x.c
if(u===B.iz||u===B.iA)x.as=v.iL(x.e*D.i.Y(x.f,3)).hc()
x=t.a
x.ax=t.b.d
return x},
jw(d){var x=this,w=x.a
if(w==null)return null
w=w.c
if(w===B.a6v)return x.aa5()
else if(w===B.a6u||w===B.iA)return x.aM6()
else if(w===B.iz)return x.aa5()
return null},
aa0(d,e){var x,w,v,u,t,s,r,q=this,p=A.dd(d,!1,null,0),o=q.a.f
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
aM6(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.ik(i,i,B.aK,0,B.bR,a0,i,0,a1,i,B.aK,d,h===B.iz||h===B.iA)
h=x.a
if((h==null?i:h.geK())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geK()
d.toString
j.aa0(h,d)}w=x.gbZ(0)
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
if(d!=null)d.lN(u,v,q)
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
aa5(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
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
r=A.ik(h,h,B.aK,0,B.bR,t,h,0,s,h,B.aK,u,x===B.iz||x===B.iA)
x=i.a
u=x.c
if(u===B.iz||u===B.iA){x=x.as
x.toString
u=r.a
u=u==null?h:u.geK()
u.toString
i.aa0(x,u)}if(w===8)for(q=r.gbx(0)-1;q>=0;--q){p=0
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
n=i.b.au()
m=(n&32768)!==0?0:255
g=r.a
if(g!=null)g.jX(p,q,n>>>7&248,n>>>2&248,(n&31)<<3,m);++p}}else for(q=r.gbx(0)-1;q>=0;--q){p=0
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
A.bo5.prototype={
iK(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.ct()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eB(w,v)+(t.b&B.mU[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.ct()}x=D.i.eB(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n9(v,u)&B.mU[d])
t.c=u}return w}}
A.avf.prototype={
j(d){var x=this,w=x.a,v=$.cxV().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
og(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iL(x*(w!==B.aA?B.jf[w.a]:0))
switch(w.a){case 1:return u.e=new A.zg(new Uint8Array(C.cy(v.iL(x).hc())))
case 2:return u.e=new A.I1(x===0?"":v.iM(x-1))
case 7:return u.e=new A.zg(new Uint8Array(C.cy(v.iL(x).hc())))
case 3:return u.e=A.cJQ(v,x)
case 4:return u.e=A.cJL(v,x)
case 5:return u.e=A.cJM(v,x)
case 11:return u.e=A.cJR(v,x)
case 12:return u.e=A.cJK(v,x)
case 6:return u.e=new A.CG(new Int8Array(C.cy(J.cy6(D.T.gal(v.hc()),0,x))))
case 8:return u.e=A.cJP(v,x)
case 9:return u.e=A.cJN(v,x)
case 10:return u.e=A.cJO(v,x)
case 0:return null}}}
A.bo7.prototype={
bcC(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b6(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Wr(d,w,f)
w+=x}},
Wr(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wA(10)
u=B.Rf[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.ry[(v<<2&12|p.nN(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kF(4-(s&7))}else if(t===0)throw C.t(A.cp("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cp("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kF(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.Me[p.nN(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.OF[p.wA(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kF(5)
u=B.ry[p.nN(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oH(d,e,f,r)
f+=r
p.kF(4-(s&7))}else if(t===15)throw C.t(A.cp("TIFFFaxDecoder2"))
else{p.oH(d,e,f,r)
f+=r
p.kF(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.M6[p.nN(2)]
r=u>>>5&2047
p.oH(d,e,f,r)
f+=r
p.kF(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oH(d,e,f,r)
f+=r
p.kF(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bcD(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b6(x+7,8)
v=C.c8(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.afA()!==1)throw C.t(A.cp("TIFFFaxDecoder3"))
e.Wr(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.afA()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.abI(q,p,v)
n=v[0]
m=v[1]
l=B.R0[e.nN(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oH(d,u,r,m-r)}e.kF(7-j)
r=m
q=r}else if(k===1){e.kF(7-j)
i=o+1
h=i+1
if(p){r+=e.MD()
e.f[o]=r
g=e.MC()
e.oH(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.MC()
e.oH(d,u,r,g)
r+=g
e.f[o]=r
r+=e.MD()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oH(d,u,r,f-r)
e.kF(7-j)}else throw C.t(A.cp("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Wr(d,u,a1)
u+=w}},
bcI(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.r=a4
a2.z=4
a2.x=a2.w=0
x=a2.a
w=D.i.b6(x+7,8)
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
a2.abI(p,o,v)
m=v[0]
l=v[1]
k=B.R0[a2.nN(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oH(a3,t,q,l-q)}a2.kF(7-i)
q=l
p=q}else if(j===1){a2.kF(7-i)
h=n+1
g=h+1
if(o){q+=a2.MD()
r[n]=q
f=a2.MC()
a2.oH(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.MC()
a2.oH(a3,t,q,f)
q+=f
r[n]=q
q+=a2.MD()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oH(a3,t,q,e-q)
a2.kF(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nN(3)!==7)throw C.t(A.cp("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nN(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nN(1)===0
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
a2.oH(a3,t,q,1);++q
n=h}}}else throw C.t(A.cp("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
MD(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wA(10)
u=B.Rf[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.ry[(v<<2&12|r.nN(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kF(4-(s&7))}else if(t===0)throw C.t(A.cp("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cp("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kF(10-t)
if((u&1)===0)w=!1}}return x},
MC(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.Me[r.nN(4)]
u=v>>>5&2047
if(u===100){v=B.OF[r.wA(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kF(5)
v=B.ry[r.nN(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kF(4-(s&7))}else if(t===15)throw C.t(A.cp("TIFFFaxDecoder2"))
else{x+=s&2047
r.kF(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.M6[r.nN(2)]
x+=v>>>5&2047
r.kF(2-(v>>>1&15))}else{x+=u
r.kF(4-(v>>>1&15))}w=!0}}return x},
afA(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wA(12)!==1)throw C.t(A.cp("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wA(x)!==0)throw C.t(A.cp(u))
if(x<4)if(v.wA(8)!==0)throw C.t(A.cp(u))
for(;w=v.wA(8),w!==1;)if(w!==0)throw C.t(A.cp(u))}if(v.at===0)return 1
else return v.nN(1)},
abI(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oH(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
if(p>0){x=D.i.eB(1,7-p)
w=J.K(d.a,d.d+q)
while(!0){if(!(x>0&&s<r))break
w=(w|x)>>>0
x=x>>>1;++s}d.m(0,q,w)}q=D.i.Y(s,3)
for(v=r-7;s<v;q=u){u=q+1
J.cE(d.a,d.d+q,255)
s+=8}for(;s<r;){q=D.i.Y(s,3)
v=J.K(d.a,d.d+q)
t=D.i.eB(1,7-(s&7))
J.cE(d.a,d.d+q,(v|t)>>>0);++s}},
wA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
r=B.kX[J.K(j.a,x+v)&255]
if(!(v===w)){j=v+1
x=k.r
u=x.a
x=x.d
if(j===w)t=B.kX[J.K(u,x+j)&255]
else{t=B.kX[J.K(u,x+j)&255]
j=k.r
s=B.kX[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cp("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eB(r&B.mU[q],p)
l=D.i.fV(t&B.z1[n],8-n)
if(o!==0){l=D.i.eB(l,o)|D.i.fV(s&B.z1[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nN(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
s=B.kX[J.K(m.a,x+v)&255]
if(!(v===w)){m=n.r
t=B.kX[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cp("TIFFFaxDecoder7"))
m=n.w
m.toString
r=8-m
q=d-r
p=r-d
if(p>=0){o=D.i.fV(s&B.mU[r],p)
m+=d
n.w=m
if(m===8){n.w=0
m=n.x
m.toString
n.x=m+1}}else{o=(D.i.eB(s&B.mU[r],-p)|D.i.fV(t&B.z1[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kF(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.avg.prototype={
aH3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cG(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Pn[u]
s=B.jf[u]
r=d.ac()
if(r*s>4)q=d.ac()
else{q=d.d
d.d=q+4}p=new A.avf(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.og(0)
o=o==null?g:o.J(0)
h.b=o==null?0:o}else if(v===257){o=p.og(0)
o=o==null?g:o.J(0)
h.c=o==null?0:o}else if(v===262){n=p.og(0)
m=n==null?g:n.J(0)
if(m==null)m=17
if(m<17)h.d=B.b9A[m]
else h.d=B.BP}else if(v===259){o=p.og(0)
o=o==null?g:o.J(0)
h.e=o==null?0:o}else if(v===258){o=p.og(0)
o=o==null?g:o.J(0)
h.f=o==null?0:o}else if(v===277){o=p.og(0)
o=o==null?g:o.J(0)
h.r=o==null?0:o}else if(v===317){o=p.og(0)
o=o==null?g:o.J(0)
h.z=o==null?0:o}else if(v===339){o=p.og(0)
n=o==null?g:o.J(0)
h.w=B.baE[n==null?0:n]}else if(v===320){n=p.og(0)
if(n!=null){o=J.cZi(D.T.gal(n.rv()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.BQ)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.BO)h.y=!0
if(x.aI(0,324)){h.ax=h.Cc(322)
h.ay=h.Cc(323)
h.ch=h.O8(324)
h.CW=h.O8(325)}else{h.ax=h.O7(322,h.b)
if(!x.aI(0,278))h.ay=h.O7(323,h.c)
else{i=h.Cc(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.O8(273)
h.CW=h.O8(279)}o=h.b
l=h.ax
h.cx=D.i.fT(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fT(l+o-1,o)
h.dx=h.O7(266,1)
h.dy=h.Cc(292)
h.fr=h.Cc(293)
h.Cc(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.BN
else if(x===4&&h.r===1)h.x=B.bXL
else if(D.i.ai(x,8)===0){x=h.r
if(x===1)h.x=B.bXM
else if(x===2)h.x=B.bXN
else h.x=B.uz}break
case 2:if(D.i.ai(h.f,8)===0){x=h.r
if(x===3)h.x=B.a6x
else if(x===4)h.x=B.bXP
else h.x=B.uz}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.bXO
break
case 4:if(h.f===1&&h.r===1)h.x=B.BN
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a6x
else{if(x.aI(0,530)){n=x.h(0,530).og(0)
h.Q=n.J(0)
x=h.as=n.iN(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uz
else if(h.f===8&&h.r===3)h.x=B.bXQ}break
default:if(D.i.ai(h.f,8)===0)h.x=B.uz
break}},
h4(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.nY,a0=e===B.bU
e=g.f
if(e===1)x=B.eL
else if(e===2)x=B.fd
else{if(e===4)e=B.fe
else if(d&&e===16)e=B.hh
else if(d&&e===32)e=B.hX
else if(d&&e===64)e=B.iY
else if(a0&&e===8)e=B.iZ
else if(a0&&e===16)e=B.j_
else if(a0&&e===32)e=B.j0
else if(e===16)e=B.cU
else e=e===32?B.hY:B.aK
x=e}w=g.go!=null&&g.d===B.BQ
v=w?3:g.r
e=g.b
u=A.ik(f,f,x,0,B.bR,g.c,f,0,v,f,x,e,w)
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
e.oo(k,t[l],t[m],t[n])}}j=0
i=0
while(!0){e=g.cy
e===$&&C.a()
if(!(j<e))break
h=0
while(!0){e=g.cx
e===$&&C.a()
if(!(h<e))break
g.aM7(a2,u,h,j);++h;++i}++j}return u},
aM7(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.BN){a8.aLS(b0,b1,b2,b3)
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
v=A.cKL()
try{J.cZm(v,A.cG(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cE(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dd(new Uint8Array(p),!1,a9,0)
a8.aa4(b0,p,w.a)}else if(u===32946)w=A.dd(B.iO.zN(b0.F0(0,0,x)),!1,a9,0)
else if(u===8)w=A.dd(B.iO.zN(b0.F0(0,0,x)),!1,a9,0)
else if(u===6){a8.aWs(new A.PY().h4(0,y.D.a(b0.F0(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cp("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.nY){u=a8.f
if(u===32){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
d=$.FA()[0]}else if(u===64)d=w.T7()
else if(u===16){u=w.au()
r=$.ii
d=(r!=null?r:A.j9())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lN(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qu()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qt()[0]}else d=w.au()
else if(r===32)if(u===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
d=$.m4()[0]}else d=w.ac()
else d=0
if(a8.d===B.BO){u=b1.a
a0=u==null?a9:u.gci()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lN(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qu()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qu()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qt()[0]}else a1=w.au()
if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qt()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.m4()[0]}else a1=w.ac()
if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.m4()[0]}else a2=w.ac()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eW(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.nY){u=a8.f
if(u===32){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FA()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.T7()
else if(u===16){u=w.au()
r=$.ii
a3=(r!=null?r:A.j9())[u]
u=w.au()
r=$.ii
a4=(r!=null?r:A.j9())[u]
u=w.au()
r=$.ii
a5=(r!=null?r:A.j9())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eW(f,h,a3,a4,a5)}}else{r=a8.f
if(r===8){if(u===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qu()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qu()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qu()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qt()[0]}else a3=w.au()
if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qt()[0]}else a4=w.au()
if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qt()[0]}else a5=w.au()}else if(r===32){if(u===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m4()[0]}else a3=w.ac()
if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m4()[0]}else a4=w.ac()
if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m4()[0]}else a5=w.ac()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eW(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.nY){u=a8.f
if(u===32){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FA()
a3=u[0]
r[0]=w.ac()
a4=u[0]
r[0]=w.ac()
a5=u[0]
r[0]=w.ac()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.T7()
else if(u===16){u=w.au()
r=$.ii
a3=(r!=null?r:A.j9())[u]
u=w.au()
r=$.ii
a4=(r!=null?r:A.j9())[u]
u=w.au()
r=$.ii
a5=(r!=null?r:A.j9())[u]
u=w.au()
r=$.ii
a6=(r!=null?r:A.j9())[u]}else a3=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jX(f,h,a3,a4,a5,a6)}}else{r=a8.f
if(r===8){if(u===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qu()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qu()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qu()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bU){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qu()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qt()[0]}else a3=w.au()
if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qt()[0]}else a4=w.au()
if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qt()[0]}else a5=w.au()
if(a8.w===B.bU){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qt()[0]}else a6=w.au()}else if(r===32){if(u===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m4()[0]}else a3=w.ac()
if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m4()[0]}else a4=w.ac()
if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m4()[0]}else a5=w.ac()
if(a8.w===B.bU){u=w.ac()
r=$.id()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.m4()[0]}else a6=w.ac()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a6y){a7=A.cRF(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gci()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.jX(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cp("Unsupported bitsPerSample: "+u))},
aWs(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dX(v,x,null)
if(u==null)u=new A.fd()
e.ud(v+f,w,u)}},
aLS(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
x=A.dd(new Uint8Array(a2*u),!1,a1,0)
a0.aa4(a3,q,x.a)}else if(r===5){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
A.cKL().amo(0,A.cG(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cE(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cBJ(a0.dx,a0.ax,a0.ay).bcC(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cBJ(a0.dx,a0.ax,a0.ay).bcD(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cBJ(a0.dx,a0.ax,a0.ay).bcI(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dd(B.iO.zN(a3.F0(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dd(B.iO.zN(a3.F0(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cp("Unsupported Compression Type: "+r))
k=new A.bo5(x)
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
a2=k.iK(1)
u=a4.a
if(a2===0){if(u!=null)u.eW(e,g,i,0,0)}else if(u!=null)u.eW(e,g,h,0,0)}k.c=0}},
aa4(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.e6(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.pi()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qu()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
O7(d,e){var x=this.a
if(!x.aI(0,d))return e
x=x.h(0,d).og(0)
x=x==null?null:x.J(0)
return x==null?0:x},
Cc(d){return this.O7(d,0)},
O8(d){var x,w=this.a
if(!w.aI(0,d))return null
x=w.h(0,d)
w=x.og(0)
w.toString
return C.zu(x.c,w.gvE(w),!0,y.p)}}
A.Lm.prototype={
M(){return"TiffFormat."+this.b}}
A.lh.prototype={
M(){return"TiffPhotometricType."+this.b}}
A.tm.prototype={
M(){return"TiffImageType."+this.b}}
A.bo8.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.b6q.prototype={
amo(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bT(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cp("Invalid LZW Data"))
r.adt()
r.d=r.c=0
v=r.Xd()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.adt()
v=r.Xd()
r.as=0
if(v===257)break
J.cE(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.ac_(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cE(r.r,r.w++,w[s])
r.a7N(u,w[r.as-1])}else{r.ac_(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cE(r.r,r.w++,w[s])
J.cE(r.r,r.w++,w[r.as-1])
r.a7N(u,w[r.as-1])}u=v}v=r.Xd()}},
a7N(d,e){var x,w=this,v=w.y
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
ac_(d){var x,w,v,u,t,s,r=this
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
Xd(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fV(t.c,s)&B.aTa[w-9]},
adt(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.ct.iv(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bo6.prototype={
kg(d){var x=this,w=A.dd(d,!1,null,0)
x.c=w
w=x.YY(w)
x.a=w
if(w!=null)x.b=A.czu(A.dd(d,!1,null,0))
return x.a},
jw(d){var x,w,v=this.a
if(v==null)return null
v=v.f[d]
x=this.c
x===$&&C.a()
w=v.h4(0,x)
v=this.b
if(v!=null)w.e=v
return w},
lu(d,e,f){var x=this,w=A.dd(e,!1,null,0)
x.c=w
w=x.YY(w)
x.a=w
if(w==null)return null
return x.jw(0)},
YY(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bo8(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.ac()
t=A.cG(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.avg(C.O(v,s),B.BP,B.a6w,B.bXR)
r.aH3(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ac()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bpn.prototype={
IC(){var x,w=this.a,v=w.qm()
if((v&1)!==0)return!1
if((v>>>1&7)>3)return!1
if((v>>>4&1)===0)return!1
this.f.d=v>>>5
if(w.qm()!==2752925)return!1
x=this.b
x.a=w.au()
x.b=w.au()
return!0},
nl(d){var x,w,v,u=this,t=null
if(!u.aPC())return t
x=u.b
w=x.a
u.d=A.ik(t,t,B.aK,0,B.bR,x.b,t,0,4,t,B.aK,w,!1)
u.aVL()
if(!u.b_l())return t
x=x.w
if(x.length!==0){v=A.dd(new C.bW(x),!1,t,0)
x=u.d
x.toString
x.e=A.czu(v)}return u.d},
aPC(){var x,w,v,u,t=this
if(!t.IC())return!1
t.fr=A.dbF()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.avV(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cOm(x.iD(u))
t.c=u
x.d+=v.d
u.fD(1)
t.c.fD(1)
t.b_u(t.x,t.fr)
t.b_k()
if(!t.b_q(x))return!1
t.b_s()
t.c.fD(1)
t.b_r()
return!0},
b_u(d,e){var x,w,v,u=this,t=u.c
t===$&&C.a()
t=t.fD(1)!==0
d.a=t
if(t){d.b=u.c.fD(1)!==0
if(u.c.fD(1)!==0){d.c=u.c.fD(1)!==0
for(t=d.d,x=0;x<4;++x){if(u.c.fD(1)!==0){w=u.c
v=w.fD(7)
w=w.fD(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}for(t=d.e,x=0;x<4;++x){if(u.c.fD(1)!==0){w=u.c
v=w.fD(6)
w=w.fD(1)===1?-v:v}else w=0
t.$flags&2&&C.I(t)
t[x]=w}}if(d.b)for(x=0;x<3;++x){t=e.a
w=u.c.fD(1)!==0?u.c.fD(8):255
t.$flags&2&&C.I(t)
t[x]=w}}else d.b=!1
return!0},
b_k(){var x,w,v,u=this,t=u.w,s=u.c
s===$&&C.a()
t.a=s.fD(1)!==0
t.b=u.c.fD(6)
t.c=u.c.fD(3)
s=u.c.fD(1)!==0
t.d=s
if(s)if(u.c.fD(1)!==0){for(s=t.e,x=0;x<4;++x)if(u.c.fD(1)!==0){w=u.c
v=w.fD(6)
w=w.fD(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}for(s=t.f,x=0;x<4;++x)if(u.c.fD(1)!==0){w=u.c
v=w.fD(6)
w=w.fD(1)===1?-v:v
s.$flags&2&&C.I(s)
s[x]=w}}if(t.b===0)s=0
else s=t.a?1:2
u.bE=s
return!0},
b_q(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ej(1,p.fD(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.LQ(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a4Z(d.yM(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cOm(d.yM(q-w,d.d-d.b+w))
return w<q},
b_s(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
h===$&&C.a()
x=h.fD(7)
w=i.c.fD(1)!==0?i.c.Fj(4):0
v=i.c.fD(1)!==0?i.c.Fj(4):0
u=i.c.fD(1)!==0?i.c.Fj(4):0
t=i.c.fD(1)!==0?i.c.Fj(4):0
s=i.c.fD(1)!==0?i.c.Fj(4):0
r=i.x
for(h=i.dy,q=r.a,p=!r.c,o=r.d,n=0;n<4;++n){if(q){m=o[n]
if(p)m+=x}else{if(n>0){h[n]=h[0]
continue}m=x}l=h[n]
k=l.a
j=m+w
if(j<0)j=0
else if(j>127)j=127
j=B.yK[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.yM[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.yK[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.yM[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.yK[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.yM[j]}},
b_r(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hX(B.bgC[x][w][v][u])!==0?r.c.fD(8):B.aSB[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fD(1)!==0
r.fx=t
if(t)r.fy=r.c.fD(8)},
b0n(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bE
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
aVL(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ab=j
x=J.kf(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.LA(),new A.LA()],j)
m.D=x
j=m.at
j.toString
x=J.kf(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.avW(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bE
t.toString
s=B.xZ[t]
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
k=m.bE
k.toString
o=B.xZ[k]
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
x=J.kf(n,y.bQ)
for(v=0;v<n;++v)x[v]=new A.avT()
m.k3=x
k=m.at
k.toString
x=J.kf(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.avU(j,new Uint8Array(16))}m.bQ=x
k=m.at
k.toString
m.k4=C.c8(k,l,!1,y.B)
m.b0n()
A.db6()
m.e=new A.bpo()
return!0},
b_l(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
t=j.bQ
t===$&&C.a()
p=t[u]
if(w.b){u=j.c
u===$&&C.a()
u=u.hX(j.fr.a[0])
t=j.c
o=j.fr
j.k1=u===0?t.hX(o.a[1]):2+t.hX(o.a[2])}u=j.fx
u===$&&C.a()
if(u){u=j.c
u===$&&C.a()
t=j.fy
t===$&&C.a()
n=u.hX(t)!==0}else n=!1
j.b_p()
if(!n)n=j.b_t(q,s)
else{r.a=q.a=0
u=p.b
u===$&&C.a()
if(!u)r.b=q.b=0
p.f=p.e=0}u=j.bE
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
D.T.iv(x,0,4,0)
j.y1=0
j.b1x()
u=j.bE
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aOC(k))return!1
u=++j.y2}return!0},
b1x(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
a5===$&&C.a()
x=A.dd(a5,!1,a3,40)
w=A.dd(a2.ok,!1,a3,584)
v=A.dd(a2.ok,!1,a3,600)
a5=a4>0
u=0
while(!0){t=a2.at
t.toString
if(!(u<t))break
t=a2.bQ
t===$&&C.a()
s=t[u]
if(u>0){for(r=-1;r<16;++r){t=r*32
x.qf(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qf(q,4,w,t)
v.qf(q,4,v,t)}}else{for(r=0;r<16;++r)J.cE(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cE(w.a,w.d+t,129)
J.cE(v.a,v.d+t,129)}if(a5){J.cE(v.a,v.d+-33,129)
J.cE(w.a,w.d+-33,129)
J.cE(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xI(-32,16,p.a)
w.xI(-32,8,p.b)
v.xI(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.vG(t,q,q+21,127)
q=w.a
t=w.d+-33
J.vG(q,t,t+9,127)
t=v.a
q=v.d+-33
J.vG(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cG(x,a3,-16)
l=m.Kz()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.vG(q,k,k+4,t)}else m.xI(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cG(x,a3,B.T5[i])
B.bcy[t[i]].$1(h)
n.toString
q=i*16
a2.aaz(n,new A.mM(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cOp(u,a4,s.c[0])
t.toString
B.bip[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cG(x,a3,B.T5[i])
n.toString
t=i*16
a2.aaz(n,new A.mM(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cOp(u,a4,s.d)
q.toString
B.Pf[q].$1(w)
B.Pf[q].$1(v)
q=Math.min(384,384)
g=new A.mM(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.u0(g,w)
k.u0(A.cG(g,a3,16),A.cG(w,a3,4))
f=A.cG(g,a3,32)
e=A.cG(w,a3,128)
k.u0(f,e)
k.u0(A.cG(f,a3,16),A.cG(e,a3,4))}else{k===$&&C.a()
k.as7(g,w)}}d=new A.mM(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.u0(d,v)
q.u0(A.cG(d,a3,16),A.cG(v,a3,4))
t=A.cG(d,a3,32)
k=A.cG(v,a3,128)
q.u0(t,k)
q.u0(A.cG(t,a3,16),A.cG(k,a3,4))}else{q===$&&C.a()
q.as7(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dY(p.a,0,16,x.hc(),480)
D.T.dY(p.b,0,8,w.hc(),224)
D.T.dY(p.c,0,8,v.hc(),224)}a0=u*16
a1=u*8
for(r=0;r<16;++r){t=a2.p4
t.toString
q=a2.p1
q===$&&C.a()
q.qf(a0+r*t,16,x,r*32)}for(r=0;r<8;++r){t=a2.R8
t.toString
q=a2.p2
q===$&&C.a()
k=r*32
q.qf(a1+r*t,8,w,k)
t=a2.R8
t.toString
q=a2.p3
q===$&&C.a()
q.qf(a1+r*t,8,v,k)}++u}},
aaz(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bnr(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.kd(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.kd(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.kd(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.kd(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bpq(f,0,w+u,s,t)
A.bpq(f,1,w+v,s,t)
A.bpq(f,2,w-v,s,t)
A.bpq(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.KC(e,f)
break
default:break}},
aN8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cG(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bE===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a66(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.azN(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a67(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.azO(w,k,u)}}else{t=m.R8
x=m.p2
x===$&&C.a()
s=d*8
r=A.cG(x,l,s)
x=m.p3
x===$&&C.a()
q=A.cG(x,l,s)
p=j.d
if(d>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.BT(w,1,k,16,s,v,p)
t.toString
x.BT(r,1,t,8,s,v,p)
x.BT(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.bft(w,k,u,v,p)
t.toString
o=A.cG(r,l,4)
n=A.cG(q,l,4)
x.BS(o,1,t,8,u,v,p)
x.BS(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.BT(w,k,1,16,s,v,p)
t.toString
x.BT(r,t,1,8,s,v,p)
x.BT(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bnL(w,k,u,v,p)
t.toString
x=4*t
o=A.cG(r,l,x)
n=A.cG(q,l,x)
j.BS(o,t,1,8,u,v,p)
j.BS(n,t,1,8,u,v,p)}}},
aOp(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aN8(x,w.y2);++x}},
aOC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bE
e.toString
x=B.xZ[e]
e=g.p4
e.toString
w=x*e
e=g.R8
e.toString
v=(x/2|0)*e
e=g.p1
e===$&&C.a()
u=-w
t=A.cG(e,f,u)
e=g.p2
e===$&&C.a()
s=-v
r=A.cG(e,f,s)
e=g.p3
e===$&&C.a()
q=A.cG(e,f,s)
p=g.y2
e=g.cx
e.toString
o=p*16
n=(p+1)*16
if(d)g.aOp()
if(p!==0){o-=x
g.to=A.cG(t,f,0)
g.x1=A.cG(r,f,0)
g.x2=A.cG(q,f,0)}else{g.to=A.cG(g.p1,f,0)
g.x1=A.cG(g.p2,f,0)
g.x2=A.cG(g.p3,f,0)}e=p<e-1
if(e)n-=x
m=g.as
m.toString
if(n>m)n=m
g.xr=null
if(g.ab!=null&&o<n){m=g.xr=g.aMa(o,n-o)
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
g.b0D(0,o-l,m-h,n-o)}if(e){e=g.p1
m=g.p4
m.toString
e.qf(u,w,t,16*m)
m=g.p2
u=g.R8
u.toString
m.qf(s,v,r,8*u)
u=g.p3
m=g.R8
m.toString
u.qf(s,v,q,8*m)}return!0},
b0D(d,e,f,g){if(f<=0||g<=0)return!1
this.aNT(e,f,g)
this.aNS(e,f,g)
return!0},
W2(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
Pb(d,e,f,g){var x=19077*d
g.m(0,0,this.W2(x+26149*f+-3644112))
g.m(0,1,this.W2(x-6419*e-13320*f+2229552))
g.m(0,2,this.W2(x+33050*e+-4527440))},
OW(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bpA(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.Pb(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.Pb(w,a4&255,a4>>>16,b2)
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
j=A.cG(b1,e,k)
n=19077*n
i=n+26149*l+-3644112
if((i&-4194304)>>>0===0)h=D.i.Y(i,14)
else h=i<0?0:255
J.cE(j.a,j.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cE(j.a,j.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cE(j.a,j.d+2,h)
J.cE(j.a,j.d+3,255)
n=J.K(a5.a,a5.d+w)
m=p&255
l=p>>>16
j=w*4
i=A.cG(b1,e,j)
n=19077*n
g=n+26149*l+-3644112
if((g&-4194304)>>>0===0)h=D.i.Y(g,14)
else h=g<0?0:255
J.cE(i.a,i.d,h)
l=n-6419*m-13320*l+2229552
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cE(i.a,i.d+1,h)
n=n+33050*m+-4527440
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cE(i.a,i.d+2,h)
J.cE(i.a,i.d+3,255)
if(x){a4=D.i.Y(q+a3,1)
p=D.i.Y(r+t,1)
o=J.K(a6.a,a6.d+o)
n=a4&255
m=a4>>>16
b2.toString
k=A.cG(b2,e,k)
o=19077*o
l=o+26149*m+-3644112
if((l&-4194304)>>>0===0)h=D.i.Y(l,14)
else h=l<0?0:255
J.cE(k.a,k.d,h)
m=o-6419*n-13320*m+2229552
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cE(k.a,k.d+1,h)
o=o+33050*n+-4527440
if((o&-4194304)>>>0===0)h=D.i.Y(o,14)
else h=o<0?0:255
J.cE(k.a,k.d+2,h)
J.cE(k.a,k.d+3,255)
w=J.K(a6.a,a6.d+w)
o=p&255
n=p>>>16
j=A.cG(b2,e,j)
w=19077*w
m=w+26149*n+-3644112
if((m&-4194304)>>>0===0)h=D.i.Y(m,14)
else h=m<0?0:255
J.cE(j.a,j.d,h)
n=w-6419*o-13320*n+2229552
if((n&-4194304)>>>0===0)h=D.i.Y(n,14)
else h=n<0?0:255
J.cE(j.a,j.d+1,h)
w=w+33050*o+-4527440
if((w&-4194304)>>>0===0)h=D.i.Y(w,14)
else h=w<0?0:255
J.cE(j.a,j.d+2,h)
J.cE(j.a,j.d+3,255)}}if((b3&1)===0){a4=D.i.Y(3*a2+a3+131074,2)
w=J.K(a5.a,a5.d+a0)
o=a0*4
n=A.cG(b1,e,o)
f.Pb(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cG(b2,e,o)
f.Pb(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aNS(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
if(o==null)return
x=A.cG(o,null,0)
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
aNT(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dd(J.dX(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
h===$&&C.a()
x=A.cG(h,k,0)
h=l.x1
h===$&&C.a()
w=A.cG(h,k,0)
h=l.x2
h===$&&C.a()
v=A.cG(h,k,0)
u=d+f
t=D.i.Y(e+1,1)
s=j.a*4
j=l.rx
j===$&&C.a()
r=A.cG(j,k,0)
j=l.ry
j===$&&C.a()
q=A.cG(j,k,0)
if(d===0){l.OW(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.OW(j,x,r,q,w,v,A.cG(i,k,-s),i,e)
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
l.OW(A.cG(x,k,-n),x,r,q,w,v,A.cG(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xI(0,e,x)
l.rx.xI(0,t,w)
l.ry.xI(0,t,v);--p}else if((u&1)===0)l.OW(x,k,w,v,w,v,A.cG(i,k,s),k,e)
return p},
aMa(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ao=new Uint8Array(n)
x=o.ab
w=new A.bqi(x,m,l)
v=x.ct()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge3())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.awd(B.o1,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.avR(x,s)
s=r.d=J.dX(D.ct.gal(s),0,null)
q=x.ct()
s.$flags&2&&C.I(s)
s[0]=q
q=x.ct()
s.$flags&2&&C.I(s)
s[1]=q
q=x.ct()
s.$flags&2&&C.I(s)
s[2]=q
q=x.ct()
s.$flags&2&&C.I(s)
s[3]=q
q=x.ct()
s.$flags&2&&C.I(s)
s[4]=q
q=x.ct()
s.$flags&2&&C.I(s)
s[5]=q
q=x.ct()
s.$flags&2&&C.I(s)
s[6]=q
x=x.ct()
s.$flags&2&&C.I(s)
s[7]=x
u=new A.am5(r,t,n,u)
u.db=m
w.x=u
u.Gf(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a7d&&n.aWc()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ai(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pj(D.T.gal(x),0,null)}else{w.y=!1
w.x.a7Y()}}else w.r=1
o.a5=w}n=o.a5
n===$&&C.a()
if(!n.w){x=o.ao
x===$&&C.a()
if(!n.IB(0,d,e,x))return null}n=o.ao
n===$&&C.a()
return A.dd(n,!1,null,d*m)},
b_t(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bQ
a3===$&&C.a()
w=a3[a1.y1]
v=A.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.biO(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.Xa(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b62(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cE(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.Xa(a5,o,i+(m&1),x.a,n,v)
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
m=D.i.im(a4.a,a3)
l=D.i.im(u.a,a3)
for(h=0,j=0;j<2;++j){i=l&1
for(g=0;g<2;++g){r=a1.Xa(a5,a2[2],i+(m&1),x.c,0,v)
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
b62(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
J.cE(e.a,e.d+p,u)
u=D.i.Y(q+r,3)
J.cE(e.a,e.d+(p+16),u)
u=D.i.Y(v-s,3)
J.cE(e.a,e.d+(p+32),u)
u=D.i.Y(q-r,3)
J.cE(e.a,e.d+(p+48),u)
p+=64}},
aPG(d,e){var x,w,v,u,t,s
if(d.hX(e[3])===0)x=d.hX(e[4])===0?2:3+d.hX(e[5])
else if(d.hX(e[6])===0)x=d.hX(e[7])===0?5+d.hX(159):7+2*d.hX(165)+d.hX(145)
else{w=d.hX(e[8])
v=2*w+d.hX(e[9+w])
u=B.b2S[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hX(u[s])
x+=3+D.i.ej(8,v)}return x},
Xa(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hX(p[0])===0)return h
for(;d.hX(p[1])===0;){++h
p=e[B.RR[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.RR[x]].a
if(d.hX(p[2])===0){p=w[1]
v=1}else{v=this.aPG(d,p)
p=w[2]}u=B.bbl[h]
t=d.b
t===$&&C.a()
s=d.a8i(D.i.Y(t,1))
t=d.b
r=B.R7[t]
d.b=B.R3[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cE(i.a,i.d+u,t*q)}return 16},
b_p(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bQ
j===$&&C.a()
x=j[n]
n=o.c
n===$&&C.a()
n=n.hX(145)===0
x.b=n
if(!n){if(o.c.hX(156)!==0)w=o.c.hX(128)!==0?1:3
else w=o.c.hX(163)!==0?2:0
n=x.c
n.$flags&2&&C.I(n)
n[0]=w
l.toString
D.T.iv(l,m,m+4,w)
D.T.iv(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bbw[l[j]][w]
q=B.PT[o.c.hX(r[0])]
for(;q>0;)q=B.PT[2*q+o.c.hX(r[q])]
w=-q
l.$flags&2&&C.I(l)
l[j]=w}p=u+4
l.toString
D.T.dY(v,u,p,l,m)
n&2&&C.I(k)
k[t]=w}}if(o.c.hX(142)===0)n=0
else if(o.c.hX(114)===0)n=2
else n=o.c.hX(183)!==0?1:3
x.d=n}}
A.a4Z.prototype={
fD(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eB(this.hX(128),w))>>>0
return x},
Fj(d){var x=this.fD(d)
return this.fD(1)===1?-x:x},
hX(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a8i(D.i.Y(v*d,8))
if(w.b<=126)w.b3R()
return x},
a8i(d){var x,w,v,u,t,s=this,r=s.d
r===$&&C.a()
if(r<0){x=s.a
w=x.c
v=x.d
if(w-v>=1){u=x.ct()
r=s.c
r===$&&C.a()
s.c=(u|r<<8)>>>0
r=s.d+8
s.d=r
t=r}else{if(v<w){r=x.ct()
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
s.c=r-D.i.eB(w,t)
return 1}else{s.b=d
return 0}},
b3R(){var x,w=this,v=w.b
v===$&&C.a()
x=B.R7[v]
w.b=B.R3[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bpo.prototype={
a67(d,e,f){var x,w=A.cG(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.aep(w,e,f))this.MK(w,e)}},
a66(d,e,f){var x,w=A.cG(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.aep(w,1,f))this.MK(w,1)}},
azO(d,e,f){var x,w,v=A.cG(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a67(v,e,f)}},
azN(d,e,f){var x,w=A.cG(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a66(w,e,f)}},
bnL(d,e,f,g,h){var x,w,v=A.cG(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.BS(v,e,1,16,f,g,h)}},
bft(d,e,f,g,h){var x,w=A.cG(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.BS(w,1,e,16,f,g,h)}},
BT(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cG(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.aeq(h,e,a0,a1))if(this.ad6(h,e,a2))this.MK(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cxG()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qs()[255+s+i]
J.cE(h.a,h.d+x,m)
m=$.qs()[255+r+j]
J.cE(h.a,h.d+w,m)
m=$.qs()[255+q+k]
J.cE(h.a,h.d+v,m)
m=$.qs()[255+p-k]
J.cE(h.a,h.d,m)
m=$.qs()[255+o-j]
J.cE(h.a,h.d+e,m)
m=$.qs()[255+n-i]
J.cE(h.a,h.d+u,m)}h.d+=f}},
BS(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cG(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.aeq(k,e,h,i))if(this.ad6(k,e,j))this.MK(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cxH()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qs()[255+u+l]
J.cE(k.a,k.d+x,o)
o=$.qs()[255+t+m]
J.cE(k.a,k.d+w,o)
o=$.qs()[255+s-n]
J.cE(k.a,k.d,o)
o=$.qs()[255+r-l]
J.cE(k.a,k.d+e,o)}k.d+=f}},
MK(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cxG()[1020+x-t],r=$.cxH(),q=r[112+D.i.kd(D.i.Y(s+4,3),32)],p=r[112+D.i.kd(D.i.Y(s+3,3),32)]
d.m(0,w,$.qs()[255+v+p])
d.m(0,0,$.qs()[255+u-q])},
ad6(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aPg()
return t[255+x-w]>f||t[255+u-v]>f},
aep(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aPg()[255+w-v]+$.cxF()[255+x-u]<=f},
aeq(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aPg(),o=255+v
if(2*p[255+u-t]+$.cxF()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
u0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.Ev(e,l,0,0,t+n)
A.Ev(e,l,1,0,s+o)
A.Ev(e,l,2,0,s-o)
A.Ev(e,l,3,0,t-n);++w
l+=32}},
bnr(d,e,f,g){this.u0(e,f)
if(g)this.u0(A.cG(e,null,16),A.cG(f,null,4))},
KC(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.Ev(e,0,w,x,v)},
as7(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.KC(d,e)
if(J.K(d.a,d.d+16)!==0)x.KC(A.cG(d,w,16),A.cG(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.KC(A.cG(d,w,32),A.cG(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.KC(A.cG(d,w,48),A.cG(e,w,132))}}
A.bpt.prototype={}
A.bpx.prototype={}
A.bpz.prototype={}
A.a4Y.prototype={}
A.bpy.prototype={}
A.bpp.prototype={}
A.LA.prototype={}
A.avT.prototype={}
A.avV.prototype={}
A.avU.prototype={}
A.avW.prototype={}
A.a5_.prototype={
IC(){var x,w=this.b
if(w.iK(8)!==47)return!1
x=this.c
x.f=B.uJ
x.a=w.iK(14)+1
x.b=w.iK(14)+1
x.d=w.iK(1)!==0
if(w.iK(3)!==0)return!1
return!0},
nl(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.IC())return r
x=s.c
s.Gf(x.a,x.b,!0)
s.a7Y()
w=x.a
s.d=A.ik(r,r,B.aK,0,B.bR,x.b,r,0,4,r,B.aK,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Wq(w,v,u,u,s.gb0t()))return r
x=x.w
if(x.length!==0){t=A.dd(new C.bW(x),!1,r,0)
x=s.d
x.toString
x.e=A.czu(t)}return s.d},
a7Y(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dX(D.ct.gal(x),0,null)
w.cx=v
return!0},
b1p(d){var x,w,v,u=this,t=u.b,s=t.iK(2),r=u.ay,q=D.i.ej(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.avS(B.a7c)
u.ax.push(x)
r=B.bhM[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iK(3)+2
x.e=t
x.d=u.Gf(A.Ew(x.b,t),A.Ew(x.c,x.e),!1)
break
case 3:w=t.iK(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.Ew(x.b,v)
x.e=v
x.d=u.Gf(w,1,!1)
u.aOa(w,x)
break
case 2:break
default:throw C.t(A.cp("Invalid WebP transform type: "+s))}return!0},
Gf(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iK(1)!==0;){t=C.b([u,v],w)
if(!p.b1p(t))throw C.t(A.cp("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iK(1)!==0){s=x.iK(4)
if(!(s>=1&&s<=11))throw C.t(A.cp("Invalid Color Cache"))}else s=0
if(!p.b1d(u,v,s,f))throw C.t(A.cp("Invalid Huffman Codes"))
if(s>0){x=D.i.ej(1,s)
p.r=x
p.w=new A.bpu(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.Ew(u,r)
p.x=r===0?4294967295:D.i.ej(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Wq(q,u,v,v,null))throw C.t(A.cp("Failed to decode image data."))
p.e=0
return q},
Wq(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fT(a1,a9),a3=D.i.ai(a1,a9),a4=a0.abB(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.GA(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zi()
r=a4.a
o=r[0].xT(u)
n=0
if(o<256){m=r[1].xT(u)
if(u.a>=32)u.zi()
l=A.cTI(r[2].xT(u),o,m,r[3].xT(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ai(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fV(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.N3(o-256)
g=r[4].xT(u)
if(u.a>=32)u.zi()
f=a0.afh(a9,a0.N3(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ai(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.GA(a0.Q,a0.z,a0.y,a3,a2)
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
if(D.i.ai(a2,16)===0&&t)b2.$1(a2)
for(q=w.b,k=r.$flags|0;s<a5;){j=a8[s]
i=D.i.fV(j*506832829>>>0,q)
k&2&&C.I(r)
r[i]=j;++s}a3=n}}else return!1}if(t)b2.$1(a2)
if(r.d>=q&&u.a>=64&&a5<a6)return!1
a0.e=a5
return!0},
aWc(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aOg(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a85(p,x.a*q)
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
aLO(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fT(n,d),l=D.i.ai(n,d),k=o.abB(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.GA(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zi()
x=k.a
v=x[0].xT(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ai(m,16)===0)o.WQ(m)
l=0}}else if(v<280){u=o.N3(v-256)
t=x[4].xT(n)
if(n.a>=32)n.zi()
s=o.afh(d,o.N3(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ai(m,16)===0)o.WQ(m)}if(j<h&&(l&g)>>>0!==0){w=o.GA(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.WQ(m)
o.e=j
return!0},
WQ(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dd(t,!1,null,r*w)
u.ax[0].ba3(w,w+s,x,v)}u.f=d},
b0u(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a85(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.jX(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a85(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.ct.dY(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bhx(q,p,x,w,x,o)}},
b1d(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iK(1)!==0){x=l.b.iK(3)+2
w=A.Ew(d,x)
v=A.Ew(e,x)
u=w*v
t=l.Gf(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kf(k,y.f)
for(p=0;p<k;++p)q[p]=A.d3M()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b7e[n]
if(n===0&&o)m+=D.i.ej(1,f)
if(!l.b1b(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b1b(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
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
u[1]=x}s=e.b9k(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iK(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.baL[p]]=o.iK(3)
s=this.b1c(r,d,u)
if(s)s=e.akN(u,d)}return s},
b1c(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cJB()
if(!j.akN(d,19))return!1
x=this.b
if(x.iK(1)!==0){w=2+x.iK(2+2*x.iK(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zi()
r=j.xT(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aGO[p]
n=B.aMt[p]
m=x.iK(o)+n
if(u+m>e)return!1
else{l=r===16?t:0
for(;k=m-1,m>0;m=k,u=q){q=u+1
v&2&&C.I(f)
f[u]=l}}}}return!0},
N3(d){var x
if(d<4)return d+1
x=D.i.Y(d-2,1)
return D.i.ej(2+(d&1),x)+this.b.iK(x)+1},
afh(d,e){var x,w
if(e>120)return e-120
else{x=B.b7B[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aOa(d,e){var x,w,v,u,t,s,r=D.i.ej(1,D.i.im(8,e.e)),q=new Uint32Array(r),p=e.d
p.toString
x=J.dX(D.ct.gal(p),0,null)
w=J.dX(D.ct.gal(q),0,null)
q[0]=e.d[0]
v=4*d
for(p=w.$flags|0,u=4;u<v;++u){t=x[u]
s=w[u-4]
p&2&&C.I(w)
w[u]=t+s&255}for(v=4*r;u<v;++u){p&2&&C.I(w)
w[u]=0}e.d=q
return!0},
GA(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
abB(d,e){var x=this,w=x.GA(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.am5.prototype={
beI(d){return this.aOg(d)}}
A.avR.prototype={
aqS(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fV(x[0],v)+((x[1]&B.z2[v])>>>0)*(B.z2[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fV(x[1],v-32)}return w},
iK(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.aqS()
x=B.z2[d]
w.a+=d
w.zi()
return(v&x)>>>0}else throw C.t(A.cp("Not enough data in input."))},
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
A.bpu.prototype={}
A.LB.prototype={
M(){return"VP8LImageTransformType."+this.b}}
A.avS.prototype={
bhx(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.b8h(h,i,i+(e-d)*s)
break
case 0:t.bl9(d,e,h,i)
if(e!==t.c){x=i-s
D.ct.dY(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.ba4(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.Ew(s,t.e)
u=i+w*s-v
D.ct.dY(h,u,u+v,f,i)
t.alr(d,e,f,u,h,i)}else t.alr(d,e,f,g,h,i)
break}},
ba3(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.im(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ej(1,r)-1
w=D.i.ej(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cE(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cE(g.a,g.d,r>>>8&255);++g.d}},
alr(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.im(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ej(1,p)-1
w=D.i.ej(1,o)-1
for(p=h.$flags|0,v=d;v<e;++v)for(u=0,t=0;t<n;++t,i=r){if((t&x)>>>0===0){s=g+1
u=f[g]>>>8&255
g=s}r=i+1
q=m[u&w]
p&2&&C.I(h)
h[i]=q
u=D.i.im(u,o)}}else for(p=h.$flags|0,v=d;v<e;++v)for(t=0;t<n;++t,i=r,g=s){r=i+1
s=g+1
q=m[f[g]>>>8&255]
p&2&&C.I(h)
h[i]=q}},
ba4(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ej(1,e)-1,a0=A.Ew(f,e),a1=D.i.Y(a2,g.e)*a0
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
o=$.pi()
o.$flags&2&&C.I(o)
o[0]=p
p=$.qu()
n=p[0]
o[0]=q
m=p[0]
l=$.aPi()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cxK()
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
bl9(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bpv(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bpv(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ej(1,w)-1
u=A.Ew(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bpv(f,g,f[g-n])
r=t+1
q=$.cOo[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cOo[o.d[r]>>>8&15]
r=p}w=g+x
A.bpv(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
b8h(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bqi.prototype={
ge3(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
IB(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge3())return!1
x=B.biA[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dY(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aLO(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Wq(s,t.a,t.b,w,u.gbeH())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aMB(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aMB(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a58.prototype={
aH6(d,e){var x=this,w=d.ct()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.am6.prototype={}
A.alk.prototype={
a_q(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.iv(w.a,0,128,255)
return!0},
akN(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a_q(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Vx(w,0,0)}u=new Int32Array(e)
if(!s.aVo(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Vx(v,u[v],t))return!1}return s.f===s.e},
b9k(d,e,f,g,h){var x,w,v,u=this
if(!u.a_q(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Vx(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
xT(d){var x,w,v=this,u=d.aqS(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.aes(x))
d.a=t
return v.d[x<<1>>>0]},
Vx(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.age(e,f)
for(w=D.i.eB(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eB(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.age(D.i.n9(e,f-7),7)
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
w[x]=o}}if(l.aY8(o))l.aY9(o,0)
else if(l.aes(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
age(d,e){return D.i.fV((B.Te[d&15]<<4|B.Te[D.i.Y(d,4)])>>>0,8-e)},
aY9(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
aes(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
aY8(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aVo(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.Zt.prototype={
h(d,e){return this.a[e]}}
A.SW.prototype={
M(){return"WebPFormat."+this.b}}
A.awd.prototype={
gbZ(d){return this.a},
gbx(d){return this.b}}
A.am7.prototype={}
A.awc.prototype={
Eb(d){var x=A.dd(d,!1,null,0)
this.b=x
if(!this.abx(x))return!1
return!0},
kg(d){var x,w=this,v=null,u=A.dd(d,!1,v,0)
w.b=u
if(!w.abx(u))return v
u=new A.am7(B.o1,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.ajN(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cC3(x,u).IC())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cC1(x,u).IC())return v
u=w.a
u.as=u.z.length
return u
case 0:throw C.t(A.cp("Unknown format for WebP"))}},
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
return t.aa1(s.yM(x,w),d)}w=x.f
if(w===B.uJ){u=s.yM(x.ch,x.ay)
s=t.a
s.toString
return A.cC3(u,s).nl(0)}else if(w===B.Cn){u=s.yM(x.ch,x.ay)
s=t.a
s.toString
return A.cC1(u,s).nl(0)}return null},
lu(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.kg(e)==null)return o
x=p.a.e
if(!x)return p.jw(0)
for(w=o,v=w,u=0;x=p.a,u<x.as;++u){f=x.z[u]
t=p.jw(u)
if(t==null)continue
t.y=f.e
if(v==null||w==null){x=p.a
s=x.a
x=x.b
r=t.goe()
q=t.a
q=q==null?o:q.gdw()
if(q==null)q=B.aK
v=A.ik(o,o,q,t.y,B.bR,x,o,0,r,o,B.aK,s,!1)
w=v}else{w=A.CH(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mJ(0,o)}}A.cDF(w,t,B.vy,o,o,f.a,f.b,o,o,o,o)
v.mD(w)}return v},
aa1(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.am7(B.o1,t)
if(!this.ajN(d,s))return u
if(s.f===B.o1)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.aa1(d.yM(t,x),e)}else{v=d.yM(s.ch,s.ay)
t=s.f
if(t===B.uJ)return A.cC3(v,s).nl(0)
else if(t===B.Cn)return A.cC1(v,s).nl(0)}return u},
abx(d){if(d.iM(4)!=="RIFF")return!1
d.ac()
if(d.iM(4)!=="WEBP")return!1
return!0},
ajN(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iM(4)
u=d.ac()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aQb(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.Cn
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.uJ
break
case"ALPH":e.toString
s=d.a
q=d.e
p=J.ar(s)
o=p.gv(s)
p=p.gv(s)
s=new A.mM(s,0,Math.min(o,p),0,q)
e.at=s
s.d=d.d
d.d+=t
break
case"ANIM":e.f=B.c_y
n=d.ac()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.Gq(s)
d.au()
break
case"ANMF":if(!this.aP8(d,e,u))return!1
break
case"ICCP":e.toString
m=d.iD(u)
d.d=d.d+(m.c-m.d)
m.hc()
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
return e.f!==B.o1},
aQb(d,e){var x,w,v,u,t=d.ct()
if((t&192)!==0)return!1
x=D.i.Y(t,4)
w=D.i.Y(t,1)
if((t&1)!==0)return!1
if(d.qm()!==0)return!1
v=d.qm()
u=d.qm()
e.a=v+1
e.b=u+1
e.e=(w&1)!==0
e.d=(x&1)!==0
return!0},
aP8(d,e,f){var x,w=d.qm(),v=d.qm()
d.qm()
d.qm()
x=new A.am6(w*2,v*2,d.qm())
x.aH6(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b3a.prototype={
M(){return"IccProfileCompression."+this.b}}
A.ZH.prototype={
bae(){var x,w=this
if(w.b===B.xF)return w.c
x=B.vZ.ank(w.c,null)
w.c=x
w.b=B.xF
return x}}
A.akt.prototype={
M(){return"FrameType."+this.b}}
A.nA.prototype={
gjc(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aGB(d,e,f,g){var x,w,v,u=this,t=d.gdw(),s=d.goe(),r=d.a
u.a9N(g,e,t,s,r==null?null:r.geK())
t=d.b
if(t!=null)u.b=C.ki(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.ki(t,s,s)}u.gjc().push(u)
if(!f){x=d.gjc().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mD(A.Pq((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aGz(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.ki(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.ki(s,x,x)}t.gjc().push(t)
if(!e&&d.gjc().length>1){w=d.gjc().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mD(A.CH((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aGA(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gjc().push(i)
if(a6>4)throw C.t(A.cp("An Image can only have 1-4 channels."))
if(a6===3)a7=E.w4
else if(a6===4)a7=E.w3
else{x=a6===1?E.E0:E.E_
a7=x}if(a6===1)a7=E.E0
else if(a6===2)a7=E.E_
else if(a6===3){if(a7!==E.w4&&a7!==E.DZ)a7=E.w4}else if(a6===4)if(a7!==E.DW&&a7!==E.w3&&a7!==E.DX&&a7!==E.DY)a7=E.w3
i.ade(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.ie(x.gal(x))
v=J.dX(e,f,null)
if(h===B.eL)b0=D.k.hm(b2*a6/8)
else if(h===B.fd){x=D.k.hm(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fe)x=D.k.hm(x/2)
else{u=E.bCK.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpf()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hs(w,r,o,C.avz(v,q,q+s))}if(a6===3&&a7===E.DZ)for(x=i.a,x=x.ga9(x);x.A();){n=x.gU(x)
m=n.gaA(n)
n.saA(0,n.gaO(n))
n.saO(0,m)}else{x=a6===4
if(x&&a7===E.DX)for(x=i.a,x=x.ga9(x);x.A();){n=x.gU(x)
m=n.gaA(n)
l=n.gaN()
k=n.gaO(n)
n.saA(0,n.gaL(n))
n.saN(k)
n.saO(0,l)
n.saL(0,m)}else if(x&&a7===E.DY)for(x=i.a,x=x.ga9(x);x.A();){n=x.gU(x)
m=n.gaA(n)
l=n.gaN()
k=n.gaO(n)
n.saA(0,n.gaL(n))
n.saN(m)
n.saO(0,l)
n.saL(0,k)}else if(x&&a7===E.DW)for(x=i.a,x=x.ga9(x);x.A();){n=x.gU(x)
m=n.gaA(n)
l=n.gaN()
k=n.gaO(n)
j=n.gaL(n)
n.saA(0,k)
n.saN(l)
n.saO(0,m)
n.saL(0,j)}}},
mD(d){var x=this
if(d==null)d=A.CH(x,!0,!0)
d.z=x.gjc().length
if(D.h.gaJ(x.gjc())!==d)x.gjc().push(d)
return d},
CG(){return this.mD(null)},
ade(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Yv(f)
x=!1
if(j==null)if(l)x=w.gdw()===B.eL||w.gdw()===B.fd||w.gdw()===B.fe||w.gdw()===B.aK||w.gdw()===B.cU
w.a9N(d,e,g,i,x?w.aLk(g,k,i):j)},
a9N(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.hm(d*g/8)
w=new A.Pv($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hm(d/8)
w=new A.Pv($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.hm(d*(g<<1>>>0)/8)
w=new A.Px($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hm(d/4)
w=new A.Px($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.hm(d*1.5):D.k.hm(d/2)
w=new A.Pz($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.hm(d/2)
w=new A.Pz($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cJT(d,e,g)
else v.a=new A.PA(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Pw(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Pw(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d4m(d,e,g)
break
case 6:v.a=new A.ZQ(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.ZO(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.ZP(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d4k(d,e,g)
break
case 10:v.a=A.d4l(d,e,g)
break
case 11:v.a=new A.ZN(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gbZ(0)+", "+x.gbx(0)+", "+x.gdw().b+", "+x.goe()+")"},
gbZ(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbx(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdw(){var x=this.a
x=x==null?null:x.gdw()
return x==null?B.aK:x},
gtt(){var x=this.e
return x==null?this.e=new A.OO(C.O(y.N,y.P)):x},
ayE(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
ga9(d){var x=this.a
return x.ga9(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
hc(){var x=this.a
x=x==null?null:J.ie(x.gal(x))
return x==null?J.ie(this.gal(0)):x},
goe(){var x=this.a
x=x==null?null:x.geK()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gp6(){var x=this.a
return(x==null?null:x.geK())!=null},
glY(){var x=this.a
x=x==null?null:x.glY()
return x==null?0:x},
apa(d,e){return d>=0&&e>=0&&d<this.gbZ(0)&&e<this.gbx(0)},
n6(d,e,f,g){var x=this.a
x=x==null?null:x.n6(d,e,f,g)
if(x==null)x=new A.yE(new Uint8Array(0))
return x},
dX(d,e,f){var x=this.a
x=x==null?null:x.dX(d,e,f)
return x==null?new A.fd():x},
n8(d,e){return this.dX(d,e,null)},
jV(d,e){if(d<0||d>=this.gbZ(0)||e<0||e>=this.gbx(0))return new A.fd()
return this.dX(d,e,null)},
axz(d,e,f){switch(f.a){case 0:return this.jV(D.k.J(d),D.k.J(e))
case 1:case 3:return this.axA(d,e)
case 2:return this.axy(d,e)}},
axA(d,e){var x,w,v,u,t,s,r=this,q=D.k.J(d),p=q-(d>=0?0:1),o=p+1
q=D.k.J(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b3Y(d-p,e-x)
v=r.jV(p,x)
u=w>=r.gbx(0)?v:r.jV(p,w)
t=o>=r.gbZ(0)?v:r.jV(o,x)
s=o>=r.gbZ(0)||w>=r.gbx(0)?v:r.jV(o,w)
return r.n6(q.$4(v.gaA(v),t.gaA(t),u.gaA(u),s.gaA(s)),q.$4(v.gaN(),t.gaN(),u.gaN(),s.gaN()),q.$4(v.gaO(v),t.gaO(t),u.gaO(u),s.gaO(s)),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)))},
axy(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.J(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.J(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b3X()
r=c4.jV(c6,x)
q=c7<0
p=!q
o=!p||w<0?r:c4.jV(c7,w)
n=q?r:c4.jV(c6,w)
m=w<0
l=m||c8>=c4.gbZ(0)?r:c4.jV(c8,w)
k=c9>=c4.gbZ(0)||m?r:c4.jV(c9,w)
j=c5.$5(t,o.gaA(o),n.gaA(n),l.gaA(l),k.gaA(k))
i=c5.$5(t,o.gaN(),n.gaN(),l.gaN(),k.gaN())
h=c5.$5(t,o.gaO(o),n.gaO(n),l.gaO(l),k.gaO(k))
g=c5.$5(t,o.gaL(o),n.gaL(n),l.gaL(l),k.gaL(k))
f=q?r:c4.jV(c7,x)
e=c8>=c4.gbZ(0)?r:c4.jV(c8,x)
d=c9>=c4.gbZ(0)?r:c4.jV(c9,x)
a0=c5.$5(t,f.gaA(f),r.gaA(r),e.gaA(e),d.gaA(d))
a1=c5.$5(t,f.gaN(),r.gaN(),e.gaN(),d.gaN())
a2=c5.$5(t,f.gaO(f),r.gaO(r),e.gaO(e),d.gaO(d))
a3=c5.$5(t,f.gaL(f),r.gaL(r),e.gaL(e),d.gaL(d))
a4=!p||v>=c4.gbx(0)?r:c4.jV(c7,v)
a5=v>=c4.gbx(0)?r:c4.jV(c6,v)
a6=c8>=c4.gbZ(0)||v>=c4.gbx(0)?r:c4.jV(c8,v)
a7=c9>=c4.gbZ(0)||v>=c4.gbx(0)?r:c4.jV(c9,v)
a8=c5.$5(t,a4.gaA(a4),a5.gaA(a5),a6.gaA(a6),a7.gaA(a7))
a9=c5.$5(t,a4.gaN(),a5.gaN(),a6.gaN(),a7.gaN())
b0=c5.$5(t,a4.gaO(a4),a5.gaO(a5),a6.gaO(a6),a7.gaO(a7))
b1=c5.$5(t,a4.gaL(a4),a5.gaL(a5),a6.gaL(a6),a7.gaL(a7))
b2=!p||u>=c4.gbx(0)?r:c4.jV(c7,u)
b3=u>=c4.gbx(0)?r:c4.jV(c6,u)
b4=c8>=c4.gbZ(0)||u>=c4.gbx(0)?r:c4.jV(c8,u)
b5=c9>=c4.gbZ(0)||u>=c4.gbx(0)?r:c4.jV(c9,u)
b6=c5.$5(t,b2.gaA(b2),b3.gaA(b3),b4.gaA(b4),b5.gaA(b5))
b7=c5.$5(t,b2.gaN(),b3.gaN(),b4.gaN(),b5.gaN())
b8=c5.$5(t,b2.gaO(b2),b3.gaO(b3),b4.gaO(b4),b5.gaO(b5))
b9=c5.$5(t,b2.gaL(b2),b3.gaL(b3),b4.gaL(b4),b5.gaL(b5))
c0=c5.$5(s,j,a0,a8,b6)
c1=c5.$5(s,i,a1,a9,b7)
c2=c5.$5(s,h,a2,b0,b8)
c3=c5.$5(s,g,a3,b1,b9)
return c4.n6(D.k.J(c0),D.k.J(c1),D.k.J(c2),D.k.J(c3))},
ud(d,e,f){var x
if(y.C.b(f))if(f.geQ(f).geK()!=null)if(this.gp6()){x=this.a
if(x!=null)x.eW(d,e,f.ge2(f),0,0)
return}x=this.a
if(x!=null)x.jX(d,e,f.gaA(f),f.gaN(),f.gaO(f),f.gaL(f))},
gci(){var x=this.a
x=x==null?null:x.gci()
return x==null?0:x},
mJ(d,e){var x=this.a
return x==null?null:x.mJ(0,e)},
aw(d){return this.mJ(0,null)},
a0w(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdw()
if(a6==null)a6=a2.goe()
x=B.a_v.h(0,a4)
w=!1
if(a4===a2.gdw())if(a6===a2.goe()){v=a2.a
w=(v==null?a3:v.geK())==null}if(w)return A.CH(a2,!1,!1)
for(w=a2.gjc(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a6)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Yv(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.ZH(l,k,new Uint8Array(m.subarray(0,C.vw(0,a3,m.length))))}l=q.w
k=q.r
j=A.ik(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aK,n,!1)
p=q.d
j.d=p!=null?C.ki(p,u,u):a3
if(s!=null)s.mD(j)
else s=j
p=j.a
i=p==null?a3:p.geK()
p=j.a
p=p==null?a3:p.geK()
h=p==null?a3:p.gdw()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fd()
for(p=j.a,p=p.ga9(p),e=a3,d=0;p.A();){a0=p.gU(p)
a1=A.cTI(D.k.eE(f.ghV()*255),D.k.eE(f.ghL()*255),D.k.eE(f.ghS()*255),0)
if(g.aI(0,a1)){o=g.h(0,a1)
o.toString
a0.se2(0,o)}else{g.m(0,a1,d)
a0.se2(0,d)
e=A.qo(f,x,h,a6,e)
i.oo(d,e.gaA(e),e.gaN(),e.gaO(e));++d}f.A()}}else{f=p==null?a3:p.dX(0,0,a3)
if(f==null)f=new A.fd()
for(p=j.a,p=p.ga9(p);p.A();){A.qo(f,x,a3,a3,p.gU(p))
f.A()}}if(a5)break}s.toString
return s},
mL(d){return this.a0w(d,!1,null)},
a0u(d){return this.a0w(null,!1,d)},
b8u(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dl(d,d.r,d.e,C.G(d).i("dl<1>"));x.A();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aLk(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cU?w:256
return new A.uE(new Uint8Array(x*f),x,f)
case 4:x=d===B.cU?w:256
return new A.aqd(new Uint16Array(x*f),x,f)
case 5:x=d===B.cU?w:256
return new A.a0V(new Uint32Array(x*f),x,f)
case 6:x=d===B.cU?w:256
return new A.aqb(new Int8Array(x*f),x,f)
case 7:x=d===B.cU?w:256
return new A.aq9(new Int16Array(x*f),x,f)
case 8:x=d===B.cU?w:256
return new A.aqa(new Int32Array(x*f),x,f)
case 9:x=d===B.cU?w:256
return new A.aq6(new Uint16Array(x*f),x,f)
case 10:x=d===B.cU?w:256
return new A.aq7(new Float32Array(x*f),x,f)
case 11:x=d===B.cU?w:256
return new A.aq8(new Float64Array(x*f),x,f)}}}
A.mH.prototype={
geK(){return null}}
A.Pt.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cy(w))
return new A.Pt(w,x.a,x.b,x.c)},
gdw(){return B.hh},
gal(d){return D.dy.gal(this.d)},
glY(){return 16},
gpf(){return this.a*this.c*2},
ga9(d){return A.cAL(this)},
ol(d,e,f,g,h){return A.uJ(A.cAL(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gci(){return 1},
gqb(){return!0},
n6(d,e,f,g){var x=new Uint16Array(4),w=new A.NO(x)
x[0]=A.hr(d)
x[1]=A.hr(e)
x[2]=A.hr(f)
x[3]=A.hr(g)
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JE)||f.d!==this)f=A.cAL(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=A.hr(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hr(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hr(g)
if(x>2)v[w+2]=A.hr(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hr(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hr(g)
if(x>2){v[w+2]=A.hr(h)
if(x>3)v[w+3]=A.hr(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.Pu.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cy(w))
return new A.Pu(w,x.a,x.b,x.c)},
gdw(){return B.hX},
gal(d){return D.hp.gal(this.d)},
glY(){return 32},
ga9(d){return A.cAM(this)},
ol(d,e,f,g,h){return A.uJ(A.cAM(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gci(){return 1},
gpf(){return this.a*this.c*4},
gqb(){return!0},
n6(d,e,f,g){var x=new Float32Array(4),w=new A.NP(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JF)||f.d!==this)f=A.cAM(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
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
mJ(d,e){}}
A.ZN.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cy(w))
return new A.ZN(w,x.a,x.b,x.c)},
gdw(){return B.iY},
gal(d){return D.hq.gal(this.d)},
gv(d){return this.d.byteLength},
glY(){return 64},
ga9(d){return A.cAN(this)},
ol(d,e,f,g,h){return A.uJ(A.cAN(this),e,f,g,h)},
gci(){return 1},
gpf(){return this.a*this.c*8},
gqb(){return!0},
n6(d,e,f,g){var x=new Float64Array(4),w=new A.NQ(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JG)||f.d!==this)f=A.cAN(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=f},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d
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
mJ(d,e){}}
A.ZO.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cy(w))
return new A.ZO(w,x.a,x.b,x.c)},
gdw(){return B.j_},
gal(d){return D.js.gal(this.d)},
ga9(d){return A.cAO(this)},
ol(d,e,f,g,h){return A.uJ(A.cAO(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gci(){return 32767},
gqb(){return!0},
glY(){return 16},
gpf(){return this.a*this.c*2},
n6(d,e,f,g){var x=D.k.J(d),w=D.k.J(e),v=D.k.J(f),u=D.k.J(g),t=new Int16Array(4),s=new A.NR(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JH)||f.d!==this)f=A.cAO(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.J(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2)v[w+2]=D.k.J(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2){v[w+2]=D.k.J(h)
if(x>3)v[w+3]=D.k.J(i)}}},
j(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.ZP.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cy(w))
return new A.ZP(w,x.a,x.b,x.c)},
gdw(){return B.j0},
gal(d){return D.de.gal(this.d)},
glY(){return 32},
gpf(){return this.a*this.c*4},
ga9(d){return A.cAP(this)},
ol(d,e,f,g,h){return A.uJ(A.cAP(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gci(){return 2147483647},
gqb(){return!0},
n6(d,e,f,g){var x=D.k.J(d),w=D.k.J(e),v=D.k.J(f),u=D.k.J(g),t=new Int32Array(4),s=new A.NS(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JI)||f.d!==this)f=A.cAP(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.J(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2)v[w+2]=D.k.J(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2){v[w+2]=D.k.J(h)
if(x>3)v[w+3]=D.k.J(i)}}},
j(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.ZQ.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cy(w))
return new A.ZQ(w,x.a,x.b,x.c)},
gdw(){return B.iZ},
gal(d){return D.jt.gal(this.d)},
gpf(){return this.a*this.c},
ga9(d){return A.cAQ(this)},
ol(d,e,f,g,h){return A.uJ(A.cAQ(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gci(){return 127},
gqb(){return!0},
glY(){return 8},
n6(d,e,f,g){var x=D.k.J(d),w=D.k.J(e),v=D.k.J(f),u=D.k.J(g),t=new Int8Array(4),s=new A.NT(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JJ)||f.d!==this)f=A.cAQ(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.J(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2)v[w+2]=D.k.J(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2){v[w+2]=D.k.J(h)
if(x>3)v[w+3]=D.k.J(i)}}},
j(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.Pv.prototype={
bof(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.co()
this.d=x},
pN(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cy(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Pv(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.eL},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gci(){var x=this.f
x=x==null?null:x.gci()
return x==null?1:x},
gqb(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glY(){return 1},
ga9(d){return A.a1k(this)},
ol(d,e,f,g,h){return A.uJ(A.a1k(this),e,f,g,h)},
n6(d,e,f,g){var x=new A.NV(4,0)
x.hN(D.k.J(d),D.k.J(e),D.k.J(f),D.k.J(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JK)||f.f!==this)f=A.a1k(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1k(w):x).h2(0,d,e)
w.r.k0(0,f)},
eW(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1k(w):x).h2(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1k(w):x).h2(0,d,e)
w.r.hN(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
gpf(){return this.e},
geK(){return this.f}}
A.Pw.prototype={
pN(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cy(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Pw(v,x,w.a,w.b,w.c)},
gdw(){return B.cU},
gal(d){return D.dy.gal(this.d)},
glY(){return 16},
gci(){var x=this.e
x=x==null?null:x.gci()
return x==null?65535:x},
gpf(){return this.a*this.c*2},
ga9(d){return A.cAR(this)},
ol(d,e,f,g,h){return A.uJ(A.cAR(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gqb(){return!0},
n6(d,e,f,g){var x=D.k.J(d),w=D.k.J(e),v=D.k.J(f),u=D.k.J(g),t=new Uint16Array(4),s=new A.NW(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JL)||f.d!==this)f=A.cAR(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.J(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2)v[w+2]=D.k.J(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2){v[w+2]=D.k.J(h)
if(x>3)v[w+3]=D.k.J(i)}}},
j(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
geK(){return this.e}}
A.Px.prototype={
bog(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.co()
this.d=x},
pN(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cy(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Px(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fd},
glY(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a1l(this)},
ol(d,e,f,g,h){return A.uJ(A.a1l(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gci(){var x=this.f
x=x==null?null:x.gci()
return x==null?3:x},
gqb(){return!1},
n6(d,e,f,g){var x=new A.NX(4,0)
x.hN(D.k.J(d),D.k.J(e),D.k.J(f),D.k.J(g))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JM)||f.f!==this)f=A.a1l(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1l(w):x).h2(0,d,e)
w.r.k5(0,f)},
eW(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1l(w):x).h2(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1l(w):x).h2(0,d,e)
w.r.hN(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
gpf(){return this.e},
geK(){return this.f}}
A.Py.prototype={
pN(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cy(w))
return new A.Py(w,x.a,x.b,x.c)},
gdw(){return B.hY},
gal(d){return D.ct.gal(this.d)},
gpf(){return this.a*this.c*4},
glY(){return 32},
gci(){return 4294967295},
ga9(d){return A.cAS(this)},
ol(d,e,f,g,h){return A.uJ(A.cAS(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gqb(){return!0},
n6(d,e,f,g){var x=D.k.J(d),w=D.k.J(e),v=D.k.J(f),u=D.k.J(g),t=new Uint32Array(4),s=new A.NY(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JN)||f.d!==this)f=A.cAS(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.J(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2)v[w+2]=D.k.J(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2){v[w+2]=D.k.J(h)
if(x>3)v[w+3]=D.k.J(i)}}},
j(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){}}
A.Pz.prototype={
boh(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.co()
this.d=x},
pN(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cy(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Pz(v,w.e,x,w.a,w.b,w.c)},
gdw(){return B.fe},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a1m(this)},
ol(d,e,f,g,h){return A.uJ(A.a1m(this),e,f,g,h)},
gv(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gci(){var x=this.f
x=x==null?null:x.gci()
return x==null?15:x},
gqb(){return!1},
glY(){return 4},
n6(d,e,f,g){var x=D.k.J(d),w=D.k.J(e),v=D.k.J(f),u=D.k.J(g),t=new A.NZ(4,new Uint8Array(2))
t.hN(x,w,v,u)
x=t
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JO)||f.e!==this)f=A.a1m(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1m(w):x).h2(0,d,e)
w.r.k6(0,f)},
eW(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1m(w):x).h2(0,d,e)
w.r.jY(f,g,h)},
jX(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a1m(w):x).h2(0,d,e)
w.r.hN(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){},
gpf(){return this.e},
geK(){return this.f}}
A.PA.prototype={
pN(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cy(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.PA(v,x,w.a,w.b,w.c)},
gdw(){return B.aK},
gal(d){return D.T.gal(this.d)},
gpf(){return this.a*this.c},
glY(){return 8},
ga9(d){return A.bdE(this)},
ol(d,e,f,g,h){return A.uJ(A.bdE(this),e,f,g,h)},
gv(d){return this.d.byteLength},
gci(){var x=this.e
x=x==null?null:x.gci()
return x==null?255:x},
gqb(){return!1},
n6(d,e,f,g){var x=A.d0j(D.k.J(D.k.av(d,0,255)),D.k.J(D.k.av(e,0,255)),D.k.J(D.k.av(f,0,255)),D.k.J(D.k.av(g,0,255)))
return x},
dX(d,e,f){if(f==null||!(f instanceof A.JP)||f.d!==this)f=A.bdE(this)
f.h2(0,d,e)
return f},
n8(d,e){return this.dX(d,e,null)},
lN(d,e,f){var x=this.c,w=this.d,v=D.k.J(f)
w.$flags&2&&C.I(w)
w[e*(this.a*x)+d*x]=v},
eW(d,e,f,g,h){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2)v[w+2]=D.k.J(h)}},
jX(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.k.J(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=D.k.J(g)
if(x>2){v[w+2]=D.k.J(h)
if(x>3)v[w+3]=D.k.J(i)}}},
j(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
mJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qo(e,l,B.aK,l,l),j=m.c
if(j===1){x=k==null?0:D.i.av(C.cg(k.gaA(k)),0,255)
j=m.d
D.T.iv(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.av(C.cg(k.gaA(k)),0,255)
w=j?0:D.i.av(C.cg(k.gaN()),0,255)
v=J.cGf(D.T.gal(m.d),0,null)
D.dy.iv(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.av(C.cg(k.gaA(k)),0,255)
w=j?0:D.i.av(C.cg(k.gaN()),0,255)
u=j?0:D.i.av(C.cg(k.gaO(k)),0,255)
t=j?0:D.i.av(C.cg(k.gaL(k)),0,255)
s=J.pj(D.T.gal(m.d),0,null)
D.ct.iv(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.av(C.cg(k.gaA(k)),0,255)
w=j?0:D.i.av(C.cg(k.gaN()),0,255)
u=j?0:D.i.av(C.cg(k.gaO(k)),0,255)
for(r=A.bdE(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.A();){if(q){o=r.c
n=D.k.J(D.i.av(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saN(w)
r.saO(0,u)}}},
geK(){return this.e}}
A.am8.prototype={
M(){return"Interpolation."+this.b}}
A.bcw.prototype={}
A.aq6.prototype={
ea(d){return new A.aq6(new Uint16Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.dy.gal(this.c)},
gdw(){return B.hh},
gci(){return 1},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hr(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hr(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hr(f)
if(v>2)x[d+2]=A.hr(g)}},
oj(d,e,f){var x,w=this.b
if(f<w){w=this.c[e*w+f]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
mp(d){var x=this.c[d*this.b],w=$.ii
return(w!=null?w:A.j9())[x]},
mn(d){var x,w=this.b
if(w<2)return 0
w=this.c[d*w+1]
x=$.ii
return(x!=null?x:A.j9())[w]},
mm(d){var x,w=this.b
if(w<3)return 0
w=this.c[d*w+2]
x=$.ii
return(x!=null?x:A.j9())[w]},
nC(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.ii
return(x!=null?x:A.j9())[w]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aq7.prototype={
ea(d){return new A.aq7(new Float32Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.hp.gal(this.c)},
gdw(){return B.hX},
gci(){return 1},
ew(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oo(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aq8.prototype={
ea(d){return new A.aq8(new Float64Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.hq.gal(this.c)},
gdw(){return B.iY},
gci(){return 1},
ew(d,e,f,g){var x,w=this.b
if(f<w){x=this.c
x.$flags&2&&C.I(x)
x[e*w+f]=g}},
oo(d,e,f,g){var x,w=this.b
d*=w
x=this.c
x.$flags&2&&C.I(x)
x[d]=e
if(w>1){x[d+1]=f
if(w>2)x[d+2]=g}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aq9.prototype={
ea(d){return new A.aq9(new Int16Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.js.gal(this.c)},
gdw(){return B.j_},
gci(){return 32767},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.J(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.J(f)
if(v>2)x[d+2]=D.k.J(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqa.prototype={
ea(d){return new A.aqa(new Int32Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.de.gal(this.c)},
gdw(){return B.j0},
gci(){return 2147483647},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.J(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.J(f)
if(v>2)x[d+2]=D.k.J(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqb.prototype={
ea(d){return new A.aqb(new Int8Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.jt.gal(this.c)},
gdw(){return B.iZ},
gci(){return 127},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.J(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.J(f)
if(v>2)x[d+2]=D.k.J(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.aqd.prototype={
ea(d){return new A.aqd(new Uint16Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.dy.gal(this.c)},
gdw(){return B.cU},
gci(){return 65535},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.J(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.J(f)
if(v>2)x[d+2]=D.k.J(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.a0V.prototype={
ea(d){return new A.a0V(new Uint32Array(C.cy(this.c)),this.a,this.b)},
gal(d){return D.ct.gal(this.c)},
gdw(){return B.hY},
gci(){return 4294967295},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.J(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.J(f)
if(v>2)x[d+2]=D.k.J(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){return this.c[d*this.b]},
mn(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mm(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nC(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.uE.prototype={
ea(d){return A.cLz(this)},
gal(d){return D.T.gal(this.c)},
gdw(){return B.aK},
gci(){return 255},
ew(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.J(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.J(f)
if(v>2)x[d+2]=D.k.J(g)}},
Ly(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.J(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.J(f)
if(v>2){x[d+2]=D.i.J(g)
if(v>3)x[d+3]=D.i.J(h)}}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
mp(d){var x
d*=this.b
x=this.c
if(d>=x.length)return 0
return x[d]},
mn(d){var x=this.b
if(x<2)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+1]},
mm(d){var x=this.b
if(x<3)return 0
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+2]},
nC(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rP(d,e){return this.ew(0,d,0,e)},
rO(d,e){return this.ew(0,d,1,e)},
rN(d,e){return this.ew(0,d,2,e)},
rM(d,e){return this.ew(0,d,3,e)}}
A.JE.prototype={
ea(d){var x=this
return new A.JE(x.a,x.b,x.c,x.d)},
gdw(){return B.hh},
gv(d){return this.d.c},
geK(){return null},
gci(){return 1},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hr(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hr(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x,w=this.d
if(w.c>1){w=w.d[this.c+1]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=A.hr(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaO(d){var x,w=this.d
if(w.c>2){w=w.d[this.c+2]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=A.hr(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x,w=this.d
if(w.c>3){w=w.d[this.c+3]
x=$.ii
w=(x!=null?x:A.j9())[w]}else w=0
return w},
saL(d,e){var x,w,v,u=this.d
if(u.c>3){x=this.gaN()
u=u.d
w=this.c
v=A.hr(x)
u.$flags&2&&C.I(u)
u[w+3]=v}},
ghV(){return this.gaA(0)/1},
shV(d){this.saA(0,d)},
ghL(){return this.gaN()/1},
shL(d){this.saN(d)},
ghS(){return this.gaO(0)/1},
shS(d){this.saO(0,d)},
ghZ(){return this.gaL(0)/1},
shZ(d){this.saL(0,d)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
if(x.d.c>0){x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))}},
jY(d,e,f){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hr(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hr(e)
if(t>2)u[v.c+2]=A.hr(f)}}},
hN(d,e,f,g){var x,w,v=this,u=v.d,t=u.c
if(t>0){u=u.d
x=v.c
w=A.hr(d)
u.$flags&2&&C.I(u)
u[x]=w
if(t>1){u[v.c+1]=A.hr(e)
if(t>2){u[v.c+2]=A.hr(f)
if(t>3)u[v.c+3]=A.hr(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JE){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JF.prototype={
ea(d){var x=this
return new A.JF(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geK(){return null},
gci(){return 1},
gdw(){return B.hX},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x]=e}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w=this.d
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
ghL(){return this.gaN()/1},
shL(d){this.saN(d)},
ghS(){return this.gaO(0)/1},
shS(d){this.saO(0,d)},
ghZ(){return this.gaL(0)/1},
shZ(d){this.saL(0,d)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hN(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JF){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JG.prototype={
ea(d){var x=this
return new A.JG(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geK(){return null},
gci(){return 1},
gdw(){return B.iY},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x]=e}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w=this.d
if(w.c>1){w=w.d
x=this.c
w.$flags&2&&C.I(w)
w[x+1]=d}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w=this.d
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
ghL(){return this.gaN()/1},
shL(d){this.saN(d)},
ghS(){return this.gaO(0)/1},
shS(d){this.saO(0,d)},
ghZ(){return this.gaL(0)/1},
shZ(d){this.saL(0,d)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2)w[v+2]=f}},
hN(d,e,f,g){var x=this.d,w=x.d,v=this.c
w.$flags&2&&C.I(w)
w[v]=d
x=x.c
if(x>1){w[v+1]=e
if(x>2){w[v+2]=f
if(x>3)w[v+3]=g}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JG){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JH.prototype={
ea(d){var x=this
return new A.JH(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geK(){return null},
gci(){return 32767},
gdw(){return B.j_},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
w=D.k.J(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaA(0)/32767},
shV(d){this.saA(0,d*32767)},
ghL(){return this.gaN()/32767},
shL(d){this.saN(d*32767)},
ghS(){return this.gaO(0)/32767},
shS(d){this.saO(0,d*32767)},
ghZ(){return this.gaL(0)/32767},
shZ(d){this.saL(0,d*32767)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.J(e)
if(u>2)v[x+2]=D.i.J(f)}}},
hN(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.J(e)
if(u>2){v[x+2]=D.k.J(f)
if(u>3)v[x+3]=D.k.J(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JH){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JI.prototype={
ea(d){var x=this
return new A.JI(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geK(){return null},
gci(){return 2147483647},
gdw(){return B.j0},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
w=D.k.J(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaA(0)/2147483647},
shV(d){this.saA(0,d*2147483647)},
ghL(){return this.gaN()/2147483647},
shL(d){this.saN(d*2147483647)},
ghS(){return this.gaO(0)/2147483647},
shS(d){this.saO(0,d*2147483647)},
ghZ(){return this.gaL(0)/2147483647},
shZ(d){this.saL(0,d*2147483647)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.J(e)
if(u>2)v[x+2]=D.i.J(f)}}},
hN(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.J(e)
if(u>2){v[x+2]=D.k.J(f)
if(u>3)v[x+3]=D.k.J(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JI){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JJ.prototype={
ea(d){var x=this
return new A.JJ(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geK(){return null},
gci(){return 127},
gdw(){return B.iZ},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
w=D.k.J(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaA(0)/127},
shV(d){this.saA(0,d*127)},
ghL(){return this.gaN()/127},
shL(d){this.saN(d*127)},
ghS(){return this.gaO(0)/127},
shS(d){this.saO(0,d*127)},
ghZ(){return this.gaL(0)/127},
shZ(d){this.saL(0,d*127)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.J(e)
if(u>2)v[x+2]=D.i.J(f)}}},
hN(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.J(e)
if(u>2){v[x+2]=D.k.J(f)
if(u>3)v[x+3]=D.k.J(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JJ){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.bdD.prototype={
A(){var x=this,w=x.a
if(w.gig(w)+1>x.d){w.h2(0,x.b,w.giz(w)+1)
return w.giz(w)<=x.e}return w.A()},
gU(d){return this.a}}
A.JK.prototype={
ea(d){var x=this
return new A.JK(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gci(){return this.f.gci()},
gdw(){return B.eL},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
YC(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fV(x[w],v)&1},
oz(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.YC(0,d):0
else x=w.oj(0,this.YC(0,0),d)
return x},
k0(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.av(D.k.J(e),0,1)
s=B.b95[w]
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oz(e)},
m(d,e,f){return this.k0(e,f)},
ge2(d){return this.YC(0,0)},
se2(d,e){this.k0(0,e)},
gaA(d){return this.oz(0)},
saA(d,e){this.k0(0,e)},
gaN(){return this.oz(1)},
saN(d){this.k0(1,d)},
gaO(d){return this.oz(2)},
saO(d,e){this.k0(2,e)},
gaL(d){return this.oz(3)},
saL(d,e){this.k0(3,e)},
ghV(){return this.oz(0)/this.f.gci()},
shV(d){this.k0(0,d*this.f.gci())},
ghL(){return this.oz(1)/this.f.gci()},
shL(d){this.k0(1,d*this.f.gci())},
ghS(){return this.oz(2)/this.f.gci()},
shS(d){this.k0(2,d*this.f.gci())},
ghZ(){return this.oz(3)/this.f.gci()},
shZ(d){this.k0(3,d*this.f.gci())},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.k0(0,e.gaA(e))
x.k0(1,e.gaN())
x.k0(2,e.gaO(e))
x.k0(3,e.gaL(e))},
jY(d,e,f){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2)x.k0(2,f)}}},
hN(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k0(0,d)
if(w>1){x.k0(1,e)
if(w>2){x.k0(2,f)
if(w>3)x.k0(3,g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JK){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.oz(0)!==x.h(e,0))return!1
if(v>1){if(u.oz(1)!==x.h(e,1))return!1
if(v>2){if(u.oz(2)!==x.h(e,2))return!1
if(v>3)if(u.oz(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.f}}
A.JL.prototype={
ea(d){var x=this
return new A.JL(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gci(){return this.d.gci()},
gdw(){return B.cU},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
c1(d,e){var x=this.d,w=x.e
if(w!=null)x=w.oj(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c1(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.J(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mp(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x=this.d,w=x.e
if(w==null)x=x.c>1?x.d[this.c+1]:0
else x=w.mn(x.d[this.c])
return x},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaO(d){var x=this.d,w=x.e
if(w==null)x=x.c>2?x.d[this.c+2]:0
else x=w.mm(x.d[this.c])
return x},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d,w=x.e
if(w==null)x=x.c>3?x.d[this.c+3]:0
else x=w.nC(x.d[this.c])
return x},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaA(0)/this.d.gci()},
shV(d){this.saA(0,d*this.d.gci())},
ghL(){return this.gaN()/this.d.gci()},
shL(d){this.saN(d*this.d.gci())},
ghS(){return this.gaO(0)/this.d.gci()},
shS(d){this.saO(0,d*this.d.gci())},
ghZ(){return this.gaL(0)/this.d.gci()},
shZ(d){this.saL(0,d*this.d.gci())},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.J(e)
if(u>2)v[x+2]=D.i.J(f)}}},
hN(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.J(e)
if(u>2){v[x+2]=D.k.J(f)
if(u>3)v[x+3]=D.k.J(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JL){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.c1(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c1(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c1(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c1(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JM.prototype={
ea(d){var x=this
return new A.JM(x.a,x.b,x.c,x.d,x.e,x.f)},
gv(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gci(){return this.f.gci()},
gdw(){return B.fd},
gakJ(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gakJ()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gakJ()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
YD(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fV(x[w],v)&3},
oA(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.YD(0,d):0
else x=w.oj(0,this.YD(0,0),d)
return x},
k5(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.av(D.k.J(e),0,3)
s=B.aEh[D.i.Y(w,1)]
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oA(e)},
m(d,e,f){return this.k5(e,f)},
ge2(d){return this.YD(0,0)},
se2(d,e){this.k5(0,e)},
gaA(d){return this.oA(0)},
saA(d,e){this.k5(0,e)},
gaN(){return this.oA(1)},
saN(d){this.k5(1,d)},
gaO(d){return this.oA(2)},
saO(d,e){this.k5(2,e)},
gaL(d){return this.oA(3)},
saL(d,e){this.k5(3,e)},
ghV(){return this.oA(0)/this.f.gci()},
shV(d){this.k5(0,d*this.f.gci())},
ghL(){return this.oA(1)/this.f.gci()},
shL(d){this.k5(1,d*this.f.gci())},
ghS(){return this.oA(2)/this.f.gci()},
shS(d){this.k5(2,d*this.f.gci())},
ghZ(){return this.oA(3)/this.f.gci()},
shZ(d){this.k5(3,d*this.f.gci())},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.k5(0,e.gaA(e))
x.k5(1,e.gaN())
x.k5(2,e.gaO(e))
x.k5(3,e.gaL(e))},
jY(d,e,f){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2)x.k5(2,f)}}},
hN(d,e,f,g){var x=this,w=x.f.c
if(w>0){x.k5(0,d)
if(w>1){x.k5(1,e)
if(w>2){x.k5(2,f)
if(w>3)x.k5(3,g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JM){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.oA(0)!==x.h(e,0))return!1
if(v>1){if(u.oA(1)!==x.h(e,1))return!1
if(v>2){if(u.oA(2)!==x.h(e,2))return!1
if(v>3)if(u.oA(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.f}}
A.JN.prototype={
ea(d){var x=this
return new A.JN(x.a,x.b,x.c,x.d)},
gv(d){return this.d.c},
geK(){return null},
gci(){return 4294967295},
gdw(){return B.hY},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
w=D.k.J(f)
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.gaA(0)},
se2(d,e){this.saA(0,e)},
gaA(d){var x=this.d
return x.c>0?x.d[this.c]:0},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x=this.d
return x.c>1?x.d[this.c+1]:0},
saN(d){var x,w,v=this.d
if(v.c>1){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x+1]=w}},
gaO(d){var x=this.d
return x.c>2?x.d[this.c+2]:0},
saO(d,e){var x,w,v=this.d
if(v.c>2){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+2]=w}},
gaL(d){var x=this.d
return x.c>3?x.d[this.c+3]:0},
saL(d,e){var x,w,v=this.d
if(v.c>3){v=v.d
x=this.c
w=D.k.J(e)
v.$flags&2&&C.I(v)
v[x+3]=w}},
ghV(){return this.gaA(0)/4294967295},
shV(d){this.saA(0,d*4294967295)},
ghL(){return this.gaN()/4294967295},
shL(d){this.saN(d*4294967295)},
ghS(){return this.gaO(0)/4294967295},
shS(d){this.saO(0,d*4294967295)},
ghZ(){return this.gaL(0)/4294967295},
shZ(d){this.saL(0,d*4294967295)},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.J(e)
if(u>2)v[x+2]=D.i.J(f)}}},
hN(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.J(e)
if(u>2){v[x+2]=D.k.J(f)
if(u>3)v[x+3]=D.k.J(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JN){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=J.ar(e)
w=u.d
v=w.c
if(x.gv(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.JO.prototype={
ea(d){var x=this
return new A.JO(x.a,x.b,x.c,x.d,x.e)},
gv(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.e.f},
gci(){return this.e.gci()},
gdw(){return B.fe},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v,u=this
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
YE(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fV(x[w],v)&15},
oB(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.YE(0,d):0
else x=w.oj(0,this.YE(0,0),d)
return x},
k6(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&C.a()
u=v[x]
t=D.i.av(D.k.J(e),0,15)
s=w===4?15:240
v=D.i.eB(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oB(e)},
m(d,e,f){return this.k6(e,f)},
ge2(d){return this.YE(0,0)},
se2(d,e){this.k6(0,e)},
gaA(d){return this.oB(0)},
saA(d,e){this.k6(0,e)},
gaN(){return this.oB(1)},
saN(d){this.k6(1,d)},
gaO(d){return this.oB(2)},
saO(d,e){this.k6(2,e)},
gaL(d){return this.oB(3)},
saL(d,e){this.k6(3,e)},
ghV(){return this.oB(0)/this.e.gci()},
shV(d){this.k6(0,d*this.e.gci())},
ghL(){return this.oB(1)/this.e.gci()},
shL(d){this.k6(1,d*this.e.gci())},
ghS(){return this.oB(2)/this.e.gci()},
shS(d){this.k6(2,d*this.e.gci())},
ghZ(){return this.oB(3)/this.e.gci()},
shZ(d){this.k6(3,d*this.e.gci())},
gjf(){return A.k5(this)},
hM(d,e){var x=this
x.k6(0,e.gaA(e))
x.k6(1,e.gaN())
x.k6(2,e.gaO(e))
x.k6(3,e.gaL(e))},
jY(d,e,f){var x=this,w=x.e.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2)x.k6(2,f)}}},
hN(d,e,f,g){var x=this,w=x.e.c
if(w>0){x.k6(0,d)
if(w>1){x.k6(1,e)
if(w>2){x.k6(2,f)
if(w>3)x.k6(3,g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JO){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){v=u.e.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.oB(0)!==x.h(e,0))return!1
if(v>1){if(u.oB(1)!==x.h(e,1))return!1
if(v>2){if(u.oB(2)!==x.h(e,2))return!1
if(v>3)if(u.oB(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.e}}
A.JP.prototype={
ea(d){var x=this
return new A.JP(x.a,x.b,x.c,x.d)},
gv(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gci(){return this.d.gci()},
gdw(){return B.aK},
gig(d){return this.a},
giz(d){return this.b},
h2(d,e,f){var x,w,v=this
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
c1(d,e){var x=this.d,w=x.e
if(w!=null)x=w.oj(0,x.d[this.c],e)
else x=e<x.c?x.d[this.c+e]:0
return x},
h(d,e){return this.c1(0,e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.k.J(D.k.av(f,0,255))
v.$flags&2&&C.I(v)
v[x+e]=w}},
ge2(d){return this.d.d[this.c]},
se2(d,e){var x=this.d.d,w=this.c,v=D.k.J(D.k.av(e,0,255))
x.$flags&2&&C.I(x)
x[w]=v},
gaA(d){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.mp(x.d[this.c])
return x},
saA(d,e){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.k.J(D.k.av(e,0,255))
v.$flags&2&&C.I(v)
v[x]=w}},
gaN(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.mn(w.d[x.c])
return w},
saN(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.J(D.k.av(d,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.k.J(D.k.av(d,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}},
gaO(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.mm(w.d[x.c])
return w},
saO(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.J(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.k.J(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v+2]=x}},
gaL(d){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.nC(w.d[x.c])
return w},
saL(d,e){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.k.J(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.k.J(D.k.av(e,0,255))
w.$flags&2&&C.I(w)
w[v+3]=x}},
ghV(){return this.gaA(0)/this.d.gci()},
shV(d){this.saA(0,d*this.d.gci())},
ghL(){return this.gaN()/this.d.gci()},
shL(d){this.saN(d*this.d.gci())},
ghS(){return this.gaO(0)/this.d.gci()},
shS(d){this.saO(0,d*this.d.gci())},
ghZ(){return this.gaL(0)/this.d.gci()},
shZ(d){this.saL(0,d*this.d.gci())},
gjf(){return this.d.c===2?this.gaA(0):A.k5(this)},
hM(d,e){var x=this
if(x.d.e!=null)x.se2(0,e.ge2(e))
else{x.saA(0,e.gaA(e))
x.saN(e.gaN())
x.saO(0,e.gaO(e))
x.saL(0,e.gaL(e))}},
jY(d,e,f){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.i.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.i.J(e)
if(u>2)v[x+2]=D.i.J(f)}}},
hN(d,e,f,g){var x,w,v=this.d,u=v.c
if(u>0){v=v.d
x=this.c
w=D.k.J(d)
v.$flags&2&&C.I(v)
v[x]=w
if(u>1){v[x+1]=D.k.J(e)
if(u>2){v[x+2]=D.k.J(f)
if(u>3)v[x+3]=D.k.J(g)}}}},
ga9(d){return new A.iv(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.JP){x=C.a3(u,C.G(u).i("C.E"))
x=C.bd(x)
w=C.a3(e,C.G(e).i("C.E"))
return x===C.bd(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ar(e)
if(x.gv(e)!==v)return!1
if(u.c1(0,0)!==x.h(e,0))return!1
if(v>1){if(u.c1(0,1)!==x.h(e,1))return!1
if(v>2){if(u.c1(0,2)!==x.h(e,2))return!1
if(v>3)if(u.c1(0,3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.a3(this,C.G(this).i("C.E"))
return C.bd(x)},
mL(d){return A.qo(this,null,d,null,null)},
$iei:1,
$iec:1,
geQ(d){return this.d}}
A.fd.prototype={
ea(d){return new A.fd()},
geQ(d){return $.cVv()},
gig(d){return 0},
giz(d){return 0},
gv(d){return 0},
gci(){return 0},
gdw(){return B.aK},
geK(){return null},
h(d,e){return 0},
m(d,e,f){},
ge2(d){return 0},
se2(d,e){},
gaA(d){return 0},
saA(d,e){},
gaN(){return 0},
saN(d){},
gaO(d){return 0},
saO(d,e){},
gaL(d){return 0},
saL(d,e){},
ghV(){return 0},
shV(d){},
ghL(){return 0},
shL(d){},
ghS(){return 0},
shS(d){},
ghZ(){return 0},
shZ(d){},
gjf(){return 0},
hM(d,e){},
jY(d,e,f){},
hN(d,e,f,g){},
h2(d,e,f){},
gU(d){return this},
A(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fd},
gu(d){return 0},
ga9(d){return new A.iv(this)},
mL(d){return this},
$iei:1,
$iec:1}
A.b_M.prototype={
M(){return"FlipDirection."+this.b}}
A.ZR.prototype={
j(d){return"ImageException: "+this.a},
$icV:1}
A.mM.prototype={
gv(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cE(this.a,this.d+e,f)
return f},
qf(d,e,f,g){var x=this.a,w=J.e6(x),v=this.d+d
if(f instanceof A.mM)w.dY(x,v,v+e,f.a,f.d+g)
else w.dY(x,v,v+e,y.L.a(f),g)},
xI(d,e,f){return this.qf(d,e,f,0)},
biO(d,e,f){var x=this.a,w=this.d+d
J.vG(x,w,w+e,f)},
V0(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dd(x.a,x.e,d,w+e)},
iD(d){return this.V0(d,0,null)},
yM(d,e){return this.V0(d,0,e)},
LQ(d,e){return this.V0(d,e,null)},
ct(){return J.K(this.a,this.d++)},
iL(d){var x=this.iD(d)
this.d=this.d+(x.c-x.d)
return x},
iM(d){var x,w,v,u,t,s=this
if(d==null){x=C.b([],y.t)
for(w=s.c;v=s.d,v<w;){u=s.a
s.d=v+1
t=J.K(u,v)
if(t===0)return C.ia(x,0,null)
x.push(t)}throw C.t(A.cp("EOF reached without finding string terminator (length: "+C.D(d)+")"))}return C.ia(s.iL(d).hc(),0,null)},
Kg(){return this.iM(null)},
arb(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.ia(s,0,null)}return C.ia(s,0,null)},
blD(){return this.arb(256)},
blE(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Fd(!0).BK(s,0,null,!0)
s.push(u)}return D.bd.a0P(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qm(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ac(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
T7(){return A.doi(this.a3M())},
a3M(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ej(w,56)|D.i.ej(v,48)|D.i.ej(u,40)|D.i.ej(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ej(p,56)|D.i.ej(q,48)|D.i.ej(r,40)|D.i.ej(s,32)|t<<24|u<<16|v<<8|w)>>>0},
F0(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.as3(e,f)
x=w.b+w.d+e
return J.aPt(v,x,f<=0?w.c:x+f)},
dJ(d){return this.F0(0,0,0)},
as3(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dX(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aPt(u,x,x+v)
return new Uint8Array(C.cy(x))},
hc(){return this.as3(0,null)},
Kz(){var x=this.a
if(y.D.b(x))return J.pj(D.T.gal(x),x.byteOffset+this.d,null)
return J.pj(D.T.gal(this.hc()),0,null)}}
A.apS.prototype={
bb(d){var x,w,v=this
if(v.a===v.c.length)v.aO9()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
ll(d){var x,w,v,u,t=this,s=J.bT(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.aaS(w-u)
D.T.hs(v,x,w,d)
t.a+=s},
ke(d){var x=this
if(x.b){x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)},
iy(d){var x=this
if(x.b){x.bb(D.i.Y(d,24)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,8)&255)
x.bb(d&255)
return}x.bb(d&255)
x.bb(D.i.Y(d,8)&255)
x.bb(D.i.Y(d,16)&255)
x.bb(D.i.Y(d,24)&255)},
bo7(d){var x,w=this,v=new Float32Array(1)
v[0]=d
x=J.dX(D.hp.gal(v),0,null)
if(w.b){w.bb(x[3])
w.bb(x[2])
w.bb(x[1])
w.bb(x[0])
return}w.bb(x[0])
w.bb(x[1])
w.bb(x[2])
w.bb(x[3])},
bo8(d){var x,w=this,v=new Float64Array(1)
v[0]=d
x=J.dX(D.hq.gal(v),0,null)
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
aaS(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hs(u,0,v,w)
this.c=u},
aO9(){return this.aaS(null)},
gv(d){return this.a}}
A.Rd.prototype={
J(d){var x=this.b
return x===0?0:D.i.fT(this.a,x)},
rw(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.Rd&&this.a===e.a&&this.b===e.b},
gu(d){return C.aG(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mM)","z(rm,z,z)","z([z])","~(D2,A<z>)","~(z,z,z,z,z,dV)","~(o,qO)","~(z)","A<z>(A<z>{level:z?,windowBits:z})","~(z,kF)","D2(z)"])
A.b3f.prototype={
$2(d,e){var x=A.cJJ(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b3g.prototype={
$2(d,e){var x=e.ea(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b3h.prototype={
$2(d,e){var x=A.cJJ(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aRG.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hN(x.ch.mp(d),x.ch.mn(d),x.ch.mm(d),x.ch.nC(d))}else w.hN(d,e,f,g)
w.A();++u.a}},
$S:960}
A.aZ6.prototype={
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
$S:961}
A.b4J.prototype={
$1(d){var x,w,v,u,t=this.b,s=t.ct(),r=t.ct()
t=this.a
if(!t.d.y.aI(0,s))throw C.t(A.cp("Invalid Component in SOS block"))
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
A.be1.prototype={
$1(d){return d!==""},
$S:7}
A.bpA.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:152}
A.b3Y.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:962}
A.b3X.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:963};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.ayq.prototype,"gbee",0,1,null,["$3$level$windowBits","$1"],["anh","r4"],7,0,0)
x(A.kF.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.zg.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.I6.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.wF.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.I2.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.CG.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.I5.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.I3.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
x(A.I4.prototype,"gvE",1,0,function(){return[0]},["$1","$0"],["iN","J"],2,0,0)
var s
w(s=A.ame.prototype,"gaLQ","aLR",3)
w(s,"gaLT","aLU",3)
w(s,"gaLV","aLW",3)
w(s,"gaLK","aLL",3)
w(s,"gaLM","aLN",3)
v(A,"doA","dbc",0)
v(A,"dot","db4",0)
v(A,"dor","db2",0)
v(A,"doy","dba",0)
v(A,"doz","dbb",0)
v(A,"dox","db9",0)
v(A,"dow","db8",0)
v(A,"dov","db7",0)
v(A,"doC","dbe",0)
v(A,"doB","dbd",0)
v(A,"dou","db5",0)
v(A,"dos","db3",0)
v(A,"doN","dbp",0)
v(A,"doL","dbn",0)
v(A,"doD","dbf",0)
v(A,"doF","dbh",0)
v(A,"doE","dbg",0)
v(A,"doG","dbi",0)
v(A,"doO","dbq",0)
v(A,"doM","dbo",0)
v(A,"doH","dbj",0)
v(A,"doI","dbk",0)
v(A,"doJ","dbl",0)
v(A,"doK","dbm",0)
u(A.a5_.prototype,"gb0t","b0u",6)
u(A.am5.prototype,"gbeH","beI",6)
t(A,"cEE",3,null,["$3"],["dbr"],1,0)
t(A,"doP",3,null,["$3"],["dbs"],1,0)
t(A,"doU",3,null,["$3"],["dbx"],1,0)
t(A,"doV",3,null,["$3"],["dby"],1,0)
t(A,"doW",3,null,["$3"],["dbz"],1,0)
t(A,"doX",3,null,["$3"],["dbA"],1,0)
t(A,"doY",3,null,["$3"],["dbB"],1,0)
t(A,"doZ",3,null,["$3"],["dbC"],1,0)
t(A,"dp_",3,null,["$3"],["dbD"],1,0)
t(A,"dp0",3,null,["$3"],["dbE"],1,0)
t(A,"doQ",3,null,["$3"],["dbt"],1,0)
t(A,"doR",3,null,["$3"],["dbu"],1,0)
t(A,"doS",3,null,["$3"],["dbv"],1,0)
t(A,"doT",3,null,["$3"],["dbw"],1,0)
t(A,"dp4",6,null,["$6"],["dbZ"],4,0)
t(A,"dp5",6,null,["$6"],["dc_"],4,0)
t(A,"dp3",6,null,["$6"],["dbY"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.x,[A.b30,A.brj,A.brk,A.aVH,A.tA,A.bQj,A.cjf,A.b47,A.bri,A.ayq,A.b4e,A.bbX,A.iv,A.uj,A.aCc,A.aji,A.qO,A.kF,A.aRH,A.G3,A.aVt,A.aVp,A.ajq,A.aZ4,A.ajr,A.ajs,A.ajt,A.YB,A.aGn,A.Zm,A.Zn,A.akD,A.b3c,A.alB,A.ag_,A.HO,A.b4F,A.D2,A.b4H,A.TV,A.amd,A.b4L,A.b4M,A.ame,A.a1q,A.be_,A.xj,A.R5,A.beJ,A.R4,A.beL,A.arh,A.ark,A.a1E,A.a1D,A.R6,A.aro,A.t5,A.avc,A.bo5,A.avf,A.bo7,A.avg,A.bo8,A.b6q,A.bpn,A.a4Z,A.bpo,A.bpt,A.bpx,A.bpz,A.a4Y,A.bpy,A.bpp,A.LA,A.avT,A.avV,A.avU,A.avW,A.a5_,A.avR,A.bpu,A.avS,A.bqi,A.a58,A.alk,A.Zt,A.awd,A.ZH,A.bcw,A.bdD,A.ZR,A.mM,A.apS,A.Rd])
w(A.cpg,A.brj)
w(A.cph,A.brk)
x(C.hz,[A.Tq,A.af5,A.aSX,A.nw,A.aeO,A.nz,A.mC,A.OS,A.Ha,A.u9,A.Pi,A.QW,A.a1o,A.Dy,A.Dz,A.uM,A.oW,A.Lm,A.lh,A.tm,A.LB,A.SW,A.b3a,A.akt,A.am8,A.b_M])
w(A.b4d,A.b4e)
w(A.apT,A.bbX)
x(C.C,[A.NO,A.NP,A.NQ,A.NR,A.NS,A.NT,A.NV,A.NW,A.NX,A.NY,A.NZ,A.yE,A.nA,A.mH,A.JE,A.JF,A.JG,A.JH,A.JI,A.JJ,A.JK,A.JL,A.JM,A.JN,A.JO,A.JP,A.fd])
x(A.yE,[A.afU,A.Gq])
w(A.OO,A.uj)
x(C.hq,[A.b3f,A.b3g,A.b3h,A.bpA])
x(A.kF,[A.zg,A.I1,A.I6,A.wF,A.I2,A.CG,A.I5,A.I3,A.I4,A.Pn,A.Pm,A.Po])
x(A.aVt,[A.WC,A.aZ5,A.b1u,A.alA,A.PY,A.a1p,A.be0,A.beK,A.beQ,A.bnU,A.bo6,A.awc])
x(C.eb,[A.aRG,A.aZ6,A.b4J,A.be1,A.b3Y,A.b3X])
w(A.aVR,A.WC)
w(A.b4g,A.aZ4)
x(A.b4g,[A.am0,A.b4h,A.b4i,A.b4j,A.am2])
w(A.am1,A.YB)
w(A.am3,A.Zn)
w(A.b3b,A.G3)
x(A.HO,[A.HP,A.ZF])
w(A.am4,A.a1q)
w(A.b4k,A.be_)
w(A.JV,A.aVp)
x(A.xj,[A.arf,A.arg,A.ari,A.arj,A.arm,A.arn])
x(A.R5,[A.a1C,A.arl])
x(A.a1E,[A.uN,A.lQ])
w(A.am5,A.a5_)
w(A.am6,A.a58)
w(A.am7,A.awd)
x(A.mH,[A.Pt,A.Pu,A.ZN,A.ZO,A.ZP,A.ZQ,A.Pv,A.Pw,A.Px,A.Py,A.Pz,A.PA])
x(A.bcw,[A.aq6,A.aq7,A.aq8,A.aq9,A.aqa,A.aqb,A.aqd,A.a0V,A.uE])})()
C.ea(b.typeUniverse,JSON.parse('{"NO":{"ei":[],"C":["bF"],"C.E":"bF"},"NP":{"ei":[],"C":["bF"],"C.E":"bF"},"NQ":{"ei":[],"C":["bF"],"C.E":"bF"},"NR":{"ei":[],"C":["bF"],"C.E":"bF"},"NS":{"ei":[],"C":["bF"],"C.E":"bF"},"NT":{"ei":[],"C":["bF"],"C.E":"bF"},"NV":{"ei":[],"C":["bF"],"C.E":"bF"},"NW":{"ei":[],"C":["bF"],"C.E":"bF"},"NX":{"ei":[],"C":["bF"],"C.E":"bF"},"NY":{"ei":[],"C":["bF"],"C.E":"bF"},"NZ":{"ei":[],"C":["bF"],"C.E":"bF"},"yE":{"ei":[],"C":["bF"],"C.E":"bF"},"afU":{"ei":[],"C":["bF"],"C.E":"bF"},"Gq":{"ei":[],"C":["bF"],"C.E":"bF"},"zg":{"kF":[]},"I1":{"kF":[]},"I6":{"kF":[]},"wF":{"kF":[]},"I2":{"kF":[]},"CG":{"kF":[]},"I5":{"kF":[]},"I3":{"kF":[]},"I4":{"kF":[]},"Pn":{"kF":[]},"Pm":{"kF":[]},"Po":{"kF":[]},"am1":{"YB":[]},"am3":{"Zn":[]},"HP":{"HO":[]},"ZF":{"HO":[]},"am4":{"a1q":[]},"arf":{"xj":[]},"arg":{"xj":[]},"ari":{"xj":[]},"arj":{"xj":[]},"arm":{"xj":[]},"arn":{"xj":[]},"a1C":{"R5":[]},"arl":{"R5":[]},"uN":{"a1E":["uN"]},"lQ":{"a1E":["lQ"]},"am6":{"a58":[]},"nA":{"C":["ec"],"C.E":"ec"},"mH":{"C":["ec"]},"Pt":{"mH":[],"C":["ec"],"C.E":"ec"},"Pu":{"mH":[],"C":["ec"],"C.E":"ec"},"ZN":{"mH":[],"C":["ec"],"C.E":"ec"},"ZO":{"mH":[],"C":["ec"],"C.E":"ec"},"ZP":{"mH":[],"C":["ec"],"C.E":"ec"},"ZQ":{"mH":[],"C":["ec"],"C.E":"ec"},"Pv":{"mH":[],"C":["ec"],"C.E":"ec"},"Pw":{"mH":[],"C":["ec"],"C.E":"ec"},"Px":{"mH":[],"C":["ec"],"C.E":"ec"},"Py":{"mH":[],"C":["ec"],"C.E":"ec"},"Pz":{"mH":[],"C":["ec"],"C.E":"ec"},"PA":{"mH":[],"C":["ec"],"C.E":"ec"},"JE":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JF":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JG":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JH":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JI":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JJ":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JK":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JL":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JM":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JN":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JO":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"JP":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"fd":{"ec":[],"ei":[],"C":["bF"],"C.E":"bF"},"ZR":{"cV":[]},"ec":{"ei":[],"C":["bF"]}}'))
var y=(function rtii(){var x=C.W
return{G:x("ei"),n:x("ajq"),W:x("ajs"),f:x("Zt"),x:x("alk"),Y:x("alB"),P:x("qO"),r:x("kF"),I:x("mH"),k:x("a_1"),E:x("E<ag_>"),Q:x("E<ajr>"),m:x("E<YB>"),b:x("E<Zn>"),A:x("E<Zt>"),g:x("E<nA>"),M:x("E<A<A<A<z>>>>"),o:x("E<A<A<z>>>"),S:x("E<A<z>>"),d:x("E<a1q>"),X:x("E<R4>"),u:x("E<xj>"),l:x("E<ark>"),T:x("E<o>"),R:x("E<avg>"),a:x("E<dV>"),h:x("E<LA>"),F:x("E<avS>"),J:x("E<a58>"),_:x("E<aCc>"),H:x("E<TV>"),t:x("E<z>"),v:x("E<HO?>"),j:x("E<amd?>"),w:x("E<rm?>"),e:x("E<dV?>"),y:x("E<~(mM)>"),c:x("D2"),q:x("A<a_1>"),z:x("A<a4Y>"),K:x("A<LA>"),L:x("A<z>"),C:x("ec"),aG:x("R4"),a2:x("arh"),cK:x("a1C"),O:x("R5"),ab:x("a1D"),aM:x("R6"),i:x("Rd"),N:x("o"),aL:x("avf"),bk:x("rm"),D:x("dV"),V:x("a4Y"),bQ:x("avT"),bl:x("avU"),bt:x("avW"),U:x("b0<o>"),bc:x("aGn"),p:x("z"),a7:x("am_?"),bT:x("A<HO?>?"),ac:x("dV?"),ak:x("a4Z?"),B:x("LA?"),Z:x("avV?"),s:x("z?")}})();(function constants(){var x=a.makeConstList
B.vx=new A.aeO(0,"direct")
B.vy=new A.aeO(1,"alpha")
B.Dc=new A.mC(0,"none")
B.vz=new A.mC(3,"bitfields")
B.vA=new A.mC(6,"alphaBitfields")
B.lR=new A.af5(0,"littleEndian")
B.k3=new A.af5(1,"bigEndian")
B.iO=new A.bri()
B.acd=new A.ayq()
B.acx=new A.cpg()
B.vZ=new A.cph()
B.E1=new A.aSX(4,"luminance")
B.aj8=new A.Ha(0,"red")
B.aj9=new A.Ha(1,"green")
B.aja=new A.Ha(2,"blue")
B.ajb=new A.Ha(3,"alpha")
B.ajc=new A.Ha(4,"other")
B.FT=new A.OS(0,"uint")
B.xk=new A.OS(1,"half")
B.xl=new A.OS(2,"float")
B.FU=new A.u9(0,"none")
B.ajC=new A.b_M(2,"both")
B.eL=new A.nw(0,"uint1")
B.fd=new A.nw(1,"uint2")
B.hX=new A.nw(10,"float32")
B.iY=new A.nw(11,"float64")
B.fe=new A.nw(2,"uint4")
B.aK=new A.nw(3,"uint8")
B.cU=new A.nw(4,"uint16")
B.hY=new A.nw(5,"uint32")
B.iZ=new A.nw(6,"int8")
B.j_=new A.nw(7,"int16")
B.j0=new A.nw(8,"int32")
B.hh=new A.nw(9,"float16")
B.ajK=new A.akt(1,"page")
B.bR=new A.akt(2,"sequence")
B.xF=new A.b3a(1,"deflate")
B.GC=new A.Pi(2,"cur")
B.aA=new A.nz(0,"none")
B.Hn=new A.nz(1,"byte")
B.Ho=new A.nz(10,"sRational")
B.Hp=new A.nz(11,"single")
B.Hq=new A.nz(12,"double")
B.ci=new A.nz(2,"ascii")
B.bY=new A.nz(3,"short")
B.dt=new A.nz(4,"long")
B.ex=new A.nz(5,"rational")
B.Hr=new A.nz(6,"sByte")
B.i3=new A.nz(7,"undefined")
B.Hs=new A.nz(8,"sShort")
B.Ht=new A.nz(9,"sLong")
B.an5=new A.am8(0,"nearest")
B.c4g=new A.am8(1,"linear")
B.xZ=x([0,2,8],y.t)
B.ao3=x([0,4,2,1],y.t)
B.ajV=new A.Pi(0,"invalid")
B.ajW=new A.Pi(1,"ico")
B.ao6=x([B.ajV,B.ajW,B.GC],C.W("E<Pi>"))
B.LA=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aEh=x([252,243,207,63],y.t)
B.bNM=new A.QW(0,"none")
B.a4h=new A.QW(1,"background")
B.a4i=new A.QW(2,"previous")
B.aFF=x([B.bNM,B.a4h,B.a4i],C.W("E<QW>"))
B.M6=x([292,260,226,226],y.t)
B.aGM=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aGO=x([2,3,7],y.t)
B.Me=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aGS=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aMt=x([3,3,11],y.t)
B.yY=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.O8=x([B.yY,B.yY,B.yY],y.S)
B.b2I=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b8z=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.b8L=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.bd8=x([B.b2I,B.b8z,B.b8L],y.S)
B.bdp=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aR_=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aMB=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.beX=x([B.bdp,B.aR_,B.aMB],y.S)
B.b_n=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.bde=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bhH=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bc_=x([B.b_n,B.bde,B.bhH],y.S)
B.bcj=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b2F=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bcx=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aWK=x([B.bcj,B.b2F,B.bcx],y.S)
B.b9s=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.biC=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.biB=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b6G=x([B.b9s,B.biC,B.biB],y.S)
B.aUo=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.biQ=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bbC=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bd7=x([B.aUo,B.biQ,B.bbC],y.S)
B.OB=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.be5=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bb2=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bjq=x([B.OB,B.be5,B.bb2],y.S)
B.b6q=x([B.O8,B.bd8,B.beX,B.bc_,B.aWK,B.b6G,B.bd7,B.bjq],y.o)
B.bhQ=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b2H=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bhP=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bad=x([B.bhQ,B.b2H,B.bhP],y.S)
B.bf_=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bg6=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.baS=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.bh2=x([B.bf_,B.bg6,B.baS],y.S)
B.bgB=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bio=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.bda=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bbb=x([B.bgB,B.bio,B.bda],y.S)
B.b7z=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bgw=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aGL=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.bhh=x([B.b7z,B.bgw,B.aGL],y.S)
B.aSz=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.ao8=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bgG=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bcf=x([B.aSz,B.ao8,B.bgG],y.S)
B.bg5=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.bcW=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b8o=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.b8R=x([B.bg5,B.bcW,B.b8o],y.S)
B.bjr=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b6k=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bgz=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aUN=x([B.bjr,B.b6k,B.bgz],y.S)
B.ao9=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aGV=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bgb=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aUy=x([B.ao9,B.aGV,B.bgb],y.S)
B.bfD=x([B.bad,B.bh2,B.bbb,B.bhh,B.bcf,B.b8R,B.aUN,B.aUy],y.o)
B.b6U=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.be6=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bji=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bdN=x([B.b6U,B.be6,B.bji],y.S)
B.bfi=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bbo=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bhG=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bg4=x([B.bfi,B.bbo,B.bhG],y.S)
B.b9v=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.beK=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bbm=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bf6=x([B.b9v,B.beK,B.bbm],y.S)
B.b8H=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bcw=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.bdl=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bgA=x([B.b8H,B.bcw,B.bdl],y.S)
B.bar=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b6h=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b2L=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aSA=x([B.bar,B.b6h,B.b2L],y.S)
B.bdd=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bdS=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bhE=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aMm=x([B.bdd,B.bdS,B.bhE],y.S)
B.bhg=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bcV=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.biK=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.bdb=x([B.bhg,B.bcV,B.biK],y.S)
B.b_g=x([B.bdN,B.bg4,B.bf6,B.bgA,B.aSA,B.aMm,B.bdb,B.O8],y.o)
B.bcX=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b2E=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aSC=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bfO=x([B.bcX,B.b2E,B.aSC],y.S)
B.bbB=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aUK=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bcp=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bfF=x([B.bbB,B.aUK,B.bcp],y.S)
B.bbM=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b6D=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b8n=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bfE=x([B.bbM,B.b6D,B.b8n],y.S)
B.b8j=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.biG=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.bjD=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bi7=x([B.b8j,B.biG,B.bjD],y.S)
B.bjG=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bgs=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bhx=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bgt=x([B.bjG,B.bgs,B.bhx],y.S)
B.baM=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.bcR=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b8w=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b64=x([B.baM,B.bcR,B.b8w],y.S)
B.baI=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bbO=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bdF=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.b8W=x([B.baI,B.bbO,B.bdF],y.S)
B.bj_=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.ao5=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bdX=x([B.OB,B.bj_,B.ao5],y.S)
B.aAh=x([B.bfO,B.bfF,B.bfE,B.bi7,B.bgt,B.b64,B.b8W,B.bdX],y.o)
B.aSB=x([B.b6q,B.bfD,B.b_g,B.aAh],y.M)
B.aTa=x([511,1023,2047,4095],y.t)
B.aVj=x([63,207,243,252],y.t)
B.b2O=x([8,8,4,2],y.t)
B.azL=x([173,148,140],y.t)
B.azP=x([176,155,140,135],y.t)
B.ayy=x([180,157,141,134,130],y.t)
B.aGT=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b2S=x([B.azL,B.azP,B.ayy,B.aGT],y.S)
B.b57=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b69=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b6w=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.On=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b7e=x([280,256,256,256,40],y.t)
B.OF=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.yK=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b7B=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.yM=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.OR=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b83=x([B.FT,B.xk,B.xl],C.W("E<OS>"))
B.rg=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.b95=x([254,253,251,247,239,223,191,127],y.t)
B.rl=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Pf=x([A.doH(),A.doz(),A.doO(),A.doM(),A.doJ(),A.doI(),A.doK()],y.y)
B.Pg=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Pn=x([B.aA,B.Hn,B.ci,B.bY,B.dt,B.ex,B.Hr,B.i3,B.Hs,B.Ht,B.Ho,B.Hp,B.Hq],C.W("E<nz>"))
B.BO=new A.lh(0,"whiteIsZero")
B.bXS=new A.lh(1,"blackIsZero")
B.bXZ=new A.lh(2,"rgb")
B.BQ=new A.lh(3,"palette")
B.bY_=new A.lh(4,"transparencyMask")
B.a6y=new A.lh(5,"cmyk")
B.bY0=new A.lh(6,"yCbCr")
B.bY1=new A.lh(7,"reserved7")
B.bY2=new A.lh(8,"cieLab")
B.bY3=new A.lh(9,"iccLab")
B.bXT=new A.lh(10,"ituLab")
B.bXU=new A.lh(11,"logL")
B.bXV=new A.lh(12,"logLuv")
B.bXW=new A.lh(13,"colorFilterArray")
B.bXX=new A.lh(14,"linearRaw")
B.bXY=new A.lh(15,"depth")
B.BP=new A.lh(16,"unknown")
B.b9A=x([B.BO,B.bXS,B.bXZ,B.BQ,B.bY_,B.a6y,B.bY0,B.bY1,B.bY2,B.bY3,B.bXT,B.bXU,B.bXV,B.bXW,B.bXX,B.bXY,B.BP],C.W("E<lh>"))
B.a4f=new A.a1o(0,"source")
B.a4g=new A.a1o(1,"over")
B.baz=x([B.a4f,B.a4g],C.W("E<a1o>"))
B.bXK=new A.Lm(0,"invalid")
B.a6w=new A.Lm(1,"uint")
B.bU=new A.Lm(2,"int")
B.nY=new A.Lm(3,"float")
B.baE=x([B.bXK,B.a6w,B.bU,B.nY],C.W("E<Lm>"))
B.baL=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.PT=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bbl=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.ajd=new A.u9(1,"rle")
B.aje=new A.u9(2,"zips")
B.ajf=new A.u9(3,"zip")
B.ajg=new A.u9(4,"piz")
B.ajh=new A.u9(5,"pxr24")
B.aji=new A.u9(6,"b44")
B.ajj=new A.u9(7,"b44a")
B.bbp=x([B.FU,B.ajd,B.aje,B.ajf,B.ajg,B.ajh,B.aji,B.ajj],C.W("E<u9>"))
B.bdz=x([231,120,48,89,115,113,120,152,112],y.t)
B.aAi=x([152,179,64,126,170,118,46,70,95],y.t)
B.bbk=x([175,69,143,80,85,82,72,155,103],y.t)
B.aSn=x([56,58,10,171,218,189,17,13,152],y.t)
B.bck=x([114,26,17,163,44,195,21,10,173],y.t)
B.bcP=x([121,24,80,195,26,62,44,64,85],y.t)
B.bcd=x([144,71,10,38,171,213,144,34,26],y.t)
B.bgL=x([170,46,55,19,136,160,33,206,71],y.t)
B.b7F=x([63,20,8,114,114,208,12,9,226],y.t)
B.b9t=x([81,40,11,96,182,84,29,16,36],y.t)
B.aoa=x([B.bdz,B.aAi,B.bbk,B.aSn,B.bck,B.bcP,B.bcd,B.bgL,B.b7F,B.b9t],y.S)
B.b6g=x([134,183,89,137,98,101,106,165,148],y.t)
B.bgg=x([72,187,100,130,157,111,32,75,80],y.t)
B.bd5=x([66,102,167,99,74,62,40,234,128],y.t)
B.aMl=x([41,53,9,178,241,141,26,8,107],y.t)
B.b96=x([74,43,26,146,73,166,49,23,157],y.t)
B.b80=x([65,38,105,160,51,52,31,115,128],y.t)
B.b8c=x([104,79,12,27,217,255,87,17,7],y.t)
B.bbh=x([87,68,71,44,114,51,15,186,23],y.t)
B.bfL=x([47,41,14,110,182,183,21,17,194],y.t)
B.be4=x([66,45,25,102,197,189,23,18,22],y.t)
B.bhy=x([B.b6g,B.bgg,B.bd5,B.aMl,B.b96,B.b80,B.b8c,B.bbh,B.bfL,B.be4],y.S)
B.bdu=x([88,88,147,150,42,46,45,196,205],y.t)
B.bcr=x([43,97,183,117,85,38,35,179,61],y.t)
B.b8t=x([39,53,200,87,26,21,43,232,171],y.t)
B.baY=x([56,34,51,104,114,102,29,93,77],y.t)
B.bc4=x([39,28,85,171,58,165,90,98,64],y.t)
B.b7R=x([34,22,116,206,23,34,43,166,73],y.t)
B.aoc=x([107,54,32,26,51,1,81,43,31],y.t)
B.bgS=x([68,25,106,22,64,171,36,225,114],y.t)
B.b6f=x([34,19,21,102,132,188,16,76,124],y.t)
B.bhV=x([62,18,78,95,85,57,50,48,51],y.t)
B.b6P=x([B.bdu,B.bcr,B.b8t,B.baY,B.bc4,B.b7R,B.aoc,B.bgS,B.b6f,B.bhV],y.S)
B.bbY=x([193,101,35,159,215,111,89,46,111],y.t)
B.b_d=x([60,148,31,172,219,228,21,18,111],y.t)
B.aSx=x([112,113,77,85,179,255,38,120,114],y.t)
B.bhR=x([40,42,1,196,245,209,10,25,109],y.t)
B.baA=x([88,43,29,140,166,213,37,43,154],y.t)
B.b7U=x([61,63,30,155,67,45,68,1,209],y.t)
B.b8K=x([100,80,8,43,154,1,51,26,71],y.t)
B.aMq=x([142,78,78,16,255,128,34,197,171],y.t)
B.bby=x([41,40,5,102,211,183,4,1,221],y.t)
B.b79=x([51,50,17,168,209,192,23,25,82],y.t)
B.b6I=x([B.bbY,B.b_d,B.aSx,B.bhR,B.baA,B.b7U,B.b8K,B.aMq,B.bby,B.b79],y.S)
B.b8k=x([138,31,36,171,27,166,38,44,229],y.t)
B.b6E=x([67,87,58,169,82,115,26,59,179],y.t)
B.beW=x([63,59,90,180,59,166,93,73,154],y.t)
B.bhq=x([40,40,21,116,143,209,34,39,175],y.t)
B.aMy=x([47,15,16,183,34,223,49,45,183],y.t)
B.b0X=x([46,17,33,183,6,98,15,32,183],y.t)
B.bjH=x([57,46,22,24,128,1,54,17,37],y.t)
B.b8Q=x([65,32,73,115,28,128,23,128,205],y.t)
B.bd4=x([40,3,9,115,51,192,18,6,223],y.t)
B.b91=x([87,37,9,115,59,77,64,21,47],y.t)
B.bbx=x([B.b8k,B.b6E,B.beW,B.bhq,B.aMy,B.b0X,B.bjH,B.b8Q,B.bd4,B.b91],y.S)
B.biZ=x([104,55,44,218,9,54,53,130,226],y.t)
B.aUI=x([64,90,70,205,40,41,23,26,57],y.t)
B.beV=x([54,57,112,184,5,41,38,166,213],y.t)
B.b7T=x([30,34,26,133,152,116,10,32,134],y.t)
B.bdO=x([39,19,53,221,26,114,32,73,255],y.t)
B.b75=x([31,9,65,234,2,15,1,118,73],y.t)
B.bbv=x([75,32,12,51,192,255,160,43,51],y.t)
B.b7Z=x([88,31,35,67,102,85,55,186,85],y.t)
B.b9I=x([56,21,23,111,59,205,45,37,192],y.t)
B.ba0=x([55,38,70,124,73,102,1,34,98],y.t)
B.bjd=x([B.biZ,B.aUI,B.beV,B.b7T,B.bdO,B.b75,B.bbv,B.b7Z,B.b9I,B.ba0],y.S)
B.b9G=x([125,98,42,88,104,85,117,175,82],y.t)
B.b82=x([95,84,53,89,128,100,113,101,45],y.t)
B.bcz=x([75,79,123,47,51,128,81,171,1],y.t)
B.aUA=x([57,17,5,71,102,57,53,41,49],y.t)
B.beE=x([38,33,13,121,57,73,26,1,85],y.t)
B.biF=x([41,10,67,138,77,110,90,47,114],y.t)
B.bbq=x([115,21,2,10,102,255,166,23,6],y.t)
B.b6j=x([101,29,16,10,85,128,101,196,26],y.t)
B.b8F=x([57,18,10,102,102,213,34,20,43],y.t)
B.bav=x([117,20,15,36,163,128,68,1,26],y.t)
B.bbf=x([B.b9G,B.b82,B.bcz,B.aUA,B.beE,B.biF,B.bbq,B.b6j,B.b8F,B.bav],y.S)
B.b8Z=x([102,61,71,37,34,53,31,243,192],y.t)
B.biu=x([69,60,71,38,73,119,28,222,37],y.t)
B.b93=x([68,45,128,34,1,47,11,245,171],y.t)
B.ax1=x([62,17,19,70,146,85,55,62,70],y.t)
B.bjz=x([37,43,37,154,100,163,85,160,1],y.t)
B.bia=x([63,9,92,136,28,64,32,201,85],y.t)
B.bgl=x([75,15,9,9,64,255,184,119,16],y.t)
B.b6B=x([86,6,28,5,64,255,25,248,1],y.t)
B.bdY=x([56,8,17,132,137,255,55,116,128],y.t)
B.aTw=x([58,15,20,82,135,57,26,121,40],y.t)
B.bc8=x([B.b8Z,B.biu,B.b93,B.ax1,B.bjz,B.bia,B.bgl,B.b6B,B.bdY,B.aTw],y.S)
B.bcJ=x([164,50,31,137,154,133,25,35,218],y.t)
B.b6y=x([51,103,44,131,131,123,31,6,158],y.t)
B.bi5=x([86,40,64,135,148,224,45,183,128],y.t)
B.bbj=x([22,26,17,131,240,154,14,1,209],y.t)
B.b_k=x([45,16,21,91,64,222,7,1,197],y.t)
B.bhr=x([56,21,39,155,60,138,23,102,213],y.t)
B.bj8=x([83,12,13,54,192,255,68,47,28],y.t)
B.bd6=x([85,26,85,85,128,128,32,146,171],y.t)
B.bb3=x([18,11,7,63,144,171,4,4,246],y.t)
B.b6Q=x([35,27,10,146,174,171,12,26,128],y.t)
B.baN=x([B.bcJ,B.b6y,B.bi5,B.bbj,B.b_k,B.bhr,B.bj8,B.bd6,B.bb3,B.b6Q],y.S)
B.bfA=x([190,80,35,99,180,80,126,54,45],y.t)
B.bgK=x([85,126,47,87,176,51,41,20,32],y.t)
B.beP=x([101,75,128,139,118,146,116,128,85],y.t)
B.bgd=x([56,41,15,176,236,85,37,9,62],y.t)
B.aUn=x([71,30,17,119,118,255,17,18,138],y.t)
B.bc7=x([101,38,60,138,55,70,43,26,142],y.t)
B.baT=x([146,36,19,30,171,255,97,27,20],y.t)
B.bdr=x([138,45,61,62,219,1,81,188,64],y.t)
B.bhS=x([32,41,20,117,151,142,20,21,163],y.t)
B.bgN=x([112,19,12,61,195,128,48,4,24],y.t)
B.bf5=x([B.bfA,B.bgK,B.beP,B.bgd,B.aUn,B.bc7,B.baT,B.bdr,B.bhS,B.bgN],y.S)
B.bbw=x([B.aoa,B.bhy,B.b6P,B.b6I,B.bbx,B.bjd,B.bbf,B.bc8,B.baN,B.bf5],y.o)
B.uw=new A.oW(0,"none")
B.iz=new A.oW(1,"palette")
B.a6v=new A.oW(2,"rgb")
B.bXB=new A.oW(3,"gray")
B.bXC=new A.oW(4,"reserved4")
B.bXD=new A.oW(5,"reserved5")
B.bXE=new A.oW(6,"reserved6")
B.bXF=new A.oW(7,"reserved7")
B.bXG=new A.oW(8,"reserved8")
B.iA=new A.oW(9,"paletteRle")
B.a6u=new A.oW(10,"rgbRle")
B.bXA=new A.oW(11,"grayRle")
B.bbF=x([B.uw,B.iz,B.a6v,B.bXB,B.bXC,B.bXD,B.bXE,B.bXF,B.bXG,B.iA,B.a6u,B.bXA],C.W("E<oW>"))
B.bcy=x([A.dor(),A.doy(),A.doA(),A.dot(),A.dow(),A.doC(),A.dov(),A.doB(),A.dos(),A.dou()],y.y)
B.yC=x([8,0,8,0],y.t)
B.aUD=x([5,3,5,3],y.t)
B.aMv=x([3,5,3,5],y.t)
B.HX=x([0,8,0,8],y.t)
B.Ng=x([4,4,4,4],y.t)
B.aSv=x([4,4,0,0],y.t)
B.QP=x([B.yC,B.aUD,B.aMv,B.HX,B.yC,B.Ng,B.aSv,B.HX],y.S)
B.R0=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rx=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.R3=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.R7=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.ry=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Rf=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.RR=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bNN=new A.Dy(0,"none")
B.bNO=new A.Dy(1,"sub")
B.bNP=new A.Dy(2,"up")
B.bNQ=new A.Dy(3,"average")
B.bNR=new A.Dy(4,"paeth")
B.RV=x([B.bNN,B.bNO,B.bNP,B.bNQ,B.bNR],C.W("E<Dy>"))
B.hm=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mU=x([0,1,3,7,15,31,63,127,255],y.t)
B.yZ=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eQ=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kW=x([B.eQ,B.eQ,B.eQ],y.S)
B.baX=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.biP=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b5Y=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bbt=x([B.baX,B.biP,B.b5Y],y.S)
B.b9x=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.b8T=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.SM=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b6v=x([B.b9x,B.b8T,B.SM],y.S)
B.bi1=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bdQ=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.So=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bgh=x([B.bi1,B.bdQ,B.So],y.S)
B.Pi=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b7t=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bcO=x([B.Pi,B.b7t,B.eQ],y.S)
B.ym=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.bcD=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b7J=x([B.ym,B.bcD,B.So],y.S)
B.aSi=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.b9p=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rG=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.baC=x([B.aSi,B.b9p,B.rG],y.S)
B.b8D=x([B.kW,B.bbt,B.b6v,B.bgh,B.bcO,B.b7J,B.baC,B.kW],y.o)
B.aAf=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.baQ=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.beU=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bgO=x([B.aAf,B.baQ,B.beU],y.S)
B.z7=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b66=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b_l=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bdL=x([B.z7,B.b66,B.b_l],y.S)
B.b90=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bhU=x([B.Pi,B.b90,B.eQ],y.S)
B.bgY=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.bcB=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bcg=x([B.bgY,B.bcB,B.eQ],y.S)
B.aWX=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aMn=x([B.ym,B.aWX,B.eQ],y.S)
B.SU=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b_j=x([B.SU,B.SM,B.eQ],y.S)
B.bdE=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Pu=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aWU=x([B.bdE,B.Pu,B.rG],y.S)
B.aSp=x([B.bgO,B.bdL,B.bhU,B.bcg,B.aMn,B.b_j,B.aWU,B.kW],y.o)
B.bf7=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b7c=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bgk=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b7G=x([B.bf7,B.b7c,B.bgk],y.S)
B.b7x=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bdC=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.ba9=x([B.ym,B.b7x,B.bdC],y.S)
B.bfx=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b7p=x([B.SU,B.bfx,B.eQ],y.S)
B.bgv=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b7u=x([B.z7,B.bgv,B.rG],y.S)
B.SV=x([B.eQ,B.rG,B.eQ],y.S)
B.aSm=x([B.b7G,B.ba9,B.b7p,B.b7u,B.SV,B.kW,B.kW,B.kW],y.o)
B.b9o=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b81=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b77=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bai=x([B.b9o,B.b81,B.b77],y.S)
B.aP7=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.bhf=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b7I=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.bhe=x([B.aP7,B.bhf,B.b7I],y.S)
B.bjs=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b71=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aWT=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.bd_=x([B.bjs,B.b71,B.aWT],y.S)
B.bj2=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bbZ=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bc5=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b4E=x([B.bj2,B.bbZ,B.bc5],y.S)
B.b5T=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.b9F=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bfU=x([B.b5T,B.b9F,B.z7],y.S)
B.aWM=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.biV=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b8f=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.ax0=x([B.aWM,B.biV,B.b8f],y.S)
B.bjA=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b7s=x([B.bjA,B.Pu,B.eQ],y.S)
B.aWS=x([B.bai,B.bhe,B.bd_,B.b4E,B.bfU,B.ax0,B.b7s,B.SV],y.o)
B.bgC=x([B.b8D,B.aSp,B.aSm,B.aWS],y.M)
B.a98=new A.mC(1,"rle8")
B.a9d=new A.mC(2,"rle4")
B.a9e=new A.mC(4,"jpeg")
B.a9f=new A.mC(5,"png")
B.a9g=new A.mC(7,"reserved7")
B.a9h=new A.mC(8,"reserved8")
B.a9i=new A.mC(9,"reserved9")
B.a99=new A.mC(10,"reserved10")
B.a9a=new A.mC(11,"cmyk")
B.a9b=new A.mC(12,"cmykRle8")
B.a9c=new A.mC(13,"cmykRle4")
B.Sp=x([B.Dc,B.a98,B.a9d,B.vz,B.a9e,B.a9f,B.vA,B.a9g,B.a9h,B.a9i,B.a99,B.a9a,B.a9b,B.a9c],C.W("E<mC>"))
B.z1=x([0,128,192,224,240,248,252,254,255],y.t)
B.SF=x([137,80,78,71,13,10,26,10],y.t)
B.z2=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.bh8=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.bhk=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a7c=new A.LB(0,"predictor")
B.bZT=new A.LB(1,"crossColor")
B.bZU=new A.LB(2,"subtractGreen")
B.a7d=new A.LB(3,"colorIndexing")
B.bhM=x([B.a7c,B.bZT,B.bZU,B.a7d],C.W("E<LB>"))
B.eS=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bip=x([A.doD(),A.dox(),A.doN(),A.doL(),A.doF(),A.doE(),A.doG()],y.y)
B.T5=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.biA=x([null,A.dp4(),A.dp5(),A.dp3()],C.W("E<~(z,z,z,z,z,dV)?>"))
B.Te=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.rU=x([0,36,72,109,145,182,218,255],y.t)
B.fL=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.biR=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jf=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bO2=new A.uM(0,"bitmap")
B.a4r=new A.uM(1,"grayscale")
B.bO3=new A.uM(2,"indexed")
B.a4s=new A.uM(3,"rgb")
B.a4t=new A.uM(4,"cmyk")
B.bO4=new A.uM(5,"multiChannel")
B.bO5=new A.uM(6,"duoTone")
B.a4u=new A.uM(7,"lab")
B.biU=x([B.bO2,B.a4r,B.bO3,B.a4s,B.a4t,B.bO4,B.bO5,B.a4u],C.W("E<uM>"))
B.bjf=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.rY=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aGP=x([2,6,2,6],y.t)
B.aWP=x([6,2,6,2],y.t)
B.aGN=x([2,2,6,6],y.t)
B.aAd=x([1,3,3,9],y.t)
B.aSs=x([4,0,12,0],y.t)
B.aMs=x([3,1,9,3],y.t)
B.b2N=x([8,8,0,0],y.t)
B.aSt=x([4,12,0,0],y.t)
B.azH=x([16,0,0,0],y.t)
B.awu=x([12,4,0,0],y.t)
B.aWQ=x([6,6,2,2],y.t)
B.aMw=x([3,9,1,3],y.t)
B.awt=x([12,0,4,0],y.t)
B.b5W=x([9,3,3,1],y.t)
B.dI=x([B.Ng,B.aGP,B.yC,B.aWP,B.aGN,B.aAd,B.aSs,B.aMs,B.b2N,B.aSt,B.azH,B.awu,B.aWQ,B.aMw,B.awt,B.b5W],y.S)
B.kX=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bDG={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Yx=new C.q(B.bDG,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.W("q<o,z>"))
B.zr=new C.an([34665,"exif",40965,"interop",34853,"gps"],C.W("an<z,o>"))
B.a_v=new C.an([B.eL,1,B.fd,3,B.fe,15,B.aK,255,B.cU,65535,B.hY,4294967295,B.iZ,127,B.j_,32767,B.j0,2147483647,B.hh,1,B.hX,1,B.iY,1],C.W("an<nw,z>"))
B.nz=new A.Dz(0,"invalid")
B.a4j=new A.Dz(1,"pbm")
B.a4k=new A.Dz(2,"pgm2")
B.At=new A.Dz(3,"pgm5")
B.a4l=new A.Dz(4,"ppm3")
B.Au=new A.Dz(5,"ppm6")
B.BN=new A.tm(0,"bilevel")
B.bXL=new A.tm(1,"gray4bit")
B.bXM=new A.tm(2,"gray")
B.bXN=new A.tm(3,"grayAlpha")
B.bXO=new A.tm(4,"palette")
B.a6x=new A.tm(5,"rgb")
B.bXP=new A.tm(6,"rgba")
B.bXQ=new A.tm(7,"yCbCrSub")
B.uz=new A.tm(8,"generic")
B.bXR=new A.tm(9,"invalid")
B.o1=new A.SW(0,"undefined")
B.Cn=new A.SW(1,"lossy")
B.uJ=new A.SW(2,"lossless")
B.c_y=new A.SW(3,"animated")
B.uZ=new A.Tq(0,"none")
B.c26=new A.Tq(1,"partial")
B.c27=new A.Tq(2,"full")
B.o5=new A.Tq(3,"finish")})();(function staticFields(){$.wf=C.cT()
$.cCX=null
$.cOn=!1
$.cOo=C.b([A.cEE(),A.doP(),A.doU(),A.doV(),A.doW(),A.doX(),A.doY(),A.doZ(),A.dp_(),A.dp0(),A.doQ(),A.doR(),A.doS(),A.doT(),A.cEE(),A.cEE()],C.W("E<z(rm,z,z)>"))
$.ii=null
$.cJ3=C.cT()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"duj","cWM",()=>A.cCF(B.rl,B.LA,257,286,15))
x($,"dui","cWL",()=>A.cCF(B.Pg,B.rg,0,30,15))
x($,"duh","cWK",()=>A.cCF(null,B.aGS,0,19,7))
x($,"dqQ","cUN",()=>A.alj(B.biR))
x($,"dqP","cUM",()=>A.alj(B.b69))
x($,"dxX","cxV",()=>{var v=null,u="ISOSpeed"
return C.w([11,A.b9("ProcessingSoftware",B.ci,v),254,A.b9("SubfileType",B.dt,1),255,A.b9("OldSubfileType",B.dt,1),256,A.b9("ImageWidth",B.dt,1),257,A.b9("ImageLength",B.dt,1),258,A.b9("BitsPerSample",B.bY,1),259,A.b9("Compression",B.bY,1),262,A.b9("PhotometricInterpretation",B.bY,1),263,A.b9("Thresholding",B.bY,1),264,A.b9("CellWidth",B.bY,1),265,A.b9("CellLength",B.bY,1),266,A.b9("FillOrder",B.bY,1),269,A.b9("DocumentName",B.ci,v),270,A.b9("ImageDescription",B.ci,v),271,A.b9("Make",B.ci,v),272,A.b9("Model",B.ci,v),273,A.b9("StripOffsets",B.dt,v),274,A.b9("Orientation",B.bY,1),277,A.b9("SamplesPerPixel",B.bY,1),278,A.b9("RowsPerStrip",B.dt,1),279,A.b9("StripByteCounts",B.dt,1),280,A.b9("MinSampleValue",B.bY,1),281,A.b9("MaxSampleValue",B.bY,1),282,A.b9("XResolution",B.ex,1),283,A.b9("YResolution",B.ex,1),284,A.b9("PlanarConfiguration",B.bY,1),285,A.b9("PageName",B.ci,v),286,A.b9("XPosition",B.ex,1),287,A.b9("YPosition",B.ex,1),290,A.b9("GrayResponseUnit",B.bY,1),291,A.b9("GrayResponseCurve",B.aA,v),292,A.b9("T4Options",B.aA,v),293,A.b9("T6Options",B.aA,v),296,A.b9("ResolutionUnit",B.bY,1),297,A.b9("PageNumber",B.bY,2),300,A.b9("ColorResponseUnit",B.aA,v),301,A.b9("TransferFunction",B.bY,768),305,A.b9("Software",B.ci,v),306,A.b9("DateTime",B.ci,v),315,A.b9("Artist",B.ci,v),316,A.b9("HostComputer",B.ci,v),317,A.b9("Predictor",B.bY,1),318,A.b9("WhitePoint",B.ex,2),319,A.b9("PrimaryChromaticities",B.ex,6),320,A.b9("ColorMap",B.bY,v),321,A.b9("HalftoneHints",B.bY,2),322,A.b9("TileWidth",B.dt,1),323,A.b9("TileLength",B.dt,1),324,A.b9("TileOffsets",B.dt,v),325,A.b9("TileByteCounts",B.aA,v),326,A.b9("BadFaxLines",B.aA,v),327,A.b9("CleanFaxData",B.aA,v),328,A.b9("ConsecutiveBadFaxLines",B.aA,v),332,A.b9("InkSet",B.aA,v),333,A.b9("InkNames",B.aA,v),334,A.b9("NumberofInks",B.aA,v),336,A.b9("DotRange",B.aA,v),337,A.b9("TargetPrinter",B.ci,v),338,A.b9("ExtraSamples",B.aA,v),339,A.b9("SampleFormat",B.bY,1),340,A.b9("SMinSampleValue",B.aA,v),341,A.b9("SMaxSampleValue",B.aA,v),342,A.b9("TransferRange",B.aA,v),343,A.b9("ClipPath",B.aA,v),512,A.b9("JPEGProc",B.aA,v),513,A.b9("JPEGInterchangeFormat",B.aA,v),514,A.b9("JPEGInterchangeFormatLength",B.aA,v),529,A.b9("YCbCrCoefficients",B.ex,3),530,A.b9("YCbCrSubSampling",B.bY,1),531,A.b9("YCbCrPositioning",B.bY,1),532,A.b9("ReferenceBlackWhite",B.ex,6),700,A.b9("ApplicationNotes",B.bY,1),18246,A.b9("Rating",B.bY,1),33421,A.b9("CFARepeatPatternDim",B.aA,v),33422,A.b9("CFAPattern",B.aA,v),33423,A.b9("BatteryLevel",B.aA,v),33432,A.b9("Copyright",B.ci,v),33434,A.b9("ExposureTime",B.ex,1),33437,A.b9("FNumber",B.ex,v),33723,A.b9("IPTC-NAA",B.dt,1),34665,A.b9("ExifOffset",B.aA,v),34675,A.b9("InterColorProfile",B.aA,v),34850,A.b9("ExposureProgram",B.bY,1),34852,A.b9("SpectralSensitivity",B.ci,v),34853,A.b9("GPSOffset",B.aA,v),34855,A.b9(u,B.dt,1),34856,A.b9("OECF",B.aA,v),34864,A.b9("SensitivityType",B.bY,1),34866,A.b9("RecommendedExposureIndex",B.dt,1),34867,A.b9(u,B.dt,1),36864,A.b9("ExifVersion",B.i3,v),36867,A.b9("DateTimeOriginal",B.ci,v),36868,A.b9("DateTimeDigitized",B.ci,v),36880,A.b9("OffsetTime",B.ci,v),36881,A.b9("OffsetTimeOriginal",B.ci,v),36882,A.b9("OffsetTimeDigitized",B.ci,v),37121,A.b9("ComponentsConfiguration",B.i3,v),37122,A.b9("CompressedBitsPerPixel",B.aA,v),37377,A.b9("ShutterSpeedValue",B.aA,v),37378,A.b9("ApertureValue",B.aA,v),37379,A.b9("BrightnessValue",B.aA,v),37380,A.b9("ExposureBiasValue",B.aA,v),37381,A.b9("MaxApertureValue",B.aA,v),37382,A.b9("SubjectDistance",B.aA,v),37383,A.b9("MeteringMode",B.aA,v),37384,A.b9("LightSource",B.aA,v),37385,A.b9("Flash",B.aA,v),37386,A.b9("FocalLength",B.aA,v),37396,A.b9("SubjectArea",B.aA,v),37500,A.b9("MakerNote",B.i3,v),37510,A.b9("UserComment",B.i3,v),37520,A.b9("SubSecTime",B.aA,v),37521,A.b9("SubSecTimeOriginal",B.aA,v),37522,A.b9("SubSecTimeDigitized",B.aA,v),40091,A.b9("XPTitle",B.aA,v),40092,A.b9("XPComment",B.aA,v),40093,A.b9("XPAuthor",B.aA,v),40094,A.b9("XPKeywords",B.aA,v),40095,A.b9("XPSubject",B.aA,v),40960,A.b9("FlashPixVersion",B.aA,v),40961,A.b9("ColorSpace",B.bY,1),40962,A.b9("ExifImageWidth",B.bY,1),40963,A.b9("ExifImageLength",B.bY,1),40964,A.b9("RelatedSoundFile",B.aA,v),40965,A.b9("InteroperabilityOffset",B.aA,v),41483,A.b9("FlashEnergy",B.aA,v),41484,A.b9("SpatialFrequencyResponse",B.aA,v),41486,A.b9("FocalPlaneXResolution",B.aA,v),41487,A.b9("FocalPlaneYResolution",B.aA,v),41488,A.b9("FocalPlaneResolutionUnit",B.aA,v),41492,A.b9("SubjectLocation",B.aA,v),41493,A.b9("ExposureIndex",B.aA,v),41495,A.b9("SensingMethod",B.aA,v),41728,A.b9("FileSource",B.aA,v),41729,A.b9("SceneType",B.aA,v),41730,A.b9("CVAPattern",B.aA,v),41985,A.b9("CustomRendered",B.aA,v),41986,A.b9("ExposureMode",B.aA,v),41987,A.b9("WhiteBalance",B.aA,v),41988,A.b9("DigitalZoomRatio",B.aA,v),41989,A.b9("FocalLengthIn35mmFilm",B.aA,v),41990,A.b9("SceneCaptureType",B.aA,v),41991,A.b9("GainControl",B.aA,v),41992,A.b9("Contrast",B.aA,v),41993,A.b9("Saturation",B.aA,v),41994,A.b9("Sharpness",B.aA,v),41995,A.b9("DeviceSettingDescription",B.aA,v),41996,A.b9("SubjectDistanceRange",B.aA,v),42016,A.b9("ImageUniqueID",B.aA,v),42032,A.b9("CameraOwnerName",B.ci,v),42033,A.b9("BodySerialNumber",B.ci,v),42034,A.b9("LensSpecification",B.aA,v),42035,A.b9("LensMake",B.ci,v),42036,A.b9("LensModel",B.ci,v),42037,A.b9("LensSerialNumber",B.ci,v),42240,A.b9("Gamma",B.ex,1),50341,A.b9("PrintIM",B.aA,v),59932,A.b9("Padding",B.aA,v),59933,A.b9("OffsetSchema",B.aA,v),65e3,A.b9("OwnerName",B.ci,v),65001,A.b9("SerialNumber",B.ci,v)],y.p,C.W("aji"))})
w($,"dtv","aPg",()=>C.J9(511))
w($,"dtw","cxF",()=>C.J9(511))
w($,"dty","cxG",()=>A.cLc(2041))
w($,"dtz","cxH",()=>A.cLc(225))
w($,"dtx","qs",()=>C.J9(766))
x($,"ds7","cVv",()=>A.cJT(0,0,0))
x($,"duN","pi",()=>C.J9(1))
x($,"duO","qu",()=>A.d4y(D.T.gal($.pi()),0,null))
x($,"duG","ph",()=>A.d6l(1))
x($,"duH","qt",()=>J.cZh(D.dy.gal($.ph()),0,null))
x($,"duI","id",()=>C.d6o(1))
x($,"duK","m4",()=>J.cy4(D.ct.gal($.id()),0,null))
x($,"duJ","FA",()=>A.d3a(D.ct.gal($.id())))
x($,"duD","aPi",()=>C.cAv(1))
x($,"duE","cxK",()=>A.cO4(D.de.gal($.aPi()),0))
x($,"duB","cFg",()=>C.bb8(1))
x($,"duC","cX1",()=>A.cO4(D.hp.gal($.cFg()),0))
x($,"duL","cFh",()=>A.daU(1))
x($,"duM","cX3",()=>{var v=$.cFh()
return A.d3b(v.gal(v))})})()};
(a=>{a["yUXpYUMY9nYsyh50vGTp+An/Ieo="]=a.current})($__dart_deferred_initializers__);