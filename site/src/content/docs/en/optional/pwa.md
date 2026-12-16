---
title: PWAs and offline use
description: Making an SPA installable with a manifest and a hand-written service worker, and starting it without a network.
sidebar:
  order: 5
---

A progressive web app, PWA for short, is a web app that behaves like an installed app. Two files make that possible. The manifest describes the app's name, icons and colors, so the browser and the operating system can install it and open it in a window of its own. The service worker is a script that sits between the app and the network and answers requests from a cache when there's no connection.

## In your project

A PWA that works offline earns no points of its own in the [project assignment](../../project/assignment/). It's worth it for an app that people use on the go, such as a list someone opens in a basement without reception. Offline usually means that the app starts and shows the data it loaded last. Sending new data while the network is gone takes considerably more work. A service worker only runs in a secure context, which means HTTPS or `localhost`, and GitHub Pages serves HTTPS.

## A small example

The example under `optional/pwa/en` is a small catalog built with Vite. The manifest, the service worker and the icons are in the folder `public`, which Vite copies into the build as is. The addresses in the manifest are relative, so the app keeps working below a base path.

::code{file="optional/pwa/{lang}/public/manifest.webmanifest"}

During installation, the service worker puts the app shell, `index.html` and the manifest, into a cache. When it activates, it deletes the caches that an older version of itself left behind.

::code{file="optional/pwa/{lang}/public/sw.js" lines="10-21"}

After that, every request from the app passes through the listener for `fetch`. Pages, meaning requests with the mode `navigate`, come from the network first and from the cache only when offline. This strategy is known as network first. Since an SPA serves the same `index.html` for every address, the service worker always falls back to that file when offline. Data under `/api/` follows network first as well, so it stays current. The app's own files only change with a new build, so they come from the cache first and from the network only the first time. This strategy is known as cache first.

::code{file="optional/pwa/{lang}/public/sw.js" lines="49-61"}

The app only registers the service worker in the built version. During development, the service worker would serve stale files from its cache and hide your changes. Try the example with `npm run build` and `npm run preview`.

::code{file="optional/pwa/{lang}/src/registerServiceWorker.js"}

The tests in `tests/sw.test.js` run the service worker in Node with small stand-ins for `self`, `caches` and `fetch`. Without a browser, they check that an address gets `index.html` when offline and that each file comes from the network only once.

Chrome and Edge offer to install the app when the manifest has a name, icons of 192 and 512 pixels, `start_url` and `display`, and the page comes over HTTPS. Safari can put any website into the Dock on a Mac or onto the Home Screen of an iPhone, and Firefox on the desktop doesn't install PWAs from a manifest.

All apps on the same origin share their caches, which includes all the projects under one GitHub Pages account. The service worker therefore recognizes its own caches by the prefix `catalog-` and deletes only those.

To put many files into the cache in advance, let vite-plugin-pwa generate the service worker for you. It builds on Workbox.

## Official links

- [MDN, progressive web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [MDN, Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [MDN, web app manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest)
- [MDN, making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
- [Getting started with vite-plugin-pwa](https://vite-pwa-org.netlify.app/guide/)
