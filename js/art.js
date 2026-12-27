/* 장면 그림. 모두 이 앱을 위해 새로 그린 SVG입니다. */
(function () {
  'use strict';
  var INK = '#33291f';
  function g(x, y, s, body, cls, flip) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"><g class="' + (cls || '') + '">' + body + '</g></g>';
  }
  // 원점은 발밑 가운데
  function donkey() {
    var f = '#a98663', d = '#8a6a4b', l = '#efe2cf';
    return '<g stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M-44-54c-14 4-15 20-12 32" fill="none"/><path d="M-60-24l8 0 0 12-6 2z" fill="' + INK + '"/>' +
      '<path d="M-36-34v32h11v-32zM-16-32v30h11v-30zM14-32v30h11v-30zM29-36v34h11v-34z" fill="' + d + '"/>' +
      '<path d="M-36-7h11v5h-11zM-16-7h11v5h-11zM14-7h11v5h-11zM29-7h11v5h-11z" fill="' + INK + '"/>' +
      '<path d="M-46-46c0-20 18-24 40-23 16 1 22-4 30-20l12-20 22 14c-4 18-8 30-14 44-6 16-12 22-28 23h-42c-14 0-20-6-20-18z" fill="' + f + '"/>' +
      '<path d="M22-92c-8 6-12 14-18 22l10 2c8-6 12-12 16-22z" fill="' + INK + '"/>' +
      '<path d="M34-116c-14-10-20-26-16-40 12 6 22 18 26 34z" fill="' + f + '"/><path d="M50-120c-4-14 0-30 10-40 8 12 8 28 2 42z" fill="' + f + '"/>' +
      '<path d="M55-126c-2-10 0-18 5-25" fill="none" stroke="' + l + '" stroke-width="5"/>' +
      '<path d="M28-106c2-16 18-22 32-18 12 3 18 14 26 22 9 9 8 22-4 25-12 3-20-1-30-4-16-4-26-10-24-25z" fill="' + f + '"/>' +
      '<path d="M78-108c14 8 20 20 12 28-8 6-22 4-24-6-2-9 4-18 12-22z" fill="' + l + '"/>' +
      '</g><circle cx="58" cy="-107" r="5" fill="' + INK + '"/><circle cx="60" cy="-109" r="1.7" fill="#fff"/><circle cx="87" cy="-96" r="2.4" fill="' + INK + '"/><path d="M74-84q8 5 15 0" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  }
  function lion() {
    var pts = '', i, a;
    for (i = 0; i < 14; i++) { a = i / 14 * Math.PI * 2; pts += '<circle cx="' + (34 + Math.cos(a) * 27).toFixed(1) + '" cy="' + (-68 + Math.sin(a) * 27).toFixed(1) + '" r="12"/>'; }
    return '<g stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M-52-46c-22-2-26-24-14-34" fill="none" stroke-width="5"/><circle cx="-66" cy="-82" r="8" fill="#7a4a22"/>' +
      '<path d="M-48-34v32h13v-30zM-24-30v28h13v-28zM10-30v28h13v-28zM28-34v32h13v-32z" fill="#cf933f"/>' +
      '<path d="M-56-44c0-18 14-24 36-24h40c16 0 24 10 22 26-2 12-10 16-24 16h-52c-14 0-22-6-22-18z" fill="#e0a54c"/>' +
      '<g fill="#7a4a22">' + pts + '</g></g><circle cx="34" cy="-68" r="31" fill="#7a4a22"/>' +
      '<circle cx="35" cy="-67" r="23" fill="#efb95f" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="28" cy="-72" r="3.4" fill="' + INK + '"/><circle cx="45" cy="-72" r="3.4" fill="' + INK + '"/><path d="M32-63h10l-5 6zM37-57q-5 7-10 2M37-57q5 7 10 2" fill="' + INK + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  function rock(face) {
    return '<path d="M-62-4c-14-14-6-44 14-58 18-12 44-18 62-8 22 10 40 28 40 48 0 14-10 20-24 21-30 3-76 6-92-3z" fill="#cdb9b4" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M-40-48c10-10 26-14 38-12M20-20l12-5M-34-18l9 3M34-40l5 8" fill="none" stroke="#9d8783" stroke-width="4" stroke-linecap="round"/>' +
      (face ? '<path d="M-14-34q5-6 10 0M12-34q5-6 10 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-1-20q5-5 10 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : '');
  }
  function pebble(c) {
    c = c || '#d9412e';
    return '<g class="glow" stroke="#ffe08a" stroke-width="3" stroke-linecap="round"><path d="M0-32v-8M22-24l6-6M-22-24l-6-6M30-4h8M-30-4h-8"/></g>' +
      '<circle cx="0" cy="-10" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="-5" cy="-16" rx="5" ry="3.4" fill="#fff" opacity=".75"/>';
  }
  function tree(c) {
    return '<path d="M-6 0l3-44h7l4 44z" fill="#7b5a3c"/><circle cx="0" cy="-62" r="26" fill="' + c + '"/><circle cx="-20" cy="-48" r="17" fill="' + c + '"/><circle cx="21" cy="-49" r="18" fill="' + c + '"/>';
  }
  function cloud(c) { return '<path d="M-40 0a16 16 0 0 1 6-30a24 24 0 0 1 44-6a18 18 0 0 1 26 36z" fill="' + c + '"/>'; }
  function umbrella() {
    return '<g stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M0-90v80q0 10 10 10t10-10" fill="none" stroke-width="5"/>' +
      '<path d="M-62-62a62 56 0 0 1 124 0q-15-12-31 0-15-12-31 0-15-12-31 0-15-12-31 0z" fill="#f0bd2d"/></g><circle cx="-14" cy="-84" r="4" fill="' + INK + '"/><circle cx="14" cy="-84" r="4" fill="' + INK + '"/><path d="M-7-76q7 6 14 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  }
  function raccoon() {
    return '<g stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"><path d="M-26-20c-26 6-34-12-28-26 12-2 26 6 32 16z" fill="#6f675f"/><path d="M-24 0c-8-30 4-48 24-48s32 18 24 48z" fill="#968c82"/><ellipse cx="0" cy="-16" rx="13" ry="15" fill="#efe6da"/>' +
      '<path d="M-26-88l4-20 16 10zM26-88l-4-20-16 10z" fill="#6f675f"/><ellipse cx="0" cy="-72" rx="31" ry="26" fill="#968c82"/></g><ellipse cx="-13" cy="-74" rx="11" ry="9" fill="#4a423b"/><ellipse cx="13" cy="-74" rx="11" ry="9" fill="#4a423b"/><circle cx="-12" cy="-75" r="3.5" fill="#fff"/><circle cx="12" cy="-75" r="3.5" fill="#fff"/><ellipse cx="0" cy="-62" rx="5" ry="3.6" fill="' + INK + '"/>';
  }
  function rain() {
    var s = '', i;
    for (i = 0; i < 42; i++) s += '<path d="M' + (i * 47 % 490) + ' ' + (i * 73 % 330 - 10) + 'l-6 20"/>';
    return '<g class="rain" stroke="#e6f3f7" stroke-width="2.5" stroke-linecap="round" opacity=".85">' + s + '</g>';
  }
  var SKY = { day: ['#a9d9e8', '#eaf6ee'], rain: ['#7e98a3', '#b9c9c9'], storm: ['#4c5a68', '#8d9a9c'], night: ['#1f2f56', '#5c6f9a'], dusk: ['#e9a06b', '#f9dfb4'], pink: ['#eab6c3', '#fbe9e0'], snow: ['#b8cbdc', '#edf3f7'] };
  var uid = 0;
  function base(sky, river) {
    var c = SKY[sky], id = 'sk' + (++uid), dark = sky === 'night' || sky === 'storm', G = dark ? ['#3b6355', '#2f5446', '#27483b'] : ['#9cc98a', '#74b06d', '#4f955b'];
    if (sky === 'snow') G = ['#dfe9ec', '#eef4f5', '#ffffff'];
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="480" height="360" fill="url(#' + id + ')"/>' +
      '<path d="M0 214q90-62 190-18t290-30v194H0z" fill="' + G[0] + '"/>' +
      (river ? '<path d="M0 238q120-20 240-6t240-12v52q-120 18-240 6T0 292z" fill="#5da3bd"/><path d="M40 256h46M150 262h60M290 250h50M390 258h40" stroke="#d6eef2" stroke-width="3" stroke-linecap="round"/><path d="M0 284q120-18 240-4t240-8v88H0z" fill="' + G[2] + '"/>'
        : '<path d="M0 250q140-46 260-14t220-10v134H0z" fill="' + G[1] + '"/><path d="M0 304q120-26 250-6t230-10v72H0z" fill="' + G[2] + '"/>') +
      g(424, river ? 236 : 246, .95, tree(dark ? '#2b5a47' : sky === 'snow' ? '#c4d8d8' : '#3f8a5a')) + g(52, 232, .6, tree(dark ? '#315f4d' : sky === 'snow' ? '#d0e0e0' : '#5a9c58'));
  }
  function grass() {
    var s = '', i; for (i = 0; i < 14; i++) s += '<path d="M' + (i * 11) + ' 0q-2-26 ' + (i % 2 ? 7 : -7) + ' -42q3 22 5 42z"/>';
    return '<g fill="#3a7d4b">' + s + '</g>';
  }
  var sun = '<g><circle cx="86" cy="66" r="28" fill="#f6c945"/><g stroke="#f6c945" stroke-width="5" stroke-linecap="round"><path d="M86 24v-10M86 118v-10M44 66H34M138 66h-10M56 36l-7-7M116 96l7 7M116 36l7-7M56 96l-7 7"/></g></g>';
  var moon = '<circle cx="100" cy="70" r="30" fill="#fbeeb8"/><circle cx="114" cy="60" r="26" fill="#2b3c66"/><g fill="#fff"><circle cx="200" cy="50" r="2.5"/><circle cx="260" cy="96" r="2"/><circle cx="320" cy="44" r="3"/><circle cx="380" cy="90" r="2"/><circle cx="160" cy="116" r="2"/><circle cx="440" cy="46" r="2.5"/></g>';
  var S = {
    rain: function () { return base('rain', 1) + g(120, 76, 1.4, cloud('#667d88')) + g(330, 66, 1.7, cloud('#5b717d')) + rain() + g(180, 336, 1, donkey()) + g(330, 338, 1, pebble(), 'float'); },
    sun: function () { return base('day', 1) + sun + g(320, 80, 1.1, cloud('#fff')) + g(180, 336, 1, donkey(), 'hop') + g(330, 338, 1, pebble(), 'float'); },
    storm: function () { return base('storm', 1) + g(110, 80, 1.6, cloud('#36424e')) + g(330, 76, 1.9, cloud('#2f3b47')) + '<path class="bolt" d="M250 74l-26 56h22l-18 58 52-76h-24l20-38z" fill="#ffe27a"/>' + rain() + g(180, 336, 1, donkey()) + g(292, 262, .8, pebble()); },
    run: function () { return base('day') + sun + g(330, 84, 1.2, cloud('#fff')) + g(230, 326, 1.05, donkey(), 'hop') + g(340, 258, .8, pebble()) + '<path d="M96 296h40M84 270h34M104 244h26" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'; },
    lion: function () { return base('day') + g(300, 76, 1.2, cloud('#fff')) + g(120, 326, .92, donkey()) + g(372, 312, 1.1, lion(), '', true) + g(290, 344, 1.25, grass()); },
    rocklion: function () { return base('day') + g(120, 80, 1.1, cloud('#fff')) + g(316, 290, 1.15, lion(), '', true) + g(196, 334, 1.15, rock()) + g(320, 342, .8, pebble()); },
    rock: function () { return base('dusk') + g(330, 90, 1.2, cloud('#fbe6cf')) + g(210, 330, 1.4, rock(1)) + g(336, 338, 1, pebble(), 'float'); },
    night: function () { return base('night') + moon + g(210, 330, 1.4, rock(1)) + g(336, 338, 1, pebble(), 'float'); },
    umbrella: function () { return base('rain') + g(330, 74, 1.7, cloud('#667d88')) + rain() + g(170, 334, 1.15, raccoon()) + g(310, 330, 1.1, umbrella(), 'float'); },
    hill: function () { return base('day') + sun + g(320, 84, 1.2, cloud('#fff')); }
  };
  function svg(inner, label, cls) { return '<svg class="' + (cls || 'art') + '" viewBox="0 0 480 360" preserveAspectRatio="xMidYMax slice" role="img" aria-label="' + label + '">' + inner + '</svg>'; }
  var LABEL = { rain: '비 오는 시냇가의 당나귀와 붉은 조약돌', sun: '비가 그친 시냇가', storm: '번개 치는 날의 당나귀', run: '언덕을 달리는 당나귀', lion: '풀숲의 사자와 마주친 당나귀', rocklion: '바위 옆에서 어리둥절한 사자', rock: '해 질 녘 언덕의 바위와 조약돌', night: '밤 언덕의 바위와 조약돌', umbrella: '너구리와 노란 우산', hill: '햇살 비치는 언덕' };
  var HERO = { donkey: donkey, rock: function () { return rock(1); }, lion: lion, pebble: function () { return pebble(); } };
  window.ART = {
    scene: function (n, cls) { return svg((S[n] || S.rock)(), LABEL[n] || '', cls); },
    cover: function (sky, hero) {
      var h = hero === 'pebble' ? g(240, 330, 3, HERO.pebble()) : g(230, 334, hero === 'rock' ? 1.6 : 1.45, (HERO[hero] || donkey)());
      return svg(base(sky) + (sky === 'night' ? moon : '') + h + (hero === 'pebble' ? '' : g(370, 344, .95, pebble())), '책 표지 그림');
    },
    gem: function (c, on) { return '<svg class="gem" viewBox="-42 -46 84 60" aria-hidden="true">' + (on ? pebble(c) : '<circle cx="0" cy="-10" r="15" fill="#d5dedb" stroke="#8fa39e" stroke-width="2.5" stroke-dasharray="4 4"/>') + '</svg>'; }
  };
})();
