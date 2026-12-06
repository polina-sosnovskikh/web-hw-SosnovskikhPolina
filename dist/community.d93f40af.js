// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  function $parcel$resolve(url) {  url = importMap[url] || url;  return import.meta.resolve(distDir + url);}newRequire.resolve = $parcel$resolve;

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"jiBci":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "831b0150d93f40af";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"6Vl94":[function(require,module,exports,__globalThis) {
var _symptomsJs = require("./symptoms.js");
var _ratingJs = require("./rating.js");
var _medicationsJs = require("./medications.js");
var _calendarJs = require("./calendar.js");
var _forecastJs = require("./forecast.js");
var _mapJs = require("./map.js");
var _communityJs = require("./community.js");
var _settingsJs = require("./settings.js");
var _reportJs = require("./report.js");
var _landingJs = require("./landing.js");
var _searchJs = require("./search.js");
document.addEventListener('DOMContentLoaded', ()=>{
    if (document.querySelector('.landing-body')) {
        (0, _landingJs.initLanding)();
        return;
    }
    // Главная страница
    if (document.getElementById('symptoms-accordion')) {
        (0, _symptomsJs.renderSymptomsAccordion)();
        (0, _symptomsJs.renderTodaySymptoms)();
        (0, _ratingJs.initRating)();
        (0, _medicationsJs.initMedications)();
        (0, _calendarJs.initCalendar)();
        (0, _reportJs.initReport)();
        (0, _searchJs.initSearch)();
    }
    // Страница прогноза
    if (document.querySelector('.forecast-intro')) (0, _forecastJs.initForecast)();
    // Страница карты
    if (document.querySelector('.map-area')) (0, _mapJs.initMap)();
    // Страница сообщества
    if (document.querySelector('.feed__list')) (0, _communityJs.initCommunity)();
    // Страница настроек 
    if (document.querySelector('.profile')) (0, _settingsJs.initSettings)();
});

},{"./symptoms.js":"dcYqw","./rating.js":"3EW99","./medications.js":"2SNZz","./calendar.js":"dZ40l","./forecast.js":"hcUog","./map.js":"cOOKn","./community.js":"5tviK","./settings.js":"2LdEB","./report.js":"9GnvN","./landing.js":"eKEF0","./search.js":"eLmYW"}],"dcYqw":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// Рендер аккордеона симптомов
parcelHelpers.export(exports, "renderSymptomsAccordion", ()=>renderSymptomsAccordion);
// Рендер блока "Симптомы сегодня"
parcelHelpers.export(exports, "renderTodaySymptoms", ()=>renderTodaySymptoms);
// Кнопка "Изменить" — раскрывает аккордеон
parcelHelpers.export(exports, "attachEditSymptomsButton", ()=>attachEditSymptomsButton);
var _dataJs = require("./data.js");
var _storageJs = require("./storage.js");
let currentExpandedCategory = null;
function renderSymptomsAccordion() {
    const container = document.getElementById('symptoms-accordion');
    if (!container) return;
    const viewDate = (0, _storageJs.getViewDate)(); // Читаем просматриваемую дату
    const dayData = (0, _storageJs.getDayData)(viewDate);
    const selectedSymptoms = dayData.symptoms || [];
    container.innerHTML = (0, _dataJs.symptomsData).map((category)=>{
        const isExpanded = currentExpandedCategory === category.category;
        return `
                <div class="symptom-category" data-category="${category.category}">
                    <button class="symptom-category__header ${isExpanded ? 'symptom-category__header--active' : ''}" type="button">
                        <span class="symptom-category__arrow">${isExpanded ? "\u25BC\uFE0E" : "\u25B6\uFE0E"}</span>
                        <span class="symptom-category__name">${category.category}</span>
                    </button>
                    ${isExpanded ? `<div class="symptom-category__items">
                                ${category.items.map((item)=>`
                                    <label class="symptom-item">
                                        <input 
                                            type="checkbox" 
                                            class="symptom-item__checkbox" 
                                            data-id="${item.id}" 
                                            data-name="${item.name}" 
                                            data-category="${category.category}"
                                            ${selectedSymptoms.includes(item.id) ? 'checked' : ''}
                                        >
                                        <span class="symptom-item__name">${item.name}</span>
                                    </label>
                                `).join('')}
                            </div>` : ''}
                </div>
            `;
    }).join('');
    // Навешиваем обработчики после рендера
    attachAccordionHandlers();
    attachCheckboxHandlers();
}
function attachAccordionHandlers() {
    const headers = document.querySelectorAll('.symptom-category__header');
    headers.forEach((header)=>{
        header.addEventListener('click', (e)=>{
            e.preventDefault();
            const category = header.closest('.symptom-category').dataset.category;
            currentExpandedCategory = currentExpandedCategory === category ? null : category;
            renderSymptomsAccordion();
        });
    });
}
function attachCheckboxHandlers() {
    const checkboxes = document.querySelectorAll('.symptom-item__checkbox');
    checkboxes.forEach((checkbox)=>{
        checkbox.addEventListener('change', (e)=>{
            const symptomId = e.target.dataset.id;
            const viewDate = (0, _storageJs.getViewDate)(); // Используем просматриваемую дату
            const dayData = (0, _storageJs.getDayData)(viewDate);
            const symptoms = dayData.symptoms || [];
            if (e.target.checked) {
                if (!symptoms.includes(symptomId)) symptoms.push(symptomId);
            } else {
                const filtered = symptoms.filter((id)=>id !== symptomId);
                dayData.symptoms = filtered;
            }
            if (e.target.checked && !dayData.symptoms.includes(symptomId)) dayData.symptoms = symptoms;
            (0, _storageJs.saveDayData)(viewDate, {
                symptoms: dayData.symptoms
            }); // Сохраняем за нужную дату
            renderTodaySymptoms();
        });
    });
}
function renderTodaySymptoms() {
    const container = document.getElementById('today-symptoms-list');
    if (!container) return;
    const viewDate = (0, _storageJs.getViewDate)(); // Используем просматриваемую дату
    const dayData = (0, _storageJs.getDayData)(viewDate);
    const symptoms = dayData.symptoms || [];
    if (symptoms.length === 0) {
        container.innerHTML = '<p class="today-symptoms-empty">\u0421\u0438\u043C\u043F\u0442\u043E\u043C\u044B \u043D\u0435 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B</p>';
        return;
    }
    container.innerHTML = symptoms.map((symptomId)=>{
        const symptomInfo = findSymptomById(symptomId);
        if (!symptomInfo) return '';
        const colorClass = getColorClass(symptomInfo.category);
        const icon = (0, _dataJs.symptomIcons)[symptomId] || "\u2022";
        return `
                <div class="symptom-card-main" data-symptom-id="${symptomId}">
                    <div class="symptom-card-main__icon ${colorClass}">
                        <span>${icon}</span>
                    </div>
                    <span class="symptom-card-main__category">${symptomInfo.category}</span>
                    <span class="symptom-card-main__text">${symptomInfo.name}</span>
                    <button class="symptom-card-main__more" data-remove="${symptomId}" type="button" aria-label="\u{423}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{44C}">\xd7</button>
                </div>
            `;
    }).join('');
    // Обработчики удаления
    document.querySelectorAll('[data-remove]').forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            const symptomId = btn.dataset.remove;
            removeSymptom(symptomId);
        });
    });
}
function removeSymptom(symptomId) {
    const viewDate = (0, _storageJs.getViewDate)(); // Используем просматриваемую дату
    const dayData = (0, _storageJs.getDayData)(viewDate);
    dayData.symptoms = (dayData.symptoms || []).filter((id)=>id !== symptomId);
    (0, _storageJs.saveDayData)(viewDate, {
        symptoms: dayData.symptoms
    });
    // Снимаем галочку в аккордеоне
    const checkbox = document.querySelector(`.symptom-item__checkbox[data-id="${symptomId}"]`);
    if (checkbox) checkbox.checked = false;
    renderTodaySymptoms();
}
function findSymptomById(id) {
    for (const category of (0, _dataJs.symptomsData)){
        const item = category.items.find((i)=>i.id === id);
        if (item) return {
            ...item,
            category: category.category
        };
    }
    return null;
}
function getColorClass(category) {
    const map = {
        "\u0413\u043E\u043B\u043E\u0432\u0430": 'symptom-card-main__icon--runny',
        "\u0413\u043B\u0430\u0437\u0430": 'symptom-card-main__icon--eyes',
        "\u041D\u043E\u0441": 'symptom-card-main__icon--cough',
        "\u0413\u043E\u0440\u043B\u043E": 'symptom-card-main__icon--runny',
        "\u041B\u0435\u0433\u043A\u0438\u0435": 'symptom-card-main__icon--runny',
        "\u041A\u043E\u0436\u0430": 'symptom-card-main__icon--eyes'
    };
    return map[category] || 'symptom-card-main__icon--runny';
}
function attachEditSymptomsButton() {
    const btn = document.getElementById('edit-symptoms-btn');
    if (!btn) return;
    btn.addEventListener('click', ()=>{
        currentExpandedCategory = currentExpandedCategory ? null : (0, _dataJs.symptomsData)[0].category;
        renderSymptomsAccordion();
        // Прокручиваем к аккордеону
        document.getElementById('symptoms-accordion')?.scrollIntoView({
            behavior: 'smooth'
        });
    });
}

},{"./data.js":"c1tTT","./storage.js":"fA7Ny","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"c1tTT":[function(require,module,exports,__globalThis) {
// Данные о симптомах по категориям
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "symptomsData", ()=>symptomsData);
parcelHelpers.export(exports, "symptomIcons", ()=>symptomIcons);
parcelHelpers.export(exports, "symptomColors", ()=>symptomColors);
const symptomsData = [
    {
        category: "\u0413\u043E\u043B\u043E\u0432\u0430",
        items: [
            {
                id: 'headache',
                name: "\u0413\u043E\u043B\u043E\u0432\u043D\u0430\u044F \u0431\u043E\u043B\u044C"
            },
            {
                id: 'fever',
                name: "\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430"
            },
            {
                id: 'fatigue',
                name: "\u041E\u0431\u0449\u0435\u0435 \u043D\u0435\u0434\u043E\u043C\u043E\u0433\u0430\u043D\u0438\u0435"
            }
        ]
    },
    {
        category: "\u0413\u043B\u0430\u0437\u0430",
        items: [
            {
                id: 'tearing',
                name: "\u0421\u043B\u0435\u0437\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u0435"
            },
            {
                id: 'itching-eyes',
                name: "\u0417\u0443\u0434"
            },
            {
                id: 'redness',
                name: "\u041F\u043E\u043A\u0440\u0430\u0441\u043D\u0435\u043D\u0438\u044F"
            },
            {
                id: 'swelling-eyes',
                name: "\u041E\u0442\u0435\u043A"
            },
            {
                id: 'bruises',
                name: "\u0421\u0438\u043D\u044F\u043A\u0438"
            }
        ]
    },
    {
        category: "\u041D\u043E\u0441",
        items: [
            {
                id: 'itching-nose',
                name: "\u0417\u0443\u0434"
            },
            {
                id: 'congestion',
                name: "\u0417\u0430\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u044C"
            },
            {
                id: 'rhinorrhea',
                name: "\u0420\u0438\u043D\u043E\u0440\u0435\u044F"
            },
            {
                id: 'sneezing-low',
                name: "\u0427\u0438\u0445\u0430\u043D\u0438\u044F (\u0434\u043E 10 \u0440\u0430\u0437 \u043F\u043E\u0434\u0440\u044F\u0434)"
            },
            {
                id: 'sneezing-high',
                name: "\u0427\u0438\u0445\u0430\u043D\u0438\u044F (\u043E\u0442 10 \u0440\u0430\u0437 \u043F\u043E\u0434\u0440\u044F\u0434)"
            },
            {
                id: 'bleeding',
                name: "\u041A\u0440\u043E\u0432\u043E\u0442\u0435\u0447\u0435\u043D\u0438\u044F"
            }
        ]
    },
    {
        category: "\u0413\u043E\u0440\u043B\u043E",
        items: [
            {
                id: 'sore-throat',
                name: "\u0411\u043E\u043B\u044C \u0432 \u0433\u043E\u0440\u043B\u0435"
            },
            {
                id: 'tickling',
                name: "\u041F\u0435\u0440\u0448\u0435\u043D\u0438\u0435 \u0432 \u0433\u043E\u0440\u043B\u0435"
            },
            {
                id: 'dry-cough',
                name: "\u0421\u0443\u0445\u043E\u0439 \u043A\u0430\u0448\u0435\u043B\u044C"
            },
            {
                id: 'wet-cough',
                name: "\u041C\u043E\u043A\u0440\u044B\u0439 \u043A\u0430\u0448\u0435\u043B\u044C"
            },
            {
                id: 'swelling-throat',
                name: "\u041E\u0442\u0435\u043A"
            }
        ]
    },
    {
        category: "\u041B\u0435\u0433\u043A\u0438\u0435",
        items: [
            {
                id: 'wheezing',
                name: "\u0425\u0440\u0438\u043F\u044B"
            },
            {
                id: 'breathing-difficulty',
                name: "\u0417\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435"
            },
            {
                id: 'asthma-attacks',
                name: "\u041F\u0440\u0438\u0441\u0442\u0443\u043F\u044B \u0443\u0434\u0443\u0448\u044C\u044F"
            }
        ]
    },
    {
        category: "\u041A\u043E\u0436\u0430",
        items: [
            {
                id: 'skin-itching',
                name: "\u0417\u0443\u0434"
            },
            {
                id: 'dermatitis',
                name: "\u0414\u0435\u0440\u043C\u0430\u0442\u0438\u0442"
            }
        ]
    }
];
const symptomIcons = {
    'headache': "\uD83E\uDD15",
    'fever': "\uD83C\uDF21\uFE0F",
    'fatigue': "\uD83D\uDE34",
    'tearing': "\uD83D\uDCA7",
    'itching-eyes': "\uD83D\uDC41\uFE0F",
    'redness': "\uD83D\uDD34",
    'swelling-eyes': "\uD83D\uDE35",
    'bruises': "\uD83D\uDFE3",
    'itching-nose': "\uD83D\uDC43",
    'congestion': "\uD83E\uDD27",
    'rhinorrhea': "\uD83D\uDCA6",
    'sneezing-low': "\uD83E\uDD27",
    'sneezing-high': "\uD83E\uDD27",
    'bleeding': "\uD83E\uDE78",
    'sore-throat': "\uD83D\uDE37",
    'tickling': "\uD83D\uDDE3\uFE0F",
    'dry-cough': "\uD83D\uDE37",
    'wet-cough': "\uD83E\uDD12",
    'swelling-throat': "\uD83D\uDE36",
    'wheezing': "\uD83D\uDCA8",
    'breathing-difficulty': "\u200D\uD83D\uDCA8",
    'asthma-attacks': "\uD83C\uDD98",
    'skin-itching': "\u270B",
    'dermatitis': "\uD83D\uDD34"
};
const symptomColors = {
    "\u0413\u043E\u043B\u043E\u0432\u0430": "var(--\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439-\u043C\u044F\u0442\u043D\u044B\u0439)",
    "\u0413\u043B\u0430\u0437\u0430": "var(--\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439-\u0436\u0435\u043B\u0442\u044B\u0439)",
    "\u041D\u043E\u0441": "var(--\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439-\u0436\u0435\u043B\u0442\u044B\u0439)",
    "\u0413\u043E\u0440\u043B\u043E": "var(--\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439-\u043C\u044F\u0442\u043D\u044B\u0439)",
    "\u041B\u0435\u0433\u043A\u0438\u0435": "var(--\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439-\u043C\u044F\u0442\u043D\u044B\u0439)",
    "\u041A\u043E\u0436\u0430": "var(--\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439-\u0436\u0435\u043B\u0442\u044B\u0439)"
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"fA7Ny":[function(require,module,exports,__globalThis) {
// Ключ для localStorage
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "getViewDate", ()=>getViewDate);
parcelHelpers.export(exports, "setViewDate", ()=>setViewDate);
// ========================================
// РАБОТА С ДАННЫМИ
// ========================================
// Получаем данные за конкретную дату (формат: YYYY-MM-DD)
parcelHelpers.export(exports, "getDayData", ()=>getDayData);
// Сохраняем данные за конкретную дату
parcelHelpers.export(exports, "saveDayData", ()=>saveDayData);
// Получаем все данные
parcelHelpers.export(exports, "getAllData", ()=>getAllData);
// Получаем сегодняшнюю дату в формате YYYY-MM-DD
parcelHelpers.export(exports, "getTodayString", ()=>getTodayString);
// Форматируем дату
parcelHelpers.export(exports, "formatDate", ()=>formatDate);
// Проверяем, является ли дата прошедшей (не в будущем)
parcelHelpers.export(exports, "isPastDate", ()=>isPastDate);
const STORAGE_KEY = 'vremya_tsveti_data';
// ========================================
// СОСТОЯНИЕ ПРОСМАТРИВАЕМОЙ ДАТЫ
// ========================================
let currentViewDate = getTodayString(); // По умолчанию смотрим сегодня
function getViewDate() {
    return currentViewDate;
}
function setViewDate(date) {
    currentViewDate = date;
}
function getDayData(date) {
    try {
        const allData = getAllData();
        const dayData = allData[date] || {};
        // Валидация полей — защита от повреждённых данных
        return {
            symptoms: Array.isArray(dayData.symptoms) ? dayData.symptoms : [],
            medications: Array.isArray(dayData.medications) ? dayData.medications : [],
            rating: typeof dayData.rating === 'number' && dayData.rating >= 1 && dayData.rating <= 5 ? dayData.rating : null
        };
    } catch (e) {
        console.error("storage.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0447\u0442\u0435\u043D\u0438\u044F \u0434\u0430\u043D\u043D\u044B\u0445 \u0437\u0430 \u0434\u0430\u0442\u0443", date, e);
        return {
            symptoms: [],
            medications: [],
            rating: null
        };
    }
}
function saveDayData(date, data) {
    try {
        const allData = getAllData();
        allData[date] = {
            ...allData[date],
            ...data
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
    } catch (e) {
        console.error("storage.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0434\u0430\u043D\u043D\u044B\u0445:", e);
    }
}
function getAllData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        // Валидация: проверяем, что это объект
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
            console.warn("storage.js: \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 localStorage \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B, \u043E\u0447\u0438\u0449\u0430\u0435\u043C");
            localStorage.removeItem(STORAGE_KEY);
            return {};
        }
        return parsed;
    } catch (e) {
        console.error("storage.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0430\u0440\u0441\u0438\u043D\u0433\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 \u0438\u0437 localStorage:", e);
        // Очищаем битые данные
        localStorage.removeItem(STORAGE_KEY);
        return {};
    }
}
function getTodayString() {
    const today = new Date();
    return formatDate(today);
}
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
function isPastDate(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate <= today;
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3EW99":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initRating", ()=>initRating);
var _storageJs = require("./storage.js");
var _apiJs = require("./api.js");
var _medicationsJs = require("./medications.js");
const greenImg = new URL(require("9de5a0c576d60f4c")).href;
const yellowImg = new URL(require("a11c6599eb1cb125")).href;
const redImg = new URL(require("a7ad1ed838f67865")).href;
const mascotImages = {
    green: greenImg,
    yellow: yellowImg,
    red: redImg
};
let selectedRating = null;
let isEventsAttached = false;
function initRating() {
    const buttons = document.querySelectorAll('#rating-buttons .rating-btn');
    const mascot = document.getElementById('rating-mascot');
    const submitBtn = document.getElementById('rating-submit');
    const ratingContainer = document.getElementById('rating-buttons');
    const messageEl = document.getElementById('rating-saved-message');
    if (!buttons.length || !mascot || !submitBtn || !ratingContainer) return;
    const viewDate = (0, _storageJs.getViewDate)();
    const today = (0, _storageJs.getTodayString)();
    const isToday = viewDate === today;
    const dayData = (0, _storageJs.getDayData)(viewDate);
    if (dayData && typeof dayData.rating === 'number' && dayData.rating >= 1 && dayData.rating <= 5) {
        selectedRating = dayData.rating;
        updateRatingUI(selectedRating);
        if (isToday) {
            showSavedMessage();
            disableSubmitButton();
        }
    } else {
        selectedRating = null;
        mascot.src = mascotImages.green;
        buttons.forEach((btn)=>{
            btn.classList.remove('rating-btn--active', 'rating-btn--green', 'rating-btn--yellow', 'rating-btn--red');
        });
        if (messageEl) messageEl.textContent = '';
        enableSubmitButton();
    }
    if (isToday) {
        ratingContainer.style.pointerEvents = 'auto';
        ratingContainer.style.opacity = '1';
        if (!dayData || typeof dayData.rating !== 'number') enableSubmitButton();
    } else {
        ratingContainer.style.pointerEvents = 'none';
        ratingContainer.style.opacity = '0.5';
        submitBtn.textContent = "\u041E\u0446\u0435\u043D\u0438\u0432\u0430\u0442\u044C \u0441\u0430\u043C\u043E\u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0435 \u043D\u0443\u0436\u043D\u043E \u0434\u0435\u043D\u044C \u0432 \u0434\u0435\u043D\u044C";
        submitBtn.style.cssText = "font-family: 'Montserrat', sans-serif; background-color: #f0f0f0; color: #888; cursor: default; font-size: 0.85rem; white-space: normal; line-height: 1.3; height: auto; padding: 12px 16px; font-weight: 500;";
    }
    if (!isEventsAttached) {
        attachRatingEvents();
        isEventsAttached = true;
    }
}
function attachRatingEvents() {
    const buttons = document.querySelectorAll('#rating-buttons .rating-btn');
    const submitBtn = document.getElementById('rating-submit');
    buttons.forEach((btn)=>{
        btn.addEventListener('click', (e)=>{
            if ((0, _storageJs.getViewDate)() !== (0, _storageJs.getTodayString)()) return;
            const value = parseInt(btn.dataset.value);
            selectedRating = value;
            updateRatingUI(value);
        });
    });
    submitBtn.addEventListener('click', async ()=>{
        if ((0, _storageJs.getViewDate)() !== (0, _storageJs.getTodayString)()) return;
        if (!selectedRating) {
            (0, _medicationsJs.showMedicationModal)({
                title: "\u041E\u0446\u0435\u043D\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430",
                message: "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0446\u0435\u043D\u043A\u0443 \u043E\u0442 1 \u0434\u043E 5",
                confirmText: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E"
            });
            return;
        }
        const today = (0, _storageJs.getTodayString)();
        submitBtn.disabled = true;
        submitBtn.textContent = "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026";
        submitBtn.style.opacity = '0.7';
        try {
            await (0, _apiJs.api).saveRating(selectedRating, today);
            console.log("\u2705 \u041E\u0446\u0435\u043D\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435");
        } catch (error) {
            console.warn("\u26A0\uFE0F \u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E:", error);
        }
        (0, _storageJs.saveDayData)(today, {
            rating: selectedRating
        });
        showSavedMessage();
        disableSubmitButton();
    });
}
function updateRatingUI(value) {
    const buttons = document.querySelectorAll('#rating-buttons .rating-btn');
    const mascot = document.getElementById('rating-mascot');
    buttons.forEach((btn)=>{
        const btnValue = parseInt(btn.dataset.value);
        btn.classList.remove('rating-btn--active', 'rating-btn--green', 'rating-btn--yellow', 'rating-btn--red');
        if (btnValue === value) {
            btn.classList.add('rating-btn--active');
            if (value >= 4) btn.classList.add('rating-btn--green');
            else if (value === 3) btn.classList.add('rating-btn--yellow');
            else btn.classList.add('rating-btn--red');
        }
    });
    if (!mascot) return;
    mascot.style.opacity = '0';
    setTimeout(()=>{
        if (value >= 4) mascot.src = mascotImages.green;
        else if (value === 3) mascot.src = mascotImages.yellow;
        else mascot.src = mascotImages.red;
        mascot.style.opacity = '1';
    }, 200);
}
function showSavedMessage() {
    const messageEl = document.getElementById('rating-saved-message');
    if (!messageEl) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long'
    });
    const timeStr = now.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
    messageEl.textContent = `\u{412}\u{44B} \u{443}\u{436}\u{435} \u{43E}\u{446}\u{435}\u{43D}\u{438}\u{43B}\u{438} \u{441}\u{432}\u{43E}\u{451} \u{441}\u{430}\u{43C}\u{43E}\u{447}\u{443}\u{432}\u{441}\u{442}\u{432}\u{438}\u{435} \u{437}\u{430} ${dateStr} ${timeStr}, \u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{430}\u{44F} \u{43E}\u{442}\u{43C}\u{435}\u{442}\u{43A}\u{430} \u{437}\u{430}\u{432}\u{442}\u{440}\u{430}`;
}
function disableSubmitButton() {
    const submitBtn = document.getElementById('rating-submit');
    if (!submitBtn) return;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.5';
    submitBtn.style.cursor = 'not-allowed';
    submitBtn.style.pointerEvents = 'none';
}
function enableSubmitButton() {
    const submitBtn = document.getElementById('rating-submit');
    if (!submitBtn) return;
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    submitBtn.style.cursor = 'pointer';
    submitBtn.style.pointerEvents = 'auto';
    submitBtn.textContent = "\u0413\u043E\u0442\u043E\u0432\u043E";
    submitBtn.style.cssText = '';
}

},{"./storage.js":"fA7Ny","./api.js":"4Mmna","9de5a0c576d60f4c":"iSLt7","a11c6599eb1cb125":"6qZqj","a7ad1ed838f67865":"9VmPj","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT","./medications.js":"2SNZz"}],"4Mmna":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "api", ()=>api);
const API_BASE = 'http://localhost:3001/api';
const API_ENDPOINTS = {
    WEATHER: 'https://api.open-meteo.com/v1/forecast'
};
const SPB_COORDS = {
    lat: 59.93,
    lon: 30.31
};
const CURRENT_USER = 'polina';
const api = {
    async getWeather () {
        const params = new URLSearchParams({
            latitude: SPB_COORDS.lat,
            longitude: SPB_COORDS.lon,
            current: 'temperature_2m,wind_speed_10m,relative_humidity_2m',
            timezone: 'Europe/Moscow',
            forecast_days: '1'
        });
        const res = await fetch(`${API_ENDPOINTS.WEATHER}?${params}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async saveRating (rating, date) {
        const res = await fetch(`${API_BASE}/ratings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                rating,
                date,
                userId: CURRENT_USER
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async getPosts () {
        const res = await fetch(`${API_BASE}/posts`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async createPost (text) {
        const res = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text,
                author: "\u0412\u044B",
                userId: CURRENT_USER
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async toggleLike (postId) {
        const res = await fetch(`${API_BASE}/posts/${postId}/like`, {
            method: 'PUT'
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    // ========================================
    // НАСТРОЙКИ
    // ========================================
    async getSettings () {
        const res = await fetch(`${API_BASE}/settings`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async updateSettings (partial) {
        const res = await fetch(`${API_BASE}/settings`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(partial)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async updateUserName (name) {
        const res = await fetch(`${API_BASE}/settings/name`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async getAllergens () {
        const res = await fetch(`${API_BASE}/settings/allergens`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async saveAllergens (allergens) {
        const res = await fetch(`${API_BASE}/settings/allergens`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                allergens
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async saveToggles (toggles) {
        const res = await fetch(`${API_BASE}/settings/toggles`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                toggles
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async saveSurvey (surveyData) {
        const res = await fetch(`${API_BASE}/settings/survey`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(surveyData)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async getSurvey () {
        const res = await fetch(`${API_BASE}/settings/survey`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    },
    async saveContactEmail (email) {
        const res = await fetch(`${API_BASE}/settings/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    }
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"iSLt7":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("good_green_main.e58f2972.png") + "?" + Date.now();

},{}],"6qZqj":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("med_yellow_main.99e93346.png") + "?" + Date.now();

},{}],"9VmPj":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("bad_red_main.3277a506.png") + "?" + Date.now();

},{}],"2SNZz":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// ========================================
// МОДАЛЬНОЕ ОКНО (встроено в файл)
// ========================================
parcelHelpers.export(exports, "showMedicationModal", ()=>showMedicationModal);
// ========================================
// ОСНОВНОЙ КОД
// ========================================
parcelHelpers.export(exports, "initMedications", ()=>initMedications);
parcelHelpers.export(exports, "renderMedications", ()=>renderMedications);
var _storageJs = require("./storage.js");
// ========================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ========================================
// Экранирование HTML для защиты от XSS
function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&<>"']/g, (tag)=>({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        })[tag]);
}
// Формируем умный текст для бейджа в зависимости от выбранной даты
function getBadgeText(takenCount, totalCount) {
    const viewDate = (0, _storageJs.getViewDate)();
    const today = (0, _storageJs.getTodayString)();
    let suffix = '';
    if (viewDate === today) suffix = "\u0441\u0435\u0433\u043E\u0434\u043D\u044F";
    else {
        // Проверяем, вчера ли это
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = (0, _storageJs.formatDate)(yesterday);
        if (viewDate === yesterdayStr) suffix = "\u0432\u0447\u0435\u0440\u0430";
        else {
            // Форматируем дату красиво: "15 мая"
            const date = new Date(viewDate);
            const day = date.getDate();
            const months = [
                "\u044F\u043D\u0432",
                "\u0444\u0435\u0432",
                "\u043C\u0430\u0440",
                "\u0430\u043F\u0440",
                "\u043C\u0430\u0439",
                "\u0438\u044E\u043D",
                "\u0438\u044E\u043B",
                "\u0430\u0432\u0433",
                "\u0441\u0435\u043D",
                "\u043E\u043A\u0442",
                "\u043D\u043E\u044F",
                "\u0434\u0435\u043A"
            ];
            const month = months[date.getMonth()];
            suffix = `\u{437}\u{430} ${day} ${month}`;
        }
    }
    return `${takenCount}/${totalCount} ${suffix}`;
}
function showMedicationModal({ title = "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435", message = '', confirmText = "\u041F\u043E\u043D\u044F\u0442\u043D\u043E" } = {}) {
    return new Promise((resolve)=>{
        const oldOverlay = document.querySelector('.med-modal-overlay');
        if (oldOverlay) oldOverlay.remove();
        const overlay = document.createElement('div');
        overlay.className = 'med-modal-overlay';
        overlay.innerHTML = `
            <div class="med-modal">
                <button class="med-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <h3 class="med-modal__title">${escapeHTML(title)}</h3>
                ${message ? `<p class="med-modal__message">${escapeHTML(message)}</p>` : ''}
                <div class="med-modal__buttons">
                    <button class="med-modal__btn med-modal__btn--confirm" data-action="confirm">
                        ${escapeHTML(confirmText)}
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(()=>{
            overlay.classList.add('med-modal-overlay--active');
        });
        const close = ()=>{
            overlay.classList.remove('med-modal-overlay--active');
            setTimeout(()=>{
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
            resolve(true);
        };
        const closeBtn = overlay.querySelector('.med-modal__close');
        const confirmBtn = overlay.querySelector('[data-action="confirm"]');
        closeBtn.addEventListener('click', close);
        confirmBtn.addEventListener('click', close);
        overlay.addEventListener('click', (e)=>{
            if (e.target === overlay) close();
        });
        const handleEscape = (e)=>{
            if (e.key === 'Escape') {
                close();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
}
function initMedications() {
    const list = document.getElementById('medications-list');
    if (!list) return;
    const viewDate = (0, _storageJs.getViewDate)();
    const dayData = (0, _storageJs.getDayData)(viewDate);
    if (!dayData.medications || dayData.medications.length === 0) renderAddMedicationForm();
    else renderMedications();
}
function renderAddMedicationForm() {
    const list = document.getElementById('medications-list');
    const badge = document.getElementById('medications-badge');
    if (!list) return;
    // Умный текст бейджа даже для пустого состояния
    if (badge) badge.textContent = getBadgeText(0, 0);
    list.innerHTML = `
        <div class="medication-add-form">
            <input type="time" class="medication-add-form__time" id="new-med-time" value="09:00">
            <input type="text" class="medication-add-form__name" id="new-med-name" placeholder="\u{41D}\u{430}\u{437}\u{432}\u{430}\u{43D}\u{438}\u{435} \u{43B}\u{435}\u{43A}\u{430}\u{440}\u{441}\u{442}\u{432}\u{430}">
            <input type="text" class="medication-add-form__dose" id="new-med-dose" placeholder="\u{414}\u{43E}\u{437}\u{438}\u{440}\u{43E}\u{432}\u{43A}\u{430}">
            <button class="medication-add-form__btn" id="add-med-btn" type="button">\u{414}\u{43E}\u{431}\u{430}\u{432}\u{438}\u{442}\u{44C}</button>
        </div>
    `;
    document.getElementById('add-med-btn').addEventListener('click', addMedication);
}
async function addMedication() {
    const timeInput = document.getElementById('new-med-time');
    const nameInput = document.getElementById('new-med-name');
    const doseInput = document.getElementById('new-med-dose');
    if (!timeInput.value || !nameInput.value || !doseInput.value) {
        await showMedicationModal({
            title: "\u041D\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u044B",
            message: "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0440\u0435\u043C\u044F, \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0438 \u0434\u043E\u0437\u0438\u0440\u043E\u0432\u043A\u0443 \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u0430",
            confirmText: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E"
        });
        return;
    }
    const viewDate = (0, _storageJs.getViewDate)();
    let dayData = (0, _storageJs.getDayData)(viewDate);
    if (!dayData.medications) dayData.medications = [];
    dayData.medications.push({
        id: 'med-' + Date.now(),
        time: timeInput.value,
        name: nameInput.value,
        dose: doseInput.value,
        taken: false
    });
    (0, _storageJs.saveDayData)(viewDate, {
        medications: dayData.medications
    });
    renderMedications();
}
function renderMedications() {
    const list = document.getElementById('medications-list');
    const badge = document.getElementById('medications-badge');
    if (!list) return;
    const viewDate = (0, _storageJs.getViewDate)();
    const dayData = (0, _storageJs.getDayData)(viewDate);
    const medications = dayData.medications || [];
    if (medications.length === 0) {
        renderAddMedicationForm();
        return;
    }
    const takenCount = medications.filter((m)=>m.taken).length;
    // Умный текст бейджа
    if (badge) badge.textContent = getBadgeText(takenCount, medications.length);
    // ИСПРАВЛЕНО: все пользовательские данные экранируются через escapeHTML
    list.innerHTML = medications.map((med)=>`
                <div class="medication-item" data-med-id="${escapeHTML(med.id)}">
                    <div class="medication-item__check">
                        <input type="checkbox" class="medication-item__input" id="med-${escapeHTML(med.id)}" ${med.taken ? 'checked' : ''}>
                        <label class="medication-item__checkbox" for="med-${escapeHTML(med.id)}"></label>
                    </div>
                    <div class="medication-item__content">
                        <div class="medication-item__time">${escapeHTML(med.time)} \u{2014} ${escapeHTML(med.name)}</div>
                        <div class="medication-item__desc">${escapeHTML(med.dose)} \u{2022} ${med.taken ? "\u041F\u0440\u0438\u043D\u044F\u0442\u043E" : "\u041E\u0436\u0438\u0434\u0430\u0435\u0442"}</div>
                    </div>
                    <button class="medication-item__more" data-remove-med="${escapeHTML(med.id)}" type="button" aria-label="\u{423}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{44C}">\xd7</button>
                </div>
            `).join('');
    // Кнопка "Добавить ещё"
    list.innerHTML += `
        <button class="medication-add-more-btn" id="add-more-med-btn" type="button">
            + \u{414}\u{43E}\u{431}\u{430}\u{432}\u{438}\u{442}\u{44C} \u{435}\u{449}\u{451} \u{43B}\u{435}\u{43A}\u{430}\u{440}\u{441}\u{442}\u{432}\u{43E}
        </button>
    `;
    // Обработчики чекбоксов
    list.querySelectorAll('.medication-item__input').forEach((checkbox)=>{
        checkbox.addEventListener('change', (e)=>{
            const medId = e.target.closest('.medication-item').dataset.medId;
            toggleMedication(medId, e.target.checked);
        });
    });
    // Обработчики удаления
    list.querySelectorAll('[data-remove-med]').forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            const medId = btn.dataset.removeMed;
            removeMedication(medId);
        });
    });
    // Обработчик кнопки "Добавить ещё"
    document.getElementById('add-more-med-btn').addEventListener('click', showAddMedicationForm);
}
function showAddMedicationForm() {
    const list = document.getElementById('medications-list');
    if (!list) return;
    // Проверяем, нет ли уже открытой формы
    const existingForm = document.getElementById('inline-add-form');
    if (existingForm) return; // Если форма уже есть — не создаём новую
    const formHTML = `
        <div class="medication-add-form" id="inline-add-form">
            <input type="time" class="medication-add-form__time" id="new-med-time" value="09:00">
            <input type="text" class="medication-add-form__name" id="new-med-name" placeholder="\u{41D}\u{430}\u{437}\u{432}\u{430}\u{43D}\u{438}\u{435} \u{43B}\u{435}\u{43A}\u{430}\u{440}\u{441}\u{442}\u{432}\u{430}">
            <input type="text" class="medication-add-form__dose" id="new-med-dose" placeholder="\u{414}\u{43E}\u{437}\u{438}\u{440}\u{43E}\u{432}\u{43A}\u{430}">
            <div class="medication-add-form__actions">
                <button class="medication-add-form__btn" id="add-med-btn" type="button">\u{414}\u{43E}\u{431}\u{430}\u{432}\u{438}\u{442}\u{44C}</button>
                <button class="medication-add-form__cancel" id="cancel-add-btn" type="button">\u{41E}\u{442}\u{43C}\u{435}\u{43D}\u{430}</button>
            </div>
        </div>
    `;
    list.insertAdjacentHTML('beforeend', formHTML);
    // Привязываем обработчики ВНУТРИ созданного контейнера
    const formContainer = document.getElementById('inline-add-form');
    if (formContainer) {
        const addBtn = formContainer.querySelector('#add-med-btn');
        const cancelBtn = formContainer.querySelector('#cancel-add-btn');
        if (addBtn) addBtn.addEventListener('click', addMedication);
        if (cancelBtn) cancelBtn.addEventListener('click', ()=>{
            const form = document.getElementById('inline-add-form');
            if (form) form.remove();
        });
    }
}
function toggleMedication(medId, isTaken) {
    const viewDate = (0, _storageJs.getViewDate)();
    const dayData = (0, _storageJs.getDayData)(viewDate);
    const med = dayData.medications.find((m)=>m.id === medId);
    if (med) {
        med.taken = isTaken;
        (0, _storageJs.saveDayData)(viewDate, {
            medications: dayData.medications
        });
        renderMedications();
    }
}
function removeMedication(medId) {
    const viewDate = (0, _storageJs.getViewDate)();
    const dayData = (0, _storageJs.getDayData)(viewDate);
    dayData.medications = (dayData.medications || []).filter((m)=>m.id !== medId);
    (0, _storageJs.saveDayData)(viewDate, {
        medications: dayData.medications
    });
    if (dayData.medications.length === 0) renderAddMedicationForm();
    else renderMedications();
}

},{"./storage.js":"fA7Ny","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"dZ40l":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initCalendar", ()=>initCalendar);
parcelHelpers.export(exports, "renderCalendar", ()=>renderCalendar);
var _storageJs = require("./storage.js");
var _symptomsJs = require("./symptoms.js");
var _medicationsJs = require("./medications.js");
var _ratingJs = require("./rating.js");
let currentWeekDate = new Date();
let selectedDate = (0, _storageJs.getTodayString)();
const monthNames = [
    "\u042F\u043D\u0432\u0430\u0440\u044C",
    "\u0424\u0435\u0432\u0440\u0430\u043B\u044C",
    "\u041C\u0430\u0440\u0442",
    "\u0410\u043F\u0440\u0435\u043B\u044C",
    "\u041C\u0430\u0439",
    "\u0418\u044E\u043D\u044C",
    "\u0418\u044E\u043B\u044C",
    "\u0410\u0432\u0433\u0443\u0441\u0442",
    "\u0421\u0435\u043D\u0442\u044F\u0431\u0440\u044C",
    "\u041E\u043A\u0442\u044F\u0431\u0440\u044C",
    "\u041D\u043E\u044F\u0431\u0440\u044C",
    "\u0414\u0435\u043A\u0430\u0431\u0440\u044C"
];
const weekdayNames = [
    "\u043F\u043D",
    "\u0432\u0442",
    "\u0441\u0440",
    "\u0447\u0442",
    "\u043F\u0442",
    "\u0441\u0431",
    "\u0432\u0441"
];
function initCalendar() {
    const prevBtn = document.querySelector('.calendar-main__nav--prev');
    const nextBtn = document.querySelector('.calendar-main__nav--next');
    const titleEl = document.querySelector('.calendar-main__title');
    if (!prevBtn || !nextBtn || !titleEl) return;
    currentWeekDate = new Date();
    renderCalendar();
    prevBtn.addEventListener('click', ()=>{
        currentWeekDate.setDate(currentWeekDate.getDate() - 7);
        renderCalendar();
    });
    nextBtn.addEventListener('click', ()=>{
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const nextWeek = new Date(currentWeekDate);
        nextWeek.setDate(nextWeek.getDate() + 7);
        nextWeek.setHours(0, 0, 0, 0);
        if (nextWeek > today) return;
        currentWeekDate.setDate(currentWeekDate.getDate() + 7);
        renderCalendar();
    });
}
function getMonday(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
}
function getWeekTitle(monday) {
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const startMonth = monday.getMonth();
    const startYear = monday.getFullYear();
    const endMonth = sunday.getMonth();
    const endYear = sunday.getFullYear();
    if (startMonth === endMonth && startYear === endYear) return `${monthNames[startMonth]} ${startYear}`;
    if (startYear === endYear) return `${monthNames[startMonth]} \u{2014} ${monthNames[endMonth]} ${startYear}`;
    return `${monthNames[startMonth]} ${startYear} \u{2014} ${monthNames[endMonth]} ${endYear}`;
}
function renderCalendar() {
    const grid = document.querySelector('.calendar-main__grid');
    const titleEl = document.querySelector('.calendar-main__title');
    if (!grid || !titleEl) return;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = (0, _storageJs.getTodayString)();
    const monday = getMonday(currentWeekDate);
    titleEl.textContent = getWeekTitle(monday);
    let html = weekdayNames.map((d)=>`<span class="calendar-main__weekday">${d}</span>`).join('');
    for(let i = 0; i < 7; i++){
        const date = new Date(monday.getTime());
        date.setDate(monday.getDate() + i);
        const dateStr = (0, _storageJs.formatDate)(date);
        const isToday = dateStr === todayStr;
        const isFuture = date > today;
        const isSelected = dateStr === selectedDate;
        const dayOfMonth = date.getDate();
        let classes = 'calendar-main__day';
        if (isToday) classes += isSelected ? ' calendar-main__day--today' : ' calendar-main__day--today-dim';
        else if (isFuture) classes += isSelected ? ' calendar-main__day--future-selected' : ' calendar-main__day--future';
        else if (isSelected) classes += ' calendar-main__day--selected';
        html += `
            <button class="${classes}" data-date="${dateStr}">
                ${dayOfMonth}
            </button>
        `;
    }
    grid.innerHTML = html;
    grid.querySelectorAll('.calendar-main__day').forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            selectedDate = btn.dataset.date;
            (0, _storageJs.setViewDate)(selectedDate); // Сохраняем дату в глобальное состояние
            renderCalendar(); // Перерисовываем календарь
            // Обновляем все зависимые блоки
            (0, _symptomsJs.renderSymptomsAccordion)();
            (0, _symptomsJs.renderTodaySymptoms)();
            (0, _medicationsJs.renderMedications)();
            (0, _ratingJs.initRating)();
        });
    });
}

},{"./storage.js":"fA7Ny","./symptoms.js":"dcYqw","./medications.js":"2SNZz","./rating.js":"3EW99","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"hcUog":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initForecast", ()=>initForecast);
var _apiJs = require("./api.js");
const forecastData = {
    date: new Date(),
    personalIndex: 7.8,
    mainFactor: "\u0411\u0435\u0440\u0451\u0437\u0430",
    weather: {
        temperature: "+21\xb0C",
        condition: "\u0441\u0443\u0445\u043E",
        wind: "\u0412\u0435\u0442\u0435\u0440 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439, 6 \u043C/\u0441 (\u0440\u0430\u0437\u043D\u043E\u0441\u0438\u0442 \u043F\u044B\u043B\u044C\u0446\u0443)"
    },
    allergens: [
        {
            name: "\u0411\u0435\u0440\u0451\u0437\u0430",
            level: 'peak',
            label: "\u041F\u0438\u043A"
        },
        {
            name: "\u0417\u043B\u0430\u043A\u0438",
            level: 'mid',
            label: "\u0421\u0440\u0435\u0434\u043D\u0435"
        }
    ],
    community: [
        "\u0412\u0430\u0448 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u0438\u043C\u043F\u0442\u043E\u043C: \u043B\u0435\u0433\u043A\u043E\u0435 \u043F\u0435\u0440\u0448\u0435\u043D\u0438\u0435 (\u0432\u0447\u0435\u0440\u0430 \u0432 21:00)",
        "72% \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u0432 \u0432\u0430\u0448\u0435\u043C \u0440\u0430\u0439\u043E\u043D\u0435 \u043E\u0442\u043C\u0435\u0447\u0430\u044E\u0442 \u0437\u0443\u0434 \u0438 \u0437\u0430\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u044C \u043D\u043E\u0441\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F."
    ],
    expertAdvice: [
        "\u0412\u043E\u0437\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u043E\u0442 \u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u043A \u0441 6:00 \u0434\u043E 11:00.",
        "\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u043E\u043A\u043D\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u043C\u0438, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440 \u0441 HEPA-\u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C.",
        "\u041F\u0440\u0438\u043C\u0438\u0442\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u043E\u0435 \u0430\u043D\u0442\u0438\u0433\u0438\u0441\u0442\u0430\u043C\u0438\u043D\u043D\u043E\u0435 \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u043E \u0432 9:00."
    ]
};
function formatDate(date) {
    const days = [
        "\u0412\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u0435",
        "\u041F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A",
        "\u0412\u0442\u043E\u0440\u043D\u0438\u043A",
        "\u0421\u0440\u0435\u0434\u0430",
        "\u0427\u0435\u0442\u0432\u0435\u0440\u0433",
        "\u041F\u044F\u0442\u043D\u0438\u0446\u0430",
        "\u0421\u0443\u0431\u0431\u043E\u0442\u0430"
    ];
    const months = [
        "\u044F\u043D\u0432\u0430\u0440\u044F",
        "\u0444\u0435\u0432\u0440\u0430\u043B\u044F",
        "\u043C\u0430\u0440\u0442\u0430",
        "\u0430\u043F\u0440\u0435\u043B\u044F",
        "\u043C\u0430\u044F",
        "\u0438\u044E\u043D\u044F",
        "\u0438\u044E\u043B\u044F",
        "\u0430\u0432\u0433\u0443\u0441\u0442\u0430",
        "\u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F",
        "\u043E\u043A\u0442\u044F\u0431\u0440\u044F",
        "\u043D\u043E\u044F\u0431\u0440\u044F",
        "\u0434\u0435\u043A\u0430\u0431\u0440\u044F"
    ];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}
async function loadWeatherFromAPI() {
    const weatherText = document.querySelector('.risk-card__text');
    if (weatherText) weatherText.innerHTML = '<span style="opacity: 0.6;">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u043E\u0433\u043E\u0434\u0443\u2026</span>';
    try {
        const data = await (0, _apiJs.api).getWeather();
        const temp = Math.round(data.current.temperature_2m);
        const wind = Math.round(data.current.wind_speed_10m);
        const humidity = data.current.relative_humidity_2m;
        let condition = "\u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E";
        if (humidity < 40) condition = "\u0441\u0443\u0445\u043E";
        else if (humidity > 70) condition = "\u0432\u043B\u0430\u0436\u043D\u043E";
        forecastData.weather = {
            temperature: `${temp > 0 ? '+' : ''}${temp}\xb0C`,
            condition: condition,
            wind: `\u{412}\u{435}\u{442}\u{435}\u{440} ${wind >= 5 ? "\u0441\u0438\u043B\u044C\u043D\u044B\u0439" : "\u0441\u043B\u0430\u0431\u044B\u0439"}, ${wind} \u{43C}/\u{441}${wind >= 5 ? " (\u0440\u0430\u0437\u043D\u043E\u0441\u0438\u0442 \u043F\u044B\u043B\u044C\u0446\u0443)" : ''}`
        };
    } catch (error) {
        console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C fallback:", error);
    }
}
async function initForecast() {
    if (!document.querySelector('.forecast-intro')) return;
    document.querySelector('.forecast-intro__date').textContent = formatDate(forecastData.date);
    const infoBtn = document.querySelector('.personal-index__info-btn');
    const tooltip = document.querySelector('.personal-index__tooltip');
    if (infoBtn && tooltip) {
        const show = ()=>{
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
            tooltip.style.transform = 'translateY(0)';
        };
        const hide = ()=>{
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
            tooltip.style.transform = 'translateY(-8px)';
        };
        infoBtn.addEventListener('mouseenter', show);
        infoBtn.addEventListener('mouseleave', hide);
    }
    document.querySelector('.report__card')?.addEventListener('click', (e)=>{
        e.preventDefault();
        showForecastReportModal();
    });
    await loadWeatherFromAPI();
    updateForecastData();
}
function updateForecastData() {
    const indexValue = document.querySelector('.personal-index__score-value');
    if (indexValue) indexValue.textContent = forecastData.personalIndex;
    const mainFactor = document.querySelector('.personal-index__factor-text');
    if (mainFactor) mainFactor.textContent = `\u{420}\u{430}\u{441}\u{441}\u{447}\u{438}\u{442}\u{430}\u{43D}\u{43E} \u{43D}\u{430} \u{43E}\u{441}\u{43D}\u{43E}\u{432}\u{435} \u{432}\u{430}\u{448}\u{435}\u{439} \u{447}\u{443}\u{432}\u{441}\u{442}\u{432}\u{438}\u{442}\u{435}\u{43B}\u{44C}\u{43D}\u{43E}\u{441}\u{442}\u{438} \u{43A} ${forecastData.mainFactor.toLowerCase()} \u{438} \u{442}\u{435}\u{43A}\u{443}\u{449}\u{435}\u{439} \u{440}\u{43E}\u{437}\u{44B} \u{432}\u{435}\u{442}\u{440}\u{43E}\u{432}.`;
    // ИСПРАВЛЕНО: ВСЕГДА перезаписываем, без проверки на пустоту
    const weatherText = document.querySelector('.risk-card__text');
    if (weatherText && forecastData.weather) weatherText.innerHTML = `${forecastData.weather.temperature}, ${forecastData.weather.condition}<br>${forecastData.weather.wind}`;
    document.querySelectorAll('.allergen').forEach((el, i)=>{
        if (forecastData.allergens[i]) {
            el.querySelector('.allergen__name').textContent = forecastData.allergens[i].name;
            const badge = el.querySelector('.allergen__badge');
            badge.textContent = forecastData.allergens[i].label;
            badge.className = `allergen__badge allergen__badge--${forecastData.allergens[i].level}`;
        }
    });
    document.querySelectorAll('.community__text').forEach((el, i)=>{
        if (forecastData.community[i]) el.textContent = forecastData.community[i];
    });
    document.querySelectorAll('.expert__text').forEach((el, i)=>{
        if (forecastData.expertAdvice[i]) el.textContent = forecastData.expertAdvice[i];
    });
}
// ========================================
// МОДАЛЬНОЕ ОКНО "ОТЧЁТ С ПРОГНОЗОМ"
// ========================================
function showForecastReportModal() {
    return new Promise((resolve)=>{
        const oldOverlay = document.querySelector('.forecast-report-modal-overlay');
        if (oldOverlay) oldOverlay.remove();
        const overlay = document.createElement('div');
        overlay.className = 'forecast-report-modal-overlay';
        overlay.innerHTML = `
            <div class="forecast-report-modal">
                <button class="forecast-report-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="forecast-report-modal__body">
                    <div class="forecast-report-modal__icon">\u{1F4CA}</div>
                    <h3 class="forecast-report-modal__title">\u{41E}\u{442}\u{447}\u{451}\u{442} \u{441} \u{43F}\u{440}\u{43E}\u{433}\u{43D}\u{43E}\u{437}\u{43E}\u{43C} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}</h3>
                    <p class="forecast-report-modal__message">
                        \u{41F}\u{440}\u{438}\u{43D}\u{43E}\u{441}\u{438}\u{43C} \u{441}\u{432}\u{43E}\u{438} \u{438}\u{437}\u{432}\u{438}\u{43D}\u{435}\u{43D}\u{438}\u{44F} \u{2014} \u{444}\u{443}\u{43D}\u{43A}\u{446}\u{438}\u{44F} \u{441}\u{43A}\u{430}\u{447}\u{438}\u{432}\u{430}\u{43D}\u{438}\u{44F} \u{43E}\u{442}\u{447}\u{451}\u{442}\u{430} \u{441} \u{43F}\u{440}\u{43E}\u{433}\u{43D}\u{43E}\u{437}\u{43E}\u{43C} \u{441}\u{43A}\u{43E}\u{440}\u{43E} \u{431}\u{443}\u{434}\u{435}\u{442} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{430}.
                        \u{41C}\u{44B} \u{440}\u{430}\u{431}\u{43E}\u{442}\u{430}\u{435}\u{43C} \u{43D}\u{430}\u{434} \u{442}\u{435}\u{43C}, \u{447}\u{442}\u{43E}\u{431}\u{44B} \u{432}\u{44B} \u{43C}\u{43E}\u{433}\u{43B}\u{438} \u{43F}\u{43E}\u{43B}\u{443}\u{447}\u{430}\u{442}\u{44C} \u{43F}\u{43E}\u{434}\u{440}\u{43E}\u{431}\u{43D}\u{44B}\u{439} \u{43F}\u{440}\u{43E}\u{433}\u{43D}\u{43E}\u{437} \u{430}\u{43B}\u{43B}\u{435}\u{440}\u{433}\u{438}\u{447}\u{435}\u{441}\u{43A}\u{43E}\u{439} \u{430}\u{43A}\u{442}\u{438}\u{432}\u{43D}\u{43E}\u{441}\u{442}\u{438} \u{43D}\u{430} \u{43D}\u{435}\u{434}\u{435}\u{43B}\u{44E} \u{432}\u{43F}\u{435}\u{440}\u{451}\u{434}.
                    </p>
                </div>
                <div class="forecast-report-modal__buttons">
                    <button class="forecast-report-modal__btn forecast-report-modal__btn--confirm" data-action="confirm">
                        \u{41F}\u{43E}\u{43D}\u{44F}\u{442}\u{43D}\u{43E}
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(()=>{
            overlay.classList.add('forecast-report-modal-overlay--active');
        });
        const close = ()=>{
            overlay.classList.remove('forecast-report-modal-overlay--active');
            setTimeout(()=>{
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
            resolve(true);
        };
        overlay.querySelector('.forecast-report-modal__close').addEventListener('click', close);
        overlay.querySelector('[data-action="confirm"]').addEventListener('click', close);
        overlay.addEventListener('click', (e)=>{
            if (e.target === overlay) close();
        });
        const handleEscape = (e)=>{
            if (e.key === 'Escape') {
                close();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
}

},{"./api.js":"4Mmna","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"cOOKn":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initMap", ()=>initMap);
var _storageJs = require("./storage.js");
const placeholderImg = new URL(require("776cb98f91a81073")).href;
const GEO_STORAGE_KEY = 'vremya_tsveti_geo';
const mapData = {
    currentDate: new Date(),
    activeTab: 'pollen',
    selectedAllergen: "\u0411\u0435\u0440\u0451\u0437\u0430",
    allAllergens: [
        "\u0411\u0435\u0440\u0451\u0437\u0430",
        "\u041E\u043B\u044C\u0445\u0430",
        "\u0417\u043B\u0430\u043A\u0438",
        "\u0414\u0443\u0431",
        "\u041B\u0435\u0449\u0438\u043D\u0430"
    ],
    currentCity: "\u0421\u0430\u043D\u043A\u0442-\u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433",
    userCoordinates: null,
    leafletMap: null,
    userMarker: null,
    pollenMarkers: []
};
const spbDistrictsPollen = [
    {
        name: "\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9343,
        lng: 30.3351,
        level: 'high'
    },
    {
        name: "\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9194,
        lng: 30.3056,
        level: 'high'
    },
    {
        name: "\u0412\u0430\u0441\u0438\u043B\u0435\u043E\u0441\u0442\u0440\u043E\u0432\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9444,
        lng: 30.2786,
        level: 'medium'
    },
    {
        name: "\u041F\u0435\u0442\u0440\u043E\u0433\u0440\u0430\u0434\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9667,
        lng: 30.3117,
        level: 'medium'
    },
    {
        name: "\u0412\u044B\u0431\u043E\u0440\u0433\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 60.0167,
        lng: 30.3500,
        level: 'low'
    },
    {
        name: "\u041A\u0430\u043B\u0438\u043D\u0438\u043D\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 60.0167,
        lng: 30.4167,
        level: 'low'
    },
    {
        name: "\u041A\u0440\u0430\u0441\u043D\u043E\u0433\u0432\u0430\u0440\u0434\u0435\u0439\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9500,
        lng: 30.4833,
        level: 'medium'
    },
    {
        name: "\u041D\u0435\u0432\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9000,
        lng: 30.4833,
        level: 'high'
    },
    {
        name: "\u0424\u0440\u0443\u043D\u0437\u0435\u043D\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.8667,
        lng: 30.3500,
        level: 'medium'
    },
    {
        name: "\u041C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.8500,
        lng: 30.3167,
        level: 'low'
    },
    {
        name: "\u041A\u0438\u0440\u043E\u0432\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.8500,
        lng: 30.2500,
        level: 'low'
    },
    {
        name: "\u041A\u0440\u0430\u0441\u043D\u043E\u0441\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.8000,
        lng: 30.1000,
        level: 'low'
    },
    {
        name: "\u041F\u0440\u0438\u043C\u043E\u0440\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 60.0167,
        lng: 30.2000,
        level: 'medium'
    },
    {
        name: "\u041A\u0443\u0440\u043E\u0440\u0442\u043D\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 60.1000,
        lng: 29.9500,
        level: 'low'
    },
    {
        name: "\u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.7167,
        lng: 30.4000,
        level: 'low'
    },
    {
        name: "\u041A\u043E\u043B\u043F\u0438\u043D\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.7500,
        lng: 30.5833,
        level: 'low'
    },
    {
        name: "\u041A\u0440\u043E\u043D\u0448\u0442\u0430\u0434\u0442\u0441\u043A\u0438\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.9917,
        lng: 29.7667,
        level: 'low'
    },
    {
        name: "\u041F\u0435\u0442\u0440\u043E\u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",
        lat: 59.8833,
        lng: 29.9000,
        level: 'low'
    }
];
const levelColors = {
    high: '#eb5757',
    medium: '#f9ed7b',
    low: '#5ed6a2'
};
const levelLabels = {
    high: "\u0412\u044B\u0441\u043E\u043A\u0430\u044F",
    medium: "\u0421\u0440\u0435\u0434\u043D\u044F\u044F",
    low: "\u041D\u0438\u0437\u043A\u0430\u044F"
};
function formatDate(date) {
    const days = [
        "\u0412\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u0435",
        "\u041F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A",
        "\u0412\u0442\u043E\u0440\u043D\u0438\u043A",
        "\u0421\u0440\u0435\u0434\u0430",
        "\u0427\u0435\u0442\u0432\u0435\u0440\u0433",
        "\u041F\u044F\u0442\u043D\u0438\u0446\u0430",
        "\u0421\u0443\u0431\u0431\u043E\u0442\u0430"
    ];
    const months = [
        "\u044F\u043D\u0432\u0430\u0440\u044F",
        "\u0444\u0435\u0432\u0440\u0430\u043B\u044F",
        "\u043C\u0430\u0440\u0442\u0430",
        "\u0430\u043F\u0440\u0435\u043B\u044F",
        "\u043C\u0430\u044F",
        "\u0438\u044E\u043D\u044F",
        "\u0438\u044E\u043B\u044F",
        "\u0430\u0432\u0433\u0443\u0441\u0442\u0430",
        "\u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F",
        "\u043E\u043A\u0442\u044F\u0431\u0440\u044F",
        "\u043D\u043E\u044F\u0431\u0440\u044F",
        "\u0434\u0435\u043A\u0430\u0431\u0440\u044F"
    ];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}
function formatTime(date) {
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
function initMap() {
    if (!document.querySelector('.map-area')) return;
    updateDate();
    initLeafletMap();
    initTabs();
    initAllergenSelector();
    initSearch();
    initGeoButton();
    updateLocationInfo();
    restoreSavedLocation();
    addPollenMarkers();
    // Убеждаемся, что по умолчанию показываем карту пыльцы
    if (mapData.activeTab === 'pollen') {
        const leafletContainer = document.querySelector('.leaflet-container');
        if (leafletContainer) leafletContainer.style.display = 'block';
        const mapUIElements = document.querySelectorAll('.map-legend, .map-location, .map-controls');
        mapUIElements.forEach((el)=>el.style.display = '');
        const placeholder = document.querySelector('.map-placeholder');
        if (placeholder) placeholder.remove();
    }
    console.log("\u041A\u0430\u0440\u0442\u0430 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u0441 Leaflet");
}
function updateDate() {
    const dateElement = document.querySelector('.date-bar__text');
    if (dateElement) dateElement.textContent = formatDate(mapData.currentDate);
}
function initLeafletMap() {
    if (typeof L === 'undefined') {
        console.error("map.js: Leaflet \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D!");
        return;
    }
    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
        console.error("map.js: \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u043A\u0430\u0440\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D!");
        return;
    }
    // Удаляем только старый контейнер Leaflet, если есть
    const oldLeaflet = mapContainer.querySelector('.leaflet-container');
    if (oldLeaflet) oldLeaflet.remove();
    // Инициализируем карту
    mapData.leafletMap = L.map('map', {
        center: [
            59.9343,
            30.3351
        ],
        zoom: 11,
        zoomControl: false,
        attributionControl: false
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: "\xa9 OpenStreetMap"
    }).addTo(mapData.leafletMap);
    bindZoomControls();
    setTimeout(()=>{
        if (mapData.leafletMap) mapData.leafletMap.invalidateSize();
    }, 100);
}
function bindZoomControls() {
    const zoomInBtn = document.querySelector('.map-controls__btn--zoom-in');
    const zoomOutBtn = document.querySelector('.map-controls__btn--zoom-out');
    const bindButton = (btn, action)=>{
        if (!btn) return;
        // 1. Блокируем перетаскивание карты Leaflet при нажатии на кнопку
        btn.addEventListener('mousedown', (e)=>e.stopPropagation());
        btn.addEventListener('touchstart', (e)=>e.stopPropagation(), {
            passive: false
        });
        // 2. Обрабатываем сам клик
        btn.addEventListener('click', (e)=>{
            e.preventDefault();
            e.stopPropagation();
            if (mapData.leafletMap) action === 'in' ? mapData.leafletMap.zoomIn() : mapData.leafletMap.zoomOut();
        });
    };
    bindButton(zoomInBtn, 'in');
    bindButton(zoomOutBtn, 'out');
}
function addPollenMarkers() {
    if (!mapData.leafletMap) return;
    mapData.pollenMarkers.forEach((marker)=>marker.remove());
    mapData.pollenMarkers = [];
    // Маппинг уровней на эмодзи
    const levelEmojis = {
        high: "\uD83D\uDD34",
        medium: "\uD83D\uDFE1",
        low: "\uD83D\uDFE2"
    };
    spbDistrictsPollen.forEach((district)=>{
        const emoji = levelEmojis[district.level];
        const label = levelLabels[district.level];
        const marker = L.circleMarker([
            district.lat,
            district.lng
        ], {
            radius: 18,
            fillColor: levelColors[district.level],
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(mapData.leafletMap);
        marker.bindPopup(`
            <div style="font-family: 'Montserrat', sans-serif; min-width: 160px; padding: 4px 0;">
                <strong style="font-size: 14px; color: #454e4a; display: block; margin-bottom: 6px;">
                    ${district.name}
                </strong>
                <span style="font-size: 13px; color: #454e4a; font-weight: 500;">
                    ${emoji} ${mapData.selectedAllergen}: ${label}
                </span>
            </div>
        `);
        mapData.pollenMarkers.push(marker);
    });
}
function restoreSavedLocation() {
    try {
        const saved = localStorage.getItem(GEO_STORAGE_KEY);
        if (saved) {
            const geoData = JSON.parse(saved);
            if (geoData && geoData.city) {
                mapData.currentCity = geoData.city;
                if (geoData.lat && geoData.lng && mapData.leafletMap) {
                    mapData.userCoordinates = {
                        lat: geoData.lat,
                        lng: geoData.lng
                    };
                    mapData.leafletMap.setView([
                        geoData.lat,
                        geoData.lng
                    ], 13);
                    addUserMarker(geoData.lat, geoData.lng);
                }
                updateLocationInfo();
                console.log("\u0413\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430:", geoData.city);
            }
        }
    } catch (e) {
        console.error("map.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0433\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u0438:", e);
    }
}
function saveLocation(city, lat, lng) {
    try {
        localStorage.setItem(GEO_STORAGE_KEY, JSON.stringify({
            city,
            lat,
            lng,
            timestamp: Date.now()
        }));
    } catch (e) {
        console.error("map.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u0438:", e);
    }
}
async function reverseGeocode(lat, lng) {
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14&accept-language=ru`);
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const data = await response.json();
        const address = data.address || {};
        return address.city || address.town || address.village || address.suburb || address.state || "\u041C\u043E\u0451 \u043C\u0435\u0441\u0442\u043E\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435";
    } catch (error) {
        console.error("map.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0433\u0435\u043E\u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F:", error);
        return null;
    }
}
function addUserMarker(lat, lng) {
    if (!mapData.leafletMap) return;
    if (mapData.userMarker) mapData.leafletMap.removeLayer(mapData.userMarker);
    const userIcon = L.divIcon({
        className: 'user-location-marker-leaflet',
        html: `
            <div class="user-location-marker__dot"></div>
            <div class="user-location-marker__pulse"></div>
        `,
        iconSize: [
            20,
            20
        ],
        iconAnchor: [
            10,
            10
        ]
    });
    mapData.userMarker = L.marker([
        lat,
        lng
    ], {
        icon: userIcon
    }).addTo(mapData.leafletMap);
    mapData.userMarker.bindPopup("<strong>\u0412\u044B \u0437\u0434\u0435\u0441\u044C</strong>").openPopup();
}
function updateLocationInfo() {
    const cityEl = document.querySelector('.map-location__city');
    const timeEl = document.querySelector('.map-location__time');
    if (cityEl) cityEl.textContent = mapData.currentCity;
    if (timeEl) timeEl.textContent = `\u{41E}\u{431}\u{43D}\u{43E}\u{432}\u{43B}\u{435}\u{43D}\u{43E}: ${formatTime(new Date())}`;
}
function initSearch() {
    const searchInput = document.getElementById('map-search-input');
    const dropdownToggle = document.getElementById('search-dropdown-toggle');
    const dropdown = document.getElementById('map-search-dropdown');
    const districtList = document.getElementById('map-district-list');
    const emptyMessage = dropdown?.querySelector('.search__dropdown-empty');
    if (!searchInput || !dropdown) return;
    // Открытие/закрытие dropdown по клику на стрелочку
    if (dropdownToggle) dropdownToggle.addEventListener('click', (e)=>{
        e.stopPropagation();
        toggleDropdown();
    });
    // Открытие dropdown при фокусе на input
    searchInput.addEventListener('focus', ()=>{
        openDropdown();
    });
    // Фильтрация списка при вводе
    searchInput.addEventListener('input', ()=>{
        const query = searchInput.value.trim().toLowerCase();
        filterDistricts(query);
        if (!dropdown.classList.contains('search__dropdown--active')) openDropdown();
    });
    // Закрытие при клике вне dropdown
    document.addEventListener('click', (e)=>{
        if (!dropdown.contains(e.target) && e.target !== searchInput && e.target !== dropdownToggle) closeDropdown();
    });
    // Закрытие по Escape
    searchInput.addEventListener('keydown', (e)=>{
        if (e.key === 'Escape') {
            closeDropdown();
            searchInput.blur();
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            const city = searchInput.value.trim();
            if (city) selectCity(city);
            closeDropdown();
        }
    });
    // Обработчики клика по элементам списка
    if (districtList) districtList.addEventListener('click', (e)=>{
        const item = e.target.closest('.search__dropdown-item');
        if (item) {
            const district = item.dataset.district;
            selectCity(district);
            closeDropdown();
        }
    });
    // Функции управления dropdown
    function openDropdown() {
        dropdown.classList.add('search__dropdown--active');
        if (dropdownToggle) dropdownToggle.classList.add('search__dropdown-toggle--active');
    }
    function closeDropdown() {
        dropdown.classList.remove('search__dropdown--active');
        if (dropdownToggle) dropdownToggle.classList.remove('search__dropdown-toggle--active');
    }
    function toggleDropdown() {
        if (dropdown.classList.contains('search__dropdown--active')) closeDropdown();
        else openDropdown();
    }
    // Фильтрация районов по введённому тексту
    function filterDistricts(query) {
        if (!districtList) return;
        const items = districtList.querySelectorAll('.search__dropdown-item');
        let visibleCount = 0;
        items.forEach((item)=>{
            const text = item.textContent.toLowerCase();
            if (text.includes(query)) {
                item.style.display = '';
                visibleCount++;
            } else item.style.display = 'none';
        });
        // Показываем "Ничего не найдено" если нет результатов
        if (emptyMessage) emptyMessage.style.display = visibleCount === 0 ? 'block' : 'none';
    }
    // Выбор города/района
    async function selectCity(city) {
        mapData.currentCity = city;
        searchInput.value = city;
        updateLocationInfo();
        // Подсвечиваем выбранный район в списке
        highlightSelectedDistrict(city);
        // Перелетаем к району на карте
        await geocodeAndFlyTo(city);
    }
    // Подсветка выбранного района в списке
    function highlightSelectedDistrict(city) {
        if (!districtList) return;
        const items = districtList.querySelectorAll('.search__dropdown-item');
        items.forEach((item)=>{
            if (item.dataset.district === city) item.classList.add('search__dropdown-item--selected');
            else item.classList.remove('search__dropdown-item--selected');
        });
    }
    // Подсвечиваем текущий город при загрузке
    highlightSelectedDistrict(mapData.currentCity);
}
function initGeoButton() {
    const geoBtn = document.querySelector('.map-controls__btn--geo');
    if (!geoBtn) return;
    if (!navigator.geolocation) {
        geoBtn.style.opacity = '0.4';
        geoBtn.style.cursor = 'not-allowed';
        geoBtn.addEventListener('click', ()=>{
            alert("\u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0433\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u044E.");
        });
        return;
    }
    geoBtn.addEventListener('click', async ()=>{
        geoBtn.classList.add('map-controls__btn--loading');
        geoBtn.style.pointerEvents = 'none';
        try {
            const position = await new Promise((resolve, reject)=>{
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 300000
                });
            });
            const { latitude, longitude } = position.coords;
            mapData.userCoordinates = {
                lat: latitude,
                lng: longitude
            };
            const city = await reverseGeocode(latitude, longitude);
            mapData.currentCity = city || "\u041C\u043E\u0451 \u043C\u0435\u0441\u0442\u043E\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435";
            saveLocation(mapData.currentCity, latitude, longitude);
            updateLocationInfo();
            addUserMarker(latitude, longitude);
            if (mapData.leafletMap) mapData.leafletMap.flyTo([
                latitude,
                longitude
            ], 13, {
                duration: 1.5
            });
        } catch (error) {
            let message = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0433\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u044E";
            if (error.code === error.PERMISSION_DENIED) message = "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0433\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u0438 \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.";
            else if (error.code === error.POSITION_UNAVAILABLE) message = "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E \u043C\u0435\u0441\u0442\u043E\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.";
            else if (error.code === error.TIMEOUT) message = "\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0433\u0435\u043E\u043B\u043E\u043A\u0430\u0446\u0438\u0438.";
            alert(message);
        } finally{
            geoBtn.classList.remove('map-controls__btn--loading');
            geoBtn.style.pointerEvents = 'auto';
        }
    });
}
function initTabs() {
    const tabs = document.querySelectorAll('.map-tabs__tab');
    if (!tabs.length) return;
    tabs.forEach((tab)=>{
        tab.addEventListener('click', ()=>{
            tabs.forEach((t)=>t.classList.remove('map-tabs__tab--active'));
            tab.classList.add('map-tabs__tab--active');
            mapData.activeTab = tab.textContent.trim().toLowerCase().includes("\u0441\u0438\u043C\u043F\u0442\u043E\u043C") ? 'symptoms' : 'pollen';
            toggleMapContent();
        });
    });
}
function toggleMapContent() {
    // Ищем контейнер самой карты (.map), а не внешнюю обертку (.map-area)
    const mapContainer = document.querySelector('.map');
    if (!mapContainer) return;
    let placeholder = mapContainer.querySelector('.map-placeholder');
    if (mapData.activeTab === 'symptoms') {
        // 1. Скрываем карту Leaflet
        const leafletContainer = mapContainer.querySelector('.leaflet-container');
        if (leafletContainer) leafletContainer.style.display = 'none';
        // 2. Скрываем UI элементы карты (легенда, локация, зум)
        const mapUIElements = mapContainer.querySelectorAll('.map-legend, .map-location, .map-controls');
        mapUIElements.forEach((el)=>el.style.display = 'none');
        // 3. Показываем или создаем заглушку
        if (!placeholder) {
            placeholder = document.createElement('div');
            placeholder.className = 'map-placeholder';
            placeholder.innerHTML = `
                <div class="map-placeholder__content">
                    <img class="map-placeholder__icon" src="${placeholderImg}" alt="\u{41A}\u{430}\u{440}\u{442}\u{430} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}">
                    <h3 class="map-placeholder__title">\u{41A}\u{430}\u{440}\u{442}\u{430} \u{441}\u{438}\u{43C}\u{43F}\u{442}\u{43E}\u{43C}\u{43E}\u{432} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}</h3>
                    <p class="map-placeholder__text">\u{42D}\u{442}\u{43E}\u{442} \u{440}\u{430}\u{437}\u{434}\u{435}\u{43B} \u{441}\u{43A}\u{43E}\u{440}\u{43E} \u{431}\u{443}\u{434}\u{435}\u{442} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{435}\u{43D}.</p>
                </div>
            `;
            mapContainer.appendChild(placeholder);
        } else placeholder.style.display = 'flex';
    } else {
        // 1. Показываем карту Leaflet
        const leafletContainer = mapContainer.querySelector('.leaflet-container');
        if (leafletContainer) leafletContainer.style.display = 'block';
        // 2. Показываем UI элементы
        const mapUIElements = mapContainer.querySelectorAll('.map-legend, .map-location, .map-controls');
        mapUIElements.forEach((el)=>el.style.display = '');
        // 3. Удаляем заглушку
        if (placeholder) placeholder.remove();
        // 4. Пересчитываем размеры карты Leaflet, чтобы тайлы не "поехали" после скрытия
        if (mapData.leafletMap) setTimeout(()=>mapData.leafletMap.invalidateSize(), 100);
    }
}
function initAllergenSelector() {
    const buttons = document.querySelectorAll('.pollen-selector__btn');
    if (!buttons.length) return;
    buttons.forEach((btn)=>{
        btn.setAttribute('aria-pressed', btn.textContent.trim() === mapData.selectedAllergen);
        btn.addEventListener('click', ()=>{
            buttons.forEach((b)=>b.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');
            mapData.selectedAllergen = btn.textContent.trim();
            updateAllergenLabel();
            addPollenMarkers();
        });
    });
}
function updateAllergenLabel() {
    const el = document.querySelector('.map-legend__concentration-label');
    if (el) el.textContent = `\u{41A}\u{43E}\u{43D}\u{446}\u{435}\u{43D}\u{442}\u{440}\u{430}\u{446}\u{438}\u{44F}: ${mapData.selectedAllergen}`;
}
async function geocodeAndFlyTo(city) {
    if (!mapData.leafletMap) return;
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1&accept-language=ru`);
        if (!response.ok) return;
        const data = await response.json();
        if (data && data.length > 0) mapData.leafletMap.flyTo([
            parseFloat(data[0].lat),
            parseFloat(data[0].lon)
        ], 12, {
            duration: 1.5
        });
    } catch (error) {
        console.error("map.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0433\u0435\u043E\u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430:", error);
    }
}

},{"./storage.js":"fA7Ny","776cb98f91a81073":"aGbub","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"aGbub":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("working_map.ce38331f.png") + "?" + Date.now();

},{}],"5tviK":[function(require,module,exports,__globalThis) {
// Импортируем картинки через Parcel
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// ========================================
// ИНИЦИАЛИЗАЦИЯ СООБЩЕСТВА
// ========================================
parcelHelpers.export(exports, "initCommunity", ()=>initCommunity);
var _apiJs = require("./api.js");
const likeOutline = new URL(require("8a926070c458416f")).href;
const likeFilled = new URL(require("3afcbf236c075eb6")).href;
const commentOutline = new URL(require("dd5dac130d81b270")).href;
const commentFilled = new URL(require("2a522c83fbf178ec")).href;
// Ключи для localStorage
const POSTS_STORAGE_KEY = 'vremya_tsveti_community_posts';
const LIKES_STORAGE_KEY = 'vremya_tsveti_likes';
const currentUser = {
    name: "\u0412\u044B",
    avatarClass: 'post__avatar--a',
    initial: "\u0412"
};
// Русские посты по теме аллергии (fallback если сервер недоступен)
const RUSSIAN_POSTS = [
    {
        id: 'ru-1',
        author: "\u0410\u043D\u043D\u0430 \u0421\u0432\u0435\u0442\u043B\u043E\u0432\u0430",
        text: "\u041A\u0430\u043A \u0432\u044B \u0441\u043F\u0430\u0441\u0430\u0435\u0442\u0435\u0441\u044C \u043E\u0442 \u0431\u0435\u0440\u0451\u0437\u044B? \u0412 \u044D\u0442\u043E\u043C \u0433\u043E\u0434\u0443 \u043F\u044B\u043B\u044C\u0446\u0430 \u043F\u0440\u043E\u0441\u0442\u043E \u0432\u0435\u0437\u0434\u0435 \uD83C\uDF33\uD83E\uDD27",
        timestamp: Date.now() - 7200000,
        likes: 24,
        liked: false
    },
    {
        id: 'ru-2',
        author: "\u041C\u0430\u043A\u0441\u0438\u043C \u041A\u043E\u0442\u043E\u0432",
        text: "\u041D\u0430\u0448\u0451\u043B \u043E\u0442\u043B\u0438\u0447\u043D\u044B\u0439 \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u0435\u043B\u044C \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0441 HEPA-\u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C! \u0421\u0442\u0430\u043B\u043E \u043D\u0430\u043C\u043D\u043E\u0433\u043E \u043B\u0435\u0433\u0447\u0435 \u0434\u044B\u0448\u0430\u0442\u044C \u043D\u043E\u0447\u044C\u044E. \u0412\u0441\u0435\u043C \u0441\u043E\u0432\u0435\u0442\u0443\u044E \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u043E\u043A\u043D\u0430 \u0434\u043E \u043E\u0431\u0435\u0434\u0430.",
        timestamp: Date.now() - 18000000,
        likes: 18,
        liked: false
    },
    {
        id: 'ru-3',
        author: "\u0415\u043B\u0435\u043D\u0430 \u041F.",
        text: "\u041A\u0442\u043E-\u043D\u0438\u0431\u0443\u0434\u044C \u043F\u0440\u043E\u0431\u043E\u0432\u0430\u043B \u0441\u043E\u043B\u0435\u0432\u044B\u0435 \u043F\u0435\u0449\u0435\u0440\u044B \u0434\u043B\u044F \u043E\u0431\u043B\u0435\u0433\u0447\u0435\u043D\u0438\u044F \u0441\u0438\u043C\u043F\u0442\u043E\u043C\u043E\u0432? \u0415\u0441\u0442\u044C \u043B\u0438 \u0441\u043C\u044B\u0441\u043B \u0438\u0434\u0442\u0438 \u0432 \u043F\u0438\u043A \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u044F \u0431\u0435\u0440\u0451\u0437\u044B?",
        timestamp: Date.now() - 86400000,
        likes: 12,
        liked: false
    },
    {
        id: 'ru-4',
        author: "\u0418\u0433\u043E\u0440\u044C \u041B.",
        text: "\u0410\u043B\u043B\u0435\u0440\u0433\u043E\u043B\u043E\u0433 \u043D\u0430\u0437\u043D\u0430\u0447\u0438\u043B \u043A\u0443\u0440\u0441 \u0410\u0421\u0418\u0422. \u041A\u0442\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u043B \u2014 \u043F\u043E\u0434\u0435\u043B\u0438\u0442\u0435\u0441\u044C \u043E\u043F\u044B\u0442\u043E\u043C, \u0441\u0438\u043B\u044C\u043D\u043E \u043B\u0438 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0432 \u0434\u043E\u043B\u0433\u043E\u0441\u0440\u043E\u0447\u043D\u043E\u0439 \u043F\u0435\u0440\u0441\u043F\u0435\u043A\u0442\u0438\u0432\u0435?",
        timestamp: Date.now() - 172800000,
        likes: 31,
        liked: false
    },
    {
        id: 'ru-5',
        author: "\u041E\u043B\u044C\u0433\u0430 \u041C.",
        text: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0438\u043D\u0434\u0435\u043A\u0441 \u043F\u044B\u043B\u044C\u0446\u044B \u0437\u0430\u0448\u043A\u0430\u043B\u0438\u0432\u0430\u0435\u0442. \u0417\u0430\u043A\u0440\u044B\u043B\u0430 \u0432\u0441\u0435 \u043E\u043A\u043D\u0430, \u0432\u043A\u043B\u044E\u0447\u0438\u043B\u0430 \u043A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440, \u043F\u0440\u0438\u043D\u044F\u043B\u0430 \u0446\u0435\u0442\u0438\u0440\u0438\u0437\u0438\u043D. \u0414\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C, \u0434\u0440\u0443\u0437\u044C\u044F! \uD83C\uDF3F",
        timestamp: Date.now() - 259200000,
        likes: 27,
        liked: false
    }
];
// ========================================
// НОРМАЛИЗАЦИЯ ПОСТОВ (назначение аватаров)
// ========================================
function normalizePost(post) {
    if (!post.avatarClass) {
        // Назначаем цвет аватара на основе имени автора
        const authorInitial = post.author ? post.author[0].toLowerCase() : 'a';
        // Распределяем по трём цветам: мятный, жёлтый, красный
        if ([
            "\u0430",
            'a',
            "\u0435",
            "\u0435",
            "\u043E",
            "\u043E"
        ].includes(authorInitial)) post.avatarClass = 'post__avatar--a'; // мятный
        else if ([
            "\u043C",
            'm',
            "\u0438",
            "\u0438",
            "\u0434",
            "\u0434"
        ].includes(authorInitial)) post.avatarClass = 'post__avatar--m'; // жёлтый
        else post.avatarClass = 'post__avatar--e'; // красный
    }
    // Добавляем инициал если нет
    if (!post.initial) post.initial = post.author ? post.author[0] : '?';
    return post;
}
async function initCommunity() {
    if (!document.querySelector('.feed__list')) return;
    const feedList = document.querySelector('.feed__list');
    feedList.innerHTML = '<div style="text-align:center;padding:40px;opacity:0.6;">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043B\u0435\u043D\u0442\u0443\u2026</div>';
    try {
        // Пробуем загрузить с сервера
        let posts = await (0, _apiJs.api).getPosts();
        // Если сервер вернул пустой массив или ошибку
        if (!posts || posts.length === 0) {
            // Проверяем localStorage
            const existing = getPostsFromStorage();
            if (existing.length === 0) // Если и в localStorage пусто — используем русские посты
            savePostsToStorage(RUSSIAN_POSTS);
            posts = getPostsFromStorage();
        } else // Сохраняем серверные посты в localStorage
        savePostsToStorage(posts);
        // Нормализуем все посты (добавляем avatarClass)
        posts = posts.map(normalizePost);
        // Собираем все посты (из localStorage + серверные)
        const allPosts = collectAllPosts();
        allPosts.sort((a, b)=>b.timestamp - a.timestamp);
        // Рендерим
        feedList.innerHTML = '';
        allPosts.forEach((post)=>{
            feedList.insertAdjacentHTML('beforeend', buildPostHTML(post));
        });
        // Инициализируем интерактивность
        initLikes();
        initComments();
        initFab();
        initHeaderButtons();
        createPostModal();
        createNotificationModal();
        console.log("\u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E, \u043F\u043E\u0441\u0442\u043E\u0432:", allPosts.length);
    } catch (error) {
        console.warn("\u0411\u044D\u043A\u0435\u043D\u0434 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435:", error);
        // Fallback на localStorage
        const existing = getPostsFromStorage();
        if (existing.length === 0) savePostsToStorage(RUSSIAN_POSTS);
        const allPosts = collectAllPosts().map(normalizePost);
        allPosts.sort((a, b)=>b.timestamp - a.timestamp);
        feedList.innerHTML = '';
        allPosts.forEach((post)=>{
            feedList.insertAdjacentHTML('beforeend', buildPostHTML(post));
        });
        initLikes();
        initComments();
        initFab();
        initHeaderButtons();
        createPostModal();
        createNotificationModal();
    }
}
// ========================================
// СБОР ВСЕХ ПОСТОВ
// ========================================
function collectAllPosts() {
    const posts = [];
    const seenIds = new Set();
    const savedLikes = getLikesFromStorage();
    const savedPosts = getPostsFromStorage();
    savedPosts.forEach((post)=>{
        if (!post || typeof post !== 'object') return;
        if (!post.id || seenIds.has(post.id)) return;
        if (!post.text || typeof post.text !== 'string') return;
        if (!post.timestamp || typeof post.timestamp !== 'number') return;
        // Восстанавливаем лайки
        const likeState = savedLikes[post.id];
        if (likeState) {
            post.liked = likeState.liked;
            post.likes = likeState.count;
        }
        // Нормализуем (добавляем avatarClass если нет)
        normalizePost(post);
        posts.push({
            ...post,
            time: getRelativeTime(post.timestamp)
        });
        seenIds.add(post.id);
    });
    return posts;
}
// ========================================
// СОХРАНЕНИЕ И ЗАГРУЗКА ПОСТОВ
// ========================================
function savePostsToStorage(posts) {
    try {
        localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    } catch (e) {
        console.error("community.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u0441\u0442\u043E\u0432:", e);
    }
}
function getPostsFromStorage() {
    try {
        const raw = localStorage.getItem(POSTS_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            console.warn("community.js: \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u0441\u0442\u043E\u0432 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B, \u043E\u0447\u0438\u0449\u0430\u0435\u043C");
            localStorage.removeItem(POSTS_STORAGE_KEY);
            return [];
        }
        return parsed;
    } catch (e) {
        console.error("community.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0430\u0440\u0441\u0438\u043D\u0433\u0430 \u043F\u043E\u0441\u0442\u043E\u0432:", e);
        localStorage.removeItem(POSTS_STORAGE_KEY);
        return [];
    }
}
// ========================================
// СОХРАНЕНИЕ И ЗАГРУЗКА ЛАЙКОВ
// ========================================
function getLikesFromStorage() {
    try {
        return JSON.parse(localStorage.getItem(LIKES_STORAGE_KEY)) || {};
    } catch  {
        return {};
    }
}
function saveLikeToStorage(postId, isLiked, count) {
    const likes = getLikesFromStorage();
    likes[postId] = {
        liked: isLiked,
        count
    };
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likes));
}
// ========================================
// ВЫЧИСЛЕНИЕ ОТНОСИТЕЛЬНОГО ВРЕМЕНИ
// ========================================
function getRelativeTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const MS_IN_MINUTE = 60000;
    const MS_IN_HOUR = 60 * MS_IN_MINUTE;
    const MS_IN_DAY = 24 * MS_IN_HOUR;
    const MS_IN_WEEK = 7 * MS_IN_DAY;
    if (diff < MS_IN_MINUTE) return "\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E";
    if (diff < MS_IN_HOUR) {
        const minutes = Math.floor(diff / MS_IN_MINUTE);
        return `${minutes} ${getMinutesWord(minutes)} \u{43D}\u{430}\u{437}\u{430}\u{434}`;
    }
    if (diff < MS_IN_DAY) {
        const hours = Math.floor(diff / MS_IN_HOUR);
        return `${hours} ${getHoursWord(hours)} \u{43D}\u{430}\u{437}\u{430}\u{434}`;
    }
    if (diff < MS_IN_WEEK) {
        const days = Math.floor(diff / MS_IN_DAY);
        return `${days} ${getDaysWord(days)} \u{43D}\u{430}\u{437}\u{430}\u{434}`;
    }
    const date = new Date(timestamp);
    const dayNum = date.getDate();
    const months = [
        "\u044F\u043D\u0432\u0430\u0440\u044F",
        "\u0444\u0435\u0432\u0440\u0430\u043B\u044F",
        "\u043C\u0430\u0440\u0442\u0430",
        "\u0430\u043F\u0440\u0435\u043B\u044F",
        "\u043C\u0430\u044F",
        "\u0438\u044E\u043D\u044F",
        "\u0438\u044E\u043B\u044F",
        "\u0430\u0432\u0433\u0443\u0441\u0442\u0430",
        "\u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F",
        "\u043E\u043A\u0442\u044F\u0431\u0440\u044F",
        "\u043D\u043E\u044F\u0431\u0440\u044F",
        "\u0434\u0435\u043A\u0430\u0431\u0440\u044F"
    ];
    return `${dayNum} ${months[date.getMonth()]}`;
}
function getMinutesWord(n) {
    if (n % 10 === 1 && n % 100 !== 11) return "\u043C\u0438\u043D\u0443\u0442\u0443";
    if ([
        2,
        3,
        4
    ].includes(n % 10) && ![
        12,
        13,
        14
    ].includes(n % 100)) return "\u043C\u0438\u043D\u0443\u0442\u044B";
    return "\u043C\u0438\u043D\u0443\u0442";
}
function getHoursWord(n) {
    if (n % 10 === 1 && n % 100 !== 11) return "\u0447\u0430\u0441";
    if ([
        2,
        3,
        4
    ].includes(n % 10) && ![
        12,
        13,
        14
    ].includes(n % 100)) return "\u0447\u0430\u0441\u0430";
    return "\u0447\u0430\u0441\u043E\u0432";
}
function getDaysWord(n) {
    if (n % 10 === 1 && n % 100 !== 11) return "\u0434\u0435\u043D\u044C";
    if ([
        2,
        3,
        4
    ].includes(n % 10) && ![
        12,
        13,
        14
    ].includes(n % 100)) return "\u0434\u043D\u044F";
    return "\u0434\u043D\u0435\u0439";
}
// ========================================
// РЕНДЕР ПОСТА
// ========================================
function buildPostHTML(post) {
    const likeSrc = post.liked ? likeFilled : likeOutline;
    const initial = post.initial || post.author?.[0] || '?';
    const avatarClass = post.avatarClass || 'post__avatar--a';
    return `
        <article class="post" data-post-id="${post.id}" data-timestamp="${post.timestamp}">
            <div class="post__header">
                <div class="post__avatar ${avatarClass}">${initial}</div>
                <div class="post__meta">
                    <div class="post__author">${escapeHTML(post.author || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E")}</div>
                    <div class="post__time">${escapeHTML(post.time)}</div>
                </div>
            </div>
            <div class="post__content">
                <p class="post__text">${escapeHTML(post.text)}</p>
            </div>
            <div class="post__actions">
                <button class="post__like-btn ${post.liked ? 'post__like-btn--active' : ''}" type="button">
                    <img class="post__like-icon" src="${likeSrc}" width="20" height="20">
                    <span class="post__like-count">${post.likes || 0}</span>
                </button>
                <button class="post__comment-btn" type="button">
                    <img class="post__comment-icon" src="${commentOutline}" width="20" height="20">
                    <span class="post__comment-count">0 \u{43A}\u{43E}\u{43C}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}\u{438}\u{435}\u{432}</span>
                </button>
            </div>
        </article>
    `;
}
// ========================================
// ЛАЙКИ
// ========================================
function initLikes() {
    const feedList = document.querySelector('.feed__list');
    if (!feedList) return;
    feedList.addEventListener('click', async (e)=>{
        const likeBtn = e.target.closest('.post__like-btn');
        if (!likeBtn) return;
        e.preventDefault();
        const postId = likeBtn.closest('.post').dataset.postId;
        const countEl = likeBtn.querySelector('.post__like-count');
        const imgEl = likeBtn.querySelector('.post__like-icon');
        const isCurrentlyLiked = likeBtn.classList.contains('post__like-btn--active');
        const newLiked = !isCurrentlyLiked;
        const newCount = newLiked ? (parseInt(countEl.textContent) || 0) + 1 : Math.max(0, (parseInt(countEl.textContent) || 0) - 1);
        if (newLiked) {
            likeBtn.classList.add('post__like-btn--active');
            imgEl.src = likeFilled;
        } else {
            likeBtn.classList.remove('post__like-btn--active');
            imgEl.src = likeOutline;
        }
        countEl.textContent = newCount;
        // Сохраняем в localStorage
        saveLikeToStorage(postId, newLiked, newCount);
        // Отправляем на сервер (если доступен)
        try {
            await (0, _apiJs.api).toggleLike(postId);
        } catch (error) {
            console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043B\u0430\u0439\u043A \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435:", error);
        }
    });
}
// ========================================
// КОММЕНТАРИИ
// ========================================
function initComments() {
    const feedList = document.querySelector('.feed__list');
    if (!feedList) return;
    feedList.addEventListener('click', (e)=>{
        if (e.target.closest('.post__comment-btn')) {
            e.preventDefault();
            showNotificationModal("\u0420\u0430\u0437\u0434\u0435\u043B \u0432 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0435", "\u041F\u0440\u0438\u043D\u043E\u0441\u0438\u043C \u0441\u0432\u043E\u0438 \u0438\u0437\u0432\u0438\u043D\u0435\u043D\u0438\u044F \u2014 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u0441\u043A\u043E\u0440\u043E \u0431\u0443\u0434\u0443\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B. \u041C\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u043D\u0430\u0434 \u0442\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u0432\u044B \u043C\u043E\u0433\u043B\u0438 \u043E\u0442\u0432\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043F\u043E\u0441\u0442\u044B \u0434\u0440\u0443\u0433\u0438\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u0438 \u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043E\u043F\u044B\u0442\u043E\u043C.");
        }
    });
}
// ========================================
// FAB
// ========================================
function initFab() {
    const fab = document.querySelector('.fab');
    if (!fab) return;
    fab.addEventListener('click', ()=>openPostModal());
}
// ========================================
// КНОПКИ В ШАПКЕ
// ========================================
function initHeaderButtons() {
    const searchBtn = document.querySelector('.page-header__btn[aria-label="\u041F\u043E\u0438\u0441\u043A"]');
    const filterBtn = document.querySelector('.page-header__btn[aria-label="\u0424\u0438\u043B\u044C\u0442\u0440\u044B"]');
    const createBtn = document.querySelector('.page-header__btn[aria-label="\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439"]');
    if (searchBtn) searchBtn.addEventListener('click', openSearchModal);
    if (filterBtn) filterBtn.addEventListener('click', openFilterModal);
    if (createBtn) createBtn.addEventListener('click', ()=>openPostModal());
}
// ========================================
// МОДАЛКА ПОИСКА
// ========================================
function openSearchModal() {
    const old = document.querySelector('.community-search-overlay');
    if (old) old.remove();
    const overlay = document.createElement('div');
    overlay.className = 'community-search-overlay';
    overlay.innerHTML = `
        <div class="community-search-modal">
            <button class="community-search-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 class="community-search-modal__title">\u{41F}\u{43E}\u{438}\u{441}\u{43A} \u{43F}\u{43E} \u{43F}\u{43E}\u{441}\u{442}\u{430}\u{43C}</h3>
            <input 
                type="text" 
                class="community-search-modal__input" 
                id="community-search-input"
                placeholder="\u{412}\u{432}\u{435}\u{434}\u{438}\u{442}\u{435} \u{441}\u{43B}\u{43E}\u{432}\u{430} \u{434}\u{43B}\u{44F} \u{43F}\u{43E}\u{438}\u{441}\u{43A}\u{430}..."
                autocomplete="off"
            >
            <div class="community-search-modal__results" id="community-search-results">
                <p class="community-search-modal__empty">\u{41D}\u{430}\u{447}\u{43D}\u{438}\u{442}\u{435} \u{432}\u{432}\u{43E}\u{434}\u{438}\u{442}\u{44C} \u{437}\u{430}\u{43F}\u{440}\u{43E}\u{441}</p>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(()=>overlay.classList.add('community-search-overlay--active'));
    const input = overlay.querySelector('#community-search-input');
    const results = overlay.querySelector('#community-search-results');
    setTimeout(()=>input.focus(), 100);
    input.addEventListener('input', ()=>{
        const query = input.value.trim();
        if (!query) {
            results.innerHTML = '<p class="community-search-modal__empty">\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0432\u0432\u043E\u0434\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441</p>';
            return;
        }
        const found = searchPosts(query);
        renderSearchResults(results, found);
    });
    const close = ()=>{
        overlay.classList.remove('community-search-overlay--active');
        setTimeout(()=>{
            overlay.remove();
            document.body.style.overflow = '';
        }, 300);
    };
    overlay.querySelector('.community-search-modal__close').addEventListener('click', close);
    overlay.addEventListener('click', (e)=>{
        if (e.target === overlay) close();
    });
    const handleEsc = (e)=>{
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
}
function searchPosts(query) {
    const words = query.toLowerCase().split(/\s+/).filter((w)=>w.length > 0);
    const posts = document.querySelectorAll('.post');
    const results = [];
    posts.forEach((post)=>{
        const textEl = post.querySelector('.post__text');
        if (!textEl) return;
        const text = textEl.textContent.toLowerCase();
        const allWordsFound = words.every((word)=>text.includes(word));
        if (allWordsFound) results.push({
            id: post.dataset.postId,
            text: textEl.textContent,
            author: post.querySelector('.post__author')?.textContent || "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E",
            time: post.querySelector('.post__time')?.textContent || ''
        });
    });
    return results;
}
function renderSearchResults(container, results) {
    if (results.length === 0) {
        container.innerHTML = '<p class="community-search-modal__empty">\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E</p>';
        return;
    }
    container.innerHTML = results.map((r)=>`
            <div class="community-search-result" data-post-id="${escapeHTML(r.id)}">
                <div class="community-search-result__icon">\u{1F4DD}</div>
                <div class="community-search-result__info">
                    <div class="community-search-result__text">${escapeHTML(r.text)}</div>
                    <div class="community-search-result__meta">${escapeHTML(r.author)} \u{2022} ${escapeHTML(r.time)}</div>
                </div>
            </div>
        `).join('');
    container.querySelectorAll('.community-search-result').forEach((el)=>{
        el.addEventListener('click', ()=>{
            const postId = el.dataset.postId;
            const post = document.querySelector(`[data-post-id="${postId}"]`);
            if (post) {
                post.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                post.style.transition = 'background 0.3s';
                post.style.background = '#eef9f3';
                setTimeout(()=>{
                    post.style.background = '';
                }, 2000);
            }
            el.closest('.community-search-overlay').querySelector('.community-search-modal__close').click();
        });
    });
}
// ========================================
// МОДАЛКА ФИЛЬТРОВ ПО ДАТЕ
// ========================================
function openFilterModal() {
    const old = document.querySelector('.community-filter-overlay');
    if (old) old.remove();
    const overlay = document.createElement('div');
    overlay.className = 'community-filter-overlay';
    overlay.innerHTML = `
        <div class="community-filter-modal">
            <button class="community-filter-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 class="community-filter-modal__title">\u{424}\u{438}\u{43B}\u{44C}\u{442}\u{440} \u{43F}\u{43E} \u{434}\u{430}\u{442}\u{435}</h3>
            <div class="community-filter-chips">
                <button class="community-filter-chip community-filter-chip--active" data-filter="all" type="button">\u{412}\u{441}\u{435}</button>
                <button class="community-filter-chip" data-filter="today" type="button">\u{421}\u{435}\u{433}\u{43E}\u{434}\u{43D}\u{44F}</button>
                <button class="community-filter-chip" data-filter="yesterday" type="button">\u{412}\u{447}\u{435}\u{440}\u{430}</button>
                <button class="community-filter-chip" data-filter="week" type="button">\u{417}\u{430} \u{43D}\u{435}\u{434}\u{435}\u{43B}\u{44E}</button>
                <button class="community-filter-chip" data-filter="month" type="button">\u{417}\u{430} \u{43C}\u{435}\u{441}\u{44F}\u{446}</button>
            </div>
            <div class="community-filter-modal__actions">
                <button class="community-filter-btn community-filter-btn--reset" id="community-filter-reset" type="button">\u{421}\u{431}\u{440}\u{43E}\u{441}\u{438}\u{442}\u{44C}</button>
                <button class="community-filter-btn community-filter-btn--apply" id="community-filter-apply" type="button">\u{41F}\u{440}\u{438}\u{43C}\u{435}\u{43D}\u{438}\u{442}\u{44C}</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(()=>overlay.classList.add('community-filter-overlay--active'));
    const chips = overlay.querySelectorAll('.community-filter-chip');
    let selectedFilter = 'all';
    chips.forEach((chip)=>{
        chip.addEventListener('click', ()=>{
            chips.forEach((c)=>c.classList.remove('community-filter-chip--active'));
            chip.classList.add('community-filter-chip--active');
            selectedFilter = chip.dataset.filter;
        });
    });
    overlay.querySelector('#community-filter-reset').addEventListener('click', ()=>{
        restoreAllPosts();
        overlay.querySelector('.community-filter-modal__close').click();
    });
    overlay.querySelector('#community-filter-apply').addEventListener('click', ()=>{
        applyDateFilter(selectedFilter);
        overlay.querySelector('.community-filter-modal__close').click();
    });
    const close = ()=>{
        overlay.classList.remove('community-filter-overlay--active');
        setTimeout(()=>{
            overlay.remove();
            document.body.style.overflow = '';
        }, 300);
    };
    overlay.querySelector('.community-filter-modal__close').addEventListener('click', close);
    overlay.addEventListener('click', (e)=>{
        if (e.target === overlay) close();
    });
    const handleEsc = (e)=>{
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
}
function applyDateFilter(filter) {
    const posts = document.querySelectorAll('.post');
    const now = Date.now();
    const MS_IN_DAY = 86400000;
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayStartTs = todayStart.getTime();
    const yesterdayStartTs = todayStartTs - MS_IN_DAY;
    const weekStartTs = now - 7 * MS_IN_DAY;
    const monthStartTs = now - 30 * MS_IN_DAY;
    posts.forEach((post)=>{
        const timestamp = parseInt(post.dataset.timestamp);
        if (isNaN(timestamp)) {
            post.style.display = '';
            return;
        }
        let show = false;
        switch(filter){
            case 'all':
                show = true;
                break;
            case 'today':
                show = timestamp >= todayStartTs;
                break;
            case 'yesterday':
                show = timestamp >= yesterdayStartTs && timestamp < todayStartTs;
                break;
            case 'week':
                show = timestamp >= weekStartTs;
                break;
            case 'month':
                show = timestamp >= monthStartTs;
                break;
        }
        post.style.display = show ? '' : 'none';
    });
}
function restoreAllPosts() {
    const posts = document.querySelectorAll('.post');
    posts.forEach((post)=>{
        post.style.display = '';
    });
}
// ========================================
// МОДАЛКА СОЗДАНИЯ ПОСТА
// ========================================
function createPostModal() {
    if (document.getElementById('post-modal-overlay')) return;
    const modalHTML = `
        <div class="modal-overlay" id="post-modal-overlay">
            <div class="modal" id="post-modal">
                <button class="modal__close" id="modal-close-btn" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="modal__header">
                    <h2 class="modal__title">\u{41D}\u{43E}\u{432}\u{44B}\u{439} \u{43F}\u{43E}\u{441}\u{442}</h2>
                    <p class="modal__subtitle">\u{420}\u{430}\u{441}\u{441}\u{43A}\u{430}\u{436}\u{438}\u{442}\u{435} \u{43E} \u{441}\u{432}\u{43E}\u{451}\u{43C} \u{441}\u{430}\u{43C}\u{43E}\u{447}\u{443}\u{432}\u{441}\u{442}\u{432}\u{438}\u{438} \u{438}\u{43B}\u{438} \u{437}\u{430}\u{434}\u{430}\u{439}\u{442}\u{435} \u{432}\u{43E}\u{43F}\u{440}\u{43E}\u{441}</p>
                </div>
                <div class="modal__body">
                    <textarea class="modal__textarea" id="modal-textarea" placeholder="\u{41A}\u{430}\u{43A} \u{432}\u{44B} \u{441}\u{435}\u{431}\u{44F} \u{447}\u{443}\u{432}\u{441}\u{442}\u{432}\u{443}\u{435}\u{442}\u{435} \u{441}\u{435}\u{433}\u{43E}\u{434}\u{43D}\u{44F}?" maxlength="500"></textarea>
                    <div class="modal__counter">
                        <span id="modal-counter-text">0</span> / 500
                    </div>
                </div>
                <div class="modal__footer">
                    <button class="modal__btn modal__btn--cancel" id="modal-cancel-btn" type="button">\u{41E}\u{442}\u{43C}\u{435}\u{43D}\u{430}</button>
                    <button class="modal__btn modal__btn--submit" id="modal-submit-btn" type="button" disabled>\u{41E}\u{43F}\u{443}\u{431}\u{43B}\u{438}\u{43A}\u{43E}\u{432}\u{430}\u{442}\u{44C}</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const overlay = document.getElementById('post-modal-overlay');
    const closeBtn = document.getElementById('modal-close-btn');
    const cancelBtn = document.getElementById('modal-cancel-btn');
    const submitBtn = document.getElementById('modal-submit-btn');
    const textarea = document.getElementById('modal-textarea');
    const counterText = document.getElementById('modal-counter-text');
    closeBtn.addEventListener('click', closePostModal);
    cancelBtn.addEventListener('click', closePostModal);
    overlay.addEventListener('click', (e)=>{
        if (e.target === overlay) closePostModal();
    });
    document.addEventListener('keydown', (e)=>{
        if (e.key === 'Escape' && overlay.classList.contains('modal-overlay--active')) closePostModal();
    });
    textarea.addEventListener('input', ()=>{
        const length = textarea.value.trim().length;
        counterText.textContent = textarea.value.length;
        submitBtn.disabled = length === 0;
    });
    submitBtn.addEventListener('click', async ()=>{
        const text = textarea.value.trim();
        if (!text) return;
        submitBtn.disabled = true;
        submitBtn.textContent = "\u041F\u0443\u0431\u043B\u0438\u043A\u0443\u0435\u043C\u2026";
        const feedList = document.querySelector('.feed__list');
        const newPost = {
            id: 'post-' + Date.now(),
            text: text,
            author: currentUser.name,
            avatarClass: currentUser.avatarClass,
            initial: currentUser.initial,
            timestamp: Date.now(),
            likes: 0,
            liked: false
        };
        // Сохраняем в localStorage
        const savedPosts = getPostsFromStorage();
        savedPosts.unshift(newPost);
        savePostsToStorage(savedPosts);
        // Рендерим в начало ленты
        if (feedList) feedList.insertAdjacentHTML('afterbegin', buildPostHTML({
            ...newPost,
            time: "\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E"
        }));
        // Отправляем на сервер (если доступен)
        try {
            await (0, _apiJs.api).createPost(text);
        } catch (error) {
            console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435, \u043D\u043E \u043F\u043E\u0441\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E:", error);
        }
        closePostModal();
    });
}
function openPostModal() {
    const overlay = document.getElementById('post-modal-overlay');
    const textarea = document.getElementById('modal-textarea');
    const submitBtn = document.getElementById('modal-submit-btn');
    if (!overlay) return;
    overlay.classList.add('modal-overlay--active');
    document.body.style.overflow = 'hidden';
    setTimeout(()=>textarea.focus(), 100);
    textarea.value = '';
    document.getElementById('modal-counter-text').textContent = '0';
    submitBtn.disabled = true;
    submitBtn.textContent = "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C";
}
function closePostModal() {
    const overlay = document.getElementById('post-modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('modal-overlay--active');
    document.body.style.overflow = '';
}
// ========================================
// МОДАЛКА УВЕДОМЛЕНИЯ
// ========================================
function createNotificationModal() {
    if (document.getElementById('notification-modal-overlay')) return;
    const modalHTML = `
        <div class="modal-overlay" id="notification-modal-overlay">
            <div class="modal modal--notification" id="notification-modal">
                <button class="modal__close" id="notification-close-btn" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="modal__body modal__body--centered">
                    <div class="notification-modal__icon">\u{26A0}</div>
                    <h2 class="modal__title modal__title--centered" id="notification-title">\u{420}\u{430}\u{437}\u{434}\u{435}\u{43B} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}</h2>
                    <p class="modal__text" id="notification-text">\u{42D}\u{442}\u{43E}\u{442} \u{444}\u{443}\u{43D}\u{43A}\u{446}\u{438}\u{43E}\u{43D}\u{430}\u{43B} \u{441}\u{43A}\u{43E}\u{440}\u{43E} \u{431}\u{443}\u{434}\u{435}\u{442} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{435}\u{43D}.</p>
                </div>
                <div class="modal__footer modal__footer--centered">
                    <button class="modal__btn modal__btn--submit" id="notification-ok-btn" type="button">\u{41F}\u{43E}\u{43D}\u{44F}\u{442}\u{43D}\u{43E}</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const overlay = document.getElementById('notification-modal-overlay');
    const closeBtn = document.getElementById('notification-close-btn');
    const okBtn = document.getElementById('notification-ok-btn');
    closeBtn.addEventListener('click', closeNotificationModal);
    okBtn.addEventListener('click', closeNotificationModal);
    overlay.addEventListener('click', (e)=>{
        if (e.target === overlay) closeNotificationModal();
    });
    document.addEventListener('keydown', (e)=>{
        if (e.key === 'Escape' && overlay.classList.contains('modal-overlay--active')) closeNotificationModal();
    });
}
function showNotificationModal(title, text) {
    const overlay = document.getElementById('notification-modal-overlay');
    const titleEl = document.getElementById('notification-title');
    const textEl = document.getElementById('notification-text');
    if (!overlay) return;
    if (titleEl) titleEl.textContent = title;
    if (textEl) textEl.textContent = text;
    overlay.classList.add('modal-overlay--active');
    document.body.style.overflow = 'hidden';
}
function closeNotificationModal() {
    const overlay = document.getElementById('notification-modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('modal-overlay--active');
    document.body.style.overflow = '';
}
// ========================================
// ESCAPE HTML
// ========================================
function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&<>"']/g, (tag)=>({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[tag]);
}

},{"8a926070c458416f":"7xZsT","3afcbf236c075eb6":"8jLiI","dd5dac130d81b270":"7isuL","2a522c83fbf178ec":"cWQwd","./api.js":"4Mmna","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7xZsT":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("like.b225cd68.png") + "?" + Date.now();

},{}],"8jLiI":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("like_checked.91fd42f5.png") + "?" + Date.now();

},{}],"7isuL":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("add_comment.29c3d777.png") + "?" + Date.now();

},{}],"cWQwd":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("add_comment_checked.12f42580.png") + "?" + Date.now();

},{}],"2LdEB":[function(require,module,exports,__globalThis) {
// ========================================
// УНИВЕРСАЛЬНАЯ СИСТЕМА МОДАЛЬНЫХ ОКОН
// ========================================
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// ========================================
// ИНИЦИАЛИЗАЦИЯ СТРАНИЦЫ НАСТРОЕК
// ========================================
parcelHelpers.export(exports, "initSettings", ()=>initSettings);
function showModal({ type = 'alert', title = '', message = '', placeholder = '', defaultValue = '', confirmText = "\u041F\u043E\u043D\u044F\u0442\u043D\u043E", cancelText = "\u041E\u0442\u043C\u0435\u043D\u0430" } = {}) {
    return new Promise((resolve)=>{
        const oldOverlay = document.querySelector('.settings-modal-overlay');
        if (oldOverlay) oldOverlay.remove();
        const overlay = document.createElement('div');
        overlay.className = 'settings-modal-overlay';
        let inputHTML = '';
        if (type === 'prompt') inputHTML = `<input type="text" class="settings-modal__input" placeholder="${escapeHTML(placeholder)}" value="${escapeHTML(defaultValue)}" autocomplete="off">`;
        let buttonsHTML = '';
        if (type === 'alert') buttonsHTML = `<button class="settings-modal__btn settings-modal__btn--confirm" data-action="confirm">${escapeHTML(confirmText)}</button>`;
        else buttonsHTML = `
                <button class="settings-modal__btn settings-modal__btn--cancel" data-action="cancel">${escapeHTML(cancelText)}</button>
                <button class="settings-modal__btn settings-modal__btn--confirm" data-action="confirm">${escapeHTML(confirmText)}</button>
            `;
        overlay.innerHTML = `
            <div class="settings-modal">
                <button class="settings-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <h3 class="settings-modal__title">${escapeHTML(title)}</h3>
                ${message ? `<p class="settings-modal__message">${escapeHTML(message)}</p>` : ''}
                ${inputHTML}
                <div class="settings-modal__buttons">${buttonsHTML}</div>
            </div>
        `;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(()=>overlay.classList.add('settings-modal-overlay--active'));
        const close = (value)=>{
            overlay.classList.remove('settings-modal-overlay--active');
            setTimeout(()=>{
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
            resolve(value);
        };
        const closeBtn = overlay.querySelector('.settings-modal__close');
        const input = overlay.querySelector('.settings-modal__input');
        const confirmBtn = overlay.querySelector('[data-action="confirm"]');
        if (input) {
            setTimeout(()=>input.focus(), 100);
            input.addEventListener('keydown', (e)=>{
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const value = input.value.trim();
                    if (value) close(type === 'prompt' ? value : true);
                    else {
                        input.classList.add('settings-modal__input--error');
                        setTimeout(()=>input.classList.remove('settings-modal__input--error'), 1500);
                    }
                }
            });
        }
        overlay.addEventListener('click', (e)=>{
            if (e.target === overlay) close(type === 'prompt' ? null : false);
            const actionBtn = e.target.closest('[data-action]');
            if (actionBtn) {
                const action = actionBtn.dataset.action;
                if (action === 'confirm') {
                    if (type === 'prompt') {
                        const value = input.value.trim();
                        if (value) close(value);
                        else {
                            input.classList.add('settings-modal__input--error');
                            setTimeout(()=>input.classList.remove('settings-modal__input--error'), 1500);
                        }
                    } else close(true);
                } else if (action === 'cancel') close(type === 'prompt' ? null : false);
            }
        });
        closeBtn.addEventListener('click', ()=>close(type === 'prompt' ? null : false));
        const handleEscape = (e)=>{
            if (e.key === 'Escape') {
                close(type === 'prompt' ? null : false);
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
}
function showSettingsAlert(title, message) {
    return showModal({
        type: 'alert',
        title,
        message,
        confirmText: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E"
    });
}
function showSettingsPrompt(title, message, placeholder = '', defaultValue = '') {
    return showModal({
        type: 'prompt',
        title,
        message,
        placeholder,
        defaultValue,
        confirmText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
        cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430"
    });
}
function showSettingsConfirm(title, message) {
    return showModal({
        type: 'confirm',
        title,
        message,
        confirmText: "\u0414\u0430",
        cancelText: "\u041D\u0435\u0442"
    });
}
function initSettings() {
    if (!document.querySelector('.profile')) return;
    initProfileEdit();
    initAllergenManagement();
    initToggles();
    initContactForm();
    initSurvey();
    initNotificationSettings();
    console.log("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u044B");
}
// ========================================
// РЕДАКТИРОВАНИЕ ПРОФИЛЯ
// ========================================
function initProfileEdit() {
    const editBtn = document.querySelector('.profile__edit-btn');
    if (!editBtn) return;
    editBtn.addEventListener('click', async ()=>{
        const nameEl = document.querySelector('.profile__name');
        const currentName = nameEl ? nameEl.textContent.trim() : '';
        const newName = await showSettingsPrompt("\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u0432\u043E\u0435 \u0438\u043C\u044F:", "\u0412\u0430\u0448\u0435 \u0438\u043C\u044F", currentName);
        if (newName) {
            if (nameEl) nameEl.textContent = newName;
            localStorage.setItem('user_name', newName);
            await showSettingsAlert("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D", `\u{412}\u{430}\u{448}\u{435} \u{438}\u{43C}\u{44F} \u{438}\u{437}\u{43C}\u{435}\u{43D}\u{435}\u{43D}\u{43E} \u{43D}\u{430} "${newName}"`);
        }
    });
    const savedName = localStorage.getItem('user_name');
    if (savedName) {
        const nameEl = document.querySelector('.profile__name');
        if (nameEl) nameEl.textContent = savedName;
    }
}
// ========================================
// УПРАВЛЕНИЕ АЛЛЕРГЕНАМИ
// ========================================
function initAllergenManagement() {
    const allergenList = document.querySelector('.allergens__list');
    if (!allergenList) return;
    allergenList.addEventListener('click', async (e)=>{
        const removeBtn = e.target.closest('.allergen-tag__remove');
        if (removeBtn) {
            const tag = removeBtn.closest('.allergen-tag');
            const allergenName = tag.querySelector('.allergen-tag__text').textContent;
            const confirmed = await showSettingsConfirm("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0430\u043B\u043B\u0435\u0440\u0433\u0435\u043D", `\u{412}\u{44B} \u{443}\u{432}\u{435}\u{440}\u{435}\u{43D}\u{44B}, \u{447}\u{442}\u{43E} \u{445}\u{43E}\u{442}\u{438}\u{442}\u{435} \u{443}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{44C} "${allergenName}"?`);
            if (confirmed && tag) {
                tag.remove();
                updateAllergenCount();
                saveAllergens();
            }
        }
    });
    const addBtn = allergenList.querySelector('.allergen-tag--add');
    if (addBtn) addBtn.addEventListener('click', async ()=>{
        const allergenName = await showSettingsPrompt("\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0430\u043B\u043B\u0435\u0440\u0433\u0435\u043D", "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0430\u043B\u043B\u0435\u0440\u0433\u0435\u043D\u0430:", "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0410\u043C\u0431\u0440\u043E\u0437\u0438\u044F");
        if (allergenName) addAllergen(allergenName);
    });
    loadAllergens();
}
function addAllergen(name) {
    const allergenList = document.querySelector('.allergens__list');
    if (!allergenList) return;
    const addBtn = allergenList.querySelector('.allergen-tag--add');
    const tag = document.createElement('div');
    tag.className = 'allergen-tag';
    tag.innerHTML = `<span class="allergen-tag__text">${escapeHTML(name)}</span> <button class="allergen-tag__remove" type="button" aria-label="\u{423}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{44C}">\xd7</button>`;
    if (addBtn) allergenList.insertBefore(tag, addBtn);
    else allergenList.appendChild(tag);
    updateAllergenCount();
    saveAllergens();
}
function updateAllergenCount() {
    const countEl = document.querySelector('.allergens__count');
    const tags = document.querySelectorAll('.allergen-tag:not(.allergen-tag--add)');
    if (countEl) countEl.textContent = `${tags.length} \u{430}\u{43A}\u{442}\u{438}\u{432}\u{43D}\u{44B}`;
}
function saveAllergens() {
    const tags = document.querySelectorAll('.allergen-tag:not(.allergen-tag--add)');
    const allergens = Array.from(tags).map((tag)=>{
        const textEl = tag.querySelector('.allergen-tag__text');
        return textEl ? textEl.textContent : '';
    });
    try {
        localStorage.setItem('user_allergens', JSON.stringify(allergens));
    } catch (e) {
        console.error(e);
    }
}
function loadAllergens() {
    const savedAllergens = localStorage.getItem('user_allergens');
    const allergenList = document.querySelector('.allergens__list');
    if (!allergenList) return;
    const addBtn = allergenList.querySelector('.allergen-tag--add');
    allergenList.innerHTML = '';
    if (addBtn) allergenList.appendChild(addBtn);
    if (savedAllergens) try {
        const allergens = JSON.parse(savedAllergens);
        if (!Array.isArray(allergens)) {
            localStorage.removeItem('user_allergens');
            return;
        }
        allergens.forEach((allergen)=>{
            if (typeof allergen === 'string' && allergen.trim()) addAllergen(allergen.trim());
        });
    } catch (e) {
        console.error("settings.js: \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0430\u0440\u0441\u0438\u043D\u0433\u0430 \u0430\u043B\u043B\u0435\u0440\u0433\u0435\u043D\u043E\u0432:", e);
        localStorage.removeItem('user_allergens');
    }
    updateAllergenCount();
}
// ========================================
// ПЕРЕКЛЮЧАТЕЛИ НАСТРОЕК
// ========================================
function initToggles() {
    const toggles = document.querySelectorAll('.toggle__input');
    toggles.forEach((toggle)=>{
        toggle.addEventListener('change', (e)=>{
            const settingName = e.target.closest('.settings-menu__item').querySelector('.settings-menu__label').textContent;
            const isEnabled = e.target.checked;
            localStorage.setItem(`setting_${settingName}`, isEnabled);
        });
    });
    toggles.forEach((toggle)=>{
        const settingName = toggle.closest('.settings-menu__item').querySelector('.settings-menu__label').textContent;
        const savedState = localStorage.getItem(`setting_${settingName}`);
        if (savedState !== null) toggle.checked = savedState === 'true';
    });
}
// ========================================
// ФОРМА СВЯЗИ С ПОДДЕРЖКОЙ
// ========================================
function initContactForm() {
    const input = document.querySelector('.contact-support__input');
    if (!input) return;
    input.addEventListener('keypress', async (e)=>{
        if (e.key === 'Enter') {
            e.preventDefault();
            const value = input.value.trim();
            if (value) {
                await showSettingsAlert("\u0421\u043F\u0430\u0441\u0438\u0431\u043E!", `\u{41C}\u{44B} \u{441}\u{432}\u{44F}\u{436}\u{435}\u{43C}\u{441}\u{44F} \u{441} \u{432}\u{430}\u{43C}\u{438} \u{43F}\u{43E} \u{43A}\u{43E}\u{43D}\u{442}\u{430}\u{43A}\u{442}\u{443}: ${value}`);
                input.value = '';
            }
        }
    });
}
// ========================================
// ОПРОС — НОВАЯ ЛОГИКА
// ========================================
const SURVEY_STORAGE_KEY = 'vremya_tsveti_survey_completed';
const SURVEY_COOLDOWN_DAYS = 7;
function initSurvey() {
    const surveySection = document.querySelector('.survey');
    const ratingBtns = document.querySelectorAll('.survey__rating-btn');
    const checkboxes = document.querySelectorAll('.survey__checkbox-input');
    const submitBtn = document.querySelector('.survey__submit-btn');
    const messageEl = document.querySelector('.survey__completed-message');
    if (!surveySection || !submitBtn) return;
    // Проверяем, когда был пройден опрос
    const surveyStatus = checkSurveyStatus();
    if (surveyStatus.completed) // Опрос уже пройден — показываем сообщение и делаем неактивным
    disableSurvey(surveyStatus.completedAt);
    else // Опрос доступен — настраиваем обычную логику
    setupActiveSurvey(ratingBtns, checkboxes, submitBtn, messageEl);
}
function checkSurveyStatus() {
    try {
        const raw = localStorage.getItem(SURVEY_STORAGE_KEY);
        if (!raw) return {
            completed: false
        };
        const data = JSON.parse(raw);
        if (!data || !data.completedAt) return {
            completed: false
        };
        const completedAt = new Date(data.completedAt);
        const now = new Date();
        const diffDays = (now - completedAt) / 86400000;
        if (diffDays >= SURVEY_COOLDOWN_DAYS) {
            // Прошло больше недели — можно проходить снова
            localStorage.removeItem(SURVEY_STORAGE_KEY);
            return {
                completed: false
            };
        }
        return {
            completed: true,
            completedAt
        };
    } catch (e) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0430 \u043E\u043F\u0440\u043E\u0441\u0430:", e);
        return {
            completed: false
        };
    }
}
function disableSurvey(completedAt) {
    const surveySection = document.querySelector('.survey');
    const ratingBtns = document.querySelectorAll('.survey__rating-btn');
    const checkboxes = document.querySelectorAll('.survey__checkbox-input');
    const submitBtn = document.querySelector('.survey__submit-btn');
    const messageEl = document.querySelector('.survey__completed-message');
    if (!surveySection) return;
    // Добавляем класс для визуального отключения
    surveySection.classList.add('survey--disabled');
    // Отключаем все интерактивные элементы
    ratingBtns.forEach((btn)=>{
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
    });
    checkboxes.forEach((cb)=>{
        cb.disabled = true;
        cb.style.pointerEvents = 'none';
    });
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.pointerEvents = 'none';
        submitBtn.style.opacity = '0.5';
        submitBtn.style.cursor = 'not-allowed';
    }
    // Показываем сообщение
    if (messageEl) {
        const completedDate = new Date(completedAt);
        const nextAvailable = new Date(completedDate);
        nextAvailable.setDate(nextAvailable.getDate() + SURVEY_COOLDOWN_DAYS);
        const options = {
            day: 'numeric',
            month: 'long'
        };
        const completedStr = completedDate.toLocaleDateString('ru-RU', options);
        const nextStr = nextAvailable.toLocaleDateString('ru-RU', options);
        messageEl.textContent = `\u{412}\u{44B} \u{443}\u{436}\u{435} \u{43F}\u{440}\u{43E}\u{448}\u{43B}\u{438} \u{43E}\u{43F}\u{440}\u{43E}\u{441} ${completedStr}. \u{41D}\u{43E}\u{432}\u{44B}\u{439} \u{43E}\u{43F}\u{440}\u{43E}\u{441} \u{43F}\u{43E}\u{44F}\u{432}\u{438}\u{442}\u{441}\u{44F} ${nextStr}.`;
        messageEl.style.display = 'block';
    }
    console.log("\u041E\u043F\u0440\u043E\u0441 \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D \u0434\u043E:", new Date(completedAt).toLocaleDateString('ru-RU'));
}
function setupActiveSurvey(ratingBtns, checkboxes, submitBtn, messageEl) {
    // Скрываем сообщение если есть
    if (messageEl) messageEl.style.display = 'none';
    // Выбор рейтинга
    ratingBtns.forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            const value = parseInt(btn.dataset.value || btn.textContent.trim());
            if (btn.classList.contains('survey__rating-btn--active')) {
                btn.classList.remove('survey__rating-btn--active', 'survey__rating-btn--mint', 'survey__rating-btn--yellow', 'survey__rating-btn--red');
                return;
            }
            ratingBtns.forEach((b)=>{
                b.classList.remove('survey__rating-btn--active', 'survey__rating-btn--mint', 'survey__rating-btn--yellow', 'survey__rating-btn--red');
            });
            btn.classList.add('survey__rating-btn--active');
            if (value >= 4) btn.classList.add('survey__rating-btn--mint');
            else if (value === 3) btn.classList.add('survey__rating-btn--yellow');
            else btn.classList.add('survey__rating-btn--red');
        });
    });
    // Отправка опроса
    if (submitBtn) submitBtn.addEventListener('click', async ()=>{
        const selectedRating = document.querySelector('.survey__rating-btn--active');
        const selectedCheckboxes = Array.from(checkboxes).filter((cb)=>cb.checked).map((cb)=>cb.value);
        if (!selectedRating) {
            await showSettingsAlert("\u041E\u0446\u0435\u043D\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0446\u0435\u043D\u043A\u0443 \u043E\u0442 1 \u0434\u043E 5");
            return;
        }
        if (selectedCheckboxes.length === 0) {
            await showSettingsAlert("\u041F\u0443\u043D\u043A\u0442\u044B \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u044B", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u043F\u0443\u043D\u043A\u0442");
            return;
        }
        const surveyData = {
            rating: parseInt(selectedRating.textContent),
            useful: selectedCheckboxes,
            completedAt: new Date().toISOString()
        };
        // Сохраняем факт прохождения опроса
        localStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(surveyData));
        await showSettingsAlert("\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u043E\u0442\u0437\u044B\u0432!", `\u{412}\u{430}\u{448}\u{430} \u{43E}\u{446}\u{435}\u{43D}\u{43A}\u{430}: ${surveyData.rating}

\u{41F}\u{43E}\u{43B}\u{435}\u{437}\u{43D}\u{43E}\u{435}: ${selectedCheckboxes.join(', ')}`);
        // Сброс формы и отключение опроса
        ratingBtns.forEach((b)=>b.classList.remove('survey__rating-btn--active', 'survey__rating-btn--mint', 'survey__rating-btn--yellow', 'survey__rating-btn--red'));
        checkboxes.forEach((cb)=>cb.checked = false);
        // Отключаем опрос и показываем сообщение
        disableSurvey(surveyData.completedAt);
    });
}
// ========================================
// NOTIFICATION SETTINGS — ИСПРАВЛЕНО ДЛЯ МОБИЛЬНЫХ
// ========================================
function initNotificationSettings() {
    const notificationToggle = Array.from(document.querySelectorAll('.toggle__input')).find((toggle)=>{
        const label = toggle.closest('.settings-menu__item')?.querySelector('.settings-menu__label');
        return label && label.textContent.trim() === "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F";
    });
    if (!notificationToggle) {
        console.warn('settings.js: toggle "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F" \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D');
        return;
    }
    // 1. Восстанавливаем состояние из localStorage
    const savedState = localStorage.getItem("setting_\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F");
    if (savedState === 'true') notificationToggle.checked = true;
    // 2. Проверяем, доступен ли Notification API
    const isNotificationAPISupported = 'Notification' in window;
    // 3. Обработчик для клика (десктоп)
    notificationToggle.addEventListener('change', async (e)=>{
        const isChecked = e.target.checked;
        localStorage.setItem("setting_\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", isChecked);
        console.log("\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F:", isChecked ? "\u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B" : "\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B");
        // Если API доступен и пользователь включил — запрашиваем разрешение
        if (isChecked && isNotificationAPISupported && Notification.permission === 'default') try {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') sendTestNotification();
            else {
                // Пользователь запретил — отключаем toggle
                e.target.checked = false;
                localStorage.setItem("setting_\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", 'false');
                await showSettingsAlert("\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u044B", "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0438\u0445 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.");
            }
        } catch (err) {
            console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F:", err);
            e.target.checked = false;
        }
        // Если API недоступен (iOS Safari) — просто сохраняем локальную настройку
        if (isChecked && !isNotificationAPISupported) console.log("Notification API \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043D\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E");
    });
    // 4. Обработчик для touch (мобильные iOS/Android)
    notificationToggle.addEventListener('touchend', (e)=>{
        // Предотвращаем двойное срабатывание (touch + click)
        e.preventDefault();
        notificationToggle.checked = !notificationToggle.checked;
        // Вручную вызываем событие change
        notificationToggle.dispatchEvent(new Event('change'));
    });
    // 5. Убираем задержку 300ms на iOS
    notificationToggle.style.touchAction = 'manipulation';
    // 6. Увеличиваем область клика
    const toggleLabel = notificationToggle.closest('.toggle');
    if (toggleLabel) {
        toggleLabel.style.minWidth = '50px';
        toggleLabel.style.minHeight = '28px';
        toggleLabel.style.cursor = 'pointer';
        toggleLabel.style.touchAction = 'manipulation';
    }
}
function sendTestNotification() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const notification = new Notification("\uD83C\uDF3F \u0412\u0440\u0435\u043C\u044F \u0426\u0432\u0435\u0441\u0442\u0438", {
        body: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442! \u0412\u044B \u0431\u0443\u0434\u0435\u0442\u0435 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u044C \u043E\u043F\u043E\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043E \u0432\u044B\u0441\u043E\u043A\u043E\u0439 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0446\u0438\u0438 \u043F\u044B\u043B\u044C\u0446\u044B.",
        icon: '/assets/logo.png',
        badge: '/assets/badge.png',
        tag: 'test-notification',
        requireInteraction: false
    });
    notification.onclick = ()=>{
        window.focus();
        notification.close();
    };
}
// ========================================
// ESCAPE HTML
// ========================================
function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&<>"']/g, (tag)=>({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[tag]);
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"9GnvN":[function(require,module,exports,__globalThis) {
// ========================================
// МОДАЛЬНОЕ ОКНО "СКАЧАТЬ ОТЧЁТ"
// ========================================
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// ========================================
// ИНИЦИАЛИЗАЦИЯ
// ========================================
parcelHelpers.export(exports, "initReport", ()=>initReport);
function showReportModal() {
    return new Promise((resolve)=>{
        // Удаляем старую модалку, если есть
        const oldOverlay = document.querySelector('.report-modal-overlay');
        if (oldOverlay) oldOverlay.remove();
        const overlay = document.createElement('div');
        overlay.className = 'report-modal-overlay';
        overlay.innerHTML = `
            <div class="report-modal">
                <button class="report-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="report-modal__body">
                    <div class="report-modal__icon">\u{1F4CA}</div>
                    <h3 class="report-modal__title">\u{41E}\u{442}\u{447}\u{451}\u{442} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}</h3>
                    <p class="report-modal__message">
                        \u{41F}\u{440}\u{438}\u{43D}\u{43E}\u{441}\u{438}\u{43C} \u{441}\u{432}\u{43E}\u{438} \u{438}\u{437}\u{432}\u{438}\u{43D}\u{435}\u{43D}\u{438}\u{44F} \u{2014} \u{444}\u{443}\u{43D}\u{43A}\u{446}\u{438}\u{44F} \u{441}\u{43A}\u{430}\u{447}\u{438}\u{432}\u{430}\u{43D}\u{438}\u{44F} \u{43E}\u{442}\u{447}\u{451}\u{442}\u{430} \u{441}\u{43A}\u{43E}\u{440}\u{43E} \u{431}\u{443}\u{434}\u{435}\u{442} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{430}.
                        \u{41C}\u{44B} \u{440}\u{430}\u{431}\u{43E}\u{442}\u{430}\u{435}\u{43C} \u{43D}\u{430}\u{434} \u{442}\u{435}\u{43C}, \u{447}\u{442}\u{43E}\u{431}\u{44B} \u{432}\u{44B} \u{43C}\u{43E}\u{433}\u{43B}\u{438} \u{43F}\u{43E}\u{43B}\u{443}\u{447}\u{430}\u{442}\u{44C} \u{43F}\u{43E}\u{434}\u{440}\u{43E}\u{431}\u{43D}\u{443}\u{44E} \u{441}\u{442}\u{430}\u{442}\u{438}\u{441}\u{442}\u{438}\u{43A}\u{443} \u{43F}\u{43E} \u{432}\u{430}\u{448}\u{435}\u{43C}\u{443} \u{441}\u{430}\u{43C}\u{43E}\u{447}\u{443}\u{432}\u{441}\u{442}\u{432}\u{438}\u{44E}.
                    </p>
                </div>
                <div class="report-modal__buttons">
                    <button class="report-modal__btn report-modal__btn--confirm" data-action="confirm">
                        \u{41F}\u{43E}\u{43D}\u{44F}\u{442}\u{43D}\u{43E}
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(()=>{
            overlay.classList.add('report-modal-overlay--active');
        });
        const close = ()=>{
            overlay.classList.remove('report-modal-overlay--active');
            setTimeout(()=>{
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
            resolve(true);
        };
        const closeBtn = overlay.querySelector('button[aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C"]');
        const confirmBtn = overlay.querySelector('[data-action="confirm"]');
        closeBtn.addEventListener('click', close);
        confirmBtn.addEventListener('click', close);
        overlay.addEventListener('click', (e)=>{
            if (e.target === overlay) close();
        });
        const handleEscape = (e)=>{
            if (e.key === 'Escape') {
                close();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
}
function initReport() {
    const reportBtn = document.querySelector('.download-report');
    if (!reportBtn) return;
    reportBtn.addEventListener('click', (e)=>{
        e.preventDefault();
        showReportModal();
    });
    console.log('\u041A\u043D\u043E\u043F\u043A\u0430 "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043E\u0442\u0447\u0451\u0442" \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430');
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"eKEF0":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initLanding", ()=>initLanding);
function initLanding() {
    // Проверяем, что мы на лендинге
    if (!document.querySelector('.landing-body')) return;
    initMascotInteraction();
    initScrollAnimations();
    initCTAButton();
    initParallaxEffect();
    console.log("\u041B\u0435\u043D\u0434\u0438\u043D\u0433 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D");
}
// Интерактивный маскот — следит за курсором
function initMascotInteraction() {
    const mascot = document.querySelector('.landing-mascot__image');
    if (!mascot) return;
    document.addEventListener('mousemove', (e)=>{
        const mascotRect = mascot.getBoundingClientRect();
        const mascotCenterX = mascotRect.left + mascotRect.width / 2;
        const mascotCenterY = mascotRect.top + mascotRect.height / 2;
        // Вычисляем угол между маскотом и курсором
        const angle = Math.atan2(e.clientY - mascotCenterY, e.clientX - mascotCenterX);
        // Лёгкий наклон маскота в сторону курсора (максимум 10 градусов)
        const tiltX = Math.cos(angle) * 10;
        const tiltY = Math.sin(angle) * 10;
        mascot.style.transform = `translate(${tiltX}px, ${tiltY}px)`;
    });
    // Возврат в исходное положение при уходе мыши
    document.addEventListener('mouseleave', ()=>{
        mascot.style.transform = 'translate(0, 0)';
    });
}
// Плавное появление элементов при загрузке
function initScrollAnimations() {
    const elements = [
        '.landing-header',
        '.landing-content',
        '.landing-cta'
    ];
    elements.forEach((selector, index)=>{
        const element = document.querySelector(selector);
        if (!element) return;
        // Начальное состояние — скрыто
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        // Появление с задержкой
        setTimeout(()=>{
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 200 + index * 200);
    });
    // Маскот появляется последним с анимацией
    const mascot = document.querySelector('.landing-mascot');
    if (mascot) {
        mascot.style.opacity = '0';
        mascot.style.transform = 'scale(0.8)';
        mascot.style.transition = 'opacity 1s ease, transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(()=>{
            mascot.style.opacity = '1';
            mascot.style.transform = 'scale(1)';
        }, 800);
    }
}
// Анимация кнопки CTA
function initCTAButton() {
    const ctaBtn = document.querySelector('.landing-cta__btn');
    if (!ctaBtn) return;
    // Пульсация каждые 3 секунды
    setInterval(()=>{
        ctaBtn.style.transform = 'scale(1.05)';
        setTimeout(()=>{
            ctaBtn.style.transform = 'scale(1)';
        }, 300);
    }, 3000);
    // Усиленная анимация при наведении
    ctaBtn.addEventListener('mouseenter', ()=>{
        ctaBtn.style.transform = 'scale(1.1)';
        ctaBtn.style.boxShadow = '0 8px 24px rgba(94, 214, 162, 0.4)';
    });
    ctaBtn.addEventListener('mouseleave', ()=>{
        ctaBtn.style.transform = 'scale(1)';
        ctaBtn.style.boxShadow = 'none';
    });
    // Плавный переход на главную страницу
    ctaBtn.addEventListener('click', (e)=>{
        e.preventDefault();
        // Анимация исчезновения
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';
        setTimeout(()=>{
            window.location.href = 'index.html';
        }, 500);
    });
}
// Параллакс-эффект при скролле (если контент длинный)
function initParallaxEffect() {
    const mascot = document.querySelector('.landing-mascot');
    const content = document.querySelector('.landing-content');
    if (!mascot || !content) return;
    window.addEventListener('scroll', ()=>{
        const scrolled = window.pageYOffset;
        // Маскот движется медленнее
        mascot.style.transform = `translateY(${scrolled * 0.3}px)`;
        // Контент движется быстрее
        content.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"eLmYW":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initSearch", ()=>initSearch);
var _dataJs = require("./data.js");
var _storageJs = require("./storage.js");
var _symptomsJs = require("./symptoms.js");
var _medicationsJs = require("./medications.js");
var _ratingJs = require("./rating.js");
// Локальная функция для красивого отображения даты
function formatDateHuman(dateStr) {
    const months = [
        "\u044F\u043D\u0432\u0430\u0440\u044F",
        "\u0444\u0435\u0432\u0440\u0430\u043B\u044F",
        "\u043C\u0430\u0440\u0442\u0430",
        "\u0430\u043F\u0440\u0435\u043B\u044F",
        "\u043C\u0430\u044F",
        "\u0438\u044E\u043D\u044F",
        "\u0438\u044E\u043B\u044F",
        "\u0430\u0432\u0433\u0443\u0441\u0442\u0430",
        "\u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F",
        "\u043E\u043A\u0442\u044F\u0431\u0440\u044F",
        "\u043D\u043E\u044F\u0431\u0440\u044F",
        "\u0434\u0435\u043A\u0430\u0431\u0440\u044F"
    ];
    const weekdays = [
        "\u0432\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u0435",
        "\u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A",
        "\u0432\u0442\u043E\u0440\u043D\u0438\u043A",
        "\u0441\u0440\u0435\u0434\u0430",
        "\u0447\u0435\u0442\u0432\u0435\u0440\u0433",
        "\u043F\u044F\u0442\u043D\u0438\u0446\u0430",
        "\u0441\u0443\u0431\u0431\u043E\u0442\u0430"
    ];
    const d = new Date(dateStr);
    return `${weekdays[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
}
function initSearch() {
    const searchBtn = document.querySelector('.page-title__btn[aria-label="\u041F\u043E\u0438\u0441\u043A"]');
    if (!searchBtn) return;
    searchBtn.addEventListener('click', openSearchModal);
}
function openSearchModal() {
    // Удаляем старую модалку, если вдруг есть
    const old = document.querySelector('.search-modal-overlay');
    if (old) old.remove();
    const overlay = document.createElement('div');
    overlay.className = 'search-modal-overlay';
    overlay.innerHTML = `
        <div class="search-modal">
            <button class="search-modal__close" type="button" aria-label="\u{417}\u{430}\u{43A}\u{440}\u{44B}\u{442}\u{44C}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <h3 class="search-modal__title">\u{41F}\u{43E}\u{438}\u{441}\u{43A}</h3>

            <div class="search-modal__tabs">
                <button class="search-tab search-tab--active" data-type="symptom" type="button">\u{421}\u{438}\u{43C}\u{43F}\u{442}\u{43E}\u{43C}\u{44B}</button>
                <button class="search-tab" data-type="medication" type="button">\u{41B}\u{435}\u{43A}\u{430}\u{440}\u{441}\u{442}\u{432}\u{430}</button>
            </div>

            <input 
                type="text" 
                class="search-modal__input" 
                id="search-input"
                placeholder="\u{41D}\u{430}\u{447}\u{43D}\u{438}\u{442}\u{435} \u{432}\u{432}\u{43E}\u{434}\u{438}\u{442}\u{44C} \u{43D}\u{430}\u{437}\u{432}\u{430}\u{43D}\u{438}\u{435}..."
                autocomplete="off"
            >

            <div class="search-modal__results" id="search-results">
                <p class="search-modal__empty">\u{412}\u{432}\u{435}\u{434}\u{438}\u{442}\u{435} \u{437}\u{430}\u{43F}\u{440}\u{43E}\u{441} \u{434}\u{43B}\u{44F} \u{43F}\u{43E}\u{438}\u{441}\u{43A}\u{430}</p>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(()=>overlay.classList.add('search-modal-overlay--active'));
    const input = overlay.querySelector('#search-input');
    const results = overlay.querySelector('#search-results');
    const tabs = overlay.querySelectorAll('.search-tab');
    let currentType = 'symptom';
    setTimeout(()=>input.focus(), 100);
    // Переключение табов
    tabs.forEach((tab)=>{
        tab.addEventListener('click', ()=>{
            tabs.forEach((t)=>t.classList.remove('search-tab--active'));
            tab.classList.add('search-tab--active');
            currentType = tab.dataset.type;
            input.placeholder = currentType === 'symptom' ? "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0433\u043E\u043B\u043E\u0432\u043D\u0430\u044F \u0431\u043E\u043B\u044C, \u0437\u0443\u0434..." : "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u043F\u0430\u0440\u0430\u0446\u0435\u0442\u0430\u043C\u043E\u043B, \u0437\u0438\u0440\u0442\u0435\u043A...";
            // Перезапускаем поиск с новым типом
            performSearch(input.value.trim(), currentType, results);
            input.focus();
        });
    });
    // Живой поиск
    input.addEventListener('input', ()=>{
        performSearch(input.value.trim(), currentType, results);
    });
    // Закрытие
    const close = ()=>{
        overlay.classList.remove('search-modal-overlay--active');
        setTimeout(()=>{
            overlay.remove();
            document.body.style.overflow = '';
        }, 300);
    };
    overlay.querySelector('.search-modal__close').addEventListener('click', close);
    overlay.addEventListener('click', (e)=>{
        if (e.target === overlay) close();
    });
    const handleEsc = (e)=>{
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
}
function performSearch(query, type, resultsContainer) {
    if (!query) {
        resultsContainer.innerHTML = '<p class="search-modal__empty">\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0437\u0430\u043F\u0440\u043E\u0441 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430</p>';
        return;
    }
    const allData = (0, _storageJs.getAllData)();
    const results = [];
    const queryLower = query.toLowerCase();
    if (type === 'symptom') {
        // 1. Находим подходящие симптомы в справочнике
        const matchedSymptoms = [];
        (0, _dataJs.symptomsData).forEach((category)=>{
            category.items.forEach((item)=>{
                if (item.name.toLowerCase().includes(queryLower)) matchedSymptoms.push({
                    id: item.id,
                    name: item.name,
                    category: category.category
                });
            });
        });
        if (matchedSymptoms.length === 0) {
            resultsContainer.innerHTML = '<p class="search-modal__empty">\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E</p>';
            return;
        }
        // 2. Ищем дни, когда эти симптомы были отмечены
        matchedSymptoms.forEach((symptom)=>{
            Object.entries(allData).forEach(([dateStr, dayData])=>{
                const symptoms = dayData.symptoms || [];
                if (symptoms.includes(symptom.id)) results.push({
                    date: dateStr,
                    title: symptom.name,
                    subtitle: `\u{41A}\u{430}\u{442}\u{435}\u{433}\u{43E}\u{440}\u{438}\u{44F}: ${symptom.category}`,
                    type: 'symptom'
                });
            });
        });
    } else // Поиск по лекарствам
    Object.entries(allData).forEach(([dateStr, dayData])=>{
        const medications = dayData.medications || [];
        medications.forEach((med)=>{
            if (med.name.toLowerCase().includes(queryLower)) results.push({
                date: dateStr,
                title: `${med.name} \u{2014} ${med.dose}`,
                subtitle: `\u{412}\u{440}\u{435}\u{43C}\u{44F} \u{43F}\u{440}\u{438}\u{451}\u{43C}\u{430}: ${med.time}`,
                type: 'medication'
            });
        });
    });
    renderResults(results, resultsContainer);
}
function renderResults(results, container) {
    if (results.length === 0) {
        container.innerHTML = '<p class="search-modal__empty">\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E</p>';
        return;
    }
    // Сортируем по дате (свежие сверху)
    results.sort((a, b)=>b.date.localeCompare(a.date));
    container.innerHTML = results.map((r)=>{
        // Создаём элементы через DOM API — это безопасно от XSS
        const div = document.createElement('div');
        div.className = 'search-result';
        div.dataset.date = r.date;
        div.dataset.type = r.type;
        div.dataset.id = r.id || '';
        const icon = document.createElement('div');
        icon.className = 'search-result__icon';
        icon.textContent = r.type === 'symptom' ? "\uD83E\uDD12" : "\uD83D\uDC8A";
        const info = document.createElement('div');
        info.className = 'search-result__info';
        const title = document.createElement('div');
        title.className = 'search-result__title';
        title.textContent = r.title; // textContent автоматически экранирует
        const subtitle = document.createElement('div');
        subtitle.className = 'search-result__subtitle';
        subtitle.textContent = `${formatDateHuman(r.date)} \u{2022} ${r.subtitle}`; // тоже безопасно
        info.appendChild(title);
        info.appendChild(subtitle);
        div.appendChild(icon);
        div.appendChild(info);
        return div.outerHTML;
    }).join('');
    // Клик по результату — переходим на этот день
    container.querySelectorAll('.search-result').forEach((el)=>{
        el.addEventListener('click', ()=>{
            const date = el.dataset.date;
            goToDate(date);
            el.closest('.search-modal-overlay').querySelector('.search-modal__close').click();
        });
    });
}
// Переход на выбранную дату: обновляем глобальное состояние и все блоки
function goToDate(dateStr) {
    (0, _storageJs.setViewDate)(dateStr);
    // Пытаемся кликнуть по кнопке дня в календаре (если она видна)
    const dayBtn = document.querySelector(`.calendar-main__day[data-date="${dateStr}"]`);
    if (dayBtn) dayBtn.click();
    else {
        // Если день на другой неделе — просто обновляем блоки вручную
        (0, _symptomsJs.renderSymptomsAccordion)();
        (0, _symptomsJs.renderTodaySymptoms)();
        (0, _medicationsJs.renderMedications)();
        (0, _ratingJs.initRating)();
    }
}

},{"./data.js":"c1tTT","./storage.js":"fA7Ny","./symptoms.js":"dcYqw","./medications.js":"2SNZz","./rating.js":"3EW99","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["jiBci","6Vl94"], "6Vl94", "parcelRequiredfe8", {}, "./", "/")

//# sourceMappingURL=community.d93f40af.js.map
