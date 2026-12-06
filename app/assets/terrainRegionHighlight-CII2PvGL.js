import{t as e}from"./materialDefines-DnsvgIQM.js";import{t}from"./materialPluginBase-DfHP2Odk.js";import{t as n}from"./shaderLanguage-CsgORKnQ.js";import{r}from"./terrainLightPlugin-DNZDEDUS.js";var i=`vec3(1.0, 0.16, 0.12)`,a=`vec3(1.0, 0.022, 0.012)`,o=.5,s=.9,c=class extends e{TERRAIN_REGION_HIGHLIGHT=!1},l=new WeakMap;function u(e){let t=l.get(e);if(!t){let n={compiled:!1,volume:null,plugins:new Set,drawingTargets:!1};e.onBeforeRenderTargetsRenderObservable.add(()=>{n.drawingTargets=!0}),e.onAfterRenderTargetsRenderObservable.add(()=>{n.drawingTargets=!1}),t=n,l.set(e,t)}return t}var d=`TerrainRegionHighlight`,f=[`terrainRegionSphere`,`terrainRegionCone`,`terrainRegionShape`],p=`#ifdef TERRAIN_REGION_HIGHLIGHT
float terrainRegionDepth(vec3 positionW) {
  vec3 offset = positionW - terrainRegionSphere.xyz;
  float depth = terrainRegionSphere.w - length(offset);
  if (terrainRegionCone.w > 0.0) {
    float along = dot(offset, terrainRegionCone.xyz);
    float across = length(offset - along * terrainRegionCone.xyz);
    depth = max(depth, min((along * terrainRegionShape.x - across) * terrainRegionShape.y, terrainRegionCone.w - along));
  }
  return depth;
}
#endif`,m=`#ifdef TERRAIN_REGION_HIGHLIGHT
fn terrainRegionDepth(positionW: vec3f) -> f32 {
  let offset = positionW - uniforms.terrainRegionSphere.xyz;
  var depth = uniforms.terrainRegionSphere.w - length(offset);
  if (uniforms.terrainRegionCone.w > 0.0) {
    let along = dot(offset, uniforms.terrainRegionCone.xyz);
    let across = length(offset - along * uniforms.terrainRegionCone.xyz);
    depth = max(depth, min((along * uniforms.terrainRegionShape.x - across) * uniforms.terrainRegionShape.y, uniforms.terrainRegionCone.w - along));
  }
  return depth;
}
#endif`,h=class extends t{highlight;constructor(e){super(e,d,400,new c,!0,!0),this.highlight=u(e.getScene()),this.highlight.plugins.add(this)}get finalColour(){return r(this._material,`PBRBaseMaterial`)?`finalColor`:`color`}isCompatible(e){return e===n.GLSL||e===n.WGSL}prepareDefines(e){e.TERRAIN_REGION_HIGHLIGHT=this.highlight.compiled}getUniforms(e=n.GLSL){let t=e===n.WGSL;return{ubo:f.map(e=>({name:e,size:4,type:`vec4`})),fragment:`#ifdef TERRAIN_REGION_HIGHLIGHT\n${f.map(e=>t?`uniform ${e}: vec4f;`:`uniform vec4 ${e};`).join(`
`)}\n#endif`}}bindForSubMesh(e){if(!this.highlight.compiled)return;let t=this.highlight.drawingTargets?null:this.highlight.volume;if(!t){e.updateFloat4(`terrainRegionSphere`,0,0,0,-1),e.updateFloat4(`terrainRegionCone`,0,0,0,0);return}let n=this._material.getScene().floatingOriginOffset,{center:r,cone:i}=t;e.updateFloat4(`terrainRegionSphere`,r.x-n.x,r.y-n.y,r.z-n.z,t.radiusMeters);let a=(i?.halfAngleDeg??0)*Math.PI/180;e.updateFloat4(`terrainRegionCone`,i?.axis.x??0,i?.axis.y??0,i?.axis.z??0,i?.lengthMeters??0),e.updateFloat4(`terrainRegionShape`,Math.tan(a),Math.cos(a),Math.max(.25,t.radiusMeters*.04),0)}getCustomCode(e,t=n.GLSL){if(e!==`fragment`)return null;let r=t===n.WGSL,c=this.finalColour,l=e=>r?e.replace(`vec3(`,`vec3f(`):e,u=r?`uniforms.terrainRegionShape`:`terrainRegionShape`,d=`mix(${o.toFixed(1)}, ${s.toFixed(1)}, 1.0 - smoothstep(0.0, ${u}.z, terrainRegionInside))`;return{CUSTOM_FRAGMENT_DEFINITIONS:r?m:p,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:r?`#ifdef TERRAIN_REGION_HIGHLIGHT
let terrainRegionInside = terrainRegionDepth(fragmentInputs.vPositionW);
if (terrainRegionInside > 0.0) {
#ifdef IMAGEPROCESSINGPOSTPROCESS
  ${c} = vec4f(mix(${c}.rgb, ${l(a)}, ${d}), ${c}.a);
#else
  ${c} = vec4f(mix(${c}.rgb, ${l(i)}, ${d}), ${c}.a);
#endif
}
#endif`:`#ifdef TERRAIN_REGION_HIGHLIGHT
float terrainRegionInside = terrainRegionDepth(vPositionW);
if (terrainRegionInside > 0.0) {
#ifdef IMAGEPROCESSINGPOSTPROCESS
  ${c}.rgb = mix(${c}.rgb, ${a}, ${d});
#else
  ${c}.rgb = mix(${c}.rgb, ${i}, ${d});
#endif
}
#endif`}}dispose(e){this.highlight.plugins.delete(this),super.dispose(e)}getClassName(){return`TerrainRegionHighlightMaterialPlugin`}};function g(e){return!e.pluginManager?.getPlugin(d)&&(new h(e),!0)}function _(e,t){let n=u(e),r=e=>({x:e.x,y:e.y,z:e.z}),i=t&&{center:r(t.center),radiusMeters:t.radiusMeters,...t.cone?{cone:{axis:r(t.cone.axis),lengthMeters:t.cone.lengthMeters,halfAngleDeg:t.cone.halfAngleDeg}}:{}};if(JSON.stringify(i)===JSON.stringify(n.volume))return!1;if(n.volume=i,i&&!n.compiled){n.compiled=!0;for(let e of n.plugins)e.markAllDefinesAsDirty()}return!0}export{_ as n,g as t};