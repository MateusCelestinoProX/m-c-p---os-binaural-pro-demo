# Graph Report - m-c-p---os-binaural-pro-demo  (2026-12-05)

## Corpus Check
- 9 files · ~87,357 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2371 nodes · 5389 edges · 133 communities (68 shown, 58 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d175cda5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- three.min.js
- At
- tn
- U
- s
- vt
- .setAttribute
- sn
- St
- ws
- app.js
- gt
- eh
- Lt
- Lc
- .multiplyScalar
- as
- Ce
- bind
- .intersectMeshes
- .z
- .dispatchEvent
- kl
- .invert
- .constructor
- fe
- yc
- .copy
- copy
- Wn
- it
- Ne
- yt
- ar
- V
- mr
- pt
- jc
- xc
- tn
- bt
- _a
- se
- ks
- .applyMatrix4
- nl
- re
- rh
- be
- bl
- zt
- ._update
- package.json
- Xe
- ht
- Jr
- 🛠️ Arquitetura Técnica
- W
- le
- mc
- ml
- yo
- setupTrackEventListeners
- e
- en
- q
- la
- parseObject
- nc
- ol
- setMasterVolume
- K
- ds
- Na
- hl
- .constructor
- parse
- .x
- Al
- ct
- mo
- .setHSL
- manifest.json
- initBackground
- gr
- fl
- syncDesktopPlaylistState
- ei
- ia
- ge
- vercel.json
- unlockAppWithTracks
- i
- Rl
- .fromJSON
- _s
- Kn
- .toJSON
- pl
- zl
- setupWallpaperControls
- ic
- Mh
- vi
- rc
- Zc
- .constructor
- clone
- drawVisualizer
- ms
- jt
- sw.js
- constructor
- fr
- xe
- ss
- cs
- Do
- .copyLinearToSRGB
- fo
- hs
- Yl
- zo
- bo

## God Nodes (most connected - your core abstractions)
1. `_` - 208 edges
2. `Lt` - 135 edges
3. `copy()` - 128 edges
4. `vt` - 90 edges
5. `ws()` - 70 edges
6. `tn` - 65 edges
7. `St` - 60 edges
8. `Ce` - 59 edges
9. `sn` - 53 edges
10. `se` - 49 edges

## Surprising Connections (you probably didn't know these)
- `xi()` --indirect_call--> `f()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `ws()` --indirect_call--> `R()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `et()` --indirect_call--> `S()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `et()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `xs()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js

## Import Cycles
- None detected.

## Communities (133 total, 58 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (60): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+52 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (46): _, ae(), at, bs(), bt(), ct(), dt, Ei (+38 more)

### Community 2 - "three.min.js"
Cohesion: 0.04
Nodes (25): bi(), bs, $c(), er(), fi(), Ga, Hi(), hr() (+17 more)

### Community 5 - "U"
Cohesion: 0.05
Nodes (15): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+7 more)

### Community 6 - "s"
Cohesion: 0.24
Nodes (12): s(), l(), o(), i(), a(), a(), s(), l() (+4 more)

### Community 8 - ".setAttribute"
Cohesion: 0.17
Nodes (6): ca, v(), mn, i(), p(), yn()

### Community 9 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 11 - "ws"
Cohesion: 0.14
Nodes (16): L(), C(), f(), m(), mt(), setValue(), _t, ws() (+8 more)

### Community 12 - "app.js"
Cohesion: 0.05
Nodes (36): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgDim, bgLayerActive, bgLayerNext, bgSlideshow (+28 more)

### Community 13 - "gt"
Cohesion: 0.21
Nodes (17): j(), tt(), O(), ps(), B(), I(), J(), K() (+9 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 17 - ".multiplyScalar"
Cohesion: 0.14
Nodes (4): S(), A(), setDirection(), setFromCamera()

### Community 18 - "as"
Cohesion: 0.14
Nodes (4): as(), ec, is(), os()

### Community 19 - "Ce"
Cohesion: 0.09
Nodes (4): Ee(), Te(), Ce, sh

### Community 22 - ".z"
Cohesion: 0.07
Nodes (6): Gs(), Hs(), Os(), qs(), Rt(), Xs()

### Community 23 - ".dispatchEvent"
Cohesion: 0.16
Nodes (4): Re(), gs, v(), ys

### Community 25 - ".invert"
Cohesion: 0.09
Nodes (8): _e(), Se(), we(), yi(), qn, Si(), ti, updateMatrixWorld()

### Community 26 - ".constructor"
Cohesion: 0.14
Nodes (18): d(), u(), y(), gi(), v(), mi(), g(), p() (+10 more)

### Community 27 - "fe"
Cohesion: 0.12
Nodes (3): me(), pe, fe

### Community 29 - ".copy"
Cohesion: 0.06
Nodes (15): er, he(), ji(), ke, Lt, nn(), Ot, sr() (+7 more)

### Community 30 - "copy"
Cohesion: 0.11
Nodes (3): ai, copy(), sc

### Community 31 - "Wn"
Cohesion: 0.11
Nodes (23): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fromCubemap() (+15 more)

### Community 32 - "it"
Cohesion: 0.13
Nodes (4): Ds(), it, St, ui()

### Community 35 - "ar"
Cohesion: 0.13
Nodes (4): ar, dr(), pr(), _r

### Community 36 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 37 - "mr"
Cohesion: 0.14
Nodes (4): kt(), mr, Ut(), yr

### Community 42 - "bt"
Cohesion: 0.14
Nodes (6): Aa, bt, ii, li(), parseTextures(), Ra

### Community 46 - ".applyMatrix4"
Cohesion: 0.07
Nodes (5): ri(), Ea(), jn(), ls(), xs

### Community 50 - "be"
Cohesion: 0.21
Nodes (6): be(), gt, rn, l(), h(), l()

### Community 52 - "zt"
Cohesion: 0.24
Nodes (4): Ie(), Ne(), or, zt

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "Xe"
Cohesion: 0.10
Nodes (21): Ah, ao(), co(), eo(), fh, go, ho(), io() (+13 more)

### Community 56 - "ht"
Cohesion: 0.40
Nodes (3): ht(), setFromCartesianCoords(), setFromVector3()

### Community 57 - "Jr"
Cohesion: 0.22
Nodes (7): Vr(), Jr(), kr(), nr(), qr(), vr(), zr()

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.06
Nodes (14): bi(), Fs(), _i(), on, pn, pt, Si(), Ti() (+6 more)

### Community 63 - "yo"
Cohesion: 0.14
Nodes (3): jo, qo, yo

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.22
Nodes (14): applyTrackAudioSettings(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), safePlayTrack(), scheduleOrApplySeek() (+6 more)

### Community 65 - "e"
Cohesion: 0.33
Nodes (4): cl, load(), or(), e()

### Community 67 - "q"
Cohesion: 0.25
Nodes (3): p(), q, zi()

### Community 69 - "parseObject"
Cohesion: 0.10
Nodes (7): fa, $l, parseObject(), Rs, ta, tc, Vs

### Community 72 - "ol"
Cohesion: 0.15
Nodes (4): ol, setTexturePath(), uc, vc

### Community 73 - "setMasterVolume"
Cohesion: 0.32
Nodes (8): calculateDecibels(), setMasterBoost(), setMasterVolume(), setupMasterBoostControls(), setupMasterVolumeControls(), setupSoundMasterWidget(), toggleMasterBoost(), toggleMasterMute()

### Community 74 - "K"
Cohesion: 0.15
Nodes (5): br, K, kr, nr, zr

### Community 75 - "ds"
Cohesion: 0.17
Nodes (14): ds(), F(), G(), k(), V(), z(), s(), F() (+6 more)

### Community 76 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 77 - "hl"
Cohesion: 0.22
Nodes (5): hl, parseImages(), sl, ul, o()

### Community 79 - ".constructor"
Cohesion: 0.13
Nodes (5): cs, is, rr, Ys(), Mt()

### Community 80 - "parse"
Cohesion: 0.29
Nodes (6): bindSkeletons(), il(), parse(), parseAnimations(), parseSkeletons(), pc

### Community 83 - "ct"
Cohesion: 0.09
Nodes (4): ct(), es(), ns(), qc

### Community 84 - "mo"
Cohesion: 0.38
Nodes (3): mo(), l(), po

### Community 85 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.43
Nodes (8): getRandomGalleryFromPool(), initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack(), startBgInterval(), updateIndicator()

### Community 90 - "syncDesktopPlaylistState"
Cohesion: 0.33
Nodes (9): applyDesktopTrackFilters(), escapeHtml(), formatTimeMMSS(), renderDesktopPlaylist(), renderTracks(), setupDesktopKeyboardNavigation(), setupDesktopPlayerToolbar(), syncDesktopPlaylistState() (+1 more)

### Community 91 - "ei"
Cohesion: 0.10
Nodes (8): dispose(), ei, Et, ni, rt, Tt, Tt(), yi()

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "unlockAppWithTracks"
Cohesion: 0.24
Nodes (12): applyPendingCachedSrcIfIdle(), checkAllCachesAndStartDownloads(), ensureTrackCachedSource(), getCachedAudio(), hasCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload() (+4 more)

### Community 97 - "i"
Cohesion: 0.21
Nodes (9): ze, br(), i(), je, c(), oi(), r(), n() (+1 more)

### Community 99 - ".fromJSON"
Cohesion: 0.14
Nodes (3): dl, oc, parseGeometries()

### Community 102 - "Kn"
Cohesion: 0.11
Nodes (4): fs, Jl, Kn, vl()

### Community 103 - ".toJSON"
Cohesion: 0.12
Nodes (3): ac, r(), el

### Community 105 - "zl"
Cohesion: 0.22
Nodes (3): n(), parseShapes(), zl

### Community 106 - "setupWallpaperControls"
Cohesion: 0.60
Nodes (5): applyBackgroundAtmosphere(), setupWallpaperControls(), applyFilter(), renderBgCards(), selectBackground()

### Community 113 - ".constructor"
Cohesion: 0.40
Nodes (3): v(), tr, R()

### Community 114 - "clone"
Cohesion: 0.12
Nodes (4): clone(), ts(), Wl, Xn()

### Community 119 - "constructor"
Cohesion: 0.09
Nodes (11): ci, constructor(), Da, en, t(), hh, pi(), p() (+3 more)

### Community 121 - "fr"
Cohesion: 0.83
Nodes (4): fr(), A(), E(), m()

## Knowledge Gaps
- **105 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `GALLERIES_POOL`, `webglTypes` (+100 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 724 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **58 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `U`, `Ce`, `.intersectMeshes`, `.z`, `.dispatchEvent`, `.invert`, `fe`, `.copy`, `it`, `ar`, `V`, `mr`, `tn`, `se`, `ks`, `.applyMatrix4`, `be`, `zt`, `Jr`, `W`, `le`, `en`, `q`, `K`, `.constructor`, `.x`, `gr`, `i`, `.constructor`, `fr`, `xe`?**
  _High betweenness centrality (0.321) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `tn`, `s`, `vt`, `.setAttribute`, `St`, `gt`, `Lt`, `.multiplyScalar`, `Ce`, `.dispatchEvent`, `.invert`, `.constructor`, `copy`, `bt`, `_a`, `se`, `.applyMatrix4`, `yo`, `ds`, `.constructor`, `parse`, `ei`, `ia`, `i`, `.constructor`, `constructor`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Why does `Lt` connect `Lt` to `hs`, `three.min.js`, `Yl`, `s`, `.setAttribute`, `sn`, `ws`, `eh`, `.multiplyScalar`, `as`, `Ce`, `.dispatchEvent`, `.invert`, `.constructor`, `fe`, `Ne`, `pt`, `.applyMatrix4`, `re`, `rh`, `ml`, `.length`, `ds`, `.parse`, `i`, `.fromJSON`, `.fromArray`, `jt`, `constructor`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _105 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06376726417866588 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03537812398571892 - nodes in this community are weakly interconnected._