import{i as e,o as t}from"./math.vector-cXUysvte.js";import{n}from"./math.color-Ccaij935.js";import{s as r,t as i}from"./mesh-B5K4LLhL.js";import{t as a}from"./shaderMaterial-DFkw3NTU.js";import{t as o}from"./shaderLanguage-CsgORKnQ.js";import{F as s,I as c,L as l}from"./index-B1bejgQO.js";var u=.22,d=[253/255,230/255,138/255],f=`
precision highp float;
attribute vec3 position;
uniform mat4 world;
uniform mat4 view;
uniform mat4 projection;
uniform vec2 radiusClip;
uniform vec4 fossPaniniShape;
uniform vec4 fossPaniniPlane;
varying vec2 vUV;
${s}
void main(void) {
  vec3 centre = (view * vec4(world[3].xyz, 1.0)).xyz;
  float depth = length(centre);
  float radius = radiusClip.y * depth / projection[1][1];
  vec4 clip = fossPanini(projection * vec4(centre * max(0.0, 1.0 - radius / depth), 1.0), fossPaniniShape, fossPaniniPlane);
  clip.xy += position.xy * radiusClip * clip.w;
  vUV = position.xy;
  gl_Position = clip;
}
`,p=`
precision highp float;
varying vec2 vUV;
uniform vec4 color;
uniform float edge;
void main(void) {
  float d2 = dot(vUV, vUV);
  float d = sqrt(d2);
  float cover = clamp((1.0 - d) / edge, 0.0, 1.0);
  vec3 n = vec3(vUV, sqrt(max(0.0, 1.0 - d2)));
  float diffuse = max(dot(n, vec3(-0.4472, 0.5466, 0.7079)), 0.0);
  float shine = pow(max(dot(n, vec3(-0.2425, 0.2964, 0.9238)), 0.0), 24.0);
  vec3 rgb = color.rgb * (0.75 + 0.25 * diffuse) + vec3(0.8 * shine);
  gl_FragColor = vec4(rgb, min(1.0, color.a * cover * (0.8 + 0.6 * smoothstep(0.85, 1.0, d) + shine)));
}
`,m=`
attribute position : vec3<f32>;
uniform world : mat4x4<f32>;
uniform view : mat4x4<f32>;
uniform projection : mat4x4<f32>;
uniform radiusClip : vec2<f32>;
uniform fossPaniniShape : vec4<f32>;
uniform fossPaniniPlane : vec4<f32>;
varying vUV : vec2<f32>;

${c}

@vertex
fn main(input : VertexInputs) -> FragmentInputs {
  let centre = (uniforms.view * vec4<f32>(uniforms.world[3].xyz, 1.0)).xyz;
  let depth = length(centre);
  let radius = uniforms.radiusClip.y * depth / uniforms.projection[1][1];
  var clip = fossPanini(uniforms.projection * vec4<f32>(centre * max(0.0, 1.0 - radius / depth), 1.0), uniforms.fossPaniniShape, uniforms.fossPaniniPlane);
  clip = vec4<f32>(clip.xy + vertexInputs.position.xy * uniforms.radiusClip * clip.w, clip.zw);
  vertexOutputs.vUV = vertexInputs.position.xy;
  vertexOutputs.position = clip;
}
`,h=`
varying vUV : vec2<f32>;
uniform color : vec4<f32>;
uniform edge : f32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
  let d2 = dot(input.vUV, input.vUV);
  let d = sqrt(d2);
  let cover = clamp((1.0 - d) / uniforms.edge, 0.0, 1.0);
  let n = vec3<f32>(input.vUV, sqrt(max(0.0, 1.0 - d2)));
  let diffuse = max(dot(n, vec3<f32>(-0.4472, 0.5466, 0.7079)), 0.0);
  let shine = pow(max(dot(n, vec3<f32>(-0.2425, 0.2964, 0.9238)), 0.0), 24.0);
  let rgb = uniforms.color.rgb * (0.75 + 0.25 * diffuse) + vec3<f32>(0.8 * shine);
  fragmentOutputs.color = vec4<f32>(rgb, min(1.0, uniforms.color.a * cover * (0.8 + 0.6 * smoothstep(0.85, 1.0, d) + shine)));
}
`;function g(s,c){let g=s.getEngine().isWebGPU,_=new a(`compass-center-sphere`,s,g?{vertexSource:m,fragmentSource:h}:{vertexSource:f,fragmentSource:p},{attributes:[`position`],uniforms:[`world`,`view`,`projection`,`radiusClip`,`fossPaniniShape`,`fossPaniniPlane`,`color`,`edge`],needAlphaBlending:!0,shaderLanguage:g?o.WGSL:o.GLSL});_.backFaceCulling=!1,_.disableDepthWrite=!0;let v=new i(`compass-center-sphere`,s),y=new r;y.positions=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],y.indices=[0,1,2,0,2,3],y.applyToMesh(v),v.material=_,v.isPickable=!1,v.alwaysSelectAsActiveMesh=!0,v.doNotSyncBoundingInfo=!0,v.setEnabled(!1),_.forceCompilationAsync(v).catch(()=>{});let b=new e,x=new t,S=new t,C=new n(d[0],d[1],d[2],0),w=!1;function T(){v.isEnabled()&&v.setEnabled(!1)}return{show(e,t){if(w)return;let n=s.activeCamera,r=u*Math.max(0,Math.min(1,t)),i=c.clientWidth*(n?.viewport.width??1),a=c.clientHeight*(n?.viewport.height??1);if(!e||!n||!(r>0)||!(i>0)||!(a>0)||![e.x,e.y,e.z].every(Number.isFinite)){T();return}v.position.equals(e)||v.position.copyFrom(e),b.set(52/i,52/a),_.setVector2(`radiusClip`,b);let o=l(s);_.setVector4(`fossPaniniShape`,x.set(o.shape[0],o.shape[1],o.shape[2],o.shape[3])),_.setVector4(`fossPaniniPlane`,S.set(o.plane[0],o.plane[1],o.plane[2],o.plane[3])),_.setFloat(`edge`,1/(26*(s.getEngine().getRenderHeight()/c.clientHeight||1))),C.a=r,_.setColor4(`color`,C),v.isEnabled()||v.setEnabled(!0)},dispose(){w||(w=!0,v.dispose(),_.dispose())}}}export{g as createCompassCenterSphere};