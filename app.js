// ==========================================================================
// BINAURAL LABS PRO - SOFTWARE PORTFOLIO DEMO (FRONT-END ONLY)
// Web Audio API DSP + Shaders WebGL OGL + Cache Offline IndexedDB
// ==========================================================================

// --------------------------------------------------------------------------
// 📱 DETECÇÃO DE AMBIENTE: ANDROID APK (FULLSCREEN) VS WEB (CONTAINER BOX)
// --------------------------------------------------------------------------
(function() {
  const isAndroidApk = !!window.AndroidBridge ||
                       (window.location.protocol === 'https:' && window.location.host === 'appassets.androidplatform.net') ||
                       (navigator.userAgent && navigator.userAgent.includes('BinauralProApp')) ||
                       (window.location.protocol === 'file:' && window.location.pathname.includes('/android_asset/'));
  window.isAndroidApk = isAndroidApk;
  if (isAndroidApk) {
    document.documentElement.classList.add('android-apk');
    if (document.body) {
      document.body.classList.add('android-apk');
    } else {
      document.addEventListener('DOMContentLoaded', () => document.body.classList.add('android-apk'));
    }
  } else {
    document.documentElement.classList.add('web-env');
    if (document.body) {
      document.body.classList.add('web-env');
    } else {
      document.addEventListener('DOMContentLoaded', () => document.body.classList.add('web-env'));
    }
  }
})();

// --------------------------------------------------------------------------
// 🚀 GALAXY HARDWARE ENGINE & BACKGROUND ZERO-GLITCH AUDIO OPTIMIZER
// Suspende completamente renderizações pesadas, DOM e timers ao entrar em segundo plano
// --------------------------------------------------------------------------
(function() {
  let _isVisualsSuspended = false;

  window.isVisualsSuspended = function() {
    return _isVisualsSuspended;
  };

  window._binauralSuspendHandler = function(suspend) {
    _isVisualsSuspended = !!suspend;

    if (_isVisualsSuspended) {
      // 1. Pausa timers de rotação de backgrounds e vídeos
      if (typeof window.pauseBackgroundEngine === 'function') {
        window.pauseBackgroundEngine();
      }
      // 2. Notifica o otimizador do visualizador para interromper o render loop imediatamente
      if (window.binauralOptimizer && typeof window.binauralOptimizer.setPowerSave === 'function') {
        window.binauralOptimizer.setPowerSave(true);
      }
    } else {
      // 1. Reativa timers de imagem/vídeo
      if (typeof window.resumeBackgroundEngine === 'function') {
        window.resumeBackgroundEngine();
      }
      // 2. Notifica o otimizador do visualizador para retomar o render loop
      if (window.binauralOptimizer && typeof window.binauralOptimizer.setPowerSave === 'function') {
        window.binauralOptimizer.setPowerSave(false);
      }
    }
  };

  window.suspendBinauralVisuals = function(suspend) {
    window._binauralSuspendHandler(suspend);
  };
})();

// --------------------------------------------------------------------------
// 0. CATÁLOGO LOCAL DE FAIXAS (AUDIOS HQ 320 KBPS & DEMO EDITION)
// --------------------------------------------------------------------------
const DEFAULT_TRACKS = [
  {
    id: "alpha-flow",
    title: "Alpha Flow Wave (10 Hz)",
    desc: "Ondas Alpha Estéreo 320 kbps • Foco Criativo, Estado de Flow & Clareza Mental",
    size: "6.9 MB",
    file: "audios/alpha-flow.mp3",
    order: 1
  },
  {
    id: "theta-meditation",
    title: "Theta Deep State (6 Hz)",
    desc: "Ondas Theta de Alta Fidelidade • Meditação Profunda, Relaxamento & Intuição",
    size: "6.9 MB",
    file: "audios/theta-meditation.mp3",
    order: 2
  },
  {
    id: "delta-sleep",
    title: "Delta Restorative (2.5 Hz)",
    desc: "Ondas Delta Puras • Sono Reparador, Relaxamento Neural & Repouso Profundo",
    size: "6.9 MB",
    file: "audios/delta-sleep.mp3",
    order: 3
  },
  {
    id: "gamma-focus",
    title: "Gamma Hyper-Focus (40 Hz)",
    desc: "Frequência Gamma 40Hz • Máxima Atenção, Processamento Cognitivo e Retenção",
    size: "6.9 MB",
    file: "audios/gamma-focus.mp3",
    order: 4
  },
  {
    id: "solfeggio-528hz",
    title: "Solfeggio Frequency (528 Hz)",
    desc: "Frequência dos Milagres & Transformação • Ressonância Harmônica Natural",
    size: "6.9 MB",
    file: "audios/solfeggio-528hz.mp3",
    order: 5
  },
  {
    id: "schumann-resonance",
    title: "Schumann Resonance (7.83 Hz)",
    desc: "Pulso Geoeletromagnético Terrestre • Sincronização Hemisférica & Equilíbrio",
    size: "6.9 MB",
    file: "audios/schumann-resonance.mp3",
    order: 6
  }
];

// --------------------------------------------------------------------------
// 2. GALERIAS DE BACKGROUNDS ESTÁTICAS E SHADERS WEBGL (DEMO EDITION)
// --------------------------------------------------------------------------
const GALLERIES = {
  gym: [
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/012f4996731b766a5f6fce9ae5fa16a0.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/04747ba8c86d370f14b19aff88c73f77.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/1-20260505_170907.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/2-20260327_135337.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/3-20260313_123924.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/416bb19b1eefa7c850b4db3cb09bac12_-_co_pia.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/4567a6460e49dca509404aa4031c11d2.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/9811449c83f06fc824d7a95f235d376e_-_co_pia.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/b3668afb13ab00288ff06c9d72453d19.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/c6081876648f7ce1a6e4734daa79e7d4.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/e5ef0ddde9b00540cdf18e4b226e0bee.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/eca2c6f16007ec99ca3c5058876b2af6.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/gym/f4fcf6bb7808351828fbd6ed76cba496.jpg"
  ],
  flowers: [
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/59da96db902a205e9f90e651a4bcaa72.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/797d233401eae1b36818abc988af10d4.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/7f15501be01e3225966e2ab7fe1b735a.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/8e7943acb3073ec2e112542af9fcc2c6.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/a7a3a081d906882bcf9068afc3894eee.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/b268e4783280047be44e09f1fca7dec6.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/beb4c6ac11f067d61799142fe1a6e27d.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/e55174e6ec437489913f134318952c1e.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-casparjade-flowers.mp4",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-ethereal-art-01.mp4",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-ethereal-art-02.mp4",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-ethereal-art-03.mp4",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-pins-flowers-01.mp4"
  ],
  red: [
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/08c3aa3a5c3631b23cec57233f5c365c.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/465148a473500d0bf6c3b9c83b98ec92.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/6c5d14bcb2f0390ee694119aa6704655.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/7361af8ac2d01d02c9752f89b3365d47.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/963a4bd9af77842586e2b4cdd53eb931.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/f8247f7bffb7269d9e3b2310844b330d.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/red/fb71f9cd02c7e3f7e41589d90f6fdaa8.jpg"
  ],
  soft: [
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/05f22143098023a6978520a73a77637e.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/142622f0d35efbffebc9b8a7995168dd.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/2ed1bbbc36f98efb6bc1492f9dfd62e9.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/37c572ab0404204cb6f367c2a9f78a54.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/3e3b1728d96b733b8f3bbf418021dd42.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/47b16f9cf81f7fd7970174e5480bbf44.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/4bcfbdd3e887601ee60f33d7b796437a.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/69b55c9be40f117fd5f076d27334d2cf.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/6e86f5937cb8ef54593b94952a59d5a1.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/71acf6cb2cad2c986df87d817a06c33b.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/72859fb9ef398cd2a69777dc26d7d1d2.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/73ba35d0e4557dacaeb9ffaab42cd635.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/747c0ca848cc44632e4c94436348fe07.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/756e5f7a3bd5bb2b3c9914b5a26d96f7.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/79d8339d359c2237c12fd9a6517f04ba.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/7b78f45b8a8f62b1cb9c7477d0b83f63.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/800c456fafbe63fae067663194fe47e9.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/8f432d4e77f909f3abccb186f47ffff3.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/a79b1e16d1b288ed3ac05c54cb4042c2.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/b1cd9d06a79b40e08ff9b945cd051aab.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/b26f28a14964906204ec288ddf524432.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/bbf00645951aa952366c3a446a07c990.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/c4058aae27b4310eb2c979cf9f6a817d.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/dbcf969b5a495adc15c4e83ab11be202.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/e82d7e3487abb787a3398210d02801c8.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/f24ac251210bc82b90f9c33ce2438194.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/f9f930471adfb299ae9ad2f9b319421b.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/video-pins-soft-01.mp4"
  ],
  motivation: [
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/1000427297.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/1000427303.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/1000427312.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/img_8287.jpeg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/img_9915.jpeg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_001457333.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_001517436.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_001556669.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_001606315.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_001652062.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_001856594.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_002046811.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_002145497.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/klmagnata_7__20261104_002203140.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/projetounohome_20260613_155750_319.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/projetounohome_20260613_155802_757.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/projetounohome_20260613_155833_559.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/projetounohome_20260613_155903_814.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/projetounohome_20260613_171838_541.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/vaideuno_20260613_155457_985.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/vaideuno_20260613_155513_639.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/vaideuno_20260613_170029_918.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/vaideuno_20260613_171916_766.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/welitonofc001-20260222-0004.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/welitonofc001-20260222-0049.jpg",
    "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/motivation/welitonofc001-20260222-0097.jpg"
  ],
  nature: [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80"
  ],
  space: [
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1920&q=80"
  ]
};

const CINEMATIC_VIDEOS = [];

/* MCP_VIDEO_BG_ENGINE_V2 */
const LOCAL_VIDEO_BACKGROUNDS = [
  "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-casparjade-flowers.mp4",
  "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-ethereal-art-01.mp4",
  "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-ethereal-art-02.mp4",
  "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-ethereal-art-03.mp4",
  "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/flowers/video-pins-flowers-01.mp4",
  "https://kbqxzmyasstdvvbfymft.supabase.co/storage/v1/object/public/binaural-backgrounds/soft/video-pins-soft-01.mp4"
];

(function() {
  if (window.__mcpVideoEngine && window.__mcpVideoEngine.__v2) return;
  let endingHandled = false;
  let currentToken = 0;

  function isVideoUrl(url) {
    return typeof url === 'string' && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url);
  }

  function silence(v) {
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.volume = 0;
    v.playsInline = true;
    v.loop = false;
    v.disablePictureInPicture = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.setAttribute('controlslist', 'nodownload noplaybackrate nofullscreen');
    v.style.pointerEvents = 'none';
  }

  function ensureDom() {
    const host = document.getElementById('bg-slideshow') || document.body;
    if (!host) return {};
    let vb = document.getElementById('bg-video-backdrop');
    if (!vb) {
      vb = document.createElement('video');
      vb.id = 'bg-video-backdrop';
      vb.className = 'bg-video-backdrop';
      silence(vb);
      host.prepend(vb);
    }
    let v1 = document.getElementById('bg-video-1');
    if (!v1) {
      v1 = document.createElement('video');
      v1.id = 'bg-video-1';
      v1.className = 'bg-video-layer';
      silence(v1);
      host.appendChild(v1);
    }
    let v2 = document.getElementById('bg-video-2');
    if (!v2) {
      v2 = document.createElement('video');
      v2.id = 'bg-video-2';
      v2.className = 'bg-video-layer';
      silence(v2);
      host.appendChild(v2);
    }
    let vv = document.getElementById('bg-video-vignette');
    if (!vv) {
      vv = document.createElement('div');
      vv.id = 'bg-video-vignette';
      document.body.insertBefore(vv, host.nextSibling || null);
    }
    return { vb, v1, v2, vv };
  }

  function applyFraming(vid, url) {
    if (!vid) return;
    const { vb, vv } = ensureDom();
    const vw = vid.videoWidth || 0;
    const vh = vid.videoHeight || 0;
    if (!vw || !vh) {
      if (vv) vv.classList.add('visible');
      return;
    }
    const videoAR = vw / vh;
    const viewAR = (window.innerWidth || 1280) / Math.max(1, window.innerHeight || 720);
    const ratioGap = Math.max(videoAR / viewAR, viewAR / videoAR);
    const needsFraming = ratioGap > 1.32;

    vid.classList.toggle('is-framed', needsFraming);
    if (vv) {
      vv.classList.add('visible');
      vv.classList.toggle('portrait-mode', needsFraming);
    }
    if (vb) {
      if (needsFraming) {
        silence(vb);
        vb.style.display = 'block';
        if (vb.getAttribute('src') !== url) {
          vb.src = url;
          vb.load();
        }
        try { vb.currentTime = vid.currentTime || 0; } catch (e) {}
        vb.classList.add('active');
        vb.play().catch(() => {});
      } else {
        vb.classList.remove('active');
        try { vb.pause(); } catch (e) {}
        vb.style.display = 'none';
      }
    }
  }

  function hideAll() {
    currentToken++;
    endingHandled = false;
    const vb = document.getElementById('bg-video-backdrop');
    const v1 = document.getElementById('bg-video-1');
    const v2 = document.getElementById('bg-video-2');
    const vv = document.getElementById('bg-video-vignette');
    [v1, v2, vb].forEach(v => {
      if (!v) return;
      v.onended = null;
      v.ontimeupdate = null;
      v.onerror = null;
      v.onloadedmetadata = null;
      v.classList.remove('active', 'is-framed', 'is-dipping');
      try { v.pause(); } catch (e) {}
      v.style.display = 'none';
    });
    if (vv) vv.classList.remove('visible', 'portrait-mode', 'ending-pulse');
  }

  function play(url, preloadNextUrl, onAdvance, _retry) {
    const retryCount = _retry || 0;
    const { v1, v2, vv } = ensureDom();
    if (!v1 || !v2) return;

    const myToken = ++currentToken;
    endingHandled = false;
    v1.style.display = 'block';
    v2.style.display = 'block';

    const useFirst = !v1.classList.contains('active');
    const activeVid = useFirst ? v1 : v2;
    const prevVid = useFirst ? v2 : v1;

    silence(activeVid);
    silence(prevVid);

    prevVid.onended = null;
    prevVid.ontimeupdate = null;
    prevVid.onerror = null;
    prevVid.classList.remove('active', 'is-dipping');

    activeVid.classList.remove('is-dipping');
    if (vv) vv.classList.remove('ending-pulse');

    if (activeVid.getAttribute('src') !== url) {
      activeVid.src = url;
      activeVid.load();
    } else {
      try { activeVid.currentTime = 0; } catch (e) {}
    }

    activeVid.onloadedmetadata = () => applyFraming(activeVid, url);
    if (activeVid.readyState >= 1) applyFraming(activeVid, url);

    activeVid.classList.add('active');
    activeVid.play().catch(() => {});

    if (preloadNextUrl && isVideoUrl(preloadNextUrl) && prevVid.getAttribute('src') !== preloadNextUrl) {
      setTimeout(() => {
        if (myToken !== currentToken) return;
        if (!prevVid.classList.contains('active')) {
          prevVid.src = preloadNextUrl;
          prevVid.preload = 'auto';
          prevVid.load();
        }
      }, 600);
    }

    const triggerAdvance = () => {
      if (myToken !== currentToken || endingHandled) return;
      endingHandled = true;
      activeVid.ontimeupdate = null;
      activeVid.onended = null;
      activeVid.classList.add('is-dipping');
      if (vv) vv.classList.add('ending-pulse');
      setTimeout(() => {
        if (myToken !== currentToken) return;
        if (typeof onAdvance === 'function') onAdvance();
      }, 650);
    };

    activeVid.ontimeupdate = () => {
      if (myToken !== currentToken) return;
      if (activeVid.duration && activeVid.duration > 2.2) {
        const remaining = activeVid.duration - activeVid.currentTime;
        if (remaining <= 0.9 && !endingHandled) triggerAdvance();
      }
      const vb = document.getElementById('bg-video-backdrop');
      if (vb && vb.classList.contains('active') && Math.abs((vb.currentTime || 0) - (activeVid.currentTime || 0)) > 0.35) {
        try { vb.currentTime = activeVid.currentTime; } catch (e) {}
      }
    };

    activeVid.onended = () => triggerAdvance();
    activeVid.onerror = () => {
      if (myToken !== currentToken) return;
      if (retryCount < 3 && typeof onAdvance === 'function') {
        activeVid.onerror = null;
        setTimeout(() => {
          if (myToken === currentToken) onAdvance();
        }, 250);
      }
    };
  }

  function pause() {
    const v1 = document.getElementById('bg-video-1');
    const v2 = document.getElementById('bg-video-2');
    const vb = document.getElementById('bg-video-backdrop');
    [v1, v2, vb].forEach(v => { if (v && !v.paused) { try { v.pause(); } catch (e) {} } });
  }

  function resume() {
    const v1 = document.getElementById('bg-video-1');
    const v2 = document.getElementById('bg-video-2');
    const vb = document.getElementById('bg-video-backdrop');
    [v1, v2, vb].forEach(v => {
      if (v && v.classList.contains('active') && v.style.display !== 'none' && v.paused) {
        silence(v);
        v.play().catch(() => {});
      }
    });
  }

  window.addEventListener('resize', () => {
    const v1 = document.getElementById('bg-video-1');
    const v2 = document.getElementById('bg-video-2');
    const active = [v1, v2].find(v => v && v.classList.contains('active') && v.style.display !== 'none');
    if (active && active.getAttribute('src')) applyFraming(active, active.getAttribute('src'));
  }, { passive: true });

  window.__mcpVideoEngine = {
    __v2: true,
    LOCAL_VIDEO_BACKGROUNDS,
    isVideoUrl,
    silence,
    ensureDom,
    applyFraming,
    hideAll,
    play,
    pause,
    resume
  };
})();


const GALLERIES_POOL = [
  "soft", "red", "nature", "space", "videobackground", "galaxybits", "softaurora", "particles", "ghostfibers", "plasmawave", "strands", "siderays", "beams", "floatinglines", "silk", "radar", "ripplegrid", "pixelblast", "magicrings", "gridscan", "liquidchrome", "linewaves", "ferrofluid", "dither", "darkveil", "webthreads", "topography", "balatro", "faultyterminal", "morphslider", "antigravity", "aurora", "letterglitch", "plasma", "liquidether", "orb", "prism", "prismaticburst", "lightning", "evileye", "lighttunnel", "ancidsquares", "moltenmetal"
];

const webglTypes = [
  "softaurora", "particles", "ghostfibers", "plasmawave", "strands", "siderays", "beams", "floatinglines", "silk", "radar", "ripplegrid", "pixelblast", "magicrings", "gridscan", "liquidchrome", "linewaves", "ferrofluid", "dither", "darkveil", "webthreads", "topography", "balatro", "faultyterminal", "morphslider", "antigravity", "aurora", "letterglitch", "plasma", "liquidether", "orb", "prism", "prismaticburst", "lightning", "evileye", "lighttunnel", "ancidsquares", "moltenmetal"
];

const VALID_BG_CATEGORIES = new Set(["random", "galaxybits", "video", "videobackground", ...Object.keys(GALLERIES), ...webglTypes]);

function getRandomGalleryFromPool() {
  return GALLERIES_POOL[Math.floor(Math.random() * GALLERIES_POOL.length)];
}

// --------------------------------------------------------------------------
// 3. ESTADO GLOBAL DO SISTEMA
// --------------------------------------------------------------------------
let isUnlocked = false;
let wallpaperCategory = localStorage.getItem('binaural_wallpaper_category') || 'galaxybits';
if (wallpaperCategory === 'acidsquares') {
  wallpaperCategory = 'ancidsquares';
  try { localStorage.setItem('binaural_wallpaper_category', 'ancidsquares'); } catch(e) {}
} else if (!VALID_BG_CATEGORIES.has(wallpaperCategory)) {
  wallpaperCategory = 'galaxybits';
  try { localStorage.setItem('binaural_wallpaper_category', 'galaxybits'); } catch(e) {}
}
let currentBgIndex = 0;
let bgInterval = null;
let bgSpeed = parseInt(localStorage.getItem('binaural_speed')) || 3000;
let bgBlur = parseInt(localStorage.getItem('binaural_bg_blur')) || 0;
if (isNaN(bgBlur) || bgBlur < 0 || bgBlur > 25) bgBlur = 0;
let bgDim = parseInt(localStorage.getItem('binaural_bg_dim'));
if (isNaN(bgDim) || bgDim < 0 || bgDim > 90) bgDim = 30;

function applyBackgroundAtmosphere() {
  document.documentElement.style.setProperty('--bg-blur', `${bgBlur}px`);
  document.documentElement.style.setProperty('--bg-darkness', `${bgDim / 100}`);
}
applyBackgroundAtmosphere();
let tracksData = [];

// Web Audio API State
let audioCtx = null;
let masterCompressorNode = null;
let masterGainNode = null;
let masterBoostNode = null;
let analyserNode = null;
let masterVolume = parseFloat(localStorage.getItem('binaural_master_volume'));
if (isNaN(masterVolume) || masterVolume < 0 || masterVolume > 1) masterVolume = 1.0;
let preMuteVolume = masterVolume > 0 ? masterVolume : 1.0;
let masterDuckFactor = 1.0;
let masterBoost = parseFloat(localStorage.getItem('binaural_master_boost'));
if (isNaN(masterBoost) || masterBoost < 1.0 || masterBoost > 4.0) masterBoost = 1.0;
let isMasterBoostEnabled = localStorage.getItem('binaural_master_boost_enabled') === 'true';
const audioSourcesMap = new Map();       // audioElement -> MediaElementAudioSourceNode
const trackVolumeNodesMap = new Map();   // trackId -> GainNode (Volume 0.0 - 1.0)
const trackBoostNodesMap = new Map();    // trackId -> GainNode (Booster 1.0 - 4.0)
const pendingBlobUrls = new Map();       // trackId -> cached blob URL aguardando pausa

// Fila de Downloads Locais / IndexedDB
let downloadQueue = [];
let isDownloadingQueue = false;

// Configuração do Limitador Master Anti-Distorção (Studio Brickwall Limiter)
// Preserva a pureza de ondas senoidais graves (40-120Hz) sem intermodulação ou chiado
const compressorConfig = {
  threshold: -0.1, // dB (Transparência acústica total para tons binaurais puros)
  knee: 4,         // dB (Curva linear de alta fidelidade)
  ratio: 12,       // Brickwall limiter para contenção de picos caso o booster seja acionado
  attack: 0.003,   // 3ms: Supressão instantânea sem ondulação cíclica
  release: 0.350   // 350ms: Recuperação transparente sem ruído de bombeamento
};

// Elementos do DOM estáticos
const loginScreen = document.getElementById('login-screen');
const appMain = document.getElementById('app-main');
const bgSlideshow = document.getElementById('bg-slideshow');
const bgLayerActive = document.getElementById('bg-layer-active');
const bgLayerNext = document.getElementById('bg-layer-next');

const statusTag = document.getElementById('status-tag');
const badgePlayingCount = document.getElementById('badge-playing-count');

const btnPlayAll = document.getElementById('btn-play-all');
const btnPauseAll = document.getElementById('btn-pause-all');

// ==============================================================================
// 🧠 SISTEMA DE MEMÓRIA DE REPRODUÇÃO BINAURAL (WEB & MOBILE APK)
// ==============================================================================
const PLAYBACK_MEMORY_KEY = 'binaural_playback_memory_v1';
const trackDesiredPlaying = new Map();       // trackId -> boolean (estado pretendido pelo usuário/sistema)
const trackPlayTokens = new Map();           // trackId -> contador monotônico por faixa
const pendingRestorePositions = new Map();   // trackId -> minutagem aguardando loadedmetadata
const lastTimeSaveAt = new Map();            // trackId -> timestamp da última gravação periódica
const programmaticPauseTracks = new Set();   // trackId -> pausa programática (ignora evento 'pause' redundante)
const cachedTrackIds = new Set();            // trackId -> já confirmado no IndexedDB
let globalStopEpoch = 0;
let batchResumeTokenCounter = 0;
let activeResumeBatchToken = 0;
let desiredAudioCtxRunning = false;
let audioCtxQueue = Promise.resolve();
let lastBridgeState = { playing: null, title: null, posSec: -1, durSec: null };
let memoryPersistTimer = null;

function formatTimeMMSS(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 1) return '00:00';
  const sec = Math.floor(totalSeconds);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function isTrackActivelyPlaying(trackId) {
  if (trackDesiredPlaying.get(trackId)) return true;
  const audio = document.getElementById(`audio-${trackId}`);
  return !!(audio && !audio.paused && !audio.ended);
}

const PlaybackMemorySystem = {
  _tracks: [],
  _positions: {},
  _volumes: {},
  _speeds: {},
  _boosts: {},
  _loops: {},

  init() {
    try {
      const stored = localStorage.getItem(PLAYBACK_MEMORY_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const filtered = (tracksData && tracksData.length > 0)
            ? parsed.filter(id => tracksData.some(t => t.id === id))
            : parsed;
          this._tracks = Array.from(new Set(filtered));
        } else if (parsed && typeof parsed === 'object') {
          const trackList = Array.isArray(parsed.tracks) ? parsed.tracks : [];
          const filtered = (tracksData && tracksData.length > 0)
            ? trackList.filter(id => tracksData.some(t => t.id === id))
            : trackList;
          this._tracks = Array.from(new Set(filtered));
          this._positions = (parsed.positions && typeof parsed.positions === 'object') ? parsed.positions : {};
          this._volumes = (parsed.volumes && typeof parsed.volumes === 'object') ? parsed.volumes : {};
          this._speeds = (parsed.speeds && typeof parsed.speeds === 'object') ? parsed.speeds : {};
          this._boosts = (parsed.boosts && typeof parsed.boosts === 'object') ? parsed.boosts : {};
          this._loops = (parsed.loops && typeof parsed.loops === 'object') ? parsed.loops : {};
        }
      }
    } catch (e) {
      console.warn("⚠️ [PlaybackMemory] Erro ao carregar memória:", e);
    }

    this.updateUI();
  },

  getActiveTracks() {
    if (this._tracks && this._tracks.length > 0) {
      if (tracksData && tracksData.length > 0) {
        const valid = this._tracks.filter(id => tracksData.some(t => t.id === id));
        return Array.from(new Set(valid));
      }
      return Array.from(new Set(this._tracks));
    }
    return [];
  },

  getTrackState(trackId) {
    const rawPos = this._positions ? this._positions[trackId] : undefined;
    const rawVol = this._volumes ? this._volumes[trackId] : undefined;
    const rawSpeed = this._speeds ? this._speeds[trackId] : undefined;
    const rawBoost = this._boosts ? this._boosts[trackId] : undefined;
    const rawLoop = this._loops ? this._loops[trackId] : undefined;

    const position = (typeof rawPos === 'number' && Number.isFinite(rawPos) && rawPos >= 0) ? rawPos : 0;
    const volume = (typeof rawVol === 'number' && Number.isFinite(rawVol))
      ? Math.max(0.0, Math.min(1.0, rawVol))
      : 1.0;
    const speed = (typeof rawSpeed === 'number' && Number.isFinite(rawSpeed))
      ? Math.max(0.5, Math.min(5.0, rawSpeed))
      : 1.0;
    const boost = (rawBoost && typeof rawBoost === 'object')
      ? {
          enabled: !!rawBoost.enabled,
          value: (typeof rawBoost.value === 'number' && Number.isFinite(rawBoost.value))
            ? Math.max(1.0, Math.min(4.0, rawBoost.value))
            : 1.0
        }
      : { enabled: false, value: 1.0 };
    const loop = (typeof rawLoop === 'boolean') ? rawLoop : true;

    return { position, volume, speed, boost, loop };
  },

  updateTrackSnapshot(trackId, snapshot = {}, persistImmediate = true) {
    if (!trackId) return;
    if (typeof snapshot.position === 'number' && Number.isFinite(snapshot.position) && snapshot.position >= 0) {
      this._positions[trackId] = snapshot.position;
    }
    if (typeof snapshot.volume === 'number' && Number.isFinite(snapshot.volume)) {
      this._volumes[trackId] = Math.max(0.0, Math.min(1.0, snapshot.volume));
    }
    if (typeof snapshot.speed === 'number' && Number.isFinite(snapshot.speed)) {
      this._speeds[trackId] = Math.max(0.5, Math.min(5.0, snapshot.speed));
    }
    if (typeof snapshot.boost === 'object' && snapshot.boost !== null) {
      const bVal = (typeof snapshot.boost.value === 'number' && Number.isFinite(snapshot.boost.value))
        ? Math.max(1.0, Math.min(4.0, snapshot.boost.value))
        : 1.0;
      this._boosts[trackId] = { enabled: !!snapshot.boost.enabled, value: bVal };
    }
    if (typeof snapshot.loop === 'boolean') {
      this._loops[trackId] = snapshot.loop;
    }
    if (persistImmediate) {
      this._persist();
    } else {
      this._schedulePersist();
    }
  },

  captureTrackUIState(trackId) {
    if (!trackId) return;
    const audio = document.getElementById(`audio-${trackId}`);
    const volSlider = document.getElementById(`volume-slider-${trackId}`);
    const speedSlider = document.getElementById(`speed-slider-${trackId}`);
    const boostSlider = document.getElementById(`boost-slider-${trackId}`);
    const boostToggle = document.getElementById(`btn-toggle-boost-${trackId}`);
    const loopToggle = document.getElementById(`loop-${trackId}`);

    if (audio && !pendingRestorePositions.has(trackId) && !isNaN(audio.currentTime) && audio.currentTime > 0) {
      this._positions[trackId] = audio.currentTime;
    }
    if (volSlider) {
      const parsedVol = parseFloat(volSlider.value);
      if (Number.isFinite(parsedVol)) {
        this._volumes[trackId] = Math.max(0.0, Math.min(1.0, parsedVol));
      }
    }
    if (speedSlider) {
      const parsedSpeed = parseFloat(speedSlider.value);
      if (Number.isFinite(parsedSpeed)) {
        this._speeds[trackId] = Math.max(0.5, Math.min(5.0, parsedSpeed));
      }
    }
    if (boostSlider && boostToggle) {
      const parsedBoost = parseFloat(boostSlider.value);
      this._boosts[trackId] = {
        enabled: !!boostToggle.checked,
        value: Number.isFinite(parsedBoost) ? Math.max(1.0, Math.min(4.0, parsedBoost)) : 1.0
      };
    }
    if (loopToggle) {
      this._loops[trackId] = !!loopToggle.checked;
    }
  },

  saveActiveTracks(ids, captureCurrentState = true) {
    if (!Array.isArray(ids)) return;
    if (ids.length === 0) return;

    const validIds = (tracksData && tracksData.length > 0)
      ? ids.filter(id => tracksData.some(t => t.id === id))
      : ids;
    if (validIds.length === 0) return;

    const uniqueIds = Array.from(new Set(validIds));
    this._tracks = [...uniqueIds];

    if (captureCurrentState) {
      uniqueIds.forEach(id => this.captureTrackUIState(id));
    }

    this._persist();
    this.updateUI();
  },

  addTrackToQueue(trackId, { resetIdleQueueIfNoActive = false } = {}) {
    if (!trackId) return;
    const valid = !(tracksData && tracksData.length > 0) || tracksData.some(t => t.id === trackId);
    if (!valid) return;

    if (resetIdleQueueIfNoActive) {
      this._tracks = [trackId];
    } else {
      const current = this.getActiveTracks();
      if (!current.includes(trackId)) {
        current.push(trackId);
      }
      this._tracks = current;
    }
    this.captureTrackUIState(trackId);
    this._persist();
    this.updateUI();
  },

  removeTrackFromQueue(trackId) {
    if (!trackId) return;
    const current = this.getActiveTracks();
    const next = current.filter(id => id !== trackId);
    if (next.length !== current.length) {
      this._tracks = next;
      this._persist();
      this.updateUI();
    }
  },

  clearQueue() {
    this._tracks = [];
    this._persist();
    this.updateUI();
  },

  clearMemory() {
    this._tracks = [];
    this._positions = {};
    this._volumes = {};
    this._speeds = {};
    this._boosts = {};
    this._loops = {};
    try {
      localStorage.removeItem(PLAYBACK_MEMORY_KEY);
    } catch(e) {}
    this.updateUI();
  },

  _schedulePersist() {
    if (memoryPersistTimer) return;
    memoryPersistTimer = setTimeout(() => {
      memoryPersistTimer = null;
      this._persist();
    }, 1200);
  },

  _persist() {
    if (memoryPersistTimer) {
      clearTimeout(memoryPersistTimer);
      memoryPersistTimer = null;
    }
    try {
      const payload = {
        tracks: this._tracks,
        positions: this._positions,
        volumes: this._volumes,
        speeds: this._speeds,
        boosts: this._boosts,
        loops: this._loops,
        updatedAt: Date.now()
      };
      localStorage.setItem(PLAYBACK_MEMORY_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn("⚠️ [PlaybackMemory] Erro ao persistir memória:", e);
    }
  },

  updateUI() {
    const memoryBadge = document.getElementById('badge-memory-count');
    const resumeBtn = document.getElementById('btn-play-all');
    const clearQueueBtn = document.getElementById('btn-clear-queue');
    const activeTracks = this.getActiveTracks();
    const count = activeTracks.length;

    let playingCount = 0;
    if (tracksData && tracksData.length > 0) {
      tracksData.forEach(t => {
        if (isTrackActivelyPlaying(t.id)) playingCount++;
      });
    }
    const pausedInQueueCount = activeTracks.filter(id => !isTrackActivelyPlaying(id)).length;

    if (memoryBadge) {
      if (count > 0) {
        memoryBadge.style.display = 'inline-flex';
        memoryBadge.innerHTML = `<i class="fa-solid fa-brain" style="font-size: 10px; margin-right: 4px;"></i> Memória: ${count}`;
        memoryBadge.setAttribute('title', `${count} faixa(s) na fila/memória: ${activeTracks.join(', ')}`);
      } else {
        memoryBadge.style.display = 'none';
      }
    }

    if (clearQueueBtn) {
      clearQueueBtn.style.display = (!window.isAndroidApk && count > 0) ? 'inline-flex' : 'none';
    }

    if (resumeBtn) {
      if (playingCount === 0 && count > 0) {
        resumeBtn.classList.remove('is-playing-all');
        resumeBtn.innerHTML = count > 1
          ? `<i class="fa-solid fa-play"></i> Resume (${count})`
          : '<i class="fa-solid fa-play"></i> Resume';
        resumeBtn.setAttribute('title', `Retomar ${count} faixa(s) da fila em memória (Resume)`);
      } else if (playingCount > 0 && pausedInQueueCount > 0) {
        resumeBtn.classList.remove('is-playing-all');
        resumeBtn.innerHTML = `<i class="fa-solid fa-play"></i> Resume (${pausedInQueueCount})`;
        resumeBtn.setAttribute('title', `Retomar ${pausedInQueueCount} faixa(s) pausada(s) da fila`);
      } else if (playingCount > 0) {
        resumeBtn.classList.add('is-playing-all');
        resumeBtn.innerHTML = `<i class="fa-solid fa-check"></i> Tocando (${playingCount})`;
        resumeBtn.setAttribute('title', `${playingCount} faixa(s) da fila em reprodução`);
      } else {
        resumeBtn.classList.remove('is-playing-all');
        resumeBtn.innerHTML = '<i class="fa-solid fa-play"></i> Tocar';
        resumeBtn.setAttribute('title', 'Iniciar reprodução da faixa principal');
      }
    }
  }
};

const canvas = document.getElementById('master-visualizer');
const canvasCtx = canvas ? canvas.getContext('2d') : null;

// --------------------------------------------------------------------------
// 4. CACHE OFFLINE INDEXEDDB (BinauralLabsOfflineDB)
// --------------------------------------------------------------------------
const DB_NAME = "BinauralLabsOfflineDB";
const DB_VERSION = 1;
const STORE_NAME = "audio_blobs";

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

async function hasCachedAudio(trackId) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.count(trackId);
      request.onsuccess = () => resolve((request.result || 0) > 0);
      request.onerror = () => resolve(false);
    });
  } catch (e) {
    return false;
  }
}

async function getCachedAudio(trackId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(trackId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    return null;
  }
}

async function saveCachedAudio(trackId, blob) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(blob, trackId);
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    return false;
  }
}

// --------------------------------------------------------------------------
// 5. RENDERIZAÇÃO DAS FAIXAS ULTRA GLASSMORPHISM
// --------------------------------------------------------------------------
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderTracks(tracks) {
  const container = document.getElementById('tracks-list');
  if (!container) return;
  container.innerHTML = "";
  
  // Ordenar determinísticamente pelo campo order
  const sortedTracks = [...tracks].sort((a, b) => (a.order || 99) - (b.order || 99));

  sortedTracks.forEach((track, index) => {
    const safeId = escapeHtml(String(track.id || '').replace(/[^a-zA-Z0-9_-]/g, ''));
    const safeTitle = escapeHtml(track.title);
    const safeDesc = escapeHtml(track.desc || track.description);
    const safeSize = escapeHtml(track.size || 'HQ');
    const safeFile = escapeHtml(track.file);

    const savedState = PlaybackMemorySystem.getTrackState(track.id);
    const initialVol = savedState.volume;
    const initialSpeed = savedState.speed;
    const isBoostOn = savedState.boost.enabled;
    const initialBoost = savedState.boost.value;
    const initialLoop = savedState.loop;
    const initialPos = savedState.position;

    const card = document.createElement('div');
    const isFeatured = track.order === 1;
    card.className = isFeatured ? "track-card glass-panel master-highlight-card" : "track-card glass-panel";
    card.id = `card-${safeId}`;
    card.setAttribute('data-track-id', safeId);
    card.style.setProperty('--card-idx', index);
    
    card.innerHTML = `
      <div class="track-main-info">
        <div class="track-visual-indicator">
          <div class="wave-bar"></div>
          <div class="wave-bar"></div>
          <div class="wave-bar"></div>
        </div>
        <div class="track-meta">
          <div class="track-title-wrapper">
            <h4>${safeTitle}</h4>
            ${isFeatured ? '<span class="badge-master-author"><i class="fa-solid fa-wand-magic-sparkles"></i> Demo Highlight</span>' : ''}
            <span class="track-memory-pill" id="mem-time-${safeId}" style="display: ${initialPos >= 1 ? 'inline-flex' : 'none'};" title="Minutagem salva na memória"><i class="fa-regular fa-clock"></i> ${formatTimeMMSS(initialPos)}</span>
          </div>
          <p>${safeDesc}</p>
        </div>
        <button type="button" id="btn-remove-queue-${safeId}" class="btn-remove-queue" data-remove-queue="${safeId}" title="Remover da fila de reprodução" aria-label="Remover ${safeTitle} da fila">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <button id="btn-toggle-${safeId}" class="btn-play-track" data-action="play" title="Reproduzir / Pausar">
          <i class="fa-solid fa-play"></i>
        </button>
      </div>
      <div class="track-controls">
        <!-- Controle de Volume -->
        <div class="control-row">
          <span class="label"><i class="fa-solid fa-volume-low"></i> Volume: <strong id="volume-val-${safeId}">${Math.round(initialVol * 100)}%</strong></span>
          <input type="range" id="volume-slider-${safeId}" min="0.0" max="1.0" step="0.05" value="${initialVol}" class="styled-slider track-volume-slider">
        </div>

        <!-- Controle de Velocidade -->
        <div class="control-row">
          <span class="label"><i class="fa-solid fa-gauge-high"></i> Velocidade: <strong id="speed-val-${safeId}">${initialSpeed.toFixed(1)}x</strong></span>
          <input type="range" id="speed-slider-${safeId}" min="0.5" max="5.0" step="0.1" value="${initialSpeed}" class="styled-slider track-speed-slider">
        </div>
        
        <!-- Amplificador de Ganho Individual -->
        <div class="track-amplifier-circuit">
          <div class="track-amp-info">
            <div class="track-amp-label">
              <i class="fa-solid fa-bolt track-amp-icon"></i>
              <span>Amplificar Som Natural</span>
            </div>
            <label class="switch">
              <input type="checkbox" id="btn-toggle-boost-${safeId}" class="track-boost-toggle" ${isBoostOn ? 'checked' : ''}>
              <span class="slider-round"></span>
            </label>
          </div>
          <div class="track-amp-slider-container ${isBoostOn ? '' : 'disabled'}" id="amp-slider-wrapper-${safeId}">
            <span class="slider-label">Ganho Extra: <strong id="boost-val-${safeId}">${initialBoost.toFixed(1)}x</strong></span>
            <input type="range" id="boost-slider-${safeId}" min="1.0" max="4.0" step="0.1" value="${initialBoost}" class="styled-slider track-boost-slider" ${isBoostOn ? '' : 'disabled'}>
          </div>
        </div>

        <!-- Caching e Download Direto no IndexedDB -->
        <div class="track-download-row">
          <button id="btn-download-${safeId}" class="btn-download-track">
            <i class="fa-solid fa-cloud-arrow-down"></i> <span id="download-text-${safeId}">Salvar Offline (${safeSize})</span>
          </button>
          <div class="download-progress-bar" id="download-progress-wrapper-${safeId}">
            <div class="download-progress-fill" id="download-progress-fill-${safeId}"></div>
          </div>
        </div>

        <div class="control-row-bottom">
          <label class="loop-toggle">
            <input type="checkbox" id="loop-${safeId}" ${initialLoop ? 'checked' : ''}>
            <span>Repetir faixa</span>
          </label>
          <div class="quick-speed-buttons">
            <button type="button" class="btn-quick-speed" data-target="speed-slider-${safeId}" data-value="1.0">1x</button>
            <button type="button" class="btn-quick-speed" data-target="speed-slider-${safeId}" data-value="2.0">2x</button>
            <button type="button" class="btn-quick-speed" data-target="speed-slider-${safeId}" data-value="3.0">3x</button>
            <button type="button" class="btn-quick-speed" data-target="speed-slider-${safeId}" data-value="5.0">5x</button>
          </div>
        </div>
      </div>
      <audio id="audio-${safeId}" src="${safeFile}" ${initialLoop ? 'loop' : ''} preload="metadata" crossorigin="anonymous"></audio>
    `;
    
    container.appendChild(card);

    const audioEl = document.getElementById(`audio-${safeId}`);
    if (audioEl) {
      audioEl.loop = initialLoop;
      audioEl.playbackRate = initialSpeed;
    }
    updateQuickSpeedButtons(track.id, initialSpeed);
  });

  renderDesktopPlaylist(sortedTracks);
}

// --------------------------------------------------------------------------
// 6. MOTOR DE ÁUDIO WEB AUDIO API (VOLUME, BOOSTER E LIMITER)
// --------------------------------------------------------------------------
function nextTrackToken(trackId) {
  const next = (trackPlayTokens.get(trackId) || 0) + 1;
  trackPlayTokens.set(trackId, next);
  return next;
}

function syncAudioContextState(shouldRun) {
  desiredAudioCtxRunning = !!shouldRun;
  if (!audioCtx || audioCtx.state === 'closed') return audioCtxQueue;

  audioCtxQueue = audioCtxQueue.then(async () => {
    if (!audioCtx || audioCtx.state === 'closed') return;
    try {
      if (desiredAudioCtxRunning) {
        if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') {
          await audioCtx.resume();
        }
      } else {
        if (audioCtx.state === 'running') {
          await audioCtx.suspend();
        }
      }
    } catch (e) {
      console.warn("AudioContext state sync warning:", e);
    }
  });
  return audioCtxQueue;
}

function hasAnyActiveOrDesiredTracks() {
  for (const track of tracksData) {
    if (trackDesiredPlaying.get(track.id)) return true;
    const audio = document.getElementById(`audio-${track.id}`);
    if (audio && !audio.paused && !audio.ended) return true;
  }
  return false;
}

function tryApplyPendingSeek(trackId, audio, isCanPlay = false) {
  if (!audio || !pendingRestorePositions.has(trackId)) return false;
  const targetPos = pendingRestorePositions.get(trackId);
  if (!(targetPos > 0)) {
    pendingRestorePositions.delete(trackId);
    return false;
  }
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    const hasSeekableRange = audio.seekable && audio.seekable.length > 0;
    if (hasSeekableRange || isCanPlay) {
      try {
        const clamped = targetPos >= audio.duration - 0.5 ? 0 : targetPos;
        if (Math.abs(audio.currentTime - clamped) > 1.5) {
          audio.currentTime = clamped;
        }
        if ((isCanPlay || audio.readyState >= 3) && !audio.seeking && Math.abs(audio.currentTime - clamped) <= 2.0) {
          pendingRestorePositions.delete(trackId);
        }
        return true;
      } catch (e) {}
    }
  }
  return false;
}

function scheduleOrApplySeek(trackId, audio, targetPos) {
  if (!audio || !(targetPos > 0)) return;
  pendingRestorePositions.set(trackId, targetPos);
  if (audio.readyState >= 1) {
    tryApplyPendingSeek(trackId, audio, audio.readyState >= 3);
  }
}

function applyTrackAudioSettings(trackId, audio, { restorePosition = true } = {}) {
  const savedState = PlaybackMemorySystem.getTrackState(trackId);

  const volSlider = document.getElementById(`volume-slider-${trackId}`);
  const volVal = document.getElementById(`volume-val-${trackId}`);
  if (volSlider) {
    volSlider.value = savedState.volume;
    if (volVal) volVal.textContent = `${Math.round(savedState.volume * 100)}%`;
  }

  const speedSlider = document.getElementById(`speed-slider-${trackId}`);
  const speedVal = document.getElementById(`speed-val-${trackId}`);
  if (speedSlider) {
    speedSlider.value = savedState.speed;
    if (speedVal) speedVal.textContent = `${savedState.speed.toFixed(1)}x`;
  }
  updateQuickSpeedButtons(trackId, savedState.speed);

  const boostSlider = document.getElementById(`boost-slider-${trackId}`);
  const boostToggle = document.getElementById(`btn-toggle-boost-${trackId}`);
  const boostVal = document.getElementById(`boost-val-${trackId}`);
  const ampSliderWrapper = document.getElementById(`amp-slider-wrapper-${trackId}`);
  if (boostToggle) boostToggle.checked = !!savedState.boost.enabled;
  if (boostSlider) {
    boostSlider.value = savedState.boost.value;
    boostSlider.disabled = !savedState.boost.enabled;
  }
  if (boostVal) boostVal.textContent = `${savedState.boost.value.toFixed(1)}x`;
  if (ampSliderWrapper) {
    ampSliderWrapper.classList.toggle('disabled', !savedState.boost.enabled);
  }

  const loopToggle = document.getElementById(`loop-${trackId}`);
  if (loopToggle) loopToggle.checked = !!savedState.loop;

  if (audio) {
    audio.playbackRate = savedState.speed;
    audio.loop = !!savedState.loop;

    const volNode = trackVolumeNodesMap.get(trackId);
    if (volNode && audioCtx) {
      volNode.gain.setValueAtTime(savedState.volume, audioCtx.currentTime);
    } else {
      audio.volume = savedState.volume * masterVolume * masterDuckFactor;
    }

    const boostNode = trackBoostNodesMap.get(trackId);
    if (boostNode && audioCtx) {
      const targetBoost = savedState.boost.enabled ? savedState.boost.value : 1.0;
      boostNode.gain.setValueAtTime(targetBoost, audioCtx.currentTime);
    }

    if (restorePosition && savedState.position > 0) {
      scheduleOrApplySeek(trackId, audio, savedState.position);
    }
  }
  return savedState;
}

function swapAudioSourcePreservingState(trackId, audio, newSrc) {
  if (!audio || !newSrc || audio.src === newSrc) return;
  const savedState = PlaybackMemorySystem.getTrackState(trackId);
  const currentPos = (!pendingRestorePositions.has(trackId) && audio.currentTime > 0)
    ? audio.currentTime
    : (pendingRestorePositions.get(trackId) || savedState.position || 0);
  if (currentPos > 0) {
    pendingRestorePositions.set(trackId, currentPos);
  }
  const oldSrc = audio.src;
  audio.src = newSrc;
  audio.playbackRate = savedState.speed;
  audio.loop = !!savedState.loop;
  if (oldSrc && oldSrc.startsWith('blob:')) {
    try { URL.revokeObjectURL(oldSrc); } catch (e) {}
  }
}

function applyPendingCachedSrcIfIdle(trackId, audio) {
  if (!audio || !audio.paused) return false;
  const queuedUrl = pendingBlobUrls.get(trackId);
  if (!queuedUrl) return false;
  pendingBlobUrls.delete(trackId);
  swapAudioSourcePreservingState(trackId, audio, queuedUrl);
  return true;
}

function setOrQueueCachedAudioSrc(trackId, audio, blob, forceSwapIfPaused = false) {
  if (!audio || !blob) return;
  cachedTrackIds.add(trackId);
  const localBlobUrl = URL.createObjectURL(blob);
  if ((!audio.paused || trackDesiredPlaying.get(trackId)) && !forceSwapIfPaused) {
    const oldPending = pendingBlobUrls.get(trackId);
    if (oldPending && oldPending.startsWith('blob:')) {
      try { URL.revokeObjectURL(oldPending); } catch (e) {}
    }
    pendingBlobUrls.set(trackId, localBlobUrl);
  } else {
    swapAudioSourcePreservingState(trackId, audio, localBlobUrl);
  }
}

async function ensureTrackCachedSource(trackId, audio, forceSwapBeforePlay = false) {
  if (!audio || (audio.src && audio.src.startsWith('blob:'))) return;
  const isCached = cachedTrackIds.has(trackId) || await hasCachedAudio(trackId);
  if (isCached) {
    cachedTrackIds.add(trackId);
    const cachedBlob = await getCachedAudio(trackId);
    if (cachedBlob) {
      setOrQueueCachedAudioSrc(trackId, audio, cachedBlob, forceSwapBeforePlay && audio.paused);
    }
  }
}

function safePlayTrack(audio) {
  if (!audio) return Promise.resolve();
  try {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      return playPromise.catch(err => {
        if (err && err.name === 'AbortError') {
          return new Promise((resolve, reject) => {
            const onCanPlay = () => {
              audio.removeEventListener('canplay', onCanPlay);
              audio.play().then(resolve).catch(reject);
            };
            audio.addEventListener('canplay', onCanPlay, { once: true });
            setTimeout(() => {
              audio.removeEventListener('canplay', onCanPlay);
              audio.play().then(resolve).catch(reject);
            }, 300);
          });
        }
        throw err;
      });
    }
    return Promise.resolve();
  } catch (err) {
    return Promise.reject(err);
  }
}

function initAudioEngine(shouldResume = false) {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    // LatencyHint 'playback' ativa buffer estendido de alta imunidade a throttling de CPU/Doze mode
    audioCtx = new AudioContextClass({
      latencyHint: 'playback',
      sampleRate: 48000
    });
    
    masterCompressorNode = audioCtx.createDynamicsCompressor();
    masterCompressorNode.threshold.setValueAtTime(compressorConfig.threshold, audioCtx.currentTime);
    masterCompressorNode.knee.setValueAtTime(compressorConfig.knee, audioCtx.currentTime);
    masterCompressorNode.ratio.setValueAtTime(compressorConfig.ratio, audioCtx.currentTime);
    masterCompressorNode.attack.setValueAtTime(compressorConfig.attack, audioCtx.currentTime);
    masterCompressorNode.release.setValueAtTime(compressorConfig.release, audioCtx.currentTime);
    
    // Circuito de Ganho Coletivo (Booster Master)
    masterBoostNode = audioCtx.createGain();
    const initialMasterBoost = isMasterBoostEnabled ? masterBoost : 1.0;
    masterBoostNode.gain.setValueAtTime(initialMasterBoost, audioCtx.currentTime);

    // Controle Geral de Saída de Áudio (Volume Master)
    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.setValueAtTime(masterVolume * masterDuckFactor, audioCtx.currentTime);

    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
    
    // Roteamento direto de áudio (Audio Output direta, sem passar o sinal útil serialmente no analyser)
    masterBoostNode.connect(masterCompressorNode);
    masterCompressorNode.connect(masterGainNode);
    masterGainNode.connect(audioCtx.destination);
    masterGainNode.connect(analyserNode);

    // AnalyserNode mantido permanentemente conectado como tap passivo de alta impedância
    // Zero CPU quando getByteFrequencyData não é chamado (render loop pausado)
    window.disconnectAudioAnalyser = function() {};
    window.reconnectAudioAnalyser = function() {};
    
    window.audioCtx = audioCtx;
    window.initAudioEngine = initAudioEngine;

    drawVisualizer();
  }
  
  if (shouldResume) {
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    syncAudioContextState(true);
  }
}

// Desbloqueio universal do Web Audio DSP no primeiro gesto do usuário
const unlockAudioContextOnGesture = () => {
  try {
    if (!audioCtx) initAudioEngine(false);
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  } catch (e) {}
};
['click', 'touchstart', 'keydown'].forEach(evt => {
  document.addEventListener(evt, unlockAudioContextOnGesture, { passive: true, once: true });
});

function connectTrackToWebAudio(trackId, audioElement) {
  initAudioEngine(false);
  
  if (!audioSourcesMap.has(audioElement)) {
    try {
      const sourceNode = audioCtx.createMediaElementSource(audioElement);
      const volumeNode = audioCtx.createGain();
      const boostNode = audioCtx.createGain();
      
      const savedState = PlaybackMemorySystem.getTrackState(trackId);
      const volSlider = document.getElementById(`volume-slider-${trackId}`);
      const boostSlider = document.getElementById(`boost-slider-${trackId}`);
      const boostToggle = document.getElementById(`btn-toggle-boost-${trackId}`);

      const parsedVol = volSlider ? parseFloat(volSlider.value) : NaN;
      const initialVol = Number.isFinite(parsedVol) ? parsedVol : savedState.volume;
      const parsedBoost = boostSlider ? parseFloat(boostSlider.value) : NaN;
      const initialBoost = (boostToggle && boostToggle.checked)
        ? (Number.isFinite(parsedBoost) ? parsedBoost : savedState.boost.value)
        : 1.0;

      volumeNode.gain.setValueAtTime(initialVol, audioCtx.currentTime);
      boostNode.gain.setValueAtTime(initialBoost, audioCtx.currentTime);
      
      sourceNode.connect(volumeNode);
      volumeNode.connect(boostNode);
      boostNode.connect(masterBoostNode);
      
      audioSourcesMap.set(audioElement, sourceNode);
      trackVolumeNodesMap.set(trackId, volumeNode);
      trackBoostNodesMap.set(trackId, boostNode);
    } catch (e) {
      console.warn("Web Audio API routing:", e);
    }
  }
}

function handleTrackStoppedState(trackId, playBtn, card, options = {}) {
  const { removeFromQueue = false } = options;
  trackDesiredPlaying.set(trackId, false);
  const volNode = trackVolumeNodesMap.get(trackId);
  if (volNode && audioCtx) {
    volNode.gain.setValueAtTime(0, audioCtx.currentTime);
  }
  if (playBtn) {
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    playBtn.setAttribute('data-action', 'play');
  }
  if (card) card.classList.remove('playing');

  if (removeFromQueue) {
    PlaybackMemorySystem.removeTrackFromQueue(trackId);
  } else {
    PlaybackMemorySystem.captureTrackUIState(trackId);
    PlaybackMemorySystem._persist();
  }

  if (!hasAnyActiveOrDesiredTracks()) {
    syncAudioContextState(false);
  }
  if (activeResumeBatchToken === 0) {
    updateOverallStatus(true);
  }
}

let desktopActiveFilter = 'all';
let desktopSearchQuery = '';

function renderDesktopPlaylist(sortedTracks) {
  const playlistEl = document.getElementById('desktop-playlist');
  if (!playlistEl) return;
  playlistEl.innerHTML = '';

  sortedTracks.forEach(track => {
    const isFeatured = track.order === 1;
    const item = document.createElement('div');
    item.className = isFeatured
      ? 'desktop-playlist-item master-highlight-item'
      : 'desktop-playlist-item';
    item.setAttribute('data-desktop-track', track.id);
    item.setAttribute('tabindex', '-1');
    item.setAttribute('role', 'button');

    const safeTitle = escapeHtml(track.title || '');
    const safeDesc = escapeHtml(track.desc || track.description || '');

    item.innerHTML = `
      <button type="button" class="desktop-item-play" data-desktop-play="${escapeHtml(track.id)}" title="Reproduzir / Pausar" aria-label="Reproduzir ou pausar ${safeTitle}">
        <i class="fa-solid fa-play"></i>
      </button>
      <div class="track-visual-indicator">
        <div class="wave-bar"></div>
        <div class="wave-bar"></div>
        <div class="wave-bar"></div>
      </div>
      <div class="desktop-item-meta">
        <div class="desktop-item-title-row">
          <h4 title="${safeTitle}">${safeTitle}</h4>
          ${isFeatured ? '<span class="badge-master-author"><i class="fa-solid fa-wand-magic-sparkles"></i> Demo Highlight</span>' : ''}
        </div>
        <p title="${safeDesc}">${safeDesc}</p>
      </div>
      <div class="desktop-item-badges" id="desktop-badges-${escapeHtml(track.id)}"></div>
    `;

    item.addEventListener('click', () => {
      const realPlayBtn = document.getElementById(`btn-toggle-${track.id}`);
      if (realPlayBtn) realPlayBtn.click();
    });

    playlistEl.appendChild(item);
  });

  syncDesktopPlaylistState();
}

function syncQueueCardsUI() {
  const queueIds = PlaybackMemorySystem.getActiveTracks();
  const queueIndexMap = new Map();
  queueIds.forEach((id, idx) => queueIndexMap.set(id, idx));

  let visibleLeftCount = 0;
  tracksData.forEach(track => {
    const card = document.getElementById(`card-${track.id}`);
    const audio = document.getElementById(`audio-${track.id}`);
    const isPlaying = !!(card && card.classList.contains('playing'));
    const inQueue = queueIndexMap.has(track.id);
    if (isPlaying || inQueue) visibleLeftCount++;

    if (card) {
      card.classList.toggle('in-queue', inQueue);
      if (inQueue) {
        card.style.setProperty('--queue-order', String(queueIndexMap.get(track.id)));
      } else if (isPlaying) {
        card.style.setProperty('--queue-order', '900');
      } else {
        card.style.removeProperty('--queue-order');
      }
    }

    const memPill = document.getElementById(`mem-time-${track.id}`);
    if (memPill) {
      const livePos = (audio && !pendingRestorePositions.has(track.id) && audio.currentTime >= 1)
        ? audio.currentTime
        : PlaybackMemorySystem.getTrackState(track.id).position;
      if (livePos >= 1) {
        memPill.style.display = 'inline-flex';
        memPill.innerHTML = `<i class="fa-regular fa-clock"></i> ${formatTimeMMSS(livePos)}`;
      } else {
        memPill.style.display = 'none';
      }
    }
  });

  const emptyEl = document.getElementById('desktop-active-empty');
  if (emptyEl) {
    emptyEl.classList.toggle('is-empty', visibleLeftCount === 0);
  }
}

function syncDesktopPlaylistState() {
  syncQueueCardsUI();

  const queueIds = PlaybackMemorySystem.getActiveTracks();
  const queueSet = new Set(queueIds);
  const items = document.querySelectorAll('#desktop-playlist .desktop-playlist-item');

  items.forEach(item => {
    const trackId = item.getAttribute('data-desktop-track');
    const card = document.getElementById(`card-${trackId}`);
    const audio = document.getElementById(`audio-${trackId}`);
    const downloadBtn = document.getElementById(`btn-download-${trackId}`);
    const isPlaying = !!(card && card.classList.contains('playing'));
    const inQueue = queueSet.has(trackId);
    const isCached = !!(downloadBtn && downloadBtn.classList.contains('cached'));

    item.classList.toggle('playing', isPlaying);
    item.classList.toggle('in-queue', inQueue);
    item.classList.toggle('is-cached', isCached);

    const playBtn = item.querySelector('.desktop-item-play');
    if (playBtn) {
      playBtn.innerHTML = isPlaying
        ? '<i class="fa-solid fa-pause"></i>'
        : '<i class="fa-solid fa-play"></i>';
    }

    const badgesEl = document.getElementById(`desktop-badges-${trackId}`);
    if (badgesEl) {
      const st = PlaybackMemorySystem.getTrackState(trackId);
      const livePos = (audio && !pendingRestorePositions.has(trackId) && audio.currentTime >= 1)
        ? audio.currentTime
        : st.position;
      const parts = [];
      if (inQueue && !isPlaying) {
        parts.push('<span class="desktop-item-pill pill-queue" title="Na fila para Resume"><i class="fa-solid fa-layer-group"></i> Fila</span>');
      }
      if (livePos >= 1) {
        parts.push(`<span class="desktop-item-pill pill-time" id="desktop-mem-time-${trackId}" title="Minutagem salva">${formatTimeMMSS(livePos)}</span>`);
      }
      if (Math.abs(st.speed - 1.0) >= 0.05) {
        parts.push(`<span class="desktop-item-pill" title="Velocidade salva">${st.speed.toFixed(1)}x</span>`);
      }
      if (isCached) {
        parts.push('<span class="desktop-item-pill pill-offline" title="Salvo Offline"><i class="fa-solid fa-circle-check"></i></span>');
      }
      badgesEl.innerHTML = parts.join('');
    }
  });

  applyDesktopTrackFilters();
}

function applyDesktopTrackFilters() {
  const items = document.querySelectorAll('#desktop-playlist .desktop-playlist-item');
  const counterEl = document.getElementById('desktop-tracks-counter');
  if (!items.length) return;

  const normalize = (str) => (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const q = normalize(desktopSearchQuery.trim());
  let visibleCount = 0;

  items.forEach(item => {
    const trackId = item.getAttribute('data-desktop-track');
    const titleEl = item.querySelector('.desktop-item-meta h4');
    const descEl = item.querySelector('.desktop-item-meta p');
    const downloadBtn = document.getElementById(`btn-download-${trackId}`);

    const matchesSearch = !q ||
      normalize(titleEl ? titleEl.textContent : '').includes(q) ||
      normalize(descEl ? descEl.textContent : '').includes(q);

    let matchesFilter = true;
    if (desktopActiveFilter === 'playing') {
      matchesFilter = item.classList.contains('playing');
    } else if (desktopActiveFilter === 'offline') {
      matchesFilter = !!(downloadBtn && downloadBtn.classList.contains('cached'));
    }

    const visible = matchesSearch && matchesFilter;
    item.classList.toggle('desktop-hidden', !visible);
    if (visible) visibleCount++;
  });

  if (counterEl) {
    const total = items.length;
    counterEl.textContent = visibleCount === total
      ? `${total} faixas`
      : `${visibleCount} de ${total} faixas`;
  }
}

function setupDesktopPlayerToolbar() {
  const searchInput = document.getElementById('desktop-track-search');
  const clearBtn = document.getElementById('desktop-search-clear');
  const filterBtns = document.querySelectorAll('.desktop-filter-pill');

  if (searchInput && !searchInput.dataset.bound) {
    searchInput.dataset.bound = '1';
    searchInput.addEventListener('input', (e) => {
      desktopSearchQuery = e.target.value || '';
      if (clearBtn) clearBtn.style.display = desktopSearchQuery ? 'flex' : 'none';
      applyDesktopTrackFilters();
    });
  }

  if (clearBtn && !clearBtn.dataset.bound) {
    clearBtn.dataset.bound = '1';
    clearBtn.addEventListener('click', () => {
      desktopSearchQuery = '';
      if (searchInput) searchInput.value = '';
      clearBtn.style.display = 'none';
      applyDesktopTrackFilters();
      if (searchInput) searchInput.focus();
    });
  }

  filterBtns.forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      desktopActiveFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      applyDesktopTrackFilters();
    });
  });

  syncDesktopPlaylistState();
  setupDesktopKeyboardNavigation();
}

let desktopKeyboardNavBound = false;

/**
 * Configura navegação espacial intuitiva por teclado (setas, Enter = OK, Space = Play/Pause geral)
 * exclusiva para a versão Desktop Web.
 */
function setupDesktopKeyboardNavigation() {
  if (desktopKeyboardNavBound) return;
  desktopKeyboardNavBound = true;

  let currentNavEl = null;

  const isDemoEntered = () => {
    const appMainEl = document.getElementById('app-main');
    return !appMainEl || !appMainEl.classList.contains('demo-hidden');
  };

  const isDesktopNavActive = () => {
    return !window.isAndroidApk && window.matchMedia('(min-width: 1024px)').matches;
  };

  const isSettingsModalOpen = () => {
    const modal = document.getElementById('settings-modal');
    return !!(modal && modal.classList.contains('active'));
  };

  const isTextInputElement = (el) => {
    if (!el) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (tag === 'INPUT') {
      const type = (el.type || 'text').toLowerCase();
      return type !== 'range' && type !== 'checkbox' && type !== 'radio' && type !== 'button' && type !== 'submit';
    }
    return false;
  };

  const getVisualTarget = (el) => {
    if (!el) return null;
    const labelWrap = el.closest('label.switch, label.loop-toggle');
    if (labelWrap) return labelWrap;
    const searchWrap = el.closest('.desktop-search-box, .bg-filter-bar');
    if (searchWrap) return searchWrap;
    return el;
  };

  const clearKeyboardFocus = () => {
    document.querySelectorAll('.kbd-focus').forEach(node => node.classList.remove('kbd-focus'));
    document.body.classList.remove('kbd-nav-active');
  };

  const isVisibleAndEnabled = (el) => {
    if (!el || !el.isConnected) return false;
    if (el.disabled) return false;
    if (el.closest('.disabled, .desktop-hidden, .is-filtered')) return false;

    const trackCard = el.closest('#tracks-list .track-card');
    if (trackCard && !trackCard.classList.contains('playing') && !trackCard.classList.contains('in-queue')) {
      return false;
    }

    if (el.classList.contains('btn-download-track') &&
        (el.classList.contains('cached') || el.classList.contains('downloading'))) {
      return false;
    }

    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.pointerEvents === 'none') {
      return false;
    }

    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  const getNavigableElements = () => {
    if (isSettingsModalOpen()) {
      const modal = document.getElementById('settings-modal');
      if (!modal) return [];
      const selector = [
        '#settings-close',
        '#gallery-select',
        '.bg-tab-btn',
        '#bg-search-input',
        '#bg-search-clear',
        '#bg-grid-container .bg-item-card',
        '#custom-blur-slider',
        '#custom-dim-slider',
        '#custom-speed-slider',
        '#randomize-bg-btn'
      ].join(', ');
      return Array.from(modal.querySelectorAll(selector)).filter(isVisibleAndEnabled);
    }

    const deck = document.getElementById('player-deck');
    if (!deck) return [];
    const selector = [
      '#btn-play-all',
      '#btn-pause-all',
      '#btn-master-mute',
      '#btn-master-dec',
      '#master-volume-slider',
      '#btn-master-inc',
      '#btn-gain-dec',
      '#master-boost-slider',
      '#btn-gain-inc',
      '#btn-toggle-master-boost',
      '#btn-clear-queue',
      '#tracks-list .btn-remove-queue',
      '#tracks-list .btn-play-track',
      '#tracks-list .track-volume-slider',
      '#tracks-list .track-speed-slider',
      '#tracks-list .track-boost-toggle',
      '#tracks-list .track-boost-slider',
      '#tracks-list .btn-download-track',
      '#tracks-list .loop-toggle input[type="checkbox"]',
      '#tracks-list .btn-quick-speed',
      '#btn-open-settings-footer',
      '#desktop-track-search',
      '#desktop-search-clear',
      '.desktop-filter-pill',
      '#desktop-playlist .desktop-playlist-item'
    ].join(', ');
    return Array.from(deck.querySelectorAll(selector)).filter(isVisibleAndEnabled);
  };

  const scrollIntoContainerView = (el) => {
    const target = getVisualTarget(el) || el;
    if (!target) return;
    const scrollContainer = target.closest('.desktop-playlist, .tracks-section, #bg-grid-container');
    if (!scrollContainer) return;

    const cRect = scrollContainer.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const pad = 10;

    if (tRect.top < cRect.top + pad) {
      scrollContainer.scrollTop -= (cRect.top + pad - tRect.top);
    } else if (tRect.bottom > cRect.bottom - pad) {
      scrollContainer.scrollTop += (tRect.bottom - (cRect.bottom - pad));
    }
  };

  const focusNavElement = (el, showRing = true) => {
    if (!el || !isVisibleAndEnabled(el)) return false;
    clearKeyboardFocus();
    currentNavEl = el;

    const visual = getVisualTarget(el);
    if (showRing && visual) {
      document.body.classList.add('kbd-nav-active');
      visual.classList.add('kbd-focus');
    }

    scrollIntoContainerView(el);

    if (document.activeElement !== el) {
      try {
        el.focus({ preventScroll: true });
      } catch (_) {
        el.focus();
      }
    }
    return true;
  };

  const getVisualRect = (el) => (getVisualTarget(el) || el).getBoundingClientRect();

  const isInScrollViewport = (el, containerSelector) => {
    const container = el.closest(containerSelector);
    if (!container) return true;
    const cRect = container.getBoundingClientRect();
    const tRect = getVisualRect(el);
    return tRect.bottom > cRect.top + 4 && tRect.top < cRect.bottom - 4;
  };

  const pickBestSpatial = (curEl, candidates, dir) => {
    if (!curEl || !candidates || !candidates.length) return null;
    const curRect = getVisualRect(curEl);
    const cx = curRect.left + curRect.width / 2;
    const cy = curRect.top + curRect.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (const cand of candidates) {
      if (cand === curEl) continue;
      const tRect = getVisualRect(cand);
      const tx = tRect.left + tRect.width / 2;
      const ty = tRect.top + tRect.height / 2;

      const hGap = Math.max(0, Math.max(tRect.left - curRect.right, curRect.left - tRect.right));
      const vGap = Math.max(0, Math.max(tRect.top - curRect.bottom, curRect.top - tRect.bottom));

      if (dir === 'right') {
        const strictlyRight = tRect.left >= curRect.right - 6;
        const sameRowRight = vGap === 0 && tx > cx + 4;
        if (!strictlyRight && !sameRowRight) continue;
      } else if (dir === 'left') {
        const strictlyLeft = tRect.right <= curRect.left + 6;
        const sameRowLeft = vGap === 0 && tx < cx - 4;
        if (!strictlyLeft && !sameRowLeft) continue;
      } else if (dir === 'down') {
        const strictlyBelow = tRect.top >= curRect.bottom - 6;
        const sameColBelow = hGap === 0 && ty > cy + 4;
        if (!strictlyBelow && !sameColBelow) continue;
      } else if (dir === 'up') {
        const strictlyAbove = tRect.bottom <= curRect.top + 6;
        const sameColAbove = hGap === 0 && ty < cy - 4;
        if (!strictlyAbove && !sameColAbove) continue;
      }

      let dPrimary = 0;
      let dCross = 0;
      let tieBreak = 0;

      if (dir === 'down' || dir === 'up') {
        dPrimary = dir === 'down'
          ? Math.max(0, tRect.top - curRect.bottom)
          : Math.max(0, curRect.top - tRect.bottom);
        if (dPrimary === 0) dPrimary = Math.abs(ty - cy) * 0.5;
        dCross = hGap;
        tieBreak = Math.abs(tx - cx) * 0.05;
      } else {
        dPrimary = dir === 'right'
          ? Math.max(0, tRect.left - curRect.right)
          : Math.max(0, curRect.left - tRect.right);
        if (dPrimary === 0) dPrimary = Math.abs(tx - cx) * 0.5;
        dCross = vGap;
        tieBreak = Math.abs(ty - cy) * 0.05;
      }

      const score = dPrimary + dCross * 3.5 + tieBreak;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    }

    return best;
  };

  const pickVerticalEdge = (candidates, edge) => {
    if (!candidates.length) return null;
    const sorted = [...candidates].sort((a, b) => {
      const ra = getVisualRect(a);
      const rb = getVisualRect(b);
      if (edge === 'top') {
        return Math.abs(ra.top - rb.top) > 6 ? ra.top - rb.top : ra.left - rb.left;
      }
      return Math.abs(rb.bottom - ra.bottom) > 6 ? rb.bottom - ra.bottom : ra.left - rb.left;
    });
    return sorted[0];
  };

  const getInitialFocusTarget = (dir, candidates) => {
    if (!candidates.length) return null;
    if (isSettingsModalOpen()) {
      return candidates.find(c => c.classList.contains('bg-item-card') && c.classList.contains('active'))
        || candidates.find(c => c.classList.contains('bg-item-card'))
        || candidates[0];
    }

    if (dir === 'left') {
      return document.getElementById('btn-play-all') || candidates[0];
    }

    const playingItem = candidates.find(c =>
      c.classList.contains('desktop-playlist-item') && c.classList.contains('playing')
    );
    return playingItem
      || candidates.find(c => c.classList.contains('desktop-playlist-item'))
      || document.getElementById('btn-play-all')
      || candidates[0];
  };

  const resolveNextTarget = (curEl, dir, candidates) => {
    if (isSettingsModalOpen()) {
      const gridCards = candidates.filter(c => c.classList.contains('bg-item-card'));

      if (curEl.id === 'bg-search-input') {
        if (dir === 'down') return gridCards[0] || pickBestSpatial(curEl, candidates, 'down');
        if (dir === 'up') {
          return candidates.find(c => c.classList.contains('bg-tab-btn') && c.classList.contains('active'))
            || pickBestSpatial(curEl, candidates, 'up');
        }
        if (dir === 'left' && (curEl.selectionStart > 0 || curEl.selectionEnd > 0)) return null;
        if (dir === 'right' && (curEl.selectionStart < curEl.value.length || curEl.selectionEnd < curEl.value.length)) return null;
        return pickBestSpatial(curEl, candidates, dir);
      }

      if (curEl.classList.contains('bg-item-card')) {
        const insideGrid = pickBestSpatial(curEl, gridCards, dir);
        if (insideGrid) return insideGrid;
        if (dir === 'up') {
          return document.getElementById('bg-search-input') || pickBestSpatial(curEl, candidates, 'up');
        }
        if (dir === 'down') {
          return candidates.find(c => c.id === 'custom-blur-slider') || pickBestSpatial(curEl, candidates, 'down');
        }
        return null;
      }

      if (curEl.id === 'custom-blur-slider' && dir === 'up') {
        const visibleGrid = gridCards.filter(c => isInScrollViewport(c, '#bg-grid-container'));
        return pickVerticalEdge(visibleGrid.length ? visibleGrid : gridCards, 'bottom')
          || document.getElementById('bg-search-input');
      }

      return pickBestSpatial(curEl, candidates, dir);
    }

    // 1. Playlist Direita
    if (curEl.classList.contains('desktop-playlist-item')) {
      const playlistItems = candidates.filter(c => c.classList.contains('desktop-playlist-item'));
      const idx = playlistItems.indexOf(curEl);

      if (dir === 'down') {
        return idx >= 0 && idx < playlistItems.length - 1 ? playlistItems[idx + 1] : null;
      }
      if (dir === 'up') {
        if (idx > 0) return playlistItems[idx - 1];
        const toolbarItems = candidates.filter(c => c.closest('#desktop-tracks-toolbar'));
        return pickBestSpatial(curEl, toolbarItems, 'up')
          || document.getElementById('desktop-track-search');
      }
      if (dir === 'left') {
        const leftCandidates = candidates.filter(c => !c.closest('#desktop-player-panel'));
        const visibleLeft = leftCandidates.filter(c => isInScrollViewport(c, '.tracks-section'));
        return pickBestSpatial(curEl, visibleLeft.length ? visibleLeft : leftCandidates, 'left');
      }
      return null;
    }

    // 2. Toolbar da Playlist Direita (Busca + Filtros)
    if (curEl.closest('#desktop-tracks-toolbar')) {
      const playlistItems = candidates.filter(c => c.classList.contains('desktop-playlist-item'));
      const toolbarItems = candidates.filter(c => c.closest('#desktop-tracks-toolbar'));

      if (curEl.id === 'desktop-track-search') {
        if (dir === 'left' && (curEl.selectionStart > 0 || curEl.selectionEnd > 0)) return null;
        if (dir === 'right' && (curEl.selectionStart < curEl.value.length || curEl.selectionEnd < curEl.value.length)) return null;
      }

      if (dir === 'down') return playlistItems[0] || null;
      if (dir === 'up') return null;

      if (dir === 'right') {
        return pickBestSpatial(curEl, toolbarItems, 'right');
      }
      if (dir === 'left') {
        const prevToolbar = pickBestSpatial(curEl, toolbarItems, 'left');
        if (prevToolbar) return prevToolbar;
        const leftCandidates = candidates.filter(c => !c.closest('#desktop-player-panel'));
        return pickBestSpatial(curEl, leftCandidates, 'left');
      }
    }

    // 3. Coluna Esquerda (Master, Faixas na Fila, Footer)
    const leftCandidates = candidates.filter(c => !c.closest('#desktop-player-panel'));
    const rightCandidates = candidates.filter(c => {
      if (!c.closest('#desktop-player-panel')) return false;
      return !c.classList.contains('desktop-playlist-item') || isInScrollViewport(c, '.desktop-playlist');
    });
    const tracksCandidates = leftCandidates.filter(c => c.closest('.tracks-section'));
    const masterCandidates = leftCandidates.filter(c => c.closest('.master-panel'));

    if (curEl.closest('.master-panel')) {
      if (dir === 'down') {
        return pickBestSpatial(curEl, masterCandidates, 'down')
          || pickVerticalEdge(tracksCandidates, 'top')
          || document.getElementById('btn-open-settings-footer');
      }
      if (dir === 'up') {
        return pickBestSpatial(curEl, masterCandidates, 'up');
      }
      if (dir === 'left') {
        return pickBestSpatial(curEl, masterCandidates, 'left');
      }
      if (dir === 'right') {
        return pickBestSpatial(curEl, masterCandidates, 'right')
          || pickBestSpatial(curEl, rightCandidates, 'right');
      }
    }

    if (curEl.closest('.tracks-section')) {
      if (dir === 'down') {
        return pickBestSpatial(curEl, tracksCandidates, 'down')
          || document.getElementById('btn-open-settings-footer');
      }
      if (dir === 'up') {
        return pickBestSpatial(curEl, tracksCandidates, 'up')
          || pickVerticalEdge(masterCandidates, 'bottom');
      }
      if (dir === 'left') {
        return pickBestSpatial(curEl, tracksCandidates, 'left');
      }
      if (dir === 'right') {
        return pickBestSpatial(curEl, tracksCandidates, 'right')
          || pickBestSpatial(curEl, rightCandidates, 'right');
      }
    }

    if (curEl.id === 'btn-open-settings-footer') {
      if (dir === 'up') {
        return pickVerticalEdge(tracksCandidates, 'bottom')
          || pickVerticalEdge(masterCandidates, 'bottom');
      }
      if (dir === 'right') {
        return pickBestSpatial(curEl, rightCandidates, 'right');
      }
      return null;
    }

    return pickBestSpatial(curEl, candidates, dir);
  };

  const adjustRangeSlider = (slider, directionSign, multiplier = 1) => {
    const min = parseFloat(slider.min || '0');
    const max = parseFloat(slider.max || '1');
    const step = parseFloat(slider.step || '0.1');
    const cur = parseFloat(slider.value || '0');
    const next = Math.max(min, Math.min(max, Math.round((cur + directionSign * step * multiplier) * 1000) / 1000));
    if (next === cur) return;
    slider.value = String(next);
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
  };

  const recoverFocusAfterMutation = (wasModalOpen) => {
    requestAnimationFrame(() => {
      if (!isDesktopNavActive()) return;
      const nowModalOpen = isSettingsModalOpen();

      if (!wasModalOpen && nowModalOpen) {
        const modalTarget = getInitialFocusTarget('down', getNavigableElements());
        if (modalTarget) focusNavElement(modalTarget, true);
        return;
      }

      if (wasModalOpen && !nowModalOpen) {
        const footerBtn = document.getElementById('btn-open-settings-footer');
        if (footerBtn && isVisibleAndEnabled(footerBtn)) {
          focusNavElement(footerBtn, true);
        }
        return;
      }

      if (currentNavEl && isVisibleAndEnabled(currentNavEl)) {
        focusNavElement(currentNavEl, document.body.classList.contains('kbd-nav-active'));
        return;
      }

      const candidates = getNavigableElements();
      const fallback = candidates.find(c => c.closest('.tracks-section .track-card'))
        || document.getElementById('btn-play-all')
        || candidates[0];
      if (fallback) {
        focusNavElement(fallback, true);
      }
    });
  };

  // Sincroniza ponto de partida ao interagir via mouse sem exibir anel de teclado
  document.addEventListener('pointerdown', (e) => {
    if (!isDesktopNavActive()) return;
    clearKeyboardFocus();
    if (!isTextInputElement(e.target)) {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) sel.removeAllRanges();
    }
    const target = e.target.closest('button, input, .desktop-playlist-item, .bg-item-card');
    if (target && isVisibleAndEnabled(target)) {
      currentNavEl = target;
    } else {
      const label = e.target.closest('label.switch, label.loop-toggle');
      const input = label ? label.querySelector('input[type="checkbox"]') : null;
      if (input && isVisibleAndEnabled(input)) {
        currentNavEl = input;
      }
    }
  });

  // Mantém o destaque sincronizado caso o foco mude via Tab ou script
  document.addEventListener('focusin', (e) => {
    if (!isDesktopNavActive()) return;
    const target = e.target;
    if (!target || target === currentNavEl) return;
    if (isVisibleAndEnabled(target)) {
      currentNavEl = target;
      if (document.body.classList.contains('kbd-nav-active')) {
        document.querySelectorAll('.kbd-focus').forEach(node => node.classList.remove('kbd-focus'));
        const visual = getVisualTarget(target);
        if (visual) visual.classList.add('kbd-focus');
      }
    }
  });

  const isGlobalSpaceActive = () => !window.isAndroidApk && isUnlocked && isDemoEntered();

  // SPACE = Play / Pause Geral automático em toda a versão web/desktop
  // (bloqueia keydown repetido e keyup em botões/checkboxes para nunca dar duplo clique)
  window.addEventListener('keydown', (e) => {
    if (!isGlobalSpaceActive()) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code !== 'Space' && e.key !== ' ') return;
    if (isTextInputElement(document.activeElement)) return;

    e.preventDefault();
    e.stopPropagation();
    if (e.repeat) return;

    if (typeof window.handleMediaAction === 'function') {
      window.handleMediaAction('play_pause');
    } else if (typeof window.triggerNativePlayPause === 'function') {
      window.triggerNativePlayPause();
    }
  }, true);

  window.addEventListener('keyup', (e) => {
    if (!isGlobalSpaceActive()) return;
    if (e.code !== 'Space' && e.key !== ' ') return;
    if (isTextInputElement(document.activeElement)) return;

    e.preventDefault();
    e.stopPropagation();
  }, true);

  document.addEventListener('keydown', (e) => {
    if (!isDesktopNavActive() || !isUnlocked || !isDemoEntered()) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const activeEl = document.activeElement;

    // ESCAPE = Limpa busca ou fecha modal restaurando foco
    if (e.key === 'Escape') {
      if (activeEl && (activeEl.id === 'desktop-track-search' || activeEl.id === 'bg-search-input')) {
        if (activeEl.value) {
          e.preventDefault();
          e.stopPropagation();
          const clearId = activeEl.id === 'desktop-track-search' ? 'desktop-search-clear' : 'bg-search-clear';
          const clearBtn = document.getElementById(clearId);
          if (clearBtn) {
            clearBtn.click();
          } else {
            activeEl.value = '';
            activeEl.dispatchEvent(new Event('input', { bubbles: true }));
          }
          focusNavElement(activeEl, true);
          return;
        }
        if (activeEl.id === 'desktop-track-search') {
          e.preventDefault();
          const firstTrack = getNavigableElements().find(c => c.classList.contains('desktop-playlist-item'));
          if (firstTrack) focusNavElement(firstTrack, true);
          return;
        }
      }

      if (isSettingsModalOpen()) {
        const wasKeyboardActive = document.body.classList.contains('kbd-nav-active');
        setTimeout(() => {
          if (wasKeyboardActive && !isSettingsModalOpen()) {
            const footerBtn = document.getElementById('btn-open-settings-footer');
            if (footerBtn && isVisibleAndEnabled(footerBtn)) {
              focusNavElement(footerBtn, true);
            }
          }
        }, 20);
      }
      return;
    }

    // SETINHAS (ArrowUp, ArrowDown, ArrowLeft, ArrowRight)
    const arrowMap = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right'
    };
    const dir = arrowMap[e.key];
    if (dir) {
      const candidates = getNavigableElements();
      if (!candidates.length) return;

      let active = (currentNavEl && isVisibleAndEnabled(currentNavEl)) ? currentNavEl : null;
      if (activeEl && activeEl !== document.body && isVisibleAndEnabled(activeEl)) {
        active = activeEl;
      }

      if (!active) {
        e.preventDefault();
        const initial = getInitialFocusTarget(dir, candidates);
        if (initial) focusNavElement(initial, true);
        return;
      }

      // Se focado em slider (<input type="range">), Left/Right ajusta valor e Up/Down navega verticalmente
      if (active.tagName === 'INPUT' && active.type === 'range') {
        if (dir === 'left' || dir === 'right') {
          e.preventDefault();
          adjustRangeSlider(active, dir === 'right' ? 1 : -1, e.shiftKey ? 2 : 1);
          focusNavElement(active, true);
          return;
        }
      }

      const next = resolveNextTarget(active, dir, candidates);
      if (next) {
        e.preventDefault();
        focusNavElement(next, true);
        if (next.id === 'desktop-track-search' || next.id === 'bg-search-input') {
          const len = next.value.length;
          try { next.setSelectionRange(len, len); } catch (_) {}
        }
      } else if (!(active.tagName === 'INPUT' && isTextInputElement(active) && (dir === 'left' || dir === 'right'))) {
        e.preventDefault();
        focusNavElement(active, true);
      }
      return;
    }

    // ENTER = OK / Confirmar / Ativar elemento em foco
    if (e.key === 'Enter') {
      const candidates = getNavigableElements();
      let active = (currentNavEl && isVisibleAndEnabled(currentNavEl)) ? currentNavEl : null;
      if (activeEl && activeEl !== document.body && isVisibleAndEnabled(activeEl)) {
        active = activeEl;
      }
      if (!active) {
        e.preventDefault();
        const initial = getInitialFocusTarget('down', candidates);
        if (initial) focusNavElement(initial, true);
        return;
      }

      e.preventDefault();
      const wasModalOpen = isSettingsModalOpen();

      if (active.id === 'desktop-track-search') {
        const firstTrack = candidates.find(c => c.classList.contains('desktop-playlist-item'));
        if (firstTrack) focusNavElement(firstTrack, true);
        return;
      }

      if (active.id === 'bg-search-input') {
        const firstBg = candidates.find(c => c.classList.contains('bg-item-card'));
        if (firstBg) focusNavElement(firstBg, true);
        return;
      }

      if (active.tagName === 'INPUT' && active.type === 'checkbox') {
        active.checked = !active.checked;
        active.dispatchEvent(new Event('change', { bubbles: true }));
        focusNavElement(active, true);
        return;
      }

      if (active.tagName === 'INPUT' && active.type === 'range') {
        focusNavElement(active, true);
        return;
      }

      if (active.classList.contains('desktop-playlist-item')) {
        const trackId = active.getAttribute('data-desktop-track');
        const realPlayBtn = trackId ? document.getElementById(`btn-toggle-${trackId}`) : null;
        if (realPlayBtn) {
          realPlayBtn.click();
        } else {
          active.click();
        }
        recoverFocusAfterMutation(wasModalOpen);
        return;
      }

      active.click();
      recoverFocusAfterMutation(wasModalOpen);
    }
  }, true);
}

function setupTrackEventListeners() {
  const clearQueueBtn = document.getElementById('btn-clear-queue');
  if (clearQueueBtn && !clearQueueBtn.dataset.bound) {
    clearQueueBtn.dataset.bound = '1';
    clearQueueBtn.addEventListener('click', () => {
      if (typeof window.pauseAllTracks === 'function') {
        window.pauseAllTracks({ silent: true, preserveMemory: false });
      }
      PlaybackMemorySystem.clearQueue();
      updateOverallStatus(false);
    });
  }

  tracksData.forEach(track => {
    const trackId = track.id;
    const card = document.getElementById(`card-${trackId}`);
    const audio = document.getElementById(`audio-${trackId}`);
    const playBtn = document.getElementById(`btn-toggle-${trackId}`);
    const removeQueueBtn = document.getElementById(`btn-remove-queue-${trackId}`);
    const volumeSlider = document.getElementById(`volume-slider-${trackId}`);
    const volumeVal = document.getElementById(`volume-val-${trackId}`);
    const speedSlider = document.getElementById(`speed-slider-${trackId}`);
    const speedVal = document.getElementById(`speed-val-${trackId}`);
    const boostToggle = document.getElementById(`btn-toggle-boost-${trackId}`);
    const boostSlider = document.getElementById(`boost-slider-${trackId}`);
    const boostVal = document.getElementById(`boost-val-${trackId}`);
    const ampSliderWrapper = document.getElementById(`amp-slider-wrapper-${trackId}`);
    const loopToggle = document.getElementById(`loop-${trackId}`);
    const downloadBtn = document.getElementById(`btn-download-${trackId}`);

    if (removeQueueBtn) {
      removeQueueBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (audio && !audio.paused) {
          trackDesiredPlaying.set(trackId, false);
          nextTrackToken(trackId);
          if (!pendingRestorePositions.has(trackId) && !isNaN(audio.currentTime) && audio.currentTime > 0) {
            PlaybackMemorySystem.updateTrackSnapshot(trackId, { position: audio.currentTime });
          }
          programmaticPauseTracks.add(trackId);
          try { audio.pause(); } catch (err) {}
          setTimeout(() => programmaticPauseTracks.delete(trackId), 60);
          const volNode = trackVolumeNodesMap.get(trackId);
          if (volNode && audioCtx) volNode.gain.setValueAtTime(0, audioCtx.currentTime);
        }
        if (playBtn) {
          playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
          playBtn.setAttribute('data-action', 'play');
        }
        if (card) card.classList.remove('playing');
        PlaybackMemorySystem.removeTrackFromQueue(trackId);
        if (!hasAnyActiveOrDesiredTracks()) {
          syncAudioContextState(false);
        }
        updateOverallStatus(false);
      });
    }

    if (playBtn && audio) {
      playBtn.addEventListener('click', () => {
        const isActiveOrPending = !audio.paused || !!trackDesiredPlaying.get(trackId);

        if (!isActiveOrPending) {
          PlaybackMemorySystem.addTrackToQueue(trackId);

          connectTrackToWebAudio(trackId, audio);
          applyPendingCachedSrcIfIdle(trackId, audio);
          applyTrackAudioSettings(trackId, audio, { restorePosition: true });

          trackDesiredPlaying.set(trackId, true);
          const trackToken = nextTrackToken(trackId);
          syncAudioContextState(true);

          playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
          playBtn.setAttribute('data-action', 'pause');
          if (card) card.classList.add('playing');
          syncDesktopPlaylistState();
          PlaybackMemorySystem.updateUI();

          // Garante fonte em cache para próximas execuções (sem atrasar clique se já estiver pronta)
          ensureTrackCachedSource(trackId, audio, false);

          safePlayTrack(audio).then(() => {
            if (!trackDesiredPlaying.get(trackId)) {
              programmaticPauseTracks.add(trackId);
              try { audio.pause(); } catch (e) {}
              setTimeout(() => programmaticPauseTracks.delete(trackId), 60);
              const volNode = trackVolumeNodesMap.get(trackId);
              if (volNode && audioCtx) volNode.gain.setValueAtTime(0, audioCtx.currentTime);
              playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
              playBtn.setAttribute('data-action', 'play');
              if (card) card.classList.remove('playing');
              if (!hasAnyActiveOrDesiredTracks()) {
                syncAudioContextState(false);
              }
              return;
            }
            if (trackPlayTokens.get(trackId) !== trackToken) {
              return;
            }
            if (activeResumeBatchToken === 0) {
              updateOverallStatus(true);
            }
          }).catch(e => {
            console.error("Play error:", e);
            if (trackPlayTokens.get(trackId) === trackToken) {
              handleTrackStoppedState(trackId, playBtn, card, { removeFromQueue: false });
            }
          });
        } else {
          // 🛑 PAUSA IMEDIATA E DETERMINÍSTICA DO TRACK
          trackDesiredPlaying.set(trackId, false);
          nextTrackToken(trackId);

          if (!pendingRestorePositions.has(trackId) && audio && !isNaN(audio.currentTime) && audio.currentTime > 0) {
            PlaybackMemorySystem.updateTrackSnapshot(trackId, {
              position: audio.currentTime
            });
          }

          programmaticPauseTracks.add(trackId);
          try { audio.pause(); } catch (e) {}
          setTimeout(() => programmaticPauseTracks.delete(trackId), 60);

          const volNode = trackVolumeNodesMap.get(trackId);
          if (volNode && audioCtx) {
            volNode.gain.setValueAtTime(0, audioCtx.currentTime);
          }

          playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
          playBtn.setAttribute('data-action', 'play');
          if (card) card.classList.remove('playing');

          // Mantém a faixa pausada na fila e persiste posição/configs para Resume ou remoção explícita via X
          PlaybackMemorySystem.captureTrackUIState(trackId);
          PlaybackMemorySystem._persist();

          syncDesktopPlaylistState();

          if (!hasAnyActiveOrDesiredTracks()) {
            syncAudioContextState(false);
          }

          if (activeResumeBatchToken === 0) {
            updateOverallStatus(false);
          }
        }
      });
    }

    if (audio) {
      const applyMetadataAndSeek = (isCanPlay = false) => {
        const st = PlaybackMemorySystem.getTrackState(trackId);
        audio.playbackRate = st.speed;
        audio.loop = !!st.loop;
        tryApplyPendingSeek(trackId, audio, isCanPlay);
      };

      audio.addEventListener('loadedmetadata', () => applyMetadataAndSeek(false));
      audio.addEventListener('canplay', () => applyMetadataAndSeek(true));
      audio.addEventListener('seeked', () => {
        if (pendingRestorePositions.has(trackId)) {
          const targetPos = pendingRestorePositions.get(trackId);
          const clamped = (Number.isFinite(audio.duration) && audio.duration > 0 && targetPos >= audio.duration - 0.5)
            ? 0
            : targetPos;
          if (Math.abs(audio.currentTime - clamped) <= 2.0) {
            pendingRestorePositions.delete(trackId);
          }
        }
      });

      audio.addEventListener('timeupdate', () => {
        if (pendingRestorePositions.has(trackId) || audio.seeking) return;
        if (audio.paused || isNaN(audio.currentTime) || audio.currentTime <= 0) return;
        const now = Date.now();
        const prev = lastTimeSaveAt.get(trackId) || 0;
        if (now - prev >= 1500) {
          lastTimeSaveAt.set(trackId, now);
          PlaybackMemorySystem.updateTrackSnapshot(trackId, { position: audio.currentTime }, false);
          const formatted = formatTimeMMSS(audio.currentTime);
          const memPill = document.getElementById(`mem-time-${trackId}`);
          if (memPill) {
            memPill.style.display = 'inline-flex';
            memPill.innerHTML = `<i class="fa-regular fa-clock"></i> ${formatted}`;
          }
          const desktopTimePill = document.getElementById(`desktop-mem-time-${trackId}`);
          if (desktopTimePill) {
            desktopTimePill.textContent = formatted;
          } else {
            const badgesEl = document.getElementById(`desktop-badges-${trackId}`);
            if (badgesEl) {
              const span = document.createElement('span');
              span.className = 'desktop-item-pill pill-time';
              span.id = `desktop-mem-time-${trackId}`;
              span.title = 'Minutagem salva';
              span.textContent = formatted;
              badgesEl.prepend(span);
            }
          }
        }
      });

      audio.addEventListener('play', () => {
        if (!trackDesiredPlaying.get(trackId)) {
          // Evento 'play' atrasado de uma promessa abortada após pause
          programmaticPauseTracks.add(trackId);
          try { audio.pause(); } catch (e) {}
          setTimeout(() => programmaticPauseTracks.delete(trackId), 60);
          const volNode = trackVolumeNodesMap.get(trackId);
          if (volNode && audioCtx) {
            volNode.gain.setValueAtTime(0, audioCtx.currentTime);
          }
          if (playBtn) {
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            playBtn.setAttribute('data-action', 'play');
          }
          if (card) card.classList.remove('playing');
          if (!hasAnyActiveOrDesiredTracks()) {
            syncAudioContextState(false);
          }
          return;
        }
        const st = PlaybackMemorySystem.getTrackState(trackId);
        audio.playbackRate = st.speed;
        audio.loop = !!st.loop;
        if (pendingRestorePositions.has(trackId) && audio.readyState >= 2) {
          tryApplyPendingSeek(trackId, audio, true);
        }
        if (playBtn) {
          playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
          playBtn.setAttribute('data-action', 'pause');
        }
        if (card) card.classList.add('playing');
        if (activeResumeBatchToken === 0) updateOverallStatus(true);
      });

      audio.addEventListener('pause', () => {
        if (!pendingRestorePositions.has(trackId) && audio && !isNaN(audio.currentTime) && audio.currentTime > 0) {
          PlaybackMemorySystem.updateTrackSnapshot(trackId, {
            position: audio.currentTime
          });
        }
        if (programmaticPauseTracks.has(trackId)) {
          programmaticPauseTracks.delete(trackId);
          return;
        }
        if (!audio.paused || trackDesiredPlaying.get(trackId) === false) return;
        handleTrackStoppedState(trackId, playBtn, card, { removeFromQueue: false });
      });

      audio.addEventListener('ended', () => {
        pendingRestorePositions.delete(trackId);
        PlaybackMemorySystem.updateTrackSnapshot(trackId, { position: 0 }, true);
        handleTrackStoppedState(trackId, playBtn, card, { removeFromQueue: true });
      });

      audio.addEventListener('error', () => {
        console.warn(`Audio error on ${trackId}`);
        nextTrackToken(trackId);
        handleTrackStoppedState(trackId, playBtn, card, { removeFromQueue: false });
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (volumeVal) volumeVal.textContent = `${Math.round(val * 100)}%`;
        const volNode = trackVolumeNodesMap.get(trackId);
        if (volNode && audioCtx) {
          volNode.gain.setValueAtTime(val, audioCtx.currentTime);
        } else if (audio) {
          audio.volume = val * masterVolume * masterDuckFactor;
        }
        PlaybackMemorySystem.updateTrackSnapshot(trackId, { volume: val });
      });
    }

    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (speedVal) speedVal.textContent = `${val.toFixed(1)}x`;
        if (audio) audio.playbackRate = val;
        updateQuickSpeedButtons(trackId, val);
        PlaybackMemorySystem.updateTrackSnapshot(trackId, { speed: val });
        syncDesktopPlaylistState();
      });
    }

    if (boostToggle) {
      boostToggle.addEventListener('change', (e) => {
        connectTrackToWebAudio(trackId, audio);
        const isEnabled = e.target.checked;
        if (ampSliderWrapper) {
          if (isEnabled) {
            ampSliderWrapper.classList.remove('disabled');
            if (boostSlider) boostSlider.disabled = false;
          } else {
            ampSliderWrapper.classList.add('disabled');
            if (boostSlider) boostSlider.disabled = true;
          }
        }
        const boostNode = trackBoostNodesMap.get(trackId);
        if (boostNode && audioCtx) {
          const targetGain = isEnabled && boostSlider ? parseFloat(boostSlider.value) : 1.0;
          boostNode.gain.setValueAtTime(targetGain, audioCtx.currentTime);
        }
        PlaybackMemorySystem.updateTrackSnapshot(trackId, {
          boost: { enabled: isEnabled, value: boostSlider ? parseFloat(boostSlider.value) : 1.0 }
        });
      });
    }

    if (boostSlider) {
      boostSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (boostVal) boostVal.textContent = `${val.toFixed(1)}x`;
        const boostNode = trackBoostNodesMap.get(trackId);
        if (boostNode && audioCtx && boostToggle && boostToggle.checked) {
          boostNode.gain.setValueAtTime(val, audioCtx.currentTime);
        }
        PlaybackMemorySystem.updateTrackSnapshot(trackId, {
          boost: { enabled: boostToggle ? boostToggle.checked : false, value: val }
        });
      });
    }

    if (loopToggle && audio) {
      loopToggle.addEventListener('change', (e) => {
        const isLoop = !!e.target.checked;
        audio.loop = isLoop;
        PlaybackMemorySystem.updateTrackSnapshot(trackId, { loop: isLoop });
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        if (!downloadBtn.classList.contains('cached') && !downloadBtn.classList.contains('downloading')) {
          queueSingleTrackDownload(track);
        }
      });
    }
  });

  // Botões de velocidade rápida
  document.querySelectorAll('.btn-quick-speed').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetEl = e.currentTarget || e.target;
      const targetSliderId = targetEl.getAttribute('data-target');
      const targetVal = parseFloat(targetEl.getAttribute('data-value'));
      const slider = document.getElementById(targetSliderId);
      if (slider) {
        slider.value = targetVal;
        slider.dispatchEvent(new Event('input'));
      }
    });
  });

  // Controles Master Unificados e Integrados ao Sistema de Memória & Barra Musical Android / Lockscreen
  window.pauseAllTracks = function(options = {}) {
    const silent = !!(options && options.silent);
    const preserveMemory = !(options && options.preserveMemory === false);

    // 0. Cancela qualquer lote em andamento e invalida promessas em voo
    activeResumeBatchToken = 0;
    globalStopEpoch++;

    // 1. Identificar todas as faixas ativas preservando a ordem da fila
    const existingQueue = PlaybackMemorySystem.getActiveTracks();
    const activeSet = new Set();
    tracksData.forEach(track => {
      const audio = document.getElementById(`audio-${track.id}`);
      if ((audio && !audio.paused && !audio.ended) || trackDesiredPlaying.get(track.id)) {
        activeSet.add(track.id);
        if (audio && !pendingRestorePositions.has(track.id) && !isNaN(audio.currentTime) && audio.currentTime > 0) {
          PlaybackMemorySystem.updateTrackSnapshot(track.id, {
            position: audio.currentTime
          }, false);
        }
      }
      trackDesiredPlaying.set(track.id, false);
      nextTrackToken(track.id);
      if (audio && !audio.paused) {
        programmaticPauseTracks.add(track.id);
      }
    });

    // Preserva toda a fila existente + quaisquer faixas recém-ativadas sem perder faixas pausadas da fila
    const orderedQueue = [...existingQueue];
    activeSet.forEach(id => {
      if (!orderedQueue.includes(id)) orderedQueue.push(id);
    });

    // 2. Salva o conjunto completo da fila na memória com todas as configs
    if (preserveMemory && orderedQueue.length > 0) {
      PlaybackMemorySystem.saveActiveTracks(orderedQueue, true);
    }

    // 3. Silenciar imediatamente todos os nós de ganho do Web Audio API (corte de sinal instantâneo)
    trackVolumeNodesMap.forEach((volNode) => {
      try {
        if (volNode && audioCtx) {
          volNode.gain.setValueAtTime(0, audioCtx.currentTime);
        }
      } catch(e) {}
    });

    // 4. Pausar INCONDICIONALMENTE TODOS os elementos <audio> no documento
    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach(audio => {
      try {
        audio.pause();
      } catch (e) {
        console.warn("Audio pause error:", e);
      }
    });
    setTimeout(() => programmaticPauseTracks.clear(), 80);

    // 5. Resetar o estado visual de 'playing' mantendo 'in-queue' visível no painel
    tracksData.forEach(track => {
      const playBtn = document.getElementById(`btn-toggle-${track.id}`);
      const card = document.getElementById(`card-${track.id}`);
      if (playBtn) {
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        playBtn.setAttribute('data-action', 'play');
      }
      if (card) {
        card.classList.remove('playing');
      }
    });

    if (typeof syncDesktopPlaylistState === 'function') {
      syncDesktopPlaylistState();
    }

    // 6. Suspender o AudioContext de forma serializada para cessar saída física de áudio
    syncAudioContextState(false);

    // 7. Atualizar telemetria e AndroidBridge (allowMemorySave = false preserva a lista salva)
    if (!silent) {
      updateOverallStatus(false);
      PlaybackMemorySystem.updateUI();
    }
  };

  window.resumeTracks = function(specificTrackIds = null) {
    const stopEpochAtStart = globalStopEpoch;
    const batchToken = ++batchResumeTokenCounter;
    activeResumeBatchToken = batchToken;

    initAudioEngine(false);
    syncAudioContextState(true);

    const hasExplicitList = Array.isArray(specificTrackIds) && specificTrackIds.length > 0;
    let toPlay = hasExplicitList
      ? [...specificTrackIds]
      : PlaybackMemorySystem.getActiveTracks();

    // Se não havia faixas em memória (abertura inicial do app), toca a primeira por padrão
    if ((!toPlay || toPlay.length === 0) && tracksData && tracksData.length > 0) {
      toPlay = [tracksData[0].id];
    }

    if (!toPlay || toPlay.length === 0) {
      if (activeResumeBatchToken === batchToken) {
        activeResumeBatchToken = 0;
      }
      if (!hasAnyActiveOrDesiredTracks()) {
        syncAudioContextState(false);
      }
      updateOverallStatus(false);
      return;
    }

    // Filtra apenas faixas que realmente precisam ser iniciadas (nunca reinicia/glitches as que já estão tocando!)
    const tracksToStart = toPlay.filter(trackId => {
      const audio = document.getElementById(`audio-${trackId}`);
      return audio && (audio.paused || audio.ended);
    });

    if (!hasExplicitList && tracksToStart.length === 0) {
      if (activeResumeBatchToken === batchToken) {
        activeResumeBatchToken = 0;
      }
      PlaybackMemorySystem.updateUI();
      if (typeof syncDesktopPlaylistState === 'function') syncDesktopPlaylistState();
      return;
    }

    console.log("▶️ [Binaural Pro Demo] Retomando faixas da fila (Resume):", tracksToStart);

    // Preserva a fila alvo completa na memória sem zerar as que ainda estão iniciando
    PlaybackMemorySystem.saveActiveTracks(toPlay, true);

    const playPromises = [];

    tracksToStart.forEach(trackId => {
      const track = tracksData.find(t => t.id === trackId);
      if (!track) return;
      const audio = document.getElementById(`audio-${track.id}`);
      const playBtn = document.getElementById(`btn-toggle-${track.id}`);
      const card = document.getElementById(`card-${track.id}`);
      if (audio) {
        connectTrackToWebAudio(track.id, audio);
        applyPendingCachedSrcIfIdle(track.id, audio);
        applyTrackAudioSettings(track.id, audio, { restorePosition: true });
        ensureTrackCachedSource(track.id, audio, false);

        trackDesiredPlaying.set(track.id, true);
        const trackToken = nextTrackToken(track.id);

        if (playBtn) {
          playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
          playBtn.setAttribute('data-action', 'pause');
        }
        if (card) card.classList.add('playing');

        if (audio.paused) {
          const p = safePlayTrack(audio).then(() => {
            if (!trackDesiredPlaying.get(track.id)) {
              programmaticPauseTracks.add(track.id);
              try { audio.pause(); } catch (e) {}
              setTimeout(() => programmaticPauseTracks.delete(track.id), 60);
              const volNode = trackVolumeNodesMap.get(track.id);
              if (volNode && audioCtx) volNode.gain.setValueAtTime(0, audioCtx.currentTime);
              if (playBtn) {
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                playBtn.setAttribute('data-action', 'play');
              }
              if (card) card.classList.remove('playing');
              return;
            }
            if (trackPlayTokens.get(track.id) !== trackToken) {
              return;
            }
          }).catch(e => {
            console.warn(`Play track error for ${track.id}:`, e);
            if (trackPlayTokens.get(track.id) === trackToken) {
              trackDesiredPlaying.set(track.id, false);
              if (playBtn) {
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                playBtn.setAttribute('data-action', 'play');
              }
              if (card) card.classList.remove('playing');
            }
          });
          playPromises.push(p);
        }
      }
    });

    if (typeof syncDesktopPlaylistState === 'function') {
      syncDesktopPlaylistState();
    }
    PlaybackMemorySystem.updateUI();

    Promise.allSettled(playPromises).finally(() => {
      if (activeResumeBatchToken === batchToken) {
        activeResumeBatchToken = 0;
      }
      if (!hasAnyActiveOrDesiredTracks()) {
        syncAudioContextState(false);
      }
      updateOverallStatus(globalStopEpoch === stopEpochAtStart);
      PlaybackMemorySystem.updateUI();
    });
  };

  // Alias para retrocompatibilidade
  window.playAllTracks = window.resumeTracks;

  window.handleMediaAction = function(action) {
    console.log("🎵 [Binaural Pro] Ação de Mídia recebida da Barra/Lockscreen:", action);

    if (action === 'duck_on') {
      masterDuckFactor = 0.25;
      if (masterGainNode && audioCtx) {
        const target = masterVolume * masterDuckFactor;
        if (audioCtx.state === 'suspended') {
          masterGainNode.gain.setValueAtTime(target, audioCtx.currentTime);
        } else {
          masterGainNode.gain.setTargetAtTime(target, audioCtx.currentTime, 0.02);
        }
      }
      return;
    }

    if (action === 'duck_off') {
      masterDuckFactor = 1.0;
      if (masterGainNode && audioCtx) {
        const target = masterVolume * masterDuckFactor;
        if (audioCtx.state === 'suspended') {
          masterGainNode.gain.setValueAtTime(target, audioCtx.currentTime);
        } else {
          masterGainNode.gain.setTargetAtTime(target, audioCtx.currentTime, 0.03);
        }
      }
      return;
    }

    // Força ressincronização de confirmação com o serviço nativo (ex.: libera WakeLock de pause)
    lastBridgeState.playing = null;

    let activeCount = 0;
    let activeTrackIndex = -1;
    tracksData.forEach((track, idx) => {
      const audio = document.getElementById(`audio-${track.id}`);
      if ((audio && !audio.paused && !audio.ended) || trackDesiredPlaying.get(track.id)) {
        activeCount++;
        if (activeTrackIndex === -1) activeTrackIndex = idx;
      }
    });

    if (action === 'pause' || action === 'stop') {
      window.pauseAllTracks();
    } else if (action === 'play') {
      window.resumeTracks();
    } else if (action === 'play_pause') {
      if (activeCount > 0) {
        window.pauseAllTracks();
      } else {
        window.resumeTracks();
      }
    } else if (action === 'next' && tracksData.length > 0) {
      if (activeTrackIndex === -1) {
        const mem = PlaybackMemorySystem.getActiveTracks();
        if (mem.length > 0) activeTrackIndex = tracksData.findIndex(t => t.id === mem[0]);
      }
      const nextIdx = (activeTrackIndex >= 0 ? activeTrackIndex + 1 : 0) % tracksData.length;
      window.pauseAllTracks({ silent: true, preserveMemory: false });
      window.resumeTracks([tracksData[nextIdx].id]);
    } else if (action === 'prev' && tracksData.length > 0) {
      if (activeTrackIndex === -1) {
        const mem = PlaybackMemorySystem.getActiveTracks();
        if (mem.length > 0) activeTrackIndex = tracksData.findIndex(t => t.id === mem[0]);
      }
      const prevIdx = activeTrackIndex > 0 ? activeTrackIndex - 1 : tracksData.length - 1;
      window.pauseAllTracks({ silent: true, preserveMemory: false });
      window.resumeTracks([tracksData[prevIdx].id]);
    }
  };

  window.killAllAudio = function() {
    activeResumeBatchToken = 0;
    globalStopEpoch++;
    try {
      tracksData.forEach(track => {
        trackDesiredPlaying.set(track.id, false);
        nextTrackToken(track.id);
        programmaticPauseTracks.add(track.id);
      });
      trackVolumeNodesMap.forEach((volNode) => {
        try {
          if (volNode && audioCtx) volNode.gain.setValueAtTime(0, audioCtx.currentTime);
        } catch(e){}
      });
      document.querySelectorAll('audio').forEach(a => {
        try { a.pause(); a.currentTime = 0; } catch(e){}
      });
      setTimeout(() => programmaticPauseTracks.clear(), 80);
      syncAudioContextState(false);
      tracksData.forEach(track => {
        const playBtn = document.getElementById(`btn-toggle-${track.id}`);
        const card = document.getElementById(`card-${track.id}`);
        if (playBtn) {
          playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
          playBtn.setAttribute('data-action', 'play');
        }
        if (card) card.classList.remove('playing');
      });
    } finally {
      updateOverallStatus(false, true);
      PlaybackMemorySystem.updateUI();
    }
  };

  window.handleMediaSeek = function(seconds) {
    console.log("🎵 [Binaural Pro] Busca na linha do tempo:", seconds);
    tracksData.forEach(track => {
      const audio = document.getElementById(`audio-${track.id}`);
      if (audio && !audio.paused) {
        try {
          if (!isNaN(seconds) && seconds >= 0) {
            pendingRestorePositions.delete(track.id);
            audio.currentTime = Math.min(seconds, audio.duration || seconds);
          }
        } catch(e) {}
      }
    });
    updateOverallStatus(true, true);
  };

  if (btnPlayAll) {
    btnPlayAll.onclick = () => {
      window.resumeTracks();
    };
  }

  if (btnPauseAll) {
    btnPauseAll.onclick = () => {
      window.pauseAllTracks();
    };
  }

  setupDesktopPlayerToolbar();
}

function updateQuickSpeedButtons(trackId, currentVal) {
  const quickBtns = document.querySelectorAll(`.btn-quick-speed[data-target="speed-slider-${trackId}"]`);
  quickBtns.forEach(btn => {
    const val = parseFloat(btn.getAttribute('data-value'));
    if (Math.abs(val - currentVal) < 0.05) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function updateOverallStatus(allowMemorySave = true, forceBridgeSync = false) {
  let activeCount = 0;
  let firstActiveTrack = null;
  let activeAudioEl = null;
  const currentActiveIds = [];

  tracksData.forEach(track => {
    const audio = document.getElementById(`audio-${track.id}`);
    if (audio && !audio.paused && !audio.ended) {
      activeCount++;
      currentActiveIds.push(track.id);
      if (!firstActiveTrack) {
        firstActiveTrack = track.title;
        activeAudioEl = audio;
      }
      if (!pendingRestorePositions.has(track.id) && !isNaN(audio.currentTime) && audio.currentTime > 0) {
        PlaybackMemorySystem.updateTrackSnapshot(track.id, {
          position: audio.currentTime
        }, false);
      }
    }
  });

  // Garante que faixas ativas estejam na fila sem apagar eventuais faixas pausadas da fila
  if (allowMemorySave && activeResumeBatchToken === 0 && currentActiveIds.length > 0) {
    const existingQueue = PlaybackMemorySystem.getActiveTracks();
    const mergedQueue = [...existingQueue];
    currentActiveIds.forEach(id => {
      if (!mergedQueue.includes(id)) mergedQueue.push(id);
    });
    PlaybackMemorySystem.saveActiveTracks(mergedQueue, true);
  }
  
  if (badgePlayingCount) badgePlayingCount.textContent = `${activeCount} Ativos`;
  if (statusTag) {
    if (activeCount > 0) {
      statusTag.textContent = "Sintonizando";
      statusTag.className = "status-tag playing";
    } else {
      statusTag.textContent = "Pronto";
      statusTag.className = "status-tag idle";
    }
  }

  // Atualiza indicador de memória na interface
  PlaybackMemorySystem.updateUI();

  // Sincroniza playlist direita e painel esquerdo no desktop
  if (typeof syncDesktopPlaylistState === 'function') {
    syncDesktopPlaylistState();
  }

  // Sincronização deduplicada com MediaSession e Barra Musical Nativa do Android
  if (window.AndroidBridge) {
    try {
      const isPlaying = activeCount > 0;
      const memoryCount = PlaybackMemorySystem.getActiveTracks().length;
      const title = isPlaying
        ? (activeCount === 1 ? firstActiveTrack : `${activeCount} Frequências Ativas`)
        : (memoryCount > 0 ? `Binaural Pro (Pausado - ${memoryCount} em Memória)` : "Binaural Pro (Pausado)");
      
      const curTime = (activeAudioEl && !isNaN(activeAudioEl.currentTime)) ? activeAudioEl.currentTime : 0;
      const dur = (activeAudioEl && !isNaN(activeAudioEl.duration) && activeAudioEl.duration > 0) ? activeAudioEl.duration : -1;
      const posSec = Math.floor(curTime);

      const unchanged = !forceBridgeSync
        && lastBridgeState.playing === isPlaying
        && lastBridgeState.title === title
        && lastBridgeState.durSec === dur
        && lastBridgeState.posSec === posSec;

      if (!unchanged) {
        lastBridgeState = { playing: isPlaying, title, posSec, durSec: dur };
        if (typeof window.AndroidBridge.onPlaybackStateProgress === 'function') {
          window.AndroidBridge.onPlaybackStateProgress(isPlaying, title, curTime, dur);
        } else if (typeof window.AndroidBridge.onPlaybackStateChanged === 'function') {
          window.AndroidBridge.onPlaybackStateChanged(isPlaying, title);
        }
      }
    } catch(bridgeErr) {
      console.warn("AndroidBridge sync warning:", bridgeErr);
    }
  }
}

// --------------------------------------------------------------------------
// 6.1 CONTROLE COLETIVO MASTER DE SAÍDA DE ÁUDIO (ALTA PRECISÃO DSP)
// --------------------------------------------------------------------------
function calculateDecibels(linearVal) {
  if (linearVal <= 0.0001) return "-∞ dB";
  const db = 20 * Math.log10(linearVal);
  return `${db.toFixed(1)} dB`;
}

function setMasterVolume(val, updateSlider = true) {
  // Garantir limites estritos [0.0, 1.0] com alta precisão
  const clampedVal = Math.max(0.0, Math.min(1.0, parseFloat(val) || 0.0));
  masterVolume = clampedVal;
  
  // Salvar no localStorage para persistência de sessão
  try {
    localStorage.setItem('binaural_master_volume', clampedVal.toString());
  } catch(e){}

  // Atualizar nó de ganho Web Audio API com de-zippering suave de 15ms (elimina cliques digitais)
  if (masterGainNode && audioCtx) {
    const targetGain = clampedVal * masterDuckFactor;
    if (audioCtx.state === 'suspended') {
      masterGainNode.gain.setValueAtTime(targetGain, audioCtx.currentTime);
    } else {
      masterGainNode.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.015);
    }
  }

  // Fallback para elementos de áudio HTML5 caso não conectados diretamente ao Web Audio
  tracksData.forEach(track => {
    const audio = document.getElementById(`audio-${track.id}`);
    const trackVolSlider = document.getElementById(`volume-slider-${track.id}`);
    if (audio && !audioSourcesMap.has(audio)) {
      const trackVol = trackVolSlider ? parseFloat(trackVolSlider.value) : 1.0;
      audio.volume = trackVol * clampedVal * masterDuckFactor;
    }
  });

  // Atualizar elementos da interface Master
  const masterSlider = document.getElementById('master-volume-slider');
  const masterFill = document.getElementById('master-slider-fill');
  const masterValDisplay = document.getElementById('master-volume-val');
  const masterDbDisplay = document.getElementById('master-db-display');
  const muteBtn = document.getElementById('btn-master-mute');
  const muteIcon = document.getElementById('master-volume-icon');

  if (updateSlider && masterSlider) {
    masterSlider.value = clampedVal;
  }

  const percent = Math.round(clampedVal * 100);
  if (masterValDisplay) masterValDisplay.textContent = `${percent}%`;
  if (masterDbDisplay) masterDbDisplay.textContent = calculateDecibels(clampedVal);
  if (masterFill) masterFill.style.width = `${percent}%`;

  // Atualizar ícone de volume e estado de mute
  if (muteIcon && muteBtn) {
    if (clampedVal === 0) {
      muteIcon.className = "fa-solid fa-volume-xmark";
      muteBtn.classList.add('muted');
      muteBtn.setAttribute('title', 'Desmutar Saída Geral');
    } else if (clampedVal < 0.5) {
      muteIcon.className = "fa-solid fa-volume-low";
      muteBtn.classList.remove('muted');
      muteBtn.setAttribute('title', 'Mutar Saída Geral');
    } else {
      muteIcon.className = "fa-solid fa-volume-high";
      muteBtn.classList.remove('muted');
      muteBtn.setAttribute('title', 'Mutar Saída Geral');
    }
  }

  // Atualizar estado ativo dos botões de preset
  const presetBtns = document.querySelectorAll('.btn-preset-vol');
  presetBtns.forEach(btn => {
    const presetVal = parseFloat(btn.getAttribute('data-vol'));
    if (Math.abs(presetVal - clampedVal) < 0.02) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function toggleMasterMute() {
  if (masterVolume > 0) {
    preMuteVolume = masterVolume;
    setMasterVolume(0.0);
  } else {
    setMasterVolume(preMuteVolume > 0 ? preMuteVolume : 1.0);
  }
}

let _masterVolBound = false;
function setupMasterVolumeControls() {
  if (_masterVolBound) {
    setMasterVolume(masterVolume);
    return;
  }
  _masterVolBound = true;

  const masterSlider = document.getElementById('master-volume-slider');
  const muteBtn = document.getElementById('btn-master-mute');
  const decBtn = document.getElementById('btn-master-dec');
  const incBtn = document.getElementById('btn-master-inc');
  const presetBtns = document.querySelectorAll('.btn-preset-vol');

  if (masterSlider) {
    masterSlider.addEventListener('input', (e) => {
      initAudioEngine();
      setMasterVolume(parseFloat(e.target.value), false);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      initAudioEngine();
      toggleMasterMute();
    });
  }

  if (decBtn) {
    decBtn.addEventListener('click', () => {
      initAudioEngine();
      // Aumento e perda de volume rigorosamente de 5 em 5%
      const nextVal = Math.max(0.0, Math.round((masterVolume - 0.05) * 100) / 100);
      setMasterVolume(nextVal);
    });
  }

  if (incBtn) {
    incBtn.addEventListener('click', () => {
      initAudioEngine();
      // Aumento e perda de volume rigorosamente de 5 em 5%
      const nextVal = Math.min(1.0, Math.round((masterVolume + 0.05) * 100) / 100);
      setMasterVolume(nextVal);
    });
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      initAudioEngine();
      const pVal = parseFloat(btn.getAttribute('data-vol'));
      setMasterVolume(pVal);
    });
  });

  const masterValBadge = document.getElementById('master-volume-val');
  if (masterValBadge) {
    masterValBadge.addEventListener('click', () => {
      initAudioEngine();
      const presets = [1.0, 0.75, 0.50, 0.25, 0.0];
      const cur = Math.round(masterVolume * 100) / 100;
      let nextIdx = presets.findIndex(p => Math.abs(p - cur) < 0.05) + 1;
      if (nextIdx >= presets.length || nextIdx < 0) nextIdx = 0;
      setMasterVolume(presets[nextIdx]);
    });
  }

  // Inicializar estado visual
  setMasterVolume(masterVolume);
}

// --------------------------------------------------------------------------
// 6.2 CIRCUITO DE GANHO COLETIVO MASTER (BOOSTER DSP COLETIVO)
// --------------------------------------------------------------------------
function setMasterBoost(val, updateSlider = true) {
  const clampedVal = Math.max(1.0, Math.min(4.0, parseFloat(val) || 1.0));
  masterBoost = clampedVal;

  try {
    localStorage.setItem('binaural_master_boost', clampedVal.toString());
  } catch(e){}

  if (masterBoostNode && audioCtx) {
    const targetGain = isMasterBoostEnabled ? clampedVal : 1.0;
    if (audioCtx.state === 'suspended') {
      masterBoostNode.gain.setValueAtTime(targetGain, audioCtx.currentTime);
    } else {
      masterBoostNode.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.015);
    }
  }

  const slider = document.getElementById('master-boost-slider');
  const fill = document.getElementById('master-gain-fill');
  const valDisplay = document.getElementById('master-gain-val');

  if (updateSlider && slider) {
    slider.value = clampedVal;
  }

  if (valDisplay) valDisplay.textContent = `${clampedVal.toFixed(1)}x`;
  
  const statusDisplay = document.getElementById('master-gain-status');
  if (statusDisplay) {
    statusDisplay.textContent = isMasterBoostEnabled ? `Booster ${clampedVal.toFixed(1)}x` : 'Booster Off';
  }

  if (fill) {
    // Escala de 1.0x a 4.0x -> 0% a 100% de largura
    const percent = Math.max(0, Math.min(100, ((clampedVal - 1.0) / 3.0) * 100));
    fill.style.width = `${percent}%`;
  }

  // Atualizar presets de ganho
  const presetBtns = document.querySelectorAll('.btn-preset-gain');
  presetBtns.forEach(btn => {
    const pGain = parseFloat(btn.getAttribute('data-gain'));
    if (Math.abs(pGain - clampedVal) < 0.05) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function toggleMasterBoost(enabled) {
  isMasterBoostEnabled = enabled;

  try {
    localStorage.setItem('binaural_master_boost_enabled', enabled ? 'true' : 'false');
  } catch(e){}

  const toggle = document.getElementById('btn-toggle-master-boost');
  const wrapper = document.getElementById('master-gain-slider-wrapper');
  const slider = document.getElementById('master-boost-slider');
  const circuit = document.getElementById('master-gain-circuit');
  const statusDisplay = document.getElementById('master-gain-status');

  if (statusDisplay) {
    statusDisplay.textContent = enabled ? `Booster ${masterBoost.toFixed(1)}x` : 'Booster Off';
  }

  if (toggle && toggle.checked !== enabled) {
    toggle.checked = enabled;
  }

  if (wrapper) {
    if (enabled) {
      wrapper.classList.remove('disabled');
      if (slider) slider.disabled = false;
      if (circuit) circuit.classList.add('boost-active');
    } else {
      wrapper.classList.add('disabled');
      if (slider) slider.disabled = true;
      if (circuit) circuit.classList.remove('boost-active');
    }
  }

  if (masterBoostNode && audioCtx) {
    const targetGain = enabled ? masterBoost : 1.0;
    if (audioCtx.state === 'suspended') {
      masterBoostNode.gain.setValueAtTime(targetGain, audioCtx.currentTime);
    } else {
      masterBoostNode.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.015);
    }
  }
}

let _masterBoostBound = false;
function setupMasterBoostControls() {
  if (_masterBoostBound) {
    setMasterBoost(masterBoost);
    toggleMasterBoost(isMasterBoostEnabled);
    return;
  }
  _masterBoostBound = true;

  const toggle = document.getElementById('btn-toggle-master-boost');
  const slider = document.getElementById('master-boost-slider');
  const decBtn = document.getElementById('btn-gain-dec');
  const incBtn = document.getElementById('btn-gain-inc');
  const presetBtns = document.querySelectorAll('.btn-preset-gain');

  if (toggle) {
    toggle.checked = isMasterBoostEnabled;
    toggle.addEventListener('change', (e) => {
      initAudioEngine();
      toggleMasterBoost(e.target.checked);
    });
  }

  if (slider) {
    slider.addEventListener('input', (e) => {
      initAudioEngine();
      setMasterBoost(parseFloat(e.target.value), false);
    });
  }

  if (decBtn) {
    decBtn.addEventListener('click', () => {
      initAudioEngine();
      const nextVal = Math.max(1.0, Math.round((masterBoost - 0.1) * 10) / 10);
      setMasterBoost(nextVal);
    });
  }

  if (incBtn) {
    incBtn.addEventListener('click', () => {
      initAudioEngine();
      const nextVal = Math.min(4.0, Math.round((masterBoost + 0.1) * 10) / 10);
      setMasterBoost(nextVal);
    });
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      initAudioEngine();
      const pGain = parseFloat(btn.getAttribute('data-gain'));
      setMasterBoost(pGain);
    });
  });

  const masterGainBadge = document.getElementById('master-gain-val');
  if (masterGainBadge) {
    masterGainBadge.addEventListener('click', () => {
      initAudioEngine();
      if (!isMasterBoostEnabled) {
        toggleMasterBoost(true);
      }
      const presets = [1.0, 1.5, 2.0, 3.0, 4.0];
      const cur = Math.round(masterBoost * 10) / 10;
      let nextIdx = presets.findIndex(p => Math.abs(p - cur) < 0.1) + 1;
      if (nextIdx >= presets.length || nextIdx < 0) nextIdx = 0;
      setMasterBoost(presets[nextIdx]);
    });
  }

  // Inicializar estado visual
  setMasterBoost(masterBoost);
  toggleMasterBoost(isMasterBoostEnabled);
}

// --------------------------------------------------------------------------
// 6.3 SOUND MASTER WIDGET (EXPANSÃO TÁTIL, DESENHO DE SOM & COMPACTO)
// --------------------------------------------------------------------------
// 6.3 SOUND MASTER WIDGET (CONTROLES DIRETOS, DESENHO DE SOM & COMPACTO)
// --------------------------------------------------------------------------
function setupSoundMasterWidget() {
  // Inicialização visual imediata do Sound Widget
  setMasterVolume(masterVolume);
  setMasterBoost(masterBoost);
  toggleMasterBoost(isMasterBoostEnabled);
}

// --------------------------------------------------------------------------
// 7. DOWNLOAD IMEDIATO E CACHE EM INDEXEDDB
// --------------------------------------------------------------------------
async function checkAllCachesAndStartDownloads() {
  for (const track of tracksData) {
    const isCached = await hasCachedAudio(track.id);
    const downloadBtn = document.getElementById(`btn-download-${track.id}`);
    const downloadText = document.getElementById(`download-text-${track.id}`);
    const audio = document.getElementById(`audio-${track.id}`);
    
    if (isCached) {
      cachedTrackIds.add(track.id);
      if (downloadBtn) {
        downloadBtn.classList.add('cached');
        if (downloadText) downloadText.innerHTML = '<i class="fa-solid fa-circle-check"></i> Salvo Offline';
      }
      // Na Web (com preload="metadata"), ObjectURL não carrega o áudio inteiro em RAM e garante seek/play offline imediato
      const activeIds = PlaybackMemorySystem.getActiveTracks();
      const shouldPreloadBlob = !window.isAndroidApk || activeIds.includes(track.id) || track.id === tracksData[0].id;
      if (audio && shouldPreloadBlob && !audio.src.startsWith('blob:')) {
        const cachedBlob = await getCachedAudio(track.id);
        if (cachedBlob) {
          setOrQueueCachedAudioSrc(track.id, audio, cachedBlob);
        }
      }
    } else {
      downloadQueue.push(track);
    }
  }

  if (typeof syncDesktopPlaylistState === 'function') {
    syncDesktopPlaylistState();
  }
  
  if (downloadQueue.length > 0) {
    processDownloadQueue();
  }
}

function queueSingleTrackDownload(track) {
  if (!downloadQueue.find(t => t.id === track.id)) {
    downloadQueue.unshift(track);
    processDownloadQueue();
  }
}

async function processDownloadQueue() {
  if (isDownloadingQueue || downloadQueue.length === 0) return;
  isDownloadingQueue = true;
  
  const track = downloadQueue.shift();
  const trackId = track.id;
  const downloadBtn = document.getElementById(`btn-download-${trackId}`);
  const downloadText = document.getElementById(`download-text-${trackId}`);
  const progressWrapper = document.getElementById(`download-progress-wrapper-${trackId}`);
  const progressFill = document.getElementById(`download-progress-fill-${trackId}`);
  const audio = document.getElementById(`audio-${trackId}`);
  
  if (downloadBtn) downloadBtn.classList.add('downloading');
  if (progressWrapper) progressWrapper.classList.add('active');
  if (downloadText) downloadText.textContent = "Baixando...";
  
  try {
    const targetUrl = track.file;
    const response = await fetch(targetUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ao baixar áudio`);
    }
    const contentLength = response.headers.get('content-length');
    const total = parseInt(contentLength, 10) || 0;
    
    let blob;
    if (response.body && typeof response.body.getReader === 'function') {
      let loaded = 0;
      const reader = response.body.getReader();
      const chunks = [];
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        
        if (total && progressFill) {
          const pct = Math.min(100, Math.round((loaded / total) * 100));
          progressFill.style.width = `${pct}%`;
          if (downloadText) downloadText.textContent = `Baixando ${pct}%...`;
        }
      }
      const isWav = targetUrl.toLowerCase().endsWith('.wav');
      blob = new Blob(chunks, { type: isWav ? 'audio/wav' : 'audio/mp3' });
    } else {
      blob = await response.blob();
    }

    if (!blob || blob.size === 0) {
      throw new Error('Blob de áudio vazio');
    }
    await saveCachedAudio(trackId, blob);
    cachedTrackIds.add(trackId);
    
    if (audio) {
      setOrQueueCachedAudioSrc(trackId, audio, blob);
    }
    
    if (downloadBtn) {
      downloadBtn.classList.remove('downloading');
      downloadBtn.classList.add('cached');
    }
    if (downloadText) downloadText.innerHTML = '<i class="fa-solid fa-circle-check"></i> Salvo Offline';
    if (progressWrapper) progressWrapper.classList.remove('active');
    if (typeof syncDesktopPlaylistState === 'function') {
      syncDesktopPlaylistState();
    }
  } catch (err) {
    if (downloadBtn) downloadBtn.classList.remove('downloading');
    if (downloadText) downloadText.textContent = `Salvar Offline (${track.size || 'HQ'})`;
    if (progressWrapper) progressWrapper.classList.remove('active');
  }
  
  isDownloadingQueue = false;
  if (downloadQueue.length > 0) {
    setTimeout(processDownloadQueue, 150);
  }
}

// --------------------------------------------------------------------------
// 8. MOTOR DE BACKGROUNDS DINÂMICOS (FOTOS, SHADERS E VÍDEOS)
// --------------------------------------------------------------------------
function initBackground() {
  const video1 = document.getElementById("bg-video-1");
  const video2 = document.getElementById("bg-video-2");
  const webglContainer = document.getElementById("bg-webgl-container");
  const layer1 = document.getElementById("bg-layer-active");
  const layer2 = document.getElementById("bg-layer-next");
  const indicator = document.getElementById("current-bg-indicator");

  function shuffleShaderOrder(items, avoidFirst) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (avoidFirst && arr.length > 1 && arr[0] === avoidFirst) {
      const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
    return arr;
  }

  let activeSlide = layer1;
  let activeVidEl = video1;
  let nextVidEl = video2;
  let currentVidIdx = 0;
  let isVideoLoopRunning = false;
  let galaxyBitsQueue = shuffleShaderOrder(webglTypes);
  let galaxyBitsIndex = 0;
  let lastGalaxyBitsShader = null;
  let currentEffectiveCategory = wallpaperCategory;

  function updateIndicator(text) {
    if (indicator) indicator.textContent = text;
    const topBtn = document.getElementById('btn-open-settings');
    if (topBtn) {
      topBtn.title = `Configurar Fundo Dinâmico (${text})`;
    }
  }

  if (video1) {
    video1.disablePictureInPicture = true;
    video1.playsInline = true;
    video1.muted = true;
  }
  if (video2) {
    video2.disablePictureInPicture = true;
    video2.playsInline = true;
    video2.muted = true;
  }

  function loadVideoSource(vidEl, url) {
    if (vidEl) {
      vidEl.disablePictureInPicture = true;
      vidEl.playsInline = true;
      vidEl.muted = true;
      if (vidEl.src !== url) {
        vidEl.src = url;
        vidEl.load();
      }
    }
  }

  function playNextVideoTrack() {
    if (wallpaperCategory !== "video") return;
    if (!video1 || !video2 || !CINEMATIC_VIDEOS || CINEMATIC_VIDEOS.length === 0) return;

    video1.style.display = "block";
    video2.style.display = "block";

    const currentUrl = CINEMATIC_VIDEOS[currentVidIdx];
    const nextIdx = (currentVidIdx + 1) % CINEMATIC_VIDEOS.length;
    const nextUrl = CINEMATIC_VIDEOS[nextIdx];

    loadVideoSource(activeVidEl, currentUrl);
    activeVidEl.classList.add("active");
    nextVidEl.classList.remove("active");

    activeVidEl.play().catch(e => console.log("Video Play:", e));
    loadVideoSource(nextVidEl, nextUrl);

    const onEnded = () => {
      activeVidEl.removeEventListener("ended", onEnded);
      nextVidEl.play().catch(e => console.log("Next Video Play:", e));
      nextVidEl.classList.add("active");
      activeVidEl.classList.remove("active");

      setTimeout(() => {
        try { activeVidEl.pause(); } catch(e){}
        currentVidIdx = nextIdx;
        const temp = activeVidEl;
        activeVidEl = nextVidEl;
        nextVidEl = temp;
        playNextVideoTrack();
      }, 1500);
    };

    activeVidEl.addEventListener("ended", onEnded, { once: true });
  }

  function getNextBgUrl(category) {
    if (category === 'dynamic' || category === 'api') {
      const randomId = Math.floor(Math.random() * 1000);
      return `https://picsum.photos/1920/1080?random=${randomId}`;
    } else {
      const list = GALLERIES[category] || GALLERIES.soft;
      if (!list || list.length === 0) return GALLERIES.soft[0];
      const img = list[currentBgIndex % list.length];
      currentBgIndex = (currentBgIndex + 1) % list.length;
      return img;
    }
  }

  function changeBackground() {
    let effectiveCategory = wallpaperCategory;
    if (wallpaperCategory === "random") {
      effectiveCategory = getRandomGalleryFromPool();
    }
    currentEffectiveCategory = effectiveCategory;

    const labels = {
      random: "🎲 Aleatório Dinâmico",
      soft: "💿 Minimal Dark Glass",
      red: "🔴 Crimson Cyber",
      nature: "🌿 Zen Nature",
      space: "🌌 Deep Cosmos",
      videobackground: "🎞️ Video Background",
      galaxybits: "✨ Shaders Rotativos"
    };
    updateIndicator(labels[effectiveCategory] || `✨ ${effectiveCategory.toUpperCase()}`);

    // Rotação de GalaxyBits (todos os shaders)
    if (effectiveCategory === "galaxybits") {
      isVideoLoopRunning = false;
      if (window.__mcpVideoEngine) window.__mcpVideoEngine.hideAll();
      if (video1) video1.style.display = "none";
      if (video2) video2.style.display = "none";
      if (layer1) layer1.style.display = "none";
      if (layer2) layer2.style.display = "none";
      if (webglContainer) webglContainer.style.display = "block";

      const currentShaderId = galaxyBitsQueue[galaxyBitsIndex] || webglTypes[0];
      lastGalaxyBitsShader = currentShaderId;

      const execRender = (retries = 0) => {
        if (typeof window.renderWebGLBackground === "function") {
          try {
            window.renderWebGLBackground(currentShaderId);
          } catch (err) {
            console.warn("WebGL shader render skipped:", err);
          }
        } else if (retries < 25) {
          setTimeout(() => execRender(retries + 1), 60);
        }
      };
      execRender();

      galaxyBitsIndex += 1;
      if (galaxyBitsIndex >= galaxyBitsQueue.length) {
        galaxyBitsQueue = shuffleShaderOrder(webglTypes, lastGalaxyBitsShader);
        galaxyBitsIndex = 0;
      }
      return;
    }

    // Shader WebGL Individual
    if (webglTypes.includes(effectiveCategory)) {
      isVideoLoopRunning = false;
      if (window.__mcpVideoEngine) window.__mcpVideoEngine.hideAll();
      if (video1) video1.style.display = "none";
      if (video2) video2.style.display = "none";
      if (layer1) layer1.style.display = "none";
      if (layer2) layer2.style.display = "none";
      if (webglContainer) webglContainer.style.display = "block";
      if (typeof window.renderWebGLBackground === "function") {
        window.renderWebGLBackground(effectiveCategory);
      }
      return;
    } else if (effectiveCategory !== "galaxybits") {
      if (typeof window.stopWebGLBackground === "function") {
        window.stopWebGLBackground();
      }
      if (webglContainer) webglContainer.style.display = "none";
    }

    // MCP_MIXED_MEDIA_V2 — Vídeo Cinematográfico & Video Background (Local/Supabase)
    if (effectiveCategory === "video" || effectiveCategory === "videobackground") {
      if (bgInterval) { clearInterval(bgInterval); bgInterval = null; }
      if (layer1) layer1.style.display = "none";
      if (layer2) layer2.style.display = "none";
      const vPool = effectiveCategory === "videobackground"
        ? (window.__mcpVideoEngine ? window.__mcpVideoEngine.LOCAL_VIDEO_BACKGROUNDS : [])
        : CINEMATIC_VIDEOS;
      if (vPool && vPool.length > 0 && window.__mcpVideoEngine) {
        if (!isVideoLoopRunning || window.__mcpCurrentVideoMode !== effectiveCategory) {
          isVideoLoopRunning = true;
          window.__mcpCurrentVideoMode = effectiveCategory;
          const runLoop = () => {
            if (!isVideoLoopRunning || window.__mcpCurrentVideoMode !== effectiveCategory) return;
            const cUrl = vPool[currentVidIdx % vPool.length];
            const nIdx = (currentVidIdx + 1) % vPool.length;
            window.__mcpVideoEngine.play(cUrl, vPool[nIdx], () => {
              if (!isVideoLoopRunning || window.__mcpCurrentVideoMode !== effectiveCategory) return;
              currentVidIdx = nIdx;
              runLoop();
            });
          };
          runLoop();
        }
      }
      return;
    }

    // Imagens & Galerias Mistas (Fotos + Vídeos)
    const nextUrl = getNextBgUrl(effectiveCategory);
    if (window.__mcpVideoEngine && window.__mcpVideoEngine.isVideoUrl(nextUrl)) {
      isVideoLoopRunning = false;
      window.__mcpCurrentVideoMode = "mixed";
      if (bgInterval) { clearInterval(bgInterval); bgInterval = null; }
      if (layer1) layer1.style.display = "none";
      if (layer2) layer2.style.display = "none";
      const list = GALLERIES[effectiveCategory] || [];
      const peekNext = list.length ? list[currentBgIndex % list.length] : null;
      window.__mcpVideoEngine.play(nextUrl, peekNext, () => {
        if (window.__mcpCurrentVideoMode !== "mixed") return;
        window.__mcpCurrentVideoMode = null;
        changeBackground();
        startBgInterval();
      });
      return;
    }

    isVideoLoopRunning = false;
    window.__mcpCurrentVideoMode = null;
    if (window.__mcpVideoEngine) window.__mcpVideoEngine.hideAll();
    else {
      if (video1) video1.style.display = "none";
      if (video2) video2.style.display = "none";
    }
    if (layer1) layer1.style.display = "block";
    if (layer2) layer2.style.display = "block";
    const nextLayer = (activeSlide === layer1) ? layer2 : layer1;
    
    if (nextLayer) {
      const img = new Image();
      img.src = nextUrl;
      img.onload = () => {
        nextLayer.style.backgroundImage = `url("${nextUrl}")`;
        nextLayer.classList.add('active');
        if (activeSlide) activeSlide.classList.remove('active');
        activeSlide = nextLayer;
      };
    }
  }

  changeBackground();

  function startBgInterval() {
    if (bgInterval) {
      clearInterval(bgInterval);
      bgInterval = null;
    }
    // Para shaders WebGL individuais fixos, mantém contínuo sem re-execuções desnecessárias
    if (webglTypes.includes(wallpaperCategory) || wallpaperCategory === "video" || wallpaperCategory === "videobackground" || window.__mcpCurrentVideoMode === "mixed" || window.__mcpRotativeEnabled === false) {
      return;
    }
    bgInterval = setInterval(() => { if (document.hidden || window.__mcpRotativeEnabled === false) return; changeBackground(); }, bgSpeed);
  }

  startBgInterval();

  window.pauseBackgroundEngine = function() {
    if (bgInterval) {
      clearInterval(bgInterval);
      bgInterval = null;
    }
    if (window.__mcpVideoEngine) window.__mcpVideoEngine.pause();
    if (video1 && !video1.paused) {
      try { video1.pause(); } catch(e) {}
    }
    if (video2 && !video2.paused) {
      try { video2.pause(); } catch(e) {}
    }
    // Pausa WebGL preservando os frames renderizados e visibilidade do canvas
    if (typeof window.pauseWebGLBackground === "function") {
      try { window.pauseWebGLBackground(); } catch(e) {}
    }
  };

  window.resumeBackgroundEngine = function() {
    startBgInterval();
    const effective = currentEffectiveCategory || wallpaperCategory;
    if (effective === "video" || effective === "videobackground" || window.__mcpCurrentVideoMode === "mixed") {
      if (window.__mcpVideoEngine) window.__mcpVideoEngine.resume();
      if (video1 && video1.paused) try { video1.play(); } catch(e) {}
      if (video2 && video2.paused) try { video2.play(); } catch(e) {}
    } else if (webglTypes.includes(effective) || effective === "galaxybits") {
      if (webglContainer) webglContainer.style.display = "block";
      if (typeof window.resumeWebGLBackground === "function") {
        window.resumeWebGLBackground();
      } else if (typeof window.renderWebGLBackground === "function") {
        window.renderWebGLBackground(effective === "galaxybits" ? (lastGalaxyBitsShader || galaxyBitsQueue[galaxyBitsIndex] || webglTypes[0]) : effective);
      }
    }
  };

  window.cycleBgNow = () => {
    changeBackground();
    startBgInterval();
  };
}

function setupWallpaperControls() {
  const btnOpenSettingsList = document.querySelectorAll('#btn-open-settings, #btn-open-settings-footer, .btn-open-settings, .btn-bg-control, .btn-bg-header');
  const settingsModal = document.getElementById('settings-modal');
  const settingsClose = document.getElementById('settings-close');
  const settingsBackdrop = document.getElementById('settings-backdrop');
  const gallerySelect = document.getElementById('gallery-select');
  const speedSlider = document.getElementById('custom-speed-slider');
  const speedDisplay = document.getElementById('speed-val-display');
  const blurSlider = document.getElementById('custom-blur-slider');
  const blurDisplay = document.getElementById('blur-val-display');
  const dimSlider = document.getElementById('custom-dim-slider');
  const dimDisplay = document.getElementById('dim-val-display');
  const randomizeBtn = document.getElementById('randomize-bg-btn');

  const gridContainer = document.getElementById('bg-grid-container');
  const tabButtons = document.querySelectorAll('.bg-tab-btn');
  const searchInput = document.getElementById('bg-search-input');
  const searchClear = document.getElementById('bg-search-clear');

  // Catálogo completo categorizado de atmosferas visuais e shaders WebGL (Demo Edition)
  const BG_ITEMS_CATALOG = [
    // --- Modos Especiais ---
    { id: 'random', name: 'Aleatório Inteligente', icon: '🎲', category: 'modes', desc: 'Sorteio contínuo a cada reload' },

    // --- Galerias Fotográficas ---
    { id: 'soft', name: 'Minimal Dark Glass', icon: '💿', category: 'galleries', desc: 'Estética minimalista escura' },
    { id: 'red', name: 'Crimson Cyber', icon: '🔴', category: 'galleries', desc: 'Vibração rubra eletrizante' },
    { id: 'nature', name: 'Zen Nature', icon: '🌿', category: 'galleries', desc: 'Natureza e serenidade' },
    { id: 'space', name: 'Deep Cosmos', icon: '🌌', category: 'galleries', desc: 'Cosmos profundo e estelar' },

    // --- Shaders WebGL Animados ---
    { id: 'galaxybits', name: 'Todos os 37 Shaders', icon: '✨', category: 'shaders', desc: 'Rotação dinâmica contínua' },
    { id: 'softaurora', name: 'Soft Aurora', icon: '🌌', category: 'shaders', desc: 'Gradientes etéreos boreais' },
    { id: 'particles', name: 'Particles OGL 3D', icon: '🟣', category: 'shaders', desc: 'Enxame de partículas 3D' },
    { id: 'ghostfibers', name: 'Ghost Fibers', icon: '🌌', category: 'shaders', desc: 'Fibras luminosas espectrais' },
    { id: 'plasmawave', name: 'Plasma Wave', icon: '🌊', category: 'shaders', desc: 'Ondulação líquida de plasma' },
    { id: 'strands', name: 'Strands Ethereal', icon: '✨', category: 'shaders', desc: 'Filamentos cósmicos' },
    { id: 'siderays', name: 'Side Rays', icon: '⚡', category: 'shaders', desc: 'Raios angulares de luz' },
    { id: 'beams', name: 'Beams 3D', icon: '💡', category: 'shaders', desc: 'Feixes volumétricos' },
    { id: 'floatinglines', name: 'Floating Lines', icon: '〰️', category: 'shaders', desc: 'Linhas flutuantes sinuosas' },
    { id: 'silk', name: 'Silk Cloth', icon: '🧣', category: 'shaders', desc: 'Tecido de seda ondulante' },
    { id: 'radar', name: 'Tactical Radar', icon: '🎯', category: 'shaders', desc: 'Varredura tática de pulso' },
    { id: 'ripplegrid', name: 'Ripple Grid', icon: '🌐', category: 'shaders', desc: 'Grade tridimensional com ondas' },
    { id: 'pixelblast', name: 'Pixel Blast', icon: '🔲', category: 'shaders', desc: 'Explosões de micropixels' },
    { id: 'magicrings', name: 'Magic Rings', icon: '💍', category: 'shaders', desc: 'Anéis místicos concêntricos' },
    { id: 'gridscan', name: 'Grid Scan', icon: '📐', category: 'shaders', desc: 'Scanner cibernético' },
    { id: 'liquidchrome', name: 'Liquid Chrome', icon: '🪞', category: 'shaders', desc: 'Mercúrio líquido reflexivo' },
    { id: 'linewaves', name: 'Line Waves', icon: '〰️', category: 'shaders', desc: 'Ondas lineares harmônicas' },
    { id: 'ferrofluid', name: 'Ferrofluid', icon: '🧲', category: 'shaders', desc: 'Fluido magnético pontiagudo' },
    { id: 'dither', name: 'Dither Wave', icon: '👾', category: 'shaders', desc: 'Onda retro pontilhada' },
    { id: 'darkveil', name: 'Dark Veil', icon: '🌑', category: 'shaders', desc: 'Véu de sombra cósmica' },
    { id: 'webthreads', name: 'Web Threads', icon: '🕸️', category: 'shaders', desc: 'Teia de conexões neurais' },
    { id: 'topography', name: 'Topography', icon: '🗺️', category: 'shaders', desc: 'Curvas de nível topográficas' },
    { id: 'balatro', name: 'Balatro Vortex', icon: '🃏', category: 'shaders', desc: 'Vórtice psicodélico espiral' },
    { id: 'faultyterminal', name: 'Faulty Terminal', icon: '📺', category: 'shaders', desc: 'CRT glitch retro-futurista' },
    { id: 'morphslider', name: 'Morph Slider', icon: '🔀', category: 'shaders', desc: 'Transmutação de formas' },
    { id: 'antigravity', name: 'Antigravity', icon: '🛸', category: 'shaders', desc: 'Distorção gravitacional' },
    { id: 'aurora', name: 'Aurora Borealis', icon: '🌈', category: 'shaders', desc: 'Cortinas polares de luz' },
    { id: 'letterglitch', name: 'Letter Glitch', icon: '🔤', category: 'shaders', desc: 'Chuva de glifos cibernéticos' },
    { id: 'plasma', name: 'Sine Plasma', icon: '🔮', category: 'shaders', desc: 'Plasma senoidal clássico' },
    { id: 'liquidether', name: 'Liquid Ether', icon: '💧', category: 'shaders', desc: 'Éter fluídico viscoso' },
    { id: 'orb', name: 'Energy Orb', icon: '🔮', category: 'shaders', desc: 'Orbe de energia pulsante' },
    { id: 'prism', name: 'Prism Refraction', icon: '💎', category: 'shaders', desc: 'Dispersão de luz espectral' },
    { id: 'prismaticburst', name: 'Prismatic Burst', icon: '💥', category: 'shaders', desc: 'Explosão cromática radiante' },
    { id: 'lightning', name: 'Lightning Arc', icon: '⚡', category: 'shaders', desc: 'Descargas elétricas contínuas' },
    { id: 'evileye', name: 'Evil Eye', icon: '👁️', category: 'shaders', desc: 'Olho místico observador' },
    { id: 'lighttunnel', name: 'Light Tunnel', icon: '🚀', category: 'shaders', desc: 'Túnel hiperespacial' },
    { id: 'ancidsquares', name: 'Acid Squares', icon: '🟩', category: 'shaders', desc: 'Geometria hipnótica ácida' },
    { id: 'moltenmetal', name: 'Molten Metal', icon: '🌋', category: 'shaders', desc: 'Metal fundido incandescente' }
  ];

  let currentActiveTab = 'shaders';
  const initialItem = BG_ITEMS_CATALOG.find(i => i.id === wallpaperCategory);
  if (initialItem && initialItem.category) {
    currentActiveTab = initialItem.category;
  }
  tabButtons.forEach(b => {
    const isAct = (b.dataset.tab === currentActiveTab);
    b.classList.toggle('active', isAct);
    b.setAttribute('aria-selected', isAct ? 'true' : 'false');
  });

  function renderBgCards() {
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    BG_ITEMS_CATALOG.forEach(item => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `bg-item-card ${item.id === wallpaperCategory ? 'active' : ''}`;
      card.dataset.id = item.id;
      card.dataset.category = item.category;
      card.dataset.name = item.name.toLowerCase();
      card.setAttribute('aria-label', `${item.name} (${item.category})`);

      card.innerHTML = `
        <div class="bg-card-left">
          <span class="bg-card-icon">${item.icon}</span>
          <span class="bg-card-name">${item.name}</span>
        </div>
        <div class="bg-card-status">
          <span class="bg-card-dot"></span>
        </div>
      `;

      card.addEventListener('click', (e) => {
        e.preventDefault();
        selectBackground(item.id);
      });

      gridContainer.appendChild(card);
    });

    applyFilter();
  }

  function selectBackground(id) {
    wallpaperCategory = id;
    localStorage.setItem('binaural_wallpaper_category', id);
    if (gallerySelect) gallerySelect.value = id;
    currentBgIndex = Math.floor(Math.random() * 8);

    if (gridContainer) {
      const allCards = gridContainer.querySelectorAll('.bg-item-card');
      allCards.forEach(c => {
        c.classList.toggle('active', c.dataset.id === id);
      });
    }

    if (typeof window.cycleBgNow === 'function') {
      window.cycleBgNow();
    }
  }

  function applyFilter() {
    if (!gridContainer) return;
    const query = (searchInput ? searchInput.value.trim().toLowerCase() : '');
    const cards = gridContainer.querySelectorAll('.bg-item-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const matchCategory = (card.dataset.category === currentActiveTab);
      const matchQuery = !query || card.dataset.name.includes(query) || (card.dataset.id && card.dataset.id.toLowerCase().includes(query));
      const isVisible = query ? matchQuery : (matchCategory && matchQuery);

      if (isVisible) {
        card.classList.remove('is-filtered');
        visibleCount++;
      } else {
        card.classList.add('is-filtered');
      }
    });

    let emptyEl = gridContainer.querySelector('.bg-empty-search');
    if (visibleCount === 0) {
      if (!emptyEl) {
        emptyEl = document.createElement('div');
        emptyEl.className = 'bg-empty-search';
        emptyEl.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Nenhuma atmosfera encontrada';
        gridContainer.appendChild(emptyEl);
      }
    } else if (emptyEl) {
      emptyEl.remove();
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentActiveTab = btn.dataset.tab;

      if (searchInput && searchInput.value) {
        searchInput.value = '';
        if (searchClear) searchClear.style.display = 'none';
      }
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (searchClear) searchClear.style.display = val ? 'flex' : 'none';
      applyFilter();
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchClear.style.display = 'none';
        searchInput.focus();
      }
      applyFilter();
    });
  }

  const openSettings = () => {
    if (settingsModal) {
      settingsModal.classList.add('active');
      document.body.classList.add('modal-open');
      const currentItem = BG_ITEMS_CATALOG.find(i => i.id === wallpaperCategory);
      if (currentItem && (!searchInput || !searchInput.value)) {
        currentActiveTab = currentItem.category;
        tabButtons.forEach(b => {
          const match = b.dataset.tab === currentActiveTab;
          b.classList.toggle('active', match);
          b.setAttribute('aria-selected', match ? 'true' : 'false');
        });
        applyFilter();
      }
      setTimeout(() => {
        const activeCard = gridContainer ? gridContainer.querySelector('.bg-item-card.active') : null;
        if (activeCard) {
          activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 80);
    }
  };

  const closeSettings = () => {
    if (settingsModal) {
      settingsModal.classList.remove('active');
      document.body.classList.remove('modal-open');
    }
  };

  btnOpenSettingsList.forEach(btn => {
    btn.addEventListener('click', openSettings);
  });
  if (settingsClose) settingsClose.addEventListener('click', closeSettings);
  if (settingsBackdrop) {
    settingsBackdrop.addEventListener('click', closeSettings);
    settingsBackdrop.addEventListener('touchmove', (e) => {
      e.preventDefault();
      e.stopPropagation();
    }, { passive: false });
  }

  if (settingsModal) {
    settingsModal.addEventListener('touchmove', (e) => {
      if (!e.target.closest('#bg-grid-container')) {
        e.preventDefault();
      }
    }, { passive: false });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && settingsModal && settingsModal.classList.contains('active')) {
      closeSettings();
    }
  });

  if (gallerySelect) {
    gallerySelect.value = wallpaperCategory;
    gallerySelect.addEventListener('change', (e) => {
      selectBackground(e.target.value);
    });
  }

  if (speedSlider && speedDisplay) {
    const sec = Math.round(bgSpeed / 1000);
    speedSlider.value = sec;
    speedDisplay.textContent = sec;

    speedSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      speedDisplay.textContent = val;
      bgSpeed = val * 1000;
      localStorage.setItem('binaural_speed', bgSpeed);
      if (typeof window.cycleBgNow === 'function') window.cycleBgNow();
    });
  }

  if (blurSlider && blurDisplay) {
    blurSlider.value = bgBlur;
    blurDisplay.textContent = bgBlur;

    blurSlider.addEventListener('input', (e) => {
      bgBlur = parseInt(e.target.value) || 0;
      blurDisplay.textContent = bgBlur;
      localStorage.setItem('binaural_bg_blur', bgBlur);
      applyBackgroundAtmosphere();
    });
  }

  if (dimSlider && dimDisplay) {
    dimSlider.value = bgDim;
    dimDisplay.textContent = bgDim;

    dimSlider.addEventListener('input', (e) => {
      bgDim = parseInt(e.target.value) || 0;
      dimDisplay.textContent = bgDim;
      localStorage.setItem('binaural_bg_dim', bgDim);
      applyBackgroundAtmosphere();
    });
  }

  if (randomizeBtn) {
    randomizeBtn.addEventListener('click', () => {
      const randomCategory = getRandomGalleryFromPool();
      const item = BG_ITEMS_CATALOG.find(i => i.id === randomCategory);
      if (item && item.category !== currentActiveTab) {
        currentActiveTab = item.category;
        tabButtons.forEach(b => {
          const match = b.dataset.tab === currentActiveTab;
          b.classList.toggle('active', match);
          b.setAttribute('aria-selected', match ? 'true' : 'false');
        });
        if (searchInput) {
          searchInput.value = '';
          if (searchClear) searchClear.style.display = 'none';
        }
        applyFilter();
      }
      selectBackground(randomCategory);

      setTimeout(() => {
        const activeCard = gridContainer ? gridContainer.querySelector(`.bg-item-card[data-id="${randomCategory}"]`) : null;
        if (activeCard) {
          activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 60);
    });
  }

  renderBgCards();
}

// --------------------------------------------------------------------------
// 9. VISUALIZADOR DE ÁUDIO NO CANVAS MASTER (ONDA ABSTRATA)
// --------------------------------------------------------------------------
function drawVisualizer() {
  if (!canvasCtx || !canvas) return;
  
  function resizeCanvas() {
    if (canvas && canvas.parentElement) {
      canvas.width = canvas.parentElement.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.parentElement.offsetHeight * window.devicePixelRatio;
    }
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  let isPowerSavingActive = false;
  window.binauralOptimizer = {
    setPowerSave: function(enable) {
      const prev = isPowerSavingActive;
      isPowerSavingActive = !!enable;
      if (prev && !isPowerSavingActive) {
        requestAnimationFrame(render);
      }
    },
    onScreenOff: function() {
      isPowerSavingActive = true;
      if (window.suspendBinauralVisuals) window.suspendBinauralVisuals(true);
    },
    onScreenOn: function() {
      isPowerSavingActive = false;
      if (window.suspendBinauralVisuals) window.suspendBinauralVisuals(false);
      requestAnimationFrame(render);
    }
  };

  function render() {
    if (isPowerSavingActive || document.hidden || (window.isVisualsSuspended && window.isVisualsSuspended())) {
      return;
    }
    requestAnimationFrame(render);
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    
    let isPlaying = false;
    tracksData.forEach(track => {
      const audio = document.getElementById(`audio-${track.id}`);
      if (audio && !audio.paused) isPlaying = true;
    });

    // Animação reativa do "desenho de som" no Sound Widget
    const soundBars = document.querySelectorAll('#widget-sound-drawing .sound-bar');
    const soundDrawing = document.getElementById('widget-sound-drawing');
    if (soundDrawing) {
      if (isPlaying) {
        soundDrawing.classList.add('active');
        if (analyserNode && soundBars.length === 5) {
          const freqData = new Uint8Array(16);
          analyserNode.getByteFrequencyData(freqData);
          const indices = [1, 3, 5, 8, 12];
          soundBars.forEach((bar, idx) => {
            const val = freqData[indices[idx]] || 0;
            const h = Math.max(5, Math.min(22, 5 + (val / 255) * 17));
            bar.style.height = `${h}px`;
          });
        }
      } else {
        soundDrawing.classList.remove('active');
        if (soundBars.length === 5) {
          soundBars[0].style.height = '6px';
          soundBars[1].style.height = '14px';
          soundBars[2].style.height = '9px';
          soundBars[3].style.height = '16px';
          soundBars[4].style.height = '7px';
        }
      }
    }
    
    if (!isPlaying || !analyserNode) {
      canvasCtx.beginPath();
      canvasCtx.strokeStyle = "rgba(255, 30, 39, 0.2)";
      canvasCtx.lineWidth = 1.5 * window.devicePixelRatio;
      const cy = canvas.height / 2;
      canvasCtx.moveTo(0, cy);
      canvasCtx.lineTo(canvas.width, cy);
      canvasCtx.stroke();
      return;
    }
    
    const bufferLength = analyserNode.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserNode.getByteTimeDomainData(dataArray);
    
    canvasCtx.lineWidth = 2.5 * window.devicePixelRatio;
    const gradient = canvasCtx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, "#FF1E27");
    gradient.addColorStop(0.5, "#FF8000");
    gradient.addColorStop(1, "#FF1E27");
    
    canvasCtx.strokeStyle = gradient;
    canvasCtx.beginPath();
    
    const sliceWidth = canvas.width / bufferLength;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
      const v = dataArray[i] / 128.0;
      const y = (v * canvas.height) / 2;
      
      if (i === 0) {
        canvasCtx.moveTo(x, y);
      } else {
        canvasCtx.lineTo(x, y);
      }
      x += sliceWidth;
    }
    
    canvasCtx.lineTo(canvas.width, canvas.height / 2);
    canvasCtx.stroke();
  }
  
  render();
}

// --------------------------------------------------------------------------
// 10. FLUXO DE INICIALIZAÇÃO DA DEMO
// --------------------------------------------------------------------------
function unlockAppWithTracks(tracks) {
  isUnlocked = true;
  tracksData = (tracks && tracks.length > 0) ? [...tracks] : [...DEFAULT_TRACKS];
  
  if (appMain) appMain.classList.remove('authenticated-hidden');
  if (bgSlideshow) bgSlideshow.classList.remove('authenticated-hidden');
  
  PlaybackMemorySystem.init();
  renderTracks(tracksData);
  setupTrackEventListeners();
  setupMasterVolumeControls();
  setupMasterBoostControls();
  setupSoundMasterWidget();
  setupWallpaperControls();
  initBackground();
  
  // Inicialização do controlador de showcase demo
  DemoShowcase.init();
  
  // Download imediato em background de todos os áudios no IndexedDB
  checkAllCachesAndStartDownloads();
}

// --------------------------------------------------------------------------
// 12. DEMO SHOWCASE CONTROLLER & ANIMAÇÃO SUAVE DE ENTRADA
// --------------------------------------------------------------------------
const DemoShowcase = {
  hasInitialized: false,
  isTransitioned: false,
  timer: null,
  progressInterval: null,
  hideTimeout: null,
  _keyBound: false,

  init() {
    if (this.hasInitialized || this.isTransitioned) return;
    this.hasInitialized = true;

    const splash = document.getElementById('demo-splash-screen');
    const enterBtn = document.getElementById('btn-enter-demo');
    const progressFill = document.getElementById('demo-progress-fill');
    const progressText = document.getElementById('demo-loader-text');
    const progressPct = document.getElementById('demo-loader-pct');

    if (!splash) return;

    if (this.progressInterval) clearInterval(this.progressInterval);
    let currentPct = 0;
    this.progressInterval = setInterval(() => { if (document.hidden) return;
      currentPct += Math.floor(Math.random() * 15) + 12;
      if (currentPct > 100) currentPct = 100;

      if (progressFill) progressFill.style.width = `${currentPct}%`;
      if (progressPct) progressPct.textContent = `${currentPct}%`;

      if (currentPct >= 30 && currentPct < 70 && progressText) {
        progressText.textContent = 'Sincronizando canais de áudio...';
      } else if (currentPct >= 70 && currentPct < 100 && progressText) {
        progressText.textContent = 'Calibrando DSP e filtros...';
      } else if (currentPct >= 100 && progressText) {
        progressText.textContent = 'Sistema pronto';
        clearInterval(this.progressInterval);
      }
    }, 110);

    // Transição automática suave em 1.5s
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.triggerEntrance();
    }, 1500);

    if (enterBtn && !enterBtn._demoBound) {
      enterBtn._demoBound = true;
      enterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        clearTimeout(this.timer);
        try {
          initAudioEngine(true);
        } catch (err) {}
        this.triggerEntrance();
      });
    }

    if (!this._keyBound) {
      this._keyBound = true;
      window.addEventListener('keydown', (e) => {
        if (!this.isTransitioned && (e.code === 'Space' || e.code === 'Enter')) {
          clearTimeout(this.timer);
          this.triggerEntrance();
        }
      });
    }
  },

  triggerEntrance() {
    if (this.isTransitioned) return;
    this.isTransitioned = true;
    if (this.progressInterval) clearInterval(this.progressInterval);
    if (this.hideTimeout) clearTimeout(this.hideTimeout);

    const splash = document.getElementById('demo-splash-screen');
    const appMain = document.getElementById('app-main');

    if (splash) {
      splash.classList.add('dismissing');
      this.hideTimeout = setTimeout(() => {
        splash.style.display = 'none';
      }, 750);
    }

    if (appMain) {
      appMain.classList.remove('demo-hidden');
      void appMain.offsetWidth;
      appMain.classList.add('demo-animated-entrance');

      const cards = document.querySelectorAll('.track-card');
      cards.forEach((card, idx) => {
        card.style.setProperty('--card-idx', idx);
      });
    }
  }
};

// --------------------------------------------------------------------------
// 11. INICIALIZAÇÃO NO DOM READY
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // 📱 Na versão Web (mobile e desktop), remover fisicamente os botões exclusivos do APK nativo
  if (!window.isAndroidApk) {
    const topBgBtn = document.getElementById('btn-open-settings');
    const floatingBtn = document.getElementById('btn-floating-bubble');
    if (topBgBtn) topBgBtn.remove();
    if (floatingBtn) floatingBtn.remove();
    document.querySelectorAll('.apk-only, .apk-only-btn').forEach(el => el.remove());
  }

  // Acesso direto sem solicitação de senha dentro do APK
  unlockAppWithTracks(DEFAULT_TRACKS);

  const btnFloatingBubble = document.getElementById('btn-floating-bubble');
  function updateFloatingBubbleButtonUI(active) {
    if (!btnFloatingBubble) return;
    if (active) {
      btnFloatingBubble.classList.add('active');
      btnFloatingBubble.title = "Desativar Tela Sempre Ligada (Ícone Flutuante)";
    } else {
      btnFloatingBubble.classList.remove('active');
      btnFloatingBubble.title = "Ativar Tela Sempre Ligada (Ícone Flutuante)";
    }
  }

  window.onFloatingBubbleStateChanged = function(active) {
    updateFloatingBubbleButtonUI(active);
  };

  // Ativar lógica e listeners do botão flutuante exclusivamente no ambiente nativo APK
  if (btnFloatingBubble && window.isAndroidApk) {
    btnFloatingBubble.addEventListener('click', () => {
      if (window.AndroidBridge) {
        if (typeof window.AndroidBridge.canDrawOverlays === 'function' && !window.AndroidBridge.canDrawOverlays()) {
          window.AndroidBridge.requestOverlayPermission();
          return;
        }
        if (typeof window.AndroidBridge.toggleFloatingBubble === 'function') {
          const newState = window.AndroidBridge.toggleFloatingBubble();
          updateFloatingBubbleButtonUI(newState);
          if (typeof window.AndroidBridge.showToast === 'function') {
            window.AndroidBridge.showToast(newState ? "✨ Tela Sempre Ligada Ativada (Ícone Flutuante Ativo)" : "Tela Sempre Ligada Desativada");
          }
        }
      }
    });

    if (window.AndroidBridge && typeof window.AndroidBridge.isFloatingBubbleActive === 'function') {
      updateFloatingBubbleButtonUI(window.AndroidBridge.isFloatingBubbleActive());
    }
  }

  // Handlers para comandos da barra musical nativa do Android / Samsung One UI
  window.triggerNativePlay = function() {
    if (typeof window.handleMediaAction === 'function') {
      window.handleMediaAction('play');
    } else if (typeof window.resumeTracks === 'function') {
      window.resumeTracks();
    }
  };

  window.triggerNativePause = function() {
    if (typeof window.handleMediaAction === 'function') {
      window.handleMediaAction('pause');
    } else if (typeof window.pauseAllTracks === 'function') {
      window.pauseAllTracks();
    }
  };

  window.triggerNativePlayPause = function() {
    if (typeof window.handleMediaAction === 'function') {
      window.handleMediaAction('play_pause');
      return;
    }
    let anyPlaying = false;
    tracksData.forEach(track => {
      const a = document.getElementById(`audio-${track.id}`);
      if (a && !a.paused && !a.ended) anyPlaying = true;
    });
    if (anyPlaying) {
      if (typeof window.pauseAllTracks === 'function') window.pauseAllTracks();
    } else {
      if (typeof window.resumeTracks === 'function') window.resumeTracks();
    }
  };

  window.triggerNativeNext = function() {
    if (typeof window.handleMediaAction === 'function') {
      window.handleMediaAction('next');
    }
  };

  window.triggerNativePrev = function() {
    if (typeof window.handleMediaAction === 'function') {
      window.handleMediaAction('prev');
    }
  };
});


// Persistência determinística ao fechar, ocultar ou recarregar a aba
function flushAllPlaybackMemorySnapshots() {
  if (typeof PlaybackMemorySystem !== 'undefined' && tracksData) {
    tracksData.forEach(t => {
      PlaybackMemorySystem.captureTrackUIState(t.id);
    });
    PlaybackMemorySystem._persist();
  }
}
window.addEventListener('beforeunload', flushAllPlaybackMemorySnapshots);
window.addEventListener('pagehide', flushAllPlaybackMemorySnapshots);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    flushAllPlaybackMemorySnapshots();
  }
});


/* MCP_ROTATION_PRESETS_BIND_V2 */
(function() {
  function initMcpRotPresets() {
    document.querySelectorAll('[data-mcp-rot-presets]').forEach(container => {
      if (container.dataset.bound === '1') return;
      container.dataset.bound = '1';
      const sliderId = container.dataset.mcpRotPresets;
      const storageKey = container.dataset.storageKey || 'mcp_speed';
      const toggleKey = container.dataset.toggleKey || 'mcp_rotative_enabled';
      const slider = document.getElementById(sliderId);
      const toggleBtn = container.querySelector('[data-rot-toggle]');
      const chips = container.querySelectorAll('.mcp-rot-chip');

      const syncChips = (sec) => {
        chips.forEach(c => c.classList.toggle('active', parseInt(c.dataset.sec, 10) === sec));
      };

      const getRotEnabled = () => localStorage.getItem(toggleKey) !== 'false';
      const setRotEnabled = (on) => {
        localStorage.setItem(toggleKey, on ? 'true' : 'false');
        window.__mcpRotativeEnabled = on;
        if (toggleBtn) {
          toggleBtn.classList.toggle('active', on);
          toggleBtn.textContent = on ? 'AUTO: ON' : 'AUTO: OFF';
        }
        if (!on && typeof window.pauseBackgroundEngine === 'function') {
          // Pause only timer, keep current media alive
        }
      };

      const savedMs = parseInt(localStorage.getItem(storageKey) || '10000', 10);
      const initialSec = Math.max(5, Math.min(120, Math.round((isNaN(savedMs) ? 10000 : savedMs) / 1000)));
      if (slider) {
        slider.min = '5';
        slider.max = '120';
        slider.value = String(initialSec);
        slider.addEventListener('input', () => syncChips(parseInt(slider.value, 10)));
      }
      syncChips(initialSec);
      setRotEnabled(getRotEnabled());

      chips.forEach(chip => {
        chip.addEventListener('click', () => {
          const sec = Math.max(5, Math.min(120, parseInt(chip.dataset.sec, 10) || 25));
          localStorage.setItem(storageKey, String(sec * 1000));
          if (slider) {
            slider.value = String(sec);
            slider.dispatchEvent(new Event('input', { bubbles: true }));
            slider.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncChips(sec);
        });
      });

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          setRotEnabled(!getRotEnabled());
          if (getRotEnabled() && typeof window.resumeBackgroundEngine === 'function') window.resumeBackgroundEngine();
        });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMcpRotPresets);
  else initMcpRotPresets();
})();
