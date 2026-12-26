globalThis.__nitro_main__ = import.meta.url;
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./chunks/_/entry-server.mjs").then(function(n) {
    return n.fe;
  }))
};
globalThis.__nitro_vite_envs__ = services;
const assets = {
  "/apple-touch-icon-v3.png": {
    "type": "image/png",
    "etag": '"1dbd-UI079zQB4EhlFbHyDa1xff72RAk"',
    "mtime": "2026-12-26T05:59:51.948Z",
    "size": 7613,
    "path": "../public/apple-touch-icon-v3.png"
  },
  "/apple-touch-icon.png": {
    "type": "image/png",
    "etag": '"1dbd-UI079zQB4EhlFbHyDa1xff72RAk"',
    "mtime": "2026-12-26T05:59:51.948Z",
    "size": 7613,
    "path": "../public/apple-touch-icon.png"
  },
  "/favicon-96x96-v3.png": {
    "type": "image/png",
    "etag": '"1032-edguG4a/yHtI41WkHCMpA4r15+A"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 4146,
    "path": "../public/favicon-96x96-v3.png"
  },
  "/favicon-96x96.png": {
    "type": "image/png",
    "etag": '"1032-edguG4a/yHtI41WkHCMpA4r15+A"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 4146,
    "path": "../public/favicon-96x96.png"
  },
  "/favicon-v3.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": '"5995-avRjrBHNSOHcUFUJ/98SHC8b4n8"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 22933,
    "path": "../public/favicon-v3.ico"
  },
  "/favicon-v3.svg": {
    "type": "image/svg+xml",
    "etag": '"18b-eZJg9qPEVkh/586l6QWiz3hJ90I"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 395,
    "path": "../public/favicon-v3.svg"
  },
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": '"5995-avRjrBHNSOHcUFUJ/98SHC8b4n8"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 22933,
    "path": "../public/favicon.ico"
  },
  "/favicon.svg": {
    "type": "image/svg+xml",
    "etag": '"18b-eZJg9qPEVkh/586l6QWiz3hJ90I"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 395,
    "path": "../public/favicon.svg"
  },
  "/openwriter-brand-assets.zip": {
    "type": "application/zip",
    "etag": '"96c2-8SmNh1n0SbGzDLD4MxEvnYpO0J4"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 38594,
    "path": "../public/openwriter-brand-assets.zip"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"b4-vl5cqo/6QZRhV9u9fcvJGryF7Yc"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 180,
    "path": "../public/robots.txt"
  },
  "/site.webmanifest": {
    "type": "application/manifest+json",
    "etag": '"1eb-2CBpOGZxZQ9aABZI4SJJVzMIlUw"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 491,
    "path": "../public/site.webmanifest"
  },
  "/sitemap.xml": {
    "type": "application/xml",
    "etag": '"18232-IQ+G2dUzrsRHNRBELJIXfhaHME8"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 98866,
    "path": "../public/sitemap.xml"
  },
  "/social-share-black.png": {
    "type": "image/png",
    "etag": '"ed94-PZZNE35EhBXwxljeOaA3RxvoOpM"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 60820,
    "path": "../public/social-share-black.png"
  },
  "/social-share-zen.png": {
    "type": "image/png",
    "etag": '"5629-s+ukEudLkEiNlFCJ7ogkpxv3vao"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 22057,
    "path": "../public/social-share-zen.png"
  },
  "/social-share.png": {
    "type": "image/png",
    "etag": '"d224-gdhgCpcCH3PMdLbxY7UbEr1OwmY"',
    "mtime": "2026-12-26T05:59:56.080Z",
    "size": 53796,
    "path": "../public/social-share.png"
  },
  "/theme.json": {
    "type": "application/json",
    "etag": '"1c22-ySH6WZVB5c0e06UL//yXsOd8yS0"',
    "mtime": "2026-12-26T05:59:56.081Z",
    "size": 7202,
    "path": "../public/theme.json"
  },
  "/web-app-manifest-192x192.png": {
    "type": "image/png",
    "etag": '"1f5a-JeL6m+5B7ailMjrxxqMP8QFM4nQ"',
    "mtime": "2026-12-26T05:59:56.081Z",
    "size": 8026,
    "path": "../public/web-app-manifest-192x192.png"
  },
  "/web-app-manifest-512x512.png": {
    "type": "image/png",
    "etag": '"24e0-3gb//kcj2YjSttma+C43Lx/vPow"',
    "mtime": "2026-12-26T05:59:56.081Z",
    "size": 9440,
    "path": "../public/web-app-manifest-512x512.png"
  },
  "/.vite/manifest.json": {
    "type": "application/json",
    "etag": '"3f228-K+PB3Szy2C0Kx1clblnqFz5pGT8"',
    "mtime": "2026-12-26T05:59:56.432Z",
    "size": 258600,
    "path": "../public/.vite/manifest.json"
  },
  "/downloads/SHA256SUMS": {
    "type": "text/plain; charset=utf-8",
    "etag": '"125-WbQTOqt1PayjvjhFWt0J78OkGVc"',
    "mtime": "2026-12-26T05:59:51.949Z",
    "size": 293,
    "path": "../public/downloads/SHA256SUMS"
  },
  "/downloads/openwriter-desktop-linux-amd64.deb": {
    "type": "application/octet-stream",
    "etag": '"7be6d10-8AOSn2n7yb/sS9Cs0enyF/kqPmE"',
    "mtime": "2026-12-26T05:59:52.043Z",
    "size": 129920272,
    "path": "../public/downloads/openwriter-desktop-linux-amd64.deb"
  },
  "/downloads/openwriter-desktop-linux-x86_64.AppImage": {
    "type": "text/plain; charset=utf-8",
    "etag": '"a1a87d8-FdIWOFIeoumzO82yltjq8ocQTL0"',
    "mtime": "2026-12-26T05:59:52.658Z",
    "size": 169510872,
    "path": "../public/downloads/openwriter-desktop-linux-x86_64.AppImage"
  },
  "/downloads/openwriter-desktop-win-x64-portable.zip": {
    "type": "application/zip",
    "etag": '"b6f5da1-26+66oLKrSj30cbmGOQvSetWNwU"',
    "mtime": "2026-12-26T05:59:53.665Z",
    "size": 191847841,
    "path": "../public/downloads/openwriter-desktop-win-x64-portable.zip"
  },
  "/downloads/openwriter-full-package.zip": {
    "type": "application/zip",
    "etag": '"d7c2de1-KFmyDSH5tG6A4o0rVuRE7N9eb2s"',
    "mtime": "2026-12-26T05:59:54.614Z",
    "size": 226242017,
    "path": "../public/downloads/openwriter-full-package.zip"
  },
  "/downloads/openwriter-full-source.zip": {
    "type": "application/zip",
    "etag": '"20ccdc7-79NArcb3O25/yfWHcYIfR4skgn4"',
    "mtime": "2026-12-26T05:59:55.794Z",
    "size": 34393543,
    "path": "../public/downloads/openwriter-full-source.zip"
  },
  "/email/JetBrainsMono-Medium.woff2": {
    "type": "font/woff2",
    "etag": '"16e80-fcE86zGLQ9BwqD4fpmM7bivB69o"',
    "mtime": "2026-12-26T05:59:56.078Z",
    "size": 93824,
    "path": "../public/email/JetBrainsMono-Medium.woff2"
  },
  "/email/JetBrainsMono-Regular.woff2": {
    "type": "font/woff2",
    "etag": '"16804-gCuwHIxsDlJMoVvCMK14FMSnUX0"',
    "mtime": "2026-12-26T05:59:56.078Z",
    "size": 92164,
    "path": "../public/email/JetBrainsMono-Regular.woff2"
  },
  "/email/ibm-plex-mono-latin-400.woff2": {
    "type": "font/woff2",
    "etag": '"2768-XXaIol19+VYVN+2yX77h7Q0TqM0"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 10088,
    "path": "../public/email/ibm-plex-mono-latin-400.woff2"
  },
  "/email/ibm-plex-mono-latin-500.woff2": {
    "type": "font/woff2",
    "etag": '"2794-zXYgmgWo1CIEIiq2dbRNZahPdwk"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 10132,
    "path": "../public/email/ibm-plex-mono-latin-500.woff2"
  },
  "/email/ibm-plex-mono-latin-600.woff2": {
    "type": "font/woff2",
    "etag": '"27a4-Uf8idAIXBbGGSS0OodfPCXF0JhI"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 10148,
    "path": "../public/email/ibm-plex-mono-latin-600.woff2"
  },
  "/email/ibm-plex-mono-latin-700.woff2": {
    "type": "font/woff2",
    "etag": '"279c-X2i2Uhjm1pE1IrIRQ+MvGkyTtcE"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 10140,
    "path": "../public/email/ibm-plex-mono-latin-700.woff2"
  },
  "/email/logo.png": {
    "type": "image/png",
    "etag": '"2fe-6nYUqfnBO1BY6kHka6AxEmT80S8"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 766,
    "path": "../public/email/logo.png"
  },
  "/email/right-arrow.png": {
    "type": "image/png",
    "etag": '"134-QdJ7FUttxb+L0Xx8PmWyfVmcshI"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 308,
    "path": "../public/email/right-arrow.png"
  },
  "/email/rubik-latin.woff2": {
    "type": "font/woff2",
    "etag": '"89f8-gqdlQiolMi9RY/pVIjNHq9wonf0"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 35320,
    "path": "../public/email/rubik-latin.woff2"
  },
  "/email/zen-logo.png": {
    "type": "image/png",
    "etag": '"2090-T+zOGJXpQSnTmYrvyPVMTU9dJbM"',
    "mtime": "2026-12-26T05:59:56.079Z",
    "size": 8336,
    "path": "../public/email/zen-logo.png"
  },
  "/_build/assets/HttpStatusCode-qYNerCsA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4b-XM9Cw+9b8NwvudSQmHJwlNPXWbQ"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 75,
    "path": "../public/_build/assets/HttpStatusCode-qYNerCsA.js"
  },
  "/_build/assets/IBMPlexMono-Bold-BV9METIw.woff": {
    "type": "font/woff",
    "etag": '"f804-AE8/mQWcgE9Tbo19EaHrAtQT/to"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 63492,
    "path": "../public/_build/assets/IBMPlexMono-Bold-BV9METIw.woff"
  },
  "/_build/assets/IBMPlexMono-Bold-Cyrillic-nvZLiZK6.woff2": {
    "type": "font/woff2",
    "etag": '"405c-shLp3vXCFuoP/zpFPP4ynCXx49A"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 16476,
    "path": "../public/_build/assets/IBMPlexMono-Bold-Cyrillic-nvZLiZK6.woff2"
  },
  "/_build/assets/IBMPlexMono-Bold-DXjtWYQI.woff2": {
    "type": "font/woff2",
    "etag": '"b65c-yzbnKIzSaLfuuGKaah19pg7vDaQ"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 46684,
    "path": "../public/_build/assets/IBMPlexMono-Bold-DXjtWYQI.woff2"
  },
  "/_build/assets/IBMPlexMono-Bold-Latin1-K_Zucu9w.woff2": {
    "type": "font/woff2",
    "etag": '"4540-QDyVIgcWAplcI4h7JMEd0kodWDw"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17728,
    "path": "../public/_build/assets/IBMPlexMono-Bold-Latin1-K_Zucu9w.woff2"
  },
  "/_build/assets/IBMPlexMono-Bold-Latin2-DAZxErNs.woff2": {
    "type": "font/woff2",
    "etag": '"33e8-uWdrfo8RjYiNPhBIIUBk9WKAK30"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13288,
    "path": "../public/_build/assets/IBMPlexMono-Bold-Latin2-DAZxErNs.woff2"
  },
  "/_build/assets/IBMPlexMono-Bold-Latin3-D_utWMu8.woff2": {
    "type": "font/woff2",
    "etag": '"19c8-5ltMOj4N5egB7CsUUdikCYy3fp0"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6600,
    "path": "../public/_build/assets/IBMPlexMono-Bold-Latin3-D_utWMu8.woff2"
  },
  "/_build/assets/IBMPlexMono-Bold-Pi-DnmNI11F.woff2": {
    "type": "font/woff2",
    "etag": '"2ae4-i4roI7QdGvkoOyN/im1juburN34"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 10980,
    "path": "../public/_build/assets/IBMPlexMono-Bold-Pi-DnmNI11F.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-BgXsX49L.woff2": {
    "type": "font/woff2",
    "etag": '"c5c0-/3SVyq7ujiLWvlrvE1lsyaleJtI"',
    "mtime": "2026-12-26T05:59:56.459Z",
    "size": 50624,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-BgXsX49L.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-Cyrillic-CDHjVdvp.woff2": {
    "type": "font/woff2",
    "etag": '"46a8-OhI1PkH7m5M8408vMz8xxzVpUuk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 18088,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-Cyrillic-CDHjVdvp.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-Latin1-C9JhMZ-X.woff2": {
    "type": "font/woff2",
    "etag": '"4c94-0Husb0eT/tMYrVkThMXNkAZI1XE"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19604,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-Latin1-C9JhMZ-X.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-Latin2-Dhd5NAEW.woff2": {
    "type": "font/woff2",
    "etag": '"3970-69DMyCGf5EowM4SMxfT9hTeR044"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14704,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-Latin2-Dhd5NAEW.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-Latin3-D-xNgvwt.woff2": {
    "type": "font/woff2",
    "etag": '"1b08-Sktr+6JmxxPslZBrjVDGK2gFlYU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6920,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-Latin3-D-xNgvwt.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-Pi-DX1rVybi.woff2": {
    "type": "font/woff2",
    "etag": '"2c60-+90CsIpSOs60gXfQPeQyciyPMM8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11360,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-Pi-DX1rVybi.woff2"
  },
  "/_build/assets/IBMPlexMono-BoldItalic-sPAX3acK.woff": {
    "type": "font/woff",
    "etag": '"10c34-d8PkPleP3lKOJ/Q/4T6+SQua8Kk"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 68660,
    "path": "../public/_build/assets/IBMPlexMono-BoldItalic-sPAX3acK.woff"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-BlVNnsIs.woff": {
    "type": "font/woff",
    "etag": '"f428-adOkTbs8NxIyIMdKZrKsT8oa+y8"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 62504,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-BlVNnsIs.woff"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-CwU5nrcD.woff2": {
    "type": "font/woff2",
    "etag": '"b37c-A4psZJHgLoO7CNdhNO06zMLXi7M"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 45948,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-CwU5nrcD.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-Cyrillic-DOqGVKe9.woff2": {
    "type": "font/woff2",
    "etag": '"3df8-uU7Uvs/vS0LARNHITtiCVPf57OA"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 15864,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-Cyrillic-DOqGVKe9.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-Latin1-B065n29r.woff2": {
    "type": "font/woff2",
    "etag": '"44d8-oLfURuVM9N07Gts/4DU55nh+KWw"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17624,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-Latin1-B065n29r.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-Latin2-t3nnM3mG.woff2": {
    "type": "font/woff2",
    "etag": '"34fc-YMGu0a4GwjwgMzicRAeL84aBEDk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13564,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-Latin2-t3nnM3mG.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-Latin3-BmHfVHi-.woff2": {
    "type": "font/woff2",
    "etag": '"1984-fi7Bt3ku26lHKGrBLnZcY9qMoTg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6532,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-Latin3-BmHfVHi-.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLight-Pi-CpsodiMN.woff2": {
    "type": "font/woff2",
    "etag": '"2a44-D1bM33HyQsSu4cIRhZ9j+FTXtbI"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 10820,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLight-Pi-CpsodiMN.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-BX6Ag288.woff": {
    "type": "font/woff",
    "etag": '"10be0-bjczDhjz3tnsOKFjF0SJEMa5VLk"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 68576,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-BX6Ag288.woff"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-BawrKldu.woff2": {
    "type": "font/woff2",
    "etag": '"c4a4-EfwuLkTAhBWbdS6EW8fbCAG2P5s"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 50340,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-BawrKldu.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-Cyrillic-K1WW_-EW.woff2": {
    "type": "font/woff2",
    "etag": '"46e0-q5d+Vr0Zcm1uX1nHF4suBEyUvTk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 18144,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-Cyrillic-K1WW_-EW.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-Latin1-BPINjYae.woff2": {
    "type": "font/woff2",
    "etag": '"4bf4-MY6FBqgmA7aejiKAsbH2Yyk2FUA"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19444,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-Latin1-BPINjYae.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-Latin2-D2Bba5_b.woff2": {
    "type": "font/woff2",
    "etag": '"39b4-W6Pyl2hlCR6lsi3Lern7dbiks/E"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14772,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-Latin2-D2Bba5_b.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-Latin3-pV4-mj4W.woff2": {
    "type": "font/woff2",
    "etag": '"1bb8-SuwUttijm4PnCO2Zae94zCBsV7Y"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7096,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-Latin3-pV4-mj4W.woff2"
  },
  "/_build/assets/IBMPlexMono-ExtraLightItalic-Pi-D_FgcNjq.woff2": {
    "type": "font/woff2",
    "etag": '"2c04-eGy5IGWIvEgxBL5/LYHmY1e9dE8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11268,
    "path": "../public/_build/assets/IBMPlexMono-ExtraLightItalic-Pi-D_FgcNjq.woff2"
  },
  "/_build/assets/IBMPlexMono-Italic-CkrMF1Sd.woff": {
    "type": "font/woff",
    "etag": '"10a54-Tbvxem1k9mvgxzugq6UfJsKjam8"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 68180,
    "path": "../public/_build/assets/IBMPlexMono-Italic-CkrMF1Sd.woff"
  },
  "/_build/assets/IBMPlexMono-Italic-Cyrillic-DLvEK-0r.woff2": {
    "type": "font/woff2",
    "etag": '"46c0-VCMae5dtAIhTne+vreJHWLlfqoc"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 18112,
    "path": "../public/_build/assets/IBMPlexMono-Italic-Cyrillic-DLvEK-0r.woff2"
  },
  "/_build/assets/IBMPlexMono-Italic-DYZFG3Th.woff2": {
    "type": "font/woff2",
    "etag": '"c430-HzPdcxf3YvulNhKjIzTdmCY60dY"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 50224,
    "path": "../public/_build/assets/IBMPlexMono-Italic-DYZFG3Th.woff2"
  },
  "/_build/assets/IBMPlexMono-Italic-Latin1-BEGMiYkX.woff2": {
    "type": "font/woff2",
    "etag": '"4be4-z6oz9pglhdp7oqbsoz7tVpSZgoo"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19428,
    "path": "../public/_build/assets/IBMPlexMono-Italic-Latin1-BEGMiYkX.woff2"
  },
  "/_build/assets/IBMPlexMono-Italic-Latin2-CUMLBQsM.woff2": {
    "type": "font/woff2",
    "etag": '"3900-VBG6ADMrQqrPTtaUS5DHwJPXpk8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14592,
    "path": "../public/_build/assets/IBMPlexMono-Italic-Latin2-CUMLBQsM.woff2"
  },
  "/_build/assets/IBMPlexMono-Italic-Latin3-dwGfTAvb.woff2": {
    "type": "font/woff2",
    "etag": '"1a68-M/6+DmI+mU6NXjOZF8ylnFip37E"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6760,
    "path": "../public/_build/assets/IBMPlexMono-Italic-Latin3-dwGfTAvb.woff2"
  },
  "/_build/assets/IBMPlexMono-Italic-Pi-Cz82mS5A.woff2": {
    "type": "font/woff2",
    "etag": '"2c5c-o9olDpez8Kmte5yOAbyXG9jShtc"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11356,
    "path": "../public/_build/assets/IBMPlexMono-Italic-Pi-Cz82mS5A.woff2"
  },
  "/_build/assets/IBMPlexMono-Light-B9U67IOM.woff": {
    "type": "font/woff",
    "etag": '"f2e8-WbdCRUJQSTeX407NLqu3gm/fnew"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 62184,
    "path": "../public/_build/assets/IBMPlexMono-Light-B9U67IOM.woff"
  },
  "/_build/assets/IBMPlexMono-Light-Cyrillic-CH5TvAnd.woff2": {
    "type": "font/woff2",
    "etag": '"3e3c-K3+gFlJ7nxfgMWoT2haJJRTFXMU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 15932,
    "path": "../public/_build/assets/IBMPlexMono-Light-Cyrillic-CH5TvAnd.woff2"
  },
  "/_build/assets/IBMPlexMono-Light-DU9p5eUU.woff2": {
    "type": "font/woff2",
    "etag": '"b2a4-ONbnNHKOYd4t+31q1IZCNkKjTYU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 45732,
    "path": "../public/_build/assets/IBMPlexMono-Light-DU9p5eUU.woff2"
  },
  "/_build/assets/IBMPlexMono-Light-Latin1-CYu-OdDn.woff2": {
    "type": "font/woff2",
    "etag": '"4408-GhPGQFu4tV0FdQvNK+n29mQJf8I"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17416,
    "path": "../public/_build/assets/IBMPlexMono-Light-Latin1-CYu-OdDn.woff2"
  },
  "/_build/assets/IBMPlexMono-Light-Latin2-COW5KW2l.woff2": {
    "type": "font/woff2",
    "etag": '"348c-Zk+sjUj34bEuvWKNnXgkiFaFynM"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13452,
    "path": "../public/_build/assets/IBMPlexMono-Light-Latin2-COW5KW2l.woff2"
  },
  "/_build/assets/IBMPlexMono-Light-Latin3-DJKb-LDK.woff2": {
    "type": "font/woff2",
    "etag": '"1964-eFlMblFTuVwSZchu9MfM3yimuFs"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6500,
    "path": "../public/_build/assets/IBMPlexMono-Light-Latin3-DJKb-LDK.woff2"
  },
  "/_build/assets/IBMPlexMono-Light-Pi-xpIvCU2V.woff2": {
    "type": "font/woff2",
    "etag": '"2a40-Lca6E5H/80lbCDog2rg8/tv3w1g"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 10816,
    "path": "../public/_build/assets/IBMPlexMono-Light-Pi-xpIvCU2V.woff2"
  },
  "/_build/assets/IBMPlexMono-LightItalic-Bb-dBmkB.woff2": {
    "type": "font/woff2",
    "etag": '"c590-s9c+6W1vd9MLQoJdidfIiLP3xl4"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 50576,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-Bb-dBmkB.woff2"
  },
  "/_build/assets/IBMPlexMono-LightItalic-Cyrillic-DIoOyI0e.woff2": {
    "type": "font/woff2",
    "etag": '"48a4-ddxYuOy+645xv80JdhaV0M0kJrM"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 18596,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-Cyrillic-DIoOyI0e.woff2"
  },
  "/_build/assets/IBMPlexMono-LightItalic-DyJRpv-k.woff": {
    "type": "font/woff",
    "etag": '"10c54-USoo3PBUf2tDNwUU7w5ZfXE5TKw"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 68692,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-DyJRpv-k.woff"
  },
  "/_build/assets/IBMPlexMono-LightItalic-Latin1-CbmW7FP1.woff2": {
    "type": "font/woff2",
    "etag": '"4b88-RHdvoTrjZur84F0SAp+xSSgf8Cw"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19336,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-Latin1-CbmW7FP1.woff2"
  },
  "/_build/assets/IBMPlexMono-LightItalic-Latin2-BQWlnr0R.woff2": {
    "type": "font/woff2",
    "etag": '"3908-E5E9pxXCzJFw6W4uWW2po1NGLOU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14600,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-Latin2-BQWlnr0R.woff2"
  },
  "/_build/assets/IBMPlexMono-LightItalic-Latin3-CwyIh1H-.woff2": {
    "type": "font/woff2",
    "etag": '"1af0-IM+OkacopajnG4YJ/6J5ScAxbaU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6896,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-Latin3-CwyIh1H-.woff2"
  },
  "/_build/assets/IBMPlexMono-LightItalic-Pi-BJBHlt7x.woff2": {
    "type": "font/woff2",
    "etag": '"2c04-0EJQs63F8Eeo4ohHotDMcIoGOos"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11268,
    "path": "../public/_build/assets/IBMPlexMono-LightItalic-Pi-BJBHlt7x.woff2"
  },
  "/_build/assets/IBMPlexMono-Medium-B772pXP5.woff2": {
    "type": "font/woff2",
    "etag": '"b684-l+CMDc4gd9bakHDBdFEBPKnsSNA"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 46724,
    "path": "../public/_build/assets/IBMPlexMono-Medium-B772pXP5.woff2"
  },
  "/_build/assets/IBMPlexMono-Medium-Cyrillic-BOiAQoG0.woff2": {
    "type": "font/woff2",
    "etag": '"4030-JJsCmciOc2rCp9zrJPdZ7FPQU+g"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 16432,
    "path": "../public/_build/assets/IBMPlexMono-Medium-Cyrillic-BOiAQoG0.woff2"
  },
  "/_build/assets/IBMPlexMono-Medium-Dm_T5ohN.woff": {
    "type": "font/woff",
    "etag": '"f77c-T/ogR+2fSAYfgsDgOFDWyENGaxM"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 63356,
    "path": "../public/_build/assets/IBMPlexMono-Medium-Dm_T5ohN.woff"
  },
  "/_build/assets/IBMPlexMono-Medium-Latin1-DBHUbp12.woff2": {
    "type": "font/woff2",
    "etag": '"4524-dY7pUwugzaQdc48nGrPDiNSsZcs"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17700,
    "path": "../public/_build/assets/IBMPlexMono-Medium-Latin1-DBHUbp12.woff2"
  },
  "/_build/assets/IBMPlexMono-Medium-Latin2-Cd_w34W8.woff2": {
    "type": "font/woff2",
    "etag": '"34b8-/vIGN2L+11kQomvZtz5Mgn7T7gE"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13496,
    "path": "../public/_build/assets/IBMPlexMono-Medium-Latin2-Cd_w34W8.woff2"
  },
  "/_build/assets/IBMPlexMono-Medium-Latin3-f4QIWwph.woff2": {
    "type": "font/woff2",
    "etag": '"19a0-DdjL53N1hAX6OQRVBsBHLq8wbLQ"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6560,
    "path": "../public/_build/assets/IBMPlexMono-Medium-Latin3-f4QIWwph.woff2"
  },
  "/_build/assets/IBMPlexMono-Medium-Pi-CemwrcNb.woff2": {
    "type": "font/woff2",
    "etag": '"2b64-DbWhTh65M0pBW4849vijpBH1GeU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11108,
    "path": "../public/_build/assets/IBMPlexMono-Medium-Pi-CemwrcNb.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-Cyrillic-CR8GjKqD.woff2": {
    "type": "font/woff2",
    "etag": '"4994-PtA5Cg0Sj0Mu3aU11fmJcSsvOZk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 18836,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-Cyrillic-CR8GjKqD.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-DcUpDvfM.woff2": {
    "type": "font/woff2",
    "etag": '"c890-LdZZFbpG18l609arPVnSvADKPIE"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 51344,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-DcUpDvfM.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-Latin1-BXdIZPoF.woff2": {
    "type": "font/woff2",
    "etag": '"4bf4-65U9SL+Steldcz/L/SF+x1z8UHA"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19444,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-Latin1-BXdIZPoF.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-Latin2-CFJXYd8G.woff2": {
    "type": "font/woff2",
    "etag": '"3920-TuBUdFy4IjtSgk6P0jSg0mYIRhQ"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14624,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-Latin2-CFJXYd8G.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-Latin3-D1LdJmD5.woff2": {
    "type": "font/woff2",
    "etag": '"1b10-fnWHkJZ8IyEdOAepORCZwl3ZeMU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6928,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-Latin3-D1LdJmD5.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-Pi-ivd7QePG.woff2": {
    "type": "font/woff2",
    "etag": '"2cc0-i3jEfk5k0/OnQHCwjQHQm3Ia65c"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11456,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-Pi-ivd7QePG.woff2"
  },
  "/_build/assets/IBMPlexMono-MediumItalic-fvM94b1P.woff": {
    "type": "font/woff",
    "etag": '"10f64-iXZcCKK7KZurgxsnUjC3EldisSQ"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 69476,
    "path": "../public/_build/assets/IBMPlexMono-MediumItalic-fvM94b1P.woff"
  },
  "/_build/assets/IBMPlexMono-Regular-C-SBB-bw.woff2": {
    "type": "font/woff2",
    "etag": '"b248-z7EAXFnCiy406JymjzhOPaKPVqg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 45640,
    "path": "../public/_build/assets/IBMPlexMono-Regular-C-SBB-bw.woff2"
  },
  "/_build/assets/IBMPlexMono-Regular-CinYKkLT.woff": {
    "type": "font/woff",
    "etag": '"f2a4-4zqpp0VBLwgrw/gVYH71NZJXDS4"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 62116,
    "path": "../public/_build/assets/IBMPlexMono-Regular-CinYKkLT.woff"
  },
  "/_build/assets/IBMPlexMono-Regular-Cyrillic-BXMPDyz3.woff2": {
    "type": "font/woff2",
    "etag": '"3e44-lrqFiEk/B6EGul2n/UcRvCFH3Dg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 15940,
    "path": "../public/_build/assets/IBMPlexMono-Regular-Cyrillic-BXMPDyz3.woff2"
  },
  "/_build/assets/IBMPlexMono-Regular-Latin1-BsnL3gsb.woff2": {
    "type": "font/woff2",
    "etag": '"4374-LazPv45MNgOyQP3j/nUiNZxISX8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17268,
    "path": "../public/_build/assets/IBMPlexMono-Regular-Latin1-BsnL3gsb.woff2"
  },
  "/_build/assets/IBMPlexMono-Regular-Latin2-Bx2Zd6oW.woff2": {
    "type": "font/woff2",
    "etag": '"3400-TSzGZuhauuQbpdBsVzLrKUwTc50"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13312,
    "path": "../public/_build/assets/IBMPlexMono-Regular-Latin2-Bx2Zd6oW.woff2"
  },
  "/_build/assets/IBMPlexMono-Regular-Latin3-Df6MHWOD.woff2": {
    "type": "font/woff2",
    "etag": '"1910-jmWYfFtK2gRo+JnaD0IVmjmcxwM"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6416,
    "path": "../public/_build/assets/IBMPlexMono-Regular-Latin3-Df6MHWOD.woff2"
  },
  "/_build/assets/IBMPlexMono-Regular-Pi-DGYmctoh.woff2": {
    "type": "font/woff2",
    "etag": '"2a54-pfdNq/jNCZUvzD4qizv9ibqpSZg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 10836,
    "path": "../public/_build/assets/IBMPlexMono-Regular-Pi-DGYmctoh.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-Cyrillic-mAYZ68us.woff2": {
    "type": "font/woff2",
    "etag": '"4064-R78KVa0q0mvzcCFSc93SI1ZFRy8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 16484,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-Cyrillic-mAYZ68us.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-DAxHeMPo.woff2": {
    "type": "font/woff2",
    "etag": '"b7a8-NZRrr/OVnBgDy9fNPv14D9UptYc"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 47016,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-DAxHeMPo.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-Latin1-iYs1QkgK.woff2": {
    "type": "font/woff2",
    "etag": '"4530-NUy5q8BYxOmRQ411qIfR0h60mTI"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17712,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-Latin1-iYs1QkgK.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-Latin2-Chnj1oVO.woff2": {
    "type": "font/woff2",
    "etag": '"34e0-IqoPFjl7cLQ0x9zhXwTN8xvksAc"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13536,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-Latin2-Chnj1oVO.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-Latin3-BPRD-mvZ.woff2": {
    "type": "font/woff2",
    "etag": '"1a00-zdKS8UglNegzqK5mrycjo3vYiPY"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6656,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-Latin3-BPRD-mvZ.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-Pi-9Wgz4jOm.woff2": {
    "type": "font/woff2",
    "etag": '"2b20-vzRZjKel5MmUTDF4Gt3MYHXAQFI"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11040,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-Pi-9Wgz4jOm.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBold-vZ_qLIWV.woff": {
    "type": "font/woff",
    "etag": '"f810-e8IngiseOYPHlw1dzUHlbfG4NaY"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 63504,
    "path": "../public/_build/assets/IBMPlexMono-SemiBold-vZ_qLIWV.woff"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-Cyrillic-BBOPdLBX.woff2": {
    "type": "font/woff2",
    "etag": '"4954-+u7V0fVoyIhamautMCqAQUZ0tKo"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 18772,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-Cyrillic-BBOPdLBX.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-D0lqA2ge.woff2": {
    "type": "font/woff2",
    "etag": '"c8f8-xQBWcjOOXJS7Pbw/I7hKPjKDJeQ"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 51448,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-D0lqA2ge.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-DyI4rTz1.woff": {
    "type": "font/woff",
    "etag": '"10f6c-dagUsxh07uX2z1/UHOxZ+Iuverw"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 69484,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-DyI4rTz1.woff"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-Latin1-CcPCXfEQ.woff2": {
    "type": "font/woff2",
    "etag": '"4cfc-X/H43sekqRCe/eNLqNEhguoDoX8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19708,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-Latin1-CcPCXfEQ.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-Latin2-C_xeENQ8.woff2": {
    "type": "font/woff2",
    "etag": '"39d0-4SKHqG9mXou6Qr24QAwj2mx62ec"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14800,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-Latin2-C_xeENQ8.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-Latin3-BIMmEBTt.woff2": {
    "type": "font/woff2",
    "etag": '"1b78-2VLl/SUp72FUkXIu4HBKoY0KFUM"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7032,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-Latin3-BIMmEBTt.woff2"
  },
  "/_build/assets/IBMPlexMono-SemiBoldItalic-Pi-BZw27fDB.woff2": {
    "type": "font/woff2",
    "etag": '"2cb8-HE42kKbj3l4brhyEPSqAlQ4s6Qo"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11448,
    "path": "../public/_build/assets/IBMPlexMono-SemiBoldItalic-Pi-BZw27fDB.woff2"
  },
  "/_build/assets/IBMPlexMono-Text-BtGO5jh3.woff2": {
    "type": "font/woff2",
    "etag": '"b494-3b3YRFlZQbL+a1nQ/5mZqqsz2AY"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 46228,
    "path": "../public/_build/assets/IBMPlexMono-Text-BtGO5jh3.woff2"
  },
  "/_build/assets/IBMPlexMono-Text-CG8hAPnI.woff": {
    "type": "font/woff",
    "etag": '"f4fc-N3ADAZZnFXEgWbXXd4cH0YL17/I"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 62716,
    "path": "../public/_build/assets/IBMPlexMono-Text-CG8hAPnI.woff"
  },
  "/_build/assets/IBMPlexMono-Text-Cyrillic-U5c0MAOO.woff2": {
    "type": "font/woff2",
    "etag": '"3eb8-XGC+cOGR+KeknJjLywBtDjf0d5I"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 16056,
    "path": "../public/_build/assets/IBMPlexMono-Text-Cyrillic-U5c0MAOO.woff2"
  },
  "/_build/assets/IBMPlexMono-Text-Latin1-CBqqOVbe.woff2": {
    "type": "font/woff2",
    "etag": '"4470-Exuhrf8DAA01jgbSGkj+WRMk+f8"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17520,
    "path": "../public/_build/assets/IBMPlexMono-Text-Latin1-CBqqOVbe.woff2"
  },
  "/_build/assets/IBMPlexMono-Text-Latin2-Cj2FjSO2.woff2": {
    "type": "font/woff2",
    "etag": '"346c-w+t89rzqs5L10/D6aVthvyiK6wU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13420,
    "path": "../public/_build/assets/IBMPlexMono-Text-Latin2-Cj2FjSO2.woff2"
  },
  "/_build/assets/IBMPlexMono-Text-Latin3-BzGqnmuC.woff2": {
    "type": "font/woff2",
    "etag": '"1964-JmFV3nhHT4I3TfKj9+YloAbJlf0"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6500,
    "path": "../public/_build/assets/IBMPlexMono-Text-Latin3-BzGqnmuC.woff2"
  },
  "/_build/assets/IBMPlexMono-Text-Pi-DmpKTJR3.woff2": {
    "type": "font/woff2",
    "etag": '"2ad8-ag6JSIrOuSAF2WOXLGhbhfTufRk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 10968,
    "path": "../public/_build/assets/IBMPlexMono-Text-Pi-DmpKTJR3.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-CIMY1FaU.woff2": {
    "type": "font/woff2",
    "etag": '"ca1c-h3an6qgvMZ3JyJO95p8hUKcAFPg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 51740,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-CIMY1FaU.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-Cyrillic-DGPHY52d.woff2": {
    "type": "font/woff2",
    "etag": '"48a0-14wIaDETlZlSu+ffX3/ByZgk8No"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 18592,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-Cyrillic-DGPHY52d.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-Latin1-CGeOn3Iu.woff2": {
    "type": "font/woff2",
    "etag": '"4dfc-CDkPIevVpvpyPepta90Fi0nsIy0"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19964,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-Latin1-CGeOn3Iu.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-Latin2-TRI1KbUE.woff2": {
    "type": "font/woff2",
    "etag": '"39e0-AAGWQraQv0Dz4mdfE0mMmpk98SE"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14816,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-Latin2-TRI1KbUE.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-Latin3-uTPlMkGX.woff2": {
    "type": "font/woff2",
    "etag": '"1bd0-Hd29uV4b3WtWJCr+n2EgZJWFrrY"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7120,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-Latin3-uTPlMkGX.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-Pi-CVSXU5dJ.woff2": {
    "type": "font/woff2",
    "etag": '"2cf8-X4L1XcqovPxCvQs9NRYcwDqjJi0"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 11512,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-Pi-CVSXU5dJ.woff2"
  },
  "/_build/assets/IBMPlexMono-TextItalic-sqKMtCln.woff": {
    "type": "font/woff",
    "etag": '"11074-GJ3Qq24zh8byG9VBuGtIWBplwas"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 69748,
    "path": "../public/_build/assets/IBMPlexMono-TextItalic-sqKMtCln.woff"
  },
  "/_build/assets/IBMPlexMono-Thin-Cs6A-t5h.woff2": {
    "type": "font/woff2",
    "etag": '"b26c-g4Whvpf0itV2m3KDPK5R6VaHeCk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 45676,
    "path": "../public/_build/assets/IBMPlexMono-Thin-Cs6A-t5h.woff2"
  },
  "/_build/assets/IBMPlexMono-Thin-Cyrillic-WzNnfLQ6.woff2": {
    "type": "font/woff2",
    "etag": '"3e90-zNDYtX0J+B8q1sQwerrR+gVJCFE"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 16016,
    "path": "../public/_build/assets/IBMPlexMono-Thin-Cyrillic-WzNnfLQ6.woff2"
  },
  "/_build/assets/IBMPlexMono-Thin-DWqHQgjA.woff": {
    "type": "font/woff",
    "etag": '"f3e0-4BVMw/vj52/WJGib/uKJUzMH1j0"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 62432,
    "path": "../public/_build/assets/IBMPlexMono-Thin-DWqHQgjA.woff"
  },
  "/_build/assets/IBMPlexMono-Thin-Latin1-DMVxoZty.woff2": {
    "type": "font/woff2",
    "etag": '"4464-CFXYyvuSGZqxFzZIvsWP8HAU2Fo"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17508,
    "path": "../public/_build/assets/IBMPlexMono-Thin-Latin1-DMVxoZty.woff2"
  },
  "/_build/assets/IBMPlexMono-Thin-Latin2-kr326ctS.woff2": {
    "type": "font/woff2",
    "etag": '"3490-RKfIvWXz93D6Xbg3zM3CoHYDYxc"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 13456,
    "path": "../public/_build/assets/IBMPlexMono-Thin-Latin2-kr326ctS.woff2"
  },
  "/_build/assets/IBMPlexMono-Thin-Latin3-C4UQVkTk.woff2": {
    "type": "font/woff2",
    "etag": '"1908-R4+u1akSPN+JNSbsNvcN5vWsGwk"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6408,
    "path": "../public/_build/assets/IBMPlexMono-Thin-Latin3-C4UQVkTk.woff2"
  },
  "/_build/assets/IBMPlexMono-Thin-Pi-CD9EkYBT.woff2": {
    "type": "font/woff2",
    "etag": '"2a70-cFMx7f0IhRzlHf5qfFPE+fANFkw"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 10864,
    "path": "../public/_build/assets/IBMPlexMono-Thin-Pi-CD9EkYBT.woff2"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-BA-jme2f.woff": {
    "type": "font/woff",
    "etag": '"107f0-izZmUBbozZSQEQx1FAoIDpRhYhM"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 67568,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-BA-jme2f.woff"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-CUt7GcRs.woff2": {
    "type": "font/woff2",
    "etag": '"bfec-0eUgLR48qct5sivZT6C2DOw5hPc"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 49132,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-CUt7GcRs.woff2"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-Cyrillic-DoWA6Y30.woff2": {
    "type": "font/woff2",
    "etag": '"45a8-aRR9CLMtcxEdiTGeOdVKZoSNjGU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 17832,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-Cyrillic-DoWA6Y30.woff2"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-Latin1-1JIUnULI.woff2": {
    "type": "font/woff2",
    "etag": '"4ab0-0yXcd5Kt4UiAn+cj3W7Tukrq5kU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 19120,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-Latin1-1JIUnULI.woff2"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-Latin2-DOVU2wJk.woff2": {
    "type": "font/woff2",
    "etag": '"3824-pvnOqDx7fL8Y6iI6mBU2tqzmimU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 14372,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-Latin2-DOVU2wJk.woff2"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-Latin3-BLEOWI_0.woff2": {
    "type": "font/woff2",
    "etag": '"1a90-bnWoWML5juTG0Zubo1yWhtYqB/I"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 6800,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-Latin3-BLEOWI_0.woff2"
  },
  "/_build/assets/IBMPlexMono-ThinItalic-Pi-BVltSb7P.woff2": {
    "type": "font/woff2",
    "etag": '"2b8c-5h2c/EDZ0/uSVHX8+4gXNR5FVbg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 11148,
    "path": "../public/_build/assets/IBMPlexMono-ThinItalic-Pi-BVltSb7P.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-BcmtwC_I.woff": {
    "type": "font/woff",
    "etag": '"15424-13vCTaomFoTCe0m3z7NiK2PUsuc"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 87076,
    "path": "../public/_build/assets/IBMPlexSans-Bold-BcmtwC_I.woff"
  },
  "/_build/assets/IBMPlexSans-Bold-CDYgCOW4.woff2": {
    "type": "font/woff2",
    "etag": '"f624-IUywIUlipeJWJRljjt8Hv/XegNk"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 63012,
    "path": "../public/_build/assets/IBMPlexSans-Bold-CDYgCOW4.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-Cyrillic-nddwtMws.woff2": {
    "type": "font/woff2",
    "etag": '"4f0c-WF27djV1q7jIT9WSdh96J2Kf/PU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 20236,
    "path": "../public/_build/assets/IBMPlexSans-Bold-Cyrillic-nddwtMws.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-Greek-CBCoVOw6.woff2": {
    "type": "font/woff2",
    "etag": '"21dc-ld3ZU1Mh8zHnXTiUAAf1qF5Hzfs"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 8668,
    "path": "../public/_build/assets/IBMPlexSans-Bold-Greek-CBCoVOw6.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-Latin1-DZgTcuEb.woff2": {
    "type": "font/woff2",
    "etag": '"5308-GD/Tmpj29evuluiF8n8/dyBXnmI"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 21256,
    "path": "../public/_build/assets/IBMPlexSans-Bold-Latin1-DZgTcuEb.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-Latin2-DOLj-U8V.woff2": {
    "type": "font/woff2",
    "etag": '"3c10-gUmPteuGodQpS8C+AKrxmmazh1I"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 15376,
    "path": "../public/_build/assets/IBMPlexSans-Bold-Latin2-DOLj-U8V.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-Latin3-CJiHVIxP.woff2": {
    "type": "font/woff2",
    "etag": '"1c18-VCTL/V9r9/BwtEfzzfLG+AqnT9c"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7192,
    "path": "../public/_build/assets/IBMPlexSans-Bold-Latin3-CJiHVIxP.woff2"
  },
  "/_build/assets/IBMPlexSans-Bold-Pi-3sWwl5vp.woff2": {
    "type": "font/woff2",
    "etag": '"1de8-CkxqGKJKbDg+tLTCaaC3qgxO2Zo"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7656,
    "path": "../public/_build/assets/IBMPlexSans-Bold-Pi-3sWwl5vp.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-BgMlRJc-.woff2": {
    "type": "font/woff2",
    "etag": '"10448-1GY1/3wIepG0YExtP03goqbz9bY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 66632,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-BgMlRJc-.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-CmcykAVq.woff": {
    "type": "font/woff",
    "etag": '"168c8-qVdSfSHUcvdtVTv1I2qWspfOsLA"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 92360,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-CmcykAVq.woff"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-Cyrillic-B94eL9Je.woff2": {
    "type": "font/woff2",
    "etag": '"5380-qAosIXN0eMrF4sFWbR+JYCqi46E"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21376,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-Cyrillic-B94eL9Je.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-Greek-BvzispyN.woff2": {
    "type": "font/woff2",
    "etag": '"244c-w1bNHJYRt4/dsr2bZx1c096IBrs"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9292,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-Greek-BvzispyN.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-Latin1-Ca2k1-89.woff2": {
    "type": "font/woff2",
    "etag": '"58c0-kuS8PuPDYKq58EcPaZVIKyocI/A"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22720,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-Latin1-Ca2k1-89.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-Latin2-XiLxRUM9.woff2": {
    "type": "font/woff2",
    "etag": '"3f10-nRwx/8lzfow1+YngGMCUARLKyac"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 16144,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-Latin2-XiLxRUM9.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-Latin3-CvEwrCKR.woff2": {
    "type": "font/woff2",
    "etag": '"1d20-QtHPe6aD9Dc02pVLB8c27x6Bjwg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7456,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-Latin3-CvEwrCKR.woff2"
  },
  "/_build/assets/IBMPlexSans-BoldItalic-Pi-BvhRn6FK.woff2": {
    "type": "font/woff2",
    "etag": '"1f4c-y1ilHD5LB6efzBQZo9lRS+CtHVY"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 8012,
    "path": "../public/_build/assets/IBMPlexSans-BoldItalic-Pi-BvhRn6FK.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-CRqT87q1.woff2": {
    "type": "font/woff2",
    "etag": '"10480-XfPGcHbEfUY7DwI3QtKVFAnwZH0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 66688,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-CRqT87q1.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-Cyrillic-dSQ_pUUX.woff2": {
    "type": "font/woff2",
    "etag": '"4fa4-AOCkJ+78tK+OeemLAq+y8n0Y01c"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 20388,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-Cyrillic-dSQ_pUUX.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-Greek-QAPc9zd_.woff2": {
    "type": "font/woff2",
    "etag": '"23b4-pS2mWu/gUvjFJTXpD6Jwf/i3fX4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9140,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-Greek-QAPc9zd_.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-Latin1-CYz75uyx.woff2": {
    "type": "font/woff2",
    "etag": '"5868-g/p2OEl8dfh7e5a7e/x0xlH+SUA"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22632,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-Latin1-CYz75uyx.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-Latin2-BB-YP25a.woff2": {
    "type": "font/woff2",
    "etag": '"3e58-yfBZZpWNWxHo8uaey1JQl3jsD8k"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15960,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-Latin2-BB-YP25a.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-Latin3-Ca6NPOgk.woff2": {
    "type": "font/woff2",
    "etag": '"1cd0-942Elv3kpPcotSIhx0b5H22b490"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7376,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-Latin3-Ca6NPOgk.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-Pi-BpixMwqn.woff2": {
    "type": "font/woff2",
    "etag": '"1e0c-s2iDlsZZ0c3gzuCXJWwzv9t9TSQ"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7692,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-Pi-BpixMwqn.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLight-rU-GYn8A.woff": {
    "type": "font/woff",
    "etag": '"16918-amKO5Iz8Fq3Ui2pE2w5aAqLPPY4"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 92440,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLight-rU-GYn8A.woff"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-CCRhFgsx.woff2": {
    "type": "font/woff2",
    "etag": '"115f0-Uh4HRQpv43iGies5zL/frQhqvJE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 71152,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-CCRhFgsx.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Cyrillic-U_b4zMAw.woff2": {
    "type": "font/woff2",
    "etag": '"56b0-N2p0xFdcBHqu4VHsuf+x9oV7Yb0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22192,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Cyrillic-U_b4zMAw.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Dnjowbpj.woff": {
    "type": "font/woff",
    "etag": '"1811c-s8ypQjW7u0LWciEC0gK86YZdZuo"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 98588,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Dnjowbpj.woff"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Greek-Ig6nKtF0.woff2": {
    "type": "font/woff2",
    "etag": '"2648-bRJ3l64jja2Er6gGkjzmwDuoOwk"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9800,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Greek-Ig6nKtF0.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Latin1-CSqZQ-UL.woff2": {
    "type": "font/woff2",
    "etag": '"5e9c-H0SDAF2qA1yiu5S6/V2qcq3DAKY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 24220,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Latin1-CSqZQ-UL.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Latin2-B_h5_MSv.woff2": {
    "type": "font/woff2",
    "etag": '"40e8-LlU7NRAejF93VVhZqj27NFEdMM0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16616,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Latin2-B_h5_MSv.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Latin3-DrOCEKY7.woff2": {
    "type": "font/woff2",
    "etag": '"1e48-c+h5UnZRkzf0/Zj0ITMVH6c5MnY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7752,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Latin3-DrOCEKY7.woff2"
  },
  "/_build/assets/IBMPlexSans-ExtraLightItalic-Pi-C_tNhqI_.woff2": {
    "type": "font/woff2",
    "etag": '"1ec8-DfcwjKtNPPDpyjuA9qhOVUSGUMU"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7880,
    "path": "../public/_build/assets/IBMPlexSans-ExtraLightItalic-Pi-C_tNhqI_.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-BeakRmGK.woff": {
    "type": "font/woff",
    "etag": '"16bf0-g+oR4i2fIKyJzE9QoSpfrINbDpg"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 93168,
    "path": "../public/_build/assets/IBMPlexSans-Italic-BeakRmGK.woff"
  },
  "/_build/assets/IBMPlexSans-Italic-CpbUNyku.woff2": {
    "type": "font/woff2",
    "etag": '"10694-1nB6OHoh77K2wdUlElpNxOStCKs"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 67220,
    "path": "../public/_build/assets/IBMPlexSans-Italic-CpbUNyku.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-Cyrillic-cWWMnfSK.woff2": {
    "type": "font/woff2",
    "etag": '"5414-11lSxjGSgUvRlXlKnFZKDyn/Bbg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21524,
    "path": "../public/_build/assets/IBMPlexSans-Italic-Cyrillic-cWWMnfSK.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-Greek-Dxa60hH6.woff2": {
    "type": "font/woff2",
    "etag": '"23d0-FUob5s5nCf/gutGDvc2/luFTSEo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9168,
    "path": "../public/_build/assets/IBMPlexSans-Italic-Greek-Dxa60hH6.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-Latin1-D6ilVweT.woff2": {
    "type": "font/woff2",
    "etag": '"598c-QQnYh23g5FNNZvJrGVftIduHys0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22924,
    "path": "../public/_build/assets/IBMPlexSans-Italic-Latin1-D6ilVweT.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-Latin2-DZn1CBeW.woff2": {
    "type": "font/woff2",
    "etag": '"3e68-bXouXm/REEXi5A3njIidO2lROT0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15976,
    "path": "../public/_build/assets/IBMPlexSans-Italic-Latin2-DZn1CBeW.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-Latin3-yFTtv7WN.woff2": {
    "type": "font/woff2",
    "etag": '"1d9c-5pYqIOB9xn9vWfy0MSVGTg6ZEi8"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7580,
    "path": "../public/_build/assets/IBMPlexSans-Italic-Latin3-yFTtv7WN.woff2"
  },
  "/_build/assets/IBMPlexSans-Italic-Pi-COJ9AKmU.woff2": {
    "type": "font/woff2",
    "etag": '"1e28-6M/rCI7m4BLT0khJzvOBcehfzdk"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7720,
    "path": "../public/_build/assets/IBMPlexSans-Italic-Pi-COJ9AKmU.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-CKaMwcwk.woff2": {
    "type": "font/woff2",
    "etag": '"10334-hkfNxlF5X1dFccvlubyNa3LaBHw"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 66356,
    "path": "../public/_build/assets/IBMPlexSans-Light-CKaMwcwk.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-Cyrillic-BZNsP5Vs.woff2": {
    "type": "font/woff2",
    "etag": '"4fa8-pqbJH0x5+vfkYAofj1cyX4L7tKY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 20392,
    "path": "../public/_build/assets/IBMPlexSans-Light-Cyrillic-BZNsP5Vs.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-Greek-ucz2G9yt.woff2": {
    "type": "font/woff2",
    "etag": '"2354-/O5HFd9umk1A+kggGTxZOGUMbbc"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9044,
    "path": "../public/_build/assets/IBMPlexSans-Light-Greek-ucz2G9yt.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-Latin1-inJE14c2.woff2": {
    "type": "font/woff2",
    "etag": '"56e0-A04NNcslsD9hK/WCOuLqN6/chKg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22240,
    "path": "../public/_build/assets/IBMPlexSans-Light-Latin1-inJE14c2.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-Latin2-C9IfqevB.woff2": {
    "type": "font/woff2",
    "etag": '"3cb8-o79lnIBxhvycNnhXdEPuUj/Z1uo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15544,
    "path": "../public/_build/assets/IBMPlexSans-Light-Latin2-C9IfqevB.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-Latin3-Dzanp4Xn.woff2": {
    "type": "font/woff2",
    "etag": '"1c2c-YcLiARym7SsK1xWjdHn+HmJ4mHI"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7212,
    "path": "../public/_build/assets/IBMPlexSans-Light-Latin3-Dzanp4Xn.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-Pi-Wq6RJxSB.woff2": {
    "type": "font/woff2",
    "etag": '"1dc8-t7vI6P3Cokd9rI7wRFb8tF+7okM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7624,
    "path": "../public/_build/assets/IBMPlexSans-Light-Pi-Wq6RJxSB.woff2"
  },
  "/_build/assets/IBMPlexSans-Light-UxTEDXX2.woff": {
    "type": "font/woff",
    "etag": '"167c8-NgX0MgH2FhdG83j9PFKaVLiG01U"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 92104,
    "path": "../public/_build/assets/IBMPlexSans-Light-UxTEDXX2.woff"
  },
  "/_build/assets/IBMPlexSans-LightItalic-B4K1E9-r.woff2": {
    "type": "font/woff2",
    "etag": '"11584-TZX/JgDFd27hYFrYPLJXoYET6/Y"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 71044,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-B4K1E9-r.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-Cyrillic-DRI38Xs8.woff2": {
    "type": "font/woff2",
    "etag": '"5740-7RmqnpSBTNa6waYuJ3lbIMXg+Bw"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22336,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-Cyrillic-DRI38Xs8.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-Greek-B3BwZGXc.woff2": {
    "type": "font/woff2",
    "etag": '"256c-M3MPJQxyfryHC0vDCKII/Nyd9XM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9580,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-Greek-B3BwZGXc.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-Latin1-C2Ta4wwA.woff2": {
    "type": "font/woff2",
    "etag": '"5dd4-hGGiw0BsYjUu3D7QnfvKU/MPUIo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 24020,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-Latin1-C2Ta4wwA.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-Latin2-DMXpu7f7.woff2": {
    "type": "font/woff2",
    "etag": '"3f54-G0ualFBN+b+Sd1O0rElBQF6mMqg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16212,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-Latin2-DMXpu7f7.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-Latin3-CMAUmq7-.woff2": {
    "type": "font/woff2",
    "etag": '"1d5c-9si2CYyCy9gWsCh6ul0inF7h1yo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7516,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-Latin3-CMAUmq7-.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-Pi-D3y-_wTf.woff2": {
    "type": "font/woff2",
    "etag": '"1f68-za8IULvVWtVYyJsKDPb758LMlQA"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 8040,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-Pi-D3y-_wTf.woff2"
  },
  "/_build/assets/IBMPlexSans-LightItalic-u6V5ZYyj.woff": {
    "type": "font/woff",
    "etag": '"180a4-9LVzPLHASt8wBwWoEouBZj+/Fso"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 98468,
    "path": "../public/_build/assets/IBMPlexSans-LightItalic-u6V5ZYyj.woff"
  },
  "/_build/assets/IBMPlexSans-Medium-BQLKo0ot.woff2": {
    "type": "font/woff2",
    "etag": '"104b4-KokX6miOraBmz/PENOImMjAHIxg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 66740,
    "path": "../public/_build/assets/IBMPlexSans-Medium-BQLKo0ot.woff2"
  },
  "/_build/assets/IBMPlexSans-Medium-CfEIOliQ.woff": {
    "type": "font/woff",
    "etag": '"16768-qNHJpCASNzF5pHQ2MEMtB/0mmhY"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 92008,
    "path": "../public/_build/assets/IBMPlexSans-Medium-CfEIOliQ.woff"
  },
  "/_build/assets/IBMPlexSans-Medium-Cyrillic-BeQhuxaN.woff2": {
    "type": "font/woff2",
    "etag": '"5254-1WkED87P7z/REmSjOjTnfJl3/pk"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21076,
    "path": "../public/_build/assets/IBMPlexSans-Medium-Cyrillic-BeQhuxaN.woff2"
  },
  "/_build/assets/IBMPlexSans-Medium-Greek-D5pQRu7O.woff2": {
    "type": "font/woff2",
    "etag": '"2330-VfqobGTomA+TntUjBHdPZeablvk"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9008,
    "path": "../public/_build/assets/IBMPlexSans-Medium-Greek-D5pQRu7O.woff2"
  },
  "/_build/assets/IBMPlexSans-Medium-Latin1-B2CuUu4P.woff2": {
    "type": "font/woff2",
    "etag": '"55c8-SsZE9RJ5JoTg1npqkPKfPF78Gj0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21960,
    "path": "../public/_build/assets/IBMPlexSans-Medium-Latin1-B2CuUu4P.woff2"
  },
  "/_build/assets/IBMPlexSans-Medium-Latin2-2D3n_XVv.woff2": {
    "type": "font/woff2",
    "etag": '"3c0c-vP+YmPKWIkBF4udFyxUUJ8waqbM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15372,
    "path": "../public/_build/assets/IBMPlexSans-Medium-Latin2-2D3n_XVv.woff2"
  },
  "/_build/assets/IBMPlexSans-Medium-Latin3-Ckmkfk4j.woff2": {
    "type": "font/woff2",
    "etag": '"1c30-S5jYb35M8pOLZ82YBpuWNb2CNFg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7216,
    "path": "../public/_build/assets/IBMPlexSans-Medium-Latin3-Ckmkfk4j.woff2"
  },
  "/_build/assets/IBMPlexSans-Medium-Pi-ZL5WuB4_.woff2": {
    "type": "font/woff2",
    "etag": '"1e58-2ueudiRYFs4GvfTO7XtSCk4Hn9I"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7768,
    "path": "../public/_build/assets/IBMPlexSans-Medium-Pi-ZL5WuB4_.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-BD5VCBKU.woff": {
    "type": "font/woff",
    "etag": '"18000-he077/13UjR8MLHbHHcq8kja3Qc"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 98304,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-BD5VCBKU.woff"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-Cyrillic-NytfN-cA.woff2": {
    "type": "font/woff2",
    "etag": '"57fc-K1mbPz7uH2EUjmR8wMeOB5CJqHE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22524,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-Cyrillic-NytfN-cA.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-Greek-SMkEDPIz.woff2": {
    "type": "font/woff2",
    "etag": '"25ac-5sG0onWS9WczHMt27h76v2iLkn0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9644,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-Greek-SMkEDPIz.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-Latin1-BoAoMU9n.woff2": {
    "type": "font/woff2",
    "etag": '"5d70-5Nv5kgdzqhxseUMIZngVJZPUsQY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 23920,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-Latin1-BoAoMU9n.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-Latin2-CqLc1hKN.woff2": {
    "type": "font/woff2",
    "etag": '"3fd4-mqMgrJpl7vDIsIdrksSCOcVgdLE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16340,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-Latin2-CqLc1hKN.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-Latin3-CKdsQM19.woff2": {
    "type": "font/woff2",
    "etag": '"1e80-6RrMuRSibFLH/U/eKOu6Lv5VXmE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7808,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-Latin3-CKdsQM19.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-Pi-DWrPYovq.woff2": {
    "type": "font/woff2",
    "etag": '"1f40-xYdxpAiuRJyf5E7oQZOAudUmEqA"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 8e3,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-Pi-DWrPYovq.woff2"
  },
  "/_build/assets/IBMPlexSans-MediumItalic-SdO5NnXo.woff2": {
    "type": "font/woff2",
    "etag": '"11624-xuIey2Je1JQ3SBU4UwDNbL4Dads"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 71204,
    "path": "../public/_build/assets/IBMPlexSans-MediumItalic-SdO5NnXo.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-BgfvtkH4.woff": {
    "type": "font/woff",
    "etag": '"155d4-vnKMZ4IsWcyCsR7QEp4A+PWYepw"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 87508,
    "path": "../public/_build/assets/IBMPlexSans-Regular-BgfvtkH4.woff"
  },
  "/_build/assets/IBMPlexSans-Regular-BiEB_oxT.woff2": {
    "type": "font/woff2",
    "etag": '"f62c-UTDT6RF6aKKN8cXUSrTYG3VyReo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 63020,
    "path": "../public/_build/assets/IBMPlexSans-Regular-BiEB_oxT.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-Cyrillic-C5X9L19Z.woff2": {
    "type": "font/woff2",
    "etag": '"4e58-+Ipo8YM1ROQEqIbW7IjnK0OHuvQ"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 20056,
    "path": "../public/_build/assets/IBMPlexSans-Regular-Cyrillic-C5X9L19Z.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-Greek-DUFCzuy2.woff2": {
    "type": "font/woff2",
    "etag": '"2280-cZznqhuzxCL3uKz144z7f+Ec1e4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 8832,
    "path": "../public/_build/assets/IBMPlexSans-Regular-Greek-DUFCzuy2.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-Latin1-BUjEsRx4.woff2": {
    "type": "font/woff2",
    "etag": '"51f8-VgE4fDGfzlJLEqWGTtNH7PhZgR0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 20984,
    "path": "../public/_build/assets/IBMPlexSans-Regular-Latin1-BUjEsRx4.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-Latin2-DVrf9P05.woff2": {
    "type": "font/woff2",
    "etag": '"3b6c-en5p179p2cnSP3CP4Zb3dal+ch4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15212,
    "path": "../public/_build/assets/IBMPlexSans-Regular-Latin2-DVrf9P05.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-Latin3-B7f3PIUA.woff2": {
    "type": "font/woff2",
    "etag": '"1bb0-W8JUKsudWTvsUAG9UV0ZnhkVI2U"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7088,
    "path": "../public/_build/assets/IBMPlexSans-Regular-Latin3-B7f3PIUA.woff2"
  },
  "/_build/assets/IBMPlexSans-Regular-Pi-CkmElvWW.woff2": {
    "type": "font/woff2",
    "etag": '"1d4c-RKLXxTGxs7YkbCLliT47+LaLiJU"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7500,
    "path": "../public/_build/assets/IBMPlexSans-Regular-Pi-CkmElvWW.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-C_aXRDFQ.woff": {
    "type": "font/woff",
    "etag": '"16854-p7TAxcc0rxHcOoZtxJbSv0P5+uo"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 92244,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-C_aXRDFQ.woff"
  },
  "/_build/assets/IBMPlexSans-SemiBold-Cyrillic-92PWFvQi.woff2": {
    "type": "font/woff2",
    "etag": '"52a0-9B/oOGDTjX2+6lVkYacPO1y3n7I"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21152,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-Cyrillic-92PWFvQi.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-Greek-D_DqphAc.woff2": {
    "type": "font/woff2",
    "etag": '"2370-ch8z4eLGuTPNQ+ENVbt+kOCVnPY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9072,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-Greek-D_DqphAc.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-KfaJl9PC.woff2": {
    "type": "font/woff2",
    "etag": '"105f4-AQZ0d5FzooX3sYW8rWUrjHHDKzM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 67060,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-KfaJl9PC.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-Latin1-CIhZjzyK.woff2": {
    "type": "font/woff2",
    "etag": '"56f4-VKdk3Mf3Q56a3zMWrIaKnhDD0gU"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22260,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-Latin1-CIhZjzyK.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-Latin2-B0f1M9rs.woff2": {
    "type": "font/woff2",
    "etag": '"3d08-FAFbiBwKQ7A2+PbGq5o9bgLCs9g"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 15624,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-Latin2-B0f1M9rs.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-Latin3-b1rxH0LD.woff2": {
    "type": "font/woff2",
    "etag": '"1c70-WwUDbpfNV+yJe7AJzs5YpQ2hsQY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7280,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-Latin3-b1rxH0LD.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBold-Pi-CG8jxtIB.woff2": {
    "type": "font/woff2",
    "etag": '"1e90-egOYNqBJHojFbc0JSOarl++d9jA"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7824,
    "path": "../public/_build/assets/IBMPlexSans-SemiBold-Pi-CG8jxtIB.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-BKmMeV0j.woff2": {
    "type": "font/woff2",
    "etag": '"11408-874R6i729ZYKuhCsmAVVp/vEiE8"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 70664,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-BKmMeV0j.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-BdpjXg1M.woff": {
    "type": "font/woff",
    "etag": '"17d28-dFd5f2PqR6A3Rw4TodFVRfxucuc"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 97576,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-BdpjXg1M.woff"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-Cyrillic-OiGOilnu.woff2": {
    "type": "font/woff2",
    "etag": '"575c-v02NGFkr8Dk48fTHkbfY5Qerlf4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22364,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-Cyrillic-OiGOilnu.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-Greek-CmTXANYy.woff2": {
    "type": "font/woff2",
    "etag": '"2590-d/5S2PU3MgN+F3p58v6X/90rw3w"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9616,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-Greek-CmTXANYy.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-Latin1-Dar2sbTJ.woff2": {
    "type": "font/woff2",
    "etag": '"5c08-DNjnBXzUomqvQgAtCleqaLmvVW8"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 23560,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-Latin1-Dar2sbTJ.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-Latin2-COiqB-bN.woff2": {
    "type": "font/woff2",
    "etag": '"3f40-z9r4dubn56ff15bxKhvNteoB24w"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16192,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-Latin2-COiqB-bN.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-Latin3-D2LbChAr.woff2": {
    "type": "font/woff2",
    "etag": '"1d30-/8CAERiBGz0sSNtW/TFi0N+9ye4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7472,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-Latin3-D2LbChAr.woff2"
  },
  "/_build/assets/IBMPlexSans-SemiBoldItalic-Pi-BGgNlM4X.woff2": {
    "type": "font/woff2",
    "etag": '"1f14-lIdfv9VJQ3SYKwaE+nzSC7TVpV0"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7956,
    "path": "../public/_build/assets/IBMPlexSans-SemiBoldItalic-Pi-BGgNlM4X.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-Cyrillic-Bdzn5lxQ.woff2": {
    "type": "font/woff2",
    "etag": '"50dc-fAA0nyQVCaGsYEXXq/6hb2h4RVM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 20700,
    "path": "../public/_build/assets/IBMPlexSans-Text-Cyrillic-Bdzn5lxQ.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-DA1-SfD9.woff2": {
    "type": "font/woff2",
    "etag": '"102d4-Xb9BmIzEeeSfGfgctXe8euoiovk"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 66260,
    "path": "../public/_build/assets/IBMPlexSans-Text-DA1-SfD9.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-D_thM7KC.woff": {
    "type": "font/woff",
    "etag": '"16674-z7PnO6Jr0FuPSaRoNeCEq/xMUDE"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 91764,
    "path": "../public/_build/assets/IBMPlexSans-Text-D_thM7KC.woff"
  },
  "/_build/assets/IBMPlexSans-Text-Greek-CpHOAeVH.woff2": {
    "type": "font/woff2",
    "etag": '"236c-FeEZVC+8uu27M4vF/vbpUDtda7c"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9068,
    "path": "../public/_build/assets/IBMPlexSans-Text-Greek-CpHOAeVH.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-Latin1-Bom98l24.woff2": {
    "type": "font/woff2",
    "etag": '"55e0-BQxPQ1S+MFfTovqt+uZ1XdiOoi4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21984,
    "path": "../public/_build/assets/IBMPlexSans-Text-Latin1-Bom98l24.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-Latin2-Qoyk0Ljw.woff2": {
    "type": "font/woff2",
    "etag": '"3ba8-ibG/HdsQDGwm0A4/z1C9YFd6pGw"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15272,
    "path": "../public/_build/assets/IBMPlexSans-Text-Latin2-Qoyk0Ljw.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-Latin3-BgrvpmQu.woff2": {
    "type": "font/woff2",
    "etag": '"1c00-yLXYEezH8OIRLCvfOC6wXpZdlz4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7168,
    "path": "../public/_build/assets/IBMPlexSans-Text-Latin3-BgrvpmQu.woff2"
  },
  "/_build/assets/IBMPlexSans-Text-Pi-CUuJVu_H.woff2": {
    "type": "font/woff2",
    "etag": '"1e00-wp3/HNlQ25LuGlKj5RWamkS8a9g"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7680,
    "path": "../public/_build/assets/IBMPlexSans-Text-Pi-CUuJVu_H.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Bt_Hjxgk.woff2": {
    "type": "font/woff2",
    "etag": '"11580-FXwfMzNjwFtoFuAGW9ONvpHt28c"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 71040,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Bt_Hjxgk.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-CRtcZgRD.woff": {
    "type": "font/woff",
    "etag": '"17f1c-63CP4PPP1Wvy65usbSQkl2NE1rs"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 98076,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-CRtcZgRD.woff"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Cyrillic-zksgsx6b.woff2": {
    "type": "font/woff2",
    "etag": '"5734-8KIYXGnvWMu1BzlYv7/8cvmLsIs"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 22324,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Cyrillic-zksgsx6b.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Greek-Bbz10o9m.woff2": {
    "type": "font/woff2",
    "etag": '"257c-OZRJum6Go8FsZiDBbT7VFvZILWE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9596,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Greek-Bbz10o9m.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Latin1-ke3NrXyT.woff2": {
    "type": "font/woff2",
    "etag": '"5c94-ZWDtrED04WbAG1gkSI/60nX3sVo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 23700,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Latin1-ke3NrXyT.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Latin2-C45cq2gt.woff2": {
    "type": "font/woff2",
    "etag": '"3fe0-UKIWhIJbJ7kftQHOBaljg2fwKY4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16352,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Latin2-C45cq2gt.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Latin3-Bl5lbZ3r.woff2": {
    "type": "font/woff2",
    "etag": '"1e7c-ZcnGXGE3YzeM8L7MsR9j2TQxW7s"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7804,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Latin3-Bl5lbZ3r.woff2"
  },
  "/_build/assets/IBMPlexSans-TextItalic-Pi-C4hgwqMV.woff2": {
    "type": "font/woff2",
    "etag": '"1f48-+xuXydkLMpQ+cI6QVBQwB2wtCIs"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 8008,
    "path": "../public/_build/assets/IBMPlexSans-TextItalic-Pi-C4hgwqMV.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-Cyrillic-C0EDNDRq.woff2": {
    "type": "font/woff2",
    "etag": '"4b44-P0/+OvolH88MpvJziuPUuwfo/bg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 19268,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Cyrillic-C0EDNDRq.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-Dqd8GMhQ.woff": {
    "type": "font/woff",
    "etag": '"15368-yZOkpKeNH5KCsGqSBkN56GO3saY"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 86888,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Dqd8GMhQ.woff"
  },
  "/_build/assets/IBMPlexSans-Thin-Greek-BENJiFZQ.woff2": {
    "type": "font/woff2",
    "etag": '"22a8-Sg4ZgfGKbbw3yaCJPHGgm/8DLfM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 8872,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Greek-BENJiFZQ.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-Latin1-BWDDxzOK.woff2": {
    "type": "font/woff2",
    "etag": '"5388-YSkQGfOC1IUx5N1nL8lpteA+wZU"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21384,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Latin1-BWDDxzOK.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-Latin2-nJA-CuTK.woff2": {
    "type": "font/woff2",
    "etag": '"3d54-azzhAun4hTjcR/AVfRw6pH6YBkc"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15700,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Latin2-nJA-CuTK.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-Latin3-D1LooFfX.woff2": {
    "type": "font/woff2",
    "etag": '"1c10-KiCCmEm2Tqd4U8wP80tmDqjQRao"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7184,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Latin3-D1LooFfX.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-Pi-Cbvn1XSb.woff2": {
    "type": "font/woff2",
    "etag": '"1d88-suazKqd4uSLFr8T3mjtlCNUHzwo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7560,
    "path": "../public/_build/assets/IBMPlexSans-Thin-Pi-Cbvn1XSb.woff2"
  },
  "/_build/assets/IBMPlexSans-Thin-m_0x0Ry7.woff2": {
    "type": "font/woff2",
    "etag": '"f29c-/BrHyWQWD3oLKa9uEQtiQfz4w8I"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 62108,
    "path": "../public/_build/assets/IBMPlexSans-Thin-m_0x0Ry7.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-CyE9-EZ2.woff": {
    "type": "font/woff",
    "etag": '"16d78-9WHBaHvhiz/g1pwZL8iknVM9nH0"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 93560,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-CyE9-EZ2.woff"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-Cyrillic-xcLeNpkI.woff2": {
    "type": "font/woff2",
    "etag": '"5048-C767nY+FFvpSEk/C0offNlsr6hE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 20552,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-Cyrillic-xcLeNpkI.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-D-4ro89E.woff2": {
    "type": "font/woff2",
    "etag": '"10554-66grFiOLoSpl6/J2cjkIMYfnNuw"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 66900,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-D-4ro89E.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-Greek-DN7MoFnP.woff2": {
    "type": "font/woff2",
    "etag": '"2518-sPzaDdAjlZywUDnouHX3WS1lgug"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 9496,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-Greek-DN7MoFnP.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-Latin1-ByXee3Kb.woff2": {
    "type": "font/woff2",
    "etag": '"5b9c-XK4SjiHHXCKy+nSH2oBN627mRmM"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 23452,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-Latin1-ByXee3Kb.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-Latin2-BnKihxbP.woff2": {
    "type": "font/woff2",
    "etag": '"40a4-lW0HvnXvjdw7PtLtVaTxoStA4dg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16548,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-Latin2-BnKihxbP.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-Latin3-DeVKQoCP.woff2": {
    "type": "font/woff2",
    "etag": '"1dfc-MI52rrw6sKia4g/HrxBIn/FuuSc"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7676,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-Latin3-DeVKQoCP.woff2"
  },
  "/_build/assets/IBMPlexSans-ThinItalic-Pi-QCU9nnN-.woff2": {
    "type": "font/woff2",
    "etag": '"1eb8-lxe0xgA+t7xnxp/3M9ePk3kvTxU"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7864,
    "path": "../public/_build/assets/IBMPlexSans-ThinItalic-Pi-QCU9nnN-.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Bold-DP_E0jdd.woff2": {
    "type": "font/woff2",
    "etag": '"1203c-6CJofXittfMA79fql0Zj0bOZUss"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 73788,
    "path": "../public/_build/assets/IBMPlexSansArabic-Bold-DP_E0jdd.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Bold-DnFynqBz.woff": {
    "type": "font/woff",
    "etag": '"19790-zgY78aETQ4yA93TQCwVJtegYyMM"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 104336,
    "path": "../public/_build/assets/IBMPlexSansArabic-Bold-DnFynqBz.woff"
  },
  "/_build/assets/IBMPlexSansArabic-ExtraLight-CdAgTR-0.woff": {
    "type": "font/woff",
    "etag": '"1a444-w3QF5dushXh3n5hZKNaAbogLoO8"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 107588,
    "path": "../public/_build/assets/IBMPlexSansArabic-ExtraLight-CdAgTR-0.woff"
  },
  "/_build/assets/IBMPlexSansArabic-ExtraLight-D3mzdSTl.woff2": {
    "type": "font/woff2",
    "etag": '"129b8-kih8dYY3RNKIBd7VoDeqcvzlGkc"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 76216,
    "path": "../public/_build/assets/IBMPlexSansArabic-ExtraLight-D3mzdSTl.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Light-A56g9QB4.woff2": {
    "type": "font/woff2",
    "etag": '"1264c-rilbqiBOkf7Rfb9KIy7qexcG6iE"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 75340,
    "path": "../public/_build/assets/IBMPlexSansArabic-Light-A56g9QB4.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Light-BzSl5HxT.woff": {
    "type": "font/woff",
    "etag": '"19ef0-uOoZuZmzzxQQF0AuirycGls4hEI"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 106224,
    "path": "../public/_build/assets/IBMPlexSansArabic-Light-BzSl5HxT.woff"
  },
  "/_build/assets/IBMPlexSansArabic-Medium-CRRMh-dh.woff2": {
    "type": "font/woff2",
    "etag": '"128a0-af12Gp3wA7X6PlH7pFhqPG9/Tg0"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 75936,
    "path": "../public/_build/assets/IBMPlexSansArabic-Medium-CRRMh-dh.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Medium-CwvHBWu6.woff": {
    "type": "font/woff",
    "etag": '"19fb8-H+3myrVfDCzR0VLGwqrB1COlGPY"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 106424,
    "path": "../public/_build/assets/IBMPlexSansArabic-Medium-CwvHBWu6.woff"
  },
  "/_build/assets/IBMPlexSansArabic-Regular-B2a76lLF.woff2": {
    "type": "font/woff2",
    "etag": '"118e0-XtcVAHRAknB7VftEF2QLAmIaoI8"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 71904,
    "path": "../public/_build/assets/IBMPlexSansArabic-Regular-B2a76lLF.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Regular-Ua_R_TKz.woff": {
    "type": "font/woff",
    "etag": '"18e24-cLu55sR8tOK9iNI+1clcStCvPa0"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 101924,
    "path": "../public/_build/assets/IBMPlexSansArabic-Regular-Ua_R_TKz.woff"
  },
  "/_build/assets/IBMPlexSansArabic-SemiBold-Ekh58eoQ.woff": {
    "type": "font/woff",
    "etag": '"1a158-K2sfVVGm9IfeUx8P8M+iWHpC1nM"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 106840,
    "path": "../public/_build/assets/IBMPlexSansArabic-SemiBold-Ekh58eoQ.woff"
  },
  "/_build/assets/IBMPlexSansArabic-SemiBold-FtXILkUg.woff2": {
    "type": "font/woff2",
    "etag": '"12a78-0ZWwOqcssswZ9M5pieeMm/lUrfU"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 76408,
    "path": "../public/_build/assets/IBMPlexSansArabic-SemiBold-FtXILkUg.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Text-C0wE-R-y.woff": {
    "type": "font/woff",
    "etag": '"1a460-ybah4OjYiXuPdks+dphvW1XCSbg"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 107616,
    "path": "../public/_build/assets/IBMPlexSansArabic-Text-C0wE-R-y.woff"
  },
  "/_build/assets/IBMPlexSansArabic-Text-Drwi0pj6.woff2": {
    "type": "font/woff2",
    "etag": '"12b78-k8B645YYue2N1TpNCAki8kFrn00"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 76664,
    "path": "../public/_build/assets/IBMPlexSansArabic-Text-Drwi0pj6.woff2"
  },
  "/_build/assets/IBMPlexSansArabic-Thin-Cpw-285N.woff": {
    "type": "font/woff",
    "etag": '"1986c-jI5ZzozH8qtHvwdkT28F+svOmTI"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 104556,
    "path": "../public/_build/assets/IBMPlexSansArabic-Thin-Cpw-285N.woff"
  },
  "/_build/assets/IBMPlexSansArabic-Thin-Dtj328w1.woff2": {
    "type": "font/woff2",
    "etag": '"11ed0-q/x2YKZMfKHD+unpXf//5oy1wXA"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 73424,
    "path": "../public/_build/assets/IBMPlexSansArabic-Thin-Dtj328w1.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Bold-BTKwCA0-.woff": {
    "type": "font/woff",
    "etag": '"c6ec-SdiS6QccPhsMGFLxRQH7/MtfiqI"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 50924,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Bold-BTKwCA0-.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-Bold-CbJiWeiF.woff2": {
    "type": "font/woff2",
    "etag": '"8fc0-BE9qHnPPqEbOKbP0pTW9K/t7G8w"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 36800,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Bold-CbJiWeiF.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Bold-Latin1--Xqv4fQO.woff2": {
    "type": "font/woff2",
    "etag": '"4da8-xwimRYhq8avhbCk+ySOSXnsGPvw"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 19880,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Bold-Latin1--Xqv4fQO.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Bold-Latin2-BEx3UvVU.woff2": {
    "type": "font/woff2",
    "etag": '"3c44-9Tw27vln11s/cqLQ3Z+b2nlBluk"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15428,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Bold-Latin2-BEx3UvVU.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Bold-Latin3-BHV_YNUL.woff2": {
    "type": "font/woff2",
    "etag": '"1ca4-+MpbLW8vC8s11SozTorleT7gRII"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7332,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Bold-Latin3-BHV_YNUL.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Bold-Pi-Bc9xpNqG.woff2": {
    "type": "font/woff2",
    "etag": '"1b00-j0prouVf3X7SBEawUrf4MMV8WLE"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 6912,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Bold-Pi-Bc9xpNqG.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-BoldItalic-BS8cH8p9.woff2": {
    "type": "font/woff2",
    "etag": '"9854-2j0624kbPI90Kkq1vBFY4S6sBic"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 38996,
    "path": "../public/_build/assets/IBMPlexSansCondensed-BoldItalic-BS8cH8p9.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-BoldItalic-DU4AOWOy.woff": {
    "type": "font/woff",
    "etag": '"d360-Q4osa8PLzkjjBxjPVKgujVRTGD8"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 54112,
    "path": "../public/_build/assets/IBMPlexSansCondensed-BoldItalic-DU4AOWOy.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-BoldItalic-Latin1-e3P2Glwv.woff2": {
    "type": "font/woff2",
    "etag": '"5450-yXnblJLw4q82bRzjuTmc6Lz/NnI"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21584,
    "path": "../public/_build/assets/IBMPlexSansCondensed-BoldItalic-Latin1-e3P2Glwv.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-BoldItalic-Latin2-DiEpYYQ0.woff2": {
    "type": "font/woff2",
    "etag": '"3f88-S7yYes7IGeCBWGFuQgmLPfV7B7U"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 16264,
    "path": "../public/_build/assets/IBMPlexSansCondensed-BoldItalic-Latin2-DiEpYYQ0.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-BoldItalic-Latin3-BUlPEA8T.woff2": {
    "type": "font/woff2",
    "etag": '"1db8-xb5o7xTfeDUmXO+iKakpyTlBTlQ"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7608,
    "path": "../public/_build/assets/IBMPlexSansCondensed-BoldItalic-Latin3-BUlPEA8T.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-BoldItalic-Pi-CkUpjJQE.woff2": {
    "type": "font/woff2",
    "etag": '"1ca8-Czdqpi+HsVa3L+nRLPn5M833lm4"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7336,
    "path": "../public/_build/assets/IBMPlexSansCondensed-BoldItalic-Pi-CkUpjJQE.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLight-0KBmk3OD.woff2": {
    "type": "font/woff2",
    "etag": '"9544-12ETbUNwRk9K3vUxucQHwFJUGUY"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 38212,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLight-0KBmk3OD.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLight-Latin1-CtTuZnOH.woff2": {
    "type": "font/woff2",
    "etag": '"52f4-KrSj5tz4d4v35MAqpwF0I3V78ps"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 21236,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLight-Latin1-CtTuZnOH.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLight-Latin2-CGER2tKz.woff2": {
    "type": "font/woff2",
    "etag": '"3d70-/AZpSpsQkeu4aA1i9pP97BV77Zo"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 15728,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLight-Latin2-CGER2tKz.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLight-Latin3-DnpY1-KB.woff2": {
    "type": "font/woff2",
    "etag": '"1c34-ferorfcb/86rPOWnMezmZXYmALg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7220,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLight-Latin3-DnpY1-KB.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLight-Pi-B9yAkvhf.woff2": {
    "type": "font/woff2",
    "etag": '"1b1c-V0dqeEBBcb3i7M0kNXnAibvUzKg"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 6940,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLight-Pi-B9yAkvhf.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLight-ZX_keSaV.woff": {
    "type": "font/woff",
    "etag": '"cf08-K11+HCroNuYyJULhx0ecFauYJv8"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 53e3,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLight-ZX_keSaV.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-BRKkjDm8.woff2": {
    "type": "font/woff2",
    "etag": '"9ca8-T/7T7JsFMQR+b/jVDWua/kx1w/M"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 40104,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-BRKkjDm8.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-CjoBrjxp.woff": {
    "type": "font/woff",
    "etag": '"dc44-oSKtxtK3S9j8eY2Pw46pX30CaQE"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 56388,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-CjoBrjxp.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Latin1-D7x1T0es.woff2": {
    "type": "font/woff2",
    "etag": '"5824-UvrNHmKQIngs/XAuKYH4EO8hhrk"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 22564,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Latin1-D7x1T0es.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Latin2-C6pvYulF.woff2": {
    "type": "font/woff2",
    "etag": '"4028-9bgTyHWwbKRQKRbQa96JaElq4zk"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 16424,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Latin2-C6pvYulF.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Latin3-gdIP8DLd.woff2": {
    "type": "font/woff2",
    "etag": '"1d5c-+HSX1tHC7B6jblJl5ZKfeMMTuD4"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 7516,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Latin3-gdIP8DLd.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Pi-4mcWML0v.woff2": {
    "type": "font/woff2",
    "etag": '"1c6c-igRICbiyAnRYtgC/vWebfDktRNI"',
    "mtime": "2026-12-26T05:59:56.451Z",
    "size": 7276,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ExtraLightItalic-Pi-4mcWML0v.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Italic-CSTA4a6J.woff2": {
    "type": "font/woff2",
    "etag": '"987c-yc1HGOGMq0Oocel+3xO4CridzoQ"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 39036,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Italic-CSTA4a6J.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Italic-Fu4gsgsa.woff": {
    "type": "font/woff",
    "etag": '"d50c-RbtPDpUb/vlwPH4SmYah+1V7YrU"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 54540,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Italic-Fu4gsgsa.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-Italic-Latin1-DMsUWFFH.woff2": {
    "type": "font/woff2",
    "etag": '"55d4-/TJtQx3K9kysY9nPwsGpxpxEcio"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 21972,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Italic-Latin1-DMsUWFFH.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Italic-Latin2-BukTeJhg.woff2": {
    "type": "font/woff2",
    "etag": '"3e2c-+eWkFq9Zl808lCusl1Eiri3vOMA"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15916,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Italic-Latin2-BukTeJhg.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Italic-Latin3-vTQkl3q9.woff2": {
    "type": "font/woff2",
    "etag": '"1ca0-zUGdIbxId4m9X3iXhqJm+1hi7dI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7328,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Italic-Latin3-vTQkl3q9.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Italic-Pi-BzEcjFfy.woff2": {
    "type": "font/woff2",
    "etag": '"1c6c-8bkhy0tLupqm6SDEedZ/AjjV61s"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7276,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Italic-Pi-BzEcjFfy.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Light-BBD-l6Sd.woff": {
    "type": "font/woff",
    "etag": '"cb28-50pUBDu+EZQAY5KiVwt/pUV8ACo"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 52008,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Light-BBD-l6Sd.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-Light-Bycjw5-0.woff2": {
    "type": "font/woff2",
    "etag": '"9188-LzI7w7C/KC6GzcmUgdA4ny4bV9k"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 37256,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Light-Bycjw5-0.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Light-Latin1-BF_I4wJg.woff2": {
    "type": "font/woff2",
    "etag": '"5074-Jq9ZTaB6pucHt9Flj/Y6yhcRuSU"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 20596,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Light-Latin1-BF_I4wJg.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Light-Latin2-CzVkcmJN.woff2": {
    "type": "font/woff2",
    "etag": '"3c68-wjZyuEXnxahCGHNEopPYYQX9xOI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15464,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Light-Latin2-CzVkcmJN.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Light-Latin3-BAS6i9mX.woff2": {
    "type": "font/woff2",
    "etag": '"1b38-zvIr8RD5H0xbmRtkNwGvz+k/OGU"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6968,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Light-Latin3-BAS6i9mX.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Light-Pi-BD3v15jB.woff2": {
    "type": "font/woff2",
    "etag": '"1b04-+nKNoUHfg5o7VLaHZ3YX5qPuGKw"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6916,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Light-Pi-BD3v15jB.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-LightItalic-D-UpxGH3.woff": {
    "type": "font/woff",
    "etag": '"d89c-2bV21UZ5nAltyERhQWotgxM26Cc"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 55452,
    "path": "../public/_build/assets/IBMPlexSansCondensed-LightItalic-D-UpxGH3.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-LightItalic-DsZoy_NE.woff2": {
    "type": "font/woff2",
    "etag": '"9a80-oi+RdlovAoogFSglSw6tKZ5+yk0"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 39552,
    "path": "../public/_build/assets/IBMPlexSansCondensed-LightItalic-DsZoy_NE.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-LightItalic-Latin1-Bsz8mpPv.woff2": {
    "type": "font/woff2",
    "etag": '"56c8-/34iMs9OVcmAZ60P0IsypHoxqao"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 22216,
    "path": "../public/_build/assets/IBMPlexSansCondensed-LightItalic-Latin1-Bsz8mpPv.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-LightItalic-Latin2-Bkchqw73.woff2": {
    "type": "font/woff2",
    "etag": '"3ed0-Y8i8X9/ye3FXGHD1HsBW0CDF8ug"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 16080,
    "path": "../public/_build/assets/IBMPlexSansCondensed-LightItalic-Latin2-Bkchqw73.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-LightItalic-Latin3-D0jb7Eur.woff2": {
    "type": "font/woff2",
    "etag": '"1c50-o1proIitHuMGNu1BAs3+T6dOoNY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7248,
    "path": "../public/_build/assets/IBMPlexSansCondensed-LightItalic-Latin3-D0jb7Eur.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-LightItalic-Pi-Rqa6krHh.woff2": {
    "type": "font/woff2",
    "etag": '"1c80-vNI6Nl6eNCbal0Hz+ImNgfdJv1E"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7296,
    "path": "../public/_build/assets/IBMPlexSansCondensed-LightItalic-Pi-Rqa6krHh.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Medium-DZDz2-iL.woff2": {
    "type": "font/woff2",
    "etag": '"91c4-sIYJY3awkaZbR5M/UfoHdcYcMNg"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 37316,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Medium-DZDz2-iL.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Medium-Latin1-C6NLzbCA.woff2": {
    "type": "font/woff2",
    "etag": '"5090-UntGpXbhhXZuJTzQnFOeqfPjhFA"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 20624,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Medium-Latin1-C6NLzbCA.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Medium-Latin2-DVFm41MH.woff2": {
    "type": "font/woff2",
    "etag": '"3bfc-t3Wb2Cgh5tRycqdTwNHXKfaSQL4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15356,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Medium-Latin2-DVFm41MH.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Medium-Latin3-DJGeNOIW.woff2": {
    "type": "font/woff2",
    "etag": '"1bc0-Emh4Z0qPZLH485mqa5w2VXm7eQ0"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7104,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Medium-Latin3-DJGeNOIW.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Medium-Pi-1wPgA4Gl.woff2": {
    "type": "font/woff2",
    "etag": '"1ae4-t489kA9DOSpL4GtuRTtROxr2aOk"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6884,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Medium-Pi-1wPgA4Gl.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Medium-gCDg9ZsS.woff": {
    "type": "font/woff",
    "etag": '"cacc-bkNXywsZYsaplqgnV5aduPQMRNk"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 51916,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Medium-gCDg9ZsS.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-MediumItalic-Bz7rdRyK.woff2": {
    "type": "font/woff2",
    "etag": '"9d5c-cRavqfqTY9zd1X5aB5SuK6ISD2w"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 40284,
    "path": "../public/_build/assets/IBMPlexSansCondensed-MediumItalic-Bz7rdRyK.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-MediumItalic-DB6Lnzg3.woff": {
    "type": "font/woff",
    "etag": '"daa0-s+1fUlc+CqlSLw83X3Xsk9JRP4A"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 55968,
    "path": "../public/_build/assets/IBMPlexSansCondensed-MediumItalic-DB6Lnzg3.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-MediumItalic-Latin1-DOTWS4cD.woff2": {
    "type": "font/woff2",
    "etag": '"57d0-rUzzWW3p8EBZv4/7QaEOvLbCtPE"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 22480,
    "path": "../public/_build/assets/IBMPlexSansCondensed-MediumItalic-Latin1-DOTWS4cD.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-MediumItalic-Latin2-BZoph0ya.woff2": {
    "type": "font/woff2",
    "etag": '"40b8-bUs9d6QSG/0rHUeAyWNrkTfQFPI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 16568,
    "path": "../public/_build/assets/IBMPlexSansCondensed-MediumItalic-Latin2-BZoph0ya.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-MediumItalic-Latin3-CWpLE7rR.woff2": {
    "type": "font/woff2",
    "etag": '"1d7c-RIORlMYy+fG1JrffserY6G40NMI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7548,
    "path": "../public/_build/assets/IBMPlexSansCondensed-MediumItalic-Latin3-CWpLE7rR.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-MediumItalic-Pi-Br6ELsoD.woff2": {
    "type": "font/woff2",
    "etag": '"1c68-yOGrGqX7lc8VCC/M6quvTg7y8Us"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7272,
    "path": "../public/_build/assets/IBMPlexSansCondensed-MediumItalic-Pi-Br6ELsoD.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Regular-CNjkQu2k.woff2": {
    "type": "font/woff2",
    "etag": '"8e78-7U5hCO+h91D+hhRrszD90ZDP0dw"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 36472,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Regular-CNjkQu2k.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Regular-Latin1-B77sa_zc.woff2": {
    "type": "font/woff2",
    "etag": '"4f4c-vEjNqFE6iQ4WaANzrsjjqr+5s1g"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 20300,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Regular-Latin1-B77sa_zc.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Regular-Latin2-DP7FLmli.woff2": {
    "type": "font/woff2",
    "etag": '"3a68-5gRYOu/rOz7e8kCRxyAnObCsapI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 14952,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Regular-Latin2-DP7FLmli.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Regular-Latin3-CBmPb8Ks.woff2": {
    "type": "font/woff2",
    "etag": '"1af8-c3MWGBZYBevpLrKSiiwKVSmXgPg"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6904,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Regular-Latin3-CBmPb8Ks.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Regular-Pi-V2X5FrWl.woff2": {
    "type": "font/woff2",
    "etag": '"1b74-Ior9ms7rRUkwMVEbj7lzQHqbXHY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7028,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Regular-Pi-V2X5FrWl.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Regular-cO5t4t6-.woff": {
    "type": "font/woff",
    "etag": '"c720-tNp7YaZRh7d+SqfIzb+6AoADIb4"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 50976,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Regular-cO5t4t6-.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBold-DSUmJT5b.woff": {
    "type": "font/woff",
    "etag": '"caf4-P4IHb2kL2DfvIFExjONRFeDiHks"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 51956,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBold-DSUmJT5b.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBold-EL3iN54-.woff2": {
    "type": "font/woff2",
    "etag": '"922c-MoOCapzV1HEr06Wa9bZBwPVyHRU"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 37420,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBold-EL3iN54-.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBold-Latin1-D8nads-k.woff2": {
    "type": "font/woff2",
    "etag": '"5040-eW8b4nxiBHnm9cq2vgqmBDf4Fwc"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 20544,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBold-Latin1-D8nads-k.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBold-Latin2-D778NZf9.woff2": {
    "type": "font/woff2",
    "etag": '"3c04-oQ+mS3huwTq45LTPaKk4J/VBZHU"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15364,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBold-Latin2-D778NZf9.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBold-Latin3-B48pCLCe.woff2": {
    "type": "font/woff2",
    "etag": '"1c60-LHau1QdbPjKbB+uPODgH4l1EKd4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7264,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBold-Latin3-B48pCLCe.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBold-Pi-CjzNdny5.woff2": {
    "type": "font/woff2",
    "etag": '"1b08-UsE3HYFmUvcuKGsVmSownyuuEUg"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6920,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBold-Pi-CjzNdny5.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-C2FVy8Nm.woff": {
    "type": "font/woff",
    "etag": '"da4c-gqoOQSW5iWONY8ZZt2PL25zIJ30"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 55884,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-C2FVy8Nm.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-CP8coaPO.woff2": {
    "type": "font/woff2",
    "etag": '"9d7c-m2REH2L3vxvUdChA39fG2Nq/aZ8"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 40316,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-CP8coaPO.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Latin1-CUO-yLrt.woff2": {
    "type": "font/woff2",
    "etag": '"57e0-0NR2hrdjfUmKVKnxFUy59jbV3f4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 22496,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Latin1-CUO-yLrt.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Latin2-BZkkGEwb.woff2": {
    "type": "font/woff2",
    "etag": '"3fb4-OP1aTkXVC9NCko2+MOKdtxS2JAI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 16308,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Latin2-BZkkGEwb.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Latin3-B8nTI2uv.woff2": {
    "type": "font/woff2",
    "etag": '"1e08-ZB+j81t5qD1TDRByohG8PQ9TZh4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7688,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Latin3-B8nTI2uv.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Pi-DWstjdz6.woff2": {
    "type": "font/woff2",
    "etag": '"1cac-2NDHvqYv/QQesXVvDIsbDh+zAcU"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7340,
    "path": "../public/_build/assets/IBMPlexSansCondensed-SemiBoldItalic-Pi-DWstjdz6.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Text-CyYJ4o5A.woff2": {
    "type": "font/woff2",
    "etag": '"911c-nuDJYoMKCHA016W/yurVF2x+Ofs"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 37148,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Text-CyYJ4o5A.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Text-DJF6WG9I.woff": {
    "type": "font/woff",
    "etag": '"ca10-HGdW/eRfIOj66taXL6QinOVyULo"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 51728,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Text-DJF6WG9I.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-Text-Latin1-Cf2Z_Cit.woff2": {
    "type": "font/woff2",
    "etag": '"502c-qX/D79/+o5vPNAAbZ6OYxUm4wTE"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 20524,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Text-Latin1-Cf2Z_Cit.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Text-Latin2-CoP-i1wr.woff2": {
    "type": "font/woff2",
    "etag": '"3b9c-NDa6w4FaYOXyL6MW77+QqwKqQnQ"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15260,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Text-Latin2-CoP-i1wr.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Text-Latin3-DjnoYDbQ.woff2": {
    "type": "font/woff2",
    "etag": '"1b2c-6TMAGiie2tip5b+akAWlMxHRytU"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6956,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Text-Latin3-DjnoYDbQ.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Text-Pi-DRMV8iiG.woff2": {
    "type": "font/woff2",
    "etag": '"1af4-Fj28eZqqFIUGacuJu3v8Ivmf+OA"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6900,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Text-Pi-DRMV8iiG.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-TextItalic-BTWX_-wH.woff": {
    "type": "font/woff",
    "etag": '"d85c-5Qj61CtBgcAX0ui+5zDunkfLKU8"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 55388,
    "path": "../public/_build/assets/IBMPlexSansCondensed-TextItalic-BTWX_-wH.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-TextItalic-BZcfH9F4.woff2": {
    "type": "font/woff2",
    "etag": '"9b78-NSuGS1N/siei5tCvciIuvt6qKh4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 39800,
    "path": "../public/_build/assets/IBMPlexSansCondensed-TextItalic-BZcfH9F4.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-TextItalic-Latin1-B9QfiWSy.woff2": {
    "type": "font/woff2",
    "etag": '"5768-Hnk51nstNGJAk8Q+Hdv9L30hD7o"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 22376,
    "path": "../public/_build/assets/IBMPlexSansCondensed-TextItalic-Latin1-B9QfiWSy.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-TextItalic-Latin2-CLHt4kgg.woff2": {
    "type": "font/woff2",
    "etag": '"3f84-hiIYgrGGP1LPZYqER7I9WBWdnvo"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 16260,
    "path": "../public/_build/assets/IBMPlexSansCondensed-TextItalic-Latin2-CLHt4kgg.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-TextItalic-Latin3-Pzs4mE-U.woff2": {
    "type": "font/woff2",
    "etag": '"1cac-Q+P+MqEoDEgZtCTLnRbumDeCshY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7340,
    "path": "../public/_build/assets/IBMPlexSansCondensed-TextItalic-Latin3-Pzs4mE-U.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-TextItalic-Pi-9JKlhfsH.woff2": {
    "type": "font/woff2",
    "etag": '"1c48-jgdoBIqHaDi9SpSGK5zHlv2loaw"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7240,
    "path": "../public/_build/assets/IBMPlexSansCondensed-TextItalic-Pi-9JKlhfsH.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Thin-CKizqJ2w.woff2": {
    "type": "font/woff2",
    "etag": '"90b0-nxWb+DQahUlBTPcUnEIOMvYh/ro"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 37040,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Thin-CKizqJ2w.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Thin-D5m-Tvd_.woff": {
    "type": "font/woff",
    "etag": '"c908-tHP+a6/BYYZpC7pBt3MQ4ejiYJI"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 51464,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Thin-D5m-Tvd_.woff"
  },
  "/_build/assets/IBMPlexSansCondensed-Thin-Latin1-DWiDAbyk.woff2": {
    "type": "font/woff2",
    "etag": '"4f3c-077tkE00LvsTaN9p+SKZcwpcwsA"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 20284,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Thin-Latin1-DWiDAbyk.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Thin-Latin2-DDT46vbs.woff2": {
    "type": "font/woff2",
    "etag": '"3cf4-zyqzFZFn+obI+5R+v8uIp5oM2Sc"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 15604,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Thin-Latin2-DDT46vbs.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Thin-Latin3-Cj67wzkc.woff2": {
    "type": "font/woff2",
    "etag": '"1bc0-ZRta32F5N/mhzdlVfPDyvkoGlUI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7104,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Thin-Latin3-Cj67wzkc.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-Thin-Pi-TLv2xkoV.woff2": {
    "type": "font/woff2",
    "etag": '"1b40-mPVHYAoUE8TvXymLGj/x79TSZ8Q"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 6976,
    "path": "../public/_build/assets/IBMPlexSansCondensed-Thin-Pi-TLv2xkoV.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ThinItalic-Cn4QNfKa.woff2": {
    "type": "font/woff2",
    "etag": '"9a08-MkVqL4duOCRuUknhrHu9TMLi/cY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 39432,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ThinItalic-Cn4QNfKa.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ThinItalic-Latin1-BgiPxFIF.woff2": {
    "type": "font/woff2",
    "etag": '"572c-KYa1veCCpqjjODpRQAbeb6zXmcE"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 22316,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ThinItalic-Latin1-BgiPxFIF.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ThinItalic-Latin2-CEvyTIlv.woff2": {
    "type": "font/woff2",
    "etag": '"4048-pz7DFjpM7Brv6y6YzQUqLm0g+Mc"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 16456,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ThinItalic-Latin2-CEvyTIlv.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ThinItalic-Latin3-Bgl1C6aW.woff2": {
    "type": "font/woff2",
    "etag": '"1d10-XvmfTfrlLos809fnZMBX1QohvME"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7440,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ThinItalic-Latin3-Bgl1C6aW.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ThinItalic-Pi-p_Fu9zby.woff2": {
    "type": "font/woff2",
    "etag": '"1c94-J1j6Dm8jSKDDSl84yk2f0bU0WCs"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 7316,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ThinItalic-Pi-p_Fu9zby.woff2"
  },
  "/_build/assets/IBMPlexSansCondensed-ThinItalic-zYLlWi3r.woff": {
    "type": "font/woff",
    "etag": '"d8c8-EotW8QB2cdlLaxhXnwrd6Sgpr+A"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 55496,
    "path": "../public/_build/assets/IBMPlexSansCondensed-ThinItalic-zYLlWi3r.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-Bold-B8bIma_g.woff2": {
    "type": "font/woff2",
    "etag": '"189a8-jVdZ6fKDtqGu9/VyfNEAC19JoZY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 100776,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Bold-B8bIma_g.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-Bold-G0fX6kfn.woff": {
    "type": "font/woff",
    "etag": '"229e0-09rgYBkS2Kj8TS3srW+Qi0CGkDg"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 141792,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Bold-G0fX6kfn.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-ExtraLight-CEyKCy5C.woff": {
    "type": "font/woff",
    "etag": '"27578-natNyYkIkrLL6Q7PfXV09qsiAyo"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 161144,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-ExtraLight-CEyKCy5C.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-ExtraLight-CPw5BrYo.woff2": {
    "type": "font/woff2",
    "etag": '"1b738-HZBRqVKXbZ4ZyQzlDyMUFnnEwDo"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 112440,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-ExtraLight-CPw5BrYo.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-Light-BmOKO4HG.woff2": {
    "type": "font/woff2",
    "etag": '"1b560-lM7hDkzD0nc81K/eA1F154NVJjg"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 111968,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Light-BmOKO4HG.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-Light-qgo63jTN.woff": {
    "type": "font/woff",
    "etag": '"271e4-w9e+z4zhPNcTS+EHlnr0SQ/gzBI"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 160228,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Light-qgo63jTN.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-Medium-BMl0HqLZ.woff": {
    "type": "font/woff",
    "etag": '"24af0-cHQI9Cgq2rPIvmYMTFQGmj83/qM"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 150256,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Medium-BMl0HqLZ.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-Medium-BTnYcvIB.woff2": {
    "type": "font/woff2",
    "etag": '"1a254-zYO2ivn01ZnPNoZ2HngsN7+veuk"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 107092,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Medium-BTnYcvIB.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-Regular-CABJY5mC.woff2": {
    "type": "font/woff2",
    "etag": '"195e4-7iNnFCZLZH8v++7xPaKLzM3Gi8o"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 103908,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Regular-CABJY5mC.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-Regular-Cd3n5C_M.woff": {
    "type": "font/woff",
    "etag": '"2490c-ghRBIIT8yk2GU4kojzJa2yEvv0s"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 149772,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Regular-Cd3n5C_M.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-SemiBold-BTM3WLVK.woff2": {
    "type": "font/woff2",
    "etag": '"1a33c-iH7Md9LLqFoZkUAsiYP/nZJfvHE"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 107324,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-SemiBold-BTM3WLVK.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-SemiBold-pWOM66WJ.woff": {
    "type": "font/woff",
    "etag": '"24abc-xnrxTrWfXPT3GcQBvLuL64NoLLo"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 150204,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-SemiBold-pWOM66WJ.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-Text-DR2ABHVi.woff2": {
    "type": "font/woff2",
    "etag": '"1ac58-YaQOHBus/caph5OUZO1cSr7yiQQ"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 109656,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Text-DR2ABHVi.woff2"
  },
  "/_build/assets/IBMPlexSansDevanagari-Text-Q37p1UlC.woff": {
    "type": "font/woff",
    "etag": '"25c10-KcphShvi7+JGlsiXfYQOqZVX3GI"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 154640,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Text-Q37p1UlC.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-Thin-BI0kTEUu.woff": {
    "type": "font/woff",
    "etag": '"25398-owSaEqblJN5TyNpW40LP9fN9koU"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 152472,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Thin-BI0kTEUu.woff"
  },
  "/_build/assets/IBMPlexSansDevanagari-Thin-DblNrSGl.woff2": {
    "type": "font/woff2",
    "etag": '"19b98-kMjHSa36uaVhWNGY1K/2TLzciB0"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 105368,
    "path": "../public/_build/assets/IBMPlexSansDevanagari-Thin-DblNrSGl.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-Bold-BsFGii-3.woff": {
    "type": "font/woff",
    "etag": '"b1c4-q0d8gF2nRA0ECrFpD5CcFouQCFQ"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 45508,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Bold-BsFGii-3.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-Bold-CzXqq3Wx.woff2": {
    "type": "font/woff2",
    "etag": '"83e0-8RCbRAE8KTcv2guzG+94wrtc6bY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 33760,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Bold-CzXqq3Wx.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-ExtraLight-BIjZl6nM.woff": {
    "type": "font/woff",
    "etag": '"bcb0-m18QiBjPvFFn79cUSfMzb4h4RUc"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 48304,
    "path": "../public/_build/assets/IBMPlexSansHebrew-ExtraLight-BIjZl6nM.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-ExtraLight-NZmBYzg2.woff2": {
    "type": "font/woff2",
    "etag": '"8a38-0jqjA59bahGHzAB77AAko6fPAe4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 35384,
    "path": "../public/_build/assets/IBMPlexSansHebrew-ExtraLight-NZmBYzg2.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-Light-BK_qQrR4.woff": {
    "type": "font/woff",
    "etag": '"ba00-Io3QRHCOeBG7Xf0ln9YYBKUFv/I"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 47616,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Light-BK_qQrR4.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-Light-Xhy12JAS.woff2": {
    "type": "font/woff2",
    "etag": '"887c-FCytTp4mFqOi03oqd3cKgLSUvWA"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 34940,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Light-Xhy12JAS.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-Medium-CHCYpIGj.woff2": {
    "type": "font/woff2",
    "etag": '"8840-aNRDaHnn9lT7K4HEHD0vdl4NNF4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 34880,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Medium-CHCYpIGj.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-Medium-hAf6MIOQ.woff": {
    "type": "font/woff",
    "etag": '"b730-e6rASPKRrj8ZJco5ftxztkqN+/w"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 46896,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Medium-hAf6MIOQ.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-Regular-Dqq9PkN8.woff": {
    "type": "font/woff",
    "etag": '"b0e8-jqTKrqx3NkmJtQmQuFNqCHIdZXI"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 45288,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Regular-Dqq9PkN8.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-Regular-jXHlDjcO.woff2": {
    "type": "font/woff2",
    "etag": '"81ec-Sj54yEt9HHvJ3IULvMYL4KCQINI"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 33260,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Regular-jXHlDjcO.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-SemiBold-CycYUHTQ.woff2": {
    "type": "font/woff2",
    "etag": '"8950-LVCbgGryDAR7pzzcQeBqZqmDM28"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 35152,
    "path": "../public/_build/assets/IBMPlexSansHebrew-SemiBold-CycYUHTQ.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-SemiBold-Dd30Zf6J.woff": {
    "type": "font/woff",
    "etag": '"b83c-5crMADU9B1uk7yxHK/D6JEO9aOM"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 47164,
    "path": "../public/_build/assets/IBMPlexSansHebrew-SemiBold-Dd30Zf6J.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-Text-Dvph-Y1R.woff": {
    "type": "font/woff",
    "etag": '"b6d0-Gsoq44dILVEyRw+dY5BgJj8+RcE"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 46800,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Text-Dvph-Y1R.woff"
  },
  "/_build/assets/IBMPlexSansHebrew-Text-DxdxhcbI.woff2": {
    "type": "font/woff2",
    "etag": '"8724-58f5sEI9VNVM0XQ7yi8LO1dFWY8"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 34596,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Text-DxdxhcbI.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-Thin-B0jQ4Wt-.woff2": {
    "type": "font/woff2",
    "etag": '"85e4-zlzYum4LkBT3ULpud11cXuqujeY"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 34276,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Thin-B0jQ4Wt-.woff2"
  },
  "/_build/assets/IBMPlexSansHebrew-Thin-WfJcA55X.woff": {
    "type": "font/woff",
    "etag": '"b714-MzXQodZs8dvjSPWaI+wQN1J3xTg"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 46868,
    "path": "../public/_build/assets/IBMPlexSansHebrew-Thin-WfJcA55X.woff"
  },
  "/_build/assets/IBMPlexSansThai-Bold-DulOsRpm.woff": {
    "type": "font/woff",
    "etag": '"d1b8-S6Z+ST3IpcnI/U5Cu2hw6FkxwMw"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 53688,
    "path": "../public/_build/assets/IBMPlexSansThai-Bold-DulOsRpm.woff"
  },
  "/_build/assets/IBMPlexSansThai-Bold-MF31bVZy.woff2": {
    "type": "font/woff2",
    "etag": '"9d28-yC9IvDNBVhrCnKs2wUPhJ7tF1pE"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 40232,
    "path": "../public/_build/assets/IBMPlexSansThai-Bold-MF31bVZy.woff2"
  },
  "/_build/assets/IBMPlexSansThai-ExtraLight-DAjBnunU.woff": {
    "type": "font/woff",
    "etag": '"dd6c-vtRhlmJihzbHocNh38QzZVyH4xc"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 56684,
    "path": "../public/_build/assets/IBMPlexSansThai-ExtraLight-DAjBnunU.woff"
  },
  "/_build/assets/IBMPlexSansThai-ExtraLight-DuG_PzYq.woff2": {
    "type": "font/woff2",
    "etag": '"a4dc-VOjrGhjRILO4tlKIs1+inZRoouo"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 42204,
    "path": "../public/_build/assets/IBMPlexSansThai-ExtraLight-DuG_PzYq.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Light-DL6Nm_az.woff2": {
    "type": "font/woff2",
    "etag": '"a2f4-10+zpaVqZcVnXDjsaLQodelRUfc"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 41716,
    "path": "../public/_build/assets/IBMPlexSansThai-Light-DL6Nm_az.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Light-DUXDbJii.woff": {
    "type": "font/woff",
    "etag": '"da54-rh4gVAvmmoGGbca3jPtW6NLHkns"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 55892,
    "path": "../public/_build/assets/IBMPlexSansThai-Light-DUXDbJii.woff"
  },
  "/_build/assets/IBMPlexSansThai-Medium-BEutES3g.woff": {
    "type": "font/woff",
    "etag": '"d680-169ifhrEyGuuQxxp/ihFBKnpuDE"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 54912,
    "path": "../public/_build/assets/IBMPlexSansThai-Medium-BEutES3g.woff"
  },
  "/_build/assets/IBMPlexSansThai-Medium-ByVi4pvz.woff2": {
    "type": "font/woff2",
    "etag": '"a0ac-q0K/PKDrxTCz0aTP9Vx/f4DQCRo"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 41132,
    "path": "../public/_build/assets/IBMPlexSansThai-Medium-ByVi4pvz.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Regular-BUdyUcZN.woff2": {
    "type": "font/woff2",
    "etag": '"9b90-ny0bW8xNXPIz5Np8MWe2PAD+W4M"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 39824,
    "path": "../public/_build/assets/IBMPlexSansThai-Regular-BUdyUcZN.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Regular-Dmag46Jb.woff": {
    "type": "font/woff",
    "etag": '"d12c-EMaQlTIzj43gu7ajEXpIbTjPEO8"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 53548,
    "path": "../public/_build/assets/IBMPlexSansThai-Regular-Dmag46Jb.woff"
  },
  "/_build/assets/IBMPlexSansThai-SemiBold-BwaAcL6H.woff": {
    "type": "font/woff",
    "etag": '"d820-NkJjm92luJIbexCJwUcP30z9iPw"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 55328,
    "path": "../public/_build/assets/IBMPlexSansThai-SemiBold-BwaAcL6H.woff"
  },
  "/_build/assets/IBMPlexSansThai-SemiBold-D-1eSGl3.woff2": {
    "type": "font/woff2",
    "etag": '"a238-8C3ri10/F9LG6Hqwk/6R23zmWBo"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 41528,
    "path": "../public/_build/assets/IBMPlexSansThai-SemiBold-D-1eSGl3.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Text-B80Tt05B.woff2": {
    "type": "font/woff2",
    "etag": '"a044-702kB58bOubiOCaVoBbjcyTDWT4"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 41028,
    "path": "../public/_build/assets/IBMPlexSansThai-Text-B80Tt05B.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Text-CPxxp9wg.woff": {
    "type": "font/woff",
    "etag": '"d6f0-iNhDL7x9LkMDGt/GjHf9/mgyhtE"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 55024,
    "path": "../public/_build/assets/IBMPlexSansThai-Text-CPxxp9wg.woff"
  },
  "/_build/assets/IBMPlexSansThai-Thin-Bi9hRQLR.woff2": {
    "type": "font/woff2",
    "etag": '"9f9c-+oBkrRii8o44ujkuCYMPZJFhgIg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 40860,
    "path": "../public/_build/assets/IBMPlexSansThai-Thin-Bi9hRQLR.woff2"
  },
  "/_build/assets/IBMPlexSansThai-Thin-NXBGqzSU.woff": {
    "type": "font/woff",
    "etag": '"d834-SVF1CR3w/ZCeMEcgxfb9jCUXJqs"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 55348,
    "path": "../public/_build/assets/IBMPlexSansThai-Thin-NXBGqzSU.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Bold-Oe2YMnRx.woff2": {
    "type": "font/woff2",
    "etag": '"a888-jt5UMTNZ7KqRIWPKWHSq+SR4tjs"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 43144,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Bold-Oe2YMnRx.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Bold-qAtJkF2A.woff": {
    "type": "font/woff",
    "etag": '"e004-AtIL7P4T1z8vuF1H68qUDPgXfl4"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 57348,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Bold-qAtJkF2A.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-ExtraLight-CLOoT0ZM.woff": {
    "type": "font/woff",
    "etag": '"ea68-XIMFTfs4g8+BnHtuCjse96Om3Tw"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 60008,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-ExtraLight-CLOoT0ZM.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-ExtraLight-JUInmNyS.woff2": {
    "type": "font/woff2",
    "etag": '"af64-kKqzNXaupDWgEoxzEIShMERxtO0"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 44900,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-ExtraLight-JUInmNyS.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Light-Cx8WTmSV.woff2": {
    "type": "font/woff2",
    "etag": '"acf0-dAEdsiNgyZpdnr6DwQObcWxA/Sc"',
    "mtime": "2026-12-26T05:59:56.452Z",
    "size": 44272,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Light-Cx8WTmSV.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Light-DZEJZZMT.woff": {
    "type": "font/woff",
    "etag": '"e768-yAMr0r45bQ6c9MSy3AMn0xK/CFg"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 59240,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Light-DZEJZZMT.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Medium-BH7tZzhd.woff": {
    "type": "font/woff",
    "etag": '"e53c-SF6DY2ri95F4XoDjoeN+fHlYKuo"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 58684,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Medium-BH7tZzhd.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Medium-DaNc3Y_W.woff2": {
    "type": "font/woff2",
    "etag": '"ac58-YeQGhs3LvTdyASJc7BVbEODCP8w"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 44120,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Medium-DaNc3Y_W.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Regular-CqyBInaB.woff": {
    "type": "font/woff",
    "etag": '"dde0-Q4gF7fpNbHmlmQKEVFRW3o6D1XU"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 56800,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Regular-CqyBInaB.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Regular-SmUdwhhN.woff2": {
    "type": "font/woff2",
    "etag": '"a5b0-x8liz0lrAT0/lQeGSr3UJsRf350"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 42416,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Regular-SmUdwhhN.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-SemiBold-CowD_QTX.woff2": {
    "type": "font/woff2",
    "etag": '"adec-BOhVU44f2dBtxLymK9n9qGhDhl4"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 44524,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-SemiBold-CowD_QTX.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-SemiBold-GLSgFu7C.woff": {
    "type": "font/woff",
    "etag": '"e6cc-9z4jai8L/yrDoPrsbRjDY31is2w"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 59084,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-SemiBold-GLSgFu7C.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Text-BnX4n9DL.woff": {
    "type": "font/woff",
    "etag": '"e4c4-0nuwNv+s8PlIREfpl2Y+jcduW1o"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 58564,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Text-BnX4n9DL.woff"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Text-D-EwNy0d.woff2": {
    "type": "font/woff2",
    "etag": '"abd8-wqtxiYKwckyjQv0FALGgEIxwABI"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 43992,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Text-D-EwNy0d.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Thin-BS-slhjX.woff2": {
    "type": "font/woff2",
    "etag": '"a964-ayUoOjM+ZsYWt4hOCc/ALc45ofE"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 43364,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Thin-BS-slhjX.woff2"
  },
  "/_build/assets/IBMPlexSansThaiLooped-Thin-BqDnB36J.woff": {
    "type": "font/woff",
    "etag": '"e420-lT9Q6omJj6N8+LbI/84Gkv8u7qk"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 58400,
    "path": "../public/_build/assets/IBMPlexSansThaiLooped-Thin-BqDnB36J.woff"
  },
  "/_build/assets/IBMPlexSerif-Bold-Cyrillic-BOzeH_p9.woff2": {
    "type": "font/woff2",
    "etag": '"5af4-YKeJPaBlggx0d74AvevXO++WI8s"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23284,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-Cyrillic-BOzeH_p9.woff2"
  },
  "/_build/assets/IBMPlexSerif-Bold-DemkPaa5.woff": {
    "type": "font/woff",
    "etag": '"16060-Z1eRClZJA7EvciG5a8u3SrsYEFc"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 90208,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-DemkPaa5.woff"
  },
  "/_build/assets/IBMPlexSerif-Bold-DfPAuzEv.woff2": {
    "type": "font/woff2",
    "etag": '"10d4c-zZEjd/4RxBmrpyAbVVQvRavFIO8"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 68940,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-DfPAuzEv.woff2"
  },
  "/_build/assets/IBMPlexSerif-Bold-Latin1-BGpieUwD.woff2": {
    "type": "font/woff2",
    "etag": '"5a84-NRSpqb+FGqXUcuRInXXpgt4pB/g"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23172,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-Latin1-BGpieUwD.woff2"
  },
  "/_build/assets/IBMPlexSerif-Bold-Latin2-Cp4q9SoR.woff2": {
    "type": "font/woff2",
    "etag": '"3fa8-UVunWr6MWKfo5ezZ7tTkxJBbp/0"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16296,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-Latin2-Cp4q9SoR.woff2"
  },
  "/_build/assets/IBMPlexSerif-Bold-Latin3-CWrQS6y5.woff2": {
    "type": "font/woff2",
    "etag": '"1b78-my51d7247OYhYRad1LZuFf7AJJE"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7032,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-Latin3-CWrQS6y5.woff2"
  },
  "/_build/assets/IBMPlexSerif-Bold-Pi-CViM70jA.woff2": {
    "type": "font/woff2",
    "etag": '"1e9c-f79IJQuJf4BqzOHNV+DnbSX677E"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7836,
    "path": "../public/_build/assets/IBMPlexSerif-Bold-Pi-CViM70jA.woff2"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-C9fFWyu7.woff": {
    "type": "font/woff",
    "etag": '"17950-AeLOod8w10Ak2oa/xSMZ/4pUz4g"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 96592,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-C9fFWyu7.woff"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-Cyrillic-BCrNwOTZ.woff2": {
    "type": "font/woff2",
    "etag": '"64a8-tT0HEpdC8064iQXvsCt8gu6IK6I"',
    "mtime": "2026-12-26T05:59:56.455Z",
    "size": 25768,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-Cyrillic-BCrNwOTZ.woff2"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-IdHRMZmK.woff2": {
    "type": "font/woff2",
    "etag": '"12108-AcWOg0fnR6kbk5Uno0zdyVeJpak"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 73992,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-IdHRMZmK.woff2"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-Latin1-CD2QhxKL.woff2": {
    "type": "font/woff2",
    "etag": '"60bc-2zGnG3NzTt94w1gfo9XIfc2pEEU"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24764,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-Latin1-CD2QhxKL.woff2"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-Latin2-CjKclvR0.woff2": {
    "type": "font/woff2",
    "etag": '"4410-T9kl3kKSajhZ4vW8ADJ4iFkm59g"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 17424,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-Latin2-CjKclvR0.woff2"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-Latin3-DQKq_MB-.woff2": {
    "type": "font/woff2",
    "etag": '"1c8c-tNSPXKRz1c+5PnNqyPbJUNlV+zM"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7308,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-Latin3-DQKq_MB-.woff2"
  },
  "/_build/assets/IBMPlexSerif-BoldItalic-Pi-gLWd1GKt.woff2": {
    "type": "font/woff2",
    "etag": '"1fa4-r158MQ9ErkLX9ahykiB/SvtFWgg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8100,
    "path": "../public/_build/assets/IBMPlexSerif-BoldItalic-Pi-gLWd1GKt.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-CejAV450.woff": {
    "type": "font/woff",
    "etag": '"16b88-y8mEcv+zM4tFtzh8nOt72HgfX3Y"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 93064,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-CejAV450.woff"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-Cyrillic-DTKsp_OJ.woff2": {
    "type": "font/woff2",
    "etag": '"5b68-qMdaiA5/6VWYy38soenmgxE048M"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23400,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-Cyrillic-DTKsp_OJ.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-DDUDWxgA.woff2": {
    "type": "font/woff2",
    "etag": '"116cc-b17JBKBjIPuLANgQ7eSM5SEKiS0"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 71372,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-DDUDWxgA.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-Latin1-Br6fvjC-.woff2": {
    "type": "font/woff2",
    "etag": '"5d30-moWWVttdbb4vFFH7AgmSi+UbbDw"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23856,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-Latin1-Br6fvjC-.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-Latin2-CES-rqWX.woff2": {
    "type": "font/woff2",
    "etag": '"4064-avvKbAa55vTczx5kneoMvaErswA"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16484,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-Latin2-CES-rqWX.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-Latin3-2_t6pbkA.woff2": {
    "type": "font/woff2",
    "etag": '"1b24-lqsRivE6G7dHH8c4qRf1/G/3rh4"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 6948,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-Latin3-2_t6pbkA.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLight-Pi-CKBKazOp.woff2": {
    "type": "font/woff2",
    "etag": '"1f2c-0ARQH+5AciVhl2kmsXHfDEMMhAA"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7980,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLight-Pi-CKBKazOp.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-Cyrillic-IIXl0zWw.woff2": {
    "type": "font/woff2",
    "etag": '"63c4-jmsDJEHlQgRdzfZSGvnDX1deJE4"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 25540,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-Cyrillic-IIXl0zWw.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-Latin1-CxrGegVK.woff2": {
    "type": "font/woff2",
    "etag": '"6164-9r2PZjyl2J5UsOx1u4Bmd233vbs"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24932,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-Latin1-CxrGegVK.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-Latin2-DTWRGhyk.woff2": {
    "type": "font/woff2",
    "etag": '"425c-uPKQ7ZZNCz1s3qZX6FaiOIS6zmU"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16988,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-Latin2-DTWRGhyk.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-Latin3-BAz_4uHU.woff2": {
    "type": "font/woff2",
    "etag": '"1bd8-gi3MbILAwYOry166vpc17SP+nXQ"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7128,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-Latin3-BAz_4uHU.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-Pi-9wKHJ97H.woff2": {
    "type": "font/woff2",
    "etag": '"2048-GHUmqPQOLdKL+RSQuYtrVb1zbjQ"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8264,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-Pi-9wKHJ97H.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-VNFv-dCa.woff2": {
    "type": "font/woff2",
    "etag": '"125a4-dGiQosD4K1yxf1cMshJzD0UCdi8"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 75172,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-VNFv-dCa.woff2"
  },
  "/_build/assets/IBMPlexSerif-ExtraLightItalic-bc6z_3oX.woff": {
    "type": "font/woff",
    "etag": '"18094-riv0vPpZa+iRUfosj+hAIWkRbX8"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 98452,
    "path": "../public/_build/assets/IBMPlexSerif-ExtraLightItalic-bc6z_3oX.woff"
  },
  "/_build/assets/IBMPlexSerif-Italic-Cyrillic-zE0JRB26.woff2": {
    "type": "font/woff2",
    "etag": '"63b0-3XFki/CncyD8QhClwRUX2szXJlM"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 25520,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-Cyrillic-zE0JRB26.woff2"
  },
  "/_build/assets/IBMPlexSerif-Italic-DslcfnRo.woff2": {
    "type": "font/woff2",
    "etag": '"11e94-kVYyUPaVoRcR+s+5UyUI6nArLZs"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 73364,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-DslcfnRo.woff2"
  },
  "/_build/assets/IBMPlexSerif-Italic-Latin1-BsgE5agO.woff2": {
    "type": "font/woff2",
    "etag": '"5e44-9bN2OOAKoz8NzzIRoX1Vbhq4N8U"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24132,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-Latin1-BsgE5agO.woff2"
  },
  "/_build/assets/IBMPlexSerif-Italic-Latin2-CqKetnKM.woff2": {
    "type": "font/woff2",
    "etag": '"42c4-uqSAqa2wdqO02dEWF6RdvgBfv48"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 17092,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-Latin2-CqKetnKM.woff2"
  },
  "/_build/assets/IBMPlexSerif-Italic-Latin3-z65q2iCo.woff2": {
    "type": "font/woff2",
    "etag": '"1bd8-E2gkFBRETQzGK6iu2IqBKOVpQlo"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7128,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-Latin3-z65q2iCo.woff2"
  },
  "/_build/assets/IBMPlexSerif-Italic-Pi-CsbuaGMy.woff2": {
    "type": "font/woff2",
    "etag": '"1fa8-7YG2V4K/sUqzrLQkxCyqzDdEeGI"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8104,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-Pi-CsbuaGMy.woff2"
  },
  "/_build/assets/IBMPlexSerif-Italic-lKVFhH_m.woff": {
    "type": "font/woff",
    "etag": '"177d0-PRjs8ciwKeLLZMefE2nXk1TfrHc"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 96208,
    "path": "../public/_build/assets/IBMPlexSerif-Italic-lKVFhH_m.woff"
  },
  "/_build/assets/IBMPlexSerif-Light-Cyrillic-D90fdGsF.woff2": {
    "type": "font/woff2",
    "etag": '"5cd4-B5ZraOpz2NHx5cKWE0Ev5UAdvFg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23764,
    "path": "../public/_build/assets/IBMPlexSerif-Light-Cyrillic-D90fdGsF.woff2"
  },
  "/_build/assets/IBMPlexSerif-Light-D99K8-qS.woff": {
    "type": "font/woff",
    "etag": '"16b68-GJiCQu8Ib8Ebgl+2x+8L8+yJVBQ"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 93032,
    "path": "../public/_build/assets/IBMPlexSerif-Light-D99K8-qS.woff"
  },
  "/_build/assets/IBMPlexSerif-Light-DfqgJIPT.woff2": {
    "type": "font/woff2",
    "etag": '"116d0-gzjIoXPT9GEF4BW591DEGbMq8kA"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 71376,
    "path": "../public/_build/assets/IBMPlexSerif-Light-DfqgJIPT.woff2"
  },
  "/_build/assets/IBMPlexSerif-Light-Latin1-BO4YX23O.woff2": {
    "type": "font/woff2",
    "etag": '"5bf8-gCSJfOlRSAsNvVwCiw/Y8cao2pk"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23544,
    "path": "../public/_build/assets/IBMPlexSerif-Light-Latin1-BO4YX23O.woff2"
  },
  "/_build/assets/IBMPlexSerif-Light-Latin2-DTSfkaSB.woff2": {
    "type": "font/woff2",
    "etag": '"3f9c-+5gbX71z5NdLt5/MVORW5Svps2A"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16284,
    "path": "../public/_build/assets/IBMPlexSerif-Light-Latin2-DTSfkaSB.woff2"
  },
  "/_build/assets/IBMPlexSerif-Light-Latin3-EtLg8H2D.woff2": {
    "type": "font/woff2",
    "etag": '"1b48-lTPzZnZmuzx3FrWeiuq/WkzhkOw"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 6984,
    "path": "../public/_build/assets/IBMPlexSerif-Light-Latin3-EtLg8H2D.woff2"
  },
  "/_build/assets/IBMPlexSerif-Light-Pi-BSTgdqRE.woff2": {
    "type": "font/woff2",
    "etag": '"1ed8-PIEc2KgBRkh2XB07Hq7MelZkKkY"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7896,
    "path": "../public/_build/assets/IBMPlexSerif-Light-Pi-BSTgdqRE.woff2"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-Ckd7hyUc.woff": {
    "type": "font/woff",
    "etag": '"18330-6jweQDNPKMQGgCOdHHNepfwqjjU"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 99120,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-Ckd7hyUc.woff"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-Cyrillic-DDOre_Kj.woff2": {
    "type": "font/woff2",
    "etag": '"656c-pAUGCtQPbg1fDxKu9Rz9iDc/LdY"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 25964,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-Cyrillic-DDOre_Kj.woff2"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-DgG0imkt.woff2": {
    "type": "font/woff2",
    "etag": '"127d0-z4rVfk3QUlv1OY7+cdMp2cFZ4uc"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 75728,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-DgG0imkt.woff2"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-Latin1-DkuTNFmu.woff2": {
    "type": "font/woff2",
    "etag": '"60d4-3O8RJNU6tAlUJQUwTaHR5Vb9MsM"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24788,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-Latin1-DkuTNFmu.woff2"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-Latin2-Dyfr4ufI.woff2": {
    "type": "font/woff2",
    "etag": '"41fc-e5r+QtcfVeRRRCwhPQskp1eTsHc"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16892,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-Latin2-Dyfr4ufI.woff2"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-Latin3-BQr6oFeJ.woff2": {
    "type": "font/woff2",
    "etag": '"1bdc-bX8+ziq9auVHazHYXhYAk6WxbFA"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7132,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-Latin3-BQr6oFeJ.woff2"
  },
  "/_build/assets/IBMPlexSerif-LightItalic-Pi-DVCXPI0H.woff2": {
    "type": "font/woff2",
    "etag": '"2028-1tDz1N1M1+QerwlY2UbWuPwthuM"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8232,
    "path": "../public/_build/assets/IBMPlexSerif-LightItalic-Pi-DVCXPI0H.woff2"
  },
  "/_build/assets/IBMPlexSerif-Medium-BpRXNayp.woff2": {
    "type": "font/woff2",
    "etag": '"11b9c-gKuWzI5dv/EgLMK/piBoJXoVLek"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 72604,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-BpRXNayp.woff2"
  },
  "/_build/assets/IBMPlexSerif-Medium-CoUOSNTT.woff": {
    "type": "font/woff",
    "etag": '"17388-4S2u30XMV/qendP4uTw/cgUmtNg"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 95112,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-CoUOSNTT.woff"
  },
  "/_build/assets/IBMPlexSerif-Medium-Cyrillic-jMeZh6U_.woff2": {
    "type": "font/woff2",
    "etag": '"5eb0-mU1wHYJmnPGeJK5OJ80lf5x5Fx8"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24240,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-Cyrillic-jMeZh6U_.woff2"
  },
  "/_build/assets/IBMPlexSerif-Medium-Latin1-BRNEvPVf.woff2": {
    "type": "font/woff2",
    "etag": '"5c2c-MZ/gOhjBd8fTsEHhLfjFP7ABUvA"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23596,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-Latin1-BRNEvPVf.woff2"
  },
  "/_build/assets/IBMPlexSerif-Medium-Latin2-_nXjJarO.woff2": {
    "type": "font/woff2",
    "etag": '"3ffc-CreHIEGawBZ8Mmy4KZoVGH5aL+Q"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16380,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-Latin2-_nXjJarO.woff2"
  },
  "/_build/assets/IBMPlexSerif-Medium-Latin3-iQXTHUav.woff2": {
    "type": "font/woff2",
    "etag": '"1b0c-57j4GW+GQxnWqU7JE2q/Qze5Q1M"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 6924,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-Latin3-iQXTHUav.woff2"
  },
  "/_build/assets/IBMPlexSerif-Medium-Pi-BXuGcAd6.woff2": {
    "type": "font/woff2",
    "etag": '"1e54-ERdivWzQu5mUKVcrt1dXUwNYGFQ"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7764,
    "path": "../public/_build/assets/IBMPlexSerif-Medium-Pi-BXuGcAd6.woff2"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-Bj_1Y4Ju.woff2": {
    "type": "font/woff2",
    "etag": '"1304c-kCYZCJHCgpT1RFYq00nx8PQ4wqw"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 77900,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-Bj_1Y4Ju.woff2"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-CVrJMQAZ.woff": {
    "type": "font/woff",
    "etag": '"18e58-kN2ecTQgVKQ8kmwgXUlTGJfJm8E"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 101976,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-CVrJMQAZ.woff"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-Cyrillic-DoF6cV0p.woff2": {
    "type": "font/woff2",
    "etag": '"68a4-NfpN4T8GGUMJqyOPA5fuEoFxcZ4"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 26788,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-Cyrillic-DoF6cV0p.woff2"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-Latin1-DCAVJdaV.woff2": {
    "type": "font/woff2",
    "etag": '"6240-5Ik6SDFdCzUs7MGRruc73f0hLy8"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 25152,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-Latin1-DCAVJdaV.woff2"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-Latin2-B4kdVTWP.woff2": {
    "type": "font/woff2",
    "etag": '"43e4-1qsvPfk9SuZgtkofWhK9ZVFb1Z0"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 17380,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-Latin2-B4kdVTWP.woff2"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-Latin3-C6gMb800.woff2": {
    "type": "font/woff2",
    "etag": '"1c78-7Crn63Hdjc3zPpU8OamjtOAzdx4"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7288,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-Latin3-C6gMb800.woff2"
  },
  "/_build/assets/IBMPlexSerif-MediumItalic-Pi-Dm1O-hqN.woff2": {
    "type": "font/woff2",
    "etag": '"1fd8-DCUWNdzerWflwP9Iho5EoCF4p0U"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8152,
    "path": "../public/_build/assets/IBMPlexSerif-MediumItalic-Pi-Dm1O-hqN.woff2"
  },
  "/_build/assets/IBMPlexSerif-Regular-C9sZyoRs.woff2": {
    "type": "font/woff2",
    "etag": '"10cf4-lq0blQWVgttIgZIRq2u/77C9YMg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 68852,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-C9sZyoRs.woff2"
  },
  "/_build/assets/IBMPlexSerif-Regular-Cyrillic-BYGf3Rh3.woff2": {
    "type": "font/woff2",
    "etag": '"5bbc-lG1V4OB9Y3LHvjrGyKJkD+1bzHc"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23484,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-Cyrillic-BYGf3Rh3.woff2"
  },
  "/_build/assets/IBMPlexSerif-Regular-Dp6PANHF.woff": {
    "type": "font/woff",
    "etag": '"15e14-Fvj0iTkYkXNYapTVk18JfKFZaEI"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 89620,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-Dp6PANHF.woff"
  },
  "/_build/assets/IBMPlexSerif-Regular-Latin1-BbRgzBSR.woff2": {
    "type": "font/woff2",
    "etag": '"5898-UObgArT/YBxzc6Y/I/naCylexbM"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 22680,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-Latin1-BbRgzBSR.woff2"
  },
  "/_build/assets/IBMPlexSerif-Regular-Latin2-DAbKM1DI.woff2": {
    "type": "font/woff2",
    "etag": '"3ffc-CBjj4gyPKAOg32geII9tIHz3uD8"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16380,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-Latin2-DAbKM1DI.woff2"
  },
  "/_build/assets/IBMPlexSerif-Regular-Latin3-DRU4_7P7.woff2": {
    "type": "font/woff2",
    "etag": '"1a70-khite9nqkwA+kHxTrP3YldeTq+o"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 6768,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-Latin3-DRU4_7P7.woff2"
  },
  "/_build/assets/IBMPlexSerif-Regular-Pi-DGvahjwQ.woff2": {
    "type": "font/woff2",
    "etag": '"1e44-5lbjpIjPIQZL/c9ZHzsAgMcl/tc"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7748,
    "path": "../public/_build/assets/IBMPlexSerif-Regular-Pi-DGvahjwQ.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-CkQF1M7W.woff2": {
    "type": "font/woff2",
    "etag": '"11d04-MI6c0r0eJpsmkQWOuAyPl2RCC7M"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 72964,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-CkQF1M7W.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-CnE1qKDp.woff": {
    "type": "font/woff",
    "etag": '"1744c-YYs239qD0+WkKIjU7iX2+NLiQ+k"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 95308,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-CnE1qKDp.woff"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-Cyrillic-DWs9CxMR.woff2": {
    "type": "font/woff2",
    "etag": '"5f98-P6xLUGxwCRVXLw9oSkzYfjjLZKQ"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24472,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-Cyrillic-DWs9CxMR.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-Latin1-DrTkIf9U.woff2": {
    "type": "font/woff2",
    "etag": '"5ccc-83iwkmYFSk3YiPnXl1/nbP4NVf8"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23756,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-Latin1-DrTkIf9U.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-Latin2-DbatmXsK.woff2": {
    "type": "font/woff2",
    "etag": '"3fcc-3n5SQtR/yleEIWaMuLt7WlX/ZPk"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16332,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-Latin2-DbatmXsK.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-Latin3-CnzhbPba.woff2": {
    "type": "font/woff2",
    "etag": '"1b40-9jwwlADYFjatQQ2Exxc4Id9jdDE"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 6976,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-Latin3-CnzhbPba.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBold-Pi-BL3GhYz2.woff2": {
    "type": "font/woff2",
    "etag": '"1ebc-alDnxTg/TC3N8LcZl76oj0D8JLk"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7868,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBold-Pi-BL3GhYz2.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-Cyrillic-DV8gyGXr.woff2": {
    "type": "font/woff2",
    "etag": '"68f8-y18h3I6OJ0w3BTiNlYEl81uI8Ec"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 26872,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-Cyrillic-DV8gyGXr.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-DSUFnyH3.woff": {
    "type": "font/woff",
    "etag": '"18fa8-G1RrevyanFx4ZjHXs58olV7fPow"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 102312,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-DSUFnyH3.woff"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-Latin1-CTRAPqB7.woff2": {
    "type": "font/woff2",
    "etag": '"644c-Nvb7hSwfvUEb/cO/nx24Q7boToU"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 25676,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-Latin1-CTRAPqB7.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-Latin2-D4T8TxYV.woff2": {
    "type": "font/woff2",
    "etag": '"4424-80l5DC0RDRTCAvMwP3+vP86s2uU"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 17444,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-Latin2-D4T8TxYV.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-Latin3-Ba6Eu9N9.woff2": {
    "type": "font/woff2",
    "etag": '"1ca0-wlB2AVVaBer7RQsfntoqfPPeKmg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7328,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-Latin3-Ba6Eu9N9.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-Pi-C68R6CW-.woff2": {
    "type": "font/woff2",
    "etag": '"2028-bnek3pYqUguag7H3q0sLcSwTc5E"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8232,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-Pi-C68R6CW-.woff2"
  },
  "/_build/assets/IBMPlexSerif-SemiBoldItalic-xayuBPYu.woff2": {
    "type": "font/woff2",
    "etag": '"132a8-Ne8aiCy4mRHQVXeIcxvE4Vw7a/0"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 78504,
    "path": "../public/_build/assets/IBMPlexSerif-SemiBoldItalic-xayuBPYu.woff2"
  },
  "/_build/assets/IBMPlexSerif-Text-BYYsE9G6.woff": {
    "type": "font/woff",
    "etag": '"17368-qXp3Vcq2UlsbgYMVjpOpbtdDQMw"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 95080,
    "path": "../public/_build/assets/IBMPlexSerif-Text-BYYsE9G6.woff"
  },
  "/_build/assets/IBMPlexSerif-Text-CYxmB2Nm.woff2": {
    "type": "font/woff2",
    "etag": '"11bdc-22JWHT0D5dg89Gnrd+y9qDjlpXs"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 72668,
    "path": "../public/_build/assets/IBMPlexSerif-Text-CYxmB2Nm.woff2"
  },
  "/_build/assets/IBMPlexSerif-Text-Cyrillic-sDB_gzGy.woff2": {
    "type": "font/woff2",
    "etag": '"5e88-/xJ0kHVEoUVk2CtNeDL6d3/fpDg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 24200,
    "path": "../public/_build/assets/IBMPlexSerif-Text-Cyrillic-sDB_gzGy.woff2"
  },
  "/_build/assets/IBMPlexSerif-Text-Latin1-CU_ryKCP.woff2": {
    "type": "font/woff2",
    "etag": '"5ca8-lHsDriBv+q2OKguWQwGF9brH10c"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 23720,
    "path": "../public/_build/assets/IBMPlexSerif-Text-Latin1-CU_ryKCP.woff2"
  },
  "/_build/assets/IBMPlexSerif-Text-Latin2-5SB-Lilf.woff2": {
    "type": "font/woff2",
    "etag": '"401c-o3iLCwJxMJmclOCfJHr8chPbDXg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 16412,
    "path": "../public/_build/assets/IBMPlexSerif-Text-Latin2-5SB-Lilf.woff2"
  },
  "/_build/assets/IBMPlexSerif-Text-Latin3-CV_ObqS4.woff2": {
    "type": "font/woff2",
    "etag": '"1ac4-s8xs48lFAI2sVQdEhJTMw6LhytQ"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 6852,
    "path": "../public/_build/assets/IBMPlexSerif-Text-Latin3-CV_ObqS4.woff2"
  },
  "/_build/assets/IBMPlexSerif-Text-Pi-Cax4U8vt.woff2": {
    "type": "font/woff2",
    "etag": '"1e84-yTu6E/wj2B/wOOXolwyoAeBwYdc"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7812,
    "path": "../public/_build/assets/IBMPlexSerif-Text-Pi-Cax4U8vt.woff2"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-Cyrillic-B4S1BqE6.woff2": {
    "type": "font/woff2",
    "etag": '"6808-apBAJKKNgMQWt//qkxyuJc042Wg"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 26632,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-Cyrillic-B4S1BqE6.woff2"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-DDCYoTll.woff": {
    "type": "font/woff",
    "etag": '"18cfc-CdcUfSKNQQtzUPQPP/YY+Lki7zE"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 101628,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-DDCYoTll.woff"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-DHWoZUqU.woff2": {
    "type": "font/woff2",
    "etag": '"12f00-wEf7Wmc9J7RZHXbWsLQZyftWlak"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 77568,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-DHWoZUqU.woff2"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-Latin1-OipLHumC.woff2": {
    "type": "font/woff2",
    "etag": '"6274-WKOaqX7T9+AAX2a6syP4mGXS7qM"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 25204,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-Latin1-OipLHumC.woff2"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-Latin2-CqPV9u3x.woff2": {
    "type": "font/woff2",
    "etag": '"4380-q+Tefk3FAD4FRlzKR8DDiVSXU0U"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 17280,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-Latin2-CqPV9u3x.woff2"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-Latin3-D2BSF_GB.woff2": {
    "type": "font/woff2",
    "etag": '"1c40-LsraPSGp/QRUOYI65G12ikgAT5Q"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 7232,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-Latin3-D2BSF_GB.woff2"
  },
  "/_build/assets/IBMPlexSerif-TextItalic-Pi-C0EhEkqK.woff2": {
    "type": "font/woff2",
    "etag": '"2000-ISOJUce6weFMLEdTAjP78Qyhq/o"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 8192,
    "path": "../public/_build/assets/IBMPlexSerif-TextItalic-Pi-C0EhEkqK.woff2"
  },
  "/_build/assets/IBMPlexSerif-Thin-BOlQToBZ.woff2": {
    "type": "font/woff2",
    "etag": '"10258-26g5FysZCKGyQz7c3xI8gNLDzls"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 66136,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-BOlQToBZ.woff2"
  },
  "/_build/assets/IBMPlexSerif-Thin-Cyrillic-CS3mBNQW.woff2": {
    "type": "font/woff2",
    "etag": '"55dc-g176YbZuDwoZrMTTOqM13yBnJ44"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 21980,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-Cyrillic-CS3mBNQW.woff2"
  },
  "/_build/assets/IBMPlexSerif-Thin-DDZat6DO.woff": {
    "type": "font/woff",
    "etag": '"151e4-bY2o9GSAEMOQf5X+G3PZKLdMBvE"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 86500,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-DDZat6DO.woff"
  },
  "/_build/assets/IBMPlexSerif-Thin-Latin1-DDQ0vejn.woff2": {
    "type": "font/woff2",
    "etag": '"58f0-jZvUeHbsgkB/0ApFEinwylzP10k"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 22768,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-Latin1-DDQ0vejn.woff2"
  },
  "/_build/assets/IBMPlexSerif-Thin-Latin2-D4bi6wBM.woff2": {
    "type": "font/woff2",
    "etag": '"3e3c-G6VwZbfcx5DJz1yeqT7QaHMHkSo"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 15932,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-Latin2-D4bi6wBM.woff2"
  },
  "/_build/assets/IBMPlexSerif-Thin-Latin3-C9jGrXET.woff2": {
    "type": "font/woff2",
    "etag": '"1a88-ILIAklXNQwxjCdwoTX1UN3fPftU"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 6792,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-Latin3-C9jGrXET.woff2"
  },
  "/_build/assets/IBMPlexSerif-Thin-Pi-BBBgrKsI.woff2": {
    "type": "font/woff2",
    "etag": '"1e7c-lJYhd3GgWTZJeYFUFVTgM5eO1ro"',
    "mtime": "2026-12-26T05:59:56.453Z",
    "size": 7804,
    "path": "../public/_build/assets/IBMPlexSerif-Thin-Pi-BBBgrKsI.woff2"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-CvyLaGCv.woff": {
    "type": "font/woff",
    "etag": '"15fdc-+iEAtirUZZfjm2RWt/8Z4EtKdsA"',
    "mtime": "2026-12-26T05:59:56.456Z",
    "size": 90076,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-CvyLaGCv.woff"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-Cyrillic-BAUR-14Q.woff2": {
    "type": "font/woff2",
    "etag": '"5bc0-g3gTdQlPVka3O5/ezq2kFCxosSI"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 23488,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-Cyrillic-BAUR-14Q.woff2"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-DTVUgv9i.woff2": {
    "type": "font/woff2",
    "etag": '"10ab8-IxcWDcy+fhte8xtTO39ekGIYLJo"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 68280,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-DTVUgv9i.woff2"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-Latin1-nA5Xs7bq.woff2": {
    "type": "font/woff2",
    "etag": '"5cc0-z1GLdeYDPtk2nl1wfiM4TRNK2nE"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 23744,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-Latin1-nA5Xs7bq.woff2"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-Latin2-Ca5MCaWF.woff2": {
    "type": "font/woff2",
    "etag": '"4150-y58NF7iEuSLC5ZOVmO1rbUkf+kU"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 16720,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-Latin2-Ca5MCaWF.woff2"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-Latin3-DoJs90-c.woff2": {
    "type": "font/woff2",
    "etag": '"1b9c-NGBI5SMVs6dxXpcFnN926sG4gDk"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 7068,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-Latin3-DoJs90-c.woff2"
  },
  "/_build/assets/IBMPlexSerif-ThinItalic-Pi-CkRKwAzf.woff2": {
    "type": "font/woff2",
    "etag": '"1fe0-DsXZ7PQiBB/fVGE86S74OArtypA"',
    "mtime": "2026-12-26T05:59:56.454Z",
    "size": 8160,
    "path": "../public/_build/assets/IBMPlexSerif-ThinItalic-Pi-CkRKwAzf.woff2"
  },
  "/_build/assets/U42ECMND-CpGP6a5I.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"51-Mo6ORbWp8IBQjYUIQ93ZssAxZqA"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 81,
    "path": "../public/_build/assets/U42ECMND-CpGP6a5I.js"
  },
  "/_build/assets/_..-BfykJ4fq.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"b48-ab832m0ePbzjDLUohevlL5kJokE"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 2888,
    "path": "../public/_build/assets/_..-BfykJ4fq.css"
  },
  "/_build/assets/_...404_-DD8CV99h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"bb9-I8UChDRqn9KI8G7hN/a3WfxP32s"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 3001,
    "path": "../public/_build/assets/_...404_-DD8CV99h.js"
  },
  "/_build/assets/_id_-C64Ylt8E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5f41-PZ1G1AroyqbDkNoBAIixX+1WVUs"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 24385,
    "path": "../public/_build/assets/_id_-C64Ylt8E.js"
  },
  "/_build/assets/_id_-CidDtI38.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1b4a-mD3HTNX7AxRJdEHPWR3ZJY5PLKs"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 6986,
    "path": "../public/_build/assets/_id_-CidDtI38.js"
  },
  "/_build/assets/_id_-VPFpqBel.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1b6e-iRgOPNBfJtH0YzzNTWt0u4gAO7E"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 7022,
    "path": "../public/_build/assets/_id_-VPFpqBel.css"
  },
  "/_build/assets/_plan_-BJ36RsHr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"85e4-vupNpuXHecPx8mnX8vxxcQxi3+8"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 34276,
    "path": "../public/_build/assets/_plan_-BJ36RsHr.js"
  },
  "/_build/assets/action-CqPuzXS5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"12d8-70sZnu4QBaFovpUAMhE3fAmoS2c"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 4824,
    "path": "../public/_build/assets/action-CqPuzXS5.js"
  },
  "/_build/assets/black-COZWvDj-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cef7-BdgoN6ydWI0+IXuFE+dc6/A1GKQ"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 52983,
    "path": "../public/_build/assets/black-COZWvDj-.js"
  },
  "/_build/assets/black-DAxw319T.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"4a96-+3fr40UGnjbYqIr+tfRB/ZUb8iU"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 19094,
    "path": "../public/_build/assets/black-DAxw319T.css"
  },
  "/_build/assets/common-B37zjhAL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e6b-tbK1XwbkVM+k0r3P0Ebo0NQ0UOE"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 3691,
    "path": "../public/_build/assets/common-B37zjhAL.js"
  },
  "/_build/assets/common-DFiIm3RU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"696-ycbxOKXL324ayf8J3t5eqnX5GV0"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1686,
    "path": "../public/_build/assets/common-DFiIm3RU.js"
  },
  "/_build/assets/components-UdgiSx56.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"69d-4Hit8IIoQn2CipSnISfhdNF5mKY"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1693,
    "path": "../public/_build/assets/components-UdgiSx56.js"
  },
  "/_build/assets/config-BPJui2Ai.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"307-wTa2yReHdkwQClH+xvYT/gv2q+Q"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 775,
    "path": "../public/_build/assets/config-BPJui2Ai.js"
  },
  "/_build/assets/desktop-tabs-landscape-B27N7iGo.mp4": {
    "type": "video/mp4",
    "etag": '"1aa88-Aaj+XCl/ut+wctCP66PuSxxPywU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 109192,
    "path": "../public/_build/assets/desktop-tabs-landscape-B27N7iGo.mp4"
  },
  "/_build/assets/dropdown-BwAG2emZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"6cf-7Hl9vSBpcm9vj85Rcss3OEFAnAk"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1743,
    "path": "../public/_build/assets/dropdown-BwAG2emZ.css"
  },
  "/_build/assets/dropdown-C7nMt3Om.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d39-fP1x4ec+BMnGC6E0HbOhiC6YYjk"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 3385,
    "path": "../public/_build/assets/dropdown-C7nMt3Om.js"
  },
  "/_build/assets/email-signup-DbdgqtOS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9e5-ae8Hp2Y/CAA5X3gyq+7UMwUwLqg"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 2533,
    "path": "../public/_build/assets/email-signup-DbdgqtOS.js"
  },
  "/_build/assets/entry-client-VF7ouASi.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"2c49a-+hx6c18fGvXUovp6g1j0evzlAT0"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 181402,
    "path": "../public/_build/assets/entry-client-VF7ouASi.css"
  },
  "/_build/assets/entry-client-auefJDRT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"905f-jSa1qcDo9cpQ1cU9Bv0iioOE40s"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 36959,
    "path": "../public/_build/assets/entry-client-auefJDRT.js"
  },
  "/_build/assets/faq-C7-rYmZL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19d2-NhezafxmSpdNmyHoqtQBGhjtA8g"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 6610,
    "path": "../public/_build/assets/faq-C7-rYmZL.js"
  },
  "/_build/assets/footer-BBCO41N-.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"4f2-E4afAO9AMgueUCmOgo9ulEh85x4"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1266,
    "path": "../public/_build/assets/footer-BBCO41N-.css"
  },
  "/_build/assets/footer-itHpzlnY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5bab-PhoMIBeqqq+CFFGgffSc4kQgoiM"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 23467,
    "path": "../public/_build/assets/footer-itHpzlnY.js"
  },
  "/_build/assets/form-error-thufwPMD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cee-pPGjCA9Xue8SNl5fUfmjpDGkTd4"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 3310,
    "path": "../public/_build/assets/form-error-thufwPMD.js"
  },
  "/_build/assets/format-reset-time-Cmk9MQ1k.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"589-BIfElRDEDEjrioSPEX6FxObgbCs"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1417,
    "path": "../public/_build/assets/format-reset-time-Cmk9MQ1k.js"
  },
  "/_build/assets/i18n-DybgTfgx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1059c6-0ohT5UsOzmgmoYTUoe1YFS9Hw5w"',
    "mtime": "2026-12-26T05:59:56.461Z",
    "size": 1071558,
    "path": "../public/_build/assets/i18n-DybgTfgx.js"
  },
  "/_build/assets/icon-DaAPixBy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"7741-f/wRdj0+D1xDcbiML4/1RsCEywU"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 30529,
    "path": "../public/_build/assets/icon-DaAPixBy.js"
  },
  "/_build/assets/index--R0W6DcE.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"10c5-2VLrab6W6kkjH+hc19m6454Nlag"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 4293,
    "path": "../public/_build/assets/index--R0W6DcE.css"
  },
  "/_build/assets/index-3YHSiEJn.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"27dc-InJrg7VwTTgTqbR4R0/ypv/lcHM"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 10204,
    "path": "../public/_build/assets/index-3YHSiEJn.css"
  },
  "/_build/assets/index-B0V09zos.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8a50-lJaDvhzg3q0qxAjWTU9UyBVXFhk"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 35408,
    "path": "../public/_build/assets/index-B0V09zos.js"
  },
  "/_build/assets/index-B1A8LzH2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1ca77-cieVbyuWJ3cB9pCDbRvAA1E3WoA"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 117367,
    "path": "../public/_build/assets/index-B1A8LzH2.js"
  },
  "/_build/assets/index-B1Hw3kE4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1044-PDdGJVcC2RnkMSW544c8h9CDhFg"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 4164,
    "path": "../public/_build/assets/index-B1Hw3kE4.js"
  },
  "/_build/assets/index-B1j_eqcs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"11e8-JWRDTzT0dbeZrI3RRhRdvlApV2o"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 4584,
    "path": "../public/_build/assets/index-B1j_eqcs.js"
  },
  "/_build/assets/index-B2DLQkjc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3ced-Xsjpdhjc8r1XHUhYacymLA9b8VI"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 15597,
    "path": "../public/_build/assets/index-B2DLQkjc.js"
  },
  "/_build/assets/index-B64SdGr-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2626-WWjA/zn4nC+d2Y8xfPL9vR7Oq3s"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 9766,
    "path": "../public/_build/assets/index-B64SdGr-.js"
  },
  "/_build/assets/index-BAuCaf7g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5377-kGEdTTxrU+l40gbitoDzNiYOqH8"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 21367,
    "path": "../public/_build/assets/index-BAuCaf7g.js"
  },
  "/_build/assets/index-BMS8r0Q0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"7ad7-tS6762m7iPPQXmk7QrZTur27itw"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 31447,
    "path": "../public/_build/assets/index-BMS8r0Q0.js"
  },
  "/_build/assets/index-BQRDsVwd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"557cb-LV61EtxDwOkDS6rLImSCNkRKgT0"',
    "mtime": "2026-12-26T05:59:56.459Z",
    "size": 350155,
    "path": "../public/_build/assets/index-BQRDsVwd.js"
  },
  "/_build/assets/index-BY2aAjp4.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"48b9-IWA2TeBWFUdy2yh3dXlaifY+x6w"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 18617,
    "path": "../public/_build/assets/index-BY2aAjp4.css"
  },
  "/_build/assets/index-BgNzH81d.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1d6a-xwJOmHy1FAMXKTjOcp4DPLXeCbA"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 7530,
    "path": "../public/_build/assets/index-BgNzH81d.css"
  },
  "/_build/assets/index-BkPtmvVN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3202-Jrh0Rl3tAgLpLgLieVzuZ41CgBk"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 12802,
    "path": "../public/_build/assets/index-BkPtmvVN.js"
  },
  "/_build/assets/index-BqAO7PnX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2431-xfl2oQPI0PChucF00Z4/qRQj4d8"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 9265,
    "path": "../public/_build/assets/index-BqAO7PnX.js"
  },
  "/_build/assets/index-BrJClg9s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8a45-VCPWI8Ns+HK24gJv8NAc/DYs0OI"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 35397,
    "path": "../public/_build/assets/index-BrJClg9s.js"
  },
  "/_build/assets/index-BxaPSr3H.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"306c-kBUJLDbjrNaaAXlx0hXKyyQ0aq4"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 12396,
    "path": "../public/_build/assets/index-BxaPSr3H.css"
  },
  "/_build/assets/index-C-xp2F9X.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1c33-VfTyk9Can0ADmPJU6NbiTi61URs"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 7219,
    "path": "../public/_build/assets/index-C-xp2F9X.css"
  },
  "/_build/assets/index-C6fsJlvo.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"785-x/+gdoZ3lwP+xh+TzaFp1m+IgLQ"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1925,
    "path": "../public/_build/assets/index-C6fsJlvo.css"
  },
  "/_build/assets/index-C7ACFXbc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6be4-8msHVQSyo7XCdY63xCyr+dDxLWY"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 27620,
    "path": "../public/_build/assets/index-C7ACFXbc.js"
  },
  "/_build/assets/index-C96j7GYR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"80a6-69S3m3gQnNRrAwvlCCOeRlKMw5c"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 32934,
    "path": "../public/_build/assets/index-C96j7GYR.js"
  },
  "/_build/assets/index-CLRDTKYp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"cca2-SDtAqGlHnXdXStElV0yQXFqJp94"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 52386,
    "path": "../public/_build/assets/index-CLRDTKYp.js"
  },
  "/_build/assets/index-CMiqRuQn.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"3425-HKwS2vix/6XCZ63CcuOsWPsDf4o"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 13349,
    "path": "../public/_build/assets/index-CMiqRuQn.css"
  },
  "/_build/assets/index-CQUnWqUs.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"2e4f-Q0VkS7dzXCwhH4wW9/an/AFcrAw"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 11855,
    "path": "../public/_build/assets/index-CQUnWqUs.css"
  },
  "/_build/assets/index-CQf8B8CQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"15cb-TuX8P7qi0eTgTGErW4wZmxPcTM4"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 5579,
    "path": "../public/_build/assets/index-CQf8B8CQ.js"
  },
  "/_build/assets/index-CgBwyyBj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"478e-GDjahdRPqFfLeUo6YF4rdM22bUw"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 18318,
    "path": "../public/_build/assets/index-CgBwyyBj.js"
  },
  "/_build/assets/index-CuvAkAT2.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"3ce2-b5SOmIwdkOalw0ni7VezP8ni2g8"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 15586,
    "path": "../public/_build/assets/index-CuvAkAT2.css"
  },
  "/_build/assets/index-D0voT9aW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a3e0-WDby8AmGEBEu5CMZfm0AZP9/OHU"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 41952,
    "path": "../public/_build/assets/index-D0voT9aW.js"
  },
  "/_build/assets/index-D4TGW9ok.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"4758-kZZpiVtjoYcf+qpNbX4hej81MwI"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 18264,
    "path": "../public/_build/assets/index-D4TGW9ok.css"
  },
  "/_build/assets/index-DGLpLO__.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"119ec-Dy0CNeLNLZbaqiscnBRqYkQdtcc"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 72172,
    "path": "../public/_build/assets/index-DGLpLO__.js"
  },
  "/_build/assets/index-DJwfuW5X.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"688d-uI1VdX5ibrwPZ94yX1WJtI6nxRo"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 26765,
    "path": "../public/_build/assets/index-DJwfuW5X.css"
  },
  "/_build/assets/index-DwNX6k4z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c569-G/5eOQ8LNGzGWvxgP/PGES0DDG4"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 50537,
    "path": "../public/_build/assets/index-DwNX6k4z.js"
  },
  "/_build/assets/index-DzJJJ_2m.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"69a9-TtJLTLwkO54YV2PUwy3cb6Bk0Ao"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 27049,
    "path": "../public/_build/assets/index-DzJJJ_2m.css"
  },
  "/_build/assets/index-MiITI37N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"101d-Gw0/i5Uf6qWTmWXlTNW9hZzuLa8"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 4125,
    "path": "../public/_build/assets/index-MiITI37N.js"
  },
  "/_build/assets/index-XBzuS4q3.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1558-yRfEPTZmDhvwpQQaMYDMV1nxYaU"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 5464,
    "path": "../public/_build/assets/index-XBzuS4q3.css"
  },
  "/_build/assets/index-eBOtcmCM.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"3343-1S9WdHYDkhO7ySx+pU9m4k9biYc"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 13123,
    "path": "../public/_build/assets/index-eBOtcmCM.css"
  },
  "/_build/assets/index-qIxOCzsr.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1be1-EVQE0/Q7wjtETSCdVjoYzjFSORw"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 7137,
    "path": "../public/_build/assets/index-qIxOCzsr.css"
  },
  "/_build/assets/language-picker-gzo85X_t.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6c6-EcWfX6pUMRRq7gtZnNxnEBcxWQc"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1734,
    "path": "../public/_build/assets/language-picker-gzo85X_t.js"
  },
  "/_build/assets/language-picker-pPcoMiyM.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"dfe-pNQrQnuOD5DtzYDdQsCe7VNJ/Kk"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 3582,
    "path": "../public/_build/assets/language-picker-pPcoMiyM.css"
  },
  "/_build/assets/legal-DdwOx0By.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"67f-sO9O4tMumdTJHHqoqG2Jphe1RWo"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 1663,
    "path": "../public/_build/assets/legal-DdwOx0By.js"
  },
  "/_build/assets/locale-links-CwHJFdEx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3dc-r2PT9UvT+HjHkI0Fyg3oYCeStbA"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 988,
    "path": "../public/_build/assets/locale-links-CwHJFdEx.js"
  },
  "/_build/assets/logo-ornate-dark--_3MOe05.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"365-nM6IMItMD3Nu8Et13LWh0WZd2lY"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 869,
    "path": "../public/_build/assets/logo-ornate-dark--_3MOe05.js"
  },
  "/_build/assets/modal-DkVoi4N_.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"be2-DgXkQXFFOPw7qpl4PzDtkIXhy6U"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 3042,
    "path": "../public/_build/assets/modal-DkVoi4N_.css"
  },
  "/_build/assets/modal-ENREEY1o.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9d2d-QStX4boW2/CToSSw2Dy3dNyoRNw"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 40237,
    "path": "../public/_build/assets/modal-ENREEY1o.js"
  },
  "/_build/assets/opencode-comparison-min-CVvlPQHf.mp4": {
    "type": "video/mp4",
    "etag": '"d04f-li4OeanPVBSTamYU23ah+pM3FcY"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 53327,
    "path": "../public/_build/assets/opencode-comparison-min-CVvlPQHf.mp4"
  },
  "/_build/assets/opencode-comparison-poster-CkF8R-Ns.png": {
    "type": "image/png",
    "etag": '"f4f2-iUjUQjNftooJ28Xzkf2/xKSmbYs"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 62706,
    "path": "../public/_build/assets/opencode-comparison-poster-CkF8R-Ns.png"
  },
  "/_build/assets/opencode-logo-dark-BZVhyGa-.png": {
    "type": "image/png",
    "etag": '"1e85-0eUpmv+kpxWRNKw935fM94IxsfQ"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7813,
    "path": "../public/_build/assets/opencode-logo-dark-BZVhyGa-.png"
  },
  "/_build/assets/opencode-logo-light-DGBlduLU.png": {
    "type": "image/png",
    "etag": '"1e7c-lBCprPdPsbIsvJ7gniyTPcYkdl4"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 7804,
    "path": "../public/_build/assets/opencode-logo-light-DGBlduLU.png"
  },
  "/_build/assets/opencode-min-CoHoh45T.mp4": {
    "type": "video/mp4",
    "etag": '"13a85-0ZHLmNTYmuD0yu2NR13eqraUkZg"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 80517,
    "path": "../public/_build/assets/opencode-min-CoHoh45T.mp4"
  },
  "/_build/assets/opencode-poster-CDb66YTt.png": {
    "type": "image/png",
    "etag": '"16d6a-+yxtLdcEHT0OyMeynKSYvPsbILU"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 93546,
    "path": "../public/_build/assets/opencode-poster-CDb66YTt.png"
  },
  "/_build/assets/preview-opencode-logo-dark-CRYUkqDd.png": {
    "type": "image/png",
    "etag": '"243b-fvdGd9Oa+/eC1xY1bIsQn28A5GA"',
    "mtime": "2026-12-26T05:59:56.450Z",
    "size": 9275,
    "path": "../public/_build/assets/preview-opencode-logo-dark-CRYUkqDd.png"
  },
  "/_build/assets/query-BzeN8g1a.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5940-916otIBLKa27CGCPAXfIokposKc"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 22848,
    "path": "../public/_build/assets/query-BzeN8g1a.js"
  },
  "/_build/assets/screenshot-splash-BB-YURta.png": {
    "type": "image/png",
    "etag": '"196d5-eg33xvLtzmclRcArNCh2G+g7i6U"',
    "mtime": "2026-12-26T05:59:56.432Z",
    "size": 104149,
    "path": "../public/_build/assets/screenshot-splash-BB-YURta.png"
  },
  "/_build/assets/server-runtime-Mfs0mq9h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"79e7-y/DanVSrWcwTrHTlPdzInPin/rk"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 31207,
    "path": "../public/_build/assets/server-runtime-Mfs0mq9h.js"
  },
  "/_build/assets/temp-Cw6MPGAf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2a27-Lftwuz28X9g2vYdVZPKRgIXk8yI"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 10791,
    "path": "../public/_build/assets/temp-Cw6MPGAf.js"
  },
  "/_build/assets/workspace-B0c4sv11.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"11fa-DyEhFdK42xqB7Wc1qWW+G5ravO4"',
    "mtime": "2026-12-26T05:59:56.457Z",
    "size": 4602,
    "path": "../public/_build/assets/workspace-B0c4sv11.css"
  },
  "/_build/assets/workspace-BWCz8GHR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"427d-0uiL6k8rAJMHch6DJgaEgdHBg4c"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 17021,
    "path": "../public/_build/assets/workspace-BWCz8GHR.js"
  },
  "/_build/assets/workspace-muDapQNN.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"1365-RkPrQYj3e/3m+zr7r+ENItpaO7Y"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 4965,
    "path": "../public/_build/assets/workspace-muDapQNN.css"
  },
  "/_build/assets/workspace-oqqVA6Gb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1c62-8ong7ifAq/QvJBKHZ9k9jnWOoBQ"',
    "mtime": "2026-12-26T05:59:56.458Z",
    "size": 7266,
    "path": "../public/_build/assets/workspace-oqqVA6Gb.js"
  }
};
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
const NullProtoObj = /* @__PURE__ */ (() => {
  const e = function() {
  };
  return e.prototype = /* @__PURE__ */ Object.create(null), Object.freeze(e.prototype), e;
})();
function lazyInherit(target, source, sourceKey) {
  for (const key of [...Object.getOwnPropertyNames(source), ...Object.getOwnPropertySymbols(source)]) {
    if (key === "constructor") continue;
    const targetDesc = Object.getOwnPropertyDescriptor(target, key);
    const desc = Object.getOwnPropertyDescriptor(source, key);
    let modified = false;
    if (desc.get) {
      modified = true;
      desc.get = targetDesc?.get || function() {
        return this[sourceKey][key];
      };
    }
    if (desc.set) {
      modified = true;
      desc.set = targetDesc?.set || function(value) {
        this[sourceKey][key] = value;
      };
    }
    if (!targetDesc?.value && typeof desc.value === "function") {
      modified = true;
      desc.value = function(...args) {
        return this[sourceKey][key](...args);
      };
    }
    if (modified) Object.defineProperty(target, key, desc);
  }
}
const FastURL = /* @__PURE__ */ (() => {
  const NativeURL = globalThis.URL;
  const FastURL$1 = class URL {
    #url;
    #href;
    #protocol;
    #host;
    #pathname;
    #search;
    #searchParams;
    #pos;
    constructor(url) {
      if (typeof url === "string") this.#href = url;
      else {
        this.#protocol = url.protocol;
        this.#host = url.host;
        this.#pathname = url.pathname;
        this.#search = url.search;
      }
    }
    static [Symbol.hasInstance](val) {
      return val instanceof NativeURL;
    }
    get _url() {
      if (this.#url) return this.#url;
      this.#url = new NativeURL(this.href);
      this.#href = void 0;
      this.#protocol = void 0;
      this.#host = void 0;
      this.#pathname = void 0;
      this.#search = void 0;
      this.#searchParams = void 0;
      this.#pos = void 0;
      return this.#url;
    }
    get href() {
      if (this.#url) return this.#url.href;
      if (!this.#href) this.#href = `${this.#protocol || "http:"}//${this.#host || "localhost"}${this.#pathname || "/"}${this.#search || ""}`;
      return this.#href;
    }
    #getPos() {
      if (!this.#pos) {
        const url = this.href;
        const protoIndex = url.indexOf("://");
        const pathnameIndex = protoIndex === -1 ? -1 : url.indexOf("/", protoIndex + 4);
        this.#pos = [
          protoIndex,
          pathnameIndex,
          pathnameIndex === -1 ? -1 : url.indexOf("?", pathnameIndex)
        ];
      }
      return this.#pos;
    }
    get pathname() {
      if (this.#url) return this.#url.pathname;
      if (this.#pathname === void 0) {
        const [, pathnameIndex, queryIndex] = this.#getPos();
        if (pathnameIndex === -1) return this._url.pathname;
        this.#pathname = this.href.slice(pathnameIndex, queryIndex === -1 ? void 0 : queryIndex);
      }
      return this.#pathname;
    }
    get search() {
      if (this.#url) return this.#url.search;
      if (this.#search === void 0) {
        const [, pathnameIndex, queryIndex] = this.#getPos();
        if (pathnameIndex === -1) return this._url.search;
        const url = this.href;
        this.#search = queryIndex === -1 || queryIndex === url.length - 1 ? "" : url.slice(queryIndex);
      }
      return this.#search;
    }
    get searchParams() {
      if (this.#url) return this.#url.searchParams;
      if (!this.#searchParams) this.#searchParams = new URLSearchParams(this.search);
      return this.#searchParams;
    }
    get protocol() {
      if (this.#url) return this.#url.protocol;
      if (this.#protocol === void 0) {
        const [protocolIndex] = this.#getPos();
        if (protocolIndex === -1) return this._url.protocol;
        this.#protocol = this.href.slice(0, protocolIndex + 1);
      }
      return this.#protocol;
    }
    toString() {
      return this.href;
    }
    toJSON() {
      return this.href;
    }
  };
  lazyInherit(FastURL$1.prototype, NativeURL.prototype, "_url");
  Object.setPrototypeOf(FastURL$1.prototype, NativeURL.prototype);
  Object.setPrototypeOf(FastURL$1, NativeURL);
  return FastURL$1;
})();
const FastResponse = Response;
const kEventNS = "h3.internal.event.";
const kEventRes = /* @__PURE__ */ Symbol.for(`${kEventNS}res`);
const kEventResHeaders = /* @__PURE__ */ Symbol.for(`${kEventNS}res.headers`);
var H3Event = class {
  app;
  req;
  url;
  context;
  static __is_event__ = true;
  constructor(req, context, app) {
    this.context = context || req.context || new NullProtoObj();
    this.req = req;
    this.app = app;
    const _url = req._url;
    this.url = _url && _url instanceof URL ? _url : new FastURL(req.url);
  }
  get res() {
    return this[kEventRes] ||= new H3EventResponse();
  }
  get runtime() {
    return this.req.runtime;
  }
  waitUntil(promise) {
    this.req.waitUntil?.(promise);
  }
  toString() {
    return `[${this.req.method}] ${this.req.url}`;
  }
  toJSON() {
    return this.toString();
  }
  get node() {
    return this.req.runtime?.node;
  }
  get headers() {
    return this.req.headers;
  }
  get path() {
    return this.url.pathname + this.url.search;
  }
  get method() {
    return this.req.method;
  }
};
var H3EventResponse = class {
  status;
  statusText;
  get headers() {
    return this[kEventResHeaders] ||= new Headers();
  }
};
const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) return defaultStatusCode;
  if (typeof statusCode === "string") statusCode = +statusCode;
  if (statusCode < 100 || statusCode > 599) return defaultStatusCode;
  return statusCode;
}
var HTTPError = class HTTPError2 extends Error {
  get name() {
    return "HTTPError";
  }
  status;
  statusText;
  headers;
  cause;
  data;
  body;
  unhandled;
  static isError(input) {
    return input instanceof Error && input?.name === "HTTPError";
  }
  static status(status, statusText, details) {
    return new HTTPError2({
      ...details,
      statusText,
      status
    });
  }
  constructor(arg1, arg2) {
    let messageInput;
    let details;
    if (typeof arg1 === "string") {
      messageInput = arg1;
      details = arg2;
    } else details = arg1;
    const status = sanitizeStatusCode(details?.status || details?.cause?.status || details?.status || details?.statusCode, 500);
    const statusText = sanitizeStatusMessage(details?.statusText || details?.cause?.statusText || details?.statusText || details?.statusMessage);
    const message = messageInput || details?.message || details?.cause?.message || details?.statusText || details?.statusMessage || [
      "HTTPError",
      status,
      statusText
    ].filter(Boolean).join(" ");
    super(message, { cause: details });
    this.cause = details;
    Error.captureStackTrace?.(this, this.constructor);
    this.status = status;
    this.statusText = statusText || void 0;
    const rawHeaders = details?.headers || details?.cause?.headers;
    this.headers = rawHeaders ? new Headers(rawHeaders) : void 0;
    this.unhandled = details?.unhandled ?? details?.cause?.unhandled ?? void 0;
    this.data = details?.data;
    this.body = details?.body;
  }
  get statusCode() {
    return this.status;
  }
  get statusMessage() {
    return this.statusText;
  }
  toJSON() {
    const unhandled = this.unhandled;
    return {
      status: this.status,
      statusText: this.statusText,
      unhandled,
      message: unhandled ? "HTTPError" : this.message,
      data: unhandled ? void 0 : this.data,
      ...unhandled ? void 0 : this.body
    };
  }
};
function isJSONSerializable(value, _type) {
  if (value === null || value === void 0) return true;
  if (_type !== "object") return _type === "boolean" || _type === "number" || _type === "string";
  if (typeof value.toJSON === "function") return true;
  if (Array.isArray(value)) return true;
  if (typeof value.pipe === "function" || typeof value.pipeTo === "function") return false;
  if (value instanceof NullProtoObj) return true;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
const kNotFound = /* @__PURE__ */ Symbol.for("h3.notFound");
const kHandled = /* @__PURE__ */ Symbol.for("h3.handled");
function toResponse(val, event, config = {}) {
  if (typeof val?.then === "function") return (val.catch?.((error) => error) || Promise.resolve(val)).then((resolvedVal) => toResponse(resolvedVal, event, config));
  const response = prepareResponse(val, event, config);
  if (typeof response?.then === "function") return toResponse(response, event, config);
  const { onResponse: onResponse$1 } = config;
  return onResponse$1 ? Promise.resolve(onResponse$1(response, event)).then(() => response) : response;
}
var HTTPResponse = class {
  #headers;
  #init;
  body;
  constructor(body, init) {
    this.body = body;
    this.#init = init;
  }
  get status() {
    return this.#init?.status || 200;
  }
  get statusText() {
    return this.#init?.statusText || "OK";
  }
  get headers() {
    return this.#headers ||= new Headers(this.#init?.headers);
  }
};
function prepareResponse(val, event, config, nested) {
  if (val === kHandled) return new FastResponse(null);
  if (val === kNotFound) val = new HTTPError({
    status: 404,
    message: `Cannot find any route matching [${event.req.method}] ${event.url}`
  });
  if (val && val instanceof Error) {
    const isHTTPError = HTTPError.isError(val);
    const error = isHTTPError ? val : new HTTPError(val);
    if (!isHTTPError) {
      error.unhandled = true;
      if (val?.stack) error.stack = val.stack;
    }
    if (error.unhandled && !config.silent) console.error(error);
    const { onError: onError$1 } = config;
    return onError$1 && !nested ? Promise.resolve(onError$1(error, event)).catch((error$1) => error$1).then((newVal) => prepareResponse(newVal ?? val, event, config, true)) : errorResponse(error, config.debug);
  }
  const preparedRes = event[kEventRes];
  const preparedHeaders = preparedRes?.[kEventResHeaders];
  if (!(val instanceof Response)) {
    const res = prepareResponseBody(val, event, config);
    const status = res.status || preparedRes?.status;
    return new FastResponse(nullBody(event.req.method, status) ? null : res.body, {
      status,
      statusText: res.statusText || preparedRes?.statusText,
      headers: res.headers && preparedHeaders ? mergeHeaders$1(res.headers, preparedHeaders) : res.headers || preparedHeaders
    });
  }
  if (!preparedHeaders || nested || !val.ok) return val;
  try {
    mergeHeaders$1(val.headers, preparedHeaders, val.headers);
    return val;
  } catch {
    return new FastResponse(nullBody(event.req.method, val.status) ? null : val.body, {
      status: val.status,
      statusText: val.statusText,
      headers: mergeHeaders$1(val.headers, preparedHeaders)
    });
  }
}
function mergeHeaders$1(base, overrides, target = new Headers(base)) {
  for (const [name, value] of overrides) if (name === "set-cookie") target.append(name, value);
  else target.set(name, value);
  return target;
}
const frozenHeaders = () => {
  throw new Error("Headers are frozen");
};
var FrozenHeaders = class extends Headers {
  constructor(init) {
    super(init);
    this.set = this.append = this.delete = frozenHeaders;
  }
};
const emptyHeaders = /* @__PURE__ */ new FrozenHeaders({ "content-length": "0" });
const jsonHeaders = /* @__PURE__ */ new FrozenHeaders({ "content-type": "application/json;charset=UTF-8" });
function prepareResponseBody(val, event, config) {
  if (val === null || val === void 0) return {
    body: "",
    headers: emptyHeaders
  };
  const valType = typeof val;
  if (valType === "string") return { body: val };
  if (val instanceof Uint8Array) {
    event.res.headers.set("content-length", val.byteLength.toString());
    return { body: val };
  }
  if (val instanceof HTTPResponse || val?.constructor?.name === "HTTPResponse") return val;
  if (isJSONSerializable(val, valType)) return {
    body: JSON.stringify(val, void 0, config.debug ? 2 : void 0),
    headers: jsonHeaders
  };
  if (valType === "bigint") return {
    body: val.toString(),
    headers: jsonHeaders
  };
  if (val instanceof Blob) {
    const headers2 = new Headers({
      "content-type": val.type,
      "content-length": val.size.toString()
    });
    let filename = val.name;
    if (filename) {
      filename = encodeURIComponent(filename);
      headers2.set("content-disposition", `filename="${filename}"; filename*=UTF-8''${filename}`);
    }
    return {
      body: val.stream(),
      headers: headers2
    };
  }
  if (valType === "symbol") return { body: val.toString() };
  if (valType === "function") return { body: `${val.name}()` };
  return { body: val };
}
function nullBody(method, status) {
  return method === "HEAD" || status === 100 || status === 101 || status === 102 || status === 204 || status === 205 || status === 304;
}
function errorResponse(error, debug) {
  return new FastResponse(JSON.stringify({
    ...error.toJSON(),
    stack: debug && error.stack ? error.stack.split("\n").map((l) => l.trim()) : void 0
  }, void 0, debug ? 2 : void 0), {
    status: error.status,
    statusText: error.statusText,
    headers: error.headers ? mergeHeaders$1(jsonHeaders, error.headers) : new Headers(jsonHeaders)
  });
}
function callMiddleware(event, middleware, handler, index = 0) {
  if (index === middleware.length) return handler(event);
  const fn = middleware[index];
  let nextCalled;
  let nextResult;
  const next = () => {
    if (nextCalled) return nextResult;
    nextCalled = true;
    nextResult = callMiddleware(event, middleware, handler, index + 1);
    return nextResult;
  };
  const ret = fn(event, next);
  return isUnhandledResponse(ret) ? next() : typeof ret?.then === "function" ? ret.then((resolved) => isUnhandledResponse(resolved) ? next() : resolved) : ret;
}
function isUnhandledResponse(val) {
  return val === void 0 || val === kNotFound;
}
function toRequest(input, options) {
  if (typeof input === "string") {
    let url = input;
    if (url[0] === "/") {
      const host = "localhost";
      url = `${"http"}://${host}${url}`;
    }
    return new Request(url, options);
  } else if (input instanceof URL) return new Request(input, options);
  return input;
}
function defineHandler(input) {
  if (typeof input === "function") return handlerWithFetch(input);
  const handler = input.handler || (input.fetch ? function _fetchHandler(event) {
    return input.fetch(event.req);
  } : NoHandler);
  return Object.assign(handlerWithFetch(input.middleware?.length ? function _handlerMiddleware(event) {
    return callMiddleware(event, input.middleware, handler);
  } : handler), input);
}
function handlerWithFetch(handler) {
  if ("fetch" in handler) return handler;
  return Object.assign(handler, { fetch: (req) => {
    if (typeof req === "string") req = new URL(req, "http://_");
    if (req instanceof URL) req = new Request(req);
    const event = new H3Event(req);
    try {
      return Promise.resolve(toResponse(handler(event), event));
    } catch (error) {
      return Promise.resolve(toResponse(error, event));
    }
  } });
}
function defineLazyEventHandler(loader) {
  let handler;
  let promise;
  const resolveLazyHandler = () => {
    if (handler) return Promise.resolve(handler);
    return promise ??= Promise.resolve(loader()).then((r) => {
      handler = toEventHandler(r) || toEventHandler(r.default);
      if (typeof handler !== "function") throw new TypeError("Invalid lazy handler", { cause: { resolved: r } });
      return handler;
    });
  };
  return defineHandler(function lazyHandler(event) {
    return handler ? handler(event) : resolveLazyHandler().then((r) => r(event));
  });
}
function toEventHandler(handler) {
  if (typeof handler === "function") return handler;
  if (typeof handler?.handler === "function") return handler.handler;
  if (typeof handler?.fetch === "function") return function _fetchHandler(event) {
    return handler.fetch(event.req);
  };
}
const NoHandler = () => kNotFound;
var H3Core = class {
  config;
  "~middleware";
  "~routes" = [];
  constructor(config = {}) {
    this["~middleware"] = [];
    this.config = config;
    this.fetch = this.fetch.bind(this);
    this.handler = this.handler.bind(this);
  }
  fetch(request) {
    return this["~request"](request);
  }
  handler(event) {
    const route = this["~findRoute"](event);
    if (route) {
      event.context.params = route.params;
      event.context.matchedRoute = route.data;
    }
    const routeHandler = route?.data.handler || NoHandler;
    const middleware = this["~getMiddleware"](event, route);
    return middleware.length > 0 ? callMiddleware(event, middleware, routeHandler) : routeHandler(event);
  }
  "~request"(request, context) {
    const event = new H3Event(request, context, this);
    let handlerRes;
    try {
      if (this.config.onRequest) {
        const hookRes = this.config.onRequest(event);
        handlerRes = typeof hookRes?.then === "function" ? hookRes.then(() => this.handler(event)) : this.handler(event);
      } else handlerRes = this.handler(event);
    } catch (error) {
      handlerRes = Promise.reject(error);
    }
    return toResponse(handlerRes, event, this.config);
  }
  "~findRoute"(_event) {
  }
  "~addRoute"(_route) {
    this["~routes"].push(_route);
  }
  "~getMiddleware"(_event, route) {
    const routeMiddleware = route?.data.middleware;
    const globalMiddleware = this["~middleware"];
    return routeMiddleware ? [...globalMiddleware, ...routeMiddleware] : globalMiddleware;
  }
};
function callHooks(hooks, args, startIndex, task) {
  for (let i = startIndex; i < hooks.length; i += 1) try {
    const result = task ? task.run(() => hooks[i](...args)) : hooks[i](...args);
    if (result instanceof Promise) return result.then(() => callHooks(hooks, args, i + 1, task));
  } catch (error) {
    return Promise.reject(error);
  }
}
var HookableCore = class {
  _hooks;
  constructor() {
    this._hooks = {};
  }
  hook(name, fn) {
    if (!name || typeof fn !== "function") return () => {
    };
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(fn);
    return () => {
      if (fn) {
        this.removeHook(name, fn);
        fn = void 0;
      }
    };
  }
  removeHook(name, function_) {
    const hooks = this._hooks[name];
    if (hooks) {
      const index = hooks.indexOf(function_);
      if (index !== -1) hooks.splice(index, 1);
      if (hooks.length === 0) this._hooks[name] = void 0;
    }
  }
  callHook(name, ...args) {
    const hooks = this._hooks[name];
    if (!hooks || hooks.length === 0) return;
    return callHooks(hooks, args, 0);
  }
};
const global = globalThis;
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled;
  const status = error.status || 500;
  const url = event.url || new URL(event.req.url);
  if (status === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.req.method}] ${url}
`, error);
  }
  const headers2 = {
    "content-type": "application/json",
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "no-referrer",
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  if (status === 404 || !event.res.headers.has("cache-control")) {
    headers2["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    status,
    statusText: error.statusText,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status,
    statusText: error.statusText,
    headers: headers2,
    body
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
const headers = ((m) => function headersRouteRule(event) {
  for (const [key, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key, value);
  }
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/_build/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/");
    s.length - 1;
    if (s[1] === "_build") {
      if (s[2] === "assets") {
        r.unshift({ data: $0, params: { "_": s.slice(3).join("/") } });
      }
    }
    return r;
  };
})();
const _lazy_VS5bm4 = defineLazyEventHandler(() => Promise.resolve().then(function() {
  return ssrRenderer$1;
}));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_VS5bm4 };
  return ((_m, p) => {
    return { data, params: { "_": p.slice(1) } };
  });
})();
function useNitroApp() {
  return useNitroApp.__instance__ ??= initNitroApp();
}
function useNitroHooks() {
  const nitroApp = useNitroApp();
  const hooks = nitroApp.hooks;
  if (hooks) {
    return hooks;
  }
  return nitroApp.hooks = new HookableCore();
}
function initNitroApp() {
  const nitroApp = createNitroApp();
  globalThis.__nitro__ = nitroApp;
  return nitroApp;
}
function createNitroApp() {
  const hooks = void 0;
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({
          error,
          context: errorCtx
        });
      }
    }
  };
  const h3App = createH3App({ onError(error, event) {
    return errorHandler(error, event);
  } });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  const app = {
    fetch: appHandler,
    h3: h3App,
    hooks,
    captureError
  };
  return app;
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  {
    h3App["~getMiddleware"] = (event, route) => {
      const pathname = event.url.pathname;
      const method = event.req.method;
      const middleware = [];
      {
        const routeRules = getRouteRules(method, pathname);
        event.context.routeRules = routeRules?.routeRules;
        if (routeRules?.routeRuleMiddleware.length) {
          middleware.push(...routeRules.routeRuleMiddleware);
        }
      }
      if (route?.data?.middleware?.length) {
        middleware.push(...route.data.middleware);
      }
      return middleware;
    };
  }
  return h3App;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  for (const rule of Object.values(routeRules)) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
function createHandler(hooks) {
  const nitroApp = useNitroApp();
  const nitroHooks = useNitroHooks();
  return {
    async fetch(request, env, context) {
      const ctxExt = {};
      const url = new URL(request.url);
      if (hooks.fetch) {
        const res = await hooks.fetch(request, env, context, url, ctxExt);
        if (res) {
          return res;
        }
      }
      return fetchHandler(request, env, context, url, nitroApp);
    },
    scheduled(controller, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
        controller,
        env,
        context
      }));
    },
    email(message, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:email", {
        message,
        event: message,
        env,
        context
      }));
    },
    queue(batch, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
        batch,
        event: batch,
        env,
        context
      }));
    },
    tail(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
        traces,
        env,
        context
      }));
    },
    trace(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
        traces,
        env,
        context
      }));
    }
  };
}
async function fetchHandler(cfReq, env, context, url = new URL(cfReq.url), nitroApp = useNitroApp(), ctxExt) {
  globalThis.__env__ = env;
  const req = cfReq;
  req.runtime ??= { name: "cloudflare" };
  req.runtime.cloudflare ??= {
    context,
    env
  };
  req.waitUntil = context.waitUntil.bind(context);
  return nitroApp.fetch(req);
}
const cloudflareModule = createHandler({ fetch(request, env, context, url) {
  if (env.ASSETS && isPublicAssetURL(url.pathname)) {
    return env.ASSETS.fetch(request);
  }
} });
function fetchViteEnv(viteEnvName, input, init) {
  const envs = globalThis.__nitro_vite_envs__ || {};
  const viteEnv = envs[viteEnvName];
  if (!viteEnv) {
    throw HTTPError.status(404);
  }
  return Promise.resolve(viteEnv.fetch(toRequest(input, init)));
}
function ssrRenderer({ req }) {
  return fetchViteEnv("ssr", req);
}
const ssrRenderer$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ssrRenderer
}, Symbol.toStringTag, { value: "Module" }));
export {
  FastURL as F,
  NullProtoObj as N,
  cloudflareModule as default,
  global as g
};
