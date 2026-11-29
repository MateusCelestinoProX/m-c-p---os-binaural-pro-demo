# Graph Report - m-c-p---os-binaural-pro-demo  (2026-11-29)

## Corpus Check
- 9 files · ~80,314 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2346 nodes · 5329 edges · 117 communities (56 shown, 54 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 337 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `90e2c4c9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- three.min.js
- At
- tn
- U
- constructor
- vt
- en
- sn
- St
- ws
- app.js
- gt
- eh
- Lt
- Lc
- copy
- .subVectors
- Ce
- ti
- update
- .z
- .constructor
- Kn
- .invert
- ke
- .applyMatrix4
- yc
- sr
- Wn
- it
- .normalize
- yt
- ar
- V
- .copy
- pt
- jc
- xc
- tn
- bt
- Xe
- se
- ks
- nl
- re
- ec
- be
- bl
- mr
- wo
- package.json
- parseObject
- .fromArray
- ls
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
- .toJSON
- nc
- ol
- unlockAppWithTracks
- K
- qo
- Na
- hl
- parse
- .update
- ct
- .x
- Al
- es
- fo
- ia
- manifest.json
- initBackground
- gr
- fl
- qc
- Tt
- Ll
- ge
- ta
- vercel.json
- checkAllCachesAndStartDownloads
- pl
- dl
- Rl
- el
- ac
- sc
- ic
- Mh
- Et
- rc
- Zc
- tc
- drawVisualizer
- jt
- sw.js
- zo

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
- `j()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `gt()` --indirect_call--> `j()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `et()` --indirect_call--> `S()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js

## Import Cycles
- None detected.

## Communities (117 total, 54 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (60): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+52 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (49): _, ae(), at, bs(), bt(), ce(), ct(), dt (+41 more)

### Community 2 - "three.min.js"
Cohesion: 0.04
Nodes (33): Vr(), bi(), br(), bs, $c(), er(), Hi(), hr() (+25 more)

### Community 3 - "At"
Cohesion: 0.07
Nodes (3): pe, At, fe

### Community 4 - "tn"
Cohesion: 0.05
Nodes (9): bo, dt(), $e(), is(), ms(), Qe(), ss(), tn (+1 more)

### Community 5 - "U"
Cohesion: 0.05
Nodes (17): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+9 more)

### Community 6 - "constructor"
Cohesion: 0.17
Nodes (23): constructor(), s(), t(), gi(), l(), o(), i(), a() (+15 more)

### Community 8 - "en"
Cohesion: 0.08
Nodes (11): ca, v(), en, Ga, gn(), o(), v(), mn (+3 more)

### Community 9 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 11 - "ws"
Cohesion: 0.12
Nodes (14): L(), C(), f(), rt, ws(), At(), Ct(), Dt() (+6 more)

### Community 12 - "app.js"
Cohesion: 0.06
Nodes (31): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgLayerActive, bgLayerNext, bgSlideshow, btnPauseAll (+23 more)

### Community 13 - "gt"
Cohesion: 0.13
Nodes (29): tt(), ds(), F(), G(), k(), V(), s(), F() (+21 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 17 - "copy"
Cohesion: 0.14
Nodes (5): as(), clone(), copy(), S(), A()

### Community 18 - ".subVectors"
Cohesion: 0.15
Nodes (3): ze, je, jn()

### Community 19 - "Ce"
Cohesion: 0.07
Nodes (6): Ee(), Re(), Te(), Ce, sh, Wl

### Community 20 - "ti"
Cohesion: 0.20
Nodes (5): bind(), getValue(), setValue(), Si(), ti

### Community 21 - "update"
Cohesion: 0.11
Nodes (14): ci, dispose(), ei, fi(), ni, pi(), p(), V() (+6 more)

### Community 22 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 23 - ".constructor"
Cohesion: 0.08
Nodes (20): d(), u(), y(), gs, mi(), g(), m(), y() (+12 more)

### Community 24 - "Kn"
Cohesion: 0.05
Nodes (10): n(), fs, Jl, kl, Kn, parseShapes(), Ql, vl() (+2 more)

### Community 25 - ".invert"
Cohesion: 0.09
Nodes (6): _e(), qn, _s(), n(), setFromCamera(), updateMatrixWorld()

### Community 26 - "ke"
Cohesion: 0.10
Nodes (8): er, ke, tr, R(), ue(), we(), xe(), ye()

### Community 27 - ".applyMatrix4"
Cohesion: 0.13
Nodes (3): ri(), ai, Ea()

### Community 29 - "sr"
Cohesion: 0.09
Nodes (9): cr, v(), ki(), sr(), C(), et(), j(), N() (+1 more)

### Community 31 - "Wn"
Cohesion: 0.11
Nodes (23): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fromCubemap() (+15 more)

### Community 32 - "it"
Cohesion: 0.13
Nodes (4): Ds(), it, or, St

### Community 35 - "ar"
Cohesion: 0.13
Nodes (4): ar, dr(), pr(), _r

### Community 36 - "V"
Cohesion: 0.09
Nodes (4): De(), ji(), qi(), V

### Community 37 - ".copy"
Cohesion: 0.17
Nodes (4): he(), Lt, Ot, ur()

### Community 41 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 42 - "bt"
Cohesion: 0.13
Nodes (6): Aa, bt, ii, li(), parseTextures(), Ra

### Community 43 - "Xe"
Cohesion: 0.09
Nodes (8): _a, cs, Do, go, hs, Rs, Vs, Xe()

### Community 50 - "be"
Cohesion: 0.10
Nodes (11): be(), gt, Ie(), Ne(), nn(), l(), Se(), zr (+3 more)

### Community 52 - "mr"
Cohesion: 0.15
Nodes (4): kt(), mr, Ut(), yr

### Community 53 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "parseObject"
Cohesion: 0.08
Nodes (23): Ah, ao(), co(), eo(), fa, fh, hh, ho() (+15 more)

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.06
Nodes (13): bi(), Fs(), _i(), on, pn, pt, rn, Si() (+5 more)

### Community 61 - "mc"
Cohesion: 0.22
Nodes (3): dc, mc(), uh()

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.27
Nodes (11): applyPendingCachedSrcIfIdle(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), setupTrackEventListeners(), syncAudioContextState() (+3 more)

### Community 65 - "e"
Cohesion: 0.29
Nodes (6): cl, i(), load(), or(), e(), o()

### Community 67 - "q"
Cohesion: 0.23
Nodes (3): p(), q, zi()

### Community 72 - "ol"
Cohesion: 0.15
Nodes (4): ol, setTexturePath(), uc, vc

### Community 73 - "unlockAppWithTracks"
Cohesion: 0.25
Nodes (11): calculateDecibels(), escapeHtml(), renderTracks(), setMasterBoost(), setMasterVolume(), setupMasterBoostControls(), setupMasterVolumeControls(), setupSoundMasterWidget() (+3 more)

### Community 74 - "K"
Cohesion: 0.13
Nodes (4): br, K, kr, nr

### Community 76 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 77 - "hl"
Cohesion: 0.28
Nodes (4): hl, parseImages(), sl, ul

### Community 78 - "parse"
Cohesion: 0.29
Nodes (6): bindSkeletons(), il(), parse(), parseAnimations(), parseSkeletons(), pc

### Community 79 - ".update"
Cohesion: 0.16
Nodes (4): cs, is, rr, Ys()

### Community 84 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.36
Nodes (9): getRandomGalleryFromPool(), initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack(), startBgInterval(), updateIndicator() (+1 more)

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "checkAllCachesAndStartDownloads"
Cohesion: 0.38
Nodes (7): checkAllCachesAndStartDownloads(), getCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload(), saveCachedAudio(), setOrQueueCachedAudioSrc()

## Knowledge Gaps
- **100 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `GALLERIES_POOL`, `webglTypes` (+95 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 717 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **54 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `three.min.js`, `At`, `U`, `.subVectors`, `Ce`, `.z`, `.invert`, `ke`, `.applyMatrix4`, `sr`, `it`, `ar`, `V`, `.copy`, `tn`, `ks`, `be`, `mr`, `W`, `le`, `en`, `q`, `K`, `.update`, `.x`, `gr`?**
  _High betweenness centrality (0.331) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `tn`, `constructor`, `vt`, `en`, `St`, `gt`, `Lt`, `copy`, `update`, `.constructor`, `.invert`, `ke`, `.applyMatrix4`, `bt`, `Xe`, `se`, `mc`, `yo`, `parse`, `ct`, `ia`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `copy()` connect `copy` to `three.min.js`, `tn`, `constructor`, `en`, `ws`, `gt`, `eh`, `Lt`, `.subVectors`, `Ce`, `update`, `.constructor`, `Kn`, `.invert`, `.applyMatrix4`, `.constructor`, `Wn`, `.normalize`, `pt`, `jc`, `bt`, `Xe`, `nl`, `re`, `ec`, `bl`, `parseObject`, `ml`, `e`, `la`, `.toJSON`, `.constructor`, `nc`, `Al`, `fo`, `ia`, `fl`, `Tt`, `Ll`, `ta`, `pl`, `dl`, `Rl`, `el`, `ac`, `sc`, `tc`, `jt`, `zo`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _100 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06376726417866588 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.033793711431090216 - nodes in this community are weakly interconnected._