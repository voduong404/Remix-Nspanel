/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "964de2935528f300035679b32ce7e2f2"
  }, {
    "url": "pwa-512x512.png",
    "revision": "ecc3bbbef3e883555f7901893279ac6d"
  }, {
    "url": "pwa-192x192.png",
    "revision": "954fdca07cd3146cbe34f58d37c35814"
  }, {
    "url": "index.html",
    "revision": "c98e2b707bdd947acd97336a5b3e6099"
  }, {
    "url": "icon.svg",
    "revision": "4501d0d2dadd58f691c341f3c7a62d79"
  }, {
    "url": "icon-maskable.svg",
    "revision": "d98a0df20ffeeac3877db4528a355cec"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ac48889271825c2d92295c222b39dd50"
  }, {
    "url": "src/assets/images/macos_canvas_light_1798632850938.jpg",
    "revision": "bee2fbe9050db7899fa1923f64a198e0"
  }, {
    "url": "src/assets/images/macos_canvas_dark_1798632850079.jpg",
    "revision": "337f4cc7fe0a48c28c2308ca724d3f5f"
  }, {
    "url": "assets/macos_canvas_light_1798632850938-BaqTgRuD.jpg",
    "revision": null
  }, {
    "url": "assets/macos_canvas_dark_1798632850079-BWe5C53Q.jpg",
    "revision": null
  }, {
    "url": "assets/index-C9WAt1i6.js",
    "revision": null
  }, {
    "url": "assets/index-BuD--aAB.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ac48889271825c2d92295c222b39dd50"
  }, {
    "url": "icon.svg",
    "revision": "4501d0d2dadd58f691c341f3c7a62d79"
  }, {
    "url": "pwa-192x192.png",
    "revision": "954fdca07cd3146cbe34f58d37c35814"
  }, {
    "url": "pwa-512x512.png",
    "revision": "ecc3bbbef3e883555f7901893279ac6d"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "964de2935528f300035679b32ce7e2f2"
  }, {
    "url": "manifest.webmanifest",
    "revision": "ddf7767652f1aa81c3e196e4e3c349ec"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
