import{a as e}from"./cameraMath-C7akZyHP.js";import{t}from"./materialDefines-V81cNDYN.js";import{t as n}from"./materialPluginBase-D1Gk46CK.js";import{t as r}from"./standardMaterial-gUP0kJll.js";import{t as i}from"./shaderLanguage-CsgORKnQ.js";var a=2.2;function o(e,t){for(let n=Object.getPrototypeOf(e);n&&n!==Object.prototype;n=Object.getPrototypeOf(n))if((Object.getOwnPropertyDescriptor(n,`getClassName`)?.value)?.call(e)===t)return!0;return!1}function s(s){let{GROUND_LIGHT_TABLE:c,GROUND_LIGHT_SAMPLES:l,GROUND_LIGHT_LEAST_SINE:u,MERCATOR_MAX_LAT_DEG:d,NIGHT_RADIANCE_UNITS:f,groundLightAt:p}=s;class m extends t{TERRAIN_LIGHT=!1;TERRAIN_LIGHT_PER_POINT=!1;TERRAIN_NIGHT_LIGHTS=!1;TERRAIN_LIGHT_LIT=!1;TERRAIN_AERIAL_PERSPECTIVE=!1}let h=(c.fineToDeg-c.fromDeg)/c.fineStepDeg,g=new WeakMap;function _(e){let t=g.get(e);return t||(t={lighting:null,local:[],nightMap:null,plugins:new Set},g.set(e,t)),t}let v=`TerrainLight`,y=e=>!!e.lighting?.night&&e.nightMap!==null;function b(e,t){let n=_(e),r=n.lighting;if(r===t)return!1;let i=y(n),a=!!r?.surfaceLit,o=!!r?.aerial;if(n.lighting=t,r===null!=(t===null)||r&&t&&r.perPoint!==t.perPoint||i!==y(n)||a!==!!t?.surfaceLit||o!==!!t?.aerial)for(let e of n.plugins)e.markAllDefinesAsDirty();return!0}function x(e,t){let n=_(e),r=n.nightMap;if(r===t||r&&t&&r.texture===t.texture&&r.zoom===t.zoom&&r.x===t.x&&r.y===t.y&&r.tiles===t.tiles)return!1;let i=y(n);if(n.nightMap=t,i!==y(n))for(let e of n.plugins)e.markAllDefinesAsDirty();return!0}function S(e){return g.get(e)?.nightMap??null}function C(e,t){let n=_(e),r=t.slice(0,4).map(e=>({...e,cosInner:Math.max(e.cosInner,e.cosOuter+1e-4)}));return r.length===0&&n.local.length===0?!1:(n.local=r,!0)}function w(e){return g.get(e)?.lighting??null}function T(e){return g.get(e)?.local??[]}function E(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}let D=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function O(e,t,n,r=0){let i=[n[0]-e.centre[0],n[1]-e.centre[1],n[2]-e.centre[2]],a=Math.hypot(i[0],i[1],i[2])||1;i[0]/=a,i[1]/=a,i[2]/=a;let o=[e.ambient[0],e.ambient[1],e.ambient[2]];if(e.night&&D(i,e.sunDirection)<=(e.night.switchSine??2)){let t=Math.max(0,r-e.night.floor);for(let n=0;n<3;n++)o[n]+=t*e.night.light[n]}if(e.perPoint){let t=p(e.table,D(i,e.sunDirection)),n=p(e.table,D(i,e.moonDirection));for(let r=0;r<3;r++)o[r]+=t[r]*e.sunScale[r]+n[r]*e.moonScale[r]}for(let e of t){let t=[e.position[0]-n[0],e.position[1]-n[1],e.position[2]-n[2]],r=Math.max(1,D(t,t)),a=Math.sqrt(r),s=[t[0]/a,t[1]/a,t[2]/a],c=E(e.cosOuter,e.cosInner,-D(s,e.direction)),l=Math.max(0,D(i,s));for(let t=0;t<3;t++)o[t]+=e.factor[t]*c*l/r}return o}function k(e){return e instanceof r&&e.disableLighting||o(e,`PBRMaterial`)&&e.unlit===!0}function A(e){return!(k(e)||o(e,`PBRBaseMaterial`))||e.pluginManager?.getPlugin(v)?!1:(new X(e),!0)}let j=e=>Number.isInteger(e)?`${e}.0`:`${e}`,M=c,N=`(e <= ${j(M.fineToDeg)} ? (e - ${j(M.fromDeg)}) / ${j(M.fineStepDeg)} : ${j(h)} + (e - ${j(M.fineToDeg)}) / ${j(M.coarseStepDeg)})`,P=`(smoothstep(${j(M.fromDeg-M.fadeDeg)}, ${j(M.fromDeg)}, e) * max(mu, ${j(u)}))`,F={oneMinusE2:j(1-e),maxLat:j(d*Math.PI/180),twoPi:j(2*Math.PI),quarterPi:j(Math.PI/4),highByte:j(65280/f),lowByte:j(255/f)},I=`#ifdef TERRAIN_NIGHT_LIGHTS
uniform sampler2D terrainNightMap;
float terrainNightRadiance(vec3 positionW) {
  vec3 p = positionW - terrainLightCentre.xyz;
  float x = dot(p, terrainNightAxisX.xyz);
  float y = dot(p, terrainNightAxisY.xyz);
  float lat = clamp(atan(dot(p, terrainNightAxisZ.xyz), ${F.oneMinusE2} * length(vec2(x, y))), -${F.maxLat}, ${F.maxLat});
  vec2 tile = vec2(atan(y, x) / ${F.twoPi} + 0.5, 0.5 - log(tan(${F.quarterPi} + 0.5 * lat)) / ${F.twoPi}) * terrainNightWindow.z;
  vec2 offset = tile - terrainNightWindow.xy;
  offset.x -= terrainNightWindow.z * floor(offset.x / terrainNightWindow.z);
  float inside = step(0.0, offset.y) * step(offset.x, terrainNightWindow.w) * step(offset.y, terrainNightWindow.w);
  vec4 texel = texture2D(terrainNightMap, tile / terrainNightWindow.w);
  float on = step(dot(p, terrainLightSun.xyz), terrainNightPicture.w * length(p));
  return max(texel.r * ${F.highByte} + texel.g * ${F.lowByte} - terrainNightLight.w, 0.0) * inside * on;
}
#endif`,L=`#ifdef TERRAIN_NIGHT_LIGHTS
var terrainNightMapSampler: sampler;
var terrainNightMap: texture_2d<f32>;
fn terrainNightRadiance(positionW: vec3f) -> f32 {
  let p = positionW - uniforms.terrainLightCentre.xyz;
  let x = dot(p, uniforms.terrainNightAxisX.xyz);
  let y = dot(p, uniforms.terrainNightAxisY.xyz);
  let lat = clamp(atan2(dot(p, uniforms.terrainNightAxisZ.xyz), ${F.oneMinusE2} * length(vec2f(x, y))), -${F.maxLat}, ${F.maxLat});
  let area = uniforms.terrainNightWindow;
  let tile = vec2f(atan2(y, x) / ${F.twoPi} + 0.5, 0.5 - log(tan(${F.quarterPi} + 0.5 * lat)) / ${F.twoPi}) * area.z;
  var offset = tile - area.xy;
  offset.x = offset.x - area.z * floor(offset.x / area.z);
  let inside = step(0.0, offset.y) * step(offset.x, area.w) * step(offset.y, area.w);
  let texel = textureSampleLevel(terrainNightMap, terrainNightMapSampler, tile / area.w, 0.0);
  let on = step(dot(p, uniforms.terrainLightSun.xyz), uniforms.terrainNightPicture.w * length(p));
  return max(texel.r * ${F.highByte} + texel.g * ${F.lowByte} - uniforms.terrainNightLight.w, 0.0) * inside * on;
}
#endif`,R=`#ifdef TERRAIN_AERIAL_PERSPECTIVE
uniform sampler2D terrainAerialLut;
float aerialExpSlabMean(float e0, float e1, float h0, float h1, float invH) {
  float dh = (h1 - h0) * invH;
  return abs(dh) < 1e-4 ? 0.5 * (e0 + e1) : (e0 - e1) / dh;
}
vec3 terrainApplyAerial(vec3 linearColor, vec3 positionW) {
  vec3 toFrag = positionW - terrainAerialEye.xyz;
  float dist = length(toFrag);
  if (dist <= 1e-3) { return linearColor; }
  vec3 viewDir = toFrag / dist;
  float liveRadius = terrainAerialEye.w;
  float r0 = max(6371000.0, liveRadius);
  float scale = terrainAerialParams.y;
  float aerosol = terrainAerialParams.z;
  float msInvScale = terrainAerialParams.w;
  vec3 up = terrainAerialUp.xyz;
  vec3 sunDir = terrainAerialSunDir.xyz;
  float mu = clamp(dot(viewDir, up), -1.0, 1.0);
  float nu = clamp(dot(viewDir, sunDir), -1.0, 1.0);
  float muSun0 = clamp(dot(up, sunDir), -1.0, 1.0);
  float sinTheta = length(viewDir - mu * up);
  float b = r0 * sinTheta;
  float topDisc = (6471000.0 - b) * (6471000.0 + b);
  if (topDisc <= 0.0) { return linearColor; }
  float sqrtTop = sqrt(topDisc);
  float tClosest = -r0 * mu;
  float topDiff = (6471000.0 - r0) * (6471000.0 + r0);
  float tEnter = (r0 > 6471000.0 && mu < 0.0)
    ? ((r0 - 6471000.0) * (r0 + 6471000.0) / max(-r0 * mu + sqrtTop, 1.0))
    : max(0.0, tClosest - sqrtTop);
  float tExitTop = (r0 <= 6471000.0 && mu >= 0.0)
    ? (topDiff / max(sqrtTop + r0 * mu, 1.0))
    : (tClosest + sqrtTop);
  if (tExitTop <= 0.0) { return linearColor; }
  float referenceWeight = smoothstep(6471000.0, 6671000.0, liveRadius);
  bool isBelow = (mu < 0.0) && (b < 6371000.0);
  float maxLen = max(0.0, tExitTop - tEnter);
  if (isBelow) {
    float gSqrt = sqrt(max(0.0, (6371000.0 - b) * (6371000.0 + b)));
    float tGround = max(0.0, r0 - 6371000.0) * (r0 + 6371000.0) / max(-r0 * mu + gSqrt, 1.0);
    maxLen = min(maxLen, max(0.0, tGround - tEnter));
  }
  if (maxLen <= 1e-3) { return linearColor; }
  float rawLen = clamp(min(dist, tExitTop) - tEnter, 0.0, maxLen);
  // Orbital tile meshes approximate curved ground with large planar facets, some
  // on either side of the atmosphere model's ground sphere. Use the smooth
  // reference surface for their optical endpoint and keep the true raster depth.
  // At the limb a first hit and the midpoint of a clear chord meet continuously.
  float refLen = isBelow ? maxLen : (mu < 0.0 ? 0.5 * maxLen : maxLen);
  float len = mix(rawLen, refLen, referenceWeight);
  if (len <= 1e-3) { return linearColor; }

  bool outside = tEnter > 0.0;
  float rStart = outside ? 6471000.0 : r0;
  float hStart = outside ? 100000.0 : max(0.0, r0 - 6371000.0);
  float muStart = outside ? (-sqrtTop / 6471000.0) : mu;
  float muSunStart = outside ? clamp((r0 * muSun0 + tEnter * nu) / 6471000.0, -1.0, 1.0) : muSun0;
  bool descending = len * (2.0 * rStart * muStart + len) < 0.0;

  float invR = 1.0 / 8000.0;
  float invM = 1.0 / 1200.0;
  float invT = 1.0 / 100000.0;
  vec3 rayleigh = vec3(5.802e-6, 13.558e-6, 33.1e-6);
  vec3 ozone = vec3(0.65e-6, 1.881e-6, 0.085e-6);
  float mieExt = aerosol * invM;
  float mieScat = mieExt * 0.9;
  float phaseR = 0.059683103659 * (1.0 + nu * nu);
  float denomM = max(1.64 - 1.6 * nu, 1e-4);
  float phaseM = 0.016277210089 * (1.0 + nu * nu) / (denomM * sqrt(denomM));

  vec3 trans = vec3(1.0);
  vec3 scat = vec3(0.0);
  float sPrev = 0.0;
  float hPrev = hStart;
  float ePrevR = exp(-hStart * invR);
  float ePrevM = exp(-hStart * invM);
  for (int i = 1; i <= 10; i++) {
    float f = float(i) / ${j(10)};
    float g = descending ? (1.0 - f) : f;
    float s = len * (descending ? (1.0 - g * g) : (g * g));
    float stepLen = s - sPrev;
    float mid = sPrev + 0.5 * stepLen;

    float dMid = mid * (2.0 * rStart * muStart + mid);
    float rMid = sqrt(max(rStart * rStart + dMid, 6371000.0 * 6371000.0));
    float hMid = max(0.0, hStart + dMid / (rMid + rStart));

    float dEnd = s * (2.0 * rStart * muStart + s);
    float rEnd = sqrt(max(rStart * rStart + dEnd, 6371000.0 * 6371000.0));
    float hEnd = max(0.0, hStart + dEnd / (rEnd + rStart));

    float eMidR = exp(-hMid * invR);
    float eMidM = exp(-hMid * invM);
    float eEndR = exp(-hEnd * invR);
    float eEndM = exp(-hEnd * invM);

    float pathR = 0.5 * (aerialExpSlabMean(ePrevR, eMidR, hPrev, hMid, invR) + aerialExpSlabMean(eMidR, eEndR, hMid, hEnd, invR)) * stepLen;
    float pathM = 0.5 * (aerialExpSlabMean(ePrevM, eMidM, hPrev, hMid, invM) + aerialExpSlabMean(eMidM, eEndM, hMid, hEnd, invM)) * stepLen;
    float pathO = max(0.0, 1.0 - abs(hMid - 25000.0) / 15000.0) * stepLen;

    sPrev = s;
    hPrev = hEnd;
    ePrevR = eEndR;
    ePrevM = eEndM;

    float muSunMid = clamp((rStart * muSunStart + mid * nu) / rMid, -1.0, 1.0);
    float vH = sqrt(clamp(hMid * invT, 0.0, 1.0));
    float sinH = min(1.0, 6371000.0 / rMid);
    float horizon = -sqrt(max(0.0, 1.0 - sinH * sinH));
    float shadowCos = horizon - sinH * 0.0046542;
    vec3 sunT = vec3(0.0);
    if (muSunMid > shadowCos) {
      float muMin = horizon - 0.01;
      float uSun = sqrt(clamp((muSunMid - muMin) / max(1.0 - muMin, 1e-6), 0.0, 1.0));
      sunT = texture2D(terrainAerialLut, vec2((0.5 + uSun * 63.0) / 64.0, (0.5 + vH * 31.0) / 64.0)).rgb;
    }
    vec3 psi = vec3(0.0);
    if (muSunMid > -0.45) {
      float uMs = sqrt(clamp((muSunMid + 0.45) / 1.45, 0.0, 1.0));
      psi = texture2D(terrainAerialLut, vec2((0.5 + uMs * 63.0) / 64.0, (32.5 + vH * 31.0) / 64.0)).rgb * msInvScale;
    }
    vec3 sr = rayleigh * pathR;
    float sm = mieScat * pathM;
    vec3 depth = sr + vec3(mieExt * pathM) + ozone * pathO;
    vec3 stepT = exp(-depth);
    vec3 reach = trans * mix(vec3(1.0), (vec3(1.0) - stepT) / max(depth, vec3(1e-6)), step(vec3(1e-6), depth));
    scat += ((sr * phaseR + vec3(sm * phaseM)) * sunT + (sr + vec3(sm)) * psi) * reach;
    trans *= stepT;
  }
  return linearColor * trans + max(scat * scale, vec3(0.0));
}
#endif`,z=`#ifdef TERRAIN_AERIAL_PERSPECTIVE
var terrainAerialLutSampler: sampler;
var terrainAerialLut: texture_2d<f32>;
fn aerialExpSlabMean(e0: f32, e1: f32, h0: f32, h1: f32, invH: f32) -> f32 {
  let dh = (h1 - h0) * invH;
  return select((e0 - e1) / dh, 0.5 * (e0 + e1), abs(dh) < 1e-4);
}
fn terrainApplyAerial(linearColor: vec3f, positionW: vec3f) -> vec3f {
  let toFrag = positionW - uniforms.terrainAerialEye.xyz;
  let dist = length(toFrag);
  if (dist <= 1e-3) { return linearColor; }
  let viewDir = toFrag / dist;
  let liveRadius = uniforms.terrainAerialEye.w;
  let r0 = max(6371000.0, liveRadius);
  let scale = uniforms.terrainAerialParams.y;
  let aerosol = uniforms.terrainAerialParams.z;
  let msInvScale = uniforms.terrainAerialParams.w;
  let up = uniforms.terrainAerialUp.xyz;
  let sunDir = uniforms.terrainAerialSunDir.xyz;
  let mu = clamp(dot(viewDir, up), -1.0, 1.0);
  let nu = clamp(dot(viewDir, sunDir), -1.0, 1.0);
  let muSun0 = clamp(dot(up, sunDir), -1.0, 1.0);
  let sinTheta = length(viewDir - mu * up);
  let b = r0 * sinTheta;
  let topDisc = (6471000.0 - b) * (6471000.0 + b);
  if (topDisc <= 0.0) { return linearColor; }
  let sqrtTop = sqrt(topDisc);
  let tClosest = -r0 * mu;
  let topDiff = (6471000.0 - r0) * (6471000.0 + r0);
  let tEnter = select(
    max(0.0, tClosest - sqrtTop),
    (r0 - 6471000.0) * (r0 + 6471000.0) / max(-r0 * mu + sqrtTop, 1.0),
    r0 > 6471000.0 && mu < 0.0
  );
  let tExitTop = select(
    tClosest + sqrtTop,
    topDiff / max(sqrtTop + r0 * mu, 1.0),
    r0 <= 6471000.0 && mu >= 0.0
  );
  if (tExitTop <= 0.0) { return linearColor; }
  let referenceWeight = smoothstep(6471000.0, 6671000.0, liveRadius);
  let isBelow = (mu < 0.0) && (b < 6371000.0);
  var maxLen = max(0.0, tExitTop - tEnter);
  if (isBelow) {
    let gSqrt = sqrt(max(0.0, (6371000.0 - b) * (6371000.0 + b)));
    let tGround = max(0.0, r0 - 6371000.0) * (r0 + 6371000.0) / max(-r0 * mu + gSqrt, 1.0);
    maxLen = min(maxLen, max(0.0, tGround - tEnter));
  }
  if (maxLen <= 1e-3) { return linearColor; }
  let rawLen = clamp(min(dist, tExitTop) - tEnter, 0.0, maxLen);
  let refLen = select(select(maxLen, 0.5 * maxLen, mu < 0.0), maxLen, isBelow);
  let len = mix(rawLen, refLen, referenceWeight);
  if (len <= 1e-3) { return linearColor; }

  let outside = tEnter > 0.0;
  let rStart = select(r0, 6471000.0, outside);
  let hStart = select(max(0.0, r0 - 6371000.0), 100000.0, outside);
  let muStart = select(mu, -sqrtTop / 6471000.0, outside);
  let muSunStart = select(muSun0, clamp((r0 * muSun0 + tEnter * nu) / 6471000.0, -1.0, 1.0), outside);
  let descending = len * (2.0 * rStart * muStart + len) < 0.0;

  let invR = 1.0 / 8000.0;
  let invM = 1.0 / 1200.0;
  let invT = 1.0 / 100000.0;
  let rayleigh = vec3f(5.802e-6, 13.558e-6, 33.1e-6);
  let ozone = vec3f(0.65e-6, 1.881e-6, 0.085e-6);
  let mieExt = aerosol * invM;
  let mieScat = mieExt * 0.9;
  let phaseR = 0.059683103659 * (1.0 + nu * nu);
  let denomM = max(1.64 - 1.6 * nu, 1e-4);
  let phaseM = 0.016277210089 * (1.0 + nu * nu) / (denomM * sqrt(denomM));

  var trans = vec3f(1.0);
  var scat = vec3f(0.0);
  var sPrev = 0.0;
  var hPrev = hStart;
  var ePrevR = exp(-hStart * invR);
  var ePrevM = exp(-hStart * invM);
  for (var i: i32 = 1; i <= 10; i = i + 1) {
    let f = f32(i) / ${j(10)};
    let g = select(f, 1.0 - f, descending);
    let s = len * select(g * g, 1.0 - g * g, descending);
    let stepLen = s - sPrev;
    let mid = sPrev + 0.5 * stepLen;

    let dMid = mid * (2.0 * rStart * muStart + mid);
    let rMid = sqrt(max(rStart * rStart + dMid, 6371000.0 * 6371000.0));
    let hMid = max(0.0, hStart + dMid / (rMid + rStart));

    let dEnd = s * (2.0 * rStart * muStart + s);
    let rEnd = sqrt(max(rStart * rStart + dEnd, 6371000.0 * 6371000.0));
    let hEnd = max(0.0, hStart + dEnd / (rEnd + rStart));

    let eMidR = exp(-hMid * invR);
    let eMidM = exp(-hMid * invM);
    let eEndR = exp(-hEnd * invR);
    let eEndM = exp(-hEnd * invM);

    let pathR = 0.5 * (aerialExpSlabMean(ePrevR, eMidR, hPrev, hMid, invR) + aerialExpSlabMean(eMidR, eEndR, hMid, hEnd, invR)) * stepLen;
    let pathM = 0.5 * (aerialExpSlabMean(ePrevM, eMidM, hPrev, hMid, invM) + aerialExpSlabMean(eMidM, eEndM, hMid, hEnd, invM)) * stepLen;
    let pathO = max(0.0, 1.0 - abs(hMid - 25000.0) / 15000.0) * stepLen;

    sPrev = s;
    hPrev = hEnd;
    ePrevR = eEndR;
    ePrevM = eEndM;

    let muSunMid = clamp((rStart * muSunStart + mid * nu) / rMid, -1.0, 1.0);
    let vH = sqrt(clamp(hMid * invT, 0.0, 1.0));
    let sinH = min(1.0, 6371000.0 / rMid);
    let horizon = -sqrt(max(0.0, 1.0 - sinH * sinH));
    let shadowCos = horizon - sinH * 0.0046542;
    var sunT = vec3f(0.0);
    if (muSunMid > shadowCos) {
      let muMin = horizon - 0.01;
      let uSun = sqrt(clamp((muSunMid - muMin) / max(1.0 - muMin, 1e-6), 0.0, 1.0));
      sunT = textureSampleLevel(terrainAerialLut, terrainAerialLutSampler, vec2f((0.5 + uSun * 63.0) / 64.0, (0.5 + vH * 31.0) / 64.0), 0.0).rgb;
    }
    var psi = vec3f(0.0);
    if (muSunMid > -0.45) {
      let uMs = sqrt(clamp((muSunMid + 0.45) / 1.45, 0.0, 1.0));
      psi = textureSampleLevel(terrainAerialLut, terrainAerialLutSampler, vec2f((0.5 + uMs * 63.0) / 64.0, (32.5 + vH * 31.0) / 64.0), 0.0).rgb * msInvScale;
    }
    let sr = rayleigh * pathR;
    let sm = mieScat * pathM;
    let depth = sr + vec3f(mieExt * pathM) + ozone * pathO;
    let stepT = exp(-depth);
    let reach = trans * select((vec3f(1.0) - stepT) / max(depth, vec3f(1e-6)), vec3f(1.0), depth < vec3f(1e-6));
    scat = scat + ((sr * phaseR + vec3f(sm * phaseM)) * sunT + (sr + vec3f(sm)) * psi) * reach;
    trans = trans * stepT;
  }
  return linearColor * trans + max(scat * scale, vec3f(0.0));
}
#endif`;function B(e){let t=e?`  float base = 0.0;
  vec3 lower = terrainLightTable[0].rgb;
  vec3 upper = terrainLightTable[1].rgb;
  for (int i = 0; i < ${l-1}; i++) {
    if (float(i) <= x) { base = float(i); lower = terrainLightTable[i].rgb; upper = terrainLightTable[i + 1].rgb; }
  }`:`  int index = int(min(floor(x), ${j(l-2)}));
  float base = float(index);
  vec3 lower = terrainLightTable[index].rgb;
  vec3 upper = terrainLightTable[index + 1].rgb;`;return`#ifdef TERRAIN_LIGHT
#ifdef TERRAIN_LIGHT_PER_POINT
vec3 terrainGroundLight(float mu) {
  float e = degrees(asin(clamp(mu, -1.0, 1.0)));
  float x = clamp(${N}, 0.0, ${j(l-1)});
${t}
  return exp(mix(lower, upper, clamp(x - base, 0.0, 1.0))) * ${P};
}
#endif
vec3 terrainLightAt(vec3 positionW) {
  vec3 up = normalize(positionW - terrainLightCentre.xyz);
  vec3 light = terrainLightAmbient.rgb;
#ifdef TERRAIN_LIGHT_PER_POINT
  light += terrainGroundLight(dot(up, terrainLightSun.xyz)) * terrainLightSunScale.rgb
    + terrainGroundLight(dot(up, terrainLightMoon.xyz)) * terrainLightMoonScale.rgb;
#endif
  for (int i = 0; i < 4; i++) {
    if (float(i) >= terrainLightAmbient.w) break;
    vec3 toLight = terrainLocalPosition[i].xyz - positionW;
    float squared = max(dot(toLight, toLight), 1.0);
    vec3 l = toLight * inversesqrt(squared);
    float spot = smoothstep(terrainLocalDirection[i].w, terrainLocalFactor[i].w, -dot(l, terrainLocalDirection[i].xyz));
    light += terrainLocalFactor[i].rgb * (spot * max(dot(up, l), 0.0) / squared);
  }
  return light;
}
#ifdef TERRAIN_LIGHT_LIT
vec3 terrainSurfaceLocalLight(vec3 positionW, vec3 normalW) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= terrainLightAmbient.w) break;
    vec3 toLight = terrainLocalPosition[i].xyz - positionW;
    float squared = max(dot(toLight, toLight), 1.0);
    vec3 l = toLight * inversesqrt(squared);
    float spot = smoothstep(terrainLocalDirection[i].w, terrainLocalFactor[i].w, -dot(l, terrainLocalDirection[i].xyz));
    acc += terrainLocalFactor[i].rgb * (spot * max(dot(normalW, l), 0.0) / squared);
  }
  return acc * terrainSurfaceDirectDir.w;
}
#endif
${I}
${R}
#endif`}let V=`#ifdef TERRAIN_LIGHT
#ifdef TERRAIN_LIGHT_PER_POINT
fn terrainGroundLight(mu: f32) -> vec3f {
  let e = degrees(asin(clamp(mu, -1.0, 1.0)));
  var x: f32 = ${j(h)} + (e - ${j(M.fineToDeg)}) / ${j(M.coarseStepDeg)};
  if (e <= ${j(M.fineToDeg)}) { x = (e - ${j(M.fromDeg)}) / ${j(M.fineStepDeg)}; }
  x = clamp(x, 0.0, ${j(l-1)});
  let index = min(i32(floor(x)), ${l-2});
  let lower = uniforms.terrainLightTable[index].rgb;
  let upper = uniforms.terrainLightTable[index + 1].rgb;
  return exp(mix(lower, upper, vec3f(clamp(x - f32(index), 0.0, 1.0)))) * ${P};
}
#endif
fn terrainLightAt(positionW: vec3f) -> vec3f {
  let up = normalize(positionW - uniforms.terrainLightCentre.xyz);
  var light = uniforms.terrainLightAmbient.rgb;
#ifdef TERRAIN_LIGHT_PER_POINT
  light = light + terrainGroundLight(dot(up, uniforms.terrainLightSun.xyz)) * uniforms.terrainLightSunScale.rgb
    + terrainGroundLight(dot(up, uniforms.terrainLightMoon.xyz)) * uniforms.terrainLightMoonScale.rgb;
#endif
  for (var i = 0; i < 4; i++) {
    if (f32(i) >= uniforms.terrainLightAmbient.w) { break; }
    let toLight = uniforms.terrainLocalPosition[i].xyz - positionW;
    let squared = max(dot(toLight, toLight), 1.0);
    let l = toLight * inverseSqrt(squared);
    let spot = smoothstep(uniforms.terrainLocalDirection[i].w, uniforms.terrainLocalFactor[i].w, -dot(l, uniforms.terrainLocalDirection[i].xyz));
    light = light + uniforms.terrainLocalFactor[i].rgb * (spot * max(dot(up, l), 0.0) / squared);
  }
  return light;
}
#ifdef TERRAIN_LIGHT_LIT
fn terrainSurfaceLocalLight(positionW: vec3f, normalW: vec3f) -> vec3f {
  var acc = vec3f(0.0);
  for (var i = 0; i < 4; i++) {
    if (f32(i) >= uniforms.terrainLightAmbient.w) { break; }
    let toLight = uniforms.terrainLocalPosition[i].xyz - positionW;
    let squared = max(dot(toLight, toLight), 1.0);
    let l = toLight * inverseSqrt(squared);
    let spot = smoothstep(uniforms.terrainLocalDirection[i].w, uniforms.terrainLocalFactor[i].w, -dot(l, uniforms.terrainLocalDirection[i].xyz));
    acc = acc + uniforms.terrainLocalFactor[i].rgb * (spot * max(dot(normalW, l), 0.0) / squared);
  }
  return acc * uniforms.terrainSurfaceDirectDir.w;
}
#endif
${L}
${z}
#endif`,H=[[`terrainLightCentre`,0],[`terrainLightSun`,0],[`terrainLightMoon`,0],[`terrainLightSunScale`,0],[`terrainLightMoonScale`,0],[`terrainLightAmbient`,0],[`terrainLightTable`,l],[`terrainLocalPosition`,4],[`terrainLocalDirection`,4],[`terrainLocalFactor`,4],[`terrainNightAxisX`,0],[`terrainNightAxisY`,0],[`terrainNightAxisZ`,0],[`terrainNightWindow`,0],[`terrainNightLight`,0],[`terrainNightPicture`,0],[`terrainSurfaceDirectDir`,0],[`terrainSurfaceDirect`,0],[`terrainSurfaceSky`,0],[`terrainSurfaceGround`,0],[`terrainAerialEye`,0],[`terrainAerialUp`,0],[`terrainAerialSunDir`,0],[`terrainAerialParams`,0]],U=new WeakMap;function W(e){return e._currentEffect??null}function G(e){let t=W(e),n=U.get(e);if(n&&n.effect===t)return n;let r={effect:t,float4:new Map,arrays:new Map};return U.set(e,r),r}function K(e,t,n,r,i){return Object.is(e[0],t)&&Object.is(e[1],n)&&Object.is(e[2],r)&&Object.is(e[3],i)}function q(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!Object.is(e[n],t[n]))return!1;return!0}function J(e,t,n,r,i,a,o){let s=t.float4.get(n);s&&K(s,r,i,a,o)||(e.updateFloat4(n,r,i,a,o),s?(s[0]=r,s[1]=i,s[2]=a,s[3]=o):t.float4.set(n,[r,i,a,o]))}function Y(e,t,n,r){let i=t.arrays.get(n);i&&q(i,r)||(e.updateFloatArray(n,r),i&&i.length===r.length?i.set(r):t.arrays.set(n,new Float32Array(r)))}class X extends n{light;localArrays={position:new Float32Array(16),direction:new Float32Array(16),factor:new Float32Array(16)};constructor(e){super(e,v,300,new m,!0,!0),this.light=_(e.getScene()),this.light.plugins.add(this)}get linearColour(){return o(this._material,`PBRBaseMaterial`)}isCompatible(e){return e===i.GLSL||e===i.WGSL}prepareDefines(e){let t=this.light.lighting,n=this.linearColour&&!k(this._material);e.TERRAIN_LIGHT=t!==null&&(!n||!!t.surfaceLit||!!t.aerial),e.TERRAIN_LIGHT_PER_POINT=!n&&(t?.perPoint??!1),e.TERRAIN_NIGHT_LIGHTS=!n&&!e.TERRAIN_OCEAN&&y(this.light),e.TERRAIN_LIGHT_LIT=n&&!!t?.surfaceLit,e.TERRAIN_AERIAL_PERSPECTIVE=e.TERRAIN_LIGHT&&!!t?.aerial}getSamplers(e){e.push(`terrainNightMap`,`terrainAerialLut`)}getUniforms(e=i.GLSL){let t=e===i.WGSL;return{ubo:H.map(([e,t])=>({name:e,size:4,type:`vec4`,...t>0?{arraySize:t}:{}})),fragment:`#ifdef TERRAIN_LIGHT\n${H.map(([e,n])=>t?`uniform ${e}: ${n>0?`array<vec4f, ${n}>`:`vec4f`};`:`uniform vec4 ${e}${n>0?`[${n}]`:``};`).join(`
`)}\n#endif`}}bindForSubMesh(e){let t=this.light.lighting;if(!t)return;let n=G(e),r=(t,r)=>J(e,n,t,r[0],r[1],r[2],0),i=this._material.getScene().floatingOriginOffset;r(`terrainLightCentre`,[t.centre[0]-i.x,t.centre[1]-i.y,t.centre[2]-i.z]),r(`terrainLightSun`,t.sunDirection),r(`terrainLightMoon`,t.moonDirection),r(`terrainLightSunScale`,t.sunScale),r(`terrainLightMoonScale`,t.moonScale);let a=this.light.local;if(J(e,n,`terrainLightAmbient`,t.ambient[0],t.ambient[1],t.ambient[2],a.length),Y(e,n,`terrainLightTable`,t.table),a.length>0){let{position:t,direction:r,factor:o}=this.localArrays;for(let e=0;e<a.length;e++){let n=a[e],s=e*4;t[s]=n.position[0]-i.x,t[s+1]=n.position[1]-i.y,t[s+2]=n.position[2]-i.z,r[s]=n.direction[0],r[s+1]=n.direction[1],r[s+2]=n.direction[2],r[s+3]=n.cosOuter,o[s]=n.factor[0],o[s+1]=n.factor[1],o[s+2]=n.factor[2],o[s+3]=n.cosInner}Y(e,n,`terrainLocalPosition`,t),Y(e,n,`terrainLocalDirection`,r),Y(e,n,`terrainLocalFactor`,o)}let o=t.surfaceLit;o&&(J(e,n,`terrainSurfaceDirectDir`,o.directDirection[0],o.directDirection[1],o.directDirection[2],o.localLightScale),r(`terrainSurfaceDirect`,o.directColor),r(`terrainSurfaceSky`,o.skyColor),r(`terrainSurfaceGround`,o.groundColor));let s=t.aerial;s&&(J(e,n,`terrainAerialEye`,s.eyePosition[0]-i.x,s.eyePosition[1]-i.y,s.eyePosition[2]-i.z,s.eyeRadiusMeters??s.params[0]),r(`terrainAerialUp`,s.eyeUp),r(`terrainAerialSunDir`,s.sunDirection),J(e,n,`terrainAerialParams`,s.params[0],s.params[1],s.params[2],s.params[3]),e.setTexture(`terrainAerialLut`,s.lutTexture));let c=t.night,l=this.light.nightMap;c&&l&&(r(`terrainNightAxisX`,c.axes[0]),r(`terrainNightAxisY`,c.axes[1]),r(`terrainNightAxisZ`,c.axes[2]),J(e,n,`terrainNightWindow`,l.x,l.y,2**l.zoom,l.tiles),J(e,n,`terrainNightLight`,c.light[0],c.light[1],c.light[2],c.floor),J(e,n,`terrainNightPicture`,c.picture[0],c.picture[1],c.picture[2],c.switchSine??2),e.setTexture(`terrainNightMap`,l.texture))}getCustomCode(e,t=i.GLSL){if(e!==`fragment`)return null;let n=t===i.WGSL,r=this._material.getScene().getEngine(),o=!r.isWebGPU&&r.webGLVersion===1,s={CUSTOM_FRAGMENT_DEFINITIONS:n?V:B(o)},c=n?`fragmentInputs.vPositionW`:`vPositionW`,l=`terrainLightAt(${c})`,u=n?`uniforms.`:``,d=n?`var terrainNight = terrainNightRadiance(${c});\n#ifdef TERRAIN_OCEAN_MASK\nterrainNight = terrainNight * (1.0 - terrainOceanMaskFactor);\n#endif`:`float terrainNight = terrainNightRadiance(${c});\n#ifdef TERRAIN_OCEAN_MASK\nterrainNight *= (1.0 - terrainOceanMaskFactor);\n#endif`,f=`(${l} + terrainNight * ${u}terrainNightLight.rgb)`,p=`terrainNight * ${u}terrainNightPicture.rgb`,m=j(a),h=j(1/a);if(this.linearColour){let e=n?`#if defined(TERRAIN_LIGHT_LIT) && !defined(UNLIT)
{
  let terrainUp = normalize(${c} - uniforms.terrainLightCentre.xyz);
  let terrainL = uniforms.terrainSurfaceDirectDir.xyz;
  let terrainNdotL = max(dot(normalW, terrainL), 0.0);
  let terrainHemi = dot(normalW, terrainUp) * 0.5 + 0.5;
  let terrainHemiLight = mix(uniforms.terrainSurfaceGround.rgb, uniforms.terrainSurfaceSky.rgb, terrainHemi);
  let terrainDiffLight = uniforms.terrainSurfaceDirect.rgb * (terrainNdotL * 0.31830988618) + terrainHemiLight + terrainSurfaceLocalLight(${c}, normalW);
  finalDiffuse = max(terrainDiffLight * surfaceAlbedo, vec3f(0.0)) * uniforms.vLightingIntensity.x * ambientOcclusionForDirectDiffuse;
#ifdef SPECULARTERM
  var terrainSpec = vec3f(0.0);
  if (terrainNdotL > 0.0) {
    let terrainNdotV = max(dot(normalW, viewDirectionW), 1e-4);
    let terrainHalf = normalize(terrainL + viewDirectionW);
    let terrainNdotH = max(dot(normalW, terrainHalf), 0.0);
    let terrainVdotH = max(dot(viewDirectionW, terrainHalf), 0.0);
    let terrainA = max(alphaG, 0.001);
    let terrainA2 = terrainA * terrainA;
    let terrainDenom = terrainNdotH * terrainNdotH * (terrainA2 - 1.0) + 1.0;
    let terrainD = terrainA2 / max(3.14159265 * terrainDenom * terrainDenom, 1e-7);
    let terrainGV = terrainNdotL * sqrt(terrainNdotV * terrainNdotV * (1.0 - terrainA2) + terrainA2);
    let terrainGL = terrainNdotV * sqrt(terrainNdotL * terrainNdotL * (1.0 - terrainA2) + terrainA2);
    let terrainV = 0.5 / max(terrainGV + terrainGL, 1e-5);
    let terrainPow = pow(max(1.0 - terrainVdotH, 0.0), 5.0);
    let terrainF = reflectivityOut.colorReflectanceF0 + (vec3f(1.0) - reflectivityOut.colorReflectanceF0) * terrainPow;
    terrainSpec = max(uniforms.terrainSurfaceDirect.rgb * (terrainNdotL * terrainD * terrainV) * terrainF, vec3f(0.0));
  }
  finalSpecularScaled = terrainSpec * uniforms.vLightingIntensity.x * uniforms.vLightingIntensity.w;
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
  finalSpecularScaled *= coloredEnergyConservationFactor;
#endif
#endif
}
#endif`:`#if defined(TERRAIN_LIGHT_LIT) && !defined(UNLIT)
{
  vec3 terrainUp = normalize(${c} - terrainLightCentre.xyz);
  vec3 terrainL = terrainSurfaceDirectDir.xyz;
  float terrainNdotL = max(dot(normalW, terrainL), 0.0);
  float terrainHemi = dot(normalW, terrainUp) * 0.5 + 0.5;
  vec3 terrainHemiLight = mix(terrainSurfaceGround.rgb, terrainSurfaceSky.rgb, terrainHemi);
  vec3 terrainDiffLight = terrainSurfaceDirect.rgb * (terrainNdotL * 0.31830988618) + terrainHemiLight + terrainSurfaceLocalLight(${c}, normalW);
  finalDiffuse = max(terrainDiffLight * surfaceAlbedo, vec3(0.0)) * vLightingIntensity.x * ambientOcclusionForDirectDiffuse;
#ifdef SPECULARTERM
  vec3 terrainSpec = vec3(0.0);
  if (terrainNdotL > 0.0) {
    float terrainNdotV = max(dot(normalW, viewDirectionW), 1e-4);
    vec3 terrainHalf = normalize(terrainL + viewDirectionW);
    float terrainNdotH = max(dot(normalW, terrainHalf), 0.0);
    float terrainVdotH = max(dot(viewDirectionW, terrainHalf), 0.0);
    float terrainA = max(alphaG, 0.001);
    float terrainA2 = terrainA * terrainA;
    float terrainDenom = terrainNdotH * terrainNdotH * (terrainA2 - 1.0) + 1.0;
    float terrainD = terrainA2 / max(3.14159265 * terrainDenom * terrainDenom, 1e-7);
    float terrainGV = terrainNdotL * sqrt(terrainNdotV * terrainNdotV * (1.0 - terrainA2) + terrainA2);
    float terrainGL = terrainNdotV * sqrt(terrainNdotL * terrainNdotL * (1.0 - terrainA2) + terrainA2);
    float terrainV = 0.5 / max(terrainGV + terrainGL, 1e-5);
    float terrainPow = pow(max(1.0 - terrainVdotH, 0.0), 5.0);
    vec3 terrainF = reflectivityOut.colorReflectanceF0 + (vec3(1.0) - reflectivityOut.colorReflectanceF0) * terrainPow;
    terrainSpec = max(terrainSurfaceDirect.rgb * (terrainNdotL * terrainD * terrainV) * terrainF, vec3(0.0));
  }
  finalSpecularScaled = terrainSpec * vLightingIntensity.x * vLightingIntensity.w;
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
  finalSpecularScaled *= coloredEnergyConservationFactor;
#endif
#endif
}
#endif`;return{...s,CUSTOM_FRAGMENT_BEFORE_LIGHTS:`#if defined(TERRAIN_LIGHT) && !defined(TERRAIN_LIGHT_LIT)
#ifdef TERRAIN_NIGHT_LIGHTS
${d}
surfaceAlbedo = surfaceAlbedo * ${f} + ${p};
#else
${n?`surfaceAlbedo = surfaceAlbedo * ${l};`:`surfaceAlbedo *= ${l};`}
#endif
#endif`,CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION:e,CUSTOM_FRAGMENT_BEFORE_FOG:`#ifdef TERRAIN_LIGHT
#ifdef TERRAIN_AERIAL_PERSPECTIVE
${n?`finalColor = vec4f(terrainApplyAerial(finalColor.rgb, ${c}), finalColor.a);`:`finalColor.rgb = terrainApplyAerial(finalColor.rgb, ${c});`}
#endif
#endif`}}return{...s,CUSTOM_FRAGMENT_UPDATE_DIFFUSE:`#ifdef TERRAIN_LIGHT
#ifdef TERRAIN_NIGHT_LIGHTS
${d}
${n?`baseColor = vec4f(pow(pow(baseColor.rgb, vec3f(${m})) * ${f} + ${p}, vec3f(${h})), baseColor.a);`:`baseColor.rgb = pow(pow(baseColor.rgb, vec3(${m})) * ${f} + ${p}, vec3(${h}));`}
#else
${n?`baseColor = vec4f(baseColor.rgb * pow(${l}, vec3f(${h})), baseColor.a);`:`baseColor.rgb *= pow(${l}, vec3(${h}));`}
#endif
#endif`,CUSTOM_FRAGMENT_BEFORE_FOG:`#ifdef TERRAIN_LIGHT
#ifdef TERRAIN_AERIAL_PERSPECTIVE
${n?`color = vec4f(pow(max(terrainApplyAerial(pow(max(color.rgb, vec3f(0.0)), vec3f(${m})), ${c}), vec3f(0.0)), vec3f(${h})), color.a);`:`color.rgb = pow(max(terrainApplyAerial(pow(max(color.rgb, vec3(0.0)), vec3(${m})), ${c}), vec3(0.0)), vec3(${h}));`}
#endif
#endif`}}dispose(e){this.light.plugins.delete(this),super.dispose(e)}getClassName(){return`TerrainLightMaterialPlugin`}}return{MaterialPlugin:X,setTerrainLighting:b,setTerrainNightLightMap:x,getTerrainNightLightMap:S,setTerrainLocalLights:C,getTerrainLighting:w,getTerrainLocalLights:T,terrainLightFactor:O,isUnlitMaterial:k,followTerrainLight:A,createMaterialPlugin:e=>new X(e)}}export{s as n,o as r,a as t};