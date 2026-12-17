# Graph Report - m-c-p---os-binaural-pro-demo  (2026-12-17)

## Corpus Check
- 9 files · ~87,964 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2375 nodes · 5400 edges · 110 communities (65 shown, 43 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 337 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4375412d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- three.min.js
- At
- tn
- U
- r
- vt
- constructor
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
- ls
- .applyMatrix4
- .z
- .constructor
- us
- .invert
- .update
- .copy
- yc
- ke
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
- Xe
- se
- ks
- nl
- re
- rh
- be
- bl
- xs
- wo
- package.json
- ya
- mc
- s
- 🛠️ Arquitetura Técnica
- W
- le
- .getRenderList
- ml
- yo
- setupTrackEventListeners
- ol
- en
- q
- la
- parseObject
- el
- nc
- uc
- unlockAppWithTracks
- K
- qc
- Na
- hl
- as
- .addAttribute
- .x
- ct
- mo
- manifest.json
- initBackground
- gr
- fl
- syncDesktopPlaylistState
- .removeEventListener
- ia
- ds
- vercel.json
- checkAllCachesAndStartDownloads
- .add
- Rl
- _s
- Kn
- .toJSON
- .fromJSON
- setupWallpaperControls
- ic
- Zc
- .computeFrenetFrames
- clone
- drawVisualizer
- jt
- sw.js
- pi
- S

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
- `tt()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `gt()` --indirect_call--> `tt()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js

## Import Cycles
- None detected.

## Communities (110 total, 43 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (47): _, ae(), at, bs(), bt(), ce(), ct(), dt (+39 more)

### Community 2 - "three.min.js"
Cohesion: 0.03
Nodes (33): Vr(), bs, $c(), Ga, Hi(), hr(), intersectObject(), intersectObjects() (+25 more)

### Community 3 - "At"
Cohesion: 0.05
Nodes (5): me(), pe, At, fe, ge

### Community 4 - "tn"
Cohesion: 0.05
Nodes (8): bo, dt(), $e(), ms(), Qe(), ss(), tn, ut()

### Community 5 - "U"
Cohesion: 0.05
Nodes (16): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+8 more)

### Community 6 - "r"
Cohesion: 0.19
Nodes (17): t(), gi(), l(), o(), i(), ka(), c(), p() (+9 more)

### Community 8 - "constructor"
Cohesion: 0.10
Nodes (11): ca, constructor(), Da, v(), en, v(), mn, i() (+3 more)

### Community 9 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 11 - "ws"
Cohesion: 0.09
Nodes (20): d(), u(), y(), mi(), f(), g(), m(), y() (+12 more)

### Community 12 - "app.js"
Cohesion: 0.05
Nodes (36): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgDim, bgLayerActive, bgLayerNext, bgSlideshow (+28 more)

### Community 13 - "gt"
Cohesion: 0.16
Nodes (18): j(), bi(), fi(), li(), ps(), B(), I(), K() (+10 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 19 - "Ce"
Cohesion: 0.07
Nodes (6): Ee(), Re(), Te(), xe(), Ce, sh

### Community 21 - ".applyMatrix4"
Cohesion: 0.20
Nodes (3): ri(), Ea(), setFromCamera()

### Community 22 - ".z"
Cohesion: 0.07
Nodes (6): Gs(), Hs(), Os(), qs(), Rt(), Xs()

### Community 23 - ".constructor"
Cohesion: 0.20
Nodes (4): gs, v(), y(), ys

### Community 24 - "us"
Cohesion: 0.16
Nodes (5): hs, kl, Ql, us(), w()

### Community 25 - ".invert"
Cohesion: 0.10
Nodes (6): _e(), we(), yi(), qn, updateMatrixWorld(), b()

### Community 26 - ".update"
Cohesion: 0.18
Nodes (3): cs, is, rr

### Community 27 - ".copy"
Cohesion: 0.07
Nodes (17): he(), Ie(), Lt, Ne(), nn(), or, Ot, sr() (+9 more)

### Community 29 - "ke"
Cohesion: 0.10
Nodes (11): er, fr(), A(), E(), m(), v(), ke, tr (+3 more)

### Community 30 - "copy"
Cohesion: 0.08
Nodes (4): Aa, ai, copy(), sc

### Community 31 - "Wn"
Cohesion: 0.11
Nodes (22): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fromCubemap() (+14 more)

### Community 32 - "it"
Cohesion: 0.15
Nodes (3): Ds(), it, St

### Community 34 - "yt"
Cohesion: 0.09
Nodes (3): vi(), h(), yt

### Community 36 - "V"
Cohesion: 0.08
Nodes (4): De(), ji(), qi(), V

### Community 37 - "mr"
Cohesion: 0.14
Nodes (4): kt(), mr, Ut(), yr

### Community 42 - "bt"
Cohesion: 0.14
Nodes (6): bt, ei, ii, parseTextures(), Ra, rt

### Community 43 - "Xe"
Cohesion: 0.11
Nodes (7): _a, cs, Do, fo(), go, Xe(), zo

### Community 50 - "be"
Cohesion: 0.19
Nodes (6): be(), gt, l(), Se(), h(), l()

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "ya"
Cohesion: 0.09
Nodes (19): Ah, ao(), co(), eo(), fh, hh, ho(), io() (+11 more)

### Community 57 - "s"
Cohesion: 0.43
Nodes (8): s(), C(), G(), H(), O(), U(), J(), It()

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.06
Nodes (14): bi(), Fs(), _i(), on, pn, pt, rn, Si() (+6 more)

### Community 63 - "yo"
Cohesion: 0.14
Nodes (3): jo, qo, yo

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.22
Nodes (14): applyTrackAudioSettings(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), safePlayTrack(), scheduleOrApplySeek() (+6 more)

### Community 65 - "ol"
Cohesion: 0.09
Nodes (14): bindSkeletons(), cl, load(), oc, ol, parse(), parseAnimations(), parseGeometries() (+6 more)

### Community 67 - "q"
Cohesion: 0.23
Nodes (3): p(), q, zi()

### Community 69 - "parseObject"
Cohesion: 0.10
Nodes (7): fa, $l, parseObject(), Rs, ta, tc, Vs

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
Cohesion: 0.32
Nodes (3): hl, parseImages(), sl

### Community 78 - "as"
Cohesion: 0.22
Nodes (3): as(), is(), os()

### Community 83 - "ct"
Cohesion: 0.14
Nodes (4): ct(), es(), ns(), Mt()

### Community 84 - "mo"
Cohesion: 0.38
Nodes (3): mo(), l(), po

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.46
Nodes (8): initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack(), shuffleShaderOrder(), startBgInterval(), updateIndicator()

### Community 90 - "syncDesktopPlaylistState"
Cohesion: 0.33
Nodes (9): applyDesktopTrackFilters(), escapeHtml(), formatTimeMMSS(), renderDesktopPlaylist(), renderTracks(), setupDesktopKeyboardNavigation(), setupDesktopPlayerToolbar(), syncDesktopPlaylistState() (+1 more)

### Community 91 - ".removeEventListener"
Cohesion: 0.53
Nodes (4): s(), a(), G(), U()

### Community 93 - "ds"
Cohesion: 0.27
Nodes (8): ds(), F(), G(), k(), V(), z(), F(), z()

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "checkAllCachesAndStartDownloads"
Cohesion: 0.27
Nodes (11): applyPendingCachedSrcIfIdle(), checkAllCachesAndStartDownloads(), ensureTrackCachedSource(), getCachedAudio(), hasCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload() (+3 more)

### Community 97 - ".add"
Cohesion: 0.11
Nodes (10): ze, br(), i(), er(), A(), je, jn(), n() (+2 more)

### Community 101 - "_s"
Cohesion: 0.22
Nodes (3): Ys(), _s(), n()

### Community 102 - "Kn"
Cohesion: 0.11
Nodes (4): fs, Jl, Kn, vl()

### Community 103 - ".toJSON"
Cohesion: 0.10
Nodes (4): ac, r(), dl, pl

### Community 105 - ".fromJSON"
Cohesion: 0.10
Nodes (5): Al, n(), parseShapes(), Yl, zl

### Community 106 - "setupWallpaperControls"
Cohesion: 0.47
Nodes (6): applyBackgroundAtmosphere(), getRandomGalleryFromPool(), setupWallpaperControls(), applyFilter(), renderBgCards(), selectBackground()

### Community 113 - ".computeFrenetFrames"
Cohesion: 0.15
Nodes (4): cr, dr(), ki(), pr()

### Community 114 - "clone"
Cohesion: 0.11
Nodes (4): clone(), ts(), Tt, Wl

### Community 119 - "pi"
Cohesion: 0.08
Nodes (16): bind(), ci, dispose(), Et, getValue(), ni, pi(), p() (+8 more)

### Community 120 - "S"
Cohesion: 0.38
Nodes (3): S(), M(), b()

## Knowledge Gaps
- **106 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `GALLERIES_POOL`, `webglTypes` (+101 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 725 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `three.min.js`, `At`, `U`, `Ce`, `.applyMatrix4`, `.z`, `.invert`, `.update`, `.copy`, `ke`, `it`, `ar`, `V`, `mr`, `tn`, `ks`, `be`, `W`, `le`, `.getRenderList`, `en`, `q`, `K`, `.addAttribute`, `.x`, `gr`, `.add`, `_s`, `.computeFrenetFrames`?**
  _High betweenness centrality (0.349) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `tn`, `r`, `vt`, `constructor`, `St`, `gt`, `Lt`, `.multiplyScalar`, `.applyMatrix4`, `.constructor`, `.invert`, `.copy`, `ke`, `copy`, `xc`, `bt`, `Xe`, `se`, `xs`, `s`, `yo`, `ol`, `nc`, `ct`, `.removeEventListener`, `ia`, `.add`, `pi`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Why does `R()` connect `ke` to `_`, `ws`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _106 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06183310533515732 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.035298035298035296 - nodes in this community are weakly interconnected._