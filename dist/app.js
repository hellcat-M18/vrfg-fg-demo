var pt={enabled:!1,model:"fg_ncorr",size:"auto",compare:!1,genOnly:!1,showStats:!0,engine:"wgsl",fp16:!0,gain:1,smooth:0,mult:2},ht={spire_b1_luma:"\u88DC\u9593 SPIRE b1 luma (\u6700\u65B0\u30FBN \u89E3\u50CF\u5EA6\u3092\u8F1D\u5EA6\u5316\uFF0BRefine W8A8\uFF0Bdot4 8bit \u63A8\u8AD6\u3067 b1 \u03B4 \u306A\u3057\u3088\u308A\u3055\u3089\u306B\u9AD8\u901F\u3001\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_b1_nodelta:"\u88DC\u9593 SPIRE b1 \u03B4 \u306A\u3057 (b1 Spring \u304B\u3089 1/4 \u6BB5\u306E \xB13 \u898B\u76F4\u3057 \u03B4 \u3068 post_gamma \u3092\u5916\u3057\u3066\u7D04 17% \u901F\u304F\u3001\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FBSpring \u3067\u5B66\u7FD2 \u5168\u4F53 64\xD725k\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_b1_spring:"\u88DC\u9593 SPIRE b1 Spring (\u5927\u304D\u306A\u52D5\u304D\uFF1A\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FBLK \u306A\u3057\u30FB\u7C97\u3044 3 \u6BB5\u306F\u76F8\u95A2\u3060\u3051\u3092\u8AAD\u3080 \u03B3\u30FBSpring \u3067\u5B66\u7FD2 100k\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_pass4_ps2_s2d:"\u88DC\u9593 SPIRE pass4\uFF0Bps2\uFF0BS2D (\u6700\u65B0\u30FBpass4\uFF0Bps2 \u306E\u4E0A\u306B 1.2 \u306E S2D Refine \u3092 2 \u6BB5\u76EE\u306B\u5F8C\u304B\u3089 50k\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_pass4_ps2:"\u88DC\u9593 SPIRE pass4\uFF0Bps2 (1.0 \u306E\u672C\u4F53\uFF0B\u6BB5\u306E\u9593\u306E\u7279\u5FB4 4ch\uFF0B\u5B66\u7FD2\u3057\u305F\u62E1\u5927 PixelShuffle 2\xD72\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001100k\u3001WGSL \u306E\u307F)",spire_1_2:"\u88DC\u9593 SPIRE 1.2 (g8h4\uFF0BS2D Refine 12ch flow_mask\u30FB\u51688bit W8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u300150k\u3001WGSL \u306E\u307F)",spire_1_1:"\u88DC\u9593 SPIRE 1.1 (g8h4\uFF0B2\u6BB5Refine [4,8] flow_mask\u30FB\u51688bit W8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_postg_w8a8:"\u88DC\u9593 SPIRE post_gamma W8A8 (\u51688bit QAT\uFF0Bsnorm8\uFF0Bpost_gamma\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_g8h4_w8a8:"\u88DC\u9593 SPIRE g8h4 W8A8 (\u8D85\u8EFD\u91CF \u221264% MAC\u30FB7.9k\u91CD\u307F\u30FB\u51688bit QAT\uFF0Bsnorm8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_postg:"\u88DC\u9593 SPIRE post_gamma (fp32\u30FB\u03B4\u5F8C\u03B31\u56DE\u4ED5\u4E0A\u3052\uFF0Btemporal\uFF0B\u6B62\u307E\u3063\u305F\u7B87\u6240\u306E\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire:"\u88DC\u9593 SPIRE (temporal\u30FB\u5171\u6709\u30D4\u30E9\u30DF\u30C3\u30C9\uFF0B\u6B62\u307E\u3063\u305F\u7B87\u6240\u306E\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",vi_disrule:"\u88DC\u9593 VRFG i_dis\uFF0B\u6B62\u307E\u3063\u305F\u7B87\u6240\u306E\u898F\u5247 (\u524D\u5F8C\u3067\u8272\u304C\u307B\u307C\u540C\u3058\u753B\u7D20\u306F\u30EF\u30FC\u30D7\u3057\u306A\u3044\u5E73\u5747\u3001\u03C4=0.01\u3001WGSL \u306E\u307F)",vi_disfine:"\u88DC\u9593 VRFG i_dis_fine (\u30D6\u30ED\u30C3\u30AF\u30DE\u30C3\u30C1\u30F3\u30B0\u306E\u4EE3\u308F\u308A\u306B DIS \u3092 1/2 \u306E\u6BB5\u307E\u3067\uFF0B\u5C0F\u578BNN\u3001\u88DC\u6B63\u6BB5\u306A\u3057\u3001WGSL \u306E\u307F)",vi_dis:"\u88DC\u9593 VRFG i_dis (\u30D6\u30ED\u30C3\u30AF\u30DE\u30C3\u30C1\u30F3\u30B0\u306E\u4EE3\u308F\u308A\u306B DIS\uFF08OpenCV \u306E ULTRAFAST \u76F8\u5F53\uFF09\uFF0B\u5C0F\u578BNN\u3001\u88DC\u6B63\u6BB5\u306A\u3057\u3001WGSL \u306E\u307F)",vi_light:"\u88DC\u9593 VRFG i_refine_light_ov (\u5B57\u5E55\u30FBUI \u306E\u91CD\u306D\u5408\u308F\u305B\u3067\u5B66\u7FD2\u3001\u88DC\u6B63\u6BB5\u3092 1\xD71 \u3067\u8EFD\u91CF\u5316\u3001WGSL \u306E\u307F)",vi_refine:"\u88DC\u9593 VRFG i_refine_bi (\u53CC\u65B9\u5411\u30FBcost volume\u30FB\u30D5\u30EB\u89E3\u50CF\u5EA6\u306E\u88DC\u6B63\u6BB5\u30FB\u8272\u306E\u88DC\u6B63\u3001LPIPS \u3067 RIFE lite \u8D85\u3048\u3001WGSL \u306E\u307F)",vi_shuffle:"\u88DC\u9593 VRFG i_shuffle (i_core \u306E\u62E1\u5927\u3092\u30D4\u30AF\u30BB\u30EB\u30B7\u30E3\u30C3\u30D5\u30EB\u306B\u3001LPIPS \u6539\u5584\u3001WGSL \u306E\u307F)",vi_core:"\u88DC\u9593 VRFG i_core (\u534A\u30D5\u30EC\u30FC\u30E0\u9045\u5EF6\u3001\u30D6\u30ED\u30C3\u30AF\u30DE\u30C3\u30C1\u30F3\u30B0\uFF0B\u5C0F\u578BNN\u3001WGSL \u306E\u307F)",rife_v425lite:"\u88DC\u9593 RIFE 4.25 lite (\u534A\u30D5\u30EC\u30FC\u30E0\u9045\u5EF6)",rife_v425:"\u88DC\u9593 RIFE 4.25 (\u534A\u30D5\u30EC\u30FC\u30E0\u9045\u5EF6)",fg_ncorr:"n_corr: cost volume (6.2 GMAC, val \u6700\u826F)",fg_nratio:"n_ratio: \u52D5\u304D\u3092\u5927\u80C6\u306B (\u8868\u793A\u4E0A\u306E\u4F4D\u7F6E\u306E\u640D\u5931)",fg_nb:"n_base: s2d8\u30FB\u5207\u308A\u51FA\u3057448 (\u6BD4\u8F03\u7528)",fg_c:"C (\u65E7\u57FA\u6E96, 5.0 GMAC@540p)",fg_s2d8:"s2d8 (\u65E7, \u5165\u53E3\u3092\u8EFD\u91CF\u5316)"};function it(s,e){return s!=="auto"?s.split("x").map(Number):e>0&&e<=400?[640,352]:[960,544]}function gt(s){return s==="spire_b1_luma"||s==="spire_b1_spring"||s==="spire_b1_nodelta"?64:32}function mt(s,e,t,r=32){let[n,o]=it(s,t);if(!(e>0&&t>0))return[n,o];let c=e/t,u=Math.sqrt(n*o*c),i=Math.sqrt(n*o/c),f=Math.min(1,e/u,t/i);u*=f,i*=f;let a=(l,g)=>Math.max(2*r,Math.min(Math.round(l/r),Math.floor(g/r))*r);return[a(u,Math.max(e,2*r)),a(i,Math.max(t,2*r))]}async function rt(){if(!("gpu"in navigator))throw new Error("WebGPU is not available in this browser");let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s)throw new Error("No WebGPU adapter");let t=["shader-f16","timestamp-query","float32-filterable","subgroups"].filter(n=>s.features.has(n));return{device:await s.requestDevice({requiredFeatures:t,requiredLimits:{maxStorageBufferBindingSize:s.limits.maxStorageBufferBindingSize,maxBufferSize:s.limits.maxBufferSize,maxStorageBuffersPerShaderStage:Math.min(16,s.limits.maxStorageBuffersPerShaderStage)}}),adapterInfo:s.info,f16:t.includes("shader-f16"),timestamps:t.includes("timestamp-query")}}var xt=()=>{throw new Error("onnxruntime-web is not bundled in the web demo")},Te={create:xt},$e={fromGpuBuffer:xt},xe={wasm:{},webgpu:{}};function ke(s){let e=[],t=r=>{typeof r=="string"&&e.push(r)};Array.isArray(s.in)?s.in.forEach(t):t(s.in),t(s.a),s.op!=="conv"&&s.op!=="deconv"&&t(s.b);for(let r of[s.base,s.init,s.flow,s.fwd,s.bwd,s.res,s.prev])t(r);return e}function Pe(s){let e=s.out?[s.out]:[];return s.op==="bimatch"&&s.cost&&e.push(s.cost),e}var _e=s=>{let e=String(Math.fround(s));return/[.eE]/.test(e)?e:`${e}.0`},Ie=class{constructor(e=()=>"f32"){this.stOf=e}stOf;bufs=[];decl=[];names=new Map;types=new Map;in(e){return this.bind(e,"read")}out(e){return this.bind(e,"read_write")}rd(e,t){let r=this.types.get(e);if(r==="snorm8")throw new Error("Src.rd: packed tensor");let n=this.names.get(e);return r==="f16"?`f32(${n}[${t}])`:`${n}[${t}]`}wr(e,t,r){let n=this.types.get(e);if(n==="snorm8")throw new Error("Src.wr: packed tensor");let o=this.names.get(e);return n==="f16"?`${o}[${t}] = f16(${r});`:`${o}[${t}] = ${r};`}hasF16(){for(let e of this.types.values())if(e==="f16")return!0;return!1}bind(e,t){let r=this.names.get(e);if(!r){r=`b${this.bufs.length}`;let n=this.stOf(e);if(n==="snorm8")throw new Error("Src.bind: packed tensor");this.decl.push(`@group(0) @binding(${this.bufs.length}) var<storage, ${t}> ${r}: array<${n}>;`),this.bufs.push(e),this.names.set(e,r),this.types.set(e,n)}return r}};function Se(s,e,t,r,n,o,c,u,i=f=>f){e.in(t);let f=(a,l)=>i(e.rd(t,`base + ${a} * ${r}u + ${l}`));return`
fn ${s}(x: u32, y: u32, c: u32) -> f32 {
  let sx = max((f32(x) + 0.5) * ${r}.0 / ${o}.0 - 0.5, 0.0);
  let sy = max((f32(y) + 0.5) * ${n}.0 / ${c}.0 - 0.5, 0.0);
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, ${r-1}u); let y1 = min(y0 + 1u, ${n-1}u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * ${r*n}u;
  return mix(mix(${f("y0","x0")}, ${f("y0","x1")}, tx), mix(${f("y1","x0")}, ${f("y1","x1")}, tx), ty) * ${_e(u)};
}`}function st(s,e,t,r,n=()=>"f32"){let o=s.ops,c=new Map,u=new Map;o.forEach((b,v)=>{for(let $ of Pe(b))c.set($,v);for(let $ of ke(b))u.has($)||u.set($,[]),u.get($).push(v)});let i=b=>u.get(b)??[],f=b=>{let v=s.tensors[b];return{c:v.c,s:v.s,w:t/v.s,h:r/v.s}},a=new Set,l=b=>b!==void 0&&!a.has(b),g=(b,v)=>b.op==="conv"&&Array.isArray(b.in)&&b.in.length===1&&b.in[0]===v&&b.k===1&&b.s===1&&b.p===0&&b.cin===3&&b.cout===1&&(!b.act||b.act==="none")&&!b.res,_=(b,v,$)=>b.op==="pool"&&b.in===v&&b.r===$,w=(b,v)=>`${_e(e[b.b])} + ${v}.x * ${_e(e[b.w])} + ${v}.y * ${_e(e[b.w+1])} + ${v}.z * ${_e(e[b.w+2])}`,P=[],M=b=>{if(b===void 0||o[b].op!=="midflow")return;let v=o[b],$=c.get(v.fwd),F=c.get(v.bwd);if($===void 0||F===void 0||o[$].op!=="resize"||o[F].op!=="resize")return;let k=f(v.fwd),U=f(v.out);if(k.c!==2||U.c!==4||k.w!==U.w||k.h!==U.h||f(v.bwd).w!==U.w)return;let D=o[$].in,I=o[F].in,j=f(D),G=f(I);if(!(j.c!==2||G.c!==2))return{m:b,rf:$,rb:F,fs:D,bs:I,w:U.w,h:U.h,fns:q=>Se("upF",q,D,j.w,j.h,U.w,U.h,o[$].mul??1)+Se("upB",q,I,G.w,G.h,U.w,U.h,o[F].mul??1),expr:`let fv = vec2f(upF(x, y, 0u), upF(x, y, 1u));
  let bv = vec2f(upB(x, y, 0u), upB(x, y, 1u));
  let m = 0.25 * (bv - fv);`}};for(let b of Object.keys(s.tensors)){if(c.has(b))continue;let v=f(b);if(v.c!==3||v.s!==1||t%32||r%32)continue;let $=i(b).filter(D=>l(D)&&g(o[D],b)),F=i(b).filter(D=>l(D)&&_(o[D],b,4)),k=$.map(D=>{let I=[],j=o[D].out;for(;I.length<5;){let G=i(j).find(q=>l(q)&&_(o[q],j,2));if(G===void 0)break;I.push(G),j=o[G].out}return I}),U=[...$,...k.flat(),...F];U.length<2||(U.forEach(D=>a.add(D)),P.push({ops:U,reads:[b],label:"front",kernels:D=>{let I=new Ie(n);I.in(b);let j=t*r,G=k.filter(p=>p.length).length,q=G,V="",O=0,K=[[],[],[],[],[],[]];$.forEach((p,m)=>{let x=o[p];V+=`
  var c${m}: array<f32, 4>;
  for (var q = 0u; q < 4u; q++) { c${m}[q] = ${w(x,"px[q]")}; }`,D.has(x.out)&&(I.out(x.out),V+=`
  for (var q = 0u; q < 4u; q++) { ${I.wr(x.out,`(y0 + q / 2u) * ${t}u + x0 + q % 2u`,`c${m}[q]`)} }`);let E=k[m];if(!E.length)return;let L=O++,A=o[E[0]].out;D.has(A)&&I.out(A),V+=`
  { let v = (((c${m}[0] + c${m}[1]) + c${m}[2]) + c${m}[3]) / 4.0;
    sh[${L*256}u + li] = v;${D.has(A)?`
    ${I.wr(A,`(wid.y * 16u + lid.y) * ${t/2}u + wid.x * 16u + lid.x`,"v")}`:""} }`;for(let H=2;H<=E.length;H++){let T=32>>H,W=o[E[H-1]].out;D.has(W)&&I.out(W),K[H].push(`
    if (on) {
      let b = ${L*256}u + (2u * lid.y) * ${2*T}u + 2u * lid.x;
      v${L} = (((sh[b] + sh[b + 1u]) + sh[b + ${2*T}u]) + sh[b + ${2*T+1}u]) / 4.0;${D.has(W)?`
      ${I.wr(W,`(wid.y * ${T}u + lid.y) * ${t>>H}u + wid.x * ${T}u + lid.x`,`v${L}`)}`:""}
    }`),K[H].push(`
    if (on) { sh[${L*256}u + lid.y * ${T}u + lid.x] = v${L}; }`)}});for(let p=2;p<=5;p++){if(!K[p].length)continue;let m=32>>p,x=K[p].filter((L,A)=>A%2===0),E=K[p].filter((L,A)=>A%2===1);V+=`
  workgroupBarrier();
  {
    let on = lid.x < ${m}u && lid.y < ${m}u;
    ${Array.from({length:G},(L,A)=>`var v${A} = 0.0;`).join(" ")}
    ${x.join("")}
    workgroupBarrier();
    ${E.join("")}
  }`}if(F.length){let p=F.filter(m=>D.has(o[m].out)).map(m=>{let x=o[m].out;return I.out(x),x});V+=`
  for (var c = 0u; c < 3u; c++) { sh[(${q}u + c) * 256u + li] = ((px[0][c] + px[1][c]) + px[2][c]) + px[3][c]; }
  workgroupBarrier();
  if (lid.x < 8u && lid.y < 8u) {
    let b = (2u * lid.y) * 16u + 2u * lid.x;
    let oi = (wid.y * 8u + lid.y) * ${t/4}u + wid.x * 8u + lid.x;
    for (var c = 0u; c < 3u; c++) {
      let sb = (${q}u + c) * 256u + b;
      let v = (((sh[sb] + sh[sb + 1u]) + sh[sb + 16u]) + sh[sb + 17u]) / 16.0;
      ${p.map(m=>I.wr(m,`c * ${j/16}u + oi`,"v")).join(" ")}
    }
  }`}let B=Math.max(1,G+(F.length?3:0));return[{code:(I.hasF16()?`enable f16;
`:"")+`
${I.decl.join(`
`)}
var<workgroup> sh: array<f32, ${256*B}>;
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 16u + lid.x;
  let x0 = wid.x * 32u + lid.x * 2u; let y0 = wid.y * 32u + lid.y * 2u;
  var px: array<vec3f, 4>;
  for (var q = 0u; q < 4u; q++) {
    let i = (y0 + q / 2u) * ${t}u + x0 + q % 2u;
    px[q] = vec3f(${I.rd(b,"i")}, ${I.rd(b,`${j}u + i`)}, ${I.rd(b,`${2*j}u + i`)});
  }${V}
}`,bufs:I.bufs,wg:[t/32,r/32,1]}]}}))}for(let[b,v]of o.entries()){if(v.op!=="midflow"||a.has(b))continue;let $=M(b);if(!$||!l($.rf)||!l($.rb)||$.w%16||$.h%16)continue;let{w:F,h:k}=$,U=v.fwd,D=v.bwd,I=v.out,j=i(U).filter(B=>l(B)&&_(o[B],U,4)),G=i(D).filter(B=>l(B)&&_(o[B],D,4)),q=i(I).filter(B=>{let z=o[B];if(!l(B)||z.op!=="warp"||z.flow!==I||z.fc!==0&&z.fc!==2)return!1;let p=f(z.in);return p.c===3&&p.w===F&&p.h===k}),V=q.map(B=>i(o[B].out).filter(z=>l(z)&&g(o[z],o[B].out))),O=q.map(B=>i(o[B].out).filter(z=>l(z)&&_(o[z],o[B].out,4))),K=[$.rf,$.rb,b,...j,...G,...q,...V.flat(),...O.flat()];K.forEach(B=>a.add(B)),P.push({ops:K,reads:[$.fs,$.bs,...q.map(B=>o[B].in)],label:"mid",kernels:B=>{let z=new Ie(n),p=F*k,m=$.fns(z),x=$.expr,E=[],L=T=>{let W=o[T].out;return B.has(W)&&z.out(W),B.has(W)?W:void 0};B.has(U)&&(z.out(U),x+=`
  ${z.wr(U,"i","fv.x")} ${z.wr(U,`${p}u + i`,"fv.y")}`),B.has(D)&&(z.out(D),x+=`
  ${z.wr(D,"i","bv.x")} ${z.wr(D,`${p}u + i`,"bv.y")}`),B.has(I)&&(z.out(I),x+=`
  ${z.wr(I,"i","m.x")} ${z.wr(I,`${p}u + i`,"m.y")} ${z.wr(I,`${2*p}u + i`,"-m.x")} ${z.wr(I,`${3*p}u + i`,"-m.y")}`);for(let T of j)for(let W=0;W<2;W++)E.push([`fv[${W}]`,L(T),W]);for(let T of G)for(let W=0;W<2;W++)E.push([`bv[${W}]`,L(T),W]);q.forEach((T,W)=>{let Z=o[T];z.in(Z.in);let Q=Z.fc===0?"":"-";x+=`
  var w${W}: vec3f;
  {
    let sx = clamp(f32(x) + ${Q}m.x, 0.0, ${F-1}.0);
    let sy = clamp(f32(y) + ${Q}m.y, 0.0, ${k-1}.0);
    let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
    let x1 = min(x0 + 1u, ${F-1}u); let y1 = min(y0 + 1u, ${k-1}u);
    let tx = sx - f32(x0); let ty = sy - f32(y0);
    for (var c = 0u; c < 3u; c++) {
      let base = c * ${p}u;
      w${W}[c] = mix(mix(${z.rd(Z.in,"base + y0 * "+F+"u + x0")}, ${z.rd(Z.in,"base + y0 * "+F+"u + x1")}, tx),
                     mix(${z.rd(Z.in,"base + y1 * "+F+"u + x0")}, ${z.rd(Z.in,"base + y1 * "+F+"u + x1")}, tx), ty);
    }
  }`,B.has(Z.out)&&(z.out(Z.out),x+=`
  ${z.wr(Z.out,"i",`w${W}.x`)} ${z.wr(Z.out,`${p}u + i`,`w${W}.y`)} ${z.wr(Z.out,`${2*p}u + i`,`w${W}.z`)}`);for(let Y of V[W])B.has(o[Y].out)&&(z.out(o[Y].out),x+=`
  ${z.wr(o[Y].out,"i",w(o[Y],`w${W}`))}`);for(let Y of O[W])for(let ee=0;ee<3;ee++)E.push([`w${W}[${ee}]`,L(Y),ee])});let A=E.filter(T=>T[1]);return A.length&&(x+=`
  ${A.map(([T],W)=>`sh[${W*256}u + li] = ${T};`).join(`
  `)}
  workgroupBarrier();
  for (var t = li; t < ${16*A.length}u; t += 256u) {
    let ch = t / 16u; let o = t % 16u; let ox = o % 4u; let oy = o / 4u;
    var s = 0.0;
    for (var j = 0u; j < 4u; j++) { for (var q = 0u; q < 4u; q++) { s += sh[ch * 256u + (oy * 4u + j) * 16u + ox * 4u + q]; } }
    let v = s / 16.0;
    let oi = (wid.y * 4u + oy) * ${F/4}u + wid.x * 4u + ox;
    ${A.map(([,T,W],Z)=>`${Z?"else ":""}if (ch == ${Z}u) { ${z.wr(T,`${W*(p/16)}u + oi`,"v")} }`).join(`
    `)}
  }`),[{code:(z.hasF16()?`enable f16;
`:"")+`
${z.decl.join(`
`)}
${A.length?`var<workgroup> sh: array<f32, ${256*A.length}>;`:""}
${m}
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 16u + lid.x;
  let x = wid.x * 16u + lid.x; let y = wid.y * 16u + lid.y;
  let i = y * ${F}u + x;
  ${x}
}`,bufs:z.bufs,wg:[F/16,k/16,1]}]}})}for(let[b,v]of o.entries()){if(v.op!=="add"||a.has(b))continue;let $=v.b,F=[v.a,$].map(p=>{let m=c.get(p);if(!l(m)||o[m].op!=="resize"||i(p).length!==1)return;let x=c.get(o[m].in);if(!(!l(x)||o[x].op!=="slice"||i(o[m].in).length!==1))return{rr:m,sl:x}}),k=F[1]?1:F[0]?0:-1;if(k<0)continue;let{rr:U,sl:D}=F[k],I=k===1?v.a:$,j=o[D].in,G=f(v.out),q=f(j),V=f(o[D].out);if(f(I).w!==G.w||f(I).c!==V.c||G.w%16||G.h%16)continue;let O=M(c.get(I)),K=!!O&&G.c===4&&G.w===O.w&&G.h===O.h,B=[];for(let p of i(j)){if(!l(p)||p===D||o[p].op!=="slice"||f(o[p].out).c!==1)continue;let m=i(o[p].out);if(m.length!==1||!l(m[0])||o[m[0]].op!=="sigmoid")continue;let x=i(o[m[0]].out);if(x.length!==1||!l(x[0])||o[x[0]].op!=="resize")continue;let E=f(o[x[0]].out);if(!(E.w!==G.w||E.h!==G.h)){B=[p,m[0],x[0]];break}}let z=[D,U,b,...B];z.forEach(p=>a.add(p)),P.push({ops:z,reads:[j,...K?[O.fs,O.bs]:[I]],label:"tail",kernels:p=>{let m=new Ie(n),x=G.w*G.h;m.in(j);let E=o[D],L=Se("upH",m,j,q.w,q.h,G.w,G.h,o[U].mul??1,T=>`(${T} * ${_e(E.mul??1)})`),A="";if(K?(L+=O.fns(m),A+=O.expr+`
  let dv = array<f32, 4>(m.x, m.y, -m.x, -m.y);`):(m.in(I),A+=`
  var dv: array<f32, ${V.c}>;
  for (var c = 0u; c < ${V.c}u; c++) { dv[c] = ${m.rd(I,`c * ${x}u + i`)}; }`),p.has(v.out)){m.out(v.out);let T=k===1?"dv[c] + r":"r + dv[c]";A+=`
  for (var c = 0u; c < ${V.c}u; c++) { let r = upH(x, y, ${E.c0??0}u + c); ${m.wr(v.out,`c * ${x}u + i`,T)} }`}if(B.length&&p.has(o[B[2]].out)){let T=o[B[0]];L+=Se("upM",m,j,q.w,q.h,G.w,G.h,o[B[2]].mul??1,W=>`(1.0 / (1.0 + exp(-(${W} * ${_e(T.mul??1)}))))`),m.out(o[B[2]].out),A+=`
  ${m.wr(o[B[2]].out,"i",`upM(x, y, ${T.c0??0}u)`)}`}return[{code:(m.hasF16()?`enable f16;
`:"")+`
${m.decl.join(`
`)}
${L}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = gid.x; let y = gid.y;
  let i = y * ${G.w}u + x;
  ${A}
}`,bufs:m.bufs,wg:[G.w/16,G.h/16,1]}]}})}return P}async function bt(s){let[e,t]=await Promise.all([fetch(`${s}.json`),fetch(`${s}.bin`)]);if(!e.ok||!t.ok)throw new Error(`${s}.json/.bin \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093 (npm run fg-models)`);let r=await e.json(),n=new Float32Array(await t.arrayBuffer());if(r.format!=="vrfg-ir/1"||n.length!==r.weightCount)throw new Error(`invalid model ${s}`);return{ir:r,weights:n}}var ae=8;function h(s,e,t,r){return`@group(0) @binding(${s}) var<storage, ${e}> ${r}: array<${t==="snorm8"||t==="i8"?"u32":t}>;`}function d(s,e){if(s==="snorm8"||s==="i8")throw new Error("sread: packed tensor");return s==="f16"?`f32(${e})`:e}function y(s,e,t){if(s==="snorm8"||s==="i8")throw new Error("swrite: packed tensor");return s==="f16"?`${e} = f16(${t});`:`${e} = ${t};`}function N(s){return s?`enable f16;
`:""}function Ft(s){let e=new Float32Array([s]),t=new Uint32Array(e.buffer)[0],r=t>>>16&32768,n=t>>>23&255,o=t&8388607;if(n===255)return r|31744|(o?512:0);if(n>142)return r|31744;if(n<103)return r;if(n<113){let u=o|8388608,i=126-n,f=u>>>i;return u&1<<i-1&&f++,r|f}let c=n-112<<10|o>>>13;return((o&8191)>4096||(o&8191)===4096&&c&1)&&c++,r|c}function Ut(s,e,t,r){return r>=8?[4,Math.min(4,t)]:t>=32&&s*e>=8e3?[2,2]:t<=4?[1,1]:[1,Math.min(2,t)]}function Ge(s,e,t){return e==="lrelu"?`${s} = max(${s}, ${s} * ${t.toFixed(6)});`:e==="tanh_snorm8"?`${s} = round(clamp(tanh(clamp(${s}, vec4f(-20.0), vec4f(20.0))), vec4f(-1.0), vec4f(1.0)) * 127.0) / 127.0;`:""}function Me(s,e,t="r"){return s==="snorm8"?`if (c0 < d.cout) { o[(c0 >> 2u) * plane + pi] = pack4x8snorm(${t}); }`:s==="i8"?`if (c0 < d.cout) { o[(c0 >> 2u) * plane + pi] = pack4x8snorm(${t} * ${(1/(e*127)).toExponential(8)}); }`:`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { ${y(s,"o[(c0 + j) * plane + pi]",`${t}[j]`)} } }`}function Bt(s,e,t,r,n,o,c=[],u="f32",i="f32",f=0){let a=e.reduce((v,$)=>v+$,0),l=v=>c[v]??"f32",g=e.map((v,$)=>h(3+$,"read",l($),`in${$}`)).join(`
`),_=Array.from({length:t},(v,$)=>$),w="",P=0;e.forEach((v,$)=>{let F=`(c - ${P}u)`,k=l($),U=k==="snorm8"?`unpack4x8snorm(in${$}[(${F} >> 2u) * planeIn + idx])[${F} & 3u]`:d(k,`in${$}[${F} * planeIn + idx]`);w+=`${$?" else ":""}if (c < ${P+v}u) { v = ${U}; }`,P+=v});let M=Ge("r",r,n),b=c.some(v=>v==="f16")||u==="f16"||i==="f16";return`${N(b)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${g}
${o?h(3+s,"read",u,"rs"):""}
${h(3+s+(o?1:0),"read_write",i,"o")}
var<workgroup> sh: array<vec4f, 100>;
fn readCh(c: u32, idx: u32, planeIn: u32) -> f32 {
  if (c >= ${a}u) { return 0.0; }
  var v = 0.0;
  ${w}
  return v;
}
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  let og = wid.z * ${t}u;
  if (og >= d.cout4) { return; }
  let bx = i32(wid.x * 8u) - 1; let by = i32(wid.y * 8u) - 1;
  let planeIn = d.inW * d.inH;
  ${_.map(v=>`var a${v} = b[og + ${v}u];`).join(" ")}
  for (var cb = 0u; cb < ${a}u; cb += 4u) {
    for (var t = li; t < 100u; t += 64u) {
      let gx = bx + i32(t % 10u); let gy = by + i32(t / 10u);
      var v = vec4f(0.0);
      if (gx >= 0 && gx < i32(d.inW) && gy >= 0 && gy < i32(d.inH)) {
        let idx = u32(gy) * d.inW + u32(gx);
        v = vec4f(readCh(cb, idx, planeIn), readCh(cb + 1u, idx, planeIn), readCh(cb + 2u, idx, planeIn), readCh(cb + 3u, idx, planeIn));
      }
      sh[t] = v;
    }
    workgroupBarrier();
    let base = (lid.y * 10u + lid.x);
    for (var ky = 0u; ky < 3u; ky++) {
      for (var kx = 0u; kx < 3u; kx++) {
        let s = sh[base + ky * 10u + kx];
        let tap = ky * 3u + kx;
        ${_.map(v=>`{ let wb = (og + ${v}u) * ${a*9}u + cb * 9u + tap;
          a${v} += s.x * w[wb];
          if (cb + 1u < ${a}u) { a${v} += s.y * w[wb + 9u]; }
          if (cb + 2u < ${a}u) { a${v} += s.z * w[wb + 18u]; }
          if (cb + 3u < ${a}u) { a${v} += s.w * w[wb + 27u]; } }`).join(`
        `)}
      }
    }
    workgroupBarrier();
  }
  if (ox >= d.outW || oy >= d.outH) { return; }
  let plane = d.outW * d.outH; let pi = oy * d.outW + ox;
  ${_.map(v=>`{ var r = a${v}; let c0 = (og + ${v}u) * 4u;
    ${o?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${d(u,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${M}
    ${Me(i,f)} }`).join(`
  `)}
}`}function Et(s,e,t,r,n,o,c,u,i=.1,f=!1,a=[],l="f32",g="f32",_=0){let w=e.reduce((j,G)=>j+G,0),P=j=>a[j]??"f32",M=e.map((j,G)=>h(3+G,"read",P(G),`in${G}`)).join(`
`),b=Array.from({length:o},(j,G)=>G),v=Array.from({length:u},(j,G)=>G),$=b.flatMap(j=>v.map(G=>`var a${j}_${G} = b[og + ${j}u];`)).join(`
  `),F="",k=0;for(let j=0;j<s;j++){let G=P(j);if(t===1&&r===1&&n===0){let q=G==="snorm8"?`unpack4x8snorm(in${j}[(ci >> 2u) * d.inH * d.inW + oy * d.inW + ix])[ci & 3u]`:d(G,`in${j}[row + ix]`);F+=`
  for (var ci = 0u; ci < ${e[j]}u; ci++) {
    let row = ci * d.inH * d.inW + oy * d.inW;
    let wi = ${k}u + ci;
    ${b.map(V=>`let w${V} = w[(og + ${V}u) * ${w}u + wi];`).join(" ")}
    ${v.map(V=>`{ let ix = ox0 + ${V}u; if (ix < d.inW) { let v = ${q}; ${b.map(O=>`a${O}_${V} += v * w${O};`).join(" ")} } }`).join(`
    `)}
  }`}else{let q=G==="snorm8"?`unpack4x8snorm(in${j}[(ci >> 2u) * d.inH * d.inW + u32(iy) * d.inW + u32(ix)])[ci & 3u]`:d(G,`in${j}[row + u32(ix)]`);F+=`
  for (var ci = 0u; ci < ${e[j]}u; ci++) {
    let base = ci * d.inH * d.inW;
    for (var ky = 0u; ky < ${t}u; ky++) {
      let iy = i32(oy * ${r}u + ky) - ${n};
      if (iy < 0 || iy >= i32(d.inH)) { continue; }
      let row = base + u32(iy) * d.inW;
      for (var kx = 0u; kx < ${t}u; kx++) {
        let wi = (${k}u + ci) * ${t*t}u + ky * ${t}u + kx;
        ${b.map(V=>`let w${V} = w[(og + ${V}u) * ${w*t*t}u + wi];`).join(" ")}
        ${v.map(V=>`{ let ix = i32((ox0 + ${V}u) * ${r}u + kx) - ${n};
          if (ix >= 0 && ix < i32(d.inW)) { let v = ${q}; ${b.map(O=>`a${O}_${V} += v * w${O};`).join(" ")} } }`).join(`
        `)}
      }
    }
  }`}k+=e[j]}let U=Ge("r",c,i),D=v.map(j=>`
  if (ox0 + ${j}u < d.outW) {
    ${b.map(G=>`{ var r = a${G}_${j}; let c0 = (og + ${G}u) * 4u; let pi = oy * d.outW + ox0 + ${j}u;
      ${f?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${d(l,"rs[(c0 + j) * plane + pi]")}; } }`:""}
      ${U}
      ${Me(g,_)} }`).join(`
    `)}
  }`).join(""),I=a.some(j=>j==="f16")||l==="f16"||g==="f16";return`${N(I)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${M}
${f?h(3+s,"read",l,"rs"):""}
${h(3+s+(f?1:0),"read_write",g,"o")}
@compute @workgroup_size(${ae}, ${ae})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let ox0 = gid.x * ${u}u; let oy = gid.y;
  if (ox0 >= d.outW || oy >= d.outH) { return; }
  let og = gid.z * ${o}u;
  if (og >= d.cout4) { return; }
  let plane = d.outW * d.outH;
  ${$}
  ${F}
  ${D}
}`}var Gt=(s="f32",e=[])=>{let t=o=>e[o]??"f32",r=o=>d(s,o),n=s==="f16"||e.some(o=>o==="f16");return`${N(n)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"f0")}
${h(2,"read",s,"f1")}
${h(3,"read",s,"f2")}
${h(4,"read_write",t(0),"x")}
${h(5,"read_write",t(1),"x0")}
${h(6,"read_write",t(2),"x1")}
${h(7,"read_write",t(3),"x2")}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h;
  let i = gid.y * d.w + gid.x;
  for (var c = 0u; c < 3u; c++) {
    let a = ${r("f0[c * n + i]")} * 2.0 - 1.0;
    let b = ${r("f1[c * n + i]")} * 2.0 - 1.0;
    let e = ${r("f2[c * n + i]")} * 2.0 - 1.0;
    ${y(t(0),"x[c * n + i]","a")} ${y(t(0),"x[(3u + c) * n + i]","b")} ${y(t(0),"x[(6u + c) * n + i]","e")}
    ${y(t(0),"x[(9u + c) * n + i]","b - a")} ${y(t(0),"x[(12u + c) * n + i]","e - b")}
    ${y(t(1),"x0[c * n + i]","a")} ${y(t(2),"x1[c * n + i]","b")} ${y(t(3),"x2[c * n + i]","e")}
  }
}`},Mt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, c: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let ib = gid.z * d.inW * d.inH + gid.y * 2u * d.inW + gid.x * 2u;
  ${y(e,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]",`(${d(s,"a[ib]")} + ${d(s,"a[ib + 1u]")} + ${d(s,"a[ib + d.inW]")} + ${d(s,"a[ib + d.inW + 1u]")}) * 0.25`)}
}`,zt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { w: u32, h: u32, c: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  var s = 0.0;
  for (var c = 0u; c < d.c; c++) { let v = ${d(s,"a[c * n + i]")}; s += v * v; }
  let k = 1.0 / sqrt(s + 1e-24);
  for (var c = 0u; c < d.c; c++) { ${y(e,"o[c * n + i]",`${d(s,"a[c * n + i]")} * k`)} }
}`,Ct=(s="f32",e="f32",t="f32")=>`${N(s==="f16"||e==="f16"||t==="f16")}
struct D { w: u32, h: u32, c: u32, r: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"b")}
${h(3,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let k = 2u * d.r + 1u;
  let dy = i32(gid.z / k) - i32(d.r);   // one displacement per z
  let dx = i32(gid.z % k) - i32(d.r);
  let y = i32(gid.y) + dy; let x = i32(gid.x) + dx;
  var s = 0.0;
  if (y >= 0 && y < i32(d.h) && x >= 0 && x < i32(d.w)) {
    let j = u32(y) * d.w + u32(x);
    for (var c = 0u; c < d.c; c++) { s += ${d(s,"a[c * n + i]")} * ${d(e,"b[c * n + j]")}; }
  }
  ${y(t,"o[gid.z * n + i]","s")}
}`,Dt=(s="f32",e="f32")=>{let t=s==="f16"||e==="f16",r=n=>d(s,`a[${n}]`);return`${N(t)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, mul: f32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let sx = max((f32(gid.x) + 0.5) * f32(d.inW) / f32(d.outW) - 0.5, 0.0);
  let sy = max((f32(gid.y) + 0.5) * f32(d.inH) / f32(d.outH) - 0.5, 0.0);
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.inW - 1u); let y1 = min(y0 + 1u, d.inH - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = gid.z * d.inW * d.inH;
  let v = mix(mix(${r("base + y0 * d.inW + x0")}, ${r("base + y0 * d.inW + x1")}, tx),
              mix(${r("base + y1 * d.inW + x0")}, ${r("base + y1 * d.inW + x1")}, tx), ty);
  ${y(e,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]","v * d.mul")}
}`};function At(s,e,t,r,n,o="f32",c="f32"){let u=Array.from({length:n},(f,a)=>a);return`${N(o==="f16"||c==="f16")}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${h(3,"read",o,"a")}
${h(4,"read_write",c,"o")}
@compute @workgroup_size(${ae}, ${ae})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let ox = gid.x; let oy = gid.y;
  if (ox >= d.outW || oy >= d.outH) { return; }
  let og = gid.z * ${n}u;
  if (og >= d.cout4) { return; }
  ${u.map(f=>`var a${f} = b[og + ${f}u];`).join(" ")}
  for (var ci = 0u; ci < ${s}u; ci++) {
    let base = ci * d.inH * d.inW;
    for (var ky = (oy + ${r}u) % ${t}u; ky < ${e}u; ky += ${t}u) {
      let ny = i32(oy) + ${r} - i32(ky);
      if (ny < 0) { continue; }
      let iy = u32(ny) / ${t}u;
      if (iy >= d.inH) { continue; }
      for (var kx = (ox + ${r}u) % ${t}u; kx < ${e}u; kx += ${t}u) {
        let nx = i32(ox) + ${r} - i32(kx);
        if (nx < 0) { continue; }
        let ix = u32(nx) / ${t}u;
        if (ix >= d.inW) { continue; }
        let v = ${d(o,"a[base + iy * d.inW + ix]")};
        let wi = ci * ${e*e}u + ky * ${e}u + kx;
        ${u.map(f=>`a${f} += v * w[(og + ${f}u) * ${s*e*e}u + wi];`).join(" ")}
      }
    }
  }
  let plane = d.outW * d.outH; let pi = oy * d.outW + ox;
  ${u.map(f=>`{ let c0 = (og + ${f}u) * 4u; for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { ${y(c,"o[(c0 + j) * plane + pi]",`a${f}[j]`)} } } }`).join(`
  `)}
}`}function Tt(s,e,t,r,n,o,c,u,i=!1,f=[],a="f32",l="f32",g=0){let _=e.reduce((k,U)=>k+U,0),w=t*t,P=k=>f[k]??"f32",M=e.map((k,U)=>h(3+U,"read",P(U),`in${U}`)).join(`
`),b="",v=0;e.forEach((k,U)=>{let D=`(ci - ${v}u)`,I=P(U),j=I==="snorm8"?`unpack4x8snorm(in${U}[(${D} >> 2u) * d.inH * d.inW + idx])[${D} & 3u]`:d(I,`in${U}[${D} * d.inH * d.inW + idx]`);b+=`${U?" else ":""}if (ci < ${v+k}u) { v = ${j}; }`,v+=k});let $=i?`
  let svec = subgroupAdd(acc);
  let nSg = 64u / sgs;
  if (li % sgs == 0u) { part[li / sgs] = svec; }
  if (nSg > 1u) { workgroupBarrier(); }
  if (li == 0u) {
    var sum = part[0];
    for (var si = 1u; si < nSg; si++) { sum += part[si]; }
    var rv = sum + b[og];`:`
  part[li] = acc;
  workgroupBarrier();
  for (var st = 32u; st > 0u; st >>= 1u) {
    if (li < st) { part[li] += part[li + st]; }
    workgroupBarrier();
  }
  if (li == 0u) {
    var rv = part[0] + b[og];`,F=f.some(k=>k==="f16")||a==="f16"||l==="f16";return`${N(F)}${i?`enable subgroups;
`:""}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${M}
${u?h(3+s,"read",a,"rs"):""}
${h(3+s+(u?1:0),"read_write",l,"o")}
var<workgroup> part: array<vec4f, 64>;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32${i?", @builtin(subgroup_size) sgs: u32":""}) {
  let ox = wid.x; let oy = wid.y; let og = wid.z;
  var acc = vec4f(0.0);
  for (var t = li; t < ${_*w}u; t += 64u) {
    let ci = t / ${w}u; let r = t % ${w}u; let ky = r / ${t}u; let kx = r % ${t}u;
    let iy = i32(oy * ${r}u + ky) - ${n}; let ix = i32(ox * ${r}u + kx) - ${n};
    if (iy < 0 || iy >= i32(d.inH) || ix < 0 || ix >= i32(d.inW)) { continue; }
    let idx = u32(iy) * d.inW + u32(ix);
    var v = 0.0;
    ${b}
    acc += v * w[og * ${_*w}u + t];
  }
  ${$}
    let plane = d.outW * d.outH; let pi = oy * d.outW + ox; let c0 = og * 4u;
    ${u?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { rv[j] += ${d(a,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${Ge("rv",o,c)}
    ${Me(l,g,"rv")}
  }
}`}function nt(s,e,t,r){let n=s.map(a=>Math.ceil(a/4)),o=n.reduce((a,l)=>a+l,0),c=s.map((a,l)=>{let g=e[l]??"f32",_=(t[l]??1)/(r*127),w=_.toExponential(8),P;return g==="i8"&&(t[l]??1)===1?P=`return in${l}[wg * planeIn + idx];`:g==="snorm8"&&Math.abs(_-1)<1e-4?P=`return in${l}[wg * planeIn + idx];`:g==="snorm8"?P=`return pack4x8snorm(unpack4x8snorm(in${l}[wg * planeIn + idx]) * ${w});`:P=`let cb = wg * 4u;
  let v0 = ${d(g,`in${l}[cb * planeIn + idx]`)};
  let v1 = select(0.0, ${d(g,`in${l}[min(cb + 1u, ${a-1}u) * planeIn + idx]`)}, cb + 1u < ${a}u);
  let v2 = select(0.0, ${d(g,`in${l}[min(cb + 2u, ${a-1}u) * planeIn + idx]`)}, cb + 2u < ${a}u);
  let v3 = select(0.0, ${d(g,`in${l}[min(cb + 3u, ${a-1}u) * planeIn + idx]`)}, cb + 3u < ${a}u);
  return pack4x8snorm(vec4f(v0, v1, v2, v3) * ${w});`,`fn readW${l}(wg: u32, idx: u32, planeIn: u32) -> u32 {
  ${P}
}`}).join(`
`),u="",i=0;n.forEach((a,l)=>{u+=`${l?" else ":""}if (wi < ${i+a}u) { return readW${l}(wi - ${i}u, idx, planeIn); }`,i+=a});let f=`${c}
fn readWord(wi: u32, idx: u32, planeIn: u32) -> u32 {
  ${u}
  return 0u;
}`;return{wCounts:n,wTotal:o,readWord:f}}function It(s,e,t,r,n,o,c,u,i,f,a,l){let{wCounts:g,wTotal:_,readWord:w}=nt(e,c,a,f),P=e.map((k,U)=>h(3+U,"read",c[U]??"f32",`in${U}`)).join(`
`),M=Array.from({length:t},(k,U)=>U),b=Ge("r",r,n),v=c.some(k=>k==="f16")||u==="f16"||i==="f16",$="",F=0;return e.forEach((k,U)=>{for(let D=0;D<g[U];D++)$+=`sh[sb + ${F+D}u] = readW${U}(${D}u, idx, planeIn); `;F+=g[U]}),`${N(v)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4u>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${P}
${o?h(3+s,"read",u,"rs"):""}
${h(3+s+(o?1:0),"read_write",i,"o")}
var<workgroup> sh: array<u32, ${100*_}>;
${w}
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  let og = wid.z * ${t}u;
  if (og >= d.cout4) { return; }
  let bx = i32(wid.x * 8u) - 1; let by = i32(wid.y * 8u) - 1;
  let planeIn = d.inW * d.inH;
  for (var t = li; t < 100u; t += 64u) {
    let gx = bx + i32(t % 10u); let gy = by + i32(t / 10u);
    let sb = t * ${_}u;
    if (gx >= 0 && gx < i32(d.inW) && gy >= 0 && gy < i32(d.inH)) {
      let idx = u32(gy) * d.inW + u32(gx);
      ${$}
    } else {
      for (var wi = 0u; wi < ${_}u; wi++) { sh[sb + wi] = 0u; }
    }
  }
  workgroupBarrier();
  if (ox >= d.outW || oy >= d.outH) { return; }
  ${M.map(k=>`var a${k} = vec4i(0);`).join(" ")}
  let base = lid.y * 10u + lid.x;
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let sbase = (base + ky * 10u + kx) * ${_}u;
      let tap = ky * 3u + kx;
      for (var wi = 0u; wi < ${_}u; wi++) {
        let xv = sh[sbase + wi];
        ${M.map(k=>`{ let wv = w[((og + ${k}u) * ${9*_}u) + tap * ${_}u + wi];
          a${k}.x += dot4I8Packed(xv, wv.x); a${k}.y += dot4I8Packed(xv, wv.y);
          a${k}.z += dot4I8Packed(xv, wv.z); a${k}.w += dot4I8Packed(xv, wv.w); }`).join(`
        `)}
      }
    }
  }
  let plane = d.outW * d.outH; let pi = oy * d.outW + ox;
  ${M.map(k=>`{ var r = vec4f(a${k}) * b[d.cout4 + og + ${k}u] + b[og + ${k}u]; let c0 = (og + ${k}u) * 4u;
    ${o?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${d(u,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${b}
    ${Me(i,l)} }`).join(`
  `)}
}`}function jt(s,e,t,r,n,o,c,u,i,f,a,l,g,_,w,P){let{wCounts:M,wTotal:b,readWord:v}=nt(e,a,w,_),$=t*t,F=e.map((O,K)=>h(3+K,"read",a[K]??"f32",`in${K}`)).join(`
`),k=Array.from({length:o},(O,K)=>K),U=Array.from({length:u},(O,K)=>K),D=k.flatMap(O=>U.map(K=>`var a${O}_${K} = vec4i(0);`)).join(`
  `),I=Ge("r",c,i),j=a.some(O=>O==="f16")||l==="f16"||g==="f16",G="",q=0;for(let O=0;O<s;O++){let K=M[O];t===1&&r===1&&n===0?G+=`
  for (var wg = 0u; wg < ${K}u; wg++) {
    let wi = ${q}u + wg;
    ${k.map(B=>`let w${B} = w[(og + ${B}u) * ${b}u + wi];`).join(" ")}
    ${U.map(B=>`{ let ix = ox0 + ${B}u; if (ix < d.inW) { let xv = readW${O}(wg, oy * d.inW + ix, planeIn);
      ${k.map(z=>`a${z}_${B}.x += dot4I8Packed(xv, w${z}.x); a${z}_${B}.y += dot4I8Packed(xv, w${z}.y); a${z}_${B}.z += dot4I8Packed(xv, w${z}.z); a${z}_${B}.w += dot4I8Packed(xv, w${z}.w);`).join(" ")} } }`).join(`
    `)}
  }`:G+=`
  for (var wg = 0u; wg < ${K}u; wg++) {
    for (var ky = 0u; ky < ${t}u; ky++) {
      let iy = i32(oy * ${r}u + ky) - ${n};
      if (iy < 0 || iy >= i32(d.inH)) { continue; }
      let row = u32(iy) * d.inW;
      for (var kx = 0u; kx < ${t}u; kx++) {
        let wi = (ky * ${t}u + kx) * ${b}u + ${q}u + wg;
        ${k.map(B=>`let w${B} = w[(og + ${B}u) * ${$*b}u + wi];`).join(" ")}
        ${U.map(B=>`{ let ix = i32((ox0 + ${B}u) * ${r}u + kx) - ${n};
          if (ix >= 0 && ix < i32(d.inW)) { let xv = readW${O}(wg, row + u32(ix), planeIn);
            ${k.map(z=>`a${z}_${B}.x += dot4I8Packed(xv, w${z}.x); a${z}_${B}.y += dot4I8Packed(xv, w${z}.y); a${z}_${B}.z += dot4I8Packed(xv, w${z}.z); a${z}_${B}.w += dot4I8Packed(xv, w${z}.w);`).join(" ")} } }`).join(`
        `)}
      }
    }
  }`,q+=K}let V=U.map(O=>`
  if (ox0 + ${O}u < d.outW) {
    ${k.map(K=>`{ var r = vec4f(a${K}_${O}) * b[d.cout4 + og + ${K}u] + b[og + ${K}u]; let c0 = (og + ${K}u) * 4u; let pi = oy * d.outW + ox0 + ${O}u;
      ${f?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${d(l,"rs[(c0 + j) * plane + pi]")}; } }`:""}
      ${I}
      ${Me(g,P)} }`).join(`
    `)}
  }`).join("");return`${N(j)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4u>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${F}
${f?h(3+s,"read",l,"rs"):""}
${h(3+s+(f?1:0),"read_write",g,"o")}
${v}
@compute @workgroup_size(${ae}, ${ae})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let ox0 = gid.x * ${u}u; let oy = gid.y;
  if (ox0 >= d.outW || oy >= d.outH) { return; }
  let og = gid.z * ${o}u;
  if (og >= d.cout4) { return; }
  let planeIn = d.inW * d.inH; let plane = d.outW * d.outH;
  ${D}
  ${G}
  ${V}
}`}function Wt(s,e,t,r,n,o,c,u,i,f,a,l,g,_,w){let{wTotal:P,readWord:M}=nt(e,f,_,g),b=t*t,v=e.map((k,U)=>h(3+U,"read",f[U]??"f32",`in${U}`)).join(`
`),$=i?`
  let svec = subgroupAdd(acc);
  let nSg = 64u / sgs;
  if (li % sgs == 0u) { part[li / sgs] = svec; }
  if (nSg > 1u) { workgroupBarrier(); }
  if (li == 0u) {
    var sum = part[0];
    for (var si = 1u; si < nSg; si++) { sum += part[si]; }
    var rv = vec4f(sum) * b[d.cout4 + og] + b[og];`:`
  part[li] = acc;
  workgroupBarrier();
  for (var st = 32u; st > 0u; st >>= 1u) {
    if (li < st) { part[li] += part[li + st]; }
    workgroupBarrier();
  }
  if (li == 0u) {
    var rv = vec4f(part[0]) * b[d.cout4 + og] + b[og];`,F=f.some(k=>k==="f16")||a==="f16"||l==="f16";return`${N(F)}${i?`enable subgroups;
`:""}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4u>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${v}
${u?h(3+s,"read",a,"rs"):""}
${h(3+s+(u?1:0),"read_write",l,"o")}
var<workgroup> part: array<vec4i, 64>;
${M}
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32${i?", @builtin(subgroup_size) sgs: u32":""}) {
  let ox = wid.x; let oy = wid.y; let og = wid.z;
  let planeIn = d.inW * d.inH;
  var acc = vec4i(0);
  for (var t = li; t < ${b*P}u; t += 64u) {
    let tap = t / ${P}u; let wi = t % ${P}u;
    let ky = tap / ${t}u; let kx = tap % ${t}u;
    let iy = i32(oy * ${r}u + ky) - ${n}; let ix = i32(ox * ${r}u + kx) - ${n};
    if (iy < 0 || iy >= i32(d.inH) || ix < 0 || ix >= i32(d.inW)) { continue; }
    let xv = readWord(wi, u32(iy) * d.inW + u32(ix), planeIn);
    let wv = w[og * ${b*P}u + t];
    acc.x += dot4I8Packed(xv, wv.x); acc.y += dot4I8Packed(xv, wv.y);
    acc.z += dot4I8Packed(xv, wv.z); acc.w += dot4I8Packed(xv, wv.w);
  }
  ${$}
    let plane = d.outW * d.outH; let pi = oy * d.outW + ox; let c0 = og * 4u;
    ${u?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { rv[j] += ${d(a,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${Ge("rv",o,c)}
    ${Me(l,w,"rv")}
  }
}`}var Lt=1024,Rt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { outW: u32, outH: u32, r: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let inW = d.outW / d.r; let inH = d.outH / d.r;
  let ci = gid.z * d.r * d.r + (gid.y % d.r) * d.r + (gid.x % d.r);
  ${y(e,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]",d(s,"a[ci * inW * inH + (gid.y / d.r) * inW + gid.x / d.r]"))}
}`,yt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { n: u32, c0: u32, p0: u32, p1: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.n) { return; }
  ${y(e,"o[gid.y * d.n + gid.x]",`${d(s,"a[(d.c0 + gid.y) * d.n + gid.x]")} * d.mul`)}
}`,Ot=(s="f32",e="f32",t="f32")=>`${N(s==="f16"||e==="f16"||t==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"b")}
${h(3,"read_write",t,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.y * 65535u * 256u + gid.x;
  if (i >= d.n) { return; }
  ${y(t,"o[i]",`${d(s,"a[i]")} + ${d(e,"b[i]")}`)}
}`,qt=(s="f32")=>`${N(s==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32, v: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read_write",s,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.n) { return; }
  ${y(s,"o[gid.x]","d.v")}
}`,Ht=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.n) { return; }
  ${y(e,"o[gid.x]",`1.0 / (1.0 + exp(-${d(s,"a[gid.x]")}))`)}
}`,St=(s="f32",e="f32",t="f32")=>{let r=s==="f16"||e==="f16"||t==="f16",n=o=>s==="snorm8"?`unpack4x8snorm(a[(gid.z >> 2u) * n + ${o}])[gid.z & 3u]`:d(s,`a[base + ${o}]`);return`${N(r)}
struct D { w: u32, h: u32, fc: u32, p0: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"fl")}
${h(3,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let sx = clamp(f32(gid.x) + d.mul * ${d(e,"fl[d.fc * n + i]")}, 0.0, f32(d.w - 1u));
  let sy = clamp(f32(gid.y) + d.mul * ${d(e,"fl[(d.fc + 1u) * n + i]")}, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = gid.z * n;
  ${y(t,"o[base + i]",`mix(mix(${n("y0 * d.w + x0")}, ${n("y0 * d.w + x1")}, tx),
                    mix(${n("y1 * d.w + x0")}, ${n("y1 * d.w + x1")}, tx), ty)`)}
}`},Nt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, r: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let base = gid.z * d.inW * d.inH;
  var s = 0.0;
  for (var j = 0u; j < d.r; j++) {
    let row = base + (gid.y * d.r + j) * d.inW + gid.x * d.r;
    for (var i = 0u; i < d.r; i++) { s += ${d(s,"a[row + i]")}; }
  }
  ${y(e,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]","s / f32(d.r * d.r)")}
}`,Vt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { w: u32, h: u32, k: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let base = gid.z * d.w * d.h;
  let hk = i32(d.k / 2u);
  var s = 0.0; var n = 0.0;
  for (var y = i32(gid.y) - hk; y <= i32(gid.y) + hk; y++) {
    if (y < 0 || y >= i32(d.h)) { continue; }
    for (var x = i32(gid.x) - hk; x <= i32(gid.x) + hk; x++) {
      if (x < 0 || x >= i32(d.w)) { continue; }
      s += ${d(s,"a[base + u32(y) * d.w + u32(x)]")}; n += 1.0;
    }
  }
  let i = base + gid.y * d.w + gid.x;
  ${y(e,"o[i]",`${d(s,"a[i]")} - s / n`)}
}`,we=8;function Kt(s,e="f32",t="f32",r="f32",n="f32"){let o=2*s+1;return`${N(e==="f16"||t==="f16"||r==="f16"||n==="f16")}
struct D { w: u32, h: u32, k: u32, p0: u32, penalty: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",e,"a")}
${h(2,"read",t,"b")}
${h(3,"read",r,"base")}
${h(4,"read_write",n,"o")}
var<workgroup> cost: array<f32, ${we*o*o}>;
fn sub(cm: f32, c0: f32, cp: f32) -> f32 {
  let den = 2.0 * (max(cm, cp) - c0);
  if (den > 1e-9) { return clamp((cm - cp) / den, -0.5, 0.5); }
  return 0.0;
}
@compute @workgroup_size(${o}, ${we})
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let cell = wid.x * ${we}u + lid.y;        // cells in row-major order
  let n2 = d.w * d.h;
  let valid = cell < n2;
  let cx = i32(cell % d.w); let cy = i32(cell / d.w);
  let W = i32(d.w); let H = i32(d.h);
  let hk = i32(d.k / 2u);
  let dy = i32(lid.x) - ${s};
  let cb = lid.y * ${o*o}u + lid.x * ${o}u;
  if (valid) {
    var s: array<f32, ${o}>;
    var n = 0.0;
    for (var qy = cy - hk; qy <= cy + hk; qy++) {
      if (qy < 0 || qy >= H) { continue; }
      let by = u32(clamp(qy + dy, 0, H - 1)) * d.w;
      let ay = u32(qy) * d.w;
      for (var qx = cx - hk; qx <= cx + hk; qx++) {
        if (qx < 0 || qx >= W) { continue; }
        let av = ${d(e,"a[ay + u32(qx)]")};
        n += 1.0;
        for (var j = 0; j < ${o}; j++) {
          s[j] += abs(av - ${d(t,`b[by + u32(clamp(qx + j - ${s}, 0, W - 1))]`)});
        }
      }
    }
    for (var j = 0; j < ${o}; j++) {
      let dx = j - ${s};
      cost[cb + u32(j)] = s[j] / n + d.penalty * sqrt(f32(dx * dx + dy * dy));
    }
  }
  workgroupBarrier();
  if (!valid || lid.x != 0u) { return; }
  let c = lid.y * ${o*o}u;
  var best = 3.4e38; var bi = 0;
  for (var t = 0; t < ${o*o}; t++) {
    let v = cost[c + u32(t)];
    if (v < best) { best = v; bi = t; }
  }
  let iy = bi / ${o}; let ix = bi % ${o};
  let c0 = best;
  var cxm = c0; var cxp = c0; var cym = c0; var cyp = c0;
  if (ix > 0) { cxm = cost[c + u32(bi - 1)]; }
  if (ix < ${o-1}) { cxp = cost[c + u32(bi + 1)]; }
  if (iy > 0) { cym = cost[c + u32(bi - ${o})]; }
  if (iy < ${o-1}) { cyp = cost[c + u32(bi + ${o})]; }
  ${y(n,"o[cell]",`${d(r,"base[cell]")} + f32(ix - ${s}) + sub(cxm, c0, cxp)`)}
  ${y(n,"o[n2 + cell]",`${d(r,"base[n2 + cell]")} + f32(iy - ${s}) + sub(cym, c0, cyp)`)}
}`}var Yt=(s="f32",e="f32",t="f32")=>{let r=s==="f16"||e==="f16"||t==="f16",n=o=>d(s,`a[${o}]`);return`${N(r)}
struct D { w: u32, h: u32, p0: u32, p1: u32, sign: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"base")}
${h(3,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let half = vec2f(f32(gid.z % 2u), f32(gid.z / 2u)) * 0.5;
  let sx = clamp(f32(gid.x) + d.sign * (${d(e,"base[i]")} + half.x), 0.0, f32(d.w - 1u));
  let sy = clamp(f32(gid.y) + d.sign * (${d(e,"base[n + i]")} + half.y), 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  ${y(t,"o[gid.z * n + i]",`mix(mix(${n("y0 * d.w + x0")}, ${n("y0 * d.w + x1")}, tx), mix(${n("y1 * d.w + x0")}, ${n("y1 * d.w + x1")}, tx), ty)`)}
}`};function Xt(s,e="f32",t="f32",r="f32",n="f32",o="f32"){let c=2*s+1;return`${N(e==="f16"||t==="f16"||r==="f16"||n==="f16"||o==="f16")}
struct D { w: u32, h: u32, k: u32, p0: u32, penalty: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",e,"a")}
${h(2,"read",t,"b")}
${h(3,"read",r,"base")}
${h(4,"read_write",n,"o")}
${h(5,"read_write",o,"oc")}
var<workgroup> cost: array<f32, ${we*c*c}>;
fn sub(cm: f32, c0: f32, cp: f32) -> f32 {
  let den = 2.0 * (max(cm, cp) - c0);
  if (den > 1e-9) { return clamp((cm - cp) / den, -0.5, 0.5); }
  return 0.0;
}
fn par(m: i32) -> i32 { return ((m % 2) + 2) % 2; }
@compute @workgroup_size(${c}, ${we})
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let cell = wid.x * ${we}u + lid.y;
  let n2 = d.w * d.h;
  let valid = cell < n2;
  let cx = i32(cell % d.w); let cy = i32(cell / d.w);
  let W = i32(d.w); let H = i32(d.h);
  let hk = i32(d.k / 2u);
  let my = i32(lid.x) - ${s};
  let py = par(my); let ky = (my - py) / 2;
  let cb = lid.y * ${c*c}u + lid.x * ${c}u;
  if (valid) {
    var s: array<f32, ${c}>;
    var n = 0.0;
    for (var qy = cy - hk; qy <= cy + hk; qy++) {
      if (qy < 0 || qy >= H) { continue; }
      let ay = u32(clamp(qy - ky, 0, H - 1)) * d.w;
      let by = u32(clamp(qy + ky, 0, H - 1)) * d.w;
      for (var qx = cx - hk; qx <= cx + hk; qx++) {
        if (qx < 0 || qx >= W) { continue; }
        n += 1.0;
        for (var j = 0; j < ${c}; j++) {
          let mx = j - ${s};
          let px = par(mx); let kx = (mx - px) / 2;
          let ch = u32(py * 2 + px) * n2;
          s[j] += abs(${d(e,"a[ch + ay + u32(clamp(qx - kx, 0, W - 1))]")} - ${d(t,"b[ch + by + u32(clamp(qx + kx, 0, W - 1))]")});
        }
      }
    }
    for (var j = 0; j < ${c}; j++) {
      let mx = j - ${s};
      cost[cb + u32(j)] = s[j] / n + d.penalty * sqrt(f32(mx * mx + my * my));
    }
  }
  workgroupBarrier();
  if (!valid || lid.x != 0u) { return; }
  let c = lid.y * ${c*c}u;
  var best = 3.4e38; var bi = 0;
  for (var t = 0; t < ${c*c}; t++) {
    let v = cost[c + u32(t)];
    if (v < best) { best = v; bi = t; }
  }
  let iy = bi / ${c}; let ix = bi % ${c};
  let c0 = best;
  var cxm = c0; var cxp = c0; var cym = c0; var cyp = c0;
  if (ix > 0) { cxm = cost[c + u32(bi - 1)]; }
  if (ix < ${c-1}) { cxp = cost[c + u32(bi + 1)]; }
  if (iy > 0) { cym = cost[c + u32(bi - ${c})]; }
  if (iy < ${c-1}) { cyp = cost[c + u32(bi + ${c})]; }
  ${y(n,"o[cell]",`${d(r,"base[cell]")} + (f32(ix - ${s}) + sub(cxm, c0, cxp)) * 0.5`)}
  ${y(n,"o[n2 + cell]",`${d(r,"base[n2 + cell]")} + (f32(iy - ${s}) + sub(cym, c0, cyp)) * 0.5`)}
  ${y(o,"oc[cell]","c0")}
}`}function Qt(s,e,t,r="f32",n="f32",o="f32"){let c=s*e,u=8*t+2*c,i=2*s+1;return`${N(r==="f16"||n==="f16"||o==="f16")}
struct D { w: u32, h: u32, r: u32, step: u32, cell: u32, p0: u32, p1: u32, p2: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",r,"a")}
${h(2,"read",n,"b")}
${h(3,"read_write",o,"o")}
var<workgroup> ta: array<f32, ${u*u}>;
var<workgroup> tb: array<f32, ${u*u}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let ow = d.w / ${t}u; let oh = d.h / ${t}u;
  let li = lid.y * 8u + lid.x;
  let gx = i32(wid.x * ${8*t}u) - ${c}; let gy = i32(wid.y * ${8*t}u) - ${c};
  for (var t = li; t < ${u*u}u; t += 64u) {
    let y = u32(clamp(gy + i32(t / ${u}u), 0, i32(d.h) - 1)); let x = u32(clamp(gx + i32(t % ${u}u), 0, i32(d.w) - 1));
    ta[t] = ${d(r,"a[y * d.w + x]")}; tb[t] = ${d(n,"b[y * d.w + x]")};
  }
  workgroupBarrier();
  let cx = wid.x * 8u + lid.x; let cy = wid.y * 8u + lid.y;
  if (cx >= ow || cy >= oh) { return; }
  for (var z = 0u; z < ${i*i}u; z++) {
    let dy = (i32(z / ${i}u) - ${s}) * ${e}; let dx = (i32(z % ${i}u) - ${s}) * ${e};
    var s = 0.0;
    for (var j = 0; j < ${t}; j++) {
      let y = i32(lid.y) * ${t} + j + ${c};
      let ay = u32(y + dy) * ${u}u; let by = u32(y - dy) * ${u}u;
      for (var i = 0; i < ${t}; i++) {
        let x = i32(lid.x) * ${t} + i + ${c};
        s += abs(ta[ay + u32(x + dx)] - tb[by + u32(x - dx)]);
      }
    }
    ${y(o,"o[z * ow * oh + cy * ow + cx]",`s / f32(${t*t}u) * d.mul`)}
  }
}`}var Zt=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let base = gid.z * d.w * d.h;
  var p: array<f32, 9>;
  for (var j = 0; j < 3; j++) {
    let y = u32(clamp(i32(gid.y) + j - 1, 0, i32(d.h) - 1));
    for (var i = 0; i < 3; i++) {
      let x = u32(clamp(i32(gid.x) + i - 1, 0, i32(d.w) - 1));
      p[j * 3 + i] = ${d(s,"a[base + y * d.w + x]")};
    }
  }
  ${[[1,2],[4,5],[7,8],[0,1],[3,4],[6,7],[1,2],[4,5],[7,8],[0,3],[5,8],[4,7],[3,6],[1,4],[2,5],[4,7],[4,2],[6,4],[4,2]].map(([r,n])=>`{ let lo = min(p[${r}], p[${n}]); p[${n}] = max(p[${r}], p[${n}]); p[${r}] = lo; }`).join(`
  `)}
  ${y(e,"o[base + gid.y * d.w + gid.x]","p[4] * d.mul")}
}`,Jt=(s="f32",e="f32",t="f32")=>`${N(s==="f16"||e==="f16"||t==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"fwd")}
${h(2,"read",e,"bwd")}
${h(3,"read_write",t,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= 2u * d.n) { return; }
  let m = 0.25 * (${d(e,"bwd[gid.x]")} - ${d(s,"fwd[gid.x]")});
  ${y(t,"o[gid.x]","m")} ${y(t,"o[2u * d.n + gid.x]","-m")}
}`;function ei(s,e=!1,t="f32",r="f32",n="f32",o="f32"){let c=s*s,u=e?`
var<workgroup> part: array<vec4f, ${2*c}>;
var<private> slot = 0u;
fn sum4(l: u32, v: vec4f) -> vec4f {
  let s = subgroupAdd(v);
  let n = ${c}u / sgSize;
  let base = slot * ${c}u;
  slot = 1u - slot;
  if (l % sgSize == 0u) { part[base + l / sgSize] = s; }
  workgroupBarrier();
  var r = part[base];
  for (var i = 1u; i < n; i++) { r += part[base + i]; }
  return r;
}`:`
var<workgroup> red: array<vec4f, ${c}>;
fn sum4(l: u32, v: vec4f) -> vec4f {
  red[l] = v;
  workgroupBarrier();
  for (var s = ${c/2}u; s > 0u; s >>= 1u) {
    if (l < s) { red[l] += red[l + s]; }
    workgroupBarrier();
  }
  let r = red[0];
  workgroupBarrier();
  return r;
}`,i=t==="f16"||r==="f16"||n==="f16"||o==="f16",f=a=>d(r,`b[${a}]`);return`${N(i)}${e?"enable subgroups;":""}
struct D { w: u32, h: u32, px: u32, py: u32, stride: u32, iters: u32, mean: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",t,"a")}
${h(2,"read",r,"b")}
${h(3,"read",n,"init")}
${h(4,"read_write",o,"o")}
${e?"var<private> sgSize: u32;":""}
fn A(x: i32, y: i32) -> f32 {
  return ${d(t,"a[u32(clamp(y, 0, i32(d.h) - 1)) * d.w + u32(clamp(x, 0, i32(d.w) - 1))]")};
}
fn B(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${f("y0 * d.w + x0")}, ${f("y0 * d.w + x1")}, tx), mix(${f("y1 * d.w + x0")}, ${f("y1 * d.w + x1")}, tx), ty);
}
${u}
@compute @workgroup_size(${c})
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) l: u32${e?", @builtin(subgroup_size) sgs: u32":""}) {
  ${e?"sgSize = sgs;":""}
  let st = i32(d.stride);
  let x = i32(wid.x) * st + i32(l % ${s}u); let y = i32(wid.y) * st + i32(l / ${s}u);
  let mn = d.mean != 0u;
  let T = A(x, y);
  var gx = (A(x + 1, y - 1) + 2.0 * A(x + 1, y) + A(x + 1, y + 1) - A(x - 1, y - 1) - 2.0 * A(x - 1, y) - A(x - 1, y + 1)) / 8.0;
  var gy = (A(x - 1, y + 1) + 2.0 * A(x, y + 1) + A(x + 1, y + 1) - A(x - 1, y - 1) - 2.0 * A(x, y - 1) - A(x + 1, y - 1)) / 8.0;
  let gm = sum4(l, vec4f(gx, gy, 0.0, 0.0)) / ${c}.0;
  if (mn) { gx -= gm.x; gy -= gm.y; }
  let hs = sum4(l, vec4f(gx * gx, gx * gy, gy * gy, 0.0));
  var det = hs.x * hs.z - hs.y * hs.y;
  let ok = det > 1e-6 * (hs.x + hs.z) * (hs.x + hs.z) + 1e-6;
  if (!ok) { det = 1.0; }
  let n = d.w * d.h;
  let ci = u32(clamp(i32(wid.y) * st + ${s>>1}, 0, i32(d.h) - 1)) * d.w + u32(clamp(i32(wid.x) * st + ${s>>1}, 0, i32(d.w) - 1));
  let u0 = vec2f(${d(n,"init[ci]")}, ${d(n,"init[n + ci]")});
  var u = u0;
  var bestU = u0; var bestE = 0.0;
  let fx = f32(x); let fy = f32(y);
  // iterations 0..iters-1 update u; the extra pass only scores the last u (as the PyTorch version)
  ${e?`// one sum per iteration: with m = mean(rr), sum((rr - m)^2) = sum(rr^2) - m sum(rr) and
  // sum(g (rr - m)) = sum(g rr) - m sum(g)
  let gs = sum4(l, vec4f(gx, gy, 0.0, 0.0));`:""}
  for (var it = 0u; it <= d.iters; it++) {
    let rr = B(fx + u.x, fy + u.y) - T;
    ${e?`let q = sum4(l, vec4f(rr, rr * rr, gx * rr, gy * rr));
    var s = q.yzw;
    if (mn) { let m = q.x / ${c}.0; s -= m * vec3f(q.x, gs.x, gs.y); }`:`let m = sum4(l, vec4f(rr, 0.0, 0.0, 0.0)).x / ${c}.0;
    let r = select(rr, rr - m, mn);
    let s = sum4(l, vec4f(r * r, gx * r, gy * r, 0.0));`}
    if (it == 0u || s.x < bestE) { bestE = s.x; bestU = u; }
    if (ok) { u -= vec2f(hs.z * s.y - hs.y * s.z, hs.x * s.z - hs.y * s.y) / det; }
  }
  if (length(bestU - u0) > ${s}.0) { bestU = u0; }
  if (l == 0u) {
    let pi = wid.y * d.px + wid.x;
    ${y(o,"o[pi]","bestU.x")} ${y(o,"o[d.px * d.py + pi]","bestU.y")}
  }
}`}var ti=(s="f32",e="f32",t="f32",r="f32")=>{let n=s==="f16"||e==="f16"||t==="f16"||r==="f16",o=c=>d(e,`b[${c}]`);return`${N(n)}
struct D { w: u32, h: u32, px: u32, py: u32, stride: u32, psize: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"b")}
${h(3,"read",t,"pf")}
${h(4,"read_write",r,"o")}
fn B(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${o("y0 * d.w + x0")}, ${o("y0 * d.w + x1")}, tx), mix(${o("y1 * d.w + x0")}, ${o("y1 * d.w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let x = i32(gid.x); let y = i32(gid.y);
  let st = i32(d.stride); let P = i32(d.psize);
  let i = gid.y * d.w + gid.x;
  let T = ${d(s,"a[i]")};
  let np = d.px * d.py;
  var num = vec2f(0.0); var den = 0.0;
  for (var j = max(0, (y - P + st) / st); j <= min(i32(d.py) - 1, y / st); j++) {
    for (var k = max(0, (x - P + st) / st); k <= min(i32(d.px) - 1, x / st); k++) {
      let q = u32(j) * d.px + u32(k);
      let u = vec2f(${d(t,"pf[q]")}, ${d(t,"pf[np + q]")});
      let wgt = 1.0 / max(1.0, abs(B(f32(x) + u.x, f32(y) + u.y) - T));
      num += wgt * u; den += wgt;
    }
  }
  let n = d.w * d.h;
  ${y(r,"o[i]","num.x / den")} ${y(r,"o[n + i]","num.y / den")}
}`};function ii(s,e,t="f32",r="f32",n="f32"){let o=2*s+1,c=o*o,u=8+2*s,i=Array.from({length:c},(w,P)=>P),f=i.map(w=>{let P=Math.floor(w/o)-s,M=w%o-s;return[w,P,M]}),a=i.map(w=>`var a${w} = 0.0;`).join(" "),l=f.map(([w,P,M])=>`a${w} += ta[u32(ly - (${P})) * ${u}u + u32(lx - (${M}))] * tb[u32(ly + (${P})) * ${u}u + u32(lx + (${M}))];`).join(`
    `),g=n==="snorm8"?Array.from({length:Math.ceil(c/4)},(w,P)=>{let M=[0,1,2,3].map(b=>{let v=P*4+b;return v<c?`clamp(a${v} * inv, -1.0, 1.0)`:"0.0"});return`o[${P}u * n + i] = pack4x8snorm(vec4f(${M.join(", ")}));`}).join(" "):i.map(w=>{let P=e?`round(clamp(a${w} * inv, -1.0, 1.0) * 127.0) / 127.0`:`a${w} * inv`;return y(n,`o[${w}u * n + i]`,P)}).join(" ");return`${N(t==="f16"||r==="f16"||n==="f16")}
struct D { w: u32, h: u32, c: u32, r: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",t,"a")}
${h(2,"read",r,"b")}
${h(3,"read_write",n,"o")}
var<workgroup> ta: array<f32, ${u*u}>;
var<workgroup> tb: array<f32, ${u*u}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let n = d.w * d.h;
  let gx = i32(wid.x * 8u) - ${s}; let gy = i32(wid.y * 8u) - ${s};
  let W = i32(d.w) - 1; let H = i32(d.h) - 1;
  ${a}
  for (var c = 0u; c < d.c; c++) {
    let base = c * n;
    for (var t = li; t < ${u*u}u; t += 64u) {
      let y = u32(clamp(gy + i32(t / ${u}u), 0, H));
      let x = u32(clamp(gx + i32(t % ${u}u), 0, W));
      let idx = base + y * d.w + x;
      ta[t] = ${d(t,"a[idx]")}; tb[t] = ${d(r,"b[idx]")};
    }
    workgroupBarrier();
    let ly = i32(lid.y) + ${s}; let lx = i32(lid.x) + ${s};
    ${l}
    workgroupBarrier();
  }
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  if (ox >= d.w || oy >= d.h) { return; }
  let i = oy * d.w + ox; let inv = 1.0 / f32(d.c);
  ${g}
}`}var ri=(s="f32",e="f32",t="f32",r="f32")=>`${N(s==="f16"||e==="f16"||t==="f16"||r==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"wp")}
${h(2,"read",e,"wn")}
${h(3,"read",t,"fl")}
${h(4,"read_write",r,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.y * 65535u * 256u + g.x;
  if (i >= d.n) { return; }
  let n = d.n;
  let r0 = ${d(s,"wp[i]")}; let g0 = ${d(s,"wp[n + i]")}; let b0 = ${d(s,"wp[2u * n + i]")};
  let r1 = ${d(e,"wn[i]")}; let g1 = ${d(e,"wn[n + i]")}; let b1 = ${d(e,"wn[2u * n + i]")};
  ${y(r,"o[i]","r0 * 2.0 - 1.0")}
  ${y(r,"o[n + i]","g0 * 2.0 - 1.0")}
  ${y(r,"o[2u * n + i]","b0 * 2.0 - 1.0")}
  ${y(r,"o[3u * n + i]","r1 * 2.0 - 1.0")}
  ${y(r,"o[4u * n + i]","g1 * 2.0 - 1.0")}
  ${y(r,"o[5u * n + i]","b1 * 2.0 - 1.0")}
  ${y(r,"o[6u * n + i]","(abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0)")}
  ${y(r,"o[7u * n + i]",`${d(t,"fl[i]")} * 0.0625`)}
  ${y(r,"o[8u * n + i]",`${d(t,"fl[n + i]")} * 0.0625`)}
  ${y(r,"o[9u * n + i]",`${d(t,"fl[2u * n + i]")} * 0.0625`)}
  ${y(r,"o[10u * n + i]",`${d(t,"fl[3u * n + i]")} * 0.0625`)}
}`,si=(s="f32",e="f32",t="f32",r="f32")=>{let n=s==="f16"||e==="f16"||t==="f16"||r==="f16",o=u=>d(s,`im0[${u}]`),c=u=>d(e,`im1[${u}]`);return`${N(n)}
struct D { w2: u32, h2: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"im0")}
${h(2,"read",e,"im1")}
${h(3,"read",t,"fl")}
${h(4,"read_write",r,"o")}
fn sample0(c: u32, px: f32, py: f32, w: u32, h: u32, n: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * n;
  return mix(mix(${o("base + y0 * w + x0")}, ${o("base + y0 * w + x1")}, tx),
             mix(${o("base + y1 * w + x0")}, ${o("base + y1 * w + x1")}, tx), ty);
}
fn sample1(c: u32, px: f32, py: f32, w: u32, h: u32, n: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * n;
  return mix(mix(${c("base + y0 * w + x0")}, ${c("base + y0 * w + x1")}, tx),
             mix(${c("base + y1 * w + x0")}, ${c("base + y1 * w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w2 || g.y >= d.h2) { return; }
  let w = d.w2 * 2u; let h = d.h2 * 2u;
  let n = w * h; let n2 = d.w2 * d.h2;
  let oIdx = g.y * d.w2 + g.x;
  var f0: f32 = 0.0; var f1: f32 = 0.0; var f2: f32 = 0.0; var f3: f32 = 0.0;
  for (var dy: u32 = 0u; dy < 2u; dy++) {
    let y = g.y * 2u + dy; let fy = f32(y);
    for (var dx: u32 = 0u; dx < 2u; dx++) {
      let x = g.x * 2u + dx; let fx = f32(x);
      let i = y * w + x;
      let sub = dy * 2u + dx;
      let u0 = ${d(t,"fl[i]")}; let v0 = ${d(t,"fl[n + i]")}; let u1 = ${d(t,"fl[2u * n + i]")}; let v1 = ${d(t,"fl[3u * n + i]")};
      f0 += u0; f1 += v0; f2 += u1; f3 += v1;
      let p0x = fx + u0; let p0y = fy + v0;
      let p1x = fx + u1; let p1y = fy + v1;
      let r0 = sample0(0u, p0x, p0y, w, h, n);
      let g0 = sample0(1u, p0x, p0y, w, h, n);
      let b0 = sample0(2u, p0x, p0y, w, h, n);
      let r1 = sample1(0u, p1x, p1y, w, h, n);
      let g1 = sample1(1u, p1x, p1y, w, h, n);
      let b1 = sample1(2u, p1x, p1y, w, h, n);
      ${y(r,"o[(0u * 4u + sub) * n2 + oIdx]","r0 * 2.0 - 1.0")}
      ${y(r,"o[(1u * 4u + sub) * n2 + oIdx]","g0 * 2.0 - 1.0")}
      ${y(r,"o[(2u * 4u + sub) * n2 + oIdx]","b0 * 2.0 - 1.0")}
      ${y(r,"o[(3u * 4u + sub) * n2 + oIdx]","r1 * 2.0 - 1.0")}
      ${y(r,"o[(4u * 4u + sub) * n2 + oIdx]","g1 * 2.0 - 1.0")}
      ${y(r,"o[(5u * 4u + sub) * n2 + oIdx]","b1 * 2.0 - 1.0")}
      ${y(r,"o[(6u * 4u + sub) * n2 + oIdx]","(abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0)")}
    }
  }
  ${y(r,"o[28u * n2 + oIdx]","f0 * 0.015625")}
  ${y(r,"o[29u * n2 + oIdx]","f1 * 0.015625")}
  ${y(r,"o[30u * n2 + oIdx]","f2 * 0.015625")}
  ${y(r,"o[31u * n2 + oIdx]","f3 * 0.015625")}
}`},ni=(s,e="f32",t="f32",r="f32",n="f32")=>{let o=e==="f16"||t==="f16"||r==="f16"||n==="f16",c=i=>d(e,`im0[${i}]`),u=i=>d(t,`im1[${i}]`);return`${N(o)}
struct D { wr: u32, hr: u32, r: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",e,"im0")}
${h(2,"read",t,"im1")}
${h(3,"read",r,"fl")}
${h(4,"read_write",n,"o")}
fn sample0(c: u32, px: f32, py: f32, w: u32, h: u32, n: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * n;
  return mix(mix(${c("base + y0 * w + x0")}, ${c("base + y0 * w + x1")}, tx),
             mix(${c("base + y1 * w + x0")}, ${c("base + y1 * w + x1")}, tx), ty);
}
fn sample1(c: u32, px: f32, py: f32, w: u32, h: u32, n: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * n;
  return mix(mix(${u("base + y0 * w + x0")}, ${u("base + y0 * w + x1")}, tx),
             mix(${u("base + y1 * w + x0")}, ${u("base + y1 * w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.wr || g.y >= d.hr) { return; }
  let r = d.r; let rr = r * r;
  let w = d.wr * r; let h = d.hr * r;
  let n = w * h; let nr = d.wr * d.hr;
  let oIdx = g.y * d.wr + g.x;
  for (var dy: u32 = 0u; dy < r; dy++) {
    let y = g.y * r + dy; let fy = f32(y);
    for (var dx: u32 = 0u; dx < r; dx++) {
      let x = g.x * r + dx; let fx = f32(x);
      let i = y * w + x;
      let sub = dy * r + dx;
      let p0x = fx + ${d(r,"fl[i]")}; let p0y = fy + ${d(r,"fl[n + i]")};
      let p1x = fx + ${d(r,"fl[2u * n + i]")}; let p1y = fy + ${d(r,"fl[3u * n + i]")};
${s?`      let y0 = sample0(0u, p0x, p0y, w, h, n);
      let y1 = sample1(0u, p1x, p1y, w, h, n);
      ${y(n,"o[(0u * rr + sub) * nr + oIdx]","y0")}
      ${y(n,"o[(1u * rr + sub) * nr + oIdx]","y1")}
      ${y(n,"o[(2u * rr + sub) * nr + oIdx]","abs(y0 - y1)")}`:`      let r0 = sample0(0u, p0x, p0y, w, h, n);
      let g0 = sample0(1u, p0x, p0y, w, h, n);
      let b0 = sample0(2u, p0x, p0y, w, h, n);
      let r1 = sample1(0u, p1x, p1y, w, h, n);
      let g1 = sample1(1u, p1x, p1y, w, h, n);
      let b1 = sample1(2u, p1x, p1y, w, h, n);
      ${y(n,"o[(0u * rr + sub) * nr + oIdx]","r0 * 2.0 - 1.0")}
      ${y(n,"o[(1u * rr + sub) * nr + oIdx]","g0 * 2.0 - 1.0")}
      ${y(n,"o[(2u * rr + sub) * nr + oIdx]","b0 * 2.0 - 1.0")}
      ${y(n,"o[(3u * rr + sub) * nr + oIdx]","r1 * 2.0 - 1.0")}
      ${y(n,"o[(4u * rr + sub) * nr + oIdx]","g1 * 2.0 - 1.0")}
      ${y(n,"o[(5u * rr + sub) * nr + oIdx]","b1 * 2.0 - 1.0")}
      ${y(n,"o[(6u * rr + sub) * nr + oIdx]","(abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0)")}`}
    }
  }
}`};function oi(s,e,t,r="f32",n="f32",o="f32",c="f32",u="f32",i=!1,f=0){let a=r==="f16"||n==="f16"||!i&&o==="f16"||c==="f16"||u==="f16",l=P=>d(r,`im0[${P}]`),g=P=>d(n,`im1[${P}]`),_=t?3:7,w=t?50:114;return`${N(a)}
struct D { wr: u32, hr: u32, p0: u32, p1: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",r,"im0")}
${h(2,"read",n,"im1")}
${i?"":`${h(3,"read",o,"fl")}
`}${h(i?3:4,"read",c,"gf")}
@group(0) @binding(${i?4:5}) var<storage, read> wt: array<f32>;
${h(i?5:6,"read_write",u,"o")}
var<workgroup> ps: array<f32, ${s*64}>;
fn bil(img: u32, c: u32, px: f32, py: f32, w: u32, h: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let b = c * w * h;
  if (img == 0u) {
    return mix(mix(${l("b + y0 * w + x0")}, ${l("b + y0 * w + x1")}, tx), mix(${l("b + y1 * w + x0")}, ${l("b + y1 * w + x1")}, tx), ty);
  }
  return mix(mix(${g("b + y0 * w + x0")}, ${g("b + y0 * w + x1")}, tx), mix(${g("b + y1 * w + x0")}, ${g("b + y1 * w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32, @builtin(workgroup_id) wg: vec3u) {
  let w = d.wr * 4u; let h = d.hr * 4u; let n = w * h; let nr = d.wr * d.hr;
  let x = g.x; let y = g.y;
  let inb = x < w && y < h;
  var v: array<f32, ${_}>;
  if (inb) {
    let i = y * w + x; let fx = f32(x); let fy = f32(y);
${i?`    let gsX = max((fx + 0.5) * 0.25 - 0.5, 0.0); let gsY = max((fy + 0.5) * 0.25 - 0.5, 0.0);
    let gx0 = u32(floor(gsX)); let gy0 = u32(floor(gsY));
    let gx1 = min(gx0 + 1u, d.wr - 1u); let gy1 = min(gy0 + 1u, d.hr - 1u);
    let gtx = gsX - f32(gx0); let gty = gsY - f32(gy0);
    let gx = mix(mix(${d(c,"gf[gy0 * d.wr + gx0]")}, ${d(c,"gf[gy0 * d.wr + gx1]")}, gtx),
                 mix(${d(c,"gf[gy1 * d.wr + gx0]")}, ${d(c,"gf[gy1 * d.wr + gx1]")}, gtx), gty) * d.mul;
    let gy = mix(mix(${d(c,"gf[nr + gy0 * d.wr + gx0]")}, ${d(c,"gf[nr + gy0 * d.wr + gx1]")}, gtx),
                 mix(${d(c,"gf[nr + gy1 * d.wr + gx0]")}, ${d(c,"gf[nr + gy1 * d.wr + gx1]")}, gtx), gty) * d.mul;
    let p0x = fx - gx; let p0y = fy - gy; let p1x = fx + gx; let p1y = fy + gy;`:`    let p0x = fx + ${d(o,"fl[i]")}; let p0y = fy + ${d(o,"fl[n + i]")};
    let p1x = fx + ${d(o,"fl[2u * n + i]")}; let p1y = fy + ${d(o,"fl[3u * n + i]")};`}
${t?`    let y0 = bil(0u, 0u, p0x, p0y, w, h); let y1 = bil(1u, 0u, p1x, p1y, w, h);
    v = array<f32, 3>(y0, y1, abs(y0 - y1));`:`    let r0 = bil(0u, 0u, p0x, p0y, w, h); let g0 = bil(0u, 1u, p0x, p0y, w, h); let b0 = bil(0u, 2u, p0x, p0y, w, h);
    let r1 = bil(1u, 0u, p1x, p1y, w, h); let g1 = bil(1u, 1u, p1x, p1y, w, h); let b1 = bil(1u, 2u, p1x, p1y, w, h);
    v = array<f32, 7>(r0 * 2.0 - 1.0, g0 * 2.0 - 1.0, b0 * 2.0 - 1.0, r1 * 2.0 - 1.0, g1 * 2.0 - 1.0, b1 * 2.0 - 1.0,
                      (abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0));`}
  }
  let sub = (y & 3u) * 4u + (x & 3u);
  for (var k: u32 = 0u; k < ${s}u; k++) {
    var a = 0.0;
    if (inb) { for (var c: u32 = 0u; c < ${_}u; c++) { a += wt[k * ${w}u + c * 16u + sub] * v[c]; } }
    ps[k * 64u + li] = a;
  }
  workgroupBarrier();
${u==="i8"?`  let cout4 = ${s>>2}u;
  for (var t: u32 = li; t < ${s}u; t += 64u) {
    let cell = t / cout4; let g = t % cout4;
    let cx = wg.x * 2u + (cell & 1u); let cy = wg.y * 2u + (cell >> 1u);
    if (cx >= d.wr || cy >= d.hr) { continue; }
    let ci = cy * d.wr + cx;
    let gf0 = ${d(c,"gf[ci]")}; let gf1 = ${d(c,"gf[nr + ci]")};
    let cBase = (cell >> 1u) * 32u + (cell & 1u) * 4u;
    var rv = vec4f(0.0);
    for (var lane: u32 = 0u; lane < 4u; lane++) {
      let k = g * 4u + lane;
      var s = wt[${s*w}u + k] + wt[k * ${w}u + ${w-2}u] * gf0 + wt[k * ${w}u + ${w-1}u] * gf1;
      for (var j: u32 = 0u; j < 16u; j++) {
        s += ps[k * 64u + cBase + (j >> 2u) * 8u + (j & 3u)];
      }
      rv[lane] = max(s, s * ${e.toFixed(6)});
    }
    o[g * nr + ci] = pack4x8snorm(rv * ${(1/(f*127)).toExponential(8)});
  }`:`  for (var t: u32 = li; t < ${s*4}u; t += 64u) {
    let cell = t / ${s}u; let k = t % ${s}u;
    let cx = wg.x * 2u + (cell & 1u); let cy = wg.y * 2u + (cell >> 1u);
    if (cx >= d.wr || cy >= d.hr) { continue; }
    var s = wt[${s*w}u + k];
    for (var j: u32 = 0u; j < 16u; j++) {
      s += ps[k * 64u + ((cell >> 1u) * 4u + (j >> 2u)) * 8u + (cell & 1u) * 4u + (j & 3u)];
    }
    let ci = cy * d.wr + cx;
    s += wt[k * ${w}u + ${w-2}u] * ${d(c,"gf[ci]")} + wt[k * ${w}u + ${w-1}u] * ${d(c,"gf[nr + ci]")};
    ${y(u,"o[k * nr + ci]",`max(s, s * ${e.toFixed(6)})`)}
  }`}
}`}var ai=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32, v: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.y * 65535u * 256u + g.x;
  if (i >= d.n) { return; }
  ${y(e,"o[i]",`clamp(${d(s,"a[i]")} + d.v, 0.0, 1.0)`)}
}`,ui=(s="f32",e="f32",t="f32")=>`${N(s==="f16"||e==="f16"||t==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"base")}
${h(3,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w || g.y >= d.h) { return; }
  let w2 = d.w >> 1u; let n1 = d.w * d.h; let n2 = w2 * (d.h >> 1u);
  let i1 = g.y * d.w + g.x;
  let i2 = (g.y >> 1u) * w2 + (g.x >> 1u);
  let sub = (g.y & 1u) * 2u + (g.x & 1u);
  for (var c: u32 = 0u; c < 4u; c++) {
    ${y(t,"o[c * n1 + i1]",`${d(e,"base[c * n1 + i1]")} + ${d(s,"a[(c * 4u + sub) * n2 + i2]")}`)}
  }
}`;function fi(s,e="f32",t="f32",r="f32",n=!1){return`${N(e==="f16"||!s&&t==="f16"||r==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32, v: f32, q0: u32, q1: u32, q2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",e,"a")}
${s?"":h(2,"read",t,"base")}
${h(s?2:3,"read_write",r,"o")}
fn ps(c: u32, x: u32, y: u32) -> f32 {
  let w4 = d.w >> 2u; let n4 = w4 * (d.h >> 2u);
  return ${d(e,"a[(c * 4u + (y & 1u) * 2u + (x & 1u)) * n4 + (y >> 1u) * w4 + (x >> 1u)]")};
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w || g.y >= d.h) { return; }
  let w2 = d.w >> 1u; let h2 = d.h >> 1u;
  let sx = max((f32(g.x) + 0.5) * 0.5 - 0.5, 0.0);
  let sy = max((f32(g.y) + 0.5) * 0.5 - 0.5, 0.0);
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w2 - 1u); let y1 = min(y0 + 1u, h2 - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let n1 = d.w * d.h; let i1 = g.y * d.w + g.x;
${s?`  let m = mix(mix(ps(4u, x0, y0), ps(4u, x1, y0), tx), mix(ps(4u, x0, y1), ps(4u, x1, y1), tx), ty);
  ${y(r,"o[i1]","clamp(m + d.v, 0.0, 1.0)")}`:`${n?`  let w4 = d.w >> 2u; let h4 = d.h >> 2u; let n4 = w4 * h4;
  let gsX = max((f32(g.x) + 0.5) * 0.25 - 0.5, 0.0);
  let gsY = max((f32(g.y) + 0.5) * 0.25 - 0.5, 0.0);
  let gx0 = u32(floor(gsX)); let gy0 = u32(floor(gsY));
  let gx1 = min(gx0 + 1u, w4 - 1u); let gy1 = min(gy0 + 1u, h4 - 1u);
  let gtx = gsX - f32(gx0); let gty = gsY - f32(gy0);
  let gx = mix(mix(${d(t,"base[gy0 * w4 + gx0]")}, ${d(t,"base[gy0 * w4 + gx1]")}, gtx),
               mix(${d(t,"base[gy1 * w4 + gx0]")}, ${d(t,"base[gy1 * w4 + gx1]")}, gtx), gty) * d.v;
  let gy = mix(mix(${d(t,"base[n4 + gy0 * w4 + gx0]")}, ${d(t,"base[n4 + gy0 * w4 + gx1]")}, gtx),
               mix(${d(t,"base[n4 + gy1 * w4 + gx0]")}, ${d(t,"base[n4 + gy1 * w4 + gx1]")}, gtx), gty) * d.v;
  let bf = vec4f(-gx, -gy, gx, gy);
`:""}  for (var c: u32 = 0u; c < 4u; c++) {
    let v = mix(mix(ps(c, x0, y0), ps(c, x1, y0), tx), mix(ps(c, x0, y1), ps(c, x1, y1), tx), ty);
    ${y(r,"o[c * n1 + i1]",`${n?"bf[c]":d(t,"base[c * n1 + i1]")} + v`)}
  }`}
}`}var li=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read_write",e,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w || g.y >= d.h) { return; }
  let w2 = d.w >> 1u; let n2 = w2 * (d.h >> 1u);
  let i1 = g.y * d.w + g.x;
  let i2 = (g.y >> 1u) * w2 + (g.x >> 1u);
  let sub = (g.y & 1u) * 2u + (g.x & 1u);
  let v = ${d(s,"a[(16u + sub) * n2 + i2]")};
  ${y(e,"o[i1]","1.0 / (1.0 + exp(-v))")}
}`,ci=(s="f32",e="f32",t="f32",r="f32")=>{let n=s==="f16"||e==="f16"||t==="f16"||r==="f16",o=w=>d(s,`prev[${w}]`),c=w=>d(e,`fa[${w}]`),u=w=>d(t,`fb[${w}]`),i=e==="snorm8"?"c":"base",f=t==="snorm8"?"c":"base",a=e==="snorm8"?"unpack4x8snorm(fa[((c >> 2u) * gn) + gi])[c & 3u]":d(e,"fa[base + gi]"),l=t==="snorm8"?"unpack4x8snorm(fb[((c >> 2u) * gn) + gi])[c & 3u]":d(t,"fb[base + gi]"),g=e==="snorm8"?`
fn sampleFa(c: u32, px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.gw - 1u)); let sy = clamp(py, 0.0, f32(d.gh - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.gw - 1u); let y1 = min(y0 + 1u, d.gh - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(unpack4x8snorm(fa[((c >> 2u) * (d.gw * d.gh)) + y0 * d.gw + x0])[c & 3u], unpack4x8snorm(fa[((c >> 2u) * (d.gw * d.gh)) + y0 * d.gw + x1])[c & 3u], tx),
             mix(unpack4x8snorm(fa[((c >> 2u) * (d.gw * d.gh)) + y1 * d.gw + x0])[c & 3u], unpack4x8snorm(fa[((c >> 2u) * (d.gw * d.gh)) + y1 * d.gw + x1])[c & 3u], tx), ty);
}`:`
fn sampleFa(chBase: u32, px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.gw - 1u)); let sy = clamp(py, 0.0, f32(d.gh - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.gw - 1u); let y1 = min(y0 + 1u, d.gh - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${c("chBase + y0 * d.gw + x0")}, ${c("chBase + y0 * d.gw + x1")}, tx),
             mix(${c("chBase + y1 * d.gw + x0")}, ${c("chBase + y1 * d.gw + x1")}, tx), ty);
}`,_=t==="snorm8"?`
fn sampleFb(c: u32, px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.gw - 1u)); let sy = clamp(py, 0.0, f32(d.gh - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.gw - 1u); let y1 = min(y0 + 1u, d.gh - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(unpack4x8snorm(fb[((c >> 2u) * (d.gw * d.gh)) + y0 * d.gw + x0])[c & 3u], unpack4x8snorm(fb[((c >> 2u) * (d.gw * d.gh)) + y0 * d.gw + x1])[c & 3u], tx),
             mix(unpack4x8snorm(fb[((c >> 2u) * (d.gw * d.gh)) + y1 * d.gw + x0])[c & 3u], unpack4x8snorm(fb[((c >> 2u) * (d.gw * d.gh)) + y1 * d.gw + x1])[c & 3u], tx), ty);
}`:`
fn sampleFb(chBase: u32, px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.gw - 1u)); let sy = clamp(py, 0.0, f32(d.gh - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.gw - 1u); let y1 = min(y0 + 1u, d.gh - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${u("chBase + y0 * d.gw + x0")}, ${u("chBase + y0 * d.gw + x1")}, tx),
             mix(${u("chBase + y1 * d.gw + x0")}, ${u("chBase + y1 * d.gw + x1")}, tx), ty);
}`;return`${N(n)}
struct D { pw: u32, ph: u32, gw: u32, gh: u32, k: u32, fc: u32, gate: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"prev")}
${h(2,"read",e,"fa")}
${h(3,"read",t,"fb")}
${h(4,"read_write",r,"o")}
fn samplePrev(chBase: u32, px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.pw - 1u)); let sy = clamp(py, 0.0, f32(d.ph - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.pw - 1u); let y1 = min(y0 + 1u, d.ph - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${o("chBase + y0 * d.pw + x0")}, ${o("chBase + y0 * d.pw + x1")}, tx),
             mix(${o("chBase + y1 * d.pw + x0")}, ${o("chBase + y1 * d.pw + x1")}, tx), ty);
}${g}${_}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.gw || gid.y >= d.gh) { return; }
  let pn = d.pw * d.ph;
  var s = vec2f(0.0);
  for (var jy = 0u; jy < d.k; jy++) {
    let fy = gid.y * d.k + jy;
    for (var jx = 0u; jx < d.k; jx++) {
      let fx = gid.x * d.k + jx;
      let pi = fy * d.pw + fx;
      let sx = f32(fx) - 2.0 * ${d(s,"prev[pi]")};
      let sy = f32(fy) - 2.0 * ${d(s,"prev[pn + pi]")};
      s.x += samplePrev(0u, sx, sy);
      s.y += samplePrev(pn, sx, sy);
    }
  }
  var d0 = s / f32(d.k * d.k * d.k);
  let gn = d.gw * d.gh; let gi = gid.y * d.gw + gid.x;
  if (d.gate != 0u) {
    let fx = f32(gid.x); let fy = f32(gid.y);
    var dot1 = 0.0; var na1 = 0.0; var nb1 = 0.0;
    var dot0 = 0.0; var na0 = 0.0; var nb0 = 0.0;
    for (var c = 0u; c < d.fc; c++) {
      let base = c * gn;
      let wp = sampleFa(${i}, fx - d0.x, fy - d0.y);
      let wn = sampleFb(${f}, fx + d0.x, fy + d0.y);
      dot1 += wp * wn; na1 += wp * wp; nb1 += wn * wn;
      let a0 = ${a}; let b0 = ${l};
      dot0 += a0 * b0; na0 += a0 * a0; nb0 += b0 * b0;
    }
    let c1 = dot1 / max(sqrt(na1) * sqrt(nb1), 1e-6);
    let c0 = dot0 / max(sqrt(na0) * sqrt(nb0), 1e-6);
    if (!(c1 > c0)) { d0 = vec2f(0.0); }
  }
  ${y(r,"o[gi]","d0.x")} ${y(r,"o[gn + gi]","d0.y")}
}`},di=(s="f32",e="f32",t="f32",r="f32")=>`${N(s==="f16"||e==="f16"||t==="f16"||r==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"b")}
${h(3,"read_write",t,"sa")}
${h(4,"read_write",r,"sb")}
fn A(x: i32, y: i32) -> f32 { return ${d(s,"a[u32(clamp(y, 0, i32(d.h) - 1)) * d.w + u32(clamp(x, 0, i32(d.w) - 1))]")}; }
fn B(x: i32, y: i32) -> f32 { return ${d(e,"b[u32(clamp(y, 0, i32(d.h) - 1)) * d.w + u32(clamp(x, 0, i32(d.w) - 1))]")}; }
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let x = i32(gid.x); let y = i32(gid.y);
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  ${y(t,"sa[i]",d(s,"a[i]"))}
  ${y(t,"sa[n + i]","(A(x + 1, y - 1) + 2.0 * A(x + 1, y) + A(x + 1, y + 1) - A(x - 1, y - 1) - 2.0 * A(x - 1, y) - A(x - 1, y + 1)) / 8.0")}
  ${y(t,"sa[2u * n + i]","(A(x - 1, y + 1) + 2.0 * A(x, y + 1) + A(x + 1, y + 1) - A(x - 1, y - 1) - 2.0 * A(x, y - 1) - A(x + 1, y - 1)) / 8.0")}
  ${y(r,"sb[i]",d(e,"b[i]"))}
  ${y(r,"sb[n + i]","(B(x + 1, y - 1) + 2.0 * B(x + 1, y) + B(x + 1, y + 1) - B(x - 1, y - 1) - 2.0 * B(x - 1, y) - B(x - 1, y + 1)) / 8.0")}
  ${y(r,"sb[2u * n + i]","(B(x - 1, y + 1) + 2.0 * B(x, y + 1) + B(x + 1, y + 1) - B(x - 1, y - 1) - 2.0 * B(x, y - 1) - B(x + 1, y - 1)) / 8.0")}
}`,pi=(s="f32",e="f32",t="f32",r="f32")=>{let n=s==="f16"||e==="f16"||t==="f16"||r==="f16",o=u=>d(s,`sa[${u}]`),c=u=>d(e,`sb[${u}]`);return`${N(n)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"sa")}
${h(2,"read",e,"sb")}
${h(3,"read",t,"fl")}
${h(4,"read_write",r,"rg")}
fn sample3A(px: f32, py: f32) -> vec3f {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let n = d.w * d.h;
  let i00 = y0 * d.w + x0; let i01 = y0 * d.w + x1; let i10 = y1 * d.w + x0; let i11 = y1 * d.w + x1;
  var r: vec3f;
  for (var c = 0u; c < 3u; c++) {
    let base = c * n;
    r[c] = mix(mix(${o("base + i00")}, ${o("base + i01")}, tx), mix(${o("base + i10")}, ${o("base + i11")}, tx), ty);
  }
  return r;
}
fn sample3B(px: f32, py: f32) -> vec3f {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let n = d.w * d.h;
  let i00 = y0 * d.w + x0; let i01 = y0 * d.w + x1; let i10 = y1 * d.w + x0; let i11 = y1 * d.w + x1;
  var r: vec3f;
  for (var c = 0u; c < 3u; c++) {
    let base = c * n;
    r[c] = mix(mix(${c("base + i00")}, ${c("base + i01")}, tx), mix(${c("base + i10")}, ${c("base + i11")}, tx), ty);
  }
  return r;
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let dx = ${d(t,"fl[i]")}; let dy = ${d(t,"fl[n + i]")};
  let va = sample3A(f32(gid.x) - dx, f32(gid.y) - dy);
  let vb = sample3B(f32(gid.x) + dx, f32(gid.y) + dy);
  ${y(r,"rg[i]","vb.x - va.x")}
  ${y(r,"rg[n + i]","vb.y + va.y")}
  ${y(r,"rg[2u * n + i]","vb.z + va.z")}
}`};function hi(s,e="f32",t="f32",r="f32",n="f32"){let o=8+2*s,c=2*s+1;return`${N(e==="f16"||t==="f16"||r==="f16"||n==="f16")}
struct D { w: u32, h: u32, hw: u32, first: u32, robust: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",e,"rg")}
${h(2,"read",t,"fl")}
${h(3,"read_write",r,"best")}
${h(4,"read_write",n,"wr")}
var<workgroup> shR: array<f32, ${o*o}>;
var<workgroup> shH: array<vec2f, ${o*8}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let n = d.w * d.h;
  let bx = i32(wid.x * 8u) - ${s}; let by = i32(wid.y * 8u) - ${s};
  for (var t = li; t < ${o*o}u; t += 64u) {
    let gx = bx + i32(t % ${o}u); let gy = by + i32(t / ${o}u);
    var v = 0.0;
    if (gx >= 0 && gx < i32(d.w) && gy >= 0 && gy < i32(d.h)) { v = ${d(e,"rg[u32(gy) * d.w + u32(gx)]")}; }
    shR[t] = v;
  }
  workgroupBarrier();
  for (var t = li; t < ${o*8}u; t += 64u) {
    let lx = t % 8u; let sy = t / 8u;
    let row = sy * ${o}u + lx;
    var acc = vec2f(0.0);
    for (var kx = 0u; kx < ${c}u; kx++) {
      let r = shR[row + kx];
      acc += vec2f(r, r * r);
    }
    shH[t] = acc;
  }
  workgroupBarrier();
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  if (ox >= d.w || oy >= d.h) { return; }
  let x0 = max(0, i32(ox) - ${s}); let x1 = min(i32(d.w) - 1, i32(ox) + ${s});
  let y0 = max(0, i32(oy) - ${s}); let y1 = min(i32(d.h) - 1, i32(oy) + ${s});
  let cnt = f32((x1 - x0 + 1) * (y1 - y0 + 1));
  var acc = vec2f(0.0);
  for (var ky = 0u; ky < ${c}u; ky++) { acc += shH[(lid.y + ky) * 8u + lid.x]; }
  let mr = acc.x / cnt;
  let e = acc.y / cnt - mr * mr;
  let i = oy * d.w + ox;
  if (d.first != 0u || e < ${d(r,"best[2u * n + i]")}) {
    ${y(r,"best[i]",d(t,"fl[i]"))}
    ${y(r,"best[n + i]",d(t,"fl[n + i]"))}
    ${y(r,"best[2u * n + i]","e")}
  }
  ${y(n,"wr[i]",`select(1.0, 1.0 / max(1.0, abs(${d(e,"rg[i]")} - mr)), d.robust != 0u)`)}
}`}function gi(s,e="f32",t="f32",r="f32",n="f32"){let o=8+2*s,c=2*s+1;return`${N(e==="f16"||t==="f16"||r==="f16"||n==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",e,"rg")}
${h(2,"read",t,"wr")}
${h(3,"read",r,"flIn")}
${h(4,"read_write",n,"flOut")}
var<workgroup> shV: array<vec4f, ${o*o}>;
var<workgroup> shH0: array<vec4f, ${o*8}>;
var<workgroup> shH1: array<vec4f, ${o*8}>;
var<workgroup> shH2: array<f32, ${o*8}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let n = d.w * d.h;
  let bx = i32(wid.x * 8u) - ${s}; let by = i32(wid.y * 8u) - ${s};
  for (var t = li; t < ${o*o}u; t += 64u) {
    let gx = bx + i32(t % ${o}u); let gy = by + i32(t / ${o}u);
    var v = vec4f(0.0);
    if (gx >= 0 && gx < i32(d.w) && gy >= 0 && gy < i32(d.h)) {
      let j = u32(gy) * d.w + u32(gx);
      v = vec4f(${d(t,"wr[j]")}, ${d(e,"rg[j]")}, ${d(e,"rg[n + j]")}, ${d(e,"rg[2u * n + j]")});
    }
    shV[t] = v;
  }
  workgroupBarrier();
  for (var t = li; t < ${o*8}u; t += 64u) {
    let lx = t % 8u; let sy = t / 8u;
    let row = sy * ${o}u + lx;
    var a0 = vec4f(0.0); var a1 = vec4f(0.0); var a2 = 0.0;
    for (var kx = 0u; kx < ${c}u; kx++) {
      let v = shV[row + kx]; // [w, r, gx, gy]
      let w = v.x; let r = v.y; let gx = v.z; let gy = v.w;
      let wgx = w * gx; let wgy = w * gy;
      a0 += vec4f(w, wgx, wgy, w * r);
      a1 += vec4f(wgx * gx, wgx * gy, wgy * gy, wgx * r);
      a2 += wgy * r;
    }
    shH0[t] = a0; shH1[t] = a1; shH2[t] = a2;
  }
  workgroupBarrier();
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  if (ox >= d.w || oy >= d.h) { return; }
  let x0 = max(0, i32(ox) - ${s}); let x1 = min(i32(d.w) - 1, i32(ox) + ${s});
  let y0 = max(0, i32(oy) - ${s}); let y1 = min(i32(d.h) - 1, i32(oy) + ${s});
  let cnt = f32((x1 - x0 + 1) * (y1 - y0 + 1));
  var a0 = vec4f(0.0); var a1 = vec4f(0.0); var a2 = 0.0;
  for (var ky = 0u; ky < ${c}u; ky++) {
    let idx = (lid.y + ky) * 8u + lid.x;
    a0 += shH0[idx]; a1 += shH1[idx]; a2 += shH2[idx];
  }
  let den = max(a0.x / cnt, 1e-6);
  let inv = 1.0 / (cnt * den);
  let mx = a0.y * inv; let my = a0.z * inv; let mr2 = a0.w * inv;
  let hxx = a1.x * inv - mx * mx;
  let hxy = a1.y * inv - mx * my;
  let hyy = a1.z * inv - my * my;
  let bxx = a1.w * inv - mx * mr2;
  let byy = a2 * inv - my * mr2;
  let det = hxx * hyy - hxy * hxy;
  let tr = hxx + hyy;
  var st = vec2f(0.0);
  if (det > 1e-3 * tr * tr && tr > 1e-2) {
    st = vec2f(-(hyy * bxx - hxy * byy) / det, -(hxx * byy - hxy * bxx) / det);
    st *= 1.0 / max(length(st), 1.0);
  }
  let i = oy * d.w + ox;
  ${y(n,"flOut[i]",`${d(r,"flIn[i]")} + st.x`)}
  ${y(n,"flOut[n + i]",`${d(r,"flIn[n + i]")} + st.y`)}
}`}var mi=(s="f32",e="f32")=>`${N(s==="f16"||e==="f16")}
struct D { w: u32, h: u32, hw: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"rg")}
${h(2,"read_write",e,"eh")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let row = gid.y * d.w;
  let hw = i32(d.hw); let x0 = max(0, i32(gid.x) - hw); let x1 = min(i32(d.w) - 1, i32(gid.x) + hw);
  var sr = 0.0; var srr = 0.0;
  for (var x = x0; x <= x1; x++) {
    let r = ${d(s,"rg[row + u32(x)]")};
    sr += r; srr += r * r;
  }
  let i = row + gid.x;
  ${y(e,"eh[i]","sr")} ${y(e,"eh[n + i]","srr")}
}`,xi=(s="f32",e="f32",t="f32",r="f32",n="f32")=>`${N(s==="f16"||e==="f16"||t==="f16"||r==="f16"||n==="f16")}
struct D { w: u32, h: u32, hw: u32, first: u32, robust: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"eh")}
${h(2,"read",e,"rg")}
${h(3,"read",t,"fl")}
${h(4,"read_write",r,"best")}
${h(5,"read_write",n,"wr")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let hw = i32(d.hw);
  let x0 = max(0, i32(gid.x) - hw); let x1 = min(i32(d.w) - 1, i32(gid.x) + hw);
  let y0 = max(0, i32(gid.y) - hw); let y1 = min(i32(d.h) - 1, i32(gid.y) + hw);
  let cnt = f32((x1 - x0 + 1) * (y1 - y0 + 1));
  var sr = 0.0; var srr = 0.0;
  for (var y = y0; y <= y1; y++) {
    let j = u32(y) * d.w + gid.x;
    sr += ${d(s,"eh[j]")}; srr += ${d(s,"eh[n + j]")};
  }
  let mr = sr / cnt;
  let e = srr / cnt - mr * mr;
  if (d.first != 0u || e < ${d(r,"best[2u * n + i]")}) {
    ${y(r,"best[i]",d(t,"fl[i]"))}
    ${y(r,"best[n + i]",d(t,"fl[n + i]"))}
    ${y(r,"best[2u * n + i]","e")}
  }
  ${y(n,"wr[i]",`select(1.0, 1.0 / max(1.0, abs(${d(e,"rg[i]")} - mr)), d.robust != 0u)`)}
}`,wi=(s="f32",e="f32",t="f32")=>`${N(s==="f16"||e==="f16"||t==="f16")}
struct D { w: u32, h: u32, hw: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"rg")}
${h(2,"read",e,"wr")}
${h(3,"read_write",t,"bh")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let row = gid.y * d.w;
  let hw = i32(d.hw); let x0 = max(0, i32(gid.x) - hw); let x1 = min(i32(d.w) - 1, i32(gid.x) + hw);
  var s0 = 0.0; var s1 = 0.0; var s2 = 0.0; var s3 = 0.0;
  var s4 = 0.0; var s5 = 0.0; var s6 = 0.0; var s7 = 0.0; var s8 = 0.0;
  for (var x = x0; x <= x1; x++) {
    let j = row + u32(x);
    let w = ${d(e,"wr[j]")};
    let r = ${d(s,"rg[j]")}; let gx = ${d(s,"rg[n + j]")}; let gy = ${d(s,"rg[2u * n + j]")};
    let wgx = w * gx; let wgy = w * gy;
    s0 += w; s1 += wgx; s2 += wgy; s3 += w * r;
    s4 += wgx * gx; s5 += wgx * gy; s6 += wgy * gy; s7 += wgx * r; s8 += wgy * r;
  }
  let i = row + gid.x;
  ${y(t,"bh[i]","s0")} ${y(t,"bh[n + i]","s1")} ${y(t,"bh[2u * n + i]","s2")} ${y(t,"bh[3u * n + i]","s3")}
  ${y(t,"bh[4u * n + i]","s4")} ${y(t,"bh[5u * n + i]","s5")} ${y(t,"bh[6u * n + i]","s6")} ${y(t,"bh[7u * n + i]","s7")} ${y(t,"bh[8u * n + i]","s8")}
}`,yi=(s="f32",e="f32",t="f32")=>`${N(s==="f16"||e==="f16"||t==="f16")}
struct D { w: u32, h: u32, hw: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"bh")}
${h(2,"read",e,"flIn")}
${h(3,"read_write",t,"flOut")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let hw = i32(d.hw);
  let x0 = max(0, i32(gid.x) - hw); let x1 = min(i32(d.w) - 1, i32(gid.x) + hw);
  let y0 = max(0, i32(gid.y) - hw); let y1 = min(i32(d.h) - 1, i32(gid.y) + hw);
  let cnt = f32((x1 - x0 + 1) * (y1 - y0 + 1));
  var s0 = 0.0; var s1 = 0.0; var s2 = 0.0; var s3 = 0.0;
  var s4 = 0.0; var s5 = 0.0; var s6 = 0.0; var s7 = 0.0; var s8 = 0.0;
  for (var y = y0; y <= y1; y++) {
    let j = u32(y) * d.w + gid.x;
    s0 += ${d(s,"bh[j]")}; s1 += ${d(s,"bh[n + j]")}; s2 += ${d(s,"bh[2u * n + j]")}; s3 += ${d(s,"bh[3u * n + j]")};
    s4 += ${d(s,"bh[4u * n + j]")}; s5 += ${d(s,"bh[5u * n + j]")}; s6 += ${d(s,"bh[6u * n + j]")}; s7 += ${d(s,"bh[7u * n + j]")}; s8 += ${d(s,"bh[8u * n + j]")};
  }
  let den = max(s0 / cnt, 1e-6);
  let inv = 1.0 / (cnt * den);
  let mx = s1 * inv; let my = s2 * inv; let mr2 = s3 * inv;
  let hxx = s4 * inv - mx * mx;
  let hxy = s5 * inv - mx * my;
  let hyy = s6 * inv - my * my;
  let bx = s7 * inv - mx * mr2;
  let by = s8 * inv - my * mr2;
  let det = hxx * hyy - hxy * hxy;
  let tr = hxx + hyy;
  var st = vec2f(0.0);
  if (det > 1e-3 * tr * tr && tr > 1e-2) {
    st = vec2f(-(hyy * bx - hxy * by) / det, -(hxx * by - hxy * bx) / det);
    let nrm = length(st);
    st *= 1.0 / max(nrm, 1.0);
  }
  ${y(t,"flOut[i]",`${d(e,"flIn[i]")} + st.x`)}
  ${y(t,"flOut[n + i]",`${d(e,"flIn[n + i]")} + st.y`)}
}`,bi=(s="f32",e="f32",t="f32",r="f32")=>{let n=s==="f16"||e==="f16"||t==="f16"||r==="f16",o=u=>d(s,`a[${u}]`),c=u=>d(e,`b[${u}]`);return`${N(n)}
struct D { w: u32, h: u32, s: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${h(1,"read",s,"a")}
${h(2,"read",e,"b")}
${h(3,"read",t,"best")}
${h(4,"read_write",r,"o")}
fn sampleA(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${o("y0 * d.w + x0")}, ${o("y0 * d.w + x1")}, tx), mix(${o("y1 * d.w + x0")}, ${o("y1 * d.w + x1")}, tx), ty);
}
fn sampleB(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${c("y0 * d.w + x0")}, ${c("y0 * d.w + x1")}, tx), mix(${c("y1 * d.w + x0")}, ${c("y1 * d.w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let x = i32(gid.x); let y = i32(gid.y);
  let W = i32(d.w) - 1; let H = i32(d.h) - 1;
  let s = i32(d.s);
  var num = vec2f(0.0); var den = 0.0;
  for (var ky = -1; ky <= 1; ky++) {
    let qy = u32(clamp(y + ky * s, 0, H)) * d.w;
    for (var kx = -1; kx <= 1; kx++) {
      let qi = qy + u32(clamp(x + kx * s, 0, W));
      let c = vec2f(${d(t,"best[qi]")}, ${d(t,"best[n + qi]")});
      let wgt = 1.0 / max(1.0, abs(sampleB(f32(x) + c.x, f32(y) + c.y) - sampleA(f32(x) - c.x, f32(y) - c.y)));
      num += wgt * c; den += wgt;
    }
  }
  ${y(r,"o[i]","num.x / den")} ${y(r,"o[n + i]","num.y / den")}
}`},Fe=class s{constructor(e,t,r,n,o,c,u={}){this.device=e;this.ir=t;this.weights=r;this.w=n;this.h=o;this.cfg=c;this.opts=u;this.f16=u.f16??e.features.has("shader-f16");let i=typeof navigator<"u"&&navigator.gpu?.wgslLanguageFeatures?.has("packed_4x8_integer_dot_product")===!0;this.hasDot4=(u.dot4??i)&&i,this.hasDot4&&(u.fuse??!0)&&this.initI8Scales()}device;ir;weights;w;h;cfg;opts;kind="wgsl";bufs=new Map;steps=[];stepsCached=[];cachePairs=[];owned=[];pipeCache=new Map;get hasFrameCache(){return this.cachePairs.length>0}convCfgs={};f16;hasDot4;i8Scale=new Map;initI8Scales(){let e=this.ir,t=new Set(["img0","img1","prev_flow","flow_grid","flow","mask"]),r=st(e,this.weights,this.w,this.h,()=>"f16"),n=new Set(r.flatMap(u=>u.ops)),o=new Map,c=new Map;e.ops.forEach((u,i)=>{for(let f of Pe(u)){let a=o.get(f);a||o.set(f,a=[]),a.push(i)}if(u.op==="conv"&&Array.isArray(u.in)){if(u.in.forEach((f,a)=>{let l=c.get(f);l||c.set(f,l=[]),l.push({oi:i,inIdx:a})}),u.res){let f=c.get(u.res);f||c.set(u.res,f=[]),f.push({oi:i,inIdx:-1})}}else for(let f of ke(u)){let a=c.get(f);a||c.set(f,a=[]),a.push({oi:i,inIdx:-1})}});for(let[u,i]of Object.entries(e.tensors)){if((i.st??"f16")!=="f16"||i.c%4!==0||t.has(u))continue;let f=o.get(u),a=c.get(u);if(!f?.length||!a?.length||!f.every(w=>!n.has(w)&&e.ops[w].op==="conv"&&e.ops[w].act!=="tanh_snorm8"))continue;let g;a.every(({oi:w,inIdx:P})=>{if(n.has(w)||P<0)return!1;let M=e.ops[w];return M.op!=="conv"||M.qin==null||M.ws==null||(M.cin??0)<4||(M.in_scale?.[P]??1)!==1?!1:(g===void 0&&(g=M.qin),Math.abs(M.qin-g)<=1e-12)})&&g!==void 0&&g>0&&this.i8Scale.set(u,g)}}storageOf(e){if(this.i8Scale.has(e))return"i8";if(!this.f16)return"f32";let t=this.ir.tensors[e]?.st;return t==="f16"?"f16":t==="snorm8"?"snorm8":"f32"}external=new Set;static async create(e,t,r,n,o,c,u){if(n%32||o%32)throw new Error("input size must be a multiple of 32");let i=new s(e,t,r,n,o,c,u);for(let[f,a]of Object.entries(t.tensors)){let l=i.storageOf(f),g=(l==="snorm8"||l==="i8"?Math.ceil(a.c/4):a.c)*(o/a.s)*(n/a.s);i.bufs.set(f,i.buffer(g*(l==="f16"?2:4),f))}return i}buffer(e,t,r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=this.device.createBuffer({size:Math.max(16,Math.ceil(e/16)*16),usage:r,label:t});return this.owned.push(n),n}uniform(e,t=[]){let r=this.buffer(32,"dims",GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),n=new ArrayBuffer(32);return new Uint32Array(n,0,8).set(e),t.length&&new Float32Array(n,16,4).set(t),this.device.queue.writeBuffer(r,0,n),r}pipeline(e){let t=this.pipeCache.get(e);return t||(t=this.device.createComputePipelineAsync({layout:"auto",compute:{module:this.device.createShaderModule({code:e}),entryPoint:"main"}}),this.pipeCache.set(e,t)),t}dims(e){let t=this.ir.tensors[e];return{c:t.c,w:this.w/t.s,h:this.h/t.s}}async bind(e,t){this.bufs.set("flow",t),this.external.add("flow"),await this.build(e)}async bindNamed(e){for(let[t,r]of Object.entries(e))this.bufs.set(t,r),this.external.add(t);await this.build([])}async build(e){let t=this.device,r=this.ir,n=0,o,c=!1,u=(p,m,x)=>{this.steps.push({pipe:p,wg:x,op:n,label:o,img0Only:c,bind:t.createBindGroup({layout:p.getBindGroupLayout(0),entries:m.map((E,L)=>({binding:L,resource:{buffer:E}}))})})},i=this.opts.fuse??!0,f=i?st(r,this.weights,this.w,this.h,p=>this.storageOf(p)):[],a=new Set(f.flatMap(p=>p.ops)),l=f.map(p=>({ops:p.ops,reads:p.reads,writes:p.ops.flatMap(m=>Pe(r.ops[m])),group:p}));r.ops.forEach((p,m)=>{a.has(m)||l.push({ops:[m],reads:ke(p),writes:Pe(p)})});let g=new Set(l.flatMap(p=>p.writes)),_=new Set(this.external);for(let p of l)for(let m of p.writes)l.some(x=>x!==p&&x.reads.includes(m))&&_.add(m);let w=new Set,P=l.sort((p,m)=>Math.min(...p.ops)-Math.min(...m.ops)),M=[];for(;P.length;){let p=P.findIndex(x=>x.reads.every(E=>w.has(E)||!g.has(E)));if(p<0)throw new Error("fusion: no schedulable op");let[m]=P.splice(p,1);M.push(m),m.writes.forEach(x=>w.add(x))}let b=new Map([["img0","img0"],["img1","img1"]]),v=new Map([["img0","SRC"],["img1","SRC"]]),$=new Map;r.ops.forEach((p,m)=>{for(let x of Pe(p))$.set(x,m)});let F=p=>{let m=ke(p);if(!m.length)return"mixed";let x;for(let E of m){let L=b.get(E)??"mixed";if(L==="mixed"||x&&x!==L)return"mixed";x=L}return x??"mixed"},k=p=>{if(v.has(p))return v.get(p);let m=$.get(p);if(m===void 0)return`EXT:${p}`;let x=r.ops[m],E=r.tensors[p],L=ke(x).map(k).join(","),A=x.op==="conv"?`conv(${x.cin},${x.cout},${x.k},${x.s},${x.p},${x.act},${x.w},${x.b},${E.c},${E.s};${L})`:x.op==="pool"?`pool(${x.r},${E.c},${E.s};${L})`:`op(${x.op},${m})`;return v.set(p,A),A};for(let p of r.ops){let m=F(p);for(let x of Pe(p))b.set(x,m)}let U=new Set;for(let p of M)p.writes.length&&p.writes.every(m=>b.get(m)==="img0")&&p.reads.every(m=>b.get(m)==="img0")&&U.add(p);let D=new Set;for(let p of M)if(!U.has(p))for(let m of p.reads)b.get(m)==="img0"&&D.add(m);let I=new Map;for(let p of g)b.get(p)==="img1"&&I.set(k(p),p);let j=[],G=U.size>0&&D.size>0;for(let p of D){if(p==="img0")continue;let m=I.get(k(p));if(!m||!_.has(p)){G=!1;break}let x=this.bufs.get(p),E=this.bufs.get(m);if(!x||!E||x.size!==E.size){G=!1;break}_.add(m),j.push([E,x])}let q=new Map;for(let p=0;p<r.ops.length;p++)for(let m of ke(r.ops[p])){let x=q.get(m);x||q.set(m,x=[]),x.push(p)}let V=new Map;i&&r.ops.forEach((p,m)=>{let x=r.ops[m+1],E=p.luma?50:114;p.op==="refine_up_in"&&p.r===4&&x?.op==="conv"&&x.k===1&&x.s===1&&Array.isArray(x.in)&&x.in.length===2&&x.in[0]===p.out&&x.cin===E&&x.act==="lrelu"&&q.get(p.out)?.length===1&&(x.cout??0)<=32&&!x.res&&V.set(m,m+1)});let O=new Set(V.values()),K=new Map,B=new Map;i&&r.ops.forEach((p,m)=>{let x=q.get(p.out)?.[0],E=x!==void 0?r.ops[x]:void 0;if(p.op==="conv"&&p.cin===2&&p.cout===4&&p.k===1&&p.s===1&&p.p===0&&(p.act??"none")==="none"&&!p.res&&Array.isArray(p.in)&&p.in.length===1&&q.get(p.out)?.length===1&&!this.external.has(p.out)&&E?.op==="resize"&&E.in===p.out&&!this.external.has(E.out)){let L=p.w,A=p.b,T=[-1,0,0,-1,1,0,0,1].every((ee,ie)=>Math.abs(this.weights[L+ie]-ee)<1e-6)&&[0,1,2,3].every(ee=>Math.abs(this.weights[A+ee])<1e-6),W=this.dims(p.in[0]),Z=this.dims(E.out),Q=q.get(E.out)??[],Y=Q.length>0&&Q.every(ee=>{let ie=r.ops[ee];return V.has(ee)&&ie.flow===E.out&&r.ops[ee+1]?.in?.[1]===p.in[0]||ie.op==="up_flow"&&ie.flow===E.out});T&&Z.w===W.w*4&&Z.h===W.h*4&&Y&&(O.add(m),O.add(x),B.set(E.out,{gf:p.in[0],mul:E.mul??1}))}});let z=new Map;M.forEach((p,m)=>{for(let x of p.writes)z.set(x,m)}),i&&M.forEach((p,m)=>{if(p.ops.length!==1)return;let x=p.ops[0];if(O.has(x)||V.has(x))return;let E=r.ops[x];if(E.op==="conv"&&(E.act??"none")==="none"&&!E.res){let L=E.out,A=E.cout,H={},T=q.get(L)??[];if(T.length===1&&!this.external.has(L)){let Z=T[0],Q=r.ops[Z];if(Q.op==="slice"&&(Q.c0??0)===0&&(Q.mul??1)===1&&!this.external.has(Q.out)){let Y=this.dims(Q.out).c;Y<=A&&(O.add(Z),A=Y,L=Q.out,H.out=L,H.cout=A)}}let W=q.get(L)??[];if(W.length===1&&!this.external.has(L)){let Z=W[0],Q=r.ops[Z];if(Q.op==="add"){let Y=Q.b,ee=Q.a===L?Y:Y===L?Q.a:"";ee&&this.dims(ee).c===A&&(z.get(ee)??-1)<m&&(O.add(Z),H.out=Q.out,H.res=ee,H.cout=A)}}H.out&&K.set(x,H)}else if(E.op==="slice"&&!this.external.has(E.out)&&this.dims(E.out).c===2){let L=q.get(E.out)??[];if(L.length>0&&L.every(A=>{let H=r.ops[A];return H.op==="warp"&&H.flow===E.out&&H.in!==E.out})){O.add(x);for(let A of L){let H=r.ops[A];K.set(A,{warpFlow:E.in,warpFc:(H.fc??0)+(E.c0??0),warpMul:E.mul??1})}}}});for(let p of M)if(n=Math.min(...p.ops),!(p.ops.length===1&&O.has(n))){if(p.ops.length===1&&V.has(n)){let m=r.ops[n],x=r.ops[V.get(n)],E=this.dims(x.out),L=!!m.luma,A=L?50:114,H=x.cout,T=H*A,W=new Float32Array(T+H);W.set(this.weights.subarray(x.w,x.w+T)),W.set(this.weights.subarray(x.b,x.b+H),T);let Z=this.buffer(W.byteLength,`${x.out}-w`);t.queue.writeBuffer(Z,0,W);let Q=m.b,Y=B.get(m.flow);o="refine_up_stem",c=!1,u(await this.pipeline(oi(H,x.slope??.1,L,this.storageOf(m.a),this.storageOf(Q),Y?"f32":this.storageOf(m.flow),this.storageOf(x.in[1]),this.storageOf(x.out),!!Y,this.i8Scale.get(x.out)??0)),[this.uniform([E.w,E.h],Y?[Y.mul]:[]),this.bufs.get(m.a),this.bufs.get(Q),...Y?[]:[this.bufs.get(m.flow)],this.bufs.get(Y?Y.gf:x.in[1]),Z,this.bufs.get(x.out)],[Math.ceil(E.w*4/8),Math.ceil(E.h*4/8),1]);continue}if(o=p.group?.label,c=G&&U.has(p),p.group)for(let m of p.group.kernels(_))u(await this.pipeline(m.code),m.bufs.map(x=>this.bufs.get(x)),m.wg);else if(i&&r.ops[n].op==="fill"){let m=r.ops[n],x=this.dims(m.out),E=x.c*x.w*x.h;this.storageOf(m.out)==="f16"?t.queue.writeBuffer(this.bufs.get(m.out),0,new Uint16Array(E).fill(Ft(m.v??0))):t.queue.writeBuffer(this.bufs.get(m.out),0,new Float32Array(E).fill(m.v??0))}else await this.buildOp(n,e,u,K.get(n),B)}G?(this.cachePairs=j,this.stepsCached=this.steps.filter(p=>!p.img0Only)):(this.cachePairs=[],this.stepsCached=this.steps)}async buildOp(e,t,r,n,o){let c=this.device,u=(a,l)=>Math.ceil(a/l),i=this.ir.ops[e],f=a=>this.storageOf(a);if(i.op==="prep"){let a=await this.pipeline(Gt("f32",["x","x0","x1","x2"].map(f)));r(a,[this.uniform([this.w,this.h]),...t,...["x","x0","x1","x2"].map(l=>this.bufs.get(l))],[u(this.w,16),u(this.h,16),1])}else if(i.op==="conv"){let a=i.in,l=a.map(p=>this.ir.tensors[p].c),g=a.map(f),_=n?.cout??i.cout,w=n?.out??i.out,P=n?.res??i.res,M=f(w),b=P?f(P):"f32",v=this.dims(a[0]),$=this.dims(w),F=Math.ceil(_/4),k=Ut($.w,$.h,F,i.k),[U,D]=this.cfg?this.cfg(e,k):k;this.convCfgs[e]=[U,D];let I=i.k,j=i.cin,G=I*I,q=i.act??"none",V=$.w*$.h,O=V<=Lt&&!this.cfg,K=this.hasDot4&&i.qin!=null&&i.ws!=null&&j>=4&&!this.cfg,B=this.i8Scale.get(w)??0,z=i.in_scale??a.map(()=>1);if(K){let p=l.map(T=>Math.ceil(T/4)),m=p.reduce((T,W)=>T+W,0),x=new Uint32Array(F*G*m*4);for(let T=0;T<F;T++)for(let W=0;W<4;W++){let Z=T*4+W;if(!(Z>=_))for(let Q=0;Q<G;Q++){let Y=0,ee=0;for(let ie=0;ie<a.length;ie++){let le=l[ie];for(let ge=0;ge<p[ie];ge++){let Re=0;for(let Be=0;Be<4;Be++){let me=ge*4+Be,ct=me<le?Math.round(this.weights[i.w+(Z*j+ee+me)*G+Q])&255:0;Re|=ct<<Be*8}x[(T*G*m+Q*m+Y+ge)*4+W]=Re>>>0}Y+=p[ie],ee+=le}}}let E=new Float32Array(F*8);E.set(this.weights.subarray(i.b,i.b+_));for(let T=0;T<_;T++)E[F*4+T]=this.weights[i.ws+T]*i.qin;let L=this.buffer(x.byteLength,`${w}-w`),A=this.buffer(E.byteLength,`${w}-b`);c.queue.writeBuffer(L,0,x),c.queue.writeBuffer(A,0,E);let H=[this.uniform([v.w,v.h,$.w,$.h,_,F]),L,A,...a.map(T=>this.bufs.get(T)),...P?[this.bufs.get(P)]:[],this.bufs.get(w)];if(O){let T=this.device.features.has("subgroups")&&(this.opts.subgroups??!0),W=await this.pipeline(Wt(a.length,l,I,i.s,i.p,q,i.slope??.1,!!P,T,g,b,M,i.qin,z,B));r(W,H,[$.w,$.h,F])}else if(I===3&&i.s===1&&i.p===1&&F<=4){let T=V>=3e4?F:1,W=await this.pipeline(It(a.length,l,T,q,i.slope??.1,!!P,g,b,M,i.qin,z,B));r(W,H,[u($.w,8),u($.h,8),u(F,T)])}else{let T=I===1&&i.s===1&&i.p===0&&F<=8&&j>=16?F:D,W=await this.pipeline(jt(a.length,l,I,i.s,i.p,T,q,U,i.slope??.1,!!P,g,b,M,i.qin,z,B));r(W,H,[u($.w,ae*U),u($.h,ae),u(F,T)])}}else{let p=new Float32Array(F*j*G*4);for(let A=0;A<_;A++){let H=i.ws!=null?this.weights[i.ws+A]:1,T=0;for(let W=0;W<a.length;W++){let Z=H*z[W];for(let Q=0;Q<l[W];Q++){let Y=T+Q;for(let ee=0;ee<G;ee++)p[((Math.floor(A/4)*j+Y)*G+ee)*4+A%4]=this.weights[i.w+(A*j+Y)*G+ee]*Z}T+=l[W]}}let m=new Float32Array(F*4);m.set(this.weights.subarray(i.b,i.b+_));let x=this.buffer(p.byteLength,`${w}-w`),E=this.buffer(m.byteLength,`${w}-b`);c.queue.writeBuffer(x,0,p),c.queue.writeBuffer(E,0,m);let L=[this.uniform([v.w,v.h,$.w,$.h,_,F]),x,E,...a.map(A=>this.bufs.get(A)),...P?[this.bufs.get(P)]:[],this.bufs.get(w)];if(O){let A=this.device.features.has("subgroups")&&(this.opts.subgroups??!0),H=await this.pipeline(Tt(a.length,l,I,i.s,i.p,q,i.slope??.1,!!P,A,g,b,M,B));r(H,L,[$.w,$.h,F])}else if(!this.cfg&&I===3&&i.s===1&&i.p===1&&F<=4&&j>=4){let A=V>=3e4?F:1,H=await this.pipeline(Bt(a.length,l,A,q,i.slope??.1,!!P,g,b,M,B));r(H,L,[u($.w,8),u($.h,8),u(F,A)])}else{let A=!this.cfg&&I===1&&i.s===1&&i.p===0&&F<=8&&j>=16?F:D,H=await this.pipeline(Et(a.length,l,I,i.s,i.p,A,q,U,i.slope??.1,!!P,g,b,M,B));r(H,L,[u($.w,ae*U),u($.h,ae),u(F,A)])}}}else if(i.op==="pool2"){let a=this.dims(i.in),l=this.dims(i.out);r(await this.pipeline(Mt(f(i.in),f(i.out))),[this.uniform([a.w,a.h,l.w,l.h,a.c]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(l.w,8),u(l.h,8),a.c])}else if(i.op==="norm"){let a=this.dims(i.in);r(await this.pipeline(zt(f(i.in),f(i.out))),[this.uniform([a.w,a.h,a.c]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="corr"){let a=this.dims(i.a),l=i.r,g=i.b;r(await this.pipeline(Ct(f(i.a),f(g),f(i.out))),[this.uniform([a.w,a.h,a.c,l]),this.bufs.get(i.a),this.bufs.get(g),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),(2*l+1)**2])}else if(i.op==="resize"){let a=this.dims(i.in),l=this.dims(i.like??i.out);r(await this.pipeline(Dt(f(i.in),f(i.out))),[this.uniform([a.w,a.h,l.w,l.h],[i.mul??1]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(l.w,8),u(l.h,8),a.c])}else if(i.op==="deconv"){let a=this.dims(i.in),l=this.dims(i.out),g=Math.ceil(i.cout/4),_=Math.min(2,g),w=i.k,P=i.cin,M=i.cout,b=w*w,v=new Float32Array(g*P*b*4);for(let U=0;U<P;U++)for(let D=0;D<M;D++)for(let I=0;I<b;I++)v[((Math.floor(D/4)*P+U)*b+I)*4+D%4]=this.weights[i.w+(U*M+D)*b+I];let $=new Float32Array(g*4);$.set(this.weights.subarray(i.b,i.b+M));let F=this.buffer(v.byteLength,`${i.out}-w`),k=this.buffer($.byteLength,`${i.out}-b`);c.queue.writeBuffer(F,0,v),c.queue.writeBuffer(k,0,$),r(await this.pipeline(At(P,w,i.s,i.p,_,f(i.in),f(i.out))),[this.uniform([a.w,a.h,l.w,l.h,M,g]),F,k,this.bufs.get(i.in),this.bufs.get(i.out)],[u(l.w,ae),u(l.h,ae),u(g,_)])}else if(i.op==="pixshuffle"){let a=this.dims(i.out);r(await this.pipeline(Rt(f(i.in),f(i.out))),[this.uniform([a.w,a.h,i.r]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),a.c])}else if(i.op==="slice"){let a=this.dims(i.out),l=a.w*a.h;r(await this.pipeline(yt(f(i.in),f(i.out))),[this.uniform([l,i.c0??0],[i.mul??1]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(l,256),a.c,1])}else if(i.op==="warp"){let a=this.dims(i.in),l=n?.warpFlow??i.flow,g=n?.warpFc??i.fc??0,_=n?.warpMul??1;r(await this.pipeline(St(f(i.in),f(l),f(i.out))),[this.uniform([a.w,a.h,g],[_]),this.bufs.get(i.in),this.bufs.get(l),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),a.c])}else if(i.op==="add"){let a=this.dims(i.out),l=a.c*a.w*a.h,g=i.b;r(await this.pipeline(Ot(f(i.a),f(g),f(i.out))),[this.uniform([l]),this.bufs.get(i.a),this.bufs.get(g),this.bufs.get(i.out)],[Math.min(65535,u(l,256)),u(l,256*65535),1])}else if(i.op==="fill"){let a=this.dims(i.out),l=a.c*a.w*a.h;r(await this.pipeline(qt(f(i.out))),[this.uniform([l],[i.v??0]),this.bufs.get(i.out)],[u(l,256),1,1])}else if(i.op==="sigmoid"){let a=this.dims(i.out),l=a.c*a.w*a.h;r(await this.pipeline(Ht(f(i.in),f(i.out))),[this.uniform([l]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(l,256),1,1])}else if(i.op==="pool"){let a=this.dims(i.in),l=this.dims(i.out);r(await this.pipeline(Nt(f(i.in),f(i.out))),[this.uniform([a.w,a.h,l.w,l.h,i.r]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(l.w,8),u(l.h,8),a.c])}else if(i.op==="zmean"){let a=this.dims(i.in);r(await this.pipeline(Vt(f(i.in),f(i.out))),[this.uniform([a.w,a.h,i.k]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),a.c])}else if(i.op==="bmatch"){let a=this.dims(i.a),l=i.b;r(await this.pipeline(Kt(i.r,f(i.a),f(l),f(i.base),f(i.out))),[this.uniform([a.w,a.h,i.k],[i.penalty??0]),this.bufs.get(i.a),this.bufs.get(l),this.bufs.get(i.base),this.bufs.get(i.out)],[u(a.w*a.h,we),1,1])}else if(i.op==="biwarp"){let a=this.dims(i.in);r(await this.pipeline(Yt(f(i.in),f(i.base),f(i.out))),[this.uniform([a.w,a.h],[i.sign??1]),this.bufs.get(i.in),this.bufs.get(i.base),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),4])}else if(i.op==="bimatch"){let a=this.dims(i.a),l=i.b;r(await this.pipeline(Xt(i.r,f(i.a),f(l),f(i.base),f(i.out),f(i.cost))),[this.uniform([a.w,a.h,i.k],[i.penalty??0]),this.bufs.get(i.a),this.bufs.get(l),this.bufs.get(i.base),this.bufs.get(i.out),this.bufs.get(i.cost)],[u(a.w*a.h,we),1,1])}else if(i.op==="rescost"){let a=this.dims(i.a),l=this.dims(i.out),g=i.b,_=this.buffer(48,"dims",GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),w=new ArrayBuffer(48);new Uint32Array(w,0,5).set([a.w,a.h,i.r,i.step,i.cell]),new Float32Array(w,32,1).set([i.mul??1]),c.queue.writeBuffer(_,0,w),r(await this.pipeline(Qt(i.r,i.step,i.cell,f(i.a),f(g),f(i.out))),[_,this.bufs.get(i.a),this.bufs.get(g),this.bufs.get(i.out)],[u(l.w,8),u(l.h,8),1])}else if(i.op==="median3"){let a=this.dims(i.in);r(await this.pipeline(Zt(f(i.in),f(i.out))),[this.uniform([a.w,a.h],[i.mul??1]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),a.c])}else if(i.op==="midflow"){let a=this.dims(i.fwd),l=a.w*a.h;r(await this.pipeline(Jt(f(i.fwd),f(i.bwd),f(i.out))),[this.uniform([l]),this.bufs.get(i.fwd),this.bufs.get(i.bwd),this.bufs.get(i.out)],[u(2*l,256),1,1])}else if(i.op==="dis"){let a=this.dims(i.a),l=i.patch,g=i.stride;if(l&l-1||l>16)throw new Error(`dis: patch ${l} must be a power of two <= 16`);let _=Math.max(0,Math.ceil((a.w-l)/g))+1,w=Math.max(0,Math.ceil((a.h-l)/g))+1,P=this.buffer(2*_*w*4,`${i.out}-patch`),M=this.bufs.get(i.a),b=this.bufs.get(i.b),v=this.device.features.has("subgroups")&&(this.opts.subgroups??!0);r(await this.pipeline(ei(l,v,f(i.a),f(i.b),f(i.init),"f32")),[this.uniform([a.w,a.h,_,w,g,i.iters,i.mean??1]),M,b,this.bufs.get(i.init),P],[_,w,1]),r(await this.pipeline(ti(f(i.a),f(i.b),"f32",f(i.out))),[this.uniform([a.w,a.h,_,w,g,l]),M,b,P,this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="bicorr"){let a=this.dims(i.a),l=i.r,g=i.b;r(await this.pipeline(ii(l,!!i.q8,f(i.a),f(g),f(i.out))),[this.uniform([a.w,a.h,a.c,l]),this.bufs.get(i.a),this.bufs.get(g),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="refine_in"){let a=this.dims(i.a),l=a.w*a.h,g=i.b;r(await this.pipeline(ri(f(i.a),f(g),f(i.flow),f(i.out))),[this.uniform([l]),this.bufs.get(i.a),this.bufs.get(g),this.bufs.get(i.flow),this.bufs.get(i.out)],[Math.min(65535,u(l,256)),u(l,256*65535),1])}else if(i.op==="refine_s2d_in"){let a=this.dims(i.out),l=i.b;r(await this.pipeline(si(f(i.a),f(l),f(i.flow),f(i.out))),[this.uniform([a.w,a.h]),this.bufs.get(i.a),this.bufs.get(l),this.bufs.get(i.flow),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="refine_up_in"){let a=this.dims(i.out),l=i.b;r(await this.pipeline(ni(!!i.luma,f(i.a),f(l),f(i.flow),f(i.out))),[this.uniform([a.w,a.h,i.r]),this.bufs.get(i.a),this.bufs.get(l),this.bufs.get(i.flow),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="addclamp"){let a=this.dims(i.out),l=a.c*a.w*a.h;r(await this.pipeline(ai(f(i.in),f(i.out))),[this.uniform([l],[i.v??0]),this.bufs.get(i.in),this.bufs.get(i.out)],[Math.min(65535,u(l,256)),u(l,256*65535),1])}else if(i.op==="ps2_flow"){let a=this.dims(i.out);r(await this.pipeline(ui(f(i.in),f(i.flow),f(i.out))),[this.uniform([a.w,a.h]),this.bufs.get(i.in),this.bufs.get(i.flow),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="up_flow"||i.op==="up_mask"){let a=this.dims(i.out),l=i.op==="up_mask",g=l?void 0:o?.get(i.flow);r(await this.pipeline(fi(l,f(i.in),l?"f32":f(g?g.gf:i.flow),f(i.out),!!g)),[this.uniform([a.w,a.h,0,0],[l?i.v??0:g?g.mul:0]),this.bufs.get(i.in),...l?[]:[this.bufs.get(g?g.gf:i.flow)],this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="ps2_mask"){let a=this.dims(i.out);r(await this.pipeline(li(f(i.in),f(i.out))),[this.uniform([a.w,a.h]),this.bufs.get(i.in),this.bufs.get(i.out)],[u(a.w,8),u(a.h,8),1])}else if(i.op==="tinit"){let a=this.dims(i.prev),l=this.dims(i.out),g=this.dims(i.a),_=i.b,w=a.w/l.w;r(await this.pipeline(ci(f(i.prev),f(i.a),f(_),f(i.out))),[this.uniform([a.w,a.h,l.w,l.h,w,g.c,i.gate??1]),this.bufs.get(i.prev),this.bufs.get(i.a),this.bufs.get(_),this.bufs.get(i.out)],[u(l.w,8),u(l.h,8),1])}else if(i.op==="lk"){let a=this.dims(i.a),l=a.w*a.h,g=Math.floor((i.win??9)/2),_=i.iters??4,w=i.robust??1,P=i.dense??1,M=[u(a.w,8),u(a.h,8),1],b=this.bufs.get(i.a),v=this.bufs.get(i.b),$=this.buffer(3*l*4,`${i.out}-sa`),F=this.buffer(3*l*4,`${i.out}-sb`),k=this.buffer(3*l*4,`${i.out}-rg`),U=this.buffer(l*4,`${i.out}-wr`),D=this.buffer(3*l*4,`${i.out}-best`),I=this.buffer(2*l*4,`${i.out}-d0`),j=this.buffer(2*l*4,`${i.out}-d1`),G=this.uniform([a.w,a.h]),q=this.uniform([a.w,a.h,g,1,w]),V=this.uniform([a.w,a.h,g,0,w]),O=await this.pipeline(di(f(i.a),f(i.b),"f32","f32")),K=await this.pipeline(pi("f32","f32","f32","f32"));if(g<=4){let B=await this.pipeline(hi(g,"f32","f32","f32","f32")),z=await this.pipeline(gi(g,"f32","f32","f32","f32"));r(O,[G,b,v,$,F],M);let p=this.bufs.get(i.init);for(let m=0;m<_;m++){let x=m%2===0?I:j;r(K,[G,$,F,p,k],M),r(B,[m===0?q:V,k,p,D,U],M),r(z,[G,k,U,p,x],M),p=x}r(K,[G,$,F,p,k],M),r(B,[_===0?q:V,k,p,D,U],M)}else{let B=this.buffer(2*l*4,`${i.out}-eh`),z=this.buffer(9*l*4,`${i.out}-bh`),p=this.uniform([a.w,a.h,g]),m=await this.pipeline(mi("f32","f32")),x=await this.pipeline(xi("f32","f32","f32","f32","f32")),E=await this.pipeline(wi("f32","f32","f32")),L=await this.pipeline(yi("f32","f32","f32"));r(O,[G,b,v,$,F],M);let A=this.bufs.get(i.init);for(let H=0;H<_;H++){let T=H%2===0?I:j;r(K,[G,$,F,A,k],M),r(m,[p,k,B],M),r(x,[H===0?q:V,B,k,A,D,U],M),r(E,[p,k,U,z],M),r(L,[p,z,A,T],M),A=T}r(K,[G,$,F,A,k],M),r(m,[p,k,B],M),r(x,[_===0?q:V,B,k,A,D,U],M)}if(P){let B=this.uniform([a.w,a.h,g]);r(await this.pipeline(bi(f(i.a),f(i.b),"f32",f(i.out))),[B,b,v,D,this.bufs.get(i.out)],M)}else r(await this.pipeline(yt("f32",f(i.out))),[this.uniform([l,0],[1]),D,this.bufs.get(i.out)],[u(l,256),2,1])}else throw new Error(`unknown op ${i.op}`)}copyCached(e){for(let[t,r]of this.cachePairs)e.copyBufferToBuffer(t,0,r,0,t.size)}encode(e,t=!1){let r=t&&this.cachePairs.length?this.stepsCached:this.steps;for(let n of r)e.setPipeline(n.pipe),e.setBindGroup(0,n.bind),e.dispatchWorkgroups(...n.wg)}async profile(e=!1){let t=this.device,r=e&&this.cachePairs.length?this.stepsCached:this.steps,n=r.length,o=t.createQuerySet({type:"timestamp",count:2*n}),c=t.createBuffer({size:16*n,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),u=t.createBuffer({size:16*n,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),i=t.createCommandEncoder();e&&this.cachePairs.length&&this.copyCached(i),r.forEach((g,_)=>{let w=i.beginComputePass({timestampWrites:{querySet:o,beginningOfPassWriteIndex:2*_,endOfPassWriteIndex:2*_+1}});w.setPipeline(g.pipe),w.setBindGroup(0,g.bind),w.dispatchWorkgroups(...g.wg),w.end()}),i.resolveQuerySet(o,0,2*n,c,0),i.copyBufferToBuffer(c,0,u,0,16*n),t.queue.submit([i.finish()]),await u.mapAsync(GPUMapMode.READ);let f=new BigInt64Array(u.getMappedRange()),a=this.ir.ops.map(g=>`${g.op} ${g.out??""} ${g.op==="conv"?`${g.cin}->${g.cout} k${g.k}s${g.s}`:""}`),l=r.map((g,_)=>({op:g.label?`${g.label} `:a[g.op],ms:Number(f[2*_+1]-f[2*_])/1e6}));return u.unmap(),l}destroy(){for(let e of this.owned)e.destroy()}};var We=16,Ne=`
struct VsOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VsOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: VsOut;
  o.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(p.x, 1.0 - p.y);
  return o;
}`,Ve=`
@group(0) @binding(0) var ext: texture_external;
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var<storage, read_write> outb: array<f32>;
@group(0) @binding(3) var<uniform> dims: vec4u;
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let w = dims.x; let h = dims.y;
  if (id.x >= w || id.y >= h) { return; }
  let size = vec2f(f32(w), f32(h));
  let c = (vec2f(id.xy) + 0.5) / size;
  let d = 0.25 / size; // 4 bilinear taps: roughly an area filter for ~2x downscaling
  let rgb = (textureSampleBaseClampToEdge(ext, samp, c + vec2f(-d.x, -d.y)).rgb
           + textureSampleBaseClampToEdge(ext, samp, c + vec2f( d.x, -d.y)).rgb
           + textureSampleBaseClampToEdge(ext, samp, c + vec2f(-d.x,  d.y)).rgb
           + textureSampleBaseClampToEdge(ext, samp, c + vec2f( d.x,  d.y)).rgb) * 0.25;
  let i = id.y * w + id.x; let n = w * h;
  outb[i] = rgb.r; outb[n + i] = rgb.g; outb[2u * n + i] = rgb.b;
}`,vi=`
@group(0) @binding(0) var<storage, read> raw: array<f32>;
@group(0) @binding(1) var<storage, read_write> flow: array<f32>;
@group(0) @binding(2) var<uniform> k: vec4f; // x: weight of the previous flow (0 = none)
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&raw)) { return; }
  flow[id.x] = mix(raw[id.x], flow[id.x], k.x);
}`,Ke=`
@group(0) @binding(0) var ext: texture_external;
@group(0) @binding(1) var samp: sampler;
@fragment fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  return vec4f(textureSampleBaseClampToEdge(ext, samp, uv).rgb, 1.0);
}`,$i=`
struct P { mode: u32, compare: u32, gw: u32, gh: u32, pw: f32, ph: f32, split: f32, gain: f32 };
@group(0) @binding(0) var cur: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var<storage, read> flow: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
fn grid(x: i32, y: i32) -> vec2f {
  let i = u32(y) * p.gw + u32(x);
  return vec2f(flow[i], flow[p.gw * p.gh + i]);
}
@fragment fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  var suv = uv;
  if (p.mode == 1u && !(p.compare == 1u && uv.x < p.split)) {
    let size = vec2f(p.pw, p.ph);
    let q = uv * size - 0.5;                       // network pixel (centre = integer)
    let hi = vec2f(f32(p.gw - 1u), f32(p.gh - 1u));
    let g = clamp((q + 0.5) / ${We}.0 - 0.5, vec2f(0.0), hi); // bilinear, align_corners=False
    let g0 = vec2i(floor(g));
    let g1 = min(g0 + 1, vec2i(hi));
    let t = g - vec2f(g0);
    let f = mix(mix(grid(g0.x, g0.y), grid(g1.x, g0.y), t.x), mix(grid(g0.x, g1.y), grid(g1.x, g1.y), t.x), t.y);
    suv = (q + f * p.gain + 0.5) / size;           // backward flow: take the newest frame at x + flow
  }
  var c = textureSampleLevel(cur, samp, suv, 0.0).rgb;
  if (p.compare == 1u && abs(uv.x - p.split) < 0.0012) { c = vec3f(1.0); }
  return vec4f(c, 1.0);
}`;function vt(s){xe.wasm.numThreads=1,xe.wasm.proxy=!1,xe.wasm.wasmPaths={wasm:`${s.wasmPaths}ort-wasm-simd-threaded.asyncify.wasm`},xe.logLevel="warning"}var je=class{constructor(e,t,r,n){this.session=e;this.w=t;this.h=r;this.graphCapture=n}session;w;h;graphCapture;kind="onnx";feeds={};out;async bind(e,t){e.forEach((r,n)=>{this.feeds[`f${n}`]=$e.fromGpuBuffer(r,{dataType:"float32",dims:[1,3,this.h,this.w]})}),this.out=$e.fromGpuBuffer(t,{dataType:"float32",dims:[1,2,this.h/We,this.w/We]})}async run(){await this.session.run(this.feeds,{flow:this.out})}async destroy(){await this.session.release()}},Le=class s{constructor(e,t,r,n){this.device=e;this.net=t;this.w=r,this.h=n,this.gw=r/We,this.gh=n/We,this.format=navigator.gpu.getPreferredCanvasFormat();let o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST;for(let u=0;u<3;u++){let i=e.createBuffer({size:3*r*n*4,usage:o,label:`fg-in${u}`});this.ins.push(i)}let c=2*this.gw*this.gh*4;this.raw=e.createBuffer({size:c,usage:o,label:"fg-flow-raw"}),this.flow=e.createBuffer({size:c,usage:o,label:"fg-flow"}),this.dims=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.dims,0,new Uint32Array([r,n,0,0])),this.params=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.smoothK=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.sampler=e.createSampler({magFilter:"linear",minFilter:"linear"})}device;net;w;h;gw;gh;ins=[];raw;flow;hasFlow=!1;count=0;cur;dims;params;smoothK;sampler;capturePipe;smoothPipe;copyPipe;displayPipe;format;static async create(e,t,r,n=!1){let o=new Uint8Array(e),c=l=>({executionProviders:["webgpu"],preferredOutputLocation:"gpu-buffer",graphOptimizationLevel:"all",enableGraphCapture:l}),u,i=n;try{u=await Te.create(o,c(i))}catch(l){if(!i)throw l;console.warn("[YT-MLSR FG] graph capture unavailable:",l),i=!1,u=await Te.create(o,c(!1))}let f=await xe.webgpu.device,a=new s(f,new je(u,t,r,i),t,r);return await a.net.bind(a.ins,a.raw),await a.buildPipelines(),a}static async createWgsl(e,t,r,n,o){let c=await Fe.create(e,t,r,n,o),u=new s(e,c,n,o);return await c.bind(u.ins,u.raw),await u.buildPipelines(),u}get graphCapture(){return this.net instanceof je&&this.net.graphCapture}get engine(){return this.net.kind}async buildPipelines(){let e=this.device,t=async n=>e.createComputePipelineAsync({layout:"auto",compute:{module:e.createShaderModule({code:n}),entryPoint:"main"}});this.capturePipe=await t(Ve),this.smoothPipe=await t(vi);let r=e.createShaderModule({code:Ne});this.copyPipe=await e.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs"},fragment:{module:e.createShaderModule({code:Ke}),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}),this.displayPipe=await e.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs"},fragment:{module:e.createShaderModule({code:$i}),entryPoint:"fs",targets:[{format:this.format}]}})}reset(){this.count=0,this.hasFlow=!1}shift(e){let t=3*this.w*this.h*4;e.copyBufferToBuffer(this.ins[1],0,this.ins[0],0,t),e.copyBufferToBuffer(this.ins[2],0,this.ins[1],0,t)}ingest(e,t,r,n){let o=this.device;this.shift(e);let c=e.beginComputePass();c.setPipeline(this.capturePipe),c.setBindGroup(0,o.createBindGroup({layout:this.capturePipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.ins[2]}},{binding:3,resource:{buffer:this.dims}}]})),c.dispatchWorkgroups(Math.ceil(this.w/16),Math.ceil(this.h/16)),c.end(),(!this.cur||this.cur.width!==r||this.cur.height!==n)&&(this.cur?.destroy(),this.cur=o.createTexture({size:[r,n],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}));let u=e.beginRenderPass({colorAttachments:[{view:this.cur.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});u.setPipeline(this.copyPipe),u.setBindGroup(0,o.createBindGroup({layout:this.copyPipe.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:this.sampler}]})),u.draw(3),u.end(),this.count++}ingestRaw(e){let t=this.device.createCommandEncoder();this.shift(t),this.device.queue.submit([t.finish()]),this.device.queue.writeBuffer(this.ins[2],0,e),this.count++}get ready(){return this.count>=3}async predict(e=0){let t=this.device;this.net instanceof je&&await this.net.run(),t.queue.writeBuffer(this.smoothK,0,new Float32Array([this.hasFlow?e:0,0,0,0]));let r=t.createCommandEncoder(),n=r.beginComputePass();this.net instanceof Fe&&this.net.encode(n),n.setPipeline(this.smoothPipe),n.setBindGroup(0,t.createBindGroup({layout:this.smoothPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.raw}},{binding:1,resource:{buffer:this.flow}},{binding:2,resource:{buffer:this.smoothK}}]})),n.dispatchWorkgroups(Math.ceil(2*this.gw*this.gh/64)),n.end(),t.queue.submit([r.finish()]),this.hasFlow=!0}async readFlow(){let e=this.raw.size,t=this.device.createBuffer({size:e,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(this.raw,0,t,0,e),this.device.queue.submit([r.finish()]),await t.mapAsync(GPUMapMode.READ);let n=new Float32Array(t.getMappedRange().slice(0));return t.destroy(),n}draw(e,t,r,n,o=1,c=.5){if(!this.cur)return;let u=new ArrayBuffer(32);new Uint32Array(u,0,4).set([r===1&&this.hasFlow?1:0,n?1:0,this.gw,this.gh]),new Float32Array(u,16,4).set([this.w,this.h,c,o]),this.device.queue.writeBuffer(this.params,0,u);let i=e.beginRenderPass({colorAttachments:[{view:t,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});i.setPipeline(this.displayPipe),i.setBindGroup(0,this.device.createBindGroup({layout:this.displayPipe.getBindGroupLayout(0),entries:[{binding:0,resource:this.cur.createView()},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.flow}},{binding:3,resource:{buffer:this.params}}]})),i.draw(3),i.end()}async destroy(){await this.net.destroy();for(let e of[...this.ins,this.raw,this.flow])e.destroy();this.cur?.destroy()}};var _i=`
struct P { mode: u32, compare: u32, pw: f32, ph: f32, split: f32, rgb: f32, rule: f32, t: f32 };
@group(0) @binding(0) var prev: texture_2d<f32>;
@group(0) @binding(1) var cur: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;
@group(0) @binding(3) var<storage, read> flow: array<f32>;  // (4, ph, pw)
@group(0) @binding(4) var<storage, read> mask: array<f32>;  // (1, ph, pw), or (4, ph, pw): mask + RGB residual
@group(0) @binding(5) var<uniform> p: P;
fn at(c: u32, x: i32, y: i32) -> f32 {
  let w = u32(p.pw); let h = u32(p.ph);
  let i = u32(clamp(y, 0, i32(h) - 1)) * w + u32(clamp(x, 0, i32(w) - 1));
  if (c < 4u) { return flow[c * w * h + i]; }
  return mask[(c - 4u) * w * h + i];
}
fn bil(c: u32, q: vec2f) -> f32 {
  let g = floor(q); let t = q - g; let x = i32(g.x); let y = i32(g.y);
  return mix(mix(at(c, x, y), at(c, x + 1, y), t.x), mix(at(c, x, y + 1), at(c, x + 1, y + 1), t.x), t.y);
}
@fragment fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  var c: vec3f;
  if (p.mode == 0u) {
    c = textureSampleLevel(cur, samp, uv, 0.0).rgb;            // real frame n+1
  } else if (p.compare == 1u && uv.x < p.split) {
    c = textureSampleLevel(prev, samp, uv, 0.0).rgb;           // original stream still shows n
  } else {
    let size = vec2f(p.pw, p.ph);
    let q = uv * size - 0.5;                                   // network pixel
    // t != 0.5 (4x etc.): the flows are made for the middle frame; under linear motion the frame at time t takes
    // 2t of the flow to n and 2(1-t) of the flow to n+1 (read at the same pixel, an approximation away from 0.5),
    // and the blend leans toward the nearer frame as (1-t)m : t(1-m)
    let f0 = vec2f(bil(0u, q), bil(1u, q)) * (2.0 * p.t);
    let f1 = vec2f(bil(2u, q), bil(3u, q)) * (2.0 - 2.0 * p.t);
    let mm = bil(4u, q);
    let wa = (1.0 - p.t) * mm; let wb = p.t * (1.0 - mm);
    let m0 = select(1.0 - p.t, wa / (wa + wb), wa + wb > 1e-6);
    let p0 = q + f0;
    let p1 = q + f1;
    let a = textureSampleLevel(prev, samp, (p0 + 0.5) / size, 0.0).rgb;
    let b = textureSampleLevel(cur, samp, (p1 + 0.5) / size, 0.0).rgb;
    // Out-of-bounds (OOB) one-sided blending: when forward/backward motion pushes one reference outside [0, size-1],
    // smoothly fade over 2 px toward the frame that remains in-bounds instead of blending border-clamped smear.
    let d0 = max(vec2f(0.0), max(-p0, p0 - (size - 1.0)));
    let d1 = max(vec2f(0.0), max(-p1, p1 - (size - 1.0)));
    let v0 = clamp(1.0 - max(d0.x, d0.y) * 0.5, 0.0, 1.0);
    let v1 = clamp(1.0 - max(d1.x, d1.y) * 0.5, 0.0, 1.0);
    let m = clamp(m0 + 0.5 * (v0 - v1), 0.0, 1.0);
    c = a * m + b * (1.0 - m);
    if (p.rgb > 0.5) { c = clamp(c + (1.0 - abs(2.0 * p.t - 1.0)) * vec3f(bil(5u, q), bil(6u, q), bil(7u, q)), vec3f(0.0), vec3f(1.0)); }
    if (p.rule > 0.0) {
      // VRFG static_rule: where n and n+1 agree at full resolution (static subtitles / UI), use their plain average
      let pa = textureSampleLevel(prev, samp, uv, 0.0).rgb;
      let pb = textureSampleLevel(cur, samp, uv, 0.0).rgb;
      let d = abs(pb - pa);
      let s = max(0.0, 1.0 - (d.x + d.y + d.z) / (3.0 * p.rule));
      c = mix(c, mix(pa, pb, p.t), s);
    }
  }
  if (p.compare == 1u && abs(uv.x - p.split) < 0.0012) { c = vec3f(1.0); }
  return vec4f(c, 1.0);
}`,ye=class s{constructor(e,t,r,n){this.device=e;this.session=t;this.w=r;this.h=n;let o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST;for(let c=0;c<2;c++){let u=e.createBuffer({size:3*r*n*4,usage:o,label:`rife-in${c}`});this.ins.push(u),t&&(this.feeds[`img${c}`]=$e.fromGpuBuffer(u,{dataType:"float32",dims:[1,3,n,r]}))}this.flow=e.createBuffer({size:4*r*n*4,usage:o,label:"rife-flow"}),this.mask=e.createBuffer({size:4*r*n*4,usage:o,label:"rife-mask"}),t&&(this.fetches.flow=$e.fromGpuBuffer(this.flow,{dataType:"float32",dims:[1,4,n,r]}),this.fetches.mask=$e.fromGpuBuffer(this.mask,{dataType:"float32",dims:[1,1,n,r]})),this.dims=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.dims,0,new Uint32Array([r,n,0,0])),this.params=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.sampler=e.createSampler({magFilter:"linear",minFilter:"linear"})}device;session;w;h;kind="interp";graphCapture=!1;ins=[];flow;mask;feeds={};fetches={};prev;cur;dims;params;sampler;capturePipe;copyPipe;captureTexPipe;copyTexPipe;displayPipe;hasFlow=!1;hasRgb=!1;staticRule=0;count=0;format=navigator.gpu.getPreferredCanvasFormat();net;prevFlow;flowGrid;curIsCached=!1;reuseReady=!1;get engine(){return this.net?"wgsl":"onnx"}get hasFrameCache(){return this.net?.hasFrameCache??!1}static async create(e,t,r){let n=await Te.create(new Uint8Array(e),{executionProviders:["webgpu"],preferredOutputLocation:"gpu-buffer",graphOptimizationLevel:"all"}),o=await xe.webgpu.device,c=new s(o,n,t,r);return await c.buildPipelines(),c}static async createWgsl(e,t,r,n,o,c){let u=new s(e,void 0,n,o);u.net=await Fe.create(e,t,r,n,o,void 0,c),u.hasRgb=t.tensors.mask?.c===4,u.staticRule=t.staticRule??0;let i={img0:u.ins[0],img1:u.ins[1],flow:u.flow,mask:u.mask};if(t.temporal&&t.tensors.prev_flow&&t.tensors.flow_grid){let f=t.tensors.prev_flow,a=f.c*(n/f.s)*(o/f.s)*4,l=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST;u.prevFlow=e.createBuffer({size:a,usage:l,label:"spire-prev-flow"}),u.flowGrid=e.createBuffer({size:a,usage:l,label:"spire-flow-grid"}),i.prev_flow=u.prevFlow,i.flow_grid=u.flowGrid}return await u.net.bindNamed(i),await u.buildPipelines(),u}async buildPipelines(){let e=this,t=this.device;e.capturePipe=await t.createComputePipelineAsync({layout:"auto",compute:{module:t.createShaderModule({code:Ve}),entryPoint:"main"}});let r=t.createShaderModule({code:Ne});e.copyPipe=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs"},fragment:{module:t.createShaderModule({code:Ke}),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}),e.displayPipe=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs"},fragment:{module:t.createShaderModule({code:_i}),entryPoint:"fs",targets:[{format:e.format}]}})}reset(){if(this.count=0,this.hasFlow=!1,this.curIsCached=!1,this.reuseReady=!1,this.prevFlow){let e=this.device.createCommandEncoder();e.clearBuffer(this.prevFlow),this.device.queue.submit([e.finish()])}}get ready(){return this.count>=2}tex(e,t){return this.device.createTexture({size:[e,t],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST})}ingest(e,t,r,n){let o=this.device,c=t instanceof GPUTexture;if(c&&!this.captureTexPipe){let g=_=>o.createShaderModule({code:_.replace("texture_external","texture_2d<f32>")});this.captureTexPipe=o.createComputePipeline({layout:"auto",compute:{module:g(Ve),entryPoint:"main"}}),this.copyTexPipe=o.createRenderPipeline({layout:"auto",vertex:{module:o.createShaderModule({code:Ne}),entryPoint:"vs"},fragment:{module:g(Ke),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}})}let u=c?t.createView():t,i=c?this.captureTexPipe:this.capturePipe,f=c?this.copyTexPipe:this.copyPipe;this.reuseReady=this.curIsCached&&!!this.net?.hasFrameCache,this.curIsCached=!1,e.copyBufferToBuffer(this.ins[1],0,this.ins[0],0,3*this.w*this.h*4);let a=e.beginComputePass();a.setPipeline(i),a.setBindGroup(0,o.createBindGroup({layout:i.getBindGroupLayout(0),entries:[{binding:0,resource:u},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.ins[1]}},{binding:3,resource:{buffer:this.dims}}]})),a.dispatchWorkgroups(Math.ceil(this.w/16),Math.ceil(this.h/16)),a.end(),!this.cur||this.cur.width!==r||this.cur.height!==n?(this.cur?.destroy(),this.prev?.destroy(),this.cur=this.tex(r,n),this.prev=this.tex(r,n),this.count=0,this.curIsCached=!1,this.reuseReady=!1,this.prevFlow&&e.clearBuffer(this.prevFlow)):e.copyTextureToTexture({texture:this.cur},{texture:this.prev},[r,n]);let l=e.beginRenderPass({colorAttachments:[{view:this.cur.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});l.setPipeline(f),l.setBindGroup(0,o.createBindGroup({layout:f.getBindGroupLayout(0),entries:[{binding:0,resource:u},{binding:1,resource:this.sampler}]})),l.draw(3),l.end(),this.count++}ingestRaw(e){this.reuseReady=this.curIsCached&&!!this.net?.hasFrameCache,this.curIsCached=!1;let t=this.device.createCommandEncoder();t.copyBufferToBuffer(this.ins[1],0,this.ins[0],0,3*this.w*this.h*4),this.device.queue.submit([t.finish()]),this.device.queue.writeBuffer(this.ins[1],0,e),this.count++}encodePredict(e){if(!this.net)return;this.reuseReady&&this.net.copyCached(e);let t=e.beginComputePass();this.net.encode(t,this.reuseReady),t.end(),this.prevFlow&&this.flowGrid&&e.copyBufferToBuffer(this.flowGrid,0,this.prevFlow,0,this.prevFlow.size),this.reuseReady=!1,this.curIsCached=this.net.hasFrameCache,this.hasFlow=!0}async predict(){if(this.net){let e=this.device.createCommandEncoder();this.encodePredict(e),this.device.queue.submit([e.finish()])}else await this.session.run(this.feeds,this.fetches),this.hasFlow=!0}profile(e=!1){return this.net?.profile(e)}async read(){let e=async t=>{let r=this.device.createBuffer({size:t.size,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),n=this.device.createCommandEncoder();n.copyBufferToBuffer(t,0,r,0,t.size),this.device.queue.submit([n.finish()]),await r.mapAsync(GPUMapMode.READ);let o=new Float32Array(r.getMappedRange().slice(0));return r.destroy(),o};return{flow:await e(this.flow),mask:await e(this.mask)}}draw(e,t,r,n,o=1,c=.5,u=.5){if(!this.cur||!this.prev)return;let i=new ArrayBuffer(32);new Uint32Array(i,0,2).set([r===1&&this.hasFlow?1:0,n?1:0]),new Float32Array(i,8,6).set([this.w,this.h,c,this.hasRgb?1:0,this.staticRule,u]),this.device.queue.writeBuffer(this.params,0,i);let f=e.beginRenderPass({colorAttachments:[{view:t,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});f.setPipeline(this.displayPipe),f.setBindGroup(0,this.device.createBindGroup({layout:this.displayPipe.getBindGroupLayout(0),entries:[{binding:0,resource:this.prev.createView()},{binding:1,resource:this.cur.createView()},{binding:2,resource:this.sampler},{binding:3,resource:{buffer:this.flow}},{binding:4,resource:{buffer:this.mask}},{binding:5,resource:{buffer:this.params}}]})),f.draw(3),f.end()}async destroy(){await this.session?.release(),this.net?.destroy();for(let e of[...this.ins,this.flow,this.mask])e.destroy();this.prevFlow?.destroy(),this.flowGrid?.destroy(),this.cur?.destroy(),this.prev?.destroy()}};var Ue="[YT-MLSR FG]",Ye=class{constructor(e,t){this.env=e;this.settings=t}env;settings;status={state:"idle"};video;canvas;stats;device;wgslDevice;ctx;fg;queue=[];pending=[];curShown=!0;curDue=0;clockOff;clockRate=1;curMult=2;split=.5;fgKey="";loading;rvfc=0;raf=0;lastPresented=-1;lastMediaTime=-1;dtEma=0;vsyncEma=1e3/60;lastRaf=0;running=!1;frameId=0;predFor=-1;predShown=!0;predAt=0;nVideo=0;nOut=0;nLate=0;nGen=0;genShown=!1;held;heldDevice;runEma=0;statT=performance.now();apply(e){let t=this.settings;this.settings=e,e.enabled||(this.show(!1),this.setStatus("idle")),(t.model!==e.model||t.size!==e.size||t.fp16!==e.fp16||t.engine!==e.engine||e.enabled&&!t.enabled)&&this.ensureModel(),this.stats&&(this.stats.style.display=e.enabled&&e.showStats?"block":"none"),t.compare!==e.compare&&this.redraw()}async attach(e,t){this.detach(),this.video=e;let r=document.createElement("canvas");r.className="mlsr-fg-canvas",Object.assign(r.style,{position:"absolute",pointerEvents:"none",zIndex:"2",display:"none"}),t.insertBefore(r,e.nextSibling),this.canvas=r;let n=document.createElement("div");Object.assign(n.style,{position:"absolute",right:"12px",top:"12px",zIndex:"61",pointerEvents:"none",whiteSpace:"pre",font:"12px/1.45 ui-monospace, Consolas, monospace",color:"#e8e8e8",background:"rgba(0,0,0,.62)",padding:"6px 9px",borderRadius:"6px",display:"none"}),(e.closest("#movie_player")??t).appendChild(n),this.stats=n,this.layout();let o=(u,i)=>{this.video===e&&(this.rvfc=e.requestVideoFrameCallback(o),this.onFrame(i))};this.rvfc=e.requestVideoFrameCallback(o);let c=u=>{this.video===e&&(this.raf=requestAnimationFrame(c),this.lastRaf&&(this.vsyncEma=this.vsyncEma*.95+Math.min(50,u-this.lastRaf)*.05),this.lastRaf=u,this.onRaf())};this.raf=requestAnimationFrame(c),e.addEventListener("seeking",this.onSeek),this.settings.enabled&&this.ensureModel()}detach(){this.video&&(this.video.cancelVideoFrameCallback(this.rvfc),this.video.removeEventListener("seeking",this.onSeek)),cancelAnimationFrame(this.raf),this.flushPending(),this.canvas?.remove(),this.stats?.remove(),this.held?.destroy(),this.held=void 0,this.genShown=!1,this.canvas=this.stats=this.ctx=this.video=void 0}onSeek=()=>{this.fg?.reset(),this.predShown=!0,this.queue=[],this.flushPending(),this.curShown=!0};flushPending(){for(let e of this.pending)e.frame.close();this.pending=[]}layout(){let e=this.video,t=this.canvas;if(!e||!t)return;Object.assign(t.style,{left:`${e.offsetLeft}px`,top:`${e.offsetTop}px`,width:`${e.offsetWidth}px`,height:`${e.offsetHeight}px`});let r=window.devicePixelRatio||1,n=Math.max(2,Math.min(2160,Math.round(e.offsetHeight*r))),o=Math.max(2,Math.round(n*e.offsetWidth/Math.max(1,e.offsetHeight)));(t.width!==o||t.height!==n)&&(t.width=o,t.height=n)}async ensureModel(){let e=this.video;if(!e||!this.settings.enabled)return;let[t,r]=this.netSize(e.videoWidth,e.videoHeight),n=this.modelKey(t,r);if(!(n===this.fgKey||n===this.loading)){this.loading=n,this.setStatus("loading",`\u30E2\u30C7\u30EB\u8AAD\u307F\u8FBC\u307F\u4E2D: ${n}`);try{let o=this.engine==="wgsl",c,u;if(o)u=await bt(this.env.modelUrl(this.settings.model));else{vt({wasmPaths:this.env.wasmPaths});let a=this.interp?`${this.settings.model}_${t}x${r}`:n,l=await fetch(`${this.env.modelUrl(a)}.onnx`);if(!l.ok)throw new Error(`${a}.onnx \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093 (npm run fg-models)`);c=await l.arrayBuffer()}let i=this.fg;this.fg=void 0,this.fgKey="",this.show(!1),i&&(await this.device?.queue.onSubmittedWorkDone(),await i.destroy());let f;if(this.interp&&u?(this.wgslDevice??=(await rt()).device,f=await ye.createWgsl(this.wgslDevice,u.ir,u.weights,t,r)):this.interp?f=await ye.create(c,t,r):u?(this.wgslDevice??=(await rt()).device,f=await Le.createWgsl(this.wgslDevice,u.ir,u.weights,t,r)):f=await Le.create(c,t,r),this.device&&this.device!==f.device&&(this.ctx=void 0),this.device=f.device,this.loading!==n){await f.destroy();return}this.fg=f,this.fgKey=n,this.genShown=!1,console.info(Ue,"model ready",n),this.setStatus("running")}catch(o){console.error(Ue,o),this.setStatus("error",String(o?.message??o))}finally{this.loading===n&&(this.loading=void 0)}}}get interp(){return this.settings.model.startsWith("rife")||this.vrfgInterp}get vrfgInterp(){return this.settings.model.startsWith("vi_")||this.settings.model.startsWith("spire")}get engine(){return this.vrfgInterp?"wgsl":this.settings.engine}netSize(e,t){if(this.vrfgInterp)return mt(this.settings.size,e,t,gt(this.settings.model));let[r,n]=it(this.settings.size,t);return this.interp?this.settings.size==="auto"?[640,384]:r<=640?[640,384]:[960,576]:[r,n]}modelKey(e,t){return this.interp?`${this.settings.model}_${e}x${t}_${this.engine}`:this.engine==="wgsl"?`${this.settings.model}_${e}x${t}_wgsl`:`${this.settings.model}_${e}x${t}${this.settings.fp16?"_fp16":""}`}target(){if(!(!this.canvas||!this.device))return this.ctx||(this.ctx=this.canvas.getContext("webgpu")??void 0,this.ctx?.configure({device:this.device,format:navigator.gpu.getPreferredCanvasFormat(),alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this.ctx?.getCurrentTexture().createView()}drawGen(e,t){if(!this.settings.genOnly){let n=this.target();return n&&t(n),!!n}let r=this.heldTex();return r?(t(r.createView()),this.genShown=!0,this.drawHeld(e)):!1}drawHeld(e){if(!this.held||!this.target())return!1;let t=this.ctx.getCurrentTexture();return t.width!==this.held.width||t.height!==this.held.height?!1:(e.copyTextureToTexture({texture:this.held},{texture:t},[t.width,t.height]),!0)}heldTex(){if(!this.canvas||!this.device||!this.target())return;let e=this.ctx.getCurrentTexture();return(!this.held||this.held.width!==e.width||this.held.height!==e.height||this.heldDevice!==this.device)&&(this.held?.destroy(),this.held=this.device.createTexture({size:[e.width,e.height],format:e.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC,label:"fg-held"}),this.heldDevice=this.device),this.held}drawReal(e,t){if(this.skipReal())return this.drawHeld(e);let r=this.target();return r&&t(r),!!r}onFrame(e){let t=this.video,r=this.fg,n=this.device;this.nVideo++;let o=e.mediaTime-this.lastMediaTime,c=e.presentedFrames===this.lastPresented+1&&o>.004&&o<.1;if(this.lastPresented=e.presentedFrames,this.lastMediaTime=e.mediaTime,c&&(this.dtEma=this.dtEma?this.dtEma*.9+o*.1:o),!this.settings.enabled||!r||!n||t.readyState<2||t.videoWidth===0)return;if(t.mediaKeys){this.show(!1),this.setStatus("bypass","DRM \u4FDD\u8B77\u3055\u308C\u305F\u52D5\u753B");return}let u=this.netSize(t.videoWidth,t.videoHeight);this.modelKey(u[0],u[1])!==this.fgKey&&this.ensureModel();let i=this.dtEma*1e3/Math.max(.1,t.playbackRate);if(this.dtEma&&i<this.vsyncEma*1.6){this.show(!1),this.setStatus("bypass",`\u52D5\u753B\u306E\u30D5\u30EC\u30FC\u30E0\u9593\u9694 (${i.toFixed(1)} ms) \u304C\u753B\u9762\u306E\u66F4\u65B0\u9593\u9694\u306B\u8FD1\u3044\u305F\u3081\u4E0D\u8981`);return}if(c||(r.reset(),this.genShown=!1),this.curMult=this.settings.mult===4&&i>=this.vsyncEma*3.2?4:2,this.layout(),!this.canvas||!this.device)return;if(r instanceof ye){this.onInterpFrame(e,r,n,c);return}try{let l=Math.min(t.videoHeight,2160),g=Math.round(l*t.videoWidth/t.videoHeight),_=n.createCommandEncoder();r.ingest(_,n.importExternalTexture({source:t}),g,l),this.drawReal(_,w=>r.draw(_,w,0,this.settings.compare,this.settings.gain,this.split)),this.nOut++,n.queue.submit([_.finish()]),this.show(!0),this.setStatus("running")}catch(l){console.error(Ue,l),this.setStatus("error",String(l?.message??l));return}if(this.predFor===this.frameId&&!this.predShown&&this.nLate++,this.frameId++,this.predShown=!0,!r.ready||this.running||t.paused)return;let f=this.frameId,a=performance.now();this.running=!0,r.predict(this.settings.smooth).then(async()=>{if(n.queue.onSubmittedWorkDone().then(()=>{let l=performance.now()-a;this.runEma=this.runEma?this.runEma*.9+l*.1:l}),this.running=!1,f!==this.frameId){this.nLate++;return}this.predFor=f,this.predShown=!1,this.predAt=a+i/2,this.onRaf()},l=>{this.running=!1,console.error(Ue,l),this.setStatus("error",String(l?.message??l))})}onInterpFrame(e,t,r,n){let o=this.video,c=performance.now(),u=Math.max(.1,o.playbackRate),i=c-e.mediaTime*1e3/u;this.clockOff===void 0||!n||u!==this.clockRate||Math.abs(i-this.clockOff)>40?(this.clockOff=i,this.clockRate=u):this.clockOff=this.clockOff*.95+i*.05;let f;if(n&&!o.paused&&this.pending.length<3)try{f=new VideoFrame(o)}catch{}if(f){this.pending.push({frame:f,media:e.mediaTime}),this.frameId++,this.show(!0),this.setStatus("running");return}this.flushPending(),this.queue=[];try{let a=r.createCommandEncoder(),[l,g]=this.fullSize();t.ingest(a,r.importExternalTexture({source:o}),l,g),this.drawReal(a,_=>t.draw(a,_,0,this.settings.compare,1,this.split)),r.queue.submit([a.finish()]),this.nOut++,this.curShown=!0,this.frameId++,this.show(!0),this.setStatus("running")}catch(a){console.error(Ue,a),this.setStatus("error",String(a?.message??a))}}redraw(){let e=this.fg,t=this.device,r=this.video;if(!e||!t||!r||!r.paused||!this.settings.enabled||!this.canvas||this.canvas.style.display==="none"||e instanceof ye&&!this.curShown)return;let n=t.createCommandEncoder(),o=this.target();o&&(e.draw(n,o,0,this.settings.compare,this.settings.gain,this.split),t.queue.submit([n.finish()]))}fullSize(){let e=this.video,t=Math.min(e.videoHeight,2160);return[Math.round(t*e.videoWidth/e.videoHeight),t]}dueOf(e,t){return(this.clockOff??performance.now())+e*1e3/this.clockRate+t+this.vsyncEma*1.5+2}pumpInterp(e,t){if(!this.video||!this.canvas)return;let n=performance.now(),o=this.vsyncEma*.5,c=this.dtEma*1e3/this.clockRate,u=!1;try{if(!this.curShown&&n>=this.curDue-o){this.nLate+=this.queue.length,this.queue=[];let i=t.createCommandEncoder();this.drawReal(i,f=>e.draw(i,f,0,this.settings.compare,1,this.split))&&(t.queue.submit([i.finish()]),this.nOut++),this.curShown=!0,u=!0}if(this.curShown&&!this.running&&this.pending.length){let i=this.pending.shift(),f=t.createCommandEncoder(),[a,l]=this.fullSize();if(e.ingest(f,t.importExternalTexture({source:i.frame}),a,l),t.queue.submit([f.finish()]),i.frame.close(),this.curDue=this.dueOf(i.media,c),this.curShown=!1,this.queue=[],e.ready){let g=this.curMult,_=performance.now();for(let w=1;w<g;w++){let P=this.curDue-c+w*c/g;P>=n-o?this.queue.push({t:w/g,at:P}):this.nLate++}this.running=!0,e.predict().then(()=>{this.running=!1,t.queue.onSubmittedWorkDone().then(()=>{let w=performance.now()-_;this.runEma=this.runEma?this.runEma*.9+w*.1:w})},w=>{this.running=!1,this.queue=[],console.error(Ue,w),this.setStatus("error",String(w?.message??w))})}}if(!u&&!this.running&&this.queue.length&&n>=this.queue[0].at-o){let i=0;for(;i+1<this.queue.length&&n>=this.queue[i+1].at-o;)i++;this.nLate+=i;let{t:f}=this.queue[i];this.queue=this.queue.slice(i+1);let a=t.createCommandEncoder();this.drawGen(a,l=>e.draw(a,l,1,this.settings.compare,1,this.split,f))&&(t.queue.submit([a.finish()]),this.nOut++,this.nGen++)}}catch(i){console.error(Ue,i),this.setStatus("error",String(i?.message??i))}}skipReal(){return this.settings.genOnly&&!!this.video&&!this.video.paused&&this.genShown&&!!this.held}onRaf(){let e=this.fg,t=this.device;if(e instanceof ye&&t&&this.settings.enabled&&this.pumpInterp(e,t),e&&t&&!this.predShown&&this.predFor===this.frameId&&performance.now()>=this.predAt-this.vsyncEma*.5){let n=t.createCommandEncoder();this.drawGen(n,o=>e.draw(n,o,1,this.settings.compare,this.settings.gain,this.split))&&(t.queue.submit([n.finish()]),this.nOut++,this.nGen++),this.predShown=!0}let r=performance.now();r-this.statT>1e3&&this.tickStats(r)}tickStats(e){let t=(e-this.statT)/1e3,r=this.video;if(this.status={...this.status,model:ht[this.settings.model],procRes:this.fg?[this.fg.w,this.fg.h]:void 0,videoRes:r?[r.videoWidth,r.videoHeight]:void 0,videoFps:this.nVideo/t,outFps:this.nOut/t,runMs:this.runEma,late:this.nLate,genFps:this.nGen/t,graphCapture:this.fg?.graphCapture,fp16:this.engine==="onnx"&&this.settings.fp16&&!this.interp,engine:this.fg?.engine,mult:this.interp?this.curMult:void 0},this.nVideo=this.nOut=this.nGen=0,this.statT=e,this.stats){let n=this.status;this.stats.style.display=this.settings.enabled&&this.settings.showStats?"block":"none",this.stats.textContent=[`VRFG \u30D5\u30EC\u30FC\u30E0\u751F\u6210 ${n.state}${n.message?` (${n.message})`:""}`,`\u30E2\u30C7\u30EB  ${n.model??"-"}  \u5165\u529B ${n.procRes?.join("\xD7")??"-"} ${n.engine==="wgsl"?"\u81EA\u4F5C\u30A8\u30F3\u30B8\u30F3":`ONNX ${n.fp16?"fp16":"fp32"}`}`,`\u52D5\u753B    ${n.videoRes?.join("\xD7")??"-"} @ ${n.videoFps?.toFixed(1)} fps`,`\u8868\u793A    ${n.outFps?.toFixed(1)} fps${n.mult?` ${n.mult}x`:""} (\u751F\u6210 ${n.genFps?.toFixed(1)} fps, \u9593\u306B\u5408\u308F\u305A \u7D2F\u8A08 ${n.late})`,`\u63A8\u8AD6    ${n.runMs?.toFixed(1)} ms (GPU \u5B8C\u4E86\u307E\u3067, \u4E88\u7B97 ${(this.dtEma*(this.interp?1e3:500)/Math.max(.1,this.video?.playbackRate??1)).toFixed(1)} ms)`,`\u8ABF\u6574    \u52D5\u304D \xD7${this.settings.gain.toFixed(2)}  \u5E73\u6ED1\u5316 ${this.settings.smooth.toFixed(2)}`,this.settings.compare?"\u5DE6: \u5143\u306E\u6620\u50CF\u306E\u307F / \u53F3: \u751F\u6210\u30D5\u30EC\u30FC\u30E0\u3042\u308A":"",this.settings.genOnly?"\u751F\u6210\u30D5\u30EC\u30FC\u30E0\u306E\u307F\u8868\u793A\u4E2D (\u4E00\u6642\u505C\u6B62\u4E2D\u306F\u5143\u306E\u6620\u50CF)":""].filter(Boolean).join(`
`)}this.canvas&&(this.canvas.dataset.fgStatus=JSON.stringify(this.status))}show(e){this.canvas&&(this.canvas.style.display=e&&this.settings.enabled?"block":"none")}setStatus(e,t){this.status={...this.status,state:e,message:t}}};var se=(s,e)=>s.getUint32(e),ze=(s,e)=>s.getUint32(e)*4294967296+s.getUint32(e+4);function be(s,e,t){let r=[],n=e;for(;n+8<=t;){let o=se(s,n),c=8,u=String.fromCharCode(s.getUint8(n+4),s.getUint8(n+5),s.getUint8(n+6),s.getUint8(n+7));if(o===1?(o=ze(s,n+8),c=16):o===0&&(o=t-n),o<c||n+o>t)break;r.push({type:u,start:n,size:o,hdr:c}),n+=o}return r}var J=(s,e,t)=>be(s,e.start+e.hdr,e.start+e.size).find(r=>r.type===t),Xe=class{constructor(e){this.b=e}b;p=0;u(e){let t=0;for(let r=0;r<e;r++)t=t*2+(this.b[this.p>>3]>>7-(this.p&7)&1),this.p++;return t}ue(){let e=0;for(;this.u(1)===0&&e<32;)e++;return 2**e-1+this.u(e)}se(){let e=this.ue();return e&1?(e+1)/2:-e/2}};function $t(s){let e=new Uint8Array(s.length),t=0,r=0;for(let n of s){if(r>=2&&n===3){r=0;continue}e[t++]=n,r=n===0?r+1:0}return e.subarray(0,t)}function ki(s){let e=new Xe($t(s.subarray(1))),t=e.u(8);e.u(16),e.ue();let r=0;if([100,110,122,244,44,83,86,118,128,138,139,134,135].includes(t)){let i=e.ue();if(i===3&&(r=e.u(1)),e.ue(),e.ue(),e.u(1),e.u(1))for(let f=0;f<(i!==3?8:12);f++){if(!e.u(1))continue;let a=8,l=8;for(let g=0;g<(f<6?16:64);g++)l!==0&&(l=(a+e.se()+256)%256),a=l===0?a:l}}let n=e.ue()+4,o=e.ue(),c=0;if(o===0)c=e.ue()+4;else if(o===1){e.u(1),e.se(),e.se();let i=e.ue();for(let f=0;f<i;f++)e.se()}e.ue(),e.u(1),e.ue(),e.ue();let u=e.u(1);return{log2MaxFrameNum:n,pocType:o,log2MaxPocLsb:c,frameMbsOnly:u,separateColour:r}}async function Pi(s){let e=0;for(;e+16<=s.size;){let t=new DataView(await s.slice(e,e+16).arrayBuffer()),r=t.getUint32(0),n=String.fromCharCode(t.getUint8(4),t.getUint8(5),t.getUint8(6),t.getUint8(7));if(r===1?r=ze(t,8):r===0&&(r=s.size-e),r<8)return!1;if(n==="moov"){let o=new Uint8Array(await s.slice(e,e+r).arrayBuffer()),c=new DataView(o.buffer),u=be(c,0,o.length)[0];for(let i of be(c,u.hdr,u.size).filter(f=>f.type==="trak")){let f=J(c,i,"mdia"),a=f&&J(c,f,"minf"),l=a&&J(c,a,"stbl"),g=f&&J(c,f,"hdlr");if(l&&g&&String.fromCharCode(...o.subarray(g.start+g.hdr+8,g.start+g.hdr+12))==="vide")return!J(c,l,"ctts")}return!1}e+=r}return!1}async function _t(s){let e=new DataView(await s.slice(0,Math.min(s.size,64)).arrayBuffer());if(e.byteLength<12||String.fromCharCode(e.getUint8(4),e.getUint8(5),e.getUint8(6),e.getUint8(7))!=="ftyp"||!await Pi(s))return;let t=new Uint8Array(await s.arrayBuffer()),r=new DataView(t.buffer),o=be(r,0,t.length).find(c=>c.type==="moov");if(o)for(let c of be(r,o.start+o.hdr,o.start+o.size).filter(u=>u.type==="trak")){let u=J(r,c,"mdia"),i=u&&J(r,u,"minf"),f=i&&J(r,i,"stbl"),a=u&&J(r,u,"hdlr");if(!f||!a||String.fromCharCode(...t.subarray(a.start+a.hdr+8,a.start+a.hdr+12))!=="vide")continue;if(J(r,f,"ctts"))return;let l=J(r,f,"stsd");if(!l)return;let g=be(r,l.start+l.hdr+8,l.start+l.size)[0];if(!g||g.type!=="avc1"&&g.type!=="avc3")return;let _=be(r,g.start+g.hdr+78,g.start+g.size).find(C=>C.type==="avcC");if(!_)return;let w=_.start+_.hdr,P=(t[w+4]&3)+1,M;if((t[w+5]&31)>0){let C=r.getUint16(w+6);M=ki(t.subarray(w+8,w+8+C))}if(!M||M.pocType!==0||!M.frameMbsOnly)return;let b=J(r,f,"stsz"),v=J(r,f,"stsc"),$=J(r,f,"stts"),F=J(r,f,"stco")??J(r,f,"co64");if(!b||!v||!$||!F)return;let k=b.start+b.hdr,U=se(r,k+4),D=se(r,k+8),I=Array.from({length:D},(C,S)=>U||se(r,k+12+S*4)),j=F.start+F.hdr,G=se(r,j+4),q=F.type==="co64",V=Array.from({length:G},(C,S)=>q?ze(r,j+8+S*8):se(r,j+8+S*4)),O=v.start+v.hdr,K=se(r,O+4),B=[];for(let C=0;C<K;C++){let S=se(r,O+8+C*12)-1,oe=se(r,O+12+C*12),ne=C+1<K?se(r,O+8+(C+1)*12)-1:G;for(let ce=S;ce<ne;ce++){let re=V[ce];for(let de=0;de<oe&&B.length<D;de++)B.push(re),re+=I[B.length-1]}}if(B.length!==D)return;let z=$.start+$.hdr,p=se(r,z+4),m=[],x=0;for(let C=0;C<p;C++){let S=se(r,z+8+C*8),oe=se(r,z+12+C*8);for(let ne=0;ne<S;ne++)m.push(x),x+=oe}if(m.length!==D)return;let E=2**M.log2MaxPocLsb,L=0,A=0,H=-1,T=[],W=!1;for(let C=0;C<D;C++){let S=B[C],oe=S+I[C],ne;for(;S+P<oe;){let ce=0;for(let tt=0;tt<P;tt++)ce=ce*256+t[S+tt];let re=t.subarray(S+P,Math.min(oe,S+P+ce));S+=P+ce;let de=re[0]&31;if(de!==1&&de!==5)continue;let pe=new Xe($t(re.subarray(1,Math.min(re.length,64))));pe.ue(),pe.ue(),pe.ue(),M.separateColour&&pe.u(2),pe.u(M.log2MaxFrameNum),de===5&&pe.ue();let Ee=pe.u(M.log2MaxPocLsb);de===5&&(H++,L=0,A=0);let He=L;Ee<A&&A-Ee>=E/2?He=L+E:Ee>A&&Ee-A>E/2&&(He=L-E),ne=He+Ee,re[0]&96&&(L=He,A=Ee);break}if(ne===void 0)return;T.push([Math.max(0,H),ne,C]),C>0&&T[C-1][0]===T[C][0]&&T[C-1][1]>ne&&(W=!0)}if(!W)return;let Z=T.slice().sort((C,S)=>C[0]-S[0]||C[1]-S[1]),Q=new Array(D);Z.forEach(([,,C],S)=>{Q[C]=m[S]});let Y=0;for(let C=0;C<D;C++)Y=Math.max(Y,m[C]-Q[C]);let ee=Q.map((C,S)=>C+Y-m[S]),ie=[];for(let C of ee)ie.length&&ie[ie.length-1][1]===C?ie[ie.length-1][0]++:ie.push([1,C]);let le=new Uint8Array(16+ie.length*8),ge=new DataView(le.buffer);ge.setUint32(0,le.length),le.set([99,116,116,115],4),ge.setUint32(12,ie.length),ie.forEach(([C,S],oe)=>{ge.setUint32(16+oe*8,C),ge.setUint32(20+oe*8,S)});let Re=J(r,o,"mvhd"),Be=J(r,u,"mdhd"),me=J(r,c,"tkhd");if(!Re||!Be||!me)return;let Pt=(C=>t[C.start+C.hdr])(me)===1?ze(r,me.start+me.hdr+28):se(r,me.start+me.hdr+20),ue,Je=J(r,c,"edts");if(!Je&&Y>0){ue=new Uint8Array(36);let C=new DataView(ue.buffer);C.setUint32(0,36),ue.set([101,100,116,115],4),C.setUint32(8,28),ue.set([101,108,115,116],12),C.setUint32(20,1),C.setUint32(24,Pt),C.setUint32(28,Y),C.setUint16(32,1),C.setUint16(34,0)}let Oe=le.length+(ue?.length??0),De=new Uint8Array(t.length+Oe),et=[[f.start+f.size,le]];ue&&et.push([u.start,ue]),et.sort((C,S)=>C[0]-S[0]);let qe=0,Ae=0;for(let[C,S]of et)De.set(t.subarray(qe,C),Ae),Ae+=C-qe,qe=C,De.set(S,Ae),Ae+=S.length;De.set(t.subarray(qe),Ae);let ve=new DataView(De.buffer),dt=(C,S)=>{let oe=C.start+(C.start>=u.start&&ue?ue.length:0);C.hdr===16?ve.setUint32(oe+12,ze(r,C.start+8)+S-0):ve.setUint32(oe,C.size+S)};for(let C of[o,c])dt(C,Oe);for(let C of[u,i,f])dt(C,le.length);if(Je&&Y>0){let C=J(r,Je,"elst");if(C){let S=C.start+C.hdr,oe=t[S]===1,ne=oe?S+8+8:S+8+4;oe?ve.setUint32(ne+4,se(r,ne+4)+Y):ve.setUint32(ne,se(r,ne)+Y)}}if(o.start<Math.min(...B))for(let C of be(r,o.start+o.hdr,o.start+o.size).filter(S=>S.type==="trak")){let S=J(r,J(r,J(r,J(r,C,"mdia"),"minf"),"stbl"),"stco")??J(r,J(r,J(r,J(r,C,"mdia"),"minf"),"stbl"),"co64");if(!S)continue;let ne=(re=>re+(re>=f.start+f.size?le.length:0)+(ue&&re>=u.start?ue.length:0))(S.start+S.hdr),ce=se(r,S.start+S.hdr+4);for(let re=0;re<ce;re++)if(S.type==="stco")ve.setUint32(ne+8+re*4,se(r,S.start+S.hdr+8+re*4)+Oe);else{let de=ne+8+re*8,pe=ze(r,S.start+S.hdr+8+re*8)+Oe;ve.setUint32(de,Math.floor(pe/2**32)),ve.setUint32(de+4,pe>>>0)}}return new Blob([De],{type:s.type||"video/mp4"})}}var Fi=new URL("./models/",location.href).href,te=s=>document.getElementById(s),R={drop:te("drop"),file:te("file"),model:te("model"),size:te("size"),mult:te("mult"),enabled:te("enabled"),compare:te("compare"),genOnly:te("genOnly"),stats:te("stats"),status:te("status"),error:te("error"),stage:te("stage"),view:te("view"),video:te("video"),seek:te("seek"),play:te("play"),rate:te("rate"),loop:te("loop"),volume:te("volume"),full:te("full"),time:te("time")},X=R.video;function kt(){return{...pt,enabled:R.enabled.checked,model:R.model.value,size:R.size.value,compare:R.compare.checked,genOnly:R.genOnly.checked,showStats:R.stats.checked,engine:"wgsl",mult:R.mult.value==="4"?4:2}}var he=new Ye({modelUrl:s=>Fi+s,wasmPaths:""},kt());window.__fgDemo={fg:he,video:X};for(let s of[R.model,R.size,R.mult,R.enabled,R.compare,R.genOnly,R.stats])s.addEventListener("change",()=>{he.apply(kt()),Ce()});var fe=te("split");function Ce(){let s=R.compare.checked&&R.enabled.checked&&!!X.src&&X.videoWidth>0;fe.style.display=s?"block":"none",s&&Object.assign(fe.style,{left:`${X.offsetLeft+he.split*X.offsetWidth}px`,top:`${X.offsetTop}px`,height:`${X.offsetHeight}px`})}fe.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),fe.setPointerCapture(s.pointerId);let e=r=>{let n=X.getBoundingClientRect();he.split=Math.min(1,Math.max(0,(r.clientX-n.left)/Math.max(1,n.width))),Ce(),he.redraw()},t=()=>{fe.removeEventListener("pointermove",e),fe.removeEventListener("pointerup",t),fe.removeEventListener("pointercancel",t)};fe.addEventListener("pointermove",e),fe.addEventListener("pointerup",t),fe.addEventListener("pointercancel",t)});fe.addEventListener("click",s=>s.stopPropagation());function Ze(s){R.error.textContent=s,R.error.hidden=!s}var Qe="",ot=!1;async function ut(s){if(Ze(""),!navigator.gpu){Ze("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F WebGPU \u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\uFF08Chrome / Edge \u306E\u6700\u65B0\u7248\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\uFF09");return}Qe&&URL.revokeObjectURL(Qe),R.drop.querySelector(".name").textContent=s.name,R.status.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026";let e=s;ot=!1;try{let t=await _t(s);t&&(e=t,ot=!0)}catch(t){console.warn("mp4 repair failed",t)}Qe=URL.createObjectURL(e),X.src=Qe,R.stage.hidden=!1,X.isConnected&&await he.attach(X,R.view)}X.addEventListener("loadedmetadata",()=>{R.seek.max=String(X.duration||0),R.status.textContent=`${R.drop.querySelector(".name").textContent}\uFF1A${X.videoWidth}\xD7${X.videoHeight}\u3001${at(X.duration)}${ot?"\uFF08\u30D5\u30EC\u30FC\u30E0\u306E\u8868\u793A\u9806\u306E\u60C5\u5831\u304C\u6B20\u3051\u3066\u3044\u305F\u306E\u3067\u88DC\u3063\u3066\u518D\u751F\u3057\u3066\u3044\u307E\u3059\uFF09":""}`,he.layout(),Ce()});X.addEventListener("error",()=>{let s=X.error;Ze(`\u3053\u306E\u52D5\u753B\u306F\u30D6\u30E9\u30A6\u30B6\u3067\u518D\u751F\u3067\u304D\u307E\u305B\u3093${s?`\uFF08${s.message||`\u30B3\u30FC\u30C9 ${s.code}`}\uFF09`:""}`)});X.addEventListener("play",()=>{R.play.textContent="\u275A\u275A \u505C\u6B62"});X.addEventListener("pause",()=>{R.play.textContent="\u25B6 \u518D\u751F"});X.addEventListener("timeupdate",()=>{ft||(R.seek.value=String(X.currentTime)),R.time.textContent=`${at(X.currentTime)} / ${at(X.duration)}`});var ft=!1;R.seek.addEventListener("input",()=>{ft=!0,X.currentTime=Number(R.seek.value)});R.seek.addEventListener("change",()=>{ft=!1,R.seek.blur()});var lt=()=>{X.paused?X.play().catch(s=>Ze(String(s?.message??s))):X.pause()};R.play.addEventListener("click",()=>{lt(),R.play.blur()});R.rate.addEventListener("change",()=>{X.playbackRate=Number(R.rate.value)});R.loop.addEventListener("change",()=>{X.loop=R.loop.checked});R.volume.addEventListener("input",()=>{X.volume=Number(R.volume.value)});R.full.addEventListener("click",()=>{R.view.requestFullscreen?.()});X.loop=R.loop.checked;X.volume=Number(R.volume.value);X.addEventListener("click",lt);window.addEventListener("resize",()=>{he.layout(),Ce()});new ResizeObserver(()=>{he.layout(),Ce()}).observe(X);document.addEventListener("fullscreenchange",()=>{Object.assign(X.style,document.fullscreenElement?{width:"100%",height:"100%",maxHeight:"none",objectFit:"contain"}:{width:"",height:"",maxHeight:"",objectFit:""}),requestAnimationFrame(()=>{he.layout(),Ce()})});document.addEventListener("keydown",s=>{s.key===" "&&!s.ctrlKey&&!s.metaKey&&!s.altKey&&X.src&&!(s.target instanceof HTMLInputElement||s.target instanceof HTMLSelectElement)&&(s.preventDefault(),lt())});R.file.addEventListener("change",()=>{let s=R.file.files?.[0];s&&ut(s)});R.drop.addEventListener("dragover",s=>{s.preventDefault(),R.drop.classList.add("over")});R.drop.addEventListener("dragleave",()=>R.drop.classList.remove("over"));R.drop.addEventListener("drop",s=>{s.preventDefault(),R.drop.classList.remove("over");let e=s.dataTransfer?.files?.[0];e&&ut(e)});document.addEventListener("dragover",s=>s.preventDefault());document.addEventListener("drop",s=>{if(R.drop.contains(s.target))return;s.preventDefault();let e=s.dataTransfer?.files?.[0];e&&ut(e)});function at(s){if(!Number.isFinite(s))return"--:--";let e=Math.floor(s/60),t=s-e*60;return`${e}:${t.toFixed(2).padStart(5,"0")}`}
