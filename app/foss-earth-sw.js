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

install(self, {"schemaVersion":1,"base":"/app/","scope":"/app/","workerFile":"foss-earth-sw.js","cacheNamespace":"foss-earth-app-files","identity":null,"retention":"current-only","isolation":"enforce","keepFiles":true,"networkHosts":["tiles.mapterhorn.com","s3.amazonaws.com","basemap.nationalmap.gov","tiles.maps.eox.at","gibs.earthdata.nasa.gov","tile.openstreetmap.org","tile.opentopomap.org","a.tile-cyclosm.openstreetmap.fr","a.tile.openstreetmap.fr","tile.openstreetmap.de","tile.openmaps.fr","basemaps.cartocdn.com","tiles.openfreemap.org","tiles.versatiles.org","tiles.openstreetmap.us","wmts.geo.admin.ch","data.geopf.fr","www.ign.es","mapsneu.wien.gv.at","service.pdok.nl","cache.kartverket.no","cyberjapandata.gsi.go.jp","services.ga.gov.au","mapy.geoportal.gov.pl","tile.waymarkedtrails.org","tiles.openrailwaymap.org","tiles.openseamap.org","tiles.opensnowmap.org","tiles.arcgis.com","mesonet.agron.iastate.edu","tile.googleapis.com"],"files":[{"url":"/app/assets/abstractAudioBus-CIfPVnAK.js"},{"url":"/app/assets/abstractAudioNode-C2TJZxQY.js"},{"url":"/app/assets/abstractEngine.cubeTexture-UY8re03L.js"},{"url":"/app/assets/abstractSoundInstance-D-nFsAP0.js"},{"url":"/app/assets/abstractSoundSource-BjQUHXmI.js"},{"url":"/app/assets/animationGroup-CoqYIpAd.js"},{"url":"/app/assets/AtkinsonHyperlegible-Bold-CtVlnhDi.woff2"},{"url":"/app/assets/AtkinsonHyperlegible-BoldItalic-DuBDhkhd.woff2"},{"url":"/app/assets/AtkinsonHyperlegible-Italic-DlTlrXTg.woff2"},{"url":"/app/assets/AtkinsonHyperlegible-Regular-1_ta03dY.woff2"},{"url":"/app/assets/atlasImagery.worker-Cl9IDYst.js"},{"url":"/app/assets/authoring-Cx8_Uzqp.js"},{"url":"/app/assets/babylon-shader-store-D-XQlhUT.js"},{"url":"/app/assets/babylon-shaders-glsl-CmJpXwhk.js"},{"url":"/app/assets/babylon-shaders-static-B5ITpmlb.js"},{"url":"/app/assets/babylon-shaders-wgsl-Dn2J_dLO.js"},{"url":"/app/assets/baseTexture.polynomial-CJuAFoHt.js"},{"url":"/app/assets/basisTextureLoader-_Nstzj6u.js"},{"url":"/app/assets/browser-Dx3jE02N.js"},{"url":"/app/assets/buffer-7rLyJ-n_.js"},{"url":"/app/assets/buffer-Cf2ICX0f.js"},{"url":"/app/assets/bytes-CNM8Dsq1.js"},{"url":"/app/assets/cameraMath-C7akZyHP.js"},{"url":"/app/assets/client-DDzCAIBa.js"},{"url":"/app/assets/coastlineSdf.worker-D3J1E556.js"},{"url":"/app/assets/compassCenterSphere-Dwp_vVfx.js"},{"url":"/app/assets/cubemapToSphericalPolynomial-BA8CTOfO.js"},{"url":"/app/assets/dataBuffer-C-wqV4qF.js"},{"url":"/app/assets/dds-dAQuAHez.js"},{"url":"/app/assets/ddsTextureLoader-B96BteyX.js"},{"url":"/app/assets/decode.worker-BL9eqhMF.js"},{"url":"/app/assets/decorators-BOtej2xA.js"},{"url":"/app/assets/devTools-DmD3AOL3.js"},{"url":"/app/assets/drawWrapper.functions-t22iQNzU.js"},{"url":"/app/assets/dumpTools-CMYKk7-S.js"},{"url":"/app/assets/earthAreaOverlay-DT-17b2U.js"},{"url":"/app/assets/editor-4zPOAcTx.js"},{"url":"/app/assets/editor-Ev8Mwtax.css"},{"url":"/app/assets/effectRenderer-D5elFpsH.js"},{"url":"/app/assets/egm2008-15-nvvz7MYe.bin"},{"url":"/app/assets/egm2008-30-BpPXoGjA.bin"},{"url":"/app/assets/egm2008-60-bDxgbz8U.bin"},{"url":"/app/assets/engineStore-DYzBhiRl.js"},{"url":"/app/assets/environmentTextureTools-B0dK6itB.js"},{"url":"/app/assets/envTextureLoader-VoW1Xo-p.js"},{"url":"/app/assets/exrTextureLoader-CfMxaQYu.js"},{"url":"/app/assets/feature-BTufzqxJ.css"},{"url":"/app/assets/feature-CB_4K1x-.js"},{"url":"/app/assets/feature-CifcIK2y.js"},{"url":"/app/assets/feature-CnMR5xW3.css"},{"url":"/app/assets/feature-CyuBnJrq.js"},{"url":"/app/assets/feature-DJCIuYgo.css"},{"url":"/app/assets/floatingOriginMatrixOverrides-DaKr1wfN.js"},{"url":"/app/assets/flowGraphArrayIndexBlock-DmadhIj9.js"},{"url":"/app/assets/flowGraphAssetsContext-WtUyuDAI.js"},{"url":"/app/assets/flowGraphAsyncExecutionBlock-DA1hpZd_.js"},{"url":"/app/assets/flowGraphBezierCurveEasingBlock-1H3opeXP.js"},{"url":"/app/assets/flowGraphBinaryOperationBlock-Dk_wovyj.js"},{"url":"/app/assets/flowGraphBlock-CnCenJAW.js"},{"url":"/app/assets/flowGraphBranchBlock-DspxljjT.js"},{"url":"/app/assets/flowGraphCachedOperationBlock-Dpp_f2zg.js"},{"url":"/app/assets/flowGraphCancelDelayBlock-DDQPm3Hm.js"},{"url":"/app/assets/flowGraphCodeExecutionBlock-B0W3_hif.js"},{"url":"/app/assets/flowGraphConditionalDataBlock-D-WjLX7I.js"},{"url":"/app/assets/flowGraphConsoleLogBlock-Romlr0s6.js"},{"url":"/app/assets/flowGraphConstantBlock-BPLUKq28.js"},{"url":"/app/assets/flowGraphContextBlock-D14Hewdu.js"},{"url":"/app/assets/flowGraphCounterBlock-DeHmWUjJ.js"},{"url":"/app/assets/flowGraphDataSwitchBlock-CQeyFg1J.js"},{"url":"/app/assets/flowGraphDebounceBlock-ctLuiH5T.js"},{"url":"/app/assets/flowGraphDoNBlock-DafLLIot.js"},{"url":"/app/assets/flowGraphEasingBlock-CUO1VCbz.js"},{"url":"/app/assets/flowGraphExecutionBlock-BQwplnqf.js"},{"url":"/app/assets/flowGraphExecutionBlockWithOutSignal-CXszdyEO.js"},{"url":"/app/assets/flowGraphFlipFlopBlock-uF8HIiT-.js"},{"url":"/app/assets/flowGraphForLoopBlock-CEiPy8xv.js"},{"url":"/app/assets/flowGraphFunctionReferenceBlock-Dv_5crmk.js"},{"url":"/app/assets/flowGraphGetAssetBlock-C09vIT35.js"},{"url":"/app/assets/flowGraphGetPropertyBlock-DyMOeY9F.js"},{"url":"/app/assets/flowGraphGetVariableBlock-BF3A4t8m.js"},{"url":"/app/assets/flowGraphGLTFDataProvider-Dei-LIx9.js"},{"url":"/app/assets/flowGraphIndexOfBlock-DANeRlnC.js"},{"url":"/app/assets/flowGraphInterpolationBlock-DFoqye_1.js"},{"url":"/app/assets/flowGraphJsonPointerParserBlock-CTpXmJs_.js"},{"url":"/app/assets/flowGraphMathBlocks-CDP6JlLC.js"},{"url":"/app/assets/flowGraphMathCombineExtractBlocks-xq8mO_BD.js"},{"url":"/app/assets/flowGraphMatrixMathBlocks-BaMXgJFz.js"},{"url":"/app/assets/flowGraphMeshPickEventBlock-DFLKlkM3.js"},{"url":"/app/assets/flowGraphMultiGateBlock-rR1P31X2.js"},{"url":"/app/assets/flowGraphPauseAnimationBlock-BW-5AFYH.js"},{"url":"/app/assets/flowGraphPlayAnimationBlock-P1p1RkLQ.js"},{"url":"/app/assets/flowGraphPointerOutEventBlock-DHosoFN9.js"},{"url":"/app/assets/flowGraphPointerOverEventBlock-CVPb--0H.js"},{"url":"/app/assets/flowGraphReceiveCustomEventBlock-CBhmaNlu.js"},{"url":"/app/assets/flowGraphSceneReadyEventBlock-fkvpRbJB.js"},{"url":"/app/assets/flowGraphSceneTickEventBlock-DSXuxD_7.js"},{"url":"/app/assets/flowGraphSendCustomEventBlock-BM8VLA74.js"},{"url":"/app/assets/flowGraphSequenceBlock-hJTseNIe.js"},{"url":"/app/assets/flowGraphSetDelayBlock-ClCNX--Z.js"},{"url":"/app/assets/flowGraphSetPropertyBlock-CcmpRMjY.js"},{"url":"/app/assets/flowGraphSetVariableBlock-DfCjhyyB.js"},{"url":"/app/assets/flowGraphStopAnimationBlock-CUXWb-Si.js"},{"url":"/app/assets/flowGraphSwitchBlock-uFzEF7Cx.js"},{"url":"/app/assets/flowGraphThrottleBlock-DI7HfdSO.js"},{"url":"/app/assets/flowGraphTransformCoordinatesSystemBlock-CL552VQg.js"},{"url":"/app/assets/flowGraphTypeToTypeBlocks-CgWF94n7.js"},{"url":"/app/assets/flowGraphUnaryOperationBlock-ORnYKHbS.js"},{"url":"/app/assets/flowGraphVectorMathBlocks-C7VLHS70.js"},{"url":"/app/assets/flowGraphWaitAllBlock-Df55AocL.js"},{"url":"/app/assets/flowGraphWhileLoopBlock-BFBBiyrk.js"},{"url":"/app/assets/GlobeOverlay-CZ0Q8zPc.css"},{"url":"/app/assets/GlobeOverlay-TlI61_pq.js"},{"url":"/app/assets/glTFLoaderAnimation-qcPL8LS_.js"},{"url":"/app/assets/google-D43npPGg.js"},{"url":"/app/assets/google-xHymeLgs.wasm"},{"url":"/app/assets/googlePreparation.worker-sGqikEbA.js"},{"url":"/app/assets/ground-CF29-xhB.wasm"},{"url":"/app/assets/groundBvh.worker-C5gd0nwv.js"},{"url":"/app/assets/guid-BXdVC_j_.js"},{"url":"/app/assets/hdrTextureLoader-7SJ7c3aq.js"},{"url":"/app/assets/iesTextureLoader-ELzMbfkv.js"},{"url":"/app/assets/imageProcessing-sVNWbZEE.js"},{"url":"/app/assets/index-CGft3c-4.css"},{"url":"/app/assets/index-D5VNZGZw.js"},{"url":"/app/assets/index.babylonjs-BZmpNHny.js"},{"url":"/app/assets/index.core-plugins-6SPqBI3G.js"},{"url":"/app/assets/instancedMesh-DrnPUW9N.js"},{"url":"/app/assets/ktxTextureLoader-CnNFTqBU.js"},{"url":"/app/assets/light-DRhKeSWO.js"},{"url":"/app/assets/lightConstants-CNojen40.js"},{"url":"/app/assets/LoaderBase-ATuDWTDB-Dma9wrKU.js"},{"url":"/app/assets/logger-CuBYPcDK.js"},{"url":"/app/assets/manifest-BoWgGYwe.js"},{"url":"/app/assets/material.detailMapConfiguration-CTRwWmb1.js"},{"url":"/app/assets/materialDefines-Du3ct7bt.js"},{"url":"/app/assets/materialPluginBase-CgGpwL0p.js"},{"url":"/app/assets/math.axis-BC8rv4_x.js"},{"url":"/app/assets/math.color-Ccaij935.js"},{"url":"/app/assets/math.frustum-9baFWZxj.js"},{"url":"/app/assets/math.path-BnUPJfuR.js"},{"url":"/app/assets/math.plane-DA2QKE_X.js"},{"url":"/app/assets/math.scalar.functions-lnL7TJ7T.js"},{"url":"/app/assets/math.size-D0gDANMB.js"},{"url":"/app/assets/math.vector-cXUysvte.js"},{"url":"/app/assets/math.viewport-tKmg2MKG.js"},{"url":"/app/assets/mesh-D1GOpl53.js"},{"url":"/app/assets/mesh.vertexData.functions-CD4JOR2q.js"},{"url":"/app/assets/miniViewerCpu-5U0qgaY-.js"},{"url":"/app/assets/node-ByNcla8-.js"},{"url":"/app/assets/observable-BmPG9gPP.js"},{"url":"/app/assets/openpbrMaterial-CZYUHg8D.js"},{"url":"/app/assets/openpbrMaterialLoadingAdapter-DsWfAo_a.js"},{"url":"/app/assets/pbrMaterial-vwk4doTK.js"},{"url":"/app/assets/pbrMaterialLoadingAdapter-CaOAki_Y.js"},{"url":"/app/assets/pointerEvents-eWS9Fuue.js"},{"url":"/app/assets/poseEditTab-0T241VFP.js"},{"url":"/app/assets/precisionDate-CfCevjl-.js"},{"url":"/app/assets/preload-helper-yvApXQsr.js"},{"url":"/app/assets/pushMaterial-C-lCyr3o.js"},{"url":"/app/assets/raster-DlwdWSMe.wasm"},{"url":"/app/assets/react-dom-ByqcrMAm.js"},{"url":"/app/assets/redact-CJuC-jkP.js"},{"url":"/app/assets/resolution-Dt4792ov.js"},{"url":"/app/assets/rolldown-runtime-hePW80VL.js"},{"url":"/app/assets/scene-BHbZ1jy1.js"},{"url":"/app/assets/scenes-B_jGufx9.js"},{"url":"/app/assets/screenshotTools-DdOghXPo.js"},{"url":"/app/assets/shaderLanguage-CsgORKnQ.js"},{"url":"/app/assets/shaderMaterial-BNEgSDmZ.js"},{"url":"/app/assets/shadowLight-PY3reXSt.js"},{"url":"/app/assets/sky-CRaPsUzR.wasm"},{"url":"/app/assets/sky-shared-D-4V-MY1.wasm"},{"url":"/app/assets/skyEvaluation.worker-CnjsS4w3.js"},{"url":"/app/assets/skySharedHelper.worker-BqIP9ECd.js"},{"url":"/app/assets/spatialWebAudio-DmiRWwlf.js"},{"url":"/app/assets/spatialWebAudioUpdaterComponent-DwwURXSX.js"},{"url":"/app/assets/src-BHbuBIvd.js"},{"url":"/app/assets/src-Bm--Zd7-.js"},{"url":"/app/assets/standardMaterial-CEfVrVZe.js"},{"url":"/app/assets/terrain-BV6hpVhg.wasm"},{"url":"/app/assets/terrainDecode.worker-B9yfqcw4.js"},{"url":"/app/assets/terrainHeights.worker-B_agW0LG.js"},{"url":"/app/assets/terrainMesh.worker-BpQtO8Wo.js"},{"url":"/app/assets/terrainRegionOverlay-B0hm5SfR.js"},{"url":"/app/assets/texture-DxFfqGJn.js"},{"url":"/app/assets/textureTools-D3eB0c4U.js"},{"url":"/app/assets/tgaTextureLoader-CqhhocF6.js"},{"url":"/app/assets/thinEngine-BRCpPE9z.js"},{"url":"/app/assets/thumbnailBackend-BpaImooV.js"},{"url":"/app/assets/thumbnailOcclusion-Dq7SNB76.js"},{"url":"/app/assets/thumbnailWebGl-D6T6HCF8.js"},{"url":"/app/assets/thumbnailWebGpu-Bpnx-pyu.js"},{"url":"/app/assets/tier0-BkT7rtHM.js"},{"url":"/app/assets/tier1-CTS8wASU.js"},{"url":"/app/assets/tier2-VXB6WqZn.js"},{"url":"/app/assets/tools-C5Tkb9vC.js"},{"url":"/app/assets/tools.functions-CKTIUubN.js"},{"url":"/app/assets/typeStore-Cu_sj2zM.js"},{"url":"/app/assets/ui-Ga_zNgyN.js"},{"url":"/app/assets/vectorDecode.worker-Drfbwpvt.js"},{"url":"/app/assets/viewer-BJ_UZNVI.js"},{"url":"/app/assets/webAudioBaseSubGraph-2eYQOAG9.js"},{"url":"/app/assets/webAudioBus-Dui7VtRj.js"},{"url":"/app/assets/webAudioMainBus-DWbBAVhd.js"},{"url":"/app/assets/webAudioSoundSource-DZD4A5NC.js"},{"url":"/app/assets/webAudioStaticSound-B7fh76J9.js"},{"url":"/app/assets/webAudioStreamingSound-Cd0oV3Tx.js"},{"url":"/app/assets/webRequest-dqz0dHXK.js"},{"url":"/app/assets/workerPool-Dva09jEo.js"}],"retainedFiles":[]});
