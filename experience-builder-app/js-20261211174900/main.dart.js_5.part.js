((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,A={
amH(d){var x=new A.b53()
x.aIJ(d)
return x},
b53:function b53(){this.a=$
this.b=0
this.c=2147483647},
btZ:function btZ(){},
cnb:function cnb(){},
bu_:function bu_(){},
cnc:function cnc(){},
d0X(d,e,f,g){var x=A.cBr(),w=A.cBr(),v=A.cBr(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aXJ(d,f,x,w,v,u,t,s)
x.aOX(e,g)
x.aOW(B.of)
return x},
cHd(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cBr(){return new A.bRn()},
dcq(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.dcr(r,s)
v&2&&C.I(d)
d[t]=r}},
dcr(d,e){var x,w=0
do{x=A.qv(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.qv(w,1)},
cOn(d){return d<256?B.Pl[d]:B.Pl[256+A.qv(d,7)]},
cBH(d,e,f,g,h){return new A.chV(d,e,f,g,h)},
qv(d,e){if(d>=0)return D.i.n8(d,e)
else return D.i.n8(d,e)+D.i.ei(2,(~e>>>0)+65536&65535)},
TX:function TX(d,e){this.a=d
this.b=e},
aXJ:function aXJ(d,e,f,g,h,i,j,k){var _=this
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
_.am=_.ap=_.ad=_.a8=_.D=_.bA=_.bN=_.y2=_.y1=_.xr=$},
tJ:function tJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bRn:function bRn(){this.c=this.b=this.a=$},
chV:function chV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b6a:function b6a(d,e){var _=this
_.a=d
_.b=null
_.c=e
_.e=_.d=0},
btY:function btY(){},
azS:function azS(){},
agm:function agm(d,e){this.a=d
this.b=e},
anm(d,e,f,g){var x,w,v=new A.b6g(e)
if(g==null)g=0
if(f==null)f=d.length-g
x=d.length
if(g+f>x)f=x-g
w=y.D.b(d)?d:new Uint8Array(C.cE(d))
x=J.dW(D.T.gal(w),w.byteOffset+g,f)
v.b=x
v.d=x.length
return v},
b6g:function b6g(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
b6h:function b6h(){},
czF(d,e){var x=e==null?32768:e
return new A.arf(new Uint8Array(x),d)},
arf:function arf(d,e){this.b=0
this.c=d
this.a=e},
be9:function be9(){},
aUQ:function aUQ(d,e){this.a=d
this.b=e},
iD:function iD(d){this.a=-1
this.b=d},
Oi:function Oi(d){this.a=d},
Oj:function Oj(d){this.a=d},
Ok:function Ok(d){this.a=d},
Ol:function Ol(d){this.a=d},
Om:function Om(d){this.a=d},
On:function On(d){this.a=d},
Op:function Op(d,e){this.a=d
this.b=e},
Oq:function Oq(d){this.a=d},
Or:function Or(d,e){this.a=d
this.b=e},
Os:function Os(d){this.a=d},
Ot:function Ot(d,e){this.a=d
this.b=e},
d_N(d,e,f,g){var x=new A.GO(new Uint8Array(4))
x.aIz(d,e,f,g)
return x},
zc:function zc(d){this.a=d},
ahf:function ahf(d){this.a=d},
GO:function GO(d){this.a=d},
aQi(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=B.a0v.h(0,f)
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
ag4:function ag4(d,e){this.a=d
this.b=e},
Zc(d){var x=new A.Ph(C.O(y.N,y.P))
x.aIK(d)
return x},
cyr(d){var x=new A.Ph(C.O(y.N,y.P))
x.n_(0,d)
return x},
Ph:function Ph(d){this.a=d},
aDF:function aDF(d,e){this.a=d
this.b=e},
b7(d,e,f){return new A.akG(d,e)},
akG:function akG(d,e){this.a=d
this.b=e},
uv:function uv(d){this.a=d},
b5i:function b5i(d){this.a=d},
cJ0(d){var x=new A.qV(C.O(y.p,y.r),new A.uv(C.O(y.N,y.P)))
x.bdq(d)
return x},
qV:function qV(d,e){this.a=d
this.b=e},
b5j:function b5j(d){this.a=d},
b5k:function b5k(d){this.a=d},
cJ7(d,e){var x=new A.IA(new Uint16Array(e))
x.aIP(d,e)
return x},
cJ2(d,e){var x=new A.wZ(new Uint32Array(e))
x.aIM(d,e)
return x},
cJ3(d,e){var x,w=J.hu(e,y.i)
for(x=0;x<e;++x)w[x]=new A.RJ(d.ae(),d.ae())
return new A.Iw(w)},
cJ6(d,e){var x=new A.Iz(new Int16Array(e))
x.aIO(d,e)
return x},
cJ4(d,e){var x=new A.Ix(new Int32Array(e))
x.aIN(d,e)
return x},
cJ5(d,e){var x,w,v,u,t=J.hu(e,y.i)
for(x=0;x<e;++x){w=d.ae()
v=$.ik()
v.$flags&2&&C.I(v)
v[0]=w
w=$.m0()
u=w[0]
v[0]=d.ae()
t[x]=new A.RJ(u,w[0])}return new A.Iy(t)},
cJ8(d,e){var x=new A.PP(new Float32Array(e))
x.aIQ(d,e)
return x},
cJ1(d,e){var x=new A.PO(new Float64Array(e))
x.aIL(d,e)
return x},
nt:function nt(d,e){this.a=d
this.b=e},
kF:function kF(){},
zO:function zO(d){this.a=d},
Iv:function Iv(d){this.a=d},
IA:function IA(d){this.a=d},
wZ:function wZ(d){this.a=d},
Iw:function Iw(d){this.a=d},
D7:function D7(d){this.a=d},
Iz:function Iz(d){this.a=d},
Ix:function Ix(d){this.a=d},
Iy:function Iy(d){this.a=d},
PP:function PP(d){this.a=d},
PO:function PO(d){this.a=d},
PQ:function PQ(d){this.a=d},
cG9(d){var x,w,v=new A.aTA()
if(!A.cxx(d))C.aA(A.cn("Not a bitmap file."))
d.d+=2
x=d.ae()
w=$.ik()
w.$flags&2&&C.I(w)
w[0]=x
x=$.m0()
d.d+=4
w[0]=d.ae()
v.b=x[0]
return v},
cxx(d){if(d.c-d.d<2)return!1
return A.cB(d,null,0).au()===19778},
cZS(d,e){var x,w,v,u,t=e==null?A.cG9(d):e,s=d.d,r=d.ae(),q=d.ae(),p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m0()
x=q[0]
p[0]=d.ae()
q=q[0]
w=d.au()
v=d.au()
u=B.Tm[d.ae()]
d.ae()
p[0]=d.ae()
p[0]=d.ae()
p=d.ae()
d.ae()
s=new A.Gr(t,x,q,r,w,v,u,p,s)
s.a8I(d,e)
return s},
mG:function mG(d,e){this.a=d
this.b=e},
aTA:function aTA(){this.b=$},
Gr:function Gr(d,e,f,g,h,i,j,k,l){var _=this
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
Xf:function Xf(d){this.a=$
this.b=null
this.c=d},
aTz:function aTz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXT:function aXT(d){this.a=$
this.b=null
this.c=d},
aXr:function aXr(){},
aXv:function aXv(){},
akN:function akN(d){this.c=d},
anp:function anp(d,e,f,g){var _=this
_.r=d
_.w=e
_.x=f
_.b=_.a=0
_.c=g},
Pl:function Pl(d,e){this.a=d
this.b=e},
HC:function HC(d,e){this.a=d
this.b=e},
akO:function akO(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
cHS(d,e,f,g){var x,w
switch(d.a){case 1:return new A.b6m(f,e)
case 2:return new A.anr(f,g==null?1:g,e)
case 3:return new A.anr(f,g==null?16:g,e)
case 4:x=g==null?32:g
w=new A.b6k(f,x,e)
w.aIV(e,f,x)
return w
case 5:return new A.b6l(f,g==null?16:g,e)
case 6:return new A.anp(f,g==null?32:g,!1,e)
case 7:return new A.anp(f,g==null?32:g,!0,e)
default:throw C.t(A.cn("Invalid compression type: "+d.j(0)))}},
uk:function uk(d,e){this.a=d
this.b=e},
b04:function b04(){},
b6j:function b6j(){},
d2b(d,e,f,g){var x,w,v,u,t,s,r,q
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
for(q=0;q<16384;++q)r[q]=new A.akP()
A.d2c(d,e-20,w,v,s)
if(u>8*(e-(d.d-x)))throw C.t(A.cn("Error in header for Huffman-encoded data (invalid number of bits)."))
A.d28(s,w,v,r)
A.d2a(s,r,d,u,v,g,f)},
d2a(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p="Error in Huffman-encoded data (invalid code).",o=C.b([0,0],y.t),n=f.d+D.i.b8(g+7,8)
for(x=0;f.d<n;){A.cyt(o,f)
for(;w=o[1],w>=14;){v=e[D.i.n8(o[0],w-14)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cyu(v.b,h,o,f,j,x,i)}else{if(v.c==null)throw C.t(A.cn(p))
for(t=0;t<v.b;++t){s=d[v.c[t]]&63
while(!0){w=o[1]
if(!(w<s&&f.d<n))break
A.cyt(o,f)}if(w>=s){u=v.c
w-=s
if(d[u[t]]>>>6===(D.i.n8(o[0],w)&D.i.ei(1,s)-1)>>>0){o[1]=w
r=A.cyu(u[t],h,o,f,j,x,i)
x=r
break}}}if(t===v.b)throw C.t(A.cn(p))}}}q=8-g&7
o[0]=D.i.Y(o[0],q)
o[1]=o[1]-q
for(;w=o[1],w>0;){v=e[D.i.eD(o[0],14-w)&16383]
u=v.a
if(u!==0){o[1]=w-u
x=A.cyu(v.b,h,o,f,j,x,i)}else throw C.t(A.cn(p))}if(x!==i)throw C.t(A.cn("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
cyu(d,e,f,g,h,i,j){var x,w,v,u,t,s="Error in Huffman-encoded data (decoded data are longer than expected)."
if(d===e){if(f[1]<8)A.cyt(f,g)
x=f[1]-8
f[1]=x
w=D.i.n8(f[0],x)&255
if(i+w>j)throw C.t(A.cn(s))
v=h[i-1]
for(x=h.$flags|0;u=w-1,w>0;w=u,i=t){t=i+1
x&2&&C.I(h)
h[i]=v}}else{if(i<j){h.toString
t=i+1
h.$flags&2&&C.I(h)
h[i]=d}else throw C.t(A.cn(s))
i=t}return i},
d28(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n="Error in Huffman-encoded data (invalid code table entry)."
for(x=y.t,w=y.p;e<=f;++e){v=d[e]
u=v>>>6
t=v&63
if(D.i.ij(u,t)!==0)throw C.t(A.cn(n))
if(t>14){s=g[D.i.fU(u,t-14)]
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
d2c(d,e,f,g,h){var x,w,v,u,t,s="Error in Huffman-encoded data (unexpected end of code table data).",r="Error in Huffman-encoded data (code table is longer than expected).",q=d.d,p=C.b([0,0],y.t)
for(x=g+1;f<=g;++f){if(d.d-q>e)throw C.t(A.cn(s))
w=A.cHT(6,p,d)
h[f]=w
if(w===63){if(d.d-q>e)throw C.t(A.cn(s))
v=A.cHT(8,p,d)+6
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}else if(w>=59){v=w-59+2
if(f+v>x)throw C.t(A.cn(r))
for(;u=v-1,v!==0;v=u,f=t){t=f+1
h[f]=0}--f}}A.d29(h)},
d29(d){var x,w,v,u,t,s=C.ca(59,0,!1,y.p)
for(x=0;x<65537;++x){w=d[x]
s[w]=s[w]+1}for(v=0,x=58;x>0;--x,v=u){u=v+s[x]>>>1
s[x]=v}for(x=0;x<65537;++x){t=d[x]
if(t>0){w=s[t]
s[t]=w+1
d[x]=(t|w<<6)>>>0}}},
cyt(d,e){d[0]=((d[0]<<8|e.cu())&-1)>>>0
d[1]=(d[1]+8&-1)>>>0},
cHT(d,e,f){var x
for(;x=e[1],x<d;){e[0]=((e[0]<<8|J.K(f.a,f.d++))&-1)>>>0
e[1]=(e[1]+8&-1)>>>0}x-=d
e[1]=x
return(D.i.n8(e[0],x)&D.i.ei(1,d)-1)>>>0},
akP:function akP(){this.b=this.a=0
this.c=null},
d2d(d){var x=new A.akQ(C.b([],y.m))
x.a8K(d)
return x},
d2e(d){var x=A.dd(d,!1,null,0)
if(x.ae()!==20000630)return!1
if(x.cu()!==2)return!1
if((x.qm()&4294967289)>>>0!==0)return!1
return!0},
akQ:function akQ(d){var _=this
_.b=_.a=0
_.c=d
_.d=null
_.e=$},
cJq(d,e,f){var x=new A.anq(d,C.b([],y.Q),C.O(y.N,y.n),B.GT,e)
x.aIE(d,e,f)
return x},
Zj:function Zj(){},
b06:function b06(d,e){this.a=d
this.b=e},
anq:function anq(d,e,f,g,h){var _=this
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
b6k:function b6k(d,e,f){var _=this
_.r=null
_.w=d
_.x=e
_.y=$
_.z=null
_.b=_.a=0
_.c=f},
aI0:function aI0(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
b6l:function b6l(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b6m:function b6m(d,e){var _=this
_.r=null
_.w=d
_.b=_.a=0
_.c=e},
anr:function anr(d,e,f){var _=this
_.w=d
_.x=e
_.y=null
_.b=_.a=0
_.c=f},
b05:function b05(){this.a=null},
cID(d){var x=new Uint8Array(d*3)
return new A.a_5(A.d3a(d),d,null,new A.uS(x,d,3))},
d39(d){return new A.a_5(d.a,d.b,d.c,A.cKQ(d.d))},
d3a(d){var x
for(x=1;x<=8;++x)if(D.i.ei(1,x)>=d)return x
return 0},
a_5:function a_5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_6:function a_6(){},
ans:function ans(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=$},
am0:function am0(d){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=d},
b3w:function b3w(){var _=this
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
cIX(d){var x,w,v,u
if(d.au()!==0)return null
x=d.au()
if(x>=3)return null
if(B.app[x]===B.HA)return null
w=d.au()
v=J.hu(w,y.Y)
for(u=0;u<w;++u){J.K(d.a,d.d++)
J.K(d.a,d.d++)
J.K(d.a,d.d++);++d.d
d.au()
d.au()
v[u]=new A.amZ(d.ae(),d.ae())}return new A.b5e(w,v)},
PM:function PM(d,e){this.a=d
this.b=e},
b5e:function b5e(d,e){this.d=d
this.e=e},
amZ:function amZ(d,e){this.d=d
this.e=e},
b5d:function b5d(d,e,f,g,h,i,j,k,l){var _=this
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
amY:function amY(){this.b=this.a=null},
ahl:function ahl(d,e,f){this.e=d
this.f=e
this.r=f},
If:function If(){},
Ig:function Ig(d){this.a=d},
a_q:function a_q(d){this.a=d},
b6H:function b6H(){this.d=null},
Du:function Du(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.y=_.x=_.w=_.r=_.f=_.e=$},
b6K(){var x=C.ca(4,null,!1,y.a7),w=C.b([],y.j),v=y.bT,u=J.xa(0,v)
v=J.xa(0,v)
return new A.b6J(new A.Ph(C.O(y.N,y.P)),x,w,u,v,C.b([],y.E))},
b6J:function b6J(d,e,f,g,h,i){var _=this
_.b=_.a=$
_.e=_.d=_.c=null
_.r=d
_.w=e
_.x=f
_.y=g
_.z=h
_.Q=i},
b6L:function b6L(d,e){this.a=d
this.b=e},
Us:function Us(d){this.a=d
this.b=0},
anC:function anC(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=d
_.z=e},
b6N:function b6N(){this.b=this.a=0},
b6O:function b6O(){this.r=this.f=$},
anD:function anD(d,e,f,g,h,i,j,k){var _=this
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
Qo:function Qo(){},
Rp:function Rp(d,e){this.a=d
this.b=e},
a2g:function a2g(d,e){this.a=d
this.b=e},
a2i:function a2i(){},
ant:function ant(d,e,f,g,h,i,j,k,l){var _=this
_.y=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cza(){var x=y.N
return new A.b6n(C.O(x,x),C.b([],y.d),C.b([],y.t))},
DZ:function DZ(d,e){this.a=d
this.b=e},
bgr:function bgr(){},
b6n:function b6n(d,e,f){var _=this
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
a2h:function a2h(d){var _=this
_.a=d
_.c=_.b=0
_.d=$
_.e=0},
E_:function E_(d,e){this.a=d
this.b=e},
Kp:function Kp(d){this.b=this.a=0
this.e=d},
bgs:function bgs(d){this.b=this.a=null
this.c=d},
bgt:function bgt(){},
asB:function asB(){this.a=null},
asC:function asC(){this.a=null},
xG:function xG(){},
asE:function asE(){this.a=null},
asF:function asF(){this.a=null},
asI:function asI(){this.a=null},
asJ:function asJ(){this.a=null},
a2x:function a2x(d){this.b=d},
asH:function asH(){this.c=null},
bhc:function bhc(){var _=this
_.w=_.r=_.f=_.e=$},
Ry:function Ry(d){this.a=d
this.c=null},
cA1(d){var x=new A.bhe(C.O(y.p,y.a2))
x.aJc(d)
return x},
cA5(d,e,f,g){var x=d/255,w=e/255,v=f/255,u=g/255,t=w*(1-v),s=x*(1-u)
return D.k.F(D.k.ao((2*x<v?2*w*x+t+s:u*v-2*(v-x)*(u-w)+t+s)*255,0,255))},
bhf(d,e){if(e===0)return 0
return D.i.F(D.i.ao(D.k.F(255*(1-(1-d/255)/(e/255))),0,255))},
bhh(d,e){return D.i.F(D.i.ao(d+e-255,0,255))},
cA7(d,e){return D.i.F(D.i.ao(255-(255-e)*(255-d),0,255))},
bhg(d,e){if(e===255)return 255
return D.k.F(D.k.ao(d/255/(1-e/255)*255,0,255))},
cA8(d,e){var x=d/255,w=e/255,v=1-w
return D.k.af(255*(v*w*x+w*(1-v*(1-x))))},
cA3(d,e){var x=e/255,w=d/255
if(w<0.5)return D.k.af(510*x*w)
else return D.k.af(255*(1-2*(1-x)*(1-w)))},
cA9(d,e){if(e<128)return A.bhf(d,2*e)
else return A.bhg(d,2*(e-128))},
cA4(d,e){var x
if(e<128)return A.bhh(d,2*e)
else{x=2*(e-128)
return x+d>255?255:d+x}},
cA6(d,e){return e<128?Math.min(d,2*e):Math.max(d,2*(e-128))},
cA2(d,e){return D.k.af(e+d-2*e*d/255)},
q3(d,e,f){var x
if(d==null)x=0
else x=f===1?d[e]:(d[e]<<8|d[e+1])>>>8
return x},
cLs(b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=C.O(y.p,y.aG)
for(x=b8.length,w=0;v=b8.length,w<v;b8.length===x||(0,C.a2)(b8),++w){u=b8[w]
b3.m(0,u.a,u)}if(b5===8)t=1
else t=b5===16?2:-1
s=A.is(b2,b2,B.aJ,0,B.bQ,b7,b2,0,v,b2,B.aJ,b6,!1)
if(t===-1)throw C.t(A.cn("PSD: unsupported bit depth: "+C.A(b5)))
r=b3.h(0,0)
q=b3.h(0,1)
p=b3.h(0,2)
o=b3.h(0,-1)
n=-t
for(x=s.a,x=x.ga9(x),m=v>=5,l=v===4,k=v>=2,v=v>=4;x.v();){j=x.gP(x)
n+=t
switch(b4){case B.a5w:j.saC(0,A.q3(r.c,n,t))
j.saM(A.q3(q.c,n,t))
j.saN(0,A.q3(p.c,n,t))
j.saL(0,v?A.q3(o.c,n,t):255)
if(j.gaL(j)!==0){j.saC(0,(j.gaC(j)+j.gaL(j)-255)*255/j.gaL(j))
j.saM((j.gaM()+j.gaL(j)-255)*255/j.gaL(j))
j.saN(0,(j.gaN(j)+j.gaL(j)-255)*255/j.gaL(j))}break
case B.a5y:i=A.q3(r.c,n,t)
h=A.q3(q.c,n,t)
g=A.q3(p.c,n,t)
f=v?A.q3(o.c,n,t):255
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
case B.a5v:a8=A.q3(r.c,n,t)
f=k?A.q3(o.c,n,t):255
j.saC(0,a8)
j.saM(a8)
j.saN(0,a8)
j.saL(0,f)
break
case B.a5x:a9=A.q3(r.c,n,t)
b0=A.q3(q.c,n,t)
e=A.q3(p.c,n,t)
b1=A.q3(b3.h(0,l?-1:3).c,n,t)
f=m?A.q3(o.c,n,t):255
a7=A.cR1(255-a9,255-b0,255-e,255-b1)
j.saC(0,a7[0])
j.saM(a7[1])
j.saN(0,a7[2])
j.saL(0,f)
break
default:throw C.t(A.cn("Unhandled color mode: "+C.A(b4)))}}return s},
v0:function v0(d,e){this.a=d
this.b=e},
bhe:function bhe(d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.x=_.w=$
_.y=null
_.z=d
_.as=$
_.ay=_.ax=_.at=null},
asD:function asD(){},
asG:function asG(d,e,f){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=d
_.ch=e
_.cx=null
_.cy=f},
d7A(d,e){var x,w
switch(d){case"lsct":x=new A.asH()
w=e.c-e.d
e.ae()
if(w>=12){if(e.iM(4)!=="8BIM")C.aA(A.cn("Invalid key in layer additional data"))
x.c=e.iM(4)}if(w>=16)e.ae()
return x
default:return new A.a2x(e)}},
Rz:function Rz(){},
bhd:function bhd(){this.a=null},
a2z:function a2z(){},
v1:function v1(d,e,f){this.a=d
this.b=e
this.c=f},
lL:function lL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2y:function a2y(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
RA:function RA(d){var _=this
_.b=0
_.c=d
_.Q=_.r=_.f=0},
asK:function asK(){this.y=this.b=this.a=0},
Au(d,e){return(B.rP[d>>>8]<<17|B.rP[e>>>8]<<16|B.rP[d&255]<<1|B.rP[e&255])>>>0},
tg:function tg(d){var _=this
_.a=d
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
bhj:function bhj(){this.b=this.a=null},
awE:function awE(d){var _=this
_.b=_.a=0
_.c=d
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
oU:function oU(d,e){this.a=d
this.b=e},
bqA:function bqA(){this.a=null
this.b=$},
bqM:function bqM(d){this.a=d
this.c=this.b=0},
awH:function awH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=h},
cAM(d,e,f){var x=new A.bqO(e,d),w=y.s
x.e=C.ca(e,null,!1,w)
x.f=C.ca(e,null,!1,w)
return x},
bqO:function bqO(d,e){var _=this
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
awI:function awI(d,e,f,g){var _=this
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
LR:function LR(d,e){this.a=d
this.b=e},
ld:function ld(d,e){this.a=d
this.b=e},
tx:function tx(d,e){this.a=d
this.b=e},
bqP:function bqP(d){var _=this
_.b=_.a=0
_.d=null
_.f=d},
cK_(){return new A.b8u(new Uint8Array(4096))},
b8u:function b8u(d){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=d
_.z=_.y=$
_.Q=null
_.as=$},
bqN:function bqN(){this.b=this.a=null
this.c=$},
cB2(d,e){var x=new Int32Array(4),w=new Int32Array(4),v=new Int8Array(4),u=new Int8Array(4),t=C.ca(8,null,!1,y.ak),s=C.ca(4,null,!1,y.Z)
return new A.bs4(d,e,new A.bsa(),new A.bse(),new A.bs6(x,w),new A.bsg(v,u),t,s,new Uint8Array(4))},
cNC(d,e,f){if(f===0)if(d===0)return e===0?6:5
else return e===0?4:0
return f},
bs4:function bs4(d,e,f,g,h,i,j,k,l){var _=this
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
_.a8=_.D=$
_.ad=null
_.ap=$},
bsh:function bsh(){},
cNz(d){var x=new A.a5U(d)
x.b=254
x.c=0
x.d=-8
return x},
a5U:function a5U(d){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=!1},
fd(d,e,f){return D.i.ke(D.i.Y(d+2*e+f+2,2),32)},
daM(d){var x,w=C.b([A.fd(J.K(d.a,d.d+-33),J.K(d.a,d.d+-32),J.K(d.a,d.d+-31)),A.fd(J.K(d.a,d.d+-32),J.K(d.a,d.d+-31),J.K(d.a,d.d+-30)),A.fd(J.K(d.a,d.d+-31),J.K(d.a,d.d+-30),J.K(d.a,d.d+-29)),A.fd(J.K(d.a,d.d+-30),J.K(d.a,d.d+-29),J.K(d.a,d.d+-28))],y.t)
for(x=0;x<4;++x)d.xZ(x*32,4,w)},
daE(d){var x=J.K(d.a,d.d+-33),w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=A.cB(d,null,0),r=s.La(),q=A.fd(x,w,v)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.La()
r=A.fd(w,v,u)
q.$flags&2&&C.I(q)
q[0]=16843009*r
s.d+=32
r=s.La()
q=A.fd(v,u,t)
r.$flags&2&&C.I(r)
r[0]=16843009*q
s.d+=32
q=s.La()
r=A.fd(u,t,t)
q.$flags&2&&C.I(q)
q[0]=16843009*r},
daC(d){var x,w,v,u
for(x=4,w=0;w<4;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
x=D.i.Y(x,3)
for(w=0;w<4;++w){v=d.a
u=d.d+w*32
J.w0(v,u,u+4,x)}},
cB3(d,e){var x,w,v,u,t,s=255-J.K(d.a,d.d+-33)
for(x=0,w=0;w<e;++w){v=s+J.K(d.a,d.d+(x-1))
for(u=0;u<e;++u){t=$.qy()[v+J.K(d.a,d.d+(-32+u))]
J.cf(d.a,d.d+(x+u),t)}x+=32}},
daK(d){A.cB3(d,4)},
daL(d){A.cB3(d,8)},
daJ(d){A.cB3(d,16)},
daI(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95),s=J.K(d.a,d.d+-33),r=J.K(d.a,d.d+-32),q=J.K(d.a,d.d+-31),p=J.K(d.a,d.d+-30),o=J.K(d.a,d.d+-29)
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
daH(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
daO(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+-33),t=J.K(d.a,d.d+-32),s=J.K(d.a,d.d+-31),r=J.K(d.a,d.d+-30),q=J.K(d.a,d.d+-29),p=D.i.ke(D.i.Y(u+t+1,1),32)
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
daN(d){var x,w=J.K(d.a,d.d+-32),v=J.K(d.a,d.d+-31),u=J.K(d.a,d.d+-30),t=J.K(d.a,d.d+-29),s=J.K(d.a,d.d+-28),r=J.K(d.a,d.d+-27),q=J.K(d.a,d.d+-26),p=J.K(d.a,d.d+-25)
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
daF(d){var x,w=J.K(d.a,d.d+-1),v=J.K(d.a,d.d+31),u=J.K(d.a,d.d+63),t=J.K(d.a,d.d+95)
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
daD(d){var x=J.K(d.a,d.d+-1),w=J.K(d.a,d.d+31),v=J.K(d.a,d.d+63),u=J.K(d.a,d.d+95),t=J.K(d.a,d.d+-33),s=J.K(d.a,d.d+-32),r=J.K(d.a,d.d+-31),q=J.K(d.a,d.d+-30),p=D.i.ke(D.i.Y(x+t+1,1),32)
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
daZ(d){var x
for(x=0;x<16;++x)d.qf(x*32,16,d,-32)},
daX(d){var x,w,v,u,t
for(x=0,w=16;w>0;--w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.w0(u,t,t+16,v)
x+=32}},
bs8(d,e){var x,w,v
for(x=0;x<16;++x){w=e.a
v=e.d+x*32
J.w0(w,v,v+16,d)}},
daP(d){var x,w
for(x=16,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))+J.K(d.a,d.d+(w-32))
A.bs8(D.i.Y(x,5),d)},
daR(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bs8(D.i.Y(x,4),d)},
daQ(d){var x,w
for(x=8,w=0;w<16;++w)x+=J.K(d.a,d.d+(w-32))
A.bs8(D.i.Y(x,4),d)},
daS(d){A.bs8(128,d)},
db_(d){var x
for(x=0;x<8;++x)d.qf(x*32,8,d,-32)},
daY(d){var x,w,v,u,t
for(x=0,w=0;w<8;++w){v=J.K(d.a,d.d+(x-1))
u=d.a
t=d.d+x
J.w0(u,t,t+8,v)
x+=32}},
bs9(d,e){var x,w,v
for(x=0;x<8;++x){w=e.a
v=e.d+x*32
J.w0(w,v,v+8,d)}},
daT(d){var x,w
for(x=8,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))+J.K(d.a,d.d+(-1+w*32))
A.bs9(D.i.Y(x,4),d)},
daU(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(w-32))
A.bs9(D.i.Y(x,3),d)},
daV(d){var x,w
for(x=4,w=0;w<8;++w)x+=J.K(d.a,d.d+(-1+w*32))
A.bs9(D.i.Y(x,3),d)},
daW(d){A.bs9(128,d)},
ER(d,e,f,g,h){var x=e+f+g*32,w=J.K(d.a,d.d+x)+D.i.Y(h,3)
if(!((w&-256)>>>0===0))w=w<0?0:255
d.m(0,x,w)},
bs7(d,e,f,g,h){A.ER(d,0,0,e,f+g)
A.ER(d,0,1,e,f+h)
A.ER(d,0,2,e,f-h)
A.ER(d,0,3,e,f-g)},
daG(){var x,w,v,u
if(!$.cNA){for(x=-255;x<=255;++x){w=$.aRa()
v=255+x
u=x<0?-x:x
w.$flags&2&&C.I(w)
w[v]=u
u=$.cwx()
w=D.i.Y(w[v],1)
u.$flags&2&&C.I(u)
u[v]=w}for(x=-1020;x<=1020;++x){w=$.cwy()
if(x<-128)v=-128
else v=x>127?127:x
w.$flags&2&&C.I(w)
w[1020+x]=v}for(x=-112;x<=112;++x){w=$.cwz()
if(x<-16)v=-16
else v=x>15?15:x
w.$flags&2&&C.I(w)
w[112+x]=v}for(x=-255;x<=510;++x){w=$.qy()
if(x<0)v=0
else v=x>255?255:x
w.$flags&2&&C.I(w)
w[255+x]=v}$.cNA=!0}},
bs5:function bs5(){},
daB(){var x,w=J.kg(3,y.D)
for(x=0;x<3;++x)w[x]=new Uint8Array(11)
return new A.a5T(w)},
dbe(){var x,w,v,u,t=new Uint8Array(3),s=J.kg(4,y.z)
for(x=y.V,w=0;w<4;++w){v=J.kg(8,x)
for(u=0;u<8;++u)v[u]=A.daB()
s[w]=v}D.T.is(t,0,3,255)
return new A.bsf(t,s)},
bsa:function bsa(){this.d=$},
bse:function bse(){},
bsg:function bsg(d,e){var _=this
_.b=_.a=!1
_.c=!0
_.d=d
_.e=e},
a5T:function a5T(d){this.a=d},
bsf:function bsf(d,e){this.a=d
this.b=e},
bs6:function bs6(d,e){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=d
_.f=e},
M4:function M4(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
axk:function axk(){this.b=this.a=0},
axm:function axm(d,e,f){this.a=d
this.b=e
this.c=f},
axl:function axl(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null
_.f=$},
axn:function axn(d,e,f){this.a=d
this.b=e
this.c=f},
cB4(d,e){var x,w=C.b([],y.A),v=C.b([],y.F),u=new Uint32Array(2),t=new A.axi(d,u)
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
return new A.a5V(t,e,w,v)},
ES(d,e){return D.i.Y(d+D.i.ei(1,e)-1,e)},
a5V:function a5V(d,e,f,g){var _=this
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
anu:function anu(d,e,f,g){var _=this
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
axi:function axi(d,e){var _=this
_.a=0
_.b=d
_.c=e
_.d=$},
bsb:function bsb(d,e){this.a=d
this.b=e},
bsc(d,e,f){var x=d[e]
d.$flags&2&&C.I(d)
d[e]=(((x&4278255360)>>>0)+((f&4278255360)>>>0)&4278255360|(x&16711935)+(f&16711935)&16711935)>>>0},
B5(d,e){return((d^e)>>>1&2139062143)+((d&e)>>>0)},
M6(d){if(d<0)return 0
if(d>255)return 255
return d},
bsd(d,e,f){return Math.abs(e-f)-Math.abs(d-f)},
db0(d,e,f){return 4278190080},
db1(d,e,f){return e},
db6(d,e,f){return d[f]},
db7(d,e,f){return d[f+1]},
db8(d,e,f){return d[f-1]},
db9(d,e,f){var x=d[f]
return A.B5(A.B5(e,d[f+1]),x)},
dba(d,e,f){return A.B5(e,d[f-1])},
dbb(d,e,f){return A.B5(e,d[f])},
dbc(d,e,f){return A.B5(d[f-1],d[f])},
dbd(d,e,f){return A.B5(d[f],d[f+1])},
db2(d,e,f){var x=d[f-1],w=d[f],v=d[f+1]
return A.B5(A.B5(e,x),A.B5(w,v))},
db3(d,e,f){var x=d[f],w=d[f-1]
return A.bsd(x>>>24,e>>>24,w>>>24)+A.bsd(x>>>16&255,e>>>16&255,w>>>16&255)+A.bsd(x>>>8&255,e>>>8&255,w>>>8&255)+A.bsd(x&255,e&255,w&255)<=0?x:e},
db4(d,e,f){var x=d[f],w=d[f-1]
return(A.M6((e>>>24)+(x>>>24)-(w>>>24))<<24|A.M6((e>>>16&255)+(x>>>16&255)-(w>>>16&255))<<16|A.M6((e>>>8&255)+(x>>>8&255)-(w>>>8&255))<<8|A.M6((e&255)+(x&255)-(w&255)))>>>0},
db5(d,e,f){var x,w,v,u=d[f],t=d[f-1],s=A.B5(e,u)
u=s>>>24
x=s>>>16&255
w=s>>>8&255
v=s>>>0&255
return(A.M6(u+D.i.b8(u-(t>>>24),2))<<24|A.M6(x+D.i.b8(x-(t>>>16&255),2))<<16|A.M6(w+D.i.b8(w-(t>>>8&255),2))<<8|A.M6(v+D.i.b8(v-(t&255),2)))>>>0},
M5:function M5(d,e){this.a=d
this.b=e},
axj:function axj(d){var _=this
_.a=d
_.c=_.b=0
_.d=null
_.e=0},
bsZ:function bsZ(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
a63:function a63(){},
anv:function anv(d,e,f){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.r=1
_.x=_.w=$},
cIT(){var x=new Uint8Array(128),w=new Int16Array(128)
x=new A.amI(x,w,new Int16Array(128))
x.a0m(0)
return x},
d3l(){var x,w=J.kg(5,y.x)
for(x=0;x<5;++x)w[x]=A.cIT()
return new A.a_c(w)},
amI:function amI(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.f=_.e=0},
a_c:function a_c(d){this.a=d},
Tq:function Tq(d,e){this.a=d
this.b=e},
axF:function axF(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
anw:function anw(d,e){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=d
_.w=""
_.z=e
_.as=0
_.at=null
_.ch=_.ay=0},
axE:function axE(){this.b=this.a=null},
cIW(d){return new A.a_s(d.a,d.b,D.T.jt(d.c,0))},
b5c:function b5c(d,e){this.a=d
this.b=e},
a_s:function a_s(d,e,f){this.a=d
this.b=e
this.c=f},
is(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=new A.nu(null,null,null,d,k,h,g,0)
x.gjb().push(x)
x.aeM(o,i,e,f,j,l,m,n,p)
return x},
PS(d,e,f,g){var x,w,v,u=null,t=d.e
t=t==null?u:A.Zc(t)
x=d.c
x=x==null?u:A.cIW(x)
w=d.w
v=d.r
t=new A.nu(u,x,t,u,v,w,d.y,d.z)
t.aIT(d,e,f,g)
return t},
D8(d,e,f){var x,w,v,u,t=null,s=d.a
s=s==null?t:s.pO(0,f)
x=d.e
x=x==null?t:A.Zc(x)
w=d.c
w=w==null?t:A.cIW(w)
v=d.w
u=d.r
s=new A.nu(s,w,x,t,u,v,d.y,d.z)
s.aIR(d,e,f)
return s},
alR:function alR(d,e){this.a=d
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
b60:function b60(d,e){this.a=d
this.b=e},
b6_:function b6_(){},
mL:function mL(){},
d3U(d,e,f){return new A.PV(new Uint16Array(d*e*f),d,e,f)},
PV:function PV(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
d3V(d,e,f){return new A.PW(new Float32Array(d*e*f),d,e,f)},
PW:function PW(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_y:function a_y(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_z:function a_z(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_A:function a_A(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
a_B:function a_B(d,e,f,g){var _=this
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
PY:function PY(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
PZ:function PZ(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
d3W(d,e,f){return new A.Q_(new Uint32Array(d*e*f),d,e,f)},
Q_:function Q_(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Q0:function Q0(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
cJa(d,e,f){return new A.Q1(new Uint8Array(d*e*f),null,d,e,f)},
Q1:function Q1(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
anx:function anx(d,e){this.a=d
this.b=e},
bf_:function bf_(){},
art:function art(d,e,f){this.c=d
this.a=e
this.b=f},
aru:function aru(d,e,f){this.c=d
this.a=e
this.b=f},
arv:function arv(d,e,f){this.c=d
this.a=e
this.b=f},
arw:function arw(d,e,f){this.c=d
this.a=e
this.b=f},
arx:function arx(d,e,f){this.c=d
this.a=e
this.b=f},
ary:function ary(d,e,f){this.c=d
this.a=e
this.b=f},
arA:function arA(d,e,f){this.c=d
this.a=e
this.b=f},
a1N:function a1N(d,e,f){this.c=d
this.a=e
this.b=f},
cKQ(d){return new A.uS(new Uint8Array(C.cE(d.c)),d.a,d.b)},
uS:function uS(d,e,f){this.c=d
this.a=e
this.b=f},
czN(d){return new A.K8(-1,0,-d.c,d)},
K8:function K8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czO(d){return new A.K9(-1,0,-d.c,d)},
K9:function K9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czP(d){return new A.Ka(-1,0,-d.c,d)},
Ka:function Ka(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czQ(d){return new A.Kb(-1,0,-d.c,d)},
Kb:function Kb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czR(d){return new A.Kc(-1,0,-d.c,d)},
Kc:function Kc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czS(d){return new A.Kd(-1,0,-d.c,d)},
Kd:function Kd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uX(d,e,f,g,h){d.h0(0,e-1,f)
return new A.bg4(d,e,e+g-1,f+h-1)},
bg4:function bg4(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g},
a2c(d){return new A.Ke(-1,0,0,-1,0,d)},
Ke:function Ke(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
czT(d){return new A.Kf(-1,0,-d.c,d)},
Kf:function Kf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2d(d){return new A.Kg(-1,0,0,-2,0,d)},
Kg:function Kg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
czU(d){return new A.Kh(-1,0,-d.c,d)},
Kh:function Kh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2e(d){return new A.Ki(-1,0,0,-(d.c<<2>>>0),d)},
Ki:function Ki(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bg5(d){return new A.Kj(-1,0,-d.c,d)},
Kj:function Kj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fk:function fk(){},
dl4(d,e){switch(e.a){case 0:A.aQz(d)
break
case 1:A.dl7(d)
break
case 2:A.dl5(d)
break}return d},
dl7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.gjb().length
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
aQz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=d.gjb().length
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
dl5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.gjb().length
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
b1O:function b1O(d,e){this.a=d
this.b=e},
cn(d){return new A.a_C(d)},
a_C:function a_C(d){this.a=d},
dd(d,e,f,g){var x=J.ao(d),w=x.gA(d)
x=f==null?x.gA(d):g+f
return new A.mP(d,g,Math.min(w,x),g,e)},
cB(d,e,f){var x=d.a,w=d.d,v=J.bU(x),u=e==null?d.c:d.d+f+e
return new A.mP(x,d.b,Math.min(v,u),w+f,d.e)},
mP:function mP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
re(d,e){return new A.are(d,new Uint8Array(e))},
are:function are(d,e){this.a=0
this.b=d
this.c=e},
RJ:function RJ(d,e){this.a=d
this.b=e},
cKv(d){return new Int8Array(d)},
d5X(d){return new Uint16Array(d)},
das(d){throw C.t(C.bs("Uint64List not supported on the web."))},
d47(d,e,f){return J.cx_(d,e,f)},
cNi(d,e){return J.pj(d,e,null)},
d2I(d){return J.cwX(d,0,null)},
d2J(d){return d.a0I(0,0,null)},
dlh(d){var x,w,v,u,t=d.gA(0)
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
cCI(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s,r,q
if(m==null)m=0
if(n==null)n=0
if(l==null)l=e.gc0(0)
if(k==null)k=e.gbw(0)
if(h==null)h=d.gc0(0)<e.gc0(0)?d.gc0(0):e.gc0(0)
if(g==null)g=d.gbw(0)<e.gbw(0)?d.gbw(0):e.gbw(0)
x=f===B.vS
if(!x&&d.gp5())d=d.a1t(d.god())
w=k/g
v=l/h
u=y.p
t=J.kg(g,u)
for(s=0;s<g;++s)t[s]=n+D.k.F(s*w)
r=J.kg(h,u)
for(q=0;q<h;++q)r[q]=m+D.k.F(q*v)
if(x)A.df0(e,d,i,j,h,g,r,t,null,B.ET)
else A.det(e,d,i,j,h,g,r,t,f,!1,null,B.ET)
return d},
df0(d,e,f,g,h,i,j,k,l,m){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dW(t,s,x)
if(x==null)x=new A.fk()
e.uj(f+u,v,x)}},
det(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t,s,r
for(x=null,w=0;w<i;++w)for(v=g+w,u=0;u<h;++u){t=j[u]
s=k[w]
r=d.a
x=r==null?null:r.dW(t,s,x)
if(x==null)x=new A.fk()
A.dkC(e,f+u,v,x,null,l,!1,n,o)}},
dkC(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(!a5.ar5(a6,a7))return a5
if(b0===B.vS||a5.gp5())if(a5.ar5(a6,a7)){a5.n6(a6,a7).eq(0,a8)
return a5}x=a8.ghV()
w=a8.ghJ()
v=a8.ghR()
u=a8.gA(a8)<4?1:a8.gi0()
t=a9==null?u:a9
if(t===0)return a5
s=a5.n6(a6,a7)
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
dkX(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(e&&f.gaL(0)===0)return d
x=D.k.ao(Math.min(g,h),0,d.gc0(0)-1)
w=D.k.ao(Math.min(i,j),0,d.gbw(0)-1)
v=D.k.ao(Math.max(g,h),0,d.gc0(0)-1)-x+1
u=D.k.ao(Math.max(i,j),0,d.gbw(0)-1)-w+1
if(e)t=f.gaL(0)===255
else t=!0
if(t){s=d.a.ol(0,x,w,v,u)
for(t=s.a;s.v();)t.eq(0,f)}else{r=f.gaL(0)/255
s=d.a.ol(0,x,w,v,u)
for(t=f.a,q=t.length,p=q>3,o=1-r,n=q>2,q=q>1,m=s.a;s.v();){l=m.gaC(m)
k=!D.T.ga1(t)?t[0]:0
m.saC(0,l*o+k*r)
k=m.gaM()
l=q?t[1]:0
m.saM(k*o+l*r)
l=m.gaN(m)
k=n?t[2]:0
m.saN(0,l*o+k*r)
k=m.gaL(m)
m.saL(0,k*(1-(p?t[3]:255)))}}return d},
d2f(a4,a5,a6,a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b0<16384,a3=a6>a8?a8:a6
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
if(a2){A.Zk(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Zk(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Zk(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Zk(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}else{A.Zl(a4[j],a4[h],v)
f=v[0]
e=v[1]
A.Zl(a4[i],a4[g],v)
d=v[0]
a0=v[1]
A.Zl(f,d,v)
a1=v[0]
u&2&&C.I(a4)
a4[j]=a1
a4[i]=v[1]
A.Zl(e,a0,v)
a4[h]=v[0]
a4[g]=v[1]}}if(n){h=j+r
if(a2){A.Zk(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}else{A.Zl(a4[j],a4[h],v)
f=v[0]
a1=v[1]
u&2&&C.I(a4)
a4[h]=a1}u&2&&C.I(a4)
a4[j]=f}}if((a8&x)>>>0!==0){k=l+m
for(j=l;j<=k;j+=o){i=j+p
if(a2){A.Zk(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}else{A.Zl(a4[j],a4[i],v)
f=v[0]
n=v[1]
u&2&&C.I(a4)
a4[i]=n}u&2&&C.I(a4)
a4[j]=f}}w=x>>>1}},
Zk(d,e,f){var x,w,v,u,t=$.ph()
t.$flags&2&&C.I(t)
t[0]=d
x=$.qz()
w=x[0]
t[0]=e
v=x[0]
u=w+(v&1)+D.i.Y(v,1)
f[0]=u
f[1]=u-v},
Zl(d,e,f){var x=d-D.i.Y(e,1)&65535
f[1]=x
f[0]=e+x-32768&65535},
cRE(d){var x,w,v,u,t,s,r,q,p,o,n=null
if(A.b6K().auw(d))return new A.Qo()
x=new A.a2h(A.cza())
if(x.ER(d))return x
w=new A.b3w()
w.f=A.dd(d,!1,n,0)
w.a=new A.am0(C.b([],y.b))
if(w.ad6())return w
v=new A.axE()
if(v.ER(d))return v
u=new A.bqN()
if(u.ZO(A.dd(d,!1,n,0))!=null)return u
if(A.cA1(d).c===943870035)return new A.bhd()
if(A.d2e(d))return new A.b05()
if(A.cxx(A.dd(d,!1,n,0)))return new A.Xf(!1)
t=new A.bqA()
s=A.dd(d,!1,n,0)
r=t.a=new A.awE(B.uQ)
r.n_(0,s)
if(r.arz())return t
q=new A.amY()
r=A.dd(d,!1,n,0)
q.a=r
r=A.cIX(r)
q.b=r
if(r!=null)return q
p=new A.bhj()
if(p.kh(d)!=null)return p
o=new A.bgs(C.b([],y.T))
if(o.ER(d))return o
return n},
aQp(d){var x=A.cRE(d)
return x==null?null:x.lu(0,d,null)},
dnR(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
if($.cC_==null){x=$.cC_=new Uint8Array(768)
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
a6[r]=a1-h}for(x=$.cC_,v=a5.$flags|0,w=0;w<64;++w){x.toString
u=D.i.Y(a6[w]+8,4)
u=x[384+((u&2147483647)-((u&2147483648)>>>0))]
v&2&&C.I(a5)
a5[w]=u}},
dll(d9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null,d7="ifd0",d8=d9.r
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
r=A.is(d6,d6,B.aJ,0,B.bQ,s,d6,0,3,d6,B.aJ,t,!1)
r.e=A.Zc(d8)
r.gtx().h(0,d7).sh6(0,d6)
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
dby(d,e,f,g,h,i){A.dbv(i,d,e,f,g,h,!0,i)},
dbz(d,e,f,g,h,i){A.dbw(i,d,e,f,g,h,!0,i)},
dbx(d,e,f,g,h,i){A.dbu(i,d,e,f,g,h,!0,i)},
Tp(d,e,f,g,h){var x,w,v
for(x=0;x<g;++x){w=J.K(d.a,d.d+x)
v=J.K(e.a,e.d+x)
J.cf(f.a,f.d+x,w+v)}},
dbv(d,e,f,g,h,i,j,k){var x,w,v=null,u=h*g,t=h+i,s=A.dd(d,!1,v,u),r=A.dd(d,!1,v,u),q=A.cB(r,v,0)
if(h===0){r.m(0,0,J.K(s.a,s.d))
A.Tp(A.cB(s,v,1),q,A.cB(r,v,1),e-1,!0)
q.d+=g
s.d+=g
r.d+=g
h=1}for(x=-g,w=e-1;h<t;){A.Tp(s,A.cB(q,v,x),r,1,!0)
A.Tp(A.cB(s,v,1),q,A.cB(r,v,1),w,!0);++h
q.d+=g
s.d+=g
r.d+=g}},
dbw(d,e,f,g,h,i,j,k){var x=null,w=h*g,v=h+i,u=A.dd(d,!1,x,w),t=A.dd(k,!1,x,w),s=A.cB(t,x,0)
if(h===0){t.m(0,0,J.K(u.a,u.d))
A.Tp(A.cB(u,x,1),s,A.cB(t,x,1),e-1,!0)
u.d+=g
t.d+=g
h=1}else s.d-=g
for(;h<v;){A.Tp(u,s,t,e,!0);++h
s.d+=g
u.d+=g
t.d+=g}},
dbu(d,e,f,g,h,i,j,k){var x,w,v,u,t,s=null,r=h*g,q=h+i,p=A.dd(d,!1,s,r),o=A.dd(k,!1,s,r),n=A.cB(o,s,0)
if(h===0){o.m(0,0,J.K(p.a,p.d))
A.Tp(A.cB(p,s,1),n,A.cB(o,s,1),e-1,!0)
n.d+=g
p.d+=g
o.d+=g
h=1}for(x=-g;h<q;){A.Tp(p,A.cB(n,s,x),o,1,!0)
for(w=1;w<e;++w){v=w-g
u=J.K(n.a,n.d+(w-1))+J.K(n.a,n.d+v)-J.K(n.a,n.d+(v-1))
if((u&4294967040)>>>0===0)t=u
else t=u<0?0:255
v=J.K(p.a,p.d+w)
J.cf(o.a,o.d+w,v+t)}++h
n.d+=g
p.d+=g
o.d+=g}},
diV(d){var x="ifd0",w=A.D8(d,!1,!1)
if(!d.gtx().h(0,x).a.aE(0,274)||d.gtx().h(0,x).gh6(0)===1)return w
w.e=A.Zc(d.gtx())
w.gtx().h(0,x).sh6(0,null)
switch(d.gtx().h(0,x).gh6(0)){case 2:return A.aQz(w)
case 3:return A.dl4(w,B.al_)
case 4:return A.aQz(A.Nc(w,180))
case 5:return A.aQz(A.Nc(w,90))
case 6:return A.Nc(w,90)
case 7:return A.aQz(A.Nc(w,-90))
case 8:return A.Nc(w,-90)}return w},
cRa(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.gp5()
if(d.gtx().h(0,"ifd0").a.aE(0,274)&&d.gtx().h(0,"ifd0").gh6(0)!==1)d=A.diV(d)
x=D.k.af(e*(d.gbw(0)/d.gc0(0)))
if(e<=0)e=D.k.af(x*(d.gc0(0)/d.gbw(0)))
w=x
if(e===d.gc0(0)&&x===d.gbw(0))return A.D8(d,!1,!1)
v=new Int32Array(e)
u=d.gc0(0)/e
for(t=0;t<e;++t)v[t]=D.k.F(t*u)
s=d.gjb().length
for(r=y.g,q=f,p=0;p<s;++p){o=d.x
n=(o===$?d.x=C.b([],r):o)[p]
m=A.PS(n,x,!0,e)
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
else{l=k.n6(l,g)
l=D.k.F(l.ge4(l))}if(l==null)l=0
k=m.a
if(k!=null)k.lO(t,h,l)}}else for(h=0;h<w;++h){g=D.k.F(h*i)
for(t=0;t<e;++t){l=v[t]
k=n.a
l=k==null?f:k.dW(l,g,f)
m.uj(t,h,l==null?new A.fk():l)}}}q.toString
return q},
Nc(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=D.i.ah(a8,360)
a7.gp5()
if(D.i.ah(a6,90)===0)switch(D.i.b8(a6,90)){case 1:return A.dhD(a7)
case 2:return A.dhB(a7)
case 3:return A.dhC(a7)
default:return A.D8(a7,!1,!1)}x=a6*3.141592653589793/180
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
m=a7.gjb().length
for(u=y.g,l=a5,k=0;k<m;++k){j=a7.x
i=(j===$?a7.x=C.b([],u):j)[k]
t=l==null
h=t?a5:l.Dk()
if(h==null){g=D.k.F(s)
h=A.PS(a7,D.k.F(r),!0,g)}if(t)l=h
for(t=h.a,t=t.ga9(t);t.v();){f=t.gP(t)
e=f.gic(f)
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
g=a2<(g==null?0:g)}}if(g)h.uj(e,d,i.azO(a1,a2,B.aov))}}l.toString
return l},
dhD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjb(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=v==null
r=s?k:v.Dk()
if(r==null){q=t.a
p=q==null
o=p?k:q.b
if(o==null)o=0
q=p?k:q.a
r=A.PS(t,q==null?0:q,!0,o)}if(s)v=r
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
r.uj(l,m,s==null?new A.fk():s);++l}++m}}v.toString
return v},
dhB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjb(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?k:s.a
p=(q==null?0:q)-1
s=r?k:s.b
o=(s==null?0:s)-1
s=v==null
n=s?k:v.Dk()
if(n==null)n=A.D8(t,!0,!0)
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
n.uj(l,m,r==null?new A.fk():r);++l}++m}}v.toString
return v},
dhC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(x=d.gjb(),w=x.length,v=k,u=0;u<x.length;x.length===w||(0,C.a2)(x),++u){t=x[u]
s=d.a
s=s==null?k:s.a
r=(s==null?0:s)-1
s=v==null
q=s?k:v.Dk()
if(q==null){p=t.a
o=p==null
n=o?k:p.b
if(n==null)n=0
p=o?k:p.a
q=A.PS(t,p==null?0:p,!0,n)}if(s)v=q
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
q.uj(l,m,p==null?new A.fk():p);++l}++m}}v.toString
return v},
djl(a8,a9,b0,b1,b2){var x,w=a8.gic(a8)-a9,v=a8.giy(a8)-b0,u=w*w+v*v<=b1?1:0,t=a8.gic(a8)+1-a9,s=a8.giy(a8)-b0,r=t*t+s*s<=b1?1:0,q=a8.gic(a8)+1-a9,p=a8.giy(a8)+1-b0,o=q*q+p*p<=b1?1:0,n=a8.gic(a8)-a9,m=a8.giy(a8)+1-b0,l=n*n+m*m<=b1?1:0,k=a8.gic(a8)+0.5-a9,j=a8.giy(a8)-b0,i=k*k+j*j<=b1?1:0,h=a8.gic(a8)+0.5-a9,g=a8.giy(a8)+1-b0,f=h*h+g*g<=b1?1:0,e=a8.gic(a8)-a9,d=a8.giy(a8)+0.5-b0,a0=e*e+d*d<=b1?1:0,a1=a8.gic(a8)+1-a9,a2=a8.giy(a8)+0.5-b0,a3=a1*a1+a2*a2<=b1?1:0,a4=a8.gic(a8)+0.5-a9,a5=a8.giy(a8)+0.5-b0,a6=a4*a4+a5*a5<=b1?1:0,a7=u+r+o+l+i+f+a0+a3+a6
if(b2)x=a7/9
else x=a7>0?1:0
return x},
cqE(d){var x
d=(d&-d)>>>0
x=d!==0?31:32
if((d&65535)!==0)x-=16
if((d&16711935)!==0)x-=8
if((d&252645135)!==0)x-=4
if((d&858993459)!==0)x-=2
return(d&1431655765)!==0?x-1:x},
doS(d){$.cEt().m(0,0,d)
return $.cWv()[0]},
cT4(d,e,f,g){return(D.i.ao(d,0,255)|D.i.ao(e,0,255)<<8|D.i.ao(f,0,255)<<16|D.i.ao(g,0,255)<<24)>>>0},
vO(d,e,f){var x,w,v,u,t,s=e.gA(e),r=e.gdu(),q=d.geK(),p=q==null?null:q.gdu()
if(p==null)p=d.gdu()
x=d.gA(d)
if(s===1){w=d.gA(d)>2?d.gje():d.h(0,0)
e.m(0,0,A.aQi(C.kU(d.h(0,0))?D.k.eH(w):w,p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.aQi(d.h(0,v),p,r))
else if(x===2){u=A.aQi(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.aQi(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.aQi(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
qw(d,e,f,g,h){var x,w,v=d.geK(),u=v==null?null:v.gdu()
if(u==null)u=d.gdu()
v=h==null
x=v?null:h.gdu()
f=x==null?f:x
if(f==null)f=d.gdu()
x=v?null:h.gA(h)
g=x==null?g:x
if(g==null)g=d.gA(d)
if(e==null)e=0
if(f===u&&g===d.gA(d)){if(v)return d.ea(0)
h.eq(0,d)
return h}switch(f.a){case 3:if(v)w=new A.zc(new Uint8Array(g))
else w=h
return A.vO(d,w,e)
case 0:return A.vO(d,v?new A.Op(g,0):h,e)
case 1:return A.vO(d,v?new A.Or(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Ot(g,new Uint8Array(v))}else w=h
return A.vO(d,w,e)
case 4:if(v)w=new A.Oq(new Uint16Array(g))
else w=h
return A.vO(d,w,e)
case 5:if(v)w=new A.Os(new Uint32Array(g))
else w=h
return A.vO(d,w,e)
case 6:if(v)w=new A.On(new Int8Array(g))
else w=h
return A.vO(d,w,e)
case 7:if(v)w=new A.Ol(new Int16Array(g))
else w=h
return A.vO(d,w,e)
case 8:if(v)w=new A.Om(new Int32Array(g))
else w=h
return A.vO(d,w,e)
case 9:if(v)w=new A.Oi(new Uint16Array(g))
else w=h
return A.vO(d,w,e)
case 10:if(v)w=new A.Oj(new Float32Array(g))
else w=h
return A.vO(d,w,e)
case 11:if(v)w=new A.Ok(new Float64Array(g))
else w=h
return A.vO(d,w,e)}},
k5(d){return 0.299*d.gaC(d)+0.587*d.gaM()+0.114*d.gaN(d)},
cR1(d,e,f,g){var x=1-g/255
return C.b([D.k.af(255*(1-d/255)*x),D.k.af(255*(1-e/255)*x),D.k.af(255*(1-f/255)*x)],y.t)},
hp(d){var x,w,v,u=$.cEs()
u.$flags&2&&C.I(u)
u[0]=d
x=$.cWt()[0]
if(d===0)return x>>>16
if($.iq==null)A.jc()
w=$.cIk.dk()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.d2G(x)},
d2G(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.i.n8(t+(D.i.eD(1,x-1)-1)+(D.i.fU(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
jc(){var x,w,v,u,t=$.iq
if(t!=null)return t
x=new Uint32Array(65536)
$.iq=J.cwX(D.cs.gal(x),0,null)
t=new Uint16Array(512)
$.cIk.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.d2H(w)
t=$.iq
t.toString
return t},
d2H(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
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
A.b53.prototype={
aIJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=d.length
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
A.btZ.prototype={}
A.cnb.prototype={
bfJ(d,e,f,g){var x,w,v,u,t,s=null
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
x=new A.arf(new Uint8Array(32768),B.lQ)
new A.b6a(d,x).aY8()
s=J.dW(D.T.gal(x.c),x.c.byteOffset,x.b)
d.ae()}if(s!=null)e.lj(s)
return!0}}
A.bu_.prototype={}
A.cnc.prototype={
apc(d,e){var x=A.czF(B.k7,32768)
this.ape(A.anm(d,B.lQ,null,null),x,e,!1,null)
return x.UM()},
ape(d,e,f,g,h){var x,w,v,u,t,s,r,q,p
e.a=B.k7
x=(D.i.ao(15,0,15)-8<<4|8)>>>0
e.bd(x)
w=x*256
for(v=0;u=(v|0)>>>0,D.i.ah(w+u,31)!==0;)++v
e.bd(u)
t=d.c
s=A.dlh(d)
d.c=t
u=f==null?6:f
A.d0X(d,u,e,15)
u=s&255
r=s>>>24&255
q=s>>>16&255
p=s>>>8&255
if(e.a===B.k7){e.bd(r)
e.bd(q)
e.bd(p)
e.bd(u)}else{e.bd(u)
e.bd(p)
e.bd(q)
e.bd(r)}}}
A.TX.prototype={
J(){return"_DeflateFlushMode."+this.b}}
A.aXJ.prototype={
aOX(d,e){var x,w,v,u,t=this,s=!0
if(e>=9)if(e<=15)s=d>9
if(s)return!1
x=t.aRN(d)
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
u.c=$.cWd()
u=t.R8
u.a=w
u.c=$.cWc()
u=t.RG
u.a=v
u.c=$.cWb()
t.am=t.ap=0
t.ad=8
t.aeT()
t.ay=2*t.Q
D.dx.is(t.CW,0,t.cy,0)
t.k2=t.fr=t.id=0
t.fx=t.k3=2
t.cx=t.go=0
return!0},
aOW(d){var x,w,v,u,t=this,s=t.x
s===$&&C.a()
if(s!==0)t.Xe()
s=t.a
x=s.c
s=s.d
s===$&&C.a()
w=!0
if(x>=s){s=t.k2
s===$&&C.a()
if(s===0)s=d!==B.vi&&t.c!==666
else s=w}else s=w
if(s){switch($.wz.dk().e){case 0:v=t.aP_(d)
break
case 1:v=t.aOY(d)
break
case 2:v=t.aOZ(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===B.c4O){t.kC(2,3)
t.D2(256,B.rD)
t.amE()
s=t.ad
s===$&&C.a()
x=t.am
x===$&&C.a()
if(1+s+10-x<9){t.kC(2,3)
t.D2(256,B.rD)
t.amE()}t.ad=7}else{t.akd(0,0,!1)
if(d===B.c4P){s=t.cy
s===$&&C.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&C.a()
x.$flags&2&&C.I(x)
x[u]=0}}}t.Xe()}}if(d!==B.of)return 0
return 1},
aeT(){var x=this,w=x.p1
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
x.y2=x.a8=x.bA=x.D=0},
Zx(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
while(!0){x=this.to
x===$&&C.a()
if(!(t<=x))break
if(t<x&&A.cHd(d,v[t+1],v[t],r))++t
if(A.cHd(d,u,v[t],r))break
x=v[t]
s&2&&C.I(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&C.I(v)
v[e]=u},
aic(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
aL1(){var x,w,v=this,u=v.p1
u===$&&C.a()
x=v.p4.b
x===$&&C.a()
v.aic(u,x)
x=v.p2
x===$&&C.a()
u=v.R8.b
u===$&&C.a()
v.aic(x,u)
v.RG.Wt(v)
for(u=v.p3,w=18;w>=3;--w){u===$&&C.a()
if(u[B.zo[w]*2+1]!==0)break}u=v.bA
u===$&&C.a()
v.bA=u+(3*(w+1)+5+5+4)
return w},
b6t(d,e,f){var x,w,v,u=this
u.kC(d-257,5)
x=e-1
u.kC(x,5)
u.kC(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&C.a()
u.kC(v[B.zo[w]*2+1],3)}v=u.p1
v===$&&C.a()
u.aiM(v,d-1)
v=u.p2
v===$&&C.a()
u.aiM(v,x)},
aiM(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.kC(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&C.a()
p=m*2
n.kC(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&C.a()
n.kC(q[32]&65535,q[33]&65535)
n.kC(t-3,2)}else{q=n.p3
if(t<=10){q===$&&C.a()
n.kC(q[34]&65535,q[35]&65535)
n.kC(t-3,3)}else{q===$&&C.a()
n.kC(q[36]&65535,q[37]&65535)
n.kC(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b3u(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&C.a()
w=v.x
w===$&&C.a()
D.T.dX(x,w,w+f,d,e)
v.x=v.x+f},
pu(d){var x,w=this.f
w===$&&C.a()
x=this.x
x===$&&C.a()
this.x=x+1
w.$flags&2&&C.I(w)
w[x]=d},
D2(d,e){var x=d*2
this.kC(e[x]&65535,e[x+1]&65535)},
kC(d,e){var x,w=this,v=w.am
v===$&&C.a()
x=w.ap
if(v>16-e){x===$&&C.a()
v=w.ap=(x|D.i.eD(d,v)&65535)>>>0
w.pu(v)
w.pu(A.qv(v,8))
w.ap=A.qv(d,16-w.am)
w.am=w.am+(e-16)}else{x===$&&C.a()
w.ap=(x|D.i.eD(d,v)&65535)>>>0
w.am=v+e}},
Id(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&C.a()
x=s.bN
x===$&&C.a()
w=s.y2
w===$&&C.a()
v=A.qv(d,8)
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
r[x]=w+1}else{r=s.a8
r===$&&C.a()
s.a8=r+1
r=s.p1
r===$&&C.a()
x=(B.PP[e]+256+1)*2
w=r[x]
r.$flags&2&&C.I(r)
r[x]=w+1
w=s.p2
w===$&&C.a()
x=A.cOn(d-1)*2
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
u+=w[t*2]*(5+B.ry[t])}u=A.qv(u,3)
w=s.a8
w===$&&C.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&C.a()
return r===x-1},
aaQ(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.D2(u,d)
else{t=B.PP[u]
r.D2(t+256+1,d)
s=B.Mx[t]
if(s!==0)r.kC(u-B.aI4[t],s);--v
t=A.cOn(v)
r.D2(t,e)
s=B.ry[t]
if(s!==0)r.kC(v-B.b6q[t],s)}}while(x<r.y2)}r.D2(256,d)
r.ad=d[513]},
aAT(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&C.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&C.a()
u+=x[w*2];++w}for(;w<256;){x===$&&C.a()
v+=x[w*2];++w}this.y=v>A.qv(u,2)?0:1},
amE(){var x=this,w=x.am
w===$&&C.a()
if(w===16){w=x.ap
w===$&&C.a()
x.pu(w)
x.pu(A.qv(w,8))
x.am=x.ap=0}else if(w>=8){w=x.ap
w===$&&C.a()
x.pu(w)
x.ap=A.qv(x.ap,8)
x.am=x.am-8}},
a9y(){var x=this,w=x.am
w===$&&C.a()
if(w>8){w=x.ap
w===$&&C.a()
x.pu(w)
x.pu(A.qv(w,8))}else if(w>0){w=x.ap
w===$&&C.a()
x.pu(w)}x.am=x.ap=0},
wA(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&C.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&C.a()
r=w-r
w=s.k4
w===$&&C.a()
if(w>0){if(s.y===2)s.aAT()
s.p4.Wt(s)
s.R8.Wt(s)
v=s.aL1()
w=s.bA
w===$&&C.a()
u=A.qv(w+3+7,3)
w=s.D
w===$&&C.a()
t=A.qv(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.akd(x,r,d)
else if(t===u){s.kC(2+(d?1:0),3)
s.aaQ(B.rD,B.Qe)}else{s.kC(4+(d?1:0),3)
r=s.p4.b
r===$&&C.a()
x=s.R8.b
x===$&&C.a()
s.b6t(r+1,x+1,v+1)
x=s.p1
x===$&&C.a()
r=s.p2
r===$&&C.a()
s.aaQ(x,r)}s.aeT()
if(d)s.a9y()
s.fr=s.id
s.Xe()},
aP_(d){var x,w,v,u,t,s=this,r=s.r
r===$&&C.a()
x=r-5
x=65535>x?x:65535
for(r=d===B.vi;!0;){w=s.k2
w===$&&C.a()
if(w<=1){s.XF()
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
s.wA(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&C.a()
if(w-v>=t-262)s.wA(!1)}r=d===B.of
s.wA(r)
return r?3:1},
akd(d,e,f){var x,w=this
w.kC(f?1:0,3)
w.a9y()
w.ad=8
w.pu(e)
w.pu(A.qv(e,8))
x=(~e>>>0)+65536&65535
w.pu(x)
w.pu(A.qv(x,8))
x=w.ax
x===$&&C.a()
w.b3u(x,d,e)},
XF(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.b3X(x,n.id+n.k2,u)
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
aOY(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===B.vi,w=$.wz.a,v=0;!0;){u=m.k2
u===$&&C.a()
if(u<262){m.XF()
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
if(u!==2)m.fx=m.afv(v)}u=m.fx
u===$&&C.a()
t=m.id
if(u>=3){t===$&&C.a()
o=m.Id(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.wz.b
if(s===$.wz)C.aA(C.anQ(w))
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
o=m.Id(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.wA(!1)}x=d===B.of
m.wA(x)
return x?3:1},
aOZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===B.vi,w=$.wz.a,v=0;!0;){u=l.k2
u===$&&C.a()
if(u<262){l.XF()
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
if(s===$.wz)C.aA(C.anQ(w))
if(u<s.b){u=l.id
u===$&&C.a()
t=l.Q
t===$&&C.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&C.a()
if(u!==2){u=l.afv(v)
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
n=l.Id(u-1-l.fy,t-3)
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
if(n)l.wA(!1)}else{u=l.go
u===$&&C.a()
if(u!==0){u=l.ax
u===$&&C.a()
t=l.id
t===$&&C.a()
if(l.Id(0,u[t-1]&255))l.wA(!1)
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
l.Id(0,x[w-1]&255)
l.go=0}x=d===B.of
l.wA(x)
return x?3:1},
afv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.wz.dk().d,h=j.id
h===$&&C.a()
x=j.k3
x===$&&C.a()
w=j.Q
w===$&&C.a()
w-=262
v=h>w?h-w:0
u=$.wz.dk().c
w=j.at
w===$&&C.a()
t=j.id+258
s=j.ax
s===$&&C.a()
r=h+x
q=s[r-1]
p=s[r]
if(j.k3>=$.wz.dk().a)i=i>>>2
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
b3X(d,e,f){var x,w,v,u,t,s,r=this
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
Xe(){var x,w=this,v=w.x
v===$&&C.a()
x=w.f
x===$&&C.a()
w.b.auH(x,v)
x=w.w
x===$&&C.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aRN(d){switch(d){case 0:return new A.tJ(0,0,0,0,0)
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
A.bRn.prototype={
aRw(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
Wt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=D.i.b8(n,2);q>=1;--q)d.Zx(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&C.I(u)
u[1]=o
d.Zx(g,1)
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
d.Zx(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aRw(d)
A.dcq(g,p,d.rx)}}
A.chV.prototype={}
A.b6a.prototype={
gt4(){var x=this.a
if(x==null)return x
x.d===$&&C.a()
return x},
aY8(){var x,w,v=this
v.e=v.d=0
if(v.gt4()==null)return
while(!0){x=v.gt4()
w=x.c
x=x.d
x===$&&C.a()
if(!(w<x))break
if(!v.b21())return}},
b21(){var x,w,v,u=this,t=u.gt4()
if(t!=null){x=t.c
w=t.d
w===$&&C.a()
w=x>=w
x=w}else x=!0
if(x)return!1
v=u.pv(3)
switch(D.i.Y(v,1)){case 0:if(u.b2k()===-1)return!1
break
case 1:if(u.abs($.cUe(),$.cUd())===-1)return!1
break
case 2:if(u.b27()===-1)return!1
break
default:return!1}return(v&1)===0},
pv(d){var x,w,v,u,t=this
if(d===0)return 0
for(;x=t.e,x<d;){x=t.gt4()
w=x.c
x=x.d
x===$&&C.a()
if(w>=x)return-1
x=t.gt4()
w=x.b
w.toString
v=w[x.c++]
x=t.d
w=t.e
t.d=(x|D.i.eD(v,w))>>>0
t.e=w+8}w=t.d
u=D.i.ei(1,d)
t.d=D.i.ij(w,d)
t.e=x-d
return(w&u-1)>>>0},
ZM(d){var x,w,v,u,t,s,r=this,q=d.a
q===$&&C.a()
x=d.b
for(;w=r.e,w<x;){w=r.gt4()
v=w.c
w=w.d
w===$&&C.a()
if(v>=w)return-1
w=r.gt4()
v=w.b
v.toString
u=v[w.c++]
w=r.d
v=r.e
r.d=(w|D.i.eD(u,v))>>>0
r.e=v+8}v=r.d
t=q[(v&D.i.eD(1,x)-1)>>>0]
s=t>>>16
r.d=D.i.ij(v,s)
r.e=w-s
return t&65535},
b2k(){var x,w,v=this
v.e=v.d=0
x=v.pv(16)
w=v.pv(16)
if(x!==0&&x!==(w^65535)>>>0)return-1
if(x>v.gt4().gA(0))return-1
v.c.brj(v.gt4().iL(x))
return 0},
b27(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.pv(5)
if(m===-1)return-1
m+=257
if(m>288)return-1
x=n.pv(5)
if(x===-1)return-1;++x
if(x>32)return-1
w=n.pv(4)
if(w===-1)return-1
w+=4
if(w>19)return-1
v=new Uint8Array(19)
for(u=0;u<w;++u){t=n.pv(3)
if(t===-1)return-1
v[B.zo[u]]=t}s=A.amH(v)
r=m+x
q=new Uint8Array(r)
p=J.dW(D.T.gal(q),0,m)
o=J.dW(D.T.gal(q),m,x)
if(n.aOc(r,s,q)===-1)return-1
return n.abs(A.amH(p),A.amH(o))},
abs(d,e){var x,w,v,u,t,s,r,q,p=this
for(x=p.c;!0;){w=p.ZM(d)
if(w<0||w>285)return-1
if(w===256)break
if(w<256){x.bd(w&255)
continue}v=w-257
u=B.biH[v]+p.pv(B.bkR[v])
t=p.ZM(e)
if(t<0||t>29)return-1
s=B.biT[t]+p.pv(B.ry[t])
for(r=-s;u>s;){x.lj(x.iB(r))
u-=s}if(u===s)x.lj(x.iB(r))
else x.lj(x.a7B(r,u-s))}for(;x=p.e,x>=8;){p.e=x-8
x=p.gt4()
r=--x.c
q=x.d
q===$&&C.a()
x.c=D.i.ao(r,0,q)}return 0},
aOc(d,e,f){var x,w,v,u,t,s,r,q,p=this
for(x=f.$flags|0,w=0,v=0;v<d;){u=p.ZM(e)
if(u===-1)return-1
t=0
switch(u){case 16:s=p.pv(2)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=w}break
case 17:s=p.pv(3)
if(s===-1)return-1
s+=3
for(;r=s-1,s>0;s=r,v=q){q=v+1
x&2&&C.I(f)
f[v]=0}w=t
break
case 18:s=p.pv(7)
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
A.btY.prototype={
Ai(d){var x=A.czF(B.lQ,32768)
B.adu.bfJ(A.anm(d,B.k7,null,null),x,!1,!1)
return x.UM()}}
A.azS.prototype={
ap9(d,e,f){var x=A.czF(B.k7,32768)
B.wh.ape(A.anm(d,B.lQ,null,null),x,e,!1,null)
return x.UM()},
r1(d){return this.ap9(d,null,15)}}
A.agm.prototype={
J(){return"ByteOrder."+this.b}}
A.b6g.prototype={
gA(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
aCC(d,e){var x=this.b
if(x==null)return A.anm(C.b([],y.t),B.lQ,null,null)
return A.anm(x,this.a,d,e)},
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
A.b6h.prototype={
ae(){var x=this,w=x.cu(),v=x.cu(),u=x.cu(),t=x.cu()
if(x.a===B.k7)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
iL(d){var x=this,w=x.aCC(d,x.c)
x.c=x.c+w.gA(0)
return w}}
A.arf.prototype={
UM(){return J.dW(D.T.gal(this.c),this.c.byteOffset,this.b)},
bd(d){var x,w,v=this
if(v.b===v.c.length)v.b1r()
x=v.c
w=v.b++
x.$flags&2&&C.I(x)
x[w]=d},
auH(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
for(;x=t.b,w=x+e,v=t.c,u=v.length,w>u;)t.Zc(w-u)
D.T.hp(v,x,w,d)
t.b+=e},
lj(d){return this.auH(d,null)},
brj(d){var x,w,v,u,t,s,r=this
while(!0){x=r.b
w=d.b
v=w==null
u=v?0:w.length-d.c
t=r.c
s=t.length
if(!(x+u>s))break
r.Zc(x+(v?0:w.length-d.c)-s)}if(!v)D.T.dX(t,x,x+d.gA(0),w,d.c)
r.b=r.b+d.gA(0)},
a7B(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.dW(D.T.gal(x.c),x.c.byteOffset+d,e-d)},
iB(d){return this.a7B(d,null)},
Zc(d){var x=d!=null?d>32768?d:32768:32768,w=this.c,v=w.length,u=new Uint8Array((v+x)*2)
D.T.hp(u,0,v,w)
this.c=u},
b1r(){return this.Zc(null)},
gA(d){return this.b}}
A.be9.prototype={}
A.aUQ.prototype={
J(){return"Channel."+this.b}}
A.iD.prototype={
v(){var x=this.b
return++this.a<x.gA(x)},
gP(d){return this.b.h(0,this.a)}}
A.Oi.prototype={
ea(d){return new A.Oi(new Uint16Array(C.cE(this.a)))},
gdu(){return B.hg},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.iq
w=(x!=null?x:A.jc())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hp(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){return this.gaC(0)},
gaC(d){var x,w=this.a
if(!D.dx.ga1(w)){w=w[0]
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
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dx.ga1(v)){w=A.hp(w)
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Oj.prototype={
ea(d){return new A.Oj(new Float32Array(C.cE(this.a)))},
gdu(){return B.hW},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge4(d){var x=this.a
return!D.ho.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.ho.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.ho.ga1(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.Ok.prototype={
ea(d){return new A.Ok(new Float64Array(C.cE(this.a)))},
gdu(){return B.iZ},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&C.I(x)
x[e]=f}},
ge4(d){var x=this.a
return!D.hp.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.hp.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:1},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.hp.ga1(v)){v.$flags&2&&C.I(v)
v[0]=w}w=e.gaM()
x=v.length
if(x>1){v.$flags&2&&C.I(v)
v[1]=w}w=e.gaN(e)
if(x>2){v.$flags&2&&C.I(v)
v[2]=w}w=e.gaL(e)
if(x>3){v.$flags&2&&C.I(v)
v[3]=w}},
ga9(d){return new A.iD(this)},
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
ea(d){return new A.Ol(new Int16Array(C.cE(this.a)))},
gdu(){return B.j0},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.jw.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jw.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jw.ga1(v)){w=D.k.F(w)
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
ga9(d){return new A.iD(this)},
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
ea(d){return new A.Om(new Int32Array(C.cE(this.a)))},
gdu(){return B.j1},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.de.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.de.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.de.ga1(v)){C.c8(w)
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
ga9(d){return new A.iD(this)},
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
ea(d){return new A.On(new Int8Array(C.cE(this.a)))},
gdu(){return B.j_},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.jx.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.jx.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.jx.ga1(v)){w=D.k.F(w)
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
ga9(d){return new A.iD(this)},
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
ea(d){var x=this.b
x===$&&C.a()
return new A.Op(this.a,x)},
gdu(){return B.eP},
geK(){return null},
Ci(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fU(x,7-d)&1}else x=0
return x},
GE(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&C.a()
this.b=e!==0?(x|D.i.eD(1,d))>>>0:(x&~(D.i.eD(1,d)&255))>>>0},
h(d,e){return this.Ci(e)},
m(d,e,f){return this.GE(e,f)},
ge4(d){return this.Ci(0)},
gaC(d){return this.Ci(0)},
gaM(){return this.Ci(1)},
gaN(d){return this.Ci(2)},
gaL(d){return this.Ci(3)},
gje(){return A.k5(this)},
eq(d,e){this.hK(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.GE(0,d)
x.GE(1,e)
x.GE(2,f)
x.GE(3,g)},
ga9(d){return new A.iD(this)},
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
A.Oq.prototype={
ea(d){return new A.Oq(new Uint16Array(C.cE(this.a)))},
gdu(){return B.cR},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.dx.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.dx.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.dx.ga1(v)){w=D.k.F(w)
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
ga9(d){return new A.iD(this)},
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
gdu(){return B.fc},
geK(){return null},
Cj(d){var x
if(d<this.a){x=this.b
x===$&&C.a()
x=D.i.fU(x,6-(d<<1>>>0))&3}else x=0
return x},
GF(d,e){var x,w,v
if(d>=this.a)return
x=B.aWD[d]
w=D.k.F(e)
v=this.b
v===$&&C.a()
this.b=(v&x|D.i.eD(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.Cj(e)},
m(d,e,f){return this.GF(e,f)},
ge4(d){return this.Cj(0)},
gaC(d){return this.Cj(0)},
gaM(){return this.Cj(1)},
gaN(d){return this.Cj(2)},
gaL(d){return this.Cj(3)},
gje(){return A.k5(this)},
eq(d,e){this.hK(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.GF(0,d)
x.GF(1,e)
x.GF(2,f)
x.GF(3,g)},
ga9(d){return new A.iD(this)},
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
ea(d){return new A.Os(new Uint32Array(C.cE(this.a)))},
gdu(){return B.hX},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.cs.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.cs.ga1(x)?x[0]:0},
gaM(){var x=this.a
return x.length>1?x[1]:0},
gaN(d){var x=this.a
return x.length>2?x[2]:0},
gaL(d){var x=this.a
return x.length>3?x[3]:0},
gje(){return A.k5(this)},
eq(d,e){var x,w=e.gaC(e),v=this.a
if(!D.cs.ga1(v)){w=D.k.F(w)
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
ga9(d){return new A.iD(this)},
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
ea(d){return new A.Ot(this.a,new Uint8Array(C.cE(this.b)))},
gdu(){return B.fd},
geK(){return null},
Cz(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.i.fU(x[0],4-(d<<2>>>0))&15:D.i.fU(x[1],4-((d&1)<<2))&15}return x},
I6(d,e){var x,w,v,u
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
h(d,e){return this.Cz(e)},
m(d,e,f){return this.I6(e,f)},
ge4(d){return this.Cz(0)},
gaC(d){return this.Cz(0)},
gaM(){return this.Cz(1)},
gaN(d){return this.Cz(2)},
gaL(d){return this.Cz(3)},
gje(){return A.k5(this)},
eq(d,e){this.hK(e.gaC(e),e.gaM(),e.gaN(e),e.gaL(e))},
hK(d,e,f,g){var x=this
x.I6(0,d)
x.I6(1,e)
x.I6(2,f)
x.I6(3,g)},
ga9(d){return new A.iD(this)},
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
aIz(d,e,f,g){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ea(d){return new A.zc(new Uint8Array(C.cE(this.a)))},
gdu(){return B.aJ},
gA(d){return this.a.length},
geK(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.k.F(f)
w.$flags&2&&C.I(w)
w[e]=x}},
ge4(d){var x=this.a
return!D.T.ga1(x)?x[0]:0},
gaC(d){var x=this.a
return!D.T.ga1(x)?x[0]:0},
saC(d,e){var x,w=this.a
if(!D.T.ga1(w)){x=D.k.F(e)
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
return(!D.T.ga1(x)?x[0]:0)/255},
ghJ(){return this.gaM()/255},
ghR(){return this.gaN(0)/255},
gi0(){return this.gaL(0)/255},
gje(){return A.k5(this)},
eq(d,e){var x=this
x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))},
ga9(d){return new A.iD(this)},
l(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gA(e)===this.a.length){x=e.gu(e)
w=C.Z(this,C.F(this).i("C.E"))
x=x===C.bb(w)}return x},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
$iel:1}
A.ahf.prototype={}
A.GO.prototype={}
A.nq.prototype={
J(){return"Format."+this.b}}
A.ag4.prototype={
J(){return"BlendMode."+this.b}}
A.Ph.prototype={
LH(d){var x=$.cwN()
if(!x.aE(0,d))return"<unknown>"
return x.h(0,d).a},
j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new C.dj(x,x.r,x.e,C.F(x).i("dj<1>")),v=y.p,u=y.r,t=y.N,s=y.P,r="";w.v();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));q.v();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.LH(o)+"\n"):r+("\t"+j.LH(o)+": "+n.j(0)+"\n")}for(q=p.b.a,o=new C.dj(q,q.r,q.e,C.F(q).i("dj<1>"));o.v();){m=o.d
r+=m+"\n"
if(!q.aE(0,m))q.m(0,m,new A.qV(C.O(v,u),new A.uv(C.O(t,s))))
l=q.h(0,m)
for(m=l.a,m=new C.dj(m,m.r,m.e,C.F(m).i("dj<1>"));m.v();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.LH(k)+"\n"):r+("\t"+j.LH(k)+": "+n.j(0)+"\n")}}}return r.charCodeAt(0)==0?r:r},
jn(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0="exif",a1="interop",a2=a4.b
a4.b=!0
a4.kf(19789)
a4.kf(42)
a4.ix(8)
x=d.a
if(x.h(0,"ifd0")==null)x.m(0,"ifd0",new A.qV(C.O(y.p,y.r),new A.uv(C.O(y.N,y.P))))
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
l=B.jj[m.gfk(m).a]*m.gA(m)
if(l>4)p+=l}for(n=new C.dj(o,o.r,o.e,C.F(o).i("dj<1>"));n.v();){m=n.d
if(!o.aE(0,m))o.m(0,m,new A.qV(C.O(v,r),new A.uv(C.O(w,q))))
k=o.h(0,m)
k.toString
u.m(0,m,p)
k=k.a
j=2+12*k.a
for(m=new C.cY(k,k.r,k.e,C.F(k).i("cY<2>"));m.v();){k=m.d
l=B.jj[k.gfk(k).a]*k.gA(k)
if(l>4)j+=l}p+=j}}i=x.a
for(s=t.i("c9<1>"),o=i-1,t=t.i("ct<2>"),h=0;h<i;++h){g=new C.c9(x,s).dH(0,h)
f=new C.ct(x,t).dH(0,h)
n=f.b.a
if(n.aE(0,a0)){m=f.h(0,34665)
m.toString
k=u.h(0,a0)
k.toString
m.uh(k)}if(n.aE(0,a1)){m=f.h(0,40965)
m.toString
k=u.h(0,a1)
k.toString
m.uh(k)}if(n.aE(0,"gps")){m=f.h(0,34853)
m.toString
k=u.h(0,"gps")
k.toString
m.uh(k)}m=u.h(0,g)
m.toString
d.alU(a4,f,m+2+12*f.a.a+4)
if(h===o)a4.ix(0)
else{m=u.h(0,new C.c9(x,s).dH(0,h+1))
m.toString
a4.ix(m)}d.alV(a4,f)
for(m=new C.dj(n,n.r,n.e,C.F(n).i("dj<1>"));m.v();){k=m.d
if(!n.aE(0,k))n.m(0,k,new A.qV(C.O(v,r),new A.uv(C.O(w,q))))
e=n.h(0,k)
e.toString
k=u.h(0,k)
k.toString
d.alU(a4,e,k+2+12*e.a.a)
d.alV(a4,e)}}a4.b=a2},
alU(d,e,f){var x,w,v,u,t,s,r=e.a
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
s=B.jj[w.gfk(w).a]*w.gA(w)
if(s<=4){w.jn(0,d)
for(;s<4;){d.bd(0);++s}}else{d.ix(f)
f+=s}}return f},
alV(d,e){var x,w
for(x=e.a,x=new C.cY(x,x.r,x.e,C.F(x).i("cY<2>"));x.v();){w=x.d
if(B.jj[w.gfk(w).a]*w.gA(w)>4)w.jn(0,d)}},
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
l=new A.qV(C.O(s,r),new A.uv(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ahi(a5,x)
for(m=j.length,h=0;h<j.length;j.length===m||(0,C.a2)(j),++h){g=j[h]
f=g.b
if(f!=null)l.m(0,g.a,f)}u.m(0,"ifd"+n,l);++n
e=a5.ae()
if(e===v)break}for(u=new C.cY(u,u.r,u.e,C.F(u).i("cY<2>"));u.v();){o=u.d
for(m=J.b8(B.zS.gej(B.zS)),f=o.a,d=o.b.a;m.v();){a0=m.gP(m)
if(f.aE(0,a0)){a5.d=x+o.h(0,a0).F(0)
l=new A.qV(C.O(s,r),new A.uv(C.O(q,p)))
k=a5.au()
j=C.b(new Array(k),t)
for(i=0;i<k;++i)j[i]=this.ahi(a5,x)
for(a1=j.length,h=0;h<j.length;j.length===a1||(0,C.a2)(j),++h){g=j[h]
a2=g.b
if(a2!=null)l.m(0,g.a,a2)}a0=B.zS.h(0,a0)
a0.toString
d.m(0,a0,l)}}}a5.e=a3
return!1},
ahi(d,e){var x,w,v,u,t=d.au(),s=d.au(),r=d.ae(),q=new A.aDF(t,null)
if(s>13)return q
x=B.Ql[s]
w=r*B.jj[s]
v=d.d
if((w>4?d.d=d.ae()+e:v)+w>d.c)return q
u=d.iL(w)
switch(x.a){case 0:break
case 6:q.b=new A.D7(new Int8Array(C.cE(J.cx_(D.T.gal(u.h8()),0,r))))
break
case 1:q.b=new A.zO(new Uint8Array(C.cE(u.iL(r).h8())))
break
case 7:q.b=new A.PQ(new Uint8Array(C.cE(u.iL(r).h8())))
break
case 2:q.b=new A.Iv(r===0?"":u.iM(r-1))
break
case 3:q.b=A.cJ7(u,r)
break
case 4:q.b=A.cJ2(u,r)
break
case 5:q.b=A.cJ3(u,r)
break
case 10:q.b=A.cJ5(u,r)
break
case 8:q.b=A.cJ6(u,r)
break
case 9:q.b=A.cJ4(u,r)
break
case 11:q.b=A.cJ8(u,r)
break
case 12:q.b=A.cJ1(u,r)
break}d.d=v+4
return q}}
A.aDF.prototype={}
A.akG.prototype={}
A.uv.prototype={
aIK(d){d.a.aZ(0,new A.b5i(this))},
ga1(d){var x,w=this.a
if(w.a===0)return!0
for(w=new C.cY(w,w.r,w.e,C.F(w).i("cY<2>"));w.v();){x=w.d
if(!(x.a.a===0&&x.b.ga1(0)))return!1}return!0},
aE(d,e){return this.a.aE(0,e)},
h(d,e){var x=this.a
if(!x.aE(0,e))x.m(0,e,new A.qV(C.O(y.p,y.r),new A.uv(C.O(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.qV.prototype={
ga1(d){return this.a.a===0&&this.b.ga1(0)},
bdq(d){d.a.aZ(0,new A.b5j(this))
d.b.a.aZ(0,new A.b5k(this))},
aE(d,e){return this.a.aE(0,e)},
h(d,e){if(typeof e=="string")e=B.Zv.h(0,e)
if(C.kU(e))return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=B.Zv.h(0,e)
if(!C.kU(e))return
if(f instanceof A.kF)this.a.m(0,e,f)
else{x=$.cwN().h(0,e)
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
J(){return"IfdValueType."+this.b}}
A.kF.prototype={
iN(d,e){return 0},
F(d){return this.iN(0,0)},
rC(d){return 0},
rB(){return new Uint8Array(0)},
j(d){return""},
l(d,e){var x=this
if(e==null)return!1
return e instanceof A.kF&&x.gfk(x)===e.gfk(e)&&x.gA(x)===e.gA(e)&&x.gu(x)===e.gu(e)},
gu(d){return 0},
uh(d){}}
A.zO.prototype={
ea(d){return new A.zO(new Uint8Array(C.cE(this.a)))},
gfk(d){return B.Il},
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
uh(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rB(){return this.a},
jn(d,e){e.lj(this.a)},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iv.prototype={
ea(d){return new A.Iv(this.a)},
gfk(d){return B.cg},
gA(d){return this.a.length+1},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Iv){x=this.a
w=e.a
x=x.length+1===w.length+1&&D.p.gu(x)===D.p.gu(w)}else x=!1
return x},
gu(d){return D.p.gu(this.a)},
rB(){return new Uint8Array(C.cE(new C.bQ(this.a)))},
jn(d,e){e.lj(new C.bQ(this.a))
e.bd(0)},
j(d){return this.a}}
A.IA.prototype={
aIP(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.IA(new Uint16Array(C.cE(this.a)))},
gfk(d){return B.bY},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.IA){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uh(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rB(){return J.il(D.dx.gal(this.a))},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.kf(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.wZ.prototype={
aIM(d,e){var x,w,v,u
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
uh(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rB(){return J.il(D.cs.gal(this.a))},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.ix(w[x])},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iw.prototype={
ea(d){return new A.Iw(C.fO(this.a,!0,y.i))},
gfk(d){return B.ey},
gA(d){return this.a.length},
iN(d,e){return this.a[e].F(0)},
F(d){return this.iN(0,0)},
rC(d){return this.a[0].rC(0)},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Iw){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jn(d,e){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
e.ix(u.a)
e.ix(u.b)}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.D7.prototype={
ea(d){return new A.D7(new Int8Array(C.cE(this.a)))},
gfk(d){return B.Ip},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.D7){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uh(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rB(){return J.il(D.jx.gal(this.a))},
jn(d,e){e.lj(J.dW(D.jx.gal(this.a),0,null))},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iz.prototype={
aIO(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.au()
t=$.ph()
t.$flags&2&&C.I(t)
t[0]=u
u=$.qz()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Iz(new Int16Array(C.cE(this.a)))},
gfk(d){return B.Iq},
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
uh(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rB(){return J.il(D.jw.gal(this.a))},
jn(d,e){var x,w=new Int16Array(1),v=J.cFu(D.jw.gal(w),0,null),u=this.a,t=u.length
for(x=0;x<t;++x){w[0]=u[x]
e.kf(v[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Ix.prototype={
aIN(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.m0()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.Ix(new Int32Array(C.cE(this.a)))},
gfk(d){return B.Ir},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.Ix){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e]},
F(d){return this.iN(0,0)},
uh(d){var x=this.a
x.$flags&2&&C.I(x)
x[0]=d},
rB(){return J.il(D.de.gal(this.a))},
jn(d,e){var x,w,v,u=this.a,t=u.length
for(x=0;x<t;++x){w=u[x]
v=$.aRd()
v.$flags&2&&C.I(v)
v[0]=w
e.ix($.cwB()[0])}},
j(d){var x=this.a
return x.length===1?""+x[0]:C.A(x)}}
A.Iy.prototype={
ea(d){return new A.Iy(C.fO(this.a,!0,y.i))},
gfk(d){return B.Im},
gA(d){return this.a.length},
l(d,e){var x,w,v
if(e==null)return!1
if(e instanceof A.Iy){x=this.a
w=x.length
v=e.a
x=w===v.length&&C.bb(x)===C.bb(v)}else x=!1
return x},
gu(d){return C.bb(this.a)},
iN(d,e){return this.a[e].F(0)},
F(d){return this.iN(0,0)},
rC(d){return this.a[0].rC(0)},
jn(d,e){var x,w,v,u,t,s
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t=$.aRd()
t.$flags&2&&C.I(t)
t[0]=u.a
s=$.cwB()
e.ix(s[0])
t[0]=u.b
e.ix(s[0])}},
j(d){var x=this.a
return x.length===1?x[0].j(0):C.A(x)}}
A.PP.prototype={
aIQ(d,e){var x,w,v,u,t
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.ae()
t=$.ik()
t.$flags&2&&C.I(t)
t[0]=u
u=$.FZ()[0]
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.PP(new Float32Array(C.cE(this.a)))},
gfk(d){return B.In},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PP){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
rB(){return J.il(D.ho.gal(this.a))},
rC(d){return this.a[0]},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.brg(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PO.prototype={
aIL(d,e){var x,w,v,u
for(x=this.a,w=x.$flags|0,v=0;v<e;++v){u=d.TP()
w&2&&C.I(x)
x[v]=u}},
ea(d){return new A.PO(new Float64Array(C.cE(this.a)))},
gfk(d){return B.Io},
gA(d){return this.a.length},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PO){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
rC(d){return this.a[0]},
rB(){return J.il(D.hp.gal(this.a))},
jn(d,e){var x,w=this.a,v=w.length
for(x=0;x<v;++x)e.brh(w[x])},
j(d){var x=this.a
return x.length===1?C.A(x[0]):C.A(x)}}
A.PQ.prototype={
ea(d){return new A.PQ(new Uint8Array(C.cE(this.a)))},
gfk(d){return B.i1},
gA(d){return this.a.length},
rB(){return this.a},
l(d,e){var x,w
if(e==null)return!1
if(e instanceof A.PQ){x=this.a
w=e.a
x=x.length===w.length&&C.bb(x)===C.bb(w)}else x=!1
return x},
gu(d){return C.bb(this.a)},
jn(d,e){e.lj(this.a)},
j(d){return"<data>"}}
A.mG.prototype={
J(){return"BmpCompression."+this.b}}
A.aTA.prototype={}
A.Gr.prototype={
a8I(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=p<=40
if(o){x=q.r
x=x===B.vU||x===B.vV}else x=!0
if(x){x=q.as=d.ae()
w=A.cqE(x)
q.CW=w
v=D.i.fU(x,w)
x=v>0
q.cx=x?255/v:0
w=q.at=d.ae()
u=A.cqE(w)
q.cy=u
t=D.i.fU(w,u)
q.db=x?255/t:0
w=q.ax=d.ae()
u=A.cqE(w)
q.dx=u
s=D.i.fU(w,u)
q.dy=x?255/s:0
if(!o||q.r===B.vV){o=q.ay=d.ae()
x=A.cqE(o)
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
if(q.f<=8)q.boM(d)},
gJO(){var x=this.d
if(x!==40)if(x===124){x=this.ay
x===$&&C.a()
x=x===0}else x=!1
else x=!0
return x},
gbw(d){return Math.abs(this.c)},
boM(d){var x,w,v,u,t,s=this,r=s.z
if(r===0)r=D.i.ei(1,s.f)
s.ch=new A.uS(new Uint8Array(r*3),r,3)
for(x=0;x<r;++x){w=J.K(d.a,d.d++)
v=J.K(d.a,d.d++)
u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s.ch.M6(x,u,v,w,t)}},
bfI(d,e){var x,w,v,u,t,s,r,q,p,o=this
if(o.ch!=null){x=o.f
if(x===1){w=d.cu()
for(v=7;v>=0;--v)e.$4(D.i.n8(w,v)&1,0,0,0)
return}else if(x===2){w=d.cu()
for(v=6;v>=0;v-=2)e.$4(D.i.n8(w,v)&2,0,0,0)}else if(x===4){w=d.cu()
e.$4(D.i.Y(w,4)&15,0,0,0)
e.$4(w&15,0,0,0)
return}else if(x===8){e.$4(d.cu(),0,0,0)
return}}x=o.r
if(x===B.vU&&o.f===32){u=d.ae()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJO())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else{t=o.f
if(t===32&&x===B.E3){q=d.cu()
r=d.cu()
s=d.cu()
p=d.cu()
return e.$4(s,r,q,o.gJO()?255:p)}else if(t===24){q=d.cu()
r=d.cu()
return e.$4(d.cu(),r,q,255)}else if(t===16){u=d.au()
x=o.as
x===$&&C.a()
t=o.CW
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.cx
x===$&&C.a()
s=D.k.F(t*x)
x=o.at
x===$&&C.a()
t=o.cy
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.db
x===$&&C.a()
r=D.k.F(t*x)
x=o.ax
x===$&&C.a()
t=o.dx
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.dy
x===$&&C.a()
q=D.k.F(t*x)
if(o.gJO())p=255
else{x=o.ay
x===$&&C.a()
t=o.fr
t===$&&C.a()
t=D.i.fU((u&x)>>>0,t)
x=o.fx
x===$&&C.a()
p=D.k.F(t*x)}return e.$4(s,r,q,p)}else throw C.t(A.cn("Unsupported bitsPerPixel ("+t+") or compression ("+x.j(0)+")."))}},
gc0(d){return this.b}}
A.Xf.prototype={
kh(d){var x,w=null
if(!A.cxx(A.dd(d,!1,w,0)))return w
x=A.dd(d,!1,w,0)
this.a=x
return this.b=A.cZS(x,w)},
jz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e==null)return new A.nu(f,f,f,f,0,B.bQ,0,0)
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
p=A.is(f,f,r,0,B.bQ,e.gbw(e),f,0,t,q,B.aJ,w,!1)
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
for(;n.a<i;)e.bfI(k,new A.aTz(n,g,i,e,h))}return p},
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
h1(d,e){return this.lu(0,e,null)}}
A.aXT.prototype={}
A.aXr.prototype={}
A.aXv.prototype={}
A.akN.prototype={}
A.anp.prototype={
Kl(){return this.w},
qo(d,e,f,g,h){throw C.t(A.cn("B44 compression not yet supported."))},
FE(d,e,f){return this.qo(d,e,f,null,null)},
j(d){return C.A(this.r)+" "+this.x}}
A.Pl.prototype={
J(){return"ExrChannelType."+this.b}}
A.HC.prototype={
J(){return"ExrChannelName."+this.b}}
A.akO.prototype={
gbfv(){var x=this.c
x===$&&C.a()
return x},
aID(d){var x=this,w=d.KU()
x.a=w
if(w.length===0)return
x.c=B.b9p[d.ae()]
d.cu()
d.d+=3
x.f=d.ae()
x.r=d.ae()
w=x.a
if(w==="R"){x.w=!0
x.b=B.akw}else if(w==="G"){x.w=!0
x.b=B.akx}else if(w==="B"){x.w=!0
x.b=B.aky}else if(w==="A"){x.w=!0
x.b=B.akz}else{x.w=!1
x.b=B.akA}switch(x.c.a){case 0:x.d=4
break
case 1:x.d=2
break
case 2:x.d=4
break
default:throw C.t(A.cn("EXR Invalid pixel type: "+x.gbfv().j(0)))}}}
A.uk.prototype={
J(){return"ExrCompressorType."+this.b}}
A.b04.prototype={
qo(d,e,f,g,h){throw C.t(A.cn("Unsupported compression type"))},
FE(d,e,f){return this.qo(d,e,f,null,null)}}
A.b6j.prototype={}
A.akP.prototype={}
A.akQ.prototype={
a8K(d){var x,w,v,u,t=this,s=A.dd(d,!1,null,0)
if(s.ae()!==20000630)throw C.t(A.cn("File is not an OpenEXR image file."))
x=t.d=s.cu()
if(x!==2)throw C.t(A.cn("Cannot read version "+x+" image files."))
x=t.e=s.qm()
if((x&4294967289)>>>0!==0)throw C.t(A.cn("The file format version number's flag field contains unrecognized flags."))
if((x&16)===0){w=t.c
v=A.cJq(w.length,(x&2)!==0,s)
if(v.w>0)w.push(v)}else for(x=t.c;!0;){v=A.cJq(x.length,(t.e&2)!==0,s)
if(v.w<=0)break
x.push(v)}x=t.c
w=x.length
if(w===0)throw C.t(A.cn("Error reading image header"))
for(u=0;u<x.length;x.length===w||(0,C.a2)(x),++u)x[u].boL(s)
t.b45(s)},
b45(d){var x,w,v,u,t=this
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,C.a2)(x),++v){u=x[v]
t.a=Math.max(t.a,u.w)
t.b=Math.max(t.b,u.x)
if(u.db)t.b4f(u,d)
else t.b4d(u,d)}},
b4f(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=this.e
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
h=w.qo(i,k*f,g,f,h)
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
b4d(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=this.e
a5===$&&C.a()
x=(a5&16)!==0
a5=a6.b
a5.toString
w=a6.CW
v=a6.ay[0]
u=a6.cx
t=A.cB(a7,a4,0)
for(s=v.length,r=a6.c,q=w!=null,p=0,o=0;o<s;++o){t.d=v[o]
if(x)if(t.ae()!==3.141592653589793)throw C.t(A.cn("Invalid Image Data"))
n=t.ae()
m=$.ik()
m.$flags&2&&C.I(m)
m[0]=n
n=$.m0()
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
A.Zj.prototype={
aIE(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.O(y.N,y.I)
for(x=a1.e,w=y.t,v=a1.c,u=B.hg;!0;){t=a6.KU()
if(t.length===0)break
a6.KU()
s=a6.ae()
r=a6.iB(s)
a6.d=a6.d+(r.c-r.d)
x.m(0,t,new A.akN(s))
switch(t){case"channels":for(;!0;){q=new A.akO()
q.aID(r)
p=q.a
p===$&&C.a()
if(p.length===0)break
o=q.w
o===$&&C.a()
if(o){++a1.d
p=q.c
p===$&&C.a()
if(p===B.xG)u=B.hg
else u=p===B.xH?B.hW:B.hX}else{o=q.c
o===$&&C.a()
if(o===B.xG){o=a1.w
n=a1.x
a3.m(0,p,new A.PV(new Uint16Array(o*n),o,n,1))}else if(o===B.xH){o=a1.w
n=a1.x
a3.m(0,p,new A.PW(new Float32Array(o*n),o,n,1))}else if(o===B.GS){o=a1.w
n=a1.x
a3.m(0,p,new A.Q_(new Uint32Array(o*n),o,n,1))}}v.push(q)}break
case"chromaticities":p=new Float32Array(8)
a1.at=p
o=r.ae()
n=$.ik()
n.$flags&2&&C.I(n)
n[0]=o
o=$.FZ()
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
case"compression":a1.ax=B.bcO[J.K(r.a,r.d++)]
break
case"dataWindow":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
p=$.m0()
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
$.m0()
o[0]=r.ae()
o[0]=r.ae()
o[0]=r.ae()
break
case"lineOrder":break
case"pixelAspectRatio":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FZ()
break
case"screenWindowCenter":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FZ()
o[0]=r.ae()
break
case"screenWindowWidth":p=r.ae()
o=$.ik()
o.$flags&2&&C.I(o)
o[0]=p
$.FZ()
break
case"tiles":a1.dx=r.ae()
a1.dy=r.ae()
k=J.K(r.a,r.d++)
a1.fr=k&15
a1.fx=D.i.Y(k,4)&15
break
case"type":j=r.KU()
if(j!=="deepscanline")if(j!=="deeptile")throw C.t(A.cn("EXR Invalid type: "+j))
break
default:break}}x=a1.w
a1.b=A.is(a2,a2,u,0,B.bQ,a1.x,a2,0,a1.d,a2,B.aJ,x,!1)
for(x=new C.dj(a3,a3.r,a3.e,a3.$ti.i("dj<1>"));x.v();){w=x.d
p=a1.b
p.toString
o=a3.h(0,w)
o.toString
p.aAY(w,o)}if(a1.db){x={}
w=a1.r
w===$&&C.a()
a1.id=a1.aMa(w[0],w[2],w[1],w[3])
w=a1.r
a1.k1=a1.aMb(w[0],w[2],w[1],w[3])
if(a1.fr!==2)a1.k1=1
w=a1.id
w.toString
v=a1.r
a1.fy=a1.a9Y(w,v[0],v[2],a1.dx,a1.fx)
v=a1.k1
v.toString
w=a1.r
a1.go=a1.a9Y(v,w[1],w[3],a1.dy,a1.fx)
w=a1.aM7()
a1.k2=w
v=a1.dx
v.toString
v=w*v
a1.k3=v
a1.CW=A.cHS(a1.ax,a1,v,a1.dy)
x.a=x.b=0
v=a1.id
v.toString
w=a1.k1
w.toString
a1.ay=C.A1(v*w,new A.b06(x,a1),!0,y.bk)}else{x=a1.x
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
x=A.cHS(a1.ax,a1,e,a2)
a1.CW=x
x=a1.cx=x.Kl()
w=a1.ch
v=w.length
p=new Uint32Array(v)
a1.cy=p
for(--v,d=0,a0=0;a0<=v;++a0){if(D.i.ah(a0,x)===0)d=0
p[a0]=d
d+=w[a0]}x=D.i.fS(a1.x+x,x)
a1.ay=C.b([new Uint32Array(x-1)],y.w)}},
aMa(d,e,f,g){var x,w,v,u=this
switch(u.fr){case 0:x=1
break
case 1:w=Math.max(e-d+1,g-f+1)
x=(u.fx===0?u.Nw(w):u.MU(w))+1
break
case 2:v=e-d+1
x=(u.fx===0?u.Nw(v):u.MU(v))+1
break
default:throw C.t(A.cn("Unknown LevelMode format."))}return x},
aMb(d,e,f,g){var x,w,v,u=this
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
aM7(){var x,w,v,u,t
for(x=this.c,w=x.length,v=0,u=0;u<w;++u){t=x[u].d
t===$&&C.a()
v+=t}return v},
a9Y(d,e,f,g,h){var x,w,v,u,t,s,r=J.kg(d,y.p)
for(x=h===1,w=f-e+1,v=0;v<d;++v){u=D.i.ei(1,v)
t=D.i.fS(w,u)
if(x&&t*u<w)++t
s=Math.max(t,1)
g.toString
r[v]=D.i.fS(s+g-1,g)}return r}}
A.anq.prototype={
boL(d){var x,w,v,u,t,s=this
if(s.db)for(x=0;x<s.ay.length;++x)for(w=0;v=s.ay[x],w<v.length;++w){u=d.a4R()
v.$flags&2&&C.I(v)
v[w]=u}else{t=s.ay[0].length
for(x=0;x<t;++x){v=s.ay[0]
u=d.a4R()
v.$flags&2&&C.I(v)
v[x]=u}}}}
A.b6k.prototype={
aIV(d,e,f){var x,w,v,u=this,t=d.c.length,s=J.kg(t,y.bc)
for(x=0;x<t;++x)s[x]=new A.aI0()
u.y=s
w=u.w
w.toString
v=D.i.b8(w*u.x,2)
u.z=new Uint16Array(v)},
Kl(){return this.x},
qo(a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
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
r+=v*l*u}k=a4.au()
j=a4.au()
if(j>=8192)throw C.t(A.cn("Error in header for PIZ-compressed data (invalid bitmap size)."))
i=new Uint8Array(8192)
if(k<=j){h=a4.iL(j-k+1)
g=h.c-h.d
for(f=k,q=0;q<g;++q,f=e){e=f+1
i[f]=J.K(h.a,h.d+q)}}d=new Uint16Array(65536)
a0=a3.b5k(i,d)
A.d2b(a4,a4.ae(),a3.z,r)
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
A.d2f(u,l+f,a1,v,a2,a1*v,a0);++f}}v=a3.z
v.toString
a3.aKz(d,v,r)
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
FE(d,e,f){return this.qo(d,e,f,null,null)},
aKz(d,e,f){var x,w,v
for(x=e.$flags|0,w=0;w<f;++w){v=d[e[w]]
x&2&&C.I(e)
e[w]=v}},
b5k(d,e){var x,w,v,u,t
for(x=e.$flags|0,w=0,v=0;v<65536;++v)if(v===0||(d[v>>>3]&1<<(v&7))>>>0!==0){u=w+1
x&2&&C.I(e)
e[w]=v
w=u}for(u=w;u<65536;u=t){t=u+1
x&2&&C.I(e)
e[u]=0}return w-1}}
A.aI0.prototype={}
A.b6l.prototype={
Kl(){return this.x},
qo(a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=B.iL.Ai(a0.h8()),d=f.y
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
FE(d,e,f){return this.qo(d,e,f,null,null)}}
A.b6m.prototype={
Kl(){return 1},
qo(d,e,f,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.c,g=A.re(!1,(h-d.d)*2)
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
t=$.qA()[0]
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
FE(d,e,f){return this.qo(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.anr.prototype={
Kl(){return this.x},
qo(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=B.iL.Ai(d.h8())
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
FE(d,e,f){return this.qo(d,e,f,null,null)},
j(d){return C.A(this.w)}}
A.b05.prototype={
kh(d){var x=new A.akQ(C.b([],y.m))
x.a8K(d)
return this.a=x},
jz(d){var x=this.a
if(x==null)return null
return x.c[d].b},
lu(d,e,f){this.a=A.d2d(e)
return this.jz(0)}}
A.a_5.prototype={
bi2(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.b,w=this.d,v=-1,u=-1,t=0;t<x;++t){s=w.ms(t)
r=w.mq(t)
q=w.mp(t)
p=w.nB(t)
if(s===d&&r===e&&q===f&&p===g)return t
o=d-s
n=e-r
m=f-q
l=g-p
k=o*o+n*n+m*m+l*l
if(u===-1){u=t
v=k}else if(k<v){u=t
v=k}}return u},
a6v(){var x,w,v,u,t,s,r,q=this
if(q.c==null)return q.d
x=q.d
w=x.a
v=new A.uS(new Uint8Array(w*4),w,4)
for(u=0;u<w;++u){t=x.ms(u)
s=x.mq(u)
r=x.mp(u)
v.M6(u,t,s,r,u===q.c?0:255)}return v}}
A.a_6.prototype={
aIH(d){var x,w,v,u,t,s,r=this
r.a=d.au()
r.b=d.au()
r.c=d.au()
r.d=d.au()
x=d.cu()
r.e=(x&64)!==0
if((x&128)!==0){r.f=A.cID(D.i.ei(1,(x&7)+1))
for(w=0;v=r.f,w<v.b;++w){u=J.K(d.a,d.d++)
t=J.K(d.a,d.d++)
s=J.K(d.a,d.d++)
v.d.oo(w,u,t,s)}}r.x=d.d-d.b}}
A.ans.prototype={}
A.am0.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b3w.prototype={
kh(d){var x,w,v,u,t,s,r,q,p,o,n=this
n.f=A.dd(d,!1,null,0)
n.a=new A.am0(C.b([],y.b))
if(!n.ad6())return null
try{for(;u=n.f,t=u.d,t<u.c;){s=u.a
u.d=t+1
x=J.K(s,t)
switch(x){case 44:w=n.ajg()
if(w==null){u=n.a
return u}u=w
u.r=n.e
u.w=n.c
if(n.b!==0){if(w.f==null&&n.a.e!=null){u=n.a.e
t=u.a
s=u.b
r=u.c
u=u.d
w.f=new A.a_5(t,s,r,new A.uS(new Uint8Array(C.cE(u.c)),u.a,u.b))}if(w.f!=null)w.f.c=n.d}n.a.r.push(w)
break
case 33:u=n.f
v=J.K(u.a,u.d++)
if(J.u(v,255)){u=n.f
if(u.iM(J.K(u.a,u.d++))==="NETSCAPE2.0"){q=J.K(u.a,u.d++)
p=J.K(u.a,u.d++)
if(q===3&&p===1)n.r=u.au()}else n.P8()}else if(J.u(v,249)){u=n.f
u.toString
n.b41(u)}else n.P8()
break
case 59:u=n.a
return u
default:break}}}catch(o){}return n.a},
b41(d){var x,w,v,u=this
d.cu()
x=d.cu()
u.e=d.au()
u.d=d.cu()
d.cu()
u.c=D.i.Y(x,2)&7
u.b=x&1
w=d.Mn(1,0)
if(J.K(w.a,w.d)===44){++d.d
v=u.ajg()
if(v==null)return
v.r=u.e
v.w=u.c
if(u.b!==0){w=v.f
if(w==null&&u.a.e!=null){w=u.a.e
w.toString
w=v.f=A.d39(w)}if(w!=null)w.c=u.d}u.a.r.push(v)}},
jz(d){var x,w,v,u=this,t=u.f
if(t==null||u.a==null)return null
x=u.a.r
w=x.length
if(d>=w)return null
v=x[d]
x=v.x
x===$&&C.a()
t.d=x
return u.aOs(v)},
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
k=A.is(a6,a6,B.aJ,0,B.bQ,r,a6,0,1,l.a6v(),B.aJ,t,!1)
t=a9.w
if(t===2){t=a5.a.c.a
t=!D.T.ga1(t)?t[0]:0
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
for(r=l.b,e=0;e<r;++e)f.m(0,e,l.bi2(t.ms(e),t.mq(e),t.mp(e),t.nB(e)))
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
if(a4.gaL(a4)!==0){r=a4.gic(a4)
q=a9.a
q===$&&C.a()
p=a4.giy(a4)
o=a9.b
o===$&&C.a()
k.uj(r+q,p+o,a4)}}v.mG(k)
w=k}return v},
ajg(){var x,w=this.f
if(w.d>=w.c)return null
x=new A.ans()
x.aIH(w);++this.f.d
this.P8()
return x},
aOs(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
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
D.cs.is(x,0,4096,4098)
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
s=A.is(m,m,B.aJ,0,B.bQ,w,m,0,1,t.a6v(),B.aJ,x,!1)
r=new Uint8Array(x)
x=d.e
x===$&&C.a()
if(x){x=d.b
x===$&&C.a()
for(w=x+w,q=0,p=0;q<4;++q)for(o=x+B.apm[q];o<w;o+=B.b46[q],++p){if(!n.ad7(r))return s
n.akW(s,o,t,r)}}else for(o=0;o<w;++o){if(!n.ad7(r))return s
n.akW(s,o,t,r)}return s},
akW(d,e,f,g){var x,w,v,u=g.length
for(x=0;x<u;++x){w=g[x]
v=d.a
if(v!=null)v.eX(x,e,w,0,0)}},
ad6(){var x,w,v,u,t,s=this,r=s.f.iM(6)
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
x.e=A.cID(D.i.ei(1,(w&7)+1))
for(v=0;v<s.a.e.b;++v){x=s.f
u=J.K(x.a,x.d++)
x=s.f
t=J.K(x.a,x.d++)
x=s.f
w=J.K(x.a,x.d++)
s.a.e.d.oo(v,u,t,w)}}s.a.toString
return!0},
ad7(d){var x=this,w=x.as
w.toString
x.as=w-d.length
if(!x.aOG(d))return!1
if(x.as===0)x.P8()
return!0},
P8(){var x,w,v,u=this.f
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
aOG(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ay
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
w=u}}for(k=d.$flags|0;w<x;){s=l.ch=l.aOF()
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
t=l.Y2(v,s,t)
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
v=l.Y2(t,v,n)
o.$flags&2&&C.I(o)
o[q]=v}else{o===$&&C.a()
p.toString
v=l.Y2(t,p,n)
o.$flags&2&&C.I(o)
o[q]=v}}v=l.ch
v.toString
l.CW=v}}return!0},
aOF(){var x,w,v,u,t=this
if(t.cy>12)return null
for(;x=t.ax,w=t.cy,x<w;){x=t.aKY()
x.toString
w=t.at
v=t.ax
t.at=(w|D.i.eD(x,v))>>>0
t.ax=v+8}v=t.at
u=B.b7S[w]
t.at=D.i.fU(v,w)
t.ax=x-w
x=t.db
if(x<4097){++x
t.db=x
x=x>t.cx&&w<12}else x=!1
if(x){t.cx=t.cx<<1>>>0
t.cy=w+1}return v&u},
Y2(d,e,f){var x,w,v=0
while(!0){if(e>f){x=v+1
w=v<=4095
v=x}else w=!1
if(!w)break
if(e>4095)return 4098
e=d[e]}return e},
aKY(){var x,w,v=this,u=v.w,t=u[0],s=u.$flags|0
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
A.PM.prototype={
J(){return"IcoType."+this.b}}
A.b5e.prototype={
gc0(){return 0},
gbw(){return 0}}
A.amZ.prototype={}
A.b5d.prototype={
gbw(d){return D.i.b8(A.Gr.prototype.gbw.call(this,0),2)},
gJO(){return!(this.d===40&&this.f===32)&&A.Gr.prototype.gJO.call(this)}}
A.amY.prototype={
kh(d){var x=A.dd(d,!1,null,0)
this.a=x
return this.b=A.cIX(x)},
lu(d,e,f){var x,w,v,u=this
if(u.kh(e)==null)return null
x=u.b.e.length
if(x===1)return u.jz(0)
for(w=null,v=0;v<u.b.e.length;++v){f=u.jz(v)
if(f==null)continue
if(w==null){f.w=B.bQ
w=f}else w.mG(f)}return w},
jz(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7=this.a
if(a7!=null){x=this.b
x=x==null||a8>=x.d}else x=!0
if(x)return a6
w=this.b.e[a8]
x=a7.a
a7=a7.b+w.e
v=w.d
u=J.aRp(x,a7,a7+v)
t=new A.a2h(A.cza())
y.D.a(u)
if(t.ER(u))return t.h1(0,u)
s=A.re(!1,14)
s.kf(19778)
s.ix(v)
s.ix(0)
s.ix(0)
a7=A.dd(u,!1,a6,0)
x=A.cG9(A.dd(J.dW(D.T.gal(s.c),0,s.a),!1,a6,0))
v=a7.d
r=a7.ae()
q=a7.ae()
p=$.ik()
p.$flags&2&&C.I(p)
p[0]=q
q=$.m0()
o=q[0]
p[0]=a7.ae()
q=q[0]
n=a7.au()
m=a7.au()
l=B.Tm[a7.ae()]
a7.ae()
p[0]=a7.ae()
p[0]=a7.ae()
p=a7.ae()
a7.ae()
k=new A.b5d(x,o,q,r,n,m,l,p,v)
k.a8I(a7,x)
if(r!==40&&n!==1)return a6
j=p===0&&m<=8?40+4*D.i.ei(1,m):40+4*p
x.b=j
s.a-=4
s.ix(j)
i=A.dd(u,!1,a6,0)
h=new A.aXT(!0)
h.a=i
h.b=k
g=h.jz(0)
if(m>=32)return g
f=32-D.i.ah(o,32)
e=D.i.b8(f===32?o:o+f,8)
for(a7=q<0,x=q===0,q=1/q<0,d=0;d<D.i.b8(A.Gr.prototype.gbw.call(k,0),2);++d){if(!(x?q:a7))a0=d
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
A.ahl.prototype={}
A.If.prototype={}
A.Ig.prototype={}
A.a_q.prototype={}
A.b6H.prototype={}
A.Du.prototype={}
A.b6J.prototype={
auw(d){var x,w,v,u,t,s=this,r=A.dd(d,!0,null,0)
s.a=r
x=r.Mn(2,0)
if(J.K(x.a,x.d)!==255||J.K(x.a,x.d+1)!==216)return!1
if(s.uF()!==216)return!1
w=s.uF()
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
break}w=s.uF()}return v&&u},
boI(d){var x,w,v,u,t,s,r,q=this
q.a=A.dd(d,!0,null,0)
if(q.uF()!==216)return null
x=new A.b6N()
w=q.uF()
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
q.ahj(w,d)
v=!0
break
case 218:q.ajf()
u=!0
break
default:q.ajf()
break}w=q.uF()}t=q.d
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
p.b3V()
if(p.x.length!==1)throw C.t(A.cn("Only single frame JPEGs supported"))
for(x=p.Q,w=0;v=p.d,u=v.z,w<u.length;++w){t=v.y.h(0,u[w])
v=t.a
u=p.d
s=u.f
r=t.b
q=u.r
u=p.aL3(u,t)
v=v===1&&s===2?1:0
x.push(new A.ahl(u,v,r===1&&q===2?1:0))}},
b3V(){var x,w,v,u,t,s=this
if(s.uF()!==216)throw C.t(A.cn("Start Of Image marker not found."))
x=s.uF()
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
switch(x){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:s.b3W(x,u)
break
case 219:s.b4_(u)
break
case 192:case 193:case 194:s.ahj(x,u)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw C.t(A.cn("Unhandled frame type "+D.i.iO(x,16)))
case 196:s.b3Z(u)
break
case 221:s.e=u.au()
break
case 218:s.b4c(u)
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
break}x=s.uF()}},
ajf(){var x,w=this.a
w===$&&C.a()
x=w.au()
if(x<2)throw C.t(A.cn("Invalid Block"))
w=this.a
w.d=w.d+(x-2)},
uF(){var x,w=this,v=w.a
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
b40(d){if(d.ae()!==1165519206)return
if(d.au()!==0)return
this.r.n_(0,d)},
b3W(d,e){var x,w,v,u,t=this,s=e
if(d===224){x=s
w=!1
if(J.K(x.a,x.d)===74){x=s
if(J.K(x.a,x.d+1)===70){x=s
if(J.K(x.a,x.d+2)===73){x=s
if(J.K(x.a,x.d+3)===70){x=s
x=J.K(x.a,x.d+4)===0}else x=w}else x=w}else x=w}else x=w
if(x){x=new A.b6O()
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
s.Mn(14+3*w*v,14)}}else if(d===225)t.b40(s)
else if(d===238){x=s
w=!1
if(J.K(x.a,x.d)===65){x=s
if(J.K(x.a,x.d+1)===100){x=s
if(J.K(x.a,x.d+2)===111){x=s
if(J.K(x.a,x.d+3)===98){x=s
if(J.K(x.a,x.d+4)===101){x=s
x=J.K(x.a,x.d+5)===0}else x=w}else x=w}else x=w}else x=w}else x=w
if(x){t.c=new A.b6H()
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
x.d=J.K(w.a,w.d+11)}}else if(d===254)try{s.boP()}catch(u){C.bD(u)}},
b4_(d){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=this.w;v=d.d,u=v<x,u;){u=d.a
d.d=v+1
t=J.K(u,v)
s=D.i.Y(t,4)
t&=15
if(t>=4)throw C.t(A.cn("Invalid number of quantization tables"))
v=w[t]
if(v==null){v=new Int16Array(64)
w[t]=v}for(u=s!==0,r=0;r<64;++r){q=u?d.au():J.K(d.a,d.d++)
p=B.th[r]
v.$flags&2&&C.I(v)
v[p]=q}}if(u)throw C.t(A.cn("Bad length for DQT block"))},
ahj(d,e){var x,w,v,u,t,s,r,q=this
if(q.d!=null)throw C.t(A.cn("Duplicate JPG frame data found."))
x=q.d=new A.anC(C.O(y.p,y.c),C.b([],y.t))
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
q.d.y.m(0,u,new A.Du(s&15,t&15,x,r))}q.d.jV()
q.x.push(q.d)},
b3Z(d){var x,w,v,u,t,s,r,q,p,o,n,m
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
m[s]=this.aLa(r,n)}},
b4c(d){var x,w,v,u,t,s,r,q=this,p=d.cu()
if(p<1||p>4)throw C.t(A.cn("Invalid SOS block"))
x=C.A1(p,new A.b6L(q,d),!0,y.c)
w=d.cu()
v=d.cu()
u=d.cu()
t=D.i.Y(u,4)
s=q.a
s===$&&C.a()
r=q.d
t=new A.anD(s,r,x,q.e,w,v,t&15,u&15)
s=r.w
s===$&&C.a()
t.f=s
t.r=r.b
t.nl(0)},
aLa(d,e){var x,w,v,u,t,s,r,q,p,o,n=C.b([],y.H),m=16
while(!0){if(!(m>0&&d[m-1]===0))break;--m}x=y.v
n.push(new A.Us(C.b([],x)))
w=n[0]
for(v=0,u=0;u<m;){for(t=0;t<d[u];++t){w=n.pop()
s=w.a
r=s.length
q=w.b
if(r<=q)D.f.sA(s,q+1)
s[w.b]=new A.a_q(e[v])
for(;s=w.b,s>0;)w=n.pop()
w.b=s+1
n.push(w)
for(;n.length<=u;w=p){s=C.b([],x)
p=new A.Us(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.Ig(s)}++v}++u
if(u<m){s=C.b([],x)
p=new A.Us(s)
n.push(p)
r=w.a
q=r.length
o=w.b
if(q<=o)D.f.sA(r,o+1)
r[w.b]=new A.Ig(s)
w=p}}return n[0].a},
aL3(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a1.e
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
A.dnR(k,j[p][l],u,v)
i=l<<3>>>0
for(h=0,g=0;g<8;++g){f=t[o+g]
for(n=0;n<8;++n,h=e){f.toString
e=h+1
k=u[h]
f.$flags&2&&C.I(f)
f[i+n]=k}}}}return t}}
A.Us.prototype={}
A.anC.prototype={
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
A.b6N.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b6O.prototype={}
A.anD.prototype={
nl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.y,f=g.length,e=h.r
e.toString
if(e)if(h.Q===0)x=h.at===0?h.gaOm():h.gaOo()
else x=h.at===0?h.gaOd():h.gaOf()
else x=h.gaOj()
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
for(l=0;l<m;++l)for(k=0;k<n;++k)h.aOt(r,x,t,l,k)}++t;++q}}h.ch=0
j=J.K(w.a,w.d)
i=J.K(w.a,w.d+1)
if(j===255)if(i>=208&&i<=215)w.d+=2
else break}},
zz(){var x,w=this,v=w.ch
if(v>0){--v
w.ch=v
return D.i.n8(w.ay,v)&1}v=w.a
if(v.d>=v.c)return null
x=v.cu()
w.ay=x
if(x===255)if(v.cu()!==0)return null
w.ch=7
return D.i.Y(w.ay,7)&1},
Hn(d){var x,w=new A.Ig(d)
for(;x=this.zz(),x!=null;){if(w instanceof A.Ig)w=w.a[x]
if(w instanceof A.a_q)return w.a}return null},
ZP(d){var x,w
for(x=0;d>0;){w=this.zz()
if(w==null)return null
x=(x<<1|w)>>>0;--d}return x},
HV(d){var x
if(d==null)return 0
if(d===1)return this.zz()===1?1:-1
x=this.ZP(d)
if(x==null)return 0
if(x>=D.i.eD(1,d-1))return x
return x+D.i.ei(-1,d)+1},
aOk(d,e){var x,w,v,u,t,s,r=this,q=d.w
q===$&&C.a()
x=r.Hn(q)
w=x===0?0:r.HV(x)
q=d.y
q===$&&C.a()
q+=w
d.y=q
e.$flags&2&&C.I(e)
e[0]=q
for(v=1;v<64;){q=d.x
q===$&&C.a()
u=r.Hn(q)
if(u==null)break
t=u&15
s=u>>>4
if(t===0){if(s<15)break
v+=16
continue}v+=s
t=r.HV(t)
e[B.th[v]]=t;++v}},
aOn(d,e){var x,w,v=d.w
v===$&&C.a()
x=this.Hn(v)
w=x===0?0:D.i.ei(this.HV(x),this.ax)
v=d.y
v===$&&C.a()
v+=w
d.y=v
e.$flags&2&&C.I(e)
e[0]=v},
aOp(d,e){var x=e[0],w=this.zz()
w.toString
w=D.i.ei(w,this.ax)
e.$flags&2&&C.I(e)
e[0]=(x|w)>>>0},
aOe(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.CW
if(o>0){p.CW=o-1
return}x=p.Q
w=p.as
for(o=p.ax,v=e.$flags|0;x<=w;){u=d.x
u===$&&C.a()
u=p.Hn(u)
u.toString
t=u&15
s=u>>>4
if(t===0){if(s<15){o=p.ZP(s)
o.toString
p.CW=o+D.i.ei(1,s)-1
break}x+=16
continue}x+=s
r=B.th[x]
u=p.HV(t)
q=D.i.ei(1,o)
v&2&&C.I(e)
e[r]=u*q;++x}},
aOg(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Q,n=p.as
$label0$1:for(x=p.ax,w=e.$flags|0,v=0;o<=n;){u=B.th[o]
t=p.cx
switch(t){case 0:t=d.x
t===$&&C.a()
s=p.Hn(t)
if(s==null)throw C.t(A.cn("Invalid progressive encoding"))
r=s&15
v=s>>>4
if(r===0)if(v<15){t=p.ZP(v)
t.toString
p.CW=t+D.i.ei(1,v)
p.cx=4}else{p.cx=1
v=16}else{if(r!==1)throw C.t(A.cn("invalid ACn encoding"))
p.cy=p.HV(r)
p.cx=v!==0?2:3}continue $label0$1
case 1:case 2:q=e[u]
if(q!==0){t=p.zz()
t.toString
t=D.i.ei(t,x)
w&2&&C.I(e)
e[u]=q+t}else{--v
if(v===0)p.cx=t===2?3:0}break
case 3:t=e[u]
if(t!==0){q=p.zz()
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
if(t!==0){q=p.zz()
q.toString
q=D.i.ei(q,x)
w&2&&C.I(e)
e[u]=t+q}break}++o}if(p.cx===4)if(--p.CW===0)p.cx=0},
aOt(d,e,f,g,h){var x,w,v=this.f
v===$&&C.a()
x=D.i.fS(f,v)*d.b+g
w=D.i.ah(f,v)*d.a+h
v=d.r
v===$&&C.a()
if(x>=v.length)return
v=v[x]
if(w>=v.length)return
e.$2(d,v[w])}}
A.Qo.prototype={
kh(d){A.dd(d,!0,null,0)
return A.b6K().boI(d)},
lu(d,e,f){var x=A.b6K()
x.n_(0,e)
if(x.x.length!==1)throw C.t(A.cn("only single frame JPEGs supported"))
return A.dll(x)},
h1(d,e){return this.lu(0,e,null)}}
A.Rp.prototype={
J(){return"PngDisposeMode."+this.b}}
A.a2g.prototype={
J(){return"PngBlendMode."+this.b}}
A.a2i.prototype={}
A.ant.prototype={}
A.DZ.prototype={
J(){return"PngFilterType."+this.b}}
A.bgr.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b6n.prototype={}
A.a2h.prototype={
ER(d){var x,w=A.dd(d,!0,null,0).iL(8)
for(x=0;x<8;++x)if(J.K(w.a,w.d+x)!==B.TC[x])return!1
return!0},
kh(b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3=A.dd(b4,!0,b2,0)
b1.d=b3
x=b3.iL(8)
for(w=0;w<8;++w)if(J.K(x.a,x.d+w)!==B.TC[w])return b2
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
r.m(0,D.eq.h1(0,new Uint8Array(l.subarray(0,C.vN(0,w,k)))),D.eq.h1(0,new Uint8Array(l.subarray(q,C.vN(q,b2,k)))))
break}b1.d.d+=4
break
case"pHYs":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
j=A.cB(m,b2,0)
j.ae()
j.ae()
J.K(j.a,j.d++)
b1.d.d+=4
break
case"IHDR":q=b1.d
m=q.iB(o)
q.d=q.d+(m.c-m.d)
i=A.cB(m,b2,0)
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
q=B.aGY[a3]
a5=B.bbW[a4]
v.push(new A.ant(C.b([],u),f,e,d,a0,a1,a2,q,a5))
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
b3.z=new A.GO(a5)}else{q=new Uint8Array(3)
q[0]=a8
q[1]=a9
q[2]=b0
b3.z=new A.ahf(q)}}else if(q===0||q===4){b1.d.au()
o-=2}else if(q===2||q===6){q=b1.d
q.au()
q.au()
q.au()
o-=24}if(o>0)b1.d.d+=o
b1.d.d+=4
break
case"iCCP":b3.Q=b1.d.KU()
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
J.cFI(b1,o,p)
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
J.cFI(b1,o,p)
o+=p.length}}b5=b2.d
l=1
if(!(b5===3))if(!(b5===0)){if(b5===4)b5=2
else b5=b5===6?4:3
l=b5}x=null
try{x=B.iL.Ai(b1)}catch(k){return b0}j=A.dd(x,!0,b0,0)
a9.c=a9.b=0
i=b0
if(b2.d===3){b5=b2.w
if(b5!=null){h=b5.length/3|0
g=b2.x
b6=g!=null
f=b6?g.length:0
e=b6?4:3
i=new A.uS(new Uint8Array(h*e),h,e)
for(b6=e===4,t=0,d=0;t<h;++t,d+=3){a0=b6&&t<f?g[t]:255
i.M6(t,b5[d],b5[d+1],b5[d+2],a0)}}}if(b2.d===0&&b2.x!=null&&i==null&&b2.c<=8){g=b2.x
a1=g.length
b5=b2.c
h=D.i.eD(1,b5)
b6=new Uint8Array(h*4)
i=new A.uS(b6,h,4)
if(b5===1)a2=255
else if(b5===2)a2=85
else{b5=b5===4?17:1
a2=b5}for(t=0;t<h;++t){a3=t*a2
i.M6(t,a3,a3,a3,255)}for(t=0;t<a1;t+=2){a4=(g[t]&255)<<8|g[t+1]&255
if(a4<h)b6[a4*4+3]=0}}b5=b2.c
if(b5===1)a5=B.eP
else if(b5===2)a5=B.fc
else{if(b5===4)b6=B.fd
else b6=b5===16?B.cR:B.aJ
a5=b6}b6=b2.d
if(b6===0&&b2.x!=null&&b5>8)l=4
a6=A.is(b0,b0,a5,0,B.bQ,b4,b0,0,b6===2&&b2.x!=null?4:l,i,B.aJ,b3,!1)
a7=b2.a
a8=b2.b
b2.a=b3
b2.b=b4
a9.e=0
if(b2.r!==0){b5=b4+7>>>3
a9.zx(j,a6,0,0,8,8,b3+7>>>3,b5)
b6=b3+3
a9.zx(j,a6,4,0,8,8,b6>>>3,b5)
b5=b4+3
a9.zx(j,a6,0,4,4,8,b6>>>2,b5>>>3)
b6=b3+1
a9.zx(j,a6,2,0,4,4,b6>>>2,b5>>>2)
b5=b4+1
a9.zx(j,a6,0,2,2,4,b6>>>1,b5>>>2)
a9.zx(j,a6,1,0,2,2,b3>>>1,b5>>>1)
a9.zx(j,a6,0,1,1,2,b3,b4>>>1)}else a9.b32(j,a6)
b2.a=a7
b2.b=a8
b5=b2.at
if(b5!=null)a6.c=new A.a_s(b2.Q,B.y1,b5)
b2=b2.ax
if(b2.a!==0)a6.bbv(b2)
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
if(t==null||u==null){t=r.a1t(r.god())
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
o=o===(n==null?0:n)&&a0.d===0&&a0.e===0&&a0.x===B.a5i}else o=!1
if(o){q=a0.f
r.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
t.mG(r)
u=r
continue}i=t.x
u=A.D8((i===$?t.x=C.b([],v):i)[q],!1,!1)
h=p.w
if(h===B.a5k){q=p.d
o=p.e
n=x.z
if(n==null){n=new Uint8Array(4)
m=new A.GO(n)
n[0]=0
n[1]=0
n[2]=0
n[3]=0
n=m}A.dkX(u,!1,n,q,q+p.b-1,o,o+p.c-1)}else if(h===B.a5l&&s>1){i=t.x
if(i===$)i=t.x=C.b([],v)
q=p.d
o=p.e
n=p.b
m=p.c
u=A.cCI(u,i[s-2],B.vT,m,n,q,o,m,n,q,o)}q=a0.f
u.y=D.k.F((q===0||a0.r===0?0:q/a0.r)*1000)
q=a0.x===B.a5j?B.vT:B.vS
u=A.cCI(u,r,q,f,f,a0.d,a0.e,f,f,f,f)
t.mG(u)}return t},
h1(d,e){return this.lu(0,e,null)},
zx(a0,a1,a2,a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.d
if(d===4)x=2
else if(d===2)x=3
else{d=d===6?4:1
x=d}w=x*e.c
v=D.i.Y(w+7,3)
u=D.i.Y(w*a6+7,3)
t=C.b([null,null],y.e)
s=C.b([0,0,0,0],y.t)
for(e=a4>1,r=a4-a2,q=a3,p=0,o=0;p<a7;++p,q+=a5,++f.e){n=B.SS[J.K(a0.a,a0.d++)]
m=a0.iB(u)
a0.d=a0.d+(m.c-m.d)
d=m.h8()
t[o]=d
o=1-o
f.akl(n,v,d,t[o])
f.c=f.b=0
l=d.length
k=new A.mP(d,0,Math.min(l,l),0,!0)
for(d=r<=1,j=a2,i=0;i<a6;++i,j+=a4){f.ahk(k,s)
l=a1.a
l=l==null?null:l.dW(j,q,null)
f.a_l(l==null?new A.fk():l,s)
if(!d||e)for(h=0;h<a4;++h)for(l=q+h,g=0;g<r;++g)f.a_l(a1.jY(j+g,l),s)}}},
b32(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.d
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
o=f.ga9(f)
o.v()
for(n=0,m=0;n<u;++n,m=j){l=B.SS[J.K(d.a,d.d++)]
k=d.iB(t)
d.d=d.d+(k.c-k.d)
f=k.h8()
q[m]=f
j=1-m
g.akl(l,s,f,q[j])
g.c=g.b=0
f=q[m]
e=f.length
i=new A.mP(f,0,Math.min(e,e),0,!0)
for(h=0;h<v;++h){g.ahk(i,p)
g.a_l(o.gP(o),p)
o.v()}}},
akl(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=f.length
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
qK(d,e){var x,w,v,u,t,s=this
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
w=D.i.fU(s.b,x)
s.c=x
return w&t},
ahk(d,e){var x=this,w=x.a,v=w.d
switch(v){case 0:e[0]=x.qK(d,w.c)
return
case 2:e[0]=x.qK(d,w.c)
e[1]=x.qK(d,w.c)
e[2]=x.qK(d,w.c)
return
case 3:e[0]=x.qK(d,w.c)
return
case 4:e[0]=x.qK(d,w.c)
e[1]=x.qK(d,w.c)
return
case 6:e[0]=x.qK(d,w.c)
e[1]=x.qK(d,w.c)
e[2]=x.qK(d,w.c)
e[3]=x.qK(d,w.c)
return}throw C.t(A.cn("Invalid color type: "+v+"."))},
a_l(d,e){var x,w,v,u,t,s,r,q=this.a,p=q.d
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
A.E_.prototype={
J(){return"PnmFormat."+this.b}}
A.Kp.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.bgs.prototype={
ER(d){var x
this.b=A.dd(d,!1,null,0)
x=this.NI()
if(x==="P1"||x==="P2"||x==="P5"||x==="P3"||x==="P6")return!0
return!1},
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
kh(d){var x,w,v=this
v.b=A.dd(d,!1,null,0)
x=v.NI()
if(x==="P1"){w=v.a=new A.Kp(B.nG)
w.e=B.a5m}else if(x==="P2"){w=v.a=new A.Kp(B.nG)
w.e=B.a5n}else if(x==="P5"){w=v.a=new A.Kp(B.nG)
w.e=B.AV}else if(x==="P3"){w=v.a=new A.Kp(B.nG)
w.e=B.a5o}else if(x==="P6"){w=v.a=new A.Kp(B.nG)
w.e=B.AW}else return v.b=null
w.a=v.HN()
w=v.a
w.toString
w.b=v.HN()
w=v.a
if(w.a===0||w.b===0)return v.a=v.b=null
return w},
jz(d){var x,w,v,u,t,s=this,r=null,q=s.a
if(q==null)return r
x=q.e
if(x===B.a5m){x=q.a
w=A.is(r,r,B.eP,0,B.bQ,q.b,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.ga9(q);q.v();){v=q.gP(q)
if(s.NI()==="1")v.k0(1,1,1)
else v.k0(0,0,0)}return w}else if(x===B.a5n||x===B.AV){u=s.HN()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.apM(u),0,B.bQ,q,r,0,1,r,B.aJ,x,!1)
for(q=w.a,q=q.ga9(q);q.v();){v=q.gP(q)
t=s.OJ(s.a.e,u)
v.k0(t,t,t)}return w}else if(x===B.a5o||x===B.AW){u=s.HN()
if(u===0)return r
q=s.a
x=q.a
q=q.b
w=A.is(r,r,s.apM(u),0,B.bQ,q,r,0,3,r,B.aJ,x,!1)
for(q=w.a,q=q.ga9(q);q.v();)q.gP(q).k0(s.OJ(s.a.e,u),s.OJ(s.a.e,u),s.OJ(s.a.e,u))
return w}return r},
apM(d){if(d>255)return B.cR
if(d>15)return B.aJ
if(d>3)return B.fd
if(d>1)return B.fc
return B.eP},
OJ(d,e){if(d===B.AV||d===B.AW)return this.b.cu()
return this.HN()},
HN(){var x,w,v=this.NI()
if(J.bU(v)===0)return 0
try{x=C.fq(v,null,null)
return x}catch(w){return 0}},
NI(){var x,w,v,u,t=this.b
if(t==null)return""
x=this.c
if(x.length!==0)return D.f.fJ(x,0)
w=D.p.dE(t.boO())
if(w.length===0)return""
for(;D.p.cb(w,"#");)w=D.p.dE(this.b.ata(70))
t=y.U
v=C.Z(new C.aI(C.b(w.split(" "),y.T),new A.bgt(),t),t.i("C.E"))
for(t=v.length,u=0;u<t;++u)if(D.p.cb(v[u],"#")){D.f.sA(v,u)
break}D.f.H(x,v)
if(x.length===0)return""
return D.f.fJ(x,0)}}
A.asB.prototype={}
A.asC.prototype={}
A.xG.prototype={}
A.asE.prototype={}
A.asF.prototype={}
A.asI.prototype={}
A.asJ.prototype={}
A.a2x.prototype={}
A.asH.prototype={}
A.bhc.prototype={
aJb(d){var x,w,v,u,t=this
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
A.Ry.prototype={
at9(d,e,f,g,h,i,j){if(d.c-d.d<2)return
if(h==null)h=d.au()
switch(h){case 0:g.toString
this.b4b(d,e,f,g)
break
case 1:if(i==null)i=this.b48(d,f)
g.toString
this.b4a(d,e,f,g,i,j)
break
default:throw C.t(A.cn("Unsupported compression: "+h))}},
boN(d,e,f,g){return this.at9(d,e,f,g,null,null,0)},
b48(d,e){var x,w=new Uint16Array(e)
for(x=0;x<e;++x)w[x]=d.au()
return w},
b4b(d,e,f,g){var x,w=e*f
if(g===16)w*=2
if(w>d.c-d.d){x=new Uint8Array(w)
this.c=x
D.T.is(x,0,w,255)
return}this.c=d.iL(w).h8()},
b4a(d,e,f,g,h,i){var x,w,v,u,t,s,r=e*f
if(g===16)r*=2
x=new Uint8Array(r)
this.c=x
w=i*f
if(w>=h.length){D.T.is(x,0,r,255)
return}for(v=0,u=0;u<f;++u,w=t){t=w+1
s=d.iB(h[w])
d.d=d.d+(s.c-s.d)
x=this.c
x.toString
this.aOy(s,x,v)
v+=e}},
aOy(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=d.c,w=e.$flags|0,v=e.length;u=d.d,u<x;){t=d.a
d.d=u+1
u=J.K(t,u)
t=$.pi()
t.$flags&2&&C.I(t)
t[0]=u
s=$.qA()[0]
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
A.v0.prototype={
J(){return"PsdColorMode."+this.b}}
A.bhe.prototype={
aJc(d){var x,w,v=this
v.as=A.dd(d,!0,null,0)
v.b3q()
if(v.c!==943870035)return
x=v.as.ae()
v.as.iL(x)
x=v.as.ae()
v.at=v.as.iL(x)
x=v.as.ae()
v.ax=v.as.iL(x)
w=v.as
v.ay=w.iL(w.c-w.d)},
nl(d){var x,w=this
if(w.c===943870035){x=w.as
x===$&&C.a()
x=x==null}else x=!0
if(x)return!1
w.b46()
w.b47()
w.b49()
w.ay=w.ax=w.at=w.as=null
return!0},
aoh(){if(!this.nl(0))return null
return this.bpr()},
bpr(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.y
if(d!=null)return d
d=f.a
d=A.is(e,e,B.aJ,0,B.bQ,f.b,e,0,4,e,B.aJ,d,!1)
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
f.aKM(D.k.F(g.gaC(g)),D.k.F(g.gaM()),D.k.F(g.gaN(g)),D.k.F(g.gaL(g)),l,k,j,i,u,v,g)}++o;++p}++r;++s}}++x}d=f.y
d.toString
return d},
aKM(d,e,f,g,h,i,j,k,l,m,n){var x,w,v,u,t,s=k/255*m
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
case 1768188278:u=A.bhf(d,h)
v=A.bhf(e,i)
w=A.bhf(f,j)
x=k
break
case 1818391150:u=A.bhh(d,h)
v=A.bhh(e,i)
w=A.bhh(f,j)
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
case 1935897198:u=A.cA7(d,h)
v=A.cA7(e,i)
w=A.cA7(f,j)
x=k
break
case 1684633120:u=A.bhg(d,h)
v=A.bhg(e,i)
w=A.bhg(f,j)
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
case 1870030194:u=A.cA5(d,h,g,k)
v=A.cA5(e,i,g,k)
w=A.cA5(f,j,g,k)
x=k
break
case 1934387572:u=A.cA8(d,h)
v=A.cA8(e,i)
w=A.cA8(f,j)
x=k
break
case 1749838196:u=A.cA3(d,h)
v=A.cA3(e,i)
w=A.cA3(f,j)
x=k
break
case 1984719220:u=A.cA9(d,h)
v=A.cA9(e,i)
w=A.cA9(f,j)
x=k
break
case 1816947060:u=A.cA4(d,h)
v=A.cA4(e,i)
w=A.cA4(f,j)
x=k
break
case 1884055924:u=A.cA6(d,h)
v=A.cA6(e,i)
w=A.cA6(f,j)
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
case 1936553316:u=A.cA2(d,h)
v=A.cA2(e,i)
w=A.cA2(f,j)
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
b3q(){var x,w,v=this,u=v.as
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
v.r=B.bkv[v.as.au()]},
b46(){var x,w,v,u,t,s=this,r=s.at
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
if(w===943868237)r.m(0,v,new A.asD())}},
b47(){var x,w,v,u,t,s,r,q,p,o=this,n=o.ax
n.d=n.b
x=n.ae()
if((x&1)!==0)++x
w=o.ax.iL(x)
n=y.l
o.w=C.b([],n)
if(x>0){v=w.au()
u=$.ph()
u.$flags&2&&C.I(u)
u[0]=v
t=$.qz()[0]
if(t<0)t=-t
for(v=y.N,u=y.O,s=y.u,r=0;r<t;++r){q=new A.asG(C.O(v,u),C.b([],n),C.b([],s))
q.aJd(w)
o.w.push(q)}}for(r=0;n=o.w,r<n.length;++r)n[r].boH(w,o)
x=o.ax.ae()
p=o.ax.iL(x)
if(x>0){p.au()
p.au()
p.au()
p.au()
p.au()
p.au()
p.cu()}},
b49(){var x,w,v,u,t,s,r=this,q=r.ay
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
s=new A.Ry(s)
s.at9(w,r.a,r.b,r.f,x,u,t)
q.push(s);++t}r.y=A.cLs(r.r,r.f,r.a,r.b,r.x)},
gc0(d){return this.a},
gbw(d){return this.b}}
A.asD.prototype={}
A.asG.prototype={
aJd(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=a1.ae(),a0=$.ik()
a0.$flags&2&&C.I(a0)
a0[0]=d
d=$.m0()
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
a0=$.ph()
a0.$flags&2&&C.I(a0)
a0[0]=d
v=$.qz()[0]
a1.ae()
e.as.push(new A.Ry(v))}u=a1.ae()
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
if(t>0)new A.bhc().aJb(s.iL(t))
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
a0.m(0,n,A.d7A(n,m))
if(n==="lrFX"){k=A.cB(o.a(a0.h(0,"lrFX")).b,null,0)
k.au()
j=k.au()
for(i=0;i<j;++i){k.iM(4)
h=k.iM(4)
g=k.ae()
if(h==="dsdw"){f=new A.asC()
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
k.au()}else if(h==="isdw"){f=new A.asF()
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
k.au()}else if(h==="oglw"){f=new A.asI()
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
k.au()}}else if(h==="iglw"){f=new A.asE()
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
k.au()}}else if(h==="bevl"){f=new A.asB()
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
k.au()}}else if(h==="sofi"){f=new A.asJ()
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
boH(d,e){var x,w,v,u,t,s=this,r=0
while(!0){x=s.as
x===$&&C.a()
if(!(r<x.length))break
x=x[r]
w=s.e
w===$&&C.a()
v=s.f
v===$&&C.a()
x.boN(d,w,v,e.f);++r}w=e.r
v=e.f
u=s.e
u===$&&C.a()
t=s.f
t===$&&C.a()
s.cx=A.cLs(w,v,u,t,x)}}
A.Rz.prototype={}
A.bhd.prototype={
lu(d,e,f){var x,w,v,u=null,t=A.cA1(e)
this.a=t
x=1
if(x===1){t=t.aoh()
return t}for(w=u,v=0;v<x;++v){t=this.a
f=t==null?u:t.aoh()
if(f==null)continue
if(w==null){f.w=B.al7
w=f}else w.mG(f)}return w},
kh(d){return this.a=A.cA1(d)}}
A.a2z.prototype={}
A.v1.prototype={
aT(d,e){return new A.v1(this.a*e,this.b*e,this.c*e)},
aj(d,e){return new A.v1(this.a+e.a,this.b+e.b,this.c+e.c)},
aG(d,e){return new A.v1(this.a-e.a,this.b-e.b,this.c-e.c)}}
A.lL.prototype={
aT(d,e){var x=this
return new A.lL(x.a*e,x.b*e,x.c*e,x.d*e)},
aj(d,e){var x=this
return new A.lL(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)},
aG(d,e){var x=this
return new A.lL(x.a-e.a,x.b-e.b,x.c-e.c,x.d-e.d)}}
A.a2y.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.RA.prototype={
gbw(d){return this.f},
gc0(d){return this.r}}
A.asK.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.tg.prototype={
sIY(d){var x=this.a,w=this.b
x.$flags&2&&C.I(x)
x[w+1]=d},
Lv(){var x=this.e,w=this.d
if(x)return new A.v1(B.fM[w>>>9],B.fM[w>>>4&31],B.eT[w&15])
else return new A.v1(B.eT[w>>>7&15],B.eT[w>>>3&15],B.td[w&7])},
Lx(){var x=this.e,w=this.d
if(x)return new A.lL(B.fM[w>>>9],B.fM[w>>>4&31],B.eT[w&15],255)
else return new A.lL(B.eT[w>>>7&15],B.eT[w>>>3&15],B.td[w&7],B.td[w>>>11&7])},
Lw(){var x=this.r,w=this.f
if(x)return new A.v1(B.fM[w>>>10],B.fM[w>>>5&31],B.fM[w&31])
else return new A.v1(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15])},
Ly(){var x=this.r,w=this.f
if(x)return new A.lL(B.fM[w>>>10],B.fM[w>>>5&31],B.fM[w&31],255)
else return new A.lL(B.eT[w>>>8&15],B.eT[w>>>4&15],B.eT[w&15],B.td[w>>>12&7])},
H6(){var x=this,w=x.c?1:0,v=x.d,u=x.e?1:0,t=x.f,s=x.r?1:0
return(w|(v&16383)<<1|u<<15|(t&32767)<<16|s<<31)>>>0},
tc(d){var x=this,w=x.a[x.b+1]
x.c=(w&1)===1
x.sIY(x.H6())
x.d=w>>>1&16383
x.sIY(x.H6())
x.e=(w>>>15&1)===1
x.sIY(x.H6())
x.f=w>>>16&32767
x.sIY(x.H6())
x.r=(w>>>31&1)===1
x.sIY(x.H6())}}
A.bhj.prototype={
kh(d){var x,w=this,v=d.length,u=v-(v>>>1&1431655765)>>>0
u=(u&858993459)+(u>>>2&858993459)
if((u+(u>>>4)>>>0&252645135)*16843009>>>0>>>24===1){x=w.aOi(d)
if(x!=null){w.a=d
return w.b=x}}x=w.aOx(d)
if(x!=null){w.a=d
return w.b=x}x=w.aOv(d)
if(x!=null){w.a=d
return w.b=x}return null},
aOx(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ae()!==52)return null
if(v.ae()!==55727696)return null
x=C.b([0,0,0,0],y.t)
w=new A.RA(x)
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
aOv(d){var x,w,v=A.dd(d,!1,null,0)
if(v.ae()!==52)return null
x=new A.a2y()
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
aOi(d){var x,w,v,u,t,s,r=null,q=d.length,p=A.dd(d,!1,r,0)
if(p.ae()!==0)return r
x=new A.asK()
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
if(u instanceof A.asK){u=u.a
x=v.b
x=x.gbw(x)
w=v.a
w.toString
return v.Xd(u,x,w)}else if(u instanceof A.a2y){u=v.a
u.toString
return v.aOu(u)}else if(u instanceof A.RA){u=v.a
u.toString
return v.aOw(u)}return null},
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
aOu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.length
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
switch(x.d&255){case 16:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
q=J.K(w.a,w.d++)
p=J.K(w.a,w.d++)
r.saC(0,p&240)
r.saM((p&15)<<4)
r.saN(0,q&240)
r.saL(0,(q&15)<<4)}return s
case 17:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.au()
n=(o&1)!==0?255:0
r.saC(0,o>>>8&248)
r.saM(o>>>3&248)
r.saN(0,(o&62)<<2)
r.saL(0,n)}return s
case 18:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
r.saC(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))
r.saL(0,J.K(w.a,w.d++))}return s
case 19:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.au()
r.saC(0,o>>>8&248)
r.saM(o>>>3&252)
r.saN(0,(o&31)<<3)}return s
case 20:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
o=w.au()
r.saC(0,(o&31)<<3)
r.saM(o>>>2&248)
r.saN(0,o>>>7&248)}return s
case 21:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,3,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
r.saC(0,J.K(w.a,w.d++))
r.saM(J.K(w.a,w.d++))
r.saN(0,J.K(w.a,w.d++))}return s
case 22:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,1,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();)x.gP(x).saC(0,J.K(w.a,w.d++))
return s
case 23:s=A.is(k,k,B.aJ,0,B.bQ,t,k,0,4,k,B.aJ,u,!1)
for(x=s.a,x=x.ga9(x);x.v();){r=x.gP(x)
n=J.K(w.a,w.d++)
m=J.K(w.a,w.d++)
r.saC(0,m)
r.saM(m)
r.saN(0,m)
r.saL(0,n)}return s
case 24:return k
case 25:return x.y===0?l.abw(u,t,w.h8()):l.Xd(u,t,w.h8())}return k},
aOw(d){var x,w,v,u=this
if(!(u.b instanceof A.RA))return null
x=A.dd(d,!1,null,0)
w=x.d+=52
v=y.aM.a(u.b)
x.d=w+v.Q
if(v.c[0]===0)switch(v.b){case 2:return u.abw(v.r,v.f,x.h8())
case 3:return u.Xd(v.r,v.f,x.h8())}return null},
abw(c5,c6,c7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.is(b5,b5,B.aJ,0,B.bQ,c6,b5,0,3,b5,B.aJ,c5,!1),b7=c5/4|0,b8=b7-1,b9=J.pj(D.T.gal(c7),0,null),c0=new A.tg(b9),c1=new A.tg(J.pj(D.T.gal(c7),0,null)),c2=new A.tg(J.pj(D.T.gal(c7),0,null)),c3=new A.tg(J.pj(D.T.gal(c7),0,null)),c4=new A.tg(J.pj(D.T.gal(c7),0,null))
for(x=0,w=0;x<b7;++x,w+=4)for(v=0,u=0;v<b7;++v,u+=4){c0.b=A.Au(v,x)<<1>>>0
c0.tc(0)
t=b9[c0.b]
s=c0.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&b8)>>>0
o=(p+1&b8)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&b8)>>>0
k=(l+1&b8)>>>0
c1.b=A.Au(l,p)<<1>>>0
c1.tc(0)
c2.b=A.Au(k,p)<<1>>>0
c2.tc(0)
c3.b=A.Au(l,o)<<1>>>0
c3.tc(0)
c4.b=A.Au(k,o)<<1>>>0
c4.tc(0)
j=c1.Lv()
i=B.dJ[r][0]
h=c2.Lv()
g=B.dJ[r][1]
f=c3.Lv()
e=B.dJ[r][2]
d=c4.Lv()
a0=B.dJ[r][3]
a1=c1.Lw()
a2=B.dJ[r][0]
a3=c2.Lw()
a4=B.dJ[r][1]
a5=c3.Lw()
a6=B.dJ[r][2]
a7=c4.Lw()
a8=B.dJ[r][3]
a9=B.RN[s+t&3]
b0=a9[0]
b1=a9[1]
b2=D.i.Y((j.a*i+h.a*g+f.a*e+d.a*a0)*b0+(a1.a*a2+a3.a*a4+a5.a*a6+a7.a*a8)*b1,7)
b3=D.i.Y((j.b*i+h.b*g+f.b*e+d.b*a0)*b0+(a1.b*a2+a3.b*a4+a5.b*a6+a7.b*a8)*b1,7)
b4=D.i.Y((j.c*i+h.c*g+f.c*e+d.c*a0)*b0+(a1.c*a2+a3.c*a4+a5.c*a6+a7.c*a8)*b1,7)
b1=b6.a
if(b1!=null)b1.eX(m+u,n,b2,b3,b4)
t=t>>>2;++r}}}return b6},
Xd(b4,b5,b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=A.is(a4,a4,B.aJ,0,B.bQ,b5,a4,0,4,a4,B.aJ,b4,!1),a6=b4/4|0,a7=a6-1,a8=J.pj(D.T.gal(b6),0,null),a9=new A.tg(a8),b0=new A.tg(J.pj(D.T.gal(b6),0,null)),b1=new A.tg(J.pj(D.T.gal(b6),0,null)),b2=new A.tg(J.pj(D.T.gal(b6),0,null)),b3=new A.tg(J.pj(D.T.gal(b6),0,null))
for(x=0,w=0;x<a6;++x,w+=4)for(v=0,u=0;v<a6;++v,u+=4){a9.b=A.Au(v,x)<<1>>>0
a9.tc(0)
t=a8[a9.b]
s=a9.c?4:0
for(r=0,q=0;q<4;++q){p=(x+(q<2?-1:0)&a7)>>>0
o=(p+1&a7)>>>0
for(n=q+w,m=0;m<4;++m){l=(v+(m<2?-1:0)&a7)>>>0
k=(l+1&a7)>>>0
b0.b=A.Au(l,p)<<1>>>0
b0.tc(0)
b1.b=A.Au(k,p)<<1>>>0
b1.tc(0)
b2.b=A.Au(l,o)<<1>>>0
b2.tc(0)
b3.b=A.Au(k,o)<<1>>>0
b3.tc(0)
j=b0.Lx()
i=B.dJ[r][0]
h=b1.Lx()
g=B.dJ[r][1]
g=new A.lL(j.a*i,j.b*i,j.c*i,j.d*i).aj(0,new A.lL(h.a*g,h.b*g,h.c*g,h.d*g))
h=b2.Lx()
i=B.dJ[r][2]
i=g.aj(0,new A.lL(h.a*i,h.b*i,h.c*i,h.d*i))
h=b3.Lx()
g=B.dJ[r][3]
f=i.aj(0,new A.lL(h.a*g,h.b*g,h.c*g,h.d*g))
g=b0.Ly()
h=B.dJ[r][0]
i=b1.Ly()
j=B.dJ[r][1]
j=new A.lL(g.a*h,g.b*h,g.c*h,g.d*h).aj(0,new A.lL(i.a*j,i.b*j,i.c*j,i.d*j))
i=b2.Ly()
h=B.dJ[r][2]
h=j.aj(0,new A.lL(i.a*h,i.b*h,i.c*h,i.d*h))
i=b3.Ly()
j=B.dJ[r][3]
e=h.aj(0,new A.lL(i.a*j,i.b*j,i.c*j,i.d*j))
d=B.RN[s+t&3]
j=d[0]
i=d[1]
a0=D.i.Y(f.a*j+e.a*i,7)
a1=D.i.Y(f.b*j+e.b*i,7)
a2=D.i.Y(f.c*j+e.c*i,7)
a3=D.i.Y(f.d*d[2]+e.d*d[3],7)
i=a5.a
if(i!=null)i.k_(m+u,n,a0,a1,a2,a3)
t=t>>>2;++r}}}return a5}}
A.awE.prototype={
n_(d,e){var x,w=this
if(e.c-e.d<18)return
w.a=e.cu()
w.b=e.cu()
x=e.cu()
w.c=x<12?B.bd4[x]:B.uQ
e.au()
w.e=e.au()
w.f=e.cu()
e.au()
e.au()
w.x=e.au()
w.y=e.au()
w.z=e.cu()
w.Q=e.cu()},
arz(){var x=this,w=x.z
if(w!==8&&w!==16&&w!==24&&w!==32)return!1
w=x.c
if(w===B.iy||w===B.iz){if(x.e>256||x.b!==1)return!1
w=x.f
if(w!==16&&w!==24&&w!==32)return!1}else if(x.b===1)return!1
return!0},
gc0(d){return this.x},
gbw(d){return this.y}}
A.oU.prototype={
J(){return"TgaImageType."+this.b}}
A.bqA.prototype={
lu(d,e,f){if(this.kh(e)==null)return null
return this.jz(0)},
kh(d){var x,w,v,u,t=this
t.a=new A.awE(B.uQ)
x=A.dd(d,!1,null,0)
t.b=x
w=x.iL(18)
t.a.n_(0,w)
x=t.a
if(!x.arz())return null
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
if(w===B.a7o)return x.abv()
else if(w===B.a7n||w===B.iz)return x.aOA()
else if(w===B.iy)return x.abv()
return null},
abq(d,e){var x,w,v,u,t,s,r,q=this,p=A.dd(d,!1,null,0),o=q.a.f
if(o===16){o=q.b
o===$&&C.a()
x=o.au()
w=x>>>7&248
v=x>>>2&248
u=(x&31)<<3
t=(x&32768)!==0?0:255
for(s=0;s<q.a.e;++s){e.rS(s,w)
e.rR(s,v)
e.rQ(s,u)
e.rP(s,t)}}else{r=o===32
for(s=0;s<q.a.e;++s){u=J.K(p.a,p.d++)
v=J.K(p.a,p.d++)
w=J.K(p.a,p.d++)
t=r?J.K(p.a,p.d++):255
e.rS(s,w)
e.rR(s,v)
e.rQ(s,u)
e.rP(s,t)}}},
aOA(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=h.z,f=g===16,e=f||g===32,d=h.x,a0=h.y,a1=e?4:3
h=h.c
x=A.is(i,i,B.aJ,0,B.bQ,a0,i,0,a1,i,B.aJ,d,h===B.iy||h===B.iz)
h=x.a
if((h==null?i:h.geK())!=null){h=j.a.as
h.toString
d=x.a
d=d==null?i:d.geK()
d.toString
j.abq(h,d)}w=x.gc0(0)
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
abv(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b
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
r=A.is(h,h,B.aJ,0,B.bQ,t,h,0,s,h,B.aJ,u,x===B.iy||x===B.iz)
x=i.a
u=x.c
if(u===B.iy||u===B.iz){x=x.as
x.toString
u=r.a
u=u==null?h:u.geK()
u.toString
i.abq(x,u)}if(w===8)for(q=r.gbw(0)-1;q>=0;--q){p=0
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
A.bqM.prototype={
iK(d){var x,w,v,u,t=this
if(d===0)return 0
if(t.c===0){t.c=8
t.b=t.a.cu()}for(x=t.a,w=0;v=t.c,d>v;){w=D.i.eD(w,v)+(t.b&B.mX[v])
d-=v
t.c=8
t.b=J.K(x.a,x.d++)}if(d>0){if(v===0){t.c=8
t.b=x.cu()}x=D.i.eD(w,d)
v=t.b
u=t.c-d
w=x+(D.i.n8(v,u)&B.mX[d])
t.c=u}return w}}
A.awH.prototype={
j(d){var x=this,w=x.a,v=$.cwN().h(0,w)
if(v!=null)return v.a+": "+x.b.j(0)+" "+x.c
return"<"+w+">: "+x.b.j(0)+" "+x.c},
of(d){var x,w,v,u=this,t=u.e
if(t!=null)return t
t=u.f
t.d=u.d
x=u.c
w=u.b
v=t.iL(x*(w!==B.ay?B.jj[w.a]:0))
switch(w.a){case 1:return u.e=new A.zO(new Uint8Array(C.cE(v.iL(x).h8())))
case 2:return u.e=new A.Iv(x===0?"":v.iM(x-1))
case 7:return u.e=new A.zO(new Uint8Array(C.cE(v.iL(x).h8())))
case 3:return u.e=A.cJ7(v,x)
case 4:return u.e=A.cJ2(v,x)
case 5:return u.e=A.cJ3(v,x)
case 11:return u.e=A.cJ8(v,x)
case 12:return u.e=A.cJ1(v,x)
case 6:return u.e=new A.D7(new Int8Array(C.cE(J.cx_(D.T.gal(v.h8()),0,x))))
case 8:return u.e=A.cJ6(v,x)
case 9:return u.e=A.cJ4(v,x)
case 10:return u.e=A.cJ5(v,x)
case 0:return null}}}
A.bqO.prototype={
bfE(d,e,f,g){var x,w,v,u=this
u.r=e
u.x=u.w=0
x=D.i.b8(u.a+7,8)
for(w=0,v=0;v<g;++v){u.Xb(d,w,f)
w+=x}},
Xb(d,e,f){var x,w,v,u,t,s,r,q,p=this
p.d=0
for(x=p.a,w=!0;f<x;){for(;w;){v=p.wK(10)
u=B.Sd[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rQ[(v<<2&12|p.nM(2))>>>0]
s=D.i.Y(u,1)
f+=D.i.Y(u,4)&4095
p.kD(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{f+=D.i.Y(u,5)&2047
p.kD(10-t)
if((u&1)===0){p.f[p.d++]=f
w=!1}}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}for(;!w;){u=B.Nb[p.nM(4)]
r=u>>>5&2047
q=!0
if(r===100){u=B.PD[p.wK(9)]
t=D.i.Y(u,1)&15
r=D.i.Y(u,5)&2047
if(t===12){p.kD(5)
u=B.rQ[p.nM(4)]
s=D.i.Y(u,1)
r=D.i.Y(u,4)&4095
p.oH(d,e,f,r)
f+=r
p.kD(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{p.oH(d,e,f,r)
f+=r
p.kD(9-t)
if((u&1)===0){p.f[p.d++]=f
w=q}}}else{if(r===200){u=B.N3[p.nM(2)]
r=u>>>5&2047
p.oH(d,e,f,r)
f+=r
p.kD(2-(u>>>1&15))
p.f[p.d++]=f}else{p.oH(d,e,f,r)
f+=r
p.kD(4-(u>>>1&15))
p.f[p.d++]=f}w=q}}if(f===x){if(p.z===2)if(p.w!==0){x=p.x
x.toString
p.x=x+1
p.w=0}break}}p.f[p.d++]=f},
bfF(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
e.r=a0
e.z=3
e.x=e.w=0
x=e.a
w=D.i.b8(x+7,8)
v=C.ca(2,null,!1,y.s)
e.at=a3&1
e.as=a3>>>2&1
if(e.ahh()!==1)throw C.t(A.cn("TIFFFaxDecoder3"))
e.Xb(d,0,a1)
for(u=w,t=1;t<a2;++t){if(e.ahh()===0){s=e.e
e.e=e.f
e.f=s
e.y=0
r=a1
q=-1
p=!0
o=0
while(!0){r.toString
if(!(r<x))break
e.ade(q,p,v)
n=v[0]
m=v[1]
l=B.RZ[e.nM(7)]&255
k=l>>>3&15
j=l&7
if(k===0){if(!p){m.toString
e.oH(d,u,r,m-r)}e.kD(7-j)
r=m
q=r}else if(k===1){e.kD(7-j)
i=o+1
h=i+1
if(p){r+=e.Nc()
e.f[o]=r
g=e.Nb()
e.oH(d,u,r,g)
r+=g
e.f[i]=r}else{g=e.Nb()
e.oH(d,u,r,g)
r+=g
e.f[o]=r
r+=e.Nc()
e.f[i]=r}o=h
q=r}else{if(k<=8){n.toString
f=n+(k-5)
i=o+1
e.f[o]=f
p=!p
if(p)e.oH(d,u,r,f-r)
e.kD(7-j)}else throw C.t(A.cn("TIFFFaxDecoder4"))
r=f
o=i
q=r}}e.f[o]=r
e.d=o+1}else e.Xb(d,u,a1)
u+=w}},
bfK(a3,a4,a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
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
a2.ade(p,o,v)
m=v[0]
l=v[1]
k=B.RZ[a2.nM(7)]&255
j=k>>>3&15
i=k&7
if(j===0){if(!o){l.toString
a2.oH(a3,t,q,l-q)}a2.kD(7-i)
q=l
p=q}else if(j===1){a2.kD(7-i)
h=n+1
g=h+1
if(o){q+=a2.Nc()
r[n]=q
f=a2.Nb()
a2.oH(a3,t,q,f)
q+=f
r[h]=q}else{f=a2.Nb()
a2.oH(a3,t,q,f)
q+=f
r[n]=q
q+=a2.Nc()
r[h]=q}n=g
p=q}else if(j<=8){m.toString
e=m+(j-5)
h=n+1
r[n]=e
o=!o
if(o)a2.oH(a3,t,q,e-q)
a2.kD(7-i)
q=e
n=h
p=q}else if(j===11){if(a2.nM(3)!==7)throw C.t(A.cn("TIFFFaxDecoder5"))
for(d=0,a0=!1;!a0;o=a1){for(;a2.nM(1)!==1;)++d
if(d>5){d-=6
if(!o&&d>0){h=n+1
r[n]=q
n=h}q+=d
if(d>0)o=!0
a1=a2.nM(1)===0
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
n=h}}}else throw C.t(A.cn("TIFFFaxDecoder5 "+j))}r[n]=q
a2.d=n+1
t+=w}},
Nc(){var x,w,v,u,t,s,r=this
for(x=0,w=!0;w;){v=r.wK(10)
u=B.Sd[v]
t=D.i.Y(u,1)&15
if(t===12){u=B.rQ[(v<<2&12|r.nM(2))>>>0]
s=D.i.Y(u,1)
x+=D.i.Y(u,4)&4095
r.kD(4-(s&7))}else if(t===0)throw C.t(A.cn("TIFFFaxDecoder0"))
else if(t===15)throw C.t(A.cn("TIFFFaxDecoder1"))
else{x+=D.i.Y(u,5)&2047
r.kD(10-t)
if((u&1)===0)w=!1}}return x},
Nb(){var x,w,v,u,t,s,r=this
for(x=0,w=!1;!w;){v=B.Nb[r.nM(4)]
u=v>>>5&2047
if(u===100){v=B.PD[r.wK(9)]
t=D.i.Y(v,1)&15
s=D.i.Y(v,5)
if(t===12){r.kD(5)
v=B.rQ[r.nM(4)]
s=D.i.Y(v,1)
x+=D.i.Y(v,4)&4095
r.kD(4-(s&7))}else if(t===15)throw C.t(A.cn("TIFFFaxDecoder2"))
else{x+=s&2047
r.kD(9-t)
if((v&1)===0)w=!0}}else{if(u===200){v=B.N3[r.nM(2)]
x+=v>>>5&2047
r.kD(2-(v>>>1&15))}else{x+=u
r.kD(4-(v>>>1&15))}w=!0}}return x},
ahh(){var x,w,v=this,u="TIFFFaxDecoder8",t=v.as
if(t===0){if(v.wK(12)!==1)throw C.t(A.cn("TIFFFaxDecoder6"))}else if(t===1){t=v.w
t.toString
x=8-t
if(v.wK(x)!==0)throw C.t(A.cn(u))
if(x<4)if(v.wK(8)!==0)throw C.t(A.cn(u))
for(;w=v.wK(8),w!==1;)if(w!==0)throw C.t(A.cn(u))}if(v.at===0)return 1
else return v.nM(1)},
ade(d,e,f){var x,w=this,v=w.e,u=w.d,t=w.y,s=t>0?t-1:0
s=e?(s&4294967294)>>>0:(s|1)>>>0
for(x=s;x<u;x+=2){t=v[x]
t.toString
d.toString
if(t>d){w.y=x
f[0]=t
break}}t=x+1
if(t<u)f[1]=v[t]},
oH(d,e,f,g){var x,w,v,u,t,s=8*e+f,r=s+g,q=D.i.Y(s,3),p=s&7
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
wK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.r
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
s=B.kX[J.K(j.a,j.d+(v+2))&255]}}}else throw C.t(A.cn("TIFFFaxDecoder7"))
j=k.w
j.toString
q=8-j
p=d-q
if(p>8){o=p-8
n=8}else{n=p
o=0}j=k.x
j.toString
j=k.x=j+1
m=D.i.eD(r&B.mX[q],p)
l=D.i.fU(t&B.zr[n],8-n)
if(o!==0){l=D.i.eD(l,o)|D.i.fU(s&B.zr[o],8-o)
k.x=j+1
k.w=o}else if(n===8){k.w=0
k.x=j+1}else k.w=n
return(m|l)>>>0},
nM(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.r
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
t=B.kX[J.K(m.a,m.d+(v+1))&255]}}else throw C.t(A.cn("TIFFFaxDecoder7"))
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
n.x=m+1}}else{o=(D.i.eD(s&B.mX[r],-p)|D.i.fU(t&B.zr[q],8-q))>>>0
m=n.x
m.toString
n.x=m+1
n.w=q}return o},
kD(d){var x,w=this,v=w.w
v.toString
x=v-d
if(x<0){v=w.x
v.toString
w.x=v-1
w.w=8+x}else w.w=x}}
A.awI.prototype={
aJn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.cB(d,g,0),e=d.au()
for(x=h.a,w=0;w<e;++w){v=d.au()
u=d.au()
t=B.Ql[u]
s=B.jj[u]
r=d.ae()
if(r*s>4)q=d.ae()
else{q=d.d
d.d=q+4}p=new A.awH(v,t,r,q,f)
x.m(0,v,p)
if(v===256){o=p.of(0)
o=o==null?g:o.F(0)
h.b=o==null?0:o}else if(v===257){o=p.of(0)
o=o==null?g:o.F(0)
h.c=o==null?0:o}else if(v===262){n=p.of(0)
m=n==null?g:n.F(0)
if(m==null)m=17
if(m<17)h.d=B.baX[m]
else h.d=B.Cq}else if(v===259){o=p.of(0)
o=o==null?g:o.F(0)
h.e=o==null?0:o}else if(v===258){o=p.of(0)
o=o==null?g:o.F(0)
h.f=o==null?0:o}else if(v===277){o=p.of(0)
o=o==null?g:o.F(0)
h.r=o==null?0:o}else if(v===317){o=p.of(0)
o=o==null?g:o.F(0)
h.z=o==null?0:o}else if(v===339){o=p.of(0)
n=o==null?g:o.F(0)
h.w=B.bc0[n==null?0:n]}else if(v===320){n=p.of(0)
if(n!=null){o=J.cYM(D.T.gal(n.rB()))
h.go=o
h.id=0
o=o.length/3|0
h.k1=o
h.k2=o*2}}}o=h.go
l=o!=null
if(l&&h.d===B.Cr)h.r=1
if(h.b===0||h.c===0)return
if(l&&h.f===8){k=o.length
for(l=o.$flags|0,w=0;w<k;++w){j=o[w]
l&2&&C.I(o)
o[w]=j>>>8}}if(h.d===B.Cp)h.y=!0
if(x.aE(0,324)){h.ax=h.CQ(322)
h.ay=h.CQ(323)
h.ch=h.OI(324)
h.CW=h.OI(325)}else{h.ax=h.OH(322,h.b)
if(!x.aE(0,278))h.ay=h.OH(323,h.c)
else{i=h.CQ(278)
if(i===-1)h.ay=h.c
else h.ay=i}h.ch=h.OI(273)
h.CW=h.OI(279)}o=h.b
l=h.ax
h.cx=D.i.fS(o+l-1,l)
l=h.c
o=h.ay
h.cy=D.i.fS(l+o-1,o)
h.dx=h.OH(266,1)
h.dy=h.CQ(292)
h.fr=h.CQ(293)
h.CQ(338)
switch(h.d.a){case 0:case 1:x=h.f
if(x===1&&h.r===1)h.x=B.Co
else if(x===4&&h.r===1)h.x=B.c_u
else if(D.i.ah(x,8)===0){x=h.r
if(x===1)h.x=B.c_v
else if(x===2)h.x=B.c_w
else h.x=B.uT}break
case 2:if(D.i.ah(h.f,8)===0){x=h.r
if(x===3)h.x=B.a7q
else if(x===4)h.x=B.c_y
else h.x=B.uT}break
case 3:x=!1
if(h.r===1)if(h.go!=null){x=h.f
x=x===4||x===8||x===16}if(x)h.x=B.c_x
break
case 4:if(h.f===1&&h.r===1)h.x=B.Co
break
case 6:if(h.e===7&&h.f===8&&h.r===3)h.x=B.a7q
else{if(x.aE(0,530)){n=x.h(0,530).of(0)
h.Q=n.F(0)
x=h.as=n.iN(0,1)}else x=h.as=h.Q=2
o=h.Q
o===$&&C.a()
if(o*x===1)h.x=B.uT
else if(h.f===8&&h.r===3)h.x=B.c_z}break
default:if(D.i.ah(h.f,8)===0)h.x=B.uT
break}},
h1(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.w,d=e===B.o6,a0=e===B.bV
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
x=e}w=g.go!=null&&g.d===B.Cr
v=w?3:g.r
e=g.b
u=A.is(f,f,x,0,B.bQ,g.c,f,0,v,f,x,e,w)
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
g.aOB(a2,u,h,j);++h;++i}++j}return u},
aOB(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(a8.x===B.Co){a8.aOl(b0,b1,b2,b3)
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
v=A.cK_()
try{J.cYQ(v,A.cB(b0,x,0),w.a)}catch(o){}if(a8.z===2)for(n=0;n<a8.ay;++n){m=a8.r
u=a8.ax
l=m*(n*u+1)
k=u*m
for(;m<k;++m){u=w
r=J.K(u.a,u.d+l)
j=w
i=a8.r
i=J.K(j.a,j.d+(l-i))
J.cf(u.a,u.d+l,r+i);++l}}}else if(u===32773){w=A.dd(new Uint8Array(p),!1,a9,0)
a8.abu(b0,p,w.a)}else if(u===32946)w=A.dd(B.iL.Ai(b0.FB(0,0,x)),!1,a9,0)
else if(u===8)w=A.dd(B.iL.Ai(b0.FB(0,0,x)),!1,a9,0)
else if(u===6){a8.aYW(new A.Qo().h1(0,y.D.a(b0.FB(0,0,x))),b1,s,q,a8.ax,a8.ay)
return}else throw C.t(A.cn("Unsupported Compression Type: "+u))
for(h=q,g=0;g<a8.ay;++g,++h)for(f=s,e=0;e<a8.ax;++e,++f){u=w
if(u.d>=u.c)break
u=a8.r
if(u===1){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.FZ()[0]}else if(u===64)d=w.TP()
else if(u===16){u=w.au()
r=$.iq
d=(r!=null?r:A.jc())[u]}else d=0
if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lO(f,h,d)}}else{r=a8.f
if(r===8)if(u===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qA()[0]}else{u=w
d=J.K(u.a,u.d++)}else if(r===16)if(u===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
d=$.qz()[0]}else d=w.au()
else if(r===32)if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
d=$.m0()[0]}else d=w.ae()
else d=0
if(a8.d===B.Cp){u=b1.a
a0=u==null?a9:u.gcf()
d=(a0==null?0:a0)-d}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.lO(f,h,d)}}}else if(u===2){u=a8.f
if(u===8){if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qA()[0]}else{u=w
a1=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qA()[0]}else{u=w
a2=J.K(u.a,u.d++)}}else if(u===16){if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.qz()[0]}else a1=w.au()
if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.qz()[0]}else a2=w.au()}else if(u===32){if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a1=$.m0()[0]}else a1=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a2=$.m0()[0]}else a2=w.ae()}else{a1=0
a2=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a1,a2,0)}}else if(u===3){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FZ()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]}else{a4=0
a5=0
if(u===64)a3=w.TP()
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
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qA()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qA()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qA()[0]}else{u=w
a5=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qz()[0]}else a3=w.au()
if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qz()[0]}else a4=w.au()
if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qz()[0]}else a5=w.au()}else if(r===32){if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m0()[0]}else a3=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m0()[0]}else a4=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m0()[0]}else a5=w.ae()}else{a3=0
a4=0
a5=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.eX(f,h,a3,a4,a5)}}}else if(u>=4){u=a8.w
if(u===B.o6){u=a8.f
if(u===32){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
u=$.FZ()
a3=u[0]
r[0]=w.ae()
a4=u[0]
r[0]=w.ae()
a5=u[0]
r[0]=w.ae()
a6=u[0]}else{a4=0
a5=0
a6=0
if(u===64)a3=w.TP()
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
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qA()[0]}else{u=w
a3=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qA()[0]}else{u=w
a4=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qA()[0]}else{u=w
a5=J.K(u.a,u.d++)}if(a8.w===B.bV){u=w
u=J.K(u.a,u.d++)
r=$.pi()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qA()[0]}else{u=w
a6=J.K(u.a,u.d++)}}else if(r===16){if(u===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.qz()[0]}else a3=w.au()
if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.qz()[0]}else a4=w.au()
if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.qz()[0]}else a5=w.au()
if(a8.w===B.bV){u=w.au()
r=$.ph()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.qz()[0]}else a6=w.au()}else if(r===32){if(u===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a3=$.m0()[0]}else a3=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a4=$.m0()[0]}else a4=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a5=$.m0()[0]}else a5=w.ae()
if(a8.w===B.bV){u=w.ae()
r=$.ik()
r.$flags&2&&C.I(r)
r[0]=u
a6=$.m0()[0]}else a6=w.ae()}else{a3=0
a4=0
a5=0
a6=0}if(a8.d===B.a7r){a7=A.cR1(a3,a4,a5,a6)
a3=a7[0]
a4=a7[1]
a5=a7[2]
u=b1.a
a6=u==null?a9:u.gcf()
if(a6==null)a6=0}if(f<a8.b&&h<a8.c){u=b1.a
if(u!=null)u.k_(f,h,a3,a4,a5,a6)}}}}}else throw C.t(A.cn("Unsupported bitsPerSample: "+u))},
aYW(d,e,f,g,h,i){var x,w,v,u
for(x=0;x<i;++x)for(w=x+g,v=0;v<h;++v){u=d.a
u=u==null?null:u.dW(v,x,null)
if(u==null)u=new A.fk()
e.uj(v+f,w,u)}},
aOl(a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.cx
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
a0.abu(a3,q,x.a)}else if(r===5){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
A.cK_().aog(0,A.cB(a3,s,0),x.a)
if(a0.z===2)for(p=0;p<a0.c;++p){o=a0.r
n=o*(p*a0.b+1)
for(;o<a0.b*a0.r;++o){a2=x
u=J.K(a2.a,a2.d+n)
r=x
m=a0.r
m=J.K(r.a,r.d+(n-m))
J.cf(a2.a,a2.d+n,u+m);++n}}}else if(r===2){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cAM(a0.dx,a0.ax,a0.ay).bfE(x,a3,0,a0.ay)}catch(l){}}else if(r===3){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cAM(a0.dx,a0.ax,a0.ay).bfF(x,a3,0,a0.ay,a0.dy)}catch(l){}}else if(r===4){x=A.dd(new Uint8Array(a2*u),!1,a1,0)
try{A.cAM(a0.dx,a0.ax,a0.ay).bfK(x,a3,0,a0.ay,a0.fr)}catch(l){}}else if(r===8)x=A.dd(B.iL.Ai(a3.FB(0,0,s)),!1,a1,0)
else if(r===32946)x=A.dd(B.iL.Ai(a3.FB(0,0,s)),!1,a1,0)
else if(r===1)x=a3
else throw C.t(A.cn("Unsupported Compression Type: "+r))
k=new A.bqM(x)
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
abu(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=J.ej(f),w=0,v=0;v<e;){u=w+1
t=J.K(d.a,d.d+w)
s=$.pi()
s.$flags&2&&C.I(s)
s[0]=t
r=$.qA()[0]
if(r>=0&&r<=127)for(t=r+1,w=u,q=0;q<t;++q,v=p,w=u){p=v+1
u=w+1
x.m(f,v,J.K(d.a,d.d+w))}else{t=r<=-1&&r>=-127
w=u+1
if(t){o=J.K(d.a,d.d+u)
for(t=-r+1,q=0;q<t;++q,v=p){p=v+1
x.m(f,v,o)}}}}},
OH(d,e){var x=this.a
if(!x.aE(0,d))return e
x=x.h(0,d).of(0)
x=x==null?null:x.F(0)
return x==null?0:x},
CQ(d){return this.OH(d,0)},
OI(d){var x,w=this.a
if(!w.aE(0,d))return null
x=w.h(0,d)
w=x.of(0)
w.toString
return C.A1(x.c,w.gvP(w),!0,y.p)}}
A.LR.prototype={
J(){return"TiffFormat."+this.b}}
A.ld.prototype={
J(){return"TiffPhotometricType."+this.b}}
A.tx.prototype={
J(){return"TiffImageType."+this.b}}
A.bqP.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.b8u.prototype={
aog(d,e,f){var x,w,v,u,t,s,r=this
r.r=f
x=J.bU(f)
r.w=0
w=y.D.a(e.a)
r.e=w
r.f=w.length
r.b=e.d
if(w[0]===0&&w[1]===1)throw C.t(A.cn("Invalid LZW Data"))
r.af_()
r.d=r.c=0
v=r.Y0()
w=r.x
u=0
while(!0){if(!(v!==257&&r.w<x))break
if(v===256){r.af_()
v=r.Y0()
r.as=0
if(v===257)break
J.cf(r.r,r.w++,v)
u=v}else{t=r.Q
t.toString
if(v<t){r.adw(v)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cf(r.r,r.w++,w[s])
r.a91(u,w[r.as-1])}else{r.adw(u)
t=r.as
t===$&&C.a()
s=t-1
for(;s>=0;--s)J.cf(r.r,r.w++,w[s])
J.cf(r.r,r.w++,w[r.as-1])
r.a91(u,w[r.as-1])}u=v}v=r.Y0()}},
a91(d,e){var x,w=this,v=w.y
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
adw(d){var x,w,v,u,t,s,r=this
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
Y0(){var x,w,v,u,t=this,s=t.b,r=t.f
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
return D.i.fU(t.c,s)&B.aUt[w-9]},
af_(){var x,w,v=this
v.y=new Uint8Array(4096)
x=new Uint32Array(4096)
v.z=x
D.cs.is(x,0,4096,4098)
for(x=v.y,w=0;w<256;++w){x.$flags&2&&C.I(x)
x[w]=w}v.a=9
v.Q=258}}
A.bqN.prototype={
kh(d){var x=this,w=A.dd(d,!1,null,0)
x.c=w
w=x.ZO(w)
x.a=w
if(w!=null)x.b=A.cyr(A.dd(d,!1,null,0))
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
w=x.ZO(w)
x.a=w
if(w==null)return null
return x.jz(0)},
ZO(d){var x,w,v,u,t,s,r,q,p,o=null,n=C.b([],y.R),m=new A.bqP(n),l=d.au()
if(l!==18761&&l!==19789)return o
if(l===19789)d.e=!0
else d.e=!1
v=d.au()
m.d=v
if(v!==42)return o
u=d.ae()
t=A.cB(d,o,0)
t.d=u
x=t
for(v=y.p,s=y.aL;u!==0;){w=null
try{r=new A.awI(C.O(v,s),B.Cq,B.a7p,B.c_A)
r.aJn(x)
w=r
q=w
if(!(q.b!==0&&q.c!==0))break}catch(p){break}n.push(w)
if(n.length===1){q=n[0]
m.a=q.b
m.b=q.c}u=x.ae()
if(u!==0)x.d=u}return n.length!==0?m:o}}
A.bs4.prototype={
Jf(){var x,w=this.a,v=w.qm()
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
if(!u.aS6())return t
x=u.b
w=x.a
u.d=A.is(t,t,B.aJ,0,B.bQ,x.b,t,0,4,t,B.aJ,w,!1)
u.aYd()
if(!u.b29())return t
x=x.w
if(x.length!==0){v=A.dd(new C.bQ(x),!1,t,0)
x=u.d
x.toString
x.e=A.cyr(v)}return u.d},
aS6(){var x,w,v,u,t=this
if(!t.Jf())return!1
t.fr=A.dbe()
for(x=t.dy,w=0;w<4;++w){v=new Int32Array(2)
u=new Int32Array(2)
x[w]=new A.axm(v,u,new Int32Array(2))}t.y=t.Q=0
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
u=A.cNz(x.iB(u))
t.c=u
x.d+=v.d
u.fE(1)
t.c.fE(1)
t.b2i(t.x,t.fr)
t.b28()
if(!t.b2e(x))return!1
t.b2g()
t.c.fE(1)
t.b2f()
return!0},
b2i(d,e){var x,w,v,u=this,t=u.c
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
b28(){var x,w,v,u=this,t=u.w,s=u.c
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
b2e(d){var x,w,v,u,t,s,r,q=d.c-d.d,p=this.c
p===$&&C.a()
p=D.i.ei(1,p.fE(2))
this.cy=p
x=p-1
w=x*3
if(q<w)return!1
for(p=this.db,v=0,u=0;u<x;++u,w=s){t=d.Mn(3,v)
s=w+((J.K(t.a,t.d)|J.K(t.a,t.d+1)<<8|J.K(t.a,t.d+2)<<16)>>>0)
if(s>q)s=q
r=new A.a5U(d.z3(s-w,w))
r.b=254
r.c=0
r.d=-8
p[u]=r
v+=3}p[x]=A.cNz(d.z3(q-w,d.d-d.b+w))
return w<q},
b2g(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.c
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
j=B.z9[j]
k.$flags&2&&C.I(k)
k[0]=j
if(m<0)j=0
else j=m>127?127:m
k[1]=B.zb[j]
j=l.b
k=m+v
if(k<0)k=0
else if(k>127)k=127
k=B.z9[k]
j.$flags&2&&C.I(j)
j[0]=k*2
k=m+u
if(k<0)k=0
else if(k>127)k=127
j[1]=B.zb[k]*101581>>>16
if(j[1]<8)j[1]=8
k=l.c
j=m+t
if(j<0)j=0
else if(j>117)j=117
j=B.z9[j]
k.$flags&2&&C.I(k)
k[0]=j
j=m+s
if(j<0)j=0
else if(j>127)j=127
k[1]=B.zb[j]}},
b2f(){var x,w,v,u,t,s,r=this,q=r.fr
for(x=0;x<4;++x)for(w=0;w<8;++w)for(v=0;v<3;++v)for(u=0;u<11;++u){t=r.c
t===$&&C.a()
s=t.hZ(B.bi9[x][w][v][u])!==0?r.c.fE(8):B.aTU[x][w][v][u]
t=q.b[x][w].a[v]
t.$flags&2&&C.I(t)
t[u]=s}t=r.c
t===$&&C.a()
t=t.fE(1)!==0
r.fx=t
if(t)r.fy=r.c.fE(8)},
b3d(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bA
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
aYd(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.b,j=k.at
if(j!=null)m.ad=j
x=J.kg(4,y.K)
for(j=y.h,w=0;w<4;++w)x[w]=C.b([new A.M4(),new A.M4()],j)
m.D=x
j=m.at
j.toString
x=J.kg(j,y.bt)
for(v=0;v<j;++v){u=new Uint8Array(16)
t=new Uint8Array(8)
x[v]=new A.axn(u,t,new Uint8Array(8))}m.k2=x
m.ok=new Uint8Array(832)
j=m.at
j.toString
m.go=new Uint8Array(4*j)
u=m.p4=16*j
j=8*j
m.R8=j
t=m.bA
t.toString
s=B.yo[t]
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
o=B.yo[k]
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
for(v=0;v<n;++v)x[v]=new A.axk()
m.k3=x
k=m.at
k.toString
x=J.kg(k,y.bl)
for(v=0;v<k;++v){j=new Int16Array(384)
x[v]=new A.axl(j,new Uint8Array(16))}m.bN=x
k=m.at
k.toString
m.k4=C.ca(k,l,!1,y.B)
m.b3d()
A.daG()
m.e=new A.bs5()
return!0},
b29(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
j.b2d()
if(!n)n=j.b2h(q,s)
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
D.T.is(x,0,4,0)
j.y1=0
j.b4o()
u=j.bA
u.toString
k=!1
if(u>0){u=j.y2
t=j.ch
t===$&&C.a()
if(u>=t){t=j.cx
t.toString
t=u<=t
k=t}}if(!j.aR6(k))return!1
u=++j.y2}return!0},
b4o(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.y2,a5=a2.ok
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
x.qf(t-4,4,x,t+12)}for(r=-1;r<8;++r){t=r*32
q=t-4
t+=4
w.qf(q,4,w,t)
v.qf(q,4,v,t)}}else{for(r=0;r<16;++r)J.cf(x.a,x.d+(r*32-1),129)
for(r=0;r<8;++r){t=r*32-1
J.cf(w.a,w.d+t,129)
J.cf(v.a,v.d+t,129)}if(a5){J.cf(v.a,v.d+-33,129)
J.cf(w.a,w.d+-33,129)
J.cf(x.a,x.d+-33,129)}}t=a2.k2
t===$&&C.a()
p=t[u]
o=s.a
n=s.e
if(a5){x.xZ(-32,16,p.a)
w.xZ(-32,8,p.b)
v.xZ(-32,8,p.c)}else if(u===0){t=x.a
q=x.d+-33
J.w0(t,q,q+21,127)
q=w.a
t=w.d+-33
J.w0(q,t,t+9,127)
t=v.a
q=v.d+-33
J.w0(t,q,q+9,127)}t=s.b
t===$&&C.a()
if(t){m=A.cB(x,a3,-16)
l=m.La()
if(a5){t=a2.at
t.toString
if(u>=t-1){t=p.a[15]
q=m.a
k=m.d
J.w0(q,k,k+4,t)}else m.xZ(0,4,a2.k2[u+1].a)}j=l[0]
l.$flags&2&&C.I(l)
l[96]=j
l[64]=j
l[32]=j
for(t=s.c,i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.U2[i])
B.bdZ[t[i]].$1(h)
n.toString
q=i*16
a2.abZ(n,new A.mP(o,q,Math.min(384,384),q,!1),h)}}else{t=A.cNC(u,a4,s.c[0])
t.toString
B.bk_[t].$1(x)
if(n!==0)for(i=0;i<16;++i,n=n<<2>>>0){h=A.cB(x,a3,B.U2[i])
n.toString
t=i*16
a2.abZ(n,new A.mP(o,t,Math.min(384,384),t,!1),h)}}t=s.f
t===$&&C.a()
q=A.cNC(u,a4,s.d)
q.toString
B.Qd[q].$1(w)
B.Qd[q].$1(v)
q=Math.min(384,384)
g=new A.mP(o,256,q,256,!1)
if((t&255)!==0){k=a2.e
if((t&170)!==0){k===$&&C.a()
k.u6(g,w)
k.u6(A.cB(g,a3,16),A.cB(w,a3,4))
f=A.cB(g,a3,32)
e=A.cB(w,a3,128)
k.u6(f,e)
k.u6(A.cB(f,a3,16),A.cB(e,a3,4))}else{k===$&&C.a()
k.au7(g,w)}}d=new A.mP(o,320,q,320,!1)
t=t>>>8
if((t&255)!==0){q=a2.e
if((t&170)!==0){q===$&&C.a()
q.u6(d,v)
q.u6(A.cB(d,a3,16),A.cB(v,a3,4))
t=A.cB(d,a3,32)
k=A.cB(v,a3,128)
q.u6(t,k)
q.u6(A.cB(t,a3,16),A.cB(k,a3,4))}else{q===$&&C.a()
q.au7(d,v)}}t=a2.ax
t.toString
if(a4<t-1){D.T.dX(p.a,0,16,x.h8(),480)
D.T.dX(p.b,0,8,w.h8(),224)
D.T.dX(p.c,0,8,v.h8(),224)}a0=u*16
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
abZ(d,e,f){var x,w,v,u,t,s
switch(d>>>30){case 3:x=this.e
x===$&&C.a()
x.bqz(0,e,f,!1)
break
case 2:this.e===$&&C.a()
w=J.K(e.a,e.d)+4
v=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*35468,16),32)
u=D.i.ke(D.i.Y(J.K(e.a,e.d+4)*85627,16),32)
t=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*35468,16),32)
s=D.i.ke(D.i.Y(J.K(e.a,e.d+1)*85627,16),32)
A.bs7(f,0,w+u,s,t)
A.bs7(f,1,w+v,s,t)
A.bs7(f,2,w-v,s,t)
A.bs7(f,3,w-u,s,t)
break
case 1:x=this.e
x===$&&C.a()
x.Le(e,f)
break
default:break}},
aPB(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.p4,j=m.k4
j===$&&C.a()
j=j[d]
j.toString
x=m.p1
x===$&&C.a()
w=A.cB(x,l,d*16)
v=j.b
u=j.a
if(u===0)return
if(m.bA===1){if(d>0){x=m.e
x===$&&C.a()
k.toString
x.a7l(w,k,u+4)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.aC5(w,k,u)}if(e>0){x=m.e
x===$&&C.a()
k.toString
x.a7m(w,k,u+4)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.aC6(w,k,u)}}else{t=m.R8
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
x.Cu(w,1,k,16,s,v,p)
t.toString
x.Cu(r,1,t,8,s,v,p)
x.Cu(q,1,t,8,s,v,p)}if(j.c){x=m.e
x===$&&C.a()
k.toString
x.biz(w,k,u,v,p)
t.toString
o=A.cB(r,l,4)
n=A.cB(q,l,4)
x.Ct(o,1,t,8,u,v,p)
x.Ct(n,1,t,8,u,v,p)}if(e>0){x=m.e
x===$&&C.a()
k.toString
s=u+4
x.Cu(w,k,1,16,s,v,p)
t.toString
x.Cu(r,t,1,8,s,v,p)
x.Cu(q,t,1,8,s,v,p)}if(j.c){j=m.e
j===$&&C.a()
k.toString
j.bqS(w,k,u,v,p)
t.toString
x=4*t
o=A.cB(r,l,x)
n=A.cB(q,l,x)
j.Ct(o,t,1,8,u,v,p)
j.Ct(n,t,1,8,u,v,p)}}},
aQT(){var x,w=this,v=w.ay
v===$&&C.a()
x=v
while(!0){v=w.CW
v.toString
if(!(x<v))break
w.aPB(x,w.y2);++x}},
aR6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.bA
e.toString
x=B.yo[e]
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
if(d)g.aQT()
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
if(g.ad!=null&&o<n){m=g.xr=g.aOE(o,n-o)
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
g.b3t(0,o-l,m-h,n-o)}if(e){e=g.p1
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
b3t(d,e,f,g){if(f<=0||g<=0)return!1
this.aQn(e,f,g)
this.aQm(e,f,g)
return!0},
WN(d){var x
if((d&-4194304)>>>0===0)x=D.i.Y(d,14)
else x=d<0?0:255
return x},
PO(d,e,f,g){var x=19077*d
g.m(0,0,this.WN(x+26149*f+-3644112))
g.m(0,1,this.WN(x-6419*e-13320*f+2229552))
g.m(0,2,this.WN(x+33050*e+-4527440))},
Px(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=new A.bsh(),a0=b3-1,a1=D.i.Y(a0,1),a2=d.$2(J.K(a7.a,a7.d),J.K(a8.a,a8.d)),a3=d.$2(J.K(a9.a,a9.d),J.K(b0.a,b0.d)),a4=D.i.Y(3*a2+a3+131074,2)
f.PO(J.K(a5.a,a5.d),a4&255,a4>>>16,b1)
b1.m(0,3,255)
x=a6!=null
if(x){a4=D.i.Y(3*a3+a2+131074,2)
w=J.K(a6.a,a6.d)
b2.toString
f.PO(w,a4&255,a4>>>16,b2)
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
i=A.cB(b1,e,j)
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
k=A.cB(b2,e,k)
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
j=A.cB(b2,e,j)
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
n=A.cB(b1,e,o)
f.PO(w,a4&255,a4>>>16,n)
n.m(0,3,255)
if(x){a4=D.i.Y(3*a3+a2+131074,2)
a0=J.K(a6.a,a6.d+a0)
b2.toString
o=A.cB(b2,e,o)
f.PO(a0,a4&255,a4>>>16,o)
o.m(0,3,255)}}},
aQm(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=p.xr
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
q=q==null?null:q.dW(s,u,null);(q==null?new A.fk():q).saL(0,r)}x.d=x.d+o.a}},
aQn(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=A.dd(J.dW(l.d.gal(0),0,null),!1,k,d*j.a*4),h=l.to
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
if(d===0){l.Px(x,k,w,v,w,v,i,k,e)
p=f}else{j=l.RG
j===$&&C.a()
l.Px(j,x,r,q,w,v,A.cB(i,k,-s),i,e)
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
l.Px(A.cB(x,k,-n),x,r,q,w,v,A.cB(i,k,h),i,e)}j=x.d
h=l.p4
h.toString
x.d=j+h
j=l.Q
j.toString
h=l.as
h.toString
if(j+u<h){j=l.RG
j===$&&C.a()
j.xZ(0,e,x)
l.rx.xZ(0,t,w)
l.ry.xZ(0,t,v);--p}else if((u&1)===0)l.Px(x,k,w,v,w,v,A.cB(i,k,s),k,e)
return p},
aOE(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=o.b,m=n.a,l=n.b
if(d<0||e<=0||d+e>l)return null
if(d===0){n=m*l
o.ap=new Uint8Array(n)
x=o.ad
w=new A.bsZ(x,m,l)
v=x.cu()
u=w.d=v&3
w.e=D.i.Y(v,2)&3
w.f=D.i.Y(v,4)&3
w.r=D.i.Y(v,6)&3
if(w.ge5())if(u===0){if(x.c-x.d<n)w.r=1}else if(u===1){t=new A.axF(B.oa,C.b([],y.J))
t.a=m
t.b=l
n=C.b([],y.A)
u=C.b([],y.F)
s=new Uint32Array(2)
r=new A.axi(x,s)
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
u=new A.anu(r,t,n,u)
u.db=m
w.x=u
u.GP(m,l,!0)
n=w.x
x=n.ax
if(x.length===1&&x[0].a===B.a86&&n.aYG()){w.y=!0
n=w.x
x=n.c
p=x.a*x.b
n.cx=0
x=D.i.ah(p,4)
x=new Uint8Array(p+(4-x))
n.CW=x
n.ch=J.pj(D.T.gal(x),0,null)}else{w.y=!1
w.x.a9c()}}else w.r=1
o.a8=w}n=o.a8
n===$&&C.a()
if(!n.w){x=o.ap
x===$&&C.a()
if(!n.Je(0,d,e,x))return null}n=o.ap
n===$&&C.a()
return A.dd(n,!1,null,d*m)},
b2h(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.fr.b,a3=a1.k1
a3===$&&C.a()
x=a1.dy[a3]
a3=a1.bN
a3===$&&C.a()
w=a3[a1.y1]
v=A.dd(w.a,!1,null,0)
a3=a1.k3
a3===$&&C.a()
u=a3[0]
v.blT(0,v.c-v.d,0)
a3=w.b
a3===$&&C.a()
if(!a3){t=A.dd(new Int16Array(16),!1,null,0)
a3=a4.b
s=u.b
r=a1.XY(a5,a2[1],a3+s,x.b,0,t)
a4.b=u.b=r>0?1:0
if(r>1)a1.b90(t,v)
else{q=D.i.Y(J.K(t.a,t.d)+3,3)
for(p=0;p<256;p+=16)J.cf(v.a,v.d+p,q)}o=a2[0]
n=1}else{o=a2[3]
n=0}m=a4.a&15
l=u.a&15
for(k=0,j=0;j<4;++j){i=l&1
for(h=0,g=0;g<4;++g){r=a1.XY(a5,o,i+(m&1),x.a,n,v)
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
for(g=0;g<2;++g){r=a1.XY(a5,a2[2],i+(m&1),x.c,0,v)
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
b90(d,e){var x,w,v,u,t,s,r,q,p,o,n=new Int32Array(16)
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
aSb(d,e){var x,w,v,u,t,s
if(d.hZ(e[3])===0)x=d.hZ(e[4])===0?2:3+d.hZ(e[5])
else if(d.hZ(e[6])===0)x=d.hZ(e[7])===0?5+d.hZ(159):7+2*d.hZ(165)+d.hZ(145)
else{w=d.hZ(e[8])
v=2*w+d.hZ(e[9+w])
u=B.b4a[v]
t=u.length
for(x=0,s=0;s<t;++s)x+=x+d.hZ(u[s])
x+=3+D.i.ei(8,v)}return x},
XY(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=e[h].a[f]
for(;h<16;h=x){if(d.hZ(p[0])===0)return h
for(;d.hZ(p[1])===0;){++h
p=e[B.SO[h]].a[0]
if(h===16)return 16}x=h+1
w=e[B.SO[x]].a
if(d.hZ(p[2])===0){p=w[1]
v=1}else{v=this.aSb(d,p)
p=w[2]}u=B.bcJ[h]
t=d.b
t===$&&C.a()
s=d.a9z(D.i.Y(t,1))
t=d.b
r=B.S5[t]
d.b=B.S1[t]
t=d.d
t===$&&C.a()
d.d=t-r
t=s!==0?-v:v
q=g[h>0?1:0]
J.cf(i.a,i.d+u,t*q)}return 16},
b2d(){var x,w,v,u,t,s,r,q,p,o=this,n=o.y1,m=4*n,l=o.go,k=o.id,j=o.bN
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
D.T.is(l,m,m+4,w)
D.T.is(k,0,4,w)}else{v=x.c
for(n=k.$flags|0,u=0,t=0;t<4;++t,u=p){w=k[t]
for(s=0;s<4;++s){j=m+s
r=B.bcW[l[j]][w]
q=B.QR[o.c.hZ(r[0])]
for(;q>0;)q=B.QR[2*q+o.c.hZ(r[q])]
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
A.a5U.prototype={
fE(d){var x,w
for(x=0;w=d-1,d>0;d=w)x=(x|D.i.eD(this.hZ(128),w))>>>0
return x},
FU(d){var x=this.fE(d)
return this.fE(1)===1?-x:x},
hZ(d){var x,w=this,v=w.b
v===$&&C.a()
x=w.a9z(D.i.Y(v*d,8))
if(w.b<=126)w.b6N()
return x},
a9z(d){var x,w,v,u,t,s=this,r=s.d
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
if(D.i.n8(r,t)>d){x=s.b
x===$&&C.a()
w=d+1
s.b=x-w
s.c=r-D.i.eD(w,t)
return 1}else{s.b=d
return 0}},
b6N(){var x,w=this,v=w.b
v===$&&C.a()
x=B.S5[v]
w.b=B.S1[v]
v=w.d
v===$&&C.a()
w.d=v-x}}
A.bs5.prototype={
a7m(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x
if(this.ag0(w,e,f))this.Nk(w,e)}},
a7l(d,e,f){var x,w=A.cB(d,null,0)
for(x=0;x<16;++x){w.d=d.d+x*e
if(this.ag0(w,1,f))this.Nk(w,1)}},
aC6(d,e,f){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.a7m(v,e,f)}},
aC5(d,e,f){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.a7l(w,e,f)}},
bqS(d,e,f,g,h){var x,w,v=A.cB(d,null,0)
for(x=4*e,w=3;w>0;--w){v.d+=x
this.Ct(v,e,1,16,f,g,h)}},
biz(d,e,f,g,h){var x,w=A.cB(d,null,0)
for(x=3;x>0;--x){w.d+=4
this.Ct(w,1,e,16,f,g,h)}},
Cu(d,e,f,g,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=A.cB(d,null,0)
for(x=-3*e,w=-2*e,v=-e,u=2*e;t=g-1,g>0;g=t){if(this.ag1(h,e,a0,a1))if(this.aeC(h,e,a2))this.Nk(h,e)
else{s=J.K(h.a,h.d+x)
r=J.K(h.a,h.d+w)
q=J.K(h.a,h.d+v)
p=J.K(h.a,h.d)
o=J.K(h.a,h.d+e)
n=J.K(h.a,h.d+u)
m=$.cwy()
l=m[1020+3*(p-q)+m[1020+r-o]]
m=D.i.Y(27*l+63,7)
k=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(18*l+63,7)
j=(m&2147483647)-((m&2147483648)>>>0)
m=D.i.Y(9*l+63,7)
i=(m&2147483647)-((m&2147483648)>>>0)
m=$.qy()[255+s+i]
J.cf(h.a,h.d+x,m)
m=$.qy()[255+r+j]
J.cf(h.a,h.d+w,m)
m=$.qy()[255+q+k]
J.cf(h.a,h.d+v,m)
m=$.qy()[255+p-k]
J.cf(h.a,h.d,m)
m=$.qy()[255+o-j]
J.cf(h.a,h.d+e,m)
m=$.qy()[255+n-i]
J.cf(h.a,h.d+u,m)}h.d+=f}},
Ct(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.cB(d,null,0)
for(x=-2*e,w=-e;v=g-1,g>0;g=v){if(this.ag1(k,e,h,i))if(this.aeC(k,e,j))this.Nk(k,e)
else{u=J.K(k.a,k.d+x)
t=J.K(k.a,k.d+w)
s=J.K(k.a,k.d)
r=J.K(k.a,k.d+e)
q=3*(s-t)
p=$.cwz()
o=D.i.Y(q+4,3)
n=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(q+3,3)
m=p[112+((o&2147483647)-((o&2147483648)>>>0))]
o=D.i.Y(n+1,1)
l=(o&2147483647)-((o&2147483648)>>>0)
o=$.qy()[255+u+l]
J.cf(k.a,k.d+x,o)
o=$.qy()[255+t+m]
J.cf(k.a,k.d+w,o)
o=$.qy()[255+s-n]
J.cf(k.a,k.d,o)
o=$.qy()[255+r-l]
J.cf(k.a,k.d+e,o)}k.d+=f}},
Nk(d,e){var x=J.K(d.a,d.d+-2*e),w=-e,v=J.K(d.a,d.d+w),u=J.K(d.a,d.d),t=J.K(d.a,d.d+e),s=3*(u-v)+$.cwy()[1020+x-t],r=$.cwz(),q=r[112+D.i.ke(D.i.Y(s+4,3),32)],p=r[112+D.i.ke(D.i.Y(s+3,3),32)]
d.m(0,w,$.qy()[255+v+p])
d.m(0,0,$.qy()[255+u-q])},
aeC(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e),t=$.aRa()
return t[255+x-w]>f||t[255+u-v]>f},
ag0(d,e,f){var x=J.K(d.a,d.d+-2*e),w=J.K(d.a,d.d+-e),v=J.K(d.a,d.d),u=J.K(d.a,d.d+e)
return 2*$.aRa()[255+w-v]+$.cwx()[255+x-u]<=f},
ag1(d,e,f,g){var x=J.K(d.a,d.d+-4*e),w=J.K(d.a,d.d+-3*e),v=J.K(d.a,d.d+-2*e),u=J.K(d.a,d.d+-e),t=J.K(d.a,d.d),s=J.K(d.a,d.d+e),r=J.K(d.a,d.d+2*e),q=J.K(d.a,d.d+3*e),p=$.aRa(),o=255+v
if(2*p[255+u-t]+$.cwx()[o-s]>f)return!1
return p[255+x-w]<=g&&p[255+w-v]<=g&&p[o-u]<=g&&p[255+q-r]<=g&&p[255+r-s]<=g&&p[255+s-t]<=g},
u6(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new Int32Array(16)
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
A.ER(e,l,0,0,t+n)
A.ER(e,l,1,0,s+o)
A.ER(e,l,2,0,s-o)
A.ER(e,l,3,0,t-n);++w
l+=32}},
bqz(d,e,f,g){this.u6(e,f)
if(g)this.u6(A.cB(e,null,16),A.cB(f,null,4))},
Le(d,e){var x,w,v=J.K(d.a,d.d)+4
for(x=0;x<4;++x)for(w=0;w<4;++w)A.ER(e,0,w,x,v)},
au7(d,e){var x=this,w=null
if(J.K(d.a,d.d)!==0)x.Le(d,e)
if(J.K(d.a,d.d+16)!==0)x.Le(A.cB(d,w,16),A.cB(e,w,4))
if(J.K(d.a,d.d+32)!==0)x.Le(A.cB(d,w,32),A.cB(e,w,128))
if(J.K(d.a,d.d+48)!==0)x.Le(A.cB(d,w,48),A.cB(e,w,132))}}
A.bsa.prototype={}
A.bse.prototype={}
A.bsg.prototype={}
A.a5T.prototype={}
A.bsf.prototype={}
A.bs6.prototype={}
A.M4.prototype={}
A.axk.prototype={}
A.axm.prototype={}
A.axl.prototype={}
A.axn.prototype={}
A.a5V.prototype={
Jf(){var x,w=this.b
if(w.iK(8)!==47)return!1
x=this.c
x.f=B.v2
x.a=w.iK(14)+1
x.b=w.iK(14)+1
x.d=w.iK(1)!==0
if(w.iK(3)!==0)return!1
return!0},
nl(d){var x,w,v,u,t,s=this,r=null
s.e=0
if(!s.Jf())return r
x=s.c
s.GP(x.a,x.b,!0)
s.a9c()
w=x.a
s.d=A.is(r,r,B.aJ,0,B.bQ,x.b,r,0,4,r,B.aJ,w,!1)
w=s.ch
w.toString
v=x.a
u=x.b
if(!s.Xa(w,v,u,u,s.gb3j()))return r
x=x.w
if(x.length!==0){t=A.dd(new C.bQ(x),!1,r,0)
x=s.d
x.toString
x.e=A.cyr(t)}return s.d},
a9c(){var x,w=this,v=w.c,u=v.a
v=u*v.b+u
x=new Uint32Array(v+u*16)
w.ch=x
w.CW=J.dW(D.cs.gal(x),0,null)
w.cx=v
return!0},
b4g(d){var x,w,v,u=this,t=u.b,s=t.iK(2),r=u.ay,q=D.i.ei(1,s)
if((r&q)>>>0!==0)return!1
u.ay=(r|q)>>>0
x=new A.axj(B.a85)
u.ax.push(x)
r=B.bjk[s]
x.a=r
x.b=d[0]
x.c=d[1]
switch(r.a){case 0:case 1:t=t.iK(3)+2
x.e=t
x.d=u.GP(A.ES(x.b,t),A.ES(x.c,x.e),!1)
break
case 3:w=t.iK(8)+1
if(w>16)v=0
else if(w>4)v=1
else{t=w>2?2:3
v=t}d[0]=A.ES(x.b,v)
x.e=v
x.d=u.GP(w,1,!1)
u.aQE(w,x)
break
case 2:break
default:throw C.t(A.cn("Invalid WebP transform type: "+s))}return!0},
GP(d,e,f){var x,w,v,u,t,s,r,q,p=this
if(f)for(x=p.b,w=y.t,v=e,u=d;x.iK(1)!==0;){t=C.b([u,v],w)
if(!p.b4g(t))throw C.t(A.cn("Invalid Transform"))
u=t[0]
v=t[1]}else{v=e
u=d}x=p.b
if(x.iK(1)!==0){s=x.iK(4)
if(!(s>=1&&s<=11))throw C.t(A.cn("Invalid Color Cache"))}else s=0
if(!p.b44(u,v,s,f))throw C.t(A.cn("Invalid Huffman Codes"))
if(s>0){x=D.i.ei(1,s)
p.r=x
p.w=new A.bsb(new Uint32Array(x),32-s)}else p.r=0
x=p.c
x.a=u
x.b=v
r=p.y
p.z=A.ES(u,r)
p.x=r===0?4294967295:D.i.ei(1,r)-1
if(f){p.e=0
return null}q=new Uint32Array(u*v)
if(!p.Xa(q,u,v,v,null))throw C.t(A.cn("Failed to decode image data."))
p.e=0
return q},
Xa(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.e,a2=D.i.fS(a1,a9),a3=D.i.ah(a1,a9),a4=a0.ad5(a3,a2),a5=a0.e,a6=a9*b0,a7=a9*b1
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
if((a3&v)>>>0===0){p=a0.H9(a0.Q,a0.z,a0.y,a3,a2)
a4=a0.at[p]}if(u.a>=32)u.zH()
r=a4.a
o=r[0].y9(u)
n=0
if(o<256){m=r[1].y9(u)
if(u.a>=32)u.zH()
l=A.cT4(r[2].y9(u),o,m,r[3].y9(u))
a1&2&&C.I(a8)
a8[a5]=l;++a5;++a3
if(a3>=a9){++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)
if(w!=null)for(r=w.b,q=w.a,k=q.$flags|0;s<a5;){j=a8[s]
i=D.i.fU(j*506832829>>>0,r)
k&2&&C.I(q)
q[i]=j;++s}a3=n}}else if(o<280){h=a0.NC(o-256)
g=r[4].y9(u)
if(u.a>=32)u.zH()
f=a0.agW(a9,a0.NC(g))
if(a5<f||a6-a5<h)return!1
else{e=a5-f
for(d=0;d<h;++d){r=a8[e+d]
a1&2&&C.I(a8)
a8[a5+d]=r}a5+=h}a3+=h
for(;a3>=a9;){a3-=a9;++a2
if(D.i.ah(a2,16)===0&&t)b2.$1(a2)}if(a5<a7){if((a3&v)>>>0!==0){p=a0.H9(a0.Q,a0.z,a0.y,a3,a2)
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
aYG(){var x,w,v,u
if(this.r>0)return!1
for(x=this.as,w=this.at,v=0;v<x;++v){u=w[v].a
if(u[1].f>1)return!1
if(u[2].f>1)return!1
if(u[3].f>1)return!1}return!0},
aQK(d){var x,w,v,u,t,s,r=this,q=r.f,p=d-q
if(p<=0)return
x=r.c
r.a9l(p,x.a*q)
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
aOh(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=o.e,m=D.i.fS(n,d),l=D.i.ah(n,d),k=o.ad5(l,m),j=o.e,i=d*e,h=d*f,g=o.x
n=o.b
while(!0){x=n.b
if(!(!(x.d>=x.c&&n.a>=64)&&j<h))break
if((l&g)>>>0===0){w=o.H9(o.Q,o.z,o.y,l,m)
k=o.at[w]}if(n.a>=32)n.zH()
x=k.a
v=x[0].y9(n)
if(v<256){x=o.CW
x===$&&C.a()
x.$flags&2&&C.I(x)
x[j]=v;++j;++l
if(l>=d){++m
if(D.i.ah(m,16)===0)o.XD(m)
l=0}}else if(v<280){u=o.NC(v-256)
t=x[4].y9(n)
if(n.a>=32)n.zH()
s=o.agW(d,o.NC(t))
if(j>=s&&i-j>=u)for(x=o.CW,r=0;r<u;++r){x===$&&C.a()
q=j+r
p=x[q-s]
x.$flags&2&&C.I(x)
x[q]=p}else{o.e=j
return!0}j+=u
l+=u
for(;l>=d;){l-=d;++m
if(D.i.ah(m,16)===0)o.XD(m)}if(j<h&&(l&g)>>>0!==0){w=o.H9(o.Q,o.z,o.y,l,m)
k=o.at[w]}}else return!1}o.XD(m)
o.e=j
return!0},
XD(d){var x,w,v,u=this,t=u.f,s=d-t,r=u.CW
r===$&&C.a()
x=A.dd(r,!1,null,u.c.a*t)
if(s>0){w=u.f
t=u.cy
t.toString
r=u.db
r.toString
v=A.dd(t,!1,null,r*w)
u.ax[0].bd5(w,w+s,x,v)}u.f=d},
b3k(d){var x,w,v,u,t,s=this,r=s.c,q=r.a,p=s.f,o=d-p
if(o<=0)return
s.a9l(o,q*p)
q=s.cx
q.toString
x=s.f
w=q
v=0
for(;v<o;++v,++x)for(u=0;u<r.a;++u,++w){t=s.ch[w]
q=s.d.a
if(q!=null)q.k_(u,x,t>>>16&255,t>>>8&255,t&255,t>>>24&255)}s.f=d},
a9l(d,e){var x,w,v,u=this,t=u.ax,s=t.length,r=u.c.a,q=u.f,p=q+d,o=u.cx
o.toString
x=u.ch
x.toString
D.cs.dX(x,o,o+r*d,x,e)
for(w=e;v=s-1,s>0;w=o,s=v){r=t[v]
x=u.ch
x.toString
r.bkC(q,p,x,w,x,o)}},
b44(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=1
if(g&&l.b.iK(1)!==0){x=l.b.iK(3)+2
w=A.ES(d,x)
v=A.ES(e,x)
u=w*v
t=l.GP(w,v,!1)
l.y=x
for(s=0;s<u;++s){r=t[s]>>>8&65535
t.$flags&2&&C.I(t)
t[s]=r
if(r>=k)k=r+1}}else t=null
q=J.kg(k,y.f)
for(p=0;p<k;++p)q[p]=A.d3l()
for(o=f>0,s=0;s<k;++s)for(n=0;n<5;++n){m=B.b8A[n]
if(n===0&&o)m+=D.i.ei(1,f)
if(!l.b42(m,q[s].a[n]))return!1}l.Q=t
l.as=k
l.at=q
return!0},
b42(d,e){var x,w,v,u,t,s,r,q,p,o=this.b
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
u[1]=x}s=e.bcj(u,v,w,d,t)}else{r=new Int32Array(19)
q=o.iK(4)+4
if(q>19)return!1
u=new Int32Array(d)
for(p=0;p<q;++p)r[B.bc7[p]]=o.iK(3)
s=this.b43(r,d,u)
if(s)s=e.amK(u,d)}return s},
b43(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.cIT()
if(!j.amK(d,19))return!1
x=this.b
if(x.iK(1)!==0){w=2+x.iK(2+2*x.iK(3))
if(w>e)return!1}else w=e
for(v=f.$flags|0,u=0,t=8;u<e;w=s){s=w-1
if(w===0)break
if(x.a>=32)x.zH()
r=j.y9(x)
if(r<16){q=u+1
v&2&&C.I(f)
f[u]=r
if(r!==0)t=r
u=q}else{p=r-16
o=B.aI6[p]
n=B.aNM[p]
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
agW(d,e){var x,w
if(e>120)return e-120
else{x=B.b8X[e-1]
w=(x>>>4)*d+(8-(x&15))
return w>=1?w:1}},
aQE(d,e){var x,w,v,u,t,s,r=D.i.ei(1,D.i.ij(8,e.e)),q=new Uint32Array(r),p=e.d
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
H9(d,e,f,g,h){if(f===0)return 0
d.toString
return d[e*D.i.Y(h,f)+D.i.Y(g,f)]},
ad5(d,e){var x=this,w=x.H9(x.Q,x.z,x.y,d,e)
return x.at[w]}}
A.anu.prototype={
bhM(d){return this.aQK(d)}}
A.axi.prototype={
asQ(){var x,w,v=this.a
if(v<32){x=this.c
w=D.i.fU(x[0],v)+((x[1]&B.zs[v])>>>0)*(B.zs[32-v]+1)}else{x=this.c
w=v===32?x[1]:D.i.fU(x[1],v-32)}return w},
iK(d){var x,w=this,v=w.b
if(!(v.d>=v.c&&w.a>=64)&&d<25){v=w.asQ()
x=B.zs[d]
w.a+=d
w.zH()
return(v&x)>>>0}else throw C.t(A.cn("Not enough data in input."))},
zH(){var x,w,v,u=this,t=u.b,s=u.c,r=s.$flags|0,q=t.c
while(!0){if(!(u.a>=8&&t.d<q))break
x=J.K(t.a,t.d++)
w=s[0]
v=s[1]
r&2&&C.I(s)
s[0]=(w>>>8)+(v&255)*16777216
s[1]=v>>>8
s[1]=(s[1]|x*16777216)>>>0
u.a-=8}}}
A.bsb.prototype={}
A.M5.prototype={
J(){return"VP8LImageTransformType."+this.b}}
A.axj.prototype={
bkC(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
switch(t.a.a){case 2:t.bbi(h,i,i+(e-d)*s)
break
case 0:t.boi(d,e,h,i)
if(e!==t.c){x=i-s
D.cs.dX(h,x,x+s,f,i+(e-d-1)*s)}break
case 1:t.bd6(d,e,h,i)
break
case 3:if(g===i&&t.e>0){w=e-d
v=w*A.ES(s,t.e)
u=i+w*s-v
D.cs.dX(h,u,u+v,f,i)
t.anm(d,e,f,u,h,i)}else t.anm(d,e,f,g,h,i)
break}},
bd5(d,e,f,g){var x,w,v,u,t,s,r=this.e,q=D.i.ij(8,r),p=this.b,o=this.d
if(q<8){x=D.i.ei(1,r)-1
w=D.i.ei(1,q)-1
for(v=d;v<e;++v)for(u=0,t=0;t<p;++t){if((t&x)>>>0===0){u=J.K(f.a,f.d);++f.d}r=o[(u&w)>>>0]
J.cf(g.a,g.d,r>>>8&255);++g.d
u=D.i.Y(u,q)}}else for(v=d;v<e;++v)for(t=0;t<p;++t){s=J.K(f.a,f.d);++f.d
r=o[s]
J.cf(g.a,g.d,r>>>8&255);++g.d}},
anm(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=this.e,o=D.i.ij(8,p),n=this.b,m=this.d
if(o<8){x=D.i.ei(1,p)-1
w=D.i.ei(1,o)-1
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
bd6(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b,e=g.e,d=D.i.ei(1,e)-1,a0=A.ES(f,e),a1=D.i.Y(a2,g.e)*a0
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
p=$.qA()
n=p[0]
o[0]=q
m=p[0]
l=$.aRd()
l.$flags&2&&C.I(l)
l[0]=n*m
k=$.cwB()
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
boi(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
if(d===0){A.bsc(f,g,4278190080)
for(x=1;x<n;++x){w=g+x
A.bsc(f,w,f[w-1])}g+=n;++d}w=o.e
v=D.i.ei(1,w)-1
u=A.ES(n,w)
t=D.i.Y(d,o.e)*u
for(s=d;s<e;){A.bsc(f,g,f[g-n])
r=t+1
q=$.cNB[o.d[t]>>>8&15]
for(x=1;x<n;++x){if((x&v)>>>0===0){p=r+1
q=$.cNB[o.d[r]>>>8&15]
r=p}w=g+x
A.bsc(f,w,q.$3(f,f[w-1],w-n))}g+=n;++s
if((s&v)>>>0===0)t+=u}},
bbi(d,e,f){var x,w,v,u
for(x=d.$flags|0;e<f;e=u){w=d[e]
v=w>>>8&255
u=e+1
x&2&&C.I(d)
d[e]=(w&4278255360|(w&16711935)+(v<<16|v)&16711935)>>>0}}}
A.bsZ.prototype={
ge5(){var x=this,w=x.d
if(w>1||x.e>=4||x.f>1||x.r!==0)return!1
return!0},
Je(d,e,f,g){var x,w,v,u,t,s,r=this
if(!r.ge5())return!1
x=B.bka[r.e]
if(r.d===0){w=r.b
v=e*w
u=r.a
D.T.dX(g,v,f*w,u.a,u.d-u.b+v)}else{w=e+f
u=r.x
u===$&&C.a()
u.cy=g
t=u.c
if(r.y)w=u.aOh(t.a,t.b,w)
else{s=u.ch
s.toString
u=u.Xa(s,t.a,t.b,w,u.gbhL())
w=u}if(!w)return!1}if(x!=null){w=r.b
x.$6(w,r.c,w,e,f,g)}if(r.f===1)if(!r.aP4(g,r.b,r.c,e,f))return!1
if(e+f===r.c)r.w=!0
return!0},
aP4(d,e,f,g,h){if(e<=0||f<=0||g<0||h<0||g+h>f)return!1
return!0}}
A.a63.prototype={
aJq(d,e){var x=this,w=d.cu()
x.r=0
x.f=(w&1)!==0
x.w=d.d-d.b
x.x=e-16}}
A.anv.prototype={}
A.amI.prototype={
a0m(d){var x,w=this
if(d===0)return!1
x=(d<<1>>>0)-1
w.e=x
x=new Int32Array(x<<1>>>0)
w.d=x
x[1]=-1
w.f=1
D.T.is(w.a,0,128,255)
return!0},
amK(d,e){var x,w,v,u,t,s=this
for(x=0,w=0,v=0;v<e;++v)if(d[v]>0){++x
w=v}if(!s.a0m(x))return!1
if(x===1){if(w<0||w>=e)return!1
return s.Wg(w,0,0)}u=new Int32Array(e)
if(!s.aXS(d,e,u))return!1
for(v=0;v<e;++v){t=d[v]
if(t>0)if(!s.Wg(v,u[v],t))return!1}return s.f===s.e},
bcj(d,e,f,g,h){var x,w,v,u=this
if(!u.a0m(h))return!1
for(x=0;x<h;++x){w=e[x]
if(w!==-1){v=f[x]
if(v>=g)return u.f===u.e
if(!u.Wg(v,w,d[x]))return u.f===u.e}}return u.f===u.e},
y9(d){var x,w,v=this,u=d.asQ(),t=d.a,s=u&127,r=v.a[s]
if(r<=7){d.a=t+r
return v.b[s]}x=v.c[s]
t+=7
u=u>>>7
do{w=v.d
w===$&&C.a()
x=x+w[(x<<1>>>0)+1]+(u&1)
u=u>>>1;++t}while(v.ag4(x))
d.a=t
return v.d[x<<1>>>0]},
Wg(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(f<=7){x=l.ai2(e,f)
for(w=D.i.eD(1,7-f),v=l.b,u=v.$flags|0,t=l.a,s=t.$flags|0,r=0;r<w;++r){q=(x|D.i.eD(r,f))>>>0
u&2&&C.I(v)
v[q]=d
s&2&&C.I(t)
t[q]=f}}else x=l.ai2(D.i.n8(e,f-7),7)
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
o+=t[s]+(D.i.n8(e,n)&1);--p
if(p===0){v&2&&C.I(w)
w[x]=o}}if(l.b_J(o))l.b_K(o,0)
else if(l.ag4(o))return!1
w=l.d
w===$&&C.a()
w.$flags&2&&C.I(w)
w[o<<1>>>0]=d
return!0},
ai2(d,e){return D.i.fU((B.Ub[d&15]<<4|B.Ub[D.i.Y(d,4)])>>>0,8-e)},
b_K(d,e){var x=this.d
x===$&&C.a()
x.$flags&2&&C.I(x)
x[(d<<1>>>0)+1]=e},
ag4(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]!==0},
b_J(d){var x=this.d
x===$&&C.a()
return x[(d<<1>>>0)+1]<0},
aXS(d,e,f){var x,w,v,u,t,s,r,q,p=new Int32Array(16),o=new Int32Array(16)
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
A.a_c.prototype={
h(d,e){return this.a[e]}}
A.Tq.prototype={
J(){return"WebPFormat."+this.b}}
A.axF.prototype={
gc0(d){return this.a},
gbw(d){return this.b}}
A.anw.prototype={}
A.axE.prototype={
ER(d){var x=A.dd(d,!1,null,0)
this.b=x
if(!this.ad1(x))return!1
return!0},
kh(d){var x,w=this,v=null,u=A.dd(d,!1,v,0)
w.b=u
if(!w.ad1(u))return v
u=new A.anw(B.oa,C.b([],y.J))
w.a=u
x=w.b
x.toString
if(!w.alK(x,u))return v
u=w.a
switch(u.f.a){case 3:u.as=u.z.length
return u
case 2:x=w.b
x.toString
x.d=u.ay
if(!A.cB4(x,u).Jf())return v
u=w.a
u.as=u.z.length
return u
case 1:x=w.b
x.toString
x.d=u.ay
if(!A.cB2(x,u).Jf())return v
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
return t.abr(s.z3(x,w),d)}w=x.f
if(w===B.v2){u=s.z3(x.ch,x.ay)
s=t.a
s.toString
return A.cB4(u,s).nl(0)}else if(w===B.D_){u=s.z3(x.ch,x.ay)
s=t.a
s.toString
return A.cB2(u,s).nl(0)}return null},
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
r=t.god()
q=t.a
q=q==null?o:q.gdu()
if(q==null)q=B.aJ
v=A.is(o,o,q,t.y,B.bQ,x,o,0,r,o,B.aJ,s,!1)
w=v}else{w=A.D8(w,!1,!1)
x=f.f
x===$&&C.a()
if(x){x=w.a
if(x!=null)x.mK(0,o)}}A.cCI(w,t,B.vT,o,o,f.a,f.b,o,o,o,o)
v.mG(w)}return v},
abr(d,e){var x,w,v,u=null,t=C.b([],y.J),s=new A.anw(B.oa,t)
if(!this.alK(d,s))return u
if(s.f===B.oa)return u
s.as=this.a.as
if(s.e){x=t.length
if(e>=x)return u
w=t[e]
t=w.x
t===$&&C.a()
x=w.w
x===$&&C.a()
return this.abr(d.z3(t,x),e)}else{v=d.z3(s.ch,s.ay)
t=s.f
if(t===B.v2)return A.cB4(v,s).nl(0)
else if(t===B.D_)return A.cB2(v,s).nl(0)}return u},
ad1(d){if(d.iM(4)!=="RIFF")return!1
d.ae()
if(d.iM(4)!=="WEBP")return!1
return!0},
alK(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l
for(x=d.c,w=d.b;d.d<x;){v=d.iM(4)
u=d.ae()
t=u+1>>>1<<1>>>0
s=d.d
r=s-w
switch(v){case"VP8X":if(!this.aSH(d,e))return!1
break
case"VP8 ":e.ay=r
e.ch=u
e.f=B.D_
break
case"VP8L":e.ay=r
e.ch=u
e.f=B.v2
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
case"ANIM":e.f=B.c2g
n=d.ae()
s=new Uint8Array(4)
s[0]=n>>>8&255
s[1]=n>>>16&255
s[2]=n>>>24&255
s[3]=n&255
e.c=new A.GO(s)
d.au()
break
case"ANMF":if(!this.aRE(d,e,u))return!1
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
return e.f!==B.oa},
aSH(d,e){var x,w,v,u,t=d.cu()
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
aRE(d,e,f){var x,w=d.qm(),v=d.qm()
d.qm()
d.qm()
x=new A.anv(w*2,v*2,d.qm())
x.aJq(d,f)
if(x.r!==0)return!1
e.z.push(x)
return!0}}
A.b5c.prototype={
J(){return"IccProfileCompression."+this.b}}
A.a_s.prototype={
bdf(){var x,w=this
if(w.b===B.y1)return w.c
x=B.wh.apc(w.c,null)
w.c=x
w.b=B.y1
return x}}
A.alR.prototype={
J(){return"FrameType."+this.b}}
A.nu.prototype={
gjb(){var x=this.x
return x===$?this.x=C.b([],y.g):x},
aIT(d,e,f,g){var x,w,v,u=this,t=d.gdu(),s=d.god(),r=d.a
u.abb(g,e,t,s,r==null?null:r.geK())
t=d.b
if(t!=null)u.b=C.jj(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=C.jj(t,s,s)}u.gjb().push(u)
if(!f){x=d.gjb().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.mG(A.PS((v===$?d.x=C.b([],t):v)[w],e,!1,g))}}},
aIR(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=C.jj(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=C.jj(s,x,x)}t.gjb().push(t)
if(!e&&d.gjb().length>1){w=d.gjb().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.mG(A.D8((u===$?d.x=C.b([],s):u)[v],!1,!1))}}},
aIS(d,e,f,g,h,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this
i.gjb().push(i)
if(a6>4)throw C.t(A.cn("An Image can only have 1-4 channels."))
if(a6===3)a7=E.wn
else if(a6===4)a7=E.wm
else{x=a6===1?E.ES:E.ER
a7=x}if(a6===1)a7=E.ES
else if(a6===2)a7=E.ER
else if(a6===3){if(a7!==E.wn&&a7!==E.EQ)a7=E.wn}else if(a6===4)if(a7!==E.EN&&a7!==E.wm&&a7!==E.EO&&a7!==E.EP)a7=E.wm
i.aeM(b2,a3,g,h,a4,a6,a8,a9,!1)
x=i.a
if(x==null)return
w=J.il(x.gal(x))
v=J.dW(e,f,null)
if(h===B.eP)b0=D.k.ht(b2*a6/8)
else if(h===B.fc){x=D.k.ht(b2*a6/4)
b0=x}else{x=b2*a6
if(h===B.fd)x=D.k.ht(x/2)
else{u=E.bEm.h(0,h)
u.toString
u=x*u
x=u}b0=x}t=i.a.gpd()
s=Math.min(b0,t)
for(r=0,q=0,p=0;p<a3;++p,q+=b0,r=o){o=r+t
D.T.hp(w,r,o,C.ax0(v,q,q+s))}if(a6===3&&a7===E.EQ)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaC(n)
n.saC(0,n.gaN(n))
n.saN(0,m)}else{x=a6===4
if(x&&a7===E.EO)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
n.saC(0,n.gaL(n))
n.saM(k)
n.saN(0,l)
n.saL(0,m)}else if(x&&a7===E.EP)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
n.saC(0,n.gaL(n))
n.saM(m)
n.saN(0,l)
n.saL(0,k)}else if(x&&a7===E.EN)for(x=i.a,x=x.ga9(x);x.v();){n=x.gP(x)
m=n.gaC(n)
l=n.gaM()
k=n.gaN(n)
j=n.gaL(n)
n.saC(0,k)
n.saM(l)
n.saN(0,m)
n.saL(0,j)}}},
mG(d){var x=this
if(d==null)d=A.D8(x,!0,!0)
d.z=x.gjb().length
if(D.f.gaI(x.gjb())!==d)x.gjb().push(d)
return d},
Dk(){return this.mG(null)},
aeM(d,e,f,g,h,i,j,k,l){var x,w=this
w.c=h
if(f!=null)w.e=A.Zc(f)
x=!1
if(j==null)if(l)x=w.gdu()===B.eP||w.gdu()===B.fc||w.gdu()===B.fd||w.gdu()===B.aJ||w.gdu()===B.cR
w.abb(d,e,g,i,x?w.aNN(g,k,i):j)},
abb(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.k.ht(d*g/8)
w=new A.PX($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/8)
w=new A.PX($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.k.ht(d*(g<<1>>>0)/8)
w=new A.PZ($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/4)
w=new A.PZ($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.k.ht(d*1.5):D.k.ht(d/2)
w=new A.Q0($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.k.ht(d/2)
w=new A.Q0($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:if(h==null)v.a=A.cJa(d,e,g)
else v.a=new A.Q1(new Uint8Array(d*e),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.PY(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.PY(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=A.d3W(d,e,g)
break
case 6:v.a=new A.a_B(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.a_z(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.a_A(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=A.d3U(d,e,g)
break
case 10:v.a=A.d3V(d,e,g)
break
case 11:v.a=new A.a_y(new Float64Array(d*e*4*g),d,e,g)
break}},
j(d){var x=this
return"Image("+x.gc0(0)+", "+x.gbw(0)+", "+x.gdu().b+", "+x.god()+")"},
gc0(d){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbw(d){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gdu(){var x=this.a
x=x==null?null:x.gdu()
return x==null?B.aJ:x},
gtx(){var x=this.e
return x==null?this.e=new A.Ph(C.O(y.N,y.P)):x},
aAY(d,e){var x=this,w=x.b;(w==null?x.b=C.O(y.N,y.I):w).m(0,d,e)
if(x.b.a===0)x.b=null},
ga9(d){var x=this.a
return x.ga9(x)},
gal(d){var x=this.a
x=x==null?null:x.gal(x)
if(x==null)x=D.T.gal(new Uint8Array(0))
return x},
h8(){var x=this.a
x=x==null?null:J.il(x.gal(x))
return x==null?J.il(this.gal(0)):x},
god(){var x=this.a
x=x==null?null:x.geK()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gp5(){var x=this.a
return(x==null?null:x.geK())!=null},
glZ(){var x=this.a
x=x==null?null:x.glZ()
return x==null?0:x},
ar5(d,e){return d>=0&&e>=0&&d<this.gc0(0)&&e<this.gbw(0)},
n4(d,e,f,g){var x=this.a
x=x==null?null:x.n4(d,e,f,g)
if(x==null)x=new A.zc(new Uint8Array(0))
return x},
dW(d,e,f){var x=this.a
x=x==null?null:x.dW(d,e,f)
return x==null?new A.fk():x},
n6(d,e){return this.dW(d,e,null)},
jY(d,e){if(d<0||d>=this.gc0(0)||e<0||e>=this.gbw(0))return new A.fk()
return this.dW(d,e,null)},
azO(d,e,f){switch(f.a){case 0:return this.jY(D.k.F(d),D.k.F(e))
case 1:case 3:return this.azP(d,e)
case 2:return this.azN(d,e)}},
azP(d,e){var x,w,v,u,t,s,r=this,q=D.k.F(d),p=q-(d>=0?0:1),o=p+1
q=D.k.F(e)
x=q-(e>=0?0:1)
w=x+1
q=new A.b60(d-p,e-x)
v=r.jY(p,x)
u=w>=r.gbw(0)?v:r.jY(p,w)
t=o>=r.gc0(0)?v:r.jY(o,x)
s=o>=r.gc0(0)||w>=r.gbw(0)?v:r.jY(o,w)
return r.n4(q.$4(v.gaC(v),t.gaC(t),u.gaC(u),s.gaC(s)),q.$4(v.gaM(),t.gaM(),u.gaM(),s.gaM()),q.$4(v.gaN(v),t.gaN(t),u.gaN(u),s.gaN(s)),q.$4(v.gaL(v),t.gaL(t),u.gaL(u),s.gaL(s)))},
azN(d0,d1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=D.k.F(d0),c6=c5-(d0>=0?0:1),c7=c6-1,c8=c6+1,c9=c6+2
c5=D.k.F(d1)
x=c5-(d1>=0?0:1)
w=x-1
v=x+1
u=x+2
t=d0-c6
s=d1-x
c5=new A.b6_()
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
return c4.n4(D.k.F(c0),D.k.F(c1),D.k.F(c2),D.k.F(c3))},
uj(d,e,f){var x
if(y.C.b(f))if(f.geP(f).geK()!=null)if(this.gp5()){x=this.a
if(x!=null)x.eX(d,e,f.ge4(f),0,0)
return}x=this.a
if(x!=null)x.k_(d,e,f.gaC(f),f.gaM(),f.gaN(f),f.gaL(f))},
gcf(){var x=this.a
x=x==null?null:x.gcf()
return x==null?0:x},
mK(d,e){var x=this.a
return x==null?null:x.mK(0,e)},
aA(d){return this.mK(0,null)},
a1v(a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(a4==null)a4=a2.gdu()
if(a6==null)a6=a2.god()
x=B.a0v.h(0,a4)
w=!1
if(a4===a2.gdu())if(a6===a2.god()){v=a2.a
w=(v==null?a3:v.geK())==null}if(w)return A.D8(a2,!1,!1)
for(w=a2.gjb(),v=w.length,u=y.N,t=y.p,s=a3,r=0;r<w.length;w.length===v||(0,C.a2)(w),++r){q=w[r]
p=q.a
o=p==null
n=o?a3:p.a
if(n==null)n=0
p=o?a3:p.b
if(p==null)p=0
o=q.e
o=o==null?a3:A.Zc(o)
m=q.c
if(m==null)m=a3
else{l=m.a
k=m.b
m=m.c
m=new A.a_s(l,k,new Uint8Array(m.subarray(0,C.vN(0,a3,m.length))))}l=q.w
k=q.r
j=A.is(a3,o,a4,q.y,l,p,m,k,a6,a3,B.aJ,n,!1)
p=q.d
j.d=p!=null?C.jj(p,u,u):a3
if(s!=null)s.mG(j)
else s=j
p=j.a
i=p==null?a3:p.geK()
p=j.a
p=p==null?a3:p.geK()
h=p==null?a3:p.gdu()
if(h==null)h=a4
p=q.a
if(i!=null){g=C.O(t,t)
f=p==null?a3:p.dW(0,0,a3)
if(f==null)f=new A.fk()
for(p=j.a,p=p.ga9(p),e=a3,d=0;p.v();){a0=p.gP(p)
a1=A.cT4(D.k.eH(f.ghV()*255),D.k.eH(f.ghJ()*255),D.k.eH(f.ghR()*255),0)
if(g.aE(0,a1)){o=g.h(0,a1)
o.toString
a0.se4(0,o)}else{g.m(0,a1,d)
a0.se4(0,d)
e=A.qw(f,x,h,a6,e)
i.oo(d,e.gaC(e),e.gaM(),e.gaN(e));++d}f.v()}}else{f=p==null?a3:p.dW(0,0,a3)
if(f==null)f=new A.fk()
for(p=j.a,p=p.ga9(p);p.v();){A.qw(f,x,a3,a3,p.gP(p))
f.v()}}if(a5)break}s.toString
return s},
mL(d){return this.a1v(d,!1,null)},
a1t(d){return this.a1v(null,!1,d)},
bbv(d){var x,w,v,u
if(this.d==null){x=y.N
this.d=C.O(x,x)}for(x=new C.dj(d,d.r,d.e,C.F(d).i("dj<1>"));x.v();){w=x.d
v=this.d
v.toString
u=d.h(0,w)
u.toString
v.m(0,w,u)}},
aNN(d,e,f){var x,w=65536
switch(e.a){case 0:return null
case 1:return null
case 2:return null
case 3:x=d===B.cR?w:256
return new A.uS(new Uint8Array(x*f),x,f)
case 4:x=d===B.cR?w:256
return new A.arA(new Uint16Array(x*f),x,f)
case 5:x=d===B.cR?w:256
return new A.a1N(new Uint32Array(x*f),x,f)
case 6:x=d===B.cR?w:256
return new A.ary(new Int8Array(x*f),x,f)
case 7:x=d===B.cR?w:256
return new A.arw(new Int16Array(x*f),x,f)
case 8:x=d===B.cR?w:256
return new A.arx(new Int32Array(x*f),x,f)
case 9:x=d===B.cR?w:256
return new A.art(new Uint16Array(x*f),x,f)
case 10:x=d===B.cR?w:256
return new A.aru(new Float32Array(x*f),x,f)
case 11:x=d===B.cR?w:256
return new A.arv(new Float64Array(x*f),x,f)}}}
A.mL.prototype={
geK(){return null}}
A.PV.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Uint16Array(w.length)
else w=new Uint16Array(C.cE(w))
return new A.PV(w,x.a,x.b,x.c)},
gdu(){return B.hg},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gpd(){return this.a*this.c*2},
ga9(d){return A.czN(this)},
ol(d,e,f,g,h){return A.uX(A.czN(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gqb(){return!0},
n4(d,e,f,g){var x=new Uint16Array(4),w=new A.Oi(x)
x[0]=A.hp(d)
x[1]=A.hp(e)
x[2]=A.hp(f)
x[3]=A.hp(g)
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.K8)||f.d!==this)f=A.czN(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x=this.c,w=this.d,v=A.hp(f)
w.$flags&2&&C.I(w)
w[e*this.a*x+d*x]=v},
eX(d,e,f,g,h){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hp(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hp(g)
if(x>2)v[w+2]=A.hp(h)}},
k_(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hp(f)
v.$flags&2&&C.I(v)
v[w]=u
if(x>1){v[w+1]=A.hp(g)
if(x>2){v[w+2]=A.hp(h)
if(x>3)v[w+3]=A.hp(i)}}},
j(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){}}
A.PW.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Float32Array(w.length)
else w=new Float32Array(C.cE(w))
return new A.PW(w,x.a,x.b,x.c)},
gdu(){return B.hW},
gal(d){return D.ho.gal(this.d)},
glZ(){return 32},
ga9(d){return A.czO(this)},
ol(d,e,f,g,h){return A.uX(A.czO(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 1},
gpd(){return this.a*this.c*4},
gqb(){return!0},
n4(d,e,f,g){var x=new Float32Array(4),w=new A.Oj(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.K9)||f.d!==this)f=A.czO(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.a_y.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Float64Array(w.length)
else w=new Float64Array(C.cE(w))
return new A.a_y(w,x.a,x.b,x.c)},
gdu(){return B.iZ},
gal(d){return D.hp.gal(this.d)},
gA(d){return this.d.byteLength},
glZ(){return 64},
ga9(d){return A.czP(this)},
ol(d,e,f,g,h){return A.uX(A.czP(this),e,f,g,h)},
gcf(){return 1},
gpd(){return this.a*this.c*8},
gqb(){return!0},
n4(d,e,f,g){var x=new Float64Array(4),w=new A.Ok(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ka)||f.d!==this)f=A.czP(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.a_z.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Int16Array(w.length)
else w=new Int16Array(C.cE(w))
return new A.a_z(w,x.a,x.b,x.c)},
gdu(){return B.j0},
gal(d){return D.jw.gal(this.d)},
ga9(d){return A.czQ(this)},
ol(d,e,f,g,h){return A.uX(A.czQ(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 32767},
gqb(){return!0},
glZ(){return 16},
gpd(){return this.a*this.c*2},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int16Array(4),s=new A.Ol(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kb)||f.d!==this)f=A.czQ(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.a_A.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Int32Array(w.length)
else w=new Int32Array(C.cE(w))
return new A.a_A(w,x.a,x.b,x.c)},
gdu(){return B.j1},
gal(d){return D.de.gal(this.d)},
glZ(){return 32},
gpd(){return this.a*this.c*4},
ga9(d){return A.czR(this)},
ol(d,e,f,g,h){return A.uX(A.czR(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 2147483647},
gqb(){return!0},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int32Array(4),s=new A.Om(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kc)||f.d!==this)f=A.czR(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.a_B.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Int8Array(w.length)
else w=new Int8Array(C.cE(w))
return new A.a_B(w,x.a,x.b,x.c)},
gdu(){return B.j_},
gal(d){return D.jx.gal(this.d)},
gpd(){return this.a*this.c},
ga9(d){return A.czS(this)},
ol(d,e,f,g,h){return A.uX(A.czS(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){return 127},
gqb(){return!0},
glZ(){return 8},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Int8Array(4),s=new A.On(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kd)||f.d!==this)f=A.czS(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.PX.prototype={
bro(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pO(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cE(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.PX(v,w.e,x,w.a,w.b,w.c)},
gdu(){return B.eP},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?1:x},
gqb(){return!1},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
glZ(){return 1},
ga9(d){return A.a2c(this)},
ol(d,e,f,g,h){return A.uX(A.a2c(this),e,f,g,h)},
n4(d,e,f,g){var x=new A.Op(4,0)
x.hK(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ke)||f.f!==this)f=A.a2c(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2c(w):x).h0(0,d,e)
w.r.k6(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2c(w):x).h0(0,d,e)
w.r.k0(f,g,h)},
k_(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2c(w):x).h0(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
gpd(){return this.e},
geK(){return this.f}}
A.PY.prototype={
pO(d,e){var x,w=this,v=w.d
if(e)v=new Uint16Array(v.length)
else v=new Uint16Array(C.cE(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.PY(v,x,w.a,w.b,w.c)},
gdu(){return B.cR},
gal(d){return D.dx.gal(this.d)},
glZ(){return 16},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?65535:x},
gpd(){return this.a*this.c*2},
ga9(d){return A.czT(this)},
ol(d,e,f,g,h){return A.uX(A.czT(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqb(){return!0},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint16Array(4),s=new A.Oq(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kf)||f.d!==this)f=A.czT(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.PZ.prototype={
brp(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pO(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cE(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.PZ(v,w.e,x,w.a,w.b,w.c)},
gdu(){return B.fc},
glZ(){return 2},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a2d(this)},
ol(d,e,f,g,h){return A.uX(A.a2d(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?3:x},
gqb(){return!1},
n4(d,e,f,g){var x=new A.Or(4,0)
x.hK(D.k.F(d),D.k.F(e),D.k.F(f),D.k.F(g))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kg)||f.f!==this)f=A.a2d(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2d(w):x).h0(0,d,e)
w.r.k7(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2d(w):x).h0(0,d,e)
w.r.k0(f,g,h)},
k_(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2d(w):x).h0(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
gpd(){return this.e},
geK(){return this.f}}
A.Q_.prototype={
pO(d,e){var x=this,w=x.d
if(e)w=new Uint32Array(w.length)
else w=new Uint32Array(C.cE(w))
return new A.Q_(w,x.a,x.b,x.c)},
gdu(){return B.hX},
gal(d){return D.cs.gal(this.d)},
gpd(){return this.a*this.c*4},
glZ(){return 32},
gcf(){return 4294967295},
ga9(d){return A.czU(this)},
ol(d,e,f,g,h){return A.uX(A.czU(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gqb(){return!0},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new Uint32Array(4),s=new A.Os(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kh)||f.d!==this)f=A.czU(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
A.Q0.prototype={
brq(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&C.cl()
this.d=x},
pO(d,e){var x,w=this,v=w.d
if(e){v===$&&C.a()
v=new Uint8Array(v.length)}else{v===$&&C.a()
v=new Uint8Array(C.cE(v))}x=w.f
x=x==null?null:x.ea(0)
return new A.Q0(v,w.e,x,w.a,w.b,w.c)},
gdu(){return B.fd},
gal(d){var x=this.d
x===$&&C.a()
return D.T.gal(x)},
ga9(d){return A.a2e(this)},
ol(d,e,f,g,h){return A.uX(A.a2e(this),e,f,g,h)},
gA(d){var x=this.d
x===$&&C.a()
return x.byteLength},
gcf(){var x=this.f
x=x==null?null:x.gcf()
return x==null?15:x},
gqb(){return!1},
glZ(){return 4},
n4(d,e,f,g){var x=D.k.F(d),w=D.k.F(e),v=D.k.F(f),u=D.k.F(g),t=new A.Ot(4,new Uint8Array(2))
t.hK(x,w,v,u)
x=t
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Ki)||f.e!==this)f=A.a2e(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
lO(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2e(w):x).h0(0,d,e)
w.r.k8(0,f)},
eX(d,e,f,g,h){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2e(w):x).h0(0,d,e)
w.r.k0(f,g,h)},
k_(d,e,f,g,h,i){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.a2e(w):x).h0(0,d,e)
w.r.hK(f,g,h,i)},
j(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
mK(d,e){},
gpd(){return this.e},
geK(){return this.f}}
A.Q1.prototype={
pO(d,e){var x,w=this,v=w.d
if(e)v=new Uint8Array(v.length)
else v=new Uint8Array(C.cE(v))
x=w.e
x=x==null?null:x.ea(0)
return new A.Q1(v,x,w.a,w.b,w.c)},
gdu(){return B.aJ},
gal(d){return D.T.gal(this.d)},
gpd(){return this.a*this.c},
glZ(){return 8},
ga9(d){return A.bg5(this)},
ol(d,e,f,g,h){return A.uX(A.bg5(this),e,f,g,h)},
gA(d){return this.d.byteLength},
gcf(){var x=this.e
x=x==null?null:x.gcf()
return x==null?255:x},
gqb(){return!1},
n4(d,e,f,g){var x=A.d_N(D.k.F(D.k.ao(d,0,255)),D.k.F(D.k.ao(e,0,255)),D.k.F(D.k.ao(f,0,255)),D.k.F(D.k.ao(g,0,255)))
return x},
dW(d,e,f){if(f==null||!(f instanceof A.Kj)||f.d!==this)f=A.bg5(this)
f.h0(0,d,e)
return f},
n6(d,e){return this.dW(d,e,null)},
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
mK(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e==null?l:A.qw(e,l,B.aJ,l,l),j=m.c
if(j===1){x=k==null?0:D.i.ao(C.c8(k.gaC(k)),0,255)
j=m.d
D.T.is(j,0,j.length,x)}else if(j===2){j=k==null
x=j?0:D.i.ao(C.c8(k.gaC(k)),0,255)
w=j?0:D.i.ao(C.c8(k.gaM()),0,255)
v=J.cFu(D.T.gal(m.d),0,null)
D.dx.is(v,0,v.length,(w<<8|x)>>>0)}else if(j===4){j=k==null
x=j?0:D.i.ao(C.c8(k.gaC(k)),0,255)
w=j?0:D.i.ao(C.c8(k.gaM()),0,255)
u=j?0:D.i.ao(C.c8(k.gaN(k)),0,255)
t=j?0:D.i.ao(C.c8(k.gaL(k)),0,255)
s=J.pj(D.T.gal(m.d),0,null)
D.cs.is(s,0,s.length,(t<<24|u<<16|w<<8|x)>>>0)}else{j=k==null
x=j?0:D.i.ao(C.c8(k.gaC(k)),0,255)
w=j?0:D.i.ao(C.c8(k.gaM()),0,255)
u=j?0:D.i.ao(C.c8(k.gaN(k)),0,255)
for(r=A.bg5(m),j=r.d,q=j.c>0,j=j.d,p=j.$flags|0;r.v();){if(q){o=r.c
n=D.k.F(D.i.ao(x,0,255))
p&2&&C.I(j)
j[o]=n}r.saM(w)
r.saN(0,u)}}},
geK(){return this.e}}
A.anx.prototype={
J(){return"Interpolation."+this.b}}
A.bf_.prototype={}
A.art.prototype={
ea(d){return new A.art(new Uint16Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdu(){return B.hg},
gcf(){return 1},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=A.hp(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=A.hp(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=A.hp(f)
if(v>2)x[d+2]=A.hp(g)}},
oj(d,e,f){var x,w=this.b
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
nB(d){var x,w=this.b
if(w<4)return 0
w=this.c[d*w+3]
x=$.iq
return(x!=null?x:A.jc())[w]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.aru.prototype={
ea(d){return new A.aru(new Float32Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.ho.gal(this.c)},
gdu(){return B.hW},
gcf(){return 1},
ev(d,e,f,g){var x,w=this.b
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
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.arv.prototype={
ea(d){return new A.arv(new Float64Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.hp.gal(this.c)},
gdu(){return B.iZ},
gcf(){return 1},
ev(d,e,f,g){var x,w=this.b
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
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.arw.prototype={
ea(d){return new A.arw(new Int16Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.jw.gal(this.c)},
gdu(){return B.j0},
gcf(){return 32767},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.arx.prototype={
ea(d){return new A.arx(new Int32Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.de.gal(this.c)},
gdu(){return B.j1},
gcf(){return 2147483647},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.ary.prototype={
ea(d){return new A.ary(new Int8Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.jx.gal(this.c)},
gdu(){return B.j_},
gcf(){return 127},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.arA.prototype={
ea(d){return new A.arA(new Uint16Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.dx.gal(this.c)},
gdu(){return B.cR},
gcf(){return 65535},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.a1N.prototype={
ea(d){return new A.a1N(new Uint32Array(C.cE(this.c)),this.a,this.b)},
gal(d){return D.cs.gal(this.c)},
gdu(){return B.hX},
gcf(){return 4294967295},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
oj(d,e,f){var x=this.b
return f<x?this.c[e*x+f]:0},
ms(d){return this.c[d*this.b]},
mq(d){var x=this.b
if(x<2)return 0
return this.c[d*x+1]},
mp(d){var x=this.b
if(x<3)return 0
return this.c[d*x+2]},
nB(d){var x=this.b
if(x<4)return 0
return this.c[d*x+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.uS.prototype={
ea(d){return A.cKQ(this)},
gal(d){return D.T.gal(this.c)},
gdu(){return B.aJ},
gcf(){return 255},
ev(d,e,f,g){var x,w,v=this.b
if(f<v){x=this.c
w=D.i.F(g)
x.$flags&2&&C.I(x)
x[e*v+f]=w}},
oo(d,e,f,g){var x,w,v=this.b
d*=v
x=this.c
w=D.k.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.k.F(f)
if(v>2)x[d+2]=D.k.F(g)}},
M6(d,e,f,g,h){var x,w,v=this.b
d*=v
x=this.c
w=D.i.F(e)
x.$flags&2&&C.I(x)
x[d]=w
if(v>1){x[d+1]=D.i.F(f)
if(v>2){x[d+2]=D.i.F(g)
if(v>3)x[d+3]=D.i.F(h)}}},
oj(d,e,f){var x=this.b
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
nB(d){var x=this.b
if(x<4)return 255
d*=x
x=this.c
if(d>=x.length)return 0
return x[d+3]},
rS(d,e){return this.ev(0,d,0,e)},
rR(d,e){return this.ev(0,d,1,e)},
rQ(d,e){return this.ev(0,d,2,e)},
rP(d,e){return this.ev(0,d,3,e)}}
A.K8.prototype={
ea(d){var x=this
return new A.K8(x.a,x.b,x.c,x.d)},
gdu(){return B.hg},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gic(d){return this.a},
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
w=A.hp(f)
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
w=A.hp(e)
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
w=A.hp(d)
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
w=A.hp(e)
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
v=A.hp(x)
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
gje(){return A.k5(this)},
eq(d,e){var x=this
if(x.d.c>0){x.saC(0,e.gaC(e))
x.saM(e.gaM())
x.saN(0,e.gaN(e))
x.saL(0,e.gaL(e))}},
k0(d,e,f){var x,w,v=this,u=v.d,t=u.c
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K8){x=C.Z(u,C.F(u).i("C.E"))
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.K9.prototype={
ea(d){var x=this
return new A.K9(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gdu(){return B.hW},
gic(d){return this.a},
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.K9){x=C.Z(u,C.F(u).i("C.E"))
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Ka.prototype={
ea(d){var x=this
return new A.Ka(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 1},
gdu(){return B.iZ},
gic(d){return this.a},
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kb.prototype={
ea(d){var x=this
return new A.Kb(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 32767},
gdu(){return B.j0},
gic(d){return this.a},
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kc.prototype={
ea(d){var x=this
return new A.Kc(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 2147483647},
gdu(){return B.j1},
gic(d){return this.a},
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kd.prototype={
ea(d){var x=this
return new A.Kd(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 127},
gdu(){return B.j_},
gic(d){return this.a},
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.bg4.prototype={
v(){var x=this,w=x.a
if(w.gic(w)+1>x.d){w.h0(0,x.b,w.giy(w)+1)
return w.giy(w)<=x.e}return w.v()},
gP(d){return this.a}}
A.Ke.prototype={
ea(d){var x=this
return new A.Ke(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gcf(){return this.f.gcf()},
gdu(){return B.eP},
gic(d){return this.a},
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
Zs(d,e){var x,w=this.c,v=7-(this.d+e)
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
if(w>=x.length)return 0
return D.i.fU(x[w],v)&1},
oz(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Zs(0,d):0
else x=w.oj(0,this.Zs(0,0),d)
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
s=B.bas[w]
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oz(e)},
m(d,e,f){return this.k6(e,f)},
ge4(d){return this.Zs(0,0)},
se4(d,e){this.k6(0,e)},
gaC(d){return this.oz(0)},
saC(d,e){this.k6(0,e)},
gaM(){return this.oz(1)},
saM(d){this.k6(1,d)},
gaN(d){return this.oz(2)},
saN(d,e){this.k6(2,e)},
gaL(d){return this.oz(3)},
saL(d,e){this.k6(3,e)},
ghV(){return this.oz(0)/this.f.gcf()},
shV(d){this.k6(0,d*this.f.gcf())},
ghJ(){return this.oz(1)/this.f.gcf()},
shJ(d){this.k6(1,d*this.f.gcf())},
ghR(){return this.oz(2)/this.f.gcf()},
shR(d){this.k6(2,d*this.f.gcf())},
gi0(){return this.oz(3)/this.f.gcf()},
si0(d){this.k6(3,d*this.f.gcf())},
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ke){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oz(0)!==x.h(e,0))return!1
if(v>1){if(u.oz(1)!==x.h(e,1))return!1
if(v>2){if(u.oz(2)!==x.h(e,2))return!1
if(v>3)if(u.oz(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.f}}
A.Kf.prototype={
ea(d){var x=this
return new A.Kf(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gcf(){return this.d.gcf()},
gdu(){return B.cR},
gic(d){return this.a},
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
if(w!=null)x=w.oj(0,x.d[this.c],e)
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
else x=w.nB(x.d[this.c])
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kf){x=C.Z(u,C.F(u).i("C.E"))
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Kg.prototype={
ea(d){var x=this
return new A.Kg(x.a,x.b,x.c,x.d,x.e,x.f)},
gA(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.f.f},
gcf(){return this.f.gcf()},
gdu(){return B.fc},
gamG(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gic(d){return this.a},
giy(d){return this.b},
h0(d,e,f){var x,w,v,u=this
u.a=e
u.b=f
x=u.gamG()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gamG()
x.d=w&7
x.c=x.e+D.i.Y(w,3)}w=x.c
v=v.d
v===$&&C.a()
return w<v.length},
Zt(d,e){var x,w=this.c,v=6-(this.d+(e<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&C.a()
return D.i.fU(x[w],v)&3},
oA(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Zt(0,d):0
else x=w.oj(0,this.Zt(0,0),d)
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
s=B.aFA[D.i.Y(w,1)]
v=D.i.eD(t,w)
r=r.d
r.$flags&2&&C.I(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.oA(e)},
m(d,e,f){return this.k7(e,f)},
ge4(d){return this.Zt(0,0)},
se4(d,e){this.k7(0,e)},
gaC(d){return this.oA(0)},
saC(d,e){this.k7(0,e)},
gaM(){return this.oA(1)},
saM(d){this.k7(1,d)},
gaN(d){return this.oA(2)},
saN(d,e){this.k7(2,e)},
gaL(d){return this.oA(3)},
saL(d,e){this.k7(3,e)},
ghV(){return this.oA(0)/this.f.gcf()},
shV(d){this.k7(0,d*this.f.gcf())},
ghJ(){return this.oA(1)/this.f.gcf()},
shJ(d){this.k7(1,d*this.f.gcf())},
ghR(){return this.oA(2)/this.f.gcf()},
shR(d){this.k7(2,d*this.f.gcf())},
gi0(){return this.oA(3)/this.f.gcf()},
si0(d){this.k7(3,d*this.f.gcf())},
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.f}}
A.Kh.prototype={
ea(d){var x=this
return new A.Kh(x.a,x.b,x.c,x.d)},
gA(d){return this.d.c},
geK(){return null},
gcf(){return 4294967295},
gdu(){return B.hX},
gic(d){return this.a},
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
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kh){x=C.Z(u,C.F(u).i("C.E"))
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.Ki.prototype={
ea(d){var x=this
return new A.Ki(x.a,x.b,x.c,x.d,x.e)},
gA(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.e.f},
gcf(){return this.e.gcf()},
gdu(){return B.fd},
gic(d){return this.a},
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
Zu(d,e){var x,w=this.c,v=4-(this.d+(e<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&C.a()
return D.i.fU(x[w],v)&15},
oB(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Zu(0,d):0
else x=w.oj(0,this.Zu(0,0),d)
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
h(d,e){return this.oB(e)},
m(d,e,f){return this.k8(e,f)},
ge4(d){return this.Zu(0,0)},
se4(d,e){this.k8(0,e)},
gaC(d){return this.oB(0)},
saC(d,e){this.k8(0,e)},
gaM(){return this.oB(1)},
saM(d){this.k8(1,d)},
gaN(d){return this.oB(2)},
saN(d,e){this.k8(2,e)},
gaL(d){return this.oB(3)},
saL(d,e){this.k8(3,e)},
ghV(){return this.oB(0)/this.e.gcf()},
shV(d){this.k8(0,d*this.e.gcf())},
ghJ(){return this.oB(1)/this.e.gcf()},
shJ(d){this.k8(1,d*this.e.gcf())},
ghR(){return this.oB(2)/this.e.gcf()},
shR(d){this.k8(2,d*this.e.gcf())},
gi0(){return this.oB(3)/this.e.gcf()},
si0(d){this.k8(3,d*this.e.gcf())},
gje(){return A.k5(this)},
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Ki){x=C.Z(u,C.F(u).i("C.E"))
x=C.bb(x)
w=C.Z(e,C.F(e).i("C.E"))
return x===C.bb(w)}if(y.L.b(e)){v=u.e.c
x=J.ao(e)
if(x.gA(e)!==v)return!1
if(u.oB(0)!==x.h(e,0))return!1
if(v>1){if(u.oB(1)!==x.h(e,1))return!1
if(v>2){if(u.oB(2)!==x.h(e,2))return!1
if(v>3)if(u.oB(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=C.Z(this,C.F(this).i("C.E"))
return C.bb(x)},
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.e}}
A.Kj.prototype={
ea(d){var x=this
return new A.Kj(x.a,x.b,x.c,x.d)},
gA(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
geK(){return this.d.e},
gcf(){return this.d.gcf()},
gdu(){return B.aJ},
gic(d){return this.a},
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
if(w!=null)x=w.oj(0,x.d[this.c],e)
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
else w=v>3?w.d[x.c+3]:255}else w=v.nB(w.d[x.c])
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
gje(){return this.d.c===2?this.gaC(0):A.k5(this)},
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
ga9(d){return new A.iD(this)},
l(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.Kj){x=C.Z(u,C.F(u).i("C.E"))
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
mL(d){return A.qw(this,null,d,null,null)},
$iel:1,
$ieh:1,
geP(d){return this.d}}
A.fk.prototype={
ea(d){return new A.fk()},
geP(d){return $.cUX()},
gic(d){return 0},
giy(d){return 0},
gA(d){return 0},
gcf(){return 0},
gdu(){return B.aJ},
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
gje(){return 0},
eq(d,e){},
k0(d,e,f){},
hK(d,e,f,g){},
h0(d,e,f){},
gP(d){return this},
v(){return!1},
l(d,e){if(e==null)return!1
return e instanceof A.fk},
gu(d){return 0},
ga9(d){return new A.iD(this)},
mL(d){return this},
$iel:1,
$ieh:1}
A.b1O.prototype={
J(){return"FlipDirection."+this.b}}
A.a_C.prototype={
j(d){return"ImageException: "+this.a},
$icU:1}
A.mP.prototype={
gA(d){return this.c-this.d},
h(d,e){return J.K(this.a,this.d+e)},
m(d,e,f){J.cf(this.a,this.d+e,f)
return f},
qf(d,e,f,g){var x=this.a,w=J.ej(x),v=this.d+d
if(f instanceof A.mP)w.dX(x,v,v+e,f.a,f.d+g)
else w.dX(x,v,v+e,y.L.a(f),g)},
xZ(d,e,f){return this.qf(d,e,f,0)},
blT(d,e,f){var x=this.a,w=this.d+d
J.w0(x,w,w+e,f)},
VK(d,e,f){var x=this,w=f!=null?x.b+f:x.d
return A.dd(x.a,x.e,d,w+e)},
iB(d){return this.VK(d,0,null)},
z3(d,e){return this.VK(d,0,e)},
Mn(d,e){return this.VK(d,e,null)},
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
KU(){return this.iM(null)},
ata(d){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
s.push(u)
if(u===10||s.length>=d)return C.ie(s,0,null)}return C.ie(s,0,null)},
boO(){return this.ata(256)},
boP(){var x,w,v,u,t=this,s=C.b([],y.t)
for(x=t.c;w=t.d,w<x;){v=t.a
t.d=w+1
u=J.K(v,w)
if(u===0)return new C.Fy(!0).Cl(s,0,null,!0)
s.push(u)}return D.be.a1S(0,s,!0)},
au(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255
if(x.e)return w<<8|v
return v<<8|w},
qm(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255
if(x.e)return u|v<<8|w<<16
return w|v<<8|u<<16},
ae(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255
if(x.e)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
TP(){return A.doS(this.a4R())},
a4R(){var x=this,w=J.K(x.a,x.d++)&255,v=J.K(x.a,x.d++)&255,u=J.K(x.a,x.d++)&255,t=J.K(x.a,x.d++)&255,s=J.K(x.a,x.d++)&255,r=J.K(x.a,x.d++)&255,q=J.K(x.a,x.d++)&255,p=J.K(x.a,x.d++)&255
if(x.e)return(D.i.ei(w,56)|D.i.ei(v,48)|D.i.ei(u,40)|D.i.ei(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(D.i.ei(p,56)|D.i.ei(q,48)|D.i.ei(r,40)|D.i.ei(s,32)|t<<24|u<<16|v<<8|w)>>>0},
FB(d,e,f){var x,w=this,v=w.a
if(y.D.b(v))return w.au3(e,f)
x=w.b+w.d+e
return J.aRp(v,x,f<=0?w.c:x+f)},
dR(d){return this.FB(0,0,0)},
au3(d,e){var x,w=this,v=e==null?w.c-w.d-d:e,u=w.a
if(y.D.b(u))return J.dW(D.T.gal(u),u.byteOffset+w.d+d,v)
x=w.d+d
x=J.aRp(u,x,x+v)
return new Uint8Array(C.cE(x))},
h8(){return this.au3(0,null)},
La(){var x=this.a
if(y.D.b(x))return J.pj(D.T.gal(x),x.byteOffset+this.d,null)
return J.pj(D.T.gal(this.h8()),0,null)}}
A.are.prototype={
bd(d){var x,w,v=this
if(v.a===v.c.length)v.aQD()
x=v.c
w=v.a++
x.$flags&2&&C.I(x)
x[w]=d&255},
lj(d){var x,w,v,u,t=this,s=J.bU(d)
for(;x=t.a,w=x+s,v=t.c,u=v.length,w>u;)t.ack(w-u)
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
brg(d){var x,w=this,v=new Float32Array(1)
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
brh(d){var x,w=this,v=new Float64Array(1)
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
ack(d){var x,w,v,u
if(d!=null)x=d
else{w=this.c.length
x=w===0?8192:w*2}w=this.c
v=w.length
u=new Uint8Array(v+x)
D.T.hp(u,0,v,w)
this.c=u},
aQD(){return this.ack(null)},
gA(d){return this.a}}
A.RJ.prototype={
F(d){var x=this.b
return x===0?0:D.i.fS(this.a,x)},
rC(d){var x=this.b
return x===0?0:this.a/x},
l(d,e){if(e==null)return!1
return e instanceof A.RJ&&this.a===e.a&&this.b===e.b},
gu(d){return C.aB(this.a,this.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b,D.b)},
j(d){return""+this.a+"/"+this.b}}
var z=a.updateTypes(["~(mP)","y(rv,y,y)","y([y])","~(Du,x<y>)","~(y,y,y,y,y,dM)","~(i,qV)","~(y)","x<y>(x<y>{level:y?,windowBits:y})","~(y,kF)","Du(y)"])
A.b5i.prototype={
$2(d,e){var x=A.cJ0(e)
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.b5j.prototype={
$2(d,e){var x=e.ea(0)
this.a.a.m(0,d,x)
return x},
$S:z+8}
A.b5k.prototype={
$2(d,e){var x=A.cJ0(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+5}
A.aTz.prototype={
$4(d,e,f,g){var x,w,v=this,u=v.a
if(u.a<v.c){x=v.b.c&&v.d.ch!=null
w=v.e
if(x){x=v.d
w.hK(x.ch.ms(d),x.ch.mq(d),x.ch.mp(d),x.ch.nB(d))}else w.hK(d,e,f,g)
w.v();++u.a}},
$S:980}
A.b06.prototype={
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
$S:981}
A.b6L.prototype={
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
A.bgt.prototype={
$1(d){return d!==""},
$S:7}
A.bsh.prototype={
$2(d,e){return(d|e<<16)>>>0},
$S:114}
A.b60.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:982}
A.b6_.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:983};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_2u,v=a._static_1,u=a._instance_1u,t=a.installStaticTearOff
x(A.azS.prototype,"gbhh",0,1,null,["$3$level$windowBits","$1"],["ap9","r1"],7,0,0)
x(A.kF.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.zO.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.IA.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.wZ.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Iw.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.D7.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Iz.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Ix.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
x(A.Iy.prototype,"gvP",1,0,function(){return[0]},["$1","$0"],["iN","F"],2,0,0)
var s
w(s=A.anD.prototype,"gaOj","aOk",3)
w(s,"gaOm","aOn",3)
w(s,"gaOo","aOp",3)
w(s,"gaOd","aOe",3)
w(s,"gaOf","aOg",3)
v(A,"dpb","daM",0)
v(A,"dp4","daE",0)
v(A,"dp2","daC",0)
v(A,"dp9","daK",0)
v(A,"dpa","daL",0)
v(A,"dp8","daJ",0)
v(A,"dp7","daI",0)
v(A,"dp6","daH",0)
v(A,"dpd","daO",0)
v(A,"dpc","daN",0)
v(A,"dp5","daF",0)
v(A,"dp3","daD",0)
v(A,"dpo","daZ",0)
v(A,"dpm","daX",0)
v(A,"dpe","daP",0)
v(A,"dpg","daR",0)
v(A,"dpf","daQ",0)
v(A,"dph","daS",0)
v(A,"dpp","db_",0)
v(A,"dpn","daY",0)
v(A,"dpi","daT",0)
v(A,"dpj","daU",0)
v(A,"dpk","daV",0)
v(A,"dpl","daW",0)
u(A.a5V.prototype,"gb3j","b3k",6)
u(A.anu.prototype,"gbhL","bhM",6)
t(A,"cDO",3,null,["$3"],["db0"],1,0)
t(A,"dpq",3,null,["$3"],["db1"],1,0)
t(A,"dpv",3,null,["$3"],["db6"],1,0)
t(A,"dpw",3,null,["$3"],["db7"],1,0)
t(A,"dpx",3,null,["$3"],["db8"],1,0)
t(A,"dpy",3,null,["$3"],["db9"],1,0)
t(A,"dpz",3,null,["$3"],["dba"],1,0)
t(A,"dpA",3,null,["$3"],["dbb"],1,0)
t(A,"dpB",3,null,["$3"],["dbc"],1,0)
t(A,"dpC",3,null,["$3"],["dbd"],1,0)
t(A,"dpr",3,null,["$3"],["db2"],1,0)
t(A,"dps",3,null,["$3"],["db3"],1,0)
t(A,"dpt",3,null,["$3"],["db4"],1,0)
t(A,"dpu",3,null,["$3"],["db5"],1,0)
t(A,"dpI",6,null,["$6"],["dby"],4,0)
t(A,"dpJ",6,null,["$6"],["dbz"],4,0)
t(A,"dpH",6,null,["$6"],["dbx"],4,0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.v,[A.b53,A.btZ,A.bu_,A.aXJ,A.tJ,A.bRn,A.chV,A.b6a,A.btY,A.azS,A.b6h,A.be9,A.iD,A.uv,A.aDF,A.akG,A.qV,A.kF,A.aTA,A.Gr,A.aXv,A.aXr,A.akN,A.b04,A.akO,A.akP,A.akQ,A.Zj,A.aI0,A.a_5,A.a_6,A.am0,A.b5e,A.amZ,A.ahl,A.If,A.b6H,A.Du,A.b6J,A.Us,A.anC,A.b6N,A.b6O,A.anD,A.a2i,A.bgr,A.xG,A.Rz,A.bhc,A.Ry,A.bhe,A.asD,A.asG,A.a2z,A.a2y,A.RA,A.asK,A.tg,A.awE,A.bqM,A.awH,A.bqO,A.awI,A.bqP,A.b8u,A.bs4,A.a5U,A.bs5,A.bsa,A.bse,A.bsg,A.a5T,A.bsf,A.bs6,A.M4,A.axk,A.axm,A.axl,A.axn,A.a5V,A.axi,A.bsb,A.axj,A.bsZ,A.a63,A.amI,A.a_c,A.axF,A.a_s,A.bf_,A.bg4,A.a_C,A.mP,A.are,A.RJ])
w(A.cnb,A.btZ)
w(A.cnc,A.bu_)
x(C.hM,[A.TX,A.agm,A.aUQ,A.nq,A.ag4,A.nt,A.mG,A.Pl,A.HC,A.uk,A.PM,A.Rp,A.a2g,A.DZ,A.E_,A.v0,A.oU,A.LR,A.ld,A.tx,A.M5,A.Tq,A.b5c,A.alR,A.anx,A.b1O])
w(A.b6g,A.b6h)
w(A.arf,A.be9)
x(C.C,[A.Oi,A.Oj,A.Ok,A.Ol,A.Om,A.On,A.Op,A.Oq,A.Or,A.Os,A.Ot,A.zc,A.nu,A.mL,A.K8,A.K9,A.Ka,A.Kb,A.Kc,A.Kd,A.Ke,A.Kf,A.Kg,A.Kh,A.Ki,A.Kj,A.fk])
x(A.zc,[A.ahf,A.GO])
w(A.Ph,A.uv)
x(C.fS,[A.b5i,A.b5j,A.b5k,A.bsh])
x(A.kF,[A.zO,A.Iv,A.IA,A.wZ,A.Iw,A.D7,A.Iz,A.Ix,A.Iy,A.PP,A.PO,A.PQ])
x(A.aXv,[A.Xf,A.b05,A.b3w,A.amY,A.Qo,A.a2h,A.bgs,A.bhd,A.bhj,A.bqA,A.bqN,A.axE])
x(C.dX,[A.aTz,A.b06,A.b6L,A.bgt,A.b60,A.b6_])
w(A.aXT,A.Xf)
w(A.b6j,A.b04)
x(A.b6j,[A.anp,A.b6k,A.b6l,A.b6m,A.anr])
w(A.anq,A.Zj)
w(A.ans,A.a_6)
w(A.b5d,A.Gr)
x(A.If,[A.Ig,A.a_q])
w(A.ant,A.a2i)
w(A.b6n,A.bgr)
w(A.Kp,A.aXr)
x(A.xG,[A.asB,A.asC,A.asE,A.asF,A.asI,A.asJ])
x(A.Rz,[A.a2x,A.asH])
x(A.a2z,[A.v1,A.lL])
w(A.anu,A.a5V)
w(A.anv,A.a63)
w(A.anw,A.axF)
x(A.mL,[A.PV,A.PW,A.a_y,A.a_z,A.a_A,A.a_B,A.PX,A.PY,A.PZ,A.Q_,A.Q0,A.Q1])
x(A.bf_,[A.art,A.aru,A.arv,A.arw,A.arx,A.ary,A.arA,A.a1N,A.uS])})()
C.e5(b.typeUniverse,JSON.parse('{"Oi":{"el":[],"C":["bA"],"C.E":"bA"},"Oj":{"el":[],"C":["bA"],"C.E":"bA"},"Ok":{"el":[],"C":["bA"],"C.E":"bA"},"Ol":{"el":[],"C":["bA"],"C.E":"bA"},"Om":{"el":[],"C":["bA"],"C.E":"bA"},"On":{"el":[],"C":["bA"],"C.E":"bA"},"Op":{"el":[],"C":["bA"],"C.E":"bA"},"Oq":{"el":[],"C":["bA"],"C.E":"bA"},"Or":{"el":[],"C":["bA"],"C.E":"bA"},"Os":{"el":[],"C":["bA"],"C.E":"bA"},"Ot":{"el":[],"C":["bA"],"C.E":"bA"},"zc":{"el":[],"C":["bA"],"C.E":"bA"},"ahf":{"el":[],"C":["bA"],"C.E":"bA"},"GO":{"el":[],"C":["bA"],"C.E":"bA"},"zO":{"kF":[]},"Iv":{"kF":[]},"IA":{"kF":[]},"wZ":{"kF":[]},"Iw":{"kF":[]},"D7":{"kF":[]},"Iz":{"kF":[]},"Ix":{"kF":[]},"Iy":{"kF":[]},"PP":{"kF":[]},"PO":{"kF":[]},"PQ":{"kF":[]},"anq":{"Zj":[]},"ans":{"a_6":[]},"Ig":{"If":[]},"a_q":{"If":[]},"ant":{"a2i":[]},"asB":{"xG":[]},"asC":{"xG":[]},"asE":{"xG":[]},"asF":{"xG":[]},"asI":{"xG":[]},"asJ":{"xG":[]},"a2x":{"Rz":[]},"asH":{"Rz":[]},"v1":{"a2z":["v1"]},"lL":{"a2z":["lL"]},"anv":{"a63":[]},"nu":{"C":["eh"],"C.E":"eh"},"mL":{"C":["eh"]},"PV":{"mL":[],"C":["eh"],"C.E":"eh"},"PW":{"mL":[],"C":["eh"],"C.E":"eh"},"a_y":{"mL":[],"C":["eh"],"C.E":"eh"},"a_z":{"mL":[],"C":["eh"],"C.E":"eh"},"a_A":{"mL":[],"C":["eh"],"C.E":"eh"},"a_B":{"mL":[],"C":["eh"],"C.E":"eh"},"PX":{"mL":[],"C":["eh"],"C.E":"eh"},"PY":{"mL":[],"C":["eh"],"C.E":"eh"},"PZ":{"mL":[],"C":["eh"],"C.E":"eh"},"Q_":{"mL":[],"C":["eh"],"C.E":"eh"},"Q0":{"mL":[],"C":["eh"],"C.E":"eh"},"Q1":{"mL":[],"C":["eh"],"C.E":"eh"},"K8":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"K9":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ka":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kb":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kc":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kd":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ke":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kf":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kg":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kh":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Ki":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"Kj":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"fk":{"eh":[],"el":[],"C":["bA"],"C.E":"bA"},"a_C":{"cU":[]},"eh":{"el":[],"C":["bA"]}}'))
var y=(function rtii(){var x=C.S
return{G:x("el"),n:x("akN"),W:x("akP"),f:x("a_c"),x:x("amI"),Y:x("amZ"),P:x("qV"),r:x("kF"),I:x("mL"),k:x("a_N"),E:x("D<ahl>"),Q:x("D<akO>"),m:x("D<Zj>"),b:x("D<a_6>"),A:x("D<a_c>"),g:x("D<nu>"),M:x("D<x<x<x<y>>>>"),o:x("D<x<x<y>>>"),S:x("D<x<y>>"),d:x("D<a2i>"),X:x("D<Ry>"),u:x("D<xG>"),l:x("D<asG>"),T:x("D<i>"),R:x("D<awI>"),a:x("D<dM>"),h:x("D<M4>"),F:x("D<axj>"),J:x("D<a63>"),_:x("D<aDF>"),H:x("D<Us>"),t:x("D<y>"),v:x("D<If?>"),j:x("D<anC?>"),w:x("D<rv?>"),e:x("D<dM?>"),y:x("D<~(mP)>"),c:x("Du"),q:x("x<a_N>"),z:x("x<a5T>"),K:x("x<M4>"),L:x("x<y>"),C:x("eh"),aG:x("Ry"),a2:x("asD"),cK:x("a2x"),O:x("Rz"),ab:x("a2y"),aM:x("RA"),i:x("RJ"),N:x("i"),aL:x("awH"),bk:x("rv"),D:x("dM"),V:x("a5T"),bQ:x("axk"),bl:x("axl"),bt:x("axn"),U:x("aI<i>"),bc:x("aI0"),p:x("y"),a7:x("ano?"),bT:x("x<If?>?"),ac:x("dM?"),ak:x("a5U?"),B:x("M4?"),Z:x("axm?"),s:x("y?")}})();(function constants(){var x=a.makeConstList
B.vS=new A.ag4(0,"direct")
B.vT=new A.ag4(1,"alpha")
B.E3=new A.mG(0,"none")
B.vU=new A.mG(3,"bitfields")
B.vV=new A.mG(6,"alphaBitfields")
B.lQ=new A.agm(0,"littleEndian")
B.k7=new A.agm(1,"bigEndian")
B.iL=new A.btY()
B.ada=new A.azS()
B.adu=new A.cnb()
B.wh=new A.cnc()
B.ET=new A.aUQ(4,"luminance")
B.akw=new A.HC(0,"red")
B.akx=new A.HC(1,"green")
B.aky=new A.HC(2,"blue")
B.akz=new A.HC(3,"alpha")
B.akA=new A.HC(4,"other")
B.GS=new A.Pl(0,"uint")
B.xG=new A.Pl(1,"half")
B.xH=new A.Pl(2,"float")
B.GT=new A.uk(0,"none")
B.al_=new A.b1O(2,"both")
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
B.al7=new A.alR(1,"page")
B.bQ=new A.alR(2,"sequence")
B.y1=new A.b5c(1,"deflate")
B.HA=new A.PM(2,"cur")
B.ay=new A.nt(0,"none")
B.Il=new A.nt(1,"byte")
B.Im=new A.nt(10,"sRational")
B.In=new A.nt(11,"single")
B.Io=new A.nt(12,"double")
B.cg=new A.nt(2,"ascii")
B.bY=new A.nt(3,"short")
B.dr=new A.nt(4,"long")
B.ey=new A.nt(5,"rational")
B.Ip=new A.nt(6,"sByte")
B.i1=new A.nt(7,"undefined")
B.Iq=new A.nt(8,"sShort")
B.Ir=new A.nt(9,"sLong")
B.aov=new A.anx(0,"nearest")
B.c7b=new A.anx(1,"linear")
B.yo=x([0,2,8],y.t)
B.apm=x([0,4,2,1],y.t)
B.alj=new A.PM(0,"invalid")
B.alk=new A.PM(1,"ico")
B.app=x([B.alj,B.alk,B.HA],C.S("D<PM>"))
B.Mx=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
B.aFA=x([252,243,207,63],y.t)
B.bPU=new A.Rp(0,"none")
B.a5k=new A.Rp(1,"background")
B.a5l=new A.Rp(2,"previous")
B.aGY=x([B.bPU,B.a5k,B.a5l],C.S("D<Rp>"))
B.N3=x([292,260,226,226],y.t)
B.aI4=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
B.aI6=x([2,3,7],y.t)
B.Nb=x([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],y.t)
B.aIa=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
B.aNM=x([3,3,11],y.t)
B.zn=x([128,128,128,128,128,128,128,128,128,128,128],y.t)
B.P6=x([B.zn,B.zn,B.zn],y.S)
B.b40=x([253,136,254,255,228,219,128,128,128,128,128],y.t)
B.b9V=x([189,129,242,255,227,213,255,219,128,128,128],y.t)
B.ba6=x([106,126,227,252,214,209,255,255,128,128,128],y.t)
B.beA=x([B.b40,B.b9V,B.ba6],y.S)
B.beR=x([1,98,248,255,236,226,255,255,128,128,128],y.t)
B.aSi=x([181,133,238,254,221,234,255,154,128,128,128],y.t)
B.aNU=x([78,134,202,247,198,180,255,219,128,128,128],y.t)
B.bgr=x([B.beR,B.aSi,B.aNU],y.S)
B.b0H=x([1,185,249,255,243,255,128,128,128,128,128],y.t)
B.beG=x([184,150,247,255,236,224,128,128,128,128,128],y.t)
B.bjf=x([77,110,216,255,236,230,128,128,128,128,128],y.t)
B.bdp=x([B.b0H,B.beG,B.bjf],y.S)
B.bdK=x([1,101,251,255,241,255,128,128,128,128,128],y.t)
B.b3Z=x([170,139,241,252,236,209,255,255,128,128,128],y.t)
B.bdY=x([37,116,196,243,228,255,255,255,128,128,128],y.t)
B.aY3=x([B.bdK,B.b3Z,B.bdY],y.S)
B.baP=x([1,204,254,255,245,255,128,128,128,128,128],y.t)
B.bkc=x([207,160,250,255,238,128,128,128,128,128,128],y.t)
B.bkb=x([102,103,231,255,211,171,128,128,128,128,128],y.t)
B.b81=x([B.baP,B.bkc,B.bkb],y.S)
B.aVI=x([1,152,252,255,240,255,128,128,128,128,128],y.t)
B.bkr=x([177,135,243,255,234,225,128,128,128,128,128],y.t)
B.bd1=x([80,129,211,255,194,224,128,128,128,128,128],y.t)
B.bez=x([B.aVI,B.bkr,B.bd1],y.S)
B.Pz=x([1,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfx=x([246,1,255,128,128,128,128,128,128,128,128],y.t)
B.bcp=x([255,128,128,128,128,128,128,128,128,128,128],y.t)
B.bl1=x([B.Pz,B.bfx,B.bcp],y.S)
B.b7M=x([B.P6,B.beA,B.bgr,B.bdp,B.aY3,B.b81,B.bez,B.bl1],y.o)
B.bjo=x([198,35,237,223,193,187,162,160,145,155,62],y.t)
B.b4_=x([131,45,198,221,172,176,220,157,252,221,1],y.t)
B.bjn=x([68,47,146,208,149,167,221,162,255,223,128],y.t)
B.bbA=x([B.bjo,B.b4_,B.bjn],y.S)
B.bgu=x([1,149,241,255,221,224,255,255,128,128,128],y.t)
B.bhD=x([184,141,234,253,222,220,255,199,128,128,128],y.t)
B.bce=x([81,99,181,242,176,190,249,202,255,255,128],y.t)
B.biB=x([B.bgu,B.bhD,B.bce],y.S)
B.bi8=x([1,129,232,253,214,197,242,196,255,255,128],y.t)
B.bjZ=x([99,121,210,250,201,198,255,202,128,128,128],y.t)
B.beC=x([23,91,163,242,170,187,247,210,255,255,128],y.t)
B.bcy=x([B.bi8,B.bjZ,B.beC],y.S)
B.b8V=x([1,200,246,255,234,255,128,128,128,128,128],y.t)
B.bi3=x([109,178,241,255,231,245,255,255,128,128,128],y.t)
B.aI3=x([44,130,201,253,205,192,255,255,128,128,128],y.t)
B.biQ=x([B.b8V,B.bi3,B.aI3],y.S)
B.aTS=x([1,132,239,251,219,209,255,165,128,128,128],y.t)
B.apr=x([94,136,225,251,218,190,255,255,128,128,128],y.t)
B.bid=x([22,100,174,245,186,161,255,199,128,128,128],y.t)
B.bdG=x([B.aTS,B.apr,B.bid],y.S)
B.bhC=x([1,182,249,255,232,235,128,128,128,128,128],y.t)
B.ben=x([124,143,241,255,227,234,128,128,128,128,128],y.t)
B.b9K=x([35,77,181,251,193,211,255,205,128,128,128],y.t)
B.bac=x([B.bhC,B.ben,B.b9K],y.S)
B.bl2=x([1,157,247,255,236,231,255,255,128,128,128],y.t)
B.b7F=x([121,141,235,255,225,227,255,255,128,128,128],y.t)
B.bi6=x([45,99,188,251,195,217,255,224,128,128,128],y.t)
B.aW6=x([B.bl2,B.b7F,B.bi6],y.S)
B.aps=x([1,1,251,255,213,255,128,128,128,128,128],y.t)
B.aId=x([203,1,248,255,255,128,128,128,128,128,128],y.t)
B.bhI=x([137,1,177,255,224,255,128,128,128,128,128],y.t)
B.aVS=x([B.aps,B.aId,B.bhI],y.S)
B.bh8=x([B.bbA,B.biB,B.bcy,B.biQ,B.bdG,B.bac,B.aW6,B.aVS],y.o)
B.b8f=x([253,9,248,251,207,208,255,192,128,128,128],y.t)
B.bfy=x([175,13,224,243,193,185,249,198,255,255,128],y.t)
B.bkU=x([73,17,171,221,161,179,236,167,255,234,128],y.t)
B.bfe=x([B.b8f,B.bfy,B.bkU],y.S)
B.bgN=x([1,95,247,253,212,183,255,255,128,128,128],y.t)
B.bcN=x([239,90,244,250,211,209,255,255,128,128,128],y.t)
B.bje=x([155,77,195,248,188,195,255,255,128,128,128],y.t)
B.bhB=x([B.bgN,B.bcN,B.bje],y.S)
B.baS=x([1,24,239,251,218,219,255,205,128,128,128],y.t)
B.bgd=x([201,51,219,255,196,186,128,128,128,128,128],y.t)
B.bcK=x([69,46,190,239,201,218,255,228,128,128,128],y.t)
B.bgB=x([B.baS,B.bgd,B.bcK],y.S)
B.ba2=x([1,191,251,255,255,128,128,128,128,128,128],y.t)
B.bdX=x([223,165,249,255,213,255,128,128,128,128,128],y.t)
B.beN=x([141,124,248,255,255,128,128,128,128,128,128],y.t)
B.bi7=x([B.ba2,B.bdX,B.beN],y.S)
B.bbO=x([1,16,248,255,255,128,128,128,128,128,128],y.t)
B.b7C=x([190,36,230,255,236,255,128,128,128,128,128],y.t)
B.b43=x([149,1,255,128,128,128,128,128,128,128,128],y.t)
B.aTT=x([B.bbO,B.b7C,B.b43],y.S)
B.beF=x([1,226,255,128,128,128,128,128,128,128,128],y.t)
B.bfj=x([247,192,255,128,128,128,128,128,128,128,128],y.t)
B.bjc=x([240,128,255,128,128,128,128,128,128,128,128],y.t)
B.aNF=x([B.beF,B.bfj,B.bjc],y.S)
B.biP=x([1,134,252,255,255,128,128,128,128,128,128],y.t)
B.bem=x([213,62,250,255,255,128,128,128,128,128,128],y.t)
B.bkk=x([55,93,255,128,128,128,128,128,128,128,128],y.t)
B.beD=x([B.biP,B.bem,B.bkk],y.S)
B.b0A=x([B.bfe,B.bhB,B.bgB,B.bi7,B.aTT,B.aNF,B.beD,B.P6],y.o)
B.beo=x([202,24,213,235,186,191,220,160,240,175,255],y.t)
B.b3Y=x([126,38,182,232,169,184,228,174,255,187,128],y.t)
B.aTV=x([61,46,138,219,151,178,240,170,255,216,128],y.t)
B.bhk=x([B.beo,B.b3Y,B.aTV],y.S)
B.bd0=x([1,112,230,250,199,191,247,159,255,255,128],y.t)
B.aW3=x([166,109,228,252,211,215,255,174,128,128,128],y.t)
B.bdQ=x([39,77,162,232,172,180,245,178,255,255,128],y.t)
B.bha=x([B.bd0,B.aW3,B.bdQ],y.S)
B.bdb=x([1,52,220,246,198,199,249,220,255,255,128],y.t)
B.b7Z=x([124,74,191,243,183,193,250,221,255,255,128],y.t)
B.b9J=x([24,71,130,219,154,170,243,182,255,255,128],y.t)
B.bh9=x([B.bdb,B.b7Z,B.b9J],y.S)
B.b9F=x([1,182,225,249,219,240,255,224,128,128,128],y.t)
B.bkg=x([149,150,226,252,216,205,255,171,128,128,128],y.t)
B.ble=x([28,108,170,242,183,194,254,223,255,255,128],y.t)
B.bjH=x([B.b9F,B.bkg,B.ble],y.S)
B.blh=x([1,81,230,252,204,203,255,192,128,128,128],y.t)
B.bi_=x([123,102,209,247,188,196,255,233,128,128,128],y.t)
B.bj5=x([20,95,153,243,164,173,255,203,128,128,128],y.t)
B.bi0=x([B.blh,B.bi_,B.bj5],y.S)
B.bc8=x([1,222,248,255,216,213,128,128,128,128,128],y.t)
B.beh=x([168,175,246,252,235,205,255,255,128,128,128],y.t)
B.b9S=x([47,116,215,255,211,212,255,255,128,128,128],y.t)
B.b7p=x([B.bc8,B.beh,B.b9S],y.S)
B.bc4=x([1,121,236,253,212,214,255,255,128,128,128],y.t)
B.bdd=x([141,84,213,252,201,202,255,219,128,128,128],y.t)
B.bf6=x([42,80,160,240,162,185,255,205,128,128,128],y.t)
B.bah=x([B.bc4,B.bdd,B.bf6],y.S)
B.bkB=x([244,1,255,128,128,128,128,128,128,128,128],y.t)
B.apo=x([238,1,255,128,128,128,128,128,128,128,128],y.t)
B.bfo=x([B.Pz,B.bkB,B.apo],y.S)
B.aBA=x([B.bhk,B.bha,B.bh9,B.bjH,B.bi0,B.b7p,B.bah,B.bfo],y.o)
B.aTU=x([B.b7M,B.bh8,B.b0A,B.aBA],y.M)
B.aUt=x([511,1023,2047,4095],y.t)
B.aWD=x([63,207,243,252],y.t)
B.b46=x([8,8,4,2],y.t)
B.aB3=x([173,148,140],y.t)
B.aB7=x([176,155,140,135],y.t)
B.azR=x([180,157,141,134,130],y.t)
B.aIb=x([254,254,243,230,196,177,153,140,133,130,129],y.t)
B.b4a=x([B.aB3,B.aB7,B.azR,B.aIb],y.S)
B.b6q=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
B.b7u=x([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],y.t)
B.b7S=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],y.t)
B.Pl=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
B.b8A=x([280,256,256,256,40],y.t)
B.PD=x([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],y.t)
B.z9=x([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],y.t)
B.b8X=x([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],y.t)
B.zb=x([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],y.t)
B.PP=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
B.b9p=x([B.GS,B.xG,B.xH],C.S("D<Pl>"))
B.ry=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
B.bas=x([254,253,251,247,239,223,191,127],y.t)
B.rD=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
B.Qd=x([A.dpi(),A.dpa(),A.dpp(),A.dpn(),A.dpk(),A.dpj(),A.dpl()],y.y)
B.Qe=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
B.Ql=x([B.ay,B.Il,B.cg,B.bY,B.dr,B.ey,B.Ip,B.i1,B.Iq,B.Ir,B.Im,B.In,B.Io],C.S("D<nt>"))
B.Cp=new A.ld(0,"whiteIsZero")
B.c_B=new A.ld(1,"blackIsZero")
B.c_I=new A.ld(2,"rgb")
B.Cr=new A.ld(3,"palette")
B.c_J=new A.ld(4,"transparencyMask")
B.a7r=new A.ld(5,"cmyk")
B.c_K=new A.ld(6,"yCbCr")
B.c_L=new A.ld(7,"reserved7")
B.c_M=new A.ld(8,"cieLab")
B.c_N=new A.ld(9,"iccLab")
B.c_C=new A.ld(10,"ituLab")
B.c_D=new A.ld(11,"logL")
B.c_E=new A.ld(12,"logLuv")
B.c_F=new A.ld(13,"colorFilterArray")
B.c_G=new A.ld(14,"linearRaw")
B.c_H=new A.ld(15,"depth")
B.Cq=new A.ld(16,"unknown")
B.baX=x([B.Cp,B.c_B,B.c_I,B.Cr,B.c_J,B.a7r,B.c_K,B.c_L,B.c_M,B.c_N,B.c_C,B.c_D,B.c_E,B.c_F,B.c_G,B.c_H,B.Cq],C.S("D<ld>"))
B.a5i=new A.a2g(0,"source")
B.a5j=new A.a2g(1,"over")
B.bbW=x([B.a5i,B.a5j],C.S("D<a2g>"))
B.c_t=new A.LR(0,"invalid")
B.a7p=new A.LR(1,"uint")
B.bV=new A.LR(2,"int")
B.o6=new A.LR(3,"float")
B.bc0=x([B.c_t,B.a7p,B.bV,B.o6],C.S("D<LR>"))
B.bc7=x([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],y.t)
B.QR=x([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],y.t)
B.bcJ=x([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],y.t)
B.akB=new A.uk(1,"rle")
B.akC=new A.uk(2,"zips")
B.akD=new A.uk(3,"zip")
B.akE=new A.uk(4,"piz")
B.akF=new A.uk(5,"pxr24")
B.akG=new A.uk(6,"b44")
B.akH=new A.uk(7,"b44a")
B.bcO=x([B.GT,B.akB,B.akC,B.akD,B.akE,B.akF,B.akG,B.akH],C.S("D<uk>"))
B.bf0=x([231,120,48,89,115,113,120,152,112],y.t)
B.aBB=x([152,179,64,126,170,118,46,70,95],y.t)
B.bcI=x([175,69,143,80,85,82,72,155,103],y.t)
B.aTG=x([56,58,10,171,218,189,17,13,152],y.t)
B.bdL=x([114,26,17,163,44,195,21,10,173],y.t)
B.bef=x([121,24,80,195,26,62,44,64,85],y.t)
B.bdE=x([144,71,10,38,171,213,144,34,26],y.t)
B.bii=x([170,46,55,19,136,160,33,206,71],y.t)
B.b90=x([63,20,8,114,114,208,12,9,226],y.t)
B.baQ=x([81,40,11,96,182,84,29,16,36],y.t)
B.apt=x([B.bf0,B.aBB,B.bcI,B.aTG,B.bdL,B.bef,B.bdE,B.bii,B.b90,B.baQ],y.S)
B.b7B=x([134,183,89,137,98,101,106,165,148],y.t)
B.bhO=x([72,187,100,130,157,111,32,75,80],y.t)
B.bex=x([66,102,167,99,74,62,40,234,128],y.t)
B.aNE=x([41,53,9,178,241,141,26,8,107],y.t)
B.bat=x([74,43,26,146,73,166,49,23,157],y.t)
B.b9m=x([65,38,105,160,51,52,31,115,128],y.t)
B.b9y=x([104,79,12,27,217,255,87,17,7],y.t)
B.bcF=x([87,68,71,44,114,51,15,186,23],y.t)
B.bhg=x([47,41,14,110,182,183,21,17,194],y.t)
B.bfw=x([66,45,25,102,197,189,23,18,22],y.t)
B.bj6=x([B.b7B,B.bhO,B.bex,B.aNE,B.bat,B.b9m,B.b9y,B.bcF,B.bhg,B.bfw],y.S)
B.beW=x([88,88,147,150,42,46,45,196,205],y.t)
B.bdS=x([43,97,183,117,85,38,35,179,61],y.t)
B.b9P=x([39,53,200,87,26,21,43,232,171],y.t)
B.bck=x([56,34,51,104,114,102,29,93,77],y.t)
B.bdv=x([39,28,85,171,58,165,90,98,64],y.t)
B.b9c=x([34,22,116,206,23,34,43,166,73],y.t)
B.apv=x([107,54,32,26,51,1,81,43,31],y.t)
B.bip=x([68,25,106,22,64,171,36,225,114],y.t)
B.b7A=x([34,19,21,102,132,188,16,76,124],y.t)
B.bjt=x([62,18,78,95,85,57,50,48,51],y.t)
B.b8a=x([B.beW,B.bdS,B.b9P,B.bck,B.bdv,B.b9c,B.apv,B.bip,B.b7A,B.bjt],y.S)
B.bdn=x([193,101,35,159,215,111,89,46,111],y.t)
B.b0x=x([60,148,31,172,219,228,21,18,111],y.t)
B.aTQ=x([112,113,77,85,179,255,38,120,114],y.t)
B.bjp=x([40,42,1,196,245,209,10,25,109],y.t)
B.bbX=x([88,43,29,140,166,213,37,43,154],y.t)
B.b9f=x([61,63,30,155,67,45,68,1,209],y.t)
B.ba5=x([100,80,8,43,154,1,51,26,71],y.t)
B.aNJ=x([142,78,78,16,255,128,34,197,171],y.t)
B.bcY=x([41,40,5,102,211,183,4,1,221],y.t)
B.b8v=x([51,50,17,168,209,192,23,25,82],y.t)
B.b83=x([B.bdn,B.b0x,B.aTQ,B.bjp,B.bbX,B.b9f,B.ba5,B.aNJ,B.bcY,B.b8v],y.S)
B.b9G=x([138,31,36,171,27,166,38,44,229],y.t)
B.b8_=x([67,87,58,169,82,115,26,59,179],y.t)
B.bgq=x([63,59,90,180,59,166,93,73,154],y.t)
B.biZ=x([40,40,21,116,143,209,34,39,175],y.t)
B.aNR=x([47,15,16,183,34,223,49,45,183],y.t)
B.b2g=x([46,17,33,183,6,98,15,32,183],y.t)
B.bli=x([57,46,22,24,128,1,54,17,37],y.t)
B.bab=x([65,32,73,115,28,128,23,128,205],y.t)
B.bew=x([40,3,9,115,51,192,18,6,223],y.t)
B.bao=x([87,37,9,115,59,77,64,21,47],y.t)
B.bcX=x([B.b9G,B.b8_,B.bgq,B.biZ,B.aNR,B.b2g,B.bli,B.bab,B.bew,B.bao],y.S)
B.bkA=x([104,55,44,218,9,54,53,130,226],y.t)
B.aW1=x([64,90,70,205,40,41,23,26,57],y.t)
B.bgp=x([54,57,112,184,5,41,38,166,213],y.t)
B.b9e=x([30,34,26,133,152,116,10,32,134],y.t)
B.bff=x([39,19,53,221,26,114,32,73,255],y.t)
B.b8r=x([31,9,65,234,2,15,1,118,73],y.t)
B.bcU=x([75,32,12,51,192,255,160,43,51],y.t)
B.b9k=x([88,31,35,67,102,85,55,186,85],y.t)
B.bb4=x([56,21,23,111,59,205,45,37,192],y.t)
B.bbn=x([55,38,70,124,73,102,1,34,98],y.t)
B.bkP=x([B.bkA,B.aW1,B.bgp,B.b9e,B.bff,B.b8r,B.bcU,B.b9k,B.bb4,B.bbn],y.S)
B.bb2=x([125,98,42,88,104,85,117,175,82],y.t)
B.b9o=x([95,84,53,89,128,100,113,101,45],y.t)
B.be_=x([75,79,123,47,51,128,81,171,1],y.t)
B.aVU=x([57,17,5,71,102,57,53,41,49],y.t)
B.bg7=x([38,33,13,121,57,73,26,1,85],y.t)
B.bkf=x([41,10,67,138,77,110,90,47,114],y.t)
B.bcP=x([115,21,2,10,102,255,166,23,6],y.t)
B.b7E=x([101,29,16,10,85,128,101,196,26],y.t)
B.ba0=x([57,18,10,102,102,213,34,20,43],y.t)
B.bbS=x([117,20,15,36,163,128,68,1,26],y.t)
B.bcC=x([B.bb2,B.b9o,B.be_,B.aVU,B.bg7,B.bkf,B.bcP,B.b7E,B.ba0,B.bbS],y.S)
B.bal=x([102,61,71,37,34,53,31,243,192],y.t)
B.bk4=x([69,60,71,38,73,119,28,222,37],y.t)
B.baq=x([68,45,128,34,1,47,11,245,171],y.t)
B.ayk=x([62,17,19,70,146,85,55,62,70],y.t)
B.bla=x([37,43,37,154,100,163,85,160,1],y.t)
B.bjK=x([63,9,92,136,28,64,32,201,85],y.t)
B.bhT=x([75,15,9,9,64,255,184,119,16],y.t)
B.b7X=x([86,6,28,5,64,255,25,248,1],y.t)
B.bfp=x([56,8,17,132,137,255,55,116,128],y.t)
B.aUP=x([58,15,20,82,135,57,26,121,40],y.t)
B.bdz=x([B.bal,B.bk4,B.baq,B.ayk,B.bla,B.bjK,B.bhT,B.b7X,B.bfp,B.aUP],y.S)
B.be9=x([164,50,31,137,154,133,25,35,218],y.t)
B.b7U=x([51,103,44,131,131,123,31,6,158],y.t)
B.bjF=x([86,40,64,135,148,224,45,183,128],y.t)
B.bcH=x([22,26,17,131,240,154,14,1,209],y.t)
B.b0E=x([45,16,21,91,64,222,7,1,197],y.t)
B.bj_=x([56,21,39,155,60,138,23,102,213],y.t)
B.bkK=x([83,12,13,54,192,255,68,47,28],y.t)
B.bey=x([85,26,85,85,128,128,32,146,171],y.t)
B.bcq=x([18,11,7,63,144,171,4,4,246],y.t)
B.b8b=x([35,27,10,146,174,171,12,26,128],y.t)
B.bc9=x([B.be9,B.b7U,B.bjF,B.bcH,B.b0E,B.bj_,B.bkK,B.bey,B.bcq,B.b8b],y.S)
B.bh5=x([190,80,35,99,180,80,126,54,45],y.t)
B.bih=x([85,126,47,87,176,51,41,20,32],y.t)
B.bgi=x([101,75,128,139,118,146,116,128,85],y.t)
B.bhK=x([56,41,15,176,236,85,37,9,62],y.t)
B.aVH=x([71,30,17,119,118,255,17,18,138],y.t)
B.bdy=x([101,38,60,138,55,70,43,26,142],y.t)
B.bcf=x([146,36,19,30,171,255,97,27,20],y.t)
B.beT=x([138,45,61,62,219,1,81,188,64],y.t)
B.bjq=x([32,41,20,117,151,142,20,21,163],y.t)
B.bik=x([112,19,12,61,195,128,48,4,24],y.t)
B.bgA=x([B.bh5,B.bih,B.bgi,B.bhK,B.aVH,B.bdy,B.bcf,B.beT,B.bjq,B.bik],y.S)
B.bcW=x([B.apt,B.bj6,B.b8a,B.b83,B.bcX,B.bkP,B.bcC,B.bdz,B.bc9,B.bgA],y.o)
B.uQ=new A.oU(0,"none")
B.iy=new A.oU(1,"palette")
B.a7o=new A.oU(2,"rgb")
B.c_k=new A.oU(3,"gray")
B.c_l=new A.oU(4,"reserved4")
B.c_m=new A.oU(5,"reserved5")
B.c_n=new A.oU(6,"reserved6")
B.c_o=new A.oU(7,"reserved7")
B.c_p=new A.oU(8,"reserved8")
B.iz=new A.oU(9,"paletteRle")
B.a7n=new A.oU(10,"rgbRle")
B.c_j=new A.oU(11,"grayRle")
B.bd4=x([B.uQ,B.iy,B.a7o,B.c_k,B.c_l,B.c_m,B.c_n,B.c_o,B.c_p,B.iz,B.a7n,B.c_j],C.S("D<oU>"))
B.bdZ=x([A.dp2(),A.dp9(),A.dpb(),A.dp4(),A.dp7(),A.dpd(),A.dp6(),A.dpc(),A.dp3(),A.dp5()],y.y)
B.z1=x([8,0,8,0],y.t)
B.aVX=x([5,3,5,3],y.t)
B.aNO=x([3,5,3,5],y.t)
B.IU=x([0,8,0,8],y.t)
B.Od=x([4,4,4,4],y.t)
B.aTO=x([4,4,0,0],y.t)
B.RN=x([B.z1,B.aVX,B.aNO,B.IU,B.z1,B.Od,B.aTO,B.IU],y.S)
B.RZ=x([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],y.t)
B.rP=x([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],y.t)
B.S1=x([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],y.t)
B.S5=x([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],y.t)
B.rQ=x([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],y.t)
B.Sd=x([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],y.t)
B.SO=x([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],y.t)
B.bPV=new A.DZ(0,"none")
B.bPW=new A.DZ(1,"sub")
B.bPX=new A.DZ(2,"up")
B.bPY=new A.DZ(3,"average")
B.bPZ=new A.DZ(4,"paeth")
B.SS=x([B.bPV,B.bPW,B.bPX,B.bPY,B.bPZ],C.S("D<DZ>"))
B.hl=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
B.mX=x([0,1,3,7,15,31,63,127,255],y.t)
B.zo=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
B.eS=x([255,255,255,255,255,255,255,255,255,255,255],y.t)
B.kW=x([B.eS,B.eS,B.eS],y.S)
B.bcj=x([176,246,255,255,255,255,255,255,255,255,255],y.t)
B.bkq=x([223,241,252,255,255,255,255,255,255,255,255],y.t)
B.b7i=x([249,253,253,255,255,255,255,255,255,255,255],y.t)
B.bcS=x([B.bcj,B.bkq,B.b7i],y.S)
B.baU=x([255,244,252,255,255,255,255,255,255,255,255],y.t)
B.bae=x([234,254,254,255,255,255,255,255,255,255,255],y.t)
B.TJ=x([253,255,255,255,255,255,255,255,255,255,255],y.t)
B.b7R=x([B.baU,B.bae,B.TJ],y.S)
B.bjA=x([255,246,254,255,255,255,255,255,255,255,255],y.t)
B.bfh=x([239,253,254,255,255,255,255,255,255,255,255],y.t)
B.Tl=x([254,255,254,255,255,255,255,255,255,255,255],y.t)
B.bhP=x([B.bjA,B.bfh,B.Tl],y.S)
B.Qg=x([255,248,254,255,255,255,255,255,255,255,255],y.t)
B.b8P=x([251,255,254,255,255,255,255,255,255,255,255],y.t)
B.bee=x([B.Qg,B.b8P,B.eS],y.S)
B.yM=x([255,253,254,255,255,255,255,255,255,255,255],y.t)
B.be3=x([251,254,254,255,255,255,255,255,255,255,255],y.t)
B.b94=x([B.yM,B.be3,B.Tl],y.S)
B.aTB=x([255,254,253,255,254,255,255,255,255,255,255],y.t)
B.baM=x([250,255,254,255,254,255,255,255,255,255,255],y.t)
B.rZ=x([254,255,255,255,255,255,255,255,255,255,255],y.t)
B.bbZ=x([B.aTB,B.baM,B.rZ],y.S)
B.b9Z=x([B.kW,B.bcS,B.b7R,B.bhP,B.bee,B.b94,B.bbZ,B.kW],y.o)
B.aBy=x([217,255,255,255,255,255,255,255,255,255,255],y.t)
B.bcc=x([225,252,241,253,255,255,254,255,255,255,255],y.t)
B.bgo=x([234,250,241,250,253,255,253,254,255,255,255],y.t)
B.bil=x([B.aBy,B.bcc,B.bgo],y.S)
B.zx=x([255,254,255,255,255,255,255,255,255,255,255],y.t)
B.b7r=x([223,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0F=x([238,253,254,254,255,255,255,255,255,255,255],y.t)
B.bfc=x([B.zx,B.b7r,B.b0F],y.S)
B.ban=x([249,254,255,255,255,255,255,255,255,255,255],y.t)
B.bjs=x([B.Qg,B.ban,B.eS],y.S)
B.biv=x([255,253,255,255,255,255,255,255,255,255,255],y.t)
B.be1=x([247,254,255,255,255,255,255,255,255,255,255],y.t)
B.bdH=x([B.biv,B.be1,B.eS],y.S)
B.aYg=x([252,255,255,255,255,255,255,255,255,255,255],y.t)
B.aNG=x([B.yM,B.aYg,B.eS],y.S)
B.TR=x([255,254,254,255,255,255,255,255,255,255,255],y.t)
B.b0D=x([B.TR,B.TJ,B.eS],y.S)
B.bf5=x([255,254,253,255,255,255,255,255,255,255,255],y.t)
B.Qs=x([250,255,255,255,255,255,255,255,255,255,255],y.t)
B.aYd=x([B.bf5,B.Qs,B.rZ],y.S)
B.aTI=x([B.bil,B.bfc,B.bjs,B.bdH,B.aNG,B.b0D,B.aYd,B.kW],y.o)
B.bgC=x([186,251,250,255,255,255,255,255,255,255,255],y.t)
B.b8y=x([234,251,244,254,255,255,255,255,255,255,255],y.t)
B.bhS=x([251,251,243,253,254,255,254,255,255,255,255],y.t)
B.b91=x([B.bgC,B.b8y,B.bhS],y.S)
B.b8T=x([236,253,254,255,255,255,255,255,255,255,255],y.t)
B.bf3=x([251,253,253,254,254,255,255,255,255,255,255],y.t)
B.bbw=x([B.yM,B.b8T,B.bf3],y.S)
B.bh2=x([254,254,254,255,255,255,255,255,255,255,255],y.t)
B.b8L=x([B.TR,B.bh2,B.eS],y.S)
B.bi2=x([254,254,255,255,255,255,255,255,255,255,255],y.t)
B.b8Q=x([B.zx,B.bi2,B.rZ],y.S)
B.TS=x([B.eS,B.rZ,B.eS],y.S)
B.aTF=x([B.b91,B.bbw,B.b8L,B.b8Q,B.TS,B.kW,B.kW,B.kW],y.o)
B.baL=x([248,255,255,255,255,255,255,255,255,255,255],y.t)
B.b9n=x([250,254,252,254,255,255,255,255,255,255,255],y.t)
B.b8t=x([248,254,249,253,255,255,255,255,255,255,255],y.t)
B.bbF=x([B.baL,B.b9n,B.b8t],y.S)
B.aQq=x([255,253,253,255,255,255,255,255,255,255,255],y.t)
B.biO=x([246,253,253,255,255,255,255,255,255,255,255],y.t)
B.b93=x([252,254,251,254,254,255,255,255,255,255,255],y.t)
B.biN=x([B.aQq,B.biO,B.b93],y.S)
B.bl3=x([255,254,252,255,255,255,255,255,255,255,255],y.t)
B.b8n=x([248,254,253,255,255,255,255,255,255,255,255],y.t)
B.aYc=x([253,255,254,254,255,255,255,255,255,255,255],y.t)
B.ber=x([B.bl3,B.b8n,B.aYc],y.S)
B.bkE=x([255,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdo=x([245,251,254,255,255,255,255,255,255,255,255],y.t)
B.bdw=x([253,253,254,255,255,255,255,255,255,255,255],y.t)
B.b5X=x([B.bkE,B.bdo,B.bdw],y.S)
B.b7d=x([255,251,253,255,255,255,255,255,255,255,255],y.t)
B.bb1=x([252,253,254,255,255,255,255,255,255,255,255],y.t)
B.bhq=x([B.b7d,B.bb1,B.zx],y.S)
B.aY5=x([255,252,255,255,255,255,255,255,255,255,255],y.t)
B.bkw=x([249,255,254,255,255,255,255,255,255,255,255],y.t)
B.b9B=x([255,255,254,255,255,255,255,255,255,255,255],y.t)
B.ayj=x([B.aY5,B.bkw,B.b9B],y.S)
B.blb=x([255,255,253,255,255,255,255,255,255,255,255],y.t)
B.b8O=x([B.blb,B.Qs,B.eS],y.S)
B.aYb=x([B.bbF,B.biN,B.ber,B.b5X,B.bhq,B.ayj,B.b8O,B.TS],y.o)
B.bi9=x([B.b9Z,B.aTI,B.aTF,B.aYb],y.M)
B.aa6=new A.mG(1,"rle8")
B.aab=new A.mG(2,"rle4")
B.aac=new A.mG(4,"jpeg")
B.aad=new A.mG(5,"png")
B.aae=new A.mG(7,"reserved7")
B.aaf=new A.mG(8,"reserved8")
B.aag=new A.mG(9,"reserved9")
B.aa7=new A.mG(10,"reserved10")
B.aa8=new A.mG(11,"cmyk")
B.aa9=new A.mG(12,"cmykRle8")
B.aaa=new A.mG(13,"cmykRle4")
B.Tm=x([B.E3,B.aa6,B.aab,B.vU,B.aac,B.aad,B.vV,B.aae,B.aaf,B.aag,B.aa7,B.aa8,B.aa9,B.aaa],C.S("D<mG>"))
B.zr=x([0,128,192,224,240,248,252,254,255],y.t)
B.TC=x([137,80,78,71,13,10,26,10],y.t)
B.zs=x([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],y.t)
B.biH=x([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],y.t)
B.biT=x([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],y.t)
B.a85=new A.M5(0,"predictor")
B.c1B=new A.M5(1,"crossColor")
B.c1C=new A.M5(2,"subtractGreen")
B.a86=new A.M5(3,"colorIndexing")
B.bjk=x([B.a85,B.c1B,B.c1C,B.a86],C.S("D<M5>"))
B.eT=x([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],y.t)
B.bk_=x([A.dpe(),A.dp8(),A.dpo(),A.dpm(),A.dpg(),A.dpf(),A.dph()],y.y)
B.U2=x([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],y.t)
B.bka=x([null,A.dpI(),A.dpJ(),A.dpH()],C.S("D<~(y,y,y,y,y,dM)?>"))
B.Ub=x([0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15],y.t)
B.td=x([0,36,72,109,145,182,218,255],y.t)
B.fM=x([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],y.t)
B.bks=x([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],y.t)
B.jj=x([0,1,1,2,4,8,1,1,2,4,8,4,8],y.t)
B.bQa=new A.v0(0,"bitmap")
B.a5v=new A.v0(1,"grayscale")
B.bQb=new A.v0(2,"indexed")
B.a5w=new A.v0(3,"rgb")
B.a5x=new A.v0(4,"cmyk")
B.bQc=new A.v0(5,"multiChannel")
B.bQd=new A.v0(6,"duoTone")
B.a5y=new A.v0(7,"lab")
B.bkv=x([B.bQa,B.a5v,B.bQb,B.a5w,B.a5x,B.bQc,B.bQd,B.a5y],C.S("D<v0>"))
B.bkR=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],y.t)
B.th=x([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],y.t)
B.aI7=x([2,6,2,6],y.t)
B.aY8=x([6,2,6,2],y.t)
B.aI5=x([2,2,6,6],y.t)
B.aBw=x([1,3,3,9],y.t)
B.aTL=x([4,0,12,0],y.t)
B.aNL=x([3,1,9,3],y.t)
B.b45=x([8,8,0,0],y.t)
B.aTM=x([4,12,0,0],y.t)
B.aB_=x([16,0,0,0],y.t)
B.axN=x([12,4,0,0],y.t)
B.aY9=x([6,6,2,2],y.t)
B.aNP=x([3,9,1,3],y.t)
B.axM=x([12,0,4,0],y.t)
B.b7g=x([9,3,3,1],y.t)
B.dJ=x([B.Od,B.aI7,B.z1,B.aY8,B.aI5,B.aBw,B.aTL,B.aNL,B.b45,B.aTM,B.aB_,B.axN,B.aY9,B.aNP,B.axM,B.b7g],y.S)
B.kX=x([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],y.t)
B.bFL={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.Zv=new C.q(B.bFL,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],C.S("q<i,y>"))
B.zS=new C.ak([34665,"exif",40965,"interop",34853,"gps"],C.S("ak<y,i>"))
B.a0v=new C.ak([B.eP,1,B.fc,3,B.fd,15,B.aJ,255,B.cR,65535,B.hX,4294967295,B.j_,127,B.j0,32767,B.j1,2147483647,B.hg,1,B.hW,1,B.iZ,1],C.S("ak<nq,y>"))
B.nG=new A.E_(0,"invalid")
B.a5m=new A.E_(1,"pbm")
B.a5n=new A.E_(2,"pgm2")
B.AV=new A.E_(3,"pgm5")
B.a5o=new A.E_(4,"ppm3")
B.AW=new A.E_(5,"ppm6")
B.Co=new A.tx(0,"bilevel")
B.c_u=new A.tx(1,"gray4bit")
B.c_v=new A.tx(2,"gray")
B.c_w=new A.tx(3,"grayAlpha")
B.c_x=new A.tx(4,"palette")
B.a7q=new A.tx(5,"rgb")
B.c_y=new A.tx(6,"rgba")
B.c_z=new A.tx(7,"yCbCrSub")
B.uT=new A.tx(8,"generic")
B.c_A=new A.tx(9,"invalid")
B.oa=new A.Tq(0,"undefined")
B.D_=new A.Tq(1,"lossy")
B.v2=new A.Tq(2,"lossless")
B.c2g=new A.Tq(3,"animated")
B.vi=new A.TX(0,"none")
B.c4O=new A.TX(1,"partial")
B.c4P=new A.TX(2,"full")
B.of=new A.TX(3,"finish")})();(function staticFields(){$.wz=C.cJ()
$.cC_=null
$.cNA=!1
$.cNB=C.b([A.cDO(),A.dpq(),A.dpv(),A.dpw(),A.dpx(),A.dpy(),A.dpz(),A.dpA(),A.dpB(),A.dpC(),A.dpr(),A.dps(),A.dpt(),A.dpu(),A.cDO(),A.cDO()],C.S("D<y(rv,y,y)>"))
$.iq=null
$.cIk=C.cJ()})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"dv7","cWd",()=>A.cBH(B.rD,B.Mx,257,286,15))
x($,"dv6","cWc",()=>A.cBH(B.Qe,B.ry,0,30,15))
x($,"dv5","cWb",()=>A.cBH(null,B.aIa,0,19,7))
x($,"drz","cUe",()=>A.amH(B.bks))
x($,"dry","cUd",()=>A.amH(B.b7u))
x($,"dyT","cwN",()=>{var v=null,u="ISOSpeed"
return C.H([11,A.b7("ProcessingSoftware",B.cg,v),254,A.b7("SubfileType",B.dr,1),255,A.b7("OldSubfileType",B.dr,1),256,A.b7("ImageWidth",B.dr,1),257,A.b7("ImageLength",B.dr,1),258,A.b7("BitsPerSample",B.bY,1),259,A.b7("Compression",B.bY,1),262,A.b7("PhotometricInterpretation",B.bY,1),263,A.b7("Thresholding",B.bY,1),264,A.b7("CellWidth",B.bY,1),265,A.b7("CellLength",B.bY,1),266,A.b7("FillOrder",B.bY,1),269,A.b7("DocumentName",B.cg,v),270,A.b7("ImageDescription",B.cg,v),271,A.b7("Make",B.cg,v),272,A.b7("Model",B.cg,v),273,A.b7("StripOffsets",B.dr,v),274,A.b7("Orientation",B.bY,1),277,A.b7("SamplesPerPixel",B.bY,1),278,A.b7("RowsPerStrip",B.dr,1),279,A.b7("StripByteCounts",B.dr,1),280,A.b7("MinSampleValue",B.bY,1),281,A.b7("MaxSampleValue",B.bY,1),282,A.b7("XResolution",B.ey,1),283,A.b7("YResolution",B.ey,1),284,A.b7("PlanarConfiguration",B.bY,1),285,A.b7("PageName",B.cg,v),286,A.b7("XPosition",B.ey,1),287,A.b7("YPosition",B.ey,1),290,A.b7("GrayResponseUnit",B.bY,1),291,A.b7("GrayResponseCurve",B.ay,v),292,A.b7("T4Options",B.ay,v),293,A.b7("T6Options",B.ay,v),296,A.b7("ResolutionUnit",B.bY,1),297,A.b7("PageNumber",B.bY,2),300,A.b7("ColorResponseUnit",B.ay,v),301,A.b7("TransferFunction",B.bY,768),305,A.b7("Software",B.cg,v),306,A.b7("DateTime",B.cg,v),315,A.b7("Artist",B.cg,v),316,A.b7("HostComputer",B.cg,v),317,A.b7("Predictor",B.bY,1),318,A.b7("WhitePoint",B.ey,2),319,A.b7("PrimaryChromaticities",B.ey,6),320,A.b7("ColorMap",B.bY,v),321,A.b7("HalftoneHints",B.bY,2),322,A.b7("TileWidth",B.dr,1),323,A.b7("TileLength",B.dr,1),324,A.b7("TileOffsets",B.dr,v),325,A.b7("TileByteCounts",B.ay,v),326,A.b7("BadFaxLines",B.ay,v),327,A.b7("CleanFaxData",B.ay,v),328,A.b7("ConsecutiveBadFaxLines",B.ay,v),332,A.b7("InkSet",B.ay,v),333,A.b7("InkNames",B.ay,v),334,A.b7("NumberofInks",B.ay,v),336,A.b7("DotRange",B.ay,v),337,A.b7("TargetPrinter",B.cg,v),338,A.b7("ExtraSamples",B.ay,v),339,A.b7("SampleFormat",B.bY,1),340,A.b7("SMinSampleValue",B.ay,v),341,A.b7("SMaxSampleValue",B.ay,v),342,A.b7("TransferRange",B.ay,v),343,A.b7("ClipPath",B.ay,v),512,A.b7("JPEGProc",B.ay,v),513,A.b7("JPEGInterchangeFormat",B.ay,v),514,A.b7("JPEGInterchangeFormatLength",B.ay,v),529,A.b7("YCbCrCoefficients",B.ey,3),530,A.b7("YCbCrSubSampling",B.bY,1),531,A.b7("YCbCrPositioning",B.bY,1),532,A.b7("ReferenceBlackWhite",B.ey,6),700,A.b7("ApplicationNotes",B.bY,1),18246,A.b7("Rating",B.bY,1),33421,A.b7("CFARepeatPatternDim",B.ay,v),33422,A.b7("CFAPattern",B.ay,v),33423,A.b7("BatteryLevel",B.ay,v),33432,A.b7("Copyright",B.cg,v),33434,A.b7("ExposureTime",B.ey,1),33437,A.b7("FNumber",B.ey,v),33723,A.b7("IPTC-NAA",B.dr,1),34665,A.b7("ExifOffset",B.ay,v),34675,A.b7("InterColorProfile",B.ay,v),34850,A.b7("ExposureProgram",B.bY,1),34852,A.b7("SpectralSensitivity",B.cg,v),34853,A.b7("GPSOffset",B.ay,v),34855,A.b7(u,B.dr,1),34856,A.b7("OECF",B.ay,v),34864,A.b7("SensitivityType",B.bY,1),34866,A.b7("RecommendedExposureIndex",B.dr,1),34867,A.b7(u,B.dr,1),36864,A.b7("ExifVersion",B.i1,v),36867,A.b7("DateTimeOriginal",B.cg,v),36868,A.b7("DateTimeDigitized",B.cg,v),36880,A.b7("OffsetTime",B.cg,v),36881,A.b7("OffsetTimeOriginal",B.cg,v),36882,A.b7("OffsetTimeDigitized",B.cg,v),37121,A.b7("ComponentsConfiguration",B.i1,v),37122,A.b7("CompressedBitsPerPixel",B.ay,v),37377,A.b7("ShutterSpeedValue",B.ay,v),37378,A.b7("ApertureValue",B.ay,v),37379,A.b7("BrightnessValue",B.ay,v),37380,A.b7("ExposureBiasValue",B.ay,v),37381,A.b7("MaxApertureValue",B.ay,v),37382,A.b7("SubjectDistance",B.ay,v),37383,A.b7("MeteringMode",B.ay,v),37384,A.b7("LightSource",B.ay,v),37385,A.b7("Flash",B.ay,v),37386,A.b7("FocalLength",B.ay,v),37396,A.b7("SubjectArea",B.ay,v),37500,A.b7("MakerNote",B.i1,v),37510,A.b7("UserComment",B.i1,v),37520,A.b7("SubSecTime",B.ay,v),37521,A.b7("SubSecTimeOriginal",B.ay,v),37522,A.b7("SubSecTimeDigitized",B.ay,v),40091,A.b7("XPTitle",B.ay,v),40092,A.b7("XPComment",B.ay,v),40093,A.b7("XPAuthor",B.ay,v),40094,A.b7("XPKeywords",B.ay,v),40095,A.b7("XPSubject",B.ay,v),40960,A.b7("FlashPixVersion",B.ay,v),40961,A.b7("ColorSpace",B.bY,1),40962,A.b7("ExifImageWidth",B.bY,1),40963,A.b7("ExifImageLength",B.bY,1),40964,A.b7("RelatedSoundFile",B.ay,v),40965,A.b7("InteroperabilityOffset",B.ay,v),41483,A.b7("FlashEnergy",B.ay,v),41484,A.b7("SpatialFrequencyResponse",B.ay,v),41486,A.b7("FocalPlaneXResolution",B.ay,v),41487,A.b7("FocalPlaneYResolution",B.ay,v),41488,A.b7("FocalPlaneResolutionUnit",B.ay,v),41492,A.b7("SubjectLocation",B.ay,v),41493,A.b7("ExposureIndex",B.ay,v),41495,A.b7("SensingMethod",B.ay,v),41728,A.b7("FileSource",B.ay,v),41729,A.b7("SceneType",B.ay,v),41730,A.b7("CVAPattern",B.ay,v),41985,A.b7("CustomRendered",B.ay,v),41986,A.b7("ExposureMode",B.ay,v),41987,A.b7("WhiteBalance",B.ay,v),41988,A.b7("DigitalZoomRatio",B.ay,v),41989,A.b7("FocalLengthIn35mmFilm",B.ay,v),41990,A.b7("SceneCaptureType",B.ay,v),41991,A.b7("GainControl",B.ay,v),41992,A.b7("Contrast",B.ay,v),41993,A.b7("Saturation",B.ay,v),41994,A.b7("Sharpness",B.ay,v),41995,A.b7("DeviceSettingDescription",B.ay,v),41996,A.b7("SubjectDistanceRange",B.ay,v),42016,A.b7("ImageUniqueID",B.ay,v),42032,A.b7("CameraOwnerName",B.cg,v),42033,A.b7("BodySerialNumber",B.cg,v),42034,A.b7("LensSpecification",B.ay,v),42035,A.b7("LensMake",B.cg,v),42036,A.b7("LensModel",B.cg,v),42037,A.b7("LensSerialNumber",B.cg,v),42240,A.b7("Gamma",B.ey,1),50341,A.b7("PrintIM",B.ay,v),59932,A.b7("Padding",B.ay,v),59933,A.b7("OffsetSchema",B.ay,v),65e3,A.b7("OwnerName",B.cg,v),65001,A.b7("SerialNumber",B.cg,v)],y.p,C.S("akG"))})
w($,"dug","aRa",()=>C.JC(511))
w($,"duh","cwx",()=>C.JC(511))
w($,"duj","cwy",()=>A.cKv(2041))
w($,"duk","cwz",()=>A.cKv(225))
w($,"dui","qy",()=>C.JC(766))
x($,"dsS","cUX",()=>A.cJa(0,0,0))
x($,"dvB","pi",()=>C.JC(1))
x($,"dvC","qA",()=>A.d47(D.T.gal($.pi()),0,null))
x($,"dvu","ph",()=>A.d5X(1))
x($,"dvv","qz",()=>J.cYL(D.dx.gal($.ph()),0,null))
x($,"dvw","ik",()=>C.d6_(1))
x($,"dvy","m0",()=>J.cwY(D.cs.gal($.ik()),0,null))
x($,"dvx","FZ",()=>A.d2I(D.cs.gal($.ik())))
x($,"dvr","aRd",()=>C.czv(1))
x($,"dvs","cwB",()=>A.cNi(D.de.gal($.aRd()),0))
x($,"dvp","cEs",()=>C.bdh(1))
x($,"dvq","cWt",()=>A.cNi(D.ho.gal($.cEs()),0))
x($,"dvz","cEt",()=>A.das(1))
x($,"dvA","cWv",()=>{var v=$.cEt()
return A.d2J(v.gal(v))})})()};
(a=>{a["70Z7TmJKJt++d9iBDd7CoCqh4MA="]=a.current})($__dart_deferred_initializers__);