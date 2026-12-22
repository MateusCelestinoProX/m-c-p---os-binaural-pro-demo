# Graph Report - m-c-p---os-binaural-pro-demo  (2026-12-21)

## Corpus Check
- 9 files · ~89,314 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2385 nodes · 5433 edges · 133 communities (58 shown, 70 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 337 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aec2a4a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- three.min.js
- At
- tn
- U
- parseObject
- vt
- .setAttribute
- sn
- St
- update
- app.js
- ws
- n
- Lt
- Lc
- .multiplyScalar
- ec
- Ce
- .toJSON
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
- _a
- se
- ks
- ls
- nl
- re
- rh
- ._update
- bl
- .distanceTo
- wo
- package.json
- Xe
- mc
- zt
- 🛠️ Arquitetura Técnica
- W
- le
- Jr
- ml
- yo
- setupTrackEventListeners
- e
- en
- q
- la
- Vs
- el
- nc
- je
- unlockAppWithTracks
- K
- qc
- constructor
- ol
- .addAttribute
- .setHSL
- .x
- ct
- fo
- Al
- manifest.json
- initBackground
- gr
- fl
- syncDesktopPlaylistState
- ai
- Tt
- ta
- vercel.json
- checkAllCachesAndStartDownloads
- .subVectors
- .generateShapes
- ms
- _s
- Kn
- .fromJSON
- qo
- zl
- setupWallpaperControls
- ic
- sc
- ss
- Do
- .copyLinearToSRGB
- Zc
- sr
- clone
- drawVisualizer
- jt
- sw.js
- ti
- Yl
- zo
- Ah
- an
- bo
- cn
- dn
- fn
- hn
- ln
- on
- pn
- un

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

## Communities (133 total, 70 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (51): _, ae(), at, bs(), bt(), ce(), ct(), dt (+43 more)

### Community 2 - "three.min.js"
Cohesion: 0.04
Nodes (27): Ba, bi(), br(), bs, $c(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial() (+19 more)

### Community 3 - "At"
Cohesion: 0.06
Nodes (3): pe, At, fe

### Community 5 - "U"
Cohesion: 0.05
Nodes (15): ai(), di(), fi(), gi(), hi(), ii(), li(), mi() (+7 more)

### Community 6 - "parseObject"
Cohesion: 0.18
Nodes (23): d(), u(), y(), t(), gi(), l(), o(), v() (+15 more)

### Community 8 - ".setAttribute"
Cohesion: 0.18
Nodes (4): v(), mn, i(), yn()

### Community 11 - "update"
Cohesion: 0.10
Nodes (13): ci, gn(), i(), a(), o(), Mh, mi(), m() (+5 more)

### Community 12 - "app.js"
Cohesion: 0.05
Nodes (37): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgDim, bgLayerActive, bgLayerNext, bgSlideshow (+29 more)

### Community 13 - "ws"
Cohesion: 0.06
Nodes (47): j(), dispose(), ds(), F(), G(), k(), V(), z() (+39 more)

### Community 14 - "n"
Cohesion: 0.12
Nodes (15): ze, er(), Hi(), hr(), ji(), ki(), lr(), ni (+7 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 17 - ".multiplyScalar"
Cohesion: 0.12
Nodes (5): as(), A(), is(), os(), setDirection()

### Community 19 - "Ce"
Cohesion: 0.08
Nodes (5): Ee(), Te(), xe(), Ce, sh

### Community 20 - ".toJSON"
Cohesion: 0.13
Nodes (3): ac, r(), tc

### Community 23 - ".constructor"
Cohesion: 0.13
Nodes (8): Re(), S(), gs, M(), b(), v(), y(), ys

### Community 24 - "us"
Cohesion: 0.13
Nodes (7): cs, hs, kl, Ql, us(), b(), w()

### Community 25 - ".invert"
Cohesion: 0.15
Nodes (3): _e(), qn, updateMatrixWorld()

### Community 26 - ".update"
Cohesion: 0.13
Nodes (4): cs, Fs(), is, rr

### Community 27 - ".copy"
Cohesion: 0.15
Nodes (5): he(), Lt, Ot, ur(), ye()

### Community 29 - "ke"
Cohesion: 0.10
Nodes (11): er, fr(), A(), E(), m(), v(), ke, tr (+3 more)

### Community 31 - "Wn"
Cohesion: 0.15
Nodes (15): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), fromCubemap(), fromEquirectangular(), fromScene(), _fromTexture() (+7 more)

### Community 32 - "it"
Cohesion: 0.16
Nodes (4): Ds(), it, St, ui()

### Community 34 - "yt"
Cohesion: 0.08
Nodes (3): vi(), h(), yt

### Community 35 - "ar"
Cohesion: 0.16
Nodes (3): ar, dr(), pr()

### Community 36 - "V"
Cohesion: 0.09
Nodes (4): De(), ji(), qi(), V

### Community 37 - "mr"
Cohesion: 0.15
Nodes (4): kt(), mr, Ut(), yr

### Community 42 - "bt"
Cohesion: 0.11
Nodes (8): Aa, bt, ei, ii, li(), parseTextures(), Ra, rt

### Community 46 - "ls"
Cohesion: 0.12
Nodes (3): ls(), setFromCamera(), wh()

### Community 53 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "Xe"
Cohesion: 0.12
Nodes (23): ao(), ca, co(), eo(), fa, fh, go, hh (+15 more)

### Community 57 - "zt"
Cohesion: 0.24
Nodes (4): Ie(), Ne(), or, zt

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.05
Nodes (19): be(), bi(), gt, _i(), on, pn, pt, rn (+11 more)

### Community 61 - "Jr"
Cohesion: 0.22
Nodes (7): Vr(), Jr(), kr(), nr(), qr(), vr(), zr()

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.24
Nodes (14): applyTrackAudioSettings(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), resume(), scheduleOrApplySeek() (+6 more)

### Community 65 - "e"
Cohesion: 0.20
Nodes (10): cl, i(), il(), load(), or(), parse(), parseAnimations(), rc (+2 more)

### Community 67 - "q"
Cohesion: 0.23
Nodes (3): p(), q, zi()

### Community 73 - "unlockAppWithTracks"
Cohesion: 0.33
Nodes (9): calculateDecibels(), setMasterBoost(), setMasterVolume(), setupMasterBoostControls(), setupMasterVolumeControls(), setupSoundMasterWidget(), toggleMasterBoost(), toggleMasterMute() (+1 more)

### Community 74 - "K"
Cohesion: 0.15
Nodes (4): br, K, kr, nr

### Community 76 - "constructor"
Cohesion: 0.11
Nodes (6): constructor(), Da, en, Na, _o, to()

### Community 77 - "ol"
Cohesion: 0.09
Nodes (10): hl, oc, ol, parseGeometries(), parseImages(), setTexturePath(), sl, uc (+2 more)

### Community 80 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

### Community 83 - "ct"
Cohesion: 0.16
Nodes (3): ct(), es(), ns()

### Community 84 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.24
Nodes (16): applyFraming(), ensureDom(), hideAll(), initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack() (+8 more)

### Community 90 - "syncDesktopPlaylistState"
Cohesion: 0.33
Nodes (9): applyDesktopTrackFilters(), escapeHtml(), formatTimeMMSS(), renderDesktopPlaylist(), renderTracks(), setupDesktopKeyboardNavigation(), setupDesktopPlayerToolbar(), syncDesktopPlaylistState() (+1 more)

### Community 93 - "Tt"
Cohesion: 0.40
Nodes (3): Et, Tt(), Zh()

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "checkAllCachesAndStartDownloads"
Cohesion: 0.27
Nodes (11): applyPendingCachedSrcIfIdle(), checkAllCachesAndStartDownloads(), ensureTrackCachedSource(), getCachedAudio(), hasCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload() (+3 more)

### Community 102 - "Kn"
Cohesion: 0.11
Nodes (4): fs, Jl, Kn, vl()

### Community 103 - ".fromJSON"
Cohesion: 0.11
Nodes (3): dl, parseShapes(), pl

### Community 106 - "setupWallpaperControls"
Cohesion: 0.47
Nodes (6): applyBackgroundAtmosphere(), getRandomGalleryFromPool(), setupWallpaperControls(), applyFilter(), renderBgCards(), selectBackground()

### Community 113 - "sr"
Cohesion: 0.08
Nodes (12): ci(), cr, ki(), nn(), sr(), C(), et(), L() (+4 more)

### Community 114 - "clone"
Cohesion: 0.10
Nodes (5): clone(), ts(), Tt, Wl, Xn()

### Community 119 - "ti"
Cohesion: 0.17
Nodes (7): bind(), bindSkeletons(), getValue(), parseSkeletons(), setValue(), Si(), ti

## Knowledge Gaps
- **107 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `LOCAL_VIDEO_BACKGROUNDS`, `GALLERIES_POOL` (+102 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 727 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `At`, `U`, `n`, `ec`, `Ce`, `.applyMatrix4`, `.z`, `.constructor`, `.invert`, `.update`, `.copy`, `ke`, `it`, `ar`, `V`, `mr`, `tn`, `ks`, `zt`, `W`, `le`, `Jr`, `en`, `q`, `K`, `.addAttribute`, `.x`, `gr`, `sr`?**
  _High betweenness centrality (0.335) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `tn`, `parseObject`, `vt`, `.setAttribute`, `St`, `update`, `n`, `Lt`, `.multiplyScalar`, `Ce`, `.applyMatrix4`, `.constructor`, `.invert`, `ke`, `copy`, `bt`, `_a`, `se`, `._update`, `.distanceTo`, `yo`, `ai`, `Tt`, `sr`, `ti`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Why does `Lt` connect `Lt` to `three.min.js`, `At`, `parseObject`, `.setAttribute`, `sn`, `ws`, `n`, `.multiplyScalar`, `ec`, `Ce`, `.applyMatrix4`, `.constructor`, `us`, `.invert`, `Ne`, `yt`, `pt`, `ls`, `nl`, `re`, `.distanceTo`, `W`, `constructor`, `.length`, `.parse`, `.subVectors`, `.fromJSON`, `jt`, `ti`, `Yl`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _107 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06183310533515732 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03277310924369748 - nodes in this community are weakly interconnected._