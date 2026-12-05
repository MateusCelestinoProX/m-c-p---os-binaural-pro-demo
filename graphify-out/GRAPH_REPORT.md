# Graph Report - m-c-p---os-binaural-pro-demo  (2026-12-05)

## Corpus Check
- 9 files · ~85,826 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2366 nodes · 5381 edges · 121 communities (65 shown, 49 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `30ee9d6a`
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
- ec
- Ce
- bind
- yi
- .z
- .constructor
- us
- .invert
- update
- .applyMatrix4
- yc
- sr
- copy
- _allocateTargets
- it
- Ne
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
- be
- bl
- .getCamera
- ._update
- package.json
- no
- .subVectors
- Hi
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
- .fromArray
- parseObject
- nc
- ol
- unlockAppWithTracks
- K
- ds
- Na
- ls
- .getRenderList
- .update
- ts
- .x
- Al
- ct
- s
- .rotateOnAxis
- manifest.json
- initBackground
- gr
- fl
- syncDesktopPlaylistState
- rt
- ia
- ge
- fa
- vercel.json
- checkAllCachesAndStartDownloads
- r
- Wn
- .toJSON
- .remove
- Kn
- el
- .updateWorldMatrix
- .fromJSON
- ic
- ya
- vi
- rc
- Zc
- ac
- .updateMatrix
- drawVisualizer
- ms
- jt
- sw.js
- en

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
- `ws()` --indirect_call--> `L()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `et()` --indirect_call--> `S()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `et()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js

## Import Cycles
- None detected.

## Communities (121 total, 49 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (60): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+52 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (51): _, ae(), at, bs(), bt(), ce(), ct(), dt (+43 more)

### Community 2 - "three.min.js"
Cohesion: 0.04
Nodes (27): bi(), bs, $c(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fi(), $h() (+19 more)

### Community 3 - "At"
Cohesion: 0.05
Nodes (5): me(), pe, xe(), At, fe

### Community 4 - "tn"
Cohesion: 0.05
Nodes (9): bo, dt(), $e(), is(), Ke(), Qe(), ss(), tn (+1 more)

### Community 5 - "U"
Cohesion: 0.05
Nodes (17): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+9 more)

### Community 6 - "constructor"
Cohesion: 0.19
Nodes (16): ze, constructor(), i(), t(), l(), o(), i(), a() (+8 more)

### Community 8 - ".setAttribute"
Cohesion: 0.14
Nodes (4): ca, mn, i(), yn()

### Community 9 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 11 - "ws"
Cohesion: 0.20
Nodes (11): C(), f(), m(), setValue(), ws(), Ct(), Dt(), It() (+3 more)

### Community 12 - "app.js"
Cohesion: 0.05
Nodes (35): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgLayerActive, bgLayerNext, bgSlideshow, btnPauseAll (+27 more)

### Community 13 - "gt"
Cohesion: 0.17
Nodes (20): j(), L(), tt(), O(), U(), ps(), B(), I() (+12 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 19 - "Ce"
Cohesion: 0.13
Nodes (3): Re(), Ce, sh

### Community 21 - "yi"
Cohesion: 0.22
Nodes (6): Et, ni, Tt(), Xn(), yi(), Zh()

### Community 22 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 23 - ".constructor"
Cohesion: 0.18
Nodes (4): gs, v(), y(), ys

### Community 24 - "us"
Cohesion: 0.16
Nodes (5): hs, kl, us(), w(), Yl

### Community 25 - ".invert"
Cohesion: 0.09
Nodes (8): _e(), S(), _s(), n(), _sceneToCubeUV(), updateMatrixWorld(), M(), b()

### Community 26 - "update"
Cohesion: 0.18
Nodes (15): d(), u(), y(), gi(), v(), mi(), g(), p() (+7 more)

### Community 29 - "sr"
Cohesion: 0.07
Nodes (13): cr, dr(), er, ke, ki(), pr(), sr(), C() (+5 more)

### Community 30 - "copy"
Cohesion: 0.11
Nodes (3): clone(), copy(), sc

### Community 31 - "_allocateTargets"
Cohesion: 0.24
Nodes (12): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), fromCubemap(), fromEquirectangular(), fromScene(), _fromTexture() (+4 more)

### Community 32 - "it"
Cohesion: 0.12
Nodes (4): Ds(), it, or, St

### Community 35 - "ar"
Cohesion: 0.08
Nodes (5): ar, kt(), mr, Ut(), yr

### Community 36 - "V"
Cohesion: 0.08
Nodes (4): De(), ji(), qi(), V

### Community 37 - ".copy"
Cohesion: 0.15
Nodes (5): he(), Lt, Ot, ur(), ye()

### Community 41 - "tn"
Cohesion: 0.11
Nodes (9): fr(), A(), E(), m(), v(), ns(), tn, tr (+1 more)

### Community 42 - "bt"
Cohesion: 0.11
Nodes (7): Aa, bt, ei, ii, li(), parseTextures(), Ra

### Community 43 - "Xe"
Cohesion: 0.09
Nodes (8): _a, cs, Do, fo(), go, Rs, Xe(), zo

### Community 48 - "re"
Cohesion: 0.11
Nodes (3): Ea(), re, rh

### Community 50 - "be"
Cohesion: 0.15
Nodes (9): be(), gt, Ie(), Ne(), nn(), l(), h(), l() (+1 more)

### Community 52 - ".getCamera"
Cohesion: 0.16
Nodes (3): setFromCamera(), b(), xs

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "no"
Cohesion: 0.13
Nodes (13): ao(), eo(), ho(), io(), ja(), ka(), no(), oo() (+5 more)

### Community 57 - "Hi"
Cohesion: 0.12
Nodes (14): Vr(), er(), Hi(), ji(), Jr(), ki(), kr(), nr() (+6 more)

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.06
Nodes (14): bi(), Fs(), _i(), on, pn, pt, rn, Si() (+6 more)

### Community 62 - "ml"
Cohesion: 0.10
Nodes (3): ml, pl, Rl

### Community 63 - "yo"
Cohesion: 0.14
Nodes (3): jo, qo, yo

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.22
Nodes (14): applyTrackAudioSettings(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), safePlayTrack(), scheduleOrApplySeek() (+6 more)

### Community 65 - "e"
Cohesion: 0.22
Nodes (9): cl, il(), load(), or(), parse(), parseAnimations(), pc, e() (+1 more)

### Community 69 - "parseObject"
Cohesion: 0.20
Nodes (4): $l, parseObject(), tc, Vs

### Community 72 - "ol"
Cohesion: 0.10
Nodes (9): hl, oc, ol, parseGeometries(), parseImages(), setTexturePath(), uc, ul (+1 more)

### Community 73 - "unlockAppWithTracks"
Cohesion: 0.33
Nodes (9): calculateDecibels(), setMasterBoost(), setMasterVolume(), setupMasterBoostControls(), setupMasterVolumeControls(), setupSoundMasterWidget(), toggleMasterBoost(), toggleMasterMute() (+1 more)

### Community 74 - "K"
Cohesion: 0.22
Nodes (3): br, K, kr

### Community 75 - "ds"
Cohesion: 0.22
Nodes (9): ds(), F(), G(), k(), V(), z(), F(), z() (+1 more)

### Community 76 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 79 - ".update"
Cohesion: 0.16
Nodes (4): cs, is, rr, Ys()

### Community 83 - "ct"
Cohesion: 0.09
Nodes (4): ct(), es(), ns(), qc

### Community 84 - "s"
Cohesion: 0.25
Nodes (7): s(), A(), G(), H(), mo(), l(), po

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.36
Nodes (9): getRandomGalleryFromPool(), initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack(), startBgInterval(), updateIndicator() (+1 more)

### Community 90 - "syncDesktopPlaylistState"
Cohesion: 0.33
Nodes (9): applyDesktopTrackFilters(), escapeHtml(), formatTimeMMSS(), renderDesktopPlaylist(), renderTracks(), setupDesktopKeyboardNavigation(), setupDesktopPlayerToolbar(), syncDesktopPlaylistState() (+1 more)

### Community 91 - "rt"
Cohesion: 0.15
Nodes (5): dispose(), G(), rt, Tt, i()

### Community 93 - "ge"
Cohesion: 0.15
Nodes (5): ge, mt(), sl, _t, At()

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "checkAllCachesAndStartDownloads"
Cohesion: 0.27
Nodes (11): applyPendingCachedSrcIfIdle(), checkAllCachesAndStartDownloads(), ensureTrackCachedSource(), getCachedAudio(), hasCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload() (+3 more)

### Community 97 - "r"
Cohesion: 0.25
Nodes (5): br(), r(), oi(), r(), r()

### Community 98 - "Wn"
Cohesion: 0.33
Nodes (4): ci, pi(), p(), Wn

### Community 100 - ".remove"
Cohesion: 0.40
Nodes (3): s(), gn(), o()

### Community 102 - "Kn"
Cohesion: 0.11
Nodes (4): fs, Jl, Kn, vl()

### Community 105 - ".fromJSON"
Cohesion: 0.13
Nodes (5): bindSkeletons(), n(), parseShapes(), parseSkeletons(), zl

### Community 108 - "ya"
Cohesion: 0.14
Nodes (8): Ah, co(), fh, hh, lo(), Mh, uo(), ya

### Community 119 - "en"
Cohesion: 0.11
Nodes (7): Da, v(), en, Ga, p(), Si(), ti

## Knowledge Gaps
- **104 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `GALLERIES_POOL`, `webglTypes` (+99 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 723 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `At`, `U`, `constructor`, `Ce`, `.z`, `.invert`, `.applyMatrix4`, `sr`, `it`, `ar`, `V`, `.copy`, `tn`, `ks`, `be`, `Hi`, `W`, `le`, `en`, `q`, `K`, `.getRenderList`, `.update`, `.x`, `.rotateOnAxis`, `gr`, `.updateWorldMatrix`?**
  _High betweenness centrality (0.339) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `tn`, `constructor`, `vt`, `.setAttribute`, `St`, `gt`, `Lt`, `.multiplyScalar`, `Ce`, `yi`, `.constructor`, `.invert`, `update`, `.applyMatrix4`, `sr`, `copy`, `Ne`, `tn`, `bt`, `Xe`, `se`, `.getCamera`, `yo`, `ds`, `s`, `rt`, `ia`, `ge`, `r`, `.fromJSON`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `R()` connect `tn` to `_`, `ws`, `sr`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _104 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06376726417866588 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.031710362047440696 - nodes in this community are weakly interconnected._