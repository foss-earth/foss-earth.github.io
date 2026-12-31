import{H as e,V as t}from"./browser-Dx3jE02N.js";import{n}from"./scene-BHbZ1jy1.js";import{t as r}from"./observable-BmPG9gPP.js";import{a as i,o as a,t as o}from"./math.vector-cXUysvte.js";import{n as s}from"./typeStore-Cu_sj2zM.js";import{t as c}from"./logger-CuBYPcDK.js";import{_ as l,i as u}from"./decorators-BOtej2xA.js";import{n as d}from"./math.size-D0gDANMB.js";import{a as f,n as p}from"./precisionDate-CfCevjl-.js";import{A as m,D as h,O as g,k as _,l as v}from"./tools.functions-CKTIUubN.js";import{t as y}from"./babylon-shader-store-D-XQlhUT.js";import{n as b}from"./lightConstants-CNojen40.js";import{n as x}from"./buffer-7rLyJ-n_.js";import{s as S,t as C}from"./mesh-DItR8yCv.js";import{t as w}from"./texture-DxFfqGJn.js";import"./textureTools-D3eB0c4U.js";import{t as T}from"./shaderMaterial-BLKo9lSh.js";import{t as E}from"./shaderLanguage-CsgORKnQ.js";import{I as D,K as O,L as k,R as A,V as j,W as M,tt as N,wt as P}from"./index-D6e6yLgz.js";var F=class{constructor(e,t,n=3,r){this._engine=e,this._label=r,this._engine._storageBuffers.push(this),this._create(t,n)}_create(e,t){this._bufferSize=e,this._creationFlags=t,this._buffer=this._engine.createStorageBuffer(e,t,this._label)}_rebuild(){this._create(this._bufferSize,this._creationFlags)}getBuffer(){return this._buffer}clear(e,t){this._engine.clearStorageBuffer(this._buffer,e,t)}update(e,t,n){this._buffer&&this._engine.updateStorageBuffer(this._buffer,e,t,n)}async read(e,t,n,r){return await this._engine.readFromStorageBuffer(this._buffer,e,t,n,r)}dispose(){let e=this._engine._storageBuffers,t=e.indexOf(this);t!==-1&&(e[t]=e[e.length-1],e.pop()),this._engine._releaseBuffer(this._buffer),this._buffer=null}},I=class e{constructor(t,n,i,a=``){this.defines=``,this.onCompiled=null,this.onError=null,this.uniqueId=0,this.onCompileObservable=new r,this.onErrorObservable=new r,this.onBindObservable=new r,this._wasPreviouslyReady=!1,this._isReady=!1,this._compilationError=``,this._key=``,this._computeSourceCodeOverride=``,this._pipelineContext=null,this._computeSourceCode=``,this._rawComputeSourceCode=``,this._shaderLanguage=1,this.name=t,this._key=a,this._engine=i,this.uniqueId=e._UniqueIdSeed++,this.defines=n.defines??``,this.onError=n.onError,this.onCompiled=n.onCompiled,this._entryPoint=n.entryPoint??`main`,this._shaderStore=y.GetShadersStore(this._shaderLanguage),this._shaderRepository=y.GetShadersRepository(this._shaderLanguage),this._includeShaderStore=y.GetIncludesShadersStore(this._shaderLanguage);let o,s=f()?this._engine.getHostDocument():null;o=typeof t==`string`?t:t.computeSource?`source:`+t.computeSource:t.computeElement?s?.getElementById(t.computeElement)||t.computeElement:t.compute||t;let c={defines:this.defines.split(`
`),indexParameters:void 0,isFragment:!1,shouldUseHighPrecisionShader:!1,processor:null,supportsUniformBuffers:this._engine.supportsUniformBuffers,shadersRepository:this._shaderRepository,includesShadersStore:this._includeShaderStore,version:(this._engine.version*100).toString(),platformName:this._engine.shaderPlatformName,processingContext:null,isNDCHalfZRange:this._engine.isNDCHalfZRange,useReverseDepthBuffer:this._engine.useReverseDepthBuffer,processCodeAfterIncludes:(e,t,n)=>{if(!n)return t;for(let e of n){let n=e.replace(`#define`,``).replace(`;`,``).trim().split(` `);if(n.length===2){let e=n[0],r=n[1];(!isNaN(parseInt(r))||!isNaN(parseFloat(r)))&&(t=`const ${e} = ${r};\n`+t)}}return t}};this._loadShader(o,`Compute`,``,e=>{_(c),m(e,c,r=>{this._rawComputeSourceCode=e,n.processFinalCode&&(r=n.processFinalCode(r));let i=g(r,``,c);this._useFinalCode(i.vertexCode,t)},this._engine)})}_useFinalCode(e,t){if(t){let n=t.computeElement||t.compute||t.spectorName||t;this._computeSourceCode=`//#define SHADER_NAME compute:`+n+`
`+e}else this._computeSourceCode=e;this._prepareEffect()}get key(){return this._key}isReady(){try{return this._isReadyInternal()}catch{return!1}}_isReadyInternal(){return this._isReady?!0:this._pipelineContext?this._pipelineContext.isReady:!1}getEngine(){return this._engine}getPipelineContext(){return this._pipelineContext}getCompilationError(){return this._compilationError}executeWhenCompiled(e){this.isReady()?e(this):(this.onCompileObservable.add(t=>{e(t)}),(!this._pipelineContext||this._pipelineContext.isAsync)&&this._checkIsReady(null))}_checkIsReady(e){h(()=>this._isReadyInternal(),()=>{},t=>{this._processCompilationErrors(t,e)},void 0,void 0,!1)}_loadShader(e,t,n,r){if(typeof HTMLElement<`u`&&e instanceof HTMLElement){r(p(e));return}if(e.substring(0,7)===`source:`){r(e.substring(7));return}if(e.substring(0,7)===`base64:`){r(window.atob(e.substring(7)));return}if(this._shaderStore[e+t+`Shader`]){r(this._shaderStore[e+t+`Shader`]);return}if(n&&this._shaderStore[e+n+`Shader`]){r(this._shaderStore[e+n+`Shader`]);return}let i;i=e[0]===`.`||e[0]===`/`||e.indexOf(`http`)>-1?e:this._shaderRepository+e,this._engine._loadFile(i+`.`+t.toLowerCase()+`.fx`,r)}get computeSourceCode(){return this._computeSourceCodeOverride?this._computeSourceCodeOverride:this._pipelineContext?._getComputeShaderCode()??this._computeSourceCode}get rawComputeSourceCode(){return this._rawComputeSourceCode}_prepareEffect(){let e=this.defines,t=this._pipelineContext;this._isReady=!1;try{let n=this._engine;this._pipelineContext=n.createComputePipelineContext(),this._pipelineContext._name=this._key,n._prepareComputePipelineContext(this._pipelineContext,this._computeSourceCodeOverride?this._computeSourceCodeOverride:this._computeSourceCode,this._rawComputeSourceCode,this._computeSourceCodeOverride?null:e,this._entryPoint),n._executeWhenComputeStateIsCompiled(this._pipelineContext,e=>{e&&e.numErrors>0?this._processCompilationErrors(e,t):(this._compilationError=``,this._isReady=!0,this.onCompiled&&this.onCompiled(this),this.onCompileObservable.notifyObservers(this),this.onCompileObservable.clear(),t&&this.getEngine()._deleteComputePipelineContext(t))}),this._pipelineContext.isAsync&&this._checkIsReady(t)}catch(e){let n=``+e;e instanceof Error&&e.stack&&(n=e.stack),this._processCompilationErrors(n,t)}}_processCompilationErrors(t,n=null){if(this._compilationError=``,c.Error(`Unable to compile compute effect:`),this.defines&&c.Error(`Defines:
`+this.defines),e.LogShaderCodeOnCompilationError){let e=this._pipelineContext?._getComputeShaderCode();e&&(c.Error(`Compute code:`),c.Error(e))}if(typeof t==`string`)this._compilationError=t,c.Error(`Error: `+this._compilationError);else for(let e of t.messages){let t=``;e.line!==void 0&&(t+=`Line `+e.line+`, `),e.offset!==void 0&&(t+=`Offset `+e.offset+`, `),e.length!==void 0&&(t+=`Length `+e.length+`, `),t+=e.type+`: `+e.text,this._compilationError&&(this._compilationError+=`
`),this._compilationError+=t,c.Error(t)}n&&(this._pipelineContext=n,this._isReady=!0),this.onError&&this.onError(this,this._compilationError),this.onErrorObservable.notifyObservers(this)}dispose(){this._pipelineContext&&this._pipelineContext.dispose(),this._engine._releaseComputeEffect(this)}static RegisterShader(e,t){y.GetShadersStore(1)[`${e}ComputeShader`]=t}};I._UniqueIdSeed=0,I.LogShaderCodeOnCompilationError=!0;var L=class e{get options(){return this._options}get shaderPath(){return this._shaderPath}constructor(e,t,r,i={}){this._bindings={},this._samplers={},this._contextIsDirty=!1,this.fastMode=!1,this.onCompiled=null,this.onError=null,this.triggerContextRebuild=!1,this.name=e,this._engine=t,this.uniqueId=n.UniqueId,t.enableGPUTimingMeasurements&&(this.gpuTimeInFrame=new O),this._engine.getCaps().supportComputeShaders?i.bindingsMapping?(this._context=t.createComputeContext(),this._shaderPath=r,this._options={bindingsMapping:{},defines:[],entryPoint:`main`,...i}):c.Error(`You must provide the binding mappings as browsers don't support reflection for wgsl shaders yet!`):c.Error(`This engine does not support compute shaders!`)}getClassName(){return`ComputeShader`}setTexture(e,t,n=!0){let r=this._bindings[e];this._bindings[e]={type:n?0:4,object:t,indexInGroupEntries:r?.indexInGroupEntries},this._contextIsDirty||=!r||r.object!==t||r.type!==this._bindings[e].type}setInternalTexture(e,t){let n=this._bindings[e];this._bindings[e]={type:8,object:t,indexInGroupEntries:n?.indexInGroupEntries},this._contextIsDirty||=!n||n.object!==t||n.type!==this._bindings[e].type}setStorageTexture(e,t){let n=this._bindings[e];this._contextIsDirty||=!n||n.object!==t,this._bindings[e]={type:1,object:t,indexInGroupEntries:n?.indexInGroupEntries}}setExternalTexture(e,t){let n=this._bindings[e];this._contextIsDirty||=!n||n.object!==t,this._bindings[e]={type:6,object:t,indexInGroupEntries:n?.indexInGroupEntries}}setVideoTexture(e,t){return t.externalTexture?(this.setExternalTexture(e,t.externalTexture),!0):!1}setUniformBuffer(t,n){let r=this._bindings[t];this._contextIsDirty||=!r||r.object!==n,this._bindings[t]={type:e._BufferIsDataBuffer(n)?7:2,object:n,indexInGroupEntries:r?.indexInGroupEntries}}setStorageBuffer(t,n){let r=this._bindings[t];this._contextIsDirty||=!r||r.object!==n,this._bindings[t]={type:e._BufferIsDataBuffer(n)?7:3,object:n,indexInGroupEntries:r?.indexInGroupEntries}}setTextureSampler(e,t){let n=this._bindings[e];this._contextIsDirty||=!n||!t.compareSampler(n.object),this._bindings[e]={type:5,object:t,indexInGroupEntries:n?.indexInGroupEntries}}isReady(){let e=this._effect;for(let e in this._bindings){let t=this._bindings[e],n=t.type,r=t.object;switch(n){case 0:case 4:case 1:if(!r.isReady())return!1;break;case 6:if(!r.isReady())return!1}}let t=[`#define `+this._options.entryPoint],n=this._shaderPath;if(this._options.defines)for(let e=0;e<this._options.defines.length;e++)t.push(this._options.defines[e]);let r=t.join(`
`);return this._cachedDefines!==r&&(this._cachedDefines=r,e=this._engine.createComputeEffect(n,{defines:r,entryPoint:this._options.entryPoint,onCompiled:this.onCompiled,onError:this.onError}),this._effect=e),!!e.isReady()}dispatch(e,t,n){return(!this.fastMode||this.triggerContextRebuild)&&!this._checkContext()?!1:(this._engine.computeDispatch(this._effect,this._context,this._bindings,e,t,n,this._options.bindingsMapping,this.gpuTimeInFrame),!0)}dispatchIndirect(t,n=0){if((!this.fastMode||this.triggerContextRebuild)&&!this._checkContext())return!1;let r=e._BufferIsDataBuffer(t)?t:t.getBuffer();return this._engine.computeDispatchIndirect(this._effect,this._context,this._bindings,r,n,this._options.bindingsMapping,this.gpuTimeInFrame),!0}_checkContext(){if(!this.isReady())return!1;for(let e in this._bindings){let t=this._bindings[e];if(!this._options.bindingsMapping[e])throw Error(`ComputeShader ('`+this.name+`'): No binding mapping has been provided for the property '`+e+`'`);switch(t.type){case 0:{let n=this._samplers[e],r=t.object;(!n||!r._texture||!n.compareSampler(r._texture))&&(this._samplers[e]=new v().setParameters(r.wrapU,r.wrapV,r.wrapR,r.anisotropicFilteringLevel,r._texture.samplingMode,r._texture?._comparisonFunction),this._contextIsDirty=!0);break}case 6:this._contextIsDirty=!0;break;case 2:{let e=t.object;e.getBuffer()!==t.buffer&&(t.buffer=e.getBuffer(),this._contextIsDirty=!0);break}}}return this._contextIsDirty&&(this.triggerContextRebuild=!1,this._contextIsDirty=!1,this._context.clear()),!0}async dispatchWhenReady(e,t,n,r=10){return await new Promise(i=>{h(()=>this.dispatch(e,t,n),i,void 0,r)})}serialize(){let e=d.Serialize(this);e.options=this._options,e.shaderPath=this._shaderPath,e.bindings={},e.textures={};for(let t in this._bindings){let n=this._bindings[t],r=n.object;switch(n.type){case 0:case 4:case 1:{let i=r.serialize();i&&(e.textures[t]=i,e.bindings[t]={type:n.type});break}}}return e}static Parse(t,n,r){let i=d.Parse(()=>new e(t.name,n.getEngine(),t.shaderPath,t.options),t,n,r);for(let e in t.textures){let a=t.bindings[e],o=w.Parse(t.textures[e],n,r);a.type===0?i.setTexture(e,o):a.type===4?i.setTexture(e,o,!1):i.setStorageTexture(e,o)}return i}static _BufferIsDataBuffer(e){return e.underlyingResource!==void 0}};l([u()],L.prototype,`name`,void 0),l([u()],L.prototype,`fastMode`,void 0),s(`BABYLON.ComputeShader`,L);var R=class e{getBindGroups(e,t,n){if(!n)throw Error(`WebGPUComputeContext.getBindGroups: bindingsMapping is required until browsers support reflection for wgsl shaders!`);if(this._bindGroups.length===0){let r=this._bindGroupEntries.length>0;for(let t in e){let i=e[t],a=n[t],o=a.group,s=a.binding,l=i.type,u=i.object,d=i.indexInGroupEntries,f=this._bindGroupEntries[o];switch(f||=this._bindGroupEntries[o]=[],l){case 5:{let e=u;d!==void 0&&r?f[d].resource=this._cacheSampler.getSampler(e):(i.indexInGroupEntries=f.length,f.push({binding:s,resource:this._cacheSampler.getSampler(e)}));break}case 0:case 4:{let e=u,t=e._texture._hardwareTexture;d!==void 0&&r?(l===0&&(f[d++].resource=this._cacheSampler.getSampler(e._texture)),f[d].resource=t.view):(i.indexInGroupEntries=f.length,l===0&&f.push({binding:s-1,resource:this._cacheSampler.getSampler(e._texture)}),f.push({binding:s,resource:t.view}));break}case 8:{let e=u._hardwareTexture;d!==void 0&&r?f[d].resource=e.view:(i.indexInGroupEntries=f.length,f.push({binding:s,resource:e.view}));break}case 1:{let e=u,t=e._texture._hardwareTexture;t.textureAdditionalUsages&8||c.Error(`computeDispatch: The texture (name=${e.name}, uniqueId=${e.uniqueId}) is not a storage texture!`,50),d!==void 0&&r?f[d].resource=t.viewForWriting:(i.indexInGroupEntries=f.length,f.push({binding:s,resource:t.viewForWriting}));break}case 6:{let e=u.underlyingResource;d!==void 0&&r?f[d].resource=this._device.importExternalTexture({source:e}):(i.indexInGroupEntries=f.length,f.push({binding:s,resource:this._device.importExternalTexture({source:e})}));break}case 2:case 3:case 7:{let e=l===7?u:u.getBuffer(),t=e.underlyingResource;d!==void 0&&r?(f[d].resource.buffer=t,f[d].resource.size=e.capacity):(i.indexInGroupEntries=f.length,f.push({binding:s,resource:{buffer:t,offset:0,size:e.capacity}}));break}}}for(let e=0;e<this._bindGroupEntries.length;++e){let n=this._bindGroupEntries[e];n?this._bindGroups[e]=this._device.createBindGroup({layout:t.getBindGroupLayout(e),entries:n}):this._bindGroups[e]=void 0}this._bindGroups.length=this._bindGroupEntries.length}return this._bindGroups}constructor(t,n){this._device=t,this._cacheSampler=n,this.uniqueId=e._Counter++,this._bindGroupEntries=[],this.clear()}clear(){this._bindGroups=[]}};R._Counter=0;var z=class{get isAsync(){return!1}get isReady(){return this.isAsync,!1}constructor(e){this._name=`unnamed`,this.engine=e}_getComputeShaderCode(){return this.sources?.compute}dispose(){}},B={};j.prototype.createComputeContext=function(){return new R(this._device,this._cacheSampler)},j.prototype.createComputeEffect=function(e,t){let n=(typeof e==`string`?e:e.computeToken||e.computeSource||e.computeElement||e.compute)+`@`+t.defines;if(this._compiledComputeEffects[n]){let e=this._compiledComputeEffects[n];return t.onCompiled&&e.isReady()&&t.onCompiled(e),e}let r=new I(e,t,this,n);return this._compiledComputeEffects[n]=r,r},j.prototype.createComputePipelineContext=function(){return new z(this)},j.prototype.areAllComputeEffectsReady=function(){for(let e in this._compiledComputeEffects)if(!this._compiledComputeEffects[e].isReady())return!1;return!0},j.prototype.computeDispatch=function(e,t,n,r,i=1,a=1,o,s){this._computeDispatch(e,t,n,r,i,a,void 0,void 0,o,s)},j.prototype.computeDispatchIndirect=function(e,t,n,r,i=0,a,o){this._computeDispatch(e,t,n,void 0,void 0,void 0,r,i,a,o)},j.prototype._computeDispatch=function(e,t,n,r,i,a,o,s,c,l){this._endCurrentRenderPass();let u=e._pipelineContext,d=t;u.computePipeline||=this._device.createComputePipeline({layout:`auto`,compute:u.stage}),l&&this._timestampQuery.startPass(B,this._timestampIndex);let f=this._renderEncoder.beginComputePass(B);f.setPipeline(u.computePipeline);let p=d.getBindGroups(n,u.computePipeline,c);for(let e=0;e<p.length;++e){let t=p[e];t&&f.setBindGroup(e,t)}o===void 0?r+i+a>0&&f.dispatchWorkgroups(r,i,a):f.dispatchWorkgroupsIndirect(o.underlyingResource,s),f.end(),l&&(this._timestampQuery.endPass(this._timestampIndex,l),this._timestampIndex+=2)},j.prototype.releaseComputeEffects=function(){for(let e in this._compiledComputeEffects){let t=this._compiledComputeEffects[e].getPipelineContext();this._deleteComputePipelineContext(t)}this._compiledComputeEffects={}},j.prototype._prepareComputePipelineContext=function(e,t,n,r,i){let a=e;this.dbgShowShaderCode&&(c.Log(r),c.Log(t)),a.sources={compute:t,rawCompute:n},a.stage=this._createComputePipelineStageDescriptor(t,r,i)},j.prototype._releaseComputeEffect=function(e){this._compiledComputeEffects[e._key]&&(delete this._compiledComputeEffects[e._key],this._deleteComputePipelineContext(e.getPipelineContext()))},j.prototype._rebuildComputeEffects=function(){for(let e in this._compiledComputeEffects){let t=this._compiledComputeEffects[e];t._pipelineContext=null,t._wasPreviouslyReady=!1,t._prepareEffect()}},j.prototype._executeWhenComputeStateIsCompiled=function(e,t){e.stage.module.getCompilationInfo().then(e=>{let n={numErrors:0,messages:[]};for(let t of e.messages)t.type===`error`&&n.numErrors++,n.messages.push({type:t.type,text:t.message,line:t.lineNum,column:t.linePos,length:t.length,offset:t.offset});t(n)})},j.prototype._deleteComputePipelineContext=function(e){e&&e.dispose()},j.prototype._createComputePipelineStageDescriptor=function(e,t,n){return t=t?`//`+t.split(`
`).join(`
//`)+`
`:``,{module:this._device.createShaderModule({code:t+e}),entryPoint:n}};function V(e){return 2<<e}function H(e){return 1<<e}function U(e){let t=e&255;return t=(t|t<<4)&3855,t=(t|t<<2)&13107,t=(t|t<<1)&21845,t}function W(e,t){return(U(e)|U(t)<<1)&65535}function ee(e,t,n,r){return((e&4095)<<20|(t&15)<<16|W(n,r)&65535)>>>0}function G(e){let t=Math.PI*2;return((e+Math.PI)%t+t)%t-Math.PI}function K(e,t,n){let r=V(e),i=H(e),a=360/r,o=180/i,s=-180+t*a,c=s+a,l=90-n*o,u=l-o;return{lonMinDeg:s,lonMaxDeg:c,latMinDeg:u,latMaxDeg:l,lonCenterDeg:.5*(s+c),latCenterDeg:.5*(u+l)}}function q(e,t,n){return e<t?t:e>n?n:e}function te(e,t){let n=(e-128)/127;return Math.sign(n)*n*n*t}function ne(e,t,n){return t+q(e,0,255)/255*(n-t)}function re(e,t,n){return e<=0?NaN:t+(Math.min(255,e)-1)/254*(n-t)}function ie(e,t,n,r,i=64,a=1){let o=i-2*a,s=a+q(t,0,1)*o-.5,c=a+q(n,0,1)*o-.5,l=q(Math.floor(s),0,i-1),u=q(Math.floor(c),0,i-1),d=q(l+1,0,i-1),f=q(u+1,0,i-1),p=q(s-l,0,1),m=q(c-u,0,1),h=(1-p)*(1-m),g=p*(1-m),_=(1-p)*m,v=p*m,y=(u*i+l)*4,b=(u*i+d)*4,x=(f*i+l)*4,S=(f*i+d)*4,C=e[y]*h+e[b]*g+e[x]*_+e[S]*v,w=e[y+1]*h+e[b+1]*g+e[x+1]*_+e[S+1]*v,T=e[y+2]*h+e[b+2]*g+e[x+2]*_+e[S+2]*v,E=e[y+3]*h+e[b+3]*g+e[x+3]*_+e[S+3]*v;if(!(E>.5))return{u:0,v:0,speed:0,tempC:NaN,salinityPsu:NaN,isWet:!1};let D=te(C,r.vMax),O=te(w,r.vMax),k=ne(T,r.tMin,r.tMax),A=re(E,r.sMin,r.sMax);return{u:D,v:O,speed:Math.hypot(D,O),tempC:k,salinityPsu:A,isWet:!0}}var ae=Object.freeze([5,100,300,600,1e3,1500,2500,4e3]);function oe(e=`./data/gmoc/manifest.json`){return{enabled:!1,playing:!0,mode:`dual`,depthMeters:5,deepDepthMeters:1500,colorBy:`depth`,speed:`normal`,density:`auto`,trailLength:1,scalarOverlay:!1,timeIndex:0,dataUrl:e}}function J(e){return typeof e==`number`&&Number.isFinite(e)}function Y(e){return typeof e==`string`&&e.trim().length>0}function se(e,t){if(!e||typeof e!=`object`)throw Error(`Manifest ${t} must be an object with min and max.`);let n=e;if(!J(n.min)||!J(n.max)||n.max<=n.min)throw Error(`Manifest ${t} must satisfy finite min < max.`);return{min:n.min,max:n.max}}function ce(e){if(!e||typeof e!=`object`)throw Error(`GMOC manifest must be a JSON object.`);let t=e;if(t.schemaVersion!==1)throw Error(`Unsupported GMOC manifest schemaVersion: ${String(t.schemaVersion)}.`);if(!Y(t.datasetId))throw Error(`GMOC manifest requires datasetId.`);if(!Y(t.title))throw Error(`GMOC manifest requires title.`);let n=t.tileSize===void 0?64:t.tileSize,r=t.apron===void 0?1:t.apron;if(!Number.isInteger(n)||n<8||n>256)throw Error(`Invalid GMOC tileSize: ${String(n)}.`);if(!Number.isInteger(r)||r<0||r*2>=n)throw Error(`Invalid GMOC apron: ${String(r)}.`);if(!Number.isInteger(t.maxZoom)||t.maxZoom<0||t.maxZoom>6)throw Error(`Invalid GMOC maxZoom: ${String(t.maxZoom)}.`);if(!Array.isArray(t.timestamps)||t.timestamps.length<1||!t.timestamps.every(Y))throw Error(`GMOC manifest requires a non-empty timestamps string array.`);if(!Array.isArray(t.depths)||t.depths.length<1)throw Error(`GMOC manifest requires at least one depth slab.`);let i=t.depths.map((e,n)=>{if(!e||typeof e!=`object`)throw Error(`GMOC manifest depths[${n}] must be an object.`);let r=e;if(!J(r.depthMeters)||r.depthMeters<0)throw Error(`GMOC manifest depths[${n}].depthMeters must be >= 0.`);if(!Y(r.packUrl))throw Error(`GMOC manifest depths[${n}].packUrl must be a non-empty string.`);if(!J(r.vMax)||r.vMax<=0)throw Error(`GMOC manifest depths[${n}].vMax must be > 0.`);let i=r.maxZoom===void 0?t.maxZoom:r.maxZoom;if(!Number.isInteger(i)||i<0||i>t.maxZoom)throw Error(`GMOC manifest depths[${n}].maxZoom is out of range.`);return{depthMeters:r.depthMeters,...Y(r.label)?{label:r.label}:{},packUrl:r.packUrl,...Y(r.tileUrlTemplate)?{tileUrlTemplate:r.tileUrlTemplate}:{},vMax:r.vMax,tRange:se(r.tRange,`depths[${n}].tRange`),sRange:se(r.sRange,`depths[${n}].sRange`),maxZoom:i,...J(r.byteLength)?{byteLength:r.byteLength}:{},...J(r.wetTileCount)?{wetTileCount:r.wetTileCount}:{},...J(r.totalTileCount)?{totalTileCount:r.totalTileCount}:{},...Y(r.sha256)?{sha256:r.sha256}:{}}});return i.sort((e,t)=>e.depthMeters-t.depthMeters),{schemaVersion:1,datasetId:t.datasetId.trim(),title:t.title.trim(),source:Y(t.source)?t.source.trim():`NASA ECCO / ECCO2`,attribution:Y(t.attribution)?t.attribution.trim():`Ocean velocity, temperature & salinity derived from NASA ECCO / ECCO2 (MITgcm).`,generatedAt:Y(t.generatedAt)?t.generatedAt.trim():``,tileSize:n,apron:r,maxZoom:t.maxZoom,timestamps:t.timestamps.map(e=>e.trim()),periodicLoop:t.periodicLoop!==!1,depths:i}}function le(e,t){let n=e.depths[0],r=Math.abs(n.depthMeters-t);for(let i=1;i<e.depths.length;i++){let a=e.depths[i],o=Math.abs(a.depthMeters-t);o<r&&(n=a,r=o)}return n}var ue=Object.freeze([{id:`global-perpetual-ocean`,label:`Global Perpetual Ocean`,shortLabel:`Global`,description:`Orbital view of global shallow (<600 m) and deep (>=600 m) ocean circulation in NASA Beauty palette.`,mode:`dual`,depthMeters:5,deepDepthMeters:1500,colorBy:`depth`,camera:{latDeg:14,lonDeg:-38,zoomMeters:145e5,headingDeg:0,pitchDeg:88}},{id:`amoc-3d-conveyor`,label:`AMOC 3D Conveyor`,shortLabel:`AMOC`,description:`North Atlantic oblique view contrasting warm northward Gulf Stream (5 m) over cold southward NADW (1500 m).`,mode:`dual`,depthMeters:5,deepDepthMeters:1500,colorBy:`amoc`,camera:{latDeg:38,lonDeg:-50,zoomMeters:52e5,headingDeg:22,pitchDeg:58}},{id:`gulf-stream-eddies`,label:`Gulf Stream Eddies`,shortLabel:`Gulf Stream`,description:`Cape Hatteras to Grand Banks mesoscale warm- and cold-core eddies at 5 m colored by temperature.`,mode:`single`,depthMeters:5,deepDepthMeters:1500,colorBy:`temperature`,camera:{latDeg:37.5,lonDeg:-66.5,zoomMeters:23e5,headingDeg:0,pitchDeg:78}},{id:`agulhas-retroflection`,label:`Agulhas Retroflection`,shortLabel:`Agulhas`,description:`South African Agulhas Current looping back into the Indian Ocean while shedding rings into the South Atlantic.`,mode:`single`,depthMeters:5,deepDepthMeters:1500,colorBy:`depth`,camera:{latDeg:-36.5,lonDeg:21.5,zoomMeters:28e5,headingDeg:0,pitchDeg:76}},{id:`kuroshio-extension`,label:`Kuroshio Extension`,shortLabel:`Kuroshio`,description:`Western North Pacific Kuroshio jet separating off Japan into mesoscale meanders colored by temperature.`,mode:`single`,depthMeters:5,deepDepthMeters:1500,colorBy:`temperature`,camera:{latDeg:35,lonDeg:145.5,zoomMeters:26e5,headingDeg:0,pitchDeg:76}},{id:`antarctic-circumpolar`,label:`Antarctic Circumpolar`,shortLabel:`ACC`,description:`Southern Ocean Antarctic Circumpolar Current at 300 m colored by speed.`,mode:`single`,depthMeters:300,deepDepthMeters:2500,colorBy:`speed`,camera:{latDeg:-56,lonDeg:-62,zoomMeters:56e5,headingDeg:0,pitchDeg:72}}]),X=Math.PI/180,Z=6378137;function de(e,t,n){let r=Math.hypot(e,t,n);return r<=1e-12?[1,0,0]:[e/r,t/r,n/r]}function Q(e,t,n,r,i,a){return e*r+t*i+n*a}function $(e,t){let n=t*X,r=e*X,i=Math.cos(n);return[i*Math.cos(r),i*Math.sin(r),Math.sin(n)]}function fe(e){let t=Math.hypot(e.eyeEcef.x,e.eyeEcef.y,e.eyeEcef.z),n=de(e.eyeEcef.x,e.eyeEcef.y,e.eyeEcef.z),r=de(e.forwardEcef.x,e.forwardEcef.y,e.forwardEcef.z),i=Math.max(.25,Math.min(4,e.viewportWidthCss/Math.max(1,e.viewportHeightCss))),a=Math.max(.1,Math.min(Math.PI*.45,e.fovYRad*.5)),o=Math.atan(Math.tan(a)*Math.hypot(1,i)),s=Q(e.eyeEcef.x,e.eyeEcef.y,e.eyeEcef.z,r[0],r[1],r[2]),c=t*t-Z*Z,l=s*s-c,u,d=Math.max(1e3,t-Z);if(l>=0){let t=-s-Math.sqrt(l);t>0?(d=t,u=de(e.eyeEcef.x+r[0]*t,e.eyeEcef.y+r[1]*t,e.eyeEcef.z+r[2]*t)):u=n}else{let t=Math.max(0,-s);u=de(e.eyeEcef.x+r[0]*t,e.eyeEcef.y+r[1]*t,e.eyeEcef.z+r[2]*t)}let f=t>Z?Math.acos(Math.min(1,Z/t)):.05,p=d*Math.tan(o),m=Math.max(-1,Math.min(1,-Q(n[0],n[1],n[2],r[0],r[1],r[2]))),h=Math.max(0,1-m),g=Math.min(Math.PI,p/Z*(1.35+1.15*h)),_=Math.min(f+.14,Math.max(.03,g)),v=Math.asin(Math.max(-1,Math.min(1,u[2]))),y=Math.atan2(u[1],u[0]),b=Math.max(-Math.PI*.5,v-_),x=Math.min(Math.PI*.5,v+_),S=Math.cos(Math.min(Math.abs(b),Math.abs(x))),C=S>.15?_/S:Math.PI,w=C>=Math.PI*.65||Math.abs(v)+_>=Math.PI*.48;return{lonMinRad:w?-Math.PI:y-C,lonMaxRad:w?Math.PI:y+C,latMinRad:b,latMaxRad:x,globalWrap:w,centerDir:u,coneHalfAngleRad:_}}function pe(e,t,n){let r=.5*(t+n),i=.5*(n-t),a=(e-r+540)%360-180;return a<-i?a=-i:a>i&&(a=i),r+a}function me(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=K(e,t,n),m=(p.lonMaxDeg-p.lonMinDeg)*X,h=(p.latMaxDeg-p.latMinDeg)*X,g=pe(i,p.lonMinDeg,p.lonMaxDeg),_=Math.max(p.latMinDeg,Math.min(p.latMaxDeg,a)),v=$(g,_);if(Q(v[0],v[1],v[2],c[0],c[1],c[2])<u-1e-4)return{visible:!1,cssSizePx:0,screenCenterAngleRad:Math.PI};let y=pe(o,p.lonMinDeg,p.lonMaxDeg),b=Math.max(p.latMinDeg,Math.min(p.latMaxDeg,s)),x=Math.abs((o-y+540)%360-180)<1e-5&&Math.abs(s-b)<1e-5,S=[p.lonMinDeg,p.lonCenterDeg,p.lonMaxDeg],C=[p.latMinDeg,p.latCenterDeg,p.latMaxDeg],w=Math.PI,T=1/0,E=!1,D=(e,t)=>{let n=$(e,t);if(Q(n[0],n[1],n[2],c[0],c[1],c[2])<u-1e-4)return;let i=n[0]*Z-r.eyeEcef.x,a=n[1]*Z-r.eyeEcef.y,o=n[2]*Z-r.eyeEcef.z,s=r.viewProjectionRTE;if(s){let e=i*s[3]+a*s[7]+o*s[11]+s[15];if(e<=0||Math.abs(i*s[0]+a*s[4]+o*s[8]+s[12])>e||Math.abs(i*s[1]+a*s[5]+o*s[9]+s[13])>e)return}let f=Math.hypot(i,a,o),p=f>1e-6?Q(i,a,o,l[0],l[1],l[2])/f:1,m=Math.acos(Math.max(-1,Math.min(1,p)));!s&&m>d*1.05||(f<T&&(T=f),m<w&&(w=m),E=!0)};D(g,_),D(y,b);for(let e=0;e<3;e++)for(let t=0;t<3;t++)D(S[e],C[t]);if(!E&&!x)return{visible:!1,cssSizePx:0,screenCenterAngleRad:w};let O=Number.isFinite(T)?Math.max(1e3,T):Z,k=Z*Math.max(h,m*Math.max(.2,Math.cos(_*X))),A=2*f*u/Math.sqrt(Math.max(1e-8,1-u**2));return{visible:!0,cssSizePx:Math.min(A,k/O*f),screenCenterAngleRad:x?0:w}}function he(e,t){let n=Math.max(0,Math.min(4,t.maxZoom)),r=(t.targetCssPixelsPerCell??8.5)*62,i=t.fastTurnHoldbackRadPerSec??1.2,a=t.maxVisibleTilesPerTimestep??48,o=e.angularVelocityRadPerSec!==void 0&&Math.abs(e.angularVelocityRadPerSec)>i,s=Math.hypot(e.eyeEcef.x,e.eyeEcef.y,e.eyeEcef.z),c=de(e.eyeEcef.x,e.eyeEcef.y,e.eyeEcef.z),l=de(e.forwardEcef.x,e.forwardEcef.y,e.forwardEcef.z),u=s>Z?Z/s:.9999,d=Math.max(.25,Math.min(4,e.viewportWidthCss/Math.max(1,e.viewportHeightCss))),f=Math.max(.1,Math.min(Math.PI*.45,e.fovYRad*.5)),p=Math.atan(Math.tan(f)*Math.hypot(1,d)),m=Math.max(1,e.viewportHeightCss)*.5/Math.tan(f),h=fe(e),g=Math.asin(Math.max(-1,Math.min(1,c[2])))/X,_=Math.atan2(c[1],c[0])/X,v=Math.asin(Math.max(-1,Math.min(1,h.centerDir[2])))/X,y=Math.atan2(h.centerDir[1],h.centerDir[0])/X,b=[{coord:{z:0,x:0,y:0},screenCenterAngleRad:0},{coord:{z:0,x:1,y:0},screenCenterAngleRad:0}],x=[],S=0;if(!o&&n>0){let t=[{z:0,x:0,y:0},{z:0,x:1,y:0}];for(;t.length>0;){let i=t.pop(),a=me(i.z,i.x,i.y,e,_,g,y,v,c,l,u,p,m);if(a.visible){if(i.z<n&&a.cssSizePx>r){let e=i.z+1,n=V(e),r=H(e);for(let a=0;a<2;a++)for(let o=0;o<2;o++){let s=i.x*2+o,c=i.y*2+a;s<n&&c<r&&t.push({z:e,x:s,y:c})}}else i.z>0&&(i.z>S&&(S=i.z),x.push({coord:i,screenCenterAngleRad:a.screenCenterAngleRad}))}}}x.sort((e,t)=>e.screenCenterAngleRad-t.screenCenterAngleRad||e.coord.z-t.coord.z);let C=x.slice(0,a),w=[...b.map(e=>e.coord),...C.map(e=>e.coord)],T=[],E=new Set,D=(e,t,r)=>{for(let n of b){let r=`${e}:${n.coord.z}:${n.coord.x}:${n.coord.y}`;E.has(r)||(E.add(r),T.push({t:e,z:n.coord.z,x:n.coord.x,y:n.coord.y,priority:t+1e3,pinned:!0,screenCenterAngleRad:n.screenCenterAngleRad}))}if(r)for(let r of C){let i=`${e}:${r.coord.z}:${r.coord.x}:${r.coord.y}`;if(E.has(i))continue;E.add(i);let a=Math.max(0,200-r.screenCenterAngleRad*100),o=(n-r.coord.z)*15;T.push({t:e,z:r.coord.z,x:r.coord.x,y:r.coord.y,priority:t+a+o,pinned:!1,screenCenterAngleRad:r.screenCenterAngleRad})}};for(let e=0;e<t.activeTimesteps.length;e++){let n=t.activeTimesteps[e];D(n,e===0?5e3:4e3,!0)}return t.prefetchTimestep!==void 0&&t.prefetchTimestep!==null&&!t.activeTimesteps.includes(t.prefetchTimestep)&&D(t.prefetchTimestep,1e3,!o),T.sort((e,t)=>t.priority-e.priority),{requests:T,visibleTiles:w,maxSelectedZoom:S,heldBackByFastTurn:o,visibleBounds:h}}var ge=class{slotsPerSide;capacity;tileSize;atlasSize;pageTableZoom;pageTableWidth;pageTableHeight;pageTableBytes;slots;keyToSlot=new Map;frameCounter=0;pageTableDirty=!0;constructor(e={}){this.slotsPerSide=e.slotsPerSide??16,this.capacity=this.slotsPerSide*this.slotsPerSide,this.tileSize=e.tileSize??64,this.atlasSize=this.slotsPerSide*this.tileSize,this.pageTableZoom=e.pageTableZoom??4,this.pageTableWidth=V(this.pageTableZoom),this.pageTableHeight=H(this.pageTableZoom),this.pageTableBytes=new Uint8Array(this.pageTableWidth*this.pageTableHeight*4),this.slots=Array(this.capacity).fill(null)}get residentCount(){return this.keyToSlot.size}get isPageTableDirty(){return this.pageTableDirty}beginFrame(){this.frameCounter++}has(e){return this.keyToSlot.has(e>>>0)}get(e){let t=this.keyToSlot.get(e>>>0);if(t===void 0)return null;let n=this.slots[t];return n.lastTouchedFrame=this.frameCounter,n}touch(e){let t=this.keyToSlot.get(e>>>0);return t!==void 0&&(this.slots[t].lastTouchedFrame=this.frameCounter,!0)}allocate(e,t,n,r,i=t===0){let a=e>>>0,o=this.keyToSlot.get(a);if(o!==void 0){let e=this.slots[o];return e.lastTouchedFrame=this.frameCounter,{slot:e,evictedTileKey:null}}let s=-1;for(let e=0;e<this.capacity;e++)if(this.slots[e]===null){s=e;break}let c=null;if(s<0){let e=1/0;for(let t=0;t<this.capacity;t++){let n=this.slots[t];n&&!n.pinned&&n.lastTouchedFrame<e&&(e=n.lastTouchedFrame,s=t)}if(s<0)return null;c=this.slots[s].tileKey,this.keyToSlot.delete(c)}let l=s%this.slotsPerSide,u=Math.floor(s/this.slotsPerSide),d={slotIndex:s,slotX:l,slotY:u,pixelX:l*this.tileSize,pixelY:u*this.tileSize,tileKey:a,z:t,x:n,y:r,pinned:i,lastTouchedFrame:this.frameCounter};return this.slots[s]=d,this.keyToSlot.set(a,s),this.pageTableDirty=!0,{slot:d,evictedTileKey:c}}clear(){this.slots.fill(null),this.keyToSlot.clear(),this.pageTableBytes.fill(0),this.pageTableDirty=!0}rebuildPageTable(){this.pageTableBytes.fill(0);let e=[];for(let t=0;t<this.capacity;t++){let n=this.slots[t];n&&e.push(n)}e.sort((e,t)=>e.z-t.z);let t=this.pageTableWidth,n=this.pageTableHeight,r=this.pageTableZoom;for(let i of e){let e=Math.min(i.z,r),a=1<<r-e,o=i.x*a,s=i.y*a,c=Math.min(t,o+a),l=Math.min(n,s+a);for(let n=s;n<l;n++)for(let r=o;r<c;r++){let a=(n*t+r)*4;this.pageTableBytes[a]=i.slotX,this.pageTableBytes[a+1]=i.slotY,this.pageTableBytes[a+2]=e,this.pageTableBytes[a+3]=255}}return this.pageTableDirty=!1,this.pageTableBytes}};function _e(e){let t=e.slotsPerSide??16,n=e.fetchFn??fetch.bind(globalThis),r=!1,i=null,a=null,o=!0,s=``,c=!1,l=null,u=null,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=null,y=[0,1,2,3].map(e=>({id:e,allocator:new ge({slotsPerSide:t,tileSize:64,pageTableZoom:4}),packUrl:``,timestep:-1,generation:0,inFlight:0,lastPlanSig:``,residentKeys:new Set,cpuTiles:new Map})),b=null;function x(){if(r)return null;if(b)return b;try{b=e.createWorker?e.createWorker():new Worker(new URL(`/app/assets/decode.worker-BL9eqhMF.js`,``+import.meta.url),{type:`module`}),b.addEventListener(`message`,e=>{r||C(e.data)}),b.addEventListener(`error`,t=>{r||(v=t.message||`GMOC decode worker error.`,e.onError?.(v))})}catch(t){return v=t instanceof Error?t.message:String(t),e.onError?.(v),null}return b}function S(e){x()?.postMessage(e)}function C(t){if(!t)return;let n=y[t.slotSetId];if(!(!n||`generation`in t&&t.generation!==n.generation)){if(t.type===`error`)n.lastPlanSig=``,v=t.message,e.onError?.(t.message);else if(t.type===`complete`)n.inFlight=0,o&&t.slotSetId===0&&n.lastPlanSig&&(o=!1,e.onInitialCoverage?.());else if(t.type===`stats`)n.inFlight=t.inFlight,m+=t.wireBytesDelta,h+=t.rangeRequestsDelta,g+=t.coalescedRequestsDelta;else if(t.type===`tile`){let r=new Uint8Array(t.rgba),i=n.allocator.allocate(t.tileKey,t.z,t.x,t.y,t.z===0);if(!i)return;if(i.evictedTileKey!==null&&(n.residentKeys.delete(i.evictedTileKey),n.cpuTiles.delete(i.evictedTileKey)),n.residentKeys.add(t.tileKey),c&&n.cpuTiles.set(t.tileKey,r),e.sink.uploadAtlasTile(n.id,i.slot.pixelX,i.slot.pixelY,t.tileSize,r),n.allocator.isPageTableDirty){let t=n.allocator.rebuildPageTable();e.sink.uploadPageTable(n.id,n.allocator.pageTableWidth,n.allocator.pageTableHeight,t)}e.sink.onTileArrived?.(n.id)}}}function w(e,t){try{return new URL(e,t).href}catch{return e}}function T(e){(e.lastPlanSig||e.inFlight)&&(e.generation++,e.lastPlanSig=``,e.inFlight=0,b?.postMessage({type:`cancel`,slotSetId:e.id}))}function E(t,n,r,i,a){let o=w(n.packUrl,s),c=n.tileUrlTemplate?w(n.tileUrlTemplate,s):void 0;if(t.packUrl!==o||t.timestep!==r){t.packUrl=o,t.timestep=r,t.generation++,t.lastPlanSig=``,t.allocator.clear(),t.residentKeys.clear(),t.cpuTiles.clear();let n=t.allocator.rebuildPageTable();e.sink.uploadPageTable(t.id,t.allocator.pageTableWidth,t.allocator.pageTableHeight,n)}let l=`${o}|t=${r}|${a}`;if(l===t.lastPlanSig)return;t.allocator.beginFrame();let u=!0;for(let e of i){let n=ee(e.t,e.z,e.x,e.y);t.allocator.touch(n)||(u=!1)}u&&T(t),t.lastPlanSig=l,!u&&(t.generation++,S({type:`sync`,generation:t.generation,slotSetId:t.id,packUrl:o,wetTileCount:n.wetTileCount,tileUrlTemplate:c,requests:i,residentKeys:Array.from(t.residentKeys),maxConcurrent:4}))}return{async loadManifest(t){let c=globalThis.location===void 0?t:new URL(t,globalThis.location.href).href;a?.abort();let l=new AbortController;a=l;let u=await n(c,{signal:l.signal});if(!u.ok)throw Error(`Failed to fetch GMOC manifest (${u.status}): ${c}`);let d=await u.text();m+=d.length;let f=ce(JSON.parse(d));if(r||l.signal.aborted)return f;a=null;for(let e of y)T(e),e.timestep=-1;return o=!0,i=f,s=c,v=null,e.onManifestLoaded?.(f),f},getManifest(){return i},getActiveSlabs(){return{shallow:l,deep:u,t0:d,t1:f,timeFrac:p}},syncView(e){if(r||!i)return null;let t=Math.max(1,i.timestamps.length),n=i.periodicLoop?(e.timeIndexFloat%t+t)%t:Math.max(0,Math.min(t-1,e.timeIndexFloat)),a=Math.floor(n)%t,s=i.periodicLoop?(a+1)%t:Math.min(t-1,a+1),c=n-Math.floor(n);d=a,f=s,p=c;let m=le(i,e.shallowDepthMeters),h=e.dualDepth?le(i,e.deepDepthMeters):null;l=m,u=o?null:h;let g=he(e.camera,{maxZoom:o?0:Math.min(i.maxZoom,m.maxZoom),activeTimesteps:[a],prefetchTimestep:null});_=g.maxSelectedZoom;let v=g.visibleTiles.map(e=>`${e.z}/${e.x}/${e.y}`).join(`,`),b=e=>g.requests.map(t=>({t:e,z:t.z,x:t.x,y:t.y,priority:t.priority})),x=b(a),S=y[0];if(E(S,m,a,x,v),o)return g.visibleBounds;let C=b(s);if(s===a?E(y[1],m,a,x,v):E(y[1],m,s,C,v),h){let t=Math.min(i.maxZoom,h.maxZoom),n=Math.min(i.maxZoom,m.maxZoom),r=x,o=C,c=v;if(t!==n){let n=he(e.camera,{maxZoom:t,activeTimesteps:[a],prefetchTimestep:null});c=n.visibleTiles.map(e=>`${e.z}/${e.x}/${e.y}`).join(`,`);let i=e=>n.requests.map(t=>({t:e,z:t.z,x:t.x,y:t.y,priority:t.priority}));r=i(a),o=i(s)}E(y[2],h,a,r,c),E(y[3],h,s===a?a:s,s===a?r:o,c)}else for(let e of[2,3])T(y[e]);return g.visibleBounds},getCpuTileSnapshot(e){c=!0;let t=y[e];return{allocator:t.allocator,tiles:t.cpuTiles}},getStats(){let e=u?y:y.slice(0,2),t=0,n=0,r=0;for(let i of e)t+=i.allocator.residentCount,n+=i.allocator.capacity,r+=i.inFlight;return{residentTiles:t,atlasCapacity:n,inFlightRequests:r,streamedBytes:m,rangeRequests:h,coalescedRequests:g,currentZoomMax:_,lastError:v}},suspend(){for(let e of y)T(e)},dispose(){if(!r){if(r=!0,a?.abort(),b){try{b.postMessage({type:`cancel`}),b.terminate()}catch{}b=null}for(let e of y)e.allocator.clear(),e.residentKeys.clear(),e.cpuTiles.clear()}}}}var ve=[`shallow-t0`,`shallow-t1`,`deep-t0`,`deep-t1`];function ye(e,t,n,r,i,a,o){let s=t.getInternalTexture();if(s){if(e.isWebGPU&&e._device){let t=s._hardwareTexture;if(t?.underlyingResource){e._device.queue.writeTexture({texture:t.underlyingResource,origin:{x:r,y:i,z:0}},n.buffer,{offset:n.byteOffset,bytesPerRow:a*4,rowsPerImage:o},{width:a,height:o,depthOrArrayLayers:1});return}}if(typeof e.updateTextureData==`function`)e.updateTextureData(s,n,r,i,a,o,0,0,!1);else if(e._gl){let t=e._gl,c=s._hardwareTexture;c?.underlyingResource&&(t.bindTexture(t.TEXTURE_2D,c.underlyingResource),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,0),t.texSubImage2D(t.TEXTURE_2D,0,r,i,a,o,t.RGBA,t.UNSIGNED_BYTE,n))}}}function be(e,t={}){let n=e.getEngine(),r=t.slotsPerSide??16,i=r*64,a=t.pageTableWidth??32,o=t.pageTableHeight??16,s=new Uint8Array(i*i*4),c=new Uint8Array(a*o*4),l=[0,1,2,3].map(t=>{let n=ve[t],r=new N(s,i,i,M.TEXTUREFORMAT_RGBA,e,!1,!1,w.BILINEAR_SAMPLINGMODE,M.TEXTURETYPE_UNSIGNED_BYTE);r.name=`gmoc-atlas-${n}`,r.wrapU=w.CLAMP_ADDRESSMODE,r.wrapV=w.CLAMP_ADDRESSMODE;let l=new N(c,a,o,M.TEXTUREFORMAT_RGBA,e,!1,!1,w.NEAREST_SAMPLINGMODE,M.TEXTURETYPE_UNSIGNED_BYTE);return l.name=`gmoc-pagetable-${n}`,l.wrapU=w.CLAMP_ADDRESSMODE,l.wrapV=w.CLAMP_ADDRESSMODE,{atlas:r,pageTable:l}}),u=!1;return{slotsPerSide:r,atlasSize:i,pageTableWidth:a,pageTableHeight:o,getSlot(e){return l[e]},uploadAtlasTile(e,t,r,i,a){u||ye(n,l[e].atlas,a,t,r,i,i)},uploadPageTable(e,t,r,i){if(u)return;let a=l[e].pageTable;if(n.isWebGPU&&n._device){ye(n,a,i,0,0,t,r);return}let o=a.getInternalTexture();o&&typeof n.updateRawTexture==`function`?n.updateRawTexture(o,i,M.TEXTUREFORMAT_RGBA,!1,null,M.TEXTURETYPE_UNSIGNED_BYTE,!1):ye(n,a,i,0,0,t,r)},dispose(){if(!u){u=!0;for(let e of l)e.atlas.dispose(),e.pageTable.dispose()}}}}var xe=`vec4 fossPanini(vec4 clip, vec4 shape, vec4 plane) { return clip; }`,Se=`fn fossPanini(clip: vec4f, shape: vec4f, plane: vec4f) -> vec4f { return clip; }`,Ce=Object.freeze([0,0,0,0]),we=Object.freeze([1,1,1,1]);function Te(e=xe){return`
precision highp float;
attribute vec3 position;
varying vec2 vLonLat;
uniform mat4 viewProjRTE;
uniform vec4 fossPaniniShape;
uniform vec4 fossPaniniPlane;
uniform vec3 camEcefHi;
uniform vec3 camEcefLo;
uniform float altOffsetM;
const float WGS84_A = 6378137.0;
const float WGS84_E2 = 0.00669437999;
${e}
void main(void) {
  float lon = position.x;
  float lat = position.y;
  vLonLat = vec2(lon, lat);
  float sinLat = sin(lat);
  float cosLat = cos(lat);
  float n = WGS84_A / sqrt(max(0.5, 1.0 - WGS84_E2 * sinLat * sinLat));
  vec3 ecef = vec3((n + altOffsetM) * cosLat * cos(lon), (n + altOffsetM) * cosLat * sin(lon), (n * (1.0 - WGS84_E2) + altOffsetM) * sinLat);
  gl_Position = fossPanini(viewProjRTE * vec4((ecef - camEcefHi) - camEcefLo, 1.0), fossPaniniShape, fossPaniniPlane);
}
`}var Ee=`
precision highp float;
precision highp sampler2D;
varying vec2 vLonLat;
uniform sampler2D atlasS0;
uniform sampler2D pageTableS0;
uniform sampler2D atlasS1;
uniform sampler2D pageTableS1;
// x: colorMode, y: timeFrac, z: invAtlasSlots, w: opacity
uniform vec4 uOverlay;
const float PI = 3.14159265359;
const float TWO_PI = 6.28318530718;
const float HALF_PI = 1.57079632679;

#ifdef WEBGL2
#define GMOC_SAMPLE_LOD0(TEX, UV) textureLod(TEX, UV, 0.0)
#else
#define GMOC_SAMPLE_LOD0(TEX, UV) texture2D(TEX, UV)
#endif

#define SAMPLE_OVERLAY_SLOT(LON_LAT, ATLAS_TEX, PT_TEX, OUT_VEC) {   float _gU = fract(((LON_LAT).x + PI) / TWO_PI);   float _gV = clamp((HALF_PI - (LON_LAT).y) / PI, 0.0002, 0.9998);   vec4 _pt = GMOC_SAMPLE_LOD0(PT_TEX, vec2(_gU, _gV));   if (_pt.a < 0.5) {     OUT_VEC = vec4(0.0, 0.0, 0.0, -1.0);   } else {     float _sx = floor(_pt.r * 255.0 + 0.5);     float _sy = floor(_pt.g * 255.0 + 0.5);     float _zr = floor(_pt.b * 255.0 + 0.5);     float _ty = exp2(_zr);     float _tx = 2.0 * _ty;     vec2 _localUV = (vec2(1.0) + vec2(fract(_gU * _tx), fract(_gV * _ty)) * 62.0) * (1.0 / 64.0);     vec2 _atlasUV = (vec2(_sx, _sy) + _localUV) * uOverlay.z;     vec4 _raw = GMOC_SAMPLE_LOD0(ATLAS_TEX, _atlasUV);     if (_raw.a <= 0.12) {       OUT_VEC = vec4(0.0);     } else {       vec2 _s = (_raw.rg * 255.0 - vec2(128.0)) * (1.0 / 127.0);       float _spd = length(_s * _s);       float _sal = max(0.004, (_raw.a * 255.0 - 1.0) * (1.0 / 254.0));       OUT_VEC = vec4(_spd, _raw.b, _sal, smoothstep(0.12, 0.35, _raw.a));     }   } }

void main(void) {
  vec4 a0;
  vec4 a1;
  SAMPLE_OVERLAY_SLOT(vLonLat, atlasS0, pageTableS0, a0);
  SAMPLE_OVERLAY_SLOT(vLonLat, atlasS1, pageTableS1, a1);
  vec4 s = a0.a < 0.0 ? a1 : (a1.a < 0.0 ? a0 : mix(a0, a1, uOverlay.y));
  if (s.a <= 0.5) discard;
  int mode = int(uOverlay.x + 0.5);
  vec3 col;
  if (mode == 3) {
    col = mix(vec3(0.10, 0.42, 0.72), vec3(0.92, 0.52, 0.36), s.z);
  } else if (mode == 4) {
    col = mix(vec3(0.06, 0.16, 0.36), vec3(0.24, 0.88, 0.96), sqrt(clamp(s.x, 0.0, 1.0)));
  } else {
    col = mix(vec3(0.10, 0.30, 0.78), vec3(0.95, 0.40, 0.18), s.y);
  }
  gl_FragColor = vec4(col, uOverlay.w * clamp(s.a, 0.0, 1.0));
}
`;function De(e=Se){return`
attribute position : vec3<f32>;
varying vLonLat : vec2<f32>;
uniform viewProjRTE : mat4x4<f32>;
uniform fossPaniniShape : vec4<f32>;
uniform fossPaniniPlane : vec4<f32>;
uniform camEcefHi : vec3<f32>;
uniform camEcefLo : vec3<f32>;
uniform altOffsetM : f32;
const WGS84_A : f32 = 6378137.0;
const WGS84_E2 : f32 = 0.00669437999;
${e}

@vertex
fn main(input : VertexInputs) -> FragmentInputs {
  let lon = vertexInputs.position.x;
  let lat = vertexInputs.position.y;
  vertexOutputs.vLonLat = vec2<f32>(lon, lat);
  let sinLat = sin(lat);
  let cosLat = cos(lat);
  let n = WGS84_A / sqrt(max(0.5, 1.0 - WGS84_E2 * sinLat * sinLat));
  let ecef = vec3<f32>(
    (n + uniforms.altOffsetM) * cosLat * cos(lon),
    (n + uniforms.altOffsetM) * cosLat * sin(lon),
    (n * (1.0 - WGS84_E2) + uniforms.altOffsetM) * sinLat,
  );
  vertexOutputs.position = fossPanini(
    uniforms.viewProjRTE * vec4<f32>((ecef - uniforms.camEcefHi) - uniforms.camEcefLo, 1.0),
    uniforms.fossPaniniShape,
    uniforms.fossPaniniPlane,
  );
}
`}var Oe=`
varying vLonLat : vec2<f32>;
var atlasS0Sampler : sampler;
var atlasS0 : texture_2d<f32>;
var pageTableS0Sampler : sampler;
var pageTableS0 : texture_2d<f32>;
var atlasS1Sampler : sampler;
var atlasS1 : texture_2d<f32>;
var pageTableS1Sampler : sampler;
var pageTableS1 : texture_2d<f32>;
uniform uOverlay : vec4<f32>;

const PI : f32 = 3.14159265359;
const TWO_PI : f32 = 6.28318530718;
const HALF_PI : f32 = 1.57079632679;

fn sampleOne(lonLat : vec2<f32>, atlas : texture_2d<f32>, aSamp : sampler, ptTex : texture_2d<f32>, pSamp : sampler) -> vec4<f32> {
  let gU = fract((lonLat.x + PI) / TWO_PI);
  let gV = clamp((HALF_PI - lonLat.y) / PI, 0.0002, 0.9998);
  let pt = textureSampleLevel(ptTex, pSamp, vec2<f32>(gU, gV), 0.0);
  if (pt.a < 0.5) { return vec4<f32>(0.0, 0.0, 0.0, -1.0); }
  let sx = round(pt.r * 255.0);
  let sy = round(pt.g * 255.0);
  let zr = round(pt.b * 255.0);
  let ty = exp2(zr);
  let tx = 2.0 * ty;
  let localUV = (vec2<f32>(1.0) + vec2<f32>(fract(gU * tx), fract(gV * ty)) * 62.0) * (1.0 / 64.0);
  let raw = textureSampleLevel(atlas, aSamp, (vec2<f32>(sx, sy) + localUV) * uniforms.uOverlay.z, 0.0);
  if (raw.a <= 0.12) { return vec4<f32>(0.0); }
  let s = (raw.rg * 255.0 - vec2<f32>(128.0)) * (1.0 / 127.0);
  let spd = length(s * s);
  let sal = max(0.004, (raw.a * 255.0 - 1.0) * (1.0 / 254.0));
  return vec4<f32>(spd, raw.b, sal, smoothstep(0.12, 0.35, raw.a));
}

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
  let a0 = sampleOne(input.vLonLat, atlasS0, atlasS0Sampler, pageTableS0, pageTableS0Sampler);
  let a1 = sampleOne(input.vLonLat, atlasS1, atlasS1Sampler, pageTableS1, pageTableS1Sampler);
  var s : vec4<f32>;
  if (a0.a < 0.0) { s = a1; }
  else if (a1.a < 0.0) { s = a0; }
  else { s = mix(a0, a1, uniforms.uOverlay.y); }
  if (s.a <= 0.5) { discard; }
  let mode = i32(round(uniforms.uOverlay.x));
  var col : vec3<f32>;
  if (mode == 3) {
    col = mix(vec3<f32>(0.10, 0.42, 0.72), vec3<f32>(0.92, 0.52, 0.36), s.z);
  } else if (mode == 4) {
    col = mix(vec3<f32>(0.06, 0.16, 0.36), vec3<f32>(0.24, 0.88, 0.96), sqrt(clamp(s.x, 0.0, 1.0)));
  } else {
    col = mix(vec3<f32>(0.10, 0.30, 0.78), vec3<f32>(0.95, 0.40, 0.18), s.y);
  }
  fragmentOutputs.color = vec4<f32>(col, uniforms.uOverlay.w * clamp(s.a, 0.0, 1.0));
}
`;function ke(e,t,n){if(e){let e=n?`gmocScalarOverlayWGSLPanini`:`gmocScalarOverlayWGSL`;return y.ShadersStoreWGSL[`${e}VertexShader`]=De(n),y.ShadersStoreWGSL[`${e}FragmentShader`]=Oe,e}let r=t?`gmocScalarOverlayGLPanini`:`gmocScalarOverlayGL`;return y.ShadersStore[`${r}VertexShader`]=Te(t),y.ShadersStore[`${r}FragmentShader`]=Ee,r}function Ae(e){let{scene:t,atlas:n,parent:r,layerMask:o,paniniVertexGlsl:s,paniniVertexWgsl:c}=e,l=t.getEngine().isWebGPU,u=ke(l,s,c),d=[],f=[];for(let e=0;e<=128;e++){let t=Math.PI*.5-e/128*Math.PI,n=Math.max(-1.48,Math.min(1.48,t));for(let e=0;e<=256;e++){let t=-Math.PI+e/256*Math.PI*2;d.push(t,n,0)}}for(let e=0;e<128;e++)for(let t=0;t<256;t++){let n=e*257+t,r=n+1,i=n+257,a=i+1;f.push(n,i,r,r,i,a)}let p=new C(`gmoc-scalar-overlay`,t),m=new S;m.positions=d,m.indices=f,m.applyToMesh(p,!1),p.alwaysSelectAsActiveMesh=!0,p.isPickable=!1,p.doNotSyncBoundingInfo=!0,p.layerMask=o,r&&(p.parent=r),p.isVisible=!1,p.setEnabled(!1);let h=new T(`gmoc-scalar-overlay-mat`,t,{vertex:u,fragment:u},{shaderLanguage:l?E.WGSL:E.GLSL,attributes:[`position`],uniforms:[`viewProjRTE`,`fossPaniniShape`,`fossPaniniPlane`,`camEcefHi`,`camEcefLo`,`altOffsetM`,`uOverlay`],samplers:[`atlasS0`,`pageTableS0`,`atlasS1`,`pageTableS1`],needAlphaBlending:!0,needAlphaTesting:!1});h.backFaceCulling=!1,h.depthFunction=t.getEngine().useReverseDepthBuffer?M.GEQUAL:M.LEQUAL,h.disableDepthWrite=!0,h.alphaMode=M.ALPHA_COMBINE,h.setTexture(`atlasS0`,n.getSlot(0).atlas),h.setTexture(`pageTableS0`,n.getSlot(0).pageTable),h.setTexture(`atlasS1`,n.getSlot(1).atlas),h.setTexture(`pageTableS1`,n.getSlot(1).pageTable),p.material=h;let g=new i,_=new i,v=new a,y=new a,b=new a,x=!1;return{setVisible(e){x||(p.isVisible=e,p.setEnabled(e))},update(e){!x&&p.isVisible&&(g.set(e.camEcefHi[0],e.camEcefHi[1],e.camEcefHi[2]),_.set(e.camEcefLo[0],e.camEcefLo[1],e.camEcefLo[2]),v.set(e.colorModeIndex,e.timeFrac,1/n.slotsPerSide,e.opacity??.24),y.set(e.paniniShape[0],e.paniniShape[1],e.paniniShape[2],e.paniniShape[3]),b.set(e.paniniPlane[0],e.paniniPlane[1],e.paniniPlane[2],e.paniniPlane[3]),h.setMatrix(`viewProjRTE`,e.viewProjRTE),h.setVector4(`fossPaniniShape`,y),h.setVector4(`fossPaniniPlane`,b),h.setVector3(`camEcefHi`,g),h.setVector3(`camEcefLo`,_),h.setFloat(`altOffsetM`,e.altOffsetM),h.setVector4(`uOverlay`,v))},dispose(){x||(x=!0,p.dispose(!1,!1),h.dispose(!0,!1))}}}var je=`
struct SimParams {
  // x: particleCount, y: trailLen (K), z: headIdx, w: prevHeadIdx
  counts : vec4<f32>,
  // x: dtSim (seconds), y: timeFrac [0..1], z: dualDepth (0 or 1), w: frameSeed
  stepInfo : vec4<f32>,
  // x: shallowVMax, y: deepVMax, z: invAtlasSlots (1/16 or 1/8), w: resetAll (0 or 1)
  atlasInfo : vec4<f32>,
  // x: lonMinRad, y: lonMaxRad, z: latMinRad, w: latMaxRad
  spawnGeo : vec4<f32>,
  // xyz: visible centerDir unit vector, w: cos(coneHalfAngleRad)
  spawnCone : vec4<f32>,
  // x: globalWrap (0 or 1), y: advectScale, z: ageStep, w: reserved
  flags : vec4<f32>,
};

@group(0) @binding(0) var<uniform> params : SimParams;
@group(0) @binding(1) var<storage, read_write> particleMeta : array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> trailRing : array<vec4<f32>>;
@group(0) @binding(3) var linearSampler : sampler;
@group(0) @binding(4) var nearestSampler : sampler;
@group(0) @binding(5) var atlasS0 : texture_2d<f32>;
@group(0) @binding(6) var pageTableS0 : texture_2d<f32>;
@group(0) @binding(7) var atlasS1 : texture_2d<f32>;
@group(0) @binding(8) var pageTableS1 : texture_2d<f32>;
@group(0) @binding(9) var atlasD0 : texture_2d<f32>;
@group(0) @binding(10) var pageTableD0 : texture_2d<f32>;
@group(0) @binding(11) var atlasD1 : texture_2d<f32>;
@group(0) @binding(12) var pageTableD1 : texture_2d<f32>;

const PI : f32 = 3.14159265359;
const TWO_PI : f32 = 6.28318530718;
const HALF_PI : f32 = 1.57079632679;
const INV_PI : f32 = 0.31830988618;
const INV_TWO_PI : f32 = 0.15915494309;
const R_EARTH : f32 = 6378137.0;

fn pcgHash(input : u32) -> u32 {
  var state = input * 747796405u + 2891336453u;
  let word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return (word >> 22u) ^ word;
}

fn rand01(seed : u32) -> f32 {
  return f32(pcgHash(seed)) * (1.0 / 4294967296.0);
}

fn wrapLon(lon : f32) -> f32 {
  var x = lon;
  if (x > PI) { x -= TWO_PI; }
  if (x < -PI) { x += TWO_PI; }
  return x;
}

fn clampLat(lat : f32) -> f32 {
  return clamp(lat, -1.46, 1.46);
}

fn sampleOneSlot(
  lonRad : f32,
  latRad : f32,
  atlas : texture_2d<f32>,
  pageTable : texture_2d<f32>,
  vMax : f32,
  invAtlasSlots : f32,
) -> vec4<f32> {
  let gU = fract((lonRad + PI) * INV_TWO_PI);
  let gV = clamp((HALF_PI - latRad) * INV_PI, 0.0002, 0.9998);
  let pt = textureSampleLevel(pageTable, nearestSampler, vec2<f32>(gU, gV), 0.0);
  if (pt.a < 0.5) {
    return vec4<f32>(0.0, 0.0, 0.0, -1.0);
  }
  let slotX = round(pt.r * 255.0);
  let slotY = round(pt.g * 255.0);
  let zRes = round(pt.b * 255.0);
  let tilesY = exp2(zRes);
  let tilesX = 2.0 * tilesY;
  let fx = fract(gU * tilesX);
  let fy = fract(gV * tilesY);
  let localUV = (vec2<f32>(1.0) + vec2<f32>(fx, fy) * 62.0) * (1.0 / 64.0);
  let atlasUV = (vec2<f32>(slotX, slotY) + localUV) * invAtlasSlots;
  let dims = vec2<i32>(textureDimensions(atlas, 0));
  let nearestPx = clamp(vec2<i32>(floor(atlasUV * vec2<f32>(dims))), vec2<i32>(0), dims - vec2<i32>(1));
  let nearestRaw = textureLoad(atlas, nearestPx, 0);
  if (nearestRaw.a <= (0.5 / 255.0)) {
    return vec4<f32>(0.0, 0.0, 0.0, 0.0);
  }
  let raw = textureSampleLevel(atlas, linearSampler, atlasUV, 0.0);
  let useRaw = select(nearestRaw, raw, raw.a > nearestRaw.a * 0.75);
  let s = (useRaw.rg * 255.0 - vec2<f32>(128.0)) * (1.0 / 127.0);
  let vel = sign(s) * s * s * vMax;
  let salNorm = max(0.004, (useRaw.a * 255.0 - 1.0) * (1.0 / 254.0));
  return vec4<f32>(vel.x, vel.y, useRaw.b, salNorm);
}

fn sampleOcean(lonRad : f32, latRad : f32, isDeep : bool) -> vec4<f32> {
  let invSlots = params.atlasInfo.z;
  let fracT = params.stepInfo.y;
  var s0 : vec4<f32>;
  var s1 : vec4<f32>;
  if (isDeep) {
    s0 = sampleOneSlot(lonRad, latRad, atlasD0, pageTableD0, params.atlasInfo.y, invSlots);
    s1 = sampleOneSlot(lonRad, latRad, atlasD1, pageTableD1, params.atlasInfo.y, invSlots);
  } else {
    s0 = sampleOneSlot(lonRad, latRad, atlasS0, pageTableS0, params.atlasInfo.x, invSlots);
    s1 = sampleOneSlot(lonRad, latRad, atlasS1, pageTableS1, params.atlasInfo.x, invSlots);
  }
  if (s0.w < 0.0) { return s1; }
  if (s1.w < 0.0) { return s0; }
  if (s0.w <= 0.0 && s1.w <= 0.0) { return vec4<f32>(0.0, 0.0, 0.0, 0.0); }
  if (s0.w <= 0.0) { return s1; }
  if (s1.w <= 0.0) { return s0; }
  return mix(s0, s1, fracT);
}

fn inVisibleCone(lonRad : f32, latRad : f32) -> bool {
  if (params.flags.x > 0.5) {
    return latRad >= params.spawnGeo.z && latRad <= params.spawnGeo.w;
  }
  let cl = cos(latRad);
  let p = vec3<f32>(cl * cos(lonRad), cl * sin(lonRad), sin(latRad));
  return dot(p, params.spawnCone.xyz) >= params.spawnCone.w;
}

fn packTempSal(tempNorm : f32, salNorm : f32) -> f32 {
  let tByte = floor(clamp(tempNorm, 0.0, 1.0) * 255.0);
  let sFrac = clamp(salNorm, 0.0, 0.996);
  return tByte + sFrac;
}

@compute @workgroup_size(64, 1, 1)
fn main(@builtin(global_invocation_id) gid : vec3<u32>) {
  let pIdx = gid.x;
  let particleCount = u32(round(params.counts.x));
  if (pIdx >= particleCount) { return; }

  let K = max(2u, u32(round(params.counts.y)));
  let headIdx = u32(round(params.counts.z));
  let prevHeadIdx = u32(round(params.counts.w));
  let baseRing = pIdx * K;

  let isDeep = (params.stepInfo.z > 0.5) && ((pIdx & 1u) == 1u);
  let vMax = select(params.atlasInfo.x, params.atlasInfo.y, isDeep);

  var pMeta = particleMeta[pIdx];
  var age = pMeta.x;
  var maxAge = pMeta.y;
  var seed = u32(pMeta.w) + pIdx * 1664525u + u32(params.stepInfo.w) * 1013904223u;

  let prevSample = trailRing[baseRing + prevHeadIdx];
  var lon = prevSample.x;
  var lat = prevSample.y;
  var needsRespawn = (params.atlasInfo.w > 0.5) || (maxAge <= 0.0) || (age >= maxAge) || (prevSample.z < 0.0);

  if (!needsRespawn && !inVisibleCone(lon, lat)) {
    needsRespawn = true;
  }

  if (!needsRespawn) {
    // Deep AMOC flows (0.05..0.35 m/s) receive a 3.2x visual advection boost so their
    // cyan conveyor ribbons stretch cleanly underneath fast surface western boundary jets.
    let deepBoost = select(1.0, 3.2, isDeep);
    let dtSim = params.stepInfo.x * params.flags.y * deepBoost;
    let s1 = sampleOcean(lon, lat, isDeep);
    if (s1.w <= 0.0) {
      needsRespawn = true;
    } else {
      let spd1 = length(s1.xy);
      if (spd1 < 0.002) {
        needsRespawn = true;
      } else {
        // RK2 midpoint spherical integration
        let dLat1 = (s1.y / R_EARTH) * dtSim;
        let dLon1 = (s1.x / (R_EARTH * max(cos(lat), 0.087))) * dtSim;
        let midLon = wrapLon(lon + 0.5 * dLon1);
        let midLat = clampLat(lat + 0.5 * dLat1);
        let s2 = sampleOcean(midLon, midLat, isDeep);
        if (s2.w <= 0.0) {
          needsRespawn = true;
        } else {
          let lonNew = wrapLon(lon + (s2.x / (R_EARTH * max(cos(midLat), 0.087))) * dtSim);
          let latNew = clampLat(lat + (s2.y / R_EARTH) * dtSim);
          let sCheck = sampleOcean(lonNew, latNew, isDeep);
          if (sCheck.w <= 0.0) {
            needsRespawn = true;
          } else {
            let speedNorm = clamp(length(s2.xy) / max(0.05, vMax), 0.001, 1.0);
            let packedTS = packTempSal(s2.z, s2.w);
            trailRing[baseRing + headIdx] = vec4<f32>(lonNew, latNew, speedNorm, packedTS);
            pMeta.x = age + params.flags.z;
            pMeta.z = select(0.0, 1.0, isDeep);
            pMeta.w = f32((seed ^ (seed >> 13u)) & 0xFFFFFFu);
            particleMeta[pIdx] = pMeta;
            return;
          }
        }
      }
    }
  }

  // Viewport-aware importance respawn (probe up to 6 points inside visible bounds for wet ocean)
  var foundLon = 0.0;
  var foundLat = 0.0;
  var foundSample = vec4<f32>(0.0, 0.0, 0.0, -1.0);
  var found = false;

  let sinLatMin = sin(params.spawnGeo.z);
  let sinLatMax = sin(params.spawnGeo.w);
  let lonMin = params.spawnGeo.x;
  let lonSpan = params.spawnGeo.y - params.spawnGeo.x;

  for (var attempt : u32 = 0u; attempt < 6u; attempt = attempt + 1u) {
    let u1 = rand01(seed + attempt * 37u + 1u);
    let u2 = rand01(seed + attempt * 37u + 17u);
    let candLon = wrapLon(lonMin + u1 * lonSpan);
    // Area-preserving latitude sampling on sphere
    let candLat = clampLat(asin(clamp(mix(sinLatMin, sinLatMax, u2), -0.994, 0.994)));
    let probe = sampleOcean(candLon, candLat, isDeep);
    if (probe.w > 0.0 && length(probe.xy) >= 0.002) {
      foundLon = candLon;
      foundLat = candLat;
      foundSample = probe;
      found = true;
      break;
    }
  }

  let newMaxAge = 55.0 + rand01(seed + 997u) * 95.0;
  // Stagger initial age on full reset so trails do not synchronize respawns
  let newAge = select(0.0, rand01(seed + 541u) * newMaxAge * 0.75, params.atlasInfo.w > 0.5);

  if (found) {
    let speedNorm = clamp(length(foundSample.xy) / max(0.05, vMax), 0.001, 1.0);
    let packedTS = packTempSal(foundSample.z, foundSample.w);
    let collapsed = vec4<f32>(foundLon, foundLat, speedNorm, packedTS);
    for (var k : u32 = 0u; k < K; k = k + 1u) {
      trailRing[baseRing + k] = collapsed;
    }
    particleMeta[pIdx] = vec4<f32>(newAge, newMaxAge, select(0.0, 1.0, isDeep), f32((seed + 131u) & 0xFFFFFFu));
  } else {
    // No wet tile ready yet -> park particle hidden (speedNorm = -1)
    let hidden = vec4<f32>(foundLon, foundLat, -1.0, 0.0);
    for (var k : u32 = 0u; k < K; k = k + 1u) {
      trailRing[baseRing + k] = hidden;
    }
    particleMeta[pIdx] = vec4<f32>(newMaxAge, newMaxAge, select(0.0, 1.0, isDeep), f32((seed + 257u) & 0xFFFFFFu));
  }
}
`;function Me(e=Se){return`
attribute position : vec3<f32>;

varying vSide : f32;
varying vTrailFrac : f32;
varying vSpeedNorm : f32;
varying vDepthFlag : f32;
varying vTempNorm : f32;
varying vSalNorm : f32;
varying vAlive : f32;

uniform viewProjRTE : mat4x4<f32>;
uniform fossPaniniShape : vec4<f32>;
uniform fossPaniniPlane : vec4<f32>;
uniform camEcefHi : vec3<f32>;
uniform camEcefLo : vec3<f32>;
// x: trailLen (K), y: headIdx, z: shallowAltOffsetM, w: deepAltOffsetM
uniform ribbonGeom : vec4<f32>;
// x: viewportWidthPx, y: viewportHeightPx, z: baseWidthPx, w: trailLengthScale
uniform ribbonStyle : vec4<f32>;

var<storage, read> trailRing : array<vec4<f32>>;
var<storage, read> particleMeta : array<vec4<f32>>;

const WGS84_A : f32 = 6378137.0;
const WGS84_E2 : f32 = 0.00669437999;

${e}

fn geodeticToEcefRel(lonRad : f32, latRad : f32, altM : f32) -> vec3<f32> {
  let sinLat = sin(latRad);
  let cosLat = cos(latRad);
  let sinLon = sin(lonRad);
  let cosLon = cos(lonRad);
  let n = WGS84_A / sqrt(max(0.5, 1.0 - WGS84_E2 * sinLat * sinLat));
  let x = (n + altM) * cosLat * cosLon;
  let y = (n + altM) * cosLat * sinLon;
  let z = (n * (1.0 - WGS84_E2) + altM) * sinLat;
  return (vec3<f32>(x, y, z) - uniforms.camEcefHi) - uniforms.camEcefLo;
}

@vertex
fn main(input : VertexInputs) -> FragmentInputs {
  let pIdx = vertexInputs.instanceIndex;
  let K = u32(uniforms.ribbonGeom.x);
  let headIdx = u32(uniforms.ribbonGeom.y);

  // position.x = stepFromHead in [0..K-1], position.y = side in {-1, +1}
  let stepRaw = u32(round(vertexInputs.position.x));
  let side = vertexInputs.position.y;
  let maxStep = max(1u, K - 1u);
  let trailFrac = f32(stepRaw) / f32(maxStep);

  let ringIdx = (headIdx + K - (stepRaw % K)) % K;
  let prevStep = select(stepRaw - 1u, 0u, stepRaw == 0u);
  let nextStep = min(maxStep, stepRaw + 1u);
  let prevRingIdx = (headIdx + K - (prevStep % K)) % K;
  let nextRingIdx = (headIdx + K - (nextStep % K)) % K;

  let base = pIdx * K;
  let cur = trailRing[base + ringIdx];
  let prev = trailRing[base + prevRingIdx];
  let next = trailRing[base + nextRingIdx];
  let pMeta = particleMeta[pIdx];

  let isDeep = pMeta.z > 0.5;
  let age = pMeta.x;
  let maxAge = max(1.0, pMeta.y);
  let lifeFrac = clamp(age / maxAge, 0.0, 1.0);
  let lifeFade = smoothstep(0.0, 0.12, lifeFrac) * (1.0 - smoothstep(0.84, 1.0, lifeFrac));

  // Detect respawn / uninitialized / antimeridian wrap discontinuity
  let invalid = cur.z <= 0.0 || prev.z <= 0.0 || next.z <= 0.0;
  let jumpA = abs(cur.x - prev.x) > 1.2 || abs(cur.y - prev.y) > 0.45;
  let jumpB = abs(next.x - cur.x) > 1.2 || abs(next.y - cur.y) > 0.45;
  let headGap = abs(cur.x - trailRing[base + headIdx].x) > 1.6;
  let collapsed = invalid || jumpA || jumpB || headGap || (trailFrac > clamp(uniforms.ribbonStyle.w, 0.25, 1.0));

  if (collapsed) {
    vertexOutputs.position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
    vertexOutputs.vSide = side;
    vertexOutputs.vTrailFrac = trailFrac;
    vertexOutputs.vSpeedNorm = 0.0;
    vertexOutputs.vDepthFlag = pMeta.z;
    vertexOutputs.vTempNorm = 0.0;
    vertexOutputs.vSalNorm = 0.0;
    vertexOutputs.vAlive = 0.0;
    return vertexOutputs;
  }

  let altM = select(uniforms.ribbonGeom.z, uniforms.ribbonGeom.w, isDeep);
  let pCur = geodeticToEcefRel(cur.x, cur.y, altM);
  let pPrev = geodeticToEcefRel(prev.x, prev.y, altM);
  let pNext = geodeticToEcefRel(next.x, next.y, altM);

  let clipCur = fossPanini(uniforms.viewProjRTE * vec4<f32>(pCur, 1.0), uniforms.fossPaniniShape, uniforms.fossPaniniPlane);
  let clipPrev = fossPanini(uniforms.viewProjRTE * vec4<f32>(pPrev, 1.0), uniforms.fossPaniniShape, uniforms.fossPaniniPlane);
  let clipNext = fossPanini(uniforms.viewProjRTE * vec4<f32>(pNext, 1.0), uniforms.fossPaniniShape, uniforms.fossPaniniPlane);

  if (clipCur.w <= 0.001) {
    vertexOutputs.position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
    vertexOutputs.vSide = side;
    vertexOutputs.vTrailFrac = trailFrac;
    vertexOutputs.vSpeedNorm = 0.0;
    vertexOutputs.vDepthFlag = pMeta.z;
    vertexOutputs.vTempNorm = 0.0;
    vertexOutputs.vSalNorm = 0.0;
    vertexOutputs.vAlive = 0.0;
    return vertexOutputs;
  }

  let ndcCur = clipCur.xy / clipCur.w;
  let ndcPrev = clipPrev.xy / max(0.001, clipPrev.w);
  let ndcNext = clipNext.xy / max(0.001, clipNext.w);

  let vp = max(vec2<f32>(1.0), uniforms.ribbonStyle.xy);
  var dirPx = (ndcPrev - ndcNext) * vp * 0.5;
  let dirLen = length(dirPx);
  if (dirLen < 0.05) {
    // Degenerate zero-length streak right after respawn -> collapse cleanly
    vertexOutputs.position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
    vertexOutputs.vSide = side;
    vertexOutputs.vTrailFrac = trailFrac;
    vertexOutputs.vSpeedNorm = 0.0;
    vertexOutputs.vDepthFlag = pMeta.z;
    vertexOutputs.vTempNorm = 0.0;
    vertexOutputs.vSalNorm = 0.0;
    vertexOutputs.vAlive = 0.0;
    return vertexOutputs;
  }
  dirPx = dirPx / dirLen;
  let perpPx = vec2<f32>(-dirPx.y, dirPx.x);

  // Taper width from crisp head to delicate tail, scaled by speed & depth
  let headTaper = smoothstep(0.0, 0.14, trailFrac);
  let tailTaper = pow(max(0.0, 1.0 - trailFrac / max(0.25, uniforms.ribbonStyle.w)), 0.75);
  let speedBoost = 0.65 + 0.85 * sqrt(clamp(cur.z, 0.0, 1.0));
  let depthWidth = select(1.0, 0.88, isDeep);
  let halfWidthPx = uniforms.ribbonStyle.z * speedBoost * depthWidth * (0.35 + 0.65 * headTaper) * tailTaper;

  let offsetNdc = (perpPx * side * halfWidthPx * 2.0) / vp;
  vertexOutputs.position = vec4<f32>(
    clipCur.x + offsetNdc.x * clipCur.w,
    clipCur.y + offsetNdc.y * clipCur.w,
    clipCur.z,
    clipCur.w,
  );

  let packedTS = cur.w;
  let tempNorm = floor(packedTS) * (1.0 / 255.0);
  let salNorm = fract(packedTS);

  vertexOutputs.vSide = side;
  vertexOutputs.vTrailFrac = trailFrac;
  vertexOutputs.vSpeedNorm = cur.z;
  vertexOutputs.vDepthFlag = pMeta.z;
  vertexOutputs.vTempNorm = clamp(tempNorm, 0.0, 1.0);
  vertexOutputs.vSalNorm = clamp(salNorm, 0.0, 1.0);
  vertexOutputs.vAlive = lifeFade;
}
`}Me();var Ne=`
varying vSide : f32;
varying vTrailFrac : f32;
varying vSpeedNorm : f32;
varying vDepthFlag : f32;
varying vTempNorm : f32;
varying vSalNorm : f32;
varying vAlive : f32;

// x: colorMode (0=depth, 1=amoc, 2=temp, 3=salinity, 4=speed), y: opacity, z: trailLengthScale, w: dualDepth
uniform paletteParams : vec4<f32>;

fn paletteTemperature(t : f32) -> vec3<f32> {
  let c0 = vec3<f32>(0.15, 0.42, 0.92); // polar blue
  let c1 = vec3<f32>(0.12, 0.80, 0.88); // subpolar cyan
  let c2 = vec3<f32>(0.96, 0.88, 0.46); // subtropical gold
  let c3 = vec3<f32>(0.98, 0.44, 0.18); // tropical coral-orange
  if (t < 0.35) { return mix(c0, c1, t / 0.35); }
  if (t < 0.68) { return mix(c1, c2, (t - 0.35) / 0.33); }
  return mix(c2, c3, (t - 0.68) / 0.32);
}

fn paletteSalinity(s : f32) -> vec3<f32> {
  let c0 = vec3<f32>(0.14, 0.56, 0.82); // fresh Pacific teal-blue
  let c1 = vec3<f32>(0.42, 0.86, 0.78); // intermediate seafoam
  let c2 = vec3<f32>(0.95, 0.78, 0.38); // salty subtropical amber
  let c3 = vec3<f32>(0.96, 0.38, 0.52); // hypersaline Atlantic rose
  if (s < 0.4) { return mix(c0, c1, s / 0.4); }
  if (s < 0.75) { return mix(c1, c2, (s - 0.4) / 0.35); }
  return mix(c2, c3, (s - 0.75) / 0.25);
}

fn paletteSpeed(v : f32) -> vec3<f32> {
  let sv = sqrt(clamp(v, 0.0, 1.0));
  let c0 = vec3<f32>(0.14, 0.36, 0.72);
  let c1 = vec3<f32>(0.18, 0.82, 0.94);
  let c2 = vec3<f32>(0.98, 0.96, 0.84);
  if (sv < 0.55) { return mix(c0, c1, sv / 0.55); }
  return mix(c1, c2, (sv - 0.55) / 0.45);
}

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
  if (input.vAlive <= 0.01) { discard; }

  let edgeDist = abs(input.vSide);
  let edgeAA = 1.0 - smoothstep(0.55, 1.0, edgeDist);
  let normTrail = clamp(input.vTrailFrac / max(0.25, uniforms.paletteParams.z), 0.0, 1.0);
  let headGlow = exp(-normTrail * 5.0);
  let tailFade = pow(max(0.0, 1.0 - normTrail), 1.35);

  let mode = i32(round(uniforms.paletteParams.x));
  let isDeep = input.vDepthFlag > 0.5;
  let spd = clamp(input.vSpeedNorm, 0.0, 1.0);

  var rgb : vec3<f32>;
  if (mode == 0) {
    // NASA Perpetual Ocean 2 Beauty palette: luminous ice-white surface jets, glowing cyan-cobalt deep currents
    if (isDeep) {
      rgb = mix(vec3<f32>(0.10, 0.52, 0.92), vec3<f32>(0.36, 0.90, 1.00), sqrt(spd));
    } else {
      rgb = mix(vec3<f32>(0.68, 0.86, 0.98), vec3<f32>(1.00, 0.98, 0.94), sqrt(spd));
    }
  } else if (mode == 1) {
    // AMOC Warm/Cold palette: warm amber-coral surface conveyor over deep electric-cyan NADW
    if (isDeep) {
      rgb = mix(vec3<f32>(0.08, 0.48, 0.95), vec3<f32>(0.24, 0.92, 1.00), sqrt(spd));
    } else {
      rgb = mix(vec3<f32>(0.96, 0.52, 0.22), vec3<f32>(1.00, 0.88, 0.48), sqrt(spd));
    }
  } else if (mode == 2) {
    rgb = paletteTemperature(input.vTempNorm);
  } else if (mode == 3) {
    rgb = paletteSalinity(input.vSalNorm);
  } else {
    rgb = paletteSpeed(spd);
  }

  // Subtle luminous head highlight
  rgb = mix(rgb, vec3<f32>(1.0, 1.0, 1.0), headGlow * 0.35);

  let speedAlpha = 0.42 + 0.58 * sqrt(spd);
  let depthAlpha = select(1.0, 0.84, isDeep);
  let alpha = clamp(edgeAA * tailFade * input.vAlive * speedAlpha * depthAlpha * uniforms.paletteParams.y, 0.0, 0.96);
  if (alpha < 0.015) { discard; }

  fragmentOutputs.color = vec4<f32>(rgb, alpha);
}
`,Pe=`gmocParticleCompute`,Fe=!1;function Ie(e){Fe||(Fe=!0,y.ShadersStoreWGSL[`${Pe}ComputeShader`]=je);let t=e?`gmocRibbonWGSLPanini`:`gmocRibbonWGSL`;return y.ShadersStoreWGSL[`${t}VertexShader`]=Me(e),y.ShadersStoreWGSL[`${t}FragmentShader`]=Ne,t}function Le(e,t,n,r,i,a){let o=[],s=[];for(let e=0;e<n;e++)if(o.push(e,-1,0),o.push(e,1,0),e<n-1){let t=e*2,n=t+1,r=t+2,i=t+3;s.push(t,n,r,n,i,r)}let c=new C(e,t),l=new S;return l.positions=o,l.indices=s,l.applyToMesh(c,!1),c.forcedInstanceCount=r,c.alwaysSelectAsActiveMesh=!0,c.isPickable=!1,c.doNotSyncBoundingInfo=!0,c.layerMask=a,i&&(c.parent=i),c}function Re(e){let t=Ie(e.paniniVertexWgsl),{scene:n,atlas:r,particleCount:o,trailVertices:s,parent:c,layerMask:l}=e,u=n.getEngine(),d=new Float32Array(o*4);for(let e=0;e<o;e++)d[e*4]=0,d[e*4+1]=0,d[e*4+2]=e&1,d[e*4+3]=e*2654435761&16777215;let f=new Float32Array(o*s*4);for(let e=0;e<o*s;e++)f[e*4+2]=-1;let p=new F(u,d.byteLength,M.BUFFER_CREATIONFLAG_STORAGE|M.BUFFER_CREATIONFLAG_READWRITE,`gmoc-particle-meta`);p.update(d);let m=new F(u,f.byteLength,M.BUFFER_CREATIONFLAG_STORAGE|M.BUFFER_CREATIONFLAG_READWRITE,`gmoc-trail-ring`);m.update(f);let h=new b(u,void 0,!0,`gmoc-sim-params`);h.addUniform(`counts`,4),h.addUniform(`stepInfo`,4),h.addUniform(`atlasInfo`,4),h.addUniform(`spawnGeo`,4),h.addUniform(`spawnCone`,4),h.addUniform(`flags`,4),h.create();let g=new v;g.setParameters(M.TEXTURE_CLAMP_ADDRESSMODE,M.TEXTURE_CLAMP_ADDRESSMODE,M.TEXTURE_CLAMP_ADDRESSMODE,void 0,M.TEXTURE_BILINEAR_SAMPLINGMODE);let _=new v;_.setParameters(M.TEXTURE_CLAMP_ADDRESSMODE,M.TEXTURE_CLAMP_ADDRESSMODE,M.TEXTURE_CLAMP_ADDRESSMODE,void 0,M.TEXTURE_NEAREST_SAMPLINGMODE);let y=new L(`gmoc-particle-compute`,u,{compute:Pe},{bindingsMapping:{params:{group:0,binding:0},particleMeta:{group:0,binding:1},trailRing:{group:0,binding:2},linearSampler:{group:0,binding:3},nearestSampler:{group:0,binding:4},atlasS0:{group:0,binding:5},pageTableS0:{group:0,binding:6},atlasS1:{group:0,binding:7},pageTableS1:{group:0,binding:8},atlasD0:{group:0,binding:9},pageTableD0:{group:0,binding:10},atlasD1:{group:0,binding:11},pageTableD1:{group:0,binding:12}}});y.setUniformBuffer(`params`,h),y.setStorageBuffer(`particleMeta`,p),y.setStorageBuffer(`trailRing`,m),y.setTextureSampler(`linearSampler`,g),y.setTextureSampler(`nearestSampler`,_),y.setTexture(`atlasS0`,r.getSlot(0).atlas,!1),y.setTexture(`pageTableS0`,r.getSlot(0).pageTable,!1),y.setTexture(`atlasS1`,r.getSlot(1).atlas,!1),y.setTexture(`pageTableS1`,r.getSlot(1).pageTable,!1),y.setTexture(`atlasD0`,r.getSlot(2).atlas,!1),y.setTexture(`pageTableD0`,r.getSlot(2).pageTable,!1),y.setTexture(`atlasD1`,r.getSlot(3).atlas,!1),y.setTexture(`pageTableD1`,r.getSlot(3).pageTable,!1);let x=new T(`gmoc-ribbon-wgsl-mat`,n,{vertex:t,fragment:t},{shaderLanguage:E.WGSL,attributes:[`position`],uniforms:[`viewProjRTE`,`fossPaniniShape`,`fossPaniniPlane`,`camEcefHi`,`camEcefLo`,`ribbonGeom`,`ribbonStyle`,`paletteParams`],storageBuffers:[`trailRing`,`particleMeta`],needAlphaBlending:!0,needAlphaTesting:!1});x.backFaceCulling=!1,x.depthFunction=u.useReverseDepthBuffer?M.GEQUAL:M.LEQUAL,x.disableDepthWrite=!0,x.alphaMode=M.ALPHA_COMBINE,x.setStorageBuffer(`trailRing`,m),x.setStorageBuffer(`particleMeta`,p);let S=Le(`gmoc-ribbons-webgpu`,n,s,o,c,l);S.material=x;let C=new i,w=new i,D=new a,O=new a,k=new a,A=new a,j=new a,N=0,P=1,I=!0,R=!1,z=Math.ceil(o/64);return{backend:`webgpu`,particleCount:o,trailVertices:s,setVisible(e){R||(S.isVisible=e,S.setEnabled(e))},resetParticles(){I=!0},stepAndUpdate(e){if(!R){if(e.advect||I){let t=N;N=(N+1)%s,P=P+1&2147483647,h.updateFloat4(`counts`,o,s,N,t),h.updateFloat4(`stepInfo`,e.dtSimSeconds,e.timeFrac,+!!e.dualDepth,P),h.updateFloat4(`atlasInfo`,e.shallowVMax,e.deepVMax,1/r.slotsPerSide,+!!I),h.updateFloat4(`spawnGeo`,e.visibleBounds.lonMinRad,e.visibleBounds.lonMaxRad,e.visibleBounds.latMinRad,e.visibleBounds.latMaxRad),h.updateFloat4(`spawnCone`,e.visibleBounds.centerDir[0],e.visibleBounds.centerDir[1],e.visibleBounds.centerDir[2],Math.cos(Math.min(Math.PI,e.visibleBounds.coneHalfAngleRad*1.15))),h.updateFloat4(`flags`,+!!e.visibleBounds.globalWrap,e.advectScale,+!!e.advect,0),h.update(),y.isReady()&&(y.dispatch(z,1,1),I=!1)}C.set(e.camEcefHi[0],e.camEcefHi[1],e.camEcefHi[2]),w.set(e.camEcefLo[0],e.camEcefLo[1],e.camEcefLo[2]),D.set(s,N,e.shallowAltOffsetM,e.deepAltOffsetM),O.set(e.viewportWidthPx,e.viewportHeightPx,e.ribbonWidthPx,e.trailLengthScale),k.set(e.colorModeIndex,e.opacity,e.trailLengthScale,+!!e.dualDepth),A.set(e.paniniShape[0],e.paniniShape[1],e.paniniShape[2],e.paniniShape[3]),j.set(e.paniniPlane[0],e.paniniPlane[1],e.paniniPlane[2],e.paniniPlane[3]),x.setMatrix(`viewProjRTE`,e.viewProjRTE),x.setVector4(`fossPaniniShape`,A),x.setVector4(`fossPaniniPlane`,j),x.setVector3(`camEcefHi`,C),x.setVector3(`camEcefLo`,w),x.setVector4(`ribbonGeom`,D),x.setVector4(`ribbonStyle`,O),x.setVector4(`paletteParams`,k)}},dispose(){R||(R=!0,S.dispose(!1,!1),x.dispose(!0,!1),p.dispose(),m.dispose(),h.dispose())}}}var ze=`
precision highp float;
attribute vec2 position;
varying vec2 vUV;
void main(void) {
  vUV = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,Be=`
precision highp float;
precision highp sampler2D;

varying vec2 vUV;

uniform sampler2D prevHeadTex;
uniform sampler2D atlasS0;
uniform sampler2D pageTableS0;
uniform sampler2D atlasS1;
uniform sampler2D pageTableS1;
uniform sampler2D atlasD0;
uniform sampler2D pageTableD0;
uniform sampler2D atlasD1;
uniform sampler2D pageTableD1;

// x: rowWidth, y: numBands, z: particleCount, w: frameCounter
uniform vec4 uGrid;
// x: dtSim, y: timeFrac, z: dualDepth, w: resetAll
uniform vec4 uStep;
// x: shallowVMax, y: deepVMax, z: invAtlasSlots, w: advectScale
uniform vec4 uAtlas;
// x: lonMinRad, y: lonMaxRad, z: latMinRad, w: latMaxRad
uniform vec4 uSpawnGeo;
// xyz: visible centerDir, w: cosConeHalfAngle
uniform vec4 uSpawnCone;
// x: globalWrap, y: advectActive, z: 0, w: 0
uniform vec4 uFlags;

const float PI = 3.14159265359;
const float TWO_PI = 6.28318530718;
const float HALF_PI = 1.57079632679;
const float INV_PI = 0.31830988618;
const float INV_TWO_PI = 0.15915494309;
const float R_EARTH = 6378137.0;

float hash11(float p) {
  vec3 p3 = fract(vec3(p) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float wrapLon(float lon) {
  if (lon > PI) lon -= TWO_PI;
  if (lon < -PI) lon += TWO_PI;
  return lon;
}

float clampLat(float lat) {
  return clamp(lat, -1.46, 1.46);
}

// Sample one (atlas, pageTable) pair with explicit LOD 0 (no cross-particle quad derivatives)
// and an exact nearest-texel land mask check so bilinear filtering never bleeds wet alpha onto land.
#define SAMPLE_SLOT_MACRO(LON_RAD, LAT_RAD, ATLAS_TEX, PT_TEX, VMAX, INV_SLOTS, OUT_VEC) {   float _gU = fract(((LON_RAD) + PI) * INV_TWO_PI);   float _gV = clamp((HALF_PI - (LAT_RAD)) * INV_PI, 0.0002, 0.9998);   vec4 _pt = textureLod(PT_TEX, vec2(_gU, _gV), 0.0);   if (_pt.a < 0.5) {     OUT_VEC = vec4(0.0, 0.0, 0.0, -1.0);   } else {     float _slotX = floor(_pt.r * 255.0 + 0.5);     float _slotY = floor(_pt.g * 255.0 + 0.5);     float _zRes = floor(_pt.b * 255.0 + 0.5);     float _tilesY = exp2(_zRes);     float _tilesX = 2.0 * _tilesY;     float _fx = fract(_gU * _tilesX);     float _fy = fract(_gV * _tilesY);     vec2 _localUV = (vec2(1.0) + vec2(_fx, _fy) * 62.0) * (1.0 / 64.0);     vec2 _atlasUV = (vec2(_slotX, _slotY) + _localUV) * (INV_SLOTS);     ivec2 _atlasSize = textureSize(ATLAS_TEX, 0);     ivec2 _nearestPx = clamp(ivec2(floor(_atlasUV * vec2(_atlasSize))), ivec2(0), _atlasSize - ivec2(1));     vec4 _nearestRaw = texelFetch(ATLAS_TEX, _nearestPx, 0);     if (_nearestRaw.a <= (0.5 / 255.0)) {       OUT_VEC = vec4(0.0, 0.0, 0.0, 0.0);     } else {       vec4 _raw = textureLod(ATLAS_TEX, _atlasUV, 0.0);       vec4 _use = (_raw.a > _nearestRaw.a * 0.75) ? _raw : _nearestRaw;       vec2 _s = (_use.rg * 255.0 - vec2(128.0)) * (1.0 / 127.0);       vec2 _vel = sign(_s) * _s * _s * (VMAX);       float _salNorm = max(0.004, (_use.a * 255.0 - 1.0) * (1.0 / 254.0));       OUT_VEC = vec4(_vel.x, _vel.y, _use.b, _salNorm);     }   } }

vec4 sampleOcean(float lonRad, float latRad, bool isDeep) {
  float invSlots = uAtlas.z;
  float fracT = uStep.y;
  vec4 s0;
  vec4 s1;
  if (isDeep) {
    SAMPLE_SLOT_MACRO(lonRad, latRad, atlasD0, pageTableD0, uAtlas.y, invSlots, s0);
    SAMPLE_SLOT_MACRO(lonRad, latRad, atlasD1, pageTableD1, uAtlas.y, invSlots, s1);
  } else {
    SAMPLE_SLOT_MACRO(lonRad, latRad, atlasS0, pageTableS0, uAtlas.x, invSlots, s0);
    SAMPLE_SLOT_MACRO(lonRad, latRad, atlasS1, pageTableS1, uAtlas.x, invSlots, s1);
  }
  if (s0.w < 0.0) return s1;
  if (s1.w < 0.0) return s0;
  if (s0.w <= 0.0 && s1.w <= 0.0) return vec4(0.0, 0.0, 0.0, 0.0);
  if (s0.w <= 0.0) return s1;
  if (s1.w <= 0.0) return s0;
  return mix(s0, s1, fracT);
}

bool inVisibleCone(float lonRad, float latRad) {
  if (uFlags.x > 0.5) {
    return latRad >= uSpawnGeo.z && latRad <= uSpawnGeo.w;
  }
  float cl = cos(latRad);
  vec3 p = vec3(cl * cos(lonRad), cl * sin(lonRad), sin(latRad));
  return dot(p, uSpawnCone.xyz) >= uSpawnCone.w;
}

float packTempSal(float tempNorm, float salNorm) {
  float tByte = floor(clamp(tempNorm, 0.0, 1.0) * 255.0);
  float sFrac = clamp(salNorm, 0.0, 0.996);
  // Add +1.0 so packed values are strictly >= 1.0; negative values mark exact respawn births.
  return 1.0 + tByte + sFrac;
}

void main(void) {
  float px = floor(vUV.x * uGrid.x);
  float py = floor(vUV.y * uGrid.y);
  float pIdx = py * uGrid.x + px;
  if (pIdx >= uGrid.z) {
    gl_FragColor = vec4(0.0, 0.0, -1.0, 0.0);
    return;
  }

  bool isDeep = (uStep.z > 0.5) && (mod(pIdx, 2.0) > 0.5);
  float vMax = isDeep ? uAtlas.y : uAtlas.x;
  vec4 prev = texture2D(prevHeadTex, vUV);

  float maxAge = 60.0 + floor(hash11(pIdx * 0.731 + 17.0) * 90.0);
  float ageOffset = floor(hash11(pIdx * 1.193 + 53.0) * maxAge);
  float age = mod(uGrid.w + ageOffset, maxAge);

  bool needsRespawn = (uStep.w > 0.5) || (prev.z <= 0.0) || (age < 0.5) || !inVisibleCone(prev.x, prev.y);

  if (!needsRespawn) {
    float deepBoost = isDeep ? 3.2 : 1.0;
    float dtSim = uStep.x * uAtlas.w * deepBoost;
    vec4 s1 = sampleOcean(prev.x, prev.y, isDeep);
    if (s1.w > 0.0 && length(s1.xy) >= 0.002) {
      float dLat1 = (s1.y / R_EARTH) * dtSim;
      float dLon1 = (s1.x / (R_EARTH * max(cos(prev.y), 0.087))) * dtSim;
      float midLon = wrapLon(prev.x + 0.5 * dLon1);
      float midLat = clampLat(prev.y + 0.5 * dLat1);
      vec4 s2 = sampleOcean(midLon, midLat, isDeep);
      if (s2.w > 0.0) {
        float lonNew = wrapLon(prev.x + (s2.x / (R_EARTH * max(cos(midLat), 0.087))) * dtSim);
        float latNew = clampLat(prev.y + (s2.y / R_EARTH) * dtSim);
        vec4 sCheck = sampleOcean(lonNew, latNew, isDeep);
        if (sCheck.w > 0.0) {
          float speedNorm = clamp(length(s2.xy) / max(0.05, vMax), 0.001, 1.0);
          gl_FragColor = vec4(lonNew, latNew, speedNorm, packTempSal(s2.z, s2.w));
          return;
        }
      }
    }
  }

  // Viewport-aware wet-ocean respawn (up to 6 probes)
  float sinLatMin = sin(uSpawnGeo.z);
  float sinLatMax = sin(uSpawnGeo.w);
  float lonMin = uSpawnGeo.x;
  float lonSpan = uSpawnGeo.y - uSpawnGeo.x;
  float seedBase = pIdx * 0.371 + uGrid.w * 1.913;

  for (int attempt = 0; attempt < 6; attempt++) {
    float fa = float(attempt);
    float u1 = hash11(seedBase + fa * 13.7 + 1.0);
    float u2 = hash11(seedBase + fa * 29.3 + 7.0);
    float candLon = wrapLon(lonMin + u1 * lonSpan);
    float candLat = clampLat(asin(clamp(mix(sinLatMin, sinLatMax, u2), -0.994, 0.994)));
    vec4 probe = sampleOcean(candLon, candLat, isDeep);
    if (probe.w > 0.0 && length(probe.xy) >= 0.002) {
      float speedNorm = clamp(length(probe.xy) / max(0.05, vMax), 0.001, 1.0);
      // Negative w marks this exact frame as a respawn birth so older ring slots never connect across it!
      gl_FragColor = vec4(candLon, candLat, speedNorm, -packTempSal(probe.z, probe.w));
      return;
    }
  }

  gl_FragColor = vec4(0.0, 0.0, -1.0, 0.0);
}
`,Ve=`
precision highp float;
precision highp sampler2D;
varying vec2 vUV;
uniform sampler2D srcTex;
void main(void) {
  gl_FragColor = texture2D(srcTex, vUV);
}
`;function He(e=xe){return`
precision highp float;
precision highp sampler2D;

attribute vec3 position;

varying float vSide;
varying float vTrailFrac;
varying float vSpeedNorm;
varying float vDepthFlag;
varying float vTempNorm;
varying float vSalNorm;
varying float vAlive;

uniform sampler2D trailRingTex;
uniform mat4 viewProjRTE;
uniform vec4 fossPaniniShape;
uniform vec4 fossPaniniPlane;
uniform vec3 camEcefHi;
uniform vec3 camEcefLo;
// x: trailLen (K), y: headIdx, z: shallowAltOffsetM, w: deepAltOffsetM
uniform vec4 ribbonGeom;
// x: viewportWidthPx, y: viewportHeightPx, z: baseWidthPx, w: trailLengthScale
uniform vec4 ribbonStyle;
// x: rowWidth, y: numBands, z: dualDepth, w: frameCounter
uniform vec4 ringLayout;

const float WGS84_A = 6378137.0;
const float WGS84_E2 = 0.00669437999;

${e}

float hash11(float p) {
  vec3 p3 = fract(vec3(p) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec4 fetchRing(int px, int band, int ringSlot, int numBands) {
  int y = ringSlot * numBands + band;
  #ifdef WEBGL2
    return texelFetch(trailRingTex, ivec2(px, y), 0);
  #else
    float u = (float(px) + 0.5) / ringLayout.x;
    float v = (float(y) + 0.5) / (ringLayout.y * ribbonGeom.x);
    return texture2D(trailRingTex, vec2(u, v));
  #endif
}

vec3 geodeticToEcefRel(float lonRad, float latRad, float altM) {
  float sinLat = sin(latRad);
  float cosLat = cos(latRad);
  float sinLon = sin(lonRad);
  float cosLon = cos(lonRad);
  float n = WGS84_A / sqrt(max(0.5, 1.0 - WGS84_E2 * sinLat * sinLat));
  float x = (n + altM) * cosLat * cosLon;
  float y = (n + altM) * cosLat * sinLon;
  float z = (n * (1.0 - WGS84_E2) + altM) * sinLat;
  return (vec3(x, y, z) - camEcefHi) - camEcefLo;
}

void main(void) {
  int pIdx = gl_InstanceID;
  int rowWidth = int(ringLayout.x + 0.5);
  int numBands = int(ringLayout.y + 0.5);
  int K = int(ribbonGeom.x + 0.5);
  int headIdx = int(ribbonGeom.y + 0.5);

  int px = pIdx - (pIdx / rowWidth) * rowWidth;
  int band = pIdx / rowWidth;

  int stepRaw = int(position.x + 0.5);
  float side = position.y;
  int maxStep = max(1, K - 1);
  float trailFrac = float(stepRaw) / float(maxStep);

  bool isDeep = (ringLayout.z > 0.5) && ((pIdx & 1) == 1);
  float depthFlag = isDeep ? 1.0 : 0.0;

  // Deterministic smooth lifetime fade matching advectRow.glsl
  float fIdx = float(pIdx);
  float maxAge = 60.0 + floor(hash11(fIdx * 0.731 + 17.0) * 90.0);
  float ageOffset = floor(hash11(fIdx * 1.193 + 53.0) * maxAge);
  float age = mod(ringLayout.w + ageOffset, maxAge);
  float lifeFrac = clamp(age / maxAge, 0.0, 1.0);
  float lifeFade = smoothstep(0.0, 0.14, lifeFrac) * (1.0 - smoothstep(0.84, 1.0, lifeFrac));

  // Walk from head to stepRaw (<= 12 cached fetches) to break cleanly on any respawn birth (w < 0) or antimeridian wrap
  bool collapsed = (trailFrac > clamp(ribbonStyle.w, 0.25, 1.0));
  vec4 headSample = fetchRing(px, band, headIdx, numBands);
  if (headSample.z <= 0.0) collapsed = true;

  vec4 cur = headSample;
  vec4 prev = headSample;
  int validStep = stepRaw;
  if (!collapsed) {
    vec4 walkerPrev = headSample;
    for (int s = 1; s < 16; s++) {
      if (s > stepRaw) break;
      // If walkerPrev was marked as a respawn birth (w < 0), older ring slots belong to the previous trajectory -> break!
      if (walkerPrev.w < 0.0) {
        collapsed = true;
        break;
      }
      int slot = headIdx - s;
      if (slot < 0) slot += K;
      vec4 sampleS = fetchRing(px, band, slot, numBands);
      if (
        sampleS.z <= 0.0 ||
        abs(sampleS.x - walkerPrev.x) > 0.35 ||
        abs(sampleS.y - walkerPrev.y) > 0.22
      ) {
        collapsed = true;
        break;
      }
      prev = walkerPrev;
      cur = sampleS;
      walkerPrev = sampleS;
      validStep = s;
    }
  }

  if (collapsed) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vSide = side;
    vTrailFrac = trailFrac;
    vSpeedNorm = 0.0;
    vDepthFlag = depthFlag;
    vTempNorm = 0.0;
    vSalNorm = 0.0;
    vAlive = 0.0;
    return;
  }

  int nextStep = min(maxStep, validStep + 1);
  int nextSlot = headIdx - nextStep;
  if (nextSlot < 0) nextSlot += K;
  vec4 next = fetchRing(px, band, nextSlot, numBands);
  if (cur.w < 0.0 || next.z <= 0.0 || abs(next.x - cur.x) > 0.35 || abs(next.y - cur.y) > 0.22) {
    next = cur;
  }

  float altM = isDeep ? ribbonGeom.w : ribbonGeom.z;
  vec3 pCur = geodeticToEcefRel(cur.x, cur.y, altM);
  vec3 pPrev = geodeticToEcefRel(prev.x, prev.y, altM);
  vec3 pNext = geodeticToEcefRel(next.x, next.y, altM);

  vec4 clipCur = fossPanini(viewProjRTE * vec4(pCur, 1.0), fossPaniniShape, fossPaniniPlane);
  vec4 clipPrev = fossPanini(viewProjRTE * vec4(pPrev, 1.0), fossPaniniShape, fossPaniniPlane);
  vec4 clipNext = fossPanini(viewProjRTE * vec4(pNext, 1.0), fossPaniniShape, fossPaniniPlane);

  if (clipCur.w <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlive = 0.0;
    return;
  }

  vec2 ndcCur = clipCur.xy / clipCur.w;
  vec2 ndcPrev = clipPrev.xy / max(0.001, clipPrev.w);
  vec2 ndcNext = clipNext.xy / max(0.001, clipNext.w);

  vec2 vp = max(vec2(1.0), ribbonStyle.xy);
  vec2 dirPx = (ndcPrev - ndcNext) * vp * 0.5;
  float dirLen = length(dirPx);
  if (dirLen < 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlive = 0.0;
    return;
  }
  dirPx /= dirLen;
  vec2 perpPx = vec2(-dirPx.y, dirPx.x);

  float headTaper = smoothstep(0.0, 0.14, trailFrac);
  float tailTaper = pow(max(0.0, 1.0 - trailFrac / max(0.25, ribbonStyle.w)), 0.75);
  float speedBoost = 0.65 + 0.85 * sqrt(clamp(cur.z, 0.0, 1.0));
  float depthWidth = isDeep ? 0.88 : 1.0;
  float halfWidthPx = ribbonStyle.z * speedBoost * depthWidth * (0.35 + 0.65 * headTaper) * tailTaper;

  vec2 offsetNdc = (perpPx * side * halfWidthPx * 2.0) / vp;
  gl_Position = vec4(
    clipCur.x + offsetNdc.x * clipCur.w,
    clipCur.y + offsetNdc.y * clipCur.w,
    clipCur.z,
    clipCur.w
  );

  float packedTS = max(0.0, abs(cur.w) - 1.0);
  vSide = side;
  vTrailFrac = trailFrac;
  vSpeedNorm = cur.z;
  vDepthFlag = depthFlag;
  vTempNorm = clamp(floor(packedTS) * (1.0 / 255.0), 0.0, 1.0);
  vSalNorm = clamp(fract(packedTS), 0.0, 1.0);
  vAlive = lifeFade;
}
`}He();var Ue=`
precision highp float;

varying float vSide;
varying float vTrailFrac;
varying float vSpeedNorm;
varying float vDepthFlag;
varying float vTempNorm;
varying float vSalNorm;
varying float vAlive;

uniform vec4 paletteParams;

vec3 paletteTemperature(float t) {
  vec3 c0 = vec3(0.15, 0.42, 0.92);
  vec3 c1 = vec3(0.12, 0.80, 0.88);
  vec3 c2 = vec3(0.96, 0.88, 0.46);
  vec3 c3 = vec3(0.98, 0.44, 0.18);
  if (t < 0.35) return mix(c0, c1, t / 0.35);
  if (t < 0.68) return mix(c1, c2, (t - 0.35) / 0.33);
  return mix(c2, c3, (t - 0.68) / 0.32);
}

vec3 paletteSalinity(float s) {
  vec3 c0 = vec3(0.14, 0.56, 0.82);
  vec3 c1 = vec3(0.42, 0.86, 0.78);
  vec3 c2 = vec3(0.95, 0.78, 0.38);
  vec3 c3 = vec3(0.96, 0.38, 0.52);
  if (s < 0.4) return mix(c0, c1, s / 0.4);
  if (s < 0.75) return mix(c1, c2, (s - 0.4) / 0.35);
  return mix(c2, c3, (s - 0.75) / 0.25);
}

vec3 paletteSpeed(float v) {
  float sv = sqrt(clamp(v, 0.0, 1.0));
  vec3 c0 = vec3(0.14, 0.36, 0.72);
  vec3 c1 = vec3(0.18, 0.82, 0.94);
  vec3 c2 = vec3(0.98, 0.96, 0.84);
  if (sv < 0.55) return mix(c0, c1, sv / 0.55);
  return mix(c1, c2, (sv - 0.55) / 0.45);
}

void main(void) {
  if (vAlive <= 0.01) discard;

  float edgeDist = abs(vSide);
  float edgeAA = 1.0 - smoothstep(0.55, 1.0, edgeDist);
  float normTrail = clamp(vTrailFrac / max(0.25, paletteParams.z), 0.0, 1.0);
  float headGlow = exp(-normTrail * 5.0);
  float tailFade = pow(max(0.0, 1.0 - normTrail), 1.35);

  int mode = int(paletteParams.x + 0.5);
  bool isDeep = vDepthFlag > 0.5;
  float spd = clamp(vSpeedNorm, 0.0, 1.0);

  vec3 rgb;
  if (mode == 0) {
    rgb = isDeep
      ? mix(vec3(0.10, 0.52, 0.92), vec3(0.36, 0.90, 1.00), sqrt(spd))
      : mix(vec3(0.68, 0.86, 0.98), vec3(1.00, 0.98, 0.94), sqrt(spd));
  } else if (mode == 1) {
    rgb = isDeep
      ? mix(vec3(0.08, 0.48, 0.95), vec3(0.24, 0.92, 1.00), sqrt(spd))
      : mix(vec3(0.96, 0.52, 0.22), vec3(1.00, 0.88, 0.48), sqrt(spd));
  } else if (mode == 2) {
    rgb = paletteTemperature(vTempNorm);
  } else if (mode == 3) {
    rgb = paletteSalinity(vSalNorm);
  } else {
    rgb = paletteSpeed(spd);
  }

  rgb = mix(rgb, vec3(1.0), headGlow * 0.35);
  float speedAlpha = 0.42 + 0.58 * sqrt(spd);
  float depthAlpha = isDeep ? 0.84 : 1.0;
  float alpha = clamp(edgeAA * tailFade * vAlive * speedAlpha * depthAlpha * paletteParams.y, 0.0, 0.96);
  if (alpha < 0.015) discard;

  gl_FragColor = vec4(rgb, alpha);
}
`,We=`gmocAdvectGL2`,Ge=`gmocBlitGL2`,Ke=!1;function qe(e){Ke||(Ke=!0,y.ShadersStore[`${We}VertexShader`]=ze,y.ShadersStore[`${We}FragmentShader`]=Be,y.ShadersStore[`${Ge}VertexShader`]=ze,y.ShadersStore[`${Ge}FragmentShader`]=Ve);let t=e?`gmocRibbonGL2Panini`:`gmocRibbonGL2`;return y.ShadersStore[`${t}VertexShader`]=He(e),y.ShadersStore[`${t}FragmentShader`]=Ue,t}function Je(e){let t=qe(e.paniniVertexGlsl),{scene:n,atlas:r,particleCount:o,trailVertices:s,parent:c,layerMask:l}=e,u=n.getEngine(),d=u.getCaps(),f=Math.min(4096,d.maxTextureSize||2048),p=Math.min(2048,f),m=Math.max(1,Math.ceil(o/p)),h=m*s,g=d.textureFloatRender?M.TEXTURETYPE_FLOAT:d.textureHalfFloatRender?M.TEXTURETYPE_HALF_FLOAT:M.TEXTURETYPE_UNSIGNED_BYTE,_={format:M.TEXTUREFORMAT_RGBA,type:g,generateMipMaps:!1,samplingMode:w.NEAREST_SAMPLINGMODE,generateDepthBuffer:!1,generateStencilBuffer:!1},v=u.createRenderTargetTexture({width:p,height:m},_),y=u.createRenderTargetTexture({width:p,height:m},_),b=u.createRenderTargetTexture({width:p,height:h},_);v.texture&&(v.texture.label=`gmoc-gl2-head-a`),y.texture&&(y.texture.label=`gmoc-gl2-head-b`),b.texture&&(b.texture.label=`gmoc-gl2-trail-ring`);let S=new w(null,n,!0,!1,w.NEAREST_SAMPLINGMODE);S.name=`gmoc-gl2-trail-ring-sampler`,S._texture=b.texture,S.wrapU=w.CLAMP_ADDRESSMODE,S.wrapV=w.CLAMP_ADDRESSMODE;let C=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),E=new x(u,C,`position`,!1,!1,2,!1),D={position:E},O=u.createEffect({vertex:We,fragment:We},{attributes:[`position`],uniformsNames:[`uGrid`,`uStep`,`uAtlas`,`uSpawnGeo`,`uSpawnCone`,`uFlags`],samplers:[`prevHeadTex`,`atlasS0`,`pageTableS0`,`atlasS1`,`pageTableS1`,`atlasD0`,`pageTableD0`,`atlasD1`,`pageTableD1`],defines:``},u),k=u.createEffect({vertex:Ge,fragment:Ge},{attributes:[`position`],uniformsNames:[],samplers:[`srcTex`],defines:``},u),A=new T(`gmoc-ribbon-gl2-mat`,n,{vertex:t,fragment:t},{attributes:[`position`],uniforms:[`viewProjRTE`,`fossPaniniShape`,`fossPaniniPlane`,`camEcefHi`,`camEcefLo`,`ribbonGeom`,`ribbonStyle`,`ringLayout`,`paletteParams`],samplers:[`trailRingTex`],defines:[`#define WEBGL2`],needAlphaBlending:!0,needAlphaTesting:!1});A.backFaceCulling=!1,A.depthFunction=u.useReverseDepthBuffer?M.GEQUAL:M.LEQUAL,A.disableDepthWrite=!0,A.alphaMode=M.ALPHA_COMBINE,A.setTexture(`trailRingTex`,S);let j=Le(`gmoc-ribbons-webgl2`,n,s,o,c,l);j.material=A;let N=new i,P=new i,F=new a,I=new a,L=new a,R=new a,z=new a,B=new a,V=0,H=1,U=!0,W=!1;function ee(e){if(!O.isReady()||!k.isReady())return;let t=u._gl;u.bindFramebuffer(y,0,p,m,!0),u.setState(!1),u.setDepthBuffer(!1),u.setDepthWrite(!1),u.setAlphaMode(M.ALPHA_DISABLE),u.enableEffect(O),O._bindTexture(`prevHeadTex`,v.texture),O.setTexture(`atlasS0`,r.getSlot(0).atlas),O.setTexture(`pageTableS0`,r.getSlot(0).pageTable),O.setTexture(`atlasS1`,r.getSlot(1).atlas),O.setTexture(`pageTableS1`,r.getSlot(1).pageTable),O.setTexture(`atlasD0`,r.getSlot(2).atlas),O.setTexture(`pageTableD0`,r.getSlot(2).pageTable),O.setTexture(`atlasD1`,r.getSlot(3).atlas),O.setTexture(`pageTableD1`,r.getSlot(3).pageTable),O.setFloat4(`uGrid`,p,m,o,H),O.setFloat4(`uStep`,e.dtSimSeconds,e.timeFrac,+!!e.dualDepth,+!!U),O.setFloat4(`uAtlas`,e.shallowVMax,e.deepVMax,1/r.slotsPerSide,e.advectScale),O.setFloat4(`uSpawnGeo`,e.visibleBounds.lonMinRad,e.visibleBounds.lonMaxRad,e.visibleBounds.latMinRad,e.visibleBounds.latMaxRad),O.setFloat4(`uSpawnCone`,e.visibleBounds.centerDir[0],e.visibleBounds.centerDir[1],e.visibleBounds.centerDir[2],Math.cos(Math.min(Math.PI,e.visibleBounds.coneHalfAngleRad*1.15))),O.setFloat4(`uFlags`,+!!e.visibleBounds.globalWrap,+!!e.advect,0,0),u.bindBuffers(D,null,O),u.drawArraysType(M.MATERIAL_TriangleFillMode,0,6),u.unBindFramebuffer(y,!0),u.bindFramebuffer(b,0,p,h,!1),u.enableEffect(k),k._bindTexture(`srcTex`,y.texture),u.bindBuffers(D,null,k);let n=U?0:V,i=U?s-1:V;t&&t.enable(t.SCISSOR_TEST);for(let e=n;e<=i;e++){let n=e*m;t&&(t.viewport(0,n,p,m),t.scissor(0,n,p,m)),u.drawArraysType(M.MATERIAL_TriangleFillMode,0,6)}t&&t.disable(t.SCISSOR_TEST),u.unBindFramebuffer(b,!0),u.setDepthBuffer(!0);let a=v;v=y,y=a,U=!1}return{backend:`webgl2`,particleCount:o,trailVertices:s,setVisible(e){W||(j.isVisible=e,j.setEnabled(e))},resetParticles(){U=!0},stepAndUpdate(e){W||((e.advect||U)&&(V=(V+1)%s,H=H+1&16777215,ee(e)),N.set(e.camEcefHi[0],e.camEcefHi[1],e.camEcefHi[2]),P.set(e.camEcefLo[0],e.camEcefLo[1],e.camEcefLo[2]),F.set(s,V,e.shallowAltOffsetM,e.deepAltOffsetM),I.set(e.viewportWidthPx,e.viewportHeightPx,e.ribbonWidthPx,e.trailLengthScale),L.set(p,m,+!!e.dualDepth,H),R.set(e.colorModeIndex,e.opacity,e.trailLengthScale,+!!e.dualDepth),z.set(e.paniniShape[0],e.paniniShape[1],e.paniniShape[2],e.paniniShape[3]),B.set(e.paniniPlane[0],e.paniniPlane[1],e.paniniPlane[2],e.paniniPlane[3]),A.setMatrix(`viewProjRTE`,e.viewProjRTE),A.setVector4(`fossPaniniShape`,z),A.setVector4(`fossPaniniPlane`,B),A.setVector3(`camEcefHi`,N),A.setVector3(`camEcefLo`,P),A.setVector4(`ribbonGeom`,F),A.setVector4(`ribbonStyle`,I),A.setVector4(`ringLayout`,L),A.setVector4(`paletteParams`,R))},dispose(){W||(W=!0,j.dispose(!1,!1),A.dispose(!0,!1),S._texture=null,S.dispose(),E.dispose(),v.dispose(),y.dispose(),b.dispose())}}}var Ye=6378137,Xe=.0066943799901413165;function Ze(e=xe){return`
precision highp float;
attribute vec3 position;
attribute vec4 color;
varying vec4 vColor;
uniform mat4 viewProjRTE;
uniform vec4 fossPaniniShape;
uniform vec4 fossPaniniPlane;
${e}
void main(void) {
  vColor = color;
  gl_Position = fossPanini(viewProjRTE * vec4(position, 1.0), fossPaniniShape, fossPaniniPlane);
}
`}var Qe=`
precision highp float;
varying vec4 vColor;
void main(void) {
  if (vColor.a < 0.02) discard;
  gl_FragColor = vColor;
}
`;function $e(e){let t=e?`gmocRibbonGL1Panini`:`gmocRibbonGL1`;return y.ShadersStore[`${t}VertexShader`]=Ze(e),y.ShadersStore[`${t}FragmentShader`]=Qe,t}function et(e,t,n,r,i){let a=e.getCpuTileSnapshot?.(t);if(!a||a.tiles.size===0)return null;let o=((n+Math.PI)/(Math.PI*2)%1+1)%1,s=Math.max(2e-4,Math.min(.9998,(Math.PI*.5-r)/Math.PI)),c=a.allocator.pageTableWidth,l=a.allocator.pageTableHeight,u=Math.min(c-1,Math.floor(o*c)),d=(Math.min(l-1,Math.floor(s*l))*c+u)*4;if(a.allocator.pageTableBytes[d+3]<128)return null;let f=a.allocator.pageTableBytes[d+2],p=V(f),m=H(f),h=o*p,g=s*m,_=Math.min(p-1,Math.floor(h)),v=Math.min(m-1,Math.floor(g)),y=h-_,b=g-v;for(let[,e]of a.tiles)break;let x=e.getActiveSlabs(),S=t===1||t===3?x.t1:x.t0,C=e=>{let t=e&255;return t=(t|t<<4)&3855,t=(t|t<<2)&13107,(t|t<<1)&21845},w=((S&4095)<<20|(f&15)<<16|(C(_)|C(v)<<1)&65535)>>>0,T=a.tiles.get(w);if(!T)return null;let E=ie(T,y,b,i,64,1);if(!E.isWet)return{u:0,v:0,tempNorm:0,salNorm:0,isWet:!1};let D=Math.max(0,Math.min(1,(E.tempC-i.tMin)/Math.max(1e-6,i.tMax-i.tMin))),O=Math.max(0,Math.min(1,(E.salinityPsu-i.sMin)/Math.max(1e-6,i.sMax-i.sMin)));return{u:E.u,v:E.v,tempNorm:D,salNorm:O,isWet:!0}}function tt(e){let t=$e(e.paniniVertexGlsl),{scene:n,stream:r,parent:i,layerMask:o}=e,s=Math.min(3072,e.particleCount),c=Math.min(8,e.trailVertices),l=2*c,u=s*l,d=new Float32Array(u*3),f=new Float32Array(u*4),p=new Uint32Array(s*(c-1)*6),m=0;for(let e=0;e<s;e++){let t=e*l;for(let e=0;e<c-1;e++){let n=t+e*2;p[m++]=n,p[m++]=n+1,p[m++]=n+2,p[m++]=n+1,p[m++]=n+3,p[m++]=n+2}}let h=new C(`gmoc-ribbons-webgl1`,n),g=new S;g.positions=d,g.colors=f,g.indices=p,g.applyToMesh(h,!0),h.alwaysSelectAsActiveMesh=!0,h.isPickable=!1,h.doNotSyncBoundingInfo=!0,h.layerMask=o,i&&(h.parent=i);let _=new T(`gmoc-ribbon-gl1-mat`,n,{vertex:t,fragment:t},{attributes:[`position`,`color`],uniforms:[`viewProjRTE`,`fossPaniniShape`,`fossPaniniPlane`],needAlphaBlending:!0,needAlphaTesting:!1});_.backFaceCulling=!1,_.depthFunction=n.getEngine().useReverseDepthBuffer?M.GEQUAL:M.LEQUAL,_.disableDepthWrite=!0,_.alphaMode=M.ALPHA_COMBINE,h.material=_;let v=new Float32Array(s*c),y=new Float32Array(s*c),b=new Float32Array(s*c).fill(-1),w=new Float32Array(s),E=new Float32Array(s),D=new a,O=new a,k=0,A=305419896,j=!0,N=!1,P=()=>(A=Math.imul(A,1664525)+1013904223>>>0,A/4294967296);function F(e,t,n,i){let a=Math.sin(t.visibleBounds.latMinRad),o=Math.sin(t.visibleBounds.latMaxRad),s=t.visibleBounds.lonMinRad,l=t.visibleBounds.lonMaxRad-s,u=n?2:0,d=e*c;for(let t=0;t<4;t++){let t=G(s+P()*l),n=Math.asin(Math.max(-.994,Math.min(.994,a+P()*(o-a)))),f=et(r,u,t,n,i);if(f&&f.isWet){let r=Math.min(1,Math.hypot(f.u,f.v)/Math.max(.05,i.vMax));for(let e=0;e<c;e++)v[d+e]=t,y[d+e]=n,b[d+e]=Math.max(.01,r);w[e]=0,E[e]=50+P()*80;return}}for(let e=0;e<c;e++)b[d+e]=-1;w[e]=0,E[e]=20}return{backend:`webgl1`,particleCount:s,trailVertices:c,setVisible(e){N||(h.isVisible=e,h.setEnabled(e))},resetParticles(){j=!0},stepAndUpdate(e){if(N)return;let t=r.getActiveSlabs(),n=t.shallow?{vMax:t.shallow.vMax,tMin:t.shallow.tRange.min,tMax:t.shallow.tRange.max,sMin:t.shallow.sRange.min,sMax:t.shallow.sRange.max}:{vMax:e.shallowVMax,tMin:-2,tMax:32,sMin:30,sMax:38},i=t.deep?{vMax:t.deep.vMax,tMin:t.deep.tRange.min,tMax:t.deep.tRange.max,sMin:t.deep.sRange.min,sMax:t.deep.sRange.max}:n;if(e.advect||j){let t=k;k=(k+1)%c;let a=e.dtSimSeconds*e.advectScale;for(let o=0;o<s;o++){let s=e.dualDepth&&(o&1)==1,l=s?i:n,u=s?2:0,d=o*c;if(j||b[d+t]<=0||w[o]>=E[o]){F(o,e,s,l);continue}let f=v[d+t],p=y[d+t],m=et(r,u,f,p,l);if(!m||!m.isWet){F(o,e,s,l);continue}let h=m.v/Ye*a,g=G(f+.5*(m.u/(Ye*Math.max(.087,Math.cos(p)))*a)),_=Math.max(-1.46,Math.min(1.46,p+.5*h)),x=et(r,u,g,_,l);!x||!x.isWet?F(o,e,s,l):(v[d+k]=G(f+x.u/(Ye*Math.max(.087,Math.cos(_)))*a),y[d+k]=Math.max(-1.46,Math.min(1.46,p+x.v/Ye*a)),b[d+k]=Math.min(1,Math.hypot(x.u,x.v)/Math.max(.05,l.vMax)),w[o]=w[o]+1)}j=!1}let a=e.camEcefHi[0]+e.camEcefLo[0],o=e.camEcefHi[1]+e.camEcefLo[1],u=e.camEcefHi[2]+e.camEcefLo[2],p=Math.max(1200,e.shallowAltOffsetM*1.4);for(let t=0;t<s;t++){let n=e.dualDepth&&(t&1)==1,r=n?e.deepAltOffsetM:e.shallowAltOffsetM,i=t*c,s=t*l,m=b[i+k]>0;for(let t=0;t<c;t++){let l=(k+c-t)%c,h=(k+c-Math.max(0,t-1))%c,g=v[i+l],_=y[i+l],x=b[i+l],S=Math.sin(_),C=Math.cos(_),w=Math.sin(g),T=Math.cos(g),E=Ye/Math.sqrt(Math.max(.5,1-Xe*S*S)),D=(E+r)*C*T-a,O=(E+r)*C*w-o,A=(E*.9933056200098587+r)*S-u,j=v[i+h],M=y[i+h],N=j-g,P=M-_,F=Math.hypot(N*C,P)||1,I=-P/F,L=N*C/F,R=m&&x>0?p*(1-t/c):0,z=-w,B=T,V=-S*T,H=-S*w,U=C,W=(I*z+L*V)*R,ee=(I*B+L*H)*R,G=L*U*R,K=s+t*2,q=K+1;d[K*3]=D-W,d[K*3+1]=O-ee,d[K*3+2]=A-G,d[q*3]=D+W,d[q*3+1]=O+ee,d[q*3+2]=A+G;let te=n?.2:.92,ne=n?.78:.95,re=m&&x>0?(1-t/c)*e.opacity*.85:0;f[K*4]=te,f[K*4+1]=ne,f[K*4+2]=1,f[K*4+3]=re,f[q*4]=te,f[q*4+1]=ne,f[q*4+2]=1,f[q*4+3]=re}}h.updateVerticesData(x.PositionKind,d),h.updateVerticesData(x.ColorKind,f),D.set(e.paniniShape[0],e.paniniShape[1],e.paniniShape[2],e.paniniShape[3]),O.set(e.paniniPlane[0],e.paniniPlane[1],e.paniniPlane[2],e.paniniPlane[3]),_.setMatrix(`viewProjRTE`,e.viewProjRTE),_.setVector4(`fossPaniniShape`,D),_.setVector4(`fossPaniniPlane`,O)},dispose(){N||(N=!0,h.dispose(!1,!1),_.dispose(!0,!1))}}}var nt=6378137,rt=268435455;function it(e){let t=e.getEngine();return t.isWebGPU?`webgpu`:(t.webGLVersion??2)>=2?`webgl2`:`webgl1`}function at(){return typeof navigator>`u`?!1:/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)}function ot(e,t,n){return e===`webgpu`?t===`low`?{count:16384,trailVertices:12}:t===`medium`?{count:32768,trailVertices:14}:t===`high`?{count:65536,trailVertices:16}:n?{count:24576,trailVertices:12}:{count:65536,trailVertices:16}:e===`webgl2`?t===`low`?{count:8192,trailVertices:10}:t===`medium`?{count:16384,trailVertices:12}:t===`high`?{count:32768,trailVertices:12}:n?{count:12288,trailVertices:10}:{count:32768,trailVertices:12}:t===`low`?{count:1024,trailVertices:6}:t===`high`?{count:3072,trailVertices:8}:{count:2048,trailVertices:8}}function st(e){switch(e){case`depth`:return 0;case`amoc`:return 1;case`temperature`:return 2;case`salinity`:return 3;case`speed`:return 4}}function ct(e){switch(e){case`slow`:return .5;case`normal`:return 1;case`fast`:return 2}}function lt(e){let t=Math.fround(e);return[t,e-t]}function ut(e){let{scene:t,requestRender:n}=e,r=e.parent??null,a=e.layerMask??rt,s=e.mobile??at(),c=it(t),l=e.profiler??null,u=e.panini??null,d={...oe(),...e.initialState},f=!1,p=!1,m=``,h=null,g=null,_=0,v=-1/0,y=0,b=null,x=null,S=null,C=null,w=d.density,T={lonMinRad:-Math.PI,lonMaxRad:Math.PI,latMinRad:-1.42,latMaxRad:1.42,globalWrap:!0,centerDir:[.8,-.5,.3],coneHalfAngleRad:Math.PI*.5},E=new i(0,0,-1),D=!1,O=new i,k=new i(0,0,1),A=new i(0,0,-1),j=new i,M=new i,N=new o,P=new o,F=new o;function I(){let t=!f&&d.enabled&&(d.playing||y>0);t!==p&&(p=t,e.onContinuousChange?.(t))}function L(){if(f||b)return;let i=s?8:16;b=be(t,{slotsPerSide:i}),x=_e({slotsPerSide:i,fetchFn:e.fetchFn,createWorker:e.createWorker,sink:{uploadAtlasTile(e,t,n,r,i){b?.uploadAtlasTile(e,t,n,r,i)},uploadPageTable(e,t,n,r){b?.uploadPageTable(e,t,n,r)},onTileArrived(){!f&&d.enabled&&(y=Math.max(y,d.playing?0:2),I(),n())}},onManifestLoaded(t){f||(v=-1/0,g=null,e.onManifestLoaded?.(t),S?.resetParticles(),y=Math.max(y,3),I(),n())},onInitialCoverage(){!f&&d.enabled&&(v=-1/0,n())},onError(t){g=t,e.onError?.(t)}}),C=Ae({scene:t,atlas:b,parent:r,layerMask:a,paniniVertexGlsl:u?.vertexGlsl,paniniVertexWgsl:u?.vertexWgsl}),R()}function R(){if(!b||!x)return;S?.dispose(),w=d.density;let e=ot(c,d.density,s);S=c===`webgpu`?Re({scene:t,atlas:b,particleCount:e.count,trailVertices:e.trailVertices,parent:r,layerMask:a,paniniVertexWgsl:u?.vertexWgsl}):c===`webgl2`?Je({scene:t,atlas:b,particleCount:e.count,trailVertices:e.trailVertices,parent:r,layerMask:a,paniniVertexGlsl:u?.vertexGlsl}):tt({scene:t,stream:x,particleCount:e.count,trailVertices:e.trailVertices,parent:r,layerMask:a,paniniVertexGlsl:u?.vertexGlsl}),S.setVisible(d.enabled),C?.setVisible(d.enabled&&d.scalarOverlay)}function z(){if(!d.enabled||f||(L(),!x||!d.dataUrl)||m===d.dataUrl&&(x.getManifest()||h))return;m=d.dataUrl;let t=x.loadManifest(d.dataUrl);h=t,t.catch(n=>{f||t!==h||(h=null,g=n instanceof Error?n.message:String(n),e.onError?.(g))})}function B(e,n,r,a,o){let s=e.getViewMatrix(),c=e.getProjectionMatrix();j.copyFrom(e.globalPosition??e.position),e.getDirectionToRef(t.useRightHandedSystem?A:k,O),O.normalize(),n?(n.invertToRef(N),i.TransformCoordinatesToRef(j,N,M),i.TransformNormalToRef(O,N,O),O.normalize(),n.multiplyToRef(s,P)):(M.copyFrom(j),P.copyFrom(s)),P.setTranslationFromFloats(0,0,0),P.multiplyToRef(c,F);let l=0;if(D&&r>1e-4){let e=Math.max(-1,Math.min(1,i.Dot(E,O)));l=Math.acos(e)/r}E.copyFrom(O),D=!0;let[u,d]=lt(M.x),[f,p]=lt(M.y),[m,h]=lt(M.z),g=Math.max(500,Math.hypot(M.x,M.y,M.z)-nt);return{snapshot:{eyeEcef:{x:M.x,y:M.y,z:M.z},forwardEcef:{x:O.x,y:O.y,z:O.z},viewProjectionRTE:F.m,fovYRad:e.fov||.8,viewportWidthCss:a,viewportHeightCss:o,angularVelocityRadPerSec:l},camEcefHi:[u,f,m],camEcefLo:[d,p,h],camAltM:g}}return d.enabled&&(z(),I()),{getState(){return d},setState(t){if(f)return;let r=d,i={...r,...t};d=i;let a=i.enabled!==r.enabled,o=i.mode!==r.mode||i.depthMeters!==r.depthMeters||i.deepDepthMeters!==r.deepDepthMeters,s=i.density!==r.density,c=i.dataUrl!==r.dataUrl;i.enabled?((a||i.timeIndex!==r.timeIndex)&&(v=-1/0),z(),s&&w!==i.density&&R(),S?.setVisible(!0),C?.setVisible(i.scalarOverlay),(o||c)&&(S?.resetParticles(),v=-1/0,y=Math.max(y,2)),i.playing||(y=0),(a||i.playing!==r.playing||o||i.colorBy!==r.colorBy||i.scalarOverlay!==r.scalarOverlay||i.trailLength!==r.trailLength||i.timeIndex!==r.timeIndex)&&n()):(a&&x?.suspend(),S?.setVisible(!1),C?.setVisible(!1),y=0,a&&n()),I(),e.onStateChange?.(d)},getManifest(){return x?.getManifest()??null},getTelemetry(){let e=x?.getStats(),t=x?.getManifest();return{backend:S?S.backend:`none`,activeParticles:d.enabled&&S?S.particleCount:0,trailVertices:d.enabled&&S?S.trailVertices:0,residentTiles:e?.residentTiles??0,atlasCapacity:e?.atlasCapacity??0,inFlightRequests:e?.inFlightRequests??0,streamedBytes:e?.streamedBytes??0,rangeRequests:e?.rangeRequests??0,coalescedRequests:e?.coalescedRequests??0,currentZoomMax:e?.currentZoomMax??0,datasetTitle:t?.title??`Not loaded`,attribution:t?.attribution??`Ocean velocity, temperature & salinity derived from NASA ECCO / ECCO2 (MITgcm).`,lastError:g??e?.lastError??null}},needsContinuousRender(){return!f&&d.enabled&&(d.playing||y>0)},update(e){if(f||!d.enabled)return;let n=e.camera;if(!n||(z(),!S||!x))return;let r=_>0?Math.max(4,Math.min(50,e.nowMs-_)):16.67;_=e.nowMs;let i=r/1e3,a=t.getEngine(),o=Math.max(1,a.getRenderWidth()),s=Math.max(1,a.getRenderHeight()),c=Math.max(1,a.getHardwareScalingLevel?1/a.getHardwareScalingLevel():1),p=e.viewportWidthCss??o/c,m=e.viewportHeightCss??s/c,h=B(n,e.worldMatrix,i,p,m),g=ct(d.speed),b=x.getManifest();if(d.playing&&b&&b.timestamps.length>1){let e=b.timestamps.length,t=(d.timeIndex+i*.16*g)%e;d={...d,timeIndex:t}}let w=l?.clock()??0;if(e.nowMs-v>=80){v=e.nowMs;let t=x.syncView({camera:h.snapshot,shallowDepthMeters:d.depthMeters,deepDepthMeters:d.deepDepthMeters,dualDepth:d.mode===`dual`,timeIndexFloat:d.timeIndex});t&&(T=t)}l&&l.add(`gmoc.stream`,w);let E=x.getActiveSlabs(),D=E.shallow?.vMax??2.5,O=E.deep?.vMax??.42,k=Math.max(40,Math.min(24e3,h.camAltM*.0014)),A=k*.62,j=Math.min(.025,i),M=Math.max(.22,Math.min(4.2,h.camAltM/32e5)),N=10800*j*60*M*g,P=Math.max(1.2,Math.min(3.4,1.55+.35*Math.log10(Math.max(1e5,h.camAltM)/1e5)))*c,L=d.playing||y>0;!d.playing&&y>0&&(y--,I());let R=u?.getUniforms(t)??{shape:Ce,plane:we},V=l?.clock()??0;S.stepAndUpdate({advect:L,dtSimSeconds:N,advectScale:1,timeFrac:E.timeFrac,dualDepth:E.deep!==null,shallowVMax:D,deepVMax:O,visibleBounds:T,viewProjRTE:F,paniniShape:R.shape,paniniPlane:R.plane,camEcefHi:h.camEcefHi,camEcefLo:h.camEcefLo,shallowAltOffsetM:k,deepAltOffsetM:A,viewportWidthPx:o,viewportHeightPx:s,ribbonWidthPx:P,trailLengthScale:Math.max(.4,Math.min(1.8,d.trailLength))/1.4,colorModeIndex:st(d.colorBy),opacity:.92}),l&&l.add(`gmoc.advect`,V);let H=l?.clock()??0;C&&(C.setVisible(d.scalarOverlay),d.scalarOverlay&&C.update({viewProjRTE:F,paniniShape:R.shape,paniniPlane:R.plane,camEcefHi:h.camEcefHi,camEcefLo:h.camEcefLo,altOffsetM:Math.max(600,A*.72),colorModeIndex:st(d.colorBy),timeFrac:E.timeFrac,opacity:.24})),l&&l.add(`gmoc.render`,H)},dispose(){f||(f=!0,p&&(p=!1,e.onContinuousChange?.(!1)),S?.dispose(),S=null,C?.dispose(),C=null,x?.dispose(),x=null,b?.dispose(),b=null)}}}var dt=0;function ft(e){return e<=0?`0 KB`:e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(2)} MB`}function pt(e){switch(e){case`webgpu`:return`WebGPU`;case`webgl2`:return`WebGL2`;case`webgl1`:return`WebGL1`;default:return`Idle`}}function mt(e,t){if(e.length===0)return`—`;let n=(Math.floor(t)%e.length+e.length)%e.length,r=e[n]??``,i=/^(\d{4})-(\d{2})/.exec(r);return i?`${[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`][Math.max(0,Math.min(11,Number(i[2])-1))]??i[2]} ${i[1]}`:r||`Step ${n+1}`}function ht(e,t,n){let r=e.createElement(`label`);r.className=`foss-earth-gmoc__switch-row`;let i=e.createElement(`span`);i.textContent=t;let a=e.createElement(`span`);a.className=`foss-earth-choice foss-earth-switch`;let o=e.createElement(`input`);o.type=`checkbox`,o.dataset.gmocControl=n;let s=e.createElement(`span`);return s.className=`foss-earth-switch__knob`,a.append(o,s),r.append(i,a),{row:r,input:o}}function gt(e,t,n){let r=e.createElement(`span`);r.className=`foss-earth-gmoc__stat`;let i=e.createElement(`span`);i.className=`foss-earth-gmoc__stat-label`,i.textContent=t;let a=e.createElement(`span`);return a.className=`foss-earth-gmoc__stat-value`,a.dataset.gmocStat=n,a.textContent=`—`,r.append(i,a),{el:r,val:a}}function _t(n){let r=n.document??document,i=`foss-earth-gmoc-${++dt}`,a=r.createElement(`div`);a.className=`foss-earth-status-section foss-earth-gmoc`;let o=[],s=(e,t,n)=>{e.addEventListener(t,n),o.push(()=>e.removeEventListener(t,n))},c=r.createElement(`section`);c.className=`foss-earth-gmoc__section`;let l=r.createElement(`div`);l.className=`foss-earth-gmoc__row`;let u=ht(r,`Enable GMOC`,`enabled`),d=r.createElement(`button`);d.type=`button`,d.className=`foss-earth-parameter__action foss-earth-gmoc__play-btn`,d.dataset.gmocControl=`playing`,d.textContent=`Pause`;let f=`${i}-speed`,p=e(f,`Speed`,[{id:`slow`,label:`Slow`},{id:`normal`,label:`Normal`},{id:`fast`,label:`Fast`}],r);p.dataset.gmocControl=`speed`,l.append(u.row,d,p);let m=r.createElement(`div`);m.className=`foss-earth-gmoc__row foss-earth-gmoc__slider-row`;let h=r.createElement(`span`);h.className=`foss-earth-gmoc__label`,h.textContent=`Time`;let g=r.createElement(`input`);g.type=`range`,g.className=`foss-earth-gmoc__range`,g.min=`0`,g.max=`11`,g.step=`0.05`,g.dataset.gmocControl=`time-scrubber`,g.setAttribute(`aria-label`,`Ocean climatology time`);let _=r.createElement(`span`);_.className=`foss-earth-gmoc__readout`,_.dataset.gmocReadout=`time`,m.append(h,g,_),c.append(l,m);let v=r.createElement(`section`);v.className=`foss-earth-gmoc__section`;let y=r.createElement(`div`);y.className=`foss-earth-gmoc__row`;let b=r.createElement(`span`);b.className=`foss-earth-gmoc__group-title`,b.textContent=`Views`,y.append(b);let x=null,S=new Map;for(let e of ue){let t=r.createElement(`button`);t.type=`button`,t.className=`foss-earth-parameter__action foss-earth-gmoc__preset-btn`,t.textContent=e.label,t.title=e.description,t.dataset.gmocPreset=e.id,s(t,`click`,()=>{x=e.id,n.setState({enabled:!0,mode:e.mode,depthMeters:e.depthMeters,deepDepthMeters:e.deepDepthMeters,colorBy:e.colorBy}),n.onFlyTo?.(e.camera,e),Q()}),S.set(e.id,t),y.append(t)}v.append(y);let C=r.createElement(`section`);C.className=`foss-earth-gmoc__section`;let w=r.createElement(`div`);w.className=`foss-earth-gmoc__row`;let T=`${i}-mode`,E=e(T,`Depth mode`,[{id:`single`,label:`Single Depth`,shortLabel:`Single`},{id:`dual`,label:`Dual Depth (AMOC)`,shortLabel:`Dual (AMOC)`}],r);E.dataset.gmocControl=`mode`,w.append(E);let D=r.createElement(`div`);D.className=`foss-earth-gmoc__row foss-earth-gmoc__slider-row`;let O=r.createElement(`span`);O.className=`foss-earth-gmoc__label`,O.textContent=`Shallow`;let k=r.createElement(`input`);k.type=`range`,k.className=`foss-earth-gmoc__range`,k.min=`0`,k.max=String(ae.length-1),k.step=`1`,k.dataset.gmocControl=`shallow-depth`,k.setAttribute(`aria-label`,`Ocean depth level`);let A=r.createElement(`span`);A.className=`foss-earth-gmoc__readout`,A.dataset.gmocReadout=`shallow-depth`,D.append(O,k,A);let j=r.createElement(`div`);j.className=`foss-earth-gmoc__row foss-earth-gmoc__slider-row`;let M=r.createElement(`span`);M.className=`foss-earth-gmoc__label`,M.textContent=`Deep (AMOC)`;let N=r.createElement(`select`);N.className=`foss-earth-gmoc__select`,N.dataset.gmocControl=`deep-depth`,N.setAttribute(`aria-label`,`Deep AMOC depth level`),j.append(M,N),C.append(w,D,j);let P=r.createElement(`section`);P.className=`foss-earth-gmoc__section`;let F=r.createElement(`div`);F.className=`foss-earth-gmoc__row`;let I=`${i}-color`,L=e(I,`Color by`,[{id:`depth`,label:`Depth (NASA Beauty)`,shortLabel:`Depth`},{id:`amoc`,label:`AMOC Warm/Cold`,shortLabel:`AMOC`},{id:`temperature`,label:`Temperature`,shortLabel:`Temp`},{id:`salinity`,label:`Salinity`,shortLabel:`Salinity`},{id:`speed`,label:`Speed`,shortLabel:`Speed`}],r);L.dataset.gmocControl=`colorBy`,F.append(L);let R=r.createElement(`div`);R.className=`foss-earth-gmoc__row`;let z=`${i}-density`,B=e(z,`Density`,[{id:`auto`,label:`Auto`},{id:`low`,label:`Low`},{id:`medium`,label:`Medium`,shortLabel:`Med`},{id:`high`,label:`High`}],r);B.dataset.gmocControl=`density`;let V=ht(r,`Sea-surface tint`,`scalarOverlay`);R.append(B,V.row);let H=r.createElement(`div`);H.className=`foss-earth-gmoc__row foss-earth-gmoc__slider-row`;let U=r.createElement(`span`);U.className=`foss-earth-gmoc__label`,U.textContent=`Trail length`;let W=r.createElement(`input`);W.type=`range`,W.className=`foss-earth-gmoc__range`,W.min=`0.4`,W.max=`1.8`,W.step=`0.1`,W.dataset.gmocControl=`trailLength`,W.setAttribute(`aria-label`,`Ribbon trail length`);let ee=r.createElement(`span`);ee.className=`foss-earth-gmoc__readout`,ee.dataset.gmocReadout=`trailLength`,H.append(U,W,ee),P.append(F,R,H);let G=r.createElement(`details`);G.className=`foss-earth-panel-section foss-earth-gmoc__footer`;let K=r.createElement(`summary`);K.className=`foss-earth-panel-section__title`,K.textContent=`Telemetry & attribution`;let q=r.createElement(`div`);q.className=`foss-earth-gmoc__footer-body`;let te=r.createElement(`div`);te.className=`foss-earth-gmoc__stats`;let ne=gt(r,`Backend`,`backend`),re=gt(r,`Particles`,`particles`),ie=gt(r,`Tiles`,`tiles`),oe=gt(r,`Streamed`,`bytes`),J=gt(r,`Max LOD`,`lod`);te.append(ne.el,re.el,ie.el,oe.el,J.el);let Y=r.createElement(`p`);Y.className=`foss-earth-gmoc__error`,Y.hidden=!0;let se=r.createElement(`p`);se.className=`foss-earth-gmoc__attribution`,se.textContent=`Ocean velocity, temperature & salinity derived from NASA ECCO / ECCO2 (MITgcm).`,q.append(te,Y,se),G.append(K,q),a.append(c,v,C,P,G);let ce=``,le=[...ae];function X(){let e=n.getManifest(),t=e?e.depths.map(e=>e.depthMeters):[...ae],i=t.join(`,`);if(i===ce)return;ce=i,le=t;let a=t.filter(e=>e>=600),o=a.length>0?a:t;N.replaceChildren();for(let e of o){let t=r.createElement(`option`);t.value=String(e),t.textContent=`${e} m`,N.append(t)}}function Z(e,t){let n=0,r=1/0;for(let i=0;i<e.length;i++){let a=Math.abs(e[i]-t);a<r&&(r=a,n=i)}return n}s(u.input,`change`,()=>{n.setState({enabled:u.input.checked}),Q()}),s(d,`click`,()=>{let e=n.getState();n.setState({playing:!e.playing}),Q()}),s(p,`change`,e=>{let t=e.target;t?.checked&&(n.setState({speed:t.value}),Q())}),s(g,`input`,()=>{n.setState({timeIndex:Number(g.value)}),Q()}),s(E,`change`,e=>{let t=e.target;t?.checked&&(x=null,n.setState({mode:t.value}),Q())}),s(k,`input`,()=>{let e=n.getState().mode===`dual`?le.filter(e=>e<=600):le,t=e.length>0?e:le,r=Math.max(0,Math.min(t.length-1,Number(k.value)));x=null,n.setState({depthMeters:t[r]}),Q()}),s(N,`change`,()=>{x=null,n.setState({deepDepthMeters:Number(N.value)}),Q()}),s(L,`change`,e=>{let t=e.target;t?.checked&&(x=null,n.setState({colorBy:t.value}),Q())}),s(B,`change`,e=>{let t=e.target;t?.checked&&(n.setState({density:t.value}),Q())}),s(V.input,`change`,()=>{n.setState({scalarOverlay:V.input.checked}),Q()}),s(W,`input`,()=>{n.setState({trailLength:Number(W.value)}),Q()});function de(){let e=n.getTelemetry();ne.val.textContent=pt(e.backend),re.val.textContent=e.activeParticles>0?`${e.activeParticles.toLocaleString()} × ${e.trailVertices}`:`0`,ie.val.textContent=e.atlasCapacity>0?`${e.residentTiles} / ${e.atlasCapacity}`:`0 / 0`,oe.val.textContent=e.rangeRequests>0?`${ft(e.streamedBytes)} (${e.rangeRequests} req)`:ft(e.streamedBytes),J.val.textContent=`LOD ${e.currentZoomMax}`,se.textContent=e.attribution,e.lastError?(Y.textContent=e.lastError,Y.hidden=!1):Y.hidden=!0}function Q(){X();let e=n.getState(),r=n.getManifest();u.input.checked=e.enabled,d.textContent=e.playing?`Pause`:`Play`,d.setAttribute(`aria-pressed`,String(e.playing)),d.disabled=!e.enabled,t(p,f,e.speed),t(E,T,e.mode),t(L,I,e.colorBy),t(B,z,e.density);let i=r?.timestamps??[],a=Math.max(1,i.length-.01);g.max=String(a),g.value=String(Math.max(0,Math.min(a,e.timeIndex))),g.disabled=!e.enabled||i.length<=1,_.textContent=mt(i,e.timeIndex);let o=e.mode===`dual`;O.textContent=o?`Shallow`:`Depth`;let s=o?le.filter(e=>e<=600):le,c=s.length>0?s:le;k.max=String(Math.max(0,c.length-1));let l=Z(c,e.depthMeters);if(k.value=String(l),A.textContent=`${c[l]} m`,j.hidden=!o,o){let t=[...N.options].map(e=>Number(e.value));if(t.length>0){let n=Z(t,e.deepDepthMeters);N.value=String(t[n])}}V.input.checked=e.scalarOverlay,W.value=String(e.trailLength),ee.textContent=`${e.trailLength.toFixed(1)}×`;for(let[e,t]of S)t.setAttribute(`aria-pressed`,String(x===e));de()}let $=null,fe=n.telemetryIntervalMs??450,pe=()=>{let e=G.open||n.getState().enabled;e&&$===null?$=setInterval(()=>{if(n.getState().enabled){let e=n.getState(),t=n.getManifest();t&&t.timestamps.length>1&&(g.value=String(e.timeIndex),_.textContent=mt(t.timestamps,e.timeIndex)),G.open&&de()}},fe):!e&&$!==null&&(clearInterval($),$=null)};return s(G,`toggle`,()=>{G.open&&de(),pe()}),Q(),pe(),{element:a,sync(){Q(),pe()},dispose(){$!==null&&(clearInterval($),$=null);for(let e of o)e();o.length=0,a.replaceChildren()}}}function vt(e){let t=oe(`./gmoc-data/manifest.json`),n=(t,n)=>e.has(t)?e.get(t):n,r=n(P.mode,t.mode),i=n(P.dualDepth,r===`dual`),a=r===`single`||r===`dual`?r:i?`dual`:`single`,o=n(P.colorBy,t.colorBy),s=o===`depth`||o===`amoc`||o===`temperature`||o===`salinity`||o===`speed`?o:t.colorBy,c=n(P.speed,t.speed),l=c===`slow`||c===`normal`||c===`fast`?c:t.speed,u=n(P.density,t.density),d=u===`auto`||u===`low`||u===`medium`||u===`high`?u:t.density,f=n(P.dataUrl,t.dataUrl).trim()||t.dataUrl;return{...t,enabled:!!n(P.enabled,!1),playing:!!n(P.playing,!0),mode:a,depthMeters:Number(n(P.depthMeters,t.depthMeters))||t.depthMeters,deepDepthMeters:Number(n(P.deepDepthMeters,t.deepDepthMeters))||t.deepDepthMeters,colorBy:s,speed:l,density:d,trailLength:Number(n(P.trailLength,t.trailLength))||t.trailLength,scalarOverlay:!!n(P.scalarOverlay,!1),dataUrl:f}}function yt(e,t){let{runtime:n,settings:r}=e,i=!1,a=vt(r),o=new URL(e.document.URL);if(o.searchParams.get(`launch`)===`gmoc`&&!o.searchParams.has(`scene`)&&!o.hash){let t=ue.find(e=>e.id===`global-perpetual-ocean`);t&&e.setViewState(t.camera)}let s=ut({scene:n.scene,parent:n.getWorldRoot?.()??null,initialState:a,profiler:n.frameProfile?.profiler??null,panini:{vertexGlsl:D,vertexWgsl:k,getUniforms:A},requestRender:()=>n.requestRender(),onContinuousChange:t=>e.setContinuous(t),onManifestLoaded:()=>u.sync(),onStateChange:e=>{l(e),u.sync()},onError:t=>{e.onError?.(`GMOC: ${t}`),u.sync()}});function c(e,t){r.has(e)&&(Object.is(r.get(e),t)||r.set(e,t))}function l(e){if(!i){i=!0;try{c(P.enabled,e.enabled),c(P.playing,e.playing),c(P.mode,e.mode),c(P.dualDepth,e.mode===`dual`),c(P.depthMeters,e.depthMeters),c(P.deepDepthMeters,e.deepDepthMeters),c(P.colorBy,e.colorBy),c(P.speed,e.speed),c(P.density,e.density),c(P.trailLength,e.trailLength),c(P.scalarOverlay,e.scalarOverlay),c(P.dataUrl,e.dataUrl)}finally{i=!1}}}let u=_t({document:e.document,getState:()=>s.getState(),setState:e=>s.setState(e),getManifest:()=>s.getManifest(),getTelemetry:()=>s.getTelemetry(),onFlyTo:t=>{e.setViewState({latDeg:t.latDeg,lonDeg:t.lonDeg,zoomMeters:t.zoomMeters,headingDeg:t.headingDeg,pitchDeg:t.pitchDeg})}});t.replaceChildren(u.element);let d=new Set(Object.values(P)),f=r.subscribe(e=>{if(i)return;let t=!1;for(let n of e)if(d.has(n)){t=!0;break}if(t){i=!0;try{let t={};if(e.has(P.enabled)&&(t.enabled=!!r.get(P.enabled)),e.has(P.playing)&&(t.playing=!!r.get(P.playing)),e.has(P.mode)){let e=r.get(P.mode);(e===`single`||e===`dual`)&&(t.mode=e)}else e.has(P.dualDepth)&&(t.mode=r.get(P.dualDepth)===!0?`dual`:`single`);e.has(P.depthMeters)&&(t.depthMeters=Number(r.get(P.depthMeters))),e.has(P.deepDepthMeters)&&(t.deepDepthMeters=Number(r.get(P.deepDepthMeters))),e.has(P.colorBy)&&(t.colorBy=r.get(P.colorBy)),e.has(P.speed)&&(t.speed=r.get(P.speed)),e.has(P.density)&&(t.density=r.get(P.density)),e.has(P.trailLength)&&(t.trailLength=Number(r.get(P.trailLength))),e.has(P.scalarOverlay)&&(t.scalarOverlay=!!r.get(P.scalarOverlay)),e.has(P.dataUrl)&&(t.dataUrl=String(r.get(P.dataUrl)??``).trim()),s.setState(t),u.sync()}finally{i=!1}}}),p=n.scene.onBeforeRenderObservable.add(()=>{let e=n.geospatialCamera??n.scene.activeCamera,t=n.engine.getRenderingCanvas?.(),r=n.getWorldRoot?.()??null;s.update({nowMs:performance.now(),camera:e,worldMatrix:r?r.computeWorldMatrix(!0):null,viewportWidthCss:t?.clientWidth||void 0,viewportHeightCss:t?.clientHeight||void 0})});return{layer:s,dispose(){f(),n.scene.onBeforeRenderObservable.remove(p),u.dispose(),s.dispose(),e.setContinuous(!1),t.replaceChildren()}}}export{yt as mountGmocFeature};