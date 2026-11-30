# Graph Report - m-c-p---os-binaural-pro-demo  (2026-11-30)

## Corpus Check
- 9 files · ~81,194 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2349 nodes · 5339 edges · 122 communities (60 shown, 57 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 337 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd6cfb98`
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
- as
- Ce
- bind
- update
- .z
- ys
- kl
- updateMatrixWorld
- ke
- en
- yc
- .computeFrenetFrames
- copy
- Wn
- it
- Ne
- yt
- ar
- V
- sr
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
- .lookAt
- bl
- parseObject
- wo
- package.json
- no
- .fromJSON
- .copy
- 🛠️ Arquitetura Técnica
- W
- le
- dc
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
- pc
- .update
- .dispatchEvent
- .x
- Al
- ct
- fo
- .rotateOnAxis
- manifest.json
- initBackground
- gr
- fl
- zt
- rt
- Ll
- ge
- fa
- vercel.json
- checkAllCachesAndStartDownloads
- pl
- .fromArray
- .removeEventListener
- Rl
- Kn
- el
- .updateWorldMatrix
- zl
- ic
- ya
- .updateProjectionMatrix
- Et
- rc
- Zc
- .addAttribute
- Wl
- drawVisualizer
- fr
- .subVectors
- sw.js
- t
- vl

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

## Communities (122 total, 57 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (60): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+52 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (49): _, ae(), at, bs(), bt(), ce(), ct(), dt (+41 more)

### Community 2 - "three.min.js"
Cohesion: 0.03
Nodes (34): Vr(), bi(), bs, $c(), er(), Ga, Hi(), hr() (+26 more)

### Community 3 - "At"
Cohesion: 0.06
Nodes (4): me(), pe, At, fe

### Community 4 - "tn"
Cohesion: 0.05
Nodes (9): bo, dt(), $e(), Ke(), ms(), Qe(), ss(), tn (+1 more)

### Community 5 - "U"
Cohesion: 0.05
Nodes (15): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+7 more)

### Community 6 - "constructor"
Cohesion: 0.11
Nodes (30): ze, br(), constructor(), d(), u(), i(), y(), gi() (+22 more)

### Community 8 - ".setAttribute"
Cohesion: 0.11
Nodes (10): Da, v(), S(), ht(), mn, i(), s(), p() (+2 more)

### Community 9 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 11 - "ws"
Cohesion: 0.15
Nodes (13): C(), f(), oi(), r(), setValue(), ws(), At(), Ct() (+5 more)

### Community 12 - "app.js"
Cohesion: 0.06
Nodes (31): appMain, audioCtxQueue, audioSourcesMap, badgePlayingCount, bgLayerActive, bgLayerNext, bgSlideshow, btnPauseAll (+23 more)

### Community 13 - "gt"
Cohesion: 0.12
Nodes (30): j(), L(), tt(), ds(), F(), G(), k(), V() (+22 more)

### Community 16 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 18 - "as"
Cohesion: 0.09
Nodes (6): as(), ec, is(), jn(), os(), Vs

### Community 21 - "update"
Cohesion: 0.11
Nodes (21): ci, clone(), ei, fi(), A(), v(), ni, pi() (+13 more)

### Community 22 - ".z"
Cohesion: 0.09
Nodes (3): Gs(), Hs(), Xs()

### Community 24 - "kl"
Cohesion: 0.15
Nodes (3): kl, Ql, Yl

### Community 25 - "updateMatrixWorld"
Cohesion: 0.10
Nodes (5): _s(), n(), Si(), ti, updateMatrixWorld()

### Community 26 - "ke"
Cohesion: 0.10
Nodes (7): er, v(), ji(), ke, tr, R(), ue()

### Community 27 - "en"
Cohesion: 0.09
Nodes (3): ri(), en, setFromCamera()

### Community 29 - ".computeFrenetFrames"
Cohesion: 0.15
Nodes (4): cr, dr(), ki(), pr()

### Community 30 - "copy"
Cohesion: 0.09
Nodes (3): Aa, copy(), sc

### Community 31 - "Wn"
Cohesion: 0.12
Nodes (22): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fromCubemap() (+14 more)

### Community 32 - "it"
Cohesion: 0.17
Nodes (3): Ds(), it, St

### Community 35 - "ar"
Cohesion: 0.09
Nodes (5): ar, kt(), mr, Ut(), yr

### Community 36 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 37 - "sr"
Cohesion: 0.14
Nodes (9): he(), Lt, nn(), sr(), C(), et(), N(), xs() (+1 more)

### Community 42 - "bt"
Cohesion: 0.18
Nodes (5): bt, ii, li(), parseTextures(), Ra

### Community 43 - "Xe"
Cohesion: 0.11
Nodes (7): _a, cs, Do, go, Rs, Xe(), zo

### Community 50 - ".lookAt"
Cohesion: 0.15
Nodes (9): be(), _e(), gt, l(), we(), yi(), zr, h() (+1 more)

### Community 52 - "parseObject"
Cohesion: 0.12
Nodes (5): qs(), hs, parseObject(), w(), xs

### Community 53 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 54 - "package.json"
Cohesion: 0.12
Nodes (16): author, description, keywords, license, main, name, repository, type (+8 more)

### Community 55 - "no"
Cohesion: 0.14
Nodes (12): ao(), eo(), ho(), io(), ja(), no(), oo(), ro() (+4 more)

### Community 56 - ".fromJSON"
Cohesion: 0.20
Nodes (5): bindSkeletons(), oc, parseGeometries(), parseShapes(), parseSkeletons()

### Community 57 - ".copy"
Cohesion: 0.14
Nodes (4): Ot, Ti(), ui(), ye()

### Community 58 - "🛠️ Arquitetura Técnica"
Cohesion: 0.17
Nodes (11): 1. Web Audio DSP Chain (Anti-Clipping & Amplificação), 2. Mixagem Paralela e Time-Stretching, 3. Motor WebGL com 37 Shaders Nativos, 4. Persistência Offline com IndexedDB & Service Worker, 🛠️ Arquitetura Técnica, 👤 Autor, 🎧 Binaural Labs Pro — Interactive Portfolio Demo, 🚀 Como Executar Localmente (+3 more)

### Community 59 - "W"
Cohesion: 0.07
Nodes (12): bi(), Fs(), _i(), on, pn, pt, rn, Si() (+4 more)

### Community 64 - "setupTrackEventListeners"
Cohesion: 0.24
Nodes (12): applyPendingCachedSrcIfIdle(), connectTrackToWebAudio(), handleTrackStoppedState(), hasAnyActiveOrDesiredTracks(), initAudioEngine(), nextTrackToken(), safePlayTrack(), setupTrackEventListeners() (+4 more)

### Community 65 - "e"
Cohesion: 0.28
Nodes (7): cl, il(), load(), or(), parse(), parseAnimations(), e()

### Community 67 - "q"
Cohesion: 0.23
Nodes (3): p(), q, zi()

### Community 69 - ".toJSON"
Cohesion: 0.14
Nodes (3): ac, r(), tc

### Community 72 - "ol"
Cohesion: 0.15
Nodes (4): ol, setTexturePath(), uc, vc

### Community 73 - "unlockAppWithTracks"
Cohesion: 0.25
Nodes (11): calculateDecibels(), escapeHtml(), renderTracks(), setMasterBoost(), setMasterVolume(), setupMasterBoostControls(), setupMasterVolumeControls(), setupSoundMasterWidget() (+3 more)

### Community 74 - "K"
Cohesion: 0.17
Nodes (4): br, K, kr, nr

### Community 76 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 77 - "hl"
Cohesion: 0.24
Nodes (5): hl, parseImages(), sl, ul, o()

### Community 79 - ".update"
Cohesion: 0.16
Nodes (4): cs, is, rr, Ys()

### Community 80 - ".dispatchEvent"
Cohesion: 0.17
Nodes (3): Re(), ts(), v()

### Community 83 - "ct"
Cohesion: 0.08
Nodes (5): ct(), es(), ns(), qc, Mt()

### Community 84 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 85 - ".rotateOnAxis"
Cohesion: 0.18
Nodes (3): Ee(), Te(), xe()

### Community 86 - "manifest.json"
Cohesion: 0.20
Nodes (9): background_color, description, display, icons, name, orientation, short_name, start_url (+1 more)

### Community 87 - "initBackground"
Cohesion: 0.36
Nodes (9): getRandomGalleryFromPool(), initBackground(), changeBackground(), getNextBgUrl(), loadVideoSource(), playNextVideoTrack(), startBgInterval(), updateIndicator() (+1 more)

### Community 90 - "zt"
Cohesion: 0.21
Nodes (4): Ie(), Ne(), or, zt

### Community 95 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 96 - "checkAllCachesAndStartDownloads"
Cohesion: 0.36
Nodes (9): checkAllCachesAndStartDownloads(), ensureTrackCachedSource(), getCachedAudio(), hasCachedAudio(), openDB(), processDownloadQueue(), queueSingleTrackDownload(), saveCachedAudio() (+1 more)

### Community 100 - ".removeEventListener"
Cohesion: 0.24
Nodes (9): dispose(), s(), gn(), i(), a(), o(), G(), U() (+1 more)

### Community 108 - "ya"
Cohesion: 0.11
Nodes (10): Ah, ca, co(), fh, hh, lo(), Mh, uh() (+2 more)

### Community 116 - "fr"
Cohesion: 0.83
Nodes (4): fr(), A(), E(), m()

## Knowledge Gaps
- **100 isolated node(s):** `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS`, `GALLERIES_POOL`, `webglTypes` (+95 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 717 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **57 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `three.min.js`, `At`, `U`, `constructor`, `.z`, `ke`, `en`, `.computeFrenetFrames`, `it`, `ar`, `V`, `sr`, `tn`, `ks`, `.lookAt`, `parseObject`, `.copy`, `W`, `le`, `en`, `q`, `K`, `.update`, `.dispatchEvent`, `.x`, `.rotateOnAxis`, `gr`, `zt`, `.updateWorldMatrix`, `.addAttribute`, `fr`?**
  _High betweenness centrality (0.345) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `tn`, `constructor`, `vt`, `.setAttribute`, `St`, `gt`, `Lt`, `.multiplyScalar`, `update`, `updateMatrixWorld`, `ke`, `en`, `copy`, `Ne`, `bt`, `Xe`, `se`, `parseObject`, `.fromJSON`, `yo`, `.dispatchEvent`, `ct`, `.removeEventListener`, `t`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Why does `Lt` connect `Lt` to `three.min.js`, `At`, `tn`, `constructor`, `.setAttribute`, `sn`, `ws`, `gt`, `.multiplyScalar`, `as`, `update`, `ys`, `kl`, `updateMatrixWorld`, `en`, `copy`, `Ne`, `yt`, `pt`, `ls`, `re`, `parseObject`, `.length`, `.isEmpty`, `.fromArray`, `.updateWorldMatrix`, `.applyMatrix3`, `.subVectors`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DEFAULT_TRACKS`, `GALLERIES`, `CINEMATIC_VIDEOS` to the rest of the system?**
  _100 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06376726417866588 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03449367088607595 - nodes in this community are weakly interconnected._