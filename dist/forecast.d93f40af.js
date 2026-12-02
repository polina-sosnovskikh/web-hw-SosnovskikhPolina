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
document.addEventListener('DOMContentLoaded', ()=>{
    // Главная страница
    if (document.getElementById('symptoms-accordion')) {
        (0, _symptomsJs.renderSymptomsAccordion)();
        (0, _symptomsJs.renderTodaySymptoms)();
        (0, _symptomsJs.attachEditSymptomsButton)();
        (0, _ratingJs.initRating)();
        (0, _medicationsJs.initMedications)();
        (0, _calendarJs.initCalendar)();
    }
    // Страница прогноза
    if (document.querySelector('.forecast-intro')) (0, _forecastJs.initForecast)();
    // Страница карты
    if (document.querySelector('.map-area')) (0, _mapJs.initMap)();
});

},{"./symptoms.js":"dcYqw","./rating.js":"3EW99","./medications.js":"2SNZz","./calendar.js":"dZ40l","./forecast.js":"hcUog","./map.js":"cOOKn"}],"dcYqw":[function(require,module,exports,__globalThis) {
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
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    const selectedSymptoms = dayData.symptoms || []; // Защита от undefined
    container.innerHTML = (0, _dataJs.symptomsData).map((category)=>{
        const isExpanded = currentExpandedCategory === category.category;
        return `
                <div class="symptom-category" data-category="${category.category}">
                    <button class="symptom-category__header ${isExpanded ? 'symptom-category__header--active' : ''}" type="button">
                        <span class="symptom-category__arrow">${isExpanded ? "\u25BC" : "\u203A"}</span>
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
            const today = (0, _storageJs.getTodayString)();
            const dayData = (0, _storageJs.getDayData)(today);
            const symptoms = dayData.symptoms || [];
            if (e.target.checked) {
                if (!symptoms.includes(symptomId)) symptoms.push(symptomId);
            } else {
                const filtered = symptoms.filter((id)=>id !== symptomId);
                dayData.symptoms = filtered;
            }
            if (e.target.checked && !dayData.symptoms.includes(symptomId)) dayData.symptoms = symptoms;
            (0, _storageJs.saveDayData)(today, {
                symptoms: dayData.symptoms
            });
            renderTodaySymptoms();
        });
    });
}
function renderTodaySymptoms() {
    const container = document.getElementById('today-symptoms-list');
    if (!container) return;
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    const symptoms = dayData.symptoms || []; // Защита от undefined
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
                    <span class="symptom-card-main__text">${symptomInfo.name}</span>
                    <button class="symptom-card-main__more" data-remove="${symptomId}" type="button" aria-label="\u{423}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{44C}">\u{22EE}</button>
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
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    dayData.symptoms = (dayData.symptoms || []).filter((id)=>id !== symptomId);
    (0, _storageJs.saveDayData)(today, {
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
    'bleeding': '',
    'sore-throat': '',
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
function getDayData(date) {
    const allData = getAllData();
    const dayData = allData[date] || {};
    // Гарантируем, что все поля существуют — защита от undefined
    return {
        symptoms: dayData.symptoms || [],
        medications: dayData.medications || [],
        rating: dayData.rating || null
    };
}
function saveDayData(date, data) {
    const allData = getAllData();
    allData[date] = {
        ...allData[date],
        ...data
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
}
function getAllData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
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
// ВАЖНО: используем new URL() для правильного пути при сборке Parcel
const greenImg = new URL(require("9de5a0c576d60f4c")).href;
const yellowImg = new URL(require("a11c6599eb1cb125")).href;
const redImg = new URL(require("a7ad1ed838f67865")).href;
const mascotImages = {
    green: greenImg,
    yellow: yellowImg,
    red: redImg
};
let selectedRating = null;
function initRating() {
    const buttons = document.querySelectorAll('#rating-buttons .rating-btn');
    const mascot = document.getElementById('rating-mascot');
    const submitBtn = document.getElementById('rating-submit');
    if (!buttons.length || !mascot || !submitBtn) {
        console.error("Rating: \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", {
            buttons: buttons.length,
            mascot,
            submitBtn
        });
        return;
    }
    // Восстанавливаем выбранную оценку из localStorage
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    if (dayData && dayData.rating) {
        selectedRating = dayData.rating;
        updateRatingUI(selectedRating);
    } else {
        // По умолчанию показываем зелёного маскота
        mascot.src = greenImg;
        console.log("Rating: \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0430\u0441\u043A\u043E\u0442, \u043F\u0443\u0442\u044C:", greenImg);
    }
    // Обработчики кнопок 1-5
    buttons.forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            const value = parseInt(btn.dataset.value);
            selectedRating = value;
            console.log("Rating: \u0432\u044B\u0431\u0440\u0430\u043D\u0430 \u043E\u0446\u0435\u043D\u043A\u0430", value);
            updateRatingUI(value);
        });
    });
    // Обработчик кнопки "Готово"
    submitBtn.addEventListener('click', ()=>{
        if (!selectedRating) {
            alert("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0446\u0435\u043D\u043A\u0443 \u043E\u0442 1 \u0434\u043E 5");
            return;
        }
        (0, _storageJs.saveDayData)(today, {
            rating: selectedRating
        });
        showThankYouMessage();
    });
}
function updateRatingUI(value) {
    // Обновляем активную кнопку и её цвет
    document.querySelectorAll('#rating-buttons .rating-btn').forEach((btn)=>{
        const btnValue = parseInt(btn.dataset.value);
        // Сбрасываем все классы цветов
        btn.classList.remove('rating-btn--active', 'rating-btn--green', 'rating-btn--yellow', 'rating-btn--red');
        // Если это выбранная кнопка — добавляем нужный цвет
        if (btnValue === value) {
            btn.classList.add('rating-btn--active');
            if (value <= 2) btn.classList.add('rating-btn--green');
            else if (value === 3) btn.classList.add('rating-btn--yellow');
            else btn.classList.add('rating-btn--red');
        }
    });
    // Меняем картинку маскота
    const mascot = document.getElementById('rating-mascot');
    if (!mascot) return;
    mascot.style.opacity = '0';
    setTimeout(()=>{
        if (value <= 2) mascot.src = mascotImages.green;
        else if (value === 3) mascot.src = mascotImages.yellow;
        else mascot.src = mascotImages.red;
        mascot.style.opacity = '1';
    }, 200);
}
function showThankYouMessage() {
    const submitBtn = document.getElementById('rating-submit');
    if (!submitBtn) return;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u043E\u0446\u0435\u043D\u043A\u0443!";
    submitBtn.style.backgroundColor = "var(--\u043C\u044F\u0442\u043D\u044B\u0439)";
    submitBtn.style.color = "var(--\u0431\u0435\u043B\u044B\u0439)";
    setTimeout(()=>{
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.color = '';
    }, 2500);
}

},{"./storage.js":"fA7Ny","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT","9de5a0c576d60f4c":"iSLt7","a11c6599eb1cb125":"6qZqj","a7ad1ed838f67865":"9VmPj"}],"iSLt7":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("good_green_main.e58f2972.png") + "?" + Date.now();

},{}],"6qZqj":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("med_yellow_main.99e93346.png") + "?" + Date.now();

},{}],"9VmPj":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("bad_red_main.3277a506.png") + "?" + Date.now();

},{}],"2SNZz":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initMedications", ()=>initMedications);
var _storageJs = require("./storage.js");
function initMedications() {
    const list = document.getElementById('medications-list');
    if (!list) return;
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    // Если массив лекарств не существует или пуст — показываем форму добавления
    if (!dayData.medications || dayData.medications.length === 0) renderAddMedicationForm();
    else renderMedications();
}
function renderAddMedicationForm() {
    const list = document.getElementById('medications-list');
    const badge = document.getElementById('medications-badge');
    if (!list) return;
    if (badge) badge.textContent = "0/0 \u0441\u0435\u0433\u043E\u0434\u043D\u044F";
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
function addMedication() {
    const timeInput = document.getElementById('new-med-time');
    const nameInput = document.getElementById('new-med-name');
    const doseInput = document.getElementById('new-med-dose');
    if (!timeInput.value || !nameInput.value || !doseInput.value) {
        alert("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F");
        return;
    }
    const today = (0, _storageJs.getTodayString)();
    let dayData = (0, _storageJs.getDayData)(today);
    if (!dayData.medications) dayData.medications = [];
    dayData.medications.push({
        id: 'med-' + Date.now(),
        time: timeInput.value,
        name: nameInput.value,
        dose: doseInput.value,
        taken: false
    });
    (0, _storageJs.saveDayData)(today, {
        medications: dayData.medications
    });
    renderMedications(); // Перерисовываем список после добавления
}
function renderMedications() {
    const list = document.getElementById('medications-list');
    const badge = document.getElementById('medications-badge');
    if (!list) return;
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    const medications = dayData.medications || [];
    const takenCount = medications.filter((m)=>m.taken).length;
    if (badge) badge.textContent = `${takenCount}/${medications.length} \u{441}\u{435}\u{433}\u{43E}\u{434}\u{43D}\u{44F}`;
    // Рендерим список лекарств + кнопку "Добавить ещё"
    let html = medications.map((med)=>`
                <div class="medication-item" data-med-id="${med.id}">
                    <div class="medication-item__check">
                        <input type="checkbox" class="medication-item__input" id="med-${med.id}" ${med.taken ? 'checked' : ''}>
                        <label class="medication-item__checkbox" for="med-${med.id}"></label>
                    </div>
                    <div class="medication-item__content">
                        <div class="medication-item__time">${med.time} \u{2014} ${med.name}</div>
                        <div class="medication-item__desc">${med.dose} \u{2022} ${med.taken ? "\u041F\u0440\u0438\u043D\u044F\u0442\u043E" : "\u041E\u0436\u0438\u0434\u0430\u0435\u0442"}</div>
                    </div>
                    <button class="medication-item__more" data-remove-med="${med.id}" type="button" aria-label="\u{423}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{44C}">\u{22EE}</button>
                </div>
            `).join('');
    // Кнопка "Добавить ещё лекарство"
    html += `
        <button class="medication-add-more-btn" id="add-more-med-btn" type="button">
            + \u{414}\u{43E}\u{431}\u{430}\u{432}\u{438}\u{442}\u{44C} \u{435}\u{449}\u{451} \u{43B}\u{435}\u{43A}\u{430}\u{440}\u{441}\u{442}\u{432}\u{43E}
        </button>
    `;
    list.innerHTML = html;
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
// Показывает форму добавления поверх списка
function showAddMedicationForm() {
    const list = document.getElementById('medications-list');
    if (!list) return;
    // Сохраняем текущий HTML списка
    const currentHTML = list.innerHTML;
    // Добавляем форму в конец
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
    document.getElementById('add-med-btn').addEventListener('click', addMedication);
    document.getElementById('cancel-add-btn').addEventListener('click', ()=>{
        document.getElementById('inline-add-form').remove();
    });
}
function toggleMedication(medId, isTaken) {
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    const med = dayData.medications.find((m)=>m.id === medId);
    if (med) {
        med.taken = isTaken;
        (0, _storageJs.saveDayData)(today, {
            medications: dayData.medications
        });
        renderMedications();
    }
}
function removeMedication(medId) {
    const today = (0, _storageJs.getTodayString)();
    const dayData = (0, _storageJs.getDayData)(today);
    dayData.medications = (dayData.medications || []).filter((m)=>m.id !== medId);
    (0, _storageJs.saveDayData)(today, {
        medications: dayData.medications
    });
    // Если удалили последнее лекарство, снова показываем форму
    if (dayData.medications.length === 0) renderAddMedicationForm();
    else renderMedications();
}

},{"./storage.js":"fA7Ny","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"dZ40l":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initCalendar", ()=>initCalendar);
var _storageJs = require("./storage.js");
let currentWeekDate = new Date();
let selectedDate = (0, _storageJs.getTodayString)(); // По умолчанию выбран сегодня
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
function renderCalendar() {
    const grid = document.querySelector('.calendar-main__grid');
    const titleEl = document.querySelector('.calendar-main__title');
    if (!grid || !titleEl) return;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = (0, _storageJs.getTodayString)();
    const monday = getMonday(currentWeekDate);
    const displayMonth = monday.getMonth();
    const displayYear = monday.getFullYear();
    titleEl.textContent = `${monthNames[displayMonth]} ${displayYear}`;
    let html = weekdayNames.map((d)=>`<span class="calendar-main__weekday">${d}</span>`).join('');
    for(let i = 0; i < 7; i++){
        const date = new Date(monday.getTime());
        date.setDate(monday.getDate() + i);
        const dateStr = (0, _storageJs.formatDate)(date);
        const isToday = dateStr === todayStr;
        const isPast = date < today;
        const isFuture = date > today;
        const isSelected = dateStr === selectedDate;
        const dayOfMonth = date.getDate();
        let classes = 'calendar-main__day';
        if (isToday) {
            // Сегодня: если выбран — ярко-мятный, если нет — бледно-мятный
            if (isSelected) classes += ' calendar-main__day--today';
            else classes += ' calendar-main__day--today-dim';
        } else if (isFuture) {
            // Будущий день
            if (isSelected) classes += ' calendar-main__day--future-selected';
            else classes += ' calendar-main__day--future';
        } else // Прошедший день
        if (isSelected) classes += ' calendar-main__day--selected';
        html += `
            <button 
                class="${classes}" 
                data-date="${dateStr}"
            >
                ${dayOfMonth}
            </button>
        `;
    }
    grid.innerHTML = html;
    // Обработчики клика
    grid.querySelectorAll('.calendar-main__day').forEach((btn)=>{
        btn.addEventListener('click', ()=>{
            selectedDate = btn.dataset.date;
            renderCalendar(); // Перерисовываем с новым выделением
            loadDayData(btn.dataset.date);
        });
    });
}
function loadDayData(dateStr) {
    const dayData = (0, _storageJs.getDayData)(dateStr);
    console.log("\u0414\u0430\u043D\u043D\u044B\u0435 \u0437\u0430", dateStr, dayData);
}

},{"./storage.js":"fA7Ny","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"hcUog":[function(require,module,exports,__globalThis) {
// Данные для прогноза (в будущем можно получать с сервера)
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// Инициализация страницы прогноза
parcelHelpers.export(exports, "initForecast", ()=>initForecast);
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
// Форматирование даты
function formatDate(date) {
    const days = [
        "\u0412\u041E\u0421\u041A\u0420\u0415\u0421\u0415\u041D\u042C\u0415",
        "\u041F\u041E\u041D\u0415\u0414\u0415\u041B\u042C\u041D\u0418\u041A",
        "\u0412\u0422\u041E\u0420\u041D\u0418\u041A",
        "\u0421\u0420\u0415\u0414\u0410",
        "\u0427\u0415\u0422\u0412\u0415\u0420\u0413",
        "\u041F\u042F\u0422\u041D\u0418\u0426\u0410",
        "\u0421\u0423\u0411\u0411\u041E\u0422\u0410"
    ];
    const months = [
        "\u042F\u041D\u0412\u0410\u0420\u042F",
        "\u0424\u0415\u0412\u0420\u0410\u041B\u042F",
        "\u041C\u0410\u0420\u0422\u0410",
        "\u0410\u041F\u0420\u0415\u041B\u042F",
        "\u041C\u0410\u042F",
        "\u0418\u042E\u041D\u042F",
        "\u0418\u042E\u041B\u042F",
        "\u0410\u0412\u0413\u0423\u0421\u0422\u0410",
        "\u0421\u0415\u041D\u0422\u042F\u0411\u0420\u042F",
        "\u041E\u041A\u0422\u042F\u0411\u0420\u042F",
        "\u041D\u041E\u042F\u0411\u0420\u042F",
        "\u0414\u0415\u041A\u0410\u0411\u0420\u042F"
    ];
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    return `${dayName}, ${day} ${month}`;
}
function initForecast() {
    // Проверяем, что мы на странице прогноза
    if (!document.querySelector('.forecast-intro')) return;
    // Обновляем дату
    updateDate();
    // Инициализируем tooltip для кнопки информации
    initTooltip();
    // Обновляем данные прогноза
    updateForecastData();
    // Обработчик кнопки скачивания отчёта
    initDownloadReport();
}
// Обновление даты на странице
function updateDate() {
    const dateElement = document.querySelector('.forecast-intro__date');
    if (dateElement) dateElement.textContent = formatDate(forecastData.date);
}
// Инициализация tooltip
function initTooltip() {
    const infoBtn = document.querySelector('.personal-index__info-btn');
    const tooltip = document.querySelector('.personal-index__tooltip');
    if (!infoBtn || !tooltip) return;
    // Показываем tooltip при наведении
    infoBtn.addEventListener('mouseenter', ()=>{
        tooltip.style.opacity = '1';
        tooltip.style.visibility = 'visible';
        tooltip.style.transform = 'translateY(0)';
    });
    infoBtn.addEventListener('mouseleave', ()=>{
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
        tooltip.style.transform = 'translateY(-8px)';
    });
    // Показываем tooltip при фокусе (для accessibility)
    infoBtn.addEventListener('focus', ()=>{
        tooltip.style.opacity = '1';
        tooltip.style.visibility = 'visible';
        tooltip.style.transform = 'translateY(0)';
    });
    infoBtn.addEventListener('blur', ()=>{
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
        tooltip.style.transform = 'translateY(-8px)';
    });
}
// Обновление данных прогноза
function updateForecastData() {
    // Персональный индекс
    const indexValue = document.querySelector('.personal-index__score-value');
    if (indexValue) indexValue.textContent = forecastData.personalIndex;
    // Главный фактор
    const mainFactor = document.querySelector('.personal-index__factor-text');
    if (mainFactor) mainFactor.textContent = `\u{420}\u{430}\u{441}\u{441}\u{447}\u{438}\u{442}\u{430}\u{43D}\u{43E} \u{43D}\u{430} \u{43E}\u{441}\u{43D}\u{43E}\u{432}\u{435} \u{432}\u{430}\u{448}\u{435}\u{439} \u{447}\u{443}\u{432}\u{441}\u{442}\u{432}\u{438}\u{442}\u{435}\u{43B}\u{44C}\u{43D}\u{43E}\u{441}\u{442}\u{438} \u{43A} ${forecastData.mainFactor.toLowerCase()} \u{438} \u{442}\u{435}\u{43A}\u{443}\u{449}\u{435}\u{439} \u{440}\u{43E}\u{437}\u{44B} \u{432}\u{435}\u{442}\u{440}\u{43E}\u{432}.`;
    // Погода — просто обновляем текст, не дублируя
    const weatherText = document.querySelector('.risk-card__text');
    if (weatherText && forecastData.weather) weatherText.textContent = `${forecastData.weather.temperature}, ${forecastData.weather.condition}`;
    // Аллергены
    const allergenList = document.querySelectorAll('.allergen');
    if (allergenList.length > 0 && forecastData.allergens) forecastData.allergens.forEach((allergen, index)=>{
        if (allergenList[index]) {
            const nameEl = allergenList[index].querySelector('.allergen__name');
            const badgeEl = allergenList[index].querySelector('.allergen__badge');
            if (nameEl) nameEl.textContent = allergen.name;
            if (badgeEl) {
                badgeEl.textContent = allergen.label;
                badgeEl.className = `allergen__badge allergen__badge--${allergen.level}`;
            }
        }
    });
    // Сообщество
    const communityCards = document.querySelectorAll('.community__text');
    if (communityCards.length > 0 && forecastData.community) forecastData.community.forEach((text, index)=>{
        if (communityCards[index]) communityCards[index].textContent = text;
    });
    // Советы эксперта
    const expertList = document.querySelectorAll('.expert__text');
    if (expertList.length > 0 && forecastData.expertAdvice) forecastData.expertAdvice.forEach((text, index)=>{
        if (expertList[index]) expertList[index].textContent = text;
    });
}
// Обработчик кнопки скачивания отчёта
function initDownloadReport() {
    const reportBtn = document.querySelector('.report__card');
    if (!reportBtn) return;
    reportBtn.addEventListener('click', (e)=>{
        e.preventDefault();
        // В будущем здесь будет генерация PDF
        alert("\u041E\u0442\u0447\u0451\u0442 \u0431\u0443\u0434\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0434\u043B\u044F \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F \u0432 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0435 \u0432\u0440\u0435\u043C\u044F!");
    // Пример генерации отчёта:
    // generateForecastReport();
    });
}
// Генерация отчёта (заглушка)
function generateForecastReport() {
    console.log("\u0413\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u0447\u0451\u0442\u0430 \u0437\u0430", formatDate(forecastData.date));
    console.log("\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u043D\u0434\u0435\u043A\u0441:", forecastData.personalIndex);
    console.log("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0444\u0430\u043A\u0442\u043E\u0440:", forecastData.mainFactor);
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"cOOKn":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initMap", ()=>initMap);
var _storageJs = require("./storage.js");
// Импортируем картинку для заглушки (Parcel сам обработает путь)
const placeholderImg = new URL(require("776cb98f91a81073")).href;
// Данные для карты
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
    zoomLevel: 1,
    panX: 0,
    panY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0
};
// ✅ ДОБАВЛЕНО: Локальная функция для красивого формата даты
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
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    return `${dayName}, ${day} ${month}`;
}
function initMap() {
    if (!document.querySelector('.map-area')) return;
    updateDate();
    initTabs();
    initAllergenSelector();
    initMapDrag();
    initMapControls();
    updateMapTransform();
    console.log("\u041A\u0430\u0440\u0442\u0430 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430");
}
function updateDate() {
    const dateElement = document.querySelector('.date-bar__text');
    if (dateElement) // Теперь используется наша локальная функция formatDate
    dateElement.textContent = formatDate(mapData.currentDate);
}
function initTabs() {
    const tabs = document.querySelectorAll('.map-tabs__tab');
    if (!tabs.length) {
        console.error("\u0422\u0430\u0431\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B");
        return;
    }
    tabs.forEach((tab)=>{
        const tabText = tab.textContent.trim().toLowerCase();
        tab.addEventListener('click', ()=>{
            tabs.forEach((t)=>t.classList.remove('map-tabs__tab--active'));
            tab.classList.add('map-tabs__tab--active');
            if (tabText.includes("\u0441\u0438\u043C\u043F\u0442\u043E\u043C")) mapData.activeTab = 'symptoms';
            else mapData.activeTab = 'pollen';
            toggleMapContent();
        });
    });
}
// Переключение между картой и заглушкой
function toggleMapContent() {
    const mapContainer = document.querySelector('.map');
    if (!mapContainer) return;
    // Удаляем старую заглушку, если есть
    const oldPlaceholder = mapContainer.querySelector('.map-placeholder');
    if (oldPlaceholder) oldPlaceholder.remove();
    if (mapData.activeTab === 'symptoms') {
        // Скрываем все элементы карты
        const elementsToHide = mapContainer.querySelectorAll('.map__layers, .map__image, .map__vector, .map-legend, .map-location, .map-controls');
        elementsToHide.forEach((el)=>el.style.display = 'none');
        // Создаём заглушку с картинкой
        const placeholder = document.createElement('div');
        placeholder.className = 'map-placeholder';
        placeholder.innerHTML = `
            <div class="map-placeholder__content">
                <img 
                    class="map-placeholder__icon" 
                    src="${placeholderImg}" 
                    alt="\u{41A}\u{430}\u{440}\u{442}\u{430} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}"
                >
                <h3 class="map-placeholder__title">\u{41A}\u{430}\u{440}\u{442}\u{430} \u{441}\u{438}\u{43C}\u{43F}\u{442}\u{43E}\u{43C}\u{43E}\u{432} \u{432} \u{440}\u{430}\u{437}\u{440}\u{430}\u{431}\u{43E}\u{442}\u{43A}\u{435}</h3>
                <p class="map-placeholder__text">
                    \u{41F}\u{440}\u{438}\u{43D}\u{43E}\u{441}\u{438}\u{43C} \u{441}\u{432}\u{43E}\u{438} \u{438}\u{437}\u{432}\u{438}\u{43D}\u{435}\u{43D}\u{438}\u{44F} \u{2014} \u{44D}\u{442}\u{43E}\u{442} \u{440}\u{430}\u{437}\u{434}\u{435}\u{43B} \u{441}\u{43A}\u{43E}\u{440}\u{43E} \u{431}\u{443}\u{434}\u{435}\u{442} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{435}\u{43D}.
                    \u{41C}\u{44B} \u{440}\u{430}\u{431}\u{43E}\u{442}\u{430}\u{435}\u{43C} \u{43D}\u{430}\u{434} \u{442}\u{435}\u{43C}, \u{447}\u{442}\u{43E}\u{431}\u{44B} \u{432}\u{44B} \u{43C}\u{43E}\u{433}\u{43B}\u{438} \u{432}\u{438}\u{434}\u{435}\u{442}\u{44C} \u{43A}\u{430}\u{440}\u{442}\u{443} \u{441}\u{438}\u{43C}\u{43F}\u{442}\u{43E}\u{43C}\u{43E}\u{432} \u{434}\u{440}\u{443}\u{433}\u{438}\u{445} \u{43F}\u{43E}\u{43B}\u{44C}\u{437}\u{43E}\u{432}\u{430}\u{442}\u{435}\u{43B}\u{435}\u{439}.
                </p>
            </div>
        `;
        mapContainer.appendChild(placeholder);
    } else {
        // Возвращаем все элементы карты
        const elementsToShow = mapContainer.querySelectorAll('.map__layers, .map__image, .map__vector, .map-legend, .map-location, .map-controls');
        elementsToShow.forEach((el)=>el.style.display = '');
    }
}
function initAllergenSelector() {
    const buttons = document.querySelectorAll('.pollen-selector__btn');
    if (!buttons.length) return;
    buttons.forEach((btn)=>{
        const allergen = btn.textContent.trim();
        if (allergen === mapData.selectedAllergen) btn.setAttribute('aria-pressed', 'true');
        else btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', ()=>{
            buttons.forEach((b)=>b.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');
            mapData.selectedAllergen = allergen;
            console.log("\u0412\u044B\u0431\u0440\u0430\u043D \u0430\u043B\u043B\u0435\u0440\u0433\u0435\u043D:", mapData.selectedAllergen);
        });
    });
}
function initMapDrag() {
    const mapArea = document.querySelector('.map');
    if (!mapArea) return;
    mapArea.style.cursor = 'grab';
    mapArea.addEventListener('mousedown', (e)=>{
        if (mapData.activeTab !== 'pollen') return;
        mapData.isDragging = true;
        mapData.dragStartX = e.clientX - mapData.panX;
        mapData.dragStartY = e.clientY - mapData.panY;
        mapArea.style.cursor = 'grabbing';
        e.preventDefault();
    });
    document.addEventListener('mousemove', (e)=>{
        if (!mapData.isDragging) return;
        mapData.panX = e.clientX - mapData.dragStartX;
        mapData.panY = e.clientY - mapData.dragStartY;
        updateMapTransform();
    });
    document.addEventListener('mouseup', ()=>{
        if (mapData.isDragging) {
            mapData.isDragging = false;
            mapArea.style.cursor = 'grab';
        }
    });
    mapArea.addEventListener('mouseleave', ()=>{
        if (mapData.isDragging) {
            mapData.isDragging = false;
            mapArea.style.cursor = 'grab';
        }
    });
}
function initMapControls() {
    const zoomInBtn = document.querySelector('.map-controls__btn--zoom-in');
    const zoomOutBtn = document.querySelector('.map-controls__btn--zoom-out');
    if (zoomInBtn) zoomInBtn.addEventListener('click', ()=>{
        if (mapData.activeTab !== 'pollen') return;
        mapData.zoomLevel = Math.min(mapData.zoomLevel + 0.2, 3);
        updateMapTransform();
    });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', ()=>{
        if (mapData.activeTab !== 'pollen') return;
        mapData.zoomLevel = Math.max(mapData.zoomLevel - 0.2, 0.5);
        updateMapTransform();
    });
}
// Обновление трансформации карты (применяется ко ВСЕМ слоям одновременно)
function updateMapTransform() {
    const mapContainer = document.querySelector('.map');
    if (!mapContainer) return;
    // Находим все слои карты
    const layers = mapContainer.querySelectorAll('.map__layers, .map__image, .map__vector');
    if (layers.length === 0) {
        console.warn("\u0421\u043B\u043E\u0438 \u043A\u0430\u0440\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B");
        return;
    }
    // Применяем одинаковую трансформацию ко всем слоям
    layers.forEach((layer)=>{
        layer.style.transform = `translate(${mapData.panX}px, ${mapData.panY}px) scale(${mapData.zoomLevel})`;
        layer.style.transformOrigin = 'center center';
        layer.style.transition = mapData.isDragging ? 'none' : 'transform 0.2s ease';
    });
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT","./storage.js":"fA7Ny","776cb98f91a81073":"aGbub"}],"aGbub":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("working_map.ce38331f.png") + "?" + Date.now();

},{}]},["jiBci","6Vl94"], "6Vl94", "parcelRequiredfe8", {}, "./", "/")

//# sourceMappingURL=forecast.d93f40af.js.map
