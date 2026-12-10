// ==UserScript==
// @name         Dark Arcane
// @namespace    Doiua/MotywyNI/Dark-Arcane
// @version      0.3.0
// @description  Dark Arcane dla klasycznego Nowego Interfejsu Margonem.
// @author       Doiua
// @match        https://*.margonem.pl/*
// @exclude      https://www.margonem.pl/*
// @exclude      https://forum.margonem.pl/*
// @exclude      https://pomoc.margonem.pl/*
// @exclude      https://panel.margonem.pl/*
// @updateURL    https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/install/dark-arcane.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@main/Dark-Arcane/install/dark-arcane.user.js
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      raw.githubusercontent.com
// @connect      cdn.jsdelivr.net
// @run-at       document-end
// @noframes
// ==/UserScript==

(async () => {
  "use strict";

  const world = /^([a-z0-9-]+)\.margonem\.pl$/i.exec(location.hostname);
  if (!world || /^(www|forum|pomoc|panel|account|static|api)$/i.test(world[1]))
    return;

  const root = document.documentElement;
  const linkId = "margonem-theme-dark-arcane";
  const cacheKey = "dark-arcane.releases.v1";
  const releaseURL =
    "https://raw.githubusercontent.com/Doiua97/MotywyNI/main/Dark-Arcane/release.json";
  const fallback = {
    schema: 1,
    version: "0.3.0",
    assetRef: "091fc7f5eddc334df589253b2e8dbeea2047fd57",
    build: "a7dd75491d2d468f",
    manifestSHA256:
      "a7dd75491d2d468f69c1b704e56851ebdfe736d0fda4df13cee9c7cfaf8c2e66",
    cssSHA256:
      "42455f952fde453eae836f0a2e89538fc05713e99dcdee6046788e0c1a592c63",
  };
  const stylesheetPath = "css/dark-arcane.css";
  const shaPattern = /^[a-f0-9]{64}$/;
  const versionPattern = /^\d+\.\d+\.\d+$/;
  const assetPath = /^assets\/[a-z0-9-]+\.(png|webp)$/;
  const utf8 = new TextDecoder("utf-8", { fatal: true });

  if (root.dataset.daLoading || root.classList.contains("dark-arcane")) return;
  root.dataset.daLoading = "1";

  function getBytes(url, duration = 8000) {
    return new Promise((resolve, reject) => {
      let request;
      const finish = (callback, value) => {
        clearTimeout(timeout);
        callback(value);
      };
      const fail = (message) => finish(reject, new Error(message));
      const timeout = setTimeout(() => {
        fail("Przekroczono czas pobierania wydania.");
        request?.abort();
      }, duration);
      try {
        request = GM_xmlhttpRequest({
          method: "GET",
          url,
          anonymous: true,
          responseType: "arraybuffer",
          onload(response) {
            if (response.status !== 200 || !response.response?.byteLength) {
              fail("Serwer zasobów zwrócił HTTP " + response.status);
              return;
            }
            finish(resolve, response.response);
          },
          onerror: () => fail("Błąd połączenia z serwerem wydania."),
        });
      } catch (error) {
        finish(reject, error);
      }
    });
  }

  function validRelease(record) {
    return (
      record?.schema === 1 &&
      versionPattern.test(record.version) &&
      /^[a-f0-9]{40}$/.test(record.assetRef) &&
      shaPattern.test(record.manifestSHA256) &&
      record.build === record.manifestSHA256.slice(0, 16)
    );
  }

  function validFile(file) {
    return (
      file &&
      shaPattern.test(file.sha256) &&
      Number.isSafeInteger(file.bytes) &&
      file.bytes > 0
    );
  }

  function readManifest(bytes, release) {
    const manifest = JSON.parse(utf8.decode(bytes));
    if (
      manifest.schema !== 1 ||
      manifest.version !== release.version ||
      manifest.css?.path !== stylesheetPath ||
      !validFile(manifest.css) ||
      !Array.isArray(manifest.assets) ||
      manifest.assets.length === 0 ||
      !manifest.assets.every(
        (asset) =>
          validFile(asset) &&
          assetPath.test(asset.path) &&
          Number.isSafeInteger(asset.width) &&
          asset.width > 0 &&
          Number.isSafeInteger(asset.height) &&
          asset.height > 0,
      ) ||
      new Set(manifest.assets.map(({ path }) => path)).size !==
        manifest.assets.length
    ) {
      throw new Error("Nieprawidłowy manifest Dark Arcane.");
    }
    return manifest;
  }

  async function digest(bytes) {
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    return Array.from(hash, (byte) => byte.toString(16).padStart(2, "0")).join(
      "",
    );
  }

  function integrity(hex) {
    const bytes = hex.match(/../g).map((part) => parseInt(part, 16));
    return "sha256-" + btoa(String.fromCharCode(...bytes));
  }

  async function preloadImage(baseURL, asset) {
    const image = new Image();
    image.src = baseURL + asset.path;
    await image.decode();
    if (
      image.naturalWidth !== asset.width ||
      image.naturalHeight !== asset.height
    ) {
      throw new Error("Niezgodne wymiary grafiki " + asset.path);
    }
  }

  function loadStylesheet(link) {
    return new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = () =>
        reject(new Error("Arkusz Dark Arcane nie został wczytany."));
      document.head.append(link);
    });
  }

  async function install(release) {
    const baseURL =
      "https://cdn.jsdelivr.net/gh/Doiua97/MotywyNI@" +
      release.assetRef +
      "/Dark-Arcane/";
    const bytes = await getBytes(baseURL + "manifest.json");
    if ((await digest(bytes)) !== release.manifestSHA256) {
      throw new Error("Suma manifestu Dark Arcane nie zgadza się z wydaniem.");
    }
    const manifest = readManifest(bytes, release);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.media = "not all";
    link.crossOrigin = "anonymous";
    link.integrity = integrity(manifest.css.sha256);
    link.href = baseURL + manifest.css.path;
    let timeout;
    try {
      await Promise.race([
        Promise.all([
          loadStylesheet(link),
          ...manifest.assets.map((asset) => preloadImage(baseURL, asset)),
        ]),
        new Promise((_, reject) => {
          timeout = setTimeout(
            () =>
              reject(
                new Error("Przekroczono czas ładowania oprawy Dark Arcane."),
              ),
            15000,
          );
        }),
      ]);
    } catch (error) {
      link.remove();
      throw error;
    } finally {
      clearTimeout(timeout);
      link.onload = link.onerror = null;
    }

    for (const [variable, icon] of [
      ["--da-gold-icon", "goldIconNormal.png"],
      ["--da-credits-icon", "draconiteIconNormal.gif"],
    ]) {
      const nativeURL = new URL(
        "/img/" + icon + "?v=9ba6b5fe1722a",
        location.origin,
      );
      root.style.setProperty(variable, 'url("' + nativeURL.href + '")');
    }
    document.getElementById(linkId)?.remove();
    link.id = linkId;
    link.dataset.themeVersion = release.version;
    link.dataset.themeBuild = release.build;
    root.classList.add("dark-arcane");
    link.removeAttribute("media");
  }

  try {
    let newest;
    try {
      const raw = await getBytes(releaseURL, 4500);
      newest = JSON.parse(utf8.decode(raw));
    } catch {
      newest = null;
    }
    let cached;
    try {
      cached = GM_getValue(cacheKey, null);
    } catch {
      cached = null;
    }
    const visited = new Set();
    let failure;
    for (const release of [newest, cached, fallback]) {
      if (!validRelease(release) || visited.has(release.assetRef)) continue;
      visited.add(release.assetRef);
      try {
        await install(release);
      } catch (error) {
        failure = error;
        continue;
      }
      try {
        GM_setValue(cacheKey, release);
      } catch {
        // The current release stays active if extension storage is unavailable.
      }
      return;
    }
    throw failure ?? new Error("Brak poprawnego wydania Dark Arcane.");
  } catch (error) {
    console.warn("Dark Arcane:", error.message);
  } finally {
    delete root.dataset.daLoading;
  }
})();
