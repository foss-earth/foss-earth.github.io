"use strict";
/** Extracted from Earth App/vite/appFilesWorker.js; host policy controls retention.
 * Pages are always network-first; no media cache or app/runtime is constructed.
 * Cross-origin isolation (docs/docs/proposals/webassembly.md, step 3): the build
 * says whether it may isolate (manifest.isolation), the page says whether it
 * wants to in the worker's own address, `?keep=1&isolate=1`, which survives the
 * worker being stopped; a page changes either by registering another address. */
function install(worker, manifest) {
  const policy = new URL(worker.location.href).searchParams;
  // An address without a policy is an older page's: it kept files and did not isolate. A build that keeps nothing never does.
  const keeping = manifest.keepFiles !== false && policy.get("keep") !== "0";
  const isolation = manifest.isolation ?? "off";
  const isolating = isolation !== "off" && policy.get("isolate") === "1";
  const suffix = isolation === "report-only" ? "-Report-Only" : "";
  // COEP require-corp, not credentialless, which Safari may lack; CORP so an isolated page elsewhere may load these files.
  const isolationHeaders = isolating ? [[`Cross-Origin-Opener-Policy${suffix}`, "same-origin"],
    [`Cross-Origin-Embedder-Policy${suffix}`, "require-corp"], ["Cross-Origin-Resource-Policy", "cross-origin"]] : [];
  // Bodiless statuses: a Response with one of these cannot be given a body, even an empty stream.
  const bodiless = new Set([101, 103, 204, 205, 304]);
  /** The response as served, with the isolation headers; stored responses keep what the server sent. Status 0 and opaque redirects cannot be rebuilt. */
  const served = response => {
    if (!isolationHeaders.length || !response || response.status === 0 || response.type === "opaqueredirect" || response.type === "opaque") return response;
    const headers = new Headers(response.headers);
    for (const [name, value] of isolationHeaders) headers.set(name, value);
    return new Response(bodiless.has(response.status) ? null : response.body, { status: response.status, statusText: response.statusText, headers });
  };
  // Documents and workers carry the page's isolation; other same-origin loads need no headers, so they pass by unless kept.
  const needsHeaders = request => request.mode === "navigate" || request.destination === "worker" || request.destination === "sharedworker";
  const files = manifest.files.map(file => file.url);
  const paths = new Set(files.map(name => new URL(name, worker.location.href).pathname));
  // One store for the worker's own address: a build's files, whichever of its pages asked for them.
  const cacheName = `${manifest.cacheNamespace} ${new URL(worker.location.href).pathname}`;
  const base = new URL(manifest.base, worker.location.origin);
  const retained = new Set(manifest.retainedFiles.map(file => new URL(file.url, worker.location.href).pathname));
  const matchOptions = { ignoreVary: true, ignoreSearch: true };
  // Set when the page turns keeping off: until the page closes, this worker still sees its requests, and passes them by.
  let forgotten = false;

  /** A response worth keeping: the file itself, from this site. */
  const keepable = response => Boolean(response) && response.ok && response.status === 200 && response.type === "basic" && !response.redirected;

  /** The path of a URL this build lists, or null. */
  const listed = href => {
    let url;
    try { url = new URL(href, worker.location.href); } catch { return null; }
    return url.origin === worker.location.origin && paths.has(url.pathname) ? url.pathname : null;
  };

  async function answer(event, request, path) {
    const cache = await worker.caches.open(cacheName);
    const kept = await cache.match(path, matchOptions);
    if (kept) return kept;
    const response = await worker.fetch(request);
    if (keepable(response)) event.waitUntil(cache.put(path, response.clone()).catch(() => {}));
    return response;
  }

  worker.addEventListener("install", event => {
    // The fetch handler below answers no other site's request. Where the browser can route without the worker
    // (static routing), the build's named hosts go straight to the network, so tile loads do not wake it. Never this
    // worker's own host. A browser that refuses the rules still installs the worker, which passes those requests by.
    const hosts = (manifest.networkHosts ?? []).filter(hostname => hostname !== worker.location.hostname);
    if (hosts.length && typeof event.addRoutes === "function" && typeof worker.URLPattern === "function") {
      event.waitUntil(Promise.resolve()
        .then(() => event.addRoutes(hosts.map(hostname => ({ condition: { urlPattern: new worker.URLPattern({ hostname }) }, source: "network" }))))
        .catch(() => {}));
    }
    // Nothing is fetched ahead: files are kept as the app asks for them. The new list takes over at once.
    event.waitUntil(worker.skipWaiting());
  });

  worker.addEventListener("activate", event => {
    event.waitUntil((async () => {
      // The page is asked for while the worker starts, not after.
      await worker.registration.navigationPreload?.enable().catch(() => {});
      // A worker that keeps nothing has no store: what an earlier one kept goes, as the page that turned keeping off asks.
      if (!keeping) await worker.caches.delete(cacheName).catch(() => {});
      else {
        const cache = await worker.caches.open(cacheName);
        // Older pages may still request their files. Deletion is an explicit host
        // policy; retained legacy resources survive either activation policy.
        if (manifest.retention === "current-only") for (const request of await cache.keys()) {
          if (!paths.has(new URL(request.url).pathname) && !retained.has(new URL(request.url).pathname)) await cache.delete(request);
        }
      }
      await worker.clients.claim();
    })());
  });

  worker.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET") return;
    if (request.mode === "navigate") {
      event.respondWith((async () => {
        // The request made while the worker started, if the browser made one; a failed one is asked again, as a page without this worker would be.
        const preloaded = await Promise.resolve(event.preloadResponse).catch(() => undefined);
        return served(preloaded || await worker.fetch(request));
      })());
      return;
    }
    // As coi-serviceworker: a request that may only be answered from the browser's cache is not this worker's to fetch.
    if (request.cache === "only-if-cached" && request.mode !== "same-origin") return;
    let url;
    try { url = new URL(request.url); } catch { return; }
    const own = url.origin === worker.location.origin;
    const isolate = () => { if (isolationHeaders.length && own && needsHeaders(request)) event.respondWith(worker.fetch(request).then(served)); };
    if (forgotten || !keeping) { isolate(); return; }
    const path = listed(request.url);
    if (path) { event.respondWith(answer(event, request, path).then(served)); return; }
    // Existing older files are usable by still-open pages. Do not acquire an
    // unknown file merely because the worker controls the deployment root.
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) { isolate(); return; }
    if (retained.has(url.pathname) || manifest.retention === "retain-older") event.respondWith((async () => {
      const cache = await worker.caches.open(cacheName);
      const old = await cache.match(url.pathname, matchOptions);
      if (old) return served(old);
      if (retained.has(url.pathname)) return served(await answer(event, request, url.pathname));
      return served(await worker.fetch(request));
    })());
    else isolate();
  });

  // The page names what it loaded before this worker controlled it; those files are kept from the browser's cache.
  worker.addEventListener("message", event => {
    const data = event.data;
    if (manifest.identity && data?.identity !== manifest.identity) return;
    if (data?.type === "foss-earth-forget") forgotten = true;
    if (!keeping || data?.type !== "foss-earth-keep" || !Array.isArray(data.urls)) return;
    forgotten = false;
    event.waitUntil((async () => {
      const cache = await worker.caches.open(cacheName);
      for (const href of data.urls) {
        const path = typeof href === "string" ? listed(href) : null;
        if (forgotten || !path || await cache.match(path, matchOptions)) continue;
        const response = await worker.fetch(path, { cache: "force-cache" }).catch(() => null);
        if (keepable(response)) await cache.put(path, response).catch(() => {});
      }
    })());
  });
}

install(self, {"schemaVersion":1,"base":"/app/","scope":"/app/","workerFile":"foss-earth-sw.js","cacheNamespace":"foss-earth-app-files","identity":null,"retention":"current-only","isolation":"enforce","keepFiles":true,"networkHosts":["tiles.mapterhorn.com","s3.amazonaws.com","basemap.nationalmap.gov","tiles.maps.eox.at","gibs.earthdata.nasa.gov","tile.openstreetmap.org","tile.opentopomap.org","a.tile-cyclosm.openstreetmap.fr","a.tile.openstreetmap.fr","tile.openstreetmap.de","tile.openmaps.fr","basemaps.cartocdn.com","tiles.openfreemap.org","tiles.versatiles.org","tiles.openstreetmap.us","wmts.geo.admin.ch","data.geopf.fr","www.ign.es","mapsneu.wien.gv.at","service.pdok.nl","cache.kartverket.no","cyberjapandata.gsi.go.jp","services.ga.gov.au","mapy.geoportal.gov.pl","tile.waymarkedtrails.org","tiles.openrailwaymap.org","tiles.openseamap.org","tiles.opensnowmap.org","tiles.arcgis.com","mesonet.agron.iastate.edu","tile.googleapis.com"],"files":[{"url":"/app/assets/abstractAudioBus-BXAT15NJ.js"},{"url":"/app/assets/abstractAudioNode-DX-Y3baG.js"},{"url":"/app/assets/abstractEngine.cubeTexture-CRTnrqgL.js"},{"url":"/app/assets/abstractSoundInstance-S6xjFELq.js"},{"url":"/app/assets/abstractSoundSource-B15B9Lkq.js"},{"url":"/app/assets/animation-BcGrRO-9.js"},{"url":"/app/assets/animationGroup-BCjorNYC.js"},{"url":"/app/assets/assetContainer-BJoqiOkE.js"},{"url":"/app/assets/atlasImagery.worker-Cl9IDYst.js"},{"url":"/app/assets/authoring-Cx8_Uzqp.js"},{"url":"/app/assets/babylon-Dspqq3Po.js"},{"url":"/app/assets/babylon-shader-store-D-XQlhUT.js"},{"url":"/app/assets/babylon-shaders-glsl-CbBBKHTw.js"},{"url":"/app/assets/babylon-shaders-static-vOvyuNPV.js"},{"url":"/app/assets/babylon-shaders-wgsl-DKqUv6Yk.js"},{"url":"/app/assets/baseTexture.polynomial-RMZWDkSM.js"},{"url":"/app/assets/basisTextureLoader-IOpRh3Qf.js"},{"url":"/app/assets/bone-C0ZWXN9o.js"},{"url":"/app/assets/brdfTextureTools-DwxblKkM.js"},{"url":"/app/assets/browser-CdN9uobW.js"},{"url":"/app/assets/browser-D7od3ej0.js"},{"url":"/app/assets/buffer-BzUipkBr.js"},{"url":"/app/assets/buffer-lYQteX-8.js"},{"url":"/app/assets/bytes-CNM8Dsq1.js"},{"url":"/app/assets/cameraMath-C7akZyHP.js"},{"url":"/app/assets/client-DDzCAIBa.js"},{"url":"/app/assets/compassCenterSphere-GGbNyTM2.js"},{"url":"/app/assets/constants-CyZt4oGm.js"},{"url":"/app/assets/core-COPFZxOy.js"},{"url":"/app/assets/cubemapToSphericalPolynomial-4teoNdzl.js"},{"url":"/app/assets/dataBuffer-C-wqV4qF.js"},{"url":"/app/assets/dds-2arN9zaK.js"},{"url":"/app/assets/ddsTextureLoader-CXtfeYGb.js"},{"url":"/app/assets/decorators-BOtej2xA.js"},{"url":"/app/assets/devTools-DmD3AOL3.js"},{"url":"/app/assets/drawWrapper.functions-t22iQNzU.js"},{"url":"/app/assets/dumpTools-BUoOQma0.js"},{"url":"/app/assets/earthAreaGeometry-BB0Fn3hx.js"},{"url":"/app/assets/earthAreaOverlay-BzUPg8ph.js"},{"url":"/app/assets/easing-Czy1z6kq.js"},{"url":"/app/assets/editor-Ct7kpRfh.css"},{"url":"/app/assets/editor-rZRTItfJ.js"},{"url":"/app/assets/effectRenderer-BT2pLJKZ.js"},{"url":"/app/assets/egm2008-15-nvvz7MYe.bin"},{"url":"/app/assets/egm2008-30-BpPXoGjA.bin"},{"url":"/app/assets/egm2008-60-bDxgbz8U.bin"},{"url":"/app/assets/engineStore-DmWOmD3n.js"},{"url":"/app/assets/environmentTextureTools-qYFB9lnQ.js"},{"url":"/app/assets/envTextureLoader-BPg2fV0f.js"},{"url":"/app/assets/exrTextureLoader-CosqQOEJ.js"},{"url":"/app/assets/feature-BP9GOTVT.css"},{"url":"/app/assets/feature-qmotTHpn.js"},{"url":"/app/assets/floatingOriginMatrixOverrides-Bn654qB1.js"},{"url":"/app/assets/flowGraphArrayIndexBlock-B4dnOQDC.js"},{"url":"/app/assets/flowGraphAssetsContext-d3V8N8rs.js"},{"url":"/app/assets/flowGraphAsyncExecutionBlock-CvX18Wyg.js"},{"url":"/app/assets/flowGraphBezierCurveEasingBlock-DKDzqNdj.js"},{"url":"/app/assets/flowGraphBinaryOperationBlock-DEQgRPQl.js"},{"url":"/app/assets/flowGraphBlock-Bz1zi9xr.js"},{"url":"/app/assets/flowGraphBranchBlock-DuySHeRE.js"},{"url":"/app/assets/flowGraphCachedOperationBlock-D1sRDq_4.js"},{"url":"/app/assets/flowGraphCancelDelayBlock-ZNtlxo-p.js"},{"url":"/app/assets/flowGraphCodeExecutionBlock-qLrTz8RM.js"},{"url":"/app/assets/flowGraphConditionalDataBlock-B4eN8FYO.js"},{"url":"/app/assets/flowGraphConsoleLogBlock-CogyYwZS.js"},{"url":"/app/assets/flowGraphConstantBlock-c6-wM3Ec.js"},{"url":"/app/assets/flowGraphContextBlock-DdZlz13v.js"},{"url":"/app/assets/flowGraphCoordinator-c1T_rn7W.js"},{"url":"/app/assets/flowGraphCounterBlock-Bv5M-6Jx.js"},{"url":"/app/assets/flowGraphDataSwitchBlock-XReiQqU1.js"},{"url":"/app/assets/flowGraphDebounceBlock-fxK9-fbY.js"},{"url":"/app/assets/flowGraphDoNBlock-Djy4yUwU.js"},{"url":"/app/assets/flowGraphEasingBlock-vzEwoiAH.js"},{"url":"/app/assets/flowGraphEventBlock-C4nBLd4h.js"},{"url":"/app/assets/flowGraphExecutionBlock-DJxu16LO.js"},{"url":"/app/assets/flowGraphExecutionBlockWithOutSignal-Bl3IfWL6.js"},{"url":"/app/assets/flowGraphFlipFlopBlock-DNYg323j.js"},{"url":"/app/assets/flowGraphForLoopBlock-ClUVvZur.js"},{"url":"/app/assets/flowGraphFunctionReferenceBlock-BsahA3cw.js"},{"url":"/app/assets/flowGraphGetAssetBlock-CBzPstGU.js"},{"url":"/app/assets/flowGraphGetPropertyBlock-DcQUMeS-.js"},{"url":"/app/assets/flowGraphGetVariableBlock-B6T7SsBZ.js"},{"url":"/app/assets/flowGraphGLTFDataProvider-kfaxs_vX.js"},{"url":"/app/assets/flowGraphIndexOfBlock-BTe4vDo9.js"},{"url":"/app/assets/flowGraphInterpolationBlock-DEvHqJ7E.js"},{"url":"/app/assets/flowGraphJsonPointerParserBlock-u6wXOrS1.js"},{"url":"/app/assets/flowGraphMathBlocks-fwoDpLgM.js"},{"url":"/app/assets/flowGraphMathCombineExtractBlocks-D66vgUyC.js"},{"url":"/app/assets/flowGraphMatrixMathBlocks-BYREki2L.js"},{"url":"/app/assets/flowGraphMeshPickEventBlock-CjHWc2ic.js"},{"url":"/app/assets/flowGraphMultiGateBlock-B8xE_RBA.js"},{"url":"/app/assets/flowGraphPauseAnimationBlock-C8OdQtrQ.js"},{"url":"/app/assets/flowGraphPlayAnimationBlock-BFSP8r33.js"},{"url":"/app/assets/flowGraphPointerOutEventBlock-Cu-GUTBo.js"},{"url":"/app/assets/flowGraphPointerOverEventBlock-D31tFj-I.js"},{"url":"/app/assets/flowGraphReceiveCustomEventBlock-z2vGYnRb.js"},{"url":"/app/assets/flowGraphSceneReadyEventBlock-BMuKzAaE.js"},{"url":"/app/assets/flowGraphSceneTickEventBlock-DydVqb-l.js"},{"url":"/app/assets/flowGraphSendCustomEventBlock-8sbW14rJ.js"},{"url":"/app/assets/flowGraphSequenceBlock-0KQtrGNt.js"},{"url":"/app/assets/flowGraphSetDelayBlock-B3oHGdpQ.js"},{"url":"/app/assets/flowGraphSetPropertyBlock-CXC3MP2Q.js"},{"url":"/app/assets/flowGraphSetVariableBlock-DPS7fex8.js"},{"url":"/app/assets/flowGraphStopAnimationBlock-64jSDWfX.js"},{"url":"/app/assets/flowGraphSwitchBlock-Dx764OuV.js"},{"url":"/app/assets/flowGraphThrottleBlock-HARb1qL-.js"},{"url":"/app/assets/flowGraphTransformCoordinatesSystemBlock-DnnGITq0.js"},{"url":"/app/assets/flowGraphTypeToTypeBlocks-BbHKj7i1.js"},{"url":"/app/assets/flowGraphUnaryOperationBlock-C31F3UPA.js"},{"url":"/app/assets/flowGraphVectorMathBlocks-fLSy5oIF.js"},{"url":"/app/assets/flowGraphWaitAllBlock-Cucqcuy5.js"},{"url":"/app/assets/flowGraphWhileLoopBlock-Bl_E7-fQ.js"},{"url":"/app/assets/freeCamera-EKWkls5E.js"},{"url":"/app/assets/GlobeOverlay-DVk9uqvh.js"},{"url":"/app/assets/GlobeOverlay-DzP6jp8n.css"},{"url":"/app/assets/glTFLoaderAnimation-DiLM0SYO.js"},{"url":"/app/assets/google-B6u11u67.js"},{"url":"/app/assets/google-xHymeLgs.wasm"},{"url":"/app/assets/googlePreparation.worker-sGqikEbA.js"},{"url":"/app/assets/ground-CF29-xhB.wasm"},{"url":"/app/assets/groundBvh.worker-C5gd0nwv.js"},{"url":"/app/assets/guid-BXdVC_j_.js"},{"url":"/app/assets/hdrTextureLoader-BCBbuyfI.js"},{"url":"/app/assets/hemisphericLight-Fcy3ZfDX.js"},{"url":"/app/assets/iesTextureLoader-CzgU-I8o.js"},{"url":"/app/assets/imageProcessing-7QbxA9g7.js"},{"url":"/app/assets/index-B2_sbz68.js"},{"url":"/app/assets/index-D0421-B3.css"},{"url":"/app/assets/index.babylonjs-CeWy8w-O.js"},{"url":"/app/assets/index.core-plugins-6SPqBI3G.js"},{"url":"/app/assets/jsx-runtime-CvTea4lh.js"},{"url":"/app/assets/ktxTextureLoader-24WGpHn3.js"},{"url":"/app/assets/light-CWpIsVlI.js"},{"url":"/app/assets/lightConstants-BBCVWXl3.js"},{"url":"/app/assets/linesBuilder-BzL0j5Hf.js"},{"url":"/app/assets/LoaderBase-ATuDWTDB-Dma9wrKU.js"},{"url":"/app/assets/logger-CuBYPcDK.js"},{"url":"/app/assets/manifest-D2xMkZa7.js"},{"url":"/app/assets/material-D4IcI-_W.js"},{"url":"/app/assets/material.detailMapConfiguration-CA8Q0FVP.js"},{"url":"/app/assets/materialDefines-DnsvgIQM.js"},{"url":"/app/assets/materialPluginBase-DfHP2Odk.js"},{"url":"/app/assets/math.axis-DorKT19M.js"},{"url":"/app/assets/math.color-DyssIXTu.js"},{"url":"/app/assets/math.frustum-Bs5Ike_C.js"},{"url":"/app/assets/math.path-niw5-nAm.js"},{"url":"/app/assets/math.plane-CPuEBMpi.js"},{"url":"/app/assets/math.scalar.functions-lnL7TJ7T.js"},{"url":"/app/assets/math.size-Bju4cU5h.js"},{"url":"/app/assets/math.vector-B2SeIpRY.js"},{"url":"/app/assets/math.vector.functions-BN8XhWrO.js"},{"url":"/app/assets/math.viewport-Dr-2bx-u.js"},{"url":"/app/assets/mesh.vertexData.functions-RrcXfdKd.js"},{"url":"/app/assets/miniViewerCpu-BZUqAn7r.js"},{"url":"/app/assets/node-BAQDYpzq.js"},{"url":"/app/assets/observable-0uSaC9a-.js"},{"url":"/app/assets/openpbrMaterial-D4XLLcly.js"},{"url":"/app/assets/openpbrMaterialLoadingAdapter-D9_RerPd.js"},{"url":"/app/assets/panini-Buijnd3b.js"},{"url":"/app/assets/pbrMaterial-CIX22IvS.js"},{"url":"/app/assets/pbrMaterialLoadingAdapter-DJvj3EnH.js"},{"url":"/app/assets/persistence-D-f3sDYL.js"},{"url":"/app/assets/pointerEvents-BeCip4HM.js"},{"url":"/app/assets/poseEditTab-0T241VFP.js"},{"url":"/app/assets/poseStore-CxyAzLCN.js"},{"url":"/app/assets/precisionDate-CfCevjl-.js"},{"url":"/app/assets/preload-helper-yvApXQsr.js"},{"url":"/app/assets/raster-DlwdWSMe.wasm"},{"url":"/app/assets/rawTexture2DArray-CCZ2MVTm.js"},{"url":"/app/assets/react-dom-ByqcrMAm.js"},{"url":"/app/assets/rgbdTextureTools-DEdJT8iR.js"},{"url":"/app/assets/rolldown-runtime-hePW80VL.js"},{"url":"/app/assets/scene-DhVDnVnQ.js"},{"url":"/app/assets/sceneExtension-CdojHW6a.js"},{"url":"/app/assets/sceneMirror-DjZVZRO-.js"},{"url":"/app/assets/scenes-CHqL4Uk9.js"},{"url":"/app/assets/settings-CXe3XNRR.js"},{"url":"/app/assets/settings-D7dNC5_K.js"},{"url":"/app/assets/shaderLanguage-CsgORKnQ.js"},{"url":"/app/assets/shaderMaterial-DuVlQwNf.js"},{"url":"/app/assets/shadowLight-JHCyKF0z.js"},{"url":"/app/assets/sky-CRaPsUzR.wasm"},{"url":"/app/assets/sky-shared-D-4V-MY1.wasm"},{"url":"/app/assets/skyEvaluation.worker-BoWb6PXr.js"},{"url":"/app/assets/skySharedHelper.worker-BqIP9ECd.js"},{"url":"/app/assets/spatialWebAudio-CgvO7PbY.js"},{"url":"/app/assets/spatialWebAudioUpdaterComponent-RoQGCJn8.js"},{"url":"/app/assets/sphereBuilder-n-CC0296.js"},{"url":"/app/assets/src-DexEWiuD.js"},{"url":"/app/assets/src-MA5qcIZC.js"},{"url":"/app/assets/standardMaterial-DhmUSf5u.js"},{"url":"/app/assets/terrain-BV6hpVhg.wasm"},{"url":"/app/assets/terrainDecode.worker-B9yfqcw4.js"},{"url":"/app/assets/terrainHeights.worker-B_agW0LG.js"},{"url":"/app/assets/terrainLightPlugin-DNZDEDUS.js"},{"url":"/app/assets/terrainMesh.worker-BpQtO8Wo.js"},{"url":"/app/assets/terrainRegionHighlight-CII2PvGL.js"},{"url":"/app/assets/terrainRegionOverlay-CbCQyy00.js"},{"url":"/app/assets/texture-DOnyQ1p1.js"},{"url":"/app/assets/textureTools-Y9-Sm53A.js"},{"url":"/app/assets/tgaTextureLoader-DegXms6r.js"},{"url":"/app/assets/thinEngine-v9zm8XEo.js"},{"url":"/app/assets/thumbnailBackend-BGatttQG.js"},{"url":"/app/assets/thumbnailOcclusion-Dq7SNB76.js"},{"url":"/app/assets/thumbnailWebGl-D6T6HCF8.js"},{"url":"/app/assets/thumbnailWebGpu-DdUg450H.js"},{"url":"/app/assets/tier0-BkT7rtHM.js"},{"url":"/app/assets/tier1-CTS8wASU.js"},{"url":"/app/assets/tier2-VXB6WqZn.js"},{"url":"/app/assets/tools-CBft-WTt.js"},{"url":"/app/assets/tools.functions-Biis599Q.js"},{"url":"/app/assets/typeStore-Cu_sj2zM.js"},{"url":"/app/assets/ui-HZhHSi0I.js"},{"url":"/app/assets/utils-BAE1Z-JU.js"},{"url":"/app/assets/vectorDecode.worker-Drfbwpvt.js"},{"url":"/app/assets/viewer-BKZEd2JJ.js"},{"url":"/app/assets/webAudioBaseSubGraph-DkMu9a55.js"},{"url":"/app/assets/webAudioBus-FvC16hnP.js"},{"url":"/app/assets/webAudioMainBus-EXgqKbf1.js"},{"url":"/app/assets/webAudioSoundSource-CENwQcZM.js"},{"url":"/app/assets/webAudioStaticSound-DEBHarCn.js"},{"url":"/app/assets/webAudioStreamingSound-BLz1FFAj.js"},{"url":"/app/assets/webgpuConstants-vAl-4EaQ.js"},{"url":"/app/assets/webgpuEngine-eJRbtUNu.js"},{"url":"/app/assets/webRequest-dqz0dHXK.js"},{"url":"/app/assets/workerPool-mtloN6iP.js"}],"retainedFiles":[]});
