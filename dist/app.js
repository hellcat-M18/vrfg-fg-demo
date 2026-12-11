var gt={enabled:!1,model:"spire_1_6",size:"auto",compare:!1,genOnly:!1,showStats:!0,engine:"wgsl",fp16:!0,gain:1,smooth:0,mult:2},Et={spire_hr_50k:"\u88DC\u9593 SPIRE hr 50k (\u5B9F\u9A13: SPIRE 1.3 \u306E\u672C\u4F53\u3092 \xD70.25 \u3067\u56DE\u3057\u3001\u5165\u53E3\u3068 Refine \u3060\u3051 \xD70.5 \u306E\u8F1D\u5EA6\u3092\u898B\u308B\u300150k\u3001\u5165\u529B\u306F 128 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_s2d_50k:"\u88DC\u9593 s2d+PS 50k (\u5B9F\u9A13: \xD70.25 \u5165\u529B\u3092\u60C5\u5831\u843D\u3061\u306A\u3057\u306E s2d \u5165\u53E3\uFF0B\u5B66\u7FD2\u6E08\u307F PS \u51FA\u53E3\u3067\u5BFE\u79F0\u5316\u300150k \u5B66\u7FD2\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_1_6:"\u88DC\u9593 SPIRE 1.6 (\u6700\u65B0\u30FB\u03B3 16ch\uFF0B\u6587\u8108\u679D\uFF0B\u5168\u6BB5\u306E\u6642\u9593\u65B9\u5411\u5F15\u304D\u7D99\u304E\uFF08\u6BB5\u3054\u3068\u306E\u30B2\u30FC\u30C8\uFF09\uFF0BRefine \u6587\u8108\u3001\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_1_4:"\u88DC\u9593 SPIRE 1.4 (SPIRE 1.3 \uFF0B\u4EFB\u610F\u6642\u523B t \u5BFE\u5FDC\u306E Refine(t)\u30FBPTQ \u6E08\u307F\u3001\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_1_3:"\u88DC\u9593 SPIRE 1.3 (N \u89E3\u50CF\u5EA6\u3092\u8F1D\u5EA6\u5316\uFF0BRefine W8A8\uFF0Bdot4 8bit \u63A8\u8AD6\u3001\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_1_3_extrap:"\u5916\u633F SPIRE 1.3 extrap (\u6848 A curr_only\u30FBt=1.5\u30FB\u9045\u5EF6\u306A\u3057\u30FB1.3 \u672C\u4F53\u3092 0.5\u21921.5 \u8F38\u9001\uFF0BRefine \u518D\u5B66\u7FD2\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_1_3_inv:"\u5916\u633F SPIRE 1.3 \u53CD\u8EE2 (\u88DC\u9593 1.3 \u306E flow \u3092\u53CD\u8EE2\uFF0B\u4E0D\u52D5\u70B9 2 \u56DE\u3067 n \u3092\u5909\u5F62\u30FB\u9045\u5EF6\u306A\u3057\u30FB\u5B66\u7FD2\u306A\u3057\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_b1_luma:"\u88DC\u9593 SPIRE b1 luma (SPIRE 1.3 \u3068\u540C\u4E00\u30E2\u30C7\u30EB\u30FB\u4E92\u63DB ID\u30015 \u6BB5\u30FB\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_b1_nodelta:"\u88DC\u9593 SPIRE b1 \u03B4 \u306A\u3057 (b1 Spring \u304B\u3089 1/4 \u6BB5\u306E \xB13 \u898B\u76F4\u3057 \u03B4 \u3068 post_gamma \u3092\u5916\u3057\u3066\u7D04 17% \u901F\u304F\u3001\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FBSpring \u3067\u5B66\u7FD2 \u5168\u4F53 64\xD725k\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_b1_spring:"\u88DC\u9593 SPIRE b1 Spring (\u5927\u304D\u306A\u52D5\u304D\uFF1A\u753B\u9762\u5168\u4F53 256px \u307E\u3067\u30015 \u6BB5\u30FBLK \u306A\u3057\u30FB\u7C97\u3044 3 \u6BB5\u306F\u76F8\u95A2\u3060\u3051\u3092\u8AAD\u3080 \u03B3\u30FBSpring \u3067\u5B66\u7FD2 100k\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001\u5165\u529B\u306F 64 \u306E\u500D\u6570\u3001WGSL \u306E\u307F)",spire_pass4_ps2_s2d:"\u88DC\u9593 SPIRE pass4\uFF0Bps2\uFF0BS2D (\u6700\u65B0\u30FBpass4\uFF0Bps2 \u306E\u4E0A\u306B 1.2 \u306E S2D Refine \u3092 2 \u6BB5\u76EE\u306B\u5F8C\u304B\u3089 50k\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_pass4_ps2:"\u88DC\u9593 SPIRE pass4\uFF0Bps2 (1.0 \u306E\u672C\u4F53\uFF0B\u6BB5\u306E\u9593\u306E\u7279\u5FB4 4ch\uFF0B\u5B66\u7FD2\u3057\u305F\u62E1\u5927 PixelShuffle 2\xD72\u30FBW8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001100k\u3001WGSL \u306E\u307F)",spire_1_2:"\u88DC\u9593 SPIRE 1.2 (g8h4\uFF0BS2D Refine 12ch flow_mask\u30FB\u51688bit W8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u300150k\u3001WGSL \u306E\u307F)",spire_1_1:"\u88DC\u9593 SPIRE 1.1 (g8h4\uFF0B2\u6BB5Refine [4,8] flow_mask\u30FB\u51688bit W8A8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_postg_w8a8:"\u88DC\u9593 SPIRE post_gamma W8A8 (\u51688bit QAT\uFF0Bsnorm8\uFF0Bpost_gamma\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_g8h4_w8a8:"\u88DC\u9593 SPIRE g8h4 W8A8 (\u8D85\u8EFD\u91CF \u221264% MAC\u30FB7.9k\u91CD\u307F\u30FB\u51688bit QAT\uFF0Bsnorm8\uFF0Btemporal\uFF0B\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire_postg:"\u88DC\u9593 SPIRE post_gamma (fp32\u30FB\u03B4\u5F8C\u03B31\u56DE\u4ED5\u4E0A\u3052\uFF0Btemporal\uFF0B\u6B62\u307E\u3063\u305F\u7B87\u6240\u306E\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",spire:"\u88DC\u9593 SPIRE (temporal\u30FB\u5171\u6709\u30D4\u30E9\u30DF\u30C3\u30C9\uFF0B\u6B62\u307E\u3063\u305F\u7B87\u6240\u306E\u898F\u5247 \u03C4=0.01\u3001WGSL \u306E\u307F)",vi_disrule:"\u88DC\u9593 VRFG i_dis\uFF0B\u6B62\u307E\u3063\u305F\u7B87\u6240\u306E\u898F\u5247 (\u524D\u5F8C\u3067\u8272\u304C\u307B\u307C\u540C\u3058\u753B\u7D20\u306F\u30EF\u30FC\u30D7\u3057\u306A\u3044\u5E73\u5747\u3001\u03C4=0.01\u3001WGSL \u306E\u307F)",vi_disfine:"\u88DC\u9593 VRFG i_dis_fine (\u30D6\u30ED\u30C3\u30AF\u30DE\u30C3\u30C1\u30F3\u30B0\u306E\u4EE3\u308F\u308A\u306B DIS \u3092 1/2 \u306E\u6BB5\u307E\u3067\uFF0B\u5C0F\u578BNN\u3001\u88DC\u6B63\u6BB5\u306A\u3057\u3001WGSL \u306E\u307F)",vi_dis:"\u88DC\u9593 VRFG i_dis (\u30D6\u30ED\u30C3\u30AF\u30DE\u30C3\u30C1\u30F3\u30B0\u306E\u4EE3\u308F\u308A\u306B DIS\uFF08OpenCV \u306E ULTRAFAST \u76F8\u5F53\uFF09\uFF0B\u5C0F\u578BNN\u3001\u88DC\u6B63\u6BB5\u306A\u3057\u3001WGSL \u306E\u307F)",vi_light:"\u88DC\u9593 VRFG i_refine_light_ov (\u5B57\u5E55\u30FBUI \u306E\u91CD\u306D\u5408\u308F\u305B\u3067\u5B66\u7FD2\u3001\u88DC\u6B63\u6BB5\u3092 1\xD71 \u3067\u8EFD\u91CF\u5316\u3001WGSL \u306E\u307F)",vi_refine:"\u88DC\u9593 VRFG i_refine_bi (\u53CC\u65B9\u5411\u30FBcost volume\u30FB\u30D5\u30EB\u89E3\u50CF\u5EA6\u306E\u88DC\u6B63\u6BB5\u30FB\u8272\u306E\u88DC\u6B63\u3001LPIPS \u3067 RIFE lite \u8D85\u3048\u3001WGSL \u306E\u307F)",vi_shuffle:"\u88DC\u9593 VRFG i_shuffle (i_core \u306E\u62E1\u5927\u3092\u30D4\u30AF\u30BB\u30EB\u30B7\u30E3\u30C3\u30D5\u30EB\u306B\u3001LPIPS \u6539\u5584\u3001WGSL \u306E\u307F)",vi_core:"\u88DC\u9593 VRFG i_core (\u534A\u30D5\u30EC\u30FC\u30E0\u9045\u5EF6\u3001\u30D6\u30ED\u30C3\u30AF\u30DE\u30C3\u30C1\u30F3\u30B0\uFF0B\u5C0F\u578BNN\u3001WGSL \u306E\u307F)",rife_v425lite:"\u88DC\u9593 RIFE 4.25 lite (\u534A\u30D5\u30EC\u30FC\u30E0\u9045\u5EF6)",rife_v425:"\u88DC\u9593 RIFE 4.25 (\u534A\u30D5\u30EC\u30FC\u30E0\u9045\u5EF6)",fg_ncorr:"n_corr: cost volume (6.2 GMAC, val \u6700\u826F)",fg_nratio:"n_ratio: \u52D5\u304D\u3092\u5927\u80C6\u306B (\u8868\u793A\u4E0A\u306E\u4F4D\u7F6E\u306E\u640D\u5931)",fg_nb:"n_base: s2d8\u30FB\u5207\u308A\u51FA\u3057448 (\u6BD4\u8F03\u7528)",fg_c:"C (\u65E7\u57FA\u6E96, 5.0 GMAC@540p)",fg_s2d8:"s2d8 (\u65E7, \u5165\u53E3\u3092\u8EFD\u91CF\u5316)"};function ht(s){return(Et[s]??s).split(" (")[0].replace(/^(?:補間|外挿)\s+/,"")}function st(s,t){return s!=="auto"?s.split("x").map(Number):t>0&&t<=400?[640,352]:[960,544]}function mt(s){return s==="spire_hr_50k"?128:s==="spire_s2d_50k"||s==="spire_1_6"||s==="spire_1_4"||s==="spire_1_3"||s==="spire_1_3_extrap"||s==="spire_1_3_inv"||s==="spire_b1_luma"||s==="spire_b1_spring"||s==="spire_b1_nodelta"?64:32}function xt(s,t,i,r=32){let[a,n]=st(s,i);if(!(t>0&&i>0))return[a,n];let c=t/i,f=Math.sqrt(a*n*c),e=Math.sqrt(a*n/c),u=Math.min(1,t/f,i/e);f*=u,e*=u;let o=(d,p)=>Math.max(2*r,Math.min(Math.round(d/r),Math.floor(p/r))*r);return[o(f,Math.max(t,2*r)),o(e,Math.max(i,2*r))]}async function nt(){if(!("gpu"in navigator))throw new Error("WebGPU is not available in this browser");let s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s)throw new Error("No WebGPU adapter");let i=["shader-f16","timestamp-query","float32-filterable","subgroups"].filter(a=>s.features.has(a));return{device:await s.requestDevice({requiredFeatures:i,requiredLimits:{maxStorageBufferBindingSize:s.limits.maxStorageBufferBindingSize,maxBufferSize:s.limits.maxBufferSize,maxTextureDimension2D:s.limits.maxTextureDimension2D,maxStorageBuffersPerShaderStage:Math.min(16,s.limits.maxStorageBuffersPerShaderStage)}}),adapterInfo:s.info,f16:i.includes("shader-f16"),timestamps:i.includes("timestamp-query")}}var wt=()=>{throw new Error("onnxruntime-web is not bundled in the web demo")},Te={create:wt},ve={fromGpuBuffer:wt},we={wasm:{},webgpu:{}};function ke(s){let t=[],i=r=>{typeof r=="string"&&t.push(r)};Array.isArray(s.in)?s.in.forEach(i):i(s.in),i(s.a),s.op!=="conv"&&s.op!=="deconv"&&i(s.b);for(let r of[s.base,s.init,s.flow,s.fwd,s.bwd,s.res,s.prev,s.fp,s.fn,s.logits,s.corr2,s.corr2_st,s.fdiff,s.fdiff_st,s.flows,s.px,s.mid,s.mask,s.ref,s.d_up,s.d_pr,s.d])i(r);return t}function Pe(s){let t=s.out?[s.out]:[];s.op==="bimatch"&&s.cost&&t.push(s.cost);for(let i of["out_fn","out_conf","out_fdiff","out_p","out_st","out_flows","out_mid","out_flow","out_mask"]){let r=s[i];typeof r=="string"&&t.push(r)}return t}var _e=s=>{let t=String(Math.fround(s));return/[.eE]/.test(t)?t:`${t}.0`},Ie=class{constructor(t=()=>"f32"){this.stOf=t}stOf;bufs=[];decl=[];names=new Map;types=new Map;in(t){return this.bind(t,"read")}out(t){return this.bind(t,"read_write")}rd(t,i){let r=this.types.get(t);if(r==="snorm8"||r==="i8")throw new Error("Src.rd: packed tensor");let a=this.names.get(t);return r==="f16"?`f32(${a}[${i}])`:`${a}[${i}]`}wr(t,i,r){let a=this.types.get(t);if(a==="snorm8"||a==="i8")throw new Error("Src.wr: packed tensor");let n=this.names.get(t);return a==="f16"?`${n}[${i}] = f16(${r});`:`${n}[${i}] = ${r};`}hasF16(){for(let t of this.types.values())if(t==="f16")return!0;return!1}bind(t,i){let r=this.names.get(t);if(!r){r=`b${this.bufs.length}`;let a=this.stOf(t);if(a==="snorm8"||a==="i8")throw new Error("Src.bind: packed tensor");this.decl.push(`@group(0) @binding(${this.bufs.length}) var<storage, ${i}> ${r}: array<${a}>;`),this.bufs.push(t),this.names.set(t,r),this.types.set(t,a)}return r}};function Ye(s,t,i,r,a,n,c,f,e=u=>u){t.in(i);let u=(o,d)=>e(t.rd(i,`base + ${o} * ${r}u + ${d}`));return`
fn ${s}(x: u32, y: u32, c: u32) -> f32 {
  let sx = max((f32(x) + 0.5) * ${r}.0 / ${n}.0 - 0.5, 0.0);
  let sy = max((f32(y) + 0.5) * ${a}.0 / ${c}.0 - 0.5, 0.0);
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, ${r-1}u); let y1 = min(y0 + 1u, ${a-1}u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * ${r*a}u;
  return mix(mix(${u("y0","x0")}, ${u("y0","x1")}, tx), mix(${u("y1","x0")}, ${u("y1","x1")}, tx), ty) * ${_e(f)};
}`}function ot(s,t,i,r,a=()=>"f32"){let n=s.ops,c=new Map,f=new Map;n.forEach((b,U)=>{for(let v of Pe(b))c.set(v,U);for(let v of ke(b))f.has(v)||f.set(v,[]),f.get(v).push(U)});let e=b=>f.get(b)??[],u=b=>{let U=s.tensors[b];return{c:U.c,s:U.s,w:i/U.s,h:r/U.s}},o=new Set,d=b=>b!==void 0&&!o.has(b),p=(b,U)=>b.op==="conv"&&Array.isArray(b.in)&&b.in.length===1&&b.in[0]===U&&b.k===1&&b.s===1&&b.p===0&&b.cin===3&&b.cout===1&&(!b.act||b.act==="none")&&!b.res,y=(b,U,v)=>b.op==="pool"&&b.in===U&&b.r===v&&(b.mul??1)===1,k=(b,U)=>`${_e(t[b.b])} + ${U}.x * ${_e(t[b.w])} + ${U}.y * ${_e(t[b.w+1])} + ${U}.z * ${_e(t[b.w+2])}`,_=[],$=b=>{if(b===void 0||n[b].op!=="midflow")return;let U=n[b],v=c.get(U.fwd),P=c.get(U.bwd);if(v===void 0||P===void 0||n[v].op!=="resize"||n[P].op!=="resize")return;let T=u(U.fwd),G=u(U.out);if(T.c!==2||G.c!==4||T.w!==G.w||T.h!==G.h||u(U.bwd).w!==G.w)return;let E=n[v].in,M=n[P].in,z=u(E),B=u(M);if(!(z.c!==2||B.c!==2))return{m:b,rf:v,rb:P,fs:E,bs:M,w:G.w,h:G.h,fns:W=>Ye("upF",W,E,z.w,z.h,G.w,G.h,n[v].mul??1)+Ye("upB",W,M,B.w,B.h,G.w,G.h,n[P].mul??1),expr:`let fv = vec2f(upF(x, y, 0u), upF(x, y, 1u));
  let bv = vec2f(upB(x, y, 0u), upB(x, y, 1u));
  let m = 0.25 * (bv - fv);`}};for(let b of Object.keys(s.tensors)){if(c.has(b))continue;let U=u(b);if(U.c!==3||U.s!==1||i%32||r%32)continue;let v=e(b).filter(E=>d(E)&&p(n[E],b)),P=e(b).filter(E=>d(E)&&y(n[E],b,4)),T=v.map(E=>{let M=[],z=n[E].out;for(;M.length<5;){let B=e(z).find(W=>d(W)&&y(n[W],z,2));if(B===void 0)break;M.push(B),z=n[B].out}return M}),G=[...v,...T.flat(),...P];G.length<2||(G.forEach(E=>o.add(E)),_.push({ops:G,reads:[b],label:"front",kernels:E=>{let M=new Ie(a);M.in(b);let z=i*r,B=T.filter(h=>h.length).length,W=B,X="",I=0,N=[[],[],[],[],[],[]];v.forEach((h,m)=>{let x=n[h];X+=`
  var c${m}: array<f32, 4>;
  for (var q = 0u; q < 4u; q++) { c${m}[q] = ${k(x,"px[q]")}; }`,E.has(x.out)&&(M.out(x.out),X+=`
  for (var q = 0u; q < 4u; q++) { ${M.wr(x.out,`(y0 + q / 2u) * ${i}u + x0 + q % 2u`,`c${m}[q]`)} }`);let F=T[m];if(!F.length)return;let j=I++,C=n[F[0]].out;E.has(C)&&M.out(C),X+=`
  { let v = (((c${m}[0] + c${m}[1]) + c${m}[2]) + c${m}[3]) / 4.0;
    sh[${j*256}u + li] = v;${E.has(C)?`
    ${M.wr(C,`(wid.y * 16u + lid.y) * ${i/2}u + wid.x * 16u + lid.x`,"v")}`:""} }`;for(let Q=2;Q<=F.length;Q++){let q=32>>Q,L=n[F[Q-1]].out;E.has(L)&&M.out(L),N[Q].push(`
    if (on) {
      let b = ${j*256}u + (2u * lid.y) * ${2*q}u + 2u * lid.x;
      v${j} = (((sh[b] + sh[b + 1u]) + sh[b + ${2*q}u]) + sh[b + ${2*q+1}u]) / 4.0;${E.has(L)?`
      ${M.wr(L,`(wid.y * ${q}u + lid.y) * ${i>>Q}u + wid.x * ${q}u + lid.x`,`v${j}`)}`:""}
    }`),N[Q].push(`
    if (on) { sh[${j*256}u + lid.y * ${q}u + lid.x] = v${j}; }`)}});for(let h=2;h<=5;h++){if(!N[h].length)continue;let m=32>>h,x=N[h].filter((j,C)=>C%2===0),F=N[h].filter((j,C)=>C%2===1);X+=`
  workgroupBarrier();
  {
    let on = lid.x < ${m}u && lid.y < ${m}u;
    ${Array.from({length:B},(j,C)=>`var v${C} = 0.0;`).join(" ")}
    ${x.join("")}
    workgroupBarrier();
    ${F.join("")}
  }`}if(P.length){let h=P.filter(m=>E.has(n[m].out)).map(m=>{let x=n[m].out;return M.out(x),x});X+=`
  for (var c = 0u; c < 3u; c++) { sh[(${W}u + c) * 256u + li] = ((px[0][c] + px[1][c]) + px[2][c]) + px[3][c]; }
  workgroupBarrier();
  if (lid.x < 8u && lid.y < 8u) {
    let b = (2u * lid.y) * 16u + 2u * lid.x;
    let oi = (wid.y * 8u + lid.y) * ${i/4}u + wid.x * 8u + lid.x;
    for (var c = 0u; c < 3u; c++) {
      let sb = (${W}u + c) * 256u + b;
      let v = (((sh[sb] + sh[sb + 1u]) + sh[sb + 16u]) + sh[sb + 17u]) / 16.0;
      ${h.map(m=>M.wr(m,`c * ${z/16}u + oi`,"v")).join(" ")}
    }
  }`}let A=Math.max(1,B+(P.length?3:0));return[{code:(M.hasF16()?`enable f16;
`:"")+`
${M.decl.join(`
`)}
var<workgroup> sh: array<f32, ${256*A}>;
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 16u + lid.x;
  let x0 = wid.x * 32u + lid.x * 2u; let y0 = wid.y * 32u + lid.y * 2u;
  var px: array<vec3f, 4>;
  for (var q = 0u; q < 4u; q++) {
    let i = (y0 + q / 2u) * ${i}u + x0 + q % 2u;
    px[q] = vec3f(${M.rd(b,"i")}, ${M.rd(b,`${z}u + i`)}, ${M.rd(b,`${2*z}u + i`)});
  }${X}
}`,bufs:M.bufs,wg:[i/32,r/32,1]}]}}))}for(let[b,U]of n.entries()){if(U.op!=="midflow"||o.has(b))continue;let v=$(b);if(!v||!d(v.rf)||!d(v.rb)||v.w%16||v.h%16)continue;let{w:P,h:T}=v,G=U.fwd,E=U.bwd,M=U.out,z=e(G).filter(A=>d(A)&&y(n[A],G,4)),B=e(E).filter(A=>d(A)&&y(n[A],E,4)),W=e(M).filter(A=>{let D=n[A];if(!d(A)||D.op!=="warp"||D.flow!==M||D.fc!==0&&D.fc!==2)return!1;let h=u(D.in);return h.c===3&&h.w===P&&h.h===T}),X=W.map(A=>e(n[A].out).filter(D=>d(D)&&p(n[D],n[A].out))),I=W.map(A=>e(n[A].out).filter(D=>d(D)&&y(n[D],n[A].out,4))),N=[v.rf,v.rb,b,...z,...B,...W,...X.flat(),...I.flat()];N.forEach(A=>o.add(A)),_.push({ops:N,reads:[v.fs,v.bs,...W.map(A=>n[A].in)],label:"mid",kernels:A=>{let D=new Ie(a),h=P*T,m=v.fns(D),x=v.expr,F=[],j=q=>{let L=n[q].out;return A.has(L)&&D.out(L),A.has(L)?L:void 0};A.has(G)&&(D.out(G),x+=`
  ${D.wr(G,"i","fv.x")} ${D.wr(G,`${h}u + i`,"fv.y")}`),A.has(E)&&(D.out(E),x+=`
  ${D.wr(E,"i","bv.x")} ${D.wr(E,`${h}u + i`,"bv.y")}`),A.has(M)&&(D.out(M),x+=`
  ${D.wr(M,"i","m.x")} ${D.wr(M,`${h}u + i`,"m.y")} ${D.wr(M,`${2*h}u + i`,"-m.x")} ${D.wr(M,`${3*h}u + i`,"-m.y")}`);for(let q of z)for(let L=0;L<2;L++)F.push([`fv[${L}]`,j(q),L]);for(let q of B)for(let L=0;L<2;L++)F.push([`bv[${L}]`,j(q),L]);W.forEach((q,L)=>{let H=n[q];D.in(H.in);let K=H.fc===0?"":"-";x+=`
  var w${L}: vec3f;
  {
    let sx = clamp(f32(x) + ${K}m.x, 0.0, ${P-1}.0);
    let sy = clamp(f32(y) + ${K}m.y, 0.0, ${T-1}.0);
    let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
    let x1 = min(x0 + 1u, ${P-1}u); let y1 = min(y0 + 1u, ${T-1}u);
    let tx = sx - f32(x0); let ty = sy - f32(y0);
    for (var c = 0u; c < 3u; c++) {
      let base = c * ${h}u;
      w${L}[c] = mix(mix(${D.rd(H.in,"base + y0 * "+P+"u + x0")}, ${D.rd(H.in,"base + y0 * "+P+"u + x1")}, tx),
                     mix(${D.rd(H.in,"base + y1 * "+P+"u + x0")}, ${D.rd(H.in,"base + y1 * "+P+"u + x1")}, tx), ty);
    }
  }`,A.has(H.out)&&(D.out(H.out),x+=`
  ${D.wr(H.out,"i",`w${L}.x`)} ${D.wr(H.out,`${h}u + i`,`w${L}.y`)} ${D.wr(H.out,`${2*h}u + i`,`w${L}.z`)}`);for(let S of X[L])A.has(n[S].out)&&(D.out(n[S].out),x+=`
  ${D.wr(n[S].out,"i",k(n[S],`w${L}`))}`);for(let S of I[L])for(let J=0;J<3;J++)F.push([`w${L}[${J}]`,j(S),J])});let C=F.filter(q=>q[1]);return C.length&&(x+=`
  ${C.map(([q],L)=>`sh[${L*256}u + li] = ${q};`).join(`
  `)}
  workgroupBarrier();
  for (var t = li; t < ${16*C.length}u; t += 256u) {
    let ch = t / 16u; let o = t % 16u; let ox = o % 4u; let oy = o / 4u;
    var s = 0.0;
    for (var j = 0u; j < 4u; j++) { for (var q = 0u; q < 4u; q++) { s += sh[ch * 256u + (oy * 4u + j) * 16u + ox * 4u + q]; } }
    let v = s / 16.0;
    let oi = (wid.y * 4u + oy) * ${P/4}u + wid.x * 4u + ox;
    ${C.map(([,q,L],H)=>`${H?"else ":""}if (ch == ${H}u) { ${D.wr(q,`${L*(h/16)}u + oi`,"v")} }`).join(`
    `)}
  }`),[{code:(D.hasF16()?`enable f16;
`:"")+`
${D.decl.join(`
`)}
${C.length?`var<workgroup> sh: array<f32, ${256*C.length}>;`:""}
${m}
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 16u + lid.x;
  let x = wid.x * 16u + lid.x; let y = wid.y * 16u + lid.y;
  let i = y * ${P}u + x;
  ${x}
}`,bufs:D.bufs,wg:[P/16,T/16,1]}]}})}for(let[b,U]of n.entries()){if(U.op!=="add"||o.has(b))continue;let v=U.b,P=[U.a,v].map(h=>{let m=c.get(h);if(!d(m)||n[m].op!=="resize"||e(h).length!==1)return;let x=c.get(n[m].in);if(!(!d(x)||n[x].op!=="slice"||e(n[m].in).length!==1))return{rr:m,sl:x}}),T=P[1]?1:P[0]?0:-1;if(T<0)continue;let{rr:G,sl:E}=P[T],M=T===1?U.a:v,z=n[E].in,B=u(U.out),W=u(z),X=u(n[E].out);if(u(M).w!==B.w||u(M).c!==X.c||B.w%16||B.h%16)continue;let I=$(c.get(M)),N=!!I&&B.c===4&&B.w===I.w&&B.h===I.h,A=[];for(let h of e(z)){if(!d(h)||h===E||n[h].op!=="slice"||u(n[h].out).c!==1)continue;let m=e(n[h].out);if(m.length!==1||!d(m[0])||n[m[0]].op!=="sigmoid")continue;let x=e(n[m[0]].out);if(x.length!==1||!d(x[0])||n[x[0]].op!=="resize")continue;let F=u(n[x[0]].out);if(!(F.w!==B.w||F.h!==B.h)){A=[h,m[0],x[0]];break}}let D=[E,G,b,...A];D.forEach(h=>o.add(h)),_.push({ops:D,reads:[z,...N?[I.fs,I.bs]:[M]],label:"tail",kernels:h=>{let m=new Ie(a),x=B.w*B.h;m.in(z);let F=n[E],j=Ye("upH",m,z,W.w,W.h,B.w,B.h,n[G].mul??1,q=>`(${q} * ${_e(F.mul??1)})`),C="";if(N?(j+=I.fns(m),C+=I.expr+`
  let dv = array<f32, 4>(m.x, m.y, -m.x, -m.y);`):(m.in(M),C+=`
  var dv: array<f32, ${X.c}>;
  for (var c = 0u; c < ${X.c}u; c++) { dv[c] = ${m.rd(M,`c * ${x}u + i`)}; }`),h.has(U.out)){m.out(U.out);let q=T===1?"dv[c] + r":"r + dv[c]";C+=`
  for (var c = 0u; c < ${X.c}u; c++) { let r = upH(x, y, ${F.c0??0}u + c); ${m.wr(U.out,`c * ${x}u + i`,q)} }`}if(A.length&&h.has(n[A[2]].out)){let q=n[A[0]];j+=Ye("upM",m,z,W.w,W.h,B.w,B.h,n[A[2]].mul??1,L=>`(1.0 / (1.0 + exp(-(${L} * ${_e(q.mul??1)}))))`),m.out(n[A[2]].out),C+=`
  ${m.wr(n[A[2]].out,"i",`upM(x, y, ${q.c0??0}u)`)}`}return[{code:(m.hasF16()?`enable f16;
`:"")+`
${m.decl.join(`
`)}
${j}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = gid.x; let y = gid.y;
  let i = y * ${B.w}u + x;
  ${C}
}`,bufs:m.bufs,wg:[B.w/16,B.h/16,1]}]}})}return _}async function $t(s){let[t,i]=await Promise.all([fetch(`${s}.json`),fetch(`${s}.bin`)]);if(!t.ok||!i.ok)throw new Error(`${s}.json/.bin \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093 (npm run fg-models)`);let r=await t.json(),a=new Float32Array(await i.arrayBuffer());if(r.format!=="vrfg-ir/1"||a.length!==r.weightCount)throw new Error(`invalid model ${s}`);return{ir:r,weights:a}}var fe=8;function g(s,t,i,r){return`@group(0) @binding(${s}) var<storage, ${t}> ${r}: array<${i==="snorm8"||i==="i8"?"u32":i}>;`}function l(s,t){if(s==="snorm8"||s==="i8")throw new Error("sread: packed tensor");return s==="f16"?`f32(${t})`:t}function w(s,t,i){if(s==="snorm8"||s==="i8")throw new Error("swrite: packed tensor");return s==="f16"?`${t} = f16(${i});`:`${t} = ${i};`}function O(s){return s?`enable f16;
`:""}function Bt(s){let t=new Float32Array([s]),i=new Uint32Array(t.buffer)[0],r=i>>>16&32768,a=i>>>23&255,n=i&8388607;if(a===255)return r|31744|(n?512:0);if(a>142)return r|31744;if(a<103)return r;if(a<113){let f=n|8388608,e=126-a,u=f>>>e;return f&1<<e-1&&u++,r|u}let c=a-112<<10|n>>>13;return((n&8191)>4096||(n&8191)===4096&&c&1)&&c++,r|c}function Gt(s,t,i,r){return r>=8?[4,Math.min(4,i)]:i>=32&&s*t>=8e3?[2,2]:i<=4?[1,1]:[1,Math.min(2,i)]}function Ge(s,t,i){return t==="lrelu"?`${s} = max(${s}, ${s} * ${i.toFixed(6)});`:t==="tanh_snorm8"?`${s} = round(clamp(tanh(clamp(${s}, vec4f(-20.0), vec4f(20.0))), vec4f(-1.0), vec4f(1.0)) * 127.0) / 127.0;`:""}function ze(s,t,i="r",r=""){return s==="snorm8"?`if (c0 < d.cout) { o[${r}(c0 >> 2u) * plane + pi] = pack4x8snorm(${i}); }`:s==="i8"?`if (c0 < d.cout) { o[${r}(c0 >> 2u) * plane + pi] = pack4x8snorm(${i} * ${(1/(t*127)).toExponential(8)}); }`:`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { ${w(s,`o[${r}(c0 + j) * plane + pi]`,`${i}[j]`)} } }`}function zt(s,t,i,r,a,n,c=[],f="f32",e="f32",u=0,o=1,d=[]){let p=t.reduce((G,E)=>G+E,0),y=G=>c[G]??"f32",k=t.map((G,E)=>g(3+E,"read",y(E),`in${E}`)).join(`
`),_=Array.from({length:i},(G,E)=>E),$="",b=0;t.forEach((G,E)=>{let M=`(c - ${b}u)`,z=y(E),B=o>1&&(d[E]??1)>1?`bi * ${z==="snorm8"||z==="i8"?Math.ceil(G/4):G}u * planeIn + `:"",W=z==="snorm8"||z==="i8"?`unpack4x8snorm(in${E}[${B}(${M} >> 2u) * planeIn + idx])[${M} & 3u]`:l(z,`in${E}[${B}${M} * planeIn + idx]`);$+=`${E?" else ":""}if (c < ${b+G}u) { v = ${W}; }`,b+=G});let U=Ge("r",r,a),v=c.some(G=>G==="f16")||f==="f16"||e==="f16",P=e==="snorm8"||e==="i8"?"d.cout4 * plane":"d.cout * plane",T=o>1?"obase + ":"";return`${O(v)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${k}
${n?g(3+s,"read",f,"rs"):""}
${g(3+s+(n?1:0),"read_write",e,"o")}
var<workgroup> sh: array<vec4f, 100>;
fn readCh(c: u32, idx: u32, planeIn: u32${o>1?", bi: u32":""}) -> f32 {
  if (c >= ${p}u) { return 0.0; }
  var v = 0.0;
  ${$}
  return v;
}
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  ${o>1?`let zG = (d.cout4 + ${i-1}u) / ${i}u; let bi = wid.z / zG; let og = (wid.z % zG) * ${i}u;`:`let og = wid.z * ${i}u;`}
  if (og >= d.cout4) { return; }
  let bx = i32(wid.x * 8u) - 1; let by = i32(wid.y * 8u) - 1;
  let planeIn = d.inW * d.inH;
  ${_.map(G=>`var a${G} = b[og + ${G}u];`).join(" ")}
  for (var cb = 0u; cb < ${p}u; cb += 4u) {
    for (var t = li; t < 100u; t += 64u) {
      let gx = bx + i32(t % 10u); let gy = by + i32(t / 10u);
      var v = vec4f(0.0);
      if (gx >= 0 && gx < i32(d.inW) && gy >= 0 && gy < i32(d.inH)) {
        let idx = u32(gy) * d.inW + u32(gx);
        ${o>1?"v = vec4f(readCh(cb, idx, planeIn, bi), readCh(cb + 1u, idx, planeIn, bi), readCh(cb + 2u, idx, planeIn, bi), readCh(cb + 3u, idx, planeIn, bi));":"v = vec4f(readCh(cb, idx, planeIn), readCh(cb + 1u, idx, planeIn), readCh(cb + 2u, idx, planeIn), readCh(cb + 3u, idx, planeIn));"}
      }
      sh[t] = v;
    }
    workgroupBarrier();
    let base = (lid.y * 10u + lid.x);
    for (var ky = 0u; ky < 3u; ky++) {
      for (var kx = 0u; kx < 3u; kx++) {
        let s = sh[base + ky * 10u + kx];
        let tap = ky * 3u + kx;
        ${_.map(G=>`{ let wb = (og + ${G}u) * ${p*9}u + cb * 9u + tap;
          a${G} += s.x * w[wb];
          if (cb + 1u < ${p}u) { a${G} += s.y * w[wb + 9u]; }
          if (cb + 2u < ${p}u) { a${G} += s.z * w[wb + 18u]; }
          if (cb + 3u < ${p}u) { a${G} += s.w * w[wb + 27u]; } }`).join(`
        `)}
      }
    }
    workgroupBarrier();
  }
  if (ox >= d.outW || oy >= d.outH) { return; }
  let plane = d.outW * d.outH; let pi = oy * d.outW + ox;
  ${o>1?`let obase = bi * ${P};`:""}
  ${_.map(G=>`{ var r = a${G}; let c0 = (og + ${G}u) * 4u;
    ${n?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${l(f,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${U}
    ${ze(e,u,"r",T)} }`).join(`
  `)}
}`}function Mt(s,t,i,r,a,n,c,f,e=.1,u=!1,o=[],d="f32",p="f32",y=0,k=1,_=[]){let $=t.reduce((I,N)=>I+N,0),b=I=>o[I]??"f32",U=t.map((I,N)=>g(3+N,"read",b(N),`in${N}`)).join(`
`),v=Array.from({length:n},(I,N)=>N),P=Array.from({length:f},(I,N)=>N),T=v.flatMap(I=>P.map(N=>`var a${I}_${N} = b[og + ${I}u];`)).join(`
  `),G="",E=0;for(let I=0;I<s;I++){let N=b(I),A=k>1&&(_[I]??1)>1?`bi * ${N==="snorm8"||N==="i8"?Math.ceil(t[I]/4):t[I]}u * planeIn + `:"";if(i===1&&r===1&&a===0){let D=N==="snorm8"||N==="i8"?`unpack4x8snorm(in${I}[${A}(ci >> 2u) * planeIn + oy * d.inW + ix])[ci & 3u]`:l(N,`in${I}[row + ix]`);G+=`
  for (var ci = 0u; ci < ${t[I]}u; ci++) {
    let row = ${A}ci * planeIn + oy * d.inW;
    let wi = ${E}u + ci;
    ${v.map(h=>`let w${h} = w[(og + ${h}u) * ${$}u + wi];`).join(" ")}
    ${P.map(h=>`{ let ix = ox0 + ${h}u; if (ix < d.inW) { let v = ${D}; ${v.map(m=>`a${m}_${h} += v * w${m};`).join(" ")} } }`).join(`
    `)}
  }`}else{let D=N==="snorm8"||N==="i8"?`unpack4x8snorm(in${I}[${A}(ci >> 2u) * planeIn + u32(iy) * d.inW + u32(ix)])[ci & 3u]`:l(N,`in${I}[row + u32(ix)]`);G+=`
  for (var ci = 0u; ci < ${t[I]}u; ci++) {
    let base = ${A}ci * planeIn;
    for (var ky = 0u; ky < ${i}u; ky++) {
      let iy = i32(oy * ${r}u + ky) - ${a};
      if (iy < 0 || iy >= i32(d.inH)) { continue; }
      let row = base + u32(iy) * d.inW;
      for (var kx = 0u; kx < ${i}u; kx++) {
        let wi = (${E}u + ci) * ${i*i}u + ky * ${i}u + kx;
        ${v.map(h=>`let w${h} = w[(og + ${h}u) * ${$*i*i}u + wi];`).join(" ")}
        ${P.map(h=>`{ let ix = i32((ox0 + ${h}u) * ${r}u + kx) - ${a};
          if (ix >= 0 && ix < i32(d.inW)) { let v = ${D}; ${v.map(m=>`a${m}_${h} += v * w${m};`).join(" ")} } }`).join(`
        `)}
      }
    }
  }`}E+=t[I]}let M=Ge("r",c,e),z=p==="snorm8"||p==="i8"?"d.cout4 * plane":"d.cout * plane",B=k>1?"obase + ":"",W=P.map(I=>`
  if (ox0 + ${I}u < d.outW) {
    ${v.map(N=>`{ var r = a${N}_${I}; let c0 = (og + ${N}u) * 4u; let pi = oy * d.outW + ox0 + ${I}u;
      ${u?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${l(d,"rs[(c0 + j) * plane + pi]")}; } }`:""}
      ${M}
      ${ze(p,y,"r",B)} }`).join(`
    `)}
  }`).join(""),X=o.some(I=>I==="f16")||d==="f16"||p==="f16";return`${O(X)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${U}
${u?g(3+s,"read",d,"rs"):""}
${g(3+s+(u?1:0),"read_write",p,"o")}
@compute @workgroup_size(${fe}, ${fe})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let ox0 = gid.x * ${f}u; let oy = gid.y;
  if (ox0 >= d.outW || oy >= d.outH) { return; }
  ${k>1?`let zG = (d.cout4 + ${n-1}u) / ${n}u; let bi = gid.z / zG; let og = (gid.z % zG) * ${n}u;`:`let og = gid.z * ${n}u;`}
  if (og >= d.cout4) { return; }
  let planeIn = d.inW * d.inH; let plane = d.outW * d.outH;
  ${k>1?`let obase = bi * ${z};`:""}
  ${T}
  ${G}
  ${W}
}`}var Rt=(s="f32",t=[])=>{let i=n=>t[n]??"f32",r=n=>l(s,n),a=s==="f16"||t.some(n=>n==="f16");return`${O(a)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"f0")}
${g(2,"read",s,"f1")}
${g(3,"read",s,"f2")}
${g(4,"read_write",i(0),"x")}
${g(5,"read_write",i(1),"x0")}
${g(6,"read_write",i(2),"x1")}
${g(7,"read_write",i(3),"x2")}
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h;
  let i = gid.y * d.w + gid.x;
  for (var c = 0u; c < 3u; c++) {
    let a = ${r("f0[c * n + i]")} * 2.0 - 1.0;
    let b = ${r("f1[c * n + i]")} * 2.0 - 1.0;
    let e = ${r("f2[c * n + i]")} * 2.0 - 1.0;
    ${w(i(0),"x[c * n + i]","a")} ${w(i(0),"x[(3u + c) * n + i]","b")} ${w(i(0),"x[(6u + c) * n + i]","e")}
    ${w(i(0),"x[(9u + c) * n + i]","b - a")} ${w(i(0),"x[(12u + c) * n + i]","e - b")}
    ${w(i(1),"x0[c * n + i]","a")} ${w(i(2),"x1[c * n + i]","b")} ${w(i(3),"x2[c * n + i]","e")}
  }
}`},At=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, c: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let ib = gid.z * d.inW * d.inH + gid.y * 2u * d.inW + gid.x * 2u;
  ${w(t,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]",`(${l(s,"a[ib]")} + ${l(s,"a[ib + 1u]")} + ${l(s,"a[ib + d.inW]")} + ${l(s,"a[ib + d.inW + 1u]")}) * 0.25`)}
}`,Dt=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { w: u32, h: u32, c: u32, p0: u32, mul: f32, eps: f32, f0: f32, f1: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  var s = 0.0;
  for (var c = 0u; c < d.c; c++) { let v = ${l(s,"a[c * n + i]")}; s += v * v; }
  let k = d.mul / max(sqrt(s), d.eps);
  for (var c = 0u; c < d.c; c++) { ${w(t,"o[c * n + i]",`${l(s,"a[c * n + i]")} * k`)} }
}`,Ct=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { w: u32, h: u32, c: u32, r: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read_write",i,"o")}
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
    for (var c = 0u; c < d.c; c++) { s += ${l(s,"a[c * n + i]")} * ${l(t,"b[c * n + j]")}; }
  }
  ${w(i,"o[gid.z * n + i]","s")}
}`,Tt=(s="f32",t="f32")=>{let i=s==="f16"||t==="f16",r=a=>l(s,`a[${a}]`);return`${O(i)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, mul: f32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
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
  ${w(t,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]","v * d.mul")}
}`};function It(s,t,i,r,a,n="f32",c="f32"){let f=Array.from({length:a},(u,o)=>o);return`${O(n==="f16"||c==="f16")}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${g(3,"read",n,"a")}
${g(4,"read_write",c,"o")}
@compute @workgroup_size(${fe}, ${fe})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let ox = gid.x; let oy = gid.y;
  if (ox >= d.outW || oy >= d.outH) { return; }
  let og = gid.z * ${a}u;
  if (og >= d.cout4) { return; }
  ${f.map(u=>`var a${u} = b[og + ${u}u];`).join(" ")}
  for (var ci = 0u; ci < ${s}u; ci++) {
    let base = ci * d.inH * d.inW;
    for (var ky = (oy + ${r}u) % ${i}u; ky < ${t}u; ky += ${i}u) {
      let ny = i32(oy) + ${r} - i32(ky);
      if (ny < 0) { continue; }
      let iy = u32(ny) / ${i}u;
      if (iy >= d.inH) { continue; }
      for (var kx = (ox + ${r}u) % ${i}u; kx < ${t}u; kx += ${i}u) {
        let nx = i32(ox) + ${r} - i32(kx);
        if (nx < 0) { continue; }
        let ix = u32(nx) / ${i}u;
        if (ix >= d.inW) { continue; }
        let v = ${l(n,"a[base + iy * d.inW + ix]")};
        let wi = ci * ${t*t}u + ky * ${t}u + kx;
        ${f.map(u=>`a${u} += v * w[(og + ${u}u) * ${s*t*t}u + wi];`).join(" ")}
      }
    }
  }
  let plane = d.outW * d.outH; let pi = oy * d.outW + ox;
  ${f.map(u=>`{ let c0 = (og + ${u}u) * 4u; for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { ${w(c,"o[(c0 + j) * plane + pi]",`a${u}[j]`)} } } }`).join(`
  `)}
}`}function qt(s,t,i,r,a,n,c,f,e=!1,u=[],o="f32",d="f32",p=0,y=1,k=[]){let _=t.reduce((z,B)=>z+B,0),$=i*i,b=z=>u[z]??"f32",U=t.map((z,B)=>g(3+B,"read",b(B),`in${B}`)).join(`
`),v="",P=0;t.forEach((z,B)=>{let W=`(ci - ${P}u)`,X=b(B),I=y>1&&(k[B]??1)>1?`bi * ${X==="snorm8"||X==="i8"?Math.ceil(z/4):z}u * planeIn + `:"",N=X==="snorm8"||X==="i8"?`unpack4x8snorm(in${B}[${I}(${W} >> 2u) * planeIn + idx])[${W} & 3u]`:l(X,`in${B}[${I}${W} * planeIn + idx]`);v+=`${B?" else ":""}if (ci < ${P+z}u) { v = ${N}; }`,P+=z});let T=e?`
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
    var rv = part[0] + b[og];`,G=u.some(z=>z==="f16")||o==="f16"||d==="f16",E=d==="snorm8"||d==="i8"?"d.cout4 * plane":"d.cout * plane",M=y>1?"obase + ":"";return`${O(G)}${e?`enable subgroups;
`:""}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4f>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${U}
${f?g(3+s,"read",o,"rs"):""}
${g(3+s+(f?1:0),"read_write",d,"o")}
var<workgroup> part: array<vec4f, 64>;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32${e?", @builtin(subgroup_size) sgs: u32":""}) {
  let ox = wid.x; let oy = wid.y;
  ${y>1?"let bi = wid.z / d.cout4; let og = wid.z % d.cout4;":"let og = wid.z;"}
  let planeIn = d.inW * d.inH;
  var acc = vec4f(0.0);
  for (var t = li; t < ${_*$}u; t += 64u) {
    let ci = t / ${$}u; let r = t % ${$}u; let ky = r / ${i}u; let kx = r % ${i}u;
    let iy = i32(oy * ${r}u + ky) - ${a}; let ix = i32(ox * ${r}u + kx) - ${a};
    if (iy < 0 || iy >= i32(d.inH) || ix < 0 || ix >= i32(d.inW)) { continue; }
    let idx = u32(iy) * d.inW + u32(ix);
    var v = 0.0;
    ${v}
    acc += v * w[og * ${_*$}u + t];
  }
  ${T}
    let plane = d.outW * d.outH; let pi = oy * d.outW + ox; let c0 = og * 4u;
    ${y>1?`let obase = bi * ${E};`:""}
    ${f?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { rv[j] += ${l(o,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${Ge("rv",n,c)}
    ${ze(d,p,"rv",M)}
  }
}`}function at(s,t,i,r,a=1,n=[]){let c=s.map(_=>Math.ceil(_/4)),f=c.reduce((_,$)=>_+$,0),e=_=>{let $=String(Math.fround(_));return/[.eE]/.test($)?$:`${$}.0`},u=e(r),o=`fn packI8e(q: vec4<i32>) -> u32 {
  return u32(q.x & 255) | (u32(q.y & 255) << 8u) | (u32(q.z & 255) << 16u) | (u32(q.w & 255) << 24u);
}`,d=s.map((_,$)=>{let b=t[$]??"f32",U=(i[$]??1)/(r*127),v=e(i[$]??1),P=a>1&&(n[$]??1)>1?`bi * ${b==="snorm8"||b==="i8"?Math.ceil(_/4):_}u * planeIn + `:"",T;return b==="i8"&&(i[$]??1)===1?T=`return in${$}[${P}wg * planeIn + idx];`:b==="snorm8"&&Math.abs(U-1)<1e-4?T=`return in${$}[${P}wg * planeIn + idx];`:b==="snorm8"?T=`let u = unpack4x8snorm(in${$}[${P}wg * planeIn + idx]);
  let q = vec4<i32>(round(clamp(u * ${v} / ${u}, vec4f(-127.0), vec4f(127.0))));
  return packI8e(q);`:b==="i8"?T=`let u = unpack4x8snorm(in${$}[${P}wg * planeIn + idx]) * 127.0;
  let q = vec4<i32>(round(clamp(u * ${v} / ${u}, vec4f(-127.0), vec4f(127.0))));
  return packI8e(q);`:T=`let cb = wg * 4u;
  let v0 = ${l(b,`in${$}[${P}cb * planeIn + idx]`)};
  let v1 = select(0.0, ${l(b,`in${$}[${P}min(cb + 1u, ${_-1}u) * planeIn + idx]`)}, cb + 1u < ${_}u);
  let v2 = select(0.0, ${l(b,`in${$}[${P}min(cb + 2u, ${_-1}u) * planeIn + idx]`)}, cb + 2u < ${_}u);
  let v3 = select(0.0, ${l(b,`in${$}[${P}min(cb + 3u, ${_-1}u) * planeIn + idx]`)}, cb + 3u < ${_}u);
  let q = vec4<i32>(round(clamp(vec4f(v0, v1, v2, v3) * ${v} / ${u}, vec4f(-127.0), vec4f(127.0))));
  return packI8e(q);`,`fn readW${$}(wg: u32, idx: u32, planeIn: u32${a>1?", bi: u32":""}) -> u32 {
  ${T}
}`}).join(`
`),p="",y=0;c.forEach((_,$)=>{p+=`${$?" else ":""}if (wi < ${y+_}u) { return readW${$}(wi - ${y}u, idx, planeIn${a>1?", bi":""}); }`,y+=_});let k=`${o}
${d}
fn readWord(wi: u32, idx: u32, planeIn: u32${a>1?", bi: u32":""}) -> u32 {
  ${p}
  return 0u;
}`;return{wCounts:c,wTotal:f,readWord:k}}function jt(s,t,i,r,a,n,c,f,e,u,o,d,p=1,y=[]){let{wCounts:k,wTotal:_,readWord:$}=at(t,c,o,u,p,y),b=t.map((z,B)=>g(3+B,"read",c[B]??"f32",`in${B}`)).join(`
`),U=Array.from({length:i},(z,B)=>B),v=Ge("r",r,a),P=c.some(z=>z==="f16")||f==="f16"||e==="f16",T=e==="snorm8"||e==="i8"?"d.cout4 * plane":"d.cout * plane",G=p>1?"obase + ":"",E="",M=0;return t.forEach((z,B)=>{for(let W=0;W<k[B];W++)E+=`sh[sb + ${M+W}u] = readW${B}(${W}u, idx, planeIn${p>1?", bi":""}); `;M+=k[B]}),`${O(P)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4u>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${b}
${n?g(3+s,"read",f,"rs"):""}
${g(3+s+(n?1:0),"read_write",e,"o")}
var<workgroup> sh: array<u32, ${100*_}>;
${$}
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  ${p>1?`let zG = (d.cout4 + ${i-1}u) / ${i}u; let bi = wid.z / zG; let og = (wid.z % zG) * ${i}u;`:`let og = wid.z * ${i}u;`}
  if (og >= d.cout4) { return; }
  let bx = i32(wid.x * 8u) - 1; let by = i32(wid.y * 8u) - 1;
  let planeIn = d.inW * d.inH;
  for (var t = li; t < 100u; t += 64u) {
    let gx = bx + i32(t % 10u); let gy = by + i32(t / 10u);
    let sb = t * ${_}u;
    if (gx >= 0 && gx < i32(d.inW) && gy >= 0 && gy < i32(d.inH)) {
      let idx = u32(gy) * d.inW + u32(gx);
      ${E}
    } else {
      for (var wi = 0u; wi < ${_}u; wi++) { sh[sb + wi] = 0u; }
    }
  }
  workgroupBarrier();
  if (ox >= d.outW || oy >= d.outH) { return; }
  ${U.map(z=>`var a${z} = vec4i(0);`).join(" ")}
  let base = lid.y * 10u + lid.x;
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let sbase = (base + ky * 10u + kx) * ${_}u;
      let tap = ky * 3u + kx;
      for (var wi = 0u; wi < ${_}u; wi++) {
        let xv = sh[sbase + wi];
        ${U.map(z=>`{ let wv = w[((og + ${z}u) * ${9*_}u) + tap * ${_}u + wi];
          a${z}.x += dot4I8Packed(xv, wv.x); a${z}.y += dot4I8Packed(xv, wv.y);
          a${z}.z += dot4I8Packed(xv, wv.z); a${z}.w += dot4I8Packed(xv, wv.w); }`).join(`
        `)}
      }
    }
  }
  let plane = d.outW * d.outH; let pi = oy * d.outW + ox;
  ${p>1?`let obase = bi * ${T};`:""}
  ${U.map(z=>`{ var r = vec4f(a${z}) * b[d.cout4 + og + ${z}u] + b[og + ${z}u]; let c0 = (og + ${z}u) * 4u;
    ${n?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${l(f,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${v}
    ${ze(e,d,"r",G)} }`).join(`
  `)}
}`}function Lt(s,t,i,r,a,n,c,f,e,u,o,d,p,y,k,_,$=1,b=[]){let{wCounts:U,wTotal:v,readWord:P}=at(t,o,k,y,$,b),T=i*i,G=t.map((h,m)=>g(3+m,"read",o[m]??"f32",`in${m}`)).join(`
`),E=Array.from({length:n},(h,m)=>m),M=Array.from({length:f},(h,m)=>m),z=E.flatMap(h=>M.map(m=>`var a${h}_${m} = vec4i(0);`)).join(`
  `),B=Ge("r",c,e),W=o.some(h=>h==="f16")||d==="f16"||p==="f16",X=p==="snorm8"||p==="i8"?"d.cout4 * plane":"d.cout * plane",I=$>1?"obase + ":"",N="",A=0;for(let h=0;h<s;h++){let m=U[h];i===1&&r===1&&a===0?N+=`
  for (var wg = 0u; wg < ${m}u; wg++) {
    let wi = ${A}u + wg;
    ${E.map(x=>`let w${x} = w[(og + ${x}u) * ${v}u + wi];`).join(" ")}
    ${M.map(x=>`{ let ix = ox0 + ${x}u; if (ix < d.inW) { let xv = readW${h}(wg, oy * d.inW + ix, planeIn${$>1?", bi":""});
      ${E.map(F=>`a${F}_${x}.x += dot4I8Packed(xv, w${F}.x); a${F}_${x}.y += dot4I8Packed(xv, w${F}.y); a${F}_${x}.z += dot4I8Packed(xv, w${F}.z); a${F}_${x}.w += dot4I8Packed(xv, w${F}.w);`).join(" ")} } }`).join(`
    `)}
  }`:N+=`
  for (var wg = 0u; wg < ${m}u; wg++) {
    for (var ky = 0u; ky < ${i}u; ky++) {
      let iy = i32(oy * ${r}u + ky) - ${a};
      if (iy < 0 || iy >= i32(d.inH)) { continue; }
      let row = u32(iy) * d.inW;
      for (var kx = 0u; kx < ${i}u; kx++) {
        let wi = (ky * ${i}u + kx) * ${v}u + ${A}u + wg;
        ${E.map(x=>`let w${x} = w[(og + ${x}u) * ${T*v}u + wi];`).join(" ")}
        ${M.map(x=>`{ let ix = i32((ox0 + ${x}u) * ${r}u + kx) - ${a};
          if (ix >= 0 && ix < i32(d.inW)) { let xv = readW${h}(wg, row + u32(ix), planeIn${$>1?", bi":""});
            ${E.map(F=>`a${F}_${x}.x += dot4I8Packed(xv, w${F}.x); a${F}_${x}.y += dot4I8Packed(xv, w${F}.y); a${F}_${x}.z += dot4I8Packed(xv, w${F}.z); a${F}_${x}.w += dot4I8Packed(xv, w${F}.w);`).join(" ")} } }`).join(`
        `)}
      }
    }
  }`,A+=m}let D=M.map(h=>`
  if (ox0 + ${h}u < d.outW) {
    ${E.map(m=>`{ var r = vec4f(a${m}_${h}) * b[d.cout4 + og + ${m}u] + b[og + ${m}u]; let c0 = (og + ${m}u) * 4u; let pi = oy * d.outW + ox0 + ${h}u;
      ${u?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { r[j] += ${l(d,"rs[(c0 + j) * plane + pi]")}; } }`:""}
      ${B}
      ${ze(p,_,"r",I)} }`).join(`
    `)}
  }`).join("");return`${O(W)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4u>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${G}
${u?g(3+s,"read",d,"rs"):""}
${g(3+s+(u?1:0),"read_write",p,"o")}
${P}
@compute @workgroup_size(${fe}, ${fe})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let ox0 = gid.x * ${f}u; let oy = gid.y;
  if (ox0 >= d.outW || oy >= d.outH) { return; }
  ${$>1?`let zG = (d.cout4 + ${n-1}u) / ${n}u; let bi = gid.z / zG; let og = (gid.z % zG) * ${n}u;`:`let og = gid.z * ${n}u;`}
  if (og >= d.cout4) { return; }
  let planeIn = d.inW * d.inH; let plane = d.outW * d.outH;
  ${$>1?`let obase = bi * ${X};`:""}
  ${z}
  ${N}
  ${D}
}`}function Wt(s,t,i,r,a,n,c,f,e,u,o,d,p,y,k,_=1,$=[]){let{wTotal:b,readWord:U}=at(t,u,y,p,_,$),v=i*i,P=t.map((z,B)=>g(3+B,"read",u[B]??"f32",`in${B}`)).join(`
`),T=e?`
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
    var rv = vec4f(part[0]) * b[d.cout4 + og] + b[og];`,G=u.some(z=>z==="f16")||o==="f16"||d==="f16",E=d==="snorm8"||d==="i8"?"d.cout4 * plane":"d.cout * plane",M=_>1?"obase + ":"";return`${O(G)}${e?`enable subgroups;
`:""}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, cout: u32, cout4: u32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var<uniform> d: D;
@group(0) @binding(1) var<storage, read> w: array<vec4u>;
@group(0) @binding(2) var<storage, read> b: array<vec4f>;
${P}
${f?g(3+s,"read",o,"rs"):""}
${g(3+s+(f?1:0),"read_write",d,"o")}
var<workgroup> part: array<vec4i, 64>;
${U}
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32${e?", @builtin(subgroup_size) sgs: u32":""}) {
  let ox = wid.x; let oy = wid.y;
  ${_>1?"let bi = wid.z / d.cout4; let og = wid.z % d.cout4;":"let og = wid.z;"}
  let planeIn = d.inW * d.inH;
  var acc = vec4i(0);
  for (var t = li; t < ${v*b}u; t += 64u) {
    let tap = t / ${b}u; let wi = t % ${b}u;
    let ky = tap / ${i}u; let kx = tap % ${i}u;
    let iy = i32(oy * ${r}u + ky) - ${a}; let ix = i32(ox * ${r}u + kx) - ${a};
    if (iy < 0 || iy >= i32(d.inH) || ix < 0 || ix >= i32(d.inW)) { continue; }
    let xv = readWord(wi, u32(iy) * d.inW + u32(ix), planeIn${_>1?", bi":""});
    let wv = w[og * ${v*b}u + t];
    acc.x += dot4I8Packed(xv, wv.x); acc.y += dot4I8Packed(xv, wv.y);
    acc.z += dot4I8Packed(xv, wv.z); acc.w += dot4I8Packed(xv, wv.w);
  }
  ${T}
    let plane = d.outW * d.outH; let pi = oy * d.outW + ox; let c0 = og * 4u;
    ${_>1?`let obase = bi * ${E};`:""}
    ${f?`for (var j = 0u; j < 4u; j++) { if (c0 + j < d.cout) { rv[j] += ${l(o,"rs[(c0 + j) * plane + pi]")}; } }`:""}
    ${Ge("rv",n,c)}
    ${ze(d,k,"rv",M)}
  }
}`}var Ot=1024,Ht=(s="f32",t="f32",i=1)=>`${O(s==="f16"||t==="f16")}
struct D { outW: u32, outH: u32, r: u32, oc: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let inW = d.outW / d.r; let inH = d.outH / d.r;
  ${i>1?"let bi = gid.z / d.oc; let oc = gid.z % d.oc;":"let oc = gid.z;"}
  let ci = oc * d.r * d.r + (gid.y % d.r) * d.r + (gid.x % d.r);
  ${i>1?"let ib = bi * d.oc * d.r * d.r * inW * inH; let ob = bi * d.oc * d.outW * d.outH;":"let ib = 0u; let ob = 0u;"}
  ${w(t,"o[ob + oc * d.outW * d.outH + gid.y * d.outW + gid.x]",l(s,"a[ib + ci * inW * inH + (gid.y / d.r) * inW + gid.x / d.r]"))}
}`,yt=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { n: u32, c0: u32, p0: u32, p1: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.n) { return; }
  ${w(t,"o[gid.y * d.n + gid.x]",`${l(s,"a[(d.c0 + gid.y) * d.n + gid.x]")} * d.mul`)}
}`,Nt=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read_write",i,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.y * 65535u * 256u + gid.x;
  if (i >= d.n) { return; }
  ${w(i,"o[i]",`${l(s,"a[i]")} + ${l(t,"b[i]")}`)}
}`,Vt=(s="f32")=>`${O(s==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32, v: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read_write",s,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.n) { return; }
  ${w(s,"o[gid.x]","d.v")}
}`,Yt=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.n) { return; }
  ${w(t,"o[gid.x]",`1.0 / (1.0 + exp(-${l(s,"a[gid.x]")}))`)}
}`,Kt=(s="f32",t="f32",i="f32",r=1,a=1)=>{let n=s==="f16"||t==="f16"||i==="f16",c=f=>s==="snorm8"?`unpack4x8snorm(a[(ch >> 2u) * n + ${f}])[ch & 3u]`:l(s,`a[base + ${f}]`);return`${O(n)}
struct D { w: u32, h: u32, fc: u32, c: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"fl")}
${g(3,"read_write",i,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  ${r>1?"let bi = gid.z / d.c; let ch = gid.z % d.c;":"let ch = gid.z;"}
  ${r>1?"let flBase = bi * 2u * n;":"let flBase = 0u;"}
  let sx = clamp(f32(gid.x) + d.mul * ${l(t,"fl[flBase + d.fc * n + i]")}, 0.0, f32(d.w - 1u));
  let sy = clamp(f32(gid.y) + d.mul * ${l(t,"fl[flBase + (d.fc + 1u) * n + i]")}, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = ${r>1&&a>1?"bi * d.c * n + ":""}ch * n;
  let obase = ${r>1?"bi * d.c * n + ":""}ch * n;
  ${w(i,"o[obase + i]",`mix(mix(${c("y0 * d.w + x0")}, ${c("y0 * d.w + x1")}, tx),
                    mix(${c("y1 * d.w + x0")}, ${c("y1 * d.w + x1")}, tx), ty)`)}
}`},Xt=(s="f32",t="f32",i=1)=>{let r=s==="f16"||t==="f16",a=i===1?"":` * ${Number.isInteger(i)?i.toFixed(1):i}`;return`${O(r)}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, r: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let base = gid.z * d.inW * d.inH;
  var s = 0.0;
  for (var j = 0u; j < d.r; j++) {
    let row = base + (gid.y * d.r + j) * d.inW + gid.x * d.r;
    for (var i = 0u; i < d.r; i++) { s += ${l(s,"a[row + i]")}; }
  }
  ${w(t,"o[gid.z * d.outW * d.outH + gid.y * d.outW + gid.x]",`s / f32(d.r * d.r)${a}`)}
}`},Qt=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { w: u32, h: u32, k: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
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
      s += ${l(s,"a[base + u32(y) * d.w + u32(x)]")}; n += 1.0;
    }
  }
  let i = base + gid.y * d.w + gid.x;
  ${w(t,"o[i]",`${l(s,"a[i]")} - s / n`)}
}`,be=8;function Zt(s,t="f32",i="f32",r="f32",a="f32"){let n=2*s+1;return`${O(t==="f16"||i==="f16"||r==="f16"||a==="f16")}
struct D { w: u32, h: u32, k: u32, p0: u32, penalty: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"a")}
${g(2,"read",i,"b")}
${g(3,"read",r,"base")}
${g(4,"read_write",a,"o")}
var<workgroup> cost: array<f32, ${be*n*n}>;
fn sub(cm: f32, c0: f32, cp: f32) -> f32 {
  let den = 2.0 * (max(cm, cp) - c0);
  if (den > 1e-9) { return clamp((cm - cp) / den, -0.5, 0.5); }
  return 0.0;
}
@compute @workgroup_size(${n}, ${be})
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let cell = wid.x * ${be}u + lid.y;        // cells in row-major order
  let n2 = d.w * d.h;
  let valid = cell < n2;
  let cx = i32(cell % d.w); let cy = i32(cell / d.w);
  let W = i32(d.w); let H = i32(d.h);
  let hk = i32(d.k / 2u);
  let dy = i32(lid.x) - ${s};
  let cb = lid.y * ${n*n}u + lid.x * ${n}u;
  if (valid) {
    var s: array<f32, ${n}>;
    var n = 0.0;
    for (var qy = cy - hk; qy <= cy + hk; qy++) {
      if (qy < 0 || qy >= H) { continue; }
      let by = u32(clamp(qy + dy, 0, H - 1)) * d.w;
      let ay = u32(qy) * d.w;
      for (var qx = cx - hk; qx <= cx + hk; qx++) {
        if (qx < 0 || qx >= W) { continue; }
        let av = ${l(t,"a[ay + u32(qx)]")};
        n += 1.0;
        for (var j = 0; j < ${n}; j++) {
          s[j] += abs(av - ${l(i,`b[by + u32(clamp(qx + j - ${s}, 0, W - 1))]`)});
        }
      }
    }
    for (var j = 0; j < ${n}; j++) {
      let dx = j - ${s};
      cost[cb + u32(j)] = s[j] / n + d.penalty * sqrt(f32(dx * dx + dy * dy));
    }
  }
  workgroupBarrier();
  if (!valid || lid.x != 0u) { return; }
  let c = lid.y * ${n*n}u;
  var best = 3.4e38; var bi = 0;
  for (var t = 0; t < ${n*n}; t++) {
    let v = cost[c + u32(t)];
    if (v < best) { best = v; bi = t; }
  }
  let iy = bi / ${n}; let ix = bi % ${n};
  let c0 = best;
  var cxm = c0; var cxp = c0; var cym = c0; var cyp = c0;
  if (ix > 0) { cxm = cost[c + u32(bi - 1)]; }
  if (ix < ${n-1}) { cxp = cost[c + u32(bi + 1)]; }
  if (iy > 0) { cym = cost[c + u32(bi - ${n})]; }
  if (iy < ${n-1}) { cyp = cost[c + u32(bi + ${n})]; }
  ${w(a,"o[cell]",`${l(r,"base[cell]")} + f32(ix - ${s}) + sub(cxm, c0, cxp)`)}
  ${w(a,"o[n2 + cell]",`${l(r,"base[n2 + cell]")} + f32(iy - ${s}) + sub(cym, c0, cyp)`)}
}`}var Jt=(s="f32",t="f32",i="f32")=>{let r=s==="f16"||t==="f16"||i==="f16",a=n=>l(s,`a[${n}]`);return`${O(r)}
struct D { w: u32, h: u32, p0: u32, p1: u32, sign: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"base")}
${g(3,"read_write",i,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let half = vec2f(f32(gid.z % 2u), f32(gid.z / 2u)) * 0.5;
  let sx = clamp(f32(gid.x) + d.sign * (${l(t,"base[i]")} + half.x), 0.0, f32(d.w - 1u));
  let sy = clamp(f32(gid.y) + d.sign * (${l(t,"base[n + i]")} + half.y), 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  ${w(i,"o[gid.z * n + i]",`mix(mix(${a("y0 * d.w + x0")}, ${a("y0 * d.w + x1")}, tx), mix(${a("y1 * d.w + x0")}, ${a("y1 * d.w + x1")}, tx), ty)`)}
}`};function St(s,t="f32",i="f32",r="f32",a="f32",n="f32"){let c=2*s+1;return`${O(t==="f16"||i==="f16"||r==="f16"||a==="f16"||n==="f16")}
struct D { w: u32, h: u32, k: u32, p0: u32, penalty: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"a")}
${g(2,"read",i,"b")}
${g(3,"read",r,"base")}
${g(4,"read_write",a,"o")}
${g(5,"read_write",n,"oc")}
var<workgroup> cost: array<f32, ${be*c*c}>;
fn sub(cm: f32, c0: f32, cp: f32) -> f32 {
  let den = 2.0 * (max(cm, cp) - c0);
  if (den > 1e-9) { return clamp((cm - cp) / den, -0.5, 0.5); }
  return 0.0;
}
fn par(m: i32) -> i32 { return ((m % 2) + 2) % 2; }
@compute @workgroup_size(${c}, ${be})
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let cell = wid.x * ${be}u + lid.y;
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
          s[j] += abs(${l(t,"a[ch + ay + u32(clamp(qx - kx, 0, W - 1))]")} - ${l(i,"b[ch + by + u32(clamp(qx + kx, 0, W - 1))]")});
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
  ${w(a,"o[cell]",`${l(r,"base[cell]")} + (f32(ix - ${s}) + sub(cxm, c0, cxp)) * 0.5`)}
  ${w(a,"o[n2 + cell]",`${l(r,"base[n2 + cell]")} + (f32(iy - ${s}) + sub(cym, c0, cyp)) * 0.5`)}
  ${w(n,"oc[cell]","c0")}
}`}function ei(s,t,i,r="f32",a="f32",n="f32"){let c=s*t,f=8*i+2*c,e=2*s+1;return`${O(r==="f16"||a==="f16"||n==="f16")}
struct D { w: u32, h: u32, r: u32, step: u32, cell: u32, p0: u32, p1: u32, p2: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",r,"a")}
${g(2,"read",a,"b")}
${g(3,"read_write",n,"o")}
var<workgroup> ta: array<f32, ${f*f}>;
var<workgroup> tb: array<f32, ${f*f}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let ow = d.w / ${i}u; let oh = d.h / ${i}u;
  let li = lid.y * 8u + lid.x;
  let gx = i32(wid.x * ${8*i}u) - ${c}; let gy = i32(wid.y * ${8*i}u) - ${c};
  for (var t = li; t < ${f*f}u; t += 64u) {
    let y = u32(clamp(gy + i32(t / ${f}u), 0, i32(d.h) - 1)); let x = u32(clamp(gx + i32(t % ${f}u), 0, i32(d.w) - 1));
    ta[t] = ${l(r,"a[y * d.w + x]")}; tb[t] = ${l(a,"b[y * d.w + x]")};
  }
  workgroupBarrier();
  let cx = wid.x * 8u + lid.x; let cy = wid.y * 8u + lid.y;
  if (cx >= ow || cy >= oh) { return; }
  for (var z = 0u; z < ${e*e}u; z++) {
    let dy = (i32(z / ${e}u) - ${s}) * ${t}; let dx = (i32(z % ${e}u) - ${s}) * ${t};
    var s = 0.0;
    for (var j = 0; j < ${i}; j++) {
      let y = i32(lid.y) * ${i} + j + ${c};
      let ay = u32(y + dy) * ${f}u; let by = u32(y - dy) * ${f}u;
      for (var i = 0; i < ${i}; i++) {
        let x = i32(lid.x) * ${i} + i + ${c};
        s += abs(ta[ay + u32(x + dx)] - tb[by + u32(x - dx)]);
      }
    }
    ${w(n,"o[z * ow * oh + cy * ow + cx]",`s / f32(${i*i}u) * d.mul`)}
  }
}`}var ti=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let base = gid.z * d.w * d.h;
  var p: array<f32, 9>;
  for (var j = 0; j < 3; j++) {
    let y = u32(clamp(i32(gid.y) + j - 1, 0, i32(d.h) - 1));
    for (var i = 0; i < 3; i++) {
      let x = u32(clamp(i32(gid.x) + i - 1, 0, i32(d.w) - 1));
      p[j * 3 + i] = ${l(s,"a[base + y * d.w + x]")};
    }
  }
  ${[[1,2],[4,5],[7,8],[0,1],[3,4],[6,7],[1,2],[4,5],[7,8],[0,3],[5,8],[4,7],[3,6],[1,4],[2,5],[4,7],[4,2],[6,4],[4,2]].map(([r,a])=>`{ let lo = min(p[${r}], p[${a}]); p[${a}] = max(p[${r}], p[${a}]); p[${r}] = lo; }`).join(`
  `)}
  ${w(t,"o[base + gid.y * d.w + gid.x]","p[4] * d.mul")}
}`,ii=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"fwd")}
${g(2,"read",t,"bwd")}
${g(3,"read_write",i,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= 2u * d.n) { return; }
  let m = 0.25 * (${l(t,"bwd[gid.x]")} - ${l(s,"fwd[gid.x]")});
  ${w(i,"o[gid.x]","m")} ${w(i,"o[2u * d.n + gid.x]","-m")}
}`;function ri(s,t=!1,i="f32",r="f32",a="f32",n="f32"){let c=s*s,f=t?`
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
}`,e=i==="f16"||r==="f16"||a==="f16"||n==="f16",u=o=>l(r,`b[${o}]`);return`${O(e)}${t?"enable subgroups;":""}
struct D { w: u32, h: u32, px: u32, py: u32, stride: u32, iters: u32, mean: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",i,"a")}
${g(2,"read",r,"b")}
${g(3,"read",a,"init")}
${g(4,"read_write",n,"o")}
${t?"var<private> sgSize: u32;":""}
fn A(x: i32, y: i32) -> f32 {
  return ${l(i,"a[u32(clamp(y, 0, i32(d.h) - 1)) * d.w + u32(clamp(x, 0, i32(d.w) - 1))]")};
}
fn B(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${u("y0 * d.w + x0")}, ${u("y0 * d.w + x1")}, tx), mix(${u("y1 * d.w + x0")}, ${u("y1 * d.w + x1")}, tx), ty);
}
${f}
@compute @workgroup_size(${c})
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) l: u32${t?", @builtin(subgroup_size) sgs: u32":""}) {
  ${t?"sgSize = sgs;":""}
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
  let u0 = vec2f(${l(a,"init[ci]")}, ${l(a,"init[n + ci]")});
  var u = u0;
  var bestU = u0; var bestE = 0.0;
  let fx = f32(x); let fy = f32(y);
  // iterations 0..iters-1 update u; the extra pass only scores the last u (as the PyTorch version)
  ${t?`// one sum per iteration: with m = mean(rr), sum((rr - m)^2) = sum(rr^2) - m sum(rr) and
  // sum(g (rr - m)) = sum(g rr) - m sum(g)
  let gs = sum4(l, vec4f(gx, gy, 0.0, 0.0));`:""}
  for (var it = 0u; it <= d.iters; it++) {
    let rr = B(fx + u.x, fy + u.y) - T;
    ${t?`let q = sum4(l, vec4f(rr, rr * rr, gx * rr, gy * rr));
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
    ${w(n,"o[pi]","bestU.x")} ${w(n,"o[d.px * d.py + pi]","bestU.y")}
  }
}`}var si=(s="f32",t="f32",i="f32",r="f32")=>{let a=s==="f16"||t==="f16"||i==="f16"||r==="f16",n=c=>l(t,`b[${c}]`);return`${O(a)}
struct D { w: u32, h: u32, px: u32, py: u32, stride: u32, psize: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read",i,"pf")}
${g(4,"read_write",r,"o")}
fn B(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${n("y0 * d.w + x0")}, ${n("y0 * d.w + x1")}, tx), mix(${n("y1 * d.w + x0")}, ${n("y1 * d.w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let x = i32(gid.x); let y = i32(gid.y);
  let st = i32(d.stride); let P = i32(d.psize);
  let i = gid.y * d.w + gid.x;
  let T = ${l(s,"a[i]")};
  let np = d.px * d.py;
  var num = vec2f(0.0); var den = 0.0;
  for (var j = max(0, (y - P + st) / st); j <= min(i32(d.py) - 1, y / st); j++) {
    for (var k = max(0, (x - P + st) / st); k <= min(i32(d.px) - 1, x / st); k++) {
      let q = u32(j) * d.px + u32(k);
      let u = vec2f(${l(i,"pf[q]")}, ${l(i,"pf[np + q]")});
      let wgt = 1.0 / max(1.0, abs(B(f32(x) + u.x, f32(y) + u.y) - T));
      num += wgt * u; den += wgt;
    }
  }
  let n = d.w * d.h;
  ${w(r,"o[i]","num.x / den")} ${w(r,"o[n + i]","num.y / den")}
}`};function ni(s,t,i="f32",r="f32",a="f32",n=1){let c=2*s+1,f=c*c,e=8+2*s,u=Array.from({length:f},(U,v)=>v),o=u.map(U=>{let v=Math.floor(U/c)-s,P=U%c-s;return[U,v,P]}),d=u.map(U=>`var a${U} = 0.0;`).join(" "),p=o.map(([U,v,P])=>`a${U} += ta[u32(ly - (${v})) * ${e}u + u32(lx - (${P}))] * tb[u32(ly + (${v})) * ${e}u + u32(lx + (${P}))];`).join(`
    `),y=n>1?"obase + ":"",k=Math.ceil(f/4),_=a==="snorm8"?Array.from({length:k},(U,v)=>{let P=[0,1,2,3].map(T=>{let G=v*4+T;return G<f?`clamp(a${G} * inv, -1.0, 1.0)`:"0.0"});return`o[${y}${v}u * n + i] = pack4x8snorm(vec4f(${P.join(", ")}));`}).join(" "):u.map(U=>{let v=t?`round(clamp(a${U} * inv, -1.0, 1.0) * 127.0) / 127.0`:`a${U} * inv`;return w(a,`o[${y}${U}u * n + i]`,v)}).join(" "),$=i==="f16"||r==="f16"||a==="f16",b=a==="snorm8"?`${k}u * n`:`${f}u * n`;return`${O($)}
struct D { w: u32, h: u32, c: u32, r: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",i,"a")}
${g(2,"read",r,"b")}
${g(3,"read_write",a,"o")}
var<workgroup> ta: array<f32, ${e*e}>;
var<workgroup> tb: array<f32, ${e*e}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let n = d.w * d.h;
  ${n>1?`let bi = wid.z; let inBase = bi * d.c * n; let obase = bi * ${b};`:"let inBase = 0u;"}
  let gx = i32(wid.x * 8u) - ${s}; let gy = i32(wid.y * 8u) - ${s};
  let W = i32(d.w) - 1; let H = i32(d.h) - 1;
  ${d}
  for (var c = 0u; c < d.c; c++) {
    let base = inBase + c * n;
    for (var t = li; t < ${e*e}u; t += 64u) {
      let y = u32(clamp(gy + i32(t / ${e}u), 0, H));
      let x = u32(clamp(gx + i32(t % ${e}u), 0, W));
      let idx = base + y * d.w + x;
      ta[t] = ${l(i,"a[idx]")}; tb[t] = ${l(r,"b[idx]")};
    }
    workgroupBarrier();
    let ly = i32(lid.y) + ${s}; let lx = i32(lid.x) + ${s};
    ${p}
    workgroupBarrier();
  }
  let ox = wid.x * 8u + lid.x; let oy = wid.y * 8u + lid.y;
  if (ox >= d.w || oy >= d.h) { return; }
  let i = oy * d.w + ox; let inv = 1.0 / f32(d.c);
  ${_}
}`}var oi=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { inW: u32, inH: u32, outW: u32, outH: u32, r: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.outW || gid.y >= d.outH) { return; }
  let rr = d.r * d.r; let oc = gid.z;
  let ic = oc / rr; let rem = oc % rr; let sy = rem / d.r; let sx = rem % d.r;
  let iy = gid.y * d.r + sy; let ix = gid.x * d.r + sx;
  ${w(t,"o[oc * d.outW * d.outH + gid.y * d.outW + gid.x]",l(s,"a[ic * d.inW * d.inH + iy * d.inW + ix]"))}
}`,ai=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read_write",i,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.y * 65535u * 256u + gid.x;
  if (i >= d.n) { return; }
  ${w(i,"o[i]",`abs(${l(s,"a[i]")} - ${l(t,"b[i]")})`)}
}`;function ui(s,t,i,r,a,n,c,f,e){let u=[r,a,n,c,f,e].some(o=>o==="f16");return`${O(u)}
struct D { gwp: u32, ghp: u32, gw: u32, gh: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",r,"fp")}
${g(2,"read",a,"fn_")}
${s?g(3,"read",n,"lg"):""}
${g(s?4:3,"read_write",c,"ofp")}
${g(s?5:4,"read_write",f,"ofn")}
${g(s?6:5,"read_write",e,"oconf")}
fn pick(cx: u32, cy: u32, np: u32) -> vec4f {
  let pi = cy * d.gwp + cx;
  ${s?`
  var best = 0u;
  var mx = ${l(n,"lg[pi]")};
  for (var k = 1u; k < ${t}u; k++) {
    let v = ${l(n,"lg[k * np + pi]")};
    if (v > mx) { mx = v; best = k; }
  }
  let base = best * 2u * np;
  let fx = ${l(r,"fp[base + pi]")} * 2.0;
  let fy = ${l(r,"fp[base + np + pi]")} * 2.0;
  let nx = ${l(a,"fn_[base + pi]")} * 2.0;
  let ny = ${l(a,"fn_[base + np + pi]")} * 2.0;
  return vec4f(fx, fy, nx, ny);`:`
  let fx = ${l(r,"fp[pi]")} * 2.0;
  let fy = ${l(r,"fp[np + pi]")} * 2.0;
  let nx = ${l(a,"fn_[pi]")} * 2.0;
  let ny = ${l(a,"fn_[np + pi]")} * 2.0;
  return vec4f(fx, fy, nx, ny);`}
}
fn pickProb(cx: u32, cy: u32, np: u32) -> f32 {
  ${s?`
  let pi = cy * d.gwp + cx;
  var mx = ${l(n,"lg[pi]")};
  for (var k = 1u; k < ${t}u; k++) { mx = max(mx, ${l(n,"lg[k * np + pi]")}); }
  var se = 0.0;
  for (var k = 0u; k < ${t}u; k++) { se += exp(${l(n,"lg[k * np + pi]")} - mx); }
  return 1.0 / max(se, 1e-12);`:"return 1.0;"}
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.gw || gid.y >= d.gh) { return; }
  let ys = gid.y >> 1u; let xs = gid.x >> 1u;
  let yn = u32(clamp(i32(ys) + i32((gid.y & 1u) * 2u) - 1, 0, i32(d.ghp) - 1));
  let xn = u32(clamp(i32(xs) + i32((gid.x & 1u) * 2u) - 1, 0, i32(d.gwp) - 1));
  let np = d.gwp * d.ghp; let nc = d.gw * d.gh; let oi = gid.y * d.gw + gid.x;
  let cxs = array<u32, 4>(xs, xn, xs, xn);
  let cys = array<u32, 4>(ys, ys, yn, yn);
  for (var b = 0u; b < ${i}u; b++) {
    let cx = cxs[b]; let cy = cys[b];
    let v = pick(cx, cy, np);
    let pw = pickProb(cx, cy, np);
    let ob = b * 2u * nc;
    ${w(c,"ofp[ob + oi]","v.x")}
    ${w(c,"ofp[ob + nc + oi]","v.y")}
    ${w(f,"ofn[ob + oi]","v.z")}
    ${w(f,"ofn[ob + nc + oi]","v.w")}
    ${w(e,"oconf[b * nc + oi]","pw")}
  }
}`}var fi=(s="f32",t="f32",i="f32",r="f32",a="f32")=>{let n=[s,t,i,r,a].some(c=>c==="f16");return`${O(n)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"fp")}
${g(2,"read",t,"fn_")}
${g(3,"read",i,"fix")}
${g(4,"read_write",r,"ofp")}
${g(5,"read_write",a,"ofn")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x; let bi = gid.z;
  let fb = bi * 2u * n; let xb = bi * 4u * n;
  ${w(r,"ofp[fb + i]",`${l(s,"fp[fb + i]")} + ${l(i,"fix[xb + i]")}`)}
  ${w(r,"ofp[fb + n + i]",`${l(s,"fp[fb + n + i]")} + ${l(i,"fix[xb + n + i]")}`)}
  ${w(a,"ofn[fb + i]",`${l(t,"fn_[fb + i]")} + ${l(i,"fix[xb + 2u * n + i]")}`)}
  ${w(a,"ofn[fb + n + i]",`${l(t,"fn_[fb + n + i]")} + ${l(i,"fix[xb + 3u * n + i]")}`)}
}`},li=(s="f32",t="f32",i="f32",r="f32",a="f32")=>{let n=[s,t,i,r,a].some(c=>c==="f16");return`${O(n)}
struct D { w: u32, h: u32, gw: u32, gh: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read",i,"fp")}
${g(4,"read",r,"fn_")}
${g(5,"read_write",a,"o")}
fn lumaAt(isA: bool, px: f32, py: f32, n: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let i00 = y0 * d.w + x0; let i10 = y0 * d.w + x1; let i01 = y1 * d.w + x0; let i11 = y1 * d.w + x1;
  var r = 0.0; var g = 0.0; var bl = 0.0;
  if (isA) {
    r = mix(mix(${l(s,"a[i00]")}, ${l(s,"a[i10]")}, tx), mix(${l(s,"a[i01]")}, ${l(s,"a[i11]")}, tx), ty);
    g = mix(mix(${l(s,"a[n + i00]")}, ${l(s,"a[n + i10]")}, tx), mix(${l(s,"a[n + i01]")}, ${l(s,"a[n + i11]")}, tx), ty);
    bl = mix(mix(${l(s,"a[2u * n + i00]")}, ${l(s,"a[2u * n + i10]")}, tx), mix(${l(s,"a[2u * n + i01]")}, ${l(s,"a[2u * n + i11]")}, tx), ty);
  } else {
    r = mix(mix(${l(t,"b[i00]")}, ${l(t,"b[i10]")}, tx), mix(${l(t,"b[i01]")}, ${l(t,"b[i11]")}, tx), ty);
    g = mix(mix(${l(t,"b[n + i00]")}, ${l(t,"b[n + i10]")}, tx), mix(${l(t,"b[n + i01]")}, ${l(t,"b[n + i11]")}, tx), ty);
    bl = mix(mix(${l(t,"b[2u * n + i00]")}, ${l(t,"b[2u * n + i10]")}, tx), mix(${l(t,"b[2u * n + i01]")}, ${l(t,"b[2u * n + i11]")}, tx), ty);
  }
  return 0.299 * r + 0.587 * g + 0.114 * bl;
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.gw || gid.y >= d.gh) { return; }
  let ng = d.gw * d.gh; let gi = gid.y * d.gw + gid.x; let bi = gid.z; let n = d.w * d.h;
  var fx = 0.0; var fy = 0.0; var nx = 0.0; var ny = 0.0;
  if (bi < 4u) {
    let fb = bi * 2u * ng;
    fx = ${l(i,"fp[fb + gi]")} * 4.0; fy = ${l(i,"fp[fb + ng + gi]")} * 4.0;
    nx = ${l(r,"fn_[fb + gi]")} * 4.0; ny = ${l(r,"fn_[fb + ng + gi]")} * 4.0;
  }
  let ob = bi * 16u * ng;
  for (var sy = 0u; sy < 4u; sy++) {
    for (var sx = 0u; sx < 4u; sx++) {
      let x = f32(gid.x * 4u + sx); let y = f32(gid.y * 4u + sy);
      let ch = sy * 4u + sx;
      ${w(a,"o[ob + ch * ng + gi]","abs(lumaAt(true, x + fx, y + fy, n) - lumaAt(false, x + nx, y + ny, n))")}
    }
  }
}`};function di(s,t,i,r,a,n,c,f,e,u,o,d,p,y){let k=[i,r,a,n,c,f,e,u,o,d,p,y].some(b=>b==="f16"),_=u==="snorm8"?3:9,$=(b,U,v)=>u==="snorm8"&&i==="snorm8"?`${b} = ${U}[${v}];`:w(u,b,l(i,`${U}[${v}]`));return`${O(k)}
struct D { gw: u32, gh: u32, cf: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",i,"c2")}
${g(2,"read",r,"c2s")}
${g(3,"read",a,"fd")}
${g(4,"read",n,"fds")}
${g(5,"read",c,"lg")}
${g(6,"read",f,"fp")}
${g(7,"read",e,"fn_")}
${g(8,"read_write",u,"oc2")}
${g(9,"read_write",o,"ofd")}
${g(10,"read_write",d,"op_")}
${g(11,"read_write",p,"ost")}
${g(12,"read_write",y,"ofl")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.gw || gid.y >= d.gh) { return; }
  let n = d.gw * d.gh; let i = gid.y * d.gw + gid.x;
  var mx = ${l(c,"lg[i]")};
  for (var k = 1u; k < ${s}u; k++) { mx = max(mx, ${l(c,"lg[k * n + i]")}); }
  var se = 0.0;
  for (var k = 0u; k < ${s}u; k++) { se += exp(${l(c,"lg[k * n + i]")} - mx); }
  for (var k = 0u; k < ${s}u; k++) {
    let pr = exp(${l(c,"lg[k * n + i]")} - mx) / max(se, 1e-12);
    ${w(d,"op_[k * n + i]","pr")}
    ${w(p,"ost[k * n + i]","0.0")}
    for (var w = 0u; w < ${_}u; w++) {
      ${$(`oc2[(k * ${_}u + w) * n + i]`,"c2",`(k * ${_}u + w) * n + i`)}
    }
    for (var c = 0u; c < ${t}u; c++) {
      ${w(o,"ofd[(k * d.cf + c) * n + i]",l(a,"fd[(k * d.cf + c) * n + i]"))}
    }
    let fb = k * 2u * n;
    ${w(y,"ofl[(k * 4u + 0u) * n + i]",`${l(f,"fp[fb + i]")} * 4.0`)}
    ${w(y,"ofl[(k * 4u + 1u) * n + i]",`${l(f,"fp[fb + n + i]")} * 4.0`)}
    ${w(y,"ofl[(k * 4u + 2u) * n + i]",`${l(e,"fn_[fb + i]")} * 4.0`)}
    ${w(y,"ofl[(k * 4u + 3u) * n + i]",`${l(e,"fn_[fb + n + i]")} * 4.0`)}
  }
  ${w(d,`op_[${s}u * n + i]`,"0.0")}
  ${w(p,`ost[${s}u * n + i]`,"1.0")}
  for (var w = 0u; w < ${_}u; w++) {
    ${u==="snorm8"&&r==="snorm8"?`oc2[(${s}u * ${_}u + w) * n + i] = c2s[w * n + i];`:w(u,`oc2[(${s}u * ${_}u + w) * n + i]`,l(r,"c2s[w * n + i]"))}
  }
  for (var c = 0u; c < ${t}u; c++) {
    ${w(o,`ofd[(${s}u * d.cf + c) * n + i]`,l(n,"fds[c * n + i]"))}
  }
}`}function ci(s,t,i,r,a,n,c,f,e,u){let o=[t,i,r,a,n,c,f,e,u].some(d=>d==="f16");return`${O(o)}
struct D { w: u32, h: u32, gw: u32, gh: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"a")}
${g(2,"read",i,"b")}
${g(3,"read",r,"fl")}
${g(4,"read",a,"px")}
${g(5,"read",n,"l0")}
${g(6,"read_write",c,"olg")}
${g(7,"read_write",f,"omid")}
${g(8,"read_write",e,"ofl")}
${g(9,"read_write",u,"omk")}
fn warpRgb(isA: bool, x: u32, y: u32, dx: f32, dy: f32, n: u32) -> vec3f {
  let sx = clamp(f32(x) + dx, 0.0, f32(d.w - 1u)); let sy = clamp(f32(y) + dy, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let i00 = y0 * d.w + x0; let i10 = y0 * d.w + x1; let i01 = y1 * d.w + x0; let i11 = y1 * d.w + x1;
  if (isA) {
    return vec3f(
      mix(mix(${l(t,"a[i00]")}, ${l(t,"a[i10]")}, tx), mix(${l(t,"a[i01]")}, ${l(t,"a[i11]")}, tx), ty),
      mix(mix(${l(t,"a[n + i00]")}, ${l(t,"a[n + i10]")}, tx), mix(${l(t,"a[n + i01]")}, ${l(t,"a[n + i11]")}, tx), ty),
      mix(mix(${l(t,"a[2u * n + i00]")}, ${l(t,"a[2u * n + i10]")}, tx), mix(${l(t,"a[2u * n + i01]")}, ${l(t,"a[2u * n + i11]")}, tx), ty));
  }
  return vec3f(
    mix(mix(${l(i,"b[i00]")}, ${l(i,"b[i10]")}, tx), mix(${l(i,"b[i01]")}, ${l(i,"b[i11]")}, tx), ty),
    mix(mix(${l(i,"b[n + i00]")}, ${l(i,"b[n + i10]")}, tx), mix(${l(i,"b[n + i01]")}, ${l(i,"b[n + i11]")}, tx), ty),
    mix(mix(${l(i,"b[2u * n + i00]")}, ${l(i,"b[2u * n + i10]")}, tx), mix(${l(i,"b[2u * n + i01]")}, ${l(i,"b[2u * n + i11]")}, tx), ty));
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let pi = gid.y * d.w + gid.x;
  let ng = d.gw * d.gh; let gi = (gid.y >> 2u) * d.gw + (gid.x >> 2u);
  var lg: array<f32, ${(s+1)*2}>;
  var mx = -1e30;
  for (var k = 0u; k < ${s}u; k++) {
    let prior = ${l(n,"l0[k * ng + gi]")};
    let l0v = ${l(a,"px[(k * 2u + 0u) * n + pi]")} + prior;
    let l1v = ${l(a,"px[(k * 2u + 1u) * n + pi]")} + prior;
    lg[k * 2u + 0u] = l0v; lg[k * 2u + 1u] = l1v;
    mx = max(mx, max(l0v, l1v));
  }
  lg[${s*2}u] = ${l(a,`px[${s*2}u * n + pi]`)};
  lg[${s*2+1}u] = ${l(a,`px[${s*2+1}u * n + pi]`)};
  mx = max(mx, max(lg[${s*2}u], lg[${s*2+1}u]));
  var se = 0.0;
  for (var j = 0u; j < ${(s+1)*2}u; j++) {
    ${w(c,"olg[j * n + pi]","lg[j]")}
    se += exp(lg[j] - mx);
  }
  let inv = 1.0 / max(se, 1e-12);
  var mid = vec3f(0.0); var mk = 0.0; var fp = vec2f(0.0); var fnv = vec2f(0.0);
  for (var k = 0u; k < ${s}u; k++) {
    let w0 = exp(lg[k * 2u + 0u] - mx) * inv;
    let w1 = exp(lg[k * 2u + 1u] - mx) * inv;
    let wc = w0 + w1;
    let fk = vec2f(${l(r,"fl[(k * 4u + 0u) * ng + gi]")}, ${l(r,"fl[(k * 4u + 1u) * ng + gi]")});
    let nk = vec2f(${l(r,"fl[(k * 4u + 2u) * ng + gi]")}, ${l(r,"fl[(k * 4u + 3u) * ng + gi]")});
    mid += w0 * warpRgb(true, gid.x, gid.y, fk.x, fk.y, n) + w1 * warpRgb(false, gid.x, gid.y, nk.x, nk.y, n);
    mk += w0; fp += wc * fk; fnv += wc * nk;
  }
  let ws0 = exp(lg[${s*2}u] - mx) * inv;
  let ws1 = exp(lg[${s*2+1}u] - mx) * inv;
  mid += ws0 * vec3f(${l(t,"a[pi]")}, ${l(t,"a[n + pi]")}, ${l(t,"a[2u * n + pi]")})
       + ws1 * vec3f(${l(i,"b[pi]")}, ${l(i,"b[n + pi]")}, ${l(i,"b[2u * n + pi]")});
  mk += ws0;
  ${w(f,"omid[pi]","mid.x")}
  ${w(f,"omid[n + pi]","mid.y")}
  ${w(f,"omid[2u * n + pi]","mid.z")}
  ${w(e,"ofl[pi]","fp.x")}
  ${w(e,"ofl[n + pi]","fp.y")}
  ${w(e,"ofl[2u * n + pi]","fnv.x")}
  ${w(e,"ofl[3u * n + pi]","fnv.y")}
  ${w(u,"omk[pi]","mk")}
}`}var pi=(s="f32",t="f32",i="f32",r="f32",a="f32",n="f32")=>{let c=[s,t,i,r,a,n].some(f=>f==="f16");return`${O(c)}
struct D { w: u32, h: u32, hw: u32, hh: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read",i,"m")}
${g(4,"read",r,"fl")}
${g(5,"read",a,"mk")}
${g(6,"read_write",n,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.hw || gid.y >= d.hh) { return; }
  let n = d.w * d.h; let nh = d.hw * d.hh;
  let i0 = (gid.y * 2u) * d.w + (gid.x * 2u); let oi = gid.y * d.hw + gid.x;
  for (var c = 0u; c < 3u; c++) {
    ${w(n,"o[c * nh + oi]",`(${l(s,"a[c * n + i0]")} + ${l(s,"a[c * n + i0 + 1u]")} + ${l(s,"a[c * n + i0 + d.w]")} + ${l(s,"a[c * n + i0 + d.w + 1u]")}) * 0.25`)}
    ${w(n,"o[(3u + c) * nh + oi]",`(${l(t,"b[c * n + i0]")} + ${l(t,"b[c * n + i0 + 1u]")} + ${l(t,"b[c * n + i0 + d.w]")} + ${l(t,"b[c * n + i0 + d.w + 1u]")}) * 0.25`)}
    ${w(n,"o[(6u + c) * nh + oi]",`(${l(i,"m[c * n + i0]")} + ${l(i,"m[c * n + i0 + 1u]")} + ${l(i,"m[c * n + i0 + d.w]")} + ${l(i,"m[c * n + i0 + d.w + 1u]")}) * 0.25`)}
  }
  for (var c = 0u; c < 4u; c++) {
    ${w(n,"o[(9u + c) * nh + oi]",`(${l(r,"fl[c * n + i0]")} + ${l(r,"fl[c * n + i0 + 1u]")} + ${l(r,"fl[c * n + i0 + d.w]")} + ${l(r,"fl[c * n + i0 + d.w + 1u]")}) * 0.0125`)}
  }
  ${w(n,"o[13u * nh + oi]",`(${l(a,"mk[i0]")} + ${l(a,"mk[i0 + 1u]")} + ${l(a,"mk[i0 + d.w]")} + ${l(a,"mk[i0 + d.w + 1u]")}) * 0.25`)}
}`},gi=(s="f32",t="f32",i="f32",r="f32",a="f32")=>{let n=[s,t,i,r,a].some(c=>c==="f16");return`${O(n)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"fl")}
${g(2,"read",t,"mk")}
${g(3,"read",i,"rf")}
${g(4,"read_write",r,"ofl")}
${g(5,"read_write",a,"omk")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let gate = 1.0 / (1.0 + exp(-${l(i,"rf[5u * n + i]")}));
  let m0 = ${l(t,"mk[i]")};
  let mr = clamp(m0 + ${l(i,"rf[4u * n + i]")}, 0.0, 1.0);
  ${w(a,"omk[i]","mix(m0, mr, gate)")}
  for (var c = 0u; c < 4u; c++) {
    let f0 = ${l(s,"fl[c * n + i]")};
    ${w(r,"ofl[c * n + i]",`f0 + gate * ${l(i,"rf[c * n + i]")}`)}
  }
}`},hi=(s="f32",t="f32",i="f32",r="f32")=>`${O(s==="f16"||t==="f16"||i==="f16"||r==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"wp")}
${g(2,"read",t,"wn")}
${g(3,"read",i,"fl")}
${g(4,"read_write",r,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.y * 65535u * 256u + g.x;
  if (i >= d.n) { return; }
  let n = d.n;
  let r0 = ${l(s,"wp[i]")}; let g0 = ${l(s,"wp[n + i]")}; let b0 = ${l(s,"wp[2u * n + i]")};
  let r1 = ${l(t,"wn[i]")}; let g1 = ${l(t,"wn[n + i]")}; let b1 = ${l(t,"wn[2u * n + i]")};
  ${w(r,"o[i]","r0 * 2.0 - 1.0")}
  ${w(r,"o[n + i]","g0 * 2.0 - 1.0")}
  ${w(r,"o[2u * n + i]","b0 * 2.0 - 1.0")}
  ${w(r,"o[3u * n + i]","r1 * 2.0 - 1.0")}
  ${w(r,"o[4u * n + i]","g1 * 2.0 - 1.0")}
  ${w(r,"o[5u * n + i]","b1 * 2.0 - 1.0")}
  ${w(r,"o[6u * n + i]","(abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0)")}
  ${w(r,"o[7u * n + i]",`${l(i,"fl[i]")} * 0.0625`)}
  ${w(r,"o[8u * n + i]",`${l(i,"fl[n + i]")} * 0.0625`)}
  ${w(r,"o[9u * n + i]",`${l(i,"fl[2u * n + i]")} * 0.0625`)}
  ${w(r,"o[10u * n + i]",`${l(i,"fl[3u * n + i]")} * 0.0625`)}
}`,mi=(s="f32",t="f32",i="f32",r="f32")=>{let a=s==="f16"||t==="f16"||i==="f16"||r==="f16",n=f=>l(s,`im0[${f}]`),c=f=>l(t,`im1[${f}]`);return`${O(a)}
struct D { w2: u32, h2: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"im0")}
${g(2,"read",t,"im1")}
${g(3,"read",i,"fl")}
${g(4,"read_write",r,"o")}
fn sample0(c: u32, px: f32, py: f32, w: u32, h: u32, n: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let base = c * n;
  return mix(mix(${n("base + y0 * w + x0")}, ${n("base + y0 * w + x1")}, tx),
             mix(${n("base + y1 * w + x0")}, ${n("base + y1 * w + x1")}, tx), ty);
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
      let u0 = ${l(i,"fl[i]")}; let v0 = ${l(i,"fl[n + i]")}; let u1 = ${l(i,"fl[2u * n + i]")}; let v1 = ${l(i,"fl[3u * n + i]")};
      f0 += u0; f1 += v0; f2 += u1; f3 += v1;
      let p0x = fx + u0; let p0y = fy + v0;
      let p1x = fx + u1; let p1y = fy + v1;
      let r0 = sample0(0u, p0x, p0y, w, h, n);
      let g0 = sample0(1u, p0x, p0y, w, h, n);
      let b0 = sample0(2u, p0x, p0y, w, h, n);
      let r1 = sample1(0u, p1x, p1y, w, h, n);
      let g1 = sample1(1u, p1x, p1y, w, h, n);
      let b1 = sample1(2u, p1x, p1y, w, h, n);
      ${w(r,"o[(0u * 4u + sub) * n2 + oIdx]","r0 * 2.0 - 1.0")}
      ${w(r,"o[(1u * 4u + sub) * n2 + oIdx]","g0 * 2.0 - 1.0")}
      ${w(r,"o[(2u * 4u + sub) * n2 + oIdx]","b0 * 2.0 - 1.0")}
      ${w(r,"o[(3u * 4u + sub) * n2 + oIdx]","r1 * 2.0 - 1.0")}
      ${w(r,"o[(4u * 4u + sub) * n2 + oIdx]","g1 * 2.0 - 1.0")}
      ${w(r,"o[(5u * 4u + sub) * n2 + oIdx]","b1 * 2.0 - 1.0")}
      ${w(r,"o[(6u * 4u + sub) * n2 + oIdx]","(abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0)")}
    }
  }
  ${w(r,"o[28u * n2 + oIdx]","f0 * 0.015625")}
  ${w(r,"o[29u * n2 + oIdx]","f1 * 0.015625")}
  ${w(r,"o[30u * n2 + oIdx]","f2 * 0.015625")}
  ${w(r,"o[31u * n2 + oIdx]","f3 * 0.015625")}
}`},xi=(s,t="f32",i="f32",r="f32",a="f32")=>{let n=t==="f16"||i==="f16"||r==="f16"||a==="f16",c=e=>l(t,`im0[${e}]`),f=e=>l(i,`im1[${e}]`);return`${O(n)}
struct D { wr: u32, hr: u32, r: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"im0")}
${g(2,"read",i,"im1")}
${g(3,"read",r,"fl")}
${g(4,"read_write",a,"o")}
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
  return mix(mix(${f("base + y0 * w + x0")}, ${f("base + y0 * w + x1")}, tx),
             mix(${f("base + y1 * w + x0")}, ${f("base + y1 * w + x1")}, tx), ty);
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
      let p0x = fx + ${l(r,"fl[i]")}; let p0y = fy + ${l(r,"fl[n + i]")};
      let p1x = fx + ${l(r,"fl[2u * n + i]")}; let p1y = fy + ${l(r,"fl[3u * n + i]")};
${s?`      let y0 = sample0(0u, p0x, p0y, w, h, n);
      let y1 = sample1(0u, p1x, p1y, w, h, n);
      ${w(a,"o[(0u * rr + sub) * nr + oIdx]","y0")}
      ${w(a,"o[(1u * rr + sub) * nr + oIdx]","y1")}
      ${w(a,"o[(2u * rr + sub) * nr + oIdx]","abs(y0 - y1)")}`:`      let r0 = sample0(0u, p0x, p0y, w, h, n);
      let g0 = sample0(1u, p0x, p0y, w, h, n);
      let b0 = sample0(2u, p0x, p0y, w, h, n);
      let r1 = sample1(0u, p1x, p1y, w, h, n);
      let g1 = sample1(1u, p1x, p1y, w, h, n);
      let b1 = sample1(2u, p1x, p1y, w, h, n);
      ${w(a,"o[(0u * rr + sub) * nr + oIdx]","r0 * 2.0 - 1.0")}
      ${w(a,"o[(1u * rr + sub) * nr + oIdx]","g0 * 2.0 - 1.0")}
      ${w(a,"o[(2u * rr + sub) * nr + oIdx]","b0 * 2.0 - 1.0")}
      ${w(a,"o[(3u * rr + sub) * nr + oIdx]","r1 * 2.0 - 1.0")}
      ${w(a,"o[(4u * rr + sub) * nr + oIdx]","g1 * 2.0 - 1.0")}
      ${w(a,"o[(5u * rr + sub) * nr + oIdx]","b1 * 2.0 - 1.0")}
      ${w(a,"o[(6u * rr + sub) * nr + oIdx]","(abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0)")}`}
    }
  }
}`};function wi(s,t,i,r="f32",a="f32",n="f32",c="f32",f="f32",e=!1,u=0,o=4){let d=8/o,p=o*o,y=d*d,k=r==="f16"||a==="f16"||!e&&n==="f16"||c==="f16"||f==="f16",_=v=>l(r,`im0[${v}]`),$=v=>l(a,`im1[${v}]`),b=i?3:7,U=b*p+2;return`${O(k)}
struct D { wr: u32, hr: u32, p0: u32, p1: u32, mul: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",r,"im0")}
${g(2,"read",a,"im1")}
${e?"":`${g(3,"read",n,"fl")}
`}${g(e?3:4,"read",c,"gf")}
@group(0) @binding(${e?4:5}) var<storage, read> wt: array<f32>;
${g(e?5:6,"read_write",f,"o")}
var<workgroup> ps: array<f32, ${s*64}>;
fn bil(img: u32, c: u32, px: f32, py: f32, w: u32, h: u32) -> f32 {
  let sx = clamp(px, 0.0, f32(w - 1u)); let sy = clamp(py, 0.0, f32(h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w - 1u); let y1 = min(y0 + 1u, h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let b = c * w * h;
  if (img == 0u) {
    return mix(mix(${_("b + y0 * w + x0")}, ${_("b + y0 * w + x1")}, tx), mix(${_("b + y1 * w + x0")}, ${_("b + y1 * w + x1")}, tx), ty);
  }
  return mix(mix(${$("b + y0 * w + x0")}, ${$("b + y0 * w + x1")}, tx), mix(${$("b + y1 * w + x0")}, ${$("b + y1 * w + x1")}, tx), ty);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32, @builtin(workgroup_id) wg: vec3u) {
  let w = d.wr * ${o}u; let h = d.hr * ${o}u; let n = w * h; let nr = d.wr * d.hr;
  let x = g.x; let y = g.y;
  let inb = x < w && y < h;
  var v: array<f32, ${b}>;
  if (inb) {
    let i = y * w + x; let fx = f32(x); let fy = f32(y);
${e?`    let gsX = max((fx + 0.5) * ${(1/o).toFixed(8)} - 0.5, 0.0); let gsY = max((fy + 0.5) * ${(1/o).toFixed(8)} - 0.5, 0.0);
    let gx0 = u32(floor(gsX)); let gy0 = u32(floor(gsY));
    let gx1 = min(gx0 + 1u, d.wr - 1u); let gy1 = min(gy0 + 1u, d.hr - 1u);
    let gtx = gsX - f32(gx0); let gty = gsY - f32(gy0);
    let gx = mix(mix(${l(c,"gf[gy0 * d.wr + gx0]")}, ${l(c,"gf[gy0 * d.wr + gx1]")}, gtx),
                 mix(${l(c,"gf[gy1 * d.wr + gx0]")}, ${l(c,"gf[gy1 * d.wr + gx1]")}, gtx), gty) * d.mul;
    let gy = mix(mix(${l(c,"gf[nr + gy0 * d.wr + gx0]")}, ${l(c,"gf[nr + gy0 * d.wr + gx1]")}, gtx),
                 mix(${l(c,"gf[nr + gy1 * d.wr + gx0]")}, ${l(c,"gf[nr + gy1 * d.wr + gx1]")}, gtx), gty) * d.mul;
    let p0x = fx - gx; let p0y = fy - gy; let p1x = fx + gx; let p1y = fy + gy;`:`    let p0x = fx + ${l(n,"fl[i]")}; let p0y = fy + ${l(n,"fl[n + i]")};
    let p1x = fx + ${l(n,"fl[2u * n + i]")}; let p1y = fy + ${l(n,"fl[3u * n + i]")};`}
${i?`    let y0 = bil(0u, 0u, p0x, p0y, w, h); let y1 = bil(1u, 0u, p1x, p1y, w, h);
    v = array<f32, 3>(y0, y1, abs(y0 - y1));`:`    let r0 = bil(0u, 0u, p0x, p0y, w, h); let g0 = bil(0u, 1u, p0x, p0y, w, h); let b0 = bil(0u, 2u, p0x, p0y, w, h);
    let r1 = bil(1u, 0u, p1x, p1y, w, h); let g1 = bil(1u, 1u, p1x, p1y, w, h); let b1 = bil(1u, 2u, p1x, p1y, w, h);
    v = array<f32, 7>(r0 * 2.0 - 1.0, g0 * 2.0 - 1.0, b0 * 2.0 - 1.0, r1 * 2.0 - 1.0, g1 * 2.0 - 1.0, b1 * 2.0 - 1.0,
                      (abs(r0 - r1) + abs(g0 - g1) + abs(b0 - b1)) * (2.0 / 3.0));`}
  }
  let sub = (y % ${o}u) * ${o}u + (x % ${o}u);
  for (var k: u32 = 0u; k < ${s}u; k++) {
    var a = 0.0;
    if (inb) { for (var c: u32 = 0u; c < ${b}u; c++) { a += wt[k * ${U}u + c * ${p}u + sub] * v[c]; } }
    ps[k * 64u + li] = a;
  }
  workgroupBarrier();
${f==="i8"?`  let cout4 = ${s>>2}u;
  for (var t: u32 = li; t < ${y}u * cout4; t += 64u) {
    let cell = t / cout4; let g = t % cout4;
    let cx = wg.x * ${d}u + (cell % ${d}u); let cy = wg.y * ${d}u + (cell / ${d}u);
    if (cx >= d.wr || cy >= d.hr) { continue; }
    let ci = cy * d.wr + cx;
    let gf0 = ${l(c,"gf[ci]")}; let gf1 = ${l(c,"gf[nr + ci]")};
    let cBase = (cell / ${d}u) * ${o*8}u + (cell % ${d}u) * ${o}u;
    var rv = vec4f(0.0);
    for (var lane: u32 = 0u; lane < 4u; lane++) {
      let k = g * 4u + lane;
      var s = wt[${s*U}u + k] + wt[k * ${U}u + ${U-2}u] * gf0 + wt[k * ${U}u + ${U-1}u] * gf1;
      for (var j: u32 = 0u; j < ${p}u; j++) {
        s += ps[k * 64u + cBase + (j / ${o}u) * 8u + (j % ${o}u)];
      }
      rv[lane] = max(s, s * ${t.toFixed(6)});
    }
    o[g * nr + ci] = pack4x8snorm(rv * ${(1/(u*127)).toExponential(8)});
  }`:`  for (var t: u32 = li; t < ${s*y}u; t += 64u) {
    let cell = t / ${s}u; let k = t % ${s}u;
    let cx = wg.x * ${d}u + (cell % ${d}u); let cy = wg.y * ${d}u + (cell / ${d}u);
    if (cx >= d.wr || cy >= d.hr) { continue; }
    var s = wt[${s*U}u + k];
    for (var j: u32 = 0u; j < ${p}u; j++) {
      s += ps[k * 64u + ((cell / ${d}u) * ${o}u + j / ${o}u) * 8u + (cell % ${d}u) * ${o}u + (j % ${o}u)];
    }
    let ci = cy * d.wr + cx;
    s += wt[k * ${U}u + ${U-2}u] * ${l(c,"gf[ci]")} + wt[k * ${U}u + ${U-1}u] * ${l(c,"gf[nr + ci]")};
    ${w(f,"o[k * nr + ci]",`max(s, s * ${t.toFixed(6)})`)}
  }`}
}`}var bi=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { n: u32, p0: u32, p1: u32, p2: u32, v: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.y * 65535u * 256u + g.x;
  if (i >= d.n) { return; }
  ${w(t,"o[i]",`clamp(${l(s,"a[i]")} + d.v, 0.0, 1.0)`)}
}`,yi=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"base")}
${g(3,"read_write",i,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w || g.y >= d.h) { return; }
  let w2 = d.w >> 1u; let n1 = d.w * d.h; let n2 = w2 * (d.h >> 1u);
  let i1 = g.y * d.w + g.x;
  let i2 = (g.y >> 1u) * w2 + (g.x >> 1u);
  let sub = (g.y & 1u) * 2u + (g.x & 1u);
  for (var c: u32 = 0u; c < 4u; c++) {
    ${w(i,"o[c * n1 + i1]",`${l(t,"base[c * n1 + i1]")} + ${l(s,"a[(c * 4u + sub) * n2 + i2]")}`)}
  }
}`;function $i(s,t="f32",i="f32",r="f32",a=!1,n=2,c=4){let f=(n/c).toFixed(8),e=(1/c).toFixed(8);return`${O(t==="f16"||!s&&i==="f16"||r==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32, v: f32, q0: u32, q1: u32, q2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"a")}
${s?"":g(2,"read",i,"base")}
${g(s?2:3,"read_write",r,"o")}
fn ps(c: u32, x: u32, y: u32) -> f32 {
  let w4 = d.w / ${c}u; let n4 = w4 * (d.h / ${c}u);
  return ${l(t,`a[(c * ${n*n}u + (y % ${n}u) * ${n}u + (x % ${n}u)) * n4 + (y / ${n}u) * w4 + (x / ${n}u)]`)};
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w || g.y >= d.h) { return; }
  let w2 = d.w * ${n}u / ${c}u; let h2 = d.h * ${n}u / ${c}u;
  let sx = max((f32(g.x) + 0.5) * ${f} - 0.5, 0.0);
  let sy = max((f32(g.y) + 0.5) * ${f} - 0.5, 0.0);
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, w2 - 1u); let y1 = min(y0 + 1u, h2 - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  let n1 = d.w * d.h; let i1 = g.y * d.w + g.x;
${s?`  let m = mix(mix(ps(4u, x0, y0), ps(4u, x1, y0), tx), mix(ps(4u, x0, y1), ps(4u, x1, y1), tx), ty);
  ${w(r,"o[i1]","clamp(m + d.v, 0.0, 1.0)")}`:`${a?`  let w4 = d.w / ${c}u; let h4 = d.h / ${c}u; let n4 = w4 * h4;
  let gsX = max((f32(g.x) + 0.5) * ${e} - 0.5, 0.0);
  let gsY = max((f32(g.y) + 0.5) * ${e} - 0.5, 0.0);
  let gx0 = u32(floor(gsX)); let gy0 = u32(floor(gsY));
  let gx1 = min(gx0 + 1u, w4 - 1u); let gy1 = min(gy0 + 1u, h4 - 1u);
  let gtx = gsX - f32(gx0); let gty = gsY - f32(gy0);
  let gx = mix(mix(${l(i,"base[gy0 * w4 + gx0]")}, ${l(i,"base[gy0 * w4 + gx1]")}, gtx),
               mix(${l(i,"base[gy1 * w4 + gx0]")}, ${l(i,"base[gy1 * w4 + gx1]")}, gtx), gty) * d.v;
  let gy = mix(mix(${l(i,"base[n4 + gy0 * w4 + gx0]")}, ${l(i,"base[n4 + gy0 * w4 + gx1]")}, gtx),
               mix(${l(i,"base[n4 + gy1 * w4 + gx0]")}, ${l(i,"base[n4 + gy1 * w4 + gx1]")}, gtx), gty) * d.v;
  let bf = vec4f(-gx, -gy, gx, gy);
`:""}  for (var c: u32 = 0u; c < 4u; c++) {
    let v = mix(mix(ps(c, x0, y0), ps(c, x1, y0), tx), mix(ps(c, x0, y1), ps(c, x1, y1), tx), ty);
    ${w(r,"o[c * n1 + i1]",`${a?"bf[c]":l(i,"base[c * n1 + i1]")} + v`)}
  }`}
}`}var vi=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= d.w || g.y >= d.h) { return; }
  let w2 = d.w >> 1u; let n2 = w2 * (d.h >> 1u);
  let i1 = g.y * d.w + g.x;
  let i2 = (g.y >> 1u) * w2 + (g.x >> 1u);
  let sub = (g.y & 1u) * 2u + (g.x & 1u);
  let v = ${l(s,"a[(16u + sub) * n2 + i2]")};
  ${w(t,"o[i1]","1.0 / (1.0 + exp(-v))")}
}`,_i=(s="f32",t="f32",i="f32",r="f32")=>{let a=s==="f16"||t==="f16"||i==="f16"||r==="f16",n=k=>l(s,`prev[${k}]`),c=k=>l(t,`fa[${k}]`),f=k=>l(i,`fb[${k}]`),e=t==="snorm8"?"c":"base",u=i==="snorm8"?"c":"base",o=t==="snorm8"?"unpack4x8snorm(fa[((c >> 2u) * gn) + gi])[c & 3u]":l(t,"fa[base + gi]"),d=i==="snorm8"?"unpack4x8snorm(fb[((c >> 2u) * gn) + gi])[c & 3u]":l(i,"fb[base + gi]"),p=t==="snorm8"?`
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
}`,y=i==="snorm8"?`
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
  return mix(mix(${f("chBase + y0 * d.gw + x0")}, ${f("chBase + y0 * d.gw + x1")}, tx),
             mix(${f("chBase + y1 * d.gw + x0")}, ${f("chBase + y1 * d.gw + x1")}, tx), ty);
}`;return`${O(a)}
struct D { pw: u32, ph: u32, gw: u32, gh: u32, k: u32, fc: u32, gate: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"prev")}
${g(2,"read",t,"fa")}
${g(3,"read",i,"fb")}
${g(4,"read_write",r,"o")}
fn samplePrev(chBase: u32, px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.pw - 1u)); let sy = clamp(py, 0.0, f32(d.ph - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.pw - 1u); let y1 = min(y0 + 1u, d.ph - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${n("chBase + y0 * d.pw + x0")}, ${n("chBase + y0 * d.pw + x1")}, tx),
             mix(${n("chBase + y1 * d.pw + x0")}, ${n("chBase + y1 * d.pw + x1")}, tx), ty);
}${p}${y}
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
      let sx = f32(fx) - 2.0 * ${l(s,"prev[pi]")};
      let sy = f32(fy) - 2.0 * ${l(s,"prev[pn + pi]")};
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
      let wp = sampleFa(${e}, fx - d0.x, fy - d0.y);
      let wn = sampleFb(${u}, fx + d0.x, fy + d0.y);
      dot1 += wp * wn; na1 += wp * wp; nb1 += wn * wn;
      let a0 = ${o}; let b0 = ${d};
      dot0 += a0 * b0; na0 += a0 * a0; nb0 += b0 * b0;
    }
    let c1 = dot1 / max(sqrt(na1) * sqrt(nb1), 1e-6);
    let c0 = dot0 / max(sqrt(na0) * sqrt(nb0), 1e-6);
    if (!(c1 > c0)) { d0 = vec2f(0.0); }
  }
  ${w(r,"o[gi]","d0.x")} ${w(r,"o[gn + gi]","d0.y")}
}`},ki=(s="f32",t="f32")=>{let i=s==="f16"||t==="f16",r=a=>l(s,`prev[${a}]`);return`${O(i)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"prev")}
${g(2,"read_write",t,"o")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let sx = clamp(f32(gid.x) - 2.0 * ${r("i")}, 0.0, f32(d.w - 1u));
  let sy = clamp(f32(gid.y) - 2.0 * ${r("n + i")}, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  for (var c = 0u; c < 2u; c++) {
    let b = c * n;
    ${w(t,"o[b + i]",`mix(mix(${r("b + y0 * d.w + x0")}, ${r("b + y0 * d.w + x1")}, tx),
                      mix(${r("b + y1 * d.w + x0")}, ${r("b + y1 * d.w + x1")}, tx), ty)`)}
  }
}`},Pi=(s,t,i,r,a,n)=>{let c=[t,i,r,a,n].includes("f16"),f=(d,p)=>p==="snorm8"?y=>`unpack4x8snorm(${d}[(c >> 2u) * n + ${y}])[c & 3u]`:y=>l(p,`${d}[c * n + ${y}]`),e=f("fa",t),u=f("fb",i),o=(d,p)=>`
fn ${d}(c: u32, px: f32, py: f32) -> f32 {
  let n = d.w * d.h;
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${p("y0 * d.w + x0")}, ${p("y0 * d.w + x1")}, tx), mix(${p("y1 * d.w + x0")}, ${p("y1 * d.w + x1")}, tx), ty);
}`;return`${O(c)}
struct D { w: u32, h: u32, fc: u32, p0: u32, margin: f32, f0: f32, f1: f32, f2: f32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"fa")}
${g(2,"read",i,"fb")}
${g(3,"read",r,"dc")}
${g(4,"read",a,"dp")}
${g(5,"read_write",n,"o")}
${o("sampleA",e)}${o("sampleB",u)}
fn cosAt(fx: f32, fy: f32, v: vec2f) -> f32 {
  var dt = 0.0; var na = 0.0; var nb = 0.0;
  for (var c = 0u; c < d.fc; c++) {
    let a = sampleA(c, fx - v.x, fy - v.y); let b = sampleB(c, fx + v.x, fy + v.y);
    dt += a * b; na += a * a; nb += b * b;
  }
  return dt / max(sqrt(na) * sqrt(nb), 1e-6);
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  let fx = f32(gid.x); let fy = f32(gid.y);
  let vc = vec2f(${l(r,"dc[i]")}, ${l(r,"dc[n + i]")});
  let vp = vec2f(${l(a,"dp[i]")}, ${l(a,"dp[n + i]")});
  let c0 = cosAt(fx, fy, vec2f(0.0));
  let cp = cosAt(fx, fy, vp);
  let ok = dot(vp, vp) > 1e-4 && cp > c0 + 1e-3;
${s?`  let dd = select(vec2f(0.0), clamp((vp - vc) * 0.25, vec2f(-4.0), vec2f(4.0)), ok);
  ${w(n,"o[i]","dd.x")} ${w(n,"o[n + i]","dd.y")} ${w(n,"o[2u * n + i]","select(0.0, cp, ok)")}`:`  let cu = cosAt(fx, fy, vc);
  let v = select(vc, vp, ok && cp >= cu - d.margin);
  ${w(n,"o[i]","v.x")} ${w(n,"o[n + i]","v.y")}`}
}`},Ui=(s="f32",t="f32",i="f32",r="f32")=>`${O(s==="f16"||t==="f16"||i==="f16"||r==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read_write",i,"sa")}
${g(4,"read_write",r,"sb")}
fn A(x: i32, y: i32) -> f32 { return ${l(s,"a[u32(clamp(y, 0, i32(d.h) - 1)) * d.w + u32(clamp(x, 0, i32(d.w) - 1))]")}; }
fn B(x: i32, y: i32) -> f32 { return ${l(t,"b[u32(clamp(y, 0, i32(d.h) - 1)) * d.w + u32(clamp(x, 0, i32(d.w) - 1))]")}; }
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let x = i32(gid.x); let y = i32(gid.y);
  let n = d.w * d.h; let i = gid.y * d.w + gid.x;
  ${w(i,"sa[i]",l(s,"a[i]"))}
  ${w(i,"sa[n + i]","(A(x + 1, y - 1) + 2.0 * A(x + 1, y) + A(x + 1, y + 1) - A(x - 1, y - 1) - 2.0 * A(x - 1, y) - A(x - 1, y + 1)) / 8.0")}
  ${w(i,"sa[2u * n + i]","(A(x - 1, y + 1) + 2.0 * A(x, y + 1) + A(x + 1, y + 1) - A(x - 1, y - 1) - 2.0 * A(x, y - 1) - A(x + 1, y - 1)) / 8.0")}
  ${w(r,"sb[i]",l(t,"b[i]"))}
  ${w(r,"sb[n + i]","(B(x + 1, y - 1) + 2.0 * B(x + 1, y) + B(x + 1, y + 1) - B(x - 1, y - 1) - 2.0 * B(x - 1, y) - B(x - 1, y + 1)) / 8.0")}
  ${w(r,"sb[2u * n + i]","(B(x - 1, y + 1) + 2.0 * B(x, y + 1) + B(x + 1, y + 1) - B(x - 1, y - 1) - 2.0 * B(x, y - 1) - B(x + 1, y - 1)) / 8.0")}
}`,Fi=(s="f32",t="f32",i="f32",r="f32")=>{let a=s==="f16"||t==="f16"||i==="f16"||r==="f16",n=f=>l(s,`sa[${f}]`),c=f=>l(t,`sb[${f}]`);return`${O(a)}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"sa")}
${g(2,"read",t,"sb")}
${g(3,"read",i,"fl")}
${g(4,"read_write",r,"rg")}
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
    r[c] = mix(mix(${n("base + i00")}, ${n("base + i01")}, tx), mix(${n("base + i10")}, ${n("base + i11")}, tx), ty);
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
  let dx = ${l(i,"fl[i]")}; let dy = ${l(i,"fl[n + i]")};
  let va = sample3A(f32(gid.x) - dx, f32(gid.y) - dy);
  let vb = sample3B(f32(gid.x) + dx, f32(gid.y) + dy);
  ${w(r,"rg[i]","vb.x - va.x")}
  ${w(r,"rg[n + i]","vb.y + va.y")}
  ${w(r,"rg[2u * n + i]","vb.z + va.z")}
}`};function Ei(s,t="f32",i="f32",r="f32",a="f32"){let n=8+2*s,c=2*s+1;return`${O(t==="f16"||i==="f16"||r==="f16"||a==="f16")}
struct D { w: u32, h: u32, hw: u32, first: u32, robust: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"rg")}
${g(2,"read",i,"fl")}
${g(3,"read_write",r,"best")}
${g(4,"read_write",a,"wr")}
var<workgroup> shR: array<f32, ${n*n}>;
var<workgroup> shH: array<vec2f, ${n*8}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let n = d.w * d.h;
  let bx = i32(wid.x * 8u) - ${s}; let by = i32(wid.y * 8u) - ${s};
  for (var t = li; t < ${n*n}u; t += 64u) {
    let gx = bx + i32(t % ${n}u); let gy = by + i32(t / ${n}u);
    var v = 0.0;
    if (gx >= 0 && gx < i32(d.w) && gy >= 0 && gy < i32(d.h)) { v = ${l(t,"rg[u32(gy) * d.w + u32(gx)]")}; }
    shR[t] = v;
  }
  workgroupBarrier();
  for (var t = li; t < ${n*8}u; t += 64u) {
    let lx = t % 8u; let sy = t / 8u;
    let row = sy * ${n}u + lx;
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
  if (d.first != 0u || e < ${l(r,"best[2u * n + i]")}) {
    ${w(r,"best[i]",l(i,"fl[i]"))}
    ${w(r,"best[n + i]",l(i,"fl[n + i]"))}
    ${w(r,"best[2u * n + i]","e")}
  }
  ${w(a,"wr[i]",`select(1.0, 1.0 / max(1.0, abs(${l(t,"rg[i]")} - mr)), d.robust != 0u)`)}
}`}function Bi(s,t="f32",i="f32",r="f32",a="f32"){let n=8+2*s,c=2*s+1;return`${O(t==="f16"||i==="f16"||r==="f16"||a==="f16")}
struct D { w: u32, h: u32, p0: u32, p1: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",t,"rg")}
${g(2,"read",i,"wr")}
${g(3,"read",r,"flIn")}
${g(4,"read_write",a,"flOut")}
var<workgroup> shV: array<vec4f, ${n*n}>;
var<workgroup> shH0: array<vec4f, ${n*8}>;
var<workgroup> shH1: array<vec4f, ${n*8}>;
var<workgroup> shH2: array<f32, ${n*8}>;
@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let li = lid.y * 8u + lid.x;
  let n = d.w * d.h;
  let bx = i32(wid.x * 8u) - ${s}; let by = i32(wid.y * 8u) - ${s};
  for (var t = li; t < ${n*n}u; t += 64u) {
    let gx = bx + i32(t % ${n}u); let gy = by + i32(t / ${n}u);
    var v = vec4f(0.0);
    if (gx >= 0 && gx < i32(d.w) && gy >= 0 && gy < i32(d.h)) {
      let j = u32(gy) * d.w + u32(gx);
      v = vec4f(${l(i,"wr[j]")}, ${l(t,"rg[j]")}, ${l(t,"rg[n + j]")}, ${l(t,"rg[2u * n + j]")});
    }
    shV[t] = v;
  }
  workgroupBarrier();
  for (var t = li; t < ${n*8}u; t += 64u) {
    let lx = t % 8u; let sy = t / 8u;
    let row = sy * ${n}u + lx;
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
  ${w(a,"flOut[i]",`${l(r,"flIn[i]")} + st.x`)}
  ${w(a,"flOut[n + i]",`${l(r,"flIn[n + i]")} + st.y`)}
}`}var Gi=(s="f32",t="f32")=>`${O(s==="f16"||t==="f16")}
struct D { w: u32, h: u32, hw: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"rg")}
${g(2,"read_write",t,"eh")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let row = gid.y * d.w;
  let hw = i32(d.hw); let x0 = max(0, i32(gid.x) - hw); let x1 = min(i32(d.w) - 1, i32(gid.x) + hw);
  var sr = 0.0; var srr = 0.0;
  for (var x = x0; x <= x1; x++) {
    let r = ${l(s,"rg[row + u32(x)]")};
    sr += r; srr += r * r;
  }
  let i = row + gid.x;
  ${w(t,"eh[i]","sr")} ${w(t,"eh[n + i]","srr")}
}`,zi=(s="f32",t="f32",i="f32",r="f32",a="f32")=>`${O(s==="f16"||t==="f16"||i==="f16"||r==="f16"||a==="f16")}
struct D { w: u32, h: u32, hw: u32, first: u32, robust: u32, p0: u32, p1: u32, p2: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"eh")}
${g(2,"read",t,"rg")}
${g(3,"read",i,"fl")}
${g(4,"read_write",r,"best")}
${g(5,"read_write",a,"wr")}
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
    sr += ${l(s,"eh[j]")}; srr += ${l(s,"eh[n + j]")};
  }
  let mr = sr / cnt;
  let e = srr / cnt - mr * mr;
  if (d.first != 0u || e < ${l(r,"best[2u * n + i]")}) {
    ${w(r,"best[i]",l(i,"fl[i]"))}
    ${w(r,"best[n + i]",l(i,"fl[n + i]"))}
    ${w(r,"best[2u * n + i]","e")}
  }
  ${w(a,"wr[i]",`select(1.0, 1.0 / max(1.0, abs(${l(t,"rg[i]")} - mr)), d.robust != 0u)`)}
}`,Mi=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { w: u32, h: u32, hw: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"rg")}
${g(2,"read",t,"wr")}
${g(3,"read_write",i,"bh")}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= d.w || gid.y >= d.h) { return; }
  let n = d.w * d.h; let row = gid.y * d.w;
  let hw = i32(d.hw); let x0 = max(0, i32(gid.x) - hw); let x1 = min(i32(d.w) - 1, i32(gid.x) + hw);
  var s0 = 0.0; var s1 = 0.0; var s2 = 0.0; var s3 = 0.0;
  var s4 = 0.0; var s5 = 0.0; var s6 = 0.0; var s7 = 0.0; var s8 = 0.0;
  for (var x = x0; x <= x1; x++) {
    let j = row + u32(x);
    let w = ${l(t,"wr[j]")};
    let r = ${l(s,"rg[j]")}; let gx = ${l(s,"rg[n + j]")}; let gy = ${l(s,"rg[2u * n + j]")};
    let wgx = w * gx; let wgy = w * gy;
    s0 += w; s1 += wgx; s2 += wgy; s3 += w * r;
    s4 += wgx * gx; s5 += wgx * gy; s6 += wgy * gy; s7 += wgx * r; s8 += wgy * r;
  }
  let i = row + gid.x;
  ${w(i,"bh[i]","s0")} ${w(i,"bh[n + i]","s1")} ${w(i,"bh[2u * n + i]","s2")} ${w(i,"bh[3u * n + i]","s3")}
  ${w(i,"bh[4u * n + i]","s4")} ${w(i,"bh[5u * n + i]","s5")} ${w(i,"bh[6u * n + i]","s6")} ${w(i,"bh[7u * n + i]","s7")} ${w(i,"bh[8u * n + i]","s8")}
}`,Ri=(s="f32",t="f32",i="f32")=>`${O(s==="f16"||t==="f16"||i==="f16")}
struct D { w: u32, h: u32, hw: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"bh")}
${g(2,"read",t,"flIn")}
${g(3,"read_write",i,"flOut")}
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
    s0 += ${l(s,"bh[j]")}; s1 += ${l(s,"bh[n + j]")}; s2 += ${l(s,"bh[2u * n + j]")}; s3 += ${l(s,"bh[3u * n + j]")};
    s4 += ${l(s,"bh[4u * n + j]")}; s5 += ${l(s,"bh[5u * n + j]")}; s6 += ${l(s,"bh[6u * n + j]")}; s7 += ${l(s,"bh[7u * n + j]")}; s8 += ${l(s,"bh[8u * n + j]")};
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
  ${w(i,"flOut[i]",`${l(t,"flIn[i]")} + st.x`)}
  ${w(i,"flOut[n + i]",`${l(t,"flIn[n + i]")} + st.y`)}
}`,Ai=(s="f32",t="f32",i="f32",r="f32")=>{let a=s==="f16"||t==="f16"||i==="f16"||r==="f16",n=f=>l(s,`a[${f}]`),c=f=>l(t,`b[${f}]`);return`${O(a)}
struct D { w: u32, h: u32, s: u32, p0: u32 };
@group(0) @binding(0) var<uniform> d: D;
${g(1,"read",s,"a")}
${g(2,"read",t,"b")}
${g(3,"read",i,"best")}
${g(4,"read_write",r,"o")}
fn sampleA(px: f32, py: f32) -> f32 {
  let sx = clamp(px, 0.0, f32(d.w - 1u)); let sy = clamp(py, 0.0, f32(d.h - 1u));
  let x0 = u32(floor(sx)); let y0 = u32(floor(sy));
  let x1 = min(x0 + 1u, d.w - 1u); let y1 = min(y0 + 1u, d.h - 1u);
  let tx = sx - f32(x0); let ty = sy - f32(y0);
  return mix(mix(${n("y0 * d.w + x0")}, ${n("y0 * d.w + x1")}, tx), mix(${n("y1 * d.w + x0")}, ${n("y1 * d.w + x1")}, tx), ty);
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
      let c = vec2f(${l(i,"best[qi]")}, ${l(i,"best[n + qi]")});
      let wgt = 1.0 / max(1.0, abs(sampleB(f32(x) + c.x, f32(y) + c.y) - sampleA(f32(x) - c.x, f32(y) - c.y)));
      num += wgt * c; den += wgt;
    }
  }
  ${w(r,"o[i]","num.x / den")} ${w(r,"o[n + i]","num.y / den")}
}`},Ue=class s{constructor(t,i,r,a,n,c,f={}){this.device=t;this.ir=i;this.weights=r;this.w=a;this.h=n;this.cfg=c;this.opts=f;this.f16=f.f16??t.features.has("shader-f16");let e=typeof navigator<"u"&&navigator.gpu?.wgslLanguageFeatures?.has("packed_4x8_integer_dot_product")===!0;this.hasDot4=(f.dot4??e)&&e,this.hasDot4&&(f.fuse??!0)&&this.initI8Scales()}device;ir;weights;w;h;cfg;opts;kind="wgsl";bufs=new Map;steps=[];stepsCached=[];cachePairs=[];owned=[];pipeCache=new Map;get hasFrameCache(){return this.cachePairs.length>0}convCfgs={};f16;hasDot4;i8Scale=new Map;initI8Scales(){let t=this.ir,i=new Set(["img0","img1","prev_flow","flow_grid","flow","mask","region_flows","region_logits","region_ref"]),r=ot(t,this.weights,this.w,this.h,()=>"f16"),a=new Set(r.flatMap(f=>f.ops)),n=new Map,c=new Map;t.ops.forEach((f,e)=>{for(let u of Pe(f)){let o=n.get(u);o||n.set(u,o=[]),o.push(e)}if(f.op==="conv"&&Array.isArray(f.in)){if(f.in.forEach((u,o)=>{let d=c.get(u);d||c.set(u,d=[]),d.push({oi:e,inIdx:o})}),f.res){let u=c.get(f.res);u||c.set(f.res,u=[]),u.push({oi:e,inIdx:-1})}}else for(let u of ke(f)){let o=c.get(u);o||c.set(u,o=[]),o.push({oi:e,inIdx:-1})}});for(let[f,e]of Object.entries(t.tensors)){if((e.st??"f16")!=="f16"||e.c%4!==0||i.has(f))continue;let u=n.get(f),o=c.get(f);if(!u?.length||!o?.length||!u.every(k=>!a.has(k)&&t.ops[k].op==="conv"&&t.ops[k].act!=="tanh_snorm8"))continue;let p;o.every(({oi:k,inIdx:_})=>{if(a.has(k)||_<0)return!1;let $=t.ops[k];return $.op!=="conv"||$.qin==null||$.ws==null||($.cin??0)<4||($.in_scale?.[_]??1)!==1?!1:(p===void 0&&(p=$.qin),Math.abs($.qin-p)<=1e-12)})&&p!==void 0&&p>0&&this.i8Scale.set(f,p)}}storageOf(t){if(this.i8Scale.has(t))return"i8";if(!this.f16)return"f32";let i=this.ir.tensors[t]?.st;return i==="f16"?"f16":i==="snorm8"?"snorm8":"f32"}external=new Set;static async create(t,i,r,a,n,c,f){if(a%32||n%32)throw new Error("input size must be a multiple of 32");let e=new s(t,i,r,a,n,c,f);for(let[u,o]of Object.entries(i.tensors)){let d=e.storageOf(u),p=(o.batch??1)*(d==="snorm8"||d==="i8"?Math.ceil(o.c/4):o.c)*(n/o.s)*(a/o.s);e.bufs.set(u,e.buffer(p*(d==="f16"?2:4),u))}return e}buffer(t,i,r=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let a=this.device.createBuffer({size:Math.max(16,Math.ceil(t/16)*16),usage:r,label:i});return this.owned.push(a),a}uniform(t,i=[]){let r=this.buffer(32,"dims",GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),a=new ArrayBuffer(32);return new Uint32Array(a,0,8).set(t),i.length&&new Float32Array(a,16,4).set(i),this.device.queue.writeBuffer(r,0,a),r}pipeline(t){let i=this.pipeCache.get(t);return i||(i=this.device.createComputePipelineAsync({layout:"auto",compute:{module:this.device.createShaderModule({code:t}),entryPoint:"main"}}),this.pipeCache.set(t,i)),i}dims(t){let i=this.ir.tensors[t];return{c:i.c,w:this.w/i.s,h:this.h/i.s}}async bind(t,i){this.bufs.set("flow",i),this.external.add("flow"),await this.build(t)}async bindNamed(t){for(let[i,r]of Object.entries(t))this.bufs.set(i,r),this.external.add(i);await this.build([])}async build(t){let i=this.device,r=this.ir,a=0,n,c=!1,f=(h,m,x)=>{this.steps.push({pipe:h,wg:x,op:a,label:n,img0Only:c,bind:i.createBindGroup({layout:h.getBindGroupLayout(0),entries:m.map((F,j)=>({binding:j,resource:{buffer:F}}))})})},e=this.opts.fuse??!0,u=e?ot(r,this.weights,this.w,this.h,h=>this.storageOf(h)):[],o=new Set(u.flatMap(h=>h.ops)),d=u.map(h=>({ops:h.ops,reads:h.reads,writes:h.ops.flatMap(m=>Pe(r.ops[m])),group:h}));r.ops.forEach((h,m)=>{o.has(m)||d.push({ops:[m],reads:ke(h),writes:Pe(h)})});let p=new Set(d.flatMap(h=>h.writes)),y=new Set(this.external);for(let h of d)for(let m of h.writes)d.some(x=>x!==h&&x.reads.includes(m))&&y.add(m);let k=new Set,_=d.sort((h,m)=>Math.min(...h.ops)-Math.min(...m.ops)),$=[];for(;_.length;){let h=_.findIndex(x=>x.reads.every(F=>k.has(F)||!p.has(F)));if(h<0)throw new Error("fusion: no schedulable op");let[m]=_.splice(h,1);$.push(m),m.writes.forEach(x=>k.add(x))}let b=new Map([["img0","img0"],["img1","img1"]]),U=new Map([["img0","SRC"],["img1","SRC"]]),v=new Map;r.ops.forEach((h,m)=>{for(let x of Pe(h))v.set(x,m)});let P=h=>{let m=ke(h);if(!m.length)return"mixed";let x;for(let F of m){let j=b.get(F)??"mixed";if(j==="mixed"||x&&x!==j)return"mixed";x=j}return x??"mixed"},T=h=>{if(U.has(h))return U.get(h);let m=v.get(h);if(m===void 0)return`EXT:${h}`;let x=r.ops[m],F=r.tensors[h],j=ke(x).map(T).join(","),C=x.op==="conv"?`conv(${x.cin},${x.cout},${x.k},${x.s},${x.p},${x.act},${x.w},${x.b},${F.c},${F.s};${j})`:x.op==="pool"||x.op==="unshuffle"?`${x.op}(${x.r},${x.mul??1},${F.c},${F.s};${j})`:x.op==="norm"?`norm(${x.mul??1},${x.eps??1e-4},${F.c},${F.s};${j})`:`op(${x.op},${m})`;return U.set(h,C),C};for(let h of r.ops){let m=P(h);for(let x of Pe(h))b.set(x,m)}let G=new Set;for(let h of $)h.writes.length&&h.writes.every(m=>b.get(m)==="img0")&&h.reads.every(m=>b.get(m)==="img0")&&G.add(h);let E=new Set;for(let h of $)if(!G.has(h))for(let m of h.reads)b.get(m)==="img0"&&E.add(m);let M=new Map;for(let h of p)b.get(h)==="img1"&&M.set(T(h),h);let z=[],B=G.size>0&&E.size>0;for(let h of E){if(h==="img0")continue;let m=M.get(T(h));if(!m||!y.has(h)){B=!1;break}let x=this.bufs.get(h),F=this.bufs.get(m);if(!x||!F||x.size!==F.size){B=!1;break}y.add(m),z.push([F,x])}let W=new Map;for(let h=0;h<r.ops.length;h++)for(let m of ke(r.ops[h])){let x=W.get(m);x||W.set(m,x=[]),x.push(h)}let X=new Map;e&&r.ops.forEach((h,m)=>{let x=r.ops[m+1],F=(h.luma?3:7)*(h.r??4)*(h.r??4)+2;h.op==="refine_up_in"&&(h.r===4||h.r===8)&&x?.op==="conv"&&x.k===1&&x.s===1&&Array.isArray(x.in)&&x.in.length===2&&x.in[0]===h.out&&x.cin===F&&x.act==="lrelu"&&W.get(h.out)?.length===1&&(x.cout??0)<=32&&!x.res&&X.set(m,m+1)});let I=new Set(X.values()),N=new Map,A=new Map;e&&r.ops.forEach((h,m)=>{let x=W.get(h.out)?.[0],F=x!==void 0?r.ops[x]:void 0;if(h.op==="conv"&&h.cin===2&&h.cout===4&&h.k===1&&h.s===1&&h.p===0&&(h.act??"none")==="none"&&!h.res&&Array.isArray(h.in)&&h.in.length===1&&W.get(h.out)?.length===1&&!this.external.has(h.out)&&F?.op==="resize"&&F.in===h.out&&!this.external.has(F.out)){let j=h.w,C=h.b,q=[-1,0,0,-1,1,0,0,1].every((te,re)=>Math.abs(this.weights[j+re]-te)<1e-6)&&[0,1,2,3].every(te=>Math.abs(this.weights[C+te])<1e-6),L=this.dims(h.in[0]),H=this.dims(F.out),K=W.get(F.out)??[],S=K.length>0&&K.every(te=>{let re=r.ops[te];return X.has(te)&&re.flow===F.out&&r.ops[te+1]?.in?.[1]===h.in[0]||re.op==="up_flow"&&re.flow===F.out}),J=H.w/L.w;q&&(J===4||J===8)&&H.h===L.h*J&&S&&(I.add(m),I.add(x),A.set(F.out,{gf:h.in[0],mul:F.mul??1}))}});let D=new Map;$.forEach((h,m)=>{for(let x of h.writes)D.set(x,m)}),e&&$.forEach((h,m)=>{if(h.ops.length!==1)return;let x=h.ops[0];if(I.has(x)||X.has(x))return;let F=r.ops[x];if(F.op==="conv"&&(F.act??"none")==="none"&&!F.res){let j=F.out,C=F.cout,Q={},q=W.get(j)??[];if(q.length===1&&!this.external.has(j)){let H=q[0],K=r.ops[H];if(K.op==="slice"&&(K.c0??0)===0&&(K.mul??1)===1&&!this.external.has(K.out)){let S=this.dims(K.out).c;S<=C&&(I.add(H),C=S,j=K.out,Q.out=j,Q.cout=C)}}let L=W.get(j)??[];if(L.length===1&&!this.external.has(j)){let H=L[0],K=r.ops[H];if(K.op==="add"){let S=K.b,J=K.a===j?S:S===j?K.a:"";J&&this.dims(J).c===C&&(D.get(J)??-1)<m&&(I.add(H),Q.out=K.out,Q.res=J,Q.cout=C)}}Q.out&&N.set(x,Q)}else if(F.op==="slice"&&!this.external.has(F.out)&&this.dims(F.out).c===2){let j=W.get(F.out)??[];if(j.length>0&&j.every(C=>{let Q=r.ops[C];return Q.op==="warp"&&Q.flow===F.out&&Q.in!==F.out})){I.add(x);for(let C of j){let Q=r.ops[C];N.set(C,{warpFlow:F.in,warpFc:(Q.fc??0)+(F.c0??0),warpMul:F.mul??1})}}}});for(let h of $)if(a=Math.min(...h.ops),!(h.ops.length===1&&I.has(a))){if(h.ops.length===1&&X.has(a)){let m=r.ops[a],x=r.ops[X.get(a)],F=this.dims(x.out),j=!!m.luma,C=m.r??4,Q=(j?3:7)*C*C+2,q=x.cout,L=q*Q,H=new Float32Array(L+q);H.set(this.weights.subarray(x.w,x.w+L)),H.set(this.weights.subarray(x.b,x.b+q),L);let K=this.buffer(H.byteLength,`${x.out}-w`);i.queue.writeBuffer(K,0,H);let S=m.b,J=A.get(m.flow);n="refine_up_stem",c=!1,f(await this.pipeline(wi(q,x.slope??.1,j,this.storageOf(m.a),this.storageOf(S),J?"f32":this.storageOf(m.flow),this.storageOf(x.in[1]),this.storageOf(x.out),!!J,this.i8Scale.get(x.out)??0,C)),[this.uniform([F.w,F.h],J?[J.mul]:[]),this.bufs.get(m.a),this.bufs.get(S),...J?[]:[this.bufs.get(m.flow)],this.bufs.get(J?J.gf:x.in[1]),K,this.bufs.get(x.out)],[Math.ceil(F.w*C/8),Math.ceil(F.h*C/8),1]);continue}if(n=h.group?.label,c=B&&G.has(h),h.group)for(let m of h.group.kernels(y))f(await this.pipeline(m.code),m.bufs.map(x=>this.bufs.get(x)),m.wg);else if(e&&r.ops[a].op==="fill"){let m=r.ops[a],x=this.dims(m.out),F=x.c*x.w*x.h;this.storageOf(m.out)==="f16"?i.queue.writeBuffer(this.bufs.get(m.out),0,new Uint16Array(F).fill(Bt(m.v??0))):i.queue.writeBuffer(this.bufs.get(m.out),0,new Float32Array(F).fill(m.v??0))}else await this.buildOp(a,t,f,N.get(a),A)}B?(this.cachePairs=z,this.stepsCached=this.steps.filter(h=>!h.img0Only)):(this.cachePairs=[],this.stepsCached=this.steps)}async buildOp(t,i,r,a,n){let c=this.device,f=(o,d)=>Math.ceil(o/d),e=this.ir.ops[t],u=o=>this.storageOf(o);if(e.op==="prep"){let o=await this.pipeline(Rt("f32",["x","x0","x1","x2"].map(u)));r(o,[this.uniform([this.w,this.h]),...i,...["x","x0","x1","x2"].map(d=>this.bufs.get(d))],[f(this.w,16),f(this.h,16),1])}else if(e.op==="conv"){let o=e.in,d=o.map(x=>this.ir.tensors[x].c),p=o.map(u),y=a?.cout??e.cout,k=a?.out??e.out,_=a?.res??e.res,$=u(k),b=_?u(_):"f32",U=this.dims(o[0]),v=this.dims(k),P=Math.ceil(y/4),T=Gt(v.w,v.h,P,e.k),[G,E]=this.cfg?this.cfg(t,T):T;this.convCfgs[t]=[G,E];let M=e.k,z=e.cin,B=M*M,W=e.act??"none",X=v.w*v.h,I=X<=Ot&&!this.cfg,N=this.hasDot4&&e.qin!=null&&e.ws!=null&&z>=4&&!this.cfg,A=this.i8Scale.get(k)??0,D=e.in_scale??o.map(()=>1),h=this.ir.tensors[k]?.batch??e.batch??1,m=o.map(x=>this.ir.tensors[x]?.batch??1);if(N){let x=d.map(H=>Math.ceil(H/4)),F=x.reduce((H,K)=>H+K,0),j=new Uint32Array(P*B*F*4);for(let H=0;H<P;H++)for(let K=0;K<4;K++){let S=H*4+K;if(!(S>=y))for(let J=0;J<B;J++){let te=0,re=0;for(let de=0;de<o.length;de++){let We=d[de];for(let Ee=0;Ee<x[de];Ee++){let me=0;for(let Ae=0;Ae<4;Ae++){let Oe=Ee*4+Ae,ue=Oe<We?Math.round(this.weights[e.w+(S*z+re+Oe)*B+J])&255:0;me|=ue<<Ae*8}j[(H*B*F+J*F+te+Ee)*4+K]=me>>>0}te+=x[de],re+=We}}}let C=new Float32Array(P*8);C.set(this.weights.subarray(e.b,e.b+y));for(let H=0;H<y;H++)C[P*4+H]=this.weights[e.ws+H]*e.qin;let Q=this.buffer(j.byteLength,`${k}-w`),q=this.buffer(C.byteLength,`${k}-b`);c.queue.writeBuffer(Q,0,j),c.queue.writeBuffer(q,0,C);let L=[this.uniform([U.w,U.h,v.w,v.h,y,P]),Q,q,...o.map(H=>this.bufs.get(H)),..._?[this.bufs.get(_)]:[],this.bufs.get(k)];if(I){let H=this.device.features.has("subgroups")&&(this.opts.subgroups??!0),K=await this.pipeline(Wt(o.length,d,M,e.s,e.p,W,e.slope??.1,!!_,H,p,b,$,e.qin,D,A,h,m));r(K,L,[v.w,v.h,h*P])}else if(M===3&&e.s===1&&e.p===1&&P<=4){let H=X>=3e4?P:1,K=await this.pipeline(jt(o.length,d,H,W,e.slope??.1,!!_,p,b,$,e.qin,D,A,h,m));r(K,L,[f(v.w,8),f(v.h,8),h*f(P,H)])}else{let H=M===1&&e.s===1&&e.p===0&&P<=8&&z>=16?P:E,K=await this.pipeline(Lt(o.length,d,M,e.s,e.p,H,W,G,e.slope??.1,!!_,p,b,$,e.qin,D,A,h,m));r(K,L,[f(v.w,fe*G),f(v.h,fe),h*f(P,H)])}}else{let x=new Float32Array(P*z*B*4);for(let q=0;q<y;q++){let L=e.ws!=null?this.weights[e.ws+q]:1,H=0;for(let K=0;K<o.length;K++){let S=L*D[K];for(let J=0;J<d[K];J++){let te=H+J;for(let re=0;re<B;re++)x[((Math.floor(q/4)*z+te)*B+re)*4+q%4]=this.weights[e.w+(q*z+te)*B+re]*S}H+=d[K]}}let F=new Float32Array(P*4);F.set(this.weights.subarray(e.b,e.b+y));let j=this.buffer(x.byteLength,`${k}-w`),C=this.buffer(F.byteLength,`${k}-b`);c.queue.writeBuffer(j,0,x),c.queue.writeBuffer(C,0,F);let Q=[this.uniform([U.w,U.h,v.w,v.h,y,P]),j,C,...o.map(q=>this.bufs.get(q)),..._?[this.bufs.get(_)]:[],this.bufs.get(k)];if(I){let q=this.device.features.has("subgroups")&&(this.opts.subgroups??!0),L=await this.pipeline(qt(o.length,d,M,e.s,e.p,W,e.slope??.1,!!_,q,p,b,$,A,h,m));r(L,Q,[v.w,v.h,h*P])}else if(!this.cfg&&M===3&&e.s===1&&e.p===1&&P<=4&&z>=4){let q=X>=3e4?P:1,L=await this.pipeline(zt(o.length,d,q,W,e.slope??.1,!!_,p,b,$,A,h,m));r(L,Q,[f(v.w,8),f(v.h,8),h*f(P,q)])}else{let q=!this.cfg&&M===1&&e.s===1&&e.p===0&&P<=8&&z>=16?P:E,L=await this.pipeline(Mt(o.length,d,M,e.s,e.p,q,W,G,e.slope??.1,!!_,p,b,$,A,h,m));r(L,Q,[f(v.w,fe*G),f(v.h,fe),h*f(P,q)])}}}else if(e.op==="pool2"){let o=this.dims(e.in),d=this.dims(e.out);r(await this.pipeline(At(u(e.in),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h,o.c]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),o.c])}else if(e.op==="norm"){let o=this.dims(e.in);r(await this.pipeline(Dt(u(e.in),u(e.out))),[this.uniform([o.w,o.h,o.c,0],[e.mul??1,e.eps??1e-12]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="corr"){let o=this.dims(e.a),d=e.r,p=e.b;r(await this.pipeline(Ct(u(e.a),u(p),u(e.out))),[this.uniform([o.w,o.h,o.c,d]),this.bufs.get(e.a),this.bufs.get(p),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),(2*d+1)**2])}else if(e.op==="resize"){let o=this.dims(e.in),d=this.dims(e.like??e.out);r(await this.pipeline(Tt(u(e.in),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h],[e.mul??1]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),o.c])}else if(e.op==="deconv"){let o=this.dims(e.in),d=this.dims(e.out),p=Math.ceil(e.cout/4),y=Math.min(2,p),k=e.k,_=e.cin,$=e.cout,b=k*k,U=new Float32Array(p*_*b*4);for(let G=0;G<_;G++)for(let E=0;E<$;E++)for(let M=0;M<b;M++)U[((Math.floor(E/4)*_+G)*b+M)*4+E%4]=this.weights[e.w+(G*$+E)*b+M];let v=new Float32Array(p*4);v.set(this.weights.subarray(e.b,e.b+$));let P=this.buffer(U.byteLength,`${e.out}-w`),T=this.buffer(v.byteLength,`${e.out}-b`);c.queue.writeBuffer(P,0,U),c.queue.writeBuffer(T,0,v),r(await this.pipeline(It(_,k,e.s,e.p,y,u(e.in),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h,$,p]),P,T,this.bufs.get(e.in),this.bufs.get(e.out)],[f(d.w,fe),f(d.h,fe),f(p,y)])}else if(e.op==="pixshuffle"){let o=this.dims(e.out),d=this.ir.tensors[e.out]?.batch??1;r(await this.pipeline(Ht(u(e.in),u(e.out),d)),[this.uniform([o.w,o.h,e.r,o.c]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),d*o.c])}else if(e.op==="slice"){let o=this.dims(e.out),d=o.w*o.h;r(await this.pipeline(yt(u(e.in),u(e.out))),[this.uniform([d,e.c0??0],[e.mul??1]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(d,256),o.c,1])}else if(e.op==="warp"){let o=this.dims(e.in),d=a?.warpFlow??e.flow,p=a?.warpFc??e.fc??0,y=a?.warpMul??1,k=this.ir.tensors[e.out]?.batch??e.batch??1,_=this.ir.tensors[e.in]?.batch??1;r(await this.pipeline(Kt(u(e.in),u(d),u(e.out),k,_)),[this.uniform([o.w,o.h,p,o.c],[y]),this.bufs.get(e.in),this.bufs.get(d),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),k*o.c])}else if(e.op==="add"){let o=this.dims(e.out),d=o.c*o.w*o.h,p=e.b;r(await this.pipeline(Nt(u(e.a),u(p),u(e.out))),[this.uniform([d]),this.bufs.get(e.a),this.bufs.get(p),this.bufs.get(e.out)],[Math.min(65535,f(d,256)),f(d,256*65535),1])}else if(e.op==="fill"){let o=this.dims(e.out),d=o.c*o.w*o.h;r(await this.pipeline(Vt(u(e.out))),[this.uniform([d],[e.v??0]),this.bufs.get(e.out)],[f(d,256),1,1])}else if(e.op==="sigmoid"){let o=this.dims(e.out),d=o.c*o.w*o.h;r(await this.pipeline(Yt(u(e.in),u(e.out))),[this.uniform([d]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(d,256),1,1])}else if(e.op==="pool"){let o=this.dims(e.in),d=this.dims(e.out);r(await this.pipeline(Xt(u(e.in),u(e.out),e.mul??1)),[this.uniform([o.w,o.h,d.w,d.h,e.r]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),o.c])}else if(e.op==="zmean"){let o=this.dims(e.in);r(await this.pipeline(Qt(u(e.in),u(e.out))),[this.uniform([o.w,o.h,e.k]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),o.c])}else if(e.op==="bmatch"){let o=this.dims(e.a),d=e.b;r(await this.pipeline(Zt(e.r,u(e.a),u(d),u(e.base),u(e.out))),[this.uniform([o.w,o.h,e.k],[e.penalty??0]),this.bufs.get(e.a),this.bufs.get(d),this.bufs.get(e.base),this.bufs.get(e.out)],[f(o.w*o.h,be),1,1])}else if(e.op==="biwarp"){let o=this.dims(e.in);r(await this.pipeline(Jt(u(e.in),u(e.base),u(e.out))),[this.uniform([o.w,o.h],[e.sign??1]),this.bufs.get(e.in),this.bufs.get(e.base),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),4])}else if(e.op==="bimatch"){let o=this.dims(e.a),d=e.b;r(await this.pipeline(St(e.r,u(e.a),u(d),u(e.base),u(e.out),u(e.cost))),[this.uniform([o.w,o.h,e.k],[e.penalty??0]),this.bufs.get(e.a),this.bufs.get(d),this.bufs.get(e.base),this.bufs.get(e.out),this.bufs.get(e.cost)],[f(o.w*o.h,be),1,1])}else if(e.op==="rescost"){let o=this.dims(e.a),d=this.dims(e.out),p=e.b,y=this.buffer(48,"dims",GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),k=new ArrayBuffer(48);new Uint32Array(k,0,5).set([o.w,o.h,e.r,e.step,e.cell]),new Float32Array(k,32,1).set([e.mul??1]),c.queue.writeBuffer(y,0,k),r(await this.pipeline(ei(e.r,e.step,e.cell,u(e.a),u(p),u(e.out))),[y,this.bufs.get(e.a),this.bufs.get(p),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),1])}else if(e.op==="median3"){let o=this.dims(e.in);r(await this.pipeline(ti(u(e.in),u(e.out))),[this.uniform([o.w,o.h],[e.mul??1]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),o.c])}else if(e.op==="midflow"){let o=this.dims(e.fwd),d=o.w*o.h;r(await this.pipeline(ii(u(e.fwd),u(e.bwd),u(e.out))),[this.uniform([d]),this.bufs.get(e.fwd),this.bufs.get(e.bwd),this.bufs.get(e.out)],[f(2*d,256),1,1])}else if(e.op==="dis"){let o=this.dims(e.a),d=e.patch,p=e.stride;if(d&d-1||d>16)throw new Error(`dis: patch ${d} must be a power of two <= 16`);let y=Math.max(0,Math.ceil((o.w-d)/p))+1,k=Math.max(0,Math.ceil((o.h-d)/p))+1,_=this.buffer(2*y*k*4,`${e.out}-patch`),$=this.bufs.get(e.a),b=this.bufs.get(e.b),U=this.device.features.has("subgroups")&&(this.opts.subgroups??!0);r(await this.pipeline(ri(d,U,u(e.a),u(e.b),u(e.init),"f32")),[this.uniform([o.w,o.h,y,k,p,e.iters,e.mean??1]),$,b,this.bufs.get(e.init),_],[y,k,1]),r(await this.pipeline(si(u(e.a),u(e.b),"f32",u(e.out))),[this.uniform([o.w,o.h,y,k,p,d]),$,b,_,this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="bicorr"){let o=this.dims(e.a),d=e.r,p=e.b,y=this.ir.tensors[e.out]?.batch??e.batch??1;r(await this.pipeline(ni(d,!!e.q8,u(e.a),u(p),u(e.out),y)),[this.uniform([o.w,o.h,o.c,d]),this.bufs.get(e.a),this.bufs.get(p),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),y])}else if(e.op==="refine_in"){let o=this.dims(e.a),d=o.w*o.h,p=e.b;r(await this.pipeline(hi(u(e.a),u(p),u(e.flow),u(e.out))),[this.uniform([d]),this.bufs.get(e.a),this.bufs.get(p),this.bufs.get(e.flow),this.bufs.get(e.out)],[Math.min(65535,f(d,256)),f(d,256*65535),1])}else if(e.op==="refine_s2d_in"){let o=this.dims(e.out),d=e.b;r(await this.pipeline(mi(u(e.a),u(d),u(e.flow),u(e.out))),[this.uniform([o.w,o.h]),this.bufs.get(e.a),this.bufs.get(d),this.bufs.get(e.flow),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="refine_up_in"){let o=this.dims(e.out),d=e.b;r(await this.pipeline(xi(!!e.luma,u(e.a),u(d),u(e.flow),u(e.out))),[this.uniform([o.w,o.h,e.r]),this.bufs.get(e.a),this.bufs.get(d),this.bufs.get(e.flow),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="addclamp"){let o=this.dims(e.out),d=o.c*o.w*o.h;r(await this.pipeline(bi(u(e.in),u(e.out))),[this.uniform([d],[e.v??0]),this.bufs.get(e.in),this.bufs.get(e.out)],[Math.min(65535,f(d,256)),f(d,256*65535),1])}else if(e.op==="ps2_flow"){let o=this.dims(e.out);r(await this.pipeline(yi(u(e.in),u(e.flow),u(e.out))),[this.uniform([o.w,o.h]),this.bufs.get(e.in),this.bufs.get(e.flow),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="up_flow"||e.op==="up_mask"){let o=this.dims(e.out),d=e.op==="up_mask",p=d?void 0:n?.get(e.flow),y=this.dims(e.in),k=Math.round(o.w/y.w),_=e.r??2;r(await this.pipeline($i(d,u(e.in),d?"f32":u(p?p.gf:e.flow),u(e.out),!!p,_,k)),[this.uniform([o.w,o.h,0,0],[d?e.v??0:p?p.mul:0]),this.bufs.get(e.in),...d?[]:[this.bufs.get(p?p.gf:e.flow)],this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="ps2_mask"){let o=this.dims(e.out);r(await this.pipeline(vi(u(e.in),u(e.out))),[this.uniform([o.w,o.h]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="tinit"){let o=this.dims(e.prev),d=this.dims(e.out),p=this.dims(e.a),y=e.b,k=o.w/d.w;r(await this.pipeline(_i(u(e.prev),u(e.a),u(y),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h,k,p.c,e.gate??1]),this.bufs.get(e.prev),this.bufs.get(e.a),this.bufs.get(y),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),1])}else if(e.op==="dp0"){let o=this.dims(e.out);r(await this.pipeline(ki(u(e.prev),u(e.out))),[this.uniform([o.w,o.h]),this.bufs.get(e.prev),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="tgate"||e.op==="tflow"){let o=this.dims(e.a),d=e.b,p=e.op==="tgate"?e.d_up:e.d;r(await this.pipeline(Pi(e.op==="tflow",u(e.a),u(d),u(p),u(e.d_pr),u(e.out))),[this.uniform([o.w,o.h,o.c,0],[e.margin??0]),this.bufs.get(e.a),this.bufs.get(d),this.bufs.get(p),this.bufs.get(e.d_pr),this.bufs.get(e.out)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="lk"){let o=this.dims(e.a),d=o.w*o.h,p=Math.floor((e.win??9)/2),y=e.iters??4,k=e.robust??1,_=e.dense??1,$=[f(o.w,8),f(o.h,8),1],b=this.bufs.get(e.a),U=this.bufs.get(e.b),v=this.buffer(3*d*4,`${e.out}-sa`),P=this.buffer(3*d*4,`${e.out}-sb`),T=this.buffer(3*d*4,`${e.out}-rg`),G=this.buffer(d*4,`${e.out}-wr`),E=this.buffer(3*d*4,`${e.out}-best`),M=this.buffer(2*d*4,`${e.out}-d0`),z=this.buffer(2*d*4,`${e.out}-d1`),B=this.uniform([o.w,o.h]),W=this.uniform([o.w,o.h,p,1,k]),X=this.uniform([o.w,o.h,p,0,k]),I=await this.pipeline(Ui(u(e.a),u(e.b),"f32","f32")),N=await this.pipeline(Fi("f32","f32","f32","f32"));if(p<=4){let A=await this.pipeline(Ei(p,"f32","f32","f32","f32")),D=await this.pipeline(Bi(p,"f32","f32","f32","f32"));r(I,[B,b,U,v,P],$);let h=this.bufs.get(e.init);for(let m=0;m<y;m++){let x=m%2===0?M:z;r(N,[B,v,P,h,T],$),r(A,[m===0?W:X,T,h,E,G],$),r(D,[B,T,G,h,x],$),h=x}r(N,[B,v,P,h,T],$),r(A,[y===0?W:X,T,h,E,G],$)}else{let A=this.buffer(2*d*4,`${e.out}-eh`),D=this.buffer(9*d*4,`${e.out}-bh`),h=this.uniform([o.w,o.h,p]),m=await this.pipeline(Gi("f32","f32")),x=await this.pipeline(zi("f32","f32","f32","f32","f32")),F=await this.pipeline(Mi("f32","f32","f32")),j=await this.pipeline(Ri("f32","f32","f32"));r(I,[B,b,U,v,P],$);let C=this.bufs.get(e.init);for(let Q=0;Q<y;Q++){let q=Q%2===0?M:z;r(N,[B,v,P,C,T],$),r(m,[h,T,A],$),r(x,[Q===0?W:X,A,T,C,E,G],$),r(F,[h,T,G,D],$),r(j,[h,D,C,q],$),C=q}r(N,[B,v,P,C,T],$),r(m,[h,T,A],$),r(x,[y===0?W:X,A,T,C,E,G],$)}if(_){let A=this.uniform([o.w,o.h,p]);r(await this.pipeline(Ai(u(e.a),u(e.b),"f32",u(e.out))),[A,b,U,E,this.bufs.get(e.out)],$)}else r(await this.pipeline(yt("f32",u(e.out))),[this.uniform([d,0],[1]),E,this.bufs.get(e.out)],[f(d,256),2,1])}else if(e.op==="unshuffle"){let o=this.dims(e.in),d=this.dims(e.out);r(await this.pipeline(oi(u(e.in),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h,e.r]),this.bufs.get(e.in),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),d.c])}else if(e.op==="absdiff"){let o=this.dims(e.out),p=(this.ir.tensors[e.out]?.batch??1)*o.c*o.w*o.h,y=e.b;r(await this.pipeline(ai(u(e.a),u(y),u(e.out))),[this.uniform([p]),this.bufs.get(e.a),this.bufs.get(y),this.bufs.get(e.out)],[Math.min(65535,f(p,256)),f(p,256*65535),1])}else if(e.op==="region_select"){let o=this.dims(e.fp),d=this.dims(e.out),p=!!e.logits,y=this.ir.tensors[e.fp]?.batch??1,k=[this.uniform([o.w,o.h,d.w,d.h]),this.bufs.get(e.fp),this.bufs.get(e.fn),...p?[this.bufs.get(e.logits)]:[],this.bufs.get(e.out),this.bufs.get(e.out_fn),this.bufs.get(e.out_conf)],_=p?u(e.logits):"f32";r(await this.pipeline(ui(p,y,e.k_out,u(e.fp),u(e.fn),_,u(e.out),u(e.out_fn),u(e.out_conf))),k,[f(d.w,8),f(d.h,8),1])}else if(e.op==="region_add_flow"){let o=this.dims(e.out),d=this.ir.tensors[e.out]?.batch??1;r(await this.pipeline(fi(u(e.fp),u(e.fn),u(e.fix??e.fix),u(e.out),u(e.out_fn))),[this.uniform([o.w,o.h]),this.bufs.get(e.fp),this.bufs.get(e.fn),this.bufs.get(e.fix),this.bufs.get(e.out),this.bufs.get(e.out_fn)],[f(o.w,8),f(o.h,8),d])}else if(e.op==="cand_s2d_diff"){let o=this.dims(e.a),d=this.dims(e.out),p=this.ir.tensors[e.out]?.batch??1,y=e.b;r(await this.pipeline(li(u(e.a),u(y),u(e.fp),u(e.fn),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h]),this.bufs.get(e.a),this.bufs.get(y),this.bufs.get(e.fp),this.bufs.get(e.fn),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),p])}else if(e.op==="region_prep_px"){let o=this.dims(e.out),d=this.ir.tensors[e.logits]?.batch??4,p=this.dims(e.fdiff).c;r(await this.pipeline(di(d,p,u(e.corr2),u(e.corr2_st),u(e.fdiff),u(e.fdiff_st),u(e.logits),u(e.fp),u(e.fn),u(e.out),u(e.out_fdiff),u(e.out_p),u(e.out_st),u(e.out_flows))),[this.uniform([o.w,o.h,p]),this.bufs.get(e.corr2),this.bufs.get(e.corr2_st),this.bufs.get(e.fdiff),this.bufs.get(e.fdiff_st),this.bufs.get(e.logits),this.bufs.get(e.fp),this.bufs.get(e.fn),this.bufs.get(e.out),this.bufs.get(e.out_fdiff),this.bufs.get(e.out_p),this.bufs.get(e.out_st),this.bufs.get(e.out_flows)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="region_head_blend"){let o=this.dims(e.a),d=this.dims(e.flows),p=this.ir.tensors[e.logits]?.batch??4,y=e.b;r(await this.pipeline(ci(p,u(e.a),u(y),u(e.flows),u(e.px),u(e.logits),u(e.out),u(e.out_mid),u(e.out_flow),u(e.out_mask))),[this.uniform([o.w,o.h,d.w,d.h]),this.bufs.get(e.a),this.bufs.get(y),this.bufs.get(e.flows),this.bufs.get(e.px),this.bufs.get(e.logits),this.bufs.get(e.out),this.bufs.get(e.out_mid),this.bufs.get(e.out_flow),this.bufs.get(e.out_mask)],[f(o.w,8),f(o.h,8),1])}else if(e.op==="region_ref_in"){let o=this.dims(e.a),d=this.dims(e.out),p=e.b;r(await this.pipeline(pi(u(e.a),u(p),u(e.mid),u(e.flow),u(e.mask),u(e.out))),[this.uniform([o.w,o.h,d.w,d.h]),this.bufs.get(e.a),this.bufs.get(p),this.bufs.get(e.mid),this.bufs.get(e.flow),this.bufs.get(e.mask),this.bufs.get(e.out)],[f(d.w,8),f(d.h,8),1])}else if(e.op==="region_refine_apply"){let o=this.dims(e.out);r(await this.pipeline(gi(u(e.flow),u(e.mask),u(e.ref),u(e.out),u(e.out_mask))),[this.uniform([o.w,o.h]),this.bufs.get(e.flow),this.bufs.get(e.mask),this.bufs.get(e.ref),this.bufs.get(e.out),this.bufs.get(e.out_mask)],[f(o.w,8),f(o.h,8),1])}else throw new Error(`unknown op ${e.op}`)}copyCached(t){for(let[i,r]of this.cachePairs)t.copyBufferToBuffer(i,0,r,0,i.size)}encode(t,i=!1){let r=i&&this.cachePairs.length?this.stepsCached:this.steps;for(let a of r)t.setPipeline(a.pipe),t.setBindGroup(0,a.bind),t.dispatchWorkgroups(...a.wg)}async profile(t=!1){let i=this.device,r=t&&this.cachePairs.length?this.stepsCached:this.steps,a=r.length,n=i.createQuerySet({type:"timestamp",count:2*a}),c=i.createBuffer({size:16*a,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),f=i.createBuffer({size:16*a,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),e=i.createCommandEncoder();t&&this.cachePairs.length&&this.copyCached(e),r.forEach((p,y)=>{let k=e.beginComputePass({timestampWrites:{querySet:n,beginningOfPassWriteIndex:2*y,endOfPassWriteIndex:2*y+1}});k.setPipeline(p.pipe),k.setBindGroup(0,p.bind),k.dispatchWorkgroups(...p.wg),k.end()}),e.resolveQuerySet(n,0,2*a,c,0),e.copyBufferToBuffer(c,0,f,0,16*a),i.queue.submit([e.finish()]),await f.mapAsync(GPUMapMode.READ);let u=new BigInt64Array(f.getMappedRange()),o=this.ir.ops.map(p=>`${p.op} ${p.out??""} ${p.op==="conv"?`${p.cin}->${p.cout} k${p.k}s${p.s}`:""}`),d=r.map((p,y)=>({op:p.label?`${p.label} `:o[p.op],ms:Number(u[2*y+1]-u[2*y])/1e6}));return f.unmap(),d}destroy(){for(let t of this.owned)t.destroy()}};var je=16,Ke=`
struct VsOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VsOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: VsOut;
  o.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(p.x, 1.0 - p.y);
  return o;
}`,Xe=`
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
}`,Di=`
@group(0) @binding(0) var<storage, read> raw: array<f32>;
@group(0) @binding(1) var<storage, read_write> flow: array<f32>;
@group(0) @binding(2) var<uniform> k: vec4f; // x: weight of the previous flow (0 = none)
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&raw)) { return; }
  flow[id.x] = mix(raw[id.x], flow[id.x], k.x);
}`,Qe=`
@group(0) @binding(0) var ext: texture_external;
@group(0) @binding(1) var samp: sampler;
@fragment fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  return vec4f(textureSampleBaseClampToEdge(ext, samp, uv).rgb, 1.0);
}`,Ci=`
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
    let g = clamp((q + 0.5) / ${je}.0 - 0.5, vec2f(0.0), hi); // bilinear, align_corners=False
    let g0 = vec2i(floor(g));
    let g1 = min(g0 + 1, vec2i(hi));
    let t = g - vec2f(g0);
    let f = mix(mix(grid(g0.x, g0.y), grid(g1.x, g0.y), t.x), mix(grid(g0.x, g1.y), grid(g1.x, g1.y), t.x), t.y);
    suv = (q + f * p.gain + 0.5) / size;           // backward flow: take the newest frame at x + flow
  }
  var c = textureSampleLevel(cur, samp, suv, 0.0).rgb;
  if (p.compare == 1u && abs(uv.x - p.split) < 0.0012) { c = vec3f(1.0); }
  return vec4f(c, 1.0);
}`;function vt(s){we.wasm.numThreads=1,we.wasm.proxy=!1,we.wasm.wasmPaths={wasm:`${s.wasmPaths}ort-wasm-simd-threaded.asyncify.wasm`},we.logLevel="warning"}var qe=class{constructor(t,i,r,a){this.session=t;this.w=i;this.h=r;this.graphCapture=a}session;w;h;graphCapture;kind="onnx";feeds={};out;async bind(t,i){t.forEach((r,a)=>{this.feeds[`f${a}`]=ve.fromGpuBuffer(r,{dataType:"float32",dims:[1,3,this.h,this.w]})}),this.out=ve.fromGpuBuffer(i,{dataType:"float32",dims:[1,2,this.h/je,this.w/je]})}async run(){await this.session.run(this.feeds,{flow:this.out})}async destroy(){await this.session.release()}},Le=class s{constructor(t,i,r,a){this.device=t;this.net=i;this.w=r,this.h=a,this.gw=r/je,this.gh=a/je,this.format=navigator.gpu.getPreferredCanvasFormat();let n=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST;for(let f=0;f<3;f++){let e=t.createBuffer({size:3*r*a*4,usage:n,label:`fg-in${f}`});this.ins.push(e)}let c=2*this.gw*this.gh*4;this.raw=t.createBuffer({size:c,usage:n,label:"fg-flow-raw"}),this.flow=t.createBuffer({size:c,usage:n,label:"fg-flow"}),this.dims=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t.queue.writeBuffer(this.dims,0,new Uint32Array([r,a,0,0])),this.params=t.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.smoothK=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.sampler=t.createSampler({magFilter:"linear",minFilter:"linear"})}device;net;w;h;gw;gh;ins=[];raw;flow;hasFlow=!1;count=0;cur;dims;params;smoothK;sampler;capturePipe;smoothPipe;copyPipe;displayPipe;format;static async create(t,i,r,a=!1){let n=new Uint8Array(t),c=d=>({executionProviders:["webgpu"],preferredOutputLocation:"gpu-buffer",graphOptimizationLevel:"all",enableGraphCapture:d}),f,e=a;try{f=await Te.create(n,c(e))}catch(d){if(!e)throw d;console.warn("[YT-MLSR FG] graph capture unavailable:",d),e=!1,f=await Te.create(n,c(!1))}let u=await we.webgpu.device,o=new s(u,new qe(f,i,r,e),i,r);return await o.net.bind(o.ins,o.raw),await o.buildPipelines(),o}static async createWgsl(t,i,r,a,n){let c=await Ue.create(t,i,r,a,n),f=new s(t,c,a,n);return await c.bind(f.ins,f.raw),await f.buildPipelines(),f}get graphCapture(){return this.net instanceof qe&&this.net.graphCapture}get engine(){return this.net.kind}async buildPipelines(){let t=this.device,i=async a=>t.createComputePipelineAsync({layout:"auto",compute:{module:t.createShaderModule({code:a}),entryPoint:"main"}});this.capturePipe=await i(Xe),this.smoothPipe=await i(Di);let r=t.createShaderModule({code:Ke});this.copyPipe=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs"},fragment:{module:t.createShaderModule({code:Qe}),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}),this.displayPipe=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vs"},fragment:{module:t.createShaderModule({code:Ci}),entryPoint:"fs",targets:[{format:this.format}]}})}reset(){this.count=0,this.hasFlow=!1}shift(t){let i=3*this.w*this.h*4;t.copyBufferToBuffer(this.ins[1],0,this.ins[0],0,i),t.copyBufferToBuffer(this.ins[2],0,this.ins[1],0,i)}ingest(t,i,r,a){let n=this.device;this.shift(t);let c=t.beginComputePass();c.setPipeline(this.capturePipe),c.setBindGroup(0,n.createBindGroup({layout:this.capturePipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.ins[2]}},{binding:3,resource:{buffer:this.dims}}]})),c.dispatchWorkgroups(Math.ceil(this.w/16),Math.ceil(this.h/16)),c.end(),(!this.cur||this.cur.width!==r||this.cur.height!==a)&&(this.cur?.destroy(),this.cur=n.createTexture({size:[r,a],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}));let f=t.beginRenderPass({colorAttachments:[{view:this.cur.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});f.setPipeline(this.copyPipe),f.setBindGroup(0,n.createBindGroup({layout:this.copyPipe.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:this.sampler}]})),f.draw(3),f.end(),this.count++}ingestRaw(t){let i=this.device.createCommandEncoder();this.shift(i),this.device.queue.submit([i.finish()]),this.device.queue.writeBuffer(this.ins[2],0,t),this.count++}get ready(){return this.count>=3}async predict(t=0){let i=this.device;this.net instanceof qe&&await this.net.run(),i.queue.writeBuffer(this.smoothK,0,new Float32Array([this.hasFlow?t:0,0,0,0]));let r=i.createCommandEncoder(),a=r.beginComputePass();this.net instanceof Ue&&this.net.encode(a),a.setPipeline(this.smoothPipe),a.setBindGroup(0,i.createBindGroup({layout:this.smoothPipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.raw}},{binding:1,resource:{buffer:this.flow}},{binding:2,resource:{buffer:this.smoothK}}]})),a.dispatchWorkgroups(Math.ceil(2*this.gw*this.gh/64)),a.end(),i.queue.submit([r.finish()]),this.hasFlow=!0}async readFlow(){let t=this.raw.size,i=this.device.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(this.raw,0,i,0,t),this.device.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let a=new Float32Array(i.getMappedRange().slice(0));return i.destroy(),a}draw(t,i,r,a,n=1,c=.5){if(!this.cur)return;let f=new ArrayBuffer(32);new Uint32Array(f,0,4).set([r===1&&this.hasFlow?1:0,a?1:0,this.gw,this.gh]),new Float32Array(f,16,4).set([this.w,this.h,c,n]),this.device.queue.writeBuffer(this.params,0,f);let e=t.beginRenderPass({colorAttachments:[{view:i,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});e.setPipeline(this.displayPipe),e.setBindGroup(0,this.device.createBindGroup({layout:this.displayPipe.getBindGroupLayout(0),entries:[{binding:0,resource:this.cur.createView()},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.flow}},{binding:3,resource:{buffer:this.params}}]})),e.draw(3),e.end()}async destroy(){await this.net.destroy();for(let t of[...this.ins,this.raw,this.flow])t.destroy();this.cur?.destroy()}};var _t=`
struct P { mode: u32, compare: u32, pw: f32, ph: f32, split: f32, rgb: f32, rule: f32, t: f32, extrap: u32, gain: f32, pad0: u32, pad1: u32 };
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
    c = textureSampleLevel(cur, samp, uv, 0.0).rgb;            // real frame n+1 (or n in extrap)
  } else if (p.compare == 1u && uv.x < p.split) {
    if (p.extrap != 0u) {
      c = textureSampleLevel(cur, samp, uv, 0.0).rgb;
    } else {
      c = textureSampleLevel(prev, samp, uv, 0.0).rgb;
    }
  } else {
    let size = vec2f(p.pw, p.ph);
    let q = uv * size - 0.5;                                   // network pixel
    if (p.extrap != 0u) {
      var f1: vec2f;
      if (p.extrap == 2u) {
        // Inverted interpolation flow: transport midpoint fn to target n+0.5 via 2 fixed-point steps, then negate.
        var qs = q;
        for (var it = 0; it < 2; it++) { qs = q - 2.0 * vec2f(bil(2u, qs), bil(3u, qs)); }
        f1 = -vec2f(bil(2u, qs), bil(3u, qs)) * p.gain;
      } else {
        f1 = vec2f(bil(2u, q), bil(3u, q)) * p.gain;
      }
      c = textureSampleLevel(cur, samp, (q + f1 + 0.5) / size, 0.0).rgb;
      if (p.rule > 0.0) {
        let pa = textureSampleLevel(prev, samp, uv, 0.0).rgb;
        let pb = textureSampleLevel(cur, samp, uv, 0.0).rgb;
        let d = abs(pb - pa);
        let s = max(0.0, 1.0 - (d.x + d.y + d.z) / (3.0 * p.rule));
        c = mix(c, pb, s);
      }
    } else {
      // t != 0.5 (3x / 4x): the flows are made for the middle frame; under linear motion the frame at time t takes
      // 2t of the flow to n and 2(1-t) of the flow to n+1, and the blend leans toward the nearer frame as (1-t)m : t(1-m).
      // The point at pixel q at time t was at x = q - (2t-1) * fn(x) at the middle time (two fixed-point steps): the
      // flows and mask are read there, not at q, else a boundary between differently moving regions picks up the
      // neighbour's flow in a band of width |2t-1| * |fn| and looks bent (VRFG scripts/eval_mfg.py, 2026-12-02:
      // t = 3/4 boundary PSNR +0.58 dB, nothing worse; t = 0.5 is unchanged).
      var qs = q;
      let k = 2.0 * p.t - 1.0;
      if (abs(k) > 1e-4) {
        for (var it = 0; it < 2; it++) { qs = q - k * vec2f(bil(2u, qs), bil(3u, qs)); }
      }
      let f0 = vec2f(bil(0u, qs), bil(1u, qs)) * (2.0 * p.t);
      let f1 = vec2f(bil(2u, qs), bil(3u, qs)) * (2.0 - 2.0 * p.t);
      let mm = bil(4u, qs);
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
      if (p.rgb > 0.5) { c = clamp(c + (1.0 - abs(2.0 * p.t - 1.0)) * vec3f(bil(5u, qs), bil(6u, qs), bil(7u, qs)), vec3f(0.0), vec3f(1.0)); }
      if (p.rule > 0.0) {
        // VRFG static_rule: where n and n+1 agree at full resolution (static subtitles / UI), use their plain average
        let pa = textureSampleLevel(prev, samp, uv, 0.0).rgb;
        let pb = textureSampleLevel(cur, samp, uv, 0.0).rgb;
        let d = abs(pb - pa);
        let s = max(0.0, 1.0 - (d.x + d.y + d.z) / (3.0 * p.rule));
        c = mix(c, mix(pa, pb, p.t), s);
      }
    }
  }
  if (p.compare == 1u && abs(uv.x - p.split) < 0.0012) { c = vec3f(1.0); }
  return vec4f(c, 1.0);
}`,kt=`
struct P { mode: u32, compare: u32, pw: f32, ph: f32, split: f32, rgb: f32, rule: f32, t: f32, extrap: u32, gain: f32, pad0: u32, pad1: u32 };
@group(0) @binding(0) var prev: texture_2d<f32>;
@group(0) @binding(1) var cur: texture_2d<f32>;
@group(0) @binding(2) var samp: sampler;
@group(0) @binding(3) var<storage, read> rflows: array<f32>;   // (16, ph/4, pw/4)
@group(0) @binding(4) var<storage, read> rlogits: array<f32>;  // (10, ph, pw)
@group(0) @binding(5) var<storage, read> rref: array<f32>;     // (9, ph, pw)
@group(0) @binding(6) var<uniform> p: P;
fn bilLogit(c: u32, q: vec2f) -> f32 {
  let w = u32(p.pw); let h = u32(p.ph); let g = floor(q); let t = q - g; let x = i32(g.x); let y = i32(g.y);
  let x0 = u32(clamp(x, 0, i32(w) - 1)); let x1 = u32(clamp(x + 1, 0, i32(w) - 1));
  let y0 = u32(clamp(y, 0, i32(h) - 1)); let y1 = u32(clamp(y + 1, 0, i32(h) - 1));
  let off = c * w * h;
  return mix(mix(rlogits[off + y0 * w + x0], rlogits[off + y0 * w + x1], t.x),
             mix(rlogits[off + y1 * w + x0], rlogits[off + y1 * w + x1], t.x), t.y);
}
fn bilRef(c: u32, q: vec2f) -> f32 {
  let w = u32(p.pw); let h = u32(p.ph); let g = floor(q); let t = q - g; let x = i32(g.x); let y = i32(g.y);
  let x0 = u32(clamp(x, 0, i32(w) - 1)); let x1 = u32(clamp(x + 1, 0, i32(w) - 1));
  let y0 = u32(clamp(y, 0, i32(h) - 1)); let y1 = u32(clamp(y + 1, 0, i32(h) - 1));
  let off = c * w * h;
  return mix(mix(rref[off + y0 * w + x0], rref[off + y0 * w + x1], t.x),
             mix(rref[off + y1 * w + x0], rref[off + y1 * w + x1], t.x), t.y);
}
@fragment fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  var c: vec3f;
  if (p.mode == 0u) {
    c = textureSampleLevel(cur, samp, uv, 0.0).rgb;
  } else if (p.compare == 1u && uv.x < p.split) {
    c = textureSampleLevel(prev, samp, uv, 0.0).rgb;
  } else {
    let size = vec2f(p.pw, p.ph);
    let q = uv * size - 0.5;
    let gw = u32(p.pw) / 4u; let gh = u32(p.ph) / 4u; let ng = gw * gh;
    let gx = u32(clamp(floor(uv.x * f32(gw)), 0.0, f32(gw - 1u)));
    let gy = u32(clamp(floor(uv.y * f32(gh)), 0.0, f32(gh - 1u)));
    let gi = gy * gw + gx;
    var lg: array<f32, 10>;
    var mx = -1e30;
    for (var j = 0u; j < 10u; j++) { lg[j] = bilLogit(j, q); mx = max(mx, lg[j]); }
    var se = 0.0;
    for (var j = 0u; j < 10u; j++) { se += exp(lg[j] - mx); }
    let inv = 1.0 / max(se, 1e-12);
    var mid = vec3f(0.0); var mk = 0.0; var fp = vec2f(0.0); var fnv = vec2f(0.0);
    let s0 = 2.0 * p.t; let s1 = 2.0 - 2.0 * p.t;
    for (var k = 0u; k < 4u; k++) {
      let w0 = exp(lg[k * 2u] - mx) * inv;
      let w1 = exp(lg[k * 2u + 1u] - mx) * inv;
      let wc = w0 + w1;
      let fk = vec2f(rflows[(k * 4u) * ng + gi], rflows[(k * 4u + 1u) * ng + gi]);
      let nk = vec2f(rflows[(k * 4u + 2u) * ng + gi], rflows[(k * 4u + 3u) * ng + gi]);
      let a = textureSampleLevel(prev, samp, (q + fk * s0 + 0.5) / size, 0.0).rgb;
      let b = textureSampleLevel(cur, samp, (q + nk * s1 + 0.5) / size, 0.0).rgb;
      mid += w0 * a + w1 * b;
      mk += w0; fp += wc * fk; fnv += wc * nk;
    }
    let ws0 = exp(lg[8u] - mx) * inv;
    let ws1 = exp(lg[9u] - mx) * inv;
    let pa0 = textureSampleLevel(prev, samp, uv, 0.0).rgb;
    let pb0 = textureSampleLevel(cur, samp, uv, 0.0).rgb;
    mid += ws0 * pa0 + ws1 * pb0;
    mk += ws0;
    let fp_r = fp + vec2f(bilRef(0u, q), bilRef(1u, q));
    let fn_r = fnv + vec2f(bilRef(2u, q), bilRef(3u, q));
    let mk_r = clamp(mk + bilRef(4u, q), 0.0, 1.0);
    let gate = 1.0 / (1.0 + exp(-bilRef(5u, q)));
    let a_r = textureSampleLevel(prev, samp, (q + fp_r * s0 + 0.5) / size, 0.0).rgb;
    let b_r = textureSampleLevel(cur, samp, (q + fn_r * s1 + 0.5) / size, 0.0).rgb;
    let mid_r = mk_r * a_r + (1.0 - mk_r) * b_r;
    let rgb = (1.0 - abs(2.0 * p.t - 1.0)) * vec3f(bilRef(6u, q), bilRef(7u, q), bilRef(8u, q));
    c = clamp(mix(mid, mid_r, gate) + rgb, vec3f(0.0), vec3f(1.0));
    if (p.rule > 0.0) {
      let d = abs(pb0 - pa0);
      let s = max(0.0, 1.0 - (d.x + d.y + d.z) / (3.0 * p.rule));
      c = mix(c, mix(pa0, pb0, p.t), s);
    }
  }
  if (p.compare == 1u && abs(uv.x - p.split) < 0.0012) { c = vec3f(1.0); }
  return vec4f(c, 1.0);
}`,xe=class s{constructor(t,i,r,a){this.device=t;this.session=i;this.w=r;this.h=a;let n=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST;for(let c=0;c<2;c++){let f=t.createBuffer({size:3*r*a*4,usage:n,label:`rife-in${c}`});this.ins.push(f),i&&(this.feeds[`img${c}`]=ve.fromGpuBuffer(f,{dataType:"float32",dims:[1,3,a,r]}))}this.flow=t.createBuffer({size:4*r*a*4,usage:n,label:"rife-flow"}),this.mask=t.createBuffer({size:4*r*a*4,usage:n,label:"rife-mask"}),i&&(this.fetches.flow=ve.fromGpuBuffer(this.flow,{dataType:"float32",dims:[1,4,a,r]}),this.fetches.mask=ve.fromGpuBuffer(this.mask,{dataType:"float32",dims:[1,1,a,r]})),this.dims=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t.queue.writeBuffer(this.dims,0,new Uint32Array([r,a,0,0])),this.params=t.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.sampler=t.createSampler({magFilter:"linear",minFilter:"linear"})}device;session;w;h;kind="interp";graphCapture=!1;ins=[];flow;mask;feeds={};fetches={};prev;cur;rawPrev;rawCur;dims;params;sampler;capturePipe;copyPipe;captureTexPipe;copyTexPipe;displayPipe;displayPipeRgba;displayRegionPipeRgba;hasFlow=!1;hasRgb=!1;staticRule=0;_currOnly=!1;_extrapMode=0;get currOnly(){return this._currOnly}get isExtrap(){return this._extrapMode!==0}count=0;format=navigator.gpu.getPreferredCanvasFormat();net;prevFlow;flowGrid;regionFlows;regionLogits;regionRef;displayRegionPipe;curIsCached=!1;reuseReady=!1;get engine(){return this.net?"wgsl":"onnx"}get hasFrameCache(){return this.net?.hasFrameCache??!1}static async create(t,i,r){let a=await Te.create(new Uint8Array(t),{executionProviders:["webgpu"],preferredOutputLocation:"gpu-buffer",graphOptimizationLevel:"all"}),n=await we.webgpu.device,c=new s(n,a,i,r);return await c.buildPipelines(),c}static async createWgsl(t,i,r,a,n,c){let f=new s(t,void 0,a,n);f.net=await Ue.create(t,i,r,a,n,void 0,c),f.hasRgb=i.tensors.mask?.c===4,f.staticRule=i.staticRule??0,f._currOnly=!!c?.invExtrap||!!i.currOnly,f._extrapMode=c?.invExtrap?2:i.currOnly||(i.timeOut??.5)>1?1:0;let e={img0:f.ins[0],img1:f.ins[1],flow:f.flow,mask:f.mask};if(i.temporal&&i.tensors.prev_flow&&i.tensors.flow_grid){let u=i.tensors.prev_flow,o=u.c*(a/u.s)*(n/u.s)*4,d=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST;f.prevFlow=t.createBuffer({size:o,usage:d,label:"spire-prev-flow"}),f.flowGrid=t.createBuffer({size:o,usage:d,label:"spire-flow-grid"}),e.prev_flow=f.prevFlow,e.flow_grid=f.flowGrid}if(i.tensors.region_flows&&i.tensors.region_logits&&i.tensors.region_ref){let u=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,o=(d,p)=>{let y=i.tensors[d];return t.createBuffer({size:y.c*(a/y.s)*(n/y.s)*4,usage:u,label:p})};f.regionFlows=o("region_flows","region-flows"),f.regionLogits=o("region_logits","region-logits"),f.regionRef=o("region_ref","region-ref"),e.region_flows=f.regionFlows,e.region_logits=f.regionLogits,e.region_ref=f.regionRef}return await f.net.bindNamed(e),await f.buildPipelines(!!f.regionFlows),f}async buildPipelines(t=!1){let i=this,r=this.device;i.capturePipe=await r.createComputePipelineAsync({layout:"auto",compute:{module:r.createShaderModule({code:Xe}),entryPoint:"main"}});let a=r.createShaderModule({code:Ke});i.copyPipe=await r.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"vs"},fragment:{module:r.createShaderModule({code:Qe}),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}),i.displayPipe=await r.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"vs"},fragment:{module:r.createShaderModule({code:_t}),entryPoint:"fs",targets:[{format:i.format}]}}),i.displayPipeRgba=await r.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"vs"},fragment:{module:r.createShaderModule({code:_t}),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}),t&&(i.displayRegionPipe=await r.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"vs"},fragment:{module:r.createShaderModule({code:kt}),entryPoint:"fs",targets:[{format:i.format}]}}),i.displayRegionPipeRgba=await r.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"vs"},fragment:{module:r.createShaderModule({code:kt}),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}))}reset(){if(this.count=0,this.hasFlow=!1,this.curIsCached=!1,this.reuseReady=!1,this.prevFlow){let t=this.device.createCommandEncoder();t.clearBuffer(this.prevFlow),this.device.queue.submit([t.finish()])}}get ready(){return this.count>=2}tex(t,i){return this.device.createTexture({size:[t,i],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST})}ingest(t,i,r,a){let n=this.device,c=i instanceof GPUTexture;if(c&&!this.captureTexPipe){let p=y=>n.createShaderModule({code:y.replace("texture_external","texture_2d<f32>")});this.captureTexPipe=n.createComputePipeline({layout:"auto",compute:{module:p(Xe),entryPoint:"main"}}),this.copyTexPipe=n.createRenderPipeline({layout:"auto",vertex:{module:n.createShaderModule({code:Ke}),entryPoint:"vs"},fragment:{module:p(Qe),entryPoint:"fs",targets:[{format:"rgba8unorm"}]}})}let f=c?i.createView():i,e=c?this.captureTexPipe:this.capturePipe,u=c?this.copyTexPipe:this.copyPipe;this.reuseReady=this.curIsCached&&!!this.net?.hasFrameCache,this.curIsCached=!1,t.copyBufferToBuffer(this.ins[1],0,this.ins[0],0,3*this.w*this.h*4);let o=t.beginComputePass();o.setPipeline(e),o.setBindGroup(0,n.createBindGroup({layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.ins[1]}},{binding:3,resource:{buffer:this.dims}}]})),o.dispatchWorkgroups(Math.ceil(this.w/16),Math.ceil(this.h/16)),o.end(),!this.cur||this.cur.width!==r||this.cur.height!==a?(this.cur?.destroy(),this.prev?.destroy(),this.cur=this.tex(r,a),this.prev=this.tex(r,a),this.count=0,this.curIsCached=!1,this.reuseReady=!1,this.prevFlow&&t.clearBuffer(this.prevFlow)):t.copyTextureToTexture({texture:this.cur},{texture:this.prev},[r,a]);let d=t.beginRenderPass({colorAttachments:[{view:this.cur.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});d.setPipeline(u),d.setBindGroup(0,n.createBindGroup({layout:u.getBindGroupLayout(0),entries:[{binding:0,resource:f},{binding:1,resource:this.sampler}]})),d.draw(3),d.end(),this.count++}ingestRaw(t){this.reuseReady=this.curIsCached&&!!this.net?.hasFrameCache,this.curIsCached=!1,this.rawPrev=this.rawCur,this.rawCur=new Float32Array(t);let i=this.device.createCommandEncoder();i.copyBufferToBuffer(this.ins[1],0,this.ins[0],0,3*this.w*this.h*4),this.device.queue.submit([i.finish()]),this.device.queue.writeBuffer(this.ins[1],0,t),this.count++}encodePredict(t){if(!this.net)return;this.reuseReady&&this.net.copyCached(t);let i=t.beginComputePass();this.net.encode(i,this.reuseReady),i.end(),this.prevFlow&&this.flowGrid&&t.copyBufferToBuffer(this.flowGrid,0,this.prevFlow,0,this.prevFlow.size),this.reuseReady=!1,this.curIsCached=this.net.hasFrameCache,this.hasFlow=!0}async predict(t=0){if(this.net){let i=this.device.createCommandEncoder();this.encodePredict(i),this.device.queue.submit([i.finish()])}else await this.session.run(this.feeds,this.fetches),this.hasFlow=!0}profile(t=!1){return this.net?.profile(t)}async read(){let t=async i=>{let r=this.device.createBuffer({size:i.size,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),a=this.device.createCommandEncoder();a.copyBufferToBuffer(i,0,r,0,i.size),this.device.queue.submit([a.finish()]),await r.mapAsync(GPUMapMode.READ);let n=new Float32Array(r.getMappedRange().slice(0));return r.destroy(),n};return{flow:await t(this.flow),mask:await t(this.mask)}}async readMid(){if(!this.rawPrev||!this.rawCur)throw new Error("readMid requires two ingested frames");let t=this.device,i=this.w,r=this.h,a=i*r,n=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST,c=y=>{let k=t.createTexture({size:[i,r],format:"rgba8unorm",usage:n}),_=new Uint8Array(a*4);for(let $=0;$<a;$++)_[$*4]=Math.round(Math.min(1,Math.max(0,y[$]))*255),_[$*4+1]=Math.round(Math.min(1,Math.max(0,y[a+$]))*255),_[$*4+2]=Math.round(Math.min(1,Math.max(0,y[2*a+$]))*255),_[$*4+3]=255;return t.queue.writeTexture({texture:k},_,{bytesPerRow:i*4},[i,r]),k};this.prev?.destroy(),this.cur?.destroy(),this.prev=c(this.rawPrev),this.cur=c(this.rawCur),this.hasFlow=!0;let f=t.createTexture({size:[i,r],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),e=Math.ceil(i*4/256)*256,u=t.createBuffer({size:e*r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),o=t.createCommandEncoder();this.draw(o,f.createView(),1,!1,1,.5,.5,{display:this.displayPipeRgba,region:this.displayRegionPipeRgba}),o.copyTextureToBuffer({texture:f},{buffer:u,bytesPerRow:e},[i,r]),t.queue.submit([o.finish()]),await u.mapAsync(GPUMapMode.READ);let d=new Uint8Array(u.getMappedRange()),p=new Float32Array(a*3);for(let y=0;y<r;y++)for(let k=0;k<i;k++){let _=y*e+k*4,$=(y*i+k)*3;p[$]=d[_]/255,p[$+1]=d[_+1]/255,p[$+2]=d[_+2]/255}return u.unmap(),u.destroy(),f.destroy(),p}async readMidRgba8(t=this.w,i=this.h,r=.5){if(!this.rawPrev||!this.rawCur)throw new Error("readMidRgba8 requires two ingested frames");let a=this.device,n=this.w,c=this.h,f=n*c,e=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST,u=b=>{let U=a.createTexture({size:[n,c],format:"rgba8unorm",usage:e}),v=new Uint8Array(f*4);for(let P=0;P<f;P++)v[P*4]=Math.round(Math.min(1,Math.max(0,b[P]))*255),v[P*4+1]=Math.round(Math.min(1,Math.max(0,b[f+P]))*255),v[P*4+2]=Math.round(Math.min(1,Math.max(0,b[2*f+P]))*255),v[P*4+3]=255;return a.queue.writeTexture({texture:U},v,{bytesPerRow:n*4},[n,c]),U};this.prev?.destroy(),this.cur?.destroy(),this.prev=u(this.rawPrev),this.cur=u(this.rawCur),this.hasFlow=!0;let o=a.createTexture({size:[t,i],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),d=Math.ceil(t*4/256)*256,p=a.createBuffer({size:d*i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),y=a.createCommandEncoder();this.draw(y,o.createView(),1,!1,1,.5,r,{display:this.displayPipeRgba,region:this.displayRegionPipeRgba}),y.copyTextureToBuffer({texture:o},{buffer:p,bytesPerRow:d},[t,i]),a.queue.submit([y.finish()]),await p.mapAsync(GPUMapMode.READ);let k=new Uint8Array(p.getMappedRange()),_=t*4,$=new Uint8Array(t*i*4);for(let b=0;b<i;b++)$.set(k.subarray(b*d,b*d+_),b*_);return p.unmap(),p.destroy(),o.destroy(),$}draw(t,i,r,a,n=1,c=.5,f=.5,e){if(!this.cur||!this.prev)return;let u=new ArrayBuffer(48);new Uint32Array(u,0,2).set([r===1&&this.hasFlow?1:0,a?1:0]),new Float32Array(u,8,6).set([this.w,this.h,c,this.hasRgb?1:0,this.staticRule,f]),new Uint32Array(u,32,1).set([this._extrapMode]),new Float32Array(u,36,1).set([n]),this.device.queue.writeBuffer(this.params,0,u);let o=t.beginRenderPass({colorAttachments:[{view:i,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]}),d=e?.display??this.displayPipe,p=e?.region??this.displayRegionPipe;p&&this.regionFlows&&this.regionLogits&&this.regionRef?(o.setPipeline(p),o.setBindGroup(0,this.device.createBindGroup({layout:p.getBindGroupLayout(0),entries:[{binding:0,resource:this.prev.createView()},{binding:1,resource:this.cur.createView()},{binding:2,resource:this.sampler},{binding:3,resource:{buffer:this.regionFlows}},{binding:4,resource:{buffer:this.regionLogits}},{binding:5,resource:{buffer:this.regionRef}},{binding:6,resource:{buffer:this.params}}]}))):(o.setPipeline(d),o.setBindGroup(0,this.device.createBindGroup({layout:d.getBindGroupLayout(0),entries:[{binding:0,resource:this.prev.createView()},{binding:1,resource:this.cur.createView()},{binding:2,resource:this.sampler},{binding:3,resource:{buffer:this.flow}},{binding:4,resource:{buffer:this.mask}},{binding:5,resource:{buffer:this.params}}]}))),o.draw(3),o.end()}async destroy(){await this.session?.release(),this.net?.destroy();for(let t of[...this.ins,this.flow,this.mask])t.destroy();this.prevFlow?.destroy(),this.flowGrid?.destroy(),this.regionFlows?.destroy(),this.regionLogits?.destroy(),this.regionRef?.destroy(),this.cur?.destroy(),this.prev?.destroy()}};var Fe="[YT-MLSR FG]",Ze=class{constructor(t,i){this.env=t;this.settings=i}env;settings;status={state:"idle"};video;canvas;stats;device;wgslDevice;ctx;fg;queue=[];pending=[];curShown=!0;curDue=0;clockOff;clockRate=1;curMult=2;split=.5;fgKey="";loading;rvfc=0;raf=0;lastPresented=-1;lastMediaTime=-1;dtEma=0;vsyncEma=1e3/60;lastRaf=0;running=!1;frameId=0;predFor=-1;predShown=!0;predAt=0;nVideo=0;nOut=0;nLate=0;nGen=0;genShown=!1;held;heldDevice;runEma=0;statT=performance.now();apply(t){let i=this.settings;this.settings=t,t.enabled||(this.show(!1),this.setStatus("idle")),(i.model!==t.model||i.size!==t.size||i.fp16!==t.fp16||i.engine!==t.engine||t.enabled&&!i.enabled)&&this.ensureModel(),this.stats&&(this.stats.style.display=t.enabled&&t.showStats?"block":"none"),i.compare!==t.compare&&this.redraw()}async attach(t,i){this.detach(),this.video=t;let r=document.createElement("canvas");r.className="mlsr-fg-canvas",Object.assign(r.style,{position:"absolute",pointerEvents:"none",zIndex:"2",display:"none"}),i.insertBefore(r,t.nextSibling),this.canvas=r;let a=document.createElement("div");Object.assign(a.style,{position:"absolute",right:"12px",top:"12px",zIndex:"61",pointerEvents:"none",whiteSpace:"pre",font:"12px/1.45 ui-monospace, Consolas, monospace",color:"#e8e8e8",background:"rgba(0,0,0,.62)",padding:"6px 9px",borderRadius:"6px",display:"none"}),(t.closest("#movie_player")??i).appendChild(a),this.stats=a,this.layout();let n=(f,e)=>{this.video===t&&(this.rvfc=t.requestVideoFrameCallback(n),this.onFrame(e))};this.rvfc=t.requestVideoFrameCallback(n);let c=f=>{this.video===t&&(this.raf=requestAnimationFrame(c),this.lastRaf&&(this.vsyncEma=this.vsyncEma*.95+Math.min(50,f-this.lastRaf)*.05),this.lastRaf=f,this.onRaf())};this.raf=requestAnimationFrame(c),t.addEventListener("seeking",this.onSeek),this.settings.enabled&&this.ensureModel()}detach(){this.video&&(this.video.cancelVideoFrameCallback(this.rvfc),this.video.removeEventListener("seeking",this.onSeek)),cancelAnimationFrame(this.raf),this.flushPending(),this.canvas?.remove(),this.stats?.remove(),this.held?.destroy(),this.held=void 0,this.genShown=!1,this.canvas=this.stats=this.ctx=this.video=void 0}onSeek=()=>{this.fg?.reset(),this.predShown=!0,this.queue=[],this.flushPending(),this.curShown=!0};flushPending(){for(let t of this.pending)t.frame.close();this.pending=[]}layout(){let t=this.video,i=this.canvas;if(!t||!i)return;Object.assign(i.style,{left:`${t.offsetLeft}px`,top:`${t.offsetTop}px`,width:`${t.offsetWidth}px`,height:`${t.offsetHeight}px`});let r=window.devicePixelRatio||1,a=Math.max(2,Math.min(2160,Math.round(t.offsetHeight*r))),n=Math.max(2,Math.round(a*t.offsetWidth/Math.max(1,t.offsetHeight)));(i.width!==n||i.height!==a)&&(i.width=n,i.height=a)}async ensureModel(){let t=this.video;if(!t||!this.settings.enabled)return;let[i,r]=this.netSize(t.videoWidth,t.videoHeight),a=this.modelKey(i,r);if(!(a===this.fgKey||a===this.loading)){this.loading=a,this.setStatus("loading",`\u30E2\u30C7\u30EB\u8AAD\u307F\u8FBC\u307F\u4E2D: ${a}`);try{let n=this.engine==="wgsl",c,f;if(n)f=await $t(this.env.modelUrl(this.modelAssetName()));else{vt({wasmPaths:this.env.wasmPaths});let o=this.interp?`${this.settings.model}_${i}x${r}`:a,d=await fetch(`${this.env.modelUrl(o)}.onnx`);if(!d.ok)throw new Error(`${o}.onnx \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093 (npm run fg-models)`);c=await d.arrayBuffer()}let e=this.fg;this.fg=void 0,this.fgKey="",this.show(!1),e&&(await this.device?.queue.onSubmittedWorkDone(),await e.destroy());let u;if(this.interp&&f?(this.wgslDevice??=(await nt()).device,u=await xe.createWgsl(this.wgslDevice,f.ir,f.weights,i,r,{invExtrap:this.settings.model==="spire_1_3_inv"})):this.interp?u=await xe.create(c,i,r):f?(this.wgslDevice??=(await nt()).device,u=await Le.createWgsl(this.wgslDevice,f.ir,f.weights,i,r)):u=await Le.create(c,i,r),this.device&&this.device!==u.device&&(this.ctx=void 0),this.device=u.device,this.loading!==a){await u.destroy();return}this.fg=u,this.fgKey=a,this.genShown=!1,console.info(Fe,"model ready",a),this.setStatus("running")}catch(n){console.error(Fe,n),this.setStatus("error",String(n?.message??n))}finally{this.loading===a&&(this.loading=void 0)}}}modelAssetName(){return this.settings.model==="spire_1_3_inv"?"spire_1_3":this.settings.model}get interp(){return this.settings.model.startsWith("rife")||this.vrfgInterp}get vrfgInterp(){return this.settings.model.startsWith("vi_")||this.settings.model.startsWith("spire")}get engine(){return this.vrfgInterp?"wgsl":this.settings.engine}netSize(t,i){if(this.vrfgInterp)return xt(this.settings.size,t,i,mt(this.settings.model));let[r,a]=st(this.settings.size,i);return this.interp?this.settings.size==="auto"?[640,384]:r<=640?[640,384]:[960,576]:[r,a]}modelKey(t,i){return this.interp?`${this.settings.model}_${t}x${i}_${this.engine}`:this.engine==="wgsl"?`${this.settings.model}_${t}x${i}_wgsl`:`${this.settings.model}_${t}x${i}${this.settings.fp16?"_fp16":""}`}target(){if(!(!this.canvas||!this.device))return this.ctx||(this.ctx=this.canvas.getContext("webgpu")??void 0,this.ctx?.configure({device:this.device,format:navigator.gpu.getPreferredCanvasFormat(),alphaMode:"opaque",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST})),this.ctx?.getCurrentTexture().createView()}drawGen(t,i){if(!this.settings.genOnly){let a=this.target();return a&&i(a),!!a}let r=this.heldTex();return r?(i(r.createView()),this.genShown=!0,this.drawHeld(t)):!1}drawHeld(t){if(!this.held||!this.target())return!1;let i=this.ctx.getCurrentTexture();return i.width!==this.held.width||i.height!==this.held.height?!1:(t.copyTextureToTexture({texture:this.held},{texture:i},[i.width,i.height]),!0)}heldTex(){if(!this.canvas||!this.device||!this.target())return;let t=this.ctx.getCurrentTexture();return(!this.held||this.held.width!==t.width||this.held.height!==t.height||this.heldDevice!==this.device)&&(this.held?.destroy(),this.held=this.device.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC,label:"fg-held"}),this.heldDevice=this.device),this.held}drawReal(t,i){if(this.skipReal())return this.drawHeld(t);let r=this.target();return r&&i(r),!!r}onFrame(t){let i=this.video,r=this.fg,a=this.device;this.nVideo++;let n=t.mediaTime-this.lastMediaTime,c=t.presentedFrames===this.lastPresented+1&&n>.004&&n<.1;if(this.lastPresented=t.presentedFrames,this.lastMediaTime=t.mediaTime,c&&(this.dtEma=this.dtEma?this.dtEma*.9+n*.1:n),!this.settings.enabled||!r||!a||i.readyState<2||i.videoWidth===0)return;if(i.mediaKeys){this.show(!1),this.setStatus("bypass","DRM \u4FDD\u8B77\u3055\u308C\u305F\u52D5\u753B");return}let f=this.netSize(i.videoWidth,i.videoHeight);this.modelKey(f[0],f[1])!==this.fgKey&&this.ensureModel();let e=this.dtEma*1e3/Math.max(.1,i.playbackRate);if(this.dtEma&&e<this.vsyncEma*1.6){this.show(!1),this.setStatus("bypass",`\u52D5\u753B\u306E\u30D5\u30EC\u30FC\u30E0\u9593\u9694 (${e.toFixed(1)} ms) \u304C\u753B\u9762\u306E\u66F4\u65B0\u9593\u9694\u306B\u8FD1\u3044\u305F\u3081\u4E0D\u8981`);return}c||(r.reset(),this.genShown=!1);let u=Math.max(2,Math.min(4,Math.round(this.settings.mult||2)));for(;u>2&&e<this.vsyncEma*.8*u;)u--;if(this.curMult=u,this.layout(),!this.canvas||!this.device)return;if(r instanceof xe&&!r.isExtrap){this.onInterpFrame(t,r,a,c);return}try{let[p,y]=this.fullSize(),k=a.createCommandEncoder();r.ingest(k,a.importExternalTexture({source:i}),p,y),this.drawReal(k,_=>r.draw(k,_,0,this.settings.compare,this.settings.gain,this.split)),this.nOut++,a.queue.submit([k.finish()]),this.show(!0),this.setStatus("running")}catch(p){console.error(Fe,p),this.setStatus("error",String(p?.message??p));return}if(this.predFor===this.frameId&&!this.predShown&&this.nLate++,this.frameId++,this.predShown=!0,!r.ready||this.running||i.paused)return;let o=this.frameId,d=performance.now();this.running=!0,r.predict(this.settings.smooth).then(async()=>{if(a.queue.onSubmittedWorkDone().then(()=>{let p=performance.now()-d;this.runEma=this.runEma?this.runEma*.9+p*.1:p}),this.running=!1,o!==this.frameId){this.nLate++;return}this.predFor=o,this.predShown=!1,this.predAt=d+e/2,this.onRaf()},p=>{this.running=!1,console.error(Fe,p),this.setStatus("error",String(p?.message??p))})}onInterpFrame(t,i,r,a){let n=this.video,c=performance.now(),f=Math.max(.1,n.playbackRate),e=c-t.mediaTime*1e3/f;this.clockOff===void 0||!a||f!==this.clockRate||Math.abs(e-this.clockOff)>40?(this.clockOff=e,this.clockRate=f):this.clockOff=this.clockOff*.95+e*.05;let u;if(a&&!n.paused&&this.pending.length<3)try{u=new VideoFrame(n)}catch{}if(u){this.pending.push({frame:u,media:t.mediaTime}),this.frameId++,this.show(!0),this.setStatus("running");return}this.flushPending(),this.queue=[];try{let o=r.createCommandEncoder(),[d,p]=this.fullSize();i.ingest(o,r.importExternalTexture({source:n}),d,p),this.drawReal(o,y=>i.draw(o,y,0,this.settings.compare,1,this.split)),r.queue.submit([o.finish()]),this.nOut++,this.curShown=!0,this.frameId++,this.show(!0),this.setStatus("running")}catch(o){console.error(Fe,o),this.setStatus("error",String(o?.message??o))}}redraw(){let t=this.fg,i=this.device,r=this.video;if(!t||!i||!r||!r.paused||!this.settings.enabled||!this.canvas||this.canvas.style.display==="none"||t instanceof xe&&!t.isExtrap&&!this.curShown)return;let a=i.createCommandEncoder(),n=this.target();n&&(t.draw(a,n,0,this.settings.compare,this.settings.gain,this.split),i.queue.submit([a.finish()]))}fullSize(){let t=this.video,i=Math.min(t.videoHeight,2160);return[Math.round(i*t.videoWidth/t.videoHeight),i]}dueOf(t,i){return(this.clockOff??performance.now())+t*1e3/this.clockRate+i+this.vsyncEma*1.5+2}pumpInterp(t,i){if(!this.video||!this.canvas)return;let a=performance.now(),n=this.vsyncEma*.5,c=this.dtEma*1e3/this.clockRate,f=!1;try{if(!this.curShown&&a>=this.curDue-n){this.nLate+=this.queue.length,this.queue=[];let e=i.createCommandEncoder();this.drawReal(e,u=>t.draw(e,u,0,this.settings.compare,1,this.split))&&(i.queue.submit([e.finish()]),this.nOut++),this.curShown=!0,f=!0}if(this.curShown&&!this.running&&this.pending.length){let e=this.pending.shift(),u=i.createCommandEncoder(),[o,d]=this.fullSize();if(t.ingest(u,i.importExternalTexture({source:e.frame}),o,d),i.queue.submit([u.finish()]),e.frame.close(),this.curDue=this.dueOf(e.media,c),this.curShown=!1,this.queue=[],t.ready){let p=this.curMult,y=performance.now();for(let k=1;k<p;k++){let _=this.curDue-c+k*c/p;_>=a-n?this.queue.push({t:k/p,at:_}):this.nLate++}this.running=!0,t.predict().then(()=>{this.running=!1,i.queue.onSubmittedWorkDone().then(()=>{let k=performance.now()-y;this.runEma=this.runEma?this.runEma*.9+k*.1:k})},k=>{this.running=!1,this.queue=[],console.error(Fe,k),this.setStatus("error",String(k?.message??k))})}}if(!f&&!this.running&&this.queue.length&&a>=this.queue[0].at-n){let e=0;for(;e+1<this.queue.length&&a>=this.queue[e+1].at-n;)e++;this.nLate+=e;let{t:u}=this.queue[e];this.queue=this.queue.slice(e+1);let o=i.createCommandEncoder();this.drawGen(o,d=>t.draw(o,d,1,this.settings.compare,1,this.split,u))&&(i.queue.submit([o.finish()]),this.nOut++,this.nGen++)}}catch(e){console.error(Fe,e),this.setStatus("error",String(e?.message??e))}}skipReal(){return this.settings.genOnly&&!!this.video&&!this.video.paused&&this.genShown&&!!this.held}onRaf(){let t=this.fg,i=this.device;if(t instanceof xe&&!t.isExtrap&&i&&this.settings.enabled&&this.pumpInterp(t,i),t&&i&&!this.predShown&&this.predFor===this.frameId&&performance.now()>=this.predAt-this.vsyncEma*.5){let a=i.createCommandEncoder();this.drawGen(a,n=>t.draw(a,n,1,this.settings.compare,this.settings.gain,this.split))&&(i.queue.submit([a.finish()]),this.nOut++,this.nGen++),this.predShown=!0}let r=performance.now();r-this.statT>1e3&&this.tickStats(r)}tickStats(t){let i=(t-this.statT)/1e3,r=this.video,a=this.fg instanceof xe&&!this.fg.isExtrap;if(this.status={...this.status,model:ht(this.settings.model),procRes:this.fg?[this.fg.w,this.fg.h]:void 0,videoRes:r?[r.videoWidth,r.videoHeight]:void 0,videoFps:this.nVideo/i,outFps:this.nOut/i,runMs:this.runEma,late:this.nLate,genFps:this.nGen/i,graphCapture:this.fg?.graphCapture,fp16:this.engine==="onnx"&&this.settings.fp16&&!this.interp,engine:this.fg?.engine,mult:a?this.curMult:void 0},this.nVideo=this.nOut=this.nGen=0,this.statT=t,this.stats){let n=this.status;this.stats.style.display=this.settings.enabled&&this.settings.showStats?"block":"none",this.stats.textContent=[`VRFG \u30D5\u30EC\u30FC\u30E0\u751F\u6210 ${n.state}${n.message?` (${n.message})`:""}`,`\u30E2\u30C7\u30EB  ${n.model??"-"}  \u5165\u529B ${n.procRes?.join("\xD7")??"-"} ${n.engine==="wgsl"?"\u81EA\u4F5C\u30A8\u30F3\u30B8\u30F3":`ONNX ${n.fp16?"fp16":"fp32"}`}`,`\u52D5\u753B    ${n.videoRes?.join("\xD7")??"-"} @ ${n.videoFps?.toFixed(1)} fps`,`\u8868\u793A    ${n.outFps?.toFixed(1)} fps${n.mult?` ${n.mult}x`:""} (\u751F\u6210 ${n.genFps?.toFixed(1)} fps, \u9593\u306B\u5408\u308F\u305A \u7D2F\u8A08 ${n.late})`,`\u63A8\u8AD6    ${n.runMs?.toFixed(1)} ms (GPU \u5B8C\u4E86\u307E\u3067, \u4E88\u7B97 ${(this.dtEma*(a?1e3:500)/Math.max(.1,this.video?.playbackRate??1)).toFixed(1)} ms)`,`\u8ABF\u6574    \u52D5\u304D \xD7${this.settings.gain.toFixed(2)}  \u5E73\u6ED1\u5316 ${this.settings.smooth.toFixed(2)}`,this.settings.compare?"\u5DE6: \u5143\u306E\u6620\u50CF\u306E\u307F / \u53F3: \u751F\u6210\u30D5\u30EC\u30FC\u30E0\u3042\u308A":"",this.settings.genOnly?"\u751F\u6210\u30D5\u30EC\u30FC\u30E0\u306E\u307F\u8868\u793A\u4E2D (\u4E00\u6642\u505C\u6B62\u4E2D\u306F\u5143\u306E\u6620\u50CF)":""].filter(Boolean).join(`
`)}this.canvas&&(this.canvas.dataset.fgStatus=JSON.stringify(this.status))}show(t){this.canvas&&(this.canvas.style.display=t&&this.settings.enabled?"block":"none")}setStatus(t,i){this.status={...this.status,state:t,message:i}}};var ne=(s,t)=>s.getUint32(t),Me=(s,t)=>s.getUint32(t)*4294967296+s.getUint32(t+4);function ye(s,t,i){let r=[],a=t;for(;a+8<=i;){let n=ne(s,a),c=8,f=String.fromCharCode(s.getUint8(a+4),s.getUint8(a+5),s.getUint8(a+6),s.getUint8(a+7));if(n===1?(n=Me(s,a+8),c=16):n===0&&(n=i-a),n<c||a+n>i)break;r.push({type:f,start:a,size:n,hdr:c}),a+=n}return r}var ee=(s,t,i)=>ye(s,t.start+t.hdr,t.start+t.size).find(r=>r.type===i),Je=class{constructor(t){this.b=t}b;p=0;u(t){let i=0;for(let r=0;r<t;r++)i=i*2+(this.b[this.p>>3]>>7-(this.p&7)&1),this.p++;return i}ue(){let t=0;for(;this.u(1)===0&&t<32;)t++;return 2**t-1+this.u(t)}se(){let t=this.ue();return t&1?(t+1)/2:-t/2}};function Pt(s){let t=new Uint8Array(s.length),i=0,r=0;for(let a of s){if(r>=2&&a===3){r=0;continue}t[i++]=a,r=a===0?r+1:0}return t.subarray(0,i)}function Ti(s){let t=new Je(Pt(s.subarray(1))),i=t.u(8);t.u(16),t.ue();let r=0;if([100,110,122,244,44,83,86,118,128,138,139,134,135].includes(i)){let e=t.ue();if(e===3&&(r=t.u(1)),t.ue(),t.ue(),t.u(1),t.u(1))for(let u=0;u<(e!==3?8:12);u++){if(!t.u(1))continue;let o=8,d=8;for(let p=0;p<(u<6?16:64);p++)d!==0&&(d=(o+t.se()+256)%256),o=d===0?o:d}}let a=t.ue()+4,n=t.ue(),c=0;if(n===0)c=t.ue()+4;else if(n===1){t.u(1),t.se(),t.se();let e=t.ue();for(let u=0;u<e;u++)t.se()}t.ue(),t.u(1),t.ue(),t.ue();let f=t.u(1);return{log2MaxFrameNum:a,pocType:n,log2MaxPocLsb:c,frameMbsOnly:f,separateColour:r}}async function Ii(s){let t=0;for(;t+16<=s.size;){let i=new DataView(await s.slice(t,t+16).arrayBuffer()),r=i.getUint32(0),a=String.fromCharCode(i.getUint8(4),i.getUint8(5),i.getUint8(6),i.getUint8(7));if(r===1?r=Me(i,8):r===0&&(r=s.size-t),r<8)return!1;if(a==="moov"){let n=new Uint8Array(await s.slice(t,t+r).arrayBuffer()),c=new DataView(n.buffer),f=ye(c,0,n.length)[0];for(let e of ye(c,f.hdr,f.size).filter(u=>u.type==="trak")){let u=ee(c,e,"mdia"),o=u&&ee(c,u,"minf"),d=o&&ee(c,o,"stbl"),p=u&&ee(c,u,"hdlr");if(d&&p&&String.fromCharCode(...n.subarray(p.start+p.hdr+8,p.start+p.hdr+12))==="vide")return!ee(c,d,"ctts")}return!1}t+=r}return!1}async function Ut(s){let t=new DataView(await s.slice(0,Math.min(s.size,64)).arrayBuffer());if(t.byteLength<12||String.fromCharCode(t.getUint8(4),t.getUint8(5),t.getUint8(6),t.getUint8(7))!=="ftyp"||!await Ii(s))return;let i=new Uint8Array(await s.arrayBuffer()),r=new DataView(i.buffer),n=ye(r,0,i.length).find(c=>c.type==="moov");if(n)for(let c of ye(r,n.start+n.hdr,n.start+n.size).filter(f=>f.type==="trak")){let f=ee(r,c,"mdia"),e=f&&ee(r,f,"minf"),u=e&&ee(r,e,"stbl"),o=f&&ee(r,f,"hdlr");if(!u||!o||String.fromCharCode(...i.subarray(o.start+o.hdr+8,o.start+o.hdr+12))!=="vide")continue;if(ee(r,u,"ctts"))return;let d=ee(r,u,"stsd");if(!d)return;let p=ye(r,d.start+d.hdr+8,d.start+d.size)[0];if(!p||p.type!=="avc1"&&p.type!=="avc3")return;let y=ye(r,p.start+p.hdr+78,p.start+p.size).find(R=>R.type==="avcC");if(!y)return;let k=y.start+y.hdr,_=(i[k+4]&3)+1,$;if((i[k+5]&31)>0){let R=r.getUint16(k+6);$=Ti(i.subarray(k+8,k+8+R))}if(!$||$.pocType!==0||!$.frameMbsOnly)return;let b=ee(r,u,"stsz"),U=ee(r,u,"stsc"),v=ee(r,u,"stts"),P=ee(r,u,"stco")??ee(r,u,"co64");if(!b||!U||!v||!P)return;let T=b.start+b.hdr,G=ne(r,T+4),E=ne(r,T+8),M=Array.from({length:E},(R,Y)=>G||ne(r,T+12+Y*4)),z=P.start+P.hdr,B=ne(r,z+4),W=P.type==="co64",X=Array.from({length:B},(R,Y)=>W?Me(r,z+8+Y*8):ne(r,z+8+Y*4)),I=U.start+U.hdr,N=ne(r,I+4),A=[];for(let R=0;R<N;R++){let Y=ne(r,I+8+R*12)-1,ae=ne(r,I+12+R*12),oe=R+1<N?ne(r,I+8+(R+1)*12)-1:B;for(let ce=Y;ce<oe;ce++){let se=X[ce];for(let pe=0;pe<ae&&A.length<E;pe++)A.push(se),se+=M[A.length-1]}}if(A.length!==E)return;let D=v.start+v.hdr,h=ne(r,D+4),m=[],x=0;for(let R=0;R<h;R++){let Y=ne(r,D+8+R*8),ae=ne(r,D+12+R*8);for(let oe=0;oe<Y;oe++)m.push(x),x+=ae}if(m.length!==E)return;let F=2**$.log2MaxPocLsb,j=0,C=0,Q=-1,q=[],L=!1;for(let R=0;R<E;R++){let Y=A[R],ae=Y+M[R],oe;for(;Y+_<ae;){let ce=0;for(let rt=0;rt<_;rt++)ce=ce*256+i[Y+rt];let se=i.subarray(Y+_,Math.min(ae,Y+_+ce));Y+=_+ce;let pe=se[0]&31;if(pe!==1&&pe!==5)continue;let ge=new Je(Pt(se.subarray(1,Math.min(se.length,64))));ge.ue(),ge.ue(),ge.ue(),$.separateColour&&ge.u(2),ge.u($.log2MaxFrameNum),pe===5&&ge.ue();let Be=ge.u($.log2MaxPocLsb);pe===5&&(Q++,j=0,C=0);let Ve=j;Be<C&&C-Be>=F/2?Ve=j+F:Be>C&&Be-C>F/2&&(Ve=j-F),oe=Ve+Be,se[0]&96&&(j=Ve,C=Be);break}if(oe===void 0)return;q.push([Math.max(0,Q),oe,R]),R>0&&q[R-1][0]===q[R][0]&&q[R-1][1]>oe&&(L=!0)}if(!L)return;let H=q.slice().sort((R,Y)=>R[0]-Y[0]||R[1]-Y[1]),K=new Array(E);H.forEach(([,,R],Y)=>{K[R]=m[Y]});let S=0;for(let R=0;R<E;R++)S=Math.max(S,m[R]-K[R]);let J=K.map((R,Y)=>R+S-m[Y]),te=[];for(let R of J)te.length&&te[te.length-1][1]===R?te[te.length-1][0]++:te.push([1,R]);let re=new Uint8Array(16+te.length*8),de=new DataView(re.buffer);de.setUint32(0,re.length),re.set([99,116,116,115],4),de.setUint32(12,te.length),te.forEach(([R,Y],ae)=>{de.setUint32(16+ae*8,R),de.setUint32(20+ae*8,Y)});let We=ee(r,n,"mvhd"),Ee=ee(r,f,"mdhd"),me=ee(r,c,"tkhd");if(!We||!Ee||!me)return;let Oe=(R=>i[R.start+R.hdr])(me)===1?Me(r,me.start+me.hdr+28):ne(r,me.start+me.hdr+20),ue,tt=ee(r,c,"edts");if(!tt&&S>0){ue=new Uint8Array(36);let R=new DataView(ue.buffer);R.setUint32(0,36),ue.set([101,100,116,115],4),R.setUint32(8,28),ue.set([101,108,115,116],12),R.setUint32(20,1),R.setUint32(24,Oe),R.setUint32(28,S),R.setUint16(32,1),R.setUint16(34,0)}let He=re.length+(ue?.length??0),De=new Uint8Array(i.length+He),it=[[u.start+u.size,re]];ue&&it.push([f.start,ue]),it.sort((R,Y)=>R[0]-Y[0]);let Ne=0,Ce=0;for(let[R,Y]of it)De.set(i.subarray(Ne,R),Ce),Ce+=R-Ne,Ne=R,De.set(Y,Ce),Ce+=Y.length;De.set(i.subarray(Ne),Ce);let $e=new DataView(De.buffer),pt=(R,Y)=>{let ae=R.start+(R.start>=f.start&&ue?ue.length:0);R.hdr===16?$e.setUint32(ae+12,Me(r,R.start+8)+Y-0):$e.setUint32(ae,R.size+Y)};for(let R of[n,c])pt(R,He);for(let R of[f,e,u])pt(R,re.length);if(tt&&S>0){let R=ee(r,tt,"elst");if(R){let Y=R.start+R.hdr,ae=i[Y]===1,oe=ae?Y+8+8:Y+8+4;ae?$e.setUint32(oe+4,ne(r,oe+4)+S):$e.setUint32(oe,ne(r,oe)+S)}}if(n.start<Math.min(...A))for(let R of ye(r,n.start+n.hdr,n.start+n.size).filter(Y=>Y.type==="trak")){let Y=ee(r,ee(r,ee(r,ee(r,R,"mdia"),"minf"),"stbl"),"stco")??ee(r,ee(r,ee(r,ee(r,R,"mdia"),"minf"),"stbl"),"co64");if(!Y)continue;let oe=(se=>se+(se>=u.start+u.size?re.length:0)+(ue&&se>=f.start?ue.length:0))(Y.start+Y.hdr),ce=ne(r,Y.start+Y.hdr+4);for(let se=0;se<ce;se++)if(Y.type==="stco")$e.setUint32(oe+8+se*4,ne(r,Y.start+Y.hdr+8+se*4)+He);else{let pe=oe+8+se*8,ge=Me(r,Y.start+Y.hdr+8+se*8)+He;$e.setUint32(pe,Math.floor(ge/2**32)),$e.setUint32(pe+4,ge>>>0)}}return new Blob([De],{type:s.type||"video/mp4"})}}var qi=new URL("./models/",location.href).href,ie=s=>document.getElementById(s),V={drop:ie("drop"),file:ie("file"),model:ie("model"),size:ie("size"),mult:ie("mult"),enabled:ie("enabled"),compare:ie("compare"),genOnly:ie("genOnly"),stats:ie("stats"),status:ie("status"),error:ie("error"),stage:ie("stage"),view:ie("view"),video:ie("video"),seek:ie("seek"),play:ie("play"),rate:ie("rate"),loop:ie("loop"),volume:ie("volume"),full:ie("full"),time:ie("time")},Z=V.video;function Ft(){return{...gt,enabled:V.enabled.checked,model:V.model.value,size:V.size.value,compare:V.compare.checked,genOnly:V.genOnly.checked,showStats:V.stats.checked,engine:"wgsl",mult:Number(V.mult.value)||2}}var he=new Ze({modelUrl:s=>qi+s,wasmPaths:""},Ft());window.__fgDemo={fg:he,video:Z};for(let s of[V.model,V.size,V.mult,V.enabled,V.compare,V.genOnly,V.stats])s.addEventListener("change",()=>{he.apply(Ft()),Re()});var le=ie("split");function Re(){let s=V.compare.checked&&V.enabled.checked&&!!Z.src&&Z.videoWidth>0;le.style.display=s?"block":"none",s&&Object.assign(le.style,{left:`${Z.offsetLeft+he.split*Z.offsetWidth}px`,top:`${Z.offsetTop}px`,height:`${Z.offsetHeight}px`})}le.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),le.setPointerCapture(s.pointerId);let t=r=>{let a=Z.getBoundingClientRect();he.split=Math.min(1,Math.max(0,(r.clientX-a.left)/Math.max(1,a.width))),Re(),he.redraw()},i=()=>{le.removeEventListener("pointermove",t),le.removeEventListener("pointerup",i),le.removeEventListener("pointercancel",i)};le.addEventListener("pointermove",t),le.addEventListener("pointerup",i),le.addEventListener("pointercancel",i)});le.addEventListener("click",s=>s.stopPropagation());function et(s){V.error.textContent=s,V.error.hidden=!s}var Se="",ut=!1;async function lt(s){if(et(""),!navigator.gpu){et("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F WebGPU \u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\uFF08Chrome / Edge \u306E\u6700\u65B0\u7248\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\uFF09");return}Se&&URL.revokeObjectURL(Se),V.drop.querySelector(".name").textContent=s.name,V.status.textContent="\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026";let t=s;ut=!1;try{let i=await Ut(s);i&&(t=i,ut=!0)}catch(i){console.warn("mp4 repair failed",i)}Se=URL.createObjectURL(t),Z.src=Se,V.stage.hidden=!1,Z.isConnected&&await he.attach(Z,V.view)}Z.addEventListener("loadedmetadata",()=>{V.seek.max=String(Z.duration||0),V.status.textContent=`${V.drop.querySelector(".name").textContent}\uFF1A${Z.videoWidth}\xD7${Z.videoHeight}\u3001${ft(Z.duration)}${ut?"\uFF08\u30D5\u30EC\u30FC\u30E0\u306E\u8868\u793A\u9806\u306E\u60C5\u5831\u304C\u6B20\u3051\u3066\u3044\u305F\u306E\u3067\u88DC\u3063\u3066\u518D\u751F\u3057\u3066\u3044\u307E\u3059\uFF09":""}`,he.layout(),Re()});Z.addEventListener("error",()=>{let s=Z.error;et(`\u3053\u306E\u52D5\u753B\u306F\u30D6\u30E9\u30A6\u30B6\u3067\u518D\u751F\u3067\u304D\u307E\u305B\u3093${s?`\uFF08${s.message||`\u30B3\u30FC\u30C9 ${s.code}`}\uFF09`:""}`)});Z.addEventListener("play",()=>{V.play.textContent="\u275A\u275A \u505C\u6B62"});Z.addEventListener("pause",()=>{V.play.textContent="\u25B6 \u518D\u751F"});Z.addEventListener("timeupdate",()=>{dt||(V.seek.value=String(Z.currentTime)),V.time.textContent=`${ft(Z.currentTime)} / ${ft(Z.duration)}`});var dt=!1;V.seek.addEventListener("input",()=>{dt=!0,Z.currentTime=Number(V.seek.value)});V.seek.addEventListener("change",()=>{dt=!1,V.seek.blur()});var ct=()=>{Z.paused?Z.play().catch(s=>et(String(s?.message??s))):Z.pause()};V.play.addEventListener("click",()=>{ct(),V.play.blur()});V.rate.addEventListener("change",()=>{Z.playbackRate=Number(V.rate.value)});V.loop.addEventListener("change",()=>{Z.loop=V.loop.checked});V.volume.addEventListener("input",()=>{Z.volume=Number(V.volume.value)});V.full.addEventListener("click",()=>{V.view.requestFullscreen?.()});Z.loop=V.loop.checked;Z.volume=Number(V.volume.value);Z.addEventListener("click",ct);window.addEventListener("resize",()=>{he.layout(),Re()});new ResizeObserver(()=>{he.layout(),Re()}).observe(Z);document.addEventListener("fullscreenchange",()=>{Object.assign(Z.style,document.fullscreenElement?{width:"100%",height:"100%",maxHeight:"none",objectFit:"contain"}:{width:"",height:"",maxHeight:"",objectFit:""}),requestAnimationFrame(()=>{he.layout(),Re()})});document.addEventListener("keydown",s=>{s.key===" "&&!s.ctrlKey&&!s.metaKey&&!s.altKey&&Z.src&&!(s.target instanceof HTMLInputElement||s.target instanceof HTMLSelectElement)&&(s.preventDefault(),ct())});V.file.addEventListener("change",()=>{let s=V.file.files?.[0];s&&lt(s)});V.drop.addEventListener("dragover",s=>{s.preventDefault(),V.drop.classList.add("over")});V.drop.addEventListener("dragleave",()=>V.drop.classList.remove("over"));V.drop.addEventListener("drop",s=>{s.preventDefault(),V.drop.classList.remove("over");let t=s.dataTransfer?.files?.[0];t&&lt(t)});document.addEventListener("dragover",s=>s.preventDefault());document.addEventListener("drop",s=>{if(V.drop.contains(s.target))return;s.preventDefault();let t=s.dataTransfer?.files?.[0];t&&lt(t)});function ft(s){if(!Number.isFinite(s))return"--:--";let t=Math.floor(s/60),i=s-t*60;return`${t}:${i.toFixed(2).padStart(5,"0")}`}
