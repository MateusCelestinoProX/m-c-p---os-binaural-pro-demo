# Graph Report - m-c-p---os-binaural-pro-demo  (2026-12-14)

## Corpus Check
- 9 files · ~87,441 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2372 nodes · 5391 edges · 126 communities (64 shown, 56 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5e2f9b7`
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
- .multiplyScalar
- ec
- Ce
- bind
- .applyMatrix4
- .z
- .constructor
- kl
- .invert
- mi
- .copy
- yc
- ke
- .constructor
- _sceneToCubeUV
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
- Xe
- se
- ks
- ls
- nl
- re
- rh
- be
- bl
- xs
- wo
- package.json
- no
- qo
- Jr
- 🛠️ Arquitetura Técnica
- W
- le
- .getRenderList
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
- unlockAppWithTracks
- K
- qc
- Na
- hl
- as
- .addAttribute
- parse
- .x
- Al
- ct
- fo
- .setHSL
- manifest.json
- initBackground
- gr
- fl
- syncDesktopPlaylistState
- t
- ia
- ge
- vercel.json
- checkAllCachesAndStartDownloads
- .add
- Rl
- dl
- _s
- Kn
- .toJSON
- pl
- zl
- setupWallpaperControls
- ic
- ya
- je
- rc
- Zc
- sr
- copy
- drawVisualizer
- ms
- jt
- sw.js
- update
- Tt
- Et
- ss
- updateMatrixWorld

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

## Communities (126 total, 56 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (61): gt, buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity() (+53 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (51): _, ae(), at, bs(), bt(), ce(), ct(), dt (+43 more)

### Community 2 - "three.min.js"
Cohesion: 0.04
Nodes (28): bi(), br(), bs, $c(), er(), Ga, Hi(), hr() (+20 more)

### Community 3 - "At"
Cohesion: 0.06
Nodes (4): pe, xe(), At, fe

### Community 4 - "tn"
Cohesion: 0.08
Nodes (3): bo, $e(), tn

### Community 5 - "U"
Cohesion: 0.05
Nodes (17): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+9 more)

### Community 6 - "constructor"
Cohesion: 0.15
Nodes (29): constructor(), d(), u(), y(), gi(), ht(), i(), a() (+21 more)

### Community 8 - "en"
Cohesion: 0.09
Nodes (6): ca, Da, v(), en, mn, ti

### Community 9 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 11 - "ws"
Cohesion: 0.11
Nodes (18): L(), dispose(), C(), f(), m(), oi(), setValue(), uh() (+10 more)

### Community 12 - "app.js"
Cohesion: 0.05
Nodes (36): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgDim, bgLayerActive, bgLayerNext, bgSlideshow (+28 more)

### Community 13 - "gt"
Cohesion: 0.13
Nodes (29): tt(), ds(), F(), G(), k(), V(), s(), F() (+21 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 19 - "Ce"
Cohesion: 0.10
Nodes (4): Ee(), Te(), Ce, sh

### Community 23 - ".constructor"
Cohesion: 0.13
Nodes (10): Re(), S(), gn(), gs, o(), M(), b(), v() (+2 more)

### Community 24 - "kl"
Cohesion: 0.14
Nodes (3): kl, Ql, vl()

### Community 25 - ".invert"
Cohesion: 0.17
Nodes (3): _e(), Se(), qn

### Community 26 - "mi"
Cohesion: 0.25
Nodes (3): mi(), y(), x()

### Community 27 - ".copy"
Cohesion: 0.16
Nodes (4): he(), Lt, Ot, ur()

### Community 29 - "ke"
Cohesion: 0.08
Nodes (9): er, Ie(), ji(), ke, Ne(), ue(), we(), ye() (+1 more)

### Community 31 - "_sceneToCubeUV"
Cohesion: 0.11
Nodes (22): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fromCubemap() (+14 more)

### Community 32 - "it"
Cohesion: 0.13
Nodes (4): Ds(), it, or, St

### Community 35 - "ar"
Cohesion: 0.16
Nodes (3): ar, dr(), pr()

### Community 36 - "V"
Cohesion: 0.07
Nodes (5): cr, De(), ki(), qi(), V

### Community 37 - "mr"
Cohesion: 0.15
Nodes (4): kt(), mr, Ut(), yr

### Community 41 - "tn"
Cohesion: 0.14
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 42 - "bt"
Cohesion: 0.17
Nodes (5): bt, ii, li(), parseTextures(), Ra

### Community 43 - "Xe"
Cohesion: 0.11
Nodes (7): _a, cs, Do, go, hs, Xe(), zo

### Community 50 - "be"
Cohesion: 0.31
Nodes (5): be(), rn, l(), h(), l()

### Community 52 - "xs"
Cohesion: 0.20
Nodes (3): setFromCamera(), wh(), xs

### Community 53 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "no"
Cohesion: 0.14
Nodes (12): ao(), eo(), ho(), io(), ja(), no(), oo(), ro() (+4 more)

### Community 57 - "Jr"
Cohesion: 0.22
Nodes (7): Vr(), Jr(), kr(), nr(), qr(), vr(), zr()

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.05
Nodes (15): bi(), cs, Fs(), _i(), is, on, pn, pt (+7 more)

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.22
Nodes (14): applyTrackAudioSettings(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), safePlayTrack(), scheduleOrApplySeek() (+6 more)

### Community 65 - "e"
Cohesion: 0.26
Nodes (6): cl, i(), load(), or(), e(), o()

### Community 67 - "q"
Cohesion: 0.23
Nodes (3): p(), q, zi()

### Community 69 - "parseObject"
Cohesion: 0.10
Nodes (7): fa, $l, parseObject(), Rs, ta, tc, Vs

### Community 72 - "ol"
Cohesion: 0.17
Nodes (4): ol, setTexturePath(), uc, vc

### Community 73 - "unlockAppWithTracks"
Cohesion: 0.33
Nodes (9): calculateDecibels(), setMasterBoost(), setMasterVolume(), setupMasterBoostControls(), setupMasterVolumeControls(), setupSoundMasterWidget(), toggleMasterBoost(), toggleMasterMute() (+1 more)

### Community 74 - "K"
Cohesion: 0.22
Nodes (3): br, K, kr

### Community 76 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 77 - "hl"
Cohesion: 0.28
Nodes (4): hl, parseImages(), sl, ul

### Community 78 - "as"
Cohesion: 0.25
Nodes (3): as(), is(), os()

### Community 80 - "parse"
Cohesion: 0.14
Nodes (9): bindSkeletons(), il(), oc, parse(), parseAnimations(), parseGeometries(), parseShapes(), parseSkeletons() (+1 more)

### Community 83 - "ct"
Cohesion: 0.14
Nodes (4): ct(), es(), ns(), Mt()

### Community 84 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 85 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.46
Nodes (8): initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack(), shuffleShaderOrder(), startBgInterval(), updateIndicator()

### Community 90 - "syncDesktopPlaylistState"
Cohesion: 0.33
Nodes (9): applyDesktopTrackFilters(), escapeHtml(), formatTimeMMSS(), renderDesktopPlaylist(), renderTracks(), setupDesktopKeyboardNavigation(), setupDesktopPlayerToolbar(), syncDesktopPlaylistState() (+1 more)

### Community 91 - "t"
Cohesion: 0.17
Nodes (6): ei, s(), t(), l(), o(), rt

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "checkAllCachesAndStartDownloads"
Cohesion: 0.27
Nodes (11): applyPendingCachedSrcIfIdle(), checkAllCachesAndStartDownloads(), ensureTrackCachedSource(), getCachedAudio(), hasCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload() (+3 more)

### Community 101 - "_s"
Cohesion: 0.22
Nodes (3): Ys(), _s(), n()

### Community 102 - "Kn"
Cohesion: 0.14
Nodes (3): fs, Jl, Kn

### Community 103 - ".toJSON"
Cohesion: 0.13
Nodes (3): ac, r(), el

### Community 106 - "setupWallpaperControls"
Cohesion: 0.47
Nodes (6): applyBackgroundAtmosphere(), getRandomGalleryFromPool(), setupWallpaperControls(), applyFilter(), renderBgCards(), selectBackground()

### Community 108 - "ya"
Cohesion: 0.14
Nodes (8): Ah, co(), fh, hh, lo(), Mh, uo(), ya

### Community 113 - "sr"
Cohesion: 0.14
Nodes (10): v(), nn(), sr(), C(), et(), j(), N(), xs() (+2 more)

### Community 114 - "copy"
Cohesion: 0.11
Nodes (5): ai, clone(), copy(), ts(), Wl

### Community 119 - "update"
Cohesion: 0.11
Nodes (16): ci, fi(), ni, i(), pi(), p(), V(), update() (+8 more)

## Knowledge Gaps
- **105 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `GALLERIES_POOL`, `webglTypes` (+100 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 724 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **56 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `At`, `U`, `Ce`, `.applyMatrix4`, `.z`, `.constructor`, `.invert`, `.copy`, `ke`, `it`, `ar`, `V`, `mr`, `tn`, `ks`, `be`, `Jr`, `W`, `le`, `.getRenderList`, `en`, `q`, `K`, `.addAttribute`, `.x`, `gr`, `_s`, `je`, `sr`?**
  _High betweenness centrality (0.341) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `updateMatrixWorld`, `tn`, `constructor`, `vt`, `en`, `St`, `gt`, `Lt`, `.multiplyScalar`, `.applyMatrix4`, `.constructor`, `mi`, `bt`, `Xe`, `se`, `xs`, `yo`, `parse`, `ct`, `t`, `ia`, `.add`, `sr`, `copy`, `update`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Why does `R()` connect `sr` to `_`, `ws`, `ke`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _105 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06134453781512605 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03277310924369748 - nodes in this community are weakly interconnected._